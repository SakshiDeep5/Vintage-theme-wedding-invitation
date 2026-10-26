import { CalendarPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/vintage";
import { venueData, weddingData } from "@/data/wedding";
import { useCountdown } from "@/hooks/useCountdown";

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

/** Vintage etching line art doves carrying a tied ribbon garland bow with realistic layered feathers */
function CountdownDovesArt() {
  return (
    <svg
      viewBox="0 0 340 135"
      className="countdown-doves-svg"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* ================= LEFT FLYING DOVE ================= */}
      <g className="dove-left" strokeWidth="1.2">
        {/* Head, beak & eye */}
        {/* Beak holding ribbon */}
        <path
          d="M 108 52 L 115 50 L 109 48"
          fill="currentColor"
          fillOpacity="0.25"
          strokeWidth="1"
        />
        <path d="M 109 48 C 105 44 99 43 94 45 C 90 47 88 51 86 54" strokeWidth="1.2" />
        <circle cx="98" cy="47" r="1.3" fill="currentColor" stroke="none" />
        <path d="M 96 44 C 98 43 101 44 102 45" strokeWidth="0.7" />

        {/* Throat, chest & belly */}
        <path
          d="M 108 52 C 103 56 96 61 90 68 C 84 75 78 81 68 81 C 62 81 58 77 56 74"
          strokeWidth="1.2"
        />

        {/* Back and rump */}
        <path d="M 86 54 C 82 56 74 61 66 65 C 58 69 52 71 46 72" strokeWidth="1.1" />

        {/* Near Wing (Foreground wing reaching high with 5 distinct primary feathers) */}
        {/* Leading edge */}
        <path
          d="M 86 54 C 82 42 76 26 73 14 C 72 10 75 7 79 8 C 83 9 86 15 88 23"
          strokeWidth="1.25"
        />
        {/* Feather 1 (Longest primary feather tip) */}
        <path d="M 73 14 C 75 8 81 8 84 13 C 86 18 87 28 88 36" strokeWidth="1" />
        <path d="M 77 12 L 84 32" strokeWidth="0.6" strokeDasharray="1 1.5" />

        {/* Feather 2 */}
        <path d="M 84 13 C 88 11 94 13 95 19 C 96 26 94 36 93 43" strokeWidth="1" />
        <path d="M 89 16 L 93 38" strokeWidth="0.6" strokeDasharray="1 1.5" />

        {/* Feather 3 */}
        <path d="M 95 19 C 99 18 104 21 104 27 C 104 34 100 43 97 49" strokeWidth="1" />
        <path d="M 99 23 L 98 44" strokeWidth="0.6" strokeDasharray="1 1.5" />

        {/* Feather 4 */}
        <path d="M 104 27 C 107 27 111 31 110 37 C 109 43 104 50 100 55" strokeWidth="1" />

        {/* Feather 5 (Inner secondary feather) */}
        <path d="M 110 37 C 112 39 113 44 111 48 C 109 52 105 56 101 58" strokeWidth="0.9" />

        {/* Wing covert feather tiers (delicate internal scalloping) */}
        <path d="M 82 32 C 85 30 89 31 91 34 C 93 37 92 41 89 44" strokeWidth="0.8" />
        <path d="M 80 40 C 83 38 87 39 88 43 C 89 47 86 51 83 53" strokeWidth="0.8" />
        <path d="M 78 48 C 81 46 84 47 85 50" strokeWidth="0.7" />

        {/* Far Wing (Background wing spreading upward) */}
        <path
          d="M 92 45 C 95 35 98 21 102 14 C 105 11 109 13 110 18 C 111 25 107 36 104 43"
          strokeWidth="1.1"
        />
        <path d="M 102 14 C 106 13 112 16 113 22 C 114 29 110 38 107 45" strokeWidth="0.9" />
        <path d="M 113 22 C 116 23 119 28 118 34 C 116 40 112 47 109 50" strokeWidth="0.8" />
        <path d="M 106 17 L 105 36" strokeWidth="0.5" strokeDasharray="1 1.5" />

        {/* Fanned Tail Feathers (Layered with realistic rounded tips and spines) */}
        {/* Tail Feather 1 (Top) */}
        <path
          d="M 46 72 C 36 74 24 79 16 86 C 14 88 17 90 22 89 C 30 86 40 80 48 76"
          strokeWidth="1.1"
        />
        <path d="M 18 87 C 28 83 38 78 46 75" strokeWidth="0.6" />

        {/* Tail Feather 2 */}
        <path d="M 20 89 C 17 93 19 96 24 96 C 32 94 42 87 50 80" strokeWidth="1" />
        <path d="M 23 94 C 32 90 42 84 48 79" strokeWidth="0.6" />

        {/* Tail Feather 3 */}
        <path d="M 22 96 C 21 100 25 103 30 102 C 38 98 46 91 53 83" strokeWidth="0.95" />
        <path d="M 27 100 C 35 95 44 88 50 82" strokeWidth="0.6" />

        {/* Tail Feather 4 (Bottom) */}
        <path d="M 30 102 C 32 105 37 106 42 104 C 48 100 55 92 58 82" strokeWidth="0.9" />

        {/* Tucked feet/claws */}
        <path d="M 66 81 C 64 85 62 88 62 90" strokeWidth="1" />
        <path d="M 62 89 L 59 92 M 62 89 L 63 93 M 62 89 L 65 91" strokeWidth="0.8" />
      </g>

      {/* ================= RIGHT FLYING DOVE ================= */}
      <g className="dove-right" strokeWidth="1.2">
        {/* Head, beak & eye */}
        {/* Beak holding ribbon */}
        <path
          d="M 232 52 L 225 50 L 231 48"
          fill="currentColor"
          fillOpacity="0.25"
          strokeWidth="1"
        />
        <path d="M 231 48 C 235 44 241 43 246 45 C 250 47 252 51 254 54" strokeWidth="1.2" />
        <circle cx="242" cy="47" r="1.3" fill="currentColor" stroke="none" />
        <path d="M 244 44 C 242 43 239 44 238 45" strokeWidth="0.7" />

        {/* Throat, chest & belly */}
        <path
          d="M 232 52 C 237 56 244 61 250 68 C 256 75 262 81 272 81 C 278 81 282 77 284 74"
          strokeWidth="1.2"
        />

        {/* Back and rump */}
        <path d="M 254 54 C 258 56 266 61 274 65 C 282 69 288 71 294 72" strokeWidth="1.1" />

        {/* Near Wing (Foreground wing reaching high with 5 distinct primary feathers) */}
        {/* Leading edge */}
        <path
          d="M 254 54 C 258 42 264 26 267 14 C 268 10 265 7 261 8 C 257 9 254 15 252 23"
          strokeWidth="1.25"
        />
        {/* Feather 1 (Longest primary feather tip) */}
        <path d="M 267 14 C 265 8 259 8 256 13 C 254 18 253 28 252 36" strokeWidth="1" />
        <path d="M 263 12 L 256 32" strokeWidth="0.6" strokeDasharray="1 1.5" />

        {/* Feather 2 */}
        <path d="M 256 13 C 252 11 246 13 245 19 C 244 26 246 36 247 43" strokeWidth="1" />
        <path d="M 251 16 L 247 38" strokeWidth="0.6" strokeDasharray="1 1.5" />

        {/* Feather 3 */}
        <path d="M 245 19 C 241 18 236 21 236 27 C 236 34 240 43 243 49" strokeWidth="1" />
        <path d="M 241 23 L 242 44" strokeWidth="0.6" strokeDasharray="1 1.5" />

        {/* Feather 4 */}
        <path d="M 236 27 C 233 27 229 31 230 37 C 231 43 236 50 240 55" strokeWidth="1" />

        {/* Feather 5 (Inner secondary feather) */}
        <path d="M 230 37 C 228 39 227 44 229 48 C 231 52 235 56 239 58" strokeWidth="0.9" />

        {/* Wing covert feather tiers (delicate internal scalloping) */}
        <path d="M 258 32 C 255 30 251 31 249 34 C 247 37 248 41 251 44" strokeWidth="0.8" />
        <path d="M 260 40 C 257 38 253 39 252 43 C 251 47 254 51 257 53" strokeWidth="0.8" />
        <path d="M 262 48 C 259 46 256 47 255 50" strokeWidth="0.7" />

        {/* Far Wing (Background wing spreading upward) */}
        <path
          d="M 248 45 C 245 35 242 21 238 14 C 235 11 231 13 230 18 C 229 25 233 36 236 43"
          strokeWidth="1.1"
        />
        <path d="M 238 14 C 234 13 228 16 227 22 C 226 29 230 38 233 45" strokeWidth="0.9" />
        <path d="M 227 22 C 224 23 221 28 222 34 C 224 40 228 47 231 50" strokeWidth="0.8" />
        <path d="M 234 17 L 235 36" strokeWidth="0.5" strokeDasharray="1 1.5" />

        {/* Fanned Tail Feathers (Layered with realistic rounded tips and spines) */}
        {/* Tail Feather 1 (Top) */}
        <path
          d="M 294 72 C 304 74 316 79 324 86 C 326 88 323 90 318 89 C 310 86 300 80 292 76"
          strokeWidth="1.1"
        />
        <path d="M 322 87 C 312 83 302 78 294 75" strokeWidth="0.6" />

        {/* Tail Feather 2 */}
        <path d="M 320 89 C 323 93 321 96 316 96 C 308 94 298 87 290 80" strokeWidth="1" />
        <path d="M 317 94 C 308 90 298 84 292 79" strokeWidth="0.6" />

        {/* Tail Feather 3 */}
        <path d="M 318 96 C 319 100 315 103 310 102 C 302 98 294 91 287 83" strokeWidth="0.95" />
        <path d="M 313 100 C 305 95 296 88 290 82" strokeWidth="0.6" />

        {/* Tail Feather 4 (Bottom) */}
        <path d="M 310 102 C 308 105 303 106 298 104 C 292 100 285 92 282 82" strokeWidth="0.9" />

        {/* Tucked feet/claws */}
        <path d="M 274 81 C 276 85 278 88 278 90" strokeWidth="1" />
        <path d="M 278 89 L 281 92 M 278 89 L 277 93 M 278 89 L 275 91" strokeWidth="0.8" />
      </g>

      {/* ================= CENTRAL BOW & FLOWING RIBBONS ================= */}
      <g className="bow-ribbons" strokeWidth="1.15">
        {/* Garland swoops from dove beaks into the central bow */}
        <path d="M 115 50 C 128 55 145 61 163 62" strokeWidth="1.2" />
        <path d="M 114 52 C 127 57 144 63 162 65" strokeWidth="0.8" opacity="0.65" />

        <path d="M 225 50 C 212 55 195 61 177 62" strokeWidth="1.2" />
        <path d="M 226 52 C 213 57 196 63 178 65" strokeWidth="0.8" opacity="0.65" />

        {/* Center Bow Knot */}
        <path
          d="M 166 59 C 166 56 174 56 174 59 C 176 63 175 68 174 70 C 171 72 168 72 166 70 C 165 67 165 63 166 59 Z"
          fill="var(--color-card)"
          strokeWidth="1.25"
        />
        <path d="M 168 60 C 169 63 169 67 171 69" strokeWidth="0.8" opacity="0.75" />

        {/* Left Bow Loop */}
        <path
          d="M 166 61 C 153 49 135 52 139 63 C 143 72 158 68 165 65 Z"
          fill="var(--color-card)"
          strokeWidth="1.2"
        />
        <path d="M 164 62 C 153 57 144 59 147 65" strokeWidth="0.8" opacity="0.7" />

        {/* Right Bow Loop */}
        <path
          d="M 174 61 C 187 49 205 52 201 63 C 197 72 182 68 175 65 Z"
          fill="var(--color-card)"
          strokeWidth="1.2"
        />
        <path d="M 176 62 C 187 57 196 59 193 65" strokeWidth="0.8" opacity="0.7" />

        {/* Draped Swag Loop (Double hanging garland loop below knot) */}
        <path
          d="M 152 67 C 144 80 138 91 152 98 C 162 103 178 103 188 98 C 202 91 196 80 188 67"
          strokeWidth="1.1"
        />
        <path
          d="M 155 70 C 148 81 144 89 154 95 C 163 100 177 100 186 95 C 196 89 192 81 185 70"
          strokeWidth="0.8"
          opacity="0.65"
        />

        {/* Left Cascading Wavy Ribbon Tail with Notched Swallowtail */}
        <path
          d="M 167 70 C 163 80 154 92 156 107 C 157 114 152 122 145 128 L 140 119 L 148 117 C 152 111 152 103 149 92 C 147 82 154 74 165 68"
          strokeWidth="1.1"
          fill="var(--color-card)"
        />
        <path d="M 154 94 C 156 103 154 111 148 117" strokeWidth="0.7" opacity="0.65" />

        {/* Right Cascading Wavy Ribbon Tail with Notched Swallowtail */}
        <path
          d="M 173 70 C 177 80 186 92 184 107 C 183 114 188 122 195 128 L 200 119 L 192 117 C 188 111 188 103 191 92 C 193 82 186 74 175 68"
          strokeWidth="1.1"
          fill="var(--color-card)"
        />
        <path d="M 186 94 C 184 103 186 111 192 117" strokeWidth="0.7" opacity="0.65" />
      </g>
    </svg>
  );
}

interface HangingTagProps {
  value: string;
  label: string;
  stringLength: number;
}

function HangingTag({ value, label, stringLength }: HangingTagProps) {
  return (
    <div
      className="countdown-tag-col"
      style={{ "--string-h": `${stringLength}px` } as React.CSSProperties}
    >
      <div className="countdown-tag-string">
        <span className="countdown-tag-knot" />
      </div>
      <div className="countdown-tag-box">
        <svg className="countdown-tag-border" viewBox="0 0 60 80" fill="none">
          <path
            d="M 18 2 L 42 2 L 58 18 L 58 68 Q 58 78 48 78 L 12 78 Q 2 78 2 68 L 2 18 Z"
            fill="var(--color-card)"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle
            cx="30"
            cy="9"
            r="2.8"
            fill="var(--color-background)"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
        <div className="countdown-tag-content">
          <span className="countdown-tag-num font-display">{value}</span>
          <span className="countdown-tag-hairline" />
          <span className="countdown-tag-lbl label-caps">{label}</span>
        </div>
      </div>
    </div>
  );
}

export function WeddingCountdown() {
  const remaining = useCountdown(weddingData.weddingDate);

  const units: Array<{
    key: "days" | "hours" | "minutes" | "seconds";
    label: string;
    stringLength: number;
  }> = [
    { key: "days", label: "DAYS", stringLength: 32 },
    { key: "hours", label: "HOURS", stringLength: 64 },
    { key: "minutes", label: "MINUTES", stringLength: 64 },
    { key: "seconds", label: "SECONDS", stringLength: 32 },
  ];

  return (
    <section id="date" className="countdown-section" aria-labelledby="countdown-title">
      <Reveal>
        {/* Eyebrow header — ◆ — THE COUNTDOWN — ◆ — */}
        <div className="countdown-eyebrow-container">
          <span className="countdown-eyebrow-emblem" aria-hidden="true">
            <span className="countdown-eyebrow-dash" />
            <span className="countdown-eyebrow-diamond">◆</span>
            <span className="countdown-eyebrow-dash" />
          </span>
          <h2 id="countdown-title" className="countdown-eyebrow-text font-display">
            THE COUNTDOWN
          </h2>
          <span className="countdown-eyebrow-emblem" aria-hidden="true">
            <span className="countdown-eyebrow-dash" />
            <span className="countdown-eyebrow-diamond">◆</span>
            <span className="countdown-eyebrow-dash" />
          </span>
        </div>

        {/* Vintage line-art flying doves holding ribbon bow */}
        <div className="countdown-doves-container">
          <CountdownDovesArt />
        </div>

        {/* Hanging staggered luggage/gift tags */}
        {remaining?.done ? (
          <div className="countdown-celebration-wrap">
            <p className="countdown-celebration-script font-script">Today, we say I do!</p>
            <p className="countdown-date font-display">{weddingData.displayDate}</p>
          </div>
        ) : (
          <div className="countdown-staggered-row" role="timer" aria-label="Time until the wedding">
            {units.map((u) => (
              <HangingTag
                key={u.key}
                value={remaining ? String(remaining[u.key]).padStart(2, "0") : "--"}
                label={u.label}
                stringLength={u.stringLength}
              />
            ))}
          </div>
        )}

        {/* Ornamental divider with hearts */}
        <div className="countdown-flourish-divider" aria-hidden="true">
          <span className="countdown-divider-line" />
          <span className="countdown-flourish-hearts">❧ &nbsp; ♥ &nbsp; ❧</span>
          <span className="countdown-divider-line" />
        </div>

        {/* Flowing script subtitle: Until we say I do */}
        <p className="countdown-script-promise font-script">Until we say I do</p>

        {/* Add to calendar button */}
        <Button variant="outline" asChild className="countdown-calendar-btn">
          <a href={calendarUrl()} target="_blank" rel="noreferrer">
            <CalendarPlus className="w-3.5 h-3.5" aria-hidden="true" />
            Add to calendar
          </a>
        </Button>
      </Reveal>
    </section>
  );
}
