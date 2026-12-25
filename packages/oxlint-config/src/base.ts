import { defineConfig } from 'oxlint';

import { readonlyParameterTypesOptions } from './readonly-parameter-types';

export const baseConfig = defineConfig({
	categories: {
		correctness: 'error',
		nursery: 'warn',
		pedantic: 'warn',
		perf: 'warn',
		restriction: 'warn',
		style: 'warn',
		suspicious: 'error',
	},

	env: {
		browser: true,
		builtin: true,
		es2026: true,
		node: true,
	},

	globals: {
		AudioWorkletGlobalScope: 'readonly',
		AudioWorkletProcessor: 'readonly',
		WorkletGlobalScope: 'readonly',
		currentFrame: 'readonly',
		currentTime: 'readonly',
		registerProcessor: 'readonly',
		sampleRate: 'readonly',
	},

	// Type-aware linting via `oxlint-tsgolint`, or via `tsrs` under `vp lint` from Vite+ 1.7.0 and
	// later. This requires a resolvable `tsconfig.json` for every linted file — files outside a
	// project emit `error`-typed false positives.
	// `typeCheck` additionally surfaces the TypeScript compiler diagnostics and is still marked
	// experimental by OXLint, so consumers who need to opt out should set `options.typeAware: false`
	// in their own config.
	options: {
		typeAware: true,
		typeCheck: true,
	},

	overrides: [
		// CLI
		{
			files: ['**/cli.ts', '**/cli/**/*.ts'],
			rules: {
				'eslint/no-console': 'off',
				'node/no-top-level-await': 'off',
				'unicorn/no-process-exit': 'off',
				'unicorn/prefer-top-level-await': 'warn',
			},
		},

		// Config
		{
			files: ['**/*.config.ts', '**/*.config.*.ts'],
			rules: {
				'eslint/no-console': 'off',
				// Config files run in Node and read the environment.
				'node/no-process-env': 'off',
				'node/no-top-level-await': 'off',
				'typescript/explicit-function-return-type': 'off',
				'unicorn/prefer-top-level-await': 'warn',
			},
		},

		// Markdown
		{
			files: [
				'**/*.md/**/*.ts',
				'**/*.md/**/*.js',
				'**/*.md/**/*.json',
				'**/*.md/**/*.json5',
				'**/*.md/**/*.jsonc',
			],
			rules: {
				'eslint/no-alert': 'off',
				'eslint/no-console': 'off',
				'eslint/no-labels': 'off',
				'eslint/no-lone-blocks': 'off',
				'eslint/no-redeclare': 'off',
				'eslint/no-unused-expressions': 'off',
				'eslint/no-unused-labels': 'off',
				'eslint/no-unused-vars': 'off',
				'eslint/unicode-bom': 'off',
				'typescript/await-thenable': 'off',
				'typescript/consistent-type-imports': 'off',
				'typescript/no-floating-promises': 'off',
				'typescript/no-for-in-array': 'off',
				'typescript/no-implied-eval': 'off',
				'typescript/no-misused-promises': 'off',
				'typescript/no-namespace': 'off',
				'typescript/no-require-imports': 'off',
				'typescript/no-unnecessary-type-assertion': 'off',
				'typescript/no-unsafe-argument': 'off',
				'typescript/no-unsafe-assignment': 'off',
				'typescript/no-unsafe-call': 'off',
				'typescript/no-unsafe-member-access': 'off',
				'typescript/no-unsafe-return': 'off',
				'typescript/no-var-requires': 'off',
				'typescript/restrict-plus-operands': 'off',
				'typescript/restrict-template-expressions': 'off',
				'typescript/unbound-method': 'off',
			},
		},

		// Scripts
		{
			files: ['**/scripts/**/*.ts'],
			rules: {
				'eslint/no-console': 'off',
				'node/no-top-level-await': 'off',
				'typescript/explicit-function-return-type': 'off',
				'unicorn/no-process-exit': 'off',
				'unicorn/prefer-top-level-await': 'warn',
			},
		},

		// Vitest rules
		{
			files: [
				'**/__tests__/**/*.ts',
				'**/__tests__/**/*.tsx',
				'**/*.spec.ts',
				'**/*.spec.tsx',
				'**/*.test.ts',
				'**/*.test.tsx',
				'**/*.bench.ts',
				'**/*.bench.tsx',
				'**/*.benchmark.ts',
				'**/*.benchmark.tsx',
			],
			plugins: ['vitest'],
			rules: {
				'eslint/init-declarations': 'off',
				'eslint/max-lines': 'off',
				'eslint/max-statements': 'off',
				'eslint/no-magic-numbers': 'off',
				'import/no-namespace': 'off',
				'vitest/consistent-test-it': ['warn', { fn: 'it', withinDescribe: 'it' }],
				'vitest/max-nested-describe': 'off',
				'vitest/no-hooks': 'off',
				'vitest/no-importing-vitest-globals': 'off',
				'vitest/no-mocks-import': 'off',
				'vitest/prefer-called-times': 'off',
				'vitest/prefer-expect-assertions': 'off',
				'vitest/prefer-to-be-falsy': 'off',
				'vitest/prefer-to-be-truthy': 'off',
				'vitest/require-mock-type-parameters': 'off',
				'vitest/require-test-timeout': 'off',
				'vitest/require-to-throw-message': 'off',
				'vitest/valid-title': 'off',
			},
		},
	],

	plugins: ['eslint', 'node', 'jsdoc', 'import', 'oxc', 'promise', 'typescript', 'unicorn'],

	rules: {
		// ESLint rules
		'eslint/capitalized-comments': 'off',
		'eslint/class-methods-use-this': 'off',
		'eslint/curly': 'off',
		'eslint/eqeqeq': ['error', 'smart'],
		'eslint/func-style': ['warn', 'declaration', { allowArrowFunctions: true }],
		'eslint/id-length': 'off',
		'eslint/max-lines': 'off',
		'eslint/max-lines-per-function': 'off',
		'eslint/new-cap': ['error', { capIsNew: false }],
		'eslint/no-console': ['warn', { allow: ['error', 'info', 'warn'] }],
		'eslint/no-duplicate-imports': ['error', { allowSeparateTypeImports: true }],
		'eslint/no-implicit-coercion': ['error', { allow: ['+', '~'] }],
		'eslint/no-inline-comments': 'off',
		'eslint/no-magic-numbers': [
			'warn',
			{
				ignore: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
				ignoreArrayIndexes: true,
				ignoreDefaultValues: true,
				ignoreEnums: true,
				ignoreTypeIndexes: true,
			},
		],
		'eslint/no-plusplus': 'off',
		'eslint/no-redeclare': ['error', { builtinGlobals: false }],
		'eslint/no-restricted-globals': [
			'error',
			{ message: 'Use `globalThis` instead.', name: 'global' },
			{ message: 'Use `globalThis` instead.', name: 'self' },
		],
		'eslint/no-ternary': 'off',
		'eslint/no-undef': 'off',
		'eslint/no-undefined': 'off',
		'eslint/no-unneeded-ternary': ['error', { defaultAssignment: false }],
		'eslint/one-var': 'off',
		'eslint/prefer-destructuring': 'off',
		'eslint/require-await': 'off',
		'eslint/sort-imports': 'off',
		'eslint/sort-keys': ['warn', 'asc', { allowLineSeparatedGroups: true, natural: true }],

		'import/consistent-type-specifier-style': 'off',
		'import/exports-last': 'off',
		'import/group-exports': 'off',
		'import/max-dependencies': ['warn', { max: 20 }],
		'import/no-anonymous-default-export': 'off',
		'import/no-default-export': 'off',
		'import/no-named-default': 'off',
		'import/no-named-export': 'off',
		'import/no-nodejs-modules': 'off',
		'import/no-relative-parent-imports': 'off',
		'import/prefer-default-export': 'off',
		'import/unambiguous': 'off',

		// JSDoc rules
		'jsdoc/check-property-names': 'warn',
		'jsdoc/check-tag-names': 'warn',
		'jsdoc/implements-on-classes': 'warn',
		'jsdoc/no-defaults': 'warn',
		'jsdoc/require-param-type': 'off',
		'jsdoc/require-property': 'warn',
		'jsdoc/require-property-description': 'warn',
		'jsdoc/require-property-name': 'warn',
		'jsdoc/require-returns-type': 'off',
		'jsdoc/require-yields': 'warn',

		// Node rules
		'node/no-exports-assign': 'error',
		'node/no-new-require': 'error',
		// Top-level `await` breaks `require(esm)` of an importable module. The CLI, config and
		// scripts overrides allow it instead, and so does a hashbang.
		'node/no-top-level-await': ['warn', { ignoreBin: true }],

		// OXC rules
		'oxc/no-async-await': 'off',
		'oxc/no-optional-chaining': 'off',
		'oxc/no-rest-spread-properties': 'off',

		// TypeScript rules
		'typescript/ban-ts-comment': ['error', { 'ts-ignore': 'allow-with-description' }],
		'typescript/consistent-type-definitions': ['error', 'interface'],
		'typescript/explicit-function-return-type': ['error', { allowExpressions: true }],
		'typescript/no-extraneous-class': [
			'error',
			{ allowStaticOnly: true, allowWithDecorator: true },
		],
		'typescript/parameter-properties': ['warn', { prefer: 'parameter-property' }],
		'typescript/prefer-readonly-parameter-types': ['warn', readonlyParameterTypesOptions],

		// Unicorn rules
		'unicorn/no-null': 'off',
		'unicorn/no-static-only-class': 'off',
		// Contradicts `node/no-top-level-await`, so it only applies to entry points.
		'unicorn/prefer-top-level-await': 'off',
	},
});
