import './style.css'
import { NAMES, TITLES, challenge, preset, compact, validConfig } from './library.js'
import { setup, onlineSetup, roomLobby } from './setup.js'
import { table, modal, archive } from './table.js'
import { view, publicRecord } from './projection.js'
import { adviser } from './strategy.js'
import { makeClient } from './client.js'
import {
  openSession,
  localAction,
  gameOf,
  freshRun,
  exhibition,
  collect,
  abandon,
  validRecord,
  grantBoon,
} from './local.js'

export { init, valid } from './local.js'

const transient = new WeakMap()
function stateOf(ctx) {
  const s = ctx.s.council
  let ui = transient.get(s)
  if (!ui) {
    ui = {
      route: '',
      rival: ctx.s.hero === 0 ? 4 : 0,
      type: 'learn',
      level: 0,
      config: structuredClone(s.config),
      cards: [],
      tip: '',
      modal: '',
      read: '',
      readPrivate: [],
      target: 1,
      stamp: '',
      newStage: false,
      replayIndex: -1,
      frame: 0,
      playing: false,
      netTab: 0,
      code: '',
      name: '',
      public: '',
      private: '',
      message: '',
      view: null,
      busy: false,
      net: null,
      archived: '',
      scrollBody: 0,
      scrollChoices: 0,
      scrollCards: 0,
      scrollSeats: 0,
      focus: null,
      details: false,
    }
    transient.set(s, ui)
  }
  if (ui.rival === ctx.s.hero) ui.rival = (ctx.s.hero + 1) % 8
  return ui
}

function resetInput(ui) {
  ui.cards = []
  ui.tip = ''
  ui.scrollChoices = 0
  ui.scrollCards = 0
}
function clearOverlay(ui) {
  ui.modal = ''
  ui.scrollBody = 0
  ui.focus = null
  ui.lesson = -1
  ui.showKing = false
}
function routeState(ctx, ui) {
  if (ui.route === ctx.route) return
  ui.route = ctx.route
  ui.stamp = ''
  resetInput(ui)
  clearOverlay(ui)
  ui.playing = false
  ui.read = ''
  ui.readPrivate = []
  ui.message = ''
  ui.scrollSeats = 0
  ui.newStage = false
  if (ctx.route === 'online') {
    ui.config = preset('learn')
    if (!ui.net)
      ui.net = makeClient((event) => {
        if (ctx.s.council !== ui.owner || ctx.route !== 'online') return
        if (event === 'left') {
          clearOverlay(ui)
          ui.archived = ''
          ui.private = ''
          ui.public = ''
        }
        if (event === 'error') ctx.toast(ui.net.message)
        ctx.refresh()
      })
    ui.owner = ctx.s.council
    if (!ui.name) ui.name = NAMES[ctx.s.hero]
  }
  if (ctx.route === 'custom') ui.config = structuredClone(ctx.s.council.config)
  if (ctx.route === 'endless') ui.rival = (ctx.s.hero + 1 + ((ctx.s.council.run.step - 1) % 7)) % 8
  if (ctx.route !== 'replay') ui.replayIndex = -1
}

function activeGame(ctx, ui) {
  const s = ctx.s.council
  if (ctx.route === 'online') return ui.net.room?.game || null
  const g = gameOf(s.active[ctx.route])
  return g ? view(g, 0) : null
}
function configOf(ctx, ui) {
  if (ctx.route === 'classic') return { ...preset(ui.type), level: ui.level }
  if (ctx.route === 'endless') return challenge(ctx.s.council.run.step)
  return ui.config
}
function syncPhase(ctx, ui, v, r) {
  const current = v ? [ctx.route, r?.id, r?.match, v.tick, v.phase].join('/') : ''
  if (ui.stamp !== current) {
    if (ui.stamp && v) {
      ui.newStage = true
      if (v.phase === 'review' || v.phase === 'done') ctx.sound('reveal')
    }
    resetInput(ui)
    if (!v || v.phase === 'done' || (ui.modal === 'talk' && v.phase === 'review')) clearOverlay(ui)
    ui.stamp = current
  }
  if (r && !v) {
    ui.private = ''
    ui.public = ''
    ui.read = ''
    ui.readPrivate = []
  }
  if (v && !v.prompt) resetInput(ui)
  if (v && (ui.target === v.me || !v.seats[ui.target])) {
    ui.target = v.me === 0 ? 1 : 0
    ui.private = ''
  }
  ui.unread = []
  if (v?.mine) {
    if (ui.modal === 'talk') ui.read = JSON.stringify(v.mine.mail)
    for (const [i] of v.seats.entries()) {
      if (i === v.me) continue
      const mailbox = (r?.mail || []).filter((m) => m.from === i)
      if (!mailbox.length) continue
      const signature = JSON.stringify(mailbox)
      if (ui.modal === 'talk' && i === ui.target) ui.readPrivate[i] = signature
      else if (ui.readPrivate[i] !== signature) ui.unread.push(i)
    }
  }
}

export function render(ctx) {
  const ui = stateOf(ctx)
  routeState(ctx, ui)
  const state = ctx.s.council
  if (ctx.route === 'replay') return archive(ctx, state, ui)
  const room = ctx.route === 'online' ? ui.net.room : null
  const v = activeGame(ctx, ui)
  syncPhase(ctx, ui, v, room)
  ui.view = v
  ui.message = ctx.route === 'online' ? ui.net.message : ''
  ui.busy = ctx.route === 'online' && ui.net.busy
  const page = v
    ? table(ctx, v, ui, room)
    : ctx.route === 'online'
      ? room
        ? roomLobby(ctx, ui.net)
        : onlineSetup(ctx, ui, ui.net)
      : setup(ctx, state, ui)
  return page + modal(ctx, ui, v, room, v?.cfg || room?.cfg || configOf(ctx, ui))
}

function beginLocal(ctx, ui) {
  const cfg = configOf(ctx, ui)
  const g = openSession(ctx, cfg, ui.rival)
  if (!g) return ctx.toast('请重新检查本局设置。')
  ui.stamp = ''
  ui.newStage = true
  ui.read = ''
  ui.target = 1
  ui.scrollSeats = 0
  clearOverlay(ui)
  resetInput(ui)
  ctx.sound('card')
  ctx.refresh()
}
function confirmAbandon(ctx) {
  const endless = ctx.route === 'endless'
  ctx.confirm(
    '放弃本桌？',
    endless ? '本桌会扣除一点士气，补给不返还。' : '尚未完成的议程和手牌将被放弃。',
    () => {
      abandon(ctx.s, ctx.route)
      clearOverlay(stateOf(ctx))
      ctx.refresh()
    }
  )
}
function submit(ctx, ui, action) {
  if (ctx.route === 'online') {
    if (!ui.net.busy) ui.net.move(action)
    return
  }
  if (!localAction(ctx, action)) {
    const msg =
      ui.view.phase === 'drop'
        ? '请选择同点数或同花色的牌。'
        : ui.view.phase === 'show'
          ? '请至少选一张本次摸到后没有亮过的牌。'
          : '请检查选择的牌和数量。'
    ctx.toast(msg)
    return
  }
  ctx.refresh()
}
function selectCard(ctx, ui, id) {
  const p = ui.view?.prompt
  if (!p || !p.max) return
  if (ui.cards.includes(id)) ui.cards = ui.cards.filter((n) => n !== id)
  else if (p.max === 1) ui.cards = [id]
  else if (ui.cards.length < p.max) ui.cards.push(id)
  else {
    ctx.toast('至多选择 ' + p.max + ' 张。再次点牌，可以取消选择。')
    return
  }
  ui.tip = ''
  ctx.sound('card')
  ctx.refresh()
}
function saveOnline(ctx, ui) {
  const room = ui.net.room
  if (!room?.record || !validRecord(room.record)) return ctx.toast('这局还未结束。')
  const label = room.id + '/' + room.match
  if (label === ui.archived) return ctx.toast('本局已收录。')
  collect(ctx.s.council, room.record)
  ui.archived = label
  ctx.note(
    '多人议会 · ' + (room.role === 'player' ? '入席' : '观战'),
    '收录了 ' + room.record.frames.length + ' 轮公开议程。',
    '议事'
  )
  ctx.persist()
  ctx.toast('已收录，可从「观战与复盘」翻阅。')
}
function netAction(ctx, ui, action, value) {
  const net = ui.net
  switch (action) {
    case 'nettab':
      ui.netTab = Number(value)
      net.message = ''
      ctx.refresh()
      break
    case 'connect': {
      const name = compact(ui.name, 12)
      if (!name) return ctx.toast('请填写称呼。')
      const input = { op: ui.netTab ? 'join' : 'create', hero: ctx.s.hero, name }
      if (ui.netTab) {
        input.id = ui.code.trim().toUpperCase()
        input.watch = ui.netTab === 2
        if (!/^[A-Z2-9]{6}$/.test(input.id)) return ctx.toast('请输入六位房间号。')
      } else input.cfg = structuredClone(ui.config)
      if (net.saved) {
        ctx.confirm('开始新的连接？', '当前标签页已保留一份续接记录。新连接成功后将替换它。', () =>
          net.join(input)
        )
      } else net.join(input)
      break
    }
    case 'resume-net':
      net.join({ op: 'resume' })
      break
    case 'forget-net':
      net.forget()
      ctx.refresh()
      break
    case 'disconnect':
      ctx.confirm('离开议会？', '主动退出将放弃重连席位。开局后由议员接管你的行动。', () => {
        clearOverlay(ui)
        net.shutdown(false)
        ui.private = ''
        ui.public = ''
        net.message = '已离开房间。'
        ctx.refresh()
      })
      break
    case 'begin-net':
      net.send({ op: 'start' })
      break
    case 'rematch':
      clearOverlay(ui)
      net.send({ op: 'reset' })
      break
    case 'approve':
    case 'deny':
    case 'revoke':
      net.send({ op: action, key: Number(value) })
      break
    case 'send': {
      const text = compact(ui[value], 100)
      if (!text) return ctx.toast('请先输入消息。')
      const msg = { op: 'chat', text }
      if (value === 'private') msg.to = ui.target
      if (!net.busy) {
        net.send(msg)
        ui[value] = ''
      }
      break
    }
    case 'copy-code': {
      const code = net.room.id
      if (!navigator.clipboard) return ctx.toast('房间号　' + code)
      navigator.clipboard.writeText(code).then(
        () => ctx.toast('已复制房间号。'),
        () => ctx.toast('房间号　' + code)
      )
      break
    }
    case 'save-online':
      saveOnline(ctx, ui)
      break
  }
}
function film(ctx, ui, index, autoplay = false) {
  ui.replayIndex = index
  ui.playing = autoplay
  ui.frame = 0
  if (ctx.route !== 'replay') ctx.go('replay')
  else ctx.refresh()
  ui.playing = autoplay
}

export function act(ctx, action, value) {
  if (!action.startsWith('co-')) return
  const ui = stateOf(ctx),
    state = ctx.s.council
  const a = action.slice(3)
  switch (a) {
    case 'kind':
      ui.type = value
      ui.level = preset(value).level
      break
    case 'rival':
      ui.rival = Number(value)
      break
    case 'level':
      ui.level = Number(value)
      break
    case 'preset':
      ui.config = preset(value)
      ui.details = !!ui.config.extras.length
      break
    case 'start':
      return beginLocal(ctx, ui)
    case 'modal':
      clearOverlay(ui)
      ui.modal = value
      if (value === 'talk' && !ui.private && ui.unread?.length) ui.target = ui.unread[0]
      if (value === 'network' && ui.net)
        ui.net.info().then(() => {
          if (ctx.route === 'online' && ui.modal === 'network') ctx.refresh()
        })
      break
    case 'lesson':
      ui.lesson = Number(value)
      break
    case 'king':
      ui.showKing = !ui.showKing
      break
    case 'aid':
      if (ui.view?.prompt) ui.tip = adviser(ui.view)
      break
    case 'card':
      return selectCard(ctx, ui, Number(value))
    case 'move': {
      if (!ui.view?.prompt) return
      const cmd = { key: value, cards: ui.cards.slice() }
      ctx.sound('card')
      return submit(ctx, ui, cmd)
    }
    case 'offer':
      return submit(ctx, ui, { key: 'offer', to: ui.target, kind: Number(value) })
    case 'accept':
    case 'decline':
      return submit(ctx, ui, { key: 'answerOffer', from: Number(value), accept: a === 'accept' })
    case 'present':
      return submit(ctx, ui, { key: 'cite', to: ui.target, id: Number(value) })
    case 'suspend':
      return ctx.go('hub')
    case 'abandon':
      return confirmAbandon(ctx)
    case 'end-local':
      state.active[ctx.route] = null
      if (ctx.route === 'endless') {
        ui.rival = (ctx.s.hero + 1 + ((state.run.step - 1) % 7)) % 8
        clearOverlay(ui)
        break
      }
      return ctx.go('hub')
    case 'reset-run':
      state.run = freshRun()
      ui.rival = (ctx.s.hero + 1) % 8
      break
    case 'boon':
      if (!grantBoon(state, Number(value))) return
      ctx.sound('bell')
      break
    case 'replay-last': {
      const g = gameOf(state.active[ctx.route])
      if (!g || g.phase !== 'done') return
      const label =
        ctx.route === 'endless'
          ? '无尽议会 · 第 ' + (state.run.step - 1) + ' 桌'
          : TITLES[ctx.route]
      const actual = publicRecord(g, label)
      const last = state.archives.findIndex(
        (x) =>
          x.label === label &&
          x.reason === g.reason &&
          JSON.stringify(x.frames) === JSON.stringify(actual.frames) &&
          JSON.stringify(x.names) === JSON.stringify(actual.names)
      )
      if (last < 0) {
        ctx.toast('本局已移出最近八桌。')
        return film(ctx, ui, -1)
      }
      return film(ctx, ui, last)
    }
    case 'watch-bots':
      collect(state, exhibition())
      return film(ctx, ui, 0, true)
    case 'watch-online':
      ui.netTab = 2
      return ctx.go('online')
    case 'archive':
      return film(ctx, ui, Number(value))
    case 'exit-film':
      return film(ctx, ui, -1)
    case 'previous':
      ui.frame = Math.max(0, ui.frame - 1)
      ui.playing = false
      break
    case 'next':
      ui.frame = Math.min(state.archives[ui.replayIndex].frames.length - 1, ui.frame + 1)
      ui.playing = false
      break
    case 'auto':
      if (ui.frame === state.archives[ui.replayIndex].frames.length - 1) ui.frame = 0
      ui.playing = !ui.playing
      break
    default:
      if (ctx.route === 'online') return netAction(ctx, ui, a, value)
      return
  }
  ctx.refresh()
}

function readForm(form, ui) {
  const cfg = structuredClone(ui.config)
  for (const el of form.elements)
    if (el.name && el.name !== 'extras')
      cfg[el.name] = el.name === 'base' ? el.value : Number(el.value)
  if (form.elements.extras) cfg.extras = new FormData(form).getAll('extras')
  if (validConfig(cfg)) ui.config = cfg
}

export function mount(ctx, el) {
  const ui = stateOf(ctx)
  const group = el.querySelector('.co-wrap')
  const dialog = el.querySelector('.co-dialog')
  if (dialog) group.inert = true
  const book = el.querySelector('.co-textbook')
  const choices = el.querySelector('.co-scrollopts')
  const strip = el.querySelector('.co-strip')
  const cards = el.querySelector('.co-many')
  if (book) book.scrollTop = ui.scrollBody
  if (choices) choices.scrollTop = ui.scrollChoices
  if (strip) strip.scrollLeft = ui.scrollSeats
  if (cards) cards.scrollTop = ui.scrollCards
  const fold = el.querySelector('#co-rules details')
  if (fold && ui.details) fold.open = true
  if (ui.focus) {
    const target = el.querySelector('#' + ui.focus.id)
    if (target) {
      target.focus({ preventScroll: true })
      if (target.setSelectionRange && ui.focus.pos != null)
        target.setSelectionRange(ui.focus.pos, ui.focus.pos)
    }
    ui.focus = null
  } else if (dialog) dialog.querySelector('button')?.focus({ preventScroll: true })
  if (ui.newStage) {
    if (ctx.s.settings.motion) group?.classList.add('co-arrived')
    ui.newStage = false
    el.scrollTop = 0
  }
  const onChange = (e) => {
    const t = e.target
    if (t.id === 'co-seek') {
      ui.frame = Number(t.value)
      ui.playing = false
      ctx.refresh()
    }
    if (t.id === 'co-target') {
      ui.target = Number(t.value)
      ui.private = ''
      ctx.refresh()
    }
    if (t.closest('#co-rules')) {
      readForm(t.form, ui)
      ui.details = !!fold?.open
      ctx.refresh()
    }
  }
  const onInput = (e) => {
    const t = e.target
    if (t.id === 'co-nick') ui.name = t.value
    if (t.id === 'co-code') ui.code = t.value
    if (t.id === 'co-chat') ui[ui.modal === 'room' ? 'public' : 'private'] = t.value
  }
  const onKey = (e) => {
    if (e.isComposing || e.repeat || document.querySelector('#overlay:not([hidden])')) return
    if (e.key === 'Escape' && ui.modal) {
      e.preventDefault()
      e.stopPropagation()
      clearOverlay(ui)
      ctx.refresh()
    } else if (e.key === 'Enter' && e.target.id === 'co-chat') {
      e.preventDefault()
      e.stopPropagation()
      netAction(ctx, ui, 'send', ui.modal === 'room' ? 'public' : 'private')
    } else if (e.key === 'Tab' && dialog) {
      const list = [
        ...dialog.querySelectorAll('button:not([disabled]),input,select,summary'),
      ].filter((x) => x.getClientRects().length)
      if ((e.shiftKey && e.target === list[0]) || (!e.shiftKey && e.target === list.at(-1))) {
        e.preventDefault()
        ;(e.shiftKey ? list.at(-1) : list[0]).focus()
      }
    }
  }
  const onClick = (e) => {
    if (e.target.classList.contains('co-shade')) {
      clearOverlay(ui)
      ctx.refresh()
    }
  }
  el.addEventListener('change', onChange)
  el.addEventListener('input', onInput)
  el.addEventListener('click', onClick)
  window.addEventListener('keydown', onKey, true)
  const clock = el.querySelector('#co-clock')
  const tick = () => {
    const remaining = Math.max(0, Math.ceil(((ui.net?.room?.until || 0) - Date.now()) / 1000))
    clock.textContent = '余 ' + remaining + ' 秒'
    clock.classList.toggle('co-hurry', remaining <= 20)
  }
  if (clock) tick()
  const countdown = clock ? setInterval(tick, 500) : null
  const item = ctx.s.council.archives[ui.replayIndex]
  const timer =
    ctx.route === 'replay' && item && ui.playing
      ? setTimeout(() => {
          if (ctx.route !== 'replay') return
          ui.frame = Math.min(item.frames.length - 1, ui.frame + 1)
          if (ui.frame === item.frames.length - 1) ui.playing = false
          ctx.sound('reveal')
          ctx.refresh()
        }, 4600)
      : null
  return () => {
    clearTimeout(timer)
    clearInterval(countdown)
    el.removeEventListener('input', onInput)
    el.removeEventListener('change', onChange)
    el.removeEventListener('click', onClick)
    window.removeEventListener('keydown', onKey, true)
    if (book && ui.modal) ui.scrollBody = book.scrollTop
    if (choices) ui.scrollChoices = choices.scrollTop
    if (strip) ui.scrollSeats = strip.scrollLeft
    if (cards) ui.scrollCards = cards.scrollTop
    const t = document.activeElement
    if (t && ['co-chat', 'co-code', 'co-nick'].includes(t.id))
      ui.focus = { id: t.id, pos: t.selectionStart }
  }
}

export function leave(ctx, next) {
  const ui = transient.get(ctx.s.council)
  if (!ui) return
  ui.playing = false
  clearOverlay(ui)
  if (ctx.route === 'online' && next !== 'online') {
    ui.net?.shutdown()
    ui.private = ''
    ui.public = ''
  }
  if (ctx.route === 'replay') ui.replayIndex = -1
  ui.route = ''
}
