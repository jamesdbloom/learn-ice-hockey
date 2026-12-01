/**
 * Diagrams for content/technique/puck_handling.md.
 *
 * ⚠️ THIS DOCUMENT HAD NO DIAGRAMS AT ALL, AND AN EARLIER ROUND RULED IT "NOT WORK".
 * That ruling's reasoning was: "body mechanics the rink primitives cannot draw, and a
 * body-mechanics diagram would be checkable by nobody, where every existing diagram is
 * checkable because rink.json fixes the geometry." ⚠️ THAT REASONING IS RIGHT ABOUT MOST
 * OF THIS DOCUMENT AND WRONG ABOUT A FEW SECTIONS, and the line it draws is not the one
 * the plan drew. The plan's word was "spatial". The correct word is POSITIONAL, and the
 * two come apart here more than anywhere else in the corpus:
 *
 *   THIS NOTATION HAS NO FACING. A player is a circle or a triangle with no front, no
 *   back, no shoulders and no hips — site/scripts/lib/rink.mjs says so in terms in the
 *   arrival invariant ("the books partition the circle at the target's shoulder line and
 *   a glyph has no facing"), and scan-before-a-wall-reception's caption says it to the
 *   reader ("this notation has no head, no facing and no stick").
 *
 * So sections that SOUND spatial and are really about which way your body is turned are
 * not drawable at all: "backside and the outside of your hip into the pressure, not your
 * chest"; "do not get square to the boards and stop"; "skate at a shoulder, so they have
 * to turn"; "if they turn their hips to the wall, the middle is open behind them". Every
 * one of those is a facing claim. A picture of two circles cannot make any of them, and a
 * caption that claimed one would be outclaiming its picture.
 *
 * What IS drawable is where the puck is relative to a body, where a second opponent is
 * relative to a teammate, where a puck lies relative to a painted marking, and — added
 * later, and the only full-sheet picture in this file — how much of your own ice is
 * behind the puck with nobody of yours standing in it. That is four diagrams, and they
 * are below.
 *
 * ⚠️ THE FIRST THREE HAVE BEEN RENDERED AND LOOKED AT — at 900 px and at 360 px, as PNGs
 * off to one side of the repository — AND THAT IS NOT THE SAME AS HAVING BEEN BUILT.
 * `build-diagrams.mjs` has still not been run for them, so `site/src/data/diagrams.json`
 * does not contain them and `check_absolutes.py`, which reads captions out of that build
 * product, has still never seen these captions. BUILD BEFORE SHIPPING.
 *
 * ⚠️ THE FOURTH, `the-last-player-back`, HAS NOT BEEN RENDERED AT ALL. Every clearance
 * quoted in its block was computed, and the paragraph immediately below is the reason a
 * computed clearance is not a verified picture. Its zone label was omitted rather than
 * placed, on arithmetic about where the renderer writes a zone label (at the polygon's
 * MEAN, with no collision handling) — and rules_primer.mjs records TWO cases where exactly
 * that arithmetic was believed and the render disagreed. LOOK AT IT BEFORE SHIPPING IT.
 *
 * ⚠️ AND THE RENDER IS WHY THE ARITHMETIC BELOW IS NOT ENOUGH. Every clearance quoted here
 * was computed on the drawn quadratic rather than on the chord, and every label box was
 * read out of the placer's own output rather than guessed — and the picture still shipped
 * three defects that only a render could show: a two-bar end glyph drawn across a passing
 * lane (the arithmetic had measured two infinite lines instead of the mark), a pass whose
 * arrowhead was buried inside the receiver's own halo, and a puck rendering as a diacritic
 * on a goaltender's letter. ARITHMETIC CANNOT TELL YOU WHAT ONE MARK LOOKS LIKE NEXT TO
 * ANOTHER. Each is written up beside the coordinate it moved.
 *
 * ------------------------------------------------------------------------------------
 * WHAT WAS DELIBERATELY NOT DRAWN, WITH THE DIAGRAM THAT ALREADY DRAWS IT
 * ------------------------------------------------------------------------------------
 * Borrowing beats duplicating — switching_positions.mjs states the rule and the renderer
 * announces the owner aloud ("Diagram, from scanning and anticipation."), so a reference
 * costs nothing and a second copy costs a place for the corpus to disagree with itself.
 *
 *   "### Know your out before you get there" — THE PLAN NAMED THIS AND IT IS ALREADY
 *     DRAWN. `scan-before-a-wall-reception` (scanning_and_anticipation.mjs) is the same
 *     instant from the same side of the ice: you on the half-wall in your own end, a
 *     forechecker closing, the support option already in place behind you, and its caption
 *     already teaches that everything in the picture was there to be seen before the puck
 *     arrived. This section links to that document in its own body. ⚠️ THE MARKER IS NOW
 *     PLACED, after the "what scanning is for" paragraph and before the coaching-choice
 *     blockquote — so this entry's action item is DONE and the section is no longer
 *     undrawn. The renderer announces the borrow aloud ("Diagram, from scanning and
 *     anticipation."), so nothing claims this file drew it.
 *
 *     ⚠️ AND A LATER TRIAGE RE-PROPOSED IT ANYWAY, as "all three outs drawn from the
 *     arrival point". THAT BRIEF IS WRONG FOUR WAYS AND THE COMPOSITE MUST NOT BE DRAWN:
 *       (1) THE SECTION NAMES FOUR OUTS, NOT THREE — "a rim, a reverse, a spin to the
 *           middle, or a chip off the wall past the checker". A brief that miscounts the
 *           list it is asking for has not read the list.
 *       (2) NONE OF THOSE FOUR IS THE SECTION'S FIRST OUT. The section asks three
 *           questions in order, and the four-item list is the answer to the SECOND one,
 *           "if nobody is there". The first out is the pass to the low support player.
 *           A picture of the four would teach the FALLBACK as the section's content and
 *           omit the option the section puts first — inverting its priority order.
 *       (3) THE ADDED CLAIM IS A TIME CLAIM. What this section contributes beyond the
 *           four routes is that you decide BEFORE you arrive. A plan view has no time
 *           axis — the same reason given above for "When a simple pass is available",
 *           and stronger here, because the whole section is a decision order rather than
 *           a place on the ice.
 *       (4) ALL FOUR ARE ALREADY DRAWN, and the "Using the boards" entry below lists
 *           them: rim = `breakout-rim` + `winger-dz-rim`; reverse = `breakout-reverse` +
 *           `winger-dz-reverse`; escape along the wall = `corner-escape-routes`; chip
 *           past a checker = `dump-chip-past`. All six ids were confirmed to exist.
 *           The "spin to the middle" is the fifth and it is the one that CANNOT be
 *           drawn: a spin-off is a facing change, and this notation has no facing.
 *           So the composite would be a fifth copy of four existing pictures plus one
 *           thing the notation cannot say.
 *
 *   "### Using the boards" — its drawable half is drawn twice over. The escape along the
 *     wall is `corner-escape-routes` (body_contact_and_battles.mjs); the rim is
 *     `breakout-rim` and `winger-dz-rim`; the reverse is `breakout-reverse` and
 *     `winger-dz-reverse`. What is left of the section — hip and forearm to the wall,
 *     square to the boards versus angled — is facing, and see above.
 *
 *   "### Side-on into the checker" — facing, entirely. Its one positional consequence, that
 *     the puck ends up on the side of you away from the pressure, IS the first diagram
 *     below, so this section's picture already exists under the section that owns the idea.
 *
 *   "### The moves" (the slip) and "### Pushing it into space and skating onto it" —
 *     `dump-chip-past` (zone_entries.mjs) already draws a carrier and a puck taking
 *     separate routes past a defenceman and rejoining behind him, and it draws it at the
 *     blue line, which is where this move is most often played. ⚠️ BUT ITS CAPTION CARRIES
 *     NO ZONE QUALIFICATION, and this document's does: "Slip forward; do not slip out of
 *     trouble" — a failed slip in your own end is a loose puck in front of your own net
 *     with you on the wrong side. A reference to that id therefore needs the qualification
 *     in the prose beside it, because the caption a listener hears will not carry it.
 *     Reported rather than fixed: zone_entries.mjs is not this file's to edit.
 *
 *   "### Attack a shoulder, not the chest" — `show-one-shoulder-open-the-other`
 *     (time_and_space.mjs) draws the inside-shoulder version. What this section adds is
 *     that a well-coached defenceman lines his outside shoulder up with your inside one to
 *     steer you wide — which is a SHOULDER claim and so is exactly the thing that cannot
 *     be drawn. The defenceman's side of it is `forcing-them-outside` and
 *     `rush-gap-and-angle`.
 *
 *   "### In your own defensive zone" and "### Through the middle of the ice" — `the-risk-map`
 *     (risk_management.mjs) grades the ice by what a turnover there costs, which is the
 *     whole of both sections' argument.
 *
 *   "### When a simple pass is available" — THE HIGHEST-DENSITY UNDRAWN SECTION IN THIS
 *     DOCUMENT, AND IT IS NOT DRAWABLE. Its three arguments for the pass are that it
 *     "moves the puck faster than any player can skate", that it "does not leave the puck
 *     sitting on your blade for a defender to poke at", and that it "moves the defence more
 *     than a deke does". The first is a SPEED claim and a plan view has no time axis; the
 *     second is a STICK claim and this notation has no stick symbol; the third needs the
 *     defence drawn twice, before and after, which is a time claim again. What is left —
 *     a carrier, a defender, an open teammate and a dashed pass — is `you-cannot-beat-two`
 *     THIRTEEN LINES BELOW IT IN THE SAME DOCUMENT, whose caption already says "the pass to
 *     the teammate the second defender's arrival has left open". A second copy would be a
 *     near-duplicate on the same screen. The section is also a PRIORITY rule ("look for the
 *     pass first, and only then consider the move"), which is a decision order rather than a
 *     place on the ice.
 *
 *   "### What each position actually needs" — three bullets, one per position, each ending
 *     in a pointer to that position's own document, all three of which carry diagrams.
 *     A single picture of "what a defenceman needs" would be authoring a composite the
 *     section does not make.
 *
 * ------------------------------------------------------------------------------------
 * ORIENTATION, and it is not the same in all four, so each caption says which
 * ------------------------------------------------------------------------------------
 * Three are `half: true`: two drawn in the ATTACKING end (the net at the right is the
 * opposition's) and one in YOUR OWN (the net at the right is yours). That split is forced
 * by the subjects — a puck in your own crease cannot be drawn at the other end.
 * `the-last-player-back` is the exception and is `half: false`, because its claim is a
 * DISTANCE — how much ice lies between the puck and your own net — and cropping to one half
 * would cut off the end the whole argument is about. On that one your own net is at the
 * LEFT, following the corpus's full-sheet habit (`the-risk-map`, `offside-faceoff-location`).
 * Every caption and every `describe` opens by saying which net is where.
 *
 * ⚠️ THIS FILE HAD NO SHADED ZONES AND NOW HAS EXACTLY ONE. The paragraph here used to read
 * "NO SHADED ZONES ANYWHERE IN THIS FILE, on purpose", and its reasoning is still right
 * about the first three: the one region those sections name is the goal crease, and THE
 * CREASE IS ACTUAL PAINT — `rinkSvg` already draws it, filled, on every diagram, so a
 * `zones` polygon over it would put a house tint on a real marking, which is the confusion
 * `reading_ice_hockey_diagrams.md` works hardest to prevent. `the-last-player-back` shades
 * something that is NOT a marking and is not a named region of the ice either: it is the ice
 * behind one particular puck at one particular instant, which moves with the puck. It is
 * drawn `danger: true` — the red warning fill, not the blue "stand here" fill — for the
 * reason `rink.mjs` gives beside those two colours, and it carries NO LABEL, so it names no
 * region and adds no row for `check_zones.py` to compare against another diagram's. That
 * checker compares polygons that claim the same NAME; an unnamed one is out of its scope by
 * construction, which is a limit on the checking rather than a virtue of the drawing.
 *
 * NO RULE NUMBERS IN ANY CAPTION, on purpose. switching_positions.mjs records what
 * happens otherwise: a caption carried "616(b)" and a four-book penalty comparison that
 * appeared nowhere in its document, so no `content/` sweep could ever have reached it, and
 * the sentence was wrong on its own terms as well as homeless. Every rule fact stated in
 * the crease caption below is stated in its own section, in the section's own words, and
 * without a number — so a correction to the section reaches the reader through the body
 * and the facts block, and the caption states nothing a correction would leave stranded.
 *
 * ⚠️ ONE FILED DEFECT IN THIS DOCUMENT IS DELIBERATELY NOT PROPAGATED. Its Common Mistakes
 * entry reads "Catching it is legal in every book", while its own body and trailer record
 * that USA Hockey's playing rules print no such permission and that it comes from the
 * Casebook. The crease caption below is written off the BODY (:301) and not off that
 * sentence, and it does not repeat the "every book" form. Do not "make it consistent" by
 * copying the Common Mistakes wording in here.
 */

// A caption clause that appears in more than one diagram is imported, never
// retyped. The shoulder clause below was missing from this caption entirely; the
// census that found it, and why it is owed wherever the posture is prescribed, are
// in wall_contact_clauses.mjs.
import { SHOULDER_TAIL, WALL_POSTURE_SHORT } from './wall_contact_clauses.mjs';

const OWNER = 'content/technique/puck_handling.md';

/* ===================================================================================
 * 1 · Puck on the far side
 *
 * Section: "### Puck on the far side" — "The foundation. The puck lives on the side of
 * your body away from the pressure. If the checker is on your right, the puck is on your
 * left, and your torso is the wall between them."
 *
 * WHY IT EARNS A PICTURE AND WHY IT IS THE FIRST ONE. It is the only claim in the whole of
 * Puck Protection that is pure geometry: three marks, and the carrier's body between the
 * other two. Everything else in that part of the document is facing, base or grip.
 *
 * DRAWN IN OPEN ICE, NOT ON THE WALL, and that is a decision. The section says nothing
 * about the boards; putting the picture on the half-wall would have imported the whole
 * board-contact problem into a section that is about which side of you the puck is on.
 * The caption still carries this document's boards override, because a picture of a
 * checker on a carrier is one drift away from a wall — but it carries it as the document
 * states it, scoped to the boards, rather than as a caption about open ice pretending to
 * be about contact.
 * =================================================================================== */

// (54, 22) is `top-of-circle:right`, so everything below is an offset from it.

// The carrier. (46, 28) is between the blue line and the faceoff circle — 21 ft inside
// the line, and 23.8 ft from the end-zone dot at (69, 22) against a 15 ft circle, so he
// is outside the paint by 8.6 ft and no mark in this picture touches a painted line.
// 14.5 ft off the side boards at y = 42.5, which is what keeps it "open ice".
const FS_CARRIER = { at: 'top-of-circle:right', dx: -8, dy: 6 };   // (46, 28)

// The checker, on the side of the carrier NEARER THE MIDDLE of the ice, which is the
// commonest way pressure arrives on a carrier who is wide.
//
// 9.49 ft from the carrier, centre to centre. Both glyphs are circles and a circle's ink
// reaches 3.875 ft (r 2.9 plus half the 1.95 halo stroke — GLYPH_INK.forward in
// site/scripts/lib/rink.mjs), so the two halos stop 1.74 ft apart. ⚠️ THAT NUMBER IS THE
// PICTURE'S WHOLE TONE: `support-a-battle-from-outside` puts a pin at 5.85 ft centre to
// centre and says the OVERLAP is what reads as a pin. At 9.49 they are unmistakably two
// players with the pressure on, and unmistakably not a pin — which is right, because this
// section is about a puck under pressure and not about a battle.
//
// ⚠️ HE IS A CIRCLE, NOT A TRIANGLE, AND THE CAPTION SAYS SO RATHER THAN HIDING IT. The
// section says only "the checker". A triangle's ink reaches 4.6 ft (circumradius 3.6 plus
// the 1.0 halo), which at this separation leaves 1.01 ft rather than 1.74 — drawable, but
// the shape would then be asserting that the pressure on a wide carrier comes from a
// defenceman, which the section does not say. A forward was chosen because it asserts
// less, not because it is more likely.
const FS_CHECKER = { at: 'top-of-circle:right', dx: -5, dy: -3 };  // (49, 19)

// THE PUCK — the point of the diagram, so its position is derived rather than picked.
// The pressure runs carrier -> checker = (3, -9), unit (0.3162, -0.9487). "The far side"
// is that unit vector reversed, so the puck sits at the carrier plus 5.85 ft of
// (-0.3162, 0.9487) = (44.15, 33.55), rounded to (44, 33.5) to keep the offsets whole.
//
// 5.85 ft from the carrier's centre. The floor is 4.975 — the carrier's 3.875 ft of ink
// plus the puck's own 1.1 ft radius — so 0.87 ft of clear ice separates the disc from the
// halo. ⚠️ MEASURE THIS AGAINST THE HALO AND NOT AGAINST THE CIRCLE: the body is r 2.9 and
// the ink is 3.875, and a puck placed off the 2.9 would be drawn inside the white ring.
//
// The teaching number is the OTHER one: the puck is 15.34 ft from the checker and the
// carrier is 9.49 ft from him. The carrier is nearer the pressure than his own puck is,
// by 5.85 ft, and that is what "your torso is the wall between them" looks like in plan.
const FS_PUCK = { at: 'top-of-circle:right', dx: -10, dy: 11.5 };  // (44, 33.5)

const puckOnTheFarSide = {
  id: 'puck-on-the-far-side',
  title: 'Puck on the far side',
  owner: OWNER,
  half: true,
  labelFloor: true,
  width: 900,

  caption:
    // 23 Oct 2026: the opening "Puck protection in open ice; the geometry is the same anywhere
    // on the sheet" described the picture's setting rather than the play, so it now leads on the
    // instruction (the host's own "Position:" facts line, puck_handling.md "Puck on the far side").
    // "anywhere on the ice" keeps the only teaching content the old lead had.
    'Keep the puck on the side of you away from the checker, anywhere on the ice. Here the ' +
    'checker is nearer the middle of the ice and the puck is on the other side of ' +
    'you, so your body is the wall between them: nine and a half feet from the checker to you, ' +
    'fifteen to the puck. ' +
    // 22 Oct 2026: the drawing notes (glyph has no front, stick not drawn, checker can be anyone,
    // no contact shown) were the picture describing itself and were cut. The one teaching limb
    // in them is kept, in the host's own words (puck_handling.md "Puck on the far side" Position:
    // facts line).
    // W602 (21 Nov 2026), caption-echo cut: that limb ("Keep your blade on the far side of the
    // puck too ...") went; the last bullet of the host's list directly above the marker and its
    // Position: facts line both say it. The ⚠️ limb and WALL_POSTURE_SHORT are untouched.
    // ⚠️ DEMOTED 22 October 2026 to the short form (owner ruling 23 Sep: the full posture belongs
    // where the page is ABOUT board contact). This picture is drawn in open ice and shows no
    // contact; the full posture, the shoulder hedge, USA Hockey's light-hit warning
    // (sources/ibc.txt:1570) and the walking-speed finding all live in the host's own boards
    // passage below the marker -- puck_handling.md's "Where this stops being puck protection and
    // becomes a safety problem" paragraph and its Priority: facts line ("Never turn your back ...
    // Skates parallel, forearm and hip to the wall, head up, chin off your chest"). The caption
    // keeps the prohibition, "however slowly they come" (the page's own Key focus wording, which
    // carries the not-only-at-speed point), and WALL_POSTURE_SHORT. The old lead, "this
    // document's own override outranks every word of it", was the corpus narrating itself.
    '⚠️ And at the boards or in open ice, never turn your back to anyone coming at ' +
    'you and never duck, however slowly they come. ' + WALL_POSTURE_SHORT,

  describe:
    'The attacking half of the rink, the opposition net at the right and their goalie in the ' +
    'crease. Two skaters, both in open ice toward the top of the picture, between the blue line and ' +
    'the faceoff circle and well clear of the boards. An own-team forward, an open circle, is the ' +
    'carrier. An opposition forward, a solid circle, stands about nine and a half feet from the carrier, ' +
    'below and slightly ahead of them — that is, on the side nearer the middle of the ice. The puck ' +
    'is a small solid dot drawn just under six feet from the carrier on the opposite side of them ' +
    'from that opponent, toward the boards, so the carrier\'s glyph lies between the puck and the ' +
    'checker and the puck is about fifteen feet from the checker. No routes are drawn, no region is ' +
    'shaded, and no stick, head or body facing is drawn, because the notation has symbols for none ' +
    'of them.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: { at: 'crease', dx: 1 } },   // (87, 0)
    // Short labels on purpose. `placeLabels` measures a label at 0.56 of the type size a
    // character, so at the half-sheet size of 2.8 ft that is 1.57 ft a character: 'you' is
    // 4.7 ft wide and 'pressure' 12.5 ft, against 'puck on the far side' at 31 ft, which
    // would have spanned from x 30 to x 61 and could not have avoided the faceoff circle.
    // The caption does the teaching; the labels only have to name the two glyphs.
    //
    // WHERE THE PLACER ACTUALLY PUTS THEM, read out of `playSvg`'s output rather than
    // predicted: 'pressure' takes the (0, -7.5) offset to (49, 11.5), spanning x 42.7 to
    // 55.3, and the faceoff circle's near edge at that y is x 58.3 — clear by 3 ft.
    // 'you' takes (0, +8) to (46, 36), spanning x 43.6 to 48.4, where the circle's near
    // edge is x 63.6 and the dasher is 6.5 ft further out. Neither label lands on paint.
    //
    // ⚠️ THIS GLYPH READ `A1` AND THAT WAS BACKWARDS. The style guide reserves `A1 A2`
    // for "attackers, where the section counts them"; here the READER is the attacker —
    // he has the puck — so `A1` was hung on the CHECKER. A census of the corpus's other
    // uses of that pair found every one of them on an attacking player. Generic `F` and
    // `D` are permitted "where a diagram genuinely does not distinguish individuals",
    // and this section says only "the checker", so `F` is what it gets: the fill already
    // says which team, and the label already says which job.
    { id: 'F', team: 'opp', pos: 'F', at: FS_CHECKER, label: 'pressure' },
    { id: 'F',  pos: 'F', at: FS_CARRIER, label: 'you' },
  ],

  // NO ROUTES. The section is a statement about one instant and about no movement at all;
  // a `pressure` route on the checker would have said he is arriving, which is a different
  // claim and one the section does not make. His position carries the direction.
  routes: [],

  puck: FS_PUCK,
};

/* ===================================================================================
 * 2 · Where the puck is, not where you are
 *
 * Section: "### If the puck pops up, do not grab it" — and specifically its middle, which
 * the document states twice: "it is the puck that has to be in the crease, not you", and
 * the ```facts line "Whether it is a penalty shot turns on where the puck is, not where
 * you are, in all five books".
 * (That line said "all four books" until 25 September 2026, when CARHA Rule 5(c) and 58(c)
 * were verified and the claim was widened. A comment quoting another file goes stale silently.)
 *
 * WHY A RULES PICTURE EARNS A PLACE IN A TECHNIQUE DOCUMENT. The consequence is a penalty
 * shot against your own team, and the thing that decides it is a LOCATION — the one kind
 * of claim this notation makes natively. The confusion the section exists to clear up
 * ("I was outside the crease, so I'm fine") is a confusion between two positions, and two
 * positions are exactly what a plan view can put side by side.
 *
 * ⚠️ WHAT THE PICTURE CANNOT DO, AND THE CAPTION SAYS IT RATHER THAN GLOSSING IT. The
 * section's other half is that the crease is a VOLUME running up to the top of the goal
 * frame, so a puck caught in the air over the paint is a puck in the crease. A plan view
 * has no height. The caption states that limit in the section's own terms and does not
 * pretend the drawing carries it.
 *
 * ⚠️ NO PAIR, AND THE REASON IS THE ONE switching_positions.mjs MEASURED. The obvious
 * design is two pictures differing only in which side of the crease line the puck is on.
 * The puck is a 1.1 ft disc and it is the LEAST SALIENT MARK ON THE PAGE; that file's
 * whole rebuild exists because a reader absorbs the most salient difference first and the
 * caption second. One picture, drawn as the expensive case, with the cheap case in words.
 *
 * NO `zones` POLYGON. The crease is genuinely painted and `rinkSvg` already fills it.
 * ------------------------------------------------------------------------------------
 * GEOMETRY OF THE CREASE, from site/scripts/lib/rink.mjs and rink.json rather than from
 * memory: the goal line is x = 89; the crease's straight sides run 4.5 ft in from it at
 * |y| = 4, and a 6 ft arc closes them, bulging into the zone. The arc's centre is at
 * x = 84.5 + sqrt(36 - 16) = 88.97, y = 0, so the crease reaches x = 82.97 on the centre
 * line — which is rink.json's own "the crease reaches x = 83 on the middle".
 * =================================================================================== */

// YOUR GOALTENDER, pushed well off the centre line so the puck can be drawn where the
// reader can see it. A goaltender is a bare letter with no halo and `glyphCovers` treats
// him as covering nothing, so the only constraint here is legibility.
//
// ⚠️ HE WAS AT (85, -1.5) AND THE PUCK AT (86, 2), 3.64 ft APART CENTRE TO CENTRE, AND
// THAT IS NOT THE MEASUREMENT THAT MATTERS. `glyphCovers` returns false for `pos === 'G'`,
// so nothing in the placer or the checkers protects the space round him — but a bold `G`
// at font-size 4.6 has a cap about 3.31 ft tall, reaching 1.71 ft above its own anchor,
// and the puck is a disc of radius 1.1. At 3.64 ft that left 0.69 ft of white between the
// disc and the letter, and rendered at 4x the puck read as a diacritic on the goaltender's
// G. THE WHOLE DIAGRAM TURNS ON WHERE THAT PUCK IS. Now 4.71 ft apart, which is 1.89 ft of
// clear ice — measured letter-edge to disc-edge, not anchor to anchor. (dy -2.3 bought
// 2.09 ft and put the letter's foot on the crease's own side line; 0.2 ft of it went back.)
//
// The crease is 8 ft across and 6 ft deep, so 4.71 ft is close to the most this picture
// can offer: the letter needs |y| <= about 2.35 and x >= about 85.8 to keep its own corners
// inside the arc, and the disc needs |y| <= 2.9 and to stay 4.9 ft of the arc centre.
const CR_G = { at: 'crease', dx: 0.3, dy: -2.1 };                  // (86.3, -2.1)

// THE PUCK, INSIDE THE CREASE, and now on the far side of the goal mouth from him.
// (86, 2.6) is 3.95 ft from the arc centre (88.97, 0) against the 6 ft arc, and |y| = 2.6
// against the 4 ft sides — inside on both tests, with the disc's own 1.1 ft radius
// reaching y = 3.7 and x = 84.9 (where the arc is at x = 84.25), still inside on both.
// ⚠️ (85, 3) WAS TRIED FIRST AND REJECTED: the disc's edge would have run to y = 4.1, over
// the crease's own side line, so the mark the whole picture turns on would have been drawn
// straddling the boundary it is supposed to be inside. (85.5, 2.6) was rejected for the
// same reason on the other axis — its left edge at x = 84.4 against an arc at x = 84.25.
const CR_PUCK = { at: 'crease', dy: 2.6 };                         // (86, 2.6)

// YOU, OUTSIDE THE CREASE ON BOTH TESTS AND VISIBLY SO. (79, 7): |y| = 7 against the 4 ft
// side lines, and 12.18 ft from the arc centre (88.97, 0) against the 6 ft arc.
//
// A TRIANGLE, because this is a skater in front of his own net and the document's own
// position section puts a defenceman there ("retrievals with your back to pressure").
// The section itself says only "a skater", so the caption discloses the choice.
// The triangle is drawn apex toward +y with circumradius 3.6, so its vertices sit at
// (79, 10.6), (82.12, 5.2) and (75.88, 5.2), and the 1.0 ft halo reaches that far again
// outward. ⚠️ THE BINDING CLEARANCE IS TO THE CREASE'S NEAR CORNER AT (84.5, 4), where the
// straight side meets the goal-line end of the arc: that corner is 2.67 ft from the
// nearest vertex, so 1.67 ft of clear ice once the halo is counted. THE GLYPH IS OUTSIDE
// THE PAINT AND IT IS OUTSIDE IT BY UNDER TWO FEET, which the caption's whole claim rests
// on — render it and look rather than trusting this line.
// Centre to centre he is 8.27 ft from the puck; the nearest vertex, (82.12, 5.2), is
// 4.67 ft from it, leaving 2.57 ft of clear ice once the puck's 1.1 ft radius and the
// triangle's own 1.0 ft halo are counted.
// 18.03 ft from the end-zone dot at (69, 22) against a 15 ft circle, so he is clear of
// the paint there too.
const CR_YOU = { at: 'goal-line', dx: -10, dy: 7 };                // (79, 7)

const wherethePuckIs = {
  id: 'the-puck-decides-not-you',
  title: 'In most books the puck decides, not you',
  owner: OWNER,
  half: true,
  labelFloor: true,
  width: 900,

    // ⚠️⚠️ THE BOOK COUNT, AND WHY IT IS NOW SAFE IN BOTH HOSTS (re-checked 22 October 2026).
    // This comment used to say the caption carried NO count, because puck_handling.md did not
    // name the PWHL and counted five while center.md counted six. Both hosts now name all six
    // books and make the same split, so "five of the six" agrees with each of them:
    //   puck_handling.md, the crease paragraph above the marker: "In five of the six books it is
    //     the puck that has to be in the crease, not you; Hockey Canada writes it both ways round";
    //   center.md's ```facts line: "in five books the puck's location decides, not yours (NHL 67.4
    //     and 63.6; IIHF 63.6; PWHL 65.6; CARHA Rule 58(c); USA Hockey 614(b))", with its Hockey
    //     Canada line beside it.
    // Primary text read this session: NHL/PWHL "If the puck is in the crease, penalty shot. If the
    // puck is outside the crease and gathered into the body of a player ... who is inside the
    // crease, minor penalty" (pwhl_rules.txt); USA Hockey 614(b) "the decision as to whether the
    // puck is in the crease is made at the moment the infraction occurs" (usah.txt); CARHA 58(c)
    // "while the puck is within their goal crease" (carha_2026.txt); Hockey Canada 4.11(a)(v)
    // "while the puck is in the goal crease" (hc.txt), with 10.2(a)(v) the where-you-are test
    // handled below. "Every book" stays the form for the claims that hold in all six (the
    // penalty shot, the goalie exemption, the crease as a volume).
    // ⚠️ THE TITLE CARRIES THE SAME SCOPE ("in most books"), because a title is read before the
    // caption and "The puck decides, not you" unscoped was false under Hockey Canada.
    // ⚠️ THE LESSER OPTION WAS ALSO GIVEN TO THE REFEREE, AND IT IS NOT THE REFEREE'S. CARHA prices this act: Rule 58(c) awards the penalty shot "when a defending player (except the
    // goalkeeper) deliberately falls on the puck, holds or gathers the puck into their body in any
    // manner, or picks up the puck with their hand, while the puck is within their goal crease. No
    // other penalty shall be assessed." (carha.txt:2819-2828) — read past the mark: that last
    // sentence is what makes USA Hockey's alternative unique, so "that book alone" survives —
    // doubly, because PWHL Rule 65.6 (pwhl_rules.txt:5765-5775) is flat the same way: "No
    // defending player, except the goalkeeper, will be permitted to fall on the puck ... when the
    // puck is within the goal crease ... a penalty shot shall be ordered against the offending
    // Team, but no other penalty shall be given." That sentence also carries the PWHL's goalkeeper
    // exemption, and PWHL Rule 1.7 (pwhl_rules.txt:863-864) carries the volume in the NHL's own
    // words: the crease area "shall include all the space outlined by the crease lines and
    // extending vertically four feet (4') to the level of the top of the goal frame."
    // CARHA Rule 5(c) carries the volume too, almost the NHL's own sentence:
    // the crease area "shall include all the space outlined by the crease lines and extending
    // vertically to the level of the top of the goal frame." (carha.txt:546-548)
    // ⚠️ AND THE ELECTION IS NOT THE REFEREE'S. USA Hockey Rule 406(a) (usah.txt:2646-2653): "the
    // non-offending team may, prior to the penalty shot, elect that the minor or bench minor
    // penalty be assessed ... in lieu of the penalty shot." The caption had given the choice to the
    // official; the owner document's own body already said whose it is.
    // ⚠️ "all four" also flattened USA Hockey, which alone gives an alternative:
    // Rule 614(b) Falling on Puck, "A penalty shot/optional minor penalty shall be
    // assessed". ⚠️ This was first written as 406(b) — the number came from a review
    // report and was not re-derived. 406 is Penalty Shot and governs WHO TAKES one
    // (usah.txt:2646); the clause quoted here is under Rule 614 (usah.txt:3981). The
    // QUOTATION was verified and the CITATION was not, which is the same defect as
    // carrying a figure out of its owner. The owner's
    // own facts block already carried the distinction; this caption had dropped it.
    // ⚠️ HOCKEY CANADA ADDS A WHERE-YOU-ARE TEST (ruling 17 Oct 2026, conservative reading).
    // 10.2(a)(v) gives the shot "when the infraction occurs inside the offending team's goal
    // crease" (hc.txt:7642-7646) and 10.2(a)(vi) the goal, in the same words, with the
    // goaltender legally substituted (hc.txt:7648-7651). 4.11(a)(v) reads by the puck but does
    // not settle it. Interpretation 5 (hc.txt:7712-7720) has the puck scooped OUT of the crease by
    // a player outside it and covered outside: "The puck was not actually covered in the crease;
    // therefore, no penalty shot" -- it rules on where the cover happened and never meets a player
    // standing inside with the puck outside. So the book does not SAY it counts where you are; it
    // can be read that way. 22 Oct 2026: "Hockey Canada also counts where you are" stated the
    // reading as the rule; now scoped as the host does ("can be read to reach you ... play to the
    // strict answer", puck_handling.md; center.md facts "possibly with you in it").
    // ⚠️ W33: THE GLYPH MOVED ONTO THE INSTRUCTION, AND THE TWO DRAWING NOTES MOVED ABOVE IT.
    // `captionNodes` in remark-corpus.mjs splits a caption at its FIRST ⚠ and makes the rest
    // one amber `.warn-inline` run; markdown is NOT parsed in a caption, so `**…**` would
    // render as literal asterisks. The only glyph used to sit on "And your goaltender is on the
    // ice", so the amber fell on a drawing note while "do not keep hold of it" — the
    // instruction — sat in muted grey three-quarters of the way through. Now the instruction
    // opens the amber run and the goaltender-pulled warning stays inside it. Speech is
    // unchanged: md_to_speech marks a caption "Important." once if it holds any ⚠.
  // ⚠️ SHORTENED 23 October 2026 (voiced 2,019 chars in center.md). The verification notes
  // that sat inside the old string run are kept above, unchanged. CUT, and where each limb is
  // still voiced beside the marker: CARHA 58(c) by number, USA Hockey 614(b)'s quotation and
  // 406(a) (puck_handling.md the chunk after; center.md the chunk after, "the other team
  // chooses a penalty shot or a minor") -- the lesser option is kept as a short parenthesis;
  // the crease as a volume (both hosts voice it in the chunk before); the "net empty" goal
  // (both hosts, the chunk after) -- kept as "it can be a goal awarded against you" ("can":
  // USA Hockey 614(b) awards it only where the cover prevented a goal, puck_handling.md facts).
  // 24 October 2026 (984 -> shorter; owner: shorter is better). Wording only. Two hosts,
  // puck_handling.md and center.md, and every rule limb here fails the adjacency test in at
  // least one of them (center.md voices the puck-decides test and the empty-net goal only
  // AFTER the marker; puck_handling.md voices knock-it-down only far above), so none was cut.
  // Cut: "so the two cases run opposite to the way most players guess" and "for an extra
  // attacker" / "in this picture" -- narrative, no limb.
  // 18 November 2026 (W465, 160 -> 149 words). Wording only; no rule limb cut. Cut "Your goalie
  // is on the ice deliberately" (a drawing note: the goalie is visible) and "at your feet".
  // The colon after "do not keep hold of the puck" is now a full stop, so the negation cannot
  // carry onto "knock it straight down".
  caption:
    'A loose puck inside the shaded crease beside your goalie; you are outside it. In ' +
    'five of the six books the puck\'s position decides, not yours: covering a puck inside the ' +
    'crease from outside it, as drawn here, is a penalty shot (under USA Hockey the other team may ' +
    'take a minor instead), and covering one just outside while you stand inside is a minor. ' +
    'Hockey Canada\'s wording can also be read to count where you are, so under that book treat a ' +
    'cover from inside your crease as the shot too. Every book exempts the goalie. You are drawn ' +
    'as a defenceman; the rule reaches any skater. ' +
    '⚠️ Wherever you are standing, do not keep hold of the puck. Knock it straight down in one ' +
    'continuous motion and play it with your skate or your blade. With your goalie pulled it can ' +
    'be a goal awarded against you.',

  describe:
    'Your own defending end, your net at the right. The goal crease is drawn as the rink itself ' +
    'draws it, a shaded blue area in front of the goal with a red outline, eight feet wide and six ' +
    'feet deep. Your goalie stands inside it, pushed off to one side of the goal mouth. The ' +
    'puck is a small solid dot drawn inside the crease on the other side of the mouth from them, ' +
    'clear of its edges, about five feet from the goalie. One of your own skaters, an open triangle and ' +
    'so an own-team defenceman, ' +
    'stands about six feet clear of the nearest corner of the crease, up and to the side of it, ' +
    'with no part of their ' +
    'glyph touching the paint. No opposition players are drawn, no routes are drawn, and no shaded ' +
    'region has been added: the only shaded area in the picture is the crease, which is a real ' +
    'marking on a real rink.',

  players: [
    { id: 'G', pos: 'G', at: CR_G },
    // 'outside' is 7 characters, 11.0 ft wide on the placer's metric (15.5 ft at the floored
    // size, W642; the paragraph below gives the 2.8 ft box). Longer strings were
    // rejected: 'outside the crease' is 18 characters and 28.2 ft, which centred near
    // x = 79 spans x 65 to x 93 and cannot miss the goal line, the crease outline and the
    // faceoff circle at once.
    //
    // ⚠️ THE PLACER PUTS IT ON THE FACEOFF CIRCLE ANYWAY, and this is the one label in the
    // file that lands on paint. It takes the (0, +8) offset to (79, 15), a box spanning
    // x 73.5 to 84.5 and y 13.25 to 16.75, whose corners sit between 6.9 and 17.8 ft from
    // the end-zone dot — so the 15 ft arc runs straight through it. Nothing in the spec can
    // move it: the offsets are the placer's, and the alternatives it would take instead are
    // no better in a corner of the rink this crowded.
    // ✅ RENDERED AND LOOKED AT, AND THE WORRY IS DISCHARGED. At LABEL_HALO = 0.12 the ring
    // is about 0.34 ft, and the text sits clear: the arc is broken behind it rather than
    // running through the letters, which is what that halo is for. This note is kept as the
    // record that the question was asked and answered, not as an outstanding concern.
    //
    // ⚠️ WHAT THE RENDER DID SHOW IS NOT FIXABLE HERE. The dashed leader from this label
    // ends at the player's ANCHOR, which is the centre of the triangle, so it is drawn
    // straight through the `D` inside the glyph rather than stopping at the triangle's
    // boundary. That is `placeLabels` in site/scripts/lib/rink.mjs and it is universal:
    // the placer seeds `reserve` with a 7 x 8 ft box round EVERY player including the
    // label's own, so both offsets inside `LEADER_MIN` (5.5 ft) always collide and every
    // player label in the corpus therefore gets a leader that starts inside its own glyph.
    // A spec can only avoid it by having no label. Reported rather than worked around.
    { id: 'D', pos: 'D', at: CR_YOU, label: 'outside' },
  ],

  routes: [],

  puck: CR_PUCK,
};

/* ===================================================================================
 * 3 · You can beat one. You cannot beat two.
 *
 * Section: "### Against multiple defenders" — "You can beat one player. You cannot beat
 * two, and pretending otherwise is how a 2-on-2 becomes a rush the other way. When a
 * second defender is arriving: pass to the teammate their arrival has left open, chip the
 * puck into space behind them, or protect it, take the contact, and wait for support."
 *
 * WHY IT IS DRAWABLE WHERE THE REST OF "When *Not* to Stickhandle" IS NOT. Two of the
 * section's three options are PUCK ROUTES and the third is the absence of one, and the
 * reason the first option exists at all is a positional fact: the second defender vacated
 * the ice your teammate is now standing in. That is a claim about where four players are,
 * and it is the only one in this part of the document that is.
 *
 * THE THIRD OPTION IS NOT DRAWN AND THE CAPTION AND `describe` BOTH SAY SO. Protecting the
 * puck and waiting is standing still, and standing still has no symbol in this notation —
 * `stopmark` is a pair of slashes ending a route, which would say he skated somewhere and
 * stopped, not that he stayed. An unlabelled absence would have read as a two-option list.
 *
 * NEITHER OPPONENT HAS AN ARROWHEAD POINTED AT ANYBODY. The second defender's route is
 * `pressure`, which is `line: 'plain', end: 'bars2'` — the two-bar mark that means arrive
 * and contain rather than carry on through. The first defenceman has no route at all,
 * because every route from him long enough to see finishes pointing at the carrier, which
 * is the shape dump-chip-past refuses for the same reason.
 * =================================================================================== */

// (54, 22) is `top-of-circle:right` again.

// YOU, wide on the boards side inside the attacking blue line. (42, 32) is 10.5 ft off the
// side boards and 28.8 ft from the end-zone dot, so clear of the faceoff paint.
const TWO_YOU = { at: 'top-of-circle:right', dx: -12, dy: 10 };    // (42, 32)

// THE FIRST DEFENCEMAN, up-ice of you and nearer the boards — the man you have already
// engaged. 10.20 ft from you, against a circle's 3.875 ft of ink and a triangle's 4.6, so
// 1.72 ft of clear ice between the two glyphs.
// 18.79 ft from the dot at (69, 22), outside the 15 ft circle.
const TWO_D1 = { at: 'top-of-circle:right', dx: -2, dy: 8 };       // (52, 30)

// THE SECOND OPPONENT, arriving from the middle of the ice. Drawn as a forward, because
// the section says only "a second defender is arriving" and the commonest second arrival
// on a wide carrier is a forward coming across; a triangle would have asserted that both
// opponents are defencemen, which the section does not.
//
// ⚠️ HE WAS AT (50, 10) AND HAD TO MOVE, ALONG WITH THE TEAMMATE AND THE END OF HIS OWN
// ROUTE, BECAUSE OF A COLLISION NOBODY COULD FIX BY MOVING ONE THING. See the block
// headed THE TWO-BAR TERMINAL AND THE PASS below: the three of them are one geometry
// problem, and the layout that solves it is the whole of the fix.
const TWO_SECOND = { at: 'top-of-circle:right', dx: -9, dy: -15 }; // (45, 7)
// Where his route stops: 12.0 ft short of you, ending in two bars. A bar-ended route sits
// outside both limbs of the arrival invariant by design — see THE ARRIVAL INVARIANT in
// site/scripts/lib/rink.mjs — and an arrowhead here would have been illegal anyway, since
// the tip would then lie inside the 9 ft the invariant's form (b) forbids for a route
// finishing on an opposing skater ahead of it.
// The route runs (45, 7) -> (41, 20), 13.60 ft long. It comes no nearer than 14.87 ft
// to the first defenceman and 27.35 ft to the end-zone dot, so it crosses no paint and
// no glyph.
//
// ⚠️ RE-AIMED 22 November 2026, AND THE TIP WAS (43.43, 20.09). There the terminal
// tangent ran DEAD THROUGH the carrier's anchor — d 12.00 ft, theta 0.0 deg, miss 0.00 —
// so the two bars sat on a line that, continued, went straight through the reader's own
// player. check-arrivals form (f) reported it. The owner's 22 November policy holds an
// opposition route to the same drawing standard as one of ours (diagram-reviewer.md,
// arrival test rule 4), so the line is fixed rather than the caption.
// Now: d 12.04 ft, theta 21.9 deg, miss 4.48 ft (> ARRIVAL.glyph 2.9, 1.2 ft of white
// past the carrier's 3.275 ft of ink). The tangent passes the carrier on the BLUE-LINE
// side — it crosses y = 32 at x = 37.3 — which is the only side the geometry allows:
// rotating it to the net side swings the bars into the pass, and a sweep of tips with
// d 11-13 ft and miss >= 3.5 found none on that side with the bars 2.5 ft off the pass
// spine (see THE TWO-BAR TERMINAL AND THE PASS below). It still says what it said: a
// second man coming across from the middle and stopping short to close. Nothing in the
// picture fixes the carrier's facing (no pass arrives at them, they are 10.5 ft off the
// boards), and the approach is from the middle, i.e. from the side, not from behind.
// The extended tangent passes 2.46 ft off the puck disc, 16.5 ft beyond the tip and BEYOND
// the carrier, so it does not read as aimed at a puck short of him.
// ASSUMES rink.json as on disk 22 November 2026: top-of-circle (54, +/-22), dot (69, +/-22).
const TWO_SECOND_TO = { at: 'top-of-circle:right', dx: -13, dy: -2 }; // (41, 20)

// THE TEAMMATE THE SECOND MAN LEFT. (57.5, 8) is in the middle of the ice, 12.54 ft from
// where that opponent is standing — near enough that the reader can see whose ice it was,
// far enough that the two glyphs do not read as a pair (4.79 ft of clear ice between two
// circles' ink). 18.12 ft from the end-zone dot and 30.57 ft from the opposition
// goaltender.
// ⚠️ (62, 2) WAS DRAWN FIRST AND IS 14.42 ft FROM THAT OPPONENT, AND WAS REJECTED ON
// TEACHING GROUNDS: at fourteen feet the picture stops saying "he has just left this man"
// and starts saying "there is a teammate somewhere in the middle", which is the one thing
// this diagram has to make visible. 12.54 keeps that reading. (60, 6) — 10.77 ft, which
// this spec preferred — cannot be kept; see below.
const TWO_MATE = { at: 'top-of-circle:right', dx: 3.5, dy: -14 };  // (57.5, 8)

// THE PUCK, on the boards side of you, which is the far side from both opponents — the
// same rule the first diagram in this file draws. 5.70 ft from your centre against a floor
// of 4.975 (3.875 of ink plus the disc's 1.1), so 0.73 ft of clear ice. 6.0 ft off the
// side boards.
const TWO_PUCK = { at: 'top-of-circle:right', dx: -15.5, dy: 14.5 };// (38.5, 36.5)

// THE CHIP'S LANDING POINT, in the space behind the first defenceman and outside him on
// the wall. (60, 37) is 5.5 ft off the side boards, 10.63 ft from the defenceman, and
// 17.49 ft from the end-zone dot against a 15 ft circle whose painted outer edge is at
// 15.175 — so the whole route and its whole arrowhead stay off the paint.
//
// ⚠️ IT USED TO LAND AT (74, 38), DEEP TOWARD THE CORNER, AND THE ARROWHEAD DID NOT FIT.
// The corridor between the faceoff circle and the side boards is about five and a half
// feet wide at the dot line, and an arrowhead is 3.0 ft barb to barb and 3.15 ft long. At
// (74, 38) with bow 7 the head's nearest corner came 15.31 ft from the dot — 0.13 ft
// outside the painted edge, which is under half a pixel at the width these render at on a
// phone — while its other corner sat 2.35 ft off the dasher. ⚠️ THAT WAS FOUND BY
// COMPUTING THE HEAD'S THREE CORNERS OFF THE TERMINAL TANGENT, NOT THE TIP AND NOT THE
// SPINE: the spine's own figures at that endpoint were a comfortable 16.68 and 3.41, and
// they are the numbers an earlier draft of this comment quoted. The arrowhead is separate
// ink and it is the widest ink on a route.
// A sweep over every endpoint x 60 to 78 and y 34 to 40 at every bow 3 to 12, requiring
// 6 ft from the defenceman, 2.8 ft of spine and 2.6 ft of head off the boards and 0.4 ft
// of both spine and head outside the circle's paint, returned 51 admissible candidates;
// this one is among the most comfortable, and it says the section's own words — "chip the
// puck into the space behind them" — better than a chip to the corner did.
const TWO_CHIP_TO = { at: 'top-of-circle:right', dx: 6, dy: 15 };  // (60, 37)

/*
 * THE TWO PUCK ROUTES, and the clearances are computed on the quadratic actually drawn
 * rather than on the chord. Both are `pass` — a dashed line, the key's symbol for the puck
 * travelling — so neither is in scope for the arrival invariant, which covers skater
 * routes only.
 *
 * ROUTE A, the pass to the open teammate: (42, 32) -> (54.24, 13.04), no bow. It stops
 * 6.0 ft short of the teammate's anchor at (57.5, 8), along its own bearing.
 *   ⚠️ IT USED TO FINISH ON HIS ANCHOR, AND SO HAD NO VISIBLE ARROWHEAD AT ALL. The head
 *   was buried inside a circle whose ink reaches 3.875 ft and whose halo is a 1.95-wide
 *   white stroke painted UNDER the glyph bodies but OVER the routes: rendered at 4x,
 *   nothing of the head showed. `winger.mjs:551-556` records the identical failure and
 *   fixed it the identical way, and every other pass in this file already stopped short.
 *   6 ft is this corpus's separation, and it leaves 2.13 ft between the head's tip and
 *   the near edge of his ink.
 *   the first defenceman at (52, 30)  nearest approach 7.32 ft, against 4.6 ft of triangle
 *                                     ink — 2.72 ft of clear ice.
 *   the second opponent at (45, 7)    nearest approach 11.04 ft, against 3.875 ft of
 *                                     circle ink — 7.17 ft.
 *   the faceoff circle                the SPINE comes no nearer than 17.27 ft to the dot,
 *                                     and the arrowhead's own three corners, computed off
 *                                     the terminal tangent rather than off the tip, no
 *                                     nearer than 16.17 — 1.0 ft outside the painted
 *                                     outer edge at 15.175.
 *   ⚠️ A BOW WAS TRIED AND ABANDONED. With the defenceman where an earlier draft had him,
 *   at (50, 26), the straight pass ran 2.69 ft from his anchor — drawn straight through
 *   his triangle — and the fix attempted was `bow: -9`, which buys 6.6 ft of clearance and
 *   costs the truth of the mark: a quadratic's greatest departure from its chord is half
 *   the bow, so 4.5 ft of visible curve on a pass, which in this notation means a puck
 *   banked off something. MOVING THE PLAYER IS THE RIGHT FIX AND BOWING THE PASS IS NOT.
 *
 * ROUTE B, the chip into the space behind them: (42, 32) -> (60, 37), `bow: 5`.
 *   the first defenceman  nearest approach 7.10 ft, so 2.50 ft of clear ice past the
 *                         triangle's 4.6 ft of ink. ⚠️ A STRAIGHT VERSION OF THIS ROUTE
 *                         RUNS THROUGH HIM, which is why this one IS bowed where route A
 *                         is not: here the bow is doing what the play does, putting the
 *                         puck round the wall side of a man, and a chip up the boards
 *                         genuinely curves.
 *   the side boards       the spine's greatest y leaves 4.94 ft to the dasher; the
 *                         arrowhead's outermost corner leaves 3.35 ft.
 *   the faceoff circle    the whole route stays 17.49 ft from the dot or further, and so
 *                         does every corner of the arrowhead — 2.3 ft outside the painted
 *                         outer edge at 15.175.
 *   the hash marks        the tip is 6.2 ft up-ice of the near hash mark's centreline at
 *                         x = 66.21 (the figure switching_positions.mjs measured), so it
 *                         does not run into them either.
 *
 * THE TWO-BAR TERMINAL AND THE PASS — the defect this layout exists to fix, and the
 * reason three coordinates moved rather than one.
 *
 * ⚠️ THIS SPEC PREVIOUSLY CLAIMED THE TWO DO NOT MEET, IN THESE WORDS: "Neither meets the
 * second opponent's pressure route (50, 10) -> (45, 25): route A's intersection with that
 * line falls past the end of it." THAT MEASURED THE INTERSECTION OF TWO INFINITE LINES.
 * The mark that collides is not the route's spine — it is the two-bar END GLYPH, which is
 * separate ink drawn ACROSS the route, and the question is the distance from that glyph to
 * the pass. It is the fifth time a clearance in this repository has been stated against
 * the wrong object. MEASURE POINT-TO-SEGMENT, FROM EVERY DRAWN POINT OF THE MARK.
 *
 * What was actually drawn: `bars2` puts a bar of half-length
 * `clamp(len * 0.30, 1.2, 2)` across the terminal tangent, and a second one set back by
 * `clamp(len * 0.22, 0.9, 1.4)`. At len 15.81 that is barHalf 2.0, so the near bar ran
 * from (43.10, 24.37) to (46.90, 25.63). Signed distances to the pass spine (42, 32) ->
 * (60, 6): the bar's CENTRE -1.52, one of its ends +0.40 — THE SIGN FLIPS, so the bar
 * crossed the pass — and the second bar's end sat at +0.008 ft, dead on the line. The two
 * marks rendered as one lattice, and at 360 px as a smudge. The caption tells the reader
 * to read that mark, so this was the caption's own subject being illegible.
 *
 * WHY MOVING THE TIP ALONE CANNOT FIX IT, and why the reviewer's suggested (44, 28) makes
 * it WORSE. The bar is drawn across the route, and the route and the pass leave the
 * carrier on bearings 14.7 degrees apart, so the bar sticks out almost square into the
 * pass. The clearance available at a tip d feet from the carrier is about
 * `d * sin(theta) - barHalf * cos(theta)`, and with theta fixed at 14.7 degrees no d that
 * leaves a route long enough to read gets past about 1.7 ft. (44, 28) is 0.63 ft from the
 * pass spine against the old 1.52 — nearer, not further.
 *
 * ⚠️ SO THETA IS THE ONLY REAL LEVER, AND THETA IS SET BY WHERE THE OTHER TWO PLAYERS
 * STAND. A sweep over the second opponent, the teammate and the tip — requiring 2.5 ft
 * from every bar point to the pass, the teammate within 13 ft of the opponent, the pass
 * clear of the first defenceman's triangle ink by 2 ft and of the second opponent's circle
 * by 2, and both routes and the arrowhead off the faceoff paint — returned no solution at
 * all with the tip 7.6 ft short of the carrier, and none with the teammate inside 12 ft
 * of the opponent. The tension is structural rather than incidental: the teammate is open
 * BECAUSE the second man left him, so the ice he is standing in lies beyond that man from
 * the carrier, and a pass to it necessarily runs close to him.
 *
 * WHAT THE LAYOUT COSTS AND WHAT IT BUYS. The opponent moved (50, 10) -> (45, 7), the
 * teammate (60, 6) -> (57.5, 8), and the tip from 7.6 to 12.0 ft short of the carrier.
 * Theta is now 26.0 degrees and the tip is further out, and the formula above wants both:
 * 12 * sin(26.0) - 2 * cos(26.0) = 3.46. Every drawn point of both bars is at least 3.46 ft from the
 * pass spine — 2.71 ft of white ice once the pass's 0.7 stroke and the bar's 0.8 are
 * counted — and the nearest bar point to the end-zone dot is 23.62 ft, so the mark crosses
 * no paint. The bars clear the chip by 12.16 ft. The price is the teammate at 12.54 ft
 * from the opponent rather than 10.77, which is still inside the 14.42 this spec rejected.
 *
 * ⚠️ THE FIGURES IN THE PARAGRAPH ABOVE ARE FOR THE OLD TIP (43.43, 20.09) AND ARE KEPT AS
 * THE RECORD OF WHY THE LAYOUT IS WHAT IT IS. On 22 November 2026 the tip moved to (41, 20)
 * so the bars' tangent stops running through the carrier (see TWO_SECOND_TO). That rotates
 * the route AWAY from the pass, so every figure improved: the route and pass now leave the
 * carrier 37.6 degrees apart rather than 26.0, every drawn bar point is at least 5.42 ft from
 * the pass spine (was 3.46), the nearest bar point to the end-zone dot is 25.82 ft (was
 * 23.62), and the bars clear the chip by 11.45 ft (was 12.16). Measured on bars of
 * half-length 2.0 and set-back 1.4 at len 13.60, sampled every 0.1 ft along each bar.
 *
 * DO THE ROUTES CROSS EACH OTHER? A and B share their start and diverge immediately, one
 * down to (54.24, 13.04) and one up to (60, 37).
 */
const TWO_PASS = { from: TWO_YOU, to: { at: 'top-of-circle:right', dx: 0.24, dy: -8.96 }, kind: 'pass' };  // (54.24, 13.04)
const TWO_CHIP = { from: TWO_YOU, to: TWO_CHIP_TO, kind: 'pass', bow: 5 };

const youCannotBeatTwo = {
  id: 'you-cannot-beat-two',
  title: 'You cannot beat two',
  owner: OWNER,
  half: true,
  labelFloor: true,
  width: 900,

  // NOT NUMBERED. The two puck routes are alternatives and not a sequence, and the second
  // defender's arrival is simultaneous with both. Numbering them would assert an order the
  // section does not have — the same reason corner-escape-routes leaves its two escapes
  // unnumbered.

  caption:
    'You have the puck wide, one defenceman is on you and a second opponent is closing from ' +
    'the middle. The dashed routes are the pass to the teammate whose ice the second opponent ' +
    'has left and the chip up the boards behind the ' +
    // ⚠️ FULL STOP, NOT A COLON. This read "…and it is not drawn: protect the puck, take the
    // contact and wait for support" — a colon opening onto three imperatives with a negation
    // still live, so a listener can hear "not protect the puck, not take the contact". The
    // negation predicates of the DIAGRAM rather than of the reader, which is why it is the
    // milder end of the class, but the tail is the instruction and the fix is one character.
    // SHORTENED 8 November 2026 (1,267 chars). Cut: the third option's instruction ("protect the
    // puck, take the contact and wait a second for support"), voiced verbatim in the list and the
    // facts block directly above the marker (puck_handling.md:900, :893) -- the caption now only
    // says it is not drawn, keeping its "outside your own end" scope; "Standing still has no
    // symbol here" and the note that the opponents' shapes were forced by the notation (picture
    // provenance a player does nothing with); "the override in this document outranks all of it"
    // (a pointer). KEPT: the "not a promise" note on the teammate, the protect-is-not-a-place-to-
    // live warning, and the whole wall limb -- this host voices it nowhere near the marker
    // (nearest :858, a different section), so it is not demoted here.
    // 18 November 2026 (W465, 179 -> 148 words). Cut "A second defender arriving" and "puck
    // options rather than moves" -- the host's list of the three options and "You cannot beat
    // two" are voiced in the chunk before the caption. The protect-buys-a-second clause now sits
    // BEFORE the glyph, so the amber run opens on the posture instruction; "neither prohibition
    // is a rule for fast checkers only" became "however slowly they come", as the-last-player-back
    // already says it.
    'first defenceman. The teammate shows what "left open" means, not that they will be there. ' +
    'The third option, protecting the puck outside your own end, is not drawn. It only buys a ' +
    'second: every second you hold the puck under pressure, another checker is arriving. ' +
    '⚠️ At the boards or in open ice, never turn your back to anyone coming at you and never ' +
    'duck, however slowly they come. At the wall, skates parallel to it, forearm and ' +
    'hip, head up and chin off your chest' + SHOULDER_TAIL,

  describe:
    'The attacking half of the rink, the opposition net at the right and their goalie in the ' +
    'crease. An own-team forward, an open circle, has the puck wide toward the top of the picture, ' +
    'inside the blue line, with the puck drawn as a small solid dot on the boards side of them. An ' +
    'opposition defenceman, a solid triangle, stands about ten feet away, up-ice of the carrier and a ' +
    'couple of feet nearer the middle of the ice. A second opposition player, a solid circle, ' +
    'stands out in the middle of the ice, ' +
    'with a plain route running up toward the carrier, angled to pass a few feet on the ' +
    'blue-line side of them, that stops about twelve ' +
    'feet short of the carrier and ends in two short bars rather than an arrowhead. A second own-team forward stands in ' +
    'the middle of the ice, about twelve and a half feet from where that opponent is, in the ice ' +
    'the opponent has left. ' +
    'Two dashed puck routes leave the carrier and go different ways: one down and across toward ' +
    'that teammate, ending about six feet short of them, and one curving up and out, round the ' +
    'boards side of the defenceman, finishing in ' +
    'open ice near the wall about ten feet behind the defenceman. The carrier has no route of their own. No third route is drawn, and no ' +
    'region is shaded.',

  players: [
    { id: 'G',  team: 'opp', pos: 'G', at: { at: 'crease', dx: 1 } },   // (87, 0)
    // ⚠️ A SPEC ONCE PREDICTED WHERE THESE FOUR LABELS WOULD LAND AND WAS WRONG ABOUT ALL
    // OF THEM. That prediction is not restored here, because the players it reasoned about
    // have since moved. MEASURE THE PLACER'S OUTPUT; do not reason about its offsets.
    // Read out of `playSvg`'s own output at the current coordinates: 'the first' takes
    // (+13, 0) to (65, 30) and lies wholly inside the faceoff circle — every corner
    // between 7.0 and 14.8 ft from the dot against a 15 ft radius — so it crosses the arc
    // nowhere; 'the second' takes (0, -7.5) to (45, -0.5); 'you' takes (-9, -4) to
    // (33, 28); 'open' takes (0, -7.5) to (57.5, 0.5), whose nearest corner is 21.4 ft
    // from the dot. None of the four boxes lands on a painted line.
    // ⚠️ W642 (1 Dec 2026): those positions are for the 2.8 ft labels. At the floored size
    // 'open' sits to the right of and below its glyph rather than straight under it, and
    // 'the first' further right; all four still read as their own player's and none
    // crosses paint (check_label_paint), but re-measure rather than trust the list above.
    //
    // ⚠️ THE TEAMMATE'S LABEL READ 'left open' AND HAD TO BE SHORTENED, and the reason is
    // a placer interaction rather than a wording preference. At fourteen characters its
    // box collided with 'the second' at the (0, -7.5) slot, the placer's eleventh choice
    // was (+13, 0) — out to (70.5, 8) — and there the box straddled the faceoff circle's
    // arc and read as a name for the ice inside it. Four characters frees the slot
    // directly under the glyph. The phrase the label was carrying is in the caption, in
    // full, twice.
    //
    // ⚠️ `A2` WAS ON THE SECOND OPPONENT AND WAS BACKWARDS, for the reason given on the
    // checker in diagram 1: the style guide reserves `A1 A2` for attackers, the reader is
    // the attacker here, and this glyph is a checker. Worse, the two opponents doing the
    // same job in one picture read `D` and `A2`. Both are now the sections' own generic
    // vocabulary. The teammate's `F2` went with it — `F1` `F2` `F3` name three forwards
    // whose roles this section never sets up, and a lone `F2` beside two other circles
    // asserted a numbering that is not in the prose.
    { id: 'D', team: 'opp', pos: 'D', at: TWO_D1,     label: 'the first' },
    { id: 'F', team: 'opp', pos: 'F', at: TWO_SECOND, label: 'the second' },
    { id: 'F', pos: 'F', at: TWO_YOU,  label: 'you' },
    { id: 'F', pos: 'F', at: TWO_MATE, label: 'open' },
  ],

  routes: [
    { from: TWO_SECOND, to: TWO_SECOND_TO, kind: 'pressure' },
    TWO_PASS,
    TWO_CHIP,
  ],

  puck: TWO_PUCK,
};

/* ===================================================================================
 * 4 · The last player back
 *
 * Section: "### When you are the last player back" — "If losing the puck means an
 * odd-man rush against you, the move is off. Always." Plus the named coaching choice
 * under it: "how much individual puck carrying a team wants varies enormously… The
 * default assumption here is a possession-oriented breakout with a 2-1-2 forecheck,
 * but the honest answer is that this is your coach's call. Ask."
 *
 * WHY IT EARNS A PICTURE WHERE THE REST OF "When *Not* to Stickhandle" DOES NOT. The
 * section's test is a COUNT — how many of your players stand between the puck and your
 * own net — and a count of bodies in a region is the one thing a plan view says natively
 * and prose says clumsily. The other three sections in that part of the document are a
 * cost claim about ice ("In your own defensive zone", "Through the middle of the ice",
 * both already drawn by `the-risk-map`), a priority rule ("When a simple pass is
 * available" — see the header for why that one cannot be drawn at all), and a list of
 * options already drawn by `you-cannot-beat-two`.
 *
 * ⚠️ THE MOVE ITSELF IS NOT DRAWN, AND THAT IS THE HARDEST DECISION IN THIS SPEC. The
 * obvious picture is the carrier attempting the deke — the key has a symbol for it, the
 * smooth wave, "skating with control of the puck". It is not used, for the reason
 * game_management.mjs states in terms about a pass across your own crease: "There is no
 * symbol in this notation for a route you must not take, and an arrow drawn across your
 * own goal mouth reads as an instruction rather than as a warning." A wave route on the
 * carrier here would read as the section's advice rather than as its prohibition. So the
 * carrier has no route at all — the same choice `puck-on-the-far-side` makes at the top of
 * this file, and for the same reason: this is a statement about one instant.
 *
 * ⚠️ WHAT SEPARATES IT FROM `pinch-centre-below-the-goal-line`, WHICH MAKES A VERY SIMILAR
 * ARGUMENT AND WAS CHECKED BEFORE THIS WAS DRAWN. That diagram (risk_management.mjs) is
 * `half: true`, drawn in the ATTACKING end, and its subject is a defenceman WITHOUT the
 * puck deciding whether to leave the point; what it counts is his partner and his centre,
 * and it never shows his own net. This one is the full sheet, its subject is a carrier WITH
 * the puck deciding whether to try a move, and what it counts is the ice between that puck
 * and his own goal. Different end, different subject, different count. Borrowing the id
 * instead was considered and rejected: a listener under a section about attempting a deke
 * would hear a caption that says "pinch" a dozen times and never mentions the puck being on
 * your stick.
 *
 * ------------------------------------------------------------------------------------
 * COORDINATES. Full sheet: x runs -100 (your end) to +100 (theirs), y ±42.5.
 * ------------------------------------------------------------------------------------ */

// YOU, with the puck, in the middle of the neutral zone on your own side of the red line.
// (-8, 12) is 17 ft up-ice of your own blue line at x = -25 and 8 ft short of centre ice.
//
// A TRIANGLE, and the caption discloses the choice rather than hiding it. The section says
// only "you"; its own coaching-choice blockquote opens on "defencemen skating the puck out
// of the zone whenever the lane is there", and the commonest last player back is a
// defenceman. A forward can be, and the caption says so, because the shape asserts more
// than the section does.
//
// The nearest markings are the neutral-zone dots at (±20, ±22), and the nearest of those,
// (-20, 22), is 15.6 ft away. Neutral-zone dots carry no circle.
//
// ⚠️ HE IS 14.4 ft FROM CENTRE ICE, SO THE CENTRE FACEOFF CIRCLE'S 15 ft ARC PASSES THROUGH
// HIS GLYPH, AND THAT WAS CHECKED RATHER THAN ASSUMED TO BE A DEFECT. Every other diagram
// in this file computes its clearance to END-ZONE circles, where the paint is dense, and it
// would be easy to carry that habit over as a rule. It is not one: a census of every player
// anchor in `DIAGRAMS` puts TWENTY skaters inside the centre circle already, `nz-1-3-1`'s
// defenceman at 2.0 ft from the dot and both of `faceoff-neutral-zone`'s centres at 4.2, with
// fifteen more sitting on the arc. The glyph halo whites the arc out behind the body, which
// is what it is for. So this is normal for a neutral-zone picture and no coordinate was bent
// to avoid it — bending them would have pushed the two opponents 30-40 ft apart, which would
// have cost the thing the picture has to say.
const LAST_YOU = { at: 'centre-ice', dx: -8, dy: 12 };            // (-8, 12)

// THE TWO OPPONENTS, both up-ice of the puck, so that winning it turns them straight back
// toward your end. Forwards, because the section says nothing about who applies the
// pressure and a triangle would assert that a defenceman is the one closing.
//
// 17.89 ft from you centre to centre. A triangle's ink reaches 4.6 ft (circumradius 3.6
// plus the 1.0 halo) and a circle's 3.875, so 10.01 ft of clear ice — deliberately much
// looser than `puck-on-the-far-side`'s 1.74. That picture is about a puck under pressure
// already applied; this one is about a decision taken a beat BEFORE the pressure arrives,
// which is the only moment at which the decision is still available.
const LAST_O1 = { at: 'centre-ice', dx: 8, dy: 4 };               // (8, 4)
// The second, wide of him toward the far side. 16.12 ft from the first (8.37 ft of clear
// ice between two circles' ink), so the two read as two players rather than as a pair.
// ⚠️ TWO OF THEM AND NOT ONE, ON PURPOSE: one opponent against no defenders is a
// breakaway, which is a different thing with a different name. The section's word is
// "odd-man rush" and two is the smallest number that draws one.
const LAST_O2 = { at: 'centre-ice', dx: 6, dy: -12 };             // (6, -12)

// THE PUCK, on the side of you away from the pressure — the rule the first diagram in this
// file exists to teach, applied here rather than restated. The pressure runs you -> first
// opponent = (16, -8), unit (0.894, -0.447); the puck sits 6.04 ft back along the reverse
// of it at (-13.4, 14.7).
// 6.04 ft from your centre against a floor of 5.1 (the triangle's 4.0 ft of ink plus the
// disc's own 1.1 ft radius), so 0.94 ft of clear ice. ⚠️ MEASURED AGAINST THE INK AND NOT
// AGAINST THE TRIANGLE — a puck placed off the 3.6 circumradius would be drawn inside the
// white halo, which is the trap recorded on FS_PUCK above.
const LAST_PUCK = { at: 'centre-ice', dx: -13.4, dy: 14.7 };      // (-13.4, 14.7)

// WHERE THE PRESSURE ROUTE STOPS: 8 ft short of you, ending in two bars.
// The route runs (8, 4) -> (-0.84, 8.42), 9.89 ft long. At that length `bars2` draws its
// bar at half-length clamp(len * 0.30, 1.2, 2) = 2.0 ft across the terminal tangent, so
// every drawn point of the near bar is at least 8.25 ft from your anchor — 4.25 ft of clear
// ice past the triangle's ink — and at least 14.18 ft from the puck. Nothing else in the
// picture is within 15 ft of it, so the collision `you-cannot-beat-two` had to be laid out
// around cannot arise here.
// ⚠️ CORRECTED W550 (20 Nov 2026): this said a bar-ended route "sits outside both limbs of the
// arrival invariant by design". It no longer does -- check-arrivals form (p) tests PRESSURE
// routes for aiming at a player, and it FLAGS this one (the-last-player-back: d 8.01 ft, miss
// 0.00 -- the pressure is drawn straight at you, which is the section's point). That advisory was
// reviewed and accepted (W550), not cleared. An arrowhead here would have been a claim about contact.
const LAST_O1_TO = { at: 'centre-ice', dx: -0.84, dy: 8.42 };     // (-0.84, 8.42)

// TWO TEAMMATES, drawn deep in the attacking end so that "ahead of the puck" is something
// the reader can see rather than something the caption asserts.
// (34, 26) is 35.2 ft from the near end-zone dot and (40, -20) is 29.1 ft from the far one,
// both well outside the 15 ft circles; they are 46.4 ft apart.
// ⚠️ TWO AND NOT FOUR. Drawing all four would fix the positions of a whole unit, which the
// section does not do — its blockquote is explicitly about how much the arrangement varies
// by coach. Two is enough to show which side of the puck they are on, which is the only
// thing that matters here. The caption says the other two are not drawn and why.
const LAST_MATE_1 = { at: 'centre-ice', dx: 34, dy: 26 };         // (34, 26)
const LAST_MATE_2 = { at: 'centre-ice', dx: 40, dy: -20 };        // (40, -20)

/*
 * THE SHADED REGION — the only `zones` polygon in this file, and the picture's subject.
 *
 * It runs from x = -16, four feet behind the nearest ink of your own glyph and one and a
 * half feet behind the puck's own edge, back to your end boards. The six-point shape is
 * `icing-gaining-the-line`'s (rules_primer.mjs): the boards are a rounded rectangle and a
 * square corner would sit outside the dasher. It stops at |y| = 34 rather than at the
 * boards, which is that diagram's figure too — so the shading covers most of the width and
 * not all of it, and `describe` says "most" rather than "all".
 *
 * ⚠️ NO LABEL, AND THE REASON IS ARITHMETIC THAT HAS NOT BEEN CHECKED AGAINST A RENDER.
 * The renderer writes a zone's label at the polygon's MEAN with no collision handling. This
 * polygon's mean is (-68, 0). At `half: false` the zone type size is 3.2 * 1.7 = 5.44 ft and
 * the placer bills 0.56 of that per character, so 3.05 ft a character: an eleven-character
 * label spans 33.5 ft and reaches x = -84.8, and the goaltender's bold `G` sits at x = -85.
 * Every honest name for this region is longer than eleven characters, because the region is
 * NOT empty — the goaltender is inside it — so a label saying "nobody back" would be false
 * and one saying so properly would be written through his letter.
 * ⚠️ TREAT THAT PARAGRAPH AS A PREDICTION AND NOT AS A MEASUREMENT. rules_primer.mjs records
 * the same arithmetic being done and the render disagreeing, twice: a comment that reasoned
 * a mean would fall "below the dot rather than on it" and was wrong by two feet, and a
 * label predicted to sit clear that punched a white bite out of the red dot the rule turned
 * on. The naming therefore lives in the caption and in `describe`, both of which say what
 * the shading is and that the goaltender is standing in it.
 *
 * `danger: true` rather than the default blue. site/scripts/lib/rink.mjs says why the two
 * fills exist: blue means "stand here" and red means a warning, and "one fill meant 'stand
 * here' in one diagram and 'never move the puck through here' in another… a notation with
 * two opposite meanings is worse than none." This region is not somewhere to go; it is the
 * ice a turnover hands over, which is `the-risk-map`'s sense of red exactly.
 */
const LAST_BEHIND = [
  { at: 'centre-ice', dx: -16, dy: 34 },
  { at: 'centre-ice', dx: -16, dy: -34 },
  { at: 'goal-line::far', dy: -34 },
  { at: 'goal-line::far', dx: -7, dy: -20 },
  { at: 'goal-line::far', dx: -7, dy: 20 },
  { at: 'goal-line::far', dy: 34 },
];

const theLastPlayerBack = {
  id: 'the-last-player-back',
  title: 'The last player back',
  owner: OWNER,
  half: false,
  width: 1100,

  caption:
    // TRIMMED 24 October 2026 (1,507 chars; owner: shorter is better). Only host:
    // puck_handling.md "When you are the last player back". Rendered: the coaching-choice
    // paragraph this caption used to carry with its own ⚠️ ("How much individual puck carrying
    // ... your coach's call. Ask.") is voiced in FULL by the prose straight after the marker, in
    // the SAME spoken chunk, and the section's facts block in the chunk before carries it as
    // three Convention: lines. So it is cut here, and the caption's one ⚠️ now opens the wall
    // posture. The odd-man-rush conditional is kept: it is what the picture is for.
    // 18 November 2026 (W465, 183 -> 145 words). Rendered: "Always." and the facts line "that
    // prohibition has no exceptions" are in the SAME spoken chunk, just before the caption, and
    // the coaching-choice paragraph ("some want defencemen to skate the puck out") is the next
    // chunk. So "always" and "a conditional, not a ban on carrying" are cut here; the
    // conditional itself and the wall posture stay. Diagram review then found "so the move is
    // off" heard alone reads as "do not carry": it now names the move and says carrying is still
    // on, as the coaching-choice paragraph allows. Both seams there end in full stops, not a dash
    // or a semicolon. "Fellow skaters", not "teammates": the goalie, a teammate, IS behind you.
    'You are the last player back, with your own net at the left. You have the puck in the ' +
    'neutral zone, two of their forwards are up on you, and the shaded ice behind you holds ' +
    'only your goalie. Lose it here and both go the other way with only the goalie to beat, so ' +
    'trying a move is off here. Carrying the puck is not. The shading is what is behind you ' +
    'now, not a prediction. None of your four fellow skaters is behind you. Two are drawn up ' +
    'the ice. You are drawn as a defenceman, but it can be anyone. ' +
    // ⚠️ DEMOTED 22 October 2026 to the short form (owner ruling 23 Sep: the full posture belongs
    // where the page is ABOUT board contact). The host section, puck_handling.md "When you are
    // the last player back", is open-ice puck carrying in the neutral zone; the full posture lives
    // on the same page at its wall-protection override paragraph, its Priority: and Never: facts
    // lines, the rim/reverse paragraph in "In your own defensive zone", Common Mistakes and Key
    // Takeaway 4 -- grep puck_handling.md for "forearm and hip". "this document's override
    // outranks every word of it" was the corpus narrating itself and is gone; "neither
    // prohibition is a rule for fast checkers only" became "however slowly they come", the
    // page's own wording, which keeps the not-only-at-speed point.
    '⚠️ And at the boards or in open ice, never turn your back to anyone coming at ' +
    'you and never duck, however slowly they come. ' + WALL_POSTURE_SHORT,

  describe:
    'The whole sheet. Your own net is at the left with your goalie in the crease, and the net ' +
    'you are attacking is at the right with their goalie in theirs. One of your own defencemen, an ' +
    'open triangle, has the puck in the neutral zone a little to your own side of the centre red ' +
    'line and toward the top of the picture; the puck is a small solid dot about six feet from the defenceman, ' +
    'on the opposite side of them from the pressure. Two opposition forwards, solid circles, stand ' +
    'up-ice of the defenceman toward the middle of the sheet, about sixteen feet apart from each other. The ' +
    'nearer of the two has a plain route running toward the carrier that stops about eight feet short and ' +
    'ends in two short bars rather than an arrowhead. Two of your own forwards, open circles, stand ' +
    'well up the ice inside the attacking zone. Everything behind the defenceman — from a line a few ' +
    'feet behind them back to your own end boards, across most of the width of the ice — is shaded ' +
    'red with a dashed edge and carries no label; the only player standing inside it is your own ' +
    'goalie. The remaining skaters on both teams are not drawn, because the section does not ' +
    'fix where they stand. No other routes are drawn, and the carrier has none of their own.',

  zones: [
    { points: LAST_BEHIND, danger: true },
  ],

  players: [
    { id: 'G', pos: 'G', at: { at: 'crease::far', dx: 1 } },            // (-85, 0)
    { id: 'G', team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },   // (85, 0)
    // ⚠️ LABELS COST NEARLY THREE TIMES WHAT THEY DO IN THE REST OF THIS FILE.
    // `placeLabels` bills 0.56 of the type size a character, and at `half: false` that size
    // is 2.8 * 1.7 = 4.76 ft rather than the half-sheet 2.8 — so 2.67 ft a character against
    // 1.57. Everything below is sized against that.
    //
    // ⚠️ THE GOALTENDER DELIBERATELY CARRIES NO LABEL, and this is the one that would have
    // been most worth having: with the zone unlabelled, "the only one back" on him is the
    // sentence the picture is making. It cannot be written. At 17 characters it is 45.4 ft
    // wide, and the placer centres a label on its player's x, which is -85 — so the box
    // would run from about -108 to -62 and be clipped by the left edge of the frame at -100.
    // `the-privileged-area` in rules_primer.mjs records exactly that happening and being
    // seen only in a render. Even 'the only one' (12 characters, 32 ft) reaches -101. So the
    // claim goes in the caption, which says it twice.
    { id: 'D', pos: 'D', at: LAST_YOU, label: 'you' },
    // SG165 labelHint: level with the forechecker who presses, to his right, with a short
    // horizontal leader, away from his route and from the second forechecker. Under him (the old
    // [3.5, -7.5]) it sat between the two with no leader and read as either's; [15, 4] stacked it
    // under 'ahead of the puck' so at 400 px the two read as one label; [10, 7.5] pushed that label
    // onto the neutral-zone dot; [14, -2] and [14, 0] the placer rejects. Previewed: honoured, and
    // no other label moves. The words cross the blue line under their halo.
    { id: 'F', team: 'opp', pos: 'F', at: LAST_O1, label: 'pressure', labelHint: [16, -2] },
    // No label on the second: his position carries him, and two labelled opponents in the
    // middle of an otherwise empty neutral zone read as a system rather than as two players
    // arriving. `describe` names him.
    { id: 'F', team: 'opp', pos: 'F', at: LAST_O2 },
    // Generic `F`, per the style guide's "where a diagram genuinely does not distinguish
    // individuals". `F1`/`F2` would number three forwards this section never sets up, and
    // `A1`/`A2` is reserved for attackers the section counts — it counts nobody.
    //
    // ⚠️ 'ahead of the puck' IS 17 CHARACTERS AND SO 45.4 ft WIDE — the widest label in this
    // file by a long way, and it is kept because it is the label that does the teaching.
    // Centred on x = 34 it spans about x 11 to 57, comfortably inside the frame. It may
    // clip the near end-zone circle: at the (0, -8) slot its right-hand corner sits about
    // 12.9 ft from the dot at (69, 22) against a 15 ft radius. That is survivable — the
    // label halo breaks the arc behind the text rather than the arc running through the
    // letters, which was rendered and confirmed for `the-puck-decides-not-you` above — but
    // it is a prediction about a slot the placer has not been watched choosing. LOOK AT IT.
    { id: 'F', pos: 'F', at: LAST_MATE_1, label: 'ahead of the puck' },
    { id: 'F', pos: 'F', at: LAST_MATE_2 },
  ],

  routes: [
    { from: LAST_O1, to: LAST_O1_TO, kind: 'pressure' },
  ],

  puck: LAST_PUCK,
};

export default [puckOnTheFarSide, wherethePuckIs, youCannotBeatTwo, theLastPlayerBack];
