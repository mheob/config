# @mheob/oxlint-config

## 5.0.0

### Major Changes

- [#510](https://github.com/mheob/config/pull/510) ([@mheob](https://github.com/mheob)): `storybookConfig` now enables `storybook/static-csf-properties` as an error, so story files with dynamic `title` or other CSF meta values fail lint. The rule needs `eslint-plugin-storybook` 11, so its peer range is narrowed from `^10.6.7 || ^11.0.0` to `^11.0.0`.
  
  To upgrade:
  
  1. Upgrade `eslint-plugin-storybook` to 11: `pnpm add -D eslint-plugin-storybook@^11`.
  2. Make sure story titles are string literals, or a top-level `const` holding one. Fix any dynamic `title` values that lint now reports.

### Minor Changes

- [#508](https://github.com/mheob/config/pull/508) ([@mheob](https://github.com/mheob)): Add `angularConfig` with the TypeScript rules of `angular-eslint`. It needs `@angular-eslint/eslint-plugin` as a peer dependency.

- [#509](https://github.com/mheob/config/pull/509) ([@mheob](https://github.com/mheob)): Add `vitePlusConfig` for projects that lint with `vp lint`: it loads the Vite+ lint plugin, sets `vite-plus/prefer-vite-plus-imports` to `error` and turns on type-aware linting and type checking. `vite-plus` is an optional peer dependency.

- [#505](https://github.com/mheob/config/pull/505) ([@mheob](https://github.com/mheob)): `baseConfig` now allows `process.env` in config files and no longer reports built-in types such as `Date`, `URL` or `Request` in `typescript/prefer-readonly-parameter-types`. The rule options are exported as `readonlyParameterTypesOptions`.

### Patch Changes

- [#511](https://github.com/mheob/config/pull/511) ([@mheob](https://github.com/mheob)): Describe in the README how a consuming project upgrades to a new major version.

## 4.1.5

### Patch Changes

- [#494](https://github.com/mheob/config/pull/494) ([@mheob](https://github.com/mheob)): Update dependencies across the workspace, including `vite-plus` (1.12.0), `conventional-changelog-conventionalcommits` (^10.4.3), and `eslint-plugin-storybook` (^11.1.0). Raise the `oxlint` peer range in `oxlint-config` to `^1.99.0`, the version that ships with Vite+ 1.12.0.

## 4.1.4

### Patch Changes

- [#489](https://github.com/mheob/config/pull/489) ([@mheob](https://github.com/mheob)): Disable the `import/exports-last` rule in `baseConfig`.

- [#474](https://github.com/mheob/config/pull/474) ([@renovate](https://github.com/apps/renovate)): Accept `eslint-plugin-storybook` 11 as a peer dependency, next to 10.

## 4.1.3

### Patch Changes

- [#450](https://github.com/mheob/config/pull/450) ([@mheob](https://github.com/mheob)): Update dependencies across the workspace, including `vite-plus` (1.7.0), `eslint-plugin-better-tailwindcss` (^4.11.0), `eslint-plugin-storybook` (^10.6.7), `tailwindcss` (^4.3.5), `turbo` (^2.11.12), and `cspell` (^10.5.2). Raise the `oxlint` peer range to `^1.94.0`, the version that ships with Vite+ 1.7.0, and the `oxlint-tsgolint` peer range to `^7.0.2007`, the lowest version that oxlint 1.94.0 accepts. Raise the `eslint-plugin-better-tailwindcss` and `eslint-plugin-storybook` peer ranges to `^4.11.0` and `^10.6.7`. oxlint 1.94.0 adds no rules and moves none to another category.
  
  `oxlint-tsgolint` is now an optional peer dependency. Vite+ 1.7.0 runs the type-aware rules of `vp lint` through its own `tsrs`, so projects that lint with Vite+ no longer need it. Projects that run the standalone `oxlint` still need `oxlint-tsgolint` for the type-aware rules that `baseConfig` enables.

## 4.1.2

### Patch Changes

- [#441](https://github.com/mheob/config/pull/441) ([@mheob](https://github.com/mheob)): Update dependencies across the workspace, including `vite-plus` (1.3.0), `@commitlint/cli` (^21.2.4), `eslint-plugin-better-tailwindcss` (^4.10.0), `eslint-plugin-storybook` (^10.6.3), `turbo` (^2.11.10), `lefthook` (^2.2.2), `cspell` (^10.4.0), and `@types/node` (^26.6.5). Raise the `oxlint` and `oxlint-tsgolint` peer ranges in `oxlint-config` to `^1.88.0` and `^7.0.2004`, the versions that ship with Vite+ 1.3.0, the `eslint-plugin-better-tailwindcss` and `eslint-plugin-storybook` peer ranges to `^4.10.0` and `^10.6.3`, and the `@commitlint/cli` peer range in `commitlint-config` to `^21.2.4`.

- [#444](https://github.com/mheob/config/pull/444) ([@mheob](https://github.com/mheob)): Update dependencies across the workspace, including `vite-plus` (1.5.0), `eslint-plugin-regexp` (^3.3.3), `eslint-plugin-storybook` (^10.6.5), `tailwindcss` (^4.3.4), and `@types/node` (^26.6.6). Raise the `oxlint` and `oxlint-tsgolint` peer ranges to `^1.91.0` and `^7.0.2005`, the versions that ship with Vite+ 1.5.0, and the `eslint-plugin-regexp` and `eslint-plugin-storybook` peer ranges to `^3.3.3` and `^10.6.5`. oxlint 1.91.0 adds the type-aware rule `typescript/no-unsafe-enum-assignment` to the `suspicious` category, which this config reports as an error.

## 4.1.1

### Patch Changes

- [#434](https://github.com/mheob/config/pull/434) ([@mheob](https://github.com/mheob)): Align the `oxlint` and `oxlint-tsgolint` peer ranges with the versions that ship with Vite+. The `oxlint` peer range drops from `^1.86.0` to `^1.85.0`, so projects that lint with `vp lint` no longer need a second, newer oxlint.

- [#437](https://github.com/mheob/config/pull/437) ([@mheob](https://github.com/mheob)): Update dependencies across the workspace, including `vite-plus` (1.1.0), `eslint-plugin-better-tailwindcss` (^4.9.0), `eslint-plugin-storybook` (^10.6.1), `conventional-changelog-conventionalcommits` (^10.4.1), `turbo` (^2.11.7), `lefthook` (^2.1.17), `cspell` (^10.3.6), and `@types/node` (^26.6.4). Raise the `oxlint` peer range in `oxlint-config` to `^1.87.0`, the version that ships with Vite+ 1.1.0, and the `eslint-plugin-better-tailwindcss` and `eslint-plugin-storybook` peer ranges to `^4.9.0` and `^10.6.1`.

## 4.1.0

### Minor Changes

- [#424](https://github.com/mheob/config/pull/424) ([@mheob](https://github.com/mheob)): feat(oxlint): enable `better-tailwindcss/no-concatenated-classes`
  
  `tailwindcssConfig` now reports concatenated class names as an error, matching the recommended config of `eslint-plugin-better-tailwindcss`.

### Patch Changes

- [#423](https://github.com/mheob/config/pull/423) ([@mheob](https://github.com/mheob)): chore(deps): update dependencies
  
  Raises the catalog ranges of the peer dependencies: `oxlint` to `^1.86.0`, `oxlint-tsgolint` to `^7.0.2003`, `eslint-plugin-regexp` to `^3.3.1`, and `@commitlint/cli` to `^21.2.3`. The remaining updates (`@changesets/cli`, `@types/node`, `cspell`, `cve-lite-cli`, `lefthook`, `oxfmt`, `turbo`) affect development only.

- [#429](https://github.com/mheob/config/pull/429) ([@mheob](https://github.com/mheob)): fix(oxlint): remove the JSON and YAML overrides from `baseJsConfig`
  
  OXLint only lints JavaScript and TypeScript files, and JS plugins cannot bring their own parser yet. The overrides for `*.json`, `*.json5`, `*.jsonc`, `tsconfig*.json`, `*.yaml` and `*.yml` never applied, so removing them does not change any lint results. `eslint-plugin-jsonc` and `eslint-plugin-yml` are no longer optional peer dependencies and can be uninstalled.

- [#427](https://github.com/mheob/config/pull/427) ([@mheob](https://github.com/mheob)): fix(oxlint): pass the `tailwindcssConfig` options to the rules
  
  OXLint does not hand the `settings` of a config in `extends` on to JS plugins, so `options` such as `entryPoint` never reached `eslint-plugin-better-tailwindcss` and the plugin fell back to the default Tailwind CSS classes. The options are now passed to every rule as rule options. Projects that set `options` may see new findings, because the rules now check against the project's own Tailwind CSS setup.

- [#424](https://github.com/mheob/config/pull/424) ([@mheob](https://github.com/mheob)): fix(oxlint): correct the `TailwindcssConfig` option types
  
  `options.entrypoint` is renamed to `options.entryPoint`, the key `eslint-plugin-better-tailwindcss` actually reads. The previous spelling was silently ignored, so the plugin fell back to the default Tailwind CSS classes instead of the project's entry point. `options.selectors` is now typed as an array of selectors, as the plugin expects.

- [#431](https://github.com/mheob/config/pull/431) ([@mheob](https://github.com/mheob)): fix(oxlint): stop the conflicting top-level `await` rules in `baseConfig`
  
  `node/no-top-level-await` and `unicorn/prefer-top-level-await` were both active for every file, so code got a warning with and without top-level `await`. Importable modules now only get `node/no-top-level-await`, which no longer reports files with a hashbang. CLI, config and script files only get `unicorn/prefer-top-level-await`. No new warnings are reported anywhere.

## 4.0.1

### Patch Changes

- [#414](https://github.com/mheob/config/pull/414) ([@mheob](https://github.com/mheob)): chore(deps): update all non-major dependencies
  
  Raises the catalog ranges of the peer dependencies: `eslint-plugin-jsonc` to `^3.4.2`, `eslint-plugin-regexp` to `^3.2.0`, and `eslint-plugin-storybook` to `^10.6.0`.

## 4.0.0

### Major Changes

- [#412](https://github.com/mheob/config/pull/412) ([@mheob](https://github.com/mheob)): feat(oxlint)!: make `tailwindcssConfig` configurable
  
  `tailwindcssConfig` is now a factory function instead of a static config object. It accepts the `better-tailwindcss` plugin settings via `options` and a list of ignored classes via `ignoredClasses`, which is applied to `enforce-canonical-classes` and `no-unknown-classes`. The argument type is exported as `TailwindcssConfig`.
  
  `enforce-canonical-classes` is raised from `warn` to `error`.
  
  **Breaking change:** update your config from `extends: [tailwindcssConfig]` to `extends: [tailwindcssConfig()]`. Plugin settings that were previously declared under `settings.tailwindcss` in the consuming config now belong in the `options` argument.

### Minor Changes

- [#412](https://github.com/mheob/config/pull/412) ([@mheob](https://github.com/mheob)): feat(oxlint): lint JSX files and enable the `jsx-a11y` and `promise` plugins
  
  `reactConfig` and `nextJsConfig` now also apply to `**/*.jsx` files, `reactConfig` enables the `jsx-a11y` plugin, and `baseConfig` enables the `promise` plugin. `nextJsConfig` extends `reactConfig`, so listing both is no longer necessary.

### Patch Changes

- [#406](https://github.com/mheob/config/pull/406) ([@renovate](https://github.com/apps/renovate)): chore(deps): update all non-major dependencies

- [#413](https://github.com/mheob/config/pull/413) ([@mheob](https://github.com/mheob)): chore(deps): update all non-major dependencies
  
  Raises the catalog ranges of the peer dependencies: `oxlint` to `^1.81.0`, `@commitlint/cli` to `^21.2.2`, and `czg` to `^1.14.0`. The remaining updates (`@changesets/cli`, `@types/node`, `cspell`, `cve-lite-cli`, `lefthook`, `oxfmt`, `turbo`) affect development only.

## 3.0.1

### Patch Changes

- [#404](https://github.com/mheob/config/pull/404) ([@mheob](https://github.com/mheob)): Switch the repository's package manager from Bun to pnpm. The published package contents are unchanged; only the install instructions in the READMEs now use `pnpm add -D`.

## 3.0.0

### Major Changes

- [#403](https://github.com/mheob/config/pull/403) ([@mheob](https://github.com/mheob)): Enable type-aware linting in `baseConfig` via `oxlint-tsgolint`.

  `baseConfig` now sets `options.typeAware` and `options.typeCheck`, which activates the rules that need type information (`no-unsafe-*`, `no-floating-promises`, `strict-boolean-expressions`, `prefer-readonly-parameter-types`, …) and surfaces TypeScript compiler diagnostics through OXLint.

  **This is a breaking change.** To upgrade:

  - Install the new required peer dependency: `bun add -D oxlint-tsgolint`
  - Make sure every linted file belongs to a `tsconfig.json`. Files outside a TypeScript project resolve to the `error` type and produce false `no-unsafe-*` warnings — root-level `*.config.js` files are the usual offender, so either include them in a tsconfig or exclude them from linting.
  - Expect new warnings in existing code, and slower lint runs, since a TypeScript program is built for the linted files.

  To stay on the previous behaviour, set `options.typeAware: false` in your own config. Note that `typeCheck` is still marked experimental by OXLint.

### Patch Changes

- [#402](https://github.com/mheob/config/pull/402) ([@mheob](https://github.com/mheob)): Fix documentation drift in the package READMEs and ship a `LICENSE` file with `@mheob/oxfmt-config` and `@mheob/oxlint-config`.

  - `@mheob/commitlint-config`: the README showed CommonJS `require` and Commitizen with `cz-git`; the package is ESM-only and uses `czg`.
  - `@mheob/oxfmt-config`: the `baseConfig` table listed `arrowParens`, which is no longer set, and claimed the Markdown override raises `printWidth`, when it sets `proseWrap: 'never'`. `sortImports` and `sortTailwindcss` were missing.
  - `@mheob/oxlint-config`: the `reactConfig` section listed `react-hooks`, `react-dom`, and `react-web-api` plus three peer dependencies that are not used — the config loads the built-in `react`, `react-perf`, and `typescript` plugins. The `nextJsConfig` export is now documented.

- [#400](https://github.com/mheob/config/pull/400) ([@mheob](https://github.com/mheob)): Update the bundled JS plugins and raise their peer dependency floors: `eslint-plugin-jsonc` to `^3.4.1`, `eslint-plugin-storybook` to `^10.5.7`, and `eslint-plugin-yml` to `^3.8.1`.

## 2.4.0

### Minor Changes

- [#398](https://github.com/mheob/config/pull/398) ([@mheob](https://github.com/mheob)): Update dependencies across the workspace, including `oxfmt` (^0.62.0), `oxlint` (^1.77.0), `tsdown` (^0.22.14), `@types/node` (^26.1.2), `turbo` (^2.10.8), `eslint-plugin-better-tailwindcss` (^4.7.0), `eslint-plugin-storybook` (^10.5.6), and `eslint-plugin-yml` (^3.7.0). Bump the `oxlint` peer range in `oxlint-config` to `^1.77.0`.

## 2.3.1

### Patch Changes

- [#389](https://github.com/mheob/config/pull/389) ([@mheob](https://github.com/mheob)): Update all non-major dependencies including `@commitlint/cli`, `oxfmt`, `oxlint`, `turbo`, `tsdown`, and `lint-staged`. Adjust
  peer dependency ranges for `@commitlint/cli` (^21.1.0), `oxfmt` (>=0.56.0 <1.0.0), and `oxlint` (^1.71.0).

- [#392](https://github.com/mheob/config/pull/392) ([@mheob](https://github.com/mheob)): Update dependencies across the workspace, including `@commitlint/cli` (^21.2.1), `oxfmt` (^0.59.0), `oxlint` (^1.74.0), `tsdown`
  (^0.22.9), `typescript` (^7.0.2), and `@types/node` (^26.1.1). Widen the `oxfmt` peer range to `>=0.59.0` and bump the
  `eslint-plugin-*` peer ranges in `oxlint-config`. Raise the supported Node engine range to `^24.0.0 || >=26.0.0` and update
  `.nvmrc` to `26.5.0`.

## 2.3.0

### Minor Changes

- [#384](https://github.com/mheob/config/pull/384) ([@mheob](https://github.com/mheob)): Add new lint rules for vitest overrides, import, TypeScript, and unicorn plugins. Move eslint-plugin-jsonc, eslint-plugin-regexp,
  and eslint-plugin-yml to optional peer dependencies.

### Patch Changes

- [#384](https://github.com/mheob/config/pull/384) ([@mheob](https://github.com/mheob)): Update dependencies: oxfmt ^0.53.0, oxlint ^1.68.0, tsdown ^0.21.10, czg ^1.13.1

## 2.2.0

### Minor Changes

- [#381](https://github.com/mheob/config/pull/381) ([@mheob](https://github.com/mheob)): Streamline the base and React configs by removing explicit rule declarations that are already enforced through category-level
  severity settings. This reduces noise in the config and makes the intent clearer.

  Notable behavioral changes:

  - Downgrade `vitest/consistent-test-it` from `error` to `warn` and remove the other vitest rules that are covered by categories
  - Add `eslint/no-magic-numbers` (warn) with sensible ignore list for common numeric literals
  - Add `import/max-dependencies` (warn, max 20) to discourage overly large import lists
  - Explicitly disable `unicorn/no-null`, `eslint/capitalized-comments`, `eslint/id-length`, `eslint/no-plusplus`,
    `eslint/no-undef`, `eslint/no-undefined`, `oxc/no-async-await`, and `oxc/no-optional-chaining` which would otherwise be enabled
    by category defaults
  - In the React config: replace removed rule overrides with `jsx-filename-extension`, `jsx-max-depth` (max 10), and explicit `off`
    entries for `react/no-multi-comp`, `react/jsx-props-no-spreading`, `react/react-in-jsx-scope`, and
    `typescript/explicit-module-boundary-types`

## 2.1.0

### Minor Changes

- [#379](https://github.com/mheob/config/pull/379) ([@mheob](https://github.com/mheob)): feat(oxlint-config): add rule categories with default severity levels to `baseConfig`

- [#379](https://github.com/mheob/config/pull/379) ([@mheob](https://github.com/mheob)): feat(oxlint-config): add `nextjsConfig` with all supported Next.js oxlint rules

## 2.0.1

### Patch Changes

- [#377](https://github.com/mheob/config/pull/377) ([@mheob](https://github.com/mheob)): fix(react): replace `react/no-target-blank` with the correct rule name `react/jsx-no-target-blank`

## 2.0.0

### Major Changes

- [#375](https://github.com/mheob/config/pull/375) ([@mheob](https://github.com/mheob)): Migrate react lint rules from eslint plugins to native oxlint plugins, dropping the optional peer dependencies on
  `eslint-plugin-react-dom`, `eslint-plugin-react-web-api`, and `eslint-plugin-react-x`. Add `react-perf` rules and align with the
  built-in oxlint react plugin.

  Upgrade oxfmt to `^0.44.0` and oxlint to `^1.59.0` across all packages.

  Add tsdown build configuration to `@mheob/commitlint-config` using the shared internal preset.

## 1.0.1

### Patch Changes

- [#369](https://github.com/mheob/config/pull/369) ([@mheob](https://github.com/mheob)): docs: rewrite README to accurately reflect the source code

  - Document the previously missing `baseJsConfig` export and its JS plugins (`regexp`, `jsonc`, `yml`)
  - Fix `baseConfig` plugin table (remove plugins that belong to `baseJsConfig`)
  - Remove non-existent `toml` plugin section
  - Correct `tailwindcss/` rule prefixes to `better-tailwindcss/`
  - Add `react-hooks` to the `reactConfig` plugin table
  - Add peer dependency install snippets for optional configs
  - Replace all `ni` install commands with `bun add -D`

## 1.0.0

### Major Changes

- [#365](https://github.com/mheob/config/pull/365) ([@mheob](https://github.com/mheob)): Add `@mheob/oxlint-config` package.
  - `@mheob/oxlint-config` provides a shared OXLint configuration with presets for base, React, Storybook, and Tailwind CSS
