# The event loop

How the browser schedules synchronous code, promise callbacks, and timers.

<!-- slide -->

## Tasks and microtasks

- Synchronous JavaScript runs on the call stack.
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

**A, D, C, B.** The current script completes, the promise reaction runs, and then the timer callback runs.

<!-- slide -->

## Practice explaining it

Why can a long chain of microtasks delay both a timer and a repaint?

Explain that the browser drains the microtask queue, including microtasks added during the checkpoint, before it moves on.
