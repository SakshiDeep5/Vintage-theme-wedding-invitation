import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { eventsData, venueData, weddingData } from "@/data/wedding";
import { EventBotanicalFrame } from "./EventBotanicalFrame";
import haldi from "@/assets/event-haldi.png";
import mehendi from "@/assets/event-mehendi.png";
import sangeet from "@/assets/event-sangeet.png";
import wedding from "@/assets/event-wedding.png";
import reception from "@/assets/event-reception.png";
const illustrations = {
  leaf: haldi,
  hand: mehendi,
  music: sangeet,
  rings: wedding,
  glass: reception,
};

export function WeddingEvents() {
  const [selected, setSelected] = useState(0);
  const [displayed, setDisplayed] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    if (selected === displayed) {
      setLeaving(false);
      return;
    }
    setLeaving(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(
      () => {
        setDisplayed(selected);
        setLeaving(false);
      },
      reduced ? 0 : 160,
    );
    return () => window.clearTimeout(timer);
  }, [selected, displayed]);
  const go = (index: number) => setSelected((index + eventsData.length) % eventsData.length);
  const event = eventsData[displayed];
  if (!event) return null;
  return (
    <section id="events" className="events-section">
      <div
        className="events-carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label="Wedding events"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            setSelected(
              (i) => (i + (e.key === "ArrowRight" ? 1 : eventsData.length - 1)) % eventsData.length,
            );
          }
        }}
        onTouchStart={(e) => {
          const t = e.touches[0];
          if (t) touch.current = { x: t.clientX, y: t.clientY };
        }}
        onTouchEnd={(e) => {
          const t = e.changedTouches[0];
          const start = touch.current;
          touch.current = null;
          if (!t || !start) return;
          const dx = t.clientX - start.x;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(t.clientY - start.y))
            go(selected + (dx < 0 ? 1 : -1));
        }}
      >
        <div className="events-card">
          <EventBotanicalFrame />
          <div
            key={displayed}
            className={`events-slide${leaving ? " is-leaving" : ""}`}
            aria-live="polite"
            aria-atomic="true"
          >
            <p className="events-eyebrow">The Wedding Celebrations</p>
            <div className="events-illus">
              <img
                src={illustrations[event.icon]}
                alt=""
                loading="lazy"
                width={512}
                height={512}
                className="event-illustration"
              />
            </div>
            <h3 className="events-title">{event.name}</h3>
            <p className="events-when">
              {event.date} <span>· {event.time}</span>
            </p>
            <p className="events-venue">
              {event.venue}
              <span>
                {venueData.name}, {weddingData.city}
              </span>
            </p>
            <p className="events-note">
              {event.dressCode && <strong>Dress code: {event.dressCode}. </strong>}
              {event.notes}
            </p>
          </div>
        </div>
        <div className="events-nav">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Previous event"
            onClick={() => go(selected - 1)}
          >
            <ChevronLeft />
          </Button>
          <div className="events-dots">
            {eventsData.map((e, i) => (
              <Button
                key={e.name}
                variant="ghost"
                size="icon"
                aria-label={`Show ${e.name}`}
                aria-current={i === selected ? "true" : undefined}
                className={`events-dot${i === selected ? " is-active" : ""}`}
                onClick={() => go(i)}
              >
                <span />
              </Button>
            ))}
          </div>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Next event"
            onClick={() => go(selected + 1)}
          >
            <ChevronRight />
          </Button>
        </div>
      </div>
    </section>
  );
}
