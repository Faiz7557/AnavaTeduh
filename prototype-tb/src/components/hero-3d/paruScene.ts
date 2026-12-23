// Paru TB Catch: spesimen klinis (key visual A1) + lobus membuka (A3).
// Geometri: public/3d/paru.glb, HuBMAP HRA v1.4 (CC BY 4.0). Generator: scripts/bangun_paru_glb.py.
// Warna dan pola lobulus adalah interpretasi, bukan hasil pindai.
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import type { LungVisualMode } from "./types";

/** Titik lesi pada segmen apikal-posterior lobus atas kanan (dari batas segmen HuBMAP). */
const LESI = new THREE.Vector3(-0.73, 0.67, -0.355);

const BUKA: Record<string, [number, number, number]> = {
  lobe_R_upper: [-0.05, 0.12, 0.02],
  lobe_R_middle: [-0.06, -0.03, 0.12],
  lobe_R_lower: [-0.13, -0.15, -0.08],
  lobe_L_upper: [0.05, 0.1, 0.07],
  lobe_L_lower: [0.13, -0.14, -0.09],
};

const POSE: Record<LungVisualMode, { yaw: number; pitch: number }> = {
  anatomi: { yaw: 0, pitch: 0.04 },
  pindai: { yaw: 1.12, pitch: 0.22 },
  empatlima: { yaw: 0.34, pitch: 0.08 },
};

/** Tekstur 3D berulang: R = F2-F1 Voronoi (jarak ke septa), G = id sel, B = fbm, A = noise halus. */
function teksturJaringan(n = 64, sel = 8) {
  const acak = (x: number, y: number, z: number, p: number, s: number) => {
    const m = (v: number) => ((v % p) + p) % p;
    let h = (m(x) * 374761393 + m(y) * 668265263 + m(z) * 1440662683 + s * 1274126177) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };
  const noise = (x: number, y: number, z: number, p: number, s: number) => {
    const i = [Math.floor(x), Math.floor(y), Math.floor(z)];
    const f = [x - i[0], y - i[1], z - i[2]].map((t) => t * t * (3 - 2 * t));
    let r = 0;
    for (let k = 0; k < 8; k++) {
      const a = k & 1, b = (k >> 1) & 1, c = (k >> 2) & 1;
      r += (a ? f[0] : 1 - f[0]) * (b ? f[1] : 1 - f[1]) * (c ? f[2] : 1 - f[2]) * acak(i[0] + a, i[1] + b, i[2] + c, p, s);
    }
    return r;
  };
  const d = new Uint8Array(n * n * n * 4);
  let o = 0;
  for (let z = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const px = (x / n) * sel, py = (y / n) * sel, pz = (z / n) * sel;
    const ix = Math.floor(px), iy = Math.floor(py), iz = Math.floor(pz);
    let f1 = 9, f2 = 9, id = 0;
    for (let k = -1; k <= 1; k++) for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const cx = ix + i, cy = iy + j, cz = iz + k;
      const dx = cx + acak(cx, cy, cz, sel, 1) - px, dy = cy + acak(cx, cy, cz, sel, 2) - py, dz = cz + acak(cx, cy, cz, sel, 3) - pz;
      const q = dx * dx + dy * dy + dz * dz;
      if (q < f1) { f2 = f1; f1 = q; id = acak(cx, cy, cz, sel, 4); } else if (q < f2) f2 = q;
    }
    const u = x / n, v = y / n, w = z / n;
    d[o++] = Math.min(255, (Math.sqrt(f2) - Math.sqrt(f1)) * 255);
    d[o++] = id * 255;
    d[o++] = (noise(u * 4, v * 4, w * 4, 4, 5) * 0.55 + noise(u * 8, v * 8, w * 8, 8, 6) * 0.28 + noise(u * 16, v * 16, w * 16, 16, 7) * 0.17) * 255;
    d[o++] = noise(u * 32, v * 32, w * 32, 32, 8) * 255;
  }
  const t = new THREE.Data3DTexture(d, n, n, n);
  t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}

type Uni = Record<string, { value: unknown }>;

function bahanPleura(tex: THREE.Data3DTexture, uni: Uni) {
  const m = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, roughness: 0.5, clearcoat: 0.85, clearcoatRoughness: 0.2, envMapIntensity: 0.85,
  });
  const c = (h: string) => ({ value: new THREE.Color(h) });
  const u: Uni = {
    ...uni, uTex: { value: tex }, uLesiPos: { value: LESI },
    uF: c("#cf6f68"), uF2: c("#eba99c"), uD: c("#8a2f38"), uS: c("#9a4348"), uP: c("#503640"),
    uParut: c("#b9aca4"), uKaseosa: c("#ecd08a"), uHalo: c("#8f2a33"),
  };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nattribute vec4 aBake;varying vec3 vB,vO;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvO=position*1.35;vB=aBake.rgb;");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>
varying vec3 vB,vO;uniform highp sampler3D uTex;uniform vec3 uF,uF2,uD,uS,uP,uParut,uKaseosa,uHalo,uLesiPos;uniform float uLesi,uRedup,uBuka;`)
      .replace("#include <color_fragment>", `
  vec4 lo=texture(uTex,vO*.8);
  vec4 wa=texture(uTex,vO*1.75+.37);
  vec3 q=vO+(vec3(wa.b,lo.b,wa.a)-.5)*vec3(.075,.075,.02);
  vec4 L1=texture(uTex,q*1.3125), L2=texture(uTex,q*4.63+.21), g=texture(uTex,vO*4.1+.6);
  float big=lo.b, mid=wa.b;
  float tepi=1.-smoothstep(.01,.07+.1*wa.b,L1.r);
  float sep=tepi*(.35+.65*smoothstep(.38,.62,texture(uTex,vO*1.1+.7).b));
  float aci=(1.-smoothstep(.02,.2,L2.r))*smoothstep(.4,.6,mid);
  float tone=clamp(.5+.55*((big-.5)*2.+(L1.g-.5)*.8+(L2.g-.5)*.2+(mid-.5)*1.2+(g.a-.5)*.3),0.,1.);
  vec3 col=mix(uF,uF2,tone);
  float dep=smoothstep(.25,-.75,vO.z)*.55+smoothstep(-.2,-1.,vO.y)*.25;
  col=mix(col,uD,clamp(dep+(.5-big)*.6,0.,.6));
  col=mix(col,uS,sep*.62+aci*.16);
  float bercak=smoothstep(.5,.68,texture(uTex,vO*.95+.13).b);
  col=mix(col,uP,clamp(sep*bercak,0.,1.)*.5);
  col=mix(col,uF2*1.06,(1.-vB.y)*.35);
  // Lesi ilustratif: parut fibrosa, tuberkel kaseosa, dan halo hiperemia
  float ld=distance(vO,uLesiPos)+(mid-.5)*.11+(g.a-.5)*.03;
  float inti=(1.-smoothstep(.07,.2,ld))*uLesi;
  float tub=(1.-smoothstep(.1,.42,1.-texture(uTex,vO*3.1).r*1.5))*(1.-smoothstep(.12,.27,ld))*uLesi;
  col=mix(col,uHalo,(1.-smoothstep(.18,.4,ld))*(1.-inti)*.62*uLesi);
  col=mix(col,uParut*(.72+.5*mid),inti*.86);
  col=mix(col,uKaseosa,tub*.9);
  float ao=mix(.3,1.,smoothstep(0.,.62,vB.x));
  col*=mix(uD*1.2+.12,vec3(1.),ao);
  col=mix(col,uD*.42,vB.z*.55*(1.-uBuka*.8));
  col=mix(col,mix(vec3(dot(col,vec3(.3,.59,.11))),uD,.25)*.55,uRedup);
  diffuseColor.rgb=col;
  float H=smoothstep(0.,.35,L1.r)*.0016+smoothstep(0.,.35,L2.r)*.0004+g.a*.0004+big*.012+inti*mid*.03;`)
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+inti*.3+uRedup*.15,.04,1.);")
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
  {vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);normal=normalize(abs(dt)*normal-sign(dt)*(dFdx(H)*r1+dFdy(H)*r2));}`)
      .replace("#include <clearcoat_normal_fragment_maps>", "#include <clearcoat_normal_fragment_maps>\nclearcoatNormal=normalize(mix(clearcoatNormal,normal,.75));")
      .replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\nmaterial.clearcoat*=smoothstep(.05,.6,vB.x)*(1.-.6*vB.z)*(1.-.7*inti)*(1.-.55*uRedup);")
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
  float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.6);
  totalEmissiveRadiance+=vec3(1.,.36,.28)*.3*((1.-vB.y)*.22+fr*.3)*smoothstep(.1,.7,vB.x)*(1.-uRedup);`);
  };
  return m;
}

function lampuStudio(r: THREE.WebGLRenderer) {
  const s = new THREE.Scene();
  s.background = new THREE.Color("#6d5a58");
  const panel = (w: number, h: number, x: number, y: number, z: number, i: number, c = "#ffffff") => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  panel(5, 3, -5, 6, 4, 7);
  panel(1.2, 7, 7, 1, 2.5, 4.5, "#ffe9e0");
  panel(6, 2, 0, -6, 2, 0.5, "#ffb9ad");
  panel(3, 5, -7, 0, -3, 2.5, "#fff0ea");
  const p = new THREE.PMREMGenerator(r);
  const t = p.fromScene(s, 0.035).texture;
  p.dispose();
  return t;
}

export interface TitikLayar { id: string; x: number; y: number; depan: boolean }

export async function buatParu(kanvas: HTMLCanvasElement, jangkar: { id: string; pos: [number, number, number]; lobus?: string }[]) {
  const r = new THREE.WebGLRenderer({ canvas: kanvas, antialias: true, alpha: true, powerPreference: "low-power", failIfMajorPerformanceCaveat: true });
  r.setClearColor(0, 0);
  r.toneMapping = THREE.NeutralToneMapping;
  r.shadowMap.enabled = true;
  r.shadowMap.autoUpdate = false;
  r.localClippingEnabled = true;

  const adegan = new THREE.Scene();
  adegan.environment = lampuStudio(r);
  const kunci = new THREE.DirectionalLight("#fff1e6", 2.3);
  kunci.position.set(-2.6, 3.6, 4);
  kunci.castShadow = true;
  kunci.shadow.mapSize.set(1024, 1024);
  Object.assign(kunci.shadow.camera, { left: -1.8, right: 1.8, top: 1.8, bottom: -1.8, near: 1, far: 10 });
  kunci.shadow.radius = 7;
  kunci.shadow.normalBias = 0.02;
  const tepi = new THREE.DirectionalLight("#ffc6bd", 1.5);
  tepi.position.set(3.5, 1.6, -3);
  adegan.add(kunci, tepi);
  const kamera = new THREE.PerspectiveCamera(26, 1, 0.1, 50);

  const { scene: model } = await new GLTFLoader().loadAsync("/3d/paru.glb");
  const tex = teksturJaringan();
  const uBuka = { value: 0 }, uLesi = { value: 0 }, uRedup = { value: 0 }, nol = { value: 0 };
  const bahanUtama = bahanPleura(tex, { uBuka, uLesi, uRedup: nol });
  const bahanLain = bahanPleura(tex, { uBuka, uLesi: nol, uRedup });
  const polos = (warna: string, rough = 0.42, coat = 0.6) =>
    new THREE.MeshPhysicalMaterial({ color: warna, roughness: rough, clearcoat: coat, clearcoatRoughness: 0.22, side: THREE.DoubleSide, envMapIntensity: 0.85 });
  // Arteri biru dan vena merah mengikuti konvensi atlas anatomi
  const bahan: Record<string, THREE.MeshPhysicalMaterial> = {
    trachea: polos("#cf8f86"), trachea_cartilage: polos("#f1e2d6", 0.38), main_bronchi: polos("#cf8f86"),
    bronchi_lobar: polos("#ecd3c6"), artery: polos("#6f6f9c", 0.35, 0.8), vein: polos("#a8404a", 0.35, 0.8),
  };
  const lobus: Record<string, THREE.Mesh> = {};
  model.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    m.castShadow = m.receiveShadow = true;
    if (m.name.startsWith("lobe")) {
      m.geometry.setAttribute("aBake", m.geometry.getAttribute("color"));
      m.geometry.deleteAttribute("color");
      m.material = m.name === "lobe_R_upper" ? bahanUtama : bahanLain;
      lobus[m.name] = m;
    } else m.material = bahan[m.name];
  });
  model.position.y = -0.2;
  const poros = new THREE.Group();
  poros.add(model);
  adegan.add(poros);

  const s = { yaw: 0, pitch: 0.04, tYaw: 0, tPitch: 0.04, buka: 0, tBuka: 0, lesi: 0, tLesi: 0, redup: 0, tRedup: 0, napas: 0, jeda: false, w: 0, h: 0 };
  const potong = new THREE.Plane();
  bahan.trachea.clippingPlanes = [potong];
  const v = new THREE.Vector3();
  const skalaDasar = Object.values(lobus)[0].scale.x;

  function ukuran(w: number, h: number) {
    if (!w || !h || (w === s.w && h === s.h)) return;
    s.w = w; s.h = h;
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    r.setSize(w, h, false);
    kamera.aspect = w / h;
    kamera.position.set(0, -0.09, Math.max(5.45, 1.2 / (Math.tan((13 * Math.PI) / 180) * kamera.aspect)));
    kamera.lookAt(0, -0.09, 0);
    kamera.updateProjectionMatrix();
    r.shadowMap.needsUpdate = true;
  }

  /** Maju dt detik. Mengembalikan posisi titik jangkar di layar. */
  function gambar(dt: number, seketika = false): TitikLayar[] {
    const a = seketika ? 1 : 1 - Math.exp(-dt * 5.5);
    const sebelum = s.yaw + s.pitch + s.buka;
    s.yaw += (s.tYaw - s.yaw) * a;
    s.pitch += (s.tPitch - s.pitch) * a;
    s.buka += (s.tBuka - s.buka) * a;
    s.lesi += (s.tLesi - s.lesi) * a;
    s.redup += (s.tRedup - s.redup) * a;
    if (!s.jeda) s.napas += dt;
    uBuka.value = s.buka; uLesi.value = s.lesi; uRedup.value = s.redup;
    const n = s.jeda ? 0 : (0.5 - 0.5 * Math.cos((s.napas * 2 * Math.PI) / 5.8));
    for (const [nama, m] of Object.entries(lobus)) {
      const b = BUKA[nama];
      m.position.set(b[0] * s.buka, b[1] * s.buka, b[2] * s.buka);
      m.scale.set(skalaDasar * (1 + 0.012 * n), skalaDasar * (1 + 0.016 * n), skalaDasar * (1 + 0.012 * n));
    }
    poros.rotation.set(s.pitch, s.yaw, 0);
    adegan.updateMatrixWorld(true);
    potong.set(v.set(0, -1, 0), 1.1).applyMatrix4(model.matrixWorld);
    if (Math.abs(s.yaw + s.pitch + s.buka - sebelum) > 1e-4) r.shadowMap.needsUpdate = true;
    r.render(adegan, kamera);
    return jangkar.map(({ id, pos, lobus: l }) => {
      v.set(...pos);
      if (l) v.add(lobus[l].position);
      v.applyMatrix4(model.matrixWorld);
      const depan = v.z > 0.02;
      v.project(kamera);
      return { id, x: (v.x * 0.5 + 0.5) * s.w, y: (-v.y * 0.5 + 0.5) * s.h, depan };
    });
  }

  // Kompilasi shader di latar belakang agar halaman tetap responsif
  await r.compileAsync(adegan, kamera);

  return {
    ukuran, gambar,
    mode(m: LungVisualMode) {
      s.tYaw = POSE[m].yaw; s.tPitch = POSE[m].pitch;
      s.tBuka = m === "empatlima" ? 1 : 0;
      s.tRedup = m === "empatlima" ? 0.72 : 0;
      s.tLesi = m === "pindai" ? 1 : 0;
    },
    putar(dx: number, dy = 0) {
      s.tYaw += dx;
      s.tPitch = Math.max(-0.5, Math.min(0.6, s.tPitch + dy));
    },
    jeda(j: boolean) { s.jeda = j; },
    diam: () => s.jeda && Math.abs(s.tYaw - s.yaw) + Math.abs(s.tPitch - s.pitch) + Math.abs(s.tBuka - s.buka) + Math.abs(s.tLesi - s.lesi) + Math.abs(s.tRedup - s.redup) < 1e-3,
    buang() {
      adegan.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) m.geometry.dispose(); });
      [bahanUtama, bahanLain, ...Object.values(bahan)].forEach((b) => b.dispose());
      tex.dispose();
      adegan.environment?.dispose();
      r.dispose();
    },
  };
}
