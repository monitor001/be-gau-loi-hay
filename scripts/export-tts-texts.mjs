/** Xuất toàn bộ câu đọc tiếng Việt từ curriculum ra .tmp-audio/tts-texts.json cho VieNeu-TTS. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MODULES } from '../app/src/curriculum.mjs';
import { VERDICT } from '../app/src/game.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const TMP_DIR = path.join(ROOT, '.tmp-audio');
const OUT_FILE = path.join(TMP_DIR, 'tts-texts.json');

export const FINISH_PHRASE = 'Bé đã hoàn thành bài này rồi! Hãy cùng người lớn luyện thêm mỗi ngày nhé.';

function cleanSpeech(text) {
  return String(text ?? '')
    .replace(/\s+/g, ' ')
    .replace(/[“”"]/g, '')
    .replace(/\s*—\s*/g, ', ')
    .trim();
}

const items = [];
const seenKeys = new Set();

function pushItem(key, text) {
  if (seenKeys.has(key)) throw new Error(`Trùng khóa audio: ${key}`);
  seenKeys.add(key);
  items.push({ key, text: cleanSpeech(text) });
}

for (const mod of MODULES) {
  for (const lesson of mod.lessons) {
    for (const scene of lesson.situations) {
      const ctx = scene.context ? `Tình huống: ${scene.context}. ` : '';
      const rawPrompt = (scene.prompt ?? '').trim();
      const prompt = /[.!?…]$/.test(rawPrompt) ? rawPrompt : `${rawPrompt}.`;
      pushItem(scene.id, `${ctx}${prompt}`);

      for (const choice of scene.choices) {
        pushItem(`${scene.id}__ans-${choice.id}`, choice.text);
        pushItem(`${scene.id}__fb-${choice.id}`, choice.feedback);
      }
    }
  }
}

pushItem('verdict-correct', VERDICT.correct);
pushItem('verdict-wrong', VERDICT.wrong);
pushItem('lesson-finish', FINISH_PHRASE);

fs.mkdirSync(TMP_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, JSON.stringify(items, null, 2), 'utf8');
console.log(`Exported ${items.length} speech items -> ${OUT_FILE}`);
