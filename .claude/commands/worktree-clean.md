# /worktree-clean

Remove all benchmark worktrees and their branches.
Run after a benchmark decision is made.

## Process
1. List current worktrees:
```bash
git worktree list
```

2. Remove each benchmark worktree:
```bash
git worktree remove ../[project]-bench-a --force
git worktree remove ../[project]-bench-b --force
```

3. Delete the branches:
```bash
git branch -d bench-a bench-b
```

4. Prune stale worktree references:
```bash
git worktree prune
```

5. Confirm clean state:
```bash
git worktree list
git branch
```

## Rules
- Always clean up worktrees before submission — they clutter the repo
- Use --force only if the worktree has unmerged changes you are discarding
- Run git worktree prune after any manual worktree removal
