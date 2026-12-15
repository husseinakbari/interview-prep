function lowerBound(items: readonly number[], target: number): number {
  let left = 0
  let right = items.length

  while (left < right) {
    const middle = left + Math.floor((right - left) / 2)

    if (items[middle] < target) {
      left = middle + 1
    } else {
      right = middle
    }
  }

  return left
}

export default lowerBound
