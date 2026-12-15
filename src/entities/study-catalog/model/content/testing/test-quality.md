# Regression tests and coverage

Capture a bug, generate **edge cases**, and check whether your **assertions** catch a broken implementation.

<!-- slide -->

## Regression test

Capture a **reproducible bug** in a test. Confirm the test fails against the old implementation and passes after the fix.

~~~js
import { expect, test } from 'vitest'

const readQuantity = (quantity) => quantity ?? 1

test('keeps an explicit quantity of zero', () => {
  // The old implementation used quantity || 1.
  expect(readQuantity(0)).toBe(0)
})
~~~

<!-- slide -->

## Snapshot test

Store a small, stable result and compare it on later runs. **Review diffs** before updating the expected snapshot.

~~~js
import { expect, test } from 'vitest'

const label = (count) => count === 1 ? '1 item' : count + ' items'

test('formats a cart label', () => {
  expect(label(2)).toMatchInlineSnapshot(`"2 items"`)
})
~~~

<!-- slide -->

## Property-based testing

Use fast-check to **generate inputs** and verify a rule. On failure it tries to find a smaller counterexample.

~~~js
import fc from 'fast-check'
import { expect, test } from 'vitest'

const clamp = (n, min, max) => Math.min(max, Math.max(min, n))

test('clamping keeps integers in range and is idempotent', () => {
  fc.assert(fc.property(fc.integer(), (value) => {
    const result = clamp(value, 0, 10)
    expect(result).toBeGreaterThanOrEqual(0)
    expect(result).toBeLessThanOrEqual(10)
    expect(clamp(result, 0, 10)).toBe(result)
  }))
})
~~~

<!-- slide -->

## Fuzz testing

Generate **malformed and varied inputs** to probe a parser's error handling. Use `fc.json()` to generate valid JSON for the success path.

~~~js
import fc from 'fast-check'
import { expect, test } from 'vitest'

function parse(text) {
  try { return { ok: true, value: JSON.parse(text) } }
  catch { return { ok: false } }
}

test('rejects generated invalid JSON safely', () => {
  fc.assert(fc.property(fc.string(), (tail) => {
    expect(parse('!' + tail)).toEqual({ ok: false })
  }))
})
~~~

<!-- slide -->

## Coverage and mutation testing

**Coverage** shows which code ran. **Mutation testing** changes code and reruns the tests to see whether they catch the change.

~~~js
import { expect, test } from 'vitest'

const canVote = (age) => age >= 18

test('allows an 18-year-old to vote', () => {
  expect(canVote(18)).toBe(true)
})
~~~

This test catches a mutation from `>=` to `>`. Run `npx vitest run --coverage` with a coverage provider, or `npx stryker run` with a configured Stryker project.

<!-- slide -->

## Is 100% coverage enough?

**Line coverage** counts executed lines. **Branch coverage** counts which outcomes of decisions ran. Both measure execution. Assertions determine which mistakes the test catches.

`expect(canVote(18)).toBe(true)` executes the whole one-line function. Add `expect(canVote(17)).toBe(false)` to catch an implementation that always returns `true`.
