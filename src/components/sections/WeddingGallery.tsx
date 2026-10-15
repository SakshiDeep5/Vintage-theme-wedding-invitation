import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Camera, ChevronLeft, ChevronRight, Coffee, Heart, Pause, Play, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/vintage";
import { galleryData, weddingData } from "@/data/wedding";

const heartOutline =
  "M160 34 C145 19 124 19 113 25 C102 15 83 20 77 30 C60 24 46 34 45 46 C29 45 20 59 24 71 C11 78 10 93 17 103 C6 115 10 130 18 137 C9 151 15 167 25 173 C20 189 30 203 41 207 C40 223 51 234 63 237 C64 253 77 264 90 266 C97 283 114 290 126 297 C138 308 149 315 160 321 C171 315 182 308 194 297 C206 290 223 283 230 266 C243 264 256 253 257 237 C269 234 280 223 279 207 C290 203 300 189 295 173 C305 167 311 151 302 137 C310 130 314 115 303 103 C310 93 309 78 296 71 C300 59 291 45 275 46 C274 34 260 24 243 30 C237 20 218 15 207 25 C196 19 175 19 160 34 Z";

function AlbumBow({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 54"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M48 18 C30 0 4 5 7 17 C10 30 33 25 48 18 M52 18 C70 0 96 5 93 17 C90 30 67 25 52 18 M46 18 C29 8 13 10 14 17 C16 23 35 21 46 18 M54 18 C71 8 87 10 86 17 C84 23 65 21 54 18 M46 17 Q50 13 54 17 L54 22 Q50 25 46 22 Z M47 23 Q39 39 28 49 L39 44 L43 51 Q45 33 50 24 M53 23 Q61 39 72 49 L61 44 L57 51 Q55 33 50 24" />
    </svg>
  );
}

export function WeddingGallery() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const section = useRef<HTMLElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const clipId = useId().replaceAll(":", "");
  const photo = galleryData[index];
  const go = useCallback(
    (step: number) =>
      setIndex((current) => (current + step + galleryData.length) % galleryData.length),
    [],
  );
  const close = useCallback(() => setExpanded(false), []);

  useEffect(() => {
    const node = section.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry?.isIntersecting ?? false),
      { threshold: 0.35 },
    );
    observer.observe(node);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!playing || !visible || expanded) return;
    const timer = window.setInterval(() => go(1), 5000);
    return () => window.clearInterval(timer);
  }, [playing, visible, expanded, index, go]);

  if (!photo) return null;
  return (
    <section ref={section} id="gallery" className="album-section" aria-labelledby="album-title">
      <p className="album-eyebrow">Memories</p>
      <h2 id="album-title" className="album-title">
        Our Album
      </h2>
      <div
        className="album-carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label="Our album"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            go(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
        onTouchStart={(event) => {
          const point = event.touches[0];
          if (point) touch.current = { x: point.clientX, y: point.clientY };
        }}
        onTouchEnd={(event) => {
          const point = event.changedTouches[0];
          const start = touch.current;
          touch.current = null;
          if (!point || !start) return;
          const dx = point.clientX - start.x;
          const dy = point.clientY - start.y;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
        }}
      >
        <div className="album-composition">
          <Button
            variant="ghost"
            className="album-photo-button"
            aria-label={`Open photo: ${photo.caption}`}
            onClick={() => setExpanded(true)}
          >
            <svg viewBox="0 0 320 332" className="album-photo" role="img" aria-label={photo.alt}>
              <defs>
                <clipPath id={clipId}>
                  <path d={heartOutline} />
                </clipPath>
              </defs>
              <image
                key={photo.src}
                href={photo.src}
                width="320"
                height="332"
                preserveAspectRatio="xMidYMid slice"
                clipPath={`url(#${clipId})`}
                className="album-image vintage-photo"
              />
              <path
                d={heartOutline}
                className="album-photo-outline"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </Button>
          <AlbumBow className="album-bow" />
          <Heart className="album-doodle album-heart" strokeWidth={1.2} aria-hidden="true" />
          <Coffee className="album-doodle album-coffee" strokeWidth={1.2} aria-hidden="true" />
          <Camera className="album-doodle album-camera" strokeWidth={1.2} aria-hidden="true" />
          <div className="album-calendar" aria-hidden="true">
            <span>FEB</span>
            <strong>14</strong>
            <span>{new Date(weddingData.weddingDate).getUTCFullYear()}</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="album-play"
            onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? "Pause album slideshow" : "Play album slideshow"}
            title={playing ? "Pause slideshow" : "Play slideshow"}
          >
            {playing ? <Pause /> : <Play />}
          </Button>
        </div>
        <div className="album-navigation">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => go(-1)}
            aria-label="Previous album photo"
          >
            <ChevronLeft />
          </Button>
          <div className="album-dots">
            {galleryData.map((item, position) => (
              <Button
                key={position}
                variant="ghost"
                className="album-dot"
                aria-label={`Show photo: ${item.caption}`}
                aria-current={position === index ? "true" : undefined}
                onClick={() => setIndex(position)}
              >
                <span />
              </Button>
            ))}
          </div>
          <Button variant="ghost" size="icon" onClick={() => go(1)} aria-label="Next album photo">
            <ChevronRight />
          </Button>
        </div>
        <AlbumBow className="album-caption-bow" />
        <p key={index} className="album-caption" aria-live={playing ? "off" : "polite"}>
          {photo.caption}
        </p>
      </div>
      <Modal open={expanded} onClose={close} label="Photo viewer">
        <div className="paper album-viewer">
          <Button
            variant="ghost"
            size="icon"
            className="album-close"
            onClick={close}
            aria-label="Close photo viewer"
          >
            <X />
          </Button>
          <img src={photo.src} alt={photo.alt} className="vintage-photo album-full-photo" />
          <div className="album-viewer-navigation">
            <Button variant="ghost" size="icon" onClick={() => go(-1)} aria-label="Previous photo">
              <ChevronLeft />
            </Button>
            <p>{photo.caption}</p>
            <Button variant="ghost" size="icon" onClick={() => go(1)} aria-label="Next photo">
              <ChevronRight />
            </Button>
          </div>
        </div>
      </Modal>
    </section>
  );
}
