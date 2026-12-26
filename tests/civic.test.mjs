import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cases, newCase, investigate } from '../src/inquiries.js'
import {
  newCrisis,
  limit,
  orders,
  stormCost,
  crisisStep,
  newTerm,
  cash,
  surplus,
  forecast,
  sign,
} from '../src/civic.js'
import { ids, letterCode } from '../src/letters.js'
import {
  testimony,
  contacts,
  residentFor,
  answer,
  answerFor,
  visitCount,
} from '../src/interviews.js'
import * as story from '../src/story/core.js'
import * as council from '../src/council/local.js'
import * as activities from '../src/activity-state.js'
import { createSave, defaults, parseSave, effects, vault } from '../src/persistence.js'

const modules = { story, council, activities }
const fresh = () => createSave(modules, defaults())
const restored = (s) => parseSave(JSON.stringify(s), modules, defaults())
const stormWin = [
  'stop',
  'train',
  'train',
  'record',
  'release',
  'power',
  'bridge',
  'move',
  'move',
  'move',
  'read',
  'release',
  'release',
  'release',
]

test('奥庭调查的全部 180 种引文组合与主张，每案恰好只有一种可以立卷', () => {
  assert.equal(cases.length, 4)
  const expected = [
    [1, 2, 1],
    [0, 4, 0],
    [2, 3, 2],
    [3, 5, 1],
  ]
  for (const id of cases.keys()) {
    let results = []
    for (let a = 0; a < 5; a++)
      for (let b = a + 1; b < 6; b++)
        for (let c = 0; c < 3; c++) {
          const q = newCase(id)
          assert.equal(investigate(q, 'cite', a), false)
          assert.equal(investigate(q, 'submit', 0), false)
          for (const i of [b, a]) {
            assert.equal(investigate(q, 'open', i), true)
            assert.equal(investigate(q, 'cite', i), true)
          }
          investigate(q, 'claim', c)
          if (investigate(q, 'submit', 0)) {
            results.push([a, b, c])
            assert.equal(investigate(q, 'cite', a), false)
            assert.equal(activities.valid({ ...activities.init(), cases: [id], q }), true)
          } else {
            assert.ok(q.message)
            assert.equal(q.solved, false)
            assert.equal(investigate(q, 'cite', a), true)
            assert.equal(q.cites.length, 1)
          }
          assert.equal(q.attempts, 1)
        }
    assert.deepEqual(results, [expected[id]])
  }
})

test('四环降载有严格顺序，强风与标准均可完成，任一步均可载入', () => {
  for (const hard of [true, false]) {
    const s = fresh(),
      a = s.activities,
      r = (a.storm = newCrisis(hard))
    assert.equal(crisisStep(r, 'release'), false)
    for (const [step, command] of stormWin.entries()) {
      if (r.phase === 1 && step - r.stamp < 4) assert.equal(crisisStep(r, 'read'), false)
      if (r.phase === 1 && !r.checked) assert.equal(crisisStep(r, 'release'), false)
      if (!r.bridge) assert.equal(crisisStep(r, 'move'), false)
      assert.equal(stormCost(r), 1 + Number(r.engine) + ([5, 10].includes(step) ? 2 : 0))
      assert.ok(crisisStep(r, command), JSON.stringify({ step, command, r }))
      assert.equal(r.step, step + 1)
      assert.deepEqual(restored(s).activities.storm, r)
    }
    assert.equal(r.ended, 'landed')
    assert.equal(r.west + r.train, 0)
    assert.equal(r.phase, 4)
    assert.equal(crisisStep(r, 'hold'), false)
    assert.ok(orders(r).every((o) => !!o.why))
  }
})

test('危机失败原因可区分，不能跳过西侧撤离', () => {
  for (const hard of [true, false]) {
    const a = newCrisis(hard)
    while (!a.ended) crisisStep(a, 'hold')
    assert.equal(a.ended, 'blackout')
    const b = newCrisis(hard)
    for (const k of [
      'stop',
      'power',
      'train',
      'train',
      'record',
      'release',
      'bridge',
      'hold',
      'hold',
      'hold',
      'read',
      'release',
    ]) {
      assert.ok(crisisStep(b, k))
    }
    assert.equal(crisisStep(b, 'release'), false)
    while (!b.ended) crisisStep(b, 'hold')
    assert.equal(b.step, limit(b))
    assert.equal(b.ended, 'late')
    assert.ok(activities.valid({ ...activities.init(), storm: b }))
  }
})
test('候车区分饭与广播使尚未撤离人数按组减少', () => {
  const a = newCrisis()
  for (const k of ['stop', 'bridge', 'warn', 'warm']) assert.ok(crisisStep(a, k))
  assert.equal(a.west, 26)
  assert.equal(crisisStep(a, 'warm'), false)
  assert.ok(crisisStep(a, 'move'))
  assert.equal(a.west, 12)
  assert.ok(crisisStep(a, 'move'))
  assert.equal(a.west, 0)
})

function spendBalanced(q) {
  q.rule = [1, 1, 1, 0, 0, 1][q.week]
  for (let n = 0; n < Math.min(6, cash(q)); n++) {
    const levels = forecast(q).district
    q.budget[levels.indexOf(Math.min(...levels))]++
  }
}
test('治理可从不同城况完成六周，预览等于最终收支，每一步可重演', () => {
  for (const init of [0, 50, 100]) {
    const s = fresh(),
      q = (s.activities.term = newTerm({ trust: init, power: init, order: init, credit: init }))
    assert.equal(forecast(q), null)
    assert.equal(sign(q), false)
    for (let week = 0; week < 6; week++) {
      spendBalanced(q)
      const snapshot = JSON.stringify(q),
        projection = forecast(q)
      assert.ok(surplus(q) >= 0)
      assert.equal(JSON.stringify(q), snapshot)
      assert.deepEqual(restored(s).activities.term, q)
      assert.equal(sign(q), true)
      assert.deepEqual(q.history[week], projection)
      assert.equal(q.week, week + 1)
      assert.deepEqual(restored(s).activities.term, q)
    }
    assert.equal(q.end, 'ratified')
    assert.equal(sign(q), false)
  }
})
test('治理的提前休会、复审、超支拦截与可结转上限', () => {
  const q = newTerm(fresh().city)
  q.rule = 0
  q.budget = [11, 0, 0]
  assert.equal(sign(q), false)
  assert.equal(q.week, 0)
  q.budget[0] = 0
  while (!q.end) {
    q.rule = 0
    assert.ok(sign(q))
    assert.ok(q.reserve <= 2)
  }
  assert.equal(q.end, 'failed')
  const p = newTerm(fresh().city)
  for (let i = 0; i < 6; i++) {
    spendBalanced(p)
    if (i >= 4) p.budget = [0, 1, 0]
    assert.ok(sign(p))
  }
  assert.equal(p.end, 'review')
})

test('八位市民各两种答复，重复访问不改写档案或重复获得好感', () => {
  for (const choice of [0, 1]) {
    const s = fresh(),
      c = { s, ...effects(s), sound() {} }
    const seenActors = new Set()
    for (const place of ids) {
      for (const code of contacts(place)) {
        assert.ok(testimony[code])
        const { actor, scene } = residentFor(code)
        assert.equal(scene, place)
        seenActors.add(actor)
        assert.equal(answerFor(s, code), -1)
        assert.equal(answer(c, code, choice), true)
        assert.equal(answer(c, code, 1 - choice), false)
        assert.equal(answerFor(s, code), choice)
        assert.equal(visitCount(restored(s)), seenActors.size)
      }
      for (const i of [0, 1]) s.activities.seen.push(letterCode(place, i))
    }
    assert.equal(seenActors.size, 8)
    assert.equal(s.log.length, 8)
    assert.equal(s.bonds[0], 8)
    assert.equal(s.memories[0].length, 8)
    assert.equal(s.evidence.length, 8)
    assert.equal(activities.tasks(restored(s)).filter((t) => t.done).length, 2)
  }
})

test('自动存档、手记容错和损坏数据隔离', async () => {
  Object.defineProperty(globalThis, 'localStorage', { value: null, configurable: true })
  const s = fresh(),
    warnings = []
  const storage = vault((msg) => warnings.push(msg))
  storage.save(s)
  assert.equal(storage.get('auto'), null)
  s.entered = true
  storage.save(s)
  assert.deepEqual(parseSave(storage.get('auto'), modules, defaults()), s)
  assert.equal(warnings.length, 1)
  assert.throws(() => parseSave('{"constructor":1}', modules, defaults()))
  assert.throws(() => parseSave('[]', modules, defaults()))
  assert.throws(() => parseSave('broken', modules, defaults()))
  assert.throws(() => parseSave('x'.repeat(3600001), modules, defaults()))
  const mutations = [
    (s) => (s.hero = -1),
    (s) => (s.city.trust = 101),
    (s) => (s.format = 'v0'),
    (s) => (s.route = 'aaa'),
    (s) => s.evidence.push({ title: null }),
    (s) => (s.story = null),
    (s) => (s.council.run.hp = 98),
    (s) => (s.activities.q.cites = [1, 1]),
    (s) => (s.activities.q.solved = true),
    (s) => (s.activities.storm.phase = 4),
    (s) => s.activities.storm.commands.push('release'),
    (s) => (s.activities.place = 'constructor'),
    (s) => {
      const q = (s.activities.term = newTerm(s.city))
      spendBalanced(q)
      sign(q)
      q.history[0].budget[0]++
    },
  ]
  for (const change of mutations) {
    const copy = structuredClone(s)
    change(copy)
    assert.throws(() => restored(copy), String(change))
  }
  assert.deepEqual(restored(s), s)
})

test('会话关系、事件和证物有边界，重复物证只记一次', () => {
  const s = fresh(),
    c = effects(s)
  for (let i = 0; i < 580; i++) {
    c.remember(0, '记忆' + i, 5)
    c.note('事件' + i, '回执' + i)
    c.evidence({ id: 'letter', title: '信笺', text: '原件' })
    c.change({ power: -1, trust: 2 })
  }
  assert.equal(s.memories[0].length, 24)
  assert.equal(s.log.length, 380)
  assert.equal(s.bonds[0], 100)
  assert.equal(s.city.power, 0)
  assert.equal(s.city.trust, 100)
  assert.equal(s.evidence.length, 1)
  assert.deepEqual(restored(s), s)
})
