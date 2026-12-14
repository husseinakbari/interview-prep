---
name: commit-changes
description: Review repository changes and create a correctly scoped Conventional Commit when the user asks to commit work or invokes this skill.
metadata:
  short-description: Create safe Conventional Commits
---

# Commit Changes

Use this skill for an explicit commit request or when the user invokes `$commit-changes`. Follow the repository's `AGENTS.md` and local contribution rules before committing.

## Workflow

1. Inspect the repository root, `git status --short`, staged and unstaged diffs, and recent commit subjects. Read enough context to understand the change; do not infer a message from filenames alone.
2. Preserve unrelated work. Do not reset, clean, checkout, amend, or rewrite existing commits unless the user explicitly requests it. Stage only files belonging to the requested commit, and leave unrelated staged changes intact.
3. Decide whether the changes form one coherent commit. If they mix unrelated concerns or the intended boundary is unclear, explain the split and ask before staging or committing.
4. Choose the smallest accurate type and an optional noun scope. Use these Conventional Commits 1.0.0 types when applicable:
   - `feat`: a new user-visible capability
   - `fix`: a bug correction
   - `docs`: documentation only
   - `style`: formatting or whitespace only
   - `refactor`: a behavior-preserving code restructure
   - `perf`: a performance improvement
   - `test`: tests only
   - `build`: build system or dependency changes
   - `ci`: CI configuration or automation
   - `chore`: maintenance that does not fit the categories above
   - `revert`: reversal of an earlier commit
5. Write the message in this form:

   ```text
   <type>[optional scope][!]: <short description>

   <optional body explaining context and rationale>

   <optional footer tokens>
   ```

   Keep the description concise and specific. Add a body when the reason or impact is not clear from the subject. Mark breaking changes with `!` after the type or scope and explain them with a `BREAKING CHANGE: <description>` footer. Use additional footers for issue or review references only when the repository expects them.

6. Before mutating Git state, show the selected files and proposed message unless the user has already clearly authorized the commit and the boundary is unambiguous. If authorization is absent, ask for it rather than committing.
7. Run the smallest relevant checks required by the repository instructions, plus `git diff --check`. Do not hide or suppress unrelated pre-existing failures; report them.
8. Stage the intended files and create the commit. Do not push or alter remote history unless separately requested.
9. Verify the commit with `git log -1 --format=%H%n%B` and `git status --short`, then report the commit hash, message, files included, checks run, and any remaining changes or failures.

The governing format is the [Conventional Commits 1.0.0 specification](https://www.conventionalcommits.org/en/v1.0.0/). When local repository rules conflict with optional style preferences, follow the repository rules while retaining the specification's required structure.
