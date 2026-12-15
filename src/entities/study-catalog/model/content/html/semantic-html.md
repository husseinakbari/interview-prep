# Semantic HTML

Semantic HTML uses elements that describe the **purpose of content**. A heading introduces a topic, a button performs an action, and a navigation landmark groups major links. Browsers expose these roles and relationships to assistive technology and provide built-in behavior for interactive elements.

<!-- slide -->

## Which elements describe the page structure?

- Use `main` for the page’s **primary content** and `nav` for **major navigation groups**. Give multiple navigation landmarks distinct names such as “Primary” and “On this page.”
- Use page-level `header` and `footer` for the site banner and footer. Inside an `article`, a header or footer describes that article.
- Use `article` for a self-contained item such as a post. Use `section` for a thematic group, usually with a heading. A section with an accessible name is exposed as a region landmark.
- Use heading ranks to express hierarchy. A page title can be `h1`, its topics `h2`, and their subtopics `h3`. Use CSS to choose their visual size.

<!-- slide -->

## Practice structuring an article page

An article page has **site navigation**, a page title, a “Getting started” subsection, and a table of contents. Choose the landmarks and headings. How would a screen reader user distinguish the two navigation groups?

<!-- slide -->

## Solution for the article page

Open this fragment in a browser. The two navigation landmarks have **distinct names**, the heading list has levels one and two, and the contents link targets the subsection heading.

~~~html
<header>
  <nav aria-label="Primary"><a href="/">Home</a></nav>
</header>
<main>
  <article>
    <h1>Getting started with Git</h1>
    <nav aria-label="On this page">
      <a href="#setup">Getting started</a>
    </nav>
    <h2 id="setup">Getting started</h2>
    <p>Create a repository to begin.</p>
  </article>
</main>
~~~

<!-- slide -->

## When should you use a link or a button?

Use an `a` with `href` to **navigate** to a URL or fragment. The browser gives it link behavior, including Enter activation and a link context menu. Use a `button` for an action such as applying a filter or opening a dialog. Buttons support Enter and Space.

Prefer native elements when they match the interaction. ARIA can supply an accessible name or state, but adding `role="button"` to a `div` supplies only the role. Focusability and keyboard behavior would require separate implementation.

<!-- slide -->

## Practice marking up a search form

A search form has a text field, a help link, and a Search action. Design it so clicking the visible field label focuses the input and submitting sends the query to `/search`. How will each control get its **accessible name**?

<!-- slide -->

## Solution for the search form

~~~html
<form action="/search" method="get">
  <label for="query">Search articles</label>
  <input id="query" name="q" type="search">
  <button type="submit">Search</button>
  <a href="/search-help">Search help</a>
</form>
~~~

In a browser, the label’s `for` matches the input’s `id`, so **clicking the label** focuses the field and the label supplies its accessible name. The button and link get their names from their text. Entering `git` and activating Search navigates to `/search?q=git`. A server at that route can return the results.

<!-- slide -->

## How do you check the semantics?

Inspect the browser’s **accessibility tree** for roles and names. Navigate using only the keyboard, then check landmark and heading navigation with a screen reader. Choose native elements for other structured content too, such as `ul` for unordered lists and `table` with header cells for tabular data. Use `div` and `span` when you only need a generic wrapper.

[MDN HTML elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements) · [WAI page structure tutorial](https://www.w3.org/WAI/tutorials/page-structure/) · [Div and span](/categories/html/div-and-span)
