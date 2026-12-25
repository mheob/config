# OXLint Config

Opinionated, shared [OXLint](https://oxc.rs/docs/guide/usage/linter) configuration for my projects.

## Install

```bash
pnpm add -D @mheob/oxlint-config oxlint oxlint-tsgolint
```

`baseConfig` enables type-aware linting, and the standalone OXLint does not install the type-aware runtime on its own, so it needs `oxlint-tsgolint`. With [Vite+](https://viteplus.dev) 1.7.0 or later, `vp lint` runs the type-aware rules through the `tsrs` that ships with Vite+, so you can leave `oxlint-tsgolint` out. See [Type-aware linting](#type-aware-linting) for what type-aware linting implies — and how to opt out.

## Usage

Create an `oxlint.config.ts` at the root of your project and extend one or more of the provided configs:

```ts
// oxlint.config.ts
import { baseConfig, baseJsConfig } from '@mheob/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
	extends: [baseConfig, baseJsConfig],
});
```

Combine multiple configs by spreading them into the `extends` array:

```ts
// oxlint.config.ts
import {
	baseConfig,
	baseJsConfig,
	reactConfig,
	storybookConfig,
	tailwindcssConfig,
} from '@mheob/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
	extends: [baseConfig, baseJsConfig, reactConfig, storybookConfig, tailwindcssConfig()],
});
```

`tailwindcssConfig` is a factory function and must be called — see [`tailwindcssConfig`](#tailwindcssconfig) for its options.

Add project-specific rule overrides on top:

```ts
// oxlint.config.ts
import { baseConfig, baseJsConfig } from '@mheob/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
	extends: [baseConfig, baseJsConfig],
	rules: {
		'typescript/no-explicit-any': 'off',
	},
});
```

## Available configs

### `baseConfig`

The foundation for all projects. Enables the following OXLint plugins and covers their most important rules:

| Plugin       | Scope                            |
| ------------ | -------------------------------- |
| `eslint`     | General JS/TS best practices     |
| `typescript` | TypeScript-specific rules        |
| `unicorn`    | Modern JS idioms and consistency |
| `import`     | Import ordering and correctness  |
| `jsdoc`      | JSDoc comment quality            |
| `node`       | Node.js safety rules             |
| `oxc`        | OXC-native rules                 |
| `promise`    | Promise and async correctness    |

Also ships with file-specific overrides for CLI files, config files, scripts, Markdown code blocks, and Vitest test files (enabling the `vitest` plugin for spec/test/bench files).

Top-level `await` depends on the file. Importable modules must not use it (`node/no-top-level-await`), because it breaks `require(esm)` for consumers. CLI files (`cli.ts`, `cli/**`), config files (`*.config.ts`), scripts (`scripts/**`) and files with a hashbang may use it, and in CLI, config and script files `unicorn/prefer-top-level-await` asks for it instead of a floating async call.

Config files (`*.config.ts`) may read `process.env`; `node/no-process-env` stays on everywhere else.

It also turns on type-aware linting — see the next section.

### Type-aware linting

`baseConfig` sets:

```ts
options: {
	typeAware: true,
	typeCheck: true,
}
```

`typeAware` enables the rules that need type information (`no-unsafe-assignment`, `no-floating-promises`, `strict-boolean-expressions`, `prefer-readonly-parameter-types`, …). `typeCheck` additionally reports TypeScript compiler diagnostics through OXLint; it is still marked **experimental** by OXLint.

Two consequences worth planning for:

- **Every linted file needs to belong to a `tsconfig.json`.** Files outside any project — a `*.config.js` at the repo root, standalone scripts — resolve to the `error` type, which produces a burst of false `no-unsafe-*` warnings. Either include those files in a tsconfig or exclude them from linting.
- **Linting is slower**, since a TypeScript program is built for the linted files.

To opt out entirely:

```ts
// oxlint.config.ts
import { baseConfig } from '@mheob/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
	extends: [baseConfig],
	options: {
		typeAware: false,
	},
});
```

**Peer dependency for the standalone OXLint** (not needed with `vp lint` from Vite+ 1.7.0 or later):

```bash
pnpm add -D oxlint-tsgolint
```

### Readonly parameters

`typescript/prefer-readonly-parameter-types` does not report built-in types that cannot be made readonly (`AbortSignal`, `CryptoKey`, `Date`, `FormData`, `Headers`, `ReadableStream`, `Request`, `Response`, `URL`, `Uint8Array`), and it ignores parameters without a type annotation.

A rule entry in your project replaces these options instead of merging them. Spread the exported `readonlyParameterTypesOptions` to add your own types:

```ts
// oxlint.config.ts
import { baseConfig, readonlyParameterTypesOptions } from '@mheob/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
	extends: [baseConfig],
	rules: {
		'typescript/prefer-readonly-parameter-types': [
			'warn',
			{
				...readonlyParameterTypesOptions,
				allow: [...readonlyParameterTypesOptions.allow, 'Db'],
			},
		],
	},
});
```

### `baseJsConfig`

Extends `baseConfig` with additional rules provided via a JS plugin. Should be used alongside `baseConfig` in most projects:

| JS Plugin              | Scope                              |
| ---------------------- | ---------------------------------- |
| `eslint-plugin-regexp` | Regex correctness and optimisation |

OXLint only lints JavaScript and TypeScript files. JS plugins cannot bring their own parser yet, so there are no rules for JSON or YAML files.

### `reactConfig`

Extends the base with React-specific rules. Applied to `**/*.jsx` and `**/*.tsx` files:

| Plugin / Scope | Description                                                                    |
| -------------- | ------------------------------------------------------------------------------ |
| `jsx-a11y`     | Accessibility rules for JSX markup                                             |
| `react`        | JSX correctness, file extensions, max JSX depth, `only-export-components`      |
| `react-perf`   | Plugin loaded; rules can be enabled per project                                |
| `typescript`   | Turns off `explicit-function-return-type` and `explicit-module-boundary-types` |

Also relaxes `eslint/max-lines-per-function` and `eslint/max-statements` inside `.jsx` and `.tsx` files.

All rules come from OXLint's built-in plugins, so no extra peer dependencies are required.

### `nextJsConfig`

Enables OXLint's built-in `nextjs` plugin for `**/*.jsx` and `**/*.tsx` files (all rules as `warn`): font loading (`google-font-display`, `google-font-preconnect`, `no-page-custom-font`), script handling (`inline-script-id`, `next-script-for-ga`, `no-sync-scripts`, `no-before-interactive-script-outside-document`), document/head correctness (`no-document-import-in-page`, `no-head-import-in-document`, `no-duplicate-head`, `no-title-in-document-head`), and common mistakes (`no-async-client-component`, `no-html-link-for-pages`, `no-img-element`, `no-typos`).

`nextJsConfig` already extends `reactConfig`, so listing `reactConfig` separately is not necessary:

```ts
// oxlint.config.ts
import { baseConfig, baseJsConfig, nextJsConfig } from '@mheob/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
	extends: [baseConfig, baseJsConfig, nextJsConfig],
});
```

### `angularConfig`

Enables the TypeScript rules of [`angular-eslint`](https://github.com/angular-eslint/angular-eslint) for `**/*.ts` files, which OXLint runs as a JS plugin: its recommended set plus `prefer-signals`. Rules that need type information (`no-uncalled-signals`, `prefer-signal-model`, `reactive-context-must-read-signal`, `no-developer-preview`, `no-experimental`) crash there and are left out.

The plugin needs a TypeScript version below 6.1, the same one Angular needs. With TypeScript 7 in the package that installs it, the config does not load.

OXLint cannot read Angular templates. Lint `*.html` files with ESLint and `angular-eslint`.

**Required peer dependency:**

```bash
pnpm add -D @angular-eslint/eslint-plugin
```

### `storybookConfig`

Enables Storybook-specific rules for story files (`**/*stories.{js,jsx,ts,tsx}`) and `.storybook/main.ts`:

- Story structure and exports (`default-exports`, `story-exports`)
- Interaction best practices (`await-interactions`, `context-in-play-function`)
- Naming conventions (`prefer-pascal-case`, `no-redundant-story-name`)
- CSF properties must be static (`static-csf-properties`, error); requires `eslint-plugin-storybook` 11 or newer
- Relaxes `no-console`, `no-alert`, and `rules-of-hooks` inside story files

**Required peer dependency:**

```bash
pnpm add -D eslint-plugin-storybook
```

### `tailwindcssConfig`

Enforces consistent Tailwind CSS class usage via `eslint-plugin-better-tailwindcss`:

| Rule                                                  | Severity |
| ----------------------------------------------------- | -------- |
| `better-tailwindcss/enforce-consistent-class-order`   | warn     |
| `better-tailwindcss/enforce-consistent-line-wrapping` | warn     |
| `better-tailwindcss/enforce-canonical-classes`        | error    |
| `better-tailwindcss/no-deprecated-classes`            | warn     |
| `better-tailwindcss/no-duplicate-classes`             | warn     |
| `better-tailwindcss/no-unnecessary-whitespace`        | warn     |
| `better-tailwindcss/no-concatenated-classes`          | error    |
| `better-tailwindcss/no-conflicting-classes`           | error    |
| `better-tailwindcss/no-unknown-classes`               | error    |

Unlike the other configs, `tailwindcssConfig` is a function. Call it to configure the Tailwind CSS entry point and the classes that `enforce-canonical-classes` and `no-unknown-classes` should ignore:

```ts
// oxlint.config.ts
import { baseConfig, baseJsConfig, tailwindcssConfig } from '@mheob/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
	extends: [
		baseConfig,
		baseJsConfig,
		tailwindcssConfig({
			options: { entryPoint: './src/styles/index.css' },
			ignoredClasses: ['my-prefix-.+'],
		}),
	],
});
```

Both arguments are optional — `tailwindcssConfig()` applies the rules with the plugin defaults.

`options` is passed to every rule as rule options, because OXLint does not hand the `settings` of a config in `extends` on to JS plugins. Every common option of [`eslint-plugin-better-tailwindcss`](https://github.com/schoero/eslint-plugin-better-tailwindcss) is available (`entryPoint`, `tailwindConfig`, `tsconfig`, `cwd`, `detectComponentClasses`, `rootFontSize`, `messageStyle`, `selectors`). The argument type is exported as `TailwindcssConfig`.

**Required peer dependency:**

```bash
pnpm add -D eslint-plugin-better-tailwindcss
```

### `vitePlusConfig`

For projects that lint with `vp lint` from [Vite+](https://viteplus.dev). Projects that run plain `oxlint` leave it out and do not need Vite+.

It loads the `vite-plus` JS plugin, sets `vite-plus/prefer-vite-plus-imports` to `error` (import from `vite-plus` and `vite-plus/test` instead of `vite` and `vitest`) and turns on `typeAware` and `typeCheck`, so `vp check` also type-checks:

```ts
// vite.config.ts
import { baseConfig, vitePlusConfig } from '@mheob/oxlint-config';
import { defineConfig } from 'vite-plus';

export default defineConfig({
	lint: {
		extends: [baseConfig, vitePlusConfig],
	},
});
```

**Required peer dependency:**

```bash
pnpm add -D vite-plus
```

## Upgrading

A breaking change is released as a new major version. Renovate with the [shared preset](https://github.com/mheob/renovate-config) opens a separate pull request for it, labeled `major ⚠️`, which Kodiak does not merge on its own.

1. Read the [changelog](https://github.com/mheob/config/blob/main/packages/oxlint-config/CHANGELOG.md) for every major version you skip over. The steps are listed there, usually under "To upgrade".
2. Apply them on the branch of the update pull request.
3. Run the linter and merge once it passes.

## Editor integration

### VS Code

Install the [OXC VS Code extension](https://marketplace.visualstudio.com/items?itemName=oxc.oxc-vscode) and add to `.vscode/settings.json`:

```jsonc
{
	"editor.defaultFormatter": "oxc.oxc-vscode",
	"editor.formatOnSave": true,
	"editor.codeActionsOnSave": {
		"source.fixAll.oxc": "explicit",
	},
}
```

### Zed

Add to `.zed/settings.json`:

```jsonc
{
	"lsp": {
		"oxc": {
			"initialization_options": {
				"settings": {
					"run": "onSave",
					"configPath": "./oxlint.config.ts",
				},
			},
		},
	},
}
```

## Scripts

Add to your `package.json`:

```json
{
	"scripts": {
		"format": "oxfmt",
		"format:check": "oxfmt --check",
		"lint": "oxlint",
		"lint:fix": "oxlint --fix"
	}
}
```
