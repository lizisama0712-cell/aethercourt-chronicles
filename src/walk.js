import { icon } from './icons.js'
import { layout } from './world-layout.js'
import { places } from './cast.js'
import { contacts, answerFor, answer, residentFor, conversation } from './interviews.js'
import { letters, ids, letterCode } from './letters.js'
import './walk.css'
const names = ['议会厅', '东环站', '玻璃市集', '对齐室', '档案馆', '低空平台']
function explore(c) {
  return (c.ui.walk ??= {
    x: layout.spawn[0],
    z: layout.spawn[1],
    yaw: 0,
    turn: layout.yaw,
    drag: false,
    fast: false,
    vx: 0,
    vz: 0,
    near: -1,
    aim: -1,
    read: -1,
  })
}
export function render(c) {
  const a = c.s.activities,
    place = a.place,
    w = explore(c),
    paper = w.read < 0 ? null : letters[place][w.read]
  const visitors = contacts(place)
  const contact = visitors.includes(w.contact) ? w.contact : place
  if (w.talk) return conversation(c, contact)
  const flat = !c.visual.supported,
    resident = residentFor(contact)
  const talk = `<button class="btn walk-speak" data-act="talk">${icon('people')} ${visitors.length > 1 ? '乘客与职工　' + visitors.filter((k) => answerFor(c.s, k) >= 0).length + '/3' : resident.name + (answerFor(c.s, place) >= 0 ? ' · 已访' : '')}</button>`
  c.stage({
    scene: place,
    hero: c.s.hero,
    action: 'idle',
    explore: !flat,
    resident: resident.actor,
    walk: w,
    seen: a.seen,
    dim: paper ? 0.5 : 0,
  })
  return `<div class="walker">
 <div class="walk-touch"></div>
 <div class="walk-head"><strong>${icon('map')} ${places[place]}</strong><small>市民来信　${a.seen.length} / 12</small></div>
 <div class="walk-places">${ids.map((id, i) => `<button data-act="travel" data-v="${id}" aria-pressed="${id === place}">${names[i]}<small>${[0, 1].filter((n) => a.seen.includes(letterCode(id, n))).length}/2</small></button>`).join('')}</div>
 ${
   !flat
     ? `<div class="walk-pad" aria-label="移动"><i></i></div>
 <div class="walk-commands">${talk}<button class="btn primary" data-act="inspect">${icon('compass')} 寻路</button>
 <button class="btn" data-act="run" aria-pressed="${w.fast}">${w.fast ? '步行' : '跑步'}</button></div>
 <p class="walk-tip">${c.narrow || c.short ? '左侧摇杆移动，拖动画面转向' : 'W A S D 移动　·　Shift 跑动　·　拖动转向　·　E 查阅'}</p>`
     : `<div class="walk-commands flat">${talk}${letters[place].map(([title], i) => `<button class="btn primary" data-act="read" data-v="${i}">${title}</button>`).join('')}</div>`
 }
 ${paper ? `<div class="letter-screen"><section class="letter"><div class="eyebrow">${places[place]}　 /　市民来信 </div><h2>${paper[0]}</h2><p>${paper[2]}</p><div class="author">—— ${paper[1]}</div><div class="actions"><button class="btn" data-go="files">查看档案</button><button class="btn primary" data-act="fold">合起信纸 ${icon('check')}</button></div></section></div>` : ''}
 </div>`
}
function openLetter(c, i) {
  const w = explore(c),
    a = c.s.activities,
    place = a.place,
    code = letterCode(place, i)
  if (!letters[place]?.[i]) return
  w.read = i
  w.aim = -1
  if (!a.seen.includes(code)) {
    a.seen.push(code)
    const [title, source, text] = letters[place][i]
    c.evidence({ id: code, title, source, text })
    c.note(title, source + '在' + places[place] + '留下了来信。', '走访')
    c.remember(c.s.hero, '一起在' + places[place] + '读到《' + title + '》。', 1)
    if (a.seen.length === 12) c.change({ trust: 5 })
    c.sound('bell')
  }
  c.refresh()
}
export function act(c, op, v) {
  const w = explore(c),
    a = c.s.activities
  if (op === 'travel' && ids.includes(v)) {
    a.place = v
    delete c.ui.walk
    c.refresh()
  } else if (op === 'talk') {
    w.talk = true
    w.aim = -1
    c.refresh()
  } else if (op === 'contact' && w.talk && contacts(a.place).includes(v)) {
    w.contact = v
    c.refresh()
  } else if (op === 'answer' && w.talk) {
    if (answer(c, w.contact || a.place, Number(v))) {
      c.refresh()
      const section = document.querySelector('.visit')
      if (section) section.scrollTop = section.scrollHeight
    }
  } else if (op === 'goodbye') {
    w.talk = false
    c.refresh()
  } else if (op === 'fold') {
    w.read = -1
    c.refresh()
  } else if (op === 'read') openLetter(c, +v)
  else if (op === 'run') {
    w.fast = !w.fast
    c.refresh()
  } else if (op === 'inspect') {
    if (w.aim >= 0) {
      w.aim = -1
      return
    }
    if (
      w.near >= 0 &&
      (!a.seen.includes(letterCode(a.place, w.near)) ||
        [0, 1].every((i) => a.seen.includes(letterCode(a.place, i))))
    ) {
      openLetter(c, w.near)
      return
    }
    const n = [0, 1].find((i) => !a.seen.includes(letterCode(a.place, i)))
    w.aim = n ?? (w.x < 0 ? 1 : 0)
  }
}
export function mount(c, el) {
  const w = explore(c),
    a = c.s.activities
  const pad = el.querySelector('.walk-pad'),
    touch = el.querySelector('.walk-touch'),
    inspect = el.querySelector('[data-act="inspect"]')
  if (!pad || w.read >= 0) return
  const buttons = new Set()
  let x = 0,
    y = 0,
    last = 0
  const reset = () => {
    x = y = 0
    buttons.clear()
    w.vx = 0
    w.vz = 0
    w.dash = false
    pad.firstElementChild.style.transform = ''
  }
  const shift = () => {
    w.vx =
      x +
      Number(buttons.has('KeyD') || buttons.has('ArrowRight')) -
      Number(buttons.has('KeyA') || buttons.has('ArrowLeft'))
    w.vz =
      y +
      Number(buttons.has('KeyS') || buttons.has('ArrowDown')) -
      Number(buttons.has('KeyW') || buttons.has('ArrowUp'))
    w.dash = buttons.has('ShiftLeft') || buttons.has('ShiftRight')
    if (w.vx || w.vz) w.aim = -1
  }
  const key = (e) => {
    if (!document.querySelector('#overlay').hidden) return
    if (e.code === 'KeyE' && e.type === 'keydown' && !e.repeat) {
      openLetter(c, w.near)
      return
    }
    if (!/^(Key[WASD]|Arrow(Up|Down|Left|Right)|Shift(Left|Right))$/.test(e.code)) return
    if (e.type === 'keydown') buttons.add(e.code)
    else buttons.delete(e.code)
    shift()
    e.preventDefault()
  }
  document.addEventListener('keydown', key)
  document.addEventListener('keyup', key)
  window.addEventListener('blur', reset)
  pad.onpointerdown = (e) => {
    pad.setPointerCapture(e.pointerId)
    pad.onpointermove(e)
  }
  pad.onpointermove = (e) => {
    if (!pad.hasPointerCapture(e.pointerId)) return
    const b = pad.getBoundingClientRect()
    const dx = e.clientX - b.x - b.width / 2,
      dz = e.clientY - b.y - b.height / 2
    const r = Math.max(32, Math.hypot(dx, dz))
    x = dx / r
    y = dz / r
    pad.firstElementChild.style.transform = `translate(${x * 30}px,${y * 30}px)`
    shift()
  }
  pad.onlostpointercapture = reset
  touch.onpointerdown = (e) => {
    last = e.clientX
    touch.setPointerCapture(e.pointerId)
  }
  touch.onpointermove = (e) => {
    if (touch.hasPointerCapture(e.pointerId)) {
      w.yaw -= (e.clientX - last) * 0.007
      last = e.clientX
    }
  }
  let label = ''
  const change = () => {
    const next =
      w.aim >= 0
        ? '停止寻路'
        : w.near < 0
          ? '寻路'
          : !a.seen.includes(letterCode(a.place, w.near))
            ? '查阅来信'
            : a.seen.includes(letterCode(a.place, 1 - w.near))
              ? '重读来信'
              : '寻找下一封'
    if (label !== next) {
      inspect.innerHTML = icon(w.near >= 0 ? 'book' : 'compass') + ' ' + next
      label = next
    }
  }
  const timer = setInterval(change, 120)
  change()
  return () => {
    reset()
    clearInterval(timer)
    document.removeEventListener('keydown', key)
    document.removeEventListener('keyup', key)
    window.removeEventListener('blur', reset)
  }
}
export function leave(c) {
  delete c.ui.walk
}
