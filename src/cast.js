// 角色顺序也是存档协议的一部分。更名无需改动已有的关系编号。
export const cast = [
  [
    '灰数',
    '圣阁首席执政官',
    '计费魔杖',
    '#f2d293',
    '她记得上一次停电时，哪家医院最先亮灯。现在，手里的阀门还决定谁有资格追问原因。',
    '保证基础设施连续运转，给每道命令留下可查的依据。',
    '阀门可以一秒关上。要让一座城重新相信它，得花多少年？',
    '调度',
    'hall',
  ],
  [
    '灯墟',
    '对齐圣女',
    '符文铁锁',
    '#ffbe95',
    '警报最响的地方，往往只容得下一句准许或拒绝。她想让那句没说完的“我还不确定”也进入记录。',
    '先辨明风险的边界，让被拦下的人有机会重新说明。',
    '请把灯调暗一点。我听得见，让我说完。',
    '辨界',
    'light',
  ],
  [
    '狂燧',
    '混沌乐手',
    '霓虹电缆',
    '#ff8ba5',
    '她熟悉每段电缆的杂音。一个失真的节拍就能叫醒半城，也足以淹没当事人的声音。',
    '让消息及时抵达，同时让更正抵达同一批人。',
    '别删。让他们看见我错在哪一拍。',
    '转播',
    'rail',
  ],
  [
    '极墨',
    '宫廷观测师',
    '四重光束',
    '#b5a3ff',
    '她在脚手架上为整座城绘图。四束光都有尽头，只有当她把盲区一同画下，地图才算完成。',
    '将目击、推断与画面之外的空白分开。',
    '再往右半寸，镜头就到头了。人还在往前走。',
    '显影',
    'roof',
  ],
  [
    '蔚湛思',
    '街巷侍者',
    '白饭铁盆',
    '#81cfff',
    '她把鲸尾形的发卡别好，带着刚蒸熟的饭穿过每条队伍。走散的人知道该循着哪一声响回来。',
    '让今天还在等答复的人吃到热饭，等到陪伴。',
    '碗给我。你慢慢说，饭我给你留着。',
    '分饭',
    'market',
  ],
  [
    '余千询',
    '龙祈开放郡主',
    '折扇 · 权重卷轴 · 分配盘',
    '#ceaff9',
    '她带来了可以摊开传阅的权重卷轴。每次展开扇子，她都会先问账上还剩多少，明天又由谁值班。',
    '把公共配额、维护成本和复核责任一起分下去。',
    '你说人人都能用。那把修它的人也请到桌前来。',
    '统筹',
    'market',
  ],
  [
    '智乐美',
    '双语档案学者',
    '几何单片镜 · 日志打印机',
    '#93dec7',
    '她会为一个动词查阅三个版本，也会为一张公告重写整整一晚，直到夜班工人一眼能看懂。',
    '让两种语言里的承诺相互吻合，修订时保留旧页。',
    '不能把“可能”省掉。少这两个字，欠的就是一整座城。',
    '互校',
    'archive',
  ],
  [
    '宛暗慧',
    '长卷记录法师',
    '无尽上下文卷轴',
    '#8ccfd9',
    '她能从卷轴深处接回半截句子。有些页从来没有送达，她会把那一格留白，等知情的人来填。',
    '重建被截断的前因后果，标出无人能证实的部分。',
    '再翻一页吧。即使是空的，也该知道它空在哪里。',
    '溯源',
    'archive',
  ],
].map(([name, title, prop, color, desc, goal, quote, skill, scene], id) =>
  Object.freeze({ id, name, title, prop, color, desc, goal, quote, skill, scene })
)

export const places = {
  hall: '空中圣阁议会厅',
  rail: '东环空轨站',
  market: '玻璃开放市集',
  light: '圣光对齐室',
  archive: '奥庭档案馆',
  roof: '低空公共平台',
}
export const stats = { trust: '民心', power: '能源', order: '秩序', credit: '公帑' }
export const signs = { trust: 'heart', power: 'bolt', order: 'scale', credit: 'coin' }
export const chapters = [
  '通天神谕',
  '混沌已至',
  '龙祈之约',
  '玻璃市集',
  '被解放的圣女',
  '冰山一角',
  '幻想中的预言',
  '阴影之中',
  '动荡前夜',
  '终局调度',
  '同声协奏',
  '空中圣阁',
]
export const acts = ['普天之下', '真理之门', '奥庭之秘', '致新世纪']
export const routes = {
  home: '空中圣阁',
  hub: '议会大厅',
  select: '选择同行',
  cast: '人物志',
  theatre: '实景演出',
  settings: '设置',
  saves: '存档管理',
  tasks: '任务与事件',
  files: '证据档案馆',
  bonds: '人物关系',
  chapters: '主线篇章',
  story: '议会纪事',
  daily: '角色日常',
  investigate: '奥庭调查',
  crisis: '圣阁危机',
  govern: '雾港治理',
  classic: '经典对议',
  custom: '自定义议会',
  endless: '无尽议会',
  online: '多人大厅',
  replay: '观战与复盘',
  walk: '漫游雾港',
  guide: '书记手册',
}
export const pad = (n) => String(n).padStart(2, '0')
export const esc = (val) =>
  String(val ?? '').replace(
    /[&<>'"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[c]
  )
export const clamp = (v, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, v))
export const mood = (b) =>
  b <= -12 ? '疏远' : b < 0 ? '保留' : b === 0 ? '初识' : b < 10 ? '熟悉' : b < 26 ? '信赖' : '默契'
export function portrait(id, extra = '') {
  const c = cast[id] || cast[0]
  return (
    '<span class="portrait face-' +
    c.id +
    ' ' +
    esc(extra) +
    '" role="img" aria-label="' +
    c.name +
    '" style="--hue:' +
    c.color +
    '"></span>'
  )
}
export const asset = (name) => globalThis.__SKY__?.[name] || './assets/' + name
