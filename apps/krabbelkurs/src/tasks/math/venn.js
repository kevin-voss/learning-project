import { onPress, pointIn, same } from '../shared.js'
import { names, parse } from './truth.js'

export const type = 'venn'
export const title = 'Mengen ausmalen'
export const hint = 'Tippe auf die Flächen, die dazugehören.'

const OPS = { '∪': 1, '∩': 1, '\\': 1, '△': 1 }
const read = (task) => parse(task.formula, OPS, { mixed: false })
const RUN = { '∪': (a, b) => a || b, '∩': (a, b) => a && b, '\\': (a, b) => a && !b, '△': (a, b) => a !== b }
const holds = (tree, region) => (Array.isArray(tree) ? RUN[tree[0]](holds(tree[1], region), holds(tree[2], region)) : Boolean((region >> 'ABC'.indexOf(tree)) & 1))
const regions = (task) => Array.from({ length: 2 ** task.sets - 1 }, (_, i) => i + 1)

export function validate(task) {
  if (task.sets !== 2 && task.sets !== 3) return ['sets must be 2 or 3']
  if (typeof task.formula !== 'string') return ['formula is missing']
  const sets = [...'ABC'.slice(0, task.sets)]
  try {
    const used = names(read(task))
    const problems = used.filter((name) => !sets.includes(name)).map((name) => `${name} is not one of the sets`)
    problems.push(...sets.filter((name) => !used.includes(name)).map((name) => `${name} is not used in the formula`))
    if (!problems.length && !solution(task).length) problems.push('the result is empty, there is nothing to colour')
    return problems
  } catch (error) { return [`formula: ${error.message}`] }
}

// Regions are numbers: 1 = in A, 2 = in B, 4 = in C, added up.
export const solution = (task) => regions(task).filter((region) => holds(read(task), region))
export function mistake(task) {
  const right = solution(task)
  const extra = regions(task).find((region) => !right.includes(region))
  return extra ? [...right, extra].sort((a, b) => a - b) : right.slice(1)
}
export const grade = (task, answer) => same([...answer].sort((a, b) => a - b), solution(task))

const R = 92 // spots = middle of every region, for its sign and for keyboard focus
const PLANS = {
  2: { box: [40, 8, 340, 212], at: [[160, 114], [260, 114]], labels: [[74, 44], [346, 44]], spots: { 1: [118, 114], 2: [302, 114], 3: [210, 114] } },
  3: { box: [20, 8, 380, 286], at: [[165, 112], [255, 112], [210, 190]], labels: [[88, 42], [332, 42], [306, 264]], spots: { 1: [122, 88], 2: [298, 88], 3: [210, 68], 4: [210, 239], 5: [150, 173], 6: [270, 173], 7: [210, 138] } },
}
const inside = (circles, x, y) => circles.reduce((sum, [cx, cy], i) => sum | (Math.hypot(x - cx, y - cy) < R) << i, 0)
let serial = 0

export function mount(task, el, { ready, play }) {
  const { box, at: circles, labels, spots } = PLANS[task.sets]
  const [left, top, width, height] = box
  const id = `venn${serial += 1}`
  const all = regions(task)
  let on = new Set()
  const say = (region) => circles.map((_, i) => `${(region >> i) & 1 ? 'in' : 'nicht in'} ${'ABC'[i]}`).join(', ')
  const area = `x="${left}" y="${top}" width="${width}" height="${height}"`
  const stripes = (name, back, colour) => `<pattern id="${id}-${name}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="${back}"/><path d="M3 0V10" stroke="${colour}" stroke-width="4"/></pattern>`
  const cut = (region) => circles.reduce((html, _, i) => `<g ${(region >> i) & 1 ? `clip-path="url(#${id}-in${i})"` : `mask="url(#${id}-out${i})"`}>${html}</g>`, `<rect class="reg" data-k="${region}" ${area}/>`)
  el.innerHTML = `<svg class="board venn" style="--ar:${width / height}" viewBox="${box.join(' ')}" role="group" aria-label="Mengenbild mit ${task.sets} Kreisen"><defs>${stripes('hatch', '#fff3c9', '#e39b00')}${stripes('missing', '#fff', '#14794f')}
    ${circles.map(([x, y], i) => `<clipPath id="${id}-in${i}"><circle cx="${x}" cy="${y}" r="${R}"/></clipPath><mask id="${id}-out${i}" maskUnits="userSpaceOnUse" ${area}><rect ${area} fill="#fff"/><circle cx="${x}" cy="${y}" r="${R}" fill="#000"/></mask>`).join('')}</defs>
    ${all.map(cut).join('')}${circles.map(([x, y]) => `<circle class="rim" cx="${x}" cy="${y}" r="${R}"/>`).join('')}${labels.map(([x, y], i) => `<text class="name" x="${x}" y="${y}">${'ABC'[i]}</text>`).join('')}
    ${all.map((region) => `<g class="spot" data-spot="${region}" tabindex="0" role="checkbox" aria-label="${say(region)}"><circle cx="${spots[region][0]}" cy="${spots[region][1]}" r="17"/><text x="${spots[region][0]}" y="${spots[region][1] + 7}"></text></g>`).join('')}</svg>`
  const svg = el.querySelector('svg')
  const draw = () => {
    for (const region of all) {
      const part = svg.querySelector(`[data-k="${region}"]`)
      part.style.fill = on.has(region) ? `url(#${id}-hatch)` : ''
      svg.querySelector(`[data-spot="${region}"]`).setAttribute('aria-checked', on.has(region))
    }
    ready(on.size > 0)
  }
  const flip = (region) => {
    if (!region || el.classList.contains('locked')) return
    if (!on.delete(region)) on.add(region)
    play('tap')
    draw()
  }
  svg.onclick = (event) => { const { x, y } = pointIn(svg, event); flip(inside(circles, x, y)) }
  svg.onkeydown = onPress((event) => flip(Number(event.target.dataset.spot)))
  draw()
  return {
    answer: () => [...on].sort((a, b) => a - b),
    fill(answer) { on = new Set(answer); draw() },
    reveal() {
      const right = solution(task)
      for (const region of all) {
        const needed = right.includes(region)
        if (!needed && !on.has(region)) continue
        const kind = !needed ? 'wrong' : on.has(region) ? 'right' : 'miss'
        const part = svg.querySelector(`[data-k="${region}"]`)
        part.classList.add(kind)
        part.style.fill = kind === 'miss' ? `url(#${id}-missing)` : ''
        const spot = svg.querySelector(`[data-spot="${region}"]`)
        spot.classList.add(kind)
        spot.querySelector('text').textContent = { wrong: '✗', right: '✓', miss: 'fehlt' }[kind]
      }
    },
  }
}
