"""Tạo file âm thanh tiếng Việt bằng Piper (mã nguồn mở, chạy local, không gọi mạng).

Đọc .tmp-audio/tts-texts.json, tổng hợp WAV 22 kHz mono rồi mã hóa MP3 32 kbps mono
bằng ffmpeg. Kết quả: app/assets/audio/<key>.mp3 và manifest app/src/audio-clips.mjs.
"""
import json
import re
import shutil
import subprocess
import sys
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MODEL = Path(r"D:\APP Be Mit Qua Pho\models\piper\vi_VN-vais1000-medium.onnx")
OUT_DIR = ROOT / "app" / "assets" / "audio"
TMP_DIR = ROOT / ".tmp-audio"
WAV_DIR = TMP_DIR / "wav"
TEXTS = TMP_DIR / "tts-texts.json"
MANIFEST = ROOT / "app" / "src" / "audio-clips.mjs"

FFMPEG = shutil.which("ffmpeg")
if not FFMPEG:
    sys.exit("Không tìm thấy ffmpeg trong PATH.")
if not MODEL.exists():
    sys.exit(f"Không tìm thấy model Piper: {MODEL}")
if not TEXTS.exists():
    sys.exit(f"Chưa có file đầu vào: {TEXTS}. Hãy chạy node scripts/export-tts-texts.mjs trước.")

UNSAFE = re.compile(r"[^A-Za-z0-9._-]")


def safe_key(key: str) -> str:
    cleaned = UNSAFE.sub("_", key)
    assert cleaned == key, f"Khóa không hợp lệ cho tên file: {key}"
    return cleaned


from piper import PiperVoice  # noqa: E402

OUT_DIR.mkdir(parents=True, exist_ok=True)
WAV_DIR.mkdir(parents=True, exist_ok=True)

items = json.loads(TEXTS.read_text(encoding="utf-8"))
voice = PiperVoice.load(str(MODEL))
rate = voice.config.sample_rate

manifest = {}
generated = 0
for index, item in enumerate(items, start=1):
    key = safe_key(item["key"])
    mp3_path = OUT_DIR / f"{key}.mp3"
    if not (mp3_path.exists() and mp3_path.stat().st_size > 0):
        wav_path = WAV_DIR / f"{key}.wav"
        chunks = [chunk.audio_int16_bytes for chunk in voice.synthesize(item["text"])]
        audio = b"".join(chunks)
        with wave.open(str(wav_path), "wb") as handle:
            handle.setnchannels(1)
            handle.setsampwidth(2)
            handle.setframerate(rate)
            handle.writeframes(audio)
        subprocess.run(
            [
                FFMPEG,
                "-y",
                "-loglevel",
                "error",
                "-i",
                str(wav_path),
                "-codec:a",
                "libmp3lame",
                "-b:a",
                "32k",
                "-ar",
                "22050",
                "-ac",
                "1",
                str(mp3_path),
            ],
            check=True,
        )
        wav_path.unlink(missing_ok=True)
        generated += 1
    manifest[key] = f"./assets/audio/{key}.mp3"
    if index % 50 == 0 or index == len(items):
        print(f"{index}/{len(items)} {key}", flush=True)

lines = [
    "// Manifest file âm thanh tiếng Việt sinh bằng Piper (chạy local, offline).",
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
print(f"DONE files={len(manifest)} generated={generated} mp3_bytes={total_bytes}")
