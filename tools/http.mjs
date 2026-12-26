import http from 'node:http'
import path from 'node:path'
import fs from 'node:fs'
import os from 'node:os'
const types = {
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.glb': 'model/gltf-binary',
  '.mp3': 'audio/mpeg',
  '.json': 'application/json; charset=utf-8',
}
export function createServer(base, lan = false, extraRoot) {
  const server = http.createServer((req, res) => {
    const port = server.address().port
    const ips = lan
      ? Object.values(os.networkInterfaces())
          .flat()
          .filter((a) => a.family === 'IPv4' && !a.internal)
          .map((a) => a.address)
      : []
    const allowed = ['127.0.0.1', 'localhost', ...ips].map((ip) => ip + ':' + port)
    const end = (status, body = '') => {
      res.writeHead(status)
      res.end(body)
    }
    if (!allowed.includes(req.headers.host)) return end(403)
    if (!['GET', 'HEAD'].includes(req.method)) return end(405)
    let name
    try {
      name = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname)
    } catch {
      return end(400)
    }
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Referrer-Policy', 'no-referrer')
    res.setHeader('Cache-Control', 'no-cache')
    if (name === '/status') {
      res.setHeader('Content-Type', types['.json'])
      return end(
        200,
        JSON.stringify({
          game: 'sky',
          version: 1,
          lan,
          urls: ips.map((a) => 'http://' + a + ':' + port + '/'),
        })
      )
    }
    if (name === '/') name = '/index.html'
    if (
      !/^\/(?:app\.(?:js|css)|index\.html|assets\/[a-z0-9\/_-]+\.(?:mp3|webp|glb|woff2|svg))$/.test(
        name
      )
    )
      return end(404)
    const fp = path.join(extraRoot && name.startsWith('/assets/') ? extraRoot : base, name)
    fs.stat(fp, (e, stat) => {
      if (e || !stat.isFile()) return end(404)
      const tag = '"' + stat.size + '-' + Math.round(stat.mtimeMs) + '"'
      res.setHeader('ETag', tag)
      if (req.headers['if-none-match'] === tag) return end(304)
      let start = 0,
        stop = stat.size - 1
      res.setHeader('Content-Type', types[path.extname(fp)])
      res.setHeader('Accept-Ranges', 'bytes')
      const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '')
      if (range) {
        start = Number(range[1])
        stop = range[2] ? Math.min(stop, Number(range[2])) : stop
        if (start > stop) return end(416)
        res.setHeader('Content-Range', 'bytes ' + start + '-' + stop + '/' + stat.size)
      }
      res.writeHead(range ? 206 : 200, { 'Content-Length': stop - start + 1 })
      if (req.method === 'HEAD') return res.end()
      const stream = fs.createReadStream(fp, { start, end: stop })
      stream.on('error', () => res.destroy())
      res.on('close', () => stream.destroy())
      stream.pipe(res)
    })
  })
  return server
}
