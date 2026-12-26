import { clamp } from './cast.js'
// 一回合 30 秒。所有可行动作和禁用原因由同一个函数给出。
export function newCrisis(hard = false) {
  return {
    hard,
    step: 0,
    cell: hard ? 7 : 10,
    phase: 0,
    train: 2,
    west: 30,
    bridge: false,
    engine: true,
    checked: false,
    coordinated: false,
    warm: false,
    supply: false,
    public: false,
    stamp: 0,
    commands: [],
    notes: [],
    ended: '',
  }
}
export function stormCost(a) {
  return 1 + (a.engine ? 1 : 0) + (a.step === 5 || a.step === 10 ? 2 : 0)
}
export function orders(a) {
  const cool = Math.max(0, a.stamp + 4 - a.step)
  return [
    ['stop', 0, '停下神谕引擎', '每步不再额外耗电，回收 3 格', a.engine ? '' : '引擎已停'],
    ['train', 3, '查验南侧车厢', '两岗交叉确认，逐列清空', a.train ? '' : '已全部清空'],
    ['bridge', 7, '复核旧桥修订', '确认限重，开放西侧步行通道', a.bridge ? '旧桥已开放' : ''],
    ['power', 5, '暂停商业线', '保留医院和应急通信，补充 7 格', a.supply ? '已切换线路' : ''],
    ['warn', 2, '沿线广播', '西侧每步可多撤离两组，耗电 1 格', a.coordinated ? '已接通沿线' : ''],
    [
      'warm',
      4,
      '送饭与敲盆引路',
      '恢复候车区士气，额外引导两组',
      a.warm ? '已分饭' : !a.bridge ? '等待旧桥复核' : a.west === 0 ? '已撤完' : '',
    ],
    [
      'move',
      2,
      '西侧分组过桥',
      '禁带重物，两人一组，每步转移 ' + (a.coordinated ? 7 : 5) + ' 组',
      !a.bridge ? '先复核旧桥' : !a.west ? '已全部撤离' : '',
    ],
    [
      'record',
      6,
      '公布指令与日志',
      '补齐四区值班回执，开放公众核对',
      a.public ? '日志已公示' : a.train ? '南车未空' : '',
    ],
    [
      'read',
      1,
      '判断第二环压力',
      '灯墟复核幅度与压力，保留原读数',
      a.phase !== 1
        ? '只在第一环降载后'
        : a.checked
          ? '已通过复核'
          : cool
            ? '还要稳定 ' + cool * 30 + ' 秒'
            : '',
    ],
    [
      'release',
      0,
      '第' + ['一', '二', '三', '四'][Math.min(3, a.phase)] + '环降载',
      '按顺序下达指令，回收 1 格',
      a.engine
        ? '神谕引擎仍在运行'
        : a.train
          ? '南车未空'
          : !a.public
            ? '先向全城公示'
            : a.phase === 1 && !a.checked
              ? '待压力复核'
              : a.phase === 2 && a.west
                ? '西侧仍有人'
                : '',
    ],
    ['hold', 1, '保持监视', '经过 30 秒，一切设备照常耗能', ''],
  ].map(([id, who, name, desc, why]) => ({
    id,
    who,
    name,
    desc,
    why: a.ended ? '本次演习已结束' : why,
  }))
}
export const limit = (a) => (a.hard ? 14 : 17)
export function crisisStep(a, id) {
  const order = orders(a).find((item) => item.id === id)
  if (!order || order.why) return false
  a.cell -= stormCost(a)
  a.step++
  let note = order.name
  switch (id) {
    case 'stop':
      a.engine = false
      a.cell += 3
      break
    case 'train':
      a.train--
      note += a.train ? '，仍有一列待查。' : '，南侧清空，两名确认人已签字。'
      break
    case 'bridge':
      a.bridge = true
      break
    case 'power':
      a.supply = true
      a.cell += 7
      break
    case 'warn':
      a.coordinated = true
      a.cell--
      break
    case 'warm':
      a.warm = true
      a.west = Math.max(0, a.west - 4)
      break
    case 'move':
      a.west = Math.max(0, a.west - (a.coordinated ? 14 : 10))
      note += '，尚余 ' + a.west + ' 人。'
      break
    case 'record':
      a.public = true
      break
    case 'read':
      a.checked = true
      note += '，振幅下降，可以执行。'
      break
    case 'release':
      a.phase++
      a.cell++
      if (a.phase === 1) a.stamp = a.step
      break
  }
  a.commands.push(id)
  a.notes.unshift(note)
  if (a.cell < 0) a.ended = 'blackout'
  else if (a.phase === 4) a.ended = 'landed'
  else if (a.step >= limit(a)) a.ended = 'late'
  return true
}
export const service = ['东环交通', '旧区供热', '学馆与诊所']
export const weeks = [
  {
    title: '开闸试行',
    who: '旧区锅炉工 · 肖伯',
    text: '“地暖管埋在街下，大家看不见。机器一停，半条街的热水都要靠烧。”',
    loss: [9, 17, 8],
    policies: [
      ['先修入户阀', '旧区供热立刻恢复 12 点。拨出 5 公帑。', [0, 12, 0], [2, 0, 0, -5]],
      ['按户错峰', '延缓峰值，先为夜班供暖。能源 +7，秩序 −4。', [0, 4, 0], [0, 7, -4, 0]],
    ],
  },
  {
    title: '清晨的车票',
    who: '赶考学生 · 唐宜',
    text: '“加开一班慢车吧。多停两站，山坡上的孩子才能跟上。”',
    loss: [18, 7, 9],
    policies: [
      ['增开慢车', '交通 +13，能源 −7，民心 +4。', [13, 0, 0], [4, -7, 0, 0]],
      ['推迟开考', '给学生多留一刻钟。学馆 +6，秩序 −3，公帑 +3。', [0, 0, 6], [0, 0, -3, 3]],
    ],
  },
  {
    title: '药房的纸条',
    who: '夜班护士 · 阿珍',
    text: '“诊所的查询机每晚都排队。有人只是想知道，明天还能不能来换药。”',
    loss: [7, 10, 19],
    policies: [
      ['保留人工窗', '学馆与诊所 +10，秩序 +2，公帑 −6。', [0, 0, 10], [0, 0, 2, -6]],
      ['让渡商铺配额', '学馆与诊所 +7，能源 +6，民心 −4。', [0, 0, 7], [-4, 6, 0, 0]],
    ],
  },
  {
    title: '大雾封港',
    who: '摆渡人 · 简叔',
    text: '“船不靠岸，换班的人可以搭车。可那批新锅炉的零件，夜里该往哪里放？”',
    loss: [15, 14, 8],
    policies: [
      ['租下干库', '保护供热零件。供热 +8，公帑 −4，秩序 +3。', [0, 8, 0], [0, 0, 3, -4]],
      ['空轨先运货', '交通 −6，供热 +11，能源 −3。', [-6, 11, 0], [0, -3, 0, 0]],
    ],
  },
  {
    title: '蓝灯节',
    who: '玻璃摊主 · 梨梨',
    text: '“少亮一排灯就要少收一成货款。今晚的街市还办不办？”',
    loss: [8, 16, 11],
    policies: [
      ['节庆照常', '商税补充公帑 +10，能源 −10，民心 +4。', [0, -4, 0], [4, -10, 0, 10]],
      ['半街熄灯', '保留换乘与急诊灯。能源 +5，公帑 +2，民心 −4。', [2, 0, 4], [-4, 5, 0, 2]],
    ],
  },
  {
    title: '公开复核日',
    who: '市政书记员 · 柏秋',
    text: '“让每一笔钱都找得到下一班经手人。有些人还在等我们第一周答应的复查。”',
    loss: [12, 13, 14],
    policies: [
      ['公开原始账册', '民心 +7，公帑 −6，占用学馆场地 4 点。', [0, 0, -4], [7, 0, 0, -6]],
      ['街区抽查', '秩序 +5，公帑 −2。未被抽到的街区仍可申诉。', [2, 2, 2], [0, 0, 5, -2]],
    ],
  },
]
const axes = ['trust', 'power', 'order', 'credit']
export function newTerm(city) {
  const initial = axes.map((k) => clamp(Math.round(46 + (city[k] - 50) * 0.36), 32, 65))
  return {
    week: 0,
    district: [50, 50, 50],
    budget: [0, 0, 0],
    rule: -1,
    funds: initial,
    first: [...initial],
    reserve: 0,
    history: [],
    end: '',
  }
}
export const cash = (q) => Math.max(0, Math.min(9, Math.floor(q.funds[3] / 9) + 2)) + q.reserve
export const surplus = (q) => cash(q) - q.budget.reduce((x, y) => x + y, 0)
export function forecast(q) {
  if (q.rule < 0 || q.end) return null
  const w = weeks[q.week]
  const [choice, , extra, costs] = w.policies[q.rule]
  const spent = cash(q) - surplus(q)
  const district = q.district.map((v, i) =>
    clamp(
      v - w.loss[i] + Math.min(q.budget[i], 3) * 5 + Math.max(0, q.budget[i] - 3) * 2 + extra[i]
    )
  )
  const bottom = Math.min(...district)
  const reserve = Math.min(2, surplus(q))
  const auto = [
    bottom < 30 ? -9 : bottom > 49 ? 4 : 0,
    6 - spent,
    Math.max(...district) - bottom > 28 ? -6 : 2,
    6 - spent + Math.max(0, surplus(q) - reserve),
  ]
  const funds = q.funds.map((v, i) => clamp(v + costs[i] + auto[i]))
  const end =
    bottom < 15 || Math.min(...funds) === 0
      ? 'failed'
      : q.week === 5
        ? bottom >= 34 && Math.min(...funds) >= 20
          ? 'ratified'
          : 'review'
        : ''
  return { district, choice, funds, reserve, end, budget: [...q.budget], week: q.week }
}
export function sign(q) {
  const next = forecast(q)
  if (!next || surplus(q) < 0) return false
  q.history.push(next)
  Object.assign(q, {
    district: next.district,
    funds: next.funds,
    week: q.week + 1,
    reserve: next.reserve,
    end: next.end,
    rule: -1,
    budget: [0, 0, 0],
  })
  return true
}
export const toCity = (deltas) => Object.fromEntries(axes.map((k, i) => [k, deltas[i]]))
