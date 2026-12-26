import { chromium } from 'playwright'
import { createServer } from '../tools/http.mjs'
import { attach } from '../src/council/server.js'
import path from 'node:path'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { performance } from 'node:perf_hooks'
import { vignettes } from '../src/vignettes.js'
import { build } from 'esbuild'
const folder = path.resolve(process.env.REEL_DIR || '../newreel')
const cues = []
const listing = []
fs.mkdirSync(folder, { recursive: true })
const server = createServer(path.resolve('dist'))
attach(server)
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
const p = await b.newPage({ viewport: { width: 1600, height: 900 } })
const c = await p.context().newCDPSession(p)
const url = 'http://127.0.0.1:' + server.address().port + '/'
const errors = []
p.setDefaultTimeout(7500)
p.on('pageerror', (e) => errors.push(e.message))
p.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text().slice(0, 400))
})
let active = null
c.on('Page.screencastFrame', (f) => {
  c.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {})
  if (!active) return
  const ts = performance.now(),
    elapsed = ts - active.start,
    frame = Math.max(0, Math.min(active.frames.length - 1, Math.round(elapsed * 0.03)))
  active.frames[frame] = Buffer.from(f.data, 'base64')
})
const choose = (cmd, v) =>
  p
    .locator('[data-act="' + cmd + '"]' + (v === undefined ? '' : '[data-v="' + v + '"]'))
    .filter({ visible: true })
    .first()
const hit = (cmd, v) => choose(cmd, v).click()
const co = (cmd, v) => hit('co-' + cmd, v)
const wait = (ms) => p.waitForTimeout(ms)
const ready = async (before = 430) => {
  await p.waitForFunction(
    () => !['loading', 'error'].includes(document.querySelector('#scene').dataset.model)
  )
  await p.mouse.move(10, 800)
  await wait(before)
}
const open = async (route) => {
  await p.goto(url + (route ? '?page=' + route : ''))
  await ready()
}
let counter = 0,
  frames = 0
async function acting(id, at, seconds, clean = false) {
  await open('cast')
  await hit('person', id)
  await hit('showcase')
  await p.waitForSelector('#scene[data-model="' + id + '"][data-cut]')
  await ready(310)
  if (clean) await hit('clean')
  for (const shot of vignettes[id].shots) {
    const cue = (dt, sound) => {
      const offset = shot.start + dt - at
      if (offset >= 0 && offset < seconds) cues.push({ time: frames / 30 + offset, sound })
    }
    if (shot.sound) cue(0, shot.sound)
    shot.strikes?.forEach((m) => cue(m, 'bowl'))
  }
  await take('theatre-' + id, seconds, [], at)
}
async function take(label, seconds, events = [], atTime = null) {
  const name = String(++counter).padStart(2, '0') + '-' + label
  const target = path.join(folder, name)
  listing.push("file '" + name + ".mp4'")
  if (process.env.RESUME && fs.existsSync(target + '.mp4') && fs.existsSync(target + '.jpg')) {
    frames += seconds * 30
    return
  }
  assert.equal(await p.locator('.boot').count(), 0)
  const shot = { start: performance.now(), frames: Array(seconds * 30).fill(null) }
  if (atTime !== null) {
    // 定格功能在游戏内逐帧采样，不改造镜头、光照和着色器。
    for (let i = 0; i < seconds * 30; i++) {
      await p.evaluate(
        (t) => {
          const input = document.querySelector('.venue-time')
          input.value = t
          input.dispatchEvent(new Event('input', { bubbles: true }))
          return new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
          )
        },
        atTime + i / 30
      )
      const grab = await c.send('Page.captureScreenshot', {
        format: 'jpeg',
        quality: 96,
        fromSurface: true,
      })
      shot.frames[i] = Buffer.from(grab.data, 'base64')
    }
  } else {
    active = shot
    await c.send('Page.startScreencast', {
      format: 'jpeg',
      maxWidth: 1600,
      maxHeight: 900,
      quality: 95,
      everyNthFrame: 1,
    })
    for (const [at, action] of events) {
      await wait(Math.max(0, at * 1000 - performance.now() + shot.start))
      await action()
      await p.mouse.move(12, 812)
    }
    await wait(Math.max(0, seconds * 1000 - performance.now() + shot.start))
    active = null
    await c.send('Page.stopScreencast')
  }
  const valid = shot.frames.filter(Boolean)
  console.log(name, valid.length + '/' + shot.frames.length)
  if (!valid.length) throw Error('未取得画面。')
  const cmd = spawn(
    'ffmpeg',
    [
      '-v',
      'error',
      '-y',
      '-f',
      'image2pipe',
      '-vcodec',
      'mjpeg',
      '-framerate',
      '30',
      '-i',
      'pipe:0',
      '-an',
      '-vf',
      'scale=1600:900:in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p' +
        (label === 'end' ? ',fade=t=out:s=' + (seconds * 30 - 12) + ':n=11' : ''),
      '-c:v',
      'libx264',
      '-threads',
      '5',
      '-crf',
      '15',
      '-preset',
      'veryfast',
      '-color_primaries',
      'bt709',
      '-color_trc',
      'bt709',
      '-colorspace',
      'bt709',
      target + '.mp4',
    ],
    { stdio: ['pipe', 'ignore', 'inherit'], windowsHide: true }
  )
  const end = once(cmd, 'close')
  let img = valid[0]
  for (const [i, t] of shot.frames.entries()) {
    if (t) img = t
    if (i === Math.floor(seconds * 17)) fs.writeFileSync(target + '.jpg', img)
    if (!cmd.stdin.write(img)) await once(cmd.stdin, 'drain')
  }
  cmd.stdin.end()
  const [status] = await end
  assert.equal(status, 0)
  frames += seconds * 30
  assert.deepEqual(errors, [])
}
try {
  await open()
  await take('opening', 4)
  await open('story')
  await take('sky', 4)
  for (let i = 0; i < 8; i++) {
    await hit('st-next')
    await wait(120)
  }
  await ready()
  await take('voices', 5, [[2.48, () => hit('st-next')]])
  await open('walk')
  await hit('travel', 'market')
  await p.waitForSelector('#scene[data-resident="10"]')
  await ready()
  await take('market', 5, [
    [0.47, () => hit('inspect')],
    [3.64, () => hit('inspect')],
  ])
  if (await choose('fold').count()) await hit('fold')
  await hit('talk')
  await ready()
  await take('visit', 4, [[2.08, () => hit('answer', 0)]])
  await open('cast')
  await hit('person', 2)
  await hit('moves')
  await ready()
  await take('skill', 4, [
    [0.4, () => hit('animate', 'skill')],
    [2.5, () => hit('emotion', 'smile')],
  ])
  await acting(0, 3.64, 3.7)
  await acting(3, 6.46, 3.3, true)
  await acting(4, 3.65, 9.3)
  await acting(7, 9.55, 3.7, true)
  await open('daily')
  await hit('st-pick-person', 5)
  await ready()
  await take('daily', 4, [[1.94, () => hit('st-visit')]])
  await open('classic')
  await co('rival', 3)
  await ready()
  await take('classic', 3)
  await co('start')
  await ready()
  await take('cards', 6, [
    [0.72, () => co('aid')],
    [1.93, () => co('card')],
    [3.32, () => co('move', 'play')],
  ])
  await open('investigate')
  await hit('open', 1)
  await ready()
  await take('evidence', 5, [
    [0.65, () => hit('cite', 1)],
    [1.55, () => hit('open', 2)],
    [2.85, () => hit('cite', 2)],
    [3.68, () => hit('claim', 1)],
  ])
  await open('crisis')
  for (const v of ['stop', 'train', 'train', 'record']) await hit('order', v)
  await ready()
  await take('storm', 5, [
    [0.82, () => hit('order', 'release')],
    [1.85, () => hit('order', 'power')],
    [2.72, () => hit('order', 'bridge')],
    [3.66, () => hit('order', 'move')],
  ])
  await open('govern')
  await hit('give', 0)
  await hit('give', 1)
  await hit('give', 1)
  await ready()
  await take('policy', 5, [
    [0.76, () => hit('policy', 0)],
    [1.78, () => hit('give', 2)],
    [2.58, () => hit('give', 0)],
    [3.74, () => hit('ratify')],
  ])
  await open('hub')
  await p.locator('.hall-hero').click()
  await hit('person', 4)
  await hit('choose')
  await open('walk')
  await hit('travel', 'roof')
  await p.waitForSelector('#scene[data-resident="13"]')
  await ready()
  await take('roof', 5, [
    [0.46, () => p.keyboard.down('d')],
    [1.42, () => p.keyboard.up('d')],
    [2.15, () => p.keyboard.down('s')],
    [2.89, () => p.keyboard.up('s')],
  ])
  await open()
  await take('end', 5)
  console.log('实机采集完成', counter, frames)
  assert.equal(frames, 2520)
  const suite = await build({
    entryPoints: ['src/audio.js'],
    format: 'iife',
    globalName: 'AudioSuite',
    bundle: true,
    write: false,
    platform: 'browser',
  })
  const studio = await b.newPage()
  await studio.addScriptTag({ content: suite.outputFiles[0].text })
  const base64 = await studio.evaluate(
    async (events) => {
      const ac = new OfflineAudioContext(1, 48000 * 16, 48000)
      const output = []
      let t = 0
      window.AudioContext = class {
        get currentTime() {
          return t
        }
        get destination() {
          return ac.destination
        }
        createOscillator() {
          return ac.createOscillator()
        }
        createGain() {
          return ac.createGain()
        }
      }
      const engine = AudioSuite.createMusic(() => ({ music: false, sfx: true }))
      window.dispatchEvent(new Event('pointerdown'))
      for (const cue of events) {
        t = cue.time
        engine.sound(cue.sound)
      }
      const pcm = (await ac.startRendering()).getChannelData(0)
      const buf = new Uint8Array(pcm.buffer)
      for (let i = 0; i < buf.length; i += 12000)
        output.push(String.fromCharCode(...buf.subarray(i, i + 12000)))
      return btoa(output.join(''))
    },
    cues.map((c) => ({ ...c, time: c.time - cues[0].time }))
  )
  // 区分每次打击与乐谱音效。
  fs.writeFileSync(path.join(folder, 'fx.pcm'), Buffer.from(base64, 'base64'))
  fs.writeFileSync(path.join(folder, 'cues.json'), JSON.stringify(cues, null, 2))
  fs.writeFileSync(path.join(folder, 'playlist.txt'), listing.join('\n') + '\n')
} catch (e) {
  console.log((await p.locator('body').innerText()).slice(0, 550), errors)
  await p.screenshot({ path: path.join(folder, 'failure.png') })
  throw e
} finally {
  await b.close()
  server.closeAllConnections()
  server.close()
}
