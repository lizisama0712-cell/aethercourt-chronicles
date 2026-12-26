import { names, numeric, pad } from './catalog.js'
import { active, cmd, disabled, impact, stageRight } from './ui.js'
import { sameKeys } from './campaign.js'

// 每日四人，四个时段。以全部 24 种排班验证线索只有一解。
const shifts = ['晨雾', '正午', '日暮', '灯下']
const plans = [
  [
    '空轨换班日',
    'rail',
    { order: 2, credit: -1 },
    '首班车停在雨里，四份便笺被风吹乱。请替站务员复原今天的交接顺序。',
  ],
  [
    '市集试营业',
    'market',
    { credit: 2, power: -1 },
    '摊位只借到一盏公共终端。四个人约好错开时间，轮流帮忙。',
  ],
  [
    '奥庭阅览日',
    'archive',
    { trust: 2, credit: -1 },
    '周末来翻旧卷的市民太多，索引台要有人从早守到晚。',
  ],
  [
    '街灯检修日',
    'hall',
    { power: 2, order: -1 },
    '各巷约好轮流停灯。请排好联络人的顺序，免得街坊扑空。',
  ],
]
const duties = [
  ['核算夜班留下的用量', '检查高峰余量', '接收交班签章', '清点最后一张回执'],
  ['检查通道边界', '解释暂缓的原因', '接听复核申请', '记录末次警报'],
  ['试响街区喇叭', '播送排队时长', '带街坊复习节拍', '给晚归者留一段乐声'],
  ['趁晨光校准视距', '把地图移出逆光', '标出暮色里的暗角', '循街灯复核盲区'],
  ['给早班人分热饭', '陪候场的人吃午饭', '给替班人留一碗饭', '敲响盆沿，等最后一位'],
  ['检查今日配额', '调度午间人手', '结清临时设备费用', '把明日值守排妥'],
  ['复印双语告示', '为外地人解释手续', '校读白天的更正', '打印两份当日记录'],
  ['续接昨日的半页', '查对同名旧件', '收录无名的证词', '替未完的句子留页'],
]
const replies = [
  '四个人，四个时刻。谢谢你在换班的那一格里也写了名字。',
  '我交班的时候，下一位已经到了。原来我也可以把手松开一会儿。',
  '四拍都踩准了。下一首，就叫《别让值夜的人再加班》。',
  '早晨照不到的台阶，傍晚就看清了。四张小图，我都留下了。',
  '正好四双筷子。嗯？还有你呀。那我再去拿一双。',
  '没人连轴转，也没让街坊空等。这样的表，我愿意再排一次。',
  '交班单上没有一句“如前所述”。这比我想的难多了。',
  '今天这一页，恰好在最后一行写完。这样的日子可不多见。',
]

const permutations = (list) =>
  list.length
    ? list.flatMap((n, j) =>
        permutations(list.filter((_, i) => i !== j)).map((rest) => [n, ...rest])
      )
    : [[]]

function randomFor(day) {
  let seed = (day + 1) * 32719 + 10581
  return (size) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return Math.floor((seed / 4294967296) * size)
  }
}

function shuffle(items, rand) {
  const result = [...items]
  for (let i = items.length - 1; i > 0; i--) {
    const j = rand(i + 1)
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function statements(order) {
  const pool = []
  for (let i = 0; i < 4; i++) {
    const a = order[i],
      who = names[a]
    const half = i < 2
    pool.push({
      label: `${who}只接${half ? '前' : '后'}两班之一。`,
      test: (v) => v.indexOf(a) < 2 === half,
    })
    for (let j = 0; j < 4; j++) {
      if (j === i) continue
      pool.push({ label: `${who}在${shifts[j]}另有约定。`, test: (v) => v[j] !== a })
      if (j < i) continue
      const b = order[j]
      pool.push({ label: `${who}比${names[b]}先到。`, test: (v) => v.indexOf(a) < v.indexOf(b) })
      if (j - i === 1) {
        pool.push({
          label: `${names[b]}接${who}的下一班。`,
          test: (v) => v.indexOf(b) === v.indexOf(a) + 1,
        })
      } else {
        pool.push({
          label: `${who}与${names[b]}不相邻。`,
          test: (v) => Math.abs(v.indexOf(b) - v.indexOf(a)) > 1,
        })
      }
      if (j - i === 2) {
        pool.push({
          label: `${who}和${names[b]}之间正好隔一班。`,
          test: (v) => Math.abs(v.indexOf(b) - v.indexOf(a)) === 2,
        })
      }
    }
  }
  return pool
}

let last = null
export function dayPlan(day) {
  if (day === last?.day) return last
  const rand = randomFor(day)
  const order = shuffle([0, 1, 2, 3, 4, 5, 6, 7], rand).slice(0, 4)
  const candidates = shuffle(order, rand)
  if (candidates.every((n, i) => n === order[i])) candidates.push(candidates.shift())
  const universe = permutations(order)
  let choices = universe
  const clues = []
  const pool = shuffle(statements(order), rand)
  while (choices.length > 1) {
    const useful = pool.filter((clue) => choices.some((row) => !clue.test(row)))
    const balanced = useful.filter(
      (clue) => choices.filter(clue.test).length <= Math.ceil(choices.length * 0.62)
    )
    const source = balanced.length ? balanced : useful
    const clue = source[rand(source.length)]
    clues.push(clue)
    choices = choices.filter(clue.test)
  }
  for (let i = clues.length - 1; i >= 0; i--) {
    const rest = clues.filter((_, k) => k !== i)
    if (universe.filter((row) => rest.every((clue) => clue.test(row))).length === 1)
      clues.splice(i, 1)
  }
  const [title, scene, changes, text] = plans[day % plans.length]
  last = { day, title, scene, changes, text, candidates, clues, order, universe }
  return last
}

export function validRota(r) {
  if (
    !sameKeys(r, ['day', 'team', 'errors', 'done']) ||
    !numeric(r.day, 0, 99998) ||
    !numeric(r.errors, 0, 9) ||
    typeof r.done !== 'boolean' ||
    !Array.isArray(r.team) ||
    r.team.length > 4 ||
    new Set(r.team).size !== r.team.length
  )
    return false
  const p = dayPlan(r.day)
  if (!r.team.every((n) => p.candidates.includes(n))) return false
  return !r.done || (r.team.length === 4 && p.clues.every((clue) => clue.test(r.team)))
}

export function moveRota(ctx, action, n) {
  const st = ctx.s.story
  const r = st.rota,
    p = dayPlan(r.day),
    team = r.team
  if (r.done) {
    if (action !== 'new-day' || r.day >= 99998) return
    st.rota = { day: r.day + 1, team: [], errors: 0, done: false }
    return ctx.refresh()
  }
  if (action === 'place' && p.candidates.includes(n)) {
    if (team.includes(n)) team.splice(team.indexOf(n), 1)
    else team.push(n)
  } else if (action === 'reset-team') r.team = []
  else if (action === 'send-team' && team.length === 4) {
    const failed = p.clues.find((c) => !c.test(team))
    if (failed) {
      r.errors = Math.min(9, r.errors + 1)
      ctx.toast('这一条还对不上。' + failed.label)
      ctx.sound('no')
    } else {
      r.done = true
      ctx.change(p.changes)
      team.forEach((id, i) =>
        ctx.remember(id, `第 ${r.day + 1} 日 · ${shifts[i]}，和你一起${duties[id][i]}。`, 1)
      )
      ctx.note(
        `第 ${r.day + 1} 日　${p.title}`,
        team.map((id, i) => `${shifts[i]}由${names[id]}${duties[id][i]}`).join('，') + '。',
        '角色日常'
      )
      ctx.sound('bell')
    }
  } else return
  ctx.refresh()
}

export function rotaView(ctx, nav) {
  const r = ctx.s.story.rota
  const p = dayPlan(r.day)
  const crew = r.team
  const lead = crew.at(-1) ?? p.candidates[0]
  stageRight(ctx, p.scene, lead, r.done ? 'agree' : 'idle', r.done ? 'smile' : null, 1.06)
  const heading = `<header class="st-activity-title"><div class="st-overline">街区值日　第 ${pad(r.day + 1)} 日</div>
    <h3>${p.title}</h3><p>${r.done ? '交接完成。今天的四位值守者都记下了这次合作。' : p.text}</p></header>`
  const plan = `<div class="st-team">${shifts
    .map((shift, i) => {
      const id = crew[i]
      const avatar =
        id == null
          ? `<span class="st-round-icon">${ctx.icon(i === crew.length ? 'plus' : 'clock', 17)}</span>`
          : ctx.portrait(id, 'st-portrait')
      const content = `<small>${shift}</small>${avatar}<b>${names[id] || '待排'}</b>`
      return r.done
        ? `<div class="st-shift">${content}<p>${duties[id][i]}</p></div>`
        : cmd(
            'place',
            content,
            id ?? -1,
            'st-shift' + active(i === crew.length),
            disabled(id === undefined)
          )
    })
    .join('')}</div>`
  let body
  if (r.done) {
    body = `${plan}<blockquote class="st-advice">${ctx.portrait(lead, 'st-portrait')}
      <div><b>${names[lead]}</b><p>${replies[lead]}</p></div></blockquote>
      <p class="st-note">${impact(ctx, p.changes)}　当班四人各增 1 点好感</p>
      <div class="st-actions st-work-actions">${cmd('people', '个人约定')}
      ${cmd('new-day', '迎接明日' + ctx.icon('arrow'), '', 'btn primary', disabled(r.day >= 99998))}</div>`
  } else {
    const hint =
      r.errors >= 2
        ? `<p class="st-hint">${ctx.icon('info')} 先请${names[p.order[0]]}值晨班，最后由${names[p.order[3]]}收尾。</p>`
        : ''
    const candidates = p.candidates
      .map((id) =>
        cmd(
          'place',
          `${ctx.portrait(id, 'st-portrait')}<span>${names[id]}</span>`,
          id,
          'st-volunteer',
          disabled(crew.includes(id))
        )
      )
      .join('')
    const check = p.clues
      .map((clue) => {
        const compatible = p.universe.some(
          (row) => crew.every((n, k) => row[k] === n) && clue.test(row)
        )
        const checked = r.errors > 0 && crew.length === 4
        const warn = checked && !compatible
        return `<li class="${warn ? 'is-cost' : ''}">${ctx.icon(warn ? 'close' : checked ? 'check' : 'feather', 15)} ${clue.label}</li>`
      })
      .join('')
    body = `<ul class="st-memos">${check}</ul>
      <p class="st-tip">按早晚点选下方四人。点排好的头像可撤回，后面的人自动前移。</p>
      ${plan}<div class="st-volunteers">${candidates}</div>${hint}
      <div class="st-line st-work-actions">${cmd('reset-team', ctx.icon('refresh', 16) + ' 重排', '', 'btn ghost small')}
      ${cmd('send-team', '确认交班' + ctx.icon('check'), '', 'btn primary', disabled(crew.length !== 4))}</div>`
  }
  return `<section class="st-root st-aside st-rota">
    <div class="st-left-label"><div class="st-overline">雾 港 一 日</div><h2>${names[lead]}</h2><p>${ctx.esc(ctx.cast[lead].title)}</p></div>
    <div class="st-folio">${nav}${heading}${body}</div></section>`
}
