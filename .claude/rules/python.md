# Python rules

- Use uv for package management (faster than pip)
- All deps in pyproject.toml, never requirements.txt alone
- FastAPI for APIs: always include response_model, status_code
- Pydantic v2 for all data models
- Async by default for I/O-bound work
- Never catch bare Exception — always specific exception types
- Log errors with context, not just the message
