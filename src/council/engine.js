import { validConfig, within, record, compact, POLICIES, SIDES, JOBS } from './library.js'
import { extra, fullName, suit, resolveCard, judge } from './cards.js'
import { setPolicy } from './policy.js'
import { QUESTIONS, accepts, trueAnswer } from './steps.js'
import { view } from './projection.js'
import { introduce, checkPledges, negotiate } from './diplomacy.js'
import { remembered, PROFILES, councilReaction } from './profiles.js'
import { decide } from './strategy.js'
import {
  name,
  faces,
  indices,
  seats,
  mixed,
  integer,
  random,
  choose,
  draw,
  extract,
  take,
  note,
  defaultPlayer,
  validatePeople,
  voice,
  expose,
  letter,
  addTrust,
  rememberCard,
} from './common.js'

export function begin({ cfg, roster, seed = 1, online = false, local = {}, rng = null }) {
  if (!validConfig(cfg) || !validatePeople(roster, cfg.n) || !within(seed, 0, 0xffffffff)) {
    throw new Error('议会配置无效')
  }
  const g = {
    cfg: structuredClone(cfg),
    seed,
    online,
    random: rng,
    players: roster.map((p) => defaultPlayer(p, cfg.n)),
    phase: '',
    tick: 0,
    waiting: [],
    choices: [],
    round: 1,
    deck: [],
    discard: [],
    winners: [],
    reason: '',
    history: [],
    empty: 0,
    nextPolicy: -1,
    memories: online ? [] : indices(8).map((hero) => remembered(hero, local.memories)),
    evidence: online
      ? []
      : (local.evidence || []).slice(0, 6).map((item) => ({
          title: compact(item.title, 48),
          text: compact(item.text, 160),
          source: compact(item.source, 40),
        })),
  }
  const multi = cfg.n > 2
  g.deck = mixed(g, indices(multi ? 108 : 54))
  const sides = mixed(
      g,
      seats(g).map((i) => i % 2)
    ),
    roles = mixed(
      g,
      seats(g).map((i) => i % 2)
    )
  for (const i of seats(g)) {
    const p = g.players[i]
    if (multi) {
      p.shownScore = null
      p.job = roles[i]
      p.side = sides[i]
    }
    draw(g, p, multi ? 2 : 4)
    if (!online && i > 0) {
      const n = local.bonds?.[p.hero]
      const bond = within(n, -100, 100) ? n : 0
      const familiarity = g.memories[p.hero] ? 3 : 0
      addTrust(p, 0, bond + familiarity + (local.boon === 3 ? 25 : 0))
      addTrust(g.players[0], i, bond)
    }
  }
  if (!online && within(local.boon, 0, 3)) g.players[0].boon = local.boon
  nextRound(g)
  return g
}

const has = (g, key) => extra(g.cfg, g.effect, key)
const redSeat = (g) => g.players.findIndex((p) => !p.side)
const readyForAll = (g) => seats(g)
const rowsFor = (n) => indices(n).map(() => ({ cards: [], wager: [], virtual: '' }))
const command = (type, who = null) => ({ type, who })

function stage(g, phase, ids) {
  if (!ids.length) throw new Error('议程缺少行动席')
  g.phase = phase
  g.tick++
  g.waiting = ids.slice()
  g.choices = Array(g.cfg.n).fill(null)
}

function nextRound(g) {
  const multi = g.cfg.n > 2
  Object.assign(g, {
    emptyPass: false,
    issue: null,
    proof: null,
    motion: null,
    queue: [],
    income: [],
    lines: [],
    hands: [],
    clash: false,
    snatch: false,
    pledges: [],
    bids: [],
    voice: null,
    top: null,
    browsing: false,
  })
  g.players.forEach((p, i) => {
    if (!multi) p.side = (g.round + i + 1) % 2
    p.spy = []
    p.known = []
    p.sent = false
    p.rerolled = false
    p.public = []
    p.requests = []
    p.partners = []
    p.allies = []
    p.pledged = false
    p.claims = []
    p.savedHand = []
    p.alternatives = []
  })
  const active = multi ? g.nextPolicy : g.cfg.policy === -2 ? integer(g, 9) : g.cfg.policy
  g.nextPolicy = -1
  setPolicy(g, active)
  if (!multi && g.players[0].boon === 0) {
    const id = choose(g, g.players[1].hand)
    g.players[0].spy.push('观测镜看见对席持有 ' + fullName(id) + '。')
    rememberCard(g.players[0], 1, id)
  }
  if (multi) g.queue.push(command('plan'))
  else {
    if (has(g, 'show')) g.queue.push(command('show'))
    if (has(g, 'ask')) g.queue.push(command('ask', 0), command('ask', 1))
  }
  g.queue.push(command('commit'))
  advance(g)
  introduce(g)
}

function earn(g, i, amount, reason) {
  if (amount <= 0) return
  if (has(g, 'invest')) g.income.push({ seat: i, amount, reason })
  else {
    g.players[i].score += amount
    note(g, name(g, i) + ' · ' + reason + ' +' + amount)
  }
}

function makeSideWin(g, win, flag, rows) {
  for (const [i, p] of g.players.entries()) {
    const actor = p.hero
    const victory = win === p.side
    const n = rows[i].cards.length + (rows[i].virtual ? 1 : 0)
    if (
      (actor === 0 && n === 1 && victory) ||
      (actor === 2 && n === 2) ||
      (actor === 3 && flag && victory) ||
      (actor === 4 && win === -1) ||
      (actor === 7 && g.round >= 2 && victory)
    )
      p.done = true
  }
}

function compareFirstHands(g, rows, boosts) {
  if (g.cfg.n !== 2 || g.cfg.base !== 'plain') return
  const convert = (id) => resolveCard(id, g.cfg, g.round, g.effect)
  for (const [i, p] of g.players.entries()) {
    const them = rows[1 - i].cards.map(convert)
    const mine = rows[i].cards
    const sets = p.savedHand.flatMap((id, k) => [
      [id],
      ...p.savedHand.slice(k + 1).map((other) => [id, other]),
    ])
    p.alternatives = sets
      .map((cards) => {
        const actual = cards.length === mine.length && cards.every((id) => mine.includes(id))
        const { red, black, win } = judge([...cards.map(convert), ...them], g.cfg, g.effect, boosts)
        return { actual, cards, red, black, outcome: win === -1 ? 0 : win === p.side ? 1 : -1 }
      })
      .sort(
        (a, b) =>
          Number(b.actual) - Number(a.actual) ||
          b.outcome - a.outcome ||
          a.cards.length - b.cards.length
      )
  }
}

// 每手单独结算。启用投资时，首手获得的增益可在连辩生效。
function flipHand(g) {
  const multi = g.cfg.n > 2
  const part = g.hands.length
  const rows = g.bids.shift()
  if (part === 0) checkPledges(g, rows)
  const cards = rows.flatMap((r) => r.cards.map((id) => resolveCard(id, g.cfg, g.round, g.effect)))
  for (const row of rows) {
    if (row.token) cards.push(row.token)
    delete row.token
  }
  const boosts = [0, 0]
  if (!multi) for (const p of g.players) boosts[p.side] = Number(p.investment >= 2)
  if (part === 0) compareFirstHands(g, rows, boosts)
  const outcome = judge(cards, g.cfg, g.effect, boosts)
  const win = outcome.win
  g.hands.push({ ...outcome, rows })
  const both = cards.some((p) => p.color === 0) && cards.some((p) => p.color === 1)
  makeSideWin(g, win, both, rows)
  const first = part === 0
  note(
    g,
    (first ? '揭示' : '连辩') +
      ' · ' +
      (win < 0 ? '平局' : SIDES[win] + '胜') +
      '，红 ' +
      outcome.red +
      '，黑 ' +
      outcome.black +
      '。'
  )
  if (multi) {
    if (!cards.length) g.empty++
    for (const p of g.players) if (p.side === win) p.score++
  } else {
    g.clash ||= has(g, 'browse') && outcome.red === outcome.black
    if (g.cfg.base === 'snatch') {
      const overlap = rows[0].cards.some((a) =>
        rows[1].cards.some(
          (b) =>
            (suit(a) < 4 && suit(a) === suit(b)) ||
            resolveCard(a, g.cfg, g.round, g.effect).point ===
              resolveCard(b, g.cfg, g.round, g.effect).point
        )
      )
      g.snatch ||= overlap
    }
    for (const [i, p] of g.players.entries()) {
      if (win === p.side) {
        earn(g, i, p.investment >= 4 ? 2 : 1, '议事胜出')
        if (first) earn(g, i, rows[0].wager.length + rows[1].wager.length, '牌注')
      } else if (win === -1) earn(g, i, 1, '平局')
      const total = p.side === 0 ? outcome.red : outcome.black
      if (has(g, 'gift') && (total >= g.round || total <= p.hand.length)) earn(g, i, 1, '巧礼')
    }
  }
  for (const row of rows) g.discard.push(...row.cards, ...row.wager)
  const bots = seats(g).filter((i) => g.players[i].robot)
  const bot = bots[(g.round - 1) % bots.length]
  if (bot != null) {
    const trait = PROFILES[g.players[bot].hero]
    const won = g.players[bot].side === win || win === -1
    // 合韵的真实阵营属于暗信息，不能从角色动作推断她是否在本轮得分。
    if (multi) voice(g, bot, councilReaction(g.players[bot].hero, outcome), 'speak')
    else voice(g, bot, won ? trait.approve : trait.lose, won ? 'agree' : 'doubt')
  }
  for (const p of g.players) p.requests = []
}

function scheduleFlip(g) {
  if (!g.emptyPass && has(g, 'bet') && g.players.some((p) => p.hand.length))
    g.queue.push(command('stake'))
  g.queue.push(command('flip'))
}

function reserve(g, choices) {
  const first = g.phase === 'commit'
  const rows = rowsFor(g.cfg.n)
  const multi = g.cfg.n > 2
  for (const [i, choice] of choices.entries()) {
    const p = g.players[i],
      row = rows[i]
    if (first && !multi) p.savedHand = p.hand.slice()
    row.cards = choice.cards.map((id) => take(p, id))
    if (choice.key === 'special') {
      p.uses--
      if (g.cfg.base === 'coin') {
        row.token = { color: -1, point: 0, joker: true }
        row.virtual = '转币 · 无色王'
      } else if (g.cfg.base === 'die') {
        const dice = indices(3).map(() => integer(g, 6) + 1)
        const index = (dice[0] % 2 === 0 ? 2 : 0) + (dice[1] % 2 === 0 ? 1 : 0)
        row.token = { color: index >> 1, point: dice[2] * 2, joker: false }
        row.virtual = '掷 ' + dice.join('·') + ' 得 ' + '♥♦♠♣'[index] + row.token.point
      }
    }
  }
  g.bids.push(rows)
  if (first && !multi) g.emptyPass = rows.every((r) => !r.cards.length && !r.token)
  if (
    first &&
    !multi &&
    !g.emptyPass &&
    has(g, 'again') &&
    g.players[redSeat(g)].encores > 0 &&
    g.players.every((p) => p.hand.length)
  ) {
    g.queue.push(command('boost', redSeat(g)))
  } else scheduleFlip(g)
}

function debate(g, choices) {
  const proposals = [],
    broken = []
  for (const [i, c] of choices.entries()) {
    const p = g.players[i]
    if (c.key === 'defect' || c.key === 'switch') {
      if (c.key === 'defect') {
        p.side ^= 1
        for (const other of p.allies) {
          const ally = g.players[other]
          broken.push([i, other])
          addTrust(ally, i, -12, p.name + '答应结盟以后又倒戈了。')
          letter(ally, p.name + '未能遵守不倒戈的约定。')
          letter(p, '你与' + ally.name + '的同盟受到影响。')
        }
      } else p.job ^= 1
      p.changed = true
      p.nextPlan = g.round + 1
      p.spy.push(
        '身份已更新为' +
          SIDES[p.side] +
          JOBS[p.job] +
          (g.round + 1 < g.cfg.rounds ? '，下轮可以提案。' : '。')
      )
    } else if (c.key.startsWith('plan')) {
      proposals.push({ owner: i, plan: Number(c.key.slice(4)), role: p.job })
      if (p.hero === 2) p.done = true
    }
  }
  // 所有倒戈同时生效。逐座处理完再解除双方盟约，避免处理顺序影响互相违约的判定。
  for (const [a, b] of broken)
    for (const [who, other] of [
      [a, b],
      [b, a],
    ]) {
      const p = g.players[who]
      p.allies = p.allies.filter((i) => i !== other)
      p.partners = p.partners.filter((entry) => entry.id !== other)
    }
  if (!proposals.length) {
    note(g, '本轮没有提案。')
    return
  }
  g.motion = choose(g, proposals)
  const { owner, plan, role } = g.motion
  const p = g.players[owner]
  p.nextPlan = 0
  for (const entry of proposals) {
    const author = g.players[entry.owner]
    letter(
      author,
      '第 ' +
        g.round +
        ' 轮 · ' +
        (owner === entry.owner ? '你的提案入选，消耗本职机会。' : '提案未被抽中，仍有机会。')
    )
  }
  if (proposals.length === 1) {
    g.nextPolicy = plan
    if (p.hero === 5) p.done = true
    note(g, '唯一提案「' + POLICIES[plan][0] + '」免投，下轮生效。')
  } else {
    note(g, proposals.length + ' 份提案中，抽得' + JOBS[role] + '的「' + POLICIES[plan][0] + '」。')
    g.queue.unshift(command('ballot'))
  }
}

function vote(g, choices) {
  const no = choices.filter((x) => x.key === 'no').length
  const yes = choices.filter((x) => x.key === 'yes').length
  const passed = g.motion.role === 0 ? no * 2 > g.cfg.n : no * 2 <= g.cfg.n
  if (passed) {
    g.nextPolicy = g.motion.plan
    const owner = g.players[g.motion.owner]
    if (owner.hero === 5) owner.done = true
  }
  note(
    g,
    '表决结果 · 赞成 ' +
      yes +
      '，反对 ' +
      no +
      '，弃权 ' +
      (g.cfg.n - no - yes) +
      '。' +
      (passed ? '下轮生效。' : '未通过。')
  )
}

function chooseRefill(g, choices) {
  const [a, b] = choices.map((c) => c?.cards || [])
  for (const id of new Set([...a, ...b])) {
    extract(g.deck, id)
    if (a.includes(id) && b.includes(id)) {
      g.discard.push(id)
      note(g, '共览 · 双方都选择了 ' + fullName(id) + '，弃牌重选。')
      earn(g, 0, 1, '共览')
      earn(g, 1, 1, '共览')
    } else g.players[a.includes(id) ? 0 : 1].hand.push(id)
  }
  g.queue.unshift(command('browse'))
}

function questions(g, i, c) {
  const asker = g.issue?.seat ?? i
  if (g.phase === 'ask') {
    if (c.key === 'skip') return
    g.issue = { seat: i, key: c.key }
    note(g, name(g, i) + '问「' + QUESTIONS[c.key] + '」')
    g.queue.unshift(command('answer', 1 - i))
  } else if (g.phase === 'answer') {
    g.issue.claim = c.key === 'yes'
    note(g, name(g, i) + '答「' + (g.issue.claim ? '是' : '否') + '」。')
    g.queue.unshift(command('challenge', asker))
  } else {
    const respondent = g.players[1 - asker]
    const honest = trueAnswer(g.issue.key, respondent.hand) === g.issue.claim
    if (honest && respondent.hero === 6) respondent.done = true
    if (c.key === 'check') {
      const winner = honest ? 1 - asker : asker
      g.proof = { success: !honest }
      if (g.players[winner].hero === 1) g.players[winner].done = true
      g.queue = g.queue.filter((c) => c.type !== 'ask')
      for (const pos of [0, 1]) expose(g, pos, g.players[pos].hand)
      note(
        g,
        '质疑' +
          (honest ? '失败' : '成功') +
          '。' +
          g.players.map((p) => p.name + '亮出 ' + faces(p.hand)).join(' ／ ')
      )
      addTrust(
        g.players[asker],
        1 - asker,
        honest ? 3 : -8,
        '我质疑了' + respondent.name + '的回答，亮牌后发现' + (honest ? '回答属实。' : '回答有误。')
      )
      addTrust(
        respondent,
        asker,
        honest ? -4 : 1,
        name(g, asker) + '要求亮牌核验，我的回答' + (honest ? '符合手牌。' : '被识破了。')
      )
      earn(g, winner, 1, '互问')
      if (g.players[asker].robot) voice(g, asker, PROFILES[g.players[asker].hero].doubt, 'doubt')
    } else {
      // 接受的口头答复只是概率线索，绝不当成已经翻开的牌。
      g.players[asker].claims.push({ seat: 1 - asker, key: g.issue.key, claim: g.issue.claim })
      note(g, name(g, asker) + '接受了回答。')
    }
    g.issue = null
  }
}

function processPhase(g) {
  const choices = g.choices
  const i = choices.findIndex((c) => c !== null)
  const choice = choices[i],
    p = g.players[i]
  switch (g.phase) {
    case 'show':
      for (const [i, c] of choices.entries()) {
        const p = g.players[i]
        expose(g, i, c.cards)
        p.seen = [...new Set(p.seen.concat(c.cards))]
        note(g, p.name + ' 明察 · ' + faces(c.cards))
        if (c.cards.length === p.hand.length) earn(g, i, 1, '全亮')
      }
      break
    case 'ask':
    case 'answer':
    case 'challenge':
      questions(g, i, choice)
      break
    case 'plan':
      debate(g, choices)
      break
    case 'ballot':
      vote(g, choices)
      break
    case 'commit':
    case 'encore':
      reserve(g, choices)
      break
    case 'boost':
      if (choice.key === 'again') {
        p.encores--
        g.queue.push(command('encore'))
      } else scheduleFlip(g)
      break
    case 'stake':
      for (const [id, c] of choices.entries())
        if (c) g.bids[0][id].wager = c.cards.map((card) => take(g.players[id], card))
      break
    case 'invest': {
      const entry = g.income.shift()
      if (choice.key === 'take') {
        p.score += entry.amount
        note(g, p.name + ' · ' + entry.reason + ' +' + entry.amount)
      } else {
        p.investment++
        note(
          g,
          p.name +
            ' 将「' +
            entry.reason +
            '」的 ' +
            entry.amount +
            ' 议点投入未来，第 ' +
            p.investment +
            ' 次。'
        )
      }
      break
    }
    case 'link':
      if (choice.key === 'link') {
        p.links--
        g.top = g.deck.pop()
        g.discard.push(g.top)
        note(g, p.name + ' 发动共联，公共牌为 ' + fullName(g.top) + '。')
        g.queue.unshift(command('drop', i), command('drop', 1 - i))
      }
      break
    case 'drop':
      if (choice.key === 'discard') {
        const id = choice.cards[0]
        g.discard.push(take(p, id))
        note(g, p.name + ' 共联弃掉 ' + fullName(id) + '。')
      }
      break
    case 'recover':
      if (choice.key === 'take') {
        p.recovers--
        for (const id of choice.cards) p.hand.push(extract(g.discard, id))
        note(g, p.name + ' 回收 ' + choice.cards.length + ' 张弃牌。')
      }
      break
    case 'browse':
      chooseRefill(g, choices)
      break
    case 'review':
      g.history.push({
        round: g.round,
        hands: g.hands,
        lines: g.lines,
        scores: g.players.map((p) => (g.cfg.n === 2 ? p.score : p.shownScore)),
      })
      g.round++
      nextRound(g)
      return
    default:
      throw new Error('议事阶段错位')
  }
  advance(g)
}

export function verdict(players) {
  const peak = Math.max(...players.map((p) => p.score))
  const list = indices(players.length)
  const leaders = list.filter((i) => players[i].score === peak)
  if (leaders.length > 1) return { winners: list, why: '最高议点并列，全桌共同胜出。' }
  if (players.length === 2) return { winners: leaders, why: '按总议点裁定。' }
  const first = players[leaders[0]],
    half = players.length / 2
  const sameJob = players.filter((p) => p.job === first.job && p.side === first.side).length
  const winners = list.filter(
    (i) =>
      i === leaders[0] ||
      (sameJob <= half && players[i].side === first.side) ||
      (sameJob >= half && players[i].side !== first.side && players[i].job === first.job)
  )
  return {
    winners,
    why:
      first.name +
      '独占第一。同方同职业共 ' +
      sameJob +
      ' 人，' +
      (sameJob < half
        ? '同阵营共享胜利。'
        : sameJob === half
          ? '同阵营及对方同职业者共享胜利。'
          : '异阵营同职业者分享胜利。'),
  }
}

function finish(g, reason, forced = null) {
  const result = verdict(g.players)
  g.winners = forced ?? result.winners
  g.reason = reason + '。' + (forced ? '由投资规则裁定。' : result.why)
  g.phase = 'done'
  g.tick++
  g.waiting = []
  g.choices = []
  g.queue = []
  for (const p of g.players) {
    p.requests = []
    p.shownScore = p.score
  }
  if (g.cfg.n > 2)
    note(
      g,
      '身份揭晓 · ' + g.players.map((p) => p.name + ' ' + SIDES[p.side] + JOBS[p.job]).join(' ／ ')
    )
  note(g, g.reason)
}

function reviewOrFinish(g) {
  if (g.cfg.n > 2 && g.cfg.reveal && g.round % g.cfg.reveal === 0) {
    for (const p of g.players) p.shownScore = p.score
    note(g, '公开议点 · ' + g.players.map((p) => p.score).join(' / '))
  }
  if (g.snatch && g.players.some((p) => p.hand.length < 4)) {
    const [a, b] = g.players
    ;[a.score, b.score] = [b.score, a.score]
    return finish(g, '同夺后未能补满，交换议点')
  }
  if (has(g, 'return') && g.players.some((p) => p.score >= g.cfg.target))
    return finish(g, '达到回归目标')
  if (g.empty >= 4) return finish(g, '累计四次全体不扣')
  if (g.round >= g.cfg.rounds) return finish(g, '议程已满')
  const deal = g.cfg.n === 2 ? 4 : 2
  if (
    g.players.some((p) => !p.hand.length) ||
    (!g.deck.length && g.players.every((p) => p.hand.length < deal))
  )
    return finish(g, '牌库耗尽')
  stage(g, 'review', readyForAll(g))
}

function advance(g) {
  while (g.phase !== 'done') {
    if (has(g, 'invest') && g.players.reduce((n, p) => n + p.investment, 0) <= g.round) {
      const who = seats(g).filter((i) => g.players[i].investment >= 8)
      if (who.length) return finish(g, '投资满足八次门槛', who)
    }
    if (g.income.length) return stage(g, 'invest', [g.income[0].seat])
    if (!g.queue.length) return reviewOrFinish(g)
    const { type, who } = g.queue.shift()
    if (type === 'stake')
      return stage(
        g,
        type,
        seats(g).filter((i) => g.players[i].hand.length)
      )
    if (type === 'flip') {
      flipHand(g)
      g.queue.unshift(command(g.bids.length ? 'flip' : 'after'))
      continue
    }
    if (type === 'after') {
      if (g.snatch) {
        for (const p of g.players) {
          g.discard.push(...p.hand)
          p.hand = []
          p.seen = []
        }
        note(g, '同夺 · 全体弃去余牌。')
      }
      if (
        has(g, 'link') &&
        !g.emptyPass &&
        g.deck.length &&
        g.players[redSeat(g)].links &&
        g.players.some((p) => p.hand.length)
      ) {
        g.queue.push(command('link', redSeat(g)))
      }
      g.queue.push(command('refill'))
      continue
    }
    if (type === 'drop' && !g.players[who].hand.length) continue
    if (type === 'refill') {
      if (has(g, 'return') && g.round % 4 === 0) {
        g.deck = mixed(g, g.deck.concat(g.discard))
        g.discard = []
        note(g, '回归 · 弃牌已洗回牌库。')
      }
      if (g.emptyPass) continue
      if (has(g, 'invest'))
        for (const pos of seats(g)) {
          const p = g.players[pos]
          if (p.investment >= 6 && p.recovers && p.hand.length < 4)
            g.queue.push(command('recover', pos))
        }
      if (g.clash) g.queue.push(command('browse'))
      g.queue.push(command('deal'))
      continue
    }
    if (type === 'recover' && !g.discard.length) continue
    if (type === 'browse') {
      const need = seats(g).filter((i) => g.players[i].hand.length < 4)
      if (g.deck.length && need.length) return stage(g, type, need)
      g.deck = mixed(g, g.deck)
      continue
    }
    if (type === 'deal') {
      if (g.cfg.n === 2) {
        for (const p of g.players) draw(g, p, 4 - p.hand.length)
      } else {
        const start = integer(g, g.cfg.n)
        for (const i of seats(g)) {
          const p = g.players[(i + start) % g.cfg.n]
          draw(g, p, 2 - p.hand.length)
        }
      }
      continue
    }
    return stage(g, type, who === null ? readyForAll(g) : [who])
  }
}

// 选择先封存。全部应答到齐才同时移牌，避免后提交者推断先手的选择。
export function play(g, i, cmd, tick = g.tick) {
  if (g.phase === 'done' || tick !== g.tick || !within(i, 0, g.cfg.n - 1) || !record(cmd))
    return false
  if (['offer', 'answerOffer', 'cite'].includes(cmd.key)) return negotiate(g, i, cmd)
  if (!accepts(g, i, cmd)) return false
  if (cmd.key === 'redraw') {
    const p = g.players[i],
      n = p.hand.length
    p.rerolled = true
    g.discard.push(...p.hand)
    p.hand = []
    p.seen = []
    p.public = []
    for (const person of g.players) {
      person.known = person.known.filter((entry) => entry.seat !== i)
      person.claims = person.claims.filter((entry) => entry.seat !== i)
    }
    draw(g, p, n)
    g.tick++
    note(g, p.name + ' 使用复核令，重新领取 ' + n + ' 张手牌。')
    return true
  }
  g.choices[i] = { key: cmd.key, cards: cmd.cards.slice() }
  g.waiting = g.waiting.filter((pos) => pos !== i)
  if (!g.waiting.length) processPhase(g)
  return true
}

export function moveBot(g, i) {
  if (!g.waiting.includes(i)) return false
  const v = view(g, i, true)
  const input = decide(v, () => random(g))
  if (!input || !play(g, i, input)) throw new Error('议员无法提交 ' + g.phase + ' 行动')
  return true
}

export function pump(g) {
  // 通常在首次遇到真人时停下。全议员观摩局最多十六轮。
  for (let step = 0; step < 4000; step++) {
    // 等收到本阶段全部真人答复再推进议员。这样签约能影响本轮决策，未揭示的选择仍不进入电脑视图。
    if (g.waiting.some((i) => !g.players[i].robot)) return g
    const i = g.waiting.find((n) => g.players[n].robot)
    if (i == null) return g
    moveBot(g, i)
  }
  throw new Error('议事推进超出预期次数')
}
