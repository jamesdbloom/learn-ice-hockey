# W638: the owner's 1 December rulings, the drill text floor and the wrong-player labels

**Date:** 1 December 2026. **Written after the last `content/` and `site/` edit**, once every agent had finished.

## The owner's rulings carried out

The owner answered the open decisions on 1 December 2026:
- fix the three wrong-player labels (W405 (1));
- Decision F: take the per-book price lists out of four Overviews;
- add "never contact the head" to the bcb Key focus;
- tighten Decision D;
- raise the drill text floor;
- re-point the IIHF URL, or archive it;
- drop the seven "likely to drop" rows.

## What changed

### content/ (four files)

**rules_primer.md (Decision F)**
- Two ladders and one two-book tariff came out of the Overview. It went from 864 to 704 words and leads with what a player does.
- Three limbs were the Overview's only carriers, so they moved, unshortened, into the body: HC 4.8(a), USAH 410(a) and IIHF 28.1 to the Game misconduct entry, and the NHL 20.4 condition to the Table 5 entry.
- Review repairs:
  - "most books" for the power to act on unpenalised incidents, with the body naming NHL, PWHL and IIHF (28.1) and USAH 410(a). Before, it omitted the NHL and PWHL, which was the cheaper direction.
  - The head instruction now reads "If you cannot make the hit without touching the head". Before, it was narrower than USAH's careless-contact rule.
  - :41 now reads "always under Hockey Canada, USA Hockey and IHUK women's hockey, almost always under CARHA". Before, it understated three books.
  - :382 now reads "USA Hockey defines a bare major (403(a)) but attaches none to a foul". Two independent flattened sweeps of usah.txt and the Casebook found no bare-major foul.

**uk_rules.md (Decision F)**
- The neck-guard per-competition ladder and the dive price came out of the Overview.
- The Overview now says "Put it on every time… never count on a warning".
- The R&R disclosure was rewritten to name its document.

**special_teams.md (Decision F)**
- The Overview's price paragraph was rewritten as clearing tactics. It went from 530 to 438 words.
- Review repair, a MAJOR from the safety reviewer, which the rules reviewer also found: the new Overview tied the penalty reason only to the deliberate flip. Together with KT9's "deliberate shoot-out", that left no summary layer saying that an accidental own-zone puck over the glass is a minor under the IIHF, NHL and PWHL.
  - Now both acts carry the reason.
  - KT9 now reads "Never put it out on purpose — a minor anywhere, in every book — and keep clears under the glass: from your end, some books penalise even accidents".
  - KT9 stays at 61 words. An intermediate closed three-book list was itself caught: it falsely freed a HC or CARHA goalie's stick clear (HC 10.1(v), CARHA 55(a)).
- KT9's USA Hockey scope now reads "youth below 15-Only or girls below 16U". This follows 624(b)(1)'s own grant line and covers 13-Only.

**body_contact_and_battles.md (all three rulings)**
- Key focus bullet 7 now reads "never contact the head" and "keep your elbows, hands and stick down". This was a substitution for the bullet's own tariff sentence. Key focus went from 468 to 465 words.
- Two Overview tariff limbs were cut. The Overview's copy of the "pull up" line, which repeated Key focus, became the reason: "a player who has not seen you cannot protect themselves".
- Decision D went from 222 to 172 words. Every tier was kept and the books are named rather than counted.
- Review repairs:
  - A MAJOR that predated this wave: Common Mistakes and KT9 had no limb for a skate on a downed player. USAH 627(a) push-off is a major plus a game misconduct, and Casebook 627/602 Sit. 2 make stepping on someone not "kicking". Both are now carried.
  - IIHF 49.3 is named beside 21.1. "Can" is used for the IIHF's discretionary kick.
  - "with nobody hurt" was restored.
  - KT total is held at 4,459 chars, the same as HEAD.

### site/
**Faceoff and scan labels (W405 (1))**
- `faceoff-dzone-tie-up`: both "nearest body" labels removed. No slot read as the D's, and a lone W label would teach that only the winger jumps.
- `faceoff-dzone-alignment-other-circle`: "boards-side D" re-hinted.
- `scan-before-a-wall-reception`: "retrieving" removed. It sat by the G. Its caption now reads "The retriever behind the net…".
- On review, the twin `faceoff-dzone-alignment` was re-hinted to match.

**Drill text floor**
- `TEXT_MIN` went from 0.62 to 0.84 ft. Labels are now 11.12 px at 320 px, up from 8.21.
- All 72 drills were re-laid out, and the legend now wraps.
- The review found that badges and IN/OUT tags grew too, through `fs()`, causing about 15 new collisions. These included toe arrows hidden on turn-step-360 and on the V-start. All were fixed and re-reviewed.
- A desktop side effect, labels at 30 px, was capped with CSS (`figure.drill svg { max-width: 540px }`). Desktop labels are now 20.6 px; 320 px is unchanged.

## Reviews (each a fresh agent, none the author)

| Round | Reviewer | Scope | Result |
|---|---|---|---|
| 1 | rules-verifier | rules_primer, uk_rules, special_teams | 0 critical, 0 major, 2 minor |
| 1 | safety-reviewer | same | 1 major (special_teams accidental limb), 2 minor |
| 1 | safety-reviewer, rules too | bcb | 1 major (pre-existing pile gap), 4 minor |
| 2 | safety-reviewer | all repaired units in three files | 0/0, 4 minor |
| 3 | safety-reviewer | third-pass units | 0/0, 2 minor (IIHF "can"; KT9 goalie closed list), both fixed |
| — | diagram-reviewer | faceoff and scan labels, two rounds | 0/0; twin mismatch fixed |
| — | diagram-reviewer | 72 drills, two rounds | 0/0; ~15 new collisions fixed, 2 leftovers fixed |
| — | site-reviewer | built site, two rounds | 0/0; desktop label size fixed with the CSS cap |

The site review ran in headless Chrome over CDP. The Chrome extension was not connected, and viewports were verified by `innerWidth`.

### After the first commit-gate BLOCK

The first `commit-gate` run blocked on C3 and C4. C3: no `content-reviewer` or `facts-reviewer` had run, and the record had no dimension table. C4: the bcb and rules_primer repairs had been rules-checked only by safety reviewers, and no grep was recorded. The gate found no factual defect: it re-derived every claim it checked from sources. Three more reviewers then ran, each fresh and none the author.

| Reviewer | Scope | Result |
|---|---|---|
| rules-verifier | every rules unit in the staged diff of all four files | 0 contradictions; 2 precision points (HC quotation is Rule 7.1's opening definition, not 7.1(c); KT9 lost "release before expiry") |
| facts-reviewer | facts layer of bcb and special_teams | 0/0; 3 minor (bcb :1173 citation and CARHA scope; :1170 "skate push-off" heard as a stride); 1 pre-existing omission (CARHA 68 kick shot, not taken up) |
| content-reviewer | D6–D9, D12–D14 on all four files | 0 critical; 3 major, 2 fixed and 1 declined (below); 7 minor |
| safety-reviewer | the repair delta after these three | 0/0; 2 minor (special_teams KT9 lost "deliberately" and "from your end"; bcb :1171 CARHA bracket closing a four-book list, heard as scoping all four), both fixed |

**Repairs from this round:**
- **bcb:** facts :1173 cites HC 7.1(c) with CARHA "(adult leagues only)" placed mid-list. :1171 was reordered the same way. :1170 now says "pushing off an opponent with your skate". :1198 attributes the quotation to "Hockey Canada's Rule 7.1 definition". Overview :51 now says "Treat avoiding all three as your job alone".
- **special_teams:** the Overview :47 gives the reasons (the clear buys clock and a change; a second penalty turns 5-on-4 into 5-on-3) instead of repeating Key focus :31. It is now 423 words, against 530 at HEAD. KT9 stays at 61 words and now reads "Never put it out of the rink deliberately — a minor anywhere, in every book — and keep clears under the glass: from your end, some penalise accidents", plus "a man up or level, never".
- **rules_primer:** Overview :41 no longer copies KT4. It now reads "in every book here it can, and in several it can cost the next game too". The orphaned "table and text disagree" sentence is cut, since it is carried at :388. The Overview is now 692 words, against 864 at HEAD.

**Declined:** rules-verifier's precision point that special_teams KT9 lost "Release it before the penalty ends". KT9 has no room within its 61 words. The instruction is still carried in Key focus :31 and in the facts block at :689 (NHL/IIHF 81.6, PWHL 83.6). Missing it costs an icing and an own-zone faceoff, not a penalty.

**Declined:** content-reviewer M1 (bcb Common Mistakes "Forgetting your feet" grew by 42 words). The owner's no-growth rule (23 Nov) names Key focus, Overview, Key Takeaways and facts. Common Mistakes is where a tariff lives, and the safety reviewer asked for this limb there.

**Recorded greps (rules-verifier).** "Flat" means whitespace-stripped, with USAH `.indd` and running-header lines removed. The working copies are in the session scratchpad.
- **Stepping on an opponent:** `steps on|stepping on|step on` raw in usah.txt and usah_casebook.txt gave 4 hits, including 627 Sit. 2 and 602 Sit. 2. The act sweep `stomp|stepson|steppingon|withtheir/his/herskate` flat, over NHL, PWHL 2026-27, HC, CARHA 2026, both IIHF books, both Situation Handbooks and the EIHL Casebook, found no other pricing rule.
- **IIHF and British books:** `matchpenalt` flat gave 0 in IIHF v1.1, IIHF 2026/27, the EIHL Casebook and In-House 2026-27. `kick` flat gave 0 in the EIHL Casebook and In-House.
- **Slew-foot:** `slewfoot` flat counts were NHL 12, PWHL 26-27 1 (written "Slew–footing"), USAH 10, HC 14, CARHA 2, IIHF v1.1 8, IIHF 2026/27 7, EIHL 0, In-House 0.
- **USAH bare major:** `\bmajor\b` flat gave 91 in the playing rules and 243 in the Casebook. Of those, 37 and 112 have no "game misconduct" within 90 characters. All were read, and the Casebook residue was re-read after filtering (49). Every one is a definition, coincidental or timekeeping text, a progressive count, or 615's routing into Fighting. `five[- ]minute|5[- ]minute|5:00` gave only length or time clauses. The coordinator's earlier pass found the same: 14 + 52 hits within a 160-character window, all procedural.
- **Supplementary discipline:** NHL, PWHL and IIHF 28.1 and USAH 410(a) were read. The HC and CARHA negative was searched flat with `supplementar*|notpenali[sz]ed|whetherornot…|regardlessofwhether…|afterthegame…` and raw with `incident|investigat`. Every hit was another rule.
- **Icing when shorthanded:** a Python sweep (a bounded `grep -oE` failed with ugrep "exceeds complexity limits") counted icing hits within 250 characters of shorthanded wording: HC 71/11, CARHA 27/6, IIHF v1.1 52/8, IIHF 2026/27 56/10. Only the NHL and PWHL carry the major and empty-box carve-out.

## Dimension coverage

| # | Dimension | Checked? | By whom | Notes / why out of scope |
|---|---|---|---|---|
| D1 | Rules accuracy | Yes | rules-verifier (×2), safety-reviewer (×4, rules-aware) | Every changed rules unit in all four files; greps recorded above |
| D2 | Rules travelling without exceptions | Yes | rules-verifier, safety-reviewer | IIHF 49.3 discretion ("can"); USAH 624(b)(1) levels; NHL/PWHL empty-box carve-out; HC 7.1(c) "not otherwise covered" limb noted, not voiced before or after |
| D3 | Rule-set divergence | Yes | rules-verifier | Six books plus In-House, the EIHL Casebook and EIH R&R for the neck guard; the HC/CARHA goalie stick clear caught a false closed list |
| D4 | Citation integrity | Yes, partial | rules-verifier, facts-reviewer | Rule numbers re-verified (HC 7.1 definition vs 7.1(c) corrected). No URLs or Sources entries changed |
| D5 | Provenance | Out of scope | — | No new source, quotation source or Sources entry. The IIHF URL work is research only and became a plan row |
| D6 | Negative existence claims | Yes | content-reviewer, rules-verifier | "USAH attaches no bare major to a foul" attacked by two act sweeps; "no IIHF match penalty" re-grepped; HC/CARHA "no act-on-unpenalised power" re-swept |
| D7 | The cardinal rule | Yes | content-reviewer | The long clear, "never reach up into a hit" and "treat avoiding all three as your job alone" are craft, not presented as law |
| D8 | Numeric ownership | Yes | content-reviewer | No numeric owner figures changed; word and character counts measured per layer |
| D9 | The summary layer | Yes | content-reviewer, safety-reviewer | Layer tests for every cut limb; no layer still assumes the old wording; Overview duplicates of KF and KT4 removed; no KF/Overview/KT/facts layer grew |
| D10 | The key-facts layer | Yes | facts-reviewer, safety-reviewer | bcb :1170–:1173 changed; traceability, labels, caps, omissions; the push-off and goalie-clear limbs are carried |
| D11 | Reader safety | Yes | safety-reviewer (×4) | Two majors found and fixed: the special_teams accidental over-the-glass limb, and the bcb skate-on-a-downed-player gap |
| D12 | Read-aloud integrity | Yes | safety-reviewer, content-reviewer | SSML renders read by words. "Sit. 2" is voiced "Situation two"; "all three" resolves in chunk 004; the end-of-list CARHA bracket was fixed |
| D13 | Folklore | Out of scope | — | No historical, cultural or anecdotal claim is added or changed |
| D14 | Structure, style, terminology, cross-links | Yes | content-reviewer | NN6 holds; British English; the new anchor resolves; "IHUK" removed from the rules_primer Overview |
| D15 | The rendered site | Yes | site-reviewer (×2), diagram-reviewer (×4) | Drills at 320/400/768/1440 in both themes; faceoff and scan diagrams; four content pages for warn-inline; desktop width cap verified |

## Gates
- After the last edit: `check_links --quiet` 0, `check_facts` 0, `check_absolutes` 0, `check_geometry` 0, `check_secrets` 0, `check_counts` 0 (figures match).
- `check_marker_pairs`: 0 lost markers in all four files. Its one SPLIT HALF candidate (rules_primer :41) is a false positive, because HEAD's :41 had no marker.
- `check_callout_flow --bare`: 0.
- Full `npm run build` (absolute binary): exit 0, `check-links` clean. It was re-run after the gate-repair round, launched after the last content edit (special_teams at 11:12:20), and finished at 11:13:55 (`dist/sw.js`).
- All of the above were re-run after the final content edit: links 0, facts 0, absolutes 0, geometry 0, secrets 0, counts match. `check_marker_pairs` reports 0 lost and 0 split halves, and `check_callout_flow --bare` reports 0.

## IIHF URL: research only, no content change
- The whole `blob.iihf.com` host is NXDOMAIN, and iihf.com is a rebuild holding page.
- 123 citations are dead, not 49.
- The 2025/26 Wayback capture is byte-identical to the 28 Aug fetch.
- The archive wave is a plan row.

## Accepted and left
- The figure-of-8 drill is 968 px tall at desktop width, 124 px over a 900 px screen. It is a three-row figure.
- bcb Key focus: the neck-injury bullet is plain bold while the first bullet carries amber. The site reviewer noted it and it was not judged a defect.
- New plan rows:
  - rink diagram role labels at about 7.8 px at 320 px;
  - three drill near-touches;
  - the IIHF archive wave.

## What this method could not have found
- **Android fonts:** several drill margins are 3–5 CSS px, judged on macOS system-ui. Android Roboto is untested.
- **Unread rules:** a rule pricing the same act in wording no sweep tried. Every negative here is lexical.
- **Unopened layers:** body sections of these four documents that no reviewer opened and that may have been written assuming an Overview sentence now gone. The layer tests covered only the limbs that were cut or moved.
- **New readers:** whether a reader who does not know the alignment assigns the now-unlabelled tie-up arrows correctly.
- **Listening:** no human listening pass; the spoken checks are SSML reads only.
