import assert from 'node:assert/strict';
import { test } from 'node:test';
import { MODULES } from '../src/curriculum.mjs';
import {
  RASTER_ART_ENABLED,
  SCENE_THEMES,
  pickSceneTheme,
  drawSceneArt,
  showSituationArt,
} from '../src/art.mjs';

function createMockCanvas(width = 960, height = 380) {
  const texts = [];
  const ctx = {
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    lineCap: 'butt',
    font: '',
    textAlign: 'left',
    textBaseline: 'alphabetic',
    save() {},
    restore() {},
    translate() {},
    scale() {},
    rotate() {},
    beginPath() {},
    closePath() {},
    clip() {},
    moveTo() {},
    lineTo() {},
    arc() {},
    arcTo() {},
    ellipse() {},
    bezierCurveTo() {},
    quadraticCurveTo() {},
    fill() {},
    stroke() {},
    fillRect() {},
    createLinearGradient() {
      return { addColorStop() {} };
    },
    measureText(text) {
      return { width: String(text).length * 9 };
    },
    fillText(text) {
      texts.push(String(text));
    },
  };
  const attrs = new Map();
  return {
    width,
    height,
    hidden: false,
    texts,
    getContext(kind) {
      return kind === '2d' ? ctx : null;
    },
    setAttribute(k, v) {
      attrs.set(k, v);
    },
    getAttribute(k) {
      return attrs.get(k);
    },
  };
}

test('RASTER_ART_ENABLED is false to avoid 404 console errors', () => {
  assert.equal(RASTER_ART_ENABLED, false);
});

test('all 75 situations map to valid distinct themes and draw cleanly with Vietnamese labels', () => {
  const usedThemes = new Set();

  for (const mod of MODULES) {
    for (const lesson of mod.lessons) {
      for (const scene of lesson.situations) {
        const theme = pickSceneTheme({
          context: scene.context,
          moduleId: mod.id,
          lessonId: lesson.id,
        });
        assert.ok(SCENE_THEMES.includes(theme), `Theme không hợp lệ cho ${scene.id}: ${theme}`);
        usedThemes.add(theme);

        const canvas = createMockCanvas();
        const renderedTheme = drawSceneArt(canvas, {
          context: scene.context,
          moduleId: mod.id,
          lessonId: lesson.id,
        });
        assert.equal(renderedTheme, theme);
        assert.ok(
          canvas.texts.some((t) => t.startsWith(scene.context.slice(0, 8))),
          `${scene.id} chưa vẽ nhãn ngữ cảnh tiếng Việt`,
        );
      }
    }
  }

  // Should use at least 8 distinct scene themes across the 75 situations
  assert.ok(usedThemes.size >= 8, `Quá ít bối cảnh khác nhau: ${usedThemes.size}`);
});

test('drawSceneArt renders happy overlay when correct and warm non-scary coaching when result', () => {
  const happyCanvas = createMockCanvas();
  drawSceneArt(happyCanvas, {
    context: 'Xếp hàng cầu trượt',
    moduleId: 'xa-hoi-luot',
    lessonId: 'kn-luot-l1',
    correct: true,
  });
  assert.ok(happyCanvas.texts.some((t) => t.includes('Hay lắm')));

  const coachCanvas = createMockCanvas();
  drawSceneArt(coachCanvas, {
    context: 'Xếp hàng cầu trượt',
    moduleId: 'xa-hoi-luot',
    lessonId: 'kn-luot-l1',
    result: true,
  });
  assert.ok(coachCanvas.texts.some((t) => t.includes('Cùng người lớn thử cách khác')));
});

test('showSituationArt keeps img hidden and canvas visible without raster probe', async () => {
  const img = { hidden: false, alt: '', removed: false, removeAttribute() { this.removed = true; } };
  const canvas = createMockCanvas();
  const hasImage = await showSituationArt(img, canvas, 'kn-luot-l1-s1', 'Bé Gấu xếp hàng', {
    context: 'Xếp hàng cầu trượt',
    moduleId: 'xa-hoi-luot',
    lessonId: 'kn-luot-l1',
  });
  assert.equal(hasImage, false);
  assert.equal(img.hidden, true);
  assert.equal(img.removed, true);
  assert.equal(canvas.hidden, false);
  assert.equal(canvas.getAttribute('aria-label'), 'Bé Gấu xếp hàng');
});
