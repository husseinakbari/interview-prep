function plusOne(digits: number[]): number[] {
  for (let index = digits.length - 1; index >= 0; index--) {
    if (digits[index] < 9) {
      digits[index]++
      break
    }

    digits[index] = 0
    if (index === 0) digits.unshift(1)
  }

  return digits
}

export default plusOne
