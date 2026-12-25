import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as choice from '../../src/tasks/text/choice.js'
import * as stamp from '../../src/tasks/text/stamp.js'
import * as order from '../../src/tasks/text/order.js'
import * as match from '../../src/tasks/text/match.js'
import * as input from '../../src/tasks/text/input.js'
import * as talk from '../../src/tasks/cards/talk.js'
import * as yarn from '../../src/tasks/cards/yarn.js'
import * as criteria from '../../src/tasks/cards/criteria.js'
import * as swipe from '../../src/tasks/cards/swipe.js'
import * as matrix from '../../src/tasks/cards/matrix.js'
import * as trace from '../../src/tasks/code/trace.js'
import * as bars from '../../src/tasks/code/bars.js'

const pairs = [['Output', '40 Beratungen'], ['Outcome', 'Weniger Schulden'], ['Effizienz', 'Weniger Aufwand']]
const post = [['Hund', 0], ['Pass', 1], ['Straße', 2], ['Benzin', 0]]
const goods = [['Butterbrot', 0], ['Abo', 1], ['Fische', 2], ['Deich', 3], ['Apfel', 0]]
const loop = { listing: ['int s = 0;', '', 's = s + i;'], line: 2, variable: 's', first: '0', steps: ['i = 1', 'i = 2'], answer: ['1', '3'] }

// For each type: good tasks, and changes that must be reported.
const CASES = [
  [choice, [{ options: ['a', 'b', 'c'], correct: 2, notes: ['x', 'y', 'z'] }, { options: ['a', 'b'], correct: 0 }],
    [{ options: ['a'] }, { options: undefined }, { options: ['a', 'a', 'b'] }, { correct: 3 }, { correct: undefined }, { correct: '1' }, { notes: ['x'] }]],
  [stamp, [{ statement: 'Stimmt.', truth: true }, { statement: 'Quatsch.', truth: false }],
    [{ statement: ' ' }, { truth: 1 }, { truth: undefined }]],
  [order, [{ items: ['a', 'b', 'c'], extra: ['d'], indent: [0, 1, 0] }, { items: ['x', '}', '}'] }, { items: ['}', '}', 'x'] }],
    [{ items: ['a', 'b'] }, { items: 'abc' }, { items: ['a', 'a', 'a'] }, { extra: ['a'] }, { extra: [] }, { indent: [0] }, { indent: [0, -1, 0] }]],
  [match, [{ pairs }], [{ pairs: pairs.slice(1) }, { pairs: undefined }, { pairs: [['a', 'b'], ['c', 'b'], ['d', 'e']] }, { pairs: [['a'], ['c', 'b'], ['d', 'e']] }]],
  [input, [{ answer: '42' }, { answer: '7' }, { answer: 'falsch', accept: ['false'] }, { answer: '1\n2\n3', lines: 3 }],
    [{ answer: '' }, { answer: 42 }, { accept: [''] }, { lines: 0 }, { answer: '1\n2', lines: undefined }]],
  [talk, [{ points: ['a', 'b', 'c'] }, { points: ['a', 'b'], seconds: 30 }], [{ points: [] }, { points: undefined }, { seconds: 0 }, { seconds: '60' }]],
  [yarn, [{ pairs }], [{ pairs: pairs.slice(1) }, { pairs: [...pairs, ['a', 'b'], ['c', 'd']] }, { pairs: [['a', 'x'.repeat(29)], ...pairs.slice(1)] }]],
  [criteria, [{ case: 'Fall', criteria: ['a', 'b'], answer: [true, true] }, { case: 'Fall', criteria: ['a', 'b'], answer: [false, true], stamps: ['JA', 'NEIN'] }],
    [{ case: '' }, { criteria: ['a'] }, { answer: [true] }, { answer: [1, 0] }, { stamps: ['JA'] }]],
  [swipe, [{ bins: ['a', 'b', 'c'], items: post }, { bins: ['a', 'b'], items: post.map(([text, bin]) => [text, bin % 2]) }],
    [{ bins: ['a'] }, { bins: ['a', 'a', 'b'] }, { items: post.slice(1) }, { items: [...post, ['x', 3]] }, { items: post.map(([text]) => [text, 1]) }, { items: [...post, post[0]] }, { items: undefined }]],
  [matrix, [{ columns: ['a', 'b'], rows: ['c', 'd'], names: ['1', '2', '3', '4'], items: goods }, { columns: ['a', 'b'], rows: ['c', 'd'], names: ['1', '2', '3', '4'], items: goods.slice(0, 2) }],
    [{ columns: ['a'] }, { rows: undefined }, { names: ['1'] }, { items: [['x', 4], ['y', 0]] }, { items: [['x', 0], ['x', 1]] }, { items: undefined }]],
  [trace, [loop], [{ listing: [] }, { line: 1 }, { line: 3 }, { line: '2' }, { line: undefined }, { variable: '' }, { first: 0 }, { steps: ['i = 1'] }, { answer: [1, 3] }]],
  [bars, [{ numbers: [5, 2, 8, 1, 4], sort: 'bubble', pass: 1 }, { numbers: [5, 2, 8, 1], sort: 'selection', pass: 2 }, { numbers: [5, 2, 8, 1], sort: 'insertion', pass: 3 }, { numbers: [2, 1, 3, 4], sort: 'bubble', pass: 1 }],
    [{ numbers: [1, 2, 3, 4] }, { numbers: [5, 2, 8] }, { numbers: [5, 5, 8, 1] }, { numbers: undefined }, { sort: 'quick' }, { pass: 0 }, { pass: 5 }]],
]

for (const [module, good, broken] of CASES) {
  test(`${module.type}: solution right, mistake wrong, broken tasks reported`, () => {
    for (const text of [module.title, module.hint]) assert.ok(text)
    for (const task of good) {
      assert.deepEqual(module.validate(task), [])
      assert.equal(module.grade(task, module.solution(task)), true)
      assert.equal(module.grade(task, module.mistake(task)), false)
      assert.equal(module.grade(task, null), false)
    }
    for (const change of broken) assert.ok(module.validate({ ...good[0], ...change }).length, JSON.stringify(change))
  })
}

test('input ignores case, spaces, a full stop and the decimal sign', () => {
  const ok = (answer, given, more) => input.grade({ answer, ...more }, given)
  assert.ok(ok('Der Bundestag', '  der   bundestag. '))
  assert.ok(ok('3,5', '3.5'))
  assert.ok(ok('-3.5', '−3,5'))
  assert.ok(ok('"a"', '„a“'))
  assert.ok(ok('zwei', 'Two', { accept: ['two'] }))
  assert.ok(!ok('3.0', '3'))
  assert.ok(!ok('a.b', 'a,b'))
  assert.ok(!ok('35', '3.5'))
  assert.ok(!ok('42', ''))
})

test('input compares console output line by line', () => {
  const task = { answer: '1 2\n3', lines: 3 }
  assert.ok(input.grade(task, '1  2 \r\n3\n\n'))
  assert.ok(!input.grade(task, '1 2 3'))
  assert.ok(!input.grade(task, '\n1 2\n3'))
  assert.ok(!input.grade(task, '3\n1 2'))
})

test('order compares texts and never starts solved', () => {
  const task = { items: ['if (a) {', 'b();', '}', '}'] }
  assert.ok(order.grade(task, ['if (a) {', 'b();', '}', '}']))
  assert.ok(!order.grade(task, ['if (a) {', '}', 'b();', '}']))
  for (const random of [() => 0, () => 0.5, () => 0.999, Math.random]) assert.notDeepEqual(order.scrambled(task.items, random), task.items)
})

test('talk needs two thirds of the points', () => {
  const said = (...answer) => talk.grade({ points: answer.map(String) }, answer)
  assert.ok(said(true, true, false))
  assert.ok(!said(true, false, false))
  assert.ok(!said(true, true, false, false))
  assert.ok(said(true, true, true, false))
  assert.ok(!said(true, false))
})

test('links keep one thread per note', () => {
  const links = match.linker(3, () => {})
  links.tap('l', 0); links.tap('r', 1)
  links.tap('r', 1); links.tap('l', 2)
  assert.deepEqual(links.to, [-1, -1, 1])
  links.join(0, 1)
  assert.deepEqual(links.to, [1, -1, -1])
  links.tap('l', 0)
  assert.deepEqual(links.to, [-1, -1, -1])
  assert.ok(links.isPicked('l', 0))
})

test('bars computes each pass', () => {
  const list = [5, 2, 8, 1, 4]
  assert.deepEqual([1, 2, 3, 4].map((pass) => bars.after(list, 'bubble', pass).join('')), ['25148', '21458', '12458', '12458'])
  assert.deepEqual([1, 2, 3, 4].map((pass) => bars.after(list, 'selection', pass).join('')), ['12854', '12854', '12458', '12458'])
  assert.deepEqual([1, 2, 3, 4].map((pass) => bars.after(list, 'insertion', pass).join('')), ['25814', '25814', '12584', '12458'])
  assert.deepEqual(list, [5, 2, 8, 1, 4])
  assert.notDeepEqual(bars.mistake({ numbers: [2, 1, 3, 4], sort: 'bubble', pass: 1 }), [2, 1, 3, 4])
})

test('trace compares trimmed texts', () => {
  assert.ok(trace.grade(loop, [' 1', '3 ']))
  assert.ok(!trace.grade(loop, ['1']))
})

test('trace accepts lists with commas or spaces, but no real differences', () => {
  const ok = (answer, given) => trace.grade({ ...loop, answer: [answer] }, [given])
  for (const given of ['5, 8, 3', '5,8,3', ' 5  8 ,3 ']) assert.ok(ok('5 8 3', given), given)
  for (const given of ['5 3 8', '583', '5 8', '5 8 3 3', '58 3', '5,,8,3', '[5, 8, 3]', '-5 8 3']) assert.ok(!ok('5 8 3', given), given)
  assert.ok(ok('[5, 8]', '[ 5 8 ]'))
  assert.ok(ok('true, false', 'true false'))
  assert.ok(ok('Summe: 5', 'Summe:  5'))
  assert.ok(!ok('Hallo, Welt', 'Hallo Welt'))
  assert.ok(!ok('3.5', '3 5'))
  assert.ok(!ok('Summe', 'summe'))
})
