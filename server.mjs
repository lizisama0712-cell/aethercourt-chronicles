// 默认只监听本机。局域网需要由玩家在启动时选择。
import path from 'node:path'
import os from 'node:os'
import { fileURLToPath } from 'node:url'
import { createServer } from './tools/http.mjs'
import { attach } from './src/council/server.js'
const root = path.dirname(fileURLToPath(import.meta.url))
const lan = process.argv.includes('--lan')
const port = Number(process.env.SKY_PORT || 41773)
const server = createServer(path.join(root, 'dist'), lan)
attach(server)
server.on('error', (e) => {
  console.error(
    e.code === 'EADDRINUSE' ? '本机议会端口已在使用。请先退出上一个游戏窗口。' : e.message
  )
  process.exit(1)
})
server.listen(port, lan ? '0.0.0.0' : '127.0.0.1', () => {
  console.log('空中圣阁 · 本机入口 http://127.0.0.1:' + server.address().port + '/')
  if (lan)
    for (const address of Object.values(os.networkInterfaces()).flat())
      if (address.family === 'IPv4' && !address.internal)
        console.log('局域网入口 http://' + address.address + ':' + server.address().port + '/')
})
if (process.argv.includes('--parent')) {
  // 启动器关闭时退出，避免残留后台服务。
  process.stdin.resume()
  process.stdin.on('end', () => process.exit(0))
  process.stdin.on('data', (b) => {
    if (String(b).trim() === 'close') process.exit(0)
  })
}
