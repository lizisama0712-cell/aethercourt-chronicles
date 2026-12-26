import * as T from 'three'
import { clamp } from './cast.js'
import { createFocus } from './focus.js'
import { makeStation } from './scenery.js'
import { vignettes, lenses, sampleShot } from './vignettes.js'

// 影片播放与拖动共用同一套采样函数。只有播放头真正越过音效标记时才发声。
export function makeTheatre(scene, place) {
  const root = new T.Group()
  const scenery = new T.Scene()
  let filter,
    focusDistance = 3,
    aperture = 2.4
  for (const o of scene.children)
    if (o.isLight) {
      const copy = o.clone()
      copy.castShadow = false
      scenery.add(copy)
    }
  scenery.add(root)
  const impact = new T.Group()
  scene.add(impact)
  const stage = makeStation(root, place, false)
  const lowerLight = new Set()
  root.traverse((o) => {
    if (!o.isMesh || lowerLight.has(o.material)) return
    lowerLight.add(o.material)
    o.material.color.multiplyScalar(o.material.isMeshBasicMaterial ? 0.74 : 0.61)
  })
  const waveGeo = new T.TorusGeometry(1, 0.009, 5, 80)
  const waves = [0, 1].map(() => {
    const mat = new T.MeshBasicMaterial({ color: 0xffefb5, transparent: true, depthWrite: false })
    const mesh = new T.Mesh(waveGeo, mat)
    mesh.rotation.x = Math.PI / 2
    impact.add(mesh)
    return mesh
  })
  const axis = new T.Vector3(),
    focus = new T.Vector3()
  return {
    place,
    frame(dt, actor, camera, play, sound, canvas) {
      if (!actor || play.id !== actor.id) return
      const show = vignettes[play.id]
      const last = play.time
      let end = false
      if (play.playing) {
        play.time += dt
        if (play.time >= show.duration) {
          if (play.repeat) play.time %= show.duration
          else {
            play.playing = false
            play.time = show.duration
            end = true
          }
        }
      }
      const { shot, index, elapsed, angle, progress } = sampleShot(show, play.time)
      const [span, cy, cx, cz, pitch] = lenses[shot.framing]
      const portrait = camera.aspect < 0.84
      const flat = camera.aspect > 2
      const fill = clamp((progress - 0.18) / 0.52, 0, 1)
      const rice = shot.rice
        ? T.MathUtils.lerp(shot.rice[0], shot.rice[1], fill * fill * (3 - 2 * fill))
        : 1
      stage.tick(play.time, [])
      actor.base.position.set(0, 0, 0)
      actor.base.rotation.y = 0
      actor.sample(shot, elapsed, play.time, rice)
      const across = play.time >= last
      if (shot.sound && across && last < shot.start && play.time >= shot.start) sound(shot.sound)
      for (const [j, ring] of waves.entries()) {
        const mark = shot.strikes?.[j]
        const age = elapsed - mark
        ring.visible = age >= 0 && age < 0.52
        if (!ring.visible) continue
        if (across && last < shot.start + mark) sound('bowl')
        const origin = actor.bowlCenter()
        ring.position.copy(origin)
        ring.position.y += age * 0.048
        ring.scale.setScalar(0.157 + Math.sin(age * 2.7) * 0.22)
        ring.material.opacity = 0.68 * (1 - age / 0.52)
      }
      const face = shot.framing === 'face'
      const detail = shot.framing === 'basin'
      const size = Math.max(
        span * (portrait ? 1.17 : flat ? 1.18 : 1),
        (face ? 0.54 : detail ? 0.9 : 1.29) / camera.aspect
      )
      const height = (size * (1 - progress * 0.046)) / play.zoom
      const d = Math.min(4.78, height / (2 * Math.tan((15 * Math.PI) / 180)))
      focusDistance = d
      aperture = (face ? 7.4 : detail ? 6.8 : shot.framing === 'waist' ? 4.45 : 2.8) * play.zoom
      const yaw = angle + play.yaw
      const tilt = clamp(pitch + play.pitch, -0.19, 0.71)
      focus.set(cx, (detail && portrait ? 1.185 : cy) + (face && !actor.atelier ? 0.032 : 0), cz)
      axis.set(Math.sin(yaw) * Math.cos(tilt), Math.sin(tilt), Math.cos(yaw) * Math.cos(tilt))
      camera.position.copy(focus).addScaledVector(axis, d)
      camera.fov = (2 * Math.atan((0.5 * height) / d) * 180) / Math.PI
      camera.lookAt(focus)
      const x = play.clean ? 0.5 : portrait ? 0.5 : flat ? 0.605 : 0.54
      const y = play.clean ? 0.5 : portrait ? 0.442 : flat ? 0.476 : 0.461
      const w = Math.max(1, canvas.clientWidth),
        h = Math.max(1, canvas.clientHeight)
      camera.setViewOffset(w, h, (0.5 - x) * w, (0.5 - y) * h, w, h)
      canvas.dataset.action = shot.action
      canvas.dataset.face = shot.face
      canvas.dataset.cut = String(index)
      play.draw?.(index, end)
    },
    render(renderer, camera, high) {
      if (high) {
        if (root.parent !== scenery) scenery.add(root)
        filter ??= createFocus()
        filter.draw(renderer, scenery, scene, camera, focusDistance, aperture)
      } else {
        if (root.parent !== scene) scene.add(root)
        renderer.render(scene, camera)
      }
    },
    destroy() {
      root.removeFromParent()
      scene.remove(impact)
      filter?.dispose()
      stage.dispose()
      waves.forEach((mesh) => mesh.material.dispose())
      waveGeo.dispose()
    },
  }
}
