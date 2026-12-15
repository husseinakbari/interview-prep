# CSS Grid

Grid lays out direct children on **shared rows and columns**. Use it for card collections, forms, and page regions that need to line up across both dimensions.

<!-- slide -->

## What are tracks and grid lines?

**Tracks** are the rows and columns. The **lines** mark their boundaries. With three columns, `grid-column: 1 / 4` places an item across all three.

`grid-template-columns` and `grid-template-rows` define the explicit grid. Auto-placement fills available cells and can create implicit tracks. For example, extra cards can create rows whose size is controlled by `grid-auto-rows`.

<!-- slide -->

## How does Grid size its columns?

In a grid of definite width, **fixed tracks and gaps** take space first. Flexible tracks use `fr` units to share the remaining space, subject to their minimums.

A bare `1fr` has an automatic minimum. Long, unbreakable content can make one track wider than its neighbors. `minmax(0, 1fr)` lets that track shrink. Apply a wrapping or truncation rule when the content itself needs to fit.

<!-- slide -->

## Build a responsive card grid

Place two cards in a 700px-wide container with a **20px gap**. Each column should be at least 200px when the container can fit it. Let the occupied columns stretch when there are fewer cards than slots.

How would you do this without a media query? What happens at 700px and at 180px?

<!-- slide -->

## Solution for the responsive card grid

~~~css
.cards {
  display: grid;
  gap: 20px;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 200px), 1fr));
}
~~~

At **700px**, three 200px columns could fit. `auto-fit` collapses the unused column and its adjacent gap, so the two occupied columns grow to **340px** each. `auto-fill` would keep the empty column.

At **180px**, `min(100%, 200px)` lowers the minimum to 180px. Each card gets its own row in a single **180px** column.

<!-- slide -->

## Can placement change reading order?

**Question.** A dashboard uses `grid-auto-flow: dense` to fill holes between cards. What happens when a later card fits an earlier hole?

Grid can display that card before earlier cards visually. Reading and keyboard focus generally follow the **DOM order**. Use a meaningful DOM order and keep visual placement consistent with it when the sequence matters.

<!-- slide -->

## When is Flexbox a better fit?

A toolbar with a search field and a button group usually needs to **distribute space** along one axis. Flexbox gives each row or column that behavior. Use Grid when the alignment needs to carry across multiple rows and columns. [CSS Flexbox](/categories/css/flexbox)
