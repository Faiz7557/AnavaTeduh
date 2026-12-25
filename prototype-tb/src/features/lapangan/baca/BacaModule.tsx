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
import {
  cekOodQualityGate,
  kalibrasiPlatt,
  triase,
  type HasilOodGate,
} from "@/lib/roc";
import { ID_DARTO, loadBaca, saveBaca } from "@/lib/sesi";
import { cn } from "@/lib/utils";
import type {
  CadMeta,
  CadSampleItem,
  CadSampleManifest,
  TemuTB,
} from "@/types/temu";

interface BacaModuleProps {
  data: TemuTB;
  tur?: boolean;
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

export function BacaModule({ data, tur = false, onGoLacak }: BacaModuleProps) {
  const cadV2 = data.modeling_v2.cad_eksternal_ood;
  const plattParams = cadV2.kalibrasi_onnx_tbx11k;
  // Batas zona milik model demo ini sendiri, dari kohort internal TBX11K
  const batas = { rendah: cadV2.validasi_multi_pusat[0].trizone_t_low, tinggi: cadV2.validasi_multi_pusat[0].trizone_t_high };

  const [meta, setMeta] = useState<CadMeta | null>(null);
  const [manifest, setManifest] = useState<CadSampleManifest | null>(null);
  const [loadErr, setLoadErr] = useState<string | null>(null);

  const [usia, setUsia] = useState<number>(38);
  const [riwayatTb, setRiwayatTb] = useState<boolean>(false);
  const [bergejala, setBergejala] = useState(tur); // Pak Darto batuk tiga minggu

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
    return () => {
      workerRef.current?.terminate();
      workerRef.current = null;
      if (uploaded?.previewUrl) URL.revokeObjectURL(uploaded.previewUrl);
    };
  }, [uploaded?.previewUrl]);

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
        error: "Ditolak: gambar ini tidak menyerupai foto rontgen dada yang layak dibaca.",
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
      error: "Ditolak: gambar berwarna ini bukan foto rontgen, jadi tidak dibaca AI.",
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

  const hasil = triase({ usia, riwayatTb, bergejala }, plattScore, batas);

  const kirimKeLacak = () => {
    if (!hasil) return;
    const id = tur ? ID_DARTO : `baca-${Date.now()}`;
    const nama = tur ? "Pak Darto (contoh tur)" : `Peserta ${String(Date.now()).slice(-4)}`;
    saveBaca([{ id, nama, usia, saran: hasil.saran }, ...loadBaca().filter((x) => x.id !== id)].slice(0, 20));
    setHandoffMsg(`${nama} dikirim ke Lacak.`);
  };

  if (loadErr) {
    return (
      <div className="rounded-2xl border border-coral/30 bg-wine-soft p-4 text-xs text-wine-ink">{loadErr}</div>
    );
  }

  return (
    <div className="space-y-5">
      <div role="note" data-cad-disclaimer="true" className="flex flex-wrap items-center justify-between gap-2 rounded-[20px] border border-plum/30 bg-plum-soft px-4 py-3 text-sm text-plum-ink">
        <p className="flex max-w-4xl items-start gap-2">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>
            <strong>PROTOTIPE.</strong> AI ini dilatih pada data TBX11K, lalu turun ke AUC 0,684 saat diuji di tiga negara lain. Jangan dipakai untuk pasien. Di lapangan, tempatnya diisi AI yang sudah divalidasi di Indonesia.
          </span>
        </p>
        <LabelAsal label="PROTOTIPE" sumber="Validasi Eksternal Model 3 v2 (n=576)" seksi="Model 3 v2" klaimId="K-47" compact />
      </div>

      <section aria-labelledby="orang-heading" className="rounded-[20px] border border-line bg-card p-4 sm:p-5">
        <h2 id="orang-heading" className="text-lg font-semibold text-ink">Siapa yang diperiksa?</h2>
        <div className="mt-3 grid gap-5 md:grid-cols-3">
          <div>
            <label htmlFor="input-usia" className="text-sm font-semibold text-ink">Usia (tahun)</label>
            <input id="input-usia" type="number" min={1} max={99} value={usia} onChange={(e) => setUsia(Math.max(1, Math.min(99, Number(e.target.value) || 1)))} className="mt-1.5 block min-h-11 w-28 rounded-xl border border-line-strong bg-panel/60 px-3 text-base font-semibold tabular-nums text-ink" />
          </div>
          {(
            [
              ["Batuk 2 minggu atau lebih, atau demam?", bergejala, setBergejala],
              ["Pernah berobat TB?", riwayatTb, setRiwayatTb],
            ] as const
          ).map(([tanya, nilai, atur]) => (
            <div key={tanya} role="group" aria-label={tanya}>
              <p className="text-sm font-semibold text-ink">{tanya}</p>
              <div className="mt-1.5 flex gap-2">
                {[true, false].map((v) => (
                  <button key={String(v)} type="button" aria-pressed={nilai === v} onClick={() => atur(v)} className={cn("min-h-11 min-w-20 cursor-pointer rounded-xl px-4 text-sm font-semibold", nilai === v ? "bg-primary text-on-fill" : "bg-fill text-ink")}>
                    {v ? "Ya" : "Tidak"}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Panel Utama 2 Kolom */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Penampil foto dan keputusan */}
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
                    ? "Dibaca di perangkat ini, tidak dikirim ke server."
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
                        alt="Peta panas bagian yang dilihat AI"
                        style={{ opacity: camOpacity / 100 }}
                        className="pointer-events-none absolute inset-0 size-full object-contain transition-opacity duration-150"
                      />
                    </>
                  ) : null}
                </div>

                <div className="mt-2.5 space-y-2">
                  {!isViewingUpload && activeSample ? (
                    <>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-1 font-medium text-ink">
                          <Eye className="size-3.5 text-wine-ink" aria-hidden="true" />
                          Kejelasan peta panas AI
                        </span>
                        <span className="font-mono font-semibold text-wine-ink">{camOpacity}%</span>
                      </div>
                      <Slider
                        aria-label="Kejelasan peta panas AI"
                        min={0}
                        max={100}
                        step={5}
                        value={[camOpacity]}
                        onValueChange={([v]) => setCamOpacity(v)}
                      />
                      <p className="text-xs text-ink-soft">
                        Atribusi citra: <strong>{activeSample.atribusi}</strong>
                      </p>
                    </>
                  ) : uploaded?.ood ? (
                    <div
                      className={`rounded-xl border p-2.5 text-xs ${
                        uploaded.ood.lolos
                          ? "border-sage/30 bg-sage-soft text-sage-ink"
                          : "border-coral/40 bg-wine-soft text-wine-ink"
                      }`}
                    >
                      <div className="flex items-center justify-between font-semibold">
                        <span>
                          Cek mutu dasar: {uploaded.ood.lolos ? "lolos" : "ditolak"}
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
                        <p className="mt-0.5 font-mono text-xs">
                          Chroma {(uploaded.ood.metrik.chroma_mean * 100).toFixed(1)}%, Simetri r={uploaded.ood.metrik.bilateral_corr}, Entropi {uploaded.ood.metrik.entropy}
                        </p>
                      )}
                    </div>
                  ) : null}
                </div>
              </div>

              <div className="space-y-3 sm:col-span-5">
                <div
                  data-angka="true"
                  data-zona={hasil?.zona}
                  className={cn("rounded-2xl border p-4", hasil?.zona === "tes" ? "border-coral/38 bg-wine-soft" : hasil?.zona === "rendah" ? "border-sage/30 bg-sage-soft" : "border-ochre/40 bg-ochre-soft")}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-semibold text-ink">Langkah berikutnya</h2>
                    <LabelAsal label="PROTOTIPE" sumber="Aturan tim: usia, gejala, lalu skor AI. Batas skor dari kohort internal TBX11K." compact />
                  </div>
                  <p className="mt-2 font-display text-xl font-extrabold leading-snug text-ink">{hasil?.judul ?? (inferring ? "Menghitung..." : "Menunggu foto yang layak")}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-strong">{hasil?.saran ?? "Pilih contoh foto, atau unggah foto rontgen dada."}</p>
                  {usia >= 15 && plattScore != null ? (
                    <div className="mt-3 border-t border-ink/12 pt-3">
                      <div className="flex items-baseline justify-between text-sm">
                        <span className="text-ink-soft">Skor AI (0 sampai 1)</span>
                        <span className="font-mono text-lg font-bold tabular-nums text-ink">{plattScore.toFixed(2)}</span>
                      </div>
                      <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-card ring-1 ring-ink/15">
                        <div className="h-full rounded-full bg-ink-strong" style={{ width: `${Math.max(2, plattScore * 100)}%` }} />
                      </div>
                    </div>
                  ) : null}
                </div>

                {hasil && hasil.zona !== "rendah" ? (
                  <Button type="button" size="lg" className="w-full" onClick={kirimKeLacak}>
                    <Send className="size-4" aria-hidden="true" />
                    <span>Kirim ke Lacak</span>
                  </Button>
                ) : null}
                {handoffMsg ? (
                  <div role="status" className="rounded-xl bg-sage-soft p-3 text-sm text-sage-ink">
                    <p>{handoffMsg}</p>
                    <button type="button" onClick={onGoLacak} className="mt-1 inline-flex min-h-8 cursor-pointer items-center gap-1 font-bold underline">
                      <span>Buka Lacak</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ) : null}

                {/* Metadata inferensi lokal */}
                {liveSampleRun && liveSampleRun.id === activeSample?.id ? (
                  <div className="rounded-2xl border border-sage/30 bg-sage-soft p-3 text-xs text-ink">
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
                  <div className="rounded-2xl border border-sage/30 bg-sage-soft p-3 text-xs text-ink">
                    <div className="font-semibold text-sage-ink">Inferensi lokal ({backend})</div>
                    <div className="mt-0.5 font-mono">Waktu inferensi: {uploaded.inferMs} ms</div>
                  </div>
                ) : null}

                {!isViewingUpload && activeSample ? (
                  <div className="rounded-2xl border border-line bg-panel/60 p-3 text-xs space-y-1.5">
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
                        AI salah menilai foto ini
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
                        <span>{inferring ? "Menjalankan..." : "Jalankan AI di perangkat ini"}</span>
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
                  <span>Coba dengan foto sendiri</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-card px-2.5 py-0.5 font-mono text-xs font-semibold text-sage-ink ring-1 ring-sage/25">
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
                    Muat model AI demo ({meta?.ukuran_mb ?? 21.3} MB) untuk membaca foto rontgen langsung di
                    perangkat Anda. Cek mutu dasar tidak mengenali foto yang terbalik.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Button type="button" size="sm" variant="outline" onClick={handleTestSyntheticOod}>
                      <ShieldCheck className="size-3.5" aria-hidden="true" />
                      <span>Uji dengan gambar bukan rontgen</span>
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
                    <span>{dlProgress.cached ? "Memuat dari cache perangkat..." : "Mengunduh model AI..."}</span>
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
                    <p className="mt-0.5 text-xs text-ink-soft">
                      Tiap unggahan melewati cek mutu dasar sebelum dibaca AI.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button type="button" size="sm" variant="outline" onClick={handleTestSyntheticOod}>
                      Uji gambar bukan rontgen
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

        {/* Galeri 20 citra contoh */}
        <div className="space-y-5 lg:col-span-5">
          {/* L-1: Galeri 20 citra contoh TBX11K */}
          <Card>
            <CardHeader className="pb-2.5">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="font-display text-sm font-bold text-ink">
                  Pilih contoh foto
                </CardTitle>
                <span className="font-mono text-xs text-ink-soft">10 TB, 10 Non-TB</span>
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
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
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
                  const rujuk = sPlatt >= batas.tinggi;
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
                          className={`absolute right-1.5 top-1.5 rounded-full px-1.5 py-0.5 font-mono text-xs font-bold ${
                            rujuk ? "bg-coral text-on-fill" : "bg-sage text-on-fill"
                          }`}
                        >
                          {sPlatt.toFixed(2)}
                        </span>
                        {s.salah_klasifikasi ? (
                          <span className="absolute bottom-1 left-1 rounded-md bg-ochre px-1.5 py-0.5 text-xs font-bold text-on-fill">
                            Salah
                          </span>
                        ) : null}
                      </div>
                      <div className="px-2 py-1.5">
                        <div className="flex items-center justify-between text-xs">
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
