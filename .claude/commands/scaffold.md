# /scaffold

Create the initial project structure for this hackathon.
Run this once immediately after /kickoff and /plan are done.

## Process
1. Read CLAUDE.md — confirm stack (Python backend / React frontend / both)
2. Read PLAN.md — understand what features are planned
3. Create the folder structure following .claude/rules/structure.md
4. Create stub files with correct imports and empty implementations
5. Create .env.example with all keys the project will need
6. Initialize git if not already done
7. Make the first commit: "chore: initial project scaffold"

## For Python + FastAPI
Create:
- pyproject.toml with fastapi, uvicorn[standard], pydantic, pydantic-settings
- src/main.py — FastAPI app with health check endpoint
- src/core/config.py — BaseSettings with DATABASE_URL, API_KEY placeholders
- src/api/routes/ — empty __init__.py
- .env.example

## For Next.js
Create:
- Initialize with: npx create-next-app@latest . --typescript --tailwind
  --app --no-src-dir --import-alias "@/*"
- Install shadcn: npx shadcn@latest init
- src/lib/api.ts — empty API client stub
- src/lib/types.ts — empty types file

## Rules
- Stub files should have correct imports but empty/placeholder implementations
- Every stub should be immediately runnable — no import errors
- .env.example must list every env var the project will need
- Do not over-scaffold — only create what PLAN.md says is needed
