import { useState, useRef, useEffect, useCallback } from "react";
import { weddingData, venueData } from "@/data/wedding";
import {
  Play,
  Pause,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Heart,
} from "lucide-react";
import openingCity from "@/assets/images/opening_heritage_city_1792056816480.jpg";
import mumbaiLandscape from "@/assets/images/journey_mumbai_landscape_1792056817301.jpg";
import puneMonument from "@/assets/images/journey_pune_monument_1792056818843.jpg";
import mandapStage from "@/assets/images/mandap_floral_stage_1792056817545.jpg";
import couplePortrait from "@/assets/couple1.jpg";

interface Point {
  x: number;
  y: number;
}

// Catmull-Rom spline to smooth cubic bezier conversion
function pointsToSmoothPath(points: Point[]): string {
  if (points.length < 2) return "";
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i === 0 ? 0 : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;

    const cp1x = p1.x + (p2.x - p0.x) / 5;
    const cp1y = p1.y + (p2.y - p0.y) / 5;

    const cp2x = p2.x - (p3.x - p1.x) / 5;
    const cp2y = p2.y - (p3.y - p1.y) / 5;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

const SCENES = [
  { id: "scene-1", title: "Cover", milestone: 0.08 },
  { id: "scene-2", title: "Journey", milestone: 0.32 },
  { id: "scene-3", title: "Couple", milestone: 0.54 },
  { id: "scene-4", title: "Announcement", milestone: 0.76 },
  { id: "scene-5", title: "Save the Date", milestone: 1.0 },
] as const;

const TOTAL_SCENES = 5;
const ANIMATION_DURATION = 24000; // 24 seconds for the complete journey

export function HorizontalHeartTimeline() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  const [sceneWidth, setSceneWidth] = useState<number>(380);
  const [sceneHeight, setSceneHeight] = useState<number>(720);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);
  const [activeScene, setActiveScene] = useState<number>(0);
  const [pathData, setPathData] = useState<string>("");
  const [pathLength, setPathLength] = useState<number>(0);
  const [heartPos, setHeartPos] = useState<{ x: number; y: number; angle: number }>({
    x: 190,
    y: 420,
    angle: 0,
  });

  const progressRef = useRef<number>(0);
  const lastTimeRef = useRef<number | null>(null);
  const animFrameRef = useRef<number | null>(null);

  // Measure viewport dimensions and construct the horizontal SVG curve
  const updateGeometry = useCallback(() => {
    if (!viewportRef.current) return;
    const w = viewportRef.current.clientWidth || 380;
    const h = viewportRef.current.clientHeight || 720;
    setSceneWidth(w);
    setSceneHeight(h);

    // 5-scene horizontal waypoints
    // Scene 1: [0, W] — Cover
    // Scene 2: [W, 2W] — Journey (Mumbai to Pune)
    // Scene 3: [2W, 3W] — Couple Introduction
    // Scene 4: [3W, 4W] — Wedding Announcement
    // Scene 5: [4W, 5W] — Save the Date & Mandap
    const anchors: Point[] = [
      // Scene 1: Starts below cover illustration
      { x: 0.5 * w, y: h * 0.55 },
      { x: 0.88 * w, y: h * 0.62 },

      // Scene 2: Enters past Mumbai, loops through center quote, exits past Pune
      { x: 1.15 * w, y: h * 0.35 },
      { x: 1.5 * w, y: h * 0.48 },
      { x: 1.82 * w, y: h * 0.62 },

      // Scene 3: Swoops up in a high arch over the couple names
      { x: 2.18 * w, y: h * 0.28 },
      { x: 2.5 * w, y: h * 0.16 },
      { x: 2.84 * w, y: h * 0.42 },

      // Scene 4: Curves across the family announcement
      { x: 3.16 * w, y: h * 0.32 },
      { x: 3.5 * w, y: h * 0.45 },
      { x: 3.84 * w, y: h * 0.3 },

      // Scene 5: Arches up over SAVE THE DATE and lands on calendar Day 14
      { x: 4.18 * w, y: h * 0.18 },
      { x: 4.5 * w, y: h * 0.12 },
      { x: 4.38 * w, y: h * 0.35 },
    ];

    const d = pointsToSmoothPath(anchors);
    setPathData(d);
  }, []);

  // Update total length of the continuous SVG path
  useEffect(() => {
    if (pathRef.current) {
      try {
        const len = pathRef.current.getTotalLength();
        setPathLength(len);
      } catch {
        // ignore
      }
    }
  }, [pathData]);

  // Keep progress in sync and compute heart position along the curve
  const updateHeartFromProgress = useCallback(
    (p: number) => {
      progressRef.current = p;
      setProgress(p);

      // Determine active scene (0 to 4)
      const currentSceneIndex = Math.min(
        TOTAL_SCENES - 1,
        Math.max(0, Math.floor(p * TOTAL_SCENES)),
      );
      setActiveScene(currentSceneIndex);

      const path = pathRef.current;
      if (!path || pathLength === 0) return;

      try {
        const clampedP = Math.max(0.001, Math.min(p, 0.999));
        const currentDist = clampedP * pathLength;
        const pt = path.getPointAtLength(currentDist);
        const aheadDist = Math.min(currentDist + 4, pathLength);
        const ptAhead = path.getPointAtLength(aheadDist);
        const angle = Math.atan2(ptAhead.y - pt.y, ptAhead.x - pt.x) * (180 / Math.PI);

        setHeartPos({ x: pt.x, y: pt.y, angle });
      } catch {
        // ignore
      }
    },
    [pathLength],
  );

  // Automatic timed horizontal heart animation (completely decoupled from scrolling!)
  useEffect(() => {
    if (!isPlaying) {
      lastTimeRef.current = null;
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      return;
    }

    const step = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }
      const delta = now - lastTimeRef.current;
      lastTimeRef.current = now;

      const increment = delta / ANIMATION_DURATION;
      const nextProgress = progressRef.current + increment;

      if (nextProgress >= 1) {
        updateHeartFromProgress(1);
        setIsPlaying(false);
      } else {
        updateHeartFromProgress(nextProgress);
        animFrameRef.current = requestAnimationFrame(step);
      }
    };

    animFrameRef.current = requestAnimationFrame(step);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, updateHeartFromProgress]);

  // Initialize and track resize
  useEffect(() => {
    updateGeometry();
    const handleResize = () => updateGeometry();
    window.addEventListener("resize", handleResize);

    const timer = setTimeout(updateGeometry, 300);

    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(timer);
    };
  }, [updateGeometry]);

  // Manual navigation helpers
  const goToMilestone = (milestone: number) => {
    setIsPlaying(false);
    updateHeartFromProgress(milestone);
  };

  const handleNext = () => {
    const nextIdx = Math.min(TOTAL_SCENES - 1, activeScene + 1);
    goToMilestone(SCENES[nextIdx].milestone);
  };

  const handlePrev = () => {
    const prevIdx = Math.max(0, activeScene - 1);
    goToMilestone(SCENES[prevIdx].milestone);
  };

  const handleReplay = () => {
    progressRef.current = 0;
    updateHeartFromProgress(0);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    if (!isPlaying && progress >= 1) {
      handleReplay();
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  // Compute camera translation so the camera smoothly tracks the traveling heart
  // Clamped between 0 and (TOTAL_SCENES - 1) * sceneWidth
  const maxCameraX = (TOTAL_SCENES - 1) * sceneWidth;
  const targetCameraX = Math.max(0, Math.min(heartPos.x - sceneWidth / 2, maxCameraX));

  return (
    <div className="relative w-full overflow-hidden bg-[#FAF7F2] text-[#332A24] font-body select-none">
      {/* Paper texture overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.035] mix-blend-multiply"
        style={{
          backgroundImage: `radial-gradient(#222 0.75px, transparent 0.75px)`,
          backgroundSize: "16px 16px",
        }}
        aria-hidden="true"
      />

      {/* ========================================================= */}
      {/* TOP TIMELINE CONTROLLER BAR                               */}
      {/* ========================================================= */}
      <div className="relative z-30 flex items-center justify-between border-b border-gold/30 bg-[#FAF7F2]/95 px-3 py-2 backdrop-blur-xs">
        {/* Scene progress dots */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5">
          {SCENES.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => goToMilestone(s.milestone)}
              className={`flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-all ${
                activeScene === idx
                  ? "bg-burgundy text-ivory font-semibold shadow-xs scale-102"
                  : "bg-parchment/60 text-[#5C4D44] hover:bg-gold/15"
              }`}
            >
              <span>{idx + 1}.</span>
              <span className="hidden @sm:inline">{s.title}</span>
            </button>
          ))}
        </div>

        {/* Play/Pause & Replay controls */}
        <div className="flex items-center gap-1.5 shrink-0 ml-2">
          <button
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause timeline" : "Play timeline"}
            className="flex items-center gap-1 rounded-full border border-gold/40 px-2 py-1 text-[11px] font-medium text-[#4A3E38] hover:bg-gold/20 transition-colors"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3 w-3 fill-burgundy text-burgundy" />
                <span className="hidden @sm:inline">Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3 fill-gold text-gold" />
                <span className="hidden @sm:inline">Play</span>
              </>
            )}
          </button>

          <button
            onClick={handleReplay}
            aria-label="Replay animation"
            className="rounded-full border border-gold/40 p-1 text-[#4A3E38] hover:bg-gold/20 transition-colors"
            title="Replay from beginning"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Thin horizontal progress bar */}
      <div className="relative z-30 h-0.5 w-full bg-gold/20">
        <div
          className="h-full bg-gradient-to-r from-gold via-red-500 to-burgundy transition-all duration-75"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </div>

      {/* ========================================================= */}
      {/* HORIZONTAL VIEWPORT (Camera window that follows the heart)*/}
      {/* ========================================================= */}
      <div ref={viewportRef} className="relative h-[720px] w-full overflow-hidden">
        {/* Scrolling horizontal canvas containing all 5 scenes */}
        <div
          className="relative flex h-full transition-transform duration-300 ease-out will-change-transform"
          style={{
            width: `${TOTAL_SCENES * 100}%`,
            transform: `translate3d(-${targetCameraX}px, 0, 0)`,
          }}
        >
          {/* Continuous SVG Canvas overlaying the entire 5-scene horizontal track */}
          <svg
            className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            {/* 1. Underlying continuous dashed connecting route */}
            {pathData && (
              <path
                ref={pathRef}
                d={pathData}
                fill="none"
                stroke="oklch(0.29 0.025 45 / 0.35)"
                strokeWidth="1.4"
                strokeDasharray="4 4"
                strokeLinecap="round"
              />
            )}

            {/* 2. Muted coral-red route drawn behind the traveling heart */}
            {pathData && pathLength > 0 && (
              <path
                d={pathData}
                fill="none"
                stroke="#C24141"
                strokeWidth="1.8"
                strokeDasharray={`${progress * pathLength} ${pathLength}`}
                strokeDashoffset="0"
                strokeLinecap="round"
                className="opacity-75 transition-all duration-75"
              />
            )}

            {/* 3. The Traveling Red Heart (Moves horizontally across all 5 scenes!) */}
            {heartPos.x > 0 && (
              <g
                transform={`translate(${heartPos.x}, ${heartPos.y})`}
                className="transition-transform duration-75 ease-out"
              >
                {/* Gentle pulsing aura */}
                <circle r="7" fill="rgba(194, 65, 65, 0.2)" />

                {/* Restrained elegant red heart */}
                <g transform={`rotate(${heartPos.angle * 0.15}) scale(0.7)`}>
                  <path
                    d="M0 -6 C -5 -11 -12 -6 -12 0 C -12 6 -2 12 0 16 C 2 12 12 6 12 0 C 12 -6 5 -11 0 -6 Z"
                    fill="#C24141"
                    stroke="#991B1B"
                    strokeWidth="0.8"
                  />
                </g>
              </g>
            )}
          </svg>

          {/* ===================================================== */}
          {/* SCENE 1 — OPENING INVITATION (Cover)                  */}
          {/* ===================================================== */}
          <div
            className="relative flex h-full flex-col items-center justify-between px-6 pt-9 pb-12 text-center shrink-0"
            style={{ width: `${sceneWidth}px` }}
          >
            {/* Whimsical Storybook Doodles */}
            <div className="absolute top-12 left-5 pointer-events-none opacity-75">
              <svg
                width="68"
                height="48"
                viewBox="0 0 100 70"
                fill="none"
                stroke="currentColor"
                className="text-[#5C4D44]"
              >
                <path d="M10 55 C 30 50, 45 40, 60 25" strokeDasharray="3 3" strokeWidth="1.2" />
                <g transform="translate(56, 14) rotate(-28) scale(0.65)">
                  <path
                    d="M10 20 L40 18 L28 4 L34 4 L50 18 L68 18 C72 18 75 20 75 22 C75 24 72 26 68 26 L50 26 L34 40 L28 40 L40 26 L10 24 Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </g>
              </svg>
            </div>

            <div className="absolute top-14 right-6 pointer-events-none opacity-75">
              <svg
                width="36"
                height="32"
                viewBox="0 0 40 36"
                fill="none"
                stroke="currentColor"
                className="text-[#5C4D44]"
              >
                <path
                  d="M8 22 C 14 18, 20 10, 26 4 C 26 12, 30 16, 36 18 C 28 20, 24 26, 22 32 C 20 26, 16 23, 8 22 Z"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <circle cx="28" cy="8" r="1" fill="currentColor" />
              </svg>
            </div>

            <div className="absolute bottom-24 left-3 pointer-events-none opacity-65">
              <svg
                width="40"
                height="58"
                viewBox="0 0 50 80"
                fill="none"
                stroke="currentColor"
                className="text-[#5C4D44]"
              >
                <path d="M25 80 Q 23 45, 27 25" strokeWidth="1.6" />
                <path d="M27 25 Q 12 18, 2 30" strokeWidth="1.2" />
                <path d="M27 25 Q 15 8, 5 12" strokeWidth="1.2" />
                <path d="M27 25 Q 26 4, 27 0" strokeWidth="1.2" />
                <path d="M27 25 Q 38 8, 48 14" strokeWidth="1.2" />
                <path d="M27 25 Q 40 22, 48 35" strokeWidth="1.2" />
              </svg>
            </div>

            {/* Monogram & Heading */}
            <div className="relative z-10 w-full pt-2">
              <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
                <svg
                  viewBox="0 0 100 100"
                  className="absolute inset-0 h-full w-full text-gold"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.1"
                >
                  <circle cx="50" cy="50" r="42" strokeDasharray="3 3" opacity="0.6" />
                  <circle cx="50" cy="50" r="38" strokeWidth="0.9" />
                  <g fill="currentColor" fillOpacity="0.2">
                    <path d="M16 48 C 13 41, 18 37, 22 43 C 20 46, 17 48, 16 48 Z" />
                    <path d="M19 38 C 17 31, 23 29, 26 35 C 24 38, 21 39, 19 38 Z" />
                    <path d="M84 48 C 87 41, 82 37, 78 43 C 80 46, 83 48, 84 48 Z" />
                    <path d="M81 38 C 83 31, 77 29, 74 35 C 76 38, 79 39, 81 38 Z" />
                  </g>
                </svg>
                <span className="font-script text-3xl text-[#3A2E28] -mt-1">
                  {weddingData.monogram}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-center gap-2">
                <span className="text-[10px] text-[#C24141]">♥</span>
                <h1 className="font-display tracking-[0.22em] text-[12px] font-semibold uppercase text-[#3A2E28]">
                  The Story Begins
                </h1>
                <span className="text-[10px] text-[#C24141]">♥</span>
              </div>
            </div>

            {/* Watercolor Heritage Street Artwork */}
            <div className="relative my-3 w-full max-w-xs px-2">
              <div className="relative overflow-hidden rounded-xl border border-gold/30 shadow-xs">
                <img
                  src={openingCity}
                  alt="Vintage heritage city street watercolor illustration"
                  className="w-full aspect-[16/10] object-cover"
                  loading="eager"
                />
                <div className="pointer-events-none absolute inset-0 bg-radial from-transparent via-transparent to-[#FAF7F2]/60" />
              </div>
            </div>

            {/* Inscription */}
            <div className="relative z-10 space-y-2">
              <p className="font-display text-[11px] tracking-[0.24em] font-medium text-[#4A3E38] uppercase">
                To Love Laughter &amp; Happily After
              </p>
              <p className="text-[11px] text-muted-foreground italic font-display">
                Follow the heart as our story unfolds →
              </p>
            </div>
          </div>

          {/* ===================================================== */}
          {/* SCENE 2 — WEDDING INTRODUCTION (Mumbai to Pune)       */}
          {/* ===================================================== */}
          <div
            className="relative flex h-full flex-col items-center justify-between px-6 pt-9 pb-12 text-center shrink-0"
            style={{ width: `${sceneWidth}px` }}
          >
            {/* Mumbai Landmark */}
            <div className="relative z-10 w-full max-w-xs">
              <div className="relative mx-auto w-full overflow-hidden rounded-xl border border-gold/30 shadow-xs">
                <img
                  src={mumbaiLandscape}
                  alt="Scenic coastal watercolor of Mumbai"
                  className="w-full aspect-[16/9] object-cover"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-radial from-transparent via-transparent to-[#FAF7F2]/50" />
              </div>
              <h2 className="mt-2 font-script text-4xl text-[#3A2E28]">Mumbai</h2>
            </div>

            {/* Middle Connecting Quote */}
            <div className="relative my-2 w-full max-w-xs py-2">
              <p className="font-display text-[11px] tracking-[0.16em] uppercase text-[#4A3E38] font-medium">
                &ldquo;Journey of two hearts joined by friendship
              </p>
              <div className="my-3 flex h-8 items-center justify-center">
                <span className="text-[10px] tracking-widest text-gold/70 uppercase font-mono">
                  · · ·
                </span>
              </div>
              <p className="font-display text-[11px] tracking-[0.16em] uppercase text-[#4A3E38] font-medium">
                now uniting forever in marriage&rdquo;
              </p>
            </div>

            {/* Pune Landmark */}
            <div className="relative z-10 w-full max-w-xs">
              <h2 className="mb-2 font-script text-4xl text-[#3A2E28]">Pune</h2>
              <div className="relative mx-auto w-full overflow-hidden rounded-xl border border-gold/30 shadow-xs">
                <img
                  src={puneMonument}
                  alt="Watercolor illustration of Shaniwar Wada, Pune"
                  className="w-full aspect-[16/9] object-cover"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-radial from-transparent via-transparent to-[#FAF7F2]/50" />
              </div>
            </div>
          </div>

          {/* ===================================================== */}
          {/* SCENE 3 — COUPLE INTRODUCTION                         */}
          {/* ===================================================== */}
          <div
            className="relative flex h-full flex-col items-center justify-between px-6 pt-9 pb-12 text-center shrink-0"
            style={{ width: `${sceneWidth}px` }}
          >
            <div className="relative z-10 w-full pt-1">
              <p className="font-display text-[11px] tracking-[0.24em] uppercase text-heading font-semibold">
                Two Hearts, One Promise
              </p>
            </div>

            {/* Couple Names Focal Point */}
            <div className="relative z-10 w-full max-w-xs my-auto space-y-1">
              <h2 className="font-script text-5xl md:text-6xl text-[#3A2E28] leading-tight">
                {weddingData.groomName}
              </h2>

              <div className="my-2 flex items-center justify-center gap-3">
                <span className="h-px w-8 bg-gold/50" />
                <p className="font-display text-xs tracking-[0.3em] uppercase text-[#8B3A3A] font-semibold">
                  Weds
                </p>
                <span className="h-px w-8 bg-gold/50" />
              </div>

              <h2 className="font-script text-5xl md:text-6xl text-[#3A2E28] leading-tight">
                {weddingData.brideName}
              </h2>
            </div>

            {/* Couple portrait card */}
            <div className="relative my-3 w-48 mx-auto">
              <div className="relative overflow-hidden rounded-t-full border border-gold/40 p-2 bg-card/40 shadow-xs">
                <img
                  src={couplePortrait}
                  alt="Aarohi and Vihaan"
                  className="w-full aspect-[3/4] object-cover rounded-t-full"
                  loading="lazy"
                />
              </div>
            </div>

            <p className="relative z-10 max-w-xs text-xs italic font-display text-[#5C4D44] leading-relaxed">
              &ldquo;{weddingData.blessing}&rdquo;
            </p>
          </div>

          {/* ===================================================== */}
          {/* SCENE 4 — WEDDING ANNOUNCEMENT                         */}
          {/* ===================================================== */}
          <div
            className="relative flex h-full flex-col items-center justify-between px-6 pt-9 pb-12 text-center shrink-0"
            style={{ width: `${sceneWidth}px` }}
          >
            <div className="relative z-10 w-full pt-2">
              <p className="font-display text-[11px] tracking-[0.24em] uppercase text-heading font-semibold">
                Together With Their Families
              </p>
            </div>

            {/* Families & Announcement Prose */}
            <div className="relative z-10 w-full max-w-xs my-auto space-y-4">
              <div className="space-y-1 text-xs font-display italic text-[#4A3E38]">
                <p>{weddingData.bride.family}</p>
                <p className="text-[10px] text-gold uppercase not-italic tracking-widest font-mono">
                  &amp;
                </p>
                <p>{weddingData.groom.family}</p>
              </div>

              <div className="h-px w-20 bg-gold/40 mx-auto" />

              <p className="font-display italic text-sm text-[#4A3E38] leading-relaxed">
                cordially invite you to share in the celebration of love, laughter, and lifelong
                commitment
              </p>

              <div className="space-y-1 pt-2">
                <p className="font-display text-sm tracking-wider uppercase text-[#3A2E28] font-semibold">
                  {weddingData.displayDate}
                </p>
                <p className="font-display text-xs text-[#8B3A3A] font-medium">
                  {venueData.name}, {weddingData.city}
                </p>
              </div>
            </div>

            {/* Botanical corner bushes */}
            <div className="relative w-full max-w-xs flex items-end justify-between px-2 pt-4">
              <svg
                width="60"
                height="35"
                viewBox="0 0 90 50"
                fill="none"
                className="text-emerald-900/30"
                aria-hidden="true"
              >
                <circle cx="20" cy="35" r="18" fill="currentColor" />
                <circle cx="45" cy="25" r="22" fill="currentColor" fillOpacity="0.8" />
                <circle cx="70" cy="35" r="16" fill="currentColor" fillOpacity="0.9" />
              </svg>
              <span className="text-[10px] tracking-wider text-muted-foreground uppercase font-display">
                Jaipur, Rajasthan
              </span>
              <svg
                width="60"
                height="35"
                viewBox="0 0 90 50"
                fill="none"
                className="text-emerald-900/30"
                aria-hidden="true"
              >
                <circle cx="20" cy="35" r="16" fill="currentColor" fillOpacity="0.9" />
                <circle cx="45" cy="25" r="22" fill="currentColor" fillOpacity="0.8" />
                <circle cx="70" cy="35" r="18" fill="currentColor" />
              </svg>
            </div>
          </div>

          {/* ===================================================== */}
          {/* SCENE 5 — SAVE THE DATE & MANDAP STAGE                */}
          {/* ===================================================== */}
          <div
            className="relative flex h-full flex-col items-center justify-between px-6 pt-9 pb-12 text-center shrink-0"
            style={{ width: `${sceneWidth}px` }}
          >
            {/* Header */}
            <div className="relative z-10 w-full pt-1">
              <h2 className="font-display text-sm tracking-[0.26em] uppercase text-[#3A2E28] font-semibold">
                Save The Date
              </h2>
            </div>

            {/* Calendar Grid for February 2027 */}
            <div className="relative z-10 w-full max-w-xs my-2 bg-white/40 p-4 rounded-xl border border-gold/30 shadow-xs">
              <div className="grid grid-cols-7 gap-1 text-[11px] font-display text-[#5C4D44] mb-2 border-b border-gold/20 pb-1 font-semibold">
                <span>S</span>
                <span>M</span>
                <span>T</span>
                <span>W</span>
                <span>T</span>
                <span>F</span>
                <span>S</span>
              </div>

              <div className="grid grid-cols-7 gap-y-2 text-xs font-display text-[#3A2E28]">
                <span className="text-transparent">0</span>
                <span>1</span>
                <span>2</span>
                <span>3</span>
                <span>4</span>
                <span>5</span>
                <span>6</span>

                <span>7</span>
                <span>8</span>
                <span>9</span>
                <span>10</span>
                <span>11</span>
                <span>12</span>
                <span>13</span>

                {/* DAY 14: THE WEDDING DAY DESTINATION */}
                <div className="relative flex items-center justify-center font-bold">
                  <span
                    className={`absolute -inset-1 flex items-center justify-center transition-transform ${progress > 0.88 ? "scale-110" : "scale-100"}`}
                  >
                    <Heart
                      className={`h-6 w-6 fill-[#C24141] text-[#C24141] ${progress > 0.88 ? "animate-pulse" : ""}`}
                    />
                  </span>
                  <span className="relative z-10 text-[11px] text-white font-bold">14</span>
                </div>

                <span>15</span>
                <span>16</span>
                <span>17</span>
                <span>18</span>
                <span>19</span>
                <span>20</span>

                <span>21</span>
                <span>22</span>
                <span>23</span>
                <span>24</span>
                <span>25</span>
                <span>26</span>
                <span>27</span>

                <span>28</span>
                <span className="text-transparent">.</span>
                <span className="text-transparent">.</span>
                <span className="text-transparent">.</span>
                <span className="text-transparent">.</span>
                <span className="text-transparent">.</span>
                <span className="text-transparent">.</span>
              </div>

              <div className="mt-3 pt-2 border-t border-gold/20">
                <p className="font-display text-xs tracking-widest uppercase text-heading font-semibold">
                  February 2027
                </p>
              </div>
            </div>

            {/* Wedding Ceremony Details */}
            <div className="relative z-10 space-y-1">
              <p className="font-display text-sm tracking-[0.2em] uppercase text-[#3A2E28] font-semibold">
                Wedding Ceremony
              </p>
              <p className="font-display italic text-xs text-[#5C4D44]">
                6:00 PM onwards · Followed by Reception
              </p>
              <p className="font-display text-xs text-[#8B3A3A] font-medium">
                {venueData.name}, {weddingData.city}
              </p>
            </div>

            {/* Mandap Illustration */}
            <div className="relative w-full max-w-xs px-2">
              <div className="relative overflow-hidden rounded-xl border border-gold/30 shadow-xs">
                <img
                  src={mandapStage}
                  alt="Watercolor Indian wedding mandap ceremony stage"
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-radial from-transparent via-transparent to-[#FAF7F2]/50" />
              </div>
            </div>

            {/* Scroll Down Prompt to Full Website */}
            <div className="relative z-10 pt-2">
              <a
                href="#events"
                className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-[#FAF7F2] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#3A2E28] transition-colors hover:bg-gold/20 shadow-xs"
              >
                <span>Wedding Events &amp; Details</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* BOTTOM MANUAL NAVIGATION CONTROLS                         */}
      {/* ========================================================= */}
      <div className="relative z-30 flex items-center justify-between border-t border-gold/30 bg-[#FAF7F2]/95 px-4 py-2 text-xs text-[#4A3E38] backdrop-blur-xs">
        <button
          onClick={handlePrev}
          disabled={activeScene === 0}
          aria-label="Previous scene"
          className="flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium hover:bg-gold/15 disabled:opacity-30 transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Prev</span>
        </button>

        <div className="flex items-center gap-1.5">
          <Heart className="h-3 w-3 fill-[#C24141] text-[#C24141]" />
          <span className="font-display font-medium">
            Scene {activeScene + 1} of {TOTAL_SCENES}: {SCENES[activeScene].title}
          </span>
        </div>

        <button
          onClick={handleNext}
          disabled={activeScene === TOTAL_SCENES - 1}
          aria-label="Next scene"
          className="flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium hover:bg-gold/15 disabled:opacity-30 transition-colors"
        >
          <span>Next</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
