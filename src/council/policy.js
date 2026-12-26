import { POLICIES, EXTRAS } from './library.js'
import { point, color, suit, fullName } from './cards.js'
import {
  seats,
  name,
  choose,
  integer,
  indices,
  mixed,
  note,
  rememberCard,
  expose,
  draw,
  take,
} from './common.js'

export function setPolicy(g, which) {
  const e = (g.effect = { id: which, text: '' })
  if (which === -1) return
  const multi = g.cfg.n > 2
  const everyone = seats(g)
  const describe = (text) => {
    e.text = POLICIES[which][0] + ' · ' + text
    note(g, e.text)
  }
  switch (which) {
    case 0: {
      const n = multi ? 1 : 1 + integer(g, Math.min(...g.players.map((p) => p.hand.length)))
      const sent = g.players.map((p) =>
        mixed(g, p.hand)
          .slice(0, n)
          .map((id) => take(p, id))
      )
      for (const i of everyone) {
        const next = (i + 1) % everyone.length
        g.players[next].hand.push(...sent[i])
        for (const id of sent[i]) rememberCard(g.players[i], next, id)
        g.players[i].spy.push(
          '你交给' + name(g, next) + '的牌是 ' + sent[i].map(fullName).join('、') + '。'
        )
        g.players[next].spy.push(
          name(g, i) + ' 送来的牌是 ' + sent[i].map(fullName).join('、') + '。'
        )
      }
      describe('向下家交换 ' + n + ' 张手牌')
      break
    }
    case 1: {
      const high = integer(g, 2),
        visible = []
      for (const i of everyone) {
        const id = g.players[i].hand
          .slice()
          .sort((a, b) => (high ? point(b) - point(a) : point(a) - point(b)))[0]
        if (multi) {
          const observer = g.players[(i + 1) % everyone.length]
          observer.spy.push(
            name(g, i) + ' 的' + (high ? '最高' : '最低') + '牌是 ' + fullName(id) + '。'
          )
          rememberCard(observer, i, id)
        } else {
          expose(g, i, [id])
          visible.push(name(g, i) + ' ' + fullName(id))
        }
      }
      describe((high ? '最高' : '最低') + '牌　' + (multi ? '只给下家看' : visible.join(' ')))
      break
    }
    case 2: {
      e.swap = mixed(g, indices(13))
        .slice(0, 2)
        .map((x) => x + 1)
      describe('点数 ' + e.swap.join(' 与 ') + ' 对调')
      break
    }
    case 3:
      e.reverse = true
      describe('单色胜负翻转')
      break
    case 4:
      e.delta = integer(g, 2) ? 1 : -1
      describe(e.delta === 1 ? '偶数加一，奇数减一' : '奇数加一，偶数减一')
      break
    case 5: {
      const kind = integer(g, multi ? 4 : 3),
        order = integer(g, g.cfg.n)
      const belongs = (id) =>
        multi ? suit(id) === kind : (!point(id) ? 0 : point(id) > 10 ? 1 : 2) === kind
      for (const pos of everyone) {
        const p = g.players[(pos + order) % g.cfg.n]
        for (const id of p.hand.filter(belongs)) {
          if (!g.deck.length) break
          g.discard.push(take(p, id))
          draw(g, p)
        }
      }
      describe('换走' + (multi ? '♥♦♠♣'[kind] : ['王', '花牌', '数字牌'][kind]))
      break
    }
    case 6: {
      const kind = multi ? 0 : integer(g, 7),
        cut = integer(g, 13) + 1
      const tools = [
        ['红牌数', (a) => a.filter((x) => !color(x)).length],
        ['原点数总和', (a) => a.map(point).reduce((x, y) => x + y, 0)],
        ['奇数张数', (a) => a.filter((x) => point(x) % 2).length],
        ['花牌和王的张数', (a) => a.filter((x) => !point(x) || point(x) > 10).length],
        ['大于 ' + cut + ' 点', (a) => a.filter((x) => point(x) > cut).length],
        ['小于 ' + cut + ' 点', (a) => a.filter((x) => point(x) < cut).length],
        ['点差', (a) => Math.max(...a.map(point)) - Math.min(...a.map(point))],
      ]
      const [key, calc] = tools[kind]
      describe(key + '　' + g.players.map((p, i) => i + 1 + ' 席 ' + calc(p.hand)).join(' · '))
      break
    }
    case 7: {
      if (multi || integer(g, 2)) {
        e.floor = true
        describe('向下取整')
      } else {
        e.low = true
        describe('小均点获胜')
      }
      break
    }
    case 8: {
      const remaining = Object.keys(EXTRAS).filter(
        (k) => !['return', 'invest'].includes(k) && !g.cfg.extras.includes(k)
      )
      const effect = multi ? 0 : integer(g, remaining.length ? 3 : 2)
      if (effect === 1) {
        for (const p of g.players) p.side ^= 1
        describe('本轮双方阵营互换')
      } else if (effect === 2) {
        e.temporary = choose(g, remaining)
        describe('本轮启用' + EXTRAS[e.temporary][0])
      } else {
        const pool = mixed(
          g,
          g.players.flatMap((p) => p.hand)
        )
        for (const p of g.players) {
          p.hand = pool.splice(0, p.hand.length)
          p.seen = []
        }
        describe('全体手牌混合重发')
      }
      break
    }
  }
}
