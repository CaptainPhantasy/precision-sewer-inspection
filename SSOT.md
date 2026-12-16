# SSOT: Precision Sewer Inspections website

Single source of truth for this repository. Every fact carries how and when it was checked.

## At the start of every session

1. Read this file, then `AGENTS.md`.
2. Verify each fact below against the code and the live systems (code review, `git log`, `gh api`, Vercel). Do not trust a row because it is written here.
3. Correct what has changed in place and delete what is no longer true. Do not keep stale rows.
4. Add one changelog line per edit with date and time in US Eastern, Indianapolis (America/Indiana/Indianapolis, daylight saving observed).

## This repository is production

| Fact | How it was checked | When |
| --- | --- | --- |
| `LegacyAI-FloydsLabs/PSILIVE` is the production repository for precisionsewerinspections.com. It was transferred from `CaptainPhantasy/precision-sewer-inspection` | Owner statement; `gh api repos/LegacyAI-FloydsLabs/PSILIVE` returned that full name, default branch `main`, not archived | 2026-12-16 |
| `main` was `9be8dd2` (PR #33, search-visibility batch) when this row was last checked | `gh api repos/LegacyAI-FloydsLabs/PSILIVE/git/ref/heads/main` | 2026-12-16 |
| Vercel project `precision_sewer_inspection_website` (`prj_HvUzcLi3bDmonZy06CxMPpXBqycB`), team `legacy-floydslabs`, Node 24.x, serves the site | Vercel project lookup | 2026-12-16 |
| Live production deployment: `dpl_JCoTh3U7zXYKrFu4Jgkx7Zj7tCck`, built from `9be8dd2`. Rollback target before it: `dpl_AAwMFmmXARcTxLtmC6s2o7meha6z` (`06a2a7c`) | Vercel deployment lookup (READY, production, Git source `LegacyAI-FloydsLabs/PSILIVE` `main`); live HTML carries that deployment id | 2026-12-16 |
| Domains: `precisionsewerinspections.com` (canonical), `www.` and the singular `precisionsewerinspection.com` redirect to it; `nextjsspace-peach.vercel.app` also serves the site | Vercel project lookup; redirects from `docs/seo/LEDGER.md` | 2026-12-16 |
| `CaptainPhantasy/PSILIVE` is a different, archived repository (older Next.js 14 content). It is not deployed. Its branch `legacyai/eager-cerf-pwiews` holds the original `docs/seo-2026-12/` release kit | Owner statement; read-only clone at `797abf3` | 2026-12-16 |

## Rules that follow from that

- `main` deploys to production. Work on a branch, open a pull request to `main`, verify the Vercel Preview, and wait for owner approval before merging. See `AGENTS.md`.
- `scripts/verify-preview.mjs <PR-number>` checks this repository. Always pass the pull request number.
- Before any release that touches public pages, run `node scripts/seo-snapshot.mjs compare docs/seo/baseline-2026-12-16.json <capture>`; it must print PASS.

## Stack (from `package.json` and `.nvmrc`, 2026-12-16)

Next.js 16.4.3 (App Router, webpack build), React 19, Prisma 7 with PostgreSQL, Tailwind 4, nodemailer over SMTP, Stripe, Node 24.22.1. Local test environment: `docs/TEST_ENVIRONMENT.md`.

## Configuration added on 2026-12-16 (names only; values live in Vercel)

| Variable | Effect when set | When unset |
| --- | --- | --- |
| `SECOND_OPINION_NOTIFY_EMAIL` | Each second-opinion request (`source` `video-review` in `app/api/contact/route.ts`) sends one extra staff message to this single address | Request succeeds; regular admin and customer messages still go out; server log records that the copy was skipped |
| `GOOGLE_SITE_VERIFICATION` | Renders the Search Console ownership tag | No tag |
| `BING_SITE_VERIFICATION` | Renders the Bing Webmaster Tools ownership tag | No tag |

None of these three variables was set in Vercel when checked on 2026-12-16 (key names listed through the Vercel project, values not read), so the staff copy and both ownership tags are inactive until the owner adds them.

No email address for the staff copy is stored in source. Regular admin recipients are the `ADMIN_EMAILS` list in `lib/notifications.ts` (pre-existing).

## Search-visibility release

Released to production on 2026-12-16 through PR #33. Requirements, ledger, evidence and handoff: `docs/seo/`. Baseline: `docs/seo/baseline-2026-12-16.json` (33 pages, robots.txt, llms.txt, sitemap).

## Known issues (not addressed here)

- Next.js 16.4.3 prints a known-security-vulnerability notice and recommends an upgrade (seen in `next build` and `next dev` on 2026-12-16). It needs its own reviewed dependency release.
- In this cloud container (Node 22) `next build` ran out of memory in its type-check step at the default heap size; it passed with `NODE_OPTIONS=--max-old-space-size=8192`. Vercel builds on Node 24.
- `npm audit` on 2026-12-16 reported 22 findings (1 critical, 4 high, 16 moderate, 1 low). The seven Next.js ones are moderate and fixed in 16.5.2; the critical and high ones are in other packages and have not been triaged.
- The Codex security review on PR #33 never reported a result before the merge.
- `scripts/verify-preview.mjs` still defaults to pull request 13 when no number is given.
- `docs/psi-idc-vercel-preview-2026-10-19.md` is a dated record and keeps the repository names of its day.

## Changelog (US Eastern, Indianapolis)

- 2026-12-16 3:05 PM EST: Recorded the release of PR #33: `main` at `9be8dd2`, production deployment `dpl_JCoTh3U7zXYKrFu4Jgkx7Zj7tCck`, new rollback target, the three variables unset in Vercel, audit findings and the unreported Codex security review.
- 2026-12-16 1:40 PM EST: File created. Repository recorded as production; old repository name replaced in `scripts/verify-preview.mjs` and stated in `AGENTS.md`; `SECOND_OPINION_NOTIFY_EMAIL` added; search-visibility documents copied to `docs/seo/`.
