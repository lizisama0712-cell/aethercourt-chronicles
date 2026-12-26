import { cast, portrait, esc, mood, clamp, pad } from './cast.js'
import { icon } from './icons.js'
import './roster.css'
const moves = {
  idle: '待机',
  walk: '行走',
  run: '跑步',
  speak: '发言',
  agree: '同意',
  object: '反对',
  doubt: '受质疑',
  skill: '施展技能',
  victory: '胜利',
  defeat: '失利',
}
const faces = {
  '': '自然',
  smile: '微笑',
  angry: '生气',
  sad: '难过',
  surprise: '惊讶',
  blink: '闭眼',
}
const ties = [
  [
    [1, '监护与放权', '她手里的计费杖也能解开铁锁。灯墟是否愿意说下去，应由灯墟自己决定。'],
    [5, '两份预算', '余千询拿来的分配盘，迫使她为一向不列账的公共成本标价。'],
  ],
  [
    [0, '对齐柱旁', '她认得灰数靠近的脚步。安全与沉默之间，还有一条需要自己辨明的界线。'],
    [4, '等一碗饭', '蔚湛思愿意放下铁盆，等她决定什么时候开口。'],
  ],
  [
    [3, '画面之外', '同一段警报，极墨想补足镜头，狂燧想让更多人先听见。'],
    [6, '更正也要响亮', '智乐美替她分出引文与推断。更正该送回原来的听众手中。'],
  ],
  [
    [7, '缺口', '长卷里的文字与四束光的画面互相校正，仍然有两者都未抵达的地方。'],
    [2, '转播', '极墨负责取景，狂燧负责传播。裁掉的画面也要有人标明。'],
  ],
  [
    [1, '安静的一餐', '蔚湛思不会替灯墟说话。她把饭盆放到触手可及的位置。'],
    [5, '临时厨房', '余千询核算配额，她先问排队的人里有几位还没吃饭。'],
  ],
  [
    [6, '公开的代价', '开放协议写了十七页，智乐美帮她压成一张摊主看得懂的纸。'],
    [0, '交叉复核', '她希望独立复核，也知道阀门不能脱离值班员而运行。'],
  ],
  [
    [7, '对照校勘', '两人的长卷和双语打印条一个负责找回前文，一个负责标出修订。'],
    [2, '对照原帖', '狂燧的广播快过印刷。她让每次更正都带上原来的时间戳。'],
  ],
  [
    [3, '光束的边缘', '极墨画下盲区，她在卷轴上为缺失的几秒留出空白。'],
    [6, '同一页的两端', '原话留下来了，读者仍需知道哪种译法从哪一版开始。'],
  ],
]
const personal = [
  ['先把夜班的电留足，其他命令才有执行的余地。', '给每次关阀签名，也给别人查这份签名的入口。'],
  [
    '拒绝的理由写清了吗？先给同一个人第二次说明的机会。',
    '边界定好以后，也该定下下一次复核的时间。',
  ],
  [
    '公告贴在最高处，最先离场的人反而看不见。我去沿街转播。',
    '我来做两段广播，前一段读原话，后一段读更正。',
  ],
  [
    '能不能看看观测台下方？画面里最安静的一片，可能刚好在盲区。',
    '我把四束光分别投向站台、桥面、出口和等候区。请你记下交界。',
  ],
  [
    '别急着开下一轮会。换班的人还在等水，给他们留够十分钟。',
    '厨房还能添几副碗筷，把刚才先走的那位也叫回来吧。',
  ],
  [
    '公帑不够就让方案分期，把谁先用、谁后用写进试行表。',
    '把下一班的维护费先留出来，再决定多余的配额归谁。',
  ],
  ['版本越多，越要在第一行写上生效日期。', '给我两份原文，我会把改过的动词单独印出来。'],
  [
    '少一页就记“缺”，多等一夜也不会凭空长出证词。',
    '先按送达时间排，再按发生时间排一次。两列很少相同。',
  ],
]
function gallery(c, id) {
  return `<div class="lineup" aria-label="选择人物">${cast.map((p) => `<button title="${p.name}" data-act="person" data-v="${p.id}" aria-pressed="${p.id === id}">${portrait(p.id)}<span>${p.name}</span></button>`).join('')}</div>`
}
const toggle = (act, data, val) =>
  Object.entries(data)
    .map(
      ([k, v]) =>
        `<button data-act="${act}" data-v="${k}" aria-pressed="${val === k}">${v}</button>`
    )
    .join('')
function relation(c) {
  const { s, ui } = c
  c.stage({ scene: 'archive', dim: 0.45 })
  const id = ui.person,
    p = cast[id],
    memo = s.memories[id]
  const heard = ui.consult === id
  const answer =
    personal[id][
      [
        s.city.power,
        s.city.order,
        s.city.trust,
        s.city.order,
        s.city.trust,
        s.city.credit,
        s.city.order,
        s.city.trust,
      ][id] < 47
        ? 0
        : 1
    ]
  return `<section class="bonds-wrap">
 <section class="bonds-map">
 <svg viewBox="0 0 500 500" aria-hidden="true">
 <circle cx="250" cy="250" r="194"/><circle cx="250" cy="250" r="177" stroke-dasharray="1 6"/><circle cx="250" cy="250" r="121"/>
 ${cast.map(({ id: i }) => `<path class="${i === id ? 'chosen' : ''}" d="M250 250V56" transform="rotate(${i * 45} 250 250)"/>`).join('')}</svg>
 <div class="map-center"><span>书记</span><b>你</b></div>
 ${cast
   .map((a) => {
     const arc = (a.id * Math.PI) / 4
     return `<button aria-pressed="${a.id === id}" style="left:${50 + 38.8 * Math.sin(arc)}%;top:${50 - 38.8 * Math.cos(arc)}%" data-act="person" data-v="${a.id}">${portrait(a.id)}<b>${a.name}</b><small>${mood(s.bonds[a.id])}</small></button>`
   })
   .join('')}
 </section>
 <div class="panel tie-panel">
 <div class="tie-head">${portrait(id)}<div><h2>${p.name}</h2><p>${p.title}</p></div><strong>${mood(s.bonds[id])}　${s.bonds[id] > 0 ? '+' : ''}${s.bonds[id]}</strong></div>
 <p class="tie-goal">${p.goal}</p>
 <h3>人物往来</h3>
 ${ties[id].map(([to, title, content]) => `<button class="tie-row" data-act="person" data-v="${to}">${portrait(to)}<div>${cast[to].name}　·　${title}<small>${content}</small></div>${icon('right', 15)}</button>`).join('')}
 <h3>共同经历</h3>
 <div class="tie-history">${memo.length ? memo.map((m) => `<p>${esc(m)}</p>`).join('') : '<p>在主线、日常或议会里做出选择，留下你们共同的记忆。</p>'}</div>
 ${heard ? `<div class="tie-answer">${memo[0] ? '“' + esc(memo[0]) + '”<br>' : ''}${answer}</div>` : ''}
 <div class="actions"><button class="btn" data-act="consult">${icon('feather')} 询问近况</button><button class="btn primary" data-go="daily">角色日常 ${icon('arrow')}</button></div>
 </div></section>`
}
export function render(c) {
  const { ui, s } = c
  ui.person ??= s.hero
  const p = cast[ui.person],
    pick = c.route === 'select',
    show = !pick && ui.showMoves
  if (c.route === 'bonds') return relation(c)
  const mobile = c.narrow && !c.short
  const zoom = ui.zoom ?? 1
  const face = ui.face || null
  const full = mobile ? 0.422 : 0.922
  const focus = clamp((zoom - 1) / 2.25, 0, 1)
  c.stage({
    scene: p.scene,
    hero: p.id,
    x: mobile ? 0.5 : 0.323,
    y: (mobile ? 0.244 : 0.456) + focus * ((0.447 * full * zoom) / 2.55),
    scale: full * zoom,
    angle: ui.yaw ?? -0.14,
    action: ui.anim || 'idle',
    face,
    loop: show,
  })
  return `<section class="people-screen ${show ? 'attuning' : ''} ${pick ? 'choosing' : ''}">
 <div class="spinzone" aria-label="拖动旋转人物">
 <div class="spin-tools">
 <button data-act="turn" data-v="0">正面</button><button data-act="turn" data-v="1.571">侧面</button><button data-act="turn" data-v="3.142">背面</button><button data-act="portrait" aria-pressed="${zoom > 2.85}">${zoom > 2.85 ? '全身' : '近景'}</button><button data-act="zoom" aria-label="${zoom > 1 ? '缩小' : '放大'}">${icon(zoom > 1 ? 'minus' : 'plus', 16)}</button>
 </div>
 </div>
 <section class="bio">
 <div class="bio-kicker">${icon('spark', 15)} ${pick ? (ui.fresh ? '启程前，选择一位同行顾问' : '选择你的同行顾问') : '人物志　 /　' + pad(p.id + 1)}</div>
 <div class="bio-heading">${portrait(p.id)}<div><h1>${p.name}</h1><p>${p.title}</p></div></div>
 ${
   show
     ? `<section class="performance"><h3>动作演示</h3><div>${toggle('animate', moves, ui.anim || 'idle')}</div>
 <h3>神态</h3><div>${toggle('emotion', faces, ui.face || '')}</div>
 <small>拖动人物转身，点选动作循环演示。${s.settings.motion ? '' : '动作已暂停，可在设置开启。'}</small></section>`
     : `<div class="bio-text"><div class="quote">“${p.quote}”</div><p>${p.desc}</p>
 <dl><dt>随身物</dt><dd>${p.prop}</dd><dt>专长</dt><dd>${p.skill}　·　${p.goal}</dd></dl></div>`
 }
 <div class="actions">
 ${
   pick
     ? `<button class="btn primary" data-act="choose">${icon('feather')} ${ui.fresh ? '同赴雾港' : '确认同行'} ${icon('arrow')}</button>`
     : `<button class="btn ${show ? 'primary' : ''}" data-act="moves">${icon(show ? 'book' : 'play', 15)} ${show ? '返回简介' : '动作与表情'}</button>
 <button class="btn ghost" data-act="showcase">${icon('eye', 16)} 实景演出</button>
 <button class="btn ${show ? 'ghost' : 'primary'}" data-act="tie">人物关系 ${icon('arrow', 16)}</button>`
 }
 </div>
 </section>${gallery(c, p.id)}</section>`
}
export function act(c, act, v) {
  const u = c.ui
  switch (act) {
    case 'person':
      u.person = +v
      u.yaw = -0.14
      u.anim = 'idle'
      u.face = ''
      u.consult = null
      break
    case 'showcase':
      u.reel = null
      c.go('theatre')
      return
    case 'moves':
      if (!c.visual.supported) {
        c.toast('当前为插画模式，请先在设置中启用三维。')
        return
      }
      u.showMoves = !u.showMoves
      u.anim = 'idle'
      u.face = ''
      break
    case 'turn':
      u.yaw = +v
      break
    case 'portrait':
      u.zoom = u.zoom > 2.85 ? 1 : c.narrow && !c.short ? 3.55 : 3.64
      break
    case 'zoom':
      u.zoom = u.zoom > 1 ? 1 : c.narrow ? 2.4 : 1.68
      break
    case 'animate':
      u.anim = v
      if (v === 'skill' && u.person !== 4) c.sound('bell')
      break
    case 'emotion':
      u.face = v
      break
    case 'tie':
      c.go('bonds')
      return
    case 'consult':
      u.consult = u.person
      c.sound('bell')
      break
    case 'choose':
      c.sound('yes')
      c.selectHero(u.person)
      return
  }
  c.refresh()
}
export function mount(c, el) {
  if (c.route === 'bonds') {
    const link = el.querySelector('.tie-answer')
    if (link) link.scrollIntoView({ block: 'nearest' })
    return
  }
  const active = el.querySelector('.lineup [aria-pressed=true]')
  active?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  const pad = el.querySelector('.spinzone')
  let begin = 0,
    base = 0
  pad.onpointerdown = (e) => {
    if (e.target.closest('button')) return
    pad.setPointerCapture(e.pointerId)
    begin = e.clientX
    base = c.ui.yaw ?? 0
  }
  pad.onpointermove = (e) => {
    if (pad.hasPointerCapture(e.pointerId)) {
      c.ui.yaw = base + (e.clientX - begin) * 0.014
      c.visual.rotate(c.ui.yaw)
    }
  }
  pad.onwheel = (e) => {
    if (!c.visual.supported || c.narrow) return
    e.preventDefault()
    c.ui.zoom = clamp((c.ui.zoom ?? 1) - Math.sign(e.deltaY) * 0.18, 0.75, 4.2)
    c.refresh()
  }
  if (!c.visual.supported) pad.querySelector('.spin-tools').hidden = true
}
