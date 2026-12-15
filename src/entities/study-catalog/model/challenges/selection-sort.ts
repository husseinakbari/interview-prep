function selectionSort(items: number[]): number[] {
  for (let index = 0; index < items.length - 1; index++) {
    let minIndex = index

    for (let candidate = index + 1; candidate < items.length; candidate++) {
      if (items[candidate] < items[minIndex]) minIndex = candidate
    }

    if (minIndex !== index) {
      const minimum = items[minIndex]
      items[minIndex] = items[index]
      items[index] = minimum
    }
  }

  return items
}

export default selectionSort
