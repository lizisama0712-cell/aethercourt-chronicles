import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'
import { createServer } from '../tools/http.mjs'
import { vignettes } from '../src/vignettes.js'
const server = createServer(path.resolve('dist'), false)
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const host = 'http://127.0.0.1:' + server.address().port + '/'
const browser = await chromium.launch({
  channel: process.env.CHANNEL || 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
const errors = []
const captures = process.env.CAPTURES
const alt = process.env.TEST_CAST
if (captures) fs.mkdirSync(captures, { recursive: true })
const view = await browser.newPage({ viewport: { width: 1440, height: 900 } })
view.setDefaultTimeout(8500)
view.on('pageerror', (e) => errors.push(e.message))
view.on('requestfailed', (r) => {
  if (r.url().includes('.glb')) errors.push('模型请求失败 ' + r.url())
})
view.on('console', (m) => {
  if (m.type() === 'error' || m.text().includes('GL_INVALID')) errors.push(m.text().slice(0, 350))
})
if (alt)
  await view.route('**/assets/cast/*.glb', (r) =>
    r.fulfill({
      path: path.join(alt, path.basename(r.request().url())),
      contentType: 'model/gltf-binary',
    })
  )
const click = (s) => view.locator(s).first().click()
const act = (a, value) =>
  click('[data-act="' + a + '"]' + (value !== undefined ? '[data-v="' + value + '"]' : ''))
const go = (r) => click('[data-go="' + r + '"]')
const model = (i, look = 'cast') =>
  view.waitForSelector('#scene[data-model="' + i + '"][data-edition="' + look + '"]')
const shot = async (name) => {
  if (captures) await view.screenshot({ path: path.join(captures, name + '.jpg'), quality: 93 })
}
const tick = () =>
  view.evaluate(
    () =>
      new Promise((r) =>
        requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))
      )
  )
const slider = view.locator('.venue-time')
async function seek(t) {
  await slider.evaluate((el, v) => {
    el.value = v
    el.dispatchEvent(new Event('input', { bubbles: true }))
  }, t)
  await tick()
}
async function layoutCheck() {
  const problem = await view.evaluate(() => {
    const nodes = [
      ...document.querySelectorAll(
        '.venue-title,.venue-camera,.venue-foot,.venue-strip button,.venue-slider,.spin-tools,.bio .actions button,.lineup'
      ),
    ].filter((o) => o.checkVisibility({ checkOpacity: true }))
    const bounds = nodes.map((o) => o.getBoundingClientRect())
    const issue = []
    for (const [i, el] of nodes.entries()) {
      const r = bounds[i]
      if (r.x < -0.1 || r.right > innerWidth + 0.1 || r.top < 0 || r.bottom > innerHeight + 1)
        issue.push(el.className + ' 在屏外')
      if (el.matches('button') && el.scrollWidth > el.clientWidth + 2)
        issue.push(el.textContent + ' 按钮溢出')
      for (let j = 0; j < i; j++) {
        if (el.contains(nodes[j]) || nodes[j].contains(el)) continue
        const b = bounds[j]
        if (
          Math.min(b.right, r.right) - Math.max(b.left, r.left) > 4 &&
          Math.min(b.bottom, r.bottom) - Math.max(b.top, r.top) > 4
        )
          issue.push(el.className + ' 压住 ' + nodes[j].className)
      }
    }
    return issue.map((e) => innerWidth + '×' + innerHeight + ' ' + e)
  })
  errors.push(...problem)
}
try {
  await view.goto(host + '?page=cast')
  await model(0)
  await act('showcase')
  await view.waitForSelector('#scene[data-cut="0"]')
  let count = 0
  for (let i = 0; i < 8; i++) {
    if (i > 0) await act('next')
    await model(i)
    const show = vignettes[i]
    assert.equal(await view.locator('.venue-title h2').innerText(), show.title)
    assert.ok(Number(await slider.getAttribute('max')) >= 14)
    for (const [j, cue] of show.shots.entries()) {
      await seek(cue.start + cue.seconds * 0.487)
      await view.waitForSelector(
        '#scene[data-cut="' +
          j +
          '"][data-action="' +
          cue.action +
          '"][data-face="' +
          cue.face +
          '"]'
      )
      assert.equal(await view.locator('.cue-text').innerText(), cue.subtitle)
      await shot(String(i) + '-' + j)
      count++
    }
    if (i === 4) {
      for (const [j, marker] of show.shots[3].strikes.entries()) {
        await seek(show.shots[3].start + marker)
        await shot('tap-' + j)
      }
      await seek(0)
      await act('play')
      await view.waitForFunction(() => Number(document.querySelector('.venue-time').value) > 0.22)
      await act('play')
      await tick()
      const t = Number(await slider.inputValue())
      await view.waitForTimeout(210)
      assert.equal(t, Number(await slider.inputValue()))
      await act('closer')
      await view.mouse.move(350, 332)
      await view.mouse.down()
      await view.mouse.move(550, 364, { steps: 7 })
      await view.mouse.up()
      await act('reset')
      await act('clean')
      assert.equal(await view.locator('#bar').isVisible(), false)
      await view.keyboard.press('Escape')
      assert.ok(await view.locator('#bar').isVisible())
      await seek(show.duration - 0.095)
      await act('repeat')
      await act('play')
      await view.waitForFunction(() => Number(document.querySelector('.venue-time').value) < 1.5)
      await act('repeat')
      await seek(show.duration - 0.12)
      await act('play')
      await view.waitForFunction(() => document.querySelector('[data-act=play]').title === '播放')
      await act('again')
      await view.waitForFunction(() => Number(document.querySelector('.venue-time').value) < 1.5)
    }
  }
  await act('next')
  await model(0)
  await act('previous')
  await model(7)
  for (const [w, h] of [
    [1440, 900],
    [1024, 768],
    [820, 510],
    [390, 844],
    [320, 568],
    [740, 360],
    [844, 390],
  ]) {
    await view.setViewportSize({ width: w, height: h })
    await view.waitForTimeout(240)
    await seek(0.784)
    await layoutCheck()
    await shot('venue-' + w)
    await seek(4.8)
    await layoutCheck()
  }
  await view.setViewportSize({ width: 1366, height: 768 })
  await click('[data-ui=back]')
  await view.waitForSelector('body[data-page=cast]')
  await model(7)
  await act('person', 4)
  await model(4)
  await act('portrait')
  await shot('portrait')
  await go('settings')
  await act('toggle', 'dolls')
  await act('quality', 'low')
  await click('[data-ui=back]')
  for (let i = 0; i < 8; i++) {
    await act('person', i)
    await model(i, 'dolls')
  }
  await act('person', 4)
  await act('showcase')
  await model(4, 'dolls')
  await seek(10.9)
  await view.waitForSelector('#scene[data-cut="3"]')
  await shot('low')
  await go('settings')
  await act('toggle', 'dolls')
  await act('quality', 'high')
  await click('[data-ui=back]')
  await model(4, 'cast')
  await view.reload()
  await model(0, 'cast')
  assert.deepEqual(errors, [])
  console.log('PASS', count, '个实景镜头，定位、暂停、复位、拖动、循环、返回、切换造型、七种视口')
} finally {
  await browser.close()
  server.closeAllConnections()
  server.close()
}
