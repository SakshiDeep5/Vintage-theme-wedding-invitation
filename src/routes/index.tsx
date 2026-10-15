import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { DeviceShell } from "@/components/DeviceShell";
import { VintageEnvelope } from "@/components/opening/VintageEnvelope";
import { WeddingFamily } from "@/components/sections/WeddingFamily";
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
  ["couple", "Couple"],
  ["story", "Story"],
  ["events", "Events"],
  ["date", "Date"],
  ["gallery", "Gallery"],
  ["venue", "Venue"],
  ["rsvp", "RSVP"],
];

function Index() {
  const { guest } = Route.useSearch();
  const guestName = guest?.trim() || "Guest";
  const [opened, setOpened] = useState<boolean | null>(null);

  useEffect(() => {
    setOpened(sessionStorage.getItem("invite-opened") === "1");
  }, []);

  const handleOpened = () => {
    sessionStorage.setItem("invite-opened", "1");
    setOpened(true);
  };

  return (
    <DeviceShell>
      <div className="overflow-x-hidden">
        {opened === false && <VintageEnvelope onOpened={handleOpened} />}
        {opened && (
          <>
            <nav className="sticky top-0 z-40 hidden justify-center gap-8 border-b border-gold/40 bg-background/90 py-4 @md:flex">
              {NAV.map(([id, l]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="label-caps transition-colors hover:text-gold"
                >
                  {l}
                </a>
              ))}
            </nav>
            <main>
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
          </>
        )}
      </div>
    </DeviceShell>
  );
}
