---
name: project-aegis-scaffold
description: Aegis scam-protection demo — second-pass improvements complete, SSE streaming with extended thinking, 3-phase event flow, OS log panel
metadata:
  type: project
---

Next.js 16.2.7 app at /Users/ayushpathak/hackathons/build-for-humans. Runs on port 3001 (3000 was in use).

**Why:** Hackathon demo for Build for Humans NY Tech Week, June 2, deadline 4pm.

**How to apply:** Second-pass improvements are complete. Key architecture:
- `ANTHROPIC_API_KEY` must be set in `.env.local` — ALL 6 scenarios now call the live API (no cached verdicts)
- API route uses SSE streaming with `claude-sonnet-4-6` + `thinking: { type: "enabled", budget_tokens: 8000 }`
- `eventPhase` state: `idle → event → analyzing → verdict` — drives phone screen and console display
- Grandson call has word-by-word transcript animation (300ms/word) before analysis fires
- New `TechLogPanel` component slides in from right — shows OS events, latency, token estimates
- New `components/TechLogPanel.tsx` added
- `lib/scenarios.ts` has `scenarioMeta` and `osEvents` on every scenario; `cached` field removed
- `lib/types.ts` exports `EventPhase`, `ScenarioMeta`, `OsEvent`; `ScenarioEvent.cached` removed
- Dev server: `npm run dev` from the project root
