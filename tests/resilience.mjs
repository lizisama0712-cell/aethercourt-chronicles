// 浏览器存储退化、多页签与显卡不可用均应可继续游戏，并给出真实的保存状态。
import { chromium } from 'playwright'
import { createServer } from '../tools/http.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'

const server = createServer(path.resolve('dist'), false)
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const origin = 'http://127.0.0.1:' + server.address().port + '/?page='
const browser = await chromium.launch({
  channel: process.env.CHANNEL || 'chrome',
  args: ['--disable-webgl'],
})
const errors = []
const click = (p, s) => p.locator(s).first().click({ timeout: 5000 })
const go = (p, key) => click(p, '[data-go="' + key + '"]')
const act = (p, key, value) =>
  click(p, '[data-act="' + key + '"]' + (value === undefined ? '' : '[data-v="' + value + '"]'))
const saves = async (p) => {
  await go(p, 'settings')
  await go(p, 'saves')
  await p.waitForSelector('.save-grid')
}
async function open(context, route, { denyIDB = false, quota = false } = {}) {
  const page = await context.newPage()
  page.on('pageerror', (e) => errors.push(e.message))
  page.setDefaultTimeout(6000)
  await page.addInitScript(
    ({ denyIDB, quota }) => {
      if (denyIDB)
        Object.defineProperty(window, 'indexedDB', {
          get() {
            throw new DOMException('denied', 'SecurityError')
          },
        })
      if (quota)
        Storage.prototype.setItem = function () {
          throw new DOMException('quota', 'QuotaExceededError')
        }
    },
    { denyIDB, quota }
  )
  await page.goto(origin + route)
  await page.waitForSelector('body[data-page="' + route + '"]')
  await page.waitForSelector('#scene[data-model="flat"]', { state: 'attached' })
  return page
}
async function snapshot(p) {
  return p.evaluate(() => JSON.parse(localStorage.getItem('aethercourt/v1/auto')))
}
async function dump(p) {
  const [event] = await Promise.all([p.waitForEvent('download'), act(p, 'export')])
  return JSON.parse(await fs.readFile(await event.path(), 'utf8'))
}
async function write(p, i = 0) {
  await act(p, 'write', i)
  await p.waitForSelector('[data-act="read"][data-v="' + i + '"]')
}
try {
  {
    const c = await browser.newContext()
    const stale = await open(c, 'walk')
    await stale.waitForSelector('.walk-commands.flat')
    const fresh = await open(c, 'walk')
    await act(fresh, 'travel', 'rail')
    await act(fresh, 'read', 0)
    const latest = await snapshot(fresh)
    assert.deepEqual(latest.activities.seen, ['mail-rail-0'])
    await act(stale, 'travel', 'light')
    await saves(stale)
    assert.match(await stale.locator('.storage-warning').innerText(), /另一窗口/)
    await write(stale)
    assert.deepEqual(await snapshot(stale), latest)
    const exported = await dump(stale)
    assert.equal(exported.activities.place, 'light')
    assert.equal(exported.activities.seen.length, 0)
    await act(stale, 'read', 0)
    await click(stale, '[data-ui=confirm]')
    await stale.waitForSelector('body[data-page=hub]')
    assert.equal((await snapshot(stale)).activities.place, 'light')
    await saves(stale)
    assert.equal(await stale.locator('.storage-warning').count(), 0)
    const restored = await snapshot(stale)
    await fresh.goto('about:blank')
    assert.deepEqual(await snapshot(stale), restored)
    await c.close()
    console.log('PASS 两个窗口的旧进度隔离、独立保存、导出、确认读档与关窗保护')
  }
  {
    const c = await browser.newContext()
    const p = await open(c, 'walk', { denyIDB: true })
    await act(p, 'travel', 'archive')
    await saves(p)
    await write(p, 2)
    const q = await open(c, 'saves')
    await q.waitForSelector('[data-act=read][data-v="2"]')
    await act(q, 'read', 2)
    await click(q, '[data-ui=confirm]')
    await q.waitForSelector('body[data-page=hub]')
    assert.equal((await snapshot(q)).activities.place, 'archive')
    await c.close()
    console.log('PASS 数据库禁用时的手记降级与恢复')
  }
  {
    const c = await browser.newContext()
    const p = await open(c, 'walk', { denyIDB: true, quota: true })
    await act(p, 'travel', 'roof')
    await act(p, 'read', 1)
    await saves(p)
    assert.match(await p.locator('.storage-warning').innerText(), /无法写入/)
    await act(p, 'write', 0)
    await p.getByText(/手记未能写入/).waitFor()
    assert.equal(await p.locator('[data-act=read]').count(), 0)
    const data = await dump(p)
    assert.equal(data.format, 'aethercourt-1')
    assert.deepEqual(data.activities.seen, ['mail-roof-1'])
    assert.equal(await snapshot(p), null)
    await c.close()
    console.log('PASS 两种存储同时不可用会保留进度供导出，失败不冒充成功')
  }
  {
    const c = await browser.newContext()
    const p = await open(c, 'walk')
    await p.evaluate(() => localStorage.setItem('aethercourt/v1/auto', 'broken'))
    const q = await open(c, 'saves')
    await q.waitForSelector('[data-act=recovery]')
    const [event] = await Promise.all([q.waitForEvent('download'), act(q, 'recovery')])
    assert.equal(await fs.readFile(await event.path(), 'utf8'), 'broken')
    await c.close()
    console.log('PASS 异常自动档可保留导出')
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  await new Promise((r) => server.close(r))
}
