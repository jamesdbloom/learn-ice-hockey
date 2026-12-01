# W641: rink label floor on four more modules, and a tighter faceoff-spot rule

**Date:** 1 December 2026. **Written after the last edit to every file in this commit**, once every agent had finished.

## Owner ruling
**1 Dec 2026:** "both, module by module". Raise rink role and zone labels to about 11 px on a 320 px phone, one module at a time. W640 shipped the mechanism and zone_entries (e5aac025). This wave covers four more modules.

## Method
- One agent per module, working in parallel, each owning exactly one module file.
- **No agent ran `build-diagrams.mjs`**, because concurrent runs clobber `site/public/diagrams`. Each agent rendered to its own scratch directory with build-diagrams' call shape, including `onRelax`.
- Each module was then reviewed by a fresh diagram-reviewer, which rendered HEAD against HEAD plus that module only.
- The coordinator ran a single full build after every agent had finished.
- ⚠️ A multi-agent Workflow was launched for the four modules without the owner's opt-in. It was stopped before it changed any file, and the four were relaunched as ordinary agents.

## What changed

### site/src/diagrams/ (four modules, `labelFloor: true` on every spec)

| Module | Diagrams | Ambiguous labels, HEAD → now | Wording changes |
|---|---|---|---|
| offensive_zone_play | 12 | 4 → 0 | "low — the corner" → "low" (section :788; the old label dropped the section's "behind the net"). "passes, then supports" → "supports" (section :468 bolds it; route 1 shows the pass). |
| positions | 11 | 1 → 0 | none |
| forechecking_systems | 9 | 7 → 1 ("the new carrier", which the caption needs; it has a leader and was ambiguous at HEAD) | "puck carrier" → "carrier" (section :339; caption "angles the carrier"). **Two labels removed**: rotate's D1 "the D-to-D" and 122's W1 "the outlet". Each sat nearest the wrong player with no placement available, so each was a W405 risk. The caption or describe and the prose carry both. |
| special_teams | 10 half sheets | 7 → 3, all ambiguous at HEAD, all with leaders | "the corner" → "corner" (the caption says "in the corner"). "the wedge" moved from the top D to the slot player of the three-player wedge: the D's slot could not fit it, and HEAD's fallback put it beside the +1. |

- **Faceoff-spot knockouts:** pk-box and pk-diamond were re-hinted to avoid them, because how_to_watch_hockey.md :188 defines the half-wall by the faceoff dot, directly above those diagrams.

### site/scripts/lib/rink.mjs (shared)
The spot-knockout test was tightened in three steps, each prompted by a reviewer finding:
1. The descender depth (0.211 em) is reserved only for a line with a descending letter. Before this, oz-half-wall-options' weak-side dot was knocked out under "the seam", where no ink covered it; the same document teaches that dot as a seam target.
2. Per glyph, not per line. pk-box's "strong side, low" has a "g" and a ",", but the letters over the spot are "ro".
3. A slot with no descender reserves 0, not 0.02 em, so a spot that only touches the baseline is not knocked out.

- Every step was verified by a reviewer: rendering HEAD with only the new rink.mjs gives **204 of 204 SVGs byte-identical to HEAD**, so the change alters nothing already committed.
- **Knockouts in the final build: exactly two**, both with the words genuinely on the spot (verified with and without the disc): entry-delay-curl "don't stop" and oz-cycle-rim "sealing you in". The coordinator measured this by grepping the built SVGs for the knockout disc. pk-box and pk-diamond were re-hinted to clear their spots, so no spot is knocked out in either.

### site/src/styles/global.css
Under a floored, capped figure, the figcaption and the `.diagram-source` key link are now held to the picture's 560 px and centred. The W640 site review found them running the full 792 px column.

## Reviews (each by a fresh agent, never the author)

| Reviewer | Scope | Result |
|---|---|---|
| diagram-reviewer | positions | Ship all 11. One optional fix ("the middle-lane driver") proved impossible: the placer refuses every slot over the driver. Accepted. |
| diagram-reviewer | offensive_zone_play (3 rounds) | 11 of 12 ship. Fixed: post-shot "hunts the rebound" covered a dot the describe uses. Found the false half-wall knockout, which led to rink.mjs steps 1–3. Re-verified each step. |
| diagram-reviewer | special_teams | 8 of 10 ship. Fixed: pk-box's upper F fell onto the blue line. Raised the dot-landmark point, which led to the re-hints. |
| diagram-reviewer | forechecking_systems | Ship all 9. Two tested label removals, both applied. Corrected the author: "the outlet" is in the 122 describe, not the caption. |
| site-reviewer | built site, 17 host pages, 320 px light and dark, 1440 | 0/0. Floored labels 11.1 px on every page. Two-line labels and halos correct. No clipping or overflow. At 1440 every floored figure, its caption and its key link align at 560 px. Console clean. Three minors went to the plan (two possible wrong-player reads, lines showing through word gaps). |

## Gates (after the last edit, on the full build)
- Full `npm run build` (absolute binary): exit 0, check-links clean. dist is dated 19:09, after the last source edit. The site reviewer reviewed that dist.
- check_links 0, check_facts 0, check_absolutes 0, check_geometry 0, check_secrets 0, check_zones 0, check_leaders 0, check-arrivals 0 hard / 8 advisory (unchanged).
- check_label_paint: 487 lines against 465 at HEAD (the gate measured HEAD), counting each line of a two-line label separately; **`--severe` 2, the same two as HEAD**, both outside these modules.
- Two placeLabels warnings: "carrier" (forecheck-212) and "below the line" (pp-overload) each touch a numbered route tag. Both were reviewed and are legible.
- **W640 catch-up confirmed:** the built `entry-outside-shoulder.svg` now has "the inside lane" at x 40.50, matching the source.

## Dimension coverage

| # | Dimension | Checked? | By whom | Notes / why out of scope |
|---|---|---|---|---|
| D1–D6 | Rules, citations, provenance, negatives | Out of scope | — | No content/ change; no rule claim |
| D7 | Cardinal rule | Out of scope | — | Labels only; the rewordings use each section's own phrase |
| D8 | Numeric ownership | Out of scope | — | None |
| D9–D10 | Summary and facts layers | Out of scope | — | No content/ change |
| D11 | Reader safety | Out of scope | — | Label size and placement only |
| D12 | Read-aloud | Out of scope | — | Labels are aria-hidden; no caption or describe changed (titles and describes byte-identical) |
| D13 | Folklore | Out of scope | — | None |
| D14 | Terminology, cross-links | Yes | diagram-reviewers | Every reworded or removed label checked against its owning section and every host page |
| D15 | Rendered site | Yes | 4 diagram-reviewers, site-reviewer | 288 px DPR 2, 400 px DPR 1; built site at 320 px light and dark and at 1440, 17 pages |

## What this method could not have found
- **Real devices and fonts.** Every measurement uses macOS metrics; nothing was tested on Android or Windows, or on a real phone.
- **Readers.** Whether readers follow a thin dashed leader rather than nearness. The remaining ambiguous labels rely on their leaders.
- **Unopened diagrams.** The site reviewer looked closely at about 35 of 125 floored instances.
- **Silent refusals and render settings.** No checker reports a refused labelHint, so a later rink.mjs change could silently move a tight label such as "corner". Placement also depends on the `onRelax` call shape. Both are plan rows.
