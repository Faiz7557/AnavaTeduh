import { useSyncExternalStore } from "react";

export type PilihanTema = "sistem" | "terang" | "gelap";
const KUNCI = "tbcatch-tema";
const EVENT = "tbcatch-tema";
const mq = () => window.matchMedia?.("(prefers-color-scheme: dark)");

/** Default "sistem": mengikuti setelan perangkat pengguna. */
export function pilihanTema(): PilihanTema {
  const t = document.documentElement.dataset.tema;
  return t === "terang" || t === "gelap" ? t : "sistem";
}

export function setelTema(t: PilihanTema): void {
  if (t === "sistem") delete document.documentElement.dataset.tema;
  else document.documentElement.dataset.tema = t;
  try {
    if (t === "sistem") localStorage.removeItem(KUNCI);
    else localStorage.setItem(KUNCI, t);
  } catch {
    // Penyimpanan diblokir: pilihan berlaku untuk halaman ini saja
  }
  window.dispatchEvent(new Event(EVENT));
}

function langganan(cb: () => void) {
  const m = mq();
  m?.addEventListener?.("change", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    m?.removeEventListener?.("change", cb);
    window.removeEventListener(EVENT, cb);
  };
}

export function usePilihanTema(): PilihanTema {
  return useSyncExternalStore(langganan, pilihanTema);
}

export function useGelap(): boolean {
  return useSyncExternalStore(langganan, () => {
    const p = pilihanTema();
    return p === "sistem" ? Boolean(mq()?.matches) : p === "gelap";
  });
}
