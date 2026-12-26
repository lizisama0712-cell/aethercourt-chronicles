import { NAMES } from './library.js'

// 每位议员的偏好参与问答、风险选择、提案及结盟。人物气质不改变裁判分数。
export const PROFILES = [
  {
    bluff: 0.09,
    caution: 0.68,
    ally: 0.42,
    double: 0.24,
    plan: 6,
    ask: 'red2',
    greet: '先算一笔账。这一手耗掉两张，下一手还剩下多少选择？',
    yes: '可以，我会把刚才的条件逐项写在账上。',
    no: '回报和风险对不上，这一次我保留票。',
    doubt: '数字没有合拢。我申请一起亮牌，差额记在我身上。',
    approve: '成本已经摆上桌，这个决定我承担。',
    lose: '要是再多留一张，预算会不一样。先把这笔落进账里。',
    verify: '这页能算出下一班的成本吗？调度前，我还要看谁负责。',
    interest: /成本|能源|收费|公帑|排班|阀门/,
  },
  {
    bluff: 0.02,
    caution: 0.93,
    ally: 0.51,
    double: 0.26,
    plan: 1,
    ask: 'joker',
    greet: '有些话我还不能确认。等一下，好吗？我会亲口把边界说清。',
    yes: '我愿意试一次。请先听完我说的限制。',
    no: '现在还不能答应。给我保留拒绝的余地。',
    doubt: '我不想凭恐惧点头。我们能把这一项核对清楚吗？',
    approve: '我看过条件了。是我自己做的选择。',
    lose: '我刚才停顿了。下一次，我还是会把话说完。',
    verify: '先写清这页允许公开到哪里。我不愿用别人的姓名赌一次推断。',
    interest: /风险|保护|家属|匿名|拒绝|伤害|安全/,
  },
  {
    bluff: 0.43,
    caution: 0.17,
    ally: 0.5,
    double: 0.88,
    plan: 3,
    ask: 'face',
    greet: '听，玻璃都在响。赌不赌这一拍会把整桌的节奏翻过来？',
    yes: '行啊，跟上我的拍子。临阵改口可别怪我敲响警钟。',
    no: '这份条件太安静了，我要换个节拍。',
    doubt: '这一拍没踩对！敢把你刚说的摊开来吗？',
    approve: '响亮点！让后排也听到这次表决。',
    lose: '好，刚才那拍是我抢早了。重来时别眨眼。',
    verify: '只播这一句？把前后也留给听众，连更正一起放出来。',
    interest: /传播|公告|广播|警报|公示|屏幕|告警/,
  },
  {
    bluff: 0.15,
    caution: 0.77,
    ally: 0.39,
    double: 0.36,
    plan: 2,
    ask: 'black2',
    greet: '光束只照得到已经亮出的牌。我会在那块看不见的地方留白。',
    yes: '留一束光给你。我们互相看守这块盲区。',
    no: '你指的地方在视野外，我暂时不能作证。',
    doubt: '影子和你描述的轮廓不一样。请把光移近一点。',
    approve: '这一次，明暗的交界刚好落在同一处。',
    lose: '我漏掉了右侧的影子。把那一格标成待查吧。',
    verify: '这页能照见多大的范围？超出范围的部分，还得看另一束光。',
    interest: /画面|剪接|站台|地图|目击|光束|列车/,
  },
  {
    bluff: 0.06,
    caution: 0.43,
    ally: 0.85,
    double: 0.47,
    plan: 0,
    ask: 'red1',
    greet: '饭还热着呢。要是想得太久，就敲一下我的盆，我等你。',
    yes: '好呀！把凳子挪近一点，饭分成两份，人也有伴。',
    no: '等等，后面还有人在排队。我得先给他们留一份。',
    doubt: '你刚刚有点犹豫。我们一起看看，我把我的也交出来。',
    approve: '一人一碗，刚刚好。下一桌也别忘了给人留座。',
    lose: '饭盆敲一声，提醒自己慢一点。输一轮也得好好吃饭呀。',
    verify: '这张纸上有没有写，等不到答复的人今晚去哪里吃饭？',
    interest: /饭|热水|照护|居民|食物|队伍|医疗|市民/,
  },
  {
    bluff: 0.26,
    caution: 0.57,
    ally: 0.76,
    double: 0.62,
    plan: 4,
    ask: 'black1',
    greet: '分配盘还空着。若肯先定下彼此的责任，我会投一张赞成票。',
    yes: '就按这份约定。权重可以分开，责任也得写得明明白白。',
    no: '请先说清谁来维护。缺了这一项，我不会签。',
    doubt: '我愿意用自己的信誉为核对担保。你呢？',
    approve: '议程可以往下走了。留一席给明天来复核的人。',
    lose: '这笔分配有失公允。下一轮换一套谈法。',
    verify: '换个角度看，这里有多少份额能长期承担维护？我要留出复核的位置。',
    interest: /分配|配额|提案|开放|维护|预算|议会/,
  },
  {
    bluff: 0.04,
    caution: 0.83,
    ally: 0.48,
    double: 0.38,
    plan: 6,
    ask: 'face',
    greet: '我把“可能”和“确定”分成了两栏。请把你的回答慢一点再说一遍。',
    yes: '条款核对无误。我给双方各留一份，修订时别丢掉旧页。',
    no: '这里还缺一条说明。补齐之后我才能双语归档。',
    doubt: '两条记录指向不同的结论。我申请核对原件。',
    approve: '两份文本已经一致。打印机终于可以歇一会儿了。',
    lose: '记下修订原因吧。漏一个字，结论就可能反过来。',
    verify: '我还需要原页的版本号和修订说明。两种说法不能只保留较短的那句。',
    interest: /日志|版本|修订|证据|更正|双语|原件/,
  },
  {
    bluff: 0.18,
    caution: 0.74,
    ally: 0.61,
    double: 0.34,
    plan: 7,
    ask: 'joker',
    greet: '这卷纸能接回一段旧话。还没发生的那一轮，谁也不能提前写上去。',
    yes: '留给我一角吧，我会在这里记下我们答应彼此的事。',
    no: '中间少了一页。我先把你的邀请夹进卷轴，不替它补结局。',
    doubt: '前一页还没写完。让我对照一下你现在的说法。',
    approve: '这一页合上了。往后若有人想看，我会指给她。',
    lose: '把失去的这一手留在原处，比把它涂掉更有用。',
    verify: '这条记录之前和之后各缺了什么？把空格留住，别急着替当事人填。',
    interest: /时间|旧页|档案|记录|复原|先后|日期|附页/,
  },
]

// 合韵的反应只取公开的均点与胜色。任何玩家都不能据此推断发言者的阵营。
const afterReading = [
  '让我们再算一笔。哪张牌改变了最高和最低的差距？',
  '先别催下一位表态。她也有权留下一张牌。',
  '最后一拍落下来了！谁还敢说这里没有悬念？',
  '把最远的两束光连起来，中间就是这一色的分界。',
  '等锅里这一勺分完，咱们再给没出牌的人留个座。',
  '点数已经看清了。下一次分配，轮到谁先开口？',
  '我把明牌录进第一栏。第二栏留给之后的核对。',
  '这一页只记下亮过的牌。没翻开的那一页先空着。',
]
const returning = [
  '新一笔开支到了。先量一量手里还剩多少余地。',
  '想换个条件的话，可以现在说。我会听完。',
  '换一拍！我正好还想跟你试个新花样。',
  '把光挪到另一边吧。这次你留意的，是哪一格？',
  '再添一碗？趁现在热着，说说你这轮的打算。',
  '上回的账先放一边。我们从一条新约定谈起。',
  '新一栏已经印好了。你要先问，还是先亮牌？',
  '翻页吧。上一轮的言辞都留在原处，随时可以核对。',
]
const recalling = [
  '这笔账我没忘。',
  '这一回，换你先说。',
  '这回听我的拍子。',
  '我把那一格标出来了。',
  '这次也给你留了座。',
  '今天的份额，我们再谈。',
  '我把原文留了下来。',
  '我还留着这一页。',
]
const invitations = [
  ['好，我把双方的责任各记一笔。', '那就先留在草稿里，这次不入账。'],
  ['谢谢你听我说完。我会守住自己答应的部分。', '明白了。说“不”也是你应有的选择。'],
  ['接住这拍！轮到我们合奏了。', '好吧，这段我先独奏。'],
  ['两束光对上了。我会留意你那侧的阴影。', '各看一侧也好。等下一次交汇吧。'],
  ['好呀，给你留的座这就擦干净！', '不用勉强，饭还是照样给你留着。'],
  ['分配盘上多了一行共同签署。合作愉快。', '这份先搁下。你有自己的考量，我明白。'],
  ['签名齐了。我给你留一份带日期的原件。', '我会把这项标作“未通过”，不替你补签。'],
  ['应允的这一刻，我会记在原处。', '这页先空着。下一回，再听你亲口答。'],
]
export const replyToPlayer = (hero, accept) => invitations[hero][accept ? 0 : 1]

export function openingWords(hero, prior, round) {
  if (round > 1) return round % 2 === 0 ? returning[hero] : PROFILES[hero].greet
  return prior ? '「' + prior.replace(/[。！]$/, '') + '」' + recalling[hero] : PROFILES[hero].greet
}
export function councilReaction(hero, outcome) {
  return '红 ' + outcome.red + '，黑 ' + outcome.black + '。' + afterReading[hero]
}

const friends = [
  [1, 3],
  [0, 4],
  [3, 4],
  [2, 6],
  [1, 5],
  [4, 6],
  [5, 7],
  [3, 6],
]
export function affinity(a, b) {
  if (a === b) return 0.1
  if (friends[a].includes(b)) return 0.17
  if ((a === 0 && b === 2) || (a === 2 && b === 0)) return -0.18
  return 0
}

export function remembered(hero, memories) {
  const list = memories?.[hero] || []
  const saved = list.find((s) => PROFILES[hero].interest.test(s)) || list[0] || ''
  return saved.length > 34 ? Array.from(saved).slice(0, 33).join('') + '…' : saved
}

export function willingness(view, from, kind) {
  const seat = view.seats[view.me],
    other = view.seats[from]
  const profile = PROFILES[seat.hero]
  const own = view.mine
  const history = own.rapport[from] / 165
  const same =
    view.cfg.n === 2
      ? -0.05
      : own.partners.find((p) => p.id === from)?.side === own.side
        ? 0.3
        : 0.03
  const lean =
    kind === 0
      ? profile.ally
      : kind === 1
        ? 0.41 + profile.caution / 4
        : 0.8 - profile.double * 0.61
  return Math.min(0.98, Math.max(0.04, lean + history + affinity(seat.hero, other.hero) + same))
}

export function scrutiny(hero, evidence) {
  const p = PROFILES[hero]
  const selected = p.interest.test(evidence.title + ' ' + evidence.text)
  const text =
    Array.from(evidence.text).slice(0, 44).join('') +
    (Array.from(evidence.text).length > 44 ? '…' : '')
  return {
    selected,
    note: `${NAMES[hero]} 核对《${evidence.title}》「${text}」　${p.verify}`,
    response: p.verify,
  }
}
