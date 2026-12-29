import assert from 'node:assert/strict'
import { test } from 'node:test'
import { clampMinutes, formatTime, isValidMinutes } from '../utils/time.js'
import { initialTimer, timerReducer } from './timerReducer.js'

const run = (...actions) => actions.reduce(timerReducer, initialTimer)
const oneMinute = { type: 'setMinutes', minutes: 1 }

test('a paused timer keeps its remaining time until it is resumed', () => {
  const paused = run(oneMinute, { type: 'start', now: 0 }, { type: 'pause', now: 20_000 })
  assert.equal(paused.status, 'paused')
  assert.equal(paused.remainingMs, 40_000)

  const resumed = timerReducer(paused, { type: 'start', now: 500_000 })
  assert.equal(resumed.endsAt, 540_000)
})

test('a late tick finishes the session without going below zero', () => {
  const timer = run(oneMinute, { type: 'start', now: 0 }, { type: 'tick', now: 300_000 })
  assert.equal(timer.status, 'finished')
  assert.equal(timer.remainingMs, 0)
})

test('pausing after the end finishes the session', () => {
  assert.equal(run(oneMinute, { type: 'start', now: 0 }, { type: 'pause', now: 60_001 }).status, 'finished')
})

test('a finished timer starts again from the full duration', () => {
  const timer = run(oneMinute, { type: 'start', now: 0 }, { type: 'tick', now: 60_000 }, { type: 'start', now: 100_000 })
  assert.equal(timer.endsAt, 160_000)
})

test('the duration cannot change during a session', () => {
  const timer = run(oneMinute, { type: 'start', now: 0 }, { type: 'setMinutes', minutes: 30 })
  assert.equal(timer.durationMs, 60_000)
})

test('a guide video can set the remaining time', () => {
  const timer = run(oneMinute, { type: 'start', now: 0 }, { type: 'pause', now: 5000 }, { type: 'start', now: 9000, remainingMs: 30_000 })
  assert.equal(timer.endsAt, 39_000)

  const slightDrift = timerReducer(timer, { type: 'start', now: 10_000, remainingMs: 28_000 })
  assert.equal(slightDrift, timer)
  const seek = timerReducer(timer, { type: 'start', now: 10_000, remainingMs: 5000 })
  assert.equal(seek.endsAt, 15_000)
})

test('reset restores the chosen duration', () => {
  const timer = run(oneMinute, { type: 'start', now: 0 }, { type: 'tick', now: 10_000 }, { type: 'reset' })
  assert.deepEqual([timer.status, timer.remainingMs], ['idle', 60_000])
})

test('time helpers format and limit minutes', () => {
  assert.equal(formatTime(600_000), '10:00')
  assert.equal(formatTime(59_001), '01:00')
  assert.equal(formatTime(180 * 60_000), '180:00')
  assert.equal(clampMinutes(500), 180)
  assert.equal(clampMinutes(-3), 1)
  assert.equal(isValidMinutes(2.5), false)
})
