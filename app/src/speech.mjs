// Đọc tiếng Việt cho tình huống, đáp án và phản hồi.
// Ưu tiên 1: file MP3 tiếng Việt có sẵn (Piper TTS, offline) theo clipKey.
// Ưu tiên 2: Capacitor TextToSpeech (APK Android, vi-VN, rate 0.95, pitch 1.05).
// Ưu tiên 3: Web Speech API của trình duyệt (vi-VN, rate 0.95, pitch 1.05).

import { AUDIO_CLIPS } from './audio-clips.mjs';

export const SPEECH_LANG = 'vi-VN';
export const SPEECH_RATE = 0.95;
export const SPEECH_PITCH = 1.05;

function browserSynth() {
  return typeof window === 'undefined' ? null : (window.speechSynthesis ?? null);
}

function browserCapacitorTts() {
  return typeof window === 'undefined' ? null : (window.Capacitor?.Plugins?.TextToSpeech ?? null);
}

function createClipElement(src) {
  const element = new Audio(src);
  element.preload = 'auto';
  return element;
}

export function pickVietnameseVoice(voices = []) {
  if (!voices.length) return null;
  const exact = voices.find((voice) => (voice.lang || '').toLowerCase() === 'vi-vn');
  if (exact) return exact;
  const vietnamese = voices.find((voice) => (voice.lang || '').toLowerCase().startsWith('vi'));
  if (vietnamese) return vietnamese;
  return voices.find((voice) => /vietnam|việt|viet/i.test(voice.name || '')) ?? null;
}

export function createSpeechController({
  synth = browserSynth,
  capacitorTts = browserCapacitorTts,
  clips = AUDIO_CLIPS,
  playClip = createClipElement,
  muted = () => false,
} = {}) {
  let voice = null;
  let voicesReady = false;
  let currentClip = null;
  let queuedStart = null;
  let queuedPrevious = null;
  let speakSeq = 0;

  function resolveSynth() {
    return typeof synth === 'function' ? synth() : synth;
  }

  function resolveCapacitorTts() {
    return typeof capacitorTts === 'function' ? capacitorTts() : capacitorTts;
  }

  function resolveVoice() {
    const instance = resolveSynth();
    if (!instance) return null;
    const list = instance.getVoices?.() ?? [];
    if (!voice || !voicesReady) {
      voice = pickVietnameseVoice(list);
      if (list.length) voicesReady = true;
    }
    return voice;
  }

  try {
    const instance = resolveSynth();
    instance?.addEventListener?.('voiceschanged', () => {
      voice = null;
      voicesReady = false;
      resolveVoice();
    });
  } catch { /* bỏ qua */ }

  function clearQueuedClip() {
    if (queuedPrevious && queuedStart) {
      try {
        queuedPrevious.removeEventListener?.('ended', queuedStart);
        queuedPrevious.removeEventListener?.('error', queuedStart);
      } catch { /* bỏ qua */ }
    }
    queuedPrevious = null;
    queuedStart = null;
  }

  function stopClip() {
    clearQueuedClip();
    if (!currentClip) return;
    try {
      currentClip.pause?.();
      if ('currentTime' in currentClip) currentClip.currentTime = 0;
    } catch { /* bỏ qua */ }
    currentClip = null;
  }

  function stopNativeAndWebSpeech() {
    try {
      const cap = resolveCapacitorTts();
      if (cap && typeof cap.stop === 'function') {
        Promise.resolve(cap.stop()).catch(() => {});
      }
    } catch { /* bỏ qua */ }
    try {
      const instance = resolveSynth();
      instance?.cancel?.();
    } catch { /* bỏ qua */ }
  }

  function speakFallback(text, { queue = false } = {}) {
    if (muted()) return false;
    const cap = resolveCapacitorTts();
    if (cap && typeof cap.speak === 'function') {
      try {
        if (!queue && typeof cap.stop === 'function') {
          Promise.resolve(cap.stop()).catch(() => {});
        }
        Promise.resolve(
          cap.speak({
            text: String(text),
            lang: SPEECH_LANG,
            rate: SPEECH_RATE,
            pitch: SPEECH_PITCH,
            volume: 1.0,
            category: 'ambient',
          }),
        ).catch(() => {});
        return 'capacitor';
      } catch { /* fallback tiếp xuống Web Speech */ }
    }

    const instance = resolveSynth();
    if (!instance || typeof instance.speak !== 'function') return false;
    if (!queue) instance.cancel?.();
    const Utter = globalThis.SpeechSynthesisUtterance ?? Object;
    const utter = new Utter(String(text));
    utter.text = String(text);
    utter.lang = SPEECH_LANG;
    const picked = resolveVoice();
    if (picked) {
      try { utter.voice = picked; } catch { /* giữ giọng mặc định */ }
    }
    utter.rate = SPEECH_RATE;
    utter.pitch = SPEECH_PITCH;
    instance.speak(utter);
    return 'voice';
  }

  function playFile(src, text, queue) {
    const seq = ++speakSeq;
    const startNow = () => {
      clearQueuedClip();
      if (muted() || seq !== speakSeq) return;
      try {
        const element = playClip(src);
        currentClip = element;
        const result = element?.play?.();
        if (result && typeof result.catch === 'function') {
          result.catch(() => {
            if (currentClip === element) currentClip = null;
            if (!muted() && seq === speakSeq) speakFallback(text, { queue: false });
          });
        }
      } catch {
        currentClip = null;
        if (!muted() && seq === speakSeq) speakFallback(text, { queue: false });
      }
    };

    if (queue && currentClip && !currentClip.ended && !currentClip.paused) {
      clearQueuedClip();
      queuedPrevious = currentClip;
      queuedStart = () => startNow();
      currentClip.addEventListener?.('ended', queuedStart, { once: true });
      currentClip.addEventListener?.('error', queuedStart, { once: true });
      return 'clip';
    }

    stopClip();
    stopNativeAndWebSpeech();
    startNow();
    return 'clip';
  }

  function speak(text, { clipKey = null, queue = false } = {}) {
    if (!text) return false;
    if (muted()) return false;
    const src = clipKey && clips ? clips[clipKey] : null;
    if (src) return playFile(src, text, queue);
    if (!queue) stopClip();
    return speakFallback(text, { queue });
  }

  return {
    speak,
    cancel() {
      speakSeq += 1;
      stopClip();
      stopNativeAndWebSpeech();
    },
    isAvailable() {
      const cap = resolveCapacitorTts();
      if (cap && typeof cap.speak === 'function') return true;
      const instance = resolveSynth();
      return Boolean(instance && typeof instance.speak === 'function');
    },
    hasClip: (clipKey) => Boolean(clipKey && clips && clips[clipKey]),
  };
}
