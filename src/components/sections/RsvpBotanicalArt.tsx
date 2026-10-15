/** Fine engraved stationery artwork; all ink inherits the section's theme. */
export function RsvpButterfly({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 110 100"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <g fill="currentColor" fillOpacity="0.035">
        <path d="M57 67 C40 61 18 33 20 4 C41 13 65 35 59 65Z" />
        <path d="M60 66 C68 44 92 38 105 46 C97 59 79 70 61 70Z" />
        <path d="M56 69 C32 53 12 52 4 63 C18 80 39 82 55 74Z" />
        <path d="M60 72 C79 66 90 69 94 78 C79 86 68 84 59 75Z" />
      </g>
      <path d="M57 67 C43 47 30 24 20 4 M57 67 C44 40 41 20 20 4 M57 67 C37 53 25 30 20 4 M59 65 C56 37 41 16 20 4 M60 68 C76 55 91 49 105 46 M60 69 C78 66 91 59 105 46 M56 71 C36 64 20 62 4 63 M55 73 C34 78 18 71 4 63 M61 74 C73 76 84 78 94 78" />
      <path d="M29 20 L40 22 L36 31 L49 35 L44 46 L56 48 M24 28 L34 31 L30 40 L41 43 L39 51 M67 56 L76 58 L79 50 L88 52 L92 46 M17 60 L21 68 L31 66 L35 74 L46 70 M70 71 L73 78 L81 73" />
      <path
        d="M54 79 C57 75 60 69 62 62 M61 64 C61 57 64 52 69 49 M60 63 C56 57 53 53 49 51"
        strokeWidth="1.2"
      />
      <path
        d="M20 13 L25 20 M25 36 L29 42 M45 30 L48 35 M82 47 L88 45 M11 65 L17 68 M81 79 L86 79"
        opacity="0.6"
      />
    </svg>
  );
}

function Bloom({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path
        d="M0 -3 C-9 -15 -13 -8 -6 -2 C-20 -5 -19 6 -6 5 C-14 17 -4 22 1 9 C7 22 16 16 9 5 C23 7 23 -4 10 -3 C17 -14 7 -20 3 -6 C3 -9 1 -10 0 -3Z"
        fill="currentColor"
        fillOpacity="0.04"
      />
      <path d="M-6 -2 L-2 1 M-6 5 L-2 3 M1 9 L1 5 M9 5 L4 3 M10 -3 L4 0 M3 -6 L2 -1" />
      <circle cx="1" cy="2" r="3" />
      <circle cx="1" cy="2" r="0.9" fill="currentColor" />
    </g>
  );
}

export function RsvpFlowerSpray({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 150 170"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 160 C60 141 102 95 111 13 M38 147 C47 115 41 97 26 77 M58 132 C85 128 113 121 139 93 M79 109 C65 86 64 67 73 45 M96 79 C114 69 126 54 130 36" />
      {[
        [29, 150, -40],
        [49, 138, 15],
        [57, 124, -100],
        [76, 113, 30],
        [87, 94, -110],
        [96, 80, 20],
        [105, 57, -100],
        [110, 39, 20],
        [46, 120, -130],
        [43, 104, -50],
        [104, 121, 20],
        [119, 110, -60],
        [70, 81, -120],
        [70, 66, 15],
        [119, 60, 25],
      ].map(([x, y, angle], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${angle})`}>
          <path
            d="M0 0 C4 -8 13 -12 20 -10 C17 -1 8 4 0 0Z"
            fill="currentColor"
            fillOpacity="0.06"
          />
          <path d="M0 0 L18 -9 M6 -3 L7 -8 M10 -5 L16 -3 M12 -6 L13 -10" />
        </g>
      ))}
      <Bloom x={27} y={77} size={0.7} />
      <Bloom x={74} y={43} size={0.65} />
      <Bloom x={111} y={14} size={0.55} />
      <Bloom x={132} y={35} size={0.45} />
      <Bloom x={136} y={93} size={0.6} />
      <Bloom x={45} y={147} size={0.55} />
      <path d="M27 77 C16 68 12 59 15 54 M74 43 C84 36 86 30 85 23 M137 93 C147 84 146 79 143 75" />
      <g fill="currentColor" fillOpacity="0.12">
        <ellipse cx="15" cy="52" rx="3" ry="5" transform="rotate(-30 15 52)" />
        <ellipse cx="85" cy="21" rx="3" ry="5" />
        <ellipse cx="142" cy="73" rx="3" ry="5" transform="rotate(-25 142 73)" />
      </g>
    </svg>
  );
}
