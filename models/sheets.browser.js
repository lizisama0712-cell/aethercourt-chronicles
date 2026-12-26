import * as T from 'three'
import { dress, ramp } from '../src/cel.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

const width = 2400,
  height = 1560
const gold = '#ecc689',
  paper = '#fff2d5',
  muted = '#b8cbd7'
const serif = '"Noto Serif SC","Songti SC",SimSun,serif'
const sans = '"Microsoft YaHei","Noto Sans CJK SC",sans-serif'
const webgl = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true })
const gradient = ramp()
const loader = new GLTFLoader()
const viewW = 808,
  viewH = 1210,
  worldH = 1.97,
  focus = 0.9,
  top = 176
const pp = viewH / worldH
const floor = Math.round(top + viewH / 2 + focus * pp)
const camera = new T.OrthographicCamera(
  -viewW / pp / 2,
  viewW / pp / 2,
  worldH / 2,
  -worldH / 2,
  0.1,
  10
)
const scene = new T.Scene()
scene.add(new T.HemisphereLight(0xfffbff, 0xe2dcfe, 2.18))
for (const [color, power, x, y, z] of [
  [0xfff5e8, 1.38, 4, 7, 5],
  [0xffebcf, 0.6, -1, 3, -4],
]) {
  const light = new T.DirectionalLight(color, power)
  light.position.set(x, y, z)
  scene.add(light)
}
let current, people, settings, chartCanvas

function canvas(w, h) {
  const el = document.createElement('canvas')
  el.width = w
  el.height = h
  return el.getContext('2d')
}

function text(c, value, x, y, size, color = paper, face = serif, align = 'left', weight = 400) {
  c.font = weight + ' ' + size + 'px ' + face
  c.fillStyle = color
  c.textAlign = align
  c.textBaseline = 'middle'
  c.fillText(value, x, y)
}

function line(c, x1, y1, x2, y2, color, size = 1) {
  c.beginPath()
  c.moveTo(x1, y1)
  c.lineTo(x2, y2)
  c.strokeStyle = color
  c.lineWidth = size
  c.stroke()
}

function star(c, x, y, r, fill) {
  c.save()
  c.translate(x, y)
  c.beginPath()
  for (let i = 0; i < 4; i++) {
    c.lineTo(0, -r)
    c.lineTo(r * 0.21, -r * 0.21)
    c.rotate(Math.PI / 2)
  }
  c.closePath()
  c.fillStyle = fill
  c.fill()
  c.restore()
}

function backdrop(c) {
  const { width: w, height: h } = c.canvas
  const color = c.createLinearGradient(0, 0, 0, h)
  color.addColorStop(0, '#101b2e')
  color.addColorStop(0.45, '#213c54')
  color.addColorStop(0.84, '#14273b')
  color.addColorStop(1, '#0b162a')
  c.fillStyle = color
  c.fillRect(0, 0, w, h)
  for (let i = 0; i < 360; i++) {
    const x = w * Math.abs(Math.sin(7 * i + i * i * 0.011))
    const y = h * (0.5 + 0.43 * Math.cos(2.51 * i))
    star(c, x, y, i % 13 === 0 ? 4 : 1.8, '#c9ecec42')
  }
  for (const x of [78, w - 78]) {
    star(c, x, 158, 13, gold)
    star(c, x, h - 57, 10, gold)
  }
  line(c, 94, 158, w - 94, 158, '#eabf8088', 2)
  line(c, 95, h - 57, w - 95, h - 57, '#eabf8055', 2)
}

function light(c, x, y, r, color) {
  const fill = c.createRadialGradient(x, y, 0, x, y, r)
  fill.addColorStop(0, color)
  fill.addColorStop(1, '#95cbeb00')
  c.fillStyle = fill
  c.fillRect(x - r, y - r, 2 * r, 2 * r)
}

function footing(c, x, y, r) {
  c.save()
  c.translate(x, y)
  c.scale(1, 0.1)
  light(c, 0, 0, r, '#040a17e8')
  c.restore()
}

async function load(source) {
  if (current) {
    scene.remove(current)
    current.traverse((o) => {
      o.geometry?.dispose()
      o.material?.map?.dispose()
      o.material?.dispose()
      o.skeleton?.dispose()
    })
  }
  const bytes = Uint8Array.from(atob(source), (ch) => ch.charCodeAt(0))
  current = (await loader.parseAsync(bytes.buffer, '')).scene
  current.userData.presentation = dress(current, gradient)
  scene.add(current)
}

function image() {
  const out = canvas(viewW, viewH)
  out.imageSmoothingQuality = 'high'
  out.drawImage(webgl.domElement, 0, 0, viewW, viewH)
  const { data } = out.getImageData(0, 0, viewW, viewH)
  let seen = 0
  for (let y = 0; y < viewH; y++) {
    for (let x = 0; x < viewW; x++) {
      if (data[(x + y * viewW) * 4 + 3] < 40) continue
      seen++
      if (x < 3 || x >= viewW - 3 || y < 3 || y >= viewH - 3) throw Error('三视图模型超出画布')
    }
  }
  if (seen < 30000) throw Error('模型渲染不完整')
  return out.canvas
}

function save(c) {
  if (!settings.proof) return c.canvas.toDataURL()
  const tmp = canvas(Math.floor(c.canvas.width * 0.45), Math.floor(c.canvas.height * 0.45))
  tmp.imageSmoothingQuality = 'high'
  tmp.drawImage(c.canvas, 0, 0, tmp.canvas.width, tmp.canvas.height)
  return tmp.canvas.toDataURL()
}

function start(opts) {
  settings = opts
  people = []
  chartCanvas = null
  webgl.setPixelRatio(opts.proof ? 1 : 2)
  webgl.setSize(viewW, viewH)
}

async function sheet({ source, person, variant }) {
  const { id, title, name, color, prop } = person
  if (source) await load(source)
  if (variant)
    current.traverse((o) => {
      if (/^Shackle|^Rice/.test(o.name)) o.visible = false
    })
  const c = canvas(width, height)
  backdrop(c)
  text(c, String(id + 1).padStart(2, '0'), 84, 90, 56, gold, 'Georgia')
  line(c, 178, 55, 178, 117, gold, 2)
  text(c, name, 216, 90, 69, paper, serif, 'left', 700)
  const dx = 240 + 69 * name.length
  text(c, title, dx, 91, 31, color, sans)
  text(c, '空中圣阁 · 议会纪事', 2317, 67, 38, gold, serif, 'right', 700)
  text(c, variant || prop, 2317, 115, 26, muted, sans, 'right')
  for (let j = 0; j <= 18; j++) {
    const y = Math.round(floor - (j * pp) / 10) + 0.5
    const long = j % 5 === 0
    line(c, 108, y, width - 108, y, long ? '#c8d7df25' : '#e7f4ff0f')
    for (const x of [78, width - 78]) {
      line(
        c,
        x,
        y,
        x + Math.sign(width / 2 - x) * (long ? 25 : 10),
        y,
        long ? '#f0cd91a0' : '#e5f6ff4f',
        2
      )
    }
  }
  for (let v = 0; v < 3; v++) {
    const x = 430 + v * 770
    light(c, x, 763, 634, color + '16')
    line(c, x, top + 42, x, floor, '#e4f4ff24')
    footing(c, x, floor, 277)
    camera.position.set(4 * Math.sin((v * Math.PI) / 2), focus, 4 * Math.cos((v * Math.PI) / 2))
    camera.lookAt(0, focus, 0)
    camera.updateProjectionMatrix()
    webgl.render(scene, camera)
    const fig = image()
    c.drawImage(fig, x - viewW / 2, top)
    if (v === 0 && !variant) people.push({ person, fig })
    text(c, ['正 面', '左 侧 面', '背 面'][v], x, 1431, 34, paper, serif, 'center', 700)
    for (const s of [-1, 1]) {
      line(c, x + s * 105, 1431, x + s * 211, 1431, '#d7b37972', 2)
      star(c, x + s * 215, 1431, 6, gold)
    }
  }
  return save(c)
}

function roster() {
  const choir = settings.dir === 'choir',
    cols = 4
  const w = cols * 638 + 128,
    h = 2200
  const c = canvas(w, h)
  c.imageSmoothingQuality = 'high'
  backdrop(c)
  text(c, choir ? '圣光合唱团' : '议会人物志', 88, 91, 62, paper, serif, 'left', 700)
  text(c, '空中圣阁 · 议会纪事', w - 88, 95, 42, gold, serif, 'right', 700)
  for (const [i, { person, fig }] of people.entries()) {
    const x = 64 + ((i % cols) + 0.5) * 638
    const y = 145 + Math.floor(i / cols) * 968
    light(c, x, y + 435, 470, person.color + '17')
    const h2 = 906,
      w2 = (h2 * viewW) / viewH
    footing(c, x, y + ((floor - top) * h2) / viewH, 220)
    c.drawImage(fig, x - w2 / 2, y, w2, h2)
    text(c, person.name, x, y + 913, 44, paper, serif, 'center', 700)
    text(c, person.title, x, y + 967, 26, person.color, sans, 'center')
  }
  return save(c)
}

function portrait(person) {
  const c = canvas(320, 320)
  const half = { 0: 0.371, 6: 0.392, 7: 0.382 }[person.id] ?? 0.348
  const cy = { 0: 1.445, 6: 1.409, 7: 1.444 }[person.id] ?? 1.429
  const lens = new T.OrthographicCamera(-half, half, half, -half, 0.1, 10)
  lens.position.set(0, cy, 4)
  lens.lookAt(0, cy, 0)
  // 头像不出现裁断的道具和文字。把整组持物局部缩回掌心。
  const prop = current.getObjectByName('propL')
  const scale = prop.scale.clone()
  prop.scale.setScalar(0.0001)
  webgl.setSize(640, 640)
  webgl.render(scene, lens)
  prop.scale.copy(scale)
  const bg = c.createRadialGradient(139, 103, 12, 169, 147, 222)
  bg.addColorStop(0, person.color)
  bg.addColorStop(0.48, '#486984')
  bg.addColorStop(1, '#151f32')
  c.fillStyle = bg
  c.fillRect(0, 0, 320, 320)
  for (const [x, y, r] of [
    [63, 131, 5],
    [270, 163, 4],
    [46, 202, 6],
    [247, 215, 7],
    [74, 73, 3],
  ]) {
    star(c, x, y, r, '#fff1ccba')
  }
  c.imageSmoothingQuality = 'high'
  c.drawImage(webgl.domElement, 0, 0, 320, 320)
  webgl.setSize(viewW, viewH)
  return c.canvas.toDataURL('image/webp', 0.96)
}

function expressions(person) {
  const choir = settings.dir === 'choir'
  const states = ['smile', 'angry', 'sad', 'surprise', 'blink', 'mouth']
  const labels = ['微笑', '生气', '难过', '惊讶', '眨眼', '开口']
  const w = 2180,
    h = 2316
  const dx = 303,
    dy = 245,
    left = 290,
    startY = 252
  if (!chartCanvas) {
    chartCanvas = canvas(w, h)
    backdrop(chartCanvas)
    text(
      chartCanvas,
      choir ? '合唱团 · 面具表情' : '议会 · 人物表情',
      87,
      90,
      61,
      paper,
      serif,
      'left',
      700
    )
    text(chartCanvas, '空中圣阁 · 议会纪事', w - 90, 90, 41, gold, serif, 'right', 700)
    for (const [j, label] of labels.entries()) {
      text(chartCanvas, label, left + (j + 0.5) * dx, 206, 36, gold, serif, 'center', 700)
    }
  }
  const c = chartCanvas
  const y = startY + person.id * dy
  const { faces, atelier } = current.userData.presentation
  const cy = choir ? 1.489 : atelier ? 1.454 : 1.465
  const prop = current.getObjectByName('propL')
  const scale = prop.scale.clone()
  prop.scale.setScalar(0.0001)
  const extent = atelier ? 0.175 : 0.22
  const lens = new T.OrthographicCamera(-extent, extent, extent * 0.764, -extent * 0.764, 0.1, 10)
  lens.position.set(0, cy, 4)
  lens.lookAt(0, cy, 0)
  webgl.setSize(440, 336)
  text(c, person.name, 81, y + 96, 43, person.color, serif, 'left', 700)
  text(c, person.title, 81, y + 147, 25, muted, sans)
  for (const [j, key] of states.entries()) {
    const x = left + j * dx
    for (const face of faces) {
      face.morphTargetInfluences.fill(0)
      face.morphTargetInfluences[face.morphTargetDictionary[key]] = 1
    }
    webgl.render(scene, lens)
    c.fillStyle = '#283d55'
    c.fillRect(x, y, 291, 223)
    c.imageSmoothingQuality = 'high'
    c.drawImage(webgl.domElement, x, y, 291, 223)
  }
  for (const face of faces) face.morphTargetInfluences.fill(0)
  prop.scale.copy(scale)
  webgl.setSize(viewW, viewH)
}

function chart() {
  return settings.proof ? save(chartCanvas) : chartCanvas.canvas.toDataURL('image/webp', 0.96)
}

window.plates = { start, load, sheet, roster, portrait, expressions, chart }
