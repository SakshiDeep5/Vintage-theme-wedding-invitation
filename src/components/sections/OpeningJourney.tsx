import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { weddingData } from "@/data/wedding";
import worldMap from "@/assets/world-map.png";
import { WelcomeSection } from "@/components/sections/Sections";

/**
 * Opening flight journey scene:
 * Inspired by the vintage travel invitation. A small plane takes off from a map pin,
 * traces a flight route across the world map, completes a beautiful looped heart,
 * pops with floating heart accents & sparkles, then the stage smoothly shifts
 * HORIZONTALLY to Scene 2 (Save the Date card), where the plane swoops into the calendar
 * and circles day 14 with a delicate dashed heart scribble. The plane then carries the
 * journey one scene further as Scene 3 (the Welcome invitation) reveals HORIZONTALLY
 * from the right, and the plane lands at its destination pin — the welcome never slides
 * in vertically.
 */

interface BezierPoint {
  x: number;
  y: number;
}

interface BezierSegment {
  p0: BezierPoint;
  p1: BezierPoint;
  p2: BezierPoint;
  p3: BezierPoint;
}

function bezierPoint(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const inv = 1 - t;
  return inv * inv * inv * p0 + 3 * inv * inv * t * p1 + 3 * inv * t * t * p2 + t * t * t * p3;
}

function bezierDeriv(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const inv = 1 - t;
  return 3 * inv * inv * (p1 - p0) + 6 * inv * t * (p2 - p1) + 3 * t * t * (p3 - p2);
}

function evalBezierCurve(curves: BezierSegment[], t: number): BezierPoint {
  if (curves.length === 0) return { x: 0, y: 0 };
  const n = curves.length;
  const scaled = Math.min(Math.max(t * n, 0), n - 1e-4);
  const idx = Math.min(Math.floor(scaled), n - 1);
  const localT = scaled - idx;
  const seg = curves[idx] as BezierSegment;
  return {
    x: bezierPoint(seg.p0.x, seg.p1.x, seg.p2.x, seg.p3.x, localT),
    y: bezierPoint(seg.p0.y, seg.p1.y, seg.p2.y, seg.p3.y, localT),
  };
}

function evalBezierTangent(curves: BezierSegment[], t: number): BezierPoint {
  if (curves.length === 0) return { x: 1, y: 0 };
  const n = curves.length;
  const scaled = Math.min(Math.max(t * n, 0), n - 1e-4);
  const idx = Math.min(Math.floor(scaled), n - 1);
  const localT = scaled - idx;
  const seg = curves[idx] as BezierSegment;
  return {
    x: bezierDeriv(seg.p0.x, seg.p1.x, seg.p2.x, seg.p3.x, localT),
    y: bezierDeriv(seg.p0.y, seg.p1.y, seg.p2.y, seg.p3.y, localT),
  };
}

function buildSvgPathFromCurves(curves: BezierSegment[], t: number): string {
  if (curves.length === 0 || t <= 0) return "";
  const first = curves[0] as BezierSegment;
  let d = `M ${first.p0.x.toFixed(1)} ${first.p0.y.toFixed(1)}`;
  const n = curves.length;
  const scaled = Math.min(Math.max(t * n, 0), n);
  const fullSegs = Math.min(Math.floor(scaled), n - 1);
  const frac = scaled - fullSegs;

  for (let i = 0; i < fullSegs; i++) {
    const seg = curves[i] as BezierSegment;
    for (let step = 1; step <= 16; step++) {
      const u = step / 16;
      const x = bezierPoint(seg.p0.x, seg.p1.x, seg.p2.x, seg.p3.x, u);
      const y = bezierPoint(seg.p0.y, seg.p1.y, seg.p2.y, seg.p3.y, u);
      d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
    }
  }

  const active = curves[fullSegs] as BezierSegment;
  const steps = Math.max(2, Math.floor(frac * 20));
  for (let step = 1; step <= steps; step++) {
    const u = (step / steps) * frac;
    const x = bezierPoint(active.p0.x, active.p1.x, active.p2.x, active.p3.x, u);
    const y = bezierPoint(active.p0.y, active.p1.y, active.p2.y, active.p3.y, u);
    d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

const RAW_SEGMENTS: BezierSegment[] = [
  { p0: { x: 70, y: 645 }, p1: { x: 100, y: 645 }, p2: { x: 130, y: 600 }, p3: { x: 150, y: 550 } },
  { p0: { x: 150, y: 550 }, p1: { x: 175, y: 490 }, p2: { x: 80, y: 480 }, p3: { x: 105, y: 545 } },
  {
    p0: { x: 105, y: 545 },
    p1: { x: 125, y: 600 },
    p2: { x: 200, y: 500 },
    p3: { x: 250, y: 420 },
  },
  {
    p0: { x: 250, y: 420 },
    p1: { x: 180, y: 350 },
    p2: { x: 130, y: 250 },
    p3: { x: 200, y: 250 },
  },
  {
    p0: { x: 200, y: 250 },
    p1: { x: 230, y: 250 },
    p2: { x: 245, y: 290 },
    p3: { x: 250, y: 310 },
  },
  {
    p0: { x: 250, y: 310 },
    p1: { x: 255, y: 290 },
    p2: { x: 270, y: 250 },
    p3: { x: 300, y: 250 },
  },
  {
    p0: { x: 300, y: 250 },
    p1: { x: 370, y: 250 },
    p2: { x: 320, y: 350 },
    p3: { x: 250, y: 420 },
  },
  {
    p0: { x: 250, y: 420 },
    p1: { x: 200, y: 470 },
    p2: { x: 330, y: 480 },
    p3: { x: 380, y: 380 },
  },
  {
    p0: { x: 380, y: 380 },
    p1: { x: 430, y: 280 },
    p2: { x: 440, y: 170 },
    p3: { x: 440, y: 100 },
  },
];

function scaleSegment(seg: BezierSegment, sx: number, sy: number, ox = 0, oy = 0): BezierSegment {
  return {
    p0: { x: seg.p0.x * sx + ox, y: seg.p0.y * sy + oy },
    p1: { x: seg.p1.x * sx + ox, y: seg.p1.y * sy + oy },
    p2: { x: seg.p2.x * sx + ox, y: seg.p2.y * sy + oy },
    p3: { x: seg.p3.x * sx + ox, y: seg.p3.y * sy + oy },
  };
}

const PLANE_SVG_PATH =
  "M 61.1,1.5 L 63.6,3.5 L 64.8,7.3 L 66.1,10.9 L 66.6,15.5 L 69.2,17.5 L 68.1,20.7 L 68.6,25.3 L 69.2,29.8 L 72.4,31.1 L 72.1,34.9 L 70.9,38.2 L 71.5,42.7 L 73.4,45.6 L 76.7,46.7 L 79.9,47.8 L 83.1,49.1 L 87.0,49.3 L 90.2,50.5 L 93.4,51.6 L 96.7,52.7 L 99.2,54.7 L 101.2,57.6 L 98.3,59.5 L 94.6,60.7 L 90.7,60.5 L 87.4,59.3 L 84.2,58.2 L 80.3,57.8 L 77.1,56.7 L 73.8,55.6 L 70.0,55.3 L 68.0,57.8 L 66.0,60.4 L 64.9,63.6 L 63.6,66.9 L 60.7,67.2 L 57.8,69.1 L 55.7,71.7 L 53.8,74.3 L 54.1,77.3 L 50.4,78.5 L 48.4,81.1 L 46.4,83.6 L 44.4,86.2 L 41.6,88.1 L 39.2,87.6 L 40.3,84.5 L 42.4,81.9 L 43.5,78.7 L 45.5,76.1 L 46.6,72.9 L 48.6,70.3 L 50.6,67.7 L 51.8,64.5 L 53.8,61.9 L 54.9,58.7 L 56.9,56.1 L 57.2,52.2 L 54.0,51.1 L 50.7,49.9 L 47.6,48.7 L 43.6,48.4 L 40.4,47.3 L 37.1,46.2 L 33.3,45.9 L 30.0,44.7 L 26.8,43.6 L 22.9,43.3 L 20.1,45.1 L 18.0,47.7 L 16.0,50.3 L 14.0,52.9 L 11.1,54.8 L 9.0,55.8 L 11.0,53.3 L 12.2,50.0 L 14.1,47.5 L 15.3,44.2 L 16.4,41.0 L 13.9,39.0 L 11.3,37.0 L 10.9,33.9 L 14.7,32.7 L 19.2,32.2 L 20.4,28.9 L 19.8,24.4 L 20.2,20.5 L 19.5,15.9 L 21.3,17.3 L 22.5,20.9 L 23.1,25.5 L 24.2,29.2 L 24.7,32.2 L 27.2,34.2 L 30.5,35.4 L 34.4,35.7 L 37.6,36.9 L 40.8,38.0 L 44.7,38.3 L 47.9,39.5 L 51.1,40.6 L 55.1,40.9 L 58.3,42.0 L 61.1,40.2 L 60.6,35.6 L 60.9,31.7 L 61.2,27.8 L 60.7,23.2 L 60.9,19.3 L 61.2,15.4 L 60.7,10.9 L 61.0,6.9 L 60.4,2.4 Z";

function HeartShower() {
  const hearts = useMemo(
    () =>
      Array.from({ length: 44 }, (_, i) => {
        const left = (((i * 19.7 + (i % 7) * 13.3) % 96) + Math.random() * 3).toFixed(1);
        const sizes = [10, 14, 18, 22, 26, 32, 12, 16, 20, 24, 30, 11, 15, 19, 23, 28];
        const size = sizes[i % sizes.length] ?? 20;
        const colors = ["var(--burgundy)", "#F06292", "#FFA4B6", "#E2849C", "var(--gold)"];
        return {
          id: i,
          left,
          size,
          delay: (i * 0.07 + Math.random() * 0.08).toFixed(2),
          duration: (2.8 + (42 - size) * 0.08 + Math.random() * 0.6).toFixed(2),
          sway: Math.floor((Math.random() - 0.5) * 90),
          rot1: Math.floor((Math.random() - 0.5) * 60),
          rot2: Math.floor((Math.random() - 0.5) * 110),
          rot3: Math.floor((Math.random() - 0.5) * 160),
          opacity: (0.72 + (i % 4) * 0.07 + Math.random() * 0.05).toFixed(2),
          color: colors[i % colors.length],
        };
      }),
    [],
  );

  return (
    <div className="heart-shower-overlay" aria-hidden="true">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="falling-heart-particle"
          style={
            {
              left: `${h.left}%`,
              animationDelay: `${h.delay}s`,
              animationDuration: `${h.duration}s`,
              "--sway-x": `${h.sway}px`,
              "--rot-1": `${h.rot1}deg`,
              "--rot-2": `${h.rot2}deg`,
              "--rot-3": `${h.rot3}deg`,
              color: h.color,
              opacity: h.opacity,
            } as React.CSSProperties
          }
        >
          <svg width={h.size} height={h.size} viewBox="0 0 24 24" fill="currentColor" stroke="none">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </span>
      ))}
    </div>
  );
}

export function OpeningJourney({ guest }: { guest: string }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [showHeartsShower, setShowHeartsShower] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const shellRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trailPathRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const heartWrapRef = useRef<HTMLDivElement>(null);
  const drawingPathRef = useRef<SVGPathElement>(null);
  const popupHeartRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const scribbleRef = useRef<SVGSVGElement>(null);
  const welcomeSceneRef = useRef<HTMLDivElement>(null);
  const landingPinRef = useRef<HTMLDivElement>(null);
  const stageShiftRef = useRef(0);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  // February 2027: starts on Monday (1st), 28 days total
  const calendarCells = useMemo(() => {
    return [
      null, // Sun
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      13,
      14,
      15,
      16,
      17,
      18,
      19,
      20,
      21,
      22,
      23,
      24,
      25,
      26,
      27,
      28,
    ];
  }, []);

  const measureDimensions = useCallback(() => {
    const el = shellRef.current;
    if (!el) return { width: 360, height: 640, stride: 360 };
    const width = el.clientWidth || 360;
    const height = el.clientHeight || 640;
    el.style.setProperty("--scene-width", `${width}px`);
    el.style.setProperty("--scene-stride", `${width}px`);
    return { width, height, stride: width };
  }, []);

  const handleSkip = useCallback(() => {
    if (timelineRef.current) {
      timelineRef.current.kill();
    }
    const { stride } = measureDimensions();
    stageShiftRef.current = 2;
    if (stageRef.current) {
      gsap.set(stageRef.current, { x: -stride * 2 });
    }
    if (cardRef.current) {
      gsap.set(Array.from(cardRef.current.children), { opacity: 1, y: 0 });
    }
    if (scribbleRef.current) {
      gsap.set(scribbleRef.current, { scale: 1, opacity: 1 });
    }
    if (welcomeSceneRef.current) {
      gsap.set(welcomeSceneRef.current.querySelectorAll(".welcome-copy > *"), {
        opacity: 1,
        x: 0,
      });
    }
    if (landingPinRef.current) {
      gsap.set(landingPinRef.current, { opacity: 0 });
    }
    if (planeRef.current) {
      gsap.set(planeRef.current, { opacity: 0 });
    }
    if (trailPathRef.current) {
      gsap.set(trailPathRef.current, { opacity: 0 });
    }
    setIsPlaying(false);
    setIsDone(true);
    setTimeout(() => {
      document.getElementById("opening")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
  }, [measureDimensions]);

  useEffect(() => {
    const dims = measureDimensions();
    const { width, height, stride } = dims;

    // Prefers reduced motion: skip directly to completed state
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      handleSkip();
      return;
    }

    const scaleX = width / 500;
    const scaleY = height / 750;

    const segsF = RAW_SEGMENTS.slice(0, 8).map((seg) => scaleSegment(seg, scaleX, scaleY));
    const midX = 350 * scaleX;
    const midY = 151.5 * scaleY;

    const segB: BezierSegment = {
      p0: { x: 380 * scaleX, y: 380 * scaleY },
      p1: { x: 410 * scaleX, y: 300 * scaleY },
      p2: { x: 370 * scaleX, y: 180 * scaleY },
      p3: { x: midX, y: midY },
    };

    const segT: BezierSegment = {
      p0: { x: midX, y: midY },
      p1: { x: 370 * scaleX, y: 120 * scaleY },
      p2: { x: 420 * scaleX, y: 110 * scaleY },
      p3: { x: 440 * scaleX, y: 100 * scaleY },
    };

    const exitPoint = segT.p3;

    // Find center of day 14 within Scene 2 card
    const highlightedEl = cardRef.current?.querySelector<HTMLElement>(".highlighted-date");
    const stageEl = stageRef.current;
    const cardEl = cardRef.current;
    const stageLeft = stageEl?.getBoundingClientRect().left ?? 0;
    const stageTop = stageEl?.getBoundingClientRect().top ?? 0;
    const cardRect = cardEl?.getBoundingClientRect();

    const cardRelLeft = cardRect ? cardRect.left - stageLeft : stride + (width - 320) / 2;
    const cardRelTop = cardRect ? cardRect.top - stageTop : (height - 480) / 2;
    const cardW = cardRect?.width || 320;
    const cardH = cardRect?.height || 480;

    let targetX = cardRelLeft + (cardW / 320) * 61;
    let targetY = cardRelTop + (cardH / 480) * 276;

    if (highlightedEl && stageEl) {
      const hRect = highlightedEl.getBoundingClientRect();
      if (hRect.width > 0) {
        targetX = hRect.left - stageLeft + hRect.width / 2;
        targetY = hRect.top - stageTop + hRect.height / 2;
      }
    }

    const relX = (v: number) => cardRelLeft + (cardW / 320) * v;
    const relY = (v: number) => cardRelTop + (cardH / 480) * v;

    const entryPoint = { x: relX(35), y: relY(30) };

    const segBridge: BezierSegment = {
      p0: exitPoint,
      p1: { x: exitPoint.x + 45 * scaleX, y: Math.max(15, exitPoint.y - 40 * scaleY) },
      p2: { x: entryPoint.x - 40 * scaleX, y: Math.max(15, entryPoint.y - 30 * scaleY) },
      p3: entryPoint,
    };

    const segCard1: BezierSegment = {
      p0: entryPoint,
      p1: { x: relX(50), y: relY(95) },
      p2: { x: relX(170), y: relY(155) },
      p3: { x: relX(265), y: relY(175) },
    };

    const segCard2: BezierSegment = {
      p0: segCard1.p3,
      p1: { x: relX(295), y: relY(185) },
      p2: { x: relX(295), y: relY(215) },
      p3: { x: relX(265), y: relY(222) },
    };

    const segCard3: BezierSegment = {
      p0: segCard2.p3,
      p1: { x: relX(200), y: relY(232) },
      p2: { x: relX(100), y: relY(235) },
      p3: { x: relX(55), y: relY(245) },
    };

    const segToDate: BezierSegment = {
      p0: segCard3.p3,
      p1: { x: relX(36), y: relY(252) },
      p2: { x: relX(44), y: relY(270) },
      p3: { x: targetX, y: targetY },
    };

    const segsScene2Z = [segBridge, segCard1, segCard2, segCard3, segToDate];

    const segExit1: BezierSegment = {
      p0: { x: targetX, y: targetY },
      p1: { x: relX(100), y: relY(305) },
      p2: { x: relX(200), y: relY(310) },
      p3: { x: relX(280), y: relY(290) },
    };

    const segExit2: BezierSegment = {
      p0: segExit1.p3,
      p1: { x: relX(320), y: relY(280) },
      p2: { x: relX(350), y: relY(260) },
      p3: { x: relX(375), y: relY(240) },
    };

    const segsScene2Exit = [segExit1, segExit2];

    // Reset initial states
    if (stageRef.current) gsap.set(stageRef.current, { x: 0 });
    if (trailPathRef.current) gsap.set(trailPathRef.current, { attr: { d: "" } });
    if (scribbleRef.current) gsap.set(scribbleRef.current, { scale: 0, opacity: 0 });
    if (cardRef.current) gsap.set(Array.from(cardRef.current.children), { opacity: 0, y: 16 });
    stageShiftRef.current = 0;
    if (landingPinRef.current) gsap.set(landingPinRef.current, { opacity: 0 });
    const welcomeCopyEls = welcomeSceneRef.current
      ? Array.from(welcomeSceneRef.current.querySelectorAll<HTMLElement>(".welcome-copy > *"))
      : [];
    if (welcomeCopyEls.length) gsap.set(welcomeCopyEls, { opacity: 0, x: 44 });

    const heartLen = drawingPathRef.current?.getTotalLength() || 320;
    if (drawingPathRef.current) {
      gsap.set(drawingPathRef.current, { strokeDasharray: heartLen, strokeDashoffset: heartLen });
      drawingPathRef.current.classList.remove("is-filled");
    }
    if (popupHeartRef.current) {
      gsap.set(popupHeartRef.current, { scale: 0, opacity: 0 });
      popupHeartRef.current.classList.remove("popped");
    }

    const startPt = evalBezierCurve(segsF, 0);
    const startTangent = evalBezierTangent(segsF, 0);
    const startRot = (Math.atan2(startTangent.y, startTangent.x) * 180) / Math.PI;

    if (planeRef.current) {
      gsap.set(planeRef.current, {
        opacity: 0,
        x: startPt.x,
        y: startPt.y,
        rotation: startRot,
        transformOrigin: "center center",
      });
    }

    const dF = buildSvgPathFromCurves(segsF, 1);
    const dB = dF + " " + buildSvgPathFromCurves([segB], 1);
    const dT = dB + " " + buildSvgPathFromCurves([segT], 1);
    const dZ = dT + " " + buildSvgPathFromCurves(segsScene2Z, 1);

    const tl = gsap.timeline({
      onComplete: () => {
        setIsPlaying(false);
        setIsDone(true);
      },
    });
    timelineRef.current = tl;

    // Phase 1: Airplane appears and flies across the map
    const progF = { p: 0 };
    tl.to(planeRef.current, { opacity: 1, duration: 0.5, ease: "power2.out" })
      .to(
        progF,
        {
          p: 1,
          duration: 5.8,
          ease: "power1.inOut",
          onUpdate: () => {
            const val = progF.p;
            const pt = evalBezierCurve(segsF, val);
            const tan = evalBezierTangent(segsF, val);
            const rot = (Math.atan2(tan.y, tan.x) * 180) / Math.PI;
            if (planeRef.current) {
              gsap.set(planeRef.current, {
                x: pt.x,
                y: pt.y,
                rotation: rot,
                transformOrigin: "center center",
              });
            }
            if (trailPathRef.current) {
              trailPathRef.current.setAttribute("d", buildSvgPathFromCurves(segsF, val));
            }
          },
        },
        "-=0.1",
      )
      .call(() => {
        setShowHeartsShower(true);
      });

    // Phase 2: Pull up towards heart
    const progB = { p: 0 };
    tl.to(progB, {
      p: 1,
      duration: 0.8,
      ease: "power1.inOut",
      onUpdate: () => {
        const val = progB.p;
        const pt = evalBezierCurve([segB], val);
        const tan = evalBezierTangent([segB], val);
        const rot = (Math.atan2(tan.y, tan.x) * 180) / Math.PI;
        if (planeRef.current) {
          gsap.set(planeRef.current, {
            x: pt.x,
            y: pt.y,
            rotation: rot,
            transformOrigin: "center center",
          });
        }
        if (trailPathRef.current) {
          const sub = buildSvgPathFromCurves([segB], val);
          trailPathRef.current.setAttribute("d", dF + (sub ? " " + sub : ""));
        }
      },
    });

    // Phase 3: Airplane traces the heart shape
    const progHeart = { p: 0 };
    tl.to(progHeart, {
      p: 1,
      duration: 2.8,
      ease: "power1.inOut",
      onUpdate: () => {
        const val = progHeart.p;
        const path = drawingPathRef.current;
        if (!path) return;
        const len = val * heartLen;
        const pt = path.getPointAtLength(len);
        const ahead = path.getPointAtLength(Math.min(len + 1, heartLen));
        const rot = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;
        path.style.strokeDashoffset = String(heartLen * (1 - val));
        const planeX = (270 + pt.x) * scaleX;
        const planeY = (127.5 + pt.y) * scaleY;
        if (planeRef.current) {
          gsap.set(planeRef.current, {
            x: planeX,
            y: planeY,
            rotation: rot,
            transformOrigin: "center center",
          });
        }
      },
    })
      .call(() => {
        drawingPathRef.current?.classList.add("is-filled");
        popupHeartRef.current?.classList.add("popped");
      })
      .to(popupHeartRef.current, {
        scale: 1,
        opacity: 1,
        duration: 0.45,
        ease: "back.out(1.8)",
      })
      .to({}, { duration: 0.6 });

    // Phase 4: Plane pulls out of heart toward Scene 2
    const progT = { p: 0 };
    tl.to(progT, {
      p: 1,
      duration: 0.9,
      ease: "power1.inOut",
      onUpdate: () => {
        const val = progT.p;
        const pt = evalBezierCurve([segT], val);
        const tan = evalBezierTangent([segT], val);
        const rot = (Math.atan2(tan.y, tan.x) * 180) / Math.PI;
        if (planeRef.current) {
          gsap.set(planeRef.current, {
            x: pt.x,
            y: pt.y,
            rotation: rot,
            transformOrigin: "center center",
          });
        }
        if (trailPathRef.current) {
          const sub = buildSvgPathFromCurves([segT], val);
          trailPathRef.current.setAttribute("d", dB + (sub ? " " + sub : ""));
        }
      },
    });

    // Phase 5: HORIZONTAL STAGE SLIDE to Scene 2 & plane flight into Save the Date card
    const progZ = { p: 0 };
    tl.addLabel("transition_start")
      .to(
        stageRef.current,
        {
          x: -stride,
          duration: 2.5,
          ease: "power1.inOut",
        },
        "transition_start",
      )
      .fromTo(
        cardRef.current ? Array.from(cardRef.current.children) : [],
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power2.out" },
        "transition_start+=0.3",
      )
      .to(
        progZ,
        {
          p: 1,
          duration: 5.2,
          ease: "power1.inOut",
          onUpdate: () => {
            const val = progZ.p;
            const pt = evalBezierCurve(segsScene2Z, val);
            const tan = evalBezierTangent(segsScene2Z, val);
            const rot = (Math.atan2(tan.y, tan.x) * 180) / Math.PI;
            if (planeRef.current) {
              gsap.set(planeRef.current, {
                x: pt.x,
                y: pt.y,
                rotation: rot,
                transformOrigin: "center center",
              });
            }
            if (trailPathRef.current) {
              const sub = buildSvgPathFromCurves(segsScene2Z, val);
              trailPathRef.current.setAttribute("d", dT + (sub ? " " + sub : ""));
            }
          },
        },
        "transition_start",
      );

    // Phase 6: Land on Day 14 — Heart scribble circles day 14!
    tl.addLabel("date14_reached")
      .fromTo(
        scribbleRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(2)" },
        "date14_reached",
      )
      .to(
        planeRef.current,
        { scale: 1.18, duration: 0.3, yoyo: true, repeat: 1, ease: "power1.inOut" },
        "date14_reached",
      )
      .to({}, { duration: 1.2 });

    // Phase 7: Swoop out to exit Scene 2
    const progExit = { p: 0 };
    tl.addLabel("scene2_exit")
      .to(
        progExit,
        {
          p: 1,
          duration: 2.2,
          ease: "power1.inOut",
          onUpdate: () => {
            const val = progExit.p;
            const pt = evalBezierCurve(segsScene2Exit, val);
            const tan = evalBezierTangent(segsScene2Exit, val);
            const rot = (Math.atan2(tan.y, tan.x) * 180) / Math.PI;
            if (planeRef.current) {
              gsap.set(planeRef.current, {
                x: pt.x,
                y: pt.y,
                rotation: rot,
                transformOrigin: "center center",
              });
            }
            if (trailPathRef.current) {
              const sub = buildSvgPathFromCurves(segsScene2Exit, val);
              trailPathRef.current.setAttribute("d", dZ + (sub ? " " + sub : ""));
            }
          },
        },
        "scene2_exit",
      );

    // Phase 8: Welcome reveal — the plane carries the journey one scene further while the
    // stage slides HORIZONTALLY into Scene 3 (the Welcome invitation), then the plane
    // lands at its destination pin. The welcome emerges from the right, never from below.
    stageShiftRef.current = 2;
    const landingPoint = { x: 2 * stride + width * 0.5, y: height * 0.16 };
    const exitPt = segExit2.p3;
    const segWelcome: BezierSegment = {
      p0: exitPt,
      p1: {
        x: exitPt.x + (landingPoint.x - exitPt.x) * 0.35,
        y: Math.max(24, Math.min(exitPt.y, landingPoint.y) - height * 0.18),
      },
      p2: {
        x: exitPt.x + (landingPoint.x - exitPt.x) * 0.78,
        y: landingPoint.y - height * 0.04,
      },
      p3: landingPoint,
    };

    tl.addLabel("welcome_transition")
      .to(
        stageRef.current,
        { x: -stride * 2, duration: 1.1, ease: "power2.inOut" },
        "welcome_transition",
      )
      .fromTo(
        welcomeCopyEls,
        { opacity: 0, x: 44 },
        { opacity: 1, x: 0, duration: 0.75, stagger: 0.06, ease: "power2.out" },
        "welcome_transition+=0.2",
      )
      .to(
        landingPinRef.current,
        { opacity: 1, duration: 0.5, ease: "power2.out" },
        "welcome_transition+=0.8",
      );

    const progW = { p: 0 };
    tl.to(
      progW,
      {
        p: 1,
        duration: 1.6,
        ease: "power1.inOut",
        onUpdate: () => {
          const val = progW.p;
          const pt = evalBezierCurve([segWelcome], val);
          const tan = evalBezierTangent([segWelcome], val);
          const rot = (Math.atan2(tan.y, tan.x) * 180) / Math.PI;
          if (planeRef.current) {
            gsap.set(planeRef.current, {
              x: pt.x,
              y: pt.y,
              rotation: rot,
              transformOrigin: "center center",
            });
          }
          if (trailPathRef.current) {
            const sub = buildSvgPathFromCurves([segWelcome], val);
            trailPathRef.current.setAttribute("d", dZ + (sub ? " " + sub : ""));
          }
        },
      },
      "welcome_transition",
    )
      .to(planeRef.current, { rotation: 0, duration: 0.35, ease: "power2.out" })
      .to({}, { duration: 0.7 })
      .to(
        [planeRef.current, landingPinRef.current, trailPathRef.current],
        { opacity: 0, duration: 0.7, ease: "power2.inOut" },
      );

    const handleResize = () => {
      const dimsNow = measureDimensions();
      if (stageShiftRef.current > 0 && stageRef.current) {
        gsap.set(stageRef.current, { x: -dimsNow.stride * stageShiftRef.current });
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      tl.kill();
      window.removeEventListener("resize", handleResize);
    };
  }, [handleSkip, measureDimensions]);

  return (
    <section id="opening" className="opening-section" aria-label="Save the date opening journey">
      <div
        ref={shellRef}
        className="opening-journey-shell"
        data-state={isPlaying ? "playing" : "done"}
        role="dialog"
        aria-label="Wedding invitation animated opening journey"
      >
        <div ref={stageRef} className="opening-journey-stage">
          {/* Scene 1: World Map with Flight Takeoff & Looped Heart Trace */}
          <div className="journey-scene scene-1">
            <div className="map-scene-wrapper">
              <svg
                className="map-scene-svg"
                viewBox="0 0 500 750"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {/* Vintage map grid lines */}
                <g
                  className="map-grid-lines"
                  stroke="oklch(0.582 0.158 29.7 / 12%)"
                  strokeWidth="0.8"
                  strokeDasharray="3 4"
                >
                  <line x1="0" y1="120" x2="500" y2="120" />
                  <line x1="0" y1="240" x2="500" y2="240" />
                  <line x1="0" y1="360" x2="500" y2="360" />
                  <line x1="0" y1="480" x2="500" y2="480" />
                  <line x1="0" y1="600" x2="500" y2="600" />
                  <line x1="120" y1="0" x2="120" y2="750" />
                  <line x1="250" y1="0" x2="250" y2="750" />
                  <line x1="380" y1="0" x2="380" y2="750" />
                </g>

                {/* World map silhouette image */}
                <image
                  href={worldMap}
                  x="20"
                  y="155"
                  width="460"
                  height="230"
                  className="opening-world-map"
                  preserveAspectRatio="xMidYMid meet"
                  opacity="0.82"
                />

                {/* Departure map pin at (70, 645) */}
                <g transform="translate(70, 645)">
                  <ellipse
                    cx="0"
                    cy="18"
                    rx="22"
                    ry="7"
                    fill="none"
                    stroke="var(--burgundy)"
                    strokeWidth="1.5"
                  />
                  <ellipse
                    cx="0"
                    cy="18"
                    rx="13"
                    ry="4"
                    fill="none"
                    stroke="var(--burgundy)"
                    strokeWidth="1.2"
                  />
                  <g transform="translate(-12, -32)">
                    <path
                      d="M 12 0 C 5.4 0 0 5.4 0 12 C 0 21 12 32 12 32 C 12 32 24 21 24 12 C 24 5.4 18.6 0 12 0 Z"
                      fill="var(--burgundy)"
                    />
                    <circle cx="12" cy="12" r="4.5" fill="var(--color-card)" />
                  </g>
                </g>
              </svg>

              {/* Looped heart traced over the world map */}
              <div
                ref={heartWrapRef}
                className="rsvp-heart-stage-wrap"
                style={{ left: "54%", top: "17%", width: "32%", height: `${(145 / 750) * 100}%` }}
              >
                <svg className="rsvp-drawing-svg" viewBox="0 0 160 145" aria-hidden="true">
                  <path
                    ref={drawingPathRef}
                    className="rsvp-drawing-path"
                    d="M 80,24 C 106,2 146,16 146,50 C 146,80 112,108 80,132 C 48,108 14,80 14,50 C 14,16 54,2 80,24 Z"
                  />
                </svg>
                <div ref={popupHeartRef} className="rsvp-popup-heart">
                  <svg className="rsvp-popup-svg" viewBox="0 0 160 145" aria-hidden="true">
                    <path
                      d="M 80,24 C 106,2 146,16 146,50 C 146,80 112,108 80,132 C 48,108 14,80 14,50 C 14,16 54,2 80,24 Z"
                      fill="var(--burgundy)"
                    />
                  </svg>
                  <div className="rsvp-sparkle sp-1">✦</div>
                  <div className="rsvp-sparkle sp-2">✦</div>
                  <div className="rsvp-sparkle sp-3">✨</div>
                  <div className="rsvp-sparkle sp-4">♥</div>
                </div>
              </div>
            </div>
          </div>

          {/* Scene 2: Save the Date Calendar Card */}
          <div className="journey-scene scene-2">
            <div ref={cardRef} className="save-the-date-card-v2">
              <div className="std-header-swash">
                <span className="swash-line left" />
                <h2 className="std-script-title font-script">Save the Date</h2>
                <span className="swash-line right" />
              </div>

              <p className="std-couple-caps label-caps">
                {weddingData.brideName.toUpperCase()} + {weddingData.groomName.toUpperCase()}
              </p>

              <div className="std-calendar-section">
                <span className="calendar-month-title label-caps">FEBRUARY 2027</span>
                <div
                  className="calendar-grid"
                  role="img"
                  aria-label="February 2027 Calendar marking wedding on the 14th"
                >
                  <div className="day-header">S</div>
                  <div className="day-header">M</div>
                  <div className="day-header">T</div>
                  <div className="day-header">W</div>
                  <div className="day-header">T</div>
                  <div className="day-header">F</div>
                  <div className="day-header">S</div>
                  {calendarCells.map((day, idx) => (
                    <div
                      key={idx}
                      className={`calendar-day ${day === 14 ? "highlighted-date" : ""}`}
                    >
                      {day !== null ? day : ""}
                      {day === 14 && (
                        <svg
                          ref={scribbleRef}
                          className="heart-scribble-svg"
                          viewBox="0 0 36 36"
                          aria-hidden="true"
                        >
                          <path
                            d="M 18 30 C 10 24 4 18 4 12 C 4 7 8 4 13 4 C 16 4 18 6 18 6 C 18 6 20 4 23 4 C 28 4 32 7 32 12 C 32 18 26 24 18 30 Z"
                            fill="none"
                            stroke="var(--burgundy)"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeDasharray="2.5 1.5"
                          />
                        </svg>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="std-footer-details">
                <p className="std-date-place label-caps">
                  14.02.2027 | {(weddingData.city.split(",")[0] ?? weddingData.city).toUpperCase()},
                  INDIA
                </p>
                <p className="std-closing-script font-display italic">
                  formal invitation to follow
                </p>
              </div>
            </div>
          </div>

          {/* Scene 3: The Welcome invitation — revealed horizontally as the plane lands */}
          <div className="journey-scene scene-3">
            <div ref={welcomeSceneRef} className="welcome-scene-wrap">
              <WelcomeSection guest={guest} />
              <div
                ref={landingPinRef}
                className="opening-landing-pin"
                style={{ left: "50%", top: "16%" }}
                aria-hidden="true"
              >
                <svg viewBox="0 0 60 54" fill="none" aria-hidden="true">
                  <ellipse
                    cx="30"
                    cy="46"
                    rx="19"
                    ry="6"
                    stroke="var(--burgundy)"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  <g transform="translate(18, 6)">
                    <path
                      d="M 12 0 C 5.4 0 0 5.4 0 12 C 0 21 12 32 12 32 C 12 32 24 21 24 12 C 24 5.4 18.6 0 12 0 Z"
                      fill="var(--burgundy)"
                    />
                    <circle cx="12" cy="12" r="4.5" fill="var(--color-card)" />
                  </g>
                </svg>
              </div>
            </div>
          </div>

          {/* Continuous SVG route traced across the horizontal scenes */}
          <svg className="opening-trail-svg" aria-hidden="true">
            <path ref={trailPathRef} className="trail-dashed-path" d="" />
          </svg>

          {/* Animated Travelling Airplane */}
          <div ref={planeRef} className="travelling-plane" aria-hidden="true">
            <svg width="44" height="44" viewBox="0 0 102 90" fill="none">
              <path
                d={PLANE_SVG_PATH}
                fill="oklch(0.28 0.01 60 / 16%)"
                transform="translate(2, 3)"
              />
              <path d={PLANE_SVG_PATH} fill="var(--burgundy)" />
            </svg>
          </div>

          {/* Falling romantic heart particle shower */}
          {showHeartsShower && <HeartShower />}
        </div>

        {/* Skip button for quick navigation */}
        {isPlaying && (
          <button
            type="button"
            className="opening-skip label-caps"
            onClick={handleSkip}
            aria-label="Skip opening animation"
          >
            Skip
          </button>
        )}
      </div>

      {/* Scroll indicator cue once the animation is finished or skipped */}
      <a
        href="#couple"
        className={`opening-cue${isDone ? " is-visible" : ""}`}
        aria-label="Scroll down to discover the invitation"
      >
        <span className="label-caps">Scroll to discover</span>
        <svg viewBox="0 0 24 14" className="opening-cue-chevron" aria-hidden="true">
          <path
            d="M2 2 L12 12 L22 2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </a>
    </section>
  );
}
