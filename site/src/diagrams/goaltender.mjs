/**
 * Diagrams for content/positions/goaltender.md, "Angles and Positioning — The Core
 * of the Position" and the "Depth is the fundamental decision" section above it.
 *
 * The section is the source of truth. Every player, every route and every shaded
 * region below is one its prose describes; where the prose hedges — "the rough
 * defaults, which every goalie coach will adjust", "there is no universally correct
 * answer" — the caption carries the hedge.
 *
 * WHY THESE FOUR AND NOT MORE. Goaltending is the one subject in this corpus whose
 * distances are smaller than the renderer's resolution. The whole of a goalie's
 * working area is the crease, and the crease is 8 ft by 6 ft on a 200 ft sheet, so
 * a 2 ft change of depth is about seventeen pixels at the width these render at and
 * the glyph that marks the goaltender is itself 5.8 ft across. Anything whose
 * lesson is a movement of a few feet — the post-to-post arc, the big shuffle, the
 * step off the post — cannot be drawn here honestly, and is left to the prose.
 * What survives at rink scale is the *angle*: the wedge from the puck to the two
 * posts is tens of feet long, and it is exactly the thing the section says is hard
 * to picture. Three of the four diagrams below are about that wedge.
 *
 * THE SHADED WEDGE. `zones` draws a polygon of named positions. Here it is the
 * triangle whose apex is the puck and whose base is the goal line between the
 * posts — i.e. every straight path from that puck that ends up in the net. The
 * section asks for it in terms: "Think of it geometrically... From the shooter's
 * point of view, you are a wall of a certain size at a certain distance", "the
 * shooter can only score by hitting the edges". No zone carries a `label`: a zone
 * label is drawn at the polygon's centroid, and the centroid of a shooting wedge is
 * roughly where the goaltender is standing.
 *
 * Only ONE diagram carries a wedge, and that is a decision made at the render, not
 * at the keyboard. Drawn to a six-foot net on an eighty-five-foot sheet the wedge is
 * a long thin sliver however far out the puck is, and when the puck is wide and low
 * the whole wedge is three feet deep and sits underneath the goaltender's own glyph.
 * A caption inviting a reader to compare two shaded regions, one of which is not
 * visible, is worse than no shading at all — so the "the angle closes on its own"
 * diagram states that in words and does not pretend to draw it.
 *
 * WHAT THE GLYPH IS NOT. The goaltender glyph is a fixed 5.8 ft circle. It marks
 * *where the goaltender is*, and it must not be read as how much of the wedge a
 * goaltender covers — a real goaltender is nothing like six feet wide. No caption
 * below invites that reading, and none of them claims the picture shows coverage
 * growing with depth, because at this glyph size it does not.
 *
 * ⚠️ THE NOTE THAT USED TO STAND HERE IS STALE, AND IS CORRECTED RATHER THAN DELETED
 * SO THE NEXT READER DOES NOT INHERIT ITS ERROR. It said `endZone()` in
 * site/scripts/lib/rink.mjs drew the crease's straight side lines 1 ft *inward from
 * the goal line*, closed with a 6 ft arc, putting the painted apex 2.53 ft out against
 * the corpus's owned 6 ft depth. That was true once but is not true of the renderer as
 * it stands: `endZone()`'s own comment now reads a 4.5 ft straight run — "Two agents
 * drawing goaltender and screening diagrams found it independently" — which puts the
 * painted apex at x = 82.9721 -- 6.028 ft from the goal line, NOT the 6 ft flat that an
 * earlier version of this comment claimed. 4.5 ft of straight run plus a 6 ft arc struck
 * from (88.9721, 0) does not land on rink.json's `crease_depth`; it overshoots it by
 * 0.028 ft. That is the same magnitude this round treats as a defect elsewhere in this
 * file, and line 179 below already had it right -- so this comment disagreed with its own
 * module. A note written to stop the next reader inheriting a wrong renderer figure had
 * become one. **A clearance computed against the OLD 2.53 ft figure understates how close a
 * glyph sits to the real, rendered crease by 3.47 ft** — the direction that hides a
 * defect rather than manufactures one, which is why this got fixed here rather than
 * left as a harmless overstatement. The positions below were always written against
 * the OWNED geometry (crease_width 8, crease_depth 6, crease_arc_radius 6, centred on
 * the goal line) rather than off any drawing, so nothing below needed to move when the
 * renderer bug did get fixed — but this comment describing the renderer did need to,
 * and until this edit it had not.
 *
 * GEOMETRY THE CORPUS OWNS. The goal line, the posts and the crease belong to
 * content/foundation/rink_map.md via src/data/rink.json, and
 * scripts/check_geometry.py asserts them. Nothing here restates a crease or net
 * dimension; every position below is a named position plus an offset in feet, and
 * every offset is derived in a comment from the named positions, never measured off
 * a picture.
 *
 * ⚠️ THE OWNER DOCUMENT WAS SPLIT AND THIS FILE NAMED THE OLD PATH IN FOUR PLACES.
 * `content/foundation/rink_map_and_glossary.md` has not existed since commit fd9e903
 * split it into `rink_map.md` (the regions and the dimensions) and
 * `language_and_glossary.md` (the vocabulary). No `owner:` field carried the old name,
 * so scripts/check_links.py could not see any of the four, and an agent sent to the old
 * name greps for a file that is not there and finds nothing. Corrected here rather than
 * deleted so the name is not restored. The
 * `rink_map_and_glossary.mjs` references below are a DIFFERENT file and are correct:
 * the diagram MODULE kept its name when the document split.
 */

// --- the two posts, as offsets from the centre of the goal line ------------------
// 'goal-line' is (89, 0) — "the exact centre of the goal line", which is the anchor
// the section's own sentence names ("a line drawn from the puck to the exact centre
// of the goal line"). rink.json puts the posts at y = +-3.
const POST_R = { at: 'goal-line', dy: 3 };
const POST_L = { at: 'goal-line', dy: -3 };

// --- diagram 1 and 4 share a shooter, deliberately -------------------------------
// The top of the right-hand faceoff circle, on the corpus's own vocabulary. The
// puck sits ~3 ft off the glyph so the wedge's apex is the puck and not the player,
// and so the wedge does not start underneath a circle.
const TOP_CIRCLE_R = 'top-of-circle:right';                       // (54, 22)
const PUCK_TOP_CIRCLE = { at: 'top-of-circle:right', dx: 2.5, dy: -2 };  // (56.5, 20)

// The line from that puck to the centre of the goal line: (89,0) - (56.5,20) is
// (32.5, -20), length 38.16, unit (0.8517, -0.5241). Every goaltender position in
// diagrams 1 and 4 is a distance along that line back from (89, 0), so all three
// are on the same line and only the depth differs. That is the section's own
// framing: "Depth = how far out of your net you are, measured along the line from
// the puck to the middle of the goal."
//   6 ft out: (89,0) + 6 * (-0.8517, 0.5241) = (83.89, 3.14)
//   2 ft out: (89,0) + 2 * (-0.8517, 0.5241) = (87.30, 1.05)
const ON_LINE_6 = { at: 'goal-line', dx: -5.11, dy: 3.14 };
const ON_LINE_2 = { at: 'goal-line', dx: -1.7, dy: 1.05 };
// The far excursion of diagram 4. The section fixes it two ways at once — "out as far
// as the hash marks... about twenty feet from your goal line" — and the two agree:
// rink.json puts the end-zone dot 20 ft from the goal line at x = 69, and the hash
// marks straddle that dot's x. So this is the point on the puck-to-net line at
// x = 69, which is 23.5 ft along it: (89,0) + 23.5 * (-0.8517, 0.5241) = (68.99, 12.32).
// Placing it 20 ft *along the line* instead would have been 17 ft from the goal line,
// three feet short of the figure the section actually gives.
const ON_LINE_HASH_MARKS = { at: 'goal-line', dx: -20.01, dy: 12.32 };

const playingTheAngle = {
  id: 'goalie-playing-the-angle',
  title: 'Goalie playing the angle',
  owner: 'content/positions/goaltender.md',
  half: true,
  labelFloor: true,
  width: 900,

  caption:
    'An opposition shooter at the top of the faceoff circle on the goalie’s right, with no pass available. ' +
    // W604 (21 Nov 2026), short-caption echo: the full statement of the line CUT -- the paragraph above the
    // marker and the facts Position: line both state it word for word. Depth hedge kept.
    'The shaded wedge is every straight path from that puck into the net. The goalie is on the ' +
    'puck-to-centre line, at a depth every ' +
    'goalie coach will adjust — so read it as an example of the read rather than a measured ' +
    'instruction.',

  describe:
    'The defending half of the rink, the defended net at the right. One opposition ' +
    'forward stands at the top of the faceoff circle on the goalie’s right (the top of the picture), with the puck just off ' +
    'the blade toward the net. A shaded triangle runs from the puck to the two goalposts, ' +
    'narrowing from the width of the net at the goal line to a point at the puck. The ' +
    'goalie stands inside that triangle on its centre line, six feet out from the ' +
    'middle of the goal line, so slightly to the shooter’s side of the middle of the ' +
    'net rather than square in the goalmouth. No other players are drawn: the read this ' +
    'illustrates is the one with no pass available, and drawing a second attacker would ' +
    'change it into a different read.',

  // Every straight path from the puck into the net. The apex is the puck and the
  // base is the mouth of the goal, post to post.
  zones: [{ points: [PUCK_TOP_CIRCLE, POST_R, POST_L] }],

  players: [
    { id: 'F1', team: 'opp', pos: 'F', at: TOP_CIRCLE_R, label: 'the shooter' },
    // "Get to the top of the crease or beyond" — the challenge read. Six feet from
    // the centre of the goal line, measured along the puck-to-net line.
    { id: 'G', pos: 'G', at: ON_LINE_6, label: 'on the line' },
  ],

  puck: PUCK_TOP_CIRCLE,
};

// --- diagram 2: the front door against the back door -----------------------------
// A strong-side shooter and an unmarked opponent at the far post — the section's own
// two terms: "when you challenge a shooter, the shooter is the front door; the space
// you have opened up behind you, usually to the far side of the net, is the back
// door."
const SHOOTER_R = { at: 'faceoff-dot:right', dx: 4 };            // (73, 22)
const PUCK_STRONG_SIDE = { at: 'faceoff-dot:right', dx: 7, dy: -3 }; // (76, 19)
// Line from (76,19) to (89,0): (13,-19), length 23.02, unit (0.5647, -0.8254).
// Backed off to 4 ft rather than out at 6: "Pass available across the slot: back off."
//   4 ft out: (89,0) + 4 * (-0.5647, 0.8254) = (86.74, 3.30)
const ON_LINE_STRONG_4 = { at: 'goal-line', dx: -2.26, dy: 3.3 };
// The unmarked opponent on the far side of the net — the section's "space you have
// opened up behind you, usually to the far side of the net", and the spoken call's
// "unmarked opponent waiting at the far post". Set five feet off the goal line and
// nine feet wide of its centre rather than literally on the post, for one reason
// that is about the drawing and not about hockey: the pass to him has to stop short
// of his glyph AND stop outside the crease, and with him tight to the post there is
// no point on the ice that is both.
//
// ⚠️ SEVEN FEET WIDE PUT HIS OWN INK IN THE CREASE, AND NOTHING ABOVE CAUGHT IT. A
// forward is a circle, and the circle carries a halo — GLYPH_INK.forward in rink.mjs
// is not the r=2.9 body but 2.9 + 1.95/2 = 3.875 ft of total opaque ink, uniform in
// every direction. The crease this document owns is 8 ft wide, 6 ft deep, on a 6 ft
// arc struck from (88.97, 0) — derived from rink.json's crease_width/crease_depth/
// crease_arc_radius exactly as endZone() in rink.mjs now draws it (that renderer's
// straight run is 4.5 ft, matching this geometry; an older "1 ft inward" bug is gone).
// At seven feet wide, (84, -7), the nearest boundary point is the corner (84.5, -4),
// 3.041 ft away — clear of the 2.9 ft body by 0.14 ft, but 0.834 ft short of clearing
// the 3.875 ft of halo ink. The body was fine; the halo was in the paint, and a reader
// sees the halo too. At nine feet wide the nearest boundary point is the same corner,
// 5.025 ft away — 1.150 ft clear of the full 3.875 ft of ink.
const BACK_DOOR = { at: 'goal-line', dx: -5, dy: -9 };           // (84, -9)
// Seven feet short of him along the passing line. (84,-9) minus (76,19) is (8,-28),
// length 29.12, unit (0.2747, -0.9615); (84,-9) - 7 * that = (82.08, -2.27). That x is
// 0.89 ft on the open-ice side of the crease's own apex at x = 82.97 — the shape's
// deepest point — so the arrowhead is outside the crease rather than merely short of
// it, and it stops 3.1 ft clear of the receiving glyph's ink (7 ft along the line
// minus the glyph's 3.875 ft halo reach).
const PASS_END = { at: 'goal-line', dx: -6.92, dy: -2.27 };

const frontDoorBackDoor = {
  id: 'goalie-front-door-back-door',
  title: 'Front door and back door',
  owner: 'content/positions/goaltender.md',
  half: true,
  labelFloor: true,
  width: 900,

  caption:
    'A strong-side shooter, and a second attacker unmarked on the far side of the net — the back ' +
    // W604 (21 Nov 2026), short-caption echo: the back-off read CUT -- the third default bullet
    // directly above the marker states it. No-universal-answer hedge kept.
    'door — so the goalie has backed off. How far is a judgement made situation by situation: the trade is the ' +
    'front door against the back door, and there is no universally correct answer.',

  describe:
    'The defending half of the rink, the defended net at the right. An opposition ' +
    'forward has the puck just inside the faceoff dot on the goalie’s right (the top of the picture). A second opposition ' +
    'forward stands unmarked on the far side of the net, five feet out from the goal ' +
    'line and clear of the crease. A dashed line — the notation for a pass — shows the ' +
    'pass available across the slot, running from the puck toward that attacker and ' +
    'stopping well short of them. The goalie stands on the line from the puck to the ' +
    'centre of the goal line, four feet out, nearer the goal line than the top of the ' +
    'crease. No defenders are drawn; the point of the picture is the goalie’s depth ' +
    'decision and the space behind them.',

  players: [
    { id: 'F1', team: 'opp', pos: 'F', at: SHOOTER_R, label: 'the shooter' },
    { id: 'F2', team: 'opp', pos: 'F', at: BACK_DOOR, label: 'back door' },
    // "deeper", not "backed off" (SG157, 3 Nov 2026). "backed off" is 13 ft wide; the only
    // honoured slots for it sat 12 ft above the goalie, on an 11 ft leader running 0.42 ft
    // off the goal line, with the words as near the shooter as the goalie (SG103, SG108).
    // The pass's reserve blocks everything left of the goalie. "deeper" says what the section
    // means: "Pass available across the slot: back off" (goaltender.md:118), and Key Takeaways
    // "Play deeper against passes" (:1727). It sits directly above the G on a short leader.
    // Slots behind the goal line were honoured too and rejected: "deeper" there reads as a
    // place behind the net. W642 (label floor): at 11 px the old [1, 6] was refused and the
    // placer fell back to almost exactly [2, 8], which is now the hint, so the spec says what
    // is drawn. The word straddles the goal line, as it did before the floor.
    { id: 'G', pos: 'G', at: ON_LINE_STRONG_4, label: 'deeper', labelHint: [2, 8] },
  ],

  // The pass the depth decision is about — "a pass available across the slot", the
  // section's own phrase. Dashed line, which is the published key's symbol for
  // passing. It stops seven feet short of the receiver and 6.92 feet short of the
  // goal line, so it neither terminates on a glyph nor runs through the crease.
  routes: [
    { from: PUCK_STRONG_SIDE, to: PASS_END, kind: 'pass' },
  ],

  puck: PUCK_STRONG_SIDE,
};

// --- diagram 3: the angle closes on its own --------------------------------------
// "As the puck moves toward the boards the angle closes on its own; you do not need
// depth to cover a shot from the goal line, and depth there just means you cannot
// get back."
// Wide and low, just in front of the goal line rather than exactly on it: drawn on
// the line the glyph straddles the painted goal line and the reader cannot tell
// whether the shooter is in front of it or behind it, which in this section is the
// difference between a shot and a wrap-around.
const SHOOTER_WIDE = { at: 'goal-line', dx: -4, dy: 18 };        // (85, 18)
const PUCK_WIDE = { at: 'goal-line', dx: -2.5, dy: 14.5 };       // (86.5, 14.5)
// At the post, not near it. Just in front of the goal line at the right post, so the
// glyph sits against the post rather than a foot off it — which is the whole point
// of the bullet it comes from.
const AT_POST_R = { at: 'goal-line', dx: -1.5, dy: 2.6 };        // (87.5, 2.6)

const angleClosesWide = {
  id: 'goalie-angle-closes-wide',
  title: 'Goalie on a wide, low puck',
  owner: 'content/positions/goaltender.md',
  half: true,
  labelFloor: true,
  width: 900,

  caption:
    // W604 (21 Nov 2026), short-caption echo: the geometry and the post instruction CUT -- the two
    // bullets directly above the marker retell both clause for clause, the over-the-shoulder exposure
    // included (and the facts Convention: line).
    'The puck has gone wide and low, level with the goal line, and the goalie has come back ' +
    'to the near post, ending at it rather than a foot short of it.',

  // W473: "to the right of the net" read, in picture terms, as behind a net already drawn at the
  // right; the shooter is toward the TOP, which is the goalie's own right (goalie faces left).
  describe:
    'The defending half of the rink, the defended net at the right. An opposition ' +
    'forward has the puck level with the goal line, about fourteen feet from the net toward ' +
    'the top of the picture, which is the goalie’s right, between the net and the boards. The goalie is at the near post, on the ' +
    'goal line rather than out at the top of the crease, and tight against the post ' +
    'rather than standing a foot off it. No other players are drawn, and no movement is ' +
    'drawn: the picture is one position on the goalie’s arc, not the journey to it.',

  players: [
    // W642 (label floor): to his left, inside the circle below its dot. Unhinted at 11 px the
    // words sat under him and ran across the goal line.
    { id: 'F1', team: 'opp', pos: 'F', at: SHOOTER_WIDE, label: 'the shooter', labelHint: [-16, -2] },
    { id: 'G', pos: 'G', at: AT_POST_R, label: 'at the post' },
  ],

  puck: PUCK_WIDE,
};

// --- diagram 4: the two failure modes --------------------------------------------
// "A goalie who has lost confidence goes to one extreme or the other: hiding deep in
// the net where the posts feel safe (and getting beaten to the corners), or running
// at shooters — sometimes out as far as the hash marks... about twenty feet from
// your goal line — and getting beaten by the first pass or the first change of
// direction."
//
// This is the only diagram here that draws positions the section tells you not to
// play from, and it earns that because the distance is the lesson: "twenty feet from
// your goal line" is a sentence a reader cannot picture, and twenty feet puts the
// goaltender level with the hash marks, out in the slot, a third of the way to the
// shooter. Both goaltender glyphs are the same goaltender, drawn twice; the caption
// says so in its first sentence, because the caption is all a listener gets.
const failureModes = {
  id: 'goalie-depth-failure-modes',
  title: 'Goalie too deep, goalie too far out',
  owner: 'content/positions/goaltender.md',
  half: true,
  labelFloor: true,
  width: 900,

  caption:
    // W595 (21 Nov 2026), caption-echo census: the paragraph directly above the marker states the two failure modes,
    // what beats each, and "confidence problems, not technique problems". The hash-mark figure is kept
    // exactly as the host gives it ("about twenty feet from your goal line"); drawn at x 68.99.
    'The same goalie drawn twice against one shooter: too deep, with the corners open, and too far ' +
    'out — level with the hash marks, about twenty feet from the goal line. Neither is a position to ' +
    'play from.',

  describe:
    'The defending half of the rink, the defended net at the right. One opposition ' +
    'forward stands at the top of the faceoff circle on the goalie’s right (the top of the picture), with the puck. Two ' +
    'goalie glyphs are drawn on the line from that puck to the centre of the goal ' +
    'line, representing the same goalie at two extremes rather than two players. ' +
    'The first is two feet out, effectively in the goalmouth, labelled too deep. The ' +
    'second is twenty feet out, level with the hash marks of that same faceoff ' +
    'circle and out in the slot, labelled too far out. Nothing is drawn between them, ' +
    'because where the goalie should be is a situation-by-situation read rather than ' +
    'a fixed spot.',

  players: [
    { id: 'F1', team: 'opp', pos: 'F', at: TOP_CIRCLE_R, label: 'the shooter' },
    { id: 'G', pos: 'G', at: ON_LINE_2, label: 'too deep' },
    // W642 (label floor): below the circle on a short leader. Unhinted at 11 px the words sat
    // across the circle's bottom hash marks.
    { id: 'G', pos: 'G', at: ON_LINE_HASH_MARKS, label: 'too far out', labelHint: [-6, -10] },
  ],

  puck: PUCK_TOP_CIRCLE,
};

/* ===========================================================================
 * PART TWO — the sections OUTSIDE "Angles and Positioning"
 *
 * The four specs above cover "Depth is the fundamental decision" and "Playing the
 * angle". Everything below covers the parts of the document whose subject is a
 * piece of ice rather than a piece of technique: where you may play the puck,
 * where you may send it, what a rimmed puck does behind your net, where a tip
 * comes from, and what leaving your net for a loose puck costs.
 *
 * ⚠️ A MEASUREMENT CORRECTION TO THE HEADER ABOVE, MADE BY READING THE RENDERER.
 * The header says "the glyph that marks the goaltender is itself 5.8 ft across".
 * That is the FORWARD circle (r 2.9, so 5.8 ft of body plus a 1.95-wide halo
 * reaching 7.75 ft of ink). The goaltender is not drawn as a circle at all: the
 * `pos === 'G'` branch in site/scripts/lib/rink.mjs emits a bare `<text>` at
 * font-size 4.6 with no halo and no fill, so the letter is roughly 3 ft wide and
 * `glyphCovers` treats it as covering nothing. The header's CONCLUSION survives
 * untouched — the crease is 8 ft wide, a forward's or defenceman's glyph is 7.75
 * to 8.2 ft of ink across, and nothing finer than that can be drawn — but the
 * figure it rests on names the wrong glyph, and the clearances below are computed
 * against the renderer rather than against that sentence.
 *
 * WHAT IS DELIBERATELY NOT REDRAWN HERE, because the corpus already owns it:
 *   the trapezoid's SHAPE ......... `the-trapezoid`, rink_map.md
 *   USA Hockey's privileged area .. `the-privileged-area`, rules_primer.md
 *   the screen from the screener's
 *     side ........................ `screen-the-goalie-sightline`,
 *                                   playing_without_the_puck.md
 *   the 2-on-1 and the 3-on-2 ..... `rush-2-on-1`, `rush-3-on-2-default`,
 *                                   `rush-3-on-2-alternative`, defending_the_rush.md
 *   the PK shapes ................. `pk-box`, `pk-diamond`, `pk-wedge-plus-1`,
 *                                   special_teams.md
 * `goalie-rim-stop-or-clear` below shades the trapezoid, and does so with the
 * SAME five vertices and the same fill `the-trapezoid` uses, so the two pictures
 * cannot drift. It carries no zone LABEL: a zone label is drawn at the mean of
 * its vertices, which for that polygon is (93.4, 0), and the goaltender in that
 * spec stands at (95, 2) — the word would be written through him.
 *
 * ROUTE NOTATION, AND ONE THING NOT DRAWN BECAUSE THE KEY HAS NO MARK FOR IT.
 * A rimmed puck and an outlet are both `pass` — the key's dashed line — because
 * that is what they are. A DIRECTED REBOUND is not: it is neither a pass nor a
 * shot, and no symbol in either published key means "the puck leaves the
 * goaltender in a chosen direction". `goalie-rebound-corners-not-slot` therefore
 * draws the shot arriving and the region the rebound must not go to, and does not
 * draw the rebound itself. Inventing a glyph for it would give one line style two
 * meanings corpus-wide, which the style guide forbids in terms.
 * =========================================================================== */

// --- the slot, as content/foundation/rink_map.md defines it ----------------------
// The SAME four vertices `the-slot` uses in rink_map_and_glossary.mjs: the top of
// the circles (x 54) to the front edge of the crease (x 83), 7 ft either side of
// centre. Restated here rather than imported because these spec files do not
// import one another — but the label is identical, which is what makes
// scripts/check_zones.py able to compare the two polygons at all.
const SLOT_ZONE = [
  { at: 'top-of-circle:right', dy: -15 },   // (54,  7)
  { at: 'goal-line', dx: -6, dy: 7 },       // (83,  7)
  { at: 'goal-line', dx: -6, dy: -7 },      // (83, -7)
  { at: 'top-of-circle:left', dy: 15 },     // (54, -7)
];

// --- the trapezoid, as src/data/rink.json and Rule 1.8 give it ------------------
// 11 = the 3 ft post offset + Rule 1.8's 8 ft; 14 = 3 + 11. The centre of the goal
// line is listed as a fifth vertex for the same reason `the-trapezoid` lists it:
// it is a point on the boundary, so the shape is unchanged, and it is where the
// goal itself stands.
const TRAPEZOID_ZONE = [
  { at: 'goal-line' },                      // ( 89,   0)
  { at: 'goal-line', dy: 11 },              // ( 89,  11)
  { at: 'goal-line', dx: 11, dy: 14 },      // (100,  14)
  { at: 'goal-line', dx: 11, dy: -14 },     // (100, -14)
  { at: 'goal-line', dy: -11 },             // ( 89, -11)
];

// ---------------------------------------------------------------------------
// 5 · The safe outlets — "The safe outlets"
// ---------------------------------------------------------------------------
//
// WHY THIS EARNS A PICTURE. The section is a RANKED list of five options and the
// ranking is spatial: the safest options are short and stay below the goal line,
// the middle ones concede possession around the boards, and the one it forbids
// runs through the middle of the ice. A reader can hold "never up the middle" as a
// slogan without ever seeing that the forbidden pass and the safe one leave the
// same stick a few degrees apart.
//
// WHY ONLY THREE OF THE FIVE ARE DRAWN, stated in the caption too.
//   1. "Leave it for a defenceman with time" is the option where you do not touch
//      the puck at all. There is no route to draw.
//   4. "Off the glass and out — along the glass, never over it" differs from the
//      rim in HEIGHT, and this is a plan view. Drawing it would be a second line
//      lying on top of the rim's, claiming a distinction the picture cannot make.
//
// The goaltender stands at (94.6, -1.5) — 2.3 ft behind the back of the goal frame,
// which the renderer draws as a 3.33 ft deep rectangle from the goal line. The
// bare `G` is about 3 ft wide, so it clears the frame rather than sitting on it.
// He is inside the trapezoid there (half-width 12.5 ft at x = 94.6), which is the
// state the section assumes throughout.
//
// ⚠️ W508 (19 Nov 2026): THE PUCK AND THE THREE ROUTES WERE DRAWN ON TOP OF HIM. He was
// at (95.5, 0) with the puck 3 ft straight above him, so the puck dot sat on the top of
// the letter and the rim — which leaves the puck heading down the far side — ran through
// the glyph. The goalie is the diagram's subject and read as a struck-through letter.
// Now the puck is up and to his boards side, 4.8 ft from his centre and 2.6 ft short
// of the end boards at x = 100, and every route leaves it AWAY from him: the short pass
// and the middle pass start 4.8 ft from his centre and head up-ice, and the rim (bowed
// +12 rather than +10 so it swings round him toward the boards) passes 2.55 ft from his
// centre and 2.6 ft inside the boards at its widest. Against the letter itself the margin
// is small: the bold `G` at font-size 4.6 inks x 93.03-96.08, y -0.26-3.17 (SVG y; measured
// with canvas measureText in the builder's own headless Chrome), and the rim's centreline
// comes within 0.88 ft of that box, near its lower right corner at (96.95, 3.3) — so with
// the 0.7 stroke there is about HALF A FOOT of clear paper between line and letter, which
// is what a site-reviewer measured from the PNG. (This said "about a foot clear" until
// W508(7)/(10); that was 2.55 ft less a 1.5 ft half-letter, centreline to centre, not ink to ink.)
// The puck sits 4.8 ft from his centre and 1.4 ft from the letter's ink, so `describe`
// says "the puck just beside them" rather than "on their stick" (W508(11)): no stick is
// drawn, and a screen-reader user should not be told of one the picture does not show.
// His label is hinted below the crease (`labelHint`), where the default placer had put
// "you" on the crease paint with its leader across the goal frame.
const G_BEHIND_NET = { at: 'behind-net', dx: 0.6, dy: -1.5 };   // (94.6, -1.5)
const PUCK_BEHIND_NET = { at: 'behind-net', dx: 3.4, dy: 2.4 }; // (97.4, 2.4)

// The strong-side defenceman, on the wall level with the goal line. (88, 31) is
// 6.5 ft off the boards — the boards run at y = 37.48 at that x, on the corner arc
// struck from (72, 14.5) with r 28 — and D1's triangle (circumradius 4.5 for a
// two-character id since W646, plus the 1.0 ft halo) reaches 5.5 ft from its centroid,
// so the apex finishes 1.0 ft clear of the ink (1.9 ft with the old 3.6 triangle).
const D_STRONG_WALL = { at: 'corner:right', dx: 6, dy: -3 };  // (88, 31)
// Eight feet short of him along the passing line from the puck at (97.4, 2.4), which
// left 3.4 ft between the arrowhead and the triangle's ink with the old 3.6 triangle; the
// 4.5 one (W646) brings its near edge 0.45 ft closer, so about 2.95 ft. (Re-derived in W508 when
// the puck moved: it was (90.07, 23.27) on the line from the old puck at (95.5, 3).)
const PASS_SHORT_END = { at: 'corner:right', dx: 8.5, dy: -10.6 }; // (90.5, 23.4)

// The far winger, off the half-wall datum by 0.6 ft. On the datum itself a
// forward's circle reaches 42.375 ft against an inner boards ink edge of 42.25 —
// 0.125 ft over — which is the trap the half-wall $comment in rink.json records.
const W_FAR = { at: 'half-wall:left', dx: 2, dy: 0.6 };       // (71, -37.9)
const RIM_END = { at: 'goal-line', dx: -13, dy: -32 };        // (76, -32)

// The pass the section says to make almost never. Bowed -12 so it goes AROUND the
// net rather than through it: at the goal line the drawn curve is 7.9 ft off centre,
// clearing the post by 4.8 ft, and its closest approach to the crease is 6.93 ft off
// centre at x 84.5, where the crease's straight side is at 4 ft — 2.9 ft of daylight
// (re-measured from the rendered path in W508, after the puck moved). It finishes at (79, 1.5),
// inside the shaded slot and 3.3 ft clear of that zone's own label box.
const MIDDLE_END = { at: 'goal-line', dx: -10, dy: 1.5 };     // (79, 1.5)

const safeOutlets = {
  id: 'goalie-safe-outlets',
  owner: 'content/positions/goaltender.md',
  title: 'Outlets from behind your net',
  half: true,
  labelFloor: true,
  width: 900,

  caption:
    // ✂️ W292 (12 Nov 2026), 1,005 -> 824 chars. CUT: "Two more cannot be pictured", the
    // leave-it-for-a-defenceman option and "rarely wrong when you are in trouble". The host
    // (goaltender.md, "The safe outlets") voices all five options in chunk 044 and again in the
    // caption's own chunk 045, directly before the marker ("Fourth, off the glass and out.
    // Rarely wrong when you are in trouble ... but along the glass, never over it"). KEPT, as
    // the instruction that leads the tariff: "Clear along the glass, never over it". KEPT whole:
    // the NHL/IIHF minor, USA Hockey's deliberate-only clause, the Hockey Canada 10.1(v) limb
    // (the host voices it in chunks 046 and 048, in a different form) and the convention sentence (the
    // host voices it in chunk 043, two chunks back).
    'You have the puck behind your own net and three of your five options are drawn, ranked by ' +
    'risk: the short pass to your defenceman on the wall, the rim around the boards to the far ' +
    'winger, and the one to make almost never — the pass into the shaded slot, where a goalie’s ' +
    // ✂️ W469 (18 Nov 2026). CUT the book-by-book tariff (NHL/IIHF/PWHL minor, USA Hockey's
    // deliberate-only clause, Hockey Canada 10.1(v) and CARHA 55(a) with no zone limit). The sole
    // host, goaltender.md, voices "A clear straight out of the rink is a minor under most books,
    // and the next section prices it book by book" in the caption's own chunk, directly before the
    // marker, and the next section's facts lines (NHL/IIHF/PWHL) open in the same chunk; USA Hockey
    // and Hockey Canada follow in the next chunk, CARHA the one after. W469 rules review: "most
    // books" was wrong (it let an IIHF reader think their book might not price it), so the caption
    // carries the six-book split in goaltender.md Common Mistakes' own terms: NHL/IIHF/PWHL from
    // your own end, meant or not (63.2(iii); PWHL 65.2(iii)); Hockey Canada 10.1(a)(v) and CARHA
    // 55(a), a goalie's stick clear, no zone and no intent word; USA Hockey 610(c) deliberate only.
    // ✂️ W470 (18 Nov 2026). CUT the six-book split again, this time because the host's list item 4
    // ("Off the glass and out") now carries it in full in the caption's own chunk, directly before
    // the marker, and the section's facts line carries it voiced alone. KEPT the instruction.
    // ✂️ W507 (19 Nov 2026). The bare slogan "Clear along the glass, never over it." is REPLACED,
    // not cut. Its W292 reason ("the instruction that leads the tariff") went with the tariff in
    // W469/W470, and the sole host voices the identical words in the "In short" line directly after
    // the marker, so the caption and the next sentence a listener hears were the same slogan back
    // to back. It now does the caption's own job, naming the two options the picture does not draw
    // (see "WHY ONLY THREE OF THE FIVE ARE DRAWN" above), and keeps along-not-over inside that.
    // The caption never carried a ⚠️ (W483's "only ⚠" premise was wrong), so no spoken
    // "Important." moves either way.
    'turnover is a shot on an empty net you are standing in. Not drawn: leaving it for a ' +
    'defenceman with time, and clearing along the glass rather than over it. Whether ' +
    'you play the puck at all is your team’s convention rather than a law. Ask, and then be ' +
    'consistent.',

  describe:
    'The defending half of the rink, the defended net at the right, with the goalie ' +
    'standing behind their own net and the puck just beside them. Three dashed lines — the ' +
    'notation for a pass — leave the puck. One runs up the boards at the top of the picture to a defenceman of ' +
    'yours standing on the wall level with the goal line, stopping short of them. One curves ' +
    'around the back of the net and down the far boards toward one of your forwards on the ' +
    'far half-wall, again stopping short. The third arcs over the top of the net and into a ' +
    'shaded region labelled "the slot", shaded as a warning rather than as a target. No ' +
    'opponents are drawn, and no route is drawn for the other two of the five options.',

  // `danger: true` because for a goaltender moving the puck this region means "never
  // send it through here" — the same sense breakouts.mjs shades "the house" in. In
  // the target blue it would read as "aim for this", which is the one notation
  // collision site/scripts/lib/rink.mjs warns about by name.
  zones: [{ points: SLOT_ZONE, label: 'the slot', danger: true }],

  players: [
    { id: 'G', pos: 'G', at: G_BEHIND_NET, label: 'you', labelHint: [-9, -8] },
    // W642 (label floor): inside the circle and ABOVE its dot. Unhinted at 11 px the words sat
    // on the faceoff dot and the renderer knocked the dot out; nothing here uses that dot as a
    // landmark, but a picture of the zone should keep its spots. There is no room for a word
    // this wide above the circle or between it and the boards.
    { id: 'D1', pos: 'D', at: D_STRONG_WALL, label: 'on the wall', labelHint: [-18, -4] },
    { id: 'W', pos: 'F', at: W_FAR, label: 'the far winger' },
  ],

  routes: [
    { from: PUCK_BEHIND_NET, to: PASS_SHORT_END, kind: 'pass' },
    { from: PUCK_BEHIND_NET, to: RIM_END, kind: 'pass', bow: 12 },
    { from: PUCK_BEHIND_NET, to: MIDDLE_END, kind: 'pass', bow: -12 },
  ],

  puck: PUCK_BEHIND_NET,
};

// ---------------------------------------------------------------------------
// 6 · The rim, and the line you may not play the puck past —
//     "Stopping pucks for your defence"
// ---------------------------------------------------------------------------
//
// WHY THIS EARNS A PICTURE RATHER THAN REUSING `the-trapezoid`. That diagram draws
// the SHAPE, with no players and no puck, and it is the right picture for a
// glossary. This one draws the DECISION the shape produces for the goaltender: a
// rimmed puck travels behind the goal line OUTSIDE the trapezoid first and only
// then comes into it, and the whole of the section's instruction is about which
// part of that journey you may touch.
//
// The drawn rim crosses the goal line at y = 31.85, where the trapezoid line is at
// y = 11 — so the picture shows the puck spending real distance in the ice you may
// not play it in, which is the fact a reader with only the words does not picture.
// It comes into the trapezoid and dies at (95, 9), where the trapezoid is 12.64 ft
// wide either side.
//
// GEOMETRY. Bowed +8 so the curve hugs the end boards the way a rim does. Its
// maximum x is 95.25 (at t = 0.869), well inside the 100 ft end boards, and at its
// widest it is 8.3 ft clear of the boards ink. It stops 7 ft short of the
// goaltender, the same clearance `goalie-front-door-back-door` uses for a pass to a
// receiver.
const RIM_START = { at: 'corner:right', dx: 2, dy: 3 };      // (84, 37)
const RIM_KILL_END = { at: 'behind-net', dx: 1, dy: 9 };     // (95, 9)
const G_KILL_RIM = { at: 'behind-net', dx: 1, dy: 2 };       // (95, 2)
const D_COMING_BACK = { at: 'goal-line', dx: 1, dy: -14 };   // (90, -14)

const rimStopOrClear = {
  id: 'goalie-rim-stop-or-clear',
  owner: 'content/positions/goaltender.md',
  title: 'The rim: stop it or clear it',
  half: true,
  labelFloor: true,
  width: 900,

  // SHORTENED 23 Oct 2026 (longest voiced caption, 1,686 chars). Cut because the one host,
  // goaltender.md, voices them in the chunks either side of this caption: the IIHF Situation
  // Handbook detail and the NHL "this document's reading" disclosure (the "What it costs"
  // paragraph immediately after), the book-by-book trapezoid list (the "Get your body in the
  // way" paragraph immediately before), and the Hockey Canada / USA Hockey 614(c) freeze
  // detail (the freeze section two chunks before). The British limb and the freeze limb are
  // kept in short form because neither is voiced in an adjacent chunk.
  // ✂️ SHORTENED AGAIN 8 November 2026 (SG208, 1,133 chars). One host, goaltender.md :698
  // (render 8 Nov, caption opens chunk 44). Cut, each voiced at the same tier or higher in the
  // two bullets directly before the marker (chunk 43) or the "What it costs" paragraph
  // directly after it (chunk 44):
  //   - "the most useful thing you can do is often not a pass at all ... call 'leave it'
  //     early": :694 "Stop a rimmed puck and leave it ... kill it dead behind the net and
  //     leave it stationary ... Call 'leave it' ... say it early". A short "kill it dead and
  //     leave it for your defenceman" is kept so the caption still says what the drawn rim's
  //     end is for. (An earlier note here required a FULL STOP, not an em dash, after "often
  //     not a pass at all", because a live negation running into "kill it dead ..." could be
  //     heard as "not kill it dead". That negation is gone, so the hazard cannot arise; do not
  //     put it back in front of an imperative.)
  //   - "Under the IIHF book, getting out of the way is the rule ... delay-of-game minor":
  //     :700 "Under the IIHF book a pad in the way of a pass is playing the puck" ... "a minor
  //     for delay of game (Situation 27.7)", the very next paragraph.
  //   - "In front of the goal line, and behind it inside the shaded area, blocking a rim with
  //     your pads is completely legal": :695, bold, "In front of the goal line, or behind it
  //     but inside the trapezoid, it is completely legal."
  //   - "The NHL and IIHF books have a trapezoid; USA Hockey, Hockey Canada and CARHA mark
  //     none, but having none still does not free you to freeze the puck out here": :695
  //     "Under USA Hockey, Hockey Canada and CARHA there is no trapezoid ... what those books
  //     bar out there is freezing the puck, not blocking it", with the NHL/IIHF get-out-of-the-
  //     way limb under ⚠️ in the same bullet.
  // KEPT WORD FOR WORD: the trapezoid definition, the rim's path, "Out where it crossed the
  // line, get out of the way and let them have it" (the conservative half, unscoped as it
  // always was until the next sentence scoped it), and the whole British limb -- the host's
  // own British paragraph is :627, in the trapezoid section seven chunks earlier.
  caption:
    'A puck rimmed hard around the boards is coming behind your net, and the shaded area is the ' +
    // SG208 safety review: scope the trapezoid to the books that mark one, so "get out of the way" below
    // is not voiced as universal law (USA Hockey, Hockey Canada and CARHA write none).
    'trapezoid that the NHL and IIHF books mark — the area behind the goal line inside which you are allowed to play it. ' +
    'Follow the rim: it crosses the goal line well outside that area, and only then comes into ' +
    'it. Inside, kill it dead and leave it for your defenceman. Out where it crossed the line, get out of ' +
    // ⚠️ DO NOT reintroduce the phrase "restricted area" into this caption: the IIHF Situation
    // Handbook uses it for the ice behind the goal line you are BARRED from, and the Rule Book
    // uses it for the trapezoid ITSELF (Rule 1.8). goaltender.md flags the clash in terms.
    // W34: the British limb scoped England Ice Hockey's 22.3 to "England and Wales" — a place,
    // where eih_rr.txt 22.2 scopes it to "EIH competitions", and the Elite League plays in
    // England under a Casebook that hands Rule 27 to the IIHF book. Owner: uk_rules.md KT7.
    // The "and where" below keeps that scope question open; do not cut it.
    'the way and let them have it. ' +
    'In Britain, whether England Ice Hockey’s rule suspending the trapezoid still stands, and ' +
    // ⚠️ FULL STOP before "Assume it binds" below: a negation or "unsettled" clause running
    // into three bare imperatives lets a listener hear "don't assume it binds". "Assume it
    // binds" is the conservative half of an unsettled question and it must survive aloud.
    // ⚠️ "the trapezoid binds", NEVER "it binds": the sentence before ends on England Ice
    // Hockey's rule SUSPENDING the trapezoid, so "it" would attach to the suspension and
    // tell a goaltender to assume the trapezoid is OFF.
    'where, is unsettled. Assume the trapezoid binds, ask your league, and look behind the net to see ' +
    'whether the lines are painted.',

  describe:
    'The defending half of the rink, the defended net at the right. The area behind the goal ' +
    'line between the two red trapezoid lines is shaded. A dashed line — the notation for a ' +
    'pass — starts high on the boards at the top of the picture, in front of the goal line, and curves around the ' +
    'end boards behind the net, crossing the goal line far out near the boards and outside ' +
    'the shaded area, then running into it and stopping short of the goalie, who stands ' +
    'behind their own net inside the shaded area. One defenceman of yours is coming back on ' +
    'the far side of the net. No opponents are drawn.',

  // Same five vertices and the same fill as `the-trapezoid` in
  // rink_map_and_glossary.mjs, which owns this region. No outline for the reason
  // that diagram gives: the renderer already paints the two red trapezoid lines,
  // and a second dashed outline drawn on top of them competes with the real
  // marking. No label — see the header note above.
  zones: [{ points: TRAPEZOID_ZONE, stroke: 'none', fill: 'rgba(15,90,143,0.16)' }],

  players: [
    // W642 (label floor): it wraps at 11 px. Unhinted, the upper circle's bottom hash mark
    // ended right where "kill" starts, reading as "| kill it"; this slot clears it.
    { id: 'G', pos: 'G', at: G_KILL_RIM, label: 'kill it and leave it', labelHint: [-18, -2] },
    // Two lines, directly beside him at the top edge of the circle, well above the dot. The
    // unhinted slot put the words across the faceoff dot at the end of a long leader (label
    // audit, 3 Nov 2026); at the 11 px floor (W642) the old one-line slot inside the circle,
    // [-21, -4], ran across the circle's arc at both ends and sat on a 17 ft leader.
    // W646: was [-15, -1]. The bigger two-character triangle (circumradius 4.5) reserves a wider
    // box, the old hint was refused, and the sweep dropped the words into the circle on a leader.
    // One foot further left is the same slot.
    { id: 'D1', pos: 'D', at: D_COMING_BACK, label: 'your defenceman', labelHint: [-16, -1], labelWrap: true },
  ],

  routes: [{ from: RIM_START, to: RIM_KILL_END, kind: 'pass', bow: 8 }],

  puck: RIM_START,
};

// ---------------------------------------------------------------------------
// 7 · The breakaway retreat — "Breakaways"
// ---------------------------------------------------------------------------
//
// WHY THIS EARNS A PICTURE. It is the one goaltending movement in the document
// whose scale is bigger than a glyph. "Meet them well out, then back in on C-cuts,
// matching their speed so the angle stays closed the whole way" describes eight
// feet of travel along a line thirty feet long, and the key has a symbol for
// exactly that motion: `backward`, drawn as a run of overlapping flattened arches
// — horizontal C-cuts — with no arrowhead, which is how §21.1 draws both backward
// marks. This is the corpus's first use of it in a goaltending diagram and the
// section names C-cuts by that name.
//
// THE DEPTH IS AN EXAMPLE AND THE CAPTION SAYS SO. The Breakaways section gives no
// distance for "well out", and none is invented here. Eleven feet from the centre
// of the goal line sits between the two figures the document DOES give elsewhere —
// the top of the crease at six feet, which "Depth is the fundamental decision"
// offers as a rough default for a lone shooter with no pass available, and the
// hash marks at about twenty, which the same section names as a failure mode.
//
// GEOMETRY. The puck is at (49, 3); the line from it to the exact centre of the
// goal line (89, 0) has unit (0.9973, -0.0748). Both goaltender points are
// distances back along that line from (89, 0), so the retreat is drawn on the
// angle rather than merely toward the net:
//   11 ft out: (89,0) + 11 * (-0.9973, 0.0748) = (78.03, 0.82)
//    3 ft out: (89,0) +  3 * (-0.9973, 0.0748) = (86.01, 0.22)
// The carrier's route finishes at (65, 1), which is 13.03 ft from the goaltender —
// outside ARRIVAL.noArrow, so no arrowhead points into him from close range.
const BREAKAWAY_CARRIER = { at: 'blue-line', dx: 20, dy: 4 };  // (45, 4)
const PUCK_BREAKAWAY = { at: 'blue-line', dx: 24, dy: 3 };     // (49, 3)
const CARRY_END = { at: 'high-slot', dx: -4, dy: 1 };          // (65, 1)
const G_MEET_OUT = { at: 'goal-line', dx: -10.97, dy: 0.82 };  // (78.03, 0.82)
const G_RETREAT_TO = { at: 'goal-line', dx: -2.99, dy: 0.22 }; // (86.01, 0.22)

const breakawayRetreat = {
  id: 'goalie-breakaway-retreat',
  title: 'Goalie facing a breakaway',
  owner: 'content/positions/goaltender.md',
  half: true,
  labelFloor: true,
  width: 900,

  caption:
    // W595 (21 Nov 2026), caption-echo census: the bullets directly above the marker (come out and retreat, keep flow,
    // stay on your feet, what to watch) state everything cut here, the coaching split in full with its
    // "ask your goalie coach". KEPT: the "well out" disclosure, which qualifies the drawn position.
    // W604 (21 Nov 2026), short-caption echo: "at their speed, keeping the angle closed and staying on
    // their feet" CUT -- the first and third bullets directly above the marker say both. "well out" kept
    // so the disclosure has its antecedent in the caption itself.
    'A breakaway: the goalie meets the shooter well out and retreats in front of them on C-cuts. ' +
    '"Well out" is a read rather than a distance. ' +
    'No figure is given for it, so the position drawn is an example.',

  describe:
    'The defending half of the rink, the defended net at the right. One opposition forward ' +
    'carries the puck out of the neutral zone toward the net, drawn as a long smooth wave — ' +
    'the notation for skating with the puck — ending well short of the goalie. The ' +
    'goalie is drawn out in front of their net, about eleven feet from the centre of the ' +
    'goal line and on the line from the puck to that centre. A run of flattened arches — the ' +
    'notation for backward skating, the goalie’s C-cuts — leads from them back along that ' +
    'same line to a point three feet out, inside the crease. No other players are drawn: a ' +
    'breakaway is one attacker and you.',

  players: [
    { id: 'F1', team: 'opp', pos: 'F', at: BREAKAWAY_CARRIER, label: 'the shooter' },
    // W642 (label floor): two lines below him. On one line at 11 px it ran across the goal
    // line and the circle's hash marks.
    { id: 'G', pos: 'G', at: G_MEET_OUT, label: 'meet them out', labelWrap: true },
  ],

  routes: [
    { from: BREAKAWAY_CARRIER, to: CARRY_END, kind: 'carry' },
    // No arrowhead on this one, and that is the key's own convention for both
    // backward marks rather than a choice made here.
    { from: G_MEET_OUT, to: G_RETREAT_TO, kind: 'backward' },
  ],

  puck: PUCK_BREAKAWAY,
};

// ---------------------------------------------------------------------------
// 8 · The tip off a point shot — "Reading a tip"
// ---------------------------------------------------------------------------
//
// WHY THIS EARNS A PICTURE. The section's read is a geometric one — "if a forward
// is set up at the goalmouth with their blade in the shooting lane, treat every
// point shot as a probable tip" — and the lane is a line thirty feet long that a
// reader cannot see in the prose.
//
// ⚠️ WHAT THE PICTURE CANNOT DO, AND THE CAPTION SAYS SO. A real net-front tipper
// stands at the edge of the crease, four or five feet from the goaltender. A
// forward's glyph is 7.75 ft of ink across, so two glyphs will not fit in that much
// ice: the tipper is drawn at (76, 3.8), thirteen feet out from the goal line and
// 10.5 ft from the goaltender, which is further off the goalmouth than he would
// really stand. Drawing him where he belongs would put one glyph inside another.
//
// GEOMETRY. The puck is at (27, 18); the line from it to the centre of the goal
// line passes y = 3.77 at x = 76, so the tipper at (76, 3.8) is on the shooting
// lane rather than merely near it. The shot stops at (69, 5.81), which is on the
// same line and 7.28 ft short of him. The goaltender is 2.88 ft out along it, at
// (86.12, 0.84), inside the crease.
//
// ⚠️ THE DEPTH IS A CONSEQUENCE OF WHAT FITS, NOT AN INSTRUCTION, and the caption
// says that too. How deep to play a screened point shot is a live coaching split
// the document flags twice — one school wanting you deeper for time to find the
// puck, and one calling the deep retreat a common error and wanting a close gap —
// and a diagram must not settle it by drawing one of them.
const TIP_POINT = 'point:right';                              // (25, 20)
const PUCK_POINT = { at: 'point:right', dx: 2, dy: -2 };      // (27, 18)
const SHOT_END = { at: 'high-slot', dy: 5.81 };               // (69, 5.81)
const TIPPER = { at: 'goalmouth', dx: -9, dy: 3.8 };          // (76, 3.8)
const G_TIP_DEPTH = { at: 'goal-line', dx: -2.88, dy: 0.84 }; // (86.12, 0.84)

const readingATip = {
  id: 'goalie-tip-from-the-point',
  title: 'Point shot with a tip threat',
  owner: 'content/positions/goaltender.md',
  half: true,
  labelFloor: true,
  width: 900,

  caption:
    'A shot coming from the point with an opposition forward set in the shooting lane, blade on ' +
    // W602 (21 Nov 2026), caption-echo census: "watch the sticks", the probable-tip read and
    // "stay tall and patient" are CUT. The only host says them in the paragraph above, the facts
    // block directly above the marker (Key:, Read:, Technique:) and the first two bullets below.
    // Both "cannot show" disclosures and the depth-split hedge kept.
    'the ice. Two ' +
    'things the picture cannot show. The forward is drawn further out than they would really stand, ' +
    'because two glyphs will not fit in the few feet of real ice between a tipper and a ' +
    'goalie. And the goalie’s depth is a consequence of what fits on the page rather than ' +
    'an instruction, because how deep to play a screened shot from distance is a genuine coaching ' +
    'split — so ask which one your coach teaches.',

  describe:
    'The defending half of the rink, the defended net at the right. An opposition defenceman ' +
    'stands at the point on the goalie’s right with the puck. A double line — the notation for a shot — ' +
    'runs from the puck toward the net and stops part of the way there. An opposition forward ' +
    'stands on that line about thirteen feet out from the goal line, in the shooting lane and ' +
    'clear of the crease. The goalie is on the same line, inside the crease, a little ' +
    'under three feet out from the centre of the goal line. No defenders of yours are drawn: ' +
    'the player who would move that forward is not part of what this picture is about.',

  players: [
    { id: 'D1', team: 'opp', pos: 'D', at: TIP_POINT, label: 'the point shot' },
    // W642 (label floor): two lines above him. On one line at 11 px it ran across the goal line.
    { id: 'F1', team: 'opp', pos: 'F', at: TIPPER, label: 'blade in the lane', labelWrap: true },
    { id: 'G', pos: 'G', at: G_TIP_DEPTH, label: 'stay tall' },
  ],

  routes: [{ from: PUCK_POINT, to: SHOT_END, kind: 'shot' }],

  puck: PUCK_POINT,
};

// ---------------------------------------------------------------------------
// 9 · The corners, not the slot — "Directing the rebound"
// ---------------------------------------------------------------------------
//
// ⚠️ WHAT IS NOT DRAWN, AND WHY IT IS NOT A GAP. The rebound itself has no glyph.
// It is not a pass and it is not a shot, and neither published key has a mark
// meaning "the puck leaves the goaltender in a chosen direction". Reusing the
// dashed pass line for it would give one line style two meanings corpus-wide,
// which the style guide forbids in terms. So this spec draws the shot arriving,
// the attacker standing where the rebound must not go, and the region itself —
// and the caption names the target in words rather than the picture claiming it.
//
// ONE REGION AND NOT TWO. "The corners — wide and low toward the boards, below the
// goal line if you can" is the section's own description of the target, and it is
// a description rather than a polygon: no document in this corpus owns a shape
// called "the corner". Shading one would be this file inventing a region, which is
// the failure the zone checker exists to catch. The slot IS owned, by
// rink_map.md, and its four vertices are the ones used here.
//
// GEOMETRY. The shot comes from the left point, so the goaltender sits below the
// centre line and the attacker in the slot sits above it: the puck at (27, -18)
// gives a line to (89, 0) with unit (0.9604, 0.2788), the goaltender is 6 ft out
// at (83.24, -1.67) and the shot stops 15 ft out at (74.59, -4.18), which is 9 ft
// short of him. The attacker at (74, 6.9) clears the zone's own label box — the
// placer draws "the slot" at the polygon's centroid (68.5, 0) in a box reaching
// y = 2.24 and x = 75.67 — by 0.79 ft of glyph ink, and stays inside the slot,
// whose edge is at y = 7. It was first placed at 6.5, which cleared by 0.39 ft.
const REBOUND_POINT = 'point:left';                            // (25, -20)
const PUCK_REBOUND = { at: 'point:left', dx: 2, dy: 2 };       // (27, -18)
const REBOUND_SHOT_END = { at: 'goal-line', dx: -14.41, dy: -4.18 }; // (74.59, -4.18)
const G_REBOUND = { at: 'goal-line', dx: -5.76, dy: -1.67 };   // (83.24, -1.67)
const SLOT_ATTACKER = { at: 'slot', dx: -2, dy: 6.9 };         // (74, 6.9)

const reboundCornersNotSlot = {
  id: 'goalie-rebound-corners-not-slot',
  title: 'Steering rebounds away from the slot',
  owner: 'content/positions/goaltender.md',
  half: true,
  labelFloor: true,
  width: 900,

  caption:
    'A shot is on its way from the point, and an opposition forward is standing in the shaded ' +
    'slot waiting for what comes off you. A save that puts a rebound into that area has converted ' +
    'a shot from distance into a shot from six feet. When you cannot absorb the puck you have to ' +
    'aim it, and the target is the corners — wide and low toward the boards, named in words here ' +
    'because only the area to avoid is marked. Know who is where before the shot, and be specific ' +
    'about it.',

  describe:
    'The defending half of the rink, the defended net at the right. An opposition defenceman ' +
    'stands at the point on the goalie’s left with the puck, and a double line — the notation for a shot ' +
    '— runs from it toward the net, stopping about nine feet short of the goalie. The ' +
    'goalie is on the line from that puck to the centre of the goal line, six feet out. ' +
    'An opposition forward stands in the slot on the other side of the centre line, inside a ' +
    'shaded region labelled "the slot" and shaded as a warning rather than as a target. No ' +
    'rebound is drawn, and no corner is shaded.',

  zones: [{ points: SLOT_ZONE, label: 'the slot', danger: true }],

  players: [
    { id: 'D1', team: 'opp', pos: 'D', at: REBOUND_POINT, label: 'the shot' },
    // W642 (label floor): two lines above him and to the right of the faceoff dot. On one line
    // at 11 px the words sat under the dot and the renderer knocked it out.
    { id: 'F1', team: 'opp', pos: 'F', at: SLOT_ATTACKER, label: 'waiting for it', labelHint: [4, 10], labelWrap: true },
    { id: 'G', pos: 'G', at: G_REBOUND, label: 'you' },
  ],

  routes: [{ from: PUCK_REBOUND, to: REBOUND_SHOT_END, kind: 'shot' }],

  puck: PUCK_REBOUND,
};

// ---------------------------------------------------------------------------
// 10 · The fifty-fifty puck — "The discipline of not playing it"
// ---------------------------------------------------------------------------
//
// WHY THIS EARNS A PICTURE. "If you lose the race, the net is empty and you are
// behind the play" is a sentence about two distances and one empty net, and all
// three are at rink scale. It is the one thing in this document a still picture
// carries better than the prose does, because the empty net is simply visible.
//
// NO ROUTES, DELIBERATELY. An arrow from the goaltender to the puck would finish
// 6.8 ft from the forechecker with him in its forward half-plane — a hard failure
// of the arrival invariant, and rightly so, because an arrowhead landing on a
// player reads as skating through him. The commitment is carried by where the
// goaltender is standing instead, which is the same device
// `goalie-depth-failure-modes` uses.
//
// THE RACE IS DRAWN AS ONE THE GOALTENDER IS LOSING. The forechecker is 5.4 ft
// from the puck and the goaltender 6.1 ft, which is what "fifty-fifty" looks like
// from the losing side. Nothing about the two figures is claimed as a measurement
// of anything; they exist so the picture does not accidentally show a race the
// goaltender wins, which would teach the opposite of the section.
//
// IN FRONT OF THE GOAL LINE ON PURPOSE. The puck is at (84, 32), which is 5 ft in
// FRONT of the goal line, so no trapezoid question arises and the picture is about
// the race alone. `goalie-rim-stop-or-clear` above is where the line behind the
// goal line is drawn.
const LOOSE_PUCK_CORNER = { at: 'corner:right', dx: 2, dy: -2 };  // (84, 32)
const G_OUT_OF_NET = { at: 'corner:right', dx: 3, dy: -8 };       // (85, 26)
const FORECHECKER = { at: 'corner:right', dx: -3 };               // (79, 34)

const fiftyFiftyPuck = {
  id: 'goalie-fifty-fifty-puck',
  owner: 'content/positions/goaltender.md',
  title: 'The fifty-fifty puck',
  half: true,
  labelFloor: true,
  width: 900,

  caption:
    'A loose puck in the corner, you out of your net for it, and the forechecker closer to it ' +
    // W604 (21 Nov 2026), short-caption echo: "That empty net is what losing a fifty-fifty race costs" CUT
    // -- the bullet directly below the marker and the facts Never: line both say it. Trapezoid limb kept.
    'than you are — so look at where your net is. The puck is in front of the goal line, so the trapezoid is not in play; this picture is ' +
    'only about the race.',

  describe:
    'The defending half of the rink, the defended net at the right, and the net has nobody in ' +
    'it. A loose puck sits in the corner at the top of the picture, in front of the goal line. The goalie is ' +
    'drawn out of their crease and part of the way to it, about six feet away. An opposition ' +
    'forward is arriving at the same puck from the other side and is slightly closer to it ' +
    'than the goalie is. No routes are drawn, and nothing marks who wins the race: the ' +
    'point of the picture is the distance between the goalie and their own empty net.',

  players: [
    { id: 'G', pos: 'G', at: G_OUT_OF_NET, label: 'out of your net' },
    // W642 (label floor): above the circle, between it and the boards. Unhinted at 11 px it sat
    // one line above "out of your net" and overlapping it, so the two read as one two-line
    // label, "the forechecker out of your net".
    { id: 'F1', team: 'opp', pos: 'F', at: FORECHECKER, label: 'the forechecker', labelHint: [-24, 4] },
  ],

  puck: LOOSE_PUCK_CORNER,
};

export default [
  playingTheAngle,
  frontDoorBackDoor,
  angleClosesWide,
  failureModes,
  safeOutlets,
  rimStopOrClear,
  breakawayRetreat,
  readingATip,
  reboundCornersNotSlot,
  fiftyFiftyPuck,
];
