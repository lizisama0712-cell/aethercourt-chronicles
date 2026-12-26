import './base.css'
import { cast, esc, portrait, routes, asset } from './cast.js'
import { icon } from './icons.js'
import { preferences, vault, createSave, parseSave, effects } from './persistence.js'
import { createMusic } from './audio.js'
import { makeStage } from './stage.js'
import * as home from './home.js'
import * as journal from './journal.js'
import * as roster from './roster.js'
import * as theatre from './theatre.js'
import * as activities from './activities.js'
import * as council from './council/index.js'
import * as story from './story/index.js'
import './supplement.css'
const modules = { story, council, activities }
const councilRoutes = ['classic', 'online', 'endless', 'custom', 'replay'],
  storyRoutes = ['story', 'chapters', 'daily'],
  extraRoutes = ['investigate', 'crisis', 'govern', 'walk']
const playable = [...storyRoutes, ...councilRoutes, ...extraRoutes]
const group = (r) =>
  r === 'theatre'
    ? theatre
    : councilRoutes.includes(r)
      ? council
      : storyRoutes.includes(r)
        ? story
        : extraRoutes.includes(r)
          ? activities
          : ['cast', 'select', 'bonds'].includes(r)
            ? roster
            : ['home', 'hub'].includes(r)
              ? home
              : journal
const view = document.querySelector('#view'),
  bar = document.querySelector('#bar'),
  modal = document.querySelector('#overlay'),
  msg = document.querySelector('#toast')
let route = 'home',
  state,
  clean = null,
  dialogCallback,
  previousFocus,
  timer,
  stack = [],
  staged,
  initialized = false,
  redraw = false
const prefs = preferences(),
  storage = vault(toast),
  music = createMusic(() => prefs),
  visual = makeStage(() => prefs, toast, music.sound)
for (const k of ['a', 'b']) {
  document.documentElement.style.setProperty(
    '--' + k,
    'url("' + asset('art/mini-' + k + '.webp') + '")'
  )
  document.documentElement.style.setProperty(
    '--art-' + k,
    'url("' + asset('art/guild-' + k + '.webp') + '")'
  )
}
let ui = {}
function toast(text) {
  msg.textContent = String(text)
  msg.hidden = false
  clearTimeout(timer)
  timer = setTimeout(() => (msg.hidden = true), 3200)
}
function closeDialog() {
  modal.hidden = true
  modal.innerHTML = ''
  view.inert = false
  bar.inert = false
  dialogCallback = null
  if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true })
}
function confirm(title, text, fn, label = '确认') {
  previousFocus = document.activeElement
  dialogCallback = fn
  view.inert = true
  bar.inert = true
  modal.hidden = false
  modal.innerHTML = `<section role="alertdialog" aria-labelledby="dialog-title" aria-modal="true" class="dialog">${icon('spark', 27)}<h2 id="dialog-title">${esc(title)}</h2><p>${esc(text)}</p><div class="actions"><button class="btn ghost" data-ui="cancel">取消</button><button class="btn primary" data-ui="confirm">${esc(label)}</button></div></section>`
  modal.querySelector('button').focus()
}
function restore(data) {
  const incoming = parseSave(data, modules, prefs)
  confirm(
    '读入这份记录？',
    '当前自动进度将被这份记录取代。手动存档不受影响。',
    () => {
      replace(incoming)
      go('hub')
      toast('记录已恢复。')
    },
    '读入'
  )
}
function replace(next) {
  group(route).leave?.(ctx, 'home')
  clean?.()
  clean = null
  storage.resync()
  state = next
  ui = {}
  stack = []
  route = 'home'
}
try {
  const saved = storage.get('auto')
  state = saved ? parseSave(saved, modules, prefs) : createSave(modules, prefs)
} catch (e) {
  toast(e.message)
  state = createSave(modules, prefs)
  storage.set('recovery', storage.get('auto') || '')
}
const ctx = {
  get ui() {
    return ui
  },
  get route() {
    return route
  },
  get s() {
    return state
  },
  get narrow() {
    return innerWidth < 760
  },
  get short() {
    return innerHeight < 560
  },
  cast,
  esc,
  icon,
  portrait,
  toast,
  confirm,
  stage(config) {
    staged = { unlocked: state.story.history.length >= 5, ...config }
  },
  visual,
  go,
  refresh,
  persist,
  sound: music.sound,
  storage,
  restore,
  back,
  note(...p) {
    return effects(state).note(...p)
  },
  remember(...p) {
    return effects(state).remember(...p)
  },
  evidence(...p) {
    const added = effects(state).evidence(...p)
    if (added) {
      ui.file = state.evidence.at(-1).id
      ui.query = ''
    }
    return added
  },
  change(...p) {
    return effects(state).change(...p)
  },
  tasks: () => story.tasks(state),
  extraTasks: (s) => activities.tasks(s),
  read: (raw) => parseSave(raw, modules, prefs),
  selectHero(id) {
    if (ui.fresh) {
      replace(createSave(modules, prefs, id))
      state.entered = true
      story.start(ctx)
    } else {
      state.hero = id
      state.entered = true
      persist()
      toast(cast[id].name + '将与你同行。')
      back()
    }
  },
}
function persist() {
  storage.save(state)
}
function go(next, returning = false) {
  if (!Object.hasOwn(routes, next)) return
  if (!modal.hidden) closeDialog()
  if (next === route) {
    refresh()
    return
  }
  const prev = route
  group(route).leave?.(ctx, next)
  if (next === 'home') {
    stack = []
  } else if (next === 'hub') {
    stack = ['home']
  } else if (!returning) {
    if (stack.at(-1) === next) {
      stack.pop()
    } else {
      if (stack.length > 24) stack.shift()
      stack.push(prev)
    }
  }
  route = next
  document.body.classList.remove('hide-ui')
  if (next !== 'select') ui.fresh = false
  if (
    ['cast', 'select', 'bonds'].includes(next) &&
    !['cast', 'select', 'bonds', 'theatre'].includes(prev)
  ) {
    ui.person = state.hero
    ui.anim = 'idle'
    ui.face = ''
    ui.yaw = -0.14
    ui.zoom = 1
  }
  if (playable.includes(next)) {
    state.entered = true
    state.route = next === 'online' ? 'hub' : next
  }
  if (next === 'hub' && !state.route) state.route = 'hub'
  if (next === 'saves') {
    ui.slots = null
    ui.slotBusy = false
  }
  render(true)
}
function back() {
  if (!modal.hidden) {
    closeDialog()
    return
  }
  if (document.body.classList.contains('hide-ui')) {
    hideArt()
    return
  }
  if (route === 'home') return
  if (route === 'walk' && (ui.walk?.talk || ui.walk?.read >= 0)) {
    activities.act(ctx, ui.walk?.talk ? 'goodbye' : 'fold', '')
    return
  }
  go(stack.pop() || (['hub', 'settings', 'saves'].includes(route) ? 'home' : 'hub'), true)
}
function hideArt() {
  document.body.classList.toggle('hide-ui')
  visual.update(staged)
}
const tool = (name, label, attr, cls = '') =>
  `<button title="${label}" aria-label="${label}" class="round ${cls}" ${attr}>${icon(name, 19)}</button>`
function header() {
  bar.hidden = route === 'home'
  if (bar.hidden) {
    bar.innerHTML = ''
    return
  }
  const h = state.hero
  bar.innerHTML = `<button data-ui="back" aria-label="返回" class="bar-back" title="返回">${icon('back', 19)}</button><span class="name">${routes[route]}</span><span class="bar-tag">空中圣阁　·　议会纪事</span>
 <nav class="bar-tail" aria-label="快捷操作">
 ${!['select', 'cast', 'hub'].includes(route) ? `<button class="bar-hero" data-go="select" title="更换同行">${portrait(h)}${cast[h].name}</button>` : ''}
 ${tool('home', '回到标题', 'data-go="home"')}
 ${route !== 'hub' ? tool('gate', '议会大厅', 'data-go="hub"') : tool('book', '书记手册', 'data-go="guide"')}
 ${route === 'tasks' ? tool('save', '存档', 'data-go="saves"', 'bar-more') : tool('flag', '任务与事件', 'data-go="tasks"', 'bar-more')}
 ${route === 'settings' ? tool(prefs.music ? 'volume' : 'muted', '配乐开关', 'data-ui="music"') : tool('settings', '设置', 'data-go="settings"')}
 </nav>`
}
function render(newPage = false) {
  if (redraw) return
  redraw = true
  const top = view.scrollTop
  const action = document.activeElement
  const focused =
    view.contains(action) && action?.matches(':focus-visible')
      ? [action.dataset.act, action.dataset.ui, action.dataset.v]
      : null
  try {
    clean?.()
    clean = null
    const part = group(route)
    document.body.classList.toggle('still', !prefs.motion)
    document.body.classList.toggle('large-text', prefs.large)
    document.body.dataset.page = route
    header()
    if (newPage) view.classList.remove('in')
    view.classList.toggle('full', route === 'home')
    staged = { scene: 'hall', dim: 0.25 }
    view.innerHTML = part.render(ctx)
    visual.update(staged)
    music.scene(route)
    if (newPage) {
      void view.offsetWidth
      view.classList.add('in')
      view.scrollTop = 0
    } else view.scrollTop = top
    const unsub = part.mount?.(ctx, view)
    if (typeof unsub === 'function') clean = unsub
    if (
      !newPage &&
      focused &&
      (focused[0] || focused[1]) &&
      !document.querySelector('dialog[open]')
    ) {
      const b = [...view.querySelectorAll('button')].find(
        (el) =>
          el.dataset.act === focused[0] &&
          el.dataset.ui === focused[1] &&
          el.dataset.v === focused[2]
      )
      b?.focus({ preventScroll: true })
    }
    if (initialized) persist()
  } catch (err) {
    console.error(err)
    view.innerHTML = `<div class="boot"><p>这一页暂时未能打开，进度已保留。</p><button class="btn" data-go="home">回到标题</button></div>`
  } finally {
    redraw = false
  }
}
function refresh() {
  render(false)
}
async function fullscreen() {
  try {
    if (window.chrome?.webview?.postMessage) {
      window.chrome.webview.postMessage('fullscreen')
      return
    }
    if (document.fullscreenElement) await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  } catch {
    toast('当前窗口无法切换全屏。')
  }
}
function newJourney() {
  const open = () => {
    ui.fresh = true
    go('select')
  }
  if (state.entered)
    confirm(
      '重新开始旅程？',
      '选择同行并启程后，将替换当前自动进度。手动存档会保留。',
      open,
      '选择同行'
    )
  else open()
}
document.addEventListener('click', async (e) => {
  if (document.body.classList.contains('hide-ui')) {
    hideArt()
    return
  }
  if (e.target === modal) {
    closeDialog()
    return
  }
  const b = e.target.closest('button')
  if (!b || b.disabled || (!modal.hidden && !modal.contains(b))) return
  const { ui: key, go: target, act, v = '' } = b.dataset
  if (!key && !target && !act) return
  if (key !== 'music') music.sound('click')
  try {
    if (target) {
      go(target)
      return
    }
    if (act) {
      await group(route).act?.(ctx, act, v, b)
      return
    }
    switch (key) {
      case 'back':
        back()
        break
      case 'cancel':
        closeDialog()
        break
      case 'confirm': {
        const cb = dialogCallback
        closeDialog()
        await cb?.()
        break
      }
      case 'hide':
        hideArt()
        break
      case 'tab':
        ui.tab = Number(v)
        refresh()
        break
      case 'full':
        await fullscreen()
        break
      case 'new':
        newJourney()
        break
      case 'resume':
        go(state.route || 'hub')
        break
      case 'music':
        prefs.music = !prefs.music
        music.sync()
        toast(prefs.music ? '配乐已开启' : '配乐已关闭')
        refresh()
        break
      case 'sound':
        prefs.sfx = !prefs.sfx
        refresh()
        break
    }
  } catch (err) {
    console.error(err)
    toast('操作未完成，请重试。')
  }
})
document.addEventListener('input', (e) => {
  if (e.target.id === 'volume') {
    prefs.volume = +e.target.value
    document.querySelector('#vol-label').textContent = prefs.volume + '%'
    music.sync()
    persist()
  }
})
document.addEventListener('change', async (e) => {
  if (e.target.id !== 'import') return
  try {
    const f = e.target.files[0]
    if (!f) return
    if (f.size > 8 * 1024 * 1024) throw Error('文件过大。')
    restore(await f.text())
  } catch (err) {
    toast(err.message)
  } finally {
    e.target.value = ''
  }
})
document.addEventListener('keydown', (e) => {
  if (e.defaultPrevented || e.repeat || e.isComposing) return
  if (e.key === 'Escape') {
    e.preventDefault()
    back()
    return
  }
  if (!modal.hidden) return
  if (e.key === 'F11') {
    e.preventDefault()
    fullscreen()
    return
  }
  if (e.target.closest('input,textarea,select,[contenteditable]')) return
  if (route === 'home' && ['ArrowDown', 'ArrowUp', 'Enter'].includes(e.key)) {
    const options = [...view.querySelectorAll('.menu-opt')],
      i = options.indexOf(document.activeElement)
    if (e.key === 'Enter') {
      if (!e.target.closest('button')) {
        e.preventDefault()
        options[0]?.click()
      }
      return
    }
    e.preventDefault()
    options[
      i === -1 ? 0 : (i + (e.key === 'ArrowUp' ? -1 : 1) + options.length) % options.length
    ].focus()
  }
})
let lastWidth = innerWidth,
  lastHeight = innerHeight,
  resizing
window.addEventListener('resize', () => {
  clearTimeout(resizing)
  resizing = setTimeout(() => {
    if (
      innerWidth === lastWidth &&
      (Math.abs(lastHeight - innerHeight) < 60 ||
        document.activeElement?.matches('input,textarea,select'))
    )
      return
    lastWidth = innerWidth
    lastHeight = innerHeight
    refresh()
  }, 150)
})
window.addEventListener('pagehide', () => persist())
document.addEventListener('visibilitychange', () => {
  if (document.hidden) persist()
})
const start = new URL(location.href).searchParams.get('page')
render(true)
initialized = true
if (start && Object.hasOwn(routes, start) && start !== 'home') go(start)
