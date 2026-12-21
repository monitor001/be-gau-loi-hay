import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { MODULES } from '../src/curriculum.mjs';
import { AUDIO_CLIPS } from '../src/audio-clips.mjs';
import {
  SPEECH_LANG,
  SPEECH_RATE,
  SPEECH_PITCH,
  pickVietnameseVoice,
  createSpeechController,
} from '../src/speech.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_DIR = path.resolve(__dirname, '..');

function makeMockAudio(src, { failPlay = false } = {}) {
  const listeners = new Map();
  return {
    src,
    paused: false,
    ended: false,
    currentTime: 0,
    play() {
      if (failPlay) return Promise.reject(new Error('play blocked'));
      return Promise.resolve();
    },
    pause() {
      this.paused = true;
    },
    addEventListener(type, fn) {
      listeners.set(type, fn);
    },
    removeEventListener(type, fn) {
      if (listeners.get(type) === fn) listeners.delete(type);
    },
    triggerEnded() {
      this.ended = true;
      listeners.get('ended')?.();
    },
  };
}

test('100% audio clip coverage for all 75 situations + verdict + finish, all MP3 files exist on disk', () => {
  const requiredKeys = [];
  for (const mod of MODULES) {
    for (const lesson of mod.lessons) {
      for (const scene of lesson.situations) {
        requiredKeys.push(scene.id);
        for (const choice of scene.choices) {
          requiredKeys.push(`${scene.id}__ans-${choice.id}`);
          requiredKeys.push(`${scene.id}__fb-${choice.id}`);
        }
      }
    }
  }
  requiredKeys.push('verdict-correct', 'verdict-wrong', 'lesson-finish');

  assert.equal(requiredKeys.length, 528);
  assert.equal(Object.keys(AUDIO_CLIPS).length, 528);

  for (const key of requiredKeys) {
    const rel = AUDIO_CLIPS[key];
    assert.ok(rel, `Thiếu khóa audio: ${key}`);
    assert.ok(rel.startsWith('./assets/audio/') && rel.endsWith('.mp3'), `Đường dẫn không hợp lệ: ${rel}`);
    const fullPath = path.resolve(APP_DIR, rel);
    assert.equal(fs.existsSync(fullPath), true, `Thiếu file MP3 trên đĩa: ${fullPath}`);
    const stat = fs.statSync(fullPath);
    assert.ok(stat.size > 500, `File MP3 quá nhỏ hoặc rỗng: ${fullPath}`);
  }
});

test('priority 1: MP3 clip playback, queue chaining, and clean cancel without overlap', () => {
  const played = [];
  const speech = createSpeechController({
    clips: { a: './assets/audio/a.mp3', b: './assets/audio/b.mp3' },
    playClip: (src) => {
      const mock = makeMockAudio(src);
      played.push(mock);
      return mock;
    },
    capacitorTts: () => null,
    synth: () => null,
  });

  assert.equal(speech.hasClip('a'), true);
  assert.equal(speech.hasClip('missing'), false);

  assert.equal(speech.speak('Xin chào', { clipKey: 'a' }), 'clip');
  assert.equal(played.length, 1);

  // queue second clip: should wait until first ends
  assert.equal(speech.speak('Tiếp theo', { clipKey: 'b', queue: true }), 'clip');
  assert.equal(played.length, 1);
  played[0].triggerEnded();
  assert.equal(played.length, 2);
  assert.equal(played[1].src, './assets/audio/b.mp3');

  // cancel stops active clip cleanly
  speech.cancel();
  assert.equal(played[1].paused, true);
});

test('priority 2: Capacitor TextToSpeech fallback when no clip matches', () => {
  const calls = [];
  let stopped = 0;
  const mockCap = {
    speak(opts) { calls.push(opts); return Promise.resolve(); },
    stop() { stopped += 1; return Promise.resolve(); },
  };
  const speech = createSpeechController({
    clips: {},
    capacitorTts: () => mockCap,
    synth: () => null,
  });

  assert.equal(speech.isAvailable(), true);
  assert.equal(speech.speak('Bé Gấu giỏi lắm!'), 'capacitor');
  assert.equal(calls.length, 1);
  assert.equal(calls[0].lang, SPEECH_LANG);
  assert.equal(calls[0].rate, SPEECH_RATE);
  assert.equal(calls[0].pitch, SPEECH_PITCH);

  speech.cancel();
  assert.ok(stopped >= 1);
});

test('priority 3: Web Speech fallback & mute toggle blocks all speech', () => {
  const spoken = [];
  let cancelled = 0;
  let isMuted = false;
  const mockSynth = {
    getVoices: () => [
      { lang: 'en-US', name: 'English' },
      { lang: 'vi-VN', name: 'Vietnamese' },
    ],
    speak(u) { spoken.push(u); },
    cancel() { cancelled += 1; },
  };
  const speech = createSpeechController({
    clips: { hello: './assets/audio/hello.mp3' },
    capacitorTts: () => null,
    synth: () => mockSynth,
    muted: () => isMuted,
  });

  assert.equal(pickVietnameseVoice(mockSynth.getVoices()).lang, 'vi-VN');
  assert.equal(speech.speak('Xin chào'), 'voice');
  assert.equal(spoken.length, 1);
  assert.equal(spoken[0].lang, 'vi-VN');
  assert.equal(spoken[0].rate, 0.95);
  assert.equal(spoken[0].pitch, 1.05);

  isMuted = true;
  assert.equal(speech.speak('Không đọc khi tắt tiếng', { clipKey: 'hello' }), false);
  assert.equal(spoken.length, 1);

  speech.cancel();
  assert.ok(cancelled >= 1);
});
