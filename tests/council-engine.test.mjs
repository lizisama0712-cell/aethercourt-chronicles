import test from 'node:test'
import assert from 'node:assert/strict'
import {
  BASE,
  EXTRAS,
  NAMES,
  challenge,
  preset,
  pickRoster,
  validConfig,
} from '../src/council/library.js'
import { judge, point, color, resolveCard, fullName } from '../src/council/cards.js'
import { begin, moveBot, play, pump, verdict } from '../src/council/engine.js'
import { view, publicRecord } from '../src/council/projection.js'
import { decide, adviser } from '../src/council/strategy.js'
import { PROFILES, willingness } from '../src/council/profiles.js'
import { opposingSamples, proved } from '../src/council/forecast.js'
import {
  init,
  valid,
  validRecord,
  gameOf,
  localAction,
  openSession,
  exhibition,
  collect,
  grantBoon,
  abandon,
} from '../src/council/local.js'

const seatList = (n, h = 0, o = 1) => pickRoster(n, h, o).map((p) => ({ ...p, robot: false }))
const action = (key, cards = []) => ({ key, cards })
const issue = (g, i, key, cards = []) =>
  assert.equal(play(g, i, action(key, cards)), true, '行动 ' + g.phase + ' ' + key)
function allocate(g, first, second) {
  g.players[0].hand = first
  g.players[1].hand = second
  g.deck = Array.from({ length: 54 }, (_, i) => i).filter(
    (x) => !first.includes(x) && !second.includes(x)
  )
}
function ctxOf(hero = 0) {
  return {
    s: {
      hero,
      council: init(),
      bonds: Array(8).fill(0),
      memories: Array.from({ length: 8 }, () => []),
      evidence: [],
    },
    route: 'custom',
    note() {},
    remember() {},
    sound() {},
  }
}

test('54 张牌、奇偶王、单色、平局、均点取整与方针组合', () => {
  const cfg = preset()
  const evaluate = (list, effect = {}) =>
    judge(
      list.map((id) => resolveCard(id, cfg, 1, effect)),
      cfg,
      effect
    )
  assert.equal(new Set(Array.from({ length: 54 }, (_, i) => fullName(i))).size, 54)
  for (let i = 0; i < 54; i++) {
    assert.equal(point(i), i < 52 ? (i % 13) + 1 : 0)
    assert.equal(color(i), i < 26 || i === 52 ? 0 : 1)
    assert.equal(fullName(i), fullName(i + 54))
  }
  assert.equal(evaluate([]).win, -1)
  assert.equal(evaluate([52]).win, 1)
  assert.equal(evaluate([53]).win, 0)
  assert.equal(evaluate([52], { reverse: true }).win, 0)
  assert.equal(evaluate([9, 27, 38]).black, 8)
  assert.equal(evaluate([9, 27, 38, 53]).win, 1)
  assert.equal(evaluate([9, 27, 38, 53, 52]).win, -1)
  assert.equal(evaluate([12, 27, 38, 53, 52]).win, 0)
  assert.equal(evaluate([9, 35]).win, -1)
  assert.equal(evaluate([5, 6, 32]).win, -1)
  assert.equal(evaluate([5, 6, 32], { floor: true }).win, 1)
  assert.equal(evaluate([0, 38], { low: true }).win, 0)
  assert.equal(resolveCard(11, { ...cfg, base: 'court' }, 1, {}).joker, true)
  assert.equal(resolveCard(11, { ...cfg, base: 'binary' }, 1, {}).point, 0)
  assert.equal(resolveCard(12, { ...cfg, base: 'tide' }, 2, {}).color, 1)
  assert.equal(resolveCard(12, { ...cfg, base: 'tide' }, 2, {}).point, 2)
  assert.equal(resolveCard(12, { ...cfg, extras: ['invert'] }, 1, {}).point, -13)
  assert.equal(resolveCard(8, { ...cfg, extras: ['color'] }, 2, {}).color, 1)
  assert.equal(evaluate([9, 4, 34]).red, 8)
  for (let a = 0; a < 54; a++)
    for (let b = 0; b < 54; b++) {
      const x = evaluate([a, b]),
        y = evaluate([b, a])
      assert.equal(x.win, y.win)
      assert.equal(x.red, y.red)
      assert.equal(x.black, y.black)
    }
})

test('双人密选不提前耗牌，错误、重交、跨轮与旁观输入不改变裁判', () => {
  const g = begin({ cfg: preset(), roster: seatList(2), seed: 722 })
  allocate(g, [7, 9, 31, 52], [40, 49, 51, 53])
  const oldTick = g.tick
  for (const [i, input] of [
    [-1, action('play', [7])],
    [2, action('play', [7])],
    [0, action('play', [7, 7])],
    [0, action('play', [40])],
    [0, action('bet', [7])],
    [0, { key: 'play', cards: ['7'] }],
    [1, { key: 'offer', to: 1, kind: 0 }],
  ]) {
    const before = structuredClone(g)
    assert(!play(g, i, input))
    assert.deepEqual(g, before)
  }
  issue(g, 0, 'play', [9])
  assert.equal(g.players[0].hand.length, 4)
  assert(!play(g, 0, action('play', [7])))
  const alt = structuredClone(g)
  alt.choices[0] = { key: 'play', cards: [31, 52] }
  alt.players[0].hand = [1, 2, 3, 4]
  assert.deepEqual(view(g, 1), view(alt, 1))
  assert.deepEqual(view(g, -1), view(alt, -1))
  assert.deepEqual(
    decide(view(g, 1), () => 0.61),
    decide(view(alt, 1), () => 0.61)
  )
  const readonly = view(g, 1)
  readonly.mine.hand.splice(0)
  assert.equal(g.players[1].hand.length, 4)
  issue(g, 1, 'play', [40])
  assert.equal(g.phase, 'review')
  assert(!play(g, 0, action('next'), oldTick))
  assert.deepEqual(
    g.players.map((p) => p.score),
    [1, 0]
  )
  issue(g, 1, 'next')
  issue(g, 0, 'next')
  assert.deepEqual(
    g.players.map((p) => p.side),
    [1, 0]
  )
})

test('互问按手牌核验，失实回答不能自行成为证据', () => {
  for (const claim of ['yes', 'no']) {
    const g = begin({ cfg: preset('debate'), roster: seatList(2), seed: 42 })
    allocate(g, [0, 1, 2, 3], [53, 40, 22, 31])
    issue(g, 0, 'joker')
    issue(g, 1, claim)
    assert.deepEqual(
      view(g, -1).seats.map((x) => x.open),
      [[], []]
    )
    issue(g, 0, 'check')
    assert.deepEqual(
      g.players.map((p) => p.score),
      claim === 'yes' ? [0, 1] : [1, 0]
    )
    assert.equal(g.phase, 'commit')
    assert.deepEqual(view(g, 0).seats[1].open, [53, 40, 22, 31])
  }
})

test('连辩两次独立计分，牌注只加首手，手牌与弃牌守恒', () => {
  const cfg = { ...preset(), extras: ['again', 'bet'] }
  const g = begin({ cfg, roster: seatList(2), seed: 27 })
  allocate(g, [10, 0, 7, 15], [26, 38, 17, 16])
  issue(g, 0, 'play', [10])
  issue(g, 1, 'play', [26])
  issue(g, 0, 'again')
  issue(g, 0, 'play', [0])
  issue(g, 1, 'play', [38])
  issue(g, 1, 'bet', [17])
  issue(g, 0, 'bet', [7])
  assert.deepEqual(
    g.players.map((p) => p.score),
    [3, 1]
  )
  assert.equal(g.hands.length, 2)
  assert.equal(g.discard.length, 6)
  assert.equal(g.players[0].encores, 2)
})

test('合韵锁定身份、公开倒戈规则、投票门槛与胜席共享', () => {
  const cfg = { ...preset('circles'), n: 4 }
  const g = begin({ cfg, roster: seatList(4), seed: 4 })
  const was = g.players[0].side
  assert.equal(view(g, 0).seats[3].side, null)
  assert.equal(view(g, -1).seats[1].job, null)
  assert(!('mine' in view(g, -1)))
  issue(g, 0, 'defect')
  issue(g, 1, 'plan3')
  issue(g, 3, 'plan1')
  issue(g, 2, 'keep')
  assert.equal(g.phase, 'ballot')
  assert.equal(g.players[0].side, 1 - was)
  assert(g.players[0].changed)
  assert.equal(g.players[0].nextPlan, 2)
  assert(!Object.hasOwn(view(g, 0).motion, 'owner'))
  const tally = g.motion.role === 0 ? 3 : 2
  for (let i = 0; i < 4; i++) issue(g, i, i < tally ? 'no' : 'yes')
  assert.equal(g.nextPolicy, g.motion.plan)
  for (let i = 0; i < 4; i++) issue(g, i, 'pass')
  assert.equal(g.empty, 1)
  assert.deepEqual(
    view(g, -1).seats.map((p) => p.score),
    Array(4).fill(null)
  )
  for (let i = 0; i < 4; i++) issue(g, i, 'next')
  assert(!view(g, 0).prompt.actions.some((a) => a.key === 'defect' || a.key === 'switch'))
  const sample = [
    { side: 0, job: 0, score: 5 },
    { side: 0, job: 0, score: 3 },
    { side: 1, job: 0, score: 1 },
    { side: 1, job: 1, score: 1 },
  ]
  assert.deepEqual(verdict(sample).winners, [0, 1, 2])
  sample[1].score = 5
  assert.deepEqual(verdict(sample).winners, [0, 1, 2, 3])
  sample[1].score = 2
  sample[1].job = 1
  assert.deepEqual(verdict(sample).winners, [0, 1])
})

test('十二席谈判、线索交换、同盟、违约与个人委托独立判定', () => {
  const cfg = { ...preset('circles'), n: 12 }
  const g = begin({ cfg, roster: seatList(12, 1, 5), seed: 8 })
  assert(play(g, 0, { key: 'offer', to: 1, kind: 0 }))
  assert(!play(g, 0, { key: 'offer', to: 2, kind: 1 }))
  assert.deepEqual(view(g, 1).mine.requests, [{ from: 0, kind: 0 }])
  assert.deepEqual(view(g, 3).mine.requests, [])
  assert(play(g, 1, { key: 'answerOffer', from: 0, accept: true }))
  assert.deepEqual(view(g, 1).mine.allies, [0])
  assert(g.players[1].done)
  assert(play(g, 2, { key: 'offer', to: 3, kind: 1 }))
  assert(play(g, 3, { key: 'answerOffer', from: 2, accept: true }))
  assert.equal(view(g, 2).mine.known[0].seat, 3)
  assert(g.players[3].hand.includes(view(g, 2).mine.known[0].card))
  assert.equal(view(g, 4).mine.known.length, 0)
  assert(!('mine' in view(g, -1)))
  issue(g, 0, 'defect')
  for (let i = 1; i < 12; i++) issue(g, i, 'keep')
  assert(g.players[1].rapport[0] < 0)
  assert.deepEqual(g.players[1].allies, [])
  assert.deepEqual(g.players[0].partners, [])
  assert.equal(g.players[11].score, 0)
})

test('八种策略引用既有记忆与证据，旧决策能影响合作意愿', () => {
  const speeches = new Set()
  for (let hero = 0; hero < 8; hero++) {
    const own = (hero + 1) % 8
    const roster = pickRoster(2, own, hero)
    const memories = Array.from({ length: 8 }, (_, i) => ['在第 ' + (i + 1) + ' 桌保留旧页。'])
    const paper = { title: '旧桥附页', source: '工程记录', text: '北側仅有一行小字。' }
    const high = begin({
      cfg: preset(),
      roster,
      seed: 88,
      local: { memories, evidence: [paper], bonds: Array(8).fill(75) },
    })
    const low = begin({ cfg: preset(), roster, seed: 88, local: { bonds: Array(8).fill(-75) } })
    assert.match(high.voice.text, /保留旧页/)
    assert(willingness(view(high, 1), 0, 1) > willingness(view(low, 1), 0, 1))
    assert(!play(high, 0, { key: 'cite', id: 7, to: 1 }))
    assert(play(high, 0, { key: 'cite', id: 0, to: 1 }))
    assert(!play(high, 0, { key: 'cite', id: 0, to: 1 }))
    assert.equal(high.voice.text, PROFILES[hero].verify)
    speeches.add(high.voice.text)
    assert.deepEqual(high.evidence, [paper])
    assert(!JSON.stringify(view(high, -1)).includes(paper.text))
    assert.deepEqual(
      high.players.map((p) => p.score),
      [0, 0]
    )
  }
  assert.equal(speeches.size, 8)
})

test('完局回写当事人的真实核验记忆，再开桌能引用，复盘不收录原件', () => {
  const ctx = ctxOf(0)
  const input = {
    id: 'sample',
    title: '修订单',
    source: '校对处',
    text: '本行只允许在密函中查看。',
  }
  ctx.s.evidence.push(input)
  ctx.remember = (id, text, delta) => {
    ctx.s.memories[id].unshift(text)
    ctx.s.bonds[id] += delta
  }
  const g = openSession(ctx, { ...preset(), rounds: 1 }, 6, 3)
  assert(localAction(ctx, { key: 'cite', id: 0, to: 1 }))
  assert(localAction(ctx, action('play', g.players[0].hand.slice(0, 1))))
  assert(ctx.s.memories[6][0].includes('修订单'))
  assert(ctx.s.bonds[6] > 0)
  const visible = JSON.stringify(ctx.s.council.archives[0])
  assert(!visible.includes('修订单') && !visible.includes(input.text))
  const next = openSession(ctx, preset(), 6, 31)
  assert(next.voice.text.includes('修订单'))
  assert.deepEqual(ctx.s.evidence, [input])
})

test('单机换手试算区分本席与公开记录，玩家只复用真实手牌', () => {
  const g = begin({ cfg: { ...preset(), rounds: 1 }, roster: seatList(2), seed: 19 })
  allocate(g, [9, 40, 2, 51], [38, 25, 18, 34])
  issue(g, 0, 'play', [9, 40])
  issue(g, 1, 'play', [38])
  const first = view(g, 0),
    second = view(g, 1),
    publicView = view(g, -1)
  for (const [v, hand] of [
    [first, [9, 40, 2, 51]],
    [second, [38, 25, 18, 34]],
  ]) {
    const list = v.mine.alternatives
    assert.equal(list.length, 10)
    assert.equal(list.filter((x) => x.actual).length, 1)
    assert.equal(list[0].actual, true)
    assert.equal(list[0].red, 10)
    assert.equal(list[0].black, 8)
    assert(list.every((x) => x.cards.every((id) => hand.includes(id))))
  }
  assert.equal(first.mine.alternatives[0].outcome, 1)
  assert.equal(second.mine.alternatives[0].outcome, -1)
  assert(!('mine' in publicView))
  assert(!JSON.stringify(publicRecord(g, '公开纪要')).includes('alternatives'))
})

test('连辩首手投资在第二手生效，首手投资前第二手不提前揭开', () => {
  const cfg = { ...preset(), rounds: 1, extras: ['again', 'invest'] }
  const g = begin({ cfg, roster: seatList(2), seed: 8 })
  allocate(g, [9, 0, 3, 4], [27, 26, 28, 30])
  g.players[0].investment = 1
  issue(g, 0, 'play', [9])
  issue(g, 1, 'play', [27])
  issue(g, 0, 'again')
  issue(g, 0, 'play', [0])
  issue(g, 1, 'play', [26])
  assert.equal(g.phase, 'invest')
  assert.equal(view(g, -1).current.hands.length, 1)
  issue(g, 0, 'invest')
  assert.equal(g.players[0].investment, 2)
  assert.equal(g.hands[1].red, 2)
  assert.equal(g.hands[1].black, 1)
  issue(g, 0, 'take')
  assert.equal(g.phase, 'done')
  assert.deepEqual(g.winners, [0])
})

test('未核验的口述只影响估计，确定情报可以推翻相矛盾的回答', () => {
  const g = begin({ cfg: preset('debate'), roster: seatList(2), seed: 814 })
  allocate(g, [9, 40, 2, 51], [38, 53, 18, 34])
  issue(g, 0, 'joker')
  issue(g, 1, 'no')
  assert.equal(proved(view(g, 0), 'joker'), null)
  g.players[0].known.push({ seat: 1, card: 53 })
  assert.equal(proved(view(g, 0), 'joker'), true)
  assert.equal(decide(view(g, 0), () => 0.99).key, 'check')
  issue(g, 0, 'trust')
  assert.deepEqual(view(g, 0).mine.claims, [{ seat: 1, key: 'joker', claim: false }])
  assert.equal(view(g, 1).mine.claims.length, 0)
  issue(g, 1, 'skip')
  const original = structuredClone(g)
  const estimate = opposingSamples(view(g, 0), () => 0.15, 2)
  assert.equal(estimate.length, 40)
  assert(estimate.every((cards) => cards.every((c) => !g.players[0].hand.includes(c.id))))
  assert.deepEqual(g, original)
  assert.equal(adviser(view(g, 0)), adviser(view(g, 0)))
  assert.deepEqual(g, original)
})

test('复核令会清空失效情报，暗扣后禁止追加针对该席的约定', () => {
  const cfg = { ...preset(), extras: ['show'] }
  const g = begin({ cfg, roster: seatList(2), seed: 90, local: { boon: 2 } })
  const old = g.players[0].hand.slice()
  issue(g, 0, 'show', old)
  issue(g, 1, 'show', g.players[1].hand.slice(0, 1))
  assert.equal(view(g, 1).mine.known.filter((x) => x.seat === 0).length, 4)
  issue(g, 0, 'redraw')
  assert(g.players[0].hand.every((id) => !old.includes(id)))
  assert.equal(view(g, 1).mine.known.filter((x) => x.seat === 0).length, 0)
  assert.equal(view(g, -1).seats[0].open.length, 0)
  assert(!play(g, 0, action('redraw')))
  issue(g, 0, 'play', [g.players[0].hand[0]])
  assert(!play(g, 1, { key: 'offer', to: 0, kind: 1 }))
  assert(!play(g, 0, { key: 'offer', to: 1, kind: 1 }))
})

test('合韵的 AI 决策与台词不读取对手隐藏阵营和职业', () => {
  const g = begin({ cfg: { ...preset('circles'), level: 2 }, roster: seatList(6), seed: 28 })
  for (let i = 0; i < 6; i++) issue(g, i, 'keep')
  const alt = structuredClone(g)
  for (const player of alt.players.slice(1)) {
    player.side ^= 1
    player.job ^= 1
  }
  alt.players[1].hand.reverse()
  assert.deepEqual(view(g, 0), view(alt, 0))
  assert.deepEqual(
    decide(view(g, 0), () => 0.23),
    decide(view(alt, 0), () => 0.23)
  )
  for (const game of [g, alt]) {
    game.players[1].robot = true
    for (let i = 0; i < 6; i++) issue(game, i, 'pass')
  }
  assert.deepEqual(view(g, -1), view(alt, -1))
})

test('八基础、十一扩展、九方针、六种桌型、所有交互阶段均可结算', () => {
  const reached = new Set()
  let tables = 0
  for (const n of [2, 4, 6, 8, 10, 12])
    for (let seed = 0; seed < (n === 2 ? 192 : 31); seed++) {
      const cfg = {
        ...preset(),
        n,
        rounds: 16,
        level: seed % 3,
        base: Object.keys(BASE)[Math.floor(seed / 2) % 8],
        extras: seed % 2 ? Object.keys(EXTRAS) : ['show', 'bet', 'ask', 'link', 'invest'],
        policy: (seed % 11) - 2,
        variant: seed % 3,
        cardParity: seed % 2,
        roundParity: Math.floor(seed / 2) % 2,
      }
      assert(validConfig(cfg))
      const g = begin({ cfg, roster: pickRoster(n, seed % 8, (seed + 2) % 8), seed })
      let count = 0
      while (g.phase !== 'done') {
        assert(g.waiting.length > 0)
        reached.add(g.phase)
        const held = g.players.flatMap((p) => p.hand)
        const reserved = g.bids.flatMap((t) => t.flatMap((r) => r.cards.concat(r.wager)))
        const physical = g.deck.concat(held, g.discard, reserved)
        assert.equal(new Set(physical).size, n === 2 ? 54 : 108)
        assert.equal(physical.length, n === 2 ? 54 : 108)
        assert(count++ < 1200)
        assert(moveBot(g, g.waiting[0]))
      }
      assert(g.winners.length > 0)
      assert(validRecord(publicRecord(g, '测试')))
      tables++
    }
  assert.equal(tables, 347)
  assert.equal(reached.size, 16)
})

test('无尽补给单次领取，不能免费治愈，放弃一桌扣士气并清掉补给', () => {
  const ctx = ctxOf()
  ctx.route = 'endless'
  const state = ctx.s.council
  assert(!grantBoon(state, 1))
  state.run.choose = true
  state.run.hp = 2
  state.run.points = 2
  assert(!grantBoon(state, 1))
  state.run.points = 4
  assert(grantBoon(state, 1))
  assert.equal(state.run.hp, 3)
  assert.equal(state.run.points, 1)
  assert(!grantBoon(state, 0))
  openSession(ctx, challenge(1), 4, 1)
  abandon(ctx.s, 'endless')
  assert.deepEqual(state.run, { hp: 2, step: 1, points: 1, boon: -1, choose: false })
  const g = openSession(ctx, challenge(1), 2, 125)
  while (g.phase !== 'done')
    assert(
      localAction(
        ctx,
        decide(view(g, 0), () => 0.8)
      )
    )
  assert.equal(state.run.step, 2)
  assert(state.run.choose)
  assert(!grantBoon(state, 0))
  state.active.endless = null
  assert(grantBoon(state, 0))
  const fresh = openSession(ctx, challenge(2), 3, 11)
  const seen = view(fresh, 0).mine.known.filter((x) => x.seat === 1)
  assert.equal(seen.length, 1)
  assert(fresh.players[1].hand.includes(seen[0].card))
  assert(valid(state))
})

test('单机从合法指令恢复每轮局面，拒绝篡改指令、越界配置与破损复盘', () => {
  const ctx = ctxOf(6)
  const game = openSession(ctx, { ...preset('debate'), extras: Object.keys(EXTRAS) }, 0, 1513)
  while (game.phase !== 'done') {
    const v = view(game, 0)
    assert(adviser(v).length)
    assert(
      localAction(
        ctx,
        decide(v, () => 0.56)
      )
    )
    const restored = JSON.parse(JSON.stringify(ctx.s.council))
    assert(valid(restored))
    assert.deepEqual(view(game, 0), view(gameOf(restored.active.custom), 0))
  }
  assert.equal(ctx.s.council.total, 1)
  for (const damage of [
    (s) => (s.active.custom.moves[0].cards = [101]),
    (s) => (s.active.custom.cfg.n = 11),
    (s) => s.active.custom.moves.push({ key: 'next', cards: [] }),
    (s) => (s.archives[0].frames[0].scores = [Infinity]),
    (s) => s.archives[0].heroes.push(9),
    (s) => (s.active.custom.cfg.base = 'constructor'),
  ]) {
    const bad = structuredClone(ctx.s.council)
    damage(bad)
    assert.equal(valid(bad), false)
  }
  const s = init()
  for (let k = 0; k < 12; k++) collect(s, exhibition(k))
  assert.equal(s.archives.length, 8)
  assert(valid(s))
  for (let i = 1; i <= 1000; i++) assert(validConfig(challenge(i)))
})
