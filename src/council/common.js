import { NAMES, compact, within } from './library.js'
import { fullName } from './cards.js'

export const indices = (n) => Array.from({ length: n }, (_, i) => i)
export const seats = (g) => indices(g.cfg.n)
export const name = (g, i) => g.players[i].name
export const faces = (ids) => ids.map(fullName).join('、')

// 单机用可复现的随机序列。联机由主持服务提供独立的随机来源。
export function random(g) {
  if (g.random) return g.random()
  g.seed = (Math.imul(g.seed, 1664525) + 1013904223) >>> 0
  return g.seed / 4294967296
}
export const integer = (g, n) => Math.floor(random(g) * n)
export const choose = (g, arr) => arr[integer(g, arr.length)]
export function mixed(g, items) {
  const list = items.slice()
  for (let i = list.length - 1; i > 0; i--) {
    const k = integer(g, i + 1)
    ;[list[i], list[k]] = [list[k], list[i]]
  }
  return list
}
export function draw(g, p, count = 1) {
  while (count-- > 0 && g.deck.length) p.hand.push(g.deck.pop())
}
export function extract(list, id) {
  const pos = list.indexOf(id)
  if (pos < 0) throw new Error('缺少指定的牌')
  list.splice(pos, 1)
  return id
}
export function take(p, id) {
  p.seen = p.seen.filter((k) => k !== id)
  return extract(p.hand, id)
}
export function note(g, line) {
  g.lines.push(line)
  if (g.lines.length > 90) g.lines.shift()
}
export function letter(p, text) {
  p.mail.push(text)
  if (p.mail.length > 24) p.mail.shift()
}
export function voice(g, seat, text, action = 'speak') {
  g.voice = { seat, text, action }
}
export function rememberCard(p, seat, id) {
  if (!p.known.some((k) => k.seat === seat && k.card === id)) p.known.push({ seat, card: id })
}
export function expose(g, seat, cards) {
  for (const id of cards) for (const player of g.players) rememberCard(player, seat, id)
  g.players[seat].public = Array.from(new Set(g.players[seat].public.concat(cards)))
}
export function addTrust(p, other, delta, memory = '') {
  if (memory) p.recollections[other] = memory
  p.rapport[other] = Math.min(100, Math.max(-100, p.rapport[other] + delta))
}
export function defaultPlayer(person, n) {
  return {
    name: compact(person.name, 15) || NAMES[person.hero],
    hero: person.hero,
    robot: person.robot === true,
    hand: [],
    seen: [],
    public: [],
    job: null,
    side: null,
    score: 0,
    shownScore: 0,
    done: false,
    uses: 3,
    investment: 0,
    links: 3,
    encores: 3,
    recovers: 2,
    changed: false,
    nextPlan: 1,
    known: [],
    mail: [],
    allies: [],
    spy: [],
    partners: [],
    requests: [],
    claims: [],
    rapport: Array(n).fill(0),
    recollections: Array(n).fill(''),
    sent: false,
    rerolled: false,
    boon: -1,
    cited: false,
    pledged: false,
  }
}
export function validatePeople(list, n) {
  return (
    Array.isArray(list) &&
    list.length === n &&
    list.every(
      (p) => p && within(p.hero, 0, 7) && typeof p.robot === 'boolean' && typeof p.name === 'string'
    )
  )
}
