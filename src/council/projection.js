import { makePrompt, PHASES } from './steps.js'
import { within } from './library.js'

export const canTalk = (phase) =>
  ['show', 'ask', 'answer', 'challenge', 'plan', 'ballot', 'commit'].includes(phase)
export function accepting(game, seat) {
  if (!canTalk(game.phase)) return false
  return !['plan', 'commit'].includes(game.phase) || game.waiting.includes(seat)
}

// 这是裁判的唯一出站接口。界面和电脑只接收按本席权限新建的投影。
export function view(g, seat = -1, forBot = false) {
  const me = within(seat, 0, g.cfg.n - 1) ? seat : -1
  const p = g.players[me],
    done = g.phase === 'done',
    both = g.cfg.n === 2
  const info = {
    cfg: g.cfg,
    round: g.round,
    me,
    phase: g.phase,
    title: PHASES[g.phase],
    tick: g.tick,
    remaining: g.deck.length,
    effect: g.effect,
    empty: g.empty,
    waiting: g.waiting,
    reason: g.reason,
    winners: g.winners,
    voice: g.voice,
    lines: g.lines,
    history: g.history,
    current: g.hands.length ? { hands: g.hands, lines: g.lines } : null,
    seats: g.players.map((a, i) => ({
      name: a.name,
      hero: a.hero,
      robot: a.robot,
      score: both || done || me === i ? a.score : a.shownScore,
      side: both || done || me === i ? a.side : null,
      job: done || me === i ? a.job : null,
      investment: a.investment,
      open: a.public,
    })),
  }
  if (g.proof) info.proof = { ...g.proof }
  if (g.phase === 'ballot') info.motion = { plan: g.motion.plan, role: g.motion.role }
  if (g.phase === 'answer' || g.phase === 'challenge') info.issue = { ...g.issue }
  if (g.phase === 'drop') info.top = g.top
  if (g.phase === 'invest') info.income = { ...g.income[0] }
  if (p) {
    info.prompt = makePrompt(g, me)
    info.mine = {
      hand: p.hand,
      known: p.known,
      seen: p.seen,
      side: p.side,
      job: p.job,
      done: p.done,
      changed: p.changed,
      power: p.nextPlan > 0 && p.nextPlan <= g.round && g.round < g.cfg.rounds,
      mail: p.mail,
      spy: p.spy,
      allies: p.allies,
      canOffer: accepting(g, me) && !p.sent,
      partners: p.partners,
      requests: accepting(g, me) ? p.requests.filter((q) => accepting(g, q.from)) : [],
      pledged: p.pledged,
      rapport: p.rapport,
      claims: p.claims,
      citations: me === 0 && !p.cited && accepting(g, me) ? g.evidence : [],
      alternatives: done || g.phase === 'review' ? p.alternatives : [],
    }
  }
  return forBot ? info : structuredClone(info)
}

// 保存与分享的复盘只含亮牌和议程纪要。私聊、证据原文、盟约和未出的手牌不进入复盘。
export function publicRecord(g, label) {
  if (g.phase !== 'done') return null
  const frames = g.history.concat([
    { round: g.round, hands: g.hands, lines: g.lines, scores: g.players.map((p) => p.score) },
  ])
  return structuredClone({
    label,
    names: g.players.map((p) => p.name),
    heroes: g.players.map((p) => p.hero),
    winners: g.winners,
    frames,
    reason: g.reason,
  })
}
