import { chromium } from 'playwright'
import path from 'node:path'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import { createServer } from '../tools/http.mjs'

const source = path.resolve(process.env.METRIC_ROOT || 'dist')
const server = createServer(source, false)
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const host = 'http://127.0.0.1:' + server.address().port + '/'
const b = await chromium.launch({ channel: 'chrome' })
const x = await b.newPage({ viewport: { width: 1920, height: 1080 } })
const errors = [],
  records = []
x.setDefaultTimeout(16000)
x.on('pageerror', (e) => errors.push(e.message))
await x.addInitScript(() => {
  const count = (window.renderCount = { draws: 0, all: [], last: 0, active: false })
  function frame() {
    if (count.active && count.draws > 0) count.all.push([performance.now(), count.draws])
    count.draws = 0
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
  for (const key of [
    'drawElements',
    'drawArrays',
    'drawElementsInstanced',
    'drawArraysInstanced',
  ]) {
    const target = WebGL2RenderingContext.prototype
    const original = target[key]
    target[key] = function (...args) {
      if (this.canvas.id === 'scene') count.draws++
      return Reflect.apply(original, this, args)
    }
  }
})
const wait = (t) => x.waitForTimeout(t)
const act = (name, value) =>
  x
    .locator('[data-act="' + name + '"]' + (value === undefined ? '' : '[data-v="' + value + '"]'))
    .first()
    .click()
const go = async (name) =>
  x
    .locator('[data-go="' + name + '"]')
    .first()
    .click()
async function run(section, quality, seconds) {
  await wait(1250)
  await x.evaluate(() => {
    renderCount.active = true
    renderCount.all = []
  })
  await wait(seconds * 1000)
  const sample = await x.evaluate(() => {
    renderCount.active = false
    const c = document.querySelector('#scene')
    return { w: c.width, h: c.height, times: renderCount.all, status: c.dataset.model }
  })
  assert.ok(sample.times.length > seconds * 3)
  const intervals = sample.times
    .slice(1)
    .map((v, i) => v[0] - sample.times[i][0])
    .sort((a, b) => a - b)
  const ms = sample.times.at(-1)[0] - sample.times[0][0]
  const stat = {
    quality,
    section,
    size: sample.w + '×' + sample.h,
    frames: sample.times.length,
    ms: Math.round(ms),
    hz: Math.round((intervals.length * 10000) / ms) / 10,
    ms50: +intervals[Math.floor(intervals.length / 2)].toFixed(2),
    ms99: +intervals[Math.floor(0.99 * intervals.length)].toFixed(2),
    draws: Math.round(sample.times.reduce((s, v) => s + v[1], 0) / sample.times.length),
  }
  records.push(stat)
  console.log(JSON.stringify(stat))
}
try {
  await x.goto(host, { waitUntil: 'domcontentloaded' })
  await x.waitForFunction(() => document.querySelector('#scene').dataset.ready === 'true')
  const signature = await x.evaluate(() => {
    const gl = document.querySelector('#scene').getContext('webgl2'),
      ext = gl.getExtension('WEBGL_debug_renderer_info')
    return {
      renderer: ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),
      first: Math.round(performance.now()),
    }
  })
  signature.browser = b.version()
  console.log(JSON.stringify(signature))
  for (const quality of ['high', 'low']) {
    await go('settings')
    await act('quality', quality)
    await go('hub')
    await x.waitForSelector('#scene[data-model="0"]')
    await run('hub', quality, 4)
    await go('cast')
    await act('person', 4)
    await x.waitForSelector('#scene[data-model="4"][data-edition="cast"]')
    await act('showcase')
    await x.waitForSelector('#scene[data-cut="0"]')
    await run('hall-scene', quality, 13)
    await go('hub')
    await go('walk')
    await act('travel', 'market')
    await x.waitForSelector('#scene[data-resident="10"]')
    await x.keyboard.down('d')
    await run('market', quality, 6)
    await x.keyboard.up('d')
    await go('hub')
  }
  assert.deepEqual(errors, [])
  const target = path.resolve(process.env.METRIC_PATH || 'reports/frame-times.json')
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, JSON.stringify({ signature, records }, null, 2))
} finally {
  await b.close()
  server.closeAllConnections()
  server.close()
}
