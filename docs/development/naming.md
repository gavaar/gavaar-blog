# File organization and naming

## Feature ownership

Keep feature-specific code under `src/app/routes/<feature>/`. A small feature
can keep its types next to its page. Add folders such as `clients/`, `entities/`,
`components/` or `state/` as related files accumulate.

When a second feature needs the same code, move the shared responsibility to
the appropriate folder under `src/app/` instead of importing another feature's
internals. Keep app-wide infrastructure there too. Use `src/lib/` for reusable
code that is independent of the app.

## File naming

Use kebab-case for source directories and file base names. Keep related files
together and create only the files the implementation needs.

For a component named `HabitCard`, use `habit-card/habit-card.ts`. Give its
external template, styles and tests the same base name (`habit-card.html`,
`habit-card.scss`, `habit-card.spec.ts`). Omit the `.component` suffix.

For other TypeScript files, include the role when it clarifies the name.
Examples include `auth.client.ts`, `permissions.service.ts`,
`selected-day.state.ts`, `habit.types.ts`, `bg-img-url.pipe.ts`,
`hold-click.directive.ts` and `auth.guard.ts`. Reserve `index.ts` for re-exports.
