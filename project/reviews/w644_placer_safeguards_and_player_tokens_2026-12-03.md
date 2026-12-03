# W644: placer safeguards, a label checker, and larger player-id tokens

**Date:** 3 December 2026. **Written after the last edit to every file in this commit**, once every agent had finished. The final build (site/dist 05:49) is newer than every source file.

## Owner direction
The owner said "Yes continue" (2 Dec) and then "keep going" (3 Dec) to the two items named at the end of W643: the two-character player tokens at 6–8 px, and the safeguards in the shared rendering code.

## Method
- **Three agents on disjoint files:**
  - (A) rink.mjs and build-diagrams.mjs: the safeguards;
  - (B) a new checker, scripts/check_diagram_labels.py;
  - (C) a token study, prototyping in scratch only and proposing a diff.
- **(D), dispatched after (A) reported:** it fixed the four refused hints in neutral_zone_systems.mjs, special_teams.mjs and rink_map_and_glossary.mjs.
- **Coordinator:**
  - applied (C)'s diff once (A) had finished;
  - normalised check_zones.py;
  - named the new tool in CLAUDE.md;
  - ran the builds.
- **Rendering:** no agent ran build-diagrams. Every agent rendered into its own scratch directory with build-diagrams' call shape.
- **Reviewers:** fresh agents, never the authors — a diagram-reviewer, a code reviewer and a site-reviewer.

## What changed
### site/scripts/lib/rink.mjs and build-diagrams.mjs: safeguards
- **The relaxation no longer depends on `onRelax` (plan row, W641).**
  - The premise was true: at HEAD, rendering without the callback changed `dump-cross-corner`. The row's own example, forecheck-212, no longer differs, so the example had gone stale.
  - The relaxation is now always computed, and the callback only reports.
- **Refused hints are reported (plan row, W641).**
  - A new `onHintRefused` callback carries a `hintWhy` diagnosis, which re-runs the placer's own checks against the hint slot.
  - build-diagrams prints one warning per refused hint. The final build prints none.
- **Byte-identity:** with or without `onRelax`, every SVG equals the one HEAD ships. All 205 were proved by the author, the coordinator and the code reviewer.

### The four refused hints the safeguard found (D)
| Diagram | Label | Verdict | Change |
|---|---|---|---|
| nz-1-4 | "races onto it" | The plan's premise (words on the dot) was wrong: the shipped words are clear of it | The hint now equals the shipped slot; the comment's false description is rewritten. No picture change |
| pk-nz-1-3 | "puck carrier" | The hint had been dead since "token pressure" took its slot | Hint [-18, -8]: the label moves about 1.7 ft nearer PP. **The only placement change in the wave** |
| rink-map-end-zone | "goal line" | Dead hint (off the ice at the floored width); the sweep placed it | The hint now equals the shipped slot; the comment is corrected. No picture change |
| rink-map-end-zone-slot-and-corners | "faceoff dot", one side | Refused by 0.5 ft | The hint is now sided; a false comment is corrected. No picture change |

### Player-id tokens (C's diff, applied by the coordinator)
| Token | Before (px at 320, half sheet) | After |
|---|---|---|
| Two characters in a circle (RW, F1, W2…) | 8.4, and RW crossed the circle | 9.0, condensed by `textLength` so none crosses it in any font tested |
| One character in a triangle (D, L, P) | 7.3 | 8.7, baseline at the triangle's widest part |
| W/M in a triangle | 7.3, and W crossed the stroke | 7.7, condensed, inside |
| Two characters in a triangle (D1, D2, A3, A4) | 6.0 | 6.0, unchanged: the 3.6 ft triangle cannot hold more |

- **Blast radius:** 160 of 205 SVGs change, and only inside player-id `<text>`.
  - Mechanically confirmed by the coordinator and by both reviewers.
  - No label, leader or route moved.
  - Glyph geometry is unchanged (r 2.9, triangle R 3.6), and check_geometry passes.

### Tools
- **scripts/check_diagram_labels.py (new worklist).** It reads the built SVGs and reports two things:
  - (a) zone labels whose letters hit a glyph, the puck, a route or the boards;
  - (b) labels nearer another glyph than the player their leader starts at, measured to real ink. A D triangle reaches past the 2.9 ft radius: this is the W642 blind spot.
- **Calibration:** it re-catches both W642 defects, rebuilt from commit 54c6997f. These are "goal frame" past the boards and attack-the-seam nearer the stepped-up D, which the old metric missed.
- **The code reviewer:**
  - checked that its constants match rink.mjs and that its glyph counts match the specs;
  - found that `textLength` does not confuse it.
- **scripts/check_zones.py:** a leading "the" is stripped before grouping. Renamed-ice pairs go from 9 to 7: exactly the two noise pairs, the high slot and the low slot.

## Reviews (each a fresh agent, never the author)
| Reviewer | Scope | Result |
|---|---|---|
| general-purpose code reviewer | rink.mjs safeguards and tokens, build-diagrams, check_zones, check_diagram_labels | 0 critical/high/medium; byte-identity proved three ways. Low findings: the wide-letter comment named only W and M (fixed); `+1` ships in dz-box-plus-one and pk-wedge-plus-1, and `+` is not in the ADV width table, so its `textLength` uses the 0.6 em fallback. It is covered by measurement: the site-reviewer's all-SVG census puts its ink 0.48 ft inside the circle stroke in both. 3-character ids are unhandled, but none ship; a stale "13 unread" plan figure (fixed to 20) |
| diagram-reviewer | 15 diagrams before/after at 288 ×3 and 400 ×1, close-ups in three fonts; comments against the pictures | 0 critical, 0 major. Minors: comment distances in pk-nz-1-3 and nz-1-4 understated by ~1 ft (the figures are removed); the D vs D1/D2 size contrast (owner row); "token pressure" (plan row); letters sitting 0.1 ft above the triangle base (cosmetic) |
| site-reviewer | 6 pages at 320 and 1440, light and dark; all 205 built SVGs measured | 0 critical, 0 major. No token ink crosses its stroke (822 tokens); console clean. Minor: the D (8.7 px) vs D1/D2 (6.0 px) contrast in about ten diagrams, now an owner decision on the plan row |

## Gates (on the final build, after the last edit)
- **Full `npm run build`** (absolute binary): exit 0, check-links clean, 0 refused hints.
- **Python checkers:** check_links 0, check_facts 0, check_absolutes 0, check_geometry 0, check_secrets 0, check_counts 0, check_zones 0.
- **check-arrivals:** 0 hard, 8 advisory, unchanged.
- **check_label_paint:** 491 lines, `--severe` 2, both unchanged from W643.
- **diagrams.json:** unchanged. No caption, describe or title changed, and no content/ file changed.

## Dimension coverage
| # | Dimension | Checked? | By whom | Notes / why out of scope |
|---|---|---|---|---|
| D1–D13 | Rules, citations, layers, safety, read-aloud, folklore | Out of scope | — | No content/ change and no caption, describe or title change. Tokens and labels are aria-hidden |
| D14 | Terminology, cross-links | Yes | diagram-reviewer | Rewritten spec comments checked against the shipped pictures |
| D15 | Rendered site | Yes | site-reviewer, diagram-reviewer | 320/1440, light and dark, all 205 SVGs measured |

## Plan rows
- **Closed:**
  - the onRelax dependence;
  - the silent refused hint;
  - the article in check_zones;
  - two-character wing tokens crossing their circle;
  - the "smallest text" row;
  - zone labels "checked against nothing" (now checked).
- **Opened or updated:**
  - the check_diagram_labels worklist: four zone-label touches and about eleven wrong-player candidates, "token pressure" among them;
  - D1/D2, now an owner decision: a bigger triangle, a different notation, or leave it.

## What this method could not have found
- **Fonts and devices.** Safari's SF Pro was not rendered by the reviewers; the token study measured SF Pro outlines but did not render WebKit. Android Roboto was tested only as an embedded webfont, and no real phone was used. The margins inside the triangle are 0.3–0.4 CSS px.
- **Readers.** Whether condensed RW, or D beside a smaller D1, reads as intended.
- **Diagrams viewed by eye.** About 20 of the 160 changed diagrams were looked at. The rest rest on the mechanical proof that only token text changed, and on the clearance measurement of all 822 tokens.
- **Future hints.** A hint accepted only at a degraded tier is used and not reported, by design.
