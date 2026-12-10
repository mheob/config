// Fails when the current branch adds no changeset compared to a base ref.
//
// Every change needs a changeset. A change that needs no release adds an empty one
// (`pnpm exec changeset add --empty`). The `pre-push` hook and the Check workflow both run this.
//
// `node scripts/require-changeset.ts [base-ref]`, the base ref defaults to `origin/main`.

import { execFileSync } from 'node:child_process';
import process from 'node:process';

const baseRef = process.argv[2] ?? 'origin/main';

// `...` diffs against the merge base, so commits that landed on the base meanwhile do not count.
// oxlint-disable-next-line node/no-sync
const stdout = execFileSync(
	'git',
	['diff', '--name-only', '--diff-filter=A', `${baseRef}...HEAD`, '--', '.changeset'],
	{ encoding: 'utf8' },
);

const changesets = stdout
	.split('\n')
	.filter((file) => file.endsWith('.md') && !file.endsWith('/README.md'));

if (changesets.length === 0) {
	console.error(
		[
			`No changeset was added compared to ${baseRef}.`,
			'Run `pnpm exec changeset add` if the change needs a release, or',
			'`pnpm exec changeset add --empty` if it does not, and commit the file.',
		].join('\n'),
	);
	process.exitCode = 1;
}
