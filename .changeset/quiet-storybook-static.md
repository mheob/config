---
'@mheob/oxlint-config': major
---

`storybookConfig` now enables `storybook/static-csf-properties` as an error, so story files with dynamic `title` or other CSF meta values fail lint. The rule needs `eslint-plugin-storybook` 11, so its peer range is narrowed from `^10.6.7 || ^11.0.0` to `^11.0.0`.

To upgrade:

1. Upgrade `eslint-plugin-storybook` to 11: `pnpm add -D eslint-plugin-storybook@^11`.
2. Make sure story titles are string literals, or a top-level `const` holding one. Fix any dynamic `title` values that lint now reports.
