import * as T from 'three'
import { clamp } from './cast.js'

// 饰物局部坐标经骨骼还原。光线跟着手、印纸和透镜走，旋转镜头也能看到起点。
const tau = Math.PI * 2
const colors = [0xffdc80, 0xb4fff3, 0xff659f, 0x8ddfff, 0xffe3aa, 0xffbd84, 0x8deada, 0xbceae4]
export function createAccents(root, base, id) {
  if (id >= 8 || id === 4) return null
  const group = new T.Group()
  group.name = 'SkillLight'
  base.add(group)
  group.visible = false
  const material = new T.MeshBasicMaterial({
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
  })
  const bars = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), material, 120)
  const jewels = new T.InstancedMesh(new T.OctahedronGeometry(1), material, 64)
  for (const m of [bars, jewels]) {
    m.frustumCulled = false
    m.renderOrder = 6
    m.instanceMatrix.setUsage(T.DynamicDrawUsage)
    m.setColorAt(0, new T.Color(colors[id]))
    m.count = 0
    group.add(m)
  }
  const pose = new T.Object3D(),
    vertical = new T.Vector3(0, 1, 0)
  const dir = new T.Vector3(),
    inverse = new T.Matrix4(),
    tint = new T.Color()
  const joints = new Map()
  function origin(name, x = 0, y = 0, z = 0) {
    if (!joints.has(name)) joints.set(name, root.getObjectByName(name))
    const joint = joints.get(name)
    if (!joint) return new T.Vector3(0, 1, 0)
    return new T.Vector3(x, y, z).applyMatrix4(joint.matrixWorld).applyMatrix4(inverse)
  }
  const put = (mesh, color) => {
    pose.updateMatrix()
    mesh.setMatrixAt(mesh.count, pose.matrix)
    mesh.setColorAt(mesh.count++, tint.set(color))
  }
  function stroke(a, b, width = 0.003, color = colors[id]) {
    dir.subVectors(b, a)
    const l = dir.length()
    if (l < 0.0001) return
    pose.position.lerpVectors(a, b, 0.5)
    pose.quaternion.setFromUnitVectors(vertical, dir.multiplyScalar(1 / l))
    pose.scale.set(width, l, width)
    put(bars, color)
  }
  function gem(p, w = 0.011, color = colors[id]) {
    pose.position.copy(p)
    pose.quaternion.identity()
    pose.scale.set(w, w * 1.82, w)
    put(jewels, color)
  }
  const offset = (o, x, y, z) => new T.Vector3(o.x + x, o.y + y, o.z + z)
  function wheel(o, r, t, tilt = 0, n = 28, width = 0.0025, col = colors[id]) {
    for (let k = 0; k < n; k++) {
      const at = (a) =>
        offset(
          o,
          r * Math.sin(a),
          r * Math.cos(a) * Math.cos(tilt),
          r * Math.cos(a) * Math.sin(tilt)
        )
      const u = t + (k * tau) / n
      stroke(at(u), at(u + tau / n + 0.003), width, col)
      if (k % 7 === 0) gem(at(u), width * 2.4, col)
    }
  }
  return (clip, t) => {
    group.visible = clip === 'skill' && t > 0.005 && t < 0.995
    if (!group.visible) return
    const w = Math.sin(Math.PI * t),
      phase = t * tau
    material.opacity = clamp(w * 2.25, 0, 0.88)
    bars.count = jewels.count = 0
    base.updateWorldMatrix(true, true)
    inverse.copy(base.matrixWorld).invert()
    if (id === 0) {
      const o = origin('propL', 0.0696, 0.49, 0)
      wheel(o, 0.15 + 0.042 * w, phase * 0.3)
      for (let i = 0; i < 24; i++) {
        const a = (i * tau) / 24 - phase * 0.16
        const point = (r) => offset(o, Math.cos(a) * r, Math.sin(a) * r, 0.003)
        stroke(
          point(0.153 + 0.044 * w),
          point((i % 3 ? 0.161 : 0.18) + 0.044 * w),
          0.0036,
          i % 3 ? 0xffedc3 : 0x83fbf7
        )
      }
      stroke(o, offset(o, 0.16 * Math.cos(phase), 0.16 * Math.sin(phase), 0.009), 0.004)
    } else if (id === 1) {
      for (const s of [-1, 1]) {
        const p = origin(s > 0 ? 'handL' : 'handR')
        wheel(p, 0.086 + w * 0.052, s * phase, 0.89)
        for (let j = 0; j < 7; j++) {
          const a = phase * s + (j * tau) / 7
          gem(
            offset(p, 0.089 * Math.cos(a), 0.39 * ((t + j / 7) % 1), 0.078 * Math.sin(a)),
            0.008 * w,
            0xffedab
          )
        }
      }
    } else if (id === 2) {
      const mic = origin('propL', 0, 0.161, 0)
      for (let i = 0; i < 31; i++) {
        const x = (i - 15) * 0.024
        const beat = Math.pow(
          Math.abs(Math.sin(i * 0.58 - phase * 2) * Math.sin(i * 4.8 + phase * 1.2)),
          1.35
        )
        const dy = (0.009 + 0.104 * beat * w) * (1 - Math.abs(x) * 1.7)
        const p = offset(mic, x, 0.04 * Math.sin(i * 0.3 + phase), -0.089 - 0.24 * x * x)
        stroke(offset(p, 0, -dy, 0), offset(p, 0, dy, 0), 0.006, i % 4 ? 0xfb4281 : 0x69ccff)
      }
    } else if (id === 3) {
      const tips = []
      for (let i = 0; i < 4; i++) {
        const lens = origin('lens' + i),
          side = i % 2 ? 1 : -1
        const target = new T.Vector3(
          side * (0.74 - 0.32 * w),
          0.04,
          0.025 + 0.18 * Math.sin(phase) + (i < 2 ? -0.31 : 0.43)
        )
        const color = [0x7efbff, 0xe9b2ff, 0xffd282, 0x7fc5ff][i]
        const end = lens.clone().lerp(target, clamp(w * 2.4, 0, 1))
        tips.push(end)
        stroke(lens, end, 0.004, color)
        gem(lens, 0.022 * w, color)
        gem(end, 0.026 * w, color)
        for (let k = 0; k < 5; k++) gem(lens.clone().lerp(end, (t * 2 + k * 0.2) % 1), 0.005, color)
      }
      if (w > 0.46)
        for (const [a, b] of [
          [0, 1],
          [1, 3],
          [3, 2],
          [2, 0],
        ])
          stroke(tips[a], tips[b], 0.006)
    } else if (id === 5) {
      const pivot = origin('fan5')
      const other = origin('propR', 0, 0.156, 0)
      for (let k = 0; k <= 10; k++) {
        const p = origin('fan' + k, 0, 0.351, 0)
        gem(p, 0.009 * w, k % 2 ? 0xffefb6 : 0xffc8fb)
        const pos = p.clone().lerp(other, (t + k / 11) % 1)
        pos.y += 0.075 * Math.sin(((t + k / 11) % 1) * Math.PI)
        gem(pos, 0.0065 * w)
      }
    } else if (id === 6) {
      const p = origin('propL', 0, 0.157, 0)
      const h = 0.018 + 0.173 * t
      for (const k of [-1, 1]) {
        const edge = offset(p, k * 0.115, h, 0.038)
        stroke(edge, offset(edge, k * 0.05, 0, 0), 0.006)
        stroke(edge, offset(edge, 0, 0.045, 0), 0.006)
        gem(offset(edge, k * 0.04, 0, 0), 0.012)
        for (let j = 0; j < 7; j++) {
          const c = offset(p, k * 0.13, -0.045 + j * 0.031, 0.03)
          stroke(c, offset(c, k * (0.027 + 0.043 * Math.abs(Math.sin(j + phase))), 0, 0), 0.003)
        }
      }
    } else if (id === 7) {
      const a = origin('propL', 0.124, 0.287, -0.024)
      const b = origin('curl')
      for (let k = 0; k < 21; k++) {
        const q = (k / 21 + t * 0.55) % 1
        const p = b.clone().lerp(a, q)
        const angle = phase + tau * q * 1.4
        const out = offset(p, 0.156 * Math.cos(angle), 0.02, 0.133 * Math.sin(angle))
        gem(out, 0.004 + 0.007 * Math.sin(q * Math.PI))
      }
      wheel(a, 0.092 * w, phase * 0.42, 0.18)
      wheel(offset(a, 0.027 * w, 0.008, 0), 0.076 * w, phase * 0.25, 0.18)
    }
    for (const m of [bars, jewels]) {
      m.instanceMatrix.needsUpdate = true
      m.instanceColor.needsUpdate = true
    }
  }
}
