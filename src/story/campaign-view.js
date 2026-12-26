import { scenes, stats, pad, turn } from './catalog.js'
import { active, cmd, current, dialogue, disabled, frame, impact, link, stageRight } from './ui.js'
import {
  activeRun,
  chapterLines,
  earlierLines,
  echoesAt,
  epilogue,
  plannedEffect,
  script,
} from './campaign.js'
import { renderPuzzle } from './puzzle.js'

export function responses(ctx, choices, selected, side = false) {
  const { esc, icon } = ctx
  return `<div class="st-pick">${choices
    .map((choice, i) => {
      const value =
        choice.city && Object.keys(choice.city).length
          ? `<small>${impact(ctx, choice.city)}</small>`
          : ''
      return cmd(
        side ? 'side-option' : 'option',
        `<span>${pad(i + 1)}</span><div><b>${esc(choice.title)}</b>
        <p>${esc(choice.purpose)}</p>${value}</div>${icon(i === selected ? 'check' : 'right', 19)}`,
        i,
        'st-response' + active(i === selected),
        current(i === selected)
      )
    })
    .join('')}</div>`
}

// 所有议决均在本场落幕时统一结算。预览合计前因，并按城况的实际上下限裁剪。
function treasury(ctx, r, review, v) {
  if (review) return '<small>仅供重读，原决定不变。</small>'
  const chosen = r.option >= 0
  const plan = chosen ? plannedEffect(r.id, r.option, ctx.s.story.history).city : {}
  const status = chosen ? (v.echo?.length ? '预计 · 含回响' : '归档预计') : '当前城况'
  const values = Object.entries(stats).map(([key, label]) => {
    const source = ctx.s.city[key]
    const target = Math.max(0, Math.min(100, source + (plan[key] || 0)))
    const trend = target === source ? '' : target > source ? 'is-gain' : 'is-cost'
    return `<span class="${trend}">${label} <b>${ctx.esc(target)}</b></span>`
  })
  return `<small class="st-forecast" aria-live="polite"><em>${status}</em>${values.join('')}</small>`
}

function renderVote(ctx, c, r, review, v) {
  const { hero } = ctx.s
  const partner = ctx.cast[hero]
  const html = `<header class="st-activity-title">
    <h3>${ctx.esc(v.question)}</h3><p>${ctx.esc(v.reason)}</p>
  </header>
  <blockquote class="st-advice">
    ${ctx.portrait(hero, 'st-portrait')}
    <div><b>${ctx.esc(partner.name)}的旁笺</b><p>${ctx.esc(v.advisors[hero])}</p></div>
  </blockquote>
  ${responses(ctx, v.choices, r.option)}
  <div class="st-line st-work-actions">
    ${treasury(ctx, r, review, v)}
    ${cmd('decide', '确认议决' + ctx.icon('feather'), '', 'btn primary', disabled(r.option < 0))}
  </div>`
  return frame(ctx, c, r, review, hero, html, 'st-vote', 'speak')
}

function renderReport(ctx, c, r, review, v) {
  const { esc, icon } = ctx
  const st = ctx.s.story
  const ch = v.choices[r.option]
  const receipt = r.receipt || plannedEffect(r.id, r.option, st.history)
  const echoes = echoesAt(r.id, st.history)
  const original = review
    ? `<p class="st-note">原档选择　${esc(v.choices[st.history[r.id]].title)}</p>`
    : ''
  const list = echoes.length
    ? `<div class="st-echoes">
    <small>前事回响　·　已计入本场</small>
    ${echoes.map((e) => `<p><b>${esc(e.scene)}</b>　${esc(e.record)}　${impact(ctx, e.city)}</p>`).join('')}
  </div>`
    : ''
  const next =
    r.id === scenes.length - 1 ? '阅读城市后记' : `${turn(r.id + 1)}　${scenes[r.id + 1].title}`
  const nav = review
    ? cmd(
        'return-live',
        (st.finished ? '回到后记' : '继续原进度') + icon('arrow'),
        '',
        'btn primary'
      )
    : cmd('continue', next + icon('arrow'), '', 'btn primary')
  const html = `<div class="st-record">
    <span class="st-overline">${icon(review ? 'eye' : 'check', 16)} ${review ? '重读推演　/　不计入存档' : '本场已归档'}</span>
    <h3>${esc(ch.title)}</h3>
    <p>${esc(ch.record)}</p>${original}
    <div class="st-file"><small>${icon('archive')} ${esc(v.file.source)}</small>
      <h4>${esc(v.file.title)}</h4><p>${esc(v.file.text)}</p>
    </div>
    ${list}
    <div class="st-results">
      <div><small>${review ? '预计城市变化' : '雾港'}　</small>${impact(ctx, receipt.city) || '已达边界'}</div>
      <div><small>${review ? '预计态度变化' : '席间'}　</small>${impact(ctx, receipt.bonds, true) || '已达边界'}</div>
    </div>
  </div>
  <div class="st-actions st-work-actions">${review ? '' : link('files', icon('archive') + ' 档案馆', 'btn ghost')}${nav}</div>`
  return frame(ctx, c, r, review, c.hero, html, 'st-report', 'agree', c.id === 11 ? 'smile' : null)
}

function endingView(ctx) {
  const st = ctx.s.story
  const e = epilogue(st)
  stageRight(ctx, 'roof', 4, 'agree', 'smile', 1.16)
  return `<section class="st-root st-aside st-ending">
    <div class="st-left-label"><span class="st-overline">四 幕 十 二 场　/　完</span><h2>空中圣阁</h2></div>
    <article class="st-folio">
      <div class="st-overline">${ctx.icon('feather')} 城市后记　/　一个月后</div>
      <h2>${e.title}</h2>
      <p>${e.policy}</p><p>${e.oversight}</p><p>${e.accident}</p><p>${e.folk}${e.burden}</p>
      <div class="st-end-stats">${Object.entries(stats)
        .map(
          ([key, label]) => `<div><small>${label}</small><b>${ctx.esc(st.endCity[key])}</b></div>`
        )
        .join('')}</div>
      <small>以上为终场记录。日常、议会及治理仍可继续，重读不改写本周目。</small>
      <div class="st-actions st-work-actions">${link('chapters', '重读篇章')}${link('daily', '角色日常')}${link('hub', '回到大厅' + ctx.icon('arrow'), 'btn primary')}</div>
    </article>
  </section>`
}

export function campaignView(ctx) {
  const st = ctx.s.story
  if (st.endOpen) return endingView(ctx)
  const r = activeRun(st)
  const review = st.review !== null
  const c = scenes[r.id],
    v = script[r.id]
  if (r.phase === 'case') return renderPuzzle(ctx, c, r, review)
  if (r.phase === 'vote') return renderVote(ctx, c, r, review, v)
  if (r.phase === 'report') return renderReport(ctx, c, r, review, v)
  return dialogue(ctx, c, r, review, chapterLines(r, st.history), earlierLines(r, st.history))
}
