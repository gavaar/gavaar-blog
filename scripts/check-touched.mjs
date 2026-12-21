import { lstatSync } from 'node:fs';

import { $ } from 'bun';

const staged = await $`git diff --cached --name-only --no-renames -z`.text();
const unstaged = await $`git ls-files --modified --others --exclude-standard -z`.text();

// Check the working copy once, including partially staged files and rename destinations.
const files = [...new Set((staged + unstaged).split('\0'))].filter(
  (path) => path && lstatSync(path, { throwIfNoEntry: false })?.isFile(),
);
const source = files.filter((path) => /^src\/.*\.(ts|html)$/.test(path));

if (source.length) await $`eslint --max-warnings 0 -- ${source}`;
if (files.length) await $`prettier --check --ignore-unknown -- ${files}`;
