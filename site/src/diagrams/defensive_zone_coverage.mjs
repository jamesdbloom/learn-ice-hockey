/**
 * Diagrams for content/systems/defensive_zone_coverage.md.
 *
 * The section is the source of truth. Every player and every route below is one
 * its prose describes; where the prose hedges, the caption hedges.
 *
 * THIS DOCUMENT IS A COMPARISON, NOT A SYSTEM. It sets out five named ways of
 * covering the defensive zone — low zone collapse, man-on-man, hybrid, Box+1 and
 * the collapsing box — plus the strong-side overload as the opposite adjustment,
 * and it says in its own first facts block that this is "the most system-dependent
 * part of hockey — two good teams can play completely different systems and both
 * be right". A picture is the most absolute-looking thing on a page, so **every
 * caption here names the system it draws and says it is one of several.** A
 * diagram that merely showed five players in the defensive zone would read as
 * "this is how defensive hockey is played", which is the exact claim the document
 * spends 600 lines refusing to make.
 *
 * TWO PAIRS, NOT SIX SINGLETONS. Two of the moments this document names are
 * transitions, and a still frame cannot carry a transition:
 *
 *   - "The weak-side winger's collapse — the moment that decides the system" is
 *     drawn as TWO frames, before and after, with the captions saying which is
 *     which. It is not drawn as one frame with an arrow and a hope.
 *   - "The walk-down from the point" is drawn TWICE, the same event answered by
 *     two different systems, because the section's own framing is "this is a
 *     coaching choice, so know your team's version". One frame would have been an
 *     answer; two are a choice.
 *
 * WHAT IS DELIBERATELY NOT DRAWN, and why, so the next reviewer does not add it:
 *
 *   - **The back door / weak-side seam.** ⚠️ IT WAS DRAWN, REVIEWED TWICE,
 *     REPAIRED AND CUT — `dz-back-door-seam`, recorded in
 *     project/reviews/round_68_the_body_or_the_puck.md — and it has since been
 *     re-commissioned by a triage that could not see the cut, because the marker
 *     never reached `content/` and `git log -S '](diagram:'` therefore finds
 *     nothing. Read that record before drawing it a third time. Four things
 *     blocked it; three of them still do.
 *       (1) THE SECTION'S FOUR BULLETS ARE EYES, A STICK, A WINGER'S SAG AND A
 *           VOICE CALL. This notation can draw the sag and a body position and
 *           nothing else — it has no stick symbol, a limitation
 *           `stick-in-lane-body-net-side` states in its own caption, and a still
 *           frame cannot show where a player is looking or what he shouts.
 *       (2) BOTH DRAWABLE HALVES ARE ALREADY DRAWN IN THIS FILE.
 *           `dz-strong-side-overload` draws the threat — the attacker alone at
 *           the far post, labelled "nobody on the far post", with the cross-ice
 *           pass as a dashed route — and `dz-collapse-high-slot` draws the
 *           weak-side winger sagged into the high slot. The cut diagram was, in
 *           its second reviewer's words, "`dz-strong-side-overload` with four
 *           players deleted".
 *       (3) THE GEOMETRY AT THE POST DOES NOT FIT. The far post is (89, ±3); a
 *           triangle reaches 4.6 ft at its apex and a circle 3.875, halo
 *           included. A defenceman body-on-man, the attacker he is on, and a
 *           goaltender in the paint do not fit in that box. The cut version put
 *           3.1 of the triangle's 5.4 ft in the blue paint and painted over the
 *           `G`; its repair cleared the crease only by moving the attacker 10.8
 *           ft off the post, which falsified its own caption's "drifts alone to
 *           the far post".
 *       (4) AND THE SECTION USES "the seam" FOR TWO DIFFERENT LANES, so any drawn
 *           seam picks one and thereby authors a claim. "Stick in the seam. The
 *           pass has to cross the slot" is the low lane; "The seam runs through
 *           the high slot", two bullets later, is not. §"The high slot — the
 *           seam" earlier in the same document takes the second reading ("the
 *           seam runs through it — the back-door pass crosses it"), while the
 *           cross-ice route drawn in `dz-strong-side-overload` crosses the centre
 *           line at x ≈ 76, which is `slot`, not `high-slot` (x = 69). Which is
 *           meant needs the section's owner and a source. The round-68 reviewer
 *           declined to assume; so does this note.
 *   - **The hybrid's base shape.** The section says a raw headcount cannot tell a
 *     hybrid from a collapse ("Both a collapse and a hybrid put three low (two D
 *     and the centre), so a raw headcount tells you nothing... What separates them
 *     is where the two wingers are and *why*"). A still frame can show where; it
 *     cannot show why. Drawing it would produce a near-copy of the collapse frames
 *     that differed only in its caption, which teaches nothing and creates a
 *     second place a correction must reach. The hybrid appears where it is
 *     visible — its answer to the walk-down — inside the man-on-man caption, which
 *     is also where the section puts it ("the cleanest answer of the three, and the
 *     main reason hybrids exist").
 *   - **The rotations** (corner to behind the net, low to high, point to point).
 *     Every one is movement over time by two or more players. Each would need its
 *     own before/after pair; five pairs is ten diagrams for material the section
 *     already carries as five bullets.
 *     ⚠️ RE-COMMISSIONED 11 SEPTEMBER 2026 AS "ONE rotation, not five" — the
 *     corner-to-behind-the-net exchange. The answer is written out here rather
 *     than left to be re-derived, because the count was never the whole reason
 *     and a proposal that only fixes the count reads as though it were.
 *       (a) THIS ROTATION IS TWO SEQUENTIAL LEGS BY ONE PLAYER. The section:
 *           "The strong-side defenceman follows it to the post and hands it off
 *           at the midline... the first one slides back to the goalmouth." His
 *           second leg happens only after the OTHER defenceman has committed to
 *           his own post, so one frame has to order three legs by two players.
 *           Numbered arrows can order them, but all three run in the 11 ft
 *           between the goal line (x = 89) and the end boards (x = 100), past a
 *           goal frame that reaches x = 92.3 and a goaltender at (87, 0).
 *       (b) THE ARRIVAL INVARIANT IS NOT THE BLOCKER, so do not cite it as one.
 *           "Takes the carrier as they emerge" is a `stop` route — two bars, the
 *           safe mark by construction, exactly as `dz-walk-down-zone` uses it.
 *       (c) THE AFTER-FRAME IS `dz-collapse-corner` MIRRORED. Once the roles have
 *           swapped the shape is one defenceman on the puck and one at the
 *           goalmouth, which is the frame already placed 21 lines below the
 *           section it would sit in. That is the second reviewer's objection to
 *           the cut `dz-back-door-seam`, in a new place.
 *       (d) A BORROW IS NOT FREE EITHER, and it was checked. `defender-pair-
 *           overview` (defender.mjs; placed in defender.md and
 *           switching_positions.md) already carries the RULE in its caption, in
 *           words close to the section's own — "you swap those jobs the moment
 *           the puck crosses the middle of the ice" — but its PICTURE is that
 *           same shape with four players instead of eleven, so placing it here
 *           puts two near-identical frames within a screen of each other.
 *     What a picture could add that the prose does not is that the handoff line
 *     runs BEHIND the net rather than across the front of it — and that is drawn
 *     already, for the puck rather than for coverage, by
 *     `defender-d-to-d-behind-the-net` (positions.mjs), which shades the slot the
 *     exchange must not cross. If a later round still wants this rotation, the
 *     honest form is the before/after PAIR, and the brief should say so.
 *   - **The mistakes.** "Both wingers sagging at once", "both defencemen drawn to
 *     the same puck". A picture of a wrong shape is a picture, and a reader who
 *     glances at it takes the shape, not the caption that says not to.
 */

// ---------------------------------------------------------------------------
// Shared geometry, named once because several diagrams refer to the same points.
// ---------------------------------------------------------------------------

// The house / home plate, exactly as §"The Problem Every System Solves" defines
// it: "the region bounded by the two goalposts, widening out to the two faceoff
// dots, and up to the top of the two faceoff circles". The posts are at y = ±3
// on the goal line (rink.json goal.post_y), so the two low corners are the posts
// themselves rather than anything invented.
const HOUSE = [
  { at: 'goal-line', dy: 3 },      // (89, 3)   right goalpost
  'faceoff-dot:right',             // (69, 22)
  'top-of-circle:right',           // (54, 22)
  'top-of-circle:left',            // (54, -22)
  'faceoff-dot:left',              // (69, -22)
  { at: 'goal-line', dy: -3 },     // (89, -3)  left goalpost
];

// Our goaltender, in the paint. The crease is 6 ft deep from the goal line, so
// (87, 0) is inside it; anything further out would be a goaltending claim this
// document does not make.
const OUR_G = { at: 'crease', dx: 1 };                       // (87, 0)

// --- The corner situation, shared by the two low-zone-collapse frames ---------
// §"The base shape — puck in the strong-side corner". Their three forwards are
// down low ("which matches their three forwards down there") and their two
// defencemen hold the points.
// A GLYPH IN THE CORNER MUST CLEAR THE ARC, NOT THE STRAIGHT DASHER — the same
// rule positions.mjs states over its own corner cluster, which this module did
// not follow. ASSUMES `site/src/data/rink.json` at sha256-12 92f6bbb5667b, and
// the glyph branches of site/scripts/lib/rink.mjs:
// ⚠️ THIS LINE READ f789ee35b8d9, WHICH IS a7871c7~1. Not a falsified
// measurement: that commit's rink.json diff is 8 lines in and 8 out and
// every one is a `$comment` or a `note`. Re-checked 2026-09-11 by loading
// both revisions and comparing them with `$comment`, `note`, `source` and
// `book` stripped — structurally and numerically identical, so nothing
// derived below moved. The hash is updated so the next re-derivation starts
// from the file on disk rather than from a revision it has to go and find.
//   boards       y = +/-42.5, x = +/-100        rink.json sheet 200 x 85
//   corner arc   radius 28, centres (+/-72, +/-14.5) = (100 - 28, 42.5 - 28),
//                drawn with a 0.6 stroke, so its INNER ink edge is r = 27.7
//   OPP_CARRIER  pos 'F' -> a CIRCLE. r 2.9, stroke 0.75 -> 3.275 of ink;
//                the white halo is a 1.95 stroke centred on r 2.9 -> 3.875.
// ⚠️ THIS COMMENT PREVIOUSLY DERIVED THIS CLEARANCE FOR A TRIANGLE — "opposition
// triangle, apex at cy + 3.6" — and then added 0.8 ft of MITER at the apex. Both
// halves are wrong. Shape carries the POSITION here, not the team (see the header
// of rink.mjs): OPP_CARRIER is `pos: 'F'`, so he is a circle and has no apex. And
// the triangle branch joins ROUND, not miter, so even a real triangle would carry
// 0.4 ft of ink beyond a vertex rather than 0.8 — rink.json's own `point` note
// says so. The two errors happened to land near the right number, which is why
// nothing caught them; the CONCLUSION below still holds, on different arithmetic.
//
// At (84, 34) the circle centre is 22.90 ft from the arc centre. Ink reaches
// 26.17 and the halo 26.77, against an inner boards ink edge of 27.7: 1.53 ft of
// white to the ink, 0.93 ft to the halo. The old (85, 36) was 25.12 out, so its
// ink reached 28.40 and its halo 29.00 — 0.70 ft of a body, and 1.30 ft of white
// ring, drawn THROUGH the dasher, in both frames that share this constant.
// He is still the deepest player on the ice and still in the corner.
//
// WHY NOT FURTHER IN. (82, 34) — the named `corner:right`, where the other five
// diagrams in this file put their corner forward — clears by 2.09 ft, and was
// rejected: it lands 7.81 ft from where frame one's route ends at C_IN_CORNER,
// inside the distance within which an arrowhead may not finish near an opposing
// skater — THE ARRIVAL INVARIANT, stated above `playSvg` in scripts/lib/rink.mjs
// and enforced by scripts/check-arrivals.mjs. The derivation of the figure used to
// be spelled out here; it belongs in one place, and this is not it. Moving the
// carrier to fix the boards would have moved that arrowhead onto him. At (84, 34)
// the gap is 9.43 ft — five inches clear of the 9 ft gate, and the thinnest
// non-goaltender margin in the corpus — and the route is untouched.
const OPP_CARRIER  = { at: 'corner:right', dx: 2 };          // (84, 34) in the corner
// At his stick, up the wall from him, on the side away from the two of ours
// closing on him. THE PUCK MARK IS THIS GUIDE'S OWN ADAPTATION — neither published
// key has a single-puck symbol (rink.mjs records that) — so it is the one mark
// that has to be unmistakable, and a 1.1 ft disc touching a 3.275 ft filled circle
// is not a puck, it is a lobe on a glyph. THE RULE USED HERE, derived from the
// renderer's constants rather than chosen: a puck must clear a glyph's INK by at
// least 0.75 ft of white, i.e. >= 5.125 ft from a forward's centre (3.275 + 1.1 +
// 0.75) and >= 2.25 ft from the nearest point of a triangle's path (0.4 + 1.1 +
// 0.75). Sitting ON the white halo is fine and is in fact the best case: black on
// white reads at any size.
// ⚠️ (81.5, 30) FAILED THAT AND WAS RECORDED AS PASSING. The comment here claimed
// "0.70 ft clear of the triangle's base ink, 0.94 ft clear of D_ON_PUCK's circle" —
// both glyphs named as the other shape, and both figures wrong. Measured: it sat
// 4.717 ft from the carrier, which is 0.34 ft of white against a 3.275 ft circle,
// and it overlapped his halo. It was the tightest margin in the picture and the
// comment warned a future editor off moving it on the strength of a figure twice
// the truth.
// (79, 36.5) was tried and RENDERED WRONG for a reason the arithmetic could not
// show: it sits within a foot of the straight line between the carrier and
// OPP_SUPPORT on the half-wall, so it read as a loose puck BETWEEN two opponents
// rather than as one of them having it. (80.5, 38) is board-side of that line by
// 3.5 ft, which is where a puck in a corner battle actually is, with the carrier
// between it and the ice. Measures: 0.945 ft of white to OPP_CARRIER's ink,
// 11.51 ft to OPP_SUPPORT, 10.06 ft to C_IN_CORNER, and 1.61 ft inside the
// boards' inner ink edge.
const OPP_PUCK     = { at: 'corner:right', dx: -1.5, dy: 4 };   // (80.5, 38) at his stick
const OPP_NETFRONT = { at: 'slot', dy: -6 };                 // (76, -6) the doorstep threat
const OPP_SUPPORT  = 'half-wall:right';                      // (69, 38.5) low support on the wall

// Our own five in that situation. The centre's destination is named once because
// both frames refer to it: frame one as the end of his route, frame two as where
// he is standing.
const D_ON_PUCK    = { at: 'corner:right', dx: 3, dy: -8 };  // (85, 26) 8.06 ft goal-side of the
                                                             // carrier — which is what both frames'
                                                             // `describe` has always said. It read
                                                             // "10 ft" against the carrier's old
                                                             // (85, 36); the glyph did not move when
                                                             // the carrier came off the boards, and
                                                             // the picture now matches the words.
// ⚠️ WAS (83, -6) [dx -2, dy -6]. `rink.json`'s own `goalmouth` $comment (dated
// 2026-09-07) flagged this anchor as overlapping the crease by "roughly 0.94 ft of
// halo" and clearing on the body by "0.04 ft of outlined-body daylight". BOTH
// figures are wrong, re-derived here from `endZone()`'s actual path and the
// triangle branch of `playSvg` (`GLYPH_INK`), and cross-checked against
// `special_teams.mjs`'s own published `NET_FRONT` distances — (82,4) -> 2.038 ft
// and (80,4) -> 3.823 ft, both reproduced to 4 decimals before trusting anything
// else below. The crease's curved front is a circle of radius 6 centred at
// (84.5 + sqrt(20), 0) = (88.9721, 0) — derived from the 4.5 ft straight wings and
// the 6 ft arc radius, not eyeballed. At the OLD position, the nearest point of
// the triangle's PATH (not just its apex — the true minimum lands 0.15 of the way
// down the apex-to-base-right edge) sits 6.372 ft from that centre: the halo
// (path + 1.0) reaches to within 0.628 ft of the crease boundary on the far side,
// i.e. OVERLAPS it by 0.628 ft, and the solid body (path + 0.4) overlaps it too,
// by 0.028 ft — not the 0.04 ft of daylight the old note claimed. Both figures
// verified twice: once analytically (exact edge-distance formula) and once by
// brute-force sampling the renderer's own `glyphCovers` test over the crease
// region, and the two methods agree to three decimals.
//
// THE FIX IS NOT A SIMPLE dx SHIFT. Moving dx more negative (deeper into the
// zone, the BACKDOOR/NET_FRONT precedent) clears the crease but moves the anchor
// TOWARD `OPP_NETFRONT` at (76, -6) — and that pairing was ALREADY overlapping
// before this fix, by 0.596 ft of halo, unrelated to the crease and undocumented
// anywhere. dx -3 clears the crease (halo margin +0.374) but makes the
// OPP_NETFRONT overlap worse (halo deficit -1.479). The two constraints pull in
// opposite directions along x, so the fix moves along y instead: dy -8 (2 ft
// further from the centre line than the original -6, same distance from the goal
// line) clears BOTH — crease halo margin +0.418, OPP_NETFRONT halo margin +0.387,
// both with over a foot of margin on the body-only measure. x is unchanged, so
// distance from the goal line (6 ft) and the "between the net-front forward and
// the goal" relationship in the low-zone-collapse `describe`s are unchanged; only
// the lateral offset from the crease centreline grows, which is still squarely
// "the goalmouth" / "net front" / "on the doorstep" as this const's four users
// each caption it. Checked individually against all four: `dz-collapse-corner`
// and `dz-collapse-high-slot`'s "doorstep between the net-front forward and the
// goal" still holds (x unchanged, still between OPP_NETFRONT's x=76 and the goal
// at x=89); `dz-walk-down-zone`'s "net front" and `dz-walk-down-man`'s "on the net
// front" both still read as net-front coverage, not corner or point. No other
// player or route in any of the four diagrams sits within 20 ft of this anchor —
// OPP_NETFRONT is the only glyph closer than that in any of them.
const D_GOALMOUTH  = { at: 'goalmouth', dx: -2, dy: -8 };    // (83, -8) between the net-front
                                                             //          forward and the net
// (76, 29). Goal-side and inside of the carrier rather than out at the boards
// beside him: the first render put the centre at (78, 33), which crowded the
// carrier's glyph and the puck and pointed his arrowhead into the corner within
// 27 degrees of the carrier himself. Arriving inside him is also the support
// position the section describes — "two on one wins it" is about outnumbering the
// battle, not about joining the pin.
const C_IN_CORNER  = { at: 'corner:right', dx: -6, dy: -5 };
const W_STRONG_PT  = { at: 'point:right', dx: 8 };           // (33, 20) goal-side of their D
const W_WEAK_PT    = { at: 'point:left', dx: 8 };            // (33, -20)

// --- The walk-down situation, shared by the two walk-down frames -------------
// §"The walk-down from the point": "the opposing defenceman skates down from the
// blue line toward the top of the circle — about 35 feet from the goal line".
// top-of-circle is (54, 22) and the goal line is x = 89, so the route's own end
// point *is* the section's 35 feet. Nothing here rounds or restates it.
const WD_FROM      = 'point:right';                          // (25, 20) with the puck
const WD_TO        = 'top-of-circle:right';                  // (54, 22) = 35 ft out
// ⚠️ WAS (28, 18), WHICH IS 0.23 FT FROM THE BASE-RIGHT VERTEX OF THE CARRIER'S
// OWN TRIANGLE — the disc was drawn essentially ON the corner of the glyph and
// rendered as a bulge on it, in BOTH walk-down frames. Nothing mechanical looks at
// the puck: check-arrivals reads routes, check_geometry reads named positions.
// (28, 24.5) is 3.05 ft from the nearest point of that triangle's path, so 1.55 ft
// of white after the 0.4 ink and the 1.1 disc, and 11.6 ft from WD_WINGER. It sits
// above the carry rather than below it because the corridor below — between the
// triangle and WD_WINGER at (33, 14) — is only about 3.2 ft wide and cannot hold
// a puck with any margin at all.
const WD_PUCK      = { at: 'point:right', dx: 3, dy: 4.5 };  // (28, 24.5)
// Our strong-side winger starts goal-side of the man he is watching: the line
// from (25, 20) to the net passes y = 17.5 at x = 33, so (33, 14) is inside it —
// "between that defenceman and the net" (§base shape table).
const WD_WINGER    = { at: 'point:right', dx: 8, dy: -6 };   // (33, 14)

// ---------------------------------------------------------------------------
// 1 · The house
// ---------------------------------------------------------------------------
// No players. This is the target every system in the document is aiming at, and
// drawing five bodies on it would turn a shared definition into one system's
// answer to it.

const theHouse = {
  id: 'dz-the-house',
  title: 'The house in your own zone',
  owner: 'content/systems/defensive_zone_coverage.md',
  half: true,
  width: 900,
  labelFloor: true,

  // ⚠️ SHORTENED to the owner's 25-50 word caption target, 15 September 2026.
  // What was cut is carried by the prose and the ```facts block around the marker,
  // with its qualifications: the shot-value claim and its "depends on whose figure
  // you take" hedge (§Overview, which routes the numbers to Shooting), the outlet
  // trade-off, and "coverage is about choosing which chances you give up" (the
  // section's own Goal: and Priority: facts lines). The caption keeps the part the
  // prose does NOT do: reading the shape off the markings that are painted.
  caption:
    'The house, or home plate — the region every defensive-zone system exists to protect: ' +
    'bounded by the two goalposts, widening to the end-zone faceoff dots and up to the tops ' +
    'of the circles. ' +
    'Nothing here is painted on the ice; the circles, dots and crease that fix its corners are.',

  describe:
    'The defending half of the rink, the defended net at the right. A shaded six-sided ' +
    'region is drawn on the ice: its two narrow corners are the two goalposts on the goal ' +
    'line, it widens out to the two end-zone faceoff dots, and its far edge runs straight ' +
    'across between the tops of the two faceoff circles. The result is the shape of a ' +
    'baseball home plate lying on its side, pointing at the net. No skaters are drawn; ' +
    'our goalie is in the crease, which is how you know which net this is.',

  zones: [{ points: HOUSE, label: 'the house' }],

  players: [
    { id: 'G', pos: 'G', at: OUR_G },
  ],
};

// ---------------------------------------------------------------------------
// 2 · Low zone collapse — frame one of two: the puck goes into the corner
// ---------------------------------------------------------------------------
// The frozen shape is the lesson, so check it against the section's own table
// before the arrow: strong-side D on the puck, weak-side D at the goalmouth,
// BOTH wingers still high on their points, centre still in the high slot. The
// one route is the centre going down — which is what empties the high slot and
// sets up frame two.

const collapseCorner = {
  id: 'dz-collapse-corner',
  title: 'Low zone collapse, puck in the corner',
  owner: 'content/systems/defensive_zone_coverage.md',
  half: true,
  width: 900,
  labelFloor: true,

  // ✂️ CUT 18 November 2026 (W456, owner priority: readable beats defendable; captions target
  // 25-50 words). 254 words -> see the W456 record. This caption carried the whole book-by-book
  // tariff for a hit from behind (Hockey Canada / CARHA game misconduct on the minor with the HC
  // head counterweight, the HC 7.5(c) / CARHA 53(b) mandatory match into the boards or net, the
  // USA Hockey Casebook 608 Sit. 1 / 608(b) / 620(b) / 602(a) tiers and the 608(c) match). It was
  // REMOVED AFTER A LAYER TEST on the sole host, defensive_zone_coverage.md, which voices every
  // limb in §"The base shape" (the "second half of pin the puck" paragraph: never finish into a
  // back, "In most books a call for checking from behind ends your game every time, and in every
  // book it can", the USA Hockey tiers, the HC/CARHA match and the 608(c) match; facts lines on
  // the NHL/PWHL/CARHA/HC ejection, the IIHF and HC head limb "plan on ejection", USA Hockey's
  // minor + misconduct floor and 620(b)), and again in §"What it costs -> A hit from behind"
  // (602(a) "plan on a match for any reckless one", the Casebook 608 Sit. 1 boards case, Hockey
  // Canada's head-contact pricing and "plan on the game misconduct anyway"). The 15 Sept note that
  // the safety unit could go only once routed into the base-shape body is met (it was, 1ea630d4).
  // KEPT, as the one safety sentence: arrives late and unseen, the three legal arrivals, pin the
  // puck not the player, never into their back, and the floor in the base-shape body's own words.
  // USA Hockey "must whenever it is forceful at the boards, head first or reckless", NEVER "only":
  // Casebook 608 Sit. 1 makes major + GM or match "must be called" in all three (this carrier is its
  // player "standing along the boards (back toward the middle of the ice)"); 620(b)/602(a)/608(c)
  // eject in further cases the host voices. W456 diagram review Minor: "You are there to win it,
  // not to join a pin" so "pin the puck" is not heard as an instruction to the arriving centre.
  // Full stop, not the reviewer's semicolon: check_caption_negations flagged "not to join a pin;
  // pin the puck" (a negation closed by ";" can run on into the next clause).
  // The coaching-choice sentence keeps "so ask" closing the "not areas" negation (a bare dash and
  // imperative there could be heard as "don't ask", inverting non-negotiable 7).
  caption:
    // ✂️ W469 (18 Nov 2026). CUT "and one of several" (the next sentence names the alternatives
    // and closes on "ask your coach") and "not a shape to hold" (frame two is the next marker in
    // the same host chunk and opens "a beat after the corner battle begins"; the host's prose
    // directly before walks every puck movement). Nothing after the first sentence changed: the
    // hit-from-behind price is voiced two chunks back in the host, so it stays.
    'Low zone collapse, the standard coverage here, as the puck goes into the ' +
    'strong-side corner: wingers high on the points, the centre down from the high slot as the ' +
    'second body to make it two on one. Frame one of two. Man-on-man or a ' +
    'hybrid would read bodies, not areas, so ask your coach which your team plays. ' +
    // W456 site review (Major, readability): captionNodes() ambers from the FIRST glyph to the END
    // of the caption, so the hazard and the price are plain caption text and the glyph opens the
    // instructions. One word dropped: the "so" before "take the puck", which joined the hazard
    // sentence to the instruction and would now start the amber run mid-sentence.
    'The second body arrives late and unseen on a carrier facing the boards. In most books a call ' +
    'for checking from behind ends your game every time, in every book it can, and under USA ' +
    'Hockey it must whenever it is forceful at the boards, sends them head first into the boards ' +
    'or net, or is reckless. ' +
    '⚠️ Take the puck, take the ice or angle them off it. You are there to win it, not to join a ' +
    'pin. Pin the puck, not the player. Never finish into their back.',

  describe:
    'The defending half of the rink, the defended net at the right, with the puck in the ' +
    'strong-side corner at the top of the picture. Five opposition players: the puck carrier ' +
    'deep in the strong-side corner with the puck drawn at their stick against the boards, so they ' +
    'are facing the wall with their back to the ice, a forward supporting on the strong-side half-wall, a ' +
    'forward at the net front on the weak side of the crease, and their two defencemen at ' +
    'the two points. Six of our own: the strong-side defenceman on the puck about eight feet ' +
    'goal-side of the carrier, the weak-side defenceman on the doorstep between the net-front ' +
    'forward and the goal, the goalie in the crease, both wingers high and just goal-side ' +
    'of the opposing defencemen at the points, and the centre in the high slot. One route: ' +
    'the centre skating from the high slot out to the corner to make it two on one, finishing ' +
    'inside the carrier and short of them rather than behind them.',

  players: [
    // Opposition. Three forwards low and two defencemen at the points, which is
    // the arrangement the section's own sentence describes: "Three of you — both
    // defencemen and the centre — live below the top of the circles, which
    // matches their three forwards down there, while the two wingers hold the
    // points so the opposing defencemen never get a clean seam pass".
    // THE CARRIER IS UNLABELLED IN BOTH FRAMES, and the placer decides that, not
    // taste. He is in a corner with four labelled players and a second opposition
    // forward around him, and `placeLabels` will not put a label anywhere that is
    // nearer somebody else than to its own anchor. Every one of its eighteen
    // offsets here is either inside a glyph's 7 x 8 ft reserve, off the ice, or
    // outside the corner arc — and its fallback sweep does not test the arc at
    // all, only `inside()` does, and the fallback never calls it. So it wrote
    // "puck carrier" 33 ft away at (51.41, 38.75) on a leader that ran within
    // 1.19 ft of the OTHER opposition forward, at (69, 38.5), and straight
    // through his glyph. Both are triangles, so the shape gave the reader no cue
    // they had landed on the wrong man.
    //
    // Shortening does not rescue it: 'carrier' lands 32.9 ft away, 'the puck'
    // 32.1, and 'on it' — five characters — goes outside the boards at (91.92,
    // 34.75). Tested, not assumed. So the words move to the prose, which is where
    // a listener gets them anyway: both captions and both `describe`s open on the
    // puck carrier deep in the strong-side corner, and the puck disc is drawn at
    // his stick. This is how positions.mjs closed the identical defect in its own
    // corner cluster.
    // W642 (labelFloor) re-tested with this frame's "on the puck" removed (below): 'carrier'
    // and 'puck carrier' both still land beside the half-wall forward, not him.
    { id: 'F', team: 'opp', pos: 'F', at: OPP_CARRIER },
    { id: 'F', team: 'opp', pos: 'F', at: OPP_SUPPORT },
    { id: 'F', team: 'opp', pos: 'F', at: OPP_NETFRONT },
    { id: 'D', team: 'opp', pos: 'D', at: 'point:right' },
    { id: 'D', team: 'opp', pos: 'D', at: 'point:left' },

    // Ours. Ids are the positions the section names — it never uses F1/F2/F3 in
    // this document, so neither does the diagram.
    { id: 'G', pos: 'G', at: OUR_G },
    // UNLABELLED IN THIS FRAME ONLY (W642, labelFloor). At the floored size "on the puck" has
    // no slot that reads as his: every one the placer honours is nearer the opposition
    // forward on the half-wall, because the centre's route takes the ice below him, and the
    // phrase will not wrap ("on the" would dangle). A label beside the wrong player teaches
    // the wrong role (W405), so it goes. The describe says "the strong-side defenceman on the
    // puck", the section's table says "On the puck", and frame two labels the same glyph.
    { id: 'D', pos: 'D', at: D_ON_PUCK },
    // W642 labelHints (labelFloor). Auto-placed at the floored size, "leaves the high slot"
    // hung under C nearer the goalmouth D (as it already did at HEAD) and both wingers' labels
    // tied with the opposing D beside them. Each now sits clear of every other glyph: the
    // goalmouth centred under its own D (below-left at x 74 it sat under the net-front forward
    // at x 76 and read as his at 400 px; diagram review), the centre's two lines to his left, the wingers' two lines
    // beside and below them.
    { id: 'D', pos: 'D', at: D_GOALMOUTH, label: 'the goalmouth', labelHint: [0, -10] },
    { id: 'C', pos: 'F', at: 'high-slot', label: 'leaves the high slot', labelHint: [-18, -4], labelWrap: true },
    { id: 'W', pos: 'F', at: W_STRONG_PT, label: 'holds the point', labelHint: [14, -6], labelWrap: true },
    { id: 'W', pos: 'F', at: W_WEAK_PT,   label: 'still on their point', labelHint: [9, -12], labelWrap: true },
  ],

  // One route only, because only one thing happens in this frame. Bowed so the
  // terminal tangent runs up the ice at about 84 degrees rather than in at the
  // carrier — the section's own instruction elsewhere is to skate at the space,
  // not at the puck, and an arrow finishing within a few degrees of an opponent
  // is a defect this project has already shipped once.
  routes: [
    { from: 'high-slot', to: C_IN_CORNER, kind: 'skate', bow: -2 },
  ],

  puck: OPP_PUCK,
};

// ---------------------------------------------------------------------------
// 3 · Low zone collapse — frame two of two: the weak-side winger's collapse
// ---------------------------------------------------------------------------
// No routes at all. This is the after, and the section's whole point is the
// SHAPE that results: four below the top of the circles, one winger still high.
// An arrow here would re-assert the movement frame one already showed and let
// the reader take the two frames as one instant.

const collapseHighSlot = {
  id: 'dz-collapse-high-slot',
  title: 'Low zone collapse, weak-side winger',
  owner: 'content/systems/defensive_zone_coverage.md',
  half: true,
  width: 900,
  labelFloor: true,

  caption:
    // ⚠️ SELF-CONTAINED ON PURPOSE. This read 'The same low zone collapse a beat later',
    // which resolves only in this diagram's OWNER document, where `dz-collapse-corner`
    // sits immediately before it. It is BORROWED into content/positions/defender.md,
    // which has no such predecessor, so 'the same ... a beat later' referred to nothing a
    // listener there had heard. Found by a D1 agent; it was already broken before the
    // markers moved. A borrowed caption must stand alone in every document that hosts it.
    // ⚠️ SHORTENED 15 SEPTEMBER 2026, and what was cut was chosen against BOTH hosts.
    // Dropped: who calls the rotation and the climb back to the point — both hosts
    // carry those in prose or facts within a screen of the marker
    // (defensive_zone_coverage.md §"The weak-side winger's collapse" facts block;
    // defender.md §"The high-slot rotation", immediately above the marker).
    // ⚠️ KEPT, COMPRESSED: the arriving-inside-not-behind warning. It is the only
    // safety limb a defender.md listener gets with this picture — that document does
    // NOT host `dz-collapse-corner`, which is where the full checking-from-behind
    // unit lives — so cutting it here would delete it for that host.
    'A low zone collapse a beat after the corner battle begins — one of several systems — and ' +
    'the weak-side winger’s collapse is where it succeeds or fails. ' +
    'The centre is the second body in the corner, arriving inside the carrier and not behind ' +
    'them, because that carrier is facing the boards and cannot see the centre coming. ' +
    'The weak-side winger has dropped into the high slot; the strong-side winger holds their ' +
    'point, because if both sag the point-to-point pass gives their defenceman a free walk-in. ' +
    'The weak-side point is briefly unmarked on purpose: this system concedes point shots. ' +
    'The rotation is not available if that winger has already followed their own man down off ' +
    'the point.',

  describe:
    // ⚠️ NO POSITIONAL POINTER. This opened "the same moment as the previous diagram one beat
    // later" and continued "The opposition are unchanged… Two of our own players have moved" —
    // three sentences describing a DIFF against whatever picture happens to sit above. True in
    // defensive_zone_coverage.md, where `dz-collapse-corner` is immediately above it. FALSE in
    // content/positions/defender.md, its other host, where the diagram above it is
    // `net-front-walk-out-direction` — a different situation entirely. A `describe` is the SVG
    // <desc> a screen reader announces, so a blind reader there was being told to compare
    // against a picture that is not there. Restated self-contained; nothing described changed.
    'The defending half of the rink, the defended net at the right, a beat after the corner ' +
    'battle begins. The opposition: the puck carrier deep in ' +
    'the strong-side corner, a forward on the strong-side half-wall, a forward at the net ' +
    'front, and two defencemen at the points. Our own five are drawn mid-collapse. The centre ' +
    'has arrived on the inside edge of the strong-side corner, about nine feet from the carrier ' +
    'and about the same from the strong-side defenceman, so the carrier now has one of ours ' +
    'below them and one inside them — that is the two on one. The weak-side winger has come ' +
    'down from the weak-side point ' +
    'into the high slot in the middle of the ice. The strong-side winger is still high at their ' +
    'own point, and the weak-side defenceman is still on the doorstep. The opposition ' +
    'defenceman at the weak-side point now has nobody near them. No routes are drawn.',

  players: [
    // Unlabelled — see the note on the same glyph in the previous frame.
    { id: 'F', team: 'opp', pos: 'F', at: OPP_CARRIER },
    { id: 'F', team: 'opp', pos: 'F', at: OPP_SUPPORT },
    { id: 'F', team: 'opp', pos: 'F', at: OPP_NETFRONT },
    { id: 'D', team: 'opp', pos: 'D', at: 'point:right' },
    { id: 'D', team: 'opp', pos: 'D', at: 'point:left',  label: 'briefly unmarked', labelHint: [-9, -10], labelWrap: true },

    { id: 'G', pos: 'G', at: OUR_G },
    // W642 labelHints (labelFloor). "on the puck" below its D, so it no longer sits on the
    // same row as "second body" and read on with it as one phrase; "the goalmouth" centred
    // under its own D (below-left, it sat under the net-front forward and read as his; diagram
    // review).
    { id: 'D', pos: 'D', at: D_ON_PUCK,   label: 'on the puck', labelHint: [0, -10] },
    { id: 'D', pos: 'D', at: D_GOALMOUTH, label: 'the goalmouth', labelHint: [0, -10] },
    // The centre finishes where frame one's route ended. If these two ever
    // disagree the pair stops being a pair.
    { id: 'C', pos: 'F', at: C_IN_CORNER, label: 'second body' },
    // labelHints (W403, re-tuned W642 for labelFloor). "holds their point": two lines above
    // and right of him, so the words start inside the zone rather than on the blue line.
    // "collapsed into the high slot": the slot above him lays the words along the bottom arc
    // of the upper faceoff circle, and his own 7x8 reserve rules out his row at one line. Two
    // lines to his left, level with him, clear of both circles, the net-front forward and the
    // blue line.
    { id: 'W', pos: 'F', at: W_STRONG_PT, label: 'holds their point', labelHint: [9, 12], labelWrap: true },
    { id: 'W', pos: 'F', at: 'high-slot', label: 'collapsed into the high slot', labelHint: [-21, 0], labelWrap: true },
  ],

  puck: OPP_PUCK,
};

// ---------------------------------------------------------------------------
// 4 · The walk-down, answered by low zone collapse
// ---------------------------------------------------------------------------
// The rest of our five are where §"The rotations" puts them when the puck goes
// low to high: "the wingers close on their points, the centre steps up out of the
// low battle into the high slot, the defencemen recover to the net front and the
// low slot". That sentence is the only reason any of them is where it is.

const walkDownZone = {
  id: 'dz-walk-down-zone',
  title: 'Walk-down against low zone collapse',
  owner: 'content/systems/defensive_zone_coverage.md',
  half: true,
  width: 900,
  labelFloor: true,

  // ⚠️ "the next diagram shows theirs" IS GONE, and not only for length. This caption
  // is borrowed into off-the-ice/how_to_watch_hockey.md; the pair happens to be
  // adjacent there too (:130 and :132) so the pointer resolved, but naming the
  // systems costs the same words and cannot be broken by a marker move in either
  // host. The cardinal-rule tail — coaching choice, named alternative, find out —
  // survives intact and is 16 of the remaining words.
  caption:
    'The walk-down from the point, answered by low zone collapse: the winger follows a few ' +
    'feet and does not chase, so their route ends in a stop, not an arrowhead. ' +
    'The opposing defenceman reaches the top of the circle, about 35 feet from the goal line, ' +
    'untouched. ' +
    'A coaching choice — man-on-man and hybrid teams answer it differently, so find out your ' +
    'team’s version before you need it.',

  describe:
    'The defending half of the rink, the defended net at the right. The opposition ' +
    'defenceman at the strong-side point has the puck and carries it down the ice to the top ' +
    'of the strong-side faceoff circle, about 35 feet from the goal line. Our strong-side ' +
    'winger, who started just goal-side of that defenceman at the point, moves about a dozen feet with ' +
    'them and stops, leaving a clear gap between themselves and the defenceman they have released. ' +
    'The rest of our five have climbed a level with the puck: the centre in the high slot, ' +
    'one defenceman at the net front and the other in the low slot, the weak-side winger on ' +
    'the weak-side point. The opposition have a forward in the strong-side corner, one at the ' +
    'net front and one on the weak-side half-wall, and their other defenceman at the far ' +
    'point. Two numbered routes: one, the walk-down; two, the winger following and stopping.',

  players: [
    // labelHint: just above the D, close enough to need no leader. A leader here either ran
    // down the blue line or crossed the puck, where a dashed line reads as a pass (diagram
    // review, 27 Oct 2026). W642 (labelFloor): two lines at [0, 10], so the lower line clears
    // route tag 1 and the puck; the old one-line [2, 7.2] slot no longer fits at the floored size.
    { id: 'D', team: 'opp', pos: 'D', at: WD_FROM, label: 'walks down from the point', labelHint: [0, 10], labelWrap: true },
    { id: 'D', team: 'opp', pos: 'D', at: 'point:left' },
    { id: 'F', team: 'opp', pos: 'F', at: 'corner:right' },
    { id: 'F', team: 'opp', pos: 'F', at: OPP_NETFRONT },
    { id: 'F', team: 'opp', pos: 'F', at: 'half-wall:left' },

    { id: 'G', pos: 'G', at: OUR_G },
    // W642 labelHints (labelFloor): each label beside its own player, nearer it than any other.
    { id: 'D', pos: 'D', at: D_GOALMOUTH,        label: 'net front', labelHint: [3, -8] },
    { id: 'D', pos: 'D', at: { at: 'slot', dy: 7 }, label: 'low slot', labelHint: [0, 8] },
    { id: 'C', pos: 'F', at: 'high-slot',        label: 'high slot', labelHint: [-15, 0] },
    { id: 'W', pos: 'F', at: WD_WINGER,          label: 'follows a few feet, stops' },
    { id: 'W', pos: 'F', at: W_WEAK_PT,          label: 'weak-side point', labelHint: [6, -10], labelWrap: true },
  ],

  // Numbered because the order is the read: he walks, and only then does the
  // winger decide how far to go. Route 2 is a `stop` — the key's line ending in
  // two short bars — and not a skate, because "does not chase into the corner"
  // is the whole instruction and an arrowhead would say the opposite.
  numbered: true,
  routes: [
    { from: WD_FROM, to: WD_TO, kind: 'carry' },
    { from: WD_WINGER, to: { at: 'point:right', dx: 19, dy: -6 }, kind: 'stop' },
  ],

  puck: WD_PUCK,
};

// ---------------------------------------------------------------------------
// 5 · The walk-down, answered by man-on-man
// ---------------------------------------------------------------------------
// Same opposition, same puck, same walk-down. Only our five change — which is
// exactly the comparison the section draws in "How to Tell Which System Your
// Team Plays": "Watch what happens when an opposing defenceman walks down from
// the point. Nobody follows past a few feet — zone. Somebody tracks them all the
// way — man or hybrid."

const walkDownMan = {
  id: 'dz-walk-down-man',
  title: 'Walk-down against man-on-man',
  owner: 'content/systems/defensive_zone_coverage.md',
  half: true,
  width: 900,
  labelFloor: true,

  // ⚠️ OPENED "The same walk-down under man-on-man". This caption is borrowed into
  // off-the-ice/how_to_watch_hockey.md, and "the same" is one of the exact words the
  // style guide's deixis rule names. It resolved — the pair is adjacent in both
  // hosts — but naming the situation costs nothing and cannot be broken by a marker
  // move. ⚠️ THE HYBRID TRIGGER HEDGE IS 23 OF THE REMAINING WORDS AND IS NOT
  // TRIMMABLE: "usually the faceoff dots" without "some teams draw it at the hash
  // marks or the top of the circles" manufactures a false universal about where a
  // team's man-and-zone line sits.
  caption:
    'The walk-down from the point under man-on-man: the winger goes with the carrier, wherever the carrier ' +
    'goes, including into the corner — the sharpest practical difference from low zone ' +
    'collapse. Everybody else is on a body too. ' +
    'A hybrid produces nearly this picture, and the difference is only the trigger, usually ' +
    'the faceoff dots, though some teams draw it at the hash marks or the top of the circles, ' +
    'so learn your team’s. ' +
    'What man coverage costs is a winger in a footrace with no help behind them.',

  describe:
    'The defending half of the rink, the defended net at the right, and the same walk-down as ' +
    'the previous diagram. The opposition defenceman carries the puck from the strong-side ' +
    'point down to the top of the strong-side faceoff circle. This time our strong-side ' +
    'winger tracks the carrier the whole way, on a route running a few feet goal-side of the carry and ' +
    'finishing just past it, so the winger ends between their man and the net. Our other four are each ' +
    'within a few feet of an ' +
    'opponent rather than in an area: one defenceman on the forward in the strong-side ' +
    'corner, the other on the forward at the net front, the centre on the forward on the ' +
    'weak-side half-wall, and the weak-side winger on the opposition defenceman at the far ' +
    'point. Two numbered routes: one, the walk-down; two, the winger going with the carrier.',

  players: [
    // labelHint: just above the D, close enough to need no leader. A leader here either ran
    // down the blue line or crossed the puck, where a dashed line reads as a pass (diagram
    // review, 27 Oct 2026). W642 (labelFloor): two lines at [0, 10], so the lower line clears
    // route tag 1 and the puck; the old one-line [2, 7.2] slot no longer fits at the floored size.
    { id: 'D', team: 'opp', pos: 'D', at: WD_FROM, label: 'walks down from the point', labelHint: [0, 10], labelWrap: true },
    { id: 'D', team: 'opp', pos: 'D', at: 'point:left' },
    { id: 'F', team: 'opp', pos: 'F', at: 'corner:right' },
    { id: 'F', team: 'opp', pos: 'F', at: OPP_NETFRONT },
    { id: 'F', team: 'opp', pos: 'F', at: 'half-wall:left' },

    { id: 'G', pos: 'G', at: OUR_G },
    // "Both defencemen normally take the two most dangerous forwards, typically
    // whoever is low and around the net" — here the corner and the net front.
    // W559 labelHint (20 Nov 2026): both auto-placed labels crossed a faceoff circle and the goal
    // line. [-8, -7] puts "on the corner" inside the top circle below-left of its D, clear of paint;
    // [-6, -8] puts "on the net front" below-left of its D, off the goal line (still across the lower
    // circle's arc -- no slot the placer honours clears it). Tested together; leaders to each D.
    // W559 follow-up: "on the corner" then [-8, -8] (one foot lower) so the faceoff dot at (69, 22)
    // no longer touches its letter tops; check_label_paint's estimated box now grazes the arc's right
    // edge, which the render does not show (the real text ends short of it).
    // W587: [-9, -8] (1 ft further left) clears the arc in check_label_paint as well -- dot still
    // clear (letter tops ~2 ft below it), leader to its D.
    // W642 (labelFloor): "on the corner" [-6, -8], directly under its D with no leader, letter
    // tops still clear of the dot. "on the net front" in two lines at [0, -12], under its D; one
    // line at [-6, -8] or [-10, -8] pushed "on the third forward" onto the lower faceoff dot.
    { id: 'D', pos: 'D', at: { at: 'corner:right', dy: -8 }, label: 'on the corner', labelHint: [-6, -8] },
    { id: 'D', pos: 'D', at: D_GOALMOUTH,                    label: 'on the net front', labelHint: [0, -12], labelWrap: true },
    // "The centre takes the third forward, often the one supporting on the wall or
    // in the slot" (:229 and :235, which read identically). BOTH locations, and the
    // quote here used to stop at "on the wall." with a full stop the document does
    // not have — a truncation that read as the section naming one place when it
    // names two. The picture draws the wall because the opposition third forward is
    // drawn on `half-wall:left`; that is ONE instance of the convention, not the
    // convention. If that opponent ever moves to the slot, this centre moves with him
    // and nothing here needs rewording.
    // SG165 labelHint: up-left of C as before, 2.3 ft further left so the words end short of the faceoff dot.
    // W558 labelHint (20 Nov 2026): [-14.3, 6] put the words over the faceoff dot and across the
    // circle. [-20, -8] sits them below-left of the circle, clear of all paint, with a leader to C.
    // W642 (labelFloor): at the floored size that slot read nearer the opposition forward on the
    // wall than C (as it already did at HEAD). With "on the other D" below its W it also sat
    // 0.7 em under that label and the two read as one stacked block. So "on the other D" goes
    // ABOVE its W ([12, 8]) and this label is held to one line (`labelWrap: false`): the placer
    // then puts it level with C on a short leader, nearer C than the wall forward (diagram review).
    { id: 'C', pos: 'F', at: { at: 'half-wall:left', dy: 8 }, label: 'on the third forward', labelWrap: false },
    { id: 'W', pos: 'F', at: WD_WINGER,                       label: 'goes with the carrier', labelHint: [3, -8] },
    { id: 'W', pos: 'F', at: W_WEAK_PT,                       label: 'on the other D', labelHint: [12, 8] },
  ],

  numbered: true,
  routes: [
    { from: WD_FROM, to: WD_TO, kind: 'carry' },
    // Finishes goal-side of where the carry finishes, not on it — he is between
    // his man and the net, which is universal principle 2, and the route does not
    // terminate on anybody's glyph.
    // badge: on the default left of travel, tag 2 sat between this route and the carry, almost
    // on the carry's wavy line, so it read as a second step of the walk-down. On the right of
    // travel at the default 9 ft it landed on the leader of "goes with the carrier"; 14 ft
    // along on the right it sits under this route, clear of the leader and the label
    // (diagram review, 27 Oct 2026).
    { from: WD_WINGER, to: { at: 'top-of-circle:right', dx: 4, dy: -6 }, kind: 'skate',
      badge: { along: 14, side: 'right' } },
  ],

  puck: WD_PUCK,
};

// ---------------------------------------------------------------------------
// 6 · Box+1
// ---------------------------------------------------------------------------
// Drawn because the section spends a paragraph on a confusion a picture settles
// in one glance. The section now puts it (facts Key: line, W590): "Not a penalty-kill box -- a kill
// box slides as one unit; Box+1 is a five-player even-strength shape whose box rotates one position
// each time the +1 role passes on." (It used to quote the four-versus-five player count only.)
//
// The box's corners are the section's own words — "two low near the posts, two
// higher near the tops of the circles" — and the comparison table pins the high
// pair's DEPTH exactly: "The two high box players sit at the tops of the circles,
// roughly 29 feet below the blue line". The blue line is x = 25 and the top of the
// circle x = 54, so x = 54 IS the section's 29 feet. Nothing is rounded into place.
//
// WHAT THE SECTION DOES NOT FIX is how wide the two high players stand, and the
// first render exposed the cost of guessing: placed on the named `top-of-circle`
// positions they are 44 ft apart, and the shape drawn through the four of them
// came out as a kite, not "a box around the slot". Pulled 9 ft in toward the slot
// they read as the box the section names. That inset is an offset from a named
// position and not a claim, so the caption says the width is not fixed.
const BOX_HIGH_R = { at: 'top-of-circle:right', dy: -9 };    // (54, 13)
const BOX_HIGH_L = { at: 'top-of-circle:left',  dy: 9 };     // (54, -13)
// ⚠️ THE LOW PAIR IS SET BY THE COLLAPSING BOX, NOT BY THIS DIAGRAM. It is shared,
// because the collapsing box IS this box collapsed, and `dz-collapsing-box` draws
// the house around these two and captions them "all five inside the house". At the
// old (82, +/-7) the ANCHOR was 1.92 ft inside the house's goalpost-to-dot edge and
// the drawn TRIANGLE was not: its apex vertex fell 0.69 ft OUTSIDE that edge, so
// 1.09 ft of black ink and 2.09 ft of white halo were drawn past the boundary, on
// both, and the halo cut a gap in the dashed line at exactly the place the caption
// invites the reader to check. The module comment said "Every one of our five is
// inside the polygon"; that was true of the five anchors and false of the ink.
// The edge from the goalpost (89, 3) to the dot (69, 22) is 19x + 20y = 1751, and
// the support point of this triangle in that edge's normal is the apex, 2.61 ft out
// perpendicular. So a triangle centre clears with ink at 19x + 20y <= 1668 and with
// halo at <= 1651.4. (80, 6) gives 1640: 1.01 ft of ink clearance and 0.41 ft of
// halo clearance. Its base-right vertex (83.118, 4.2) also stays 1.60 ft clear of
// the crease arc, which the goalmouth datum's own $comment in rink.json warns about.
// Cost, stated: 9.49 ft from the post rather than 8.06, and a box 12 ft wide at the
// bottom rather than 14. The section says only "near the posts" and fixes no width.
const BOX_LOW_R = { at: 'goalmouth', dx: -5, dy: 6 };        // (80, 6)  near the post
const BOX_LOW_L = { at: 'goalmouth', dx: -5, dy: -6 };       // (80, -6)

const boxPlusOne = {
  id: 'dz-box-plus-one',
  title: 'Box+1 defensive-zone coverage',
  owner: 'content/systems/defensive_zone_coverage.md',
  half: true,
  width: 900,
  labelFloor: true,

  // ⚠️ THREE THINGS SURVIVED THE CUT ON PURPOSE and are most of the length: the
  // "one of several" framing (this module's own rule — a picture is the most
  // absolute-looking thing on a page), the scope on the introductory-structure claim
  // ("for young players and beginner adults" — dropping it widens the claim to all
  // hockey), and the negative-existence disclosure ("nobody publishes a count"),
  // which is what stops that claim reading as a measured fact. The "29 ft below the
  // blue line" figure went because the picture LABELS it; the concession went because
  // the section's own facts block has it as a Countered by: line.
  caption:
    'Box+1, one of several defensive-zone systems: coaching material calls it the standard ' +
    'introductory structure for young players and beginner adults, and nobody publishes a ' +
    'count of what teams actually run. ' +
    // W602 (21 Nov 2026), caption-echo census: the "not a penalty-kill box" discriminator is CUT.
    // The only host already says it twice within seconds -- the facts block's Key: line directly
    // above the marker and the "Box+1 is not a penalty-kill box" bullet directly below it.
    'The box’s depth is fixed, its width is not, so read the width drawn here as one ' +
    'reasonable version, not a measurement.',

  describe:
    'The defending half of the rink, the defended net at the right. Four of our players stand ' +
    'at the corners of a shaded four-sided region drawn around the slot: two low, one either ' +
    'side of the crease near the posts, and two high and wide at the tops of the two faceoff ' +
    'circles. Our fifth player, marked plus one, is out of the box and up in the strong-side ' +
    'corner on the puck carrier; our goalie is in the crease. The opposition have the ' +
    'carrier in the strong-side corner with the puck, a forward at the net front just outside ' +
    'the low box players, a forward on the weak-side half-wall, and both defencemen at the ' +
    'points with nobody near them. No routes are drawn.',

  // Drawn beneath the players, so the four box corners sit on the four glyphs.
  zones: [{
    points: [BOX_LOW_R, BOX_HIGH_R, BOX_HIGH_L, BOX_LOW_L],
    label: 'the box',
  }],

  players: [
    // W558 labelHint (20 Nov 2026): the auto slot ran the words ALONG the faceoff circle's top arc
    // (check_label_paint --severe). W642 (labelFloor): [-13, -2] no longer fits and fell back onto
    // that arc; [-21, 0] sits the words level with him, above the circle, on a leader.
    { id: 'F', team: 'opp', pos: 'F', at: 'corner:right',                 label: 'puck carrier', labelHint: [-21, 0] },
    // Outside the box, not inside it. At dy -8 he stood on the wrong side of the
    // box's own edge, so the picture showed the structure already beaten.
    { id: 'F', team: 'opp', pos: 'F', at: { at: 'slot', dx: -3, dy: -11 } },
    { id: 'F', team: 'opp', pos: 'F', at: 'half-wall:left' },
    { id: 'D', team: 'opp', pos: 'D', at: 'point:right',                  label: 'unpressured' },
    { id: 'D', team: 'opp', pos: 'D', at: 'point:left' },

    { id: 'G',  pos: 'G', at: OUR_G },
    // Unlabelled: "near the posts" landed almost exactly equidistant between this
    // defenceman and the +1, which is a label that belongs to nobody. The caption
    // says where the low pair stand.
    { id: 'D',  pos: 'D', at: BOX_LOW_R },
    { id: 'D',  pos: 'D', at: BOX_LOW_L },
    // W642 (labelFloor): two lines to his left, outside the box; one line beside him reached
    // the +1 and the faceoff dot.
    { id: 'F',  pos: 'F', at: BOX_HIGH_R, label: '29 ft below the blue line', labelHint: [-12, -10], labelWrap: true },
    { id: 'F',  pos: 'F', at: BOX_HIGH_L },
    // "the fifth player, the '+1', is the only one who chases the puck". Which of
    // the five it is changes with the puck — the section says the role "passes to
    // whoever is now nearest" — so the glyph carries the role, not a position.
    // W559 labelHint (20 Nov 2026): the auto slot crossed the goal line and the circle's arc.
    // [-8, -7] sits it inside the circle below-left of the +1, off the goal line, leader to the +1
    // (it still crosses the arc's right edge -- no honoured slot clears it). Follow-up: [-8, -8], one foot
    // lower, so the faceoff dot at (69, 22) no longer touches the letter tops.
    // W642 (labelFloor): one line at [-8, -8] read nearer the puck carrier than the +1. Two lines
    // directly below the +1 at [-3, -10], clear of the faceoff dot.
    { id: '+1', pos: 'F', at: { at: 'corner:right', dy: -8 }, label: 'the only one chasing', labelHint: [-3, -10], labelWrap: true },
  ],

  // ⚠️ WAS (80, 31): 3.606 ft from the carrier's centre against 3.275 ft of ink,
  // so the disc overlapped the FILLED circle and read as a lobe on the glyph.
  // (76.5, 35) was tried and COLLIDED WITH THE "puck carrier" LABEL, which
  // `placeLabels` had already put in that space — it does not know about the puck,
  // and the rendered text read "puck carrie" with the disc where the r should be.
  // (78, 30) is 5.657 ft from both the carrier and the chaser at (82, 26) — 1.28 ft
  // of white to each — clear of every label, and outside the box, which is the
  // whole point of the +1.
  puck: { at: 'corner:right', dx: -4, dy: -4 },
};

// ---------------------------------------------------------------------------
// 7 · The collapsing box
// ---------------------------------------------------------------------------
// The house is redrawn here on purpose: "all five of you are inside the house"
// is a claim about a region, and a reader cannot check it against a region that
// is not on the picture. ⚠️ SO THE TEST IS INK, NOT ANCHORS. Every one of our five
// is inside the polygon *as drawn* — outline and white halo both — and the working
// is on BOX_LOW_R and on the two flank forwards below. The anchors were inside all
// along; two of the glyphs were not, and this comment used to certify the anchors.

const collapsingBox = {
  id: 'dz-collapsing-box',
  title: 'The collapsing box',
  owner: 'content/systems/defensive_zone_coverage.md',
  half: true,
  width: 900,
  labelFloor: true,

  // ⚠️ THE FOUR USE CASES BECAME TWO PLUS "in spots". Listing two of four with a bare
  // "or" would have read as the complete list; "in spots" says it is not, and the
  // section's own Read: facts line carries all four. "Not to defend a whole game"
  // stays — it is the hedge that keeps a state from reading as a system.
  caption:
    // W604 (21 Nov 2026), short-caption echo, SUPERSEDING the note above: the shrink narrative, "concedes
    // the entire outside by design" and the uses sentence CUT -- the paragraph two blocks above the marker,
    // the facts Convention:/Risk:/Read: lines and the "Where the collapsing box gets used" list directly
    // below carry all of it (all four uses). "A state rather than a full system" and the caption-only
    // breakout-speed cost kept.
    'The collapsing box — a state rather than a full system — with the puck below the goal ' +
    'line: all five defenders inside the house, sticks in the passing lanes, the points left ' +
    'open. It leaves no breakout speed the moment you win the puck.',

  describe:
    'The defending half of the rink, the defended net at the right, with the shaded house ' +
    'region drawn on the ice. All five of our players stand inside it: two defencemen low, ' +
    'one either side of the crease and about nine feet off the posts, and three forwards ' +
    'above them, one in the high slot and one either side of the slot. Our goalie is in ' +
    'the crease. The opposition have the puck carrier behind the net, a forward in the ' +
    'strong-side corner, a forward on the weak-side half-wall, and both defencemen at the ' +
    'points — all five of them outside the shaded region. Only the carrier behind the net is ' +
    'near anybody, about fourteen feet from our low defenceman; the other four have nobody ' +
    'within twenty feet. No routes are drawn.',

  // The house is drawn but NOT labelled here. A zone label is written at the
  // polygon's centroid with no collision avoidance, and the centroid of the house
  // is the high slot — which in this diagram has one of our forwards standing on
  // it, so the first render printed "the house" straight through his glyph. The
  // caption and the player label carry the word instead, and `dz-the-house`
  // establishes the region.
  zones: [{ points: HOUSE }],

  players: [
    { id: 'F', team: 'opp', pos: 'F', at: { at: 'behind-net', dy: 6 } },
    { id: 'F', team: 'opp', pos: 'F', at: 'corner:right' },
    { id: 'F', team: 'opp', pos: 'F', at: 'half-wall:left' },
    // W642 (labelFloor): two lines below-right of him, off the blue line.
    { id: 'D', team: 'opp', pos: 'D', at: 'point:right', label: 'unmarked at the point', labelHint: [12, -10], labelWrap: true },
    { id: 'D', team: 'opp', pos: 'D', at: 'point:left' },

    { id: 'G', pos: 'G', at: OUR_G },
    { id: 'D', pos: 'D', at: BOX_LOW_R },
    { id: 'D', pos: 'D', at: BOX_LOW_L },
    // (74, +/-10), not (76, +/-9). A circle's halo reaches 3.875, so the forward
    // constraint against the same edge is 19x + 20y <= 1644.1; (76, 9) gave 1624
    // and passed on its own. It failed against the LOW PAIR once they came inside
    // the house: at (80, 6) the triangle's path runs 3.16 ft from (76, 9), and two
    // glyphs need 3.675 ft of it before their ink touches. (74, 10) gives 5.39 —
    // 1.72 ft of white — and 1606 against the edge, so 1.38 ft of halo clearance.
    { id: 'F', pos: 'F', at: { at: 'slot', dx: -2, dy: 10 } },
    { id: 'F', pos: 'F', at: { at: 'slot', dx: -2, dy: -10 } },
    // W642 (labelFloor): two lines to his left, across the house's far edge, on a leader.
    // The house has no room for the words between the five glyphs, and the auto slot hung them
    // under him, nearer the low forward than their own (as it already did at HEAD).
    { id: 'F', pos: 'F', at: 'high-slot', label: 'all five inside the house', labelHint: [-22, -6], labelWrap: true },
  ],

  puck: { at: 'behind-net', dx: -3.5, dy: 10 },
};

// ---------------------------------------------------------------------------
// 8 · The strong-side overload
// ---------------------------------------------------------------------------
// "The opposite adjustment: instead of collapsing toward the net, all five
// players shift to the puck side, cutting the ice in half." Every one of our
// five is drawn on the puck side of the centre lane — that is the shape, and if
// one of them drifted across it would stop being an overload.
//
// The counter is drawn because the section names it in the same breath: it "dies
// to one hard accurate cross-ice pass — the whole weak side is unoccupied by
// design". A picture of the shape without the counter would sell the system.

const overload = {
  id: 'dz-strong-side-overload',
  title: 'Strong-side overload coverage',
  owner: 'content/systems/defensive_zone_coverage.md',
  half: true,
  width: 900,
  labelFloor: true,

  // ⚠️ THE DISCLOSURE IS 26 OF THESE WORDS AND IS THE POINT OF THE SENTENCE IT SITS
  // IN. "Some teams use it as their base, others as a situational squeeze" is a claim
  // about frequency that nobody has counted; without "nobody publishes a count … so
  // neither is offered here as the commoner one" the caption silently ranks them.
  // Both survive below VERBATIM and are most of the remaining length.
  //
  // ⚠️ WHAT WAS CUT, 16 SEPTEMBER 2026, AND WHY IT IS NOT A LIMB. This caption used to
  // re-tell the paragraph it now sits directly beneath — §"The strong-side overload",
  // which is where scripts/check_caption_echo.py measured it at 41.2% of its 5-word
  // runs, the second-highest in the corpus. `md_to_speech.py` emits "Diagram. " +
  // caption and nothing else, so a listener heard "cutting the ice in half", "squeezing
  // the carrier", "dies to one hard accurate cross-ice pass" and "the whole weak side is
  // unoccupied by design" twice in a row, the second time with nothing added. Every one
  // of those four is carried by the prose block immediately above the marker, checked
  // line by line before the cut. What did NOT come out: the shape itself (a caption must
  // stand alone — this module's own rule, after a borrowed caption was found resolving
  // only in one host), the notation pointer to the dashed route, the disclosure, and the
  // cardinal-rule tail.
  caption:
    'The strong-side overload: all five defenders on the puck side, and the weak side ' +
    'unoccupied by design. ' +
    'The dashed route is the counter — the cross-ice pass to the attacker alone at the ' +
    'far post. ' +
    'Some teams use it as their base system, others as a situational squeeze; nobody ' +
    'publishes a count of what teams actually run, so neither is offered here as the ' +
    'commoner one. A coaching choice: find out whether yours plays it, and when.',

  describe:
    'The defending half of the rink, the defended net at the right. The opposition puck ' +
    'carrier is on the strong-side half-wall with a teammate supporting in the strong-side ' +
    'corner, and a third forward is alone at the far post on the weak side of the net. All ' +
    'five of our players are on the puck side of the ice: a defenceman squeezing the carrier ' +
    'from below, a defenceman at the strong side of the net front, the centre inside the ' +
    'carrier, one winger above the carrier cutting off the ice up the wall, and the other winger ' +
    'shifted across into the strong-side high slot. The entire weak side of the zone is ' +
    'empty. One route: a dashed cross-ice pass from the carrier to the attacker at the far ' +
    'post, crossing the slot in front of the crease.',

  players: [
    // W642 (labelFloor): "carrier", the section's own word ("squeezing the carrier"), beside him
    // on the boards. "puck carrier" at the floored size reached as near our high winger as him.
    { id: 'F', team: 'opp', pos: 'F', at: 'half-wall:right', label: 'carrier', labelHint: [-12, 0] },
    { id: 'F', team: 'opp', pos: 'F', at: 'corner:right' },
    { id: 'F', team: 'opp', pos: 'F', at: { at: 'goalmouth', dx: -2, dy: -8 },
      label: 'nobody on the far post', labelHint: [-18, -6], labelWrap: true },
    { id: 'D', team: 'opp', pos: 'D', at: 'point:right' },
    { id: 'D', team: 'opp', pos: 'D', at: 'point:left' },

    { id: 'G', pos: 'G', at: OUR_G },
    // ⚠️ WAS (77, 33.5), WHICH IS INSIDE THE OPPOSITION FORWARD AT `corner:right`.
    // The nearest point of this triangle's path came 2.78 ft from that circle's
    // centre; the circle's ink alone is 3.275, so about 0.9 ft of two bodies were
    // drawn through each other and the halo took it to 2.1. A picture may not show
    // a defender standing inside an opponent, whatever the caption says.
    // (76, 30.5) is 5.16 ft from that forward's glyph — 1.49 ft of white — and
    // 8.27 ft goal-side and inside of the carrier on the half-wall, which is the
    // "squeezing the carrier from below" the `describe` names: between him and the
    // net, not out on the wall beside his support. It also keeps 2.08 ft off the
    // cross-ice pass line, which the old position had 3.36 ft of.
    { id: 'D', pos: 'D', at: { at: 'half-wall:right', dx: 7, dy: -8 } },
    { id: 'D', pos: 'D', at: { at: 'goalmouth', dx: -3, dy: 7 } },
    { id: 'C', pos: 'F', at: { at: 'faceoff-dot:right', dx: -4, dy: 2 } },
    { id: 'W', pos: 'F', at: { at: 'top-of-circle:right', dx: 2, dy: 8 } },
    { id: 'W', pos: 'F', at: { at: 'faceoff-dot:right', dx: -8, dy: -8 },
      label: 'all five on the puck side', labelHint: [-12, -10], labelWrap: true },
  ],

  routes: [
    // Crosses y = 0 at about x = 76 — in front of the slot, not through the
    // crease or across the goal mouth — and stops about six feet short of the
    // far-post attacker rather than on his glyph.
    { from: { at: 'half-wall:right', dx: 1, dy: -5.5 }, to: { at: 'slot', dx: 1, dy: -6 },
      kind: 'pass' },
  ],

  // ⚠️ WAS (70, 34.5), 4.12 ft from the carrier's centre — 0.25 ft INSIDE his ink,
  // so the disc rendered as a bump welded to the bottom of his circle. The pass
  // starts on the puck and moves with it. (70, 33) is 5.59 ft out: 1.215 ft of
  // white to his ink, and 3.77 ft to the nearest point of our own D's triangle.
  puck: { at: 'half-wall:right', dx: 1, dy: -5.5 },
};

export default [
  theHouse,
  collapseCorner,
  collapseHighSlot,
  walkDownZone,
  walkDownMan,
  boxPlusOne,
  collapsingBox,
  overload,
];
