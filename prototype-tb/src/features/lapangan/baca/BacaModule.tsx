import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Download,
  Eye,
  Lock,
  Play,
  RotateCcw,
  ScanLine,
  Send,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
  Upload,
} from "lucide-react";
import { AngkaBerlabel, LabelAsal } from "@/components/label-asal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { loadCadMeta, loadCadSamples } from "@/lib/data";
import { fmtDec } from "@/lib/label";
import {
  cekOodQualityGate,
  evaluasiGerbangKlinisWho,
  interpolasiRoc,
  kalibrasiPlatt,
  klasifikasiTriZona,
  perkiraanRujukanHarian,
  type HasilOodGate,
} from "@/lib/roc";
import { appendBacaHandoff } from "@/lib/sesi";
import type {
  CadMeta,
  CadSampleItem,
  CadSampleManifest,
  ProfilCadAgnostic,
  TemuTB,
} from "@/types/temu";

interface BacaModuleProps {
  data: TemuTB;
  selectedKab: string;
  onGoLacak: () => void;
}

type ModelStatus = "idle" | "loading" | "ready" | "error" | "unsupported";
type SampleFilter = "semua" | "tb" | "non_tb" | "salah";

interface UploadedResult {
  name: string;
  previewUrl: string;
  skor: number | null;
  inferMs: number | null;
  ood: HasilOodGate | null;
  error?: string;
}

const MAX_BYTES = 10 * 1024 * 1024;
const MIN_SIDE = 256;
const ALLOWED_MIME = new Set(["image/png", "image/jpeg", "image/webp"]);

export function BacaModule({ data, selectedKab, onGoLacak }: BacaModuleProps) {
  const cadV2 = data.modeling_v2.cad_eksternal_ood;
  const profiles = cadV2.profil_lapangan_cad_agnostic;
  const plattParams = cadV2.kalibrasi_onnx_tbx11k;

  const [meta, setMeta] = useState<CadMeta | null>(null);
  const [manifest, setManifest] = useState<CadSampleManifest | null>(null);
  const [loadErr, setLoadErr] = useState<string | null>(null);

  // Gerbang klinis WHO pra-triase
  const [usia, setUsia] = useState<number>(38);
  const [riwayatTb, setRiwayatTb] = useState<boolean>(false);
  const [gejala, setGejala] = useState<"bergejala" | "tanpa_gejala">("tanpa_gejala");

  // Simulator CAD-agnostic lapangan (memperbaiki bug TBX11K 2 tes/hari)
  const [profilId, setProfilId] = useState<ProfilCadAgnostic["id"]>("lapangan_standar");
  const activeProfile = useMemo(
    () => profiles.find((p) => p.id === profilId) ?? profiles[0],
    [profiles, profilId],
  );
  const [ambangLapangan, setAmbangLapangan] = useState<number>(0.5);
  const [kapasitasTcm, setKapasitasTcm] = useState<number>(50);

  // Galeri 20 citra & ONNX lokal
  const [filter, setFilter] = useState<SampleFilter>("semua");
  const [selectedId, setSelectedId] = useState<string>("smp-01");
  const [camOpacity, setCamOpacity] = useState<number>(65);

  const [modelStatus, setModelStatus] = useState<ModelStatus>(() =>
    typeof WebAssembly === "object" ? "idle" : "unsupported",
  );
  const [dlProgress, setDlProgress] = useState<{ loaded: number; total: number; cached: boolean }>({
    loaded: 0,
    total: 0,
    cached: false,
  });
  const [backend, setBackend] = useState<string>("wasm");
  const [workerError, setWorkerError] = useState<string | null>(null);

  const [uploaded, setUploaded] = useState<UploadedResult | null>(null);
  const [liveSampleRun, setLiveSampleRun] = useState<{ id: string; skor: number; inferMs: number } | null>(null);
  const [inferring, setInferring] = useState(false);
  const [handoffMsg, setHandoffMsg] = useState<string | null>(null);

  const workerRef = useRef<Worker | null>(null);
  const pendingCbRef = useRef<Map<string, (res: { skor?: number; inferMs?: number; error?: string }) => void>>(
    new Map(),
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    Promise.all([loadCadMeta(), loadCadSamples()])
      .then(([m, s]) => {
        setMeta(m);
        setManifest(s);
        if (s.sampel[0]) setSelectedId(s.sampel[0].id);
      })
      .catch((e) => setLoadErr(e instanceof Error ? e.message : "Gagal memuat aset CAD."));
  }, []);

  useEffect(() => {
    setAmbangLapangan(activeProfile.ambang_tpp);
  }, [activeProfile.id, activeProfile.ambang_tpp]);

  useEffect(() => {
    return () => {
      workerRef.current?.terminate();
      workerRef.current = null;
      if (uploaded?.previewUrl) URL.revokeObjectURL(uploaded.previewUrl);
    };
  }, [uploaded?.previewUrl]);

  const gerbangWho = useMemo(
    () => evaluasiGerbangKlinisWho({ usia, riwayatTb, gejala }),
    [usia, riwayatTb, gejala],
  );

  const ensureWorker = (): Worker => {
    if (workerRef.current) return workerRef.current;
    const w = new Worker(new URL("../../../workers/cad.worker.ts", import.meta.url), { type: "module" });
    w.onmessage = (ev: MessageEvent) => {
      const msg = ev.data as
        | { type: "progress"; loaded: number; total: number; cached: boolean }
        | { type: "ready"; backend: string; loadMs: number }
        | { type: "result"; id: string; skor: number; inferMs: number }
        | { type: "error"; id?: string; message: string };

      if (msg.type === "progress") {
        setDlProgress({ loaded: msg.loaded, total: msg.total, cached: msg.cached });
      } else if (msg.type === "ready") {
        setBackend(msg.backend);
        setModelStatus("ready");
        setWorkerError(null);
      } else if (msg.type === "result") {
        const cb = pendingCbRef.current.get(msg.id);
        pendingCbRef.current.delete(msg.id);
        cb?.({ skor: msg.skor, inferMs: msg.inferMs });
      } else if (msg.type === "error") {
        if (msg.id) {
          const cb = pendingCbRef.current.get(msg.id);
          pendingCbRef.current.delete(msg.id);
          cb?.({ error: msg.message });
        } else {
          setModelStatus("error");
          setWorkerError(msg.message);
        }
      }
    };
    w.onerror = () => {
      setModelStatus("error");
      setWorkerError("Web Worker AI gagal diinisialisasi.");
    };
    workerRef.current = w;
    return w;
  };

  const handleLoadModel = () => {
    if (modelStatus === "unsupported") return;
    setModelStatus("loading");
    setWorkerError(null);
    const w = ensureWorker();
    w.postMessage({ type: "init" });
  };

  const extractImageData = (img: HTMLImageElement): ImageData | null => {
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0);
    return ctx.getImageData(0, 0, canvas.width, canvas.height);
  };

  const inferFromImageData = async (
    imgData: ImageData,
  ): Promise<{ skor?: number; inferMs?: number; error?: string }> => {
    const w = ensureWorker();
    if (modelStatus === "idle") setModelStatus("loading");

    const reqId = `req-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`;
    return new Promise((resolve) => {
      pendingCbRef.current.set(reqId, resolve);
      const buf = imgData.data.buffer.slice(0);
      w.postMessage(
        { type: "infer", id: reqId, width: imgData.width, height: imgData.height, rgba: buf },
        [buf],
      );
    });
  };

  const handleFileUpload = async (file: File | null) => {
    if (!file) return;
    setWorkerError(null);
    setHandoffMsg(null);

    if (!ALLOWED_MIME.has(file.type) || file.size > MAX_BYTES) {
      setUploaded({
        name: file.name,
        previewUrl: "",
        skor: null,
        inferMs: null,
        ood: null,
        error: "Gunakan PNG/JPEG/WebP ≤ 10 MB, sisi ≥ 256 px.",
      });
      return;
    }

    const url = URL.createObjectURL(file);
    const img = new Image();
    img.src = url;
    try {
      await new Promise<void>((res, rej) => {
        img.onload = () => res();
        img.onerror = () => rej(new Error("Berkas citra tidak dapat dibaca."));
      });
    } catch {
      URL.revokeObjectURL(url);
      setUploaded({
        name: file.name,
        previewUrl: "",
        skor: null,
        inferMs: null,
        ood: null,
        error: "Gunakan PNG/JPEG/WebP ≤ 10 MB, sisi ≥ 256 px.",
      });
      return;
    }

    if (img.naturalWidth < MIN_SIDE || img.naturalHeight < MIN_SIDE) {
      URL.revokeObjectURL(url);
      setUploaded({
        name: file.name,
        previewUrl: "",
        skor: null,
        inferMs: null,
        ood: null,
        error: `Ukuran citra ${img.naturalWidth}×${img.naturalHeight} px terlalu kecil. Gunakan sisi ≥ 256 px.`,
      });
      return;
    }

    const imgData = extractImageData(img);
    if (!imgData) {
      URL.revokeObjectURL(url);
      setUploaded({
        name: file.name,
        previewUrl: "",
        skor: null,
        inferMs: null,
        ood: null,
        error: "Canvas 2D tidak tersedia di peramban.",
      });
      return;
    }

    // 1. Jalankan Gerbang Kualitas & OOD Browser (Canvas 2D) SEBELUM inferensi ONNX!
    const ood = cekOodQualityGate(imgData.data, imgData.width, imgData.height, cadV2.ood_quality_gate.batas_browser);
    if (!ood.lolos) {
      setUploaded({
        name: file.name,
        previewUrl: url,
        skor: null,
        inferMs: null,
        ood,
        error: "Ditolak Gerbang Kualitas/OOD Browser: citra tidak menyerupai foto rontgen dada PA yang layak baca.",
      });
      return;
    }

    setUploaded({ name: file.name, previewUrl: url, skor: null, inferMs: null, ood });
    setInferring(true);
    const res = await inferFromImageData(imgData);
    setInferring(false);
    if (res.error) {
      setUploaded({ name: file.name, previewUrl: url, skor: null, inferMs: null, ood, error: res.error });
    } else {
      setUploaded({
        name: file.name,
        previewUrl: url,
        skor: res.skor ?? 0,
        inferMs: res.inferMs ?? 0,
        ood,
      });
    }
  };

  // Uji cepat Gerbang OOD dengan citra berwarna sintetis non-CXR langsung di browser
  const handleTestSyntheticOod = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const grad = ctx.createLinearGradient(0, 0, 256, 256);
    grad.addColorStop(0, "#F97316");
    grad.addColorStop(0.5, "#10B981");
    grad.addColorStop(1, "#3B82F6");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText("NON-CXR TEST", 50, 134);
    const imgData = ctx.getImageData(0, 0, 256, 256);
    const ood = cekOodQualityGate(imgData.data, 256, 256, cadV2.ood_quality_gate.batas_browser);
    const previewUrl = canvas.toDataURL("image/png");
    setUploaded({
      name: "simulasi_non_cxr_berwarna.png",
      previewUrl,
      skor: null,
      inferMs: null,
      ood,
      error: "Ditolak Gerbang Kualitas/OOD Browser: citra berwarna non-rontgen diblokir sebelum masuk model AI.",
    });
  };

  const handleRunLiveOnSelected = async (sample: CadSampleItem) => {
    setInferring(true);
    setLiveSampleRun(null);
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = sample.orig;
    try {
      await new Promise<void>((res, rej) => {
        img.onload = () => res();
        img.onerror = () => rej(new Error("Gagal memuat citra sampel."));
      });
      const imgData = extractImageData(img);
      if (!imgData) throw new Error("Canvas 2D tidak tersedia.");
      const res = await inferFromImageData(imgData);
      if (res.skor != null) {
        setLiveSampleRun({ id: sample.id, skor: res.skor, inferMs: res.inferMs ?? 0 });
      } else if (res.error) {
        setWorkerError(res.error);
      }
    } catch (e) {
      setWorkerError(e instanceof Error ? e.message : "Gagal menjalankan inferensi.");
    } finally {
      setInferring(false);
    }
  };

  const filteredSamples = useMemo(() => {
    if (!manifest) return [];
    return manifest.sampel.filter((s) => {
      if (filter === "tb") return s.ground_truth === "tb";
      if (filter === "non_tb") return s.ground_truth === "non_tb";
      if (filter === "salah") return s.salah_klasifikasi;
      return true;
    });
  }, [manifest, filter]);

  const activeSample = useMemo(
    () => manifest?.sampel.find((s) => s.id === selectedId) ?? manifest?.sampel[0] ?? null,
    [manifest, selectedId],
  );

  // Simulator kapasitas TCM memakai kurva ROC lapangan CAD-agnostic (bukan TBX11K)
  const seSpLapangan = useMemo(
    () => interpolasiRoc(activeProfile.roc, ambangLapangan),
    [activeProfile.roc, ambangLapangan],
  );
  const rujukanHarianLapangan = useMemo(
    () => perkiraanRujukanHarian(seSpLapangan.se, seSpLapangan.sp, 150, 0.0086),
    [seSpLapangan],
  );

  // Skor aktif (mentah & terkalibrasi Platt)
  const isViewingUpload = Boolean(uploaded && uploaded.previewUrl);
  const rawScore = isViewingUpload
    ? uploaded?.skor ?? null
    : liveSampleRun && liveSampleRun.id === activeSample?.id
      ? liveSampleRun.skor
      : activeSample?.skor_onnx ?? null;

  const plattScore = useMemo(
    () => (rawScore != null ? kalibrasiPlatt(rawScore, plattParams.platt_a, plattParams.platt_b) : null),
    [rawScore, plattParams.platt_a, plattParams.platt_b],
  );

  const triZona = useMemo(() => {
    if (plattScore == null) return null;
    // Pita 3-zona menggunakan ambang terkalibrasi Platt dari profil aktif
    const tLow = activeProfile.trizone.t_low;
    const tHigh = Math.max(tLow + 0.08, activeProfile.trizone.t_high);
    return klasifikasiTriZona(plattScore, tLow, tHigh);
  }, [plattScore, activeProfile.trizone]);

  const kabKodeAktif = useMemo(() => {
    const found = data.jateng.find((k) => k.kab_kota === selectedKab || k.kode_bps === selectedKab);
    return found?.kode_bps ?? (selectedKab === "9700" ? "9700" : "3310");
  }, [data.jateng, selectedKab]);

  const handleKirimKeLacak = () => {
    const suffix = Math.floor(100 + Math.random() * 899);
    const kode = `SIM-BC-${suffix}`;
    const zonaFinal = !gerbangWho.cadDiizinkan
      ? "jalur_klinis_anak"
      : gerbangWho.wajibBacaDokter && triZona?.zona !== "langsung_tcm"
        ? "zona_abu_dokter"
        : triZona?.zona ?? "zona_abu_dokter";

    const aksiPrioritas =
      zonaFinal === "jalur_klinis_anak"
        ? "Jalur Klinis TB Anak (<15 th): lengkapi Sistem Skoring TB Anak & evaluasi kontak TPT."
        : zonaFinal === "langsung_tcm"
          ? `Rujuk TCM hari ini (Skor Platt ${(plattScore ?? 0).toFixed(2)}, profil ${activeProfile.nama.split(" (")[0]}).`
          : zonaFinal === "zona_abu_dokter"
            ? `Antrean tinjauan dokter/radiolog${riwayatTb ? " (wajib: riwayat TB lama/fibrosis)" : ""}.`
            : "Edukasi pantau gejala batuk >2 minggu.";

    appendBacaHandoff({
      peserta_id: `handoff-${Date.now()}`,
      kode,
      kab_kode: kabKodeAktif,
      skor_platt: Number((plattScore ?? 0).toFixed(3)),
      profil_cad: activeProfile.nama.split(" (")[0],
      zona: zonaFinal,
      usia,
      riwayat_tb: riwayatTb,
      gejala,
      aksi_prioritas: aksiPrioritas,
      dibuat: new Date().toISOString(),
    });
    setHandoffMsg(`Peserta ${kode} dikirim ke antrean Lacak (${selectedKab === "9700" ? "Papua Pegunungan 3T" : selectedKab}).`);
  };

  if (loadErr) {
    return (
      <div className="rounded-2xl border border-coral/30 bg-wine-soft p-4 text-xs text-wine-ink">{loadErr}</div>
    );
  }

  return (
    <div className="space-y-5">
      {/* L-4: Disclaimer Prototipe + Posisi CAD-Agnostic */}
      <div
        role="note"
        data-cad-disclaimer="true"
        className="flex flex-wrap items-center justify-between gap-2 rounded-[20px] border border-plum/30 bg-plum-soft px-4 py-3 text-xs text-plum-ink"
      >
        <div className="flex items-start gap-2 max-w-4xl">
          <AlertTriangle className="mt-0.5 size-4 shrink-0 text-plum-ink" aria-hidden="true" />
          <span>
            <strong>[PROTOTIPE, CAD-AGNOSTIC]</strong> TB Catch mengorkestrasi gerbang klinis WHO, cek kualitas OOD,
            triase 3-zona, dan kapasitas TCM di atas mesin CAD tervalidasi lokal (seperti{" "}
            <strong>TBScreen.AI UGM</strong> atau CAD4TB/qXR). Model demo ONNX di bawah dilatih pada TBX11K dan{" "}
            <strong>turun ke AUC 0,684 di 3 kohort eksternal</strong> — bukan alat diagnosis klinis.
          </span>
        </div>
        <LabelAsal
          label="PROTOTIPE"
          sumber="Validasi Eksternal Model 3 v2 (n=576)"
          seksi="Model 3 v2"
          klaimId="K-47"
          compact
        />
      </div>

      {/* Gerbang Klinis Pra-Triase WHO (Usia >=15, Riwayat TB Lama, Gejala) */}
      <Card className={gerbangWho.level === "blokir" ? "border-coral bg-wine-soft/75" : ""}>
        <CardHeader className="pb-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="flex items-center gap-2 font-display text-sm font-bold text-ink">
              <Stethoscope className="size-4 text-wine-ink" aria-hidden="true" />
              <span>1. Gerbang Klinis Pra-Triase WHO (Sebelum Membaca Skor CAD)</span>
            </CardTitle>
            <LabelAsal label="LITERATUR" sumber="WHO Consolidated Guidelines on TB Screening (2021)" compact />
          </div>
        </CardHeader>
        <CardContent className="space-y-3 text-xs">
          <div className="grid gap-3 md:grid-cols-3">
            {/* Usia */}
            <div className="rounded-2xl border border-line bg-card p-3 space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="input-usia-who" className="font-semibold text-ink">
                  Usia peserta (tahun)
                </label>
                <span className="font-mono font-bold text-wine-ink">{usia} th</span>
              </div>
              <div className="flex items-center gap-1.5">
                <input
                  id="input-usia-who"
                  type="number"
                  min={1}
                  max={99}
                  value={usia}
                  onChange={(e) => setUsia(Math.max(1, Math.min(99, Number(e.target.value) || 1)))}
                  className="w-20 rounded-xl border border-line-strong bg-panel/60 px-2.5 py-1 font-mono text-sm font-bold text-ink"
                />
                {[
                  { v: 9, lbl: "Anak 9 th" },
                  { v: 38, lbl: "Dewasa 38" },
                  { v: 67, lbl: "Lansia 67" },
                ].map((pr) => (
                  <button
                    key={pr.v}
                    type="button"
                    onClick={() => setUsia(pr.v)}
                    className={`rounded-full px-2 py-1 text-[10.5px] font-semibold cursor-pointer ${
                      usia === pr.v ? "bg-primary text-on-fill" : "bg-fill text-ink"
                    }`}
                  >
                    {pr.lbl}
                  </button>
                ))}
              </div>
            </div>

            {/* Riwayat TB sebelumnya */}
            <div className="rounded-2xl border border-line bg-card p-3 space-y-2">
              <span className="font-semibold text-ink">Riwayat pengobatan TB sebelumnya?</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setRiwayatTb(false)}
                  className={`flex-1 rounded-xl py-1.5 text-xs font-semibold cursor-pointer ${
                    !riwayatTb ? "bg-sage text-on-fill" : "bg-fill text-ink-strong"
                  }`}
                >
                  Tidak ada
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRiwayatTb(true);
                    setProfilId("subgrup_riwayat_tb");
                  }}
                  className={`flex-1 rounded-xl py-1.5 text-xs font-semibold cursor-pointer ${
                    riwayatTb ? "bg-ochre text-on-fill" : "bg-fill text-ink-strong"
                  }`}
                >
                  Ya (riwayat TB)
                </button>
              </div>
            </div>

            {/* Status gejala */}
            <div className="rounded-2xl border border-line bg-card p-3 space-y-2">
              <span className="font-semibold text-ink">Status gejala (batuk ≥2 mgg / demam)</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setGejala("tanpa_gejala")}
                  className={`flex-1 rounded-xl py-1.5 text-xs font-semibold cursor-pointer ${
                    gejala === "tanpa_gejala" ? "bg-primary text-on-fill" : "bg-fill text-ink-strong"
                  }`}
                >
                  Tanpa gejala
                </button>
                <button
                  type="button"
                  onClick={() => setGejala("bergejala")}
                  className={`flex-1 rounded-xl py-1.5 text-xs font-semibold cursor-pointer ${
                    gejala === "bergejala" ? "bg-primary text-on-fill" : "bg-fill text-ink-strong"
                  }`}
                >
                  Bergejala aktif
                </button>
              </div>
            </div>
          </div>

          <div
            role="status"
            className={`rounded-2xl border p-3 text-xs ${
              gerbangWho.level === "blokir"
                ? "border-coral bg-wine-soft text-wine-ink"
                : gerbangWho.level === "peringatan"
                  ? "border-ochre/45 bg-ochre-soft text-ochre-ink"
                  : "border-sage/30 bg-sage-soft text-sage-ink"
            }`}
          >
            <p className="font-bold">{gerbangWho.pesanUtama}</p>
            <ul className="mt-1 list-disc pl-4 space-y-0.5 text-[11px]">
              {gerbangWho.catatan.map((c, idx) => (
                <li key={idx}>{c}</li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Panel Utama 2 Kolom */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Kiri 7/12: Penampil CAD, Platt + 3-Zona, Handoff ke Lacak, & OOD Gate Browser */}
        <Card className="lg:col-span-7">
          <CardHeader className="border-b border-line pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="flex items-center gap-2 font-display text-base font-bold text-ink">
                  <ScanLine className="size-4 text-wine-ink" aria-hidden="true" />
                  <span>
                    {isViewingUpload
                      ? `Citra Unggahan Lokal: ${uploaded?.name}`
                      : activeSample
                        ? `Citra Contoh ${activeSample.kode} (${activeSample.ground_truth === "tb" ? "TB" : "Non-TB"})`
                        : "Penampil CAD"}
                  </span>
                </CardTitle>
                <CardDescription className="text-xs text-ink-soft">
                  {isViewingUpload
                    ? "Diperiksa Gerbang OOD & diproses lokal di browser tanpa dikirim ke server."
                    : activeSample?.catatan}
                </CardDescription>
              </div>
              {isViewingUpload ? (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    if (uploaded?.previewUrl && uploaded.previewUrl.startsWith("blob:")) {
                      URL.revokeObjectURL(uploaded.previewUrl);
                    }
                    setUploaded(null);
                  }}
                >
                  Kembali ke galeri
                </Button>
              ) : null}
            </div>
          </CardHeader>

          <CardContent className="space-y-4 pt-4">
            <div className="grid items-start gap-4 sm:grid-cols-12">
              {/* Viewport citra */}
              <div className="sm:col-span-7">
                <div className="relative mx-auto aspect-square w-full max-w-[360px] overflow-hidden rounded-2xl bg-[#141112] outline outline-1 -outline-offset-1 outline-black/10">
                  {isViewingUpload && uploaded?.previewUrl ? (
                    <img
                      src={uploaded.previewUrl}
                      alt={`Rontgen unggahan ${uploaded.name}`}
                      className="size-full object-contain"
                    />
                  ) : activeSample ? (
                    <>
                      <img
                        src={activeSample.orig}
                        alt={`Rontgen contoh ${activeSample.kode}`}
                        className="size-full object-contain"
                      />
                      <img
                        src={activeSample.cam}
                        alt="Overlay peta panas Grad-CAM"
                        style={{ opacity: camOpacity / 100 }}
                        className="pointer-events-none absolute inset-0 size-full object-contain transition-opacity duration-150"
                      />
                    </>
                  ) : null}
                </div>

                <div className="mt-2.5 space-y-2">
                  {!isViewingUpload && activeSample ? (
                    <>
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="inline-flex items-center gap-1 font-medium text-ink">
                          <Eye className="size-3.5 text-wine-ink" aria-hidden="true" />
                          Opasitas peta panas Grad-CAM
                        </span>
                        <span className="font-mono font-semibold text-wine-ink">{camOpacity}%</span>
                      </div>
                      <Slider
                        aria-label="Opasitas peta panas Grad-CAM"
                        min={0}
                        max={100}
                        step={5}
                        value={[camOpacity]}
                        onValueChange={([v]) => setCamOpacity(v)}
                      />
                      <p className="text-[10.5px] text-ink-soft">
                        Atribusi citra: <strong>{activeSample.atribusi}</strong>, Grad-CAM
                      </p>
                    </>
                  ) : uploaded?.ood ? (
                    <div
                      className={`rounded-xl border p-2.5 text-[11px] ${
                        uploaded.ood.lolos
                          ? "border-sage/30 bg-sage-soft text-sage-ink"
                          : "border-coral/40 bg-wine-soft text-wine-ink"
                      }`}
                    >
                      <div className="flex items-center justify-between font-semibold">
                        <span>
                          Gerbang OOD Browser: {uploaded.ood.lolos ? "LOLOS (Citra Layak CXR)" : "DITOLAK (Non-CXR / Buram)"}
                        </span>
                        <span className="font-mono">Penalti {uploaded.ood.penalti}</span>
                      </div>
                      {uploaded.ood.alasan.length > 0 ? (
                        <ul className="mt-1 list-disc pl-4 space-y-0.5">
                          {uploaded.ood.alasan.map((a, i) => (
                            <li key={i}>{a}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-0.5 font-mono text-[10px]">
                          Chroma {(uploaded.ood.metrik.chroma_mean * 100).toFixed(1)}%, Simetri r={uploaded.ood.metrik.bilateral_corr}, Entropi {uploaded.ood.metrik.entropy}
                        </p>
                      )}
                    </div>
                  ) : null}
                </div>
              </div>

              {/* Keputusan Triase 3-Zona + Kalibrasi Platt + Handoff ke Lacak */}
              <div className="space-y-3 sm:col-span-5">
                {!gerbangWho.cadDiizinkan ? (
                  <div className="rounded-2xl border-2 border-coral bg-wine-soft p-4 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-wine-ink">
                      <ShieldAlert className="size-4" aria-hidden="true" />
                      <span>CAD DIBLOKIR (Usia &lt; 15 Th)</span>
                    </div>
                    <p className="text-[11.5px] leading-relaxed text-plum-ink">
                      Skor CAD disembunyikan sesuai pedoman WHO 2021. Gunakan Sistem Skoring TB Anak, uji tuberkulin/IGRA,
                      dan evaluasi kontak serumah untuk TPT 3HP.
                    </p>
                  </div>
                ) : (
                  <div
                    data-angka="true"
                    className={`rounded-2xl border p-4 ${
                      triZona?.zona === "langsung_tcm"
                        ? "border-coral/38 bg-wine-soft"
                        : triZona?.zona === "zona_abu_dokter" || gerbangWho.wajibBacaDokter
                          ? "border-ochre/40 bg-ochre-soft"
                          : "border-sage/30 bg-sage-soft"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
                        Triase 3-Zona
                      </span>
                      <LabelAsal label="PROTOTIPE" sumber="Kalibrasi Platt TBX11K (Model 3 v2)" compact />
                    </div>

                    <div className="mt-1.5 font-display text-base font-extrabold leading-snug text-ink">
                      {inferring
                        ? "Menghitung..."
                        : plattScore == null
                          ? "Menunggu citra valid"
                          : gerbangWho.wajibBacaDokter && triZona?.zona !== "langsung_tcm"
                            ? "ZONA ABU-ABU, WAJIB BACA DOKTER"
                            : triZona?.judul}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-ink-strong">
                      {plattScore == null
                        ? "Unggah foto rontgen dada PA atau pilih citra dari galeri."
                        : gerbangWho.wajibBacaDokter
                          ? "Riwayat TB lama menimbulkan parut/fibrosis. Konfirmasi pembacaan klinis dokter sebelum keputusan TCM."
                          : triZona?.aksi}
                    </p>

                    {plattScore != null && rawScore != null ? (
                      <div className="mt-3 space-y-2 border-t border-ink/12 pt-2.5">
                        <div className="flex items-baseline justify-between text-xs">
                          <span className="text-ink-soft">Skor Terkalibrasi (Platt)</span>
                          <span className="font-mono text-lg font-bold tabular-nums text-ink">
                            {plattScore.toFixed(3)}
                          </span>
                        </div>
                        <div className="relative h-3 w-full overflow-hidden rounded-full bg-card ring-1 ring-ink/15">
                          <div
                            className="h-full rounded-full transition-all duration-200"
                            style={{
                              width: `${Math.min(100, Math.max(2, plattScore * 100))}%`,
                              backgroundColor:
                                triZona?.zona === "langsung_tcm"
                                  ? "var(--coral)"
                                  : triZona?.zona === "zona_abu_dokter"
                                    ? "var(--ochre)"
                                    : "var(--sage)",
                            }}
                          />
                        </div>
                        <div className="flex justify-between font-mono text-[10px] text-ink-soft">
                          <span>Skor mentah ONNX: {rawScore.toFixed(4)}</span>
                          <span>Batas 3-zona: {activeProfile.trizone.t_low} / {activeProfile.trizone.t_high}</span>
                        </div>
                      </div>
                    ) : null}
                  </div>
                )}

                {/* Handoff langsung ke Antrean Lacak */}
                <div className="rounded-2xl border border-sage/30 bg-card p-3 space-y-2">
                  <Button
                    type="button"
                    size="sm"
                    className="w-full"
                    disabled={gerbangWho.cadDiizinkan && plattScore == null}
                    onClick={handleKirimKeLacak}
                  >
                    <Send className="size-3.5" aria-hidden="true" />
                    <span>
                      {gerbangWho.cadDiizinkan
                        ? "Kirim ke Antrean Lacak"
                        : "Kirim ke Lacak (Jalur Klinis Anak)"}
                    </span>
                  </Button>
                  {handoffMsg ? (
                    <div className="rounded-xl bg-sage-soft p-2 text-[11px] text-sage-ink">
                      <p>{handoffMsg}</p>
                      <button
                        type="button"
                        onClick={onGoLacak}
                        className="mt-1 inline-flex items-center gap-1 font-bold underline cursor-pointer"
                      >
                        <span>Buka Antrean Lacak sekarang</span>
                        <ArrowRight className="size-3" />
                      </button>
                    </div>
                  ) : null}
                </div>

                {/* Metadata inferensi lokal */}
                {liveSampleRun && liveSampleRun.id === activeSample?.id ? (
                  <div className="rounded-2xl border border-sage/30 bg-sage-soft p-3 text-[11px] text-ink">
                    <div className="flex items-center gap-1.5 font-semibold text-sage-ink">
                      <CheckCircle2 className="size-3.5" />
                      <span>Dijalankan langsung di browser ({backend})</span>
                    </div>
                    <p className="mt-1 font-mono">
                      Waktu inferensi: <strong>{liveSampleRun.inferMs} ms</strong>, Selisih vs prakomputasi:{" "}
                      {Math.abs(liveSampleRun.skor - (activeSample?.skor_onnx ?? 0)).toFixed(4)}
                    </p>
                  </div>
                ) : isViewingUpload && uploaded?.inferMs != null ? (
                  <div className="rounded-2xl border border-sage/30 bg-sage-soft p-3 text-[11px] text-ink">
                    <div className="font-semibold text-sage-ink">Inferensi lokal ({backend})</div>
                    <div className="mt-0.5 font-mono">Waktu inferensi: {uploaded.inferMs} ms</div>
                  </div>
                ) : null}

                {!isViewingUpload && activeSample ? (
                  <div className="rounded-2xl border border-line bg-panel/60 p-3 text-[11px] space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-ink-soft">Label TBX11K:</span>
                      <strong className="text-ink">
                        {activeSample.ground_truth === "tb"
                          ? "TB aktif"
                          : activeSample.subkategori === "sakit_non_tb"
                            ? "Non-TB (kelainan paru lain)"
                            : "Non-TB (paru sehat)"}
                      </strong>
                    </div>
                    {activeSample.salah_klasifikasi ? (
                      <div className="rounded-xl bg-ochre-soft px-2.5 py-1 font-semibold text-ochre-ink ring-1 ring-ochre/30">
                        Contoh salah klasifikasi pada ambang TPP
                      </div>
                    ) : null}
                    {modelStatus === "ready" ? (
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={inferring}
                        onClick={() => handleRunLiveOnSelected(activeSample)}
                        className="mt-1 w-full"
                      >
                        <Play className="size-3.5" aria-hidden="true" />
                        <span>{inferring ? "Menjalankan..." : "Uji langsung di ONNX lokal"}</span>
                      </Button>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>

            {/* L-2: Inferensi ONNX Lokal + Gerbang Kualitas OOD */}
            <div className="rounded-2xl border border-line bg-panel/60 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-ink">
                  <Cpu className="size-4 text-wine-ink" aria-hidden="true" />
                  <span>Inferensi ONNX Lokal + Gerbang Kualitas OOD (AUROC {fmtDec(cadV2.ood_quality_gate.auroc_deteksi_non_cxr, 3)})</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-card px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-sage-ink ring-1 ring-sage/25">
                  <Lock className="size-3" aria-hidden="true" />
                  Tidak ada unggahan ke server
                </span>
              </div>

              {modelStatus === "unsupported" ? (
                <p className="text-xs text-wine-ink">
                  Peramban tidak mendukung WebAssembly; gunakan galeri 20 citra contoh di samping.
                </p>
              ) : modelStatus === "idle" ? (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-ink-soft max-w-md">
                    Muat model demo ONNX FP16 ({meta?.ukuran_mb ?? 21.3} MB) untuk menguji unggahan foto rontgen di
                    perangkat Anda, atau uji Gerbang OOD sekarang.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Button type="button" size="sm" variant="outline" onClick={handleTestSyntheticOod}>
                      <ShieldCheck className="size-3.5" aria-hidden="true" />
                      <span>Uji Gerbang OOD (Non-CXR)</span>
                    </Button>
                    <Button type="button" size="sm" onClick={handleLoadModel}>
                      <Download className="size-3.5" aria-hidden="true" />
                      <span>Muat model AI ({meta?.ukuran_mb ?? 21.3} MB)</span>
                    </Button>
                  </div>
                </div>
              ) : modelStatus === "loading" ? (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-ink">
                    <span>{dlProgress.cached ? "Memuat dari cache perangkat..." : "Mengunduh model FP16..."}</span>
                    <span className="font-mono">
                      {dlProgress.total > 0
                        ? `${Math.round((100 * dlProgress.loaded) / dlProgress.total)}% (${(dlProgress.loaded / 1e6).toFixed(1)} MB)`
                        : "Menyiapkan..."}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-fill">
                    <div
                      className="h-full bg-wine transition-all"
                      style={{
                        width: `${dlProgress.total > 0 ? Math.min(100, (100 * dlProgress.loaded) / dlProgress.total) : 25}%`,
                      }}
                    />
                  </div>
                </div>
              ) : modelStatus === "error" ? (
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-wine-ink">
                  <span>{workerError ?? "Gagal memuat model AI lokal."}</span>
                  <Button type="button" size="sm" variant="outline" onClick={handleLoadModel}>
                    Coba lagi
                  </Button>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-ink">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-sage-ink">
                      <CheckCircle2 className="size-4" />
                      Model siap ({backend})
                    </span>
                    <p className="mt-0.5 text-[11px] text-ink-soft">
                      Setiap unggahan melewati Gerbang Kualitas/OOD Canvas 2D sebelum inferensi ONNX.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button type="button" size="sm" variant="outline" onClick={handleTestSyntheticOod}>
                      Uji OOD Non-CXR
                    </Button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="sr-only"
                      id="cad-upload-input"
                      onChange={(e) => handleFileUpload(e.target.files?.[0] ?? null)}
                    />
                    <Button
                      type="button"
                      size="sm"
                      disabled={inferring}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Upload className="size-3.5" aria-hidden="true" />
                      <span>{inferring ? "Memproses..." : "Unggah citra rontgen"}</span>
                    </Button>
                  </div>
                </div>
              )}

              {uploaded?.error ? (
                <p role="alert" className="rounded-xl bg-wine-soft px-3 py-2 text-xs font-medium text-wine-ink">
                  {uploaded.error}
                </p>
              ) : null}
            </div>
          </CardContent>
        </Card>

        {/* Kanan 5/12: Simulator Kapasitas TCM CAD-Agnostic Lapangan + Galeri 20 Citra */}
        <div className="space-y-5 lg:col-span-5">
          {/* Simulator Kapasitas TCM Lapangan (AUC 0,90 / TBScreen.AI UGM / Lansia / Riwayat TB) */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="font-display text-sm font-bold text-ink">
                  2. Simulator Kapasitas TCM (Profil CAD-Agnostic Lapangan)
                </CardTitle>
                <LabelAsal label="SIMULASI" sumber="Model 3 v2, Kurva ROC lapangan" klaimId="K-49" compact />
              </div>
              <CardDescription className="text-xs text-ink-soft">
                Memakai kurva ROC lapangan nyata (bukan TBX11K AUC 0,998) agar perhitungan beban kartrid TCM jujur secara klinis.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3.5 text-xs">
              {/* Pemilih Profil CAD-Agnostic */}
              <div className="grid grid-cols-2 gap-1.5" role="radiogroup" aria-label="Pilih profil mesin CAD lapangan">
                {profiles.map((p) => {
                  const active = p.id === activeProfile.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setProfilId(p.id)}
                      className={`rounded-xl border p-2 text-left transition-colors cursor-pointer ${
                        active
                          ? "border-wine bg-wine-soft text-ink"
                          : "border-line bg-card text-ink-strong hover:bg-panel"
                      }`}
                    >
                      <div className="font-semibold text-[11px] leading-tight">{p.nama.split(" (")[0]}</div>
                      <div className="mt-0.5 font-mono text-[10px] text-ink-soft">
                        AUC {p.auc.toFixed(2)}, ~{Math.round(p.rujukan_tcm_per150_tpp)} TCM/150
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="slider-ambang" className="font-semibold text-ink">
                    Ambang rujuk TCM (profil aktif)
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-bold text-wine-ink">{ambangLapangan.toFixed(2)}</span>
                    <button
                      type="button"
                      onClick={() => setAmbangLapangan(activeProfile.ambang_tpp)}
                      className="inline-flex items-center gap-1 rounded-full bg-fill px-2 py-0.5 text-[10.5px] font-semibold text-ink hover:bg-wine-soft cursor-pointer"
                    >
                      <RotateCcw className="size-3" />
                      TPP
                    </button>
                  </div>
                </div>
                <Slider
                  id="slider-ambang"
                  aria-label="Ambang skor rujukan TCM lapangan"
                  min={0.1}
                  max={0.95}
                  step={0.01}
                  value={[ambangLapangan]}
                  onValueChange={([v]) => setAmbangLapangan(v)}
                />
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div data-angka="true" className="rounded-2xl border border-line bg-panel/60 p-2.5">
                  <div className="text-[10px] text-ink-soft">Se lapangan</div>
                  <div className="mt-0.5 font-mono text-base font-bold text-ink">
                    {(seSpLapangan.se * 100).toFixed(1)}%
                  </div>
                  <LabelAsal label="SIMULASI" sumber={activeProfile.sumber} compact />
                </div>
                <div data-angka="true" className="rounded-2xl border border-line bg-panel/60 p-2.5">
                  <div className="text-[10px] text-ink-soft">Sp lapangan</div>
                  <div className="mt-0.5 font-mono text-base font-bold text-ink">
                    {(seSpLapangan.sp * 100).toFixed(1)}%
                  </div>
                  <LabelAsal label="SIMULASI" sumber={activeProfile.sumber} compact />
                </div>
                <div data-angka="true" className="rounded-2xl border border-line bg-panel/60 p-2.5">
                  <div className="text-[10px] text-ink-soft">Hemat dokter (3Z)</div>
                  <div className="mt-0.5 font-mono text-base font-bold text-sage-ink">
                    {fmtDec(activeProfile.trizone.beban_dokter_dihemat_pct, 0)}%
                  </div>
                  <LabelAsal label="SIMULASI" sumber="Triase 3-zona Model 3 v2" compact />
                </div>
              </div>

              <div className="rounded-2xl border border-line p-3 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-ink">Kapasitas TCM harian (per 150 org)</span>
                  <select
                    aria-label="Kapasitas kartrid TCM hari ini"
                    value={kapasitasTcm}
                    onChange={(e) => setKapasitasTcm(Number(e.target.value))}
                    className="rounded-xl border border-line-strong bg-panel/60 px-2.5 py-1 font-mono text-base sm:text-[11px] font-semibold text-ink"
                  >
                    <option value={25}>25 tes/hari (1 mesin)</option>
                    <option value={50}>50 tes/hari (2 mesin)</option>
                    <option value={80}>80 tes/hari (hub RS)</option>
                  </select>
                </div>
                <p className="text-[11px] text-ink-strong">
                  Perkiraan beban TCM (2-zona):{" "}
                  <AngkaBerlabel
                    nilai={`±${rujukanHarianLapangan} tes/hari`}
                    label="SIMULASI"
                    sumber={`Prevalensi 0,86% × 150 org pada ${activeProfile.nama}`}
                    klaimId="K-49"
                  />{" "}
                  —{" "}
                  <strong className={rujukanHarianLapangan > kapasitasTcm ? "text-wine-ink" : "text-sage-ink"}>
                    {rujukanHarianLapangan > kapasitasTcm ? "Melebihi kapasitas harian (aktifkan 3-zona)" : "Dalam kapasitas harian"}
                  </strong>
                </p>
                <p className="text-[10.5px] text-ink-soft">
                  Mode 3-Zona profil ini: <strong>±{fmtDec(activeProfile.trizone.langsung_tcm_per150, 0)}</strong> langsung
                  TCM + <strong>±{fmtDec(activeProfile.trizone.zona_abu_dokter_per150, 0)}</strong> dibaca dokter.{" "}
                  {activeProfile.catatan_klinis}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* L-1: Galeri 20 citra contoh TBX11K */}
          <Card>
            <CardHeader className="pb-2.5">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="font-display text-sm font-bold text-ink">
                  Galeri 20 Citra Contoh TBX11K (Prakomputasi)
                </CardTitle>
                <span className="font-mono text-[10.5px] text-ink-soft">10 TB, 10 Non-TB</span>
              </div>
              <div className="flex flex-wrap gap-1 pt-1">
                {(
                  [
                    ["semua", "Semua (20)"],
                    ["tb", "TB (10)"],
                    ["non_tb", "Non-TB (10)"],
                    ["salah", "Salah klasifikasi (2)"],
                  ] as const
                ).map(([id, lbl]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setFilter(id)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                      filter === id ? "bg-primary text-on-fill" : "bg-fill text-ink-soft hover:text-ink"
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid max-h-[320px] grid-cols-2 gap-2 overflow-y-auto overscroll-contain pr-1 sm:grid-cols-3">
                {filteredSamples.map((s) => {
                  const sPlatt = kalibrasiPlatt(s.skor_onnx, plattParams.platt_a, plattParams.platt_b);
                  const rujuk = sPlatt >= activeProfile.trizone.t_high;
                  const active = !isViewingUpload && s.id === activeSample?.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(s.id);
                        setLiveSampleRun(null);
                        setHandoffMsg(null);
                        if (uploaded?.previewUrl && uploaded.previewUrl.startsWith("blob:")) {
                          URL.revokeObjectURL(uploaded.previewUrl);
                        }
                        setUploaded(null);
                      }}
                      className={`group flex flex-col overflow-hidden rounded-2xl border text-left transition-[transform,border-color,box-shadow] duration-150 active:scale-[0.98] cursor-pointer ${
                        active
                          ? "border-wine ring-2 ring-wine/30 bg-wine-soft"
                          : "border-line bg-card hover:border-wine/60"
                      }`}
                    >
                      <div className="relative aspect-square w-full bg-[#141112]">
                        <img src={s.orig} alt={s.kode} loading="lazy" className="size-full object-cover" />
                        <span
                          className={`absolute right-1.5 top-1.5 rounded-full px-1.5 py-0.5 font-mono text-[9.5px] font-bold ${
                            rujuk ? "bg-coral text-on-fill" : "bg-sage text-on-fill"
                          }`}
                        >
                          {sPlatt.toFixed(2)}
                        </span>
                        {s.salah_klasifikasi ? (
                          <span className="absolute bottom-1 left-1 rounded-md bg-ochre px-1.5 py-0.5 text-[9px] font-bold text-on-fill">
                            Salah
                          </span>
                        ) : null}
                      </div>
                      <div className="px-2 py-1.5">
                        <div className="flex items-center justify-between text-[10.5px]">
                          <span className="font-mono font-bold text-ink">{s.kode}</span>
                          <span className={s.ground_truth === "tb" ? "font-semibold text-wine-ink" : "text-ink-soft"}>
                            {s.ground_truth === "tb" ? "TB" : "Non-TB"}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
