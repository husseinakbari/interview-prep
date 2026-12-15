# Event delegation, bubbling, and capturing

DOM events travel along a **path**. Learn which listeners run during a click, how one listener can handle a whole list, and when to stop propagation or cancel a browser action.

<!-- slide -->

## How does a click travel?

For a click on a button inside a list, the event follows three phases.

1. **Capture** goes down the ancestors toward the button. Register a capture listener with `{ capture: true }`.
2. **Target** runs the button's listeners. Its capture listeners run before its other listeners.
3. **Bubble** goes back up through the ancestors for events that bubble. The default `addEventListener` option listens during this phase on ancestors.

Think of the path as `document → list → button → list → document`.

<!-- slide -->

## Predict the listener order

Assume a button is inside `#list`. What logs when the **button is clicked**?

~~~js
const list = document.querySelector('#list')
const button = list.querySelector('button')

list.addEventListener('click', () => console.log('list bubble'))
button.addEventListener('click', () => console.log('button'))
list.addEventListener('click', () => console.log('list capture'), {
  capture: true,
})

button.click()
~~~

<!-- slide -->

## Solution for listener order

**list capture → button → list bubble**

The capture listener on the list runs on the way down, even though it was registered last. Then the button's listener runs at the target. The click bubbles back to the list and runs its bubble listener.

In the list's listeners, `event.target` is the button and `event.currentTarget` is the list. If the user clicks a span inside the button, `target` is the span and `currentTarget` is still the list.

<!-- slide -->

## Delegate clicks in a dynamic list

**Question.** A list can add rows **after page load**. Each row has a remove button that can contain an icon or a span. How can one listener on the list remove the correct row?

<!-- slide -->

## Solution for the dynamic list

Assume `#list` contains rows marked `data-item` with buttons marked `data-remove`.

~~~js
const list = document.querySelector('#list')

list.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return

  const button = event.target.closest('button[data-remove]')
  if (!button || !list.contains(button)) return

  const row = button.closest('[data-item]')
  if (row && list.contains(row)) row.remove()
})
~~~

`closest()` finds the button even when its icon was clicked. The **containment checks** keep the action within the list. New rows work as soon as they're inserted because their **clicks bubble** to the existing listener.

<!-- slide -->

## Stop propagation or cancel the default?

| Method | Effect |
| --- | --- |
| `stopPropagation()` | Stops the event from **moving further along its path**. Other listeners for the current phase on the same element can still run. |
| `stopImmediatePropagation()` | Also stops **remaining listeners** on the current element. |
| `preventDefault()` | Cancels a **cancelable browser action** when called from a non-passive listener. The event can still propagate. |

<!-- slide -->

## What happens when you click the link?

Assume `#card` contains an **ordinary link** with `href="/details"`. Predict whether the card logs the click and whether the browser follows the link. Then swap the method on the marked line and predict again.

~~~js
const card = document.querySelector('#card')
const link = card.querySelector('a')

card.addEventListener('click', () => console.log('card clicked'))
link.addEventListener('click', (event) => {
  event.preventDefault() // Try event.stopPropagation() here instead.
})
~~~

<!-- slide -->

## Solution for the link click

| Method called by the link | Does the card log the click? | Does the browser follow the link? |
| --- | --- | --- |
| `preventDefault()` | Yes | No |
| `stopPropagation()` | No | Yes |
| Both methods | No | No |

Following the link is a **browser default action**. The card's listener depends on the **event bubbling** to the card. A capture listener on the card would already have run before either method is called at the link.

<!-- slide -->

## Can you delegate focus?

**Question.** How would you log focus changes for inputs added inside a form?

**Solution.** Listen for the **bubbling** `focusin` event on the form, or listen for `focus` with `{ capture: true }`. A default listener for `focus` on the form only runs for focus targeted at the form itself because `focus` stays out of the bubble phase.

~~~js
const form = document.querySelector('form')

form.addEventListener('focusin', (event) => {
  if (event.target instanceof HTMLInputElement) {
    console.log(event.target.name)
  }
})
~~~

Focusing an input named `email` logs `email`. The same listener handles inputs added later.
