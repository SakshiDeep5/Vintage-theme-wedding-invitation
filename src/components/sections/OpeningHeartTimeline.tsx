import { useState, useRef, useEffect, useCallback } from "react";
import { weddingData, venueData } from "@/data/wedding";
import { Heart, ChevronDown } from "lucide-react";
import openingCity from "@/assets/images/opening_heritage_city_1792056816480.jpg";
import mumbaiLandscape from "@/assets/images/journey_mumbai_landscape_1792056817301.jpg";
import puneMonument from "@/assets/images/journey_pune_monument_1792056818843.jpg";
import mandapStage from "@/assets/images/mandap_floral_stage_1792056817545.jpg";

interface Point {
  x: number;
  y: number;
}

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

export function OpeningHeartTimeline({ onReplay }: { onReplay?: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  // Cinematic 4-stage reveal state:
  // 1 = Blank paper + Monogram fade
  // 2 = "The Story Begins" title + whimsical doodles
  // 3 = Heritage street watercolor + "To Love Laughter & Happily After"
  // 4 = Route emerges with the traveling heart, ready for scroll
  const [stage, setStage] = useState<number>(1);
  const [timelineHeight, setTimelineHeight] = useState<number>(2600);
  const [pathData, setPathData] = useState<string>("");
  const [pathLength, setPathLength] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0.02);
  const [heartPos, setHeartPos] = useState<{ x: number; y: number; angle: number }>({
    x: 180,
    y: 320,
    angle: 90,
  });

  // Stage sequence timer
  useEffect(() => {
    const t1 = setTimeout(() => setStage(2), 900);
    const t2 = setTimeout(() => setStage(3), 1900);
    const t3 = setTimeout(() => setStage(4), 3100);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const skipOpening = () => {
    setStage(4);
  };

  // Build continuous route from real landmark DOM positions
  const updateRoute = useCallback(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    const width = rect.width || 380;
    const height = rect.height || 2600;
    setTimelineHeight(height);

    const getCenter = (id: string, fallbackX: number, fallbackY: number): Point => {
      const el = document.getElementById(id);
      if (!el) return { x: fallbackX, y: fallbackY };
      const elRect = el.getBoundingClientRect();
      return {
        x: elRect.left - rect.left + elRect.width / 2,
        y: elRect.top - rect.top + elRect.height / 2,
      };
    };

    const midX = width / 2;

    // Anchor waypoints mirroring the video reference
    const anchors: Point[] = [
      getCenter("anchor-cover-art", midX, height * 0.16),
      getCenter("anchor-cover-bottom", midX + 15, height * 0.23),
      getCenter("anchor-mumbai-waypoint", width * 0.78, height * 0.33),
      getCenter("anchor-friendship-curve", midX, height * 0.44),
      getCenter("anchor-pune-waypoint", width * 0.22, height * 0.55),
      getCenter("anchor-couple-arch", midX, height * 0.67),
      getCenter("anchor-save-date-peak", midX, height * 0.8),
      getCenter("anchor-calendar-day14", midX - 35, height * 0.88),
    ];

    const d = pointsToSmoothPath(anchors);
    setPathData(d);
  }, []);

  // Compute path total length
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

  // Update heart position along SVG path based on scroll progress
  useEffect(() => {
    const path = pathRef.current;
    if (!path || pathLength === 0) return;

    try {
      const clamped = Math.max(0.002, Math.min(scrollProgress, 0.998));
      const currentDist = clamped * pathLength;
      const pt = path.getPointAtLength(currentDist);
      const aheadDist = Math.min(currentDist + 3, pathLength);
      const ptAhead = path.getPointAtLength(aheadDist);
      const angle = Math.atan2(ptAhead.y - pt.y, ptAhead.x - pt.x) * (180 / Math.PI);

      setHeartPos({ x: pt.x, y: pt.y, angle });
    } catch {
      // ignore
    }
  }, [scrollProgress, pathLength]);

  // Synchronize scroll progress without hijacking
  useEffect(() => {
    updateRoute();

    const handleResize = () => {
      updateRoute();
    };

    window.addEventListener("resize", handleResize);
    const scrollParent = containerRef.current?.closest(".device-screen") as HTMLElement | null;

    const handleScroll = () => {
      // Advance to full invitation on user scroll
      if (stage < 4) {
        setStage(4);
      }

      if (!scrollParent || !containerRef.current) return;
      const containerRect = containerRef.current.getBoundingClientRect();
      const parentRect = scrollParent.getBoundingClientRect();

      const scrolled = parentRect.top - containerRect.top;
      const totalScrollable = containerRect.height - parentRect.height;
      if (totalScrollable <= 0) return;

      const rawProgress = Math.max(0.01, Math.min(scrolled / totalScrollable, 1));
      setScrollProgress(rawProgress);
    };

    if (scrollParent) {
      scrollParent.addEventListener("scroll", handleScroll, { passive: true });
    }

    const timer = setTimeout(updateRoute, 350);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (scrollParent) {
        scrollParent.removeEventListener("scroll", handleScroll);
      }
      clearTimeout(timer);
    };
  }, [updateRoute, stage]);

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-[#FAF7F2] text-[#332a24] font-body selection:bg-gold/20 select-none overflow-hidden"
    >
      {/* Subtle paper grain texture overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-multiply"
        style={{
          backgroundImage: `radial-gradient(#222 0.75px, transparent 0.75px)`,
          backgroundSize: "16px 16px",
        }}
        aria-hidden="true"
      />

      {/* ========================================================= */}
      {/* CONTINUOUS CONNECTING ROUTE & TRAVELING HEART (SVG)       */}
      {/* ========================================================= */}
      <svg
        className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
        style={{ minHeight: `${timelineHeight}px` }}
        aria-hidden="true"
      >
        {/* 1. Underlying Fine Muted Dotted Route */}
        {pathData && stage >= 4 && (
          <path
            ref={pathRef}
            d={pathData}
            fill="none"
            stroke="oklch(0.29 0.025 45 / 0.32)"
            strokeWidth="1.3"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
        )}

        {/* 2. Muted Coral Trail drawn up to the Heart's position */}
        {pathData && pathLength > 0 && stage >= 4 && (
          <path
            d={pathData}
            fill="none"
            stroke="#C24141"
            strokeWidth="1.5"
            strokeDasharray={`${scrollProgress * pathLength} ${pathLength}`}
            strokeDashoffset="0"
            strokeLinecap="round"
            className="opacity-75 transition-all duration-75"
          />
        )}

        {/* 3. The Traveling Red Heart */}
        {heartPos.x > 0 && stage >= 4 && (
          <g
            transform={`translate(${heartPos.x}, ${heartPos.y})`}
            className="transition-transform duration-75 ease-out"
          >
            {/* Soft subtle glow ring */}
            <circle r="7" fill="rgba(194, 65, 65, 0.18)" />

            {/* Restrained Coral-Red Heart Symbol */}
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

      {/* Skip Button during opening stages */}
      {stage < 4 && (
        <button
          onClick={skipOpening}
          className="absolute top-4 right-4 z-30 flex items-center gap-1 rounded-full border border-gold/40 bg-[#FAF7F2]/90 px-3 py-1 text-[11px] font-medium text-[#4A3E38] shadow-xs backdrop-blur-xs transition-opacity hover:bg-gold/15"
          title="Skip intro animation"
        >
          <span>Skip</span>
          <ChevronDown className="h-3 w-3" />
        </button>
      )}

      {/* ========================================================= */}
      {/* SECTION 1: THE STORY BEGINS (Opening Cover)                */}
      {/* ========================================================= */}
      <section
        id="opening-cover"
        className="relative flex min-h-[82svh] flex-col items-center justify-between px-6 pt-9 pb-10 text-center"
      >
        {/* Whimsical Storybook Doodles (Revealed in Stage 2) */}
        <div
          className={`absolute top-12 left-5 pointer-events-none transition-all duration-1000 ${
            stage >= 2 ? "opacity-75 translate-y-0" : "opacity-0 translate-y-2"
          }`}
          aria-hidden="true"
        >
          {/* Airplane doodle with curved dashed contrail */}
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

        {/* Fluffy cloud doodle */}
        <div
          className={`absolute top-8 left-14 pointer-events-none transition-all duration-1000 ${
            stage >= 2 ? "opacity-35" : "opacity-0"
          }`}
          aria-hidden="true"
        >
          <svg
            width="42"
            height="22"
            viewBox="0 0 45 24"
            fill="none"
            stroke="currentColor"
            className="text-[#5C4D44]"
          >
            <path
              d="M8 18 C 5 18, 2 16, 2 13 C 2 10, 5 8, 8 8 C 9 4, 14 2, 20 2 C 26 2, 31 5, 33 9 C 37 8, 42 11, 42 15 C 42 18, 38 21, 35 21 L 8 21 Z"
              strokeWidth="1.1"
              strokeDasharray="2 2"
            />
          </svg>
        </div>

        {/* Flying dove doodle on right */}
        <div
          className={`absolute top-14 right-6 pointer-events-none transition-all duration-1000 ${
            stage >= 2 ? "opacity-75 translate-y-0" : "opacity-0 translate-y-2"
          }`}
          aria-hidden="true"
        >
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

        {/* Delicate palm tree doodle on lower left */}
        <div
          className={`absolute bottom-24 left-3 pointer-events-none transition-all duration-1000 ${
            stage >= 2 ? "opacity-65" : "opacity-0"
          }`}
          aria-hidden="true"
        >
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

        {/* Top Monogram & Heading */}
        <div className="relative z-10 w-full pt-1">
          {/* Stage 1: Minimalist Monogram Crest */}
          <div
            className={`relative mx-auto flex h-20 w-20 items-center justify-center transition-all duration-1000 ${
              stage >= 1 ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 h-full w-full text-gold"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.1"
              aria-hidden="true"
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
            <div className="relative flex flex-col items-center justify-center text-center">
              <span className="font-script text-3xl text-[#3A2E28] font-normal leading-none -mt-1">
                {weddingData.monogram}
              </span>
            </div>
          </div>

          {/* Stage 2: Introductory Heading */}
          <div
            className={`mt-3 flex items-center justify-center gap-2 text-heading transition-all duration-1000 delay-150 ${
              stage >= 2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
          >
            <span className="text-[10px] text-[#C24141]">♥</span>
            <h1 className="font-display tracking-[0.22em] text-[12px] font-semibold uppercase text-[#3A2E28]">
              The Story Begins
            </h1>
            <span className="text-[10px] text-[#C24141]">♥</span>
          </div>
        </div>

        {/* Stage 3: Watercolor Heritage City Street Centerpiece */}
        <div
          id="anchor-cover-art"
          className={`relative my-4 w-full max-w-xs px-2 transition-all duration-1000 ${
            stage >= 3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
          }`}
        >
          <div className="relative overflow-hidden rounded-xl border border-gold/30 shadow-xs">
            <img
              src={openingCity}
              alt="Vintage heritage city street watercolor illustration"
              className="w-full aspect-[16/10] object-cover"
              loading="eager"
            />
            {/* Soft edge fade into warm ivory */}
            <div className="pointer-events-none absolute inset-0 bg-radial from-transparent via-transparent to-[#FAF7F2]/60" />
          </div>
        </div>

        {/* Stage 3/4: Bottom Inscription & Natural Scroll Prompt */}
        <div
          id="anchor-cover-bottom"
          className={`relative z-10 space-y-3 transition-all duration-1000 ${
            stage >= 3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          }`}
        >
          <p className="font-display text-[11px] tracking-[0.24em] font-medium text-[#4A3E38] uppercase">
            To Love Laughter &amp; Happily After
          </p>

          <div className="flex flex-col items-center gap-1 text-[11px] text-muted-foreground pt-1">
            <span className="italic font-display">Scroll to explore our story</span>
            <ChevronDown className="h-3.5 w-3.5 animate-bounce opacity-70" />
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 2: THE HEART TIMELINE (Journey of Two Hearts)      */}
      {/* ========================================================= */}
      <section
        id="journey-timeline"
        className="relative flex min-h-[90svh] flex-col items-center justify-between px-6 pt-8 pb-10 text-center"
      >
        {/* Landmark 1: MUMBAI */}
        <div id="anchor-mumbai-waypoint" className="relative z-10 w-full max-w-sm">
          <div className="relative mx-auto w-full overflow-hidden rounded-xl border border-gold/30 shadow-xs">
            <img
              src={mumbaiLandscape}
              alt="Scenic coastal watercolor of Mumbai"
              className="w-full aspect-[16/9] object-cover"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 bg-radial from-transparent via-transparent to-[#FAF7F2]/50" />
          </div>

          <h2 className="mt-3 font-script text-4xl text-[#3A2E28]">Mumbai</h2>
        </div>

        {/* Quotes & Center Heart Corridor */}
        <div id="anchor-friendship-curve" className="relative my-4 w-full max-w-xs py-3">
          <p className="font-display text-[11px] tracking-[0.16em] uppercase text-[#4A3E38] font-medium">
            &ldquo;Journey of two hearts joined by friendship
          </p>

          {/* Reserved visual breathing corridor for the traveling heart */}
          <div className="my-5 flex h-12 items-center justify-center">
            <span className="text-[10px] tracking-widest text-gold/70 uppercase font-mono">
              · · ·
            </span>
          </div>

          <p className="font-display text-[11px] tracking-[0.16em] uppercase text-[#4A3E38] font-medium">
            now uniting forever in marriage&rdquo;
          </p>
        </div>

        {/* Landmark 2: PUNE */}
        <div id="anchor-pune-waypoint" className="relative z-10 w-full max-w-sm">
          <h2 className="mb-3 font-script text-4xl text-[#3A2E28]">Pune</h2>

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
      </section>

      {/* ========================================================= */}
      {/* SECTION 3: THE COUPLE ANNOUNCEMENT                         */}
      {/* ========================================================= */}
      <section
        id="couple-announcement"
        className="relative flex min-h-[82svh] flex-col items-center justify-between px-6 pt-10 pb-12 text-center"
      >
        {/* Heart Arch Apex */}
        <div
          id="anchor-couple-arch"
          className="relative w-full max-w-xs h-10 flex items-center justify-center"
        >
          <span className="text-[10px] tracking-widest text-gold/70 uppercase font-mono">
            ✦ Two Hearts, One Journey ✦
          </span>
        </div>

        {/* Couple Names & Announcement Inscription */}
        <div className="relative z-10 w-full max-w-sm my-auto">
          {/* Groom's Name */}
          <h2 className="font-script text-5xl md:text-6xl text-[#3A2E28] leading-tight">
            {weddingData.groomName}
          </h2>

          {/* WEDS connector */}
          <div className="my-3 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold/50" />
            <p className="font-display text-xs tracking-[0.3em] uppercase text-[#8B3A3A] font-semibold">
              Weds
            </p>
            <span className="h-px w-8 bg-gold/50" />
          </div>

          {/* Bride's Name */}
          <h2 className="font-script text-5xl md:text-6xl text-[#3A2E28] leading-tight">
            {weddingData.brideName}
          </h2>

          {/* Subtle wedding announcement prose */}
          <div className="mt-8 space-y-1.5 text-[#5C4D44]">
            <p className="font-display text-xs tracking-wider uppercase text-heading font-medium">
              Together with their families
            </p>
            <p className="font-display italic text-sm text-[#4A3E38]">
              cordially invite you to join the occasion
            </p>
            <p className="font-display italic text-sm text-[#4A3E38]">of their joyous commitment</p>
          </div>
        </div>

        {/* Botanical Greenery Framing at Bottom */}
        <div className="relative w-full max-w-sm flex items-end justify-between px-2 pt-6">
          <svg
            width="70"
            height="40"
            viewBox="0 0 90 50"
            fill="none"
            className="text-emerald-900/30"
            aria-hidden="true"
          >
            <circle cx="20" cy="35" r="18" fill="currentColor" />
            <circle cx="45" cy="25" r="22" fill="currentColor" fillOpacity="0.8" />
            <circle cx="70" cy="35" r="16" fill="currentColor" fillOpacity="0.9" />
          </svg>

          <div className="flex flex-col items-center text-[10px] tracking-wider text-muted-foreground uppercase font-display">
            <span>Jaipur, Rajasthan</span>
          </div>

          <svg
            width="70"
            height="40"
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
      </section>

      {/* ========================================================= */}
      {/* SECTION 4: SAVE THE DATE & MANDAP WEDDING STAGE            */}
      {/* ========================================================= */}
      <section
        id="save-the-date"
        className="relative flex min-h-[92svh] flex-col items-center justify-between px-6 pt-8 pb-12 text-center"
      >
        {/* Heart Arrival Landmark */}
        <div
          id="anchor-save-date-peak"
          className="relative w-full max-w-xs flex flex-col items-center justify-center pt-2"
        >
          <h2 className="font-display text-sm tracking-[0.26em] uppercase text-[#3A2E28] font-semibold">
            Save The Date
          </h2>
        </div>

        {/* Minimalist Authentic Calendar Grid (February 2027) */}
        <div className="relative z-10 w-full max-w-xs my-3 bg-white/40 p-4 rounded-xl border border-gold/30 shadow-xs">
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
            <div
              id="anchor-calendar-day14"
              className="relative flex items-center justify-center font-bold"
            >
              <span className="absolute -inset-1 flex items-center justify-center">
                <Heart className="h-6 w-6 fill-[#C24141] text-[#C24141]" />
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

        {/* Wedding Details */}
        <div className="relative z-10 space-y-1 my-2">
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

        {/* Centerpiece: Floral Mandap & Wedding Stage Illustration */}
        <div className="relative w-full max-w-sm mt-3 px-1">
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

        {/* Downward prompt to remaining wedding sections */}
        <div className="relative z-10 mt-6 mb-2">
          <a
            href="#events"
            className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-[#FAF7F2] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#3A2E28] transition-colors hover:bg-gold/20 shadow-xs"
          >
            <span>Wedding Events &amp; Details</span>
            <ChevronDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
