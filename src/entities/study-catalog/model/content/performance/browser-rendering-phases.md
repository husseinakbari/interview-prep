# Browser rendering phases and CSS triggers

The browser turns **HTML and CSS into pixels** through parsing, style calculation, layout, paint, rasterization, and compositing. On later frames, it can **reuse earlier results** and update only the parts affected by a change.

`HTML + CSS → DOM + CSSOM → Style → Layout → Paint → Rasterize → Composite`

<!-- slide -->

## What comes out of HTML and CSS parsing?

- **HTML → DOM.** The parser reads incoming HTML, turns it into tokens, and builds the document tree incrementally.
- **CSS → CSSOM.** The browser parses stylesheets into rules it can inspect and apply. The DOM holds elements and their attributes. The CSSOM represents stylesheet rules.
- **DOM + CSS rules → computed styles.** The browser matches selectors and resolves the cascade and inheritance. A changed class or media query can invalidate styles on existing elements.

<!-- slide -->

## What can delay the first render?

A stylesheet that applies to the current page can **block rendering** while it loads and is parsed. The HTML parser can usually continue building the DOM during that fetch.

A classic external script without `async` or `defer` pauses HTML parsing until it runs. It can also wait for an earlier stylesheet that blocks scripts. A deferred script fetches alongside parsing and runs after parsing, before `DOMContentLoaded`. An async script runs when ready and can interrupt parsing.

[MDN critical rendering path](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Critical_rendering_path)

<!-- slide -->

## What happens during layout?

Layout, often called **reflow**, computes the sizes and positions of boxes from styles, available space, and content. For example, shrinking a container may wrap its text, increase its height, and push later content down.

The layout tree differs from the DOM. An element with `display: none` generates no box and its subtree takes up no layout space. An element with `visibility: hidden` keeps its layout space.

<!-- slide -->

## How does layout become a frame?

- **Paint** records drawing commands for visible content such as text, borders, and backgrounds in the correct order. Updating that record is often called a repaint.
- **Rasterization** converts drawing commands into pixel data, often in tiles.
- **Compositing** assembles rasterized content into the final frame. The compositor can move or blend eligible layers using pixels it already has.

[Rendering performance](https://web.dev/articles/rendering-performance)

<!-- slide -->

## Which CSS changes trigger which work?

These are typical paths when a changed value affects a visible element.

| What the change affects | Common properties | Work it can trigger |
| --- | --- | --- |
| Geometry or flow | `width`, `margin`, `font-size`, `display`, positioned `left` | Style → layout → paint and raster as needed → composite |
| Appearance | `color`, `background-color`, `box-shadow` | Style → paint and raster → composite |
| Position or blending of reusable layer pixels | `transform`, `opacity` | Style update, then potentially **compositor-only frames** |

<!-- slide -->

## When can an animation stay on the compositor?

A compatible `transform` or `opacity` animation can run on the compositor once the browser has rasterized the relevant content into a layer. Layer decisions depend on the browser and the page. Extra layers use memory and may require initial raster work.

In Chrome DevTools, record the interaction in the **Performance** panel and look for **Layout** and **Paint** events. Use **Paint flashing** in the **Rendering** panel to see areas the browser repaints.

[Animation performance guide](https://web.dev/articles/animations-guide)

<!-- slide -->

## Practice predicting the cost of a CSS change

A notification panel should **slide over the page**. One implementation animates `left` on an absolutely positioned panel. A second animates `transform: translateX(...)`. A third also animates `box-shadow`.

What work would you expect from each, and which movement would you test first?

<!-- slide -->

## Solution for the sliding panel

Changing positioned `left` can **trigger layout each frame** even when surrounding text stays put. Translating the panel can reuse its rasterized layer and update its position in the compositor. Animating its shadow can add paint and raster work because the pixels change.

Start with `transform` and a static shadow. Record the same open and close interaction to see whether layout or paint repeats during the animation.

<!-- slide -->

## Practice spotting forced layout

Assume at least two visible cards are in the document and each has a different starting width. The goal is to widen each by 10 pixels using its initial width. Why can this loop **repeatedly force layout**?

~~~js
for (const card of cards) {
  const width = card.offsetWidth
  card.style.width = `${width + 10}px`
}
~~~

<!-- slide -->

## Solution for the forced layout loop

The first width write can invalidate layout. The next `offsetWidth` read needs current geometry, so the browser may calculate layout before JavaScript can continue. Repeated read-after-write cycles cause **layout thrashing**.

~~~js
const cardList = Array.from(cards)
const widths = cardList.map((card) => card.offsetWidth)

for (const [index, card] of cardList.entries()) {
  card.style.width = `${widths[index] + 10}px`
}
~~~

With independent cards using `box-sizing: border-box`, no width constraints, and initial widths of 100 and 120 pixels, the result is 110 and 130 pixels. Reading first lets the browser reuse the same layout for those measurements and handle the writes together.

[Avoid layout thrashing](https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing) · [The JavaScript event loop](/categories/javascript/javascript-engine-and-call-stack)
