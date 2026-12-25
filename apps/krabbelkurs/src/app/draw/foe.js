// The opponents of the week. The mood changes the face and a few small extras, the figure stays where it is.
const INK = '#14272c'
const path = (d, fill, width = 5) => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${width}"/>`
const line = (d, width = 5, colour = INK) => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}"/>`
const tube = (d, width, colour) => line(d, width + 10) + line(d, width, colour)
const disc = (x, y, r, fill = '#fff', width = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${width ? ` stroke="${INK}" stroke-width="${width}"` : ''}/>`
const star = (x, y, r, fill = '#ffe45c') => path(`M${Array.from({ length: 10 }, (_, i) => [x + Math.sin(i * Math.PI / 5) * (i % 2 ? r * .5 : r), y - Math.cos(i * Math.PI / 5) * (i % 2 ? r * .5 : r)].map((n) => n.toFixed(1)).join(' ')).join('L')}Z`, fill, 3.5)
const words = (x, y, size, text, fill) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Lilita One, Arial Rounded MT Bold, sans-serif" font-size="${size}" fill="${fill}">${text}</text>`
const both = (draw) => draw(-1) + draw(1)

// x, y: between the eyes; r: eye size; gap: from the middle to an eye; drop: from the eyes to the mouth; w: half the mouth.
// hollow: eyes without anything inside.
function face(mood, { x, y, r, gap, drop, w, hollow }) {
  const white = hollow ? INK : '#fff', m = y + drop
  const brow = (inner, outer) => both((s) => line(`M${x + s * (gap - r * .8)} ${y + inner}L${x + s * (gap + r * 1.05)} ${y + outer}`, 7))
  if (mood === 'hit') return both((s) => line(`M${x + s * (gap + r * .8)} ${y - r * .7}L${x + s * (gap - r * .6)} ${y}L${x + s * (gap + r * .8)} ${y + r * .7}`, 6))
    + path(`M${x - w * .5} ${m + 2}q0-${w * .6} ${w * .5}-${w * .6}t${w * .5} ${w * .6}q0 ${w * .7}-${w * .5} ${w * .7}t-${w * .5}-${w * .7}Z`, '#7a1836', 4.5)
  if (mood === 'down') return both((s) => { const c = x + s * gap, k = r * .65; return line(`M${c - k} ${y - k}l${2 * k} ${2 * k}M${c + k} ${y - k}l${-2 * k} ${2 * k}`, 6) })
    + path(`M${x + w * .1} ${m}v${w * .5}a${w * .28} ${w * .28} 0 0 0 ${w * .56} 0v-${w * .5}Z`, '#ff7fa8', 4) + line(`M${x - w * .8} ${m + 2}q${w * .4}-${w * .5} ${w * .8} 0t${w * .8} 0`)
  if (mood === 'gloat') return both((s) => path(`M${x + s * (gap - r * .97)} ${y + r * .24}A${r} ${r} 0 1 ${s === 1 ? 0 : 1} ${x + s * (gap + r * .94)} ${y - r * .34}Z`, white, 4.5) + (hollow ? '' : disc(x + s * (gap - r * .15), y + r * .4, r * .32, INK, 0)))
    + brow(r * .2, -r * .5)
    + path(`M${x - w} ${m - w * .35}q${w} ${w * .5} ${2 * w} 0-${w * .1} ${w * 1.15}-${w} ${w * 1.15}t-${w}-${w * 1.15}Z`, '#fff', 4.5) + line(`M${x - w * .5} ${m - w * .1}l${w * .1} ${w * .7}M${x} ${m}v${w * .7}M${x + w * .5} ${m - w * .1}l-${w * .1} ${w * .7}`, 3)
  return both((s) => (hollow ? `<ellipse cx="${x + s * gap}" cy="${y}" rx="${r * .8}" ry="${r}" fill="${INK}"/>` : disc(x + s * gap, y, r, '#fff', 4.5) + disc(x + s * (gap - r * .25), y + r * .15, r * .4, INK, 0)))
    + brow(-r * .75, -r * 1.35) + path(`M${x + w * .2} ${m}l${w * .22} ${w * .5} ${w * .25}-${w * .55}Z`, '#fff', 3.5) + line(`M${x - w * .8} ${m + 3}q${w} ${w * .15} ${w * 1.6}-${w * .5}`)
}
// top: above the head, with the half width there. Sweat for a hit, stars for a knockout.
const extras = (mood, [x, y, w]) => mood === 'hit' ? both((s) => [[6, 12, 1], [15, 30, .75]].map(([dx, dy, k]) => { const a = x + s * (w + dx), b = y + dy; return path(`M${a + s * 9 * k} ${b - 12 * k}Q${a + s * 13 * k} ${b + 5 * k} ${a + s * 3 * k} ${b + 6 * k}T${a + s * 9 * k} ${b - 12 * k}Z`, '#bfe6ff', 3.5) }).join(''))
  : mood === 'down' ? star(x - w, y + 6, 11) + star(x, y - 6, 14) + star(x + w, y + 6, 11) : ''
const glove = (x, y) => disc(x, y, 9, '#fff', 4.5)

const FIGURES = {
  // A paragraph sign on a hobby horse.
  staat: {
    at: { x: 88, y: 76, r: 11, gap: 12.5, drop: 18.5, w: 12.5, top: [88, 6, 42] },
    draw: (f) => tube('M22 184 146 92', 8, '#d9a066') + disc(24, 183, 13, '#6fb1ff') + disc(24, 183, 3, INK, 0)
      + path('M136 62q-14 4-13 24l1 24q14 10 30-2l3-16 21 11q12 0 12-12l-20-32-8-3-2-16-10 13q-9 1-14 9Z', '#b87840') + path('M150 44q-22 4-27 26-5 14 0 34l10-6-4-12 9-5-4-11 10-4-2-11Z', '#5b341b', 4) + disc(160, 72, 6, '#fff', 3.5) + disc(162, 73, 2.5, INK, 0) + line('M179 91l4 3', 4) + line('M176 66 164 86M168 79 141 97', 4.5, '#ea4530')
      + line('M101 160l4 14M76 160l-6 17', 8) + path('M97 170h14l10 11q0 5-5 5H96ZM62 174h14l10 11q0 5-5 5H61Z', '#5b341b', 4)
      + '<ellipse cx="88" cy="80" rx="33" ry="26" fill="#fff4d8"/>' + tube('M113 26Q107 9 88 9 63 9 63 29 63 43 80 52M96 108Q114 118 114 136 114 158 88 158 67 158 62 139M88 51a37 29.500 0 1 1-.1 0Z', 11, '#d8324a')
      + f + path('M61 11q2-18 27-18t28 16q10 1 14 6-34 5-69-4Z', '#2b3f73', 4.5) + line('M46 90q-22 6-24-18M124 100q10 4 15-4', 7) + line('M16 88 34 30', 5.5, '#5b341b') + path('M34 32q-3-14 5-18 8 6 2 18Z', '#5b341b', 3) + glove(22, 68) + glove(139, 97),
  },
  // A plug with a loose wire.
  informatik: {
    at: { x: 100, y: 88, r: 16, gap: 20, drop: 34, w: 23, top: [100, 18, 52] },
    draw: (f) => line('M38 186l-16-8M38 187H18M38 188l-15 9', 8) + line('M38 186l-16-8', 3.5, '#ff8a3c') + line('M38 187H18', 3.5, '#ffe45c') + line('M38 188l-15 9', 3.5, '#6cc04a') + tube('M100 156Q101 188 74 182 50 176 38 187', 9, '#5b7680')
      + line('M50 108q-24 2-26-22M150 108q22 6 24 28', 7) + path('M70 22q0-6 7-6t7 6v32H70ZM116 22q0-6 7-6t7 6v32h-14Z', '#cfd9dc') + path('M94 20l12 2-8 9 11 3-17 16 5-12-10-3Z', '#ffe45c', 3.5)
      + path('M56 48h88q10 0 10 11l-5 66q-3 29-28 29H79q-25 0-28-29l-5-66q0-11 10-11Z', '#4a86f0') + line('M58 62l3 34', 6, '#a9c8ff') + path('M84 152h32v10H84Z', '#2459c4')
      + f + path('M26 40 6 70l15 1-8 24 25-32-15-2 12-19Z', '#ffe45c', 4) + glove(24, 84) + path('M172 128l-10 24 11-1-4 22 19-29-12 1 6-17Z', '#ffe45c', 4) + glove(173, 135),
  },
  // Root sign and carrot in one, with something under it that has no real root.
  mathe: {
    at: { x: 86, y: 82, r: 15, gap: 18, drop: 32, w: 20, top: [82, 22, 50] },
    draw: (f) => path('M70 42Q44 34 46 10q18 0 26 18Q70 4 88-4q14 12 8 34 8-16 26-14 0 20-26 28Z', '#6cc04a') + line('M80 40 62 22M86 38V14M92 40l16-14', 4, '#2f7d22')
      + path('M112 36h74q9 0 9 9v31h-17V57h-66Z', '#ff8a2c') + path('M54 122 34 98 17 113 5 99 29 77q6-5 11 1l24 26Z', '#ff8a2c')
      + path('M46 44q38-14 80 0 14 8 6 32L98 178q-8 18-15 0L38 78q-8-24 8-34Z', '#ff8a2c') + line('M50 56q-6 6-3 18', 6, '#ffc48f') + line('M54 114l15 3M112 134l-15 2M80 158l10 2M124 96l-9 1', 4.5, '#c4500c')
      + line('M60 128l-12 8M110 146l12 9M76 166l-9 7', 4) + f + tube('M140 108h15M165 96l11-9v40', 7, '#fff4d8'),
  },
  // A cursor with nothing behind its eyes, pointing at nothing.
  java: {
    at: { x: 93, y: 102, r: 13, gap: 16.5, drop: 26, w: 15, hollow: true, top: [112, 32, 52] },
    draw: (f) => `<circle cx="30" cy="22" r="16" fill="none" stroke="${INK}" stroke-width="10"/><circle cx="30" cy="22" r="16" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="butt" stroke-dasharray="7 5.566"/>`
      + line('M146 122q30 2 30-22M56 126q-24 4-26 26', 7) + path('M50 30q0-10 8-3l108 94q7 7-3 8l-38 3 24 47q2 5-3 7l-15 7q-5 2-7-3l-23-47-27 27q-7 6-7-4Z', '#c3b2ff') + line('M61 54l6 62', 6, '#eee8ff')
      + f + path('M18 150h26l-3 24q-10 5-20 0Z', '#fff', 4) + line('M18 156h-6q-5 8 9 11', 4) + '<ellipse cx="31" cy="151" rx="13" ry="4.500" fill="#8a4b25" stroke="#14272c" stroke-width="4"/>' + glove(42, 146) + path('M170 104v-26a5 5 0 0 1 10 0v18q10 2 7 12-6 9-16 5-8-4-1-9Z', '#fff', 4.5),
  },
  // A form with two carbon copies and a stamp in its hand.
  verwaltung: {
    at: { x: 94, y: 80, r: 15, gap: 20, drop: 30, w: 21, top: [94, 8, 52] },
    draw: (f) => line('M80 170v18h-13M112 170v18h13', 7) + path('M54 34h104v142H54Z', '#ffd25a') + path('M46 26h104v144H46Z', '#ff9fb8') + path('M38 18h84l22 22v124H38Z', '#fffaf0') + path('M122 18v22h22Z', '#e3d9c4')
      + words(77, 38, 15, '08/15-B', '#b3214b') + line('M50 47h58', 3.5, '#a9b5b5') + path('M50 128h11v11H50ZM50 145h11v11H50Z', '#fff', 3.5) + line('M52 132l4 4 8-12', 4, '#ea4530') + line('M69 134h22M69 151h14', 4, '#a9b5b5')
      + `<g transform="rotate(-13 112 144)"><rect x="89" y="132" width="47" height="22" rx="4" fill="none" stroke="#d8324a" stroke-width="4"/>${words(112.500, 149, 17, 'NEIN', '#d8324a')}</g>`
      + f + line('M38 100q-24 6-20 30 3 10 20 8M144 98q24 2 30-14', 7) + glove(38, 137) + path('M160 74h30v11h-30Z', '#3a525b', 4.5) + path('M169 74q1-14-4-22h20q-5 8-4 22Z', '#c98444', 4.5) + disc(175, 44, 12, '#e09a55', 4.5) + glove(172, 64),
  },
  // A question mark that takes notes.
  polizei: {
    at: { x: 100, y: 60, r: 14, gap: 19, drop: 26, w: 14, top: [100, 2, 50] },
    draw: (f, mood) => `<ellipse cx="100" cy="66" rx="46" ry="44" fill="#fff4d8" stroke="${INK}" stroke-width="5"/>${tube('M54 84Q42 16 100 16 152 16 152 64 152 98 122 111 102 119 102 142', 17, '#ffcb3d')}${line('M56 44q10-24 34-28', 5, '#fff0b8')}` + disc(102, 176, 15, '#ffcb3d')
      + f + `<g fill="none" stroke="#d8324a" stroke-width="5"${mood === 'down' ? ' transform="rotate(-17 100 74)"' : ''}>${both((s) => `<circle cx="${100 + s * 20}" cy="60" r="18"/>`)}</g>`
      + line('M92 130q-18 10-32 2M112 130q24 10 42-6', 7) + path('M18 104l36-7 8 46-36 7Z', '#fff', 4.5) + path('M17 99l36-7 2 11-36 7Z', '#5aa8ff', 4.5) + line('M28 119l22-4M30 129l22-4M31 138l12-2', 3.5, '#8fa3a8') + glove(60, 131)
      + path('M150 138l22-44 11 5-22 44-12 9Z', '#6cc04a', 4) + path('M172 94l4-8 11 5-4 8Z', '#ff7fa8', 4) + glove(159, 122),
  },
}

export function foe(theme, mood = 'idle') {
  const { at, draw } = FIGURES[theme] ?? FIGURES.staat
  const body = draw(face(mood, at), mood) + extras(mood, at.top)
  return `<svg class="foe" viewBox="0 0 200 200" style="overflow:visible" aria-hidden="true"><g stroke-linecap="round" stroke-linejoin="round"${mood === 'down' ? ' transform="rotate(9 100 190)"' : ''}>${body}</g></svg>`
}
