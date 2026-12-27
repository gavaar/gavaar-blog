# Testing

Use test-driven development for new behavior, bug fixes, business logic and
interactive UI changes. Pure visual changes, documentation and mechanical
formatting only need the applicable non-test checks.

1. Agree on the observable behavior and the public interface used to exercise it.
2. Write one test and confirm it fails for the expected reason.
3. Implement the smallest change that passes it. Run the test again.
4. Repeat for the next requested behavior, then run the affected tests together.

Assert outcomes visible to callers or users. Avoid mocks of internal collaborators,
private-method assertions and tests for hypothetical requirements.

Before a behavior-preserving refactor, confirm the relevant tests pass against
the current behavior. Fill gaps with focused characterization tests first.
Leave unrelated legacy code alone.

## First task requiring tests

The project has no test runner configured. At the first relevant task, propose
the smallest viable setup and obtain approval before adding dependencies.
Include affected tests in `bun run check` and the complete suite in
`bun run check:full` when introducing the runner. Update this guide then.
