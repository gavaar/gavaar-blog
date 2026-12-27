# Development workflow

When setting up an agent or choosing a skill for a task, see
[Recommended global skills](skills.md).

## Decisions and scope

Check the relevant code and prior decisions first. Resolve low-risk details
using local conventions. When a choice affects behavior, architecture, data or
maintenance cost, ask one question at a time with a recommendation and trade-offs.
Follow an explicitly invoked grilling skill's interview process. Revisit settled
decisions only when new evidence changes the trade-off.

Trace a problem to its source, including callers outside the initial files.
If the fix exceeds the agreed scope, explain the evidence, affected files,
risks and verification plan. Separate required changes from optional improvements
and unrelated findings. Wait for approval of the specific expansion before editing
outside scope. Leave unrelated issues for separate work.

For a proposed dependency, explain what it solves, why existing options or a
small local solution fall short, and the maintenance and bundle impact.
Restoring the approved lockfile with `bun install --frozen-lockfile` is routine.

## Completion

- Compare the final changes with the starting worktree and agreed behavior.
  If concurrent edits conflict, pause the affected work and reconcile with the user.
- Run the applicable [checks](linting.md) and [behavior tests](testing.md).
  For UI changes, verify appearance and interactions in a browser when available.
- Distinguish pre-existing failures from regressions. Fix regressions without
  weakening checks. Report failed or skipped verification and remaining risks.
- Summarize the result and verification in proportion to the change.
