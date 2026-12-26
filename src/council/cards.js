// 牌以 0–53 编号。双副牌在第二副上保留 54 的偏移，允许区分同面的两张。
const SIGNS = ['♥', '♦', '♠', '♣']
const RANKS = ['王', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']
export const point = (id) => (id % 54 >= 52 ? 0 : ((id % 54) % 13) + 1)
export const suit = (id) => Math.floor((id % 54) / 13)
export const color = (id) => (id % 54 < 26 || id % 54 === 52 ? 0 : 1)
export const suitName = (id) => SIGNS[suit(id)] ?? '✦'
export const rank = (id) => RANKS[point(id)]
export const fullName = (id) =>
  point(id) ? suitName(id) + rank(id) : id % 54 === 52 ? '大王' : '小王'
export const match = (a, b) => point(a) === point(b) || (suit(a) < 4 && suit(a) === suit(b))
export const extra = (cfg, event, key) =>
  cfg.n === 2 && (cfg.extras.includes(key) || event.temporary === key)

export function resolveCard(id, cfg, round, effect) {
  const raw = point(id)
  const duet = cfg.n === 2
  let tint = color(id)
  if (duet && cfg.base === 'tide' && round % 4 >= 2) tint ^= 1
  if (extra(cfg, effect, 'color') && raw % 2 !== round % 2) tint ^= 1
  const joker = !raw || (duet && cfg.base === 'court' && raw > 10)
  if (joker) return { id, color: tint, point: 0, joker: true }
  let pts = raw
  if (duet && cfg.base === 'binary') pts %= 2
  if (duet && cfg.base === 'tide') pts = (raw + round) % 13
  const swap = effect.swap
  if (swap && swap.includes(pts)) pts = swap[0] + swap[1] - pts
  if (effect.delta) pts += (raw % 2 === 0 ? 1 : -1) * effect.delta
  if (extra(cfg, effect, 'invert') && round % 2 === cfg.roundParity && raw % 2 === cfg.cardParity)
    pts = -pts
  return { id, color: tint, point: pts, joker: false }
}

export function judge(pieces, cfg, effect = {}, boosts = [0, 0]) {
  const multi = cfg.n > 2
  const by = [[], []]
  for (const p of pieces) if (p.color === 0 || p.color === 1) by[p.color].push(p)
  const rounding = effect.floor ? Math.floor : Math.ceil
  const bits = []
  const totals = by.map((group, i) => {
    if (!group.length) {
      bits.push('无牌')
      return 0
    }
    const pts = group.map((p) => p.point)
    let num = pts.reduce((a, b) => a + b, 0)
    let den = group.length
    let mod = boosts[i] ?? 0
    if (multi) {
      num = Math.max(...pts) + Math.min(...pts)
      den = 2
      const originals = group.filter((p) => !p.joker).map((p) => point(p.id))
      if (cfg.variant === 1 && new Set(originals).size < originals.length) mod++
      if (cfg.variant === 2 && originals.length === 1 && group.length === 1) mod++
    }
    const value = rounding(num / den) + mod
    const expr = multi ? `(${Math.min(...pts)}+${Math.max(...pts)})` : String(num)
    bits.push(`${expr}÷${den}${mod ? ' 再加 ' + mod : ''}得 ${value}`)
    return value
  })
  const mono = by.some((g) => !g.length)
  let win = -1
  if (!multi && mono && by[0].length !== by[1].length) win = by[0].length ? 0 : 1
  else if (totals[0] !== totals[1]) win = Number(totals[0] < totals[1] !== !!effect.low)
  const joker = !multi && win >= 0 && pieces.filter((p) => p.joker).length % 2 === 1
  if (joker) win ^= 1
  const reverse = !!effect.reverse && mono && win >= 0
  if (reverse) win ^= 1
  const formula = [
    '红 ' + bits[0] + '　黑 ' + bits[1],
    effect.floor ? '向下取整' : '向上取整',
    mono && !multi && win >= 0 ? '单色优先' : effect.low ? '取小值' : '',
    joker ? '奇数王翻转' : '',
    reverse ? '单色再反转' : '',
  ]
    .filter(Boolean)
    .join(' · ')
  return { red: totals[0], black: totals[1], win, joker, reverse, formula }
}

export function validList(cards, pool, min, max) {
  return (
    Array.isArray(cards) &&
    cards.length >= min &&
    cards.length <= max &&
    cards.length === new Set(cards).size &&
    cards.every((id) => Number.isInteger(id) && pool.includes(id))
  )
}
