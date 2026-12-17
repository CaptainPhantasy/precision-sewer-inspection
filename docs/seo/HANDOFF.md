# Handoff, 2026-12-17 8:45 AM (America/Indiana/Indianapolis)

## Owner instructions
Original (2026-12-16): pull live production; improve Google ranking, SEO, GEO, backlinks and AI visibility with no regression; get a Bing Maps entry and Reddit visibility; say what works and must stay, what can be done autonomously with receipts and a ledger, and what insurances help.

Release (2026-12-16): this repository, `LegacyAI-FloydsLabs/PSILIVE`, is production. Apply the prepared patch, name this repository in the tools, add `SSOT.md` and the release documents, send second-opinion requests to a separate staff address from `SECOND_OPINION_NOTIFY_EMAIL` with no address in code, open one pull request, verify, do not merge.

Latest (2026-12-16, after the merge): correct the documents in their own pull request, separate from the Next.js upgrade; do whatever else can be done to improve the site's visibility.

Team photos (2026-12-17): use the owner-supplied images for the hero and an About team section; remove Dave (PSI has more than one plumbing partner and shows no favoritism); make Ryan's title match on the About page.

## Permissions
Push branches and open pull requests to `main`. No permission to merge, to change `main` directly, or to change Vercel settings. The owner merges.

## Decisions (dated)
- 2026-12-16: Only additive changes; business schema, robots.txt, llms.txt, titles and copy untouched.
- 2026-12-16: No new articles and no `sameAs` additions without owner-confirmed facts.
- 2026-12-16: The staff copy is one extra message that reuses the existing admin notification body. An unset or invalid variable never fails the customer's request.
- 2026-12-16: The owner merged PR #33 at 2:40 PM while the Codex security review was still running.
- 2026-12-16: Document corrections, the next visibility batch and the Next.js upgrade each get their own pull request.
- 2026-12-16: The owner merged PR #34 (documents) and PR #35 (visibility batch 2) at 6:15 PM.
- 2026-12-17: The owner merged PR #36 (hero photo and team section) at 8:37 AM. Ryan's card title set to "Lead Inspector" to match the existing section (assistant's reading of "make it match").
- 2026-12-17: No partner is singled out: no reciprocal links to individual partner sites.

## Facts (provenance)
`SSOT.md` at the repository root and LEDGER section 1.

## Evidence pointers
`EVIDENCE.md`; `baseline-2026-12-17.json`; PRs #33, #35, #36.

## Remaining work
- R4: set the two ownership variables once the codes exist. (IndexNow submission sent 2026-12-17.)
- R11: set `SECOND_OPINION_NOTIFY_EMAIL` in Vercel to the two staff Gmail addresses (comma-separated) and confirm one real delivery to each.
- R5 Bing Places, R6 Reddit, R7 listing corrections.
- Next.js 16.5.2 upgrade and triage of the critical and high `npm audit` findings, in its own pull request.

## Blockers
- EXTERNAL_AUTHORITY: owner sets the three variables in Vercel (R4, R11).
- EXTERNAL_AUTHORITY: owner sign-ins for Bing Places, Bing Webmaster Tools, listings, Reddit (R5 to R7).

## Next action
Assistant: Next.js 16.5.2 upgrade and audit triage in its own pull request (in progress 2026-12-17). Owner: supply the two staff Gmail addresses for `SECOND_OPINION_NOTIFY_EMAIL` and the two ownership codes.

## What could not be verified
- Why AI assistants recommend the site (no referral or citation data reachable).
- Whether Bing indexes the site.
- Google Business Profile, Apple Maps and Indiana Secretary of State records.
- Delivery of the staff copy from Vercel to the real address (variable not set).
- The Codex security review result for PR #33 (never reported), and for the final commits of PRs #35 and #36.
- Each pictured person's permission (owner's responsibility; the owner merged PR #36).
- Fleet room briefing on `inference` (not reachable from this cloud container).

Completion decision: NOT COMPLETE. R1, R2, R3, R8, R9, R10 pass (R1 and R3 re-run after PRs #35 and #36). R4 passes for the release itself with the ownership tags open; the IndexNow submission was sent 2026-12-17. R11 passes in test and is open for live delivery. R5 to R7 are open.
