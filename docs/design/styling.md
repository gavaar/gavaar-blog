# Styling

Use SCSS for new and changed styles. Keep unrelated styles untouched.
Treat a Tailwind migration as a separate change.

## Four-point grid

Use multiples of `0.25rem` (4px at a 16px root) for margins, padding, gaps,
fixed component dimensions, icon sizes and corner radii. Write values directly,
such as `padding: 0.5rem 1rem`. Skip spacing tokens and use `0` for zero.

Use `px` for borders, outlines and fine optical adjustments. Let responsive
layouts use fluid units such as `%`, `fr` and viewport units.

## Typography

Inherit global defaults for headings, body text and small text. Override them
only when the component needs it. Preserve the browser's root font size.

Choose font sizes in `rem` for readability. Use unitless line heights that
land on the grid at the intended font size. For example, `font-size: 1rem`
with `line-height: 1.5` gives a 24px line at a 16px root.
