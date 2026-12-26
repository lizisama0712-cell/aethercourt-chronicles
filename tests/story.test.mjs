import test from 'node:test'
import assert from 'node:assert/strict'
import * as story from '../src/story/core.js'
import { script, activeRun, readings, epilogue } from '../src/story/campaign.js'
import { dayPlan } from '../src/story/rota.js'
import { letters } from '../src/story/letters.js'
import { witnesses, identify, publicReplies } from '../src/story/witnesses.js'
import { cases } from '../src/story/cases.js'
import { scenes, names } from '../src/story/catalog.js'
import { cast, esc, portrait, places } from '../src/cast.js'
import { icon } from '../src/icons.js'
import { createSave, defaults, effects, parseSave } from '../src/persistence.js'

const other = { init: () => ({}), valid: (x) => !!x }
const modules = { story, activities: other, council: other }
function make(route = 'story', hero = 0) {
  const ctx = {
    route,
    s: createSave(modules, defaults(), hero),
    cast,
    icon,
    esc,
    portrait,
    ui: {},
    narrow: false,
    short: false,
    stage(config) {
      assert.ok(Object.hasOwn(places, config.scene), config.scene)
      assert.ok(
        config.hero === null ||
          !!cast[config.hero] ||
          witnesses.some((w) => w.actor === config.hero),
        String(config.hero)
      )
      assert.ok(
        [
          'idle',
          'walk',
          'run',
          'speak',
          'agree',
          'object',
          'doubt',
          'skill',
          'victory',
          'defeat',
        ].includes(config.action)
      )
      assert.ok(
        config.face === null || ['sad', 'smile', 'angry', 'blink', 'surprise'].includes(config.face)
      )
      ctx.config = config
    },
    refresh() {},
    sound() {},
    toast(t) {
      ctx.notice = t
    },
    go(next) {
      ctx.route = next
    },
    note(...a) {
      effects(ctx.s).note(...a)
    },
    change(...a) {
      effects(ctx.s).change(...a)
    },
    evidence(...a) {
      effects(ctx.s).evidence(...a)
    },
    remember(...a) {
      effects(ctx.s).remember(...a)
    },
  }
  ctx.s.entered = true
  return ctx
}

function verify(ctx) {
  const st = ctx.s.story
  assert.ok(story.valid(st), JSON.stringify(st))
  const html = story.render(ctx)
  assert.doesNotMatch(html, /undefined|\bNaN\b|<script/i)
  assert.match(html, /class="st-root/)
  assert.ok(ctx.config)
  return html
}

function click(ctx, action, v = '') {
  story.act(ctx, 'st-' + action, String(v))
  return verify(ctx)
}

function reload(ctx) {
  const saved = JSON.stringify(ctx.s)
  ctx.s = parseSave(saved, modules, ctx.s.settings)
  assert.equal(JSON.stringify(ctx.s), saved)
  verify(ctx)
}

function speak(ctx, phase) {
  let limit = 40
  while (activeRun(ctx.s.story).phase === phase && --limit) click(ctx, 'next')
  assert.ok(limit > 0, '对白必须能结束')
}

function solveCase(ctx, alternative = false) {
  const c = activeRun(ctx.s.story),
    p = cases[c.id]
  assert.equal(c.phase, 'case')
  if (p.type === 'budget') {
    for (let i = 0; i < 3; i++) for (let k = 0; k < p.answer[i]; k++) click(ctx, 'add', i)
  } else {
    let moves
    if (p.type === 'talk') moves = p.steps.map((x) => x[2])
    else if (p.type === 'bridge') moves = [0, 1, 2, 2, 2, 3, 5]
    else if (p.type === 'relay') moves = alternative ? [1, 4, 7, 8, 5] : [1, 4, 5, 8]
    else moves = p.type === 'trace' && alternative ? [...p.answer].reverse() : p.answer
    for (const n of moves) click(ctx, 'mark', n)
  }
  reload(ctx)
  click(ctx, 'solve')
  assert.equal(activeRun(ctx.s.story).phase, 'finding')
}

function scene(ctx, index, selected) {
  assert.equal(activeRun(ctx.s.story).id, index)
  assert.equal(activeRun(ctx.s.story).phase, 'intro')
  const v = script[index]
  const lineCount = readings(index, 'intro', -1, ctx.s.story.history).length
  assert.ok(lineCount >= 7)
  click(ctx, 'next')
  click(ctx, 'prev')
  assert.equal(activeRun(ctx.s.story).line, 0)
  speak(ctx, 'intro')
  solveCase(ctx, selected === 1)
  speak(ctx, 'finding')
  click(ctx, 'decide')
  assert.equal(activeRun(ctx.s.story).phase, 'vote')
  click(ctx, 'option', (selected + 1) % 3)
  const view = click(ctx, 'option', selected)
  assert.ok(view.includes(v.advisors[ctx.s.hero]))
  reload(ctx)
  click(ctx, 'decide')
  assert.equal(activeRun(ctx.s.story).phase, 'result')
  speak(ctx, 'result')
  assert.equal(activeRun(ctx.s.story).phase, 'report')
  const before = JSON.stringify(ctx.s)
  click(ctx, 'next')
  click(ctx, 'decide')
  assert.equal(JSON.stringify(ctx.s), before)
  reload(ctx)
}

function snapshot(ctx) {
  const { city, log, bonds, memories, evidence, story: st } = ctx.s
  return structuredClone({
    city,
    log,
    bonds,
    memories,
    evidence,
    history: st.history,
    side: st.side,
    run: st.run,
  })
}

test('四幕十二场场名、八位旁笺、角色情绪、前因引用、道具和分支数据完整', () => {
  assert.equal(script.length, 12)
  assert.equal(cases.length, 12)
  assert.equal(letters.length, 8)
  assert.deepEqual(
    names,
    cast.map((c) => c.name)
  )
  const files = new Set()
  script.forEach((s, i) => {
    assert.equal(s.advisors.length, 8)
    assert.equal(s.choices.length, 3)
    assert.ok(s.file.text && s.file.title && s.file.source)
    assert.ok(!files.has(s.file.title))
    files.add(s.file.title)
    assert.equal(scenes[i].act, Math.floor(i / 3))
    if (i % 3 === 0) assert.ok(s.lead?.length >= 3)
    for (const echo of s.echo || []) {
      assert.ok(echo.from < i)
      assert.equal(echo.city.length, 3)
      assert.equal(echo.texts.length, 3)
    }
    for (const ch of s.choices) {
      assert.ok(Object.keys(ch.city).length)
      assert.ok(Object.keys(ch.bonds).length >= 2)
      assert.ok(ch.reply.length && ch.record.length)
    }
  })
  assert.match(script[4].file.text, /灰数/)
  assert.match(script[5].file.text, /无法/)
  assert.match(script[10].file.text, /三十人/)
  assert.match(script[11].file.text, /轮值/)
  assert.ok(new Set(cases.map((p) => p.type)).size >= 7)
})

test('三条完整路线覆盖 36 个议决、跨场回响、章节存档、解锁、后记与防重复结算', () => {
  const endings = new Set()
  const firstCities = []
  for (let i = 0; i < 3; i++) {
    const ctx = make('chapters', [0, 4, 7][i])
    click(ctx, 'tab', 3)
    click(ctx, 'open', 11)
    assert.equal(ctx.route, 'chapters')
    story.start(ctx)
    verify(ctx)
    for (let j = 0; j < 12; j++) {
      if (j >= 1) click(ctx, 'continue')
      scene(ctx, j, i)
      assert.equal(ctx.s.story.history[j], i)
      assert.equal(ctx.s.evidence.length, j + 1)
      assert.ok(ctx.s.evidence.at(-1).text.includes(script[j].choices[i].record))
      if (j === 0) firstCities.push({ ...ctx.s.city })
    }
    assert.equal(ctx.s.story.finished, true)
    const terminal = click(ctx, 'continue')
    const end = epilogue(ctx.s.story)
    endings.add(end.title)
    assert.ok(terminal.includes(end.title))
    assert.ok(ctx.s.memories.every((m) => m.length))
    assert.equal(story.tasks(ctx.s).filter((t) => t.done).length, 4)
    const city = { ...ctx.s.story.endCity }
    ctx.change({ power: 20, trust: -15 })
    assert.deepEqual(ctx.s.story.endCity, city)
    reload(ctx)
  }
  assert.equal(endings.size, 3)
  assert.notDeepEqual(firstCities[0], firstCities[1])
})

test('重读可以改选，不修改原存档的剧情位置、证据、关系、日志或城市', () => {
  const ctx = make()
  scene(ctx, 0, 0)
  click(ctx, 'continue')
  click(ctx, 'next')
  const prior = snapshot(ctx)
  ctx.route = 'chapters'
  click(ctx, 'open', 0)
  scene(ctx, 0, 2)
  assert.deepEqual(snapshot(ctx), prior)
  click(ctx, 'return-live')
  assert.deepEqual(snapshot(ctx), prior)
  assert.equal(ctx.s.story.review, null)
  assert.equal(ctx.s.story.run.line, 1)
  reload(ctx)
})

test('操作有阶段校验，错误证据与顺序可更正，重做不会奖励，第二环禁止早关', () => {
  const ctx = make()
  click(ctx, 'decide')
  click(ctx, 'mark', 1)
  click(ctx, 'solve')
  assert.equal(ctx.s.story.run.phase, 'intro')
  for (let i = 0; i < 12; i++) {
    if (i > 0) click(ctx, 'continue')
    speak(ctx, 'intro')
    const p = cases[i],
      r = ctx.s.story.run
    const before = ctx.s.evidence.length
    if (p.type === 'budget') {
      click(ctx, 'sub', 0)
      for (let j = 0; j <= p.total; j++) click(ctx, 'add', 1)
      click(ctx, 'solve')
    } else if (p.type === 'relay') click(ctx, 'mark', 3)
    else if (p.type === 'talk') click(ctx, 'mark', 0)
    else if (p.type === 'bridge') {
      click(ctx, 'mark', 5)
      assert.deepEqual(r.answer, [])
      for (const n of [0, 1, 2, 2]) click(ctx, 'mark', n)
      click(ctx, 'mark', 3)
      assert.deepEqual(r.answer, [0, 1, 2, 2])
    } else {
      const wrong = p.type === 'trace' ? [0, 1] : [...p.answer].reverse()
      for (const n of wrong) click(ctx, 'mark', n)
      click(ctx, 'solve')
    }
    assert.equal(r.phase, 'case')
    assert.ok(r.misses > 0)
    assert.equal(ctx.s.evidence.length, before)
    click(ctx, 'undo')
    click(ctx, 'restart')
    solveCase(ctx)
    speak(ctx, 'finding')
    click(ctx, 'option', 1)
    click(ctx, 'decide')
    speak(ctx, 'result')
  }
})

function visit(ctx, i, episode, option) {
  let guard = 12
  const current = () => ctx.s.story.preview || ctx.s.story.visits[i]
  click(ctx, 'visit', episode)
  assert.equal(ctx.s.story.mode, 'visit')
  while (current().phase === 'intro' && --guard) click(ctx, 'side-next')
  assert.ok(guard > 0)
  assert.equal(current().phase, 'vote')
  click(ctx, 'side-option', option)
  reload(ctx)
  click(ctx, 'side-decide')
  assert.equal(current().phase, 'result')
  click(ctx, 'side-next')
  const record = JSON.stringify(ctx.s)
  click(ctx, 'side-next')
  assert.equal(JSON.stringify(ctx.s), record)
  assert.equal(current().phase, 'report')
  reload(ctx)
  click(ctx, 'pause-side')
}

test('八条个人约定全部 64 条取舍路径，含 16 页结局、跨人暂停、重读与防重复', () => {
  const titles = new Set()
  for (let mask = 0; mask < 8; mask++) {
    const ctx = make('daily', mask)
    verify(ctx)
    click(ctx, 'visit', 2)
    assert.equal(ctx.s.story.mode, 'people')
    for (let i = 0; i < 8; i++) {
      click(ctx, 'pick-person', i)
      click(ctx, 'visit', 0)
      click(ctx, 'side-next')
      click(ctx, 'pause-side')
      click(ctx, 'pick-person', (i + 1) % 8)
      click(ctx, 'pick-person', i)
      assert.equal(ctx.s.story.visits[i].line, 1)
      for (let episode = 0; episode < 3; episode++) visit(ctx, i, episode, (mask >> episode) & 1)
      assert.equal(ctx.s.evidence.length, i + 1)
      titles.add(ctx.s.evidence.at(-1).title)
      const old = snapshot(ctx)
      visit(ctx, i, 2, 1 - ((mask >> 2) & 1))
      assert.deepEqual(snapshot(ctx), old)
    }
    assert.equal(ctx.s.story.side.flat().length, 24)
    assert.ok(story.tasks(ctx.s).at(-2).done)
  }
  assert.equal(titles.size, 16)
})

test('排班题每次都有唯一解，错误后可撤回和恢复，不会重复计分', () => {
  for (let day = 0; day < 2000; day++) {
    const p = dayPlan(day)
    const solutions = p.universe.filter((row) => p.clues.every((c) => c.test(row)))
    assert.deepEqual(solutions, [p.order])
    assert.ok(p.clues.length >= 2 && p.clues.length <= 6)
  }
  const ctx = make('daily')
  click(ctx, 'rota')
  for (let day = 0; day < 32; day++) {
    const p = dayPlan(day)
    for (const n of p.candidates) click(ctx, 'place', n)
    click(ctx, 'send-team')
    assert.equal(ctx.s.story.rota.done, false)
    click(ctx, 'place', p.candidates[0])
    assert.equal(ctx.s.story.rota.team.length, 3)
    click(ctx, 'reset-team')
    for (const n of p.order) click(ctx, 'place', n)
    reload(ctx)
    click(ctx, 'send-team')
    assert.equal(ctx.s.story.rota.done, true)
    const before = snapshot(ctx)
    click(ctx, 'send-team')
    assert.deepEqual(snapshot(ctx), before)
    reload(ctx)
    click(ctx, 'new-day')
  }
  assert.equal(ctx.s.log.length, 32)
})

test('市民席八种职业的反馈按进度解锁，并与市民模型及来信关联', () => {
  const ctx = make('chapters')
  const actors = new Set()
  for (const v of script) {
    for (const line of [...(v.lead || []), ...v.intro, ...v.finding, ...v.outro]) {
      const who = identify(line.who)
      if (who && who.actor !== null) actors.add(who.actor)
    }
  }
  const attached = witnesses.map((w) => w.actor).filter(Number.isInteger)
  assert.ok(attached.length >= 6 && new Set(attached).size === attached.length)
  assert.deepEqual(
    [...actors].sort((a, b) => a - b),
    attached
  )
  const initial = snapshot(ctx)
  for (const [i, person] of witnesses.entries()) {
    const page = click(ctx, 'citizen', i)
    assert.ok(page.includes(person.concern))
    assert.equal(ctx.config.hero, person.actor)
    assert.equal(publicReplies(person, []).length, 0)
    const first = publicReplies(person, Array(12).fill(0))
    const last = publicReplies(person, Array(12).fill(2))
    assert.equal(first.length, 2)
    assert.notDeepEqual(first, last)
    assert.ok(!page.includes(first[0].text))
    if (person.mail != null) {
      assert.match(page, /st-seek-mail/)
      story.act(ctx, 'st-seek-mail', String(i))
      assert.equal(ctx.route, 'walk')
      assert.equal(ctx.s.activities.place, person.scene)
      ctx.route = 'chapters'
    }
  }
  assert.match(click(ctx, 'close-public'), /四幕十二场/)
  assert.deepEqual(snapshot(ctx), initial)
})

test('分账刻度按可用额度限制，非法参数无效，读档能继续调整', () => {
  const ctx = make()
  for (let i = 0; i < 2; i++) {
    scene(ctx, i, 2)
    click(ctx, 'continue')
  }
  speak(ctx, 'intro')
  const key = () => ctx.s.story.run.answer
  click(ctx, 'allocate', '0:10')
  click(ctx, 'allocate', '1:4')
  assert.deepEqual(key(), [10, 2, 0])
  for (const value of ['3:4', '3:5', '2:-1', '0:19', '-1:4', '000:2', '2:1x', '0:1:2']) {
    click(ctx, 'allocate', value)
    assert.deepEqual(key(), [10, 2, 0])
  }
  reload(ctx)
  for (const [i, n] of cases[2].answer.entries()) click(ctx, 'allocate', i + ':' + n)
  click(ctx, 'solve')
  assert.equal(ctx.s.story.run.phase, 'finding')
  assert.equal(ctx.config.served, true)
})

test('同行提醒、铁锁和重读的场次时间相互独立', () => {
  const ctx = make('story', 4)
  speak(ctx, 'intro')
  assert.doesNotMatch(verify(ctx), /st-assist/)
  ctx.s.bonds[4] = 10
  assert.match(verify(ctx), /与蔚湛思商量/)
  ctx.s.bonds[4] = 0
  ctx.route = 'daily'
  for (let i = 0; i < 3; i++) visit(ctx, 4, i, 0)
  ctx.s.bonds[4] = -10
  ctx.route = 'story'
  assert.match(verify(ctx), /与蔚湛思商量/)
  solveCase(ctx)
  speak(ctx, 'finding')
  click(ctx, 'option', 1)
  click(ctx, 'decide')
  speak(ctx, 'result')
  for (let i = 1; i < 4; i++) {
    click(ctx, 'continue')
    scene(ctx, i, 1)
  }
  click(ctx, 'continue')
  speak(ctx, 'intro')
  assert.equal(ctx.config.unlocked, false)
  click(ctx, 'mark', 1)
  assert.equal(ctx.config.unlocked, false)
  click(ctx, 'mark', 2)
  assert.equal(ctx.config.unlocked, true)
  reload(ctx)
  click(ctx, 'mark', 0)
  click(ctx, 'solve')
  speak(ctx, 'finding')
  click(ctx, 'option', 1)
  click(ctx, 'decide')
  speak(ctx, 'result')
  ctx.route = 'daily'
  click(ctx, 'pick-person', 1)
  assert.equal(ctx.config.unlocked, true)
  ctx.route = 'chapters'
  click(ctx, 'open', 0)
  assert.equal(ctx.config.unlocked, false)
  click(ctx, 'close-review')
  assert.equal(ctx.config.unlocked, true)
})

test('城况预览会合计前事回响，并以实际结算上限为准', () => {
  const ctx = make()
  scene(ctx, 0, 0)
  click(ctx, 'continue')
  speak(ctx, 'intro')
  solveCase(ctx)
  speak(ctx, 'finding')
  ctx.s.city = { trust: 99, order: 100, credit: 0, power: 15 }
  const html = click(ctx, 'option', 0)
  assert.match(html, /预计 · 含回响/)
  const values = [
    ...html
      .split('class="st-forecast"')
      .at(-1)
      .matchAll(/<b>(\d+)<\/b>/g),
  ].map((m) => Number(m[1]))
  click(ctx, 'decide')
  speak(ctx, 'result')
  assert.deepEqual(
    values,
    ['trust', 'power', 'order', 'credit'].map((k) => ctx.s.city[k])
  )
  reload(ctx)
})

test('拒绝未知键、越章、伪造进度、空位、非法选项、不合法排班及脚本注入', () => {
  for (const mutate of [
    (s) => {
      s.extra = '<script>'
    },
    (s) => {
      s.run.phase = 'report'
    },
    (s) => {
      s.run.phase = 'constructor'
    },
    (s) => {
      s.history = [99]
    },
    (s) => {
      s.history = [0]
    },
    (s) => {
      s.run.line = 999
    },
    (s) => {
      s.run.id = -1
    },
    (s) => {
      s.run.answer = [0, 0]
    },
    (s) => {
      s.run.answer = [0, 3]
    },
    (s) => {
      s.run.option = 2
    },
    (s) => {
      s.review = { ...s.run }
    },
    (s) => {
      s.preview = { hero: 0 }
    },
    (s) => {
      s.mode = 'visit'
    },
    (s) => {
      s.side[1] = [0, 2, 9]
    },
    (s) => {
      s.visits[2] = { phase: 'vote', hero: '<svg onload=alert(1)>' }
    },
    (s) => {
      s.focus = 8
    },
    (s) => {
      s.finished = true
    },
    (s) => {
      s.endOpen = true
    },
    (s) => {
      s.rota.done = true
    },
    (s) => {
      s.rota.team = [-1]
    },
    (s) => {
      s.rota.day = Number.MAX_SAFE_INTEGER
    },
  ]) {
    const st = story.init()
    mutate(st)
    assert.equal(story.valid(st), false, String(mutate))
  }
  for (const state of [null, {}, [], 0, '']) assert.equal(story.valid(state), false)
})
