import type { WeddingEvent } from "@/data/wedding";

function Flower({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}><path d="M0 -5 C-9 -16 -15 -6 -8 0 C-18 5 -10 15 -3 9 C0 20 12 12 8 5 C20 3 15 -10 6 -6 C7 -17 -4 -18 0 -5Z" /><circle r="3" /></g>;
}

function Vine() {
  return <g><path d="M0 0 C-15 24 17 44 0 70 S-14 115 0 140 S16 185 0 210" /><path d="M-3 20 Q-27 4 -22 -5 Q-6 0 -3 20Z M4 44 Q26 25 26 17 Q10 20 4 44Z M-4 86 Q-26 67 -25 57 Q-8 65 -4 86Z M3 125 Q23 110 25 98 Q9 99 3 125Z M-3 165 Q-23 148 -22 136 Q-7 142 -3 165Z M3 195 Q26 180 27 167 Q10 172 3 195Z" /><Flower x={-4} y={62} scale={0.7} /><Flower x={7} y={146} scale={0.65} /><path d="M0 103 Q-19 100 -16 90 Q-11 86 -8 92 M0 182 Q18 185 19 194 Q17 204 11 198" /></g>;
}

/** This single decoration is never keyed to a slide or included in its animation. */
export function EventFloralFrame() {
  return <svg className="event-floral-frame" viewBox="0 0 360 860" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <g transform="translate(31 82)"><Vine /><g transform="translate(0 210)"><Vine /></g><g transform="translate(0 420)"><Vine /></g><path d="M0 630 C-14 654 10 670 0 696 M-3 650 Q-24 635 -23 625 Q-7 630 -3 650Z M3 679 Q24 665 24 654 Q9 659 3 679Z" /><Flower x={-2} y={684} scale={0.65} /></g>
    <g transform="translate(329 82) scale(-1 1)"><Vine /><g transform="translate(0 210)"><Vine /></g><g transform="translate(0 420)"><Vine /></g><path d="M0 630 C-14 654 10 670 0 696 M-3 650 Q-24 635 -23 625 Q-7 630 -3 650Z M3 679 Q24 665 24 654 Q9 659 3 679Z" /><Flower x={-2} y={684} scale={0.65} /></g>
    <g transform="translate(75 36) rotate(-90) scale(.95 1)"><Vine /></g>
    <g transform="translate(285 824) rotate(90) scale(.95 1)"><Vine /></g>
    <Flower x={49} y={47} /><Flower x={311} y={47} /><Flower x={49} y={812} /><Flower x={311} y={812} />
    <path d="M31 82 Q27 47 49 47 M311 47 Q333 47 329 82 M31 778 Q25 812 49 812 M311 812 Q335 812 329 778" />
    <Flower x={180} y={36} scale={0.65} /><Flower x={180} y={824} scale={0.65} />
  </svg>;
}

function Couple({ celebrating = false }: { celebrating?: boolean }) {
  return <g>
    <path d="M59 57 Q54 35 67 31 Q84 25 91 42 L87 61 Q73 74 59 57Z M60 39 Q65 17 80 28 Q95 28 92 43 M65 53 Q73 58 80 52" />
    <path d="M67 68 Q48 77 51 111 L44 163 L94 163 L89 80 Q83 69 78 68 M69 77 L68 134 M52 95 Q32 81 26 58 M27 58 L34 52 M50 108 Q30 101 21 65 M89 88 Q109 103 115 120 M49 163 L41 188 L64 188 L71 165 M81 165 L87 188 L109 188 L95 158" />
    <path d="M131 63 Q121 54 125 42 Q128 27 140 31 Q155 29 158 44 L153 62 Q143 72 131 63 M126 44 Q132 44 136 33 M139 56 Q145 60 150 55" />
    <path d="M135 72 Q124 76 122 105 Q118 136 103 164 Q140 187 187 163 Q162 136 157 105 Q155 82 146 72 M127 34 Q108 38 108 84 Q111 115 102 125 M151 33 Q173 50 177 88 M135 84 L132 132 M122 87 Q107 99 113 120 M155 87 Q176 73 187 52 M159 99 Q182 91 194 57 M111 168 Q124 175 120 188 M161 171 L171 187" />
    {celebrating ? <><path d="M18 37 L34 37 L30 51 L23 51Z M27 51 V59 M183 32 L198 40 L188 51 L181 47Z M184 50 L180 58 M15 24 L11 15 M28 23 L29 12 M191 22 L195 12 M206 31 L214 27" /><path d="M94 22 C82 9 101 3 105 15 C111 3 128 12 105 29Z" /></> : <><path d="M97 12 Q125 -4 158 15 M106 9 Q115 18 123 11 M128 10 Q136 23 145 12" /><Flower x={117} y={120} scale={0.75} /><path d="M113 133 L117 122 L123 133" /></>}
  </g>;
}

export function EventIllustration({ kind }: { kind: WeddingEvent["icon"] }) {
  return <svg viewBox="0 0 220 210" className="event-illustration" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind === "leaf" && <><ellipse cx="110" cy="111" rx="62" ry="17" /><path d="M48 112 Q57 159 110 162 Q163 159 172 112 M75 154 L70 168 Q110 182 151 168 L145 154 M73 107 Q86 67 105 91 Q110 63 130 93 Q150 77 156 111 M97 87 L86 46 Q87 39 94 43 L111 81 M57 179 Q104 194 163 179" /><Flower x={38} y={139} /><Flower x={181} y={156} /><Flower x={158} y={55} /><path d="M158 70 Q159 91 180 104 M164 83 Q186 70 186 63 Q167 65 164 83Z M46 96 Q28 80 32 58 Q45 69 46 96Z M55 49 L51 37 M63 44 L68 32" /></>}
    {kind === "hand" && <><path d="M66 188 L61 130 Q42 108 39 93 Q37 83 46 83 L62 102 L60 47 Q60 32 68 34 Q74 35 74 47 L78 87 L79 29 Q79 18 87 21 Q94 24 92 39 L93 86 L99 32 Q102 21 109 26 Q115 30 111 45 L108 91 L121 52 Q125 44 131 49 Q137 53 131 67 L120 117 Q119 145 112 161 L111 190Z" /><path d="M74 182 L108 181 M72 171 L111 171 M76 131 Q96 109 109 132 Q98 153 76 131Z M81 132 Q96 120 103 132 Q96 142 81 132Z M65 105 Q78 103 86 112 M95 100 Q108 98 118 108 M65 56 L75 55 M79 45 L92 46 M97 52 L110 54 M117 68 L129 72" /><Flower x={95} y={132} scale={0.45} /><Flower x={161} y={70} /><Flower x={163} y={155} scale={0.8} /><path d="M153 175 Q175 132 163 85 M165 113 Q187 101 188 90 Q170 94 165 113Z M164 133 Q141 120 145 112 Q160 115 164 133Z" /></>}
    {kind === "music" && <><g transform="translate(0 9) rotate(-4 110 110)"><Couple celebrating /></g><path d="M15 111 V90 L32 86 V105 M15 111 Q5 107 7 115 Q14 122 15 111 M32 105 Q23 102 24 110 Q30 116 32 105 M190 117 V97 L209 94 V110 M190 117 Q181 115 181 121 Q189 127 190 117 M209 110 Q199 108 200 115 Q208 123 209 110" /></>}
    {kind === "rings" && <Couple />}
    {kind === "glass" && <><Couple celebrating /><path d="M23 13 Q39 3 50 11 M171 12 Q184 2 202 12" /><Flower x={43} y={16} scale={0.6} /><Flower x={180} y={16} scale={0.6} /></>}
    <path d="M36 201 Q110 193 183 201" strokeWidth="1.2" />
  </svg>;
}