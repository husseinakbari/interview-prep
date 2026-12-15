# JavaScript execution, call stack, and event loop

A **JavaScript engine** runs JavaScript and manages its memory. The **call stack** tracks the function calls currently in progress. That makes it useful for tracing errors, understanding recursion, and explaining why synchronous work can block a page.

<!-- slide -->

## What happens between source code and execution?

1. The engine **parses source code** and builds an internal representation.
2. Engines such as V8 can compile it to bytecode and begin executing it in an interpreter.
3. As code runs, the engine gathers information such as the kinds of values a function receives. It can compile frequently executed code to faster machine code and switch to a less specialized version if its assumptions fail.

ECMAScript defines observable behavior. Engines choose their own compilation and optimization strategies. [V8 on its execution tiers](https://v8.dev/blog/maglev)

<!-- slide -->

## What does the stack track?

A call **pushes a frame** that tracks the active invocation, including its arguments, local execution state, and where control should return. Returning pops that frame and resumes the caller. A thrown exception can unwind several frames before reaching a handler.

The heap is managed memory where objects and functions can outlive the call that created them. Engines can optimize the physical storage of values, so the stack and heap are best used as a model for reasoning about execution and lifetime. [Related deck on garbage collection and memory leaks](/categories/javascript/garbage-collection-and-memory-leaks)

<!-- slide -->

## Which calls are active when the exception is thrown?

Run this in a browser or Node.js. Predict the output and list the application functions **on the stack** when the error is created.

~~~js
function parseCount() {
  throw new Error('invalid count')
}

function render() {
  parseCount()
  console.log('rendered')
}

try {
  render()
} catch (error) {
  console.log(error.message)
}
~~~

<!-- slide -->

## The exception unwinds both calls

The only output is `invalid count`. At the throw, `parseCount` is above `render` on the stack. The exception exits both functions and reaches the outer `catch`. The `rendered` log is skipped.

Each recursive call also adds a frame in typical browser code. Deep enough recursion can **exhaust the stack**, even with a base case. An iterative traversal with an explicit array of pending nodes keeps call depth bounded. [MDN on too much recursion](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Too_much_recursion)

<!-- slide -->

## Why can a long call delay rendering and timers?

The browser hosts the engine and **schedules work** such as timer callbacks, user input, and rendering. While synchronous JavaScript occupies the page’s main thread, callbacks and rendering on that thread have to wait. A timer becoming eligible leaves its callback queued for a later task.

A suspended async function can resume in a promise reaction after its current synchronous execution yields. Which runs first if a timer is also ready?

<!-- slide -->

## Tasks and microtasks

- **Synchronous JavaScript** runs on the call stack.
- Timer callbacks are queued as tasks once their delay has elapsed.
- Promise reactions and callbacks passed to `queueMicrotask` are microtasks.
- After a task finishes, the browser drains the microtask queue before starting the next task.

<!-- slide -->

## Predict the output

```js
console.log('A')
setTimeout(() => console.log('B'), 0)
Promise.resolve().then(() => console.log('C'))
console.log('D')
```

<!-- slide -->

## Why does the timer run last?

**A, D, C, B.** The current script completes, the promise reaction runs, and then the timer callback runs.

<!-- slide -->

## Can microtasks delay a repaint?

A progress indicator updates once per batch. Each batch schedules the next one with `queueMicrotask`. Why might the browser show only the final value?

~~~js
let remaining = 1000
function batch() {
  remaining -= 1
  progress.value = 1000 - remaining
  if (remaining > 0) queueMicrotask(batch)
}
batch()
~~~

The browser drains newly queued microtasks in the **same checkpoint**. Scheduling the next batch as a task gives it a chance to paint and handle input between batches.
