function add(first: number, second: number): number
function add(first: number): (second: number) => number
function add(first: number, second?: number): number | ((second: number) => number) {
  if (second === undefined) {
    return (next: number) => first + next
  }

  return first + second
}

export default add
