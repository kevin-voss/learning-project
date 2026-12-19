import assert from 'node:assert/strict'
import { test } from 'node:test'

// Small DOM stand-in for exercising the player's answer flow without a browser.
class Element {
  constructor(tag) {
    this.tag = tag
    this.children = []
    this.events = {}
    this.className = ''
    this.dataset = {}
    this.classList = { add: (name) => { this.className += ` ${name}` } }
  }
  append(...nodes) { this.children.push(...nodes) }
  replaceChildren(...nodes) { this.children = nodes }
  addEventListener(name, callback) { this.events[name] = callback }
  get childElementCount() { return this.children.length }
  find(predicate) {
    return this.children.flatMap((child) => [
      ...(predicate(child) ? [child] : []), ...child.find(predicate),
    ])
  }
  querySelectorAll(selector) {
    return this.find((node) => selector === 'input:checked' && node.tag === 'input' && node.checked)
  }
}

test('slides appear only after checking, including related coverage and navigation', async () => {
  const player = new Element('div')
  player.dataset = { src: 'quiz.json', anchor: 'test', subject: 'Staatsrecht' }
  const question = {
    id: 'q1', prompt: 'Frage?', explain: 'Erklärung.', slidePages: [5, 6], slideRelated: true,
    options: [
      { id: 'a', text: 'A', correct: true, why: 'Richtig.' },
      { id: 'b', text: 'B', correct: false, why: 'Falsch.' },
    ],
  }
  const quiz = { title: 'Test', slideSource: 'staatsrecht', questions: [question, { ...question, id: 'q2' }] }
  const values = new Map()
  globalThis.document = {
    createElement: (tag) => new Element(tag),
    getElementById: () => player,
  }
  globalThis.localStorage = {
    getItem: (key) => values.get(key),
    setItem: (key, value) => values.set(key, value),
  }
  globalThis.fetch = async () => ({ ok: true, json: async () => quiz })
  try {
    await import('./quiz.js?player-test')
    await new Promise((resolve) => setImmediate(resolve))
    const find = (tag) => player.find((node) => node.tag === tag)
    assert.equal(find('img').length, 0)
    const input = find('input')[0]
    input.checked = true
    const field = find('fieldset')[0]
    field.events.change()
    const check = find('button').find((node) => node.textContent === 'Prüfen')
    check.events.click()
    assert.deepEqual(find('img').map((image) => image.src), [
      '/hub/quiz/slides/staatsrecht/001-005/page-005.webp',
      '/hub/quiz/slides/staatsrecht/006-010/page-006.webp',
    ])
    assert.ok(find('h4').some((node) => node.textContent === 'Thematisch verwandte Vorlesungsfolien'))
    const next = find('button').find((node) => node.textContent === 'Nächste Frage')
    next.events.click()
    assert.equal(find('img').length, 0)
    assert.ok(values.size)
  } finally {
    delete globalThis.document
    delete globalThis.localStorage
    delete globalThis.fetch
  }
})
