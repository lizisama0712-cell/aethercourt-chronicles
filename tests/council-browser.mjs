// 只在本机临时端口运行。先 npm run build，再 node tests/council-browser.mjs。
import { chromium } from 'playwright'
import { once } from 'node:events'
import { spawn } from 'node:child_process'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import path from 'node:path'
import fs from 'node:fs'
import { createServer } from '../tools/http.mjs'
import { attach } from '../src/council/server.js'
import { gameOf } from '../src/council/local.js'
import { view } from '../src/council/projection.js'
import { decide } from '../src/council/strategy.js'

const root = path.resolve(import.meta.dirname, '..')
const preview = process.argv.includes('--preview')
const artifacts = path.resolve(
  process.argv.find((s) => s.startsWith('--bundle='))?.slice(9) || root
)
const base = preview ? path.join(root, '.review') : path.join(artifacts, 'dist')
const offline = pathToFileURL(path.join(artifacts, 'offline.html')).href
const output = process.argv.find((s) => s.startsWith('--shots='))?.slice(8)
if (output) fs.mkdirSync(output, { recursive: true })
assert(fs.existsSync(path.join(base, 'app.js')), '请先构建游戏')
async function startService() {
  if (preview) {
    const server = createServer(base, false, root)
    const rooms = attach(server)
    server.listen(0, '127.0.0.1')
    await once(server, 'listening')
    return {
      src: 'http://127.0.0.1:' + server.address().port + '/',
      close: async () => {
        rooms.close()
        await new Promise((resolve) => server.close(resolve))
      },
    }
  }
  assert(fs.existsSync(path.join(artifacts, 'game-server.mjs')), '缺少编译后的房间服务')
  assert(fs.existsSync(path.join(artifacts, 'offline.html')), '缺少单机版')
  const child = spawn(process.execPath, ['game-server.mjs', '--parent'], {
    cwd: artifacts,
    env: { ...process.env, SKY_PORT: '0' },
    windowsHide: true,
    stdio: ['pipe', 'pipe', 'pipe'],
  })
  const stopped = once(child, 'exit')
  let buffer = ''
  child.stderr.on('data', (b) => process.stderr.write(b))
  const src = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      child.kill()
      reject(new Error('启动本机议会超时'))
    }, 12000)
    child.stdout.on('data', (chunk) => {
      buffer += chunk.toString()
      const match = buffer.match(/http:\/\/127\.0\.0\.1:\d+\//)
      if (match) {
        clearTimeout(timer)
        resolve(match[0])
      }
    })
    child.once('error', (e) => {
      clearTimeout(timer)
      reject(e)
    })
    child.once('exit', (code) => {
      clearTimeout(timer)
      reject(new Error('本机议会提前结束 ' + code))
    })
  })
  return {
    src,
    close: async () => {
      if (child.exitCode == null) {
        const timer = setTimeout(() => child.kill(), 5000)
        child.stdin.end('close\n')
        await stopped
        clearTimeout(timer)
      }
    },
  }
}
const { src, close: closeService } = await startService()
const errors = []

async function launch() {
  for (const channel of ['chrome', 'msedge', undefined]) {
    try {
      return await chromium.launch({
        channel,
        headless: true,
        args: ['--disable-background-networking'],
      })
    } catch (e) {
      if (!channel) throw e
    }
  }
}

let browser
async function player(width, height, large = false, singleFile = false, models = false) {
  const page = await browser.newPage({ viewport: { width, height } })
  page.setDefaultTimeout(7000)
  page.on('console', (m) => {
    if (m.type() === 'error' && !m.text().includes('404')) errors.push(m.text())
  })
  page.on('pageerror', (e) => errors.push(e.stack))
  page.on('websocket', (ws) => {
    if (singleFile || ws.url() !== src.replace('http:', 'ws:') + 'room')
      errors.push('非预期联机请求 ' + ws.url())
  })
  page.on('websocket', (ws) =>
    ws.on('framereceived', (m) => {
      const x = JSON.parse(m.payload)
      if (x.room) page.room = x.room
    })
  )
  await page.route('**/*', (r) => {
    const url = new URL(r.request().url())
    const allowed = singleFile
      ? url.href.split('?')[0] === offline
      : url.origin === new URL(src).origin
    if (allowed) return r.continue()
    errors.push('非预期资源请求 ' + url.href.slice(0, 130))
    return r.abort()
  })
  await page.addInitScript(
    ({ large, models }) =>
      localStorage.setItem(
        'aethercourt/v1/prefs',
        JSON.stringify({
          quality: models ? 'high' : 'off',
          volume: 0,
          music: false,
          sfx: false,
          motion: models,
          large,
        })
      ),
    { large, models }
  )
  return page
}

const open = async (p, r) => {
  await p.goto(src + '?page=' + r)
  await p.waitForSelector('.co-wrap')
}
const element = (p, k, v) =>
  p.locator('[data-act="co-' + k + '"]' + (v === undefined ? '' : '[data-v="' + v + '"]')).first()
const click = (p, k, v) => element(p, k, v).click()
const menu = (p, name) => click(p, 'modal', name)
const close = (p) => p.keyboard.press('Escape')
const wait = (p, k) => element(p, k).waitFor()
const state = (p) =>
  p.evaluate(() => JSON.parse(localStorage.getItem('aethercourt/v1/auto')).council)
const play = async (p) => {
  await click(p, 'card')
  await click(p, 'move', 'play')
}
const phase = async (p, name) => {
  for (let i = 0; i < 140; i++) {
    if (p.room?.game?.phase === name) return
    await p.waitForTimeout(40)
  }
  assert.fail('等待议程超时 ' + name)
}

async function check(p, name) {
  await p.evaluate(() => document.fonts.ready)
  if (output) await p.screenshot({ path: path.join(output, name + '.png') })
  const result = await p.evaluate(() => {
    const el = document.querySelector('#view')
    const d = el.querySelector('.co-dialog')?.getBoundingClientRect()
    const bad = [...el.querySelectorAll('button,select,.co-wrap,.co-dialog,.co-sheet,.co-console')]
      .filter((x) => x.scrollWidth > x.clientWidth + 5)
      .map((x) => [x.outerHTML.slice(0, 110), x.scrollWidth - x.clientWidth])
    if (d && (d.top < -0.5 || d.bottom > innerHeight + 0.5)) bad.push('弹窗超高')
    if (el.scrollWidth > el.clientWidth + 4) bad.push('视窗超宽')
    return bad
  })
  if (result.length) errors.push({ name, result })
}

async function exerciseExtensions(p) {
  let count = 0
  const phases = new Set()
  while (count++ < 130) {
    const session = (await state(p)).active.custom
    const v = view(gameOf(session), 0)
    if (v.phase === 'done') break
    phases.add(v.phase)
    const input = decide(v, () => 0.63)
    if (v.phase === 'ask') input.key = 'joker'
    if (v.phase === 'challenge') input.key = 'check'
    if (v.phase === 'link') input.key = 'link'
    if (v.phase === 'boost') input.key = 'again'
    if (v.phase === 'show') input.cards = v.mine.hand
    if (v.phase === 'drop') await check(p, 'all-extras-drop')
    if (v.phase === 'commit' && v.round === 1) await check(p, 'all-extras-commit')
    const previous = session.moves.length
    for (const card of input.cards) await click(p, 'card', card)
    await click(p, 'move', input.key)
    assert.equal((await state(p)).active.custom.moves.length, previous + 1)
  }
  assert(count < 130)
  for (const key of ['show', 'ask', 'challenge', 'commit', 'invest']) assert(phases.has(key))
  await check(p, 'all-extras-done')
  await click(p, 'end-local')
  await open(p, 'custom')
  console.log('全部扩展组合完成 ' + phases.size + ' 个交互阶段')
}

async function solo(width, height, large) {
  const p = await player(width, height, large)
  const inspect = (tag) => check(p, tag + '-' + width)
  await open(p, 'classic')
  await inspect('classic')
  await menu(p, 'guide')
  await click(p, 'lesson', 1)
  assert.match(await p.locator('.co-lesson .co-tip').innerText(), /红方胜/)
  await click(p, 'king')
  assert.match(await p.locator('.co-lesson .co-tip').innerText(), /黑方胜/)
  await inspect('practice')
  await click(p, 'lesson', 2)
  assert.match(await p.locator('.co-lesson .co-tip').innerText(), /平局/)
  await close(p)
  await click(p, 'start')
  await inspect('table')
  await menu(p, 'talk')
  await inspect('talk')
  await click(p, 'offer', 1)
  await close(p)
  await click(p, 'aid')
  await click(p, 'card')
  assert.match(await p.locator('.co-whisper').innerText(), /本手暂计/)
  await inspect('picked')
  await click(p, 'move', 'play')
  await p.locator('.co-whatif summary').click()
  assert.equal(await p.locator('.co-outcomes>div').count(), 10)
  assert.equal(await p.locator('.co-actual').count(), 1)
  await inspect('round')
  const a = await state(p)
  assert.equal(a.active.classic.moves.length, 2)
  await p.reload()
  await p.waitForSelector('.co-wrap')
  assert.deepEqual((await state(p)).active.classic, a.active.classic)
  for (let i = 1; i < 3; i++) {
    await click(p, 'move', 'next')
    await play(p)
  }
  await inspect('done')
  assert.equal((await state(p)).archives.length, 1)
  await click(p, 'replay-last')
  await inspect('record')
  await click(p, 'next')
  await click(p, 'previous')
  await click(p, 'exit-film')
  await click(p, 'watch-bots')
  await inspect('watch')
  await open(p, 'custom')
  await inspect('custom')
  if (width === 1366) {
    const all = p.locator('input[name=extras]')
    assert.equal(await all.count(), 11)
    for (let i = 0; i < 11; i++) await all.nth(i).check()
    await p.selectOption('select[name=base]', 'die')
    await p.selectOption('select[name=policy]', '-2')
    await p.selectOption('select[name=target]', '18')
    await p.selectOption('select[name=rounds]', '3')
    await p.selectOption('select[name=cardParity]', '0')
    await click(p, 'start')
    const { cfg } = (await state(p)).active.custom
    assert.equal(cfg.extras.length, 11)
    assert.equal(cfg.target, 18)
    assert.equal(cfg.base, 'die')
    assert.equal(cfg.cardParity, 0)
    await exerciseExtensions(p)
  }
  await p.selectOption('select[name=n]', '12')
  await click(p, 'start')
  await inspect('team')
  await click(p, 'move', 'keep')
  if (await element(p, 'move', 'yes').count()) await click(p, 'move', 'yes')
  await click(p, 'move', 'pass')
  await inspect('results')
  await open(p, 'endless')
  await inspect('endless')
  await click(p, 'start')
  for (let i = 0; i < 3; i++) {
    if (i > 0) await click(p, 'move', 'next')
    await play(p)
  }
  await click(p, 'end-local')
  await inspect('supply')
  await click(p, 'boon', 0)
  await click(p, 'start')
  await inspect('cross')
  await open(p, 'online')
  await inspect('online')
  await menu(p, 'network')
  await inspect('network')
  await p.close()
  console.log(width + '×' + height + (large ? ' 大字' : '') + ' 五模式通过')
}

async function multiplayer() {
  const make = async (name, w = 1366, h = 768) => {
    const p = await player(w, h)
    await open(p, 'online')
    await p.fill('#co-nick', name)
    return p
  }
  const join = async (p, code, watch = false) => {
    await click(p, 'nettab', watch ? 2 : 1)
    await p.fill('#co-code', code)
    await click(p, 'connect')
  }
  const [a, b, c, d] = await Promise.all([
    make('甲'),
    make('乙', 390, 844),
    make('观众', 360, 740),
    make('乙', 390, 844),
  ])
  await click(a, 'connect')
  const code = await a.locator('.co-code').innerText()
  await join(b, code)
  await wait(b, 'disconnect')
  await join(d, code)
  await d.waitForSelector('.co-alert:has-text("称呼")')
  await d.fill('#co-nick', '后来者')
  await click(d, 'connect')
  await d.waitForSelector('.co-alert:has-text("满席")')
  await join(c, code, true)
  await wait(a, 'approve')
  await check(a, 'net-lobby')
  await click(a, 'approve')
  await c.waitForSelector('.co-member')
  await click(a, 'begin-net')
  const all = (type) => Promise.all([a, b, c].map((p) => phase(p, type)))
  await all('commit')
  assert(!c.room.game.mine && !c.room.game.prompt && !('seq' in c.room))
  assert.equal(await c.locator('#co-clock').count(), 0)
  assert.match(await a.locator('#co-clock').innerText(), /余 \d+ 秒/)
  await Promise.all([check(a, 'net-host'), check(b, 'net-player'), check(c, 'net-watcher')])
  await menu(a, 'talk')
  await click(a, 'offer', 1)
  await menu(b, 'talk')
  await wait(b, 'accept')
  await click(b, 'accept')
  await a.waitForSelector('.co-lines:has-text("持有")')
  assert(!JSON.stringify(c.room).includes('持有'))
  await a.fill('#co-chat', '只发给乙 <b>文本</b>')
  await click(a, 'send', 'private')
  await b.waitForSelector('.co-lines:has-text("只发给乙")')
  assert.match(await b.locator('.co-mail').innerText(), /<b>文本<\/b>/)
  assert(!JSON.stringify(c.room).includes('只发给乙'))
  await check(b, 'net-mail')
  await close(a)
  await close(b)
  await b.reload()
  await wait(b, 'resume-net')
  await click(b, 'resume-net')
  await phase(b, 'commit')
  await wait(b, 'card')
  await menu(c, 'room')
  await c.fill('#co-chat', '观众在场')
  await click(c, 'send', 'public')
  await menu(a, 'room')
  await a.waitForSelector('.co-lines:has-text("观众在场")')
  await close(a)
  await close(c)
  for (let i = 0; i < 3; i++) {
    await Promise.all([play(a), play(b)])
    if (i < 2) {
      await all('review')
      if (!i) await check(c, 'net-review')
      await Promise.all([click(a, 'move', 'next'), click(b, 'move', 'next')])
    }
  }
  await all('done')
  for (const [i, p] of [a, b, c].entries()) {
    await click(p, 'save-online')
    const rec = (await state(p)).archives[0]
    assert.equal(rec.frames.length, 3)
    assert(!JSON.stringify(rec).includes('只发给乙'))
    await check(p, 'net-done-' + i)
  }
  await menu(a, 'room')
  await click(a, 'revoke')
  await c.waitForSelector('.co-alert:has-text("撤回")')
  await click(a, 'rematch')
  await wait(a, 'begin-net')
  await wait(b, 'disconnect')
  await click(a, 'begin-net')
  await wait(b, 'move')
  await menu(b, 'room')
  await click(b, 'disconnect')
  await b.locator('[data-ui=confirm]').click()
  await b.waitForSelector('.co-alert:has-text("离开")')
  await a.waitForSelector('.co-seat:has-text("议员")')
  assert.equal(a.room.game.seats[1].robot, true)
  await play(a)
  await phase(a, 'review')
  await menu(a, 'room')
  await click(a, 'disconnect')
  await a.locator('[data-ui=confirm]').click()
  await wait(a, 'connect')
  console.log('多人四端抢座、重连、私信、观战、重开与接管通过')
}

async function modelsCheck() {
  const p = await player(1366, 768, false, false, true)
  const loaded = async (id) => {
    await p.waitForSelector('#scene[data-ready="true"][data-model="' + id + '"]', {
      timeout: 18000,
    })
    await p.waitForTimeout(380)
  }
  await open(p, 'classic')
  for (const id of [1, 2, 3, 4, 5, 6, 7]) {
    await click(p, 'rival', id)
    await loaded(id)
    await check(p, 'models-' + id)
  }
  await p.locator('#bar [data-go="select"]').click()
  await p.locator('[data-act="person"][data-v="1"]').first().click()
  await p.locator('[data-act="choose"]').click()
  await click(p, 'rival', 0)
  await loaded(0)
  await check(p, 'models-0')
  await click(p, 'start')
  await loaded(0)
  await check(p, 'models-board')
  await p.setViewportSize({ width: 390, height: 844 })
  await loaded(0)
  await check(p, 'models-board-390')
  await play(p)
  await loaded(0)
  await check(p, 'models-result-390')
  await p.close()
  console.log('八名对席的 GLB 在桌面端载入，灰数手机对局通过')
}

async function offlineIsolation() {
  const p = await player(1366, 768, false, true)
  await p.goto(offline + '?page=classic')
  await wait(p, 'start')
  await click(p, 'start')
  await play(p)
  assert.equal((await state(p)).active.classic.moves.length, 1)
  assert.equal(await p.locator('#co-clock').count(), 0)
  await p.goto(offline + '?page=online')
  await wait(p, 'connect')
  assert.equal(await element(p, 'connect').isDisabled(), true)
  assert.match(await p.locator('.co-alert').innerText(), /单文件版/)
  await menu(p, 'network')
  await check(p, 'standalone')
  assert.equal(await p.evaluate(() => sessionStorage.getItem('aethercourt/council/session')), null)
  assert.equal(
    await p.evaluate(
      () => performance.getEntriesByType('resource').filter((e) => /^https?:/.test(e.name)).length
    ),
    0
  )
  await p.close()
  console.log('单机 HTML 在 file 协议下能保存，未发起 HTTP 或 WebSocket 请求')
}

try {
  browser = await launch()
  const status = await fetch(src + 'status').then((r) => r.json())
  assert.equal(status.game, 'sky')
  assert.equal(status.lan, false)
  assert.deepEqual(status.urls, [])
  if (!preview) await offlineIsolation()
  if (process.argv.includes('--3d')) await modelsCheck()
  const sizes = [
    [1366, 768],
    [390, 844],
    [360, 740],
    [844, 390],
    [320, 568, true],
  ]
  for (const [w, h, large] of sizes) await solo(w, h, large)
  await multiplayer()
  assert.deepEqual(errors, [])
} catch (e) {
  console.error(errors)
  for (const p of browser?.contexts().flatMap((c) => c.pages()) ?? []) {
    console.error((await p.locator('body').innerText()).slice(0, 500))
  }
  throw e
} finally {
  await browser?.close()
  await closeService()
}
