import test from 'node:test'
import assert from 'node:assert/strict'
import { subjects, plus, daysUntil, chooseAction, statusFor, nextPaper } from './model.mjs'

test('calendar arithmetic crosses year boundary', () => {
  assert.equal(plus('2026-12-30', 3), '2027-01-02')
  assert.equal(daysUntil('2027-01-02','2026-12-30'),3)
})
test('completed folders and pending marking are recognized', () => {
  const s = subjects[0]
  const history = {['exam-becky-'+s.id+'-'+s.original]: [{id:'a',examId:'different-id', completedAt:'2027-01-06T10:00:00Z', pendingIds:['q1'], points:4,maxPoints:100}]}
  const status = statusFor(history,s)
  assert.equal(status.pending.folder,s.original)
  assert.equal(nextPaper(s,status),'training')
  assert.equal(chooseAction('2027-01-07',{},[],history,{}).type,'pending')
})
test('dates override fixed phase when exam approaches', () => {
  const action = chooseAction('2027-01-02',{'mathematical-foundations':'2027-01-03'},[],{},{})
  assert.equal(action.type,'light')
  assert.equal(action.s.id,'mathematical-foundations')
})
test('due reviews take precedence and ratings guide diagnosis', () => {
  assert.equal(chooseAction('2026-12-22',{},[],{},{informatik:'unsicher'}).s.id,'informatik')
  const review = {subject:'staatsrecht',topic:'Organe',date:'2026-12-22',done:{}}
  assert.equal(chooseAction('2026-12-23',{},[review],{},{}).type,'review')
  review.done[1] = true
  assert.notEqual(chooseAction('2026-12-23',{},[review],{},{}).type,'review')
})
test('no repeat of completed papers', () => {
  const s = subjects[0]
  assert.equal(nextPaper(s,{records:[{folder:s.original},{folder:s.training}]}),null)
})
