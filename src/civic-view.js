import { cast, esc, pad, portrait, stats, signs } from './cast.js'
import { icon } from './icons.js'
import { cases } from './inquiries.js'
import { weeks, service, forecast, orders, cash, surplus, stormCost, limit } from './civic.js'
const btn = (op, v, label, cls = 'btn', disabled = false) =>
  `<button data-act="${op}" data-v="${v}" class="${cls}" ${['give', 'take'].includes(op) ? 'aria-label="' + (op === 'take' ? '收回' : '拨给') + service[v] + '一枚魔晶"' : ''} ${disabled ? 'disabled' : ''}>${label}</button>`
const title = (i, label) =>
  `<div class="civic-head"><span class="eyebrow">${icon('spark', 14)}　${i}</span><h2>${label}</h2></div>`
const guide = (p, t) =>
  `<div class="liaison">${portrait(p)}<div><b>${cast[p].name}</b><p>${t}</p></div></div>`
export function inquiry(c) {
  const a = c.s.activities,
    q = a.q,
    info = cases[q.id],
    src = info.sources[q.focus]
  c.stage({ scene: info.scene, dim: 0.43 })
  const select = cases
    .map((v, i) =>
      btn(
        'case',
        i,
        pad(i + 1) + '　' + v.name + (a.cases.includes(i) ? ' ' + icon('check', 15) : ''),
        i === q.id ? 'selected' : ''
      )
    )
    .join('')
  const board = info.labels
    .map(
      (name, i) => `<div class="case-shelf"><h4>${name}</h4>
 ${info.sources
   .map(([k, heading, who], n) =>
     k !== i
       ? ''
       : btn(
           'open',
           n,
           `<span>${icon(q.cites.includes(n) ? 'check' : q.open.includes(n) ? 'eye' : 'book', 16)}</span><b>${heading}</b><small>${who}</small>`,
           'paper-slip ' + (q.focus === n ? 'reading ' : '') + (q.cites.includes(n) ? 'picked' : '')
         )
   )
   .join('')}</div>`
    )
    .join('')
  const verdict = `<div class="civic-done">${icon('check', 32)}<h2>互证成立</h2><p>${info.result}</p><p>${info.caveat}</p>
 <small>已查阅 ${q.open.length} 份 · 复核 ${q.attempts} 次 · 《${info.name}》已入卷</small><div class="actions">
 <button class="btn" data-go="files">到档案馆查看</button>${
   a.cases.length < 4
     ? btn(
         'case',
         cases.findIndex((_, i) => !a.cases.includes(i)),
         '下一份案卷 ' + icon('arrow'),
         'btn primary'
       )
     : '<button class="btn primary" data-go="hub">返回大厅</button>'
 }
 </div></div>`
  const details = src
    ? `<div class="exhibit"><small>${src[2]}</small><h3>${src[1]}</h3><p>${src[3]}</p>${btn('cite', q.focus, q.cites.includes(q.focus) ? '撤回引文' : '列为依据', 'btn small')}</div>`
    : guide(
        info.hero,
        '打开左侧或上方的记录。找出两份能互相印证的原件，分别点「列为依据」，再选出一项判断。'
      )
  return `<section class="civic"><div class="civic-wrap panel"><nav class="case-index">${select}</nav><div class="civic-pair">
 <div>${title(info.subject + '　 /　独立调查', info.name)}<p class="testimony">${info.voice}</p>${q.solved ? guide(info.hero, info.hint) : board}</div>
 <div class="case-desk">${
   q.solved
     ? verdict
     : `${details}
 <div class="cite-line">依据　${q.cites.length} / 2　${q.cites.map((n) => btn('cite', n, info.sources[n][1] + ' ×', 'cite')).join('')}</div>
 <h3>${info.prompt}</h3><div class="claims">${info.guesses.map((g, i) => btn('claim', i, `<i>${String.fromCharCode(65 + i)}</i>${g}`, i === q.guess ? 'chosen' : '')).join('')}</div>
 ${q.message ? `<p class="refuse" role="status">${esc(q.message)}</p>` : ''}${q.hint ? guide(info.hero, info.hint) : ''}
 <div class="actions">${btn('hint', 0, '请教' + cast[info.hero].name, 'btn ghost', q.hint)}${btn('submit', 0, '提交复核 ' + icon('feather'), 'btn primary', q.cites.length !== 2 || q.guess < 0)}</div>`
 }
 </div></div></div></section>`
}
function cityDial(r) {
  const rings = Array.from({ length: 4 }, (_, i) => {
    const hue = r.phase > i ? '#8ecab7' : i === r.phase ? '#ffc67b' : '#8ca5c1',
      rx = 94 - i * 14
    return `<g stroke="${hue}" fill="none" stroke-width="1.5" opacity="${r.phase > i ? 0.46 : 1}"><ellipse cx="150" cy="${61 + i * 21}" rx="${rx}" ry="22"/><ellipse cx="150" cy="${64 + i * 21}" rx="${rx}" ry="22" stroke-width=".7" stroke-dasharray="2 4"/>
  <path d="M${150 + rx} ${62 + i * 21}h${110 - rx}"/><text x="266" y="${66 + i * 21}" font-size="12" fill="${hue}" stroke="none">${r.phase > i ? '✓' : pad(i + 1)}</text></g>`
  }).join('')
  return `<svg class="storm-dial" viewBox="0 0 300 165">
 <g fill="none" stroke="#d6bd8b50"><circle cx="150" cy="81" r="78"/><circle cx="150" cy="81" r="73" stroke-dasharray="1 3"/><path d="M150 0v165M0 81h300M10 46h45l20 20M10 123h48l20-20"/></g>
 <path d="M85 54h25V32h8v14h13V21h9v15l10-33 9 32 7-16 8 15v11h10V21l9 20v13h18l-61 90z" fill="#d9bd8240" stroke="#f7d99a"/>
 ${rings}<path d="M150 35l15 44-15 47-15-47z" fill="#9fece460" stroke="#9fece4"/>
 <circle cx="150" cy="79" r="6" fill="#ffefac"/></svg>`
}
function nextAction(a) {
  if (a.engine) return '先停下神谕引擎。保留医院和应急线，别让商业回路占用余电。'
  if (a.cell <= stormCost(a) + 2 && !a.supply) return '余电很低。请余千询切换线路，补回七格。'
  if (a.train) return '确认南侧两列车厢的每一节都清空，留下双岗记录。'
  if (!a.public) return '把降载依据投向全城，等四区回执。'
  if (!a.phase) return '确认链已经闭合，灰数可以发出第一道指令。'
  if (!a.bridge) return '去档案馆找旧桥修订。别让重物上桥。'
  if (a.west) return '西侧乘客两人一组。让人流稳定，保留完整广播。'
  if (a.phase === 1 && !a.checked)
    return a.step - a.stamp < 4 ? '等足两分钟，可以保持监视。' : '灯墟可以复核压力和振幅了。'
  return '逐环下达指令，每次确认一个环的回执。'
}
export function storm(c) {
  const a = c.s.activities,
    r = a.storm,
    win = r.ended === 'landed'
  c.stage({ scene: win ? 'roof' : 'rail', dim: 0.42 })
  const cool = Math.max(0, r.stamp + 4 - r.step) * 30
  const status = `<div class="storm-meter">
 ${[
   ['剩余步数', limit(r) - r.step],
   ['储能', Math.max(0, r.cell) + ' 格'],
   ['南侧待清', r.train + ' 列'],
   ['西侧待撤', r.west + ' 人'],
 ]
   .map(([k, v]) => `<div><small>${k}</small><b>${v}</b></div>`)
   .join('')}
 </div>`
  const start = `<div class="actions">${btn('drill', 'normal', '标准 · 17 步', 'btn small ' + (!r.hard ? 'primary' : ''))}${btn('drill', 'hard', '强风 · 14 步', 'btn small ' + (r.hard ? 'primary' : ''))}</div>`
  const buttons = orders(r).filter(
    (order) =>
      ![
        '引擎已停',
        '已全部清空',
        '旧桥已开放',
        '已切换线路',
        '已接通沿线',
        '已分饭',
        '已全部撤离',
        '日志已公示',
        '已通过复核',
      ].includes(order.why)
  )
  const right = r.ended
    ? `<div class="civic-done">${icon(win ? 'spark' : 'refresh', 38)}<h2>${win ? '圣阁抵达低空平台' : r.ended === 'late' ? '调度超时' : '备用电耗尽'}</h2>
 <p>${win ? '最后一组乘客抵达，四环依次停转。' + (r.warm ? '厨房把剩饭盛进了夜班工人的碗。' : '候车区还在等一顿热饭。') : r.ended === 'late' ? '先停引擎，清空南侧，再利用第二环等待的两分钟安排过桥。' : '每次指令都要耗电。优先停引擎，留意第六与第十一步的额外损耗，必要时切换商业线。'}</p>
 <small>演习用时 ${r.step * 30} 秒　·　${a.best ? '最佳 ' + a.best * 30 + ' 秒' : '可保留主线进度重试'}</small>${start}</div>`
    : `<div class="storm-warning">${icon('bolt')} 本步耗电 ${stormCost(r)} 格　<span>${r.phase === 1 ? '第二环维稳剩余 ' + cool + ' 秒' : '每步经过半分钟'}</span></div>
 <div class="order-list">${buttons.map((o) => btn('order', o.id, `${portrait(o.who)}<div>${o.name}<small>${o.why || o.desc}</small></div>`, 'order ' + (o.id === 'release' ? 'trigger' : ''), !!o.why)).join('')}</div>
 <p class="civic-fine">风暴在第 6、11 步额外损耗 2 格。看到余电接近零时，先切换供电。四环全部降载前，超时或电量低于零都将结束演习。</p>`
  return `<section class="civic"><div class="civic-wrap panel"><div class="civic-pair storm">
 <div>${title('冬至风暴　 /　应急演习', '四环降载')}${!r.ended ? start : ''}${cityDial(r)}${status}
 ${!r.ended ? guide(!r.phase ? 0 : r.phase === 1 ? 1 : 5, nextAction(r)) : ''}
 <div class="oplog">${r.notes
   .slice(0, 3)
   .map((v, i) => `<p>${pad(r.step - i)}　${esc(v)}</p>`)
   .join('')}</div></div>
 <div>${right}</div></div></div></section>`
}
const delta = (b, a) =>
  b === a ? '' : `<em class="${b > a ? 'more' : 'less'}">${b > a ? '+' : ''}${b - a}</em>`
export function city(c) {
  const q = c.s.activities.term,
    w = weeks[q.week],
    fc = forecast(q)
  c.stage({ scene: 'market', dim: 0.52 })
  const caption = q.end
    ? { ratified: '通过复核', failed: '提前休会', review: '待复审' }[q.end]
    : w.title
  const levels = `<div class="service-bars">${service
    .map((name, i) => {
      const value = q.district[i]
      return `<div class="service"><div><b>${name}</b>　${value} ${fc ? delta(fc.district[i], value) : ''}
  <div class="meter"><i style="width:${value}%"></i></div><small>${w && !q.end ? '本周自然损耗 ' + w.loss[i] + ' 点' : '期末水平'}</small></div>
  ${q.end ? '' : `<div class="stepper">${btn('take', i, icon('minus', 15), 'qty', !q.budget[i])}${q.budget[i]}${btn('give', i, icon('plus', 15), 'qty', !surplus(q))}</div>`}
  </div>`
    })
    .join('')}</div>`
  const funds = `<div class="storm-meter">${Object.entries(stats)
    .map(
      ([key, name], i) =>
        `<div><small>${icon(signs[key], 14)} ${name}</small><b>${q.funds[i]} ${fc ? delta(fc.funds[i], q.funds[i]) : ''}</b></div>`
    )
    .join('')}</div>`
  const log = `<details class="term-history" ${(c.ui.termHistory ?? !!q.end) ? 'open' : ''}><summary>每周议决　·　${q.history.length} / 6</summary>${q.history.map((h, i) => `<p>${pad(i + 1)}　${esc(h.choice)}　·　${h.budget.join(' / ')}</p>`).join('')}</details>`
  const ending = `<div class="civic-done">${icon('scale', 36)}<h2>${caption}</h2><p>${q.end === 'ratified' ? '三处服务仍在运转，市民代表签下了下一轮预算的复核日期。第一次通过时，收支变化会部分带回主城。' : q.end === 'failed' ? '有一项服务低于 15，或有一项城市资源已经归零。建议优先照顾最弱的服务，减少超额投资。' : '六周结束，服务未全部达到 34 点，或有一项城市资源低于 20。请对照记录，调整支出。'}</p>
 <div class="actions">${btn('term', 0, '重新任职', 'btn')}<button class="btn primary" data-go="hub">返回大厅</button></div></div>`
  const control = q.end
    ? ending
    : `<div class="address"><div class="eyebrow">市民来席　/　${w.who}</div><p>${w.text}</p></div>
 <div class="laws">${w.policies.map(([name, desc], i) => btn('policy', i, `<b>${name} ${i === q.rule ? icon('check') : ''}</b><small>${desc}</small>`, i === q.rule ? 'chosen' : '')).join('')}</div>
 <p class="civic-fine">${fc ? '数字旁为签署后的变化，已算入自然损耗和税收。结转 ' + fc.reserve + ' 枚。' : '分配本周魔晶，选一项政策查看完整收支。'} 结算时公共服务低于 15 或城市资源归零将提前休会。</p>
 <div class="actions">${btn('clear', 0, '收回分配', 'btn ghost')}${btn('ratify', 0, '签署第 ' + (q.week + 1) + ' 周议程', 'btn primary', q.rule === -1)}</div>`
  return `<section class="civic"><div class="civic-wrap panel"><div class="civic-pair municipal">
  <div>${title(q.end ? '雾港市政　/　届期报告' : '六周任期　/　' + pad(q.week + 1) + ' · 06', q.end ? '本届收支' : w.title)}
  ${funds}${!q.end ? `<div class="cash">可拨魔晶 <b>${surplus(q)} / ${cash(q)}</b></div>` : ''}${levels}
  ${!q.end ? `<details class="civic-fine term-guide" ${(c.ui.termGuide ?? (q.week === 0 && !c.narrow && !c.short)) ? 'open' : ''}><summary>任期目标与拨款规则</summary>每处前 3 枚各恢复 5 点，其后每枚只恢复 2 点。每周公帑和能源各入库 6 点，支出按已拨魔晶扣除。剩余最多结转 2 枚，多余入库。服务不均影响秩序，最低一处影响民心。六周后每项服务至少 34，四项资源至少 20。<div>${btn('term', 0, '重新任职', 'underlined')}</div></details>` : ''}
  ${q.history.length ? log : ''}</div><div>${control}</div>
 </div></div></section>`
}
