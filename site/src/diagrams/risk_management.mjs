/**
 * Diagrams for content/hockey-iq/risk_management.md.
 *
 * The section is the source of truth. Every region and every player below is one
 * its prose places, and where the prose hedges, the caption hedges.
 *
 * WHY THIS DOCUMENT GETS A MAP AND TWO PLAYS, AND NOTHING ELSE. Its subject is
 * *where on the ice a mistake costs what*, which is the one thing the rink
 * primitives draw directly. Checked, section by section, before writing anything:
 *
 *   "Risk is a function of location" ... THE RISK MAP below. Nothing in the corpus
 *                                       draws the cost gradient; it is this
 *                                       document's own table and its spine.
 *   "The second test: who is behind
 *    you?" ............................ THE PINCH PAIR below. `forecheck-pinch`
 *                                       draws the pinch's EXECUTION — the race to
 *                                       the wall — and says in passing that
 *                                       holding the middle "is what makes a failed
 *                                       pinch a two-on-one rather than a
 *                                       breakaway". It does not draw the count
 *                                       behind the puck, which is what this
 *                                       section teaches and the only reason these
 *                                       two exist.
 *   §1, D-to-D through the slot ....... `breakout-d-to-d`, already referenced at
 *                                       risk_management.md:148 before this file
 *                                       existed. Referenced, not redrawn.
 *   §4, both defencemen to the puck ... `never-both-defencemen-to-the-puck` below.
 *                                       ⚠️ THIS LINE USED TO SAY "Referenced" AND
 *                                       NAMED `defensive-zone-support` AND
 *                                       `loose-puck-who-goes`. Neither was ever
 *                                       wired up — grep for `diagram:` in
 *                                       risk_management.md and neither id
 *                                       appears — so the claim was false the
 *                                       whole time it stood. Checked on the
 *                                       merits too: `defensive-zone-support` is a
 *                                       breakout-options picture, not a "who goes
 *                                       to a loose puck" one, and
 *                                       `loose-puck-who-goes` draws the CORRECT
 *                                       structure (one goes, one supports, a
 *                                       third holds the net front) rather than
 *                                       the failure this section teaches — its
 *                                       net front is occupied, where this
 *                                       section's point is that it is empty. So a
 *                                       new diagram is drawn instead of a
 *                                       reference, and it draws the error, not
 *                                       the fix.
 *   §"Decision hierarchies by zone" ... every option in the defensive-zone list has
 *                                       a picture in breakouts.mjs
 *                                       (`breakout-up`, `-wheel`, `-d-to-d`,
 *                                       `-reverse`, `-rim`); the neutral-zone and
 *                                       offensive-zone lists are drawn by
 *                                       zone_entries.mjs and offensive_zone_play.mjs.
 *                                       A hierarchy is an ORDER, and an order is
 *                                       not a picture.
 *
 * WHAT THIS DOCUMENT WANTS DRAWN AND CANNOT BE, recorded so the next author does
 * not spend the afternoon rediscovering it:
 *
 *   "Why north turnovers are so much worse than south turnovers". The asymmetry is
 *   between two SEQUENCES — a turnover that is the counter-attack, against one
 *   separated from it by four or five seconds. A still picture has no time axis,
 *   and two turnovers drawn on one sheet read as one play with two pucks. The
 *   risk map carries the half of it that is spatial (the gradient runs along the
 *   ice) and the caption says outright that direction is not drawn.
 *
 *   The expected-value table. Four numbers with an explicit "take the ranking, not
 *   the decimals" caveat attached, from two European professional leagues. A
 *   picture of them would be a chart, not a rink, and the corpus's notation has no
 *   vocabulary for one.
 *
 * ASSUMES, and dies if any of them moves: site/src/data/rink.json AS ON DISK IN
 * THIS WORKING TREE — blue-line (25, 0), centre-point (25, 0), point (25, +/-20),
 * neutral-dot (20, +/-22), top-of-circle (54, +/-22), faceoff-dot (69, +/-22),
 * half-wall (69, +/-38.5), boards (69, +/-42.5), high-slot (69, 0), goal-line
 * (89, 0), behind-net (94, 0), crease (86, 0), sheet 200 x 85 with a 28 ft corner
 * radius — and rink.mjs's glyph radius 2.9 with its 1.95 halo stroke (ink to
 * 3.875 ft), and ARRIVAL = { glyph: 2.9, noArrow: 9.0 }. Every clearance below is
 * stated against those numbers.
 *
 * PERSONNEL IS NOT SHAPE. The published key has no neutral glyph — a circle is a
 * forward and a triangle a defenceman — so every glyph is a personnel claim
 * whether the diagram wants to make one or not. The pinch pair is the one place
 * this document names positions itself ("your centre", "a defenceman joining the
 * attack"), so the glyphs follow its words; where it names nobody, the caption
 * says what was drawn and that it is not part of the teaching.
 */

// A caption clause that appears in more than one diagram is imported, never
// retyped. The short wall posture below is shared with the breakouts, forechecking and
// puck-handling captions; its wording, its order and why it is the short form are
// in wall_contact_clauses.mjs.
import { WALL_POSTURE_SHORT } from './wall_contact_clauses.mjs';

const OWNER = 'content/hockey-iq/risk_management.md';

/* ------------------------------------------------------------------ *
 * Shared construction
 * ------------------------------------------------------------------ */

/**
 * Points along the board arc in one corner, as offsets from a goal line.
 *
 * A region that runs to the wall has to follow the wall. Drawn straight across the
 * corner the polygon spills over the dasher — nothing clips a zone, the renderer
 * appends them at the top level of the SVG — and drawn short of it, it reads as a
 * region that stops before the boards, which is a claim this document does not
 * make.
 *
 * rink.json gives the sheet as 200 x 85 with a 28 ft corner radius and puts the
 * goal line 11 ft from the end boards, which fixes the arc completely: the centre
 * of curvature is 28 ft in from the end boards and 28 ft in from the side boards,
 * i.e. at (72, 14.5) with the origin at centre ice.
 *
 * ⚠️ THIS IS THE SECOND COPY OF THIS FUNCTION IN THE CORPUS. `boardArc` in
 * rink_map_and_glossary.mjs is the first. Two modules deriving one arc is exactly
 * the shape check_zones.py's own header records ("three modules define their own
 * HIGH_SLOT"), so it is written down here rather than left to be discovered.
 *
 * ⚠️ THIS COMMENT SAID "no diagram module imports anything", AND THAT WAS FALSE
 * when it was written — offensive_zone_play.mjs and playing_without_the_puck.mjs
 * both import from rule69_clauses.mjs. It was the stated reason for not
 * consolidating, so a false premise was doing the load-bearing work.
 *
 * ⚠️ AND IT SAID "export the first instead of writing this one again". THE FIRST
 * CANNOT DO THE JOB: rink_map_and_glossary.mjs's is one-argument and reaches the
 * near end only; it needs a separate `boardArcFar` for the other. THIS one takes
 * `ex` and does both, so it is the one now exported, and rules_primer.mjs imports
 * it rather than becoming the third copy. Export this, not that.
 *
 * ⚠️ THE STEP IS ONE FOOT AND WAS FOUR, AND THE FOUR WAS VISIBLE IN THE RENDER.
 * Stepping x uniformly is wildly non-uniform in ARC LENGTH, because dy/dx runs to
 * infinity as the arc turns into the end boards. The last chord of a 4 ft walk,
 * x 96 to 100, spans 31 degrees of the quarter-circle and falls 1.02 ft inside the
 * true arc; the first spans 8.2 degrees and falls 0.07 ft inside it. On
 * `the-risk-map` that shortfall rendered as a white wedge of unshaded ice in each
 * corner of "their end" with the region's DASHED EDGE drawn straight across it —
 * the fill stopping short of the boards, and the dashes asserting a boundary where
 * the only boundary is the wall. It never showed in rink_map_and_glossary.mjs
 * because those zones carry `stroke: 'none'`. At 1 ft the worst chord falls 0.25 ft
 * inside the arc, less than the 0.35 ft stroke that draws it.
 *
 * ⚠️ AND THE STEP MOVES A ZONE LABEL, WHICH IS NOT OBVIOUS FROM ANYTHING HERE. The
 * renderer places a zone label at the polygon's VERTEX MEAN rather than its area
 * centroid, so how densely this function samples is part of where that label lands:
 * "their end" sat at x 84.11 with eight arc points a side and sits at 85.43 with
 * twenty-nine, because the two vertices at x 69 carry proportionally less of the
 * mean. The area centroid is 83.0 and does not move at all. Do not change this step
 * without re-checking that label against the end boards — the arithmetic is under
 * the "their end" zone below.
 *
 * @param {number} sy  +1 for the side the diagram calls "right", -1 for the other
 * @param {number} ex  +1 for the near end (positive x), -1 for the far end
 */
export function boardArc(sy, ex) {
  const R = 28, CX = 72, CY = 42.5 - 28;      // 14.5
  const pts = [];
  for (let x = CX; x <= 100.0001; x += 1) {
    const dy = Math.sqrt(Math.max(0, R * R - (x - CX) ** 2));
    pts.push({
      at: ex > 0 ? 'goal-line' : 'goal-line::far',
      dx: +(ex * (x - 89)).toFixed(3),
      dy: +(sy * (CY + dy)).toFixed(3),
    });
  }
  return pts;
}

/* ------------------------------------------------------------------ *
 * 1 - The risk map                            (section "Risk is a
 *     function of location", and its table)
 * ------------------------------------------------------------------ */

// THE SHADING IS A GRADIENT, AND THAT IS A DEVICE RATHER THAN THE CORPUS'S
// NOTATION, so it is declared in the caption and in the <desc> instead of being
// left for a reader to infer. The renderer offers exactly two fills — `danger`
// red for "never move the puck through here" and the default blue for "stand
// here" — because one fill once meant both in the same document. Five grades will
// not fit in two fills, so the fill stays RED for every graded-by-cost region and
// only its ALPHA moves. Nothing new is being said with colour: red is still cost,
// blue is still the ice you want.
//
// Alphas, and the composite arithmetic, because the slot is drawn OVER the zone:
//   HIGH        0.15                      your own end, and the middle of the NZ
//   CATASTROPHIC 0.21 over HIGH           1 - (1 - 0.15)(1 - 0.21) = 0.33
//   MODERATE    0.09                      their blue line
//   LOW         the default blue          their end
// So the four red shades a reader actually sees are 0.33, 0.15, 0.15, 0.09 — and
// the two 0.15s are the point of the picture rather than an accident: this
// document grades your own end and the middle of the neutral zone THE SAME.
//
// ⚠️ THE GRADIENT DOES NOT SURVIVE GREYSCALE, AND THE CAPTION USED TO TELL THE
// READER TO READ THE SHADES. Sampled off the delivered PNG (Rec. 709 luma, flat
// patches, background white 255):
//
//   your own slot   Catastrophic  188.8      their end        Low       230.2
//   your own zone   High          225.3      their blue line  Moderate  236.8
//   the middle      High          225.3
//
// The four REDS do rank correctly and keep ranking correctly in greyscale. The
// break is at the red/blue boundary: "their end" is the one region graded LOW and
// the one region drawn in blue, and a 0.14 blue prints DARKER than a 0.09 red —
// so the cheapest ice on the sheet reads as more dangerous than the band at their
// blue line, and sits 4.9 luma levels from the two HIGH regions. That inversion
// cannot be alpha-tuned away: over white, red at alpha a lands at 255 - 197.7a and
// blue at 255 - 177.1a, so fitting MODERATE between HIGH and the blue LOW needs an
// alpha inside 0.125-0.15 — five grades inside a 30-level band, three of them
// within 5 levels of each other. A greyscale reader cannot rank that however it is
// tuned. So the ordering is carried by the caption's WORDS, and the caption no
// longer asks anyone to rank the shades. See the caption's closing sentences.
const HIGH = 'rgba(200,16,46,0.15)';
const CATASTROPHIC = 'rgba(200,16,46,0.21)';
const MODERATE = 'rgba(200,16,46,0.09)';

const theRiskMap = {
  id: 'the-risk-map',
  title: 'Turnover risk map',
  owner: OWNER,
  half: false,
  width: 1100,

  // ⚠️ CAPTION CUT FROM 407 WORDS TO 55 ON 18 September 2026, AND NOTHING IN IT WAS
  // DELETED — IT WAS ROUTED. Before this cut the caption was the SOLE carrier of five things:
  // a coaching-consensus disclosure, a negative-existence claim (no source ranks the five
  // regions against each other), a greyscale/e-ink legibility caveat, an undefined-edges /
  // "their end" scope clause, and a note that the map cannot show a turnover's direction.
  // The first two were checked against the host document's prose and were ALREADY there —
  // the vocabulary section and the Honest caveat under the risk-map table both state the
  // consensus-not-measurement limit and the "nothing ranks the five against one another"
  // claim in full, with more scope than the caption ever carried. The other three were not
  // in the prose anywhere, so they are now: risk_management.md carries three new paragraphs
  // directly after `![](diagram:the-risk-map)`, in this order — the greyscale/e-ink caution,
  // the undefined-edges and "their end" scope clause (the same one a shortening once cut and
  // this file's history recorded as "do not cut it again" — it is not cut, it has a home
  // outside the caption now), and a one-sentence flag that the map has no sense of direction,
  // which hands straight off to "Why north turnovers are so much worse than south turnovers",
  // the very next section, where the mechanism was already spelled out at length. Cutting the
  // caption further than this is fine PROVIDED whatever is cut still lives in that prose —
  // check it there before shortening again, not by re-reading this comment.
  //
  // NO WARNING GLYPH ON THIS CAPTION, and none is needed: `captionNodes()` in
  // site/src/plugins/remark-corpus.mjs promotes from the first ⚠️ to the end of the caption
  // with no closing delimiter, and there is no longer a caveat run for it to amber. Round 58's
  // invariant — no tactical prose is ever ambered — holds trivially now because the caption
  // is short enough that nothing in it needs the safety colour.
  //
  // ⚠️ The caption's coaching-consensus/measurement limit was REWRITTEN on 14 September 2026,
  // before this cut: it used to carry the document's flat 'no study ranking turnovers by where
  // on the ice they happen was found for it', and one of the five regions had by then been
  // priced, so that absence claim was stale inside the very document that had corrected it.
  // The prose this caption now defers to carries the corrected, scoped version.
  caption:
    'A map of turnover cost by location, by coaching consensus rather than measurement. Own net ' +
    'left, attack left to right; darker red costs more. Your own slot is worst; your own end and the ' +
    'middle of the neutral zone share a shade — both dangerous, the middle also disorganised; their ' +
    'end, in blue, is cheapest.',

  describe:
    'The full 200-foot sheet, seen from above, with no players and no routes. Your own end is ' +
    'at the left and the opposition end at the right. Four regions are shaded in red and one ' +
    'in blue, and the four reds carry three different strengths, because two of them are ' +
    'deliberately the same. Your whole defensive zone, from the end boards at ' +
    'the left to your own blue line and following the two board arcs into the corners, carries ' +
    'a medium red. Inside it, a much darker red rectangle runs down the middle of that zone ' +
    'from the tops of the two faceoff circles to the front edge of the goal crease, its sides ' +
    'on the inner edges of the circles: it is labelled "your slot". A band of the same ' +
    'medium red as your defensive zone spans the neutral zone from blue line to blue line, its ' +
    'sides on the two faceoff-dot lines, labelled "the middle". A narrow, much fainter red band ' +
    'runs across the full width of the ice from the opposition blue line about eight feet into ' +
    'their zone. The deep end of their zone, from the boards level with their faceoff dots back ' +
    'around both corner arcs to the end boards, is shaded blue and labelled "their end". The ' +
    'ice between the faint band at their blue line and their faceoff dots is left unshaded.',

  zones: [
    {
      // YOUR OWN ZONE — the whole defensive zone, blue line to end boards, drawn
      // first so the slot can sit on top of it. Its boundary is entirely painted
      // — a blue line and the boards — which is why it carries NO dashed outline:
      // a second, dashed line drawn along a real one invites a reader to take the
      // wrong pair for the marking. Same reasoning, and the same `stroke: 'none'`,
      // as the trapezoid in rink_map_and_glossary.mjs.
      //
      // UNLABELLED, and that is a legibility decision rather than an oversight.
      // A zone label is drawn at the polygon's VERTEX MEAN, which for this
      // polygon is (-79.2, 0) — 10.7 ft from the slot's mean at (-68.5, 0), on
      // the same horizontal line. Two words about 40 ft wide would print on top
      // of each other. The blue line is painted, so the region reads without a
      // label, and the caption names it. ⚠️ A consequence worth knowing: an
      // unlabelled zone is INVISIBLE to scripts/check_zones.py, which pairs a
      // polygon with the <text> that follows it.
      points: [
        { at: 'blue-line::far', dy: 42.5 },     // (-25, 42.5)
        ...boardArc(1, -1),                     // (-72, 42.5) round to (-100, 14.5)
        ...boardArc(-1, -1).reverse(),          // (-100, -14.5) round to (-72, -42.5)
        { at: 'blue-line::far', dy: -42.5 },    // (-25, -42.5)
      ],
      danger: true,
      fill: HIGH,
      stroke: 'none',
    },
    {
      // THE MIDDLE OF THE NEUTRAL ZONE. Ends on the two blue lines; sides on the
      // two faceoff-dot lines, which is the corpus's own band — `rush-gap-and-angle`,
      // `angling-your-route`, `nz-back-off-at-the-line` and
      // `show-one-shoulder-open-the-other` all draw "the middle" that way.
      //
      // Written off `neutral-dot`, which sits 5 ft OUTSIDE the blue line in the
      // neutral zone, so dx +/-5 lands exactly on the line at the dots' own y —
      // the same construction `nz-back-off-at-the-line` uses. That ties the x to
      // the blue line and the y to the dots, so neither can drift from rink.json.
      //
      // ⚠️ THE LABEL IS "the middle" ON PURPOSE, AND check_zones.py WILL REPORT IT.
      // Three other polygons already carry that label at three different depths,
      // and the tool's own docstring records the pair as legitimate because the
      // glossary defines the middle as a DIRECTION, not a bounded region. This is
      // a fourth instance of the same accepted divergence, not a new one: the
      // sides are the corpus's sides, and only the ENDS differ, because here the
      // band is drawn across the neutral zone and nothing gives the middle a
      // length. Naming it anything else would have been a private name for a
      // region the corpus already names.
      points: [
        { at: 'neutral-dot:right:far', dx: -5 },   // (-25, 22)
        { at: 'neutral-dot:right', dx: 5 },        // (25, 22)
        { at: 'neutral-dot:left', dx: 5 },         // (25, -22)
        { at: 'neutral-dot:left:far', dx: -5 },    // (-25, -22)
      ],
      label: 'the middle',
      // W558 (20 Nov 2026): centred on the band's mean the bold words sat on the centre red line,
      // the centre-ice dot (same colour as the text) and both arcs of the centre circle
      // (check_label_paint --severe). labelDy 16.5 lifts them into the band between the circle's top
      // (y 15) and the band's dashed edge (y 22), clear of the dot and the circle and the dots at
      // (+/-20, 22). The red line still runs through them: at ~27 ft the label is wider than either
      // half of the neutral zone, so no spot in the band avoids it.
      labelDy: 16.5,
      danger: true,
      fill: HIGH,
    },
    {
      // YOUR OWN SLOT, and this is the glossary's polygon mirrored to the far end
      // rather than one built here. `the-slot` in rink_map_and_glossary.mjs draws
      // it from the tops of the circles to the front edge of the crease, sides on
      // the circles' inner edges — 15 ft in from the dot line, i.e. y +/-7 — and
      // this document's own vocabulary section agrees: "the area in front of the
      // net between the faceoff circles". Mirroring flips the sign of every dx:
      // the near-end version reaches the crease front with dx -6 off the goal
      // line, so the far-end one reaches it with dx +6.
      //
      // Drawn AFTER the defensive zone, so the two fills composite. See the alpha
      // note above the constants.
      //
      // ⚠️ LABELLED "your slot" AND NOT "your own slot", AND THAT IS THE SAME
      // ARITHMETIC "their end" GOT AND THIS ONE DID NOT. The polygon is 29 ft long,
      // x -83 to -54, and its vertex mean is (-68.5, 0) — dead centre of it. A zone
      // label on the full sheet costs the renderer's own estimate of 3.05 ft per
      // character (`label.length * 3.2 * TXT * 0.56`, TXT 1.7), so thirteen
      // characters reserve 39.7 ft: the label ran 5 ft past the tops of the circles
      // at one end and, at the other, across the crease to within a foot of the goal
      // line, naming ice the polygon does not cover. Nine characters reserve 27.5 ft
      // and sit inside it. Measured off the delivered PNG the ink is narrower still —
      // "their end", nine characters, renders 22.5 ft wide against the 27.5 ft
      // reserved — so the estimate is the conservative one and the fit is real.
      // ⚠️ Nothing enforces this: the placer never sees a zone label's box, and no
      // checker compares a label's width to its polygon's.
      points: [
        { at: 'top-of-circle:right:far', dy: -15 },   // (-54, 7)
        { at: 'goal-line::far', dx: 6, dy: 7 },       // (-83, 7)
        { at: 'goal-line::far', dx: 6, dy: -7 },      // (-83, -7)
        { at: 'top-of-circle:left:far', dy: 15 },     // (-54, -7)
      ],
      label: 'your slot',
      danger: true,
      fill: CATASTROPHIC,
    },
    {
      // THEIR BLUE LINE. The table's row is "The offensive blue line", which is a
      // LINE, and a line cannot be shaded — so this is a band, it is drawn from
      // the line into their zone rather than straddling it, and the caption says
      // plainly that nothing gives it a depth. It stops on the far side of the
      // line rather than straddling for one reason worth stating: straddling
      // would overlap the neutral-zone band, and two graded fills composited on
      // top of each other would draw a fifth shade this document does not grade.
      //
      // Eight feet, and the boards are straight there — the corner arc does not
      // begin until |x| = 72 — so a plain rectangle to the dashers is correct
      // here in a way it is not at either end.
      points: [
        { at: 'blue-line', dy: 42.5 },              // (25, 42.5)
        { at: 'blue-line', dx: 8, dy: 42.5 },       // (33, 42.5)
        { at: 'blue-line', dx: 8, dy: -42.5 },      // (33, -42.5)
        { at: 'blue-line', dy: -42.5 },             // (25, -42.5)
      ],
      danger: true,
      fill: MODERATE,
    },
    {
      // THEIR END — the one region graded LOW, and the only one drawn in blue.
      //
      // `boards` is the datum "the boards level with the faceoff dot", x 69, so
      // the near edge is the dot line and it is named rather than measured. The
      // row it draws is "The offensive corners and below their goal line"; the
      // shading is a single quad because the corners and the ice behind the net
      // are one continuous region on this sheet and a U-shaped polygon would put
      // its own label in the hole. That means the shading also covers the ice in
      // front of their net, which the row does not name — disclosed in the
      // owner document's prose rather than silently included (see
      // risk_management.md, the paragraph after the diagram — routed there
      // from the caption on 17 September 2026, not in the caption itself
      // any more). The grading question answers the
      // same way there ("150-plus feet from your own net with all five teammates
      // between the puck and danger"), but the row is the row.
      //
      // Label "their end" rather than "their corners" for a reason that is pure
      // arithmetic: a zone label on the full sheet is 3.05 ft per character on the
      // renderer's own estimate, and "their corners" is thirteen of them.
      //
      // ⚠️ THE VERTEX MEAN MOVED WHEN `boardArc` WAS REFINED, and it is the vertex
      // mean rather than the area centroid that the renderer draws a label at. With
      // the old 4 ft step it was (84.11, 0); with the 1 ft step it is (85.43, 0),
      // because the two vertices at x 69 now carry less of the mean. The area
      // centroid is 83.0 either way. On the conservative 3.05 ft estimate nine
      // characters reach x 99.1, 0.9 ft inside the end boards; measured off the
      // delivered PNG the ink is 22.5 ft wide, reaching 96.7 and clearing them by
      // 3.3 ft. Both fit, and the estimate is the one to plan against.
      points: [
        'boards:right',                  // (69, 42.5)
        ...boardArc(1, 1),               // (72, 42.5) round to (100, 14.5)
        ...boardArc(-1, 1).reverse(),    // (100, -14.5) round to (72, -42.5)
        'boards:left',                   // (69, -42.5)
      ],
      label: 'their end',
      // W559 (20 Nov 2026): at the vertex mean the words sat over the far net and its crease.
      // labelDx -9 / labelDy 11 lifts them above the net, clear of the net, the crease and the goal
      // line; they cross only the upper faceoff circle's arc. The trade: the ~22.5 ft of ink cannot fit
      // between the zone's near edge (x 69) and the goal line (x 89), so "th" starts ~5 ft outside the
      // shading -- chosen over crossing the goal line.
      labelDx: -9,
      labelDy: 11,
    },
  ],

  // No players, no routes, no puck. This is a map, like `the-slot` and
  // `the-trapezoid`: a glyph on it would be a personnel claim about ice that is
  // being graded for everybody.
  players: [],
  routes: [],
};

/* ------------------------------------------------------------------ *
 * 2 and 3 - The pinch, judged by who is behind you
 *           (section "The second test: who is behind you?")
 * ------------------------------------------------------------------ */

// TWO PICTURES THAT DIFFER IN ONE GLYPH IN THE SPEC. The section's claim is that the SAME
// pinch is a good decision or a bad one depending on nothing the pinching player
// can see in front of him — so everything except the centre is identical between
// the two specs, and the constants below are shared for exactly that reason. If
// you change one of these, you change both pictures, which is the point.
//
// ⚠️ "NOTHING HE CAN SEE IN FRONT OF HIM" IS ABOUT THE READ AND NOT THE GEOMETRY,
// and the prose said it the geometric way until it was checked against the sheet.
// In the second picture the centre is drawn BELOW THEIR GOAL LINE, which is in
// front of the pinching defenceman in the plainest sense of the words. What is
// identical between the two is the puck, the carrier on the wall, and his own
// chance of getting there first. risk_management.md read "everything in front of
// the pinching defenceman is identical in both", which the picture contradicts;
// it now names what he can SEE of the puck and the man on the wall. Four things
// differ visibly between the pair, not one — the centre's position, his route, the
// partner's label, and where the placer puts "pinches" — and only the first is a
// decision this file makes.
//
// WHAT THE SECTION ACTUALLY SAYS, quoted so a reviewer does not have to go and
// find it: "A pinch with your centre high in the zone behind you is a good pinch
// even if you lose the puck, because the centre becomes the third defender and
// the worst case is a 2-on-2. The same pinch with your centre below the goal line
// is a bad pinch even if you win the puck, because you were one bad bounce from a
// 2-on-1 and you did not know it." And its definition, from the same section: a
// pinch is "stepping down from the offensive blue line to keep a puck in their
// zone."

// The pinching defenceman, at the strong-side point. `point:right` is the same
// anchor `forecheck-pinch` uses for the defenceman who pinches, deliberately: two
// documents drawing the same act from the same spot is what stops a reader
// learning two pinches.
const PINCH_D = 'point:right';                                  // (25, 20)

// Where the pinch finishes: on the wall, 8.14 ft short of the opposing carrier's
// anchor, which clears his 3.875 ft of ink by 4.3 ft.
//
// `pressure`, which ends in the key's two bars and NOT an arrowhead. A bar says
// arrive and contain; an arrowhead says keep going through. A pinch is a seal on
// the wall, this section teaches no contact at all, and a bar-ended route is the
// safe mark by construction — ARRIVAL's two forms are both scoped to arrow-ended
// kinds precisely because a pressure route aimed at its target fails form (a) by
// construction. `forecheck-pinch` uses an arrow instead and is right to: its
// caption teaches an arrival test ("if you can't arrive on contact, don't go")
// and carries the body-checking scope that goes with one. This pair teaches the
// count behind the puck, so it does not.
//
// ⚠️ 5.5 FT OFF THE BOARDS RATHER THAN 0.5, AND THAT WAS FOUND BY RENDERING.
// At (50, 38) with bow 3 the two terminal bars — 2 ft either side of the tip,
// across travel — were drawn into the top dasher, so the mark that carries the
// whole meaning of the route half disappeared into the wall. `forecheck-pinch`
// finishes its pinch 5 ft off the boards for its own reasons and arrives at the
// same place.
const PINCH_TO = { at: 'boards:right', dx: -19, dy: -5.5 };     // (50, 37)
// ⚠️ BOW CHANGED 2.5 -> -2 on BOTH pinch routes, 20 Nov 2026 (W547 diagram review, MAJOR), endpoint
// unchanged. Chord (25,20)->(50,37): d (25, 17), len 30.23, perpendicular (-0.562, 0.827).
//   bow 2.5: control (36.10, 30.57), tangent (13.90, 6.43) unit (0.908, 0.420); tip -> A1 (58, 38.5) is
//   (8, 1.5), 8.14 ft (< 9), tangent miss 2.00 ft -- UNDER the 2.9 ft rule, aimed at the carrier while
//   the caption says "contain on the wall, stick on the puck, not on a player".
//   bow -2: control (38.62, 26.85), tangent (11.38, 10.15) unit (0.746, 0.666), miss 4.21 ft; the ray
//   heads for the wall up-ice of A1 (it reaches y 42.5 at x ~ 56), which is what "contain on the wall"
//   says. The curve now bulges toward the middle, not the boards; it rises monotonically to the tip,
//   so the closest approach to the dasher (y 42.5) is the tip, 5.5 ft. OPP_CARRIER and PUCK unchanged
//   by that edit; PUCK was moved to A1's up-wall side in a later W547 edit -- see PUCK.

// The partner, holding the middle at the line. `point:left` with dy +12 is the
// anchor `forecheck-pinch` gives its weak-side defenceman, labelled there "the
// safety" — the same player doing the same job, so the same spot.
const PARTNER = { at: 'point:left', dy: 12 };                   // (25, -8)

// The centre, high in the zone behind the pinch. NOT `forecheck-pinch`'s F3_HIGH
// at (54, 0): that is the top of the circles, which is 4 ft DEEPER than this
// pinch finishes, and this section's words are "high in the zone BEHIND you". At
// (42, 10) he is 17 ft inside the blue line and 8 ft up-ice of the pinch's tip,
// so the picture says what the sentence says.
const CENTRE_HIGH = { at: 'centre-point', dx: 17, dy: 10 };     // (42, 10)

// His recovery, toward the point his defenceman has just left. It stops 9.22 ft
// short of that defenceman's glyph, which is still drawn on the spot he is in the
// act of leaving — the same endpoint, to the foot, that `forecheck-pinch` gives
// its F3 rotating back into the same vacated point, because it is the same job.
//
// ARRIVAL, measured against rink.json as on disk in this working tree: the route
// runs (42, 10) -> (31, 13), bow 0, so the terminal tangent is the chord,
// (-0.9648, 0.2631). Every opposition skater is BEHIND the tip — dots -19.34 for
// the carrier and -26.66 for the climber — so the route is out of scope in both
// forms, and its tip is 37.14 ft from the nearer of them. The opposing
// goaltender is 57.5 ft away and excluded by form (a) regardless.
const CENTRE_TO = { at: 'point:right', dx: 6, dy: -7 };         // (31, 13)

// The centre in the other picture: below their goal line, past the back of their
// net. 5 ft past the goal line and 8 ft off the middle, so he is clear of the goal
// frame and of the crease, and unmistakably below the line.
//
// ⚠️ THIS WAS `dx: -2` AND THE SOURCE COMMENT SAID FIVE FEET ANYWAY. `behind-net`
// is (94, 0) and the goal line is at x 89, so dx -2 put him 3 ft below the line,
// not 5 — and the renderer draws the goal frame as a rect 3.33 ft deep from the
// goal line, so 92 is level with the net rather than behind it. Both this comment
// and the `describe` said "five feet" and "behind the opposition net". The picture
// was worse than the arithmetic: a glyph is opaque out to 3.875 ft, so at x 92 his
// ink ran from 88.1 to 95.9 and the goal line cut straight through it — on the one
// picture of the pair whose ONLY difference from the other is whether this player
// is below that line. At the anchor itself his ink runs 90.1 to 97.9: entirely
// below the line, and still 2.1 ft off the end boards. The trapezoid's dashed
// side passes at y -12.36 there, clearing his ink by 0.49 ft.
const CENTRE_DEEP = { at: 'behind-net', dy: -8 };               // (94, -8)

// The opposition. Their carrier is on the wall trying to move the puck up it —
// which is the puck a pinch exists to kill.
const OPP_CARRIER = { at: 'half-wall:right', dx: -11 };         // (58, 38.5)

// ONE OF THEIR FORWARDS, already released above the puck and heading for the exit.
// Drawn because without an opponent going the other way, a picture of players
// standing still behind the puck shows nothing: the whole claim is what the count
// becomes when the pinch is beaten. `forecheck-pinch` draws its one climbing
// winger for the same reason and says so.
//
// ⚠️ THERE WERE TWO, AND THE SECOND MADE THE PICTURE CONTRADICT ITS OWN CAPTION.
// A third opposition forward, then called OPP_A, was drawn at (46, -4) with a
// `skate` route to (34, -2) and the label "already climbing". With him on the
// sheet, a reader who counts gets the carrier plus two climbers against the
// partner and the centre — a THREE-on-two — under a caption reading "the worst the
// failure can produce is two of their forwards against two of his teammates",
// beside prose and a `Risk:` fact that both say 2-on-2 and 2-on-1. This is the one
// pair in the document whose entire teaching IS a count, and the caption invites
// the reader to run it. `describe` had even recorded the discrepancy in words —
// "two more forwards on the lower, weak side" — and nobody read it against the
// caption.
//
// ⚠️ THE PICTURE CHANGED AND THE WORDS DID NOT, because the words are the owner.
// The count is the section's own claim and is repeated in its facts block, and the
// carrier cannot be excused from it to make three glyphs add up to two: a carrier
// who beats a pinch IS the rush. `forecheck-pinch` draws the same situation with
// one climbing forward.
//
// ⚠️ AND IT REMOVED THE FILE'S NARROWEST ARRIVAL MARGIN. OPP_A's tip sat 10.82 ft
// from the partner's anchor against ARRIVAL.noArrow of 9.0 — 1.82 ft of headroom,
// and the reason this file said an edit lengthening a route would fail the build.
// The narrowest margin is now 21.93 ft, below.
//
// DRAWN ON THE WEAK SIDE, WHICH IS WHERE A BREAKOUT RELEASES HIM AND ALSO THE ONLY
// PLACE HE FITS. `forecheck-pinch` puts its one climbing winger at
// `top-of-circle:left` dx -6, dy -4, and this is that anchor exactly. The stronger
// reason is a defect found by rendering: a climbing forward drawn on the PUCK
// side, in the upper half, sits within a few feet of the centre and their two
// arrowheads land on top of each other, which reads as one player with two routes.
// An early version had them 8.9 ft apart, and the picture was unreadable there.
//
// ARRIVAL, measured against rink.json as on disk in this working tree. A `skate`
// route owned by the OPPOSITION, so the players at risk are the reader's own — the
// pinching defenceman at (25, 20), the partner at (25, -8) and, in the first
// picture, the centre at (42, 10).
//   (48, -26) -> (34, -28), bow 0, terminal tangent (-0.9899, -0.1414).
//     partner:    21.93 ft from the tip, dot +6.08 so ahead, miss 21.07 ft.
//     pinching D: 48.83 ft, dot +2.12, miss 48.79 ft.
//     centre:     dot -13.29, i.e. BEHIND the tip and out of scope in both forms.
//   The tip is over ARRIVAL.noArrow by 12.93 ft and every miss over ARRIVAL.glyph
//   by at least 18 ft. The centre's own route is the other arrow in the first
//   picture and finishes 37.14 ft from the nearest opposition skater.
//
// ⚠️ THIS LINE WAS MOVED ONCE AND THE FIRST VERSION IS RECORDED RATHER THAN
// QUIETLY REPLACED. It first ran (50, -16) -> (36, -12), whose terminal tangent
// passes 0.82 ft from the partner's anchor — through his body, and the tightest
// tangent in the corpus if it had shipped. The distance test would not have caught
// it: the tip was 11.7 ft away, comfortably outside ARRIVAL.noArrow. Form (a) is
// the one that finds this shape, and it is the advisory one.
const OPP_CLIMBER = { at: 'top-of-circle:left', dx: -6, dy: -4 };     // (48, -26)
const OPP_CLIMBER_TO = { at: 'top-of-circle:left', dx: -20, dy: -6 }; // (34, -28)

// ⚠️ MOVED 20 Nov 2026 (W547 diagram review): it was (63, 35.5), on the carrier's NET side, which
// put it 138 deg round A1 from the pinch's two bars at (50, 37) — so the caption's "stick on the
// puck" meant reaching past (or through) the carrier. It now sits on his UP-WALL side, the way he
// is carrying it and the side the pinch arrives from, so "contain on the wall, stick on the puck,
// not on a player" is what the picture shows.
//   (52.5, 39.5): 5.59 ft off A1's anchor (58, 38.5), clearing his 3.875 ft of ink plus the 1.1 ft
//   puck disc by 0.61 ft; 3.0 ft off the dasher centreline (y 42.5), disc edge 1.9 ft clear.
//   Bearing from A1: bars (-8, -1.5), puck (-5.5, 1) -> 21 deg apart (was 138).
//   Pinch route (bow -2) terminal tangent unit (0.746, 0.666) from tip (50, 37):
//     puck: tip -> (2.5, 2.5), 3.54 ft, perpendicular miss 0.20 ft — aimed at the puck;
//     A1:   tip -> (8, 1.5), 8.14 ft, miss 4.21 ft — unchanged, not aimed at the player.
//   Nearest terminal bar end (51.33, 35.51) / (48.67, 38.49): 4.16 / 3.96 ft from the puck centre.
// Used ONLY by pinch-centre-high and pinch-centre-below-the-goal-line, so both move together.
const PUCK = { at: 'half-wall:right', dx: -16.5, dy: 1 };       // (52.5, 39.5)

// The three sentences both captions must carry, written once so the pair cannot
// drift apart. The corpus's characteristic caption defect is a qualification the
// prose keeps and the caption sheds; the characteristic PAIR defect is one half
// of a pair keeping it.
// ⚠️ THE GLYPH LIVES INSIDE THIS CONSTANT, NOT AT THE JOIN IN EACH CAPTION, AND THE
// ORDER OF THESE FOUR SENTENCES IS LOAD-BEARING. It used to sit at the front, so the
// amber run was all 954 characters of the block: two coaching choices, a scoreboard
// hedge and a note about which glyphs are drawn, with the ONE contact limb buried in
// the middle of them. `captionNodes()` runs the band to the end of the caption, so the
// only way to amber the safety limb alone is to put it LAST and open it with the glyph.
// Nothing was cut: the wingers/glyph-count sentence moved from last to first, where it
// picks up the count both captions have just made, and "And no contact is drawn" still
// follows the scoreboard sentence exactly as it did before, so its "And" still lands.
// "Three things this cannot promise" still fronts three: the coaching choice, the
// scoreboard, and the contact limb.
// ⚠️ SHORTENED 15 September 2026 to the owner's caption-length target. The order above is
// unchanged and so is every limb: the glyph-count sentence lost its closing "which leaves his
// partner and his centre", and the scoreboard sentence lost its worked example. The coaching
// choice, the scoreboard hedge and the ⚠️-led contact limb are intact and still in that order,
// and the glyph still opens the last sentence so the amber band covers the contact limb alone.
// ⚠️ SPLIT 23 October 2026 into named limbs, every sentence written once. That day
// pinch-centre-high carried four limbs and pinch-centre-below-the-goal-line dropped the
// wingers/count sentence and the "Three things" header. SUPERSEDED 24 October 2026 (below): both
// were cut, so both captions now carry the same three limbs — PINCH_COVER, PINCH_SCOREBOARD and
// the ⚠️-led PINCH_CONTACT, in that order — and the "four sentences" and "fronts three" notes
// above describe the older text. Since 27 October 2026 the second caption carries PINCH_CONTACT
// only — see the SG94 layer test below. ⚠️ STALE AGAIN since 12 November 2026 (W302): the first
// caption (pinch-centre-high) was cut to end on PINCH_CONTACT alone too, so NEITHER caption now
// carries PINCH_COVER or PINCH_SCOREBOARD, and PINCH_CAVEATS is spoken by no caption — see the ✂️
// note on pinchCentreHigh below. The SG94 "this caption keeps all three" line is superseded likewise.
const PINCH_COVER =
  'Who covers the point behind a pinch is a coaching choice — the centre, the highest forward, ' +
  'or the weak-side defenceman sliding across — so find out what your team plays. ';
const PINCH_SCOREBOARD = 'Whether to pinch at all moves with the scoreboard and the clock. ';
// ⚠️ W-amber/W479, 18 November 2026: GLYPH MOVED. It opened the constant, so the amber run
// (captionNodes: first ⚠ to the END of the caption) began on the picture-reading disclosure
// "No contact is drawn: ... two bars". It now opens a fresh sentence on "Arrive and contain",
// the instruction (W479: "meaning" cut so the grey sentence ends before the glyph rather than
// the amber starting mid-sentence on a lowercase word), so the disclosure stays muted caption prose and the amber covers the instruction
// and the league-checking condition only. Both captions end on this constant, so it still
// closes each one, and md_to_speech marks a caption "Important." on the glyph's presence, not
// its position, so the spoken escalation is unchanged.
// W541 level/aim-point follow-up (20 Nov 2026, diagram-reviewer census of pressure routes ending
// near a carrier on the boards): the drawn line passes ~2 ft from A1's centre, so
// "not on a player" alone left the aim point open; "stick on the puck" ADDED. SHARED by both pinch
// captions (pinch-centre-high via PINCH_CONTACT, pinch-centre-below-the-goal-line via
// PINCH_CAVEATS_AFTER_HIGH), so both change together and the check_caption_pairs pair is unaffected.
const PINCH_CONTACT =
  'No contact is drawn: the pinching defenceman’s route ends in two bars. ⚠️ Arrive and ' +
  'contain on the wall, stick on the puck, not on a player, and whether that arrival may end in a hit depends on ' +
  'whether your league allows body checking at all.';

// ⚠️ 24 October 2026: PINCH_COUNT (the wingers/count picture note) and the "Three things this
// cannot promise." header are CUT. Both were voiced only through pinch-centre-high; all four of
// its hosts were rendered (risk_management, defender, offensive_zone_play, game_management)
// before the cut.
// ⚠️ 27 October 2026 (SG94): wording tightened, every limb kept, and the two captions SPLIT.
// LAYER TEST, per host, of what the prose next to each marker already voices:
//   pinch-centre-high — defender.md (embedded alone, after defender-step-up) voices NONE of the
//     three limbs nearby: no who-covers choice, no scoreboard, and its contact prose is about a
//     STEP-UP finished as a hit, not a pinch. So this caption keeps all three.
//   pinch-centre-below-the-goal-line — embedded only in risk_management.md and
//     game_management.md, and in BOTH straight after pinch-centre-high (blank line only), so the
//     who-covers and scoreboard limbs are spoken one chunk earlier. game_management.md's
//     "Pinching defencemen" item voices all three just above the pair; risk_management.md voices
//     the scoreboard (third question) and the pinch-for-the-puck contact line just below it.
//   So this caption drops PINCH_COVER and PINCH_SCOREBOARD and KEEPS the ⚠️-led PINCH_CONTACT:
//   the safety limb does not depend on adjacency, and it also explains this picture's two bars.
//   ⚠️ IF EITHER HOST STOPS EMBEDDING pinch-centre-high STRAIGHT BEFORE THIS DIAGRAM, THE
//   WHO-COVERS LIMB MUST COME BACK — it is a coaching-choice disclosure the caption's own
//   "their partner is the only player" picture leans on.
const PINCH_CAVEATS = PINCH_COVER + PINCH_SCOREBOARD + PINCH_CONTACT;
const PINCH_CAVEATS_AFTER_HIGH = PINCH_CONTACT;

const PINCH_DESCRIBE_COMMON =
  'The attacking half of the rink, the opposition net at the right, the attack having been ' +
  'moving left to right. Three opposition players are drawn as solid glyphs: a forward on the ' +
  'upper half-wall, about eleven feet up-ice of the faceoff dot, with the puck at that forward’s stick; a ' +
  'second forward on the lower, weak side of the ice, just up-ice of the lower faceoff circle, ' +
  'with a plain arrowed route heading back out toward the blue ' +
  'line; and their goalie in the crease. Own players are open glyphs: a defenceman at the ' +
  'upper point whose route runs in a shallow arc toward the upper boards and ends in two short bars across the line, ' +
  'about eight feet short of the puck carrier, and a second defenceman at the blue line on the ' +
  'lower side, shaded into the middle of the ice. ';

const pinchCentreHigh = {
  id: 'pinch-centre-high',
  title: 'A pinch with the centre high',
  owner: OWNER,
  half: true,
  labelFloor: true,
  width: 900,

  // SHORTENED 24 October 2026 (1,401 chars). Cut the gloss on "pinch": every host defines it in
  // the chunk before (render 24 Oct: risk_management 036, defender 038, offensive_zone_play 061,
  // game_management 016). The rest is the same lesson in fewer words.
  // SG209, 8 November 2026: LEFT WHOLE (1,041). Layer test of all four hosts (renders of 8 Nov
  // 2026). defender.md:532 (chunk 040) and offensive_zone_play.md:949 (chunk 062) voice none of
  // this caption's limbs near the marker: no "what is behind it if it does not", no "am I right
  // / still miss it" question, no who-covers choice, no scoreboard, and defender.md's contact
  // prose is about a step-up. PINCH_CAVEATS is bound by the SG94 test above; the lead is the
  // lesson itself in those two hosts, not a restatement. Trim only after they voice it.
  // LEFT WHOLE (W291, 12 November 2026, 1,041 chars). Re-rendered defender.md: the caption is
  // chunk 034, and chunks 033-035 still voice none of its limbs (no "what is behind it if it does
  // not", no "am I right / still miss it", no who-covers choice, no scoreboard; the contact prose
  // there is about a step-up finished as a hit). The other three hosts were not re-read, because
  // one host lacking every limb already decides it.
  // ✂️ SHORTENED 12 November 2026 (W302), 1,041 -> 678 chars, after defender.md and
  // offensive_zone_play.md gained all three cut limbs and risk_management.md the who-covers one. Cut: the "am I right? / still miss it" question, PINCH_COVER (who covers the
  // point) and PINCH_SCOREBOARD. The caption now ends on PINCH_CONTACT, whose ⚠️ sentence is
  // unchanged; no constant was edited, so PINCH_CAVEATS, PINCH_COVER and PINCH_SCOREBOARD are now
  // spoken by no caption. Renders of 12 Nov 2026, caption chunk -> where each cut limb is voiced:
  //   defender.md: caption 032. New paragraph after the marker (033): the question, the who-covers
  //     choice and "let the scoreboard and the clock move how often you go" (defender.md:504, as
  //     re-read 12 November 2026 in W303; this note first quoted an older wording).
  //   offensive_zone_play.md: caption 064. The coaching-choice paragraph (064) now adds the
  //     who-covers choice, "how often you go moves with the scoreboard and the clock" and the
  //     question.
  //   risk_management.md: caption 038. The question is in the prose above the marker (038); the
  //     scoreboard is the third question (039); the who-covers choice was added to "Those two
  //     pictures ..." (039).
  //   game_management.md: caption 015. The "Pinching defencemen" item above the marker (015) has
  //     the who-covers choice and "Trailing, pinch on anything close; leading, only when you are
  //     certain"; the question is voiced by pinch-centre-below-the-goal-line's caption (016).
  // KEPT: the picture and its lesson ("what is behind it if it does not", the 2-on-2), which
  // defender.md's prose in chunks 032-033 does not voice, and the ⚠️-led PINCH_CONTACT.
  // ⚠️ This supersedes the SG94 note above that this caption carries the who-covers limb for
  // pinch-centre-below-the-goal-line: that limb is now voiced by host prose, at risk_management.md
  // chunk 039 (both captions are chunk 038 there) and game_management.md chunk 015 (the
  // pinch-centre-below-the-goal-line caption is chunk 016 there). If either
  // sentence goes, PINCH_COVER must come back into one of the two captions.
  // W485, 18 November 2026: "the arrangement" -> "an arrangement". The centre is one way to cover
  // the point, not the only one (high forward or a sliding partner also do it).
  caption:
    'A pinch at the offensive blue line with the centre high in the zone behind it, which is an ' +
    'arrangement that makes a pinch defensible. What makes a pinch good is not whether it works ' +
    'but what is behind it if it does not: here the pinching defenceman’s partner has held the ' +
    'middle at the line and the centre is high rather than deep, so the worst a miss can produce ' +
    'is two of their forwards against those two teammates — a rush a team can defend. ' +
    PINCH_CONTACT,

  describe:
    PINCH_DESCRIBE_COMMON +
    'A centre is drawn on the upper side of the middle of the ice, about seventeen feet inside ' +
    'the blue line and higher up the zone than the point where the pinching defenceman’s route ' +
    'ends, with a plain arrowed route running back toward the point the pinching defenceman has vacated and ' +
    'stopping about nine feet short of that defenceman’s glyph. So the pinching defenceman has ' +
    'committed themselves to the wall, and the two own players left to defend a rush the other way ' +
    'are the defenceman’s partner and the centre — against the carrier and the one forward climbing with the carrier.',

  players: [
    // ⚠️ LABELLED as the OPPOSITION net. This diagram is borrowed into defender.md two
    // lines below `defender-step-up`, a near-identical half sheet showing the reader's OWN
    // end. The goaltender glyph carries no team by design (rink.mjs:1812; the HEO sheet
    // prints a bare G), so without a label the two pictures are visually the same end
    // twice -- in a subsection whose whole point is which blue line each play happens at.
    { id: 'G',  team: 'opp', pos: 'G', at: { at: 'crease', dx: 1 }, label: 'their net' },        // (87, 0)
    // A forward: the player carrying a puck up his own wall out of his own end is
    // a skater the section does not name, and a wall carrier on a breakout is a
    // winger far more often than a defenceman. The caption does not teach off it.
    { id: 'A1', team: 'opp', pos: 'F', at: OPP_CARRIER, label: 'up the wall' },
    { id: 'A2', team: 'opp', pos: 'F', at: OPP_CLIMBER, label: 'already climbing' },
    // Triangles, because the section says defencemen: a pinch is a defenceman
    // stepping down from the blue line, and "the same pinch" is set against his
    // partner staying home.
    { id: 'D',  pos: 'D', at: PINCH_D, label: 'pinches' },
    { id: 'D',  pos: 'D', at: PARTNER, label: 'holds the middle' },
    // A circle, and labelled C, because the section names him: "your centre high
    // in the zone behind you".
    { id: 'C',  pos: 'F', at: CENTRE_HIGH, label: 'high in the zone' },
  ],

  // NOT `numbered`. Nothing here is a sequence: the picture is the instant the
  // decision is made, with their forwards already leaving. Numbering would say
  // the pinch happened before the release, which is the opposite of the read.
  routes: [
    { from: PINCH_D, to: PINCH_TO, kind: 'pressure', bow: -2 },  // was 2.5; see PINCH_TO
    { from: CENTRE_HIGH, to: CENTRE_TO, kind: 'skate' },
    { from: OPP_CLIMBER, to: OPP_CLIMBER_TO, kind: 'skate' },
  ],

  puck: PUCK,
};

const pinchCentreDeep = {
  id: 'pinch-centre-below-the-goal-line',
  title: 'A pinch with the centre below the goal line',
  owner: OWNER,
  half: true,
  labelFloor: true,
  width: 900,

  // SHORTENED 22 October 2026 (~1,752 chars). The caption's own text was narrative only and is
  // cut to the picture, the count and the question. Its caveats are PINCH_CAVEATS_AFTER_HIGH —
  // since 27 Oct 2026 the contact limb alone; see the layer test above PINCH_CAVEATS.
  // ✂️ W468, 18 November 2026: wording only, no limb cut. The "am I right? / still miss it"
  // question STAYS: risk_management.md voices it in bold just above the pair, but
  // game_management.md's "Pinching defencemen" item does not, and this caption is where that
  // host hears it (see the W302 note on pinchCentreHigh).
  caption:
    'A pinch at the offensive blue line with the centre below their goal line, which makes it ' +
    'a bad decision even when it works. In front of the pinching defenceman it looks like a ' +
    'good pinch; behind them, their partner is the only player between two of the opposition ' +
    'forwards and your own end. Beat the pinch and it is a two-on-one the other way, waiting ' +
    'to happen whether the pinch came off or not. So before you jump a lane, ' +
    'pinch or activate, ask not only "am I right?" but "what happens if I am right and I still ' +
    'miss it?" ' + PINCH_CAVEATS_AFTER_HIGH,

  describe:
    PINCH_DESCRIBE_COMMON +
    'A centre is drawn below their goal line and past the back of their net, five feet below ' +
    'the line and eight feet out to the weak side of it, with no route: the centre is at the far end of ' +
    'the picture from the play and from the centre’s own end. So the pinching defenceman has committed ' +
    'themselves to the wall and the defenceman’s partner is the only own player left to defend a rush the other ' +
    'way — one player against the carrier and the one forward climbing with the carrier.',

  players: [
    { id: 'G',  team: 'opp', pos: 'G', at: { at: 'crease', dx: 1 } },        // (87, 0)
    { id: 'A1', team: 'opp', pos: 'F', at: OPP_CARRIER, label: 'up the wall' },
    { id: 'A2', team: 'opp', pos: 'F', at: OPP_CLIMBER, label: 'already climbing' },
    { id: 'D',  pos: 'D', at: PINCH_D, label: 'pinches' },
    { id: 'D',  pos: 'D', at: PARTNER, label: 'the only one back' },
    // No route. He is not late to anything — he is in the wrong half of the
    // picture, and a route would suggest he can still be part of it.
    { id: 'C',  pos: 'F', at: CENTRE_DEEP, label: 'below the goal line' },
  ],

  routes: [
    { from: PINCH_D, to: PINCH_TO, kind: 'pressure', bow: -2 },  // was 2.5; see PINCH_TO
    { from: OPP_CLIMBER, to: OPP_CLIMBER_TO, kind: 'skate' },
  ],

  puck: PUCK,
};

/* ------------------------------------------------------------------ *
 * 4 - The cross-ice pass in your own end   (section "3. Never make a
 *     cross-ice pass in your own defensive zone")
 * ------------------------------------------------------------------ */

// WHY THIS ONE EXISTS WHEN THE CORPUS ALREADY DRAWS "NOT THROUGH THE SLOT" TWICE.
// `breakout-d-to-d` (referenced from this document at §1) and
// `defender-d-to-d-behind-the-net` both draw a DEFENCE-TO-DEFENCE pass and both make
// the same point about the ice in front of your own net. This is a different play,
// and the corpus says so itself: breakouts.md's "Over / cross-ice" section carries
// a naming warning because "over" means two plays with "completely different risk
// profiles" — Sense A, the pass across the width of the ice to the far winger, "a
// high-risk play"; Sense B, the D-to-D behind your own net, "one of the lowest-risk
// plays in hockey". Nothing in the corpus draws Sense A from the passing
// team's side. That the corpus needed a naming warning at all is the argument for a
// picture of the lane.
//
// ⚠️ IT MUST NOT CONTRADICT ITS OWNER, AND THE OWNER IS NOT THIS DOCUMENT. breakouts.md
// owns the cross-ice over and treats it as a legitimate option with a read attached:
// "Only when the forecheck has genuinely over-loaded one side and the middle is empty."
// risk_management.md's §3 is the improvised pass under pressure and flags itself as a
// convention ("some teams accept it above the tops of the circles, almost nobody below
// them"). So the middle of this picture is NOT empty — a forechecker stands beside the
// lane — and the caption says in terms that the designed play is a different case. Draw
// the empty middle and the two documents would be teaching opposite things.
//
// THE SHADED REGION IS THE SLOT, NOT THE HOUSE, and that is a deliberate departure from
// the two D-to-D diagrams above, which both shade the house. Three reasons: this
// document's own `the-risk-map` shades exactly this polygon and grades it Catastrophic,
// so the two pictures in one document agree; the section's own convention line is keyed
// to it — "above the tops of the circles, where an interception is not a slot chance";
// and the polygon is the glossary's, mirrored, so nothing is invented here. Points are
// the same four `the-risk-map` uses, with the dx signs flipped for the near end.
//
// ⚠️ UNLABELLED, AND FOR THE ARITHMETIC RATHER THAN BY OVERSIGHT. A zone label is drawn
// at the polygon's VERTEX MEAN with no collision avoidance — here (68.5, 0) — and on a
// half sheet the renderer's own estimate is 3.2 * 0.56 = 1.79 ft per character, so "your
// slot" reserves 16.1 ft, x 60.4 to 76.6, on the line y = 0. The pass crosses y = 0 at
// x = 77.0 and clips the box between x 76.5 and 77.5. Routes are drawn AFTER zones
// (rink.mjs appends zones, then routes, then players), so the dashes would print over
// the last letter of a label that exists to be read. ⚠️ The consequence, the same one
// `the-risk-map`'s own-zone polygon carries: an unlabelled zone is INVISIBLE to
// scripts/check_zones.py, which pairs a polygon with the <text> that follows it. The
// mitigation is that the four points are copied from one place and written out below.
//
// ASSUMES rink.json as on disk in this working tree: top-of-circle (54, +/-22),
// goal-line (89, 0), crease front 6 ft out at x 83, corner (82, +/-34), half-wall
// (69, +/-38.5), faceoff-dot (69, +/-22), high-slot (69, 0), crease (86, 0), 28 ft
// corner radius centred (72, 14.5) - and rink.mjs's glyph ink: forward circle 2.9 + 0.375
// halo = 3.275, defenceman triangle 3.6 + 0.4 = 4.0 (D1 is a two-character id, so since W646,
// 3 Dec 2026, his is 4.5 + 0.4 = 4.9), puck 1.1.

// The defenceman with the puck, sealed in the strong-side corner. A TRIANGLE because the
// section names the position itself in its own remedy — "go D-to-D behind the goal line
// and then north" — and because breakouts.md's setup for this exact play is "D1 has the
// puck, usually a little higher than the goal line". 6.78 ft off the board arc.
const XI_D1 = { at: 'corner:right', dx: 2, dy: -2 };            // (84, 32)

// The far-side outlet. A CIRCLE, because breakouts.md has this player as "the far-side
// winger or the weak-side defenceman" and the winger is the commoner of the two; nothing
// in the section turns on which, and the caption says so rather than leaving a glyph to
// make the claim silently. dy +1.5 on a ':left' anchor pushes INWARD, so his 3.275 ft of
// ink stops at 40.28 against an inner boards edge of 42.25 at x 69 (straight boards - the
// corner arc does not start until |x| > 72).
const XI_W2 = { at: 'half-wall:left', dy: 1.5 };                // (69, -37)

// Where the pass finishes: 6.02 ft short of the receiver's anchor, the separation the
// position modules use so a pass reads as arriving at a player rather than through him.
// Direction (84, 32) -> (69, -37) is (-0.2131, -0.9770); 6 ft back along it from the
// anchor is (70.28, -31.14), which off `half-wall:left` is dx 1.2, dy 7.4.
const XI_TO = { at: 'half-wall:left', dx: 1.2, dy: 7.4 };       // (70.2, -31.1)

// Their forechecker on the strong side, inside the carrier and below him - the seal that
// is the reason a cross-ice pass gets considered at all. 11.70 ft off D1, against 4.9 of
// triangle ink (4.0 before W646) plus 3.275 of circle, and 10.73 ft off the board arc. `seals the wall` is
// breakouts.mjs's label for the same job; this diagram shortened it to `seals D1` because
// the full wording did not fit beside him, and since W642 (labelFloor) draws him unlabelled
// because even that does not fit (see the players list).
//
// ⚠️ (87, 22) FIRST, AND THE PASS LEFT THROUGH HIM. The pass line passed 5.07 ft from
// that anchor only 9 ft along its own run - 1.80 ft past his glyph ink - so the dashes
// grazed the forechecker the picture says the pass gets AROUND. Nothing would have
// reported it: check-arrivals scopes itself to routes that draw a player moving, so a
// `pass` is never measured against a glyph at all. A foot deeper and a foot wider puts
// the line 6.26 ft off him, 2.98 ft clear.
const XI_F1 = { at: 'corner:right', dx: 6, dy: -13 };           // (88, 21)

// Their second forward, in the middle of the zone. THE WHOLE POINT OF HIM IS THE STICK
// THIS NOTATION CANNOT DRAW. He is 7.24 ft off the pass line - 3.96 ft of clearance past
// his glyph ink - so the picture shows a body beside the lane and the caption says the
// reach into it is not drawn, which is the treatment `unmarked-but-unavailable` and
// `stick-in-lane-body-net-side` both use for the same limitation.
//
// ⚠️ THIS WAS (72, 11) FROM (73, 10) AFTER MEASURING RATHER THAN EYEBALLING. At (73, 10)
// the perpendicular distance to the pass line is 5.30 ft, leaving 2.03 ft past the glyph;
// a foot further out it is 7.24 and 3.96. Neither would have failed anything - no checker
// measures a `pass` route against a glyph, because check-arrivals scopes itself to routes
// that draw a PLAYER moving - so this is a drawing decision nothing would have caught.
const XI_F2 = { at: 'high-slot', dx: 3, dy: 11 };               // (72, 11)

// Their third forward, already sliding across with the puck's likely destination. He is
// the section's "one more cost people miss": the pass can be completed and still hand the
// receiver a worse situation than the one it left.
//
// ⚠️ A `pressure` ROUTE, NOT A `skate`, AND THE REASON IS THE ARRIVAL INVARIANT. Every
// arrow-ended route aimed at a man on the wall fails one of its two forms by
// construction: a tip 12 ft short of the receiver still has a terminal tangent passing
// 0.26 ft from his anchor, because "heading for the man on the boards" IS a line pointing
// at him. Three endpoints were measured and all three came back inside ARRIVAL.glyph.
// `pressure` ends in two bars - "the route ends here", the legend's own wording for the
// same mark - which is the safe form by construction and, more to the point, the honest
// one: this section teaches no contact at all. Same reasoning as the pinch pair above.
//
// ⚠️ (56, -16) FIRST, AND IT PUT HIM INSIDE THE PAINT. That anchor is 14.3 ft from the
// lower faceoff circle's centre against a 15 ft radius, so the painted circle ran through
// his glyph and the `describe` calling him "just up-ice of the lower faceoff circle" was
// describing ice he was standing in. (54, -14) is 17.0 ft out, clear of the line.
const XI_F3 = { at: 'top-of-circle:left', dy: 8 };              // (54, -14)
const XI_F3_TO = { at: 'faceoff-dot:left', dx: -3, dy: -5 };    // (66, -27)
// ⚠️ THE TIP MOVED, 22 December 2026 (W623, owner's option (b)): (63, -29) bow -5 became
// (66, -27) bow -3. At bow -5 the route HUGGED THE LOWER CIRCLE'S PAINT: F3 stands 2 ft
// outside the circle on its up-ice edge, and with the old tip the curve LEFT HIM TANGENT TO
// THE CIRCLE (initial heading 62 deg off the line to the centre, and 17 ft x sin 62 = 15.0 ft,
// the radius) and then ran inside it for ~4 ft within 1.5 ft of the line, so arrow and paint
// read as one stroke. Bow alone could not fix it (the 21 Dec measurement, reproduced): any
// outward bow on that chord runs along the line, and straightening it re-aims the tangent at
// W2 (bow 0: miss 1.03 ft). Moving the tip 3 ft toward the net and 2 ft off the boards turns
// the chord INTO the circle: the drawn curve now crosses the paint at ~51 deg, 2.5 ft out from F3's
// anchor, i.e. under his own 3.275 ft of glyph ink, and the whole visible route sits inside
// the circle (0.6 ft of it within 1 ft of the line, at F3's glyph edge, against 3.1 ft
// before), 5.8 ft clear of the dot at its nearest (the tip).
// WHY A STRAIGHTENED OLD ROUTE WAS NOT ENOUGH. Until 22 November 2026 it was straight, and its
// terminal tangent passed 1.03 ft from the far outlet's anchor — inside a forward glyph's
// 2.9 ft radius. The owner's 22 November policy (diagram-reviewer.md, arrival test rule 4)
// holds an opposition route to the same drawing standard as ours, and W2's FACING IS FIXED
// here — a pass is arriving at him — so the drawing is fixed first.
// NOW: control point (57.80, -22.53), terminal tangent (0.878, -0.478): d 10.44 ft to W2
// (outside ARRIVAL.noArrow 9, so form (p) does not apply; form (f) does, to 15 ft) and the ray
// misses him by 7.35 ft (> ARRIVAL.glyph 2.9).
// THE HOCKEY, and it is the section's own: "the forecheck slid across with the puck" and the
// completed pass "puts your teammate under immediate pressure facing the boards". He goes to
// where the puck is arriving, not at the man, and he gets there INSIDE him — between the
// receiver and the middle of the ice — which is the side a forechecker closes from to pin a
// man to the wall. The tangent aims 1.59 ft off the pass's own end point (70.28, -31.14); its
// nearest point to W2, (72.51, -30.54), lies 16 deg off the way he faces to take the pass, and
// the approach comes from 74 deg off his facing, i.e. in front of his shoulder line (the old
// tip: 1.69 ft, 17 deg, 73 deg — the same reading). The tip is 10.44 ft short of him, which
// keeps the `describe`'s "about ten feet short of that forward", and the curve departs 1.5 ft
// from its chord, down toward the boards and then across, as the `describe` says. The route's
// nearest approach to the pass line is 5.06 ft, at its tip (7.57 before), and the tip is
// 5.95 ft short of the pass's end point; its lowest point is y -27.0, 15 ft off the boards.
// ASSUMES rink.json as on disk 22 November 2026: top-of-circle (54, +/-22), faceoff-dot
// (69, +/-22), half-wall (69, +/-38.5).

// 6.40 ft off the carrier's anchor and on the middle side of him, which is the side the pass
// leaves on. W646 (3 Dec 2026): was dx -2.5, dy -5 (79.5, 29), 5.41 ft off, which cleared a 3.6
// triangle's ink by 0.33 ft; D1 now draws in the 4.5 ft two-character triangle and the puck sat
// on its lower-left corner (-0.47), reading as part of the glyph. One foot further down and half
// a foot toward the middle gives it ~0.6 ft of ice off that corner again, still at his stick.
const XI_PUCK = { at: 'corner:right', dx: -3, dy: -6 };         // (79, 28)

const crossIceOwnEnd = {
  id: 'cross-ice-in-your-own-end',
  title: 'Cross-ice in your own end',
  owner: OWNER,
  half: true,
  labelFloor: true,
  width: 900,

  // SHORTENED 22 October 2026 (~1,876 chars; owner: shorter is better). Kept: the picture, the
  // designed-breakout distinction, the outlet and
  // undrawn-defencemen notes, the ⚠️ contact limb and the wall posture. The posture is the short
  // form (coordinator call, 22 October 2026, under the owner's 23 September document-relative
  // ruling): this section is about passing, so the full mechanics are inherited detail; the
  // host carries them at its own wall-contact passages. Cut otherwise: restatement only.
  // 23 October 2026: the instruction (north or behind the net) and the convention disclosure
  // with its above/below-the-circles line were cut too. The host voices both in the paragraphs
  // directly either side of the marker ("What to do instead" above, "*Coaching convention.*"
  // below) and in the section's facts block, so the caption was a word-for-word echo.
  // 24 October 2026 (1,160 -> shorter): cut "the cross-ice pass this section tells you not to
  // make" and "so even a completed pass usually arrives with the forecheck" -- risk_management.md
  // is the only host and its "There is one more cost" paragraph, two above the marker, says the
  // forecheck slid across with the puck. The ⚠️ contact limb, the posture and every picture
  // disclosure are kept; only their wording is tightened.
  // ✂️ W291, 12 November 2026 (1,024 -> 996 chars). One host, risk_management.md, rendered
  // (caption chunk 012). It voices none of the caption's picture disclosures, the ⚠️ contact limb
  // or the posture, so NO LIMB WAS CUT. Wording only: "your own net" -> "your net", "in front of
  // your own goalie" -> "in front of your goalie", "the reach of their stick" -> "their stick's
  // reach", "If you are the one collecting" -> "If you collect". The ⚠️ sentence and
  // WALL_POSTURE_SHORT are untouched.
  // ✂️ W468, 18 November 2026. One host, risk_management.md §3. ADDED the instruction as the
  // lead ("Never pass across the front of your own net."), the owner's own worked example, so a
  // viewer meets it before the picture. CUT: "Your own zone, your net at the right" (the
  // describe and the picture carry the orientation), "structured", "in front of your goalie"
  // (the shaded slot is in front of the net), "; here it is not" (the sentence before it and
  // the picture show the middle forward in the lane), "already", "equally"; the negation
  // "stick reach not drawn" now closes on a full stop. The contact limb is reworded, not cut:
  // the route still "ends in two bars short of a player" and a hit still turns on whether the
  // league allows body checking. MOVED the ⚠️ from the contact limb to
  // the posture instruction, so the amber band covers the instruction only (W464 lesson);
  // breakouts.mjs's breakout captions use the same "⚠️ If you ... never turn your back" form.
  // Every picture disclosure, the designed-breakout distinction and the posture are kept.
  // W468 follow-up (diagram and safety review): "made only into an empty middle" turned the
  // condition into a pass target, so it is back to "made only when the middle is empty".
  // "east–west" is cut ("across" carries it). The posture gains "Skates parallel to the wall",
  // inline. To stay within 150 words, three descriptive words went: "pass" after "breakout",
  // "strong-side" before "corner", and "shaded" before "slot"; and "not drawn, so do not count
  // bodies" closes on a full stop instead ("not drawn. Do not count bodies.").
  caption:
    'Never pass across the front of your own net. A defenceman sealed in the corner passes ' +
    // ✂️ Caption wave, 20 Nov 2026 (834 -> 773 chars). CUT "the sliding forward’s route ends in
    // two bars short of a player": notation narration; "No contact is drawn" already says it, and
    // the hit-depends-on-your-league limb stays. Wording: short sentences joined. Every picture
    // disclosure, the designed-breakout distinction and the ⚠️ posture are unchanged.
    'below the tops of the circles, across the slot. Their middle forward stands beside the ' +
    'lane, stick reach not drawn. Their third forward slides across. A designed cross-ice ' +
    'breakout is a different play, made only when the middle is empty. The far outlet could ' +
    'be your weak-side defenceman; their defencemen are not drawn, so do not count bodies. No ' +
    'contact is drawn, and ' +
    'whether a hit may follow depends on whether your league allows body checking. ' +
    // The posture is WALL_POSTURE_SHORT's wording and order with "Skates parallel to the wall"
    // added in front (W468 safety review), written INLINE because WALL_POSTURE_SHORT is shared
    // by other captions -- see wall_contact_clauses.mjs. Head up first, shoulder negation LAST.
    '⚠️ If you collect a puck on that wall, never turn your back to anyone coming ' +
    'at you, and never duck. Skates parallel to the wall, head up, chin off your chest, and ' +
    'take any contact on your forearm and hip, never the point of your shoulder.',

  describe:
    'The defending half of the rink, your own net at the right. Three own players are drawn as ' +
    'open glyphs: a defenceman in the upper corner about five feet up-ice of the goal line with ' +
    'the puck at the defenceman’s stick; a forward low on the opposite boards, level with the far faceoff ' +
    'dot; and the goalie in the crease. Three opposition players are solid glyphs: a forward ' +
    'inside and below the puck carrier, sealing them toward the corner; a second forward in the ' +
    'middle of the zone, a few feet above the passing lane and about seven feet off it; and a ' +
    'third forward on the lower, weak side, level with the tops of the faceoff circles and just ' +
    'clear of the lower one, with a route curving down toward the lower boards and then across ' +
    'toward the spot where the pass arrives, in front of the forward waiting there; it ends in ' +
    'two short bars across the line, about ten feet short of that forward. A shaded ' +
    'band runs down the middle of the zone ' +
    'from the tops of the two faceoff circles to the front edge of the goal crease, its sides on ' +
    'the inner edges of the two circles. One dashed pass leaves the defenceman in the corner, ' +
    'runs straight across the width of the ice through that shaded band in front of the net — it is the play this section tells you not to make, and ' +
    'finishes about six feet short of the forward on the far boards.',

  zones: [
    {
      // YOUR OWN SLOT. The glossary's polygon, and character-for-character the same four
      // points `the-risk-map` uses above with the dx signs flipped for the near end:
      // tops of the circles to the front edge of the crease, sides on the circles' inner
      // edges 15 ft in from the dot lines, i.e. y +/-7. `the-slot` in
      // rink_map_and_glossary.mjs is the original and this document's own vocabulary
      // section agrees — "the area in front of the net between the faceoff circles".
      //
      // Dashed stroke KEPT, unlike the defensive-zone polygon in `the-risk-map`, which
      // carries stroke: 'none' because its boundary is painted. This one's boundary is
      // not on the ice at all, so an edge is the only thing that gives it a shape.
      points: [
        { at: 'top-of-circle:right', dy: -15 },   // (54, 7)
        { at: 'goal-line', dx: -6, dy: 7 },       // (83, 7)
        { at: 'goal-line', dx: -6, dy: -7 },      // (83, -7)
        { at: 'top-of-circle:left', dy: 15 },     // (54, -7)
      ],
      danger: true,
    },
  ],

  players: [
    { id: 'G',  pos: 'G', at: { at: 'crease', dx: 1 } },                    // (87, 0)
    // NO LABEL ON D1, for `breakout-d-to-d`'s reason: the corner already holds the
    // forechecker, the puck disc and the route's own reserved space, and the puck disc
    // at his stick is the notation for having it.
    { id: 'D1', pos: 'D', at: XI_D1 },
    // labelHint: a slot whose leader neither runs along a painted line or circle nor passes near a dot or the puck (crossing a line is allowed); without it the leader-hazard rule was relaxed for this label (build warning, 27 Oct 2026).
    // W642 (1 Dec 2026), labelFloor: two lines, "the far / outlet", level with him and to the left.
    // The one-line [-15, -1.5] slot collides with his own glyph at the floor size.
    { id: 'W2', pos: 'F', at: XI_W2, label: 'the far outlet', labelHint: [-17.26, 0.94], labelWrap: true },
    // NO LABEL (W642, 1 Dec 2026, labelFloor). "seals D1" sat directly under F1, between the pass
    // and the boards. At the floor size it is 17.7 ft wide and that gap is about 16, and it cannot
    // wrap; every other slot (a full grid of hints) put it beside D1, 2.4 ft from his glyph against
    // 10.5 from F1's, so it read as D1's own label. The caption's "A defenceman sealed in the corner"
    // and the describe's "a forward inside and below the puck carrier, sealing them toward the
    // corner" carry it. (History: "seals the wall" was too wide before; "the seal" was rejected as
    // the glossary's goalie word; breakouts.mjs keeps "seals the wall".)
    { id: 'F1', team: 'opp', pos: 'F', at: XI_F1 },
    { id: 'F2', team: 'opp', pos: 'F', at: XI_F2, label: 'in the middle' },
    // labelHint: level with F3, out to the left, with no leader. Placed by the table the label
    // went up into the shaded zone and sat on its dashed left edge, where it read as the
    // zone's own label (diagram review, 27 Oct 2026). Same shape as "the far outlet" below it.
    // W642 (1 Dec 2026), labelFloor: [-14, -1] was refused at the floor size and the label went
    // back into the shaded zone. Two lines, "slides / across", at [-12, 0] keep the old shape.
    { id: 'F3', team: 'opp', pos: 'F', at: XI_F3, label: 'slides across', labelHint: [-12, 0], labelWrap: true },
  ],

  // NOT `numbered`. The pass and the slide are one instant, not two steps: the whole
  // claim is that the man who beats you to the receiver left before the pass did.
  routes: [
    { from: XI_D1, to: XI_TO, kind: 'pass' },
    { from: XI_F3, to: XI_F3_TO, kind: 'pressure', bow: -3 },  // see XI_F3_TO
  ],

  puck: XI_PUCK,
};

/* ------------------------------------------------------------------ *
 * 5 - Both defencemen to the puck          (section "4. Never both
 *     defencemen to the puck")
 * ------------------------------------------------------------------ */

// WHY THIS ONE AND NOT A REFERENCE. See the file header: neither
// `defensive-zone-support` nor `loose-puck-who-goes` was ever wired into this
// document, and on inspection neither draws the thing this section teaches.
// `loose-puck-who-goes` draws the FIX (one goes, one supports, a third holds the
// net front) — its net front carries a defenceman. This section's whole point is
// the opposite state: a net front with NOBODY in it. A picture of the fix is not
// a picture of the failure, so this is drawn fresh, and it draws the failure.
//
// THE SCENE: both of the reader's defencemen have gone to one puck battle in the
// strong-side corner, against one opposition forward, and the ice in front of
// the net — the slot — is shaded and left with no glyph in it at all. No route
// is drawn: this is a frozen shape, the instant after the mistake is made,
// exactly as `breakout-five-roles` (breakouts.mjs) and `defensive-zone-support`
// itself are frozen shapes with no routes.
//
// GEOMETRY, all offsets from `corner:right` (82, 34). Own net at the right,
// matching `cross-ice-in-your-own-end` above in this same file.
const BOTH_D_OPP = { at: 'corner:right', dx: 2, dy: -2 };        // (84, 32)
const BOTH_D1 = { at: 'corner:right', dx: -4, dy: -12 };         // (78, 22)
const BOTH_D2 = { at: 'corner:right', dx: -6, dy: 2 };           // (76, 36)
const BOTH_D_PUCK = { at: 'corner:right', dx: -3, dy: -4 };      // (79, 30)

// CLEARANCES, against this file's own header figures: forward circle ink 3.275 ft,
// defenceman triangle ink 4.0 ft.
//   BOTH_D1 (78,22) to BOTH_D2 (76,36): dx 2, dy 14, dist 14.14 ft — clears the
//     8.0 ft triangle-triangle floor by 6.14.
//   BOTH_D1 (78,22) to BOTH_D_OPP (84,32): dx 6, dy 10, dist 11.66 ft — clears the
//     7.275 ft triangle-circle floor by 4.39.
//   BOTH_D2 (76,36) to BOTH_D_OPP (84,32): dx 8, dy 4, dist 8.94 ft — clears the
//     7.275 ft floor by 1.67.
//   BOARDS: at BOTH_D2's x = 76, the corner arc (centre (72, 14.5), R 28) puts the
//     wall at y = 14.5 + sqrt(784 - 16) = 42.21; BOTH_D2 sits at y = 36, 6.21 ft
//     off it, clear of the 4.0 ft triangle ink. BOTH_D_OPP at (84, 32) is the same
//     spot `cross-ice-in-your-own-end`'s XI_D1 already uses, verified there at
//     6.78 ft off the arc. BOTH_D1 at (78, 22) is 9.6 ft from the arc's centre,
//     nowhere near the wall.
//   No route is drawn, so none of the arrival invariant's clearances apply — this
//   is glyph-to-glyph spacing for legibility only, not a checked quantity.
const bothDToThePuck = {
  id: 'never-both-defencemen-to-the-puck',
  title: 'Both defencemen and one puck',
  owner: OWNER,
  half: true,
  labelFloor: true,
  width: 900,

  caption:
    'Never both defencemen to the same puck — the formation itself, not what happens after. Your own ' +
    'defensive zone, own net at the right. Both have gone to a puck battle in the corner, and the ' +
    'ice in front of your own net, shaded here, is left completely empty. A coaching convention, not a ' +
    'law — and it has a real exception: under a defensive strong-side overload some coaches send both ' +
    'defencemen low and give the slot to a forward instead, so somebody is still home. Find out what ' +
    'your team plays. No contact and no route are drawn: this is a shape, not a play.',

  describe:
    'Your own defensive zone, the net at the right. An opposition forward, a solid circle, is ' +
    'deep in the strong-side corner with a loose puck near them. Two open triangles — both ' +
    'defencemen — are with that forward in the same corner: one about level with the faceoff-dot line and ' +
    'a stride up-ice of it, closer to the middle of the ice; the other higher, on the boards ' +
    'below the hash marks. All three are converged on one puck, drawn between them rather than ' +
    'at any one stick. A shaded rectangle, labelled "your slot", runs down the middle of the zone ' +
    'from the tops of the two faceoff circles to the front edge of the crease, and it is ' +
    'completely empty — no player stands in it. The goalie is alone in the crease. No routes ' +
    'are drawn: this is a frozen shape, not a play in progress.',

  // YOUR OWN SLOT, copied vertex for vertex from `cross-ice-in-your-own-end`'s zone
  // above, which is itself the glossary's polygon: tops of the circles to the
  // front of the crease, sides on the circles' inner edges (y +/-7). LABELLED here
  // — unlike that diagram, this one has no route running near y = 0, so nothing
  // crosses the label. "your slot" is 9 characters; at 1.79 ft/character on a
  // half sheet that reserves 16.1 ft, centred at the polygon's own vertex mean
  // (68.5, 0) and so spanning x 60.4 to 76.6 — inside the polygon's own 54-to-83
  // run with room either side.
  zones: [
    {
      points: [
        { at: 'top-of-circle:right', dy: -15 },   // (54, 7)
        { at: 'goal-line', dx: -6, dy: 7 },       // (83, 7)
        { at: 'goal-line', dx: -6, dy: -7 },      // (83, -7)
        { at: 'top-of-circle:left', dy: 15 },     // (54, -7)
      ],
      label: 'your slot',
      danger: true,
    },
  ],

  players: [
    { id: 'G',  pos: 'G', at: { at: 'crease', dx: 1 } },                              // (87, 0)
    // NO LABEL ON A1 (W642, 1 Dec 2026, labelFloor). "battles for it" never had a slot of its own:
    // the placer relaxed it into the sweep at HEAD, where it sat under the upper D and read as that
    // D's second line (box-to-glyph 2.3 ft from the D against 4.4 from A1). At the floor size it was
    // 0.8 against 3.8, and no hint in a full grid was honoured. The caption's "Both have gone to a
    // puck battle in the corner" and the describe's "An opposition forward ... deep in the
    // strong-side corner with a loose puck near them" carry it.
    { id: 'A1', team: 'opp', pos: 'F', at: BOTH_D_OPP },
    { id: 'D',  pos: 'D', at: BOTH_D1, label: 'goes to the puck' },
    // W642 labelHint: left of him, a little lower, with no leader. The placer's slot laid the
    // words along the top of the circle (check_label_paint --severe "runs along").
    { id: 'D',  pos: 'D', at: BOTH_D2, label: 'goes too', labelHint: [-14, -1.5] },
  ],

  // No routes at all, for the same reason `breakout-five-roles` and
  // `defensive-zone-support` have none: this is the shape at one instant, not a
  // play unfolding. A route here would have to show one or both defencemen
  // ARRIVING at the puck, which is the moment already past in the picture this
  // section needs — the picture is what the ice looks like once they are both
  // already there.
  routes: [],

  puck: BOTH_D_PUCK,
};

export default [theRiskMap, pinchCentreHigh, pinchCentreDeep, crossIceOwnEnd, bothDToThePuck];
