# Git fetch, pull, merge, and rebase

Fetching updates your **local view** of a remote repository. Integrating those commits into your current branch is a separate step. Understanding both steps helps you inspect incoming changes, update a feature branch, and explain what happened to its history.

<!-- slide -->

## What does git fetch update?

`git fetch origin` downloads commits and updates **remote-tracking branches** such as `origin/main` according to the remote’s fetch configuration. `origin/main` is a local reference to the last fetched position of the remote’s `main`.

The checked-out branch and working files stay where they were. After fetching, `git log --oneline HEAD..origin/main` shows commits reachable from `origin/main` that your current branch lacks.

<!-- slide -->

## What does git pull do after fetching?

`git pull` fetches and then integrates the selected remote branch into the **current** branch. With no arguments, Git normally uses the current branch’s configured upstream. Use an explicit option when you want a specific integration policy.

| Command | Integration step |
| --- | --- |
| `git pull --ff-only` | Advance when a fast-forward is possible. Stop if the branches diverged. |
| `git pull --no-rebase` | Merge after fetching. Git can fast-forward when history allows. |
| `git pull --rebase` | Integrate by rebasing local commits onto the fetched tip. |

Running `git pull origin main` while on `feature` integrates the fetched `main` into `feature`. Switching branches is a separate operation.

<!-- slide -->

## What happens during a merge?

Git integrates the branch you name into the **branch you have checked out**. If the current tip is an ancestor of the incoming tip, a fast-forward moves the branch pointer forward. When the branches have diverged, a standard merge creates a commit with both tips as parents.

The existing commit IDs are preserved. That makes merging a common choice for shared branches whose commits other people already use.

<!-- slide -->

## What happens during a rebase?

Rebase replays local commits on a new base, usually producing **new commit IDs**. It gives a typical feature branch a linear history over the latest base. By default, rebase also drops merge commits from the replay. `--rebase-merges` can recreate the topology.

Use the team’s workflow for branches others depend on. Rewriting a published branch requires coordination. If the team has agreed to replace its remote history, `--force-with-lease` adds a check on the expected remote tip.

<!-- slide -->

## Practice predicting branch history

You’re on `feature` in a clean clone. After `git fetch origin`, the branches look like this. Assume each command is tried independently and the changes can be integrated **without conflicts**.

~~~text
      B  (origin/main)
     /
A ──┤
     \
      C ── D  (feature, HEAD)
~~~

What happens to `feature` after `git merge --ff-only origin/main`, `git merge origin/main`, or `git rebase origin/main`?

<!-- slide -->

## Solution for the diverged branches

- **Fast-forward only** fails. Neither tip is an ancestor of the other, so `feature` stays at D.
- **Merge** puts `feature` at a new commit M. Its first parent is D and its second parent is B. C and D keep their IDs.
- **Rebase** puts `feature` at D′ on the line A → B → C′ → D′. C′ and D′ are the replayed commits with new IDs.

In each case `origin/main` stays at B. These commands integrate a local remote-tracking reference, so updating the remote requires a separate push.

<!-- slide -->

## What if Git stops on a conflict?

Use `git status` to see which operation is in progress. Resolve the **affected files** and stage them with `git add`. Run `git merge --continue` for a merge or `git rebase --continue` for a rebase. Rebase can stop again as it replays later commits.

Use `git merge --abort` or `git rebase --abort` to abandon the in-progress operation. Start with a clean working tree so your edits and conflict resolutions are easy to tell apart.

[Git fetch](https://git-scm.com/docs/git-fetch) · [Git pull](https://git-scm.com/docs/git-pull) · [Git merge](https://git-scm.com/docs/git-merge) · [Git rebase](https://git-scm.com/docs/git-rebase)
