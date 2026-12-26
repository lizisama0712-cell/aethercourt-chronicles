import { newCase, cases } from './inquiries.js'
import { newCrisis, crisisStep, limit, newTerm, surplus, sign, weeks } from './civic.js'
import { ids, letterCode } from './letters.js'
import { visitCount } from './interviews.js'

export const init = () => ({
  q: newCase(),
  cases: [],
  storm: newCrisis(),
  best: 0,
  term: null,
  passed: false,
  place: 'hall',
  seen: [],
})
const num = (v, hi) => Number.isInteger(v) && v >= 0 && v <= hi
const setof = (a, len, f) =>
  Array.isArray(a) && a.length <= len && a.every(f) && new Set(a).size === a.length
const flag = (b) => typeof b === 'boolean'
function validStorm(s) {
  // 从行动重演整场演习，拒绝越过撤离与压力复核条件的记录。
  if (!flag(s.hard) || !Array.isArray(s.commands) || s.commands.length > limit(s)) return false
  const expected = newCrisis(s.hard)
  if (!s.commands.every((v) => crisisStep(expected, v))) return false
  return Object.keys(expected).every((k) => JSON.stringify(s[k]) === JSON.stringify(expected[k]))
}
const points = (a, len, max = 100) =>
  Array.isArray(a) && a.length === len && a.every((v) => num(v, max))
function validTerm(t) {
  if (t === null) return true
  if (
    !num(t.week, 6) ||
    !points(t.first, 4) ||
    !points(t.funds, 4) ||
    !points(t.district, 3) ||
    !num(t.reserve, 2) ||
    !points(t.budget, 3, 11) ||
    ![-1, 0, 1].includes(t.rule) ||
    !Array.isArray(t.history) ||
    t.history.length !== t.week ||
    !['', 'ratified', 'review', 'failed'].includes(t.end) ||
    (t.week === 6 && !t.end) ||
    surplus(t) < 0
  )
    return false
  if (t.first.some((n) => n < 32 || n > 65)) return false
  const check = newTerm({ trust: 50, power: 50, order: 50, credit: 50 })
  check.first = check.funds = t.first.slice()
  for (const h of t.history) {
    if (check.end || !points(h.budget, 3, 11)) return false
    check.budget = h.budget.slice()
    check.rule = weeks[check.week].policies.findIndex(([label]) => label === h.choice)
    if (!sign(check)) return false
    const row = check.history.at(-1)
    if (!Object.keys(row).every((k) => JSON.stringify(row[k]) === JSON.stringify(h[k])))
      return false
  }
  return (
    ['week', 'district', 'reserve', 'funds', 'end'].every(
      (k) => JSON.stringify(check[k]) === JSON.stringify(t[k])
    ) &&
    (!t.end || (t.rule === -1 && t.budget.every((v) => v === 0)))
  )
}
export function valid(s) {
  try {
    const q = s.q
    if (
      q.solved &&
      (!s.cases.includes(q.id) ||
        !cases[q.id].pair.every((i) => q.cites.includes(i)) ||
        q.guess !== cases[q.id].answer ||
        !q.attempts)
    )
      return false
    return (
      num(q.id, 3) &&
      setof(q.open, 6, (i) => num(i, 5)) &&
      setof(q.cites, 2, (i) => q.open.includes(i)) &&
      (q.focus === -1 || q.open.includes(q.focus)) &&
      [-1, 0, 1, 2].includes(q.guess) &&
      flag(q.hint) &&
      flag(q.solved) &&
      num(q.attempts, 99999) &&
      typeof q.message === 'string' &&
      q.message.length < 220 &&
      setof(s.cases, 4, (i) => num(i, 3)) &&
      validStorm(s.storm) &&
      num(s.best, 17) &&
      flag(s.passed) &&
      validTerm(s.term) &&
      ids.includes(s.place) &&
      setof(s.seen, 12, (v) => ids.some((place) => [0, 1].some((i) => v === letterCode(place, i))))
    )
  } catch {
    return false
  }
}
export function tasks(s) {
  const a = s.activities
  return [
    {
      title: '奥庭调查',
      text: '独立案卷已复核 ' + a.cases.length + ' / 4。每案需要两份互证的原件。',
      done: a.cases.length === 4,
      route: 'investigate',
    },
    {
      title: '圣阁危机',
      text: a.best
        ? '四环安全降载，最快用时 ' + a.best * 30 + ' 秒。'
        : '把西侧三十人和南侧两列车安全送离。',
      done: !!a.best,
      route: 'crisis',
    },
    {
      title: '雾港治理',
      text: a.passed ? '六周预算已通过复核。' : '分拨经费，守住三处公共服务。',
      done: a.passed,
      route: 'govern',
    },
    {
      title: '隔街应答',
      text: '已走访圣光合唱团成员 ' + visitCount(s) + ' / 8。空轨站有三位，其他街区各一位。',
      done: visitCount(s) === 8,
      route: 'walk',
    },
    {
      title: '沿街听闻',
      text: '市民来信已入卷 ' + a.seen.length + ' / 12。',
      done: a.seen.length === 12,
      route: 'walk',
    },
  ]
}
