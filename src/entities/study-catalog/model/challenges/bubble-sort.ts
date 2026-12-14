function bubbleSort(items: number[]): number[] {
  let swapped = true

  while (swapped) {
    swapped = false

    for (let index = 0; index < items.length - 1; index++) {
      if (items[index] > items[index + 1]) {
        ;[items[index], items[index + 1]] = [items[index + 1], items[index]]
        swapped = true
      }
    }
  }

  return items
}

export default bubbleSort
