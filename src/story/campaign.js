import { acts, cn, scenes, numeric, stats, pad, turn, say } from './catalog.js'
import { actOne } from './act-one.js'
import { actTwo } from './act-two.js'
import { actThree } from './act-three.js'
import { actFour } from './act-four.js'
import { freshAnswer, validAnswer, solved, movePuzzle } from './puzzle.js'

export const script = [...actOne, ...actTwo, ...actThree, ...actFour]
const statKeys = Object.keys(stats)

export const freshRun = (id) => ({
  id,
  phase: 'intro',
  line: 0,
  answer: freshAnswer(id),
  misses: 0,
  option: -1,
  receipt: null,
})

export function initCampaign() {
  return {
    chapter: 0,
    history: [],
    run: freshRun(0),
    review: null,
    finished: false,
    endOpen: false,
    endCity: null,
  }
}

export const activeRun = (st) => st.review || st.run
export const sameKeys = (obj, keys) =>
  !!obj &&
  typeof obj === 'object' &&
  !Array.isArray(obj) &&
  Object.keys(obj).length === keys.length &&
  keys.every((key) => Object.hasOwn(obj, key))

export const readings = (id, phase, option, history) => {
  const v = script[id]
  if (phase === 'intro') {
    const echoes = (v.echo || []).map((e) =>
      say(e.who, e.texts[history[e.from]], 'speak', null, scenes[id].scene)
    )
    return [...(v.lead || []), ...echoes, ...v.intro]
  }
  if (phase === 'finding') return v.finding
  if (phase === 'result') return [...v.choices[option].reply, ...v.outro]
  return []
}

export const chapterLines = (r, history) => readings(r.id, r.phase, r.option, history)

export function earlierLines(r, history) {
  const intro = readings(r.id, 'intro', r.option, history)
  const v = script[r.id]
  if (r.phase === 'finding') return intro
  if (r.phase === 'result')
    return [...intro, ...v.finding, say('你的议决', v.choices[r.option].title)]
  return []
}

export function echoesAt(id, history) {
  return (script[id].echo || []).map((e) => ({
    scene: scenes[e.from].title,
    record: script[e.from].choices[history[e.from]].record,
    city: e.city[history[e.from]],
  }))
}

function accumulate(...maps) {
  const out = {}
  for (const part of maps) {
    for (const [k, delta] of Object.entries(part)) out[k] = (out[k] || 0) + delta
  }
  return out
}

export function plannedEffect(id, option, history) {
  const ch = script[id].choices[option]
  const echoes = echoesAt(id, history)
  return { city: accumulate(ch.city, ...echoes.map((e) => e.city)), bonds: ch.bonds }
}

function validateDeltas(obj, plan) {
  return (
    sameKeys(obj, Object.keys(plan)) &&
    Object.entries(plan).every(
      ([k, n]) =>
        Number.isFinite(obj[k]) &&
        obj[k] >= Math.min(n, 0) - 1e-9 &&
        obj[k] <= Math.max(n, 0) + 1e-9
    )
  )
}

function checkRun(r, history, review) {
  if (!sameKeys(r, ['id', 'phase', 'line', 'answer', 'misses', 'option', 'receipt'])) return false
  if (!numeric(r.id, 0, 11) || !numeric(r.misses, 0, 9) || !numeric(r.option, -1, 2)) return false
  const phases = ['intro', 'case', 'finding', 'vote', 'result', 'report']
  const p = phases.indexOf(r.phase)
  if (p < 0 || !validAnswer(r.id, r.answer)) return false
  if (review ? r.id >= history.length : r.id + Number(p === 5) !== history.length) return false
  if (p === 0 && (r.misses > 0 || JSON.stringify(r.answer) !== JSON.stringify(freshAnswer(r.id))))
    return false
  if (p >= 2 && !solved(r.id, r.answer)) return false
  if ((p < 3 && r.option !== -1) || (p > 3 && r.option < 0)) return false
  if (p === 5 && !review) {
    if (history[r.id] !== r.option || !sameKeys(r.receipt, ['city', 'bonds'])) return false
    const plan = plannedEffect(r.id, r.option, history)
    if (!validateDeltas(r.receipt.city, plan.city) || !validateDeltas(r.receipt.bonds, plan.bonds))
      return false
  } else if (r.receipt !== null) return false
  return numeric(r.line, 0, Math.max(0, chapterLines(r, history).length - 1))
}

export function validCampaign(st) {
  if (
    !numeric(st.chapter, 0, 3) ||
    !Array.isArray(st.history) ||
    st.history.length > 12 ||
    !st.history.every((v) => numeric(v, 0, 2)) ||
    !checkRun(st.run, st.history, false) ||
    !(st.review === null || checkRun(st.review, st.history, true))
  )
    return false
  if (st.finished !== (st.history.length === 12) || typeof st.endOpen !== 'boolean') return false
  if (st.endOpen && (!st.finished || st.review !== null)) return false
  if (!st.finished) return st.endCity === null
  return (
    sameKeys(st.endCity, statKeys) &&
    statKeys.every(
      (k) => Number.isFinite(st.endCity[k]) && st.endCity[k] >= 0 && st.endCity[k] <= 100
    )
  )
}

export function start(ctx) {
  ctx.s.story.chapter = 0
  ctx.s.story.review = null
  ctx.s.story.endOpen = false
  ctx.go('story')
}

export function tasks(s) {
  const st = s.story
  const done = st.history.length
  return acts.map(([, act], i) => {
    const number = Math.max(0, Math.min(3, done - i * 3))
    const scene = scenes[i * 3 + Math.min(number, 2)]
    const next = done >= i * 3
    const text =
      number === 3
        ? '本幕已封存，可从主线篇章重读。'
        : next
          ? `${scene.title}　${scene.hook}`
          : `读完《${acts[i - 1][1]}》后解锁。`
    return {
      title: `第${cn[i]}幕　${act} ${number}/3`,
      text,
      done: number === 3,
      route: next && number < 3 ? 'story' : 'chapters',
    }
  })
}

// 为每个场次保留变化后的实际回执，读档时无需重复派发奖励。
function archiveScene(ctx, r) {
  const st = ctx.s.story
  if (st.review || r !== st.run || r.phase !== 'result' || r.id !== st.history.length) return
  const c = scenes[r.id],
    v = script[r.id],
    ch = v.choices[r.option]
  const plan = plannedEffect(r.id, r.option, st.history)
  const before = { ...ctx.s.city }
  const initial = [...ctx.s.bonds]
  ctx.change(plan.city)
  for (const [key, delta] of Object.entries(plan.bonds)) {
    const id = Number(key)
    const stance = delta > 0 ? '我赞同' : '我对此有保留'
    ctx.remember(id, `${c.title} · ${ch.title}。${stance}。`, delta)
  }
  r.receipt = {
    city: Object.fromEntries(Object.keys(plan.city).map((k) => [k, ctx.s.city[k] - before[k]])),
    bonds: Object.fromEntries(Object.keys(plan.bonds).map((k) => [k, ctx.s.bonds[k] - initial[k]])),
  }
  ctx.evidence({
    ...v.file,
    id: `chronicle-${pad(c.id + 1)}`,
    text: `${v.file.text}　书记批注：${ch.record}`,
  })
  ctx.note(`${turn(c.id)}　${c.title}`, ch.record, '议会纪事')
  st.history.push(r.option)
  st.chapter = Math.min(3, Math.floor(st.history.length / 3))
  if (st.history.length === 12) {
    st.finished = true
    st.endCity = Object.fromEntries(statKeys.map((k) => [k, ctx.s.city[k]]))
    for (let id = 0; id < 8; id++) {
      if (!Object.hasOwn(plan.bonds, id))
        ctx.remember(id, `低空平台 · 我在场听过首月议案「${ch.title}」。`)
    }
    ctx.note('低空平台 · 第一份月报', epilogue(st).policy, '议会纪事')
  }
}

function transition(ctx, r, phase) {
  r.phase = phase
  r.line = 0
  const sound = chapterLines(r, ctx.s.story.history)[0]?.sound
  if (sound) ctx.sound(sound)
}

function nextPage(ctx, r) {
  const st = ctx.s.story
  const lines = chapterLines(r, st.history)
  if (!lines.length) return false
  if (r.line < lines.length - 1) {
    r.line++
    if (lines[r.line].sound) ctx.sound(lines[r.line].sound)
    return true
  }
  if (r.phase === 'intro') transition(ctx, r, 'case')
  else if (r.phase === 'finding') transition(ctx, r, 'vote')
  else if (r.phase === 'result') {
    archiveScene(ctx, r)
    transition(ctx, r, 'report')
    ctx.sound(st.review ? 'card' : 'bell')
  }
  return true
}

function resume(ctx, index) {
  const st = ctx.s.story
  st.review = null
  st.endOpen = false
  if (index < st.history.length) st.review = freshRun(index)
  else if (index <= 11 && st.run.phase === 'report') st.run = freshRun(index)
  ctx.go('story')
}

export function chapterAct(ctx, action, n) {
  const st = ctx.s.story
  if (action === 'tab' && numeric(n, 0, 3)) {
    st.chapter = n
    ctx.refresh()
  } else if (action === 'open' && numeric(n, 0, Math.min(st.history.length, 11))) {
    resume(ctx, n)
  } else if (action === 'resume') resume(ctx, Math.min(11, st.history.length))
  else if (action === 'end' && st.finished) {
    st.review = null
    st.endOpen = true
    ctx.go('story')
  }
}

export function campaignAct(ctx, action, n) {
  const st = ctx.s.story,
    r = activeRun(st)
  if (st.endOpen) return
  if (action === 'close-review' && st.review) {
    st.chapter = Math.floor(r.id / 3)
    st.review = null
    return ctx.go('chapters')
  }
  if (action === 'next' && nextPage(ctx, r)) return ctx.refresh()
  if (action === 'prev' && r.line > 0) {
    r.line--
    return ctx.refresh()
  }
  switch (r.phase) {
    case 'case': {
      const result = movePuzzle(r, action, n)
      if (!result) break
      if (result.done) transition(ctx, r, 'finding')
      if (result.text) ctx.toast(result.text)
      if (result.sound) ctx.sound(result.sound)
      ctx.refresh()
      break
    }
    case 'vote': {
      if (action === 'option' && numeric(n, 0, 2)) r.option = n
      else if (action === 'decide' && r.option >= 0) transition(ctx, r, 'result')
      else break
      ctx.refresh()
      break
    }
    case 'report': {
      if (action === 'continue' && !st.review) {
        if (st.finished) st.endOpen = true
        else st.run = freshRun(st.history.length)
        ctx.refresh()
      } else if (action === 'return-live' && st.review) {
        st.review = null
        if (!st.finished && st.run.phase === 'report') st.run = freshRun(st.history.length)
        if (st.finished) st.endOpen = true
        ctx.refresh()
      }
      break
    }
  }
}

export const endings = [
  [
    '星期四的长桌',
    '复核日定在每周四。第一周桌前坐了九个人，第二周来了二十七个。修环的零件分两批抵港，贺师傅只好在墙上多添了一张延期单。',
  ],
  [
    '沿街亮起的窗口',
    '街角的旧机器一台台亮起。阿苇带着妹妹替邻居登记。第二周电表超过了原定刻度，诊所和夜校开始轮用同一条线。',
  ],
  [
    '轮班表上的名字',
    '四环有了固定的检修班。三十七份旧单里，有人第一次等到了上门的脚步声。新额度的队还很长，狂燧每周来念一次没有兑现的日期。',
  ],
]

export function epilogue(st) {
  const h = st.history,
    city = st.endCity
  const [title, policy] = endings[h[11]]
  const accident = [
    '许先生又送来一张盖章的回函。那份附件还在调阅，他已经不必再交一次魔晶。',
    '两盘磁带仍在鉴别。许先生拿走了一份申请副本，名字没有出现在街口的广播里。',
    '桥头与海面的时钟仍在校正。许先生把父亲的旧表交给钟铺，叮嘱先别动指针。',
  ][h[5]]
  const oversight = [
    '到点那一刻，灰数真的把计费杖交了出去。接班的人拿反了，忙得大家笑了半天。',
    '街区观察席还在。一次旧街改道，是住在拐角的旅店老板先发现图上的错。',
    '独立席的副本多了许多圈点。灯墟最珍惜的是“尚不能确认”下面那一行留白。',
  ][h[7]]
  const folk =
    city.trust >= 64
      ? '自带板凳的人越来越多，仍有人隔着面具提问。'
      : city.trust >= 35
        ? '有人来过一次就走了，也有人每星期都来听。'
        : '街坊宁愿把信留在门外。书记轮流去巷里回话。'
  const burden =
    city.credit < 26
      ? '公帑吃紧，几笔采购改成了分期。'
      : city.power < 35
        ? '备用电量还不够，夜班列车隔站停靠。'
        : city.order < 42
          ? '交接表上仍有空格，值守的人常常要再跑一趟。'
          : '早班车重新开到旧城区。下一趟能不能准点，仍要看夜里那班人。'
  return { title, policy, accident, oversight, folk, burden }
}
