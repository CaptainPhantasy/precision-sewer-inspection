# Evidence

Host `vm` (cloud container, probed with `hostname`), date 2026-12-16, all rows. Rows after the first R9 row were added on the release branch of `LegacyAI-FloydsLabs/PSILIVE`.

R1 | `node scripts/seo-snapshot.mjs capture https://precisionsewerinspections.com baseline-2026-12-16.json` | "Saved 33 pages and 3 files"; all 33 status 200 | PASS
R1 | Vercel deployment list for `precision_sewer_inspection_website` | production = `dpl_AAwMFmmXARcTxLtmC6s2o7meha6z`, repo `precision-sewer-inspection`, sha `06a2a7c` | PASS
R2 | `seo-snapshot.mjs bots https://precisionsewerinspections.com` | 15 of 15 "ok": GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, bingbot | PASS
R2 | Second live capture compared with the first | "Regressions (0)", "Additions (0)" | PASS
R3 | `npm run build` on untouched `06a2a7c` | exit 0 | PASS
R3 | `npm run build` on changed tree | exit 0 on second run; first run stopped on Next.js security notice | PASS
R3 | `npx eslint` on 12 changed files | exit 0 | PASS
R3 | `seo-snapshot.mjs compare local-base.json local-cand.json` | "Pages compared: 33", "Additions (16)", "Regressions (0)" | PASS (local)
R3 | Changed build vs live | 19 pages identical; 13 city pages and /areas differ for lack of a database in the container | OPEN until Preview
R3 | `node scripts/check-secrets.mjs --staged origin/main` | "PASS: 15 changed file snapshot(s) scanned", tree `b069b7e692e2536a7d38bd6e49c415b8385d2065` | PASS
R4 | Local server with both env vars set | `google-site-verification` and `msvalidate.01` tags render; unset, 0 tags | PASS (local)
R4 | Production release | pushed to branch `legacyai/sleepy-keller-bciqt3`; not merged; Preview results are in the pull request | OPEN
R5 | Bing Places | no listing found; needs owner sign-in | OPEN
R6 | Reddit | no PSI mention found; needs owner account | OPEN
R7 | Listing research | 5 listings found, 4 with conflicts (LEDGER section 5) | OPEN
R8 | This file and LEDGER.md | present | PASS
R9 | LEDGER section 6 | 8 items | PASS
R3 | `git am production-06a2a7c-search-visibility.patch` on `06a2a7c` in this repository; `git rev-parse HEAD^{tree}` | `b069b7e692e2536a7d38bd6e49c415b8385d2065`, the tree the patch was prepared from | PASS
R3 | `npx eslint` on the 5 code files changed after the patch; `npm run typecheck` | both exit 0 | PASS
R3 | `next build --webpack` with the isolated test configuration | compiled, TypeScript finished, 38 of 38 pages generated, exit 0. Needed `NODE_OPTIONS=--max-old-space-size=8192` (type check ran out of memory at the default heap) and a second run (first run stopped on the Next.js security notice) | PASS
R3 | Preview vs baseline | recorded in the pull request, because recording it here would change the commit being verified | see pull request
R10 | `grep` for the old repository name in tracked files | only `docs/psi-idc-vercel-preview-2026-10-19.md`, a dated record; `scripts/verify-preview.mjs` holds `LegacyAI-FloydsLabs/PSILIVE`; `AGENTS.md` held no repository name, so one statement naming this repository was added | PASS
R10 | `gh api repos/LegacyAI-FloydsLabs/PSILIVE` | `full_name` `LegacyAI-FloydsLabs/PSILIVE`, default branch `main`, not archived | PASS
R10 | `node --test scripts/verify-preview.test.mjs` | 7 pass, 0 fail | PASS
R11 | Isolated database and Mailpit (`npm run test:setup`, `npm run test:dev`), variable set to a fictional `example.test` address, POST `/api/contact` with `source` `video-review` | HTTP 200; 4 captured messages: 2 admin, 1 customer confirmation, 1 "Second-Opinion Video Review Request from Test Visitor" | PASS
R11 | Same, `source` `website` | HTTP 200; 3 captured messages, no second-opinion message | PASS
R11 | Same, `source` `video-review`, variable unset | HTTP 200; 3 captured messages; server log has 1 line "SECOND_OPINION_NOTIFY_EMAIL is unset or invalid" | PASS
R11 | Review of the diff for email addresses | none added to source; `.env.example` holds the variable name with an empty value | PASS
R11 | Delivery from Vercel to the real staff address | not tested: the variable is not set in Vercel yet and sending live notifications is outside this verification | OPEN until owner sets it
