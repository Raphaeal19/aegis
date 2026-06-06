# Plan: Aegis — Scam Shield Simulator

## Time budget
- Total available: ~1.75 hours (deadline 4pm EST)
- MVP estimate: 90 min
- Buffer: 15 min for polish + Vercel deploy

## Must have
- [ ] Next.js scaffold + Tailwind + Anthropic SDK — 10 min — depends on: none
- [ ] Two-pane layout shell (phone left, console right) — 10 min — depends on: scaffold
- [ ] Android phone skin with swappable screen states — 15 min — depends on: layout
- [ ] Agent console pipeline with streaming-style animation — 10 min — depends on: layout
- [ ] `/api/analyze` route — takes event payload, calls Claude, returns verdict JSON — 10 min — depends on: scaffold
- [ ] Scripted event buttons (6 scenarios) wired to API + phone skin — 15 min — depends on: phone skin + API
- [ ] Wildcard message input → live Claude analysis — 10 min — depends on: API route
- [ ] Intervention card overlay on phone pane — 10 min — depends on: phone skin

## Nice to have
- [ ] "0 bytes left device" live counter — 5 min
- [ ] Pause toggle — 5 min
- [ ] Redaction animation on escalation — 10 min
- [ ] Vercel deploy — 5 min

## Out of scope
- Real Android app or any native code
- Backend persistence / database
- Authentication
- Actual SMS/call interception
- iOS

## Technical approach
Single Next.js 14 app. The `/api/analyze` route takes `{ type, content }` and returns `{ level, signals, verdict, suggestion, why }` from Claude. The React UI splits into `PhoneSimulator` (left) and `AgentConsole` (right) components. State lives in the root page component — an event fires, updates both panes simultaneously. The phone skin is a styled div that swaps content based on current screen state; the console animates pipeline steps with staggered CSS transitions.

## Risks
- Claude API latency on wildcard input: mitigate with loading state + cached fallback verdicts for scripted events
- Android skin fidelity under time pressure: use a simple rounded device frame, prioritize the content over pixel-perfect chrome
- Demo reliability: cache all 6 scripted verdicts so demo never depends on network; wildcard is the only live call

## Milestones
- [ ] 30 min in: scaffold done, layout shell renders, `/api/analyze` returns a real verdict
- [ ] 60 min in: all 6 scripted events wired and working, phone skin shows correct states
- [ ] 80 min in: wildcard input works, intervention cards polished
- [ ] 90 min in: all must-haves done, nice-to-haves if time
- [ ] 15 min before deadline: demo run-through, any last polish

## Progress log
| Feature | Status | Notes |
|---------|--------|-------|
| Scaffold | pending | |
| Layout shell | pending | |
| Phone skin | pending | |
| Agent console | pending | |
| /api/analyze | pending | |
| Scripted events | pending | |
| Wildcard input | pending | |
| Intervention card | pending | |
