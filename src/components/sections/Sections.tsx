import { useCallback, useMemo, useState, type CSSProperties } from "react";
import { contactsData, eventsData, storyData, venueData, weddingData } from "@/data/wedding";
import { Heart, Leaf, Mail, MessageCircle, Phone, Play, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Corner, Modal, Reveal, Section, SectionHeading, Sprig } from "@/components/ui/vintage";
import welcomeFrame from "@/assets/welcome-ornate-frame.jpg";
import thankYouCouple from "@/assets/thank-you-couple.png";
import cuteRsvpCouple from "@/assets/cute-rsvp-couple.jpg";

export function WelcomeSection({
  guest,
  onWatchVideo,
}: {
  guest: string;
  onWatchVideo?: () => void;
}) {
  return (
    <section id="welcome" className="welcome-section">
      <div className="welcome-frame">
        <img
          src={welcomeFrame}
          alt=""
          aria-hidden="true"
          width={736}
          height={1030}
          className="welcome-frame-art"
        />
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

          {onWatchVideo && (
            <div className="mt-2 mb-2">
              <button
                type="button"
                onClick={onWatchVideo}
                className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-gold/15 px-3 py-1 font-body text-xs font-medium text-espresso transition-all hover:border-gold hover:bg-gold/30 hover:scale-105 active:scale-95"
              >
                <Play className="h-3 w-3 fill-gold text-gold" />
                <span>Watch Animated Video</span>
              </button>
            </div>
          )}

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
              <Button
                variant="ghost"
                onClick={() => setActive(m)}
                className="story-photo-card"
                aria-label={`Open story: ${m.title}`}
              >
                <img
                  src={m.photo}
                  alt={m.title}
                  loading="lazy"
                  className="vintage-photo story-photo"
                />
                <span className="story-chapter-label">Chapter {["I", "II", "III"][i]}</span>
                <span className="story-photo-title">
                  {m.title.split(" ").map((word, index) => (
                    <span
                      key={index}
                      className={index === 1 ? "font-script story-script-word" : ""}
                    >
                      {word}{" "}
                    </span>
                  ))}
                </span>
              </Button>
              <Leaf className="story-leaf" aria-hidden="true" strokeWidth={1} />
              <StoryFlower className="story-doodle-flower" />
              <StoryHeartScribble className="story-doodle-heart" />
              {i < storyData.length - 1 && <StoryVine className="story-link-vine" />}
            </div>
            {i < storyData.length - 1 && (
              <div className="story-connector" aria-hidden="true">
                <span className="story-handwritten">
                  {i === 0 ? "next chapter…" : "our favourite day"}
                </span>
                <svg
                  viewBox="0 0 200 120"
                  className="story-trail"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                >
                  <path
                    d="M20 10 C60 20 150 40 130 70 C110 100 40 90 80 115"
                    strokeDasharray="4 3"
                  />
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
            <Button
              variant="ghost"
              size="icon"
              onClick={close}
              aria-label="Close story photo"
              className="absolute right-3 top-3 z-10 bg-card text-foreground"
            >
              <X />
            </Button>
            <img
              src={active.photo}
              alt={active.title}
              className="vintage-photo max-h-[50svh] w-full object-contain"
            />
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
    <svg
      viewBox="0 0 120 180"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      aria-hidden="true"
    >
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
    <svg
      viewBox="0 0 60 40"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M12 8 L14 14 L20 16 L14 18 L12 24 L10 18 L4 16 L10 14 Z" strokeLinejoin="round" />
      <path
        d="M38 4 L39.5 8.5 L44 10 L39.5 11.5 L38 16 L36.5 11.5 L32 10 L36.5 8.5 Z"
        strokeLinejoin="round"
      />
      <path d="M46 24 C47 27 49 28 52 28 C49 28 47 29 46 32 C45 29 43 28 40 28 C43 28 45 27 46 24 Z" />
      <path
        d="M26 30 C27.5 31.5 27.5 33 26 34.5 C24.5 33 24.5 31.5 26 30 Z"
        fill="currentColor"
        fillOpacity="0.35"
        stroke="none"
      />
    </svg>
  );
}

function StoryStar({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3 L13.5 9.5 L20 11 L13.5 12.5 L12 19 L10.5 12.5 L4 11 L10.5 9.5 Z" />
      <path d="M18.5 17.5 C19.3 18.3 20.2 18.5 21 18.4 C20.2 18.7 19.5 19.2 19 20" />
    </svg>
  );
}

function StoryFlower({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 40 44"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <g fill="currentColor" fillOpacity="0.18">
        <path d="M20 6 C23 9 23 13 20 16 C17 13 17 9 20 6Z" />
        <path d="M20 16 C23 19 23 23 20 26 C17 23 17 19 20 16Z" />
        <path d="M10 16 C13 13 17 13 20 16 C17 19 13 19 10 16Z" />
        <path d="M20 16 C23 13 27 13 30 16 C27 19 23 19 20 16Z" />
      </g>
      <circle cx="20" cy="16" r="2.2" fill="currentColor" fillOpacity="0.5" stroke="none" />
      <path d="M20 26 C20 32 18 36 14 40" />
      <path d="M20 30 C24 29 27 27 28 24" />
      <path
        d="M14 40 C13 38 11.5 37 10 37 C11.5 37 13 38.5 14 40Z"
        fill="currentColor"
        fillOpacity="0.4"
        stroke="none"
      />
    </svg>
  );
}

function StoryHeartScribble({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 36 32"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      aria-hidden="true"
    >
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
          <Reveal
            key={p.name}
            delay={i * 150}
            className={`text-center ${i === 1 ? "@md:mt-24" : ""}`}
          >
            <div className="paper relative mx-auto max-w-xs rounded-t-full p-3">
              <img
                src={p.photo}
                alt={`Portrait of ${p.name}`}
                loading="lazy"
                width={768}
                height={1024}
                className="vintage-photo aspect-[3/4] w-full rounded-t-full object-cover object-top"
              />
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

export { WeddingEvents as EventsSection } from "./WeddingEvents";

export { WeddingCountdown as CountdownSection } from "./WeddingCountdown";

export { WeddingGallery as GallerySection } from "./WeddingGallery";

export function VenueSection() {
  const q = encodeURIComponent(venueData.mapQuery);
  return (
    <Section id="venue">
      <SectionHeading eyebrow="Venue & Travel" title={venueData.name} />
      <div className="grid gap-8 @md:grid-cols-5">
        <Reveal className="paper p-3 @md:col-span-3">
          <iframe
            title="Venue map"
            src={`https://maps.google.com/maps?q=${q}&z=14&output=embed`}
            loading="lazy"
            className="aspect-[4/3] h-full w-full border-0 grayscale-[40%] sepia-[20%]"
          />
        </Reveal>
        <Reveal delay={150} className="@md:col-span-2">
          <p className="font-display text-2xl">{venueData.address}</p>
          <p className="label-caps mt-3 text-burgundy">
            {weddingData.displayDate} · {venueData.time}
          </p>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${q}`}
            target="_blank"
            rel="noreferrer"
            className="label-caps mt-6 inline-block border border-gold px-6 py-3 text-gold transition-colors hover:bg-gold hover:text-noir"
          >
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

const HEART_EMOJIS = ["❤️", "💖", "💕", "💓", "💗", "💝", "✨", "🥰", "💞"];

function RsvpHeartEmojiPopups({ burstKey }: { burstKey: number }) {
  const particles = useMemo(() => {
    return Array.from({ length: 36 }, (_, i) => {
      const emoji = HEART_EMOJIS[i % HEART_EMOJIS.length];
      const left = (((i * 13.7) % 88) + 6 + (Math.random() - 0.5) * 6).toFixed(1);
      const delay = (i * 0.04 + Math.random() * 0.05).toFixed(2);
      const duration = (2.0 + Math.random() * 1.0).toFixed(2);
      const drift = Math.floor((Math.random() - 0.5) * 90);
      const scale = (0.85 + Math.random() * 0.8).toFixed(2);
      const rot = Math.floor((Math.random() - 0.5) * 80);
      const size = 18 + (i % 5) * 5;
      return { id: `${burstKey}-${i}`, emoji, left, delay, duration, drift, scale, rot, size };
    });
  }, [burstKey]);

  return (
    <div className="rsvp-heart-emoji-overlay" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="rsvp-heart-emoji-item"
          style={
            {
              left: `${p.left}%`,
              fontSize: `${p.size}px`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              "--drift-x": `${p.drift}px`,
              "--rot-deg": `${p.rot}deg`,
              "--target-scale": p.scale,
            } as CSSProperties
          }
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}

export function RSVPSection({ guest }: { guest: string }) {
  const [accepted, setAccepted] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const handleAccept = () => {
    setAccepted(true);
    setBurstKey((k) => k + 1);
  };

  return (
    <Section id="rsvp" className="rsvp-section">
      <Reveal className="rsvp-canvas-wrapper">
        {/* Animated heart emojis popping up on accept */}
        {accepted && <RsvpHeartEmojiPopups burstKey={burstKey} />}

        {/* Cute Illustrated RSVP Couple drawn directly on the continuous paper canvas */}
        <div className="rsvp-illustration-wrap">
          <img
            src={cuteRsvpCouple}
            alt="Cute illustrated bride and groom holding an invitation letter"
            width={736}
            height={1040}
            loading="lazy"
            className="rsvp-couple-image"
          />
        </div>

        {/* Action button & thank you message area directly below the couple image on the canvas */}
        <div className="rsvp-interactive-container">
          {!accepted ? (
            <div className="rsvp-actions-unconfirmed">
              <p className="rsvp-guest-invitation">
                Dear{" "}
                <span className="font-display italic text-burgundy font-semibold">{guest}</span>, we
                would be overjoyed to have you celebrate our special day with us!
              </p>
              <button
                type="button"
                className="rsvp-accept-button"
                onClick={handleAccept}
                aria-label="Accept wedding invitation"
              >
                <span className="rsvp-btn-label">Accept Invitation</span>
                <span className="rsvp-btn-heart-icon" aria-hidden="true">
                  ♥
                </span>
              </button>
            </div>
          ) : (
            <div className="rsvp-thanks-card">
              <p className="rsvp-thanks-header font-script">Thank you!</p>
              <p className="rsvp-thanks-body">
                We can't wait to celebrate with you{guest !== "Guest" ? `, ${guest}` : ""}! 💕
              </p>
              <p className="rsvp-thanks-date font-display">
                Sunday, 14 February 2027 · Jaipur, India
              </p>
              <div className="rsvp-confirmed-badge">
                <span>✓ Invitation Accepted</span>
              </div>
              <button
                type="button"
                className="rsvp-send-love-button"
                onClick={() => setBurstKey((k) => k + 1)}
              >
                Send more love 💖
              </button>
            </div>
          )}
        </div>
      </Reveal>
    </Section>
  );
}

export function ContactSection() {
  const iconCls =
    "flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 text-gold transition-colors hover:bg-gold hover:text-noir";
  return (
    <Section id="contact" className="max-w-4xl">
      <SectionHeading eyebrow="Get in Touch" title="Need Help? Reach Us" />
      <div className="grid gap-6 @md:grid-cols-3 @md:gap-8">
        {contactsData.map((c, i) => (
          <Reveal
            key={c.side}
            delay={i * 120}
            className="paper frame-fine h-full px-8 py-10 text-center"
          >
            <p className="label-caps text-burgundy">{c.side}</p>
            <h3 className="mt-2 font-display text-2xl italic">{c.name}</h3>
            <p className="mt-2 font-body text-sm tracking-wide text-muted-foreground">{c.phone}</p>
            <Sprig className="mx-auto mt-4 w-20" />
            <div className="mt-5 flex items-center justify-center gap-3">
              <a
                href={`tel:${c.phone.replace(/\s/g, "")}`}
                aria-label={`Call ${c.name}`}
                className={iconCls}
              >
                <Phone size={16} strokeWidth={1.5} />
              </a>
              <a
                href={`https://wa.me/${c.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`WhatsApp ${c.name}`}
                className={iconCls}
              >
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
  const date = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  })
    .format(new Date(weddingData.weddingDate))
    .replaceAll("/", ".");
  return (
    <section id="thanks" className="thank-you-section" aria-labelledby="thank-you-title">
      <Reveal className="thank-you-composition">
        <p className="thank-you-intro">we can’t wait to celebrate with you</p>
        <div className="thank-you-lettering">
          <h2 id="thank-you-title" className="thank-you-title">
            <span>Thank</span>
            <span>You!</span>
          </h2>
          <Heart
            className="thank-you-heart thank-you-heart-accent"
            aria-hidden="true"
            strokeWidth={1.6}
          />
          <Heart
            className="thank-you-heart thank-you-heart-ink"
            aria-hidden="true"
            strokeWidth={1.2}
          />
        </div>
        <p className="thank-you-note">
          See
          <br />
          you
          <br />
          soon!
          <Heart aria-hidden="true" strokeWidth={1.3} />
        </p>
        <img
          src={thankYouCouple}
          alt="Hand-drawn bride and groom holding hands, surrounded by hearts and flowers"
          width={1024}
          height={1024}
          loading="lazy"
          className="thank-you-art"
        />
        <p className="thank-you-names">
          {weddingData.brideName} & {weddingData.groomName}
        </p>
        <p className="thank-you-date">{date}</p>
      </Reveal>
    </section>
  );
}
