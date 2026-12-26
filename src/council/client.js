import { compact, record } from './library.js'

const key = 'aethercourt/council/session'
const read = () => {
  try {
    const state = JSON.parse(sessionStorage.getItem(key))
    if (/^[A-Z2-9]{6}$/.test(state?.id) && /^[\w-]{32}$/.test(state?.token)) return state
  } catch {}
  return null
}
const write = (state) => {
  try {
    if (state) sessionStorage.setItem(key, JSON.stringify(state))
    else sessionStorage.removeItem(key)
  } catch {}
}
const fileMessage = '单文件版可离线议事。联机请使用 Windows 客户端，或在源码目录运行 npm start。'
const safeLocal = () =>
  !globalThis.__SKY__ &&
  /^https?:$/.test(location.protocol) &&
  /^(localhost|127\.0\.0\.1|(?:\d{1,3}\.){3}\d{1,3})$/i.test(location.hostname)

export function makeClient(update) {
  const supported = safeLocal()
  let ticket = supported ? read() : null,
    ws = null,
    retry = 0,
    timer = null,
    deadline = null,
    serial = 0
  const net = {
    supported,
    room: null,
    busy: false,
    saved: ticket?.id || '',
    message: supported ? '' : fileMessage,
    status: null,
    ready: false,
  }
  function stash(next) {
    ticket = next
    net.saved = ticket?.id || ''
    write(next)
  }
  function shutdown(retain = true) {
    serial++
    clearTimeout(timer)
    clearTimeout(deadline)
    if (ws) {
      if (!retain && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ op: 'leave' }))
      ws.close()
      ws = null
    }
    net.ready = false
    net.busy = false
    net.room = null
    if (!retain) stash(null)
  }
  async function info() {
    if (!supported) {
      net.message = fileMessage
      return false
    }
    const ctl = new AbortController()
    const t = setTimeout(() => ctl.abort(), 2700)
    try {
      const response = await fetch('/status', {
        signal: ctl.signal,
        cache: 'no-store',
        redirect: 'error',
        credentials: 'omit',
      })
      const data = await response.json()
      if (!response.ok || data.game !== 'sky' || !Array.isArray(data.urls)) throw Error()
      net.status = {
        lan: data.lan === true,
        urls: data.urls.filter((s) => typeof s === 'string' && s.length < 120),
      }
      return true
    } catch {
      net.message = '议会服务没有应答。请打开客户端，或运行 npm start 后使用显示的本机地址。'
      return false
    } finally {
      clearTimeout(t)
    }
  }
  function send(input, wait = true) {
    if (!net.ready || !ws || ws.readyState !== WebSocket.OPEN) {
      net.message = '正在恢复连接，请稍候。'
      update('notice')
      return
    }
    if (wait && net.busy) return
    net.busy = wait
    net.message = ''
    ws.send(JSON.stringify(input))
    if (wait) {
      clearTimeout(deadline)
      deadline = setTimeout(() => {
        if (net.busy) ws?.close()
      }, 6500)
    }
  }
  async function join(input, auto = false) {
    if (!supported || (net.busy && !auto)) return
    if (input.op === 'resume') {
      if (!ticket) {
        net.message = '没有可续接的房间。'
        update('notice')
        return
      }
      input = { ...ticket, op: 'resume' }
    }
    if (!auto) {
      shutdown()
      retry = 0
    }
    const id = ++serial
    net.busy = true
    net.message = auto ? '正在恢复连接…' : '正在联系议会…'
    update('notice')
    if (!auto && !(await info())) {
      if (id !== serial) return
      net.busy = false
      update('notice')
      return
    }
    if (id !== serial) return
    const dead = () => id !== serial
    const url = new URL('/room', location.origin)
    url.protocol = location.protocol === 'https:' ? 'wss:' : 'ws:'
    let sock
    try {
      sock = new WebSocket(url)
      ws = sock
    } catch {
      net.busy = false
      net.message = '不能连接当前地址的房间服务。'
      update('notice')
      return
    }
    clearTimeout(deadline)
    deadline = setTimeout(() => {
      if (!dead() && !net.ready) sock.close()
    }, 6500)
    sock.onopen = () => {
      if (!dead()) sock.send(JSON.stringify(input))
    }
    sock.onmessage = (e) => {
      if (dead()) return
      let msg
      try {
        msg = JSON.parse(e.data)
      } catch {
        return
      }
      if (!record(msg)) return
      if (msg.type === 'welcome') {
        stash({ id: msg.id, token: msg.token })
        return
      }
      clearTimeout(deadline)
      net.busy = false
      if (msg.type === 'state') {
        if (!record(msg.room)) return
        net.room = msg.room
        if (Number.isFinite(net.room.remainingMs))
          net.room.until = Date.now() + net.room.remainingMs
        net.message = ''
        net.ready = true
        retry = 0
        update('state')
      } else if (msg.type === 'error') {
        if (msg.invalid) stash(null)
        if (!net.ready || msg.invalid) shutdown()
        net.message = compact(msg.message, 120)
        update('error')
      } else if (msg.type === 'left') {
        stash(null)
        shutdown()
        net.message = compact(msg.message, 120)
        update('left')
      }
    }
    sock.onclose = () => {
      if (dead()) return
      clearTimeout(deadline)
      net.ready = false
      net.busy = false
      ws = null
      if (ticket && (net.room || input.op === 'resume') && retry < 6) {
        retry++
        net.busy = true
        net.message = '议会连接中断，正在续接（' + retry + ' / 6）。'
        update('notice')
        timer = setTimeout(() => join({ op: 'resume' }, true), Math.min(1100 * retry, 4700))
      } else {
        net.room = null
        net.message = '连接没有建立或已结束。请检查主持端，回到原房间续接。'
        update('left')
      }
    }
  }
  function move(action) {
    const r = net.room
    if (!r?.game || r.role !== 'player') return
    send({ op: 'move', match: r.match, tick: r.game.tick, seq: r.seq, action })
  }
  return Object.assign(net, {
    shutdown,
    info,
    send,
    join,
    move,
    forget() {
      stash(null)
    },
  })
}
