# The JavaScript this keyword

`this` often gives a function access to the object it is operating on. For ordinary functions, start with **how the function is called**. Arrow functions get `this` from their **enclosing context**. These rules explain why a method can work when called directly and lose its receiver when passed as a callback.

<!-- slide -->

## What sets `this` in a method call?

**Question.** Run this as an ES module or with **strict mode** enabled. What do the three calls return?

~~~js
const account = {
  id: 'A',
  readId() { return this?.id },
}
const detached = account.readId
const other = { id: 'B', readId: detached }

console.log(account.readId(), detached(), other.readId())
~~~

<!-- slide -->

## Solution for the three calls

The output is **A, undefined, B**. In `account.readId()` and `other.readId()`, the object before the method is the receiver. Both properties refer to the same function. The bare call `detached()` gives a strict function an undefined receiver.

Destructuring a method or passing it as a bare callback also extracts the function. With `return this.id`, the bare strict call would throw a `TypeError`.

The same receiver rule applies to inherited methods. In `child.readId()`, `this` is `child` even when the method is defined on its prototype.

<!-- slide -->

## What changes in strict mode?

- In a strict ordinary function, a **bare call** gives `this` the value `undefined`. An explicit receiver is used as supplied, including `null` or a primitive.
- A non-strict ordinary function replaces an undefined or null receiver with its global object and boxes primitive receivers. Strictness comes from the function's code. ES modules and class bodies are always strict.
- At the top level, `this` is `undefined` in an ES module and `window` in a classic browser script, even if the script uses strict mode.

<!-- slide -->

## Which arrow reads the object?

**Question.** Run this as an ES module. What do the two calls return?

~~~js
const team = {
  name: 'Design',
  read: () => this?.name,
  labels() {
    return [1, 2].map(n => `${this.name} ${n}`)
  },
}

console.log(team.read(), team.labels())
~~~

<!-- slide -->

## Solution for the arrows

`team.read()` returns **undefined**. The property initializer's arrow uses the module's `this`. An object literal creates no `this` binding.

`team.labels()` returns **['Design 1', 'Design 2']**. The ordinary method receives `team`, and the arrow passed to `map` captures the method's `this`.

Calling an arrow through `call`, `apply`, or `bind` leaves its lexical `this` in place. These methods can still supply arguments.

<!-- slide -->

## When do you use call or apply?

**Question.** Reuse `format` for `user` with the arguments `'Hi'` and `'!'`. How would you call it with **individual arguments** and with an **array of arguments**?

~~~js
const user = { name: 'Ada' }
function format(prefix, suffix) {
  return `${prefix} ${this.name}${suffix}`
}
const args = ['Hi', '!']
~~~

<!-- slide -->

## Solution for explicit calls

~~~js
console.log(format.call(user, 'Hi', '!')) // Hi Ada!
console.log(format.apply(user, args))    // Hi Ada!
~~~

Both invoke `format` **immediately** with `user` as `this`. `call` takes arguments individually. `apply` takes an array or array-like object. With an iterable such as an array, `format.call(user, ...args)` also works.

<!-- slide -->

## What does bind return?

**Question.** Continue the previous example. Which name appears when the **bound function** is called through another object? What happens to the prefilled argument?

~~~js
const greet = format.bind(user, 'Hi')
const other = { name: 'Grace', greet }
console.log(other.greet('?')) // Predict the output
~~~

<!-- slide -->

## Solution for the bound function

The output is **Hi Ada?**. `bind` returns a new function that keeps `user` as its receiver for ordinary calls. It prepends `'Hi'` to the arguments supplied later.

`greet.call(other, '?')` also returns **Hi Ada?**. A second `bind` can add arguments, while the first bound receiver still applies.

<!-- slide -->

## What wins when you use new?

For a base constructor, `new` **creates an instance** and supplies it as `this`. An explicitly returned object can replace the result. Calling a bound constructor with `new` uses the new instance as `this` and still prepends bound arguments.

~~~js
function Person(name) { this.name = name }
const placeholder = { name: 'Unused' }
const BoundPerson = Person.bind(placeholder, 'Ada')
const person = new BoundPerson()

console.log(person.name, placeholder.name) // Ada Unused
~~~

Arrow functions have no constructor behavior. `new` with an arrow throws a `TypeError`.

<!-- slide -->

## How do you keep a class method's receiver?

**Question.** You want a button to increment `counter.count` on each click and to **remove the listener** later. What happens if you pass `counter.increment` directly to `addEventListener`?

~~~js
class Counter {
  count = 0
  increment() { this.count += 1 }
}
const counter = new Counter()
~~~

<!-- slide -->

## Solution for the button listener

~~~js
const button = document.querySelector('#increment')
const onClick = counter.increment.bind(counter)
button.addEventListener('click', onClick)
// At teardown
button.removeEventListener('click', onClick)
~~~

With an existing `#increment` button, one click before teardown makes `counter.count` **1**. The browser supplies the button as `this` to an unbound ordinary listener, so passing the method directly leaves the counter at **0**. Save the bound function because removal needs the same callback reference.

A wrapper like `() => counter.increment()` works too. A class field such as `increment = () => { this.count += 1 }` captures the instance and creates a function per instance.

<!-- slide -->

## How do you reason about an unfamiliar call?

1. For an arrow, find the **enclosing** `this`.
2. For a constructor call, follow the constructor's `this` rules.
3. For a bound function called normally, use the stored receiver. For `call` or `apply` on an unbound ordinary function, use the supplied receiver.
4. For `obj.method()`, use `obj`. For a callback, check how the receiving API invokes it. For example, `items.map(fn, receiver)` passes a `thisArg` to an ordinary callback.
5. For a bare ordinary call, check whether the function is strict.

[MDN reference for `this`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this)
