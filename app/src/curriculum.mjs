import { createGame } from './game.mjs';
import { LESSONS as XA_HOI } from '../content/approved/xa-hoi-luot.mjs';
import { LESSONS as LOI_HAY } from '../content/approved/loi-hay.mjs';
import { LESSONS as CAM_XUC } from '../content/approved/cam-xuc.mjs';
import { LESSONS as NHA_GON } from '../content/approved/nha-gon.mjs';

/** tracks: mam-3-6 | tieu-6-8 | all — MVP cùng bài, filter UI */
const MODULE_META = Object.freeze({
  'xa-hoi-luot': {
    id: 'xa-hoi-luot',
    title: 'Chơi công bằng & chờ lượt',
    icon: '🛝',
    overview: 'Chờ lượt, xếp hàng, chơi đúng luật, oẳn tù tì — một quy tắc mỗi bài.',
    tracks: Object.freeze(['mam-3-6', 'tieu-6-8']),
  },
  'loi-hay': {
    id: 'loi-hay',
    title: 'Lời hay & nhờ giúp',
    icon: '💬',
    overview: 'Cảm ơn, xin phép, xin lỗi rồi sửa, hỏi người lớn khi cần.',
    tracks: Object.freeze(['mam-3-6', 'tieu-6-8']),
  },
  'cam-xuc': {
    id: 'cam-xuc',
    title: 'Biết cảm xúc & làm dịu',
    icon: '💛',
    overview: 'Gọi tên cảm xúc, hít thở, nói thay vì ném — luôn nhờ người lớn.',
    tracks: Object.freeze(['mam-3-6', 'tieu-6-8']),
  },
  'nha-gon': {
    id: 'nha-gon',
    title: 'Nhà gọn & sạch tay',
    icon: '🏠',
    overview: 'Cất đồ chơi, rửa tay đúng lúc, dép ở cửa — luyện thật với ba mẹ.',
    tracks: Object.freeze(['mam-3-6', 'tieu-6-8']),
  },
});

function arrangeChoices(safeText, safeFeedback, unsafeChoices, safePosition) {
  const safe = { id: 'safe', text: safeText, safe: true, feedback: safeFeedback };
  const distractors = unsafeChoices.map((item, index) => ({
    id: `try-${index + 1}`,
    text: item.text,
    safe: false,
    feedback: item.feedback,
  }));
  const ordered = [];
  for (let i = 0; i < 3; i += 1) {
    ordered.push(i === safePosition ? safe : distractors.shift());
  }
  return ordered.map((item, index) => ({ ...item, icon: String(index + 1) }));
}

function toPlayableLesson(raw, order) {
  if (!raw?.situations || raw.situations.length !== 5) {
    throw new Error(`Bài ${raw?.id ?? '?'} phải có đúng 5 tình huống.`);
  }
  const meta = MODULE_META[raw.moduleId];
  if (!meta) throw new Error(`Thiếu module meta cho ${raw.moduleId}`);
  const situations = raw.situations.map((situation, index) => {
    const context = situation.context || situation.hazard || '';
    return {
      id: situation.id,
      lessonId: raw.id,
      moduleId: raw.moduleId,
      kind: raw.moduleId,
      icon: meta.icon,
      title: raw.title,
      prompt: situation.prompt,
      context,
      hazard: context,
      adultPresent: true,
      choices: arrangeChoices(
        situation.safeText || situation.kindText,
        situation.safeFeedback,
        situation.unsafeChoices,
        (order + index) % 3,
      ),
    };
  });
  return {
    id: raw.id,
    moduleId: raw.moduleId,
    gradeBand: raw.gradeBand,
    title: raw.title,
    objective: raw.objective,
    teacherPrompt: raw.teacherPrompt,
    parentNote: raw.parentNote ?? null,
    tracks: meta.tracks,
    situations,
  };
}

const ALL_RAW = [...XA_HOI, ...LOI_HAY, ...CAM_XUC, ...NHA_GON];
const PLAYABLE = ALL_RAW.map((lesson, index) => toPlayableLesson(lesson, index));

export const MODULES = Object.freeze(
  Object.values(MODULE_META).map((meta) => {
    const lessons = PLAYABLE.filter((lesson) => lesson.moduleId === meta.id);
    return Object.freeze({
      ...meta,
      lessons: Object.freeze(lessons),
      lessonCount: lessons.length,
      situationCount: lessons.reduce((sum, lesson) => sum + lesson.situations.length, 0),
    });
  }),
);

export const SERIES = Object.freeze({
  title: 'Bé Gấu Lời Hay',
  totalLessons: PLAYABLE.length,
  totalSituations: PLAYABLE.reduce((sum, lesson) => sum + lesson.situations.length, 0),
  moduleCount: MODULES.length,
});

export function modulesForTrack(track) {
  if (!track || track === 'all') return MODULES;
  return MODULES.filter((mod) => mod.tracks.includes(track));
}

export function createCurriculumState() {
  return {
    completedLessonIds: [],
    currentModuleId: null,
    currentLessonId: null,
    currentGame: null,
    track: 'mam-3-6',
  };
}

export function getCurriculumProgress(state) {
  const visible = modulesForTrack(state.track ?? 'all');
  const visibleLessonIds = new Set(visible.flatMap((mod) => mod.lessons.map((lesson) => lesson.id)));
  const completed = state.completedLessonIds.filter((id) => visibleLessonIds.has(id)).length;
  return { completed, total: visibleLessonIds.size };
}

export function selectLesson(state, lessonId) {
  const lesson = PLAYABLE.find((item) => item.id === lessonId);
  if (!lesson) throw new Error(`Không tìm thấy bài ${lessonId}`);
  return {
    ...state,
    currentModuleId: lesson.moduleId,
    currentLessonId: lesson.id,
    currentGame: createGame(lesson.situations),
  };
}

export function completeLesson(state) {
  const id = state.currentLessonId;
  if (!id) return state;
  const completedLessonIds = state.completedLessonIds.includes(id)
    ? state.completedLessonIds
    : [...state.completedLessonIds, id];
  return {
    ...state,
    completedLessonIds,
    currentGame: null,
    currentLessonId: null,
  };
}

export function returnToModuleHub(state) {
  return { ...state, currentLessonId: null, currentGame: null };
}

export function setTrack(state, track) {
  return { ...state, track };
}

export function findLesson(lessonId) {
  return PLAYABLE.find((item) => item.id === lessonId) ?? null;
}

export function findModule(moduleId) {
  return MODULES.find((item) => item.id === moduleId) ?? null;
}
