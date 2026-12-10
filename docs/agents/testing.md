# Tests

Every package with code has tests in `test/`. The root `vite.config.ts` lists `packages/*` as Vitest projects and measures the coverage of `packages/*/src/**` in one report (`coverage/lcov.info`).

- `*.test.ts` - Unit tests that import from `src/`. Only these count for the coverage.
- `*.e2e.test.ts` - Run the real tool (commitlint, oxlint, oxfmt) against the built `dist/`, the way a consumer uses the package. The tool runs in a child process, so these tests add no coverage.
- `test/fixtures/` - Input files for the e2e tests. Linting and SonarQube Cloud skip them.

Run one package with `vp test --project @mheob/<package>`. The e2e tests need `pnpm run build` first.
