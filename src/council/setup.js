import {
  BASE,
  COUNTS,
  EXTRAS,
  LEVELS,
  MISSIONS,
  NAMES,
  POLICIES,
  PRESETS,
  RUN_BOONS,
  TITLES,
  VARIANTS,
  challenge,
  preset,
  shortRules,
} from './library.js'
import { suitName, rank, fullName, color } from './cards.js'

export function button(action, label, value = '', cls = '', disabled = false) {
  return `<button type="button" data-act="co-${action}" data-v="${value}" class="btn ${cls}"${disabled ? ' disabled' : ''}>${label}</button>`
}

export const options = (pairs, value) =>
  pairs
    .map(
      ([k, title]) =>
        `<option value="${k}" ${String(k) === String(value) ? 'selected' : ''}>${title}</option>`
    )
    .join('')
const field = (name, title, pairs, value) =>
  `<label class="co-field"><span>${title}</span><select name="${name}">${options(pairs, value)}</select></label>`
const rowOptions = (list) => list.map((item, i) => [i, Array.isArray(item) ? item[0] : item])
const disabledAttr = (bool) => (bool ? 'disabled' : '')
const selectedAttr = (bool) => (bool ? 'true' : 'false')

// 牌心以圣阁天球仪为母题。刻度、王冠和菱星都用矢量线条绘制，缩放时保持清晰。
function inlay(id) {
  const number = id % 54 >= 52 ? 0 : ((id % 54) % 13) + 1
  const crown = number === 0 || number > 10
  const ticks = Array.from(
    { length: 12 },
    (_, i) =>
      '<path d="M50 45v' + (i % 3 ? '3' : '5') + '" transform="rotate(' + i * 30 + ' 50 72)"/>'
  ).join('')
  return `<svg class="co-inlay" viewBox="0 0 100 144" fill="none" stroke="currentColor" stroke-width=".85" aria-hidden="true">
    <path d="M31 9h12l7 5 7-5h24l10 11v12M9 111v12l10 12h24l7-5 7 5h12M7 54l5 18-5 18m86-36-5 18 5 18"/>
    <path d="M50 32 83 72l-33 40-33-40z" fill="#ecd9ae" fill-opacity=".23"/>
    <circle cx="50" cy="72" r="30"/><circle cx="50" cy="72" r="23" opacity=".56"/>
    ${ticks}
    <path d="M18 72 14 69l-4 3 4 3zM82 72l4-3 4 3-4 3zM50 106l4 7-4 7-4-7z" fill="currentColor"/>
    ${
      crown
        ? '<path d="M39 26l6 4 5-9 5 9 6-4-3 10H42zm4 13h14" stroke-width="1.6" fill="#e8cf9e"/>'
        : '<path d="m50 22 4 8-4 8-4-8zm-8 9h-5m21 0h5" fill="currentColor"/>'
    }
  </svg>`
}

export function card(
  id,
  { selected = false, clickable = false, tiny = false, marked = '', focus = false } = {}
) {
  const k = id % 54
  const corner = k >= 52 ? (k === 52 ? '大' : '小') : rank(id)
  const suit = suitName(id)
  const middle = k >= 52 ? '王' : suit
  const tag = clickable ? 'button' : 'span'
  return `<${tag} class="co-card ${color(id) ? 'co-black' : 'co-red'} ${tiny ? 'co-tiny' : ''} ${focus ? 'co-focus' : ''}"
    ${clickable ? `type="button" data-act="co-card" data-v="${id}" aria-pressed="${selectedAttr(selected)}"` : ''}
    aria-label="${fullName(id)}" title="${fullName(id)}">
    ${tiny ? '' : inlay(id)}<span class="co-rank">${corner}<small>${suit}</small></span><span class="co-sigil">${middle}</span>
    <span class="co-rank co-foot">${corner}<small>${suit}</small></span>
    ${marked ? `<span class="co-note">${marked}</span>` : ''}
  </${tag}>`
}

export function tagHero(ctx, hero, verb = '') {
  return `<div class="co-callout"><span class="co-gem"></span><div>
    <span class="eyebrow">${ctx.esc(ctx.cast[hero].title)}</span>
    <h2>${NAMES[hero]}</h2>${verb ? `<p>${verb}</p>` : ''}</div></div>`
}

function rivalPicker(ctx, hero, rival) {
  return `<div class="co-sub"><span>选择对席</span><strong>${NAMES[rival]}</strong></div>
    <div class="co-rivals">${NAMES.map((name, id) =>
      id === hero
        ? ''
        : `<button type="button" data-act="co-rival" data-v="${id}" aria-pressed="${selectedAttr(id === rival)}">${ctx.portrait(id)}<span>${name}</span></button>`
    ).join('')}</div>`
}

function configForm(c, online = false) {
  const joint = c.n > 2
  return `<form id="co-rules" class="co-config">
    <div class="co-fields">
    ${field(
      'n',
      '席位',
      COUNTS.map((n) => [n, n === 2 ? '双席对议' : n + ' 席合韵']),
      c.n
    )}
    ${field(
      'rounds',
      '议程',
      Array.from({ length: 16 }, (_, i) => [i + 1, i + 1 + ' 轮']),
      c.rounds
    )}
    ${field('level', '对手', rowOptions(LEVELS), c.level)}
    </div>
    ${
      joint
        ? `<div class="co-fields co-fill">
      ${field('variant', '合议变奏', rowOptions(VARIANTS), c.variant)}
      ${field(
        'reveal',
        '分数公开',
        Array.from({ length: 17 }, (_, i) => [i, i ? '每 ' + i + ' 轮' : '只在终局']),
        c.reveal
      )}
      </div><div class="co-tip">${VARIANTS[c.variant][1]}各席暗持两张牌。隐藏身份，争取同阵营或同职业的伙伴。</div>`
        : `<div class="co-fields co-fill">
      ${field(
        'base',
        '基础规则',
        Object.entries(BASE).map(([k, a]) => [k, a[0]]),
        c.base
      )}
      ${field('policy', '开轮方针', [[-1, '不启用'], [-2, '每轮随机'], ...rowOptions(POLICIES)], c.policy)}
    </div>
    <p class="co-tip">${BASE[c.base][1]} ${POLICIES[c.policy]?.[1] ?? ''}</p>
    <details class="co-fold" ${c.extras.length && !online ? 'open' : ''}><summary>组合扩展<span>已选 ${c.extras.length} / 11</span></summary>
    <div class="co-extra">${Object.entries(EXTRAS)
      .map(
        ([id, [name, text]]) =>
          `<label title="${text}"><input type="checkbox" name="extras" value="${id}" ${c.extras.includes(id) ? 'checked' : ''}><span>${name}</span></label>`
      )
      .join('')}</div>
    ${c.extras.map((key) => `<p class="co-mini"><b>${EXTRAS[key][0]}</b>　${EXTRAS[key][1]}</p>`).join('')}
    ${
      c.extras.includes('return')
        ? field(
            'target',
            '回归目标',
            Array.from({ length: 50 }, (_, i) => [i + 1, i + 1 + ' 议点']),
            c.target
          )
        : ''
    }
    ${
      c.extras.includes('invert')
        ? `<div class="co-fields co-fill">${field(
            'roundParity',
            '反述轮次',
            [
              [1, '奇数轮'],
              [0, '偶数轮'],
            ],
            c.roundParity
          )}${field(
            'cardParity',
            '反述牌面',
            [
              [1, '奇数点'],
              [0, '偶数点'],
            ],
            c.cardParity
          )}</div>`
        : ''
    }
    </details>`
    }
    ${online ? '<p class="co-mini">两位真人就可开局，空位由议员补齐。开始后不再增加玩家。</p>' : ''}
  </form>`
}

function difficulty(level) {
  return `<div class="co-sub"><span>对席策略</span><div class="co-seg">${LEVELS.map(
    (v, i) =>
      `<button type="button" aria-pressed="${selectedAttr(level === i)}" data-act="co-level" data-v="${i}">${v}</button>`
  ).join('')}</div></div>`
}

function classic(ctx, s, ui) {
  const hero = ctx.s.hero
  const c = preset(ui.type)
  const labels = ['三轮', '五轮', '六人']
  return `<div class="co-stagecopy">${tagHero(ctx, ui.rival, ctx.esc(ctx.cast[ui.rival].goal || ''))}</div>
    <section class="co-sheet">
      <div class="co-kicker">${ctx.icon('cards')} 第 ${s.total + 1} 次议事</div>
      <h1>落座，听见彼此</h1>
      <p class="co-lead">你将以<strong>${NAMES[hero]}</strong>的身份出席。${c.n === 2 ? '你先执红。对手打出的红牌，也会计入你的均点。' : '你只知道自己的阵营。与谁结盟，由你决定。'}</p>
      <div class="co-presets">${Object.entries(PRESETS)
        .map(
          ([key, [name, text]], i) =>
            `<button type="button" data-act="co-kind" data-v="${key}" aria-pressed="${selectedAttr(ui.type === key)}">
          <i>0${i + 1}</i><span><strong>${name}</strong><small>${text}</small></span><em>${labels[i]}</em></button>`
        )
        .join('')}</div>
      ${rivalPicker(ctx, hero, ui.rival)}
      ${difficulty(ui.level)}
      <div class="co-row co-cta">${button('modal', ctx.icon('book') + ' 牌规', 'guide', 'ghost')}
      ${button('start', '开始议事 ' + ctx.icon('arrow'), '', 'primary')}</div>
    </section>`
}

function custom(ctx, ui) {
  return `<div class="co-stagecopy">${tagHero(ctx, ui.rival, '自选对席 · ' + LEVELS[ui.config.level])}</div>
    <section class="co-sheet">
      <div class="co-kicker">${ctx.icon('scale')} 制定议事规则</div><h1>拟一份新章程</h1>
      <div class="co-row">${Object.entries(PRESETS)
        .map(([k, [label]]) => button('preset', label, k, 'small ghost'))
        .join('')}</div>
      ${configForm(ui.config)}
      ${rivalPicker(ctx, ctx.s.hero, ui.rival)}
      <div class="co-row co-cta">${button('modal', '详查牌规', 'guide', 'ghost')}${button('start', '依此开局 ' + ctx.icon('arrow'), '', 'primary')}</div>
    </section>`
}

export const hearts = (n) =>
  `<span class="co-hearts" aria-label="士气 ${n} 点">${'◆'.repeat(n)}<em>${'◇'.repeat(3 - n)}</em></span>`

function endless(ctx, s, ui) {
  const r = s.run
  const c = challenge(r.step)
  const choosing = r.choose && r.hp > 0
  return `<div class="co-stagecopy">${tagHero(ctx, ui.rival, '此席目标 · ' + MISSIONS[ui.rival][0])}</div>
    <section class="co-sheet">
    <div class="co-kicker">${ctx.icon('star')} 最高连席 ${s.best} 桌</div>
    <h1>${!r.hp ? '长夜已尽' : choosing ? '休整片刻' : '第 ' + r.step + ' 桌'}</h1>
    <div class="co-sub">士气 ${hearts(r.hp)}<strong>已积 ${r.points} 分</strong></div>
    <p class="co-lead">${!r.hp ? '三点士气已经用尽。可在复盘中翻阅历次会谈。' : '胜得五分，平得两分，完成委托另得一分。输一桌扣一点士气，士气归零时结束。每桌后选择一项补给。'}</p>
    ${
      choosing
        ? `<div class="co-presets">${RUN_BOONS.map(
            ([name, text], i) =>
              `<button type="button" data-act="co-boon" data-v="${i}" ${disabledAttr(i === 1 && (r.hp === 3 || r.points < 3))}><i>0${i + 1}</i><span><strong>${name}</strong><small>${text}</small></span></button>`
          ).join('')}</div>`
        : r.hp
          ? `<div class="co-paper"><div class="co-kicker">预告 · ${c.rounds} 轮 · ${LEVELS[c.level]}</div>
        <h3>${shortRules(c)}</h3><p>${BASE[c.base][1]}</p>
        ${c.extras.map((k) => `<p>${EXTRAS[k][1]}</p>`).join('')}${c.policy >= 0 ? `<p>${POLICIES[c.policy][1]}</p>` : ''}
        ${r.boon >= 0 ? `<p>${RUN_BOONS[r.boon][0]}　${RUN_BOONS[r.boon][1]}</p>` : ''}
      </div>`
          : ''
    }
    <div class="co-row co-cta">${button('modal', '查看牌规', 'guide', 'ghost')}
    ${!r.hp ? button('reset-run', '再入长夜', '', 'primary') : choosing ? '' : button('start', '入席 ' + ctx.icon('arrow'), '', 'primary')}</div>
    </section>`
}

export function setup(ctx, s, ui) {
  ctx.stage({
    scene: 'hall',
    hero: ui.rival,
    x: ctx.narrow ? 0.75 : 0.28,
    y: ctx.narrow ? 0.418 : 0.57,
    scale: ctx.narrow ? 1.04 : 1.36,
    angle: 0.16,
    action: 'idle',
    dim: 0.08,
  })
  return `<div class="co-wrap co-setup">${
    ctx.route === 'custom'
      ? custom(ctx, ui)
      : ctx.route === 'endless'
        ? endless(ctx, s, ui)
        : classic(ctx, s, ui)
  }</div>`
}

export function onlineSetup(ctx, ui, net) {
  ctx.stage({
    scene: 'hall',
    hero: ctx.s.hero,
    x: ctx.narrow ? 0.75 : 0.28,
    y: ctx.narrow ? 0.418 : 0.57,
    scale: ctx.narrow ? 1.04 : 1.26,
    angle: 0.16,
    dim: 0.1,
  })
  return `<div class="co-wrap co-setup">
    <div class="co-stagecopy">${tagHero(ctx, ctx.s.hero, '本机议员 · ' + ctx.esc(ctx.cast[ctx.s.hero].prop || ''))}</div>
    <section class="co-sheet">
      <div class="co-kicker">${ctx.icon('people')} 多人议会</div><h1>邀友同席</h1>
      <p class="co-lead">在同一台电脑的不同浏览器，或同一局域网的设备上议事。每间房独立发牌，只显示本席手牌。</p>
      ${net.message ? `<p class="co-alert" role="status">${ctx.esc(net.message)}</p>` : ''}
      ${net.saved ? `<div class="co-row">${button('resume-net', '返回 ' + ctx.esc(net.saved) + ' 号房', '', 'primary')}${button('forget-net', '取消续接', '', 'ghost')}</div>` : ''}
      <label class="co-field">本席称呼<input id="co-nick" maxlength="12" autocomplete="off" placeholder="输入昵称" value="${ctx.esc(ui.name)}"></label>
      <div class="co-seg co-long">${['新建议会', '凭码入席', '申请观战']
        .map(
          (t, i) =>
            `<button type="button" data-act="co-nettab" data-v="${i}" aria-pressed="${selectedAttr(ui.netTab === i)}">${t}</button>`
        )
        .join('')}</div>
      ${!ui.netTab ? configForm(ui.config, true) : `<label class="co-field">房间号<input id="co-code" inputmode="text" maxlength="6" placeholder="六位房间号" value="${ctx.esc(ui.code)}" autocapitalize="characters" autocomplete="off"></label>`}
      <div class="co-row co-cta">${button('modal', '同网说明', 'network', 'ghost')}${button('connect', net.busy ? '正在连接…' : ['创建房间', '申请席位', '申请观战'][ui.netTab], '', 'primary', net.busy || !net.supported)}</div>
    </section></div>`
}

export function roomLobby(ctx, net) {
  const r = net.room
  ctx.stage({
    scene: 'hall',
    hero: ctx.s.hero,
    x: ctx.narrow ? 0.75 : 0.28,
    y: ctx.narrow ? 0.418 : 0.57,
    scale: ctx.narrow ? 1.04 : 1.25,
    angle: 0.16,
    dim: 0.1,
  })
  return `<div class="co-wrap co-setup"><div class="co-stagecopy">${tagHero(ctx, ctx.s.hero)}</div>
    <section class="co-sheet"><div class="co-kicker">${ctx.icon('people')} ${r.role === 'pending' ? '等待观战许可' : '同席邀请'}</div>
    <h1 class="co-code">${ctx.esc(r.id)}</h1>
    ${net.message ? `<p class="co-alert" role="status">${ctx.esc(net.message)}</p>` : ''}
    ${
      r.role === 'pending'
        ? '<p>房主同意后，才能看到公开牌局。</p>'
        : `<p class="co-lead">${shortRules(r.cfg)} · ${r.cfg.rounds} 轮</p>
      <div class="co-row">${button('copy-code', '复制房号', '', 'small')}${button('modal', '连接帮助', 'network', 'small ghost')}</div>
      ${r.owner && !net.status?.lan ? '<p class="co-tip">当前仅本机可加入。请在另一浏览器打开同一地址，或使用局域网版邀请其他设备。</p>' : ''}
      <div class="co-sub"><strong>已入席 ${r.members.length} / ${r.cfg.n}</strong><span>观战 ${r.guests}</span></div>
      ${r.members.map((p, i) => `<div class="co-member">${ctx.portrait(p.hero)}<div><b>${ctx.esc(p.name)}</b><small>${NAMES[p.hero]} · ${i === r.host ? '房主' : '议员'}</small></div><em>${p.connected ? '在席' : '重连中'}</em></div>`).join('')}
      ${requests(ctx, r)}
      ${r.owner ? (r.watchers || []).map((w) => `<div class="co-request"><span>${ctx.esc(w.name)} 正在观战</span>${button('revoke', '移出', w.key, 'small ghost')}</div>`).join('') : ''}
      <p class="co-mini">两位真人均在线后，房主可以开始。空位由议员补齐。每项操作限 120 秒，超时后由议员代办一次，席位仍归你。</p>`
    }
      <div class="co-row co-cta">${button('disconnect', '退出房间', '', 'ghost')}
      ${r.owner ? button('begin-net', '开始议事', '', 'primary', r.members.length < 2 || r.members.some((p) => !p.connected) || net.busy) : ''}</div>
    </section></div>`
}

export function requests(ctx, r) {
  return (r.pending || [])
    .map(
      (p) =>
        `<div class="co-request"><span>${ctx.esc(p.name)} 请求观战</span>${button('approve', '同意', p.key, 'small')}${button('deny', '拒绝', p.key, 'small ghost')}</div>`
    )
    .join('')
}
