function insertionSort(items: number[]): number[] {
  for (let index = 1; index < items.length; index++) {
    const value = items[index]
    let position = index

    while (position > 0 && items[position - 1] > value) {
      items[position] = items[position - 1]
      position--
    }

    items[position] = value
  }

  return items
}

export default insertionSort
