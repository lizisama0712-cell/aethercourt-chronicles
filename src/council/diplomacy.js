import { PROMISES, SIDES, within } from './library.js'
import {
  random,
  integer,
  choose,
  name,
  seats,
  letter,
  voice,
  rememberCard,
  addTrust,
} from './common.js'
import { fullName } from './cards.js'
import { PROFILES, scrutiny, openingWords, replyToPlayer } from './profiles.js'
import { view, accepting } from './projection.js'
import { respond } from './strategy.js'

function preferredOffer(g, i) {
  const p = g.players[i]
  if (!p.done && p.hero === 1) return 2
  if (!p.done && [6, 7].includes(p.hero)) return 1
  if (g.cfg.n > 2 && !p.done && [4, 5].includes(p.hero)) return 0
  return g.cfg.n > 2 ? integer(g, 3) : 1 + integer(g, 2)
}

export function introduce(g) {
  const bots = seats(g).filter((i) => g.players[i].robot)
  if (!bots.length) return
  const index = bots[(g.round - 1) % bots.length]
  const p = g.players[index]
  const prev = g.memories[p.hero]
  const words = openingWords(p.hero, prev, g.round)
  voice(g, index, words)
  if (g.cfg.n === 2) {
    if (g.round === 1 || random(g) < 0.55) propose(g, index, 1 - index, preferredOffer(g, index))
    return
  }
  // 每轮至多一份电脑主动发给真人的函件，其余结盟在议员之间完成。
  const humans = seats(g).filter((i) => !g.players[i].robot)
  if (humans.length) propose(g, index, choose(g, humans), preferredOffer(g, index))
  for (const who of bots) {
    if (who === index || bots.length < 2 || random(g) > 0.62) continue
    const candidates = bots.filter((other) => other !== who)
    const fav = candidates.find((other) => g.players[who].rapport[other] > 20)
    propose(g, who, fav ?? choose(g, candidates), preferredOffer(g, who))
  }
}

function propose(g, from, to, kind) {
  if (!within(to, 0, g.cfg.n - 1) || from === to || !within(kind, 0, PROMISES.length - 1))
    return false
  const a = g.players[from],
    b = g.players[to]
  if (a.sent || !accepting(g, from) || !accepting(g, to)) return false
  a.sent = true
  b.requests.push({ from, kind })
  const label = PROMISES[kind][0]
  letter(a, '第 ' + g.round + ' 轮 · 你向' + b.name + '提出「' + label + '」。')
  letter(b, '第 ' + g.round + ' 轮 · ' + a.name + '向你提出「' + label + '」。')
  if (b.robot) {
    const answer = respond(view(g, to, true), from, kind, () => random(g))
    answerOffer(g, to, from, answer)
  }
  return true
}

function answerOffer(g, to, from, accept) {
  if (!accepting(g, to) || !accepting(g, from) || typeof accept !== 'boolean') return false
  const a = g.players[from],
    b = g.players[to]
  const pos = b.requests.findIndex((q) => q.from === from)
  if (pos < 0 || !a) return false
  const { kind } = b.requests.splice(pos, 1)[0]
  const line = '「' + PROMISES[kind][0] + '」' + (accept ? '已应允' : '未达成')
  const reply = b.robot ? PROFILES[b.hero][accept ? 'yes' : 'no'] : ''
  letter(a, b.name + ' · ' + line + '。' + reply)
  letter(b, '你对' + a.name + '的答复 · ' + line + '。')
  if (a.robot !== b.robot && !g.online) {
    const reaction = reply || replyToPlayer(a.hero, accept)
    voice(g, b.robot ? to : from, reaction, accept ? 'agree' : 'object')
    if (a.robot) letter(b, a.name + ' · ' + reaction)
  }
  if (!accept) {
    addTrust(a, to, -1, b.name + '婉拒了我提出的「' + PROMISES[kind][0] + '」。')
    return true
  }
  for (const [p, who, other] of [
    [a, from, to],
    [b, to, from],
  ]) {
    const q = g.players[other]
    addTrust(p, other, 3, '我和' + q.name + '达成了「' + PROMISES[kind][0] + '」约定。')
    if ([4, 5].includes(p.hero) || (kind === 1 && [6, 7].includes(p.hero))) p.done = true
    if (kind === 0) {
      if (!p.allies.includes(other)) p.allies.push(other)
      if (!p.partners.some((entry) => entry.id === other))
        p.partners.push({ id: other, side: q.side })
      p.spy.push('缔约时，' + q.name + '声明自己是' + SIDES[q.side] + '。')
      letter(p, '你和' + q.name + '互认同盟，本轮以协作优先。')
    } else if (kind === 1) {
      if (!q.hand.length) continue
      const id = choose(g, q.hand)
      const record = '交换线索时，' + q.name + '持有 ' + fullName(id) + '。'
      p.spy.push(record)
      rememberCard(p, other, id)
      letter(p, record)
    } else {
      p.pledged = true
    }
  }
  if (kind === 2) g.pledges.push([from, to])
  return true
}

function cite(g, from, to, id) {
  if (
    g.online ||
    from !== 0 ||
    !accepting(g, from) ||
    g.players[from].cited ||
    !within(to, 1, g.cfg.n - 1) ||
    !within(id, 0, g.evidence.length - 1)
  )
    return false
  const actor = g.players[to],
    p = g.players[from]
  const paper = g.evidence[id]
  if (!actor.robot || !paper) return false
  const reply = scrutiny(actor.hero, paper)
  p.cited = true
  letter(p, reply.note)
  addTrust(
    actor,
    from,
    reply.selected ? 10 : 2,
    '我和' + p.name + '核对了《' + paper.title + '》。'
  )
  addTrust(p, to, reply.selected ? 5 : 1)
  if (p.hero === 6) p.done = true
  voice(g, to, reply.response, reply.selected ? 'agree' : 'doubt')
  return true
}

export function negotiate(g, who, cmd) {
  if (!within(who, 0, g.cfg.n - 1) || !cmd || typeof cmd !== 'object') return false
  if (cmd.key === 'offer') return propose(g, who, cmd.to, cmd.kind)
  if (cmd.key === 'answerOffer' && within(cmd.from, 0, g.cfg.n - 1))
    return answerOffer(g, who, cmd.from, cmd.accept)
  if (cmd.key === 'cite') return cite(g, who, cmd.to, cmd.id)
  return false
}

export function checkPledges(g, rows) {
  for (const [a, b] of g.pledges) {
    for (const [person, other] of [
      [a, b],
      [b, a],
    ]) {
      const p = g.players[person]
      const kept = rows[person].cards.length + (rows[person].virtual ? 1 : 0) <= 1
      if (kept && p.hero === 1) p.done = true
      const line = name(g, person) + (kept ? '守住了单牌约定。' : '没有遵守留力约定。')
      addTrust(g.players[other], person, kept ? 4 : -10, line)
      for (const whom of [person, other]) letter(g.players[whom], line)
    }
  }
}
