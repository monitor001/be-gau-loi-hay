import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  MODULES,
  SERIES,
  createCurriculumState,
  selectLesson,
  completeLesson,
  returnToModuleHub,
  getCurriculumProgress,
  modulesForTrack,
  setTrack,
  findLesson,
  findModule,
} from '../src/curriculum.mjs';

test('curriculum counts: 4 modules / 15 lessons / 75 situations', () => {
  assert.equal(SERIES.moduleCount, 4);
  assert.equal(SERIES.totalLessons, 15);
  assert.equal(SERIES.totalSituations, 75);
  assert.equal(MODULES.length, 4);
});

test('all 75 situations have crisp Vietnamese copy, balanced safe positions, and child-safe wording', () => {
  const seenIds = new Set();
  const safePositions = [0, 0, 0];
  const forbiddenPatterns = [/\bmáu\b/i, /co-regulation/i, /chơi fair/i, /nhảy loạn/i, /làm ố tay áo/i, /nhảy với tay với/i];

  for (const mod of MODULES) {
    assert.ok(findModule(mod.id));
    for (const lesson of mod.lessons) {
      assert.ok(findLesson(lesson.id));
      assert.equal(lesson.situations.length, 5, `${lesson.id} phải có 5 tình huống`);
      assert.ok(lesson.objective?.trim().length > 5);
      assert.ok(lesson.teacherPrompt?.trim().length > 10);
      assert.ok(lesson.parentNote?.trim().length > 10);

      for (const scene of lesson.situations) {
        assert.equal(seenIds.has(scene.id), false, `Trùng id ${scene.id}`);
        seenIds.add(scene.id);
        assert.equal(scene.lessonId, lesson.id);
        assert.equal(scene.moduleId, mod.id);
        assert.ok(scene.context.length >= 6, `${scene.id} context quá ngắn`);
        assert.equal(
          scene.context[0],
          scene.context[0].toLocaleUpperCase('vi-VN'),
          `${scene.id} context chưa viết hoa chữ đầu: ${scene.context}`,
        );
        assert.ok(scene.prompt.length >= 15);
        assert.equal(scene.choices.length, 3);

        const safeIndex = scene.choices.findIndex((c) => c.safe);
        assert.notEqual(safeIndex, -1, `${scene.id} thiếu đáp án đúng`);
        assert.equal(scene.choices.filter((c) => c.safe).length, 1);
        safePositions[safeIndex] += 1;

        const allText = [
          lesson.title,
          lesson.objective,
          lesson.teacherPrompt,
          lesson.parentNote,
          scene.context,
          scene.prompt,
          ...scene.choices.flatMap((c) => [c.text, c.feedback]),
        ].join(' ');
        for (const pat of forbiddenPatterns) {
          assert.equal(pat.test(allText), false, `${scene.id} chứa từ chưa phù hợp (${pat})`);
        }
      }
    }
  }

  assert.equal(seenIds.size, 75);
  assert.deepEqual(safePositions, [25, 25, 25]);
});

test('curriculum state transitions & track filtering', () => {
  let state = createCurriculumState();
  assert.equal(getCurriculumProgress(state).completed, 0);
  assert.equal(getCurriculumProgress(state).total, 15);

  state = setTrack(state, 'tieu-6-8');
  assert.equal(modulesForTrack(state.track).length, 4);
  assert.equal(modulesForTrack('all').length, 4);

  state = selectLesson(state, 'kn-luot-l1');
  assert.equal(state.currentLessonId, 'kn-luot-l1');
  assert.equal(state.currentGame.scenes.length, 5);

  state = completeLesson(state);
  assert.deepEqual(state.completedLessonIds, ['kn-luot-l1']);
  assert.equal(getCurriculumProgress(state).completed, 1);

  // completing same lesson twice does not duplicate ID
  state = selectLesson(state, 'kn-luot-l1');
  state = completeLesson(state);
  assert.deepEqual(state.completedLessonIds, ['kn-luot-l1']);

  state = selectLesson(state, 'kn-loi-l1');
  state = returnToModuleHub(state);
  assert.equal(state.currentLessonId, null);
  assert.equal(state.currentGame, null);
});
