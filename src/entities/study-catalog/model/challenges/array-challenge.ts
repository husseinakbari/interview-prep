function ArrayChallenge(arr: Array<number>) {
  const target = arr[0]
  const seen = new Map<number, number>()
  const matches: { index: number; pair: string }[] = []

  for (let i = 1; i < arr.length; i++) {
    const current = arr[i]
    const complement = target - current
    const index = seen.get(complement)

    if (index !== undefined) {
      matches.push({ index, pair: `${complement},${current}` })
    } else if (!seen.has(current)) {
      seen.set(current, i)
    }
  }

  return matches
    .sort((a, b) => a.index - b.index)
    .map(({ pair }) => pair)
    .join(' ')
}

export default ArrayChallenge
