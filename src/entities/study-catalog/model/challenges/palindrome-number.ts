function isPalindrome(x: number): boolean {
  const digits = x.toString()
  let reversed = ''

  for (let index = digits.length - 1; index >= 0; index--) {
    reversed += digits[index]
  }

  return digits === reversed
}

export default isPalindrome
