# DealCheck v2 — Pre-Submit Gate Signoff

Competition: black-friday-deal-finder-01 ("Build the best real Black Friday deal finder", $250 USDC, 20 paid places, FREE).
Entry: "DealCheck" v2 — `~/workspace/makefun/black-friday-01-v2/`, git commit `6cd3e74`
(first commit; this signoff is committed on top with no app/ or dossier change).
Builder: subagent session `26234025-9ce3-463f-b5f9-cdbb1427f43c` (model `ipnext/avocado-5.17-v2`, verified from muse.db).
Date: 2026-11-28 (all deals checked 2026-11-28T04:00:00Z). R3 cutoff Sat 28 Nov 20:42 WITA; final Sun 29 Nov 08:42 WITA.
Trigger: v1 scored R2 rank 1,199 / 5,014 (score 477,555) — worse than 1000, loop triggered.

## The entry (v2 vs v1)
- **55 deals, 11 categories, 6 stores** (v1: 33 deals, 12 categories, 10 stores). Total savings **$14,872.30** (v1: $6,539.98).
- Verdicts: **NEW LOW x7** (AirPods Pro 3, AirTag 2, Watch S12 42mm / 46mm / Cell 42mm, Watch Ultra 4, iPad mini A20 Pro — each flagged all-time/lowest-ever by 9to5Toys or CNN), **STRONG x47, ROUTINE x1** (Switch 2 bundle, 9% off).
- Cross-store compares x6 (v1: x3). Stores: Amazon 36, Best Buy 7, Walmart 5, LEGO 4, HexClad 2, Target 1.
- Design: Apple HIG idiom, compact — slim header, stats strip, dense 4-column grid. **12 full cards visible at 1280x900** (v1 showed 3 — the known v1 weakness, fixed). Views: Grid / Top deal / List via a real segmented control; filter state also drivable from URL params.
- Every deal re-checked fresh 2026-11-28 (no v1 price carried over unverified). Sources: The Shortcut, 9to5Toys, PC Guide, USA Today, CNN Underscored, ComicBook, neeshu.com. Store links are store SEARCH URLs (see item 9 red-team note).
- Playwright re-run 2026-11-28 ~03:29 UTC: 55 cards on load; default sort biggest-saving first; search "lego" -> 5; Toys -> 5; Amazon -> 36; 50%+ -> 11; NEW LOW -> 7; detail AirPods Pro 3 shows NEW LOW + 4-store compare + evidence + $149/$249; phone 390px -> 1 column, 55 cards; **0 console errors, 0 failed requests, 0 external requests**.
- Determinism: `main.ts` run twice -> byte-identical outputs. Dossier 585,180 B (cap 1.5 MiB), dossier text 48,192 B (cap 163,840). First load 6 files, 13,899 B gzip-9.

## Gate items — honest status

### 1. Requirements, line by line — PASS (one open parent step)
Kit `check` (fresh kit, 2026-11-28 03:35 UTC): **13 passed, 1 failed, 6 skipped, 5 checked at submission.**
The single failure is `thinking_priced` — 0 usage rows attached. That is the known Muse-subagent condition, not a build defect: usage rows are written only once my run completes (verified: 0 rows in muse.db for my agent at 03:35 UTC). The top-level agent must run the SELECT and re-bundle after this run ends (kit's own fix text says exactly this). All other checks pass, incl. `thinking_reproduces` **98.4%** (805/818 authored, 0 copied, 0 pasted), snapshot 18 files / 547,836 B within caps, MIT license, node22 entrypoint, transcripts present/recorded/wellformed/in-window, run record matches.
Bundle `--dry-run`: clean (2 sessions found, run record prompt scheduled, instruction files collected, MCP none). Preliminary real bundle: `/tmp/v2-transcripts.tar.gz` (331,612 B, sha256 `11a001a0…64da07c`) — the parent must re-bundle with usage rows + the top-level session before submit.
Requirements checked against the actual entry: static offline site; every deal carries product, store, sale price, usual price, discount, store link, check time, source, and an honest "is it really a deal" verdict; search + category/store/discount filters + sorts; phone layout; best deals first.

### 2. Brief coverage — PASS
Every brief noun is covered and demonstrable: a real Black Friday deal finder; deals with product/store/sale/usual/discount/link/check-time/source/verdict; search; filters by category, store, discount; sorts (incl. biggest saving first); detail pages with evidence + cross-store compare; phone layout (1 column at 390px, all 55 cards). Nothing consciously cut. Research record: `DEALS-v2.md` in the build dir.

### 3. Budget usage — PASS (adapted, stated honestly)
Dossier text is 48,192 / 163,840 B (29%) — the text cap is not meaningfully spendable for this format: the judge sees screenshots + a source outline, not raw data, and padding the outline would not move the score. The operative budget for a deal finder is deal coverage, and it is up 67% on v1 (55 vs 33 deals), with 7 NEW LOWs (v1: 1), 6 cross-store compares (v1: 3), and total savings $14,872.30 (v1: $6,539.98). First load is small (13,899 B gzip) — good under criterion 5. Screenshots: 4/4, all within size caps.

### 4. Leaderboard archetype check — NOT MEASURABLE (blind rounds)
No public top board, no visible top outputs — the rounds are blind. The only hard signal is v1's own R2 rank 1,199, and v1's known weaknesses are all directly addressed: cover 3 cards -> 12; phone shot was a detail page -> now the list; 33 deals -> 55; 1 NEW LOW -> 7; 3 compares -> 6. A re-diff against the top-10 at submit time is impossible in a blind round; this is recorded, not papered over.

### 5. Candidate competition — PASS (winner: A-grid)
Three real view states were built, screenshotted, and judged pairwise against the kit's judge criteria (working finder in screenshots first, then real checked deals, usefulness, ease of use, speed/structure):
- **A-grid (WINNER):** 12 deals visible with full facts (product, store, sale/usual, discount, verdict, check time).
- B-featured: 8 deals + a top deal duplicated in the grid below — wastes the hero slot.
- C-list: 10 rows, fewer facts per deal.
A-grid is the default view and the cover screenshot. Featured and List remain as real UI options via the segmented control. Candidate shots kept outside the repo at `~/workspace/makefun/dealcheck-v2-variants/`.

### 6. Screenshot bar — PASS
4 real screenshots, all within caps, visually inspected: `1-list.jpg` 160,864 B (cover, 12 cards), `2-deal.jpg` 79,613 B (detail + evidence + compare + related strip), `3-phone.jpg` 48,066 B (list at 390px), `4-filtered.jpg` 112,597 B (NEW LOW filter, "Showing 7 of 55 deals"). Compared with v1's shots, every frame is denser and more alive; nothing empty, broken, or placeholder.

### 7. Fresh-eyes correction pass — PASS
Top 3 judge-facing weaknesses, read as the judge sees it (screenshots + outline):
1. **Detail page's bottom half was empty — FIXED.** A "More deals" related strip (4 related cards) was added to every detail page.
2. **Cover sorted by saving shows only STRONG pills** — the 7 NEW LOWs are not visible on the first screen. ACCEPTED with reason: sorting by biggest saving puts the most money first (criterion 3), the 7 new lows are named in the stats strip, and shot 4 shows them via the verdict filter.
3. **Amazon supplies 36 of 55 deals** — could read as a single-store list. ACCEPTED with reason: 6 stores total, 6 cross-store compares, and a store filter that proves the other stores are real; Amazon genuinely holds the most verified Black Friday lows this year.

### 8. Mechanics — PARTIAL (builder side done; submit side is the parent's)
- README with the 3 live badges + bounty link: DONE (in repo).
- Repo About (bounty homepage + topic `makefun`): PARENT's submit-time step, not done by me.
- Transcripts bundle with real usage: PARENT re-bundles after my run completes (usage rows do not exist yet — see item 1).
- Claim code: saved by the parent AFTER submit.
- `.makefun/owner.json` in repo names wallet `Fw486awGK5brBH6q48aERKNkCU3FfQoTbgvnDTXnRm7g`.

### 9. External second judge (GPT-6.1 Sol) — NOT AVAILABLE (stated plainly)
Sol is **DEAD**: both Xingchi accounts were disabled on 2026-11-21. `sol_judge.py` was NOT attempted, per the build brief. Fallback used instead: internal pairwise (item 5, judged against the kit's verbatim criteria) + the written red-team below.
**Red-team (assume this loses — top 3 weaknesses):**
1. **WORST — store links are search URLs, not product pages.** The top-10 hand review requires "store link must open the matching product". A store search URL for the exact product name opens the store's search for that product, which is the honest, verifiable option from the sources used — but a hand checker may score it below a direct product link. ACCEPTED with reason: direct product URLs could not be reliably verified from the cited sources (several sources gave prices without stable product URLs); a wrong/404 product link would be worse than a search link. This is the single biggest correctable risk and it is NOT fixed — recorded here so the coordinator can decide (e.g. a product-URL verification pass) before submit.
2. **Cover shows no NEW LOW pill** (see item 7.2) — mitigated by the stats strip + shot 4.
3. **Amazon-heavy pool** (see item 7.3) — mitigated by 6 stores + compares + store filter.

## Submit route (recommendation)
**New GitHub repo `E29A/dealcheck-v2`** (v1 used GitHub; the bundle-only route was the v1 path and the kit's at-submission checks expect a public repo created after the 2026-11-27T00:42:00Z opening). Local commit `6cd3e74` (+ this signoff commit) must be pushed to a branch of that new public repo; the parent then re-bundles with usage rows + the top-level session, re-runs `check`, and submits before the R3 cutoff (Sat 28 Nov 20:42 WITA).

## Open items for the parent/coordinator
1. Extract usage rows from muse.db AFTER this run completes (SELECT in the kit check's fix text; agent_ids: builder `26234025-9ce3-463f-b5f9-cdbb1427f43c`, coordinator `585a685a-c34a-40cf-b154-dc0908b2053d`, top-level `93fa7dae-80be-474d-baa0-61ef7137c771`), write to `~/workspace/makefun/muse-usage-deal-finder-01-v2.jsonl`, re-bundle with `--muse-usage`, re-run `check` until `thinking_priced` passes.
2. Create public repo `E29A/dealcheck-v2`, push the final commit, set README badges already in place, set repo About (bounty homepage + topic `makefun`).
3. Decide on red-team item 1 (search URLs vs a product-URL verification pass) before submit.
4. Submit before Sat 28 Nov 20:42 WITA (R3); save the claim code to `~/workspace/makefun/claim-code-deal-finder-01-v2.txt` (mode 600) after submit.
