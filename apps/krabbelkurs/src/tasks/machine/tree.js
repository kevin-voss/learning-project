export const type = 'tree'
export const title = 'Suchbaum'
export const hint = 'Semi trägt die Zahl. Sag an jedem Knoten, wohin es geht. An einem freien Platz bleibt sie hängen.'

const LEVELS = 4
const LAST = 2 ** LEVELS - 1
// Places are numbered like a heap: 1 is the root, below place p are 2p and 2p + 1.
const put = (tree, value) => {
  let place = 1
  while (tree[place] !== undefined) place = place * 2 + (value > tree[place] ? 1 : 0)
  tree[place] = value
  return place
}
const plant = (values) => { const tree = {}; values.forEach((value) => put(tree, value)); return tree }
const toPath = (place) => [...place.toString(2).slice(1)].map((bit) => (bit === '1' ? 'R' : 'L')).join('')
const toPlace = (path) => parseInt(`1${path.replaceAll('L', '0').replaceAll('R', '1')}`, 2)
const inWords = (path) => [...path].map((step) => (step === 'L' ? 'links' : 'rechts')).join(' → ')

export function validate(task) {
  const { start, insert } = task
  if (![start, insert].every((list) => Array.isArray(list) && list.length && list.every(Number.isFinite))) return ['start and insert must be lists of numbers']
  const all = [...start, ...insert]
  const problems = []
  if (new Set(all).size < all.length) problems.push('a number is there twice')
  if (insert.length > 6) problems.push('at most 6 numbers to insert')
  if (all.some((value) => String(value).length > 3)) problems.push('numbers can have up to 3 signs')
  if (Object.keys(plant(all)).some((place) => place > LAST)) problems.push(`the tree has more than ${LEVELS} levels`)
  return problems
}

// One entry per inserted number, path = steps from the root, for example "LR".
export function solution(task) {
  const tree = plant(task.start)
  return task.insert.map((value) => ({ value, path: toPath(put(tree, value)) }))
}
// The last number lands in a wrong free place, next to the right one if possible.
export function mistake(task) {
  const answer = solution(task)
  const last = answer.at(-1)
  const tree = plant([...task.start, ...task.insert.slice(0, -1)])
  const right = toPlace(last.path)
  const free = Array.from({ length: LAST - 1 }, (_, i) => i + 2).filter((place) => tree[place] === undefined && tree[place >> 1] !== undefined && place !== right)
  return [...answer.slice(0, -1), { value: last.value, path: toPath(free.includes(right ^ 1) ? right ^ 1 : free[0]) }]
}
export function grade(task, answer) {
  const right = solution(task)
  return answer.length === right.length && right.every(({ value, path }) => answer.some((item) => item.value === value && item.path === path))
}

const spot = (place) => {
  const level = Math.floor(Math.log2(place))
  return [(440 * (place - 2 ** level + 0.5)) / 2 ** level, 56 + level * 66]
}
const SEMI = '<svg x="27" y="-7" width="32" height="38" viewBox="0 0 80 96"><g stroke="#14272c" stroke-width="5" stroke-linecap="round"><path d="M20 38 4 28M60 38l16-10M14 56 0 57M66 56l14 1M20 72 6 86M60 72l14 14"/></g><ellipse cx="40" cy="21" rx="18" ry="14" fill="#14272c"/><circle cx="32" cy="15" r="5.500" fill="#fff"/><circle cx="48" cy="15" r="5.500" fill="#fff"/><ellipse cx="40" cy="57" rx="30" ry="33" fill="#ea4530"/><path d="M40 25v64" stroke="#b52c1c" stroke-width="2.500"/><circle cx="40" cy="46" r="7.500" fill="#14272c"/><path d="M33 62a7.500 7.500 0 1 1 13 5q-2 8-10 12 3-6 3-10a7 7 0 0 1-6-7Z" fill="#14272c"/></svg>'

export function mount(task, el, { ready, play }) {
  const { start, insert } = task
  const goal = plant([...start, ...insert])
  let tree
  let here
  let past = []
  el.innerHTML = '<svg class="board tree" viewBox="0 0 440 224" role="img"><g class="wood"></g><g class="carry"></g></svg><p class="legend" aria-live="polite"></p><div class="tool"><button class="btn" data-d="0">← kleiner</button><button class="btn" data-d="1">größer →</button><button class="small" data-undo>Schritt zurück</button><button class="small" data-reset>Von vorn</button></div>'
  const [board, wood, carry, note] = ['.board', '.wood', '.carry', '.legend'].map((name) => el.querySelector(name))
  const placed = () => Object.keys(tree).length - start.length
  const leaf = (place, value, kind = '', sign = '') => {
    const [x, y] = spot(place)
    return `<circle class="leaf ${kind}" cx="${x}" cy="${y}" r="23"/><text class="leafn ${kind}" x="${x}" y="${y + 7}">${value}</text>${sign ? `<text class="leafs ${kind}" x="${x + 21}" y="${y - 13}">${sign}</text>` : ''}`
  }
  const twigs = (places) => places.filter((place) => place > 1).map((place) => { const [x, y] = spot(place); const [u, v] = spot(place >> 1); return `<line class="twig" x1="${x}" y1="${y}" x2="${u}" y2="${v}"/>` }).join('')
  const size = (places) => {
    const height = 92 + 66 * Math.max(2, Math.floor(Math.log2(Math.max(...places))))
    board.setAttribute('viewBox', `0 0 440 ${height}`)
    board.style.setProperty('--ar', 440 / height)
  }
  const draw = () => {
    const places = Object.keys(tree).map(Number)
    const value = insert[placed()]
    wood.innerHTML = twigs(places) + places.map((place) => leaf(place, tree[place], insert.includes(tree[place]) ? 'new' : '')).join('')
    size([...places, here])
    if (value === undefined) carry.innerHTML = ''
    else {
      const [x, y] = spot(here)
      carry.style.transform = `translate(${x > 350 ? x - 84 : x + 22}px,${y - 47}px)`
      carry.innerHTML = `${SEMI}<rect width="38" height="30" rx="5" fill="#ffc04d"/><text x="19" y="21">${value}</text>`
    }
    note.textContent = value === undefined ? 'Alle Zahlen hängen im Baum.' : `Wohin mit der ${value}? Sie steht gerade bei der ${tree[here]}.`
    board.setAttribute('aria-label', `Suchbaum mit ${places.map((place) => tree[place]).join(', ')}`)
    el.querySelectorAll('[data-d]').forEach((button) => { button.disabled = value === undefined })
    el.querySelector('[data-undo]').disabled = !past.length
    ready(value === undefined)
  }
  const reset = () => { tree = plant(start); here = 1; past = []; draw() }
  const step = (side) => {
    const next = here * 2 + side
    if (next > LAST) { note.textContent = 'So tief wächst der Baum nicht. Geh einen Schritt zurück.'; return }
    past.push([{ ...tree }, here])
    if (tree[next] === undefined) { tree[next] = insert[placed()]; here = 1; play('click') } else { here = next; play('tap') }
    draw()
  }
  el.onclick = (event) => {
    const button = event.target.closest('button')
    if (!button) return
    if ('reset' in button.dataset) return reset()
    if ('undo' in button.dataset) { [tree, here] = past.pop(); return draw() }
    step(Number(button.dataset.d))
  }
  reset()
  const answer = () => Object.entries(tree).filter(([, value]) => insert.includes(value)).map(([place, value]) => ({ value, path: toPath(Number(place)) })).sort((a, b) => insert.indexOf(a.value) - insert.indexOf(b.value))
  return {
    answer,
    fill(next) { reset(); next.forEach(({ value, path }) => { tree[toPlace(path)] = value }); draw() },
    reveal(ok) {
      const wrong = answer().filter(({ value, path }) => goal[toPlace(path)] !== value)
      const astray = wrong.filter(({ path }) => goal[toPlace(path)] === undefined && goal[toPlace(path) >> 1] !== undefined)
      const places = Object.keys(goal).map(Number)
      const kind = (value) => (!insert.includes(value) ? '' : wrong.some((item) => item.value === value) ? 'miss' : 'right')
      wood.innerHTML = twigs([...places, ...astray.map(({ path }) => toPlace(path))]) + places.map((place) => leaf(place, goal[place], kind(goal[place]), { right: '✓', miss: '+' }[kind(goal[place])])).join('') + astray.map(({ value, path }) => leaf(toPlace(path), value, 'wrong', '✗')).join('')
      size([...places, ...astray.map(({ path }) => toPlace(path))])
      carry.innerHTML = ''
      el.querySelectorAll('.tool').forEach((row) => { row.hidden = true })
      note.textContent = ok ? '✓ Der Suchbaum stimmt.' : wrong.map(({ value, path }) => `✗ Die ${value} gehört ${inWords(solution(task).find((item) => item.value === value).path)}, nicht ${inWords(path)}.`).join(' ')
    },
  }
}
