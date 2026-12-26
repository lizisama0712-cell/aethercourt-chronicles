import * as T from 'three'

const pi = Math.PI,
  tau = 2 * pi
// 雾港上空的实景模型，由四道独立旋转的推力环、主堂和悬垂的符文锚组成。
export function createCitadel() {
  const root = new T.Group(),
    city = new T.Group()
  root.add(city)
  const gold = 0xe9b163,
    deep = 0x163454,
    sky = 0x3b7890,
    light = 0xa6ffff,
    stone = 0xf5e4c1,
    glow = 0xffeb92
  const templates = {
    brick: new T.BoxGeometry(1, 1, 1),
    pier: new T.CylinderGeometry(0.5, 0.5, 1, 8),
    cap: new T.ConeGeometry(0.5, 1, 8),
    skirt: new T.CylinderGeometry(0.5, 0.35, 1, 16),
    lancet: new T.OctahedronGeometry(0.5),
    ring: new T.TorusGeometry(1, 0.024, 6, 96),
    bead: new T.SphereGeometry(0.5, 8, 6),
  }
  const regular = new T.MeshStandardMaterial({
    roughness: 0.53,
    metalness: 0.25,
    flatShading: true,
  })
  const gilt = new T.MeshStandardMaterial({ roughness: 0.25, metalness: 0.48, emissive: 0x79502b })
  const bright = new T.MeshBasicMaterial()
  const batches = new Map(),
    matrix = new T.Object3D()
  function form(kind, color, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) {
    const material = color === light || color === glow ? bright : color === gold ? gilt : regular
    const key = kind + material.id
    if (!batches.has(key)) batches.set(key, { geometry: templates[kind], material, shapes: [] })
    matrix.position.set(x, y, z)
    matrix.rotation.set(rx, ry, rz, 'YXZ')
    matrix.scale.set(sx, sy, sz)
    matrix.updateMatrix()
    batches.get(key).shapes.push([matrix.matrix.clone(), new T.Color(color)])
  }
  function tier(kind, color, y, r, h) {
    form(kind, color, 0, y, 0, r * 2, h, r * 2)
  }
  function trim(y, r, d = 1, color = gold) {
    form('ring', color, 0, y, 0, r, r, d, pi / 2)
  }
  tier('skirt', deep, -0.24, 1.53, 0.49)
  tier('skirt', sky, -0.58, 0.94, 0.26)
  tier('pier', stone, 0.01, 1.52, 0.12)
  tier('pier', gold, 0.112, 1.48, 0.034)
  tier('pier', sky, 0.14, 1.2, 0.021)
  form('cap', deep, 0, -0.98, 0, 1.19, 0.72, 1.19, pi)
  for (let j = 0; j < 8; j++) {
    const a = (j * pi) / 4
    form('brick', gold, Math.sin(a) * 0.27, -0.974, Math.cos(a) * 0.27, 0.025, 0.945, 0.018, 0.7, a)
    form(
      'lancet',
      light,
      Math.sin(a) * 0.596,
      -0.829,
      Math.cos(a) * 0.596,
      0.074,
      0.45,
      0.084,
      0,
      a
    )
  }
  trim(-0.823, 0.472, 0.75)
  trim(-0.91, 0.391, 0.74, light)
  for (const [y, r] of [
    [0.05, 1.54],
    [-0.05, 1.54],
    [-0.37, 1.2],
    [-0.54, 0.93],
    [-0.7, 0.68],
  ])
    trim(y, r)
  for (let i = 0; i < 32; i++) {
    const a = (tau * i) / 32,
      sn = Math.sin(a),
      cs = Math.cos(a)
    form('brick', i % 2 ? deep : sky, 1.33 * sn, -0.18, 1.33 * cs, 0.14, 0.32, 0.09, 0.59, a)
    form('lancet', i % 3 ? light : glow, 1.41 * sn, -0.175, 1.41 * cs, 0.058, 0.29, 0.058, 0.6, a)
    form('brick', gold, 1.48 * sn, 0.16, 1.48 * cs, 0.05, 0.27, 0.05, 0, a)
    form('cap', stone, 1.48 * sn, 0.35, 1.48 * cs, 0.075, 0.22, 0.075)
    if (i % 4 === 0) {
      form('lancet', gold, 1.12 * sn, -0.54, 1.12 * cs, 0.125, 0.53, 0.125)
      form('lancet', light, 1.12 * sn, -0.75, 1.12 * cs, 0.064, 0.38, 0.064)
    }
  }
  function tower(x, z, r, h) {
    const top = h * 0.67,
      spire = h * 0.33
    form('pier', stone, x, top * 0.5, z, 2 * r, top, 2 * r)
    for (const [l, d, c] of [
      [0.07, 1.16, deep],
      [0.19, 1.26, gold],
      [0.55, 1.07, gold],
      [0.87, 1.15, sky],
      [0.94, 1.19, gold],
      [0.99, 1.17, stone],
    ]) {
      form('pier', c, x, l * top, z, d * 2 * r, 0.04 * h, d * 2 * r)
    }
    form('cap', deep, x, top + spire * 0.5, z, 2.42 * r, spire, 2.42 * r)
    form('cap', gold, x, h * 0.986, z, 0.43 * r, 0.21 * h, 0.43 * r)
    form('bead', glow, x, h * 1.084, z, 0.109 * r, 0.109 * r, 0.109 * r)
    form('pier', gold, x, h * 0.763, z, 1.934 * r, 0.016 * h, 1.934 * r)
    for (let j = 0; j < 8; j++) {
      const theta = (j * pi) / 4
      form(
        'brick',
        gold,
        x + Math.sin(theta) * r * 0.638,
        h * 0.835,
        z + Math.cos(theta) * r * 0.638,
        0.013,
        Math.hypot(spire, r * 1.17),
        0.013,
        -Math.atan2(r * 1.17, spire),
        theta
      )
    }
    for (let k = 0; k < 8; k++) {
      const a = ((k + 0.5) * tau) / 8,
        sn = Math.sin(a),
        cs = Math.cos(a)
      form(
        'brick',
        sky,
        x + sn * r * 0.925,
        top * 0.53,
        z + cs * r * 0.925,
        0.48 * r,
        top * 0.59,
        0.03,
        0,
        a
      )
      form(
        'brick',
        k % 2 ? glow : light,
        x + sn * r * 0.942,
        top * 0.55,
        z + cs * r * 0.942,
        0.19 * r,
        top * 0.48,
        0.035,
        0,
        a
      )
      const t = a + pi / 8
      form(
        'brick',
        stone,
        x + Math.sin(t) * r,
        top * 0.51,
        z + Math.cos(t) * r,
        0.1 * r,
        top * 1.03,
        0.095 * r,
        0,
        t
      )
    }
  }
  tower(0, 0, 0.33, 2.09)
  for (let i = 0; i < 8; i++) {
    const a = (tau * i) / 8,
      sn = Math.sin(a),
      cs = Math.cos(a),
      h = i % 2 ? 1.12 : 1.45
    tower(sn * 0.71, cs * 0.71, 0.162, h)
    tower(
      Math.sin(a + pi / 8) * 1.133,
      Math.cos(a + pi / 8) * 1.133,
      0.127,
      0.62 + 0.28 * Math.abs(sn)
    )
    form('brick', stone, sn * 0.435, 0.496, cs * 0.435, 0.272, 0.905, 0.72, 0, a)
    form('brick', deep, sn * 0.442, 1.024, cs * 0.442, 0.29, 0.18, 0.712, 0, a)
    form('brick', stone, sn * 1.08, 0.24, cs * 1.08, 0.264, 0.344, 0.79, 0, a)
    form('brick', sky, sn * 1.08, 0.43, cs * 1.08, 0.283, 0.082, 0.8, 0, a)
    form('brick', gold, sn * 0.461, 1.03, cs * 0.461, 0.051, 0.657, 0.042, -0.73, a)
    form('brick', deep, sn * 1.456, 0.297, cs * 1.456, 0.206, 0.355, 0.046, 0, a)
    form('lancet', light, sn * 1.489, 0.31, cs * 1.489, 0.115, 0.29, 0.017, 0, a)
    form('brick', stone, sn * 1.345, 0.443, cs * 1.345, 0.39, 0.39, 0.32, 0, a, pi * 0.25)
    for (const k of [-1, 1]) {
      form(
        'brick',
        gold,
        sn * 1.32 + cs * 0.146 * k,
        0.5,
        cs * 1.32 - sn * 0.146 * k,
        0.04,
        0.406,
        0.04,
        0,
        a,
        -k * 0.758
      )
    }
    form('ring', gold, sn * 1.514, 0.483, cs * 1.514, 0.102, 0.102, 0.5, 0, a)
    for (let k = 0; k < 6; k++) {
      const theta = (tau * k) / 6,
        ux = Math.cos(theta) * 0.04
      form(
        'lancet',
        glow,
        sn * 1.524 + cs * ux,
        0.483 + Math.sin(theta) * 0.04,
        cs * 1.524 - sn * ux,
        0.045,
        0.089,
        0.01,
        0,
        a,
        theta + pi / 2
      )
    }
  }
  for (let j = 0; j < 4; j++) {
    const a = ((j + 0.5) * pi) / 2
    for (let k = 0; k < 7; k++) {
      const r = 0.67 + k * 0.103
      form(
        'ring',
        gold,
        Math.sin(a) * r,
        -0.52 - 0.52 * Math.sin((1.6 * k) / 7),
        Math.cos(a) * r,
        0.073,
        0.094,
        1.35,
        0,
        a + pi * 0.52 * (k % 2),
        0.76
      )
    }
  }
  form('lancet', light, 0, -1.29, 0, 0.203, 0.658, 0.203)
  form('ring', gold, 0, -1.33, 0, 0.234, 0.234, 0.48, pi / 2)
  form('ring', glow, 0, -1.33, 0, 0.198, 0.198, 0.34, pi / 2)
  trim(-0.97, 0.259, 0.48, light)
  trim(1.72, 0.501, 0.5)
  trim(1.79, 0.54, 0.35, light)
  for (const { geometry, material, shapes } of batches.values()) {
    const mesh = new T.InstancedMesh(geometry, material, shapes.length)
    shapes.forEach(([m, c], i) => {
      mesh.setMatrixAt(i, m)
      mesh.setColorAt(i, c)
    })
    city.add(mesh)
  }
  const ringGeo = new T.TorusGeometry(1, 0.011, 6, 112),
    rimM = new T.MeshBasicMaterial({ color: 0xffe7a9 })
  const rings = Array.from({ length: 4 }, (_, j) => {
    const assembly = new T.Group(),
      radius = 1.6 + j * 0.219
    const material = new T.MeshBasicMaterial({ color: j % 2 ? 0x75e3f6 : 0xffe9b3 })
    const outer = new T.Mesh(ringGeo, material),
      inner = new T.Mesh(ringGeo, rimM)
    outer.scale.set(radius, radius, 1)
    inner.scale.set(radius - 0.054, radius - 0.054, 0.55)
    const rivets = new T.InstancedMesh(templates.lancet, material, 16)
    for (let i = 0; i < 16; i++) {
      const a = (tau * i) / 16
      matrix.position.set(radius * Math.cos(a), radius * Math.sin(a), 0)
      matrix.rotation.set(0, 0, a)
      matrix.scale.set(0.054, 0.17, 0.062)
      matrix.updateMatrix()
      rivets.setMatrixAt(i, matrix.matrix)
    }
    assembly.add(outer, inner, rivets)
    city.add(assembly)
    return { assembly, material }
  })
  const aura = document.createElement('canvas')
  aura.width = aura.height = 256
  const g = aura.getContext('2d'),
    halo = g.createRadialGradient(128, 128, 0, 128, 128, 128)
  halo.addColorStop(0, '#faffff90')
  halo.addColorStop(0.45, '#4dc3d758')
  halo.addColorStop(1, '#309caf00')
  g.fillStyle = halo
  g.fillRect(0, 0, 256, 256)
  const haze = new T.Sprite(
    new T.SpriteMaterial({
      map: new T.CanvasTexture(aura),
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    })
  )
  haze.position.set(0, 0, -1)
  haze.scale.set(5.8, 5, 1)
  root.add(haze)
  function animate(t, age, variant, motion) {
    const tremor = variant === 'turbulence',
      landing = variant === 'landing',
      descend = landing || variant === 'descent'
    const elapsed = motion ? Math.min(1, age * 0.29) : 1
    city.position.y =
      -0.326 + (descend ? 0.45 * (0.5 + 0.5 * Math.cos(pi * elapsed)) : 0.053 * Math.sin(t * 0.88))
    city.rotation.set(
      0.122 + 0.046 * Math.sin(t * 0.52),
      t * 0.105 + 0.18,
      (tremor ? 0.13 : 0.04) * Math.sin(t * (tremor ? 3.68 : 0.46))
    )
    for (let j = 0; j < rings.length; j++) {
      const { assembly, material } = rings[j]
      const stopped = landing && elapsed > (j + 0.15) / 4
      assembly.position.y = -0.36 + j * 0.12
      assembly.rotation.set(
        pi * 0.5 + 0.058 * j + 0.086 * Math.sin(t * 0.84 + j),
        0.12 * Math.sin(t * 0.64 + j),
        0.76 * j + (j % 2 ? -1 : 1) * (stopped ? 0 : t * 0.33)
      )
      material.color.set(
        stopped ? 0xa2c5ce : tremor && j % 2 === 0 ? 0xff573e : j % 2 ? 0x75e3f6 : 0xffe9b3
      )
    }
  }
  return { root, animate }
}
