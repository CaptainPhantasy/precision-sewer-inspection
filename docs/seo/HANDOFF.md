# Handoff, 2026-12-16 1:40 PM (America/Indiana/Indianapolis)

## Owner instructions
Original (2026-12-16, earlier session): pull live production; improve Google ranking, SEO, GEO, backlinks and AI visibility with no regression; get a Bing Maps entry and Reddit visibility; say what works and must stay, what can be done autonomously with receipts and a ledger, and what insurances help.

Latest (2026-12-16): this repository, `LegacyAI-FloydsLabs/PSILIVE`, is now production. Apply the prepared patch on a branch; replace the old repository name in `scripts/verify-preview.mjs` and `AGENTS.md`; add `SSOT.md` and copy the release documents into `docs/seo/`; send second-opinion requests to a separate staff address taken from `SECOND_OPINION_NOTIFY_EMAIL` with no address in code; follow `AGENTS.md`; open one pull request; verify the Preview; do not merge; report results.

## Permissions
Push to branch `legacyai/sleepy-keller-bciqt3` and open one pull request to `main`. No permission to merge, to change `main`, or to change Vercel settings.

## Decisions (dated)
- 2026-12-16: Only additive changes; business schema, robots.txt, llms.txt, titles and copy untouched.
- 2026-12-16: No new articles and no `sameAs` additions without owner-confirmed facts.
- 2026-12-16: The session's assigned branch `legacyai/sleepy-keller-bciqt3` (created from `main` at `06a2a7c`) is the release branch.
- 2026-12-16: The staff copy is one extra message that reuses the existing admin notification body. An unset or invalid variable never fails the customer's request.
- 2026-12-16: `AGENTS.md` contained no repository name to replace; a statement naming this repository as production was added instead.
- 2026-12-16: Preview results are recorded in the pull request, not in this folder, so that recording them does not change the commit that was verified.

## Facts (provenance)
`SSOT.md` at the repository root and LEDGER section 1.

## Evidence pointers
`EVIDENCE.md`; `baseline-2026-12-16.json`; the pull request from `legacyai/sleepy-keller-bciqt3` for Preview comparison, deployment and check results.

## Remaining work
R4 release (owner approval and merge, then production capture and IndexNow submission), R5 Bing Places, R6 Reddit, R7 listing corrections, R11 live delivery once the variable is set.

## Blockers
- EXTERNAL_AUTHORITY: owner approval of the Preview before merge (R4).
- EXTERNAL_AUTHORITY: owner sets `SECOND_OPINION_NOTIFY_EMAIL` in Vercel (R11).
- EXTERNAL_AUTHORITY: owner sign-ins for Bing Places, Bing Webmaster Tools, listings, Reddit (R5 to R7).

## Next action
Owner: review the pull request and its Preview; add `SECOND_OPINION_NOTIFY_EMAIL` in Vercel for Production and Preview; approve the merge. After merge and production deploy: capture production, compare with the baseline, run `node scripts/indexnow-submit.mjs`.

## What could not be verified
- Why AI assistants recommend the site (no referral or citation data reachable).
- Whether Bing indexes the site.
- Google Business Profile, Apple Maps and Indiana Secretary of State records.
- Delivery of the staff copy from Vercel to the real address (variable not set yet).
- Fleet room briefing on `inference` (not reachable from this cloud container).

Completion decision: NOT COMPLETE. R1, R2, R8, R9, R10 pass; R3 and R11 pass locally with their Preview and live parts pending; R4 to R7 are open.
