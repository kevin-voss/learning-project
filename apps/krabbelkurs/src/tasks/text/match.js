import { esc, isTexts, same } from '../shared.js'
import { scrambled } from './order.js'

export const type = 'match'
export const title = 'Paare'
export const hint = 'Tippe links und rechts an, was zusammengehört.'

export function checkPairs(pairs, min, max) {
  if (!Array.isArray(pairs) || pairs.length < min || pairs.length > max || !pairs.every((pair) => isTexts(pair, 2, 2))) return [`pairs needs ${min} to ${max} pairs of two texts`]
  return new Set(pairs.flat()).size < pairs.length * 2 ? ['all texts in pairs must be different'] : []
}
export const validate = (task) => checkPairs(task.pairs, 3, 5)
export const solution = (task) => task.pairs.map((pair) => pair[1])
export function mistake(task) {
  const [first, second, ...rest] = solution(task)
  return [second, first, ...rest]
}
export const grade = (task, answer) => same(answer, solution(task))

// Links between a left and a right column, also used by the pinboard. to[left] is the right position or -1.
export function linker(size, changed) {
  const to = Array(size).fill(-1)
  let picked = null
  const cut = (side, at) => {
    const left = side === 'l' ? at : to.indexOf(at)
    if (left >= 0) to[left] = -1
  }
  const join = (left, right) => {
    cut('l', left)
    cut('r', right)
    to[left] = right
    picked = null
    changed()
  }
  return {
    to,
    join,
    isPicked: (side, at) => picked?.side === side && picked.at === at,
    tap(side, at) {
      if (picked && picked.side !== side) return side === 'r' ? join(picked.at, at) : join(at, picked.at)
      const again = picked?.at === at
      cut(side, at)
      picked = again ? null : { side, at }
      changed()
    },
    set(list) {
      list.forEach((right, left) => { to[left] = right })
      picked = null
      changed()
    },
  }
}

export function mount(task, el, { ready, play, random }) {
  const { pairs } = task
  const goal = solution(task)
  const rights = scrambled(goal, random)
  const button = (side, at, text) => `<button type="button" class="opt" data-side="${side}" data-at="${at}"><span>${esc(text)}</span><b class="nr" hidden></b></button>`
  el.innerHTML = `<div class="pairs">${pairs.map(([left], i) => button('l', i, left) + button('r', i, rights[i])).join('')}</div>`
  const buttons = [...el.querySelectorAll('.opt')].map((node) => ({ node, side: node.dataset.side, at: Number(node.dataset.at) }))
  const leftOf = ({ side, at }) => (side === 'l' ? at : links.to.indexOf(at))

  const links = linker(pairs.length, () => {
    for (const item of buttons) {
      const left = leftOf(item)
      const on = links.to[left] >= 0
      const picked = links.isPicked(item.side, item.at)
      item.node.className = `opt${picked ? ' sel' : ''}${on ? ` p${left + 1}` : ''}`
      item.node.setAttribute('aria-pressed', picked)
      const number = item.node.querySelector('.nr')
      number.hidden = !on
      number.textContent = on ? left + 1 : ''
    }
    ready(!links.to.includes(-1))
  })
  for (const { node, side, at } of buttons) node.onclick = () => { play('tap'); links.tap(side, at) }
  return {
    answer: () => links.to.map((right) => rights[right] ?? null),
    fill: (answer) => links.set(answer.map((text) => rights.indexOf(text))),
    reveal() {
      for (const item of buttons) {
        const left = leftOf(item)
        const hit = rights[links.to[left]] === goal[left]
        item.node.className = `opt ${hit ? 'right' : 'wrong'}`
        if (!hit && item.side === 'r') item.node.firstChild.insertAdjacentHTML('beforeend', `<small>gehört zu: <b>${esc(pairs[goal.indexOf(rights[item.at])][0])}</b></small>`)
      }
    },
  }
}
