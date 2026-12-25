import { onPress, pointIn, same } from '../shared.js'

export const type = 'hasse'
export const title = 'Hasse-Diagramm'
export const hint = 'Zieh Linien von Zahl zu Zahl, oder tippe beide an. Ein Tipp auf eine Linie löscht sie.'

const R = 26
const WIDTH = 396

function factors(n) {
  const out = []
  for (let p = 2; n > 1; p += 1) while (n % p === 0) { out.push(p); n /= p }
  return out
}
const divisors = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0)

export function validate(task) {
  if (!Number.isInteger(task.n) || task.n < 1 || task.n > 9999) return ['n must be a whole number up to 9999']
  const count = divisors(task.n).length
  return count < 4 || count > 9 ? [`${task.n} has ${count} divisors, 4 to 9 are needed`] : []
}

const byNumber = (a, b) => a.split('-')[0] - b.split('-')[0] || a.split('-')[1] - b.split('-')[1]
const edge = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`)
export function solution(task) {
  const all = divisors(task.n)
  return all.flatMap((a) => all.filter((b) => b % a === 0 && factors(b / a).length === 1).map((b) => edge(a, b))).sort(byNumber)
}
// The typical mistake: a line that skips a step.
export const mistake = (task) => [...solution(task), `1-${task.n}`].sort(byNumber)
export const grade = (task, answer) => same([...new Set(answer)].sort(byNumber), solution(task))

// One row per number of prime factors, 1 at the bottom.
export function layout(n) {
  const primes = [...new Set(factors(n))]
  const all = divisors(n)
  const top = factors(n).length
  const step = Math.max(58, Math.min(96, 360 / top))
  const power = (d, p) => factors(d).filter((item) => item === p).length
  const rows = Array.from({ length: top + 1 }, (_, rank) => all.filter((d) => factors(d).length === rank))
  const column = (d, rank) => {
    if (primes.length === 1) return top > 4 ? (rank % 2) - 0.5 : 0 // long chains zigzag, or the lines get too short
    if (primes.length === 2) return (power(d, primes[1]) - power(d, primes[0])) * 0.5
    return rows[rank].indexOf(d) - (rows[rank].length - 1) / 2
  }
  const raw = all.map((d) => { const rank = factors(d).length; return { d, u: column(d, rank), rank } })
  const low = Math.min(...raw.map((node) => node.u))
  const high = Math.max(...raw.map((node) => node.u))
  const unit = Math.min(160, (WIDTH - 2 * R - 24) / Math.max(1, high - low))
  return { height: top * step + 2 * R + 20, nodes: raw.map(({ d, u, rank }) => ({ d, x: WIDTH / 2 + (u - (low + high) / 2) * unit, y: R + 10 + (top - rank) * step })) }
}

// Points along a line. It bends when it would run through a third number.
const along = (a, b, bend, t) => {
  const long = Math.hypot(b.x - a.x, b.y - a.y)
  const push = 2 * bend * t * (1 - t)
  return [a.x + (b.x - a.x) * t - ((b.y - a.y) / long) * push, a.y + (b.y - a.y) * t + ((b.x - a.x) / long) * push]
}
export function bendOf(a, b, plan) {
  const others = plan.nodes.filter((node) => node !== a && node !== b)
  const fits = (bend) => Array.from({ length: 25 }, (_, i) => along(a, b, bend, i / 24)).every(([x, y]) => x > 4 && x < WIDTH - 4 && y > 4 && y < plan.height - 4 && others.every((node) => Math.hypot(node.x - x, node.y - y) > R + 5))
  return [0, 70, -70, 100, -100, 140, -140, 190, -190, 240, -240, 300, -300].find(fits) ?? 0
}

export function mount(task, el, { ready, play }) {
  const plan = layout(task.n)
  const { nodes, height } = plan
  const node = (d) => nodes.find((item) => item.d === Number(d))
  let lines = new Set()
  let from = null
  let picked = null
  const size = (d) => (d < 100 ? 23 : d < 1000 ? 19 : 16)
  el.innerHTML = `<svg class="board hasse" style="--ar:${WIDTH / height}" viewBox="0 0 ${WIDTH} ${height}" role="group" aria-label="Teiler von ${task.n}"><g class="edges"></g><g class="over"></g>${nodes.map(({ d, x, y }) => `<g class="knot" data-n="${d}" tabindex="0" role="button" aria-label="${d}"><circle class="face0" cx="${x}" cy="${y}" r="${R}"/><text x="${x}" y="${y + 8}" style="font-size:${size(d)}px">${d}</text></g>`).join('')}<g class="signs"></g></svg><p class="legend" aria-live="polite"></p>`
  const svg = el.querySelector('svg')
  const [edges, over, signs] = ['.edges', '.over', '.signs'].map((name) => el.querySelector(name))
  const path = (key) => {
    const [a, b] = key.split('-').map(node)
    const [x, y] = along(a, b, 2 * bendOf(a, b, plan), 0.5)
    return `M${a.x} ${a.y}Q${x} ${y} ${b.x} ${b.y}`
  }
  const draw = (kind = () => '') => {
    edges.innerHTML = [...lines].map((key) => `<g data-e="${key}"><path class="edge ${kind(key)}" d="${path(key)}"/><path class="grip" d="${path(key)}"/></g>`).join('')
    el.querySelectorAll('.knot').forEach((knot) => { const on = Number(knot.dataset.n) === picked; knot.classList.toggle('sel', on); knot.setAttribute('aria-pressed', on) })
    ready(lines.size > 0)
  }
  const join = (a, b) => { const key = edge(a, b); if (!lines.delete(key)) lines.add(key); play('click') }
  const tap = (d) => {
    if (picked === null) { picked = d; play('tap') } else { if (picked !== d) join(picked, d); picked = null }
    draw()
  }
  const hit = ({ x, y }) => nodes.find((item) => Math.hypot(item.x - x, item.y - y) < R + 6)?.d ?? null
  svg.onpointerdown = (event) => {
    if (event.button) return
    from = hit(pointIn(svg, event))
    if (from !== null) return svg.setPointerCapture(event.pointerId)
    const line = event.target.closest('[data-e]')
    if (line) { lines.delete(line.dataset.e); play('tap'); draw() }
  }
  svg.onpointermove = (event) => {
    if (from === null) return
    const { x, y } = pointIn(svg, event)
    const start = node(from)
    over.innerHTML = `<line class="edge temp" x1="${start.x}" y1="${start.y}" x2="${x}" y2="${y}"/>`
  }
  svg.onpointerup = (event) => {
    if (from === null) return
    const start = from
    const end = hit(pointIn(svg, event))
    from = null
    over.innerHTML = ''
    if (end === start) return tap(start)
    if (end !== null) join(start, end)
    picked = null
    draw()
  }
  svg.onpointercancel = () => { from = null; over.innerHTML = '' }
  svg.onkeydown = onPress((event) => { const knot = event.target.closest('.knot'); if (knot && !el.classList.contains('locked')) tap(Number(knot.dataset.n)) })
  draw()
  return {
    answer: () => [...lines].sort(byNumber),
    fill(answer) { lines = new Set(answer); picked = null; draw() },
    reveal(ok) {
      const right = solution(task)
      const had = lines
      const kind = (key) => (!right.includes(key) ? 'wrong' : had.has(key) ? 'right' : 'miss')
      lines = new Set([...had, ...right])
      picked = null
      draw(kind)
      signs.innerHTML = [...lines].filter((key) => kind(key) !== 'right').map((key) => {
        const [a, b] = key.split('-').map(node)
        const room = ([x, y]) => Math.min(...nodes.map((item) => Math.hypot(item.x - x, item.y - y)))
        const [x, y] = [0.5, 0.42, 0.58, 0.35, 0.65].map((t) => along(a, b, bendOf(a, b, plan), t)).sort((p, q) => room(q) - room(p))[0]
        return `<g class="${kind(key)}"><circle cx="${x}" cy="${y}" r="11"/><text x="${x}" y="${y + 6}">${kind(key) === 'wrong' ? '✗' : '+'}</text></g>`
      }).join('')
      el.querySelector('.legend').textContent = ok ? '✓ Alle Linien sitzen.' : '✗ gehört nicht hinein, + hat gefehlt.'
    },
  }
}
