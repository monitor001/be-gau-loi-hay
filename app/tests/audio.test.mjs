import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createAudioController } from '../src/audio.mjs';

test('audio controller mute state & safe cue playback', () => {
  const audio = createAudioController();
  assert.equal(audio.isMuted(), false);

  audio.setMuted(true);
  assert.equal(audio.isMuted(), true);
  assert.doesNotThrow(() => audio.play('start'));
  assert.doesNotThrow(() => audio.play('correct'));
  assert.doesNotThrow(() => audio.play('wrong'));
  assert.doesNotThrow(() => audio.play('finish'));

  const toggled = audio.toggle();
  assert.equal(toggled, false);
  assert.equal(audio.isMuted(), false);
  // Even without window.AudioContext in Node, play() and cancel() must fail gracefully without throwing
  assert.doesNotThrow(() => audio.play('start'));
  assert.doesNotThrow(() => audio.play('correct'));
  assert.doesNotThrow(() => audio.play('finish'));
  assert.doesNotThrow(() => audio.cancel());
});
