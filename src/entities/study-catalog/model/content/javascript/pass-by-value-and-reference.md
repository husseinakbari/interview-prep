# JavaScript values and references

JavaScript passes every argument by value. For an object, the copied value is a reference to the same object. This explains why a function can mutate an object the caller can see, while reassigning a parameter only changes its local binding.

<!-- slide -->

## Predict the caller's values

~~~js
function update(count, user) {
  count += 1
  user.name = 'Grace'
  user = { name: 'Lin' }
}

let count = 0
const user = { name: 'Ada' }
update(count, user)
console.log(count, user.name)
~~~

What does this log? Which line could the caller observe?

<!-- slide -->

## Solution for the function call

It logs **0 Grace**. The local `count` starts with a copy of the number. The local `user` starts with a copy of the reference to the caller's object. The property assignment mutates that shared object, and the final assignment points the local parameter at a different object.

If asked whether JavaScript passes objects by reference, explain how mutation and reassignment behave.

<!-- slide -->

## When do two objects compare as equal?

~~~js
const user = { name: 'Ada' }
const alias = user
const copy = { ...user }

console.log(Object.is(user, alias))   // true
console.log(Object.is(user, copy))    // false
console.log(Object.is(user.name, copy.name)) // true
~~~

For objects, arrays, and functions, `Object.is` tests identity. For strings like these names, it compares their values. React uses `Object.is` to compare each prop or dependency in its default memoization checks.

<!-- slide -->

## What does a shallow copy share?

**Question.** Does changing `copy.address.city` also change `original.address.city`?

~~~js
const original = { address: { city: 'Paris' } }
const copy = { ...original }
copy.address.city = 'Rome'
~~~

**Solution.** Yes. The spread creates a new outer object and copies the reference to `address`. To preserve the original, copy the changed level too, as in `{ ...original, address: { ...original.address, city: 'Rome' } }`.

[Related deck on React memoization](/categories/react/react-memoization)
