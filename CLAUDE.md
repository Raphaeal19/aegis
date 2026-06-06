# Hackathon context

**Event**: Build for Humans — NY Tech Week
**Theme / prompt**: Build for Humans - NY Tech Week - June 2 - 10am to 4pm - human-centered tech, people-first, build something that genuinely helps someone
**Deadline**: Mon Jun 2 · 4:00 PM · EST
**Hours remaining**: < 2 hours
**Solo or team**: Team of 2

# Stack for this project

**Language(s)**: TypeScript
**Framework(s)**: Next.js 14 (App Router)
**Database**: none
**Auth**: none
**AI/ML**: Claude API (Anthropic SDK) — live scam analysis via API routes
**Hosting**: local demo (Vercel if time allows)
**Required tech**: none
**Forbidden**: nothing

# Judging criteria

1. Human-centered impact — does it genuinely help someone?
2. Demo quality — can judges feel the value in under 3 minutes?
3. Technical execution — is the core intelligence real, not faked?

# The idea

**Problem**: Older adults lose more money to scams than any other group, and every existing tool arrives after the money is gone.
**Solution**: Aegis is a browser-based simulator that shows a calm AI shield intercepting scams at the three moments they happen — incoming calls, texts, and the point of financial loss — with a live Claude-powered analysis engine.
**Target user**: Older adults (primary); adult children who want to protect their parents (secondary).
**Wow factor**: Type any scam message in the wildcard box and watch a live Claude model analyze it in real time — proof the intelligence is real, not hardcoded.

# Current phase

Building

# MVP scope

**Must have** (demo fails without these):
- [ ] Two-pane simulator UI: Android phone skin (left) + agent console (right)
- [ ] Scripted event buttons: grandson call, fake-bank SMS, smish link, remote-access install, outbound transfer, benign pharmacy text
- [ ] Live Claude API integration: each event fires a real analysis and streams the verdict into the console
- [ ] Wildcard input: judges type their own message, Claude analyzes it live
- [ ] Aegis intervention card overlay on the phone pane (calm, plain-language warning)
- [ ] Agent console pipeline visualization: event → signals → verdict → confidence
- [ ] "0 bytes left device" counter (resets to 0 on each non-escalating event)
- [ ] Pause toggle that backs off the agent gracefully

**Nice to have** (add if time allows):
- Redaction animation on escalation events
- Confidence percentage on the verdict
- Sound effect or distinctive haptic simulation on intervention

**Explicitly out of scope**:
- Real Android app
- iOS
- Any backend database or user accounts
- Authentication
- Actual SMS/call interception

# Key decisions

- 2026-06-02 ~14:00 EST: Skipped ideation/planning phases due to < 2 hours remaining. Full idea doc provided. Going straight to Building.
- 2026-06-02 ~14:00 EST: Stack chosen as Next.js + Claude API. Browser simulator, not real Android build per spec.
- 2026-06-02 ~14:00 EST: Wildcard input is the demo centerpiece. Must be in MVP.

# Blockers

- Need ANTHROPIC_API_KEY in .env.local before API routes work

# Session log location

.claude/sessions/

# Agent roster

- Supervisor: orchestrates everything, tracks phase, owns this file
- Ideator: brainstorming and problem framing
- Planner: scope, milestones, PLAN.md
- Coder: implementation
- Tester: QA and edge cases
- Presenter: slides, pitch, demo script
- Finisher: pre-submission checklist
