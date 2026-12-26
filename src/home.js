import { icon } from './icons.js'
import { portrait, cast, chapters, acts, esc, pad, routes, asset } from './cast.js'
import './home.css'
export function crest() {
  // 环心的切面晶体与内轨在三维层，四根尖塔保持不动。
  return `<svg class="crest" viewBox="0 0 360 98" fill="none" stroke="currentColor" aria-hidden="true">
 <g stroke-width=".85">
 <path d="M7 76h103l12-4h15l12 4 12 2m31 0 19-2 12-4h15l12 4h103M14 80h88l16-4h12m100 0h12l16 4h88M48 72h47l22-4h16m94 0h16l22 4h47"/>
 <path d="m38 76 5-3 5 3-5 3zM312 76l5-3 5 3-5 3zM98 76l4-3 4 3-4 3zm156 0 4-3 4 3-4 3z" fill="currentColor"/>
 <path d="M112 63q30-3 56-38m-43 37q12-1 30-19m93 20q-30-3-56-38m43 37q-12-1-30-19M180 3v18"/>
 <circle cx="180" cy="52" r="36"/><circle cx="180" cy="52" r="39" stroke-dasharray="1 4.1"/>
 <path d="M144 80v-9l-6-9V41l10-14 15-8 8-8h18l8 8 15 8 10 14v21l-6 9v9m-66-5 11 6 19 8 19-8 11-6"/>
 <path fill="currentColor" d="m180 0 2.5 9-2.5 5-2.5-5ZM146 57l-2-20-2 20-10 2 10 2 2 9 2-9 7-2zm68 0 2-20 2 20 10 2-10 2-2 9-2-9-7-2zm-58 0 2-28 2 28zm44 0 2-28 2 28zM179 80l1-6 1 6 5 2-5 1-1 12-1-12-5-1z"/>
 <ellipse cx="180" cy="54" rx="51" ry="11" transform="rotate(-13 180 54)"/><path d="M136 58q0 20 50 7t43-22"/>
 <path d="m116 47 1.6 5.5 5.4 1.5-5.4 1-1.6 6-1-6-6-1 6-1.5zm125-22 1 5 5 1-5 1-1 6-1-6-6-1 6-1z" fill="currentColor"/>
 </g></svg>`
}
function controls(c) {
  const { music } = c.s.settings
  return `<div class="corner-options">
 <button class="round" data-ui="music" aria-label="${music ? '关闭' : '开启'}配乐" title="${music ? '关闭' : '开启'}配乐">${icon(music ? 'volume' : 'muted', 20)}</button>
 <button class="round" data-ui="full" aria-label="切换全屏" title="切换全屏">${icon('expand', 19)}</button>
 <button class="round" data-go="settings" aria-label="设置" title="设置">${icon('settings', 21)}</button>
 </div>`
}
function title(c) {
  const s = c.s,
    a = s.entered,
    i = s.story.history.length
  const first = a ? '继续旅程' : '新的旅程'
  const homeButton = (
    sym,
    title,
    cmd,
    active = false
  ) => `<button class="menu-opt ${active ? 'chosen' : ''}" ${cmd}>
 <i>${icon(sym, 21)}</i><span>${title}</span>${icon('right', 16)}</button>`
  c.stage({ scene: 'overture' })
  return `<section class="front">
 <div class="front-tint"></div>${controls(c)}
 <div class="cover">
 <div class="brand">${crest()}<h1>空中圣阁</h1>
 <div class="subline"><i></i><b>议会纪事</b><i></i></div>
 <small>CHRONICLES OF THE COUNCIL</small></div>
 <nav class="choices" aria-label="主菜单">
 ${homeButton(a ? 'book' : 'feather', first, a ? 'data-ui="resume"' : 'data-ui="new"', true)}
 ${a ? homeButton('feather', '新的旅程', 'data-ui="new"') : ''}
 ${homeButton('gate', '议会大厅', 'data-go="hub"')}
 ${homeButton('people', '人物图鉴', 'data-go="cast"')}
 ${homeButton('save', '读取存档', 'data-go="saves"')}
 </nav>
 </div>
 <div class="front-lower">
 <button class="immersive" data-ui="hide">${icon('eye', 17)}<span>鉴赏</span></button>
 <span class="rule"></span>
 <span>${a ? '上次停留　' + esc(routes[s.route]) : '雾港市　·　秋末'}</span></div>
 <button class="right-link" data-go="guide">${icon('book', 17)} 书记手册</button>
 </section>`
}
const groups = [
  [
    '纪事',
    'book',
    [
      ['chapters', 'book', '四幕十二场，从东环雨夜到低空晨光。'],
      ['daily', 'heart', '与同行者相约，听一段没有写进议程的往事。'],
      ['walk', 'compass', '走过六处街景，寻找散落的市民来信。'],
    ],
  ],
  [
    '议会',
    'scale',
    [
      ['classic', 'cards', '轮换红黑阵营，暗扣手牌，争取议点。'],
      ['custom', 'settings', '选择变体和方针，为这一桌另定公约。'],
      ['endless', 'repeat', '连续对局，带着有限补给迎接下一桌。'],
    ],
  ],
  [
    '雾港',
    'city',
    [
      ['investigate', 'search', '调阅案卷，校勘证词，提交可证实的结论。'],
      ['crisis', 'bolt', '在风暴逼近前撤离乘客，逐环减载。'],
      ['govern', 'city', '筹划六周预算，让不同街区的诉求得到回应。'],
    ],
  ],
  [
    '联机',
    'people',
    [
      ['online', 'people', '与朋友开房、入席或旁听一场会议。'],
      ['replay', 'clock', '跟随公开记录，逐轮重看关键决断。'],
    ],
  ],
]
const quick = [
  ['tasks', 'flag', '任务'],
  ['files', 'archive', '档案'],
  ['bonds', 'heart', '关系'],
  ['cast', 'people', '图鉴'],
  ['saves', 'save', '存档'],
]
function hall(c) {
  const s = c.s,
    g = groups[c.ui.tab || 0],
    n = s.story.history.length
  const hero = cast[s.hero]
  const portraitLayout = c.narrow && innerWidth <= innerHeight
  const compact = portraitLayout && innerHeight <= 705
  c.stage({
    scene: 'hall',
    hero: s.hero,
    scale: portraitLayout ? (compact ? 0.52 : 0.65) : 0.96,
    x: portraitLayout ? 0.53 : 0.662,
    y: portraitLayout ? (compact ? 0.304 : 0.315) : 0.506,
    angle: -0.23,
  })
  return `<section class="hall">
 <div class="hall-left">
 <div class="hall-top"><div class="eyebrow">${icon('spark', 13)}　雾港市议会</div>
 <h1>${n >= 12 ? '致新世纪' : acts[Math.floor(n / 3)]}</h1>
 <button data-go="story" class="hall-next"><span>${n === 12 ? '回看终章' : '第 ' + pad(n + 1) + ' 场　' + chapters[n]}</span>${icon('arrow')}</button></div>
 <nav class="hall-tabs">${groups.map(([name, ico], i) => `<button data-ui="tab" data-v="${i}" aria-pressed="${i === (c.ui.tab || 0)}">${icon(ico, 17)}${name}</button>`).join('')}</nav>
 <div class="hall-list" key="${g[0]}">${g[2].map(([route, ico, desc]) => `<button data-go="${route}"><i>${icon(ico, 23)}</i><div><b>${routes[route]}</b><small>${desc}</small></div>${icon('right', 17)}</button>`).join('')}</div>
 </div>
 <button class="hall-hero" data-go="select">${portrait(s.hero)}<div><small>今日同行</small><b>${hero.name}</b></div>${icon('refresh', 16)}</button>
 <div class="shortcut">${quick.map(([r, i, t]) => `<button data-go="${r}">${icon(i, 21)}<span>${t}</span></button>`).join('')}</div></section>`
}
export const render = (c) => (c.route === 'home' ? title(c) : hall(c))
