# React / Next.js rules

- App router only (no pages router)
- Server components by default, client components only when needed
- shadcn/ui for components — check if component exists before building from scratch
- Tailwind utility classes only, no custom CSS unless unavoidable
- Loading and error states on every async boundary
- No hardcoded strings that should be env vars
