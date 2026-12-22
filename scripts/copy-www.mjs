import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AUDIO_CLIPS } from '../app/src/audio-clips.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const appDir = path.join(root, 'app');
const www = path.join(root, 'www');

function rmrf(dir) {
  if (fs.existsSync(dir)) fs.rmSync(dir, { recursive: true, force: true });
}

function copyAndRewrite(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const name of fs.readdirSync(src)) {
      const targetName = name.endsWith('.mjs') ? name.replace(/\.mjs$/, '.js') : name;
      copyAndRewrite(path.join(src, name), path.join(dest, targetName));
    }
    return;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  if (src.endsWith('.mjs') || src.endsWith('index.html') || src.endsWith('sw.js')) {
    const content = fs.readFileSync(src, 'utf8').replace(/\.mjs(['"`])/g, '.js$1');
    fs.writeFileSync(dest, content, 'utf8');
  } else {
    fs.copyFileSync(src, dest);
  }
}

rmrf(www);
fs.mkdirSync(www, { recursive: true });

for (const rel of ['index.html', 'styles.css', 'favicon.svg', 'manifest.webmanifest', 'sw.js', 'icons', 'src', 'content', 'assets/art']) {
  const srcPath = path.join(appDir, rel);
  if (fs.existsSync(srcPath)) copyAndRewrite(srcPath, path.join(www, rel));
}

// Copy all MP3 clips referenced by AUDIO_CLIPS
const uniqueClips = new Set(Object.values(AUDIO_CLIPS));
let copiedClips = 0;
for (const clipPath of uniqueClips) {
  const rel = clipPath.replace(/^\.\//, '');
  const srcPath = path.join(appDir, rel);
  if (!fs.existsSync(srcPath)) {
    throw new Error(`Missing audio clip: ${rel}`);
  }
  copyAndRewrite(srcPath, path.join(www, rel));
  copiedClips += 1;
}

console.log(`www/ ready (${copiedClips} audio clips bundled, .mjs -> .js rewritten for universal Web/APK MIME compatibility)`);
