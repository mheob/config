---
'@mheob/oxlint-config': minor
---

`baseConfig` now allows `process.env` in config files and no longer reports built-in types such as `Date`, `URL` or `Request` in `typescript/prefer-readonly-parameter-types`. The rule options are exported as `readonlyParameterTypesOptions`.
