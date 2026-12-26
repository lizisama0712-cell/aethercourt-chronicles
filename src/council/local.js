import { TITLES, preset, pickRoster, validConfig, within, record, compact } from './library.js'
import { begin, play, pump } from './engine.js'
import { publicRecord } from './projection.js'

const modes = ['classic', 'custom', 'endless']
const cache = new WeakMap()
const MAX_MOVES = 1100
const text = (s, n = 256) => typeof s === 'string' && s.length <= n
const array = (arr, n, fn) => Array.isArray(arr) && arr.length === n && arr.every(fn)
const bounded = (arr, n, fn) => Array.isArray(arr) && arr.length <= n && arr.every(fn)
const exactly = (s, keys) =>
  record(s) && Object.keys(s).length === keys.length && keys.every((k) => Object.hasOwn(s, k))
const cardId = (k) => within(k, 0, 107)
const smallCards = (cards) => bounded(cards, 2, cardId)
const validRow = (row) =>
  exactly(row, ['cards', 'virtual', 'wager']) &&
  smallCards(row.cards) &&
  text(row.virtual, 48) &&
  smallCards(row.wager)
const seedOf = () => globalThis.crypto.getRandomValues(new Uint32Array(1))[0]

export const freshRun = () => ({ hp: 3, step: 1, points: 0, boon: -1, choose: false })
export function grantBoon(state, index) {
  const run = state.run
  if (!run.choose || !run.hp || !within(index, 0, 3) || state.active.endless) return false
  if (index === 1) {
    if (run.hp === 3 || run.points < 3) return false
    run.hp++
    run.points -= 3
  }
  run.boon = index
  run.choose = false
  return true
}
export function init() {
  return {
    version: 1,
    total: 0,
    best: 0,
    run: freshRun(),
    active: { classic: null, custom: null, endless: null },
    archives: [],
    config: preset('debate'),
  }
}

export function validRecord(a) {
  if (
    !exactly(a, ['label', 'heroes', 'names', 'reason', 'winners', 'frames']) ||
    !text(a.label, 64) ||
    !text(a.reason, 350) ||
    !Array.isArray(a.heroes)
  )
    return false
  const n = a.heroes.length
  return (
    [2, 4, 6, 8, 10, 12].includes(n) &&
    a.heroes.every((h) => within(h, 0, 7)) &&
    array(a.names, n, (s) => text(s, 36)) &&
    bounded(a.winners, n, (i) => within(i, 0, n - 1)) &&
    a.winners.length > 0 &&
    new Set(a.winners).size === a.winners.length &&
    bounded(
      a.frames,
      16,
      (f, i) =>
        exactly(f, ['round', 'scores', 'hands', 'lines']) &&
        f.round === i + 1 &&
        array(f.scores, n, (t) => t === null || within(t, 0, 5000)) &&
        bounded(f.lines, 90, (s) => text(s, 800)) &&
        bounded(
          f.hands,
          2,
          (h) =>
            exactly(h, ['red', 'black', 'win', 'joker', 'reverse', 'formula', 'rows']) &&
            array(h.rows, n, validRow) &&
            within(h.red, -32, 32) &&
            within(h.black, -32, 32) &&
            within(h.win, -1, 1) &&
            text(h.formula, 200) &&
            typeof h.joker === 'boolean' &&
            typeof h.reverse === 'boolean'
        )
    ) &&
    a.frames.length > 0
  )
}

function validAction(input) {
  if (!record(input) || !text(input.key, 24)) return false
  if (input.key === 'offer')
    return (
      exactly(input, ['key', 'to', 'kind']) && within(input.to, 1, 11) && within(input.kind, 0, 2)
    )
  if (input.key === 'answerOffer')
    return (
      exactly(input, ['key', 'from', 'accept']) &&
      within(input.from, 1, 11) &&
      typeof input.accept === 'boolean'
    )
  if (input.key === 'cite')
    return exactly(input, ['key', 'to', 'id']) && within(input.to, 1, 11) && within(input.id, 0, 5)
  return exactly(input, ['key', 'cards']) && bounded(input.cards, 4, cardId)
}

function rebuild(session) {
  const { cfg, hero, rival, seed, local, moves } = session
  const g = pump(begin({ cfg, roster: pickRoster(cfg.n, hero, rival), seed, local }))
  for (const action of moves) {
    if (!play(g, 0, action)) throw new Error('存档中的议会行动不符合当时的规则')
    pump(g)
  }
  cache.set(session, g)
  return g
}

export function gameOf(session) {
  return session ? cache.get(session) || rebuild(session) : null
}

function validSession(s) {
  if (s === null) return true
  if (
    !exactly(s, ['cfg', 'hero', 'rival', 'seed', 'local', 'moves']) ||
    !validConfig(s.cfg) ||
    !within(s.hero, 0, 7) ||
    !within(s.rival, 0, 7) ||
    s.hero === s.rival ||
    !within(s.seed, 0, 0xffffffff) ||
    !bounded(s.moves, MAX_MOVES, validAction)
  )
    return false
  const local = s.local
  if (
    !exactly(local, ['bonds', 'memories', 'evidence', 'boon']) ||
    !within(local.boon, -1, 3) ||
    !array(local.bonds, 8, (n) => within(n, -100, 100)) ||
    !array(local.memories, 8, (arr) => bounded(arr, 4, (s) => text(s, 180))) ||
    !bounded(
      local.evidence,
      6,
      (e) =>
        exactly(e, ['title', 'text', 'source']) &&
        text(e.title, 110) &&
        text(e.text, 340) &&
        text(e.source, 90)
    )
  )
    return false
  // 不信任导入文件中的分数与牌序。只持久化初始设置和玩家指令，按顺序复演。
  rebuild(s)
  return true
}

export function valid(s) {
  try {
    if (
      !exactly(s, ['version', 'total', 'best', 'run', 'active', 'archives', 'config']) ||
      s.version !== 1 ||
      !within(s.total, 0, 1e8) ||
      !within(s.best, 0, 1e8) ||
      !validConfig(s.config) ||
      !exactly(s.active, modes) ||
      !bounded(s.archives, 8, validRecord)
    )
      return false
    const r = s.run
    if (
      !exactly(r, ['hp', 'step', 'points', 'boon', 'choose']) ||
      !within(r.hp, 0, 3) ||
      !within(r.step, 1, 1e8) ||
      !within(r.points, 0, 1e10) ||
      !within(r.boon, -1, 3) ||
      typeof r.choose !== 'boolean'
    )
      return false
    if (!modes.every((k) => validSession(s.active[k]))) return false
    if (s.active.endless && gameOf(s.active.endless).phase !== 'done' && (!r.hp || r.choose))
      return false
    return true
  } catch {
    return false
  }
}

export function openSession(ctx, cfg, rival, seed = seedOf()) {
  const { s, route } = ctx
  if (!modes.includes(route) || !validConfig(cfg) || s.hero === rival) return
  if (route === 'endless' && (s.council.run.choose || !s.council.run.hp)) return
  const session = {
    cfg: structuredClone(cfg),
    hero: s.hero,
    rival,
    seed,
    local: {
      bonds: s.bonds.map(Math.round),
      memories: s.memories.map((lines) => lines.slice(0, 4).map((x) => compact(x, 84))),
      evidence: s.evidence
        .slice(-6)
        .reverse()
        .map((e) => ({
          title: compact(e.title, 48),
          text: compact(e.text, 160),
          source: compact(e.source, 40),
        })),
      boon: route === 'endless' ? s.council.run.boon : -1,
    },
    moves: [],
  }
  const game = rebuild(session)
  s.council.active[route] = session
  if (route === 'custom') s.council.config = structuredClone(cfg)
  return game
}

export function collect(s, item) {
  if (!validRecord(item)) throw new Error('复盘资料不完整')
  s.archives.unshift(item)
  s.archives.length = Math.min(s.archives.length, 8)
}

export function applyResult(ctx, g) {
  const state = ctx.s.council
  state.total++
  const label =
    ctx.route === 'endless' ? '无尽议会 · 第 ' + state.run.step + ' 桌' : TITLES[ctx.route]
  collect(state, publicRecord(g, label))
  const mine = g.players[0],
    won = g.winners.includes(0),
    tied = g.winners.length === g.cfg.n
  const result = tied ? '共同胜出' : won ? '胜出' : '未获胜'
  const finished = mine.done ? '，完成个人委托' : ''
  const names = g.winners.map((i) => g.players[i].name).join('、')
  ctx.note(
    label + ' · ' + result,
    '你取得 ' + mine.score + ' 议点' + finished + '。胜席为' + names + '。',
    '议事'
  )
  if (ctx.route === 'endless') {
    const run = state.run
    if (!won) run.hp--
    run.points += (won ? (tied ? 2 : 5) : 0) + Number(mine.done)
    state.best = Math.max(state.best, run.step)
    run.step++
    run.choose = run.hp > 0
    run.boon = -1
  }
  // 同一人物占两个席位时，只记录一次；履约和答疑影响关系，输赢不直接扣好感。
  const seen = new Set([mine.hero])
  for (let i = 1; i < g.players.length; i++) {
    const actor = g.players[i]
    if (seen.has(actor.hero)) continue
    seen.add(actor.hero)
    const base = ctx.s.council.active[ctx.route].local
    const prior =
      base.bonds[actor.hero] +
      (base.memories[actor.hero].length ? 3 : 0) +
      (base.boon === 3 ? 25 : 0)
    const delta = Math.max(-5, Math.min(6, actor.rapport[0] - Math.min(100, prior)))
    if (!delta && !actor.recollections[0] && i > 1) continue
    const memo = actor.recollections[0] || '和' + mine.name + '同桌，议程共 ' + g.round + ' 轮。'
    ctx.remember(actor.hero, memo, delta)
  }
  ctx.sound(won ? 'yes' : 'no')
}

export function localAction(ctx, input) {
  const session = ctx.s.council.active[ctx.route]
  if (!session || !validAction(input) || session.moves.length >= MAX_MOVES) return false
  const g = gameOf(session)
  if (!play(g, 0, input)) return false
  session.moves.push(structuredClone(input))
  pump(g)
  if (g.phase === 'done') applyResult(ctx, g)
  return true
}

export function exhibition(seed = seedOf()) {
  const cfg = preset('circles')
  const roster = pickRoster(cfg.n, 2, 5).map((p) => ({ ...p, robot: true }))
  const g = pump(begin({ cfg, roster, seed }))
  return publicRecord(g, '公开观摩 · 风华合韵')
}

export function abandon(s, route) {
  const state = s.council
  if (route === 'endless' && state.active[route] && gameOf(state.active[route]).phase !== 'done') {
    state.run.hp = Math.max(0, state.run.hp - 1)
    state.run.boon = -1
  }
  state.active[route] = null
}
