import { MejaCocok } from "./MejaCocok";
import { RawanBocor } from "./RawanBocor";
import { TanggaCakupan } from "./TanggaCakupan";

export function CocokkanModule({ tur = false, onGoLacak }: { tur?: boolean; onGoLacak: () => void }) {
  return (
    <div className="space-y-12">
      <MejaCocok tur={tur} onGoLacak={onGoLacak} />
      <TanggaCakupan />
      <RawanBocor />
    </div>
  );
}
