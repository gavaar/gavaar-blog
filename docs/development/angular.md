# Angular conventions

Prefer `OnPush`, signal inputs and outputs, and signals for reactive component
state. Use `computed` for values derived from that state.

## Component members

Start with injected dependencies, then inputs and outputs, state, derived values,
constructor and lifecycle hooks, public and protected methods, and private helpers.
Keep related logic together and declare fields before initializers that read them.

## Names and events

- Name inputs for the data they carry, such as `habit`. Use `is`, `has`, `can`
  or `should` for booleans, such as `isOpen` and `hasEffort`.
- Use `saveRequested` when the parent must perform the save. Use `habitSaved`
  only after a successful save.
- Call an operation like `saveHabit()` directly from the template. Use a handler
  like `onSaveRequested()` when the event requires extra coordination.

Prefer native buttons for actions and anchors for navigation. Check keyboard
operation and accessible names for custom controls, including icon-only actions.
