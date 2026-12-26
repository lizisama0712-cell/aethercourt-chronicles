import { routes, clamp, stats } from './cast.js'
export const PREF = 'aethercourt/v1/'
const array = (a, n, fn) => Array.isArray(a) && a.length === n && a.every(fn)
const text = (v) => typeof v === 'string' && v.length < 10000
const range = (v, a = 0, b = 100) => Number.isFinite(v) && v >= a && v <= b
export const defaults = () => ({
  music: true,
  sfx: true,
  volume: 46,
  quality: 'high',
  motion: true,
  large: false,
  dolls: false,
})
export function preferences() {
  const p = defaults()
  try {
    const input = JSON.parse(localStorage.getItem(PREF + 'prefs'))
    if (
      input &&
      ['high', 'low', 'off'].includes(input.quality) &&
      range(input.volume) &&
      ['music', 'sfx', 'motion', 'large'].every((k) => typeof input[k] === 'boolean')
    )
      for (const k of Object.keys(p))
        if (typeof input[k] === typeof p[k]) p[k] = input[k]
        else if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) p.motion = false
  } catch {}
  return p
}
export function createSave({ story, council, activities }, settings, hero = 0) {
  return {
    format: 'aethercourt-1',
    time: Date.now(),
    hero,
    settings,
    entered: false,
    route: 'hub',
    city: { trust: 50, power: 50, order: 50, credit: 50 },
    bonds: Array(8).fill(0),
    memories: Array.from({ length: 8 }, () => []),
    evidence: [],
    log: [],
    stamps: {},
    story: story.init(),
    council: council.init(),
    activities: activities.init(),
  }
}
export function parseSave(raw, modules, settings) {
  if (!raw || typeof raw !== 'string' || raw.length > 3600000) throw Error('文件为空或过大')
  let s
  try {
    s = JSON.parse(raw, (k, v) => {
      if (['__proto__', 'prototype', 'constructor'].includes(k)) throw Error()
      return v
    })
  } catch {
    throw Error('无法读取这个文件，请选择游戏导出的存档。')
  }
  try {
    if (
      s?.format !== 'aethercourt-1' ||
      typeof s.entered !== 'boolean' ||
      !Number.isSafeInteger(s.time) ||
      s.time <= 0 ||
      s.time > 8640000000000000 ||
      !Number.isInteger(s.hero) ||
      !range(s.hero, 0, 7) ||
      typeof s.route !== 'string' ||
      !Object.hasOwn(routes, s.route) ||
      !Object.keys(stats).every((k) => range(s.city[k])) ||
      !array(s.bonds, 8, (v) => range(v, -100, 100)) ||
      !array(s.memories, 8, (v) => Array.isArray(v) && v.length <= 30 && v.every(text)) ||
      !Array.isArray(s.evidence) ||
      s.evidence.length > 512 ||
      !s.evidence.every((e) => ['id', 'title', 'text', 'source'].every((k) => text(e[k]))) ||
      !Array.isArray(s.log) ||
      s.log.length > 400 ||
      !s.log.every(
        (e) => ['title', 'text', 'category'].every((k) => text(e[k])) && Number.isFinite(e.time)
      ) ||
      typeof s.stamps !== 'object' ||
      !s.stamps ||
      Array.isArray(s.stamps) ||
      !modules.story.valid(s.story) ||
      !modules.council.valid(s.council) ||
      !modules.activities.valid(s.activities)
    )
      throw Error()
    s.settings = settings
    return s
  } catch {
    throw Error('存档版本不匹配或内容不完整，已保留当前进度。')
  }
}
export function effects(s) {
  return {
    note(title, body, category = '议事') {
      s.log.unshift({
        title: String(title),
        text: String(body),
        category: String(category),
        time: Date.now(),
      })
      if (s.log.length > 380) s.log.length = 380
    },
    remember(id, body, delta = 0) {
      if (!Number.isInteger(id) || id < 0 || id > 7) return
      let a = s.memories[id]
      if (body && a[0] !== body) a.unshift(String(body))
      if (a.length > 24) a.length = 24
      if (Number.isFinite(delta)) s.bonds[id] = clamp(s.bonds[id] + delta, -100, 100)
    },
    evidence(e) {
      if (!e || !e.id || s.evidence.some((item) => item.id === String(e.id))) return false
      s.evidence.push({
        id: String(e.id),
        title: String(e.title),
        text: String(e.text),
        source: String(e.source || '议会记录'),
      })
      return true
    },
    change(d) {
      for (const key in stats)
        if (Number.isFinite(d[key])) s.city[key] = clamp(s.city[key] + d[key])
    },
  }
}
// 自动档同步保存，以免在关窗时丢最后一步。手动档分开存，避免长局挤满自动档。
export function vault(onError) {
  let notified = false
  const mem = new Map()
  let lastDisk,
    conflict = false,
    volatile = false
  const conflictText =
    '另一窗口已有更新，本窗口暂停自动写入。可以保存手记或导出，确认读档后恢复自动写入。'
  const volatileText = '无法写入设备存储。进度暂留在本窗口，请先导出存档。'
  function resync() {
    try {
      lastDisk = localStorage.getItem(PREF + 'auto')
      conflict = false
    } catch {
      lastDisk = null
    }
  }
  resync()
  function warn() {
    if (!notified) {
      onError(volatileText)
      notified = true
    }
  }
  function get(k) {
    if (mem.has(k)) return mem.get(k)
    try {
      return localStorage.getItem(PREF + k)
    } catch {
      return null
    }
  }
  function set(k, v) {
    mem.set(k, v)
    try {
      localStorage.setItem(PREF + k, v)
      return true
    } catch {
      warn()
      return false
    }
  }
  function save(s) {
    const prefs = JSON.stringify(s.settings)
    if (mem.get('prefs') !== prefs) set('prefs', prefs)
    if (!s.entered) return
    // 联机时可能在同一浏览器开多个页签，旧页的关窗回调不应覆盖更新的旅程。
    if (conflict) return
    try {
      const disk = localStorage.getItem(PREF + 'auto')
      if (lastDisk !== disk) {
        conflict = true
        onError(conflictText)
        return
      }
    } catch {}
    if (JSON.stringify(s) === lastDisk) return
    s.time = Date.now()
    const next = JSON.stringify(s)
    volatile = !set('auto', next)
    if (!volatile) lastDisk = next
  }
  let db
  function connect() {
    return (db ??= new Promise((resolve, reject) => {
      const op = indexedDB.open('aethercourt-slots', 1)
      op.onupgradeneeded = () => op.result.createObjectStore('books')
      op.onsuccess = () => resolve(op.result)
      op.onerror = () => reject(op.error)
      op.onblocked = () => reject(Error('存档库暂时被占用'))
    }))
  }
  async function manual(i, raw) {
    const k = 'slot' + i
    try {
      const base = await connect()
      const result = await new Promise((resolve, reject) => {
        const txn = base.transaction('books', raw === undefined ? 'readonly' : 'readwrite')
        const table = txn.objectStore('books')
        const req = raw === undefined ? table.get(k) : table.put(raw, k)
        txn.oncomplete = () => resolve(raw === undefined ? req.result : raw)
        txn.onabort = txn.onerror = () => reject(txn.error)
      })
      if (raw !== undefined) return result
      // 上次若在浏览器禁用数据库时存了手记，恢复权限后仍应能读取较新的那份。
      let alternate = null
      try {
        alternate = localStorage.getItem(PREF + k)
      } catch {}
      if (!result || !alternate) return result || alternate
      const timeOf = (v) => {
        try {
          const n = JSON.parse(v).time
          return Number.isSafeInteger(n) ? n : 0
        } catch {
          return 0
        }
      }
      return timeOf(alternate) > timeOf(result) ? alternate : result
    } catch {
      // 无法落盘的手记不显示为已保存。自动档在这种情况下仍可从内存导出。
      try {
        if (raw !== undefined) localStorage.setItem(PREF + k, raw)
        return localStorage.getItem(PREF + k)
      } catch {
        if (raw !== undefined) warn()
        return null
      }
    }
  }
  return {
    get,
    set,
    save,
    manual,
    resync,
    get status() {
      return conflict ? conflictText : volatile ? volatileText : ''
    },
  }
}
