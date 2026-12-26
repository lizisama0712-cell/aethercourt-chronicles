import { routes, cast, esc, pad, portrait, stats, signs, chapters } from './cast.js'
import { icon } from './icons.js'
import './journal.css'
const btn = (key, title, value = '', cls = 'btn') =>
  `<button data-act="${key}" data-v="${esc(value)}" class="${cls}">${title}</button>`
const go = (name, label = routes[name], sym = 'arrow') =>
  `<button class="btn ghost" data-go="${name}">${label} ${icon(sym, 16)}</button>`
const meta = (s) => [s.hero, s.story.history.length, s.route, s.time]
function clock(ts) {
  return new Date(ts).toLocaleString('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}
export const gauges = (s) =>
  `<div class="sky-stats">${Object.entries(s.city)
    .filter(([k]) => Object.hasOwn(stats, k))
    .map(
      ([k, v]) =>
        `<div class="${v < 25 ? 'low' : ''}">${icon(signs[k], 16)}<span>${stats[k]}</span><b>${v}</b><i style="--v:${v}%"></i></div>`
    )
    .join('')}</div>`
const wrap = (
  symbol,
  subtitle,
  title,
  content,
  cls = ''
) => `<section class="journal"><div class="journal-paper panel ${cls}">
 <div class="eyebrow">${icon(symbol, 15)}　${subtitle}</div><h2>${title}</h2>${content}</div></section>`
function summary(info) {
  if (!info) return '<small>尚无记录</small>'
  if (info === 'bad') return '<small>无法校验这份记录，可另存当前进度。</small>'
  const [id, n, route, date] = info
  return `<div class="save-info">${portrait(id)}<div><b>${cast[id].name}　·　${routes[route]}</b><small>${n === 12 ? '四幕已读' : n ? '主线已完成 ' + n + ' 场' : '序章'}　　${clock(date)}</small></div></div>`
}
function saves(c) {
  const { s, ui } = c
  const cards = Array.from({ length: 6 }, (_, i) => {
    const m = ui.slots?.[i]
    return `<section class="save-row"><div class="eyebrow">手记　${pad(i + 1)}</div>${summary(m)}
   <div class="actions">${btn('write', '保存', i, 'btn small')}${m && m !== 'bad' ? btn('read', '读入', i, 'btn small primary') : ''}</div></section>`
  }).join('')
  return wrap(
    'save',
    '雾港市档案局',
    '旅程书签',
    `<div class="save-auto"><div class="eyebrow">当前进度</div>${summary(s.entered ? meta(s) : null)}
 <div class="actions">${btn('export', icon('download', 17) + ' 导出', '', 'btn small')}${btn('import', icon('upload', 17) + ' 导入', '', 'btn small')}</div></div>
 ${c.storage.status ? `<p class="footnote storage-warning" role="status">${esc(c.storage.status)}</p>` : ''}
 <div class="save-grid">${cards}</div>
 <p class="footnote">每次操作后自动记录，六本手记可分别保存节点。换设备、切换客户端或清理浏览器前，请先导出。房间与连接凭据不写入存档。</p>
 ${c.storage.get('recovery') ? btn('recovery', '导出上次未能读取的记录', '', 'btn small ghost') : ''}`
  )
}
async function reload(c) {
  const data = await Promise.all(Array.from({ length: 6 }, (_, i) => c.storage.manual(i)))
  if (c.route !== 'saves') return
  c.ui.slots = data.map((v) => {
    if (!v) return null
    try {
      return meta(c.read(v))
    } catch {
      return 'bad'
    }
  })
  c.refresh()
}
function write(c, i) {
  const save = async () => {
    c.s.entered = true
    c.s.time = Date.now()
    c.persist()
    const raw = JSON.stringify(c.s)
    const written = await c.storage.manual(i, raw)
    const checked = await c.storage.manual(i)
    if (written === raw && checked === raw) {
      c.sound('bell')
      c.toast('已写入手记 ' + pad(i + 1))
    } else c.toast('手记未能写入设备，请先导出存档。')
    await reload(c)
  }
  if (!c.ui.slots) {
    c.toast('正在读取手记。')
    return
  }
  if (c.ui.slots[i])
    c.confirm('覆盖手记 ' + pad(i + 1) + '？', '这份手记的原进度将替换为当前记录。', save, '覆盖')
  else return save()
}
function download(raw, name) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([raw], { type: 'application/json;charset=utf-8' }))
  a.download = '空中圣阁-' + name + '-' + Date.now() + '.json'
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 30000)
}
function settings(c) {
  const p = c.s.settings
  const toggle = (k, t, d) =>
    `<div class="pref-row"><div><b>${t}</b><small>${d}</small></div><button class="switch" role="switch" aria-checked="${!!p[k]}" aria-label="${t}" ${k === 'music' ? 'data-ui="music"' : k === 'sfx' ? 'data-ui="sound"' : 'data-act="toggle" data-v="' + k + '"'}><i></i>${p[k] ? '开' : '关'}</button></div>`
  return wrap(
    'settings',
    '控制台',
    '画面与声音',
    `<div class="pref-row"><div><b>画面档位</b><small>低耗会限制分辨率与帧率。插画模式保留全部文字和规则。</small></div>
 <div class="quality">${[
   ['high', '精细'],
   ['low', '低耗'],
   ['off', '插画'],
 ]
   .map(([v, t]) => btn('quality', t, v, 'btn small ' + (v === p.quality ? 'primary' : 'ghost')))
   .join('')}</div></div>
 ${toggle('dolls', '人偶造型', '八位议员切换为初版人偶比例。关闭可恢复新装。')}
 ${toggle('motion', '动态演出', '控制角色表演、光尘与界面过渡。')}
 ${toggle('large', '放大正文', '增大说明文字，便于近距离阅读。')}
 ${toggle('music', '场景配乐', '根据场合切换《云海之上》《雨声入卷》《黄金议案》《逆风刻度》。')}
 <label for="volume" class="pref-row"><b>配乐音量</b><input type="range" id="volume" min="0" max="100" value="${p.volume}"><span id="vol-label">${p.volume}%</span></label>
 ${toggle('sfx', '操作音效', '菜单、发牌、回执、钟声与饭盆。')}
 <div class="actions foot-actions">${go('saves', '存档管理', 'save')}${go('guide', '书记手册', 'book')}<button class="btn ghost" data-ui="full">切换全屏 ${icon('expand', 16)}</button></div>`,
    'preferences'
  )
}
const handbook = [
  [
    'feather',
    '怎样开始',
    '主菜单选择「新的旅程」，挑选同行顾问。你是雾港市的书记，记录证词，也需要作出会改变街区处境的判断。每场有一次现场行动和一次议决，议决会改变人物态度、城市资源或后续对白。通过「议会大厅 → 纪事 → 主线篇章」接续或重读。',
    'chapters',
  ],
  [
    'people',
    '八位同行',
    '相同的案卷，不同的人看到的代价也不同。更换同行会改变旁笺和对议中的角色。点人物头像，查看个人目标、往来与共同经历。进入「角色日常」与他们共度一段时间，或走进各自的支线。',
    'daily',
  ],
  [
    'cards',
    '上桌第一轮',
    '先看本轮执红还是执黑，再选一到两张暗扣。各色分别算均点并向上取整。大王红、小王黑，都算零点。王为奇数时翻转胜负。提高本色均点或拉低对方均点都有效。开局说明会列出适用方针、谈判、情报与个人目标。',
    'classic',
  ],
  [
    'shield',
    '四项城市记录',
    '民心、能源、秩序和公帑在 0 到 100 之间。主线、日常与独立任务都可能影响城市。危机是限步调度，治理要连续做好六周预算，调查则要排除误读。关卡失败也能重来。',
    'govern',
  ],
  [
    'map',
    '街区漫游',
    '按方向键或 W A S D 移动，按住 Shift 跑动。拖动画面转动视角，靠近金色来信按 E 查阅。手机使用左下摇杆，也可点击「寻路」。点市民姓名可街访，首次答复会改变城况。关闭三维后，仍能直接选地点和来信。',
    'walk',
  ],
  [
    'people',
    '好友房与旁听',
    '在桌面端的局域网入口启动房间服务，让朋友在同一个可信网络里打开多人大厅给出的地址。房主建房，朋友凭房号入座或申请观战。服务窗口需要保持打开。此版本使用局域网明文连接，请勿传输敏感信息。离线单页仅供单机使用。',
    'online',
  ],
  [
    'save',
    '书签与按键',
    '顶部返回键或 Esc 回到上一页。F11 切换全屏。标题页可用上下键选项、回车确认。当前记录会自动保存在本设备，六本手记可手动留档。导出的 JSON 含游戏进度和对局记录，请自行保管。',
    'saves',
  ],
  [
    'spark',
    '关于本作',
    '《空中圣阁：议会纪事》以四幕剧本《空中圣阁》改编。纸牌裁定借鉴《对议牌》的玩法设计。八位同行与圣光合唱团共同登场。人物、事件与机构均属虚构。配乐与背景、肖像使用生成工具制作，三维角色以骨骼动画演出。',
    'cast',
  ],
]
function guide(c) {
  const i = c.ui.guide || 0,
    [ico, title, text, route] = handbook[i]
  return wrap(
    'book',
    '书记手册　 /　' + pad(i + 1),
    '初抵雾港',
    `<div class="bookfold"><nav>${handbook.map(([sym, name], j) => btn('guide', icon(sym, 17) + name, j, j === i ? 'active' : '')).join('')}</nav>
 <article><h3>${title}</h3><p>${text}</p>${go(route)}</article></div>`
  )
}
function tasks(c) {
  const { s } = c,
    tab = c.ui.event || 0
  const n = s.story.history.length
  const records = tab
    ? s.log
        .map(
          (t) =>
            `<div class="task-item"><div><small>${esc(t.category)}　·　${clock(t.time)}</small><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div></div>`
        )
        .join('') || '<p class="footnote">完成第一次行动后，议决与任务回执会按时间排列在这里。</p>'
    : [
        ...c.tasks(),
        ...c.extraTasks(s),
        {
          title: '议会初席',
          text: s.council.total
            ? '已结算 ' + s.council.total + ' 桌单机议会，公开记录可在复盘中重读。'
            : '完成一桌议事。初访圣阁提供三轮入门对议。',
          done: s.council.total > 0,
          route: s.council.total ? 'replay' : 'classic',
        },
        {
          title: '无尽议会',
          text: '已到达的最佳席次　' + s.council.best + '。连续议事，每桌结束后挑选补给。',
          done: s.council.best > 0,
          route: 'endless',
        },
      ]
        .map(
          (t) =>
            `<button data-go="${esc(t.route)}" class="task-item ${t.done ? 'done' : ''}">${icon(t.done ? 'check' : 'flag', 19)}<div><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div>${icon('right', 17)}</button>`
        )
        .join('')
  return wrap(
    'flag',
    '书记台　 /　主线 ' + pad(n) + ' · 12',
    n === 12 ? '低空新纪' : chapters[n],
    `${gauges(s)}<div class="actions tabs">${btn('tab', '任务', 0, 'btn small ' + (!tab ? 'primary' : ''))}${btn('tab', '事件　' + s.log.length, 1, 'btn small ' + (tab ? 'primary' : ''))}${go('files', '档案馆', 'archive')}</div>
 <div class="task-items">${records}</div>`
  )
}
function files(c) {
  const { ui, s } = c
  let page = s.evidence.find((e) => e.id === ui.file) || s.evidence.at(-1)
  if (!page)
    return wrap(
      'archive',
      '奥庭　/　证物清单',
      '尚未入卷',
      `<p class="footnote">这本案卷会按获得顺序收录主线物证、调查结论与市民来信。建议从东环空轨站的两份检修记录开始。</p>
 <div class="actions">${go('story', '前往主线')}${go('investigate', '查阅独立案卷')}${go('walk', '走访雾港')}</div>`
    )
  const pinned = s.evidence.find((e) => e.id === ui.compare)
  const pair = pinned && pinned !== page
  const reader = (item) =>
    `<section class="archive-sheet"><small>${icon('feather', 14)}　${esc(item.source)}</small><h3>${esc(item.title)}</h3><p>${esc(item.text)}</p></section>`
  return wrap(
    'archive',
    '奥庭　 /　共 ' + s.evidence.length + ' 份记录',
    '证物清单',
    `
 <div class="archive-tools">
 <label>${icon('search', 18)}<input type="search" aria-label="查找档案" placeholder="检索标题、来源或原文" maxlength="120" autocomplete="off" id="find-doc" value="${esc(ui.query || '')}"><small role="status" id="found-doc"></small></label>
 ${btn('pair', pinned ? icon('close', 14) + ' 取消并读' : icon('layers', 14) + ' 固定并读', page.id, 'btn ghost small')}
 </div>
 ${pinned ? `<p class="pin-label">已固定《${esc(pinned.title)}》 ${pair ? '' : '　再选一份记录进行比对。'}</p>` : ''}
 <div class="bookfold docs ${pair ? 'pairing' : ''}"><nav>${s.evidence
   .map((e, i) => btn('file', pad(i + 1) + '　' + esc(e.title), e.id, page === e ? 'active' : ''))
   .reverse()
   .join('')}</nav>
 <article><div class="archive-reading">${pair ? reader(pinned) : ''}${reader(page)}</div>
 <div class="actions">${go('tasks', '核对事件', 'flag')}${go('investigate', '奥庭调查', 'search')}</div></article></div>`
  )
}
export function render(c) {
  c.stage({ scene: ['settings', 'guide'].includes(c.route) ? 'hall' : 'archive', dim: 0.4 })
  return { settings, saves, guide, tasks, files }[c.route](c)
}
export function act(c, key, v) {
  if (key === 'import') return document.querySelector('#import').click()
  if (key === 'export') return download(JSON.stringify(c.s), '手记')
  if (key === 'recovery') return download(c.storage.get('recovery'), '未能读取的记录')
  if (key === 'write') return write(c, +v)
  if (key === 'read')
    return c.storage
      .manual(+v)
      .then(c.restore)
      .catch((e) => c.toast(e.message))
  if (key === 'guide') c.ui.guide = +v
  if (key === 'quality') c.s.settings.quality = v
  if (key === 'toggle') c.s.settings[v] = !c.s.settings[v]
  if (key === 'file') c.ui.file = v
  if (key === 'pair') c.ui.compare = c.ui.compare ? null : v
  if (key === 'tab') c.ui.event = +v
  c.refresh()
}
export function mount(c, el) {
  if (c.route === 'saves' && !c.ui.slots && !c.ui.slotBusy) {
    c.ui.slotBusy = true
    reload(c)
  }
  const nav = el.querySelector('.bookfold nav')
  if (c.route === 'files' && nav) {
    const search = el.querySelector('#find-doc')
    const sheets = new Map(
      c.s.evidence.map((e) => [e.id, [e.title, e.source, e.text].join(' ').toLowerCase()])
    )
    const find = () => {
      const q = search.value.trim().toLowerCase()
      c.ui.query = search.value
      let n = 0
      for (const link of nav.querySelectorAll('button')) {
        link.hidden = !!q && !sheets.get(link.dataset.v)?.includes(q)
        if (!link.hidden) n++
      }
      el.querySelector('#found-doc').textContent = n ? n + ' 份' : '没有找到'
      nav.scrollTop = 0
    }
    search.oninput = find
    search.onkeydown = (e) => {
      if (e.key === 'Escape' && search.value) {
        e.preventDefault()
        search.value = ''
        find()
      }
    }
    find()
  }
  if (nav) {
    const current = nav.querySelector('.active')
    if (current) nav.scrollTop = current.offsetTop - nav.offsetTop - 50
  }
}
