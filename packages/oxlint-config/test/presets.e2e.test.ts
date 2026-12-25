import { execFile } from 'node:child_process';
import { createRequire } from 'node:module';
import nodePath from 'node:path';
import { promisify } from 'node:util';

import { beforeAll, describe, expect, it } from 'vite-plus/test';

interface Diagnostic {
	/** The rule code, e.g. `typescript(no-floating-promises)`. */
	readonly code: string;
	readonly message: string;
}

interface LintResult {
	/** The oxlint output when the config could not be loaded, e.g. because of an unknown rule. */
	readonly configError?: string;
	readonly diagnostics: readonly Diagnostic[];
}

// `execFile` returns the child process, which `promisify` ignores in favor of its promise overload.
// oxlint-disable-next-line typescript/strict-void-return
const execFileAsync = promisify(execFile);
const oxlintBin = nodePath.join(
	nodePath.dirname(createRequire(import.meta.url).resolve('oxlint/package.json')),
	'bin/oxlint',
);
const fixturesDir = nodePath.join(import.meta.dirname, 'fixtures');

// Under `vp`, oxlint sees `VP_*` variables and reads the `lint` block of the nearest
// `vite.config.ts` instead of the fixture's `oxlint.config.ts`. Consumers run plain oxlint.
const oxlintEnv = Object.fromEntries(
	// oxlint-disable-next-line node/no-process-env
	Object.entries(process.env).filter(([key]: readonly [string, unknown]) => !key.startsWith('VP_')),
);

async function runOxlint(cwd: string, file: string): Promise<string> {
	try {
		const { stdout } = await execFileAsync(oxlintBin, ['--format=json', file], {
			cwd,
			env: oxlintEnv,
		});
		return stdout;
	} catch (error) {
		// oxlint exits with code 1 as soon as it reports an error, or when the config is invalid.
		if (
			error instanceof Error &&
			'code' in error &&
			error.code === 1 &&
			'stdout' in error &&
			typeof error.stdout === 'string'
		) {
			return error.stdout;
		}
		throw error;
	}
}

/**
 * Runs oxlint the way a consumer would: from the fixture directory, which holds an
 * `oxlint.config.ts` that extends a preset from the built package.
 *
 * @param fixture - The fixture directory inside `test/fixtures`.
 * @param file - The file inside the fixture directory to lint.
 * @returns The reported diagnostics, or the config error.
 */
async function lintFixture(fixture: string, file: string): Promise<LintResult> {
	const stdout = await runOxlint(nodePath.join(fixturesDir, fixture), file);

	try {
		// The shape of oxlint's JSON output is not validated at runtime.
		// oxlint-disable-next-line typescript/no-unsafe-type-assertion
		return JSON.parse(stdout) as LintResult;
	} catch {
		// oxlint prints config errors as plain text, even with `--format=json`.
		return { configError: stdout.trim(), diagnostics: [] };
	}
}

describe.each([
	{
		file: 'floating-promise.ts',
		fixture: 'base',
		preset: 'baseConfig',
		rule: 'typescript(no-floating-promises)',
	},
	{
		file: 'duplicate-character.ts',
		fixture: 'base-js',
		preset: 'baseJsConfig',
		rule: 'regexp(no-dupe-characters-character-class)',
	},
	{
		file: 'deep-nesting.tsx',
		fixture: 'react',
		preset: 'reactConfig',
		rule: 'react(jsx-max-depth)',
	},
	{
		file: 'plain-image.tsx',
		fixture: 'nextjs',
		preset: 'nextJsConfig',
		rule: 'next(no-img-element)',
	},
	{
		file: 'Button.stories.tsx',
		fixture: 'storybook',
		preset: 'storybookConfig',
		rule: 'storybook(default-exports)',
	},
	{
		file: 'Dynamic.stories.tsx',
		fixture: 'storybook',
		preset: 'storybookConfig',
		rule: 'storybook(static-csf-properties)',
	},
	{
		file: 'unknown-class.tsx',
		fixture: 'tailwindcss',
		preset: 'tailwindcssConfig',
		rule: 'better-tailwindcss(no-unknown-classes)',
	},
	{
		file: 'constructor-injection.component.ts',
		fixture: 'angular',
		preset: 'angularConfig',
		rule: '@angular-eslint(prefer-inject)',
	},
	{
		file: 'vitest-import.ts',
		fixture: 'vite-plus',
		preset: 'vitePlusConfig',
		rule: 'vite-plus(prefer-vite-plus-imports)',
	},
] as const)('$preset', ({ file, fixture, rule }) => {
	let result: LintResult;

	beforeAll(async () => {
		result = await lintFixture(fixture, file);
	});

	it('loads without a config error', () => {
		expect(result.configError).toBeUndefined();
	});

	it(`reports ${rule}`, () => {
		expect(result.diagnostics.map(({ code }) => code)).toContain(rule);
	});
});

describe('baseConfig top-level await', () => {
	it.each([
		{
			file: 'top-level-await.ts',
			reported: true,
			rule: 'node(no-top-level-await)',
			title: 'reports top-level await in importable modules',
		},
		{
			file: 'floating-promise.ts',
			reported: false,
			rule: 'unicorn(prefer-top-level-await)',
			title: 'does not ask importable modules for top-level await',
		},
		{
			file: 'bin.ts',
			reported: false,
			rule: 'node(no-top-level-await)',
			title: 'allows top-level await in files with a hashbang',
		},
		{
			file: 'scripts/top-level-await.ts',
			reported: false,
			rule: 'node(no-top-level-await)',
			title: 'allows top-level await in scripts',
		},
		{
			file: 'scripts/floating-promise.ts',
			reported: true,
			rule: 'unicorn(prefer-top-level-await)',
			title: 'asks scripts for top-level await',
		},
	] as const)('$title', async ({ file, reported, rule }) => {
		const { diagnostics } = await lintFixture('base', file);

		expect(diagnostics.map(({ code }) => code).includes(rule), `${rule} in ${file}`).toBe(reported);
	});
});

describe('baseConfig environment variables', () => {
	it.each([
		{ file: 'env.ts', reported: true, title: 'reports `process.env` in importable modules' },
		{ file: 'vite.config.ts', reported: false, title: 'allows `process.env` in config files' },
	] as const)('$title', async ({ file, reported }) => {
		const { diagnostics } = await lintFixture('base', file);

		expect(diagnostics.map(({ code }) => code).includes('node(no-process-env)')).toBe(reported);
	});
});

describe('baseConfig readonly parameters', () => {
	it('reports mutable parameters, but not the built-in types on the allow list', async () => {
		const { diagnostics } = await lintFixture('base', 'readonly-parameters.ts');

		expect(
			diagnostics.filter(({ code }) => code === 'typescript(prefer-readonly-parameter-types)'),
		).toHaveLength(1);
	});
});

describe('vitePlusConfig type checking', () => {
	// `options` of an extended config only count if oxlint merges them into the root config.
	it('reports TypeScript compiler diagnostics', async () => {
		const { diagnostics } = await lintFixture('vite-plus', 'type-error.ts');

		expect(diagnostics.map(({ code }) => code)).toContain('typescript(TS2322)');
	});
});

describe('preset combination from the README', () => {
	it('loads without a config error', async () => {
		const { configError } = await lintFixture('combined', 'index.tsx');

		expect(configError).toBeUndefined();
	});
});

describe('tailwindcssConfig options', () => {
	it('passes `entryPoint` on, so utilities from the entry point CSS are known', async () => {
		const { diagnostics } = await lintFixture('tailwindcss', 'unknown-class.tsx');
		const unknownClassMessages = diagnostics
			.filter(({ code }) => code === 'better-tailwindcss(no-unknown-classes)')
			.map(({ message }) => message);

		// Without Tailwind CSS the plugin disables its rules, so first make sure the rule ran at all.
		expect(unknownClassMessages).toContainEqual(expect.stringContaining('not-a-tailwind-class'));
		expect(unknownClassMessages).not.toContainEqual(expect.stringContaining('brand-card'));
	});
});
