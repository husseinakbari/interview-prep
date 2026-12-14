type Entry = readonly [key: string | number, value: unknown]

type ObjectBuilder = {
  camelifyKeys(): ObjectBuilder
  toDepth(limit: number): ObjectBuilder
  fromArray(entries: readonly Entry[]): Record<string, unknown>
}

function makeObject(): ObjectBuilder {
  let shouldCamelify = false
  let depthLimit = 100

  function convert(entries: readonly Entry[], remainingDepth: number): Record<string, unknown> {
    return Object.fromEntries(
      entries.map(([key, value]) => {
        const outputKey =
          shouldCamelify && typeof key === 'string'
            ? key.replace(/-./g, (match) => match[1].toUpperCase())
            : key
        const outputValue =
          remainingDepth > 1 && Array.isArray(value) ? convert(value, remainingDepth - 1) : value

        return [outputKey, outputValue]
      }),
    )
  }

  const builder: ObjectBuilder = {
    camelifyKeys() {
      shouldCamelify = true
      return builder
    },
    toDepth(limit) {
      depthLimit = limit
      return builder
    },
    fromArray(entries) {
      return convert(entries, depthLimit)
    },
  }

  return builder
}

export default makeObject
