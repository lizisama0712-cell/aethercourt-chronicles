import test from 'node:test'
import assert from 'node:assert/strict'
import { frameClock } from '../src/cadence.js'

test('不同屏幕刷新率下按目标绘制，运动时间不因跳帧而流失', () => {
  for (const display of [30, 50, 59.94, 60, 75, 90, 120, 144, 165, 240]) {
    for (const hz of [24, 30, 60]) {
      const clock = frameClock()
      const stamps = []
      let elapsed = 0
      for (let i = 0; i < display * 15; i++) {
        const ms = Math.round((10000 * i) / display) * 0.1
        const step = clock(ms, hz)
        if (step < 0) continue
        stamps.push(ms)
        elapsed += step
      }
      assert.ok(
        Math.abs(stamps.length - 15 * Math.min(hz, display)) <= 1.1,
        display + 'Hz / ' + hz + ' 帧'
      )
      assert.ok(Math.abs(stamps.at(-1) / 1000 - elapsed) < 0.0001)
    }
  }
})
test('切换档位、暂停恢复和强制刷新不会补播离开窗口的动作', () => {
  const clock = frameClock()
  assert.equal(clock(0, 60), 0)
  assert.equal(clock(4, 60), -1)
  assert.ok(Math.abs(clock(9, 60, true) - 0.009) < 1e-8)
  assert.equal(clock(10, 24), 0.001)
  assert.equal(clock(26, 24), -1)
  assert.equal(clock(1000000, 24), 0.085)
  assert.equal(clock(1000001, 24), -1)
  assert.ok(clock(1000042, 24) > 0.041)
  assert.equal(clock(14, 60), 0)
})
