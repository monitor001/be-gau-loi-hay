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
    listenerCount(type) {
      return listeners.get(type)?.size ?? 0;
    },
    play() {
      if (failPlay) return Promise.reject(new Error('play blocked'));
      return Promise.resolve();
    },
    pause() {
      this.paused = true;
    },
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type).add(fn);
    },
    removeEventListener(type, fn) {
      listeners.get(type)?.delete(fn);
    },
    triggerEnded() {
      this.ended = true;
      const set = listeners.get('ended');
      if (!set) return;
      for (const fn of [...set]) {
        set.delete(fn);
        fn();
      }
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

test('priority 1: MP3 clip playback, queue chaining, listener cleanup, and clean cancel without overlap', () => {
  const played = [];
  const speech = createSpeechController({
    clips: { a: './assets/audio/a.mp3', b: './assets/audio/b.mp3' },
    playClip: (src) => {
      const mock = makeMockAudio(src);
      played.push(mock);
      return mock;
    },
    capacitorTts: () => null,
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
  assert.equal(played[0].listenerCount('ended'), 0);
  assert.equal(played[0].listenerCount('error'), 0);

  // cancel stops active clip and removes listeners cleanly
  speech.cancel();
  assert.equal(played[1].paused, true);
  assert.equal(played[1].listenerCount('ended'), 0);
  assert.equal(played[1].listenerCount('error'), 0);
});

test('queued clip still triggers when first clip play() rejects without ended/error event', async () => {
  const played = [];
  const speech = createSpeechController({
    clips: { a: './assets/audio/a.mp3', b: './assets/audio/b.mp3' },
    playClip: (src) => {
      const mock = makeMockAudio(src, { failPlay: src.endsWith('a.mp3') });
      played.push(mock);
      return mock;
    },
    capacitorTts: () => null,
  });

  assert.equal(speech.speak('Kết luận', { clipKey: 'a' }), 'clip');
  assert.equal(speech.speak('Phản hồi', { clipKey: 'b', queue: true }), 'clip');
  assert.equal(played.length, 1);

  await new Promise((resolve) => setTimeout(resolve, 10));
  assert.equal(played.length, 2);
  assert.equal(played[1].src, './assets/audio/b.mp3');
  assert.equal(played[0].listenerCount('ended'), 0);
  assert.equal(played[0].listenerCount('error'), 0);
});

test('rejected first clip falls back to Capacitor TTS before starting queued clip', async () => {
  const played = [];
  const capCalls = [];
  const speech = createSpeechController({
    clips: { a: './assets/audio/a.mp3', b: './assets/audio/b.mp3' },
    playClip: (src) => {
      const mock = makeMockAudio(src, { failPlay: src.endsWith('a.mp3') });
      played.push(mock);
      return mock;
    },
    capacitorTts: () => ({
      speak(opts) { capCalls.push(opts); return Promise.resolve(); },
      stop() { return Promise.resolve(); },
    }),
  });

  speech.speak('Kết luận', { clipKey: 'a' });
  speech.speak('Phản hồi', { clipKey: 'b', queue: true });

  await new Promise((resolve) => setTimeout(resolve, 10));
  assert.equal(capCalls.length, 1);
  assert.equal(capCalls[0].text, 'Kết luận');
  assert.equal(played.length, 2);
  assert.equal(played[1].src, './assets/audio/b.mp3');
});

test('priority 2: Capacitor TextToSpeech fallback when no clip matches & mute blocks speech', () => {
  const calls = [];
  let stopped = 0;
  let isMuted = false;
  const mockCap = {
    speak(opts) { calls.push(opts); return Promise.resolve(); },
    stop() { stopped += 1; return Promise.resolve(); },
  };
  const speech = createSpeechController({
    clips: { hello: './assets/audio/hello.mp3' },
    capacitorTts: () => mockCap,
    muted: () => isMuted,
  });

  assert.equal(speech.isAvailable(), true);
  assert.equal(speech.speak('Bé Gấu giỏi lắm!'), 'capacitor');
  assert.equal(calls.length, 1);
  assert.equal(calls[0].lang, SPEECH_LANG);
  assert.equal(calls[0].rate, SPEECH_RATE);
  assert.equal(calls[0].pitch, SPEECH_PITCH);

  isMuted = true;
  assert.equal(speech.speak('Không đọc khi tắt tiếng', { clipKey: 'hello' }), false);
  assert.equal(calls.length, 1);

  speech.cancel();
  assert.ok(stopped >= 1);
});
