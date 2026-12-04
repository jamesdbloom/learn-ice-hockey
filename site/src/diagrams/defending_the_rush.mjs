/**
 * Diagrams for content/systems/defending_the_rush.md.
 *
 * The section is the source of truth. Every player and every route below is one
 * its prose describes; where the prose hedges, the caption hedges.
 *
 * ORIENTATION — the same in all seven, deliberately. A rush travels the length of
 * the sheet, so every diagram here is `half: false` and the **defended net is the
 * far one, at the left**: `:far` positions are negative x. The attack therefore
 * moves right to left in all of them, and every caption says so, because a reader
 * who has to work out which way the play is going has already lost the picture.
 * Mixing orientations between diagrams in one document would be worse than either
 * choice on its own.
 *
 * COUNTS. A rush is named by its counts, so the glyph count is a claim. Each spec
 * states the count it must render, and the counts were checked in the rendered PNG
 * rather than in this file. That now covers all seven. `rush-2-on-2` was first added
 * without a render, because its author could not run `build-diagrams.mjs`; the PNG
 * has since been built and read, and the two attackers, the two defencemen and the
 * lone goaltender are the only glyphs on the sheet, the two `follow or switch`
 * labels sit clear of every other glyph on their leaders, and the two attacker
 * routes cross exactly once, in the middle of the ice at the defending blue line.
 *
 * TWO THINGS THE FIRST RENDER GOT WRONG, both invisible here and obvious there:
 *  - Labels of more than about eighteen characters are wider than the space
 *    between players at this scale. "the trailer, into the high slot" was placed
 *    forty feet from the trailer and seven feet from a defenceman, so it read as
 *    the defenceman's label. Every label below is short for that reason.
 *  - A backchecker's route that ends near its man finishes *pointing at* them
 *    unless the endpoint is deliberately off the line of approach. Four did —
 *    all three in the lanes diagram, one of them within 2 degrees of straight at
 *    the man, plus the centre in the 3-on-2. They now finish across their man or
 *    past them, at 100 to 129 degrees off the line to the body, and the terminal
 *    angles were measured off the drawn curve rather than the chord, because a
 *    bowed route does not finish in the direction its endpoints suggest.
 *
 * The far-end suffix on an unsided position needs the empty side field —
 * 'high-slot::far', not 'high-slot:far', which silently resolves to the near end.
 *
 * W473 (18 Nov 2026): NO DESCRIBE NAMES A SIDE OF THE ICE AS "RIGHT" OR "LEFT" ANY MORE.
 * 'right'/'left' in the anchors are resolve()'s +y/-y, the picture's TOP/BOTTOM. With
 * the defended net at the left, the defending team (the reader's team) faces up ice
 * toward +x and has the TOP on its LEFT; the attackers, skating at that net, have the
 * top on their RIGHT. Seven describes said the carrier was "wide right" / in "the
 * right lane" — the attackers' frame, the reader's team's left. Every describe now says
 * "the top of the picture" / "the bottom", which is true in either frame. No caption
 * here names a side.
 */

const OWNER = 'content/systems/defending_the_rush.md';

// The defended goaltender. Named once because six of the seven diagrams place them
// the same way: in the crease, a foot out from the goal line. (The exception is the
// 2-on-1, which puts him on the line from the net to the carrier on purpose.)
const OWN_G = { at: 'crease::far', dx: 1 };            // (-85, 0)

/* ------------------------------------------------------------------ *
 * 1 · Gap control and the angle, on a 1-on-1
 * ------------------------------------------------------------------ */

// The carrier has just crossed the centre red line — the moment the section gives
// a number for: "As they cross the centre red line: tighten to around a stick and
// a half." Anchored to centre ice because that is what the instruction is about.
const GAP_CARRIER = { at: 'centre-ice', dx: -6, dy: 26 };   // (-6, 26)
// The defender: 8 ft up-ice and 4 ft to the INSIDE of the carrier — hypot(8,4) =
// 8.944 ft — because "your body sits between them and the middle of the ice".
// Putting the defender on the boards side of the carrier is the error the section
// names by hand, and it is the one this diagram exists to make unmistakable.
//
// ⚠️ THIS COMMENT USED TO READ "8.9 ft away — a stick and a half, taking a stick at
// about 6 ft", AND IT WAS THE ROOT CAUSE OF A FALSE CLAUSE IN THE CAPTION. There is
// no 6 ft stick. equipment.md §"What the Rules Actually Require" has the shaft cap as
// FOUR different numbers — Hockey Canada 3.3(b) 1.60 m (63 in) with no exception,
// NHL 10.1 63 in (65 for a player 6'6"+ by written approval), IIHF 10.1 1.63 m
// (~64¼ in), USA Hockey 301(b) a flat 65 — so 65 in is the ceiling anywhere and 72 in
// is legal nowhere. The comment invented a stick to make the arithmetic come out at
// 1.5, the caption then asserted "the gap drawn here is about a stick and a half",
// and the picture had been disproving its own caption ever since.
//
// WHAT 8.944 FT ACTUALLY IS, on every stick figure the corpus owns:
//   63 in → 1.70 sticks | 64¼ in → 1.67 | 65 in → 1.65 | 1.5 m → 1.82
// So: nearer one and three-quarters than one and a half on all four, which is what
// the caption now says. That comparison flips only at a stick of 66 in (8.944 ft over
// 1.625), which is longer than any book allows, so the caption's claim holds under
// EVERY legal stick and does not need re-deriving if a figure moves inside the range.
// It also holds across equipment.md's retail senior span of 56-63 in (1.70 to 1.92).
// ⚠️ DO NOT "SIMPLIFY" IT TO "nearer two" — that is false on three of the four figures
// (1.70 is 0.20 from 1.5 and only 0.30 from 2.0), and a brief asserting it is what sent
// this repair here.
//
// ⚠️ THE TWO STICK FIGURES ARE NOT IN CONFLICT AND MUST NOT BE RECONCILED. The 63-65 in
// range is a LEGAL MAXIMUM (equipment.md, four books); the ~1.5 m in
// puck_support_and_spacing.md §"Practical distances" is what a senior stick actually
// measures, offered there so a player can pace a distance without a tape. A cap and a
// typical are different quantities. That is why the caption gives both rather than
// picking one, and why 1.5 m being under the cap is not a contradiction to fix.
//
// ⚠️ FIXING THIS BY MOVING GAP_D IS NOT AVAILABLE TO A CAPTION EDIT. check_geometry.py
// validates named positions and check-arrivals.mjs reads the routes off these two
// anchors; the 7.28 ft closing gap at the route ends is derived from GAP_D too. The
// coordinate is diagram-reviewer's call. The caption was the thing that was wrong.
const GAP_D = { at: 'centre-ice', dx: -14, dy: 22 };        // (-14, 22)

const gapAndAngle = {
  id: 'rush-gap-and-angle',
  title: 'Gap and angle on a 1-on-1',
  owner: OWNER,
  half: false,
  width: 900,

  // SHORTENED AGAIN 23 Oct 2026 (1,414 chars; four hosts). Cut only how the band's edges
  // were chosen (faceoff-dot lines, cut at the circles and crease) and wording; kept the
  // inside definition, the not-painted disclosure, the gap figure with its "any stick the
  // rulebooks allow" scope, the full provenance limit and the backward-speed point, because
  // body_contact_and_battles.md voices no provenance beside it and defending_the_rush.md and
  // how_to_watch_hockey.md voice no standstill point beside it.
  // ✂️ SHORTENED 8 November 2026 (SG208, 1,127 chars), and only by one sentence. Four hosts,
  // all rendered 8 Nov: defending_the_rush.md :247 (chunk 12), body_contact_and_battles.md :266
  // (chunk 24), defender.md :471 (chunk 35), how_to_watch_hockey.md :252 (chunk 16). Cut: "Treat
  // the figure as a shape to aim at, not a measured number" -- the THIRD hedge on one figure,
  // after "a guide, not a law" and the provenance limb, which both stay (CLAUDE.md, readable
  // beats defendable: one qualification, not three). NOTHING ELSE COULD GO, because no other
  // limb is voiced near the marker in all four hosts:
  //   - the inside definition: how_to_watch_hockey.md voices none (chunks 15-17);
  //   - the gap figure: it is the picture's own measurement;
  //   - the provenance limb: defending_the_rush.md (chunks 11-13) and body_contact_and_battles.md
  //     (chunks 23-24) voice none beside the marker;
  //   - the standstill point: defending_the_rush.md and how_to_watch_hockey.md voice none beside it.
  // ✂️ SHORTENED 12 November 2026 (W302), 1,065 -> 927 chars. Cut one sentence, the standstill one
  // ("What no still picture can show is that the defender was already at full backward speed,
  // because a gap cannot be closed from a standstill."), after both hosts that lacked it gained one
  // clause. Renders of 12 Nov 2026, caption chunk -> chunk voicing the limb:
  //   defending_the_rush.md: caption chunk 012; the paragraph above the marker now ends "Take that
  //     position already at full backward speed: a gap cannot be closed from a standstill." (012).
  //   how_to_watch_hockey.md: caption chunk 015; the "Two pictures" lead-in now says to watch
  //     whether the defender is already skating backwards at full speed (015).
  //   defender.md: caption chunk 028; "Start your feet before they reach you ... you cannot close a
  //     gap from a standstill" follows the caption in chunk 028.
  //   body_contact_and_battles.md: caption chunk 024; "a gap cannot be closed from a standstill"
  //     follows the caption in chunk 024 (that file was not edited).
  // KEPT, with the host that lacks each limb at the caption's chunk or the next:
  //   - the inside definition: how_to_watch_hockey.md chunks 015-016 do not voice it;
  //   - the lane / not-painted disclosure: defending_the_rush.md 012-013, defender.md 028-029 and
  //     how_to_watch_hockey.md 015-016 do not voice it;
  //   - the gap figure: the picture's own measurement;
  //   - "a guide, not a law ... backward speed and the attacker's skill" and the red-line
  //     provenance: body_contact_and_battles.md chunks 024-025 voice neither (it says that
  //     the section sets no distance of its own), and that file is outside this wave.
  caption:
    'A 1-on-1 as the carrier crosses the centre red line, attacking right to left ' +
    // ⚠️ "body between the carrier and the middle of the ice" WAS CUT AND PUT BACK, in this
    // agent's own end-of-task diff. It is the definition of "on the inside", and standing on
    // the BOARDS side instead is the error the GAP_CARRIER comment above records this diagram
    // as existing to make unmistakable. A caption that says only "on the inside" leaves the
    // beginner it is written for to guess which side that is.
    // ✂️ W464, 18 Nov 2026 (181 words before): cut "boardside shoulder to the middle of their
    // chest" — a mechanic, not the definition; "body between the carrier and the middle of the
    // ice" IS the definition and stays. The owner voices the shoulder detail beside the marker
    // (facts chunk 011, prose chunk 012); defender.md, how_to_watch_hockey.md and
    // body_contact_and_battles.md do not, and lose only the finer placement. The rest is wording:
    // the zone disclosure, gap figure and provenance are all kept, for the reasons below.
    // "on any stick the rulebooks allow" became "on any legal stick": same scope (the four shaft
    // caps in the comment below), three words shorter.
    'toward the defended net at the left. The defender is on the inside — body between the carrier ' +
    'and the middle of the ice — so the carrier’s only visible route ' +
    'is toward the wall. The shaded middle is the ice denied: a ' +
    // ⚠️ SHORTENED 15 SEPTEMBER 2026, and two things were cut that a re-reader may want back.
    // (1) the REASON the middle is the ice worth taking — the owner's §"Angle to take the
    // middle" now reads "From the middle the carrier can skate straight into the slot, where
    // most goals are scored, and can go either side of you. Steered to the wall, they have one
    // way to go, and a shot from below the faceoff dots on the wall mostly does not beat a
    // goalie" — stated there and in every host's surrounding prose, with its "mostly" hedge
    // intact. (2) "the drawn gap is slightly tighter where the two routes end than
    // where they start" — the gap-shrinks-never-grows point, which `rush-2-on-2`'s caption in
    // this same module still states and which is the owner's own `Key:` fact.
    // ⚠️ The zone disclosure below was REPAIRED 23 Oct 2026: a shortening had made it say
    // the band runs the length of the rink, contradicting the drawn rectangle, and dropped
    // the "cut short only so the shading has an edge" limb the zones comment depends on.
    // It is the clause that stops a reader taking four drawn edges for markings on the ice.
    // The provenance block carries its own "Do not compress this back".
    'lane the length of the rink, cut short only so the shading has an edge; its edges are not ' +
    'painted on the ice. ' +
    'The gap drawn is about nine feet: on any legal stick, nearer one and ' +
    'three-quarter stick lengths than the stick and a half targeted at the red line. ' +
    // ⚠️ The PROVENANCE limit travels with the ladder, not just the applicability hedge.
    // The style guide's owner row is explicit that "a guide, not a law" is about
    // applicability and does NOT carry provenance. This caption is borrowed into
    // defender.md and how_to_watch_hockey.md, BOTH of which state the provenance limit in
    // prose -- so the picture was contradicting the paragraph that introduced it.
    // ⚠️ THE SHORT FORM OF THAT LIMIT MISSTATES THE EVIDENCE, AND HAS DONE SO IN BOTH
    // DIRECTIONS. "Coaching convention rather than measurement" read as though nobody prints
    // these numbers. The replacement that shipped here was worse: it said the red-line and
    // blue-line rungs were "unsourced as line-anchored figures", and that the only page
    // printing them attached them to a zone. BOTH HALVES ARE FALSE, and the pages refuting
    // them were already inside the owner's own citation set.
    // ⚠️ TWO pages anchor a distance to a LINE, and they disagree with each other.
    // HockeyShare's blog post (blog.hockeyshare.com/gap-control-basics/, bylined 3 May 2010)
    // prints "2 stick-lengths at the red line, and 1 stick-length/body contact made at the
    // defending blue line"; Weiss Tech Hockey (bylined 3 Mar 2015) prints a "tight gap (2
    // stick lengths) by the time he/she is crossing the blue line". So the BLUE-LINE rung IS
    // published and anchored to the line exactly -- with a second page printing twice it --
    // while the RED-LINE rung is CONTRADICTED rather than unsourced.
    // ⚠️ The zone-anchored "1.5 stick lengths ... in the neutral zone and about 1 length in
    // the defensive zone" is a SEPARATE, user-submitted HockeyShare drill, not that blog
    // post. Conflating HockeyShare's two contradictory pages is how the false version got
    // built.
    // ⚠️ SCOPE THE NEGATIVE TO THE RED LINE, as the owner does at §"Target distances": "the
    // only page found that anchors a distance to the CENTRE RED LINE". The unscoped form,
    // "the one page that anchors figures to lines", is false -- there are two.
    // Do not compress this back. Understating the evidence makes the corpus look less
    // supported than it is, the direction no reviewer stops on; overstating it is how a
    // refuted negative existence claim reached a spoken caption in the first place.
    // Owner: §"Target distances" and the Sources trailer of content/systems/defending_the_rush.md.
    // ⚠️ SHORTENED, not stripped. This caption used to recite all three rungs and the
    // provenance of each. It now names ONE rung -- the stick and a half at the red line, the only
    // one the drawn gap is measured against -- so it carries that rung's provenance and no other.
    // The neutral-zone and blue-line provenance went WITH THE RUNGS IT QUALIFIED, which are stated
    // in prose beside a marker in every host that still needs them: the owner at
    // §"Target distances", how_to_watch_hockey.md's gap bullet, and defender.md's gap-control
    // bullet. Standing rule (4) of the style guide's gap-control row -- "the provenance limit
    // travels with the rung" -- is what makes that legitimate, and RE-ADDING A RUNG HERE RE-ADDS
    // ITS PROVENANCE TOO.
    // ⚠️ The stick-length arithmetic behind "one and three-quarters" is no longer shown in
    // the caption and MUST NOT be re-derived from memory: the working is in the GAP_D comment
    // above, and the four shaft caps it rests on are equipment.md §"What the Rules Actually
    // Require" (HC 3.3(b) 1.60 m/63 in, NHL 10.1 63 in, IIHF 10.1 1.63 m, USA Hockey 301(b) 65 in),
    // re-read this session. 65 in is the longest any book allows, at which 8.944 ft is 1.65 sticks,
    // still nearer 1.75 than 1.5 -- which is what "on any stick length the rulebooks allow" asserts.
    'That target is a guide, not a law. It varies with your backward speed and the ' +
    'attacker’s skill; the only page found anchoring a distance to the centre red line prints ' +
    'two stick lengths, and one coaching book prints none.',

  describe:
    'The full sheet, the defended net at the left. Two players and a goalie. An opposition forward ' +
    'carries the puck just past the centre red line on the side of the ice at the top of the picture; a defender is ' +
    'about nine feet away from them, both nearer the middle of the ice and nearer the defended net — ' +
    'that is, on the inside and on the defensive side. The carrier’s route curves outward toward the ' +
    'boards and finishes short of them; the defender’s route is backward skating that stays inside the ' +
    'carrier the whole way and finishes slightly tighter than it began. A shaded rectangle between the ' +
    'two faceoff dots, from the top of the circles down to the front of the crease, marks the middle of ' +
    'the ice the angle is denying. The goalie is in the crease. Nothing in the picture shows contact.',

  // "Take the middle away." (§"Angle to take the middle and force them outside".) Drawn
  // faintly, because none of it is painted on a real rink.
  //
  // WIDTH is the only dimension anything owns, and it is 44 ft: edge to edge on the
  // two faceoff-dot lines. This document's own §"Backchecking lanes" says "the middle
  // lane between the faceoff dots" in terms, and rink_map.md §"The
  // neutral-zone dots" has them "44 ft apart" and "they mark the standard lateral
  // lanes". Three other diagrams draw it on the same lines.
  //
  // ⚠️ THE DEPTH IS THE PICTURE'S OWN, AND NOTHING OWNS IT. The glossary defines the
  // middle at §"Wide and middle" as "the central lane" — a lane, with no depth stated
  // anywhere — and this document has the three lanes "running the length of the rink".
  // So the ends drawn here (top of the circles, front of the crease) exist only so the
  // shading has an edge, and the caption says so ("cut short here only so the shading
  // has an edge"), which is the disclosure
  // nz-back-off-at-the-line already carried for the same lane drawn 44 ft deep instead
  // of 29. check_zones.py reports those two as one label at two areas. They are not in
  // conflict; there is nothing defined for them to conflict about.
  //
  // ⚠️ THIS COMMENT PREVIOUSLY READ "The rectangle is the glossary's own geometry —
  // between the circles, from the top of the circles to the net front — not a shape
  // invented for the picture." Both halves are false, in the direction that does damage.
  // "Between the circles" is the glossary's wording for THE SLOT — "the lane in front
  // of the net between the two faceoff circles" — which is about 7 ft of half-width;
  // this band is on the DOTS at 22 ft and cuts straight through both circles. And the
  // glossary defines no such rectangle: the shape it does define with these edges is
  // HOME PLATE (§"The 'home plate' / high-danger area"), which runs "along the tops of
  // the two faceoff circles, straight down the dot lines to the two faceoff dots" and
  // then TAPERS TO THE POSTS, where this runs square to the crease. So the depth is a
  // shape adapted for the picture, and a comment denying that is precisely what let a
  // band labelled "the high slot" stand at 3.14x its owner's area under a caption that
  // read correctly. breakouts.mjs makes the opposite call in the same words and is
  // right to: it refuses to smooth its danger zone into home plate, "which would be a
  // claim the section does not make".
  zones: [
    {
      label: 'the middle',
      // TEXT ONLY -- the polygon is untouched. The centroid of these four corners is
      // x -68.50, and at this diagram's full-sheet text size (font-size 5.44) the
      // words are 30.46 units wide, so the left end plus its halo reached x -84.06:
      // over the crease arc's apex (x -82.97) and over the bare `G`, whose glyph is
      // centred at x -85 and whose right edge is about -83.71. The halo knocked both
      // out. Shifted 2.5 ft toward centre ice the label is drawn at x -66.00, left
      // end -81.23 (-81.56 with halo), clear of the arc and clear of the `G`.
      // ⚠️ MOVING THE POLYGON WAS NOT THE FIX. `check_zones.py` compares these
      //    `points` between diagrams, so editing them would assert something about
      //    the REGION rather than about where the ink sits.
      // ⚠️ The label now overhangs the band's own right edge (x -54) out to about
      //    x -50.77. Nothing is drawn there -- no route, no glyph, no circle reaches
      //    the y = 0 band there -- so it costs a few units of overhang and saves two
      //    collisions.
      labelDx: 2.5,
      points: [
        'top-of-circle:right:far',                          // (-54, 22)
        { at: 'faceoff-dot:right:far', dx: -14 },           // (-83, 22)
        { at: 'faceoff-dot:left:far', dx: -14 },            // (-83, -22)
        'top-of-circle:left:far',                           // (-54, -22)
      ],
    },
  ],

  players: [
    // labelHint (W440): pins the carrier's label to the slot it already had above him. The
    // D's hint below moves the placer's order, and unpinned this label dropped under A1.
    { id: 'A1', team: 'opp', pos: 'F', at: GAP_CARRIER, label: 'puck carrier', labelHint: [18.93, 9.46] },
    // labelHint (W440): down and toward the defended net. Straight under him the words ran
    // along the top of the centre circle with the red line through them, and W403 found no
    // clear slot. Here only the blue line crosses. In librsvg it falls in the word gap after
    // the comma, but not in the browser's system font: the site-reviewer measured the line
    // crossing the "c" of "closing" (W448). The crossing is still mild rather than severe.
    // Placement only: no player or route moved.
    { id: 'D',  pos: 'D', at: GAP_D,                    label: 'inside, closing', labelHint: [-14, -10] },
    { id: 'G',  pos: 'G', at: OWN_G },
  ],

  routes: [
    // The carrier, with the middle taken away, has the wall lane and nothing else.
    // Finishes 8 ft short of the boards: the section's "ride them into the boards"
    // instruction is one this diagram deliberately does not draw, because it does
    // not apply in women's hockey or in any non-check league and a picture cannot
    // carry that exception.
    // Bowed hard toward the boards, for two reasons: it is the lane being
    // conceded, and at this scale two waves running four feet apart render as one
    // thick squiggle — the first version of this diagram did exactly that.
    { from: GAP_CARRIER, to: { at: 'point:right:far', dx: -19, dy: 14 }, kind: 'carry', bow: -7 },
    // The defender retreats backwards in a straight line, still inside and still
    // on the defensive side: the two routes finish 7.3 ft apart having started 8.9
    // apart, so the gap in the picture is closing rather than growing.
    { from: GAP_D, to: { at: 'top-of-circle:right:far', dx: 8, dy: 5 }, kind: 'backward', bow: 0 },
  ],

  puck: { at: 'centre-ice', dx: -10, dy: 25 },
};

/* ------------------------------------------------------------------ *
 * 2 · The 2-on-1
 * ------------------------------------------------------------------ */

// TWO attackers, ONE defender. Nothing else may be added to this picture: a third
// glyph of either team makes it a diagram of a situation with a different name.
const A1_2ON1 = { at: 'point:right:far', dx: -20, dy: 4 };    // (-45, 24) carrier
const A2_2ON1 = { at: 'point:left:far', dx: -20, dy: 6 };     // (-45, -14) far attacker
// "Sit in the passing lane, roughly on the line between the two attackers, biased
// slightly toward the middle of the ice." The midpoint of the two attackers is at
// y = 5; the defender sits at y = 2, biased toward the middle, and at x = -52 is
// on the defensive side of both — which the same numbered list requires, and
// which is why they cannot also be exactly on the segment joining them.
const D_2ON1 = { at: 'blue-line::far', dx: -27, dy: 2 };      // (-52, 2)
const RELEASE_2ON1 = { at: 'faceoff-dot:right:far', dx: -1, dy: -2 };  // (-70, 20)

const twoOnOne = {
  id: 'rush-2-on-1',
  title: 'Defending a 2-on-1 rush',
  owner: OWNER,
  half: false,
  width: 900,

  caption:
    // ✂️ W290, 11 November 2026 (1,022 -> ~910): wording only; both hedges and the exception kept.
    // goaltender.md (chunks 065-066) voices neither the "some goalies want the puck pressured" limb
    // nor the close-on-the-puck exception, so neither could go.
    'A 2-on-1 — two attackers, one defender — attacking right to left toward the ' +
    'defended net at the left. The defenceman sits in the shaded passing lane, biased slightly toward ' +
    'the middle, on the defensive side of both, and retreats with them ' +
    'rather than stepping toward either: take away the pass and ' +
    'give up the shot. ' +
    'The goalie plays the shooter as though the second attacker did not exist. ' +
    // ⚠️ THE TWO HEDGES ARE MOST OF WHAT IS LEFT AND NEITHER IS TRIMMABLE. The goalie
    // agreement is a two-person convention this caption must not state as a rule, and its
    // "some will ask you to pressure the puck instead" is the half that sends a reader to
    // ask; the exception below is the one honest limit on "never step toward either", and
    // without it the caption tells a defenceman to stand off an unpressured walk-in.
    // ✂️ W464, 18 Nov 2026 (167 words before). Both hedges and the exception KEPT, compressed.
    // CUT, with the chunk that voices each beside the marker (post-edit render, 18 Nov):
    //   - "because the goalie can save the shot and cannot save the cross-ice pass":
    //     defending_the_rush.md "Why." paragraph, same chunk (027) and its facts (026);
    //     goaltender.md "the chance you cannot stop; the shot is the one you can", same chunk (066).
    //   - "especially at rec level or against a weak shooter": the owner's next paragraph (028).
    //     goaltender.md does not voice it, but keeps the disclosure itself ("some will ask you to
    //     pressure the puck") and its own "some coaches vary it" paragraph (067).
    //   - "That division of labour only works if both of you have said it out loud" and "One
    //     exception no picture can carry": framing; the instruction to ask survives.
    'Ask your goalie before the game: most want it this way, but some will ask you to pressure ' +
    'the puck instead. ' +
    'If a backchecker picks up the second attacker and the shooter walks in unpressured with no ' +
    'realistic pass, it is no longer a 2-on-1. The defenceman should close on the puck.',

  describe:
    'The full sheet, the defended net at the left. Exactly two opposition forwards and one defender. ' +
    'The carrier is wide at the top of the picture, the second attacker is in the lower half driving toward the far side of ' +
    'the slot, and both are about the same distance from the defended net. The defender is between them ' +
    'and about seven feet nearer their own net than either, inside a shaded band marking the lane a pass ' +
    'between the two attackers would have to travel through; no pass is drawn. The carrier’s route ' +
    'carries the puck down to the faceoff dot and a shot goes from there toward the net, stopping short ' +
    'of the goalie; the defender’s route is backward skating that stays between the two attackers ' +
    'and stops well above the goal line. The goalie is a few feet out of the goal on the line ' +
    'between the net and the puck carrier.',

  // The lane a pass between the two attackers has to cross, drawn from the
  // attackers back to the defender's depth. It is what the defenceman owns and
  // never leaves. No pass arrow is drawn on purpose: whether the stick gets there
  // is the contest the situation turns on, and a still frame must not settle it.
  zones: [
    {
      label: 'the passing lane',
      points: [
        { at: 'point:right:far', dx: -18, dy: 4 },        // (-43, 24)
        // A collinear extra vertex on the top edge. It changes the polygon not at
        // all and the label's anchor a great deal: the label is drawn at the mean
        // of the vertices, and with four corners that mean sat on the apex of the
        // defenceman's triangle.
        { at: 'point:right:far', dx: -23, dy: 4 },        // (-48, 24)
        { at: 'top-of-circle:right:far', dx: 1, dy: 2 },  // (-53, 24)
        { at: 'top-of-circle:left:far', dx: 1, dy: 8 },   // (-53, -14)
        { at: 'point:left:far', dx: -18, dy: 6 },         // (-43, -14)
      ],
    },
  ],

  players: [
    { id: 'A1', team: 'opp', pos: 'F', at: A1_2ON1, label: 'puck carrier' },
    { id: 'A2', team: 'opp', pos: 'F', at: A2_2ON1, label: 'cross-ice option' },
    { id: 'D',  pos: 'D', at: D_2ON1,               label: 'owns the pass' },
    // On the line from the net to the carrier, a few feet out: "square to the
    // shot, correct depth, set and stopped before release."
    { id: 'G',  pos: 'G', at: { at: 'goal-line::far', dx: 3.5, dy: 2 }, label: 'owns the shooter' },
  ],

  routes: [
    { from: A1_2ON1, to: RELEASE_2ON1, kind: 'carry', bow: -2 },
    { from: A2_2ON1, to: { at: 'faceoff-dot:left:far', dx: -3, dy: 12 }, kind: 'skate', bow: 2 },
    // "Match the retreat speed of the attack and stay on the defensive side of
    // both." Stops at the high slot, because backpedalling behind your own goal
    // line is listed in the same numbered list as the error.
    { from: D_2ON1, to: { at: 'high-slot::far', dx: 1, dy: -2 }, kind: 'backward', bow: 0 },
    // The conceded shot. Stops 7.4 ft short of the goaltender: a route must not
    // terminate on another player's glyph.
    { from: RELEASE_2ON1, to: { at: 'goal-line::far', dx: 9, dy: 7 }, kind: 'shot' },
  ],

  puck: { at: 'point:right:far', dx: -24, dy: 3 },
};

/* ------------------------------------------------------------------ *
 * 3 · The 2-on-2, with the attackers crossing
 * ------------------------------------------------------------------ */

// TWO attackers, TWO defencemen. Even numbers are the whole premise of the
// section — "even makes people relax" — so a third glyph of either team destroys
// the picture's claim, exactly as in the 2-on-1 above.
//
// ⚠️ WHY THE DEFENCEMEN CARRY NO ROUTE, AND WHY THAT IS TWO ARGUMENTS RATHER THAN ONE.
// The precedent is nz-stand-up-at-the-line in neutral_zone_systems.mjs, which records
// both halves. (1) The read is the teaching point and a still frame must not settle
// it: the section says "either follow your man through the crossing or call a clean
// switch — but do not do half of each", and a drawn defender route picks one. Crossed
// D routes are "follow"; uncrossed ones are "switch". (2) A crossing rush is where a
// beginner reaches for a hit, and with no defender route nothing in this frame can
// finish into an attacker.
//
// ⚠️ AND THE GEOMETRY FORCED THE SAME ANSWER INDEPENDENTLY, which is worth recording
// because it will come back if anyone tries to add those routes later. Man-on-man on a
// 2-on-2 puts each defenceman INSIDE his man (gapAndAngle's whole teaching), and a
// crossing attacker therefore skates at the OTHER defenceman by construction. Every
// layout tried with the attackers' arrows completing the exchange put a tip inside
// ARRIVAL.noArrow of a defenceman with him ahead of the tangent — 8.60, 8.25, 7.21 and
// 5.10 ft in four separate attempts. The routes below stop in front of the defence
// instead, which is also the honest moment: this is the instant the read has to be
// made, not the instant it has been resolved.

// The two attackers, level with each other in the neutral zone, one on each side.
// `point:*:far` is used here purely as a neutral-zone landmark, as it is in the 2-on-1
// above and in 26 other anchors across three modules; see rink.json's note on `point`.
const A1_2ON2 = { at: 'point:right:far', dx: 13 };          // (-12, 20) carrier, right
const A2_2ON2 = { at: 'point:left:far', dx: 13 };           // (-12, -20) second man, left
// Where each route stops: on the far side from where it started, still in front of the
// defence. Both are 12.37 ft from the nearer defenceman, against a 9.0 ft bar.
const A1_TIP_2ON2 = { at: 'point:left:far', dx: -9, dy: 6 };   // (-34, -14)
const A2_TIP_2ON2 = { at: 'point:right:far', dx: -9, dy: -6 }; // (-34, 14)
// Each defenceman is INSIDE his man — 9 ft nearer the middle of the ice (A1 at y 20,
// D1 at y 11) — and level with his partner, retreating together. y is +/-11 rather
// than +/-10 so the two identical labels sit 22 ft apart; at 16 characters they are
// inside the 18-character ceiling the header note sets. ⚠️ THIS READ "8 ft" AND
// RESOLVED AGAINST NEITHER THE OLD +/-10 NOR THE CURRENT +/-11: it was a fossil of a
// layout that no longer exists, and a reviewer measured it rather than reading it.
//
// ⚠️ WHY THE 35.2 FT GAP WAS NOT TIGHTENED, because it will be raised again. A1 at
// (-12, 20) is hypot(34, 9) = 35.17 ft from D1 — the loosest gap in this module, and
// the section this diagram heads says "holds a TIGHT gap". Three fixes were offered
// and all three were declined, for reasons that are about this file rather than taste:
//   MOVING THE COORDINATES buys almost nothing. A crossing needs ~34 ft of lateral
//     travel, and the tips must stop 12.37 ft short of the nearer defenceman to clear
//     the 9 ft ARRIVAL.noArrow bar (four earlier layouts were rejected at 8.60, 8.25,
//     7.21 and 5.10). Attackers-to-defence therefore cannot be less than the route's
//     x-travel plus ~12 ft. The best layout tried that keeps both attackers in the
//     NEUTRAL ZONE and the tip margin unchanged reaches 29.4 ft — still ~5 stick
//     lengths, so it moves a number without reaching "tight" and adds geometry risk
//     for it. Half a fix, in the one diagram whose teaching point is "never half of each".
//   `kind: 'pressure'` IS NOT AVAILABLE. It renders as a plain line ending in two bars
//     — the sudden-stop/checking-pressure mark, meaning ARRIVE AND STOP — and A1 is the
//     PUCK CARRIER. It would drop his arrowhead and his `carry` wave, so the notation
//     would say the attacker stops on the blue line without the puck.
//   SO THE CAPTION SAYS IT INSTEAD, and says it out loud rather than by omission: the
//     frame is the instant the crossing begins, the drawn gap is not the one to copy,
//     and what the section actually asks for is a gap that shrinks and never grows —
//     which is the document's own `Key:` fact, and which the drawn routes do satisfy
//     (nearest defenceman 35.17 ft at the start, 12.37 ft at the tips).
// ⚠️ Do NOT restate the ladder in feet anywhere here. Converting stick lengths to feet
// by inventing a 6 ft stick is the recorded root cause of a false clause in
// `rush-gap-and-angle`'s caption, 300 lines above; no book allows a stick over 65 in.
const D1_2ON2 = { at: 'blue-line::far', dx: -21, dy: 11 };  // (-46, 11)
const D2_2ON2 = { at: 'blue-line::far', dx: -21, dy: -11 }; // (-46, -11)

const twoOnTwo = {
  id: 'rush-2-on-2',
  title: '2-on-2 rush with a crossing',
  owner: OWNER,
  half: false,
  width: 900,

  caption:
    'A 2-on-2 with the two attackers crossing, the attack moving right to left toward the defended ' +
    'net at the left. ' +
    // ⚠️ SHORTENED 23 October 2026 (caption echo). Cut: the "even numbers make people relax"
    // sentence, which the paragraph above the marker states with its own disclosure; and the
    // zone alternative's mechanism and trade-off, which the bullet directly below states in
    // full. This diagram has ONE host, its owner, so nothing was lost to any listener. The
    // alternative is still NAMED here, and the gap-shrinks-never-grows point and the safety
    // reason for drawing no route were kept — neither is in the host prose.
    // ✂️ Caption wave, 20 Nov 2026 (806 -> 704 chars), WORDING ONLY. One host, the owner; its facts
    // block directly above the marker voices man-on-man, zone, find out, and follow-or-switch.
    // Cut: "rather than a distance measured off a picture" (the drawn-wide reason already says the
    // gap is not the one to copy) and the "for two reasons ... The second reason is" scaffolding.
    // KEPT: the alternative and find-out, the shrinks-never-grows gap, never half of each, and the
    // safety reason for drawing no route (a beginner reaching for a hit), which the host does not
    // voice -- with its causal link restated ("No route is drawn for safety too") after review.
    'Drawn man-on-man: each defenceman takes one attacker and holds ' +
    'their gap on the inside of them; zone is the realistic alternative, so find out which your ' +
    'team plays. The gap is drawn wide because the crossing is only ' +
    'beginning; aim for a gap that shrinks the whole way in and never grows. ' +
    // W602 (21 Nov 2026), caption-echo census: "follow your man or call a clean switch, never
    // half of each" is CUT; the only host voices it in the facts block's Action: line directly
    // above the marker and the "Communicate the switch" bullet below. The safety reason for
    // drawing no route is KEPT verbatim after the colon; "too" went with the first reason.
    'Neither defenceman is drawn with a route, and that is for safety: a crossing rush is ' +
    'exactly where a beginner reaches for a hit instead of holding their position.',

  describe:
    'The full sheet, the defended net at the left with the goalie in it. Exactly two opposition ' +
    'forwards and two own defencemen, and nobody else. The two forwards are level with each other out ' +
    'in the neutral zone, one on each side of the ice, and each has a skating route running diagonally ' +
    'across to the far side; the two routes cross each other in the middle of the ice just inside the ' +
    'defending blue line. Both routes stop well short of the defencemen. The two defencemen are level ' +
    'with each other inside the defending zone, one either side of the middle, each nearer the middle ' +
    'of the ice than the forward who started on their side. Neither defenceman has a route drawn at ' +
    'all. The puck is with the forward who starts at the top of the picture.',

  players: [
    { id: 'A1', team: 'opp', pos: 'F', at: A1_2ON2, label: 'puck carrier' },
    { id: 'A2', team: 'opp', pos: 'F', at: A2_2ON2, label: 'the second man' },
    // The same label on both, as the 3-on-2 default does with "takes the wide man":
    // the read is identical for the two of them and naming it twice is the point.
    { id: 'D1', pos: 'D', at: D1_2ON2, label: 'follow or switch' },
    { id: 'D2', pos: 'D', at: D2_2ON2, label: 'follow or switch' },
    { id: 'G',  pos: 'G', at: OWN_G },
  ],

  routes: [
    // Bowed APART rather than together. Mirrored bows of the opposite sign keep the two
    // curves crossing once, cleanly, at a single point; bowing them toward each other
    // runs them side by side through the crossing and muddies it. With these bows the
    // curves cross at (-26.1, 0) — the middle of the ice a foot inside the blue line.
    { from: A1_2ON2, to: A1_TIP_2ON2, kind: 'carry', bow: -2 },
    { from: A2_2ON2, to: A2_TIP_2ON2, kind: 'skate', bow: 2 },
  ],

  puck: { at: 'point:right:far', dx: 9, dy: -1 },           // (-16, 19)
};

/* ------------------------------------------------------------------ *
 * 4 · The 3-on-2, the common default
 * ------------------------------------------------------------------ */

// THREE attackers, TWO defencemen, plus the backchecking centre the section says
// the middle belongs to. The third own player is not a third defender against the
// rush — the count in the name is attackers on defencemen — and the caption says
// so, because a reader who counts glyphs will otherwise read this as a 3-on-3.
const A1_3ON2 = { at: 'point:right:far', dx: -6, dy: 6 };   // (-31, 26) wide right, carrier
const A2_3ON2 = { at: 'blue-line::far', dx: -4, dy: 5 };    // (-29, 5)  middle
const A3_3ON2 = { at: 'point:left:far', dx: -6, dy: -6 };   // (-31, -26) wide left
const C_3ON2  = { at: 'blue-line::far', dx: 12, dy: -5 };   // (-13, -5) backchecker, behind the play

const threeOnTwoDefault = {
  id: 'rush-3-on-2-default',
  title: 'Defending a 3-on-2: two wide',
  owner: OWNER,
  half: false,
  width: 900,

  caption:
    'A 3-on-2 defended "two wide, middle to the backchecker", with the ' +
    'attack moving right to left toward the defended net at the left. ' +
    // W602 (21 Nov 2026), caption-echo census: "each defenceman takes an outside attacker and
    // neither chases the carrier" is CUT. Both hosts say it next to the marker:
    // defending_the_rush.md's bullets directly after the pair, goaltender.md's 3-on-2s paragraph
    // and its facts Convention: line. The legend for the third own glyph is kept, AFTER the
    // defencemen sentence so "third" follows the two it counts from (site-reviewer, W602).
    'The two defencemen retreat level with each other, the ' +
    'middle sealed between them — a staggered retreat opens a ' +
    'diagonal seam straight to the slot — and stop above the circles rather than backing all ' +
    'the way to the goal line. ' +
    'The third own player in the picture is the backchecking centre, who has the middle attacker. ' +
    // ⚠️ "the realistic alternative is the next diagram" IS GONE, and this one mattered.
    // The pair is borrowed into positions/goaltender.md as well as its owner, and it is
    // adjacent in both today (:858/:860 and :526/:528) — but a pointer at a neighbour is
    // what the style guide's deixis rule forbids, and NAMING the alternative costs the same
    // words while surviving any marker move in either host. `rush-3-on-2-alternative`'s own
    // caption names itself in these words, so the two still resolve to each other.
    // ⚠️ SHORTENED 23 October 2026 (caption echo). Both hosts — the owner and
    // positions/goaltender.md — state in their own prose that the two systems fail in
    // different directions and that mixing them is worse than either, so that clause was cut
    // here. The "backchecker not coming" read was cut too: the owner's bullet below the marker
    // and its `Read:` fact carry it, and it is a defenceman's read, not the goalie's.
    'This is the two-wide default, a coaching choice rather than a law: the realistic ' +
    'alternative is strong side takes the puck and weak side splits, so ask your coach which you play.',

  describe:
    'The full sheet, the defended net at the left. Three opposition forwards abreast just inside the ' +
    'defending blue line: one wide at the top of the picture carrying the puck, one in the middle, one wide at the bottom. Two own ' +
    'defencemen level with each other about twenty feet nearer the defended net, one in each outside lane ' +
    'just inside the faceoff dots, each with a backward-skating route that ends level with the other and ' +
    'above the circles. One own forward, the backchecking centre, is behind the play up-ice and takes a ' +
    'route that passes inside the middle attacker and finishes slightly nearer the defended net than they ' +
    'are — their inside hip, not their back pocket. The goalie is in the crease.',

  players: [
    { id: 'A1', team: 'opp', pos: 'F', at: A1_3ON2, label: 'carrier, wide' },
    { id: 'A2', team: 'opp', pos: 'F', at: A2_3ON2, label: 'the middle' },
    // labelHint (W440 review): pins the pre-W440 slot beside A3. C's hint below otherwise
    // pushed this label up under C's arrowhead, where it read as C's assignment ("C -> far
    // wide man"), which is D2's job, not the backchecker's.
    { id: 'A3', team: 'opp', pos: 'F', at: A3_3ON2, label: 'far wide man', labelHint: [22.49, -2.02] },
    // Just inside the dots: wide enough to own the outside attacker, tight enough
    // that "the middle sealed between you" is true rather than decorative.
    { id: 'D1', pos: 'D', at: { at: 'top-of-circle:right:far', dx: 6, dy: -2 }, label: 'takes the wide man' },
    // labelHint (W440): pins the slot this label already had, under D2. Unpinned, the
    // knock-on of C's hint below sent it above D2, onto the top arc of its own circle.
    { id: 'D2', pos: 'D', at: { at: 'top-of-circle:left:far', dx: 6, dy: 2 },   label: 'takes the wide man', labelHint: [0, -14.5] },
    // labelHint (W440): below the centre circle, centred so the red line falls between "the"
    // and "middle". The placer's slot straight under C ran the words along the circle's left
    // arc, and W403 found no clear slot: at this sheet's scale the blue-to-red gap (25 ft) is
    // narrower than the words, so one line must cross them. Placement only.
    { id: 'C',  pos: 'F', at: C_3ON2, label: 'takes the middle', labelHint: [10.35, -14] },
    { id: 'G',  pos: 'G', at: OWN_G },
  ],

  routes: [
    { from: A1_3ON2, to: { at: 'faceoff-dot:right:far', dx: 6, dy: 8 }, kind: 'carry', bow: -2 },
    // Retreating together: same start depth, same end depth, a flat line.
    { from: { at: 'top-of-circle:right:far', dx: 6, dy: -2 },
      to:   { at: 'top-of-circle:right:far', dx: -8, dy: -1 }, kind: 'backward' },
    { from: { at: 'top-of-circle:left:far', dx: 6, dy: 2 },
      to:   { at: 'top-of-circle:left:far', dx: -8, dy: 1 },  kind: 'backward' },
    // "Take a route that puts you inside them, between them and your net, even if
    // that route is slightly longer. Arrive at their inside hip, not their back
    // pocket." The route passes 8.1 ft clear of the middle attacker (A2_3ON2, at
    // (-29, 5)) on the inside and finishes 5 ft goal-side of them, 8.6 ft away —
    // past them, not at them. These read 6.8, 4 and 7.2; none of the three
    // resolves against the current endpoints, and no anchor in this diagram has
    // moved, so they are fossils of an earlier dx/dy on this route rather than of
    // a rink.json change. The argument is unharmed — every clearance grew.
    { from: C_3ON2, to: { at: 'blue-line::far', dx: -9, dy: -2 }, kind: 'skate', bow: 1.5 },
  ],

  puck: { at: 'point:right:far', dx: -9, dy: 5 },
};

/* ------------------------------------------------------------------ *
 * 5 · The 3-on-2, the realistic alternative
 * ------------------------------------------------------------------ */

// Same three attackers in the same places as the default diagram, on purpose: the
// only thing that changes between the two pictures is what the defence does, and
// that is the whole reason both are drawn.
const D1_ALT = { at: 'point:right:far', dx: -15, dy: 2 };   // (-40, 22) strong side, on the puck
const D2_ALT = { at: 'blue-line::far', dx: -17, dy: -10 };  // (-42, -10) weak side, dropped off
const C_ALT  = { at: 'blue-line::far', dx: 14, dy: -8 };    // (-11, -8)

const threeOnTwoAlternative = {
  id: 'rush-3-on-2-alternative',
  title: 'Defending a 3-on-2: strong side on the puck',
  owner: OWNER,
  half: false,
  width: 900,

  caption:
    // ⚠️ OPENED "The same 3-on-2" AND CARRIED "the positions they hold in the previous
    // diagram" — two of the exact forms the style guide's deixis rule names, in a caption
    // borrowed into positions/goaltender.md as well as its owner. Both are replaced by
    // NAMING the other diagram — "the two-wide default", which is what that caption calls
    // itself — so the pair still cross-references and neither half depends on adjacency.
    // ✂️ SHORTENED 8 November 2026 (SG208, 1,092 chars). Two hosts, both rendered 8 Nov:
    // defending_the_rush.md :631 (chunk 40) and goaltender.md :1016 (chunk 67). No rule or
    // safety limb is in this caption; every cut is tactical restatement.
    //   - "which attacker it will be is not fixed, and this picture does not fix it either"
    //     -> "which attacker it will be is not fixed" (the half about the picture restates it).
    //   - "exactly as they would on a 2-on-1", "and plays it as", "specifically": wording.
    //   - the trade sentence is compressed, not dropped: defending_the_rush.md voices it in
    //     full at :639 (chunk 41, next); goaltender.md voices only "they fail in different
    //     directions" (:1005, :1012, chunk 66), so both halves of the trade stay here.
    // KEPT: the system's name and its "ask your coach" close, the two-wide cross-reference by
    // NAME (never "the previous diagram"; see the note above), and why the backchecker's route
    // ends in open ice.
    // ✂️ Caption wave, 20 Nov 2026 (864 -> 772 chars). CUT the orientation clause "with the attack
    // moving right to left toward the defended net at the left": in BOTH hosts (defending_the_rush.md
    // :599, goaltender.md :1033) rush-3-on-2-default is embedded directly before this marker and its
    // caption states that orientation; the two pictures share it, and "only the defence has changed"
    // says so. ⚠️ DECLARED PAIR: scripts/check_caption_pairs.py DEPENDENCIES now requires
    // rush-3-on-2-default directly before this diagram (added W541); if either host stops embedding
    // it there, that check reports it and the orientation clause must come back. Wording: "as a 1-on-1" -> "1-on-1". Every tactical limb kept.
    'A 3-on-2 defended the realistic alternative way, "strong side takes the puck, weak side ' +
    // ✂️ W464, 18 Nov 2026 (162 words before): wording only. Every limb above is still here —
    // the cross-reference by name, the open-ice route and why, both halves of the trade
    // (goaltender.md chunk 067 voices only "they fail in different directions"), and the ask.
    'splits": the ' +
    'attackers stand as in the two-wide default, and only the defence has ' +
    // W602 (21 Nov 2026), caption-echo census: the two defencemen's jobs are CUT (the system's
    // name already says them). defending_the_rush.md's blockquote after the pair and
    // goaltender.md's 3-on-2s paragraph both state them; the shaded-lane legend is kept.
    'changed. The weak-side defenceman is in the shaded lane. ' +
    // W464 follow-up, 18 Nov 2026: "The backchecker’s route" -> "The backchecking centre’s
    // route". The glyph is labelled C, as in the two-wide default (whose caption calls it "the
    // backchecking centre") and this diagram's own describe; naming it here ties the C to the
    // words. Label kept: C is the module's centre notation and the pair should match.
    'The backchecking centre’s route ends in open ice because it takes the third ' +
    'attacker, whichever that turns out to be, rather than the middle. ' +
    'This version never concedes the middle, but the weak-side defenceman covers two people ' +
    'and the far attacker gets more room; the two-wide default keeps three on three ' +
    'if the backcheck arrives and concedes the middle if it does not. Ask your ' +
    'coach which one you are playing.',

  describe:
    'The full sheet, the defended net at the left. The same three opposition forwards as the previous ' +
    'diagram: wide at the top of the picture with the puck, in the middle, and wide at the bottom. The strong-side defenceman has ' +
    'stepped up to about ten feet from the carrier, on the inside of them, and retreats backwards ' +
    'steering them toward the boards. The weak-side defenceman is much deeper and toward the middle, ' +
    'inside a shaded band drawn between the middle attacker and the far wide attacker, and drops off ' +
    'further down that band. The backchecking centre comes back through the middle of the ice behind the ' +
    'play, passing inside the middle attacker and finishing in open ice rather than on any one of them. ' +
    'The goalie is in the crease.',

  // The lane the weak-side defenceman splits, from the two attackers back to the
  // depth they have dropped to. Deliberately unlabelled: the label is drawn at the
  // polygon's centroid, which here is on top of the defenceman's glyph, and a
  // label written through a player is the rendering defect this project keeps
  // catching. The caption names the band instead.
  zones: [
    {
      points: [
        { at: 'blue-line::far', dx: -3, dy: 5 },     // (-28, 5)   level with the middle attacker
        { at: 'blue-line::far', dx: -19, dy: 5 },    // (-44, 5)
        { at: 'blue-line::far', dx: -19, dy: -26 },  // (-44, -26)
        { at: 'blue-line::far', dx: -3, dy: -26 },   // (-28, -26) level with the far attacker
      ],
    },
  ],

  players: [
    { id: 'A1', team: 'opp', pos: 'F', at: A1_3ON2, label: 'puck carrier' },
    { id: 'A2', team: 'opp', pos: 'F', at: A2_3ON2, label: 'the middle' },
    { id: 'A3', team: 'opp', pos: 'F', at: A3_3ON2, label: 'the far man' },
    { id: 'D1', pos: 'D', at: D1_ALT, label: 'takes the puck' },
    { id: 'D2', pos: 'D', at: D2_ALT, label: 'splits the two' },
    // W440: was "the third attacker" with no hint, whose words ran along the centre circle's
    // bottom arc (W403 found no clear slot). Moved below the circle it sat beside A3 and read
    // as A3's name, which the caption contradicts: which attacker it will be is not fixed. So
    // the label states the job, matching the default's "takes the middle" and the section's
    // "the backchecker's job becomes the third attacker". Below the circle; the red line
    // crosses at "the".
    // W558 labelHint (20 Nov 2026): [10.35, -14] put the words over a neutral-zone dot and the red
    // line. [10, -10] lifts them off the dot; the red line still crosses them (the label is ~23 ft and
    // the honoured slots all straddle it).
    { id: 'C',  pos: 'F', at: C_ALT,  label: 'takes the third', labelHint: [10, -10] },
    { id: 'G',  pos: 'G', at: OWN_G },
  ],

  routes: [
    { from: A1_3ON2, to: { at: 'top-of-circle:right:far', dx: 2, dy: 9 }, kind: 'carry', bow: -2 },
    // Strong-side D, tight gap, retreating and steering the carrier outside.
    { from: D1_ALT, to: { at: 'top-of-circle:right:far', dx: -1, dy: 1 }, kind: 'backward', bow: -1.5 },
    // Weak-side D drops off down the lane it is splitting.
    { from: D2_ALT, to: { at: 'high-slot::far', dx: 17, dy: -8 }, kind: 'backward' },
    // The backchecker comes back through the middle and stops in open ice, 11 ft
    // from the middle attacker and 16 from the weak-side defenceman — short of
    // the lane that defenceman is splitting, because arriving into it would draw
    // two defenders onto the same two attackers. Which attacker is "the third"
    // here depends on the rush; the section does not say, so this route does not
    // either.
    { from: C_ALT, to: { at: 'blue-line::far', dx: -1, dy: -6 }, kind: 'skate', bow: 2 },
  ],

  puck: { at: 'point:right:far', dx: -9, dy: 5 },
};

/* ------------------------------------------------------------------ *
 * 6 · Backchecking lanes
 * ------------------------------------------------------------------ */

// The play sits in the defending half so that centre ice is empty, because the
// shaded lane's label is drawn at the polygon's centroid — which is centre ice —
// and the first render wrote "the middle lane" straight through the centre's glyph.
const A1_LANE = { at: 'point:right:far', dx: -9, dy: 10 };   // (-34, 30) right lane, carrier
const A2_LANE = { at: 'blue-line::far', dx: -5, dy: 6 };     // (-30, 6)  middle-lane driver
const A3_LANE = { at: 'point:left:far', dx: -8, dy: -8 };    // (-33, -28) left lane
const W1_LANE = { at: 'point:right:far', dx: 13, dy: 11 };   // (-12, 31)
const C_LANE  = { at: 'blue-line::far', dx: 9, dy: -8 };     // (-16, -8)
const W2_LANE = { at: 'point:left:far', dx: 11, dy: -11 };   // (-14, -31)

const backcheckLanes = {
  id: 'rush-backcheck-lanes',
  title: 'Backchecking lanes on a rush',
  owner: OWNER,
  half: false,
  width: 900,

  // SG209, 8 November 2026: trimmed 1,039 -> 859. No rule or safety limb in this caption. Four
  // hosts, all rendered 8 Nov 2026. CUT the list of alternative assignments ("Other teams give
  // the middle to the first man back, and others pick up man-on-man from the puck outward, so
  // find out which yours runs"). Every host names those alternatives, as a coaching choice, in
  // the caption's own chunk or the one before:
  //   - how_to_watch_hockey.md:402 ("other teams give it to whoever is first back, or go
  //     man-on-man"), chunk 024, which after the trim is the caption's own chunk;
  //   - playing_without_the_puck.md:420 ("first man back takes the middle; others pick up
  //     man-on-man"), chunk 023, the chunk before;
  //   - winger.md:762 ("first man back takes the middle … man-on-man … Find out which your
  //     team plays"), chunk 057, the chunk before;
  //   - defending_the_rush.md:300 (facts Options, "find out which yours uses"), chunk 016,
  //     which after the trim is the caption's own chunk.
  // Also cut the reason clause "because this is about the three backcheckers" (a picture note).
  // KEPT: the coaching-choice statement itself (non-negotiable 7) and the universal "somebody
  // owns the middle", the lane geometry, the inside-hip instruction (how_to_watch_hockey voices
  // no inside hip near its marker) and the middle-lane driver.
  caption:
    // ✂️ Caption wave, 20 Nov 2026 (859 -> 792 chars), WORDING ONLY: the lane definition folded
    // into the opening sentence, "the attacker" and "the two" dropped, and the coaching-choice and
    // somebody-owns-the-middle sentences joined with "but". Every limb in the KEPT list above stands.
    'Backchecking lanes, with the attack moving right to left toward the defended net at the left: ' +
    'two outside lanes along the boards and the shaded middle lane between the faceoff dots, each ' +
    'running the length of the rink. In the standard assignment drawn, the centre ' +
    'takes the middle lane and the wingers the outside lanes, and each backchecker’s route bends ' +
    'inside their man: aim for their inside hip, not their ' +
    'back pocket, because you cannot defend anything from behind. ' +
    // The ranking this sentence used to carry — "the most commonly missed assignment in hockey" — was a
    // corpus-wide superlative with no source behind it, and a caption is the one place it reached a reader
    // as a caption rather than as prose. The mechanism is the teachable part and it survives; the league
    // table does not. Scope kept to the picture, which the picture can actually support.
    'The most dangerous player in the picture is the middle-lane driver, skating hard through ' +
    'the middle without the puck, who is missed because eyes go to the puck. ' +
    'The lane assignment is a coaching choice, but under every variant somebody owns the middle ' +
    'and nobody assumes it is somebody else. ' +
    'The defencemen are not drawn.',

  describe:
    'The full sheet, the defended net at the left, with a shaded band between the two faceoff dots ' +
    'running most of the length of the ice — the middle lane. Three opposition forwards attack, one in ' +
    'each lane: the carrier in the outside lane at the top of the picture, one driving hard through the shaded middle ' +
    'lane without the puck, and one in the outside lane at the bottom. Three own forwards are behind them, ' +
    'up-ice: a winger behind the carrier in the top lane, the centre behind the middle driver, and a ' +
    'winger behind the bottom-lane attacker. All three backcheck routes curve toward the middle of the ice ' +
    'and stop short of the attacker they are chasing, arriving inside them rather than behind them. ' +
    'The goalie is in the crease. No defencemen are drawn.',

  // "The middle lane between the faceoff dots." Held 9 ft short of each goal line
  // so the band does not sit over a net; the caption carries "the length of the rink".
  zones: [
    {
      label: 'the middle lane',
      // labelDx (W403): at the vertex mean, centre ice, the bold blue words crossed the
      // red line and the blue centre circle (same colour as the text). The band runs to
      // x 80, so the words move into the empty attacking half, between the blue line and
      // the faceoff circles, still inside the lane they name.
      labelDx: 55,
      points: [
        { at: 'faceoff-dot:right:far', dx: -11 },   // (-80, 22)
        { at: 'faceoff-dot:right', dx: 11 },        // (80, 22)
        { at: 'faceoff-dot:left', dx: 11 },         // (80, -22)
        { at: 'faceoff-dot:left:far', dx: -11 },    // (-80, -22)
      ],
    },
  ],

  players: [
    { id: 'A1', team: 'opp', pos: 'F', at: A1_LANE, label: 'puck carrier' },
    { id: 'A2', team: 'opp', pos: 'F', at: A2_LANE, label: 'middle driver' },
    { id: 'A3', team: 'opp', pos: 'F', at: A3_LANE },
    // labelHints: both "outside lane" labels sit IN the outside lane, off the shaded band's
    // edge. Unhinted, both lay along that edge and the upper one ran into the neutral-zone dot
    // (label audit, 3 Nov 2026).
    { id: 'W1', pos: 'F', at: W1_LANE, label: 'outside lane', labelHint: [20, -4] },
    { id: 'C',  pos: 'F', at: C_LANE,  label: 'middle lane' },
    { id: 'W2', pos: 'F', at: W2_LANE, label: 'outside lane', labelHint: [22, 3] },
    { id: 'G',  pos: 'G', at: OWN_G },
  ],

  routes: [
    { from: A1_LANE, to: { at: 'top-of-circle:right:far', dx: 2, dy: 10 }, kind: 'carry', bow: -2 },
    // The middle-lane driver arriving into the slot at speed, with no puck.
    { from: A2_LANE, to: { at: 'high-slot::far', dx: 8, dy: 2 }, kind: 'skate', bow: 1.5 },
    // Three backcheck routes, each bowed toward the middle of the ice: "take a
    // route that puts you inside them, between them and your net, even if that
    // route is slightly longer."
    //
    // Each one finishes INSIDE its man and past them, not at them. The first
    // version of this diagram ended all three short of their man on the line of
    // approach — 7 to 9 ft away and 2, 14 and 18 degrees off straight at them —
    // so the picture showed three players skating into three bodies. That is the
    // defect the section forbids in words ("you cannot defend anything from
    // behind ... arrive at their inside hip, not their back pocket") and it was
    // invisible in the source. Terminal angles are now 74 to 124 degrees off the
    // line to the man, with 8 ft or more of clearance.
    //
    // The wingers finish inside their man but still OUTSIDE the shaded middle
    // lane, at y 24 and -23 against dots at 22. An earlier version ended them at
    // 21 and -19, inside the middle lane — which is the centre's lane, in the one
    // diagram whose whole subject is that the wingers have the outside lanes.
    { from: W1_LANE, to: { at: 'point:right:far', dx: -15, dy: 4 }, kind: 'skate', bow: 9 },
    { from: C_LANE,  to: { at: 'blue-line::far', dx: -11, dy: -2 }, kind: 'skate', bow: 2 },
    { from: W2_LANE, to: { at: 'point:left:far', dx: -15, dy: -3 }, kind: 'skate', bow: -9 },
  ],

  puck: { at: 'point:right:far', dx: -12, dy: 9 },
};

/* ------------------------------------------------------------------ *
 * 7 · The trailer / late man
 * ------------------------------------------------------------------ */

const A1_TRAIL = { at: 'faceoff-dot:right:far', dx: 4, dy: 4 };    // (-65, 26) first wave, wide
const A2_TRAIL = { at: 'faceoff-dot:left:far', dx: -5, dy: 8 };    // (-74, -14) first wave, net drive
const A3_TRAIL = { at: 'high-slot::far', dx: 11, dy: 4 };          // (-58, 4)  the trailer, arriving
const D1_TRAIL = { at: 'faceoff-dot:right:far', dx: -4, dy: -3 };  // (-73, 19)
// (-81.25, -9.17), at the net front beside A2. W646: was dx -11, dy 12 (-80, -10). The two-character
// triangle grew to circumradius 4.5, and there its body ran 0.85 ft under A2's circle (0.04 ft with
// the old 3.6). Moved 1.5 ft straight away from A2, which leaves about 0.55 ft of paper between them:
// a 0.16 ft gap looked joined at phone size (site review).
const D2_TRAIL = { at: 'faceoff-dot:left:far', dx: -12.25, dy: 12.83 };
const F_TRAIL  = { at: 'blue-line::far', dx: -11, dy: -4 };        // (-36, -4)

const trailer = {
  id: 'rush-trailer',
  title: 'The trailer on a rush',
  owner: OWNER,
  half: false,
  width: 900,

  caption:
    // W464 follow-up, 18 Nov 2026: was "the attacker who arrives second". The picture draws
    // a first wave of two (A1, A2) and the trailer (A3) behind them, and the owner's prose
    // says "following the rush a few metres behind": the trailer arrives after the first
    // wave, not second.
    'The trailer, or late man — the attacker who arrives behind the first wave — with the attack moving right to left ' +
    // ⚠️ SHORTENED 23 October 2026 (caption echo). The owner's bullet below the marker states
    // the why (a defenceman who steps up hands the first wave the net), the trade-off and the
    // nobody-or-two consequence in full. This caption is also voiced into winger.md and
    // neutral_zone_systems.md, which do NOT carry the assignment in prose — so the default and
    // the named alternative stay here, with the instruction to ask. Only the elaboration went.
    // ✂️ W464, 18 Nov 2026 (161 words before). winger.md (chunk 047) and
    // neutral_zone_systems.md (chunk 041) still voice neither the assignment, its reason, the
    // alternative beside the marker, so those stay; the shout is compressed, not cut, because
    // winger.md voices it only in its Key Takeaways (078). CUT "The trailer is drawn here as a
    // forward; it is often a defenceman who has activated": the owner's paragraph directly above
    // the marker says "often a defenceman who has activated" (chunk 038); neutral_zone_systems.md
    // frames the late man as a forward who delays, and winger.md as the opposing F3, so neither
    // host needed the correction to the picture.
    'toward the defended net at the left. The first wave of two has pulled both defencemen low, and ' +
    'the trailer follows a few metres behind into the high slot with a clean, unopposed look. ' +
    'In the standard system, a low zone collapse behind a 2-1-2 forecheck, the defencemen stay with ' +
    'the first wave, because if either steps up the first wave gets the net, and the ' +
    'backchecking forward arriving from up-ice takes the trailer. That is an assignment rather than a law: some ' +
    'teams give the trailer to the weak-side defenceman and drop the third forward to the net front ' +
    'instead, so ask which your team runs. ' +
    'The defencemen see them before the backcheckers do: "trailer!" or "high!" is the shout.',

  describe:
    'The full sheet, the defended net at the left, the play in the defending zone. Three opposition ' +
    'attackers: one wide at the top of the picture with the puck, level with the faceoff dot, one driving the net front on ' +
    'the weak side, and a third — the trailer — well behind them both, skating into the high slot in ' +
    'the middle of the ice. Two own defencemen are low and occupied, one inside the wide carrier and one ' +
    'at the net front beside the weak-side attacker, neither of them near the trailer. One own forward is ' +
    'backchecking from up-ice; its route curves below the trailer and stops short of them rather than ' +
    'finishing at them. The goalie is in the crease. No contact is drawn anywhere in the picture.',

  players: [
    { id: 'A1', team: 'opp', pos: 'F', at: A1_TRAIL, label: 'first wave' },
    { id: 'A2', team: 'opp', pos: 'F', at: A2_TRAIL, label: 'first wave' },
    // labelHint: up and right of A3, with a leader. The placer's slot sat under D1 and read as
    // D1's (site review, 27 Oct 2026; HEAD had it too).
    { id: 'A3', team: 'opp', pos: 'F', at: A3_TRAIL, label: 'the trailer', labelHint: [12, 7.5] },
    { id: 'D1', pos: 'D', at: D1_TRAIL, label: 'occupied' },
    { id: 'D2', pos: 'D', at: D2_TRAIL, label: 'occupied' },
    { id: 'F',  pos: 'F', at: F_TRAIL,  label: 'takes the trailer' },
    { id: 'G',  pos: 'G', at: OWN_G },
  ],

  routes: [
    // The first wave, taking the defencemen low. The carrier's route stays outside
    // and stops above the goal line; nothing here runs across the goal mouth.
    { from: A1_TRAIL, to: { at: 'corner:right:far', dx: 4, dy: 1 }, kind: 'carry', bow: -2 },
    // The trailer arriving into the high slot — the position the section names.
    { from: A3_TRAIL, to: { at: 'high-slot::far', dx: 1, dy: 1 }, kind: 'skate', bow: 1 },
    // "Skate first, then look." A backchecker who sprinted from the turnover can
    // catch this player; one who is five metres behind cannot. The route finishes
    // 36 degrees off the line to the trailer and 14.1 ft short of them — it must
    // not read as skating into the man. (Read 54 degrees and 12 ft. The distance
    // grew and the angle narrowed, so this one is worth re-checking if the route is
    // ever moved again.)
    // ⚠️ The angle is DESCRIPTIVE, not a threshold, and this comment used to make it
    // operative — "36 degrees ... is the one that decides whether the arrowhead reads
    // as aimed at the player." No angular criterion is defensible: THE ARRIVAL
    // INVARIANT (scripts/lib/rink.mjs) is a distance-and-half-plane test precisely
    // because the books partition the circle at the target's shoulder line and a glyph
    // has no facing. What governs this route is that test, enforced by
    // scripts/check-arrivals.mjs — not a number chosen here.
    { from: F_TRAIL, to: { at: 'high-slot::far', dx: 21, dy: -6 }, kind: 'skate', bow: 2 },
  ],

  puck: { at: 'faceoff-dot:right:far', dx: 1, dy: 6 },
};

export default [
  gapAndAngle,
  twoOnOne,
  twoOnTwo,
  threeOnTwoDefault,
  threeOnTwoAlternative,
  backcheckLanes,
  trailer,
];
