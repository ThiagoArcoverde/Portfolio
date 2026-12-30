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
