import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'
import { createServer } from './http.mjs'
import { attach } from '../src/council/server.js'

const server = createServer(path.resolve('dist'))
attach(server)
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const base = 'http://127.0.0.1:' + server.address().port + '/'
const channel = process.env.CHANNEL || 'chrome'
const b = await chromium.launch({ channel, args: ['--enable-unsafe-swiftshader'] })
const clipDir = process.env.CAPTURES
const errors = []
const offline = pathToFileURL(path.resolve('offline.html')).href
const auto = 'aethercourt/v1/auto'
const file = path.resolve('dist/assets/cast/0.glb')
if (clipDir) fs.mkdirSync(clipDir, { recursive: true })

async function checkHttp() {
  const status = await fetch(base + 'status').then((r) => r.json())
  assert.equal(status.lan, false)
  assert.deepEqual(status.urls, [])
  const glb = await fetch(base + 'assets/cast/0.glb', { headers: { Range: 'bytes=0-11' } })
  assert.equal(glb.status, 206)
  assert.deepEqual(
    new Uint8Array(await glb.arrayBuffer()),
    new Uint8Array(fs.readFileSync(file).subarray(0, 12))
  )
  assert.equal(
    (await fetch(base + 'assets/cast/0.glb', { method: 'HEAD' })).headers.get('Content-Length'),
    String(fs.statSync(file).size)
  )
  for (const name of [
    'game-server.mjs',
    'src/main.js',
    'assets/noent.glb',
    'models/source/0.blend',
  ])
    assert.equal((await fetch(base + name)).status, 404)
}

function ui(p, solo = false) {
  p.setDefaultTimeout(8000)
  p.on('pageerror', (e) => errors.push(e.stack?.slice(0, 400) || String(e)))
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 300))
  })
  p.on('request', (r) => {
    if (/^https?:/.test(r.url()) && (solo || !r.url().startsWith(base)))
      errors.push('意外请求 ' + r.url().slice(0, 110))
  })
  const act = (cmd, v) =>
    '[data-act="' + cmd + '"]' + (v === undefined ? '' : '[data-v="' + v + '"]')
  const click = (selector) => p.locator(selector).filter({ visible: true }).first().click()
  const doAct = (cmd, v) => click(act(cmd, v))
  const press = (cmd, v) =>
    click('[data-ui="' + cmd + '"]' + (v === undefined ? '' : '[data-v="' + v + '"]'))
  const state = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), auto)
  const at = async (route) => {
    await p.waitForSelector('body[data-page="' + route + '"]')
    assert.equal(await p.locator('.boot').count(), 0)
    const overflow = await p.locator('#view').evaluate((v) => v.scrollWidth - v.clientWidth)
    assert.ok(overflow <= 2, '横向溢出 ' + route + ' ' + overflow)
    assert.deepEqual(errors, [])
  }
  const go = async (route) => {
    await click('[data-go="' + route + '"]')
    await at(route)
  }
  const shot = async (name) => {
    if (!clipDir) return
    await p.waitForTimeout(350)
    await p.screenshot({ path: path.join(clipDir, name + '.jpg'), quality: 96 })
  }
  return { act, click, doAct, press, state, at, go, shot }
}
async function journey() {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
  const { act, click, doAct, press, state, at, go, shot } = ui(p)
  await p.goto(base)
  await at('home')
  await p.waitForSelector('#scene[data-ready=true]')
  await shot('opening')
  await go('hub')
  await go('home')
  assert.equal(await p.locator('[data-ui=resume]').count(), 0)
  await p.keyboard.press('ArrowDown')
  await p.keyboard.press('Enter')
  await at('select')
  await doAct('person', 4)
  await doAct('choose')
  await at('story')
  await p.waitForSelector('[data-skyline=ascent]')
  await shot('opening-story')
  await doAct('st-next')
  await doAct('st-next')
  assert.equal((await state()).hero, 4)
  const bookmark = JSON.stringify((await state()).story)
  await p.reload()
  await press('resume')
  await at('story')
  assert.equal(JSON.stringify((await state()).story), bookmark)
  await go('hub')
  await go('cast')
  await p.waitForSelector('#scene[data-model="4"]')
  await shot('collection')
  await doAct('moves')
  const animations = [
    'idle',
    'walk',
    'run',
    'speak',
    'agree',
    'object',
    'doubt',
    'skill',
    'victory',
    'defeat',
  ]
  const faces = ['', 'smile', 'angry', 'sad', 'surprise', 'blink']
  for (let i = 0; i < 8; i++) {
    await doAct('person', i)
    await p.waitForSelector('#scene[data-model="' + i + '"]')
    for (const [cmd, list, field] of [
      ['animate', animations, 'action'],
      ['emotion', faces, 'face'],
    ]) {
      for (const v of list) {
        const sel = act(cmd, v)
        await p.locator(sel).evaluate((el) => el.click())
        await p.waitForFunction(
          ([key, val]) => document.querySelector('#scene')?.dataset[key] === val,
          [field, v]
        )
        assert.equal(await p.locator(sel).getAttribute('aria-pressed'), 'true')
      }
    }
  }
  await doAct('turn', '1.571')
  await doAct('turn', '3.142')
  await doAct('turn', 0)
  await doAct('moves')
  await doAct('tie')
  await at('bonds')
  await doAct('consult')
  assert.ok((await p.locator('.tie-answer').textContent()).length > 5)
  await go('hub')
  await go('saves')
  for (let i = 0; i < 6; i++) {
    await doAct('write', i)
    await p.waitForSelector(act('read', i))
  }
  await doAct('write', 1)
  await press('cancel')
  const download = p.waitForEvent('download')
  await doAct('export')
  const output = await download
  const payload = fs.readFileSync(await output.path())
  assert.equal(JSON.parse(payload).hero, 4)
  await go('home')
  await press('new')
  await press('cancel')
  await at('home')
  await press('new')
  await press('confirm')
  await doAct('person', 6)
  await doAct('choose')
  assert.equal((await state()).hero, 6)
  await go('hub')
  await go('saves')
  await doAct('read', 3)
  await press('confirm')
  assert.equal((await state()).hero, 4)
  assert.equal(JSON.stringify((await state()).story), bookmark)
  await go('saves')
  const input = p.locator('#import')
  await input.setInputFiles({
    name: 'missing.json',
    mimeType: 'application/json',
    buffer: Buffer.from('{}'),
  })
  await p.waitForFunction(() => document.querySelector('#toast').textContent.includes('存档版本'))
  assert.equal((await state()).hero, 4)
  await input.setInputFiles({
    name: 'roundtrip.json',
    mimeType: 'application/json',
    buffer: payload,
  })
  await press('confirm')
  await at('hub')
  assert.equal(JSON.stringify((await state()).story), bookmark)
  await go('settings')
  await doAct('toggle', 'large')
  await doAct('toggle', 'motion')
  await p.locator('#volume').fill('23')
  await doAct('quality', 'low')
  assert.equal((await state()).settings.volume, 23)
  await doAct('toggle', 'large')
  await doAct('toggle', 'motion')
  await doAct('quality', 'high')
  await go('guide')
  for (let i = 0; i < 8; i++) await doAct('guide', i)
  await go('hub')
  await go('tasks')
  await doAct('tab', 1)
  await doAct('tab', 0)
  await go('home')
  await press('music')
  await press('music')
  await p.close()
  console.log('菜单、八人各十动作六神态、关系、设置、六本手记、重开与进度往返通过')
}

async function civic(width, height) {
  const p = await b.newPage({ viewport: { width, height }, hasTouch: width < 800 })
  const { click, doAct, press, state, at, go, shot } = ui(p)
  await p.goto(base)
  await go('hub')
  await press('tab', 2)
  await go('investigate')
  for (const [id, [a, z, answer]] of [
    [1, 2, 1],
    [0, 4, 0],
    [2, 3, 2],
    [3, 5, 1],
  ].entries()) {
    if (id > 0) await click('.case-index [data-v="' + id + '"]')
    for (const v of [a, z]) {
      await doAct('open', v)
      await click('.exhibit [data-act=cite]')
    }
    await doAct('claim', (answer + 1) % 3)
    await doAct('submit')
    assert.equal(await p.locator('.refuse').count(), 1)
    await doAct('hint')
    await doAct('claim', answer)
    if (!id) await shot('inquiry-' + width)
    await doAct('submit')
    assert.equal((await state()).activities.cases.length, id + 1)
    await at('investigate')
  }
  await go('files')
  assert.equal(await p.locator('[data-act=file]').count(), 4)
  await doAct('pair')
  const query = p.locator('#find-doc')
  await query.fill('没有这本手记')
  assert.equal(await p.locator('[data-act=file]:visible').count(), 0)
  await query.fill('发车灯')
  assert.equal(await p.locator('[data-act=file]:visible').count(), 1)
  await doAct('file', 'proof-0')
  assert.equal(await p.locator('.archive-sheet').count(), 2)
  await shot('archive-pair-' + width)
  await doAct('pair')
  assert.equal(await p.locator('.archive-sheet').count(), 1)
  await go('hub')
  await press('tab', 2)
  await go('crisis')
  await doAct('drill', 'hard')
  for (const cmd of [
    'stop',
    'train',
    'train',
    'record',
    'release',
    'power',
    'bridge',
    'move',
    'move',
    'move',
    'read',
    'release',
    'release',
    'release',
  ]) {
    await doAct('order', cmd)
    if (cmd === 'bridge') {
      await shot('rescue-' + width)
      await p.reload()
      await press('resume')
      await at('crisis')
    }
  }
  const first = await state()
  assert.equal(first.activities.best, 14)
  assert.equal(first.activities.storm.ended, 'landed')
  await doAct('drill', 'normal')
  for (let i = 0; i < 6 && (await state()).activities.storm.ended === ''; i++)
    await doAct('order', 'hold')
  assert.equal((await state()).activities.storm.ended, 'blackout')
  await go('hub')
  await press('tab', 2)
  await go('govern')
  for (let i = 0; i < 6; i++) {
    await doAct('policy', [1, 1, 1, 0, 0, 1][i])
    const schedule = [
      [2, 3, 1],
      [4, 1, 1],
      [1, 2, 3],
      [4, 1, 1],
      [1, 3, 2],
      [2, 2, 2],
    ]
    for (let k = 0; k < 3; k++) for (let v = 0; v < schedule[i][k]; v++) await doAct('give', k)
    if (i === 1) {
      await shot('service-' + width)
      await p.reload()
      await press('resume')
      await at('govern')
    }
    await doAct('ratify')
    assert.equal((await state()).activities.term.week, i + 1)
  }
  assert.equal((await state()).activities.passed, true)
  assert.equal((await state()).activities.term.end, 'ratified')
  await p.reload()
  await press('resume')
  await at('govern')
  assert.match(await p.locator('.civic-done').textContent(), /通过复核/)
  await go('hub')
  await go('tasks')
  assert.equal(await p.locator('.task-item.done').count(), 3)
  await p.close()
  console.log(width + ' 像素，四份案卷、强风全撤离、断电重试与治理六周、任务回写通过')
}

async function standalone() {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } })
  const { at, doAct, go, press, state, shot } = ui(p, true)
  await p.goto(offline)
  await go('cast')
  await doAct('person', 7)
  await p.waitForSelector('#scene[data-model="7"]')
  await go('hub')
  await go('walk')
  await p.waitForSelector('#scene[data-resident="8"]')
  await doAct('talk')
  await doAct('answer', 0)
  await doAct('goodbye')
  await go('settings')
  await doAct('quality', 'off')
  await go('hub')
  await go('walk')
  await doAct('travel', 'rail')
  await doAct('read', 1)
  await doAct('fold')
  await doAct('talk')
  await doAct('contact', 'traveler')
  await p.waitForSelector('.flat-actor.face-15')
  await shot('flat-mode')
  await doAct('answer', 1)
  await doAct('goodbye')
  assert.equal((await state()).evidence.length, 3)
  await p.reload()
  await press('resume')
  await at('walk')
  assert.equal((await state()).evidence.length, 3)
  await go('hub')
  await press('tab', 3)
  await go('online')
  assert.deepEqual(errors, [])
  await p.close()
  console.log('离线单页、插画模式、八号市民、档案恢复和无外部请求通过')
}
try {
  await checkHttp()
  await journey()
  await civic(1366, 768)
  await civic(390, 844)
  await standalone()
  assert.deepEqual(errors, [])
} catch (e) {
  const page = b.contexts().at(-1)?.pages().at(-1)
  if (page) {
    console.error(
      page.url(),
      (await page.locator('body').innerText()).slice(0, 440),
      errors.slice(-3)
    )
    if (clipDir) await page.screenshot({ path: path.join(clipDir, 'failure.png') })
  }
  throw e
} finally {
  await b.close()
  server.closeAllConnections()
  server.close()
}
