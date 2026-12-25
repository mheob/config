// Keeps the tools that Vite+ ships on the versions it bundles. `vp lint` and `vp fmt` run the
// bundled oxlint and oxfmt, and `vp test --coverage` refuses a coverage provider that doesn't match
// the bundled Vitest. The catalog pins them exactly, so pnpm installs a single copy that the tests
// share with Vite+, and the `oxlint` peer range of `@mheob/oxlint-config` starts at the same version.
//
// `oxlint-tsgolint` is not synced: since 1.7.0, Vite+ runs type-aware rules through its own `tsrs`.
// The catalog keeps it as a caret range, because the standalone oxlint still needs it.
//
// `node scripts/sync-vite-plus-versions.ts` reads the installed Vite+, so run `pnpm install` first.
// A raised peer range also gets a patch changeset. `--check` writes nothing and fails on drift, so a
// pull request that updates Vite+ cannot merge before it is synced.

import { readFile, writeFile } from 'node:fs/promises';
import process from 'node:process';

import vitePlus from 'vite-plus/package.json' with { type: 'json' };
import { versions } from 'vite-plus/versions';

/** The catalog entries that follow Vite+, with the bundled version each one has to match. */
const catalogEntries = {
	'@vitest/coverage-v8': versions.vitest,
	oxfmt: versions.oxfmt,
	oxlint: versions.oxlint,
	// The alias for the core of Vite+, which the `vite@*` override forces on every package.
	vite: vitePlus.dependencies.vite,
};

/** The peer dependencies of `@mheob/oxlint-config` that start at the bundled versions. */
const oxlintPeers = ['oxlint'] as const;

const workspaceUrl = new URL('../pnpm-workspace.yaml', import.meta.url);
const packageUrl = new URL('../packages/oxlint-config/package.json', import.meta.url);
const changesetUrl = new URL('../.changeset/vite-plus-oxlint-peer.md', import.meta.url);

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// Edits the catalog line in place, so comments and formatting of `pnpm-workspace.yaml` survive.
// Scoped names are quoted in the catalog, unscoped ones are not.
function pinCatalogEntry(workspace: string, name: string, version: string): string {
	const escapedName = name.replaceAll(/[$()*+.?[\\\]^{|}]/gu, String.raw`\$&`);
	const entry = new RegExp(
		String.raw`^(catalog:\n(?: {2}.*\n)*? {2}"?${escapedName}"?: ).*$`,
		'mu',
	);

	if (!entry.test(workspace)) {
		throw new Error(`pnpm-workspace.yaml: the catalog has no \`${name}\` entry.`);
	}

	return workspace.replace(entry, `$1${version}`);
}

const packageJson: unknown = JSON.parse(await readFile(packageUrl, 'utf8'));

if (!isRecord(packageJson) || !isRecord(packageJson.peerDependencies)) {
	throw new TypeError('packages/oxlint-config/package.json: `peerDependencies` is missing.');
}

const { peerDependencies } = packageJson;
const workspace = await readFile(workspaceUrl, 'utf8');
let syncedWorkspace = workspace;

for (const [name, version] of Object.entries(catalogEntries)) {
	syncedWorkspace = pinCatalogEntry(syncedWorkspace, name, version);
}

const raisedPeers = oxlintPeers.filter((name) => peerDependencies[name] !== `^${versions[name]}`);
const summary = Object.entries(catalogEntries)
	.map(([name, version]: readonly [string, string]) => `${name}@${version}`)
	.join(', ');

if (process.argv.includes('--check')) {
	if (syncedWorkspace !== workspace || raisedPeers.length > 0) {
		console.error(
			`Out of sync with Vite+, expected ${summary}. Run \`pnpm run vite-plus:sync\` and commit the result.`,
		);
		process.exitCode = 1;
	}
} else {
	for (const name of raisedPeers) {
		peerDependencies[name] = `^${versions[name]}`;
	}

	await writeFile(workspaceUrl, syncedWorkspace);
	await writeFile(packageUrl, `${JSON.stringify(packageJson, null, '\t')}\n`);

	if (raisedPeers.length > 0) {
		const ranges = raisedPeers.map((name) => `\`${name}\` to \`^${versions[name]}\``).join(', ');
		await writeFile(
			changesetUrl,
			`---\n'@mheob/oxlint-config': patch\n---\n\nRaise the peer range of ${ranges}, the version that ships with Vite+ ${vitePlus.version}.\n`,
		);
	}

	console.log(`Synced ${summary} from Vite+.`);
}
