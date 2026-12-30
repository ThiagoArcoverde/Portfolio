// Pure rules behind the drawings, kept apart from rendering so they can be tested.

// Steps of the payment story: 0 waiting, 1 paying, 2 on the way to the check,
// 3 to 5 one check at a time, 6 the outcome.
export const FINAL_STEP = 6
export const STEP_DURATIONS = { 1: 900, 2: 1000, 3: 750, 4: 750, 5: 850 }
const FIRST_CHECK_STEP = 3
const CHECK_RESULTS = {
  normal: ['ok', 'ok', 'ok'],
  suspicious: ['ok', 'alert', 'alert'],
}

export function describeScene(kind, step) {
  const isApproved = !CHECK_RESULTS[kind].includes('alert')
  const isOver = step === FINAL_STEP
  const checks = CHECK_RESULTS[kind].map((result, index) => (step >= FIRST_CHECK_STEP + index ? result : 'waiting'))

  if (step < 2) return { place: 'phone', checks, outcome: null, message: 'paying', activeStage: 1 }
  if (!isOver) return { place: 'check', checks, outcome: null, message: 'checking', activeStage: 2 }
  if (isApproved) return { place: 'store', checks, outcome: 'approved', message: 'approved', activeStage: 3 }
  return { place: 'check', checks, outcome: 'held', message: 'held', activeStage: 2 }
}

const toMonths = (date) => {
  const [year, month] = date.split('-').map(Number)
  return year * 12 + month - 1
}

// Turns career dates into percentages of the whole period, for a timeline drawn to scale.
export function scaleCareer(spans, today) {
  const start = toMonths(spans[0].start)
  const end = today.getFullYear() * 12 + today.getMonth()
  const position = (month) => ((month - start) / (end - start)) * 100
  const years = []
  for (let year = Math.ceil(start / 12); year * 12 <= end; year += 1) years.push({ year, at: position(year * 12) })

  return {
    years,
    segments: spans.map((span) => ({
      from: position(toMonths(span.start)),
      to: span.end ? position(toMonths(span.end)) : 100,
      isCurrent: !span.end,
    })),
  }
}
