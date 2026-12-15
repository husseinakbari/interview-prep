function searchRotatedArray(items: readonly number[], target: number): number {
  let left = 0
  let right = items.length - 1

  while (left <= right) {
    const middle = left + Math.floor((right - left) / 2)
    const value = items[middle]

    if (value === target) return middle

    if (items[left] <= value) {
      if (items[left] <= target && target < value) {
        right = middle - 1
      } else {
        left = middle + 1
      }
    } else if (value < target && target <= items[right]) {
      left = middle + 1
    } else {
      right = middle - 1
    }
  }

  return -1
}

export default searchRotatedArray
