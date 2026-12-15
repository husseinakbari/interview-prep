# JavaScript scope and shadowing

Scope determines where a variable name can be used. JavaScript uses **lexical scope**. To resolve a name, it searches the current scope and then the scopes that enclose it in the source code. The closest matching declaration wins.

<!-- slide -->

## Which scope owns a declaration?

| Scope | Example |
| --- | --- |
| **Global** | A top-level declaration in a classic browser script can be visible to other classic scripts on the same page. |
| **Module** | An ES module's top-level declarations belong to that module. Export a binding to share it with another module. |
| **Function** | Parameters and local `var` declarations belong to the function, even when the `var` appears inside an `if`. |
| **Block** | `let`, `const`, and `class` can belong to a block such as an `if` body. A `catch` parameter is also local to its catch clause. |

[MDN scope glossary](https://developer.mozilla.org/en-US/docs/Glossary/Scope)

<!-- slide -->

## Is global scope the same as globalThis?

**Question.** What does this print in a fresh browser page as a **classic script**? What changes if the same source runs as an **ES module** in a fresh page?

~~~js
var appVersion = 2
const appName = 'Prepdesk'

console.log(appVersion, appName)
console.log(globalThis.appVersion, globalThis.appName)
~~~

<!-- slide -->

## Solution for script and module scope

| Environment | First log | Second log |
| --- | --- | --- |
| **Classic browser script** | `2 'Prepdesk'` | `2 undefined` |
| **ES module** | `2 'Prepdesk'` | `undefined undefined` |

In the script, both names are global bindings. The top-level `var` also creates a property on the global object. The top-level `const` is a lexical binding. In the module, both declarations stay in module scope.

[MDN global object glossary](https://developer.mozilla.org/en-US/docs/Glossary/Global_object) · [MDN var reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var)

<!-- slide -->

## What survives after an if block?

**Question.** Predict the two logs inside `preview`.

~~~js
function preview() {
  const label = 'outer'

  if (true) {
    var status = 'ready'
    const label = 'inner'
    console.log(label)
  }

  console.log(status, label)
}

preview()
~~~

<!-- slide -->

## Solution for block and function scope

The first log prints **inner**. The block's `label` shadows the outer `label` inside the block. The second log prints **ready outer**. The inner `label` is out of scope, and `status` still belongs to `preview`.

The nearest declaration also controls an early read. Reading the inner `label` before its declaration initializes it throws `ReferenceError` because that binding is in its temporal dead zone. [Related deck on hoisting](/categories/javascript/hoisting)

<!-- slide -->

## Does a function inherit its caller's scope?

**Question.** What does `run()` return, and what happens if you **call it twice**?

~~~js
function makeLabel() {
  let count = 0
  const label = 'draft'
  return () => `${label} ${++count}`
}

const nextLabel = makeLabel()

function run() {
  const label = 'published'
  return nextLabel()
}

console.log(run(), run())
~~~

<!-- slide -->

## Solution for the closure

The log prints **draft 1 draft 2**. The arrow was created inside `makeLabel`, so it resolves `label` and `count` there. The caller's `label` belongs to `run` and is outside the arrow's lexical scope.

A **closure** lets the function keep access to those bindings after `makeLabel` returns. It reads the current `count` each time. Calling `makeLabel()` again creates another counter with its own bindings. [MDN closures guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)

<!-- slide -->

## Why does let fix the loop callback?

**Question.** What does this log? How would you make each callback return its position?

~~~js
const callbacks = []
for (var index = 0; index < 3; index++) {
  callbacks.push(() => index)
}
console.log(callbacks.map((readIndex) => readIndex()))
~~~

**Solution.** It logs `[3, 3, 3]`. Every callback reads the **same binding** after the loop finishes. Use `let index` in the loop header to give each iteration its own binding. The same calls then return `[0, 1, 2]`.
