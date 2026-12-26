import { EXTRAS, JOBS, POLICIES, SIDES, BASE } from './library.js'
import { fullName, point, color, match, extra, validList } from './cards.js'

export const PHASES = {
  show: '明察',
  ask: '询问手牌',
  answer: '回应问询',
  challenge: '核验回答',
  commit: '暗扣',
  plan: '密议',
  ballot: '表决',
  boost: '请求连辩',
  encore: '连辩',
  stake: '牌注',
  invest: '增益投资',
  link: '公开顶牌',
  drop: '共联',
  recover: '回收弃牌',
  browse: '共览',
  review: '议程确认',
  done: '终局',
}

export const QUESTIONS = {
  joker: '你有大王或小王吗？',
  face: '你手里有 J、Q 或 K 吗？',
  ...Object.fromEntries(
    [1, 2, 3, 4].flatMap((n) => [
      ['red' + n, '你恰有 ' + n + ' 张红牌吗？'],
      ['black' + n, '你恰有 ' + n + ' 张黑牌吗？'],
    ])
  ),
  ...Object.fromEntries(
    Array.from({ length: 10 }, (_, i) => [
      'value' + (i + 1),
      '你有原点数为 ' + (i + 1) + ' 的牌吗？',
    ])
  ),
}

export function trueAnswer(key, cards) {
  if (key === 'joker') return cards.some((id) => point(id) === 0)
  if (key === 'face') return cards.some((id) => point(id) > 10)
  if (key.startsWith('value')) return cards.some((id) => point(id) === Number(key.slice(5)))
  return (
    cards.filter((id) => color(id) === Number(key.startsWith('black'))).length ===
    Number(key.at(-1))
  )
}

const item = (key, label, note) => (note ? { key, label, note } : { key, label })
const noCards = (key, label) => ({ key, label, min: 0, max: 0 })
const prompt = (title, hint, actions, pool = 'none', min = 0, max = 0, values = []) => ({
  title,
  hint,
  actions,
  pool,
  min,
  max,
  values,
})
const next = item('next', '进入下一轮')

export function makePrompt(g, i) {
  if (!g.waiting.includes(i)) return null
  const p = g.players[i],
    q = g.issue
  const multi = g.cfg.n > 2,
    hand = p.hand
  const active = (k) => extra(g.cfg, g.effect, k)
  const side = p.side === 0 ? '红' : '黑'
  const role = SIDES[p.side] + (multi ? ' · ' + JOBS[p.job] : '')
  switch (g.phase) {
    case 'show':
      return prompt(
        '选择公开牌',
        '至少亮一张金边新牌，没有金边时可任选。亮出全部手牌可得一分。',
        [item('show', '亮出所选')],
        'hand',
        1,
        hand.length
      )
    case 'ask':
      return prompt(
        '问一句，探探虚实',
        '可问对席一次。对方能说谎，你也可以要求双方公开手牌核验。',
        [item('skip', '跳过本次提问'), ...Object.entries(QUESTIONS).map(([k, t]) => item(k, t))]
      )
    case 'answer':
      return prompt('请作答', QUESTIONS[q.key] + '　可以虚张声势。被对方识破，对方得一分。', [
        item('yes', '是'),
        item('no', '否'),
      ])
    case 'challenge':
      return prompt(
        '相信这句回答吗？',
        QUESTIONS[q.key] +
          '　对方答「' +
          (q.claim ? '是' : '否') +
          '」。质疑即双方亮牌，识破谎言得一分，否则对方得一分。',
        [item('trust', '暂且相信'), item('check', '质疑，双方亮牌')]
      )
    case 'plan': {
      const intro =
        role +
        '。' +
        (p.nextPlan > 0 && p.nextPlan <= g.round && g.round < g.cfg.rounds
          ? '提案若中选便消耗本职机会。方针下轮生效。'
          : '本轮不能提案。') +
        (!p.changed ? '倒戈或易职全局合计一次。' : '已经变更过身份。')
      const choices = [item('keep', '保留立场')]
      if (!p.changed)
        choices.push(
          item('defect', '倒戈至' + SIDES[1 - p.side]),
          item('switch', '易职为' + JOBS[1 - p.job])
        )
      if (p.nextPlan > 0 && p.nextPlan <= g.round && g.round < g.cfg.rounds) {
        choices.push(
          ...POLICIES.map(([name, text, team], n) => item('plan' + n, name, team || text))
        )
      }
      return prompt('立场与提案', intro, choices)
    }
    case 'ballot': {
      const [name, text, team] = POLICIES[g.motion.plan]
      return prompt(
        '表决 · ' + name,
        (team || text) +
          '　' +
          JOBS[g.motion.role] +
          '提出。' +
          (g.motion.role === 0 ? '反对票过半才通过。' : '反对票不超过一半即通过。'),
        [item('yes', '赞成'), item('no', '反对'), item('abstain', '弃权')]
      )
    }
    case 'commit':
    case 'encore': {
      if (multi)
        return prompt(
          '全席暗扣',
          role +
            '。打出一张，或本轮不扣。按牌色分组，每色只取最高和最低点计算均值。王计 0 点，不翻转。',
          [item('play', '暗扣'), noCards('pass', '不扣')],
          'hand',
          1,
          1
        )
      const max = Math.min(2, hand.length)
      const choices = [item('play', g.phase === 'encore' ? '再扣一手' : '暗扣')]
      const spec =
        ['pass', 'die', 'coin'].includes(g.cfg.base) && p.uses > 0 && g.phase === 'commit'
      if (spec)
        choices.push({
          key: 'special',
          label: BASE[g.cfg.base][0] + ' × ' + p.uses,
          min: 0,
          max: g.cfg.base === 'pass' ? 0 : 1,
        })
      if (g.phase === 'commit' && p.boon === 2 && !p.rerolled && g.deck.length >= hand.length)
        choices.push(noCards('redraw', '复核令 · 重发'))
      const strategy = g.effect.low
        ? '本轮取较小均点，留意低牌。'
        : '己色大牌可以抬高均点，对方颜色的小牌可以拉低对方均点。'
      return prompt(
        g.phase === 'encore' ? '连辩 · 再议一手' : '选牌暗扣',
        '你执' +
          side +
          '。' +
          strategy +
          (spec ? ' ' + BASE[g.cfg.base][1] : '') +
          (active('bet') ? ' 暗扣后还可押牌。' : ''),
        choices,
        'hand',
        1,
        max
      )
    }
    case 'boost':
      return prompt(
        '是否再议一手？',
        '执红席还可发动 ' + p.encores + ' 次。双方各用余牌再扣一手，两手独立结算。',
        [item('again', '发动连辩'), item('skip', '就此揭示')]
      )
    case 'stake':
      return prompt(
        '再押几张？',
        '双方的牌注都加给首手胜者，押牌不计入均点。',
        [item('bet', '确认牌注'), noCards('skip', '不押')],
        'hand',
        1,
        Math.min(2, hand.length)
      )
    case 'invest': {
      const x = g.income[0]
      return prompt(
        '收下议点，还是投资？',
        x.reason + ' 得 ' + x.amount + ' 点。已投资 ' + p.investment + ' 次。' + EXTRAS.invest[1],
        [item('take', '收下 ' + x.amount + ' 议点'), item('invest', '放弃收益并投资一次')]
      )
    }
    case 'link':
      return prompt(
        '共联 · 要揭开顶牌吗？',
        '你还可发动 ' + p.links + ' 次。双方依次可弃掉同花色或同点的牌。',
        [item('link', '揭开顶牌'), item('skip', '保留机会')]
      )
    case 'drop':
      return prompt(
        '共联 · ' + fullName(g.top),
        '金边标出同花色或同原点数的牌。可弃一张，没有金边时请选「不弃」。',
        [item('discard', '弃一张'), noCards('skip', '不弃')],
        'hand',
        1,
        1
      )
    case 'recover':
      return prompt(
        '从弃牌里回收',
        '可回收一至两张弃牌，跳过不消耗次数。剩余 ' + p.recovers + ' 次。',
        [item('take', '回收所选'), noCards('skip', '跳过')],
        'discard',
        1,
        Math.min(2, 4 - hand.length, g.discard.length),
        g.discard.slice()
      )
    case 'browse': {
      const need = Math.min(4 - hand.length, g.deck.length)
      return prompt(
        '共览 · 暗选补牌',
        '选够 ' + need + ' 张。若与他人选择冲突，双方各得一点，弃掉冲突牌后重选。',
        [item('take', '收下所选')],
        'pile',
        need,
        need,
        g.deck.slice().sort((a, b) => a - b)
      )
    }
    case 'review':
      return prompt('轮末确认', '全体确认后进入下一轮。', [next])
    default:
      return null
  }
}

export function accepts(g, i, move) {
  if (!move || typeof move !== 'object' || Array.isArray(move)) return false
  const spec = makePrompt(g, i)
  if (!spec || typeof move.key !== 'string') return false
  const action = spec.actions.find((a) => a.key === move.key)
  if (!action) return false
  const cards = move.cards
  const pool = spec.pool === 'hand' ? g.players[i].hand : spec.values
  if (!validList(cards, pool, action.min ?? spec.min, action.max ?? spec.max)) return false
  if (g.phase === 'drop' && cards.length && !match(cards[0], g.top)) return false
  if (g.phase === 'show') {
    const seen = g.players[i].seen
    if (pool.some((id) => !seen.includes(id)) && cards.every((id) => seen.includes(id)))
      return false
  }
  return true
}
