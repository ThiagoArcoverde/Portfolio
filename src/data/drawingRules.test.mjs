import assert from 'node:assert/strict'
import { test } from 'node:test'
import { describeScene, FINAL_STEP, scaleCareer, STEP_DURATIONS } from './drawingRules.mjs'

test('a normal payment passes every check and reaches the store', () => {
  const { place, checks, outcome } = describeScene('normal', FINAL_STEP)
  assert.deepEqual({ place, checks, outcome }, { place: 'store', checks: ['ok', 'ok', 'ok'], outcome: 'approved' })
})

test('a suspicious payment is held at the check', () => {
  const { place, checks, outcome } = describeScene('suspicious', FINAL_STEP)
  assert.deepEqual({ place, checks, outcome }, { place: 'check', checks: ['ok', 'alert', 'alert'], outcome: 'held' })
})

test('checks are revealed one at a time and never before the money arrives', () => {
  assert.deepEqual(describeScene('normal', 2).checks, ['waiting', 'waiting', 'waiting'])
  assert.deepEqual(describeScene('normal', 3).checks, ['ok', 'waiting', 'waiting'])
})

test('every step before the last one has a duration', () => {
  for (let step = 1; step < FINAL_STEP; step += 1) assert.ok(STEP_DURATIONS[step] > 0)
})

test('career segments are proportional to their duration', () => {
  const { segments, years } = scaleCareer([{ start: '2023-01', end: '2024-01' }, { start: '2024-01' }], new Date(2025, 0, 15))
  assert.deepEqual(segments, [{ from: 0, to: 50, isCurrent: false }, { from: 50, to: 100, isCurrent: true }])
  assert.deepEqual(years.map(({ year }) => year), [2023, 2024, 2025])
})
