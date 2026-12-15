# Sass and SCSS

Sass is a stylesheet language that compiles to CSS before the browser loads it. **SCSS** (`.scss`) uses braces and semicolons like CSS. The **indented Sass syntax** (`.sass`) uses indentation and line breaks. Both support the same Sass features, including variables, mixins, and modules. [Sass syntax reference](https://sass-lang.com/documentation/syntax/)

<!-- slide -->

## How do the two syntaxes express the same rule?

Save these examples in separate files with their respective extensions. What CSS does **Dart Sass** generate from each?

~~~scss
// button.scss
$gap: 0.5rem;
.button {
  padding: $gap;
}
~~~

~~~sass
// button.sass
$gap: 0.5rem
.button
  padding: $gap
~~~

<!-- slide -->

## Both compile to the same CSS

~~~css
.button {
  padding: 0.5rem;
}
~~~

The compiler resolves `$gap` and emits the **same declaration** from either syntax. Existing CSS usually needs little or no syntax conversion when moved into an SCSS file.

<!-- slide -->

## When should you use a Sass variable or a CSS custom property?

A Sass variable such as `$gap` can hold a shared **build-time value** for spacing, mixins, or media queries. Recompiling the stylesheet applies changes to its uses.

A CSS custom property such as `--surface` stays in the generated stylesheet. The browser resolves `var(--surface)` using the cascade and inheritance, so a theme selector can change its value at runtime. A project can use Sass to generate the initial values and CSS to handle theme changes. [Sass variables](https://sass-lang.com/documentation/variables/) · [CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascading_variables/Using_CSS_custom_properties)

<!-- slide -->

## What selectors does this nesting produce?

Use Dart Sass to compile this SCSS. Which declarations apply to a **hovered card**? Which apply to a hovered link inside the card?

~~~scss
.card {
  &:hover {
    outline: 1px solid;
  }

  a:hover {
    text-decoration: underline;
  }
}
~~~

<!-- slide -->

## The parent selector attaches the pseudo-class

~~~css
.card:hover {
  outline: 1px solid;
}
.card a:hover {
  text-decoration: underline;
}
~~~

`&:hover` attaches `:hover` to `.card`. Sass treats the nested `a:hover` as a **descendant** selector. Each additional nesting level can tie the generated selectors more closely to the markup. [Sass parent selector](https://sass-lang.com/documentation/style-rules/parent-selector/)

<!-- slide -->

## How do you share code across stylesheets?

- **`@use`** loads a module and gives its members a namespace. For example, `@use 'tokens';` exposes `tokens.$gap` from a neighboring `_tokens.scss` file.
- **`@forward`** exposes another module’s public members through a shared entry point. Consumers can load that entry point with one `@use`.
- **`@mixin` and `@include`** reuse a group of declarations, optionally with arguments. Each include can add rules to the compiled CSS. Sass functions compute and return values.

Dart Sass deprecates Sass’s legacy `@import` mechanism. The module system gives names an explicit source and loads a module’s CSS once per compilation. [Sass module system](https://sass-lang.com/documentation/at-rules/use/) · [Sass import deprecation](https://sass-lang.com/documentation/breaking-changes/import/)

<!-- slide -->

## Would you add Sass to this project?

**Question.** A design system has **repeated declaration groups** that vary by component and a color theme that users change at runtime. Where does Sass fit?

**Answer.** If the project already compiles Sass, use namespaced mixins for the repeated groups and CSS custom properties for colors that change through the cascade. If runtime theming is the only requirement, custom properties can cover it without adding a compiler. Inspect the emitted CSS when many components use the same mixin, since each inclusion may repeat declarations. [Related deck on CSS Modules](/categories/css/css-modules)
