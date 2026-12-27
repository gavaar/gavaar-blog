# Project guidelines

Keep complexity as low as the current requirements allow. Implement only
requested behavior. Prefer native capabilities and existing dependencies.
Get explicit approval before adding any dependency, including development tools.

Inspect Git status first. Preserve existing work and staging. Get explicit
permission before staging, unstaging, committing, branching, pushing, rewriting
history or discarding changes.

Proceed directly on clear, routine tasks. Investigate relevant dependencies
freely. Ask before consequential decisions or expanding implementation scope.
Run Ousterhout reviews only when explicitly requested.

Use TDD for behavior changes. Review your diff and run `bun run check` before
reporting implementation complete. Run `bun run check:full` before opening a PR.
Report verification gaps and unrelated findings separately.

## Documentation

Read only the guides relevant to the task. Revisit this list if the scope changes.

- For planning, scope decisions, approvals or verification beyond routine checks,
  read [Development workflow](docs/development/workflow.md).
- Before adding behavior, fixing bugs or refactoring, read
  [Testing](docs/development/testing.md).
- When creating or changing UI layout, spacing, sizing or typography, read
  [Styling](docs/design/styling.md).
- When choosing colors, changing themes or checking contrast, read
  [Colors](docs/design/colors.md).
- When creating, moving or renaming source files or deciding what to share,
  read [File organization and naming](docs/development/naming.md).
- For Angular work, use the `angular-developer` skill when available. Project
  conventions take precedence. Both checks above include the required build.
- For components, directives or templates, read the project's
  [Angular conventions](docs/development/angular.md).
- When configuring the editor, applying automatic fixes or troubleshooting
  checks, read [Linting and formatting](docs/development/linting.md).

Keep each convention in one place. Update the relevant guide when a convention
changes. When adding a guide, link it from the nearest relevant guide or this
file and say when to read it.
