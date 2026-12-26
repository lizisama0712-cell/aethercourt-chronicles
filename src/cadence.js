// 与上一次实际绘制的时间差只用于运动。下一帧基于计划时刻推进，
// 使 60 次/秒的目标在 144 Hz 屏幕上不会总要等三个刷新周期。
export function frameClock() {
  let due = 0,
    last = null,
    rate = 0
  return function advance(now, hz, force = false) {
    const interval = 1000 / hz
    const restart = last === null || force || hz !== rate || now < last || now - due >= interval
    // RAF 时间在某些浏览器会舍入到 0.1 ms。
    if (!restart && now + 0.22 < due) return -1
    const dt = last === null ? 0 : Math.min(0.085, Math.max(0, (now - last) * 0.001))
    due = (restart ? now : due) + interval
    last = now
    rate = hz
    return dt
  }
}
