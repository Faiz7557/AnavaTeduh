# 03 · Pola Juara dari Repository-Lomba

> Sumber: https://github.com/patrick12354/Repository-Lomba, sudah di-clone ke `../ref-lomba/` (±2 GB).
> Semua path di file ini relatif terhadap `ref-lomba/`.
> Tujuan file ini: mengambil **pola kerja dan pola dokumen** yang terbukti menang, **bukan ide produknya**. Ide-ide produk di repo ini masuk zona terlarang (`04_zona_terlarang.md`).

---

## 0. Peta cepat

| Lomba | Hasil | Format | Produk | Paling relevan untuk Hackvidia |
|---|---|---|---|---|
| COMPFEST 18 AIC (UI) | 🥇 dari 600 | MVP jalan + proof of work + video promosi + proposal ≤20 hlm → final hackathon + pitch | **Deciqo** (prelim: *Ulasin*): ulasan pelanggan → masalah prioritas + draf listing yang ditahan sampai fakta dikonfirmasi | ⭐⭐⭐ Kerangka proposal, cerita iterasi, pitch, revisi "simpel menang" |
| IFest 2026 Hackathon (Unpad) | 🥈 dari 90 | Proposal → hack day 24 jam → pitch + video demo | **Nyambung**: AAC offline untuk anak autis nonverbal + misi orang tua + dasbor terapis | ⭐⭐⭐ Format paling mirip Hackvidia. Naskah pitch dan model bisnis. **Idenya terlarang** |
| RISTEK Datathon 2026 (UI) | 🥈 dari 250 | Prelim: AI Product Concept Paper ≤5 hlm (60%) + Kaggle | **TATAP**: triase skrining autisme dari pandangan mata (prelim) → **Neurogaze** (final) | ⭐⭐ Cara menulis concept paper tanpa produk jalan; bukti AI dari dataset publik |
| CALIBER 2026 (Chandra Asri) | 🥇 dari 120 | Prelim: proposal bisnis + prototipe + video → final: case baru 24 jam | **PlantPulse** (prelim), **Sparekit** (final) | ⭐⭐ Metode memilih ide dari data, rating ide, naskah demo final |
| ICC Campus Data Week 2026 (Unair) | 🥈 dari 100 | Paper semifinal + final MVP | **SINAPS**: tutor MRI stroke adaptif untuk mahasiswa kedokteran | ⭐ Pembuatan paper (generator DOCX/PDF), video demo |
| NSC 2026 (UB) | 🥈 dari 70 | Kompetisi data (forecast) | Prediksi kelembapan udara | — (lomba data murni) |
| SPARC 2026 (UC) | 🥇 dari 130 | Kompetisi data | Prioritas follow-up repeat order | — (lomba data murni) |

---

## 1. COMPFEST 18 AIC → Deciqo (Juara 1)

**Berkas kunci**
- `COMPFEST-18/penjelasan_lomba.md`: ringkasan aturan dan rubrik (contoh cara membedah guidebook).
- `COMPFEST-18/docs/PROPOSAL_OUTLINE.md`: **kerangka proposal yang menang**.
- `COMPFEST-18/docs/PITCH.md`: satu kalimat, titik pembeda, keberatan juri.
- `COMPFEST-18/docs/BUSINESS_VALUE.md`: dokumen bisnis dengan penanda asal angka.
- `COMPFEST-18/docs/LIMITATIONS.md`, `RESPONSIBLE_AI.md`, `MODEL_CARD.md`.
- `COMPFEST-18/eval/PITCH_CLAIMS.md`: **audit setiap klaim pitch terhadap bukti**.
- `COMPFEST-18/eval/ITERATIONS.md`: catatan iterasi dengan angka.
- `COMPFEST-18/video/`: storyboard video (v1–v4).

**Pola yang bisa ditiru**
1. **Jejak berpikir, bukan daftar fitur.** Rubrik COMPFEST: "Kami mencoba A → hasilnya kurang karena X → kami evaluasi → kami memilih B → hasilnya lebih sesuai karena Y." Proposal Deciqo memuat **7 iterasi nyata** dalam satu tabel: *Coba A · Gagal karena · Pilih B · Hasilnya · Rujukan*. Cerita terkuatnya: tim **membalik keputusan GO-nya sendiri** setelah menemukan angkanya sirkular.
2. **Gate yang gagal ditulis sebagai gagal.** Contoh: "aspek TIDAK LULUS", "visual NO-GO". Rubrik menghargai tim yang tahu kelemahan sistemnya. Paragraf keterbatasan menghasilkan nilai.
3. **Tabel janji · ukuran pembukti · status.** Satu baris berstatus "belum diukur" justru menaikkan kredibilitas baris lain.
4. **Tabel pesaing menyebut nama produk dan harga**, bukan kategori. Contoh: "Shopee Seller Centre berhenti di rating rata-rata" dan celah "yang gratis tapi dangkal vs yang mampu tapi Rp4,8 juta/bulan".
5. **Penanda asal angka** (dari `BUSINESS_VALUE.md`): `[TERUKUR]` · `[STATISTIK RESMI]` · `[LAPORAN INDUSTRI]` · `[TURUNAN]` (rumus ditulis) · `[ASUMSI]` · `[DATA GAP]` (dibiarkan kosong, tidak ditaksir).
6. **Aritmetika terbuka.** Contoh: "membaca 1 ulasan ≈ 20 detik [ASUMSI] × 300 = 100 menit…", lalu dipisah tegas: "sisi mesinnya terukur, sisi manusianya belum".
7. **Satu kalimat pitch berisi 3 klaim yang masing-masing bisa didemokan dalam 20 detik.** Contoh: "membaca 100% ulasan, menunjuk tiga hal yang harus dikerjakan minggu ini, dan membuktikan setiap angkanya".
8. **Pembuka video jangan klise.** Larangan eksplisit di `PITCH.md`: jangan membuka dengan "UMKM adalah tulang punggung ekonomi". Buka dengan satu kasus konkret ("Toko ini punya 66 ulasan. Pemiliknya sempat membaca sepuluh.").
9. **Tiga keberatan juri yang pasti muncul**, dijawab dengan angka:
   - "Kenapa tidak pakai ChatGPT saja?"
   - "Ini overbuilt?"
   - "Akurasinya berapa?"
10. **Audit klaim sebelum pitch** (`PITCH_CLAIMS.md`): setiap kalimat di deck dicek ke artefak; yang tidak bisa dibuktikan diubah redaksinya.
11. **Revisi Ulasin → Deciqo** (PPT slide 48–50). Prelim terlalu teknis (11 aspek, 5 lapisan AI). Setelah dikritik mentor, produk dibingkai ulang jadi "Hundreds of reviews. Three decisions that matter." dengan alur *Trace → Hold → Decide → Watch*.

## 2. IFest 2026 Hackathon → Nyambung (Juara 2)

> **Format paling mirip Hackvidia** (proposal → hack day 24 jam → pitch 5 menit + video demo).
> **Ide dan komponennya TERLARANG** untuk Hackvidia (sudah pernah dilombakan dan menang). Lihat `04_zona_terlarang.md`.

**Berkas kunci**
- `IFest-2026/deck/naskah-pitch.md`: naskah pitch 5 menit per detik, dengan peta waktu → aspek juri.
- `IFest-2026/deck/model-bisnis.md`: model bisnis B2I/B2B2C + biaya per keluarga.
- `IFest-2026/deck/riset-pendukung.md`: riset dengan sumber.
- `IFest-2026/deck/Nyambung-Pitch-Deck.pdf`: deck 20 slide.
- `IFest-2026/PERUBAHAN.md`: **log perubahan terhadap proposal selama hack day** (jam, jalur kerja, kondisi di proposal, perubahan, alasan).
- `IFest-2026/CLAUDE.md`: invarian produk (arsitektur, UX, privasi) dalam satu file.
- `IFest-2026/status/jalur-1..4.md`: satu file status per jalur kerja (pembagian kerja 4 orang).

**Pola yang bisa ditiru**
1. **Peta waktu pitch → aspek juri.** Setiap blok 10–25 detik ditandai menjawab aspek penilaian yang mana.
2. **Benang merah cerita melingkar**: hook (kisah nyata) → masalah → celah → solusi → bukti → kelayakan → dampak → kembali ke kisah pembuka.
3. **Hook dua langkah**: satu pertanyaan besar ("Bagaimana jika hambatan terbesar … dua manusia yang tidak bisa saling memahami?"), lalu satu subjek nyata dengan sumber.
4. **Slide masalah dalam bentuk akar masalah berantai** (A → B → C → gagal), lalu satu kalimat: "Masalahnya bukan papannya, tapi loop di sekelilingnya."
5. **Slide pesaing "kuat di … / yang belum …"** per produk, ditutup "Celahnya ada di antara fitur". Kalimat penting: "Kami tidak menjatuhkan solusi lain."
6. **Setiap komponen solusi dipetakan ke rumusan masalah** (M1–M4 → 4 komponen).
7. **Bisnis: "yang mendapat nilai, dia yang membayar"** + alasan etis kenapa pengguna rentan tidak dibebani biaya.
8. **Asal angka di akhir naskah**: setiap angka di pitch punya baris sumber; hipotesis diberi tingkat (mis. "hipotesis tingkat D").
9. **Log perubahan terhadap proposal** (`PERUBAHAN.md`). Ini langsung menjawab rubrik Hackvidia **Konsistensi Karya 10%**: "pivot harus didukung alasan teknis atau bisnis yang tervalidasi".
10. **"Yang harus diisi tim sebelum tampil"**: daftar slot yang dilarang dikarang (kutipan narasumber, izin foto).
11. **Tidak demo live di pitch** karena demo ada di video. Keputusan ini cocok untuk IFest; di Hackvidia, rubrik pitching menyebut "live demo dalam batas waktu 5 menit", jadi pertimbangkan ulang.

## 3. RISTEK Datathon 2026 → TATAP / Neurogaze (Juara 2)

**Berkas kunci**
- `Datathon-RISTEK-2026/penyisihan/project/docs/penjelasan_lomba.md`: rubrik concept paper.
- `Datathon-RISTEK-2026/penyisihan/project/paper/Rizzz_ConceptPaper.pdf`: paper final (5 hlm, NeurIPS).
- `Datathon-RISTEK-2026/penyisihan/project/AGENTS.md`: konteks, keputusan, insight log.
- `Datathon-RISTEK-2026/penyisihan/project/docs/riset_impact.md`: angka bersumber untuk pendahuluan.

**Pola yang bisa ditiru**
1. **Struktur paper**: Pendahuluan (urgensi bertingkat: jendela intervensi → penyaring yang bocor → ketimpangan akses di Indonesia → solusi & kontribusi) → Tinjauan pustaka diakhiri **analisis kesenjangan** → Metodologi (konsep produk & alur, arsitektur, rencana data, pemodelan, **uji kelayakan awal**, pengembangan & skalabilitas).
2. **Bukti AI tanpa pengguna nyata**: proof of concept di **dataset publik** (547 rekaman, 54 anak) dengan evaluasi yang jujur. Contohnya AUC 0,845 pada evaluasi per-partisipan, sambil melaporkan bahwa pembagian acak per citra menggelembungkan AUC +0,063. Hasil jujur seperti itu menaikkan kredibilitas.
3. **"Bukan diagnosis"**: posisi produk sebagai triase/alat bantu; keputusan tetap di tenaga ahli.
4. **Aturan abstain + quality gate** di arsitektur AI: sistem menahan keputusan bila sinyal buruk.
5. **Bedakan yang sudah diuji vs prospektif** dalam diagram (garis penuh vs putus-putus).
6. Pola pemenang Datathon 2025 yang dicatat tim: (a) produk punya nama & branding, (b) masalah domain spesifik dan terukur, (c) ada mockup/visual produk.

## 4. CALIBER 2026 → PlantPulse / Sparekit (Juara 1)

**Berkas kunci**
- `CALIBER-2026/penyisihan/docs/analisis_case_dan_ide.md`: **cara memilih case dan ide dari data**.
- `CALIBER-2026/penyisihan/docs/daftar_ide.md`: **matriks rating ide** (Juri · Build · Beda → Total) + status Core/Skip.
- `CALIBER-2026/penyisihan/docs/keputusan_build.md`, `PRODUCT.md`.
- `CALIBER-2026/final/docs/05_NASKAH_PRESENTASI.md`: naskah demo final per halaman aplikasi.
- `CALIBER-2026/final/docs/04_SCOPE_FINAL.md`, `07_DEMO_2_ORANG.md`, `08_QNA_JURI.pdf`.
- `CALIBER-2026/final/docs/tasks/`: pembagian tugas 3 orang + "note to team".

**Pola yang bisa ditiru**
1. **Pilih jalur yang tidak dipilih mayoritas.** "Case 1 (RAG chatbot) = ide default semua tim yang ngerti AI" → pilih Case 2 yang dampaknya bisa dikuantifikasi.
2. **Satu insight data jadi hook cerita.** "Lima kegagalan senilai $2,58M sudah terdeteksi 6–15 minggu sebelumnya. Sensornya tidak salah; yang gagal adalah jalur dari alarm ke aksi."
3. **Rantai kata kerja solusi**: *Detect → Prioritize → Diagnose → Act → Track*.
4. **Matriks rating ide/fitur** dengan skor Juri, Build, Beda, lalu status Core / Wajib / Skip. Fitur pasaran ("chat NL di atas dashboard") sengaja di-skip.
5. **"Diferensiasi AI supaya tidak sama dengan tim lain"**: fitur yang membuat juri dari industri mengenali dunianya sendiri (format form perusahaan), dan **blind-test akurasi AI**.
6. **Naskah demo: layar → apa yang ditunjuk → apa yang diucapkan**, dengan checklist teknis sebelum tampil (matikan proteksi deployment, buka di incognito, reset data demo).
7. **Tagline berbentuk prinsip**: "A repair is not a fix until the evidence says so."

## 5. ICC 2026 → SINAPS (Juara 2)
- `ICC-2026/final/README.md`: struktur README produk (fitur per peran, data, batasan).
- `ICC-2026/penyisihan/Final/paper/script/`: **generator paper DOCX/PDF dari script**, dengan template. Pola sama dengan skill `great-paper`.
- `ICC-2026/penyisihan/Final/videos/sinaps-demo/`: BRIEF, STORYBOARD, SCRIPT_PRESENTASI untuk video demo.
- Domain: edukasi kedokteran (MRI stroke).

## 6. Pola lintas lomba (yang muncul di ≥3 repo)

| Pola | Bukti |
|---|---|
| **Satu file `penjelasan_lomba.md` sebelum kerja apa pun**: aturan, rubrik, deliverable, checklist | COMPFEST, CALIBER, Datathon, ICC, NSC |
| **Setiap angka punya asal; asumsi diberi label** | Deciqo BUSINESS_VALUE, Nyambung "Asal angka", TATAP |
| **Mengakui batasan secara eksplisit** | Nyambung "Batasan yang kami akui", Deciqo LIMITATIONS, SINAPS "belum di MVP" |
| **"Bukan diagnosis / bukan pengganti ahli"**: AI membantu, manusia memutuskan | Nyambung, TATAP, SINAPS, PlantPulse (human-in-the-loop) |
| **AI deterministik di jalur angka, LLM di hilir**: angka dihitung kode, LLM hanya menarasikan | Deciqo ("tool contract satu-satunya sumber angka"), Nyambung (triase pakai aturan), CALIBER |
| **Abstain/menahan saat tidak yakin** | TATAP (quality gate), Deciqo (Hold), CLIP NO-GO |
| **Rantai 4–5 kata kerja untuk menjelaskan solusi** | Deciqo, PlantPulse |
| **Pembagian kerja per jalur dengan file status sendiri** | Nyambung `status/`, CALIBER `tasks/` |
| **Satu persona bernama** | Deciqo "Bu Rina", Nyambung "Ethan", PPT "Ms. Nana" |

## 7. Yang perlu diwaspadai
- Tim penyelenggara repo ini memakai pola teknis yang sama berulang kali (fusi + abstain, dasbor ahli, "bukan diagnosis"). Pola itu kuat, tetapi **juri Hackvidia bisa saja pernah melihatnya di lomba lain**. Pola kerja boleh dipakai ulang; kemasan dan domainnya harus baru.
- Dokumen di repo ini sangat panjang (puluhan ribu kata). PPT sendiri menyarankan **satu file .md**. Untuk Hackvidia, jangan meniru volume dokumennya.
