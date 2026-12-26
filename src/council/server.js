// 只挂到启动器创建的 HTTP 服务。此模块不打开监听端口，也不写文件。
import { randomBytes, randomInt } from 'node:crypto'
import { networkInterfaces } from 'node:os'
import { WebSocketServer, WebSocket } from 'ws'
import { NAMES, compact, record, validConfig, within } from './library.js'
import { begin, play, pump, moveBot } from './engine.js'
import { view, publicRecord } from './projection.js'

const MAX_WATCHERS = 8,
  MAX_WAITING = 8,
  MAX_CLIENTS = 100,
  MAX_ROOMS = 32
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const token = () => randomBytes(24).toString('base64url')
const makeCode = () =>
  Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('')
const normalized = (s) => s.normalize('NFKC').toLowerCase().trim()
const invitePattern = /^[A-Z2-9]{6}$/
const validName = (s) =>
  typeof s === 'string' &&
  Array.from(s).length <= 12 &&
  !!s.trim() &&
  !/[\u0000-\u001F\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069<>&]/u.test(s)

function checkOrigin(req, server) {
  const address = server.address()
  if (!address || typeof address === 'string') return false
  const local = ['127.0.0.1', 'localhost']
  if (address.address !== '127.0.0.1') {
    for (const p of Object.values(networkInterfaces()).flat())
      if (p?.family === 'IPv4') local.push(p.address)
  }
  const validHost = local.some((h) => req.headers.host === h + ':' + address.port)
  const origin = req.headers.origin
  return (
    validHost &&
    (!origin || origin === 'http://' + req.headers.host || origin === 'https://' + req.headers.host)
  )
}

function send(ws, obj) {
  if (ws?.readyState === WebSocket.OPEN) {
    if (ws.bufferedAmount > 2_000_000) {
      ws.terminate()
      return
    }
    ws.send(JSON.stringify(obj))
  }
}
function reject(ws, message, invalid = false) {
  send(ws, { type: 'error', message, invalid })
}
function closePerson(person, message) {
  if (person.sock) {
    const ws = person.sock
    ws.member = null
    send(ws, { type: 'left', message })
    ws.close(1000)
    person.sock = null
  }
  person.token = ''
}
const members = (r) => [...r.players, ...r.guests]
const live = (p) => !!p.sock && p.sock.readyState === WebSocket.OPEN
const publicMember = (p) => ({
  name: p.name,
  hero: p.hero,
  connected: live(p),
  departed: p.departed,
})
const watchMember = (p) => ({ name: p.name, key: p.key })

// 房主也拿不到别人的手牌、谈判内容或重连凭据。
function projectRoom(r, p) {
  const role = p.role
  if (role === 'pending') return { id: r.id, role }
  const me = r.players.indexOf(p)
  const room = {
    id: r.id,
    role,
    owner: p === r.host,
    host: r.players.indexOf(r.host),
    members: r.players.map(publicMember),
    cfg: r.cfg,
    guests: r.guests.filter((x) => x.role === 'watch').length,
    messages: r.chat,
    match: r.match,
  }
  if (room.owner) {
    room.pending = r.guests.filter((x) => x.role === 'pending').map(watchMember)
    room.watchers = r.guests.filter((x) => x.role === 'watch').map(watchMember)
  }
  if (me >= 0) {
    room.seq = p.seq
    room.notice = p.notice
    room.mail = r.letters.filter((m) => m.from === me || m.to === me)
  }
  if (r.game) {
    room.game = view(r.game, me)
    if (room.game.prompt && p.until) room.remainingMs = Math.max(0, p.until - Date.now())
    if (r.game.phase === 'done') room.record = publicRecord(r.game, '多人议会')
  }
  return room
}
// 时限属于行动阶段。聊天、密函和他人先交牌都不能延长它。
function update(r) {
  if (r.game && r.clockTick !== r.game.tick) {
    r.clockTick = r.game.tick
    const deadline = Date.now() + r.turnMs
    for (const [i, p] of r.players.entries()) {
      p.until = r.game.waiting.includes(i) ? deadline : 0
      p.extended = false
    }
  }
  for (const p of members(r)) if (live(p)) send(p.sock, { type: 'state', room: projectRoom(r, p) })
}
function bind(ws, r, p) {
  p.sock = ws
  p.offlineAt = 0
  ws.member = p
  ws.room = r
  p.token = token()
  send(ws, { type: 'welcome', id: r.id, token: p.token })
}
function participant(input, role, r) {
  return {
    sock: null,
    offlineAt: 0,
    key: ++r.counter,
    role,
    seq: 0,
    name: compact(input.name, 12),
    hero: input.hero,
    departed: false,
    token: '',
    lastChat: 0,
    until: 0,
    extended: false,
    notice: '',
  }
}
function newGame(r) {
  const roster = r.players.map((p) => ({ name: p.name, hero: p.hero, robot: false }))
  const available = new Set(members(r).map((p) => normalized(p.name)))
  const used = new Set(roster.map((p) => p.hero))
  const list = NAMES.map((_, id) => id).sort((a, b) => Number(used.has(a)) - Number(used.has(b)))
  for (let i = 0; roster.length < r.cfg.n; i++) {
    const hero = list[i % 8]
    let label = NAMES[hero]
    let k = 1
    while (available.has(normalized(label))) label = NAMES[hero] + '·' + ++k
    available.add(normalized(label))
    roster.push({ name: label, hero, robot: true })
  }
  const g = begin({
    cfg: r.cfg,
    roster,
    online: true,
    rng: () => randomInt(0x100000000) / 0x100000000,
  })
  pump(g)
  r.match++
  r.game = g
  r.clockTick = -1
  for (const p of r.players) {
    p.seq = 0
    p.notice = ''
  }
}

function handleTimeout(r, now) {
  const g = r.game
  if (!g || g.phase === 'done') return
  const tick = g.tick
  let changed = false
  for (const i of [...g.waiting]) {
    const p = r.players[i]
    // 临时离线的席位另走断线保留规则。这里仅代为作出当前一次选择。
    if (!p || !p.until || p.until > now || !live(p) || p.departed || g.players[i].robot) continue
    if (!moveBot(g, i)) continue
    p.notice = '上一项操作已超时，议员代办了一次。当前仍由你操作。'
    p.seq++
    changed = true
    if (g.tick !== tick) break
  }
  if (changed) {
    pump(g)
    update(r)
  }
}

export function attach(server, options = {}) {
  const rooms = new Map()
  const grace = options.graceMs ?? 90000,
    age = options.ttlMs ?? 7200000,
    turnMs = options.turnMs ?? 120000
  const wss = new WebSocketServer({
    server,
    path: '/room',
    maxPayload: 8192,
    perMessageDeflate: false,
    verifyClient: ({ req }) => checkOrigin(req, server) && wss.clients.size < MAX_CLIENTS,
  })

  function dispose(r, message) {
    rooms.delete(r.id)
    for (const p of members(r)) closePerson(p, message)
  }
  function remove(r, p, message = '已离开房间。') {
    const seat = r.players.indexOf(p)
    closePerson(p, message)
    if (seat < 0) r.guests = r.guests.filter((x) => x !== p)
    else if (!r.game) {
      r.players.splice(seat, 1)
      // 等候室席号可能前移。旧密函不能换人投递。
      r.letters = []
    } else {
      p.departed = true
      r.game.players[seat].robot = true
    }
    if (!r.players.some((x) => !x.departed)) {
      dispose(r, '所有真人已离席。')
      return
    }
    if (r.host === p) r.host = r.players.find(live) || r.players.find((x) => !x.departed)
    if (r.game && seat >= 0) pump(r.game)
    update(r)
  }

  function enter(ws, input) {
    if (input.op === 'resume') {
      const r = rooms.get(input.id)
      if (!r || typeof input.token !== 'string' || input.token.length !== 32)
        return reject(ws, '这份续接记录已失效。', true)
      const p = members(r).find((p) => !p.departed && p.token === input.token)
      if (!p || (p.offlineAt && Date.now() - p.offlineAt > grace))
        return reject(ws, '续接时限已过，请重新加入。', true)
      if (p.offlineAt && p.until && !p.extended && r.game?.waiting.includes(r.players.indexOf(p))) {
        // 本阶段只给一次短暂的重连缓冲，避免连续刷新无限拖延。
        p.until = Math.max(p.until, Date.now() + Math.min(15000, r.turnMs))
        p.extended = true
      }
      if (live(p)) {
        const old = p.sock
        old.member = null
        send(old, { type: 'left', message: '此席已在新页面续接。' })
        old.close(1000)
      }
      bind(ws, r, p)
      update(r)
      return
    }
    if (!['join', 'create'].includes(input.op)) return reject(ws, '请先进入房间。')
    if (!validName(input.name) || !within(input.hero, 0, 7))
      return reject(ws, '请使用 1 至 12 个字的称呼。')
    const now = Date.now()
    let r
    if (input.op === 'create') {
      if (rooms.size >= MAX_ROOMS) return reject(ws, '房间已经满了，请稍后再试。')
      if (!validConfig(input.cfg)) return reject(ws, '议会规则无效，请检查开局配置。')
      let id = makeCode()
      while (rooms.has(id)) id = makeCode()
      r = {
        id,
        cfg: input.cfg,
        created: now,
        players: [],
        guests: [],
        chat: [],
        letters: [],
        counter: 0,
        match: 0,
        game: null,
        host: null,
        turnMs,
        clockTick: -1,
      }
      rooms.set(id, r)
    } else {
      if (typeof input.id !== 'string' || !invitePattern.test(input.id) || !rooms.has(input.id))
        return reject(ws, '找不到该房间，请核对六位房间号和主持地址。')
      r = rooms.get(input.id)
    }
    const watch = input.op === 'join' && input.watch === true
    const label = normalized(compact(input.name, 12))
    if (
      members(r).some((p) => normalized(p.name) === label) ||
      r.game?.players.some((p) => normalized(p.name) === label)
    )
      return reject(ws, '已经有人使用这个称呼，请换一个。')
    if (watch) {
      if (
        r.guests.filter((p) => p.role === 'pending').length >= MAX_WAITING ||
        r.guests.filter((p) => p.role === 'watch').length >= MAX_WATCHERS
      )
        return reject(ws, '观战席或申请队列已满。')
    } else if (r.game || r.players.length >= r.cfg.n)
      return reject(ws, '本桌已开局或满席，可以改为申请观战。')
    const p = participant(input, watch ? 'pending' : 'player', r)
    if (watch) r.guests.push(p)
    else r.players.push(p)
    if (!r.host) r.host = p
    bind(ws, r, p)
    update(r)
  }

  function dispatch(ws, input) {
    if (!record(input) || typeof input.op !== 'string') return reject(ws, '无法识别指令。')
    if (!ws.member) return enter(ws, input)
    const p = ws.member,
      r = ws.room
    if (!r || p.sock !== ws || !rooms.has(r.id)) return reject(ws, '席位已失效。', true)
    if (input.op === 'leave') return remove(r, p)
    if (p.role === 'pending') return reject(ws, '请等待房主批准。')
    const seat = r.players.indexOf(p)
    switch (input.op) {
      case 'move': {
        const g = r.game
        if (seat < 0 || !g || p.departed) return reject(ws, '当前没有行动权限。')
        if (input.match !== r.match || input.tick !== g.tick || input.seq !== p.seq) {
          send(ws, { type: 'state', room: projectRoom(r, p) })
          return
        }
        if (!play(g, seat, input.action, input.tick))
          return reject(ws, '当前行动无效，请检查阶段和选牌。')
        p.notice = ''
        p.seq++
        pump(g)
        break
      }
      case 'start': {
        if (r.host !== p || r.game || r.players.length < 2 || !r.players.every(live))
          return reject(ws, '需要房主主持，且至少有两名真人均在线。')
        newGame(r)
        break
      }
      case 'reset': {
        if (r.host !== p || r.game?.phase !== 'done')
          return reject(ws, '仅房主可在终局后返回等候室。')
        r.game = null
        r.players = r.players.filter((x) => !x.departed)
        r.chat = []
        r.letters = []
        break
      }
      case 'approve':
      case 'deny':
      case 'revoke': {
        if (r.host !== p) return reject(ws, '只有房主能管理观战席。')
        const observer = r.guests.find((x) => x.key === input.key)
        if (!observer || observer.role !== (input.op === 'revoke' ? 'watch' : 'pending'))
          return reject(ws, '这份申请已处理。')
        if (input.op !== 'approve')
          return remove(r, observer, input.op === 'deny' ? '房主婉拒了申请。' : '观战许可已撤回。')
        if (r.guests.filter((x) => x.role === 'watch').length >= MAX_WATCHERS)
          return reject(ws, '观战席已满。')
        observer.role = 'watch'
        break
      }
      case 'chat': {
        const text = compact(input.text, 100),
          now = Date.now()
        if (!text) return reject(ws, '消息不能为空。')
        if (now - p.lastChat < 550) return reject(ws, '请稍等片刻再发言。')
        const entry = { name: p.name, text }
        if (input.to !== undefined) {
          if (
            !r.game ||
            seat < 0 ||
            !within(input.to, 0, r.players.length - 1) ||
            input.to === seat ||
            r.players[input.to].departed
          )
            return reject(ws, '无法给这位玩家发送私信。')
          r.letters.push({ ...entry, from: seat, to: input.to })
          if (r.letters.length > 72) r.letters.shift()
        } else {
          r.chat.push(entry)
          if (r.chat.length > 42) r.chat.shift()
        }
        p.lastChat = now
        break
      }
      default:
        return reject(ws, '不支持这个房间操作。')
    }
    update(r)
  }
  wss.on('connection', (ws) => {
    ws.member = null
    ws.room = null
    const idle = setTimeout(() => {
      if (!ws.member) ws.close(1000, 'idle')
    }, 12000)
    idle.unref()
    ws.once('close', () => clearTimeout(idle))
    let epoch = Date.now(),
      counter = 0
    ws.alive = true
    ws.on('pong', () => {
      ws.alive = true
    })
    ws.on('error', () => ws.terminate())
    ws.on('message', (data, binary) => {
      if (binary || ws.readyState !== WebSocket.OPEN) return
      const now = Date.now()
      if (now - epoch >= 1000) {
        epoch = now
        counter = 0
      }
      if (++counter > 40) {
        ws.close(1008, 'rate')
        return
      }
      let message
      try {
        message = JSON.parse(data.toString())
      } catch {
        return reject(ws, '消息格式无效。')
      }
      try {
        dispatch(ws, message)
      } catch {
        // 异常时只关闭受影响的房间，避免让用户继续使用可能不完整的牌局。
        if (ws.member && ws.room) dispose(ws.room, '本局出现异常，已停止裁定。')
        else reject(ws, '无法处理请求，请检查参数。')
      }
    })
    ws.on('close', () => {
      const p = ws.member,
        r = ws.room
      if (!p || !r || p.sock !== ws || !rooms.has(r.id)) return
      p.sock = null
      p.offlineAt = Date.now()
      update(r)
    })
  })

  let heartbeat = Date.now()
  const timer = setInterval(() => {
    const now = Date.now()
    for (const r of rooms.values()) {
      if (now - r.created > age) {
        dispose(r, '房间已到期。')
        continue
      }
      try {
        handleTimeout(r, now)
      } catch {
        dispose(r, '行动超时后未能恢复本局。')
        continue
      }
      for (const p of members(r))
        if (!p.departed && p.offlineAt && now - p.offlineAt > grace && rooms.has(r.id)) {
          remove(r, p, '重连超时，已离席。')
        }
    }
    if (now - heartbeat >= 20000) {
      heartbeat = now
      for (const ws of wss.clients) {
        if (!ws.alive) {
          ws.terminate()
          continue
        }
        ws.alive = false
        if (ws.readyState === WebSocket.OPEN) ws.ping()
      }
    }
  }, options.checkMs ?? 1500)
  timer.unref()
  let stopped = false
  function close() {
    if (stopped) return
    stopped = true
    clearInterval(timer)
    for (const ws of wss.clients) ws.terminate()
    rooms.clear()
    wss.close()
  }
  server.once('close', close)
  return { close }
}
