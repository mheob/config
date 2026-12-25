---
'@mheob/oxlint-config': minor
---

`storybookConfig` now enables `storybook/static-csf-properties` as an error, so story files with dynamic `title` or other CSF meta values fail lint. The rule needs `eslint-plugin-storybook` 11, so its peer range is narrowed from `^10.6.7 || ^11.0.0` to `^11.0.0`.
