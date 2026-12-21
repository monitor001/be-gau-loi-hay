/** Smoke schema — chạy: node --experimental-vm-modules tests/smoke-content.mjs */
import { SERIES, MODULES, findLesson } from '../src/curriculum.mjs';

const errors = [];

if (SERIES.moduleCount !== 4) errors.push(`moduleCount ${SERIES.moduleCount} ≠ 4`);
if (SERIES.totalLessons !== 15) errors.push(`totalLessons ${SERIES.totalLessons} ≠ 15`);
if (SERIES.totalSituations !== 75) errors.push(`totalSituations ${SERIES.totalSituations} ≠ 75`);

for (const mod of MODULES) {
  for (const lesson of mod.lessons) {
    if (lesson.situations.length !== 5) {
      errors.push(`${lesson.id} situations=${lesson.situations.length}`);
    }
    if (!lesson.parentNote) errors.push(`${lesson.id} thiếu parentNote`);
    for (const scene of lesson.situations) {
      if (!scene.context && !scene.hazard) errors.push(`${scene.id} thiếu context`);
      if (!scene.choices || scene.choices.length !== 3) errors.push(`${scene.id} choices`);
      const safeCount = scene.choices.filter((c) => c.safe).length;
      if (safeCount !== 1) errors.push(`${scene.id} safeCount=${safeCount}`);
    }
    const again = findLesson(lesson.id);
    if (!again) errors.push(`findLesson miss ${lesson.id}`);
  }
}

if (errors.length) {
  console.error('FAIL');
  errors.forEach((e) => console.error(' -', e));
  process.exit(1);
}

console.log(`PASS ${SERIES.moduleCount} modules / ${SERIES.totalLessons} lessons / ${SERIES.totalSituations} situations`);
