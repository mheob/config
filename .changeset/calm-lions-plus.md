---
'@mheob/oxlint-config': minor
---

Add `vitePlusConfig` for projects that lint with `vp lint`: it loads the Vite+ lint plugin, sets `vite-plus/prefer-vite-plus-imports` to `error` and turns on type-aware linting and type checking. `vite-plus` is an optional peer dependency.
