/** Transparent vector ink sits directly on the invitation paper, never on a separate image rectangle. */
export function EventBotanicalFrame() {
  return (
    <svg
      className="events-frame"
      viewBox="0 0 360 620"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <g id="event-leaf">
          <path d="M0 0 Q-20 -9 -23 -27 Q-5 -22 0 0Z M0 0 Q-10 -12 -23 -27" />
        </g>
        <g id="event-bloom">
          <path d="M0 -6 C-8 -19 -18 -12 -12 -4 C-26 -5 -21 10 -12 9 C-17 23 -2 24 1 13 C10 26 23 15 14 7 C30 3 21 -12 11 -7 C17 -23 1 -24 0 -6Z" />
          <path d="M0 -2 C-5 -9 -12 -3 -7 3 C-12 10 -1 13 2 6 C11 12 16 3 8 0 C11 -8 2 -11 0 -2Z" />
          <circle r="2" />
        </g>
        <g id="event-bud">
          <path d="M0 0 C-20 -5 -17 -17 -9 -13 C-12 -25 0 -27 3 -16 C13 -24 20 -12 10 -6 Q6 -2 0 0 M0 0 Q4 6 1 12" />
        </g>
        <g id="event-side">
          <path d="M34 74 C10 104 52 121 30 160 S14 209 32 246 S51 287 29 326 S12 366 32 407 S50 450 30 492 S16 529 34 550" />
          <path d="M29 154 Q50 135 54 111 M28 218 Q4 204 11 183 M30 320 Q51 305 54 285 M31 411 Q7 395 9 377 M28 489 Q50 479 55 455" />
          <use href="#event-leaf" transform="translate(32 106) rotate(-15) scale(.8)" />
          <use href="#event-bud" transform="translate(54 112) rotate(25) scale(.65)" />
          <use href="#event-leaf" transform="translate(27 157) rotate(135) scale(.7)" />
          <use href="#event-bloom" transform="translate(12 184) scale(.65)" />
          <use href="#event-bud" transform="translate(27 221) rotate(-30) scale(.75)" />
          <use href="#event-leaf" transform="translate(37 263) rotate(70) scale(.85)" />
          <use href="#event-bloom" transform="translate(53 281) scale(.72)" />
          <use href="#event-leaf" transform="translate(25 323) rotate(-20) scale(.85)" />
          <use href="#event-bud" transform="translate(13 350) rotate(-70) scale(.7)" />
          <use href="#event-bloom" transform="translate(12 380) rotate(15) scale(.6)" />
          <use href="#event-leaf" transform="translate(34 425) rotate(140) scale(.85)" />
          <use href="#event-bud" transform="translate(55 455) rotate(30) scale(.7)" />
          <use href="#event-leaf" transform="translate(25 499) rotate(-25) scale(.8)" />
          <use href="#event-bud" transform="translate(32 533) rotate(-50) scale(.75)" />
        </g>
        <g id="event-top">
          <path d="M34 73 Q21 36 60 36 C100 17 116 66 152 43 Q180 25 202 43 C245 68 252 14 300 36 Q339 36 326 73" />
          <use href="#event-bloom" transform="translate(59 36) scale(.92)" />
          <use href="#event-bloom" transform="translate(301 36) rotate(25) scale(.92)" />
          <use href="#event-leaf" transform="translate(100 40) rotate(15) scale(.8)" />
          <use href="#event-bud" transform="translate(116 48) rotate(155) scale(.75)" />
          <use href="#event-leaf" transform="translate(151 44) rotate(90) scale(.8)" />
          <use href="#event-bud" transform="translate(158 40) rotate(-10) scale(.75)" />
          <use href="#event-bud" transform="translate(206 42) rotate(35) scale(.85)" />
          <use href="#event-leaf" transform="translate(235 45) rotate(120) scale(.9)" />
          <use href="#event-leaf" transform="translate(269 34) rotate(40) scale(.8)" />
          <use href="#event-bud" transform="translate(273 41) rotate(165) scale(.65)" />
          <use href="#event-leaf" transform="translate(33 72) rotate(-35) scale(.8)" />
          <use href="#event-leaf" transform="translate(326 72) rotate(125) scale(.8)" />
        </g>
      </defs>
      <use href="#event-top" />
      <use href="#event-side" />
      <use href="#event-side" transform="translate(360 0) scale(-1 1)" />
      <use href="#event-top" transform="translate(360 620) rotate(180)" />
    </svg>
  );
}
