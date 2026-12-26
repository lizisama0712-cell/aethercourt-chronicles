import * as T from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { asset, places, clamp } from './cast.js'
import { dress, ramp } from './cel.js'
import { createAccents } from './accents.js'
import { makeTheatre } from './theatre-stage.js'
import { buildRoom } from './scenery.js'
import { createCitadel } from './citadel.js'
import { frameClock } from './cadence.js'

const pi = Math.PI
const validActor = (n) => Number.isInteger(n) && n >= 0 && n < 16
const actorPath = (id, dolls) =>
  validActor(id)
    ? id < 8
      ? (dolls ? 'dolls/' : 'cast/') + id + '.glb'
      : 'choir/' + (id - 8) + '.glb'
    : -1
function brassDial() {
  const shell = new T.Group(),
    pivot = new T.Group()
  const metal = new T.MeshStandardMaterial({
    color: 0xffd999,
    metalness: 0.36,
    roughness: 0.38,
    emissive: 0x6e431e,
  })
  const glass = new T.MeshPhongMaterial({
    color: 0x58eee6,
    specular: 0xfaffef,
    shininess: 42,
    flatShading: true,
    emissive: 0x09535c,
  })
  const light = new T.MeshBasicMaterial({ color: 0xffeda5 })
  const add = (parent, geo, mat, x = 0, y = 0, z = 0) => {
    let m = new T.Mesh(geo, mat)
    parent.add(m)
    m.position.set(x, y, z)
    return m
  }
  shell.add(pivot)
  for (let i = 0; i < 3; i++) {
    const ring = add(
      pivot,
      new T.TorusGeometry(0.94 + i * 0.12, i === 1 ? 0.037 : 0.026, 8, 66),
      metal
    )
    ring.rotation.set(i * 1.05, 0.4 + i * 0.5, i * 0.65)
    for (let j = 0; j < 4; j++) {
      const a = (j * pi) / 2
      add(
        ring,
        new T.OctahedronGeometry(0.067),
        light,
        Math.sin(a) * (0.94 + i * 0.12),
        Math.cos(a) * (0.94 + i * 0.12)
      )
    }
  }
  const jewel = add(shell, new T.OctahedronGeometry(0.69), glass)
  jewel.scale.set(0.63, 1.2, 0.63)
  shell.userData.animate = (t) => {
    pivot.rotation.set(0.02 + Math.sin(t * 0.43) * 0.45, t * 0.38, t * 0.17)
    jewel.rotation.y = t * 0.81
    jewel.position.y = Math.sin(t * 1.7) * 0.055
  }
  return shell
}
function dust() {
  const count = 440,
    position = [],
    size = [],
    phase = []
  for (let i = 0; i < count; i++) {
    position.push(Math.random(), Math.random(), Math.random())
    size.push(1 + Math.random() * 3)
    phase.push(Math.random() * 30)
  }
  const g = new T.BufferGeometry()
  for (const [key, arr, n] of [
    ['position', position, 3],
    ['radius', size, 1],
    ['phase', phase, 1],
  ])
    g.setAttribute(key, new T.Float32BufferAttribute(arr, n))
  const m = new T.ShaderMaterial({
    uniforms: { t: { value: 0 }, weather: { value: 0 }, dpi: { value: 1 } },
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: T.AdditiveBlending,
    vertexShader: `attribute float radius;attribute float phase;
   uniform float t;uniform float weather;uniform float dpi;varying vec2 v;
   void main(){
    vec3 p=position;float rain=step(.5,weather);
    float a=(.25+.72*p.z);
    p.y=fract(p.y+t*a*mix(.048,-1.15,rain));
    p.x=fract(p.x+mix(.025*sin(phase+1.2*t*a)+a*t*.016,.04*p.y,rain));
    v=vec2((.62+.38*sin(phase+t*2.))*a*smoothstep(0.,.1,p.y)*smoothstep(0.,.1,1.-p.y),rain);
    gl_Position=vec4(2.*p.xy-1.,.7,1.);
    gl_PointSize=dpi*mix(radius*a*2.35,6.+a*22.,rain);
   }`,
    fragmentShader: `varying vec2 v;
    void main(){vec2 p=gl_PointCoord-.5;
    vec2 r=vec2(p.x+.18*p.y,p.y);
    float alpha=mix(smoothstep(.5,0.,length(p)),.48*smoothstep(.045,.0,abs(r.x))*(.7-r.y),v.y);
    vec3 col=mix(vec3(1.,.8,.44),vec3(.54,.76,.96),v.y);
    gl_FragColor=vec4(col,v.x*alpha);
   }`,
  })
  const p = new T.Points(g, m)
  p.frustumCulled = false
  p.renderOrder = 10
  return p
}
function drop() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const c = canvas.getContext('2d'),
    grad = c.createRadialGradient(64, 64, 0, 64, 64, 63)
  grad.addColorStop(0, '#040919b2')
  grad.addColorStop(0.55, '#05132f52')
  grad.addColorStop(1, '#05132700')
  c.fillStyle = grad
  c.fillRect(0, 0, 128, 128)
  const p = new T.Mesh(
    new T.PlaneGeometry(1.25, 0.84),
    new T.MeshBasicMaterial({
      map: new T.CanvasTexture(canvas),
      transparent: true,
      depthWrite: false,
    })
  )
  p.rotation.x = -pi / 2
  p.position.y = 0.008
  return p
}
function free(group) {
  const mats = new Set(),
    geos = new Set(),
    maps = new Set(),
    skeletons = new Set()
  group?.traverse((obj) => {
    if (obj.geometry) geos.add(obj.geometry)
    if (obj.material) for (const m of [obj.material].flat()) mats.add(m)
    if (obj.skeleton) skeletons.add(obj.skeleton)
    if (obj.isInstancedMesh) obj.dispose()
  })
  geos.forEach((g) => g.dispose())
  mats.forEach((m) => {
    if (m.map) maps.add(m.map)
    m.dispose()
  })
  maps.forEach((map) => {
    map.dispose()
    map.image?.close?.()
  })
  skeletons.forEach((s) => s.dispose())
}
export function loadActor(gltf, id, steps, sound) {
  const root = gltf.scene
  const { faces: expressions, rice, shackles, atelier } = dress(root, steps)
  const mix = new T.AnimationMixer(root)
  const actions = new Map(
    gltf.animations.map((clip) => [clip.name.toLowerCase(), mix.clipAction(clip)])
  )
  const base = new T.Group()
  base.add(root, drop())
  const accents = createAccents(root, base, id)
  let current,
    tag = '',
    expression = '',
    repeat = false,
    sampling = false
  const bowlBone = id === 4 ? root.getObjectByName('propL') : null
  const basin = new T.Vector3()
  function action(name, face, loop = false) {
    if (sampling) {
      mix.stopAllAction()
      current = null
      sampling = false
      for (const m of rice) m.material.userData.riceLevel.value = 1
    }
    expression = face || ''
    let a = actions.get(name) || actions.get('idle') || actions.values().next().value
    if (!a || (current === a && repeat === loop)) return
    repeat = loop
    tag = name
    current?.fadeOut(0.17)
    a.reset().setEffectiveTimeScale(1).setEffectiveWeight(1)
    if (current) a.fadeIn(0.17)
    a.clampWhenFinished = true
    a.setLoop(
      loop || ['walk', 'run', 'idle', 'speak'].includes(name) ? T.LoopRepeat : T.LoopOnce,
      Infinity
    )
    a.play()
    current = a
  }
  mix.addEventListener('finished', () => {
    if (!repeat) action('idle', expression)
  })
  function animate(dt, t, move) {
    const before = current?.time || 0
    mix.update(dt)
    accents?.(tag, (current?.time || 0) / (current?.getClip().duration || 1))
    if (id === 4 && tag === 'skill' && move) {
      for (const mark of [20 / 24, 35 / 24])
        if (before < mark && current.time >= mark) sound('bowl')
    }
    const blink = move ? Math.max(0, 1 - Math.abs(((t + id * 0.67) % 4.35) - 2.8) / 0.115) : 0
    // 叠加表情时保留说话的开合余量，短暂停顿让嘴唇自然闭合。
    const speaking = tag === 'speak' && move
    const smile = expression === 'smile'
    const mouth = atelier
      ? (0.041 + 0.512 * Math.abs(Math.sin(11.9 * t + 0.55 * Math.sin(t * 4.2)))) *
        (smile ? 0.69 : expression === 'sad' ? 0.74 : 0.9) *
        clamp(1.5 + 1.9 * Math.sin(t * 3.36 + 0.44), 0, 1)
      : 0.16 + 0.78 * Math.abs(Math.sin(t * 12))
    for (const mesh of expressions) {
      for (const [k, index] of Object.entries(mesh.morphTargetDictionary)) {
        const key = k.toLowerCase(),
          weight =
            key === 'blink'
              ? Math.max(expression === 'blink' ? 1 : 0, blink)
              : (key === 'mouth' && speaking
                  ? mouth
                  : expression.toLowerCase() === key
                    ? atelier && speaking
                      ? smile
                        ? 0.5
                        : 0.68
                      : atelier && sampling && smile
                        ? 0.65
                        : 1
                    : 0) *
                (1 - blink)
        mesh.morphTargetInfluences[index] = weight
      }
    }
  }
  action('idle')
  return {
    base,
    action,
    animate,
    id,
    atelier,
    sample(shot, elapsed, time, level) {
      const selected = actions.get(shot.action)
      if (!selected) return
      if (!sampling || current !== selected) {
        mix.stopAllAction()
        current = selected
        tag = shot.action
        repeat = sampling = true
        current.reset().setEffectiveWeight(1).setLoop(T.LoopRepeat, Infinity).play()
      }
      expression = shot.face
      const duration = selected.getClip().duration
      selected.time = ['idle', 'speak', 'walk'].includes(shot.action)
        ? elapsed % duration
        : Math.min(duration - 0.0001, elapsed)
      animate(0, time, true)
      for (const m of rice) {
        m.visible = level > 0.006
        m.material.userData.riceLevel.value = level
      }
    },
    bowlCenter() {
      return bowlBone ? bowlBone.localToWorld(basin.set(0, 0.088, 0)) : basin.set(0.249, 1.09, 0.29)
    },
    props(o) {
      rice.forEach((m) => (m.visible = !o.served))
      shackles.forEach((m) => (m.visible = !o.unlocked))
    },
    dispose() {
      mix.stopAllAction()
      mix.uncacheRoot(root)
      free(base)
    },
  }
}
export function makeStage(prefs, notify, sound) {
  const canvas = document.querySelector('#scene'),
    matte = document.querySelector('#matte'),
    world = document.querySelector('#world')
  const tick = frameClock()
  let renderer,
    room,
    theatre,
    actor,
    resident,
    residentKey = -1,
    key = -1,
    config = {},
    w,
    h,
    t = 0,
    dirty = true,
    failed = false,
    active = null
  let citadel,
    skyStart = 0
  let titlePos = { x: 0, y: 0, r: 1 },
    initial = true,
    loaded = false
  const camera = new T.PerspectiveCamera(31, 1, 0.05, 100)
  const scene = new T.Scene(),
    halo = brassDial(),
    spark = dust()
  const light = new T.DirectionalLight(0xfff5e8, 1.38)
  light.position.set(4, 7, 5)
  const sky = new T.HemisphereLight(0xfffbff, 0xe2dcfe, 2.18)
  const rim = new T.DirectionalLight(0xffebcf, 0.6)
  rim.position.set(-1, 3, -4)
  const shadow = new T.Mesh(
    new T.CircleGeometry(7, 80),
    new T.ShadowMaterial({ opacity: 0.26, color: 0x150d2b, depthWrite: false })
  )
  shadow.receiveShadow = true
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = 0.004
  shadow.visible = false
  light.shadow.mapSize.set(1024, 1024)
  Object.assign(light.shadow.camera, {
    left: -6,
    right: 6,
    top: 6,
    bottom: -6,
    near: 0.25,
    far: 20,
  })
  light.shadow.camera.updateProjectionMatrix()
  light.shadow.bias = -0.0004
  light.shadow.normalBias = 0.009
  scene.add(light, sky, rim, halo, spark, shadow)
  const loader = new GLTFLoader()
  const steps = ramp()
  const cache = new Map(),
    pending = new Map()
  function status(v) {
    canvas.dataset.model = String(v)
    if (!validActor(v)) delete canvas.dataset.edition
    world.classList.toggle('no-actor', v === 'error' || v === 'flat')
  }
  function resize() {
    w = innerWidth
    h = innerHeight
    if (!renderer) return
    const low = prefs().quality === 'low',
      limit = low ? 940000 : 2700000
    const dpi = Math.min(
      low ? devicePixelRatio : Math.max(devicePixelRatio, 1.28),
      low ? 1.1 : 1.8,
      Math.sqrt(limit / (w * h))
    )
    if (Math.abs(renderer.getPixelRatio() - dpi) > 0.01) renderer.setPixelRatio(dpi)
    if (canvas.width !== Math.floor(w * dpi) || canvas.height !== Math.floor(h * dpi))
      renderer.setSize(w, h, false)
    spark.material.uniforms.dpi.value = dpi
    spark.geometry.setDrawRange(0, low ? 118 : config.scene === 'rail' ? 440 : 215)
    const elem = document.querySelector('.crest')
    if (elem) {
      const b = elem.getBoundingClientRect()
      document.querySelector('.front').style.setProperty('--orb-y', b.y + b.height * 0.53 + 'px')
      titlePos = {
        x: (b.x + b.width * 0.5) / w,
        y: (b.y + b.height * 0.53) / h,
        r: (b.width * 0.064) / h,
      }
    }
    position()
    dirty = true
  }
  function position() {
    const { x = 0.5, y = 0.54, scale = 1, angle = 0, scene: place } = config
    if (!w || !h) return
    camera.clearViewOffset()
    camera.aspect = w / h
    if (config.explore) {
      camera.fov = 47
      camera.updateProjectionMatrix()
      return
    }
    // 用偏轴投影保持角色正脸，挪到画面两侧时不产生广角畸变。
    const vh = 2.55 / scale
    camera.fov = 24
    camera.position.set(0, 0.965, vh / (2 * Math.tan(pi / 15)))
    camera.rotation.set(0, 0, 0)
    if (place === 'overture') {
      halo.position.set(((titlePos.x - 0.5) * vh * w) / h, 0.965 + (0.5 - titlePos.y) * vh, 0)
      halo.scale.setScalar(titlePos.r * vh)
      camera.updateProjectionMatrix()
    } else {
      camera.setViewOffset(w, h, w * (0.5 - x), h * (0.5 - y), w, h)
      if (actor) {
        actor.base.position.set(0, 0, 0)
        actor.base.scale.setScalar(1)
        actor.base.rotation.y = angle
      }
      if (resident && validActor(config.listener)) {
        resident.base.position.set((-config.side * 0.288 * vh * w) / h, 0.084, -0.22)
        resident.base.scale.setScalar(0.91)
        resident.base.rotation.y = config.side * 0.37
        resident.props(config)
      }
      if (citadel && config.skyline) {
        const split = w < 760 && h >= 560
        const size =
          Math.min(
            (split ? 0.328 : 0.46) / 3.87,
            ((h < 560 ? 0.287 : split ? 0.88 : 0.67) * w) / h / 4.85
          ) * vh
        citadel.root.position.set(
          ((config.skyPosition - 0.5) * vh * w) / h,
          0.965 + (0.5 - config.skyY) * vh,
          0
        )
        citadel.root.scale.setScalar(size)
      }
    }
  }
  function ensure() {
    if (renderer) return true
    if (failed || prefs().quality === 'off') return false
    try {
      const gl = canvas.getContext('webgl2', {
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      })
      if (!gl) throw Error('当前设备缺少 WebGL 2')
      renderer = new T.WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true })
      renderer.setClearColor(0, 0)
      renderer.shadowMap.type = T.PCFSoftShadowMap
      resize()
      return true
    } catch (e) {
      failed = true
      notify('三维加速不可用，已切换为插画模式。')
      return false
    }
  }
  function flat() {
    const { hero, x = 0.5, y = 0.54, scale = 1 } = config
    if (!active) {
      active = document.createElement('div')
      world.insertBefore(active, document.querySelector('#shade'))
    }
    active.hidden =
      !validActor(hero) ||
      (hero >= 8 && canvas.dataset.model === 'loading') ||
      (!!actor && canvas.style.display !== 'none')
    if (!active.hidden) {
      active.className = 'portrait flat-actor face-' + hero
      active.style.backgroundImage =
        hero >= 8 ? 'url("' + asset('art/resident-' + (hero - 8) + '.webp') + '")' : ''
      active.style.backgroundSize = hero >= 8 ? 'cover' : ''
      Object.assign(active.style, {
        left: x * 100 + '%',
        top: y * 100 + '%',
        width: 'min(58vw,' + 36 * scale + 'vh)',
      })
    }
  }
  // 同一帧最多有两个人在场。由角色编号合并并发请求，切换镜头时复用骨骼。
  function prune() {
    for (const [id, value] of cache) {
      if (cache.size <= (prefs().quality === 'low' ? 2 : 4)) break
      if (value === actor || value === resident || id === key || id === residentKey) continue
      value.dispose()
      cache.delete(id)
    }
  }
  function fetchActor(id, person) {
    if (cache.has(id)) {
      const v = cache.get(id)
      cache.delete(id)
      cache.set(id, v)
      return Promise.resolve(v)
    }
    if (!pending.has(id)) {
      const loading = loader
        .loadAsync(asset(id))
        .then((g) => {
          const value = loadActor(g, person, steps, sound)
          value.path = id
          cache.set(id, value)
          prune()
          return value
        })
        .finally(() => pending.delete(id))
      pending.set(id, loading)
    }
    return pending.get(id)
  }
  async function invite(id) {
    const ticket = actorPath(id, prefs().dolls)
    if (ticket === residentKey) return
    residentKey = ticket
    if (resident) {
      scene.remove(resident.base)
      resident = null
    }
    delete canvas.dataset.resident
    if (!validActor(id)) return
    try {
      const value = await fetchActor(ticket, id)
      if (ticket !== residentKey || (!room && id !== config.listener) || prefs().quality === 'off')
        return
      resident = value
      resident.base.scale.setScalar(1)
      resident.props(config)
      resident.action('idle', '', true)
      scene.add(resident.base)
      position()
      canvas.dataset.resident = String(id)
      dirty = true
    } catch {
      if (ticket === residentKey) {
        residentKey = -1
        notify('暂时看不到街坊的身影，仍可以点交谈。')
      }
    }
  }
  async function model(id) {
    const ticket = actorPath(id, prefs().dolls)
    key = ticket
    if (actor && actor.path !== ticket) {
      scene.remove(actor.base)
      actor = null
    }
    if (!validActor(id)) {
      status('none')
      flat()
      dirty = true
      return
    }
    if (!cache.has(ticket)) {
      status('loading')
      flat()
    }
    let entry
    try {
      entry = await fetchActor(ticket, id)
    } catch {
      if (ticket === key) {
        status('error')
        flat()
        notify('未能载入角色模型，显示人物插画。')
      }
      return
    }
    if (key !== ticket || prefs().quality === 'off') return
    if (entry !== actor) {
      actor = entry
      scene.add(actor.base)
    }
    actor.base.scale.setScalar(1)
    actor.props(config)
    actor.action(config.action || 'idle', config.face, config.loop)
    canvas.dataset.action = config.action || 'idle'
    canvas.dataset.face = config.face || ''
    status(id)
    canvas.dataset.edition = entry.path.split('/')[0]
    position()
    flat()
    dirty = true
  }
  function update(next) {
    const changed = config.scene !== next.scene
    if (config.skyline !== next.skyline) skyStart = t
    config = { ...next }
    dirty = true
    const place =
      next.scene === 'overture'
        ? 'overture'
        : Object.hasOwn(places, next.scene)
          ? next.scene
          : 'hall'
    world.classList.toggle('opening', place === 'overture')
    world.classList.toggle('alarm', !!config.alarm)
    world.classList.toggle('cinema', !!next.reel && prefs().quality === 'high')
    if (changed || initial) {
      matte.style.backgroundImage = 'url("' + asset('art/' + place + '.webp') + '")'
      initial = false
    }
    world.style.setProperty('--shade', clamp(next.dim || 0, 0, 1))
    if (theatre && (!next.reel || theatre.place !== place || prefs().quality === 'off')) {
      theatre.destroy()
      theatre = null
      delete canvas.dataset.cut
    }
    if (prefs().quality === 'off' || !ensure()) {
      if (room) {
        room.destroy()
        room = null
      }
      key = -1
      invite(-1)
      if (actor) {
        scene.remove(actor.base)
        actor = null
      }
      canvas.style.display = 'none'
      status('flat')
      flat()
      return
    }
    canvas.style.display = 'block'
    if (config.skyline && !citadel) {
      citadel = createCitadel()
      scene.add(citadel.root)
    }
    if (citadel) citadel.root.visible = !!config.skyline
    canvas.dataset.skyline = config.skyline || ''
    halo.visible = place === 'overture' && !document.body.classList.contains('hide-ui')
    spark.material.uniforms.weather.value = place === 'rail' ? 1 : 0
    if (room && (room.place !== place || !next.explore)) {
      room.destroy()
      room = null
    }
    if (next.explore && !room) room = buildRoom(scene, place)
    if (next.reel && !theatre) theatre = makeTheatre(scene, place)
    const shadows = !!(room || theatre) && prefs().quality === 'high'
    shadow.visible = light.castShadow = renderer.shadowMap.enabled = shadows
    resize()
    invite(next.explore ? next.resident : validActor(next.listener) ? next.listener : -1)
    model(next.hero)
    flat()
  }
  function loop(now) {
    requestAnimationFrame(loop)
    if (!renderer || document.hidden || failed) return
    const options = prefs(),
      motion = options.motion
    if (options.quality === 'off' || (!dirty && !motion && !room && !theatre)) return
    if (theatre && !dirty && !config.reel.playing && config.reel.rendered === config.reel.revision)
      return
    const dt = tick(now, options.quality === 'low' ? 24 : room || theatre ? 60 : 30, dirty)
    if (dt < 0) return
    dirty = false
    if (motion) t += dt
    halo.userData.animate(t)
    if (citadel && config.skyline) citadel.animate(t, t - skyStart, config.skyline, motion)
    spark.material.uniforms.t.value = theatre ? config.reel.time : t
    if (theatre) {
      const play = config.reel
      theatre.frame(dt, actor, camera, play, sound, canvas)
      play.rendered = play.revision
    } else if (actor) actor.animate(motion ? dt : 0, t, motion)
    if (resident) resident.animate(motion ? dt : 0, t, motion)
    if (room) room.frame(dt, t, actor, camera, config, resident)
    try {
      if (theatre) theatre.render(renderer, camera, options.quality === 'high')
      else renderer.render(scene, camera)
    } catch {
      failed = true
      canvas.style.display = 'none'
      flat()
      notify('三维场景已暂停，请切换为插画模式。')
    }
    if (!loaded) {
      loaded = true
      canvas.dataset.ready = 'true'
    }
  }
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    failed = true
    canvas.style.display = 'none'
    flat()
    notify('图形设备暂时中断，已保留进度。可在设置切换为插画模式。')
  })
  canvas.addEventListener('webglcontextrestored', () => {
    failed = false
    update(config)
  })
  requestAnimationFrame(loop)
  window.addEventListener('resize', resize)
  document.fonts.ready.then(resize)
  return {
    update,
    resize,
    get config() {
      return config
    },
    get renderer() {
      return renderer
    },
    get supported() {
      return !failed && prefs().quality !== 'off'
    },
    rotate(a) {
      if (actor) {
        actor.base.rotation.y = a
        config.angle = a
        dirty = true
      }
    },
    get room() {
      return room
    },
  }
}
