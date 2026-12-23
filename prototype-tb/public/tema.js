// Dimuat sebelum halaman digambar agar tema pilihan pengguna tidak berkedip.
// Berkas terpisah karena CSP (vercel.json) melarang skrip inline.
try {
  const t = localStorage.getItem("tbcatch-tema");
  if (t === "terang" || t === "gelap") document.documentElement.dataset.tema = t;
} catch {
  // Penyimpanan diblokir: ikuti setelan perangkat
}
