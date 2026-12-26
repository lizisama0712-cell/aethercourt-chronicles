import { cast, clamp, pad, places } from './cast.js'
import { icon } from './icons.js'
import { vignettes, newPerformance, sampleShot } from './vignettes.js'
import './theatre.css'

const control = (key, label, symbol, pressed) =>
  `<button class="venue-control" data-act="${key}" aria-label="${label}" title="${label}" ${pressed == null ? '' : 'aria-pressed="' + pressed + '"'}>${icon(symbol, 19)}</button>`
const clock = (n) => '0:' + String(Math.floor(n)).padStart(2, '0')
function toggle(play, show) {
  if (play.time >= show.duration) play.time = 0
  play.playing = !play.playing
}
export function render(c) {
  const id = c.ui.person ?? c.s.hero
  const play = (c.ui.reel ??= newPerformance(id, c.s.settings.motion))
  const show = vignettes[play.id],
    who = cast[play.id],
    active = c.visual.supported
  c.stage({
    scene: show.scene,
    hero: play.id,
    reel: play,
    dim: active ? 0.04 : 0.3,
    unlocked: false,
    x: 0.51,
    y: 0.46,
  })
  const { shot, index } = sampleShot(show, play.time)
  if (!active)
    return `<section class="venue static-show"><article><div class="eyebrow">${who.name}　·　${places[show.scene]}</div><h2>${show.title}</h2>${show.shots.map((s) => '<p>' + s.subtitle + '</p>').join('')}<p>当前为插画模式，可在支持三维加速的设备上观看演出。</p><button class="btn primary" data-go="settings">画面设置</button></article></section>`
  return `<section class="venue" data-performer="${play.id}">
    <div class="venue-stage" aria-label="拖动环绕镜头，滚轮改变远近"></div>
    <div class="venue-title"><small>${icon('feather', 15)} 随身短剧　·　${pad(play.id + 1)} 　 ${places[show.scene]}</small><h2>${show.title}</h2></div>
    <div class="venue-camera">${control('closer', '拉近镜头', 'plus')}${control('farther', '拉远镜头', 'minus')}${control('reset', '复位镜头', 'compass')}${control('clean', '隐藏界面，轻点可恢复', 'eye')}</div>
    <footer class="venue-foot">
      <div class="venue-copy"><b>${who.name}</b><span class="cue-label">${pad(index + 1)}　/　${pad(show.shots.length)}</span>
        <p class="cue-text" aria-live="polite">${shot.subtitle}</p>
      </div>
      <div class="venue-strip">
      ${control('previous', '上一位', 'left')}${control('play', play.playing ? '暂停' : '播放', play.playing ? 'pause' : 'play')}${control('next', '下一位', 'right')}
        <output class="venue-now">${clock(play.time)}</output><div class="venue-slider">
        <input aria-label="短剧进度" type="range" class="venue-time" value="${play.time}" min="0" max="${show.duration}" step="0.001">
        ${show.shots
          .slice(1)
          .map((s) => '<i style="left:' + (s.start / show.duration) * 100 + '%"></i>')
          .join('')}
        </div><span>${clock(show.duration)}</span>
        ${control('again', '从头播放', 'refresh')}${control('repeat', '循环播放', 'repeat', play.repeat)}
      </div>
    </footer>
  </section>`
}
export function act(c, key) {
  const play = c.ui.reel
  const show = vignettes[play.id]
  if (key === 'previous' || key === 'next') {
    const id = (play.id + (key === 'next' ? 1 : 7)) % 8
    c.ui.reel = newPerformance(id, c.s.settings.motion)
    c.ui.reel.repeat = play.repeat
    c.ui.person = id
    c.refresh()
    return
  }
  if (key === 'play') toggle(play, show)
  if (key === 'again') {
    play.time = 0
    play.playing = true
  }
  if (key === 'repeat') play.repeat = !play.repeat
  if (key === 'reset') {
    play.zoom = 1
    play.pitch = 0
    play.yaw = 0
  }
  if (key === 'clean') {
    play.clean = !play.clean
    document.body.classList.toggle('clean-view', play.clean)
  }
  if (key === 'closer') play.zoom = clamp(play.zoom * 1.16, 0.77, 1.56)
  if (key === 'farther') play.zoom = clamp(play.zoom / 1.16, 0.77, 1.56)
  play.revision++
  play.draw?.(sampleShot(show, play.time).index)
}
export function mount(c, el) {
  const target = el.querySelector('.venue-stage')
  if (!target) return
  const play = c.ui.reel
  const show = vignettes[play.id]
  const label = el.querySelector('.cue-label'),
    subtitle = el.querySelector('.cue-text')
  const slider = el.querySelector('.venue-time'),
    time = el.querySelector('.venue-now')
  const button = el.querySelector('[data-act=play]'),
    repeat = el.querySelector('[data-act=repeat]')
  let prev = -1,
    prior,
    enabled,
    drag = null
  play.draw = (index) => {
    if (index !== prev) {
      label.textContent = pad(index + 1) + '　/　' + pad(show.shots.length)
      subtitle.textContent = show.shots[index].subtitle
      el.querySelector('.venue').dataset.shot = String(index)
      prev = index
    }
    if (enabled !== play.repeat) {
      enabled = play.repeat
      repeat.setAttribute('aria-pressed', String(enabled))
    }
    if (prior !== play.playing) {
      prior = play.playing
      button.innerHTML = icon(prior ? 'pause' : 'play', 19)
      button.title = prior ? '暂停' : '播放'
      button.setAttribute('aria-label', button.title)
    }
    if (time.textContent !== clock(play.time)) time.textContent = clock(play.time)
    if (Math.abs(Number(slider.value) - play.time) > 0.0005) slider.value = play.time
    slider.style.setProperty('--time', (play.time / show.duration) * 100 + '%')
  }
  play.draw(sampleShot(show, play.time).index)
  document.body.classList.toggle('clean-view', play.clean)
  slider.oninput = () => {
    play.time = Number(slider.value)
    play.playing = false
    play.revision++
    play.draw(sampleShot(show, play.time).index)
  }
  target.onpointerdown = (e) => {
    if (!e.isPrimary) return
    target.setPointerCapture(e.pointerId)
    drag = { x: e.clientX, y: e.clientY, pitch: play.pitch, yaw: play.yaw, moved: false }
  }
  target.onpointermove = (e) => {
    if (!drag || !e.isPrimary) return
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y
    if (!drag.moved && Math.hypot(dx, dy) < 5) return
    drag.moved = true
    play.yaw = drag.yaw - dx * 0.009
    play.pitch = clamp(drag.pitch + dy * 0.0035, -0.26, 0.5)
    play.revision++
  }
  target.onpointerup = (e) => {
    if (!drag || !e.isPrimary) return
    if (!drag.moved && play.clean) act(c, 'clean')
    drag = null
  }
  target.onpointercancel = () => {
    drag = null
  }
  target.onwheel = (e) => {
    e.preventDefault()
    play.zoom = clamp(play.zoom * Math.exp(-e.deltaY * 0.0011), 0.77, 1.56)
    play.revision++
  }
  const keys = (e) => {
    if (
      e.isComposing ||
      e.ctrlKey ||
      e.altKey ||
      e.metaKey ||
      e.target.matches('input') ||
      e.defaultPrevented
    )
      return
    if (e.key === 'Escape' && play.clean) {
      e.preventDefault()
      act(c, 'clean')
    } else if (e.code === 'Space' && !e.target.closest('button')) {
      e.preventDefault()
      act(c, 'play')
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault()
      slider.value = clamp(play.time + (e.key === 'ArrowLeft' ? -1 : 1), 0, show.duration)
      slider.oninput()
    }
  }
  document.addEventListener('keydown', keys, true)
  return () => {
    delete play.draw
    document.body.classList.remove('clean-view')
    document.removeEventListener('keydown', keys, true)
  }
}
