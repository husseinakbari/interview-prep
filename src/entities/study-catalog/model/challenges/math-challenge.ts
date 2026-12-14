function MathChallenge(num: string): string {
  let largest = '0'

  for (let index = 0; index < num.length - 1; index++) {
    const pair = num.slice(index, index + 2)

    if (Number(pair) > Number(largest)) {
      largest = pair
    }
  }

  return largest
}

export default MathChallenge
