# W647: the leftover diagram rows: one wrong-player label, one ambiguous arrow, two region labels that spilled into the next region, and three drill touches

**Date:** 4 December 2026. **Written after the last edit to every file in this commit**, once every agent had finished. The final build (site/dist, 09:50) is newer than every source file.

## Owner direction
- **"keep going"** (4 Dec 2026): work the remaining §5 diagram rows.
- **Each row was briefed as a hypothesis**, under the owner's 23 Nov bar: drop subtle items, and nothing may hurt readability.

## Method
- **Four agents, each on disjoint files:**
  - (a) positions.mjs;
  - (b) faceoffs.mjs;
  - (c) rink_map_and_glossary.mjs;
  - (d) site/src/drills/03_mohawks_starts_two_foot.mjs.
- **No agent ran a builder.** Each rendered into its own scratch directory.
- **Shared brief:** `w647_brief.md` in this session's scratchpad.
- **One fresh diagram-reviewer** (never an author) checked every change at 288 ×3 and 400 ×1, in light and in dark, against every host page.

## What changed
| Row | Verdict | Change |
|---|---|---|
| winger-dz-reverse: "arriving behind you" hung in RW's column (the W405 wrong-player risk) | Real | The D's `labelHint` moved 8 ft, so the label sits under its owner, the D. The faceoff circle's arc now runs through it under the halo; this was accepted, and it stays legible in both themes. Neither checker could see the defect; it was found by eye |
| faceoff-dzone-tie-up: the boards-side D's arrow left the triangle at the corner nearest the winger | Real | The route now starts 1.44 ft from the D's anchor and its end moved about 1 ft, so the visible line leaves the middle of the triangle. check-arrivals still attributes it to the D, and it still aims at the puck |
| Hash ticks across alignment labels | One real, the rest noise | faceoff-ozone-alignment: a hint moves "inside winger" off the ticks and directly under its W. The other touches ("slot D", "boards-side winger") have no slot that is better, so they are dropped |
| Rink-map region labels overhanging their regions | Real for the slots | On the page that defines the regions, "the high slot" ran into the low slot, and "the low slot" ran from the high slot onto the crease. They now read "high slot" and "low slot", KT4's own wording, which matches end-zone map 2. "low slot" also moved off the crease paint. check_zones strips "the", so its grouping is unchanged. "trapezoid" still crosses the goal line: no offset or wrap fits a one-word label 17.8 ft long into an 11 ft region, and the red lines and shading show the extent. Accepted |
| "goalmouth" on low-slot ice with no leader | Judged fine | A zone-label leader was prototyped in a scratch copy of rink.mjs. It proved byte-identical on every other SVG and was **not applied**: the word already sits beside the only shaded box on that map, and the gain did not justify a placer change |
| Lower "top of circle" below its dot; lower "half wall" not a mirror | Noise | Both labels have leaders to dots on the defined edge. Dropped |
| Drill near-touches | Two real, one noise | lemons-forwards and lemons-backwards: "touch" sat on the skate arcs and now sits beside badge 3, the step it names. The brief wrongly placed this in crossing-under-lemons. explosive-v-start: badge 1 moved 0.35 ft off the V's heels. turns-circle-pivots is 3.4 px or more from the arc and is dropped |

- **Nothing else changed.** No caption, describe or title changed, and `diagrams.json` is unchanged. No content/ file changed.
- **The reviewer confirmed only the five intended rink SVGs differ.**
- **site/scripts/check-arrivals.mjs:** a comment quoting the tie-up route's 0.00 ft / 5.66 ft figures is dated, because the route moved.

## Review (a fresh agent, never an author)
| Reviewer | Scope | Result |
|---|---|---|
| diagram-reviewer | All 5 rink diagrams and 3 drills, at 288 ×3 and 400 ×1, plus dark mode in-page; every host (winger, passing_and_receiving, faceoffs, how_to_watch_hockey, rink_map §§ and KT4, practising_on_your_own); a collateral byte check | 0 critical, 0 major. Four minors, all too subtle to act on: "low slot" grazes the crease at its halo (0.2 px); the slot labels overhang their dashed edges by ~1 px; the arc runs through the dz-reverse label; "touch" now sits above the drill's "touch every time" line |

## Gates (on the final build, after the last edit)
- **Build:** `npm run build` (absolute binary) exits 0, and check-links is clean.
- **Checkers:** check_links 0, check_facts 0, check_absolutes 0, check_geometry 0, check_secrets 0, check_counts 0, check_zones 0.
- **Labels:** 0 refused hints. check-arrivals: 0 hard, 7 advisory.
- **check_diagram_labels:** (a) 1, (b) 18, unchanged.
- **check_label_paint:** 486 lines (485 before: dz-reverse +2, low slot −1); `--severe` 2, unchanged.

## Plan rows
- **Closed:** winger-dz-reverse and forecheck-pinch (the second was re-placed in W646, where D1 is now nearer by 2.16 ft); the tie-up arrow; the hash ticks; the region overhangs; the goalmouth; the lower "top of circle"; the lower "half wall"; the drill near-touches.
- **Left:** the cosmetic cross-ice F3 curve. It is carried only if that module is edited anyway.

## Dimension coverage
| # | Dimension | Checked? | By whom | Notes |
|---|---|---|---|---|
| D1–D13 | Rules, citations, layers, safety, read-aloud, folklore | Out of scope | — | No content/ change. No caption, describe or title change. Labels are aria-hidden |
| D14 | Terminology, cross-links | Yes | diagram-reviewer | "high slot" and "low slot" are checked against rink_map.md KT4 and §§; every host is read against each change |
| D15 | Rendered site | Yes | diagram-reviewer | 288/400, light and dark, in-page |

## What this method could not have found
- **Readers.** Whether a first-time reader takes "arriving behind you" as the D's, and the tie-up tail as the D's. Both fixes are proximity cues of 2–8 px.
- **Devices.** Real phones and Android Roboto. The drill margins are 3–6 px, measured on macOS fonts only.
- **A tool for the main defect.** No checker scores a label that hangs in another player's column. The dz-reverse defect was invisible to both label checkers.
