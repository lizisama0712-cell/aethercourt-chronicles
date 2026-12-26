// 全部规则名和引导只依赖数据。裁判、设置页与复盘页共用这些定义。
export const NAMES = ['灰数', '灯墟', '狂燧', '极墨', '蔚湛思', '余千询', '智乐美', '宛暗慧']
export const COUNTS = [2, 4, 6, 8, 10, 12]
export const LEVELS = ['初识', '推敲', '深思']
export const SIDES = ['红方', '黑方']
export const JOBS = ['执行官', '参议员']
export const TITLES = {
  classic: '经典对议',
  custom: '自定义议会',
  endless: '无尽议会',
  online: '多人议会',
  replay: '观战与复盘',
}

export const BASE = {
  plain: ['纯净议事', '按原花色和点数裁定。起手四张，每次暗扣一至两张。'],
  court: ['除尊', 'J、Q、K 均视作对应颜色的王，计零点，也参与翻转。'],
  pass: ['空覆', '每席三次机会不出牌。双方都空覆时各得一分，本轮不补牌。'],
  snatch: ['同夺', '双方有同花色或同有效点数的牌，就弃掉全体余牌。补不满时交换总分并结束。'],
  die: ['引骰', '每席可掷骰三次，每次占一张牌位。头两掷决定颜色和花色，第三掷翻倍计点。'],
  coin: ['转币', '每席可用三次。钱币占一张牌位，不参与均点，按一张王翻转胜方。'],
  binary: ['求同', '非王牌只看奇偶，奇数计一点，偶数计零点。'],
  tide: ['积变', '每逢偶数轮切换所有牌色。非王牌点数加轮数后取除以 13 的余数。'],
}

export const EXTRAS = {
  ask: ['互问', '轮流问一句，允许虚张声势。质疑会公开双方整手牌，猜对得一分，猜错对方得一分。'],
  show: ['明察', '每轮各亮至少一张新手牌，没有新牌时可重亮。全亮额外得一分。'],
  again: ['连辩', '红席可要求再暗扣一手，分别裁定。每席三次，第二手不计牌注。'],
  bet: ['牌注', '另押零至两张手牌，不参与均点。首手胜者加得双方总押牌数。'],
  invest: [
    '增益投资',
    '可放弃一次收益换一次投资。2 次均点加一，4 次胜分加一，6 次可从弃牌取牌两轮。8 次且全桌投资总数不超过轮数时胜出。',
  ],
  link: ['共联', '红席每局可发动三次。公开顶牌，红黑依次可弃同花色或同原点牌。'],
  browse: [
    '共览',
    '两色均点相等时明置牌库，各自暗选补牌。选中同一张时双方各得一分并弃掉冲突牌，重选。',
  ],
  gift: ['巧礼', '己方均点不低于当前轮数，或不高于自己的余牌张数，另得一分。'],
  color: ['调色', '原点数与本轮轮数奇偶不同时翻转牌色。'],
  invert: ['反述', '轮次和原点数分别满足选定的奇偶条件时，有效点数变为相反数。'],
  return: ['回归', '每四轮洗回弃牌。达到目标议点或轮次上限时结算。'],
}

export const POLICIES = [
  ['底牌交易', '双方随机交换等量手牌。', '每席随机交一张手牌给下家。'],
  ['临界宣告', '同时公开各自最高或最低的牌。', '只向下家展示一张最高或最低的牌。'],
  ['换位思考', '抽两种原点数，互换计分值。'],
  ['物极必反', '本轮只出现一种颜色且分出胜负时，再反转胜负一次。'],
  ['局部微操', '按奇偶反向加减一点，王仍为零。'],
  ['定向调节', '抽定一种牌类换走，补牌后不重复检查。', '抽定一种花色换走，补牌后不重复检查。'],
  ['互通有无', '公开双方一项手牌统计。', '公开各席开轮时的红牌数量。'],
  ['低位妥协', '改为向下取整或由小均点获胜。', '合议点改为向下取整，大者仍胜。'],
  ['风云突变', '交换阵营、混合重发或临时增加一项扩展。', '混合重发所有手牌，身份和积分照旧。'],
]
export const VARIANTS = [
  ['原谱', '只看最高与最低点的平均，向上取整。'],
  ['同音共鸣', '同色非王牌原点数有重复时，该色合议点加一。'],
  ['独奏返场', '某色仅亮出一张牌且这张牌不是王，该色合议点加一。'],
]

export const PROMISES = [
  ['互认同盟', '结盟后互相告知当前阵营。密议期内承诺不倒戈，违约会影响关系。'],
  ['交换线索', '提出以自己一张手牌换看对方一张，双方同意才展示，牌仍留在手中。'],
  ['约定留力', '约定本轮首手最多扣一张牌。毁约会损害双方关系。'],
]

export const PRESETS = {
  learn: ['初访圣阁', '三轮纯净议事，适合第一次上桌。'],
  debate: ['真伪之间', '五轮互问。敢不敢为一句回答亮出整手牌？'],
  circles: ['风华合韵', '六席，两种职业，秘密阵营与九项提案。'],
}

export function preset(key = 'learn') {
  return {
    n: key === 'circles' ? 6 : 2,
    rounds: key === 'learn' ? 3 : key === 'debate' ? 5 : 6,
    level: key === 'learn' ? 0 : 1,
    base: 'plain',
    extras: key === 'debate' ? ['ask'] : [],
    policy: -1,
    target: 12,
    roundParity: 1,
    cardParity: 1,
    variant: 0,
    reveal: 3,
  }
}

export const within = (num, a, b) => Number.isInteger(num) && num >= a && num <= b
export const record = (obj) => !!obj && typeof obj === 'object' && !Array.isArray(obj)

export function validConfig(c) {
  return (
    record(c) &&
    Object.keys(c).length === Object.keys(preset()).length &&
    COUNTS.includes(c.n) &&
    within(c.rounds, 1, 16) &&
    within(c.level, 0, 2) &&
    typeof c.base === 'string' &&
    Object.hasOwn(BASE, c.base) &&
    Array.isArray(c.extras) &&
    c.extras.length <= Object.keys(EXTRAS).length &&
    c.extras.every((k) => typeof k === 'string' && Object.hasOwn(EXTRAS, k)) &&
    new Set(c.extras).size === c.extras.length &&
    within(c.policy, -2, 8) &&
    within(c.target, 1, 50) &&
    within(c.roundParity, 0, 1) &&
    within(c.cardParity, 0, 1) &&
    within(c.variant, 0, 2) &&
    within(c.reveal, 0, 16)
  )
}

export function shortRules(c) {
  return c.n > 2
    ? '风华合韵 · ' + c.n + ' 席 · ' + VARIANTS[c.variant][0]
    : [
        BASE[c.base][0],
        ...c.extras.map((k) => EXTRAS[k][0]),
        c.policy === -2 ? '随机方针' : POLICIES[c.policy]?.[0],
      ]
        .filter(Boolean)
        .join(' · ')
}

export const MISSIONS = [
  ['灯塔值守', '优先保留余牌，用单牌赢下一手。'],
  ['边界答卷', '在互问质疑中得分，或履行一次留力约定。'],
  ['叫醒全城', '扣出两张，或在合韵中参与提案。'],
  ['四束光', '让红黑两色同场出现，并且己方胜出。'],
  ['分饭时间', '与其他人达成约定，或促成一次平局。'],
  ['共同公约', '达成约定，或使自己的提案通过。'],
  ['校订条目', '如实回答、交换线索或请人复核一份档案证据。'],
  ['失落的页码', '在第二轮或之后取胜，或取得交换线索。'],
]

export const RUN_BOONS = [
  ['观测镜', '下一桌每轮开局，查看对方一张随机手牌。'],
  ['热饭一碗', '花费三分恢复一点士气，至多三点。'],
  ['复核令', '下一桌每轮可要求重发自己的全部手牌一次。'],
  ['协作札', '下一桌对手更愿意接受约定，开局好感提高二十五点。'],
]

export function challenge(step) {
  const c = preset('learn')
  c.rounds = 3 + Math.min(2, Math.floor((step - 1) / 4))
  c.level = Math.min(2, Math.floor(step / 3))
  const bases = ['plain', 'plain', 'court', 'die', 'coin', 'pass', 'snatch', 'binary', 'tide']
  c.base = bases[(step - 1) % bases.length]
  if (step > 1)
    c.extras.push(
      ['ask', 'show', 'bet', 'color', 'again', 'gift', 'invert', 'link', 'browse'][(step - 2) % 9]
    )
  if (step > 5) c.policy = (step + Math.floor(step / 9) * 5) % 9
  return c
}

export function compact(text, max = 40) {
  return typeof text === 'string'
    ? Array.from(
        text
          .normalize('NFC')
          .replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, ' ')
          .replace(/\s+/g, ' ')
          .trim()
      )
        .slice(0, max)
        .join('')
    : ''
}

export function pickRoster(n, hero, rival, names = []) {
  const rest = NAMES.map((_, i) => i).filter((i) => i !== hero && i !== rival)
  const ids = [hero, rival, ...rest]
  return Array.from({ length: n }, (_, i) => {
    const id = ids[i % 8]
    return {
      hero: id,
      name: names[i] ?? NAMES[id] + (i > 7 ? '·代席' : ''),
      robot: i >= Math.max(1, names.length),
    }
  })
}
