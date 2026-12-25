import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as mark from '../../src/tasks/law/mark.js'
import * as fix from '../../src/tasks/law/fix.js'
import * as seats from '../../src/tasks/law/seats.js'
import * as book from '../../src/tasks/law/book.js'
import * as truth from '../../src/tasks/math/truth.js'
import * as venn from '../../src/tasks/math/venn.js'
import * as hasse from '../../src/tasks/math/hasse.js'
import * as tokens from '../../src/tasks/math/tokens.js'
import * as hunt from '../../src/tasks/math/hunt.js'
import * as circuit from '../../src/tasks/machine/circuit.js'
import * as tree from '../../src/tasks/machine/tree.js'
import * as wave from '../../src/tasks/machine/wave.js'
import * as bits from '../../src/tasks/machine/bits.js'
import * as parity from '../../src/tasks/machine/parity.js'

// Fixed random numbers, so that a failure can be repeated.
let seed = 11
const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
const upTo = (n) => Math.floor(random() * n)

const gate = (id, op, ...ins) => ({ id, op, in: ins })
const HALF = { inputs: ['A', 'B'], gates: [gate('s', 'xor', 'A', 'B'), gate('u', 'and', 'A', 'B')], outputs: [{ label: 'S', from: 's' }, { label: 'Ü', from: 'u' }], goal: { S: 0, Ü: 1 } }
const FULL = { inputs: ['A', 'B', 'C'], gates: [gate('x', 'xor', 'A', 'B'), gate('a', 'and', 'A', 'B'), gate('y', 'xor', 'x', 'C'), gate('b', 'and', 'x', 'C'), gate('o', 'or', 'a', 'b')], outputs: [{ label: 'S', from: 'y' }, { label: 'Ü', from: 'o' }], goal: { S: 0, Ü: 1 } }
const NANDS = { inputs: ['A', 'B'], gates: [gate('1', 'nand', 'A', 'B'), gate('2', 'nand', 'A', '1'), gate('3', 'nand', '1', 'B'), gate('4', 'nand', '2', '3')], outputs: [{ label: 'Y', from: '4' }], goal: { Y: 1 } }
const MUX = { inputs: ['D0', 'D1', 'S'], gates: [gate('n', 'not', 'S'), gate('a', 'and', 'D0', 'n'), gate('b', 'and', 'D1', 'S'), gate('o', 'or', 'a', 'b')], outputs: [{ label: 'Y', from: 'o' }], goal: { Y: 1 } }
const GRID = ['10111', '01000', '11011', '00110', '00110'] // row 2, column 3 is flipped

const GOOD = [
  [mark, { law: 'Art. 20 GG', text: 'Die {Bundesrepublik|Republik} ist ein {sozialer|Sozialstaat} Staat.' }],
  [fix, { parts: ['Der Kanzler wird vom', ['Bundesrat', 'Bundestag'], ['ohne', 'mit'], 'Aussprache', ['gewählt', 'ernannt', 'bestimmt'], '.'], answer: [1, 1] }],
  [seats, { total: 630, rule: 'members-majority' }],
  [seats, { total: 69, rule: 'two-thirds', label: 'Bundesrat' }],
  [book, { book: 'gg', answer: 67 }], [book, { book: 'gg', answer: 146 }], [book, { book: 'gg', answer: '20a' }], [book, { book: 'vwvfg', answer: 28 }],
  [truth, { vars: ['A', 'B'], formula: '¬(A ∧ B)' }],
  [venn, { sets: 3, formula: '(A ∪ B) \\ C' }], [venn, { sets: 2, formula: 'A ∪ B' }],
  [hasse, { n: 12 }],
  [tokens, { tiles: ['x', '=', 'y', '+', 'x'], answers: [['x', '=', 'y'], ['y', '=', 'x']] }],
  [hunt, { items: ['1', '2', '3', '4', '5', '6', '7', '8'], targets: ['2', '3', '5', '7'] }],
  [circuit, HALF], [circuit, FULL], [circuit, NANDS], [circuit, MUX],
  [tree, { start: [50, 30, 70], insert: [20, 60, 65] }],
  [wave, { clock: [0, 1, 1, 0, 1], data: [1, 1, 0, 0, 0], kind: 'edge' }], [wave, { clock: [0, 1, 1, 0, 1], data: [1, 1, 0, 0, 0], kind: 'level', start: 1 }],
  [bits, { value: 42 }], [bits, { value: 0 }], [bits, { value: 255, show: 'FF₁₆' }],
  [parity, { grid: GRID }],
]

test('good tasks pass, their solution is right and their mistake is wrong', () => {
  for (const [module, task] of GOOD) {
    const name = `${module.type} ${JSON.stringify(task)}`
    assert.deepEqual(module.validate(task), [], name)
    assert.equal(module.grade(task, module.solution(task)), true, name)
    assert.equal(module.grade(task, module.mistake(task)), false, name)
    assert.ok(module.title && module.hint, name)
  }
})

test('validate catches broken tasks', () => {
  const two = [['a', 'b'], ['c', 'd']]
  const bad = [
    [mark, { law: 'x', text: 'Kein Wort ist markiert.' }], [mark, { law: 'x', text: 'Zwei {Wörter hier|Label} sind zu viel.' }], [mark, { law: 'x', text: 'Das {Wort| fehlt hier etwas.' }], [mark, { law: 'x', text: 'Der Bundes{staat|Staat} ist halb markiert.' }], [mark, { text: 'Das {Gesetz|x} fehlt hier.' }],
    [fix, { parts: two, answer: [0, 1] }], [fix, { parts: [...two, ['e', 'f']], answer: [0, 0] }], [fix, { parts: [...two, ['e', 'f'], 'g'], answer: [3, 1] }], [fix, { parts: [...two, ['e', 'e']], answer: [0, 1] }],
    [seats, { total: 0, rule: 'two-thirds' }], [seats, { total: 69, rule: 'half' }],
    [book, { book: 'gg', answer: 75 }], [book, { book: 'bgb', answer: 1 }],
    [truth, { vars: ['A', 'B'], formula: 'A ∧' }], [truth, { vars: ['A', 'B'], formula: 'A ∧ C' }], [truth, { vars: ['A', 'B'], formula: 'A' }], [truth, { vars: ['A', 'B'], formula: '(A ∧ B' }], [truth, { vars: ['A', 'B'], formula: 'A B' }], [truth, { vars: ['A', 'B'], formula: 'alert(1)' }],
    [venn, { sets: 3, formula: 'A ∪ B ∩ C' }], [venn, { sets: 2, formula: 'A ∪ C' }], [venn, { sets: 2, formula: '(A \\ B) ∩ B' }], [venn, { sets: 4, formula: 'A' }],
    [hasse, { n: 7 }], [hasse, { n: 60 }], [hasse, { n: 1.5 }],
    [tokens, { tiles: ['a', 'b', 'c'], answers: [['a', 'a']] }], [tokens, { tiles: ['a', 'b', 'c'], answers: [['a', 'b', 'c']] }], [tokens, { tiles: ['a', 'b', 'c'], answers: [] }],
    [hunt, { items: ['1', '2', '3'], targets: ['1'] }], [hunt, { items: [...'12345678'], targets: ['9'] }], [hunt, { items: [...'12345677'], targets: ['1'] }],
    [circuit, { ...HALF, goal: { S: 1, Ü: 1 } }], [circuit, { ...HALF, goal: { S: 0 } }], [circuit, { ...HALF, goal: { X: 1 } }], [circuit, { ...HALF, gates: [gate('s', 'xor', 'A', 'u'), gate('u', 'and', 'A', 'B')] }], [circuit, { ...HALF, outputs: [HALF.outputs[1]] }], [circuit, { ...HALF, gates: [gate('s', 'xor', 'A', 'B'), gate('u', 'not', 'A', 'B')] }],
    [tree, { start: [1, 2], insert: [2] }], [tree, { start: [1, 2, 3, 4], insert: [5] }], [tree, { start: [], insert: [1] }],
    [wave, { clock: [1, 0, 1], data: [1, 0, 1], kind: 'edge' }], [wave, { clock: [0, 0, 0, 0, 0], data: [0, 1, 0, 1, 0], kind: 'edge' }], [wave, { clock: [0, 1, 0, 1, 0], data: [0, 1, 0, 1, 0], kind: 'both' }],
    [bits, { value: 256 }], [bits, { value: '42' }],
    [parity, { grid: ['110', '110', '000'] }], [parity, { grid: ['100', '010', '000'] }], [parity, { grid: ['1x0', '010', '000'] }],
  ]
  for (const [module, task] of bad) assert.ok(module.validate(task).length > 0, `${module.type} ${JSON.stringify(task)}`)
})

test('mark: signs and brackets next to a word do not count', () => {
  const text = 'Alle ({Staatsgewalt|x}), so § 1: „geht“ – vom {Volke|y}.'
  assert.deepEqual(mark.read(text).words.map((item) => item.word), ['Alle', 'Staatsgewalt', 'so', '1', 'geht', 'vom', 'Volke'])
  assert.deepEqual(mark.solution({ text }), [1, 6])
  assert.equal(mark.read(text).chunks.map((chunk) => chunk.map((part) => part.sign ?? mark.read(text).words[part.at].word).join('')).join(' '), 'Alle (Staatsgewalt), so § 1: „geht“ – vom Volke.')
})

test('seats: known majorities, and every seat has its own place', () => {
  const known = [[630, 'members-majority', 316], [630, 'two-thirds', 420], [69, 'members-majority', 35], [69, 'two-thirds', 46], [736, 'two-thirds', 491], [100, 'two-thirds', 67], [101, 'members-majority', 51]]
  for (const [total, rule, votes] of known) assert.equal(seats.solution({ total, rule }), votes)
  for (const total of [9, 16, 69, 100, 299, 630, 736, 1000]) {
    const { seats: all, size } = seats.places(total)
    assert.equal(all.length, total)
    let closest = Infinity
    all.forEach(([x, y], i) => all.slice(i + 1).forEach(([u, v]) => { closest = Math.min(closest, Math.hypot(x - u, y - v)) }))
    assert.ok(closest > 1.7 * size, `${total}: ${closest} for radius ${size}`)
  }
})

test('book: every article is there once, in rising order and inside its chapter', () => {
  const rank = (key) => parseInt(key, 10) + (key.match(/[a-z]$/)?.[0].charCodeAt(0) ?? 0) / 1000
  const need = { gg: [...Array.from({ length: 20 }, (_, i) => i + 1), '20a', 21, 23, 28, 30, 31, 33, 34, 35, 38, 48, 50, 61, 62, 69, 70, 82, 83, 87, '91a', 92, 104, 105, 110, '115a', 146], vwvfg: [1, 9, 10, 20, 22, 24, 25, 28, 29, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 48, 49, 54] }
  for (const [id, { chapters }] of Object.entries(book.BOOKS)) {
    const all = chapters.flatMap((chapter) => chapter.items.map(([key]) => key))
    assert.deepEqual(all, [...new Set(all)].sort((a, b) => rank(a) - rank(b)))
    for (const { range, items } of chapters) {
      const [from, to = from] = range.split('–')
      for (const [key, text] of items) { assert.ok(rank(key) >= rank(from) && rank(key) <= rank(to), key); assert.ok(text.length > 4, key) }
    }
    for (const answer of need[id]) assert.deepEqual(book.validate({ book: id, answer }), [])
  }
})

test('truth: known tables and precedence', () => {
  const table = (formula, vars = ['A', 'B']) => truth.solution({ vars, formula }).join('')
  assert.deepEqual(['A ∧ B', 'A ∨ B', 'A ⊕ B', 'A → B', 'A ↔ B', '¬A ∨ B', '¬¬A ∧ B'].map((formula) => table(formula)), ['0001', '0111', '0110', '1101', '1001', '1101', '0001'])
  const abc = ['A', 'B', 'C']
  const like = (formula, run) => assert.equal(table(formula, abc), [0, 1, 2, 3, 4, 5, 6, 7].map((n) => Number(Boolean(run(n >> 2 & 1, n >> 1 & 1, n & 1)))).join(''), formula)
  like('A → B → C', (a, b, c) => !a || !b || c)
  like('(A → B) → C', (a, b, c) => !(!a || b) || c)
  like('A ∨ B ∧ C', (a, b, c) => a || (b && c))
  like('A ⊕ B ∨ C', (a, b, c) => (a ^ b) || c)
  like('A ∨ B ⊕ C', (a, b, c) => (a | b) ^ c)
  like('A ↔ B → C', (a, b, c) => a === Number(!b || c))
  like('¬(A ∧ B) ↔ C', (a, b, c) => Number(!(a && b)) === c)
})

test('venn: compared with real sets', () => {
  const S = { A: new Set([1, 3, 5, 7]), B: new Set([2, 3, 6, 7]), C: new Set([4, 5, 6, 7]) }
  const RUN = { '∪': (a, b) => a.union(b), '∩': (a, b) => a.intersection(b), '\\': (a, b) => a.difference(b), '△': (a, b) => a.symmetricDifference(b) }
  for (const one of Object.keys(RUN)) for (const two of Object.keys(RUN)) {
    const left = [...RUN[two](RUN[one](S.A, S.B), S.C)].sort()
    const right = [...RUN[one](S.A, RUN[two](S.B, S.C))].sort()
    assert.deepEqual(venn.solution({ sets: 3, formula: `(A ${one} B) ${two} C` }), left)
    assert.deepEqual(venn.solution({ sets: 3, formula: `A ${one} (B ${two} C)` }), right)
  }
  assert.deepEqual(venn.solution({ sets: 3, formula: 'A \\ B \\ C' }), [1])
})

test('hasse: brute force, and no line runs through a third number', () => {
  assert.deepEqual(hasse.solution({ n: 12 }), ['1-2', '1-3', '2-4', '2-6', '3-6', '4-12', '6-12'])
  assert.ok(hasse.grade({ n: 6 }, ['3-6', '1-3', '2-6', '1-2']))
  for (let n = 1; n <= 1100; n += 1) {
    const all = Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0)
    assert.equal(hasse.validate({ n }).length === 0, all.length >= 4 && all.length <= 9, `${n}`)
    if (hasse.validate({ n }).length) continue
    const direct = all.flatMap((a) => all.filter((b) => b > a && b % a === 0 && !all.some((c) => c > a && c < b && c % a === 0 && b % c === 0)).map((b) => `${a}-${b}`))
    assert.deepEqual(hasse.solution({ n }), direct)
    if (n > 260 && n % 7) continue
    const plan = hasse.layout(n)
    for (const [i, a] of plan.nodes.entries()) for (const b of plan.nodes.slice(i + 1)) {
      assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > 60, `${n}: ${a.d} and ${b.d} are too close`)
      const bend = hasse.bendOf(a, b, plan)
      if (direct.includes(`${a.d}-${b.d}`)) assert.equal(bend, 0, `${n}: ${a.d}-${b.d} must be straight`)
      const [mx, my] = [(a.x + b.x) / 2, (a.y + b.y) / 2]
      const long = Math.hypot(b.x - a.x, b.y - a.y)
      const [cx, cy] = [mx - ((b.y - a.y) / long) * bend, my + ((b.x - a.x) / long) * bend]
      for (let t = 0; t <= 1; t += 0.02) {
        const at = (p, c, q) => (1 - t) ** 2 * p + 2 * t * (1 - t) * c + t * t * q
        for (const c of plan.nodes) if (c !== a && c !== b) assert.ok(Math.hypot(at(a.x, cx, b.x) - c.x, at(a.y, cy, b.y) - c.y) > 28, `${n}: ${a.d}-${b.d} runs through ${c.d}`)
      }
    }
  }
})

test('circuit: tables of known circuits', () => {
  const run = (task, id) => Array.from({ length: 2 ** task.inputs.length }, (_, n) => circuit.signals(task, Object.fromEntries(task.inputs.map((name, i) => [name, n >> (task.inputs.length - 1 - i) & 1])))[id]).join('')
  assert.deepEqual([run(HALF, 's'), run(HALF, 'u')], ['0110', '0001'])
  assert.deepEqual([run(FULL, 'y'), run(FULL, 'o')], ['01101001', '00010111'])
  assert.equal(run(NANDS, '4'), '0110')
  assert.equal(run(MUX, 'o'), '00011011', 'S = 0 passes D0, S = 1 passes D1')
  assert.equal(run({ inputs: ['A', 'B'], gates: [gate('n', 'nor', 'A', 'B')] }, 'n'), '1000')
  assert.ok(circuit.grade(FULL, { A: 1, B: 1, C: 0 }) && circuit.grade(FULL, { A: 0, B: 1, C: 1 }), 'every input that reaches the goal counts')
  assert.equal(circuit.grade(FULL, { A: 1, B: 1 }), false)
})

// Any circuit within the contract: no wire through a box, no two signals on top of each other.
function checkPicture(task) {
  const { items, wires, width, height } = circuit.arrange(task)
  const name = JSON.stringify(task.gates)
  const boxes = items.filter((item) => item.kind !== 'lane').map((item) => (item.kind === 'gate' ? [item.x, item.y - 31, item.x + 50, item.y + 31] : item.kind === 'in' ? [item.x, item.y - 27, item.x + 30, item.y + 27] : [item.x, item.y - 17, item.x + 34, item.y + 17]))
  boxes.forEach(([a, b, c, d], i) => {
    assert.ok(a >= 0 && b >= 0 && c <= width && d <= height, `outside: ${name}`)
    boxes.slice(i + 1).forEach(([e, f, g, h]) => assert.ok(c <= e || g <= a || d <= f || h <= b, `boxes overlap: ${name}`))
  })
  const all = Object.entries(wires).flatMap(([net, { lines }]) => lines.map(([a, b, c, d]) => ({ net, a: Math.min(a, c), b: Math.min(b, d), c: Math.max(a, c), d: Math.max(b, d) })))
  for (const line of all) {
    assert.ok(line.a === line.c || line.b === line.d, 'only straight lines')
    for (const [a, b, c, d] of boxes) assert.ok(line.c <= a || line.a >= c || line.d <= b || line.b >= d, `wire through a box: ${name}`)
    for (const other of all) {
      if (other.net === line.net) continue
      if (line.b === line.d && other.b === other.d && Math.abs(line.b - other.b) < 8) assert.ok(line.c <= other.a || other.c <= line.a, `wires on top of each other: ${name}`)
      if (line.a === line.c && other.a === other.c && line.b < line.d && other.b < other.d && Math.abs(line.a - other.a) < 8) assert.ok(line.d <= other.b || other.d <= line.b, `wires on top of each other: ${name}`)
    }
  }
  // Every gate input is reached by its own signal.
  for (const item of items) for (const id of new Set(item.takes)) assert.ok(wires[id].lines.some(([, , x, y]) => x === item.x && Math.abs(y - item.y) <= 21), `not connected: ${id} in ${name}`)
}
test('circuit: pictures are clean', () => {
  for (const task of [HALF, FULL, NANDS, MUX]) checkPicture(task)
  for (let round = 0; round < 60; round += 1) {
    const inputs = ['A', 'B', 'C'].slice(0, 2 + upTo(2))
    const known = [...inputs]
    const gates = Array.from({ length: 1 + upTo(5) }, (_, i) => {
      const op = ['and', 'or', 'xor', 'nand', 'nor', 'not'][upTo(6)]
      const pool = [...known].sort(() => random() - 0.5)
      const one = gate(`g${i}`, op, ...pool.slice(0, op === 'not' ? 1 : op === 'xor' ? 2 : 2 + upTo(2)))
      known.push(one.id)
      return one
    })
    const loose = known.filter((id) => !gates.some((item) => item.in.includes(id)))
    checkPicture({ inputs, gates, outputs: loose.map((from, i) => ({ label: `Y${i}`, from })) })
  }
})

test('tree: paths match a search tree made of nodes, and a wrong place is found', () => {
  assert.deepEqual(tree.solution({ start: [50, 30, 70, 20, 40], insert: [45, 60, 25] }), [{ value: 45, path: 'LRR' }, { value: 60, path: 'RL' }, { value: 25, path: 'LLR' }])
  let checked = 0
  while (checked < 200) {
    const numbers = [...new Set(Array.from({ length: 7 }, () => 1 + upTo(99)))]
    const task = { start: numbers.slice(0, 3), insert: numbers.slice(3) }
    if (tree.validate(task).length) continue
    checked += 1
    const add = (node, value, path = '') => {
      const side = value < node.value ? 'L' : 'R'
      if (node[side]) return add(node[side], value, path + side)
      node[side] = { value }
      return path + side
    }
    const root = { value: numbers[0] }
    const paths = numbers.slice(1).map((value) => add(root, value)).slice(2)
    assert.deepEqual(tree.solution(task).map((item) => item.path), paths)
    assert.equal(tree.grade(task, tree.mistake(task)), false)
    assert.ok(tree.mistake(task).every(({ path }) => path.length >= 1 && path.length <= 3))
  }
})

test('wave: level follows, edge samples once', () => {
  const clock = [0, 1, 1, 0, 1, 0, 1, 1]
  const data = [1, 1, 0, 1, 1, 0, 0, 1]
  assert.deepEqual(wave.solution({ clock, data, kind: 'level', start: 1 }), [1, 1, 0, 0, 1, 1, 0, 1])
  assert.deepEqual(wave.solution({ clock, data, kind: 'edge', start: 1 }), [1, 1, 1, 1, 1, 1, 0, 0])
  assert.deepEqual(wave.solution({ clock: [1, 1, 0, 0, 1], data: [1, 0, 0, 0, 0], kind: 'edge' }), [1, 1, 1, 1, 0], 'the step before the first counts as 0')
})

test('bits and parity: brute force', () => {
  for (let value = 0; value < 256; value += 1) { assert.equal(bits.grade({ value }, bits.solution({ value })), true); assert.equal(bits.grade({ value }, bits.mistake({ value })), false) }
  assert.equal(parity.solution({ grid: GRID }), 7)
  for (let round = 0; round < 200; round += 1) {
    const [rows, columns] = [3 + upTo(5), 3 + upTo(4)]
    const grid = Array.from({ length: rows }, () => Array(columns).fill(0))
    for (let r = 0; r < rows - 1; r += 1) for (let c = 0; c < columns - 1; c += 1) if (random() < 0.5) for (const [y, x] of [[r, c], [r, columns - 1], [rows - 1, c], [rows - 1, columns - 1]]) grid[y][x] ^= 1
    const task = () => ({ grid: grid.map((row) => row.join('')) })
    assert.ok(parity.validate(task()).length, 'nothing is flipped yet')
    const at = upTo(rows * columns)
    grid[Math.floor(at / columns)][at % columns] ^= 1
    assert.deepEqual(parity.validate(task()), [])
    assert.equal(parity.solution(task()), at)
  }
})
