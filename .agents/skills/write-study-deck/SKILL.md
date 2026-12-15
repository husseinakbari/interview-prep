---
name: write-study-deck
description: Create or revise Prepdesk study decks for frontend developer interviews. Use for topic summaries, interview questions, and worked examples in the study library.
---

# Write a Prepdesk study deck

Write a focused refresher for a working frontend developer preparing for interviews. Assume familiarity with everyday JavaScript and frontend development. Explain the background a developer needs to reason about the topic and keep the deck short enough to review before an interview.

## Plan the content

- Open with a plain-language description of the concept and where it matters in frontend work.
- Cover the core ideas a frontend interviewer may ask about. Prioritize how the concept works, when to use it, and the trade-offs, edge cases, or common mistakes that affect the answer.
- Phrase key ideas as realistic interview questions where it helps the reader practice. Give a concise answer and enough reasoning to handle a follow-up.
- Give each slide one purpose. Group closely related ideas and keep setup and API details limited to what the examples require.

## Include worked examples

Every deck needs concrete examples with solutions. Give the reader a question or task before revealing the answer. Put the solution on a following slide when that gives the reader a useful chance to think.

In each solution, show the result and explain why it follows. For code, include a small snippet, its expected output or behavior, and any runtime assumptions needed to reproduce it. For design or behavioral topics, give a realistic scenario and a sample answer that explains the decision or evidence.

For example, show a synchronous log, a promise callback, and a timer callback. Ask for the output order, then show the order and explain when the microtask queue drains.

## Choose the category and deck scope

- Review the registered category descriptions in `src/entities/study-catalog/model/catalog.ts` and the existing decks under `src/entities/study-catalog/model/content/`. Place the deck where a developer would look for its main interview question. For example, React state updates belong under React and testing React components belongs under Testing.
- Extend an existing deck when the new material answers the same set of interview questions and still fits a short review. Register a new category when the topic has a distinct interview focus and none of the existing categories fits.
- Split broad topics when the subtopics answer different interview questions and can be reviewed independently. For example, split a broad testing request into JavaScript unit tests, React component tests, and browser end-to-end tests under Testing.
- Give each deck a distinct title and scope, a short concept summary, and worked examples with solutions. Link to related decks when that helps the reader move between topics.

## Add the deck to Prepdesk

- Save the deck as a URL-friendly Markdown file under `src/entities/study-catalog/model/content/<category>/`. Start with a level-one title and put `<!-- slide -->` on its own line between slides. Use language-tagged fences for code.
- Check the example solutions against their prompts and run runnable snippets where practical. Follow the repository's verification instructions for new or edited decks. [AGENTS.md](../../../AGENTS.md)
