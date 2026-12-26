// 四幕与场次是存档的稳定顺序，显示名不参与进度判断。
export const acts = [
  ['Ⅰ', '普天之下', '两份公告，一个没有得到回答的雨夜。', 'rail', 0],
  ['Ⅱ', '真理之门', '闸门打开之后，还要等一个人迈出脚步。', 'market', 1],
  ['Ⅲ', '奥庭之秘', '他们在等一个黎明。一页附件说，可能没有。', 'archive', 7],
  ['Ⅳ', '致新世纪', '风暴之下，四道光各自照亮一段归途。', 'roof', 4],
]

const rows = [
  ['通天神谕', '东环空轨站 · 圣阁外廊', '秋末，雨夜', 'rail', 1, '核对东环七号车的末次检修日期。'],
  [
    '混沌已至',
    '东环站 · 电缆桥',
    '同夜，末班车后',
    'rail',
    2,
    '把一声警报送进暗巷，保住医院窗里的灯。',
  ],
  [
    '龙祈之约',
    '圣阁 · 下层升降廊',
    '次日清晨',
    'hall',
    5,
    '开放试行只有三天。第一笔魔晶该花在哪里？',
  ],
  [
    '玻璃市集',
    '开放市集 · 玻璃外廊',
    '试行第三天，正午',
    'market',
    6,
    '在殷实的账本之外，找出没有领到答复的人。',
  ],
  ['被解放的圣女', '内堂 · 圣光对齐室', '同日黄昏', 'light', 1, '陪灯墟等到她愿意伸出手的那一刻。'],
  [
    '冰山一角',
    '开放市集 · 投影墙',
    '翌日凌晨',
    'market',
    7,
    '一段缺了半页的检修记录，能说明什么？',
  ],
  [
    '幻想中的预言',
    '圣阁下层 · 中央广场',
    '冬至前七日',
    'market',
    6,
    '找出宣传文本里消失的那个字。',
  ],
  [
    '阴影之中',
    '奥庭档案馆 · 四重观测台',
    '冬至前两日，夜深',
    'archive',
    3,
    '四段记录，一张没有签字的确认表。',
  ],
  [
    '动荡前夜',
    '中央广场 · 升力环下',
    '冬至前夜',
    'hall',
    5,
    '重新算一笔迟到的账，回应广场上的追问。',
  ],
  [
    '终局调度',
    '圣阁 · 升力环控制廊',
    '冬至之夜',
    'hall',
    0,
    '风暴已经压过海面，南侧仍有两列车厢。',
  ],
  [
    '同声协奏',
    '外环 · 城市避难广场',
    '冬至深夜',
    'rail',
    1,
    '第二环要稳住两分钟。请带西侧三十人回家。',
  ],
  [
    '空中圣阁',
    '雾港 · 低空公共平台',
    '风暴过后的清晨',
    'roof',
    4,
    '给仍在生活的人留下一份能够修改的章程。',
  ],
]

export const scenes = rows.map(([title, place, time, scene, hero, hook], id) => ({
  id,
  act: Math.floor(id / 3),
  title,
  place,
  time,
  scene,
  hero,
  hook,
}))

export const names = ['灰数', '灯墟', '狂燧', '极墨', '蔚湛思', '余千询', '智乐美', '宛暗慧']
export const stats = { trust: '民心', power: '能源', order: '秩序', credit: '公帑' }
export const phases = {
  intro: '现场',
  case: '行动',
  finding: '核验',
  vote: '议决',
  result: '余响',
  report: '归档',
}
export const cn = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二']
export const pad = (n) => String(n).padStart(2, '0')
export const turn = (i) => `第${cn[i]}场`
export const numeric = (n, min, max) => Number.isInteger(n) && n >= min && n <= max

// 剧本不含可执行字符串。发言人用角色序号，市民与旁白直接写名称。
export const say = (who, text, action = 'speak', face = null, scene = null, sound = null) => ({
  who,
  text,
  action,
  face,
  scene,
  sound,
})
export const note = (text, scene = null, sound = null) =>
  say('记事', text, 'idle', null, scene, sound)
export const division = (title, text, scene) => ({
  ...note(text, scene),
  who: title,
  interlude: true,
})
export const choice = (title, purpose, city, bonds, reply, record) => ({
  title,
  purpose,
  city,
  bonds,
  reply,
  record,
})
export const paper = (title, source, text) => ({ title, source, text })
