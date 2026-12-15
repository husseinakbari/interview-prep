# Div and span

`<div>` and `<span>` are **generic HTML containers**. Use a `div` to group content such as a heading and a paragraph. Use a `span` to target a word or phrase inside a line of text.

<!-- slide -->

## What’s the difference?

| | `<div>` | `<span>` |
| --- | --- | --- |
| **Default display** | `block` | `inline` |
| In normal flow | Starts on a new line and typically fills the available width | Flows with surrounding text and can wrap across lines |
| Allowed content | Generally flow content, including paragraphs, lists, and spans | Phrasing content, such as text, links, and emphasis |

Both elements are useful as styling or scripting hooks. When the content has a specific purpose, use the element that carries that meaning, such as `<nav>` for site navigation or `<button>` for an action.

<!-- slide -->

## Can CSS change the difference?

**CSS controls the box**. Giving a span `display: block` makes its box behave like a block in normal flow. Giving a div `display: inline` makes its box flow with text. Each element keeps its HTML nesting rules.

For example, if a badge inside a sentence needs a set width, use a span with `display: inline-block`. Its box stays in the line and accepts a width.

<!-- slide -->

## Practice predicting the layout

Open this markup in a browser with **default styles** and enough horizontal space for the first line. Which words share a line? What changes if you add `style="display: block"` to the span?

~~~html
<div>Order <span>ready</span> today</div>
<div>Pickup at noon</div>
~~~

<!-- slide -->

## Solution for the layout

By default, **Order ready today** appears on one line. **Pickup at noon** starts on the next line because the second div generates a block box.

With `display: block` on the span, **Order**, **ready**, and **today** appear on separate lines. The span’s block box separates the surrounding text into two blocks. **Pickup at noon** still starts on its own line.

<!-- slide -->

## Practice predicting the parsed HTML

Paste this into an HTML file and inspect the **resulting DOM**. Does the browser keep the div inside the paragraph? Would `display: inline` on the div change the result?

~~~html
<p>Order <div class="status">ready</div> today</p>
~~~

<!-- slide -->

## Solution for the paragraph

The browser **closes the paragraph** when it sees the div’s start tag. The div becomes a sibling of the paragraph, `today` becomes text outside it, and the stray closing `</p>` produces an empty paragraph. CSS display values leave the parsed DOM intact.

Use a span so the browser keeps the status inside the paragraph and you can still style it.

~~~html
<p>Order <span class="status">ready</span> today</p>
~~~

[MDN on div](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div) · [MDN on span](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span)
