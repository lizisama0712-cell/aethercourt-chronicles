import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import path from 'node:path'
import { AnimationMixer, Box3, Vector3, Texture } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { cast } from '../src/cast.js'

const expressions = ['smile', 'angry', 'sad', 'surprise', 'blink', 'mouth']
const actions = [
  'idle',
  'walk',
  'run',
  'speak',
  'agree',
  'object',
  'doubt',
  'skill',
  'victory',
  'defeat',
]
const instruments = [
  ['propL'],
  ['hookR'],
  ['wire'],
  ['lens0', 'lens1', 'lens2', 'lens3'],
  ['handR'],
  ['fan0', 'fan10'],
  ['paper'],
  ['trail', 'curl'],
]

async function load(dir, id) {
  const content = await readFile(
    dir === 'cast' && process.env.TEST_CAST
      ? path.join(process.env.TEST_CAST, id + '.glb')
      : new URL('../assets/' + dir + '/' + id + '.glb', import.meta.url)
  )
  assert.equal(content.toString('ascii', 0, 4), 'glTF')
  assert.equal(content.readUInt32LE(4), 2)
  assert.equal(content.readUInt32LE(8), content.byteLength)
  // Node 不解码图片。校验 GLB 内嵌图的格式与尺寸，真实解码与渲染另由浏览器验收。
  const loader = new GLTFLoader().register((parser) => ({
    name: 'verify-embedded-images',
    async loadTexture(index) {
      const img = parser.json.images[parser.json.textures[index].source]
      assert.ok(!img.uri && Number.isInteger(img.bufferView))
      assert.equal(img.mimeType, 'image/png')
      const file = Buffer.from(await parser.getDependency('bufferView', img.bufferView))
      assert.equal(file.toString('hex', 0, 8), '89504e470d0a1a0a')
      assert.equal(file.toString('ascii', 12, 16), 'IHDR')
      for (const p of [16, 20]) assert.ok(file.readUInt32BE(p) > 0 && file.readUInt32BE(p) <= 4096)
      assert.equal(file.toString('ascii', file.length - 8, file.length - 4), 'IEND')
      const tex = new Texture()
      parser.associations.set(tex, { textures: index })
      return tex
    },
  }))
  const gltf = await loader.parseAsync(
    content.buffer.slice(content.byteOffset, content.byteOffset + content.byteLength),
    ''
  )
  const data = gltf.parser.json
  assert.equal(data.buffers.length, 1)
  assert.ok(
    !data.buffers[0].uri &&
      !(data.images || []).some((im) => im.uri || !Number.isInteger(im.bufferView)),
    '模型不依赖外部资源'
  )
  assert.equal(data.skins.length, 1)
  return gltf
}

function checkGeometry(scene) {
  const meshes = []
  scene.traverse((node) => {
    if (node.isMesh) meshes.push(node)
  })
  const bounds = new Box3()
  const scratch = new Vector3()
  for (const mesh of meshes) {
    assert.ok(mesh.isSkinnedMesh, mesh.name)
    const { geometry, skeleton } = mesh
    const { position, normal, color, skinWeight, skinIndex } = geometry.attributes
    for (const attr of [normal, color, skinWeight, skinIndex]) {
      assert.equal(attr.count, position.count)
    }
    // 量化后的关节权重仍须归一，通常每个顶点只受 1 至 2 根骨骼影响。
    for (let v = 0; v < position.count; v++) {
      bounds.expandByPoint(scratch.fromBufferAttribute(position, v))
      const length = scratch.fromBufferAttribute(normal, v).length()
      if (!(length > 0.99 && length < 1.01)) assert.fail(mesh.name + ' 法线异常')
      let weight = 0
      for (let k = 0; k < 4; k++) {
        const j = skinIndex.getComponent(v, k)
        if (!skeleton.bones[j]) assert.fail(mesh.name + ' 骨骼索引越界')
        weight += skinWeight.getComponent(v, k)
      }
      if (!(Math.abs(1 - weight) < 0.00001)) assert.fail(mesh.name + ' 权重未归一')
    }
    assert.equal(geometry.index.count % 3, 0)
    for (const index of geometry.index.array) {
      if (index >= position.count) assert.fail(mesh.name + ' 顶点索引越界')
    }
  }
  const detailed = meshes.some((m) => m.material.name === 'FaceSkin')
  assert.ok(meshes.length <= (detailed ? 24 : 8))
  if (detailed) {
    for (const part of [
      'FaceSkin',
      'FaceWhite',
      'FaceBrow',
      'FaceIris',
      'FaceHighlight',
      'FaceEyeline',
      'FaceEyelash',
      'FaceMouth',
    ]) {
      const mesh = meshes.find((o) => o.material.name === part)
      assert.ok(mesh?.material.map, part + ' 缺贴图')
      const uv = mesh.geometry.getAttribute('uv')
      assert.equal(uv?.count, mesh.geometry.attributes.position.count)
      assert.ok(uv.array.every(Number.isFinite))
    }
  }
  assert.ok(Math.abs(bounds.min.y) < 0.001, '静止脚底须对齐 Y=0')
  assert.ok(bounds.max.y > (detailed ? 1.62 : 1.63) && bounds.max.y < 1.85, '角色高度异常')
  assert.ok(Math.max(Math.abs(bounds.min.x), bounds.max.x) < 0.72, '角色宽度异常')
  const faces = meshes.filter((m) => m.morphTargetDictionary)
  assert.ok(faces.length >= 1)
  for (const face of faces) {
    assert.deepEqual(Object.keys(face.morphTargetDictionary), expressions)
    const base = face.geometry.attributes.position
    const lower = detailed ? (face.material.name === 'FaceSkin' ? -0.1 : 0.005) : 0.05
    assert.ok(new Box3().setFromBufferAttribute(base).min.z > lower, face.name + ' 正面须朝向 +Z')
    const deltas = face.geometry.morphAttributes.position
    assert.equal(deltas.length, expressions.length)
    for (const attr of deltas) {
      assert.ok(attr.array.every(Number.isFinite))
      for (let v = 0; v < attr.count; v++)
        if (base.getZ(v) + attr.getZ(v) <= lower) assert.fail('表情向后翻面')
    }
  }
  for (const [i, key] of expressions.entries()) {
    const targets = faces.map((m) => m.geometry.morphAttributes.position)
    assert.ok(
      targets.some((t) => t[i].array.some((x) => Math.abs(x) > 0.001)),
      key + ' 表情缺少形变'
    )
    for (let j = 0; j < i; j++)
      assert.ok(
        targets.some((t) => t[i].array.some((x, k) => x !== t[j].array[k])),
        '表情形变重复'
      )
  }
}

function checkMotion({ scene, animations }) {
  assert.deepEqual(animations.map((a) => a.name).sort(), actions.slice().sort())
  const mixer = new AnimationMixer(scene)
  const body = scene.getObjectByName('Fabric')
  const { bones } = body.skeleton
  const sole = []
  const pos = body.geometry.attributes.position
  for (let v = 0; v < pos.count; v++) {
    if (pos.getY(v) < 0.001) sole.push(v)
  }
  assert.ok(sole.length > 6)
  const scratch = new Vector3()
  for (const clip of animations) {
    assert.ok(clip.duration > 0.6 && clip.tracks.length >= 10)
    assert.ok(clip.validate())
    assert.ok(clip.tracks.some((tr) => tr.name === 'head.quaternion'))
    for (const tr of clip.tracks) {
      assert.ok(tr.values.every(Number.isFinite))
      const k = tr.getValueSize()
      for (let j = 0; j < k; j++) {
        assert.ok(Math.abs(tr.values[j] - tr.values.at(j - k)) < 0.0001, clip.name + ' 首尾跳变')
      }
    }
    const player = mixer.clipAction(clip).play()
    const frames = Math.round(clip.duration * 24)
    let contact = 0
    let maxLift = 0
    for (let n = 0; n < frames; n++) {
      mixer.setTime((n * clip.duration) / frames)
      scene.updateMatrixWorld(true)
      for (const bone of bones) {
        if (!bone.matrixWorld.elements.every(Number.isFinite))
          assert.fail(bone.name + ' 骨骼变换无效')
      }
      if (clip.name !== 'walk' && clip.name !== 'run') continue
      // 对每帧真正蒙皮后的鞋底取最低点，区分跑步腾空与滑步。
      let min = Infinity
      for (const v of sole) {
        min = Math.min(min, body.getVertexPosition(v, scratch).y)
      }
      assert.ok(min > -0.006, clip.name + ' 脚底穿地')
      if (min < 0.006) contact++
      maxLift = Math.max(maxLift, min)
    }
    if (clip.name === 'walk') assert.equal(contact, frames)
    if (clip.name === 'run') assert.ok(contact >= frames / 2 && maxLift > 0.025)
    player.stop()
  }
  mixer.uncacheRoot(scene)
}

function checkBowl({ scene, animations }) {
  const hand = scene.getObjectByName('SkinHands') || scene.getObjectByName('Skin')
  const bowl = scene.getObjectByName('Heirloom')
  const mixer = new AnimationMixer(scene)
  mixer.clipAction(animations.find((a) => a.name === 'skill')).play()
  // 以蒙皮后的指尖与盆沿网格距离校验两次触盆时机。
  function distance(frame) {
    mixer.setTime(frame / 24)
    scene.updateMatrixWorld(true)
    const rim = []
    const p = bowl.geometry.attributes.position
    for (let i = 0; i < p.count; i++) {
      if (p.getY(i) > 1.072 && p.getX(i) < 0.158) rim.push(bowl.getVertexPosition(i, new Vector3()))
    }
    let gap = Infinity
    const scratch = new Vector3()
    const joints = hand.geometry.attributes.skinIndex
    for (let j = 0; j < joints.count; j++) {
      if (hand.skeleton.bones[joints.getX(j)].name !== 'handR') continue
      hand.getVertexPosition(j, scratch)
      for (const v of rim) gap = Math.min(gap, v.distanceTo(scratch))
    }
    return gap
  }
  const samples = [20, 27, 35].map(distance)
  if (process.env.TEST_CAST) console.log('右手至盆沿，米', samples)
  assert.ok(samples[0] < 0.009 && samples[2] < 0.009, '触盆动作与击打音效错位 ' + samples)
  assert.ok(samples[1] > 0.035, '两次击打之间需要回手')
  mixer.stopAllAction()
  mixer.uncacheRoot(scene)
}

for (const { id, name } of cast) {
  test('初版人偶 · ' + name, async () => {
    const original = await load('dolls', id)
    checkGeometry(original.scene)
    checkMotion(original)
  })
  test('三维角色 · ' + name + ' 的骨架、动作、表情、道具及足底轨迹', async () => {
    const gltf = await load('cast', id)
    checkGeometry(gltf.scene)
    checkMotion(gltf)
    const { tracks } = gltf.animations.find((a) => a.name === 'skill')
    for (const joint of instruments[id]) {
      assert.ok(
        tracks.some((tr) => tr.name === joint + '.quaternion'),
        '动作缺少 ' + joint
      )
    }
    if (id === 1) assert.ok(gltf.scene.getObjectByName('Shackle')?.isSkinnedMesh)
    if (id === 4) {
      assert.ok(gltf.scene.getObjectByName('Rice')?.isSkinnedMesh)
      checkBowl(gltf)
    }
    if (id === 6) assert.ok(tracks.some((tr) => tr.name === 'paper.scale'))
    if (id === 5) assert.equal(tracks.filter((tr) => /^fan\d+/.test(tr.name)).length, 10)
  })
}

const residents = ['沈女士', '贺师傅', '梨梨', '青石', '唐宜', '简叔', '许先生', '阿苇']
for (const [id, name] of residents.entries()) {
  test('圣光合唱团 · ' + name + ' 的点阵表情、动作与插图头像', async () => {
    const gltf = await load('choir', id)
    checkGeometry(gltf.scene)
    checkMotion(gltf)
    for (const mesh of ['Face', 'Metal', 'Glow', 'Heirloom']) {
      assert.ok(gltf.scene.getObjectByName(mesh)?.isSkinnedMesh)
    }
    if (id === 6) {
      const skill = gltf.animations.find((a) => a.name === 'skill')
      const ribs = skill.tracks.filter((tr) => /^rib\d/.test(tr.name))
      assert.equal(ribs.length, 8)
      for (const tr of ribs)
        assert.ok(tr.values.some((v, j) => Math.abs(v - tr.values[j % 4]) > 0.1))
    }
    const picture = await readFile(
      new URL('../assets/art/resident-' + id + '.webp', import.meta.url)
    )
    assert.equal(picture.toString('ascii', 0, 4), 'RIFF')
    assert.equal(picture.toString('ascii', 8, 12), 'WEBP')
    if (picture.toString('ascii', 12, 16) === 'VP8X') {
      assert.equal(1 + picture.readUIntLE(24, 3), 320)
      assert.equal(1 + picture.readUIntLE(27, 3), 320)
    } else {
      assert.equal(picture.toString('ascii', 12, 16), 'VP8 ')
      assert.equal(picture.readUInt16LE(26) & 0x3fff, 320)
      assert.equal(picture.readUInt16LE(28) & 0x3fff, 320)
    }
  })
}
