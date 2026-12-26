import './style.css'
import { act } from './core.js'
export { init, valid, start, tasks, render, act } from './core.js'

export function leave(ctx) {
  if (ctx.ui) {
    ctx.ui.storyAuto = false
    ctx.ui.storyWitness = null
  }
}

// 切换阶段时回到题面顶部。调整预算、选人和修改证据时保持滚动位置。
export function mount(ctx, el) {
  const st = ctx.s.story
  const r = ctx.route === 'daily' ? st.preview || st.visits[st.focus] : st.review || st.run
  const mark = [
    ctx.route,
    ctx.ui?.storyWitness,
    st.mode,
    r?.id,
    r?.ep,
    r?.phase,
    st.endOpen,
    st.rota.day,
    st.rota.done,
  ].join('-')
  if (el.dataset.storyMark !== mark) el.scrollTop = 0
  el.dataset.storyMark = mark

  // 拖动期间只更新预览，松手后一次提交，避免重绘中断指针或键盘。
  const balance = el.querySelector('[data-balance]')
  if (balance) {
    const preview = ({ target }) => {
      if (!target.matches('.st-meter')) return
      const limit = Number(target.dataset.available)
      const value = Math.min(limit, Number(target.value))
      target.value = String(value)
      target.style.setProperty('--amount', (100 * value) / Number(target.max) + '%')
      target.parentElement.querySelector('.st-number strong').textContent = String(value).padStart(
        2,
        '0'
      )
      balance.textContent = String(limit - value).padStart(2, '0')
    }
    const commit = ({ target }) => {
      if (!target.matches('.st-meter') || !target.isConnected) return
      const row = target.dataset.row
      const active = document.activeElement === target
      act(ctx, 'st-allocate', row + ':' + target.value, target)
      if (active) el.querySelector(`.st-meter[data-row="${row}"]`)?.focus({ preventScroll: true })
    }
    el.addEventListener('input', preview)
    el.addEventListener('change', commit)
    return () => {
      el.removeEventListener('input', preview)
      el.removeEventListener('change', commit)
    }
  }

  const details = el.querySelector('.st-transcript')
  if (!details) return
  const auto = el.querySelector('.st-auto')
  const sentence = el.querySelector('.st-sentence')
  const forward = el.querySelector('.st-advance')
  const elapsed = Math.min(12000, Math.max(3250, (sentence?.textContent.length || 0) * 126 + 1750))
  let next
  const paused = () =>
    document.hidden || el.inert || details.open || document.body.classList.contains('hide-ui')
  const runAuto = () => {
    clearTimeout(next)
    if (!auto || !ctx.ui?.storyAuto || !auto.isConnected || paused()) return
    next = setTimeout(() => {
      if (!paused() && auto.isConnected && ctx.ui?.storyAuto) forward?.click()
      else runAuto()
    }, elapsed)
  }
  const advance = () => {
    if (auto && !paused() && forward?.isConnected) forward.click()
  }
  const scrollLog = () => {
    const log = details.querySelector('.st-scroll')
    if (details.open && log) log.scrollTop = log.scrollHeight
    runAuto()
  }
  const key = (event) => {
    if (
      event.isComposing ||
      event.defaultPrevented ||
      event.repeat ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      el.inert ||
      !el.isConnected ||
      document.body.classList.contains('hide-ui')
    )
      return
    if (details.open) {
      if (event.key === 'Escape') {
        event.preventDefault()
        details.open = false
        details.querySelector('summary')?.focus()
      }
      return
    }
    const d = event.target
    if (d?.closest?.('input,textarea,select,[contenteditable],summary')) return
    const arrows = event.key === 'ArrowLeft' || event.key === 'ArrowRight'
    if (!arrows && !['Enter', ' '].includes(event.key)) return
    if (d?.closest?.('button') && !arrows) return
    if (arrows && d?.closest?.('#bar')) return
    const selector =
      event.key === 'ArrowLeft' ? '[data-act="st-prev"],[data-act="st-side-prev"]' : '.st-advance'
    const b = el.querySelector(selector)
    if (b && !b.disabled) {
      event.preventDefault()
      b.click()
    }
  }
  const close = (e) => {
    if (details.open && !details.contains(e.target)) details.open = false
  }
  sentence?.addEventListener('click', advance)
  document.addEventListener('visibilitychange', runAuto)
  details.addEventListener('toggle', scrollLog)
  document.addEventListener('keydown', key, true)
  el.addEventListener('pointerdown', close)
  runAuto()
  return () => {
    clearTimeout(next)
    sentence?.removeEventListener('click', advance)
    document.removeEventListener('visibilitychange', runAuto)
    details.removeEventListener('toggle', scrollLog)
    document.removeEventListener('keydown', key, true)
    el.removeEventListener('pointerdown', close)
  }
}
