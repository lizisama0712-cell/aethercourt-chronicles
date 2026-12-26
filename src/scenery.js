import * as T from 'three'
import { inlay } from './panels.js'
import { layout } from './world-layout.js'
import { clamp } from './cast.js'
import { letterCode } from './letters.js'
const pi = Math.PI,
  tau = 2 * pi
const schemes = {
  hall: [0x152c49, 0x183956, 0xdca959, 0x6cd6de, 0x472530],
  rail: [0x172842, 0x122636, 0xb88950, 0x9ae4f6, 0x24435a],
  light: [0xddd7c4, 0xc8bcaa, 0xc79144, 0xa9fcf5, 0xeee2c7],
  market: [0x87695d, 0x1e5357, 0xd4a162, 0xffcd84, 0x75422f],
  archive: [0x20314a, 0x483027, 0xb58144, 0x9ed3df, 0x794e36],
  roof: [0x52758c, 0x23506c, 0xe7b766, 0xf9dcb3, 0x895445],
}
function floorTexture(place, colors) {
  const c = document.createElement('canvas')
  c.width = c.height = 1536
  const g = c.getContext('2d')
  const color = (n) => '#' + n.toString(16).padStart(6, '0')
  g.fillStyle = color(colors[0])
  g.fillRect(0, 0, 1536, 1536)
  for (let i = -1; i < 25; i++)
    for (let j = -1; j < 25; j++) {
      g.fillStyle = 'rgba(255,255,255,' + (0.025 + Math.sin(331 * i + 43 * j) * 0.023) + ')'
      g.fillRect(i * 64, j * 64, 63, 63)
      g.strokeStyle = '#00000036'
      g.lineWidth = 0.8
      g.strokeRect(i * 64, j * 64, 64, 64)
    }
  g.translate(768, 768)
  const light = g.createLinearGradient(-340, -550, 394, 560)
  light.addColorStop(0, '#ffc3840b')
  light.addColorStop(0.33, '#ffd99526')
  light.addColorStop(0.47, '#ffc05b00')
  light.addColorStop(0.66, '#ffe29019')
  light.addColorStop(1, '#fff2cf00')
  g.fillStyle = light
  g.fillRect(-768, -768, 1536, 1536)
  g.strokeStyle = color(colors[2])
  const ring = (r, line = 2, dashes = []) => {
    g.setLineDash(dashes)
    g.lineWidth = line
    g.beginPath()
    g.arc(0, 0, r, 0, tau)
    g.stroke()
    g.setLineDash([])
  }
  if (place === 'rail') {
    for (const x of [-423, 423]) {
      g.fillStyle = '#efb944b8'
      g.fillRect(x - 8, -670, 16, 1340)
      for (let i = -650; i < 660; i += 19) g.fillRect(x + 18, i, 11, 11)
    }
  } else if (place === 'market') {
    g.save()
    g.rotate(pi / 4)
    for (const d of [76, 86, 181, 194, 301, 313, 420, 441, 645, 662]) {
      g.lineWidth = d === 313 || d === 194 ? 5 : 2
      g.strokeRect(-d, -d, 2 * d, 2 * d)
    }
    for (let i = 0; i < 4; i++) {
      g.rotate(pi / 2)
      for (let j = -5; j <= 5; j++) {
        const x = j * 69
        g.fillStyle = color(colors[1])
        g.fillRect(x - 24, 348, 48, 32)
        g.strokeRect(x - 24, 348, 48, 32)
        g.fillStyle = '#fcd48e'
        g.fillRect(x - 3, 361, 6, 6)
      }
      g.beginPath()
      g.moveTo(-43, 225)
      g.lineTo(0, 276)
      g.lineTo(43, 225)
      g.closePath()
      g.stroke()
      g.beginPath()
      g.moveTo(-27, 44)
      g.quadraticCurveTo(-85, 130, 0, 169)
      g.quadraticCurveTo(85, 130, 27, 44)
      g.stroke()
    }
    g.restore()
    ring(26)
    ring(33)
  } else if (place === 'archive') {
    g.save()
    for (let j = -7; j <= 7; j++) {
      for (const d of [-9, 9]) {
        g.strokeRect(114 * j + d, -625, 93, 1250)
      }
    }
    g.fillStyle = '#652237'
    g.fillRect(-163, -768, 326, 1536)
    g.lineWidth = 6
    g.strokeRect(-146, -777, 292, 1554)
    g.lineWidth = 2
    g.strokeRect(-136, -777, 272, 1554)
    for (const side of [-1, 1]) {
      for (let y = -762; y < 800; y += 26) {
        g.fillStyle = color(colors[2])
        g.fillRect(side * 122 - 4, y, 8, 8)
      }
    }
    for (let j = -4; j <= 4; j++) {
      g.save()
      g.translate(0, j * 192)
      g.rotate(pi / 4)
      g.strokeRect(-57, -57, 114, 114)
      g.fillStyle = '#9a4850'
      g.fillRect(-45, -45, 90, 90)
      g.strokeRect(-37, -37, 74, 74)
      g.fillStyle = color(colors[2])
      g.fillRect(-14, -14, 28, 28)
      g.restore()
    }
    g.restore()
  } else if (place === 'light') {
    g.save()
    for (const r of [94, 116, 178, 244, 300, 386, 472, 493, 544]) ring(r, r === 386 ? 6 : 2)
    for (let j = 0; j < 8; j++) {
      g.rotate(pi / 4)
      g.strokeStyle = '#937243'
      g.beginPath()
      g.moveTo(-23, 64)
      g.lineTo(0, 41)
      g.lineTo(23, 64)
      g.lineTo(0, 318)
      g.closePath()
      g.fillStyle = '#8ed3d084'
      g.fill()
      g.stroke()
      g.save()
      g.translate(0, 400)
      g.rotate(pi * 0.25)
      g.strokeRect(-44, -44, 88, 88)
      g.fillStyle = '#59bfb3'
      g.fillRect(-17, -17, 34, 34)
      g.restore()
    }
    g.restore()
  } else if (place === 'roof') {
    g.save()
    ring(428, 8, [38, 13])
    ring(398, 2)
    ring(458, 2)
    ring(555, 4)
    for (let j = 0; j < 3; j++) {
      g.rotate(tau / 3)
      g.fillStyle = color(colors[2])
      for (let y = 264; y < 363; y += 32)
        for (const f of [-1, 1]) {
          g.beginPath()
          g.moveTo(0, y)
          g.lineTo(f * 98, y - 35)
          g.lineTo(f * 98, y - 22)
          g.lineTo(0, y + 13)
          g.closePath()
          g.fill()
        }
    }
    g.rotate(-0.22)
    g.lineWidth = 10
    g.strokeStyle = '#fff3dbb0'
    for (let j = 0; j < 3; j++) {
      g.rotate(tau / 3)
      g.beginPath()
      g.moveTo(0, 0)
      g.bezierCurveTo(92, 50, 82, 182, -2, 224)
      g.bezierCurveTo(-50, 113, -18, 62, 0, 0)
      g.stroke()
    }
    g.restore()
  } else {
    for (const rad of [90, 110, 246, 268, 280, 510, 525, 530, 570, 578, 620, 690])
      ring(rad, rad === 268 ? 8 : 2)
    ring(256, 7, [2, 7])
    ring(548, 12, [2, 14])
    ring(564, 3, [4, 2])
    for (let j = 0; j < 16; j++) {
      g.rotate(tau / 16)
      g.beginPath()
      g.moveTo(0, 2)
      g.lineTo(-22, 55)
      g.lineTo(0, j % 2 === 0 ? 240 : 148)
      g.lineTo(22, 55)
      g.closePath()
      g.fillStyle = color(j % 2 === 0 ? colors[2] : colors[1])
      g.fill()
      g.stroke()
      g.beginPath()
      g.moveTo(0, 55)
      g.lineTo(22, 55)
      g.lineTo(0, j % 2 === 0 ? 240 : 148)
      g.fillStyle = '#080e2288'
      g.fill()
      g.beginPath()
      g.moveTo(0, 282)
      g.lineTo(0, 509)
      g.stroke()
      g.beginPath()
      g.moveTo(-108, 541)
      g.lineTo(0, 609)
      g.lineTo(108, 541)
      g.stroke()
    }
    ring(34, 6)
    ring(39, 2)
    ring(194, 2)
  }
  // 将固定场景的接触阴影画入地面贴图，减少手机端实时阴影开销。
  const shadow = (x, z, rx, rz, angle = 0) => {
    g.save()
    g.translate(x * 84, z * 84)
    g.rotate(-angle)
    g.scale(rx * 84, rz * 84)
    const s = g.createRadialGradient(0, 0, 0.08, 0, 0, 1)
    s.addColorStop(0, '#020a1ca6')
    s.addColorStop(0.68, '#01051a55')
    s.addColorStop(1, '#14072100')
    g.fillStyle = s
    g.fillRect(-1, -1, 2, 2)
    g.restore()
  }
  for (const [x, z] of [
    [-2.85, -2.42],
    [2.58, -0.12],
  ])
    shadow(x - 0.15, z + 0.12, 0.84, 0.72)
  const [n, spin, radius, rx, rz] = {
    market: [8, 0, 6.5, 3.18, 2.15],
    light: [8, 0, 6.7, 1.3, 1.33],
    archive: [16, 0.5, 7, 2.8, 2.3],
    roof: [8, 0.5, 6.3, 2.9, 1.5],
    hall: [12, 0.5, 6.78, 2.18, 1.15],
    rail: [12, 0, 8, 1.3, 1.3],
  }[place]
  for (let j = 0; j < n; j++) {
    const a = ((j + spin) * tau) / n
    shadow(radius * Math.sin(a), radius * Math.cos(a), rx, rz, a)
  }
  const map = new T.CanvasTexture(c)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}
export function makeStation(root, place, mail = true) {
  const colors = schemes[place],
    [, frame, gold, glow, timber] = colors
  const cream = 0xf6e6bd,
    ink = 0x0c1c2c
  const batches = new Map(),
    shapes = new Map(),
    mats = new Map(),
    ticks = [],
    loose = []
  const tmp = new T.Object3D()
  const shape = (k) => {
    if (!shapes.has(k))
      shapes.set(
        k,
        {
          plaque: () => new T.PlaneGeometry(1, 1),
          block: () => new T.BoxGeometry(1, 1, 1),
          column: () => new T.CylinderGeometry(0.5, 0.5, 1, 16),
          cone: () => new T.ConeGeometry(0.5, 1, 16),
          orb: () => new T.SphereGeometry(0.5, 12, 8),
          diamond: () => new T.OctahedronGeometry(0.5),
          ring: () => new T.TorusGeometry(1, 0.028, 5, 48),
          arc: () => new T.TorusGeometry(1, 0.043, 6, 40, pi),
          disc: () => new T.CylinderGeometry(0.5, 0.5, 1, 32),
        }[k]()
      )
    return shapes.get(k)
  }
  function mat(kind) {
    if (!mats.has(kind))
      mats.set(
        kind,
        ['brass', 'walnut', 'stained'].includes(kind)
          ? inlay(kind)
          : kind === 'lit'
            ? new T.MeshBasicMaterial()
            : new T.MeshStandardMaterial({
                roughness: kind === 'gold' ? 0.29 : 0.78,
                metalness: kind === 'gold' ? 0.36 : 0.08,
                flatShading: true,
              })
      )
    return mats.get(kind)
  }
  function object(type, tint, x, y, z, sx, sy, sz, ry = 0, rz = 0, rx = 0, kind) {
    kind ??= tint === gold ? 'gold' : tint === glow ? 'lit' : 'wood'
    const id = type + '-' + kind
    if (!batches.has(id)) batches.set(id, { geo: shape(type), mat: mat(kind), items: [] })
    tmp.position.set(x, y, z)
    tmp.rotation.set(rx, ry, rz, 'YXZ')
    tmp.scale.set(sx, sy, sz)
    tmp.updateMatrix()
    batches.get(id).items.push([tmp.matrix.clone(), new T.Color(tint)])
  }
  const box = (...v) => object('block', ...v)
  const cyl = (color, x, y, z, d, h) => object('column', color, x, y, z, d, h, d)
  const ball = (color, x, y, z, d) => object('orb', color, x, y, z, d, d, d)
  function polar(a, r, h = 0) {
    const sn = Math.sin(a),
      cs = Math.cos(a)
    return (kind, col, u, v, d, sx, sy, sz, spin = 0, rz = 0, rx = 0, mat) =>
      object(
        kind,
        col,
        (r + d) * sn + u * cs,
        h + v,
        (r + d) * cs - u * sn,
        sx,
        sy,
        sz,
        a + spin,
        rz,
        rx,
        mat
      )
  }
  function moving(k, color, x, y, z, sx, sy, sz, animate) {
    const mesh = new T.Mesh(
      shape(k),
      new T.MeshStandardMaterial({
        color,
        roughness: 0.5,
        metalness: 0.12,
        emissive: color,
        emissiveIntensity: 0.16,
      })
    )
    mesh.position.set(x, y, z)
    mesh.scale.set(sx, sy, sz)
    root.add(mesh)
    loose.push(mesh.material)
    ticks.push((t) => animate(mesh, t))
    return mesh
  }
  const floor = new T.Mesh(
    new T.CircleGeometry(9.15, 96),
    new T.MeshStandardMaterial({
      map: floorTexture(place, colors),
      roughness: 0.36,
      metalness: 0.11,
    })
  )
  floor.rotation.x = -pi / 2
  root.add(floor)
  // 环形扶栏、尖拱与铜制灯座。相同几何一次提交。
  const count = place === 'rail' ? 12 : 16
  const awning = !['roof', 'market', 'rail'].includes(place)
  for (let j = 0; j < count; j++) {
    const a = (j * tau) / count,
      side = polar(a, 8.25),
      mid = polar(a + pi / count, 8.1),
      d = 2 * 8.25 * Math.sin(pi / count)
    for (const [y, thick, col] of [
      [0.12, 0.16, frame],
      [0.25, 0.03, gold],
      [1, 0.1, frame],
      [1.08, 0.045, gold],
    ]) {
      mid('block', col, 0, y, 0, d + 0.07, thick, 0.14)
    }
    for (let k = -3; k <= 3; k++) {
      const x = (k * d) / 7
      mid('block', frame, x, 0.6, 0, 0.038, 0.82, 0.038)
      mid('block', gold, x, 0.55, 0, 0.125, 0.125, 0.065, 0, pi / 4)
    }
    for (const x of [-0.25, 0.25]) mid('ring', gold, x * d, 0.62, 0, d * 0.24, 0.29, 0.56)
    side('column', frame, 0, 0.7, 0, 0.26, 1.4, 0.26)
    for (const y of [0.13, 0.28, 1.14, 1.26]) side('column', gold, 0, y, 0, 0.36, 0.085, 0.36)
    if (awning || (j % 3 === 0 && place !== 'rail')) {
      side('column', frame, 0, 3.6, 0, 0.33, 6, 0.33)
      side('column', gold, 0, 3.17, -0.165, 0.033, 4, 0.033)
      for (const y of [1.38, 1.5, 3.4, 5.34, 5.45, 5.58, 6.2])
        side('column', gold, 0, y, 0, 0.45, 0.06, 0.45)
      side('block', gold, 0, 3.72, -0.26, 0.065, 0.09, 0.66)
      side('block', frame, 0, 3.34, -0.52, 0.39, 0.57, 0.39, pi / 4)
      side('column', glow, 0, 3.34, -0.52, 0.42, 0.4, 0.42)
      side('cone', gold, 0, 3.76, -0.52, 0.64, 0.36, 0.64)
    } else {
      side('orb', glow, 0, 1.47, 0, 0.28, 0.35, 0.28)
      side('cone', gold, 0, 1.76, 0, 0.32, 0.27, 0.32)
    }
    if (awning) {
      mid('arc', frame, 0, 3.4, 0, d * 0.52, 2.1, 2)
      mid('arc', gold, 0, 3.38, -0.07, d * 0.48, 1.97, 0.9)
      mid('block', frame, 0, 5.87, 0, d + 0.08, 0.55, 0.34)
      mid('block', gold, 0, 5.59, -0.202, d + 0.08, 0.08, 0.04)
      if (j % 2 === 0) {
        mid('block', frame, 0, 4.06, 0.22, 1.26, 3.1, 0.06)
        mid('plaque', 0xffffff, 0, 3.992, 0.174, 1.21, 1.575, 1, pi, 0, 0, 'brass')
        for (const dx of [-0.55, 0.55]) mid('block', gold, dx, 4.02, 0.18, 0.018, 2.8, 0.02)
        for (const y of [2.866, 4.984]) mid('diamond', cream, 0, y, 0.101, 0.19, 0.47, 0.13)
        mid('block', gold, 0, 2.61, 0.15, 1.2, 0.05, 0.05)
      }
    }
  }
  const desk = (a, r) => {
    const p = polar(a, r)
    p('block', timber, 0, 0.56, 0, 2.34, 1.12, 0.84)
    for (const y of [0.1, 1.04]) p('block', gold, 0, y, 0, 2.42, 0.055, 0.89)
    p('block', frame, 0, 1.14, 0, 2.56, 0.14, 1)
    for (let k = -1; k <= 1; k++) {
      p('block', gold, k * 0.74, 0.55, -0.43, 0.63, 0.78, 0.03)
      p('block', frame, k * 0.74, 0.55, -0.46, 0.59, 0.74, 0.04)
      p(
        'plaque',
        0xffffff,
        k * 0.74,
        0.55,
        -0.485,
        0.585,
        0.734,
        1,
        pi,
        0,
        0,
        k === 0 ? 'brass' : 'walnut'
      )
      for (const dx of [-0.345, 0.345]) {
        p('block', gold, k * 0.74 + dx, 0.55, -0.459, 0.013, 0.87, 0.018)
        for (const y of [0.14, 0.97])
          p('diamond', cream, k * 0.74 + dx, y, -0.466, 0.065, 0.11, 0.049)
      }
    }
    for (const side of [-1, 1]) {
      p('column', gold, side, 1.38, 0, 0.042, 0.48, 0.042)
      p('column', 0xffe3b4, side, 1.68, 0, 0.15, 0.232, 0.15, 0, 0, 0, 'lit')
      for (const y of [1.232, 1.264, 1.55, 1.806])
        p('column', gold, side, y, 0, y === 1.232 ? 0.21 : 0.17, 0.033, y === 1.232 ? 0.21 : 0.17)
      for (const edge of [-0.064, 0.064])
        p('block', gold, side + edge, 1.68, -0.049, 0.014, 0.24, 0.022)
      p('orb', gold, side, 1.457, 0, 0.079, 0.174, 0.079)
      p('cone', gold, side, 1.884, 0, 0.25, 0.17, 0.25)
      p('diamond', cream, side, 1.975, 0, 0.04, 0.085, 0.04)
    }
  }
  if (place === 'hall') {
    for (let i = 0; i < 12; i++) {
      const a = ((i + 0.5) * tau) / 12
      desk(a, 6.78)
      const p = polar(a, 7.61)
      p('block', gold, 0, 1.27, 0, 1.04, 1.7, 0.2)
      p('block', 0x144170, 0, 1.27, -0.08, 0.95, 1.59, 0.18)
      p('plaque', 0xffffff, 0, 1.544, -0.178, 0.92, 1.07, 1, pi, 0, 0, 'stained')
      p('block', gold, 0, 2.12, 0, 0.633, 0.633, 0.13, 0, pi * 0.25)
      p('block', frame, 0, 2.12, -0.079, 0.55, 0.55, 0.055, 0, pi * 0.25)
      p('diamond', glow, 0, 2.245, -0.133, 0.136, 0.372, 0.116)
      for (const dx of [-0.46, 0.46]) {
        p('column', gold, dx, 1.625, -0.137, 0.058, 1.133, 0.058)
        p('diamond', cream, dx, 2.206, -0.137, 0.103, 0.273, 0.103)
      }
      for (const dx of [-0.327, 0.327])
        p('block', gold, dx, 2.193, -0.122, 0.045, 0.51, 0.037, 0, Math.sign(dx) * 0.837)
      for (let j = 0; j < 4; j++)
        p('block', j === 3 ? cream : timber, -0.58, 1.22 + j * 0.052, 0, 0.52, 0.05, 0.5, j * 0.16)
    }
    for (let j = 0; j < 4; j++) {
      moving('ring', gold, 0, 5, 0, 2 + j * 0.58, 2 + j * 0.58, 0.67, (m, t) =>
        m.rotation.set(1.4 + 0.16 * Math.sin(t * 0.42 + j), j * 0.18, t * 0.06)
      )
    }
  } else if (place === 'rail') {
    // 站棚与弧形灯。列车在两侧进出站。
    for (const x of [-5.65, 5.65]) {
      for (let j = -2; j <= 2; j++) {
        const z = j * 2.85
        cyl(frame, x, 2.48, z, 0.21, 4.96)
        for (const y of [0.18, 0.3, 3.1, 4.3, 4.4]) cyl(gold, x, y, z, 0.33, 0.08)
        const sign = Math.sign(x)
        box(gold, x - 0.51 * sign, 4, z, 1.15, 0.065, 0.065)
        object('cone', gold, x - 0.96 * sign, 3.85, z, 0.48, 0.28, 0.48)
        ball(glow, x - 0.96 * sign, 3.59, z, 0.35)
        object('arc', frame, 0, 4.26, z, 5.63, 1.75, 2.15)
        object('arc', gold, 0, 4.25, z + 0.05, 5.5, 1.6, 1.38)
      }
      box(frame, x, 4.69, 0, 0.38, 0.58, 14.7)
      for (const offset of [0, 0.8])
        box(ink, x + Math.sign(x) * (0.66 + offset), 0.05, 0, 0.13, 0.17, 22)
    }
    for (let j = 0; j < 4; j++) {
      const body = new T.Group()
      root.add(body)
      const part = (color, x, y, z, w, h, d) => {
        const mat = new T.MeshStandardMaterial({
          color,
          emissive: color,
          emissiveIntensity: color === 0xffdd9f ? 0.9 : 0.16,
        })
        const block = new T.Mesh(shape('block'), mat)
        block.position.set(x, y, z)
        block.scale.set(w, h, d)
        body.add(block)
        loose.push(mat)
      }
      part(0x1d5263, 0, 1.52, 0, 2.22, 2.66, 6.75)
      part(0xc8c0a5, 0, 2.84, 0, 2.3, 0.17, 6.8)
      for (const h of [0.74, 0.85, 2.51]) part(gold, -1.13, h, 0, 0.08, 0.06, 6.8)
      for (const z of [-2.45, -1.19, 0, 1.19, 2.45])
        part(0xffdd9f, -1.128, 1.89, z, 0.04, 0.88, 0.99)
      ticks.push((t) => body.position.set(7.19, 0, ((t * 3.8 + j * 6.92) % 42) - 21))
    }
  } else if (place === 'archive') {
    const books = [0x732d27, 0x21414b, 0x765036, 0x405841, 0x243457, 0x63333a]
    for (let i = 0; i < 16; i++) {
      if (i % 4 === 0) continue
      const p = polar(((i + 0.5) * tau) / 16, 7.13)
      p('block', timber, 0, 2.82, 0.22, 2.77, 5.65, 0.24)
      for (const u of [-1.32, 1.32]) {
        p('block', frame, u, 2.82, 0, 0.17, 5.62, 0.7)
        p('block', gold, u, 2.82, -0.361, 0.027, 5.62, 0.04)
      }
      for (let j = 0; j < 9; j++) {
        const y = 0.13 + j * 0.61
        p('block', timber, 0, y, 0, 2.8, 0.065, 0.65)
        p('block', gold, 0, y, -0.33, 2.8, 0.025, 0.025)
        for (let k = -7; k <= 7; k++) {
          const h = 0.324 + 0.17 * Math.abs(Math.sin(77 * i + 23 * k + j)),
            x = k * 0.16
          p(
            'block',
            books[(j * k + 90 + i) % books.length],
            x,
            y + h / 2 + 0.035,
            -0.065,
            0.143,
            h,
            0.433
          )
          p('block', gold, x, y + h - 0.035, -0.289, 0.11, 0.018, 0.023)
        }
      }
    }
    for (const a of [0, pi]) {
      desk(a, 6)
      const p = polar(a, 5.95)
      for (const k of [-1, 1]) p('column', cream, k * 0.58, 1.31, 0, 0.17, 0.95, 0.17, 0, 0, pi / 2)
      p('block', cream, 0, 1.24, 0, 1.2, 0.02, 0.87)
    }
  } else if (place === 'market') {
    const tones = [0xad4431, 0x2c8078, 0xca8736, 0x385c79]
    const fruit = [0xea6c32, 0xb12b23, 0xf3c348, 0x779235]
    for (let j = 0; j < 8; j++) {
      const p = polar((j * pi) / 4, 6.64)
      p('block', timber, 0, 0.52, 0, 3.62, 1.04, 1.3)
      for (let i = -4; i <= 4; i++) {
        const color = i % 2 === 0 ? tones[j % 4] : cream
        p('block', color, i * 0.44, 3.08, 0, 0.442, 0.098, 2.37, 0, 0, -0.16)
        p('block', color, i * 0.44, 2.77, -1.14, 0.442, 0.28, 0.09)
        p('orb', color, i * 0.44, 2.62, -1.14, 0.445, 0.28, 0.08)
        p('block', gold, i * 0.392, 0.53, -0.665, 0.035, 0.96, 0.03)
      }
      for (const u of [-1.73, 1.73]) p('column', frame, u, 1.63, 0.27, 0.16, 3.24, 0.16)
      for (let u = -1; u < 2; u++) {
        p('block', frame, u * 1.12, 1.12, 0, 1, 0.19, 1)
        for (let k = 0; k < 16; k++)
          p(
            'orb',
            fruit[(j + u + 1) % 4],
            u * 1.12 - 0.33 + (k % 4) * 0.22,
            1.28 + 0.073 * Math.sin(k * j),
            -0.33 + Math.floor(k / 4) * 0.22,
            0.213,
            0.208,
            0.22
          )
      }
    }
  } else if (place === 'light') {
    for (let j = 0; j < 8; j++) {
      const p = polar((j * pi) / 4, 6.75)
      p('column', cream, 0, 2.56, 0, 0.74, 5, 0.74)
      p('column', glow, 0, 2.62, -0.36, 0.045, 4.2, 0.045)
      for (const y of [0.25, 0.38, 1.26, 1.47, 2.03, 2.22, 4.5, 4.7])
        p('column', gold, 0, y, 0, 1.02, 0.084, 1.02)
      for (const side of [-1, 1]) {
        for (let k = 0; k < 13; k++) {
          const u = k / 12
          p(
            'ring',
            k % 3 ? gold : frame,
            side * (0.45 + 0.97 * u),
            1.52 - 0.83 * Math.sin(pi * u),
            -0.25,
            0.08,
            0.123,
            0.63,
            k % 2 ? 0.95 : 0,
            side * (-0.84 + 1.68 * u)
          )
        }
      }
      p('cone', gold, 0, 5.4, 0, 1.12, 1.1, 1.12)
    }
    for (let i = -8; i <= 8; i++) box(i % 4 ? frame : gold, i * 0.324, 2.83, -7, 0.066, 5.67, 0.082)
  } else {
    for (let i = 0; i < 8; i++) {
      const p = polar(((i + 0.5) * pi) / 4, 6.55)
      p('block', frame, 0, 0.32, 0, 3.87, 0.64, 1.3)
      p('block', gold, 0, 0.63, 0, 3.94, 0.05, 1.34)
      for (let j = -9; j <= 9; j++) {
        p(
          'orb',
          j % 2 ? 0x315952 : 0x367d69,
          j * 0.192,
          0.83,
          0.28,
          0.76,
          0.72 + 0.32 * Math.sin(i + j),
          0.84
        )
        for (let k = 0; k < 3; k++)
          p(
            'orb',
            j % 2 ? 0xa99bdd : 0xf9dced,
            j * 0.19 + k * 0.08,
            1.04 + 0.18 * Math.sin(i + j + k),
            -0.08,
            0.18,
            0.19,
            0.17
          )
      }
      for (const k of [-1, 1]) p('block', timber, k * 1.38, 0.32, -0.67, 0.18, 0.62, 0.36)
      p('block', timber, 0, 0.5, -0.67, 3.92, 0.11, 0.64)
    }
    for (let k = 0; k < 3; k++)
      moving('ring', gold, 0, 5.8 + k * 0.24, 0, 14 + k * 0.3, 14 + k * 0.3, 4, (o, t) =>
        o.rotation.set(pi / 2, 0.018 * Math.cos(t + k), 0)
      )
  }
  // 星邮台位于可达区域内。信封在书桌上方浮动。
  const letters = mail ? layout.posts : []
  letters.forEach(([x, z], i) => {
    cyl(frame, x, 0.56, z, 0.39, 1.12)
    cyl(gold, x, 0.15, z, 0.73, 0.072)
    cyl(frame, x, 0.07, z, 0.83, 0.14)
    cyl(gold, x, 0.97, z, 0.56, 0.08)
    box(timber, x, 1.04, z, 0.85, 0.14, 0.59)
    box(gold, x, 1.111, z, 0.86, 0.03, 0.61)
    const letter = new T.Group()
    letter.name = `Mail_${place}_${i}`
    root.add(letter)
    const mail = new T.Mesh(shape('block'), new T.MeshBasicMaterial({ color: 0xffedb8 }))
    mail.scale.set(0.51, 0.332, 0.037)
    letter.add(mail)
    loose.push(mail.material)
    for (let s of [-1, 1]) {
      for (const side of [-1, 1]) {
        const fold = new T.Mesh(shape('block'), new T.MeshBasicMaterial({ color: 0xba8538 }))
        fold.scale.set(0.29, 0.012, 0.006)
        fold.position.set(0.122 * side, 0.085, s * 0.02)
        fold.rotation.z = side * 0.58
        letter.add(fold)
        loose.push(fold.material)
      }
      const seal = new T.Mesh(shape('diamond'), new T.MeshBasicMaterial({ color: 0xbe5326 }))
      seal.position.z = s * 0.023
      seal.scale.set(0.119, 0.12, 0.05)
      letter.add(seal)
      loose.push(seal.material)
    }
    const frameRing = moving('ring', gold, x, 1.72, z, 0.47, 0.47, 0.58, (o, t) => {
      o.position.y = 1.63 + 0.085 * Math.cos(t * 2 + i)
      o.rotation.y = Math.sin(i + t) * 0.44
    })
    frameRing.name = letter.name + '_Ring'
    ticks.push((t, seen) => {
      letter.position.copy(frameRing.position)
      letter.rotation.y = frameRing.rotation.y
      const done = seen.includes(letterCode(place, i))
      letter.visible = frameRing.visible = !done
    })
    moving('diamond', glow, x, 1.41, z, 0.12, 0.31, 0.12, (o, t) => {
      o.rotation.y = t
      o.position.y = 1.32 + 0.065 * Math.sin(t * 2.1)
    })
  })
  for (const { items, geo, mat: material } of batches.values()) {
    const mesh = new T.InstancedMesh(geo, material, items.length)
    items.forEach(([matrix, color], i) => {
      mesh.setMatrixAt(i, matrix)
      mesh.setColorAt(i, color)
    })
    root.add(mesh)
  }
  return {
    letters,
    tick: (t, seen) => ticks.forEach((f) => f(t, seen)),
    dispose() {
      shapes.forEach((v) => v.dispose())
      mats.forEach((v) => {
        v.map?.dispose()
        v.dispose()
      })
      loose.forEach((v) => v.dispose())
      root.traverse((o) => {
        if (o.isInstancedMesh) o.dispose()
      })
      floor.geometry.dispose()
      floor.material.map.dispose()
      floor.material.dispose()
    },
  }
}

export function buildRoom(scene, place) {
  const room = new T.Group()
  scene.add(room)
  const set = makeStation(room, place)
  return {
    place,
    destroy() {
      scene.remove(room)
      set.dispose()
    },
    frame(dt, t, actor, camera, config, resident) {
      const w = config.walk
      set.tick(t, config.seen)
      const sn = Math.sin(w.yaw),
        cs = Math.cos(w.yaw)
      let dx = w.vx * cs + w.vz * sn,
        dz = w.vz * cs - w.vx * sn
      if (w.aim >= 0) {
        const [x, z] = set.letters[w.aim]
        dx = x - w.x
        dz = z - w.z
        const distance = Math.hypot(dx, dz)
        if (distance < 1.07) {
          dx = dz = 0
          w.aim = -1
        } else {
          // 直线寻路即将撞向另一座邮台或市民时，沿更近的切线侧移。
          const obstacles = [set.letters[1 - w.aim]]
          if (resident) obstacles.push(layout.resident)
          for (const [bx, bz] of obstacles) {
            const ox = bx - w.x,
              oz = bz - w.z
            const along = (ox * dx + oz * dz) / distance,
              cross = (ox * dz - oz * dx) / distance
            if (along > 0 && along < Math.min(2.6, distance) && Math.abs(cross) < 1.02) {
              const bend =
                Math.sign(cross || 1) *
                Math.atan2(1.1 - Math.abs(cross), Math.max(0.12, along - 0.55))
              const vel = dx * Math.cos(bend) - dz * Math.sin(bend)
              dz = dx * Math.sin(bend) + dz * Math.cos(bend)
              dx = vel
            }
          }
        }
      }
      const d = Math.hypot(dx, dz),
        moving = d > 0.04 && w.read < 0
      const speed = w.fast || w.dash ? layout.runSpeed : layout.walkSpeed
      if (moving) {
        w.x += (dx * speed * dt) / d
        w.z += (dz * speed * dt) / d
        const r = Math.max(1, Math.hypot(w.x, w.z) / layout.walkRadius)
        w.x /= r
        w.z /= r
        const angle = Math.atan2(dx, dz) - w.turn
        w.turn += Math.atan2(Math.sin(angle), Math.cos(angle)) * Math.min(1, dt * 13)
      }
      w.near = -1
      set.letters.forEach(([x, z], i) => {
        const r = Math.hypot(x - w.x, z - w.z)
        if (r < layout.postReadRadius) w.near = i
        if (r < layout.postCollision) {
          w.x = x + ((w.x - x) * layout.postCollision) / (r || 1)
          w.z = z + ((w.z - z) * layout.postCollision) / (r || 1)
        }
      })
      if (resident) {
        const [px, pz] = layout.resident
        const dist = Math.hypot(w.x - px, w.z - pz)
        if (dist < layout.residentCollision) {
          w.x = px + ((w.x - px) * layout.residentCollision) / (dist || 1)
          w.z = pz + ((w.z - pz) * layout.residentCollision) / (dist || 1)
        }
        resident.base.position.set(px, 0, pz)
        resident.base.rotation.y = Math.atan2(w.x - px, w.z - pz)
      }
      if (actor) {
        actor.base.position.set(w.x, 0, w.z)
        actor.base.rotation.y = w.turn
        actor.action(
          moving ? (speed > 2 ? 'run' : 'walk') : w.read >= 0 ? 'agree' : 'idle',
          w.read >= 0 ? 'smile' : '',
          true
        )
      }
      const rad = camera.aspect < 0.8 ? 4.7 : 4.17
      let ax = w.x + sn * rad,
        az = w.z + cs * rad
      const out = Math.max(1, Math.hypot(ax, az) / layout.cameraRadius)
      ax /= out
      az /= out
      const near = Math.hypot(ax - w.x, az - w.z)
      // 靠近外缘时扩大视角，避免相机突然越过头顶。窄屏给角色和道具留更多空间。
      const closeUp = Math.max(0, 3.42 - near)
      const fov = 47 + closeUp * (camera.aspect < 0.8 ? 12 : 9.5)
      if (Math.abs(camera.fov - fov) > 0.02) {
        camera.fov = fov
        camera.updateProjectionMatrix()
      }
      camera.position.set(ax, 1.79 + closeUp * 0.275, az)
      camera.lookAt(w.x, 1.18 - closeUp * 0.064, w.z)
    },
  }
}
