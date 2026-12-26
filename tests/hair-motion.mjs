// 从导出的 GLB 读取蒙皮，在头部坐标系中检查发根、发梢与瞳孔遮挡。
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { AnimationMixer, Box3, Matrix4, Ray, Texture, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { cast } from '../src/cast.js'

const directory =
  process.env.TEST_CAST || fileURLToPath(new URL('../assets/cast/', import.meta.url))
const times = [0, 0.18, 0.38, 0.54, 0.78, 0.93]
const loader = new GLTFLoader().register(() => ({
  name: 'motion-only',
  // 此处只计算顶点。内嵌图片的完整性与实际着色分别由资产测试和浏览器测试覆盖。
  async loadTexture() {
    return new Texture()
  },
}))

function eyeSamples(scene) {
  let iris
  scene.traverse((o) => {
    if (o.isMesh && o.material.name === 'FaceIris') iris = o
  })
  assert.ok(iris, '缺少虹膜网格')
  const bounds = [new Box3(), new Box3()]
  const v = new Vector3()
  for (let i = 0; i < iris.geometry.attributes.position.count; ++i) {
    iris.getVertexPosition(i, v).applyMatrix4(iris.matrixWorld)
    bounds[v.x < 0 ? 0 : 1].expandByPoint(v)
  }
  // 每只眼在虹膜中心及上下左右取样，按角色实际眼距与虹膜尺寸缩放。
  return bounds.flatMap((box) => {
    assert.ok(!box.isEmpty(), '左右虹膜未对齐')
    const center = box.getCenter(new Vector3())
    const size = box.getSize(new Vector3())
    return [
      [0, 0],
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ].map(([dx, dy]) => {
      const start = new Vector3(
        center.x + 0.18 * dx * size.x,
        center.y + 0.18 * dy * size.y,
        box.max.z
      )
      return new Ray(start, new Vector3(0, 0, 1))
    })
  })
}

function verify({ scene, animations }, name) {
  const body = scene.getObjectByName('Hair')
  const head = scene.getObjectByName('head')
  assert.ok(body?.isSkinnedMesh && head?.isBone, name + ' 缺少头骨或头发蒙皮')
  assert.equal(animations.length, 10, name + ' 动作数')
  scene.updateMatrixWorld(true)
  const rays = eyeSamples(scene)
  const lower = Math.min(...rays.map((ray) => ray.origin.y))
  const upper = Math.max(...rays.map((ray) => ray.origin.y))
  const near = Math.min(...rays.map((ray) => ray.origin.z))
  const bind = head.matrixWorld.clone()
  const transform = new Matrix4()
  const mixer = new AnimationMixer(scene)
  const positions = body.geometry.getAttribute('position')
  const indices = body.geometry.index.array
  const rest = Array.from({ length: positions.count }, (_, i) =>
    new Vector3().fromBufferAttribute(positions, i).applyMatrix4(body.matrixWorld)
  )
  const points = rest.map(() => new Vector3())
  const hit = new Vector3()
  let drift = 0,
    swing = 0

  for (const clip of animations) {
    const action = mixer.clipAction(clip).reset().play()
    for (const t of times) {
      const label = `${name} / ${clip.name} / ${Math.round(t * 100)}%`
      mixer.setTime(clip.duration * t)
      scene.updateMatrixWorld(true)
      // 消去头部和整个人物的刚体运动，剩余位移才是发束相对头骨的摆动。
      transform.copy(head.matrixWorld).invert().premultiply(bind).multiply(body.matrixWorld)
      for (let j = 0; j < points.length; ++j) {
        body.getVertexPosition(j, points[j]).applyMatrix4(transform)
        const distance = points[j].distanceTo(rest[j])
        if (!Number.isFinite(distance)) assert.fail(label + ' 蒙皮顶点无效')
        if (rest[j].y > 1.51) drift = Math.max(drift, distance)
        if (rest[j].y < 1.26) swing = Math.max(swing, distance)
      }
      assert.ok(drift < 0.001, label + ' 发根偏离头骨超过 1 毫米')
      assert.ok(swing < 0.45, label + ' 发梢摆幅超过 45 厘米')
      for (let j = 0; j < indices.length; j += 3) {
        const a = points[indices[j]],
          b = points[indices[j + 1]],
          c = points[indices[j + 2]]
        if (
          Math.max(a.y, b.y, c.y) < lower ||
          Math.min(a.y, b.y, c.y) > upper ||
          Math.max(a.z, b.z, c.z) < near
        )
          continue
        for (const ray of rays) {
          if (ray.intersectTriangle(a, b, c, false, hit))
            assert.fail(label + ' 正面发丝遮住虹膜中心区域')
        }
      }
    }
    action.stop()
  }
  assert.ok(swing > 0.003, name + ' 发梢没有独立摆动')
  return animations.length * times.length
}

let frames = 0
for (const { id, name } of cast) {
  const raw = await readFile(path.join(directory, id + '.glb'))
  const buffer = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength)
  frames += verify(await loader.parseAsync(buffer, ''), name)
}
console.log(`头发蒙皮通过 ${cast.length} 人、${frames} 个动作时间点，逐帧检查 10 个虹膜采样点`)
