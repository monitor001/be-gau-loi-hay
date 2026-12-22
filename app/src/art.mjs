/**
 * Minh họa Canvas cho Bé Gấu Lời Hay.
 * Vẽ bối cảnh sinh động theo chủ đề/tình huống, biểu cảm Bé Gấu & Người lớn,
 * nhãn ngữ cảnh tiếng Việt rõ nét không tràn khung, lớp khen (correct) và lớp gợi ý dịu (result).
 */

export const RASTER_ART_ENABLED = true;

/**
 * Danh sách ảnh minh họa raster đã có sẵn trên đĩa theo từng chủ đề bối cảnh.
 * Chỉ liệt kê tệp đã tồn tại để tránh 404 console; các chủ đề chưa có ảnh sẽ fallback mượt sang Canvas.
 */
export const SCENE_ART_ASSETS = Object.freeze({
  'playground-slide': './assets/art/playground-slide.jpg',
  'queue-school': './assets/art/queue-school.jpg',
  'board-game': './assets/art/board-game.jpg',
  classroom: './assets/art/classroom.jpg',
  supermarket: './assets/art/supermarket.jpg',
  'emotion-calm': './assets/art/emotion-calm.jpg',
  'tidy-toys': './assets/art/tidy-toys.jpg',
  'wash-hands': './assets/art/wash-hands.jpg',
  'shoes-door': './assets/art/shoes-door.jpg',
  'home-kitchen': './assets/art/home-kitchen.jpg',
});

const FONT_UI = '"Nunito", "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif';

export const SCENE_THEMES = Object.freeze([
  'playground-slide',
  'queue-school',
  'board-game',
  'classroom',
  'supermarket',
  'emotion-calm',
  'tidy-toys',
  'wash-hands',
  'shoes-door',
  'home-kitchen',
]);

export function pickSceneTheme({ context = '', moduleId = '', lessonId = '' } = {}) {
  const c = `${context} ${lessonId} ${moduleId}`.toLowerCase();

  if (/siêu thị|không tìm thấy mẹ|quầy/.test(c)) return 'supermarket';
  if (/rửa tay|bồn|đất nặn|tô tranh|tô màu|sau chơi cát|kn-nha-l2/.test(c)) return 'wash-hands';
  if (/dép|giày|cổng|gạch bẩn|kn-nha-l3/.test(c)) return 'shoes-door';
  if (/dọn|khối|xe lửa|chưa dọn|lẫn lộn|chắn lối|kn-nha-l1/.test(c)) return 'tidy-toys';
  if (/cầu trượt|xe đạp|sân chơi|kn-luot-l1/.test(c)) return 'playground-slide';
  if (/xếp hàng|tan học|ra sân|ra về|kn-luot-l2/.test(c)) return 'queue-school';
  if (/xúc xắc|chơi cờ|rút thăm|oẳn|nhanh tay|kn-luot-l3/.test(c)) return 'board-game';
  if (moduleId === 'cam-xuc' || /cảm xúc|giận|buồn|sợ|sấm|hít thở|quà sinh nhật|kn-cx/.test(c)) {
    return 'emotion-calm';
  }
  if (/bếp|nấu ăn|bánh|nước|bữa|ăn|ti vi|phim|điện thoại|ru em|tường|kn-loi-l2-s3|kn-loi-l2-s5/.test(c)) {
    return 'home-kitchen';
  }
  if (/lớp|cô|bút|tranh|ghế|búp bê|tủ đồ chơi|luật chơi|bị ngã|kn-loi/.test(c)) return 'classroom';
  if (moduleId === 'xa-hoi-luot') return 'playground-slide';
  return 'home-kitchen';
}

function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawCloud(ctx, x, y, scale = 1, color = 'rgba(255,255,255,0.82)') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(-26, 4, 18, 0, Math.PI * 2);
  ctx.arc(0, -6, 24, 0, Math.PI * 2);
  ctx.arc(28, 4, 17, 0, Math.PI * 2);
  ctx.arc(6, 10, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSun(ctx, x, y, r = 30) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(255, 224, 115, 0.35)';
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffd54f';
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffca28';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = 0; i < 8; i += 1) {
    const a = (Math.PI * 2 * i) / 8;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (r + 5), Math.sin(a) * (r + 5));
    ctx.lineTo(Math.cos(a) * (r + 13), Math.sin(a) * (r + 13));
    ctx.stroke();
  }
  ctx.restore();
}

function drawStar(ctx, x, y, r, color = '#ffca28') {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const rad = i % 2 === 0 ? r : r * 0.46;
    const px = Math.cos(angle) * rad;
    const py = Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawHeart(ctx, x, y, size, color = '#ff7b8a') {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, size * 0.35);
  ctx.bezierCurveTo(-size * 0.65, -size * 0.25, -size * 0.55, -size * 0.9, 0, -size * 0.35);
  ctx.bezierCurveTo(size * 0.55, -size * 0.9, size * 0.65, -size * 0.25, 0, size * 0.35);
  ctx.fill();
  ctx.restore();
}

function drawFlower(ctx, x, y, petalColor = '#ff8a80') {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = '#558b2f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 18);
  ctx.stroke();
  ctx.fillStyle = petalColor;
  for (let i = 0; i < 5; i += 1) {
    const a = (Math.PI * 2 * i) / 5;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * 6, Math.sin(a) * 6, 4.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#ffd54f';
  ctx.beginPath();
  ctx.arc(0, 0, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawWindow(ctx, x, y, w, h) {
  ctx.save();
  roundRect(ctx, x, y, w, h, 14);
  ctx.fillStyle = '#c5ecff';
  ctx.fill();
  ctx.strokeStyle = '#c99b6d';
  ctx.lineWidth = 6;
  ctx.stroke();
  // sun & cloud outside
  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#ffe082';
  ctx.beginPath();
  ctx.arc(x + w * 0.78, y + h * 0.28, 16, 0, Math.PI * 2);
  ctx.fill();
  drawCloud(ctx, x + w * 0.35, y + h * 0.52, 0.55, 'rgba(255,255,255,0.88)');
  ctx.restore();
  // panes
  ctx.strokeStyle = '#c99b6d';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h / 2);
  ctx.lineTo(x + w, y + h / 2);
  ctx.stroke();
  ctx.restore();
}

function drawBear(ctx, x, y, scale, {
  kid = true,
  mood = 'friendly',
  shirtColor = null,
  facing = 1,
} = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const fur = kid ? '#d08546' : '#9c6638';
  const earInner = kid ? '#f4c79c' : '#d5a173';
  const snout = '#fce7c8';
  const shirt = shirtColor || (kid ? '#5fa8e6' : '#f2b84b');

  // soft ground shadow
  ctx.fillStyle = 'rgba(60, 45, 30, 0.14)';
  ctx.beginPath();
  ctx.ellipse(0, 56, 32, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // legs
  ctx.fillStyle = fur;
  roundRect(ctx, -19, 34, 15, 22, 7);
  ctx.fill();
  roundRect(ctx, 4, 34, 15, 22, 7);
  ctx.fill();
  // little shoes
  ctx.fillStyle = kid ? '#ef6c57' : '#5d4037';
  ctx.beginPath();
  ctx.ellipse(-12, 54, 11, 6, 0, 0, Math.PI * 2);
  ctx.ellipse(12, 54, 11, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // body / shirt
  ctx.fillStyle = shirt;
  roundRect(ctx, -26, -2, 52, 42, 20);
  ctx.fill();

  // shirt emblem
  if (kid) {
    drawStar(ctx, 0, 18, 9, '#ffe082');
  } else {
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    roundRect(ctx, -16, 12, 32, 20, 8);
    ctx.fill();
  }

  // arms
  ctx.strokeStyle = fur;
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  if (mood === 'happy') {
    ctx.beginPath();
    ctx.moveTo(-24, 8);
    ctx.lineTo(-42, -16);
    ctx.moveTo(24, 8);
    ctx.lineTo(42, -16);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(-24, 8);
    ctx.lineTo(-34, 24);
    ctx.moveTo(24, 8);
    ctx.lineTo(facing > 0 ? 40 : 34, facing > 0 ? 14 : 24);
    ctx.stroke();
  }

  // ears
  ctx.fillStyle = fur;
  ctx.beginPath();
  ctx.arc(-20, -40, 11, 0, Math.PI * 2);
  ctx.arc(20, -40, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = earInner;
  ctx.beginPath();
  ctx.arc(-20, -40, 6, 0, Math.PI * 2);
  ctx.arc(20, -40, 6, 0, Math.PI * 2);
  ctx.fill();

  // head
  ctx.fillStyle = fur;
  ctx.beginPath();
  ctx.arc(0, -22, 27, 0, Math.PI * 2);
  ctx.fill();

  // rosy cheeks
  ctx.fillStyle = 'rgba(255, 138, 128, 0.45)';
  ctx.beginPath();
  ctx.ellipse(-16, -15, 6, 4, 0, 0, Math.PI * 2);
  ctx.ellipse(16, -15, 6, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // snout
  ctx.fillStyle = snout;
  ctx.beginPath();
  ctx.ellipse(0, -14, 12, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a3222';
  ctx.beginPath();
  ctx.ellipse(0, -18, 4.5, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // eyes
  ctx.fillStyle = '#2d2118';
  ctx.strokeStyle = '#2d2118';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  if (mood === 'happy') {
    ctx.beginPath();
    ctx.arc(-10, -25, 4.5, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(10, -25, 4.5, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(-10, -25, 3.3, 0, Math.PI * 2);
    ctx.arc(10, -25, 3.3, 0, Math.PI * 2);
    ctx.fill();
    // eye shine
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-11, -26.2, 1.2, 0, Math.PI * 2);
    ctx.arc(9, -26.2, 1.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // mouth
  ctx.strokeStyle = '#4a3222';
  ctx.lineWidth = 2.3;
  ctx.beginPath();
  if (mood === 'happy') {
    ctx.arc(0, -13, 6.5, 0.15 * Math.PI, 0.85 * Math.PI);
  } else if (mood === 'thinking') {
    ctx.moveTo(-4, -10);
    ctx.quadraticCurveTo(0, -12, 4, -10);
  } else {
    ctx.arc(0, -14, 5, 0.2 * Math.PI, 0.8 * Math.PI);
  }
  ctx.stroke();

  ctx.restore();
}

function drawBackdrop(ctx, w, h, theme, context = '') {
  const palettes = {
    'playground-slide': ['#a9e4f8', '#e6f7da'],
    'queue-school': ['#b9e8fa', '#fff3d6'],
    'board-game': ['#fff1d6', '#f9e3c6'],
    classroom: ['#fff4dc', '#f7e5c8'],
    supermarket: ['#e8f4fd', '#f4f8fb'],
    'emotion-calm': ['#e6edff', '#fdf1e6'],
    'tidy-toys': ['#fff2df', '#f7e4cb'],
    'wash-hands': ['#dff6fa', '#ecf9f6'],
    'shoes-door': ['#f9efe0', '#efe0c8'],
    'home-kitchen': ['#fff4df', '#fce5c8'],
  };
  const [top, bottom] = palettes[theme] || palettes['home-kitchen'];
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  if (theme === 'playground-slide') {
    drawSun(ctx, w * 0.88, h * 0.19, 28);
    drawCloud(ctx, w * 0.56, h * 0.18, 0.9);
    drawCloud(ctx, w * 0.22, h * 0.26, 0.72);
    // rolling hills
    ctx.fillStyle = '#9fd97c';
    ctx.beginPath();
    ctx.ellipse(w * 0.22, h * 0.78, w * 0.38, 68, 0, 0, Math.PI * 2);
    ctx.ellipse(w * 0.78, h * 0.8, w * 0.42, 74, 0, 0, Math.PI * 2);
    ctx.fill();
    // lawn
    ctx.fillStyle = '#74be58';
    ctx.fillRect(0, h * 0.73, w, h * 0.27);
    // playground slide on right
    ctx.save();
    ctx.translate(w * 0.75, h * 0.36);
    ctx.strokeStyle = '#4e7ea7';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(-40, 140);
    ctx.lineTo(-40, 26);
    ctx.lineTo(14, 26);
    ctx.lineTo(14, 140);
    ctx.stroke();
    // ladder rungs
    ctx.lineWidth = 5;
    for (let r = 46; r <= 122; r += 24) {
      ctx.beginPath();
      ctx.moveTo(-40, r);
      ctx.lineTo(-18, r);
      ctx.stroke();
    }
    // platform roof
    ctx.fillStyle = '#ff8a65';
    ctx.beginPath();
    ctx.moveTo(-54, 26);
    ctx.lineTo(-13, -12);
    ctx.lineTo(28, 26);
    ctx.closePath();
    ctx.fill();
    // yellow slide chute
    ctx.strokeStyle = '#ffca28';
    ctx.lineWidth = 22;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(14, 42);
    ctx.quadraticCurveTo(64, 88, 120, 134);
    ctx.stroke();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(14, 34);
    ctx.quadraticCurveTo(66, 80, 122, 126);
    ctx.stroke();
    ctx.restore();
    // queue spots on grass
    for (let i = 0; i < 3; i += 1) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.beginPath();
      ctx.ellipse(w * (0.2 + i * 0.1), h * 0.84, 18, 6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    drawFlower(ctx, w * 0.08, h * 0.78, '#ff8a80');
    drawFlower(ctx, w * 0.13, h * 0.82, '#ffd54f');
    drawFlower(ctx, w * 0.94, h * 0.8, '#ce93d8');
  } else if (theme === 'queue-school') {
    drawSun(ctx, w * 0.86, h * 0.18, 26);
    drawCloud(ctx, w * 0.62, h * 0.16, 0.82);
    // school house on right
    ctx.fillStyle = '#ffe0b2';
    roundRect(ctx, w * 0.64, h * 0.28, w * 0.28, h * 0.45, 10);
    ctx.fill();
    ctx.fillStyle = '#e57373';
    ctx.beginPath();
    ctx.moveTo(w * 0.62, h * 0.3);
    ctx.lineTo(w * 0.78, h * 0.12);
    ctx.lineTo(w * 0.94, h * 0.3);
    ctx.closePath();
    ctx.fill();
    // door & windows
    ctx.fillStyle = '#8d6e63';
    roundRect(ctx, w * 0.75, h * 0.52, 46, h * 0.21, 8);
    ctx.fill();
    drawWindow(ctx, w * 0.67, h * 0.36, 48, 42);
    drawWindow(ctx, w * 0.84, h * 0.36, 48, 42);
    // yard & pathway
    ctx.fillStyle = '#88c96b';
    ctx.fillRect(0, h * 0.72, w, h * 0.28);
    ctx.fillStyle = '#f3dfc1';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.76);
    ctx.lineTo(w, h * 0.76);
    ctx.lineTo(w, h * 0.94);
    ctx.lineTo(0, h * 0.94);
    ctx.closePath();
    ctx.fill();
    // neat queue footprints/dots
    for (let i = 0; i < 6; i += 1) {
      ctx.fillStyle = i % 2 === 0 ? '#ffab91' : '#81d4fa';
      ctx.beginPath();
      ctx.ellipse(w * (0.12 + i * 0.12), h * 0.85, 14, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (theme === 'board-game') {
    drawWindow(ctx, w * 0.72, h * 0.11, 148, 106);
    // wooden floor
    ctx.fillStyle = '#dec29f';
    ctx.fillRect(0, h * 0.74, w, h * 0.26);
    // game table in front-right
    ctx.fillStyle = '#c58b59';
    roundRect(ctx, w * 0.63, h * 0.56, 250, 26, 10);
    ctx.fill();
    ctx.fillStyle = '#a46f43';
    ctx.fillRect(w * 0.66, h * 0.62, 16, 84);
    ctx.fillRect(w * 0.85, h * 0.62, 16, 84);
    // board grid on table
    ctx.fillStyle = '#fffdf6';
    roundRect(ctx, w * 0.67, h * 0.48, 130, 34, 8);
    ctx.fill();
    ctx.strokeStyle = '#66bb6a';
    ctx.lineWidth = 3;
    ctx.stroke();
    const boardColors = ['#ffab91', '#ffe082', '#81d4fa', '#a5d6a7'];
    for (let i = 0; i < 4; i += 1) {
      ctx.fillStyle = boardColors[i];
      ctx.fillRect(w * 0.68 + i * 28, h * 0.5, 22, 20);
    }
    // big cute die
    ctx.save();
    ctx.translate(w * 0.84, h * 0.49);
    ctx.rotate(-0.12);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#5d4037';
    ctx.lineWidth = 3;
    roundRect(ctx, -20, -20, 40, 40, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e53935';
    [[-8, -8], [8, 8], [0, 0], [-8, 8], [8, -8]].forEach(([dx, dy]) => {
      ctx.beginPath();
      ctx.arc(dx, dy, 3.4, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  } else if (theme === 'classroom') {
    // chalkboard
    ctx.fillStyle = '#2e6b51';
    roundRect(ctx, w * 0.58, h * 0.14, 290, 128, 12);
    ctx.fill();
    ctx.strokeStyle = '#b9834e';
    ctx.lineWidth = 8;
    ctx.stroke();
    // chalk doodles on board
    drawStar(ctx, w * 0.64, h * 0.25, 11, '#fff59d');
    drawHeart(ctx, w * 0.72, h * 0.27, 14, '#ffccbc');
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(w * 0.77, h * 0.24);
    ctx.lineTo(w * 0.84, h * 0.24);
    ctx.moveTo(w * 0.77, h * 0.31);
    ctx.lineTo(w * 0.82, h * 0.31);
    ctx.stroke();
    // floor
    ctx.fillStyle = '#e0c49f';
    ctx.fillRect(0, h * 0.74, w, h * 0.26);
    // colorful classroom desk & crayons
    ctx.fillStyle = '#f2c388';
    roundRect(ctx, w * 0.66, h * 0.58, 190, 22, 8);
    ctx.fill();
    ctx.fillStyle = '#c58f55';
    ctx.fillRect(w * 0.69, h * 0.63, 14, 68);
    ctx.fillRect(w * 0.82, h * 0.63, 14, 68);
    // drawing paper & pencil
    ctx.fillStyle = '#ffffff';
    roundRect(ctx, w * 0.7, h * 0.54, 58, 16, 4);
    ctx.fill();
    ctx.fillStyle = '#ef5350';
    ctx.fillRect(w * 0.78, h * 0.53, 36, 7);
    ctx.fillStyle = '#42a5f5';
    ctx.fillRect(w * 0.79, h * 0.56, 34, 7);
  } else if (theme === 'supermarket') {
    // tiled floor
    ctx.fillStyle = '#e2edf5';
    ctx.fillRect(0, h * 0.73, w, h * 0.27);
    // shelves background
    ctx.fillStyle = '#cfdbe6';
    roundRect(ctx, w * 0.62, h * 0.16, 260, 190, 12);
    ctx.fill();
    const rowColors = ['#ffab91', '#ffe082', '#a5d6a7', '#81d4fa', '#ce93d8'];
    for (let row = 0; row < 3; row += 1) {
      const ry = h * (0.24 + row * 0.14);
      ctx.fillStyle = '#90a4ae';
      ctx.fillRect(w * 0.64, ry + 26, 224, 6);
      for (let col = 0; col < 5; col += 1) {
        ctx.fillStyle = rowColors[(row + col) % rowColors.length];
        roundRect(ctx, w * 0.65 + col * 42, ry, 30, 25, 6);
        ctx.fill();
      }
    }
    // friendly help counter badge
    ctx.fillStyle = '#2e7d32';
    roundRect(ctx, w * 0.66, h * 0.08, 178, 30, 10);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 13px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.fillText('QUẦY HỖ TRỢ', w * 0.66 + 89, h * 0.08 + 20);
  } else if (theme === 'emotion-calm') {
    // soft clouds & calm stars
    drawCloud(ctx, w * 0.76, h * 0.22, 1.15, 'rgba(255,255,255,0.92)');
    drawCloud(ctx, w * 0.2, h * 0.28, 0.78, 'rgba(255,255,255,0.75)');
    drawStar(ctx, w * 0.64, h * 0.16, 11, '#ffd54f');
    drawStar(ctx, w * 0.89, h * 0.15, 9, '#ffab91');
    drawHeart(ctx, w * 0.69, h * 0.4, 15, '#ff8a9b');
    drawHeart(ctx, w * 0.84, h * 0.39, 12, '#81d4fa');
    // gentle raindrop if thunder context (not scary)
    if (/sấm/.test(context.toLowerCase())) {
      ctx.fillStyle = '#90caf9';
      for (let i = 0; i < 4; i += 1) {
        ctx.beginPath();
        ctx.ellipse(w * (0.71 + i * 0.035), h * 0.34, 4, 8, 0.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    // calm breathing ribbon inside cloud
    ctx.fillStyle = '#5c6bc0';
    ctx.font = `800 13px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.fillText('HÍT VÀO · THỞ RA', w * 0.76, h * 0.23 + 4);
    // heart calm meter on far right
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    roundRect(ctx, w * 0.88, h * 0.44, 58, 120, 20);
    ctx.fill();
    ctx.strokeStyle = '#c5cae9';
    ctx.lineWidth = 3;
    ctx.stroke();
    const meterColors = ['#81c784', '#fff176', '#ffb74d'];
    meterColors.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(w * 0.88 + 29, h * 0.51 + i * 34, 12, 0, Math.PI * 2);
      ctx.fill();
    });
    // cozy floor rug
    ctx.fillStyle = '#e7dac9';
    ctx.fillRect(0, h * 0.74, w, h * 0.26);
    ctx.fillStyle = '#ffe5c8';
    ctx.beginPath();
    ctx.ellipse(w * 0.46, h * 0.84, 240, 32, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (theme === 'tidy-toys') {
    drawWindow(ctx, w * 0.74, h * 0.1, 136, 98);
    // floor & colorful play mat
    ctx.fillStyle = '#dfc3a0';
    ctx.fillRect(0, h * 0.73, w, h * 0.27);
    ctx.fillStyle = '#b9e3c6';
    ctx.beginPath();
    ctx.ellipse(w * 0.48, h * 0.84, 260, 36, 0, 0, Math.PI * 2);
    ctx.fill();
    // toy shelf & basket on right
    ctx.fillStyle = '#c88c55';
    roundRect(ctx, w * 0.68, h * 0.45, 190, 118, 10);
    ctx.fill();
    ctx.fillStyle = '#fff3e0';
    ctx.fillRect(w * 0.7, h * 0.5, 152, 34);
    ctx.fillRect(w * 0.7, h * 0.62, 152, 34);
    // toy basket
    ctx.fillStyle = '#ffab73';
    roundRect(ctx, w * 0.72, h * 0.63, 74, 34, 8);
    ctx.fill();
    // cute blocks on floor
    ctx.fillStyle = '#ef5350';
    roundRect(ctx, w * 0.16, h * 0.78, 26, 26, 5);
    ctx.fill();
    ctx.fillStyle = '#42a5f5';
    roundRect(ctx, w * 0.2, h * 0.79, 26, 26, 5);
    ctx.fill();
    ctx.fillStyle = '#ffca28';
    roundRect(ctx, w * 0.18, h * 0.72, 24, 24, 5);
    ctx.fill();
  } else if (theme === 'wash-hands') {
    // tiled wall band
    ctx.fillStyle = '#cceff5';
    ctx.fillRect(0, h * 0.52, w, h * 0.22);
    ctx.fillStyle = '#d7e6ec';
    ctx.fillRect(0, h * 0.74, w, h * 0.26);
    // mirror
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#64b5f6';
    ctx.lineWidth = 6;
    roundRect(ctx, w * 0.68, h * 0.12, 134, 108, 24);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e3f6fd';
    roundRect(ctx, w * 0.695, h * 0.145, 106, 88, 16);
    ctx.fill();
    // sink & faucet
    ctx.fillStyle = '#ffffff';
    roundRect(ctx, w * 0.66, h * 0.52, 168, 42, 18);
    ctx.fill();
    ctx.strokeStyle = '#90caf9';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#cfd8dc';
    ctx.fillRect(w * 0.73, h * 0.63, 30, 56);
    // faucet
    ctx.strokeStyle = '#78909c';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(w * 0.745, h * 0.52);
    ctx.lineTo(w * 0.745, h * 0.44);
    ctx.arc(w * 0.73, h * 0.45, 14, 0, Math.PI, true);
    ctx.stroke();
    // soap bottle
    ctx.fillStyle = '#80cbc4';
    roundRect(ctx, w * 0.8, h * 0.42, 24, 34, 6);
    ctx.fill();
    // soap bubbles!
    const bubbles = [
      [w * 0.65, h * 0.36, 12],
      [w * 0.69, h * 0.29, 8],
      [w * 0.86, h * 0.34, 14],
      [w * 0.89, h * 0.24, 9],
      [w * 0.62, h * 0.45, 7],
    ];
    bubbles.forEach(([bx, by, br]) => {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.strokeStyle = '#80deea';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
  } else if (theme === 'shoes-door') {
    // floor
    ctx.fillStyle = '#dcc2a1';
    ctx.fillRect(0, h * 0.74, w, h * 0.26);
    // wooden front door
    ctx.fillStyle = '#b97a4b';
    roundRect(ctx, w * 0.72, h * 0.14, 132, 224, 12);
    ctx.fill();
    ctx.strokeStyle = '#8d552d';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.fillStyle = '#ffd54f';
    ctx.beginPath();
    ctx.arc(w * 0.745, h * 0.48, 7, 0, Math.PI * 2);
    ctx.fill();
    // welcome mat
    ctx.fillStyle = '#81c784';
    roundRect(ctx, w * 0.69, h * 0.76, 174, 34, 12);
    ctx.fill();
    // shoe rack on left-bottom
    ctx.fillStyle = '#a46f43';
    roundRect(ctx, w * 0.08, h * 0.58, 160, 74, 8);
    ctx.fill();
    ctx.fillStyle = '#f5e6d3';
    ctx.fillRect(w * 0.095, h * 0.62, 132, 22);
    ctx.fillRect(w * 0.095, h * 0.7, 132, 22);
    // cute slippers & sneakers on rack
    const shoes = [
      [w * 0.12, h * 0.655, '#ef5350'],
      [w * 0.155, h * 0.655, '#ef5350'],
      [w * 0.12, h * 0.735, '#42a5f5'],
      [w * 0.155, h * 0.735, '#42a5f5'],
    ];
    shoes.forEach(([sx, sy, col]) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.ellipse(sx, sy, 12, 6, 0, 0, Math.PI * 2);
      ctx.fill();
    });
  } else {
    // home-kitchen
    drawWindow(ctx, w * 0.74, h * 0.11, 134, 98);
    ctx.fillStyle = '#e0c4a0';
    ctx.fillRect(0, h * 0.74, w, h * 0.26);
    // dining table on right
    ctx.fillStyle = '#c98e5b';
    roundRect(ctx, w * 0.65, h * 0.56, 220, 24, 10);
    ctx.fill();
    ctx.fillStyle = '#a67143';
    ctx.fillRect(w * 0.68, h * 0.62, 14, 72);
    ctx.fillRect(w * 0.84, h * 0.62, 14, 72);
    // warm cup & cookie jar
    ctx.fillStyle = '#81d4fa';
    roundRect(ctx, w * 0.71, h * 0.49, 26, 26, 6);
    ctx.fill();
    ctx.fillStyle = '#ffcc80';
    roundRect(ctx, w * 0.78, h * 0.46, 36, 36, 10);
    ctx.fill();
    ctx.fillStyle = '#ff8a65';
    roundRect(ctx, w * 0.77, h * 0.43, 40, 10, 5);
    ctx.fill();
  }
}

function drawContextPill(ctx, w, h, contextText) {
  const raw = (contextText || 'Tình huống cùng Bé Gấu').trim();
  const label = raw.charAt(0).toUpperCase() + raw.slice(1);
  ctx.save();
  ctx.font = `800 16px ${FONT_UI}`;
  const maxTextW = Math.max(180, w * 0.52);
  let fitted = label;
  while (ctx.measureText(fitted).width > maxTextW && fitted.length > 8) {
    fitted = `${fitted.slice(0, -2).trim()}…`;
  }
  const textW = ctx.measureText(fitted).width;
  const pillW = Math.min(w * 0.56, Math.max(168, textW + 46));
  const pillH = 42;
  const pillX = 24;
  const pillY = h - pillH - 20;

  ctx.fillStyle = 'rgba(255, 253, 247, 0.94)';
  ctx.strokeStyle = '#d7b48a';
  ctx.lineWidth = 2.5;
  roundRect(ctx, pillX, pillY, pillW, pillH, 16);
  ctx.fill();
  ctx.stroke();

  // little warm dot
  ctx.fillStyle = '#f29455';
  ctx.beginPath();
  ctx.arc(pillX + 18, pillY + pillH / 2, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#4a3525';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(fitted, pillX + 32, pillY + pillH / 2 + 1);
  ctx.restore();
}

function drawCorrectOverlay(ctx, w, h) {
  ctx.save();
  const sparkles = [
    [w * 0.25, h * 0.34, 14, '#ffca28'],
    [w * 0.46, h * 0.24, 17, '#ffd54f'],
    [w * 0.58, h * 0.32, 13, '#ff8a65'],
    [w * 0.36, h * 0.28, 10, '#81c784'],
    [w * 0.64, h * 0.22, 11, '#4fc3f7'],
  ];
  sparkles.forEach(([sx, sy, sr, col]) => drawStar(ctx, sx, sy, sr, col));

  // joyful badge bottom-right
  const bw = 270;
  const bh = 46;
  const bx = w - bw - 28;
  const by = h - bh - 20;
  ctx.fillStyle = 'rgba(232, 247, 234, 0.96)';
  ctx.strokeStyle = '#43a047';
  ctx.lineWidth = 2.5;
  roundRect(ctx, bx, by, bw, bh, 16);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#256029';
  ctx.font = `800 16px ${FONT_UI}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('★ Hay lắm! Bé Gấu giỏi quá!', bx + bw / 2, by + bh / 2 + 1);
  ctx.restore();
}

function drawGentleCoachingOverlay(ctx, w, h) {
  ctx.save();
  // Warm, non-scary amber veil
  ctx.fillStyle = 'rgba(255, 224, 178, 0.32)';
  ctx.fillRect(0, 0, w, h);

  // Soft coaching icon circle top-right
  const cx = w - 68;
  const cy = 66;
  ctx.fillStyle = '#fff8e7';
  ctx.strokeStyle = '#ef9a47';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#c86a1b';
  ctx.font = `900 26px ${FONT_UI}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('?', cx, cy + 1);

  // Friendly coaching pill bottom-right
  const bw = 330;
  const bh = 48;
  const bx = w - bw - 28;
  const by = h - bh - 20;
  ctx.fillStyle = 'rgba(255, 249, 236, 0.97)';
  ctx.strokeStyle = '#e58e42';
  ctx.lineWidth = 2.5;
  roundRect(ctx, bx, by, bw, bh, 16);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#7a4518';
  ctx.font = `800 16px ${FONT_UI}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Cùng người lớn thử cách khác nhé!', bx + bw / 2, by + bh / 2 + 1);
  ctx.restore();
}

/**
 * Vẽ cảnh minh họa hoàn chỉnh + trạng thái khen (correct) hoặc gợi ý dịu (result).
 */
export function drawSceneArt(
  canvas,
  { context = '', moduleId = '', lessonId = '', result = false, correct = false } = {},
) {
  if (!canvas) return null;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const w = canvas.width;
  const h = canvas.height;
  const theme = pickSceneTheme({ context, moduleId, lessonId });

  drawBackdrop(ctx, w, h, theme, context);

  const bearMood = correct ? 'happy' : result ? 'thinking' : 'friendly';
  const kidShirts = {
    'xa-hoi-luot': '#5ba9e8',
    'loi-hay': '#66bb6a',
    'cam-xuc': '#9575cd',
    'nha-gon': '#ff8a65',
  };
  const adultShirts = {
    'xa-hoi-luot': '#f2b84b',
    'loi-hay': '#f6a868',
    'cam-xuc': '#64b5f6',
    'nha-gon': '#81c784',
  };

  drawBear(ctx, w * 0.34, h * 0.62, 1.24, {
    kid: true,
    mood: bearMood,
    shirtColor: kidShirts[moduleId] || '#5ba9e8',
    facing: 1,
  });
  drawBear(ctx, w * 0.52, h * 0.56, 1.48, {
    kid: false,
    mood: correct ? 'happy' : 'friendly',
    shirtColor: adultShirts[moduleId] || '#f2b84b',
    facing: -1,
  });

  drawContextPill(ctx, w, h, context);

  if (correct) {
    drawCorrectOverlay(ctx, w, h);
  } else if (result) {
    drawGentleCoachingOverlay(ctx, w, h);
  }
  return theme;
}

function updateRasterOverlay(wrapEl, { context = '', correct = false, result = false, visible = false } = {}) {
  if (!wrapEl) return;
  wrapEl.classList?.toggle?.('is-correct', Boolean(visible && correct));
  wrapEl.classList?.toggle?.('is-coaching', Boolean(visible && !correct && result));

  const overlay = wrapEl.querySelector?.('#sceneArtOverlay');
  if (!overlay) return;
  overlay.hidden = !visible;
  if (!visible) return;

  const contextPill = overlay.querySelector?.('#sceneContextPill');
  if (contextPill) {
    const raw = (context || 'Tình huống cùng Bé Gấu').trim();
    contextPill.textContent = raw.charAt(0).toUpperCase() + raw.slice(1);
  }

  const statusPill = overlay.querySelector?.('#sceneStatusPill');
  if (statusPill) {
    if (correct) {
      statusPill.hidden = false;
      statusPill.className = 'scene-status-pill is-correct';
      statusPill.textContent = '★ Hay lắm! Bé Gấu giỏi quá!';
    } else if (result) {
      statusPill.hidden = false;
      statusPill.className = 'scene-status-pill is-coaching';
      statusPill.textContent = 'Cùng người lớn thử cách khác nhé!';
    } else {
      statusPill.hidden = true;
      statusPill.className = 'scene-status-pill';
      statusPill.textContent = '';
    }
  }
}

/**
 * Hiển thị minh họa tình huống: ưu tiên ảnh minh họa raster trong SCENE_ART_ASSETS,
 * tự động fallback sang Canvas khi chủ đề chưa có ảnh hoặc khi tải ảnh lỗi (không gây 404).
 */
export function showSituationArt(imgEl, canvasEl, situationId, ariaLabel, opts = {}) {
  if (!imgEl || !canvasEl) return Promise.resolve(false);
  const label = ariaLabel || 'Minh họa tình huống cùng Bé Gấu';
  const wrapEl = imgEl.parentElement || canvasEl.parentElement || null;
  const theme = pickSceneTheme(opts);
  const assetSrc = RASTER_ART_ENABLED ? SCENE_ART_ASSETS[theme] : null;

  canvasEl.setAttribute('aria-label', label);
  drawSceneArt(canvasEl, opts);

  if (!assetSrc || !situationId) {
    imgEl.hidden = true;
    canvasEl.hidden = false;
    imgEl.alt = label;
    imgEl.removeAttribute('src');
    updateRasterOverlay(wrapEl, { visible: false });
    return Promise.resolve(false);
  }

  imgEl.alt = label;
  imgEl.hidden = false;
  canvasEl.hidden = true;
  imgEl.onerror = () => {
    imgEl.hidden = true;
    canvasEl.hidden = false;
    updateRasterOverlay(wrapEl, { visible: false });
  };
  if (imgEl.getAttribute?.('src') !== assetSrc) {
    imgEl.src = assetSrc;
    imgEl.setAttribute?.('src', assetSrc);
  }
  updateRasterOverlay(wrapEl, {
    context: opts.context,
    correct: Boolean(opts.correct),
    result: Boolean(opts.result),
    visible: true,
  });
  return Promise.resolve(true);
}
