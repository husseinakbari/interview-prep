# DOM, virtual DOM, and React reconciliation

The DOM is the browser’s **tree of document nodes**. React components describe the UI they want, and reconciliation decides which parts of the existing UI React can reuse. That decision explains why an update can preserve an input’s text or reset it entirely.

<!-- slide -->

## What happens when you update the DOM?

- The browser **parses HTML into nodes** such as elements and text. JavaScript can read and modify those live objects through DOM APIs such as `querySelector` and `textContent`.
- After a mutation, the browser may recalculate styles, run layout, and paint. Which work it does depends on what changed. A geometry read such as `getBoundingClientRect()` can force pending layout work to happen immediately.

<!-- slide -->

## What does “virtual DOM” mean in React?

It’s a shorthand for React’s in-memory description of the UI. JSX such as `<button>Save</button>` produces a React element that describes a button and its children. The browser’s button node is created through React DOM when the update commits.

During **render**, React calls components and reconciles their output with the currently committed tree. During **commit**, React DOM applies the resulting insertions, updates, moves, and removals. A component can render even when its output leads to zero DOM mutations.

<!-- slide -->

## How does React decide what to reuse?

React matches children within their parent using **keys**, or **position** for unkeyed children, and checks their types.

- A match with the same component type preserves its state and lets React reconcile its rendered children.
- A matched DOM element of the same type keeps its node. React updates changed props and reconciles its children.
- A type change, a changed key, or a child that disappears ends the old subtree’s identity. A replacement starts with fresh state.

<!-- slide -->

## How does React handle a reordered list?

For a typical array of children, React walks both lists while children **match in order**. When that scan breaks early, React can index the remaining old children by key or index and look them up as it scans the new list.

As React reuses children, it tracks their old positions to mark moves. New children get inserted and leftover old children get removed. Matching one sibling list takes roughly linear time. React may choose a sequence with extra moves to keep the algorithm simple.

<!-- slide -->

## Practice tracing a keyed reorder

Render `Tags` in a React app with `names={['A', 'B', 'C']}`, then update that prop to `['C', 'A', 'D']` on the **same instance**. Which `<li>` nodes survive? Which name is added or removed?

~~~jsx
function Tags({ names }) {
  return (
    <ul>
      {names.map((name) => <li key={name}>{name}</li>)}
    </ul>
  )
}
~~~

<!-- slide -->

## Solution for the keyed reorder

The final order is **C, A, D**. The DOM nodes for C and A survive because their keys and types still match. React creates D’s node and removes B’s node.

React can keep C in place and place A after it because C’s old index was `2` and A’s old index was `0`. The final ordering depends on the commit, while node identity depends on the matches.

<!-- slide -->

## Practice predicting a DOM node’s identity

In a React app, render `<Search compact={false} />`, **type into the field**, then update `compact` to `true` on the same instance. What happens to the node, its CSS class, and the typed text?

~~~jsx
function Search({ compact }) {
  return <input className={compact ? 'small' : 'large'} />
}
~~~

<!-- slide -->

## Solution for the input update

The **same input node remains**, its class changes to `small`, and the typed text stays. The input has the same type and position, and the browser holds the current value of this uncontrolled field.

If the parent renders `<Search key={compact} compact={compact} />`, changing `compact` replaces the subtree. The new input starts empty.

<!-- slide -->

## What does Fiber add?

React’s reconciler uses **Fiber nodes** to track work and identity across renders. This structure lets React prioritize updates and, during concurrent rendering, pause, restart, or discard render work. React applies the finished result during commit, which runs synchronously.

Is the virtual DOM always faster? React spends CPU time rendering components and matching children, and the browser still handles layout and paint. A targeted DOM write can be cheaper for a single known change. React gives you a declarative way to keep larger interfaces in sync with state.

[Render and Commit](https://react.dev/learn/render-and-commit) · [React keys and component identity](/categories/react/react-keys) · [React rendering and effects](/categories/react/react-lifecycles)
