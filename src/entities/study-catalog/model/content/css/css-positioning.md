# CSS positioning

The `position` property controls where a box is **laid out** and how it moves during **scrolling**. For each value, ask whether the box keeps its space in normal flow and what its offsets are measured against.

<!-- slide -->

## What does each position value do?

| Value | In normal flow? | How it behaves |
| --- | --- | --- |
| `static` | Yes | Uses normal layout. Insets such as `top` have no effect. |
| `relative` | Yes | Insets shift the box from its normal position. Its original space stays reserved. |
| `absolute` | No | Insets place the box against its containing block. |
| `fixed` | No | Insets usually place the box against the **viewport**. |
| `sticky` | Yes | Insets set a threshold in the **nearest scroll container**. The box stays within its containing block. |

[MDN position reference](https://developer.mozilla.org/en-US/docs/Web/CSS/position)

<!-- slide -->

## Which box do absolute and fixed offsets use?

An absolute element uses the **nearest ancestor** that establishes an absolute positioning containing block. Setting `position: relative` on a parent is a common way to establish one. Without a qualifying ancestor, the element uses the initial containing block.

A fixed element usually uses the viewport. An ancestor with a non-`none` transform can establish a containing block for both absolute and fixed descendants. A fixed toolbar inside such an ancestor can move with it as the page scrolls. [MDN on containing blocks](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_display/Containing_block) · [Related deck on transforms](/categories/css/css-transitions-and-transforms)

<!-- slide -->

## Where does the badge land?

Place a badge 8 pixels from the **top and right edges** of its card. The card also sits inside an ancestor with `position: relative`. Which box should establish the badge’s containing block?

~~~html
<article class="card">
  <h2>Quarterly report</h2>
  <span class="badge">New</span>
</article>
~~~

<!-- slide -->

## Position the card to anchor its badge

~~~css
.card {
  position: relative;
  padding: 2rem 1rem 1rem;
}

.badge {
  position: absolute;
  top: 8px;
  right: 8px;
}
~~~

With the markup from the previous slide, the badge sits 8 pixels from the card’s top and right **padding edges**. The card is the nearest ancestor that establishes the containing block. The badge takes up **no space in normal flow**, so the top padding leaves room for a short label above the heading.

<!-- slide -->

## Why does a sticky header fail to stick?

A panel **scrolls independently** of the page, but its header scrolls out of view. The header has `position: sticky` and every inset is `auto`. What change makes it stick? What would you check if the problem persists?

<!-- slide -->

## Set a sticky inset and identify the scroll container

Put the header **directly inside the panel**, followed by enough content to overflow it. In a modern browser, scroll the panel to see the header stay at its top.

~~~css
.panel {
  max-height: 12rem;
  overflow: auto;
}

.panel-heading {
  position: sticky;
  top: 0;
  background: white;
}
~~~

`top: 0` sets the vertical threshold. If the header still scrolls away, inspect intermediate ancestors for overflow settings such as `overflow: hidden` that give sticky a different scroll container. Also check that the header has room to move within its containing block.

<!-- slide -->

## Why can a high z-index still lose?

A tooltip with `z-index: 9999` sits inside a positioned card with `z-index: 1`. A sibling card with `z-index: 2` overlaps it. Both cards participate in the same parent **stacking context**. What can you change?

Each card creates its own stacking context, so their values determine which card paints on top. Raise the tooltip’s card if the entire card should paint above its sibling. If only the overlay should rise, render it in a shared overlay layer outside the card’s stacking context. [MDN on stacking contexts](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_positioned_layout/Stacking_context)
