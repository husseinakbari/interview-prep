function mergeSort(items: number[]): number[] {
  if (items.length < 2) return items

  const midpoint = Math.floor(items.length / 2)
  const left = mergeSort(items.slice(0, midpoint))
  const right = mergeSort(items.slice(midpoint))

  return merge(left, right)
}

function merge(left: number[], right: number[]): number[] {
  const result: number[] = []
  let leftIndex = 0
  let rightIndex = 0

  while (leftIndex < left.length && rightIndex < right.length) {
    if (left[leftIndex] < right[rightIndex]) {
      result.push(left[leftIndex])
      leftIndex++
    } else {
      result.push(right[rightIndex])
      rightIndex++
    }
  }

  return result.concat(left.slice(leftIndex), right.slice(rightIndex))
}

export default mergeSort
