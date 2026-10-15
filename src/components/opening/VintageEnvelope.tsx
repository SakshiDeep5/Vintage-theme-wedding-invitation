import { useState } from "react";
import { weddingData } from "@/data/wedding";

export function VintageEnvelope({ onOpened }: { onOpened: () => void }) {
  const [stage, setStage] = useState<"closed" | "opening" | "leaving">("closed");

  const open = () => {
    if (stage !== "closed") return;
    setStage("opening");
    setTimeout(() => setStage("leaving"), 1500);
    setTimeout(onOpened, 2300);
  };

  const opening = stage !== "closed";

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-background px-6 transition-opacity duration-700 ${stage === "leaving" ? "pointer-events-none opacity-0" : ""}`}
    >
      <p className="label-caps mb-10 text-gold animate-fade-rise">You are cordially invited</p>

      <button
        type="button"
        onClick={open}
        aria-label="Open your invitation"
        className="group relative aspect-[3/2] w-full max-w-md [perspective:1200px] focus-visible:outline-offset-8"
      >
        {/* letter */}
        <div
          className={`paper frame-fine absolute inset-x-6 top-4 bottom-4 flex flex-col items-center justify-center transition-transform duration-1000 delay-500 ease-out ${opening ? "-translate-y-1/2" : ""}`}
        >
          <span className="font-script text-4xl text-espresso">
            {weddingData.brideName} & {weddingData.groomName}
          </span>
          <span className="label-caps mt-2 text-muted-foreground">{weddingData.displayDate}</span>
        </div>
        {/* envelope body */}
        <div className="absolute inset-0 bg-parchment shadow-[0_24px_50px_-28px_var(--espresso)]" />
        <div
          className="absolute inset-0 bg-secondary"
          style={{ clipPath: "polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)" }}
        />
        <div
          className="absolute inset-[8px] border border-gold/60"
          style={{ clipPath: "polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)" }}
        />
        {/* flap */}
        <div
          className={`absolute inset-x-0 top-0 h-[58%] origin-top bg-parchment transition-transform duration-700 ease-in-out [backface-visibility:hidden] ${opening ? "[transform:rotateX(180deg)]" : ""}`}
          style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", filter: "brightness(0.96)" }}
        />
        {/* wax seal */}
        <span
          className={`absolute left-1/2 top-[58%] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-burgundy font-display text-lg italic text-ivory shadow-[inset_0_-3px_6px_oklch(0_0_0/0.35),0_4px_10px_-4px_var(--espresso)] transition-all duration-500 group-hover:scale-105 ${opening ? "scale-75 opacity-0" : ""}`}
        >
          {weddingData.monogram}
        </span>
      </button>

      <p
        className={`mt-12 font-display text-xl italic text-muted-foreground transition-opacity ${opening ? "opacity-0" : "animate-fade-rise"}`}
      >
        Tap the seal to open your invitation
      </p>
    </div>
  );
}
