---
name: refactor
description: Edit a specified source file or recursively review and improve a directory. Use for behavior-preserving simplification, performance improvements such as reducing avoidable React renders, correct hook usage, and fixing runtime or TypeScript errors.
---

# Refactor

Apply worthwhile fixes to the given file or directory and verify the affected behavior. Preserve public APIs and existing behavior except where a confirmed bug calls for a correction.

## Scope the review

- Before editing, read the applicable `AGENTS.md` files from the repository root through the target. For directory reviews, also find nested `AGENTS.md` files and apply their more specific rules to the files they govern. Use those instructions for architecture, naming, tooling, and verification.
- For a file, review and edit that file. Read its callers, tests, and dependencies as needed to understand its contracts.
- For a directory, inventory its contents recursively and inspect every relevant source and test file, including nested files and untracked source. Apply the repository's conventions for generated output, dependencies, vendored code, and binary assets. Keep a checklist for large directories and record any files or areas you could not inspect.
- Account for existing working-tree changes. Keep edits inside the requested target. If a fix requires an edit outside it, explain the dependency and what still needs changing.

## Respect Feature-Sliced Design

When the project uses Feature-Sliced Design (FSD), identify the target's layer, slice, and segment as applicable. Consult the project's FSD conventions and the `feature-sliced-design` skill when available.

- Check that imports across layer boundaries point downward and use the dependency's public API. Use the project's documented rules for same-layer slice imports and framework entry points.
- Keep page-specific logic in its owning slice and reserve `shared` for reusable infrastructure. Extract code only when it has proven reuse and a responsibility of its own. Keep architecture changes within the requested scope.

## Improve the implementation

- Prioritize confirmed runtime errors and TypeScript diagnostics. Trace the failing data or control flow and fix the cause. Preserve type safety and reflect real optional and nullable values in types and guards.
- Reduce boilerplate, repeated work, and redundant branches or state. Reuse existing helpers where their contracts fit. Prefer fewer lines when removing them makes the code easier to follow.
- In React, trace which state updates, subscriptions, effects, or prop changes trigger work. Derive values during render when appropriate and keep effects for synchronizing with external systems. Check hook call order, dependencies, stale closures, and cleanup. In codebases using React Compiler, account for its existing optimizations before adding manual memoization. Add memoization when there is an expensive calculation or an identity-sensitive consumer that can benefit.
- Check affected loading, empty, error, and success paths when they exist. For async changes, check cleanup, stale results, and retry behavior where relevant.

## Verify the changes

Run the project's formatter and linter for changed files, the appropriate typecheck, and relevant tests. For an FSD project, run its configured architecture check, such as Steiger, when available. Exercise affected interactions or reproduce the original bug when practical, especially when changing hooks or async state. Use baseline output or the diff to distinguish unrelated failures from regressions. Review the final diff for scope, readability, and preserved behavior.

Summarize the changes and checks. Report any skipped files, out-of-scope fixes, or behavior that remains unverified. State performance improvements in terms of the work removed and report measured results only when measured.
