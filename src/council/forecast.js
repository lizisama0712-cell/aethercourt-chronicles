import { judge, resolveCard, point, color } from './cards.js'
import { trueAnswer } from './steps.js'

const seenInHistory = (view) =>
  view.history
    .flatMap((f) => f.hands)
    .flatMap((h) => h.rows)
    .flatMap((r) => r.cards.concat(r.wager || []))
const ownFacts = (view, seat) =>
  view.mine.known.filter((item) => item.seat === seat).map((item) => item.card)

function drawSome(source, count, rng) {
  const bag = source.slice()
  const values = []
  while (values.length < count && bag.length) {
    const k = Math.floor(rng() * bag.length)
    values.push(bag[k])
    bag[k] = bag[bag.length - 1]
    bag.pop()
  }
  return values
}
function unseen(view) {
  const excluded = new Set(view.mine.hand.concat(view.mine.known.map((x) => x.card)))
  if (
    (!view.cfg.extras.includes('return') && !view.cfg.extras.includes('invest')) ||
    view.cfg.n > 2
  ) {
    for (const id of seenInHistory(view)) excluded.add(id)
  }
  return Array.from({ length: view.cfg.n === 2 ? 54 : 108 }, (_, i) => i).filter(
    (id) => !excluded.has(id)
  )
}

// 只在现有证据足以证明时才给出确定答案。未核验的口头回答不进入此函数。
export function proved(view, question) {
  const known = ownFacts(view, 1 - view.me)
  if (known.length === 4) return trueAnswer(question, known)
  if (question.startsWith('red') || question.startsWith('black')) {
    const n = Number(question.at(-1))
    const tint = Number(question.startsWith('black'))
    const same = known.filter((id) => color(id) === tint).length
    if (same > n || same + 4 - known.length < n) return false
    return null
  }
  if (trueAnswer(question, known)) return true
  if (question === 'joker' && view.mine.hand.filter((id) => point(id) === 0).length === 2)
    return false
  if (
    question.startsWith('value') &&
    view.mine.hand.filter((id) => point(id) === Number(question.slice(5))).length === 4
  )
    return false
  return null
}

export function opposingSamples(view, rng, level) {
  const opponent = 1 - view.me
  const known = ownFacts(view, opponent)
  const unknown = unseen(view)
  const claims = view.mine.claims.filter((item) => item.seat === opponent)
  const credibility = Math.min(0.94, Math.max(0.15, 0.62 + view.mine.rapport[opponent] / 190))
  const resolve = (id) => resolveCard(id, view.cfg, view.round, view.effect)
  const pledged = view.mine.pledged
  if (known.length === 4 && level === 2) {
    const sets = known.flatMap((id, k) => [[id], ...known.slice(k + 1).map((other) => [id, other])])
    if (pledged) for (const id of known) for (let k = 0; k < 4; k++) sets.push([id])
    return sets.map((cards) => cards.map(resolve))
  }
  return Array.from({ length: level === 2 ? 40 : 12 }, () => {
    let hand = known.concat(drawSome(unknown, 4 - known.length, rng))
    // 可信的口述会改变抽样权重。最多重抽三次，避免一句谎话排除所有可能。
    if (claims.length && rng() < credibility) {
      for (let trial = 0; trial < 3; trial++) {
        if (claims.every((q) => trueAnswer(q.key, hand) === q.claim)) break
        hand = known.concat(drawSome(unknown, 4 - known.length, rng))
      }
    }
    if (!hand.length) return []
    return drawSome(hand, rng() < (pledged ? 0.87 : 0.48) ? 1 : 2, rng).map(resolve)
  })
}

function quality(card, side) {
  return card.color === side ? card.point : 13 - card.point
}

// 合韵只假设其他人可能的阵营。盟友先前的声明也可能因倒戈失效。
export function weighHarmony(view, rng, level, actor, trait) {
  const self = view.mine
  const resolve = (id) => resolveCard(id, view.cfg, view.round, view.effect)
  const choices = [null, ...self.hand.map(resolve)]
  const unknown = unseen(view),
    totals = choices.map(() => 0)
  const others = view.seats.map((_, i) => i).filter((i) => i !== view.me)
  const known = others.map((i) => ownFacts(view, i))
  const allies = others.map((i) => self.partners.find((entry) => entry.id === i)?.side)
  const samples = level === 2 ? 24 : 9
  for (let rep = 0; rep < samples; rep++) {
    const table = []
    const pool = drawSome(unknown, others.length * 2, rng)
    for (let k = 0; k < others.length; k++) {
      const hand = known[k].concat(pool.splice(0, 2 - known[k].length)).map(resolve)
      if (!hand.length) continue
      const ally = allies[k]
      const side = ally != null && rng() < 0.82 ? ally : Number(rng() < 0.5)
      const best = hand.sort((a, b) => quality(b, side) - quality(a, side))[0]
      if (quality(best, side) < 5 && rng() < 0.52) continue
      table.push(best)
    }
    for (const [k, c] of choices.entries()) {
      const row = c ? table.concat(c) : table
      const { win } = judge(row, view.cfg, view.effect)
      let value = win === self.side ? 1 : win === -1 ? 0.36 : 0
      if (!self.done) {
        if (actor === 0 && c && win === self.side) value += 0.16
        if (actor === 3 && win === self.side && new Set(row.map((t) => t.color)).size === 2)
          value += 0.13
        if (actor === 4 && win === -1) value += 0.21
        if (actor === 7 && view.round > 1 && win === self.side) value += 0.09
      }
      if (!c && !row.length && view.empty === 3 && view.seats[view.me].score === 0) value -= 0.35
      totals[k] += value
    }
  }
  const scored = choices.map((card, i) => {
    const future =
      card && view.round < view.cfg.rounds ? (quality(card, self.side) * trait.caution) / 190 : 0
    const urgency = card || view.round < view.cfg.rounds ? 0 : 0.08
    return {
      card,
      score: totals[i] / samples - future - urgency + rng() * (level === 2 ? 0.015 : 0.09),
    }
  })
  return scored.sort((a, b) => b.score - a.score)[0].card?.id ?? null
}
