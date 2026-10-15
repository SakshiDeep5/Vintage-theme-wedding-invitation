import { CalendarPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, Sprig } from "@/components/ui/vintage";
import { venueData, weddingData } from "@/data/wedding";
import { useCountdown } from "@/hooks/useCountdown";
import florals from "@/assets/countdown-florals.png";

function calendarUrl() {
  const start = new Date(weddingData.weddingDate);
  const end = new Date(start.getTime() + 5 * 3600000);
  const format = (date: Date) => date.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `Wedding of ${weddingData.brideName} & ${weddingData.groomName}`,
    dates: `${format(start)}/${format(end)}`,
    location: `${venueData.name}, ${venueData.address}`,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

export function WeddingCountdown() {
  const remaining = useCountdown(weddingData.weddingDate);
  return (
    <section id="date" className="countdown-section" aria-labelledby="countdown-title">
      <Reveal>
        <h2 id="countdown-title" className="countdown-title">
          Counting Down
          <br />
          to Forever
        </h2>
        <p className="countdown-date">{weddingData.displayDate}</p>
        <div className="countdown-plaque">
          <svg
            className="countdown-frame"
            viewBox="0 0 360 230"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              d="M44 22 H316 Q316 40 336 40 V74 L351 115 L336 156 V190 Q316 190 316 208 H44 Q44 190 24 190 V156 L9 115 L24 74 V40 Q44 40 44 22Z"
              strokeWidth="1.6"
            />
            <path
              d="M49 28 H311 Q315 45 330 46 V76 L344 115 L330 154 V184 Q315 185 311 202 H49 Q45 185 30 184 V154 L16 115 L30 76 V46 Q45 45 49 28Z"
              strokeWidth="0.8"
            />
            <g strokeWidth="1.1" strokeLinecap="round">
              <path d="M157 62 C143 61 145 52 151 55 C154 57 150 60 147 59 M157 62 Q180 52 203 62 C217 61 215 52 209 55 C206 57 210 60 213 59 M174 59 Q180 45 186 59 M157 168 C143 169 145 178 151 175 C154 173 150 170 147 171 M157 168 Q180 178 203 168 C217 169 215 178 209 175 C206 173 210 170 213 171 M174 171 Q180 185 186 171" />
            </g>
            <g fill="currentColor" stroke="none">
              <circle cx="26" cy="115" r="2" />
              <circle cx="334" cy="115" r="2" />
            </g>
          </svg>
          <img
            src={florals}
            alt=""
            aria-hidden="true"
            loading="lazy"
            width={1152}
            height={576}
            className="countdown-florals countdown-florals-top"
          />
          {remaining?.done ? (
            <p className="countdown-celebration">Today, we celebrate!</p>
          ) : (
            <div className="countdown-values" role="timer" aria-label="Time until the wedding">
              {(["days", "hours", "minutes", "seconds"] as const).map((unit) => (
                <div key={unit} className="countdown-unit">
                  <span className="countdown-number">
                    {remaining ? String(remaining[unit]).padStart(2, "0") : "--"}
                  </span>
                  <span className="countdown-label">{unit}</span>
                </div>
              ))}
            </div>
          )}
          <img
            src={florals}
            alt=""
            aria-hidden="true"
            loading="lazy"
            width={1152}
            height={576}
            className="countdown-florals countdown-florals-bottom"
          />
        </div>
        <Sprig className="countdown-sprig" />
        <Button variant="outline" asChild className="countdown-calendar">
          <a href={calendarUrl()} target="_blank" rel="noreferrer">
            <CalendarPlus aria-hidden="true" />
            Add to calendar
          </a>
        </Button>
      </Reveal>
    </section>
  );
}
