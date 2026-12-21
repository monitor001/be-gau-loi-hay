"""Generate Android mipmap launcher icons from app/icons/icon-512.png."""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "app" / "icons" / "icon-512.png"
RES = ROOT / "android" / "app" / "src" / "main" / "res"

LEGACY_SIZES = {
    "mipmap-mdpi": 48,
    "mipmap-hdpi": 72,
    "mipmap-xhdpi": 96,
    "mipmap-xxhdpi": 144,
    "mipmap-xxxhdpi": 192,
}
FG_SIZES = {
    "mipmap-mdpi": 108,
    "mipmap-hdpi": 162,
    "mipmap-xhdpi": 216,
    "mipmap-xxhdpi": 324,
    "mipmap-xxxhdpi": 432,
}

if SRC.exists() and RES.exists():
    base = Image.open(SRC).convert("RGBA")
    for folder, size in LEGACY_SIZES.items():
        out_dir = RES / folder
        if not out_dir.exists():
            continue
        sq = base.resize((size, size), Image.LANCZOS)
        sq.save(out_dir / "ic_launcher.png")

        mask = Image.new("L", (size, size), 0)
        ImageDraw.Draw(mask).ellipse((0, 0, size - 1, size - 1), fill=255)
        rnd = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        rnd.paste(sq, (0, 0), mask)
        rnd.save(out_dir / "ic_launcher_round.png")

        fg_size = FG_SIZES[folder]
        canvas = Image.new("RGBA", (fg_size, fg_size), (255, 248, 233, 255))
        inner = int(fg_size * 0.72)
        resized = base.resize((inner, inner), Image.LANCZOS)
        offset = (fg_size - inner) // 2
        canvas.paste(resized, (offset, offset), resized)
        canvas.save(out_dir / "ic_launcher_foreground.png")
    print("Android launcher icons updated from app/icons/icon-512.png")
