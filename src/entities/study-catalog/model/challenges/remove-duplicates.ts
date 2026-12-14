function removeDublicate(arr: number[]): number[] {
  const seen: Partial<Record<number, true>> = {}
  const result: number[] = []

  for (const value of arr) {
    if (!Object.hasOwn(seen, value)) {
      seen[value] = true
      result.push(value)
    }
  }

  return result
}

export default removeDublicate
