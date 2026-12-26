import { acts, cn, pad, turn, names, stats, phases, scenes } from './catalog.js'
import { identify } from './witnesses.js'
import { direction } from '../direction.js'

// v 只传程序生成的整数。带存档值的文字统一走 ctx.esc。
export function cmd(action, html, value = '', classes = 'btn', extra = '') {
  return `<button type="button" class="${classes}" data-act="st-${action}" data-v="${value}" ${extra}>${html}</button>`
}

export function link(route, html, classes = 'btn ghost') {
  return `<button type="button" class="${classes}" data-go="${route}">${html}</button>`
}

export const disabled = (bool) => (bool ? 'disabled' : '')
export const active = (bool) => (bool ? ' is-current' : '')
export const current = (bool) => `aria-pressed="${Boolean(bool)}"`
export const amount = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0')

export function impact(ctx, changes, people = false) {
  return Object.entries(changes)
    .filter(([, n]) => n !== 0)
    .map(
      ([key, n]) =>
        `<span class="st-delta ${n > 0 ? 'is-gain' : 'is-cost'}">${ctx.esc(people ? names[key] : stats[key])} <b>${amount(n)}</b></span>`
    )
    .join('')
}

const portraitScreen = (ctx) =>
  ctx.narrow || (globalThis.innerWidth < 940 && globalThis.innerHeight > globalThis.innerWidth)

// 重读按当时的故事时间恢复道具，日常按当前进度。第五场落锁与饭盆见底只改变演出。
export function propState(ctx, c, r) {
  const released = ctx.s.story.history.length >= 5
  if (!c) return { unlocked: released, served: false }
  if (c.side)
    return {
      unlocked: released,
      served: r.hero === 4 && r.ep === 2 && (r.phase !== 'intro' || r.line > 1),
    }
  return {
    unlocked:
      c.id > 4 || (c.id === 4 && (r.phase === 'case' ? r.answer.length >= 2 : r.phase !== 'intro')),
    served:
      (c.id === 2 && r.phase !== 'intro') ||
      (c.id === 10 && !['intro', 'case'].includes(r.phase)) ||
      (c.id === 11 && r.phase === 'intro'),
  }
}

export function stageRight(
  ctx,
  scene,
  hero,
  action = 'idle',
  face = null,
  heroScale = 1,
  props = null
) {
  const narrow = portraitScreen(ctx)
  const masthead =
    narrow &&
    !ctx.short &&
    (ctx.route === 'chapters' || (ctx.route === 'daily' && ctx.s.story.mode === 'people'))
  const obscured = ctx.short || (narrow && !masthead && action !== 'agree')
  // 纯插画模式的头像是圆形，按手机页眉的空白区单独居中。
  const height = globalThis.innerHeight || 800
  const flat = masthead && (ctx.s.settings?.quality === 'off' || ctx.visual?.supported === false)
  const inset = Math.max(122, height * 0.17)
  ctx.stage({
    ...(props || propState(ctx)),
    scene,
    hero: obscured ? null : hero,
    action,
    face,
    x: narrow ? 0.5 : 0.22,
    y: flat ? (60 + inset / 2) / height : masthead ? 0.34 : narrow ? 0.49 : 0.54,
    scale: flat ? (inset - 31) / (0.36 * height) : masthead ? 0.74 : narrow ? 0.94 : heroScale,
    angle: 0.13,
    dim: narrow ? 0.13 : 0.08,
  })
}

export function chapterView(ctx) {
  const { esc, icon } = ctx
  const st = ctx.s.story
  const tab = st.chapter
  const [roman, title, note, scene, hero] = acts[tab]
  const done = st.history.length
  const ready = st.run.phase === 'report' ? Math.min(11, done) : st.run.id
  const where = scenes[ready]
  const routeLabel = st.finished
    ? '重读终章'
    : st.run.phase === 'report' || (st.run.phase === 'intro' && !st.run.line)
      ? done
        ? '下一场'
        : '从序章开始'
      : '继续旅程'
  stageRight(ctx, scene, hero, 'idle', null, 1.07)

  const tabs = acts
    .map(([n, name], i) =>
      cmd(
        'tab',
        `<span>${n}</span><b>${name}</b>`,
        i,
        `st-act-tab${active(i === tab)}`,
        current(i === tab)
      )
    )
    .join('')
  const rows = scenes
    .filter((c) => c.act === tab)
    .map((c) => {
      const seen = c.id < done
      const locked = c.id > done
      const state = locked ? '未至' : seen ? '重读' : '前往'
      const glyph = locked ? 'lock' : seen ? 'check' : 'play'
      return cmd(
        'open',
        `<span class="st-scene-no">${pad(c.id + 1)}</span>
      <span class="st-scene-title"><strong>${esc(c.title)}</strong>
        <small>${esc(locked ? '完成上一场后解锁' : c.hook)}</small></span>
      <span class="st-scene-state">${icon(glyph, 17)}<span>${state}</span></span>`,
        c.id,
        `st-scene-button${active(!seen && !locked)}`,
        disabled(locked)
      )
    })
    .join('')

  return `<section class="st-root st-aside st-chapters">
    <div class="st-left-label"><div class="st-overline">议 会 纪 事　/　正 篇</div>
      <h2>${esc(ctx.cast[hero].name)}</h2><p>${esc(ctx.cast[hero].title)}</p></div>
    <div class="st-folio st-index">
      <div class="st-line"><span class="st-overline">${icon('book')} 四幕十二场</span>
        <span class="st-count" aria-label="已归档场次"><b>${pad(done)}</b> / 12</span>
        ${cmd('citizen', icon('people', 17) + ' 市民席', 0, 'btn ghost small')}</div>
      <nav class="st-tabs" aria-label="选幕">${tabs}</nav>
      <div class="st-index-title"><span aria-hidden="true">${roman}</span>
        <div><h2>${title}</h2><p>${note}</p></div></div>
      <div class="st-scene-list">${rows}</div>
      <div class="st-actions">${st.finished ? cmd('end', icon('book') + ' 城市后记', '', 'btn ghost') : link('daily', icon('heart') + ' 角色日常')}
      ${cmd('resume', `${routeLabel}${done === 0 && st.run.line === 0 && st.run.phase === 'intro' ? '' : '　' + esc(where.title)} ${icon('arrow')}`, '', 'btn primary')}</div>
      <small class="st-footnote">${st.review ? '重读中的选择不会改写原档。点击继续旅程可退出重读。' : '当前进度自动保存。重读已归档的场次，可尝试其他选择。'}</small>
    </div>
  </section>`
}

export function flag(ctx, c, phase, review) {
  const title = c.side ? '个人约定' : `第${cn[c.act]}幕　${acts[c.act][1]}　/　${turn(c.id)}`
  return `<div class="st-flag">
    <span class="st-overline">${review ? '重读　/　' : ''}${ctx.esc(title)}</span>
    <h2>${ctx.esc(c.title)}${phase ? `<small>${ctx.esc(phases[phase])}</small>` : ''}</h2>
    <p>${ctx.esc(c.place)}${c.time ? '　' + ctx.esc(c.time) : ''}</p>
  </div>`
}

export function returnButton(ctx, c, review = false) {
  if (c.side)
    return cmd(
      'pause-side',
      ctx.icon('back') + (review ? ' 结束重读' : ' 返回日常'),
      '',
      'btn ghost small'
    )
  return review
    ? cmd('close-review', ctx.icon('back') + ' 结束重读', '', 'btn ghost small')
    : link('chapters', ctx.icon('book') + ' 章节', 'btn ghost small')
}

export function frame(ctx, c, r, review, hero, html, style = '', action = 'doubt', face = null) {
  stageRight(ctx, c.scene, hero, action, face, 1.1, propState(ctx, c, r))
  return `<section class="st-root st-aside st-frame ${style}">
    <div class="st-left-label">${flag(ctx, c, r.phase, review)}</div>
    <div class="st-folio">
      <div class="st-line st-frame-top"><span class="st-overline">${review ? '重读　' : ''}${c.side ? '个人约定' : turn(c.id)}　/　${ctx.esc(c.title)}</span>
        ${returnButton(ctx, c, review)}</div>
      ${html}
    </div>
  </section>`
}

function speakerName(ctx, who) {
  return Number.isInteger(who) ? ctx.cast[who].name : who
}

function transcript(ctx, lines) {
  return `<details class="st-transcript"><summary class="btn ghost small">${ctx.icon('clock')} 回顾</summary>
    <div class="st-scroll" tabindex="0">
      <h3>对话回顾</h3>
      ${lines.map((l) => `<div class="st-speech"><b>${ctx.esc(speakerName(ctx, l.who))}</b><p>${ctx.esc(l.text)}</p></div>`).join('')}
    </div>
  </details>`
}

function signal(ctx, c, r) {
  if (c.side) return ''
  const stage = propState(ctx, c, r)
  const fresh = r.phase === 'intro'
  const [title, display] = [
    ['圣阁计费', '200 CRYSTALS / MONTH'],
    ['外环供电', fresh ? '医疗回路优先' : '两巷线路接通'],
    ['开放试行', '三日　/　十二枚'],
    ['市集净收益', '每时三十八魔晶'],
    ['圣光对齐柱', stage.unlocked ? '暂时解除' : '监测锁定'],
    ['东环旧案', fresh ? '摘录不全' : '尚未核实'],
    ['冬至预告', '终极神谕'],
    ['奥庭附件', fresh ? '四重观测' : '终局调度预案'],
    ['公开听证', '原稿与预算可查'],
    [
      '第一升力环',
      fresh ? '车厢待确认' : r.phase === 'finding' && r.line < 4 ? '南侧复核中' : '已降载',
    ],
    ['第二升力环', fresh ? '维稳两分钟' : '压力已复核'],
    ['公共运行面板', '轮值　/　复核开放'],
  ][c.id]
  return `<div class="st-readout"><span>${title}</span><b>${display}</b></div>`
}

export function dialogue(ctx, c, r, review, lines, earlier = []) {
  const { esc, icon } = ctx
  const line = lines[r.line]
  const person = Number.isInteger(line.who)
  const witness = identify(line.who)
  const side = c.side
  const isMemo = line.who === '记事' || line.interlude
  const role = person ? ctx.cast[line.who] : null
  const previous = lines.slice(0, r.line + 1).reverse()
  const scene = previous.find((l) => l.scene)?.scene || c.scene
  const hero = person ? line.who : (witness?.actor ?? null)
  const props = propState(ctx, c, r)
  ctx.stage({
    ...props,
    scene,
    hero,
    action: line.action,
    face: line.face,
    x: ctx.short ? 0.23 : 0.5,
    y: ctx.short ? 0.55 : ctx.narrow ? 0.52 : 0.57,
    scale: ctx.short ? 1.05 : ctx.narrow ? 0.95 : 1.19,
    angle: 0.05,
    dim: line.interlude ? 0.35 : 0.06,
    ...direction(ctx, c, r, lines, hero),
  })
  const last = r.line + 1 === lines.length
  const next = last
    ? {
        intro: side ? '回应' : '开始行动',
        finding: '作出决定',
        result: review ? '本次回顾' : side ? '写入手记' : '封存本场',
      }[r.phase]
    : '继续'
  const back = side ? 'side-prev' : 'prev'
  const advance = side ? 'side-next' : 'next'
  const automatic = Boolean(ctx.ui?.storyAuto)
  const autoControl =
    last && r.phase === 'result'
      ? ''
      : cmd(
          'auto',
          icon(automatic ? 'pause' : 'play', 15) + (automatic ? ' 暂停' : ' 自动'),
          '',
          'btn ghost small st-auto',
          current(automatic)
        )
  const mood = side
    ? ''
    : [
        'rain',
        'rain',
        'day',
        'day',
        'amber',
        'dawn',
        'cold',
        'night',
        'cold',
        'storm',
        'storm',
        'day',
      ][c.id]
  const badge = person
    ? ctx.portrait(line.who, 'st-portrait')
    : `<span class="st-round-icon">${icon(isMemo ? 'feather' : witness?.icon || 'people', 24)}</span>`
  const subtitle = person ? role.title : witness?.role
  const talk = `<div class="st-person">${badge}<div><h3>${esc(witness?.name || speakerName(ctx, line.who))}</h3>
      ${subtitle ? `<small>${esc(subtitle)}</small>` : ''}</div></div>`
  return `<section class="st-root st-dialog${line.interlude ? ' is-interlude' : ''}" data-hour="${mood}">
    <div class="st-film-top"><div>${flag(ctx, c, null, review)}${line.interlude ? '' : signal(ctx, c, r)}</div>
      <div class="st-film-tools">${autoControl}${transcript(ctx, [...earlier, ...lines.slice(0, r.line + 1)])}${returnButton(ctx, c, review)}</div>
    </div>
    <div class="st-film-base">
      <article class="st-script">
        <div class="st-line">${talk}<span class="st-line-index">${pad(r.line + 1)} / ${pad(lines.length)}</span></div>
        <p class="st-sentence" aria-live="polite" ${autoControl ? 'title="点击读下一句，也可按左右方向键"' : ''}>${esc(line.text)}</p>
        <div class="st-line st-controls">
          <div class="st-dots" aria-hidden="true">${lines.map((_, k) => `<i class="${k === r.line ? 'at' : k < r.line ? 'past' : ''}"></i>`).join('')}</div>
          <div class="st-actions">${cmd(back, icon('left') + ' 上一句', '', 'btn ghost small', disabled(!r.line))}
            ${cmd(advance, next + icon(last ? 'arrow' : 'right'), '', `btn ${last ? 'primary' : ''} st-advance`)}</div>
        </div>
      </article>
    </div>
  </section>`
}
