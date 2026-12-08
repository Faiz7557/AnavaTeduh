"""
Ultra-HD 3D Heightfield & Ray-Marched Drone Aerial Generator (v2) for TEDUH-ID
("Dari Terik ke Teduh" — Option A).

Resolution: 1440 x 2560 (9:16 portrait).
Pipeline:
1. Ground urban fabric (asphalt avenue, zebra crossings, kampung alleys, courtyards,
   tiered flooded & emerald sawah rice terraces with plow micro-texture, natural rocky
   tropical river + stone bridge).
2. True 3D architectural heightfield (4-slope Javanese Limasan/Pelana roofs with tile
   ribs, L-shaped kampung homes, sunlit zinc stalls, and tiered 3D Joglo Pendopo at
   u=0.49, v=0.17 with warm lantern underglow & cooling pond).
3. True 3D multi-species tropical botanical heightfield (sprawling Banyan/Trembesi
   crowns + starburst Indonesian Coconut Palms + lush understory).
4. Physically grounded 3D lighting: surface-normal PBR sun + subsurface warm leaf
   scatter + 18-step vectorized ray-marched cast shadows + multi-scale ambient occlusion!
5. Pixel-exact 3D elevation depth map for the 8-step WebGL parallax occlusion shader.
"""
from __future__ import annotations

import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
OUT_DIR = ROOT / "prototype" / "public" / "assets" / "hero"
OUT_DIR.mkdir(parents=True, exist_ok=True)

W, H = 1440, 2560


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


def raymarch_shadows(height: np.ndarray, sun_dx: float, sun_dy: float, sun_dz: float, steps: int = 18) -> np.ndarray:
    """Vectorized heightfield ray-marched directional shadows (0 = full lit, 1 = deep shadow)."""
    h_px, w_px = height.shape
    shadow = np.zeros((h_px, w_px), dtype=np.float32)
    # Sample at increasing distances along sun vector
    for s in range(1, steps + 1):
        dist = s * 3.8
        ox = int(round(sun_dx * dist))
        oy = int(round(sun_dy * dist))
        z_req = height + sun_dz * dist

        src_y0 = max(0, -oy)
        src_y1 = min(h_px, h_px - oy)
        src_x0 = max(0, -ox)
        src_x1 = min(w_px, w_px - ox)

        dst_y0 = max(0, oy)
        dst_y1 = min(h_px, h_px + oy)
        dst_x0 = max(0, ox)
        dst_x1 = min(w_px, w_px + ox)

        if src_y1 <= src_y0 or src_x1 <= src_x0:
            continue

        occluder = height[src_y0:src_y1, src_x0:src_x1]
        diff = occluder - z_req[dst_y0:dst_y1, dst_x0:dst_x1]
        # Soft penumbra ramp with slight distance attenuation
        penumbra = np.clip(diff / (4.5 + s * 0.55), 0.0, 1.0) * (1.0 - s / (steps * 1.65))
        shadow[dst_y0:dst_y1, dst_x0:dst_x1] = np.maximum(
            shadow[dst_y0:dst_y1, dst_x0:dst_x1], penumbra
        )
    return np.clip(shadow, 0.0, 1.0)


def main() -> None:
    print("Rendering Ultra-HD 1440x2560 3D Indonesian tropical aerial + ray-marched depth map...")
    rng = np.random.default_rng(202607)

    n_macro = fbm_noise(H, W, [(10, 6, 0.45), (24, 14, 0.35), (60, 34, 0.20)], seed=17)
    n_leaf = fbm_noise(H, W, [(110, 62, 0.45), (220, 124, 0.35), (440, 248, 0.20)], seed=41)
    n_micro = fbm_noise(H, W, [(420, 236, 0.55), (840, 472, 0.45)], seed=89)

    yy = np.linspace(0.0, 1.0, H, dtype=np.float32)[:, None]

    # ------------------------------------------------------------------
    # 1. BASE GROUND & URBAN FABRIC
    # ------------------------------------------------------------------
    # Top: deep cool emerald-brown rainforest floor -> Mid: fertile soil -> Bottom: sun-baked concrete/paving/earth
    r_g = np.where(yy < 0.42, 16 + (yy / 0.42) * 34, 50 + ((yy - 0.42) / 0.58) * 76)
    g_g = np.where(yy < 0.42, 30 + (yy / 0.42) * 42, 72 + ((yy - 0.42) / 0.58) * 38)
    b_g = np.where(yy < 0.42, 22 + (yy / 0.42) * 16, 38 + ((yy - 0.42) / 0.58) * 52)

    gvar = (n_macro - 0.5) * 26.0 + (n_micro - 0.5) * 18.0
    ground = np.stack(
        [np.clip(r_g + gvar, 0, 255), np.clip(g_g + gvar, 0, 255), np.clip(b_g + gvar * 0.9, 0, 255)],
        axis=-1,
    ).astype(np.uint8)

    img = Image.fromarray(ground).convert("RGBA")
    draw = ImageDraw.Draw(img, "RGBA")

    # Terrain elevation baseline (height in 0..255)
    terrain_h = np.repeat(20.0 + (1.0 - yy) * 16.0, W, axis=1).astype(np.float32) + (n_macro - 0.5) * 7.0

    # Kampung urban paved courtyards & secondary lanes ("gang") in lower zone (y = 1600..2560)
    for gy in range(1680, 2520, 175):
        cx = road_center_x(gy)
        # Branching side lanes left & right
        ang_l = float(rng.uniform(-0.14, 0.14))
        ang_r = float(rng.uniform(-0.14, 0.14))
        draw.line([(0, gy + ang_l * 600), (cx - 42, gy)], fill=(116, 108, 98, 220), width=28)
        draw.line([(0, gy + ang_l * 600), (cx - 42, gy)], fill=(86, 82, 78, 210), width=20)
        draw.line([(cx + 42, gy + 45), (W, gy + 45 + ang_r * 600)], fill=(116, 108, 98, 220), width=28)
        draw.line([(cx + 42, gy + 45), (W, gy + 45 + ang_r * 600)], fill=(86, 82, 78, 210), width=20)

    # Subtle concrete / paving yards in urban zone
    for _ in range(90):
        yx = float(rng.uniform(30, W - 30))
        yy_c = float(rng.uniform(1640, 2540))
        if abs(yx - road_center_x(yy_c)) < 85:
            continue
        yw, yh = float(rng.uniform(60, 145)), float(rng.uniform(50, 115))
        tone = int(rng.uniform(118, 152))
        draw.rectangle([yx - yw / 2, yy_c - yh / 2, yx + yw / 2, yy_c + yh / 2], fill=(tone, tone - 6, tone - 14, 105))

    # ------------------------------------------------------------------
    # 2. PHOTOREALISTIC TERRACED SAWAH (y = 1020..1640)
    # ------------------------------------------------------------------
    sawah_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sdraw = ImageDraw.Draw(sawah_layer, "RGBA")
    for side in (-1, 1):
        for tier in range(9):
            y0 = 1030 + tier * 68 + (24 if side == 1 else 0)
            cx = road_center_x(y0)
            x_start = 0 if side == -1 else int(cx + 68)
            x_end = int(cx - 68) if side == -1 else W
            if x_end - x_start < 90:
                continue

            # Split each terrace into 2-3 sub-parcels with distinct crop stages (water reflection vs lush shoots vs golden rice)
            n_parcels = 3
            for p_idx in range(n_parcels):
                px0 = x_start + (x_end - x_start) * (p_idx / n_parcels)
                px1 = x_start + (x_end - x_start) * ((p_idx + 1) / n_parcels)
                pts = []
                steps = 6
                for s in range(steps + 1):
                    x = px0 + (px1 - px0) * (s / steps)
                    wave = math.sin(x * 0.0085 + tier * 0.72) * 20
                    pts.append((x, y0 + wave))
                for s in range(steps, -1, -1):
                    x = px0 + (px1 - px0) * (s / steps)
                    wave = math.sin(x * 0.0085 + tier * 0.72) * 20
                    pts.append((x, y0 + 62 + wave))

                stage = (tier * 3 + p_idx + (0 if side == -1 else 2)) % 5
                if stage == 0:
                    # Flooded mirror paddy reflecting tropical sky!
                    fill_col = (72, 110, 94, 232)
                elif stage == 1:
                    fill_col = (66, 114, 52, 235)
                elif stage == 2:
                    fill_col = (90, 134, 62, 235)
                elif stage == 3:
                    fill_col = (54, 96, 46, 235)
                else:
                    # Maturing warm golden-olive rice
                    fill_col = (118, 134, 64, 228)

                sdraw.polygon(pts, fill=fill_col)
                # Fine planting rows inside parcel
                for f_off in range(10, 56, 8):
                    row_pts = [(p[0], p[1] + f_off) for p in pts[: steps + 1]]
                    sdraw.line(row_pts, fill=(255, 255, 240, 18 if stage == 0 else 14), width=1)
                # Earth bund (pematang sawah)
                sdraw.line(pts[: steps + 1], fill=(48, 64, 38, 235), width=5)
                sdraw.line([pts[0], pts[-1]], fill=(48, 64, 38, 220), width=4)

    img.alpha_composite(sawah_layer)

    # ------------------------------------------------------------------
    # 3. NATURAL TROPICAL RIVER & STONE BRIDGE (y ~ 1215)
    # ------------------------------------------------------------------
    stream_pts = []
    for x in range(-40, W + 41, 24):
        sy = 1225 + math.sin(x * 0.0055) * 66 - (x - W * 0.5) * 0.08
        stream_pts.append((x, sy))
    # Vegetated riverbanks & rocks
    draw.line(stream_pts, fill=(38, 56, 38, 235), width=92, joint="curve")
    draw.line(stream_pts, fill=(68, 62, 52, 230), width=74, joint="curve")
    # Deep turquoise-jade water channel
    draw.line(stream_pts, fill=(20, 48, 50, 248), width=60, joint="curve")
    draw.line(stream_pts, fill=(38, 78, 78, 195), width=40, joint="curve")
    draw.line(stream_pts, fill=(96, 144, 140, 110), width=18, joint="curve")
    # Sunlit river ripples / boulders
    for x_r in range(60, W - 60, 48):
        sy = 1225 + math.sin(x_r * 0.0055) * 66 - (x_r - W * 0.5) * 0.08 + float(rng.uniform(-14, 14))
        draw.ellipse([x_r - 12, sy - 3, x_r + 12, sy + 3], fill=(182, 214, 208, 95))

    # ------------------------------------------------------------------
    # 4. WINDING INDONESIAN ASPHALT AVENUE (Bottom -> Pendopo)
    # ------------------------------------------------------------------
    road_pts = [(road_center_x(y), float(y)) for y in range(H + 30, 435, -16)]
    # Dusty shoulder + sidewalk curbs
    draw.line(road_pts, fill=(142, 128, 110, 242), width=116, joint="curve")
    draw.line(road_pts, fill=(176, 166, 152, 235), width=102, joint="curve")
    # Sun-baked asphalt roadbed
    draw.line(road_pts, fill=(48, 46, 45, 255), width=90, joint="curve")
    # Lighter worn tire tracks
    draw.line([(x - 20, y) for x, y in road_pts], fill=(74, 70, 66, 85), width=16, joint="curve")
    draw.line([(x + 20, y) for x, y in road_pts], fill=(74, 70, 66, 85), width=16, joint="curve")
    # Dashed white center divider
    for idx in range(0, len(road_pts) - 2, 3):
        if road_pts[idx][1] > 560:
            draw.line([road_pts[idx], road_pts[idx + 1]], fill=(246, 238, 218, 175), width=3)

    # Zebra crossing in urban zone (y = 2050)
    zcx = road_center_x(2050)
    for off in range(-32, 34, 12):
        draw.rectangle([zcx + off - 3, 2036, zcx + off + 3, 2064], fill=(238, 232, 220, 170))

    # Detailed 3D concrete & stone bridge over river (y ~ 1222)
    bx = road_center_x(1222)
    draw.rectangle([bx - 56, 1175, bx + 56, 1272], fill=(122, 112, 98, 255))
    draw.rectangle([bx - 45, 1175, bx + 45, 1272], fill=(58, 55, 53, 255))
    draw.rectangle([bx - 56, 1175, bx - 48, 1272], fill=(192, 182, 166, 255))
    draw.rectangle([bx + 48, 1175, bx + 56, 1272], fill=(192, 182, 166, 255))
    terrain_h[1175:1272, int(bx - 56):int(bx + 56)] = 48.0
    terrain_h[1175:1272, int(bx - 56):int(bx - 48)] = 62.0
    terrain_h[1175:1272, int(bx + 48):int(bx + 56)] = 62.0

    # Vehicles: 3 cars + 9 ojol/motorbikes with realistic top-down form
    for yc, lane, c_body in [
        (2390, -20, (226, 228, 232)),
        (1940, 20, (56, 62, 70)),
        (1560, -18, (186, 182, 174)),
    ]:
        cx = road_center_x(yc) + lane
        draw.rounded_rectangle([cx - 10, yc - 20, cx + 10, yc + 20], radius=5, fill=(*c_body, 250))
        # Dark front & rear windshields
        draw.rectangle([cx - 7, yc - 12, cx + 7, yc - 4], fill=(28, 34, 42, 235))
        draw.rectangle([cx - 7, yc + 6, cx + 7, yc + 12], fill=(28, 34, 42, 210))
        terrain_h[int(yc - 18):int(yc + 18), int(cx - 9):int(cx + 9)] = 52.0

    for ym in [2470, 2310, 2205, 2120, 1860, 1755, 1660, 1450, 1340]:
        mx = road_center_x(ym) + float(rng.uniform(-24, 24))
        is_ojol = ym in (2310, 2120, 1755, 1450)
        # Bike frame + rider jacket/helmet
        draw.ellipse([mx - 4, ym - 9, mx + 4, ym + 9], fill=(32, 32, 34, 245))
        draw.ellipse([mx - 4, ym - 4, mx + 4, ym + 5], fill=(32, 162, 84, 255) if is_ojol else (220, 198, 174, 250))
        draw.ellipse([mx - 2.5, ym - 3, mx + 2.5, ym + 2], fill=(24, 24, 26, 255))

    # ------------------------------------------------------------------
    # 5. TRUE 3D PITCHED JAVANESE ARCHITECTURE (Limasan / Pelana / PKL Stalls)
    # ------------------------------------------------------------------
    arch_h = np.zeros((H, W), dtype=np.float32)
    arch_r = np.zeros((H, W), dtype=np.float32)
    arch_g = np.zeros((H, W), dtype=np.float32)
    arch_b = np.zeros((H, W), dtype=np.float32)
    arch_mask = np.zeros((H, W), dtype=bool)

    placed_buildings: list[tuple[float, float, float, float]] = []

    def stamp_hip_roof(cx: float, cy: float, rw: float, rh: float, base_elev: float, peak_add: float, col: tuple[int, int, int], ribbed: bool = True):
        x1, x2 = max(0, int(cx - rw / 2)), min(W, int(cx + rw / 2))
        y1, y2 = max(0, int(cy - rh / 2)), min(H, int(cy + rh / 2))
        if x2 <= x1 + 4 or y2 <= y1 + 4:
            return
        dx = np.abs((np.arange(x1, x2, dtype=np.float32)[None, :] - cx) / (rw / 2.0))
        dy = np.abs((np.arange(y1, y2, dtype=np.float32)[:, None] - cy) / (rh / 2.0))
        # Classic 4-slope Javanese Limasan hip roof pyramid
        slope = np.clip(1.0 - np.maximum(dx * 0.88, dy), 0.0, 1.0)
        roof_z = base_elev + peak_add * slope

        # Subtle tile rib texture
        rib_mod = np.sin(np.arange(x1, x2, dtype=np.float32)[None, :] * 1.15) * (6.0 if ribbed else 1.5)
        weather = (n_leaf[y1:y2, x1:x2] - 0.5) * 26.0
        higher = roof_z > arch_h[y1:y2, x1:x2]
        arch_h[y1:y2, x1:x2] = np.where(higher, roof_z, arch_h[y1:y2, x1:x2])
        arch_r[y1:y2, x1:x2] = np.where(higher, np.clip(col[0] + rib_mod + weather, 0, 255), arch_r[y1:y2, x1:x2])
        arch_g[y1:y2, x1:x2] = np.where(higher, np.clip(col[1] + rib_mod * 0.7 + weather * 0.8, 0, 255), arch_g[y1:y2, x1:x2])
        arch_b[y1:y2, x1:x2] = np.where(higher, np.clip(col[2] + rib_mod * 0.5 + weather * 0.7, 0, 255), arch_b[y1:y2, x1:x2])
        arch_mask[y1:y2, x1:x2] |= higher

    # Dense sunlit Javanese urban kampung roofs in lower zone (y = 1660..2540)
    roof_palettes = [
        (178, 86, 52),   # classic clay genteng
        (158, 74, 46),   # aged terracotta
        (196, 102, 60),  # bright sunlit clay
        (134, 68, 46),   # dark weathered clay
        (136, 134, 128), # concrete / modern house
        (98, 122, 138),  # corrugated zinc workshop
        (46, 102, 152),  # blue PKL/warung tarp canopy!
    ]
    for _ in range(210):
        ry = float(rng.uniform(1660, 2540))
        rcx = road_center_x(ry)
        side = -1 if rng.random() < 0.5 else 1
        rx = rcx + side * float(rng.uniform(92, 640))
        if rx < 28 or rx > W - 28:
            continue
        rw = float(rng.uniform(56, 132))
        rh = float(rng.uniform(44, 98))
        if any(abs(rx - ox) < (rw + ow) * 0.48 and abs(ry - oy) < (rh + oh) * 0.48 for ox, oy, ow, oh in placed_buildings):
            continue
        placed_buildings.append((rx, ry, rw, rh))

        pick = int(rng.choice([0, 0, 0, 1, 1, 2, 2, 3, 4, 5, 6]))
        col = roof_palettes[pick]
        b_elev = float(rng.uniform(76, 98))
        p_add = float(rng.uniform(22, 38)) if pick < 5 else 10.0
        stamp_hip_roof(rx, ry, rw, rh, b_elev, p_add, col, ribbed=(pick < 4))
        # 35% of houses get an L-shaped wing (authentic Indonesian compound look!)
        if pick < 4 and rng.random() < 0.38:
            wing_x = rx + rng.choice([-1, 1]) * rw * 0.36
            wing_y = ry + rng.choice([-1, 1]) * rh * 0.36
            stamp_hip_roof(wing_x, wing_y, rw * 0.58, rh * 0.56, b_elev - 6, p_add * 0.85, col, ribbed=True)

    # ------------------------------------------------------------------
    # 6. AUTHENTIC JAVANESE JOGLO PENDOPO SANCTUARY AT (u=0.49, v=0.17)
    # ------------------------------------------------------------------
    px, py = int(W * 0.49), int(H * 0.17)
    # Lush garden border + tranquil cooling stone courtyard
    draw.ellipse([px - 196, py - 166, px + 196, py + 166], fill=(24, 52, 40, 235))
    draw.ellipse([px - 162, py - 134, px + 162, py + 134], fill=(128, 134, 122, 240))
    draw.ellipse([px - 150, py - 122, px + 150, py + 122], fill=(154, 158, 146, 228))
    # Concentric temple-stone floor joints
    for rr in (122, 92):
        draw.ellipse([px - rr, py - rr * 0.82, px + rr, py + rr * 0.82], outline=(104, 110, 100, 95), width=2)
    # Crescent cooling reflection pond beside courtyard
    draw.ellipse([px + 72, py - 88, px + 138, py - 34], fill=(26, 78, 76, 245))
    draw.ellipse([px + 80, py - 82, px + 130, py - 42], fill=(64, 128, 122, 165))
    # Warm inviting golden ambient glow spilling from under the shaded Joglo eaves!
    glow_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gldraw = ImageDraw.Draw(glow_layer, "RGBA")
    gldraw.ellipse([px - 115, py - 95, px + 115, py + 95], fill=(255, 196, 112, 62))
    glow_layer = glow_layer.filter(ImageFilter.GaussianBlur(radius=22))
    img.alpha_composite(glow_layer)

    # True 3D 2-Tier Javanese Joglo Roof (lower broad eaves + steep central Brunjung crown!)
    stamp_hip_roof(px, py, 164, 134, base_elev=95.0, peak_add=44.0, col=(176, 92, 54), ribbed=True)
    stamp_hip_roof(px, py, 82, 68, base_elev=132.0, peak_add=48.0, col=(198, 110, 66), ribbed=True)
    # Carved ridge cap highlight
    arch_r[py - 3:py + 3, px - 22:px + 22] = 242.0
    arch_g[py - 3:py + 3, px - 22:px + 22] = 212.0
    arch_b[py - 3:py + 3, px - 22:px + 22] = 176.0

    # ------------------------------------------------------------------
    # 7. MULTI-SPECIES 3D TROPICAL CANOPY (Banyan + Trembesi + Coconut Palms!)
    # ------------------------------------------------------------------
    canopy_h = np.zeros((H, W), dtype=np.float32)
    canopy_hue = np.zeros((H, W), dtype=np.float32)
    palm_mask = np.zeros((H, W), dtype=bool)

    def stamp_banyan_tree(tx: float, ty: float, rad: float, elev: float, hue: float):
        lobes = [(tx, ty, rad * 0.72, elev)]
        for _ in range(7):
            ang = float(rng.uniform(0, math.tau))
            dist = float(rng.uniform(0.24, 0.56)) * rad
            lr = float(rng.uniform(0.38, 0.64)) * rad
            lobes.append((tx + math.cos(ang) * dist, ty + math.sin(ang) * dist, lr, elev * float(rng.uniform(0.84, 1.0))))
        for lx, ly, lr, le in lobes:
            x1, x2 = max(0, int(lx - lr)), min(W, int(lx + lr) + 1)
            y1, y2 = max(0, int(ly - lr)), min(H, int(ly + lr) + 1)
            if x2 <= x1 or y2 <= y1:
                continue
            dx = (np.arange(x1, x2, dtype=np.float32)[None, :] - lx) / lr
            dy = (np.arange(y1, y2, dtype=np.float32)[:, None] - ly) / lr
            r2 = dx * dx + dy * dy + (n_leaf[y1:y2, x1:x2] - 0.5) * 0.62
            mask = r2 < 0.90
            dome = np.where(mask, le * np.sqrt(np.maximum(0.0, 1.0 - np.clip(r2, 0.0, 0.90) / 0.90)), 0.0)
            higher = dome > canopy_h[y1:y2, x1:x2]
            canopy_h[y1:y2, x1:x2] = np.where(higher, dome, canopy_h[y1:y2, x1:x2])
            canopy_hue[y1:y2, x1:x2] = np.where(higher, hue, canopy_hue[y1:y2, x1:x2])

    def stamp_coconut_palm(tx: float, ty: float, rad: float, elev: float):
        """Starburst Indonesian coconut palm with 10 arched feathery fronds in 3D heightfield!"""
        x1, x2 = max(0, int(tx - rad)), min(W, int(tx + rad) + 1)
        y1, y2 = max(0, int(ty - rad)), min(H, int(ty + rad) + 1)
        if x2 <= x1 or y2 <= y1:
            return
        dx = np.arange(x1, x2, dtype=np.float32)[None, :] - tx
        dy = np.arange(y1, y2, dtype=np.float32)[:, None] - ty
        r = np.sqrt(dx * dx + dy * dy) / rad
        theta = np.arctan2(dy, dx) + float(rng.uniform(0, math.tau))
        n_fronds = 7
        # Broad curving tropical coconut palm fronds (true 7-frond rosette with organic leaf serration)
        blade = 0.5 + 0.5 * np.cos(n_fronds * (theta + 0.38 * r))
        frond_width = np.clip((blade - 0.32) / 0.68, 0.0, 1.0) ** 1.35
        tip_noise = 0.85 + 0.30 * n_leaf[y1:y2, x1:x2]
        # Crown rises high at center and droops gracefully outward
        radial_env = np.where(r < tip_noise, (1.0 - (r / tip_noise) ** 2) * (0.28 + 0.72 * frond_width), 0.0)
        z = elev * np.sqrt(np.clip(radial_env, 0.0, 1.0))
        mask = (z > 45.0) & (z > canopy_h[y1:y2, x1:x2])
        canopy_h[y1:y2, x1:x2] = np.where(mask, z, canopy_h[y1:y2, x1:x2])
        canopy_hue[y1:y2, x1:x2] = np.where(mask, 0.88, canopy_hue[y1:y2, x1:x2])
        palm_mask[y1:y2, x1:x2] |= mask

    # Upper dense rainforest sanctuary (y = -40..1080)
    for _ in range(430):
        ty = float(rng.uniform(-45, 1080))
        tx = float(rng.uniform(-45, W + 45))
        if math.hypot(tx - px, ty - py) < 205:
            continue
        if ty > 560 and abs(tx - road_center_x(ty)) < 82:
            continue
        stamp_banyan_tree(tx, ty, float(rng.uniform(62, 134)), float(rng.uniform(168, 250)), float(rng.random()))

    # Mid sawah & riverbank framing trees (keep rice terraces wide & visible!)
    for _ in range(88):
        ty = float(rng.uniform(1060, 1660))
        tx = float(rng.choice([
            rng.uniform(-25, 250),
            rng.uniform(W - 250, W + 25),
            road_center_x(ty) + rng.choice([-118, 118]),
        ]))
        if abs(tx - road_center_x(ty)) < 84:
            continue
        stamp_banyan_tree(tx, ty, float(rng.uniform(44, 92)), float(rng.uniform(148, 218)), float(rng.random()))

    # Lower sunlit urban zone: sparse cooling trees along yards & alleys
    for _ in range(44):
        ty = float(rng.uniform(1660, 2540))
        tx = float(rng.uniform(18, W - 18))
        if abs(tx - road_center_x(ty)) < 98:
            continue
        stamp_banyan_tree(tx, ty, float(rng.uniform(36, 70)), float(rng.uniform(132, 188)), float(rng.random()))

    # Signature Indonesian Coconut Palms along the riverbanks, sawah edges, clearing & kampung!
    for _ in range(62):
        ty = float(rng.uniform(120, 2380))
        tx = float(rng.uniform(40, W - 40))
        if math.hypot(tx - px, ty - py) < 175:
            continue
        if abs(tx - road_center_x(ty)) < 88:
            continue
        if ty > 1650 and rng.random() > 0.32:
            continue
        stamp_coconut_palm(tx, ty, float(rng.uniform(42, 68)), float(rng.uniform(195, 252)))

    # ------------------------------------------------------------------
    # 8. TRUE 3D PBR SURFACE-NORMAL LIGHTING + 18-STEP RAY-MARCHED SHADOWS!
    # ------------------------------------------------------------------
    canopy_mask = canopy_h > 22.0
    bumped_canopy = np.where(
        canopy_mask,
        canopy_h + (n_leaf - 0.5) * 32.0 + (n_micro - 0.5) * 16.0,
        0.0,
    )

    # Combined true 3D world heightfield for accurate inter-object shadowing!
    world_h = np.maximum(terrain_h, np.maximum(arch_h, canopy_h))
    print("  Computing 18-step 3D heightfield ray-marched cast shadows...")
    # Sun vector pointing FROM ground TOWARD sun (upper-left midday tropical sun)
    cast_shadow = raymarch_shadows(world_h, sun_dx=-0.56, sun_dy=-0.48, sun_dz=1.35, steps=18)

    # Multi-scale Sky Ambient Occlusion
    world_blur = np.asarray(
        Image.fromarray(np.clip(world_h, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(radius=18)),
        dtype=np.float32,
    )
    sky_ao = np.clip(0.64 + (world_h - world_blur) / 115.0, 0.34, 1.12)

    # Light direction unit vector for Lambertian surface normals
    lx, ly, lz = -0.52, -0.50, 0.69

    # A. Shade Architecture (4-slope roofs with crisp sunlit & shaded facets!)
    ay, ax = np.gradient(arch_h)
    anx, any_, anz = -ax * 0.55, -ay * 0.55, np.ones_like(ax)
    ainv = 1.0 / np.sqrt(anx * anx + any_ * any_ + anz * anz + 1e-6)
    arch_dot = np.clip((anx * lx + any_ * ly + anz * lz) * ainv, 0.0, 1.0)
    arch_lit = (0.44 + 0.88 * arch_dot * (1.0 - cast_shadow * 0.62)) * np.clip(sky_ao, 0.65, 1.08)

    # B. Shade Multi-Species Tropical Canopy (normal lighting + subsurface warm leaf scatter!)
    cy, cx = np.gradient(bumped_canopy)
    cnx, cny, cnz = -cx * 0.44, -cy * 0.44, np.ones_like(cx)
    cinv = 1.0 / np.sqrt(cnx * cnx + cny * cny + cnz * cnz + 1e-6)
    can_dot = np.clip((cnx * lx + cny * ly + cnz * lz) * cinv, 0.0, 1.0)

    # Rich tropical palette: deep emerald banyan -> sunlit tropical olive -> vibrant palm frond
    base_r = np.where(palm_mask, 48.0, 18.0 + canopy_hue * 36.0)
    base_g = np.where(palm_mask, 108.0, 60.0 + canopy_hue * 44.0)
    base_b = np.where(palm_mask, 42.0, 38.0 - canopy_hue * 8.0)

    direct_sun = can_dot ** 1.1 * (1.0 - cast_shadow * 0.65)
    can_lit = (0.34 + 0.96 * direct_sun) * sky_ao
    # Warm chlorophyll subsurface glint on sunlit crown tips
    glint = (np.clip((direct_sun - 0.58) / 0.42, 0.0, 1.0) ** 2.0) * 44.0

    fol_rgb = np.stack(
        [
            np.clip(base_r * can_lit + glint * 1.10, 0, 255),
            np.clip(base_g * can_lit + glint * 1.25, 0, 255),
            np.clip(base_b * can_lit + glint * 0.40, 0, 255),
        ],
        axis=-1,
    )

    # C. Composite Ground -> Architecture -> Foliage with unified cast shadows
    scene = np.asarray(img.convert("RGB"), dtype=np.float32)
    # Ground receives full ray-marched cast shadows + subtle ambient occlusion
    scene *= (1.0 - cast_shadow[:, :, None] * 0.56) * np.clip(sky_ao[:, :, None], 0.72, 1.04)

    # Composite 3D architecture where present and not covered by taller trees
    arch_rgb = np.stack(
        [
            np.clip(arch_r * arch_lit, 0, 255),
            np.clip(arch_g * arch_lit, 0, 255),
            np.clip(arch_b * arch_lit, 0, 255),
        ],
        axis=-1,
    )
    arch_visible = (arch_mask & (arch_h >= canopy_h))[:, :, None]
    scene = np.where(arch_visible, arch_rgb, scene)

    # Composite organic foliage with smooth anti-aliased edge feather
    fol_alpha = np.clip((canopy_h - 18.0) / 22.0, 0.0, 1.0)
    fol_alpha = np.where(canopy_h >= arch_h, fol_alpha, 0.0)[:, :, None]
    scene = scene * (1.0 - fol_alpha) + fol_rgb * fol_alpha

    # Editorial warm midday sun grading (lower half) -> deep emerald sanctuary cooling (upper half)
    grain = (n_micro - 0.5) * 9.0
    warm_z = np.clip((yy - 0.50) / 0.50, 0.0, 1.0)
    cool_z = np.clip((0.46 - yy) / 0.46, 0.0, 1.0)

    scene[:, :, 0] = np.clip(scene[:, :, 0] + grain + warm_z * 22.0 - cool_z * 6.0, 0, 255)
    scene[:, :, 1] = np.clip(scene[:, :, 1] + grain + warm_z * 9.0 + cool_z * 5.0, 0, 255)
    scene[:, :, 2] = np.clip(scene[:, :, 2] + grain - warm_z * 7.0 + cool_z * 9.0, 0, 255)

    # Final outputs
    out_photo = OUT_DIR / "teduh-aerial.webp"
    out_depth = OUT_DIR / "teduh-aerial-depth.webp"

    Image.fromarray(scene.astype(np.uint8)).save(out_photo, format="WEBP", quality=88, method=4)
    Image.fromarray(np.clip(world_h, 0, 255).astype(np.uint8)).filter(
        ImageFilter.GaussianBlur(radius=3.5)
    ).convert("RGB").save(out_depth, format="WEBP", quality=88, method=4)

    print(f"[OK] Saved {out_photo} ({out_photo.stat().st_size / 1024:.1f} KB)")
    print(f"[OK] Saved {out_depth} ({out_depth.stat().st_size / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
