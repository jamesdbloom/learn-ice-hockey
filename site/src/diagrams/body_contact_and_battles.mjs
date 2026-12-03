/**
 * Diagrams for content/technique/body_contact_and_battles.md.
 *
 * The section is the source of truth. Every player and every route below is one the
 * section that owns it describes; where the prose hedges, the caption hedges. Each
 * diagram names its own section in the banner above it: §2 "Angling", §6 "Receiving
 * a Hit Safely" (Case 1), §8 "Corner Battles", §9 "Net-Front Battles" (step 3).
 *
 * ⚠️ MOST OF THIS DOCUMENT IS UNDRAWABLE AND THAT IS NOT AN OVERSIGHT. It is the
 * corpus's second-longest document and for a long time it owned exactly one picture,
 * which looks like neglect and mostly is not: §3 is stick checks and NEITHER PUBLISHED
 * KEY THIS CORPUS DRAWS FROM HAS A STICK SYMBOL; §4, §5, §7 and §11 are a shoulder, a
 * hip, a wide low base, a stance, a pair of hands behind a body — postures, and a glyph
 * in this notation has no facing, no limbs and no posture. `skating.md` and
 * `puck_handling.md` correctly own ZERO diagrams for exactly that reason. What IS
 * drawable here is the handful of places where the teaching is a BEARING or a LINE
 * rather than a body, and those are the ones below. A picture manufactured to close a
 * count would be worse than none.
 *
 * FIRST DIAGRAMS EVER AUTHORED FOR content/technique/. Nothing in this directory
 * had a picture before, so there is no house precedent inside the section to
 * follow — the nearest neighbour is `rush-gap-and-angle` in defending_the_rush.mjs,
 * which §2 already BORROWS, under an explicit note that the distances in its
 * caption belong to that document and not to this one. This picture therefore
 * states no distance at all, in feet or in stick lengths. §2's own words:
 * "This section sets no distance of its own: what carries across is the geometry,
 * and nothing numeric."
 *
 * WHAT THIS PICTURE ADDS THAT THE BORROWED ONE CANNOT. §2 says so itself, in the
 * paragraph under the borrowed figure: "It is the same *principle* rather than the
 * same skill — that defender is travelling backward on a rush, where the four
 * things below are written for closing on a carrier in open ice." So the borrowed
 * picture draws BACKWARD skating on a one-on-one rush and this one draws a player
 * closing FORWARD in open ice, which is what the four numbered points are written
 * about. If that ever stops being true, this diagram loses its reason to exist and
 * should be cut rather than repaired — a diagram that restates its neighbour is a
 * second place a correction has to reach.
 *
 * ⚠️ THE SECTION IS SAFETY-BEARING AND THE PICTURE MUST NOT SHOW OR IMPLY CONTACT.
 * Hockey Canada Rule 7.3, quoted in §1 of the same document, makes it body checking
 * "when a player extends an arm, shoulder, or hip AFTER ANGLING an opponent" — so
 * the act this picture teaches sits one movement away from a penalty that is
 * illegal outright in a large part of the corpus's readership (USA Hockey 604(a):
 * banned at 12U and below, in all girls'/women's classifications and in all
 * non-check adult classifications). Consequences, all deliberate:
 *
 *   - the defender's route is `pressure`, which terminates in two bars. An
 *     arrowhead means "keep going through" and is what THE ARRIVAL INVARIANT in
 *     lib/rink.mjs exists to keep off a route that finishes near a person.
 *   - the route finishes on a PATCH OF ICE, not near the carrier at all: its tip
 *     is 14.5 ft from the nearest point of the carrier's drawn curve and 38.0 ft
 *     from his anchor. The arrival rule's 9 ft arrowhead threshold is not in play
 *     here and neither is its 2.9 ft tangent clearance; both are satisfied with
 *     room to spare, which is the point — this is not a picture of an arrival on
 *     a player.
 *   - no contact mark is drawn and none exists in the corpus's legend to draw:
 *     `bodycheck` is implemented in the renderer but deliberately has NO legend
 *     row, "because a legend that advertises a body-check glyph without saying who
 *     may legally deliver one is a contact instruction with no scope attached".
 *   - the caption carries §2's condition — "as long as you do not bump, push or
 *     shove them to do it" — because a picture read aloud is all a listener gets.
 *
 * ⚠️ THE SHADED BAND IS NOT LABELLED, AND THAT IS A CHOICE.
 * §2 writes: "Coaches call the middle **good ice** and the outside **bad ice**."
 * Those two phrases appear ZERO times in content/foundation/rink_map.md,
 * which owns the corpus's named regions — they are attributed in §2 to coaches, and
 * to a USA Hockey coaching write-up, not to a rink map. A diagram that writes a name
 * onto a patch of ice makes that name a region, and a band labelled "the high slot"
 * was once drawn at 3.14x the area its owner defines, in two diagrams, under captions
 * matching the owner's words, and passed every gate. So the band here carries no text
 * at all and the caption describes it in ordinary words instead.
 *
 * WHAT THE BAND IS, AND WHOSE GEOMETRY IT IS. rink_map.md owns both
 * halves of it, and it is worth quoting because they are the words §2's point 1 is
 * written on top of:
 *   §"Wide and middle" — "**Middle** = the central lane. ... 'take away the middle'
 *   means close that lane and force the play wide", and "**Wide** = out near the
 *   boards, in the outside lane."
 *   §"The neutral-zone dots" — "the four dots 5 ft outside each blue line, **44 ft
 *   apart**" and "they mark the standard lateral lanes for a neutral-zone setup."
 * So the WIDTH is the glossary's: 44 ft, edge to edge on the two faceoff-dot lines,
 * y = ±22, which rink.json carries as `faceoff.dot_y`.
 *
 * ⚠️ THE DEPTH IS THE PICTURE'S OWN AND NOTHING OWNS IT. The glossary calls the middle
 * a LANE and gives it no ends at all. The two drawn here — the centre red line and the
 * tops of the faceoff circles — exist only so the shading has an edge, and the caption
 * says so, which is the disclosure `rush-gap-and-angle` carries in its caption for the
 * same reason and which the "high slot" defect existed for want of.
 *
 * ⚠️ COST OF LEAVING IT UNLABELLED, STATED RATHER THAN HIDDEN: scripts/check_zones.py
 * only sees zones that carry a <text> label — its own docstring lists "a zone with no
 * text label" under what it cannot see. So this polygon is invisible to that worklist,
 * and the paragraph above is the review it would otherwise have got.
 *
 * WHY A HALF SHEET, IN ALL FOUR. §2's geometry is a curve changing direction — the
 * carrier's route turning from inward to outward — and the other three are a bearing
 * across a net front, two escapes out of a corner and a line into a corner. All four
 * are small, and a full sheet renders every dimension at half the size. The defended
 * net is at the right in every one of them, which is this corpus's convention for a
 * picture drawn from the defending side (all eight diagrams in
 * defensive_zone_coverage.mjs are `half: true` and say "the defended net at the right"
 * in their own describe text). The far net is not needed: nothing in any of the four
 * sections depends on it.
 */

// ---------------------------------------------------------------------------
// Angling — your route, not their route
// ---------------------------------------------------------------------------
//
// §2 "Angling — Legal in Every League", the four things you are managing:
//
//   "**1. Your route, not their route.** Skate at the ice they want, not at the
//    player. If they are trying to get to the middle, your line takes the middle
//    away and leaves them the wall."
//
//   "**2. Momentum back toward your own net.** Approach on an angle that leaves
//    you travelling *back* toward the goal you are defending, not sideways across
//    the ice. ... if they get rid of the puck, you are already going the right way
//    and you stay above them (between them and your net)."
//
// Points 3 (closing speed) and 4 (stick on the ice) are NOT drawn and cannot be: one
// is a speed, and the other needs a stick symbol, which neither of the two published
// keys this corpus draws from publishes — rules_primer.mjs records the same absence in
// terms. The caption says so, rather than letting the picture imply the list of four is
// complete.
//
// ⚠️ THE CONDITION IN POINT 1 IS LOAD-BEARING AND IS EASY TO DROP. It reads "**If**
// they are trying to get to the middle". A picture cannot draw a conditional, so the
// carrier is drawn doing the thing the condition names and the caption says that is
// the case being drawn. Drawing it without the hedge would turn a coaching read into
// a law of hockey, which is the cardinal rule of the style guide.

// The carrier: wide, in open ice, and trying to get to the middle. Six feet back from
// the neutral-zone dot along the ice and eight feet wide of it across, so he is plainly
// OUTSIDE the middle lane and heading into it.
const CARRIER = { at: 'neutral-dot:right', dx: -6, dy: 8 };      // (14, 30)
// Where his route actually finishes: turned back out toward the wall. Eight and a half
// feet short of the side boards — the route stops in open ice, because §2 draws no line
// into the boards, and the Hockey Canada interpretation it quotes ("steer or direct an
// opposing player into the boards") is a sentence about what is legal, not an
// instruction this picture is entitled to draw as a destination.
const CARRIER_TO = { at: 'top-of-circle:right', dx: -8, dy: 12 };  // (46, 34)

// The defender, inside him and a few feet nearer the net he is defending — "above
// them", in §2's word.
const D_FROM = { at: 'neutral-dot:right', dy: -18 };             // (20, 4)
// THE AIM POINT: a patch of ice inside the carrier and up-ice of him, not the carrier.
//
// Arithmetic, so the next editor can refute it rather than trust it.
//
// THE TURN, which is the one thing this picture has that the prose does not. The carry
// route is a quadratic Bezier with `bow: -14`: the chord (14,30)->(46,34) has length
// 32.25 and unit (0.992, 0.124), the perpendicular is (-0.124, 0.992), so the control
// point is the chord midpoint (30, 32) plus (-0.124, 0.992) * (-14) = (31.74, 18.11).
// The tangent where the carrier STARTS is control - from = (17.74, -11.89) — 34 degrees
// up-ice and INWARD toward the middle, which is the intent point 1 names. The tangent
// where he FINISHES is to - control = (14.26, 15.89) — 48 degrees up-ice and OUTWARD
// toward the wall. One route, no invented symbol, and an 82-degree swing between those
// two tangents says "he was going for the middle and finished going to the wall". That
// is why this is drawn as one bowed carry rather than as two routes, or as an
// "intended" route in a notation that has no such symbol.
//
// HOW CLOSE HE GETS TO THE MIDDLE, AND THAT HE NEVER ENTERS IT. Along that curve
// y(k) = 30 - 23.78k + 27.78k², whose minimum is 24.91 at k = 0.428, i.e. the point
// (28.6, 24.9). The carry glyph is a wave of amplitude 1.05 drawn at stroke 0.7, so the
// ink reaches 23.5 against the shaded band's edge at 22 — the route noses at the
// middle, comes within a couple of feet of it, and turns away without ever getting in.
// That is the picture teaching itself, and it is the reason the band is drawn at all.
//
// WHERE THE DEFENDER'S ROUTE ENDS, AND HOW FAR THAT IS FROM ANYBODY. Its tip (50, 18)
// lies 14.49 ft from the nearest point of the carrier's drawn curve (the minimum falls
// at k = 0.84) and 37.95 ft from the carrier's own anchor at (14, 30).
// It is four feet inside the middle lane and four feet up-ice of where the carrier's
// route finishes, so the defender ends the picture between the carrier and the goal he
// is defending — point 2's "you stay above them". The gap between the two routes closes
// as they run: 26.7 ft where they start, 16.5 ft where they end, which is the property
// §2 cares about and the only sense in which this picture says anything about distance.
//
// ⚠️ IT IS DELIBERATELY NOT DRAWN AS AN ARRIVAL BESIDE THE CARRIER. A real angle
// finishes with the two players a stride apart, and that is the seal, which
// §"Where the angle ends" hands to a different set of rules in every league. A still
// frame can depict arrival at a PLACE and never at a PERSON: the two facts that decide
// whether the next second is legal are the carrier's facing and what the defender does
// in the last two feet, and those are one undrawable and one movement over time. So the
// route stops where the ice is taken, and the caption carries the rest.
//
// ⚠️ AND IT IS NOT CLAIMED TO SIT ON THE CARRIER'S EXTENDED LINE. An earlier draft put
// the tip exactly on the ray leaving the carrier's start tangent and said so. That is a
// claim the geometry will not carry: extend that ray far enough to be up-ice of a
// carrier who has been turned outward and it lands 15 to 25 ft inside him, which draws
// two players with no visible relation to each other. The honest and smaller statement
// is the one above — inside him, up-ice of him, in the lane he was heading for.
const D_TO = { at: 'top-of-circle:right', dx: -4, dy: -4 };      // (50, 18)

// The puck, a stride ahead of the carrier and outside him. There is no stick symbol in
// either published key — rules_primer.mjs records the same absence — so what is visible
// is where the puck is, and the gap between a body and its puck is reach rather than a
// claim about which hand he carries it in. It sits 5.83 ft from his anchor, clear of
// the glyph's ink at 3.875 ft, and 5.19 ft off the drawn curve, so neither mark eats
// the other.
const PUCK = { at: 'neutral-dot:right', dx: -1, dy: 11 };        // (19, 33)

const anglingYourRoute = {
  id: 'angling-your-route',
  title: 'A defender’s angling route',
  owner: 'content/technique/body_contact_and_battles.md',
  half: true,
  labelFloor: true,
  width: 900,

  caption:
    'The defender’s line is aimed at the ice the carrier wants, not at the carrier. It noses at the ' +
    'shaded middle without getting into it and leaves the carrier the wall. That band is a lane, not a ' +
    'marking. The route ends in two bars on a patch of ice, not on a player — no contact is drawn, ' +
    'and where an angle ends depends on whether your league allows checking.',

  describe:
    'The defending half of the rink, with the net being defended at the right and our goalie in ' +
    'its crease. Two skaters and nothing else. An opposition forward carries the puck in open ice ' +
    'on the side drawn at the top of the picture, between the centre red line and the blue line and ' +
    'wide of the faceoff-dot line, with the puck a stride ahead of them and outside them. Their route ' +
    'is the skate-and-stickhandle wave: it leaves them heading up the ice and inward toward the ' +
    'middle, runs close along the edge of a shaded band without entering it, then swings up the ice ' +
    'and outward toward the side boards, finishing short of them with an arrowhead. Our defenceman ' +
    'stands inside the carrier and a few feet nearer the defended net. The defenceman’s route is a straight line ending ' +
    'in two short bars rather than an arrowhead: it runs up the ice and outward on a diagonal much ' +
    'more toward the defended net than across the rink, crosses the blue line, and stops inside the ' +
    'shaded band, ahead of where the carrier’s route finishes and well clear of the carrier. The shaded ' +
    'band is the middle lane, drawn between the two faceoff-dot lines from the centre red line down ' +
    'to the tops of the faceoff circles. The two routes start far apart and finish closer together. ' +
    'Nothing in the picture shows contact between the two players.',

  // THE MIDDLE LANE. Sides on the faceoff-dot lines at y = +/-22 (rink.json
  // `faceoff.dot_y`, owned by rink_map.md); ends at the centre red line
  // and the tops of the circles. UNLABELLED — see the warning in the file header for
  // why, and for what that costs.
  //
  // Every corner is an offset from a named position rather than a bare number, so the
  // 22 comes from the table and cannot drift: `neutral-dot` is (20, 22) and
  // `top-of-circle` is (54, 22).
  zones: [
    {
      points: [
        { at: 'neutral-dot:right', dx: -20 },   // (0, 22)   centre red line
        'top-of-circle:right',                  // (54, 22)
        'top-of-circle:left',                   // (54, -22)
        { at: 'neutral-dot:left', dx: -20 },    // (0, -22)
      ],
    },
  ],

  players: [
    // The carrier is the opposition, so SOLID; he is a forward, so a CIRCLE. Shape is
    // the position and fill is the team — the Hockey Eastern Ontario sheet's own
    // `● ○ Forward / Player` row, with this corpus's own assignment of open to the
    // reader's team.
    // labelHint (W642, 1 Dec 2026, labelFloor): ABOVE him, on a short leader, between his glyph
    // and the boards. The SG165 slot under him ([0, -11.8], a foot lower to clear the neutral-zone
    // dot) is refused at the floor size, and above him clears both the dot and his carry wave.
    { id: 'A1', team: 'opp', pos: 'F', at: CARRIER, label: 'wants the middle', labelHint: [3.7, 7.47] },

    // A TRIANGLE, BECAUSE HE IS A D. `pos` decides the shape.
    //
    // ⚠️ THE CHOICE OF POSITION IS THE ONE THING HERE THE SECTION DOES NOT SETTLE, so
    // it is recorded rather than left to look inevitable. §2's noun is "defenders" —
    // "This is how good defenders actually take the puck. Not by hitting people." —
    // and it is used generically, for whoever is closing; the section also says
    // "Angling is a skating skill before it is a defensive skill", and a backchecking
    // winger angles as often as a defenceman does. But every glyph in this notation
    // carries a position, there is no neutral shape, and the picture §2 already
    // borrows — `rush-gap-and-angle` — draws a D. So this is a D, and the
    // caption says "the defender" — §2's own word — rather than "the defenceman",
    // so that nothing in the words narrows a skill the section does not narrow.
    { id: 'D', pos: 'D', at: D_FROM, label: 'aims at the ice' },

    { id: 'G', pos: 'G', at: { at: 'crease', dx: -1 } },
  ],

  // NOT NUMBERED. Numbering asserts an order, and these two routes are simultaneous:
  // the angle only works because both are happening at once. `rush-gap-and-angle`
  // makes the same call for the same reason.
  routes: [
    // The carrier, skating with control of the puck. `bow: -14` is what makes the
    // route leave him heading inward and finish heading outward — see THE TURN and
    // HOW CLOSE HE GETS TO THE MIDDLE at D_TO for the arithmetic and for the check
    // that the curve never enters the shaded band.
    { from: CARRIER, to: CARRIER_TO, kind: 'carry', bow: -14 },

    // The defender. `pressure` — a plain line ending in two bars, which in this
    // corpus's notation means the route ENDS here rather than continuing through.
    // Not `skate`: an arrowhead says keep going, and what §2 asks for is to arrive.
    // Straight, with no bow: point 2 is about the direction of a line, and a bow
    // would blur exactly the thing the reader is being asked to look at. The line
    // runs (20,4) -> (50,18), which is 25.0 degrees off the axis pointing at the
    // defended net — 0.906 of the travel toward that net against 0.423 across the ice,
    // i.e. "back toward the goal you are defending, not sideways across the ice".
    { from: D_FROM, to: D_TO, kind: 'pressure' },
  ],

  puck: PUCK,
};

// ---------------------------------------------------------------------------
// Holding the net front, and the ice no body is moved into
// ---------------------------------------------------------------------------
//
// §9 "Defending the net front", step 3: "**Hold your position — never walk them out.** Once
// you have the inside position, stay there — low and wide, no lean, no push". Moving a screener
// can be called interference wherever you play, and where checking is barred an illegal check as
// well; the caption states it unconditionally, with no possession reason. The owner's step 3
// sets out the books.
//
// ⚠️ REDRAWN 29 September 2026, WITH THE OWNER'S APPROVAL. The id is unchanged because three
// documents embed it, but the picture is not the one the id names. It used to draw a
// defenceman BEHIND the forward, collinear with a solid forward-skating arrow running from the
// forward to the corner, under a design written for the old step 3 ("walk them out sideways
// — toward the corner"). After step 3 became "never walk them out", a diagram review found
// the geometry still read as "drive the screener to the corner", that the relabel "holds the
// inside" contradicted a D standing further from the net than the forward, and that the
// caption had grown to 290 words defending a route the prose now forbids. Relabelling and
// re-captioning could not fix a picture whose geometry was the instruction.
//
// So there is no route. The defenceman stands BESIDE the forward on the inside, and the
// hazard is drawn as a PLACE — a `danger` band over the goal frame and the goaltender — rather
// than as a direction of travel. Nothing in the picture moves.

// The attacker, planted on the spot he wants and NOT in the paint. `net-front` is (84, 0),
// which rink.json's own note warns is 1 ft INSIDE the crease on the centre line, so this
// glyph is offset off both axes: at (77.5, 6) it is 11.5 ft out from the goal line and 6 ft
// off centre, and the crease reaches neither — its front face is at x = 83 and it is never
// wider than |y| = 4. It is also 9.6 ft from the goaltender's mark.
const A_PLANTED = { at: 'net-front', dx: -6.5, dy: 6 };          // (77.5, 6)

// The defenceman, BESIDE him at the same depth and on the inside — nearer the centre line of
// the goal — which is the position step 1 wins and step 3 holds. Level with the forward (see
// below for the half foot), so neither reads as behind the other.
//
// ⚠️ THE 8 FT BETWEEN THEM IS A DRAWING CONSTRAINT AND NOT A HOCKEY ONE. Two glyphs closer
// than about 7.3 ft eat each other's halo; in the real thing these two are shoulder to
// shoulder. Clearances, from rink.mjs's own glyph geometry (triangle circumradius 3.6, apex
// toward +y, halo 1.0): the triangle's right-hand ink reaches x ~ 81.1 at y = -4, clear of
// the shaded band's front edge at x = 81.5 and of the crease arc; the goaltender's bare
// letter at (85, 0) is 8.2 ft away and has no halo. Half a foot up-ice of the forward only
// to buy that clearance; at this scale it reads as level.
const D_INSIDE = { at: 'net-front', dx: -7, dy: -2 };            // (77, -2)

// THE BAND: the goal frame and the goaltender, from the back of the net (x 92.33, the frame's
// back rail) out to 1.5 ft in front of the crease's apex, and 1 ft outside each post (the
// crease's own width, y = +/-4). ⚠️ IT USED TO STOP AT THE GOAL LINE (x 89), so the label
// "goal frame" named a net box — x 89 to 92.33 — that the shading did not cover. A diagram
// review found it on 29 September 2026; the band was extended rather than relabelled, because
// the caption voices "the shaded goal frame and goalie" in three documents. It is
// what a body moved across the front of your own net meets, and it is drawn as ice no body
// is steered into rather than as a route away from it.
//
// ⚠️ WHY IT COVERS THE PAINT AND NOT ONLY THE ICE IN FRONT OF IT. A band lying wholly
// outside the crease would shade the spot a screener legally stands on and the spot the
// defenceman is holding — the D's ink reaches x ~ 81.1 — and would point at empty ice
// rather than at the post and the goaltender, which are the hazard.
//
// ⚠️ LABELLED BY WHAT IS IN IT, NOT WITH A REGION NAME. "The goalmouth" is a named region
// owned by content/foundation/rink_map.md; writing it here would make this polygon a
// competing definition for `scripts/check_zones.py` to compare. The band CONTAINS
// `the-goalmouth` (x 83-89): 48 of its 86.6 sq ft, about 55% since the band was extended to
// the back rail, below check_zones' same-ice threshold, so the tool now lists the pair only
// under a shared y span (it reported 80% before the extension). The overlap is deliberate: the
// goalmouth is COVERAGE vocabulary in rink_map.md ("the weak-side defenceman owns the
// goalmouth"), a place a defender is sent, so labelling a no-body-steered-here band with it
// would contradict the owner. The label names the object;
// the goaltender's G is visibly inside the band and the caption names both. Its centroid
// sits on the G, so the label is nudged above the net, right of the forward's ink. labelDx 3.85
// from the vertex-mean centroid (86.9) kept the text at x 90.75, where it sat before the band
// was extended; since W642 (labelFloor) it is (3.0, 8.5), text at (89.9, 8.5) -- see the zone. The
// fill is a stronger `danger` red than the default because the crease paint under it
// otherwise swallows the tint.
const NF_BAND = [
  { at: 'goal-line', dx: 3.33, dy: -4 },                         // (92.33, -4)
  { at: 'goal-line', dx: -7.5, dy: -4 },                         // (81.5, -4)
  { at: 'goal-line', dx: -7.5, dy: 4 },                          // (81.5, 4)
  { at: 'goal-line', dx: 3.33, dy: 4 },                          // (92.33, 4)
];

// ⚠️ THIS CAPTION IS VOICED INSIDE THREE DOCUMENTS — body_contact_and_battles.md (the
// owner), positions/defender.md and positions/goaltender.md — so it must be true in all
// three and may not say "this section". It carries only what the picture needs: the
// cardinal-rule hedge (the D glyph otherwise reads as an assignment), the instruction, and
// what the shaded band is. The penalty ladder, the from-behind tariffs and the receiving
// posture live in all three hosts' prose and are not repeated here.
//
// ⚠️ NO `**bold**` IN A CAPTION. Captions are plain strings; remark-corpus.mjs's
// `captionNodes` splits at the first ⚠️ and makes EVERYTHING after it one `warn-inline`
// run, so the instruction sits after the glyph and the hedge before it.
const netFrontWalkOut = {
  id: 'net-front-walk-out-direction',
  title: 'Net-front coverage in your own end',
  owner: 'content/technique/body_contact_and_battles.md',
  half: true,
  labelFloor: true,
  width: 900,

  // W363 (16 November 2026): ORDER only, no word changed. captionNodes() ambers from the glyph
  // to the END, so the 332-char amber carried the hold-the-inside technique too. That sentence
  // now comes first as plain text; the glyph opens the two prohibitions, which close the
  // caption: never walk a screener out (and what it can be called), and move nobody into the
  // goal frame and goalie. Amber 329 -> 191 chars. It names no book, so it cannot read as a closed list.
  caption:
    'Your net front; who covers it is your team’s call. Hold the inside, no lean, no ' +
    'push, and lift their stick low on the shaft, well below their bottom hand, as the puck ' +
    'arrives, then let go. ⚠️ Never walk a screener out: it can be ' +
    'called interference wherever you play, and where checking is barred an illegal check as ' +
    'well. Move nobody into or across the shaded goal frame and goalie.',

  describe:
    'The defending half of the rink, the net being defended at the right with our goalie in ' +
    'its crease. Two skaters and no puck, and nothing moves: no route is drawn. An opposition ' +
    'forward stands in front of the net, about eleven and a half feet out from the goal line and ' +
    'six feet to the side drawn at the top of the picture, clear of the blue crease paint. Our ' +
    'defenceman stands beside them at the same distance from the goal line, on the inside, ' +
    'nearer the middle of the net. A red shaded band covers the goal and the goalie, from ' +
    'the back of the net to a foot and a half in front of the crease and a foot outside each ' +
    'post, labelled goal frame. The puck is at the point, not drawn. Nothing in the picture shows contact between the two skaters.',

  zones: [
    // W642 (1 Dec 2026), labelFloor: the zone label grows to 3.95 ft and is ~19.4 ft wide in
    // bold. At the old offset (3.85, 5.5) it ran from A1's glyph into the end boards. (3.0, 8.5)
    // lifts it above A1's shoulder, clear of him, inside the boards and under the trapezoid line.
    // W645 (3 Dec 2026): KEPT. Measured to real ink (check_diagram_labels.py), these letters reach
    // ~0.4 ft into A1's body and ~0.3 ft past the end boards. Every slot clear of both was worse
    // to read: at labelDy 9 to 11.75 the trapezoid line runs ALONG "frame" (check_label_paint
    // severe), and at (2.0, 12.25), clear in both tools, the site review found the words read as
    // a free-floating zone word stacked under "has the spot" rather than as the band's label.
    // Below the band they land on "holds the inside". Readable beat clean.
    { points: NF_BAND, label: 'goal frame', danger: true, fill: 'rgba(200,16,46,0.28)',
      labelDx: 3.0, labelDy: 8.5 },
  ],

  players: [
    // The opposition, so SOLID; a forward, so a CIRCLE. Shape is the position, fill is the
    // team — the Hockey Eastern Ontario sheet's `● ○ Forward / Player` row.
    { id: 'A1', team: 'opp', pos: 'F', at: A_PLANTED, label: 'has the spot' },

    // ⚠️ A DEFENCEMAN, AND THE SECTION DOES NOT SETTLE THAT. §9 names no position. The
    // owner of the assignment is content/systems/defensive_zone_coverage.md: under the
    // standard low zone collapse it is the weak-side defenceman, and under man-on-man
    // it is whoever's check went there, which can be a forward. The notation has no
    // position-neutral glyph, so this is a D because that is the commonest case, and the
    // caption's "who covers it is your team's call" says so rather than letting
    // the triangle read as an assignment.
    { id: 'D', pos: 'D', at: D_INSIDE, label: 'holds the inside' },

    { id: 'G', pos: 'G', at: { at: 'crease', dx: -1 } },
  ],

  // NO ROUTES. See the redraw note above: the only route this picture ever carried was the
  // one the corpus now forbids.
  routes: [],
};

// ---------------------------------------------------------------------------
// The two ways out of a corner
// ---------------------------------------------------------------------------
//
// §8 "Corner Battles", "You have less room and more escape routes to cover":
//
//   "The corner has boards on two sides, which helps you seal a player but also gives them
//    the option to spin either way — up the wall or out behind the net. Angle the puck
//    carrier so that the escape they have is the one you want them to take: **toward the
//    wall and up, away from the net, never back toward the slot.**"
//
// The whole of that is geometry, which is why it is drawn and most of §8 is not: "two
// players almost always beat one" is already drawn by `dz-collapse-corner`, which sends the
// centre down as the second body, and "whose corner is it" is a coverage question that
// `loose-puck-who-goes` and the defensive-zone module own.
//
// ⚠️ THE ESCAPE THAT MUST NOT BE LEFT IS NOT DRAWN AS A ROUTE, and that is deliberate. A
// third arrow from the carrier back toward the slot would have to run straight through the
// defenceman's glyph — he is standing in it, which is the point — and a route drawn through
// a player reads as a player skating through a player. It is carried by where the
// defenceman is and by the caption instead.
//
// ⚠️ AND THE SLOT IS NOT SHADED, THOUGH IT IS THE OBVIOUS THING TO SHADE. A tinted, labelled
// slot would be the clearest possible statement of "never back toward the slot" — and it
// would be a FOURTH definition of a corpus region living in a diagram module. The region
// belongs to content/foundation/rink_map.md, drawn once as `the-slot`; three
// modules each defining their own HIGH_SLOT is how a band came to be drawn at 3.14x the area
// its owner defines, in two diagrams, under captions matching the owner's words, and pass
// every gate. The cost of leaving it out is stated rather than hidden: a reader who does not
// already know where the slot is gets the word and not the picture, and `scripts/check_zones.py`
// has nothing here to compare.

// The carrier, in the corner with the puck and the boards on two sides of him. `corner:right`
// is (82, 34); at x = 79 the inner boards run at y = 41.1 on the corner arc, so this glyph
// stands 7.1 ft off the wall — close enough to be in a corner battle, far enough that its
// 3.275 ft of ink does not draw through the dasher and far enough off the top of the frame
// that the picture does not read as a player pinned against the edge of the page.
const C_CARRIER = { at: 'corner:right', dx: -3 };                // (79, 34)

// The puck, between him and the wall, which is §7's own instruction two sections earlier:
// "put the puck between your skates and the wall, put your body on the outside of it". It
// sits 5.3 ft from his anchor, clear of the glyph's ink, and 2.5 ft off the boards. An
// earlier draft had it at 4.6 ft and rendered as a dot stuck to the edge of his circle.
const C_PUCK = { at: 'corner:right', dx: 1, dy: 3.5 };           // (83, 37.5)

// The defenceman, arriving on an angle from the slot side rather than standing still.
// `faceoff-dot:right` is (69, 22).
const C_D_FROM = { at: 'faceoff-dot:right', dx: -8, dy: -4 };    // (61, 18)
// Where he arrives: on the carrier's INSIDE — 5 ft up-ice of him and 5 ft below him, i.e.
// between the carrier and the slot, and 7.1 ft from his anchor, outside the 3.275 ft of ink
// the carrier's glyph carries. That is the seal, and it is what leaves the wall and the ice
// behind the net as the only two ways out.
const C_D_TO = { at: 'corner:right', dx: -8, dy: -5 };           // (74, 29)

// ESCAPE 1: up the wall. Finishes 21 ft along the boards, short of the half-wall, with a
// small bow toward the wall so the route follows it rather than cutting across the ice.
// `half-wall:right` is (69, 38.5) and rink.json's note on that datum explains why it is
// 38.5 and not 42.5 — a player standing against the wall does not have their centre on the
// dasher.
const C_UP_WALL = { at: 'half-wall:right', dx: -10, dy: 0.5 };   // (59, 39)
// ESCAPE 2: out behind the net.
//
// ⚠️ THIS ROUTE PREVIOUSLY DID NOT GO BEHIND THE NET, AND FOUR LAYERS SAID IT DID. It ran
// (79,34) -> (92,7) with `bow: 6`, control (90.91, 23.10), giving x(k) = 79 + 23.81k -
// 10.81k² — MONOTONE, so its greatest x was 92 AT THE TIP, against a goal frame whose back
// face is at x = 92.33. It finished level with the back of the net and 4 ft outside the near
// post, and its terminal tangent (1.09, -16.10) ran 86 degrees ACROSS THE ICE, pointing at
// the frame. Rendered, it read as a player skating into the side of the goal. The body, the
// ` ```facts ` line, this caption and this `describe` all said "out behind the net" and the
// caption added "drawn curving round the back of the goal"; none of it was true of the
// picture. ⚠️ NO CHECK COULD SEE IT: the tip was 9.90 ft from the goaltender and the miss
// 7.46 ft, so `check-arrivals` was clean. The defect was the CLAIM, not the clearance.
//
// ⚠️ AND TWO OF THE NUMBERS IN THE COMMENT THAT REPLACED IT WERE WRONG WHILE ITS CONCLUSION
// WAS RIGHT. It said the route was "10.8 ft clear of the end boards at its widest" and the
// routes block said 9 ft; the true value was 8.0, at the tip, because x never turned over. It
// also said the route crossed the goal line 19.6 ft off centre; the curve gives 20.0. Only
// the 9.9 ft to the goaltender checked out. Re-derive these; do not carry them forward.
//
// THE ROUTE NOW DRAWN, arithmetic written out so the next editor can refute it rather than
// trust it. `behind-net` is (94, 0), so this tip is level with it and 10 ft to the WEAK side —
// past the far post, on the other side of the goal from the corner the carrier started in.
//   THE CHORD (79,34) -> (94,-10) has length 46.49 and unit (0.3227, -0.9465); the
//   perpendicular is (0.9465, 0.3227), so with bow 14 the control point is the chord midpoint
//   (86.5, 12) plus (0.9465, 0.3227) x 14 = (99.75, 16.52).
//   IT ACTUALLY PASSES BEHIND THE NET. x(k) = 79 + 41.50k - 26.50k² turns over at k = 0.783,
//   x = 95.25 — 4.75 ft off the end boards. y(k) = 34 - 34.96k - 9.04k² reaches the centre
//   line at k = 0.805, and x there is 95.24: the route crosses the middle of the ice 2.91 ft
//   BEHIND the back face of the goal frame and 4.76 ft short of the end boards, i.e. through
//   the gap the wraparound actually uses.
//   THE TERMINAL TANGENT is to - control = (-5.75, -26.52), unit (-0.212, -0.977) — 102
//   degrees, running ACROSS the ice behind the goal with a slight lean back up-ice. It points
//   at open ice on the far side, not at the frame, which is the half the old route got wrong.
//   THE DEPARTURE is control - from = (20.75, -17.48) — 40 degrees below the axis against a
//   chord at 71, so the bow swings the START through 31 degrees. ⚠️ That is the check the
//   file's other rebuild exists for: a quadratic's bow rotates BOTH ends, and 31 degrees is an
//   arc out toward the end boards rather than the hook that a bow big enough to bend the
//   finish onto a short chord produces.
//   MEASURED OFF THE DRAWN WAVE, not the centreline — the `carry` glyph is a wave of
//   amplitude 1.05 at stroke 0.7, so the ink is up to 1.4 ft either side. Read out of the
//   rendered SVG's own polyline: 1.86 ft from the goal frame, 9.19 ft from the goaltender's
//   anchor, 3.74 ft off the boards. Nothing is drawn through anything.
//   THE ARRIVAL INVARIANT IS NOT ENGAGED. The tip is 13.45 ft from the goaltender at (85, 0),
//   well outside the 9 ft (b) sets for an arrowhead, and (a) excludes a goaltender outright.
//   The only other player is the reader's defenceman at (61, 18), who lies behind the tip.
//   THE TRAPEZOID LINE at x = 94 sits at y = -12.36, so the arrowhead finishes 2.4 ft inside
//   it rather than on it. A tip at (93, -14) was drawn and rejected for landing on that line.
//
// ⚠️ RENDERED AND LOOKED AT, which is the only thing that could have caught the defect this
// replaces. Five endpoint/bow pairs were built and compared as pictures before this one.
const C_BEHIND = { at: 'behind-net', dy: -10 };                  // (94, -10)

// ⚠️ THE PIN CITATIONS WERE CORRECTLY SCOPED AND THAT LEFT A HOLE. IIHF 101.1 is Section 11,
// "Women's Hockey", and USA Hockey 604 is headed "(Competitive Contact Categories)" and scoped by
// 604(a) to 12U and below, all Girls'/Women's classifications and all non-check Adult play. So
// after the scoping, "what you pin is the puck and not the player" carried NO citation for the
// reader in a body-checking league — the one reader most likely to pin somebody.
//
// The rule that reaches that reader is USA Hockey Rule 622, `sources/usah.txt:4343-4356`, whose
// Note reads: "Holding is the action of a player wrapping their arms around an opponent or using a
// free hand to clutch, grab or hold the stick, jersey or body on the opponent. This includes
// wrapping one or both arms around the opponent along the boards in a manner that pins them
// against the boards and prevents them from playing the puck or skating…"; 622(a) makes it a minor.
// Its heading carries no category parenthetical, which is the contrast the caption draws, and the
// Casebook's three Rule 622 situations (`sources/usah_casebook.txt:14131-14181`) carve out nothing
// about the boards. `content/positions/winger.md:363` already said this in terms; the caption did
// not use it.
//
// ⚠️ NOT CLAIMED FOR EVERY BOOK, and deliberately. Hockey Canada 8.1 (`sources/hc_layout.txt:5324`)
// reaches the same act by a different route — "holds an opponent in any manner" — but it also
// permits "an arm in a strength move, by blocking their opponent, provided they have body position
// and are not using their hands in a holding manner", and its Interpretation 3 to Rule 7.5(a)
// (`hc_layout.txt:4889`) states that "Pinning a player to the boards at low speed and with minimal
// impact is permitted, even if contact is initiated from behind". That is a checking-from-behind
// interpretation rather than a holding one, but a caption that said "every book" would be wrong
// about the one most British and Canadian readers meet second.

const cornerEscapeRoutes = {
  id: 'corner-escape-routes',
  title: 'Escape routes from a corner',
  owner: 'content/technique/body_contact_and_battles.md',
  half: true,
  labelFloor: true,
  width: 900,

  // ⚠️ CAPTION SHORTENED 15 September 2026 to the owner's 25-50 word target. Any note
  // below was written against the longer text: a clause it names may no longer be in the
  // caption, and it is kept for its reasoning rather than as a description of the string.
  // ⚠️ SCOPE, ADDED: the sentence above answers a four-book question with a one-book rule, and
  // without this clause a British reader is left thinking 622 binds them. The corpus already
  // carries both halves — content/technique/puck_handling.md § "The boards are a free extra
  // defender" says "Do not carry that sentence into another book as a quotation" and that only
  // USA Hockey names the boards; § 12 of the owner names the four holding rules. Each general
  // wording below was read in the books on disk: NHL 54.1 (nhl_rules_layout.txt:5199) and IIHF
  // 54.1 (iihf_rules.txt:4595-4596) "restrains or impedes the progress of an opposing
  // Player"; Hockey Canada 8.1(a) (hc_layout.txt:5333) "holds an opponent in any manner";
  // USA Hockey 622 Note and 622(a) (usah.txt:4343-4356).
  // ✂️ W459 (18 November 2026), 181 -> 130 words. Single host, body_contact_and_battles.md
  // :1267. md_to_speech render 18 Nov, BEFORE the cut: caption chunk 109, sharing it with the
  // coaching-choice heading after it. AFTER the cut (re-rendered): the caption ENDS chunk 108 and
  // chunk 109 OPENS, two sentences in, on "Whose corner is it? This is a coaching choice, not a law
  // of hockey" (:1273), with its Convention facts (:1276) in the same chunk. CUT, each voiced beside
  // the marker: "Boards on two sides give the carrier two ways out" and "Angle the carrier so the
  // escape left open is toward the wall and up, away from the net" -- :1262 prose and the facts
  // Read/Action lines :1264-1265, in the caption's own chunk 108 directly before it; and the
  // coaching-choice / find-out sentence, for the reason above. KEPT: the never-toward-the-slot
  // instruction (folded into the third-escape sentence), the two-bars picture note, the
  // age-group/league/book find-out, pin the puck and not the player (owner limb at :1239 is chunk
  // 106), and never finish into the back of a player facing the boards. The glyph moved from the
  // picture note onto the instruction, so the amber is the instruction alone.
  caption:
    'Why a corner is harder to defend than a piece of wall, drawn in your own end with the net you ' +
    'are defending at the right. The carrier’s two ways out are drawn: up the wall, or out behind ' +
    // W507 (19 Nov 2026): "Your defenceman is standing in it" CORRECTED. The host (:1269) says
    // "your body is where it would be" -- the reader IS the drawn defender, not a teammate of the
    // reader's -- and the drawn D is arriving (a pressure route ending 7 ft short), not standing.
    // Drawn as a defenceman for the section's low-zone-collapse default; whose corner it is
    // opens the very next host section as a coaching choice.
    'the net. The third, back toward the slot, is the one you never leave open. You are the ' +
    'player drawn, a defenceman under this guide’s default, arriving on the carrier’s inside, and your body takes that route away, so ' +
    'it is not drawn. The route ends in ' +
    'two bars, meaning arrive and contain, and no contact is drawn. Whether an arrival like that may ' +
    'end in contact at all depends on your age group, your league and the book they play under. ' +
    '⚠️ Pin the puck and not the player. Never finish into the back of a player who is facing ' +
    'the boards.',

  describe:
    'The defending half of the rink, the net being defended at the right and our goalie in its ' +
    // "about six feet" was wrong and is now seven: the anchor (79, 34) lies 20.72 ft from the
    // corner arc's centre (72, 14.5), so it stands 6.98 ft off the boards' inner ink edge at
    // r = 27.7 and 7.28 ft off the dasher centreline at r = 28. Six matched neither, and the
    // module's own comment beside C_CARRIER already said 7.1.
    'crease. An opposition forward stands in the corner at the top of the picture, about seven ' +
    'feet off the side boards, with the puck drawn between them and the wall. Our defenceman is out ' +
    'toward the top of the faceoff circle on the same side; the defenceman’s route curves out toward ' +
    'the side boards and then turns to run toward the end boards, heading past the carrier’s net side, ending in two short bars rather than an arrowhead, about ' +
    'seven feet short of the carrier and on the side of the carrier nearer the middle of the ice. Two ' +
    'skate-and-stickhandle waves leave the carrier. One runs along the side boards away from the ' +
    'goal, finishing with an arrowhead about twenty feet up the wall. The other curves out toward ' +
    'the end boards and then round the back of the goal, passing through the gap between the back ' +
    'of the net and the end boards, and finishing with an arrowhead on the far side of the goal ' +
    'from the corner, pointing across the ice and well clear of the goalie. ' +
    'No route runs toward the middle of the ice, and no shaded ' +
    'region is drawn. Nothing in the picture shows contact between the two players.',

  players: [
    // W642 (1 Dec 2026), labelFloor: NO HINT, AND NEVER WRAPPED. At the floor size the W586 hint
    // [-1, -16] (text at (78, 18), under him and clear of the dot) no longer fits: the gap between
    // the defenceman's glyph and the behind-the-net wave is ~23 ft and the words need 26.5. A1 is
    // fenced in by his own two waves and the defenceman's route, so no slot anywhere reads as his
    // by nearness: a full grid of hints, one and two lines, found none. The placer's slot is above
    // the circle on a leader, nearer the D than A1 (box-to-glyph 11.8 against 15.0), which is what
    // HEAD already was (5.7 against 11.1) with a wider margin. Kept for the caption's "two ways out"
    // echo, on its leader. `labelWrap: false` because the two-line form drops to the sweep under
    // the circle beside the G (3.8 ft from it), which is worse.
    { id: 'A1', team: 'opp', pos: 'F', at: C_CARRIER, label: 'two ways out', labelWrap: false },

    // A D, because the section's own default has the low corner belonging to the strong-side
    // defenceman — "Under a low zone collapse, the low corner belongs to the strong-side
    // defenceman with the centre supporting". The caption says that is a coaching choice, in
    // the section's own words, rather than letting the triangle assert it.
    // labelHint (W556, 20 Nov 2026): the auto-placed slot put the words at (61, 8.3), straight
    // across the bottom arc of the faceoff circle (check_label_paint: "crosses a painted circle").
    // The label is 21 characters, ~33 ft wide at this size, so no slot beside the defenceman clears
    // both the circle and the blue line; [0, -17] parks it at (61, 1), in the open band of the slot
    // between the two end-zone circles (their arcs at y +/-7, hash ticks ending at |y| 5), which is
    // also the middle the label names. Tried with [0,-16], [-19,-6], [-20,-8], [-18,-8]: all passed
    // the placer and check_label_paint, but the side-of-D slots sit within ~0.1 ft of the blue line's
    // ink once the tool's box inset is removed.
    // W642 (1 Dec 2026), labelFloor: at the floor size [0, -17] was refused and the placer laid the
    // one-line label along the bottom arc of the circle (check_label_paint --severe "runs along").
    // Two lines, "takes / the middle away", at [-16, -12]: below and to the left of the D on a
    // leader, in the open ice between the circle and the blue line, crossing no paint.
    { id: 'D', pos: 'D', at: C_D_FROM, label: 'takes the middle away', labelHint: [-16, -12], labelWrap: true },

    { id: 'G', pos: 'G', at: { at: 'crease', dx: -1 } },
  ],

  // NOT NUMBERED. The defenceman's route and the carrier's options are simultaneous, and the
  // two escapes are alternatives rather than a sequence — numbering either pair would assert
  // an order the section does not.
  routes: [
    // `pressure` — a plain line ending in two bars. It aims at the carrier's inside shoulder
    // and stops 7.2 ft short of his anchor, outside his 3.275 ft of ink. A bar-ended route is
    // outside both limbs of the arrival invariant by design, and that is exactly what makes
    // it safe to point one at a player: an arrowhead would say keep going through him.
    // The bars finish 7.1 ft from the carrier's anchor, so no mark eats another.
    // ⚠️ W541 GEOMETRY FIX (20 Nov 2026, diagram-reviewer census, safety-reviewer ruling): the
    // STRAIGHT route's terminal direction (13, 11)/17.03, 40.2 deg, lay within ~5 deg of the
    // bearing from the tip to A1 (45 deg) and on through A1's back to the puck at (83, 37.5) --
    // the picture aimed the defenceman straight into the back of a player facing the corner,
    // while the caption says "never finish into the back of a player who is facing the boards".
    // The caption was right; the PICTURE was wrong. Ends and bars unchanged (C_D_FROM, C_D_TO
    // still on the slot side, 7.07 ft off A1's anchor). Moving the bars to A1's net-side shoulder
    // was rejected: it would block the drawn behind-the-net escape and break "your body takes
    // [the slot] route away".
    // bow 10.5, arithmetic (rink.mjs: control = chord midpoint + (-dy, dx)/len x bow):
    //   chord (61,18)->(74,29), d (13, 11), len 17.03; perpendicular (-0.6459, 0.7634);
    //   control = (67.5, 23.5) + 10.5 x (-0.6459, 0.7634) = (60.72, 31.52).
    //   TERMINAL TANGENT = to - control = (13.28, -2.52), unit (0.983, -0.186), -10.7 deg: the
    //   defenceman finishes moving ACROSS the slot side toward the net, not into the corner.
    //   Bearing tip -> A1 is (5, 5), 45 deg, so the tangent is 55.7 deg off it; the extended
    //   tangent passes A1's anchor at 5.84 ft (> 2.9 ft = the 3.275 ft glyph's ARRIVAL margin
    //   asked for). Closest curve point to A1 7.07 ft (the tip); to the puck 12.38 ft; curve
    //   max y 29.39, min x 60.99. Closest approach to escape 1's centreline 6.59 ft and to
    //   escape 2's 7.07 ft, so it crosses neither wave. check-arrivals ignores `pressure`, so
    //   these were measured by hand (scratchpad script) and must be re-derived on any change.
    { from: C_D_FROM, to: C_D_TO, kind: 'pressure', bow: 10.5 },

    // Escape 1, up the wall. `carry`, because he has the puck. bow -2 bulges the route
    // toward the boards so it follows the wall instead of cutting the corner off.
    // ⚠️ THIS SAID "4.3 ft off the dasher at its furthest" AND THE TRUE FIGURE IS 3.5.
    // The control point is (69.49, 38.44), so y(k) = 34 + 8.88k - 3.88k², whose derivative
    // 8.88 - 7.76k is positive throughout: the curve is MONOTONE and its closest approach to
    // the wall is the TIP at (59, 39), 3.5 ft off a dasher at y = 42.5 — not a mid-curve
    // bulge. Off the rendered wave's own polyline the ink peaks at y = 39.23 near x = 66,
    // i.e. 3.27 ft. Nothing is drawn through the boards either way, which is why no check
    // saw it; the number was simply wrong.
    { from: C_CARRIER, to: C_UP_WALL, kind: 'carry', bow: -2 },

    // Escape 2, out behind the net. bow 14 takes it out toward the end boards — 4.75 ft clear
    // of them at its furthest — and then round behind the goal and out the far side. The
    // derivation, and the route this replaces, are at C_BEHIND above; the one number that
    // matters here is that the curve crosses the middle of the ice 2.91 ft BEHIND the back
    // face of the goal frame, which is what makes "round the back of the goal" true.
    { from: C_CARRIER, to: C_BEHIND, kind: 'carry', bow: 14 },
  ],

  puck: C_PUCK,
};

// ---------------------------------------------------------------------------
// Arriving at the wall on an angle
// ---------------------------------------------------------------------------
//
// §6 "Receiving a Hit Safely", Case 1 — the first and best of THIS DOCUMENT'S three
// cases, quoted there in the manual's own words:
//
//   "**Case 1 — best of all: arrive on an angle, not perpendicular.** *"Skating into the
//    boards at an angle means better puck control and less risk of injury… When players
//    skate into the corners at an angle, the risk of hitting the boards with their helmets
//    first is greatly reduced. A leg or side or an arm will absorb most of the impact"*
//    (USA Hockey, *Introduction To Body Contact*, "Angling In"). Even better: **take the
//    puck off the wall before you get there**."
//
// ⚠️ WHY THIS IS DRAWABLE WHEN CASES 2 AND 3 ARE NOT. Case 2 is skates parallel, forearm and
// upper thigh to the boards, knees bent, lean into the impact. Case 3 is stick and gloves up
// and spread on the glass, arms out as a three-part shock absorber. Both are postures — a
// hip, a forearm, a chin — and a glyph in this notation has no facing, no limbs and no
// posture, so neither can be drawn and neither is. §6 itself says where Case 1 differs:
// "choosing your angle is a skating decision made several strides out". A decision made
// several strides out is a LINE, and a line is the one thing this notation is good at. The
// caption says in terms that the posture is the part the picture cannot carry, so that a
// reader does not take a drawn arrival for a complete instruction.
//
// ⚠️ THE PERPENDICULAR ARRIVAL IS NOT DRAWN BESIDE IT. Two routes into one corner, one good
// and one bad, was the first design and it fails twice over: their tips finish within a few
// feet of each other pointing different ways, which is the arrowheads-landing-on-each-other
// defect this corpus has already paid for, and the bad one is a line drawn head first into a
// wall. The contrast is carried in words. What the picture shows is the line that is right.
//
// ⚠️ AND THE FIRST VERSION OF THIS PICTURE WAS BUILT AND THROWN AWAY, WHICH IS WHY THE
// ARITHMETIC BELOW IS WRITTEN OUT. It started the skater at (63, 22) and used a bow of 18 to
// force the arrival parallel to the boards. Every number checked: the terminal tangent came
// out 8 degrees off the wall, the curve stayed 4.5 ft inside the dasher, nothing collided.
// RENDERED, it was a loop over the top of the faceoff circle, because a quadratic's bow
// rotates BOTH ends and rotating the finish onto the wall had swung the START through 70
// degrees — so the route left the skater heading straight ACROSS the ice at the boards,
// which is the opposite of the thing the section teaches, and the caption's own words "it
// leaves in open ice pointed at the corner" were false of the picture beneath them. No
// coordinate check could have seen that. Looking at it was the only thing that could.
//
// THE FIX IS A LONGER CHORD, NOT A BIGGER BOW. Starting the skater well up-ice makes the
// chord 46 ft, so a bow of 12 bends the finish onto the wall while moving the start through
// only 27 degrees — a gentle arc rather than a hook.
//
// Arithmetic, so the next editor can refute it rather than trust it. The chord
// (40, 14) -> (80, 37) has length 46.1 and unit (0.867, 0.499); the perpendicular is
// (-0.499, 0.867), so with bow 12 the control point is the chord midpoint (60, 25.5) plus
// (-0.499, 0.867) x 12 = (54.0, 35.9).
//   THE DEPARTURE is control - from = (14.0, 21.9), unit (0.539, 0.842) — up the ice and
//   toward the corner, 27 degrees off the chord. The skater sets off at the corner.
//   THE ARRIVAL is to - control = (26.0, 1.1), unit (0.999, 0.042) — running along the
//   boards. The wall's outward normal at (80, 37) is the radius of the corner arc, whose
//   centre is (72, 14.5) with radius 28: (8, 22.5)/23.9 = (0.335, 0.941). The dot product
//   is 0.3745, and off parallel is asin of that — equivalently 90 - acos — so the route meets
//   the boards 22.0 degrees off parallel. Drawn STRAIGHT from the same start the unit is the
//   chord's own (0.867, 0.499); its dot with the SAME normal is 0.7602, i.e. 49.5 degrees off
//   parallel — much nearer square to the wall. That difference IS the picture.
//   ⚠️ THIS LINE SAID "the dot product would be 0.539, which is 57 degrees", AND THE CAPTION
//   VOICED THE 57 TO A LISTENER. Two wrong steps landed on a plausible number: 0.539 is not a
//   dot product with anything — it is the x-component of the DEPARTURE unit (0.539, 0.842) two
//   lines above — and acos was then applied to it, where the 22-degree figure beside it had
//   correctly used 90 - acos. check_absolutes, check_geometry and check-arrivals all passed
//   throughout; nothing mechanical reads a caption's arithmetic. The caption now says "about
//   fifty". Re-derive both figures rather than trusting this comment.
//   THE CLEARANCE. y(k) rises monotonically to its maximum at the finish (dy/dk = 43.8 -
//   41.6k, which is positive across the whole curve), so the closest the line comes to the
//   dasher is at its own tip, 4.1 ft off it. Nothing here is drawn through the boards.
//
// WHERE THE PUCK IS, AND WHY THE ROUTE DOES NOT TOUCH IT. The puck sits against the wall
// 2.2 ft off the dasher, and the drawn line passes 3.3 ft inside it and carries on. That is
// not a miss. Taking a puck off the wall while travelling along the wall is a stick reaching
// sideways, and there is no stick symbol in either published key this corpus draws from —
// rules_primer.mjs records the same absence in terms. So what is visible is the body's line
// and the puck's place, and the gap between them is reach. It is also the section's own
// preferred outcome: "take the puck off the wall before you get there", which is why the
// route goes PAST the puck rather than stopping on it.

// You, coming back for it and still a long way out — which is the point, because the angle
// is chosen several strides before it is needed. `top-of-circle:right` is (54, 22).
const W_YOU = { at: 'top-of-circle:right', dx: -14, dy: -8 };    // (40, 14)
// The finish: along the boards and still moving, 4.1 ft off the dasher. Not into them, and
// not stopped on the puck.
const W_TO = { at: 'corner:right', dx: -2, dy: 3 };              // (80, 37)
// The puck, dead against the wall where a rim or a dump-in leaves it.
const W_PUCK = { at: 'corner:right', dx: -6, dy: 6 };            // (76, 40)
// The checker, inside the line you are skating — the reason the angle is a
// decision rather than a preference. He carries NO ROUTE, and that is deliberate: a route
// arriving on a person is a claim about contact, and whether he may make any is a question
// about your league that no picture can answer. His nearest approach to the drawn curve is
// 10.7 ft, so no mark is eating another.
const W_CHECKER = { at: 'top-of-circle:right', dx: 6, dy: -2 };  // (60, 20)

// ⚠️ THE CAPTION SAYS "THREE CASES" AND MUST VOICE THREE. It promised three and
// delivered two: Case 1 (the angle, which is the picture) and Case 2 (skates parallel,
// forearm and hip). CASE 3 WAS ABSENT, so a listener was told there was a third and never
// heard it — and the gap was the dangerous one, because the caption forbids the back to the
// wall absolutely while the only remaining instruction, "get your skates parallel", is the
// one a player already facing the wall cannot follow. A prohibition with no reachable
// alternative is how a player turns.
//
// THE COUNT COULD NOT BE LOWERED INSTEAD. body_contact_and_battles.md's own ```facts block
// numbers the cases — "Action: Case 3, already facing the wall — spread the load, stick and
// gloves up on the glass, arms out as a shock absorber" — so a caption saying "two" would
// contradict a facts line saying "Case 3" in the same document, in the layer voiced loudest.
//
// SOURCE, not memory. USA Hockey, Introduction To Body Contact: the teaching point is to
// distribute the force of the impact over as wide a surface as possible, including putting
// stick and gloves on the glass; the listed Common Error is failing to get them up and
// spread out on it; the drill has players meet the boards with extended arms, forearms, side
// of body and legs, but with no head contact at all; and the ordering is the manual's, which
// asks a player to turn skates parallel "if at all possible". Case 3 is damage limitation,
// and the caption says so rather than offering it as an equal option.
//
// ⚠️ THAT LAST SENTENCE WAS FALSE FOR ONE DAY AND NOTHING NOTICED. The 15 September shortening
// cut both halves of it out of the caption while leaving this comment asserting them, so the
// module documented a property its own string no longer had. Both are restored; the reasoning is
// at the caption. A comment that describes a string has to be re-read whenever the string is cut.
//
// ⚠️ NO NEW NEGATION-BEFORE-SEPARATOR. "cannot turn," was the obvious phrasing and is a
// trap: it inverts to "if you are already facing the wall and CAN turn, get your stick and
// gloves up on the glass", which is Case 3 taught to the player who still has Case 2. The
// condition is therefore stated without a negation word at all.
const angleIntoTheCorner = {
  id: 'angle-into-the-corner',
  title: 'Skating into your corner at an angle',
  owner: 'content/technique/body_contact_and_battles.md',
  half: true,
  labelFloor: true,
  width: 900,

  // ⚠️ CAPTION SHORTENED 15 September 2026 to the owner's 25-50 word target. Any note
  // below was written against the longer text: a clause it names may no longer be in the
  // caption, and it is kept for its reasoning rather than as a description of the string.
  // ⚠️ AND THAT SHORTENING CUT CASE 3'S FIRST TEACHING POINT AND ITS RANKING. What went was
  // "Turn your skates parallel if at all possible, because that third case is damage limitation
  // rather than the position to aim for" — and the sequence then ENDED on "with no head contact
  // at all", so the last thing a listener heard about case 3 was a posture to adopt. RESTORED,
  // and reordered: the ranking now sits on the sentence that introduces case 3 and the teaching
  // point precedes the fallback, which is the manual's own order. ⚠️ THE ORDER IS THE SOURCE'S,
  // NOT A PREFERENCE. sources/ibc.txt:672 is the FIRST Teaching Point of the very section case 3
  // paraphrases — "A. Checked Into The Boards – Body Protection", objective "[t]o protect the
  // body when being checked while facing the boards" — and reads "If at all possible, try to turn
  // skates parallel to the boards before contact is made" (:672-673). The SECOND teaching point
  // is the spread-the-load fallback at :674-676. So USA Hockey asks the player who is already
  // facing the wall to turn first too, and the caption now says so in that order. The owner
  // carries the same ranking in prose at body_contact_and_battles.md:730 — "This is damage
  // limitation, not the position you are aiming for" — and at :738, "[t]he target orientation is
  // parallel".
  // ⚠️ THE BRIEF THAT COMMISSIONED THIS REPAIR SAID CASE 3 HAD LOST ITS SCOPE. IT HAD NOT —
  // "what is left when turning is already impossible" was still there and is untouched. What had
  // gone was the TEACHING POINT and the RANKING. Recorded because the two are easy to conflate
  // and a future reader should not go looking for a scope that never left.
  // ⚠️ "ARMS OUT AS A SHOCK ABSORBER" IS NOT A DEFECT AND MUST NOT BE "FIXED". It was reported
  // this session as unsourced and contradicted by the manual's Fig. 6, which draws bent elbows.
  // THAT REPORT IS WRONG. The phrase is verbatim USA Hockey in two publications —
  // sources/ibc.txt:1482, "With arms out to create a three-part 'shock absorber'", and
  // sources/huh.txt:569-570, "with their arms out creating a three-part 'shock absorber'" — both
  // read this session, both from the Hitting The Boards teaching drill. The owner already
  // reconciles it with the figure in terms, glossing it as a "progressive shock absorber that
  // bends and gives" rather than a locked strut, and sources/README.md's ibc.txt entry records
  // the figure separately. Leave the phrase alone.
  // ⚠️ NO NEW NEGATION WORD WAS INTRODUCED. "impossible" is not in check_caption_negations.py's
  // vocabulary and neither is "rather than", which is why the ranking is phrased that way rather
  // than as "not the position to aim for" before a comma. The warning at the const above about
  // "cannot turn," applies to this sentence too.
  // ⚠️ TWO SENTENCES, NOT ONE COMMA LIST — the §6 form, at "Get your skates parallel to the
  // wall and put your forearm and hip to it — not the point of your shoulder, not the whole
  // shoulder if you can help it. Head up, chin off your chest, and never turn your back to
  // anyone coming at you." (That
  // quotation carried only the tip limb until 19 Sep 2026; the §6 bullet in
  // body_contact_and_battles.md now carries both, and the caption below was brought to it in the same edit — see the
  // SHOULDER note below.) Run as one list, the "not ... your shoulder" is still
  // live when the list resumes after the comma, and a listener carries it across into the tail:
  // "never ... knees bent, head up and chin off your chest" — the cervical-flexion mechanism
  // taught as the instruction. The tail is a noun phrase, which is why no verb-led scan of this
  // directory ever found it. The safety content is unchanged; only the sentence boundary moved.
  // ⚠️ SHOULDER, 19 Sep 2026: this caption carried only "not the point of your shoulder" —
  // the narrow half. USA Hockey writes two sentences and they differ on both axes:
  // sources/ibc.txt:1453, "Never hit the boards or glass with the tip of your shoulder - it
  // can cause injury" (absolute, narrow, in the "Angling In" list this diagram draws), and
  // ibc.txt:692, "Avoid hitting the boards with the shoulder" (soft, broad, under the
  // objective "checked while skating parallel to the boards" — the case this caption
  // teaches); ibc.txt:1537 and huh.txt:647 both print "No shoulder contact on the boards, if
  // possible". All read this session. A listener told only that the TIP is ruled out infers
  // the flat of the shoulder is available. Both limbs now, hedge AFTER the absolute so it
  // cannot be heard attaching backwards, and the surface that should meet the wall named
  // first — that last property is what makes it a redirection rather than a licence.
  // ⚠️ "not the whole shoulder", never "never": USA Hockey writes exactly one "never" here
  // and it is the tip. Owner: content/technique/body_contact_and_battles.md:788, whose
  // wording this adopts. The two-sentence boundary above is preserved — the added limb goes
  // inside the FIRST sentence, so "Knees bent, head up" stays out of the negation's reach.
  // ⚠️ NO COUNT MOVED. "two separate injuries with two separate mechanisms" counts the
  // turned back and the tucked chin; the shoulder was never a member of that pair — it is a
  // posture instruction with no mechanism named for it, which is why USA Hockey says only
  // that it "can cause injury". "three cases for meeting a wall" counts cases, not
  // prohibitions, and is untouched.
  // ⚠️ SHORTENED 22 October 2026 (2,311 chars -> under 1,200; owner: shorter is better). Kept: the
  // picture and its two angles, the USA Hockey angling-in claim, the three-case count with its
  // provenance disclosure, the get-off-the-wall option, "in every league, checking or not", never
  // turn your back / never duck, Case 2 with BOTH shoulder limbs and the sentence boundary before
  // "Knees bent", and Case 3 VERBATIM with its ranking and teaching-point order. Case 3 stays in full
  // because content/technique/skating.md, the second host, voices no Case 3 anywhere -- it only
  // points to this document. DROPPED, each voiced within one to three spoken chunks of the marker in
  // BOTH hosts (md_to_speech render, 22 Oct): the "Even a light hit from behind" quotation and the
  // two-mechanisms sentence (skating chunk 006, the one before the caption; body_contact facts and
  // body two to four chunks before); the tucked-chin mechanism and the walking-speed quotation
  // (skating 005 and 008; body_contact 079-081); and the "whether the player closing on you may
  // check you at all" sentence, whose job -- the posture holds whatever the answer -- is carried by
  // "in every league, checking or not", kept, and by both hosts ("in any league, checking or not").
  // "at any speed" is kept as the residue of the walking-speed limb.
  // ⚠️ SHORTENED AGAIN 24 October 2026 (1,536 chars). Cut, each voiced in the caption's own or
  // adjacent chunk in BOTH hosts (md_to_speech render, 24 Oct): "decided several strides out"
  // (skating 005; body_contact 081) and "How you meet the wall is the half no picture can draw,
  // and it is not optional" (body_contact 082 "no rink diagram can show it"; skating 006 "Everything
  // after the route is contact"). The USA Hockey angling claim is reworded, keeping "greatly
  // reduces" and "most of the impact". Kept: the provenance disclosure, the chip/rim/reverse
  // option, the never-turn/never-duck sentence with all three scopes, Case 2 with both shoulder
  // limbs and the sentence boundary before "Knees bent", and Case 3 VERBATIM (skating voices none).
  // The ⚠️ now opens the never-turn sentence itself. The two measured angles (twenty-two and
  // fifty degrees) are cut as picture narrative; they are in no host and carried no limb.
  // ⚠️ SHORTENED AGAIN 8 November 2026 (1,286 chars). Cut, each voiced beside the marker in BOTH
  // hosts: the angling-in reasoning ("helmet first ... a leg, a side or an arm") -- skating.md:141
  // and facts :132, body_contact_and_battles.md:908, the paragraph directly above the marker in
  // each; the "in every league, checking or not, and at any speed" scopes -- skating.md:143 and
  // facts :134, body_contact_and_battles.md:902; Case 2's shoulder limbs and "knees bent, head up
  // and chin off your chest" -- skating.md facts :137, body_contact_and_battles.md:914-916, the
  // paragraphs directly after the marker (and :912 says no rink diagram can show the posture).
  // Kept: the picture, the three-case count with its provenance disclosure, the chip/rim/reverse
  // option, never turn / never duck under the glyph, Case 2's instruction, and Case 3 VERBATIM,
  // because skating.md voices no Case 3 -- it only points here.
  // ⚠️ RE-ORDERED 16 November 2026 (W365), NO WORD CHANGED. A caption's amber runs from its glyph
  // to the END of the caption, so the glyph-led never-turn / never-duck sentence used to carry
  // Case 2 AND all of Case 3 in amber (562 chars, 57.8% of a 400px window). Case 3 now comes
  // before the glyph and the caption ENDS on the never-turn / never-duck instruction and the
  // Case 2 posture, so the amber is that instruction alone. Case 3 keeps every limb verbatim
  // ("if at all possible", "damage limitation", "no head contact at all"), now in plain text.
  // Its opening was then reworded: "what is left when turning is already impossible" lost its
  // antecedent once it came before Case 2, beside an amber saying "never turn your back". It now
  // says "for when you are already facing the wall and cannot turn", as the owner's facts do
  // ("Case 3, already facing the wall"). So "NO WORD CHANGED" above holds for the move only.
  // ⚠️ W367, 16 November 2026: ONE WORD CHANGED, "The third" -> "The worst". The re-order put
  // Case 3 before the amber, which ends "that is the second case", so a reader met the third
  // case before the second. Case 3 is now named by its rank -- "worst" of the three, after
  // "first and best" -- not its number, so the caption reads best, worst, then the second case.
  // The host prose numbers it Case 3 (body_contact_and_battles.md "Case 3 — you are already
  // facing the boards"), which "worst" matches. Every Case 3 limb is untouched: "damage
  // limitation", "if at all possible", stick and gloves up, arms out, "no head contact at all".
  // The amber still ends the caption on never turn / never duck / forearm and hip.
  // ✂️ W459 (18 November 2026), 190 -> 189 words. PICTURE NARRATIVE ONLY. A first cut dropped
  // "It sets off pointed at the corner and finishes running along the boards" and left "arriving on
  // that angle" pointing at nothing, so Case 1 was never stated (diagram review: WORSE). It now
  // says "It arrives on an angle", the owner's Case 1 ("arrive on an angle, not perpendicular",
  // body_contact_and_battles.md :924). Two hosts (render 18 Nov: skating.md
  // chunk 006, body_contact_and_battles.md chunk 086). NOTHING ELSE COULD GO. skating.md still voices
  // no Case 3 (it points to Body Contact and Battles), so Case 3 stays verbatim; the provenance
  // disclosure ("the ordering and the ranking do not") is voiced in no host and lives only in
  // body_contact_and_battles.md's unvoiced Sources trailer; the chip/rim/reverse option is voiced
  // in body_contact_and_battles.md (:924, same chunk) but nowhere in skating.md.
  //   [Superseded since W507/W459(1): skating.md :130 now voices chip/rim/reverse ("moves the
  //   puck on as you get there"). The note above is kept as the record of when it was written.]
  // ✂️ W469 (18 November 2026). COMPRESSION ONLY, NO LIMB CUT. skating.md still voices no Case 3,
  // no chip/rim/reverse [superseded since W507/W459(1): skating.md :130 now voices it] and no
  // provenance, so those stay; the posture limbs (never turn, never duck,
  // Case 2) are voiced in the adjacent chunk of both hosts but stay by rule. Case 3 now opens "for
  // when you already face the wall" -- the owner's facts wording ("Case 3, already facing the
  // wall") -- and the old "and cannot turn" is gone: it contradicted the very next sentence (turn
  // first if at all possible) and was the "cannot turn," seam warned about at the const above.
  // "if at all possible. Failing that, spread the load:" replaces "... before you settle for it.
  // Then ...", same order (turn first, spread the load only if you cannot); "spread the load" is
  // the owner's facts wording for USA Hockey's distribute-the-force teaching point. Kept: damage
  // limitation, "if at all possible", stick and gloves up on the glass, arms out as a shock
  // absorber, no head contact at all. Case 2 is now named before its instruction rather than after.
  // W511 (20 Nov 2026; closes W507(3)): "takes you out of the collision" over-promised. Moving the puck on
  // does not end the checker's option: the NHL allows a check "rendered immediately following
  // his loss of possession" (PWHL the same, "her"), and body_contact_and_battles.md's late-hit section says whether one
  // already under way may be finished depends on the book. Now matches skating.md :130 ("moves
  // the puck on as you get there, instead of leaving you pinned on the wall with it").
  caption:
    'Going back for a puck in your own corner with a checker inside your line; only your line is ' +
    // \u2702\uFE0F Caption wave, 20 Nov 2026 (872 -> 835 chars; NOT under 800 -- skating.md voices no Case 3
    // and no host voices the provenance sentence, so neither can go). "rather than a position to
    // aim for" closes on a FULL STOP, not a colon (check_caption_negations flagged the colon
    // form as negation-before-separator with an imperative tail). RE-ORDERED SO THE CASES RUN IN ORDER --
    // best, (chip/rim/reverse), second, worst, then provenance -- which W367's "best, worst, then
    // the second case" could not do while Case 2 had to sit inside the amber. Case 2 now comes
    // BEFORE the glyph as plain text, so the amber run is the two absolutes only. CUT "for meeting a
    // wall" (the caption's first sentence and the picture say it) and "USA Hockey asks you to"
    // (the provenance sentence now FOLLOWS Case 3 and attributes all three cases to USA Hockey's
    // material). Every Case 3 limb is kept: damage limitation rather than a position to aim for,
    // turn your skates parallel first if at all possible, failing that spread the load, stick and
    // gloves up, arms out, no head contact at all. The W511 chip/rim/reverse wording is byte-identical.
    'drawn. It arrives on an angle and finishes running along the boards: the first and best of ' +
    'three cases. ' +
    // W609 (21 Nov 2026), long-caption census: CUT the chip/rim/reverse sentence (the W511 wording the
    // notes above call byte-identical). Both hosts now voice it beside the marker: skating.md's
    // "Arriving at the boards" paragraph ("a chip or rim picked before you arrive, or a reverse ... moves
    // the puck on as you get there"), and body_contact_and_battles.md's Case 1 paragraph directly above
    // the marker ("Even better: take the puck off the wall before you get there"). Every case limb, the
    // provenance disclosure and the ⚠️ absolutes are untouched.
    'The second case: get your skates parallel to the wall and take it on your forearm and hip. ' +
    'The worst, for when you already face the wall, is damage limitation rather than ' +
    'a position to aim for. Turn your skates parallel first if at all ' +
    'possible; failing that, spread the load, with stick and gloves up on the glass, arms out as a ' +
    'shock absorber, and no head contact at all. ' +
    'The cases come from USA Hockey\'s material; the ordering and ranking do not. ' +
    '\u26A0\uFE0F Never turn your back to anyone coming at you, and never duck.',

  describe:
    'The defending half of the rink, the net being defended at the right and our goalie in its ' +
    'crease. One of our forwards stands well up the ice in the middle of the zone, level with a ' +
    'point about fourteen feet outside the top of the faceoff circle on the side drawn at the top of ' +
    'the picture. A single curved forward-skating route leaves them and runs into the corner: it sets ' +
    'off up the ice and toward that corner, arcs gently outward as it goes, and finishes with an ' +
    'arrowhead in the corner about four feet off the side boards, pointing along them rather than ' +
    'into them. The puck is drawn hard against the boards a few feet before that arrowhead and ' +
    'about three feet outside the line of the route, so the route passes it and continues. An ' +
    'opposition forward stands inside the curve of that route, between it and the middle of the ice ' +
    'and nearer the goal than our forward, with no route drawn at all. Nothing in the picture shows ' +
    'contact between the two players, and ' +
    'nothing in it shows how a player meets the boards.',

  players: [
    // W642 (1 Dec 2026), labelFloor: two lines straight under him, with no leader. On one line
    // at the floor size it sat one line below "inside you" and offset, so the pair read as one
    // staircase label ("inside you / you, several strides out").
    { id: 'F', pos: 'F', at: W_YOU, label: 'you, several strides out', labelHint: [0, -9], labelWrap: true },

    { id: 'A1', team: 'opp', pos: 'F', at: W_CHECKER, label: 'inside you' },

    { id: 'G', pos: 'G', at: { at: 'crease', dx: -1 } },
  ],

  routes: [
    // `skate` rather than `carry`: he does not have the puck yet, and the wave is the
    // skate-and-stickhandle mark for a player who does. The arrowhead is correct and is not
    // an arrival on anybody — the tip is 26.2 ft from the checker (this said 27), who lies
    // BEHIND it, so neither limb of the arrival invariant is engaged.
    { from: W_YOU, to: W_TO, kind: 'skate', bow: 12 },
  ],

  puck: W_PUCK,
};

// ---------------------------------------------------------------------------
// The inside lane, and the route it lengthens
// ---------------------------------------------------------------------------
//
// §10 "Loose Puck Races and 50-50 Pucks", "Arrive with body position, not just with
// speed". The section's own sentences, which this picture draws and nothing more:
//
//   "Winning the race is not the same as winning the puck. The player who arrives half
//    a step behind but *on the inside*, between the opponent and the puck, usually ends
//    up with it."
//
//   "A skater can use their body position while maintaining their skating lane, to force
//    an opponent to take a less direct route to the puck, so long as they do not use a
//    hand or arm to hold or block the opponent." (USA Hockey, quoted in §10.)
//
//   "**So: skate the inside lane. Make them go the long way round. Do not use your
//    hands.**"
//
//   "approach on an arc, not straight at the puck, so that you get there already turned"
//
// ⚠️ WHY THIS SECTION AND NOT §4 OR §7, WHICH TEACH THE SAME THING. Three subsections of
// this document say one idea: §4 "What that gives you" (NHL 56.1's "lengthen an
// opponent's path to the puck"), §7 "Arrive first — and arrive with position, not just
// speed", and this one. §10 is the only one of the three that writes the geometry as a
// LANE and a ROUTE — "skate the inside lane", "a less direct route to the puck", "approach
// on an arc" — and a lane and a route are the two things this notation can draw. §4's own
// vocabulary is a shoulder, a hip and a stance, and §7's is an arrival. One picture, and
// it belongs where the words are geometric. If a marker is ever wanted in §4 or §7 it
// should reference this id rather than a second drawing being made.
//
// ⚠️ AND IT IS DELIBERATELY NOT DRAWN AT THE BOARDS, though most 50-50 pucks are. §10's
// wall case is a separate subsection with its own hazards ("Protecting yourself on the
// boards"), and this document already owns a wall picture — `angle-into-the-corner`,
// referenced from §6 — whose whole subject is how a race that finishes at the wall has to
// be taken. Drawing this one in the corner too would put two routes into the same corner
// teaching two different things, and would drag a boards-safety instruction into a caption
// whose picture shows no boards contact. So the loose puck here sits in open ice, twelve
// feet off the dasher, and the caption says which case is drawn.
//
// ⚠️ THE FAINT DASHED LINE IS NOT A ROUTE AND NOT A MARKING ON THE ICE. It is the straight
// line from the opponent to the puck — the route he would take if nobody were in it — and
// it is drawn as an unfilled two-point zone, which is the device `shooting-lane-and-the-step`
// uses for the same job and discloses in its own caption in the same terms ("that line is
// not a marking on the ice and nothing travels along it"). It is there so the reader can see
// what the body position takes away. Without it the picture is two players skating, and the
// claim in the caption would have nothing under it.
//
// ⚠️ THE OPPONENT CARRIES NO ROUTE, AND THE OBVIOUS DESIGN DID. The first version gave him
// a bowed route swinging outside the arrival and finishing short of the puck on the far
// side. It fails twice. Two arrowheads then finish within about seven feet of each other
// pointing different ways, which is the arrowheads-landing-on-each-other defect this corpus
// has already paid for; and it authors a choice that is his, not the reader's — he might
// take the long way, or check up, or leave it. What the section claims is that the direct
// route is gone, and the dashed line plus a body standing on it is exactly that claim and
// no more. `angle-into-the-corner` gives its checker no route for the same reason.
//
// ⚠️ NO CONTACT IS DRAWN AND NONE IS IMPLIED. The two players never meet: the arrival is
// 24.8 ft from the opponent at the curve's closest approach to him, and he lies behind the
// tip rather than ahead of it, so neither limb of THE ARRIVAL INVARIANT in lib/rink.mjs is
// engaged. That is not incidental. §10's entitlement is an entitlement to OCCUPY ICE, and
// the same paragraph draws the line at the hands: the free hand may fend off and may not
// hold, pull, tug or grab. A picture that showed the two bodies meeting would be drawing
// the half the section spends its rules on.

// The loose puck: a rebound or a puck flipped out, sitting in open ice inside the faceoff
// circle. `faceoff-dot:right` is (69, 22), so this is (77, 26) — 12 ft up-ice of the goal
// line and 16.5 ft off the side boards, which at this x run straight at y = 42.5. Nothing
// here is a puck against a wall.
const IL_PUCK = { at: 'faceoff-dot:right', dx: 8, dy: 4 };        // (77, 26)

// The opponent, wide and up-ice, on the outside. `top-of-circle:right` is (54, 22).
const IL_OPP = { at: 'top-of-circle:right', dx: -20, dy: 12 };    // (34, 34)

// You, level with him up the ice and inside him — nearer the middle, which is what puts
// you in a position to get across his line rather than to trail him down it.
const IL_YOU = { at: 'top-of-circle:right', dx: -18, dy: -10 };   // (36, 12)

// WHERE YOU ARRIVE: on his line, seven feet short of the puck.
//
// Arithmetic, so the next editor can refute it rather than trust it. Every figure below is
// re-derivable from the four anchors and the bow, and none should be carried forward if any
// of them moves.
//
// IT IS ON HIS LINE, AND THAT IS THE WHOLE CLAIM. The dashed line runs (34, 34) -> (77, 26),
// i.e. y = 34 - (8/43)(x - 34). At x = 70 that is 34 - 6.698 = 27.302, and the arrival is
// drawn at (70, 27.3) — 0.002 ft off it. It sits 7.12 ft from the puck, outside the 3.275 ft
// of ink a forward's circle carries plus the puck disc's own 1.1, so no mark eats another.
//
// ⚠️ THE FIRST VERSION OF THIS PICTURE WAS GEOMETRICALLY IMPOSSIBLE AND EVERY DISTANCE IN IT
// CHECKED OUT. It had you at (30, 10) and him at (42, 36), and the arithmetic beside it was
// right about the arc, the clearances and the crossing. It was still false: he was 29.1 ft
// from the arrival point along his own line and your route to the same point was 47 ft, so
// the picture asserted that you win a lane you cannot reach first. NO CHECKER LOOKS AT THIS —
// `check-arrivals` measures clearances and never a race — and no clearance was wrong. The
// layout now carries the comparison explicitly:
//   HIS DISTANCE TO THE ARRIVAL, along the line he is drawn on: hypot(36, -6.7) = 36.62 ft.
//   YOURS, integrated along the DRAWN CURVE rather than taken off the chord: 38.40 ft, which
//   lies between the chord's 37.28 and the control polygon's 40.57 as a quadratic's length
//   must. ⚠️ Do not use the chord here: it under-reports by 1.1 ft, which is most of the
//   difference this comparison is about.
//   So you travel 1.78 ft further to the same patch of ice, which is the section's own
//   "arrives half a step behind but on the inside" and not a claim that you get there first.
//
// THE ARC, which is the second thing the section asks for and the one a still picture can
// show. The route is a quadratic Bezier with `bow: -8`: the chord (36,12) -> (70,27.3) has
// length 37.29 and unit (0.9118, 0.4103), the perpendicular is (-0.4103, 0.9118), so the
// control point is the chord midpoint (53, 19.65) plus (-0.4103, 0.9118) x (-8) =
// (56.28, 12.36).
//   THE DEPARTURE is control - from = (20.28, 0.36), 1.0 degree — he sets off straight up the
//   ice, inside him, rather than angling out at the puck.
//   THE ARRIVAL TANGENT is to - control = (13.72, 14.94), 47.5 degrees — running up-ice and
//   ACROSS his lane. The 46-degree swing between the two is the arc: "approach on an arc, not
//   straight at the puck". Drawn straight from the same start he would arrive on the chord's
//   own 24.2 degrees.
//   ⚠️ WHAT THE ARC DOES NOT DRAW, and the caption says so: the turn. §10's instruction is to
//   "turn your hips so your backside is between the opponent and the puck", and a glyph in
//   this notation HAS NO FACING. A tangent is the direction of travel and says nothing about
//   which way a body is pointed. Claiming the picture shows an arrival "already turned" would
//   be a caption outclaiming its picture.
//   ⚠️ AND THE BOW-TO-CHORD RATIO IS THE THING TO WATCH, NOT THE BOW. `angle-into-the-corner`
//   records a bow of 18 on a 46 ft chord rendering as a loop over the top of a faceoff circle,
//   because a quadratic's bow rotates BOTH ends. This is 8 on 37.29, a ratio of 0.215 against
//   that failure's 0.39 and against the 0.26 that worked there. Rendered and looked at, at
//   900 px and at 360 px.
//   IT NEVER CROSSES HIS LINE. x(k) = 36 + 40.57k - 6.57k² is monotone and y(k) = 12 + 0.71k +
//   14.59k² rises throughout. Sampled against the dashed line: at k = 0.5 the curve is at
//   y 16.00 against the line's 30.16; at k = 0.9, 24.46 against 27.83; at k = 0.98, 26.71
//   against 27.40. The curve runs BELOW the line the whole way and meets it only at the tip.
//   So the picture says he got across the line at the end of the race, not that he cut in
//   front of him early.
//   HOW FAR THE TWO PLAYERS STAY APART: the curve's closest approach to the opponent's anchor
//   at (34, 34) is 22.1 ft, at the start. Nothing here is drawn near anybody.
const IL_ARRIVE = { at: 'faceoff-dot:right', dx: 1, dy: 5.3 };    // (70, 27.3)

const insideLaneLongerRoute = {
  id: 'inside-lane-longer-route',
  owner: 'content/technique/body_contact_and_battles.md',
  half: true,
  labelFloor: true,
  width: 900,
  title: 'The inside lane',

  // ⚠️ CAPTION SHORTENED 15 September 2026 to the owner's 25-50 word target. Any note
  // below was written against the longer text: a clause it names may no longer be in the
  // caption, and it is kept for its reasoning rather than as a description of the string.
  // ⚠️ FULL STOP, NOT A COLON. Adjudicated as the lower-risk end of the negation-inversion
  // class and repaired anyway, because the fix is one character and the tail is the
  // instruction. The negation is weakly bound — it predicates of the DIAGRAM ("is not
  // something a diagram can draw"), not of the reader, and there is no verb in the tail for
  // it to attach to. But the tail is prosodically identical to the one that WAS inverting in
  // `angle-into-the-corner` — a bare noun-phrase list of postures — and this is a loose-puck
  // race to the wall, where the corpus's worst injuries happen. Closing the sentence removes
  // the parse without touching a word of the posture.
  //
  // ⚠️ THE SHORTENING FLATTENED THE LEGALITY INTO ONE CLAUSE THAT WAS WRONG IN BOTH
  // DIRECTIONS AT ONCE. It read: "Your body position does this work, and your stick, arm,
  // hand and skates may not obstruct his route to the puck." Verified against five books
  // this session:
  //
  // (a) IT OVER-FORBADE, and contradicted its own preceding clause. The arc drawn here IS
  //     your skating position leaving him "the less direct way round", and that is permitted
  //     BY NAME: sources/usah.txt:385-388 (identical at sources/usah_casebook.txt:382-385) —
  //     "A skater can use their body position while maintaining their skating lane, to force
  //     an opponent to take a less direct route to the puck, so long as they do not use a
  //     hand or arm to hold or block the opponent." NHL 56.1, sources/nhl_rules.txt:6250-6265
  //     — "allowed the ice he is standing on… is not required to move… always entitled to use
  //     his body position to lengthen an opponent's path to the puck". IIHF carries the same
  //     paragraph, sources/iihf_rules.txt:4683-4691. Hockey Canada 8.1,
  //     sources/hc_layout.txt:5328-5332, goes further and flatly contradicts "arm may not
  //     obstruct" — "permitted to use their arm in a strength move, by blocking their
  //     opponent, provided they have body position"; "permitted to block an opponent's stick
  //     with their hands, arms, or body". CARHA 66(a) Note 2, sources/carha.txt:3121-3125 —
  //     defenders are "entitled to 'stand their ground' or 'shadow'".
  //     ⚠️ THE LIMB LIST ITSELF WAS NOT INVENTED, and a brief asserting that no book names
  //     the stick or the skates or uses the verb "obstruct" is wrong: sources/usah.txt:423-426
  //     does all three — "Two skaters who use competitive contact for position as they skate
  //     to a loose puck are within their rights to do so, unless one uses their stick, arm, or
  //     skates to obstruct the opponent's ability to skate to the puck." What was wrong was
  //     dropping the scope. That bullet forbids the INSTRUMENT, ONE book writes it, and the
  //     same book permits the position two pages earlier. The caption stated it flat, limbless
  //     of a book, and universal.
  //
  // (b) IT STATED THE PERMISSION UNCONDITIONED, and this is the half that gets someone
  //     penalised. sources/usah.txt:4449-4452, Rule 625 Note — interference is using the body
  //     to impede "with no effort to play the puck, maintain normal foot speed or maintain an
  //     established skating lane". sources/usah.txt:4469-4471, Rule 625(a)(4) — a MINOR for
  //     "A defending player who changes their skating lane or foot speed in an effort to play
  //     the body of an opponent who is no longer in control of the puck." That is this
  //     picture's exact situation: our own end, a loose puck nobody controls, and a route that
  //     arcs into his lane. NHL/IIHF 56.1, sources/nhl_rules.txt:6253-6257 — "Moving laterally
  //     and without establishing body position, then making contact with the non-puck
  //     carrier… will be penalized as interference." The discriminator is what you are arcing
  //     AT — the puck or the body — and the caption now carries it.
  //
  // ⚠️ AND THE SKATING-SPEED COUNTERWEIGHT IS BACK. USA Hockey grants the ice "so long as
  //    they maintain their skating speed" (sources/usah.txt:377-379) and then grants standing
  //    your ground as a SEPARATE entitlement in the very next bullet (:380-382); NHL 56.1
  //    attaches no speed condition at all (sources/nhl_rules.txt:6250-6252). Both limbs are in
  //    the books and the flattened caption carried neither, leaving a listener who heard
  //    "maintain your skating lane" to infer that stopping forfeits your ice.
  //    content/technique/body_contact_and_battles.md §10 says so in terms — "do not read USA
  //    Hockey's skating-speed wording as meaning that stopping forfeits your ice" — and the
  //    caption now agrees with the paragraph it sits under.
  //
  // ⚠️ DELIBERATELY NOT CLAIMED: the USA Hockey Casebook fend-off SITUATIONS. Situation 6
  //    scopes its permission to a player "in control of the puck", and this is a LOOSE-PUCK
  //    race, so it does not reach this picture. The owner document carries them with their
  //    scope; the caption cites only NHL/IIHF 56.1, which is not so scoped.
  // ⚠️ SHORTENED 22 October 2026 (1,767 chars; owner: shorter is better). Sole host is the owner,
  // and the ```facts block directly above the marker (spoken chunk 131, the caption is 132) carries
  // the USA Hockey skating-speed and stand-your-ground entitlements, NHL 56.1's no-speed-condition,
  // the instrument "Never", the free-hand fend-off line and Hockey Canada 8.1's stick-blocking
  // permission; the body (chunk 133) repeats the NHL 56.1 and USA Hockey wording. Those are dropped
  // here. KEPT: the picture, the "only while you are going for the puck" condition, the HC/CARHA
  // scope (it limits the permission this caption states, so it stays beside it), the never-hold
  // limb, and USA Hockey 625(a)(4) -- the minor for changing lane or foot speed to play the body,
  // which the document voices only in §9, about ten chunks away (sources/usah.txt:4466-4468).
  // ⚠️ GLYPH MOVED 16 November 2026 (W367). A caption's amber runs from its glyph
  // to the END of the caption, so the glyph at "Body position is what does this work" put the
  // whole rules tail in amber (~466 chars, 54.7% of a 400px window, the page's last over-half
  // screen). The glyph now opens the last sentence, so the amber is "Never hold, pull, tug or grab
  // with your free hand." alone: a universal instruction naming no book, so not a closed list.
  // The "only while you are going for the puck" condition, the USA Hockey 625(a)(4) minor and the
  // Hockey Canada/CARHA scope with "hold only a lane you already have" stay, word for word and in
  // the same order, as plain caption text directly before it. NOT ambered on purpose: the
  // body-position sentence is a PERMISSION, and read alone in amber it would shed the HC/CARHA
  // scope that limits it; "hold only a lane you already have" is scoped by its "so" to HC/CARHA
  // and read alone it contradicts the arcing route the picture teaches; the 625(a)(4) sentence
  // leads with the act, but the amber runs to the caption's end, so ambering it re-ambers the
  // whole tail.
  // ⚠️ THEN WORDS WERE ADDED (W367 safety review): the hands-only amber beside an arcing route
  // could be read as "take their line, just keep your hands off" -- the exact act USA Hockey
  // 625(a)(4) makes a minor (changing lane or foot speed to play the body of an opponent not in
  // control of the puck). The last sentence now opens "Arc for the puck, not their body, and
  // never hold, ..." (+38 chars, "Never" -> "never"), so the amber carries the puck-not-body
  // condition as well as the hands limb. No other word changed.
  // ✂️ W459 (18 November 2026), 170 -> 162 words. Single host, body_contact_and_battles.md
  // :1549 (render 18 Nov, after the cut: caption chunk 140; the ```facts block above it is chunk
  // 139, the "Under Hockey Canada or in a CARHA adult league" paragraph after it chunk 141). Merged the two
  // picture sentences and the two condition sentences; no limb cut. The HC/CARHA scope is
  // KEPT, not cut, because it limits the permission this caption states. After review it reads
  // "Hockey Canada and CARHA give you no right to lengthen their route." as its own sentence, which
  // takes the negation off the colon it sat on at HEAD, and then "Impeding an opponent without the
  // puck is interference there (Hockey Canada 8.3, CARHA 66(a)), so hold only a lane you already
  // have." Chunks 139 and 141 both voice the full form, including CARHA's own-dump-in limb. USA Hockey
  // 625(a)(4) STAYS: the document voices it only in section 9 (chunks 021 and 128), twelve chunks
  // away.
  // ✂️ W469 (18 November 2026). Single host (body_contact_and_battles.md). CUT: "neither team
  // has" (a loose puck is one); "The two feet it costs you is the drawing's geometry, not a fact
  // about hockey" -- it disclosed a number only that sentence introduced, so sentence and
  // disclosure go together and no figure is left to qualify; "Hockey Canada and CARHA give you no
  // right to lengthen their route" -- voiced in the facts block of the chunk before ("write no right
  // to lengthen an opponent's path") and in the paragraph of the chunk after ("Neither book writes a
  // right to lengthen an opponent's path to the puck"). KEPT, folded into one sentence, the
  // HC/CARHA LIMIT on the permission this caption states: "Under Hockey Canada and CARHA, impeding
  // an opponent without the puck is interference, so hold only a lane you already have." USA
  // Hockey 625(a)(4) stays (voiced only in section 9, far away). The amber sentence is unchanged.
  caption:
    'A loose puck in your own end, with the net you are defending at the right; ' +
    'the faint dashed line is the opposition forward\u2019s straight route to it, not a marking on ' +
    'the ice. Your route arcs, so you arrive already turned, inside them and on that line, leaving ' +
    'them the less direct way round. Body position does this work only while you are going for ' +
    'the puck. Change your skating lane or your foot speed to play the opponent\u2019s body rather ' +
    'than the puck and USA Hockey Rule 625(a)(4) makes that a minor for interference. Under ' +
    'Hockey Canada and CARHA, impeding an opponent without the puck is interference, so hold only ' +
    'a lane you already have. ' +
    '⚠️ Arc for the puck, not their body, and never hold, pull, tug or grab with your free hand.',

  describe:
    'The defending half of the rink, the net being defended at the right and our goalie in ' +
    'its crease. Two skaters. A loose puck is drawn on its own in open ice on the side at the top ' +
    'of the picture, inside the faceoff circle, about twelve feet up-ice of the goal line and well ' +
    'clear of the side boards. An opposition forward stands up-ice of it and wide, out toward the ' +
    'boards. A faint dashed line runs from them straight to the puck. One of our forwards stands ' +
    'level with the opposition forward up the ice and well inside them, nearer the middle of the rink. A single curved ' +
    'forward-skating route leaves our forward: it sets off up the ice, arcs outward as it goes, ' +
    'and finishes with an arrowhead sitting on the dashed line about seven feet short of the puck, ' +
    'pointing across the ice rather than at the puck. No route is drawn for the opposition ' +
    'forward. The two players are never close to one another, and nothing in the picture shows ' +
    'contact between them.',

  // THE ROUTE HE WOULD HAVE TAKEN. A two-point unfilled zone, which the renderer draws as a
  // faint dashed line rather than a shaded region — the device `shooting-lane-and-the-step`
  // uses for its "old lane". Both ends are named positions plus offsets, so neither can drift.
  zones: [
    { points: [IL_OPP, IL_PUCK], label: 'the direct route', fill: 'none' },
  ],

  players: [
    // OURS, so OPEN; a forward, so a CIRCLE. Shape is the position and fill is the team.
    //
    // ⚠️ THE POSITION IS THE SECTION'S ONE SILENCE, so it is recorded rather than left to
    // look inevitable. §10 says "skater" throughout and names no position anywhere in the
    // subsection — a loose puck is contested by whoever is nearest, which is the whole point
    // of `loose-puck-who-goes` in playing_without_the_puck.mjs. But this notation has no
    // position-neutral glyph, and the commonest player in a 50-50 race is a forward. So both
    // skaters are circles and the caption says "you" and "the opposition forward" rather
    // than naming a job.
    // W642 (1 Dec 2026), labelFloor: [3, -11] is the table's slot under him moved 3 ft right, so
    // the first letter is off the blue line; it lines up under "outside you".
    { id: 'F', pos: 'F', at: IL_YOU, label: 'inside them', labelHint: [3, -11] },

    // W642 (1 Dec 2026), labelFloor: [4, -11] is the table's slot under him moved 4 ft right, so
    // the first letter is off the blue line it otherwise sat on.
    { id: 'A1', team: 'opp', pos: 'F', at: IL_OPP, label: 'outside you', labelHint: [4, -11] },

    { id: 'G', pos: 'G', at: { at: 'crease', dx: -1 } },
  ],

  // NOT NUMBERED. One route cannot carry an order, and a badge on a single route would
  // imply a second one exists somewhere — which here would be the opponent's, and the
  // reason he has none is written out above.
  routes: [
    // `skate` rather than `carry`: he does not have the puck, and the wave is the
    // skate-and-stickhandle mark for a player who does. The arrowhead is correct and is not
    // an arrival on anybody — the only opposing skater lies 29 ft BEHIND the tip, so limb
    // (b) of the arrival invariant is not engaged and limb (a) has nothing ahead to clear.
    // The arrowhead rather than two bars because §10 asks in terms for the feet to keep
    // moving: "a stationary player on the wall gets pinned while one with momentum can
    // escape along the boards or spin out to the middle".
    { from: IL_YOU, to: IL_ARRIVE, kind: 'skate', bow: -8 },
  ],

  puck: IL_PUCK,
};

// ---------------------------------------------------------------------------
// Where a shot is blocked from
// ---------------------------------------------------------------------------
//
// §11 "Shot Blocking", "Shot Blocking: Technique", first instruction:
//
//   "**Get close.** The closer you are to the shooter, the more net you take away and the
//    less time the puck has to accelerate or change direction. Blocking from ten feet away
//    is far safer and more effective than blocking from three feet in front of your own
//    goalie, where a deflection is a goal."
//
// ⚠️ WHY THIS ONE INSTRUCTION AND NOT THE OTHER SIX. The rest of §11's technique list is
// shin guards front-on, a thigh, a hip, a body square to the puck, a head out of the lane,
// hands behind the body with the backs of the gloves out, a leg that must not lift and a
// stick that must not lead. Every one of those is a POSTURE, and a glyph in this notation
// has no facing, no limbs and no vertical axis — the same reason skating.md and
// puck_handling.md correctly own no diagram at all. "Get close" is the exception because it
// is a DISTANCE ALONG A LINE, and a distance along a line is a thing a rink diagram is for.
// The caption says so, so that a reader does not take a drawn position for a complete
// instruction: the picture is where you stand and none of how you stand.
//
// ⚠️ THE BAD POSITION IS NOT DRAWN BESIDE THE GOOD ONE, and it cannot be. The obvious design
// puts two blockers on the same line — one ten feet from the shooter, one three feet in front
// of the goaltender — so the reader sees the comparison the section makes. That would draw TWO
// PLAYERS. This notation has no way to say "the same player at a different distance", and two
// glyphs on one lane is a picture of a team with two men in the shot lane, which is a different
// and worse instruction. The contrast is carried in words, which is the same trade
// `angle-into-the-corner` records for the perpendicular arrival it refuses to draw.
//
// ⚠️ NO SHOT IS DRAWN EITHER, and the section is the reason. §11's own last read is "Stay on
// your feet until the puck is actually released — committing early is what a shot fake is
// designed to draw." A `shot` route in this picture would fix the moment at "released" and
// quietly delete that instruction from the frame it matters in. So what is drawn is the LANE
// the shot would take, faint and dashed, and the body standing in it.
//
// ⚠️ THE TEN FEET IS THE SECTION'S AND THE FOURTEEN IS THE DRAWING'S, and the caption says
// which is which. A forward's circle reaches 3.275 ft of ink and a defenceman's triangle 4.0,
// so two glyphs closer than 7.275 ft eat each other and the white halo punches a hole in
// whichever was drawn first. At the section's ten feet the two markers all but touch and the
// picture reads as a collision rather than a block. `oz-net-front-screen` makes the identical
// disclosure about its six-to-eight feet, in terms, and it is the honest move: draw it legibly
// and tell the reader to take the number from the words.

// The shooter: an opposition defenceman at the point. `point:right` is (25, 20), the
// blue-line end of the point area — rink.json's own note is emphatic that the point is the
// area just inside the blue line and not the line itself, and the caption does not claim
// otherwise because nothing here turns on it.
//
// ⚠️ A DEFENCEMAN, AND §11 DOES NOT SAY THAT. The section is about blocking any shot and
// names no shooter at all; a point shot is drawn because it is the shot an amateur is most
// often asked to block and because it is the one with room in it to show a distance. The
// glyph is a triangle because at the point the shooter usually is a D, and the caption says
// the instruction is about any shot rather than about this one.
const SB_SHOOTER = 'point:right';                                // (25, 20)

// The puck, off his blade toward the middle. 6.71 ft from his anchor, against 4.0 ft of ink
// for a triangle plus the puck disc's own 1.1 — a 1.61 ft gap. An earlier placement at
// 3.16 ft drew the disc inside the glyph, and one at 5.59 ft left only half a foot.
//
// ⚠️ AND `puck:` WAS MISSING FROM THE SPEC ALTOGETHER IN THE FIRST BUILD. This constant was
// defined, used to anchor the lane, and never handed to the renderer — so the picture drew a
// shot lane leaving a defenceman who had no puck, in a diagram whose whole subject is where
// that puck is going. Every coordinate in the file was right and nothing mechanical could
// see it. Found by rendering the SVG and looking at it.
const SB_PUCK = { at: 'point:right', dx: 6, dy: -3 };            // (31, 17)

// THE SHOT LANE: the straight line from that puck to the middle of the goal line, stopped
// short so it does not run through our own goaltender.
//
// Arithmetic. (31, 17) -> (89, 0) has slope -17/58 = -0.29310.
//   THE FAR END is drawn at (76, 3.81): 17 - 0.29310 x 45 = 3.810, so the point is on the
//   line, it is 13 ft short of the goal line, and it is 9.77 ft from the goaltender's mark at
//   (85, 0). Extended, it arrives at the middle of the goal line. A tip at the goal line
//   itself was drawn first and ran the dashes straight through the G.
//   ⚠️ THIS IS A LINE, NOT A REGION, and it is deliberately not shaded. A tinted wedge from
//   the puck to the two posts would be the clearest possible statement of "the more net you
//   take away" — and it would be false of this picture, because a player marker here is
//   nearly six feet across and would engulf the whole wedge near its apex, drawing a claim
//   that one body removes the entire shooting angle. §11 promises nothing of the kind: it is
//   explicit that blocking is "genuinely useful and genuinely dangerous". A line says where
//   the puck is going and claims nothing about how much of it a body covers.
const SB_LANE_END = { at: 'goal-line', dx: -13, dy: 3.81 };      // (76, 3.81)

// The blocker, on the lane and up at the shooter's end of it.
//   ON THE LANE: at x = 38.5 the line is at y = 17 - 0.29310 x 7.5 = 14.802, and this is
//   drawn at 14.8.
//   HOW CLOSE, AND TO WHAT: hypot(13.5, 5.2) = 14.47 ft from the shooter's anchor, and
//   hypot(46.5, 14.8) = 48.80 ft from the goaltender. The distances are the picture. He is at
//   the shooter's end of a 60 ft lane and nowhere near the end where a deflection is a goal.
//   He sits 7.82 ft from the puck, against 3.275 of circle ink plus the disc's 1.1.
const SB_BLOCKER = { at: 'point:right', dx: 13.5, dy: -5.2 };    // (38.5, 14.8)

const shotBlockGetClose = {
  id: 'shot-block-get-close',
  owner: 'content/technique/body_contact_and_battles.md',
  half: true,
  labelFloor: true,
  width: 900,
  title: 'Blocking close to the shooter',

  // ⚠️ CAPTION SHORTENED 15 September 2026 to the owner's 25-50 word target. Any note
  // below was written against the longer text: a clause it names may no longer be in the
  // caption, and it is kept for its reasoning rather than as a description of the string.
  // ⚠️ AND THAT SHORTENING CUT THE TECHNIQUE LIST AND KEPT THE WARNING, WHICH IS THE ONE
  // DIRECTION IT MUST NEVER CUT IN. The sentence "the technique is the half that hurts you" was
  // left standing with the technique itself deleted from behind it and no pointer in its place,
  // three sentences before the caption tells a listener to "commit fully and take the shot" —
  // i.e. commit into a shot lane with the protective posture unstated. ⚠️ AND THE CAPTION IS
  // VOICED BEFORE THE REMEDY IN BOTH HOSTS: the marker sits at body_contact_and_battles.md:1247
  // and defender.md:661, in each case directly under the heading and ABOVE the ```facts block and
  // the prose, so the naked warning is what the listener gets first. RESTORED from the hosts'
  // own words rather than from the old string — body_contact_and_battles.md § 11 "Shot Blocking:
  // Technique", facts lines "Present your padded surfaces — shin guards front-on, thigh, hip,
  // body square to the puck" and "Head up and out of the shot lane, feet on the ice, hands behind
  // your body with the backs of the gloves out".
  // ⚠️ "ON YOUR FEET" IS A SCOPE, NOT A FLOURISH, and it is new here rather than restored. The
  // same section warns in terms that the other hand position — tucked in behind the shin pads —
  // "belongs to a block taken on the ice, and the two are not interchangeable", because a
  // standing player cannot reach it without folding forward and dropping their head into the low
  // shot lane. defender.md scopes it the same way: "hands behind your body while you are up and
  // behind your shin pads ONCE YOU ARE DOWN". The picture draws a standing blocker, so the caption
  // says which of the two it is listing.
  // ⚠️ THAT QUOTATION READ "on the way down" UNTIL A SAFETY REVIEW CAUGHT IT, 15 September 2026,
  // and the error is the exact hazard this comment exists to prevent. defender.md's own words are
  // "once you are down" -- a STATE. "On the way down" is a TRANSITION, i.e. a player still partly
  // upright, which is precisely the fold-forward-at-the-waist the paragraph above forbids. The
  // misquotation reached no listener and no reader; it sat in a comment, where the next agent
  // would have pasted it. ⚠️ VERIFY A QUOTATION EVEN WHEN IT IS ONLY GOING INTO A COMMENT --
  // a comment is how this file transmits its reasoning between rounds, and a wrong one is worse
  // than none because it carries the authority of a citation.
  // ⚠️ FULL STOP, NOT A COMMA, at "Nothing in the picture is the technique." Same family as the
  // two seams recorded below; scripts/check_caption_negations.py ranked it low and it is repaired
  // anyway, because the fix is one character and the tail is the sentence that names the hazard.
  // ⚠️ NOT RESTORED, AND RECORDED SO IT IS A DECISION RATHER THAN AN OVERSIGHT: the equipment
  // clause that followed the list at HEAD ("shin guards that cover shin and ankle and gloves not
  // worn through in the palm"). It is a precondition rather than the posture the warning is
  // about, and it is carried in the ```facts layer of BOTH hosts ("Key: Blocking puts your shins,
  // feet and hands in the puck's path deliberately…"), so nothing leaves the corpus by its
  // absence here. The technique list had no such second home — that is the difference.
  // ⚠️ This said "and the section names none". True of §11 here, FALSE in the other host:
  // content/positions/defender.md § Blocking Shots opens "Blocking shots is a defenceman's
  // job". A caption is voiced in full in every document that hosts it, so a clause asserting
  // something about "the section" is unsafe to borrow the moment a second host exists. The
  // notation claim is host-neutral and stands on its own; the section claim is dropped.
  // ⚠️ FULL STOP, NOT A COLON. This ran as one sentence and the negation was still live when
  // the colon opened onto a pair of imperatives — a listener can hear "not ... commit fully
  // and take the shot, not ... get out of the lane", which leaves exactly the half-in-the-way
  // posture the sentence's own last clause names as the one thing you cannot do. The owner
  // already writes it as two sentences with a positive lead, at § 11 "When you are screening
  // your own goalie": "Either commit fully and take the shot, or get out of the lane and let
  // your goalie see it — the one thing you cannot do is stand half in the way with your eyes
  // closed." ⚠️ AND content/positions/defender.md CARRIES NO VERSION OF THIS SENTENCE — its
  // § Blocking Shots has "Don't block from a screen position" and stops — so for that host
  // the caption is the only place the reader is told what to do instead. Kept for that
  // reason, not for length.
  // ⚠️ FULL STOP, NOT A DASH. "neither is right in the abstract" is a main-clause negation and
  // the tail was an imperative — "so find out which yours plays, and ask your goalie what they
  // want" — so the inverted reading tells a listener NOT to find out which system their team
  // plays, which is the cardinal rule of the style guide said backwards.
  // ⚠️ THE GLYPH SITS AT "The technique is the half that hurts you." AND MUST NOT MOVE UP.
  // `captionNodes()` in site/src/plugins/remark-corpus.mjs promotes from the first glyph to the
  // END of the caption with no closing delimiter, and that function's own comment says the half
  // before it "stays muted caption prose — that half is describing the picture". At HEAD the glyph
  // opened on the provenance caveat, so ~75 words of pure drawing convention — the fourteen-foot
  // marker, the point shot, "one body in the lane" — rendered in the amber hazard band, while the
  // sentence a reader can be hurt by sat ~200 words down at the end of it. Amber opened on a
  // footnote. It now opens on the hazard, and it holds only hazard, the two when-not-to-block
  // cases, and the coaching-choice scope: 147 words of 348 against 247 before. NOT ONE WORD WAS
  // CUT OR REORDERED — the glyph moved and nothing else, so the caption reads aloud exactly as it
  // did, which matters because the band is a VISUAL device that does not exist in `md_to_speech`.
  // ⚠️ The caption no longer carries "far safer" or its provenance caveat; both were cut on
  // 24 October 2026 (below). The placement rule still holds: what the picture teaches stays
  // muted, and the half no picture can draw is the half that goes amber.
  // ⚠️ THE TWO-ON-ONE SENTENCE WAS LEFT WHERE IT IS, having been raised as a non-sequitur between
  // the posture list and the deflection risk. It is not one: it and "And from in front of your own
  // goaltender…" are the caption's two situational don'ts, in the same parallel construction, and
  // the host groups them the same way under "When *not* to block". Moving it below the "eyes
  // closed" warning would have buried that warning mid-band and stood the two-on-one next to "How
  // much your team blocks at all is a coaching choice", where a listener could hear the coaching
  // choice as scoping the two-on-one away — the host prices that one as a "Never". What IS worth
  // a later look, and is NOT repaired here because it is a rewording rather than a placement: the
  // caption states the two-on-one as an assignment where the host states it as a prohibition
  // ("Never: Block the shot on a 2-on-1"), so the "do not block" is left implicit.
  // ⚠️ SHORTENED 22 October 2026 (1,785 chars; owner: shorter is better). ONLY THE MUTED PICTURE
  // HALF WAS CUT: the drawing conventions are compressed and "Nothing in the picture is the
  // technique" is folded into the glyph sentence. The amber half -- the posture list, the two-on-one,
  // the screen case with "commit fully ... or get out of the lane", and the coaching-choice scope --
  // is unchanged word for word. defender.md still has no "commit fully" sentence of its own (render,
  // 22 Oct: it occurs only in the caption's chunk), so that reasoning above still holds. The
  // "safer is coaching craft" disclosure was kept in short form that day and cut on 24 October.
  // ⚠️ SHORTENED 24 October 2026 (1,487 chars; owner: shorter is better). Cut: the drawing
  // conventions (fourteen feet, the point shot, "one body in the lane"), the "safer is coaching
  // craft" sentence. With "safer" gone the caption makes no safety claim for the disclosure to
  // qualify, and both hosts voice that disclosure next to the caption anyway (render 24 Oct).
  // ⚠️ THE COACHING-CHOICE CLOSE WAS CUT AND THEN RESTORED in short form: cutting it re-chunked
  // body_contact_and_battles.md so the caption fell into the chunk BEFORE the technique prose, and
  // the host's own "Convention. How much your team blocks..." line ended up two chunks away. A cut
  // changes the chunking that the adjacency test was measured on, so re-render after cutting.
  // KEPT WORD FOR WORD: the ⚠️ technique sentence and posture list, the two-on-one, the screen case
  // and "commit fully ... or get out of the lane", which defender.md still voices nowhere else.
  // ✂️ SHORTENED 8 November 2026 (SG208, 1,152 chars). Two hosts, body_contact_and_battles.md
  // :1596 and defender.md :817, both rendered 8 Nov AFTER the cut (see the re-chunk warning
  // above). ⚠️ THE PREMISE OF THE 15 SEPTEMBER RESTORATION NO LONGER HOLDS: it says the caption
  // is voiced BEFORE the remedy because the marker sits above the facts block. In both hosts
  // today the section's ```facts block sits ABOVE the marker, so the posture is voiced first.
  // Cut, as a PAIR so no naked warning is left standing (the 15 September defect):
  //   - "⚠️ The technique is the half that hurts you, and the picture leaves it out" and the
  //     standing posture list. body_contact_and_battles.md voices the list in its facts block
  //     directly before the marker (:1587-1588) and again, under its own ⚠️ "Protect what is not
  //     padded", in the prose directly after (:1600-1602). defender.md voices it in its facts
  //     block directly before the marker (:806-807) and under ⚠️ in the prose directly after
  //     (:820-823), with the on-your-feet / once-down hand scope.
  //   - the two-on-one sentence: body_contact_and_battles.md "Never: Block the shot on a
  //     2-on-1 -- your job as the lone defender is the pass, and the goalie has the shooter"
  //     (:1613, next chunk), a HIGHER tier; defender.md's facts Read line (:810).
  // NOT CUT, though first cut in this wave: the coaching-choice close. A patched render showed
  // the shorter caption moves into body_contact_and_battles.md's chunk 138, and the host's own
  // Convention line (:1622) lands in chunk 140, two chunks on -- the exact re-chunk the 24 October
  // note above records. defender.md voices it at :812, directly before the marker.
  // The glyph moves onto the screen case, which is now the hazard the caption carries.
  // KEPT WORD FOR WORD: the picture half, and the screen case with "commit fully ... or get out
  // of the lane" -- defender.md still voices no "commit fully" sentence anywhere.
  // ✂️ W459 (18 November 2026), 163 -> 159 words. Two hosts (render 18 Nov:
  // body_contact_and_battles.md chunk 145, defender.md chunk 048, after the cut). CUT: picture narrative only,
  // compressed. MOVED, no word lost: the coaching-choice close now comes BEFORE the glyph, so the
  // amber is the screen-case instruction and "commit fully or get out" alone. It cannot be cut:
  // body_contact_and_battles.md voices its own Convention line two chunks on (147), the re-chunk
  // recorded above. ⚠️ W459 diagram review (older Major, fixed): "From in front of your own
  // goalie, do not block" was broader than the owner's "When you are screening your own goalie"
  // (body_contact_and_battles.md :1672) and contradicted defender.md :785, where some systems want
  // defenders blocking aggressively in front of the goalie. It now names the screening case.
  // FULL STOP after "do not block" (was a colon): a negation on a colon can carry
  // onto the clause after it, and the clause after it ends in "get out of the lane". KEPT: the
  // ten-feet-versus-in-front-of-your-goalie sentence (defender.md voices "ten feet beats thirty"
  // but not the in-front-of-your-goalie half), the screen case, and "commit fully ... or get out",
  // which defender.md still voices nowhere else.
  // ✂️ W469 (18 November 2026). COMPRESSION ONLY, NO LIMB CUT. Two hosts; every limb is kept for
  // the reason given above (the coaching-choice close because body_contact_and_battles.md voices
  // its own Convention line two chunks on; the in-front-of-your-goalie half and "commit fully or
  // get out" because defender.md voices neither). Tightened: "with your goalie at the right";
  // "Blocking ten feet from the shooter ... than three feet in front of your own goalie"; "A block
  // there deflects a shot they could not see"; and the closing pair is now two sentences, "Anywhere
  // else, commit fully or get out. Never stand half in the way with your eyes closed." -- the
  // owner's positive lead first, the prohibition last with nothing after it to carry onto. The
  // settled screening sentence is unchanged.
  caption:
    'Where to block a shot from, in your own end with your goalie at the right. An ' +
    'opposition defenceman has the puck at the point, and the faint dashed line is its straight path ' +
    'to the middle of your goal, not a marking on the ice. ' +
    // W602 (21 Nov 2026), caption-echo census: "ten feet from the shooter beats three feet in
    // front of your goalie" is CUT. body_contact_and_battles.md says it under ⚠️ in the "Get
    // close." paragraph directly above the marker, with its "safer is craft" disclosure;
    // defender.md's "Get close." bullet directly below gives "Ten feet beats thirty" with its own.
    // Hedge and the ⚠️ screening limb kept verbatim.
    'How much your team blocks at all is a coaching ' +
    'choice, so find out which yours plays and ask your goalie what they want. ' +
    '⚠️ Where you would be screening your own goalie, do not block. A block there deflects a shot ' +
    'they could not see, so get out of the lane and let them see it. Anywhere else, commit fully or ' +
    'get out. Never stand half in the way with your eyes closed.',

  describe:
    'The defending half of the rink, the net being defended at the right and our goalie in ' +
    'its crease. Three players and no routes. An opposition defenceman stands at the strong-side ' +
    'point on the side drawn at the top of the picture, with the puck just off the blade toward ' +
    'the middle of the ice. A faint dashed line runs from that puck down the ice toward the ' +
    'middle of the goal, stopping about thirteen feet short of the goal line and well clear of ' +
    'the goalie; extended, it would reach the middle of the goal line. One of our forwards ' +
    'stands squarely on that line about fourteen feet from the shooter, so the forward is at the ' +
    'shooter’s end of it and roughly fifty feet from our own goalie. No shot is drawn, no ' +
    'route is drawn, and no second blocker is drawn anywhere on the line.',

  // THE LANE. A two-point unfilled zone, so the renderer draws a faint dashed line rather
  // than a shaded region. Both ends are named positions plus offsets.
  zones: [
    // W645 (3 Dec 2026): at the lane's midpoint the floored bold "t" grazed F's outline, and a
    // zone label touching a glyph can read as that player's role label. 1.6 ft along the lane
    // leaves ~1.3 ft of clear ice between "the" and F's body.
    { points: [SB_PUCK, SB_LANE_END], label: 'the shot lane', fill: 'none', labelDx: 1.6 },
  ],

  players: [
    // labelHint (W642, 1 Dec 2026, labelFloor): straight ABOVE the shooter, close enough to need
    // no leader. The old slot under him ([-3, -7.5]) is refused at the floor size, and the reason
    // it was chosen no longer applies: unhinted (27 Oct 2026) the label went 11 ft above the D on
    // a leader down the blue line, where the dashes vanished into the band. This slot has no leader.
    // The D stands on the blue line, so every slot beside him crosses it, as HEAD's did.
    { id: 'D', team: 'opp', pos: 'D', at: SB_SHOOTER, label: 'the shooter', labelHint: [0, 8] },

    // OURS, so OPEN; a forward, so a CIRCLE. `shooting-lane-and-the-step` draws the mirror
    // image of this player — an opponent standing in a shooter's lane — as a forward and
    // discloses the same silence in the same words: "read it as one body in the lane and not
    // as an assignment". §11 names no position for a shot blocker anywhere, and the one place
    // it does name a job it is the lone defenceman on a two-on-one, which is the case it tells
    // you NOT to block in.
    { id: 'F', pos: 'F', at: SB_BLOCKER, label: 'close to the shooter' },

    { id: 'G', pos: 'G', at: { at: 'crease', dx: -1 } },
  ],

  puck: SB_PUCK,
};

export default [
  anglingYourRoute,
  netFrontWalkOut,
  cornerEscapeRoutes,
  angleIntoTheCorner,
  insideLaneLongerRoute,
  shotBlockGetClose,
];