# CSS Modules

CSS Modules let you write component styles using **local class names**. A build tool turns each local name into a generated name and exports a mapping that your component uses.

<!-- slide -->

## What happens at build time?

In Vite, the `.module.css` suffix enables CSS Modules. An import such as `import styles from './Button.module.css'` provides the **class-name mapping**.

If the file defines `.button`, the tool might emit `._button_ab12` and map `styles.button` to `"_button_ab12"`. The browser applies the generated stylesheet through the **normal CSS cascade**.

<!-- slide -->

## Predict the styles

**Question.** Two components each define `.label` in their **own CSS Module**. The badge sets it to green and the notice sets it to maroon. What happens when both components render on the same page?

<!-- slide -->

## Solution for the two labels

~~~css
/* Badge.module.css */
.label { color: green; }
~~~

~~~css
/* Notice.module.css */
.label { color: maroon; }
~~~

~~~jsx
import badge from './Badge.module.css'
import notice from './Notice.module.css'

export default function Labels() {
  return (
    <>
      <span className={badge.label}>Ready</span>
      <span className={notice.label}>Overdue</span>
    </>
  )
}
~~~

Each import supplies a different generated class. **Ready** is green and **Overdue** is maroon. Rendering `className="label"` would use the literal name, so it would miss both generated selectors.

<!-- slide -->

## Does local scope change the cascade?

**Question.** A badge uses its module class and a global utility. Both rules have the same specificity, origin, importance, and layer. Which text color wins?

**Solution.** The rule that **appears later** in the final stylesheet wins. The generated module class has ordinary class specificity. Inheritance also works as usual, so a badge can inherit a global theme's custom properties.

<!-- slide -->

## How do you target a third-party class?

**Question.** A date picker renders the literal class `calendar-day`. How can you style it only inside your booking panel?

~~~css
/* Booking.module.css */
.panel :global(.calendar-day) {
  font-weight: 600;
}
~~~

Apply `styles.panel` to the wrapper. The build tool renames `.panel` and keeps `.calendar-day` literal. Only **matching descendants** of that wrapper get the rule.

<!-- slide -->

## When would you use CSS Modules?

Use them when components need their own class names and the team wants to keep styles in CSS files. Share design tokens through custom properties and keep app-wide styles, such as a reset, in a **global stylesheet**.

For a button variant, combine the module's **base and variant classes** on the same element. Use DevTools to inspect the generated classes if two rules overlap. [Vite CSS Modules](https://vite.dev/guide/features.html#css-modules)
