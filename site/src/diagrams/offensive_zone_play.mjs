/**
 * Diagrams for content/systems/offensive_zone_play.md.
 *
 * The section is the source of truth. Every player and every route below is one
 * its prose describes; where the prose hedges, the caption hedges — and this
 * document hedges more than most, because its own section 3 opens "This section
 * describes a coaching choice, not a law of hockey" and its tenth key takeaway is
 * "almost everything in this document is a coaching choice".
 *
 * Two things this set deliberately does NOT do:
 *
 *  - It does not number the fan diagrams. "The four options from the half-wall"
 *    (section 7) and "what to do from behind the net" (section 8) are menus of
 *    ALTERNATIVES, and exactly one of them happens. Numbered badges mean order in
 *    this notation, so numbering a menu would invent a sequence the prose does not
 *    have. The captions say so in words instead.
 *  - It does not try to carry rotation on one frame. "Rotation: the triangle moves,
 *    the shape does not" is movement over time; it is drawn as two diagrams, each
 *    captioned with which moment it is.
 */

// A caption clause that appears in more than one diagram is imported, never
// retyped. These captions already agreed byte for byte; the constant is what keeps
// them agreeing. See wall_contact_clauses.mjs.
import { SHOULDER_TAIL } from './wall_contact_clauses.mjs';


// A caption clause that appears in more than one diagram is imported, never
// retyped: a sentence that appears twice is a sentence that can drift once, and
// this one already had. See rule69_clauses.mjs; this is now its only importer.
// W293 (12 November 2026): CREASE_LINE_IS_THE_CREASE is no longer imported; see the
// oz-net-front-screen caption comment for the host trace.
import {
  REFEREE_JUDGEMENT,
} from './rule69_clauses.mjs';

// ---------------------------------------------------------------------------
// Shared anchors. Named once because several diagrams refer to the same spots,
// and because a number that appears twice is a number that can drift once.
// ---------------------------------------------------------------------------

// The strong-side half-wall — "the boards area level with the faceoff dot,
// between the corner and the point" (section 7). (69, 38.5)
const HALF_WALL = 'half-wall:right';

// The goaltender, a foot back of the crease node — so two feet out from the goal
// line. Drawn deeper than the forechecking diagrams put him for a reason the
// notation forces: the player glyphs are nearly six feet across at rink scale,
// and a goaltender four feet out with a screener seven feet out renders as two
// overlapping circles. (87, 0)
const GOALIE = { at: 'crease', dx: 1 };

// The net-front screening spot for `oz-low-to-high`. Section 6 states it in feet
// ⚠️ SUPERSEDED 10 September 2026 — the file it quotes no longer contains this string.
// offensive_zone_play.md:435 now reads "Inside the faceoff dots, six to eight feet out
// — and both feet off the red crease line, which the arc reaches at six". The old text:
// — "at the edge of the blue paint, inside the faceoff dots — roughly six to
// eight feet out from the goal line ... Live just beyond the arc"
// (offensive_zone_play.md:437). Eight feet out, which is the outer end of that
// range and is what this diagram's `describe` says.
//
// ⚠️ THE dy WAS 4 AND THAT DREW INK IN THE BLUE PAINT. Measured off the BUILT SVG
// (site/public/diagrams/oz-low-to-high.svg), whose crease path is
// "M 89 -4 L 84.5 -4 A 6 6 0 0 0 84.5 4 L 89 4 Z" — side lines 4.5 ft in from the
// goal line at half-width 4, closed by a 6 ft arc struck from (88.972, 0). The
// nearest crease boundary to (81, 4) is 2.919 ft away, so the 2.9 ft glyph body
// cleared it by 0.019 ft — a quarter of an inch — while the 0.75 outline sat
// 0.36 ft INSIDE the paint and the 1.95 halo, 1.0 ft inside, rubbed out the top
// third of the crease arc's red line. That is the marking this document's own
// section 6 tells the reader to study, and F2 read as standing on it.
//
// dy 6 rather than a bigger dx, because the DEPTH is the number the document
// commits to and the lateral position is not: :437 bounds it only by "at the edge
// of the blue paint, inside the faceoff dots" (the dots are at y 22). At (81, 6)
// the nearest boundary is 3.977 ft: 1.08 ft of body daylight, 0.70 ft of outlined
// body, and 0.10 ft of halo daylight, so the arc is drawn intact. The glyph's
// inner edge falls at y 3.1, level with the post, so the drawn body still spans
// the ice from the post outward.
//
// ASSUMES, and dies if any of them moves: site/src/data/rink.json AS ON DISK IN
// THIS WORKING TREE — goal-line = (89, 0), goal.crease_width 8, crease_depth 6,
// crease_arc_radius 6 — and rink.mjs's glyph radius 2.9 with its 0.75 outline and
// 1.95 halo strokes. (81, 6)
const NET_FRONT = { at: 'goal-line', dx: -8, dy: 6 };

// ---------------------------------------------------------------------------
// 1 — The home-plate scoring area (section 1)
// ---------------------------------------------------------------------------

const homePlate = {
  id: 'oz-home-plate',
  title: 'Home plate in the offensive zone',
  owner: 'content/systems/offensive_zone_play.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,

  // CAPTION LENGTH, 15 Sep 2026: 145 words before. The corner-for-corner recitation of
  // the polygon went: both hosts state it in prose and in a ```facts Position line within
  // two lines of the marker, and the `describe` above walks it edge by edge for a screen
  // reader. What is kept is what the picture cannot say for itself.
  //
  // ⚠️ THE BOUNDARY CAME BACK, AND THE SECOND HOST IS THE REASON. "Both hosts state it in
  // prose" is true of `offensive_zone_play.md` and NOT of `shooting.md`, which never uses
  // the words "home plate" anywhere except this marker line — it describes the identical
  // shape two lines above the marker under the name "the house" ("square across the tops
  // of both faceoff circles, straight down the dot lines to the two faceoff dots, then
  // angling in to the two goalposts"). Without the boundary a shooting.md listener hears
  // two names for one region and nothing joining them. The alias and the boundary are the
  // bridge, and both are taken from owners rather than from memory: the alias from
  // language_and_glossary.md §"Home plate" ("also called *the house*") and rink_map.md
  // §'The "home plate" / high-danger area (also "the house")', the boundary from
  // rink_map.md, which owns the shape and its measurements. It also matches this spec's
  // own `zones` polygon corner for corner.
  caption:
    'The home-plate area, also called the house — the shape analysts use to mark the ' +
    'dangerous part of the offensive zone. It runs across the tops of the two faceoff ' +
    'circles, straight down the dot lines to the two faceoff dots, and then angles in to ' +
    'the two goalposts. The inner, high-danger boundary is deliberately not drawn: no ' +
    'description of it is precise enough to place on the ice. Nothing shaded here is ' +
    'painted on a real rink — it is a counting convention.',

  describe:
    'The attacking half of the rink, the opposition net at the right. A single shaded six-sided region is ' +
    'drawn over the end zone: its up-ice edge runs across the ice at the tops of the two ' +
    'faceoff circles, its two long sides run down-ice from the top of each circle to that ' +
    "circle's faceoff dot, and from each dot an angled edge runs in to the nearer goalpost. " +
    'The goalie is in the crease. No skaters are drawn — this diagram is geography, not a play.',

  // The polygon is the section's sentence, corner for corner: "It runs from the
  // tops of the two faceoff circles, in along the tops of the circles, down to the
  // faceoff dots, and then angles in to the two goalposts."
  //
  // The goalposts are the only two corners the position vocabulary has no name
  // for, so they are given as the goal-line node plus the half-width of the goal
  // (post_y = 3 ft, NHL Rule 1.9's 6-foot goal), not as bare coordinates.
  zones: [
    {
      points: [
        'top-of-circle:right',              // (54,  22)
        'top-of-circle:left',               // (54, -22)
        'faceoff-dot:left',                 // (69, -22)
        { at: 'goal-line', dy: -3 },        // (89,  -3)  bottom post (attacker's RIGHT)
        { at: 'goal-line', dy: 3 },         // (89,   3)  top post (attacker's LEFT)
        'faceoff-dot:right',                // (69,  22)
      ],
      label: 'home plate',
    },
  ],

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: GOALIE },
  ],
};

// ---------------------------------------------------------------------------
// 2 — The royal road, and a pass across it (section 2)
// ---------------------------------------------------------------------------

const royalRoad = {
  id: 'oz-royal-road',
  title: 'The royal road',
  owner: 'content/systems/offensive_zone_play.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,

  caption:
    // CAPTION LENGTH, 15 Sep 2026: 199 words before. The four-step account of what the
    // goaltender has to do, and the naming of the two sources that describe a shorter
    // road, belong to the section and are stated there at length in both hosts.
    // ⚠️ THE 15.50% KEPT ITS QUALIFICATION -- volunteer-tracked, 5-on-5, all attempts --
    // because a caption is voiced alone and a bare statistic in one is the exact defect
    // the style guide's caption census records. The geometry hedge is kept for the same
    // reason: it qualifies THE LINE THIS PICTURE DRAWS, so it cannot be left with the prose.
    //
    // ⚠️ AND "ALL ATTEMPTS" ON ITS OWN IS NOT THE QUALIFICATION. The clause that changes
    // what the number MEANS is "rather than shots on goal": without it a listener hears a
    // shooting percentage. The owner states the standing instruction at
    // offensive_zone_play.md §1 -- "volunteer-tracked, 51,308 shots at 5v5, counting all
    // attempts rather than shots on goal -- see the sourcing note above, and carry that
    // qualification wherever you quote the figure" -- and special_teams.md repeats it:
    // "Carry its qualification with it, because that qualification is part of the fact."
    // ⚠️ `grep -rn "15\.50" content/` hits offensive_zone_play.md and special_teams.md and
    // NOT shooting.md, which hosts this diagram at :421 -- so for that host this caption is
    // the SOLE carrier of the figure. shooting.md:398 carries the same kind of warning for
    // a DIFFERENT figure ("misses are in the denominator, so this is not shooting
    // percentage"), which makes an unqualified 15.50% beside it more misleading, not less.
    //
    // ⚠️ "Defenders are not drawn" sits BEFORE the glyph deliberately. captionNodes() in
    // site/src/plugins/remark-corpus.mjs (around lines 320-332) splits a caption at its first
    // warning glyph and wraps the remainder in a .warn-inline span, to the end, with no closing
    // delimiter -- so picture-description placed after the glyph renders as a warning.
    // ⚠️ THIS COMMENT SAID "global.css" UNTIL A COMMIT GATE CORRECTED IT, 15 September 2026.
    // global.css only STYLES the span; it does not decide what goes in it. The substance was
    // right and the citation was wrong, which is the more dangerous combination: a later agent
    // greps global.css, finds only colours, and concludes the split is not real.
    'The royal road — an imaginary line down the centre of the ice, net to net — and a ' +
    'pass crossing it in the offensive zone, which drags the goalie across before the ' +
    'shot arrives. Defenders are not drawn. Passes across it finished at 15.50% — ' +
    'volunteer-tracked Passing Project data, 51,308 shots at 5-on-5, counting all attempts ' +
    'rather than shots on goal, so it is not comparable with a plain shooting percentage. ' +
    '⚠️ Published descriptions of where the line runs ' +
    'do not agree: the net-to-net version drawn here is the more conservative instruction, ' +
    'not the better supported one.',

  describe:
    'The attacking half of the rink, the opposition net at the right. A dashed line runs down the middle of ' +
    'the ice from the centre of the goal line out through centre ice, labelled "the royal road". ' +
    'A forward has the puck on the strong-side half-wall, level with the faceoff dot. A dashed ' +
    'pass route runs from there straight across the zone, crossing the road between the faceoff ' +
    'dots, and finishes short of a second forward standing at the weak-side faceoff dot. The ' +
    'goalie is in the crease. No defenders are drawn.',

  // A two-point "region" is a line. The road is not a marking on the ice, so it is
  // drawn the way the shaded regions are — dashed, light, and clearly not a
  // painted line — rather than as a route, which would mean somebody skated it.
  //
  // Drawn from the centre of the goal line to centre ice. This is HALF of the line
  // the caption describes: the diagram shows the attacking half only, and the
  // caption says the full line runs net to net.
  zones: [
    {
      points: ['goal-line', 'centre-ice'],
      label: 'the royal road',
      fill: 'none',
    },
  ],

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: GOALIE },
    // labelHint (W641): level with him, out to the left along the boards, no leader. Unhinted
    // at the floor size the placer put the words on the circle's arc with a leader along it.
    { id: 'F', pos: 'F', at: HALF_WALL, label: 'the passer', labelHint: [-15, -1] },
    // "your first scan is the far side of the slot — the backdoor (the far post,
    // behind the defence) and the weak-side dot." The backdoor is not drawn: a
    // route to the far post runs across the goal mouth, which this notation will
    // not draw through. The weak-side dot is the other half of the same sentence.
    { id: 'F', pos: 'F', at: { at: 'faceoff-dot:left', dy: 4 }, label: 'weak-side dot' },
  ],

  routes: [
    // Finishes six feet short of the receiver's glyph, not on it.
    { from: HALF_WALL, to: { at: 'faceoff-dot:left', dy: 10 }, kind: 'pass' },
  ],

  puck: { at: 'half-wall:right', dy: -3.5 },
};

// ---------------------------------------------------------------------------
// 3 and 4 — The five-man shape, and the same shift one pass later (section 3)
//
// These are a pair, and they exist as a pair because "Rotation: the triangle
// moves, the shape does not" is movement over time. One frame cannot say it.
// ---------------------------------------------------------------------------

// Where the old carrier ends up after rotating up off the wall. Expressed as an
// offset from the half-wall he came from — eight feet up-ice and five feet in off
// the half-wall — because that is what "rotates up" means relative to where he
// was, and the vocabulary has no name for the spot. ASSUMES half-wall.y = 38.5
// (site/src/data/rink.json), which leaves him 9 ft off the dasher.
//
// This read "five feet off the boards", which was true only while half-wall.y was
// 33 and the half-wall was itself 9.5 ft off the dasher; the offset has always
// been measured from the half-wall, not from the boards, and the two stopped
// being interchangeable when half-wall moved onto the wall.
// ⚠️ AND THAT CORRECTION REACHED THIS COMMENT AND STOPPED. `oz-rotation-one-pass-later`'s
// `describe` still read "five feet off the boards" on 11 September 2026 — the string a
// screen reader is served, via `describe + " " + caption` (rink.mjs `longDesc`). Fixed
// there too: it now says five feet inside the half-wall and nine feet off the boards,
// which is (61, 33.5) against a dasher at 42.5. Same shape of defect as WALKED_TO's
// below and found in the same pass: if you correct a number here, grep the `describe`.
const ROTATED_UP = { at: 'half-wall:right', dx: -8, dy: -5 };   // (61, 33.5)

// The high forward. Section 3: "higher in the zone, toward the top of the circles
// or the point"; the non-negotiable is that at least one forward is in or
// attacking the home-plate area, and (54, 8) is inside it.
const HIGH_F = { at: 'top-of-circle:right', dy: -14 };          // (54, 8)

// The forward below the puck — "deeper toward the goal line than the puck
// carrier". Set two feet deeper and three feet off the corner node. (84, 31)
//
// The reason recorded here was that at the bare node the glyph "rendered shoulder
// to shoulder with the half-wall carrier ... two players side by side on the wall
// rather than one below the other", and that was a statement about half-wall.y =
// 33: the corner node is y 34, so the two sat within a foot of each other and read
// as level. At 38.5 the corner node is already 4.5 ft below the half-wall and 13.8
// ft from it, so the shape reads as one below the other without this offset. The
// dy: -3 is now buying depth separation it no longer has to buy. Left in place —
// changing it moves a glyph — but do not re-derive it from the stale reason.
const DEEP_CORNER = { at: 'corner:right', dx: 2, dy: -3 };

const fiveManShape = {
  id: 'oz-five-man-shape',
  title: 'Five attackers, puck on the half-wall',
  owner: 'content/systems/offensive_zone_play.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,
  numbered: true,

  caption:
    // CAPTION LENGTH, 15 Sep 2026: 167 words before. ⚠️ It also ended "the next diagram
    // is this same shift one pass later" -- DEIXIS, which the style guide forbids in a
    // caption outright. The two numbered routes are what the picture already says is
    // about to happen, and `describe` walks them; the paired diagram names its own
    // situation now rather than being pointed at. The cardinal-rule hedge and the
    // home-plate non-negotiable are kept: both qualify what this picture DRAWS.
    'The five-player offensive-zone shape with the puck on the strong-side half-wall: one ' +
    'forward below in the corner, one above at the top of the circles, both defencemen on ' +
    'the blue line. That below-level-above attack triangle is a default, not a law of ' +
    'hockey — overload, a five-player rotation and a 1-3-1 are real alternatives, so ' +
    // W602 (21 Nov 2026), caption-echo cut: the home-plate sentence; the host's bold "The one
    // non-negotiable" paragraph after the paired diagram and its Never: facts line say it.
    'find out which one your team plays. Defenders other than the goalie are not drawn.',

  describe:
    'The attacking half of the rink, the opposition net at the right. Five own players. F1 has the puck on ' +
    'the strong-side half-wall. F2 is below them in the strong-side corner, nearer the goal line. ' +
    'F3 is above them and toward the middle, at the top of the circles and inside the home-plate ' +
    'area. Two defencemen stand on the offensive blue line, one each side. The opposing ' +
    'goalie is in the crease; no other defenders are drawn. Two numbered routes: one, the ' +
    'pass from the half-wall down to the corner, finishing short of F2; two, F1 rotating up off ' +
    'the wall. F3 has no route, because the high player holds.',

  players: [
    // F-numbers are roles set by order of arrival, and the pair of diagrams turns
    // on their being reassigned. Here F1 is on the puck; after the pass below, the
    // section says in terms "the corner player is now F1".
    //
    // ON "LEVEL WITH THE PUCK". The section's three slots are "one below the puck,
    // one level with it, one above it", and it describes the level player as being
    // "in the inside lane rather than flat on the boards". There are three forwards
    // and one of them is carrying, so the carrier occupies one of the three slots —
    // and the section's own rotation bullet settles which, by calling the arriving
    // corner player "F1 (below/level)" and the half-wall man "the old carrier". So
    // the carrier is drawn on the wall and the caption does not claim he is the
    // inside-lane support player, because he is not; that description belongs to
    // the level player on the frames where somebody else has the puck.
    // labelHint (W641): left of F1 along the boards, leader to him. SG165's [1.5, -11] (under
    // F1, clear of route tag 2) is refused at the floor size: the label meets the tags and routes.
    { id: 'F1', pos: 'F', at: HALF_WALL,     label: 'the carrier', labelHint: [-22, 0] },
    { id: 'F2', pos: 'F', at: DEEP_CORNER,   label: 'below the puck' },
    { id: 'F3', pos: 'F', at: HIGH_F,        label: 'above the puck' },
    { id: 'D',  pos: 'D', at: 'point:right', label: 'holds the line' },
    { id: 'D',  pos: 'D', at: 'point:left',  label: 'holds the line' },
    { id: 'G',  team: 'opp', pos: 'G', at: GOALIE },
  ],

  routes: [
    // 1 — "Puck goes from the half-wall down to the corner". Stops six feet short
    //     of F2's glyph.
    { from: HALF_WALL, to: { at: 'corner:right', dx: -4, dy: -2 }, kind: 'pass' },
    // 2 — "the old carrier rotates up".
    { from: HALF_WALL, to: ROTATED_UP, kind: 'skate' },
  ],

  // On the boards side of the carrier, not the ice side: the ice side is where
  // route 2's badge lands, and the two were drawn on top of each other.
  puck: { at: 'half-wall:right', dx: 1, dy: 3.5 },
};

const afterRotation = {
  id: 'oz-rotation-one-pass-later',
  title: 'Offensive-zone rotation, one pass later',
  owner: 'content/systems/offensive_zone_play.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,

  caption:
    // CAPTION LENGTH, 15 Sep 2026: 144 words before, opening "The same five players one
    // pass later" -- deixis with no situation named, which a borrowing document could not
    // resolve. The situation is named instead. The cardinal-rule hedge stays.
    'The same offensive-zone shift one pass later, the puck now in the strong-side corner: ' +
    'the triangle has moved but the shape has not. F-numbers are roles set by order of ' +
    'arrival, not people, so the corner player is now F1, the old carrier has rotated up ' +
    'off the wall to F2, and the high forward holds as F3. One default structure, not a ' +
    'law of hockey. No routes are drawn: this frame is the result, not the movement.',

  describe:
    'The attacking half of the rink, the opposition net at the right, one pass after the previous diagram. ' +
    'F1 now has the puck in the strong-side corner — this is the player who was labelled F2 a ' +
    'moment ago. F2 is the player who was carrying on the half-wall, now eight feet up-ice of it ' +
    'and five feet inside it, nine feet off the boards. F3 is unchanged at the top of the ' +
    'circles, inside the ' +
    'home-plate area. The two defencemen are unchanged on the blue line. The goalie is in ' +
    'the crease. No routes are drawn.',

  players: [
    { id: 'F1', pos: 'F', at: DEEP_CORNER,   label: 'now on the puck' },
    { id: 'F2', pos: 'F', at: ROTATED_UP,    label: 'rotated up' },
    { id: 'F3', pos: 'F', at: HIGH_F,        label: 'has not moved' },
    { id: 'D',  pos: 'D', at: 'point:right', label: 'holds the line' },
    { id: 'D',  pos: 'D', at: 'point:left',  label: 'holds the line' },
    { id: 'G',  team: 'opp', pos: 'G', at: GOALIE },
  ],

  puck: { at: 'corner:right', dx: -1, dy: -5 },
};

// ---------------------------------------------------------------------------
// 5 — The four options from the half-wall (section 7)
//
// UNNUMBERED, ON PURPOSE. These are four alternatives and exactly one of them
// happens. In this notation a numbered badge means "this came first", so
// numbering them would assert a sequence the section does not have — its own
// framing is "Know all four before the puck arrives, and know which is on."
// The caption carries that in words instead.
// ---------------------------------------------------------------------------

// The seam receiver: the weak side of the high slot. He is up-ice of the puck,
// which keeps this frame's frozen shape the same below/level/above triangle as
// the shape diagrams, and he is across the centre line, which is what makes
// option 3 the royal road pass the section calls it. (65, -10)
const SEAM_TARGET = { at: 'high-slot', dx: -4, dy: -10 };

const halfWallOptions = {
  id: 'oz-half-wall-options',
  title: 'Options from the half-wall',
  owner: 'content/systems/offensive_zone_play.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,

  caption:
    // CAPTION LENGTH, 15 Sep 2026: 181 words before. ⚠️ AND A COLLISION WITH ITS HOSTS.
    // It read "deliberately unnumbered, because this is a menu and not a sequence ...
    // nothing in the picture says which comes first" -- but BOTH hosts present these four
    // as an ORDERED list within two lines of the marker: offensive_zone_play.md numbers
    // them 1-4, and risk_management.md ranks them in a `Priority:` facts line. Read aloud,
    // "not a sequence" lands on top of a sequence. The fact about the PICTURE (no numbers
    // on the routes, because only one happens) is true and kept; the editorial gloss that
    // reached past the picture and contradicted the page is gone. The per-option reads are
    // the numbered list itself and belong to it.
    'The four options from the strong-side half-wall on one frame: low to the corner or ' +
    'behind the net, high to the point, the seam across the middle, or taking it yourself ' +
    'off the wall to the inside. The routes carry no numbers, because only one of them ' +
    'happens and which one is a read. The failure is arriving on the wall with only one in ' +
    'mind. Expect the seam to be defended and to open only briefly.',

  describe:
    'The attacking half of the rink, the opposition net at the right. A forward has the puck on the ' +
    'strong-side half-wall. Four routes leave them and none is numbered. A dashed pass runs down ' +
    'and back to a teammate deep in the strong-side corner. A second dashed pass runs up the ice ' +
    'to a defenceman at the strong-side point. A third dashed pass runs across the zone, crossing ' +
    'the centre line of the ice, to a forward on the weak side of the high slot. And a wavy ' +
    'carrying route cuts off the wall toward the middle of the ice, inside the home-plate area. ' +
    'A second defenceman is on the blue line on the weak side, and the goalie is in the ' +
    'crease. No opposition skaters are drawn.',

  players: [
    { id: 'F1', pos: 'F', at: HALF_WALL,     label: 'the carrier' },
    // LABEL "low", NOT "low — the corner" (W641). At the floor size no slot for the longer label
    // clears the two routes that box F2 in (the pass into the corner above, the carry below-left)
    // and the corner boards; it fell to the grid sweep 28 ft away, nearer the D than F2. "Low" is
    // the section's own name for the option ("1. **Low — to the corner or behind the net.**",
    // offensive_zone_play.md:788) and the pass route still ends in the corner; the caption says
    // "low to the corner or behind the net". It now sits just under F2, no leader.
    { id: 'F2', pos: 'F', at: DEEP_CORNER,   label: 'low' },
    // SG165 labelHint: under F3, half a foot higher so the words clear the faceoff dot.
    { id: 'F3', pos: 'F', at: SEAM_TARGET,   label: 'the seam', labelHint: [0, -10.3] },
    // W611 labelHint (21 Nov 2026): "high — the point" was drawn across the blue line. W641: at the
    // floor size [12, -6] is refused and the label fell back across the line; [19, -12] sits it inside
    // the zone, below-right of the D on a leader, with a clear gap under "the carrier".
    { id: 'D',  pos: 'D', at: 'point:right', label: 'high — the point', labelHint: [19, -12], labelWrap: false },
    { id: 'D',  pos: 'D', at: 'point:left' },
    { id: 'G',  team: 'opp', pos: 'G', at: GOALIE },
  ],

  routes: [
    // Low — "to the corner or behind the net. The safe continuation."
    { from: HALF_WALL, to: { at: 'corner:right', dx: -4, dy: -2 }, kind: 'pass' },
    // High — "to the point. The low-to-high shot generator."
    { from: HALF_WALL, to: { at: 'point:right', dx: 6, dy: 4 }, kind: 'pass' },
    // Middle — "the seam pass into the slot or the backdoor. The royal road pass."
    // Crosses the centre line of the ice and stops six feet short of the receiver.
    { from: HALF_WALL, to: { at: 'high-slot', dx: -3, dy: -4 }, kind: 'pass' },
    // Yourself — "drive the net or cut to the middle. Attack the inside off the
    // wall." Drawn as the cut to the middle rather than the net drive: a route to
    // the net front from here finishes in the goal mouth, which this notation will
    // not draw through. It ends inside the home-plate area.
    { from: HALF_WALL, to: { at: 'faceoff-dot:right', dx: 6, dy: -8 }, kind: 'carry' },
  ],

  puck: { at: 'half-wall:right', dx: 1, dy: 3.5 },
};

// ---------------------------------------------------------------------------
// 6 — Low-to-high, with everyone's job named (section 5)
//
// Numbered, because section 5 numbers it: "The sequence, with everyone's job
// named: 1. The passer... 2. The defenceman... " The order is the content.
// ---------------------------------------------------------------------------

// Where the defenceman shoots from, after walking. Section 5 (:393): "walks the
// puck toward the middle before shooting" — and that sentence is the whole of what
// the owner commits to. Fourteen feet in along the blue line: `point:right` is
// (25, 20) and `centre-point` is (25, 0) — both as on disk in site/src/data/rink.json
// IN THIS WORKING TREE — so dy 6 lands at (25, 6) and the drawn walk is 14 ft,
// entirely lateral at x 25.
//
// ⚠️ THE FOURTEEN IS ILLUSTRATIVE AND IS NOT A MEASUREMENT — the same status
// shooting.mjs's STEPPED_TO records for its own ten. NOTHING in this document fixes
// a distance for the walk: section 5 gives none, and section 11 (:980) deliberately
// refuses to — "How far is feel rather than a measurement — go until the blocker has
// to move, which is usually a step or two." The caption states no distance either,
// which is right and stays that way.
// ⚠️ THIS COMMENT USED TO CALL THE FOURTEEN "the section's 'two or three strides
// toward the middle'". That phrase is in NO content document — check_diagram_quotes
// reports it unfound. Bare "two or three strides" DOES survive, at :1056 of this
// document and in forechecking_systems.md, but both are about arriving on a check and
// neither is this walk. Re-grep before trusting any attribution here.
// ⚠️ AND THE `describe` SAID TEN, which is what this note was written about and did
// not reach. A screen reader is served `describe + " " + caption` (rink.mjs
// `longDesc`), so a blind reader was given a different picture from the drawn one.
// It now names the direction and the endpoint and no distance at all.
//
// The dy is co-constrained and is not free: route 4's lane runs from here to
// (76, -0.5) and passes 6.79 ft from HIGH_SLOT_SUPPORT's centre at (63, 8) — 2.9 ft
// of daylight past a forward's 3.875 ft of ink. Moving this dy moves that clearance.
const WALKED_TO = { at: 'centre-point', dy: 6 };                // (25, 6)

// The high-slot support. Section 5: "One forward supports in the high slot,
// giving the defenceman a second option and forming a triangle with the point."
// Held eight feet to the strong side of the centre line so the shot lane does not
// run through him — at dead centre the drawn shot passed within a foot of his
// glyph, which reads as a shot into a teammate. (63, 8)
const HIGH_SLOT_SUPPORT = { at: 'high-slot', dx: -6, dy: 8 };

const lowToHigh = {
  id: 'oz-low-to-high',
  title: 'The low-to-high play',
  owner: 'content/systems/offensive_zone_play.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,
  numbered: true,

  caption:
    // CAPTION LENGTH, 15 Sep 2026: 235 words before. The five-step walk-through and the
    // standing positions are the section's own numbered list, two lines below the marker,
    // and `describe` reads every route for a screen reader. ⚠️ THE STRENGTH-STATE SCOPE IS
    // KEPT IN FULL. The style guide's caption census names a dropped strength-state scope
    // as a measured caption defect, and this is the corpus's live instance of it: the
    // point-shot caution is EVEN-STRENGTH ONLY, and shedding that half turns it into an
    // argument against a power-play point shot, which McCurdy's own power-play map refutes.
    // ⚠️ THE GLYPH GOES LAST, and the net-front condition and "the shot-blockers are not drawn"
    // sit BEFORE it, for the reason `royalRoad` above records: captionNodes() in
    // site/src/plugins/remark-corpus.mjs ambers everything from the first glyph to the END of the
    // caption, so picture-description placed after it renders as a warning. A first version of
    // this shortened caption put the glyph in front of the whole tail and did exactly that.
    // ⚠️ AND THE CLAUSE MUST KEEP ITS CONCLUSION. "...puts roughly the whole zone at or above it"
    // on its own states a fact and draws no conclusion; the conclusion is the clause's whole point,
    // and the caption is voiced alone with a break either side.
    'Low-to-high, numbered in order: the puck from the half-wall up to the point (1); the ' +
    'passer supports toward the strong-side hash marks (2); the defenceman walks it toward ' +
    // W602 (21 Nov 2026), caption-echo cut: "which changes the angle and often opens a lane";
    // the host's numbered item 2 above the marker gives the reason in full.
    'the middle before releasing (3); the ' +
    'shot goes low through the screen (4). The play is only worth doing when the net front ' +
    'is occupied. The shot-blockers this play is trying to beat are not drawn. ' +
    '⚠️ At even strength a point shot is among the ' +
    'lowest-percentage and most-blocked shots on the ice — but that caution is an ' +
    'even-strength one, and on the power play the same map puts roughly the whole zone at ' +
    'or above it, so it is no argument against a point shot there.',

  describe:
    'The attacking half of the rink, the opposition net at the right. Four numbered routes. One: a dashed ' +
    'pass from a forward on the strong-side half-wall up the ice to a defenceman at the ' +
    'strong-side point. Two: the same forward then skates in off the wall toward the hash marks ' +
    'on the inside edge of the strong-side faceoff circle. Three: the defenceman carries the ' +
    'puck in along the blue line, stopping short of the middle of the ice. Four: from there a shot, ' +
    'drawn as a double line, runs down the ice and finishes short of the net, passing to the ' +
    'weak side of a forward who is standing at the net front, eight feet out from the goal line ' +
    'and just outside the strong-side post. ' +
    'A second forward stands in the high slot on the strong side. The weak-side defenceman ' +
    'stays on the blue line. The goalie is in the crease; no other defenders are drawn.',

  players: [
    // W641 (1 Dec 2026), at the floor size. LABEL "supports", NOT "passes, then supports":
    // route 1 (the pass) runs out of F1 along the wall, so his label has to sit left of x 52 on
    // the boards, and there the 21-character label reaches back over the blue line and lies
    // as near the strong-side D as F1 (the placer refuses every such slot; the fallback read
    // as the D's). "supports" is the section's own bolded word ("feeds the point and then
    // **supports**", offensive_zone_play.md:468); route 1 still shows the pass, and the
    // caption's (2) still says "the passer supports". labelHint: left along the boards,
    // leader to F1, clear of the pass route.
    { id: 'F1', pos: 'F', at: HALF_WALL,           label: 'supports', labelHint: [-24.5, 0], labelWrap: false },
    // labelHint (W641): two lines above and right of him, clear of route 2's end; leaderless.
    { id: 'F2', pos: 'F', at: NET_FRONT,           label: 'screen and tip', labelHint: [4, 9], labelWrap: true },
    // labelHint (W641): two lines below him, under the shot route and left of its head.
    { id: 'F3', pos: 'F', at: HIGH_SLOT_SUPPORT,   label: 'high-slot option', labelHint: [-5, -16], labelWrap: true },
    // labelHint (W641): two lines inside the zone, right of route 3 and its tag, between the pass's end and
    // the shot. The old [-9, 9] slot (above-left, in the neutral zone) is still legal, but a
    // wrapped block there keeps every other label two line heights away, which left F1's label
    // no room on the boards.
    { id: 'D',  pos: 'D', at: 'point:right',       label: 'walks, then shoots', labelHint: [18, -4], labelWrap: true },
    { id: 'D',  pos: 'D', at: 'point:left',        label: 'reads the rebound' },
    { id: 'G',  team: 'opp', pos: 'G', at: GOALIE },
  ],

  routes: [
    // 1 — the low-to-high pass, finishing seven feet short of the point man.
    { from: HALF_WALL, to: { at: 'point:right', dx: 6, dy: 4 }, kind: 'pass' },
    // 2 — the passer supports "toward the strong-side hash marks". The hash marks
    //     on the inside edge of the strong-side circle are at (69 +- 2.8, 7);
    //     this finishes just short of them.
    { from: HALF_WALL, to: { at: 'faceoff-dot:right', dy: -9 }, kind: 'skate' },
    // 3 — "walks the puck toward the middle". Skating with control of the puck,
    //     which is the key's long wave, not the row of bars — the bars are lateral
    //     crossovers and would be a different claim.
    { from: 'point:right', to: WALKED_TO, kind: 'carry' },
    // 4 — the shot. Stops thirteen feet short of the goal line, so it neither
    //     enters the crease nor runs into the goaltender's or the screener's
    //     glyph: its head at (76, -0.5) is 8.2 ft from the screener's centre at
    //     (81, 6) and 11.0 ft from the goaltender's at (87, 0). Extended, its line
    //     crosses the goal line at y -2.16 — 0.84 ft inside the far post.
    //     ⚠️ THIS COMMENT SAID "two feet inside the far post". It was never two:
    //     the line runs (25, 6) to (76, -0.5), so at x 89 it is at y -2.16 against
    //     a post at y -3. Recomputed, not adjusted — the route is unchanged.
    { from: WALKED_TO, to: { at: 'net-front', dx: -8, dy: -0.5 }, kind: 'shot' },
  ],

  puck: { at: 'half-wall:right', dx: 1, dy: 3.5 },
};

// ---------------------------------------------------------------------------
// 7 — Where the screener actually stands (section 6)
// ---------------------------------------------------------------------------

const netFrontScreen = {
  id: 'oz-net-front-screen',
  title: 'Net-front screen position',
  owner: 'content/systems/offensive_zone_play.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,

  caption:
    // ✂️ W306 (12 November 2026), 1,151 -> 917 chars: CUT the CARHA 66(b) limb (no standing in
    // the crease unless the puck is in the crease area, no goal if you do, no incidental-contact
    // allowance) and its "CARHA governs CARHA-affiliated leagues only" scope, after both hosts
    // were made to voice them (rendered after the W306 rebuild; caption chunk -> limb chunk):
    //   - offensive_zone_play.md 030 -> 030: a new paragraph directly after the marker voices the
    //     standing bar, the lost goal, "writes no incidental-contact allowance" and the CARHA scope.
    //   - center.md 029 -> 030: a new sentence in "Stand clear of the red line" voices the standing
    //     bar, the lost goal and the scope, and its "Play the rebound" paragraph voices "Hockey
    //     Canada, USA Hockey and CARHA write no rebound exception at all".
    // "Other rec leagues may be stricter still" became "A rec league may be stricter still", since
    // "Other" pointed at CARHA. The ⚠️ sentence is unchanged word for word.
    // LEFT WHOLE (W306, 12 November 2026): the rest. The position and eyes-to-puck line, the
    // drawn-depth disclosure, the ⚠️ sentence and the rec-league line are kept by method. Of the
    // rule limbs, the crease geometry is voiced by
    // offensive_zone_play.md at chunk 029 (before the caption's 030), not at 030 or 031, and by center.md at
    // neither 029 nor 030. REFEREE_JUDGEMENT, "normally legal ... so do it constantly" and the USA
    // Hockey 625(b) / IIHF 69.1 zone cost are voiced by offensive_zone_play.md at neither 030 nor
    // 031 and by center.md at neither 029 nor 030 (center.md voices the IIHF neutral-zone draw
    // for a player who does not leave the crease at 031).
    // ✂️ W293 (12 November 2026), 1,484 -> 1,151 chars: CREASE_LINE_IS_THE_CREASE is no longer
    // imported here. Its first clause, "the crease line at its edge", is kept as literal text so
    // the ⚠️ sentence is word for word what it was. The rest (USA Hockey, Hockey Canada and CARHA
    // count the line as crease, so does IIHF 1.7, but the IIHF's own table allows the goal on
    // the line; off the line works under every book) was cut because both hosts now voice it
    // next to the marker: offensive_zone_play.md in the "Position" bullet directly above the
    // marker (rendered chunk 029, caption chunk 030), and center.md in the "Stand clear of the
    // red line" paragraph directly below it (same chunk as the caption, 030). Everything else
    // below still has a host that does not voice it nearby, so it stays.
    // TRIMMED AGAIN 24 October 2026 (1,496 chars), wording only: re-rendered both hosts and every
    // limb below still has a host that does not voice it beside the marker (OZP voices neither the
    // book-by-book crease line nor CARHA's no-incidental-contact point; center.md voices neither the
    // crease geometry nor REFEREE_JUDGEMENT), so nothing could go. Do not try again without a
    // host change.
    // SHORTENED 22 October 2026 (2,617 chars; owner: shorter is better). Host trace, rendered
    // with md_to_speech for both hosts (offensive_zone_play.md "Screening", center.md "Keep your
    // body out of the crease"):
    //  - KEPT: where to stand and the eyes-to-puck line; the drawn-depth disclosure (the marker
    //    is drawn at 9.5 ft, see the comment on the screener below -- do not tidy it away); the
    //    crease geometry (center.md does not voice it); the permissive half, "normally legal"
    //    (dropping it teaches the rule as stricter than it is); REFEREE_JUDGEMENT (neither host
    //    voices it); the whole amber run -- instruction, CREASE_LINE_IS_THE_CREASE, USA Hockey
    //    625(b) / IIHF 69.1 zone cost, CARHA 66(b) and its scope (center.md never voices CARHA's
    //    standing bar, offensive_zone_play.md only far below).
    //  - DROPPED: TABLES_ALLOW_OUTSIDE and its "appendix table rather than rule text"
    //    disclosure. Both hosts voice the table answer in the facts block of the same section,
    //    immediately before the marker (offensive_zone_play.md 5C/5E; center.md Table 14, 5C/5E).
    //    The constant itself is untouched in rule69_clauses.mjs; it currently has no importer.
    //    The clause-by-clause Rule 69 working had already been cut on 18 September 2026 for
    //    stating an absolute ("every clause ... names the crease") that 69.1's text does not
    //    support; do not bring it back.
    //  - Re-verified this session, flattened: carha_2026.txt:3102-3105 66(b) (the 2026 book, per the owner ruling; identical in the 2020 carha.txt) "Unless the puck is in the goal
    //    crease area, a player of the attacking side may not stand in the goal crease. If the
    //    puck should enter the net while such conditions prevail, the goal shall not be
    //    allowed."; usah.txt 625(b) neutral-zone face-off for an attacking player in the crease;
    //    iihf_rules_2026-27.txt 69.1 "the Referee has the possibility to stop the game" for a
    //    neutral-zone face-off.
    // ⚠️ NEGATION SEAMS kept closed: the crease geometry is stated positively (no "not the
    // half-width" for a negation to carry from), and CARHA's scope is its own sentence.
    // ✂️ W467 (18 November 2026), 180 -> under 150 words. Host trace rendered this session
    // (offensive_zone_play.md caption chunk 030, center.md caption chunk 030):
    //  - CUT "just outside the blue paint" from the opening (the closing instruction says it),
    //    "take the depth from the words" (the drawn-depth disclosure keeps its "only because"),
    //    and the crease-geometry sentence: its depth limb now rides on the position as its
    //    reason ("about eight feet out ... because the crease is six feet deep"), matching the
    //    host's "six to eight ... live at the far end"; "eight wide" and "three feet out is
    //    inside the paint" were cut (offensive_zone_play.md voices both at chunk 029).
    //  - MOVED the USA Hockey 625(b) / IIHF 69.1 price and the rec-league line BEFORE the glyph,
    //    so the amber run is the instruction alone. Same words, same "a foot in the paint".
    //  - NEGATION SEAM closed: "not from the goalie to the net" now ends its sentence, so the
    //    negation cannot carry onto "slide with the point man".
    //  - KEPT, because neither host voices them beside the marker: REFEREE_JUDGEMENT (in neither
    //    document at all), the crease depth (center.md voices it at neither 029 nor 030), the
    //    625(b) / 69.1 zone cost (OZP voices neither at 029-031; center.md voices only
    //    "625(b) relieves position" at 029 and the IIHF neutral-zone draw at 031), "normally legal" (its
    //    permissive half), and the find-out line.
    'Stand inside the dots, about eight feet off the goal line, because the crease is six ' +
    "feet deep. Get on the line from the goalie's eyes to the puck, not from the goalie to the " +
    'net. Slide as the point man walks the line. The marker is drawn at nine and a half feet ' +
    'only because it is wider than a player. A screen from outside the crease without contact is normally legal ' +
    'under NHL and IIHF rules, so do it constantly, and ' +
    REFEREE_JUDGEMENT +
    ' Under USA Hockey 625(b) and IIHF 69.1 a foot in the paint can cost you the ' +
    "zone as well as the goal. A rec league may be stricter; read your league's rule." +
    // ⚠️ THE GLYPH IS DELIBERATE: `remark-corpus.mjs` promotes everything after the first ⚠️
    // into the amber `.warn-inline` run, and `_diagram_caption_is_important` (md_to_speech.py)
    // voices "Important." on both hosts. The run is the instruction and nothing else.
    ' ⚠️ Keep your feet out of the blue paint, and off the crease line at its edge.',

  describe:
    'The attacking half of the rink, the opposition net at the right. A defenceman has the puck at the ' +
    'strong-side point, wide, eight feet toward the boards of the point itself. A forward stands ' +
    'at the net front, nine and a half feet out from the goal line and clear of the shaded goal ' +
    'crease, offset to the puck side of the middle of the net so that they sit on the straight ' +
    "line between the goalie's position and the puck rather than in front of the net. The " +
    'goalie is in the crease. A shot, drawn as a double line, runs from the point and ' +
    'finishes short of the screener; extended, it would pass through them and arrive inside the ' +
    'far post. No other players are drawn.',

  players: [
    // The point man wide, eight feet toward the boards of the point node. Wide on
    // purpose: the whole teaching is that the eyes-to-puck line is not the
    // goalie-to-net line, and the width of the puck is what opens the gap between
    // them. At the point node itself the two lines are barely two feet apart at
    // the screener and the picture asserted nothing. (25, 28)
    { id: 'D', pos: 'D', at: { at: 'point:right', dy: 8 }, label: 'the shooter' },
    // On the straight line from the goaltender at (87, 0) to the puck at
    // (29, 24) — which passes through (79.5, 3.10), so this sits 0.1 ft off it.
    // Being ON that line is the whole teaching of section 6, and the offset from
    // the middle of the net is the point.
    //
    // ⚠️ THIS WAS dx -8, i.e. (81, 3), AND IT DREW THE SCREENER'S BODY IN THE
    // PAINT. Measured off the BUILT SVG (site/public/diagrams/oz-net-front-screen.svg),
    // crease path "M 89 -4 L 84.5 -4 A 6 6 0 0 0 84.5 4 L 89 4 Z", arc struck
    // from (88.972, 0) at r 6: the nearest boundary to (81, 3) is 2.518 ft, so
    // 0.38 ft of the 2.9 ft body and 0.76 ft of the outlined body were inside it,
    // and the halo erased about a third of the crease arc's red line. In the
    // diagram whose caption says "Note the crease as it is drawn".
    //
    // ⚠️ AND THE DOCUMENT'S FIGURE AND THIS PICTURE CANNOT BOTH BE HONOURED —
    // stated rather than quietly split. offensive_zone_play.md:437 says "roughly
    // six to eight feet out from the goal line". The goaltender-to-puck line is
    // shallow near the net by construction — it is why the shooter above is drawn
    // wide, and the comment on him says the two lines are barely two feet apart at
    // the point node itself. ⚠️ That is THIS FILE's observation, not a sentence in
    // offensive_zone_play.md; the document says only that you stand between the
    // goaltender's eyes and the puck. So at
    // 8 ft out — x 81 — the line from (87, 0) to the puck at (29, 24) passes
    // through y 2.48, where the nearest crease boundary is 2.349 ft and 0.55 ft of
    // the 2.9 ft body is inside the paint. Widening the point man does not rescue
    // it. His triangle reaches 4.06 ft to the boards side of its centroid (r 3.6
    // circumradius plus the round-joined 0.8 stroke), so against an inner boards
    // ink edge of about 42.25 the centroid cannot pass y 38, which puts the puck
    // at (29, 34) — and the line then reaches only y 3.52 at x 81, where 0.19 ft
    // of body is STILL inside. There is no position at six to eight feet out, on
    // the eyes-to-puck line, that a glyph of this size clears the crease from.
    // Moving the goaltender does not help either: deeper flattens the line
    // further, and a goaltender ON the goal line reaches only y 3.2.
    //
    // So the DEPTH gives way and the LINE is kept, because the line is what this
    // diagram exists to show and the depth is stated in words in the caption
    // anyway. At (79.5, 3) — nine and a half feet out — the nearest boundary is
    // 3.936 ft: 1.04 ft of body daylight, 0.66 ft of outlined body, 0.06 ft of
    // halo daylight, so the arc renders whole. ⚠️ THE CAPTION AND `describe` BOTH
    // SAY SO IN TERMS; do not "tidy" that disclosure away, and do not restate the
    // drawn depth as the coaching figure.
    //
    // ASSUMES, and dies if any of them moves: site/src/data/rink.json AS ON DISK
    // IN THIS WORKING TREE — goal-line = (89, 0), crease = (86, 0), point = (25,
    // 20), goal.crease_width 8, crease_depth 6, crease_arc_radius 6 — and
    // rink.mjs's glyph radius 2.9 with its 0.75 outline and 1.95 halo strokes.
    // (79.5, 3)
    // ⚠️ LABEL: "outside the paint", NOT "edge of the paint". The edge of the paint IS the
    // crease line, and the caption says so ("off the crease line at its edge"; the
    // book-by-book count it once imported from CREASE_LINE_IS_THE_CREASE is now voiced by
    // both hosts, W293): "outside the paint" means clear of the line too, not standing on it. The caption
    // says "just outside the blue paint"; the label said stand on the one line the diagram
    // exists to keep you off. The glyph is unmoved at (79.5, 3), 3.936 ft clear of the
    // nearest crease boundary, so this is the words and not the position.
    // labelHint (W641): two lines above and right of him, short leader. Unhinted at the floor
    // size the one-line label sat under him, along the top of the weak-side circle, beside the G.
    { id: 'F', pos: 'F', at: { at: 'goal-line', dx: -9.5, dy: 3 }, label: 'outside the paint', labelHint: [5, 10], labelWrap: true },
    { id: 'G', team: 'opp', pos: 'G', at: GOALIE },
  ],

  routes: [
    // Stops six feet short of the screener. Extended, the line arrives inside the
    // far post — which is what a shot through a screen is for.
    //
    // ⚠️ RE-AIMED WHEN THE SCREENER MOVED. It ended at (75, 4) aiming at a screener
    // at (81, 3); with the screener at (79.5, 3) that head sat 4.6 ft off him and
    // the six feet the comment claims had gone. (73.5, 4.75) is on the same line
    // out of the point to within 0.03 ft — the exact point is (73.5, 4.72) — so
    // the extension is unchanged to within 0.04 ft at the goal line: it passes
    // 1.02 ft from the screener's centre, well inside his 2.9 ft body, and crosses
    // the goal line at y -2.68 against y -2.72 before, either way inside the far
    // post at y -3. The head is now 6.25 ft from the screener.
    { from: { at: 'point:right', dy: 8 }, to: { at: 'goal-line', dx: -15.5, dy: 4.75 }, kind: 'shot' },
  ],

  puck: { at: 'point:right', dx: 4, dy: 4 },
};

// ---------------------------------------------------------------------------
// 8 — Behind the net as an attacking position (section 8)
//
// UNNUMBERED for the same reason as the half-wall fan: these are alternatives.
// Two of the section's five are missing and the caption says which and why —
// the wrap-around and the bank off the goalie's pads both live in the goal
// mouth, and a route drawn across the goal mouth is one this project's rules
// forbid.
// ---------------------------------------------------------------------------

// Off to one side behind the goal line. Ten feet from the net centre, which is
// seven feet outside the post: from the node itself every route out to the slot
// runs through the crease, and a pass drawn through the blue paint is a pass no
// goaltender would ever allow to arrive.
const BEHIND = { at: 'behind-net', dy: 10 };                    // (94, 10)

const behindTheNet = {
  id: 'oz-behind-the-net',
  title: 'Attacking from behind the net',
  owner: 'content/systems/offensive_zone_play.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,

  caption:
    // CAPTION LENGTH, 15 Sep 2026: 253 words before. The account of the three options NOT
    // drawn (wrap-around, bank, walkout) went: all three are listed in the owning section's
    // prose and its ```facts block, and in center.md's, so a reader loses nothing but the
    // notation's excuse. ⚠️ THE SAFETY LIMB AND THE QUALIFIED 6.73% BOTH STAY, and this
    // diagram is the reason the rule is absolute: it is borrowed by center.md and
    // time_and_space.md, and at NEITHER of those markers does the surrounding prose carry a
    // checking-from-behind caveat. For those two hosts this caption is the only place a
    // listener hears it. Cutting it there is the false-universal failure in its worst form.
    //
    // ⚠️ AND "THE QUALIFIED 6.73%" MEANS THE DENOMINATOR CLAUSE, WHICH WAS CUT ANYWAY.
    // "volunteer-tracked 5-on-5 Passing Project data" leaves 6.73% sounding like a
    // shooting percentage; "counting all attempts rather than shots on goal" is the clause
    // that says what the number is. Its owner gives the standing instruction beside the
    // sibling figure at offensive_zone_play.md §1 -- "carry that qualification wherever you
    // quote the figure" -- and the ```facts line at §"Attacking from behind the net" states
    // it the same way. ⚠️ `grep -rn "6\.73" content/` returns hits in offensive_zone_play.md
    // ONLY, so at the center.md and time_and_space.md markers this caption is the SOLE
    // carrier of the figure and of everything that says what it counts.
    // ✂️ Caption wave, 20 Nov 2026 (808 -> 766 chars), WORDING ONLY. "almost by definition" KEPT
    // (the owner's wording, offensive_zone_play.md; "almost always" read as a frequency claim); the second-route sentence lost its notation note
    // ("alternatives, so neither is numbered"). The 6.73% sentence with every qualifier and the
    // ⚠️ checking-from-behind limb are byte for byte, for the sole-carrier reasons above.
    'Attacking from behind the net, a place to go on purpose rather than one you end up in. The ' +
    'pass out to the slot is the primary play, not the last resort: it crosses the royal road ' +
    'almost by definition and reaches a player already inside home plate. Passes ' +
    'from below the goal line finished at 6.73%, second only to royal road passes — ' +
    'volunteer-tracked Passing Project data, 51,308 shots at 5-on-5, counting all attempts ' +
    'rather than shots on goal. The other arrow is the reverse to the ' +
    'corner to restart the cycle. ⚠️ Nobody ' +
    'can come at you from directly behind here, but that is geometry and not immunity: checking ' +
    'from behind is a penalty anywhere on the playing surface and players do get driven into the ' +
    'goal frame, so keep your head up and know who is arriving.',

  describe:
    'The attacking half of the rink, the opposition net at the right. A forward has the puck behind the ' +
    'goal line, ten feet to one side of the middle of the net. Two unnumbered routes leave them. ' +
    'A dashed pass runs out past the side of the net, clear of the crease, and across the centre ' +
    'line of the ice, finishing short of a forward standing on the weak side of the high slot. ' +
    'A second dashed pass runs back up to a teammate deep in the strong-side corner — the ' +
    'reverse that restarts the cycle. The goalie is in the crease. No defenders are drawn.',

  players: [
    // labelHint (W641 review): left of him, a little above his level, on a leader. The placer's
    // own slot was barely nearer F1 than the G (8.1 against 8.5 ft); this is 6.5 against 9.5.
    // Slots nearer him are refused: the two pass routes leave him there, and a leader to them
    // runs along the goal line.
    { id: 'F1', pos: 'F', at: BEHIND,       label: 'the carrier', labelHint: [-20, 3], labelWrap: false },
    // labelHint (W641): level with F2, out to the left on a leader. Unhinted at the floor size
    // it sat one line above "the carrier" and the two read as one two-line label.
    { id: 'F2', pos: 'F', at: DEEP_CORNER,  label: 'the reverse', labelHint: [-20, 0], labelWrap: false },
    // "Look for the high-slot forward or the backdoor player." The backdoor
    // player is not drawn: a route to the far post crosses the goal mouth.
    { id: 'F3', pos: 'F', at: { at: 'high-slot', dx: -8, dy: -6 }, label: 'high-slot forward' },
    { id: 'G',  team: 'opp', pos: 'G', at: GOALIE },
  ],

  routes: [
    // The pass out to the slot. Traced to clear the crease arc at every point:
    // eight feet up-ice of the goal line it is still more than a foot outside the
    // paint, and it crosses the centre line of the ice inside the slot.
    //
    // The walkout was drawn here and has been cut. It has to leave the same point
    // and finish on the same side of the ice as this pass, so with the bow needed
    // to keep it out of the crease the two lines ran within a foot of each other
    // across the front of the net. Two arrows a reader cannot separate teach less
    // than one arrow they can; the caption says the walkout exists and is not drawn.
    { from: BEHIND, to: { at: 'high-slot', dx: -2, dy: -2 }, kind: 'pass' },
    // The reverse, back out to the corner it came from.
    { from: BEHIND, to: { at: 'corner:right', dx: 1, dy: -8 }, kind: 'pass' },
  ],

  puck: { at: 'behind-net', dx: -2, dy: 7 },
};

// ---------------------------------------------------------------------------
// 9 — Crossing the royal road with your feet (section 2, "How to actually
//     create one")
//
// The section's four habits are a scan order, a lead pass, a carry and a play
// from below the goal line. Three of the four are drawn elsewhere: the seam pass
// is `oz-royal-road`, the pass out from behind the net is `oz-behind-the-net`,
// and the scan order is a sequence of LOOKS, which this notation has no mark for
// — a numbered route means somebody skated or passed, not that somebody looked.
//
// What is left undrawn anywhere in the corpus is the CARRY: "A puck carrier who
// cuts through the middle drags the goalie laterally the same way a pass does.
// Driving from the half-wall into the high slot, or curling out from behind the
// net into the slot, both cross the line." Two routes, one per sentence.
//
// ⚠️ NO PUCK IS DRAWN, and that is the whole reason this frame can hold both.
// They are alternatives starting from two different places, so a puck would have
// to be on one stick or the other and the frame would assert a choice the section
// does not make. The `carry` mark — the key's skate-and-stickhandle wave — already
// says the mover has the puck, so nothing is lost. `oz-home-plate` also draws no
// puck.
//
// ⚠️ NOT A DUPLICATE OF `oz-half-wall-options`' fourth route, and the difference is
// the only thing either picture is about: that one finishes at (75, 14), on the
// STRONG side, and its caption calls it "taking it yourself off the wall to the
// inside". This one finishes across the centre line. Crossing is the claim.
// ---------------------------------------------------------------------------

// The drive off the wall finishes on the weak side of the high slot — "the high
// slot runs from the dots up to the tops of the circles" (section 1), so x 54-69,
// and y -6 is across the road. (63, -6)
const DRIVE_TO = { at: 'high-slot', dx: -6, dy: -6 };

// The curl finishes in the slot — "the area straight out in front of the net,
// between the two faceoff circles" — on the weak side of centre. The slot node is
// (76, 0), which is ON the road, so it is offset across it. (76, -4)
const CURL_TO = { at: 'slot', dy: -4 };

const crossTheRoadYourself = {
  id: 'oz-cross-the-road-yourself',
  owner: 'content/systems/offensive_zone_play.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,
  title: 'Crossing the road yourself',

  caption:
    // CAPTION LENGTH, 15 Sep 2026: 319 words before. The marker sits AFTER the "Carry it
    // across yourself" bullet, so the reversed placement rule holds here and the prose
    // above is the text that describes this picture. What went: the goaltender's four-step
    // sequence (stated in the section and in oz-royal-road's own caption), and the
    // road-geometry caveat (the section's own ⚠️ blockquote, a `Risk:` facts line, and
    // oz-royal-road's caption -- three voiced sites in this one document, and the claim
    // qualified here is the LINE, which oz-royal-road is the diagram that draws it).
    // ⚠️ WHAT WAS NOT CUT: the "no figure attaches to the CARRY" hedge, because the 15.50%
    // is a measurement of PASSES and this picture draws two carries -- and the safety limb
    // below, whose placement after a completed sentence is load-bearing (see the note on it).
    // W595 (21 Nov 2026), caption-echo census: opening shortened only; the 15.50% hedge and the ⚠️ limb untouched.
    // W602 (21 Nov 2026), caption-echo cut: the two routes and "drag the goalie across"; the
    // "Carry it across yourself" bullet directly above the marker says both.
    'Two carries across the royal road. The 15.50% this document quotes measures passes, and no figure here ' +
    'measures the carry. Only one of the two happens, so no puck is drawn. ' +
    // ⚠️ Placed AFTER the caption's last complete sentence, not inside one.
    // My first attempt spliced it between "stops at the tops of" and "the faceoff circles" --
    // severing an honest disclosure mid-sentence AND burying the safety line, unmarked, 250
    // words into the unit. It shipped to the manifest, the page twice and the spoken layer.
    // ⚠️ I wrote an "outcome assertion" for that edit and it only checked the string was
    // PRESENT, not that it was in the right PLACE. Presence is not correctness.
    '⚠️ And both of these carries take you through the middle: head up, chin off your chest — ' +
    'you cannot brace for a hit you have not seen, and coming out past the post you can be ' +
    // ⚠️ Was "the walkout past the post IS WHERE players get driven into the goal frame" — a
    // frequency claim the owning section does not make. §8 says "you CAN STILL BE driven"
    // (:677 and :1069). `facts-reviewer` caught it in the facts line, I fixed it THERE and
    // left the identical sentence here — a repair that stopped at the clause the finding
    // named instead of at the claim. The "Presence is not correctness" note four lines above
    // is about this same caption.
    'driven into the goal frame.',

  describe:
    'The attacking half of the rink, the opposition net at the right. A dashed line runs down the middle of ' +
    'the ice from the centre of the goal line out through centre ice, labelled "the royal road". ' +
    'Two own forwards and no puck. One stands on the strong-side half-wall, level with the ' +
    'faceoff dot; a wavy route ending in an arrowhead — the notation for skating with the puck — ' +
    'leaves them, bows toward the net and finishes on the weak side of the high slot, having ' +
    'crossed the dashed line. The second forward stands behind the goal line, ten feet to the ' +
    'strong side of the middle of the net; a second wavy route leaves them, swings out past the ' +
    'side of the net well clear of the crease, and finishes in the slot on the weak side of the ' +
    'dashed line. The goalie is in the crease. No defenders are drawn.',

  zones: [
    // Drawn exactly as `oz-royal-road` draws it, and for the same reason: a
    // two-point "region" is a line, and the road is not a marking on the ice, so
    // it must not be drawn as a route. Goal line to centre ice is the attacking
    // HALF of the line the caption describes.
    {
      points: ['goal-line', 'centre-ice'],
      label: 'the royal road',
      fill: 'none',
    },
  ],

  players: [
    { id: 'G',  team: 'opp', pos: 'G', at: GOALIE },
    // labelHint (W641): level with him along the boards, no leader, as in `oz-royal-road`.
    { id: 'F1', pos: 'F', at: HALF_WALL, label: 'drives inside', labelHint: [-18, -1] },
    { id: 'F2', pos: 'F', at: BEHIND,    label: 'curls out' },
  ],

  routes: [
    // The drive off the wall. `carry` — he has the puck — with a small bow toward
    // the net so it reads as a drive bending inside rather than a straight line
    // ruled across the zone.
    //
    // ARRIVAL. Arrow-ended and owned by a skater, so the invariant applies. Tip
    // (63, -6); the only opposing player is the goaltender at (87, 0), 24.7 ft
    // away — far outside ARRIVAL.noArrow (9.0), so form (b) cannot fire, and
    // form (a) excludes goaltenders outright.
    { from: HALF_WALL, to: DRIVE_TO, kind: 'carry', bow: 6 },
    // The curl out of the corner. The bow is not decoration: the STRAIGHT line
    // from (94, 10) to (76, -4) passes through (84.5, 2.61), which is 5.18 ft
    // from the crease arc's centre (88.972, 0) with |y| < 4 — i.e. INSIDE the
    // blue paint, and a route drawn through the crease is a route no goaltender
    // would allow. With `bow: -10` the control point is (78.86, 10.89) and the
    // curve clears it everywhere: 9.63 ft from the arc centre at a quarter of the
    // way along, 9.89 ft at the halfway point and 11.05 ft at three quarters, and
    // its MINIMUM over the whole curve is 9.58 ft at about three tenths of the way
    // along — against the arc's 6 ft radius. It also gives the shape the section
    // describes: out past the side of the net at about ten feet wide, then in
    // across the line.
    //
    // ASSUMES site/src/data/rink.json as on disk: goal-line (89, 0), crease_depth
    // 6, crease_arc_radius 6, crease_width 8.
    //
    // ARRIVAL. Tip (76, -4); the goaltender at (87, 0) is 11.7 ft away, outside
    // ARRIVAL.noArrow.
    { from: BEHIND, to: CURL_TO, kind: 'carry', bow: -10 },
  ],
};

// ---------------------------------------------------------------------------
// 10 and 11 — Rim and reverse in the cycle (section 4, "The mechanics")
//
// A PAIR, and it has to be one. The section's read is "if the checker is still in
// front of you, rim it; if they have skated past you, reverse it", and the thing
// that decides it is WHERE THE CHECKER IS. One frame can show one checker. So the
// two diagrams are the same corner, the same carrier on the same spot, the same
// puck, and the checker moved — which makes the difference between them the whole
// content of the read.
//
// ⚠️ THE CORPUS ALREADY HAS FOUR RIM/REVERSE DIAGRAMS AND THESE ARE NOT BORROWS OF
// THEM. `breakout-rim`, `breakout-reverse`, `winger-dz-rim` and `winger-dz-reverse`
// are all drawn in the DEFENDING zone — `winger-dz-rim`'s own `describe` opens "The
// defending half of the rink, your own net at the right." Borrowing one into this
// document would flip the end of the ice in the middle of a document whose every
// other diagram attacks to the right, and no caption would say so. The play is
// also a different play: there the rim is how you get the puck OUT, here it is how
// you keep it IN.
//
// The low-to-low pass itself is NOT redrawn here. `oz-five-man-shape` already draws
// it — the pass from the half-wall down to the corner, and the carrier rotating up
// into the space — and a second picture of it would be a duplicate.
// ---------------------------------------------------------------------------

// The carrier, deep on the strong-side wall in the corner. DEEP_CORNER is reused
// rather than re-derived: it is the spot this module already calls "below the
// puck", and putting the carrier on a named anchor keeps the two frames identical
// except for the one thing that changes. (84, 31)
const CYCLE_CARRIER = DEEP_CORNER;

// The puck, on the boards side of the carrier — the far side of his body from the
// pressure in both frames, which is the corpus's own teaching for a wall battle.
// (85.8, 33.4), which is 4.6 ft off the dasher: the corner arc is struck from
// (72, 14.5) at radius 28, and this point is 23.4 ft from that centre.
const CYCLE_PUCK = { at: 'corner:right', dx: 3.8, dy: -0.6 };

const cycleRim = {
  id: 'oz-cycle-rim',
  owner: 'content/systems/offensive_zone_play.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,
  title: 'The rim in the cycle',

  caption:
    // CAPTION LENGTH, 15 Sep 2026: 246 words before. The marker sits AFTER "The mechanics",
    // whose prose and ```facts block state both reads, the rotation and the turnover hedge.
    // ⚠️ SHOULDER, 19 Sep 2026: the wall-battle limb carried only "not on the point of your
    // shoulder" — the narrow half of USA Hockey's instruction. ibc.txt:1453 is absolute and
    // narrow ("Never hit the boards or glass with the tip of your shoulder - it can cause
    // injury"); ibc.txt:692 is soft and broad ("Avoid hitting the boards with the shoulder")
    // and is printed under the objective "checked while skating parallel to the boards", which
    // is the cycle wall battle exactly; ibc.txt:1537 and huh.txt:647 print "No shoulder contact
    // on the boards, if possible". All read this session. A listener told only the tip is ruled
    // out infers the flat is available. Hedge AFTER the absolute, "not" and never "never" —
    // USA Hockey writes one "never" here and it is the tip. Owner:
    // content/systems/offensive_zone_play.md:318 and :340. The limb is still word-for-word
    // identical in BOTH cycle captions, which is the property below.
    // ⚠️ AND THIS ONE HID FROM THE GREP. The rim caption's phrase is SPLIT ACROSS A STRING
    // CONCATENATION BOUNDARY — "the point of" ends one line and "your shoulder" opens the next —
    // so a line-based grep for "point of your shoulder" over this directory returns the reverse
    // caption and NOT this one. The census that scoped this repair counted eight sites against
    // ten built captions and concluded the captions must share a constant. They do not: there
    // are ten sites, and two of them were invisible to the grep. Search the BUILD PRODUCT,
    // site/src/data/diagrams.json, when you need a true count of what a listener receives.
    // ⚠️ THE WALL-BATTLE LIMB IS OTHERWISE UNTOUCHED, word for word, and stays in BOTH cycle captions:
    // it is the safety caveat for the contact this picture is one frame away from, and the
    // brief's rule on those admits no exception for repetition. ⚠️ "The companion diagram is
    // the same corner with the checker in the other place" was DEIXIS -- the reverse is named.
    // ✂️ W467 (18 November 2026), 162 -> under 150 words. CUT the turnover-ranking sentence:
    // the claim and its "coaching craft" hedge go together, and offensive_zone_play.md voices
    // both in "Picking the wrong one ..." directly above the marker, the end of chunk 020, with
    // this caption opening chunk 021. MOVED the drawn-players line before the glyph, so the amber
    // run is the wall-battle limb only. "whichever one is on" became "Rim or reverse": voiced
    // alone it pointed at nothing. The wall-battle limb is otherwise word for word.
    'The rim, in an offensive-zone cycle. The checker is inside the carrier and still in ' +
    // W602 (21 Nov 2026), caption-echo cut: "a rim beats pressure that has you pinned" and
    // the rim-versus-reverse contrast went; the Rim and Reverse bullets above the marker say both.
    'front of them, sealing the carrier to the boards. The puck goes onward around the boards ' +
    'to a teammate arriving behind the net, in the direction the play was already going. ' +
    'Only the checker and the goalie are drawn on the other team. ' +
    '⚠️ Rim or reverse, this is a ' +
    'wall battle: never turn your back to anyone coming at you and never duck. Skates parallel to the wall, ' +
    'forearm and hip to it, head up and chin off your chest' + SHOULDER_TAIL,

  describe:
    'The attacking half of the rink, the opposition net at the right. Own players are drawn open, the ' +
    'opposition solid. An own forward has the puck deep in the strong-side corner, with the puck ' +
    'on the boards side of their body. An opposition forward stands about eight feet inside them and ' +
    'two feet nearer the goal line, between them and the middle of the ice. A dashed pass route ' +
    'leaves the carrier and bows out toward the boards, running around the curve of the corner ' +
    'about five feet off the dasher, past the outside of the checker, and finishing short of a ' +
    'second own forward who stands behind the goal line to the strong side of the net. The ' +
    'goalie is in the crease. No other opposition players are drawn, and no route is drawn ' +
    'for the passer.',

  players: [
    // labelHint (W641): the three labels in this corner sit level with their own players,
    // one line each, out to the left on leaders: "the carrier" at F1's height, "sealing you in"
    // at the checker's (over the faceoff dot, which is knocked out under it), "behind the net"
    // above F2. Unhinted at the floor size "behind the net" went under the net beside the G and
    // "the carrier" read as the checker's; wrapped, "sealing you in" stacked on "behind the net"
    // and read as one label. Every slot nearer F2 is nearer the checker or the G.
    { id: 'F1', pos: 'F', at: CYCLE_CARRIER,               label: 'the carrier', labelHint: [-22, 0] },
    // Inside him and two feet nearer the goal line. At (86, 23) he is 8.25 ft from
    // the carrier — the glyph body is 2.9 ft in radius, so two markers need more
    // than 5.8 ft between their centres or they touch.
    { id: 'F',  team: 'opp', pos: 'F', at: { at: 'corner:right', dx: 4, dy: -11 }, label: 'sealing you in', labelHint: [-21, -1], labelWrap: false },
    // The teammate the rim is aimed at: behind the goal line, to the strong side.
    // (94, 6) is 4.4 ft off the end boards, 9.2 ft from the goaltender, and 7.83 ft
    // from the crease arc's centre against its 6 ft radius, so it is clear of the
    // paint.
    { id: 'F2', pos: 'F', at: { at: 'behind-net', dy: 6 }, label: 'behind the net', labelHint: [-19, 4], labelWrap: false },
    { id: 'G',  team: 'opp', pos: 'G', at: GOALIE },
  ],

  routes: [
    // The rim. A `pass`, not a `carry` — the puck travels and the passer does not.
    //
    // GEOMETRY, because "follows the curve of the rink" is the claim. Chord
    // (84, 31) -> (94.5, 13), length 20.84; the renderer's control point is the
    // chord midpoint offset perpendicular by `bow`, which at bow 7 puts it at
    // (95.30, 25.53). The corner arc is struck from (72, 14.5) at radius 28, so:
    // the chord's midpoint would run 9.2 ft off the dasher, the control point sits
    // 2.2 ft off it, and the drawn curve passes 5.7 ft off it at the halfway point.
    // That is a rim hugging the boards rather than a pass cut across the corner.
    //
    // PAST THE CHECKER, measured: the curve passes 5.89, 5.50 and 5.68 ft from the
    // checker's centre at one fifth, three tenths and two fifths of the way along,
    // and its closest approach over the whole curve is 5.49 ft — so it clears his
    // 2.9 ft glyph by 2.59 ft at the tightest, on the boards side of him. Going
    // where he is not is what a rim is.
    //
    // The head stops at (94.5, 13), 7.0 ft short of the receiver's marker and 5.45
    // ft off the end boards. Puck routes are outside the arrival invariant, which
    // only reaches routes that draw a player moving.
    { from: CYCLE_CARRIER, to: { at: 'behind-net', dx: 0.5, dy: 13 }, kind: 'pass', bow: 7 },
  ],

  puck: CYCLE_PUCK,
};

const cycleReverse = {
  id: 'oz-cycle-reverse',
  owner: 'content/systems/offensive_zone_play.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,
  title: 'The reverse in the cycle',

  caption:
    // CAPTION LENGTH, 15 Sep 2026: 242 words before, opening "the same corner as the
    // previous diagram" -- DEIXIS, the exact form the style guide forbids. The situation is
    // named instead. The wall-battle limb and the turnover hedge are untouched.
    // ✂️ W467 (18 November 2026), 188 -> under 150 words. CUT the turnover-ranking sentence
    // (claim and hedge together; offensive_zone_play.md voices both in "Picking the wrong one ..."
    // at the end of chunk 020, directly before this caption in chunk 021), "in the same deep
    // corner" and "behind the play" wording (the instruction's "arriving behind you" carries it). MOVED the drawn-players
    // line before the glyph so the amber run is the wall-battle limb only, and "whichever one is
    // on" became "Rim or reverse". NEGATION SEAM closed: "without that call, do not reverse on
    // hope" is its own sentence now, not a dash-clause.
    // ⚠️ WHO CALLS, W458 (18 November 2026), diagram review: this said "read the checker as past
    // and unable to stop, and call for it", addressed to the CARRIER (the reader who makes the
    // read), so it had the carrier calling. on_ice_communication.md :159 has "reverse" "Said by a
    // teammate arriving behind the carrier", and :345 has it "called to the retriever"; the host,
    // offensive_zone_play.md's low-to-low paragraph above :394, passes "to a teammate arriving
    // behind them". "Do not reverse on hope" is passing_and_receiving.md :194/:219.
    'The reverse, in a deep offensive-zone cycle: the checker has skated past the carrier ' +
    'and on toward the end boards. The puck goes back up the wall, against ' +
    'the flow, into the ice they just left, to a teammate arriving on the half-wall. A still picture cannot draw momentum. Only the checker and the goalie ' +
    'are drawn on the other team. Read the checker as past and unable to stop, and reverse it ' +
    'when the teammate arriving behind you calls for it. Without that call, do not reverse on ' +
    'hope. ⚠️ Rim or reverse, this is a wall battle: never turn your back to anyone coming at ' +
    'you and never duck. Skates parallel to the wall, forearm and hip to it, head up and chin ' +
    'off your chest — and not on the point of your shoulder, and not the whole shoulder if you ' +
    'can help it.',

  describe:
    'The attacking half of the rink, the opposition net at the right, the same corner as the previous ' +
    'diagram. Own players are drawn open, the opposition solid. An own forward has the puck deep ' +
    'in the strong-side corner, in the same place as before and with the puck on the far side of ' +
    'their body from the pressure. The opposition forward is now past them, about five feet nearer ' +
    'the goal line and five feet inside, level with the goal line. A dashed pass route leaves the ' +
    'carrier and runs back up the wall, away from the checker, finishing about six feet short of ' +
    'a second own forward standing on the strong-side half-wall. The goalie is in the crease. ' +
    'No other opposition players are drawn, and no route is drawn for the passer.',

  players: [
    // W558 (20 Nov 2026) hinted this [-12, -7]: the auto slot then put the words over the faceoff
    // dot, and [-9, -6] had NO leader and sat level with the filled opposition F, so a review read
    // it as possibly the opponent's -- which flips who has the puck. W641 (1 Dec 2026): at the floor
    // size no hint is honoured -- "gone / past you" wraps under the checker and a two-line block
    // keeps other labels two line heights clear -- so the hint is gone. The placer's own slot is
    // left of and just below F1, on a leader to him, clear of the dot and nearer F1 than anyone.
    { id: 'F1', pos: 'F', at: CYCLE_CARRIER, label: 'the carrier' },
    // Past him: (89, 26) is 7.07 ft from the carrier, deeper and inside, on the
    // goal line. He came from up the wall, which is where the space now is.
    { id: 'F',  team: 'opp', pos: 'F', at: { at: 'corner:right', dx: 7, dy: -8 }, label: 'gone past you' },
    // The teammate arriving into the vacated space, on the half-wall — the spot
    // this module names once and reuses. 16.8 ft from the carrier.
    // labelHint: level with the player, out to the left along the boards, with NO leader —
    // the words end about 3 ft short of the glyph, far nearer it than any other player. The
    // half-wall spot sits 1.5 ft outside the top of the faceoff circle, so every slot below
    // or below-left drew a leader running beside the arc for its whole visible length (the
    // earlier [-10.5, -7.5] lay within about 1.2 ft of it); a label level with the player needs no
    // line to cross the circle at all. Measured in the built SVG, 27 Oct 2026.
    // W641: [-18.5, -1] laid the larger floor-size words over the glyph and was refused (the
    // placer then drew a leader); [-25, -1] is the same slot moved out by the extra width.
    { id: 'F2', pos: 'F', at: HALF_WALL, label: 'arriving behind you', labelHint: [-25, -1] },
    { id: 'G',  team: 'opp', pos: 'G', at: GOALIE },
  ],

  routes: [
    // The reverse. Straight, and deliberately: a reverse on the wall is in practice
    // a hard backhand banked off the boards, and this notation has no mark for a
    // banked puck, so it is drawn as the pass it is rather than given a bow that
    // would assert a curve nobody put on it. `breakout-reverse` says the same and
    // draws it the same way.
    //
    // (84, 31) -> (74.5, 35.8) is 10.6 ft long and finishes 6.13 ft short of the
    // receiver's marker at (69, 38.5). It runs away from the checker at (89, 26),
    // which is the point of it.
    { from: CYCLE_CARRIER, to: { at: 'half-wall:right', dx: 5.5, dy: -2.7 }, kind: 'pass' },
  ],

  puck: CYCLE_PUCK,
};

// ---------------------------------------------------------------------------
// 12 — The shape right after a shot: F3 high as the safety, the other two
//      forwards crashing for the screen and the rebound (section 10)
//
// STATIC, ON PURPOSE. Section 10 gives F3 three jobs in order — "be the
// safety", "cover the vacated point if a defenceman activates", "read the
// rebound and jump" — and the SECOND of those has three named coaching-choice
// variants for who covers the point if a defenceman pinches: the standard
// five-man setup (F3 takes the line), a five-man rotation (whichever player is
// highest covers), or the weak-side defenceman sliding across instead.
// Drawing any of that would mean either three frames or one frame hedged past
// the point of use, and a picture is the most absolute-looking thing on a
// page. So this diagram draws only the part that does not vary — the moment
// BEFORE any of the three would even apply, both defencemen still on the
// line — and the caption names the choice in words rather than drawing it.
// ---------------------------------------------------------------------------

// F3's safety spot. Section 10: "at or near the top of the circle". This is
// the identical description section 3 gives the high forward in the base
// shape — "higher in the zone, toward the top of the circles" — so it reuses
// HIGH_F rather than re-deriving the same position under a second name.
// (54, 8), on the back edge of the home-plate polygon (the edge from
// (54, 22) to (54, -22)) and so already established, in this file's own
// fiveManShape comment, as being inside it.

// Hunting the strong-side rebound. (77, 13): 8.06 ft from NET_FRONT
// (dx 4, dy 7, sqrt(65)) against the 6.55 ft two forward glyphs (each 2.9 ft
// body plus half its 0.75 outline, 3.275 ft of ink) need to avoid touching —
// 1.51 ft of daylight. Also inside the home-plate polygon: the angled edge
// from faceoff-dot:right (69, 22) to the near post (89, 3) crosses y 14.4 at
// this x, above this player's y 13.
const STRONG_SIDE_REBOUND = { at: 'faceoff-dot:right', dx: 8, dy: -9 };  // (77, 13)

const postShotShape = {
  id: 'oz-post-shot-shape',
  title: 'Shape after a shot',
  owner: 'content/systems/offensive_zone_play.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,

  caption:
    // CAPTION LENGTH, 15 Sep 2026: 115 words before. The three named alternatives for who
    // covers a pinching defenceman's point are an `Options:` facts line in the owning
    // section. The cardinal-rule hedge and "find out which your team plays" are kept -- a
    // caption that presented the standard five-man setup flat would be the corpus's commonest failure.
    // W602 (21 Nov 2026), caption-echo cut: the safety's reasons and the two net jobs went;
    // the host's numbered item 1 and the paragraph directly above the marker say both.
    'The shape in the seconds after a shot: F3 high as the safety, two forwards at the net, ' +
    'both defencemen on the blue line. That is the standard ' +
    'five-player setup, not a law: who covers a pinching defenceman’s point is a coaching choice this ' +
    'picture does not draw. Find out which your team plays.',

  describe:
    'The attacking half of the rink, the opposition net at the right, in the moments right after a shot. ' +
    'Three own forwards. F3 is high, at the top of the strong-side circle and just inside the ' +
    'home-plate area, drawn as the safety. A second forward stands at the net front, just outside ' +
    'the blue paint, for the screen and tip. A third stands closer to the strong-side faceoff ' +
    'dot, also inside the home-plate area, hunting the rebound. Both defencemen remain on the ' +
    'blue line, one each side. The opposing goalie is in the crease. No routes are drawn: ' +
    'this is the shape at a moment, not a sequence.',

  players: [
    // labelHints (W641): "screen / and tip" two lines below-left of the net-front F, nearer him
    // than the G (unhinted it sat under him along the top of the weak-side circle, beside the G);
    // "the safety" then left of F3 and a little low, so it does not stack under "holds the line".
    { id: 'F3', pos: 'F', at: HIGH_F,               label: 'the safety', labelHint: [-15, -4], labelWrap: false },
    { id: 'F',  pos: 'F', at: NET_FRONT,            label: 'screen and tip', labelHint: [-12, -9], labelWrap: true },
    // labelHint (W641 review): above him on a short leader, ink clear above the strong-side dot
    // (top at y 23). Unhinted the words sat across the dot, and it cannot be knocked out: the
    // describe places this player by it ("closer to the strong-side faceoff dot").
    { id: 'F',  pos: 'F', at: STRONG_SIDE_REBOUND,  label: 'hunts the rebound', labelHint: [-2, 11.5], labelWrap: false },
    { id: 'D',  pos: 'D', at: 'point:right',        label: 'holds the line' },
    { id: 'D',  pos: 'D', at: 'point:left',         label: 'holds the line' },
    { id: 'G',  team: 'opp', pos: 'G', at: GOALIE },
  ],
};

export default [
  homePlate,
  royalRoad,
  crossTheRoadYourself,
  fiveManShape,
  afterRotation,
  halfWallOptions,
  cycleRim,
  cycleReverse,
  lowToHigh,
  netFrontScreen,
  behindTheNet,
  postShotShape,
];
