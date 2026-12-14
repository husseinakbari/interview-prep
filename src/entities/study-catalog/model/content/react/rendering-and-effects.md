# Rendering and effects

Explain what React does after an update and where side effects belong.

<!-- slide -->

## Render and commit

- During render, React calls components to compute what the UI should look like.
- During commit, React applies the changes to the DOM.
- Rendering must stay pure because React may restart or discard render work.

<!-- slide -->

## When to use an effect

Use an effect to synchronize with an external system, such as a browser event, a network connection, or a widget.

Return a cleanup function to unsubscribe or disconnect when the effect is replaced or the component unmounts.

<!-- slide -->

## Practice explaining it

A component stores both a list and a filtered version of that list. When would you compute the filtered result during render?

Explain how deriving it from the current inputs avoids stale copies and an extra render after every synchronization effect.
