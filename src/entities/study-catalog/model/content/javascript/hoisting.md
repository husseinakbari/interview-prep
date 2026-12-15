# JavaScript hoisting

Hoisting describes how JavaScript sets up declarations **before executing** the statements in a scope. A binding can already hold a value, start as `undefined`, or exist in an uninitialized state.

To predict what an early read or call will do, find the binding in the nearest scope and check how that declaration is initialized. [MDN glossary on hoisting](https://developer.mozilla.org/en-US/docs/Glossary/Hoisting)

<!-- slide -->

## What is available before the declaration runs?

| Declaration | What happens when read early? |
| --- | --- |
| `var count = 3` | `undefined`. The **assignment runs later**. |
| `function run() {}` | The function is **already callable** in its scope. |
| `let count = 3` or `const count = 3` | `ReferenceError` until the declaration initializes the binding. |
| `class Task {}` | `ReferenceError` until class evaluation initializes the binding. |
| `const run = () => {}` | `ReferenceError`. The binding follows the rules for `const`. |
| `var run = function () {}` | `undefined`. Calling it at this point throws `TypeError`. |

<!-- slide -->

## Which scope owns the binding?

- Inside a function, `var` **belongs to the function** even if the declaration appears inside an `if` block. At the top level, it belongs to the module or the classic script’s global scope.
- `let`, `const`, and `class` belong to their enclosing block, function body, or top-level scope.
- In strict code and ES modules, a function declared inside a block is scoped to that block and callable throughout it. Legacy non-strict browser scripts can give block-level function declarations extra behavior.

[MDN scope guide](https://developer.mozilla.org/en-US/docs/Glossary/Scope) · [Block-level function declarations](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function#block-level_function_declaration)

<!-- slide -->

## What do these reads and calls produce?

Run this in a modern browser module or a Node.js ES module. Do the **final two declarations** execute?

~~~js
function demo() {
  console.log(count)
  console.log(label())
  run()

  var count = 3
  var run = () => 'ready'

  function label() {
    return 'ready'
  }
}

demo()
~~~

<!-- slide -->

## The third statement throws

1. The first log prints `undefined`. Entering `demo` initializes the `count` binding to `undefined`.
2. The second log prints `ready`. The function declaration initializes `label` before the body runs.
3. `run()` throws `TypeError`. The `run` binding still holds `undefined`.

The **exception ends the call** before either `var` initializer runs. Changing `var run` to `const run` would make the early call throw `ReferenceError` while resolving `run`.

<!-- slide -->

## Why can a later declaration shadow an outer value?

What does this print in a browser or Node.js ES module?

~~~js
const status = 'outer'

{
  console.log(typeof status)
  let status = 'inner'
}
~~~

<!-- slide -->

## The inner binding is in its temporal dead zone

The block’s `status` binding exists when execution enters the block. The early read resolves to that binding and throws `ReferenceError` before anything is logged. Its **temporal dead zone (TDZ)** lasts until the `let` declaration initializes it.

`typeof` returns the string `'undefined'` for an identifier with no binding. For a binding in the TDZ, `typeof` throws. `let value` initializes `value` to `undefined` when the declaration runs. [MDN on the TDZ](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let#temporal_dead_zone_tdz)

<!-- slide -->

## What if a callback refers to a later declaration?

This prints `3` in a browser or Node.js ES module because the arrow body reads `count` only when `readCount()` executes. Move the call above the `const count` line and it throws `ReferenceError`.

~~~js
const readCount = () => count
const count = 3
console.log(readCount())
~~~

Default parameters also depend on when the read occurs. `function pick(first = second, second = 2) {}` throws `ReferenceError` on `pick()` because parameter defaults run **left to right** and `second` is still uninitialized. [MDN on default parameters](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters)

<!-- slide -->

## How do static imports behave?

ES modules **link static imports** before evaluating the module body. Each import is a live binding to an export. Reads see the exporting module’s current value, and the importing module cannot reassign the import.

In a dependency cycle, an early top-level read of an imported `let`, `const`, or class can throw `ReferenceError` if its exporter has yet to initialize it. Deferring the read until after both modules finish evaluation can resolve that ordering problem. [MDN on cyclic imports](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules#cyclic_imports)

<!-- slide -->

## How do you answer a hoisting question?

1. Resolve the name to the **nearest binding**. Check for an inner declaration even when it appears later in the block.
2. Identify the declaration. Determine whether the binding starts as a function, starts as `undefined`, or waits for initialization.
3. Trace the actual read or call. Reading an uninitialized binding throws `ReferenceError`. Calling an initialized value such as `undefined` throws `TypeError`.

Check for syntax errors first. For example, two `let` declarations for the same name in one block produce a `SyntaxError` before any statements run. [MDN on redeclarations](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let#redeclarations)
