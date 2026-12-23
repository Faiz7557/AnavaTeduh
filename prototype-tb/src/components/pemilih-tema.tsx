import { Monitor, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { setelTema, usePilihanTema, type PilihanTema } from "@/lib/tema";

const URUTAN: Record<PilihanTema, { berikut: PilihanTema; Ikon: typeof Sun; nama: string }> = {
  sistem: { berikut: "terang", Ikon: Monitor, nama: "mengikuti perangkat" },
  terang: { berikut: "gelap", Ikon: Sun, nama: "terang" },
  gelap: { berikut: "sistem", Ikon: Moon, nama: "gelap" },
};

export function PemilihTema() {
  const p = usePilihanTema();
  const { berikut, Ikon, nama } = URUTAN[p];
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="size-9 rounded-full"
      aria-label={`Tema ${nama}. Ganti ke tema ${URUTAN[berikut].nama}`}
      title={`Tema ${nama}`}
      onClick={() => setelTema(berikut)}
    >
      <Ikon className="size-4" aria-hidden="true" />
    </Button>
  );
}
