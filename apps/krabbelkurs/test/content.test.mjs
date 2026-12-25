import assert from 'node:assert/strict'
import { test } from 'node:test'
import { checkCourse } from '../scripts/check-content.mjs'
import { TYPES } from '../src/tasks/index.js'

test('every task is valid, accepts its own solution and rejects a mistake', async () => {
  const { problems, missing, total, counts } = await checkCourse()
  assert.deepEqual(problems, [])
  assert.deepEqual(missing, [])
  assert.ok(total > 700)
  assert.deepEqual(Object.keys(counts).sort(), Object.keys(TYPES).sort(), 'every task type is used')
})

test('every task type offers the whole interface', () => {
  for (const [name, module] of Object.entries(TYPES)) {
    assert.ok(module.title, name)
    for (const part of ['validate', 'solution', 'mistake', 'grade', 'mount']) assert.equal(typeof module[part], 'function', `${name}.${part}`)
  }
})
