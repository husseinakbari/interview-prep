function addingNumber(...items: number[]): number {
  return items.reduce((sum, item) => sum + item, 0)
}

export default addingNumber
