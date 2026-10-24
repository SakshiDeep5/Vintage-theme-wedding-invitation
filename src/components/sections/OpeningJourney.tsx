import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { weddingData } from "@/data/wedding";
import worldMap from "@/assets/world-map.png";

/**
 * Opening journey scene — inspired by a vintage flight invitation:
 * a little plane takes off from a map pin, draws a dashed route that
 * traces a heart across the world map, bursts into floating hearts,
 * then delivers a "Save the Date" calendar card, landing on the day.
 */

const ROUTE_D = [
  "M 52 596",
  "C 62 574 76 558 80 536",
  "C 98 510 116 520 106 542",
  "C 96 564 64 556 60 528",
  "C 74 462 116 408 148 372",
  "C 162 356 176 344 190 332",
  // heart traced over the map
  "C 152 302 128 280 130 256",
  "C 132 234 152 226 166 234",
  "C 176 240 186 248 190 250",
  "C 194 248 204 240 214 234",
  "C 228 226 248 234 250 256",
  "C 252 280 228 302 190 332",
  // pull up to the burst point
  "C 172 300 152 244 164 196",
  "C 176 152 196 130 218 116",
].join(" ");

const BIG_HEART_D =
  "M12 21.35C6.4 16.9 3 13.4 3 9.6 3 6.5 5.4 4.2 8.2 4.2c1.7 0 3 .9 3.8 2.2.8-1.3 2.1-2.2 3.8-2.2 2.8 0 5.2 2.3 5.2 5.4 0 3.8-3.4 7.3-9 11.75Z";
const PLANE_D =
  "M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z";

const FLIGHT_MS = 6200;
const CONNECT_MS = 1400;

type Phase = "flight" | "burst" | "card" | "done";

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Floating hearts + sparkles scattered over the scene once the route completes
const SCATTER = [
  { left: "14%", top: "18%", size: 13, kind: "pink", delay: 0 },
  { left: "30%", top: "9%", size: 10, kind: "pink", delay: 260 },
  { left: "52%", top: "14%", size: 16, kind: "pink", delay: 120 },
  { left: "72%", top: "8%", size: 11, kind: "pink", delay: 420 },
  { left: "86%", top: "20%", size: 14, kind: "pink", delay: 200 },
  { left: "22%", top: "34%", size: 18, kind: "rose", delay: 340 },
  { left: "70%", top: "38%", size: 12, kind: "rose", delay: 90 },
  { left: "84%", top: "44%", size: 20, kind: "pink", delay: 460 },
  { left: "12%", top: "58%", size: 15, kind: "rose", delay: 520 },
  { left: "38%", top: "70%", size: 22, kind: "pink", delay: 160 },
  { left: "64%", top: "76%", size: 15, kind: "rose", delay: 380 },
  { left: "84%", top: "66%", size: 12, kind: "pink", delay: 600 },
  { left: "26%", top: "88%", size: 16, kind: "rose", delay: 240 },
  { left: "56%", top: "92%", size: 12, kind: "pink", delay: 660 },
  { left: "48%", top: "5%", size: 12, kind: "spark", delay: 300 },
  { left: "78%", top: "27%", size: 12, kind: "spark", delay: 540 },
  { left: "16%", top: "46%", size: 10, kind: "spark", delay: 700 },
] as const;

export function OpeningJourney() {
  const [phase, setPhase] = useState<Phase>("flight");
  const [progress, setProgress] = useState(0);
  const [plane, setPlane] = useState({ x: 52, y: 596, angle: -70 });
  const [cardPlane, setCardPlane] = useState({ x: 50, y: 0, angle: 90 });
  const [endpoint, setEndpoint] = useState<{ x: number; y: number } | null>(null);
  const [connProgress, setConnProgress] = useState(0);

  const routeRef = useRef<SVGPathElement>(null);
  const routeLen = useRef(1);
  const connRef = useRef<SVGPathElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number | null>(null);
  const timerRef = useRef<number[]>([]);

  const calendar = useMemo(() => {
    const date = new Date(weddingData.weddingDate);
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const days = new Date(year, month + 1, 0).getDate();
    const cells: (number | null)[] = [
      ...Array.from({ length: firstWeekday }, () => null),
      ...Array.from({ length: days }, (_, i) => i + 1),
    ];
    return {
      monthLabel: date
        .toLocaleString("en-US", { month: "long" })
        .toUpperCase(),
      cells,
      day: date.getDate(),
    };
  }, []);

  const finish = useCallback((at: Phase) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    timerRef.current.forEach((t) => window.clearTimeout(t));
    timerRef.current = [];
    setProgress(1);
    setPhase(at);
  }, []);

  const skip = useCallback(() => {
    if (phase !== "flight" && phase !== "burst") return;
    finish("done");
  }, [phase, finish]);

  // Reduced motion: present the finished scene immediately
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish("done");
      return;
    }
    const started = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - started) / FLIGHT_MS);
      const p = easeInOut(t);
      setProgress(p);
      const path = routeRef.current;
      if (path) {
        const len = routeLen.current || path.getTotalLength();
        const pt = path.getPointAtLength(len * p);
        const ahead = path.getPointAtLength(Math.min(len, len * p + 2));
        const angle = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;
        setPlane({ x: pt.x, y: pt.y, angle: angle + 90 });
      }
      if (t < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setPhase("burst");
        timerRef.current.push(
          window.setTimeout(() => setPhase("card"), 1200),
        );
      }
    };
    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      timerRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, [finish]);

  // Measure route length once available
  useEffect(() => {
    const path = routeRef.current;
    if (path) routeLen.current = path.getTotalLength();
  }, []);

  // Once the card is visible, find the wedding day cell and fly the connector
  useEffect(() => {
    if (phase !== "card" && phase !== "done") return;
    let alive = true;
    const measure = window.setTimeout(() => {
      const card = cardRef.current;
      const target = targetRef.current;
      if (!alive || !card || !target) return;
      const cr = card.getBoundingClientRect();
      const tr = target.getBoundingClientRect();
      setEndpoint({
        x: ((tr.left + tr.width / 2 - cr.left) / cr.width) * 100,
        y: ((tr.top + tr.height / 2 - cr.top) / cr.height) * 100,
      });
    }, phase === "card" ? 700 : 60);
    timerRef.current.push(measure);
    return () => {
      alive = false;
      window.clearTimeout(measure);
    };
  }, [phase]);

  // Animate the connector once its endpoint is known
  useEffect(() => {
    if (!endpoint || (phase !== "card" && phase !== "done")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setConnProgress(1);
      return;
    }
    const path = connRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    const started = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - started) / CONNECT_MS);
      const p = easeInOut(t);
      setConnProgress(p);
      const pt = path.getPointAtLength(len * p);
      const ahead = path.getPointAtLength(Math.min(len, len * p + 0.6));
      const angle = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;
      setCardPlane({ x: pt.x, y: pt.y, angle: angle + 90 });
      if (t < 1) rafRef.current = requestAnimationFrame(step);
      else setPhase("done");
    };
    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [endpoint, phase]);

  const connD = useMemo(() => {
    if (!endpoint) return "";
    const { x, y } = endpoint;
    return `M 58 -2 C 58 ${Math.max(10, y * 0.4)}, ${x} ${Math.max(14, y * 0.55)}, ${x} ${y - 5.5}`;
  }, [endpoint]);

  const showCard = phase === "card" || phase === "done";
  const showBurst = phase === "burst" || showCard;
  const routeOffset = (routeLen.current ?? 1) * (1 - progress);

  return (
    <section id="opening" className="opening-section" aria-label="Save the date">
      <div
        className={`opening-stage${phase === "done" ? " opening-stage-done" : ""}`}
        onPointerDown={skip}
      >
        <svg
          className="opening-scene"
          viewBox="0 0 360 640"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <pattern id="opening-grid" width="44" height="48" patternUnits="userSpaceOnUse">
              <path
                d="M44 0 H0 V48"
                fill="none"
                stroke="var(--burgundy)"
                strokeOpacity="0.09"
                strokeWidth="1"
                strokeDasharray="3 5"
              />
            </pattern>
            <mask id="route-reveal">
              <path
                d={ROUTE_D}
                fill="none"
                stroke="white"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={routeLen.current}
                strokeDashoffset={routeOffset}
              />
            </mask>
          </defs>

          <rect width="360" height="640" fill="url(#opening-grid)" />
          <image
            href={worldMap}
            x={18}
            y={168}
            width={324}
            height={162}
            className="opening-map"
            preserveAspectRatio="xMidYMid meet"
          />

          {/* dashed route revealed behind the flying plane */}
          <path
            d={ROUTE_D}
            className="opening-route"
            mask="url(#route-reveal)"
          />

          {/* departure pin + painted target */}
          <g className="opening-pin" transform="translate(52 588)">
            <ellipse cx="0" cy="12" rx="9" ry="3.4" fill="none" stroke="var(--burgundy)" strokeWidth="1.4" />
            <ellipse cx="0" cy="12" rx="4.6" ry="1.7" fill="none" stroke="var(--burgundy)" strokeWidth="1.1" />
            <path
              d="M0 -10 C 5.5 -10 8.5 -6.4 8.5 -2.6 C 8.5 2.4 3.4 5.6 0 8.4 C -3.4 5.6 -8.5 2.4 -8.5 -2.6 C -8.5 -6.4 -5.5 -10 0 -10 Z"
              fill="var(--burgundy)"
            />
            <circle cx="0" cy="-2.4" r="2.6" fill="var(--card)" />
          </g>

          {/* the travelling plane */}
          {phase === "flight" && (
            <g transform={`translate(${plane.x} ${plane.y}) rotate(${plane.angle}) scale(0.95)`}>
              <path d={PLANE_D} fill="var(--burgundy)" transform="translate(-11.5 -12)" />
            </g>
          )}

          {/* big heart the route ends on */}
          {showBurst && (
            <g className="opening-bigheart" transform="translate(158 52) scale(5)">
              <path d={BIG_HEART_D} fill="var(--burgundy)" />
            </g>
          )}
          {showBurst && (
            <g className="opening-bigheart-plane" transform="translate(218 66) rotate(-14) scale(1.05)">
              <path d={PLANE_D} fill="var(--burgundy)" transform="translate(-11.5 -12)" />
            </g>
          )}
        </svg>

        {/* scattered hearts + sparkles */}
        {showBurst && (
          <div className="opening-scatter" aria-hidden="true">
            {SCATTER.map((h, i) => (
              <span
                key={i}
                className={`opening-scatter-item opening-scatter-${h.kind}`}
                style={{
                  left: h.left,
                  top: h.top,
                  width: h.size,
                  height: h.size,
                  animationDelay: `${h.delay}ms`,
                }}
              />
            ))}
          </div>
        )}

        {/* save the date card */}
        <div ref={cardRef} className={`opening-card${showCard ? " is-visible" : ""}`}>
          {connD && (
            <svg
              className="opening-connector"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <mask id="conn-reveal">
                  <path
                    d={connD}
                    fill="none"
                    stroke="white"
                    strokeWidth="6"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    pathLength={100}
                    strokeDasharray={100}
                    strokeDashoffset={100 * (1 - connProgress)}
                  />
                </mask>
              </defs>
              <path
                ref={connRef}
                d={connD}
                fill="none"
                stroke="var(--burgundy)"
                strokeWidth="1.6"
                strokeDasharray="2.4 2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                mask="url(#conn-reveal)"
              />
            </svg>
          )}
          <div className="opening-card-heading">
            <span className="opening-card-rule" />
            <h2 className="opening-card-title font-script">Save the Date</h2>
            <span className="opening-card-rule" />
          </div>
          <p className="opening-card-names label-caps">
            {weddingData.brideName} + {weddingData.groomName}
          </p>
          <p className="opening-card-month label-caps">{calendar.monthLabel}</p>
          <div className="opening-cal" role="img" aria-label={`${calendar.monthLabel} ${new Date(weddingData.weddingDate).getFullYear()} — the ${calendar.day} is marked`}>
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <span key={`w${i}`} className="opening-cal-day">
                {d}
              </span>
            ))}
            {calendar.cells.map((n, i) => (
              <span key={i} className="opening-cal-cell">
                {n === calendar.day ? (
                  <span ref={targetRef} className="opening-cal-num is-target font-display">
                    {n}
                  </span>
                ) : (
                  <span className="opening-cal-num font-display">{n ?? ""}</span>
                )}
              </span>
            ))}
          </div>
          <p className="opening-card-date label-caps">
            {String(calendar.day).padStart(2, "0")}.{String(calendar.monthLabel === "FEBRUARY" ? 2 : new Date(weddingData.weddingDate).getMonth() + 1).padStart(2, "0")}.{new Date(weddingData.weddingDate).getFullYear()}
            <span className="opening-card-sep">|</span>
            {(weddingData.city.split(",")[0] ?? weddingData.city).toUpperCase()}, INDIA
          </p>
          <p className="opening-card-note font-display italic">formal invitation to follow</p>
          {showCard && endpoint && (
            <div
              className="opening-card-plane"
              style={{
                left: `${cardPlane.x}%`,
                top: `${cardPlane.y}%`,
                transform: `translate(-50% -50%) rotate(${cardPlane.angle}deg)`,
              }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" width="13" height="13">
                <path d={PLANE_D} fill="var(--burgundy)" />
              </svg>
            </div>
          )}
        </div>

        <button
          type="button"
          className={`opening-skip label-caps${showCard ? " is-hidden" : ""}`}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={skip}
          tabIndex={phase === "flight" || phase === "burst" ? 0 : -1}
        >
          Skip
        </button>
      </div>

      <a href="#welcome" className={`opening-cue${phase === "done" ? " is-visible" : ""}`}>
        <span className="label-caps">Scroll to discover</span>
        <svg viewBox="0 0 24 14" className="opening-cue-chevron" aria-hidden="true">
          <path d="M2 2 L12 12 L22 2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </a>
    </section>
  );
}
