function deepCopy<T>(value: T): T {
  if (typeof value === 'function') {
    return value.bind({})
  }

  if (value === null || typeof value !== 'object') {
    return value
  }

  if (Array.isArray(value)) {
    return value.map((item) => deepCopy(item)) as T
  }

  const entries = Object.entries(value).map(([key, item]) => [key, deepCopy(item)])
  return Object.fromEntries(entries) as T
}

export default deepCopy
