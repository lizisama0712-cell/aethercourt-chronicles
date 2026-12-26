import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import path from 'node:path'
import fs from 'node:fs'
import { createServer } from '../tools/http.mjs'
const server = createServer(path.resolve('dist'), false)
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
const origin = 'http://127.0.0.1:' + server.address().port + '/'
const b = await chromium.launch({
  channel: process.env.CHANNEL || 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
try {
  const p = await b.newPage({ viewport: { width: 1366, height: 768 } })
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text().slice(0, 350))
  })
  await p.goto(origin + '?page=walk')
  for (const place of ['hall', 'rail', 'market', 'archive', 'roof', 'light']) {
    await p.locator('[data-act=travel][data-v=' + place + ']').click({ timeout: 3400 })
    const i = ['hall', 'rail', 'market', 'light', 'archive', 'roof'].indexOf(place)
    await p.waitForSelector('#scene[data-resident="' + (8 + i) + '"]', { timeout: 9000 })
    await p.waitForTimeout(350)
    if (process.env.CAPTURES)
      await p.screenshot({
        path: path.join(process.env.CAPTURES, place + '-walk.jpg'),
        quality: 91,
      })
    await p.locator('[data-act=talk]').click()
    await p.waitForSelector('#scene[data-model="' + (8 + i) + '"]', { timeout: 9000 })
    assert.equal(await p.locator('[data-act=answer]').count(), 2)
    if (process.env.CAPTURES)
      await p.screenshot({
        path: path.join(process.env.CAPTURES, place + '-talk.jpg'),
        quality: 91,
      })
    await p
      .locator('[data-act=answer]')
      .nth(i % 2)
      .click()
    await p.locator('.visit .actions [data-act=goodbye]').click()
    await p.locator('[data-act=talk]').click()
    assert.equal(await p.locator('[data-act=answer]').count(), 0)
    if (place === 'rail') {
      for (const [n, alias] of ['kin', 'traveler'].entries()) {
        await p.locator('[data-act=contact][data-v="' + alias + '"]').click()
        await p.waitForSelector('#scene[data-model="' + (14 + n) + '"]')
        await p.locator('[data-act=answer]').nth(n).click()
      }
    }
    await p.keyboard.press('Escape')
    const seek = p.locator('[data-act=inspect]')
    for (let i = 0; i < 2; i++) {
      await seek.click({ timeout: 3000 })
      await p.waitForFunction(
        () => document.querySelector('[data-act=inspect]')?.textContent.includes('查阅'),
        null,
        { timeout: 18000 }
      )
      await seek.click()
      console.log(place, await p.locator('.letter h2').textContent({ timeout: 3000 }))
      await p.locator('[data-act=fold]').click()
      assert.deepEqual(errors, [])
    }
  }
  assert.match(await p.locator('.walk-head').textContent(), /12 \/ 12/)
  await p.reload()
  assert.match(await p.locator('.walk-head').textContent(), /12 \/ 12/)
  await p.locator('[data-act=talk]').click()
  assert.equal(await p.locator('[data-act=answer]').count(), 0)
  const s = await p.evaluate(() => JSON.parse(localStorage.getItem('aethercourt/v1/auto')))
  assert.equal(s.evidence.filter((e) => e.id.startsWith('visit-')).length, 8)
  assert.equal(s.evidence.filter((e) => e.id.startsWith('mail-')).length, 12)
  assert.equal(s.bonds[0], 20)
  assert.deepEqual(errors, [])
  console.log('已核对六场景的十二封信、八次街访、重读和重载。')
} finally {
  await b.close()
  server.closeAllConnections()
  server.close()
}
