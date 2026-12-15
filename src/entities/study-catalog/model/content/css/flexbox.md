# CSS Flexbox

Flexbox arranges direct children along **one axis** and lets them grow, shrink, or wrap as space changes. Use it for toolbars, navigation, and groups of buttons that need to adapt to their content.

<!-- slide -->

## Which axis does each property control?

- `flex-direction` sets the **main axis**. `row` follows the inline axis, and `column` follows the block axis.
- `justify-content` distributes leftover space along the main axis. `align-items` aligns items along the **cross axis** within each line.
- `flex-wrap: wrap` creates extra lines as needed. Each line distributes its main-axis space independently. `align-content` can distribute extra cross-axis space between the lines.

<!-- slide -->

## How do flex items get their size?

In `flex: 1 1 200px`, the values are **grow, shrink, and basis**. The basis gives the item its starting main size before space is distributed.

Grow factors share positive free space. Shrink factors are weighted by the flex base sizes, so equal shrink factors can remove more pixels from a larger item. Minimum and maximum sizes can limit either adjustment.

<!-- slide -->

## Predict the widths

Two empty items sit in a 500px flex row with a **20px gap**. Assume zero padding, borders, and margins.

~~~css
.row { display: flex; width: 500px; gap: 20px; }
.primary { flex: 2 1 100px; }
.secondary { flex: 1 1 200px; }
~~~

What is each item's final width? Which item ends up wider?

<!-- slide -->

## Solution for the two items

After the gap and both bases, the row has `500 − 20 − 100 − 200 = 180px` left.

The grow factors split those 180px in a 2:1 ratio. The primary item gains 120px and ends at **220px**. The secondary gains 60px and ends at **260px**. The ratio applies to the extra space.

<!-- slide -->

## Why can a flexible label still overflow?

**Question.** A toolbar has a long label and a fixed action button. The label is a direct flex item in a row using horizontal writing. How can you truncate it when the label's **automatic minimum size** prevents it from shrinking?

~~~css
.label { flex: 1; min-inline-size: 0; }
.label-text {
  display: block;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.action { flex: none; }
~~~

Put the text in a `.label-text` child. The label can now shrink to the available space, the text shows an ellipsis when it overflows, and the action keeps its size.

<!-- slide -->

## When would you reach for Grid?

Use **Flexbox** when a toolbar or a row of controls should distribute its own space. Use **Grid** when cards in different rows should share the same column boundaries. A card collection can use Grid for placement and Flexbox inside each card for its actions. [CSS Grid](/categories/css/grid)
