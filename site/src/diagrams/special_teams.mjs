/**
 * Diagrams for content/systems/special_teams.md.
 *
 * The section is the source of truth. Every player and every route below is one
 * its prose describes; where the prose hedges, the caption hedges.
 *
 * TWO THINGS THIS FILE HAS TO GET RIGHT THAT OTHERS DO NOT.
 *
 * 1. COUNT. Special teams is the one place where the two sides are not equal.
 *    Every spec below states its strength in the caption and draws the right
 *    number of glyphs for it: five attackers on a 5-on-4, three killers on a
 *    5-on-3, four killers on a kill. Where the section does not fix where the
 *    other unit stands — the neutral-zone schemes describe the killers and the
 *    puck carrier and nobody else — the missing players are *not invented*, and
 *    the caption says outright that they are not drawn.
 *
 * 2. THE NAME IS THE SHAPE. A 1-3-1 that is not one, three and one teaches the
 *    wrong thing to exactly the reader who needed the picture. So each formation
 *    spec carries the count it must render as, and the frozen positions — not the
 *    arrows — have to produce it.
 *
 * PERSONNEL IS NOT SHAPE. The published key gives shape to position: circle is a
 * forward, triangle a defender. That makes every glyph a personnel claim, and the
 * section is emphatic that "who stands where inside it" is a coaching choice
 * (special_teams.md:75). There is no neutral glyph, so the personnel drawn is
 * disclosed in the caption of every diagram that has to pick.
 *
 * ⚠️ AND BE CAREFUL WHICH HALF IS THE COUNTED ONE, BECAUSE THIS BLOCK HAD IT
 * BACKWARDS AND SO DID pp-131's CAPTION. Both said the 1-3-1's
 * four-forwards-one-defenceman personnel was "coaching-material consensus rather
 * than a measured prevalence". That string is not in special_teams.md, and the
 * section says the opposite at :94 — "The shape is definitional; how many forwards
 * a coach puts in it is a choice, and that choice, unlike the shape, has been
 * measured." The PERSONNEL is the counted half (Cane, roughly 56% of league-wide
 * 5-on-4 ice time, 2016-17, explicitly not a first-unit figure). The UNCOUNTED half
 * is how many teams run this SHAPE rather than an umbrella or an overload. The
 * phrase itself is real but belongs to the shape, which is how
 * how_to_watch_hockey.md:158 uses it — and that document embeds this caption, so
 * the two contradicted each other sixteen spoken units apart.
 *
 * LABELS ARE SHORT ON PURPOSE. The placer sizes a label at roughly 1.6 rink feet
 * per character, so "the bumper — uncovered by design" is a fifty-foot box: it
 * cannot fit anywhere near its own player and lands next to somebody else's, with
 * a leader line nobody traces. The first render of this file put that label beside
 * a half-wall attacker. Everything a label wants to say beyond three or four words
 * belongs in the caption, which is also the only version a listener gets.
 */

// The goaltender, two feet off his goal line. Deep enough that a net-front glyph
// can stand at the edge of the paint without the two circles overlapping — at the
// natural (86,0) the net-front player and the goalie were drawn on top of each
// other in every diagram that has both.
const G_AT = { at: 'crease', dx: 1 };                       // (87, 0)

// The net-front player: "the edge of the blue paint, not inside it", offset to
// the strong side so the glyph clears the goaltender's.
//
// ⚠️ QUOTATION UPDATED 10 September 2026. The corpus no longer says "the edge of the
// blue paint" ANYWHERE — that phrasing put the reader ON the red crease line, which
// IIHF 1.7, USA Hockey's 625(b) Note and Casebook 103 Sit 4, and Hockey Canada's
// Glossary all count as part of the crease. The sites now read "just outside the blue
// paint" / "both feet off the red crease line". ⚠️ THE GEOMETRY ABOVE IS UNAFFECTED and
// still correct; only the quotation went stale. A comment that quotes another file is a
// claim about that file, and it goes stale silently because no checker reads comments.
//
// ⚠️ THIS WAS dx -2, i.e. (82, 4), AND THAT COMMENT WAS FALSE AS DRAWN. Measured
// off the BUILT SVG (site/public/diagrams/pp-131.svg), whose crease path is
// "M 89 -4 L 84.5 -4 A 6 6 0 0 0 84.5 4 L 89 4 Z" — side lines 4.5 ft in from the
// goal line at half-width 4, closed by a 6 ft arc struck from (88.972, 0). The
// nearest crease boundary to (82, 4) is 2.038 ft away, so a 2.9 ft glyph body put
// **0.86 ft of body and 1.24 ft of outlined body inside the blue paint**, and the
// bite it took out of the paint was plainly visible in the render. Six diagrams in
// this file drew it, and both the caption ("on the edge of the blue paint") and the
// `describe` ("just outside the crease") said the opposite of the picture — while
// the corpus is emphatic that a net-front player keeps his feet out of the crease
// (special_teams.md and offensive_zone_play.md both key Rule 69 to it).
//
// At dx -4, i.e. (80, 4), the nearest boundary is 3.823 ft away: **0.92 ft of body
// daylight**, 0.55 ft of outlined-body daylight, and the white halo (a 1.95 stroke
// centred on r 2.9, so 3.875 ft of ink) overlaps by 0.05 ft — half a pixel at the
// 9 px/ft this file renders at, and invisible. It is also the offset faceoffs.mjs
// already uses for its extra attacker.
//
// ASSUMES, and dies if any of them moves: site/src/data/rink.json AS COMMITTED
// TODAY — net-front = (84, 0), goal_line_x = 89, crease_width 8, crease_depth 6,
// crease_arc_radius 6 — and rink.mjs's `straight = 4.5` and glyph radius 2.9.
//
// ⚠️ THE SAME (82, 4) OFFSET IS DEFINED IN game_management.mjs (six-on-five-shape)
// AND A 0.38 ft VERSION AT (81, 3) IN offensive_zone_play.mjs (oz-net-front-screen).
// Neither is this file's to edit and neither has moved. Until they do, three files
// disagree about where the net front is, and game_management.mjs's comment saying
// it uses "the same offset as the power-play diagrams" is no longer true.
const NET_FRONT = { at: 'net-front', dx: -4, dy: 4 };       // (80, 4)

// The 1-3-1 as the opposition power play, for the three penalty-kill diagrams.
// Same five spots as `pp-131` below, so a reader who has seen that diagram is
// looking at the same unit from the other side.
const PP_131_OPP = [
  { id: 'P', team: 'opp', pos: 'D', at: 'centre-point' },     // (25, 0)
  { id: 'H', team: 'opp', pos: 'F', at: 'half-wall:right' },  // (69, 38.5)
  { id: 'H', team: 'opp', pos: 'F', at: 'half-wall:left' },   // (69, -38.5)
  { id: 'B', team: 'opp', pos: 'F', at: 'bumper' },           // (71, 0)
  { id: 'N', team: 'opp', pos: 'F', at: NET_FRONT },          // (80, 4)
];

/* ------------------------------------------------------------------ POWER PLAY */

// "one player at the point (the area just inside the blue line), three across the
// middle of the zone — two on the half-walls ... with a bumper between them in the
// middle of the slot — and one at the net front." Frozen shape: 1 at x=25, 3 at
// x=69-71, 1 at x=80.
//
// ⚠️ THAT QUOTATION HAS BEEN RE-TAKEN. It used to read "one player at the point
// (the blue line)" — text special_teams.md:92 no longer contains, because
// content/foundation/rink_map.md §5 "The point" owns the term and denies it
// (the line numbers once cited here were the pre-split file's): the point is the AREA JUST INSIDE the blue line, not
// the line. The glyph still stands ON the line, at rink.json's `point` anchor,
// and that is deliberate — see the note on `point` in rink.json. Only the words
// changed.
//
// FOUR `describe` STRINGS IN THIS FILE CARRIED THE SAME RETRACTED DEFINITION — "at
// the point on the blue line", in pp-131, pp-overload, pp-2-3 and pk-box — and each
// now says "just inside the blue line". They were literally true OF THE DRAWING,
// because the anchor is on the line; they were false of the term, and a `describe`
// is what a screen-reader user is given instead of the picture. The wording follows
// positions.mjs, which took the same decision for the same reason: the offset is
// smaller than the glyph carrying it, so no drawing can express it and the words are
// the only layer that can. (`describe` is NOT voiced — md_to_speech.py resolves
// `diagram:<id>` to the CAPTION alone — it becomes the SVG's `<desc>`.)
const pp131 = {
  id: 'pp-131',
  title: '1-3-1 power play',
  owner: 'content/systems/special_teams.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  caption:
    'Five attackers on a 5-on-4, the four penalty killers not drawn ' +
    'so the shape reads on its own: one player at the point, three across the middle — two on ' +
    'the half-walls with a bumper between them in the slot — and one at the net ' +
    // ⚠️ "on the edge of the blue paint" places the reader ON the crease line. Under IIHF
    // Rule 1.7 "the marked line belongs to the Goal Crease", so the net-front player this
    // positions is INSIDE it; under USA Hockey a goal is disallowed outright with an attacking
    // player in the crease. This caption is borrowed into center.md, whose own Technique line
    // at :380 says "off the red crease line, not on it" -- two voiced units of one document
    // contradicting each other. The `describe` field already said "just outside the crease".
    'front, just outside the blue paint and off the crease line: under the IIHF book the ' +
    'marked line belongs to the crease. The dashed lines are the four options a half-wall ' +
    'player has at once, drawn as alternatives rather than a sequence; the solid line is the ' +
    'point walking the line laterally. Which formation your team runs, and who stands where ' +
    'inside it, is a coaching choice and not a rule of hockey — and no published count of how ' +
    'many teams run a 1-3-1 rather than an umbrella or an overload was found.',

  describe:
    'Attacking half of the rink, the opposition net at the right, the opposition goalie in ' +
    'the crease. Five own players: one at the point, in the middle and just inside the blue line, ' +
    'two on the ' +
    'half-walls level with the faceoff dots, one bumper in the middle of the slot between them, ' +
    'and one at the net front just outside the crease. The puck is on the top half-wall. Four ' +
    'dashed passing options run from that player: back to the point, inside to the bumper, down ' +
    'to the net front, and across the seam to the far half-wall. A short solid route runs ' +
    'sideways along the blue line from the point. No penalty killers are drawn.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: G_AT },
    // "one player at the point (the area just inside the blue line)" — anchored in
    // the middle of the line, because the job is walking it laterally in both
    // directions. The anchor is schematic: the point is the area inside the line,
    // and rink.json's `point` $comment records why the coordinate stays on it.
    { id: 'P', pos: 'D', at: 'centre-point',      label: 'the point' },
    { id: 'H', pos: 'F', at: 'half-wall:right',   label: 'half-wall' },
    { id: 'H', pos: 'F', at: 'half-wall:left',    label: 'half-wall' },
    // rink.json names this spot for exactly this player: "the middle player of a
    // 1-3-1". "roughly the middle of the slot", between point and net front.
    { id: 'B', pos: 'F', at: 'bumper',            label: 'bumper' },
    // labelHint + labelWrap (W641): two lines above and right of him, between the passing
    // lanes' arrowheads and the goal line. Unhinted (and at HEAD) the words sat below him with a
    // leader, nearer the goalie's glyph than his.
    { id: 'N', pos: 'F', at: NET_FRONT,           label: 'net front', labelHint: [6.5, 11], labelWrap: true },
  ],

  // Deliberately NOT numbered. These are four things available at the same
  // instant — "from here you can reach the point, the bumper, the net front and —
  // through the seam — the far half-wall" — not four things that happen in order.
  // Numbering them would assert a sequence the section does not describe.
  routes: [
    // The point walks the line.
    //
    // ⚠️ THIS LINE USED TO READ 'Ten feet is the section's own "three metres"'. THE
    // SECTION NO LONGER SAYS THAT, and has not since 11 September 2026: the phrase was
    // folklore — one lateral slide along the blue line was taught seven times across
    // three documents in three magnitudes and three units, and no source in `sources/`
    // fixes any of them. All seven were replaced with a stop condition. What the owner
    // says now is a CUE, not a count: its facts line reads "The point walks the line
    // laterally — sliding sideways changes the angle of every passing lane in the zone;
    // keep going until a killer turns their head or shifts across to follow", and the
    // "Point (the quarterback)" bullet under this diagram's own section says outright
    // "How far is feel rather than a measurement: keep sliding until a killer turns
    // their head or shifts across to follow you."
    //
    // ⚠️ SO THE JUSTIFICATION IS GONE, BUT THE GEOMETRY IS NOT UNJUSTIFIED — because
    // nothing a reader receives claims a distance. A route has to have SOME length, and
    // ten feet is proportioned to nothing but VISIBILITY AT THIS SCALE: shorter and the
    // lateral walk does not read as a walk against a 900-wide half sheet. The caption
    // says only "the point walking the line laterally", and the `describe` says only "a
    // short solid route runs sideways along the blue line" — neither states a figure, in
    // the layer a listener hears or the layer a screen reader reads. `shooting.mjs`'s
    // `shooting-lane-and-the-step` took the same decision for the same reason on the same
    // day, and its caption has to work harder because the STEP is what it teaches; here
    // the walk is one of five routes and the stop condition is the section's to voice.
    //
    // ⚠️ DO NOT "RESTORE" A DISTANCE HERE, in this comment or in any reader-facing
    // string. A comment that quotes another file is a claim about that file, and it goes
    // stale silently because no checker reads comments. No count of these is given here
    // on purpose — one would go stale the same way. What is true is that this file alone
    // already carries four of them, each named at the site it corrects: the net-front
    // "edge of the blue paint" quotation, `pp-131`'s "one player at the point (the blue
    // line)", `pk-wedge-plus-1`'s "chases the puck around the perimeter" — which had
    // inverted its own section — and the "it sends the reader to Zone Entries" clause at
    // the head of the PK neutral-zone group below. `shooting.mjs` has a fifth, and that
    // one is the cautionary case: a comment written to RETRACT a stale quotation ended on
    // a stale quotation of its own. If this length ever changes, change it for legibility
    // and say that is why.
    { from: 'centre-point', to: { at: 'centre-point', dy: 10 }, kind: 'skate' },
    { from: 'half-wall:right', to: { at: 'centre-point', dx: 3, dy: 6 }, kind: 'pass' },
    { from: 'half-wall:right', to: { at: 'bumper', dx: -1, dy: 6 }, kind: 'pass' },
    // Stops short of the net-front player, but aimed at him: extended, this route
    // reaches (80, 3.85) and he is at (80, 4). An earlier endpoint stopped the same
    // distance short while pointing nine feet under him, which in the picture read
    // as a pass to nobody.
    // ⚠️ Re-aimed with NET_FRONT. It used to end at (81, 6) aiming at (82, 4); once
    // the receiver moved to (80, 4) that endpoint sat a foot BEYOND him and the
    // arrow pointed past him into the crease. The tip is now 3.16 ft from his
    // centre — clear of the 2.9 ft body, under the halo, which is how a pass to a
    // receiver should land.
    { from: 'half-wall:right', to: { at: 'net-front', dx: -5, dy: 7 }, kind: 'pass' },
    // The seam. Bowed away from the net so it passes wide of the bumper's glyph
    // rather than through it — straight, it runs within two feet of him.
    { from: 'half-wall:right', to: { at: 'half-wall:left', dy: 5 }, kind: 'pass', bow: -10 },
  ],

  puck: { at: 'half-wall:right', dy: -4 },
};

// "three players high, arranged as an arc rather than a flat line ... One apex
// sits highest, in the middle at or just inside the blue line, and the two flanks
// sit lower than the apex on either side ... Below the arc sit two low players."
// Drawn in the MODERN version: lone defenceman at the apex, two forwards down at
// the tops of the circles. The classic version is in the caption, not the picture.
const ppUmbrella = {
  id: 'pp-umbrella',
  title: 'Umbrella power play',
  owner: 'content/systems/special_teams.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,
  numbered: true,

  caption:
    // Read against both hosts 22 October 2026 (special_teams.md "Umbrella — three high" and
    // how_to_watch_hockey.md's count-the-points list). Nothing was wrong; the last sentence
    // pointed at "the classic version" without saying what it is, so a listener could not tell
    // which of the two shapes was drawn. Both versions are now named as the section names them.
    'Five attackers on a 5-on-4, the killers not drawn. This is the modern umbrella: the lone ' +
    'defenceman takes the apex just inside the blue line and two forwards drop to the tops of the ' +
    'circles, so the three high players sit on a deep arc, with two low. There is no bumper: the ' +
    'middle of the slot is vacated on purpose. The two numbered routes are one option among many. ' +
    'In the classic version a forward takes the apex with both defencemen on the flanks near the ' +
    'line, a far shallower arc, so find out which your team runs.',

  describe:
    'Attacking half of the rink, the opposition net at the right. Five own players in an arc and ' +
    'a pair: a defenceman at the apex in the middle just inside the blue line, two forwards ' +
    'lower than them at the tops of the left and right faceoff circles, one forward at the net ' +
    'front outside the crease and one at the side of the net below the goal line. The middle of ' +
    'the slot is empty. Two numbered routes: one, a pass from the top flank up to the apex; ' +
    'two, a shot from the apex past the low side of the screen. No penalty killers are drawn.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: G_AT },
    // "the lone defenceman takes the apex" — "in the middle at or just inside the
    // blue line". Three feet inside, so it reads as inside the zone.
    { id: 'A1', pos: 'D', at: { at: 'centre-point', dx: 3 },   label: 'apex — highest' },
    // "two forwards drop right down to the tops of the faceoff circles". Lower
    // than the apex is what makes it an arc rather than a line.
    { id: 'F', pos: 'F', at: 'top-of-circle:right',           label: 'flank, lower' },
    { id: 'F', pos: 'F', at: 'top-of-circle:left',            label: 'flank, lower' },
    { id: 'N', pos: 'F', at: NET_FRONT,                       label: 'net front' },
    { id: 'S', pos: 'F', at: { at: 'goal-line', dx: -2, dy: -9 }, label: 'side of the net' },
  ],

  routes: [
    { from: 'top-of-circle:right', to: { at: 'centre-point', dx: 7, dy: 6 }, kind: 'pass' },
    // The shot goes to the low side of the screen and stops short of both the
    // net-front player and the goaltender: it is a delivery system for a tip or a
    // rebound, not a route that ends on a glyph.
    { from: { at: 'centre-point', dx: 3 }, to: { at: 'net-front', dx: -5, dy: -4 }, kind: 'shot' },
  ],

  puck: { at: 'top-of-circle:right', dx: -2, dy: 3 },
};

// "four players loaded onto one side of the ice — typically a player below the
// goal line, one in the corner or low circle, one on the half-wall and one at the
// point on that side — with the fifth player weak side as a release valve."
const ppOverload = {
  id: 'pp-overload',
  title: 'Overload power play',
  owner: 'content/systems/special_teams.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,
  numbered: true,

  caption:
    'Five attackers on a 5-on-4, the killers not drawn: four loaded onto one side — below the ' +
    'goal line, in the corner, on the half-wall and at the point — with the fifth alone on ' +
    'the weak side as a release valve. The numbered passes are one cycle among many, not a ' +
    'set play, and who stands where inside it is a coaching choice.',

  describe:
    'Attacking half of the rink, the opposition net at the right. Four own players stacked on the ' +
    'top side of the picture: one below the goal line beside the net, one in the top corner, one on the ' +
    'top half-wall and one at the top point, just inside the blue line. A fifth own player ' +
    'stands alone ' +
    'on the far side, on the edge of the bottom faceoff circle nearer the blue line. Three numbered passes: one, from ' +
    'below the goal line out to the corner; two, up the wall to the half-wall; three, cross-ice ' +
    'to the weak-side player. No penalty killers are drawn.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: G_AT },
    // "a player below the goal line" — beside the net, clear of the goal frame,
    // which occupies x 89 to 92.3 and y plus or minus 3.
    // labelHint (W641): wrapped to two lines inside the circle, left of the first pass, nearer him
    // than the corner man. At LABEL_MIN the words still graze pass 1's badge (the placer warns): no
    // slot that reads as his clears it. [-15.02, -2.25] was the one-line 2.8 ft placement.
    // ⚠️ dy -0.5 is load-bearing for the corner label below: it keeps this two-line block the
    // wrapped-label gap below 'corner'. Any higher and 'corner' is refused and thrown up-left
    // under 'half-wall'; any lower and these words read as nearer the corner man than this one.
    { id: 'F', pos: 'F', at: { at: 'goal-line', dx: 3, dy: 11 },  label: 'below the line', labelHint: [-15, -0.5] },
    // "one in the corner or low circle" — drawn as the corner. The low-circle
    // version put this player directly on the line of the cycle pass beneath him.
    // W641 (LABEL_MIN): 'the corner' -> 'corner' (coordinator's ruling, 1 Dec 2026; the caption's
    // "in the corner" still matches it). At 11 px 'the corner' was wider than the ice between passes
    // 1 and 3 inside the circle, where it sat at 2.8 ft, so the placer threw it up-left under
    // 'half-wall', where the two read as one stacked label nearer the half-wall man. 'corner' fits
    // that gap with almost nothing to spare: labelHint [-6.4, -11] centres it between pass 3's and
    // pass 1's reserves, below pass 1's arrowhead. Move it by more than ~0.1 ft and it is refused.
    { id: 'F', pos: 'F', at: 'corner:right',                      label: 'corner', labelHint: [-6.4, -11] },
    // W641: the old labelHint [-13, 0] is refused at LABEL_MIN (it reaches his own glyph) and was
    // removed; the placer's own slot sets the words just left of him, on the wall.
    { id: 'F', pos: 'F', at: 'half-wall:right',                   label: 'half-wall' },
    { id: 'D', pos: 'D', at: 'point:right',                       label: 'the point' },
    { id: 'F', pos: 'F', at: 'top-of-circle:left',                label: 'release valve' },
  ],

  routes: [
    { from: { at: 'goal-line', dx: 3, dy: 11 }, to: { at: 'corner:right', dx: 2, dy: -6 }, kind: 'pass' },
    { from: 'corner:right', to: { at: 'half-wall:right', dx: 6 }, kind: 'pass' },
    { from: 'half-wall:right', to: { at: 'top-of-circle:left', dx: 2, dy: 6 }, kind: 'pass' },
  ],

  puck: { at: 'goal-line', dx: 1, dy: 7.5 },
};

// "five spots, deliberately stretched to the corners of the danger area — two low,
// one on each side of the net just outside the posts; two high and wide, at the
// tops of the circles or the points; and one in the middle of the slot."
// Drawn at 5-on-3, which is where the section says this is the standard shape, so
// the three killers are drawn too: "a tight triangle around the slot — usually two
// low in front of the net and one high".
const ppSpread = {
  id: 'pp-spread-5on3',
  title: '5-on-3 spread power play',
  owner: 'content/systems/special_teams.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,
  numbered: true,

  caption:
    'Drawn at 5-on-3, where it is the standard shape: two attackers low either side of the ' +
    'net, two high and wide at the tops of the circles though the points are the other ' +
    'option, one in the slot. What is fixed is the spacing, not who plays which spot. The ' +
    'numbered passes cross the royal road rather than going round the perimeter.',

  describe:
    'Attacking half of the rink, the opposition net at the right. Five own players spread wide: ' +
    'two low on the goal line just outside each post, two high and wide at the tops of the left ' +
    'and right faceoff circles, and one in the middle of the slot. Three opposition players form ' +
    'a tight triangle: two just in front of the net either side, one high in the slot. The ' +
    'opposition goalie is in the crease. Two numbered passes: one, straight across from the circle ' +
    'at the top of the picture to the one at the bottom, crossing the middle of the ice; two, ' +
    'from there inside to the player in the middle of the slot.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: G_AT },
    // Three killers, not four: this is a 5-on-3.
    // "two low in front of the net and one high" — a triangle around the slot.
    // Only the high killer is labelled. With a label on each of the three, the
    // placer stacked "the triangle" and "outside the post" side by side in the
    // same corner, anchored on different teams' players.
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'net-front', dx: -3, dy: 7 } },
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'net-front', dx: -3, dy: -7 } },
    // W440: was "the triangle" with no hint, laid along the bottom arc and hash marks of the
    // upper circle, and no hint cleared it (W403). "triangle" is the section's own word ("a
    // tight triangle around the slot") and fitted above him, between the hash marks, at 2.8 ft.
    // W641 (LABEL_MIN): above him there is no longer room for both this label and A5's, and the
    // pass along x 54 walls off the ice to his left; so the word sits left of that pass on a leader
    // that crosses it at right angles, level with him and nearer him than any other glyph.
    { id: 'F', team: 'opp', pos: 'F', at: { at: 'high-slot', dx: -6 },         label: 'triangle', labelHint: [-20.5, -2.5] },

    // Five attackers. "two low, one on each side of the net just outside the
    // posts" — the posts are at y plus or minus 3.
    // Labelled A1..A5, NOT 1..5. A bare numeral in a circle is IIHF 21.1's POSITION
    // numbering — circle-1 is the goaltender, circle-5 the centre — so an IIHF-trained
    // reader took the attacker at the post for a goalie. It also contradicted this
    // diagram's own caption ("what is fixed is the spacing, not who plays which spot"),
    // and collided with the pass-order badges, which are numerals too.
    // W641 labelHints (LABEL_MIN): A1's words wrap to two lines up the ice from him on a leader,
    // the only slot clear of A5's label and the goal line; A3's sit up-left of him, clear of the
    // pass leaving him.
    { id: 'A1', pos: 'F', at: { at: 'goal-line', dx: -1, dy: 8 },   label: 'outside the post', labelHint: [-7, 20], labelWrap: true },
    { id: 'A2', pos: 'F', at: { at: 'goal-line', dx: -1, dy: -8 } },
    // W646 (3 Dec 2026): hint [-18, 5] -> [-19, 5]. A3's triangle grew to circumradius 4.5 (two-character
    // ids), its reserve box now reaches x 49.7, and the old hint's box ended at 50.4, so the hint was
    // refused and the words fell below him onto the blue line. One foot left puts them back above-left
    // of him, where HEAD had them.
    { id: 'A3', pos: 'D', at: 'top-of-circle:right',                label: 'high and wide', labelHint: [-19, 5] },
    { id: 'A4', pos: 'D', at: 'top-of-circle:left' },
    // "one in the middle of the slot" — the slot runs from the goalmouth out to
    // the tops of the circles, so its middle is four feet up-ice of `slot`.
    // labelHint + labelWrap (W641): two lines above him on a leader. Boxed in by the high killer,
    // both low killers and the second pass, no slot at LABEL_MIN reads as his by proximity alone --
    // the words stay nearer a low killer's glyph than his (as at HEAD, where they sat higher still);
    // the leader carries the ownership.
    { id: 'A5', pos: 'F', at: { at: 'slot', dx: -4 },              label: 'middle of slot', labelHint: [-4, 12.5], labelWrap: true },
  ],

  routes: [
    { from: 'top-of-circle:right', to: { at: 'top-of-circle:left', dy: 6 }, kind: 'pass' },
    { from: 'top-of-circle:left', to: { at: 'slot', dx: -8, dy: -5 }, kind: 'pass' },
  ],

  // W646 (3 Dec 2026): (-2, 3) -> (-2.4, 3.3), 0.5 ft straight out from A3's up-left edge. His 4.5
  // triangle put that edge's ink 0.52 ft into the puck; this puts the two back to just touching
  // (-0.02 ft, ink to ink), as they were at HEAD with the 3.6 triangle (-0.07): the puck on his stick.
  puck: { at: 'top-of-circle:right', dx: -2.4, dy: 3.3 },
};

// "two defencemen at the points and three forwards low — one at the net front,
// one in each circle or corner."
const pp23 = {
  id: 'pp-2-3',
  title: '2-3 power play',
  owner: 'content/systems/special_teams.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,
  numbered: true,

  caption:
    // W602 (21 Nov 2026), caption-echo cut: "two defencemen at the points and three forwards low,
    // the puck going low-to-high and back" went; the host's "The shape:" paragraph, its Position:
    // and Action: facts lines, and "The jobs:" just after the marker say it three times.
    'Five attackers on a 5-on-4, the killers not drawn. ' +
    // W590 (20 Nov 2026): the point-count rule contradicted the corpus's own pp-umbrella (lone D at
    // the apex) and pp-overload (one point). Replaced with the shape rule special_teams.md's Common
    // Mistakes now states: read the shape, not the point count.
    // W591 (20 Nov 2026): mirrors the owner's Common Mistakes rule, spread added. Geometry checked:
    // this diagram's third low player N is at (80, 4), the net front, with nobody mid-slot; the
    // spread diagram (pp-spread-5on3) has A5 at (72, 0) mid-slot and two low at (88, +/-8) by the posts.
    'Two at the points with three low and ' +
    'nobody in the middle of the slot is this shape; a spread has two high, one in the middle of the ' +
    'slot and two low beside the posts; a 1-3-1 has one point player and a bumper in the slot; an ' +
    'umbrella has three high in an arc; an overload puts four on one side. Which ' +
    'your team runs is a coaching choice, and that it stays common in rec and youth hockey is ' +
    'an impression rather than a measured share.',

  describe:
    'Attacking half of the rink, the opposition net at the right. Five own players: two ' +
    'defencemen at the left and right points, just inside the blue line, and three forwards low — ' +
    'one in ' +
    'the right faceoff circle, one in the left faceoff circle and one at the net front outside ' +
    'the crease. The middle of the slot is empty. Two numbered routes: one, a pass from the circle at the ' +
    'top of the picture up to the point on that side; two, a shot from the point to the low side of the net front. ' +
    'No penalty killers are drawn.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: G_AT },
    { id: 'D', pos: 'D', at: 'point:right',        label: 'the points' },
    { id: 'D', pos: 'D', at: 'point:left',         label: 'the points' },
    // Only the far circle is labelled: the near one's label landed on the badge
    // of the pass leaving it.
    { id: 'F', pos: 'F', at: 'faceoff-dot:right' },
    { id: 'F', pos: 'F', at: 'faceoff-dot:left',   label: 'one per circle' },
    // labelHint (W641): just above him, left of the goal line. Unhinted at LABEL_MIN the
    // words sat under the near circle, nearer that circle's F than this player.
    { id: 'N', pos: 'F', at: NET_FRONT,            label: 'net front', labelHint: [0, 6.5] },
  ],

  routes: [
    { from: 'faceoff-dot:right', to: { at: 'point:right', dx: 6, dy: -3 }, kind: 'pass' },
    // Low and past the screen, stopping clear of both the net-front player and the
    // goaltender: "not an attempt to score from the point ... a delivery system
    // for a tip or a rebound."
    { from: 'point:right', to: { at: 'net-front', dx: -2, dy: -8 }, kind: 'shot' },
  ],

  puck: { at: 'faceoff-dot:right', dx: 2, dy: -3 },
};

/* ------------------------------------------------------- POWER-PLAY KEY PLAYS */
//
// Of the six plays under "The key power-play plays", four are not drawn here and
// the reasons are not the same reason twice:
//   - THE SEAM PASS is already the drawing: pp-131's dashed half-wall-to-half-wall
//     route above is captioned "the seam", so a second diagram would repeat it.
//   - THE ONE-TIMER is a shooting technique (weight, timing, body position) that
//     Shooting owns, and its one spatial fact — the flank position it is shot
//     from — is already in ppUmbrella's own caption: "where the one-timer lives".
//   - THE ROYAL ROAD is drawn once, in offensive_zone_play.mjs (`oz-royal-road`).
//     shooting.mjs says outright "drawable, and drawn ... Not repeated", and this
//     section itself sends the reader to Offensive Zone Play for the figure.
//   - THE POINT SHOT's one spatial idea — walking the line to change the shot's
//     angle — is pp-131's own solid route. What is left of it is a shot-quality
//     judgement (arrives low, hard, on net, with a body in front), not a position.
//
// The other two earn a diagram because each shows a defensive commitment opening
// a specific gap that the prose describes but cannot make visible on its own.

// ⚠️ THIS WAS dx -3, i.e. (81, -4), AND THE COMMENT ABOVE IT CLAIMED TO MIRROR
// NET_FRONT'S OWN dx (-4) "across the centreline" — it did not; -3 ≠ -4, so the
// mirror claim was false on its face. A corpus-wide crease sweep on 2026-09-07,
// reading the built crease path exactly as the NET_FRONT note above does, found
// the real gap: (81, -4) sits 2.9194 ft from the nearest crease boundary (the
// front arc, not the straight side at |y|=4) — inside the 3.275 ft an own-team
// circle's BODY AND ITS OWN OUTLINE STROKE already reach, by 0.356 ft, and inside
// the 3.875 ft the halo reaches, by 0.956 ft. That is not sub-pixel: at this
// file's 9 px/ft it is roughly 3.2 px of solid glyph outline and 8.6 px of halo,
// both visibly inside the blue paint — unlike NET_FRONT's own 0.05 ft
// (half-a-pixel) halo-only overlap, which is genuinely invisible and is not this.
//
// FIXED to dx -4, i.e. (80, -4) — actually the same offset as NET_FRONT, mirrored
// in dy as the retracted comment intended. Because the crease is symmetric about
// y = 0, this inherits NET_FRONT's own already-audited numbers exactly: 3.823 ft
// to the nearest boundary, 0.923 ft of body daylight, 0.548 ft of outlined-body
// daylight, and the same 0.05 ft (invisible) halo overlap NET_FRONT's own comment
// above already accepts. Re-verified for THIS coordinate, not assumed from the
// mirror claim a second time: nearest_dist(80, -4) = 3.8234 ft, matching
// nearest_dist(80, 4) to four decimal places.
//
// pk-diamond's 'L' ("alone, low") independently sits at the OLD (81, -4) — same
// coordinate, but a triangle (pos 'D'), not a circle, and triangle reach is
// anisotropic: in the ~20-24° direction where this crease is nearest, its own
// halo reaches only 2.8-ish ft off its apex figure, clearing the boundary by
// ~0.11 ft. Checked as part of this fix; not moved, because it does not need to
// be.
const BACKDOOR = { at: 'net-front', dx: -4, dy: -4 };        // (80, -4)

// "The backdoor is the weak-side post ... Whenever the kill's low defender
// commits to the strong side or to the net-front player, it is a 2-on-1 with
// nobody defending it." Drawn generically, off any one formation: a puck holder
// up top, the net-front attacker who occupies the low defender, and the backdoor
// arriver he has stopped covering.
//
// ONLY ONE OF THE TWO NAMED DELIVERIES IS DRAWN. "The pass comes low-to-high-to-
// backdoor or straight across from below the goal line" — the second of those
// runs straight through the goal frame at the true below-the-goal-line spacing,
// which is exactly the route offensive_zone_play.mjs's own backdoor comment
// declined to draw ("a route to the far post runs across the goal mouth, which
// this notation will not draw through"). What is drawn is the high-to-backdoor
// leg of the first delivery: a cross-ice pass from up top, stopping short of the
// receiver on the same 3.16 ft clearance pp-131 uses for its own net-front pass.
const ppBackdoor = {
  id: 'pp-backdoor',
  title: 'The back door on a power play',
  owner: 'content/systems/special_teams.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  caption:
    // W604 (21 Nov 2026), short-caption echo: the commit condition and "Arrive late" CUT -- the definition
    // paragraph two blocks above the marker, the facts Read:/Action: lines and the bold "Arrive late."
    // paragraph directly below say both.
    'The backdoor: the kill\'s low defender is drawn occupied by the net-front player, so nobody ' +
    'is covering the weak-side post, away from the puck. A read off any formation, not a shape of its own.',

  describe:
    'Attacking half of the rink, the opposition net at the right, the opposition goalie in ' +
    'the crease. Three own players: one up top near the point on the top side of the picture, holding the puck; one at the ' +
    'net front just outside the crease, on the top side; and one at the weak-side post outside the ' +
    'crease on the bottom side, arriving late. One opposition defenceman stands low on the top side, close ' +
    'to the net-front attacker rather than the one on the bottom side. A dashed pass runs from the point ' +
    'across the middle of the ice, stopping just short of the weak-side attacker. The other two ' +
    'power-play attackers and the other three penalty killers are not drawn.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: G_AT },
    // "commits to the strong side or to the net-front player" — drawn shading to
    // the net-front attacker, the same offset pk-box's own strong-side low D uses.
    // SG165 labelHint: above D, 0.7 ft right so the words clear the faceoff dot.
    // W558 labelHint (20 Nov 2026): [0.7, 12] put the words across a faceoff dot, the circle and a
    // hash mark. [-9, 7] sits them inside the faceoff circle, below its dot, clear of all three, with a
    // leader to D.
    // W641 (LABEL_MIN): [-9, 7] is refused at the larger size (the words reach the net-front man's
    // glyph); the label wraps to two lines straight above D on a leader, above the faceoff dot.
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'net-front', dx: -4, dy: 10 }, label: 'strong side, low', labelHint: [0, 15.5], labelWrap: true },
    { id: 'N', pos: 'F', at: NET_FRONT,          label: 'net front' },
    { id: 'P', pos: 'F', at: 'point:right',      label: 'puck up top' },
    // `BD` for backdoor, not a bare letter. Every other id in this file is
    // mnemonic (P point, H half-wall, B bumper, N net front, S side, M middle,
    // L low, W wedge) and `K` decoded to nothing — no unused single letter in
    // this roster reads as "backdoor" without inventing one, so this follows
    // the two-character precedent already set by `PP` (puck carrier) in
    // pk-nz-1-3 and pk-nz-1-1-2 below rather than a single stray initial.
    { id: 'BD', pos: 'F', at: BACKDOOR,          label: 'the backdoor' },
  ],

  routes: [
    // Stops 3.16 ft short of the receiver, the same clearance pp-131 uses for its
    // own net-front pass, for the same reason: a pass that lands exactly on a
    // glyph's centre reads as arriving on top of the player rather than at him.
    // ⚠️ RE-AIMED WITH BACKDOOR. This endpoint used to be (78, -3), which was
    // exactly (-3, +1) — magnitude sqrt(10) = 3.1623 ft — off the OLD (81, -4).
    // Moving BACKDOOR to (80, -4) without touching this would have left the tip
    // 2.236 ft from the receiver instead, inside his 2.9 ft body and no longer
    // the distance the comment claims. Kept the same (-3, +1) offset and the same
    // approach line, now anchored to the new centre: (77, -3), still 3.1623 ft
    // from BD and still clear of his body, under his halo.
    { from: 'point:right', to: { at: 'net-front', dx: -7, dy: -3 }, kind: 'pass' },
  ],

  puck: { at: 'point:right', dx: 2, dy: -3 },
};

// "The walk-down is the half-wall player skating the puck down toward the goal
// line and inside rather than passing. It forces a decision: if the kill's low
// defender steps out to you, the net front is free; if they stay, you have a
// shot from the top of the circle with a moving goalie."
//
// THE SECOND BRANCH IS NOT DRAWN. The section's own words for it — a shot "from
// the top of the circle" — name a spot the glossary defines as the *shallow* end
// of the circle, nearer the blue line than the half-wall the carrier starts from
// (rink_map.md §5 "The top of the circle"; rink.json's `top-of-circle` is x 54 against
// `half-wall`'s x 69). A walk-down toward the goal line moves the carrier deeper,
// not shallower, so this diagram does not place a marker for that branch — it is
// spoken in the caption in the section's own words, not drawn as a coordinate
// this file cannot square with the glossary. Flagged in the round's report for a
// content/rules read; not resolved here.
//
// ⚠️ THE FIRST BRANCH'S PASS IS NOT DRAWN EITHER, as of this round's diagram
// review. It used to run from the carry's own end (74,8) to (79.5,7) — an
// endpoint 3.04 ft from BOTH the net-front receiver at (80,4) and the opposition
// D at (80,10), equidistant, and inside the D's own 3.6 ft triangle body before
// even his stroke. That, plus the carry's arrowhead landing only 6.24 ft from the
// same D and his "strong side, low" label all converging on one small patch of
// ice, collapsed into an unreadable cluster. See the note on `routes` below.
// Both branches are now spoken in the caption, not drawn.
//
// FIGURES BELOW ARE THE CURVE'S CLOSEST APPROACH, not a bare endpoint distance —
// measured the same way `check-arrivals.mjs` measures it.
const ppWalkDown = {
  id: 'pp-walk-down',
  title: 'Half-wall walk-down on a power play',
  owner: 'content/systems/special_teams.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  caption:
    // W604 (21 Nov 2026), short-caption echo: the two branches and "Walk toward the dot, not the corner"
    // CUT -- the walk-down paragraph and facts Read:/Never: lines above the marker, and the bold "Walk to
    // the middle" paragraph directly below, carry them. The notes above saying the branches are "spoken in
    // the caption" now mean spoken in the host prose. No safety limb was in this caption.
    'The walk-down: the half-wall player carries the puck down toward the goal line and inside, ' +
    'forcing a decision on the kill’s low defender. Neither answer is drawn.',

  describe:
    'Attacking half of the rink, the opposition net at the right, the opposition goalie in ' +
    'the crease. One own player carries the puck from the top half-wall, drawn with the long ' +
    'smooth wave that means skate and stickhandle, angling down and in toward the goal line and ' +
    'stopping short of the slot. One own player stands at the net front just outside the crease. ' +
    'One opposition defenceman guards low on the same side, between the carrier\'s route and the ' +
    'net-front attacker. The pass that opens to the net front if the defenceman steps out to ' +
    'challenge is not drawn. The other three power-play attackers and the other three penalty ' +
    'killers are not drawn.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: G_AT },
    // Same strong-side-low offset as pk-box and ppBackdoor above: the low
    // defender who has to choose between the carrier and the net front.
    // labelHints (W641), re-tuned at LABEL_MIN: D's words wrap to two lines up and right of him,
    // clear of the carry's arrowhead; N's sit below-left of him, nearer him than the goalie (at HEAD
    // they sat under N nearer the G's glyph); the carrier's sit left of him on the wall, which also
    // ends the leader-hazard relaxation the unhinted slot needed at this size.
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'net-front', dx: -4, dy: 10 }, label: 'strong side, low', labelHint: [6.5, 9.5] },
    { id: 'N', pos: 'F', at: NET_FRONT,          label: 'net front', labelHint: [-10, -7] },
    { id: 'F', pos: 'F', at: 'half-wall:right',  label: 'the walk-down', labelHint: [-19, -2.5] },
  ],

  // ⚠️ THE PASS WAS DROPPED this round, having collapsed into an unreadable
  // cluster with the carry's own arrowhead, the low D's triangle and his "strong
  // side, low" label leader. It ran (74,8)->(79.5,7); that endpoint was 3.04 ft
  // from BOTH the net-front receiver at (80,4) and the opposition D at (80,10) —
  // equidistant, and inside the D's own 3.6 ft triangle body before even his
  // stroke — so the drawing could not say who the pass was to. Re-deriving a
  // legible pass through that gap was not possible without either widening the
  // spacing between the receiver and the D (neither of which this diagram owns)
  // or shortening the pass into meaninglessness, so it is spoken in the caption
  // instead — the same treatment this diagram already gives the shot-from-the-
  // circle branch above. The carry's own endpoint is also pushed further from
  // the D for headroom: dy -14 (74,8) had a closest approach of 6.24 ft to him;
  // dy -16 (74,6) is now 6.54 ft, both comfortably clear of his 4.0 ft of
  // triangle ink but the wider gap is what the labeller needs.
  routes: [
    // Down toward the goal line and inside, angling toward the middle of the ice
    // rather than straight at the low defender's guarding spot — he has to step
    // OUT to reach this path, which is the read the caption states. (Aimed at
    // him instead, this route's arrowhead finished 4.47 ft from an opposing
    // skater and check-arrivals.mjs failed it outright: an arrowhead that close
    // to an opponent, in the direction of travel, reads as skating through him.)
    { from: 'half-wall:right', to: { at: 'faceoff-dot:right', dx: 5, dy: -16 }, kind: 'carry' },   // (74, 6)
  ],

  puck: { at: 'half-wall:right', dy: -4 },
};

/* --------------------------------------------------------------- PENALTY KILL */

// "a rectangle around the slot. Two players high — both forwards, one each side in the
// shooting lanes, taking the point on their side when the power play runs two — and two
// players low, both defencemen, covering the two low corners and the goalmouth."
// W397: this used to read "each responsible for one point". The picture is a 1-3-1 with ONE
// point man, so "one each" could not be drawn; the lanes are true against every set.
// pk-box only: words beside the 1-3-1's letters, so a sighted reader has the key the caption no
// longer voices (W629). PP_131_OPP is shared, so the labels are added here, not to the constant.
// labelHint on H: beside each half-wall man, toward the blue line. Unhinted, the lower one's words
// stacked under 'weak side, low' and read as one label. N takes no hint: every slot tried within
// 14 ft was rejected, and the placer's own slot runs the words across the goal line under their halo.
// W641 (LABEL_MIN): H and B moved out to -15 and -16 ft, because at the larger size the old -12 and
// -11 put the words on their own glyph's reserve and were silently refused (H then sat under the top
// man, directly over 'strong side, low', and 'uncovered' went beside the strong-side D). N now wraps
// to two lines above and right of him; it is still nearer the goalie's glyph than his, as at HEAD
// (one line, right of him) -- no slot clears both the goalie and the two low D at this size, and
// 'net front' is the describe's own phrase, so it is not reworded.
// W645 (3 Dec 2026): N's 'net front' REMOVED. Measured to drawn ink, "net" sat 1.01 ft nearer the
// strong-side D's triangle than N, level with that D -- and defender.md, which hosts this picture,
// tells its reader the two low D "own the net front", so the misreading is the one a defender is
// primed for. No slot reads as N's: a hint search of dx -15..15, dy -12..12 ft (1 ft steps,
// wrapped, one line, and the shorter "screen") had every hint refused -- even the placer's own
// fallback slot fails its "nearer strong side, low's anchor" test -- and the only slots nearer N
// overlap the goalie's reserve. The describe still says "one at the net front".
const PK_BOX_OPP_LABELS = {
  P: { label: 'point' },
  H: { label: 'half-wall', labelHint: [-15, 0] },
  B: { label: 'uncovered', labelHint: [-16, -1] },
};

const pkBox = {
  id: 'pk-box',
  title: 'Box penalty kill',
  owner: 'content/systems/special_teams.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  caption:
    // W590 (20 Nov 2026): ADDED the slide -- special_teams.md's box section ("the box kill slides with
    // the puck rather than rotating ... all four shift together") and Common Mistakes say it, and on
    // winger.md and defender.md this caption is the only carrier beside the marker. "the 1-3-1" ->
    // "the power-play 1-3-1" (the corpus also has a neutral-zone 1-3-1).
    'Four killers, shorthanded 4-on-5, drawn against the power-play 1-3-1 that counters it: two forwards ' +
    'high, one each side in the shooting lanes, and two defencemen low — the strong-side one on the puck when it comes low, ' +
    'the weak-side one on the goalmouth and the backdoor. When the puck moves, all four slide together as ' +
    'one unit — as usually taught, a box kill does not rotate. A box ' +
    'has no single top — describing one means you are describing a diamond. Nobody is ' +
    'assigned to the middle, by design, so the bumper stands uncovered. Which shape a team ' +
    'runs is a coaching choice, and no public count of bases exists.',

  describe:
    'Defending half of the rink, our net at the right and our goalie in the crease. Four own ' +
    'players in a rectangle around the slot: two forwards high, level with the tops of the ' +
    'circles and inside them, and two defencemen low, either side of the net front. Five ' +
    'opposition players in a 1-3-1: one at the point just inside the blue line, two on the ' +
    'half-walls, one ' +
    'bumper in the middle of the slot inside the rectangle with no killer near them, and one at ' +
    'the net front. The puck is on the top half-wall. No routes are drawn.',

  players: [
    { id: 'G', pos: 'G', at: G_AT },
    // "Two players high — both forwards, one on each side". Level with the tops of
    // the circles and inside them: high enough to deny the point, close enough to
    // stay in the shooting lanes.
    // W409 labelHint [-11.9, 6] pinned this label up-left of F, mirroring the lower F's. W641: at
    // LABEL_MIN that slot collides with F's own glyph and is refused. Unhinted, the placer's fallback
    // set the words on the blue line, beside a neutral-zone dot that read as a bullet; [-18, 5] with
    // labelWrap puts them on two lines up-left of F, inside the zone (diagram review, 1 Dec 2026).
    { id: 'F', pos: 'F', at: { at: 'top-of-circle:right', dx: 2, dy: -10 }, label: 'high, in the lane', labelHint: [-18, 5], labelWrap: true },
    // labelHint (W641): 6 ft left of the placer's own slot below him, so the words end short of the
    // bottom circle's faceoff dot instead of knocking it out (the dot is a landmark: see pk-diamond).
    { id: 'F', pos: 'F', at: { at: 'top-of-circle:left', dx: 2, dy: 10 },   label: 'high, in the lane', labelHint: [-6, -10.8] },
    // "two players low, both defencemen, covering the two low corners and the
    // goalmouth". Strong side is the puck side.
    // W409 labelHint [-7.5, 7]: between the faceoff dot and D, 7.5 ft left, which keeps the words
    // clear of the red goal line, the faceoff dot AND the circle's arc (at -4.5 the arc ran
    // through "low"; at -8 the placer rejects the slot and falls back onto the goal line).
    // SG165's [0.7, 12] cleared the dot by sitting level with it and to its right, which ran "low"
    // across the goal line; level with the dot, any slot far enough left to clear the line puts
    // the words on the dot. Previewed before the build: no other label in this file moved except
    // the upper F's, which is pinned above.
    // W641 (LABEL_MIN): the W409 slot is refused at the larger size (it reaches F's glyph and the
    // wrapped net-front label). [-2, 13] sets the words above the faceoff dot on a leader, nearer D
    // than any other glyph; the notes above record the 2.8 ft placements. The dot's top touches the
    // words' baseline under "strong" but no letter covers it, so it is not knocked out; every nearby
    // slot that would lift the words clear of it is refused or reads as another player's.
    { id: 'D', pos: 'D', at: { at: 'net-front', dx: -4, dy: 10 },  label: 'strong side, low', labelHint: [-2, 13] },
    // W407: this label read 'goalmouth', on a glyph 9 ft off the goal line and 10 ft wide of
    // centre. special_teams.md defines the goalmouth as "the immediate net front, within a
    // stick's length of the goal line", so the label named a place the glyph is not in. The
    // goalmouth is this player's DUTY (special_teams.md: "the weak-side D owns the goalmouth
    // and the backdoor"), which the caption now states as the split of duties; the label
    // names his spot, mirroring the strong-side D's. labelHint: the placer's own spot (dx 0)
    // ran the last word onto the red goal line, and W407's [-1.5, -9.7] cleared the line but
    // left the words across the faceoff circle. W409's [-7, -9.7] sits them inside the circle,
    // below D and above the dot, clear of both (previewed before the build).
    // W641 (LABEL_MIN): [-7, -9.7] was refused at the larger size; [-2.5, -7] sits the words just
    // under D, above the dot, nearer him than the bumper or the goalie.
    { id: 'D', pos: 'D', at: { at: 'net-front', dx: -4, dy: -10 }, label: 'weak side, low', labelHint: [-2.5, -7] },

    // W409 (4) labelHint [-11, 0]: level with the bumper on the slot side, in the empty ice the
    // label is about. Unhinted, the placer put it up against the strong-side D's triangle, where it
    // read as his. Previewed: no other label in this diagram moves.
    ...PP_131_OPP.map((p) => ({ ...p, ...PK_BOX_OPP_LABELS[p.id] })),
  ],

  puck: { at: 'half-wall:right', dy: -4 },
};

// "one player high at the apex, two in the middle on either side, and one low. A
// diamond, not a rectangle: it has exactly one player at the top."
const pkDiamond = {
  id: 'pk-diamond',
  title: 'Diamond penalty kill',
  owner: 'content/systems/special_teams.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  caption:
    // W590 (20 Nov 2026): "the 1-3-1" -> "the power-play 1-3-1" (the corpus also has a neutral-zone 1-3-1).
    'Four killers, shorthanded 4-on-5, drawn against the power-play 1-3-1 it exists to answer, with the ' +
    'puck at the point: one high at the apex, two in the middle either side, one low. Exactly ' +
    'one player at the top is what makes it a diamond and not a box. Both middle killers ' +
    'collapse onto the bumper. What it concedes is the low player alone against the net front ' +
    'and a backdoor arriver. Which shape you run is a coaching choice.',

  describe:
    'Defending half of the rink, our net at the right and our goalie in the crease. Four own ' +
    'players in a diamond: one high in the middle between the blue line and the tops of the ' +
    'circles, two in the middle of the zone either side of the slot, and one alone in front of ' +
    'the net. Five opposition players in a 1-3-1: one at the point with the puck, two on the ' +
    'half-walls, a bumper in the middle of the slot between the two middle killers, and one at ' +
    'the net front. One route: the apex applying pressure out toward the point player, ' +
    'finishing short of them and inside them, on the middle shooting lane.',

  players: [
    { id: 'G', pos: 'G', at: G_AT },
    // "one player high at the apex" — up between the tops of the circles and the
    // blue line, close enough to reach the point player and take the lane away.
    { id: 'A1', pos: 'F', at: { at: 'centre-point', dx: 20 }, label: 'the apex' },
    // "two in the middle on either side" — each takes a half-wall, and both
    // collapse onto the bumper, so they sit between the two.
    // labelHint (W641): one line above him and above the faceoff dot, with the dot left clear (the
    // knockout is not used: how_to_watch_hockey.md defines the half-wall by the faceoff dot, so the
    // dot is a landmark). Level with the dot the words covered it, below him the circle's arc ran
    // along them, and at dy 12 they read as the half-wall man's. labelWrap: false keeps it one line,
    // like the lower M's.
    // W645 (3 Dec 2026): dy 11 -> 10. Measured to drawn ink, dy 11 left the words' near end 0.40 ft
    // nearer the half-wall man's glyph than M's; at dy 10 M is nearer by 1.60 ft and the words still
    // clear the faceoff dot (no knockout). Further left at dy 7-9 knocks the dot out.
    { id: 'M', pos: 'F', at: { at: 'faceoff-dot:right', dx: -2, dy: -8 }, label: 'wall and bumper', labelHint: [0, 10], labelWrap: false },
    // labelHint: below the dot. The unhinted slot put the words across the faceoff dot (label
    // audit, 3 Nov 2026). The label above mirrors it (W641).
    { id: 'M', pos: 'D', at: { at: 'faceoff-dot:left', dx: -2, dy: 8 },   label: 'wall and bumper', labelHint: [0, -12.5] },
    { id: 'L', pos: 'D', at: { at: 'net-front', dx: -3, dy: -4 },         label: 'alone, low' },

    ...PP_131_OPP,
  ],

  // "pressure the point player, take away the middle shooting lane". `pressure` draws
  // TWO bars and no arrowhead — §21.1's SUDDEN STOP mark, which this corpus also uses
  // for a pressure route because the one-bar checking-pressure mark of the other key is
  // not offered here. It is NOT "the key's own end mark" for pressure: no published key
  // has a two-bar pressure glyph. It finishes short of the point player and inside him,
  // on the lane, not on his body.
  routes: [
    { from: { at: 'centre-point', dx: 20 }, to: { at: 'centre-point', dx: 7, dy: 3 }, kind: 'pressure' },
  ],

  puck: { at: 'centre-point', dx: 3, dy: -4 },
};

// "three killers hold a tight triangle around the net — two defencemen just off
// the crease edges, one forward at the mid-to-high slot — while the fourth player,
// the '+1', pressures whoever has the puck" (:523).
//
// ⚠️ THIS QUOTATION USED TO END "chases the puck around the perimeter", which is
// not a paraphrase of the section — it is the behaviour the section names as the
// FAILURE. :523: "a +1 who simply follows the puck round the perimeter has broken
// the shape rather than run it", and "a +1 who chases is the counter to this
// system, not the system, and leaves you killing with three players". A comment
// that inverts its own section is worse than one that is merely out of date,
// because this block is the first thing an editor reads and it would have licensed
// redrawing the route around the outside.
//
// The caption and the route below were always right: the route is `kind:
// 'pressure'`, drawn straight out from the goal at the carrier, and the caption
// says so and hedges it — because :523 also says "Exactly how he does that is
// where published descriptions part company, so ask your coach which one you are
// running", and lists three. Do not "reconcile" the drawing to the old comment.
const pkWedge = {
  id: 'pk-wedge-plus-1',
  title: 'Wedge+1 penalty kill',
  owner: 'content/systems/special_teams.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  caption:
    // ✂️ W469 (18 Nov 2026). CUT "also called triangle-and-one" (special_teams.md's heading voices
    // it in the chunk before; how_to_watch_hockey.md names the shape "wedge plus one" only), "four
    // killers, shorthanded" and "five-player" (4-on-5 and 1-3-1 say both), "stay tight" (the
    // triangle is already "tight"), the bare "block shots" (the shot-blocking sentences that follow
    // open on it), "The fourth,", and the +1 route's "whoever has the puck ... at the carrier ...
    // published readings" (special_teams.md voices all three routes in the chunk before;
    // how_to_watch_hockey.md "Teams use the fourth player differently" in the caption's own chunk).
    // KEPT: the W gloss, "drawn wider apart", "do not chase", "one of three published routes and a coaching choice"
    // and every shot-blocking limb word for word. The screening negation now closes on a full stop.
    // ✂️ Caption wave, 20 Nov 2026 (812 -> 804 chars), WORDING ONLY. "drawn" before "against" and
    // the separate "They do not chase." folded into the triangle sentence; the +1 route clause
    // tightened ("here straight out from the goal: one of three published routes, and a coaching
    // choice"). Every shot-blocking limb and the ⚠️ sentence are byte for byte -- how_to_watch_hockey.md
    // voices no shot-blocking technique and says the technique lives in this caption's other host.
    'The wedge+1 penalty kill, 4-on-5, ' +
    'against a power-play 1-3-1 with the puck on the half-wall. Three killers hold a tight ' +
    // W HERE IS *WEDGE*, AND IT IS THE ONLY DIAGRAM IN THE CORPUS WHERE IT IS NOT *WINGER*.
    // Measured: `W` appears on 31 glyphs across 17 diagrams; 29 carry `pos: 'F'` and are
    // wingers, and the two that carry `pos: 'D'` are both here. The shapes are individually
    // right — shape carries position, and a defenceman IS a triangle — but a reader who
    // learned the letter from any of the other sixteen pictures meets a W drawn as a triangle,
    // which is the "a player's shape changed between diagrams" signal the style guide forbids.
    // The gloss goes in the CAPTION and not into new ids: `content/systems/special_teams.md`'s
    // wedge+1 section supplies no letter vocabulary at all — it says "the wedge", "wedge
    // player", "two defencemen", "one forward" and "the +1" — so `WD`/`WF` would be a glyph
    // this corpus invented for one figure, and two-character ids on a triangle render at
    // font-size 2.15 (see the D branch's own note on what that costs on a phone).
    // Plain text, no emphasis marks: a caption is the SVG <title>, the visible figcaption and
    // the string `md_to_speech.py` voices, and none of the three is markdown. Asterisks here
    // would be read out. This was the only caption in the corpus that had any, briefly.
    // ✂️ SHORTENED 24 October 2026 (owner: shorter is better), 1,347 → see diagrams.json.
    // CUT: the reason the defencemen are drawn wide (the gap itself is still disclosed), the two
    // alternative +1 routes (special_teams.md voices all three in the SAME chunk;
    // how_to_watch_hockey.md says "Teams use the fourth player differently, so expect variation"
    // in the PRECEDING chunk), and the NHL-popularity sentence WITH its "unverified" disclosure —
    // the caption no longer makes the claim, so the disclosure has nothing to qualify.
    // KEPT, because how_to_watch_hockey.md voices no shot-blocking technique at all: every
    // shot-blocking limb, word for word, now gathered behind the ⚠️ so it opens the safety clause.
    'triangle around the net and do not chase: two ' +
    'defencemen just off the crease edges, drawn wider apart than they really stand, and one ' +
    'forward at the mid-to-high slot. All three are marked W, for wedge rather than winger. ' +
    // (Caption wave, 20 Nov 2026: the W gloss MOVED to its own sentence after the triangle. In the
    // old order "marked W for wedge rather than winger, hold a tight triangle" put the main verb
    // right after a "rather than" and a comma, the negation-before-separator shape
    // check_caption_negations flags; the gloss now closes on a full stop.)

    // ⚠️ "BLOCK SHOTS" WAS BARE HERE, and this caption is voiced: `md_to_speech.py` resolves
    // `diagram:<id>` to the caption, so a listener got the instruction with none of the
    // technique. The qualification is the owning section's own, from `#### Shot blocking` in
    // `content/systems/special_teams.md` — "Blocking shots is a technique, not an act of
    // courage", "in the lane before the shot, not sliding into it", "Never block from a
    // screening position." Taken verbatim rather than paraphrased, so the caption and the
    // section cannot drift.
    // W541 safety follow-up (20 Nov 2026, safety-reviewer MAJOR): the +1's route ends ~5 ft from
    // a half-wall carrier with the boards behind him, and NEITHER host says anything about checking
    // near this marker (special_teams.md wedge+1 section, how_to_watch_hockey.md PK list). At a
    // no-checking level (USA Hockey 604(a), Hockey Canada 7.3, CARHA 49, where using the boards makes
    // it worse) the picture could read as licence to pin him. So the +1 clause now uses the owner's
    // own job wording (special_teams.md facts: "The +1 pressures whoever has the puck ... do not try
    // to win it") and a level caveat follows the route sentence, as sibling captions carry it.
    // NO NEW GLYPH: a mid-caption ⚠️ would amber the shot-blocking limbs (captionNodes ambers glyph
    // to end). The reviewer's sketch "pressures the puck, not the player," was not used: it puts a
    // negation before a comma and a tail (check_caption_negations shape) and is not the owner's word.
    // The caption is now ~900 chars, accepted by the coordinator: this caveat is a sole-carrier limb.
    // SAFETY RE-READ (20 Nov 2026, MAJOR, permissive): "pressures whoever has the puck without trying
    // to win it" named a PERSON as the target and steered off the puck -- close to USA Hockey 604
    // Note 1 / Casebook Sit. 17's "no effort to legally play the puck" -- and the level sentence rules
    // out only "a hit", not a bump or a pin (Hockey Canada 7.3(a), CARHA 49(a)). Reviewer's Option B
    // now names the aim point: "hurries whoever has the puck, stick on the puck". The note above about
    // the owner's job wording and the rejected "puck, not the player" sketch is kept as the record.
    'The +1 hurries whoever has the puck, stick on the puck, ' +
    // ✂️ W292 (12 Nov 2026), 1,002 -> 969 chars. CUT: ", so ask which one your team runs".
    // special_teams.md voices it in the caption's own chunk 030 (the Convention facts line: "so
    // ask your coach") and in chunk 029; how_to_watch_hockey.md, a spectator page, voices
    // "Teams use the fourth player differently, so expect variation" in chunk 012, directly
    // before. KEPT "a coaching choice", so the route is still not presented as the system.
    // Nothing after the glyph is touched.
    'here straight out from the goal toward the carrier: one of three published routes, ' +
    // W590 (20 Nov 2026): "a 1-3-1" -> "a power-play 1-3-1" above. A handover sentence added here was
    // REMOVED on review: it sat between "The +1 hurries..." and the level caveat, weakening "that
    // pressure"'s antecedent, and both hosts already voice the handover beside the marker.
    'and a coaching choice. Whether that pressure may end in a hit depends on whether your game ' +
    'allows body checking. ' +
    // SAFETY. "Block from close and on your feet, head out of the lane" follows the host's
    // own wording (24 Oct: "hands tucked" replaced -- tucking is the on-ice form, and standing it
    // folds the head into the lane; special_teams.md :803/:808);
    // the other limbs are that section's too. LAST, because the renderer ambers from the glyph to
    // the end of the caption.
    // W362 (16 Nov 2026): the glyph MOVED, no word changed. ~358 chars were amber; now only the
    // injury instruction is ("Block from close and on your feet, head out of the lane..."). The
    // technique, lane-timing and screening limbs stay, word for word, as plain caption text.
    // ⚠️ W609 (21 Nov 2026), SUPERSEDING the "word for word" notes above (W362, W469 and the 24 Oct
    // note): on a safety-reviewer ruling, CUT "Blocking shots is a technique, not an act of courage"
    // and "Half-deflecting a shot your goalie could not see is worse than letting it through cleanly".
    // The cut rests on that ruling: neither sentence is an injury instruction, and
    // how_to_watch_hockey.md :210 hands shot-blocking technique to Special Teams. special_teams.md voices
    // both cut sentences in its Shot blocking section (:773, :778, :789; chunks 044-045, about 13 chunks
    // after this caption's chunk 031) -- NOT beside the marker, where chunks 030-031 carry only the lane
    // and screening limbs, which this caption keeps. KEPT: the lane-timing and screening limb, and the ⚠️ injury instruction, which still
    // sits directly before "Block from close..." and closes the caption.
    'Be in the lane before the shot, ' +
    'not sliding into it, and never block from a screening position. ⚠️ Block from close and on ' +
    'your feet, head out of the lane, hands behind your body with the backs of the gloves out.',

  describe:
    'Defending half of the rink, our net at the right and our goalie in the crease. Three own ' +
    'players form a tight triangle around the net: two defencemen just outside the crease edges ' +
    'either side, and one forward in the slot in front of them. A fourth own player, the +1, is ' +
    'out on the puck side, the top of the picture, between the net and the puck, with a pressure route running ' +
    'outward toward the puck on the half-wall and finishing short of it. Five opposition ' +
    'players in a 1-3-1: one at the point, two on the half-walls with the puck on the top one, a ' +
    'bumper in the middle of the slot shaded to the puck side, and one at the net front.',

  players: [
    { id: 'G', pos: 'G', at: G_AT },
    // "two defencemen just off the crease edges" — the crease is 8 ft wide, so its
    // edges are at y plus or minus 4. Seven feet outside them rather than one or
    // two, because a glyph is six feet across and the net-front attacker they are
    // boxing out is standing on the same ice: at the true distance the two shapes
    // are drawn on top of each other. The tightness is stated in the caption
    // instead, which is the honest place for a thing the picture cannot scale.
    // W641 (1 Dec 2026): 'the wedge' MOVED from this D to the slot W below. At LABEL_MIN no slot
    // beside this D both stayed on the ice and read as his: the words are wider than the ice between
    // him and the boards, and the placer's fallback set them beside the +1, which read as "the +1 is
    // the wedge". The label names the three-man triangle, so it sits on its middle member, where
    // there is open ice. (The 27 Oct hint [4.5, 6] here was the old leader-hazard fix at 2.8 ft.)
    { id: 'W', pos: 'D', at: { at: 'goal-line', dx: -4, dy: 11 } },
    { id: 'W', pos: 'D', at: { at: 'goal-line', dx: -4, dy: -11 } },
    // "one forward at the mid-to-high slot". labelHint (W641): below him and a little up-ice,
    // inside the bottom circle's top (not along its arc), nearer him than either D.
    { id: 'W', pos: 'F', at: { at: 'high-slot', dx: 3, dy: -2 }, label: 'the wedge', labelHint: [-5, -9] },
    // The +1, working outward from the net toward the puck: on the line between
    // the goalmouth and the carrier rather than beside it.
    // labelHint (W641): one line just below-left of him, under the circle's dot rather than
    // across it; unhinted at LABEL_MIN it wrapped and its first line sat on the dot.
    { id: '+1', pos: 'F', at: { at: 'faceoff-dot:right', dx: 8, dy: -2 }, label: 'pressures the puck', labelHint: [-16, -7] },

    ...PP_131_OPP.map((p) =>
      // The bumper "constantly adjusts his angle so a passing lane exists from at
      // least one half-wall" — shaded to the puck side here, which also keeps his
      // glyph off the wedge's slot forward.
      p.id === 'B' ? { ...p, at: { at: 'bumper', dy: 6 } } : p),
  ],

  routes: [
    // W550 (20 Nov 2026): tip moved from (72, 34.5) to (70.6, 31.5) so the +1 aims at the PUCK, as the
    // caption now says ("stick on the puck"): check-arrivals form (p) had the old tip 5.00 ft from the
    // carrier H with a 1.53 ft miss; the new tip is stick-on-puck exempt (puck ~3.4 ft ahead, miss ~0.06).
    { from: { at: 'faceoff-dot:right', dx: 8, dy: -2 }, to: { at: 'half-wall:right', dx: 1.6, dy: -7 }, kind: 'pressure' },
  ],

  puck: { at: 'half-wall:right', dy: -4 },
};

/* ------------------------------------------ PK NEUTRAL-ZONE PRESSURE SCHEMES */
//
// Both of these draw four killers and ONE attacker. The section that hosts them —
// "The four you will meet" — describes the killers' shape and the puck carrier and
// says nothing about where the other four power-play players stand on an entry, so
// the other four are not drawn rather than invented, and both captions say so. Full
// sheet, because a neutral-zone scheme spans both blue lines.
//
// ⚠️ THIS BLOCK USED TO ADD "it sends the reader to Zone Entries for that", AND THAT
// CLAUSE IS FALSE OF THE SECTION IT DESCRIBES. Checked 11 September 2026: the whole
// document links `zone_entries.md` in exactly two places, its Related trailer and the
// POWER-PLAY entries section — nowhere in the PK neutral-zone sections these two
// diagrams sit in. The delegation is real but belongs 250 lines away and to the other
// unit. The substance above — nothing fixes the other four, so they are not drawn —
// stands on the section's own silence and needed no borrowed sentence to hold it up.
//
// ⚠️ AND THAT DELEGATION IS WHY THE ATTACKING-SIDE COMPANION TO THESE TWO IS NOT
// DRAWN. A "five attackers against the four-man wall, through the narrow gate"
// picture for the power-play entries section was proposed and is REJECTED here, so the
// next triage reads it in the file instead of rediscovering it:
//
//   1. ⚠️ IT WOULD HAVE TO INVENT FOUR OF THE FIVE. That section names no entry
//      formation, no lane assignment and no attacker position. Its one spatial
//      sentence is "one or two players arcing back to gather speed and receive
//      already moving forward ... The single swing (one forward swings, one stays
//      wide)" — which fixes two players loosely and no side, no depth and no distance
//      from the line. Inventing the rest is the exact failure convention 1 at the head
//      of this file exists to prevent, and it would be inventing the OWN unit, which
//      is worse than inventing the opposition: a reader takes the shape he is shown
//      for the shape his team runs.
//   2. ⚠️ THE SECTION DISOWNS THE SUBJECT IN ITS OWN WORDS: "The entry toolkit itself
//      — carry, chip, dump, delay, the drive-and-drop, and the data on what each is
//      worth — is in Zone Entries, and everything there applies here. What changes
//      with the extra man is only this:" — and of the six things that follow, two are
//      tracked-data caveats, one is calibration, one is a four-book trapezoid rules
//      passage, and the two spatial ones (the drop, the swing) are the toolkit it just
//      handed to another document. A picture placed under that sentence contradicts it.
//   3. THE EXISTING ALTERNATIVES ARE ALREADY DISPOSED OF. Borrowing `entry-drop-pass`
//      into that section was rejected on the record on three independent grounds, one
//      of which was that it draws a 2-on-2 even-strength rush into a section about
//      bringing five men through four. And `pk-nz-1-3` and `pk-nz-1-1-2` ALREADY draw
//      the wall being entered — in this same document, which is why re-placing either
//      of them there is not available: no diagram appears twice in one document.
//   4. THE SWING ITSELF BELONGS TO ANOTHER OWNER. `neutral_zone_systems.md`'s timing-
//      the-swing section is an open DRAW item with three forwards at three depths;
//      drawing a swing here would build a second maintenance point for it in the voice
//      of the wrong unit.
//
//   What would change the answer: the entries section acquiring its own words for
//   where the five stand. Until it does, the honest picture of that section is the one
//   already on the page from the other side.

// "one forward up on the puck, the other forward and both defencemen in a line
// across the ice behind him." Passive version: "F1 gives token pressure to make
// the power play commit to a side while the three behind back up in unison."
const pkNz13 = {
  id: 'pk-nz-1-3',
  title: '1-3 neutral zone penalty kill',
  owner: 'content/systems/special_teams.md',
  half: false,
  // W641: set for uniformity with the module's half sheets. A full sheet's labels (4.76 ft)
  // are already above LABEL_MIN, so this changes nothing in this picture.
  labelFloor: true,
  width: 900,

  caption:
    // Read against its host 22 October 2026 (special_teams.md "The four you will meet"). Two
    // fixes, no new claims: "in the passive version" trailed the first sentence where it read as
    // a property of the power play, and "the same-side press" was listed beside the 1-1-2 as if it
    // were a separate scheme, when the section makes it the OTHER VERSION OF THE 1-3.
    // W602 (21 Nov 2026), caption-echo cut: the passive 1-3's mechanics (token pressure, the
    // line of three backing up, force a dump-in) went; the host's "The 1-3" bullet in the list
    // directly above the marker says them in full.
    'Four killers, shorthanded 4-on-5, defending the net on the right against a power play ' +
    'attacking from the left. This is the passive 1-3. The 1-3\'s same-side press, ' +
    'the 1-1-2, the retreating box and tandem pressure are the alternatives, so ask which your ' +
    'team plays. Only the power play\'s puck carrier is drawn.',

  describe:
    'The full sheet. We defend the net at the right; the opposition power play attacks from the ' +
    'left. One opposition player carries the puck in the neutral zone on the upper side. Four own ' +
    'players: F1 ahead of the carrier, giving token pressure back toward the puck on the carrier’s ' +
    'inside and finishing short of it; and behind F1 a line of three across the ice — a forward in the ' +
    'middle and a defenceman near each side — each backing up toward our blue line, drawn with ' +
    'the row of separate overlapping arches that means backward skating. Our goalie is in ' +
    'the crease at the right. ' +
    'The other four power-play attackers are not drawn.',

  players: [
    { id: 'G', pos: 'G', at: G_AT },
    // labelHint: below and left of the carrier, on a short leader, a few feet from
    // PP and ~16 ft from F1, the next nearest player. The old [0, 8], above him, was refused
    // every build (it overlapped "token pressure", and the neutral-zone dot sits under that
    // slot) and the placer fell back to [-18.93, -9.46], 3.4 ft off (W644 refused-hint report).
    { id: 'PP', team: 'opp', pos: 'F', at: { at: 'centre-ice', dx: -24, dy: 14 }, label: 'puck carrier', labelHint: [-18, -8] },

    // "one forward up on the puck" — ahead of the carrier, between him and the
    // three-man line, giving token pressure rather than attacking. Twenty-two feet
    // of daylight between him and the line behind him, because a 1-3 drawn with
    // the 1 and the 3 at the same depth is a 4 across.
    // labelHint: above F1, 2 ft higher than the grid-sweep slot the label had been taking (the
    // old [-1.84, -8.02] hint was being rejected), which put the neutral-zone dot inside "token"
    // (faceoff-dot census, 27 Oct 2026).
    // W646 (3 Dec 2026): labelWrap + [3, 10] (was [-1, 12], one line). On one line the 25-ft label
    // ran from above PP to beside the upper D and read as either's (HEAD: 4.14 ft nearer that D's
    // ink than F1's); wrapped at the old hint it was still 1.93 ft nearer PP. Two lines just above
    // F1, clear of the neutral-zone dot, read as his. [4, 11] and [3, 11] are also clean.
    { id: 'F1', pos: 'F', at: { at: 'centre-ice', dx: -10, dy: 12 }, label: 'token pressure', labelHint: [3, 10], labelWrap: true },

    // "the other forward and both defencemen in a line across the ice behind him".
    // Which of the three takes the middle is not stated by the section; drawn with
    // the forward in the middle and the defencemen wide. Spread to plus and minus
    // 26 feet of an 85-foot sheet, because "a line across the ice" that covers
    // only the middle half is not one.
    { id: 'F2', pos: 'F', at: { at: 'neutral-zone-mid' },          label: 'three across' },
    { id: 'D',  pos: 'D', at: { at: 'neutral-zone-mid', dy: 26 } },
    { id: 'D',  pos: 'D', at: { at: 'neutral-zone-mid', dy: -26 } },
  ],

  routes: [
    // W550 (20 Nov 2026): tip (-18, 13) -> (-18.5, 10.7): the old line aimed through PP (check-arrivals
    // form (p): d 6.08, miss 0.25); the new one passes PP's anchor by ~4.1 ft.
    { from: { at: 'centre-ice', dx: -10, dy: 12 }, to: { at: 'centre-ice', dx: -18.5, dy: 10.7 }, kind: 'pressure' },
    // "the three behind back up in unison, refusing to be split" — the key's tight
    // wave, all three the same length, toward their own blue line.
    { from: { at: 'neutral-zone-mid' },          to: { at: 'blue-line', dx: -3 },          kind: 'backward' },
    { from: { at: 'neutral-zone-mid', dy: 26 },  to: { at: 'blue-line', dx: -3, dy: 26 },  kind: 'backward' },
    { from: { at: 'neutral-zone-mid', dy: -26 }, to: { at: 'blue-line', dx: -3, dy: -26 }, kind: 'backward' },
  ],

  puck: { at: 'centre-ice', dx: -24, dy: 9.5 },
};

// "F1 up on the puck, F2 layered behind on the same side forming a wall parallel
// to the boards, two defencemen abreast near the line."
const pkNz112 = {
  id: 'pk-nz-1-1-2',
  title: '1-1-2 neutral zone penalty kill',
  owner: 'content/systems/special_teams.md',
  half: false,
  // W641: set for uniformity with the module's half sheets. A full sheet's labels (4.76 ft)
  // are already above LABEL_MIN, so this changes nothing in this picture.
  labelFloor: true,
  width: 900,

  // W602 (21 Nov 2026), caption-echo cut: the 1-1-2's positions went; the host's "The 1-1-2"
  // bullet two blocks above the marker gives them word for word. NHL-choice disclosure untouched.
  caption:
    'Four killers, shorthanded 4-on-5, defending the net on the right against a power play ' +
    'attacking from the left. This is the 1-1-2. Some coaching material calls this a ' +
    'common NHL choice for neutral-zone pressure; no count of NHL teams was found to ' +
    'confirm it. The 1-3, the retreating box and tandem pressure are the ' +
    'alternatives. Only the power play\'s puck carrier is drawn.',

  describe:
    'The full sheet. We defend the net at the right; the opposition power play attacks from the ' +
    'left. One opposition player carries the puck up the upper side of the neutral zone. Four own ' +
    'players: F1 ahead of the carrier on the same side of the ice with a pressure route ' +
    'running back toward the puck on the carrier’s inside and finishing short of it; F2 stacked behind F1 on that same side, level ' +
    'with F1 along the boards; and two defencemen abreast just in front of our blue line, one ' +
    'either side of the middle. Our goalie is in the crease at the right. The other four ' +
    'power-play attackers are not drawn.',

  players: [
    { id: 'G', pos: 'G', at: G_AT },
    { id: 'PP', team: 'opp', pos: 'F', at: { at: 'centre-ice', dx: -24, dy: 22 }, label: 'puck carrier' },

    { id: 'F1', pos: 'F', at: { at: 'centre-ice', dx: -10, dy: 22 },    label: 'on the puck' },
    // "layered behind on the same side forming a wall parallel to the boards" —
    // same side, same distance off the wall, further back. Fourteen feet behind
    // F1 and sixteen ahead of the defence pair: a 1-1-2 whose three depths are not
    // visibly three depths is not a 1-1-2.
    { id: 'F2', pos: 'F', at: { at: 'centre-ice', dx: 4, dy: 24 },      label: 'F2, same side' },

    { id: 'D', pos: 'D', at: { at: 'blue-line', dx: -5, dy: 14 },  label: 'two abreast' },
    { id: 'D', pos: 'D', at: { at: 'blue-line', dx: -5, dy: -14 } },
  ],

  routes: [
    // W550 (20 Nov 2026): tip (-18, 22) -> (-18.5, 19.3): the old line ran dead through PP (form (p):
    // d 6.00, miss 0.00); the new one misses PP by ~4.2 ft and aims at the puck (miss ~0.05).
    { from: { at: 'centre-ice', dx: -10, dy: 22 }, to: { at: 'centre-ice', dx: -18.5, dy: 19.3 }, kind: 'pressure' },
  ],

  puck: { at: 'centre-ice', dx: -24, dy: 17.5 },
};

export default [
  pp131, ppUmbrella, ppOverload, ppSpread, pp23,
  ppBackdoor, ppWalkDown,
  pkBox, pkDiamond, pkWedge,
  pkNz13, pkNz112,
];
