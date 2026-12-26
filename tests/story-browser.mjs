// 启动临时本机服务器，用隔离的浏览器上下文从头操作。先 npm run build，再 node tests/story-browser.mjs。
import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import path from 'node:path'
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { createServer } from '../tools/http.mjs'
import { dayPlan } from '../src/story/rota.js'
import { cases } from '../src/story/cases.js'
import { valid } from '../src/story/core.js'
import { script } from '../src/story/campaign.js'
import { witnesses } from '../src/story/witnesses.js'
import { letters } from '../src/story/letters.js'
import { PREF } from '../src/persistence.js'

const root = path.resolve(import.meta.dirname, '..')
const dev = process.argv.includes('--dev')
const preview = process.argv.includes('--preview')
const base = path.join(root, preview ? '.review' : dev ? '.dev' : 'dist')
const output = process.argv.find((arg) => arg.startsWith('--shots='))?.slice(8)
const viewport = process.argv.find((arg) => arg.startsWith('--size='))?.slice(7)
const mini = process.argv.includes('--quick')
const large = process.argv.includes('--large')
const flat = process.argv.includes('--flat')
const sizes = viewport
  ? [viewport.split('x').map(Number)]
  : [
      [1366, 768],
      [360, 740],
    ]
assert.ok(
  sizes.every(
    (s) => s.length === 2 && s.every((n) => Number.isInteger(n) && n >= 300 && n <= 5000)
  ),
  '尺寸示例 --size=390x844'
)
if (output) mkdirSync(output, { recursive: true })
assert.ok(existsSync(path.join(base, 'app.js')), '请先运行 npm run build')
const server = createServer(base, false, dev || preview ? root : undefined)
server.listen(0, '127.0.0.1')
await once(server, 'listening')
const origin = `http://127.0.0.1:${server.address().port}/`

async function launch() {
  for (const channel of [process.env.CHANNEL || 'chrome', 'msedge', undefined]) {
    try {
      return await chromium.launch({
        channel,
        headless: true,
        args: ['--disable-background-networking', '--enable-unsafe-swiftshader'],
      })
    } catch (err) {
      if (!channel) throw err
    }
  }
}

async function exercise(browser, width, height) {
  const size = `${width}x${height}`
  const p = await browser.newPage({
    viewport: { width, height },
    hasTouch: width <= 820,
    deviceScaleFactor: 1,
  })
  p.setDefaultTimeout(12000)
  const errors = [],
    samples = [],
    slips = []
  p.on('pageerror', (error) => errors.push(error.message))
  p.on('response', (res) => {
    if (res.status() >= 400) errors.push(res.status() + ' ' + res.url())
  })
  p.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text().slice(0, 200))
  })

  const locator = (action, v) =>
    p.locator(`[data-act="st-${action}"]` + (v == null ? '' : `[data-v="${v}"]`)).first()
  const click = (action, v) => locator(action, v).click()
  const go = (route) => p.locator(`[data-go="${route}"]`).first().click()
  const scene = async (id) => {
    if (height < 560 || flat) return
    await p.waitForFunction(
      (n) => document.querySelector('#scene')?.dataset.model === String(n),
      id
    )
  }
  const read = async () => {
    const state = await p.evaluate((key) => JSON.parse(localStorage.getItem(key)), PREF + 'auto')
    assert.ok(valid(state.story), JSON.stringify(state.story))
    return state
  }
  const screenshot = async (title) => {
    if (!output) return
    await p.waitForTimeout(310)
    await p.screenshot({ path: path.join(output, `${size}-${title}.png`) })
  }
  async function measure(title, keep = false) {
    const metrics = await p.evaluate(() => {
      const view = document.querySelector('#view')
      const all = [
        ...view.querySelectorAll('button,summary,p,small,h2,h3,input,.st-overline,.st-actions'),
      ].filter((el) => el.offsetParent)
      const btn = all.filter((el) => el.matches('button,summary,input') && !el.disabled)
      const bad = all
        .filter((el) => {
          const r = el.getBoundingClientRect()
          return (
            r.left < -1 || r.right > window.innerWidth + 1 || el.scrollWidth > el.clientWidth + 2
          )
        })
        .map((el) => [el.className, el.textContent.slice(0, 17)])
      const overlap = []
      for (let i = 0; i < btn.length; i++)
        for (let j = i + 1; j < btn.length; j++) {
          const a = btn[i].getBoundingClientRect(),
            b = btn[j].getBoundingClientRect()
          if (
            Math.min(a.right, b.right) - Math.max(a.left, b.left) > 4 &&
            Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 4
          ) {
            overlap.push([
              btn[i].dataset.act || btn[i].tagName,
              btn[j].dataset.act || btn[j].tagName,
            ])
          }
        }
      return {
        scrollX: view.scrollWidth - view.clientWidth,
        scrollY: view.scrollHeight - view.clientHeight,
        bad,
        overlap,
      }
    })
    const issue = metrics.scrollX > 1 || metrics.bad.length || metrics.overlap.length
    if (issue) slips.push({ title, ...metrics })
    samples.push({ title, ...metrics })
    if (keep || issue) await screenshot(title)
  }

  async function nextLines(prefix, action = 'next', preferred = []) {
    let n = 0
    while (await locator(action).count()) {
      assert.ok(n < 35, '对白未结束 ' + prefix)
      if (n === 0 || preferred.includes(n)) await measure(prefix + '-' + n, preferred.includes(n))
      await click(action)
      n++
    }
    assert.ok(n, '未读取对白 ' + prefix)
  }

  async function puzzle(id) {
    const item = cases[id]
    await measure('action' + id, true)
    if (item.type === 'budget') {
      const first = p.locator('.st-meter').first()
      await first.focus()
      await p.keyboard.press('End')
      assert.equal((await read()).story.run.answer[0], item.total)
      await p.keyboard.press('ArrowLeft')
      assert.equal((await read()).story.run.answer[0], item.total - 1)
      await p.keyboard.press('Home')
      assert.equal((await read()).story.run.answer[0], 0)
      for (const [i, n] of item.answer.entries()) {
        const range = p.locator('.st-meter').nth(i)
        const rect = await range.boundingBox()
        await range.click({
          position: { x: 8 + (n / item.total) * (rect.width - 16), y: rect.height / 2 },
        })
        assert.equal((await read()).story.run.answer[i], n)
      }
      await measure('allocated' + id, true)
    } else {
      const steps =
        item.type === 'talk'
          ? item.steps.map((s) => s[2])
          : item.type === 'bridge'
            ? [0, 1, 2, 2, 2, 3, 5]
            : item.type === 'relay'
              ? [1, 4, 5, 8]
              : item.answer
      for (const [j, n] of steps.entries()) {
        await click('mark', n)
        if ([4, 10].includes(id)) await measure(`action${id}-${j}`, j === 1 || j === 4)
      }
    }
    if ([4, 9, 10].includes(id)) {
      const before = await read()
      await p.reload()
      await p.locator('[data-ui="resume"]').click()
      await p.locator('.st-root').waitFor()
      assert.deepEqual((await read()).story, before.story)
    }
    await click('solve')
  }

  async function citizens() {
    await click('citizen', 0)
    for (const [i, person] of witnesses.entries()) {
      await click('citizen', i)
      await scene(person.actor ?? 'none')
      assert.equal(await p.locator('.st-public .st-person h3').textContent(), person.name)
      await measure('citizen' + i, true)
      if (person.mail != null) {
        await click('seek-mail')
        const chosen = p.locator('.walk-places [aria-pressed="true"]')
        assert.equal(await chosen.getAttribute('data-v'), person.scene)
        assert.equal((await read()).activities.place, person.scene)
        await p.locator('[data-ui="back"]').click()
        if (!(await p.locator('.st-public').count())) await click('citizen', 0)
      }
    }
    await click('close-public')
  }

  // 在主线和个人约定各停一句，写入手动档，前进后再恢复。两条线均需回到原句和原镜头。
  async function bookmark() {
    await p.keyboard.press('ArrowRight')
    assert.equal((await read()).story.run.line, 1)
    await p.keyboard.press('ArrowLeft')
    assert.equal((await read()).story.run.line, 0)
    await p.locator('.st-sentence').click()
    await p.locator('.st-transcript summary').click()
    assert.equal(await p.locator('.st-speech').count(), 2)
    await p.keyboard.press('Escape')
    assert.equal(await p.locator('.st-transcript[open]').count(), 0)
    for (let i = 0; i < 4; i++) await click('next')
    await scene(0)
    const sentence = await p.locator('.st-sentence').textContent()
    await go('chapters')
    await go('daily')
    await click('pick-person', 4)
    await scene(4)
    await click('visit', 0)
    await click('side-next')
    const sideText = await p.locator('.st-sentence').textContent()
    await go('hub')
    await go('saves')
    const write = p.locator('.save-row [data-act="write"]').first()
    const restore = p.locator('.save-row [data-act="read"]').first()
    await write.waitFor()
    for (let retry = 0; retry < 3 && !(await restore.count()); retry++) {
      await p.waitForTimeout(180)
      await write.click()
      await restore.waitFor({ timeout: 1800 }).catch(() => {})
    }
    await restore.waitFor()
    const before = await read()
    await go('hub')
    await go('story')
    await scene(0)
    assert.equal(await p.locator('.st-sentence').textContent(), sentence)
    await click('next')
    assert.equal((await read()).story.run.line, 6)
    await go('hub')
    await go('daily')
    await click('side-next')
    await go('hub')
    await go('saves')
    await restore.click()
    await p.locator('[data-ui="confirm"]').click()
    await go('daily')
    const restored = await read()
    assert.deepEqual(restored.story, before.story)
    assert.equal(await p.locator('.st-sentence').textContent(), sideText)
    await click('pause-side')
    await go('hub')
    await go('story')
    await scene(0)
    assert.equal(await p.locator('.st-sentence').textContent(), sentence)
    await measure('manual-restored', true)
    for (let i = 0; i < 5; i++) await click('prev')
  }

  async function campaign() {
    const shots = [[0, 5, 7], [2], [3, 6], [3, 6], [3], [6], [4], [4], [6], [3], [5], [2, 6]]
    for (let id = 0; id < (mini ? 3 : 12); id++) {
      if (id > 0) await click('continue')
      await nextLines('intro' + id, 'next', shots[id])
      await puzzle(id)
      await nextLines('finding' + id, 'next', id === 4 ? [2] : id === 10 ? [0] : [])
      await click('option', id % 3)
      const expected = (await p.locator('.st-forecast b').allTextContents()).map(Number)
      await measure('vote' + id, id % 3 === 0 || id === 11)
      await click('decide')
      await nextLines('result' + id, 'next', id === 11 ? [6] : [])
      const st = await read()
      assert.equal(st.story.history.length, id + 1)
      assert.deepEqual(
        expected,
        ['trust', 'power', 'order', 'credit'].map((k) => st.city[k])
      )
      assert.equal(st.evidence.filter((e) => e.id.startsWith('chronicle-')).length, id + 1)
      assert.equal(st.evidence.at(-1).title, script[id].file.title)
      await measure('report' + id, id === 0 || id === 10 || id === 11)
    }
    if (mini) {
      await go('chapters')
      await go('daily')
      return
    }
    await click('continue')
    await measure('epilogue', true)
    const snapshot = await read()
    assert.ok(snapshot.story.finished)
    await go('chapters')
    await click('citizen', 0)
    assert.equal(await p.locator('.st-public-words li').count(), 2)
    await measure('final-citizen', true)
    await click('close-public')
    await click('tab', 0)
    await click('open', 0)
    await nextLines('review')
    await puzzle(0)
    await nextLines('review-finding')
    await click('option', 2)
    await click('decide')
    await nextLines('review-result')
    await click('return-live')
    const after = await read()
    for (const key of ['log', 'city', 'bonds', 'memories', 'evidence'])
      assert.deepEqual(after[key], snapshot[key])
    await go('daily')
  }

  async function daily() {
    await measure('daily', true)
    for (let hero = 0; hero < (mini ? 1 : 8); hero++) {
      await click('pick-person', hero)
      await scene(hero)
      await click('visit', 0)
      for (let ep = 0; ep < 3; ep++) {
        if (ep > 0) await click('next-visit')
        await nextLines(`letter${hero}-${ep}`, 'side-next', hero === 4 && ep === 2 ? [3] : [])
        const choice = (hero + ep) % 2
        await click('side-option', choice)
        await click('side-decide')
        await click('side-next')
        const state = await read()
        assert.equal(state.story.side[hero].length, ep + 1)
        assert.equal(state.story.side[hero].at(-1), choice)
        await measure(`side-report${hero}-${ep}`, ep === 2 && hero === 4)
      }
      await click('pause-side')
      assert.equal(await p.locator('.st-daily h3').textContent(), letters[hero].title)
      await measure('letter-end' + hero, hero === 7)
    }
    await click('rota')
    for (let day = 0; day < (mini ? 1 : 3); day++) {
      if (day) await click('new-day')
      await measure('rota' + day, day === 0)
      for (const n of dayPlan(day).order) await click('place', n)
      await click('send-team')
      await measure('rota-complete' + day, day === 0)
      assert.ok((await read()).story.rota.done)
    }
    await go('home')
    await p.reload()
    await p.locator('[data-ui="resume"]').click()
    await p.locator('.st-rota').waitFor()
    const st = await read()
    assert.equal(st.evidence.length, mini ? 4 : 20)
    assert.equal(st.story.side.flat().length, mini ? 3 : 24)
  }

  try {
    await p.addInitScript(
      ([k, quality, large]) => {
        localStorage.setItem(
          k + 'prefs',
          JSON.stringify({ quality, large, music: false, sfx: false, motion: true, volume: 30 })
        )
      },
      [PREF, flat ? 'off' : width > 900 ? 'high' : 'low', large]
    )
    await p.goto(origin)
    await go('hub')
    await go('chapters')
    await measure('chapters', true)
    await citizens()
    await click('resume')
    await bookmark()
    await campaign()
    await daily()
    assert.deepEqual(errors, [])
    assert.deepEqual(slips, [])
    const s = await read()
    console.log(
      `${size} 通过 ${samples.length} 处界面检查，共 ${s.story.history.length} 场、${s.story.side.flat().length} 次约定、${s.story.rota.day + 1} 日交班。`
    )
  } catch (e) {
    await screenshot('fail')
    console.error(size, '最近检查', samples.at(-1), errors.slice(0, 4), slips.slice(0, 4))
    throw e
  } finally {
    if (output)
      writeFileSync(
        path.join(output, size + '.json'),
        JSON.stringify({ errors, samples, slips }, null, 2)
      )
    await p.close()
  }
}

let browser
try {
  browser = await launch()
  for (const [width, height] of sizes) await exercise(browser, width, height)
} finally {
  await browser?.close()
  server.closeAllConnections()
  server.close()
}
