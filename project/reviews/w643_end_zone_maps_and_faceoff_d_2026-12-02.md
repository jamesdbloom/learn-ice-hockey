# W643: the end-zone vocabulary map split into two legible maps, and the boards-side D's faceoff spot made consistent

**Date:** 2 December 2026. **Written after the last edit to every file in this commit**, once every agent had finished. The final build (site/dist 08:40) is newer than every source file (newest 08:38).

## Owner ruling
1 Dec 2026: the owner chose "both, module by module" for the label floor. This wave takes the two diagram items the W642 record named as highest value: the end-zone map, excluded from the floor, and the boards-side D described four ways.

## Method
- **Two agents, disjoint files:**
  - (a) rink_map_and_glossary.mjs, rink.mjs, and the map's two host lead-ins;
  - (b) faceoffs.mjs and faceoffs.md.
- **Rendering:** neither agent ran build-diagrams. Each rendered into its own scratch directory with build-diagrams' call shape, including `onRelax`.
- **Builds:** the coordinator ran five full builds, one after each round of fixes.
- **Reviewers:** every round went to fresh reviewers, never the author:
  - 4 diagram-reviewers;
  - 6 content-reviewers;
  - 2 site-reviewers.

## (a) The end-zone vocabulary map

### What changed
- **Before:** HEAD had one rinkSvg map, `rink-map-end-zone`, with 21 word labels at 6.72 px on a 320 px phone. It is the only rink picture on Getting Started.
- **Why a floor alone fails:** the author tried flooring the single map. The placer threw "nowhere on the ice for 'left half wall'".
- **The split:**
  - `rink-map-end-zone` now covers the point, half-wall, boards, blue line, goal line and crease.
  - The new `rink-map-end-zone-slot-and-corners` covers the high and low slot, top of circle, faceoff dot, corner, neutral dot and centre ice.
  - Both hosts carry both markers.
- **Measured on the built site at 320 px:**

  | Text | Size |
  |---|---|
  | Map 1 labels | 11.06 px |
  | Map 2 labels | 10.78 px |
  | Zone names | 10.36 px |

  - Map 2 cannot reach 3.95 ft: "neutral dot" needs 24.3 ft and the gap is 24 ft.
  - The zone names were shrunk to sit inside their regions.
- **Label changes, each judged against its owners** (regions in rink_map.md §5; vocabulary in language_and_glossary.md):
  - **"bumper" removed.** The glossary defines it as a role in a 1-3-1 power play, and §5 names no such area.
  - **Half-wall dot moved onto the boards (y ±42.5).** It was 4 ft off them, and §5 defines the half-wall as "the boards roughly level with the faceoff dot". Its label has no side word and sits level with the circle.
  - **"boards" is one dotless label** in the neutral zone, with a visible leader to the wall. A dot would have read as another named spot.
  - **Point dot at x 27, just inside the blue line.** The caption now says "not the line itself".
  - **"top of circle"** is wrapped beside its own dot.
  - **"the" dropped** from the slot names, so they fit inside their regions.
- **site/scripts/lib/rink.mjs:** `labels` in rinkSvg may now be an object with these keys: floor, size, zoneSize, only, at, hints, sideWords, plain, dotless, wrap. `labels: true` reads as an empty config.

### Review rounds and what each forced
1. **Round 1** (diagram + site, Major): "half wall" sat inside the circle, nearer the faceoff spot than its own dot. Map 2 then prints "faceoff dot" in the same place.
2. **Round 2** (diagram, Major): the fix laid "half wall" over the boards above the circle. §5, the glossary and the Getting Started sentence above the map all say that stretch is NOT the half-wall. W642 rated the same thing Major.
3. **Round 3** (two Majors):
   - content: caption 1 was too tangled to follow by ear;
   - diagram: the describe used "top of the circle" in its page-up sense, where the corpus defines it as the blue-line edge.
4. **Round 4:** no critical or major. Text-only polish: the caption grouping, "painted markings" (the crease is an area), which slot is "high", centre ice "on the centre red line", and the title naming the half-wall.
5. **Final read:** no critical or major.

### Accepted, and now plan rows
- "corner" is printed across the faceoff-circle arc. About 60 hints were tried; no slot at this size clears the arc.
- The lower "half wall" is not a mirror of the upper one, because the placer refuses the exact mirror.
- The lower "top of circle" sits below its dot; a reader test is wanted.
- "goal line" sits centred on its own line, deliberately.
- "centre ice" is crossed by the centre-circle arc, as at HEAD.
- check_zones now pairs "high slot" with "the high slot" as noise; the tool should normalise the article.

## (b) The boards-side D on a defensive-zone draw

### The four descriptions
| Where | What it said |
|---|---|
| faceoffs.md :422 body, and :406 facts | "behind and outside the boards-side winger" |
| faceoff-dzone-alignment caption | "nearer the boards than their winger, which there is no room to draw" |
| Both describes | "about five feet nearer the goal line … close to the same wall" |
| The drawing | D at (80, 37), W at (74.69, 38.97) |

- **"Outside" asked for ice the rink lacks.** The winger on the outer hash is about 3.5 ft off the boards.
- **The fix:**
  - body, facts and caption now say "just behind the boards-side winger, a few feet nearer your own goal line, on the same wall";
  - the drawing and both describes already showed that spot, so they are unchanged;
  - defender.md and center.md ("near the hash marks") agree.

### The tie-up claim (found by the first content review, pre-existing)
- **What was false:** "the two nearest" go to an own-end tie-up. Measured from the dot:
  - inside winger 17.90 ft;
  - boards-side winger, who is not drawn, 17.90 ft;
  - boards-side D 18.60 ft.
- **What changed:** the claim was treated as one claim and repaired in every layer:
  - facts :410;
  - body :450;
  - Common Mistakes :1309;
  - review question 6, which also regains the owner's "a coaching estimate";
  - KT7, now "two of you attack a tie-up", the same word count and five characters shorter (a summary layer must not grow);
  - the tie-up caption and describe.
- **The general tie-up draw call at :1070 and :1074:** "Tell your four teammates off the dot … so the two who chase a loose puck move the instant it drops".
  - It is zone-neutral; :484, the offensive zone, keeps "the two nearest".
  - :1073 now says "ready to jump on", not "leaning into", because heard alone that sat two lines from a lean being a violation.

## Gates (on the final build, after the last edit)
- **Full `npm run build`** (absolute binary): exit 0; check-links clean.
- **Checkers:** check_links 0, check_facts 0, check_absolutes 0 (410 caption/describe units), check_geometry 0, check_secrets 0, check_counts matches.
- **check-arrivals:** 0 hard, 8 advisory, unchanged.
- **check_label_paint:** 491 lines, against 494 at HEAD. `--severe` is 2, the same two as HEAD.
- **Byte-identity, re-proved by every diagram-reviewer from a `git show HEAD:` render:** only these differ:
  - `rink-map-end-zone.svg`;
  - the new `rink-map-end-zone-slot-and-corners.svg`;
  - `faceoff-dzone-alignment.svg` and `faceoff-dzone-tie-up.svg`, which are byte-identical once `<title>`/`<desc>` are stripped.

  The other 201 SVGs are byte-identical.
- **Speech:** md_to_speech was run for faceoffs, rink_map and getting_started. Every changed sentence was read de-tagged by the authors and by reviewers.

## Reviews (each a fresh agent, never the author)

| Reviewer | Scope | Result |
|---|---|---|
| content-reviewer ×6 | faceoffs boards-side D; tie-up follow-ups; map captions and lead-ins in four rounds; final read | 0 critical. One major (caption 1 by ear), fixed. Minors applied or declined below |
| diagram-reviewer ×4 | maps, rink.mjs byte-identity, faceoff captions against drawings | Majors in rounds 1–3, each fixed; round 4: 0 critical, 0 major |
| site-reviewer ×2 | getting_started, rink_map, faceoffs; 320/400/1440; light and dark | Round 1: one major (half wall), fixed. Round 3: 0/0; every label nearer its own mark; console clean. Round 4 then moved "top of circle" (~6 ft) and the lower "half wall" (~2 ft): those final positions were checked by the round-4 diagram-reviewer on the shipped SVGs, not in a browser |

**Declined minors from the final read:** whether "four teammates" could count the goalie, and "the two who chase" against "everyone jumps". Both were judged too subtle to reopen a round, per the owner's 23 Nov rule.

## Dimension coverage

| # | Dimension | Checked? | By whom | Notes / why out of scope |
|---|---|---|---|---|
| D1–D3 | Rules | Out of scope | — | No rule claim added or changed. The final reader checked that the tie-up wording does not invite movement before the drop |
| D4–D5 | Citations, provenance | Out of scope | — | None changed |
| D6 | Negative existence | Out of scope | — | None |
| D7 | Cardinal rule | Yes | content-reviewers | The alignment and the tie-up pair stay coaching defaults: "usually", "ask who your team sends", "Ask your bench" |
| D8 | Numeric ownership | Yes | content-reviewers | "a coaching estimate" restored to Q6, matching :448 |
| D9 | Summary layer | Yes | content-reviewers | KT7 shortened, not grown; layer test of the tie-up and alignment claims across faceoffs.md |
| D10 | Facts layer | Yes | content-reviewers | :406, :410, :1073, :1074, each voiced alone |
| D11 | Reader safety | Yes, partly | content-reviewer (final) | "leaning into" removed beside the encroachment line. No safety-reviewer was dispatched: no contact, technique or penalty text changed |
| D12 | Read-aloud | Yes | content-reviewers | Both captions heard back to back in both hosts; lead-in order |
| D13 | Folklore | Out of scope | — | None |
| D14 | Terminology, cross-links | Yes | diagram- and content-reviewers | Every map term against rink_map.md §5 and the glossary; boards-side D against defender.md and center.md |
| D15 | Rendered site | Yes | site-reviewers ×2, diagram-reviewers | 320/400/1440, light and dark |

## What this method could not have found
- **Readers.** Whether a beginner reads:
  - "half wall" without a side word as the same place on both walls;
  - the dotless "boards" as the whole perimeter;
  - the lower "top of circle" as the blue-line edge.
- **Coaching truth.** Whether "just behind the boards-side winger, on the same wall" is the commonest real own-end alignment, and whether the inside winger and the boards-side D are the usual tie-up pair. These are corpus craft claims, unsourced, as before.
- **Devices.** Fonts and devices: macOS and headless Chrome only, with no real phone and no Safari.
- **Audio.** Real TTS pauses at the em dashes and semicolons in the captions.
