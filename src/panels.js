import * as T from 'three'

// 珐琅面板以本地 Canvas 矢量线生成，在同一场景的所有议席上共用一份纹理。
const pi = Math.PI
export function inlay(kind) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 640
  const c = canvas.getContext('2d')
  c.translate(256, 320)
  const warm = kind === 'walnut',
    high = kind === 'stained'
  const sky = high ? '#a1d9e4' : warm ? '#ffa874' : '#95e4db'
  const metal = c.createLinearGradient(-250, -300, 150, 322)
  for (const [offset, col] of [
    [0, '#b47a43'],
    [0.26, '#ffedbd'],
    [0.45, '#b07642'],
    [0.67, '#e3ab59'],
    [0.81, '#fff0af'],
    [1, '#864426'],
  ])
    metal.addColorStop(offset, col)
  const base = c.createRadialGradient(20, -34, 26, 0, 0, 406)
  base.addColorStop(0, warm ? '#824c3b' : high ? '#4d91a7' : '#27527c')
  base.addColorStop(0.65, warm ? '#4e2427' : high ? '#24405f' : '#112942')
  base.addColorStop(1, '#090e1d')
  c.fillStyle = base
  c.fillRect(-256, -320, 512, 640)
  function path(points, line, width, fill, closed = true) {
    c.beginPath()
    points.forEach(([x, y], j) => (j ? c.lineTo(x, y) : c.moveTo(x, y)))
    if (closed) c.closePath()
    if (fill) {
      c.fillStyle = fill
      c.fill()
    }
    if (width) {
      c.strokeStyle = line
      c.lineWidth = width
      c.stroke()
    }
  }
  function diamond(x, y, w, h, color, fill = null, width = 2) {
    path(
      [
        [x - w, y],
        [x, y - h],
        [x + w, y],
        [x, y + h],
      ],
      color,
      width,
      fill
    )
  }
  function circle(x, y, r, color, width, fill) {
    c.beginPath()
    c.arc(x, y, r, 0, 2 * pi)
    if (fill) {
      c.fillStyle = fill
      c.fill()
    }
    c.lineWidth = width
    c.strokeStyle = color
    c.stroke()
  }
  function box(x, y, k, n) {
    path(
      [
        [-x + k, -y],
        [x - k, -y],
        [x, -y + k],
        [x, y - k],
        [x - k, y],
        [-x + k, y],
        [-x, y - k],
        [-x, -y + k],
      ],
      metal,
      n
    )
  }
  for (let x = -11; x <= 11; x++)
    for (let y = -12; y <= 12; y++) {
      const a = x * 44 + (y % 2) * 22,
        b = y * 36
      diamond(a, b, 22, 36, '#dfae6b28', null, 1)
      circle(a, b, 1.4, '#f0c18a36', 1)
    }
  if (warm) {
    c.lineWidth = 1
    for (let i = -250; i <= 250; i += 2) {
      c.beginPath()
      c.moveTo(i, -318)
      c.bezierCurveTo(i + 16 * Math.sin(i * 7), -80, i - 8 * Math.sin(i * 2), 140, i, 320)
      c.strokeStyle = i % 8 ? '#140e131a' : '#f3a58625'
      c.stroke()
    }
  }
  box(246, 310, 16, 8)
  box(232, 296, 29, 2)
  box(211, 275, 49, 4)
  for (const sx of [-1, 1])
    for (const sy of [-1, 1]) {
      c.save()
      c.scale(sx, sy)
      circle(218, 284, 7, metal, 2, '#83452c')
      path(
        [
          [212, 205],
          [165, 247],
          [86, 247],
          [66, 270],
          [134, 258],
          [166, 264],
          [198, 238],
        ],
        metal,
        2,
        metal
      )
      path(
        [
          [194, 146],
          [185, 190],
          [165, 201],
          [164, 235],
          [198, 203],
        ],
        metal,
        2,
        metal
      )
      for (let j = 0; j < 3; j++) diamond(136 + j * 13, 232 - j * 8, 5, 8, metal, metal, 1)
      diamond(186, 231, 16, 18, metal, sky, 3)
      c.restore()
    }
  const core = high ? 144 : 118
  diamond(0, 0, core + 48, 239, metal, null, 5)
  diamond(0, 0, core + 38, 221, metal, null, 1)
  for (let k = 0; k < 4; k++) {
    c.save()
    c.rotate(k * pi * 0.5)
    diamond(core + 50, 0, 19, 10, metal, sky, 3)
    c.restore()
  }
  for (const [rad, stroke] of [
    [core, 4],
    [core - 8, 1.5],
    [core - 23, 3.5],
    [core - 30, 1.5],
  ])
    circle(0, 0, rad, metal, stroke)
  for (let j = 0; j < 64; j++) {
    c.save()
    c.rotate((j * pi) / 32)
    path(
      [
        [core - 9, 0],
        [core - (j % 4 ? 15 : 22), 0],
      ],
      metal,
      j % 4 ? 1.6 : 4,
      null,
      false
    )
    c.restore()
  }
  for (let j = 0; j < 8; j++) {
    c.save()
    c.rotate((j * pi) / 4)
    const long = j % 2 ? core * 0.45 : core * 0.87
    path(
      [
        [0, 0],
        [18, -17],
        [long, 0],
        [18, 17],
      ],
      metal,
      2,
      j % 2 ? '#865335' : metal
    )
    path(
      [
        [0, 0],
        [18, -15],
        [long - 6, 0],
      ],
      null,
      0,
      '#ffedb3'
    )
    c.restore()
  }
  circle(0, 0, 32, metal, 6, '#11243b')
  diamond(0, 0, 15, 25, metal, sky, 2)
  for (const y of [-241, 241]) {
    diamond(0, y, 10, 17, metal, metal, 1)
    for (const s of [-1, 1]) {
      diamond(34 * s, y, 4, 6, metal, metal, 1)
      path(
        [
          [52 * s, y],
          [92 * s, y],
        ],
        metal,
        2,
        null,
        false
      )
    }
  }
  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 4
  return new T.MeshStandardMaterial({ map: tex, metalness: 0.19, roughness: 0.44 })
}
