import { esc } from '../shared.js'
import { scrambled } from '../text/order.js'
import { checkPairs, linker, solution } from '../text/match.js'
import { dragging, under } from './matrix.js'

export const type = 'yarn'
export const title = 'Pinnwand'
export const hint = 'Spann den Faden von Zettel zu Zettel, oder tippe beide an.'

export function validate(task) {
  const bad = checkPairs(task.pairs, 3, 4)
  if (!bad.length && task.pairs.flat().some((text) => text.length > 28)) bad.push('texts in pairs may have up to 28 characters')
  return bad
}
export { solution, mistake, grade } from '../text/match.js'

export function mount(task, el, { ready, play, random }) {
  const { pairs } = task
  const goal = solution(task)
  const rights = scrambled(goal, random)
  const note = (side, at, text) => `<button type="button" class="note ${side}" data-side="${side}" data-at="${at}"><span>${esc(text)}</span></button>`
  el.innerHTML = `<div class="cork"><div class="notes">${pairs.map(([left], i) => note('l', i, left) + note('r', i, rights[i])).join('')}</div><svg class="threads" aria-hidden="true"></svg></div>`
  const root = el.firstChild
  const svg = root.lastChild
  const notes = [...root.querySelectorAll('.note')]
  const find = (side, at) => notes.find((node) => node.dataset.side === side && Number(node.dataset.at) === at)
  const place = (node) => [node.dataset.side, Number(node.dataset.at)]
  let shown = null // after "Prüfen": [left, right, kind]

  const pin = (node) => [node.offsetLeft + (node.dataset.side === 'l' ? node.offsetWidth - 14 : 14), node.offsetTop + 12]
  const thread = ([x, y], [u, v], kind = '') => `<path class="thread ${kind}" d="M${x} ${y}Q${(x + u) / 2} ${(y + v) / 2 + 16} ${u} ${v}"/>`
  const drawThreads = (extra = '') => {
    const list = shown ?? links.to.map((right, left) => [left, right]).filter(([, right]) => right >= 0)
    svg.innerHTML = list.map(([left, right, kind]) => thread(pin(find('l', left)), pin(find('r', right)), kind)).join('') + extra
  }
  const links = linker(pairs.length, () => {
    for (const node of notes) {
      const [side, at] = place(node)
      const left = side === 'l' ? at : links.to.indexOf(at)
      const partner = links.to[left] >= 0 ? (side === 'l' ? rights[links.to[left]] : pairs[left][0]) : ''
      node.classList.toggle('sel', links.isPicked(side, at))
      node.setAttribute('aria-pressed', links.isPicked(side, at))
      node.setAttribute('aria-label', node.textContent + (partner ? `, verbunden mit ${partner}` : ''))
    }
    drawThreads()
    ready(!links.to.includes(-1))
  })
  for (const node of notes) node.onclick = () => { play('tap'); links.tap(...place(node)) }

  dragging(root, '.note', {
    move({ part, x, y }) {
      const box = svg.getBoundingClientRect()
      drawThreads(thread(pin(part), [x - box.left, y - box.top], 'loose'))
    },
    drop(drag) {
      const target = drag.cancelled ? null : under(drag, '.note')
      const [side, at] = place(drag.part)
      if (!target || target.dataset.side === side) return drawThreads()
      const other = Number(target.dataset.at)
      play('click')
      links.join(...(side === 'l' ? [at, other] : [other, at]))
    },
  })
  const watch = new ResizeObserver(() => drawThreads())
  watch.observe(root)
  return {
    answer: () => links.to.map((right) => rights[right] ?? null),
    fill: (answer) => links.set(answer.map((text) => rights.indexOf(text))),
    reveal() {
      shown = []
      links.to.forEach((right, left) => {
        const wanted = rights.indexOf(goal[left])
        const hit = right === wanted
        if (right >= 0) shown.push([left, right, hit ? 'right' : 'wrong'])
        if (!hit) shown.push([left, wanted, 'miss'])
        const node = find('r', wanted)
        node.classList.add(hit ? 'right' : 'wrong')
        node.removeAttribute('aria-label')
        if (!hit) node.firstChild.insertAdjacentHTML('beforeend', `<small>gehört zu: ${esc(pairs[left][0]).replace(/§ /g, '§&nbsp;')}</small>`)
      })
      notes.forEach((node) => node.classList.remove('sel'))
      drawThreads()
    },
    destroy: () => watch.disconnect(),
  }
}
