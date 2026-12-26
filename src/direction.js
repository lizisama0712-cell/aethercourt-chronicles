import { identify } from './story/witnesses.js'

// 镜头只读当前已经说过的话，不根据后续台词预告角色或解谜答案。
function speaker(line) {
  return Number.isInteger(line.who) ? line.who : identify(line.who)?.actor
}
export function direction(ctx, c, r, lines, hero) {
  const line = lines[r.line]
  if (!c.side) {
    let skyline = ''
    if (c.id === 0 && line.interlude) skyline = 'ascent'
    else if (c.id === 9 && line.who === '记事' && line.text.includes('同时失稳'))
      skyline = 'turbulence'
    else if (c.id === 9 && line.who === '记事' && line.text.includes('圣阁降低'))
      skyline = 'descent'
    else if (c.id === 10 && line.who === '记事' && line.text.includes('第四环')) skyline = 'landing'
    if (skyline)
      return {
        skyline,
        x: 0.5,
        y: 0.5,
        skyPosition: ctx.short ? 0.166 : 0.5,
        skyY: ctx.short ? 0.565 : ctx.narrow ? 0.431 : 0.388,
        dim: 0.11,
      }
    if (line.who === '记事' && line.text.includes('对齐柱') && [0, 4].includes(c.id)) {
      return { hero: 1, action: c.id === 4 ? 'doubt' : 'defeat', face: 'sad', alarm: c.id === 0 }
    }
    if (c.id === 0 && line.who === '记事' && line.text.includes('撑开伞'))
      return {
        hero: 14,
        action: 'skill',
        face: 'sad',
        scale:
          ctx.narrow && !ctx.short
            ? Math.min(
                0.73,
                ((globalThis.innerWidth ?? 390) / (globalThis.innerHeight ?? 844)) * 1.59
              )
            : 0.995,
        x: ctx.short ? 0.21 : ctx.narrow ? 0.414 : 0.5,
        y: 0.61,
      }
    if (c.id === 9 && line.who === '记事' && line.text.includes('灰数举起'))
      return { hero: 0, action: 'skill' }
    if (c.id === 11 && line.who === '记事' && line.text.includes('铁盆'))
      return { hero: 4, action: 'skill', face: 'smile', served: true }
  }
  if (
    ctx.narrow ||
    ctx.short ||
    ctx.s.settings.quality !== 'high' ||
    (globalThis.innerWidth ?? 1366) / (globalThis.innerHeight ?? 768) < 1.09 ||
    !Number.isInteger(hero)
  )
    return {}
  let listener = null
  const role = []
  let stage = c.scene
  for (let i = 0; i <= r.line; i++) {
    const cue = lines[i]
    if (cue.interlude || (cue.scene && cue.scene !== stage)) role.length = 0
    stage = cue.scene || stage
    const person = speaker(cue)
    if (Number.isInteger(person)) role.push(person)
    else if (cue.who !== '记事') role.length = 0
  }
  for (let i = role.length - 2; i >= Math.max(0, role.length - 4); i--) {
    if (role[i] !== hero) {
      listener = role[i]
      break
    }
  }
  if (listener === null) return {}
  const side = role.indexOf(hero) > role.indexOf(listener) ? 1 : -1
  return { listener, side, x: 0.5 + 0.133 * side, angle: -0.245 * side, scale: 1.16, y: 0.569 }
}
