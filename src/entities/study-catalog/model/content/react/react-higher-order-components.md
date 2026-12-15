# Higher-order components and React design patterns

A **higher-order component (HOC)** is a function that takes a component and returns a new component. The returned component can add behavior around the original, such as showing a loading state or injecting a value from context. HOCs are one of several ways to reuse behavior in React.

<!-- slide -->

## What goes into an HOC?

Calling `withLoading(Results)` **creates a component**. Rendering `<LoadingResults />` runs the wrapper. The wrapper decides when to render `Results` and which props it receives.

Forward the props the wrapped component needs and consume wrapper-specific props at the wrapper boundary. If the HOC injects a prop, give it a clear name and define which value wins if the caller supplies the same name.

<!-- slide -->

## Practice adding a loading state

Two screens render different content but need the **same loading message**. Write a `withLoading` HOC that consumes an `isLoading` prop and passes the remaining props to either screen.

Assume the loading view may replace the content. What happens to any local state in the content when loading starts?

<!-- slide -->

## Solution for the loading HOC

~~~jsx
function withLoading(Component) {
  return function WithLoading({ isLoading, ...props }) {
    if (isLoading) return <p role="status">Loading…</p>
    return <Component {...props} />
  }
}

function Results({ count }) {
  return <p>{count} results</p>
}

const LoadingResults = withLoading(Results)
~~~

In a React JSX module, render `<LoadingResults isLoading={true} count={3} />` to see “Loading…”. With `isLoading={false}`, it shows “3 results”. Starting a new load unmounts `Results` and **discards its local state**.

<!-- slide -->

## Practice diagnosing a state reset

A profile editor **loses its local draft** every time its parent rerenders. Assume `Editor` is imported, owns the draft, and the parent keeps the same key and position. Why does this code reset the draft even when `isLoading` stays false?

~~~jsx
function Profile({ isLoading }) {
  const LoadingEditor = withLoading(Editor)
  return <LoadingEditor isLoading={isLoading} />
}
~~~

<!-- slide -->

## Solution for the state reset

~~~jsx
const LoadingEditor = withLoading(Editor)

function Profile({ isLoading }) {
  return <LoadingEditor isLoading={isLoading} />
}
~~~

Each call to `withLoading` returns a **new function**. React treats that function as a different component type and remounts its subtree. Creating the wrapper at module scope keeps the type stable across parent renders. The draft still resets if the wrapper switches from the editor to the loading message.

[React keys and component identity](/categories/react/react-keys)

<!-- slide -->

## How do the common patterns differ?

- **Higher-order component.** A factory returns a wrapped component with a reusable policy. It can wrap function or class components, but adds a component layer and a prop contract.
- **Custom hook.** A function component calls a hook to reuse stateful logic. Each call has its own state unless the hook reads a shared source.
- **Render prop.** A component owns behavior and calls a function prop with the data the caller needs to render its UI.
- **Children composition.** A wrapper accepts JSX as `children` and supplies a shared layout or UI around it.
- **Compound components.** Parts such as `Tabs.List`, `Tabs.Trigger`, and `Tabs.Panel` coordinate through a parent, often using context.

<!-- slide -->

## Practice choosing a pattern

Your team is building a **tabs API**. Callers need to arrange the tab list and panels around other content. The triggers and panels need to agree on the active tab. Separately, two pages need the same search logic but render different controls and results.

Which pattern would you choose for each requirement? Who owns the state?

<!-- slide -->

## Solution for tabs and search

**Tabs.** Use compound components. The `Tabs` parent owns the selected tab and shares its value and update function through context. Clicking a trigger updates the parent, so the matching panel becomes active. Callers choose where the parts appear within that parent.

**Search.** Use a custom hook. Each page calls `useSearch` and renders its own controls and results from the values it returns. If the hook owns the query in local state, typing on one page only updates that page’s instance.

[Reusing logic with custom hooks](https://react.dev/learn/reusing-logic-with-custom-hooks) · [Passing data with context](https://react.dev/learn/passing-data-deeply-with-context)
