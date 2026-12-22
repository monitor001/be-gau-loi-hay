// Đọc tiếng Việt cho tình huống, đáp án và phản hồi.
// Ưu tiên 1: file MP3 tiếng Việt có sẵn (VieNeu-TTS, offline) theo clipKey.
// Ưu tiên 2: Capacitor TextToSpeech (APK Android, vi-VN, rate 0.95, pitch 1.05).

import { AUDIO_CLIPS } from './audio-clips.mjs';

export const SPEECH_LANG = 'vi-VN';
export const SPEECH_RATE = 0.95;
export const SPEECH_PITCH = 1.05;

function browserCapacitorTts() {
  return typeof window === 'undefined' ? null : (window.Capacitor?.Plugins?.TextToSpeech ?? null);
}

let sharedAudio = null;

function createClipElement(src) {
  if (!sharedAudio) {
    sharedAudio = new Audio();
    sharedAudio.preload = 'auto';
  }
  sharedAudio.src = src;
  return sharedAudio;
}

export function createSpeechController({
  capacitorTts = browserCapacitorTts,
  clips = AUDIO_CLIPS,
  playClip = createClipElement,
  muted = () => false,
} = {}) {
  let currentClip = null;
  let currentCleanup = null;
  let queuedStart = null;
  let queuedPrevious = null;
  let cancelSeq = 0;

  function resolveCapacitorTts() {
    return typeof capacitorTts === 'function' ? capacitorTts() : capacitorTts;
  }

  function clearCurrentListeners() {
    if (currentClip && currentCleanup) {
      try {
        currentClip.removeEventListener?.('ended', currentCleanup);
        currentClip.removeEventListener?.('error', currentCleanup);
      } catch { /* bỏ qua */ }
    }
    currentCleanup = null;
  }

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
    clearCurrentListeners();
    if (!currentClip) return;
    try {
      currentClip.pause?.();
      if ('currentTime' in currentClip) currentClip.currentTime = 0;
    } catch { /* bỏ qua */ }
    currentClip = null;
  }

  function stopCapacitorTts() {
    try {
      const cap = resolveCapacitorTts();
      if (cap && typeof cap.stop === 'function') {
        Promise.resolve(cap.stop()).catch(() => {});
      }
    } catch { /* bỏ qua */ }
  }

  function speakCapacitorFallback(text, { queue = false } = {}) {
    if (muted()) return null;
    const cap = resolveCapacitorTts();
    if (!cap || typeof cap.speak !== 'function') return null;
    try {
      if (!queue && typeof cap.stop === 'function') {
        Promise.resolve(cap.stop()).catch(() => {});
      }
      const promise = Promise.resolve(
        cap.speak({
          text: String(text),
          lang: SPEECH_LANG,
          rate: SPEECH_RATE,
          pitch: SPEECH_PITCH,
          volume: 1.0,
          category: 'ambient',
        }),
      ).catch(() => {});
      return { mode: 'capacitor', promise };
    } catch {
      return null;
    }
  }

  function playFile(src, text, queue) {
    const seq = queue ? cancelSeq : ++cancelSeq;
    const startNow = () => {
      clearQueuedClip();
      clearCurrentListeners();
      if (muted() || seq !== cancelSeq) return;
      try {
        const element = playClip(src);
        currentClip = element;
        const onFinish = () => {
          if (currentClip === element) {
            clearCurrentListeners();
            currentClip = null;
          }
        };
        currentCleanup = onFinish;
        element?.addEventListener?.('ended', onFinish, { once: true });
        element?.addEventListener?.('error', onFinish, { once: true });

        const handlePlayFailure = () => {
          const nextQueued = queuedPrevious === element ? queuedStart : null;
          if (currentClip === element) {
            clearCurrentListeners();
            currentClip = null;
          }
          clearQueuedClip();
          if (muted() || seq !== cancelSeq) return;
          const fallback = speakCapacitorFallback(text, { queue: false });
          if (fallback && nextQueued) {
            fallback.promise.finally(() => {
              if (!muted() && seq === cancelSeq) nextQueued();
            });
          } else if (nextQueued) {
            nextQueued();
          }
        };

        const result = element?.play?.();
        if (result && typeof result.catch === 'function') {
          result.catch(handlePlayFailure);
        }
      } catch {
        const nextQueued = queuedStart;
        clearCurrentListeners();
        clearQueuedClip();
        currentClip = null;
        if (muted() || seq !== cancelSeq) return;
        const fallback = speakCapacitorFallback(text, { queue: false });
        if (fallback && nextQueued) {
          fallback.promise.finally(() => {
            if (!muted() && seq === cancelSeq) nextQueued();
          });
        } else if (nextQueued) {
          nextQueued();
        }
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
    stopCapacitorTts();
    startNow();
    return 'clip';
  }

  function speak(text, { clipKey = null, queue = false } = {}) {
    if (!text) return false;
    if (muted()) return false;
    const src = clipKey && clips ? clips[clipKey] : null;
    if (src) return playFile(src, text, queue);
    if (!queue) {
      cancelSeq += 1;
      stopClip();
    }
    const fallback = speakCapacitorFallback(text, { queue });
    return fallback ? fallback.mode : false;
  }

  return {
    speak,
    cancel() {
      cancelSeq += 1;
      stopClip();
      stopCapacitorTts();
    },
    isAvailable() {
      const cap = resolveCapacitorTts();
      if (cap && typeof cap.speak === 'function') return true;
      return Boolean(clips && Object.keys(clips).length > 0);
    },
    hasClip: (clipKey) => Boolean(clipKey && clips && clips[clipKey]),
  };
}
