import { context } from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from './http.mjs'
import { attach } from '../src/council/server.js'
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
process.chdir(root)
fs.mkdirSync('.dev', { recursive: true })
fs.copyFileSync('index.html', '.dev/index.html')
const ctx = await context({
  entryPoints: ['src/main.js'],
  outfile: '.dev/app.js',
  format: 'iife',
  bundle: true,
  charset: 'utf8',
  target: 'es2021',
  external: ['./assets/*'],
  logLevel: 'info',
})
await ctx.watch()
const server = createServer(path.resolve('.dev'), false, root)
attach(server)
server.listen(Number(process.env.SKY_PORT || 41779), '127.0.0.1', () =>
  console.log('本机开发端口 ' + server.address().port)
)
