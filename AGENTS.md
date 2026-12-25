<!-- BEGIN:turborepo-agent-rules -->

# This is NOT the Turborepo you know

Turborepo configuration, task behavior, and CLI commands can vary between installed versions and may differ from your training data. Resolve the `turbo` package from this file's directory or relevant workspace; in monorepos, it may not be visible from the repository root. For example, run `node -p "require.resolve('turbo/package.json')"` from a workspace that depends on `turbo`.

Read `docs/README.md` inside that installed package first, then read the relevant pages from its `docs/` directory before changing Turborepo configuration or commands. Heed deprecation notices. These bundled docs match the installed package version and are available without network access.

This block is written and re-added by `turbo` before repository-scoped commands when an AI agent is detected. In the Turborepo source repository, its template is defined in `crates/turborepo-cli/src/cli/agent_guidance.rs`. Removing the managed block while updates are enabled means a later qualifying invocation will add it again. Set `"agentGuidance": false` in the root `turbo.json` or `turbo.jsonc` to opt out; this does not remove an existing block. Keep the block committed with your work to avoid an uncommitted change on the next agent invocation.
<!-- END:turborepo-agent-rules -->

# Agent Context

This is a monorepo of shareable configuration packages for development tools (`packages/*`). It is a configuration library, not an application, so keep changes backward compatible where possible.

## Structure

- pnpm workspaces with Turborepo for the package tasks; the toolchain is Vite+ (`vp lint`, `vp fmt`, `vp pack`, `vp test`).
- The root `vite.config.ts` holds the `lint` (OXLint), `fmt` (OXFmt) and `test` (Vitest projects, coverage) blocks. Each package that is built has its own `vite.config.ts` with a `pack` block and, where it needs test options, a `test` block.
- The tests run in one Vitest run over all packages.

## Key Commands

```bash
pnpm run build            # Build all packages
pnpm run lint             # Lint all packages
pnpm run test             # Build, then run the tests of all packages with coverage
pnpm run clean            # Clean build artifacts
pnpm run cspell           # Run spell checker (fails if .cspell.json and codebook.toml words differ)
pnpm run cspell:sync      # Merge the word lists of .cspell.json and codebook.toml
pnpm run vite-plus:sync   # Pin oxfmt, oxlint, vite, and @vitest/coverage-v8 to the versions that ship with Vite+
pnpm run vite-plus:check  # Fail if they differ, as the Check workflow does
pnpm run changeset        # Create a changeset
pnpm run version-packages # Bump versions
pnpm run release          # Publish packages
```

## Conventions

- Every pull request adds a changeset, an empty one (`pnpm exec changeset add --empty`) if the change needs no release. The `pre-push` hook and the Check workflow enforce this, see [CONTRIBUTING.md](CONTRIBUTING.md).
- Each package has its own README with its specific documentation.

## More Context

- Read [docs/agents/testing.md](docs/agents/testing.md) when you write or change tests or touch the coverage setup.
- Read [docs/agents/ci-and-services.md](docs/agents/ci-and-services.md) when you touch CI, SonarQube Cloud, Kodiak or Renovate.
