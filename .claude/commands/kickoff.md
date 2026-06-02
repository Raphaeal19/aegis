# /kickoff

Start a new hackathon session. Run this once at the very beginning.

## Step 0 — before anything else
Rename this session immediately:
/rename main-[hackathon-name]

## Step 1 — read and confirm context
1. Read CLAUDE.md fully
2. Confirm the following are filled in — if any are blank, stop and ask:
   - Theme / prompt
   - Deadline (with timezone)
   - Stack
   - Judging criteria
   - Hours remaining

## Step 2 — check for existing session
Check .claude/sessions/ for a session log.
If one exists: read it and summarise where we left off.
If fresh start: confirm phase is Ideation.

## Step 3 — pipeline orientation
Read the phase-pipeline skill.
Identify current phase and what the next handoff looks like.

## Step 4 — output kickoff summary

---
## Hackathon kickoff

**Event**: [name]
**Time remaining**: [calculate from deadline]
**Current phase**: [phase]
**Stack**: [stack]
**Top judging criterion**: [#1 from list]

## Session status
[Resuming: summary of last session]
[Fresh start: ready to begin ideation]

## First action
[what to do right now — delegate to correct agent]

---

## Step 5 — first delegation
Based on current phase, immediately delegate to the correct agent:
- Ideation phase → use ideator agent
- Planning phase → use planner agent
- Building phase → use coder agent on next unchecked must-have
- Testing phase → use tester agent
- Presenting phase → use presenter agent
- Shipping phase → use finisher agent
