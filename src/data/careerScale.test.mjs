import assert from 'node:assert/strict'
import { test } from 'node:test'
import { scaleCareer } from './careerScale.mjs'

test('career segments are proportional to their duration', () => {
  const { segments, years } = scaleCareer([{ start: '2023-01', end: '2024-01' }, { start: '2024-01' }], new Date(2025, 0, 15))
  assert.deepEqual(segments, [{ from: 0, to: 50, isCurrent: false }, { from: 50, to: 100, isCurrent: true }])
  assert.deepEqual(years.map(({ year }) => year), [2023, 2024, 2025])
})
