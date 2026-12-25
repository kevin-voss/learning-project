import { isBits, onPress, same } from '../shared.js'

export const type = 'wave'
export const title = 'Taktdiagramm'
export const hint = 'Tippe in die unterste Zeile, um Q auf hoch oder tief zu setzen.'

const KINDS = { level: 'Taktpegelgesteuert', edge: 'Taktflankengesteuert, steigende Flanke' }

export function validate(task) {
  const { clock, data, kind, start = 0 } = task
  const problems = []
  if (!isBits(clock) || clock.length < 5 || clock.length > 8) return ['clock must have 5 to 8 bits']
  if (!isBits(data) || data.length !== clock.length) return ['data must have as many bits as clock']
  if (!Object.hasOwn(KINDS, kind ?? '')) problems.push('kind must be level or edge')
  if (start !== 0 && start !== 1) problems.push('start must be 0 or 1')
  if (!clock.some((bit, i) => bit && !clock[i - 1])) problems.push('the clock never goes up')
  return problems
}

const run = ({ clock, data, start = 0 }, kind) => {
  let q = start
  return clock.map((bit, i) => { if (bit && (kind === 'level' || !clock[i - 1])) q = data[i]; return q })
}
export const solution = (task) => run(task, task.kind)
// The typical mistake: mixing up level and edge.
export function mistake(task) {
  const right = solution(task)
  const other = run(task, task.kind === 'level' ? 'edge' : 'level')
  return same(right, other) ? right.map((bit, i) => (i === right.length - 1 ? 1 - bit : bit)) : other
}
export const grade = (task, answer) => isBits(answer) && same(answer, solution(task))

export function mount(task, el, { ready, play }) {
  const { clock, data, start = 0 } = task
  const steps = clock.length
  const wide = 428 / steps
  const X = (i) => 9 + i * wide
  const signal = (bits, low, high) => {
    let d = ''
    bits.forEach((bit, i) => { if (bit !== null) d += `${i && bits[i - 1] !== null ? 'L' : 'M'}${X(i)} ${bit ? high : low}H${X(i + 1)}` })
    return d || 'M0 0'
  }
  let q = clock.map(() => null)
  el.innerHTML = `<p class="kind">${KINDS[task.kind]}. Vorher ist Q = ${start}.</p><svg class="board wave" style="--ar:${446 / 284}" viewBox="0 0 446 284" role="group" aria-label="Taktdiagramm">
    ${Array.from({ length: steps + 1 }, (_, i) => `<path class="gridl" d="M${X(i)} 24V258"/>`).join('')}
    <text class="lane" x="9" y="17">Takt</text><text class="lane" x="9" y="95">D</text><text class="lane q" x="9" y="173">Q</text>
    <path class="sig" d="${signal(clock, 66, 30)}"/><path class="sig" d="${signal(data, 144, 108)}"/>
    ${clock.map((_, i) => `<rect class="col" data-i="${i}" x="${X(i)}" y="180" width="${wide}" height="78" tabindex="0" role="button"/>`).join('')}
    <g class="qs"></g>${clock.map((_, i) => `<text class="step" x="${X(i) + wide / 2}" y="278">${steps > 6 ? '' : 't = '}${i}</text>`).join('')}</svg><p class="legend" aria-live="polite"></p>`
  const lane = el.querySelector('.qs')
  const columns = [...el.querySelectorAll('.col')]
  const draw = () => {
    lane.innerHTML = `<path class="sig q" d="${signal(q, 240, 198)}"/>${q.map((bit, i) => (bit === null ? `<path class="sig none" d="M${X(i) + 7} 219H${X(i + 1) - 7}"/><text class="ask" x="${X(i) + wide / 2}" y="212">?</text>` : '')).join('')}`
    columns.forEach((column, i) => column.setAttribute('aria-label', `Q bei t = ${i}: ${q[i] ?? 'noch offen'}. Takt ${clock[i]}, D ${data[i]}`))
    ready(!q.includes(null))
  }
  const flip = (event) => {
    const column = event.target.closest('.col')
    if (!column || el.classList.contains('locked')) return
    const i = Number(column.dataset.i)
    q[i] = q[i] === 1 ? 0 : 1
    play('click')
    draw()
  }
  el.onclick = flip
  el.onkeydown = onPress(flip)
  draw()
  return {
    answer: () => [...q],
    fill(answer) { q = [...answer]; draw() },
    reveal(ok) {
      const right = solution(task)
      columns.forEach((column, i) => column.classList.add(q[i] === right[i] ? 'right' : 'wrong'))
      const signs = q.map((bit, i) => `<text class="sign ${bit === right[i] ? 'good' : 'bad'}" x="${X(i) + wide / 2}" y="225">${bit === right[i] ? '✓' : '✗'}</text>`).join('')
      lane.insertAdjacentHTML('beforeend', `${ok ? '' : `<path class="sig fixed" d="${signal(right, 240, 198)}"/>`}${signs}`)
      if (!ok) el.querySelector('.legend').textContent = 'Rot ist dein Q, grün gestrichelt das richtige.'
    },
  }
}
