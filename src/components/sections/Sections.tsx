import { useCallback, useState } from "react";
import { contactsData, eventsData, galleryData, storyData, venueData, weddingData, type WeddingEvent } from "@/data/wedding";
import { Heart, Leaf, Mail, MessageCircle, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCountdown } from "@/hooks/useCountdown";
import { Corner, Modal, Reveal, Section, SectionHeading, Sprig } from "@/components/ui/vintage";
import welcomeFrame from "@/assets/welcome-ornate-frame.jpg";
import thankYouCouple from "@/assets/thank-you-couple.png";

export function WelcomeSection({ guest }: { guest: string }) {
  return (
    <section id="welcome" className="welcome-section">
      <div className="welcome-frame">
        <img src={welcomeFrame} alt="" aria-hidden="true" width={736} height={1030} className="welcome-frame-art" />
        <div className="welcome-copy">
        <p className="welcome-greeting font-display italic">Dear {guest},</p>
        <p className="welcome-eyebrow text-burgundy">Together with their families</p>
        <h1 className="welcome-names font-script">
          {weddingData.brideName}
          <span className="welcome-ampersand block font-display italic text-burgundy">&</span>
          {weddingData.groomName}
        </h1>
        <p className="welcome-request font-display italic text-foreground">
          request the honour of your presence at their wedding
        </p>
        <Sprig className="mx-auto w-24" />
        <p className="welcome-date font-display">{weddingData.displayDate}</p>
        <p className="welcome-eyebrow text-burgundy">{weddingData.city}</p>
        <a href="#story" className="welcome-eyebrow text-muted-foreground">
          Scroll to discover ↓
        </a>
        </div>
      </div>
    </section>
  );
}

export function StorySection() {
  const [active, setActive] = useState<(typeof storyData)[number] | null>(null);
  const close = useCallback(() => setActive(null), []);
  return (
    <Section id="story" className="story-section">
      <StoryVine className="story-edge-vine" />
      <Reveal className="story-heading">
        <p className="story-eyebrow">Our Story · Our Forever</p>
        <h2>A Story Written in the Stars</h2>
        <Sprig className="mx-auto mt-2 w-32" />
        <StorySparkles className="story-doodle-sparkles" />
        <StoryStar className="story-doodle-star-heading" />
      </Reveal>
      <div className="story-chapters">
        {storyData.map((m, i) => (
          <Reveal key={m.title} delay={i * 90} className={`story-chapter story-chapter-${i + 1}`}>
            <div className="story-photo-wrap">
              <Button variant="ghost" onClick={() => setActive(m)} className="story-photo-card" aria-label={`Open story: ${m.title}`}>
                <img src={m.photo} alt={m.title} loading="lazy" className="vintage-photo story-photo" />
                <span className="story-chapter-label">Chapter {['I', 'II', 'III'][i]}</span>
                <span className="story-photo-title">
                  {m.title.split(' ').map((word, index) => <span key={index} className={index === 1 ? 'font-script story-script-word' : ''}>{word}{' '}</span>)}
                </span>
              </Button>
              <Leaf className="story-leaf" aria-hidden="true" strokeWidth={1} />
              <StoryFlower className="story-doodle-flower" />
              <StoryHeartScribble className="story-doodle-heart" />
              {i < storyData.length - 1 && <StoryVine className="story-link-vine" />}
            </div>
            {i < storyData.length - 1 && (
              <div className="story-connector" aria-hidden="true">
                <span className="story-handwritten">{i === 0 ? 'next chapter…' : 'our favourite day'}</span>
                <svg viewBox="0 0 200 120" className="story-trail" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <path d="M20 10 C60 20 150 40 130 70 C110 100 40 90 80 115" strokeDasharray="4 3" />
                </svg>
                <Heart className="story-heart" size={20} strokeWidth={1} />
                <StorySparkles className="story-doodle-sparkles-connector" />
              </div>
            )}
          </Reveal>
        ))}
      </div>
      <Modal open={active !== null} onClose={close} label={active?.title ?? "Story photo"}>
        {active && (
          <div className="paper relative p-4 text-center">
            <Button variant="ghost" size="icon" onClick={close} aria-label="Close story photo" className="absolute right-3 top-3 z-10 bg-card text-foreground"><X /></Button>
            <img src={active.photo} alt={active.title} className="vintage-photo max-h-[50svh] w-full object-contain" />
            <p className="story-chapter-label mt-4">{active.date}</p>
            <h3 className="mt-2 text-2xl">{active.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{active.text}</p>
          </div>
        )}
      </Modal>
    </Section>
  );
}

function StoryVine({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 120 180" className={className} fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
      <path d="M15 10 C25 50 45 90 85 165" />
      <g fill="currentColor" fillOpacity="0.2">
        <path d="M18 35 C30 25 40 28 35 38 C28 42 20 40 18 35Z" />
        <path d="M30 65 C48 55 56 62 48 72 C40 75 32 70 30 65Z" />
        <path d="M48 98 C65 88 74 95 66 106 C58 110 50 104 48 98Z" />
        <path d="M68 135 C88 125 96 132 88 144 C80 148 70 142 68 135Z" />
      </g>
      <path d="M30 65 C20 75 15 85 10 95" />
    </svg>
  );
}

function StorySparkles({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 60 40" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" aria-hidden="true">
      <path d="M12 8 L14 14 L20 16 L14 18 L12 24 L10 18 L4 16 L10 14 Z" strokeLinejoin="round" />
      <path d="M38 4 L39.5 8.5 L44 10 L39.5 11.5 L38 16 L36.5 11.5 L32 10 L36.5 8.5 Z" strokeLinejoin="round" />
      <path d="M46 24 C47 27 49 28 52 28 C49 28 47 29 46 32 C45 29 43 28 40 28 C43 28 45 27 46 24 Z" />
      <path d="M26 30 C27.5 31.5 27.5 33 26 34.5 C24.5 33 24.5 31.5 26 30 Z" fill="currentColor" fillOpacity="0.35" stroke="none" />
    </svg>
  );
}

function StoryStar({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3 L13.5 9.5 L20 11 L13.5 12.5 L12 19 L10.5 12.5 L4 11 L10.5 9.5 Z" />
      <path d="M18.5 17.5 C19.3 18.3 20.2 18.5 21 18.4 C20.2 18.7 19.5 19.2 19 20" />
    </svg>
  );
}

function StoryFlower({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 40 44" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" aria-hidden="true">
      <g fill="currentColor" fillOpacity="0.18">
        <path d="M20 6 C23 9 23 13 20 16 C17 13 17 9 20 6Z" />
        <path d="M20 16 C23 19 23 23 20 26 C17 23 17 19 20 16Z" />
        <path d="M10 16 C13 13 17 13 20 16 C17 19 13 19 10 16Z" />
        <path d="M20 16 C23 13 27 13 30 16 C27 19 23 19 20 16Z" />
      </g>
      <circle cx="20" cy="16" r="2.2" fill="currentColor" fillOpacity="0.5" stroke="none" />
      <path d="M20 26 C20 32 18 36 14 40" />
      <path d="M20 30 C24 29 27 27 28 24" />
      <path d="M14 40 C13 38 11.5 37 10 37 C11.5 37 13 38.5 14 40Z" fill="currentColor" fillOpacity="0.4" stroke="none" />
    </svg>
  );
}

function StoryHeartScribble({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 36 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true">
      <path d="M18 28 C8 20 4 14 4 9 C4 5 7 3 10.5 3 C14 3 16.5 5.5 18 8 C19.5 5.5 22 3 25.5 3 C29 3 32 5 32 9 C32 14 28 20 18 28 Z" />
      <path d="M9 9 C10.5 7.5 12.5 7 14 8" strokeDasharray="2 2.4" />
      <path d="M12 13 C14 11 17 10.5 19 12" strokeDasharray="2 2.4" />
    </svg>
  );
}



export function CoupleSection() {
  const people = [
    { name: weddingData.brideName, role: "The Bride", ...weddingData.bride },
    { name: weddingData.groomName, role: "The Groom", ...weddingData.groom },
  ];
  return (
    <Section id="couple">
      <SectionHeading eyebrow="The Couple" title="Two Hearts, One Promise" />
      <div className="grid gap-14 @md:grid-cols-2 @md:gap-10">
        {people.map((p, i) => (
          <Reveal key={p.name} delay={i * 150} className={`text-center ${i === 1 ? "@md:mt-24" : ""}`}>
            <div className="paper relative mx-auto max-w-xs rounded-t-full p-3">
              <img src={p.photo} alt={`Portrait of ${p.name}`} loading="lazy" width={768} height={1024} className="vintage-photo aspect-[3/4] w-full rounded-t-full object-cover object-top" />
            </div>
            <p className="label-caps mt-6 text-gold">{p.role}</p>
            <h3 className="mt-2 font-script text-5xl">{p.name}</h3>
            <p className="mx-auto mt-3 max-w-sm leading-relaxed text-muted-foreground">{p.bio}</p>
            <p className="mt-3 font-display italic">{p.family}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Flower({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 -5 C-9 -16 -15 -6 -8 0 C-18 5 -10 15 -3 9 C0 20 12 12 8 5 C20 3 15 -10 6 -6 C7 -17 -4 -18 0 -5Z" />
      <circle r="3" />
    </g>
  );
}

function Couple({ celebrating = false }: { celebrating?: boolean }) {
  return (
    <g>
      <path d="M59 57 Q54 35 67 31 Q84 25 91 42 L87 61 Q73 74 59 57Z M60 39 Q65 17 80 28 Q95 28 92 43 M65 53 Q73 58 80 52" />
      <path d="M67 68 Q48 77 51 111 L44 163 L94 163 L89 80 Q83 69 78 68 M69 77 L68 134 M52 95 Q32 81 26 58 M27 58 L34 52 M50 108 Q30 101 21 65 M89 88 Q109 103 115 120 M49 163 L41 188 L64 188 L71 165 M81 165 L87 188 L109 188 L95 158" />
      <path d="M131 63 Q121 54 125 42 Q128 27 140 31 Q155 29 158 44 L153 62 Q143 72 131 63 M126 44 Q132 44 136 33 M139 56 Q145 60 150 55" />
      <path d="M135 72 Q124 76 122 105 Q118 136 103 164 Q140 187 187 163 Q162 136 157 105 Q155 82 146 72 M127 34 Q108 38 108 84 Q111 115 102 125 M151 33 Q173 50 177 88 M135 84 L132 132 M122 87 Q107 99 113 120 M155 87 Q176 73 187 52 M159 99 Q182 91 194 57 M111 168 Q124 175 120 188 M161 171 L171 187" />
      {celebrating ? (
        <>
          <path d="M18 37 L34 37 L30 51 L23 51Z M27 51 V59 M183 32 L198 40 L188 51 L181 47Z M184 50 L180 58 M15 24 L11 15 M28 23 L29 12 M191 22 L195 12 M206 31 L214 27" />
          <path d="M94 22 C82 9 101 3 105 15 C111 3 128 12 105 29Z" />
        </>
      ) : (
        <>
          <path d="M97 12 Q125 -4 158 15 M106 9 Q115 18 123 11 M128 10 Q136 23 145 12" />
          <Flower x={117} y={120} scale={0.75} />
          <path d="M113 133 L117 122 L123 133" />
        </>
      )}
    </g>
  );
}

function EventIllustration({ kind }: { kind: WeddingEvent["icon"] }) {
  return (
    <svg viewBox="0 0 220 210" className="event-illustration" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "leaf" && (
        <>
          <ellipse cx="110" cy="111" rx="62" ry="17" />
          <path d="M48 112 Q57 159 110 162 Q163 159 172 112 M75 154 L70 168 Q110 182 151 168 L145 154 M73 107 Q86 67 105 91 Q110 63 130 93 Q150 77 156 111 M97 87 L86 46 Q87 39 94 43 L111 81 M57 179 Q104 194 163 179" />
          <Flower x={38} y={139} />
          <Flower x={181} y={156} />
          <Flower x={158} y={55} />
          <path d="M158 70 Q159 91 180 104 M164 83 Q186 70 186 63 Q167 65 164 83Z M46 96 Q28 80 32 58 Q45 69 46 96Z M55 49 L51 37 M63 44 L68 32" />
        </>
      )}
      {kind === "hand" && (
        <>
          <path d="M66 188 L61 130 Q42 108 39 93 Q37 83 46 83 L62 102 L60 47 Q60 32 68 34 Q74 35 74 47 L78 87 L79 29 Q79 18 87 21 Q94 24 92 39 L93 86 L99 32 Q102 21 109 26 Q115 30 111 45 L108 91 L121 52 Q125 44 131 49 Q137 53 131 67 L120 117 Q119 145 112 161 L111 190Z" />
          <path d="M74 182 L108 181 M72 171 L111 171 M76 131 Q96 109 109 132 Q98 153 76 131Z M81 132 Q96 120 103 132 Q96 142 81 132Z M65 105 Q78 103 86 112 M95 100 Q108 98 118 108 M65 56 L75 55 M79 45 L92 46 M97 52 L110 54 M117 68 L129 72" />
          <Flower x={95} y={132} scale={0.45} />
          <Flower x={161} y={70} />
          <Flower x={163} y={155} scale={0.8} />
          <path d="M153 175 Q175 132 163 85 M165 113 Q187 101 188 90 Q170 94 165 113Z M164 133 Q141 120 145 112 Q160 115 164 133Z" />
        </>
      )}
      {kind === "music" && (
        <>
          <g transform="translate(0 9) rotate(-4 110 110)">
            <Couple celebrating />
          </g>
          <path d="M15 111 V90 L32 86 V105 M15 111 Q5 107 7 115 Q14 122 15 111 M32 105 Q23 102 24 110 Q30 116 32 105 M190 117 V97 L209 94 V110 M190 117 Q181 115 181 121 Q189 127 190 117 M209 110 Q199 108 200 115 Q208 123 209 110" />
        </>
      )}
      {kind === "rings" && <Couple />}
      {kind === "glass" && (
        <>
          <Couple celebrating />
          <path d="M23 13 Q39 3 50 11 M171 12 Q184 2 202 12" />
          <Flower x={43} y={16} scale={0.6} />
          <Flower x={180} y={16} scale={0.6} />
        </>
      )}
      <path d="M36 201 Q110 193 183 201" strokeWidth="1.2" />
    </svg>
  );
}

export function EventsSection() {
  const [idx, setIdx] = useState(0);
  const [touchX, setTouchX] = useState<number | null>(null);
  const n = eventsData.length;
  const go = useCallback((i: number) => setIdx(((i % n) + n) % n), [n]);
  const e = eventsData[idx];
  return (
    <Section id="events">
      <div
        className="events-card"
        role="region"
        aria-roledescription="carousel"
        aria-label="Wedding events"
        tabIndex={0}
        onKeyDown={(k) => { if (k.key === "ArrowRight") go(idx + 1); if (k.key === "ArrowLeft") go(idx - 1); }}
        onTouchStart={(t) => {
          const touch = t.touches[0];
          if (touch) setTouchX(touch.clientX);
        }}
        onTouchEnd={(t) => {
          if (touchX === null) return;
          const touch = t.changedTouches[0];
          if (touch) {
            const d = touch.clientX - touchX;
            if (Math.abs(d) > 45) go(idx + (d < 0 ? 1 : -1));
          }
          setTouchX(null);
        }}
      >
        <FloralFrame />
        {e && (
          <div key={idx} className="events-slide" aria-live="polite">
            <p className="events-eyebrow ev-step" style={{ animationDelay: "0ms" }}>The Wedding Celebrations</p>
            <div className="events-illus ev-step" style={{ animationDelay: "60ms" }}><EventIllustration kind={e.icon} /></div>
            <h3 className="events-title ev-step" style={{ animationDelay: "200ms" }}>{e.name}</h3>
            <p className="events-when ev-step" style={{ animationDelay: "340ms" }}>{e.date} · {e.time}</p>
            <p className="events-venue ev-step" style={{ animationDelay: "480ms" }}>{e.venue}<br /><span>{venueData.name}, {weddingData.city}</span></p>
            {(e.dressCode || e.notes) && (
              <p className="events-note ev-step" style={{ animationDelay: "620ms" }}>
                {e.dressCode && <strong>Dress code: {e.dressCode}. </strong>}{e.notes}
              </p>
            )}
          </div>
        )}
        <div className="events-nav">
          <button aria-label="Previous event" onClick={() => go(idx - 1)}>‹</button>
          {eventsData.map((ev, i) => (
            <button key={ev.name} aria-label={`Show ${ev.name}`} aria-current={i === idx} className={`events-dot${i === idx ? " is-active" : ""}`} onClick={() => go(i)} />
          ))}
          <button aria-label="Next event" onClick={() => go(idx + 1)}>›</button>
        </div>
      </div>
    </Section>
  );
}

function FloralFrame() {
  const flower = (x: number, y: number, k: string) => (
    <g key={k} transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx="0" cy="-5" rx="3.2" ry="5" transform={`rotate(${r})`} />)}
      <circle r="1.8" />
    </g>
  );
  const pts: [number, number][] = [];
  for (let x = 40; x <= 280; x += 40) { pts.push([x, 14], [x, 466]); }
  for (let y = 60; y <= 420; y += 45) { pts.push([14, y], [306, y]); }
  return (
    <svg className="events-frame" viewBox="0 0 320 480" preserveAspectRatio="none" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <path d="M24 24 Q160 4 296 24 Q316 240 296 456 Q160 476 24 456 Q4 240 24 24Z" />
        <path d="M30 30 C70 22 110 38 160 28 C210 18 250 36 290 30 M30 450 C70 458 110 442 160 452 C210 462 250 444 290 450 M30 30 C22 120 38 200 28 240 C18 300 36 380 30 450 M290 30 C298 120 282 200 292 240 C302 300 284 380 290 450" />
        {pts.map(([x, y], i) => <path key={i} d={`M${x - 8} ${y + 6} q4 -10 8 -6 M${x + 8} ${y - 6} q-4 10 -8 6`} />)}
      </g>
      <g fill="currentColor" fillOpacity="0.85">
        {pts.map(([x, y], i) => flower(x, y, `f${i}`))}
        {flower(20, 20, "c1")}{flower(300, 20, "c2")}{flower(20, 460, "c3")}{flower(300, 460, "c4")}
      </g>
    </svg>
  );
}

function calendarUrl() {
  const start = new Date(weddingData.weddingDate);
  const end = new Date(start.getTime() + 5 * 3600000);
  const f = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: `Wedding of ${weddingData.brideName} & ${weddingData.groomName}`,
    dates: `${f(start)}/${f(end)}`,
    location: `${venueData.name}, ${venueData.address}`,
  });
  return `https://calendar.google.com/calendar/render?${p}`;
}

export function CountdownSection() {
  const t = useCountdown(weddingData.weddingDate);
  return (
    <section id="date" className="invitation-paper-band border-y border-gold/30 px-5 py-20 @md:py-28">
      <SectionHeading eyebrow="Save the Date" title={weddingData.displayDate} />
      <Reveal className="mx-auto max-w-2xl text-center">
        {t?.done ? (
          <p className="font-script text-5xl">Today, we celebrate!</p>
        ) : (
          <div className="grid grid-cols-4 gap-3 @md:gap-6" aria-live="polite">
            {(["days", "hours", "minutes", "seconds"] as const).map((k) => (
              <div key={k} className="paper frame-fine py-6">
                <div className="font-display text-4xl tabular-nums @md:text-6xl">{t ? String(t[k]).padStart(2, "0") : "--"}</div>
                <div className="label-caps mt-1 text-[0.55rem] text-muted-foreground @md:text-xs">{k}</div>
              </div>
            ))}
          </div>
        )}
        <a href={calendarUrl()} target="_blank" rel="noreferrer" className="label-caps mt-10 inline-block bg-gold px-8 py-4 text-noir transition-colors hover:bg-gold-light">
          Add to calendar
        </a>
      </Reveal>
    </section>
  );
}

export function GallerySection() {
  const [idx, setIdx] = useState<number | null>(null);
  const close = useCallback(() => setIdx(null), []);
  const n = galleryData.length;
  const go = (d: number) => setIdx((i) => (i === null ? i : (i + d + n) % n));
  return (
    <Section id="gallery" className="max-w-6xl">
      <SectionHeading eyebrow="Our Album" title="Moments We Keep" />
      <div className="columns-2 gap-4 @md:columns-3 @md:gap-6">
        {galleryData.map((g, i) => (
          <Reveal key={i} delay={(i % 3) * 120} className={`mb-4 break-inside-avoid @md:mb-6 ${i % 3 === 1 ? "@md:mt-10" : ""}`}>
            <button onClick={() => setIdx(i)} className="paper block w-full p-2 pb-8 text-left transition-transform hover:-rotate-1" aria-label={`Open photo: ${g.caption}`}>
              <img src={g.src} alt={g.alt} loading="lazy" className="vintage-photo w-full" />
              <span className="mt-2 block text-center font-display italic text-muted-foreground">{g.caption}</span>
            </button>
          </Reveal>
        ))}
      </div>
      <Modal open={idx !== null} onClose={close} label="Photo viewer">
        {idx !== null && (
          <div
            className="paper p-3 pb-4"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") go(1);
              if (e.key === "ArrowLeft") go(-1);
            }}
          >
            <img src={galleryData[idx]!.src} alt={galleryData[idx]!.alt} className="vintage-photo max-h-[70vh] w-full object-contain" />
            <div className="mt-3 flex items-center justify-between">
              <button onClick={() => go(-1)} className="label-caps px-3 py-2 hover:text-gold">← Prev</button>
              <span className="font-display italic">{galleryData[idx]!.caption}</span>
              <button onClick={() => go(1)} className="label-caps px-3 py-2 hover:text-gold">Next →</button>
            </div>
            <button onClick={close} className="label-caps mx-auto mt-2 block text-muted-foreground hover:text-gold">Close</button>
          </div>
        )}
      </Modal>
    </Section>
  );
}

export function VenueSection() {
  const q = encodeURIComponent(venueData.mapQuery);
  return (
    <Section id="venue">
      <SectionHeading eyebrow="Venue & Travel" title={venueData.name} />
      <div className="grid gap-8 @md:grid-cols-5">
        <Reveal className="paper p-3 @md:col-span-3">
          <iframe title="Venue map" src={`https://maps.google.com/maps?q=${q}&z=14&output=embed`} loading="lazy" className="aspect-[4/3] h-full w-full border-0 grayscale-[40%] sepia-[20%]" />
        </Reveal>
        <Reveal delay={150} className="@md:col-span-2">
          <p className="font-display text-2xl">{venueData.address}</p>
          <p className="label-caps mt-3 text-burgundy">{weddingData.displayDate} · {venueData.time}</p>
          <a href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noreferrer" className="label-caps mt-6 inline-block border border-gold px-6 py-3 text-gold transition-colors hover:bg-gold hover:text-noir">
            Get directions
          </a>
          <dl className="mt-8 space-y-4 border-t border-gold/50 pt-6">
            {venueData.details.map((d) => (
              <div key={d.label}>
                <dt className="label-caps text-gold">{d.label}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{d.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}

export function RSVPSection({ guest }: { guest: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [attending, setAttending] = useState<"yes" | "no" | "">("");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending" || status === "done") return;
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    if (!name) return setError("Please share your name.");
    if (!attending) return setError("Please let us know if you can attend.");
    const count = Number(fd.get("count"));
    if (attending === "yes" && (!count || count < 1 || count > 10)) return setError("Please enter between 1 and 10 guests.");
    setError("");
    setStatus("sending");
    // Demo only: responses are not saved anywhere yet.
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("done");
  };

  const field = "w-full border-0 border-b border-gold bg-transparent px-1 py-2 font-body focus:border-gold focus:outline-none focus:ring-0";

  return (
    <Section id="rsvp" className="max-w-2xl">
      <SectionHeading eyebrow="Kindly Reply" title="Will You Join Us?" />
      <Reveal className="paper frame-fine relative px-8 py-12 @md:px-14">
        {status === "done" ? (
          <div className="py-10 text-center">
            <p className="font-script text-5xl">Thank you</p>
            <p className="mt-4 text-muted-foreground">
              {attending === "yes" ? "We can't wait to celebrate with you." : "You'll be missed — thank you for letting us know."}
            </p>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-7">
            <label className="block">
              <span className="label-caps text-gold">Your name *</span>
              <input name="name" defaultValue={guest === "Guest" ? "" : guest} className={field} autoComplete="name" />
            </label>
            <fieldset>
              <legend className="label-caps text-gold">Attendance *</legend>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {[["yes", "Joyfully accept"], ["no", "Regretfully decline"]].map(([v, l]) => (
                  <button
                    type="button"
                    key={v}
                    aria-pressed={attending === v}
                    onClick={() => setAttending(v as "yes" | "no")}
                    className={`border px-3 py-3 font-display text-lg italic transition-colors ${attending === v ? "border-gold bg-gold text-noir" : "border-gold/60 hover:border-gold"}`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </fieldset>
            {attending === "yes" && (
              <div className="grid gap-7 @sm:grid-cols-2">
                <label className="block">
                  <span className="label-caps text-gold">Number of guests *</span>
                  <input name="count" type="number" min={1} max={10} defaultValue={1} className={field} />
                </label>
                <label className="block">
                  <span className="label-caps text-gold">Meal preference</span>
                  <select name="meal" className={field}>
                    <option>Vegetarian</option>
                    <option>Jain</option>
                    <option>Vegan</option>
                    <option>Non-vegetarian</option>
                  </select>
                </label>
              </div>
            )}
            <label className="block">
              <span className="label-caps text-gold">A note for the couple</span>
              <textarea name="message" rows={3} className={field} />
            </label>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <button disabled={status === "sending"} className="label-caps w-full bg-gold py-4 text-noir transition-colors hover:bg-gold-light disabled:opacity-60">
              {status === "sending" ? "Sending…" : "Send RSVP"}
            </button>
            <p className="text-center text-xs italic text-muted-foreground">Preview mode — responses are not saved yet.</p>
          </form>
        )}
      </Reveal>
    </Section>
  );
}

export function ContactSection() {
  const iconCls = "flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 text-gold transition-colors hover:bg-gold hover:text-noir";
  return (
    <Section id="contact" className="max-w-4xl">
      <SectionHeading eyebrow="Get in Touch" title="Need Help? Reach Us" />
      <div className="grid gap-6 @md:grid-cols-3 @md:gap-8">
        {contactsData.map((c, i) => (
          <Reveal key={c.side} delay={i * 120} className="paper frame-fine h-full px-8 py-10 text-center">
            <p className="label-caps text-burgundy">{c.side}</p>
            <h3 className="mt-2 font-display text-2xl italic">{c.name}</h3>
            <p className="mt-2 font-body text-sm tracking-wide text-muted-foreground">{c.phone}</p>
            <Sprig className="mx-auto mt-4 w-20" />
            <div className="mt-5 flex items-center justify-center gap-3">
              <a href={`tel:${c.phone.replace(/\s/g, "")}`} aria-label={`Call ${c.name}`} className={iconCls}>
                <Phone size={16} strokeWidth={1.5} />
              </a>
              <a href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${c.name}`} className={iconCls}>
                <MessageCircle size={16} strokeWidth={1.5} />
              </a>
              <a href={`mailto:${c.email}`} aria-label={`Email ${c.name}`} className={iconCls}>
                <Mail size={16} strokeWidth={1.5} />
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function ThankYouSection() {
  const date = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date(weddingData.weddingDate)).replaceAll("/", ".");
  return (
    <section id="thanks" className="thank-you-section" aria-labelledby="thank-you-title">
      <Reveal className="thank-you-composition">
        <p className="thank-you-intro">we can’t wait to celebrate with you</p>
        <div className="thank-you-lettering">
          <h2 id="thank-you-title" className="thank-you-title"><span>Thank</span><span>You!</span></h2>
          <Heart className="thank-you-heart thank-you-heart-accent" aria-hidden="true" strokeWidth={1.6} />
          <Heart className="thank-you-heart thank-you-heart-ink" aria-hidden="true" strokeWidth={1.2} />
        </div>
        <p className="thank-you-note">See<br />you<br />soon!<Heart aria-hidden="true" strokeWidth={1.3} /></p>
        <img src={thankYouCouple} alt="Hand-drawn bride and groom holding hands, surrounded by hearts and flowers" width={1024} height={1024} loading="lazy" className="thank-you-art" />
        <p className="thank-you-names">{weddingData.brideName} & {weddingData.groomName}</p>
        <p className="thank-you-date">{date}</p>
      </Reveal>
    </section>
  );
}
