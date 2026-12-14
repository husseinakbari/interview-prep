function charCount(value: string): boolean {
  const counts: Record<string, number> = {}

  for (const char of value) {
    counts[char] = (counts[char] ?? 0) + 1
  }

  const distinctCounts = [...new Set(Object.values(counts))]
  if (distinctCounts.length === 1) return true

  return distinctCounts.length === 2 && Math.abs(distinctCounts[0] - distinctCounts[1]) === 1
}

export default charCount
