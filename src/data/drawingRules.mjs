// Pure rules behind the transaction drawing, kept apart from rendering so they can be tested.
export const LANES = 3
export const MAX_IN_FLIGHT = 9
export const LAUNCH_INTERVAL = 420

// One in every four transactions goes to review, starting with the third.
export function createTransaction(id, delay = 0) {
  return { id, lane: id % LANES, flagged: id % 4 === 2, delay }
}

export function addResult(totals, flagged) {
  const key = flagged ? 'review' : 'approved'
  return { ...totals, [key]: totals[key] + 1 }
}

// Keeps rapid clicks from stacking transactions on top of each other.
export function nextLaunch(now, previousLaunch) {
  return Math.max(now, previousLaunch + LAUNCH_INTERVAL)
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
