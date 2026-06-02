# /parallel

Set up a parallel worktree for a specific feature.
Use when you want two independent features built simultaneously.

## Process
1. Ask: what feature is going into the parallel worktree?
2. Check that the feature is truly independent:
   - Does it touch different files than the current main work?
   - Does it have its own clear entry point?
   If not independent: do not parallelize, do it sequentially.
3. Create the worktree:
```bash
FEATURE=[feature-name]
git worktree add ../${PWD##*/}-$FEATURE $FEATURE
```
4. Open a new terminal tab and cd into it:
```bash
cd ../${PWD##*/}-[feature-name]
claude
```
5. Name both sessions for clarity:
   Main terminal: /rename main-[current-feature]
   New terminal:  /rename parallel-[new-feature]
6. After both features are done:
   Run /worktree-clean to merge and clean up

## File ownership checklist
Before starting, confirm:
- [ ] Main terminal owns: [list files]
- [ ] Parallel terminal owns: [list files]  
- [ ] Shared files (read-only for parallel): [list files]
