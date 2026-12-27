# Linting and formatting

Use Bun with Node.js 24 available on PATH, matching the deployment workflow.
Run `bun install --frozen-lockfile` after pulling dependency changes.

## Verification

- `bun run check` checks the current contents of staged, unstaged and untracked
  files. ESLint checks touched TypeScript and HTML under `src/`. Prettier checks
  supported files. Deleted paths are skipped. The development build runs even
  on a clean working tree and writes to `dist/check/` to keep Firebase's
  `dist/browser/` deployment files intact.
- `bun run check:full` runs project-wide lint and formatting checks, then builds
  the production bundle. The [CI workflow](../../.github/workflows/firebase-hosting-merge.yml)
  runs it on pull requests and pushes to `main`. Only the latter deploy to Firebase.

Neither command runs tests yet. See [Testing](testing.md) for the rollout.

Use `bun run lint` or `bun run format:check` to isolate a failure. For intentional
project-wide fixes, run `bun run lint:fix` before `bun run format` so Prettier
formats the sorted imports. For focused edits, limit fixes to the affected files.

## Editor

Install the recommended VS Code extensions to enable automatic fixes and
formatting on save. The command-line checks work independently of the editor.

## Configuration

- [ESLint](../../eslint.config.mjs) checks TypeScript, inline and external
  Angular templates, and import order. Keep side-effect imports in execution order.
- [Prettier](../../.prettierrc.json) owns formatting. Check
  [the ignore list](../../.prettierignore) before changing its scope.
