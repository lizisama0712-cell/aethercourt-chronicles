import { chromium } from 'playwright'
import { createServer } from '../tools/http.mjs'
import assert from 'node:assert/strict'
import path from 'node:path'
import fs from 'node:fs'
const server = createServer(path.resolve('dist'))
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const origin = 'http://127.0.0.1:' + server.address().port + '/'
const b = await chromium.launch({
  channel: process.env.CHANNEL || 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [844, 390],
  ]) {
    const errors = []
    const page = await b.newPage({ viewport: { width, height } })
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text().slice(0, 200))
    })
    page.setDefaultTimeout(5500)
    await page.goto(origin + '?page=story')
    await page.waitForSelector('#scene[data-skyline="ascent"]')
    let double = false
    const scene = page.locator('#scene')
    for (let i = 0; i < 13; i++) {
      const nxt = page.locator('button[data-act="st-next"]')
      if (!(await nxt.count())) break
      await page.waitForFunction(() => document.querySelector('#scene').dataset.model !== 'loading')
      await page.waitForTimeout(i === 0 ? 490 : 180)
      if (await scene.getAttribute('data-resident')) double = true
      if (process.env.CAPTURES && [0, 5, 6, 7, 8, 9, 10, 11].includes(i)) {
        await page.screenshot({
          path: path.join(process.env.CAPTURES, 'story-' + width + '-' + i + '.jpg'),
          quality: 94,
        })
      }
      await nxt.click()
    }
    console.log({ width, double, errors })
    assert.equal(double, width >= 1000)
    assert.deepEqual(errors, [])
    await page.close()
  }
} finally {
  await b.close()
  server.closeAllConnections()
  server.close()
}
