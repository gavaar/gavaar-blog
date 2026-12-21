# Linting and formatting

Use Bun with Node.js 24 available on PATH, matching the deployment workflow.
Run `bun install --frozen-lockfile` after pulling dependency changes.

Run `bun run lint:fix` before `bun run format` so Prettier formats the sorted
imports. Review the diff, resolve remaining diagnostics and run `bun run check`.
Use `bun run lint` or `bun run format:check` to isolate a failure.

The [deployment workflow](../../.github/workflows/firebase-hosting-merge.yml)
requires a clean check and production build. Run `bun run build` locally after
changes to Angular bindings, templates or build configuration.

## Editor

Install the recommended VS Code extensions to enable automatic fixes and
formatting on save. The command-line checks work independently of the editor.

## Configuration

- [ESLint](../../eslint.config.mjs) checks TypeScript, inline and external
  Angular templates, and import order. Keep side-effect imports in execution order.
- [Prettier](../../.prettierrc.json) owns formatting. Check
  [the ignore list](../../.prettierignore) before changing its scope.
