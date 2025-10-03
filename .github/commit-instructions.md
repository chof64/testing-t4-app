---
Purpose: Provide clear, consistent commit message guidance for contributors and
for GitHub Copilot suggestions. These rules match the project's semantic-release
configuration (`.releaserc.json`) so commits map to the correct release bumps.
---

Commit message format
---------------------

Use Conventional Commits. Structure:

type(scope?): subject

Optional body

Optional footer

Rules
-----
- Use imperative mood in the subject (e.g., "Add feature", not "Added feature").
- Keep the subject concise: 50 characters or less when possible.
- Capitalize only the first word of the subject; avoid trailing periods.
- Use a single blank line between subject and body.
- Wrap body at ~72 characters per line.
- Use the footer for breaking changes and issue references
  (e.g., "BREAKING CHANGE: ..." or "Closes #123").

Types and release mapping
-------------------------
These types come directly from the repository's release rules and determine the
semantic-release bump:

- feat: minor release
- fix: patch release
- docs: patch release
- style: patch release (formatting, no code change)
- refactor: patch release (code change that neither fixes a bug nor adds a
  feature)
- perf: patch release (performance improvements)
- test: patch release (adding or updating tests)
- chore: patch release (build tasks, package updates, tooling)
- ci: (use for CI config changes; treated like `chore`)

Suggested scopes
----------------
Use a scope to indicate the area affected. Examples:

- api
- app
- marketing
- auth
- db
- trpc
- ui
- components
- build

Examples
--------
- feat(api): add user admin endpoints
- fix(app): correct attendance calculation
- docs(readme): clarify setup steps
- style(ui): format button styles
- refactor(db): simplify prisma schema

Body and footer guidance
------------------------
- Body: explain the what and why (not the how). Keep it short and focused.
- Footer: put breaking changes and references here. Start breaking changes with
  `BREAKING CHANGE:` and include a short explanation and migration notes.

Notes
-----
- Prefer the listed `type(scope): subject` format when suggesting commit
  messages.
- Use the mapping above to infer whether a suggestion should be `feat`, `fix`,
  or a patch-type commit.
- Suggest scopes from the "Suggested scopes" list when applicable.
- Provide concise subjects under 50 characters; optionally include a
  one-sentence body and a footer if an issue is closed or a breaking change
  exists.
- If you're unsure which type to use: prefer `chore` for tooling and config,
  `fix` for bug fixes, and `feat` for user-visible features. The mapping above
  controls how semantic-release will create changelog entries and bump versions.
