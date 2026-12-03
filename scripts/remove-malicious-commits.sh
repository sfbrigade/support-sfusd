#!/usr/bin/env bash
# Removes the forged postcss.config.js commits from the 8 affected branches
# by resetting each branch directly to the last genuine commit that preceded
# the forced-push on 2026-09-10. This is safe because we've verified, for
# every branch below, that the target commit's tree is byte-for-byte
# identical to the branch's current tip except for postcss.config.js — the
# forged commit and the team's Tier-1 patch commit are both fully redundant
# once removed; nothing else is lost.
#
# Requires: push access to sfbrigade/support-sfusd, and the whole team
# already synced/aware per the incident coordination (no dangling work).
#
# Usage:
#   ./remove-malicious-commits.sh            # dry run — verifies only, pushes nothing
#   ./remove-malicious-commits.sh --push     # actually force-pushes after verification

set -euo pipefail

REPO_URL="git@github.com:sfbrigade/support-sfusd.git"
CLEAN_BLOB="12a703d900da8159c30e75acbd2c4d87ae177f62"
MALICIOUS_BLOB="4b57fd57b560bff8aa1e60c97e5753174d420762"
DO_PUSH="${1:-}"

# branch|last-genuine-commit-before-the-forced-push
TARGETS=(
  "brandon.feature/opportunities|69cb7f30eb5d2d1a4f9bb5c9a4bbf8a6ea9cd3a0"
  "feature/add-a11y-tooling-2|45ab63cc5875c2e9eae4b7197b370a417a49358b"
  "feature/brandon.our-process|d24d2d4b32adde1adf367c2b8652a7bed436b4ba"
  "feature/opportunity-schema|7a1a217625705fa5599a919e9715a10ccb86b9c1"
  "feature/payload-opportunities|c8059383bf068fb12c92189d674f403c7ad1871d"
  "feature/volunteer-your-way|796f89015a13c45c285dad6aa4fb4271262c2cca"
  "fix/persist-prod-db-on-build|0f365ea149f801a6c06b7cfebc8f6dee5685d964"
  "how-it-works-line|4febf1ce2e60acd8790816ae179f42e462b7159d"
)

echo "== fetching latest from origin =="
git fetch origin --quiet

MANIFEST="undo-manifest-$(date +%Y%m%d-%H%M%S).txt"
if [ "$DO_PUSH" = "--push" ]; then
  echo "# Undo manifest — restores each branch to its pre-script state." > "$MANIFEST"
  echo "# To undo one branch:" >> "$MANIFEST"
  echo "#   git push $REPO_URL <before-sha>:refs/heads/<branch> --force" >> "$MANIFEST"
  echo "# generated $(date -u +%Y-%m-%dT%H:%M:%SZ)" >> "$MANIFEST"
  echo "" >> "$MANIFEST"
fi

for pair in "${TARGETS[@]}"; do
  IFS='|' read -r branch clean_sha <<< "$pair"
  echo ""
  echo "=== $branch -> $clean_sha ==="

  current_tip=$(git rev-parse "origin/$branch")

  # 1. The restore-point commit must exist locally.
  git cat-file -e "$clean_sha" 2>/dev/null || {
    echo "  ABORT: $clean_sha not found locally. Run 'git fetch origin' and retry."
    exit 1
  }

  # 2. Its postcss.config.js must be the known-good blob, not the malicious one.
  blob=$(git ls-tree "$clean_sha" -- postcss.config.js | awk '{print $3}')
  if [ "$blob" != "$CLEAN_BLOB" ]; then
    echo "  ABORT: $clean_sha's postcss.config.js is not the known-good blob (got $blob)."
    exit 1
  fi

  # 3. Everything else in the tree must be identical to the branch's current tip —
  #    i.e. restoring to this commit loses no legitimate later work.
  diffstat=$(git diff --stat "$clean_sha" "$current_tip" -- . ':!postcss.config.js')
  if [ -n "$diffstat" ]; then
    echo "  ABORT: $clean_sha differs from current tip in more than postcss.config.js:"
    echo "$diffstat"
    echo "  This branch has real work beyond the incident — do not blindly reset it."
    exit 1
  fi

  # 4. The malicious blob must not be reachable from the restore point (sanity check).
  if git rev-list --objects "$clean_sha" | grep -q "^$MALICIOUS_BLOB "; then
    echo "  ABORT: malicious blob is somehow reachable from $clean_sha too. Investigate before proceeding."
    exit 1
  fi

  echo "  verified: $clean_sha is clean and equivalent to current tip minus the incident."

  if [ "$DO_PUSH" = "--push" ]; then
    echo "$branch: before=$current_tip after=$clean_sha" >> "$MANIFEST"
    echo "  pushing (force-with-lease, expects current tip to be $current_tip)..."
    git push "$REPO_URL" --force-with-lease="refs/heads/$branch:$current_tip" \
      "$clean_sha:refs/heads/$branch"
  else
    echo "  (dry run — pass --push to actually force-push this branch)"
  fi
done

if [ "$DO_PUSH" = "--push" ]; then
  echo ""
  echo "Undo manifest written to: $MANIFEST"
  echo "(also captured in full in the mirror backup, if one was taken beforehand)"
fi

echo ""
echo "== done =="
if [ "$DO_PUSH" = "--push" ]; then
  echo "Re-verifying: fetching and checking the malicious blob is no longer reachable..."
  git fetch origin --quiet
  for pair in "${TARGETS[@]}"; do
    IFS='|' read -r branch clean_sha <<< "$pair"
    tip=$(git rev-parse "origin/$branch")
    if [ "$tip" != "$clean_sha" ]; then
      echo "  WARNING: origin/$branch is now $tip, expected $clean_sha"
    fi
    if git rev-list --objects "origin/$branch" | grep -q "^$MALICIOUS_BLOB "; then
      echo "  WARNING: malicious blob still reachable from $branch!"
    else
      echo "  OK: $branch clean, malicious blob unreachable from its history."
    fi
  done
  echo ""
  echo "Tell every developer to run, for each of these branches they have locally:"
  echo "  git fetch origin"
  echo "  git checkout <branch>"
  echo "  git reset --hard origin/<branch>"
  echo "A plain 'git pull' will NOT work here — history was rewritten, not extended."
fi
