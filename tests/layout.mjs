import { chromium } from 'playwright'
import { createServer } from '../tools/http.mjs'
import path from 'node:path'
import fs from 'node:fs'
import assert from 'node:assert/strict'

const server = createServer(path.resolve('dist'), false)
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const origin = 'http://127.0.0.1:' + server.address().port + '/'
const clips = process.env.CAPTURES
if (clips) fs.mkdirSync(clips, { recursive: true })
const errors = []
const b = await chromium.launch({
  channel: process.env.CHANNEL || 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
const snapshots = []
function inspect() {
  const main = document.querySelector('#view')
  const messages = []
  if (main.scrollWidth > main.clientWidth + 3)
    messages.push('页面横向溢出 ' + (main.scrollWidth - main.clientWidth))
  if (main.querySelector('.boot')) messages.push('启动失败')
  const b = document.querySelector('#bar')
  if (b.scrollWidth > b.clientWidth + 3) messages.push('工具条溢出')
  const buttons = [
    ...document.querySelectorAll(
      '.menu-opt,.walk-pad,.walk-commands button,.walk-head,.walk-places button,.lineup button,.hall-tabs button,.hall-hero,.spin-tools,.shortcut button'
    ),
  ]
  const visible = buttons.filter(
    (el) => el.checkVisibility() && el.getBoundingClientRect().width > 0
  )
  for (const [n, el] of visible.entries()) {
    const a = el.getBoundingClientRect(),
      text = (t) => t.textContent.trim().replace(/\s+/g, '').slice(0, 12) || t.classList.value
    if (a.top < -1 || a.left < -1 || a.right > innerWidth + 1 || a.bottom > innerHeight + 1)
      messages.push(text(el) + ' 在屏外')
    for (const before of visible.slice(0, n)) {
      const q = before.getBoundingClientRect()
      const dx = Math.min(q.right, a.right) - Math.max(q.left, a.left)
      const dy = Math.min(q.bottom, a.bottom) - Math.max(q.top, a.top)
      if (dx > 3 && dy > 3) messages.push(text(el) + ' 与 ' + text(before) + ' 重叠')
    }
  }
  return messages
}
try {
  for (const [width, height] of [
    [390, 844],
    [320, 568],
    [844, 390],
    [740, 360],
    [820, 510],
    [1024, 768],
    [1440, 900],
  ]) {
    const p = await b.newPage({ viewport: { width, height }, hasTouch: width < 900 })
    p.setDefaultTimeout(7000)
    p.on('pageerror', (err) => errors.push(err.message))
    p.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text().slice(0, 200))
    })
    const click = (sel) => p.locator(sel).filter({ visible: true }).first().click()
    const go = (name) => click('[data-go="' + name + '"]')
    const shot = async (name) => {
      const probe = await p.evaluate(inspect)
      if (probe.length) snapshots.push({ width, name, probe })
      if (clips) {
        await p.waitForTimeout(400)
        await p.screenshot({ path: path.join(clips, width + '-' + name + '.jpg'), quality: 93 })
      }
    }
    await p.goto(origin)
    await p.waitForSelector('[data-ready="true"]')
    await shot('start')
    await go('hub')
    await p.waitForSelector('[data-model="0"]')
    await shot('hub')
    await go('select')
    await shot('select')
    await click('[data-act=person][data-v="4"]')
    await click('[data-act=choose]')
    await go('cast')
    await click('[data-act=person][data-v="7"]')
    await p.waitForSelector('[data-model="7"]')
    await shot('cast')
    await click('[data-act=moves]')
    await shot('moves')
    await click('[data-act=tie]')
    await shot('bonds')
    await go('hub')
    await go('walk')
    await click('[data-act=travel][data-v="roof"]')
    await p.waitForSelector('[data-resident="13"]')
    await shot('walk')
    await p.keyboard.down('Shift')
    await p.keyboard.down('s')
    await p.waitForTimeout(830)
    await p.keyboard.up('s')
    await p.keyboard.up('Shift')
    await shot('edge')
    await click('[data-act=travel][data-v="rail"]')
    await click('[data-act=talk]')
    await click('[data-act=contact][data-v="kin"]')
    await p.waitForSelector('[data-model="14"]')
    await shot('visit')
    await click('[data-act=answer][data-v="0"]')
    await click('.visit .actions [data-act=goodbye]')
    await go('hub')
    await go('tasks')
    await shot('tasks')
    await go('home')
    await shot('resume')
    await go('settings')
    await shot('settings')
    await go('saves')
    await shot('saves')
    await p.close()
    console.log('检查屏幕', width, height, snapshots.filter((m) => m.width === width).length)
  }
  console.log(JSON.stringify(snapshots))
  assert.deepEqual(errors, [])
  assert.deepEqual(snapshots, [])
} finally {
  await b.close()
  server.closeAllConnections()
  server.close()
}
