/** 使用本地 Three.js 与 Chrome 渲染实际 GLB 的正侧背视图，无外部请求。 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { build } from 'esbuild'
import { cast } from '../src/cast.js'

const folder = path.dirname(fileURLToPath(import.meta.url))
const args = process.argv.slice(2)
const proof = args.find((s) => s.startsWith('--proof='))?.slice(8)
const chartsOnly = args.includes('--charts')
const models = args.find((s) => s.startsWith('--models='))?.slice(9)
const output = proof ? path.resolve(proof) : path.join(folder, 'sheets')
await mkdir(output, { recursive: true })
const ids = args.filter((s) => /^[0-7]$/.test(s)).map(Number)
if (((chartsOnly && ids.length) || models) && !proof)
  throw Error('选取局部图或草模时请提供 --proof=目录')
const { outputFiles } = await build({
  entryPoints: [path.join(folder, 'sheets.browser.js')],
  platform: 'browser',
  write: false,
  bundle: true,
  format: 'iife',
  minify: true,
})
const browser = await chromium.launch({
  channel: process.env.PLAYWRIGHT_CHANNEL || 'chrome',
  headless: true,
  args: ['--enable-unsafe-swiftshader'],
})

async function save(name, uri, isPortrait = false) {
  const data = Buffer.from(uri.split(',')[1], 'base64')
  const directory = isPortrait && !proof ? path.join(folder, '..', 'assets', 'art') : output
  await mkdir(directory, { recursive: true })
  const filename = path.join(
    directory,
    name + (uri.startsWith('data:image/webp') ? '.webp' : '.png')
  )
  await writeFile(filename, data)
  console.log(filename)
}

const choir = [
  ['沈女士', '长期订户', '丝绒帽 · 订阅金卡', '#e9b598'],
  ['贺师傅', '夜班钳工', '防护盔 · 扳手', '#f1b768'],
  ['梨梨', '玻璃摊主', '围裙 · 彩玻璃瓶', '#99eee0'],
  ['青石', '灯匠', '护目镜 · 黄铜灯', '#f9d26f'],
  ['唐宜', '译校学生', '学帽 · 双语字典', '#c9c1ff'],
  ['简叔', '摆渡人', '水手帽 · 缆绳', '#96ceff'],
  ['许先生', '遇难者家属', '旧怀表 · 黑伞', '#aadbd8'],
  ['阿苇', '夜校生与旅客', '书包 · 站台折图', '#ffc09b'],
].map(([name, title, prop, color], id) => ({ id, name, title, prop, color }))

try {
  const page = await browser.newPage()
  page.on('console', (m) => {
    if (m.type() === 'error') console.error(m.text())
  })
  await page.setContent('<!doctype html><meta charset="utf-8">')
  await page.addScriptTag({ content: outputFiles[0].text })
  for (const dir of ['cast', 'choir']) {
    if (args.includes('--cast') && dir !== 'cast') continue
    if (args.includes('--choir') && dir !== 'choir') continue
    const people = dir === 'cast' ? cast : choir
    await page.evaluate((opts) => window.plates.start(opts), { dir, proof: !!proof })
    for (const person of people) {
      const { id } = person
      if (ids.length && !ids.includes(id)) continue
      const content = await readFile(
        path.join(models || path.join(folder, '..', 'assets', dir), id + '.glb')
      )
      const name = dir === 'cast' ? String(id) : 'choir-' + id
      if (chartsOnly) {
        await page.evaluate((source) => window.plates.load(source), content.toString('base64'))
        await page.evaluate((p) => window.plates.expressions(p), person)
        continue
      }
      await save(
        name,
        await page.evaluate((data) => window.plates.sheet(data), {
          source: content.toString('base64'),
          person,
        })
      )
      if (!ids.length) await page.evaluate((p) => window.plates.expressions(p), person)
      if (dir === 'choir') {
        await save(
          'resident-' + id,
          await page.evaluate((p) => window.plates.portrait(p), person),
          true
        )
      }
      if (dir === 'cast' && [1, 4].includes(id)) {
        const variant = id === 1 ? '解锁' : '分饭后'
        await save(
          name + '-' + variant,
          await page.evaluate((data) => window.plates.sheet(data), {
            person,
            variant,
          })
        )
      }
    }
    if (!ids.length || chartsOnly) {
      if (!chartsOnly) {
        await save(
          dir === 'cast' ? '全员' : '圣光合唱团',
          await page.evaluate(() => window.plates.roster())
        )
      }
      await save(
        dir === 'cast' ? '议会表情' : '市民表情',
        await page.evaluate(() => window.plates.chart())
      )
    }
  }
} finally {
  await browser.close()
}
