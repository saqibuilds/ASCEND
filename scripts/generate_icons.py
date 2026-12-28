from PIL import Image, ImageDraw
import os

OUT_DIR = r"C:\Users\SANO\.gemini\antigravity\scratch\ascend\icons"
os.makedirs(OUT_DIR, exist_ok=True)


def make_icon(size: int, maskable: bool = False, out_name: str = "icon.png"):
    # 4x supersampling for crisp anti-aliased edges
    S = 4
    W = size * S
    img = Image.new("RGBA", (W, W), (8, 8, 10, 255))
    draw = ImageDraw.Draw(img, "RGBA")

    # Subtle radial glow behind emblem
    cx, cy = W // 2, W // 2
    max_r = int(W * 0.44)
    for i in range(40, 0, -1):
        frac = i / 40
        r = int(max_r * frac)
        alpha = int(20 * (1 - frac) ** 2)
        draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(198, 241, 53, alpha))

    if not maskable:
        # Subtle inner card frame
        pad = int(W * 0.06)
        radius = int(W * 0.22)
        draw.rounded_rectangle(
            [pad, pad, W - pad, W - pad],
            radius=radius,
            fill=(16, 16, 20, 255),
            outline=(255, 255, 255, 22),
            width=max(2, int(W * 0.008)),
        )

    # Geometric ASCEND "A" peak mark
    scale = 0.56 if maskable else 0.66
    half = W * scale / 2
    stroke = max(4, int(W * (0.078 if not maskable else 0.068)))
    lime = (198, 241, 53, 255)
    white = (245, 245, 247, 255)

    top_y = cy - half * 0.92
    bot_y = cy + half * 0.78
    left_x = cx - half * 0.86
    right_x = cx + half * 0.86

    # Left ascending stroke (crisp off-white)
    draw.polygon([
        (left_x, bot_y),
        (left_x + stroke * 1.15, bot_y),
        (cx, top_y + stroke * 1.05),
        (cx, top_y - stroke * 0.15),
    ], fill=white)

    # Right descending stroke (electric lime)
    draw.polygon([
        (right_x, bot_y),
        (right_x - stroke * 1.15, bot_y),
        (cx, top_y + stroke * 1.05),
        (cx, top_y - stroke * 0.15),
    ], fill=lime)

    # Lower ascending inner chevron (electric lime) — signals upward progress
    chev_top = cy + half * 0.10
    chev_bot = bot_y
    chev_l = cx - half * 0.44
    chev_r = cx + half * 0.44
    cs = stroke * 0.72
    draw.polygon([
        (chev_l, chev_bot),
        (chev_l + cs * 1.15, chev_bot),
        (cx, chev_top + cs * 0.95),
        (cx, chev_top - cs * 0.2),
    ], fill=lime)
    draw.polygon([
        (chev_r, chev_bot),
        (chev_r - cs * 1.15, chev_bot),
        (cx, chev_top + cs * 0.95),
        (cx, chev_top - cs * 0.2),
    ], fill=lime)

    # Clean flat bottom bar accent
    final = img.resize((size, size), Image.Resampling.LANCZOS)
    final.save(os.path.join(OUT_DIR, out_name), "PNG", optimize=True)


make_icon(512, maskable=False, out_name="icon-512.png")
make_icon(192, maskable=False, out_name="icon-192.png")
make_icon(512, maskable=True, out_name="icon-maskable-512.png")
make_icon(180, maskable=False, out_name="apple-touch-icon.png")
make_icon(64, maskable=False, out_name="favicon.png")
print("Generated icons in", OUT_DIR)
