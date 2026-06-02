# Agent handoff conventions

## Where each agent's output lives

| Agent | Output file | Format |
|-------|-------------|--------|
| Ideator | CLAUDE.md (idea section) | Filled-in fields |
| Planner | PLAN.md | Full plan with checkboxes |
| Coder | src/ (feature files) | Working code |
| Tester | .claude/sessions/test-report.md | Pass/fail with evidence |
| Presenter | .claude/pitch.md | Pitch structure + demo script |
| Finisher | .claude/ship-checklist.md | Checked items |

## Handoff protocol
When an agent completes its phase:
1. Output is written to the file above
2. Supervisor runs eval-phase skill to confirm gate
3. Supervisor updates CLAUDE.md phase field
4. Supervisor logs the transition in key decisions
5. Next agent is invoked with the output file as context

## If a handoff fails
If the output file is incomplete or gate fails:
- Do not advance the phase
- Delegate the specific gap back to the same agent
- Re-run eval-phase after the gap is filled
