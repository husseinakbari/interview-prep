function maxNumberOfBalloons(text: string): number {
  const counts = new Map([
    ['b', 0],
    ['a', 0],
    ['l', 0],
    ['o', 0],
    ['n', 0],
  ])

  for (const char of text) {
    const count = counts.get(char)
    if (count !== undefined) {
      counts.set(char, count + 1)
    }
  }

  return Math.floor(
    Math.min(
      counts.get('b') ?? 0,
      counts.get('a') ?? 0,
      (counts.get('l') ?? 0) / 2,
      (counts.get('o') ?? 0) / 2,
      counts.get('n') ?? 0,
    ),
  )
}

export default maxNumberOfBalloons
