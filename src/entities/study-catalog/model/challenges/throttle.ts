function throttle<This, Args extends unknown[]>(
  callback: (this: This, ...args: Args) => void,
  intervalMs: number,
): (this: This, ...args: Args) => void {
  let lastRun = -Infinity

  return function (this: This, ...args: Args) {
    const now = performance.now()
    if (now - lastRun < intervalMs) return

    lastRun = now
    callback.apply(this, args)
  }
}

export default throttle
