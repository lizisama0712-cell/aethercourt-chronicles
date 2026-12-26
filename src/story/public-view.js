import { places } from '../cast.js'
import { letters as mail, letterCode } from '../letters.js'
import { scenes, turn } from './catalog.js'
import { active, cmd, current, link, stageRight } from './ui.js'
import { witnesses, publicReplies } from './witnesses.js'

export function publicView(ctx, index) {
  const { esc, icon } = ctx
  const w = witnesses[index]
  const replies = publicReplies(w, ctx.s.story.history)
  const letter = w.mail == null ? null : mail[w.scene][w.mail]
  const collected = !!letter && ctx.s.evidence.some((e) => e.id === letterCode(w.scene, w.mail))
  stageRight(ctx, w.scene, w.actor, 'speak', null, 1.04)
  const names = witnesses
    .map((entry, i) =>
      cmd(
        'citizen',
        `${icon(entry.icon, 16)}<span>${esc(entry.name)}</span>`,
        i,
        'st-citizen' + active(index === i),
        current(index === i)
      )
    )
    .join('')
  const voice = replies.length
    ? replies
        .map(
          (entry) =>
            `<li><small>${turn(entry.at)}　${scenes[entry.at].title} · 归档后</small>
    <p>「${esc(entry.text)}」</p></li>`
        )
        .join('')
    : `<li><small>初次到访</small><p>「${esc(w.first)}」</p></li>`
  const source = letter
    ? collected
      ? `已收到来信《${esc(letter[0])}》`
      : `在${places[w.scene]}可找到这位市民的来信。`
    : '他的旧案收录于第一场和第六场的调查材料。'
  const where =
    !letter || collected
      ? link('files', '查看档案' + icon('arrow', 16), 'btn primary')
      : cmd('seek-mail', '漫游寻信' + icon('arrow', 16), index, 'btn primary')
  return `<section class="st-root st-aside st-chapters st-public">
    <div class="st-left-label">
      <span class="st-overline">${icon(w.icon)} ${esc(w.role)}</span>
      <h2>${esc(w.name)}</h2><p>${places[w.scene]}</p>
    </div>
    <article class="st-folio">
      <div class="st-line"><span class="st-overline">${icon('people')} 圣光合唱团　/　市民席</span>
        ${cmd('close-public', icon('back', 16) + ' 篇章', '', 'btn ghost small')}</div>
      <nav class="st-citizens" aria-label="选择聆听对象">${names}</nav>
      <div class="st-person"><span class="st-round-icon">${icon(w.icon, 23)}</span>
        <div><h3>${esc(w.name)}</h3><small>${esc(w.role)}　/　${places[w.scene]}</small></div></div>
      <p class="st-brief">${esc(w.concern)}</p>
      <ol class="st-public-words">${voice}</ol>
      <div class="st-line st-work-actions"><small>${source}</small>${where}</div>
    </article>
  </section>`
}
