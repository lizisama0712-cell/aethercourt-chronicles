import { asset } from './cast.js'
// 配乐与操作音分轨。首次用户输入后才开始，不改变系统音量。
export function createMusic(settings) {
  let ac,
    track,
    key = '',
    desired = 'dawn',
    unlocked = false,
    paused = false
  const gain = { dawn: 0.82, accord: 1.24, ink: 1.7, tempest: 0.75 }
  const level = () =>
    settings().music && unlocked && !paused && !document.hidden
      ? Math.min(1, (settings().volume / 100) * gain[desired])
      : 0
  function sync() {
    if (key !== desired && level()) {
      const old = track
      key = desired
      track = new Audio(asset('music/' + key + '.mp3'))
      track.loop = true
      track.volume = 0
      if (old) fade(old, 0, true)
    }
    if (!track) return
    if (level() > 0 && track.paused)
      track.play().catch(() => {
        unlocked = false
      })
    fade(track, level(), false)
  }
  function fade(audio, to, release) {
    clearInterval(audio.fade)
    const step = (to - audio.volume) / 18
    let left = 18
    audio.fade = setInterval(() => {
      left--
      audio.volume = left ? Math.min(1, Math.max(0, audio.volume + step)) : to
      if (!left) {
        clearInterval(audio.fade)
        if (!to) {
          audio.pause()
          if (release) audio.removeAttribute('src')
        }
      }
    }, 28)
  }
  function unlock() {
    if (!unlocked) {
      unlocked = true
      sync()
    }
    if (!ac && window.AudioContext) ac = new AudioContext()
    if (ac?.state === 'suspended') ac.resume().catch(() => {})
  }
  function tone(f, d, t = 0, v = 0.03, type = 'sine', tail = 1) {
    const o = ac.createOscillator(),
      g = ac.createGain(),
      start = ac.currentTime + t
    o.type = type
    o.frequency.setValueAtTime(f, start)
    o.frequency.exponentialRampToValueAtTime(f * tail, start + d)
    g.gain.setValueAtTime(0.0001, start)
    g.gain.linearRampToValueAtTime(v, start + 0.007)
    g.gain.exponentialRampToValueAtTime(0.0001, start + d)
    o.connect(g)
    g.connect(ac.destination)
    o.start(start)
    o.stop(start + d + 0.01)
  }
  function sound(kind = 'click') {
    if (!settings().sfx || !ac || document.hidden) return
    if (kind === 'bowl') {
      ;[484, 1048, 1570, 2670].forEach((f, i) => tone(f, 1.25 - i * 0.18, 0, 0.08 / (i + 1)))
      tone(228, 0.09, 0, 0.05, 'triangle', 0.62)
    } else if (kind === 'no') {
      tone(253, 0.18, 0, 0.03, 'triangle', 0.88)
      tone(190, 0.2, 0.08)
    } else if (kind === 'yes' || kind === 'bell' || kind === 'reveal') {
      const r = kind === 'bell' ? 1.5 : 1
      ;[392, 587, 740, 988].forEach((f, i) => tone(f * r, 1.05, i * 0.07, 0.034 - i * 0.004))
    } else if (kind === 'card') {
      tone(465, 0.085, 0, 0.03, 'triangle', 0.4)
      tone(868, 0.059, 0.04, 0.018, 'triangle', 0.45)
    } else {
      tone(651, 0.145, 0, 0.028)
      tone(979, 0.23, 0.018, 0.015)
    }
  }
  function scene(route) {
    const k = ['classic', 'custom', 'online', 'replay', 'endless', 'govern'].includes(route)
      ? 'accord'
      : route === 'crisis'
        ? 'tempest'
        : ['story', 'files', 'investigate', 'bonds', 'chapters', 'tasks'].includes(route)
          ? 'ink'
          : ['settings', 'saves', 'guide'].includes(route)
            ? desired
            : 'dawn'
    if (k !== desired) {
      desired = k
      sync()
    }
  }
  document.addEventListener('visibilitychange', sync)
  window.addEventListener('pointerdown', unlock, true)
  window.addEventListener('keydown', unlock, true)
  return {
    sound,
    scene,
    sync,
    stop() {
      paused = true
      sync()
    },
  }
}
