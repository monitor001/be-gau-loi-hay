import { chooseOption, advanceScene, VERDICT } from './game.js';
import { createAudioController } from './audio.js';
import { createSpeechController } from './speech.js';
import { AUDIO_CLIPS } from './audio-clips.js';
import { showSituationArt } from './art.js';
import {
  MODULES,
  SERIES,
  createCurriculumState,
  selectLesson,
  completeLesson,
  returnToModuleHub,
  getCurriculumProgress,
  findModule,
  findLesson,
  modulesForTrack,
  setTrack,
} from './curriculum.js';

const PROGRESS_STORAGE_KEY = 'be-gau-loi-hay-progress-v1';
const OFFLINE_CACHE_NAME = 'be-gau-loi-hay-v4-948995b8';
const FINISH_PHRASE = 'Bé đã hoàn thành bài này rồi! Hãy cùng người lớn luyện thêm mỗi ngày nhé.';

const $ = (selector) => document.querySelector(selector);
const coverPanel = $('#coverPanel');
const modulePanel = $('#modulePanel');
const lessonPanel = $('#lessonPanel');
const gamePanel = $('#gamePanel');
const finishPanel = $('#finishPanel');
const moduleGrid = $('#moduleGrid');
const lessonGrid = $('#lessonGrid');
const choiceGrid = $('#choiceGrid');

function loadSavedProgress() {
  const base = createCurriculumState();
  try {
    const raw = window.localStorage?.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    const validIds = Array.isArray(parsed?.completedLessonIds)
      ? [...new Set(parsed.completedLessonIds.filter((id) => typeof id === 'string' && Boolean(findLesson(id))))]
      : [];
    const validTracks = ['mam-3-6', 'tieu-6-8', 'all'];
    const track = validTracks.includes(parsed?.track) ? parsed.track : base.track;
    return { ...base, completedLessonIds: validIds, track };
  } catch {
    return base;
  }
}

function saveProgress(state) {
  try {
    window.localStorage?.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify({
        completedLessonIds: state.completedLessonIds,
        track: state.track,
      }),
    );
  } catch { /* trình duyệt chặn hoặc đầy bộ nhớ: bỏ qua êm */ }
}

let curriculum = loadSavedProgress();
let activeModule = null;
let activeLesson = null;
let game = null;
let lastScene = null;
let lastCueKey = null;
let queueNextCue = false;
let pendingChoice = null;
let resetConfirmPending = false;
let resetConfirmTimer = null;
let speechDelayTimer = null;

const audio = createAudioController();
const speech = createSpeechController({ muted: () => audio.isMuted() });

function playCue(kind) {
  try { audio.play(kind); } catch { /* bỏ qua */ }
}

function say(text, options) {
  try { return speech.speak(text, options); } catch { return false; }
}

function stopSpeaking() {
  if (speechDelayTimer) {
    clearTimeout(speechDelayTimer);
    speechDelayTimer = null;
  }
  try { audio.cancel?.(); } catch { /* bỏ qua */ }
  try { speech.cancel(); } catch { /* bỏ qua */ }
}

function playCueThen(kind, fn, delayMs = 150) {
  if (speechDelayTimer) {
    clearTimeout(speechDelayTimer);
    speechDelayTimer = null;
  }
  playCue(kind);
  if (audio.isMuted()) return;
  speechDelayTimer = setTimeout(() => {
    speechDelayTimer = null;
    if (!audio.isMuted()) fn();
  }, delayMs);
}

function setScreen(screen) {
  coverPanel.hidden = screen !== 'cover';
  modulePanel.hidden = screen !== 'modules';
  lessonPanel.hidden = screen !== 'lessons';
  gamePanel.hidden = screen !== 'game';
  finishPanel.hidden = screen !== 'finish';
}

function clearResetConfirmState() {
  resetConfirmPending = false;
  if (resetConfirmTimer) {
    clearTimeout(resetConfirmTimer);
    resetConfirmTimer = null;
  }
  const btn = $('#resetProgressButton');
  if (btn) {
    btn.classList.remove('is-confirming');
    btn.textContent = '↺ Đặt lại tiến độ';
  }
}

function renderProgress() {
  const progress = getCurriculumProgress(curriculum);
  $('#curriculumProgress').textContent = `${progress.completed} / ${progress.total}`;
  $('#curriculumProgressFill').style.width = `${(progress.completed / Math.max(progress.total, 1)) * 100}%`;
  const resetBtn = $('#resetProgressButton');
  if (resetBtn) {
    const hasProgress = curriculum.completedLessonIds.length > 0;
    resetBtn.hidden = !hasProgress;
    if (!hasProgress) clearResetConfirmState();
  }
}

function onResetProgressClick() {
  const btn = $('#resetProgressButton');
  if (!btn || curriculum.completedLessonIds.length === 0) return;
  if (!resetConfirmPending) {
    resetConfirmPending = true;
    btn.classList.add('is-confirming');
    btn.textContent = 'Chạm lại để đặt lại tiến độ?';
    if (resetConfirmTimer) clearTimeout(resetConfirmTimer);
    resetConfirmTimer = setTimeout(clearResetConfirmState, 5000);
    return;
  }
  clearResetConfirmState();
  curriculum = { ...curriculum, completedLessonIds: [] };
  saveProgress(curriculum);
  renderModuleList();
}

function openModuleCatalogue() {
  clearResetConfirmState();
  renderModuleList();
  setScreen('modules');
  $('#hubTitle').focus();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function returnToCover() {
  clearResetConfirmState();
  curriculum = returnToModuleHub(curriculum);
  activeModule = null;
  activeLesson = null;
  game = null;
  lastCueKey = null;
  stopSpeaking();
  setScreen('cover');
  $('#coverTitle').focus();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderModuleList() {
  renderProgress();
  const track = curriculum.track ?? 'mam-3-6';
  document.querySelectorAll('[data-track-btn]').forEach((btn) => {
    const active = btn.getAttribute('data-track-btn') === track;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    btn.classList.toggle('is-active', active);
  });
  const eyebrow = $('#hubEyebrow');
  if (eyebrow) {
    eyebrow.textContent =
      track === 'mam-3-6'
        ? 'LỘ TRÌNH MẦM · 3–6 TUỔI'
        : track === 'tieu-6-8'
          ? 'LỘ TRÌNH TIỂU · 6–8 TUỔI'
          : 'LỘ TRÌNH ĐẦY ĐỦ · MỌI MODULE';
  }
  const list = modulesForTrack(track);
  moduleGrid.replaceChildren(...list.map((mod) => {
    const done = mod.lessons.filter((lesson) => curriculum.completedLessonIds.includes(lesson.id)).length;
    const card = document.createElement('article');
    card.className = `grade-card${done === mod.lessons.length ? ' completed' : ''}`;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'grade-card-button';
    button.setAttribute('aria-label', `Xem ${mod.lessonCount} bài của ${mod.title}`);

    const icon = document.createElement('span');
    icon.className = 'grade-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = mod.icon;
    const label = document.createElement('span');
    label.className = 'grade-label';
    label.textContent = 'BƯỚC 1 · MODULE';
    const title = document.createElement('strong');
    title.className = 'grade-title';
    title.textContent = mod.title;
    const overview = document.createElement('span');
    overview.className = 'grade-overview';
    overview.textContent = mod.overview;
    const meta = document.createElement('span');
    meta.className = 'grade-meta';
    meta.textContent = `${done} / ${mod.lessonCount} bài · ${mod.situationCount} tình huống`;
    const action = document.createElement('span');
    action.className = 'grade-card-action';
    action.textContent = 'Chọn module này →';

    button.append(icon, label, title, overview, meta, action);
    button.addEventListener('click', () => openModule(mod.id));
    card.append(button);
    return card;
  }));
}

function onSelectTrack(track) {
  curriculum = setTrack(curriculum, track);
  saveProgress(curriculum);
  renderModuleList();
}

function openModule(moduleId) {
  activeModule = findModule(moduleId);
  if (!activeModule) return;
  renderLessonList();
  setScreen('lessons');
  $('#lessonPageTitle').focus();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderLessonList() {
  const lessons = activeModule.lessons;
  const done = lessons.filter((lesson) => curriculum.completedLessonIds.includes(lesson.id)).length;
  $('#lessonPageEyebrow').textContent = `BƯỚC 2 · ${activeModule.title.toLocaleUpperCase('vi-VN')}`;
  $('#lessonPageTitle').textContent = `Chọn bài · ${activeModule.title}`;
  $('#lessonPageDescription').textContent = `${activeModule.overview} Mỗi bài 5 tình huống. Sau bài, luyện thêm với người lớn theo ghi chú phụ huynh.`;
  $('#gradeLessonProgress').textContent = `${done} / ${lessons.length}`;
  lessonGrid.replaceChildren(...lessons.map((lesson, index) => {
    const completed = curriculum.completedLessonIds.includes(lesson.id);
    const card = document.createElement('article');
    card.className = `lesson-card${completed ? ' is-complete' : ''}`;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'lesson-card-button';
    button.setAttribute('aria-label', `Bắt đầu bài ${index + 1}: ${lesson.title}`);
    const heading = document.createElement('span');
    heading.className = 'lesson-card-heading';
    const number = document.createElement('span');
    number.className = 'lesson-number';
    number.textContent = `BÀI ${index + 1}`;
    const status = document.createElement('span');
    status.className = 'lesson-status';
    status.textContent = completed ? 'ĐÃ HỌC ✓' : '5 TÌNH HUỐNG';
    heading.append(number, status);
    const title = document.createElement('strong');
    title.className = 'lesson-title';
    title.textContent = lesson.title;
    const objective = document.createElement('span');
    objective.className = 'lesson-card-objective';
    objective.textContent = lesson.objective;
    const band = document.createElement('span');
    band.className = 'lesson-card-action';
    band.textContent = completed ? 'Học lại bài →' : 'Bắt đầu →';
    button.append(heading, title, objective, band);
    button.addEventListener('click', () => startLesson(lesson.id));
    card.append(button);
    return card;
  }));
}

function startLesson(lessonId) {
  curriculum = selectLesson(curriculum, lessonId);
  activeLesson = findLesson(lessonId);
  activeModule = findModule(activeLesson.moduleId);
  game = curriculum.currentGame;
  lastCueKey = null;
  queueNextCue = false;
  stopSpeaking();
  renderGame();
  $('#sceneTitle').focus();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function returnToLessons() {
  curriculum = returnToModuleHub(curriculum);
  game = null;
  lastCueKey = null;
  stopSpeaking();
  if (!activeModule) {
    returnToModules();
    return;
  }
  renderLessonList();
  setScreen('lessons');
  $('#lessonPageTitle').focus();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function returnToModules() {
  clearResetConfirmState();
  curriculum = returnToModuleHub(curriculum);
  activeModule = null;
  activeLesson = null;
  game = null;
  lastCueKey = null;
  stopSpeaking();
  renderModuleList();
  setScreen('modules');
  $('#hubTitle').focus();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function completeLessonFlow() {
  curriculum = completeLesson({ ...curriculum, currentGame: game });
  saveProgress(curriculum);
  renderProgress();
  const progress = getCurriculumProgress(curriculum);
  const lessonNumber = activeModule.lessons.findIndex((lesson) => lesson.id === activeLesson.id) + 1;
  $('#finishEyebrow').textContent = `${progress.completed} / ${progress.total} BÀI ĐÃ HỌC`;
  $('#finishTitle').textContent = `Bài ${lessonNumber}: ${activeLesson.title} · Hoàn thành!`;
  $('#finishCopy').textContent = `Bé đã xử lý ${game.scenes.length} tình huống. Tiến độ: ${progress.completed}/${progress.total} bài.`;
  $('#classPrompt').textContent = activeLesson.teacherPrompt;
  const parentBlock = $('#parentNoteBlock');
  const parentText = $('#parentNote');
  if (parentBlock && parentText) {
    if (activeLesson.parentNote) {
      parentBlock.hidden = false;
      parentText.textContent = activeLesson.parentNote;
    } else {
      parentBlock.hidden = true;
      parentText.textContent = '';
    }
  }
  $('#returnHubButton').textContent = `Về danh sách bài · ${activeModule.title}`;
  $('#restartButton').textContent = 'Học lại bài này ↻';
  $('#finishSafetyNote').textContent = 'Ngoài đời, bé luôn cần người lớn đồng hành. Luyện thêm 5–10 phút theo gợi ý phụ huynh nhé.';
  $('#finishStars').textContent = Array(game.scenes.length).fill('★').join(' ');
  lastCueKey = null;
  stopSpeaking();
  playCueThen('finish', () => say(FINISH_PHRASE, { clipKey: 'lesson-finish' }), 300);
  setScreen('finish');
  $('#finishTitle').focus?.();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function speakSituation(scene, { queue = false } = {}) {
  if (!scene) return;
  const context = scene.context || scene.hazard ? `Tình huống: ${scene.context || scene.hazard}. ` : '';
  const rawPrompt = (scene.prompt ?? '').trim();
  const prompt = /[.!?…]$/.test(rawPrompt) ? rawPrompt : `${rawPrompt}.`;
  if (!queue) stopSpeaking();
  say(`${context}${prompt}`, { clipKey: scene.id, queue });
}

function speakChoiceText(scene, choice) {
  if (!choice) return;
  stopSpeaking();
  const clipKey = scene ? `${scene.id}__ans-${choice.id}` : null;
  playCueThen('start', () => say(choice.text.replace(/[.\s]+$/, ''), { clipKey }), 140);
}

function onPickChoice(choice) {
  if (!game || game.awaitingNext || game.completed) return;
  if (game.verdict) {
    game = {
      ...game,
      verdict: null,
      feedback: 'Chạm một đáp án để nghe nội dung.',
      feedbackKind: 'hint',
    };
    paintArt({ result: false, correct: false });
  }
  pendingChoice = choice;
  speakChoiceText(lastScene, choice);
  highlightPendingChoice();
  renderConfirmAndFeedback();
}

function onConfirmChoice() {
  if (!game || !pendingChoice || game.awaitingNext || game.completed) return;
  const choice = pendingChoice;
  const confirmedId = choice.id;
  pendingChoice = null;
  const wasSafe = choice.safe;
  game = chooseOption(game, choice.id);
  stopSpeaking();
  const fbKey = lastScene ? `${lastScene.id}__fb-${choice.id}` : null;
  const verdictKey = game.verdict;
  const feedbackText = choice.feedback;
  playCueThen(wasSafe ? 'correct' : 'wrong', () => {
    say(VERDICT[verdictKey], { clipKey: `verdict-${verdictKey}` });
    say(feedbackText, { clipKey: fbKey, queue: true });
  }, wasSafe ? 220 : 170);
  queueNextCue = false;
  paintArt({ result: !wasSafe, correct: wasSafe });
  choiceGrid.querySelectorAll('.choice-button').forEach((button) => {
    const selected = button.id === `choice-${confirmedId}`;
    button.classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', selected ? 'true' : 'false');
    if (wasSafe) button.disabled = true;
  });
  if (wasSafe) {
    $('#stars').textContent = `${'★ '.repeat(game.stars)}${'☆ '.repeat(game.scenes.length - game.stars)}`.trim();
    $('#progressFill').style.width = `${(game.stars / game.scenes.length) * 100}%`;
  }
  renderConfirmAndFeedback();
}

function highlightPendingChoice() {
  choiceGrid.querySelectorAll('.choice-button').forEach((button) => {
    const selected = pendingChoice && button.id === `choice-${pendingChoice.id}`;
    button.classList.toggle('is-selected', Boolean(selected));
    button.setAttribute('aria-pressed', selected ? 'true' : 'false');
  });
}

function renderConfirmAndFeedback() {
  const confirm = $('#confirmChoiceButton');
  const verdict = $('#verdict');
  const next = $('#nextSceneButton');
  const feedback = $('#feedback');
  if (!confirm || !verdict || !next || !feedback) return;

  const waitingNext = Boolean(game?.awaitingNext);
  const canConfirm = Boolean(pendingChoice && game && !waitingNext && !game.completed);

  confirm.hidden = waitingNext;
  confirm.disabled = !canConfirm;
  confirm.setAttribute('aria-disabled', canConfirm ? 'false' : 'true');

  if (game?.verdict) {
    verdict.hidden = false;
    verdict.textContent = VERDICT[game.verdict];
    verdict.className = `verdict verdict-${game.verdict}`;
  } else {
    verdict.hidden = true;
    verdict.textContent = '';
    verdict.className = 'verdict';
  }

  next.hidden = !waitingNext;
  next.textContent = game && game.sceneIndex + 1 >= game.scenes.length
    ? 'Xem kết quả bài học →'
    : 'Tình huống kế tiếp →';

  if (game?.verdict) {
    feedback.textContent = game.feedback;
    feedback.className = `feedback ${game.feedbackKind}`;
  } else if (pendingChoice) {
    feedback.textContent = 'Đã nghe đáp án. Bấm “Chọn đáp án” để xem đúng hay chưa hay nhé.';
    feedback.className = 'feedback hint';
  } else {
    feedback.textContent = 'Chạm một đáp án để nghe nội dung. Chưa chấm điểm.';
    feedback.className = 'feedback hint';
  }
}

function paintArt({ result = false, correct = false } = {}) {
  const scene = lastScene;
  const canvas = $('#sceneArt');
  const artImage = $('#sceneArtImage');
  if (!scene || !canvas) return;
  const artLabel = `${scene.title}. ${scene.context || scene.hazard}. ${scene.prompt}`;
  showSituationArt(artImage, canvas, scene.id, artLabel, {
    context: scene.context || scene.hazard,
    moduleId: activeLesson?.moduleId,
    lessonId: activeLesson?.id,
    result,
    correct,
  });
}

function renderGame() {
  if (game.completed) {
    completeLessonFlow();
    return;
  }
  pendingChoice = null;
  setScreen('game');
  const scene = game.scenes[game.sceneIndex];
  lastScene = scene;
  const lessonNumber = activeModule.lessons.findIndex((lesson) => lesson.id === activeLesson.id) + 1;
  $('#activityLabel').textContent = `BƯỚC 3 · ${activeModule.title} · BÀI ${lessonNumber}`.toLocaleUpperCase('vi-VN');
  $('#sceneProgress').textContent = `${game.sceneIndex + 1} / ${game.scenes.length}`;
  $('#sceneKicker').textContent = `TÌNH HUỐNG ${game.sceneIndex + 1} / ${game.scenes.length} · ${activeModule.title}`;
  $('#sceneTitle').textContent = scene.title;
  $('#scenePrompt').textContent = scene.prompt;
  $('#lessonObjective').textContent = activeLesson.objective;
  $('#sceneStamp').textContent = `${scene.icon} · ${activeModule.title}`;
  $('#hazardLabel').textContent = `TÌNH HUỐNG: ${scene.context || scene.hazard || 'Cùng xử lý'}`;
  $('#stars').textContent = `${'★ '.repeat(game.stars)}${'☆ '.repeat(game.scenes.length - game.stars)}`.trim();
  $('#progressFill').style.width = `${(game.stars / game.scenes.length) * 100}%`;
  $('#exitActivityButton').textContent = '← Danh sách bài';

  paintArt({ result: false, correct: false });

  const locked = Boolean(game.awaitingNext);
  choiceGrid.replaceChildren(...scene.choices.map((choice) => {
    const button = document.createElement('button');
    button.className = 'choice-button';
    button.id = `choice-${choice.id}`;
    button.type = 'button';
    button.disabled = locked;
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-label', `Nghe đáp án: ${choice.text}`);

    const icon = document.createElement('span');
    icon.className = 'choice-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = choice.icon;

    const text = document.createElement('span');
    text.className = 'choice-text';
    text.textContent = choice.text;

    const audioHint = document.createElement('span');
    audioHint.className = 'choice-audio-hint';
    audioHint.setAttribute('aria-hidden', 'true');
    audioHint.textContent = '🔊';

    button.append(icon, text, audioHint);
    button.addEventListener('click', () => onPickChoice(choice));
    return button;
  }));
  renderConfirmAndFeedback();
  cueCurrentSituation();
}

function cueCurrentSituation() {
  if (!activeLesson || !game) return;
  const scene = game.scenes[game.sceneIndex];
  const cueKey = `${activeLesson.id}:${game.sceneIndex}`;
  if (cueKey === lastCueKey) return;
  lastCueKey = cueKey;
  const queued = queueNextCue;
  queueNextCue = false;
  if (!queued) stopSpeaking();
  playCueThen('start', () => speakSituation(scene, { queue: queued }), 140);
}

function updateSoundLabel() {
  const muted = audio.isMuted();
  $('#soundToggle').setAttribute('aria-pressed', muted ? 'false' : 'true');
  $('#soundToggleLabel').textContent = muted ? 'Âm thanh: tắt' : 'Âm thanh: bật';
  $('.sound-icon').textContent = muted ? '🔇' : '🔊';
}

function attachHorizontalSwipe(element, onSwipe) {
  if (!element) return;
  let drag = null;
  const blocked = (target) => Boolean(target && target.closest
    && target.closest('button, a, input, select, textarea, label, [role="button"]'));

  element.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (blocked(e.target)) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: Date.now(), axis: null };
    try { element.setPointerCapture(e.pointerId); } catch { /* ignore */ }
  });

  element.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (!drag.axis) {
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) drag.axis = 'x';
      else if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) drag.axis = 'y';
    }
  });

  const endDrag = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    const elapsed = Date.now() - drag.t;
    const horizontal = drag.axis === 'x' || (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2);
    const threshold = Math.min(90, Math.max(42, element.clientWidth * 0.14));
    const isSwipe = horizontal && Math.abs(dx) >= threshold && elapsed < 900;
    drag = null;
    try { element.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
    if (isSwipe) onSwipe(dx < 0 ? 1 : -1);
  };

  element.addEventListener('pointerup', endDrag);
  element.addEventListener('pointercancel', (e) => {
    if (drag && e.pointerId === drag.id) drag = null;
  });
}

function goToNextScene() {
  const next = $('#nextSceneButton');
  if (next && next.getClientRects().length > 0 && !next.disabled) {
    next.click();
    return true;
  }
  return false;
}

function rewindScene() {
  if (!game || game.completed || game.sceneIndex <= 0) return;
  stopSpeaking();
  pendingChoice = null;
  const prevIndex = game.sceneIndex - 1;
  game = {
    ...game,
    sceneIndex: prevIndex,
    stars: prevIndex,
    awaitingNext: false,
    verdict: null,
    feedback: 'Chọn cách giúp Bé Gấu nhé!',
    feedbackKind: 'hint',
  };
  queueNextCue = false;
  renderGame();
}

function goToAdjacentLesson(delta) {
  if (!activeModule || !activeLesson) return;
  const index = activeModule.lessons.findIndex((lesson) => lesson.id === activeLesson.id);
  const target = activeModule.lessons[index + delta];
  if (target) startLesson(target.id);
}

function handleLessonKeydown(e) {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  const target = e.target;
  if (target && target.closest && target.closest('input, textarea, select, [contenteditable="true"]')) return;
  const gameVisible = $('#gamePanel').getClientRects().length > 0;
  const finishVisible = $('#finishPanel').getClientRects().length > 0;
  if (gameVisible) {
    e.preventDefault();
    if (e.key === 'ArrowRight') goToNextScene();
    else rewindScene();
  } else if (finishVisible) {
    e.preventDefault();
    goToAdjacentLesson(e.key === 'ArrowRight' ? 1 : -1);
  }
}

function setupLessonSwipe() {
  attachHorizontalSwipe(document.querySelector('.scene-card'), (direction) => {
    if (direction > 0) goToNextScene();
    else rewindScene();
  });
  attachHorizontalSwipe($('#finishPanel'), (direction) => goToAdjacentLesson(direction));
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  const register = () => {
    navigator.serviceWorker.register('./sw.js').catch(() => { /* bỏ qua nếu môi trường không hỗ trợ */ });
  };
  if (document.readyState === 'complete') {
    register();
  } else {
    window.addEventListener('load', register, { once: true });
  }
}

async function cacheAllAudio(button) {
  const status = $('#offlineCacheStatus');
  if (!status) return;
  if (!('caches' in window) || location.protocol === 'file:') {
    status.textContent = 'Trình duyệt này chưa hỗ trợ lưu offline; bé vẫn nghe giọng đọc bình thường khi có mạng.';
    return;
  }
  const sources = Object.values(AUDIO_CLIPS);
  button.disabled = true;
  status.textContent = `Đang tải âm thanh tiếng Việt… 0 / ${sources.length}`;
  try {
    const cache = await caches.open(OFFLINE_CACHE_NAME);
    const batchSize = 25;
    for (let index = 0; index < sources.length; index += batchSize) {
      const slice = sources.slice(index, index + batchSize);
      await cache.addAll(slice);
      const doneCount = Math.min(index + batchSize, sources.length);
      status.textContent = `Đang tải âm thanh tiếng Việt… ${doneCount} / ${sources.length}`;
    }
    status.textContent = `✓ Đã lưu đủ ${sources.length} câu đọc tiếng Việt. Bé có thể học offline không cần mạng!`;
    button.textContent = '✓ Đã tải âm thanh offline';
  } catch {
    status.textContent = 'Chưa tải xong toàn bộ âm thanh — hãy kiểm tra mạng rồi thử lại nhé.';
    button.disabled = false;
  }
}

$('#coverFactsLessons').textContent = String(SERIES.totalLessons);
$('#coverFactsSituations').textContent = String(SERIES.totalSituations);
$('#coverFactsModules').textContent = String(SERIES.moduleCount);

document.querySelectorAll('[data-track-btn]').forEach((btn) => {
  btn.addEventListener('click', () => onSelectTrack(btn.getAttribute('data-track-btn')));
});

$('#startCourseButton').addEventListener('click', openModuleCatalogue);
$('#offlineCacheButton')?.addEventListener('click', (event) => cacheAllAudio(event.currentTarget));
$('#resetProgressButton')?.addEventListener('click', onResetProgressClick);
$('#backToCoverButton').addEventListener('click', returnToCover);
$('#backToModules').addEventListener('click', returnToModules);
$('#exitActivityButton').addEventListener('click', returnToLessons);
$('#confirmChoiceButton').addEventListener('click', onConfirmChoice);
$('#nextSceneButton').addEventListener('click', () => {
  if (!game?.awaitingNext) return;
  stopSpeaking();
  pendingChoice = null;
  const finishing = game.sceneIndex + 1 >= game.scenes.length;
  game = advanceScene(game);
  queueNextCue = false;
  if (finishing || game.completed) {
    completeLessonFlow();
    return;
  }
  renderGame();
});
$('#returnHubButton').addEventListener('click', returnToLessons);
$('#restartButton').addEventListener('click', () => {
  if (!activeLesson) return;
  startLesson(activeLesson.id);
});
$('#speakSceneButton').addEventListener('click', () => {
  stopSpeaking();
  playCueThen('start', () => speakSituation(lastScene, { queue: false }), 140);
});
$('#soundToggle').addEventListener('click', () => {
  audio.toggle();
  if (audio.isMuted()) stopSpeaking();
  updateSoundLabel();
});

setupLessonSwipe();
window.addEventListener('keydown', handleLessonKeydown);

document.querySelector('.brand')?.addEventListener('click', (event) => {
  event.preventDefault();
  returnToCover();
});

updateSoundLabel();
renderProgress();
setScreen('cover');
registerServiceWorker();

void MODULES;
