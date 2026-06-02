# /benchmark

Set up two worktrees to compare approaches side by side.
Use when you have two valid implementation options and want
to pick the better one with evidence.

## Process
1. Ask: what are the two approaches being compared?
2. Confirm the current branch is clean (git status)
3. Create two worktrees branched from current HEAD:

```bash
git worktree add ../[project]-bench-a bench-a
git worktree add ../[project]-bench-b bench-b
```

4. In each worktree, implement the approach
5. After both are done, compare:

```bash
# Compare file changes
diff -r ../[project]-bench-a/src ../[project]-bench-b/src

# Compare test results
cd ../[project]-bench-a && pytest src/ -q 2>&1 | tail -5
cd ../[project]-bench-b && pytest src/ -q 2>&1 | tail -5

# Compare line counts
find ../[project]-bench-a/src -name "*.py" | xargs wc -l | tail -1
find ../[project]-bench-b/src -name "*.py" | xargs wc -l | tail -1
```

6. Pick the winner and merge to main:
```bash
git checkout main
git merge bench-a  # or bench-b
git worktree remove ../[project]-bench-a
git worktree remove ../[project]-bench-b
git branch -d bench-a bench-b
```

## When to use during a hackathon
- Choosing between two DB schemas
- Comparing two API designs
- Testing if a library is worth adding
- Evaluating a refactor before committing to it

## Rules
- Only benchmark when the decision has >1 hour of impact
- Do not benchmark trivial choices — pick one and move on
- Time-box each approach to the same estimate
- If both approaches take too long: cut scope, don't keep benchmarking
