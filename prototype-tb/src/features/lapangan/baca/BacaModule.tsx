import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Download,
  Eye,
  Lock,
  Play,
  RotateCcw,
  ScanLine,
  Upload,
} from "lucide-react";
import { AngkaBerlabel, LabelAsal } from "@/components/label-asal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { loadCadMeta, loadCadSamples } from "@/lib/data";
import { fmtDec } from "@/lib/label";
import { interpolasiRoc, perkiraanRujukanHarian } from "@/lib/roc";
import type { CadMeta, CadSampleItem, CadSampleManifest } from "@/types/temu";

type ModelStatus = "idle" | "loading" | "ready" | "error" | "unsupported";
type SampleFilter = "semua" | "tb" | "non_tb" | "salah";

interface UploadedResult {
  name: string;
  previewUrl: string;
  skor: number | null;
  inferMs: number | null;
  error?: string;
}

const MAX_BYTES = 10 * 1024 * 1024;
const MIN_SIDE = 256;
const ALLOWED_MIME = new Set(["image/png", "image/jpeg", "image/webp"]);

export function BacaModule() {
  const [meta, setMeta] = useState<CadMeta | null>(null);
  const [manifest, setManifest] = useState<CadSampleManifest | null>(null);
  const [loadErr, setLoadErr] = useState<string | null>(null);

  const [filter, setFilter] = useState<SampleFilter>("semua");
  const [selectedId, setSelectedId] = useState<string>("smp-01");
  const [camOpacity, setCamOpacity] = useState<number>(65);
  const [ambang, setAmbang] = useState<number>(0.9809);
  const [kapasitasTcm, setKapasitasTcm] = useState<number>(20);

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
        setAmbang(m.ambang_tpp);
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

  const inferImageElement = async (img: HTMLImageElement): Promise<{ skor?: number; inferMs?: number; error?: string }> => {
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return { error: "Canvas 2D tidak tersedia di peramban." };
    ctx.drawImage(img, 0, 0);
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);

    const w = ensureWorker();
    if (modelStatus === "idle") setModelStatus("loading");

    const reqId = `req-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`;
    return new Promise((resolve) => {
      pendingCbRef.current.set(reqId, resolve);
      const buf = imgData.data.buffer.slice(0);
      w.postMessage({ type: "infer", id: reqId, width: canvas.width, height: canvas.height, rgba: buf }, [buf]);
    });
  };

  const handleFileUpload = async (file: File | null) => {
    if (!file) return;
    setWorkerError(null);

    if (!ALLOWED_MIME.has(file.type) || file.size > MAX_BYTES) {
      setUploaded({
        name: file.name,
        previewUrl: "",
        skor: null,
        inferMs: null,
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
        error: `Ukuran citra ${img.naturalWidth}×${img.naturalHeight} px terlalu kecil. Gunakan PNG/JPEG/WebP ≤ 10 MB, sisi ≥ 256 px.`,
      });
      return;
    }

    setUploaded({ name: file.name, previewUrl: url, skor: null, inferMs: null });
    setInferring(true);
    const res = await inferImageElement(img);
    setInferring(false);
    if (res.error) {
      setUploaded({ name: file.name, previewUrl: url, skor: null, inferMs: null, error: res.error });
    } else {
      setUploaded({
        name: file.name,
        previewUrl: url,
        skor: res.skor ?? 0,
        inferMs: res.inferMs ?? 0,
      });
    }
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
      const res = await inferImageElement(img);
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

  const seSp = useMemo(() => (meta ? interpolasiRoc(meta.roc, ambang) : { se: 0.905, sp: 0.997 }), [meta, ambang]);
  const rujukanHarian = useMemo(() => perkiraanRujukanHarian(seSp.se, seSp.sp, 150, 0.0086), [seSp]);
  const rujukanGaleri = useMemo(
    () => manifest?.sampel.filter((s) => s.skor_onnx >= ambang).length ?? 0,
    [manifest, ambang],
  );

  const isViewingUpload = Boolean(uploaded && !uploaded.error);
  const activeScore = isViewingUpload
    ? uploaded?.skor
    : liveSampleRun && liveSampleRun.id === activeSample?.id
      ? liveSampleRun.skor
      : activeSample?.skor_onnx ?? null;
  const decisionRujuk = activeScore != null ? activeScore >= ambang : false;

  if (loadErr) {
    return (
      <div className="rounded-2xl border border-[#C94D54]/30 bg-[#FEF3F3] p-4 text-xs text-[#84363C]">{loadErr}</div>
    );
  }

  return (
    <div className="space-y-5">
      {/* L-4: Badge tetap disclaimer prototipe */}
      <div
        role="note"
        data-cad-disclaimer="true"
        className="flex flex-wrap items-center justify-between gap-2 rounded-[20px] border border-[#862B62]/30 bg-[#F8EAF3] px-4 py-3 text-xs text-[#52183B]"
      >
        <div className="flex items-center gap-2">
          <AlertTriangle className="size-4 shrink-0 text-[#862B62]" aria-hidden="true" />
          <span>
            <strong>[PROTOTIPE]</strong> Model dilatih pada dataset TBX11K. Ini prototipe, bukan alat diagnosis. AI
            hanya membantu memilih siapa yang dites <abbr title="Tes Cepat Molekuler (GeneXpert MTB/RIF)">TCM</abbr>.
          </span>
        </div>
        <LabelAsal
          label="PROTOTIPE"
          sumber="ResNet-18 ONNX FP16 · TBX11K (CC BY 4.0)"
          seksi="Seksi 12a & 20"
          klaimId="K-36"
          compact
        />
      </div>

      {/* Panel utama 2 kolom: kiri PenampilCAD + unggah, kanan Penggeser ambang + Galeri 20 citra */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Kiri 7/12: PenampilCAD & Unggah Lokal */}
        <Card className="lg:col-span-7">
          <CardHeader className="border-b border-[#EFE2DD] pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="flex items-center gap-2 font-display text-base font-bold text-[#3B1B22]">
                  <ScanLine className="size-4 text-[#964848]" aria-hidden="true" />
                  <span>
                    {isViewingUpload
                      ? `Citra Unggahan Lokal: ${uploaded?.name}`
                      : activeSample
                        ? `Citra Contoh ${activeSample.kode} (${activeSample.ground_truth === "tb" ? "TB" : "Non-TB"})`
                        : "Penampil CAD"}
                  </span>
                </CardTitle>
                <CardDescription className="text-xs text-[#6B484E]">
                  {isViewingUpload
                    ? "Citra Anda diproses di perangkat ini dan tidak dikirim ke server."
                    : activeSample?.catatan}
                </CardDescription>
              </div>
              {isViewingUpload ? (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    if (uploaded?.previewUrl) URL.revokeObjectURL(uploaded.previewUrl);
                    setUploaded(null);
                  }}
                >
                  Kembali ke galeri
                </Button>
              ) : null}
            </div>
          </CardHeader>

          <CardContent className="space-y-4 pt-4">
            {/* Viewport citra + overlay Grad-CAM (latar gelap netral radiologi) */}
            <div className="grid items-start gap-4 sm:grid-cols-12">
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
                        alt="Overlay peta panas Grad-CAM lapisan layer4"
                        style={{ opacity: camOpacity / 100 }}
                        className="pointer-events-none absolute inset-0 size-full object-contain transition-opacity duration-150"
                      />
                    </>
                  ) : null}
                </div>

                {/* Atribusi wajib + kontrol opasitas peta panas */}
                <div className="mt-2.5 space-y-2">
                  {!isViewingUpload && activeSample ? (
                    <>
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="inline-flex items-center gap-1 font-medium text-[#3B1B22]">
                          <Eye className="size-3.5 text-[#964848]" aria-hidden="true" />
                          Opasitas peta panas Grad-CAM
                        </span>
                        <span className="font-mono font-semibold text-[#84363C]">{camOpacity}%</span>
                      </div>
                      <Slider
                        aria-label="Opasitas peta panas Grad-CAM"
                        min={0}
                        max={100}
                        step={5}
                        value={[camOpacity]}
                        onValueChange={([v]) => setCamOpacity(v)}
                      />
                      <p className="text-[10.5px] text-[#6B484E]">
                        Atribusi citra: <strong>{activeSample.atribusi}</strong> · Grad-CAM <code className="font-mono">layer4</code>
                      </p>
                    </>
                  ) : (
                    <p className="text-[10.5px] text-[#6B484E]">
                      Peta panas Grad-CAM hanya diprakomputasi untuk galeri contoh di demo ini.
                    </p>
                  )}
                </div>
              </div>

              {/* Meter skor & keputusan triase */}
              <div className="space-y-3 sm:col-span-5">
                <div
                  data-angka="true"
                  className={`rounded-2xl border p-4 ${
                    decisionRujuk
                      ? "border-[#C94D54]/38 bg-[#FEF3F3]"
                      : "border-[#286B5A]/30 bg-[#EBF5F1]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6B484E]">
                      Keputusan Triase
                    </span>
                    <LabelAsal label="PROTOTIPE" sumber="Skor sigmoid ResNet-18 ONNX" compact />
                  </div>
                  <div className="mt-1.5 font-display text-xl font-extrabold text-[#3B1B22]">
                    {inferring
                      ? "Menghitung..."
                      : activeScore == null
                        ? "—"
                        : decisionRujuk
                          ? "RUJUK TES TCM"
                          : "TIDAK RUJUK TCM"}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#6B484E]">
                    {decisionRujuk
                      ? `Skor ≥ ambang (${fmtDec(ambang, 3)}). Prioritaskan pengambilan dahak TCM hari ini.`
                      : `Skor < ambang (${fmtDec(ambang, 3)}). Tetap konfirmasi gejala klinis.`}
                  </p>

                  {/* Skor bar */}
                  <div className="mt-3">
                    <div className="flex items-baseline justify-between text-xs">
                      <span className="text-[#6B484E]">Skor CAD</span>
                      <span className="font-mono text-lg font-bold tabular-nums text-[#3B1B22]">
                        {activeScore != null ? activeScore.toFixed(4) : "—"}
                      </span>
                    </div>
                    <div className="relative mt-1.5 h-3 w-full overflow-hidden rounded-full bg-[#FFFDFC] ring-1 ring-[#5A3137]/15">
                      <div
                        className="h-full rounded-full transition-all duration-200"
                        style={{
                          width: `${Math.min(100, Math.max(2, (activeScore ?? 0) * 100))}%`,
                          backgroundColor: decisionRujuk ? "#C94D54" : "#286B5A",
                        }}
                      />
                      <div
                        title={`Ambang ${ambang.toFixed(3)}`}
                        className="absolute inset-y-0 w-0.5 bg-[#3B1B22]"
                        style={{ left: `${Math.min(99, Math.max(1, ambang * 100))}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Metadata inferensi & verifikasi langsung */}
                {liveSampleRun && liveSampleRun.id === activeSample?.id ? (
                  <div className="rounded-2xl border border-[#286B5A]/30 bg-[#EBF5F1] p-3 text-[11px] text-[#3B1B22]">
                    <div className="flex items-center gap-1.5 font-semibold text-[#1D5245]">
                      <CheckCircle2 className="size-3.5" />
                      <span>Dijalankan langsung di browser ({backend})</span>
                    </div>
                    <p className="mt-1 font-mono">
                      Waktu inferensi: <strong>{liveSampleRun.inferMs} ms</strong> · Selisih vs prakomputasi:{" "}
                      {Math.abs(liveSampleRun.skor - (activeSample?.skor_onnx ?? 0)).toFixed(4)}
                    </p>
                  </div>
                ) : isViewingUpload && uploaded?.inferMs != null ? (
                  <div className="rounded-2xl border border-[#286B5A]/30 bg-[#EBF5F1] p-3 text-[11px] text-[#3B1B22]">
                    <div className="font-semibold text-[#1D5245]">Inferensi lokal ({backend})</div>
                    <div className="mt-0.5 font-mono">Waktu: {uploaded.inferMs} ms</div>
                  </div>
                ) : null}

                {!isViewingUpload && activeSample ? (
                  <div className="rounded-2xl border border-[#EFE2DD] bg-[#F4E9E5]/60 p-3 text-[11px] space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-[#6B484E]">Label TBX11K:</span>
                      <strong className="text-[#3B1B22]">
                        {activeSample.ground_truth === "tb"
                          ? "TB aktif"
                          : activeSample.subkategori === "sakit_non_tb"
                            ? "Non-TB (kelainan paru lain)"
                            : "Non-TB (paru sehat)"}
                      </strong>
                    </div>
                    {activeSample.salah_klasifikasi ? (
                      <div className="rounded-xl bg-[#FBF2E3] px-2.5 py-1 font-semibold text-[#7A4610] ring-1 ring-[#C97F2E]/30">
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

            {/* L-2: Status model ONNX + zona unggah citra sendiri */}
            <div className="rounded-2xl border border-[#E3D0CA] bg-[#F4E9E5]/60 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#3B1B22]">
                  <Cpu className="size-4 text-[#964848]" aria-hidden="true" />
                  <span>Inferensi ONNX Lokal di Browser (Web Worker · WASM SIMD)</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFDFC] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#1D5245] ring-1 ring-[#286B5A]/25">
                  <Lock className="size-3" aria-hidden="true" />
                  Tidak ada unggahan ke server
                </span>
              </div>

              {modelStatus === "unsupported" ? (
                <p className="text-xs text-[#84363C]">
                  Peramban tidak mendukung AI lokal (WebAssembly); gunakan galeri 20 citra contoh di samping.
                </p>
              ) : modelStatus === "idle" ? (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-[#6B484E]">
                    Galeri contoh sudah siap dipakai. Muat bobot ResNet-18 FP16 ({meta?.ukuran_mb ?? 21.3} MB) untuk
                    mengunggah citra rontgen Anda sendiri secara lokal.
                  </p>
                  <Button type="button" size="sm" onClick={handleLoadModel}>
                    <Download className="size-3.5" aria-hidden="true" />
                    <span>Muat model AI ({meta?.ukuran_mb ?? 21.3} MB)</span>
                  </Button>
                </div>
              ) : modelStatus === "loading" ? (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-[#3B1B22]">
                    <span>{dlProgress.cached ? "Memuat dari cache perangkat..." : "Mengunduh model FP16..."}</span>
                    <span className="font-mono">
                      {dlProgress.total > 0
                        ? `${Math.round((100 * dlProgress.loaded) / dlProgress.total)}% (${(dlProgress.loaded / 1e6).toFixed(1)} MB)`
                        : "Menyiapkan..."}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#E3D0CA]">
                    <div
                      className="h-full bg-[#964848] transition-all"
                      style={{
                        width: `${dlProgress.total > 0 ? Math.min(100, (100 * dlProgress.loaded) / dlProgress.total) : 25}%`,
                      }}
                    />
                  </div>
                  <p className="text-[11px] text-[#6B484E]">
                    Model disimpan di perangkat untuk kunjungan berikutnya.
                  </p>
                </div>
              ) : modelStatus === "error" ? (
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#84363C]">
                  <span>{workerError ?? "Gagal memuat model AI lokal."}</span>
                  <Button type="button" size="sm" variant="outline" onClick={handleLoadModel}>
                    Coba lagi
                  </Button>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-[#3B1B22]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#1D5245]">
                      <CheckCircle2 className="size-4" />
                      Model siap ({backend})
                    </span>
                    <p className="mt-0.5 text-[11px] text-[#6B484E]">
                      Citra Anda diproses di perangkat ini dan tidak dikirim ke server (PNG/JPEG/WebP ≤ 10 MB, ≥ 256 px).
                    </p>
                  </div>
                  <div>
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
                <p role="alert" className="rounded-xl bg-[#FEF3F3] px-3 py-2 text-xs font-medium text-[#84363C]">
                  {uploaded.error}
                </p>
              ) : null}
            </div>
          </CardContent>
        </Card>

        {/* Kanan 5/12: L-3 Penggeser Ambang + Kapasitas TCM & L-1 Galeri 20 Citra */}
        <div className="space-y-5 lg:col-span-5">
          {/* L-3: Penggeser ambang & kapasitas TCM */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="font-display text-sm font-bold text-[#3B1B22]">
                  Ambang Triase &amp; Kapasitas TCM Hari Ini
                </CardTitle>
                <LabelAsal label="PROTOTIPE" sumber="Kurva ROC ONNX (n=1.800 val)" compact />
              </div>
              <CardDescription className="text-xs text-[#6B484E]">
                Sesuaikan ambang skor dengan ketersediaan kartrid TCM puskesmas.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="slider-ambang" className="font-semibold text-[#3B1B22]">
                    Ambang rujuk TCM
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-bold text-[#84363C]">{ambang.toFixed(3)}</span>
                    {meta ? (
                      <button
                        type="button"
                        onClick={() => setAmbang(meta.ambang_tpp)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#EFE2DD] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#3B1B22] hover:bg-[#FDE3E4] cursor-pointer"
                        title="Kembalikan ke ambang TPP WHO (Se >= 90%)"
                      >
                        <RotateCcw className="size-3" />
                        TPP
                      </button>
                    ) : null}
                  </div>
                </div>
                <Slider
                  id="slider-ambang"
                  aria-label="Ambang skor rujukan TCM"
                  min={0.05}
                  max={0.995}
                  step={0.005}
                  value={[ambang]}
                  onValueChange={([v]) => setAmbang(v)}
                />
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-2xl border border-[#EFE2DD] bg-[#F4E9E5]/60 p-2.5">
                  <div className="text-[10.5px] text-[#6B484E]">Perkiraan Se</div>
                  <div className="mt-0.5 font-mono text-base font-bold text-[#3B1B22]">
                    {(seSp.se * 100).toFixed(1)}%
                  </div>
                </div>
                <div className="rounded-2xl border border-[#EFE2DD] bg-[#F4E9E5]/60 p-2.5">
                  <div className="text-[10.5px] text-[#6B484E]">Perkiraan Sp</div>
                  <div className="mt-0.5 font-mono text-base font-bold text-[#3B1B22]">
                    {(seSp.sp * 100).toFixed(1)}%
                  </div>
                </div>
                <div className="rounded-2xl border border-[#EFE2DD] bg-[#F4E9E5]/60 p-2.5">
                  <div className="text-[10.5px] text-[#6B484E]">Rujuk galeri</div>
                  <div className="mt-0.5 font-mono text-base font-bold text-[#3B1B22]">
                    {rujukanGaleri}/20
                  </div>
                </div>
              </div>

              {/* Indikator kapasitas TCM hari ini */}
              <div className="rounded-2xl border border-[#EFE2DD] p-3 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#3B1B22]">Kapasitas TCM hari ini (per 150 disaring)</span>
                  <select
                    aria-label="Kapasitas kartrid TCM hari ini"
                    value={kapasitasTcm}
                    onChange={(e) => setKapasitasTcm(Number(e.target.value))}
                    className="rounded-xl border border-[#967270] bg-[#F4E9E5]/60 px-2.5 py-1 font-mono text-base sm:text-[11px] font-semibold text-[#3B1B22]"
                  >
                    <option value={10}>10 tes/hari</option>
                    <option value={20}>20 tes/hari</option>
                    <option value={35}>35 tes/hari</option>
                  </select>
                </div>
                <p className="text-[11px] text-[#6B484E]">
                  Perkiraan beban rujukan:{" "}
                  <AngkaBerlabel
                    nilai={`±${rujukanHarian} tes/hari`}
                    label="SIMULASI"
                    sumber="Prevalensi 0,86% × 150 orang disaring + Se/Sp ROC"
                  />{" "}
                  —{" "}
                  <strong className={rujukanHarian > kapasitasTcm ? "text-[#84363C]" : "text-[#1D5245]"}>
                    {rujukanHarian > kapasitasTcm ? "Melebihi kapasitas kartrid" : "Dalam kapasitas harian"}
                  </strong>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* L-1: Galeri 20 citra contoh TBX11K */}
          <Card>
            <CardHeader className="pb-2.5">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="font-display text-sm font-bold text-[#3B1B22]">
                  Galeri 20 Citra Contoh TBX11K (Prakomputasi)
                </CardTitle>
                <span className="font-mono text-[10.5px] text-[#6B484E]">10 TB · 10 Non-TB</span>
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
                      filter === id
                        ? "bg-[#5A3137] text-white"
                        : "bg-[#EFE2DD] text-[#6B484E] hover:text-[#3B1B22]"
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid max-h-[360px] grid-cols-2 gap-2 overflow-y-auto overscroll-contain pr-1 sm:grid-cols-3">
                {filteredSamples.map((s) => {
                  const rujuk = s.skor_onnx >= ambang;
                  const active = !isViewingUpload && s.id === activeSample?.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(s.id);
                        setLiveSampleRun(null);
                        if (uploaded?.previewUrl) URL.revokeObjectURL(uploaded.previewUrl);
                        setUploaded(null);
                      }}
                      className={`group flex flex-col overflow-hidden rounded-2xl border text-left transition-[transform,border-color,box-shadow] duration-150 active:scale-[0.98] cursor-pointer ${
                        active
                          ? "border-[#964848] ring-2 ring-[#964848]/30 bg-[#FEF3F3]"
                          : "border-[#E3D0CA] bg-[#FFFDFC] hover:border-[#964848]/60"
                      }`}
                    >
                      <div className="relative aspect-square w-full bg-[#141112]">
                        <img src={s.orig} alt={s.kode} loading="lazy" className="size-full object-cover" />
                        <span
                          className={`absolute right-1.5 top-1.5 rounded-full px-1.5 py-0.5 font-mono text-[9.5px] font-bold ${
                            rujuk ? "bg-[#C94D54] text-white" : "bg-[#286B5A] text-white"
                          }`}
                        >
                          {s.skor_onnx.toFixed(2)}
                        </span>
                        {s.salah_klasifikasi ? (
                          <span className="absolute bottom-1 left-1 rounded-md bg-[#C97F2E] px-1.5 py-0.5 text-[9px] font-bold text-white">
                            Salah
                          </span>
                        ) : null}
                      </div>
                      <div className="px-2 py-1.5">
                        <div className="flex items-center justify-between text-[10.5px]">
                          <span className="font-mono font-bold text-[#3B1B22]">{s.kode}</span>
                          <span className={s.ground_truth === "tb" ? "font-semibold text-[#84363C]" : "text-[#6B484E]"}>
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
