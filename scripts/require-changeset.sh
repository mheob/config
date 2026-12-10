#!/bin/sh
# Fails when the current branch adds no changeset compared to a base ref.
#
# Every change needs a changeset. A change that needs no release adds an empty one
# (`pnpm exec changeset add --empty`). The `pre-push` hook and the Check workflow both run this.
#
# `sh scripts/require-changeset.sh [base-ref]`, the base ref defaults to `origin/main`.

set -eu

base_ref="${1:-origin/main}"

# A leading dash would be read as an option of `git diff`.
case "$base_ref" in
-*)
	echo "Invalid base ref: $base_ref" >&2
	exit 2
	;;
esac

# `...` diffs against the merge base, so commits that landed on the base meanwhile do not count.
added=$(git diff --name-only --diff-filter=A "$base_ref...HEAD" -- .changeset)

if printf '%s\n' "$added" | grep -v '/README\.md$' | grep -q '\.md$'; then
	exit 0
fi

echo "No changeset was added compared to $base_ref." >&2
echo "Run \`pnpm exec changeset add\` if the change needs a release, or" >&2
echo "\`pnpm exec changeset add --empty\` if it does not, and commit the file." >&2
exit 1
