# CSS transitions and transforms

`transform` **moves, rotates, scales, or skews** an element. `transition` controls how a CSS property changes over time. Use them together when an element should move smoothly between two states, such as a button rising on hover.

<!-- slide -->

## What does each property control?

| Property | What you specify | Example |
| --- | --- | --- |
| `transform` | The element’s **visual geometry** | `translateY(-4px)` shifts it upward |
| `transition` | Which value changes should animate and how long they take | `background-color 200ms ease` smooths a color change |

A transform can apply immediately. A transition starts when a property with compatible values changes, such as when a class or pseudo-class changes its computed style.

<!-- slide -->

## How do you read a transition?

~~~css
.button {
  transition: transform 180ms ease-out, background-color 240ms linear;
}
~~~

Each entry names the property, **duration**, and **timing function**. An optional second time sets a delay. The easing curve controls how quickly the value changes during the duration.

Put the transition on the base rule when entering and leaving a state should both animate. Name the properties you intend to animate so future style changes behave predictably.

[MDN transition reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition)

<!-- slide -->

## How do transform functions affect the element?

- `translate()` shifts it, `rotate()` turns it, `scale()` **resizes it visually**, and `skew()` slants it.
- `transform-origin` sets the pivot for operations such as rotation and scaling. For a typical HTML box, it defaults to the center.
- Function order matters. `translateX(20px) rotate(90deg)` rotates around the pivot and then shifts right in the parent’s coordinate space. Reversing the list rotates the translation vector too.

The element keeps its original space in normal flow. A scaled card can overlap its neighbors. A non-`none` transform also creates a stacking context and can make fixed-position descendants use that element as their containing block.

[MDN transform reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transform)

<!-- slide -->

## Practice predicting hover behavior

Apply this CSS to a native `<button class="lift">Save</button>`. In a modern browser with pointer hover, what happens when the pointer enters and leaves? Which declaration would you move so **both directions** animate?

~~~css
.lift:hover {
  transform: translateY(-4px);
  transition: transform 160ms ease-out;
}
~~~

<!-- slide -->

## Solution for the hover transition

The button rises over 160 ms on hover. On exit, the hover rule stops applying, so the button **snaps back**. The browser uses the transition settings of the destination state.

~~~css
.lift {
  transition: transform 160ms ease-out;
}

.lift:hover,
.lift:focus-visible {
  transform: translateY(-4px);
}

@media (prefers-reduced-motion: reduce) {
  .lift {
    transition-duration: 0s;
  }
}
~~~

With the same button, hover or visible keyboard focus lifts it. When neither state applies, it returns smoothly. The reduced-motion rule makes both state changes immediate.

<!-- slide -->

## Practice choosing a property to transition

A sidebar should slide over the page **without moving** the article beside it. In another design, the sidebar grows and the article’s text should wrap into the remaining width as it opens. Which CSS property would you animate for each design?

<!-- slide -->

## Solution for the two sidebar designs

For the **overlay**, transition `transform` from `translateX(-100%)` to `translateX(0)`. The sidebar moves visually without changing the article’s layout. The browser may handle the movement through compositing when it can reuse the sidebar’s pixels.

For the sidebar in normal flow, transition an explicit size such as `width` in a layout that allocates the remaining space to the article. Its changing width makes text wrap as it opens. Expect **layout work** during the transition and check the interaction in the browser’s Performance panel.

[Browser rendering phases and CSS triggers](/categories/performance/browser-rendering-phases)
