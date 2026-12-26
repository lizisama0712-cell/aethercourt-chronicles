import { cases } from './cases.js'
import { numeric, pad } from './catalog.js'
import { active, cmd, current, disabled, frame } from './ui.js'

const ordered = (a, b) => a.length === b.length && a.every((n, i) => n === b[i])
const relayLinks = (a, b) =>
  Math.abs(Math.floor(a / 3) - Math.floor(b / 3)) + Math.abs((a % 3) - (b % 3)) === 1
const relaySafe = [0, 1, 4, 5, 7, 8]
const bridgeRoute = [0, 1, 2, 2, 2, 3, 5]

export function freshAnswer(id) {
  const type = cases[id].type
  return type === 'budget' ? [0, 0, 0] : type === 'relay' ? [0] : []
}

export function validAnswer(id, answer) {
  if (!Array.isArray(answer) || answer.length > 7) return false
  const p = cases[id]
  if (p.type === 'budget') {
    return (
      answer.length === 3 &&
      answer.every((v) => numeric(v, 0, p.total)) &&
      answer.reduce((a, b) => a + b, 0) <= p.total
    )
  }
  if (p.type === 'bridge') return answer.every((v, i) => bridgeRoute[i] === v)
  if (p.type === 'talk') {
    return answer.length <= p.steps.length && answer.every((v, i) => p.steps[i][2] === v)
  }
  if (
    !answer.every((v) => numeric(v, 0, p.cards.length - 1)) ||
    new Set(answer).size !== answer.length
  )
    return false
  if (p.type === 'relay') {
    return (
      answer[0] === 0 &&
      answer.every((v, i) => relaySafe.includes(v) && (!i || relayLinks(v, answer[i - 1])))
    )
  }
  return answer.length <= p.answer.length
}

export function solved(id, answer) {
  const p = cases[id]
  switch (p.type) {
    case 'trace':
      return ordered(
        [...answer].sort((a, b) => a - b),
        p.answer
      )
    case 'relay':
      return answer.includes(5) && answer.includes(8)
    case 'talk':
      return answer.length === p.steps.length
    case 'bridge':
      return ordered(answer, bridgeRoute)
    default:
      return ordered(answer, p.answer)
  }
}

function readyToSubmit(p, answer) {
  if (p.type === 'talk') return answer.length === p.steps.length
  if (p.type === 'relay') return answer.includes(5) && answer.includes(8)
  if (p.type === 'budget') return answer.reduce((a, b) => a + b, 0) === p.total
  if (p.type === 'bridge') return answer.length === bridgeRoute.length
  return answer.length === p.answer.length
}

function bridgeReply(i, step) {
  if (i === 4) return '西侧顶棚有裂缝。现场确认前，不让任何人走这条通道。'
  if (i === 5) return '控制台仍缺一条回执。满两分钟、人员转移、压力复核，缺一不可。'
  if (!step) return '只看得到桥头。请先对照旧维护桥后续修订图。'
  if (step === 1) return '请先用三短一长向两端确认路线，避免把人带向封闭的北口。'
  if (step < 5) return '西侧仍有人待撤，按两人一组、每批十人护送过桥。'
  if (step === 5) return '已经满两分钟，灯墟还没有读出压力。'
  return '所有人撤离，第二环压力安全。请灰数下令。'
}

// 只有按当前题型允许的操作才可改动缓冲区。正式结算由主线引擎独占。
export function movePuzzle(run, action, n) {
  const p = cases[run.id],
    a = run.answer
  const miss = (text) => {
    run.misses = Math.min(9, run.misses + 1)
    return { text, sound: 'no' }
  }
  if (action === 'restart') {
    run.answer = freshAnswer(run.id)
    return { sound: 'card' }
  }
  if (action === 'undo') {
    if (p.type === 'budget' || a.length <= freshAnswer(run.id).length) return null
    a.pop()
    return { sound: 'card' }
  }
  if (action === 'solve') {
    if (!readyToSubmit(p, a)) return null
    if (!solved(run.id, a)) return miss(failureText(p, a))
    return { done: true, sound: 'reveal' }
  }
  if (p.type === 'budget') {
    if (action === 'allocate' && Array.isArray(n)) {
      const [row, target] = n
      if (!numeric(row, 0, 2) || !numeric(target, 0, p.total)) return null
      const available = p.total - a.reduce((sum, v, i) => sum + (i === row ? 0 : v), 0)
      a[row] = Math.min(available, target)
      return { sound: 'card' }
    }
    if (!numeric(n, 0, 2) || !['add', 'sub'].includes(action)) return null
    const step = action === 'add' ? 1 : -1
    if (a[n] + step < 0 || a.reduce((x, y) => x + y) + step > p.total) return null
    a[n] += step
    return { sound: 'card' }
  }
  if (action !== 'mark' || !numeric(n, 0, (p.cards?.length || 3) - 1)) return null
  if (p.type === 'bridge') {
    if (a.length >= bridgeRoute.length) return null
    if (bridgeRoute[a.length] !== n) return miss(bridgeReply(n, a.length))
    a.push(n)
    return { sound: n === 1 ? 'bowl' : 'yes' }
  }
  if (p.type === 'talk') {
    const step = p.steps[a.length]
    if (!step) return null
    if (step[2] !== n) return miss(step[1][n][1])
    a.push(n)
    return { sound: a.length === p.steps.length ? 'bowl' : 'yes' }
  }
  if (p.type === 'relay') {
    if (a.includes(n)) {
      a.splice(a.indexOf(n) + 1)
      return { sound: 'card' }
    }
    if (!relaySafe.includes(n))
      return miss(
        n === 2 ? '这里传送的是空轨警示信号，不能覆盖。' : '医疗回路不能接入广播，换一条路。'
      )
    if (!relayLinks(a.at(-1), n))
      return miss('请从当前末端向上、下、左、右接线。点亮过的站点可以退回。')
    a.push(n)
    return { sound: 'yes' }
  }
  if (a.includes(n)) {
    if (p.type === 'trace') a.splice(a.indexOf(n), 1)
    else a.splice(a.indexOf(n))
  } else if (a.length < p.answer.length) a.push(n)
  else return { text: '已选满。点选带编号的材料可以撤回。' }
  return { sound: 'card' }
}

function failureText(p, a) {
  if (p.type === 'budget') {
    const k = a.findIndex((v, i) => v !== p.answer[i])
    return `${p.cards[k][0]}的金额${a[k] > p.answer[k] ? '偏高' : '偏低'}。可以直接调整，无须重填。`
  }
  if (p.type === 'match' || p.type === 'order') {
    const k = a.findIndex((v, i) => v !== p.answer[i])
    return p.type === 'match'
      ? `${p.requests[k][0]}的材料仍不相符。请回看原话。`
      : `从第 ${k + 1} 步开始，顺序有疑问。`
  }
  return '材料中还混有不能直接回答问题的记录，请再看一眼出处。'
}

function cardButtons(ctx, p, a) {
  const { esc } = ctx
  return `<div class="st-papers">${p.cards
    .map(([title, text, source], i) => {
      const chosen = a.indexOf(i)
      const number =
        chosen < 0 ? '＋' : p.type === 'trace' ? ctx.icon('check', 18) : pad(chosen + 1)
      const caption = source ? `<small>${esc(source)}</small>` : ''
      return cmd(
        'mark',
        `<span class="st-paper-select">${number}</span>
      ${caption}<strong>${esc(title)}</strong><span>${esc(text)}</span>`,
        i,
        'st-paper' + active(chosen >= 0),
        current(chosen >= 0)
      )
    })
    .join('')}</div>`
}

function matching(ctx, p, a) {
  return `<div class="st-matching">
    <ol class="st-requests">${p.requests
      .map(([who, what], i) => {
        const match = p.cards[a[i]]
        return `<li class="${active(a.length === i)}"><b>${pad(i + 1)}　${ctx.esc(who)}</b>
        ${match ? `<span>${ctx.icon('arrow', 15)} ${ctx.esc(match[0])}</span>` : ''}
        <p>${ctx.esc(what)}</p></li>`
      })
      .join('')}</ol>
    ${cardButtons(ctx, p, a)}
  </div>`
}

function budgeting(ctx, p, a) {
  const left = p.total - a.reduce((x, y) => x + y, 0)
  return `<div class="st-balance">
    <div class="st-line"><b>可用魔晶</b><span><strong data-balance>${pad(left)}</strong> / ${p.total}</span></div>
    <small class="st-tip">拖动刻度分配魔晶，或用加减按钮微调。</small>
    ${p.cards
      .map(
        ([label, detail], i) => `<div class="st-amount">
      <div><b>${label}</b><small>${detail}</small></div>
      <div class="st-number">${cmd('sub', ctx.icon('minus', 17), i, 'btn', `aria-label="减少${label}" ${disabled(!a[i])}`)}
      <strong>${pad(a[i])}</strong>
      ${cmd('add', ctx.icon('plus', 17), i, 'btn', `aria-label="增加${label}" ${disabled(!left)}`)}</div>
      <input class="st-meter" type="range" min="0" max="${p.total}" step="1" value="${a[i]}"
        data-row="${i}" data-available="${a[i] + left}" aria-label="调整${label}魔晶" style="--amount:${(100 * a[i]) / p.total}%">
    </div>`
      )
      .join('')}
  </div>`
}

function relay(ctx, p, a) {
  return `<div class="st-relay">${p.cards
    .map(([label, hint], i) => {
      const index = a.indexOf(i)
      const state = !relaySafe.includes(i) ? ' is-danger' : active(index >= 0)
      const alt = i === a.at(-1) ? '末端' : index >= 0 ? '已接通' : ''
      return cmd(
        'mark',
        `<small>${index >= 0 ? pad(index + 1) + ' · ' : ''}${hint}</small><b>${label}</b>${alt ? `<small>${alt}</small>` : ''}`,
        i,
        `st-node${state}`,
        current(index >= 0)
      )
    })
    .join('')}</div>
  <p class="st-note">${a.map((n) => p.cards[n][0]).join(' → ')}</p>`
}

function talking(ctx, p, a) {
  const step = p.steps[a.length]
  const previous = p.steps[a.length - 1]
  const reply = previous?.[1][a.at(-1)]?.[1]
  return `<div class="st-talk">
    ${reply ? `<p class="st-note">${ctx.esc(reply)}</p>` : ''}
    ${
      step
        ? `<p class="st-question">${ctx.esc(step[0])}</p><div class="st-pick">
      ${step[1].map(([line], i) => cmd('mark', `<span>${pad(i + 1)}</span><b>${ctx.esc(line)}</b>${ctx.icon('right')}`, i, 'st-response')).join('')}
    </div>`
        : `<p class="st-question">灯墟平静地说，“我想从那扇窗边看看外头。”</p>`
    }
  </div>`
}

function bridge(ctx, p, a) {
  const left = 30 - 10 * a.filter((n) => n === 2).length
  const time = Math.max(0, Math.min(120, (a.length - 1) * 30))
  const status = [
    '极墨只照见桥头，桥尾仍在风雨里。',
    '修订图确认旧桥接到旧电车站。两人一组，禁带重物。请发送引路节拍。',
    '临时灯已回应。每批放行五组，街口保留一条空道。',
    '第一批报平安。电车站有人举起了灯。',
    '还有最后十人。西侧顶棚的裂缝仍在扩大。',
    '桥上没有人了。请给监测台留出安静的几秒。',
    '灯墟确认压力在安全范围，结构振幅正在下降。可以关闭第二环。',
    '第二环平稳停转。完整的消息抵达了广场。',
  ][a.length]
  return `<div class="st-bridge">
    <div class="st-gauges">
      <div><small>稳定时长</small><strong>${pad(Math.floor(time / 60))}∶${pad(time % 60)}</strong></div>
      <div><small>西侧待撤</small><strong>${pad(left)} 人</strong></div>
      <div><small>第二环</small><strong>${a.length === 7 ? '已停' : a.length >= 6 ? '安全' : '运行'}</strong></div>
    </div>
    <p class="st-question">${status}</p>
    <div class="st-stations">${p.cards
      .map(([title, label], i) => {
        const inactive = (a.includes(i) && i !== 2) || (i === 2 && !left) || a.length === 7
        return cmd(
          'mark',
          `<b>${title}</b><small>${label}</small>`,
          i,
          'st-station',
          disabled(inactive)
        )
      })
      .join('')}</div>
  </div>`
}

export function renderPuzzle(ctx, c, run, review) {
  const p = cases[c.id],
    a = run.answer
  const can = readyToSubmit(p, a)
  const body =
    { match: matching, budget: budgeting, relay, talk: talking, bridge }[p.type] || cardButtons
  const id = ctx.s.hero
  const help = ctx.s.story.side[id].length === 3 || ctx.s.bonds[id] >= 10
  const hint =
    run.misses >= 2
      ? `<p class="st-hint">${ctx.icon('info', 17)} ${ctx.esc(p.hint)}</p>`
      : help
        ? `<details class="st-assist"><summary>${ctx.icon('heart', 16)} 与${ctx.esc(ctx.cast[id].name)}商量</summary><p>${ctx.esc(p.hint)}</p></details>`
        : ''
  const verb =
    {
      match: '交给来访者',
      order: '核对次序',
      talk: '回到她身旁',
      bridge: '发布回执',
      relay: '试播',
      budget: '确认分账',
    }[p.type] || '并置核对'
  const guidance = {
    order: '按先后点选，点已选项可退回该步。',
    match: '依次点选材料，点已选项可退回该步。',
    trace: '选两份材料，再次点选可取消。',
  }[p.type]
  const html = `<header class="st-activity-title"><h3>${ctx.esc(p.title)}</h3><p>${ctx.esc(p.text)}</p></header>
    ${guidance ? `<small class="st-tip">${guidance}</small>` : ''}
    ${body(ctx, p, a)}
    ${hint}
    <div class="st-line st-work-actions">
      <div class="st-actions">${cmd('restart', ctx.icon('refresh', 16) + ' 重置', '', 'btn ghost small')}
      ${p.type !== 'budget' ? cmd('undo', '撤回', '', 'btn ghost small', disabled(a.length <= freshAnswer(c.id).length)) : ''}</div>
      ${cmd('solve', verb + ctx.icon('arrow'), '', 'btn primary', disabled(!can))}
    </div>`
  const tense = p.type === 'talk' || p.type === 'bridge'
  const expression = p.type === 'talk' && a.length < 2 ? 'sad' : null
  return frame(ctx, c, run, review, c.hero, html, 'st-case', tense ? 'doubt' : 'skill', expression)
}
