import * as T from 'three'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { makeStation } from '../src/scenery.js'
import { createCitadel } from '../src/citadel.js'
import { layout } from '../src/world-layout.js'
import { loadActor } from '../src/stage.js'
import { ramp } from '../src/cel.js'
import { makeTheatre } from '../src/theatre-stage.js'
import { vignettes, newPerformance, sampleShot } from '../src/vignettes.js'

// 复用实机调度器来采样镜头、表情与餐盆状态，避免用另一套公式重算。
export async function timeline({ id, model }) {
  const gltf = await new GLTFLoader().parseAsync(
    Uint8Array.from(atob(model), (ch) => ch.charCodeAt(0)).buffer,
    ''
  )
  const gradient = ramp(),
    actor = loadActor(gltf, id, gradient, () => {})
  const show = vignettes[id],
    performance = newPerformance(id, false)
  performance.clean = true
  const stage = new T.Scene(),
    camera = new T.PerspectiveCamera(30, 16 / 9, 0.02, 100)
  const frames = [],
    fps = 30
  const film = makeTheatre(stage, show.scene)
  const dummy = { clientWidth: 1600, clientHeight: 900, dataset: {} }
  const expressions = ['smile', 'angry', 'sad', 'surprise', 'blink', 'mouth']
  const faces = []
  actor.base.traverse((m) => {
    if (m.morphTargetDictionary) faces.push(m)
  })
  const face = faces.find((m) => expressions.every((key) => key in m.morphTargetDictionary))
  if (!face) throw Error('面部混合形态缺失')
  let rice = 0
  const sample = actor.sample
  actor.sample = (shot, elapsed, t, x) => {
    rice = x
    sample(shot, elapsed, t, x)
  }
  const reduce = (n) => Number(n.toFixed(7))
  const flash = actor.base.getObjectByName('SkillLight')
  const pos = new T.Vector3(),
    q = new T.Quaternion(),
    scale = new T.Vector3()
  const tint = new T.Color(),
    matrix = new T.Matrix4()
  function collectLight() {
    const states = []
    if (flash?.visible)
      for (const [shape, batch] of flash.children.entries()) {
        for (let j = 0; j < batch.count; j++) {
          batch.getMatrixAt(j, matrix)
          matrix.decompose(pos, q, scale)
          batch.getColorAt(j, tint)
          states.push(
            [
              shape,
              j,
              ...pos.toArray(),
              ...q.toArray(),
              ...scale.toArray(),
              ...tint.toArray(),
              batch.material.opacity,
            ].map(reduce)
          )
        }
      }
    if (id === 4) {
      let ring = 0
      stage.traverseVisible((o) => {
        if (o.geometry?.type === 'TorusGeometry' && o.geometry.parameters.tube === 0.009) {
          states.push(
            [
              2,
              ring++,
              ...o.position.toArray(),
              ...o.quaternion.toArray(),
              ...o.scale.toArray(),
              ...o.material.color.toArray(),
              o.material.opacity,
            ].map(reduce)
          )
        }
      })
    }
    return states
  }
  const durations = Object.fromEntries(gltf.animations.map((a) => [a.name, a.duration]))
  for (let i = 0; i < Math.ceil(show.duration * fps - 1e-7); i++) {
    const time = (performance.time = i / fps)
    film.frame(0, actor, camera, performance, () => {}, dummy)
    const { index, shot, elapsed } = sampleShot(show, time)
    const seconds = durations[shot.action]
    const clipSec = ['idle', 'speak', 'walk'].includes(shot.action)
      ? elapsed % seconds
      : Math.min(seconds - 0.0001, elapsed)
    const weights = expressions.map(
      (k) => face.morphTargetInfluences[face.morphTargetDictionary[k]]
    )
    const position = camera.position.toArray(),
      rotation = camera.quaternion.toArray()
    if (
      ![clipSec, camera.fov, ...position, ...rotation, ...weights, rice].every(Number.isFinite) ||
      Math.abs(camera.quaternion.length() - 1) > 0.0001
    )
      throw Error('镜头数据损坏')
    frames.push({
      frame: i,
      shot: index,
      action: shot.action,
      clipSec: reduce(clipSec),
      eye: position.map(reduce),
      rotation: rotation.map(reduce),
      fovY: reduce(camera.fov),
      weights: weights.map(reduce),
      rice: reduce(rice),
      fx: collectLight(),
    })
  }
  actor.dispose()
  gradient.dispose()
  film.destroy()
  return {
    id,
    title: show.title,
    scene: show.scene,
    duration: show.duration,
    fps,
    fxOrder: [
      'kind (0=bar/1=gem/2=ring)',
      'index',
      'xyz[3]',
      'quaternion[4]',
      'scale[3]',
      'linear RGB[3]',
      'alpha',
    ],
    expressions,
    aspect: [16, 9],
    unit: 'm',
    camera: 'glTF · eye XYZ · quaternion XYZW · FOV Y degrees · forward -Z · up +Y',
    frames,
  }
}

// 实例颜色和矩阵直接烘进顶点。导出包不要求目的引擎支持 GPU instancing 扩展。
function expand(root) {
  const list = [],
    skip = []
  let count = 0
  root.traverse((o) => {
    if (o.isInstancedMesh) list.push(o)
    if (o.isSprite) skip.push(o)
  })
  for (const o of skip) o.removeFromParent()
  for (const [key, mesh] of list.entries()) {
    const group = new T.Group()
    group.name = 'Set_' + key + '_' + mesh.geometry.type.replace('Geometry', '')
    const matrix = new T.Matrix4(),
      tint = new T.Color()
    const chunkSize = Math.max(1, Math.floor(50000 / mesh.geometry.attributes.position.count))
    for (let j = 0; j < mesh.count; j += chunkSize) {
      const items = []
      for (let i = j; i < Math.min(j + chunkSize, mesh.count); i++) {
        const g = mesh.geometry.clone()
        mesh.getMatrixAt(i, matrix)
        if (matrix.determinant() <= 0) throw Error('无法烘焙零缩放或镜像实例')
        g.applyMatrix4(matrix)
        if (mesh.instanceColor) {
          mesh.getColorAt(i, tint)
          const colors = new Float32Array(g.attributes.position.count * 3)
          for (let n = 0; n < colors.length; n += 3) tint.toArray(colors, n)
          g.setAttribute('color', new T.BufferAttribute(colors, 3))
        }
        items.push(g)
        count++
      }
      const material = mesh.material.clone()
      material.vertexColors = !!mesh.instanceColor
      const object = new T.Mesh(mergeGeometries(items), material)
      object.name = group.name + '_' + j
      group.add(object)
      items.forEach((g) => g.dispose())
    }
    group.position.copy(mesh.position)
    group.quaternion.copy(mesh.quaternion)
    group.scale.copy(mesh.scale)
    mesh.parent.add(group)
    mesh.removeFromParent()
  }
  return count
}
function inspect(root) {
  root.updateMatrixWorld(true)
  const bounds = new T.Box3().setFromObject(root, true)
  const meta = {
    geometries: 0,
    triangles: 0,
    colored: 0,
    maps: 0,
    anchors: {},
    bounds: [...bounds.min, ...bounds.max].map((v) => Number(v.toFixed(4))),
  }
  root.traverse((o) => {
    if (o.name.startsWith('Anchor_'))
      meta.anchors[o.name] = o.getWorldPosition(new T.Vector3()).toArray()
    if (!o.isMesh) return
    meta.geometries++
    if (o.geometry.getAttribute('color')) meta.colored++
    if (o.material.map) meta.maps++
    meta.triangles += (o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3
  })
  return meta
}
export async function exportRoom(id) {
  let root, station
  if (id === 'citadel') {
    const city = createCitadel()
    city.animate(0, 0, 'drift', true)
    root = city.root
  } else {
    root = new T.Group()
    station = makeStation(root, id)
    station.tick(0, [])
    const mark = (label, [x, z]) => {
      const anchor = new T.Object3D()
      anchor.name = 'Anchor_' + label
      anchor.position.set(x, 0, z)
      root.add(anchor)
    }
    mark('Spawn', layout.spawn)
    mark('Resident', layout.resident)
    layout.posts.forEach((p, i) => mark('Mail_' + i, p))
  }
  root.name = 'Aether_' + id
  const instances = expand(root)
  const before = inspect(root)
  const bytes = await new GLTFExporter().parseAsync(root, {
    binary: true,
    trs: true,
    onlyVisible: true,
  })
  station?.dispose()
  const { scene } = await new GLTFLoader().parseAsync(bytes, '')
  const after = inspect(scene)
  if (JSON.stringify(before) !== JSON.stringify(after))
    throw Error(id + ' 回读结果不匹配 ' + JSON.stringify({ before, after }))
  if (
    !after.colored ||
    !after.triangles ||
    (station && (Object.keys(after.anchors).length !== 4 || after.maps === 0))
  )
    throw Error('地图数据缺失 ' + id)
  const buffer = new Uint8Array(bytes)
  for (let i = 0; i < buffer.length; i += 0x18000) {
    await window.flushGLB(btoa(String.fromCharCode(...buffer.subarray(i, i + 0x18000))))
  }
  return { id, instances, ...after, bytes: buffer.length }
}
