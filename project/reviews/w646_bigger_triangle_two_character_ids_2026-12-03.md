# W646 (second half): a bigger triangle for two-character player ids, and the labels it moved

**Date:** 3 December 2026. **Written after the last edit to every file in this commit**, once every agent had finished. The final build (site/dist 22:42) is newer than every source file (newest spec 22:24).

## Owner direction
- **Ruling, 3 Dec 2026, asked in this session:** a **bigger triangle for two-character ids**. Before this, D1, D2, A1, A3 and A4 rendered at ~6.0 px on a 320 px phone, beside a one-character D at ~8.7 px.
- **The other options were** a different notation, or leaving it.
- **"please keep going"** was the instruction to work the plan loop.

## Method
- **A scratch-only study came first, and shipped nothing directly.** It measured the size, tested three ways to apply it and prototyped the two placer changes. It found:
  - **Size:** the plan's "~R 5.3" was refuted. R 4.5 holds every two-character id at fs 3.1 (the one-character size) with ≥0.12 ft inside the stroke. That was measured from rendered outlines in SF Pro Display and SF Pro Text, Helvetica Neue, Arial and Roboto, with `textLength` pinned to min(1.1 em, ADV). A 4.5 triangle has the circle's area.
  - **Scope:** **two-character ids only.** Growing every triangle changed 146 SVGs, moved 100 labels and put faceoff-circle D's through the boards. Growing whole diagrams crowded pp-spread-5on3's net front.
  - **Full-sheet wrap:** opt-in `labelWrap: true` now takes effect on any sheet. It is byte-identical on every existing spec.
  - **Goalie reserve box (pp-backdoor "net front"):** **not shipped.** The only slot it frees sits nearer the goalie's G than N, by ~1.9 ft. That trades one wrong-player read for a worse one. The W645 premise ("fails only on the goalie's reserve box") was half true.
- **The coordinator applied the study's diff to rink.mjs between waves.** It also corrected the size comments in check_diagram_labels.py, check_geometry.py and check-arrivals.mjs.
- **Six agents then worked on disjoint modules.** None ran build-diagrams; each rendered into its own scratch directory.
  - (a) breakouts
  - (b) forechecking_systems
  - (c) neutral_zone_systems
  - (d) defending_the_rush and goaltender
  - (e) special_teams and defender
  - (f) on_ice_communication, puck_support_and_spacing, risk_management and winger
- **Reviewers were fresh agents, never the authors:** a code reviewer, two diagram-reviewers and a site-reviewer. Their findings went back to the authors.

## What changed

### site/scripts/lib/rink.mjs
- **`TRI2_R 4.5, TRI2_FS 3.1, TRI2_DY 1.68, TRI2_MAXW 1.1`, and `triR(id)`.** Every triangle consumer now uses the per-id radius:
  - the glyph and its halo;
  - `glyphCovers` (dash phase);
  - `bodyReach` (leader push-out);
  - the reserve and avoid boxes, through `glyphBox`.
- **What stays the same:** circles, G and one-character triangles keep exactly 7 × 8 and 3.6.
- **The "D1 at ~6.8 px … owner's call" comment** is replaced by the ruling.
- **`labelWrap: true`** asks for two lines on a sheet that does not wrap by default. The wrapped-label gap no longer depends on `wrap`. That cannot fire without a wrapped label.
- **Byte-identity:** with the size change switched off, all 205 SVGs equal HEAD. The study proved it and the code reviewer re-proved it on a `git archive HEAD` tree.

### Specs (each change carries a W646 comment)
40 SVGs differ from HEAD: the 39 that hold a two-character triangle, plus pk-nz-1-3.

| Module | Diagrams fixed | What |
|---|---|---|
| breakouts | reverse, against-1-3-1, wheel, up, d-to-d, five-roles | **reverse:** D1 dy −0.3 → −1.3, since its 4.5 apex was 0.9 ft through the boards. Its puck moved off the "2" tag, and both hints were retuned. **1-3-1 and wheel:** "carries it" was refused onto the faceoff dot; hint retuned. **wheel:** "low support" read as D2's (NEARER +0.16); hint added. **up and d-to-d:** puck 0.5 ft, out from under the bigger base. **five-roles:** puck 3.0 ft, off the word "retrieves" (pre-existing; the module was open anyway) |
| forechecking_systems | 122, pinch, and all seven carrier diagrams | **122:** "the D-to-D reset" hint retuned back onto two lines. **pinch:** "the rim" had become NEARER F1 by 6.2 ft; retuned, and D1 is now nearer by 2.16. **New `CARRIER_D1` (+1.5 ft):** the bigger halo had erased the net's top rail in 212, 212-stacked, 122, 131, 2-3-lock, press and roles-rotate. forecheck-angling's one-character D keeps `CARRIER`. **212:** "carrier" hint. **roles-rotate:** the D1→D2 pass now ends short of D2, so its arrowhead shows |
| neutral_zone_systems | 1-2-2-containment, 1-2-2-trap | Three refused hints had dropped "steps up if beaten", "stays home" and "holds the line" between D1 and D2 on the blue line. Retuned to the HEAD slots, about 1 ft further out |
| defending_the_rush, goaltender | rush-trailer, goalie-rim-stop-or-clear | **rush-trailer:** D2 moved 1.5 ft straight away from A2. The bodies had overlapped by 0.85 ft; they now clear by 0.56. **goalie-rim:** "your defenceman" hint retuned to its HEAD slot |
| special_teams, defender | pp-spread-5on3, pk-nz-1-3 | **pp-spread-5on3:** "high and wide" hint retuned; puck 0.5 ft off A3's bigger triangle. **pk-nz-1-3:** `labelWrap: true, labelHint: [3, 10]` puts "token / pressure" on two lines over F1. Its W644 (b) row, NEARER D by 4.14, is gone. **defender:** comments only |
| puck_support_and_spacing, risk_management, winger, on_ice_communication | defensive-zone-support, cross-ice-in-your-own-end, winger-wall-depth-by-system | **defensive-zone-support:** retriever D1 +1.5 ft (net rail) and D2 1 ft (pass arrowhead). **cross-ice:** puck about 1.1 ft, off D1's base corner. **winger-wall-depth:** D1 0.5 ft, off the crease corner. **on_ice_communication:** comments only |

- **Every glyph or puck nudge is ≤1.5 ft, except five-roles' puck (3.0 ft) and breakout-reverse's puck (5.6 ft).** Each was checked against its caption and describe and against all 33 host sites. No host says anything more literal than its caption. Positions are "behind the net", "at his stick", "at the net front".
- **No caption, describe or title changed;** `diagrams.json` is unchanged. **No label was removed.**

## Reviews (each a fresh agent, never the author)
| Reviewer | Scope | Result |
|---|---|---|
| code reviewer | the rink.mjs diff and tool comments; byte-identity; every remaining 3.6 assumption | Byte-identity holds. Majors: 11 refused hints (the wave's job, all re-hinted to 0); the breakout-reverse boards crossing (fixed). Minors: stale comments (fixed); playSvg's wrap comment (fixed). Noted, not acted on: the reserve box is symmetric, so it over-reserves about 2.25 ft on the triangle's base side. An asymmetric box would have halved the refusals, but it is a placer change that would move other labels |
| diagram-reviewer (1) | 33 of 40 pairs; nudges against captions; the open calls | 0 critical, 0 major. M1, the carrier's halo erasing the net rail, was acted on. M2, the roles-rotate arrowhead, was acted on. Verdicts: **breakout-up "has time" keep** (it reads as D1's; checker +1.07 is to W1's circle above the text line); **D vs D1 size reads as size, not a different symbol**, because no diagram mixes the two sizes within one fill |
| site-reviewer | 17 host pages × 320/1440 × light/dark (68 loads); all 205 SVGs scanned | 0 critical. **All 65 two-character tokens: 0 text pixels on stroke pixels** (pixel test at 100 px/ft); smallest corner gap 0.13–0.17 ft. Console clean; no sideways scroll. Its two majors were pre-existing at HEAD (five-roles puck on "retrieves"; breakout-reverse puck on tag 2); both fixed since the module was open. Minor: rush-trailer D2/A2 near-touch, widened. Not acted on: some full sheets open with their defenders off-screen at 320 (diagram-focus behaviour, not this wave) |
| diagram-reviewer (2) | the follow-up fixes; the 7 pairs and the 400 px views the first missed; host prose for every nudge; halo over paint | 0 critical, 0 major. Every fix verified. Minors judged too subtle: goal-line breaks beside the base corner (zoom only); a crescented faceoff dot in goalie-rebound; three glyphs newly close to paint, all reading correctly; reverse's puck now on F1's side of D1 |

## Gates (on the final build, after the last edit)
- **Build:** `npm run build` (absolute binary) exits 0; check-links clean.
- **Python checkers:** check_links 0, check_facts 0, check_absolutes 0, check_geometry 0, check_secrets 0, check_counts 0, check_zones 0.
- **Refused hints:** 0. The one `placeLabels` warning ("below the line") also fires at HEAD. The "carrier" warning that fired at HEAD is gone.
- **check-arrivals:** 0 hard, 8 advisory, unchanged.
- **check_diagram_labels:**
  - (a) 1 and (b) 18, the same counts as HEAD.
  - **Gone:** breakout-reverse "has the puck" and pk-nz-1-3 "token pressure".
  - **New:** breakout-up "has time", kept by the reviewer; rush-trailer D1 "occupied", an end-only artefact, +0.23, where the label's middle is 6.66 ft nearer D1.
- **check_label_paint:** 485 lines, `--severe` 2, unchanged.

## Plan rows
- **Closed:** the D1/D2 6.0 px row (owner ruling, shipped); the check_diagram_labels worklist row ("token pressure" fixed; pp-backdoor "net front" kept, because the reserve-box relaxation only buys a worse slot).
- **Unchanged:** forecheck-pinch "the rim" still shares a baseline with F1 (W641 row): the only slots above F1's line do not fit. cross-ice F3's curve hugging the circle stays cosmetic.

## Dimension coverage
| # | Dimension | Checked? | By whom | Notes |
|---|---|---|---|---|
| D1–D13 | Rules, citations, layers, safety, read-aloud, folklore | Out of scope | — | No content/ change; no caption, describe or title change. Tokens and labels are aria-hidden |
| D14 | Terminology, cross-links | Yes | diagram-reviewer (2) | 33 host sites read against every nudge |
| D15 | Rendered site | Yes | site-reviewer, diagram-reviewers ×2 | 320/1440, light/dark; all 65 two-character tokens pixel-tested |

## What this method could not have found
- **Fonts and devices.** Real phones, WebKit, and Roboto as a system font were not rendered; the A1/A3/A4 margin is ~0.09 ft on Helvetica Neue metrics.
- **Readers.** Whether a reader takes a bigger D1 beside a smaller opposing D as "more important". Whether a coach reads the raised forecheck carrier, at the net's corner, as "behind the net".
- **Halo over paint** has no tool. The net-rail defect was found by eye, and paint other than goal lines, nets and trapezoids was checked only on the pictures viewed.
- **The asymmetric reserve box** was measured in scratch only. If it ships, labels will move again.
