"""Quản lý & kiểm tra manifest file âm thanh tiếng Việt VieNeu-TTS (offline, local).

Đọc .tmp-audio/tts-texts.json, kiểm tra các file MP3 (24000 Hz, 40 kbps mono) tại
app/assets/audio/<key>.mp3 và sinh lại manifest app/src/audio-clips.mjs.
Các clip mới hoặc cần cập nhật được tổng hợp bằng pipeline VieNeu-TTS (voice ngoc_huyen).
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "app" / "assets" / "audio"
TMP_DIR = ROOT / ".tmp-audio"
TEXTS = TMP_DIR / "tts-texts.json"
MANIFEST = ROOT / "app" / "src" / "audio-clips.mjs"

if not TEXTS.exists():
    sys.exit(f"Chưa có file đầu vào: {TEXTS}. Hãy chạy node scripts/export-tts-texts.mjs trước.")

UNSAFE = re.compile(r"[^A-Za-z0-9._-]")


def safe_key(key: str) -> str:
    cleaned = UNSAFE.sub("_", key)
    assert cleaned == key, f"Khóa không hợp lệ cho tên file: {key}"
    return cleaned


OUT_DIR.mkdir(parents=True, exist_ok=True)
items = json.loads(TEXTS.read_text(encoding="utf-8"))

manifest = {}
missing = []
for item in items:
    key = safe_key(item["key"])
    mp3_path = OUT_DIR / f"{key}.mp3"
    if not (mp3_path.exists() and mp3_path.stat().st_size > 0):
        missing.append({"key": key, "text": item["text"], "voice": "ngoc_huyen"})
    manifest[key] = f"./assets/audio/{key}.mp3"

lines = [
    "// Manifest file âm thanh tiếng Việt sinh bằng VieNeu-TTS (chạy local, offline).",
    "// Tự động tạo bởi scripts/tts_generate.py — không chỉnh tay.",
    "// Khóa tình huống: <situationId> · Lựa chọn: <situationId>__ans-<id> · Phản hồi: <situationId>__fb-<id>",
    "export const AUDIO_CLIPS = Object.freeze({",
]
for key, rel_path in manifest.items():
    lines.append(f"  '{key}': '{rel_path}',")
lines.append("});")
lines.append("")
MANIFEST.write_text("\n".join(lines), encoding="utf-8")

total_bytes = sum(path.stat().st_size for path in OUT_DIR.glob("*.mp3"))
print(f"DONE files={len(manifest)} missing={len(missing)} mp3_bytes={total_bytes}")
if missing:
    print("Các clip chưa có file MP3 VieNeu-TTS:")
    for item in missing:
        print(f" - {item['key']}: {item['text']}")
