# W640: rink diagram labels legible on a phone, first module (zone_entries)

**Date:** 1 December 2026. **Written after the last edit in this commit's files.** The four W641 module files (offensive_zone_play, positions, forechecking_systems, special_teams) were being edited in the working tree when this was written. They are NOT part of this commit and are unstaged.

## Owner ruling
**1 Dec 2026, on the W639 measurement:** "both, module by module". Raise rink role and zone labels to about 11 px on a 320 px phone, one diagram module at a time. Each module is reviewed for labels that drift to the wrong player (the W405 risk).

## What changed

### site/scripts/lib/rink.mjs (shared)
- **`export const LABEL_MIN = 3.95`** (rink ft). In `playSvg` it applies only where a spec sets `labelFloor: true`: player labels use `max(2.8·TXT, LABEL_MIN)` and zone labels `max(3.2·TXT, LABEL_MIN)`. Full sheets are already above it. Route tags stay at 2.6, because raising them collided.
- **A floored half sheet gets `data-label-floor`** on its `<svg>` root.
- **Two-line wrapping** for floored labels (`wrapLabel`):
  - it breaks only at a space;
  - it **refuses** a break that leaves a dangling function word, a line of 2 letters or fewer, a line 2 opening with a dash, or a lone short word on line 2;
  - it is tried only when the one-line placement falls back to the grid sweep, relaxes, or fails, or when a player sets `labelWrap: true`;
  - the real two-line box is used in every collision, leader, ink and ownership test.
- **Label gap:** a wrapped block keeps at least 1 line height above or below, and 2 side to side, from any other label, so two blocks do not read as one.
- **Spot knockout:** on a floored sheet, a faceoff or neutral-zone spot that the words actually sit on is masked in `PALETTE.ice`. It is guarded: never within 1 ft of the spot's edge (2 ft of its centre) from a player, the puck, a route end or a zone corner, and never on a spec whose caption or describe says "dot" or "spot". It is used once in the corpus, in entry-delay-curl, where nothing refers to that spot.
- **Unfloored output is byte-identical to HEAD:** 189 of 204 SVGs. The author proved this and the diagram reviewer re-proved it twice from its own HEAD build.

### site/src/diagrams/zone_entries.mjs
- `labelFloor: true` on all 16 specs. 15 half sheets change; the full sheet `dump-flip-over-trap` is unchanged.
- Hints re-tuned, and stale comments rewritten to match what is drawn.
- Four labels reworded, each to the section's own wording or a contraction of it. None appears in a caption or describe:
  - "chaser, two seconds" → "chaser". The two-second read lives in zone_entries.md :693 and :700.
  - "carrier, a stride behind" → "a stride behind" (trail-skate). See :189.
  - "trails to the high slot" → "trails into the high slot". This is :436 and the caption, word for word.
  - "alone: turn away, do not stop" → "turn away, don't stop". See :566–567.

### site/src/styles/global.css
- `figure.diagram:not(.diagram--full) svg[data-label-floor] { max-width: 560px; margin-inline: auto; }`. Floored labels on desktop stay about 21 px, matching unfloored ones. Phones are unaffected.

### scripts/
- `check_label_paint.py` and `check_leaders.py` now read `<tspan>` lines. Before, they silently skipped or mis-measured wrapped labels.
- Validated on HEAD's unwrapped SVGs: `check_label_paint` still reports 454.
- ⚠️ `check_label_paint`'s total now counts **lines**, so a wrapped label crossing paint with both lines scores twice. Its docstring says so.

## Result
- **Labels nearer another player than their own:** 9 at HEAD, 0 now, none new. Measured by the author, and independently by the diagram reviewer with its own metric.
- **Phone, measured in the browser:** labels have a median of 10.9–11.1 px at 320 px (they were about 7.8). The only text under 10.5 px is single-character token glyphs.

## Reviews (each a fresh agent, never the author)

| Round | Reviewer | Result |
|---|---|---|
| 1 | diagram-reviewer | 0/0. 7 minor: M1 two blocks read as one, M2 the "refuse" rule was really a +6 cost, F2 cross-corner across the puck path, F3 half-covered dot, F4 high-triangle placement, F6 placement nits, F7 stale comments. All acted on except F4a and part of F6 (squash), below. |
| 2 | diagram-reviewer | 7 of 9 changed diagrams ship. 2 "runs along" fixes, tested by the reviewer and then applied. Spot erasure acceptable, with two safeguards, both applied. |
| — | site-reviewer | 0/0. Phone ~11 px, two-line halo, no clipping or overflow, 560 px cap only on floored sheets, mixed widths on winger acceptable. Minor: desktop figcaption runs full column under a 560 px figure (deferred to W641, in the plan). Print keeps the cap (informational). |

**Commit-gate BLOCK, round 1, and its fix:** the gate found a severe `check_label_paint` hit that no review round had named. In `entry-outside-shoulder`, the bold blue zone label "the inside lane" grew onto the blue line it is drawn in the same colour as. **Fix:** `labelDx: 1` on that zone's label only. The author tried 2 ft; the diagram reviewer showed 2 ft overran the zone's dashed edge and verified 1 ft, which clears the line with no paint hit at all. zone_entries now has 0 severe hits, as at HEAD.

**Accepted as not met:**
- **F4a:** "slides to the carrier" cannot return toward the carrier with ownership kept. A joint search found 0 arrangements. It is a compact two-line block beside its D on a 6.5 ft leader, and the reviewer accepted it.
- **F6, squash:** "forces the carrier outside" sits under its own D, not toward the carrier. No slot toward the carrier keeps ownership.

## Gates (after the last edit to these files)
- `build-diagrams`: exit 0, with leader-relax and route-tag warnings identical to HEAD.
- `check_geometry` 0, `check_zones` 0, `check-arrivals` 0 hard / 8 advisory (unchanged), `check_leaders` 0 (458 clean).
- `check_label_paint`: 465 lines against 454 labels at HEAD. This was re-measured after the final `labelDx: 1` edit, on a render of the staged index (the coordinator ran it, and the gate got the same figure). The difference is mostly two-line labels counting twice. Its only dot hit is delay-curl's knocked-out spot. `--severe`: 2 corpus-wide, the same as HEAD, and 0 in zone_entries.
- Full `npm run build`: exit 0, check-links clean. It ran before the W641 agents began, and before the final one-value `labelDx` fix above. That fix was verified by rendering from the working tree in scratch, NOT in `site/dist`: `build-diagrams` was not re-run, because four W641 agents had other modules open. The built `entry-outside-shoulder.svg` in `site/public` and `site/dist` is therefore one label-x behind until the W641 build.

## Dimension coverage

| # | Dimension | Checked? | By whom | Notes / why out of scope |
|---|---|---|---|---|
| D1–D3 | Rules | Out of scope | — | No rule claim |
| D4–D5 | Citations, provenance | Out of scope | — | None changed |
| D6 | Negative existence | Out of scope | — | None |
| D7 | Cardinal rule | Out of scope | — | Label text only; the rewordings use the section's own phrases |
| D8 | Numeric ownership | Out of scope | — | None |
| D9 | Summary layer | Out of scope | — | No content/ change |
| D10 | Facts layer | Out of scope | — | No content/ change |
| D11 | Reader safety | Out of scope | — | Label size and placement only |
| D12 | Read-aloud | Out of scope | — | Diagram labels are aria-hidden; no caption or describe changed |
| D13 | Folklore | Out of scope | — | None |
| D14 | Structure, terminology | Yes | diagram-reviewer | The reworded labels match the owning section's vocabulary; the five host pages' captions and prose still match |
| D15 | Rendered site | Yes | diagram-reviewer (×2), site-reviewer | Phone 320/375/400 light and dark, desktop 1440, print emulation, six pages |

## What this method could not have found
- **Android and Windows fonts.** Every width, wrap and ownership measure uses macOS metrics.
- **Readers.** Whether a reader groups adjacent two-line blocks as intended, and whether the larger labels teach faster.
- **Real devices and print.** No real phone and no actual PDF.
- **Token glyphs.** These are still 7.3 px at 320 px (D triangle, step numbers). That is outside this floor and covered by the plan row on two-character tokens.
