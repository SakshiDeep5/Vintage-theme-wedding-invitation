import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { eventsData, type WeddingEvent } from "@/data/wedding";
import { EventFloralFrame, EventIllustration } from "./EventArtwork";

export function EventSlider({ events = eventsData }: { events?: WeddingEvent[] }) {
  const [index, setIndex] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const event = events[index];
  if (!event) return null;
  const go = (direction: number) => setIndex((current) => (current + direction + events.length) % events.length);
  return (
    <section id="events" className="events-section" aria-label="Wedding Events">
      <div className="event-invitation" role="region" aria-roledescription="carousel" aria-label="Wedding celebrations" tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(e.key === "ArrowRight" ? 1 : -1); }
        }}
        onTouchStart={(e) => { const point = e.touches[0]; if (point) touch.current = { x: point.clientX, y: point.clientY }; }}
        onTouchEnd={(e) => {
          const point = e.changedTouches[0]; const start = touch.current; touch.current = null;
          if (!point || !start) return;
          const dx = point.clientX - start.x; const dy = point.clientY - start.y;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
        }}>
        <EventFloralFrame />
        <div className="event-inner">
          <p className="event-eyebrow">The wedding celebrations</p>
          <div key={index} className="event-slide" role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${events.length}: ${event.name}`}>
            <h2 className="event-title event-reveal">{event.name}</h2>
            <div className="event-art event-reveal"><EventIllustration kind={event.icon} /></div>
            <div className="event-when event-reveal"><p>{event.date}</p><p>{event.time}</p></div>
            <div className="event-where event-reveal"><p>{event.venue}</p></div>
            <div className="event-details event-reveal">
              {event.dressCode && <p className="event-dress">{event.dressCode}</p>}
              {event.notes && <p>{event.notes}</p>}
            </div>
          </div>
          <div className="event-controls">
            <Button type="button" variant="ghost" size="icon" className="event-arrow" aria-label="Previous event" title="Previous event" onClick={() => go(-1)}><ArrowLeft strokeWidth={1.5} /></Button>
            <div className="event-dots" aria-label="Choose an event">
              {events.map((item, i) => <Button type="button" variant="ghost" key={item.name} className="event-dot-button" aria-label={`Show ${item.name}`} aria-pressed={i === index} title={item.name} onClick={() => setIndex(i)}><span className="event-dot" /></Button>)}
            </div>
            <Button type="button" variant="ghost" size="icon" className="event-arrow" aria-label="Next event" title="Next event" onClick={() => go(1)}><ArrowRight strokeWidth={1.5} /></Button>
          </div>
          <p className="sr-only" aria-live="polite" aria-atomic="true">{event.name}, {event.date}, {event.time}, {event.venue}</p>
        </div>
      </div>
    </section>
  );
}