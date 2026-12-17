# JavaScript garbage collection and memory leaks

Garbage collection reclaims memory for objects the runtime can **no longer reach**. A common frontend memory leak occurs when a long-lived reference keeps data reachable after the feature that needed it has gone away.

<!-- slide -->

## How does the collector decide what can go?

Think of objects as a graph connected by references. The collector starts with **roots**, such as global objects and references from active calls. It follows references to mark reachable objects. Objects outside the reachable graph are eligible for collection, including cycles whose only references are to each other.

Engines choose when to collect. V8 also uses generations to collect many short-lived objects cheaply and does some collector work incrementally or concurrently to reduce pauses. [MDN on memory management](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management) · [V8 garbage collection](https://v8.dev/blog/trash-talk)

<!-- slide -->

## What tends to retain data in a frontend app?

| Retainer | Example fix |
| --- | --- |
| **Listener or subscription** on a long-lived object | Unsubscribe when the view is disposed. |
| Repeating timer whose callback captures view data | Call `clearInterval` during cleanup. |
| Module-level cache that grows with each unique key | Bound it by size or expire entries. |
| Stored reference to a removed DOM subtree | Drop the reference when the subtree is disposed. |

A closure can retain data it captures as long as the callback stays reachable. A `WeakMap` is useful when metadata should follow an object key’s lifetime. Use explicit cleanup for subscriptions and timers.

<!-- slide -->

## Why does the view keep receiving updates?

In a modern browser or Node.js, run this code. What prints, and what keeps the **view data reachable**? Assume `updates` lives for the entire app session.

~~~js
const updates = new EventTarget()

function mount(name) {
  updates.addEventListener('refresh', () => console.log(name))
}

mount('old view')
// The old view is removed from the UI here.
mount('new view')
updates.dispatchEvent(new Event('refresh'))
~~~

<!-- slide -->

## Remove the listener when the view is disposed

The original prints `old view` and then `new view`. The **long-lived event target** holds both listeners, and each listener captures its view name. Replace `mount` and the calls with the following code, keeping the same `updates` declaration.

~~~js
function mount(name) {
  const onRefresh = () => console.log(name)
  updates.addEventListener('refresh', onRefresh)
  return () => updates.removeEventListener('refresh', onRefresh)
}

{
  const unmountOldView = mount('old view')
  unmountOldView()
}

mount('new view')
updates.dispatchEvent(new Event('refresh'))
~~~

Only `new view` prints. Cleanup removes the event target’s reference to the old callback. The block keeps the cleanup function local to the example. In an app, release any saved cleanup function after calling it so it cannot retain the old callback and its data.

<!-- slide -->

## How would you confirm a leak in DevTools?

1. In Chrome’s Memory panel, take a baseline heap snapshot after the page settles.
2. Repeat a cycle such as opening and closing a panel several times. Return to the same UI state and take another snapshot.
3. Compare snapshots for instances that accumulate across cycles. Select a retained object and follow its **Retainers** path back toward a root.
4. Fix the reference and repeat the same cycle. The count of obsolete instances should stop growing.

Short-term heap growth can reflect normal allocation or a cache warming up. Repeated retention after returning to the same state gives you a stronger signal. [Chrome DevTools memory guide](https://developer.chrome.com/docs/devtools/memory-problems)

<!-- slide -->

## Which reference should you fix?

**Question.** Closing a modal removes its **DOM subtree**. After opening and closing it ten times, a heap snapshot shows ten detached subtrees. Each is retained by a document listener whose callback captures the modal element. What would you change and measure?

**Answer.** Remove each modal’s document listener when it closes. Then repeat the cycle and compare the number of retained detached subtrees. Removing the listener breaks the path through the document. Once any other references are gone, the closed modal can be collected. [Related deck on the JavaScript engine and call stack](/categories/javascript/javascript-engine-and-call-stack)

<!-- slide -->

## Can a removed button stay in memory?

**Question.** Run this in a browser module after the page loads. Assume the app keeps `clicks` for the whole session. What prints, and can the browser reclaim the button after `remove()`?

~~~js
const clicks = new Map()
function showButton() {
  const button = document.createElement('button')
  document.body.append(button)
  clicks.set(button, 1)
  console.log(clicks.get(button))
  button.remove()
}
showButton()
~~~

<!-- slide -->

## Follow the reference from the map

The code logs **1**. Removing the button detaches it from the document. The reachable Map still holds a **strong reference** to the button as a key.

If you only look up counts for buttons you already have, change the first line to `const clicks = new WeakMap()`. It still logs `1`. Once the function returns, the button can be collected if no other strong references remain.

If you need to **iterate over the counts**, keep the Map and call `clicks.delete(button)` during cleanup. A WeakMap cannot release a button that another part of the app still retains.

[Set, Map, and WeakMap](/categories/javascript/set-and-map)
