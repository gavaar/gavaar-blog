# Colors

Use the theme variables in [variables.scss](../../src/styles/variables.scss).
The default theme is dark. The `light` class on the body selects the cream
background and darker accents.

- Use `--text` on `--background` for body copy. Use `--muted` for secondary
  text, borders and quieter controls. Reserve `--disabled` for inactive controls.
- Use `--primary` for headings and links, and `--secondary` for emphasis
  and visited links.
- Use `--success`, `--info`, `--warning` and `--error` for feedback.
  Use `--error` for destructive actions. Keep the success and info aliases
  in both theme scopes so they resolve against the active accents.
- Check foregrounds against their actual backgrounds in both themes. Aim for
  at least 4.5:1 for normal text and 3:1 for large text and essential icons.
  On solid accent fills, use `--background` for the label or icon.

## Non-Zero

Keep the [effort scale](../../src/app/routes/non-zero/components/habit-card/habit-card.scss)
local to the habit card. Stronger reds indicate more negative effort and stronger
blues indicate more positive effort. Neutral gray means a recorded zero. A faint
cell means no entry. Purple marks a checked goal or the selected day's outline.
