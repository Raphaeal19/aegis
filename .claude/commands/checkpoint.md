# /checkpoint

Verification checkpoint. Run after completing each major feature.

## Process
1. Run the feature manually or via tests
2. Check: does it work end to end on the happy path?
3. Check: does it fail gracefully on bad input?
4. Check: does it break anything that was working before?
5. Use the code-review skill on the files changed
6. Save progress using the session-save skill
   (lives at ~/.claude/skills/session-save.md — available at user level)

## Output
### Checkpoint: [feature name]
- Happy path: ✅/❌
- Error handling: ✅/❌
- Regressions: ✅/❌
- Review: [critical issues only]

### Status
[ready to move on / needs fix before proceeding]
