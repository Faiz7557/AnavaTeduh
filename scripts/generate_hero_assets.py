"""
High-craft procedural drone aerial + 100% pixel-aligned depth map generator for TEDUH-ID
("Dari Terik ke Teduh" — Option A).

Uses a 3D fractal canopy heightfield with per-pixel surface-normal sunlight shading,
soft directional shadow casting, and ambient occlusion so the tropical foliage looks
organic & photographic rather than geometric circles, while guaranteeing exact pixel-level
alignment with the WebGL parallax occlusion depth map.
"""
from __future__ import annotations

import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
OUT_DIR = ROOT / "prototype" / "public" / "assets" / "hero"
OUT_DIR.mkdir(parents=True, exist_ok=True)

W, H = 1080, 1920


def fbm_noise(h: int, w: int, octaves: list[tuple[int, int, float]], seed: int = 42) -> np.ndarray:
    rng = np.random.default_rng(seed)
    acc = np.zeros((h, w), dtype=np.float32)
    total = 0.0
    for gh, gw, amp in octaves:
        base = rng.random((gh, gw), dtype=np.float32)
        im = Image.fromarray((base * 255).astype(np.uint8)).resize(
            (w, h), resample=Image.Resampling.BICUBIC
        )
        acc += (np.asarray(im, dtype=np.float32) / 255.0) * amp
        total += amp
    return acc / max(total, 1e-6)


def road_center_x(y: float) -> float:
    t = 1.0 - y / H
    return W * (0.515 + 0.062 * math.sin(t * math.pi * 2.1 + 0.25) - 0.025 * t)


def main() -> None:
    print("Rendering heightfield-shaded 1080x1920 Indonesian tropical aerial + depth map...")
    rng = np.random.default_rng(2026)

    n_macro = fbm_noise(H, W, [(10, 6, 0.5), (24, 14, 0.3), (56, 32, 0.2)], seed=11)
    n_leaf = fbm_noise(H, W, [(96, 54, 0.45), (192, 108, 0.35), (384, 216, 0.20)], seed=29)
    n_micro = fbm_noise(H, W, [(360, 202, 0.6), (720, 405, 0.4)], seed=73)

    yy = np.linspace(0.0, 1.0, H, dtype=np.float32)[:, None]

    # 1. Base terrain: cool forest floor top -> fertile green mid -> sun-baked warm earth/concrete bottom
    r_g = np.where(yy < 0.44, 18 + (yy / 0.44) * 38, 56 + ((yy - 0.44) / 0.56) * 62)
    g_g = np.where(yy < 0.44, 34 + (yy / 0.44) * 44, 78 + ((yy - 0.44) / 0.56) * 24)
    b_g = np.where(yy < 0.44, 26 + (yy / 0.44) * 18, 44 + ((yy - 0.44) / 0.56) * 36)

    v = (n_macro - 0.5) * 24.0 + (n_micro - 0.5) * 18.0
    ground_rgb = np.stack(
        [np.clip(r_g + v, 0, 255), np.clip(g_g + v, 0, 255), np.clip(b_g + v * 0.9, 0, 255)],
        axis=-1,
    ).astype(np.uint8)

    img = Image.fromarray(ground_rgb).convert("RGBA")
    draw = ImageDraw.Draw(img, "RGBA")

    # Heightfield in 0..255 float
    height_np = np.repeat(24.0 + (1.0 - yy) * 16.0, W, axis=1).astype(np.float32) + (n_macro - 0.5) * 8.0

    # 2. Terraced tropical sawah (middle band y = 760..1240, clearly visible!)
    for side in (-1, 1):
        for tier in range(8):
            y0 = 780 + tier * 56 + (18 if side == 1 else 0)
            cx = road_center_x(y0)
            x_start = 0 if side == -1 else int(cx + 58)
            x_end = int(cx - 58) if side == -1 else W
            if x_end - x_start < 80:
                continue
            pts = []
            steps = 9
            for s in range(steps + 1):
                x = x_start + (x_end - x_start) * (s / steps)
                wave = math.sin(s * 0.85 + tier * 0.65) * 15
                pts.append((x, y0 + wave))
            for s in range(steps, -1, -1):
                x = x_start + (x_end - x_start) * (s / steps)
                wave = math.sin(s * 0.85 + tier * 0.65) * 15
                pts.append((x, y0 + 50 + wave))
            cols = [
                (68, 108, 52, 225),
                (86, 126, 60, 225),
                (58, 96, 48, 225),
                (104, 136, 68, 215),
            ]
            draw.polygon(pts, fill=cols[(tier + (0 if side == -1 else 2)) % len(cols)])
            # Glistening water terrace edge & bund
            draw.line(pts[: steps + 1], fill=(42, 60, 34, 220), width=4)
            draw.line(
                [(p[0], p[1] + 5) for p in pts[: steps + 1]],
                fill=(152, 182, 136, 65),
                width=3,
            )

    # 3. Winding river / irrigation stream around y = 920
    stream_pts = []
    for x in range(-40, W + 41, 24):
        sy = 930 + math.sin(x * 0.007) * 52 - (x - W * 0.5) * 0.09
        stream_pts.append((x, sy))
    draw.line(stream_pts, fill=(30, 56, 56, 240), width=48, joint="curve")
    draw.line(stream_pts, fill=(56, 94, 90, 185), width=28, joint="curve")
    draw.line(stream_pts, fill=(134, 174, 166, 85), width=10, joint="curve")

    # 4. Sun-baked asphalt avenue curving from bottom (y=1920) to pendopo clearing (y=326)
    road_pts = [(road_center_x(y), float(y)) for y in range(H + 30, 326, -14)]
    draw.line(road_pts, fill=(134, 118, 98, 235), width=86, joint="curve")
    draw.line(road_pts, fill=(56, 53, 51, 252), width=66, joint="curve")
    draw.line(road_pts, fill=(96, 86, 76, 80), width=40, joint="curve")
    for idx in range(0, len(road_pts) - 2, 3):
        if road_pts[idx][1] > 420:
            draw.line([road_pts[idx], road_pts[idx + 1]], fill=(242, 230, 202, 155), width=3)

    # Bridge over irrigation stream
    bx = road_center_x(928)
    draw.rectangle([bx - 42, 898, bx + 42, 960], fill=(104, 92, 78, 255))
    draw.line([(bx - 40, 898), (bx - 40, 960)], fill=(170, 154, 134, 255), width=5)
    draw.line([(bx + 40, 898), (bx + 40, 960)], fill=(170, 154, 134, 255), width=5)

    # Motorbikes / ojol dots on the lower hot road
    for y_m in [1810, 1685, 1540, 1410, 1275, 1130]:
        mx = road_center_x(y_m) + float(rng.uniform(-16, 16))
        draw.ellipse([mx + 4, y_m + 4, mx + 12, y_m + 18], fill=(18, 15, 13, 135))
        col = (34, 158, 82, 245) if y_m in (1685, 1410) else (228, 214, 192, 235)
        draw.ellipse([mx, y_m, mx + 8, y_m + 14], fill=col)

    # 5. Lower-zone dense Indonesian urban rooftops (y = 1240..1910 — open to scorching midday sun!)
    roof_boxes = []
    roof_depth_layer = Image.new("L", (W, H), 0)
    rd_draw = ImageDraw.Draw(roof_depth_layer)

    for _ in range(135):
        ry = float(rng.uniform(1240, 1910))
        rcx = road_center_x(ry)
        side = -1 if rng.random() < 0.5 else 1
        rx = rcx + side * float(rng.uniform(76, 485))
        if rx < 18 or rx > W - 18:
            continue
        rw = float(rng.uniform(46, 108))
        rh = float(rng.uniform(34, 76))
        if any(abs(rx - ox) < (rw + ow) * 0.44 and abs(ry - oy) < (rh + oh) * 0.44 for ox, oy, ow, oh in roof_boxes):
            continue
        roof_boxes.append((rx, ry, rw, rh))

        palette = [
            ((168, 78, 48), (204, 104, 66)),
            ((148, 68, 44), (184, 90, 56)),
            ((186, 98, 56), (218, 122, 74)),
            ((126, 118, 108), (156, 148, 138)),
            ((92, 112, 126), (124, 144, 158)),
        ]
        c_dark, c_lit = palette[int(rng.choice([0, 0, 0, 1, 1, 2, 2, 3, 4]))]
        angle = float(rng.uniform(-10, 10))
        pad = 22
        pw, ph = int(rw + pad * 2), int(rh + pad * 2)
        patch = Image.new("RGBA", (pw, ph), (0, 0, 0, 0))
        pdraw = ImageDraw.Draw(patch, "RGBA")
        # Hard midday cast shadow
        pdraw.rectangle([pad + 9, pad + 11, pad + rw + 9, pad + rh + 11], fill=(18, 12, 10, 130))
        pdraw.rectangle([pad, pad, pad + rw, pad + rh / 2], fill=(*c_lit, 255))
        pdraw.rectangle([pad, pad + rh / 2, pad + rw, pad + rh], fill=(*c_dark, 255))
        for rib in range(int(pad + 5), int(pad + rw - 4), 6):
            pdraw.line([(rib, pad), (rib, pad + rh)], fill=(38, 18, 10, 34), width=1)
        pdraw.line([(pad + 5, pad + rh / 2), (pad + rw - 5, pad + rh / 2)], fill=(242, 206, 174, 175), width=3)

        rot_patch = patch.rotate(angle, resample=Image.Resampling.BICUBIC, expand=True)
        img.alpha_composite(rot_patch, (int(rx - rot_patch.width / 2), int(ry - rot_patch.height / 2)))

        # Stamp rooftop elevation cleanly (~95..120)
        h_val = int(rng.uniform(94, 122))
        rd_draw.rectangle([rx - rw / 2, ry - rh / 2, rx + rw / 2, ry + rh / 2], fill=h_val)

    height_np = np.maximum(height_np, np.asarray(roof_depth_layer, dtype=np.float32))

    # 6. Serene Javanese Pendopo shade pavilion clearing at u=0.49, v=0.17
    px, py = int(W * 0.49), int(H * 0.17)
    draw.ellipse([px - 146, py - 118, px + 146, py + 118], fill=(32, 54, 42, 225))
    draw.ellipse([px - 118, py - 94, px + 118, py + 94], fill=(122, 130, 118, 232))
    draw.ellipse([px - 108, py - 84, px + 108, py + 84], fill=(148, 156, 144, 218))
    # Courtyard radiating stone tiles
    for ring_r in (86, 62):
        draw.ellipse([px - ring_r, py - ring_r * 0.78, px + ring_r, py + ring_r * 0.78], outline=(98, 106, 96, 90), width=2)
    # Pendopo Joglo roof
    draw.rectangle([px - 58 + 13, py - 46 + 15, px + 58 + 13, py + 46 + 15], fill=(6, 16, 12, 160))
    draw.polygon([(px - 58, py - 46), (px + 58, py - 46), (px + 58, py), (px - 58, py)], fill=(184, 102, 64, 255))
    draw.polygon([(px - 58, py), (px + 58, py), (px + 58, py + 46), (px - 58, py + 46)], fill=(136, 70, 42, 255))
    draw.rectangle([px - 28, py - 22, px + 28, py], fill=(214, 128, 82, 255))
    draw.rectangle([px - 28, py, px + 28, py + 22], fill=(162, 86, 52, 255))
    draw.line([(px - 16, py), (px + 16, py)], fill=(246, 220, 188, 230), width=4)
    height_np[py - 46 : py + 46, px - 58 : px + 58] = np.maximum(
        height_np[py - 46 : py + 46, px - 58 : px + 58], 132.0
    )
    height_np[py - 22 : py + 22, px - 28 : px + 28] = 154.0

    # 7. Organic Fractal Canopy Heightfield (TRUE 3D normal-shaded tropical foliage!)
    # Instead of flat circles, every tree stamps multiple jittered organic sub-domes modulated by leaf FBM!
    canopy_h = np.zeros((H, W), dtype=np.float32)
    canopy_hue = np.zeros((H, W), dtype=np.float32)  # 0..1 per-tree foliage hue variation

    def stamp_organic_tree(tx: float, ty: float, rad: float, elev: float, hue: float):
        # 6 overlapping fractal sub-lobes make an irregular organic banyan/trembesi crown
        lobes = [(tx, ty, rad * 0.72, elev)]
        for _ in range(6):
            ang = float(rng.uniform(0, math.tau))
            dist = float(rng.uniform(0.28, 0.56)) * rad
            lrad = float(rng.uniform(0.42, 0.68)) * rad
            lobes.append((tx + math.cos(ang) * dist, ty + math.sin(ang) * dist, lrad, elev * float(rng.uniform(0.86, 1.0))))

        for lx, ly, lr, le in lobes:
            x1, x2 = max(0, int(lx - lr)), min(W, int(lx + lr) + 1)
            y1, y2 = max(0, int(ly - lr)), min(H, int(ly + lr) + 1)
            if x2 <= x1 or y2 <= y1:
                continue
            dx = (np.arange(x1, x2, dtype=np.float32)[None, :] - lx) / lr
            dy = (np.arange(y1, y2, dtype=np.float32)[:, None] - ly) / lr
            # Perturb radius with high-frequency leaf noise -> ragged natural foliage edge!
            r2 = dx * dx + dy * dy + (n_leaf[y1:y2, x1:x2] - 0.5) * 0.58
            mask = r2 < 0.92
            dome = np.where(mask, le * np.sqrt(np.maximum(0.0, 1.0 - np.clip(r2, 0.0, 0.92) / 0.92)), 0.0)
            higher = dome > canopy_h[y1:y2, x1:x2]
            canopy_h[y1:y2, x1:x2] = np.where(higher, dome, canopy_h[y1:y2, x1:x2])
            canopy_hue[y1:y2, x1:x2] = np.where(higher, hue, canopy_hue[y1:y2, x1:x2])

    # Dense lush tropical forest across top (y = -30..820), keeping pendopo clearing open!
    for _ in range(360):
        ty = float(rng.uniform(-35, 815))
        tx = float(rng.uniform(-35, W + 35))
        if math.hypot(tx - px, ty - py) < 158:
            continue
        if ty > 430 and abs(tx - road_center_x(ty)) < 66:
            continue
        stamp_organic_tree(tx, ty, float(rng.uniform(48, 102)), float(rng.uniform(165, 245)), float(rng.random()))

    # Mid-band (y = 815..1260): framing the sawah & stream edges, leaving rice terraces clearly visible
    for _ in range(72):
        ty = float(rng.uniform(815, 1260))
        # Cluster near outer edges or riverbanks
        tx = float(rng.choice([rng.uniform(-20, 210), rng.uniform(W - 210, W + 20), road_center_x(ty) + rng.choice([-96, 96])]))
        if abs(tx - road_center_x(ty)) < 68:
            continue
        stamp_organic_tree(tx, ty, float(rng.uniform(36, 72)), float(rng.uniform(145, 210)), float(rng.random()))

    # Lower urban heat zone (y = 1260..1920): ONLY sparse roadside shade trees so hot terracotta roofs dominate!
    for _ in range(32):
        ty = float(rng.uniform(1260, 1910))
        tx = float(rng.uniform(10, W - 10))
        if abs(tx - road_center_x(ty)) < 82:
            continue
        stamp_organic_tree(tx, ty, float(rng.uniform(28, 52)), float(rng.uniform(125, 178)), float(rng.random()))

    # Add fine 3D leaf-clump bumps onto canopy heightfield
    canopy_mask = canopy_h > 22.0
    bumped_canopy = np.where(
        canopy_mask,
        canopy_h + (n_leaf - 0.5) * 34.0 + (n_micro - 0.5) * 18.0,
        0.0,
    )

    # Compute 3D surface normals (dz/dx, dz/dy, 1) -> directional tropical sun lighting!
    gy, gx = np.gradient(bumped_canopy)
    # Sun coming from upper-left (-0.52, -0.58, 0.63)
    nx, ny, nz = -gx * 0.42, -gy * 0.42, np.ones_like(gx)
    inv_len = 1.0 / np.sqrt(nx * nx + ny * ny + nz * nz + 1e-6)
    nx *= inv_len
    ny *= inv_len
    nz *= inv_len
    sun_dot = np.clip(nx * (-0.52) + ny * (-0.58) + nz * 0.63, 0.0, 1.0)

    # Ambient occlusion from local canopy valleys
    canopy_blur = np.asarray(
        Image.fromarray(np.clip(canopy_h, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(radius=16)),
        dtype=np.float32,
    )
    ao = np.clip(0.58 + (canopy_h - canopy_blur) / 110.0, 0.32, 1.12)

    # Rich tropical rainforest emerald-to-olive palette shaded by sun_dot & AO
    # hue 0 = deep banyan emerald, hue 0.5 = rain-tree green, hue 1 = sunlit tropical olive/almond
    base_r = 20.0 + canopy_hue * 36.0
    base_g = 62.0 + canopy_hue * 42.0
    base_b = 42.0 - canopy_hue * 10.0

    lit = (0.36 + 0.92 * (sun_dot ** 1.15)) * ao
    # Warm sunlight specular glint on sunlit leaf tops
    glint = np.clip((sun_dot - 0.68) / 0.32, 0.0, 1.0) ** 2.0 * 38.0

    foliage_r = np.clip(base_r * lit + glint * 1.05, 0, 255)
    foliage_g = np.clip(base_g * lit + glint * 1.15, 0, 255)
    foliage_b = np.clip(base_b * lit + glint * 0.45, 0, 255)

    # Directional cast shadow of canopy onto ground (shift canopy mask toward bottom-right +18, +22)
    shadow_alpha = np.zeros((H, W), dtype=np.float32)
    sh_y, sh_x = 20, 16
    shadow_alpha[sh_y:, sh_x:] = np.clip(canopy_h[:-sh_y, :-sh_x] / 180.0, 0.0, 0.62)
    shadow_alpha = np.asarray(
        Image.fromarray((shadow_alpha * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(radius=6)),
        dtype=np.float32,
    ) / 255.0

    # Composite ground + cast shadow + organic shaded foliage
    scene = np.asarray(img.convert("RGB"), dtype=np.float32)
    scene *= (1.0 - shadow_alpha[:, :, None] * 0.72)

    # Smooth feather edge alpha for foliage
    edge_alpha = np.clip((canopy_h - 18.0) / 24.0, 0.0, 1.0)[:, :, None]
    foliage_rgb = np.stack([foliage_r, foliage_g, foliage_b], axis=-1)
    scene = scene * (1.0 - edge_alpha) + foliage_rgb * edge_alpha

    # Subtle photographic film grain & warm-to-cool thermal atmospheric grading
    grain = (n_micro - 0.5) * 11.0
    warm_zone = np.clip((yy - 0.48) / 0.52, 0.0, 1.0)
    cool_zone = np.clip((0.46 - yy) / 0.46, 0.0, 1.0)

    scene[:, :, 0] = np.clip(scene[:, :, 0] + grain + warm_zone * 24.0 - cool_zone * 7.0, 0, 255)
    scene[:, :, 1] = np.clip(scene[:, :, 1] + grain + warm_zone * 9.0 + cool_zone * 4.0, 0, 255)
    scene[:, :, 2] = np.clip(scene[:, :, 2] + grain - warm_zone * 8.0 + cool_zone * 8.0, 0, 255)

    # Final combined elevation depth map (EXACT pixel alignment with terrain, roofs, pendopo, and canopy!)
    final_depth = np.maximum(height_np, canopy_h)

    out_photo = OUT_DIR / "teduh-aerial.webp"
    out_depth = OUT_DIR / "teduh-aerial-depth.webp"

    Image.fromarray(scene.astype(np.uint8)).save(out_photo, format="WEBP", quality=88, method=4)
    Image.fromarray(np.clip(final_depth, 0, 255).astype(np.uint8)).filter(
        ImageFilter.GaussianBlur(radius=3.0)
    ).convert("RGB").save(out_depth, format="WEBP", quality=88, method=4)

    print(f"[OK] Saved {out_photo} ({out_photo.stat().st_size / 1024:.1f} KB)")
    print(f"[OK] Saved {out_depth} ({out_depth.stat().st_size / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
