import { esc, isText, onPress } from '../shared.js'

export const type = 'circuit'
export const title = 'Schaltung'
export const hint = 'Tippe auf die Schalter, bis die Lampen das Ziel zeigen.'

const OPS = {
  and: { sign: '&', run: (all) => Number(all.every(Boolean)) },
  or: { sign: '≥1', run: (all) => Number(all.some(Boolean)) },
  xor: { sign: '=1', run: (all) => all.reduce((a, b) => a ^ b) },
  nand: { sign: '&', dot: true, run: (all) => Number(!all.every(Boolean)) },
  nor: { sign: '≥1', dot: true, run: (all) => Number(!all.some(Boolean)) },
  not: { sign: '1', dot: true, run: ([a]) => 1 - a },
}

// Value of every input and gate.
export function signals(task, values) {
  const out = Object.fromEntries(task.inputs.map((name) => [name, values[name] ? 1 : 0]))
  for (const gate of task.gates) out[gate.id] = OPS[gate.op].run(gate.in.map((id) => out[id]))
  return out
}
const reaches = (task, values) => { const now = signals(task, values); return task.outputs.every(({ label, from }) => !(label in task.goal) || now[from] === task.goal[label]) }
const allSettings = (task) => Array.from({ length: 2 ** task.inputs.length }, (_, n) => Object.fromEntries(task.inputs.map((name, i) => [name, (n >> (task.inputs.length - 1 - i)) & 1])))

export function validate(task) {
  const { inputs, gates, outputs, goal } = task
  const problems = []
  if (!Array.isArray(inputs) || inputs.length < 2 || inputs.length > 3 || !inputs.every((name) => isText(name) && name.length <= 4)) return ['inputs must be 2 or 3 names with up to 4 signs']
  if (!Array.isArray(gates) || !gates.length || gates.length > 5) return ['gates must be a list of 1 to 5']
  if (!Array.isArray(outputs) || !outputs.length || outputs.length > 4) return ['outputs must be a list of 1 to 4']
  const known = new Set(inputs)
  const used = new Set()
  if (known.size < inputs.length) problems.push('an input is there twice')
  for (const gate of gates) {
    if (!isText(gate.id) || known.has(gate.id)) problems.push(`gate id ${gate.id} is missing or there twice`)
    if (!Object.hasOwn(OPS, gate.op ?? '')) problems.push(`unknown op ${gate.op}`)
    const need = gate.op === 'not' ? [1, 1] : gate.op === 'xor' ? [2, 2] : [2, 3]
    if (!Array.isArray(gate.in) || gate.in.length < need[0] || gate.in.length > need[1]) { problems.push(`gate ${gate.id} has the wrong number of inputs`); continue }
    for (const id of gate.in) { if (!known.has(id)) problems.push(`gate ${gate.id} uses ${id}, which is not listed before it`); used.add(id) }
    known.add(gate.id)
  }
  for (const { label, from } of outputs) {
    if (!isText(label) || label.length > 10) problems.push('an output label must have 1 to 10 signs')
    if (!known.has(from)) problems.push(`output ${label} comes from unknown ${from}`)
    used.add(from)
  }
  if (new Set(outputs.map((item) => item.label)).size < outputs.length) problems.push('an output label is there twice')
  problems.push(...[...known].filter((id) => !used.has(id)).map((id) => `${id} leads nowhere`))
  if (!goal || !Object.keys(goal).length) return [...problems, 'goal is missing']
  for (const [label, bit] of Object.entries(goal)) if (!outputs.some((item) => item.label === label) || (bit !== 0 && bit !== 1)) problems.push(`goal ${label} must name an output and be 0 or 1`)
  if (problems.length) return problems
  const fits = allSettings(task).filter((values) => reaches(task, values))
  if (!fits.length) problems.push('the goal cannot be reached')
  else if (inputs.every((name) => !fits[0][name])) problems.push('the goal is already reached with all switches off')
  return problems
}

const distance = (task, a, b) => task.inputs.filter((name) => (a[name] ? 1 : 0) !== b[name]).length
const nearest = (task, values) => allSettings(task).filter((item) => reaches(task, item)).sort((a, b) => distance(task, values, a) - distance(task, values, b))[0]
export const solution = (task) => nearest(task, {})
export const mistake = (task) => allSettings(task).reverse().find((values) => !reaches(task, values))
export const grade = (task, answer) => task.inputs.every((name) => answer[name] === 0 || answer[name] === 1) && reaches(task, answer)

/* ---------- Layout: columns by depth, one vertical track per signal between two columns ---------- */
const HALF = { gate: 37, lane: 8, out: 25 } // room above and below the middle
const DEEP = [36, 36, 36, 36, 36, 40, 45, 50] // switches in long circuits, so that they stay big enough on a phone
const PINS = { 1: [0], 2: [-18, 18], 3: [-21, 0, 21] }
const STEP = 6
const TIGHT = 12

function columnsOf(task) {
  const depth = Object.fromEntries(task.inputs.map((name) => [name, 0]))
  for (const gate of task.gates) depth[gate.id] = 1 + Math.max(...gate.in.map((id) => depth[id]))
  const last = Math.max(...task.gates.map((gate) => depth[gate.id])) + 1
  const columns = Array.from({ length: last + 1 }, () => [])
  task.inputs.forEach((name) => columns[0].push({ kind: 'in', net: name, takes: [], half: DEEP[last + 1] }))
  task.gates.forEach((gate) => columns[depth[gate.id]].push({ kind: 'gate', half: HALF.gate, net: gate.id, takes: gate.in, gate }))
  task.outputs.forEach((output) => columns[last].push({ kind: 'out', half: HALF.out, takes: [output.from], output }))
  // A signal that skips columns gets its own lane in each of them.
  for (const id of Object.keys(depth)) {
    const end = Math.max(...columns.map((column, i) => (column.some((item) => item.takes.includes(id)) ? i : 0)))
    for (let i = depth[id] + 1; i < end; i += 1) columns[i].push({ kind: 'lane', half: HALF.lane, net: id, takes: [id] })
  }
  return columns
}

// Signals between two columns: where each one starts and ends. Gate inputs are sorted to avoid crossings.
function channel(left, right) {
  const start = Object.fromEntries(left.map((item) => [item.net, item.y]))
  const nets = Object.fromEntries(left.filter((item) => right.some((other) => other.takes.includes(item.net))).map((item) => [item.net, { net: item.net, from: item.y, to: [] }]))
  for (const item of right) {
    const sorted = item.takes.length > 1 ? [...item.takes].sort((a, b) => start[a] - start[b]) : item.takes
    sorted.forEach((id, i) => nets[id].to.push(item.y + PINS[sorted.length][i]))
  }
  return Object.values(nets).map((net) => ({ ...net, low: Math.min(net.from, ...net.to), high: Math.max(net.from, ...net.to) }))
}
const near = (a, b) => Math.abs(a - b) < TIGHT
const across = (net, y) => (net.low < y && y < net.high ? 30 : 0)
// Cost when the track of a lies left of the track of b.
function pair(a, b) {
  let cost = across(a, b.from)
  for (const y of a.to) cost += across(b, y) + (near(y, b.from) ? 900 : 0)
  for (const y of b.to) if (near(y, a.from)) cost += 5
  return cost
}
const isStraight = (net) => net.low === net.high
function besides(line, net) {
  return across(net, line.from) + [net.from, ...net.to].filter((y) => near(y, line.from)).length * 900
}
function tracks(nets) {
  const flat = nets.filter(isStraight)
  const bent = nets.filter((net) => !isStraight(net))
  const base = flat.reduce((sum, line) => sum + bent.reduce((part, net) => part + besides(line, net), 0), 0)
  const costs = bent.map((a) => bent.map((b) => (a === b ? 0 : pair(a, b))))
  let best = { cost: Infinity, order: [] }
  const place = (order, cost, rest) => {
    if (cost >= best.cost) return
    if (!rest.length) { best = { cost, order }; return }
    for (const next of rest) place([...order, next], cost + order.reduce((sum, i) => sum + costs[i][next], 0), rest.filter((i) => i !== next))
  }
  place([], 0, bent.map((_, i) => i))
  return { cost: base + best.cost, order: best.order.map((i) => bent[i]) }
}

function crowding(column) {
  // Switches keep the order in which the task names them.
  const sorted = column[0].kind === 'in' ? column : [...column].sort((a, b) => a.y - b.y)
  return sorted.reduce((sum, item, i) => {
    const lack = i ? item.half + sorted[i - 1].half - (item.y - sorted[i - 1].y) : 0
    return lack > 0 ? sum + 1000 + lack * 40 : sum
  }, 0)
}
function wiring(left, right) {
  if (!left || !right) return 0
  const nets = channel(left, right)
  return nets.reduce((sum, net) => sum + (net.high - net.low) * 0.08 + new Set(net.to.filter((y) => y !== net.from)).size * 6, tracks(nets).cost)
}

// Moves the parts up and down until nothing gets better. Several fixed starts, the best one wins.
export function arrange(task) {
  const columns = columnsOf(task)
  const items = columns.flat()
  const tall = () => (Math.max(...items.map((item) => item.y + item.half)) - Math.min(...items.map((item) => item.y - item.half))) * 0.15
  const around = (i) => crowding(columns[i]) + wiring(columns[i - 1], columns[i]) + wiring(columns[i], columns[i + 1]) + tall()
  let seed = 7
  const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
  let best = { cost: Infinity }
  for (let round = 0; round < 8; round += 1) {
    for (const column of columns) {
      const order = round && column !== columns[0] ? column.map((item) => [random(), item]).sort((a, b) => a[0] - b[0]).map(([, item]) => item) : column
      let y = 0
      order.forEach((item) => { y += item.half; item.y = Math.round(y / STEP) * STEP; y += item.half })
      order.forEach((item) => { item.y -= Math.round(y / 2 / STEP) * STEP })
    }
    for (let better = true; better;) {
      better = false
      columns.forEach((column, i) => {
        let cost = around(i)
        const attempt = (change, undo) => { change(); const next = around(i); if (next < cost - 0.001) { cost = next; better = true } else undo() }
        const shift = (parts, by) => attempt(() => parts.forEach((item) => { item.y += by }), () => parts.forEach((item) => { item.y -= by }))
        for (const item of column) for (const by of [6, 12, 18, 24, 36, 48, 72, 108]) { shift([item], by); shift([item], -by) }
        for (const by of [STEP, -STEP]) shift(column, by)
        if (i) for (const a of column) for (const b of column) if (a !== b) { const [p, q] = [a.y, b.y]; attempt(() => { a.y = q; b.y = p }, () => { a.y = p; b.y = q }) }
      })
    }
    const cost = columns.reduce((sum, column, i) => sum + crowding(column) + wiring(columns[i - 1], column), tall())
    if (cost < best.cost) best = { cost, ys: items.map((item) => item.y) }
  }
  items.forEach((item, i) => { item.y = best.ys[i] })
  return draught(task, columns)
}

// Turns the columns into coordinates and wire segments [x1, y1, x2, y2].
function draught(task, columns) {
  const top = Math.min(...columns.flat().map((item) => item.y - item.half)) - 4
  const height = Math.max(...columns.flat().map((item) => item.y + item.half)) - top + 4
  columns.flat().forEach((item) => { item.y -= top })
  const wires = {}
  const draw = (net, ...line) => (wires[net] ??= { lines: [], dots: [] }).lines.push(line)
  let x = 22 + 11 * Math.max(...task.inputs.map((name) => name.length))
  columns[0].forEach((item) => { item.x = x; item.end = x + 30 })
  x += 30
  for (let i = 1; i < columns.length; i += 1) {
    const nets = channel(columns[i - 1], columns[i])
    const { order } = tracks(nets)
    const wide = columns[i - 1].some((item) => item.gate && OPS[item.gate.op].dot) ? 26 : 16
    const right = x + wide + Math.max(0, order.length - 1) * 14 + 18
    for (const net of nets) {
      const begin = columns[i - 1].find((item) => item.net === net.net).end
      const track = x + wide + order.indexOf(net) * 14
      if (isStraight(net)) { draw(net.net, begin, net.from, right, net.from); continue }
      draw(net.net, begin, net.from, track, net.from)
      draw(net.net, track, net.low, track, net.high)
      for (const y of net.to) draw(net.net, track, y, right, y)
      for (const y of new Set([net.from, ...net.to])) {
        const arms = (y === net.from) + net.to.includes(y) + (y > net.low) + (y < net.high)
        if (arms > 2) wires[net.net].dots.push([track, y])
      }
    }
    const last = i === columns.length - 1
    columns[i].forEach((item) => {
      item.x = right
      item.end = right + 50 + (item.gate && OPS[item.gate.op].dot ? 10 : 0)
      if (item.kind === 'lane') { item.end = right + 50; draw(item.net, right, item.y, item.end, item.y) }
    })
    x = right + (last ? 34 : 50)
  }
  return { width: x + 16 + 11 * Math.max(...task.outputs.map(({ label }) => label.length)), height, items: columns.flat(), wires }
}

/* ---------- Picture ---------- */
export function mount(task, el, { ready, play }) {
  const { width, height, items, wires } = arrange(task)
  let values = Object.fromEntries(task.inputs.map((name) => [name, 0]))
  const paths = Object.entries(wires).map(([net, { lines, dots }]) => {
    const d = lines.map(([x1, y1, x2, y2]) => `M${x1} ${y1}L${x2} ${y2}`).join('')
    return `<path class="gap" d="${d}"/><path class="wire" data-k="${esc(net)}" d="${d}"/>${dots.map(([x, y]) => `<circle class="dot" data-k="${esc(net)}" cx="${x}" cy="${y}" r="5.500"/>`).join('')}`
  })
  const faces = {
    in: ({ x, y, half, net }) => `<g class="sw" data-s="${esc(net)}" role="switch" tabindex="0" aria-label="Schalter ${esc(net)}"><rect class="hit" x="0" y="${y - half}" width="${x + 62}" height="${2 * half}"/><rect class="case" x="${x}" y="${y - 27}" width="30" height="54" rx="15"/><circle cx="${x + 15}" cy="${y + 11}" r="10"/><text x="${(x - 4) / 2}" y="${y + 6}">${esc(net)}</text></g>`,
    gate: ({ x, y, gate }) => `<g class="gate"><rect x="${x}" y="${y - 31}" width="50" height="62" rx="3"/><text x="${x + 25}" y="${y + 7}">${esc(OPS[gate.op].sign)}</text>${OPS[gate.op].dot ? `<circle class="inv" cx="${x + 55}" cy="${y}" r="5.500"/>` : ''}</g>`,
    out: ({ x, y, output }) => `<g class="end" data-out="${esc(output.label)}"><circle class="lampe" data-k="${esc(output.from)}" cx="${x + 17}" cy="${y}" r="17"/><text class="bit0" x="${x + 17}" y="${y + 6}"></text><text x="${x + 42}" y="${y + 6}" style="text-anchor:start">${esc(output.label)}</text></g>`,
    lane: () => '',
  }
  const list = (what) => Object.entries(what).map(([name, bit]) => `${name} = ${bit}`).join(', ')
  el.innerHTML = `<p class="kind">Ziel: ${esc(list(task.goal))}</p><svg class="circuit" style="--ar:${width / height};--wide:${width}" viewBox="0 0 ${width} ${height}" role="group" aria-label="Schaltung mit ${task.gates.length} Gattern">${paths.join('')}${items.map((item) => faces[item.kind](item)).join('')}</svg><p class="legend" aria-live="polite"></p>`
  const switches = [...el.querySelectorAll('.sw')]
  const draw = () => {
    const now = signals(task, values)
    el.querySelectorAll('[data-k]').forEach((part) => part.classList.toggle('on', now[part.dataset.k] === 1))
    switches.forEach((part) => {
      const on = values[part.dataset.s] === 1
      part.classList.toggle('on', on)
      part.setAttribute('aria-checked', on)
    })
    el.querySelectorAll('.end').forEach((part, i) => { part.querySelector('.bit0').textContent = now[items.filter((item) => item.output)[i].output.from] })
  }
  const flip = (event) => {
    const part = event.target.closest('.sw')
    if (!part || el.classList.contains('locked')) return
    values[part.dataset.s] ^= 1
    play('click')
    draw()
    ready(true)
  }
  el.onclick = flip
  el.onkeydown = onPress(flip)
  draw()
  return {
    answer: () => ({ ...values }),
    fill(answer) { values = { ...answer }; draw(); ready(true) },
    reveal(ok) {
      const mine = values
      values = ok ? mine : nearest(task, mine)
      draw()
      switches.filter((part) => mine[part.dataset.s] !== values[part.dataset.s]).forEach((part) => part.classList.add('moved'))
      el.querySelector('.legend').textContent = ok ? `✓ ${list(values)} passt.` : `✗ Du hattest ${list(mine)}. So klappt es: ${list(values)}.`
    },
  }
}
