// 从同一份游戏源码导出可由其他引擎复用的资产和纯数据，并对每张地图做几何回读。
import path from 'node:path'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { chromium } from 'playwright'
import { build } from 'esbuild'
import { cast, places, stats, acts, chapters } from '../src/cast.js'
import { vignettes, lenses, strikes } from '../src/vignettes.js'
import { layout } from '../src/world-layout.js'
import { scenes } from '../src/story/catalog.js'
import { script, endings } from '../src/story/campaign.js'
import { cases as puzzles } from '../src/story/cases.js'
import { letters as daily } from '../src/story/letters.js'
import { witnesses } from '../src/story/witnesses.js'
import { letters, letterCode } from '../src/letters.js'
import { contacts, residentFor, testimony } from '../src/interviews.js'
import { cases as inquiries } from '../src/inquiries.js'
import { service, weeks, newCrisis, limit } from '../src/civic.js'
import { PROFILES as personalities } from '../src/council/profiles.js'
import * as rules from '../src/council/library.js'
import { fullName, resolveCard, judge } from '../src/council/cards.js'
import { begin, pump } from '../src/council/engine.js'
import { publicRecord } from '../src/council/projection.js'

const output = path.resolve(process.argv[2] || 'exchange')
if (
  output === process.cwd() ||
  (fs.existsSync(output) &&
    !fs.existsSync(path.join(output, 'exchange-version.txt')) &&
    fs.readdirSync(output).length)
)
  throw Error('请指定新的导出目录')
const save = (key, value) => {
  const file = path.join(output, key)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, value)
}
save('exchange-version.txt', 'Aethercourt Asset Exchange 1.0\n')
function data(key, value) {
  const json = JSON.stringify(
    value,
    (name, v) => {
      if (
        typeof v === 'function' ||
        v === undefined ||
        (typeof v === 'number' && !Number.isFinite(v))
      )
        throw Error('非纯数据 ' + key + '.' + name)
      return v
    },
    2
  )
  save('data/' + key + '.json', json + '\n')
  assert.deepEqual(
    JSON.parse(fs.readFileSync(path.join(output, 'data', key + '.json'))),
    JSON.parse(JSON.stringify(value))
  )
}
assert.equal(script.length, 12)
assert.equal(daily.length, 8)
assert.deepEqual(
  chapters,
  scenes.map((x) => x.title)
)
assert.equal(
  script.reduce((n, s) => n + s.choices.length, 0),
  36
)
assert.deepEqual(
  cast.map((h) => h.name),
  rules.NAMES
)
data('campaign', {
  acts,
  stats,
  scenes: scenes.map((scene, i) => ({ ...scene, ...script[i], puzzle: puzzles[i] })),
  endings,
})
data('personal', { daily })
assert.equal(vignettes.length, 8)
assert.equal(
  vignettes.reduce((n, v) => n + v.shots.length, 0),
  40
)
data('cinema', { lenses, vignettes, strikes })
for (const file of ['CC0-1.0.txt', 'ASSETS_LICENSE.md', 'sources.json'])
  save('licenses/' + file, fs.readFileSync('models/atelier/wear/' + file))
data('people', { cast, witnesses, testimony, personalities })
const locations = Object.keys(places).map((id) => ({
  id,
  name: places[id],
  file: 'scenes/' + id + '.glb',
  contacts: contacts(id).map((key) => ({ key, actor: residentFor(key).actor })),
  letters: letters[id].map(([title, from, text], index) => ({
    id: letterCode(id, index),
    anchor: 'Anchor_Mail_' + index,
    title,
    from,
    text,
  })),
}))
data('locations', { layout, locations })
data(
  'council',
  Object.fromEntries(Object.entries(rules).filter(([, v]) => typeof v !== 'function'))
)
data('civic', {
  inquiries,
  service,
  weeks,
  turns: [false, true].map((hard) => limit(newCrisis(hard))),
})
// 这些标准答案由本地规则自动生成。全是固定种子的虚拟对局，与玩家存档无关。
const fixtures = []
const plain = rules.preset('learn')
const piece = (id) => resolveCard(id, plain, 0, {})
const deck = Array.from({ length: 54 }, (_, id) => ({ ...piece(id), name: fullName(id) }))
for (let a = 0; a < 54; a++)
  for (let b = a + 1; b < 54; b++) {
    const { red, black, win, joker } = judge([piece(a), piece(b)], plain)
    fixtures.push([a, b, red, black, win, joker ? 1 : 0])
  }
assert.equal(fixtures.length, 1431)
const replays = []
for (const [i, key] of Object.keys(rules.PRESETS).entries()) {
  const config = { cfg: rules.preset(key), seed: 71000 + i }
  config.roster = rules.pickRoster(config.cfg.n, 0, 4).map((p) => ({ ...p, robot: true }))
  const replay = () => publicRecord(pump(begin(structuredClone(config))), rules.PRESETS[key][0])
  const reference = replay()
  assert.ok(reference?.frames?.length)
  assert.deepEqual(reference, replay())
  replays.push({ key, config, reference })
}
data('benchmarks', {
  deck,
  columns: ['left', 'right', 'red', 'black', 'winner', 'flip'],
  fixtures,
  replays,
})
const roles = []
for (const [dir, offset] of [
  ['cast', 0],
  ['choir', 8],
]) {
  for (let i = 0; i < 8; i++) {
    const file = dir + '/' + i + '.glb',
      bytes = fs.readFileSync('assets/' + file)
    assert.equal(bytes.toString('ascii', 0, 4), 'glTF')
    const gltf = JSON.parse(bytes.subarray(20, 20 + bytes.readUInt32LE(12)))
    const clips = gltf.animations.map((a) => ({
      name: a.name,
      duration: Math.max(...a.samplers.map((s) => gltf.accessors[s.input].max[0])),
    }))
    const expressions = [...new Set(gltf.meshes.flatMap((m) => m.extras?.targetNames ?? []))]
    assert.equal(clips.length, 10)
    assert.ok(expressions.length >= 5)
    const id = offset + i
    roles.push({
      id,
      file: 'assets/' + file,
      name: id < 8 ? cast[id].name : witnesses.find((w) => w.actor === id).name,
      clips,
      expressions,
      joints: gltf.skins.map((s) => s.joints.length),
    })
  }
}
data('motion', {
  actors: roles,
  bowl: { actor: 4, clip: 'skill', frameRate: 24, strikes: [20, 35] },
  visibility: [
    { actor: 1, prefix: 'Shackle', hide: 'unlocked' },
    { actor: 4, prefix: 'Rice', hide: 'served' },
  ],
})
for (const name of ['art', 'music', 'choir', 'cast'])
  fs.cpSync('assets/' + name, path.join(output, 'assets', name), { recursive: true })

const source = await build({
  entryPoints: ['tools/scene-export.browser.js'],
  format: 'iife',
  globalName: 'SceneBundle',
  bundle: true,
  write: false,
  platform: 'browser',
})
const browser = await chromium.launch({ channel: process.env.CHANNEL || 'chrome' })
const rooms = []
try {
  const page = await browser.newPage()
  page.on('console', (m) => {
    if (m.type() === 'error' || m.type() === 'warning') console.log(m.text().slice(0, 190))
  })
  await page.addScriptTag({ content: source.outputFiles[0].text })
  const timelines = []
  for (let i = 0; i < 8; i++) {
    const path = 'tracks/actor_0' + i + '.json'
    const model = fs.readFileSync('assets/cast/' + i + '.glb').toString('base64')
    const track = await page.evaluate((params) => SceneBundle.timeline(params), { id: i, model })
    assert.equal(new Set(track.frames.map((f) => f.shot)).size, 5)
    assert.equal(track.frames.length, Math.ceil(vignettes[i].duration * track.fps - 1e-7))
    assert.ok(track.frames.some((f) => f.weights[5] > 0.05))
    assert.ok(track.frames.some((f) => f.fx.length > 0))
    const stamp = (t) => {
      const ms = Math.round(t * 1000)
      return new Date(ms).toISOString().slice(11, 23).replace('.', ',')
    }
    const srt = vignettes[i].shots
      .map((s, j) =>
        [String(j + 1), stamp(s.start) + ' --> ' + stamp(s.end), s.subtitle, ''].join('\n')
      )
      .join('\n')
    save('tracks/actor_0' + i + '.srt', srt)
    save(path, JSON.stringify(track) + '\n')
    timelines.push({
      id: i,
      path,
      frames: track.frames.length,
      title: track.title,
      duration: track.duration,
    })
  }
  data('tracks', timelines)
  console.log(
    'Performance tracks',
    timelines.reduce((n, t) => n + t.frames, 0),
    'frames'
  )
  const parts = []
  await page.exposeFunction('flushGLB', (block) => {
    parts.push(Buffer.from(block, 'base64'))
  })
  for (const id of [...Object.keys(places), 'citadel']) {
    parts.length = 0
    const entry = await page.evaluate((key) => SceneBundle.exportRoom(key), id)
    const body = Buffer.concat(parts)
    assert.equal(body.length, entry.bytes)
    assert.equal(body.length, body.readUInt32LE(8))
    const gltf = JSON.parse(body.subarray(20, 20 + body.readUInt32LE(12)))
    assert.ok(!gltf.extensionsUsed?.includes('EXT_mesh_gpu_instancing'))
    save('scenes/' + id + '.glb', body)
    rooms.push(entry)
    console.log(id, entry.triangles, 'triangles', entry.bytes, 'bytes', entry.geometries, 'objects')
  }
} finally {
  await browser.close()
}
data('geometry', rooms)
if (fs.existsSync('docs/引擎评估与资产复用.md'))
  save('使用说明.md', fs.readFileSync('docs/引擎评估与资产复用.md'))
save('licenses/Models.txt', fs.readFileSync('licenses/Models.txt'))
if (fs.existsSync('docs/模型来源.md'))
  save(
    '模型来源.md',
    '> 文中工程与脚本的位置均指随附的「游戏源码与Blender工程」解压目录。\n\n' +
      fs
        .readFileSync('docs/模型来源.md', 'utf8')
        .replace(/\[([^\]]+)\]\(\.\.\/([^)]+)\)/g, '$1（$2）')
  )
const files = fs
  .readdirSync(output, { recursive: true })
  .filter((n) => !['SHA256SUMS.txt'].includes(n) && fs.statSync(path.join(output, n)).isFile())
  .sort()
save(
  'SHA256SUMS.txt',
  files
    .map(
      (n) =>
        createHash('sha256')
          .update(fs.readFileSync(path.join(output, n)))
          .digest('hex') +
        '  ' +
        n.replaceAll('\\', '/')
    )
    .join('\n') + '\n'
)
console.log(
  'Exchange verified',
  files.length,
  'files,',
  roles.length,
  'actors,',
  rooms.length,
  '3D scenes'
)
