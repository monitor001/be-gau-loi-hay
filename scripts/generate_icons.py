"""Tạo bộ icon PNG (192, 512, maskable-512) cho Bé Gấu Lời Hay bằng Pillow (supersampling 4x)."""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "app" / "icons"
OUT_DIR.mkdir(parents=True, exist_ok=True)


def lerp_color(c1, c2, t):
    return tuple(int(a + (b - a) * t) for a, b in zip(c1, c2))


def draw_icon(size: int, maskable: bool = False) -> Image.Image:
    scale = 4
    S = size * scale
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # Background vertical gradient: soft mint -> warm cream -> soft sky-green
    top_col = (212, 243, 221)
    mid_col = (255, 246, 224)
    bot_col = (255, 228, 190)

    grad = Image.new("RGBA", (S, S))
    gdraw = ImageDraw.Draw(grad)
    for y in range(S):
        t = y / max(S - 1, 1)
        col = lerp_color(top_col, mid_col, t * 2) if t < 0.5 else lerp_color(mid_col, bot_col, (t - 0.5) * 2)
        gdraw.line([(0, y), (S, y)], fill=(*col, 255))

    if maskable:
        img.paste(grad, (0, 0))
    else:
        mask = Image.new("L", (S, S), 0)
        mdraw = ImageDraw.Draw(mask)
        radius = int(S * 0.21)
        mdraw.rounded_rectangle([0, 0, S - 1, S - 1], radius=radius, fill=255)
        img.paste(grad, (0, 0), mask)

    # Soft sunny circle behind bear
    pad = 0.14 if maskable else 0.06
    cx = S * 0.5
    cy = S * (0.54 if maskable else 0.55)
    u = S * (0.35 if maskable else 0.42)

    # Decorative sun halo
    draw.ellipse([cx - u * 1.15, cy - u * 1.15, cx + u * 1.15, cy + u * 1.15], fill=(255, 252, 238, 165))
    # Soft green meadow arc at bottom
    draw.ellipse([cx - u * 1.8, cy + u * 0.62, cx + u * 1.8, cy + u * 2.1], fill=(154, 214, 146, 210))

    # Cute Bear colors
    fur = (205, 130, 68, 255)
    fur_dark = (176, 104, 48, 255)
    ear_in = (245, 200, 155, 255)
    snout = (255, 236, 208, 255)
    nose = (78, 52, 36, 255)
    eye = (48, 34, 24, 255)
    cheek = (255, 146, 138, 140)
    shirt = (84, 168, 230, 255)

    # Bear shirt/shoulders
    draw.rounded_rectangle(
        [cx - u * 0.62, cy + u * 0.24, cx + u * 0.62, cy + u * 1.02],
        radius=int(u * 0.34),
        fill=shirt,
    )
    # Little collar / star on shirt
    draw.ellipse([cx - u * 0.14, cy + u * 0.52, cx + u * 0.14, cy + u * 0.80], fill=(255, 220, 108, 255))

    # Ears
    for side in (-1, 1):
        ex = cx + side * u * 0.52
        ey = cy - u * 0.52
        er = u * 0.25
        draw.ellipse([ex - er, ey - er, ex + er, ey + er], fill=fur)
        ir = u * 0.135
        draw.ellipse([ex - ir, ey - ir, ex + ir, ey + ir], fill=ear_in)

    # Head
    hr = u * 0.66
    hy = cy - u * 0.12
    draw.ellipse([cx - hr, hy - hr, cx + hr, hy + hr], fill=fur)

    # Rosy cheeks
    for side in (-1, 1):
        chx = cx + side * u * 0.38
        chy = hy + u * 0.14
        draw.ellipse([chx - u * 0.13, chy - u * 0.085, chx + u * 0.13, chy + u * 0.085], fill=cheek)

    # Snout
    draw.ellipse([cx - u * 0.27, hy + u * 0.02, cx + u * 0.27, hy + u * 0.40], fill=snout)
    # Nose
    draw.ellipse([cx - u * 0.11, hy + u * 0.07, cx + u * 0.11, hy + u * 0.21], fill=nose)

    # Eyes with sparkle
    for side in (-1, 1):
        ex = cx + side * u * 0.24
        ey = hy - u * 0.10
        er = u * 0.078
        draw.ellipse([ex - er, ey - er, ex + er, ey + er], fill=eye)
        sr = u * 0.028
        draw.ellipse([ex - er * 0.45 - sr, ey - er * 0.45 - sr, ex - er * 0.45 + sr, ey - er * 0.45 + sr], fill=(255, 255, 255, 255))

    # Happy smile
    sw = max(3, int(u * 0.055))
    draw.arc([cx - u * 0.17, hy + u * 0.12, cx + u * 0.17, hy + u * 0.34], start=18, end=162, fill=nose, width=sw)

    # Cute warm speech bubble with heart at top-right (symbolizing "Lời Hay")
    bx = cx + u * 0.72
    by = cy - u * 0.74
    br = u * 0.27
    draw.ellipse([bx - br * 1.15, by - br * 0.92, bx + br * 1.15, by + br * 0.92], fill=(255, 255, 255, 250), outline=(235, 134, 62, 255), width=max(3, int(u * 0.045)))
    # bubble tail
    draw.polygon(
        [
            (bx - br * 0.55, by + br * 0.65),
            (bx - br * 0.98, by + br * 1.08),
            (bx - br * 0.15, by + br * 0.80),
        ],
        fill=(255, 255, 255, 250),
    )
    # red-coral heart inside bubble
    hcx, hcy = bx, by
    hr2 = br * 0.34
    draw.ellipse([hcx - hr2 * 1.25, hcy - hr2 * 0.95, hcx + hr2 * 0.05, hcy + hr2 * 0.35], fill=(239, 98, 98, 255))
    draw.ellipse([hcx - hr2 * 0.05, hcy - hr2 * 0.95, hcx + hr2 * 1.25, hcy + hr2 * 0.35], fill=(239, 98, 98, 255))
    draw.polygon(
        [
            (hcx - hr2 * 1.16, hcy - hr2 * 0.02),
            (hcx + hr2 * 1.16, hcy - hr2 * 0.02),
            (hcx, hcy + hr2 * 1.25),
        ],
        fill=(239, 98, 98, 255),
    )

    # Tiny gold star top-left
    sx, sy, sr = cx - u * 0.78, cy - u * 0.78, u * 0.14
    draw.polygon(
        [
            (sx, sy - sr),
            (sx + sr * 0.35, sy - sr * 0.35),
            (sx + sr, sy),
            (sx + sr * 0.35, sy + sr * 0.35),
            (sx, sy + sr),
            (sx - sr * 0.35, sy + sr * 0.35),
            (sx - sr, sy),
            (sx - sr * 0.35, sy - sr * 0.35),
        ],
        fill=(255, 202, 40, 255),
    )

    # Re-apply rounded mask cleanly for non-maskable icons
    if not maskable:
        mask = Image.new("L", (S, S), 0)
        mdraw = ImageDraw.Draw(mask)
        mdraw.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.21), fill=255)
        img.putalpha(mask)

    return img.resize((size, size), Image.Resampling.LANCZOS)


draw_icon(192, maskable=False).save(OUT_DIR / "icon-192.png", format="PNG", optimize=True)
draw_icon(512, maskable=False).save(OUT_DIR / "icon-512.png", format="PNG", optimize=True)
draw_icon(512, maskable=True).save(OUT_DIR / "icon-maskable-512.png", format="PNG", optimize=True)
print("Generated PNG icons in", OUT_DIR)
