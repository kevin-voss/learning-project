import { esc, isText } from '../shared.js'

export const type = 'stamp'
export const title = 'Stempel'
export const hint = 'Lies genau und drück den passenden Stempel.'

export function validate({ statement, truth }) {
  const bad = []
  if (!isText(statement)) bad.push('statement is missing')
  if (typeof truth !== 'boolean') bad.push('truth must be true or false')
  return bad
}
export const solution = (task) => task.truth
export const mistake = (task) => !task.truth
export const grade = (task, answer) => answer === task.truth

export function mount(task, el, { ready, play }) {
  let chosen = null
  el.innerHTML = `<div class="claim"><span>${esc(task.statement)}</span></div><div class="stamps"><button type="button" class="btn yes" aria-pressed="false">Stimmt</button><button type="button" class="btn no" aria-pressed="false">Quatsch</button></div>`
  const claim = el.querySelector('.claim')
  const [yes, no] = el.querySelectorAll('.btn')
  const imprint = (value, extra = '') => claim.insertAdjacentHTML('beforeend', `<span class="imprint ${value ? 'yes' : 'no'} ${extra}">${value ? 'STIMMT' : 'QUATSCH'}</span>`)
  const press = (value) => {
    chosen = value
    claim.querySelector('.imprint')?.remove()
    imprint(value)
    yes.setAttribute('aria-pressed', value)
    no.setAttribute('aria-pressed', !value)
    ready(true)
  }
  yes.onclick = () => { play('click'); press(true) }
  no.onclick = () => { play('click'); press(false) }
  return {
    answer: () => chosen,
    fill: press,
    reveal(ok) {
      (task.truth ? yes : no).classList.add('right')
      if (ok) return
      (task.truth ? no : yes).classList.add('wrong')
      claim.querySelector('.imprint')?.classList.add('void')
      imprint(task.truth, 'fixed')
    },
  }
}
