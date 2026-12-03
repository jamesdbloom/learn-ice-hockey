# W645: rink labels that read as the wrong player's, the left/right caption clause, and the flip run on the winger page

**Date:** 3 December 2026. **Written after the last edit to every file in this commit**, once every agent had finished. The final build (site/dist 11:46) is newer than every source file.

## Owner direction
- **"please keep going"** (3 Dec 2026): the go-ahead to work the W644 checker's worklist.
- **Rulings, 3 Dec 2026, asked in this session:**
  - Two-character triangle tokens: a **bigger triangle** for two-character ids. This is the next wave, not this one.
  - "corner" on the end-zone map: the owner first chose a smaller size. The agent then measured that it must shrink to 7.3 px against 10.7 px for every other label, and on being shown this the owner chose to **keep it full size, crossing the arc**. No change ships.
  - The left/right frame on rink_map.md: **add a short clause** to the faceoff caption.

## Method
- **Five agents on disjoint module sets** worked the rows from `scripts/check_diagram_labels.py`. Each was told the rows are hypotheses to refute by eye. The shared brief is in this session's scratchpad (`w645_brief.md`). The sets were:
  - (a) special_teams;
  - (b) neutral_zone_systems;
  - (c) zone_entries and breakouts;
  - (d) center, faceoffs, forechecking_systems, offensive_zone_play and defending_the_rush;
  - (e) body_contact_and_battles, game_management, puck_support_and_spacing and scanning_and_anticipation.
- **Rendering:** no agent ran build-diagrams. All of them used the W644 render script into their own scratch directories.
- **Two later agents:**
  - (G) faceoffs.mjs, the caption clause, once (d) had finished;
  - (H) winger.md, a content gap the label removals opened.
- **(F) prototyped the smaller "corner"** in scratch only, and nothing of it ships (owner ruling above).
- **Reviewers:** fresh agents, never the authors — a diagram-reviewer, two content-reviewer passes, a rules-verifier (three rounds on one sentence) and a site-reviewer.

## What changed

### Labels (site/src/diagrams/, each change carries a W645 comment)
| Diagram | Change | Why |
|---|---|---|
| nz-hinge | hint | "carries up, finds nothing" ran under the opposition F (0.24 ft) |
| nz-back-off-at-the-line | zone labelDy | the backward-skating route touched "the middle" |
| nz-regroup-d-to-d | hint | "hips open up the ice" ended over another forward; this also freed "close — short outlet" to sit over its own player |
| centre-nz-get-it-to-the-outside | hint | "the middle is closing" sat under the opposition F |
| faceoff-goalie-pulled | **"extra attacker" removed** | It sat under the C pair, and no slot reads as F's. The caption says "The extra attacker is drawn at the net front", and F is the only F |
| pk-box | **"net front" removed** | It sat level with the strong-side D, whom defender.md says owns the net front, and every hint was refused. The describe carries it |
| pk-diamond | hint | "wall and bumper" sat nearer H than M |
| dump-flip-over-trap | **"running underneath it" removed** | Its only accepted slots were 22 ft or more from the runner, beside an opposition F. zone_entries.md carries it below the marker, and winger.md now does too (below) |
| breakout-up | **"committed" removed** | It sat under C. The caption carries it ("the first forechecker committed behind the net") |
| breakout-stretch-pass | "looks up first" → **"head up"** | It sat on an opposition F; "head up" is the section's own instruction |
| dump-hard-rim | hint | It was leaderless and 0.59 ft from a tie with the D |
| support-angles | hint | "puck carrier" was nearer S3 than C; S3's label then moved clear on its own |
| scan-before-a-wall-reception | "you, receiving" → **"you"** | It was nearer S than R; "you" is the describe's word, and the pass carries the receiving |
| delayed-penalty-your-own-net | zone labelDx | the route ran through "no goalie" |
| shot-block-get-close | zone labelDx | "the shot lane" grazed F |
| net-front-walk-out-direction | **comment only; placement KEPT** | See below |

- **net-front-walk-out-direction, "goal frame":**
  - Two moves were tried. The first, (2.2, 11), made the trapezoid line run along "frame", a severe row in check_label_paint.
  - The second, (2.0, 12.25), was clean in both tools. But the site-reviewer found it read as a free-floating word stacked under "has the spot", not as the band's label.
  - Readable beats clean: the W642 placement is kept and the spec comment records why. It is the one (a) row left in check_diagram_labels.
- **Left as they are, with reasons:**
  - **pk-nz-1-3 "token pressure":** no slot reads as F1's at full-sheet size. Two-line wrapping needs a placer change, because full sheets never wrap.
  - **pp-backdoor "net front":**
    - It measures the same as pk-box (+1.01 ft), and the diagram-reviewer asked for the two to be consistent.
    - It is kept because here N is the player the caption depends on ("drawn occupied by the net-front player"), and its leader is clear at every width.
    - The one slot that reads as N's fails only on the goalie's reserve box, which is a placer change.
    - Both labels go to the bigger-triangle wave, which changes rink.mjs anyway.
  - **Noise:** the agents judged the remaining (b) rows noise, and the diagram-reviewer agreed with every one except pp-backdoor (above) and pp-spread-5on3 "middle of slot" (borderline: it names a place, and A5 is there).

### Caption (faceoffs.mjs, `faceoff-dzone-alignment`)
- **The clause:** "…at the right-hand circle" became "…at the right-hand circle **as the defending team sees it**".
- **The direction is verified from code** by the author, the content-reviewer and the diagram-reviewer: faceoff-dot:right maps to +y, the top of the picture, which is a defender's right.
- **It reads well aloud in all seven hosts.** It also resolves a second clash: on faceoffs.md, how_to_watch_hockey.md and winger.md, offensive-zone captions call the same circle "on your left as you attack".
- **Twin caption left unchanged:** its only host places it directly after this one, in the next spoken chunk.

### content/positions/winger.md :271 (one sentence, body only)
- **Final text:** "The puck hangs long enough for your linemates to run underneath it, each with a skate on the ice at or behind the blue line until the puck completely crosses."
- **Why it was added:** removing "running underneath it" left the winger page, whose reader is the runner, with no instruction to skate under the flip.
- **Three rules-verifier rounds:**
  1. "until it crosses" needed **completely**. NHL 83.1, IIHF 83.1, PWHL 85.1, USA Hockey 630(a), Hockey Canada 6.11 and CARHA 72(c) all say so.
  2. "before both their skates do" was **permissive** under USA Hockey (Casebook 630 Situation 7) and Hockey Canada (Interpretation 3), where a lifted trail skate is offside.
  3. The final contact test is correct in all six books. It is stricter than four of them, which is the safe direction, and matches the page's :356.
- **IIHF Situation Handbook 83.13** supports judging the crossing in flight, not on landing.
- **Content-reviewer rounds:** the antecedent ("The puck"), who runs (the linemates, matching zone_entries.md and the diagram), and the per-player "each". The final read found nothing.
- **No summary layer changed.** The layer test found nothing in Key focus, the facts block, Common Mistakes or the Key Takeaways that contradicts the sentence or needs it.

## Reviews (each a fresh agent, never the author)
| Reviewer | Scope | Result |
|---|---|---|
| diagram-reviewer | all 17 changed SVGs, HEAD vs new, 400 ×1, 288 ×3, 640 ×1; host prose for every removal; the remaining (b) rows; caption direction | 0 critical, 0 major. Minors: pp-backdoor consistency (kept, reason above); pk-box's N unexplained by the caption (declined as too subtle: the describe carries it); paint crossings in support-angles, centre-nz, nz-hinge, breakout-stretch-pass, dump-hard-rim (cosmetic, halo-knocked, legible); unframed sibling describes; a stale superseded comment in scanning_and_anticipation.mjs |
| content-reviewer | the caption clause in 7 hosts, rendered speech; the six label removals and rewordings against host prose | 0 critical, 0 major. M3, winger.md losing the run instruction, was acted on. M1 (the describe's frame), M2 (pk-box N) and M4 ("eyes up" over "head up") were declined as too subtle |
| rules-verifier ×3 rounds | winger.md flip sentence against every playing rulebook on disk | "needs a word" twice, both fixed; final: correct in all six books |
| content-reviewer ×3 rounds | winger.md flip sentence in place and voiced | M1–M3, then N1–N2, all fixed; final: none |
| site-reviewer | 18 host pages × 320/1440 × light/dark, 168 diagram captures; the winger bullet | 0 critical, 0 major. Minor 1 ("goal frame" orphaned) was acted on by reverting to the W642 placement. Other minors are cosmetic: paint through words, and two moved labels that start off-screen in a scrolling full sheet at 320. Console clean |

## Gates (on the final build, after the last edit)
- **Full `npm run build`** (absolute binary): exit 0, check-links clean, 0 refused hints.
- **Python checkers:** check_links 0, check_facts 0, check_absolutes 0 (410 caption/describe units), check_geometry 0, check_secrets 0, check_counts 0, check_zones 0. check_marker_pairs: 0 lost.
- **check-arrivals:** 0 hard, 8 advisory, unchanged.
- **check_label_paint:** 485 lines (491 at HEAD); `--severe` 2, the same two as HEAD.
- **check_diagram_labels:** (a) 4 → 1 (the kept "goal frame"), (b) 31 → 18. Every remaining row is judged above.

## Dimension coverage
| # | Dimension | Checked? | By whom | Notes / why out of scope |
|---|---|---|---|---|
| D1–D3 | Rules | Yes | rules-verifier | The winger.md onside clause against NHL, IIHF (both editions and Situation Handbooks), PWHL, USA Hockey and Casebook, Hockey Canada and CARHA; the British books are silent on offside |
| D4–D6 | Citations, provenance, negatives | Out of scope | — | None added or changed |
| D7 | Cardinal rule | Yes | content-reviewer | The flip run is a tactic; the onside clause is the rule constraining it |
| D8 | Numeric ownership | Out of scope | — | No figure |
| D9 | Summary layer | Yes | content-reviewer | Layer test on winger.md; no summary layer changed |
| D10 | Facts layer | Yes | content-reviewer | The flip facts block was checked; it is unchanged and consistent |
| D11 | Reader safety | Out of scope | rules-verifier | The cost of an error is an offside whistle, no penalty or injury, so no safety-reviewer was dispatched |
| D12 | Read-aloud | Yes | content-reviewers | The caption clause in 7 hosts and the winger sentence, rendered and de-tagged |
| D13 | Folklore | Out of scope | — | None |
| D14 | Terminology, cross-links | Yes | diagram- and content-reviewers | Shortened labels use their sections' own words; every removal checked against every host |
| D15 | Rendered site | Yes | site-reviewer, diagram-reviewer | 320/1440, light and dark |

## What this method could not have found
- **Readers.** Whether a first-time reader reads an unlabelled N, F or runner by elimination, and whether "head up" or "you" reads as intended. Every reviewer knew the intent.
- **Fonts and devices.** Headless Chrome on macOS only. The paint crossings and the 0.3 ft boards touch of "goal frame" may land differently on other fonts.
- **Officiating.** How linespersons judge a mid-stride skate or a puck in flight in real time: no book describes it.
- **Unscoped rows.** (b) rows in modules this wave did not touch were not reviewed. The checker's own blind spots, such as zone labels against role labels, were covered only by eye on the pictures viewed.
