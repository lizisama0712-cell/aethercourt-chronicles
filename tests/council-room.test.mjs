import test from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import { once } from 'node:events'
import { setTimeout as wait } from 'node:timers/promises'
import { WebSocket } from 'ws'
import { attach } from '../src/council/server.js'
import { preset } from '../src/council/library.js'
import { decide } from '../src/council/strategy.js'
import { validRecord } from '../src/council/local.js'

async function host(t, options = {}) {
  const server = http.createServer()
  const api = attach(server, options)
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const port = server.address().port
  const address = 'ws://127.0.0.1:' + port + '/room'
  t.after(async () => {
    api.close()
    if (server.listening) await new Promise((resolve) => server.close(resolve))
  })
  return async function client() {
    const socket = new WebSocket(address, { origin: 'http://127.0.0.1:' + port })
    const person = { socket, inbox: [], room: null, token: null }
    socket.on('message', (bytes) => {
      const msg = JSON.parse(bytes.toString())
      if (msg.type === 'state') person.room = msg.room
      if (msg.type === 'welcome') person.token = msg.token
      person.inbox.push(msg)
    })
    person.send = (o) => socket.send(JSON.stringify(o))
    person.move = (action, revision = {}) => {
      const r = person.room
      const msg = { op: 'move', match: r.match, tick: r.game.tick, seq: r.seq, action, ...revision }
      person.send(msg)
      return msg
    }
    person.next = async (type, fn = () => true) => {
      for (let k = 0; k < 400; k++) {
        const i = person.inbox.findIndex((msg) => msg.type === type && fn(msg))
        if (i !== -1) return person.inbox.splice(i, 1)[0]
        await wait(5)
      }
      throw new Error('未收到 ' + type + '，当前阶段 ' + person.room?.game?.phase)
    }
    person.state = async (fn) => (await person.next('state', (m) => fn(m.room))).room
    person.join = async (id, name, hero = 0, watch = false) => {
      person.send({ op: 'join', id, name, hero, watch })
      return person.state((r) => r.id === id)
    }
    person.create = async (cfg = preset()) => {
      person.send({ op: 'create', cfg, name: '房主', hero: 0 })
      return person.state((r) => r.owner)
    }
    await once(socket, 'open')
    return person
  }
}
const phase = (clients, name, round = 1) =>
  Promise.all(clients.map((p) => p.state((r) => r.game?.phase === name && r.game?.round === round)))
const cmd = (key, cards = []) => ({ key, cards })

test('双人房 · 竞座、同名、观战审批、重连、封存暗扣、无密函的全局复盘', async (t) => {
  const client = await host(t)
  const [a, b, c, d] = await Promise.all(Array.from({ length: 4 }, () => client()))
  const { id } = await a.create()
  b.send({ op: 'join', name: ' 房主 ', id, hero: 1 })
  assert.match((await b.next('error')).message, /称呼/)
  await b.join(id, '对席', 1)
  c.send({ op: 'join', name: '次席', id, hero: 2 })
  assert.match((await c.next('error')).message, /满席/)
  const pending = await c.join(id, '观战者', 3, true)
  assert.deepEqual(Object.keys(pending).sort(), ['id', 'role'])
  const forHost = await a.state((r) => r.pending?.length)
  const key = forHost.pending[0].key
  b.send({ op: 'approve', key })
  assert.match((await b.next('error')).message, /房主/)
  a.send({ op: 'approve', key })
  await c.state((r) => r.role === 'watch')
  assert(!c.room.pending && !c.room.mail)
  a.send({ op: 'start' })
  await phase([a, b, c], 'commit')
  assert(!c.room.game.mine && !c.room.game.prompt && !('seq' in c.room))
  assert(!('deck' in a.room.game) && !('players' in a.room.game) && !('seed' in a.room.game))
  c.move(cmd('play', [0]))
  assert.match((await c.next('error')).message, /权限/)
  a.move({ key: 'offer', to: 1, kind: 1 })
  await b.state((r) => r.game?.mine?.requests.length > 0)
  b.move({ key: 'answerOffer', from: 0, accept: true })
  await a.state((r) => r.game?.mine?.known.length === 1)
  assert(b.room.game.mine.hand.includes(a.room.game.mine.known[0].card))
  a.send({ op: 'chat', to: 1, text: '只送本席' })
  await b.state((r) => r.mail?.some((m) => m.text === '只送本席'))
  assert(!JSON.stringify(c.room).includes('只送本席'))
  const saved = b.token
  b.socket.close()
  await once(b.socket, 'close')
  d.send({ op: 'resume', id, token: saved })
  await d.state((r) => r.game?.phase === 'commit')
  assert.notEqual(d.token, saved)
  assert.equal(d.room.game.me, 1)
  assert.deepEqual(d.room.game.mine.hand, b.room.game.mine.hand)
  const outsider = await client()
  outsider.send({ op: 'resume', id, token: saved })
  assert((await outsider.next('error')).invalid)
  a.move(cmd('play', [d.room.game.mine.hand[0]]))
  assert.match((await a.next('error')).message, /行动无效/)
  const prior = a.move(cmd('play', [a.room.game.mine.hand[0]]))
  a.send(prior)
  await d.state((r) => r.game?.waiting.length === 1)
  assert(!d.room.game.current && !d.room.game.seats[0].open.length)
  d.move(cmd('play', [d.room.game.mine.hand[0]]))
  await phase([a, c, d], 'review')
  for (let round = 2; round <= 3; round++) {
    a.move(cmd('next'))
    d.move(cmd('next'))
    await phase([a, d, c], 'commit', round)
    a.send(prior)
    a.move(cmd('play', [a.room.game.mine.hand[0]]))
    d.move(cmd('play', [d.room.game.mine.hand[0]]))
    await phase([a, d, c], round === 3 ? 'done' : 'review', round)
  }
  assert(validRecord(c.room.record))
  assert.deepEqual(c.room.record, a.room.record)
  assert(!JSON.stringify(c.room.record).includes('只送本席'))
  a.send({ op: 'revoke', key })
  assert.match((await c.next('left')).message, /撤回/)
  a.send({ op: 'reset' })
  await d.state((r) => r.match === 1 && !r.game)
  assert.equal(d.room.mail.length, 0)
  a.send({ op: 'start' })
  await phase([a, d], 'commit')
  assert.equal(a.room.match, 2)
  d.send({ op: 'leave' })
  await a.state((r) => r.game?.seats[1].robot)
  a.move(cmd('play', [a.room.game.mine.hand[0]]))
  await phase([a], 'review')
})

test('十二真人同时提案、密投、抢先重发与结算，观战无秘密身份', async (t) => {
  const client = await host(t)
  const crew = await Promise.all(Array.from({ length: 12 }, () => client()))
  const a = crew[0],
    observer = await client()
  const { id } = await a.create({ ...preset('circles'), n: 12, rounds: 2 })
  for (let i = 1; i < 12; i++) await crew[i].join(id, '来宾' + i, i % 8)
  await observer.join(id, '旁听', 5, true)
  const request = await a.state((r) => r.pending?.length)
  a.send({ op: 'approve', key: request.pending[0].key })
  await observer.state((r) => r.role === 'watch')
  a.send({ op: 'start' })
  await phase([...crew, observer], 'plan')
  for (const [i, p] of crew.entries()) {
    assert.equal(p.room.game.me, i)
    assert.equal(p.room.game.mine.hand.length, 2)
    assert.equal(p.room.game.seats.filter((s) => s.side != null).length, 1)
    assert(!p.room.game.seats.some((s, j) => j !== i && s.job != null))
  }
  assert(observer.room.game.seats.every((s) => s.side === null && s.job === null))
  for (const [i, p] of crew.entries()) {
    const msg = p.move(cmd('plan' + (i % 9)))
    if (i === 0) p.send(msg)
  }
  await phase([...crew, observer], 'ballot')
  assert(!('owner' in observer.room.game.motion))
  for (const [i, p] of crew.entries()) p.move(cmd(i % 2 ? 'yes' : 'no'))
  await phase([...crew, observer], 'commit')
  for (const p of crew) p.move(cmd('play', p.room.game.mine.hand.slice(0, 1)))
  await phase([...crew, observer], 'review')
  assert(observer.room.game.seats.every((s) => s.score === null))
  assert.equal(observer.room.game.current.hands[0].rows.length, 12)
  for (const p of crew) p.move(cmd('next'))
  await phase(crew, 'plan', 2)
  for (const p of crew) p.move(cmd('keep'))
  await phase(crew, 'commit', 2)
  for (const p of crew) p.move(cmd('pass'))
  await phase([...crew, observer], 'done', 2)
  assert.deepEqual(a.room.record, observer.room.record)
  assert(observer.room.game.seats.every((s) => s.job != null && s.side != null))
})

test('每阶段超时只代办一次，私信不续时，真人仍有下轮操作权', async (t) => {
  const client = await host(t, { turnMs: 430, checkMs: 10 })
  const [a, b] = await Promise.all([client(), client()])
  const { id } = await a.create()
  await b.join(id, '客席')
  a.send({ op: 'start' })
  await phase([a, b], 'commit')
  assert(b.room.remainingMs > 0 && b.room.remainingMs <= 430)
  a.move(cmd('play', [a.room.game.mine.hand[0]]))
  const remaining = (await b.state((r) => r.game?.waiting.length === 1)).remainingMs
  await wait(35)
  b.send({ op: 'chat', to: 0, text: '稍等' })
  const after = (await b.state((r) => r.mail?.length === 1)).remainingMs
  assert(after < remaining)
  await phase([a, b], 'review')
  assert.equal(b.room.game.seats[1].robot, false)
  assert.equal(b.room.seq, 1)
  assert.match(b.room.notice, /超时/)
  assert(!a.room.notice)
  assert.equal(a.room.game.current.hands[0].rows[1].cards.length > 0, true)
  b.move(cmd('next'))
  a.move(cmd('next'))
  await phase([a, b], 'commit', 2)
  assert(!b.room.notice)
  assert(b.room.game.prompt)
  b.move(cmd('play', [b.room.game.mine.hand[0]]))
  a.move(cmd('play', [a.room.game.mine.hand[0]]))
  await phase([a, b], 'review', 2)
  assert.equal(b.room.seq, 3)
})

test('观战申请上限与观战席上限独立，离席后主持权移交，空位由议员补足', async (t) => {
  const client = await host(t)
  const [a, b, ...guests] = await Promise.all(Array.from({ length: 11 }, () => client()))
  const { id } = await a.create(preset('circles'))
  await b.join(id, '来宾')
  for (let i = 0; i < 8; i++) await guests[i].join(id, '旁听' + i, 1, true)
  const pending = await a.state((r) => r.pending?.length === 8)
  guests[8].send({ op: 'join', id, name: '第九名', hero: 2, watch: true })
  assert.match((await guests[8].next('error')).message, /已满/)
  for (const item of pending.pending) a.send({ op: 'approve', key: item.key })
  await a.state((r) => r.guests === 8)
  guests[8].send({ op: 'join', id, name: '第九名', hero: 2, watch: true })
  assert.match((await guests[8].next('error')).message, /已满/)
  a.send({ op: 'start' })
  await phase([a, b, ...guests.slice(0, 8)], 'plan')
  assert.equal(a.room.game.seats.filter((p) => p.robot).length, 4)
  a.send({ op: 'leave' })
  await b.state((r) => r.owner && r.host === 1)
  assert.equal(b.room.game.seats[0].robot, true)
  assert.equal(b.room.watchers.length, 8)
  b.send({ op: 'revoke', key: b.room.watchers[2].key })
  assert.match((await guests[2].next('left')).message, /撤回/)
  await guests[8].join(id, '第九名', 2, true)
  const request = await b.state((r) => r.pending?.length === 1)
  b.send({ op: 'deny', key: request.pending[0].key })
  assert.match((await guests[8].next('left')).message, /婉拒/)
  b.send({ op: 'leave' })
  assert.match((await guests[0].next('left')).message, /离席/)
})

test('临时断开期间，不会在超时前把真人改成议员，续接后可完成本次行动', async (t) => {
  const client = await host(t, { turnMs: 330, graceMs: 1400, checkMs: 10 })
  const [a, b, c] = await Promise.all([client(), client(), client()])
  const { id } = await a.create()
  await b.join(id, '客席')
  a.send({ op: 'start' })
  await phase([a, b], 'commit')
  const originalHand = b.room.game.mine.hand
  b.socket.close()
  await once(b.socket, 'close')
  a.move(cmd('play', [a.room.game.mine.hand[0]]))
  await a.state((r) => r.game?.waiting.length === 1)
  await wait(370)
  assert.equal(a.room.game.phase, 'commit')
  c.send({ op: 'resume', id, token: b.token })
  await phase([c], 'commit')
  assert.deepEqual(c.room.game.mine.hand, originalHand)
  assert(!c.room.game.seats[1].robot && c.room.remainingMs > 0)
  c.move(cmd('play', originalHand.slice(0, 1)))
  await phase([a, c], 'review')
  assert(!c.room.notice)
})

test('拒绝错误配置、无效应答与越权，限时自动接管和过期销毁', async (t) => {
  const client = await host(t, { graceMs: 160, ttlMs: 1300, checkMs: 15 })
  const [a, b, c] = await Promise.all([client(), client(), client()])
  a.send({ op: 'create', cfg: { ...preset(), n: 99 }, name: '房主', hero: 0 })
  assert.match((await a.next('error')).message, /规则/)
  const { id } = await a.create()
  await b.join(id, '来宾')
  b.send({ op: 'start' })
  assert.match((await b.next('error')).message, /房主/)
  a.send({ op: 'start' })
  await phase([a, b], 'commit')
  a.move({ key: 'cite', to: 1, id: 0 })
  assert.match((await a.next('error')).message, /无效/)
  b.socket.terminate()
  await a.state((r) => r.members[1].departed)
  const move = decide(a.room.game, () => 0.6)
  a.move(move)
  await phase([a], 'review')
  c.send({ op: 'resume', id, token: b.token })
  assert((await c.next('error')).invalid)
  assert.match((await a.next('left')).message, /到期/)
})
