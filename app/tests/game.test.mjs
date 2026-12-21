import { createGame, chooseOption, advanceScene, VERDICT } from '../src/game.mjs';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const SAMPLE_SCENES = [
  {
    id: 's1',
    choices: [
      { id: 'try-1', text: 'A', safe: false, feedback: 'Thử lại nhé.' },
      { id: 'safe', text: 'B', safe: true, feedback: 'Hay lắm!' },
      { id: 'try-2', text: 'C', safe: false, feedback: 'Chưa hay.' },
    ],
  },
  {
    id: 's2',
    choices: [
      { id: 'safe', text: 'OK', safe: true, feedback: 'Tuyệt vời!' },
      { id: 'try-1', text: 'No', safe: false, feedback: 'Thử cách khác.' },
      { id: 'try-2', text: 'No2', safe: false, feedback: 'Thử cách khác.' },
    ],
  },
];

test('pending → wrong → retry → correct → advance → complete', () => {
  const game = createGame(SAMPLE_SCENES);
  assert.equal(game.sceneIndex, 0);
  assert.equal(game.stars, 0);
  assert.equal(game.completed, false);

  // advance before correct should be a no-op
  assert.equal(advanceScene(game), game);

  const wrong = chooseOption(game, 'try-1');
  assert.equal(wrong.verdict, 'wrong');
  assert.equal(wrong.awaitingNext, false);
  assert.equal(wrong.attempts, 1);
  assert.equal(wrong.stars, 0);
  assert.equal(VERDICT.wrong.includes('hay'), true);

  const right = chooseOption(wrong, 'safe');
  assert.equal(right.verdict, 'correct');
  assert.equal(right.awaitingNext, true);
  assert.equal(right.stars, 1);
  assert.throws(() => chooseOption(right, 'safe'), /Tình huống kế tiếp/);

  const next = advanceScene(right);
  assert.equal(next.sceneIndex, 1);
  assert.equal(next.verdict, null);
  assert.equal(next.awaitingNext, false);

  const finalRight = chooseOption(next, 'safe');
  const finished = advanceScene(finalRight);
  assert.equal(finished.completed, true);
  assert.equal(finished.stars, 2);
  assert.throws(() => chooseOption(finished, 'safe'), /hoàn thành/);
});

test('chooseOption rejects unknown option id', () => {
  const game = createGame(SAMPLE_SCENES);
  assert.throws(() => chooseOption(game, 'missing-id'), /Không tìm thấy lựa chọn/);
});
