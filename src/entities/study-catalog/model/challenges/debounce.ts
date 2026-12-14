function debounce<This, Args extends unknown[]>(
  callback: (this: This, ...args: Args) => void,
  delayMs: number,
): (this: This, ...args: Args) => void {
  let timer: ReturnType<typeof setTimeout> | undefined

  return function (this: This, ...args: Args) {
    clearTimeout(timer)
    timer = setTimeout(() => {
      timer = undefined
      callback.apply(this, args)
    }, delayMs)
  }
}

export default debounce
