# Publishing and verification requirements

These requirements apply to every assistant working in this repository. They
record the owner's instruction after PR #13 was reported ready while its
GitGuardian check was failing.

This repository, `LegacyAI-FloydsLabs/PSILIVE`, is production: Vercel project
`precision_sewer_inspection_website` deploys its `main` branch to
precisionsewerinspections.com. It was transferred from
`CaptainPhantasy/precision-sewer-inspection`, which is no longer the source.
Read `SSOT.md` at the start of every session.

## Before publishing any Git objects or updating a remote branch

1. Inspect the exact diff and preserve unrelated work. Never stage private
   environment files, credentials, customer-data reviews or authentication state.
2. Stage the intended snapshot and run
   `node scripts/check-secrets.mjs --staged origin/main`. Record its tree SHA.
   Publish that exact tree only. Any edit invalidates the scan. A failed or
   unavailable scanner blocks publishing. Never disable detection to get green.
3. Run the checks appropriate to the change. Dependency/runtime changes require
   clean install, lint, type checking, build and relevant behavior checks. Test
   integration changes against the isolated local database/Mailpit environment.
4. For ordinary Git pushes, enable the additional guard with
   `git config core.hooksPath .githooks`. It scans every outgoing commit, including
   secrets removed by a later commit. Do not use `--no-verify`.
5. GitHub connector/API uploads bypass Git hooks. They still require the same
   staged-tree scan before upload. A hook is not server-side branch protection.

## After every push or remote branch update

1. Stay with the deployment until its final result. Inspect build logs on any
   failure, fix the cause, and repeat verification for the new commit.
2. Run `node scripts/verify-preview.mjs <PR-number>` for the current remote head.
   This checks both GitHub status contexts and check runs, including GitGuardian.
   Vercel success alone is insufficient. Missing, pending, failed or unavailable
   checks block a completion claim. Re-read the head to reject stale evidence.
3. Check PR bot findings and review comments. Explain and remediate each security
   finding based on its source. Do not dismiss or suppress a finding simply to
   pass. Rotate real exposed credentials; do not rotate a fabricated test value.
4. Verify Vercel's READY deployment belongs to that exact commit, branch, project
   and Preview environment. Perform relevant smoke checks and inspect runtime
   errors. Do not create production records or send live notifications for
   dependency verification.
5. Report the exact commit, PR, deployment URL and check results. Distinguish
   build success from complete verification. If blocked, name the unresolved
   check; do not claim the Preview is fully verified.

## Production boundary

Target upgrade PRs directly at `main`, never at another temporary upgrade
branch. Verify the base when opening or updating each PR. If a PR includes a
previously verified, unmerged stage, state the required merge order explicitly;
deleting a merged stage's branch must not close the next PR.

Keep `main` and production unchanged until the owner approves the concrete
Preview. Record the production deployment and commit before release. Never
force-push `main`. A history repair on an assistant-owned, unmerged Preview
branch must preserve the old commits locally and use an exact expected-head
lease; never overwrite someone else's new commits.

## Code Review Rules

Review the complete proposed change at a named head commit before posting
findings or starting repairs. Cover every changed area and relevant callers,
contracts, tests, and edge cases. Keep reviewing after the first finding.
Collect every distinct, actionable, evidence-backed issue found in that
scope, deduplicate by root cause, and publish the findings in one review
submission. Use inline comments for location and one final summary listing
the whole batch, not a series of review/fix loops. Do not pad the list with
speculation or style preferences. Use parallel coverage if available and
consolidate before publishing. For an explicitly requested whole-repository
audit, report that broader scope separately from a PR review.

Finish the first pass with exactly one explicit verdict:

- **REVIEW COMPLETE — READY FOR REPAIRS**: Include the head SHA, reviewed scope,
  and all identified issues with severity, file/line, impact, and suggested
  remediation. This means the batch is ready for the repair agent, not merge.
- **REVIEW COMPLETE — NO ACTIONABLE FINDINGS**: Include the head and checks.
  An initial pass is not the post-repair merge verdict.
- **REVIEW INCOMPLETE — NOT CLEARED TO MERGE**: Name every unreviewed area or
  verification limit that prevents a complete verdict. Never use a clean
  summary or silent reaction as a substitute for a complete review.

Repair only after the findings handoff and on request. Apply the accepted
batch together, report checks, and wait for the requested verification pass.
Do not request a fresh review after each individual fix.

On requested post-repair verification, verify the exact current PR head,
recheck every original finding, and review the full current diff and related
paths for regressions and new actionable issues. Check required CI and
approvals. If all findings are addressed, no new actionable issues remain,
and required checks and approvals are satisfied, state **VERIFICATION
COMPLETE — CLEARED TO MERGE** with the head SHA and verification evidence.
Otherwise state **NOT CLEARED TO MERGE** and list all remaining findings or
blockers together. Never clear an outdated head or imply that reviewer
clearance replaces branch protection, owner approval, or release authorization.
