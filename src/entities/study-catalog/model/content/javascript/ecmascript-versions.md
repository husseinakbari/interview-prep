# JavaScript versions from ES5 onward

ECMAScript is the **language standard** that JavaScript engines implement. ES5 is the fifth edition, published in 2009. ES6 is the sixth edition, also called ES2015. The next editions are ES2016, ES2017, and so on. [ECMAScript edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

<!-- slide -->

## What did ES5 and ES6 introduce?

| Edition | Features you still use |
| --- | --- |
| **ES5 (2009)** | Strict mode, `JSON.parse`, `JSON.stringify`, array methods such as `map`, `filter`, and `reduce` |
| **ES6 / ES2015** | `let` and `const`, arrow functions, template literals, destructuring, classes, modules, promises, `Map` and `Set` |

Promises arrived in ES2015. `async` and `await` arrived in ES2017 and build on promises.

<!-- slide -->

## The next five editions

| Edition | Selected additions |
| --- | --- |
| **ES2016** | `Array.prototype.includes()`, exponentiation (`**`) |
| **ES2017** | `async` / `await`, `Object.entries()`, `Object.values()` |
| **ES2018** | Object rest and spread, `Promise.prototype.finally()` |
| **ES2019** | `Array.prototype.flat()`, `Object.fromEntries()` |
| **ES2020** | Optional chaining (`?.`), nullish coalescing (`??`), dynamic `import()`, `BigInt` |

<!-- slide -->

## Newer features you may see in projects

| Edition | Selected additions |
| --- | --- |
| **ES2021** | `Promise.any()`, `String.prototype.replaceAll()` |
| **ES2022** | Public and private class fields, top-level `await` in modules, `.at()` |
| **ES2023** | `toSorted()`, `toReversed()`, `findLast()` |
| **ES2024** | `Object.groupBy()`, `Map.groupBy()`, `Promise.withResolvers()` |
| **ES2025** | Iterator helpers, `RegExp.escape()` |

The standard continues to publish yearly editions. The published edition and browser availability follow separate timelines. [Current ECMA-262 draft](https://tc39.es/ecma262/)

<!-- slide -->

## Practice modernizing an older expression

**Question.** An API may omit `settings`, but a volume of `0` means **muted**. How can you read the volume safely and use `50` as the default only when it is missing?

<!-- slide -->

## Solution with ES2020

~~~js
function getVolume(settings) {
  return settings?.volume ?? 50
}

console.log(getVolume(undefined))      // 50
console.log(getVolume({ volume: 0 }))   // 0
~~~

`?.` returns `undefined` when `settings` is **nullish**. `??` uses its **fallback** for `null` or `undefined`. Using `|| 50` would also replace the valid value `0`.

<!-- slide -->

## Practice sorting a list without mutating it

**Question.** A React component receives `scores = [3, 1, 2]` as a prop. How can it display a sorted list and preserve the original array?

~~~js
const scores = [3, 1, 2]
const sorted = scores.toSorted((a, b) => a - b)

console.log(sorted) // [1, 2, 3]
console.log(scores) // [3, 1, 2]
~~~

ES2023's `toSorted()` returns a **new sorted array**. For runtimes without it, `[...scores].sort((a, b) => a - b)` sorts a copy.

<!-- slide -->

## What does a JavaScript build target control?

A bundler or transpiler can lower some newer syntax for **older targets**. For example, it can rewrite optional chaining. Built-in methods such as `toSorted()` need native runtime support, a polyfill, or an alternative implementation.

Browser APIs such as `fetch()` and `localStorage` have their own compatibility tables. When an interviewer asks whether code will run in an older environment, check the language syntax, built-in methods, and platform APIs it uses.

[Related deck on JavaScript bundlers](/categories/git/javascript-bundlers)
