# W646 (first half): the www.iihf.com citations, and the goaltender butterfly slide they exposed

**Date:** 3 December 2026. **Written after the last edit to every file in this commit**, once every agent had finished. The final build (site/dist 19:52) is newer than every content file (newest 19:51).

## Owner direction
- **"please keep going"** (3 Dec 2026) was the instruction to work the plan loop.
- **This half is the §6 row** "www.iihf.com citations now redirect to the holding page".
- **It ran beside the bigger-triangle study.** That study works only in scratch and ships nothing here.

## Method
- **A source-verifier re-tested the row, reporting only.** It found two things:
  - The counts hold: 24 citing sites, 8 unique URLs, 17 files.
  - The description does not:
    - every www.iihf.com URL, including `/`, now answers HTTP 429 with a "Vercel Security Checkpoint" bot challenge, not the 1 December redirect;
    - W639 had already archived the statichub page and two of the three associations sites.
- **Three authors worked on disjoint files:**
  - (A) the 11 new_rule_book sites, time_and_space and getting_started;
  - (B) goaltender.md;
  - (C) skating.md.
- **The coordinator owned:**
  - `project/verification/link_baseline.tsv`;
  - two new sources on disk, registered in `scripts/fetch_sources.sh` and `sources/README.md`;
  - the plan.
- **Reviewers were fresh agents, never the authors:**
  - a content-reviewer;
  - a source-verifier;
  - a safety-reviewer;
  - a second content-reviewer on the revised text.

  Their findings went back to the authors, so no author reviewed its own repair.

## What changed

### Archived copies (house form from W639: `[Title](original) ([archived copy](web.archive.org/web/<ts>/original))`)
| Page | Capture | Sites |
|---|---|---|
| new_rule_book_for_global_game | 20260302032717 | 12: language_and_glossary, on_ice_communication, rink_map, rules_primer, time_and_space, defender, goaltender, breakouts, defensive_zone_coverage, faceoffs, forechecking_systems, special_teams |
| a_matter_of_feet_and_inches | 20250708050404 | time_and_space |
| /en/associations | 20261031123030 | getting_started (trailer and :610) |
| /en/coaching/19519/butterfly-slide | 20260714083337 (the only capture) | goaltender |

Each capture was fetched by the first source-verifier, then again by the author and by the reviewing source-verifier. All carry what the corpus credits to them: both new_rule_book quotations verbatim, the Beijing sentence, and 84 associations (61 full, 23 associate).

### Wording
- **time_and_space.md :599:** "the IIHF's own tournament report says so" → "an IIHF article says so". The source is a bylined feature (Andy Potts, 25 Mar 2022).
- **getting_started.md :610**, a voiced table row:
  - "84 associations, each linked to its own national body" was inexact: the 84 links go to IIHF profile pages, and those link the national body.
  - The first fix said the page was "offline for now", which was unverified because a bot challenge is not proof the page is dead. The content-reviewer caught it.
  - Final text: "The IIHF's 84 member associations, each with a page linking its national body (archived copy if the live page fails)". It is 199 characters against the table's 200-character cap, so the table is still read aloud. **`check_tables --near` lists it with 1 character of headroom.**
- **skating.md :878 and :1064:**
  - The three IIHF drills (19530, 19527, 19545) have no Wayback capture. The CDX lookups were empty, and a 19519 control query returned a row.
  - The note no longer tells the reader to "use those three". It sends them to USA Hockey Goaltending and Hockey Alberta's Goaltender Guide, and says the Guide is the one that covers post play.
  - The IIHF mention and its links stay (non-negotiable 3). A short note says they could not be reached when last checked and no archived copy was found.
  - The trailer had said USA Hockey teaches post play; its two cited pages do not. It also described the IIHF series in the present tense, though the content was last read in September 2026.
  - The two USA Hockey quotations now mark the lowered capital as "[s]ide".
  - Neither passage is voiced.

### goaltender.md: the butterfly slide (body :251, :258, :268; facts :261–262; trailer)
- **The defect, found because its only cited source was checked:**
  - The section merged two moves: a slide started from stance, and a slide started from the knees after a save.
  - It credited the from-the-knees mechanics to an IIHF drill that starts "from basic stance".
  - It added an unsourced gloss ("backside push … names the mechanic rather than the move").
  - Its push cue, "off the heel", rested only on Wikipedia. Both coaching manuals that give a cue say the toe or the front of the blade.
- **Now:**
  - The **butterfly slide** starts from stance: drop your lead knee and push from the other leg, for a cross-crease pass. Sources: IIHF, Hockey Canada NCCP Goaltending 1 p. 12, BVHS, Hockey Alberta p. 8.
  - The **power slide** starts from the butterfly, usually after a save. Hockey Alberta calls it the backside push: bring the back leg under you and push off the front half of the blade (p. 9).
  - **Both:** the lead leg seals the ice and the push leg comes down to bring the knees together (HC p. 13).
  - **The T-push sentence** "first motion of a two-pad slide" named an undefined third move. It now says the same push is how a butterfly slide begins (Korn, BVHS).
  - **The heel cue** is attributed to Wikipedia once, in the trailer, with the manuals' disagreement stated. Nothing was deleted for being unsourced.
- **Facts lines :261–262** were reworded at equal or shorter length; no summary layer grew.
- **The repeated "head and hands level … five-hole" clause** was cut from the bullet. In the audio it had been voiced three times in about 40 seconds; the body and the facts line still carry it.

### Sources and records (coordinator)
- **New on disk:**
  - `sources/hc_goaltending1.pdf/.txt`: Hockey Canada NCCP Goaltending 1, v1.0 2020, hosted by Hockey Saskatchewan;
  - `sources/ha_goaltender_guide.pdf/.txt`: Hockey Alberta Goaltender Guide 2019.
  - Both are registered in `fetch_sources.sh` and `sources/README.md`. sources/ is gitignored except the README.
- **`link_baseline.tsv`:**
  - the 8 www.iihf.com rows now record the 429 challenge, as "unreachable to robots, not proven dead";
  - archive rows were added for every capture now cited.
- **`sources/README.md`** gained a dated note under the 1 December "holding page" paragraph.

## Reviews (each a fresh agent, never the author)
| Reviewer | Scope | Result |
|---|---|---|
| source-verifier (study) | census, live fetch, CDX, claim against capture | Counts hold. Live status is a 429 challenge, not a redirect. Butterfly slide only partly supported; three drills uncaptured |
| content-reviewer | the whole diff; goaltender slides; skating; time_and_space; getting_started; voiced chunks | 0 critical, 0 major. M1 ("offline", voiced) and M2 ("two-pad slide") acted on. M3–M5 too subtle |
| source-verifier | every archive link, the new HC citation, BVHS, Wikipedia, USA Hockey, Hockey Alberta | 10 of 10 quotations located. Acted on: the heel cue resting on Wikipedia alone; "offline"; the present-tense IIHF claim in skating's trailer |
| safety-reviewer | goaltender slide rewrite against HEAD | Nothing at any severity. The hip-load warning (facts :310, body :318, CM :1684) still names slides |
| content-reviewer (second pass) | the revised goaltender and skating text | 0 critical, 0 major. Acted on three minors: the triple restatement, "lead knee", and the skating note's qualifiers |

## Gates (on the final build, after the last edit)
- **Build:** `npm run build` (absolute binary) exits 0; check-links clean.
- **Checkers:** check_links 0, check_facts 0, check_absolutes 0, check_geometry 0, check_secrets 0, check_counts 0.
- **check-arrivals:** 0 hard, 8 advisory, unchanged.
- **check_marker_pairs:** 0 lost.
- **Diagrams:** no diagram spec changed.

## Dimension coverage
| # | Dimension | Checked? | By whom | Notes |
|---|---|---|---|---|
| D1–D3 | Rules | Out of scope | — | No rule claim changed |
| D4–D5 | Citations, provenance | Yes | source-verifier ×2 | Every new or changed citation fetched and located |
| D6 | Negative existence | Yes | source-verifier ×2, content-reviewer | "No archived copy was found" re-tested with a positive control |
| D7 | Cardinal rule | Yes | content-reviewer | "Use your coach's cue" was removed along with the heel limb. The slides are taught as named moves from named sources |
| D8 | Numeric ownership | Yes | content-reviewer | 84/61/23 against the capture |
| D9 | Summary layer | Yes | content-reviewer | No layer carries the old merged move; none grew |
| D10 | Facts layer | Yes | content-reviewer, safety-reviewer | :261–262 voiced alone |
| D11 | Reader safety | Yes | safety-reviewer | Goaltending technique at speed |
| D12 | Read-aloud | Yes | content-reviewers | goaltender chunks 012–013, time_and_space 039, getting_started 042 |
| D13 | Folklore | Out of scope | — | None |
| D14 | Terminology, cross-links | Yes | content-reviewers | Slide names corpus-wide: no other carrier |
| D15 | Rendered site | Out of scope | — | Text-only changes inside existing bullets, trailers and one table cell. Not browsed |

## What this method could not have found
- **Whether www.iihf.com serves a human browser.** Every check used a robot client. The four W639 sites that say the pages "began redirecting to a holding page" may go stale when the new site launches (plan row §6).
- **What the three uncaptured drills said.** The only evidence is a September baseline note with no quotation.
- **On-ice correctness of the slide cues.** Every mechanic is carried by a source. Whether "front half of the blade" and BVHS's non-literal toe cue describe one push needs a goalie coach, not text.
- **Which knee is the "lead"** is not defined by either source or by the file.
- **The rendered page (D15)** was not looked at in a browser.
