import { cases, newCase, investigate } from './inquiries.js'
import { newCrisis, crisisStep, newTerm, surplus, sign, toCity } from './civic.js'
import { inquiry, storm, city } from './civic-view.js'
import * as walk from './walk.js'
import './activities.css'
export { init, valid, tasks } from './activity-state.js'

export function render(c) {
  switch (c.route) {
    case 'walk':
      return walk.render(c)
    case 'investigate':
      return inquiry(c)
    case 'crisis':
      return storm(c)
    case 'govern':
      c.s.activities.term ??= newTerm(c.s.city)
      return city(c)
  }
}
function again(c, reset, title, ask) {
  const fn = () => {
    reset()
    c.refresh()
  }
  if (ask)
    c.confirm(title, '这项活动的当前进度会重新计算。已入卷的记录和主线选择不受影响。', fn, '继续')
  else fn()
}
function investigateAct(c, op, n) {
  const a = c.s.activities,
    q = a.q
  if (op === 'case')
    return again(c, () => (a.q = newCase(n)), '切换案卷？', !q.solved && q.open.length)
  if (q.solved) return
  const ok = investigate(q, op, n)
  if (ok && op === 'submit') {
    const info = cases[q.id]
    c.sound('yes')
    if (!a.cases.includes(q.id)) {
      a.cases.push(q.id)
      c.evidence({
        id: 'proof-' + q.id,
        title: info.name,
        text:
          info.result +
          '\n\n依据　' +
          info.pair.map((i) => info.sources[i][1]).join('、') +
          '\n批注　' +
          info.caveat,
        source: '奥庭复核 · ' + info.subject,
      })
      c.note(info.name, info.result, '调查')
      c.remember(info.hero, '我们一起核对过《' + info.name + '》的两份原件。', 3)
      c.change({ trust: 2, order: 1 })
    }
  } else if (!ok) c.sound('no')
  c.refresh()
}
function crisisAct(c, op, v) {
  const a = c.s.activities,
    r = a.storm
  if (op === 'drill')
    return again(c, () => (a.storm = newCrisis(v === 'hard')), '重新开始演习？', r.step && !r.ended)
  if (!crisisStep(r, v)) return
  if (r.ended === 'landed') {
    if (!a.best) {
      c.remember(1, '第一环停下以后，书记等到了我的压力复核。', 4)
      c.evidence({
        id: 'storm',
        title: '四环降载演习报告',
        source: '应急调度室 · 演习',
        text:
          '第一环经确认后降载。第二环至少维稳两分钟，西侧三十人分组过桥，第三、第四环依次降载。总用时 ' +
          r.step * 30 +
          ' 秒。',
      })
      c.change({ order: 3, power: 2, trust: r.warm ? 4 : 1 })
    }
    a.best = Math.min(a.best || 99, r.step)
    c.note(
      '演习完成',
      '总计 ' +
        r.step * 30 +
        ' 秒，余电 ' +
        r.cell +
        ' 格。' +
        (r.warm ? '等候者领到了饭。' : '临时厨房还未开放。'),
      '危机'
    )
    c.sound('yes')
  } else if (r.ended) c.sound('no')
  else c.sound(v === 'warm' ? 'bowl' : v === 'release' ? 'bell' : 'card')
  c.refresh()
}
function governAct(c, op, v) {
  const a = c.s.activities,
    q = a.term
  if (op === 'term')
    return again(
      c,
      () => {
        delete c.ui.termHistory
        delete c.ui.termGuide
        a.term = newTerm(c.s.city)
      },
      '重新任职？',
      q.week && !q.end
    )
  if (q.end) return
  const i = +v
  if (op === 'give' && surplus(q) > 0) q.budget[i]++
  if (op === 'take' && q.budget[i] > 0) q.budget[i]--
  if (op === 'policy') q.rule = i
  if (op === 'clear') q.budget = [0, 0, 0]
  if (op === 'ratify' && sign(q)) {
    delete c.ui.termGuide
    delete c.ui.termHistory
    c.sound('bell')
    if (q.end) {
      const won = q.end === 'ratified'
      c.note(
        '六周议程 · ' + (won ? '通过' : q.end === 'review' ? '待复审' : '提前休会'),
        '公共服务水平 ' +
          q.district.join(' / ') +
          '。政策记录　' +
          q.history.map((t) => t.choice).join('、') +
          '。',
        '治理'
      )
      if (!a.passed && won) {
        a.passed = true
        c.change(toCity(q.funds.map((v, i) => Math.round((v - q.first[i]) / 4))))
        c.remember(5, '和你一起算到第六周。下轮预算仍要给维护留下位置。', 4)
        c.evidence({
          id: 'town',
          title: '雾港六周预算',
          source: '市民代表会',
          text: q.history
            .map(
              (h, i) =>
                '第 ' + (i + 1) + ' 周　' + h.choice + '。分配 ' + h.budget.join(' / ') + '。'
            )
            .join('\n'),
        })
      }
    }
  }
  c.refresh()
  if (op === 'ratify') document.querySelector('#view').scrollTop = 0
}
export function act(c, k, v) {
  if (c.route === 'walk') return walk.act(c, k, v)
  if (c.route === 'investigate') return investigateAct(c, k, +v)
  if (c.route === 'crisis') return crisisAct(c, k, v)
  if (c.route === 'govern') return governAct(c, k, v)
}
export function mount(c, el) {
  if (c.route === 'walk') return walk.mount(c, el)
  if (c.route === 'govern') {
    for (const [sel, key] of [
      ['.term-guide', 'termGuide'],
      ['.term-history', 'termHistory'],
    ]) {
      const section = el.querySelector(sel)
      if (section)
        section.ontoggle = () => {
          if (section.isConnected) c.ui[key] = section.open
        }
    }
  }
}
export function leave(c) {
  if (c.route === 'walk') walk.leave(c)
}
