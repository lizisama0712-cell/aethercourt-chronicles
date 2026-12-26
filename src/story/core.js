import {
  sameKeys,
  initCampaign,
  validCampaign,
  chapterAct,
  campaignAct,
  tasks as chapterTasks,
} from './campaign.js'
import { chapterView } from './ui.js'
import { campaignView } from './campaign-view.js'
import { initDaily, validDaily, dailyAct, dailyView } from './daily.js'
import { publicView } from './public-view.js'
import { witnesses } from './witnesses.js'

export { start } from './campaign.js'

export const init = () => ({ version: 1, ...initCampaign(), ...initDaily() })
const keys = Object.keys(init())

export function valid(st) {
  try {
    return sameKeys(st, keys) && st.version === 1 && validCampaign(st) && validDaily(st)
  } catch {
    return false
  }
}

export function render(ctx) {
  if (ctx.route === 'chapters') {
    const index = ctx.ui?.storyWitness
    return Number.isInteger(index) && witnesses[index] ? publicView(ctx, index) : chapterView(ctx)
  }
  if (ctx.route === 'daily') return dailyView(ctx)
  return campaignView(ctx)
}

export function act(ctx, action, value = '', button) {
  if (button?.isConnected === false || typeof action !== 'string' || !action.startsWith('st-'))
    return
  const cmd = action.slice(3)
  if (ctx.route === 'story' && cmd === 'allocate' && /^[012]:\d{1,2}$/.test(value)) {
    return campaignAct(ctx, cmd, value.split(':').map(Number))
  }
  const n = /^\d{1,2}$/.test(String(value)) ? Number(value) : -1
  if (cmd === 'auto' && ctx.ui && ['daily', 'story'].includes(ctx.route)) {
    ctx.ui.storyAuto = !ctx.ui.storyAuto
    return ctx.refresh()
  }
  if (ctx.route === 'chapters') {
    if (cmd === 'seek-mail' && ctx.ui?.storyWitness === n && witnesses[n]?.mail != null) {
      ctx.s.activities.place = witnesses[n].scene
      delete ctx.ui.walk
      return ctx.go('walk')
    }
    if (ctx.ui && (cmd === 'close-public' || (cmd === 'citizen' && witnesses[n]))) {
      ctx.ui.storyWitness = cmd === 'citizen' ? n : null
      return ctx.refresh()
    }
    return chapterAct(ctx, cmd, n)
  }
  if (ctx.route === 'daily') return dailyAct(ctx, cmd, n)
  if (ctx.route === 'story') return campaignAct(ctx, cmd, n)
}

export function tasks(s) {
  const total = s.story.side.reduce((a, path) => a + path.length, 0)
  const count = s.story.side.filter((path) => path.length === 3).length
  return [
    ...chapterTasks(s),
    {
      title: `个人约定　${count}/8`,
      text: `已完成 ${total}/24 次会面。每人三次会面共同决定一封手记的末页。`,
      done: count === 8,
      route: 'daily',
    },
    {
      title: '街区排班',
      text: '在角色日常里读四人的便笺，替街区排妥一日四班。',
      done: s.story.rota.done || s.story.rota.day > 0,
      route: 'daily',
    },
  ]
}
