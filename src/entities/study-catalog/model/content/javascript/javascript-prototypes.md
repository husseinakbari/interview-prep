# JavaScript prototypes and inheritance

A **prototype** is an object that another object can fall back to when looking up a property. A prototype can have a prototype of its own, forming a chain that ends at `null`. That is how arrays find methods such as `map` and how class instances share methods.

<!-- slide -->

## What happens when two objects have the same property?

**Question.** Predict the three log lines. Which object **owns** `theme` at each step?

~~~js
const defaults = { theme: 'light' }
const settings = Object.create(defaults)

console.log(settings.theme, Object.hasOwn(settings, 'theme'))
settings.theme = 'dark'
console.log(settings.theme, defaults.theme)
delete settings.theme
console.log(settings.theme, 'theme' in settings)
~~~

<!-- slide -->

## Solution for the inherited setting

1. **light, false**. The first read finds `theme` on `defaults`.
2. **dark, light**. Since the inherited data property is writable, assignment creates an own property on `settings`. It shadows the inherited value.
3. **light, true**. Deleting the own property exposes the inherited value again. The `in` operator checks the entire chain. `Object.hasOwn` checks only the object itself.

If lookup reaches the end of the chain without a match, it returns `undefined`. An inherited setter can handle an assignment instead of creating an own property.

<!-- slide -->

## What does new link together?

With an **ordinary constructor** like `User`, `new User()` creates an object whose prototype is `User.prototype` and calls `User` with that object as `this`. If the constructor explicitly returns an object, that object becomes the result.

`User.prototype` is a property of the constructor used for instances. `Object.getPrototypeOf(User)` inspects the constructor function's own prototype link. For an ordinary function declaration, that link points to `Function.prototype`. Prefer `Object.getPrototypeOf` to the legacy `__proto__` accessor.

<!-- slide -->

## Where do class methods live?

**Question.** Which properties are owned by `ada`? Do the instances **share** `greet`, and what does `ada.greet()` return?

~~~js
class User {
  constructor(name) { this.name = name }
  greet() { return `Hi, ${this.name}` }
}

const ada = new User('Ada')
const grace = new User('Grace')
~~~

<!-- slide -->

## Solution for the two instances

~~~js
Object.getPrototypeOf(ada) === User.prototype // true
Object.hasOwn(ada, 'name')                    // true
Object.hasOwn(ada, 'greet')                   // false
ada.greet === grace.greet                     // true
ada.greet()                                  // 'Hi, Ada'
~~~

Each instance gets its own `name`. The two instances **inherit the same method** from `User.prototype`. Calling it through `ada` gives it `ada` as `this`. An arrow function in an instance field would create a function for each instance. [The JavaScript this keyword](/categories/javascript/this-keyword)

<!-- slide -->

## How does extends connect two classes?

For `class Admin extends User`, the **instance chain** runs from an admin object through `Admin.prototype` to `User.prototype`. An override on `Admin.prototype` is found first. Inside that override, `super.greet()` looks up the parent method and calls it with the current instance as `this`.

The constructors also form a chain. `Object.getPrototypeOf(Admin) === User`, so `Admin` can inherit static members from `User`.

<!-- slide -->

## Can an object pass instanceof without running a constructor?

**Question.** Continue with the same `User` class. Predict both results.

~~~js
const shell = Object.create(User.prototype)
console.log(shell instanceof User)
console.log(Object.hasOwn(shell, 'name'))
~~~

<!-- slide -->

## Solution for the uninitialized instance

The results are **true** and **false**. By default, `instanceof` checks whether the constructor's `prototype` appears in the object's chain. `Object.create` sets that link directly, so the constructor body never assigns `name`.

Constructors from different windows or iframes can have different prototype objects. Use `Array.isArray(value)` to check for arrays across those boundaries. [MDN on the prototype chain](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain)
