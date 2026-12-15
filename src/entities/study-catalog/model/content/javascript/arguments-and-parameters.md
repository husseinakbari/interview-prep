# JavaScript arguments and parameters

A **parameter** is a binding declared by a function. An **argument** is a value supplied when the function is called. In `function double(number) { return number * 2 }`, `number` is the parameter. In `double(3 + 1)`, the expression evaluates to the argument value `4`.

This distinction helps when you read function signatures, design optional inputs, or forward values to another function.

<!-- slide -->

## What happens when the counts differ?

JavaScript binds positional arguments from **left to right**. A missing argument gives its parameter `undefined` unless a default applies. Extra arguments are allowed. A rest parameter can collect them.

**Question.** What does each call return?

~~~js
function describe(name, role = 'guest', ...tags) {
  return { name, role, tags }
}

describe('Ada')
describe('Ada', undefined, 'new')
describe('Ada', null, 'new', 'staff')
~~~

<!-- slide -->

## Solution for defaults and rest

~~~js
describe('Ada')
// { name: 'Ada', role: 'guest', tags: [] }
describe('Ada', undefined, 'new')
// { name: 'Ada', role: 'guest', tags: ['new'] }
describe('Ada', null, 'new', 'staff')
// { name: 'Ada', role: null, tags: ['new', 'staff'] }
~~~

Omission and explicit `undefined` both **trigger the default**. `null` is passed through. The rest parameter must come last. It collects the remaining arguments into an array, even when that array is empty.

<!-- slide -->

## How do rest and spread work together?

**Question.** Forward an array of drink orders to `order` as **separate arguments**. What would happen if you passed the array directly?

~~~js
function order(...drinks) {
  return drinks.length
}

const selection = ['tea', 'coffee']
~~~

<!-- slide -->

## Solution for forwarding arguments

~~~js
order(...selection) // 2
order(selection)    // 1
~~~

**Spread** at the call site expands the iterable into separate arguments. **Rest** in the function signature collects those arguments into an array. Without spread, `selection` occupies one argument slot, so `drinks` contains one element, the original array.

<!-- slide -->

## How can a function count the arguments it received?

~~~js
function inspect(first, second = 0, ...rest) {
  return [inspect.length, arguments.length, rest.length]
}

inspect('a', 'b', 'c') // [1, 3, 1]
~~~

`inspect.length` counts declared parameters **before the first default** and excludes rest. `arguments.length` counts all values supplied to this call. `rest.length` counts only the values after the named parameters.

Ordinary functions have an array-like `arguments` object. Arrow functions have no `arguments` object of their own. Use a rest parameter when an arrow needs to collect inputs.

<!-- slide -->

## When is an options object clearer?

`fetchUsers({ limit: 20, includeInactive: true })` shows what each value means at the call site. The object is one argument. The function can destructure it into named bindings and provide defaults.

~~~js
function fetchUsers({ limit = 10, includeInactive = false } = {}) {
  // Use limit and includeInactive to build the request.
}
~~~

The outer `= {}` lets callers **omit the argument**. The inner defaults apply to omitted or undefined properties. If the caller passes `null` as the entire argument, destructuring throws a `TypeError`. [JavaScript values, references, and immutability](/categories/javascript/pass-by-value-and-reference)
