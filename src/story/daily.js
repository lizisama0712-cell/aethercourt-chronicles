import { letters } from './letters.js'
import { names, cn, pad, numeric, say } from './catalog.js'
import { cmd, active, current, disabled, dialogue, frame, impact, stageRight } from './ui.js'
import { responses } from './campaign-view.js'
import { sameKeys } from './campaign.js'
import { validRota, moveRota, rotaView } from './rota.js'

export const initDaily = () => ({
  side: Array.from({ length: 8 }, () => []),
  visits: Array(8).fill(null),
  preview: null,
  focus: -1,
  mode: 'people',
  rota: { day: 0, team: [], errors: 0, done: false },
})

const newVisit = (hero, ep) => ({ hero, ep, phase: 'intro', line: 0, option: -1 })
export const sideEnding = (id, path) =>
  letters[id].ends[Number(path.filter((n) => n === 1).length >= 2)]
const inspect = (st) => st.preview || st.visits[st.focus]

function opening(v, path) {
  const p = letters[v.hero].parts[v.ep]
  return p.callback ? [say(v.hero, p.callback[path[v.ep - 1]]), ...p.lines] : p.lines
}

function checkVisit(v, id, path, preview) {
  if (
    !sameKeys(v, ['hero', 'ep', 'phase', 'line', 'option']) ||
    v.hero !== id ||
    !numeric(v.ep, 0, 2) ||
    !numeric(v.option, -1, 1)
  )
    return false
  const phase = ['intro', 'vote', 'result', 'report'].indexOf(v.phase)
  if (phase < 0 || (phase === 0 && v.option !== -1) || (phase > 1 && v.option === -1)) return false
  if (preview ? v.ep >= path.length : v.ep + Number(phase === 3) !== path.length) return false
  if (phase === 3 && !preview && v.option !== path[v.ep]) return false
  return numeric(v.line, 0, phase === 0 ? opening(v, path).length - 1 : 0)
}

export function validDaily(st) {
  if (
    !numeric(st.focus, -1, 7) ||
    !['people', 'visit', 'rota'].includes(st.mode) ||
    !Array.isArray(st.side) ||
    !Array.isArray(st.visits) ||
    st.side.length !== 8 ||
    st.visits.length !== 8 ||
    !validRota(st.rota)
  )
    return false
  for (let i = 0; i < 8; i++) {
    const path = st.side[i],
      visit = st.visits[i]
    if (!Array.isArray(path) || path.length > 3 || !path.every((n) => numeric(n, 0, 1)))
      return false
    if (visit === null ? path.length > 0 : !checkVisit(visit, i, path, false)) return false
  }
  if (st.mode !== 'visit') return st.preview === null
  if (st.focus === -1) return false
  return st.preview !== null
    ? checkVisit(st.preview, st.focus, st.side[st.focus], true)
    : !!st.visits[st.focus]
}

function tabs(ctx) {
  const people = ctx.s.story.mode === 'people'
  return `<nav class="st-daily-tabs" aria-label="日常分类">
    ${cmd('people', ctx.icon('heart') + ' 个人约定', '', 'st-daily-tab' + active(people), current(people))}
    ${cmd('rota', ctx.icon('clock') + ' 街区排班', '', 'st-daily-tab' + active(!people), current(!people))}
    </nav>`
}

function selectStory(ctx) {
  const st = ctx.s.story
  const { esc, icon } = ctx
  const id = st.focus < 0 ? ctx.s.hero : st.focus
  const arc = letters[id]
  const path = st.side[id]
  const end = path.length === 3 ? sideEnding(id, path) : null
  stageRight(ctx, arc.scene, id, 'idle', end ? 'smile' : null, 1.1)
  const party = letters
    .map((a, i) => {
      const complete = st.side[i].length === 3
      return cmd(
        'pick-person',
        `${ctx.portrait(i, 'st-portrait')}<span>${esc(names[i])}</span>
      ${complete ? `<i>${icon('check', 12)}</i>` : ''}`,
        i,
        'st-character' + active(i === id),
        current(i === id)
      )
    })
    .join('')
  const parts = arc.parts
    .map((part, index) => {
      const seen = path.length > index
      const locked = path.length < index
      const label = seen ? '重读' : locked ? '未至' : st.visits[id]?.ep === index ? '继续' : '赴约'
      const badge = seen ? 'check' : locked ? 'lock' : 'arrow'
      return cmd(
        'visit',
        `<span class="st-scene-no">${pad(index + 1)}</span>
      <span class="st-scene-title"><strong>${esc(part.title)}</strong>
      ${seen ? `<small>${esc(part.choices[path[index]].title)}</small>` : ''}</span>
      <span class="st-scene-state"><span>${label}</span>${icon(badge, 17)}</span>`,
        index,
        'st-scene-button' + active(index === path.length),
        disabled(locked)
      )
    })
    .join('')
  return `<section class="st-root st-aside st-daily">
    <div class="st-left-label"><span class="st-overline">${esc(ctx.cast[id].title)}</span>
      <h2>${esc(names[id])}</h2><p>${esc(arc.place)}</p></div>
    <div class="st-folio">
      ${tabs(ctx)}
      <div class="st-people" aria-label="选择相约人物">${party}</div>
      <div class="st-line"><span class="st-overline">${esc(names[id])}　/　${esc(arc.place)}</span>
        <span class="st-count">${path.length} / 3</span></div>
      <h3>${esc(arc.title)}</h3>
      <p class="st-brief">${esc(arc.brief)}</p>
      <div class="st-scene-list">${parts}</div>
      ${
        end
          ? `<div class="st-file"><small>${icon('book')} 约定末页</small><h4>${esc(end.title)}</h4><p>${esc(end.text)}</p></div>`
          : `<small>三次会面共同决定末页。已记下的选择可以重读，原档不会改变。</small>`
      }
    </div>
  </section>`
}

function visitView(ctx) {
  const st = ctx.s.story
  const v = inspect(st),
    arc = letters[v.hero],
    path = st.side[v.hero],
    p = arc.parts[v.ep]
  const preview = !!st.preview
  const c = {
    title: p.title,
    place: arc.place,
    time: `第${cn[v.ep]}次约定`,
    scene: arc.scene,
    hero: v.hero,
    side: true,
  }
  const { esc, icon } = ctx
  if (v.phase === 'intro') return dialogue(ctx, c, v, preview, opening(v, path))
  if (v.phase === 'vote') {
    const html = `<div class="st-activity-title">
      <span class="st-overline">${esc(names[v.hero])}　/　${esc(arc.title)}</span>
      <h3>${esc(p.ask)}</h3>
    </div>${responses(ctx, p.choices, v.option, true)}
    <div class="st-line st-work-actions">
      ${cmd('listen', '再听一次', '', 'btn ghost small')}
      ${cmd('side-decide', '告诉她' + icon('arrow'), '', 'btn primary', disabled(v.option < 0))}
    </div>`
    return frame(ctx, c, v, preview, v.hero, html, 'st-vote', 'doubt')
  }
  const answer = p.choices[v.option]
  if (v.phase === 'result') {
    return dialogue(
      ctx,
      c,
      v,
      preview,
      [answer.reply],
      [...opening(v, path), say('你的回应', answer.title)]
    )
  }
  const end = v.ep === 2 ? sideEnding(v.hero, [...path.slice(0, 2), v.option]) : null
  const recorded = preview
    ? `重读　/　原约定「${esc(p.choices[path[v.ep]].title)}」`
    : `${esc(names[v.hero])}记住了这次回应`
  const html = `<div class="st-record">
      <span class="st-overline">${icon('feather')} ${recorded}</span>
      <h3>${esc(answer.title)}</h3><p>${esc(answer.reply.text)}</p>
      ${
        end
          ? `<div class="st-file"><small>${icon('book')} 约定末页　/　${esc(arc.title)}</small>
        <h4>${esc(end.title)}</h4><p>${esc(end.text)}</p></div>`
          : ''
      }
      ${
        preview
          ? '<small>本次重读不影响人物和城市。</small>'
          : `<div class="st-results"><div>${impact(ctx, answer.city)}</div><div>${impact(ctx, attitudes(v), true)}</div></div>`
      }
    </div>
    <div class="st-actions st-work-actions">
      ${cmd('to-rota', icon('clock') + ' 街区排班', '', 'btn ghost')}
      ${
        preview || end
          ? cmd('pause-side', '查看其他约定' + icon('arrow'), '', 'btn primary')
          : cmd('next-visit', '下一次会面' + icon('arrow'), '', 'btn primary')
      }
    </div>`
  return frame(ctx, c, v, preview, v.hero, html, 'st-report', 'agree', 'smile')
}

function attitudes(v) {
  return { [v.hero]: v.ep === 2 ? 4 : 3, [letters[v.hero].guest]: v.option === 0 ? 1 : 2 }
}

function sealVisit(ctx, v) {
  const st = ctx.s.story
  const path = st.side[v.hero]
  if (st.preview || v !== st.visits[v.hero] || path.length !== v.ep || v.phase !== 'result') return
  const arc = letters[v.hero],
    p = arc.parts[v.ep],
    answer = p.choices[v.option]
  ctx.change(answer.city)
  for (const [key, delta] of Object.entries(attitudes(v))) {
    ctx.remember(Number(key), `${arc.title} · ${answer.title}。`, delta)
  }
  ctx.note(`${names[v.hero]}　·　${p.title}`, `${answer.title}。${answer.reply.text}`, '个人约定')
  path.push(v.option)
  if (path.length === 3) {
    const end = sideEnding(v.hero, path)
    ctx.evidence({
      id: 'letter-' + v.hero,
      title: end.title,
      text: end.text,
      source: `${names[v.hero]} · ${arc.title}`,
    })
  }
}

function enterVisit(ctx, ep) {
  const st = ctx.s.story
  if (st.focus < 0) st.focus = ctx.s.hero
  const id = st.focus
  if (!numeric(ep, 0, Math.min(st.side[id].length, 2))) return
  if (ep < st.side[id].length) st.preview = newVisit(id, ep)
  else if (st.visits[id]?.ep !== ep) st.visits[id] = newVisit(id, ep)
  st.mode = 'visit'
  ctx.refresh()
}

export function dailyAct(ctx, action, n) {
  const st = ctx.s.story
  if (['people', 'rota', 'pause-side', 'to-rota'].includes(action)) {
    st.preview = null
    st.mode = action === 'rota' || action === 'to-rota' ? 'rota' : 'people'
    return ctx.refresh()
  }
  if (st.mode === 'rota') return moveRota(ctx, action, n)
  if (st.mode === 'people') {
    if (action === 'pick-person' && numeric(n, 0, 7)) {
      st.focus = n
      return ctx.refresh()
    }
    if (action === 'visit') return enterVisit(ctx, n)
    return
  }
  const v = inspect(st)
  if (v.phase === 'intro') {
    if (action === 'side-prev' && v.line > 0) v.line--
    else if (action === 'side-next') {
      const lines = opening(v, st.side[v.hero])
      if (v.line + 1 >= lines.length) {
        v.phase = 'vote'
        v.line = 0
      } else v.line++
    } else return
  } else if (v.phase === 'vote') {
    if (action === 'side-option' && numeric(n, 0, 1)) v.option = n
    else if (action === 'side-decide' && v.option >= 0) {
      v.phase = 'result'
      const line = letters[v.hero].parts[v.ep].choices[v.option].reply
      if (line.sound) ctx.sound(line.sound)
    } else if (action === 'listen') {
      v.option = -1
      v.phase = 'intro'
    } else return
  } else if (v.phase === 'result' && action === 'side-next') {
    sealVisit(ctx, v)
    v.phase = 'report'
    ctx.sound(st.preview ? 'card' : 'bell')
  } else if (v.phase === 'report' && action === 'next-visit' && !st.preview && v.ep < 2) {
    return enterVisit(ctx, v.ep + 1)
  } else return
  ctx.refresh()
}

export function dailyView(ctx) {
  const st = ctx.s.story
  if (st.mode === 'visit') return visitView(ctx)
  if (st.mode === 'rota') return rotaView(ctx, tabs(ctx))
  return selectStory(ctx)
}
