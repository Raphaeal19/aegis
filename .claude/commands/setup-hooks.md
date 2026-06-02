# /setup-hooks

Install git pre-commit hooks for this project.
Run once after /scaffold.

## Process
Create .git/hooks/pre-commit with these checks:

```bash
#!/bin/bash
# Pre-commit: basic sanity checks

# Python: ruff check if src/ exists
if [ -d "src" ] && command -v ruff &>/dev/null; then
  ruff check src/ --quiet
  if [ $? -ne 0 ]; then
    echo "❌ ruff check failed — fix errors before committing"
    exit 1
  fi
fi

# TypeScript: type check if tsconfig exists
if [ -f "tsconfig.json" ] && command -v npx &>/dev/null; then
  npx tsc --noEmit --quiet 2>/dev/null
  if [ $? -ne 0 ]; then
    echo "❌ TypeScript errors — fix before committing"
    exit 1
  fi
fi

# Block commits with debug statements
if git diff --cached | grep -qE "console\.log|print\(f?['\"]DEBUG"; then
  echo "⚠️  Debug statements detected — remove before committing"
  echo "    (to force commit anyway: git commit --no-verify)"
  exit 1
fi

echo "✅ Pre-commit checks passed"
exit 0
```

Make it executable:
chmod +x .git/hooks/pre-commit

## Rules
- Run /setup-hooks after every git init or clone
- The --no-verify flag bypasses hooks in an emergency — use sparingly
- In hackathon context: type check is a warning not a blocker if time is short
