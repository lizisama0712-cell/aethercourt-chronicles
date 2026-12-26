import { PROFILES, willingness } from './profiles.js'
import { judge, resolveCard, match, fullName } from './cards.js'
import { proved, opposingSamples, weighHarmony } from './forecast.js'
import { trueAnswer } from './steps.js'

const move = (key, cards = []) => ({ key, cards })
const actions = (view) => view.prompt.actions.map((a) => a.key)

const sample = (array, rng) => array[Math.floor(rng() * array.length)]
const pairs = (list) => list.flatMap((a, i) => list.slice(i + 1).map((b) => [a, b]))

function standing(view, id) {
  const card = resolveCard(id, view.cfg, view.round, view.effect)
  if (card.joker) return card.color === view.mine.side ? 5 : 6
  const own = card.color === view.mine.side
  const high = !view.effect.low
  return own === high ? card.point : 13 - card.point
}

// 对手未知牌的采样只读本席投影，从未公开也没有收到的牌一律当作未知。
function weigh(view, rng, level, profile) {
  const self = view.mine,
    hand = self.hand
  const available = [...hand.map((id) => [id]), ...pairs(hand)]
  const partners = self.allies.length > 0
  const actor = view.seats[view.me].hero
  const samples = opposingSamples(view, rng, level)
  const resolve = (id) => resolveCard(id, view.cfg, view.round, view.effect)
  const add = [0, 0]
  for (const p of view.seats) if (p.investment >= 2) add[p.side] = 1
  let best = -Infinity,
    chosen
  for (const combo of available) {
    const own = combo.map(resolve)
    let value = 0
    for (const guess of samples) {
      const result = judge([...own, ...guess], view.cfg, view.effect, add)
      const won = result.win === self.side
      value += won ? 1 : result.win < 0 ? 0.43 : 0
      if (!self.done) {
        if (actor === 3 && won && new Set([...own, ...guess].map((x) => x.color)).size === 2)
          value += 0.11
        if (actor === 4 && result.win === -1) value += 0.22
        if (actor === 7 && view.round >= 2 && won) value += 0.1
      }
    }
    value /= samples.length
    if (combo.length === 2) {
      value += (profile.double - 0.5) * 0.16
      if (!self.done && actor === 2) value += 0.11
      if (self.pledged) value -= 0.48
      if (view.cfg.extras.includes('again') && hand.length === 2) value -= 0.11
    }
    if (partners && combo.length === 1) value += 0.07
    if (self.done === false && combo.length === 1 && view.seats[view.me].hero === 0) value += 0.08
    value += rng() * (level === 2 ? 0.025 : 0.18)
    if (value > best) {
      best = value
      chosen = combo
    }
  }
  if (actions(view).includes('special') && best < profile.caution * 0.42) return move('special')
  return move('play', chosen)
}

export function respond(view, from, kind, rng) {
  return rng() < willingness(view, from, kind)
}

export function decide(view, rng = Math.random, assist = false) {
  const p = view.prompt,
    own = view.mine
  if (!p || !own) return null
  const keys = actions(view)
  const actor = view.seats[view.me].hero
  const profile = PROFILES[actor]
  const level = assist ? 2 : view.cfg.level
  const hand = own.hand
  const byValue = (cards) =>
    cards.slice().sort((a, b) => standing(view, b) - standing(view, a) || b - a)
  const risk = view.seats[view.me].score < view.seats[1 - view.me]?.score
  switch (view.phase) {
    case 'show': {
      const fresh = hand.filter((id) => !own.seen.includes(id))
      if (actor === 6 || rng() < (risk ? 0.29 : 0.13)) return move('show', hand.slice())
      return move('show', [byValue(fresh.length ? fresh : hand).at(-1)])
    }
    case 'ask': {
      if (level > 0 && (actor === 1 || actor === 3 || actor === 6)) {
        const verifiable = keys.slice(1).filter((key) => proved(view, key) !== null)
        if (verifiable.length && rng() < 0.75) return move(sample(verifiable, rng))
      }
      return move(rng() < 0.56 ? profile.ask : sample(keys.slice(1), rng))
    }
    case 'answer': {
      const answer = trueAnswer(view.issue.key, hand)
      const bluff =
        profile.bluff * (1 - own.rapport[view.issue.seat] / 140) * (own.allies.length ? 0.4 : 1)
      return move(answer !== (!assist && rng() < bluff) ? 'yes' : 'no')
    }
    case 'challenge': {
      const q = view.issue
      const proof = proved(view, q.key)
      if (proof !== null) return move(proof === q.claim ? 'trust' : 'check')
      const trust = own.rapport[1 - view.me] / 200 + (own.allies.length ? 0.32 : 0)
      return move(rng() < 0.12 + profile.caution * 0.32 - trust ? 'check' : 'trust')
    }
    case 'plan': {
      const last = view.history.slice(-2).flatMap((f) => f.hands.map((x) => x.win))
      const behind = last.length > 1 && last.every((w) => w === 1 - own.side)
      if (
        !own.allies.length &&
        keys.includes('defect') &&
        behind &&
        rng() < 1 - profile.caution * 0.75
      )
        return move('defect')
      if (keys.includes('switch') && !own.power && view.round + 1 < view.cfg.rounds && rng() < 0.32)
        return move('switch')
      const priority = !own.done && (actor === 2 || actor === 5)
      if (
        keys.includes('plan' + profile.plan) &&
        rng() < (view.round === view.cfg.rounds - 1 ? 0.82 : priority ? 0.69 : 0.41)
      ) {
        if (own.allies.length && actor === 5) return move('plan0')
        return move('plan' + profile.plan)
      }
      return move('keep')
    }
    case 'ballot': {
      const plan = view.motion.plan
      const peak = Math.max(...hand.map((id) => standing(view, id)))
      const wanted =
        profile.plan === plan || ([0, 5, 8].includes(plan) ? peak <= 8 : profile.caution > 0.4)
      return move(wanted === (view.motion.role === 1) ? 'yes' : 'no')
    }
    case 'commit':
    case 'encore': {
      if (view.cfg.n > 2) {
        if (level > 0) {
          const id = weighHarmony(view, rng, level, actor, profile)
          return id === null ? move('pass') : move('play', [id])
        }
        const choice = byValue(hand)[0]
        const high = standing(view, choice)
        const avoid = high < 5 && view.empty < 3 && view.round < view.cfg.rounds
        if (avoid && rng() < profile.caution) return move('pass')
        return move('play', [choice])
      }
      if (level === 0 && rng() < 0.74) {
        const list = hand.map((id) => [id])
        return move(
          'play',
          sample(
            hand.length > 1 && !own.pledged && rng() < profile.double ? pairs(hand) : list,
            rng
          )
        )
      }
      return weigh(view, rng, level, profile)
    }
    case 'boost':
      return move(
        (risk || rng() < profile.double) && hand.length && !own.pledged ? 'again' : 'skip'
      )
    case 'stake': {
      const count = Math.min(
        hand.length,
        risk || rng() > profile.caution ? (rng() > 0.65 ? 2 : 1) : 0
      )
      return count ? move('bet', byValue(hand).reverse().slice(0, count)) : move('skip')
    }
    case 'invest': {
      const left = view.cfg.rounds - view.round
      return move(
        left >= 2 &&
          view.income.amount === 1 &&
          (view.seats[view.me].investment < 2 || rng() < profile.caution * 0.52)
          ? 'invest'
          : 'take'
      )
    }
    case 'link':
      return move(rng() < 0.55 ? 'link' : 'skip')
    case 'drop': {
      const eligible = byValue(hand.filter((id) => match(id, view.top)))
      return eligible.length && standing(view, eligible.at(-1)) < 8
        ? move('discard', [eligible.at(-1)])
        : move('skip')
    }
    case 'recover':
    case 'browse':
      return move('take', byValue(p.values).slice(0, p.max))
    case 'review':
      return move('next')
    default:
      throw new Error('未知的议事阶段')
  }
}

export function adviser(view) {
  if (!view.prompt || !view.mine) return '当前无需出牌。'
  // 提示使用可复现的本席样本，重复点击不会推进真实洗牌序列。
  let sampleState = view.mine.hand.reduce(
    (n, id) => (n * 113 + id) >>> 0,
    view.round * 131 + view.me
  )
  const next = () =>
    (sampleState = (Math.imul(sampleState, 1664525) + 1013904223) >>> 0) / 4294967296
  const choice = decide(view, next, true)
  if (!choice) return '当前无需出牌。'
  const action = view.prompt.actions.find((a) => a.key === choice.key)
  const tip = choice.cards.length ? choice.cards.map(fullName).join('、') + '　' : ''
  const explanation = {
    commit:
      view.cfg.n > 2
        ? '同色只取首尾，孤立的低牌也能拉低另一方的均点。'
        : view.mine.pledged
          ? '还记得本轮的留力约定吗？'
          : '先按本席已知的牌估计。对手暗扣仍是未知数。',
    stake: '牌注也会被对手赢走，先控制风险。',
    answer: '如实回答可避免被质疑时丢分。',
    challenge: '核验需亮出双方手牌。没有足够线索时，可以保留判断。',
    plan: '下轮才生效的提案，越早使用越容易改写局势。',
    ballot: '先看提案人的职业，再决定是否反对。',
    invest: '只有后面还有足够多轮时，投资才可能回本。',
    show: '只公开一张能保留更多信息，全亮则可得一分。',
  }
  return `建议${action.label}　${tip}${explanation[view.phase] || '这一选择只依据公开情况与自己的手牌。'}`
}
