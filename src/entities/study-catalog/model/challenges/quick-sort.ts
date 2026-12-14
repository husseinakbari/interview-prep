function quickSort(items: number[]): number[] {
  if (items.length <= 1) return items

  const pivot = items[0]
  const lesserOrEqual: number[] = []
  const greater: number[] = []

  for (let index = 1; index < items.length; index++) {
    const item = items[index]
    if (item > pivot) {
      greater.push(item)
    } else {
      lesserOrEqual.push(item)
    }
  }

  return [...quickSort(lesserOrEqual), pivot, ...quickSort(greater)]
}

export default quickSort
