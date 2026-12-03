/**
 * Diagrams for content/systems/zone_entries.md.
 *
 * The section is the source of truth. Every player and every route below is one
 * its prose describes; where the prose hedges, the caption hedges.
 *
 * TWO CONVENTIONS THIS FILE COMMITS TO, BOTH DELIBERATE:
 *
 * 1. A ZONE ENTRY CROSSES THE BLUE LINE, so nothing here is cropped at it.
 *    `half: true` frames centre red line to end boards — the whole attacking zone
 *    plus 25 ft of neutral zone, which is enough run-up to show an approach. Only
 *    the flip over a trap uses `half: false`, because a flip is released from your
 *    own end of the neutral zone and there is no honest way to draw the three-man
 *    wall it goes over without the far half of the sheet.
 *
 * 2. A DUMPED PUCK IS DRAWN WITH THE KEY'S "PASSING" SYMBOL — dashed line,
 *    arrowhead. The published key (see the header of scripts/lib/rink.mjs) has
 *    exactly two symbols for a puck travelling without a stick on it: "Passing"
 *    (dashed) and "Shooting" (double line). The section says "fire", "shoot" and
 *    "lift" of the various dump-ins, but the double line reads as a shot at the
 *    net and would teach the wrong thing five times over. Dashed is used for every
 *    puck that leaves a stick and is not a shot at goal, in all five dump-in
 *    diagrams, so the line style has one meaning across the set. This is a choice
 *    between two published symbols, not an invented one — but it is a choice, and
 *    it is recorded here so a reviewer can overturn it in one place.
 *
 * WHAT IS DELIBERATELY NOT DRAWN, so its absence is not read as an oversight:
 *
 *  - The finish of a forechecker's angle (section 8, "Angle, don't chase").
 *    site/src/diagrams/forechecking_systems.mjs already declined to draw this and
 *    records two failed attempts at it; angling is movement over time and a still
 *    frame asserts a finishing direction it cannot justify. The chase routes here
 *    all stop short and up-wall of the retriever for the same reason.
 *  - Any route that finishes into a player facing the boards. A check from behind
 *    is a major plus an automatic game misconduct and the corpus treats it as a
 *    safety matter, so no opposition player in this file has an own-team route
 *    ending behind them.
 *  - The trapezoid's dimensions. The renderer paints it from src/data/rink.json,
 *    which takes Rule 1.8 and is checked against
 *    content/foundation/rink_map.md by scripts/check_geometry.py.
 *    Nothing in this file restates those figures, and no caption carries a number
 *    for them — that document spends four paragraphs on why the commonly-quoted
 *    ones are stale.
 */

// A caption clause that appears in more than one diagram is imported, never
// retyped. The shoulder clause below was missing from this caption entirely; the
// census that found it, and why it is owed wherever the posture is prescribed, are
// in wall_contact_clauses.mjs.
import { SHOULDER_NOT_THE_SURFACE } from './wall_contact_clauses.mjs';

// ---------------------------------------------------------------------------
// 1. Three lanes, and the carrier last to the line — section 4.
// ---------------------------------------------------------------------------

// The two wide players are ON THE BLUE LINE -- on its twelve inches of paint, and NOT
// `on the paint`, which language_and_glossary.md (Glossary, "The paint") and rink_map.md
// (§"The crease / the paint") own for the CREASE. The section wants
// them "at the line, at speed, onside, before the puck gets there", and the puck below
// has not crossed, so the picture is legal as drawn under every book in the document.
const WIDE_R = { at: 'blue-line', dy: 31 };            // (25, 31)
const WIDE_L = { at: 'blue-line', dy: -31 };           // (25, -31)
// "Half a stride to a full stride behind" — a stride is on the order of six or
// seven feet, so seven feet back of the line while the wingers are on it.
const LAST_MAN = { at: 'blue-line', dx: -7 };          // (18, 0)

const threeLanes = {
  id: 'entry-three-lanes',
  title: 'Three lanes at the line',
  owner: 'content/systems/zone_entries.md',
  half: true,
  // W640 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  // ⚠️ THIS CAPTION SAYS `on the blue line` AND MUST NOT GO BACK TO `on the paint`.
  // It once read `already on the paint at speed`, meaning the blue line's twelve inches.
  // `The paint` is an owned term: language_and_glossary.md's Glossary entry "The paint" defines it as the
  // light-blue CREASE, and most captions in this corpus use it that way — grep the
  // caption strings rather than trusting a count written here, which goes stale.
  // Voiced alone, and BORROWED into how_to_watch_hockey.md, which defines nothing, the
  // old wording told a listener that two wingers arriving at speed stand in the goal
  // crease, sixty-four feet away. `entry-trail-skate-drag` lower in this file carries the
  // same repair, and its comment records the finding still open against the section.
  // (Comment sits ABOVE `caption:`, outside the string run: a `//` line inside an
  // 'a' + 'b' concatenation used to blind check_caption_negations.py to the tail.)
  //
  // ⚠️ AND IT MUST NOT GO BACK TO GIVING THE PUCK AS THE GROUND FOR BEING ONSIDE.
  // It read "they are onside because it has not completely crossed", and before that
  // "onside here because the puck has not yet completely crossed". Both state the
  // WRONG TEST. Verified against four books this session:
  //   - NHL 83.1, sources/nhl_rules.txt:8811 — "The position of the player's skates and
  //     not that of his stick shall be the determining factor in all instances"; :8814 —
  //     "on-side when either of his skates are in contact with the blue line, or on his
  //     own side of the line, AT THE INSTANT the puck completely crosses the leading edge".
  //   - Hockey Canada 6.11 Note 1, sources/hc_layout.txt:4217-4220 — "NOT off-side when any
  //     part of either of their skates are in physical contact with, or on their own side of
  //     the line at the instant the puck completely crosses".
  //   - USA Hockey 630(a), sources/usah.txt:4660-4690 — skates AND puck are both named
  //     "determining factors", and the Note fixes the moment: the determination "will only
  //     take place at the moment the puck has completely crossed the determining edge";
  //     :4689 — "A player only needs to have skate contact with one skate with the blue
  //     line to be considered 'onside.'"
  // ⚠️ DECISIVE, sources/hc_layout.txt:4277-4279, HC 6.11(a) Interpretation 4: "A player has
  //   both skates over the blue-line, but the puck is still on the blue-line. POTENTIAL
  //   OFF-SIDE, but not until the puck completely crosses." A puck that has not crossed does
  //   not confer onside status — it leaves the question unasked. Interpretation 1 (:4268-4270)
  //   decides the drawn case on the other ground: one skate on the line, one over, ON-SIDE.
  // So the SKATES are the ground and the puck's complete crossing is the CLOCK, and the
  // caption now says which does which. The host prose the diagram is borrowed into,
  // content/off-the-ice/how_to_watch_hockey.md:226, already says exactly this — "which is
  // the stronger reason of the two" — and the caption used to disagree with the paragraph
  // it sits two lines under.
  // ⚠️ AND `it` HAD TWO REFERENTS IN ONE VOICED SENTENCE — the blue line, then the puck —
  // with the nearer antecedent making the second read as "the blue line has not completely
  // crossed". Every pronoun in the rule sentence is now a noun.
  // The airborne-skate divergence is deliberately NOT restated here: `entry-trail-skate-drag`
  // lower in this file carries it with every book on the shelf named, and so does the host
  // paragraph. (This line said "the two books named" until 26 September 2026, which described
  // that caption's own defect — it named two of six — rather than what it should carry.)
  caption:
    'Drawn at the instant the two wide players are already on the blue line at speed and the ' +
    'puck is still a stride short of the line — that order is the point. They are onside ' +
    'because a skate is still on the line. Both the skates and the puck are in the test, and ' +
    'they do different jobs: the skates decide, and the puck completely crossing fixes the ' +
    'instant at which they are read. So a player with both skates fully over the line when ' +
    'the puck crosses is offside however far behind them the puck was, and a skate on or ' +
    'behind the line keeps you onside whatever the puck does — which is what the trail-skate ' +
    'drag is for. Which of the three carries, and whether the lanes cross at all, is a ' +
    'coaching choice.',

  describe:
    'The attacking half of the rink, opposition net at the right. Three own forwards approach ' +
    'the blue line in three lanes: one wide near each side wall, level with the line, and one ' +
    'in the middle seven feet short of it with the puck. Two opposition defencemen are inside ' +
    'the zone, backing in, roughly between the faceoff dots, with their goalie in the ' +
    'crease. Three routes: each wide player continues into the zone down their own lane, and ' +
    'the carrier carries the puck across the line through the middle.',

  players: [
    // Opposition. Two defencemen backing in — the document's own defensive summary
    // has them "roughly between the faceoff dots" (the dots are at y +-22, so
    // between them is |y| < 22). They are drawn without routes and without a
    // system label, because which structure a defence uses at the line is a
    // coaching choice the section is explicit about.
    { id: 'G', team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'blue-line', dx: 15, dy: 12 } },   // (40, 12)
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'blue-line', dx: 15, dy: -12 } },  // (40, -12)

    // Own team. The frozen shape is the lesson: two on the line, one behind it.
    { id: 'F', pos: 'F', at: WIDE_R,   label: 'wide lane, at the line', labelHint: [0, 7] },
    { id: 'F', pos: 'F', at: WIDE_L,   label: 'wide lane, at the line' },
    { id: 'F', pos: 'F', at: LAST_MAN, label: 'carrier, a stride behind', labelHint: [0, -11], labelWrap: true },
  ],

  // Not numbered. Numbering would assert an order between the two wide players,
  // and the section wants all three crossing "within about a second of each
  // other" — the order that matters is carried by where the glyphs are, not by
  // the arrows.
  routes: [
    { from: WIDE_R, to: { at: 'top-of-circle:right', dx: -4, dy: 6 }, kind: 'skate' },  // (50, 28)
    { from: WIDE_L, to: { at: 'top-of-circle:left', dx: -4, dy: -6 }, kind: 'skate' },  // (50, -28)
    // Long enough to read as a carry rather than a wiggle: at 14 ft the wave
    // rendered as a single squiggle with the arrowhead almost on the glyph.
    // It stops well short of both defencemen (they are at (40, +-12)).
    { from: LAST_MAN, to: { at: 'blue-line', dx: 12 }, kind: 'carry' },                 // (37, 0)
  ],

  // Behind the line and to one side of the carrier. It must not have crossed:
  // the two wide players' legality depends on it.
  puck: { at: 'blue-line', dx: -3, dy: 3 },   // (22, 3)
};

// ---------------------------------------------------------------------------
// 2. The wide entry — section 3.
// ---------------------------------------------------------------------------

const WIDE_CARRIER = { at: 'blue-line', dx: 8, dy: 36 };   // (33, 36) — just inside
                                                           // the line, on the wall
const NET_DRIVER = { at: 'high-slot', dx: -10, dy: 4 };    // (59, 4)

const wideEntry = {
  id: 'entry-wide',
  title: 'The wide entry',
  owner: 'content/systems/zone_entries.md',
  half: true,
  // W640 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  caption:
    // SHORTENED 22 October 2026 (owner: shorter is better), from 1,964 chars. The only host is
    // content/systems/zone_entries.md, and the caption is voiced in chunk 026 between that
    // section's facts block (chunk 025) and its body (chunks 027-028), which voice in full: the
    // per-book crease-line split (facts Rule line; body "Why stay off the red line too"), the
    // Heads Up Hockey / Introduction To Body Contact quotations, the 69.3/69.4 goal-voiding test
    // and the per-book penalties. So CUT here: the CREASE_LINE_IS_THE_CREASE and REFEREE_JUDGEMENT
    // imports (the structural-reading claim they hedged is gone with them), the "box-out" scope
    // limb (body: "every level and under every book, checking or not") and the 69.4 tariff.
    // KEPT, because this is the one layer voiced with no surrounding text: the paint and red-line
    // instruction, the posture ⚠️ limb with its walking-speed clause, and the in-crease contact
    // limb -- the permissive-risk case is a screener OUTSIDE the crease touching a goalie IN it,
    // and 69.3 keys on where the GOALIE is (nhl_rules_layout.txt, 69.3: "while the goalkeeper is
    // in his goal crease"). Walking speed re-read this session: sources/huh.txt:224-229.
    // 69.7 SCOPE added 22 October 2026: "incidental or not" alone told an NHL/IIHF/PWHL reader
    // that rebound contact kills the goal; NHL and IIHF 69.7 and PWHL 71.7 allow incidental
    // contact "in a rebound situation" (re-read in nhl_rules_layout.txt, iihf_rules_2026-27.txt,
    // pwhl_rules.txt). Books named, no "only": Hockey Canada 8.5(a) Interpretation 1, CARHA,
    // USA Hockey and the EIHL write no such exception, and the host's next chunk (027) says so.
    // ✂️ W464, 18 November 2026 (184 words before). Cut only what the host voices in
    // adjacent chunks 024/026 (facts block, and the bullets straight after this caption): "every stride toward the boards..." (the
    // "Why it works" bullet), "It needs both supports drawn here" (the "What you need" bullet)
    // and the long paint sentence ("Where the net drive stops: at the edge
    // of the blue paint, off the red line around it, short of the goalie. Screen from there.").
    // The goalie-contact sentences and the whole posture tail are untouched, word for word.
    // W602 (21 Nov 2026), caption-echo cut: "The carrier goes outside the defenceman to the goal
    // line or below, so the defender has to turn" went; the one-sentence paragraph directly above
    // the marker and the "Why the wide entry works" bullet after it say both halves.
    'A wide entry; no contact is drawn. The net drive stops at the edge of the blue paint, off its ' +
    'red line: screen from there. ' +
    // W375, 16 November 2026: the goalie-contact sentences moved AHEAD of the glyph, no word
    // changed. A caption's amber runs from its glyph to the END (captionNodes() in
    // remark-corpus.mjs), so with the posture sentences first the goal-voiding text was amber
    // too (557 of 940 chars, 59.1% of a 400px window). The amber is now the neck-injury
    // instruction alone, and it still ends the caption.
    'The drive is not a licence to ' +
    'hit the goalie: it is where the goalie is, not where you are, that decides. Contact you ' +
    'start with a goalie in the crease voids the goal, incidental or not, though the NHL, IIHF ' +
    'and PWHL allow incidental contact in a rebound scramble. A goalie out of the crease is not ' +
    'fair game either. ' +
    // W464b: the two explanatory sentences moved AHEAD of the glyph so the amber is the
    // instruction alone. "every level" stays attached to the instruction, not to the injury.
    'A head-first hit on a post is the same neck injury as one on the boards, and can happen at ' +
    'walking speed, checking or not. ' +
    '⚠️ At every level, arrive head up, chin off your chest: never meet a goal post head first, ' +
    'and never duck.',

  describe:
    'The attacking half of the rink, opposition net at the right. An own forward has just ' +
    'crossed the blue line wide on the top wall with the puck, outside an opposition ' +
    'defenceman who is inside the carrier. A curved route carries the puck down the boards to the goal ' +
    'line. A second own forward drives from the high slot to the front of the net, stopping ' +
    'short of the crease. A third own forward waits high on the far side for the back-door or ' +
    'point option. A second opposition defenceman stands in front of their own net and the ' +
    'goalie is in the crease. The beaten defenceman is drawn with no route, because the ' +
    'route they would have to skate finishes at a player travelling along the wall and that is a ' +
    'shape that is not drawn here.',

  players: [
    { id: 'G',  team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    // The defenceman being beaten: inside the carrier and level with him, which is
    // what "outside the defenceman" means.
    { id: 'D',  team: 'opp', pos: 'D', at: { at: 'blue-line', dx: 12, dy: 27 },  // (37, 27)
      label: 'has to turn and skate', labelHint: [0, -9] },
    // The partner. Two opposition defencemen is not decoration — the section's own
    // failure case is arriving "alone below the goal line with three defenders
    // between you and the net", and a wide entry drawn against one defender would
    // be a different situation entirely.
    { id: 'D',  team: 'opp', pos: 'D', at: { at: 'slot', dx: 2, dy: 5 } },       // (78, 5)

    // Short label on purpose. The placer works in rink feet and a long one
    // anchored this close to the left edge of the frame has no legal box near its
    // own player, so it gets thrown across the ice on a leader line.
    { id: 'F',  pos: 'F', at: WIDE_CARRIER, label: 'goes outside', labelHint: [-18, -3] },
    { id: 'F',  pos: 'F', at: NET_DRIVER,   label: 'driving the net', labelHint: [-21, -3] },
    // "A third player high for the back-door or point option" — the section's own
    // words, and one player genuinely offering either, so the label says both.
    { id: 'F',  pos: 'F', at: { at: 'top-of-circle:left', dy: 8 },               // (54, -14)
      // labelHint (W640): below him on a short leader, under the faceoff dot rather than
      // across it, which is what the 3 Nov label audit asked for; the words still cross the arc.
      label: 'high: back-door or point', labelHint: [-2, -12] },
  ],

  routes: [
    // Bowed toward the boards so the carry hugs the wall rather than cutting
    // across the top of the circle, which would be a different entry.
    { from: WIDE_CARRIER, to: { at: 'goal-line', dy: 29 }, kind: 'carry', bow: 6 },  // (89, 29)
    // Stops in front of the net and short of the crease. The renderer's rule and
    // the corpus's: a route may not run through the crease or across the goal mouth.
    //
    // MEASURED, against src/data/rink.json at commit b9ed6b7,
    // sha256 d441c7942e1ed27c1a55c1d6261c1232fe1eadd97cf79f3c2e8d4aa871b06579 — the
    // arithmetic below is only true of THAT table, and a nudge to `crease` or `slot`
    // moves it with no diff touching this file. Tip (78, -5); the opposition
    // goaltender's anchor (86 - 1, 0) = (85, 0). d = 8.60 ft, terminal tangent (the
    // chord: this route has no bow) 60.9 degrees off the bearing to him, so the
    // lateral miss is 7.52 ft, well outside the 2.9 ft glyph. d is INSIDE
    // ARRIVAL.noArrow = 9.
    //
    // ⚠️ THIS USED TO READ "the closest skater arrowhead to a goaltender in the
    // corpus", and then named two CLOSER ones two clauses later. It contradicted
    // itself inside one sentence. What is true, and what carries the safety weight,
    // is that it is the closest one IN FRONT OF the goaltender. Re-measured over
    // every arrow-ended skater route in DIAGRAMS against the same table — goal line
    // at x = 89, the goaltender's anchor at (85, 0):
    //
    //    7.81  forecheck-212                  tip (91, -5)   BEHIND the goal line
    //    7.81  nz-1-2-2-containment           tip (91, -5)   BEHIND the goal line
    //    8.60  entry-wide                     tip (78, -5)   IN FRONT — this route
    //   10.05  winger-offensive-zone-patches  tip (86, -10)  beside the net
    //
    // The two at 7.81 finish behind the goal line outside the near post with the
    // frame interposed. The fourth is OUTSIDE ARRIVAL.noArrow, so check-arrivals does
    // not report it and a reader running the checker sees three, not four; it is
    // listed here so the count in this block can be reconciled with the tool's.
    //
    // check-arrivals downgrades a goaltender arrival to advisory BY DESIGN — every net
    // drive finishes near him by construction, so failing on it would forbid drawing
    // one — which means nothing mechanical will ever raise this. THE ARRIVAL INVARIANT
    // in scripts/lib/rink.mjs carries that carve-out in terms, under "SKATER, not
    // goaltender, for the build failure", so the checker and the rule it enforces agree.
    //
    // ⚠️ THE READER-FACING STATEMENT OF THE SAME CONVENTION DOES NOT CARRY THE
    // CARVE-OUT, and this route is the one place that bites. content/reading-diagrams/
    // reading_ice_hockey_diagrams.md states it flat — "A route that closes on an
    // opponent ends in the two-bar mark, not an arrowhead" — and mentions the
    // goaltender nowhere in connection with it. Read strictly, that sentence forbids
    // the arrowhead below, which the code correctly permits. THE CODE IS RIGHT AND THE
    // PROSE IS SHORT. Do not "fix" the drawing to match the page.
    //
    // The remedy the corpus uses is a caption clause. This caption imported its Rule
    // 69 wording from rule69_clauses.mjs until 22 October 2026, when it was shortened
    // and the imports dropped (see the caption's own comment); the host voices that
    // wording in full around it. Do not "fix" this by shortening the
    // route either: a drive that stops further out is a different play, and the caption
    // is where the obligation belongs, because what happens in the last few feet is
    // movement over time.
    { from: NET_DRIVER, to: { at: 'slot', dx: 2, dy: -5 }, kind: 'skate' },          // (78, -5)
  ],

  puck: { at: 'blue-line', dx: 11, dy: 33 },   // (36, 33)
};

// ---------------------------------------------------------------------------
// 3. The delay / curl-back — section 5.
// ---------------------------------------------------------------------------

// In OPEN ICE, deliberately. The section carries a safety override that outranks
// the play: "Curl in open ice, not against the wall. Never turn your back to anyone
// coming at you near the wall." A curl-back drawn against the wall would be the corpus
// teaching the behaviour it says is most associated with catastrophic spinal
// injury, so this one is in the middle third of the ice and nowhere near it.
const DELAY_AT = { at: 'blue-line', dx: -3, dy: -10 };    // (22, -10)
const DELAY_SUPPORT = { at: 'blue-line', dx: -23, dy: 18 };  // (2, 18)

const delayCurl = {
  id: 'entry-delay-curl',
  title: 'The delay and curl-back',
  owner: 'content/systems/zone_entries.md',
  half: true,
  // W640 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  // ✂️ W291, 12 November 2026 (1,033 -> 943 chars). Two hosts, rendered: zone_entries.md
  // (caption chunk 038; facts and steps in chunk 037) and time_and_space.md (caption chunk 008;
  // the play in chunk 007). Cut from the tactical lead only:
  //   "turn away from the pressure" -- zone_entries 037 "Turn away from the pressure",
  //     time_and_space 007 "turn away from the pressure".
  //   "to arrive at speed" -- zone_entries 037 "arrive at speed", time_and_space 008 "get there
  //     with speed".
  //   "that follows" (after "The re-attack").
  // The postures sentence said "turning your back to anyone coming at you" a second time, straight
  // after the glyph sentence said it; the second telling is now "a turned back". The ⚠️ sentence
  // and every posture limb are kept: time_and_space.md voices none of the posture limbs near its
  // marker.
  caption:
    // ✂️ W464, 18 November 2026 (181 words before). The tactical lead is shortened: zone_entries
    // chunk 037 voices "do not stop", "turn away from the pressure", "body between defender and
    // puck" and "one or two seconds"; time_and_space chunk 008 opens the caption's own paragraph
    // with "arriving at the line alone against two defenders, support still coming" and voices
    // "body between puck and defender" after it. The postures sentence lost only "and they are
    // not the same warning" ("Two different postures"); both limbs are still stated separately.
    // "a second or two" cut to "time" (chunk 037 voices "one or two seconds"). W464b then moved
    // the glyph off "One safety point" onto "Curl away from the wall" (see below); the W375
    // note below describes the order before that.
    'Alone at the line against two defenders, the carrier curls back toward the neutral zone ' +
    'before either can reach them, buying late support time. The re-attack is not ' +
    'drawn. ' +
    // W464b (W456 pattern): explanation first and unmarked -- why the curl is drawn in open
    // ice, and the two postures stated separately -- then the glyph before the instructions only.
    'The curl is drawn out in open ice because one safety point outranks the play, and two ' +
    'different postures injure a neck at the boards: a turned back makes the contact a hit from ' +
    'behind, and a chin tucked to the chest straightens the cervical spine. ' +
    // W375, 16 November 2026: sentence order is now postures -> safety point -> wall
    // fallback, no word changed (word multiset equal to HEAD). A caption's amber runs from its
    // glyph to the caption's END (captionNodes() in remark-corpus.mjs). With the glyph on "One
    // safety point" in the old order the amber covered all three sentences (634 of 943 chars,
    // 67.1% of a 400px window). Moving the postures sentence ahead of the glyph leaves the amber
    // on the two instructions -- never turn your back, and the wall fallback -- and keeps "So
    // if you cannot get off the boards" directly after the safety point it follows from.
    // time_and_space.md carries no other ⚠ near its marker, so "never turn your back" must
    // stay amber there.
    '⚠️ Curl away from the wall, and never turn your back to anyone coming at you. ' +
    // ⚠️ THE SECOND HALF IS NOT OPTIONAL AND IS NOT PADDING. The caption is voiced ALONE,
    // in its own <p> with a 700 ms break either side -- verified this session by rendering
    // zone_entries.md through md_to_speech.py, chunk 035 at the time (chunk 038 as of 12 Nov 2026). Ending it at "never turn your back to
    // anyone coming at you near it" leaves a reader tight to the wall a prohibition and no permitted
    // alternative, and the move that satisfies "curl away from the wall" plus "never turn your back"
    // is the one the section names as the error: turning away INTO the boards. The section
    // carries the counterweight in four other layers and this was the layer without it --
    // zone_entries.md:453 (the §5 override blockquote), :443-444 and :475-476 (both facts
    // blocks), :993 (Common Mistakes) and :1059 (Key Takeaways).
    //
    // ⚠️ THE TWO LIMBS ARE STATED SEPARATELY AND MUST STAY THAT WAY. A turned back is
    // dangerous because it makes the contact a hit from behind; a tucked chin is dangerous
    // because it straightens the cervical spine. They are different injuries with different
    // sources, and content/technique/puck_handling.md:1000 and
    // content/technique/body_contact_and_battles.md:1561 forbid joining them in terms -- "USA
    // Hockey does not say it about turning your back". The walking-speed finding belongs to the
    // head-down collision only and is deliberately NOT carried here.
    //
    // Wording taken from the owners rather than compressed. Sections named, not line
    // numbers -- the line numbers this note once carried had all moved. Re-grep before
    // trusting any of these as verbatim:
    //   "makes the contact a hit from behind" -- zone_entries.md §5 override blockquote
    //     ("Never turn your back to anyone coming at you — it makes the contact a hit
    //     from behind, in open ice as much as at the wall"; W232 dropped "near the wall",
    //     USA Hockey 608 Note reaches open ice too).
    //   "A chin tucked to the chest straightens the cervical spine"
    //     -- body_contact_and_battles.md §6 facts block ("Key:" line).
    //   "if you cannot get off the boards take the contact rather than turning away into them"
    //     -- zone_entries.md §5 facts block ("Never:" line).
    //   "skates parallel to the wall, forearm and hip into it" -- zone_entries.md facts
    //     blocks ("Technique:" lines), which also carry the shoulder clause the caption uses.
    //   "never duck" -- body_contact_and_battles.md, "never turn your back to anyone coming
    //     at you, never duck" (Key Takeaway 7).
    //
    // NO BODY-CHECKING LEVEL CAVEAT HERE, on purpose. This is how to RECEIVE contact, and
    // body_contact_and_battles.md:649 is explicit that its receiving section is to be read
    // "whatever league you play in -- unexpected contact happens in non-check hockey too".
    // Scoping it to checking leagues would tell a non-check reader the posture is not theirs.
    //
    // Glyph placement (W375): the glyph sits on the safety-point sentence, the second half
    // follows it to the END of the caption, so both instructions stay inside the amber
    // remark-corpus.mjs promotes and no tactical prose follows them. The postures sentence
    // before the glyph is plain caption text. Caption length is unchanged and still far short
    // of md_to_speech's MAX_BILLED_CHARS of 2,800, so it is voiced as one unbroken chunk and
    // neither absolute can be separated from the other by a split.
    'If you cannot get off the boards, ' +
    // COLON, not a third em dash: the shoulder clause below needs a dash PAIR around it, and
    // this sentence already opened on one, which put three em dashes in a row.
    'take the contact rather than turning away into them: skates parallel to the wall, ' +
    'forearm and hip into it — ' + SHOULDER_NOT_THE_SURFACE +
    ' — head up and chin off your chest, and never duck.',

  describe:
    'The attacking half of the rink, opposition net at the right. An own forward with the puck ' +
    'is just short of the blue line in the middle of the ice, alone against two opposition ' +
    'defencemen who are standing up inside the line. The carrier\'s route turns away from them and curls ' +
    'back toward the neutral zone in open ice, well clear of both side walls. The puck is drawn ' +
    'on the far side of the carrier from the nearest defender, which is what protecting it with your ' +
    'body means. A second own forward arrives late from behind on the other side of the ice, ' +
    'skating toward the line. The opposition goalie is in the crease.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    // Standing up at their own line, and far enough off the carrier that the two
    // glyphs do not touch: at eight feet the triangle and the circle rendered as
    // one shape and the picture read as contact.
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'blue-line', dx: 4, dy: -14 } },  // (29, -14)
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'blue-line', dx: 5, dy: 6 } },    // (30, 6)

    // labelHint (W640, review F3): left of and below him on two lines, leaderless. SG165 put the
    // label below the neutral-zone dot; at the floor size every slot that clears the dot is
    // nearer the blue-line D than him, so the words sit over the dot and the spot is knocked
    // out WHOLE under them (rink.mjs placeLabels) instead of showing as a half-covered crescent.
    { id: 'F', pos: 'F', at: DELAY_AT, label: 'turn away, don\u2019t stop', labelHint: [-10, -9.5] },
    { id: 'F', pos: 'F', at: DELAY_SUPPORT, label: 'late support, arriving' },
  ],

  routes: [
    // A U-turn away from the line and back toward the neutral zone. The bow is
    // what makes it a curl rather than a retreat: the route carries on toward the
    // line, turns, and comes back. Lengthened from 17 ft to 22 ft because at the
    // shorter length the carry wave rendered as a squiggle rather than a turn.
    { from: DELAY_AT, to: { at: 'blue-line', dx: -21, dy: 2 }, kind: 'carry', bow: -18 },  // (4, 2)
    // Stops short of the line: he is the late one, and drawing him already across
    // it would contradict the label and the section.
    { from: DELAY_SUPPORT, to: { at: 'blue-line', dx: -5, dy: 22 }, kind: 'skate' },       // (20, 22)
  ],

  // On the far side of the carrier from the nearest defender — "protecting the
  // puck with your body between defender and puck".
  puck: { at: 'blue-line', dx: -6, dy: -7 },   // (19, -7)
};

// ---------------------------------------------------------------------------
// 4-8. Dump-ins: the five types. Section 7.
//
// Five diagrams because the section's own claim is that this is "not one play. It
// is at least five, and choosing the wrong one is most of why dump-ins get a bad
// name" — so the set is the teaching, and each caption names its own type as one
// of five. Every one of them obeys the unifying rule the section states: the puck
// goes to a place a teammate is already going.
// ---------------------------------------------------------------------------

// --- 4. The hard rim -------------------------------------------------------

const RIM_CARRIER = { at: 'boards:right', dx: -36, dy: -4 };  // (33, 38.5)
// The rim's path round the boards is two arcs, not one. A single quadratic cannot
// hug a rounded rectangle's corner: bowed hard enough to reach the end boards it
// cuts across the goal mouth on the way back out. So the puck's path is drawn as
// two chained segments — the second starts exactly where the first ends — and the
// routes are numbered so the chain reads as one puck travelling, in order.
const RIM_CORNER = { at: 'corner:right', dx: 5, dy: 2 };      // (87, 36)
const RIM_ARRIVES = { at: 'corner:left', dx: 4, dy: 2 };      // (86, -32)

const hardRim = {
  id: 'dump-hard-rim',
  title: 'The hard rim',
  owner: 'content/systems/zone_entries.md',
  half: true,
  // W640 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,
  numbered: true,

  caption:
    'Rimmed round behind the net and on in the direction of play, arriving on the far side ' +
    'before the defence can rotate.',

  describe:
    'The attacking half of the rink, opposition net at the right. An own forward with the puck ' +
    'is on the top wall near the blue line, with an opposition defenceman inside them and ' +
    'slightly up-ice, stepping up. Two numbered segments trace one puck path: first along the ' +
    'top wall into the top corner, then round behind the net and out to the far corner. A ' +
    'third numbered route is an own forward skating down the far wall into that corner to meet ' +
    'it. The opposition weak-side defenceman stands in the middle of the zone, the partner who ' +
    'has to rotate, and the goalie is in the crease. No route ends on a player.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    // The defenceman stepping up: inside the carrier and up-ice of him, so the
    // pressure is from the inside, which is the read. Drawn without a route —
    // any route from here finishes pointing at the carrier, and the corpus does
    // not draw arrows that read as a collision.
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'boards:right', dx: -30, dy: -14 },   // (39, 28.5)
      label: 'stepping up, from inside', labelHint: [18, -1.5], labelWrap: true },
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'high-slot', dx: 4, dy: -12 },        // (73, -12)
      label: 'the partner, has to rotate', labelHint: [-18, -4.5] },

    // labelHint (W645, 3 Dec 2026): [-16, -9] put the two lines below-left of the carrier and
    // level with the stepping-up D, with no leader: by drawn ink the label was 0.59 ft nearer the
    // carrier than the D, so nothing but proximity tied it home. [-18, -5] lifts it level with the
    // carrier, to his left: the D is then the further glyph by more than 3 ft. Every hint from
    // [-17..-19, -3..-7] scores clean; this one is the middle of that patch.
    { id: 'F', pos: 'F', at: RIM_CARRIER, label: 'rims it, low and hard', labelHint: [-18, -5] },
    { id: 'F', pos: 'F', at: { at: 'boards:left', dx: -18, dy: 6 },                   // (51, -36.5)
      label: 'coming down the far wall', labelHint: [-18, 1.5], labelWrap: true },
  ],

  routes: [
    // 1 — along the top wall (the attackers' LEFT wall; `boards:right` and
    //     `corner:right` are mirrored keys) into the corner. Nearly straight: the wall is.
    { from: { at: 'boards:right', dx: -35, dy: -6 }, to: RIM_CORNER, kind: 'pass', bow: 1.5 },
    // 2 — round behind the net to the far corner. Bowed toward the end boards so
    //     the puck goes *behind* the net; the unbowed chord would run straight
    //     across the goal mouth, which is forbidden and would also be a different
    //     play.
    { from: RIM_CORNER, to: RIM_ARRIVES, kind: 'pass', bow: 21 },
    // 3 — the teammate the rim is for. Stops well short of where the puck arrives,
    //     so the two arrowheads do not merge into one mark in the corner.
    { from: { at: 'boards:left', dx: -18, dy: 6 }, to: { at: 'corner:left', dx: -5, dy: 1 },
      kind: 'skate' },   // (77, -33)
  ],

  puck: { at: 'boards:right', dx: -33, dy: -7 },   // (36, 35.5)
};

// --- 5. The soft area dump -------------------------------------------------

const SOFT_CARRIER = { at: 'blue-line', dx: -2, dy: -22 };   // (23, -22)
// Out on the wall. At (39, -32) the chaser's glyph sat four feet off the dump's
// own line and the dashed puck path was drawn across it.
const SOFT_CHASER = { at: 'blue-line', dx: 14, dy: -34 };    // (39, -34)

const softAreaDump = {
  id: 'dump-soft-area',
  title: 'The soft area dump',
  owner: 'content/systems/zone_entries.md',
  half: true,
  // W640 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  caption:
    // W604 (21 Nov 2026), short-caption echo: "only worth it if your chaser wins the race" CUT -- both
    // hosts carry it (zone_entries.md's "Why:" bullet and facts Never:; winger.md's soft-dump bullet).
    'A soft area dump: placed, not fired, so it stops in the corner — which is why the chaser is ' +
    'drawn already most of the way there.',

  describe:
    'The attacking half of the rink, opposition net at the right. An own forward with the puck ' +
    'is just outside the blue line on the bottom side of the ice. A dashed route places the puck into the ' +
    'bottom corner. A second own forward, already well inside the zone along the bottom wall, skates ' +
    'toward that corner and their route stops short of the puck and up-wall of it. An opposition ' +
    'defenceman is turning back from in front of their own net toward the same corner, their route ' +
    'also stopping short. The goalie is in the crease. The two arriving routes finish apart ' +
    'from one another and neither finishes behind the other player.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'faceoff-dot:left', dx: 6, dy: 8 },   // (75, -14)
      label: 'has to turn and retrieve', labelHint: [-10, 11] },

    { id: 'F', pos: 'F', at: SOFT_CARRIER, label: 'places it, does not fire it', labelHint: [-4, 9] },
    { id: 'F', pos: 'F', at: SOFT_CHASER,  label: 'chaser', labelHint: [-12, -3.5] },
  ],

  routes: [
    // Deep into the corner rather than to the corner's nominal centre: at
    // (82, -34) the puck landed on the edge of the faceoff circle and did not
    // read as "a corner" at all.
    { from: { at: 'blue-line', dx: 0, dy: -21 }, to: { at: 'corner:left', dx: 3, dy: -3 },
      kind: 'pass' },   // (85, -37)
    // Stops short of the puck and up-wall of the retriever — between him and the
    // boards escape he wants, not behind him. The section's angling instruction
    // is a separate subsection and this diagram does not attempt it.
    { from: SOFT_CHASER, to: { at: 'corner:left', dx: -14, dy: -4 }, kind: 'skate' }, // (68, -38)
    // Bowed round the back of the circle rather than cutting straight across it,
    // so this route and the dump do not run as two near-parallel lines.
    { from: { at: 'faceoff-dot:left', dx: 6, dy: 8 }, to: { at: 'corner:left', dx: -1, dy: 4 },
      kind: 'skate', bow: 6 },   // (81, -30)
  ],

  puck: { at: 'blue-line', dx: 2, dy: -20 },   // (27, -20)
};

// --- 6. The chip past a defenceman committing early ------------------------

// Spread along the ice rather than piled into the top corner. The first attempt
// put the carrier, the defenceman, the chip and the collection all inside a
// twenty-foot square against the boards; the badges stacked on the defenceman's
// glyph and the carrier's label was pushed two-thirds of the way down the rink.
const CHIP_CARRIER = { at: 'blue-line', dx: -13, dy: 29 };   // (12, 29)
const CHIP_D = { at: 'blue-line', dx: 4, dy: 26 };           // (29, 26)
const CHIP_LANDS = { at: 'blue-line', dx: 29, dy: 36 };      // (54, 36)

const chipPast = {
  id: 'dump-chip-past',
  title: 'The chip past a defenceman',
  owner: 'content/systems/zone_entries.md',
  half: true,
  // W640 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,
  numbered: true,

  caption:
    'The defenceman is stepping up to meet you at or before the line with space behind them on the wall, ' +
    'so the puck is lifted past them down the wall while you go around the other side to ' +
    // W604 (21 Nov 2026), short-caption echo: "A possession play rather than a surrender." CUT -- both hosts
    // say it (zone_entries.md's bold paragraph above the marker and facts Key:; winger.md's chip bullet).
    'collect it yourself.',

  describe:
    'The attacking half of the rink, opposition net at the right. An own forward with the puck ' +
    'comes up the wing lane along the top wall toward the blue line. An opposition defenceman is standing on ' +
    'the line in front of the carrier. Route one is the carrier changing their line, swinging inside the ' +
    'defenceman and back out to the wall behind them. Route two is the puck, chipped past the ' +
    'defenceman on the boards side and landing on the wall inside the zone, where the carrier is ' +
    'heading. The two routes separate before the defenceman and rejoin behind the defenceman. The ' +
    'defenceman is drawn with no route of their own, because every route from them finishes ' +
    'pointing at the carrier, and an arrow that reads as a collision is not drawn here. ' +
    'The opposition goalie is in the crease.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    { id: 'D', team: 'opp', pos: 'D', at: CHIP_D, label: 'committing hard and early', labelHint: [8, -15], labelWrap: true },
    { id: 'F', pos: 'F', at: CHIP_CARRIER, label: 'chips early', labelHint: [-6, -9] },
  ],

  routes: [
    // 1 — "change your line BEFORE you release so you are already accelerating
    //     around them", which is why the carrier's route is the one numbered
    //     first. Drawn as skating, not carrying: by the time it curves he has let
    //     the puck go. The bow dips well inside the defenceman — at bow -20 it
    //     cleared the base of his triangle by under four feet and read as
    //     contact — and comes back out to the wall to collect.
    { from: CHIP_CARRIER, to: { at: 'blue-line', dx: 23, dy: 30 }, kind: 'skate', bow: -22 },
    // 2 — the chip, past him on the boards side. Bowed toward the wall so it
    //     clearly clears the defenceman rather than skimming him.
    { from: { at: 'blue-line', dx: -10, dy: 30 }, to: CHIP_LANDS, kind: 'pass', bow: 4 },
    // The defenceman's own committed momentum is NOT drawn. Every route from him
    // that is long enough to see finishes within a few degrees of pointing
    // straight at the carrier, which is the shape the corpus forbids for a
    // closing route; the caption carries his momentum in words instead.
  ],

  puck: { at: 'blue-line', dx: -9, dy: 32 },   // (16, 32)
};

// --- 7. The cross-corner (north-south) dump --------------------------------

const CROSS_CARRIER = { at: 'blue-line', dx: -3, dy: 26 };   // (22, 26)
const CROSS_WINGER = { at: 'boards:left', dx: -22, dy: 4 };  // (47, -38.5)
const WEAK_SIDE_D = { at: 'faceoff-dot:left', dx: 2, dy: 14 };  // (71, -8)

const crossCorner = {
  id: 'dump-cross-corner',
  title: 'The cross-corner dump',
  owner: 'content/systems/zone_entries.md',
  half: true,
  // W640 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  caption:
    'Shot hard diagonally into the far corner, leaving the weak-side defenceman the long ' +
    'backhand retrieval drawn here. It only works if your far-side winger is already going ' +
    'there. ⚠️ A defenceman facing their own boards has their back to ' +
    'you, which is the picture the checking-from-behind rules are written about. Arrive on ' +
    'the puck, never on their back.',

  describe:
    'The attacking half of the rink, opposition net at the right. An own forward with the puck ' +
    'is just outside the blue line on the top side of the ice; a dashed route carries the puck diagonally ' +
    'across the zone into the far, bottom corner. An opposition defenceman stands on the top ' +
    'side, the one the puck is being taken away from. Their partner, on the bottom side, has a long route ' +
    'across and down toward that far corner. A second own forward is driving down the bottom wall ' +
    'and their route finishes on the wall side, up-ice of where the puck lands and clear of the ' +
    'retrieving defenceman. The goalie is in the crease.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    // labelHint (W640): above him on two lines, leaderless, clear of the dump's line.
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'top-of-circle:right', dx: 2, dy: 2 },  // (56, 24)
      label: 'best placed — taken out of it', labelHint: [-2, 9] },
    // Moved off the diagonal. At (62, -16) this triangle sat under four feet from
    // the dump's own line and rendered with the puck path drawn straight through
    // the glyph. From here, in front of his own net on the weak side, the length
    // of the retrieval is also visible, which is the point of the play.
    // W440: was "long backhand retrieval", which no hint could lift off the bottom arc of
    // the upper circle or the top of his own (W403). "long retrieval" is the section's own
    // phrase ("a long retrieval on their backhand"); the caption still says "backhand".
    // labelHint (W640, review F2): above him on two lines, on HIS side of the dump's line, so
    // neither the words nor the leader cross the puck's path; the wrapped-block gap keeps it
    // clear of "best placed" above.
    { id: 'D', team: 'opp', pos: 'D', at: WEAK_SIDE_D,     // (71, -8)
      label: 'long retrieval', labelHint: [-4, 9], labelWrap: true },

    // labelHint (W640): above him and toward the centre line, on two lines, leaderless; the
    // words touch the blue line (they cannot clear it and stay nearest him).
    { id: 'F', pos: 'F', at: CROSS_CARRIER, label: 'shoots it diagonally', labelHint: [-6, 9] },
    { id: 'F', pos: 'F', at: CROSS_WINGER,  label: 'far winger, already going', labelHint: [-2, 7.5] },
  ],

  routes: [
    { from: { at: 'blue-line', dx: -1, dy: 25 }, to: { at: 'corner:left', dx: 3, dy: -3 },
      kind: 'pass' },   // (85, -37)
    // The weak-side defenceman's retrieval, drawn because its length is the point.
    // Bowed toward the net so it does not run as a second line alongside the dump.
    // Stopped short of the corner and bowed toward the goal line, because at
    // (78, -29) its arrowhead was drawn sitting on the dump's dashed line.
    { from: WEAK_SIDE_D, to: { at: 'corner:left', dx: -2, dy: 10 }, kind: 'skate', bow: 7 },
    // The far winger arrives on the wall side and up-ice of the retriever, not
    // behind him. Finishing this route deeper than the defenceman would draw a
    // player being run at the end boards, which this corpus will not draw.
    { from: CROSS_WINGER, to: { at: 'corner:left', dx: -10, dy: -3 }, kind: 'skate' },  // (72, -37)
  ],

  puck: { at: 'blue-line', dx: 1, dy: 24 },   // (26, 24)
};

// --- 8. The flip / area dump over a trap -----------------------------------

// The only full-sheet diagram here. A 1-3-1 trap is a shape spread across the
// whole neutral zone, and the flip is released from your own end of it; cropped at
// the centre line there is no wall to go over.
//
// NOTE THE DOUBLE COLON. `resolve()` splits a location name on ':' into
// [base, side, end], so 'blue-line:far' puts "far" in the SIDE slot, where it is
// not 'left', so it silently means "right" — and the position comes back as the
// NEAR blue line with no error. The first render of this diagram had the carrier,
// the forechecker and our own goaltender all mirrored onto the attacking half,
// with our goalie sitting on top of theirs. Any position without `sided: true` in
// src/data/rink.json needs the empty middle segment: 'blue-line::far',
// 'crease::far'. Sided ones take the three-part form, 'corner:right:far'.
const FLIP_CARRIER = { at: 'blue-line::far', dx: 1, dy: 8 };   // (-24, 8)
const FLIP_LANDS = { at: 'corner:right', dx: -10, dy: -2 };    // (72, 32)
// Both runners are UNDER the flip's line, not on it. The first version put one
// at (4, 24), which is 7.2 ft from the opposition player at (0, 30) and 8.7 ft
// from the flip itself — the glyphs touched and the dashed puck path was drawn
// straight through our own forward.
//
// The figures here read "four feet from the opposition player at (0, 28) and
// seven from the flip". The opposition forward is drawn at { centre-ice, dy: 30 },
// so (0, 30); at 3.6 ft apex to 2.9 ft radius the glyphs still touch at 7.2 ft,
// which is why the placement was rejected — but neither number was the one the
// code produces, and the coordinate was wrong as well as the distance.
const FLIP_RUNNER = { at: 'centre-ice', dx: 14, dy: 8 };       // (14, 8)
const FLIP_SUPPORT = { at: 'centre-ice', dx: -4, dy: -16 };    // (-4, -16)
const TRAP_FORECHECKER = { at: 'blue-line::far', dx: -15, dy: 6 };  // (-40, 6)

const flipOverTrap = {
  id: 'dump-flip-over-trap',
  title: 'The flip over a trap',
  owner: 'content/systems/zone_entries.md',
  half: false,
  // W640 (1 Dec 2026): set for consistency with the rest of the module, but a FULL sheet is
  // already above LABEL_MIN (2.8 x 1.7 = 4.76 ft) and never wraps, so nothing here moved and
  // this diagram is byte-identical to before; its labelHint comments below are current.
  labelFloor: true,
  width: 900,

  // The shorthanded-icing scope (USA Hockey 624(b)(1) classifications; NHL 81.6 major
  // clawback) used to be carried here. It was cut rather than shortened: the caption now
  // makes no shorthanded claim at all, so there is no exemption for it to overstate, and
  // both hosts carry the scope in their own prose — zone_entries.md directly below this
  // marker, winger.md in its own shorthanded-icing paragraph. The icing sentence went with
  // it: both hosts state it in the prose beside the marker (zone_entries' "How" bullet,
  // winger's flip bullet), so the caption only says where the drawing lands the puck.
  caption:
    'The structure drawn is a neutral-zone 1-3-1, and skating into the three is the trap working. So the ' +
    'puck is lifted high, blade opened under it, to land behind their defence and short of ' +
    'the goal line. A flat diagram cannot show the height, and the height is the whole play: ' +
    'it goes over the three-player wall rather than through it.',

  describe:
    'The full sheet, own end at the left, attacking end at the right. An own forward with the ' +
    'puck is at their own blue line. One opposition forechecker pressures them. Three opposition ' +
    'players are spread across the middle of the ice at the centre red line, one near each side ' +
    'and one in the centre, and a fifth opposition player is back near their own blue line. A ' +
    'long dashed route runs from the carrier, between the players of the three-player layer, and ' +
    'lands high in the attacking zone short of the goal line. Two own forwards skate from the ' +
    'neutral zone toward that area, their routes stopping short of it. Both goalies are in ' +
    'their creases.',

  players: [
    // Their goaltender, and ours: on a full sheet, drawing one net manned and the
    // other empty would itself be a claim.
    { id: 'G', team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    { id: 'G', pos: 'G', at: { at: 'crease::far', dx: 1 } },

    // The 1-3-1 as the section describes it: "one forechecker, three players
    // across the middle and one back". The frozen shape has to be exactly that
    // count at exactly those depths, or it is not the structure it is labelled as.
    // labelHint: under its own F, as at HEAD, nudged 4 ft toward the boards. Straight under
    // the F the words reach as far as the open F beside it, so the placer's no-leader margin
    // refuses that slot and the label went up into "no route along the ice" (27 Oct 2026).
    { id: 'F', team: 'opp', pos: 'F', at: TRAP_FORECHECKER, label: 'one forechecker', labelHint: [-4, -7.5] },
    { id: 'F', team: 'opp', pos: 'F', at: { at: 'centre-ice', dy: 30 } },            // (0, 30)
    { id: 'F', team: 'opp', pos: 'F', at: { at: 'centre-ice', dx: 2 },               // (2, 0)
      label: 'three across' },
    { id: 'F', team: 'opp', pos: 'F', at: { at: 'centre-ice', dy: -30 } },           // (0, -30)
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'blue-line', dx: 7, dy: -14 },       // (32, -14)
      // labelHint: under the D, shifted 4 ft toward their goal (SG108, 27 Oct 2026). Unhinted,
      // the words sat over the blue line with the neutral-zone faceoff dot at (20, -22) just
      // left of "one", where it read as a bullet. [4, -9] cleared the blue line but left the
      // words level with the dot, 7 ft to its right, so it still read as one (SG157, 3 Nov 2026).
      // [4, -13] drops the words below the dot row: the dot now sits above and left of "one",
      // and the D gets a short leader.
      label: 'one back', labelHint: [4, -13] },

    // labelHint: off the blue line, where its leader could not be seen, and clear of the
    // neighbouring player it read as belonging to (label audit, 27 Oct 2026). Raised from
    // [-9, 12] to [-9, 17.5], whose words cleared the blue line but sat on the neutral-zone
    // dot, inside "the" (faceoff-dot census, 27 Oct 2026).
    { id: 'F', pos: 'F', at: FLIP_CARRIER, label: 'no route along the ice', labelHint: [-9, 17.5] },
    // No label (W645, 3 Dec 2026). "running underneath it" had no slot near this runner: the
    // flip's own line and both runner routes reserve the ice around him. The only hints the
    // placer accepted for the full words were on the top edge of the sheet; "runs under it" and
    // a forced two-line wrap had none within 16 ft. The
    // placer parked it at the top of the sheet on a 30 ft leader, 4.7 ft from the opposition
    // forward at (0, 30), where it read as his. The route already draws the run; zone_entries.md
    // says "run underneath it" in the bullet directly below the marker and in its facts block,
    // and the describe names both forwards skating toward the landing area.
    { id: 'F', pos: 'F', at: FLIP_RUNNER },
    { id: 'F', pos: 'F', at: FLIP_SUPPORT },
  ],

  routes: [
    // Straight, because in plan view a lofted puck is straight. The caption
    // carries the height, since the drawing cannot.
    { from: { at: 'blue-line::far', dx: 3, dy: 9 }, to: FLIP_LANDS, kind: 'pass' },
    // Both runner routes stop well short of where the puck lands. Taken all the
    // way there they finish within a couple of feet of the flip's own arrowhead,
    // and three arrowheads in one corner say nothing at all.
    { from: FLIP_RUNNER, to: { at: 'top-of-circle:right', dx: 2 }, kind: 'skate' },   // (56, 22)
    { from: FLIP_SUPPORT, to: { at: 'high-slot', dx: -11, dy: 6 }, kind: 'skate' },   // (58, 6)
  ],

  puck: { at: 'blue-line::far', dx: 5, dy: 11 },   // (-20, 11)
};

// ---------------------------------------------------------------------------
// 9. How the trapezoid shapes where you aim — section 7.
//
// The one piece of painted geometry on this page, and the one the coordinate table
// already owns. The renderer draws the trapezoid from src/data/rink.json (Rule
// 1.8); nothing here re-declares it, and the caption carries no number for it,
// because content/foundation/rink_map.md owns those figures and
// spends four paragraphs on why the commonly-quoted ones are stale.
// ---------------------------------------------------------------------------

const TRAP_CARRIER = { at: 'blue-line', dx: -2, dy: 22 };   // (23, 22)
// Out toward the wall, so the chaser's route and the dump do not run within a
// couple of feet of each other with their arrowheads side by side.
const TRAP_CHASER = { at: 'blue-line', dx: 8, dy: 34 };     // (33, 34)

const trapezoidAim = {
  id: 'dump-and-the-trapezoid',
  title: 'Dumping and the trapezoid',
  owner: 'content/systems/zone_entries.md',
  half: true,
  // W640 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  caption:
    // ✂️ W464, 18 November 2026 (151 words before): cut "so a puck dying straight behind the net
    // is exactly the help you were trying to deny them". Both hosts voice it directly above the
    // marker in the same chunk: zone_entries.md chunk 049 near-verbatim, forechecking_systems.md
    // chunk 055 ("A dump straight down the middle behind the net is a gift..."). The book list is
    // KEPT: forechecking_systems.md voices no per-book trapezoid list in an adjacent chunk.
    'Dump to the corners, not to the goalie: where a trapezoid applies, the marked area is ' +
    'the only ice behind the goal line on which they may play the puck. The NHL and the IIHF book ' +
    'mark one, with the KHL commonly said to have one too though no KHL ' +
    // W33: CARHA, PWHL and Elite League limbs added, matching zone_entries.md §7 "Where the
    // trapezoid applies". carha.txt scores 0 for trapezoid / restricted area / designated
    // area. PWHL: W629 (23 Nov 2026), the 2026-27 book deletes the old 65.2(viii) minor and
    // pwhl_rules_2026-27.txt 1.8 (:854-856) reads "There will be no designated area behind the
    // net, otherwise known as the 'trapezoid'"; 27.8 still "does not apply a restricted area".
    // Table 11 still lists "Playing puck in restricted area" against Rule 27.7, which is the
    // centre-red-line rule and writes no such minor. So "neither does the PWHL". The EIHL Casebook
    // hands every rule it does not mention to the IIHF book and never mentions this one, so
    // EIH Rule 22.3's suspension is not an Elite League answer (uk_rules.md KT7).
    // W34: the British limb read "The Elite League plays the IIHF book; elsewhere in England
    // and Wales the status is unsettled" — settled where the owner says unsettled, and it
    // scoped the attacker's planning below the Elite League. Now the owner's standard
    // (uk_rules.md KT7, rink_map.md KT10): attackers in ANY British competition plan for the
    // goalie to come out. eih_rr.txt 22.3 "not currently enforced"; 22.2 "EIH competitions";
    // eihl_casebook.txt Preamble hands unmentioned rules to the 2026-2027 IIHF book.
    'rulebook was available to check that; the USA Hockey, Hockey Canada and CARHA books mark ' +
    'none, and neither does the PWHL, so plan for a ' +
    'PWHL goalie to come out. In any British competition, plan for them to come out too: ' +
    'England Ice Hockey calls it "not currently enforced", but that rule’s scope ' +
    'and standing are unsettled. Look behind the net, ask your league, and ' +
    'where there is none, rim it hard and low instead.',

  describe:
    'The attacking half of the rink, opposition net at the right, with the goalkeeper’s ' +
    'restricted area marked behind the net by two dashed lines running from the goal line out ' +
    'to the end boards. The opposition goalie stands behind their net, inside those lines. An ' +
    'own forward with the puck is just outside the blue line on the top side of the ice; a dashed route sends ' +
    'the puck into the top corner, outside the marked area and behind the goal line. A second ' +
    'own forward skates down the top wall toward it, their route stopping short. An opposition ' +
    'defenceman is between the net and the corner, the skater who now has to go and get it. The ' +
    'goalie is drawn with no route: the diagram is about where the puck may legally be ' +
    'played, not about where they skate.',

  players: [
    // Behind his own net and inside the marked area — standing exactly where a
    // puck dumped straight behind the net would arrive, which is the contrast the
    // section draws. He is allowed to stand anywhere; the caption now carries what is
    // actually judged, which is where the puck is played, not where the goalie stands.
    // Clear of the goal frame, which runs from the goal line back to x 92.3: at
    // dx 1 the glyph overlapped the net's back rail and read as a goaltender
    // standing inside his own net.
    // Label "only inside the marked lines" dropped per owner ruling 18 Nov 2026 (W448): the
    // caption already states the rule ("the marked area is the only ice behind the goal line
    // on which they may play the puck"). Player kept; no route or puck moved.
    { id: 'G', team: 'opp', pos: 'G', at: { at: 'behind-net', dx: 2.5 } },   // (96.5, 0)
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'faceoff-dot:right', dx: 10, dy: -6 },  // (79, 16)
      label: 'has to go and get it', labelHint: [0, -9], labelWrap: true },

    { id: 'F', pos: 'F', at: TRAP_CARRIER, label: 'aims for the corner', labelHint: [0, -7.5] },
    { id: 'F', pos: 'F', at: TRAP_CHASER,  label: 'forechecker arriving' },
  ],

  routes: [
    // Into the corner, past the goal line and outside the marked lines. The
    // section: "the corners are legally out of bounds for the goaltender, and the
    // area directly behind the net is not."
    { from: { at: 'blue-line', dx: 0, dy: 23 }, to: { at: 'corner:right', dx: 8, dy: -1 },
      kind: 'pass' },   // (90, 33)
    // Stops well short of the corner, out on the wall side of the dump, and
    // up-wall of the retrieving defenceman.
    { from: TRAP_CHASER, to: { at: 'corner:right', dx: -8, dy: 4 }, kind: 'skate' },   // (74, 38)
  ],

  puck: { at: 'blue-line', dx: 3, dy: 24 },   // (28, 24)
};

// ---------------------------------------------------------------------------
// 10. Attack the outside shoulder — section 3.
//
// THE MIRROR OF THIS PLAY IS ALREADY DRAWN ELSEWHERE, and drawn deliberately as
// the other half: `show-one-shoulder-open-the-other` in time_and_space.mjs runs
// the carrier at the defenceman's INSIDE shoulder to open the boards, and its own
// caption records that "the mirror is not drawn here, but it works the same way: skate
// at the outside shoulder, the defenceman widens, and the middle opens instead."
// This is that mirror, and it is this section's play rather than that one's: the
// outside shoulder is the one nearest the boards on your side, and what opens is
// the inside lane.
//
// WHY THE DEFENCEMAN GETS A ROUTE AND THE CARRIER'S SECOND MOVE DOES NOT.
// The section's sequence is three beats — aim at the outside shoulder, the hips
// open outward, THEN cut back inside. A still frame can hold two of them. Drawing
// the cut-back as a second route means running a line from the end of the first
// one across the defenceman's body: measured, a route from the carry's tip to the
// inside lane passes 2.4 ft from his anchor, i.e. straight through him. So the
// third beat is the SHADED LANE — what opens — and the caption says what to do
// with it, which is also where the section's two other continuations live (slip
// it between his feet, or hit the middle driver), neither of which is drawn.
//
// AND HE MAY NOT BITE. The section's own counter is a defender who "refuses to
// open and stays square", in which case the outside lane is there for real. The
// picture is one instance of a defenceman who moved; the caption carries the other.
// ---------------------------------------------------------------------------

const SHOULDER_CARRIER = { at: 'blue-line', dx: -20, dy: 30 };   // (5, 30)
const SHOULDER_D       = { at: 'blue-line', dx: 7, dy: 18 };     // (32, 18)

const outsideShoulder = {
  id: 'entry-outside-shoulder',
  owner: 'content/systems/zone_entries.md',
  title: 'Attacking the outside shoulder',
  half: true,
  // W640 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  caption:
    'You threaten the lane the defender is least worried about, because covering it means opening their ' +
    'hips toward the boards — and the moment they open outward, the inside lane is available. ' +
    'That lane is shaded here; nothing marks it on the rink. The carrier\'s line stops short ' +
    'of the defender on purpose, and no contact is drawn.',

  describe:
    'The attacking half of the rink, the opposition net at the right, the attack moving left to ' +
    'right. One own player, an open circle, carries the puck up the upper side of the ice from ' +
    'near the centre line. One opposition defenceman, a solid triangle, is between the carrier and the ' +
    'blue line and about ten feet nearer the middle of the ice than the carrier is. The carrier’s ' +
    'skate-and-stickhandle route runs at that defenceman’s outer shoulder, the side nearer the ' +
    'boards, and stops about twelve feet short of the defenceman. A short plain route runs from the ' +
    'defenceman outward toward the boards, showing their hips opening that way. A shaded band ' +
    'labelled "the inside lane" fills the ice on the middle side of the defenceman, running from the blue ' +
    'line toward the tops of the faceoff circles. The opposition goalie is in their crease.',

  zones: [
    {
      // THE INSIDE LANE. Its boards-side edge is drawn level with the defenceman's
      // inside shoulder — he is at (32, 18) and a triangle's circumradius is 3.6 ft,
      // so y = 14 is one glyph off his anchor toward the middle. Its far edge is at
      // the tops of the circles only so the shading has an edge: nothing gives this
      // lane a depth, and the caption says so. Same treatment, and the same
      // disclosure, as the shaded middles in `rush-gap-and-angle`, `attack-the-seam`
      // and `show-one-shoulder-open-the-other`.
      //
      // NOT labelled "the middle" and not drawn on the faceoff-dot lines, on
      // purpose. Those four diagrams all draw a band called "the middle" between the
      // dot lines, and `check_zones.py` groups by identical label text — a fifth
      // polygon under that name, at a different width, would report as a
      // disagreement about a region the corpus has settled. This is a different
      // thing: the ice inside ONE defenceman at one instant, which is why it is
      // named for him rather than for the rink.
      points: [
        { at: 'blue-line', dy: 14 },              // (25, 14)
        { at: 'top-of-circle:right', dy: -8 },    // (54, 14)
        { at: 'top-of-circle:left', dy: 18 },     // (54, -4)
        { at: 'blue-line', dy: -4 },              // (25, -4)
      ],
      label: 'the inside lane',
      // labelDx (W640): at the floor size the bold label's left end reached the blue line,
      // drawn in the same blue, where the halo cannot separate them. Moved 1 ft toward the
      // tops of the circles -- the LABEL only; the polygon above is unchanged. (2 ft cleared
      // the line too but overran the zone's dashed right edge; 1 ft leaves ~4 CSS px of ice.)
      labelDx: 1,
    },
  ],

  players: [
    { id: 'F', pos: 'F', at: SHOULDER_CARRIER, label: 'aims at the outside shoulder' },
    { id: 'D', pos: 'D', team: 'opp', at: SHOULDER_D, label: 'hips open outward' },
    { id: 'G', pos: 'G', team: 'opp', at: { at: 'crease', dx: -1 } },
  ],

  // Not numbered. The two are cause and effect within one beat, not a sequence a
  // reader should time.
  //
  // THE CARRY. It runs on the true bearing from the carrier to a point 4 ft outboard
  // of the defenceman's anchor — his outside shoulder — and stops 12 ft short of it,
  // finishing at (20.5, 25.4). Against THE ARRIVAL INVARIANT in scripts/lib/rink.mjs:
  // the tip is 13.7 ft from the defenceman, comfortably outside the 9 ft at which
  // form (b) forbids an arrowhead, and the extended tangent misses his anchor by
  // 3.9 ft, outside the 2.9 ft of form (a). Aiming at a shoulder means missing the
  // centre by about a shoulder, so that margin is inherent to the play and not a
  // number to tune.
  //
  // ⚠️ THE CARRIER STARTS AT (5, 30), NOT (10, 28), AND THE REASON IS THE GLYPH AND
  // NOT THE HOCKEY. At the shorter start the route was 10.8 ft and rendered as a
  // single hump with the arrowhead almost on it — `entry-three-lanes` above records
  // the same failure at 14 ft and calls it "a wiggle". A `carry` is a LONG, SMOOTH
  // WAVE in the key; one hump is not that mark. At 16 ft it draws as a wave. (2, 30)
  // was tried first and put the glyph's ink within a foot of the frame's left edge.
  // The bearing and the 12 ft stand-off are unchanged, so every clearance above is
  // too — that is the point of expressing the stop-short as a distance along the
  // bearing rather than as a fixed coordinate.
  //
  // THE DEFENCEMAN'S ROUTE is 9.4 ft, outward and slightly up-ice: the hips opening
  // toward the boards. It is short because it is a weight shift and a pivot, not a
  // journey. Its arrowhead points away from the carrier, who lies behind the tip.
  routes: [
    { from: SHOULDER_CARRIER, to: { at: 'blue-line', dx: -4.5, dy: 25.4 }, kind: 'carry' },
    { from: SHOULDER_D, to: { at: 'blue-line', dx: 12, dy: 26 }, kind: 'skate' },
  ],
};

// ---------------------------------------------------------------------------
// 11. The middle drive — section 3.
//
// THE ROLES ARE THE OTHER WAY ROUND FROM `attack-the-seam`, which is why this is a
// second picture and not a copy of one. There the CARRIER drives the ice between
// two defencemen. Here the carrier is wide and a teammate WITHOUT the puck runs
// that route, which is the section's whole point: "the middle driver usually does
// not get the puck, and that is not the point."
//
// NO SHADED SEAM. `attack-the-seam` labels a band "the seam", and `check_zones.py`
// groups zone polygons by identical label — a second band under that name, drawn
// against two differently-placed defencemen, would report as a disagreement about a
// region rather than as the second instance it is. The two defencemen are drawn
// level rather than staggered here for the same reason: this diagram is not making
// a claim about how they retreat, it is making one about what the driver does to
// them.
//
// NOTHING IS DRAWN FINISHING AT THE NET. The drive stops more than twenty feet
// short of the goalmouth, which is the same limit `drive-the-net-before` states and
// for the same reason: what happens in the last few feet of a net drive is contact
// in front of a goaltender, and no diagram in this corpus teaches that.
// ---------------------------------------------------------------------------

const MD_CARRIER = { at: 'blue-line', dx: -3, dy: 30 };    // (22, 30)
const MD_DRIVER  = { at: 'blue-line', dx: -9, dy: 2 };     // (16, 2)
const MD_D_HIGH  = { at: 'blue-line', dx: 11, dy: 12 };    // (36, 12)
const MD_D_LOW   = { at: 'blue-line', dx: 11, dy: -12 };   // (36, -12)

const middleDrive = {
  id: 'entry-middle-drive',
  owner: 'content/systems/zone_entries.md',
  title: 'The middle drive',
  half: true,
  // W640 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  caption:
    // ✂️ W464, 18 November 2026 (163 words before). Cut "The skater usually does not get it; the
    // point is that a defenceman who ignores a player skating at their net gets scored on" --
    // chunk 027 voices it in the paragraph directly above the marker (caption in chunk 028). The
    // goalmouth sentence moved AHEAD of the glyph (its "And" dropped): it is a note on the
    // picture, not an instruction, and captionNodes() makes everything from the glyph to the END
    // amber. The amber is now the head-up instruction alone. No posture word changed.
    'A teammate without the puck skating hard through the seam between the two defencemen, at ' +
    'the net, while the carrier comes in wide, so neither defenceman can step up on the carrier. ' +
    'A still picture cannot show effort — read that arrow as full speed. ' +
    'Where the two defencemen are drawn is one instance and not a system: how a defence meets ' +
    'a rush is a coaching choice. ' +
    'The drive stops well short of the goalmouth here, because what happens in the last few ' +
    'feet of a net drive is contact in front of a goalie, which this picture does not teach. ' +
    '⚠️ Your head is up: this is the one route where two defencemen can both stand you up in ' +
    'open ice, and looking down at the puck as you arrive is what turns that into an injury.',

  describe:
    'The attacking half of the rink, the opposition net and goalie at the right, the attack ' +
    'moving left to right. Two opposition defencemen are drawn as solid triangles just inside ' +
    'their own blue line, level with each other and about twelve feet either side of the middle ' +
    'of the ice. Two own players are drawn as open circles. One carries the puck wide on the ' +
    'upper side, just short of the blue line, with a skate-and-stickhandle route continuing ' +
    'down the wall into the zone. The other, without the puck, is in the middle of the ice behind ' +
    'the line, with a long plain route running between the two defencemen and on toward the net, ' +
    'finishing more than twenty feet short of the goalmouth. No puck is drawn on the driver and ' +
    'nothing in the picture shows contact.',

  players: [
    { id: 'D', team: 'opp', pos: 'D', at: MD_D_HIGH },
    { id: 'D', team: 'opp', pos: 'D', at: MD_D_LOW },
    { id: 'G', team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    // labelHint: above him, a little toward the centre line, leaderless; below him the words
    // cover the neutral-zone dot (label audit, 3 Nov 2026).
    { id: 'F', pos: 'F', at: MD_CARRIER, label: 'carrier, wide', labelHint: [-4, 7] },
    { id: 'F', pos: 'F', at: MD_DRIVER,  label: 'no puck, full speed' },
  ],

  // Not numbered: the drive and the carry happen together, and numbering them would
  // say one waits for the other.
  //
  // THE DRIVE runs from (16, 2) to (62, -3) — 46 ft, between the two defencemen. It
  // passes 12.1 ft from the upper one's anchor and 11.7 ft from the lower one's, so
  // it goes through the gap rather than through a body, and both of them lie BEHIND
  // its tip, which is what THE ARRIVAL INVARIANT in scripts/lib/rink.mjs scopes its
  // arrowhead rule to. The tip is 24 ft from the goaltender and 23 ft from the
  // goalmouth.
  //
  // THE CARRY is 20 ft: long enough to draw as the key's LONG, SMOOTH WAVE rather
  // than as one hump with an arrowhead on it, which is what 12 ft rendered as and
  // what `entry-three-lanes` above calls "a wiggle". It is not longer than that
  // because the section fixes the driver's line and says nothing about where the
  // carrier goes beyond "wide"; a route running to the goal line would author the
  // wide entry this section does not describe here, and `entry-wide` above already
  // owns that play. Its tip lies well up-ice of the upper defenceman, who is behind
  // it and therefore outside the arrowhead rule's scope.
  routes: [
    { from: MD_DRIVER,  to: { at: 'blue-line', dx: 37, dy: -3 }, kind: 'skate' },
    { from: MD_CARRIER, to: { at: 'blue-line', dx: 17, dy: 33 }, kind: 'carry' },
  ],

  // On the carrier, so a reader can see who has the puck (SG95-SG100/SG157). Below him,
  // on the ice side, because his label sits above toward the boards; behind the line,
  // because the section does not place the puck's crossing and a dot on the line would.
  puck: { at: 'blue-line', dx: -2, dy: 25.5 },   // (23, 25.5)
};

// ---------------------------------------------------------------------------
// 12. The trail-skate drag — section 2.
//
// FIVE NEW DIAGRAMS FOLLOW, ADDED IN ONE PASS TO CLOSE A COVERAGE GAP: sections
// 2, 3 (one subsection), 6, 10 and 11 had no rink diagram at all despite being
// some of the most spatial material in the document. Chosen over other
// candidates in those sections for a stated reason each — see the comment
// above every diagram below. Section 1 (the Tulsky findings) is not drawn: it
// is a shot-rate argument, not a spatial one, and a rink picture would not
// teach it. Section 8's forechecking angle is not redrawn: this file's own
// header above already records two failed attempts and the reason (angling is
// movement over time). Section 9's gap-distance scale is not redrawn either:
// [Defending the Rush] owns that scale in words, and this document says so.
//
// ⚠️ GEOMETRY NOTE FOR ALL FIVE: placements below are checked BY HAND against
// site/src/data/rink.json and against the glyph radii recorded in that file's
// $comment fields (forward circle r 2.9, defenceman triangle circumradius 3.6,
// both plus stroke) — not against a live render, because this session was
// told not to run build-diagrams.mjs (the coordinator owns builds and a
// concurrent build races destructively). Every clearance noted below is an
// estimate from the coordinate table, not a measured render. Confirm with
// check_geometry.py, a rebuild and diagram-reviewer before treating any of
// this as settled.
//
// THE PLAY: you are the far-side winger, a stride ahead of the puck carrier.
// Your body, hands and stick are already across the blue line; only your
// trailing skate is still legal ice. This diagram draws the universally-legal
// version of that instant — the blade gliding ON the twelve-inch painted line,
// which is onside in every book — rather than the airborne version, which is
// legal in some of them and not others, and which cannot be drawn as a single
// frozen position without asserting a moment mid-air that a still picture
// cannot honestly place. The caption carries the book split in words instead.
//
// ⚠️ NAME THE BOOKS, NEVER COUNT THEM. This comment said "all four rulebooks"
// and "only two of them" until 26 September 2026, when the corpus's own
// population was measured at SIX and the split at 3 / 2 / 1. A lifted trail
// skate is ONSIDE under the plane test in NHL 83.1, IIHF 83.1 and PWHL 85.1
// ("If a player's skate has yet to break the 'plane' ... she is deemed to be
// on-side"); it is OFFSIDE where contact is required, under USA Hockey 630(a)
// and Hockey Canada 6.11 — whose OWN PREAMBLE, not merely an Interpretation,
// reads "Only the player's skate(s) that are in physical contact with the ice
// surface will be used in determining an off-side". CARHA is UNSETTLED: its
// 72(c) Note 1 is a disjunction ("in physical contact with, or on their own
// side of, the blue line") and it never defines "own side" as a plane, so
// assert nothing about CARHA either way. A DRAGGED, TOUCHING SKATE IS ONSIDE
// IN ALL SIX, because contact satisfies CARHA's disjunction explicitly — so
// the drawn version is universal and only the numeral was ever wrong.
// ⚠️ A count goes stale when the shelf grows; a named book does not.
//
// RULE TEXT VERIFIED THIS SESSION, grepped fresh rather than carried from the
// prose above (which was itself independently re-checked, not merely trusted):
//   sources/nhl_rules.txt:8812-8821 — "A player is off-side when both skates
//     are completely over the leading edge of the blue line... A player is
//     on-side when either of his skates are in contact with the blue line, or
//     on his own side of the line, at the instant the puck completely crosses
//     the leading edge... For the purposes of this rule, a 'skate' is to be
//     considered the blade of the skate only... If a player's skate has yet to
//     break the 'plane' prior to the puck completely crossing the leading
//     edge, he is deemed to be onside."
//   sources/iihf_rules.txt:6824-6831 (2025/26 book) — the same both-skates and
//     one-skate tests, word for word, and NO blade-only sentence in this
//     edition.
//   sources/iihf_rules_2026-27.txt:6930-6946 — the 2026/27 book, which DOES
//     add "a 'skate' is to be considered the blade of the skate only."
//   sources/nhl_rules.txt:791 — "twelve inches (12'') in width, and blue in
//     color" for the zone-dividing lines, confirming the line a trailing skate
//     may touch is a foot wide, not a mark.
//   sources/usah.txt:4664-4666 — Rule 630(a): "A player is considered
//     'offside' when the player does not have skate contact with any part of
//     the Neutral Zone or the blue line when the puck crosses the determining
//     edge of the blue line" — a contact test, not a plane test.
//   sources/hc.txt:5375-5377, 5475-5478 — Rule 6.11's "Only the player's
//     skate(s) that are in physical contact with the ice surface will be used
//     in determining an off-side," and Interpretation 3 to 6.11(a) in terms:
//     "A player has one skate above the blue-line (not touching the ice) and
//     one skate over the blue-line at the instant the puck completely crosses
//     the blue-line. OFF-SIDE."
// So: NHL and IIHF both let the trailing skate leave the ice without breaking
// the vertical plane; USA Hockey and Hockey Canada require actual contact.
// Two books of four, confirmed independently rather than carried from the
// prose above it.
// ---------------------------------------------------------------------------

const DRAG_WINGER = { at: 'blue-line', dy: 28 };          // (25, 28)
const DRAG_CARRIER = { at: 'blue-line', dx: -7, dy: 20 }; // (18, 20)
// Standing up at their own blue line — separated from the winger's lane by 16
// ft of y so the "head up" point reads as a general hazard of the entering
// zone rather than a claim that this specific defenceman is about to hit this
// specific winger, which is not what the section says.
const DRAG_D = { at: 'blue-line', dx: 3, dy: 12 };        // (28, 12)

const trailSkateDrag = {
  id: 'entry-trail-skate-drag',
  owner: 'content/systems/zone_entries.md',
  title: 'The trail-skate drag',
  half: true,
  // W640 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  // ⚠️⚠️ BOOK SCOPE OF THE SPOKEN CAPTION, 26 Sep 2026. The comment block above was
  // corrected to the six-book population and THE CAPTION WAS NOT — it named the NHL and
  // the IIHF as the permissive group, omitted PWHL 85.1, and never mentioned CARHA, then
  // closed "under those two books". The host, content/systems/zone_entries.md, is correct
  // at EVERY markdown layer (Key focus, Overview, three facts lines, body, Common
  // Mistakes, Key Takeaways, Sources trailer) — and a caption does not live in the
  // document, so no layer test of the document reached this string.
  // Re-verified in the primary text this session, flattened before phrase-searching:
  //   PERMISSIVE (plane test): NHL 83.1 (sources/nhl_rules.txt:8818), IIHF 83.1
  //     (sources/iihf_rules_v1.1.txt:6829, the 2025/26 v1.1 book the corpus runs BY
  //     DECISION — the plane sentence is in the 2026/27 book too, so this limb needs no
  //     edition scope; only the blade-only definition differs between editions),
  //     PWHL 85.1 (sources/pwhl_rules.txt, found BY HEADING — the PWHL numbers off-side
  //     85, not 83, and prints "off–side" with an EN DASH, so a label grep false-negatives).
  //   CONTACT REQUIRED: USA Hockey 630(a) (sources/usah.txt:4665), Hockey Canada 6.11
  //     PREAMBLE (sources/hc.txt:5376-5377), with Interpretation 3 to 6.11(a) ruling the
  //     raised trail skate OFF-SIDE in terms (:5475). 6.11(a) Note 1 alone reads permissive.
  //   UNSETTLED: CARHA 72(c) Note 1 disjoins "in physical contact with, or on their own
  //     side of, the blue line" and never defines "own side"; `plane` scores 0 in that
  //     book and the zero is TRUE. CARHA goes in NEITHER group.
  // ⚠️ THE PLANE QUALIFIER IS LOAD-BEARING AND MUST NOT BE SHORTENED AWAY: the permissive
  // books condition the lift on the blade not having broken the plane, so a skate lifted
  // and swung FORWARD over the line is offside in all three. The closing instruction is
  // safe in all six — blade-down contact satisfies CARHA's first disjunct expressly.
  caption:
    'The winger\'s body, hands and stick are already in the attacking zone; only the trailing ' +
    'blade is on the painted line, which keeps them onside, because a skate touching any part ' +
    'of the twelve-inch blue line counts as contact with it. Under NHL Rule 83.1, IIHF Rule ' +
    '83.1 and PWHL Rule 85.1 that skate could instead be held in the air and still be legal, ' +
    'but only while the blade has not broken the vertical plane rising from the leading edge ' +
    'of the line: swing it forward over the line and you are offside in those books too. Under ' +
    'USA Hockey Rule 630(a) and Hockey Canada Rule 6.11 an airborne skate is offside outright, ' +
    'and CARHA Rule 72(c) settles it neither way. So keep the blade on the ice, which is ' +
    'onside under every book.',

  describe:
    'The attacking half of the rink, opposition net at the right. An own forward — the far-side ' +
    'winger — is on the blue line, body, stick and hands already inside the attacking zone, with ' +
    'a short route continuing on into the zone at speed. A second own forward, the puck carrier, ' +
    'is a stride behind, still short of the line, with the puck. An opposition defenceman stands ' +
    'up at the blue line, well clear of the winger, and the opposition goalie is in the crease.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    { id: 'D', team: 'opp', pos: 'D', at: DRAG_D, label: 'standing up at the line', labelHint: [16, -1.5], labelWrap: true },
    // ⚠️ LABEL: `on the line`, NOT `on the paint`. A player label is read in total
    // isolation on the picture, and `the paint` is an OWNED TERM: language_and_glossary.md's Glossary
    // defines it as the light-blue CREASE, and the corpus's own instruction is `stay out of
    // the paint`. A label reading `trail skate on the paint` put a winger's blade in the
    // goal crease, sixty-four feet away, for any reader who took the glossary's sense.
    // This is the same repair `entry-three-lanes` already had at the head of this file,
    // where the caption now says "on the blue line" for the same reason.
    // ⚠️ THE SECTION STILL USES THE BLUE-LINE SENSE AND THAT IS A FINDING AGAINST THE
    // SECTION, NOT AGAINST THIS LABEL: zone_entries.md:148 (a `facts` line, voiced ALONE),
    // :163, :173 and :188 all say "the paint" meaning the twelve inches of blue line.
    // Reported to the coordinator; content/ is not this file's to change.
    { id: 'F', pos: 'F', at: DRAG_WINGER, label: 'trail skate on the line', labelHint: [4, 9.5] },
    { id: 'F', pos: 'F', at: DRAG_CARRIER, label: 'a stride behind', labelHint: [-8, -11] },
  ],

  // Not numbered: both routes happen in the same instant, not in sequence.
  routes: [
    // The push-through after the puck crosses. Ends well clear of DRAG_D
    // (dy separation stays above 15 throughout), so this does not read as
    // closing on him.
    { from: DRAG_WINGER, to: { at: 'blue-line', dx: 10, dy: 32 }, kind: 'skate' },   // (35, 32)
    // Stops short of the line by hand: 3 ft, "still a stride short of it".
    { from: DRAG_CARRIER, to: { at: 'blue-line', dx: -3, dy: 22 }, kind: 'carry' },  // (22, 22)
  ],

  // ⚠️ WAS dx -8, dy 21, i.e. (17, 21) — 1.41 ft from DRAG_CARRIER's own centre
  // (18, 20), an own-team forward: the puck landed inside his open ring and
  // collided with his own label letter. Moved to (23, 20), 5.0 ft clear — ahead
  // of him along the direction of his own carry rather than on top of him.
  puck: { at: 'blue-line', dx: -2, dy: 20 },   // (23, 20)
};

// ---------------------------------------------------------------------------
// 13. The drop pass — section 6.
//
// Section 6 had no diagram at all. A drop pass is inherently about a puck
// left in empty ice and a body arriving on it from a different angle than the
// one the defence is watching — exactly the kind of thing a still picture
// teaches better than prose can.
//
// THE FROZEN INSTANT is just after the drop: the puck sits alone, the carrier
// has already released it and is driving on as a decoy, and the trailer is
// still arriving. Drawing the moment of release itself would put two players
// on top of one puck; drawing it a beat later, as here, is the same
// convention `entry-three-lanes` above uses ("drawn at the instant...").
// ---------------------------------------------------------------------------

const DROP_PUCK_AT = { at: 'blue-line', dx: -10, dy: 5 };   // (15, 5)
const DROP_CARRIER = { at: 'blue-line', dx: -3, dy: 9 };    // (22, 9)
const DROP_TRAILER = { at: 'blue-line', dx: -20, dy: -12 }; // (5, -12)

const dropPass = {
  id: 'entry-drop-pass',
  owner: 'content/systems/zone_entries.md',
  title: 'The drop pass',
  half: true,
  // W640 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  caption:
    'The carrier has already left the puck rolling short of the line and drives on alone as a ' +
    // W604 (21 Nov 2026), short-caption echo: "The drop is to a space, not to a stick" CUT -- the facts
    // Technique: line above the marker and item 1 of the list below say it. Blind-drop risk kept.
    'decoy; the trailer arrives with speed the defence has not matched. A drop made blind leaves a ' +
    'stationary puck facing your own net.',

  describe:
    'The attacking half of the rink, opposition net at the right. A puck sits alone in the ' +
    'neutral zone, short of the blue line. An own forward who has just released it is already ' +
    'past it, angling on toward the blue line and into the zone as though they still carry it. A ' +
    'second own forward is well back and to the far side, with a long route arriving from behind ' +
    'toward the loose puck, stopping just short of it. Two opposition defencemen are positioned ' +
    'toward the side the first forward is driving into, and the goalie is in the crease.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'blue-line', dx: 8, dy: 10 } },   // (33, 10)
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'blue-line', dx: 9, dy: -6 } },   // (34, -6)
    { id: 'F', pos: 'F', at: DROP_CARRIER, label: 'drove on as the decoy', labelHint: [16, -7.5] },
    { id: 'F', pos: 'F', at: DROP_TRAILER, label: 'arriving, has not touched it yet', labelHint: [32, -7.5] },
  ],

  routes: [
    // ⚠️ WAS dy: 14, i.e. (39, 14) — a straight skate whose closest approach to the
    // opposition D at (33, 10) was 2.14 ft (at t = 0.61 along the chord), well
    // inside his 4.0 ft of triangle ink (3.6 circumradius plus half his 0.8
    // round-joined stroke — read off the glyph branches in rink.mjs, and the same
    // figure rink.json's `point` $comment derives). The line vanished under his
    // glyph and the arrowhead re-emerged the far side: a decoy skating through a
    // defenceman rather than past him — the only skate route in the corpus doing
    // that, per this round's diagram review. Steepened to dy: 20: closest approach
    // to (33, 10) is now 5.14 ft (t = 0.48), clear of the ink by more than a foot.
    // The tip (39, 20) is 11.66 ft from him, outside ARRIVAL.noArrow, so
    // check-arrivals.mjs's verdict is unchanged (still no finding on this route).
    { from: DROP_CARRIER, to: { at: 'blue-line', dx: 14, dy: 20 }, kind: 'skate' },   // (39, 20)
    // Stops about 5 ft short of the puck by hand (12,1) to (15,5) — arriving,
    // not yet on it, matching the label.
    { from: DROP_TRAILER, to: { at: 'blue-line', dx: -13, dy: 1 }, kind: 'skate' },   // (12, 1)
  ],

  puck: DROP_PUCK_AT,
};

// ---------------------------------------------------------------------------
// 14. The high triangle — section 3, "Entering with numbers".
//
// Four named 2-on-2 / 3-on-2 patterns are listed in that subsection and none
// is drawn. This is the one chosen, not all four: high triangle is the
// cleanest single frame for the section's own point — "arriving with an
// extra attacker is worth nothing unless it makes one defender responsible
// for two of you" — because it can show the cue (a defender committing to one
// of the wide drivers) and the three roles at once without a route finishing on
// anyone. Midlane drive and triple drive both resolve to a driver arriving at
// the net, which this corpus does not draw for the reason `entry-middle-drive`
// above already states; drive-and-delay is the same turn `entry-delay-curl`
// already teaches, executed faster, per the body text's own cross-reference.
// ---------------------------------------------------------------------------

const TRI_CARRIER = { at: 'blue-line', dx: -5, dy: 32 };   // (20, 32)
const TRI_WIDE = { at: 'blue-line', dx: -5, dy: -32 };     // (20, -32)
const TRI_TRAILER = { at: 'blue-line', dx: -18, dy: 0 };   // (7, 0)
// Current position, partway through the shift toward the puck carrier already —
// the route's own `from`, so check-arrivals can attribute the arrow to him
// rather than skipping it as ownerless.
const TRI_D_NEAR = { at: 'blue-line', dx: 10, dy: 12 };    // (35, 12)

const highTriangle = {
  id: 'entry-high-triangle',
  owner: 'content/systems/zone_entries.md',
  title: 'The high triangle',
  half: true,
  // W640 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  caption:
    // W604 (21 Nov 2026), short-caption echo: the read and its consequence CUT -- the High triangle bullet
    // directly above the marker says both near verbatim. Coaching-choice hedge kept.
    'The high triangle: the carrier and a second attacker drive wide, the third trails into the ' +
    'high slot, and the near defenceman is drawn sliding to the puck carrier. ' +
    'Which named pattern your team runs is a coaching choice.',

  describe:
    'The attacking half of the rink, opposition net at the right. Three own forwards approach ' +
    'the blue line: the puck carrier drives wide at the top of the picture (your left as you attack), a second forward without the ' +
    'puck drives wide at the bottom, and a third trails through the middle toward the high ' +
    'slot. Two opposition defencemen are inside the zone; the one nearer the puck carrier, toward the top, has a short route ' +
    'sliding toward the side the puck carrier is driving into, and the farther one holds a ' +
    'central position. The goalie is in the crease.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    // labelHint (W640, review F4a): right of him on two lines, short leader. HEAD's slot above
    // him toward the carrier (W520) cannot be reached at the floor size: a joint search over
    // this label and the carrier's found no arrangement with it there and every label nearest
    // its own player.
    { id: 'D', team: 'opp', pos: 'D', at: TRI_D_NEAR, label: 'slides to the carrier', labelHint: [20, -1], labelWrap: true },
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'blue-line', dx: 10, dy: -8 } },  // (35, -8)
    { id: 'F', pos: 'F', at: TRI_CARRIER, label: 'drives wide, has the puck', labelHint: [32, -6] },
    { id: 'F', pos: 'F', at: TRI_WIDE, label: 'drives wide, no puck', labelHint: [26, -5] },   // W640: right of him under his route, short leader; nearer slots cover the neutral-zone dot
    // labelHint (W640): below-right of him on two lines ("trails into / the high slot", the
    // section's own phrase), leaderless; the words cross the centre circle and the blue line but
    // run along neither (W558's concern).
    { id: 'F', pos: 'F', at: TRI_TRAILER, label: 'trails into the high slot', labelHint: [8, -10] },
  ],

  // Not numbered: three players arriving together, the same convention
  // `entry-three-lanes` above states in terms.
  routes: [
    { from: TRI_CARRIER, to: { at: 'top-of-circle:right', dy: 10 }, kind: 'carry' },  // (54, 32)
    { from: TRI_WIDE, to: { at: 'top-of-circle:left', dy: -10 }, kind: 'skate' },     // (54, -32)
    { from: TRI_TRAILER, to: { at: 'high-slot', dx: -8 }, kind: 'skate' },            // (61, 0)
    // The near defenceman's continued shift toward the puck carrier — an 8 ft
    // lateral slide, the same order of magnitude as `outsideShoulder`'s
    // defenceman route above (9.4 ft) for the same reason: a weight shift,
    // not a journey. Starts AT his own glyph (TRI_D_NEAR), not at a bare
    // point, so check-arrivals can attribute it.
    { from: TRI_D_NEAR, to: { at: 'blue-line', dx: 10, dy: 20 }, kind: 'skate' },     // (35,12)->(35,20)
  ],

  // ⚠️ WAS dx -6, dy 31, i.e. (19, 31) — 1.41 ft from TRI_CARRIER's own centre
  // (20, 32), an own-team forward: the puck landed inside his open ring and
  // collided with his own label letter. Moved to (20, 37), 5.0 ft clear — wide of
  // him toward the boards rather than on top of him.
  // W520: MOVED AGAIN to (23, 27), 5.8 ft from his centre on his inside, ahead of him. At
  // (20, 37) it sat under the first letters of his own label once the D's relabel pushed
  // that label above him (the placer rejects every slot below him).
  puck: { at: 'blue-line', dx: -2, dy: 27 },   // (23, 27)
};

// ---------------------------------------------------------------------------
// 15. Against a standing-up defence — section 10.
//
// Section 10 had no diagram at all, and it is the section the coordinator's
// brief named as the likely biggest gap: entering against a named defensive
// STRUCTURE, which is exactly what a rink picture is for. Of its four
// subsections (standing-up, 1-3-1, aggressive gap, power play), this one is
// chosen: the 1-3-1 structure is already drawn in full at `dump-flip-over-trap`
// above (one forechecker, three across, one back, and the flip going over
// it), and re-drawing it here would be the padding the brief warns against,
// not a second teaching point. Aggressive gap and the power play are both
// closer to a technique (change of pace; four across the line) than to a
// structure with a shape.
//
// TWO ANSWERS ARE DRAWN, NOT ALL FOUR THE SUBSECTION NAMES, chosen because
// together they cover ground no other diagram in this file does: the chip
// here is deliberately plain — no bowed swing-around — because
// `dump-chip-past` above already owns the detailed mechanic of a chip past a
// defenceman, and that defenceman is committing forward, not standing still.
// Drawing the same S-curve against a stationary defenceman would look like
// the same diagram twice for a different caption, which is exactly the
// clobbering-by-duplication this corpus's own conventions warn against. The
// late, unmarked fourth attacker is not drawn anywhere else in this file, so
// it carries the diagram's real weight. Attacking the seam between the two
// defencemen is not drawn here either: `attack-the-seam` (in a sibling
// module) already owns that shaded-lane shape, per the header comment on
// `entry-outside-shoulder` above, and `check_zones.py` groups shaded regions
// by label, so a second lane under a similar description would read as a
// disagreement rather than a second instance.
// ---------------------------------------------------------------------------

// ⚠️ MOVED from (27, 10). At that position — "close to the middle of the ice" per
// the old `describe` below — he was never in the wide attacker's path: the chip
// and the carrier's own route both passed more than 20 ft clear of him (measured
// this round, diagram review), so the caption's "chips it past him" and the
// describe's "curls around... to collect it" had no defenceman to be about.
// Repositioned into the lane the wide attacker (STAND_CARRIER) is actually
// skating, off toward the boards; his partner (STAND_D2, below) stays central.
const STAND_D1 = { at: 'blue-line', dx: 3, dy: 23 };    // (28, 23)
const STAND_D2 = { at: 'blue-line', dx: 2, dy: -10 };   // (27, -10)
const STAND_CARRIER = { at: 'blue-line', dx: -6, dy: 28 };  // (19, 28)
const STAND_LATE = { at: 'blue-line', dx: -20, dy: -25 };   // (5, -25)

const vsStandingUp = {
  id: 'entry-vs-standing-up',
  owner: 'content/systems/zone_entries.md',
  title: 'Against a standing-up defence',
  half: true,
  // W640 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  caption:
    // W604 (21 Nov 2026), short-caption echo: the why of each answer CUT -- the facts Action: lines above the
    // marker and the bullets directly below give both. "One structure among several" kept.
    'A defence standing up at the line — one structure among several — answered two ways at ' +
    'once: the chip past on the wing, and a late fourth attacker.',

  describe:
    'The attacking half of the rink, opposition net at the right. Two opposition defencemen ' +
    'stand at the blue line without backing in: the one toward the top of the picture (your left as you attack) is positioned in the wide ' +
    "attacker's own lane, out toward the boards, and their partner holds centrally, denying the " +
    'middle. An own forward with the puck is near the blue line on that same side, the top; a dashed ' +
    'route chips the puck past that defenceman, staying wide toward the boards, and the ' +
    "forward's own route curls in front of the defenceman and back out to the boards to collect it. A " +
    'fourth own forward, well back in the neutral zone toward the bottom of the picture, has a long route ' +
    'arriving unmarked at the blue-line edge of the faceoff circle at the bottom of the picture. The goalie is in the crease.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    { id: 'D', team: 'opp', pos: 'D', at: STAND_D1, label: 'holds the line, no momentum', labelHint: [22, -4], labelWrap: true },
    { id: 'D', team: 'opp', pos: 'D', at: STAND_D2, label: 'holds the line', labelHint: [-8, -7.5] },
    { id: 'F', pos: 'F', at: STAND_CARRIER, label: 'chips it past them', labelHint: [-8, -13.5] },
    { id: 'F', pos: 'F', at: STAND_LATE, label: 'late, unmarked', labelHint: [6, -10], labelWrap: true },
  ],

  routes: [
    // ⚠️ MEASURED AND REDRAWN this round. The chip used to run (21,30)->(41,36) and
    // the carrier's own route (19,28)->(35,30) — both more than 20 ft from STAND_D1
    // at its old position (27,10), so neither the chip nor the "curls around... to
    // collect it" of this diagram's own `describe` had a defenceman to pass or curl
    // around; see the note on STAND_D1 above. He now sits in the wide attacker's own
    // lane (28,23). The chip clears him by 8.67 ft (bow 3, closest approach at
    // t = 0.12) — genuinely past him, not merely elsewhere in the picture — and the
    // carrier's route bows inside him at 5.01 ft (bow -3, t = 0.32) before swinging
    // back out to the boards to collect it, which is the curl the `describe` claims.
    // Both clearances exceed his 4.0 ft of triangle ink (3.6 circumradius plus half
    // his 0.8 round-joined stroke).
    { from: { at: 'blue-line', dx: -3, dy: 30 }, to: { at: 'blue-line', dx: 25, dy: 35 },
      kind: 'pass', bow: 3 },   // (22,30) -> (50,35)
    { from: STAND_CARRIER, to: { at: 'blue-line', dx: 20, dy: 32 }, kind: 'skate', bow: -3 },  // (45, 32)
    // The long arrival: 5 ft off the frame's left edge by hand, the same
    // minimum `entry-outside-shoulder` above settles on and for the same
    // reason (2 ft clipped the frame there).
    { from: STAND_LATE, to: { at: 'top-of-circle:left', dy: -6 }, kind: 'skate' },    // (54, -28)
  ],

  puck: { at: 'blue-line', dx: -3, dy: 29 },   // (22, 29)
};

// ---------------------------------------------------------------------------
// 16. Squash-and-slide — section 11, "More aggressive alternatives".
//
// Section 11 had no diagram at all. Squash-and-slide is chosen over the other
// named defensive options in that subsection (F1 pressure with the D holding
// the dots; standing up at the line, drawn from the other side already at
// `entry-vs-standing-up` above; receiving the entry) because its own
// mechanism — two defencemen holding one depth and sliding across together
// "like a foosball bar" — is the one description in the whole document that
// is close to meaningless without a picture. A reader can act on "hold your
// depth, stand up, mark the dots" from words alone; "move like a foosball
// bar" is a simile for a shape, and shapes are what this format is for.
//
// TEAM LABELS ARE THE OTHER WAY ROUND FROM EVERY DIAGRAM ABOVE, ON PURPOSE.
// Sections 1-10 teach the reader as the attacker, so `own` attacks throughout
// this file. Section 11 is explicitly "everything above, from the other
// side" — the reader is defending here — so `own` is the defending pair and
// `opp` is the puck carrier. `notation.mjs`'s own rule is shape-for-position,
// fill-for-team, open-for-your-own-team: "your own team" means the reader's
// team in whatever role the section has them playing, not "the attacker" by
// default, so this is not a departure from the convention, only from this
// file's own habit so far.
// ---------------------------------------------------------------------------

const SLIDE_CARRIER = { at: 'blue-line', dx: -8, dy: 25 };  // (17, 25)
// All three own-team positions below are the CURRENT glyph position, and each
// is its own route's `from` — the convention `delayCurl`'s DELAY_SUPPORT above
// sets (glyph position and route start are the same object) — so
// check-arrivals can attribute every arrow rather than skipping it as
// ownerless. Each arrow then shows the direction of continued travel.
const SLIDE_D_NEAR = { at: 'blue-line', dx: 8, dy: 12 };    // (33, 12)
const SLIDE_D_FAR = { at: 'blue-line', dx: 8, dy: -22 };    // (33, -22)
const SLIDE_F = { at: 'blue-line', dx: 30, dy: -8 };        // (55, -8)

const squashAndSlide = {
  id: 'defend-squash-and-slide',
  owner: 'content/systems/zone_entries.md',
  title: 'Squash-and-slide',
  half: true,
  // W640 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  caption:
    // W595 (21 Nov 2026), caption-echo census: the sole host's bullet directly above the marker tells the foosball-bar
    // story and carries the Cassidy / Bruins 2018-19 attribution, and the paragraph after it says "These
    // are systems, not laws ... Ask". Kept: the system's name, the picture, and the not-universal hedge.
    // W604 (21 Nov 2026), short-caption echo: the first forward back's job CUT and the rest compressed --
    // the Squash-and-slide bullet directly above the marker says all of it. Not-universal hedge kept.
    'You are defending: squash-and-slide with the puck wide, the puck-side defenceman forcing the ' +
    'carrier outside while their partner slides across at the same depth. One team\'s system, not a universal one.',

  describe:
    'The attacking half of the rink from the defending team’s point of view, their own net ' +
    'and goalie at the right. An opposition forward carries the puck in on one side, the top of the picture, ' +
    'with a route continuing into the zone along that side. Two own defencemen, level with each ' +
    'other well inside their own blue line, each have a short route sliding sideways toward the ' +
    'puck side, the same distance and the same direction, so the pair moves as one unit. An own ' +
    'forward arrives from behind into the high slot in front of their own net, rather than ' +
    'joining the pressure on the puck carrier.',

  players: [
    { id: 'G', pos: 'G', at: { at: 'crease', dx: -1 } },
    { id: 'D', pos: 'D', at: SLIDE_D_NEAR, label: 'forces the carrier outside', labelHint: [-4, -7.5] },
    { id: 'D', pos: 'D', at: SLIDE_D_FAR, label: 'slides the same distance', labelHint: [-6, -7.5] },
    { id: 'F', pos: 'F', at: SLIDE_F, label: 'protects the slot, not the puck', labelHint: [2, -9] },
    // labelHint (W640): above-left of him on two lines, leaderless, so no leader can run along
    // paint (the 27 Oct leader-hazard relaxation this hint was first written to avoid).
    { id: 'F', team: 'opp', pos: 'F', at: SLIDE_CARRIER, label: 'carries in wide', labelHint: [-6, 9], labelWrap: true },
  ],

  routes: [
    { from: SLIDE_CARRIER, to: { at: 'blue-line', dx: 10, dy: 30 }, kind: 'carry' },  // (35, 30)
    // Both defencemen slide the same 7 ft, the same direction (+dy), so the
    // two arrows read as parallel rather than as two unrelated movements —
    // that parity is the entire point of the picture. Each starts at its own
    // glyph (SLIDE_D_NEAR / SLIDE_D_FAR), not at a bare point.
    { from: SLIDE_D_NEAR, to: { at: 'blue-line', dx: 8, dy: 19 }, kind: 'skate' },    // (33,12)->(33,19)
    { from: SLIDE_D_FAR, to: { at: 'blue-line', dx: 8, dy: -15 }, kind: 'skate' },    // (33,-22)->(33,-15)
    { from: SLIDE_F, to: { at: 'high-slot', dx: -3, dy: -3 }, kind: 'skate' },        // (55,-8)->(66,-3)
  ],

  // ⚠️ WAS dx -9, dy 26, i.e. (16, 26) — 1.41 ft from SLIDE_CARRIER's own centre
  // (17, 25). SLIDE_CARRIER is the opposition carrier here, drawn SOLID in
  // PALETTE ink (`#1b1c1e`) — the same hex as PALETTE.puck — so the puck sat
  // inside his fill, invisible against it, and broke his white "F". Moved to
  // (22, 27), 5.39 ft from his centre: clear of his 2.9 ft body and its 0.375 ft
  // of stroke, past the corpus's median puck-to-nearest-glyph distance of
  // 4.61 ft, and ahead of him along his own route rather than off to one side.
  puck: { at: 'blue-line', dx: -3, dy: 27 },   // (22, 27)
};

export default [
  threeLanes,
  wideEntry,
  delayCurl,
  hardRim,
  softAreaDump,
  chipPast,
  crossCorner,
  flipOverTrap,
  trapezoidAim,
  outsideShoulder,
  middleDrive,
  trailSkateDrag,
  dropPass,
  highTriangle,
  vsStandingUp,
  squashAndSlide,
];
