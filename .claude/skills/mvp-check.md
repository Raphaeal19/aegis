<!-- invoke when: user asks to check MVP status, audit progress, or see what is done vs missing -->
# Skill: mvp-check

When invoked, audit the current state of the project against the MVP
scope defined in CLAUDE.md.

## Process
1. Read CLAUDE.md → MVP scope section
2. Read PLAN.md → completed items
3. For each Must Have item: is it working end-to-end? test it.
4. Report status as: ✅ done / ⚠️ partial / ❌ missing

## Output
### MVP Status
| Feature | Status | Notes |
|---------|--------|-------|
| ...     | ✅/⚠️/❌ | ...  |

### Time estimate to complete missing items
- [item]: ~[N] minutes

### Recommendation
[one sentence: ship as-is / fix X first / cut Y from scope]

## Related skills
- session-save (user-level at ~/.claude/skills/session-save.md)
  Invoke after checkpoint to write session state
