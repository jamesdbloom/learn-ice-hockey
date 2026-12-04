/**
 * Diagrams for content/hockey-iq/puck_support_and_spacing.md.
 *
 * The section is the source of truth. Every player and every route below is one
 * its prose describes; where the prose hedges, the caption hedges.
 *
 * ONE STANDING HAZARD IN THIS PARTICULAR SECTION. Its opening claim is that
 * "your correct position is not a place on the ice. It is a distance and an angle
 * from two moving things — the puck, and your teammates." A diagram is the most
 * absolute-looking thing on a page and draws exactly one instance of that
 * relationship, so a reader can come away with the coordinates instead of the
 * principle — which is the opposite of what the section teaches. Every caption
 * here therefore says, in its own words, that what is drawn is one instance of a
 * relationship that travels with the puck.
 */

// A caption clause that appears in more than one diagram is imported, never
// retyped. The shoulder clause below was missing from this caption entirely; the
// census that found it, and why it is owed wherever the posture is prescribed, are
// in wall_contact_clauses.mjs.
import { SHOULDER_TAIL } from './wall_contact_clauses.mjs';

// ---------------------------------------------------------------------------
// 1 and 2 — the contrast. "Why a triangle and not a line" is a comparison, and a
// single picture cannot make a comparison. The same four players stand in the
// same place in both diagrams except for the one player the prose moves:
// "Now pull one of those three off the line, into the middle."
//
// THE THREE TEAMMATES ARE COLLINEAR BY CONSTRUCTION, and they have to be: this
// diagram exists to draw the WRONG shape, and if the three are not actually in a
// line there is nothing for the next diagram to be a contrast with. `onLine(n)`
// steps n × 15 ft along a single bearing from the carrier, so the premise cannot
// decay the way three hand-typed coordinate pairs did. They were (83,34),
// (68,38.5) and (53,37.5) — 15.66 and 15.03 ft apart, but bent: the middle man sat
// 2.73 ft off the line through the other two, and the defender who is supposed to
// be standing IN that line sat 2.63 ft to the boards side of it. Nothing in the
// source said so, because the comment here still described the coordinates the
// three had had before rink.json's half-wall moved. The caption said "a straight
// line" and the picture showed a shallow zigzag.
//
// 8 DEGREES OFF THE BOARDS, AND IT IS NOT A FREE CHOICE. The deepest man is in the
// corner, where the dasher curves away on the 28 ft arc about (72, 14.5), so his
// glyph has to sit about 5.6 ft off it; the highest is up the straight wall, where
// an own-team circle's ink (2.9 radius plus half of the 0.75 stroke) reaches the
// boards at y 39.2. Three points 15 ft apart spanning those two cannot run
// parallel to the wall — at 8 degrees the top man is at y 38.18 with 1.05 ft of
// ice left, and any flatter draws the deep man's circle through the corner boards.
// Resolved: (83, 34), (68.15, 36.09), (53.29, 38.18), cross product 0.02.
// ASSUMES rink.json half-wall.y = 38.5 and the boards at y ±42.5.
// ---------------------------------------------------------------------------

const STEP = 15;                                   // ft between adjacent players
const TILT = 8 * Math.PI / 180;                    // the line's bearing off the boards
const onLine = (n) => ({
  at: 'corner:right',
  dx: +(1 - n * STEP * Math.cos(TILT)).toFixed(2),
  dy: +(n * STEP * Math.sin(TILT)).toFixed(2),
});

const CARRIER = onLine(0);                                  // (83, 34) deep on the wall
const WALL_MID = onLine(1);                                 // (68.15, 36.09) the near option
const WALL_HIGH = onLine(2);                                // (53.29, 38.18) furthest up the wall
// The defender stands *in* the line, at its midpoint between the carrier and the
// near receiver — 7.50 ft from one and 7.49 from the other. He has to be between
// the carrier and the near option to be between the carrier and both — that is the
// whole geometry of the section's "One defender standing in that line is between
// the carrier and *both* receivers." Kept at 7.5 ft rather than the 5 ft a stick
// actually reaches because two glyphs 5 ft apart overlap at every width this
// renders at. He was at (75.5, 39), which was neither on the line nor 7.5 ft from
// the carrier — 9.01 ft from him, and 2.63 ft off the lane he is the whole point of.
const DEFENDER = onLine(0.5);                               // (75.57, 35.04)

const supportInALine = {
  id: 'support-in-a-line',
  title: 'Three teammates in a line',
  owner: 'content/hockey-iq/puck_support_and_spacing.md',
  half: true,
  // W642 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,

  // ⚠️ "The next diagram pulls one of the three off the line" IS GONE. The pair is
  // adjacent in this diagram's only host (:82 and :84), so the pointer resolved — but
  // it is a pointer at a neighbour, which is what the style guide's deixis rule
  // forbids, and it costs words. `support-triangle` now opens by naming the change
  // instead. The "cheapest shape in hockey" claim is the section's and is left exactly
  // as it was: shortening a caption is not a licence to restate a claim.
  caption:
    'Three teammates in a straight line up the boards, the puck on the deepest of them. ' +
    'One opponent standing in that line is between the carrier and both receivers, so a ' +
    'single stick blade in a single lane kills two options at once — a line is the ' +
    'cheapest shape in hockey to defend. ' +
    'What is wrong is the shape, and it is just as cheap to defend wherever on the ice the three ' +
    'of them happen to be.',

  // W473: the wall is named from the picture, not as 'right'. Attacking to the right, the top
  // boards are the attacker's LEFT, so 'right-hand boards' named the wrong wall.
  describe:
    'The attacking half of the rink, the opposition net at the right. Three own-team forwards stand in a straight ' +
    'line along the boards at the top of the picture, fifteen feet apart: the puck carrier deepest, in the corner; a ' +
    'second at the half-wall; a third further up the wall towards the blue line. A single opposition ' +
    'forward stands on that same line, between the carrier and the other two. No routes are drawn — ' +
    'the point of the picture is the shape, not any movement.',

  players: [
    // labelHint: right of C, a slot whose leader neither runs along a painted line or circle nor passes near a dot or the puck (crossing a line is allowed);
    // [0, -7.5] was not honoured, and [-4.5, -9] sat under the opposing F and read as its
    // label (diagram review, 27 Oct 2026).
    // W611 labelHint (21 Nov 2026): [3, -9] crossed the circle and the goal line. [-3, -11] cleared the goal line but sat under the filled opposition F with F's own leader through it, reading as the opponent carrying; [2, -14] (review) sits under C, clear of F's leader, and accepts the paint crossing -- ownership beats paint here.
    // W642 (1 Dec 2026), floored size: [2, -14] laid one line of "puck carrier" across the faceoff
    // dot and stacked it over "in both lanes", the two-line shape again, with F's leader through it.
    // [5, -14] on two lines sits right of C's own leader, clear of the dot, and leaves "option one"
    // room under A1; it accepts the goal-line crossing, as [2, -14] accepted the circle.
    { id: 'C',  pos: 'F', at: CARRIER,                            label: 'puck carrier', labelHint: [5, -14], labelWrap: true },
    // W642: [-4.31, -7.34] is refused at the floored size; every slot straight under A1 also sits
    // under F (the words are wider than the 7.5 ft between them). [-9, -10] is below-left of A1,
    // nearer A1 than F or B.
    { id: 'A1',  pos: 'F', at: WALL_MID,                           label: 'option one', labelHint: [-9, -10] },
    // W642: [-13, 0] collided with B's reserve at the floored width; [-15, 0] is the same level slot.
    { id: 'B',  pos: 'F', at: WALL_HIGH,                          label: 'option two', labelHint: [-15, 0] },
    // SOLID CIRCLE = an opposition forward: `pos: 'F'` gives the circle (shape is the
    // position) and `team: 'opp'` gives the solid fill (fill is the team). The id is
    // just a role letter. ⚠️ This read "Open TRIANGLE = opposition", which inverted
    // both channels at once. Not 'X': the rendered
    // legend and reading_ice_hockey_diagrams.md both say in terms that an X is a
    // pylon — a practice cone — and never a player, and X-meaning-opposition is one
    // of the symbols this corpus rewrote its notation specifically to escape.
    // labelHint: moves this label off a neighbour's label, where the two stacked and read
    // as one player's two-line label (label audit, 27 Oct 2026). History: [-2, -18] -> [1, -18]
    // (the leader had slanted through "option one"). W611 follow-up (21 Nov 2026): after "puck carrier"
    // moved to [2, -14], the placer stopped honouring [1, -18] and parked "in both lanes" ~2.6 ft
    // above "puck carrier" -- the stacked two-line shape again. [0, -22] (honoured; text at (75.6, 13))
    // puts it BELOW "puck carrier", with F's leader passing ~2 ft left of "puck", clear of the dot at
    // (69, 22) and of "option one". W642 (1 Dec 2026): at the floored size [0, -22] is refused once
    // "puck carrier" moves to two lines, and the fallback ran the words along the bottom of the
    // circle. [-6, -30] puts them just below that arc, on a leader that passes left of the dot and
    // crosses no other label. Below F the words are about as near C or A1 as F, which is the
    // label's meaning; the leader settles it, as it did at HEAD.
    { id: 'F',  pos: 'F', team: 'opp', at: DEFENDER,              label: 'in both lanes', labelHint: [-6, -30] },
  ],

  // Deliberately no routes. Drawing the two pass lanes would draw two dashed
  // arrows on top of each other — they are literally the same line, which is the
  // defect — and either one would have to run through the defender's glyph.
  // W611 follow-up (21 Nov 2026): the puck at (80.5, 36) sat between C and the filled opposition F and
  // touched both. Moved to C's far side, (87.5, 34.5): 4.5 ft from C's centre (touching his glyph),
  // 11.9 ft from F, 2 ft inside the corner boards and clear of the goal line. (A reviewer sketch,
  // corner:right dx 1.5 dy 2.5, resolves to (83.5, 36.5), 2.5 ft from C's centre -- under his glyph.)
  puck: { at: 'corner:right', dx: 5.5, dy: 0.5 },
};

const supportTriangle = {
  id: 'support-triangle',
  title: 'Three teammates in a triangle',
  owner: 'content/hockey-iq/puck_support_and_spacing.md',
  half: true,
  // W642 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,

  // ⚠️ OPENED "The same three teammates". That is one of the exact phrases the style
  // guide's deixis rule names, and it pointed at the diagram above — which happens to
  // be there in this caption's only host, and would not be after any marker move.
  // Naming the change costs the same words.
  caption:
    'Three teammates with one of them pulled off the boards into the middle, so the lanes out of ' +
    'the carrier now diverge. The opponent has not moved: they are still in the lane up the boards, and ' +
    // W507(9) (19 Nov 2026) had scoped "no single defender can be in both" to the diverged lanes.
    // W602 (21 Nov 2026), caption-echo cut: that sentence, the two-angles/survives-the-pass
    // sentence and "not a formation you set up" all went. The host's numbered list two blocks
    // above the marker (items 1-3) and the paragraph after the diagram say all three.
    'covering it means turning their body away from the middle option.',

  // W473: the wall is named from the picture, not as 'right'. Attacking to the right, the top
  // boards are the attacker's LEFT, so 'right-hand boards' named the wrong wall.
  describe:
    'The attacking half of the rink, the opposition net at the right. The puck carrier is deep in the top corner, ' +
    'on the boards, and one teammate remains high on the same boards, but the third has moved off ' +
    'the wall into the middle of the zone, level with and just below the faceoff dot, so the three form a ' +
    'triangle. The opposition forward stands where they stood in the previous diagram, on the line between ' +
    'the carrier and the high wall option. A single dashed passing route runs from the carrier into the ' +
    'middle, stopping short of the receiver — the lane that forward cannot also be in.',

  // The shape itself, shaded — "The three players form a triangle" is the
  // section's own sentence, and three glyphs on a wide sheet do not make a reader
  // see a triangle. The corners are the three players and nothing else, so the
  // region cannot say anything the positions do not already say.
  zones: [
    { points: [CARRIER, { at: 'faceoff-dot:right', dx: 2, dy: -5 }, WALL_HIGH] },
  ],

  players: [
    // labelHint (W642): two lines right of C's leader. The placer's slot sat nearer A1 than C.
    { id: 'C',  pos: 'F', at: CARRIER,                                  label: 'puck carrier', labelHint: [6, -15], labelWrap: true },
    // "Now pull one of those three off the line, into the middle." This is the
    // near option from the line diagram, moved; the far one stays put so the
    // reader can see which player changed.
    // labelHint (W403) was [0, -14.5], under the circle on a long leader. W642: at the floored
    // size that slot's words reached the crease; two lines below-left of A1, with no leader,
    // read as his and cross only the circle arc.
    { id: 'A1',  pos: 'F', at: { at: 'faceoff-dot:right', dx: 2, dy: -5 }, label: 'into the middle', labelHint: [-11, -9], labelWrap: true },
    // labelHint (W642): two lines below-left of B. The placer's one-line slot crossed the blue line.
    { id: 'B',  pos: 'F', at: WALL_HIGH,                                label: 'still on the wall', labelHint: [-10, -10], labelWrap: true },
    // Unlabelled on purpose. He is boxed in by the carrier, the route and the
    // boards, and every legal slot for a label of his ended up nearer another
    // player — the placer's own ownership rule then exiles it across the zone on
    // a leader line, which is worse than no label. The caption says he has not
    // moved and is still in the lane up the boards.
    // Same player, same spot, same letter as the previous diagram — see the note
    // there on why he is not an 'X'.
    { id: 'F',  pos: 'F', team: 'opp', at: DEFENDER },
  ],

  // One pass, into the lane the defender is not in. Stopped 4 ft short of the
  // receiver's glyph. The pass up the wall is deliberately NOT drawn: the
  // defender is standing in it, and the section's claim is that covering one
  // means turning away from the other, not that both are open.
  routes: [
    { from: CARRIER, to: { at: 'faceoff-dot:right', dx: 4.3, dy: -1.7 }, kind: 'pass' },
  ],

  // W611 follow-up (21 Nov 2026): the puck at (80.5, 36) sat between C and the filled opposition F and
  // touched both. Moved to C's far side, (87.5, 34.5): 4.5 ft from C's centre (touching his glyph),
  // 11.9 ft from F, 2 ft inside the corner boards and clear of the goal line. (A reviewer sketch,
  // corner:right dx 1.5 dy 2.5, resolves to (83.5, 36.5), 2.5 ft from C's centre -- under his glyph.)
  puck: { at: 'corner:right', dx: 5.5, dy: 0.5 },
};

// ---------------------------------------------------------------------------
// 3 — support distance, drawn as a BAND rather than as spots.
//
// The section refuses to make this a rule: "No governing body HAS BEEN FOUND TO SET a support
// distance as a standard, and coaches differ… What follows is a widely-taught
// rule of thumb, not a rule of hockey."
//
// ⚠️ That wording is the REPAIRED one, and the repair is why this comment and the
// caption below both had to change. The section used to say no governing body
// *published* a support distance — which was false, and its falsifier was in the
// document's own Sources list: a USA Hockey coaching article quoting Larry
// Bruyere's "8-to-10-foot-or-less pass", which the section relies on six lines
// further down. The surviving claim was narrowed twice on the same day: first to
// nobody ISSUING one as a standard, then — after the IIHF's own Coach Development
// manual was read and found to treat Support at length while naming no distance —
// to "has been found to", because one manual's silence is not a survey of every
// governing body. ⚠️ The caption must track the section, and it has now been out of
// step with it TWICE in one day. It is voiced inside the document, so a stale
// caption is a listener hearing the superseded claim and the repaired one in the
// same breath — which is exactly how this was found the first time.
// The caption carried the false flat form too, and md_to_speech puts the caption
// and that sentence in the SAME CHUNK — so a listener heard the false form and
// the correction back to back, in one breath. A diagram that plants two
// or three teammates at fixed distances teaches the coordinates; a band teaches a
// range, which is what the section actually claims.
//
// The band is 8 to 15 ft from the carrier, which is the section's own synthesis
// of its two figures: "8 to 10 feet when the carrier is pressured, stretching to
// 15 when they have time." The 8-to-10 end is the one sourced figure (Bruyere's
// "8-to-10-foot-or-less pass"); the 10-to-15 default is coaching rule of thumb.
//
// Geometry: an annulus centred on the carrier at the half-wall, inner radius 8 ft
// and outer 15 ft, swept from 175 degrees round through 265 to 355 — everything
// except the wall side. A shaded polygon is NOT clipped by the renderer, so where
// the sweep stops is the only thing keeping the band off the dasher.
//
// ASSUMES rink.json half-wall = (69, 38.5) and the boards at y ±42.5 — READ THE
// $comment ON half-wall BEFORE CHANGING EITHER. The sweep used to run 160 to 380,
// under a comment reasoning that the wall side had to be dropped "because the
// boards are 9.5 ft away" — 42.5 − 33, which was true only at the old half-wall.y
// of 33. At 38.5 the boards are 4 ft away, and both ends of that sweep put the
// outer arc at y 43.63: a foot and an eighth of shaded ice drawn straight over the
// upper dasher, at both corners, in the one diagram whose whole subject is a
// distance. Truncation was already the mechanism; it was just sized against a
// rink that no longer existed.
//
// Recomputed, the two ends are bounded by different things and the sweep is tipped
// 5 degrees to hold both. The 175 end runs out over the straight wall, so the
// limit is y ≤ 42.5; the 355 end runs into the corner, where the dasher curves in
// on the 28 ft arc about (72, 14.5) and bites sooner. At 175/355 the outer arc
// clears the boards by 2.69 and 2.36 ft respectively, and no point of the band is
// nearer than 2.36 ft to the ice edge. Straight down the wall into the corner —
// bearing 0, which the old sweep included — is 1.17 ft from the dasher at r 15 and
// is correctly outside the band.
//
// Every corner is an offset in feet from `half-wall:right`; the numbers are
// r*cos(theta) and r*sin(theta) and nothing else. Nine points per arc: five came
// out visibly polygonal, and a range drawn with corners reads as a shape somebody
// chose.
const BAND = [
  { at: 'half-wall:right', dx: -7.97, dy: 0.7 },     // inner, 175 deg
  { at: 'half-wall:right', dx: -7.63, dy: -2.41 },   // inner, 197.5
  { at: 'half-wall:right', dx: -6.13, dy: -5.14 },   // inner, 220
  { at: 'half-wall:right', dx: -3.69, dy: -7.1 },    // inner, 242.5
  { at: 'half-wall:right', dx: -0.7, dy: -7.97 },    // inner, 265
  { at: 'half-wall:right', dx: 2.41, dy: -7.63 },    // inner, 287.5
  { at: 'half-wall:right', dx: 5.14, dy: -6.13 },    // inner, 310
  { at: 'half-wall:right', dx: 7.1, dy: -3.69 },     // inner, 332.5
  { at: 'half-wall:right', dx: 7.97, dy: -0.7 },     // inner, 355
  { at: 'half-wall:right', dx: 14.94, dy: -1.31 },   // outer, 355
  { at: 'half-wall:right', dx: 13.31, dy: -6.93 },   // outer, 332.5
  { at: 'half-wall:right', dx: 9.64, dy: -11.49 },   // outer, 310
  { at: 'half-wall:right', dx: 4.51, dy: -14.31 },   // outer, 287.5
  { at: 'half-wall:right', dx: -1.31, dy: -14.94 },  // outer, 265
  { at: 'half-wall:right', dx: -6.93, dy: -13.31 },  // outer, 242.5
  { at: 'half-wall:right', dx: -11.49, dy: -9.64 },  // outer, 220
  { at: 'half-wall:right', dx: -14.31, dy: -4.51 },  // outer, 197.5
  { at: 'half-wall:right', dx: -14.94, dy: 1.31 },   // outer, 175
];

const supportDistance = {
  id: 'support-distance-range',
  title: 'Support distance range',
  owner: 'content/hockey-iq/puck_support_and_spacing.md',
  half: true,
  // W642 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,

  // ⚠️ NOT ONE WORD OF THE PROVENANCE WAS CUT, and the comment above says why: this
  // caption has been out of step with the section's repaired negative-existence claim
  // TWICE, and md_to_speech puts the caption and that sentence in the same chunk. The
  // split between the sourced 8-to-10 figure and the rule-of-thumb 10-to-15 default,
  // "has been found to", and "read that as none found, not as none existing" all stand
  // exactly as they were. ⚠️ CUT, and flagged to the coordinator: the zone-by-zone
  // adjustments, including "on wider international ice check the rink first, because
  // distances scale and angles do not". That is a rink-size caveat rather than a book
  // scope, and the owner's own distance table states all of it — but it is the one cut
  // here that a reviewer should look at again.
  // ✂️ W465, 18 November 2026: provenance still untouched. Cut only the picture sentence's
  // wording and "real"/"right". "That defender" became "a defender": no opposition player
  // is drawn, so the caption pointed at nothing in the picture.
  caption:
    'Support has a working range, drawn here as a band of ice around a carrier on the half-wall rather ' +
    'than as a spot, because it travels with the puck. The range is eight to ten feet ' +
    'when the carrier is pressured, stretching to about fifteen when they have time — the tighter end is ' +
    'the one figure here with a source behind it, and the ten-to-fifteen default is a widely-taught ' +
    'coaching rule of thumb rather than a rule of hockey, because no governing body has been found to ' +
    'set a support distance as a standard and coaches differ — read that as none found, not as none ' +
    'existing. ' +
    'One teammate inside the band is an option; the other, inside its inner edge, is supporting too ' +
    'close. ' +
    'The self-test is time, not distance — if your teammate released the puck now, would it reach you ' +
    'before a defender does?',

  // W473: the wall is named from the picture, not as 'right'. Attacking to the right, the top
  // boards are the attacker's LEFT, so 'right-hand boards' named the wrong wall.
  describe:
    'The attacking half of the rink, the opposition net at the right. A puck carrier stands on the boards at ' +
    'the top of the picture, level with the faceoff dot. A shaded band of ice curves around them on the open-ice side, ' +
    'its inner edge eight feet away and its outer edge fifteen. One teammate stands inside the band, ' +
    // "DASHED" WAS REMOVED HERE AND HAS BEEN PUT BACK, AND BOTH MOVES WERE RIGHT AT THE TIME.
    // The route is 8.68 ft; the carrier's glyph buries its first 3.88 ft and the arrowhead took
    // the last 2.68, leaving 2.12 ft — under one 2.4 ft dash, so nothing broken rendered at all
    // and a listener was being told about an interruption no sighted reader could see. The
    // renderer now draws a half-size arrowhead where a dashed route's visible run falls under
    // one dash (see SHORT-ROUTE ARROWHEAD in `scripts/lib/rink.mjs`), which returns 1.34 ft and
    // puts a full-pitch dash and a clear gap on the page. Checked at 375 px, magnified from the
    // device pixels rather than from the vector. The word is true again, so it is back.
    'below and inside the carrier, with a short dashed passing route drawn to them. A second teammate ' +
    'stands inside the inner edge, about seven feet from the carrier, too close to be an option. No ' +
    'opposition players are drawn.',

  // No label on the band. The renderer writes a zone's label at its centroid, and
  // the centroid of a ring is the middle of the hole — which is where the carrier
  // is standing. The figures live in the caption, which is also the only place a
  // listener would get them.
  zones: [{ points: BAND }],

  players: [
    // THE CARRIER IS DELIBERATELY UNLABELLED, and it is the placer that decides
    // that, not taste. He stands on the half-wall with the boards above him and
    // both of the other two labelled players below him, so his label's Voronoi
    // cell is the strip of ice between y 36.75 and the top of the ice — and a
    // label box is 3.5 ft deep, so nothing fits in it. Every one of `placeLabels`'
    // eighteen fixed offsets then fails: the six vertical ones are either inside
    // his own glyph's reserve or off the ice, and every remaining one is nearer S
    // or T than it is to him, which the placer's ownership rule rejects outright
    // ("a label belongs to the nearest thing to it, whatever the leader line
    // says"). The fallback sweep does NOT test the corner arc — only `inside()`
    // does, and the fallback never calls it — so it exiled "puck carrier" to
    // (87.41, -39.25): the OPPOSITE corner, 79.9 ft away, 1.2 ft outside the
    // boards, on a dashed leader crossing both circles, the crease and the net.
    // In the one diagram whose entire subject is distance.
    //
    // SHORTENING DOES NOT RESCUE IT, and the way it fails is worth recording
    // because it fails quietly. 'carrier', at seven characters, still misses every
    // fixed offset — ownership does not depend on a label's width — and still
    // falls through to the sweep; the sweep merely finds a narrower cell, at
    // (57.49, 38.75). That is on the ice and looks fine, and it is 11.51 ft from
    // the carrier and 11.20 ft from S at (62, 28.5). It is nearer the wrong
    // player. Measured, not reasoned: the sweep's ownership branch had no legal
    // cell at all here, so it degraded to the best-ratio fallback, which is the
    // branch the placer's own note says produces "puck carrier ... 7.4 ft from F1
    // and 20.3 ft from the carrier it named". A label on the wrong man is worse
    // than no label, not better than a long leader.
    //
    // So this is closed the way positions.mjs closes it — the glyph loses the
    // label and the words move to prose that a listener gets anyway. The caption
    // says "a carrier on the half-wall", the `describe` says "A puck carrier
    // stands on the right-hand boards level with the faceoff dot", and the puck
    // is drawn at his feet. Nothing is lost but the leader nobody would trace.
    { id: 'C', pos: 'F', at: 'half-wall:right' },
    // Inside the band at 12.2 ft, on a different angle from the carrier's own
    // line up the wall.
    { id: 'S', pos: 'F', at: { at: 'half-wall:right', dx: -7, dy: -10 }, label: 'in range' },
    // 7.1 ft — inside the inner edge. The section's two reasons are that one
    // defender covers both of you and that you are standing in the carrier's
    // escape. Not drawn closer than this only because two glyphs five feet apart
    // overlap at every width this renders at.
    // SG165 labelHint: under T, 0.6 ft higher so the words clear the faceoff dot. W642: at the
    // floored size [0, -10.4] was refused and the fallback sat nearer S than T; [10, -8] is
    // below-right of T, away from S and the dot, crossing only the circle and the goal line.
    { id: 'T', pos: 'F', at: { at: 'half-wall:right', dx: 5.5, dy: -4.5 }, label: 'too close', labelHint: [10, -8] },
  ],

  routes: [
    { from: 'half-wall:right', to: { at: 'half-wall:right', dx: -5, dy: -7.1 }, kind: 'pass' },
  ],

  puck: { at: 'half-wall:right', dx: -1.5, dy: 1.5 },
};

// ---------------------------------------------------------------------------
// 4 — the three support angles.
//
// Drawn in the neutral zone, on the full sheet, for one reason: "behind the puck"
// is defined as "between the puck and your own net", so the reader has to be able
// to see which end is their own. Up-ice is to the right; your own net is off the
// left-hand end.
//
// The neutral zone is also where the section's distance table says support goes
// "longer, and mostly lateral", which is why the level option is drawn 26 ft
// across and the other two nearer 15.
// ---------------------------------------------------------------------------

const NZ_CARRIER = { at: 'centre-ice', dy: 20 };

const supportAngles = {
  id: 'support-angles',
  title: 'Behind, level and ahead',
  owner: 'content/hockey-iq/puck_support_and_spacing.md',
  half: false,
  width: 1000,

  // ⚠️ 26 September 2026: the STRING said "onside under NHL and IIHF rules" while this
  // comment block already stated the 3/2/1 split — so the PWHL, which prints the plane
  // test verbatim, was missing from the sentence a listener hears. Re-verified that day in
  // pwhl_rules.txt 85.1: "On her own side of the line shall be defined by a 'plane' of the
  // blue line ... If a player's skate has yet to break the 'plane' prior to the puck
  // completely crossing the leading edge, she is deemed to be on-side". Widened to
  // "NHL, IIHF and PWHL". CARHA stays OUT of the offside half: "plane" scores 0 in
  // carha.txt and 72(c) Note 1 is a disjunction, so that book is unsettled, not strict.
  // Until W295 the caption carried an offside block that NAMED THE TWO CONTACT-REQUIRED
  // BOOKS rather than counting books: the shelf holds six and the split is 3 permissive
  // (NHL 83.1, IIHF 83.1, PWHL 85.1, all a plane test) / 2 contact-required (USA Hockey
  // 630(a), Hockey Canada 6.11 in the rule's own preamble) / 1 UNSETTLED (CARHA 72(c)
  // Note 1 is a disjunction, "in physical contact with, or on their own side of, the blue
  // line", and CARHA never defines "own side" as a plane). That block now lives in both
  // hosts beside the marker (see the ✂️ note). The caption keeps the instruction, which is
  // safe in all six: contact satisfies CARHA's disjunction explicitly. If the book split
  // ever returns to this string, it must name the books; a bare "onside" with a raised
  // trail skate would be a false universal about a rule that decides whether a goal
  // counts. The defensive-zone caveat on the level pass stays (compressed in W295) for
  // the same kind of reason: the same pass is routine in two zones and a point-blank
  // chance against in the third.
  // SG209, 8 November 2026: left whole at 1,088, because passing_and_receiving.md did
  // not voice the offside definition or the trail-skate book split beside its marker.
  // ✂️ W295, 12 November 2026: 1,088 -> 824 characters. passing_and_receiving.md now
  // voices the offside definition (NHL Rule 83) and the trail-skate split (NHL, IIHF and
  // PWHL onside; USA Hockey 630(a) and Hockey Canada 6.11 offside) in the paragraph right
  // after the marker, the caption's own chunk. puck_support_and_spacing.md voices both in
  // the caption's own chunk (the ahead-of-the-puck facts lines and bullets). Cut from the
  // caption: the offside definition and that book split. Kept: the "trail skate on the
  // ice, onside under every book" instruction. The own-zone limb is compressed, not cut:
  // it keeps the slot, the point-blank reason and "behind your net".
  // ✂️ W465, 18 November 2026: wording only, every limb kept. The own-zone limb MUST stay:
  // passing_and_receiving.md does not voice it anywhere near its marker. The trail-skate
  // limb is now its own sentence, so "with the trail skate" no longer reads as describing
  // the parking.
  // 18 November 2026: "until the puck is completely across" added to the trail-skate
  // imperative — every book times the test at the puck completely crossing (NHL 83.1 "prior to
  // the puck completely crossing the leading edge"; Hockey Canada 6.11 Interpretations 1-4 "at
  // the instant the puck completely crosses"), so the instruction now says when it stops binding.
  // W479: the clause LEADS, so "which is onside" attaches to the skate position, not to the
  // puck; "on or behind" replaces "at or behind" ("at" can read as "near"). Host
  // passing_and_receiving.md carries the same order.
  caption:
    // ✂️ Caption wave, 20 Nov 2026 (818 -> 765 chars), WORDING ONLY. "One instance of" became
    // "drawn once"; "own net" -> "net"; "across the middle through the slot" -> "across the slot"
    // (the slot IS the middle there); the blue-line timing is now an instruction ("time your
    // entry"). KEPT: the own-zone limb with its point-blank reason, and the trail-skate sentence
    // byte for byte (W479 order).
    'The three support angles, drawn once around a carrier in the neutral zone attacking to ' +
    'the right: one teammate behind the puck, one level with it across the ice, one ahead of it. ' +
    'Behind is the outlet, a low-risk reset that still exists when the other two are covered. ' +
    'Level changes the side of the ice, a normal, high-value play in the neutral and offensive ' +
    'zones; in your own zone the lateral option goes behind your net, not across the ' +
    'slot, where an interception is a point-blank chance. ' +
    'Ahead gains ground and is the most interceptable; at the blue line, time your ' +
    'entry rather than parking in the zone. Until the puck is completely across, keep the trail ' +
    'skate on the ice on or behind the line, which is onside under every book. ' +
    'A team needs all three at once.',

  // W473: the wall is named from the picture, not as 'right'. Attacking to the right, the top
  // boards are the attacker's LEFT, so 'right-hand boards' named the wrong wall.
  describe:
    'The full sheet, attacking to the right. A puck carrier stands on the centre line towards the ' +
    'boards at the top of the picture. Three teammates: one behind the puck and nearer the defensive end, one level ' +
    'with the carrier but across on the far side of the ice, and one ahead of the puck and wide, still ' +
    'well short of the attacking blue line. Three dashed passing routes run from the carrier to each, ' +
    'stopping short of the receiver, at clearly different angles. No opposition players are drawn.',

  players: [
    // labelHint (W645, 3 Dec 2026): unhinted, "puck carrier" sat 15 ft straight above C with its
    // leader running up the red line, where it vanished, and by drawn ink the words were nearer
    // S3 (5.8 ft) than C (11.7 ft). Up and to the left the leader shows and C is nearest by 2.6 ft.
    // It also frees the top-right slot for S3's label, which the placer then takes clear of C
    // (its left end had sat 3.2 ft from C's ink, nearer C than S3).
    { id: 'C',  pos: 'F', at: NZ_CARRIER,                                label: 'puck carrier', labelHint: [-12, 12] },
    // NOT `neutral-zone-mid:far`. `resolve()` splits a location on ':' into
    // base, side, end — so ':far' is only read as the end when a side is present
    // ('corner:right:far'). On an unsided position it lands in the `side` slot
    // and is silently ignored, which put this player twelve feet AHEAD of the
    // puck in the first render of this diagram, in a diagram whose entire subject
    // is which side of the puck people are on. Offsets are unambiguous.
    { id: 'S1', pos: 'F', at: { at: 'neutral-zone-mid', dx: -24, dy: 12 }, label: 'behind — the outlet' },
    // labelHint (W440): below the centre circle instead of along its bottom arc, where the
    // placer put it and W403 found no clear slot. The words (about 53 ft at this scale) are
    // wider than the 50 ft neutral zone, so a blue line must cross them; here the red line
    // and the near blue line both fall in word gaps. Placement only.
    { id: 'S2', pos: 'F', at: { at: 'centre-ice', dy: -6 },              label: 'level — changes the side', labelHint: [-9.5, -13] },
    { id: 'S3', pos: 'F', at: { at: 'neutral-zone-mid', dx: 2, dy: 26 }, label: 'ahead — gains ground' },
  ],

  // Each stopped 4 ft short of its receiver.
  routes: [
    { from: NZ_CARRIER, to: { at: 'neutral-zone-mid', dx: -21.7, dy: 14.5 }, kind: 'pass' },
    { from: NZ_CARRIER, to: { at: 'centre-ice', dy: -2 },                      kind: 'pass' },
    { from: NZ_CARRIER, to: { at: 'neutral-zone-mid', dx: -1.7, dy: 23.6 },    kind: 'pass' },
  ],

  puck: { at: 'centre-ice', dx: -1.5, dy: 21.5 },
};

// ---------------------------------------------------------------------------
// 5 — the defensive-zone support structure.
//
// "Your defenceman retrieves the puck behind your net. Before they turn, they
// need options, and the standard set is three." Drawn at the instant before the
// turn, so all three are options and none of them has happened.
//
// NOTE THE ORIENTATION. This is the only kind of diagram in this file where the
// net drawn on the right is YOUR OWN, and up-ice is to the left. The half-sheet
// renderer always draws the attacking end, so a defensive-zone play either goes
// here at half scale on the full sheet or right-to-left on the half sheet; with
// six players and four routes in one zone, legibility won. The caption says so
// in its first sentence.
// ---------------------------------------------------------------------------

// W646 (3 Dec 2026): dy 5 -> 6.5. D1 now draws in the 4.5 ft two-character triangle (was 3.6), whose
// base drops 0.45 ft further and whose half-width grows 0.78 ft; at dy 5 its base and white halo
// covered the whole top bar of the net frame (y 3), so the net read as a three-sided bracket (at HEAD
// the 3.6 triangle already hid most of that bar). 1.5 ft up puts the base's ink at y 3.85 and its halo
// clear of the bar, and leaves him behind the net, which is all the caption claims. Puck moved with him.
const RETRIEVER = { at: 'behind-net', dy: 6.5 };          // (94, 6.5)
const SWING = { at: 'faceoff-dot:right', dx: 8, dy: -12 };  // (77, 10)

const defensiveZoneSupport = {
  id: 'defensive-zone-support',
  title: 'Defensive-zone breakout support',
  owner: 'content/hockey-iq/puck_support_and_spacing.md',
  half: true,
  // W642 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,

  // KEPT WHOLE: the orientation sentence (this is the one diagram in the file whose
  // right-hand net is your OWN), "never through the slot", the zone-specific priority,
  // and "whatever your league does about the trapezoid" — a league-scope hedge on a
  // claim about the goaltender. CUT: the two glosses on the up and middle options, the
  // reason behind the weak-side winger's width, and the tidy-exit-versus-clever-exit
  // line, all of which the owner's prose states around the marker.
  // W602 (21 Nov 2026), caption-echo cut: "In your own end the safe outlet outranks the
  // attacking option" went; the bold paragraph directly above the marker says it.
  caption:
    'The defensive-zone support structure, drawn with your own net at the right and up-ice to the left, ' +
    'at the moment your defenceman retrieves the puck behind the net and before they turn. ' +
    'The standard set of options is three: the strong-side winger on the wall roughly level with the ' +
    'faceoff dot; the centre swinging low through the middle and curling toward ' +
    'the same side; and the defence partner on ' +
    'the far side, reached behind the net and below the goal line, never through the slot. ' +
    'Your goalie has the best view on the ice and no puck to look at, so they are part of this ' +
    'structure as a voice whatever your league does about the trapezoid.',

  describe:
    'One end zone, which here is your own end: your net at the right, up-ice to the left. Your ' +
    'defenceman stands behind your own net with the puck. Three dashed passing routes leave them, each ' +
    'stopping short of its receiver: one up to the winger on the right-hand boards level with the faceoff ' +
    'dot, one to the centre low in the middle of the zone, and one back across behind the net and below ' +
    'the goal line to the defence partner. A solid route shows the centre swinging low through the middle ' +
    'and curling back toward the strong side. The weak-side winger stands high and wide on the far ' +
    'boards, above the faceoff dots. The goalie is in the crease. No opposition players are drawn.',

  players: [
    { id: 'G',  pos: 'G', at: 'crease' },
    // W633 A (23 Nov 2026): "the carrier" sat below "the partner", right beside D2, its
    // leader climbing to D1 and crossing D2's — it read as labelling the wrong defenceman,
    // worst at 400 px. No hint can rescue the 11-character label: a grid sweep of hints
    // (dx -20..5, dy -16..24, every half foot) was rejected everywhere, because the three
    // pass routes' reserve fills the wedge above D1, the boards are 6 ft to his right, and
    // the puck blocks the up-left leader. "carrier" (7 chars) then fitted ABOVE D1.
    // ⚠️ UNLABELLED SINCE W642 (1 Dec 2026). At the floored size "carrier" fits nowhere either:
    // a sweep of hints (dx -36..6, dy -36..30) was refused everywhere, with every other label
    // removed too, and the fallback put the word beside C, 0.8 ft from C's glyph and 12 ft from
    // D1 — the centre's label in a reader's eye. The caption ("your defenceman retrieves the
    // puck behind the net"), the describe and the prose directly above the marker all say who
    // has it, and D1 is the only player drawn with the puck and the three passes leaving him.
    { id: 'D1', pos: 'D', at: RETRIEVER },
    // Reached behind the net, below the goal line. The whole segment from the
    // retriever to this player stays behind the back rail of the goal frame
    // (x 89 to 92.33), so the picture cannot be read as a pass across the mouth.
    // Held 17 ft off the carrier rather than 14 because at 14 the two triangles,
    // the goaltender and four labels were competing for the same corner and the
    // placer exiled two labels onto leader lines halfway across the zone.
    // W646 (3 Dec 2026): dy -12 -> -13, and D1 is 1.5 ft higher, so 19.6 ft apart now (17.1 before).
    // The 4.5 ft two-character triangle put D2's apex 0.9 ft further up, into the arrowhead of the
    // pass to him; one foot down gives the arrowhead back the gap it had at HEAD.
    // labelHint (W633 A) pinned "the partner" level with D2 at [-15.5, 0]. W642: at the floored
    // size that slot is refused and the fallback laid the words over the faceoff dot; [-22, -4]
    // sits them above the dot and inside the circle, on a leader to D2.
    { id: 'D2', pos: 'D', at: { at: 'goal-line', dx: 3, dy: -13 },    label: 'the partner', labelHint: [-22, -4] },
    // "roughly level with the faceoff dot on the boards" — which is exactly what
    // the coordinate table's half-wall is.
    // labelHint (W642): level with W1 on the boards, no leader; the placer's slot needed the
    // leader-hazard relaxation.
    { id: 'W1', pos: 'F', at: 'half-wall:right',                      label: 'up the wall', labelHint: [-16, -2] },
    // labelHint (W642): level with C on his up-ice side. The placer's slot sat on a long leader.
    { id: 'C',  pos: 'F', at: SWING,                                  label: 'the middle', labelHint: [-16, 0] },
    // The weak-side counterpart of W1, and given W1's treatment: ON the half-wall,
    // dy 0, so "wide" tracks the coordinate table instead of a remembered one. The
    // "high" is the dx: -14, which is what puts him up-ice of the dots. He carried
    // dy: -3, harmless when half-wall.y was 33 and fatal at 38.5 — it drew his
    // centre at y = -41.5, so 1.9 ft of a 2.9 ft circle was through the dasher and
    // the painted edge was clipped by the viewport at -44.5. The caption's point
    // about this player is that "the weak-side winger stays higher and WIDER than
    // everybody else, and that width is what stops the defence loading one side of
    // the ice" — and he was the glyph drawn half-buried in the boards.
    // labelHint (W642): above and up-ice of W2, clear of the faceoff circle the placer's slot crossed.
    { id: 'W2', pos: 'F', at: { at: 'half-wall:left', dx: -14 }, label: 'high and wide', labelHint: [-14, 8], labelWrap: false },
  ],

  routes: [
    { from: RETRIEVER, to: { at: 'half-wall:right', dx: 2.7, dy: -3 },        kind: 'pass' },
    { from: RETRIEVER, to: { at: 'faceoff-dot:right', dx: 11.8, dy: -13.1 },  kind: 'pass' },
    { from: RETRIEVER, to: { at: 'goal-line', dx: 3.3, dy: -8.6 },            kind: 'pass' },
    // The swing: low through the middle, curling toward the strong side. Bowed
    // toward the net so the curve reads as a curl rather than a diagonal.
    { from: SWING, to: { at: 'faceoff-dot:right', dx: -3, dy: -2 }, kind: 'skate', bow: -4 },
  ],

  puck: { at: 'behind-net', dx: -1.5, dy: 8 },     // W646: +1.5 with RETRIEVER, same place at his feet
};

// ---------------------------------------------------------------------------
// 6 — the neutral zone as three lanes.
//
// The lane boundaries are drawn on the faceoff-dot lines (y = plus and minus 22)
// because the section gives no boundary and the dots are the nearest thing on the
// ice to one. That is a drawing decision, not a marking on the rink, and the
// caption says so.
//
// `blue-line` is unsided, so the far blue line is an offset and NOT
// 'blue-line:far' — see the note on the previous diagram.
// ---------------------------------------------------------------------------

const NZ_FAR = -50;   // dx from `blue-line` to the far blue line

const neutralZoneLanes = {
  id: 'neutral-zone-lanes',
  title: 'Three neutral zone lanes',
  owner: 'content/hockey-iq/puck_support_and_spacing.md',
  half: false,
  width: 1000,

  caption:
    'The neutral zone organised as three lanes — strong-side boards, middle, weak-side boards — with one ' +
    'player in each, attacking to the right. One player per lane is the usual default and a coaching ' +
    'choice rather than a law: two players in the same lane can be covered by one defender, but the ' +
    'realistic alternative is a 1-3-1 regroup that deliberately ' +
    'stacks the middle lane with a low centre and a high middle support, ' +
    'accepting that one checker can see both. ' +
    'Find out whether your team spreads or stacks, because the two look identical for the first stride ' +
    'and then require opposite decisions. ' +
    'The lane boundaries are drawn here on the faceoff-dot lines so that the shading has an edge; they ' +
    'are not marked on the ice.',

  describe:
    'The full sheet, attacking to the right. The neutral zone between the two blue lines is shaded in ' +
    'three bands: a boards lane on each side and a middle lane between the faceoff-dot lines. One own ' +
    'player is in each band, at three different depths, none of them level with another. The player in ' +
    'the strong-side boards lane has the puck and carries it up ice on a curved route; the other two ' +
    'skate curved routes of their own, all three stopping well short of the attacking blue line. No ' +
    'opposition players are drawn.',

  zones: [
    { points: [
      { at: 'blue-line', dx: NZ_FAR, dy: 22 }, { at: 'blue-line', dy: 22 },
      { at: 'blue-line', dy: 42 },             { at: 'blue-line', dx: NZ_FAR, dy: 42 },
    ] },
    { points: [
      { at: 'blue-line', dx: NZ_FAR, dy: -22 }, { at: 'blue-line', dy: -22 },
      { at: 'blue-line', dy: 22 },              { at: 'blue-line', dx: NZ_FAR, dy: 22 },
    ] },
    { points: [
      { at: 'blue-line', dx: NZ_FAR, dy: -42 }, { at: 'blue-line', dy: -42 },
      { at: 'blue-line', dy: -22 },             { at: 'blue-line', dx: NZ_FAR, dy: -22 },
    ] },
  ],

  // Three different depths as well as three different widths: "different lane,
  // different speed". Drawn abreast, the frozen shape would say the opposite of
  // what the sentence says.
  players: [
    // labelHints: each label off the neutral-zone dot (F1) and the centre dot (F2) that the
    // placer's own slots put inside the words (faceoff-dot census, 27 Oct 2026).
    { id: 'F1', pos: 'F', at: { at: 'centre-ice', dx: -10, dy: 32 }, label: 'strong-side lane', labelHint: [9, -8.5] },
    { id: 'F2', pos: 'F', at: { at: 'centre-ice', dx: 2, dy: 10 },   label: 'middle lane', labelHint: [0, -7] },
    // W558 labelHint (20 Nov 2026): [-7, 7] puts the words INSIDE the weak-side lane (baseline y -25).
    // The earlier [3, 10] sat on the dashed lane edge with the text in the middle lane, which names the
    // wrong lane. Every placer-honoured slot inside the lane grazes the neutral-zone dot at (-20, -22)
    // under the top of the "w" -- accepted as cosmetic (coordinator ruling): naming the right lane
    // matters more. The red line is unavoidable (the ~22 ft label sits in a lane the red line splits).
    { id: 'F3', pos: 'F', at: { at: 'centre-ice', dx: -4, dy: -32 }, label: 'weak-side lane', labelHint: [-7, 7] },
  ],

  routes: [
    { from: { at: 'centre-ice', dx: -10, dy: 32 }, to: { at: 'centre-ice', dx: 16, dy: 30 },  kind: 'carry', bow: -3 },
    { from: { at: 'centre-ice', dx: 2, dy: 10 },   to: { at: 'centre-ice', dx: 18, dy: 16 },  kind: 'skate', bow: 3 },
    { from: { at: 'centre-ice', dx: -4, dy: -32 }, to: { at: 'centre-ice', dx: 16, dy: -28 }, kind: 'skate', bow: -3 },
  ],

  puck: { at: 'centre-ice', dx: -11.5, dy: 33.5 },
};

// ---------------------------------------------------------------------------
// 7 — helping a board battle by leaving it.
//
// "Your teammate is pinned on the boards in a two-player battle. Every instinct
// says go and help. Usually, don't — at least not into the battle."
//
// The support player is drawn 16.5 ft from the battle, which is the section's own
// "open ice about five metres away" and nothing rounder. The opponent beside them
// is the checker the section says you bring with you if you go in.
//
// ASSUMES rink.json half-wall = (69, 38.5), boards at y = 42.5, own-team glyph
// radius 2.9. Every offset below is anchored to the half-wall rather than to a
// remembered y, and the two distances this diagram states in words — the pinned
// player being ON the boards, and the support player being five metres away — are
// derived from that anchor. If half-wall.y moves, this comment is wrong and the
// picture is not: that is the intended failure mode.
// ---------------------------------------------------------------------------

const battleSupport = {
  id: 'support-a-battle-from-outside',
  title: 'Supporting a wall battle from open ice',
  owner: 'content/hockey-iq/puck_support_and_spacing.md',
  half: true,
  // W642 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,

  // ⚠️⚠️ THIS CAPTION IS THE SAFETY-CARRYING ONE IN THIS MODULE AND IS DELIBERATELY
  // LEFT LONG. Only the part before the ⚠️ has ever been cut (15 September and
  // 19 October 2026); nothing from the ⚠️ on was touched until SG70 (24 October 2026) cut
  // the evidence tail, which the host voices in the same chunk. The notes below record why
  // each clause of it is worded as it is. Both exceptions must survive any further cut —
  // they are the cardinal-rule hedge on an instruction not to go in, and the second
  // ("a team that assigns a second player to the wall … find out whether that is your
  // job") is what sends a reader to ask rather than to decide. ⚠️ If this caption must
  // shrink further, route the arrival posture into §"The counterintuitive rule" FIRST.
  // `title` is explicit because the caption's first sentence no longer names the lesson.
  caption:
    // ⚠️ FIRST HALF CUT AGAIN, 19 October 2026: the paragraph above the marker already voices
    // "every instinct says go and help … bring your checker and crowd the exits … five metres",
    // so the caption now READS THE PICTURE instead — the checker drawn beside the support player
    // is the "brings your checker" mechanism made visible. Both exceptions and their "find out"
    // stay, and nothing from the ⚠️ on was touched.
    // ⚠️ TRIMMED 24 October 2026 (SG72). Cut, each voiced in the host's same chunk (014, the
    // body paragraph directly after the figure): "before you decide it is not"; the injury-site
    // sentence and "none of this is a rule for fast arrivals only"; the USA Hockey light-hit
    // quotation; the walking-speed sentence. With both evidence limbs gone there is no weaker
    // clause left for a listener to hear as permission, so the "none of this" cover went too.
    // The picture sentence, both exceptions, the posture, all three prohibitions and the
    // checking-from-behind rule sentence are unchanged in meaning.
    // ✂️ W465, 18 November 2026: wording only. The checker sentence now uses the host's own
    // mechanism ("brings their checker"); the checking-from-behind sentence uses the host's
    // own scope ("even in non-checking hockey") and the facts line's "play the puck at their
    // feet" closes the amber. Every limb, both exceptions and "find out" are kept.
    // ✂️ 18 November 2026 (W465 review nits): "brings their checker out" -> "keeps their checker
    // out", because the picture draws that checker beside the support player in open ice — it
    // was never in the pile, so nothing is brought out; the host's "bring your checker" is the
    // cost of going IN, which this sentence describes avoiding. "stick down as an exit" -> "stick
    // down for an exit": the player is the exit (host: "offer an exit"), not the stick.
    'Your teammate is pinned on the boards with the puck. The support player stays out in open ' +
    'ice about five metres away, stick down for an exit, and keeps their checker out with them. ' +
    'Two exceptions send you in: a genuine fifty-fifty scramble nobody has, and a team that ' +
    'assigns a second player to the wall — find out if that is you. ' +
    // ⚠️ THIS IS THE ONE CAPTION IN THE CORPUS THAT SENDS A READER *INTO* A WALL BATTLE, and it
    // was the one with no arrival posture on it. `winger-dz-rim`, `winger-dz-reverse` and
    // `off-wing-open-to-the-ice` all carry the warning, so the form already existed and this was
    // the outlier. Wording is the owning section's own — `content/hockey-iq/
    // puck_support_and_spacing.md`: "going in does not change how you arrive", "skates parallel
    // to the wall … forearm and hip, head up and chin off your chest — never turn your back to the
    // checker, never duck". The caption is VOICED (`md_to_speech.py` resolves `diagram:<id>` to
    // it) and is also the SVG title and the visible figcaption, which is why it cannot rely on
    // the paragraph beside it: quoted anywhere else, the instruction to go in would travel
    // without the posture.
    //
    // ⚠️ THE TAIL USED TO READ "no speed is slow enough to make turning your back, or ducking,
    // safe" — ONE UNIVERSAL CLAIM COVERING TWO PROHIBITIONS, AND THE EVIDENCE ONLY REACHES ONE.
    // USA Hockey's walking-speed finding is stated of "the head being slightly flexed (head
    // down) while making head-on contact with the boards or goal post" (Heads Up Hockey Program
    // Guide, `sources/huh.txt`), and the corpus's own Sources note in
    // `content/technique/body_contact_and_battles.md` records that the guide does NOT attach it
    // to a player turning their back. The strongest text on disk for the turned back is
    // "Even a light hit from behind could inflict a severe head or neck injury"
    // (`sources/ibc.txt`, §5 Checking From Behind) — a possibility claim, not a universal one,
    // and addressed to the checker rather than to the player who turns.
    //
    // ⚠️ WHAT MAY NOT CHANGE IS THE PROHIBITION. Only the evidence attached to each limb moves.
    // Read aloud, two clauses of unequal strength can be heard as the weaker one granting
    // permission, so the absolute is its own sentence — "Never turn your back to anyone coming
    // at you, and never duck" — with no weaker clause attached. (It used to land FIRST, before
    // the posture, and "none of this is a rule for fast arrivals only" covered every limb before
    // either quote was heard; SG72 cut both quotes and that cover, and W377 moved the absolute
    // AFTER the posture so it opens the amber. What still holds: no evidence clause follows it,
    // so nothing weaker can be heard as permission.) A listener must not be able to reach
    // "so a slow hit from behind is fine."
    // ✂️ W377, 16 November 2026: SENTENCES REORDERED, NO WORD CHANGED. The amber ran 486 chars
    // from the ⚠️ to the end. The posture (with SHOULDER_TAIL still after "chin off your chest",
    // never after a prohibition) now precedes the glyph as plain text; the amber opens on the
    // two absolutes and keeps the from-behind limb and its checking-from-behind sentence, which
    // no other amber on the host page carries.
    'If you go in, how you arrive outranks winning the puck. ' +
    'Skates parallel to the wall, forearm and hip to it, ' +
    'head up and chin off your chest' + SHOULDER_TAIL +
    ' ⚠️ Never turn your back to ' +
    'anyone coming at you, and never duck.' +
    // ⚠️ THE THIRD LIMB IS LOCAL, NEVER IN SHOULDER_TAIL (shared with four other modules). It is
    // the owning section's own wording and scope (puck_support_and_spacing.md §"Supporting a
    // battle" and its facts line): "never push or hit the opponent on the wall from behind — go
    // for the puck at their feet … checking from behind even where body checking is not
    // allowed". Adding it made "neither prohibition" a wrong count, so the count became "none of
    // this", the body's own phrase, in the same edit (see rules_primer.mjs, which names this
    // dependency).
    ' Never push or hit the opponent on the wall from behind. Even in non-checking hockey, that is ' +
    'checking from behind. Play the puck at their feet.',

  // W473: the wall is named from the picture, not as 'right'. Attacking to the right, the top
  // boards are the attacker's LEFT, so 'right-hand boards' named the wrong wall.
  describe:
    'The attacking half of the rink, the opposition net at the right. An own-team forward is on the boards at ' +
    'the top of the picture with the puck, level with the faceoff dot, with an opposition forward tight to their inside ' +
    'shoulder, pinning them against the wall. A second own forward stands about sixteen feet away in ' +
    'open ice, inside and up-ice of the battle, near the faceoff dot. An opposition forward stands ' +
    'between that support player and the net, marking them. No routes are drawn.',

  players: [
    // ON the half-wall — dy is 0, so he tracks the coordinate rather than an offset
    // from a remembered one. He carried dy: +5, which put him at y = 43.5: a foot
    // beyond the dasher, with 1.90 ft of his glyph cut off by the viewport. The
    // caption opens "your teammate is pinned on the boards with the puck", and he
    // was the one player in the picture the reader could not see whole. At 38.5 the
    // circle tops out at 41.4, or 41.78 counting the 0.75 stroke — 0.72 ft of ice
    // to spare. Anything above 39.6 puts an own-team circle through the boards.
    // labelHint: a slot whose leader neither runs along a painted line or circle nor passes near a dot or the puck (crossing a line is allowed); without it the leader-hazard rule was relaxed for this label (build warning, 27 Oct 2026).
    // W642 (1 Dec 2026): [-18, 0] is refused at the floored size; [-24, 0] is the same slot, level on the boards.
    { id: 'T',  pos: 'F', at: 'half-wall:right',                          label: 'pinned on the wall', labelHint: [-24, 0], labelWrap: false },
    // The checker doing the pinning: inside him and half a body deeper, 5.85 ft
    // centre to centre, the overlap at the shoulder being what reads as a pin. He
    // moved down with the man he is pinning — the offset from T is unchanged, so
    // the picture is the same picture, five feet lower.
    //
    // Not 'X1'. An X in this corpus is a pylon — a practice cone — and never a
    // player: the rendered legend and reading_ice_hockey_diagrams.md both say so in
    // terms. See the note on the first diagram in this file. Not 'F1'/'F2' either,
    // which would be the obvious way to tell two opponents apart: this same module
    // uses F1/F2/F3 for OWN-TEAM roles set by order of arrival in the neutral-zone
    // and layering diagrams, and playing_without_the_puck.mjs refuses those letters
    // for opposition on exactly that ground. Two glyphs sharing a role letter is
    // already the corpus's convention — faceoffs.mjs draws two 'W's and two 'D's in
    // one picture — because the letter names the kind of player, not the person.
    { id: 'F',  pos: 'F', team: 'opp', at: { at: 'half-wall:right', dx: 2, dy: -5.5 } },
    // 16.5 ft from the teammate on the wall — five metres (16.49 ft = 5.03 m).
    // dy: +0.5 restores that: with T back on the half-wall the straight 4 ft offset
    // measured 16.98, and the 16.5 in this comment was computed when half-wall.y
    // was 33 — a stale number of exactly the kind that moved the winger in
    // positions.mjs to the wrong place.
    // labelHint (W642): two lines up-ice of S, outside the circle. The placer's one-line slot sat
    // across the circle, about as near the opposing F as S.
    { id: 'S',  pos: 'F', at: { at: 'faceoff-dot:right', dx: -4, dy: 0.5 }, label: 'open ice, stick down', labelHint: [-20, -6], labelWrap: true },
    // Your checker, between you and the net. Same reasoning on the letter.
    // labelHint (W642): two lines below him. The placer's slot ran the words along the bottom of
    // the faceoff circle.
    { id: 'F',  pos: 'F', team: 'opp', at: { at: 'faceoff-dot:right', dx: 4, dy: -6 }, label: 'your checker', labelHint: [2, -14], labelWrap: true },
  ],

  // No routes on purpose. The movement this section describes is a player NOT
  // going somewhere, and an arrow drawn into the pile — however it were labelled
  // — is the instruction a reader takes from a glance.
  // On the far side of the pinned player from the checker — the boards side, which
  // is the side they are shielding it on. It rode up with T's old dy: +5 and sat at
  // (65, 44.5), two feet outside the dasher and half of it cut off by the viewport,
  // so the puck the caption is about was in the crowd. At dy: +1.5 it is at (65, 40)
  // — 1.5 ft of ice above it, 4.27 ft from T's centre, so it sits just off the rim of
  // his glyph rather than under it, and squarely opposite the checker.
  puck: { at: 'half-wall:right', dx: -4, dy: 1.5 },
};

// ---------------------------------------------------------------------------
// 8 — layering rather than converging, defending.
//
// Drawn as a forecheck because the section names one — "a forechecking F1
// pressures while F2 supports on the puck-side and reads the escape" — which
// keeps the attacking net on the right, as in the first three diagrams, and keeps
// the two defending players' shapes out of the argument about who plays where.
//
// The second player's spot is doing two jobs the section names: it is up the wall
// from the first, which is where the carrier goes if the first player is beaten
// on the side he is being angled toward, and it sits 6.2 ft off the passing lane
// to the opposition's up-wall option — within a stick and a half of it, which is
// what standing in a lane means at this scale. That figure read "about two and a
// half feet" and was computed before rink.json's half-wall moved to 38.5; the
// second player is anchored to the half-wall, so he moved with it and the number
// did not. The pass along that lane is still deliberately not drawn: the section's
// claim is that the layer covers it, not that it is open, and an arrow squeezing
// between the second player's glyph and the winger he is covering asserts the
// opposite of what the caption says.
// ---------------------------------------------------------------------------

const F1_AT = { at: 'faceoff-dot:right', dx: -5, dy: 4 };   // (64, 26)

const layerNotConverge = {
  id: 'layer-not-converge',
  title: 'Layering behind the first forechecker',
  owner: 'content/hockey-iq/puck_support_and_spacing.md',
  half: true,
  // W642 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,

  // SG209, 8 November 2026: trimmed 1,075 -> 782. No rule or safety limb here; every cut is
  // tactical narrative the two hosts voice beside the marker (renders of 8 Nov 2026):
  //   - "covers the space the carrier goes if the first player is beaten, and the passing
  //     lane": puck_support_and_spacing.md:601 ("stand where the carrier goes if they get
  //     beaten", chunk 027, the caption's own chunk); time_and_space.md:392 ("to cover the
  //     ice the first player left", chunk 021, the caption's own chunk). The `describe` still
  //     places the second player off that lane.
  //   - "leaves the other three of you covering four of them": puck_support_and_spacing.md:597
  //     ("the other three are covering four", chunk 026, the chunk before). NOT voiced in
  //     time_and_space.md; cut as narrative (an arithmetic aside, no rule or hazard).
  //   - "Whether you may hold that layer at all is system-dependent … zone, man-to-man and
  //     hybrid": puck_support_and_spacing.md:619 (facts Convention, chunk 028, the next chunk);
  //     time_and_space.md:396 ("This is a system question, so name your system", chunk 021,
  //     the caption's own chunk, right after it).
  // KEPT: the double-team coaching-choice disclosure in full (non-negotiable 7; time_and_space
  // voices no double-team anywhere near its marker), the order-of-arrival note, the offset and
  // distance, and "both beaten by the same pass".
  caption:
    // W609 (21 Nov 2026), long-caption census: the picture and its two layering sentences merged; CUT
    // "close enough to take over the coverage, far enough that a single move does not beat both of you"
    // -- puck_support_and_spacing.md voices it in the bullets directly above the marker ("close enough to
    // take over, far enough not to be beaten by the same move"). The sketch's "rather than converging
    // on the same puck, where one pass beats you both" became its own sentence: "rather than ... ,
    // where" is the negation-before-separator shape. Double-team hedge, level sentence and the ⚠️ limb
    // are untouched.
    'Two players defending one carrier, forechecking towards the net on the right: the first ' +
    'pressures, and the second layers diagonally behind them, two or three stick lengths back. ' +
    'Converging on the same puck instead lets one pass beat you both. ' +
    'First and second are the order they arrive in, not two particular players. ' +
    'A deliberate double-team — commonly allowed below your own goal line, where a ' +
    'turnover is contained by the net and the boards — is a coaching decision rather than something to ' +
    'freelance, so ask your coach where and when your team doubles. ' +
    // W541 level/aim-point follow-up (20 Nov 2026, diagram-reviewer census of pressure routes ending
    // near a carrier on the boards): the first player's route ends at a carrier in the
    // corner with the puck between them and the boards, and neither host (puck_support_and_spacing,
    // time_and_space) voices a checking caveat beside the marker. ⚠️ ONE GLYPH ADDED, the caption's
    // first: the added limb IS the hazard (a hit into the back of a player facing the boards), and
    // it sits LAST so captionNodes' glyph-to-end amber covers only that instruction. The level
    // sentence precedes it as plain text.
    'Whether the first player’s arrival may end in a hit depends on whether your game allows body ' +
    'checking. ⚠️ Arrive on the carrier’s inside, stick on the ice inside them, and never into the back of a player facing the boards.',
    // Safety re-read (20 Nov 2026): "stick on the puck" ADDED as the aim point, so ruling out a
    // hit does not leave a pin or bump open (USA Hockey 604 Note 1, Hockey Canada 7.3(a), CARHA 49(a)).
    // W547 follow-up (20 Nov 2026): "stick on the puck" CUT. The puck is drawn on the far side of the
    // carrier from F1's bars (~170 deg apart), so it told the reader to reach past a player shielding
    // the puck on the boards, beside "never into the back of a player facing the boards".
    // Aim point RESTORED as "stick on the ice inside them" -- where F1's route is drawn to finish -- so
    // the pin/bump gap the safety re-read closed stays closed.

  // W473: the corner is named from the picture, not as 'right'. Attacking to the right, the top
  // corner (corner:right, +y) is the forecheckers' LEFT, so 'right-hand corner' was inverted.
  describe:
    'The attacking half of the rink, the opposition net at the right. An opposition defenceman has the ' +
    'puck in the top corner. One own forward closes from up-ice and inside, with a ' +
    'pressure route that finishes short of the carrier and aimed at the ice inside them rather than at ' +
    'the puck. A second own forward stands about fifteen feet behind and to the boards side of the ' +
    'first, up the wall and a stick’s reach off the lane to the opposition winger who waits higher up ' +
    'the same boards. No pass is drawn.',

  players: [
    // W558 labelHint (20 Nov 2026): [7.41, -9.25] put the words over the faceoff dot. [1, -12]
    // dropped them straight below the carrier, off the dot. W642 (1 Dec 2026): at the floored size
    // [1, -12] is refused and the fallback hung the words 19 ft below him, nearer F1. [6, -10] on two
    // lines sits right of his leader, off the dot; it crosses the circle arc and the goal line.
    { id: 'D',  pos: 'D', team: 'opp', at: { at: 'corner:right', dx: -4 },              label: 'puck carrier', labelHint: [6, -10], labelWrap: true },
    // labelHint (W642): under W, toward the circle. The placer's slot knocked out the neutral-zone
    // dot under the words; this one touches the blue line and the circle and covers no dot.
    { id: 'W',  pos: 'F', team: 'opp', at: { at: 'top-of-circle:right', dx: -10, dy: 8 }, label: 'the escape option', labelHint: [-3, -7] },
    // THE LABELS SAY THE JOB; THE IDS SAY THE ORDER. They read "first, pressures"
    // and "second, layers", and the "first"/"second" was redundant twice over —
    // the glyphs are already F1 and F2, and the caption already says "First and
    // second here are the order they arrive in, not two particular players".
    // Dropping it is not cosmetic. F2 stands up the wall at (55, 37.5) with the
    // boards above him, W below-left and F1 below-right, so his label has to go
    // down; at fourteen characters its box is 21.95 ft wide, which is wider than
    // the gaps between those two glyphs' 7 ft reserves, and every one of the
    // placer's eighteen offsets collided. The fallback sweep does not test the
    // corner arc, so it exiled "second, layers" to (40.98, -39.25) — 78.0 ft away
    // in the opposite corner, on a DASHED leader, in a corpus where a dashed line
    // means a pass, and it was the only long line in the picture.
    //
    // The arithmetic, so the next label written here is checkable rather than
    // guessed: `placeLabels` sizes a box at 0.56 x the 2.8 ft font per character
    // by 3.5 ft deep, reserves 7 x 8 ft around every glyph, and collides on
    // overlap of the two boxes. The slot that works is [0, -7.5] = (55, 30); it
    // clears W's reserve at (44, 30) for any width, and clears F1's at (64, 26)
    // only while the box is at most 11 ft wide — SEVEN CHARACTERS. 'layers' is
    // six. Checked by rendering three widths rather than by arithmetic alone: six
    // and seven characters both land at (55, 30), and eight falls out of the fixed
    // offsets into the sweep and lands at (66.27, 38.75) — 11.3 ft away instead of
    // 7.5, still its own anchor's but a leader twice as long across a busier part
    // of the picture. So if this label ever grows a word, re-render it and look.
    //
    // ⚠️ AND IT GREW IN SIZE INSTEAD, AND F2 IS UNLABELLED SINCE W642 (1 Dec 2026). At the floored
    // size (LABEL_MIN) 'layers' is 13.3 ft wide, past the 11 ft above, so (55, 30) collides with
    // F1's reserve; no hint for it is honoured with the other labels present, and the fallback put
    // the word up the boards 3.8 ft from W's glyph and 5.5 ft from F2's, i.e. nearer the
    // opposition winger. The caption ("the second layers diagonally behind them"), the describe and
    // both hosts' prose directly above the marker carry it, and the F2 token names the order.
    // labelHint (W642): F1's 'pressures' below-left of him; the placer's slot under him blocked
    // the carrier's label.
    { id: 'F1', pos: 'F', at: F1_AT,                                                    label: 'pressures', labelHint: [-10, -12] },
    { id: 'F2', pos: 'F', at: { at: 'half-wall:right', dx: -14, dy: -1 } },
  ],

  // Checking pressure, finishing at the ice inside the carrier — 23 degrees off
  // the straight line to him, and stopping 8.6 ft short. "Skate at the space you
  // want to deny" is the corpus's rule about this, and a route that finishes
  // within a few degrees of the carrier's glyph is the defect it exists to catch.
  routes: [
    { from: F1_AT, to: { at: 'corner:right', dx: -9, dy: -7 }, kind: 'pressure' },
  ],

  // Held on the boards side of the carrier, away from the pressure. At dx -5.5,
  // dy -1.5 it was drawn inside the carrier's own glyph, and it also put the
  // puck 4 ft from where the pressure route finishes — which is the thing this
  // corpus checks a pressure route against.
  puck: { at: 'corner:right', dx: -1, dy: 3 },
};

export default [
  supportInALine, supportTriangle, supportDistance, supportAngles,
  defensiveZoneSupport, neutralZoneLanes, battleSupport, layerNotConverge,
];
