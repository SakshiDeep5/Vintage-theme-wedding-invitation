import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { DeviceShell } from "@/components/DeviceShell";
import { WeddingFamily } from "@/components/sections/WeddingFamily";
import { HorizontalHeartTimeline } from "@/components/sections/HorizontalHeartTimeline";
import {
  ContactSection,
  CountdownSection,
  CoupleSection,
  EventsSection,
  GallerySection,
  RSVPSection,
  StorySection,
  ThankYouSection,
  VenueSection,
  WelcomeSection,
} from "@/components/sections/Sections";

export const Route = createFileRoute("/")({
  validateSearch: z.object({ guest: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Aarohi & Vihaan — Wedding Invitation · 14 Feb 2027" },
      {
        name: "description",
        content:
          "You are invited to celebrate the wedding of Aarohi & Vihaan at The Heritage Palace, Jaipur, on 14 February 2027.",
      },
      { property: "og:title", content: "Aarohi & Vihaan — You're Invited" },
      {
        property: "og:description",
        content: "Join us in Jaipur on 14 February 2027 to celebrate our wedding.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  ["horizontal-timeline", "Timeline"],
  ["events", "Events"],
  ["date", "Date"],
  ["gallery", "Gallery"],
  ["family", "Family"],
  ["venue", "Venue"],
  ["rsvp", "RSVP"],
];

function Index() {
  const { guest } = Route.useSearch();
  const guestName = guest?.trim() || "Guest";
  const [replayKey, setReplayKey] = useState<number>(0);

  const handleReplay = () => {
    setReplayKey((prev) => prev + 1);
    document
      .getElementById("horizontal-timeline")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <DeviceShell>
      <div className="overflow-x-hidden">
        <nav className="sticky top-0 z-40 hidden justify-center gap-6 border-b border-gold/40 bg-background/95 py-3 backdrop-blur-xs @md:flex">
          {NAV.map(([id, l]) => (
            <a key={id} href={`#${id}`} className="label-caps transition-colors hover:text-gold">
              {l}
            </a>
          ))}
          <button
            onClick={handleReplay}
            className="label-caps text-burgundy/85 hover:text-burgundy transition-colors ml-2"
            title="Replay animated horizontal timeline"
          >
            Replay ✨
          </button>
        </nav>
        <main>
          {/* Automatically animated horizontal timeline with traveling heart following video reference */}
          <section id="horizontal-timeline">
            <HorizontalHeartTimeline key={replayKey} />
          </section>

          {/* Invitation chapter details & celebrations */}
          <WelcomeSection guest={guestName} />
          <CoupleSection />
          <StorySection />
          <EventsSection />
          <CountdownSection />
          <GallerySection />
          <WeddingFamily />
          <VenueSection />
          <RSVPSection guest={guestName} />
          <ContactSection />
          <ThankYouSection />
        </main>
      </div>
    </DeviceShell>
  );
}
