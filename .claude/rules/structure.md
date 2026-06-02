# Project structure rules

## File length limits
- Target: under 300 lines per file
- Hard limit: 500 lines — split before exceeding this
- If a file is growing past 300 lines, extract into modules

## Python structure
src/
├── main.py              ← app entry point only, no business logic
├── api/
│   ├── routes/          ← one file per resource (users.py, items.py)
│   └── dependencies.py  ← shared FastAPI dependencies
├── core/
│   ├── config.py        ← settings and env vars (Pydantic BaseSettings)
│   └── database.py      ← DB connection only
├── models/              ← Pydantic models, one file per domain
├── services/            ← business logic, one file per domain
└── utils/               ← pure helper functions, no side effects

## React / Next.js structure
src/
├── app/                 ← Next.js app router pages
├── components/
│   ├── ui/              ← shadcn/ui components (do not modify)
│   └── [feature]/       ← feature-specific components
├── lib/
│   ├── api.ts           ← API client functions
│   ├── utils.ts         ← shared utilities
│   └── types.ts         ← shared TypeScript types
└── hooks/               ← custom React hooks

## Rules Claude must follow
- Never put business logic in route handlers — use services/
- Never put API calls directly in components — use lib/api.ts
- One component per file, named to match the file
- Shared types go in lib/types.ts — never inline complex types
- Config and env vars go in core/config.py — never os.getenv() inline

## When to split a file
- Function count exceeds 8 in one file
- File exceeds 300 lines
- Multiple unrelated concerns exist in the same file
- A new feature touches more than 30% of an existing file
