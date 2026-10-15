import type { CSSProperties, ReactNode } from "react";
import stationeryPaper from "@/assets/welcome-paper-texture.jpg";

/** One shared portrait device frame for every viewport. Fixed-position children are contained by the shell's transform. */
export function DeviceShell({ children }: { children: ReactNode }) {
  return (
    <div
      className="device-stage"
      style={{ "--stationery-texture": `url("${stationeryPaper}")` } as CSSProperties}
    >
      <div className="device-shell">
        <div className="device-screen @container">{children}</div>
      </div>
    </div>
  );
}
