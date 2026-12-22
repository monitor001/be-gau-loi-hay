"""Tạo bộ ảnh minh họa sách tranh cho Bé Gấu Lời Hay bằng Gemini API (google-genai SDK).

Sử dụng `app/assets/art/supermarket.jpg` làm ảnh tham chiếu phong cách (nếu có) để giữ
tạo hình Bé Gấu và nét vẽ màu nước/gouache đồng nhất trên toàn bộ 11 ảnh (1 bìa + 10 bối cảnh).

Cách chạy:
  1. Thiết lập GEMINI_API_KEY trong biến môi trường hoặc tệp `.env` ở thư mục gốc dự án.
  2. Chạy: `npm run art:generate` (hoặc `python scripts/generate_art_gemini.py`).
  3. Script tự động bỏ qua ảnh đã tồn tại (dùng `--force` để tạo lại), cập nhật `SCENE_ART_ASSETS`
     trong `app/src/art.mjs`, `app/sw.js`, ảnh bìa `app/index.html`, rồi chạy test và build web.
"""
from __future__ import annotations

import argparse
import base64
import io
import os
import re
import subprocess
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
ART_DIR = ROOT / "app" / "assets" / "art"
REF_IMAGE = ART_DIR / "supermarket.jpg"

STYLE_GUIDE = (
    "Match the exact warm gouache and watercolor children's picture-book illustration style, "
    "soft pastel color palette, gentle ink outlines, and character design of the reference image: "
    "cute caramel-brown teddy bear cub (Bé Gấu) with rosy cheeks and a small yellow star on his shirt, "
    "accompanied by a gentle taller warm-brown adult bear. "
    "Cozy, reassuring, friendly for Vietnamese children ages 3-8. "
    "STRICT: NO text, NO letters, NO numbers, NO words on signs, NO watermarks anywhere in the image."
)

ART_SPECS = [
    {
        "key": "cover-hero",
        "kind": "cover",
        "aspect_ratio": "4:3",
        "size": (1000, 750),
        "prompt": (
            "Joyful children's storybook cover illustration. Cute caramel-brown teddy bear cub (Bé Gấu) "
            "wearing a sky-blue shirt with a small yellow star and a cute yellow backpack, holding hands happily "
            "with a gentle taller Mama Bear in a soft peach-orange sweater. They are walking together along a sunny "
            "neighborhood path with cozy pastel houses, soft green bushes, small flowers, fluffy white clouds, "
            "and a warm golden sun in a soft mint-and-sky-blue sky. Balanced centered composition."
        ),
    },
    {
        "key": "playground-slide",
        "kind": "scene",
        "aspect_ratio": "16:9",
        "size": (1200, 675),
        "prompt": (
            "Wide 16:9 sunny outdoor playground scene with a colorful yellow-and-coral slide on the right, "
            "green grass, blooming flowers, fluffy clouds, and warm sunshine. Bé Gấu (sky-blue shirt with yellow star) "
            "is waiting patiently in a neat line with a cute bunny friend near the slide, while a gentle taller adult "
            "teacher bear in a soft honey-yellow cardigan stands nearby smiling encouragingly."
        ),
    },
    {
        "key": "queue-school",
        "kind": "scene",
        "aspect_ratio": "16:9",
        "size": (1200, 675),
        "prompt": (
            "Wide 16:9 cheerful preschool courtyard with a warm cream-and-terracotta schoolhouse in the background, "
            "green trees, and a neat pathway. Bé Gấu (sky-blue shirt with yellow star) and two cute animal classmates "
            "(a bunny and a puppy) are standing in a neat, orderly line along the path, while a gentle taller adult "
            "teacher bear in a warm mustard cardigan guides them with a warm smile."
        ),
    },
    {
        "key": "board-game",
        "kind": "scene",
        "aspect_ratio": "16:9",
        "size": (1200, 675),
        "prompt": (
            "Wide 16:9 cozy sunlit playroom with a wooden window showing blue sky. Around a low wooden table sit "
            "Bé Gấu (sky-blue shirt with yellow star), a cute bunny friend, and a gentle taller adult bear in a warm "
            "amber sweater. On the table is a colorful illustrated board game with bright pastel squares, small wooden "
            "pawns, and a large friendly white-and-red die (dots only, no numbers). Everyone smiles and takes turns."
        ),
    },
    {
        "key": "classroom",
        "kind": "scene",
        "aspect_ratio": "16:9",
        "size": (1200, 675),
        "prompt": (
            "Wide 16:9 bright warm kindergarten classroom with a green chalkboard (decorated only with simple chalk "
            "stars and hearts, no letters), wooden shelves with art supplies, and a colorful low desk with drawing "
            "paper and crayons. Bé Gấu (soft green shirt with yellow star) is politely sharing crayons and speaking "
            "kindly with a gentle taller adult teacher bear in a warm peach cardigan, with a cute classmate nearby."
        ),
    },
    {
        "key": "supermarket",
        "kind": "scene",
        "aspect_ratio": "16:9",
        "size": (1200, 675),
        "prompt": (
            "Wide 16:9 bright friendly pastel supermarket with tidy colorful shelves of fruits, milk cartons, and "
            "snacks. Near a clean green-and-white help counter with a smiling star emblem (no words), Bé Gấu "
            "(soft green shirt with yellow star) stands safely and calmly talking to a friendly taller adult bear "
            "store helper wearing a neat green apron and warm smile."
        ),
    },
    {
        "key": "emotion-calm",
        "kind": "scene",
        "aspect_ratio": "16:9",
        "size": (1200, 675),
        "prompt": (
            "Wide 16:9 calm soothing cozy corner at home with a soft cream rug, fluffy pastel clouds, gentle floating "
            "stars and little pink and blue hearts in a dreamy lavender-and-cream pastel atmosphere. Bé Gấu "
            "(soft lavender shirt with yellow star) sits peacefully on a cushion taking a gentle deep breath with a "
            "serene expression, while a caring taller Mama Bear in a soft sky-blue sweater sits warmly beside him."
        ),
    },
    {
        "key": "tidy-toys",
        "kind": "scene",
        "aspect_ratio": "16:9",
        "size": (1200, 675),
        "prompt": (
            "Wide 16:9 sunny cozy children's playroom with a wooden window, soft mint play mat on a warm wooden floor, "
            "a neat wooden toy shelf, and a woven orange toy basket. Bé Gấu (warm coral-orange shirt with yellow star) "
            "is happily putting colorful wooden building blocks and a toy train into the toy basket, while a gentle "
            "taller adult bear parent in a soft mint-green sweater helps and smiles proudly nearby."
        ),
    },
    {
        "key": "wash-hands",
        "kind": "scene",
        "aspect_ratio": "16:9",
        "size": (1200, 675),
        "prompt": (
            "Wide 16:9 bright sparkling clean pastel-aqua bathroom with a rounded mirror, white ceramic sink, "
            "a mint soap pump bottle, a yellow step stool, and floating iridescent soap bubbles. Bé Gấu "
            "(warm coral-orange shirt with yellow star) stands on the stool happily washing his paws with bubbly soap "
            "under gentle running water, while a gentle taller adult bear parent in a soft sage-green sweater holds "
            "a clean fluffy towel and smiles."
        ),
    },
    {
        "key": "shoes-door",
        "kind": "scene",
        "aspect_ratio": "16:9",
        "size": (1200, 675),
        "prompt": (
            "Wide 16:9 warm sunlit home entryway next to a cozy wooden front door with a soft green welcome mat "
            "(plain, no words) and a tidy low wooden shoe rack. Bé Gấu (warm coral-orange shirt with yellow star) "
            "is neatly placing his little red sneakers side-by-side onto the shoe rack alongside blue slippers, "
            "while a gentle taller adult bear parent in a soft sage-green cardigan stands nearby smiling approvingly."
        ),
    },
    {
        "key": "home-kitchen",
        "kind": "scene",
        "aspect_ratio": "16:9",
        "size": (1200, 675),
        "prompt": (
            "Wide 16:9 warm sunlit family kitchen and dining area with a bright window showing blue sky and green "
            "leaves, a wooden dining table set with a cute cookie jar, fresh fruit bowl, and pastel cups. Bé Gấu "
            "(soft green shirt with yellow star) is politely asking and chatting warmly with a gentle taller Mama Bear "
            "in a warm peach apron at the table."
        ),
    },
]


def load_dotenv() -> None:
    env_file = ROOT / ".env"
    if not env_file.exists():
        return
    for line in env_file.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        k = k.strip()
        v = v.strip().strip('"').strip("'")
        if k and k not in os.environ:
            os.environ[k] = v


def sync_app_manifests() -> None:
    """Đồng bộ SCENE_ART_ASSETS trong app/src/art.mjs, app/sw.js và ảnh bìa app/index.html."""
    scene_keys = [s["key"] for s in ART_SPECS if s["kind"] == "scene"]
    existing_scenes = [k for k in scene_keys if (ART_DIR / f"{k}.jpg").exists()]
    has_cover = (ART_DIR / "cover-hero.jpg").exists()

    # 1. Update app/src/art.mjs SCENE_ART_ASSETS
    art_js = ROOT / "app" / "src" / "art.mjs"
    content = art_js.read_text(encoding="utf-8")
    entries = "\n".join(f"  '{k}': './assets/art/{k}.jpg'," for k in existing_scenes)
    replacement = f"export const SCENE_ART_ASSETS = Object.freeze({{\n{entries}\n}});"
    new_content, count = re.subn(
        r"export const SCENE_ART_ASSETS = Object\.freeze\(\{[\s\S]*?\}\);",
        replacement,
        content,
        count=1,
    )
    if count == 1:
        art_js.write_text(new_content, encoding="utf-8")

    # 2. Update app/sw.js SHELL art entries
    sw_js = ROOT / "app" / "sw.js"
    sw_text = sw_js.read_text(encoding="utf-8")
    art_urls = [f"  './assets/art/{k}.jpg'," for k in existing_scenes]
    if has_cover:
        art_urls.insert(0, "  './assets/art/cover-hero.jpg',")
    sw_text = re.sub(
        r"(  '\./icons/icon-maskable-512\.png',\r?\n)(?:  '\./assets/art/[^']+',\r?\n)*",
        r"\1" + "\n".join(art_urls) + "\n",
        sw_text,
        count=1,
    )
    sw_js.write_text(sw_text, encoding="utf-8")

    # 3. If cover-hero.jpg exists, replace CSS shapes in app/index.html with <img>
    if has_cover:
        index_html = ROOT / "app" / "index.html"
        html_text = index_html.read_text(encoding="utf-8")
        if "cover-hero.jpg" not in html_text:
            cover_block = (
                '      <div class="welcome-illustration has-cover-image">\n'
                '        <img class="welcome-cover-image" src="./assets/art/cover-hero.jpg" '
                'alt="Bé Gấu nắm tay mẹ đi học lời hay mỗi ngày" />\n'
                "      </div>"
            )
            html_text = re.sub(
                r'      <div class="welcome-illustration" aria-hidden="true">[\s\S]*?      </div>',
                cover_block,
                html_text,
                count=1,
            )
            index_html.write_text(html_text, encoding="utf-8")

    print(f"Synced manifests: {len(existing_scenes)}/10 scenes, cover={'yes' if has_cover else 'no'}")


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate Bé Gấu Lời Hay illustrations via Gemini API.")
    parser.add_argument("--model", default="gemini-nano-banana-2.1", help="Gemini image model ID")
    parser.add_argument("--force", action="store_true", help="Overwrite existing image files")
    parser.add_argument("--only", nargs="*", help="Generate only specific keys (e.g. cover-hero classroom)")
    parser.add_argument("--skip-build", action="store_true", help="Skip running npm test and build:pwa")
    args = parser.parse_args()

    load_dotenv()
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        print(
            "ERROR: Chưa có GEMINI_API_KEY.\n"
            "Hãy chạy: setx GEMINI_API_KEY \"YOUR_KEY\" hoặc tạo tệp .env chứa GEMINI_API_KEY=YOUR_KEY",
            file=sys.stderr,
        )
        return 3

    try:
        from google import genai
    except ImportError:
        print("ERROR: Chưa cài google-genai. Hãy chạy: pip install -U google-genai", file=sys.stderr)
        return 2

    ART_DIR.mkdir(parents=True, exist_ok=True)
    client = genai.Client(api_key=api_key, http_options={"api_version": "v1beta", "timeout": 180_000})

    ref_b64 = None
    if REF_IMAGE.exists():
        ref_b64 = base64.b64encode(REF_IMAGE.read_bytes()).decode("utf-8")

    selected = ART_SPECS
    if args.only:
        wanted = set(args.only)
        selected = [s for s in ART_SPECS if s["key"] in wanted]

    generated = 0
    for spec in selected:
        out_path = ART_DIR / f"{spec['key']}.jpg"
        if out_path.exists() and not args.force:
            print(f"[skip] {spec['key']}.jpg đã tồn tại")
            continue

        print(f"[gen ] {spec['key']}.jpg ({args.model}, {spec['aspect_ratio']})...")
        full_prompt = f"{spec['prompt']}\n\n{STYLE_GUIDE}"
        if ref_b64 and spec["key"] != "supermarket":
            contents = [
                {"type": "image", "mime_type": "image/jpeg", "data": ref_b64},
                {"type": "text", "text": full_prompt},
            ]
        else:
            contents = full_prompt

        interaction = client.interactions.create(
            model=args.model,
            input=contents,
            response_modalities=["image"],
            response_format={
                "type": "image",
                "aspect_ratio": spec["aspect_ratio"],
                "image_size": "2K",
            },
        )
        img_out = interaction.output_image
        if not img_out or not img_out.data:
            print(f"[fail] {spec['key']}: API không trả về dữ liệu ảnh", file=sys.stderr)
            continue

        raw_bytes = base64.b64decode(img_out.data)
        im = Image.open(io.BytesIO(raw_bytes)).convert("RGB")
        im.thumbnail(spec["size"], Image.Resampling.LANCZOS)
        im.save(out_path, format="JPEG", quality=86, optimize=True)
        print(f"[ok  ] Saved {out_path.relative_to(ROOT)} ({out_path.stat().st_size:,} bytes)")
        generated += 1

    sync_app_manifests()

    if not args.skip_build:
        subprocess.run(["npm", "test"], cwd=ROOT, check=True, shell=True)
        subprocess.run(["npm", "run", "build:pwa"], cwd=ROOT, check=True, shell=True)

    print(f"Done! Generated {generated} new illustration(s).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
