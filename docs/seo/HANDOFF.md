# Handoff, 2026-12-16 3:05 PM (America/Indiana/Indianapolis)

## Owner instructions
Original (2026-12-16): pull live production; improve Google ranking, SEO, GEO, backlinks and AI visibility with no regression; get a Bing Maps entry and Reddit visibility; say what works and must stay, what can be done autonomously with receipts and a ledger, and what insurances help.

Release (2026-12-16): this repository, `LegacyAI-FloydsLabs/PSILIVE`, is production. Apply the prepared patch, name this repository in the tools, add `SSOT.md` and the release documents, send second-opinion requests to a separate staff address from `SECOND_OPINION_NOTIFY_EMAIL` with no address in code, open one pull request, verify, do not merge.

Latest (2026-12-16, after the merge): correct the documents in their own pull request, separate from the Next.js upgrade; do whatever else can be done to improve the site's visibility.

## Permissions
Push branches and open pull requests to `main`. No permission to merge, to change `main` directly, or to change Vercel settings. The owner merges.

## Decisions (dated)
- 2026-12-16: Only additive changes; business schema, robots.txt, llms.txt, titles and copy untouched.
- 2026-12-16: No new articles and no `sameAs` additions without owner-confirmed facts.
- 2026-12-16: The staff copy is one extra message that reuses the existing admin notification body. An unset or invalid variable never fails the customer's request.
- 2026-12-16: The owner merged PR #33 at 2:40 PM while the Codex security review was still running.
- 2026-12-16: Document corrections, the next visibility batch and the Next.js upgrade each get their own pull request.

## Facts (provenance)
`SSOT.md` at the repository root and LEDGER section 1.

## Evidence pointers
`EVIDENCE.md`; `baseline-2026-12-16.json`; PR #33.

## Remaining work
- R4: set the two ownership variables once the codes exist; send the IndexNow submission.
- R11: set `SECOND_OPINION_NOTIFY_EMAIL` in Vercel and confirm one real delivery.
- R5 Bing Places, R6 Reddit, R7 listing corrections.
- Next visibility batch (LEDGER section 7 and a fresh audit), in its own pull request.
- Next.js 16.5.2 upgrade and triage of the critical and high `npm audit` findings, in its own pull request.

## Blockers
- EXTERNAL_AUTHORITY: owner sets the three variables in Vercel (R4, R11).
- EXTERNAL_AUTHORITY: owner sign-ins for Bing Places, Bing Webmaster Tools, listings, Reddit (R5 to R7).
- MISSING_ACCESS: `api.indexnow.org` is not reachable from the cloud environment (R4).

## Next action
Assistant: open the next visibility batch as its own pull request and verify its Preview against the baseline. Owner: add the three Vercel variables; review and merge the open pull requests.

## What could not be verified
- Why AI assistants recommend the site (no referral or citation data reachable).
- Whether Bing indexes the site.
- Google Business Profile, Apple Maps and Indiana Secretary of State records.
- Delivery of the staff copy from Vercel to the real address (variable not set).
- The Codex security review result for PR #33 (never reported).
- Fleet room briefing on `inference` (not reachable from this cloud container).

Completion decision: NOT COMPLETE. R1, R2, R3, R8, R9, R10 pass. R4 passes for the release itself with the ownership tags and IndexNow submission open. R11 passes in test and is open for live delivery. R5 to R7 are open.
