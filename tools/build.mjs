import { build } from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
process.chdir(root)
const out = 'dist'
const read = (file) => fs.readFileSync(file, 'utf8')
const write = (file, data) => fs.writeFileSync(file, data)
const html = read('index.html')
const files = fs
  .readdirSync('assets', { recursive: true })
  .map((a) => a.replaceAll('\\', '/'))
  .filter((n) => fs.statSync('assets/' + n).isFile())
  .sort()
const data = {},
  hashes = {}
const mime = {
  '.glb': 'model/gltf-binary',
  '.mp3': 'audio/mpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
}
const required = [
  'overture',
  'hall',
  'rail',
  'light',
  'archive',
  'market',
  'roof',
  'guild-a',
  'guild-b',
  'mini-a',
  'mini-b',
].map((k) => 'art/' + k + '.webp')
for (let i = 0; i < 8; i++)
  required.push(
    'cast/' + i + '.glb',
    'dolls/' + i + '.glb',
    'choir/' + i + '.glb',
    'art/resident-' + i + '.webp'
  )
for (const key of ['accord', 'ink', 'dawn', 'tempest']) required.push('music/' + key + '.mp3')
for (const n of required) if (!files.includes(n)) throw Error('资源缺失 ' + n)
fs.mkdirSync(out, { recursive: true })
for (const n of files) {
  const bytes = fs.readFileSync('assets/' + n)
  if (!mime[path.extname(n)]) throw Error('资源格式未登记 ' + n)
  data[n] = 'data:' + mime[path.extname(n)] + ';base64,' + bytes.toString('base64')
  hashes[n] = createHash('sha256').update(bytes).digest('hex')
  fs.mkdirSync(path.dirname(out + '/assets/' + n), { recursive: true })
  write(out + '/assets/' + n, bytes)
}
write(out + '/index.html', html)
await build({
  entryPoints: ['src/main.js'],
  outfile: out + '/app.js',
  format: 'iife',
  bundle: true,
  target: 'es2021',
  charset: 'utf8',
  minify: true,
  legalComments: 'inline',
  external: ['./assets/*'],
})
await build({
  entryPoints: ['server.mjs'],
  outfile: 'game-server.mjs',
  platform: 'node',
  target: 'node22',
  format: 'esm',
  bundle: true,
  banner: {
    js: "import { createRequire } from 'node:module'; const require=createRequire(import.meta.url);",
  },
  legalComments: 'inline',
})
// 数据仅保存一份。离线地址在加载前改为内嵌 URL，房间功能保留启动说明。
const css = read(out + '/app.css').replace(
  /\.\/assets\/([a-z\d\-_/]+\.[a-z\d]+)/g,
  (_, n) => data[n] || _
)
const notice = '/*! three.js\n' + read('node_modules/three/LICENSE').trim() + '\n*/\n'
write(out + '/app.js', notice + read(out + '/app.js'))
const js = read(out + '/app.js').replace(/<\/script/gi, '<\\/script')
write(
  'offline.html',
  html
    .replace('<link rel="stylesheet" href="./app.css">', () => '<style>' + css + '</style>')
    .replace(
      '<script src="./app.js"></script>',
      () =>
        '<script>globalThis.__SKY__=' +
        JSON.stringify(data) +
        '</script><script>' +
        js +
        '</script>'
    )
)
write(
  'assets.sha256',
  Object.entries(hashes)
    .map(([n, h]) => h + '  assets/' + n)
    .join('\n') + '\n'
)
console.log(
  '构建完成，静态资源 ' +
    files.length +
    ' 件。离线单页 ' +
    (fs.statSync('offline.html').size / 1048576).toFixed(1) +
    ' MiB。'
)
