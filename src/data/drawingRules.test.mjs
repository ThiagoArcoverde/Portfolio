import assert from 'node:assert/strict'
import { test } from 'node:test'
import { addResult, createTransaction, LAUNCH_INTERVAL, nextLaunch, scaleCareer } from './drawingRules.mjs'

test('the four opening transactions end as three approved and one in review', () => {
  const totals = [0, 1, 2, 3].map((id) => createTransaction(id))
    .reduce((current, { flagged }) => addResult(current, flagged), { approved: 0, review: 0 })
  assert.deepEqual(totals, { approved: 3, review: 1 })
})

test('transactions rotate through the three lanes', () => {
  assert.deepEqual([0, 1, 2, 3].map((id) => createTransaction(id).lane), [0, 1, 2, 0])
})

test('rapid clicks are spaced out and late clicks leave at once', () => {
  assert.equal(nextLaunch(1000, 900), 900 + LAUNCH_INTERVAL)
  assert.equal(nextLaunch(5000, 900), 5000)
})

test('career segments are proportional to their duration', () => {
  const { segments, years } = scaleCareer([{ start: '2023-01', end: '2024-01' }, { start: '2024-01' }], new Date(2025, 0, 15))
  assert.deepEqual(segments, [{ from: 0, to: 50, isCurrent: false }, { from: 50, to: 100, isCurrent: true }])
  assert.deepEqual(years.map(({ year }) => year), [2023, 2024, 2025])
})
