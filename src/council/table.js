import {
  BASE,
  EXTRAS,
  JOBS,
  LEVELS,
  MISSIONS,
  POLICIES,
  PROMISES,
  SIDES,
  VARIANTS,
  shortRules,
} from './library.js'
import { button, card, hearts, options, requests, tagHero } from './setup.js'
import { judge, color, fullName, resolveCard, point, match } from './cards.js'
import { accepting } from './projection.js'
import { QUESTIONS } from './steps.js'

const camp = (n) =>
  n === 0 || n === 1 ? `<strong class="co-team co-team${n}">${SIDES[n]}</strong>` : ''
const disabled = (flag) => (flag ? 'disabled' : '')
const score = (n) => (n == null ? '暗' : n + ' 点')
const entries = (ctx, lines) => lines.map((text) => `<p>${ctx.esc(text)}</p>`).join('')
const marks = (v, id) => {
  const a = resolveCard(id, v.cfg, v.round, v.effect)
  return a.color !== color(id) || a.point !== point(id) || (id % 54 < 52 && a.joker)
    ? (a.color === 0 ? '红' : '黑') + (a.joker ? '王' : a.point)
    : ''
}

function nameplate(ctx, seat, i, me, active, large) {
  return `<div class="co-seat ${i === me ? 'co-mine' : ''} ${active ? 'co-current' : ''} ${large ? 'co-major' : ''}">
    ${ctx.portrait(seat.hero)}
    <div class="co-seatname"><b>${ctx.esc(seat.name)}${i === me ? ' · 你' : ''}</b>
    <small>${seat.side != null ? camp(seat.side) : i + 1 + ' 号席'}
      ${seat.job != null ? JOBS[seat.job] : seat.robot ? ' 议员' : ''}</small></div>
    <span class="co-points">${score(seat.score)}${seat.investment ? `<small>投 ${seat.investment}</small>` : ''}</span>
  </div>`
}

function seats(ctx, v) {
  const dual = v.cfg.n === 2
  const badges = v.seats.map((p, i) => nameplate(ctx, p, i, v.me, v.waiting.includes(i), dual))
  const columns = v.seats.length > 6 ? v.seats.length / 2 : v.seats.length
  const numerals = `<div class="co-medal"><small>议程</small><b>${v.round}<span> / ${v.cfg.rounds}</span></b></div>`
  return dual
    ? `<div class="co-duo">${badges[0]}${numerals}${badges[1]}</div>`
    : `<div class="co-group"><div class="co-sub"><strong>第 ${v.round} / ${v.cfg.rounds} 轮</strong>
      <span>全体空轮 ${v.empty} / 4</span>${button('modal', '席位全览', 'seats', 'small ghost')}</div>
      <div class="co-strip" style="--columns:${columns};--seats:${v.seats.length}">${badges.join('')}</div></div>`
}

function cardsBlock(ctx, v, ui, prompt) {
  const drawer = prompt?.pool
  const own = v.mine
  const hand = own?.hand || []
  if (!drawer && !hand.length) return ''
  const list = drawer === 'pile' || drawer === 'discard' ? prompt.values : hand
  const min = prompt?.min ?? 0,
    max = prompt?.max ?? 0
  const estimate =
    ui.cards.length && ['commit', 'encore'].includes(v.phase)
      ? judge(
          ui.cards.map((id) => resolveCard(id, v.cfg, v.round, v.effect)),
          v.cfg,
          v.effect,
          v.cfg.n === 2
            ? [0, 1].map((c) => Number(v.seats.some((p) => p.side === c && p.investment >= 2)))
            : [0, 0]
        )
      : null
  const clue = drawer === 'pile' ? '公开牌库' : drawer === 'discard' ? '弃牌堆' : '你的手牌'
  const counting = max ? `<small>已选 ${ui.cards.length} / ${max}</small>` : ''
  const fresh = own.hand.filter((id) => !own.seen.includes(id))
  const highlight = (id) =>
    v.phase === 'show' ? fresh.includes(id) : v.phase === 'drop' ? match(id, v.top) : false
  return `<div class="co-rack">
    <div class="co-racktop"><span>${clue}　${counting}</span>
      ${hand.length && drawer !== 'pile' && drawer !== 'discard' ? `<small>${camp(own.side)} ${own.job == null ? '' : JOBS[own.job]}</small>` : ''}
    </div>
    <div class="co-hand ${list.length > 5 ? 'co-many' : ''}">${list
      .map((id) =>
        card(id, {
          selected: ui.cards.includes(id),
          clickable: !!max,
          tiny: list.length > 5 || !max,
          marked: marks(v, id),
          focus: highlight(id),
        })
      )
      .join('')}</div>
    ${max && !ui.cards.length && min > 0 && !ui.tip ? `<span class="co-whisper">${min === max ? '点选 ' + min + ' 张' : '点选 ' + min + ' 至 ' + max + ' 张'}</span>` : ''}
    ${estimate ? `<span class="co-whisper">本手暂计　<strong class="co-team0">红 ${estimate.red}</strong>　<strong class="co-team1">黑 ${estimate.black}</strong>${estimate.joker ? ' · 含翻转' : ''}　对席未揭</span>` : ''}
  </div>`
}

function moves(ctx, v, ui) {
  const p = v.prompt
  if (!p) {
    if (v.me < 0)
      return `<div class="co-hold">${ctx.icon('eye')} 观战席只展示公开行动。请等待下一次揭示。</div>`
    return `<div class="co-hold">${ctx.icon('clock')} 等候 ${v.waiting
      .filter((i) => !v.seats[i].robot)
      .map((i) => ctx.esc(v.seats[i].name))
      .join('、')} 完成操作</div>`
  }
  const buttons = p.actions
    .map(({ key, label, note, min, max }, i) => {
      const n = ui.cards.length
      let ok = n >= (min ?? p.min ?? 0) && n <= (max ?? p.max ?? 0)
      if (ok && v.phase === 'show' && v.mine.hand.some((id) => !v.mine.seen.includes(id)))
        ok = ui.cards.some((id) => !v.mine.seen.includes(id))
      if (ok && v.phase === 'drop' && n) ok = match(ui.cards[0], v.top)
      if (p.actions.length > 5 || note)
        return `<button class="co-option" type="button" data-act="co-move" data-v="${key}" ${disabled(!ok || ui.busy)}>
      <span>${ctx.esc(label)}</span>${note ? `<small>${ctx.esc(note)}</small>` : ''}${ctx.icon('right', 15)}</button>`
      return button('move', ctx.esc(label), key, i === 0 ? 'primary' : 'ghost', !ok || ui.busy)
    })
    .join('')
  return `<div class="co-actions ${p.actions.length > 5 ? 'co-scrollopts' : ''}">${buttons}</div>`
}

function reveal(ctx, f, names) {
  if (!f?.hands?.length) return ''
  return `<div class="co-reveal">${f.hands
    .map(
      (h, index) =>
        `<div class="co-breakdown">
      <div class="co-sub"><b>${index ? '连辩' : '揭牌'} · ${h.win < 0 ? '平局' : SIDES[h.win] + '胜'}</b>
        <span><strong class="co-team0">红 ${h.red}</strong>　<strong class="co-team1">黑 ${h.black}</strong></span></div>
      <div class="co-openrows ${h.rows.length > 2 ? 'co-openmulti' : ''}">
        ${h.rows
          .map(
            (row, i) => `<div class="co-openrow">
          <small>${ctx.esc(names[i])}</small><div>${row.cards.map((id) => card(id, { tiny: true })).join('')}
          ${row.virtual ? `<span class="co-stamp">${ctx.esc(row.virtual)}</span>` : ''}
          ${row.cards.length || row.virtual ? '' : '<span class="co-stamp">不扣</span>'}</div>
          ${row.wager?.length ? `<small>押 ${row.wager.map(fullName).join(' ')}</small>` : ''}
        </div>`
          )
          .join('')}
      </div>
      <p class="co-mini">${ctx.esc(h.formula)}</p>
    </div>`
    )
    .join('')}</div>`
}

function decision(ctx, v, ui, room) {
  const p = v.prompt
  const opening = v.phase === 'review' || v.phase === 'done'
  const names = v.seats.map((s) => s.name)
  const pick = v.me >= 0
  const verification = v.proof
    ? (v.proof.success ? '质疑成功' : '质疑失败') + '<br>双方公开'
    : '已公开'
  const disclosed =
    !v.current && v.seats.some((x) => x.open.length)
      ? v.seats
          .filter((x) => x.open.length)
          .map((x) => ctx.esc(x.name) + '　' + x.open.map(fullName).join('　'))
          .join('<br>')
      : ''
  return `<section class="co-console">
    <div class="co-deckline"><span>${ctx.icon('cards', 16)} 余牌 ${v.remaining}${room?.until ? '<small title="操作倒计时，超时后由议员代办一次" id="co-clock"></small>' : ''}</span>
      <span>${ctx.esc(v.effect.text || shortRules(v.cfg))}</span></div>
    ${
      opening
        ? `<h2>${v.phase === 'done' ? (pick ? (v.winners.includes(v.me) ? (v.winners.length === v.cfg.n ? '共同胜出' : '你赢得了议会') : '议席落定') : '终局') : '第 ' + v.round + ' 轮记录'}</h2>
      ${v.reason ? `<p class="co-lead">${ctx.esc(v.reason)}</p>` : ''}
      ${v.phase === 'done' ? `<p class="co-mini">胜席　${v.winners.map((i) => ctx.esc(names[i])).join('、')}</p>` : ''}
      ${reveal(ctx, v.current, names)}
      ${reviewOptions(ctx, v)}
      <div class="co-lines">${entries(
        ctx,
        (v.current?.lines || v.lines).filter(
          (x) => x !== v.reason && !x.startsWith('揭示 ·') && !x.startsWith('连辩 ·')
        )
      )}</div>`
        : `<div class="co-sub"><h2>${ctx.esc(p?.title || v.title)}</h2>
        ${pick && p && !['review', 'next'].includes(v.phase) ? button('aid', '听建议', '', 'small ghost') : ''}</div>
        <p class="co-lead">${ctx.esc(p?.hint || (pick ? '你的操作已提交，可以查看席间记录。' : '切换到议程记录，可以查看已经公开的发言和裁定。'))}</p>
        ${v.current?.hands?.length ? reveal(ctx, v.current, names) : ''}
        ${v.lines.length ? `<div class="co-recent">${entries(ctx, v.lines.slice(-2))}</div>` : ''}
        ${disclosed ? `<div class="co-disclosed"><small>${verification}</small><span>${disclosed}</span></div>` : ''}
        ${v.mine?.spy?.length ? `<p class="co-tip">${ctx.esc(v.mine.spy.at(-1))}</p>` : ''}
        ${pick ? cardsBlock(ctx, v, ui, p) : ''}`
    }
    ${ui.tip && !opening ? `<div class="co-tip" role="status">${ctx.icon('spark', 16)} ${ctx.esc(ui.tip)}</div>` : ''}
    ${v.phase === 'done' ? finishButtons(ctx, v) : moves(ctx, v, ui)}
  </section>`
}

function reviewOptions(ctx, v) {
  const list = v.mine?.alternatives
  if (!list?.length) return ''
  const wins = list.filter((x) => x.outcome === 1).length
  return `<details class="co-fold co-whatif">
    <summary>换一手试算<span>${list.length} 种出法，${wins} 种占优</span></summary>
    <p class="co-mini">固定对席已公开的牌，复用当轮方针和手牌，只比较第一手胜负。试算不会修改已结算的议点。</p>
    <div class="co-outcomes">${list
      .map(
        (x) => `<div class="${x.actual ? 'co-actual' : ''}">
      <span>${x.cards.map(fullName).join(' ')}${x.actual ? ' · 原手' : ''}</span>
      <span>红 ${x.red}　黑 ${x.black}</span>
      <b>${x.outcome > 0 ? '胜' : x.outcome < 0 ? '负' : '平'}</b>
    </div>`
      )
      .join('')}</div>
  </details>`
}

function finishButtons(ctx, v) {
  if (ctx.route === 'online')
    return `<div class="co-row co-cta">
    ${button('disconnect', '离席', '', 'ghost')}
    ${button('save-online', v.me < 0 ? '收藏本局' : '存入复盘', '', 'primary')}</div>`
  return `<div class="co-row co-cta">${button('replay-last', '复盘本局', '', 'ghost')}
    ${button('end-local', ctx.route === 'endless' ? '长夜结算 ' + ctx.icon('arrow') : '返回议事厅', '', 'primary')}</div>`
}

export function table(ctx, v, ui, room) {
  const focus = v.voice?.seat ?? (v.me === 1 ? 0 : 1)
  const hero = v.seats[focus].hero
  const final = v.phase === 'done',
    good = v.winners?.includes(focus)
  const action = final ? (good ? 'victory' : 'defeat') : v.voice?.action || 'idle'
  const face =
    action === 'victory' || action === 'agree'
      ? 'smile'
      : action === 'defeat'
        ? 'sad'
        : action === 'object'
          ? 'angry'
          : action === 'doubt'
            ? 'surprise'
            : null
  ctx.stage({
    scene: 'hall',
    hero,
    action,
    face,
    x: ctx.narrow ? 0.2 : 0.18,
    y: ctx.narrow ? 0.394 : 0.575,
    scale: ctx.narrow ? 1.01 : 1.29,
    angle: 0.15,
    dim: 0.1,
  })
  const utterance = v.voice ? ctx.esc(v.voice.text) : '先看公开的牌，再听一听每个人的主张。'
  const notices =
    v.mine &&
    (v.mine.requests.length ||
      (v.mine.mail.length && JSON.stringify(v.mine.mail) !== ui.read) ||
      ui.unread.length)
  return `<div class="co-wrap co-board">
    <aside class="co-speaker"><div class="co-speech"><strong>${v.voice ? ctx.esc(v.seats[focus].name) : '议事提示'}</strong><p>${utterance}</p></div></aside>
    <div class="co-body">
      <nav class="co-tabs">
        ${room ? `<span class="co-roomlabel">房号 ${ctx.esc(room.id)}</span>` : ''}
        ${ctx.route === 'endless' ? `<span>第 ${ctx.s.council.run.step - (final ? 1 : 0)} 桌 ${hearts(ctx.s.council.run.hp)}</span>` : ''}
        ${v.me >= 0 ? button('modal', ctx.icon('flag', 16) + ' 委托' + (v.mine.done ? ' ✓' : ''), 'mission', 'small ghost') : ''}
        ${v.me >= 0 ? button('modal', ctx.icon('people', 16) + ' 磋商' + (notices ? ' ●' : ''), 'talk', 'small ghost') : ''}
        ${button('modal', ctx.icon('archive', 16) + ' 记录', 'log', 'small ghost')}
        ${button('modal', ctx.icon('book', 16) + ' 规则', 'guide', 'small ghost')}
        ${room ? button('modal', ctx.icon('more', 16) + ' 房间' + (room.pending?.length ? ' ●' : ''), 'room', 'small ghost') : button('modal', ctx.icon('more', 16) + ' 更多', 'pause', 'small ghost co-more')}
      </nav>
      ${ui.message ? `<div class="co-alert" role="status">${ctx.esc(ui.message)}</div>` : ''}
      ${room?.members?.some((m) => !m.connected && !m.departed) ? '<p class="co-tip">有人正在重新连接，离线超过 90 秒将由议员接管。</p>' : ''}
      ${room?.notice ? `<div class="co-tip" role="status">${ctx.esc(room.notice)}</div>` : ''}
      ${seats(ctx, v)}
      ${decision(ctx, v, ui, room)}
    </div></div>`
}

function lesson(ctx, ui) {
  const combos = [[9], [9, 40], [9, 2]]
  const at = ui.lesson
  const cards = combos[at]
  const enemy = ui.showKing ? [38, 53] : [38]
  const j = cards
    ? judge(
        [...cards, ...enemy].map((id) =>
          resolveCard(id, { n: 2, base: 'plain', extras: [] }, 1, {})
        ),
        { n: 2, variant: 0 }
      )
    : null
  const explain = !j
    ? ''
    : ui.showKing
      ? [
          '小王使黑均点降为 7。红方原本占优，但奇数张王把胜方翻给黑方。',
          '黑色均点降为 5。小王又将胜方翻给了黑方。',
          '两色均点都为 7。小王不会翻转平局。',
        ][at]
      : [
          '普通情况下，红桃 10 无法胜过黑桃 K。',
          '梅花 2 拉低了黑色均点，翻转前红方占优。',
          '同色的低牌会拉低你自己的均值。',
        ][at]
  return `<div class="co-lesson">
    <h3>小练习 · 为什么打对方颜色的牌？</h3>
    <p>你执红，先看对席出的 ${enemy.map(fullName).join('、')}。试选一手，让红方获胜。</p>
    <div class="co-samples">${combos.map((ids, i) => `<button type="button" data-act="co-lesson" data-v="${i}" aria-pressed="${i === at}" aria-label="试打 ${ids.map(fullName).join(' ')}">${ids.map((id) => card(id, { tiny: true })).join('')}</button>`).join('')}</div>
    ${
      j
        ? `<p class="co-tip"><b>${j.win < 0 ? '平局' : j.win === 0 ? '红方胜' : '黑方胜'}</b>　${j.formula}<br>${explain}</p>
      ${button('king', ui.showKing ? '移走小王再算一次' : '让对席再加一张小王', '', 'small ghost')}`
        : ''
    }
  </div>`
}

function brief(ctx, c, ui) {
  const team = c.n > 2
  const blocks = team
    ? [
        [
          '01　认清身份',
          '红、黑两方人数相等，执行官和参议员也各占一半。每人持两张牌，牌来自两副牌。阵营与职业独立抽取，开局只有自己知道。',
        ],
        [
          '02　密议与表决',
          '每人可提案一次，末轮不再受理。只有一份提案时直接生效，多份则等概率抽取一份，只有中选者消耗机会。执行官提案要反对票过半，参议员提案则要反对票不超过一半。通过的方针下轮实施。',
        ],
        [
          '03　倒戈与易职',
          '整场合计一次。倒戈换阵营，易职换职业。立即改变身份，保留议点，下轮获得一次提案机会。',
        ],
        [
          '04　同时暗扣',
          '各出一张或不出，按牌色分组。每色取最高和最低的平均并向上取整，缺色计零，王按对应颜色零点计，不翻转。胜方每人加一点，平局不加。全场累计四次全体不扣就结束。',
        ],
        [
          '05　共享胜利',
          '最高分并列时全桌胜。若只有一人最高，统计最终与其同阵营同职业的人数（含本人）。少于总席一半则同阵营胜，多于一半则第一名与异阵营同职业者胜，恰好一半则两组都胜。',
        ],
        ['本桌变奏', VARIANTS[c.variant][1]],
      ]
    : [
        [
          '01　谁执哪一色',
          '共 54 张，双方各摸四张。首席先执红，次席执黑，每轮交换。无论由谁打出，红桃和方块归红方，黑桃和梅花归黑方。',
        ],
        [
          '02　选一至两张',
          '高点的己色牌通常有利。也可打出对方颜色的小牌，压低对方均点。点牌选中，再点一次取消，准备好后按「暗扣」。',
        ],
        [
          '03　怎么算',
          '每色点数总和除以张数，向上取整。A 为 1，J、Q、K 为 11、12、13。只有一种颜色就由这一色胜出。大王红、小王黑，各计零点。总王数为奇数且分出胜负时，胜方反转。',
        ],
        [
          '算一手看看',
          '你执红，打出 ♥10 和 ♣2。对方打出 ♠K。红方 10，黑方向上取整得 8，红方获胜。若对方还打出小王，黑方均点降为 5，但一王会反转，黑方反胜。',
        ],
        [
          '04　计分与终局',
          '通常获胜者得一议点，平局双方各得一点。每轮补至四张。达到轮限或不能继续发牌时比较总议点，相同则共同胜出。',
        ],
        [BASE[c.base][0], BASE[c.base][1]],
        ...c.extras.map((key) => EXTRAS[key]),
      ]
  return `<p class="co-tip">${shortRules(c)} · ${c.rounds} 轮 · ${LEVELS[c.level]}</p>
    ${team ? '' : lesson(ctx, ui)}
    ${blocks.map(([h, t]) => `<h3>${h}</h3><p>${t}</p>`).join('')}
    <h3>席间磋商</h3><p>每轮可主动提出一次约定。收到的约定须由自己决定，只在当前轮有效。声明阵营、交换线索都只向双方展示。留下委托记录不改裁判分数。私聊可能是试探，只有裁判出示的事实可以核验。</p>
    <details class="co-fold"><summary>九项方针</summary>${POLICIES.map(([k, a, b]) => `<p><b>${k}</b>　${(team && b) || a}</p>`).join('')}</details>`
}

function talk(ctx, v, ui, r) {
  if (!v.mine) return ''
  const me = v.me
  const people = v.seats
    .map((p, i) => [
      i,
      i + 1 + ' 席 · ' + ctx.esc(p.name) + (ui.unread.includes(i) ? ' ● 新信' : ''),
    ])
    .filter(([i]) => i !== me)
  const to = people.some(([i]) => i === ui.target) ? ui.target : people[0][0]
  const mine = v.mine
  const open = accepting(v, me) && accepting(v, to)
  const human = !v.seats[to].robot
  const messages = r?.mail?.filter((m) => m.from === to || m.to === to) || []
  const latest = mine.mail.at(-1)
  const claims = mine.claims.filter((item) => item.seat === to)
  return `<div class="co-mail">
    <p>向特定议员送出密函。每轮一次，只有收发双方可以看到答复。${v.cfg.n > 2 ? '本轮的阵营声明可能因倒戈而失效。' : ''}</p>
    ${
      accepting(v, me)
        ? mine.requests
            .map(
              (
                q
              ) => `<div class="co-request"><span>${ctx.esc(v.seats[q.from].name)} · ${PROMISES[q.kind][0]}</span>
      ${button('accept', '应允', q.from, 'small') + button('decline', '婉拒', q.from, 'small ghost')}</div>`
            )
            .join('')
        : ''
    }
    <label class="co-field">收件人<select id="co-target">${options(people, to)}</select></label>
    ${
      open && mine.canOffer
        ? `<div class="co-extra co-pledges">${PROMISES.map(
            ([name, note], i) =>
              `<button type="button" data-act="co-offer" data-v="${i}"><strong>${name}</strong><small>${note}</small></button>`
          ).join('')}</div>`
        : `<p class="co-tip">${open ? '本轮已经送出一封约定。' : '当前阶段或对席已停止新的磋商。'}</p>`
    }
    ${latest ? `<p class="co-tip">${ctx.esc(latest)}</p>` : ''}
    ${r && human ? chatInput(ctx, ui, 'private') : ''}
    ${
      mine.citations?.length && !human
        ? `<details class="co-fold"><summary>请对方核验档案证据 · 每局一次</summary>
      <p class="co-mini">只能引用档案中已有的记录。对方会指出还缺少的依据，不会直接改判或添加证据。</p>
      ${mine.citations.map((x, i) => `<div class="co-request"><span>${ctx.esc(x.title)}<br><small>${ctx.esc(x.source)}</small></span>${button('present', '送核', i, 'small')}</div>`).join('')}</details>`
        : ''
    }
    ${mine.allies.length ? `<p>本轮盟友　${mine.allies.map((i) => ctx.esc(v.seats[i].name)).join('、')}</p>` : ''}
    ${claims.length ? `<p><b>口头答复 · 未核验</b><br>${claims.map((q) => ctx.esc(QUESTIONS[q.key]) + (q.claim ? ' 是。' : ' 否。')).join('<br>')}</p>` : ''}
    ${mine.spy.length ? `<h3>本席所见</h3>${entries(ctx, mine.spy)}` : ''}
    <h3>密函簿</h3><div class="co-lines">${entries(ctx, [...mine.mail].reverse()) || '<p>尚未收到来信。</p>'}</div>
    ${messages.length ? `<h3>私信</h3>${chatLog(ctx, messages)}` : ''}
  </div>`
}

function chatLog(ctx, messages) {
  return `<div class="co-lines">${messages
    .slice()
    .reverse()
    .map((m) => `<p><b>${ctx.esc(m.name)}</b>　${ctx.esc(m.text)}</p>`)
    .join('')}</div>`
}

function chatInput(ctx, ui, type) {
  return `<div class="co-chat"><input id="co-chat" autocomplete="off" maxlength="100" placeholder="${type === 'private' ? '仅发给所选真人' : '房间所有人可见'}" value="${ctx.esc(ui[type] || '')}">${button('send', ctx.icon('send', 18) + ' 发送', type, 'small')}</div>`
}

export function modal(ctx, ui, v, r, c) {
  const hero = v?.seats[v.me]?.hero ?? ctx.s.hero
  const names = v?.seats.map((p) => p.name) || []
  const dialogs = {
    guide: ['议事手册', () => brief(ctx, c, ui)],
    room: [
      '房间管理',
      () => `<p>房号　${ctx.esc(r.id)}　观战 ${r.guests} 人</p>
      ${requests(ctx, r)}${button('copy-code', '复制房号', '', 'small')}
      ${r.owner ? (r.watchers || []).map((x) => `<div class="co-request"><span>${ctx.esc(x.name)} 正在观战</span>${button('revoke', '移出', x.key, 'small')}</div>`).join('') : ''}
      <h3>公聊席</h3>${chatInput(ctx, ui, 'public')}${chatLog(ctx, r.messages)}
      <div class="co-row co-cta">${button('disconnect', '离开房间', '', 'ghost')}
      ${r.owner && v?.phase === 'done' ? button('rematch', '回到等候室', '', 'primary') : ''}</div>`,
    ],
    network: [
      '同网连接',
      () => `<p>由一位玩家启动局域网版，或在源码目录运行 <code>npm start -- --lan</code>。其余玩家在同一可信网络里打开主持人的游戏地址，选择「多人大厅」，输入房号。同机双人可用两个浏览器打开 <code>${location.protocol === 'file:' ? 'http://127.0.0.1:41773/' : ctx.esc(location.origin + '/')}</code>，各自起名。</p>
      ${ui.net?.status ? `<div class="co-tip">${ui.net.status.lan ? '当前局域网入口<br>' + ui.net.status.urls.map(ctx.esc).join('<br>') : '当前服务只接受本机连接。'}</div>` : ''}
      <h3>公开与保密</h3><p>房主审批观战。观战席看不到密函、手牌或个人目标。局域网连接不适合传送敏感信息。每项操作限 120 秒，超时后由议员代办一次，席位仍归你。临时断线可在原标签页于 90 秒内续接。主动离开后由电脑接管。</p>
      <p>房号只在当前游戏服务有效。勿把本地地址公开到互联网。服务结束，房间随即关闭。</p>`,
    ],
    talk: ['席间磋商', () => talk(ctx, v, ui, r)],
    pause: [
      '暂离议会',
      () => `<p>你的选择会随当前存档保留，可从同一模式继续。</p>
      <div class="co-row co-cta">${button('suspend', '回到大厅', '', 'primary')}${button('abandon', '放弃本桌', '', 'ghost')}</div>`,
    ],
    mission: [
      '个人委托',
      () => `<h3>${MISSIONS[hero][0]}</h3>
      <p>${MISSIONS[hero][1]}</p><p class="co-tip">${v.mine.done ? '本桌已完成' : '本桌尚未完成'}　·　个人委托单独记录，不改变输赢。</p>
      <p>本轮　${camp(v.mine.side)} ${JOBS[v.mine.job] || ''}</p>
      ${v.mine.job != null ? `<p>${v.mine.changed ? '已经变更身份' : '尚可倒戈或易职一次'} · ${v.mine.power ? '提案权可用' : '暂无提案权'}</p>` : ''}
      ${v.mine.spy.length ? `<h3>本席线索</h3>${entries(ctx, v.mine.spy)}` : ''}
      ${v.mine.allies.length ? `<h3>本轮盟友</h3><p>${v.mine.allies.map((i) => ctx.esc(names[i])).join('、')}</p>` : ''}`,
    ],
    seats: [
      '全部席位',
      () =>
        `<div class="co-seatslist">${v.seats.map((p, i) => nameplate(ctx, p, i, v.me, v.waiting.includes(i), false)).join('')}</div>`,
    ],
    log: [
      '公开记录',
      () => `<p class="co-tip">公开记录不含未揭示的暗牌与密函。</p>
      <h3>本轮</h3>${entries(ctx, v.lines) || '<p>尚未有公开记录。</p>'}
      ${v.history
        .slice()
        .reverse()
        .map(
          (f) =>
            `<details class="co-fold"><summary>第 ${f.round} 轮</summary>${reveal(ctx, f, names)}${entries(ctx, f.lines)}</details>`
        )
        .join('')}`,
    ],
  }
  const item = dialogs[ui.modal]
  if (!item) return ''
  return `<div class="co-shade"><section role="dialog" aria-modal="true" aria-label="${item[0]}" class="co-dialog">
    <header><h2>${item[0]}</h2>${button('modal', ctx.icon('close') + ' 关闭', '', 'small ghost')}</header>
    <div class="co-textbook">${item[1]()}</div></section></div>`
}

export function archive(ctx, s, ui) {
  const item = s.archives[ui.replayIndex]
  const f = item?.frames[ui.frame]
  const actor = item ? item.heroes[(ui.frame + 1) % item.heroes.length] : 7
  ctx.stage({
    scene: 'archive',
    hero: actor,
    x: ctx.narrow ? 0.75 : 0.24,
    y: ctx.narrow ? 0.418 : 0.57,
    scale: ctx.narrow ? 1.04 : 1.2,
    angle: 0.15,
    dim: 0.14,
  })
  if (!item || !f) {
    return `<div class="co-wrap co-setup"><div class="co-stagecopy">${tagHero(ctx, actor, '“我只收录已经揭开的那一页。”')}</div>
      <section class="co-sheet">
      <div class="co-kicker">${ctx.icon('book')} 公开纪要</div><h1>议会回声</h1>
      <p class="co-lead">逐轮翻查亮牌、判分和提案结果。只收录公开事实，最近 ${s.archives.length} 桌。</p>
      <div class="co-row">${button('watch-bots', '观摩六席议会', '', 'primary')}${button('watch-online', '凭码观战', '', 'ghost')}</div>
      ${
        s.archives.length
          ? `<div class="co-presets co-records">${s.archives
              .map(
                (a, i) =>
                  `<button type="button" data-act="co-archive" data-v="${i}">
        <i>${String(i + 1).padStart(2, '0')}</i>
        <span><strong>${ctx.esc(a.label)} · ${a.frames.length} 轮</strong>
        <small>${ctx.esc(a.names.join('、'))}</small></span>${ctx.icon('right')}</button>`
              )
              .join('')}</div>`
          : '<p class="co-tip">还没有完局。可观摩一场由六位议员自行辩论的会谈，或从经典对议开始。</p>'
      }
      </section></div>`
  }
  return `<div class="co-wrap co-setup"><div class="co-stagecopy">${tagHero(ctx, actor, '复盘只读 · 翻阅不会改变档案')}</div>
    <section class="co-sheet co-film"><div class="co-kicker">${ctx.icon('eye')} ${ctx.esc(item.label)}</div>
      <div class="co-sub"><h1>第 ${ui.frame + 1} 轮</h1>${button('exit-film', '全部记录', '', 'small ghost')}</div>
      <div class="co-scoreline">${f.scores.map((n, i) => `<span>${ctx.esc(item.names[i])}　<b>${score(n)}</b></span>`).join('')}</div>
      ${reveal(ctx, f, item.names)}
      <div class="co-lines">${entries(ctx, f.lines)}</div>
      ${ui.frame === item.frames.length - 1 ? `<p class="co-tip">${ctx.esc(item.reason)}　胜席 · ${item.winners.map((i) => ctx.esc(item.names[i])).join('、')}</p>` : ''}
      <div class="co-filmbar"><input type="range" aria-label="切换轮次" id="co-seek" min="0" max="${item.frames.length - 1}" value="${ui.frame}">
      <div class="co-row">${button('previous', ctx.icon('left') + ' 上轮', '', 'small ghost', ui.frame === 0)}
      ${button('auto', ui.playing ? '暂停' : ui.frame === item.frames.length - 1 ? '重播' : '播放', '', 'small primary')}
      ${button('next', '下轮 ' + ctx.icon('right'), '', 'small ghost', ui.frame === item.frames.length - 1)}</div>
      </div>
    </section></div>`
}
