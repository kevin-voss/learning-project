// Semi with her wardrobe. Without a hat and with the red shell she looks exactly as she did before she had one.
const INK = '#14272c'
const star = (x, y, r, fill) => `<path d="M${x} ${y - r}l${r * .3} ${r * .6} ${r * .67} ${r * .1}-${r * .48} ${r * .48} ${r * .11} ${r * .67}-${r * .6}-${r * .31}-${r * .6} ${r * .31} ${r * .11}-${r * .67}-${r * .48}-${r * .48} ${r * .67}-${r * .1}Z" fill="${fill}"/>`
const twinkle = (x, y, r, fill = '#fff') => `<path d="M${x} ${y - r}q${r * .15} ${r * .85} ${r} ${r}q-${r * .85} ${r * .15}-${r} ${r}q-${r * .15}-${r * .85}-${r}-${r}q${r * .85}-${r * .15} ${r}-${r}Z" fill="${fill}"/>`

// base, seam, shine; dots: one or more colours, taken in turn; mark: the semicolon; edge: a light rim around it.
export const SHELLS = {
  rot: { base: '#ea4530', seam: '#b52c1c', shine: '#ff9a86', dots: [INK], mark: INK },
  grau: { base: '#a3adad', seam: '#727e80', shine: '#dde3e2', dots: ['#566365'], mark: INK },
  marker: { base: '#dcf22c', seam: '#9db70a', shine: '#fbffd0', dots: ['#ff4f9a'], mark: INK },
  nacht: { base: '#24397f', seam: '#14235a', shine: '#6f8be0', dots: ['#ffd25a'], mark: '#ffe28c', stars: true },
  disco: { base: '#8a4be0', seam: INK, shine: '#fff', dots: ['#fff'], mark: INK, edge: '#fff', tiles: ['#ff5fa2', '#ffd25a', '#35c9b4', '#5aa8ff', '#b07cff', '#ff8a3c'] },
  gold: { base: '#f7b91c', seam: '#b97908', shine: '#fff6c4', dots: ['#a86a00'], mark: INK, glint: true },
}
// The mirror ball: the ellipse cut into rows and, at the seam, into halves.
function tiles(colours, cx, cy, rx, ry) {
  const rows = 5, y = (i) => cy - ry + (2 * ry * i) / rows, w = (i) => rx * Math.sqrt(Math.max(0, 1 - ((y(i) - cy) / ry) ** 2))
  return Array.from({ length: rows }, (_, i) => [-1, 1].map((side) => {
    const sweep = side < 0 ? 0 : 1, a = cx + side * w(i), b = cx + side * w(i + 1)
    return `<path d="M${cx} ${y(i)}H${a.toFixed(1)}A${rx} ${ry} 0 0 ${sweep} ${b.toFixed(1)} ${y(i + 1)}H${cx}Z" fill="${colours[(i * 2 + (side > 0 ? 3 : 0)) % colours.length]}"/>`
  }).join('')).join('')
}

const hat = (body) => `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${body}</g>`
// Drawn from the front in 100 x 80, standing on the head at (50, 80).
export const HATS = {
  party: hat(`<path d="M50 6 24 74q26 10 52 0Z" fill="#ff7fa8"/><path d="M41.600 28 58 27l5.500 14-28 3ZM30 58l39-3 6 16.500q-24 9-50 2Z" fill="#ffd25a" stroke="none"/><path d="M50 6 24 74q26 10 52 0Z" fill="none"/><circle cx="50" cy="7" r="9" fill="#5ad1c0"/>`),
  pudel: hat(`<path d="M20 66Q18 24 50 24t30 42Z" fill="#2f6fe0"/><path d="M22 48l9-9 9 9 10-9 10 9 9-9 9 9" fill="none" stroke="#fff" stroke-width="5"/><path d="M20 66Q18 24 50 24t30 42Z" fill="none"/><rect x="14" y="60" width="72" height="18" rx="9" fill="#fff"/><path d="M29 65v8M43 65v8M57 65v8M71 65v8" stroke="#9db4d8"/><circle cx="50" cy="16" r="14" fill="#fff"/><path d="M43 13q4-5 9-4M50 21q5 0 7-5" fill="none" stroke="#9db4d8" stroke-width="3"/>`),
  kaffee: hat(`<path d="M76 34h8a11 11 0 0 1 0 24h-4" fill="none" stroke-width="13"/><path d="M76 34h8a11 11 0 0 1 0 24h-4" fill="none" stroke="#fff" stroke-width="5"/><path d="M34 14h32v8H34Z" fill="#dfe8e6"/><path d="M26 22h48l6 52q-30 10-60 0Z" fill="#fff"/><path d="M50 34c-14 8-13 20-6 20 4 0 6-4 6-4s2 4 6 4c7 0 8-12-6-20Z" fill="#ea4530" stroke="none"/><path d="M20 66q30 9 60 0v7q-5 2-8 3v3a4 4 0 0 1-8 0v-1.500l-9 .5v6a4.500 4.500 0 0 1-9 0v-6q-14-.5-26-5Z" fill="#b9692f" stroke-width="3"/>`),
  bauhelm: hat(`<path d="M18 66Q18 20 50 20t32 46Z" fill="#ffc81f"/><path d="M42 21q0-8 8-8t8 8v43H42Z" fill="#ffe27a"/><path d="M30 34q-5 10-5 22" fill="none" stroke="#fff3bf" stroke-width="5"/><path d="M12 64q38-9 76 0 4 10-4 12-34-8-68 0-8-2-4-12Z" fill="#ffc81f"/>`),
  poempel: hat(`<path d="M45 48V-12a5 5 0 0 1 10 0v60Z" fill="#d9a066"/><path d="M50-8v42" stroke="#b0773e" stroke-width="2.500"/><path d="M40 40h20v10H40Z" fill="#a82c1c"/><path d="M20 72q0-26 30-26t30 26Z" fill="#d8432b"/><path d="M31 62q4-8 12-9" fill="none" stroke="#ff9a86"/><rect x="14" y="68" width="72" height="10" rx="5" fill="#a82c1c"/>`),
  dienst: hat(`<path d="M24 52 8 34Q14 14 50 14t42 20L76 52Z" fill="#34508f"/><path d="M18 33q8-10 24-12" fill="none" stroke="#7d9ade"/><path d="M23 48q27-7 54 0v16q-27-6-54 0Z" fill="#1d2f5c"/><path d="M20 64q30-9 60 0-4 16-30 16T20 64Z" fill="#0c181c"/><path d="M32 68q8-3 16-3" fill="none" stroke="#8fa3a8" stroke-width="3"/><path d="M50 24l4.600 9.600 10.500 1.400-7.700 7.300 1.900 10.500-9.300-5.100-9.300 5.100 1.900-10.500-7.700-7.300 10.500-1.400Z" fill="#ffd25a" stroke-width="3"/>`),
  zylinder: hat(`<path d="M29 68 25 6q25-7 50 0l-4 62Z" fill="#3a525b"/><path d="M34 14l2 28" stroke="#7d959d" stroke-width="5"/><path d="M27.500 46q22 6 45 0L71 64q-21 6-42 0Z" fill="#d8327a"/><path d="M8 66q4-6 12-2 30 8 60 0 8-4 12 2-2 12-42 12T8 66Z" fill="#3a525b"/>`),
  propeller: hat(`<path d="M18 68Q18 26 50 26t32 42Z" fill="#ffd25a"/><path d="M50 26q-18 8-17 42H18q0-42 32-42ZM50 26q18 8 17 42h15q0-42-32-42Z" fill="#35a7e0"/><path d="M50 26q-9 10-9 42h18q0-32-9-42Z" fill="#ea4530"/><path d="M14 66q36-8 72 0v8q-36 8-72 0Z" fill="#fff"/><path d="M50 26V10" stroke-width="5"/><g class="blades"><path d="M50 9Q30-6 14 4q-3 10 36 5Z" fill="#ff7fa8"/><path d="M50 9q20 15 36 5 3-10-36-5Z" fill="#5ad1c0"/></g><circle cx="50" cy="9" r="5" fill="#ffd25a"/>`),
  birne: hat(`<path d="M12 22 4 18M13 2 7-4M50-16v-8M87 2l6-6M88 22l8-4" stroke="#ffc12e" stroke-width="6"/><path d="M36 58q0-10-7-17a27 27 0 1 1 42 0q-7 7-7 17Z" fill="#ffe45c"/><path d="M43 57 40 32l6 6 4-7 4 7 6-6-3 25" fill="none" stroke="#e08a00" stroke-width="3.500"/><path d="M33 14q4-9 12-11" fill="none" stroke="#fff" stroke-width="5"/><path d="M34 58h32v8H34ZM32 66h36v9q-18 6-36 0Z" fill="#c4d0d2"/>`),
  doktor: hat(`<path d="M24 40v28q26 14 52 0V40Z" fill="#3b4a8f"/><path d="M50 10 96 32 50 54 4 32Z" fill="#5266c4"/><path d="M50 32 84 37v22" fill="none" stroke-width="7"/><path d="M50 32 84 37v22" fill="none" stroke="#ffd25a" stroke-width="3"/><path d="M80 56h8l4 20H76Z" fill="#ffd25a"/><ellipse cx="50" cy="32" rx="5" ry="3.500" fill="#ffd25a"/>`),
  krone: hat(`<path d="M22 70 14 24l19 17L50 12l17 29 19-17-8 46q-28 9-56 0Z" fill="#ffc81f"/><path d="M20.500 58q29 9 59 0L78 70q-28 9-56 0Z" fill="#ffe27a"/><circle cx="14" cy="22" r="6" fill="#ff7fa8"/><circle cx="50" cy="10" r="7" fill="#ea4530"/><circle cx="86" cy="22" r="6" fill="#ff7fa8"/><path d="M50 36l7 9-7 9-7-9Z" fill="#35a7e0" stroke-width="3"/>`),
}
// Only the hat may stick out, and only at the top: legs and shell end at the edge as ever.
const room = (top) => top && ' style="overflow:visible;clip-path:inset(-70% 0 0 0)"'
const pick = (look) => [SHELLS[look?.shell] ?? SHELLS.rot, HATS[look?.hat] ?? '']
const dots = (shell, list) => list.map(([x, y, r], i) => shell.stars ? star(x, y, r * 1.35, shell.dots[0]) : `<circle cx="${x}" cy="${y}" r="${r}" fill="${shell.dots[i % shell.dots.length]}"/>`).join('')

export function semiTop(look = {}) {
  const [s, top] = pick(look)
  const mark = `<circle cx="40" cy="46" r="7.500"/><path d="M33 62a7.500 7.500 0 1 1 13 5q-2 8-10 12 3-6 3-10a7 7 0 0 1-6-7Z"/>`
  return `<svg viewBox="0 0 80 96"${room(top)} aria-hidden="true"><g class="legs" stroke="${INK}" stroke-width="5" stroke-linecap="round"><line x1="20" y1="38" x2="4" y2="28"/><line x1="60" y1="38" x2="76" y2="28"/><line x1="14" y1="56" x2="0" y2="57"/><line x1="66" y1="56" x2="80" y2="57"/><line x1="20" y1="72" x2="6" y2="86"/><line x1="60" y1="72" x2="74" y2="86"/></g><path d="M31 11Q26 2 19 3M49 11Q54 2 61 3" fill="none" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/><ellipse cx="40" cy="21" rx="18" ry="14" fill="${INK}"/><circle cx="32" cy="15" r="5.500" fill="#fff"/><circle cx="48" cy="15" r="5.500" fill="#fff"/><circle cx="32.500" cy="13" r="2.500"/><circle cx="47.500" cy="13" r="2.500"/><ellipse cx="40" cy="57" rx="30" ry="33" fill="${s.base}"/>${s.tiles ? tiles(s.tiles, 40, 57, 30, 33) : ''}<path d="M40 25v64" stroke="${s.seam}" stroke-width="2.500"/>${s.edge ? `<g fill="${s.edge}" stroke="${s.edge}" stroke-width="6" stroke-linejoin="round">${mark}</g>` : ''}<g fill="${s.mark}">${mark}</g>${dots(s, [[20, 48, 4], [60, 48, 4], [21, 69, 4], [59, 69, 4]])}<path d="M20 40q5-9 12-11" fill="none" stroke="${s.shine}" stroke-width="4" stroke-linecap="round"/>${s.glint ? twinkle(56, 36, 8) + twinkle(25, 79, 5) : ''}${top && `<g transform="translate(17 -26.500) scale(.46)">${top}</g>`}</svg>`
}

const eyes = (y, r, pupils) => `<circle cx="45" cy="${y}" r="${r}" fill="#fff"/><circle cx="75" cy="${y}" r="${r}" fill="#fff"/>${pupils}`
const line = (d, width = 4.5, colour = '#fff') => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`
const FACES = {
  happy: eyes(57, 14, '<circle cx="48" cy="55" r="6.500"/><circle cx="72" cy="55" r="6.500"/><path d="M44 80q16 18 32 0Z" fill="#ffa9bf"/>'),
  sad: eyes(57, 14, `<circle cx="47" cy="62" r="6"/><circle cx="73" cy="62" r="6"/>${line('M50 88q10-9 20 0')}`),
  wow: '<circle cx="42.500" cy="59" r="17" fill="#fff"/><circle cx="77.500" cy="59" r="17" fill="#fff"/><circle cx="45" cy="59" r="5"/><circle cx="75" cy="59" r="5"/><ellipse cx="60" cy="88" rx="8.500" ry="10.500" fill="#ffa9bf"/><ellipse cx="60" cy="92" rx="5" ry="5" fill="#d8456f"/>',
  smug: `${eyes(58, 14, '<circle cx="50" cy="61" r="6"/><circle cx="80" cy="61" r="6"/>')}<path d="M31.500 57a13.500 13.500 0 0 1 27 0ZM61.500 57a13.500 13.500 0 0 1 27 0Z" fill="#46636b"/>${line('M31 58h28M61 58h28', 3.5, INK)}<path d="M46 85q18 9 33-9-1 20-18 19-10-1-15-10Z" fill="#fff"/>`,
  sleep: `${line('M33 58q12 10 24 0M63 58q12 10 24 0')}<ellipse cx="60" cy="85" rx="6" ry="5" fill="#ffa9bf"/>${line('M98 26h13l-13 15h13', 9, INK)}${line('M98 26h13l-13 15h13', 4)}`,
}
const BROWS = line('M31 41l16-5M89 41l-16-5', 4) // a hat would cut them in half
export function semiFace(mood, look = {}) {
  const [s, top] = pick(look)
  return `<svg class="face" viewBox="0 0 120 112"${room(top)} aria-hidden="true"><path d="M44 30Q36 8 22 12M76 30Q84 8 98 12" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="21" cy="12" r="6" fill="${s.base}"/><circle cx="99" cy="12" r="6" fill="${s.base}"/><ellipse cx="60" cy="76" rx="54" ry="42" fill="${s.base}"/>${s.tiles ? tiles(s.tiles, 60, 76, 54, 42) : ''}${dots(s, [[17, 72, 8], [103, 72, 8]])}${s.glint ? twinkle(20, 93, 7) + twinkle(100, 55, 5) : ''}<ellipse cx="60" cy="66" rx="38" ry="38" fill="${INK}"/>${FACES[mood] ?? FACES.happy}${mood === 'sad' && !top ? BROWS : ''}${top && `<g transform="translate(17 -27) scale(.86)">${top}</g>`}</svg>`
}
