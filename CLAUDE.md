@AGENTS.md

See AGENTS.md for the project structure and shared rules.

## Claude Code notes

- `.claude/settings.json` runs `.claude/hooks/format.mjs` after Edit, Write, and MultiEdit to format supported files with Prettier.
- Claude Code discovers its project skills through symlinks in `.claude/skills/` that point to `.agents/skills/`. Use `npx skills add ... -a claude-code -a codex -y` from the project root for shared installations.
