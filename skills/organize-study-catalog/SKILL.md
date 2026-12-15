---
name: organize-study-catalog
description: Audit and reorganize Prepdesk study decks when asked to improve categories, learning order, or coverage, split broad decks, merge overlapping topics, or preserve bookmarks after moves.
---

# Organize the Prepdesk study catalog

Work in `src/entities/study-catalog/model/`. For a review request, report findings and proposed changes without editing.

## Decide what belongs together

Read `catalog.ts` and compare the affected decks in `content/` by their interview questions and worked examples. Identify misplaced topics, repeated explanations and missing prerequisites. Stay within the requested scope.

- Choose the category by the skill being tested. A question about testing React components belongs in Testing even when the example uses hooks.
- Merge decks that teach the same answer. Keep distinct examples, edge cases and follow-up questions. Split topics that can be practiced independently. Use the [deck writing guide](../../.agents/skills/write-study-deck/SKILL.md) for rewritten material.
- Sort decks within each category by concept level. Start with foundational concepts, follow with applied techniques, and finish with advanced trade-offs, debugging or design problems. Use the examples to judge difficulty and teach prerequisites before dependent topics. Preserve the relative order of equally suitable decks. Keep existing slugs when possible, especially when only the title changes.

## Apply the changes

Move Markdown files under `content/<category>/`. Match category folders to registered slugs. For new categories, follow the existing title, description, icon, palette and order fields in `catalog.ts`. Update affected order arrays with extensionless filenames. Include every deck exactly once so the fallback for unlisted decks does not determine its level.

Search for old URLs and filenames in the repository. Update internal links to point directly to the new decks. For each retired URL, map the old path to the final deck in `legacy-paths.ts`, omitting the `/categories/` prefix and file extension. Update earlier aliases too. Avoid chains, cycles and aliases that shadow live decks. When splitting a deck, keep the old URL as an overview linking to the new material when practical.

## Verify the result

- Compare the original and final inventories. Check that each retired path resolves to a live deck, every order entry exists exactly once in its category, and affected links resolve.
- Run `npm run lint` and `npm run build`. In the browser, open a changed category from the library, select a deck and advance slides. Reload a direct URL and test an old bookmark with a query and slide hash. Confirm the expected destination and preserved URL components.
- Summarize moves, splits, merges and verification results. Flag any unresolved gaps.
