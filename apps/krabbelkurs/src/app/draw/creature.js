// The collectible bugs. The topic id decides everything; the number at its end moves every feature on, so neighbours never match.
const INK = '#14272c'
const hash = (text) => [...text].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261)
const disc = (x, y, r, fill = '#fff', more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${more}/>`
const line = (d, width = 3, colour = INK) => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}"/>`
const shape = (d, fill, width = 3.5) => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${width}"/>`
const ball = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1-${2 * r} 0Z`
const starPath = (x, y, r) => `M${Array.from({ length: 10 }, (_, i) => [x + Math.sin(i * Math.PI / 5) * (i % 2 ? r * .5 : r), y - Math.cos(i * Math.PI / 5) * (i % 2 ? r * .5 : r)].map((n) => n.toFixed(1)).join(' ')).join('L')}Z`
const cloud = Array.from({ length: 11 }, (_, i) => [50 + Math.sin(i * 2 * Math.PI / 11) * 26, 57 - Math.cos(i * 2 * Math.PI / 11) * 25].map((n) => n.toFixed(1)))
// base, accent, light
const COLOURS = [['#ff8fb0', '#c93a75', '#ffd3df'], ['#4fc9b5', '#12786c', '#c4f3ea'], ['#ffcb3d', '#d97a00', '#fff0b8'], ['#6fb1ff', '#2459c4', '#d3e7ff'], ['#ff8a45', '#b8400f', '#ffd9bd'], ['#b48cff', '#6a3cc4', '#e6d9ff'], ['#9bd84f', '#3f8a1c', '#e2f7bf'], ['#ee5a48', '#97201a', '#ffc4ba'], ['#e9d3a8', '#9a6a35', '#fff6e0'], ['#8fa6b8', '#41586b', '#dbe5ec']]
// d: body; eye, mouth: [x, y]; gap: eye distance; top: where antennae grow; foot: bottom; side: left, right, height; neck: x, y, half width
const BODIES = [
  { d: ball(50, 56, 27), eye: [50, 49], mouth: [50, 65], gap: 11, top: [50, 31], foot: 81, side: [25, 75, 60], neck: [50, 76, 18], spots: [[31, 62, 4], [69, 61, 5], [64, 72, 3], [37, 73, 3.5], [50, 34, 3]], stripes: 'M25 65q8-2 9 1M30 74q7-3 9 0M75 65q-8-2-9 1M70 74q-7-3-9 0M50 31v6M41 32l1 5M59 32l-1 5', belly: [50, 70, 17, 10] },
  { d: 'M33 38a17 17 0 0 1 34 0v31a17 17 0 0 1-34 0Z', eye: [50, 37], mouth: [50, 51], gap: 9, top: [50, 23], foot: 84, side: [34, 66, 63], neck: [50, 65, 17], spots: [[42, 66, 4], [57, 72, 5], [45, 78, 3], [60, 62, 2.500]], stripes: 'M35 64h30M35 71h30M37 78h26', belly: [50, 72, 11, 10] },
  { d: 'M12 65q0-23 38-23t38 23q0 18-20 18H32q-20 0-20-18Z', eye: [50, 54], mouth: [50, 67], gap: 13, top: [50, 43], foot: 81, side: [15, 85, 66], neck: [50, 80, 25], spots: [[22, 63, 4.500], [78, 62, 5], [28, 74, 3.500], [73, 74, 3.500], [30, 53, 3], [70, 52, 2.500]], stripes: 'M22 53l3 25M29 49l2 9M78 53l-3 25M71 49l-2 9', belly: [50, 74, 22, 7] },
  { d: 'M50 19C36 19 36 34 32 46 28 55 19 60 19 71 19 82 34 86 50 86S81 82 81 71C81 60 72 55 68 46 64 34 64 19 50 19Z', eye: [50, 38], mouth: [50, 53], gap: 9, top: [50, 21], foot: 84, side: [23, 77, 66], neck: [50, 67, 26], spots: [[31, 68, 4.500], [68, 67, 5.500], [44, 75, 4], [59, 78, 3], [27, 77, 2.500]], stripes: 'M23 67q27 7 54 0M22 76q28 8 56 0', belly: [50, 73, 20, 10] },
  { d: 'M52 15Q51 32 68 42 83 52 81 66 78 85 50 85T19 66Q17 52 32 42 47 32 52 15Z', eye: [50, 54], mouth: [50, 69], gap: 11, top: [50, 32], foot: 83, side: [21, 79, 65], neck: [50, 79, 22], spots: [[27, 63, 4], [73, 62, 4.500], [68, 74, 3], [32, 74, 3.500], [50, 36, 3]], stripes: 'M45 35q5 3 11-1M38 41q12 6 25-1M21 68q8-1 10 3M79 68q-8-1-10 3', belly: [50, 74, 19, 8] },
  { d: 'M30 30 71 33q7 1 6 8l-3 36q-1 7-8 7l-34-1q-7 0-8-7l-3-37q0-9 9-9Z', eye: [50, 47], mouth: [50, 63], gap: 11, top: [50, 32], foot: 82, side: [25, 75, 62], neck: [50, 76, 24], spots: [[32, 63, 4], [67, 62, 4.500], [36, 75, 3], [64, 74, 3], [67, 39, 2.500]], stripes: 'M33 32l1 6M42 32v6M58 33v6M67 34l-1 6M26 64h7M27 72h7M74 65h-7M73 73h-7', belly: [50, 70, 17, 10] },
  { d: ball(35, 51, 23), back: [[86, 74, 9], [74, 69, 12], [58, 67, 14]], eye: [35, 46], mouth: [35, 60], gap: 10, top: [35, 30], foot: 82, side: [14, 57, 56], neck: [35, 70, 17], spots: [[18, 57, 3], [52, 57, 3], [66, 71, 3.500], [79, 68, 3], [87, 76, 2.500]], stripes: 'M65 58q5 8 2 16M80 61q4 7 1 14M16 58h6M54 58h-6', belly: [35, 63, 13, 8] },
  { d: `M${cloud[0].join(' ')}${[...cloud.slice(1), cloud[0]].map(([x, y]) => `A8.500 8.500 0 0 1 ${x} ${y}`).join('')}Z`, eye: [50, 51], mouth: [50, 66], gap: 11, top: [50, 30], foot: 84, side: [22, 78, 60], neck: [50, 78, 19], spots: [[29, 60, 4], [71, 63, 4], [38, 35, 3], [62, 36, 3], [35, 74, 3], [66, 74, 3]], stripes: 'M25 58q5 4 8 0M27 68q5 4 8 0M75 58q-5 4-8 0M73 68q-5 4-8 0M45 33q5 4 10 0', belly: [50, 70, 17, 10] },
  { d: 'M9 86Q6 34 27 34T47 66q2 8 12 8h24q10 2 11 12Z', snail: true, eye: [27, 48], mouth: [27, 62], gap: 7.500, top: [27, 36], foot: 84, side: [11, 44, 66], neck: [27.500, 72, 18], spots: [[18, 78, 3], [32, 80, 2.500], [50, 80, 2.500], [66, 80, 2.500], [80, 81, 2.500]], stripes: 'M55 79v5M65 79v5M75 79v5M85 80v4', belly: [28, 77, 13, 5] },
]
const pupil = (x, y, r = 3) => disc(x, y, r, INK)
const eye = (x, y, r, dx = 0, dy = 0, p = r * .42) => disc(x, y, r, '#fff', ` stroke="${INK}" stroke-width="2.500"`) + pupil(x + dx, y + dy, p.toFixed(1))
const lid = (x, y, r, fill) => shape(`M${x - r} ${y}a${r} ${r} 0 0 1 ${2 * r} 0Z`, fill, 2.5)
// Each gives the drawing and the [x, y, r] of every eye, for the glasses.
const EYES = [
  (x, y, g) => [[[x - g, y, g * .8], [x + g, y, g * .8]], ([a, b]) => eye(...a, 2.5, -1) + eye(...b, -2.5, -1)],
  (x, y, g) => [[[x, y, g * 1.15]], ([a], c) => eye(...a, 1, 3) + lid(...a, c[1])],
  (x, y, g) => [[[x - g * 1.25, y + 1, g * .58], [x, y - 3, g * .68], [x + g * 1.25, y + 1, g * .58]], (all) => all.map((e, i) => eye(...e, 1.5 - i * 1.5, 1.5)).join('')],
  (x, y, g) => [[[x - g * .8, y, g * 1.05], [x + g * 1.05, y + 2, g * .6]], ([a, b]) => eye(...a, 2, 2, 3) + eye(...b, -1, 1, 2.5)],
  (x, y, g) => [[[x - g, y, g * .8], [x + g, y, g * .8]], (all, c) => all.map((e) => eye(...e, 0, 3) + lid(...e, c[1])).join('')],
  (x, y, g) => [[[x - g, y, g * .85], [x + g, y, g * .85]], ([a, b]) => eye(...a, -3, -3, 2.6) + eye(...b, 3, 3, 2.6)],
  (x, y, g) => [[[x - g * .9, y + 1, g * .72], [x + g * .9, y + 1, g * .72]], ([a, b]) => eye(...a, 1.5, 0) + eye(...b, -1.5, 0) + line(`M${x - g * 1.8} ${y - g * .9}L${x} ${y - g * .35}L${x + g * 1.8} ${y - g * .9}`, 4)],
  (x, y, g) => [[[x, y, g * 1.2]], ([[a, b, r]]) => line(`M${a - r * .8} ${b - r * .8}l-4-4M${a} ${b - r}v-5M${a + r * .8} ${b - r * .8}l4-4`, 2.5) + eye(a, b, r, 0, -1, r * .5) + disc(a + 2, b - 4, r * .16)],
]
const MOUTHS = [
  (x, y) => shape(`M${x - 8} ${y - 3}h16q-1 10-8 10t-8-10Z`, '#7a1836', 2.5) + `<path d="M${x - 4} ${y + 4}q4-4 8 0-4 4-8 0Z" fill="#ff7fa8"/>`,
  (x, y) => line(`M${x - 9} ${y - 2}q9 7 18 0`) + shape(`M${x + 1} ${y + 1}v6h5v-7Z`, '#fff', 2),
  (x, y) => line(`M${x - 9} ${y}q3-5 6 0t6 0 6 0`),
  (x, y) => shape(ball(x, y, 4.5), '#7a1836', 2.5),
  (x, y) => shape(`M${x - 10} ${y - 4}h20v3q0 7-7 7h-6q-7 0-7-7Z`, '#fff', 2.5) + line(`M${x - 4} ${y - 3}v8M${x + 3} ${y - 3}v8`, 1.8),
  (x, y) => shape(`M${x} ${y}v5a4 4 0 0 0 8 0v-6Z`, '#ff7fa8', 2.5) + line(`M${x - 9} ${y - 2}q9 4 18 0`),
  (x, y) => shape(`M${x - 7} ${y + 1}l2.5-7 2.500 7ZM${x + 7} ${y + 1}l-2.5-7-2.500 7Z`, '#fff', 2) + line(`M${x - 10} ${y + 2}q10-3 20 0`),
  (x, y) => line(`M${x - 8} ${y - 1}q1 5 4 5t4-5q1 5 4 5t4-5`),
  (x, y) => line(`M${x - 6} ${y + 2}q8 3 13-5M${x + 5} ${y - 4}l4 2`),
]
const FEELERS = [
  (x, y, c) => line(`M${x - 6} ${y}q-2-16-13-15M${x + 6} ${y}q2-16 13-15`) + shape(ball(x - 20, y - 14, 3.5) + ball(x + 20, y - 14, 3.5), c[1], 2.5),
  (x, y, c) => line(`M${x} ${y}q-3-7 1-12`) + shape(ball(x + 1, y - 15, 5), c[2], 2.5),
  (x, y, c) => shape(`M${x - 15} ${y + 5}q-6-11 0-18 6 5 9 14ZM${x + 15} ${y + 5}q6-11 0-18-6 5-9 14Z`, c[2], 3),
  (x, y) => line(`M${x - 5} ${y}l-6-13M${x - 1} ${y}v-15M${x + 3} ${y}l7-12`, 3.5),
  (x, y) => line(`M${x - 5} ${y}q-1-14-9-14t-5 7q4 2 5-2M${x + 5} ${y}q1-14 9-14t5 7q-4 2-5-2`),
  (x, y, c) => shape(`M${x - 13} ${y + 4}q-2-15 6-15 3-7 8-3 7-4 9 4 6 3 3 14Z`, c[1], 3),
  (x, y, c) => line(`M${x} ${y}v-8`) + shape(`M${x} ${y - 7}q-14 1-13-9 9-2 13 9 3-11 13-9 1 10-13 9Z`, '#7fcf4d', 2.5),
]
const shoe = (x, y, side, c) => shape(`M${x - side * 4} ${y - 7}h${side * 6}q${side * 9} 1 ${side * 9} 7h${side * -15}Z`, c, 2.5)
const LEGS = [
  ([l, r], b, c, x) => line(`M${x - 9} ${b - 3}V90M${x + 9} ${b - 3}V90`) + shoe(x - 9, 94, -1, c[1]) + shoe(x + 9, 94, 1, c[1]),
  ([l, r, y]) => line(`M${l + 4} ${y - 8}l-12-7M${l + 2} ${y + 1}H${l - 11}M${l + 5} ${y + 9}l-11 10M${r - 4} ${y - 8}l12-7M${r - 2} ${y + 1}h13M${r - 5} ${y + 9}l11 10`, 4),
  ([l, r], b, c, x) => [-1.5, -.5, .5, 1.5].map((i) => shape(`M${x + i * 9 - 3} ${b - 6}v10a3 3 0 0 0 6 0v-10Z`, c[1], 2.5)).join(''),
  ([l, r, y]) => line(`M${l + 4} ${y - 4}l-11-12-3 14M${l + 4} ${y + 4}l-13-3-3 17M${l + 8} ${y + 14}l-8 1-2 10M${r - 4} ${y - 4}l11-12 3 14M${r - 4} ${y + 4}l13-3 3 17M${r - 8} ${y + 14}l8 1 2 10`, 3),
  ([l, r], b, c, x) => shape(`M${x - 22} 93q0-11 11-11t10 11ZM${x + 22} 93q0-11-11-11t-10 11Z`, c[1], 3),
  ([l, r, y], b, c, x) => shape(`M${l + 4} ${y}q-6-22-17-15-7 9 3 13-8 7 14 10ZM${r - 4} ${y}q6-22 17-15 7 9-3 13 8 7-14 10Z`, c[2], 3) + line(`M${x - 6} ${b}v9h-5M${x + 6} ${b}v9h5`),
]
const PATTERNS = [
  (b, c) => b.spots.map((s) => disc(...s, c[1])).join(''),
  (b, c) => line(b.stripes, 4, c[1]),
  (b, c) => `<ellipse cx="${b.belly[0]}" cy="${b.belly[1]}" rx="${b.belly[2]}" ry="${b.belly[3]}" fill="${c[2]}"/>`,
  (b, c) => b.spots.map(([x, y, r]) => `<path d="${starPath(x, y, r * 1.5)}" fill="${c[2]}"/>`).join(''),
  (b) => [-1, 1].map((s) => `<ellipse cx="${b.mouth[0] + s * b.gap * 1.45}" cy="${b.mouth[1] - 3}" rx="4" ry="2.800" fill="#ff5f86"/>`).join(''),
]
const EXTRAS = {
  brille: (b, eyes) => eyes.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 2.5}" fill="none" stroke="${INK}" stroke-width="6"/><circle cx="${x}" cy="${y}" r="${r + 2.5}" fill="none" stroke="#ff4f6d" stroke-width="3"/>`).join('') + (eyes.length === 1 ? line(`M${eyes[0][0] + eyes[0][2] + 2} ${eyes[0][1] + 3}q7 10 2 22`, 2.5, '#ffc81f') : ''),
  fliege: ({ neck: [x, y] }) => shape(`M${x} ${y}l-13-7q-3 7 0 14ZM${x} ${y}l13-7q3 7 0 14Z`, '#ea4530', 3) + shape(ball(x, y, 3.5), '#ffd25a', 2.5),
  schal: ({ neck: [x, y, w] }) => shape(`M${x + w * .3} ${y}l9 1 3 12-10 2Z`, '#ffd25a', 3) + shape(`M${x - w - 2} ${y - 5}q${w + 2} 8 ${2 * w + 4} 0l1 8q-${w + 3} 9-${2 * w + 6} 0Z`, '#ffd25a', 3) + line(`M${x - w * .55} ${y - 1}l-1 6M${x} ${y + 1}v6M${x + w * .6} ${y - 1}l1 6`, 3.5, '#ea4530'),
  koffer: ({ side: [, r, y], snail, back }) => (snail || back ? '' : line(`M${r - 3} ${y}Q${Math.max(r + 6, 84)} ${y - 2} 84 74`, 4)) + line('M79 77v-4h10v4', 3) + shape('M72 77h24v17H72Z', '#b06a35', 3) + line('M72 84h24', 2.5) + shape('M81.500 82h5v5h-5Z', '#ffd25a', 2),
  bart: ({ mouth: [x, y] }) => shape(`M${x} ${y - 4}q-6-5-11 0-3 3-6 0 0 8 8 8 7 0 9-4 2 4 9 4 8 0 8-8-3 3-6 0-5-5-11 0Z`, '#6b3a1c', 2.5),
}

// stage 0 = not met, 1 = met, 2 = with an extra, 3 = golden
export function creature(seed, stage) {
  const [, name, digits] = String(seed).match(/^(.*?)(\d*)$/)
  const turn = (list, key, step) => list[(hash(name + key) + Number(digits || 0) * step) % list.length]
  const b = turn(BODIES, 'body', 2), c = turn(COLOURS, 'colour', 3)
  const [spots, face] = turn(EYES, 'eyes', 3)(...b.eye, b.gap)
  const legs = b.snail ? '' : b.back ? line('M26 72v13h-5M42 72v13h-5M58 78v11h-5M74 78v11h-5M87 80v8h-4', 3.5) : turn(LEGS, 'legs', 1)(b.side, b.foot, c, b.eye[0])
  const house = b.snail ? shape(ball(66, 50, 25), c[2]) + line('M66 74A24 24 0 0 0 66 34a16 16 0 0 0 0 32 11 11 0 0 0 0-22 6 6 0 0 0 0 12', 4, c[1]) : (b.back ?? []).map((s) => shape(ball(...s), c[0])).join('')
  const figure = legs + house + turn(FEELERS, 'feelers', 2)(...b.top, c) + shape(b.d, c[0])
  const plain = figure + turn(PATTERNS, 'pattern', 2)(b, c) + line(b.d, 3.5) + turn(MOUTHS, 'mouth', 2)(...b.mouth) + face(spots, c)
  const wrap = (body) => `<svg class="creature" viewBox="0 0 100 100" aria-hidden="true"><g stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  if (!(stage > 0)) return wrap(figure.replace(/#[0-9a-f]{3,6}/g, 'currentColor'))
  if (stage < 2) return wrap(plain)
  const dressed = plain + turn(Object.values(EXTRAS), 'extra', 1)(b, spots)
  if (stage < 3) return wrap(dressed)
  const rim = figure.replace(/#[0-9a-f]{3,6}/g, '#fff8d6').replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${Number(w) + 6}"`)
  const rays = Array.from({ length: 28 }, (_, i) => { const a = i * Math.PI / 14, r = i % 2 ? 40 : 49; return `${(50 + Math.sin(a) * r).toFixed(1)} ${(51 - Math.cos(a) * r).toFixed(1)}` }).join('L')
  return wrap(`<path d="M${rays}Z" fill="#ffc21f" stroke="#ffc21f" stroke-width="2"/>${rim}${dressed}${shape(starPath(86, 15, 12), '#ffe45c', 3)}`)
}
