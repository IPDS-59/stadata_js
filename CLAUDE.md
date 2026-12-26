# Project Instructions for AI Agents

This file provides instructions and context for AI coding agents working on this project.

<!-- BEGIN BEADS INTEGRATION v:1 profile:minimal hash:6cd5cc61 -->
## Beads Issue Tracker

This project uses **bd (beads)** for issue tracking. Run `bd prime` to see full workflow context and commands.

### Quick Reference

```bash
bd ready              # Find available work
bd show <id>          # View issue details
bd update <id> --claim  # Claim work
bd close <id>         # Complete work
```

### Rules

- Use `bd` for ALL task tracking — do NOT use TodoWrite, TaskCreate, or markdown TODO lists
- Run `bd prime` for detailed command reference and session close protocol
- Use `bd remember` for persistent knowledge — do NOT use MEMORY.md files

**Architecture in one line:** issues live in a local Dolt DB; sync uses `refs/dolt/data` on your git remote; `.beads/issues.jsonl` is a passive export. See https://github.com/gastownhall/beads/blob/main/docs/SYNC_CONCEPTS.md for details and anti-patterns.

## Agent Context Profiles

The managed Beads block is task-tracking guidance, not permission to override repository, user, or orchestrator instructions.

- **Conservative (default)**: Use `bd` for task tracking. Do not run git commits, git pushes, or Dolt remote sync unless explicitly asked. At handoff, report changed files, validation, and suggested next commands.
- **Minimal**: Keep tool instruction files as pointers to `bd prime`; use the same conservative git policy unless active instructions say otherwise.
- **Team-maintainer**: Only when the repository explicitly opts in, agents may close beads, run quality gates, commit, and push as part of session close. A current "do not commit" or "do not push" instruction still wins.

## Session Completion

This protocol applies when ending a Beads implementation workflow. It is subordinate to explicit user, repository, and orchestrator instructions.

1. **File issues for remaining work** - Create beads for anything that needs follow-up
2. **Run quality gates** (if code changed) - Tests, linters, builds
3. **Update issue status** - Close finished work, update in-progress items
4. **Handle git/sync by active profile**:
   ```bash
   # Conservative/minimal/default: report status and proposed commands; wait for approval.
   git status

   # Team-maintainer opt-in only, unless current instructions forbid it:
   git pull --rebase
   git push
   git status
   ```
5. **Hand off** - Summarize changes, validation, issue status, and any blocked sync/commit/push step

**Critical rules:**
- Explicit user or orchestrator instructions override this Beads block.
- Do not commit or push without clear authority from the active profile or the current user request.
- If a required sync or push is blocked, stop and report the exact command and error.
<!-- END BEADS INTEGRATION -->


## Build & Test

```bash
npm ci
npm run ci          # lint, type check, tests with coverage, build
npm run docs:build  # docs site
```

The docs workflow installs with `pnpm install --frozen-lockfile`, CI uses `npm ci`. Update both lockfiles when dependencies change.

## Architecture Overview

`src/composables/useXxx.ts` is the public API. `src/features/<name>/` holds types and parsing. `StadataJS` (class API) is deprecated: do not add methods to it.

## Definition of done for an endpoint

`src/features/__tests__/harness.test.ts` checks the first four rules. CI fails when one is broken.

1. Put code in named files. `index.ts` only re-exports, because coverage and the bundle report ignore its content.
2. Every composable method has a test. Never add a name to the `UNTESTED` list.
3. Every method is documented in `docs/api` and `docs/en/api`.
4. Docs name only methods that exist.
5. Call the live API before you write code (`API_KEY` in `.env`, never print it). The [spec](https://webapi.bps.go.id/documentation/openapi.yaml) and the server differ.
6. Add a detail method only when the server answers it. Do not ship an endpoint that returns an error.
7. A missing record returns `NotFoundFailure`, never `ok()` with empty fields.
8. Add a new composable to `createStadataClient` and the README table.
9. A removed or renamed method is a breaking change: major version, migration notes, and a BREAKING CHANGES entry in the changelog (the generator omits it).

Coverage thresholds in `jest.config.js` sit just under the measured coverage. Raise them when coverage rises. Never lower them to make CI pass.
