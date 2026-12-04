/**
 * Diagrams for the four position documents:
 *   content/positions/center.md
 *   content/positions/winger.md
 *   content/positions/defender.md
 *   content/positions/switching_positions.md
 *
 * (This header said THREE for as long as switching_positions.md has owned the last
 * spec in the file. Count `owner:` before trusting it again.)
 *
 * The owning section is the source of truth for each diagram. Every player and
 * every route below is one its own owner's prose describes, and where that prose
 * hedges — "a coaching choice, not a law", "find out which your team plays" —
 * the caption carries the hedge.
 *
 * THE POSITION DOCUMENTS OVERLAP DELIBERATELY, and the overlaps are diagrammed ONCE.
 * The low zone collapse rotation is described from three sides (the centre leaving
 * the slot, the winger collapsing to it, the defenceman holding the goalmouth); it
 * is drawn once, owned by center.md, whose "Pressuring an Opponent with the Puck"
 * section is the only one that states all five own players' positions in a single
 * passage. The backcheck lane assignment is in center.md and winger.md; it is drawn
 * once, owned by center.md, which is the document that owns the middle-lane driver.
 * Nothing here draws a claim from one position's document under another's name.
 *
 * F1/F2/F3 DO NOT APPEAR IN THIS FILE. All three documents are emphatic that they
 * are roles set by order of arrival rather than people, and winger.md spends a
 * boxed note killing exactly the inference that F1 is the centre. Every glyph here
 * is labelled with the positional vocabulary its own document uses — C, LW, RW, D.
 */

// A caption clause that appears in more than one diagram is imported, never
// retyped. The shoulder clause below was missing from this caption entirely; the
// census that found it, and why it is owed wherever the posture is prescribed, are
// in wall_contact_clauses.mjs.
import { SHOULDER_TAIL } from './wall_contact_clauses.mjs';

// The rule69_clauses.mjs import (CREASE_LINE_IS_THE_CREASE, REFEREE_JUDGEMENT,
// TABLES_ALLOW_OUTSIDE) was removed on 22 October 2026 when winger-offensive-zone-patches,
// its only user here, was shortened to the instruction alone; see that caption's comment.
// rule69_clauses.mjs's header now lists oz-net-front-screen (offensive_zone_play.mjs) as its
// only importer, so the two files agree.

// ---------------------------------------------------------------------------
// Shared anchors. Named once where more than one thing refers to them, so a
// route and the player it starts on cannot drift apart.
// ---------------------------------------------------------------------------

// The high slot, exactly as all three documents define it: "between the dots and
// the top of the circles". All four corners are derived from named positions, so the
// shaded region cannot disagree with the coordinate table.
//
// ⚠️ THE SIDES ARE INSET BY ONE CIRCLE RADIUS, and that is the whole definition.
// The end-zone dots and the tops of the circles sit 22 ft off the middle, so a
// polygon on those four bare anchors is a 15 x 44 ft rectangle LAID ACROSS both
// faceoff circles — 660 sq ft, more than three times the region the corpus
// defines, and it renders with the shading cutting through the painted circle
// arcs. The owner is content/foundation/rink_map.md (§5 "The high
// slot"), whose own diagram `the-high-slot` draws 15 x 14 = 210 sq ft;
// `drive-the-net-after` in playing_without_the_puck.mjs draws the identical
// polygon, and the comment there records the disagreement as a finding about THIS
// file. The circles' inner edges are 22 - 15 = 7 ft either side of the middle, so
// reaching them from a sided anchor is one radius back — the same construction
// rink_map_and_glossary.mjs uses, and the reason it is written as a subtraction
// rather than as a bare 7 is that the anchors are sided and 7 is not.
const CIRCLE_RADIUS = 15;
// The same 7 ft said the other way round, for a corner anchored to a position that is
// already on the middle line (the crease) rather than to a sided one. Both constants
// and both spellings are rink_map_and_glossary.mjs's, deliberately, so the two files
// can be read against each other line by line.
const CIRCLE_EDGE = 7;
const HIGH_SLOT = [
  { at: 'top-of-circle:right', dy: -CIRCLE_RADIUS },
  { at: 'faceoff-dot:right', dy: -CIRCLE_RADIUS },
  { at: 'faceoff-dot:left', dy: CIRCLE_RADIUS },
  { at: 'top-of-circle:left', dy: CIRCLE_RADIUS },
];

// ---------------------------------------------------------------------------
// 1 · Low zone collapse, with the centre gone to the corner
//     owner: content/positions/center.md — "Pressuring an Opponent with the Puck"
// ---------------------------------------------------------------------------

const CARRIER_1 = { at: 'corner:right', dx: 2, dy: 1 };   // (84, 35) deep in the corner
const LW_POINT = { at: 'point:left', dx: 5, dy: 3 };      // (30, -17) leaving his point

const lowZoneCollapse = {
  id: 'centre-low-zone-collapse',
  title: 'Centre in a low zone collapse',
  owner: 'content/positions/center.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-checked at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  caption:
    'Your own defensive zone with the puck in the strong-side corner, at the moment the centre has ' +
    'left the slot to help win it. The strong-side defenceman plays the puck and the centre ' +
    // ⚠️ "usually wins it" TRACKS THE PROSE WORD FOR WORD — center.md:119 and :131, which
    // were themselves corrected from "almost always" in this round. Do not hedge this
    // caption further on its own: a caption more qualified than its body is the mirror
    // image of the defect this line was sent to fix. The open question is recorded and
    // belongs to the prose owner, not here: "a thing usual" is a NAMED member of the
    // absence-of-evidence class that on_ice_communication.md:569 and risk_management.md:164
    // disclose, and center.md carries no such disclosure. If the owner adds one, this
    // caption follows it.
    'joins that defenceman, because two of you on the puck usually wins it; the weak-side winger collapses from ' +
    'their own point to cover the high slot the centre has vacated, while the weak-side defenceman ' +
    'stays at the goalmouth — two layers with two owners. This is a low zone collapse, a coaching ' +
    'choice rather than a rule of hockey: under man-on-man the wingers follow their check into the ' +
    'corner instead, so find out which one your team plays.',

  describe:
    'The defending half of the rink, your own net at the right. Three opposition players: the puck ' +
    'carrier deep in the right corner, and the two opposing defencemen at their points near the ' +
    'blue line. Six of your own: the goalie in the crease; the strong-side defenceman in the ' +
    'corner between the carrier and the net; the centre low in the strong-side circle supporting ' +
    'that defenceman; the weak-side defenceman at the goalmouth on the far side of the net; the strong-side ' +
    'winger high on the right, goal-side of the opposing defenceman they are covering; and the ' +
    'weak-side winger, who has left their point on the left and is skating to the high slot. The ' +
    'high slot is shaded. One route: the weak-side winger’s collapse. The opposition forwards ' +
    'other than the carrier are not drawn.',

  zones: [{ points: HIGH_SLOT, label: 'the high slot' }],

  players: [
    // Opposition: the carrier, and the two point men that the wingers' "stay high
    // covering the points" job is defined against — the section names the points as
    // "the areas near the blue line where the opposing defensemen normally stand".
    // Ours. ⚠️ THIS LINE CARRIED "// ours, filled", WHICH IS WRONG TWICE OVER. Own team
    // is OPEN and the opposition SOLID — rink.mjs draws `const fill = opp ? ink : '#fff'`,
    // so the opposition takes the ink — and a goaltender is a BARE LETTER with no
    // enclosing shape, so it has nothing to fill under either reading. Whose he is comes
    // from the net he is standing in, which is what rink.mjs's `pos === 'G'` branch says.
    { id: 'G', pos: 'G', at: { at: 'crease', dx: 1 } },
    // labelHint (W641): above the circle on a short leader. Unhinted at the floor size the
    // words ran along the top of the faceoff circle.
    { id: 'F', team: 'opp', pos: 'F', at: CARRIER_1, label: 'puck carrier', labelHint: [-18, 2.5] },
    // No opposition forward is drawn at the net front, and that is a rendering
    // decision rather than a tactical one: with one there, no legal slot existed
    // for the weak-side defenceman's own label and the placer put "goalmouth"
    // between him and the goaltender, where it read as the goaltender's. The
    // instruction survives the omission — both center.md and defender.md say the
    // weak-side defenceman holds that ice whether or not somebody is standing on
    // it ("Make sure no opponent is sitting unmarked at the goalmouth").
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'point:right', dy: 4 } },  // (25, 24)
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'point:left', dx: -1, dy: -4 } },  // (24, -24)

    // Own team, all five, as the section places them: "The wingers stay high
    // covering the points, and the weak-side defender holds the net front. You are
    // the flexible low support that links the corner battle and the slot."
    //
    // The strong-side defenceman is unlabelled: five labels in this corner left the
    // "goalmouth" one stranded in the gap between the weak-side defenceman and the
    // goaltender, where it read as the goaltender's. A defenceman drawn beside the
    // puck carrier needs no caption.
    { id: 'D', pos: 'D', at: { at: 'corner:right', dx: 3, dy: -7 } },                             // (85, 27)
    { id: 'C', pos: 'F', at: { at: 'faceoff-dot:right', dx: 8, dy: 3 }, label: 'low support' },   // (77, 25)
    // The goalmouth, on the weak side of the net — "at the goalmouth, between any
    // opposing forward and your goalie". One word, because the first draft's "holds
    // the goalmouth" was too wide for any free slot near the net and the placer
    // dropped it in mid-ice, across the zone label.
    { id: 'D', pos: 'D', at: { at: 'goalmouth', dx: -2, dy: -7 }, label: 'goalmouth' },           // (83, -7)
    // labelHints (W641), this line and the next: both leaderless, beside their players and
    // clear of the blue line, which unhinted at the floor size ran through the first letter of each.
    { id: 'RW', pos: 'F', at: { at: 'point:right', dx: 8, dy: -1 }, label: 'stays high', labelHint: [6, -6.5] },  // (33, 19)
    { id: 'LW', pos: 'F', at: LW_POINT, label: 'collapses', labelHint: [14, -5] },              // (30, -17)
  ],

  // One route only. The rotation is the lesson; the centre is drawn already in his
  // support position rather than arrowed into the corner, because an arrow that
  // finishes pointing at the carrier is the "skate at the puck, not the space"
  // defect this project has already caught once.
  routes: [
    { from: LW_POINT, to: { at: 'high-slot', dx: -4, dy: -6 }, kind: 'skate', bow: -3 },
  ],

  puck: { at: 'corner:right', dx: -1, dy: -1 },
};

// ---------------------------------------------------------------------------
// 2 · Swinging low for the breakout
//     owner: content/positions/center.md
//            — "Without the Puck — Getting Open for the Breakout", and
//              "Carrying the Puck — Free Space"
//
// Deliberately a different moment from diagram 1, and the section says why:
// "This is the situation where your team is about to have the puck ... It is not
// defensive coverage — that is the section above." No opposition is drawn because
// the section this comes from is the free-space one.
// ---------------------------------------------------------------------------

const C_LOW = { at: 'faceoff-dot:right', dx: 6, dy: -5 };   // (75, 17)
// Behind the net and well round to the strong side. Straight behind the net at
// y=0 the puck glyph sat as close to the goaltender as to the defenceman and read
// as the goalie's, the defenceman's own label was placed nearer the goaltender
// than to him, and an outlet from the weak side would have crossed the goalmouth.
const D_BEHIND = { at: 'behind-net', dx: -2, dy: 12 };      // (92, 12)

const swingLow = {
  id: 'centre-swing-low',
  title: 'Centre swinging low for the outlet',
  owner: 'content/positions/center.md',
  // ⚠️ A COMMENT HERE USED TO ANNOTATE NOTHING AND ASSERT THE SUPERSEDED AXIS. It read
  // "Inert as drawn — no opposition player is on this diagram, so the renderer draws
  // circles either way. Declared anyway so the frame is on record if one is added",
  // dangling above `half` with no property under it, and it was introduced by b9ed6b7 —
  // the commit that REVERTED that axis. Team has never decided shape here: `pos` does,
  // 'F' a circle, 'D' a triangle, 'G' a bare letter, 'pylon' an X. The narrower thing
  // that IS true of this spec is that with no opposition drawn the open-versus-solid
  // FILL distinction never appears in it, so nothing in the picture teaches the reader
  // which side is which. The same residue sits in threeDepths below and in
  // rules_primer.mjs, which this file does not own.
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-checked at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,
  numbered: true,

  caption:
    'Your defenceman has the puck behind their own net and the centre is swinging low to be the outlet ' +
    '— inside the faceoff dots and below the hash marks, which in practice means inside the strong-' +
    'side faceoff circle rather than out on the boards, which are the winger’s ice. Having received ' +
    'it, the centre carries out through the middle if that lane is clearly open; if it is not, the puck goes ' +
    'to the winger on the boards instead. Low support like this belongs to the conventional swing ' +
    'breakout, a coaching choice and not a rule: under a centre fly the weak-side winger drops in to ' +
    'take this job instead, so find out which one your team plays.',

  describe:
    'The defending half of the rink, your own net at the right, and no opposition drawn — this is ' +
    'the free-space case. Three of your own players: the defenceman behind their own net with the ' +
    'puck; the centre low in the strong-side faceoff circle, inside the dot and below the hash ' +
    'marks; and the strong-side winger out on the boards above the centre. Two numbered routes: one, the ' +
    'pass from the defenceman to the centre, passing above the goal frame rather than across the ' +
    'goalmouth; two, the centre carrying out through the middle of the ice toward the blue line.',

  players: [
    { id: 'G', pos: 'G', at: { at: 'crease', dx: -1 } },
    // Unlabelled. Behind the net there is no room for one: the placer needs the
    // whole label box on the ice, and every long label anchored out here was
    // therefore dropped beside the goaltender instead, where it read as his.
    { id: 'D',  pos: 'D', at: D_BEHIND },
    // labelHint (W641): above him, inside the circle and leaderless; unhinted at the floor
    // size the words ran out across the circle's right edge.
    { id: 'C',  pos: 'F', at: C_LOW,    label: 'swings low', labelHint: [-4, 7] },
    // "The boards are the strong-side winger's ice", so he sits ON the half-wall.
    // ASSUMES rink.json half-wall.y = 38.5, and a FORWARD's circle — shape carries the
    // position, so r 2.9 whichever team he is on — with 0.375 of stroke, so 3.275 ft of
    // ink. ⚠️ THIS SAID "own-team glyph radius 2.9 ... 1.1 ft of ice to spare", which
    // counted neither the stroke nor the corner arc. dx 4 puts him at x = 73, one foot
    // past where the straight dasher ends, so the boards there are the arc: y = 14.5 +
    // sqrt(28^2 - 1^2) = 42.48, inner ink edge 42.18. His outline tops out at 41.775,
    // leaving 0.41 ft of white — real, but four tenths, not 1.1. The 0.6 ft white halo
    // rink.mjs draws under every glyph does overlap the board line by about 0.2 ft, which
    // is what thins it in the render; the outline itself is clear.
    // dy is 0 for the same reason as the route in diagram 4: the old dy: +4 carried a
    // comment about clearing an end-zone circle that reaches y=37, written when
    // half-wall.y was 33. At 38.5 the half-wall is already outside that circle, and
    // the +4 was drawing this winger's centre at y = 42.5 — standing on the dasher,
    // with 0.9 ft of him clipped clean off by the viewport. In a diagram whose whole
    // contrast is that the boards are his ice and not the centre's, he was the one
    // player you could not fully see.
    { id: 'RW', pos: 'F', at: { at: 'half-wall:right', dx: 4 }, label: 'the winger’s ice',
      // labelHint (W641): level with him to his left, leaderless, clear of the circle.
      labelHint: [-22, -0.5] },
  ],

  routes: [
    // 1 — the outlet. Ends six feet short of the centre's glyph, and is aimed over
    //     the top of the goal frame: it clears the crease and the goalmouth, which
    //     is where the corpus says a puck in your own end must never travel.
    { from: D_BEHIND, to: { at: 'faceoff-dot:right', dx: 11.8, dy: -6.7 }, kind: 'pass' },
    // 2 — "Carry up the middle if the lane is clearly open." Bowed so the route
    //     swings into the middle lane rather than running flat across the zone.
    { from: C_LOW, to: { at: 'blue-line', dx: 12, dy: 4 }, kind: 'carry', bow: 4 },
  ],

  puck: { at: 'behind-net', dx: -5, dy: 9 },
};

// ---------------------------------------------------------------------------
// 3 · The backcheck — the middle lane
//     owner: content/positions/center.md — "Backchecking — the middle lane is
//     usually yours"
//
// winger.md describes the same assignment from the outside lanes. It is drawn
// once, here, because this is the document that owns the middle-lane driver.
// The two defencemen are drawn retreating together and sealing the middle, which
// is the one thing both of the named ways of defending a three-attacker rush have
// in common (defender.md: "Under both: retreat together and keep the middle of
// the ice sealed as long as possible") — so the picture does not silently pick a
// 3-on-2 system that is a coaching choice.
// ---------------------------------------------------------------------------

// ⚠️ WAS `dx: 14` → (26, 2), which put the driver 2 ft CLOSER to the defended goal
// line than the puck carrier at (24, 26) — i.e. drawn AHEAD of the puck. The section
// is about "the forward filling the middle of the ice BEHIND them, arriving late and
// unmarked", and the reader-facing `describe` said "behind him" while the picture said
// the opposite. His anchor also straddled the blue line (x 25) with the puck 3 ft
// outside it, so the route read offside-adjacent — ambiguous rather than wrong, since a
// glyph has no skates, but free to remove.
// Now (16, 2): 8 ft behind the carrier and 9 ft outside the blue line. The START moved
// because the start was free and the tip was not — the tip is fixed by the arrival
// invariant's clearance to the centre at (45, -4), which stays at 10.0 ft.
const DRIVER = { at: 'neutral-zone-mid', dx: 4, dy: 2 };   // (16, 2)

const backcheckMiddleLane = {
  id: 'centre-backcheck-middle-lane',
  title: 'Centre’s backcheck on a rush',
  owner: 'content/positions/center.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-checked at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  // W602 (21 Nov 2026), caption-echo cut: "between that driver and your own net — rather than
  // chasing behind the driver's shoulder" went; the host's "Get to the inside" bullet directly
  // above the marker says it. The lane-assignment hedge is untouched.
  caption:
    'A rush coming back at you, and the centre’s backcheck. The centre comes back on the defensive side of ' +
    'the middle-lane driver, and does not swing wide to help on the carrier, because the defencemen have the carrier and the middle ' +
    'is the ice they are protecting. They are drawn retreating together with that middle sealed. ' +
    'Which backchecker takes which lane is a coaching choice and not a law: some teams give the ' +
    'middle to the first man back, whoever that is, and others pick up man-on-man from the puck ' +
    'outward — so find out which yours plays.',

  describe:
    'The defending half of the rink, your own net at the right, with three opposition forwards ' +
    'attacking from the left. The puck carrier is wide along the top wall; a second forward comes up the ' +
    'middle of the ice behind the carrier, with a route showing that forward crossing the blue line late, behind the ' +
    'play; a third is wide along the bottom wall. Coming back: the centre in the middle lane, already ' +
    'goal-side of the middle ' +
    'driver and between that driver and your own net; a winger in each outside lane, goal-side of the ' +
    'attacker in that lane; the two defencemen retreating together in front of them, keeping the ' +
    'middle of the ice sealed; and the goalie in the crease.',

  // EVERY TRAILING COORDINATE ANCHORED TO `neutral-dot` IN THIS DIAGRAM WAS A
  // FOSSIL. rink.json's neutral_dot_x was corrected from 30 to 20 — the dots are
  // five feet OUTSIDE your own blue line, in the neutral zone, and the old value
  // put all four of them inside the end zones — and the named position was
  // corrected with it. The glyphs moved 10 ft up-ice when it did; these notes did
  // not, so anything below citing an x in the thirties or forties is reading a rink
  // that no longer exists. Read the $comment on `faceoff.neutral_dot_x` before
  // trusting any of them again.
  players: [
    { id: 'F', team: 'opp', pos: 'F', at: { at: 'neutral-dot:right', dx: 4, dy: 4 },
      label: 'puck carrier',
      // labelHint: left of the carrier, close enough to need no leader; the unhinted leader ran
      // down the blue line at x 24 (diagram review, 27 Oct 2026). W641: on two lines at the floor
      // size, up and left of him on a short leader that stays left of the blue line. Level with
      // him and leaderless ([-12, 1]) also measured as his, but at 400 px it sat one blank line
      // above "the middle-lane driver" and the pair read as a four-line stack.
      labelHint: [-16, 8], labelWrap: true },                                  // (24, 26)
    // labelHint: moves this label off a neighbour's label, where the two stacked and read
    // as one player's two-line label (label audit, 27 Oct 2026). W641: at the floor size every
    // slot below him crosses the centre circle and crowds "inside your man", so it sits above
    // him on two lines, on a short leader, the wrapped-block gap keeping it apart from "puck
    // carrier". The words still cross the blue line, as they did at the old size.
    { id: 'F', team: 'opp', pos: 'F', at: DRIVER, label: 'the middle-lane driver', labelHint: [6.5, 10], labelWrap: true },
    { id: 'F', team: 'opp', pos: 'F', at: { at: 'neutral-dot:left', dy: -2 } }, // (20, -24)

    // "Come back on the defensive side of your man — between them and your own net."
    // labelHint (W641): below-left of him on two lines, leaderless. Every one-line slot was
    // nearer the defenceman's triangle than the centre's circle (so it was before W641 too).
    { id: 'C',  pos: 'F', at: { at: 'high-slot', dx: -24, dy: -4 }, label: 'inside your man',
      labelHint: [-8, -9.5], labelWrap: true },                                // (45, -4)
    { id: 'RW', pos: 'F', at: { at: 'neutral-dot:right', dx: 16, dy: 8 }, label: 'outside lane' },  // (36, 30)
    { id: 'LW', pos: 'F', at: { at: 'neutral-dot:left', dx: 14, dy: -6 }, label: 'outside lane',
      labelHint: [6, -6.5] },  // (34, -28); W641: below him, right of the blue line
    { id: 'D',  pos: 'D', at: { at: 'top-of-circle:right', dx: -2, dy: -12 } }, // (52, 10)
    { id: 'D',  pos: 'D', at: { at: 'top-of-circle:left', dy: 14 } },          // (54, -8)
    { id: 'G',  pos: 'G', at: { at: 'crease', dx: 1 } },
  ],

  // One route. The driver's late arrival is the thing the section says nobody
  // picks up; the centre is drawn already inside him rather than arrowed there,
  // because "get to the inside" is a state, not a movement, and an arrow from the
  // driver that finished on the centre would read as a check rather than a lane.
  //
  // ⚠️ AND THE ROUTE BROKE THAT RULE THREE LINES BELOW THE SENTENCE STATING IT. The
  // tip was `dx: 29` → (41, 4), which is 8.94 ft from the centre's anchor at (45, -4)
  // with the centre in the forward half-plane — inside the threshold at which the drawn
  // marks may collide (see THE ARRIVAL INVARIANT in lib/rink.mjs), though on this
  // bearing they did not: the terminal tangent ran 71 degrees off the line to him and
  // missed him laterally by 8.5 ft. Rendered before and after, the two are
  // indistinguishable. It was a real (b) violation and worth fixing; it was NOT "an
  // arrow finishing on the centre", and saying so here would misstate the evidence in
  // the file that is now the invariant's case history. The guard was
  // written against the route the author chose NOT to draw and never applied to the
  // one they did. Nothing caught it for as long as the invariant was prose in FIVE
  // files — six copies, no two alike — and enforced in none. `check-arrivals.mjs` found
  // it on its first run with route ownership modelled, because until then the driver's
  // route was measured against his own teammates rather than against the centre.
  // ⚠️ "Four" is the discredited count, and it stood in the sentence above until the gate
  // caught it a third time. This warning FOLLOWS the sentence rather than interrupting it:
  // rink.mjs:485 records what splicing one into the middle of a clause did last time.
  //
  // Pulled back to `dx: 27` → (39, 4), clearing the centre by 10.0 ft. Shortened
  // rather than terminated in bars: bars mean arrive-and-stop, and the whole point of
  // the middle-lane driver is that he is still coming.
  // ⚠️ READ WHAT THE ARROW ACTUALLY SHOWS. It does not depict arrival into the SLOT and
  // never did: it ends at x 39, with `high-slot` at 69 and `slot` at 76 — thirty-odd feet
  // short — so the slot arrival is carried by the caption and by the centre's placement.
  // What it does now depict, since DRIVER moved back to (16, 2), is arrival into the ZONE:
  // the route runs 23.1 ft and crosses the blue line, which the old 15 ft stub starting
  // inside the line could not do at any length.
  // ⚠️ And the `describe` now SAYS so — "crossing the blue line late, behind the play".
  // It previously read "a route showing him arriving late" while this comment defended it
  // as being "true of the zone entry": a word the reader never heard. A comment asserting
  // a reading the reader-facing text does not carry is the same self-justification this
  // block exists to correct. The qualifier belongs in the text.
  routes: [
    { from: DRIVER, to: { at: 'neutral-zone-mid', dx: 27, dy: 4 }, kind: 'skate' },  // (39, 4)
  ],

  puck: { at: 'neutral-dot:right', dx: 2, dy: 2 },
};

// ---------------------------------------------------------------------------
// 4 · The winger's defensive zone: high, then down the wall
//     owner: content/positions/winger.md
//            — "Without the Puck — Ready to Break Out"
//
// The section is explicit that this job "is defined by a *move* rather than a
// spot, so hold both ends of it", and it gives both ends: high and level with the
// opposing defenceman while they have the puck, then down to between the hash
// marks and the goal line as your team wins it. The glyph is at the high end and
// the route is the trip, because the section's failure mode is a winger who is
// already at the bottom of it.
//
// THE MEASURE THAT MATTERS IS LONGITUDINAL, NOT EUCLIDEAN, and this comment used
// to lead with the wrong one. winger.md:177 does not describe a separation between
// two spots; it describes two DEPTHS and subtracts them — the outlet position "is
// **a little under 44 to 64 feet below** where you started — the blue line is 64 ft
// out from the goal line and **the point sits just inside it rather than on it**,
// while the outlet band runs from level with the faceoff dot, 20 ft out, down to
// the goal line". Both of those figures are distances out from the goal line, so
// the range is a difference of two such distances and nothing else.
//
// ⚠️ THAT QUOTATION HAS BEEN RE-TAKEN, AND THE LINE NUMBER WITH IT. It used to
// read "the point is at the blue line, 64 ft out from the goal line" at :175 —
// a sentence winger.md no longer contains. It was corrected because
// rink_map.md §5 "The point" makes the point an AREA JUST INSIDE the blue line
// rather than the line, so the floor of the range moved from
// a flat 44 to "a little under 44". That gives the drawn 45 ft MORE headroom than
// it had, not less — the correction cannot invalidate this picture, only relax it.
//
// DRAWN, THE TRIP IS 45 FT LONGITUDINALLY, which is the figure to check. ASSUMES,
// all from site/src/data/rink.json AS COMMITTED TODAY: goal_line_x = 89,
// point.x = 25 — a SCHEMATIC anchor sitting on the blue line 64 ft out, while the
// point itself is the area just inside it; rink.json's `point` $comment sets out
// why the coordinate stays on the line — half-wall = (69, 38.5). ⚠️ Every figure
// below assumes point.x = 25 and dies if it moves.
// The glyph is at (27, 15), so 89 − 27 = 62 ft
// out; the route ends at (72, 38.5), so 89 − 72 = 17 ft out; 62 − 17 = 45, inside
// the 44-to-64 range with a foot to spare at the floor.
//
// The same trip is 50.77 ft as the crow flies and 51.24 along the bowed route.
// Those two are recorded because the caption and the sibling comment in
// breakouts.mjs read the range loosely as how far apart the two spots are, and it
// is worth knowing the picture survives that reading too — but they are NOT the
// test. They are the more forgiving measure, they can pass while the owner's fails
// (see rejected alternative (a) below, which does exactly that), and a future agent
// who moves W_HIGH and checks only the hypotenuse will ship a diagram that
// contradicts its own section.
//
// W_HIGH used to be dx 8, i.e. (33, 20): 56 ft out from the goal line rather than
// the anchor's 64, which left the trip 56 − 17 = 39 FT LONGITUDINALLY — five feet
// under the floor the caption quotes at the reader, not the eight tenths the
// Euclidean 43.17 makes it look. The 8 ft was there to keep the winger's circle
// off the opposition defenceman's triangle, 8.94 ft away at (25, 24).
//
// It is closed the way the identical defect in breakouts.mjs `breakout-winger-wall`
// was: by moving the glyph UP-ICE rather than sideways, which is what the section
// describes anyway — "high on your side, roughly level with the opposing defenceman
// you are covering". At dx 2 he is two feet inside the blue line, exactly as the
// sibling's WINGER_HIGH is, and the clearance the old dx was buying is bought by
// dy −5 instead: 9.22 ft from the defenceman's anchor against 8.94 before, which is
// the sibling's figure too. The lateral component goes toward the slot rather than
// the boards because this caption and `describe` both say the winger is "between
// him and the slot" and "goal-side of the opposing defenceman" — dy −5 keeps both
// true (2 ft goal-side, 9 ft inside him), where dy +5 would have reversed the
// second. Nothing else moved: the route's endpoint, its bow and the caption's
// low-zone-collapse hedge are all untouched.
//
// Two alternatives were rejected. (a) dx 5, dy −4 — (30, 16), 47.65 ft straight —
// keeps the glyph further off the blue line but leaves only 42 ft of depth, so it
// passes the separation reading of the range and fails the section's own. (b)
// Correcting the caption and `describe` down to the drawn 43 ft: rejected because
// the range is a fact about two spots on a real sheet, so a picture that cannot
// deliver it is the thing that is wrong, and the `describe` is read aloud to a
// listener who cannot see the drawing to weigh it against.
//
// Note that the quoted figure here read "about 40 feet below where you started",
// which is a sentence winger.md no longer contains — it now gives the "a little
// under 44" to 64 range, and gives Rink Map and Glossary as the owner of both
// figures.
//
// The `describe` calls the opposition defenceman "at his point just inside the
// blue line". That is the owner's wording and it is deliberately kept, even though
// the glyph is anchored ON the line: the offset it describes is smaller than the
// 8.0 ft of ink a defenceman's triangle occupies, so no drawing can carry it, and
// the words are the layer that can.
// ---------------------------------------------------------------------------

const W_HIGH = { at: 'point:right', dx: 2, dy: -5 };          // (27, 15)

const wingerHighThenWall = {
  id: 'winger-high-then-down-the-wall',
  title: 'Winger high, then down the wall',
  owner: 'content/positions/winger.md',
  // The drawn instant is the first half of the move, not the second: "While the other
  // team has the puck you are high on your side". The wall trip is the route, and the
  // caption says it only expires "the moment your team wins the battle below you".
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-checked at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  // ✂️ W458 (18 November 2026), 187 -> 140 words. Two hosts, both rendered this session:
  // winger.md :186 (chunk 012; chunk 011 directly before voices the collapse / man-on-man /
  // hybrid choice and "Find out which one your team plays", and chunk 012-013's facts and body
  // voice the swing / flat / stretch Convention) and switching_positions.md :184 (chunk 013;
  // chunk 012 voices the collapse job, man-on-man, the two senses of "stay high", and "a system,
  // not a law ... Ask which yours plays"). CUT as restatement only: "not halfway to the corner",
  // "rather than a rule of hockey" (the "coaching choice" disclosure stays), "It expires the
  // moment ... but do not leave the point until the battle is actually won" became "Stay high until
  // your team actually wins ...; then come down" (no negation left to run on, per
  // check_caption_negations). KEPT every limb: the position, the
  // collapse-vs-man-on-man choice with its find-out, the "do not leave until won" timing, and
  // the swing / flat / stretch choice with its find-out. No rule or safety limb in this caption.
  caption:
    'A winger’s defensive-zone job, drawn at both ends of one move. While the other team has the ' +
    'puck you are high on your side, level with the opposing defenceman you cover and between ' +
    'them and the slot. Staying high out of the corner is the low zone collapse job, a coaching ' +
    'choice: under man-on-man you follow ' +
    'your man wherever they go, corner included, so find out which your team plays. Stay high until ' +
    'your team actually wins the battle below you; then come down the wall to between the hash ' +
    'marks and the goal line, stick on the ice and feet already moving. That trip belongs to the ' +
    'conventional swing breakout: a flat or spread structure holds you higher toward the blue ' +
    'line, and a stretch sends one winger up ice instead, so find out which one you are in.',
  // Earlier notes, still binding: the collapse hedge covers the DEFENSIVE half of the picture
  // (a winger staying up out of the corner battle drawn beneath him), wording after winger.md's
  // own Convention line and the sibling captions centre-low-zone-collapse, dz-collapse-corner and
  // dz-walk-down-zone; and the stretch / flying-winger limb (W33) is carried by both hosts and
  // must not leave the caption while either host embeds it.

  describe:
    'The defending half of the rink, your own net at the right. Two opposition players: a ' +
    'defenceman at their point just inside the blue line on the right side, and a forechecking ' +
    'forward in the right corner. Three of your own: the goalie in the crease; a defenceman ' +
    'in the corner contesting the puck; and the right winger high on the right side, goal-side of ' +
    'the opposing defenceman they are covering. One route runs from the winger down the wall, ' +
    'hugging the boards, to the outlet position on the boards between the hash marks and the goal ' +
    'line, arriving above the corner battle rather than in it. The centre and the weak-side ' +
    'players are not drawn.',

  players: [
    // labelHint (W641): left of him on two lines, leaderless, above the neutral-zone dot and
    // clear of the blue line. (The old sideways hint, which kept the leader off the blue line
    // -- label audit, 27 Oct 2026 -- laid the floor-size words across that line.)
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'point:right', dy: 4 }, label: 'the man you cover',
      labelHint: [-14, 5.5], labelWrap: true },
    // The corner battle is deliberately unlabelled. Two labels eight feet apart in
    // the corner left the placer no legal slot, and it dropped "the forecheck" forty
    // feet away at the bottom of the boards with a leader line nobody would trace.
    //
    // THE CORNER CLUSTER — forechecker, defenceman and puck — is placed as one
    // group. Moving any one of the three on its own breaks another, which is why
    // the forechecker's overhang survived as long as it did. ASSUMES, all of it
    // checkable against the files named:
    //   boards      y = +/-42.5, x = +/-100      rink.json sheet 85 x 200
    //   corner arc  radius 28, centres (+/-72, +/-14.5) = (100 - 28, 42.5 - 28)
    //   forward     circle r 2.9, stroke 0.75, so 3.275 ft of ink from the centre
    //   defenceman  triangle, circumradius 3.6, stroke 0.8 ROUND-joined, so 4.0 ft
    //   puck        r 1.1                                     (all from rink.mjs)
    // ⚠️ THIS BLOCK USED TO READ "opposition equilateral triangle / own team circle",
    // WHICH IS THE INVERTED AXIS, and it then derived the clearance below from a
    // triangle. SHAPE CARRIES THE POSITION AND FILL CARRIES THE TEAM: the forechecker
    // here is `pos: 'F'`, so he is a CIRCLE — solid, because he is opposition — and the
    // own defenceman beside him is `pos: 'D'`, so he is a triangle, open. Every figure
    // below was re-derived against the glyphs actually drawn.
    // ⚠️ AND THE JOIN IS ROUND, NOT MITER. The old text added (0.8/2)/sin 30 = 0.8 ft of
    // mitre tip to reach "centroid + 4.4 IN INK". rink.mjs draws the triangle with
    // `stroke-linejoin="round"`, so a vertex carries half the stroke and no more: 3.6 +
    // 0.4 = 4.0. rink.json's `point` $comment records the same correction.
    //
    // A glyph in the corner must clear the ARC, not the straight dasher. At the
    // old dy: +2 = (86, 36) the straight boards were 2.1 ft away and the picture looked
    // fine in the source, but that centre is 25.66 ft from the arc centre (72, 14.5) and
    // the circle's ink reaches 28.93 — 0.93 ft PAST the arc's own radius of 28 and 1.23
    // past its inner ink edge, so the glyph crossed the black board line in the render.
    // At dy: -2 he is still 4.47 ft from the corner anchor — the same distance, and still
    // the deepest player on the ice — and his centre is 22.41 ft from the arc centre, so
    // the ink reaches 25.69 and clears the inner board ink at 27.7 by 2.01 ft of white.
    { id: 'F', team: 'opp', pos: 'F', at: { at: 'corner:right', dx: 4, dy: -2 } },

    { id: 'G',  pos: 'G', at: { at: 'crease', dx: -1 } },
    // Comes down with him. Pulling the forechecker in and leaving the defenceman
    // at the old (80, 30) puts the circle 0.79 ft INSIDE the triangle's lower ink —
    // the two glyphs were only 1.42 ft apart to begin with. At (78, 28) they are
    // 1.68 ft apart, and he is still the own player nearest the puck.
    { id: 'D',  pos: 'D', at: { at: 'corner:right', dx: -4, dy: -6 } },
    // labelHint (W641): below-right of him on two lines, leaderless, clear of the blue line.
    { id: 'RW', pos: 'F', at: W_HIGH, label: 'high on your side', labelHint: [8, -9.5], labelWrap: true },
  ],

  // Bowed toward the boards so the trip hugs the wall, and stopped up-wall of the
  // battle: the outlet spot is where you receive, not where you join a fight.
  //
  // ASSUMES rink.json half-wall.y = 38.5, boards at y = 42.5. The route ends ON the
  // half-wall's own y — dy is 0 — so the endpoint tracks that coordinate instead of
  // being computed against a remembered one. It used to carry dy: +4, justified by a
  // comment reading "the end is at y=37 rather than the half-wall's own y=33, because
  // the end-zone circle reaches y=37". Both halves of that had expired: half-wall.y
  // had moved to 38.5, which is already outside the circle, so the +4 no longer
  // bought anything and instead put the endpoint at y = 42.5 — the dasher itself —
  // with the arrowhead's outer wing 0.63 ft into the boards. At dy: 0 the drawn
  // quadratic's maximum y IS the endpoint, 38.5, and the arrowhead's outer wing
  // reaches 39.59, leaving 2.91 ft of ice. If half-wall.y ever moves again this
  // comment is wrong and the picture is not: that is the intended failure mode.
  routes: [
    { from: W_HIGH, to: { at: 'half-wall:right', dx: 3 }, kind: 'skate', bow: 6 },
  ],

  // Contested by both and owned by neither: the section's instruction is to "watch
  // the battle rather than the puck, and read who is going to come out of it with
  // possession", which is a loose puck, not a possessed one.
  //
  // Equal in the ICE A READER SEES, which is not equal centres. The circle carries
  // 3.275 ft of ink from its centre while the triangle's base sits 2.2 ft below its
  // centroid, so the old equal centres — 4.243 ft to each, from (83, 33) — drew the
  // puck 0.13 ft inside the defenceman's circle and 0.30 ft inside the forechecker's
  // base. It was inside both glyphs at once, and it read as the defenceman's puck.
  // At (84, 27) the centres are 5.39 and 6.08 and the visible gaps are 1.70 and
  // 1.71 ft. It crosses the painted faceoff circle by 0.29 ft, which is house
  // normal — the defenceman's glyph crossed it by 1.87 ft in the version this
  // replaces — and it is drawn last, so it stays legible.
  puck: { at: 'corner:right', dx: 2, dy: -7 },
};

// ---------------------------------------------------------------------------
// 5 · The winger in the offensive zone — and the layer that is not his
//     owner: content/positions/winger.md
//            — "Without the Puck — Getting Open and Crashing the Net",
//              and "Carrying the Puck — Free Space" for the shot
//
// The high slot is shaded rather than occupied. winger.md says to leave it for the
// centre; center.md puts the centre further down, "just outside the crease", when
// getting open. Drawing a centre glyph would have to pick one of those, and that
// choice belongs to the documents, not to a picture. So the layer is marked and
// left empty.
// ---------------------------------------------------------------------------

const W_HALF_WALL = 'half-wall:right';
const W_CIRCLE = { at: 'faceoff-dot:left', dx: 4, dy: -4 };  // (73, -26)

const wingerOffensiveZone = {
  id: 'winger-offensive-zone-patches',
  title: 'Winger’s offensive-zone areas',
  owner: 'content/positions/winger.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-checked at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  caption:
    // SHORTENED 22 October 2026 (owner: shorter is better), 2,555 chars -> under 1,000. The only
    // host is the owner, content/positions/winger.md (this caption renders as one chunk). KEPT:
    // the picture; the two-clock timing split (the drawn route is the drive; "well" stays); the
    // high-slot coaching-choice disclosure; the "shoot first" disclosure, now WITH the tactic it
    // qualifies (winger.md's half-wall paragraph; it had stood here with no claim to qualify); the screen instruction
    // (no contact, feet out of the paint AND off the crease line); the ⚠️ post instruction with
    // its every-league scope. DROPPED, each voiced in the host nearby (rendered chunk distance):
    //   · the high-slot definition — the paragraph directly above the marker (previous chunk);
    //   · TABLES_ALLOW_OUTSIDE (Situation 5 E allows a no-contact screen on the line or outside)
    //     and why the line counts as crease — the first facts line under "Net-front and the
    //     crease", two chunks on; the IIHF's both-ways answer on the line is in that section's
    //     "The crease line" bullet. With no claim about Rule 69 left in the caption,
    //     REFEREE_JUDGEMENT has nothing to qualify, and it travels only with such a claim;
    //   · the post limb's USA Hockey attribution, cervical-spine and walking-speed wording — the
    //     body paragraphs right after the marker (next chunk). "anything but your head first"
    //     stays as the instruction.
    // ✂️ W458 (18 November 2026), 191 -> 186 words. Sole host winger.md :474, rendered this
    // session: the caption is chunk 028; the paragraph directly before it in the same chunk voices
    // the high slot and "Which of those your team asks for is a coaching choice, so find out", and
    // chunk 027's facts voice the positions, the high-slot find-out, the two-clock timing, the
    // near post and "never duck". The crease limb's host carrier ("Net-front and the crease") is
    // chunk 030, two chunks on, so the screen limb STAYS here, and now reads "screen with no
  // contact, and keep your feet out of" so "without" cannot be heard reaching the feet. CUT as restatement only: "no
    // position owns it" (the find-out stays), "into one", and the opening sentence folded into
    // the patch list. KEPT: both clocks with "well", the high-slot find-out, the "shoot first"
    // disclosure, the screen limb, and the whole post limb with its every-league scope.
    // W602 (21 Nov 2026), caption-echo cut: each patch's job (home base, one-timer, rebounds and
    // tips) went; the host's "What to do:" paragraph straight after the marker gives them word for
    // word. The sketch also cut "Stay out of the shaded high slot unless your team sends you
    // there"; NOT applied, because the picture shades and labels the high slot and this is the
    // only caption sentence that says why it is drawn empty.
    'Where a winger works in the offensive zone: the half-wall level with the faceoff dot, your ' +
    'own circle and the side of the net. Driving in from your circle or the wall, as drawn, arrive ' +
    'as the shot is taken rather than well before it; if the net front is your assignment, be ' +
    'planted there before the release. ' +
    // ⚠️ THIS SAID "time the crash to arrive as the shot is taken rather than before it" — one
    // timing instruction for two jobs that need opposite ones, and a caption is SPOKEN INTO its
    // host, so a listener got the repaired body and then this. content/positions/winger.md and
    // content/systems/offensive_zone_play.md were both repaired on 23 September 2026 to split
    // them: planted before the release if the net front is your assignment (winger.md:9, :32,
    // :665, Key Takeaway 9; offensive_zone_play.md:526 and its facts block at :519), arriving
    // with the release if you are driving in from the wall or your own circle.
    // ⚠️ THE DRAWN PLAY IS THE DRIVE, not the screen — LW starts in his own faceoff circle and
    // skates to the side of the net — so the old sentence was CORRECT FOR THE PICTURE and wrong
    // only in being unscoped. The repair is the scope, not a reversal; reversing it would have
    // mistaught the route this diagram actually shows.
    // ⚠️ "WELL before it" ADDED 23 September 2026, and the tolerance word is load-bearing HERE
    // for the same reason it is in winger.md:9 — this caption states BOTH clocks fourteen words
    // apart ("rather than before it ... planted there before the release"), and it is spoken
    // into its host as one unit. Without "well" the two clauses read as a flat contradiction and
    // the drive's timing becomes a knife-edge with no tolerance. The owner is
    // content/systems/offensive_zone_play.md:527 — "arrive as the puck is released rather than
    // well before it" — and every other layer carries the word. The quotes ABOVE deliberately
    // preserve the superseded wording; do not "repair" them to match this string.
    // ⚠️ THIS SAID "Leave the high slot ... for the centre: two patches with two owners" — an
    // OWNERSHIP claim stated flat, in the imperative, to a listener who hears the caption alone.
    // FALSE IN THE OFFENSIVE ZONE ON ITS OWN EVIDENCE, not merely by import from the defensive-zone
    // repair of 22 September 2026: content/systems/offensive_zone_play.md, which OWNS this zone,
    // gives the high slot to no position — a forward supporting to form a triangle with the point
    // (:406), a defenceman activated down to the top of the circle (:243), and the late-arriving
    // trailer (:754) all take it. It also contradicted its own host two lines above the marker:
    // content/positions/winger.md:430 reads "gives that upper layer to no position ... Which of
    // those your team asks for is a coaching choice, so find out." Non-negotiable 7.
    // ✂️ Caption wave, 20 Nov 2026 (952 -> 918 chars; NOT under 800 -- both timing clocks, the
    // shoot-first disclosure, the screen/crease limb (host carrier two chunks on) and the post limb
    // (every-league scope) each stay for the W458 reasons above). CUT "; find out who fills it": the paragraph
    // DIRECTLY above the marker, in the caption's own chunk, ends "Which of those your team asks for
    // is a coaching choice, so find out", and the conditional "unless your team sends you there"
    // still keeps the instruction from reading as a law. Post limb RE-WORDED, every part kept:
    // "never meet a goal post head first or duck" is UNCONDITIONAL (review minor: an earlier draft
    // put "never duck" inside "If a defender walks you into the frame", scoping it to that case);
    // "A defender can walk you sideways" keeps the expect-it framing; "anything but your head first"
    // and the every-league scope close the caption as before.
    'Stay out of the shaded high slot unless your team sends you there. ' +
    'From the wall, lean toward the shot: "shoot first" is a bias, not a rule. At the net ' +
    'front, screen with no contact, and keep your feet out of the blue paint and off its red ' +
    'edge. ' +
    // ⚠️ THIS SAID "every clause of Rule 69 that voids a goal for where you stood names the goal
    // crease, and 69.4, the rule for outside it, reaches contact only", hedged as a reading of
    // the rule's structure. FALSE ABOUT THE TEXT, and the hedge does not rescue an absolute a
    // listener hears flat: 69.1's clause (1) reaches an attacking player who "either by his
    // positioning or by contact, impairs the goalkeeper's ability to move freely within his
    // crease OR DEFEND HIS GOAL" (nhl_rules_layout.txt:6035-6037; the IIHF carries the same limb
    // in its own words), and that second limb names no location at all.
    //
    // ⚠️ IT ALSO CONTRADICTED ITS OWN HOST IN THE SPOKEN LAYER. This caption is voiced into
    // content/positions/winger.md, whose body and Key Takeaway 8 were repaired on 18 September
    // 2026 to walk exactly this absolute back and lead on the tables instead.
    //
    // The replacement is not a re-hedge, it is better evidence: both books print the answer to
    // this play in their own reference tables, so the structural working is not needed here and
    // the host carries it in full anyway. TABLES_ALLOW_OUTSIDE was imported here until
    // 22 October 2026 and is no longer (see the note at the top of this file); the constant,
    // with the IIHF's 2025/26-to-2026/27 table renumbering, still has exactly one owner in
    // rule69_clauses.mjs, and it currently has no importer.
    // SAFETY, ADDED 23 September 2026, and it was absent entirely. This caption sends a
    // winger "to the side of the net ... to arrive as the shot is taken" and the drawn
    // skate route ends at (86, -10) — 7.6 ft from the near post at (89, -3), with its
    // terminal tangent running across the face of the net toward the end boards. That is
    // CLOSER to the frame than `entry-wide`'s net drive (11.2 ft), which was given this
    // limb an hour earlier. The sibling's retraction test for `entry-middle-drive` —
    // "the picture deliberately does not send a player into the frame", route tip 27 ft
    // out — was applied here and does NOT refute it: this picture does send him in.
    //
    // Owner's own wording, content/positions/winger.md:430 ("Never: Meet a goal post head
    // first, and never duck. Head up, chin off your chest instead"), :440 (the near-post
    // habit and the braced shove), :671 and Key Takeaway 9 at :738. Primary text verified
    // in this session: sources/huh.txt:220-229 and sources/ibc.txt:1390-1391.
    //
    // ⚠️ THE MARKER IS ON THE INSTRUCTION, NOT ON THE ATTRIBUTION. A listener hears the
    // spoken "Important." land on knowing where the post is, not on USA Hockey's name.
    //
    // ⚠️ THREE WORDINGS THAT ARE WRONG AND WERE DELIBERATELY NOT WRITTEN:
    //   · "never your head" — the source is about what you LEAD with: "anything but your
    //     head FIRST" (ibc.txt:1390-1391).
    //   · "an arm or a shoulder" — that contradicts this corpus's own shoulder
    //     prohibition, imported into two captions in this very file as SHOULDER_TAIL
    //     (three until W507 cut the wall limb from winger-dz-reverse).
    //     The source says "an arm, a leg, or anything but your head first."
    //   · "the collision can happen at walking speed" — the "it" in USA Hockey's sentence
    //     is the INJURY, not the collision, and winger.md:760 makes that reading explicit.
    //
    // ⚠️ NOT PROMOTED TO A SHARED CONSTANT. wall_contact_clauses.mjs owns the boards
    // posture and is not this round's to edit; this string is local and stays local.
    '⚠️ Know where the near post is before the shot, arrive head up with your chin off your ' +
    'chest, and never meet a goal post head first or duck. A defender can walk you sideways into ' +
    'the frame: take it with an arm, a leg, anything but your head first, in every league, ' +
    'checking or not.',

  describe:
    'The attacking half of the rink, the opposition net at the right, with only the opposition ' +
    'goalie drawn. Two of your own players: the left winger on the half-wall at the top of the ' +
    'picture with the puck, and the right winger in the bottom faceoff circle. Two routes: a shot from the half-wall ' +
    'toward the net, stopping short of the crease, and the right winger’s skate to the side of the ' +
    'net, arriving beside it rather than in the blue paint. The high slot, between the faceoff ' +
    'dots and the top of the circles, is shaded and empty — it is the layer a winger stays ' +
    'out of unless their team’s structure sends them there. The ' +
    'opposition defence is not drawn.',

  zones: [{ points: HIGH_SLOT, label: 'the high slot' }],

  players: [
    { id: 'G',  team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    // W472 (18 Nov 2026): LABELS SWAPPED, NO GLYPH MOVED. `half-wall:right` is the +y wall, the
    // TOP of the picture; attacking the net at the right, that is the attackers' own LEFT, so the
    // winger standing there is the LW and the one in the bottom circle (their right) is the RW.
    // The corpus names sides from the player's own side, skating toward the net he attacks.
    // labelHints (W641): "the half-wall" level with him to his left, leaderless and off the
    // circle; "ready to one-time it" below-left on a short leader. That label is wider than
    // the circle he stands in, so it crosses the arc once, steeply, as it did before.
    { id: 'LW', pos: 'F', at: W_HALF_WALL, label: 'the half-wall', labelHint: [-18, -0.5] },
    { id: 'RW', pos: 'F', at: W_CIRCLE,    label: 'ready to one-time it', labelHint: [-22, -8] },
  ],

  // Not numbered: the route drawn is the DRIVE IN from the winger's own circle, and for that
  // job the section has the arrival coinciding with the shot — so these two are simultaneous,
  // and a badge saying one preceded the other would teach the mistiming the section's Common
  // Mistakes warns about ("Arriving at the net front too early on a drive", winger.md:665).
  // ⚠️ The OTHER net-front job is planted before the release, and if this diagram is ever
  // redrawn to show that one the routes stop being simultaneous and the caption's scope
  // clause has to move with them.
  // The crash is bowed so that it *finishes* running across the face of the net
  // toward the end boards rather than pointing into the crease. A route whose
  // terminal tangent aims at the goaltender draws goalie interference, which is
  // the one thing this caption tells the reader to stay out of.
  routes: [
    { from: W_HALF_WALL, to: { at: 'crease', dx: -7, dy: 6 }, kind: 'shot' },
    { from: W_CIRCLE, to: { at: 'goalmouth', dx: 1, dy: -10 }, kind: 'skate', bow: 6 },
  ],

  // ⚠️ WAS INSIDE THE WINGER, 22 September 2026. At { dx: -1, dy: -2 } the disc sat 2.24 ft
  // from the half-wall winger's centre (labelled RW until W472, LW now) and the player glyph's radius is 2.9 ft, so it was drawn INSIDE the
  // circle, over his label -- and this diagram's describe tells a reader where the puck is.
  // breakouts.mjs records the identical defect and its fix: "left at dy -3 ... the disc would
  // have been drawn inside him", resolved at about 4.5 ft from the centre, where the disc's
  // inner edge clears the glyph's stroke.
  // MEASURED AGAINST COMMITTED site/src/data/rink.json -- half-wall {x:69, y:38.5}, the half-wall winger on that
  // datum with no offset, crease {x:86, y:0}.
  // WHICH WAY IT MOVED, and every other direction is taken: +y is the boards, 4 ft away; -y
  // alone puts it on the shot route, which leaves W_HALF_WALL (69, 38.5) for (79, 6) and would
  // pass within 1.4 ft of the disc -- the "blob welded to a route" failure the off-wing puck in
  // this same file was moved to fix. Up-ice and inside at (-3, -3.5) is 4.61 ft from his centre
  // and 3.90 ft off that route, which reads as a puck on his stick.
  puck: { at: 'half-wall:right', dx: -3, dy: -3.5 },
};

// ---------------------------------------------------------------------------
// 6 · The two-on-one
//     owner: content/positions/defender.md — "Defending the Rush — quick reference"
//
// No backchecker is drawn, and that is load-bearing: the section's own caveat is
// that once a backchecker has picked up the second attacker "it is no longer a
// 2-on-1". Drawing one would draw a different situation.
// ---------------------------------------------------------------------------

const D_LANE = { at: 'blue-line', dx: 15, dy: 1 };            // (40, 1)
// (34, 18) here, and (36, -16) on the second attacker below, were both computed
// against rink.json's superseded neutral_dot_x of 30 — see the note in diagram 3.
const CARRIER_6 = { at: 'neutral-dot:right', dx: 4, dy: -4 }; // (24, 18)

const twoOnOne = {
  id: 'defender-two-on-one',
  title: 'Defending a 2-on-1',
  owner: 'content/positions/defender.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-checked at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  caption:
    // W595 (21 Nov 2026), caption-echo census: sole host defender.md; its 2-on-1 bullet, directly after the marker
    // line, voices the why (the goalie can see the shot) and "Ask your coach which you play". KEPT: the
    // instruction, the two-systems disclosure and the no-backchecker picture note.
    // W604 (21 Nov 2026), short-caption echo: "stick flat on the passing side" and "taking the pass away
    // and leaving the shot to the goalie" CUT -- the 2-on-1 bullet the marker closes opens with both
    // (no stick is drawn). Two-systems disclosure and no-backchecker note kept verbatim.
    'A two-on-one, the defenceman backing up under control in the passing lane between the ' +
    'attackers. One of two systems; the other is a timed slide. No backchecker is drawn, because one ' +
    'would make this a different situation.',

  describe:
    'The defending half of the rink, your own net at the right. Two opposition forwards attack ' +
    'from the left, one wide on each side of the ice, with the puck on the one drawn nearer the top of the picture; a ' +
    'route shows that forward carrying toward the top of the faceoff circle on that side. Between and ahead of them is a single ' +
    'defenceman, sitting in the passing lane that joins the two attackers, with a backward ' +
    'skating route showing the defenceman retreating under control rather than stepping up. The goalie ' +
    'is in the crease. Nobody is backchecking.',

  players: [
    // labelHint (W641): left of him on two lines, leaderless, clear of the blue line.
    { id: 'F', team: 'opp', pos: 'F', at: CARRIER_6, label: 'puck carrier', labelHint: [-12, 1], labelWrap: true },
    { id: 'F', team: 'opp', pos: 'F', at: { at: 'neutral-dot:left', dx: 6, dy: 8 },
      // labelHint: below-right, clear of the neutral-zone dot the unhinted slot put the words
      // across (label audit, 3 Nov 2026). W641: on two lines, leaderless, off the blue line.
      label: 'the pass you take away', labelHint: [12, -9.5], labelWrap: true },  // (26, -14)
    // labelHint (W403, re-tuned W641): below him, shifted right so the floor-size words clear
    // the blue line. The placer's slot, out right on a leader, laid the words along the top of
    // the lower faceoff circle.
    { id: 'D', pos: 'D', at: D_LANE, label: 'in the passing lane', labelHint: [10, -6.5] },
    { id: 'G', pos: 'G', at: { at: 'crease', dx: -1 } },
  ],

  routes: [
    // Long enough that the carry's wave (lambda 9 ft) is unmistakably the long one
    // and the defenceman's backward wave (lambda 2.6 ft) the tight one. At the
    // first draft's length the two routes rendered as near-identical squiggles
    // running in parallel, which is the notation collision the reviewer checks for.
    { from: CARRIER_6, to: { at: 'top-of-circle:right', dx: 2, dy: -10 }, kind: 'carry' }, // (56, 12)
    // "Back up under control" — backward skating, not a stop and not a step-up.
    { from: D_LANE, to: { at: 'blue-line', dx: 29, dy: 1 }, kind: 'backward' },            // (54, 1)
  ],

  puck: { at: 'neutral-dot:right', dx: 2, dy: -6 },
};

// ---------------------------------------------------------------------------
// 7 · The three depths in the offensive zone
//     owner: content/positions/defender.md
//            — "Offensive Zone / Carrying the Puck — Free Space"
//
// The section says "Picture three depths in the offensive zone", which is an
// invitation a diagram can accept literally. Depth 3 is shaded and empty on
// purpose: the section calls it "always a commitment" and says somebody must have
// taken your job at the line *before* you go, so a defenceman drawn standing there
// would be teaching the error rather than the rule.
// ---------------------------------------------------------------------------

const threeDepths = {
  id: 'defender-three-depths',
  title: 'Defenceman’s three offensive-zone depths',
  owner: 'content/positions/defender.md',
  // ⚠️ Same residue as swingLow above, same origin (b9ed6b7), same correction: the
  // comment here read "Inert as drawn — 'the opposition are not drawn', so the renderer
  // draws circles either way", annotating no property and restating the axis that commit
  // reverted. `pos` decides the shape; `team` decides the fill. With no opposition drawn,
  // the open-versus-solid distinction simply never appears in this picture.
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-checked at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  // W602 (21 Nov 2026), caption-echo cut: "and where both of you normally are" went. All three
  // hosts carry the default in adjacent prose, and "both of you" mis-addressed the spectator in
  // how_to_watch_hockey.md. The sketch also folded "Just inside the blue line" into "the line";
  // NOT applied — it is the first band's depth, and the picture labels that band only "the
  // default". The step-down condition stays: two hosts' prose lacks it.
  caption:
    'The three depths a defenceman plays at in the offensive zone. Just inside the blue line is the ' +
    'default. The top of the faceoff circle is the activated ' +
    'position: the strong-side defenceman may step down to it to support a cycle or create a shot, ' +
    'but only when there is no immediate threat of a turnover, and from there they can still recover. ' +
    'Below the circles you are a fourth forward and cannot recover if it turns over, which is why ' +
    'that band is drawn empty. Only one defenceman steps in at a time and the other holds the line as' +
    ' the safety — a near-universal coaching convention rather than a rule, and coaches do call ' +
    'exceptions. When in doubt, stay at the line.',

  describe:
    'The attacking half of the rink, the opposition net at the right. Three shaded bands run ' +
    'across the ice, marking the three depths: one just inside the blue line, one at the top of ' +
    'the faceoff circles, and one below the circles near the goal line. Both of your defencemen ' +
    'are in the first band, just inside the blue line. A route runs from the strong-side ' +
    'defenceman down to the second band at the top of the circle. The third band is empty. One ' +
    'of your forwards is on the strong-side half-wall with the puck, the cycle the strong-side ' +
    'defenceman is stepping down to support. The rest of the forwards and the opposition are ' +
    'not drawn.',

  zones: [
    { points: [
        { at: 'blue-line', dy: 38 }, { at: 'blue-line', dx: 7, dy: 38 },
        { at: 'blue-line', dx: 7, dy: -38 }, { at: 'blue-line', dy: -38 },
      ], label: 'the default',
      // labelDx (W403): centred on the band (x 28.5) the bold blue words straddled the
      // blue line itself, same colour as the paint, the line running through the "e" of
      // "the". Shifted so the words start just inside the band, clear of the line, and
      // run out to the right. The band, not the words, still marks the depth.
      // W641: at the floor size (3.95 ft) the words are wider, so 5.5 put the "t" back on
      // the line and ran "the default" into "activated" as one phrase. labelDx 9 clears the
      // line; labelDy -5 here and +5 on "activated" put the two band labels on separate rows.
      labelDx: 9, labelDy: -5 },
    { points: [
        { at: 'top-of-circle:right', dx: -3, dy: 16 }, { at: 'top-of-circle:right', dx: 3, dy: 16 },
        { at: 'top-of-circle:right', dx: 3, dy: -60 }, { at: 'top-of-circle:right', dx: -3, dy: -60 },
      ], label: 'activated', labelDy: 5 },
    // Below the circles: the circles' near edge to the goal line. Held to y = ±30
    // so the band stays inside the corner radius rather than running out over the
    // dasher, which zones are not clipped against. (The arc is centred (72, 14.5)
    // with r 28, so the boards are at y ±39.80 at x 84 and ±36.75 at x 89 — the
    // ±38 the other two bands use is 1.25 ft OUTSIDE the dasher at the goal line.
    // The narrower band is the constraint, not a different kind of region.)
    //
    // DELIBERATELY UNLABELLED, and this is the one band that cannot carry a label.
    // A zone label is drawn at the average of the polygon's vertices, with no
    // collision avoidance and no way to move it from a diagram module. This band is
    // symmetric about y = 0 and spans x 84–89, so that average is (86.5, 0) — the
    // middle of the goal crease. At 3.2 ft type "a commitment" is 21.5 ft wide (wider
    // still at the W641 floor, 3.95 ft), so it ran x 75.8 to 97.3: across the crease,
    // across the goal frame (89 to 92.3)
    // and out to 2.7 ft from the end boards. Recutting the polygon is the fix used
    // for 'the slot' lower in this file, where the same average put the word "slot"
    // across a goaltender — but that region is a wedge and could be recut. A
    // symmetric depth band cannot be: breaking its symmetry to move the word would
    // make the picture assert a depth is deeper on one side of the ice.
    //
    // Shortening does not help either. The band is 5 ft wide in x, so ANY label over
    // five characters overhangs it; the other two bands overhang just as far and get
    // away with it because there is nothing at x 28.5 or x 54 to overhang ONTO.
    //
    // The caption and the describe both name the three depths in the order they are
    // drawn, and the describe says the third is empty — which is now literally true,
    // so a listener and a reader get the same picture. If zones ever gain a label
    // anchor in site/scripts/lib/rink.mjs, this label belongs back, out at about
    // y +20 where there is open ice.
    { points: [
        { at: 'corner:right', dx: 2, dy: -4 }, { at: 'goal-line', dy: 30 },
        { at: 'goal-line', dy: -30 }, { at: 'corner:left', dx: 2, dy: 4 },
      ] },
  ],

  // Two feet inside the point anchor, which puts the glyph's CENTRE well inside the
  // "default" band. ⚠️ It does NOT put the whole glyph inside it, and this comment
  // used to claim it did — "so the glyphs sit inside the band instead of straddling
  // its edge". Measured off the built SVG (site/public/diagrams/defender-three-depths.svg,
  // ASSUMES rink.json point.x = 25 and blue_line_x = 25): the triangle is drawn
  // "M 27 -23.60 L 30.12 -18.20 L 23.88 -18.20 Z", so its base runs x 23.88 to
  // 30.12, and with the 0.8 round-joined stroke the ink runs 23.48 to 30.52 — 1.52 ft
  // of it across the band's left edge at x 25, and 2.12 ft counting the white halo.
  // It straddles.
  //
  // dx 2 STAYS, because the alternative is worse. A base half-width of 3.12 ft (3.52
  // in ink) cannot be cleared by any dx under 3.52, and the band is only 7 ft wide, so
  // a glyph placed to clear the edge would centre at x 28.5 and fill the band. Worse,
  // it would put the marker three and a half feet inside the blue line — a measured
  // offset for "just inside the line" that no document in this corpus states. The
  // owner gives none on purpose; see rink.json's `point` $comment. The glyph is wider
  // than the distinction it is being asked to draw, which is why the CAPTION carries
  // it ("Just inside the blue line is the default") and the band carries it in shape.
  players: [
    // labelHints (W641): both to the right of their players and leaderless, so the floor-size
    // words clear the blue line (unhinted, each ran through it); "holds the line" on two lines.
    { id: 'D', pos: 'D', at: { at: 'point:right', dx: 2 }, label: 'may step down', labelHint: [12, -6.5] },
    { id: 'D', pos: 'D', at: { at: 'point:left', dx: 2 },  label: 'holds the line', labelHint: [6, -9.5], labelWrap: true },
    // ON the half-wall, which is what the describe calls him: "on the strong-side
    // half-wall with the puck". He carried dy: +2 with nothing justifying it — a
    // third instance of the stale offset that moved the winger and the pinned
    // player in this round, written when rink.json's half-wall.y was 33 and
    // 35 was still open ice. Against 38.5 it drew him at y = 40.5, and an
    // a forward's circle of radius 2.9 tops out there at 43.4 — 0.9 ft through the
    // dasher, 1.28 ft counting the 0.75 stroke. Nothing was clipped, so no render
    // looked broken; he was simply standing in the boards. ASSUMES half-wall.y =
    // 38.5 and boards at 42.5: at dy 0 the circle reaches 41.4, or 41.78 of ink.
    { id: 'F', pos: 'F', at: 'half-wall:right', label: 'the cycle' },
  ],

  routes: [
    { from: { at: 'point:right', dx: 2 }, to: { at: 'top-of-circle:right', dx: -1 }, kind: 'skate' },
  ],

  // Inside and up-ice of him, on the same bearing it always had — only pushed out
  // far enough to clear. It was 5.0 ft from his centre while he stood in the
  // boards; bringing him back to the half-wall would have left it 3.61 ft away,
  // i.e. the 1.1 ft disc overlapping his 2.9 ft glyph, which is the "puck drawn
  // under its own carrier" defect the layering diagram in puck_support_and_spacing
  // already had to fix once. At (65, 36) it sits 4.72 ft out and clear.
  puck: { at: 'half-wall:right', dx: -4, dy: -2.5 },
};

// ---------------------------------------------------------------------------
// 8 · D-to-D goes behind the net, never across the slot
//     owner: content/positions/defender.md
//            — "Carrying the Puck — Free Space", the D-to-D rule
//
// The picture shows only the play the section tells you to make. The play it
// forbids is carried by the shaded slot and by the caption, because the notation
// has no symbol for "not this" and inventing one is how a private notation starts.
// ---------------------------------------------------------------------------

const D_STRONG = { at: 'faceoff-dot:right', dx: 14, dy: 2 };  // (83, 24)
const D_WEAK = { at: 'faceoff-dot:left', dx: 14, dy: -2 };    // (83, -24)

const dToD = {
  id: 'defender-d-to-d-behind-the-net',
  title: 'D-to-D pass behind your net',
  owner: 'content/positions/defender.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-checked at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  caption:
    'A defence-to-defence pass in your own end goes behind your own net, below the goal line, and ' +
    'never across the slot — the shaded area, where most goals are scored from. One intercepted in' +
    ' front of the net is a point-blank chance against, and among the most punished mistakes in the ' +
    'game — coaching emphasis, not a counted ranking. The same holds if you are carrying rather than ' +
    'passing: if no pass is on, skate behind the net to the other side instead of going through the ' +
    'middle. What varies between teams is the route rather than the prohibition — some exchange high ' +
    'in the zone instead, above the tops of the circles, so ask your coach which yours uses.',

  describe:
    'The defending half of the rink, your own net at the right. Two of your defencemen stand low ' +
    'in the zone, one on each side, level with the faceoff dots and toward the goal line, with ' +
    'the puck on the right-hand one. A passing route runs from that defenceman around behind their own net, ' +
    'dipping below the goal line and passing behind the goal frame, to their partner on the far ' +
    'side. The goalie is in the crease and an opposition forward stands in front of the net in ' +
    'the lane the pass is deliberately not taking. The slot is shaded: a narrow band down the middle ' +
    'of the ice between the inner edges of the two faceoff circles, running from the top of the ' +
    'circles to the front of the crease. It is not a marking on the ice.',

  // THE GLOSSARY'S SLOT, corner for corner. content/foundation/rink_map.md
  // owns the word — "the area directly in front of the net, between the two faceoff
  // circles, running from the top of the circles down to the goalmouth" — and its own
  // diagram `the-slot` draws (54,±7) to (83,±7). This polygon is that one.
  //
  // ⚠️ It previously ran x 69→83 at y ±22: 616 sq ft containing most of both faceoff
  // circles, which is neither the slot (it dropped the whole 54→69 half of it) nor the
  // low slot (it added the ±7→±22 ice the owner assigns to the circles). That matters
  // beyond tidiness, because the caption describes the shaded ice as the slot's — it
  // used to say "the highest-danger ice there is", from defender.md's "The slot is the
  // highest-danger area" — and no claim about the slot is true of the inside of both
  // faceoff circles. Either the label had to match the region or the region the label,
  // and the owner decides which.
  //
  // ⚠️ CAPTION RE-WORDED 17 November 2026 (W394). "The highest-danger ice there is"
  // outranked the owner: rink_map.md gives that role to home plate (wider than the
  // slot) and the inner slot, and its own line for the slot is "it is where most goals
  // are scored from". The caption now uses those words. defender.md still carries the
  // superlative; that is content and is not this file's to change.
  //
  // `danger: true` because this region means "never pass across here". In the target
  // blue it read as "stand here" — the notation collision site/scripts/lib/rink.mjs
  // warns about, and the reason breakouts.mjs's breakout-d-to-d marks its house the same way.
  //
  // The depth still stops at the FRONT OF THE CREASE rather than the goal line, which
  // is the owner's line too ("outside the crease"): the crease is 6 ft deep off a goal
  // line at x 89, so x 83, reached here from the crease anchor at 86. The goalmouth is
  // a separate layer with a separate owner in this document anyway.
  zones: [
    { points: [
        { at: 'top-of-circle:right', dy: -CIRCLE_RADIUS },
        { at: 'crease', dx: -3, dy: CIRCLE_EDGE },
        { at: 'crease', dx: -3, dy: -CIRCLE_EDGE },
        { at: 'top-of-circle:left', dy: CIRCLE_RADIUS },
      ], label: 'the slot', danger: true },
  ],

  players: [
    // Deeper in the crease than elsewhere in this file. That was originally forced by
    // the old full-width zone, whose centroid sat at (76, 0) and put the word "slot"
    // across a goaltender at the front of the crease; the corrected polygon's centroid
    // is (68.5, 0), eighteen feet clear of him, so the placement is no longer load-
    // bearing. It is left alone because moving a glyph that nothing requires to move is
    // how a re-render acquires a new collision.
    { id: 'G', pos: 'G', at: { at: 'crease', dx: 1 } },
    // labelHint (W641): below-left on a short leader, under the circle's dot; the words cross
    // the circle's left arc once. Unhinted at the floor size they ran along its lower arc.
    { id: 'D', pos: 'D', at: D_STRONG, label: 'you, with the puck', labelHint: [-22, -6.5] },
    // labelHint: below and left, inside the circle like the label above. The unhinted slot
    // put the words across the left faceoff dot (label audit, 3 Nov 2026); re-tuned W641.
    { id: 'D', pos: 'D', at: D_WEAK,   label: 'your partner', labelHint: [-14, -6.5] },
    // In the low slot, inside the shaded band. At (74, 9) he stood 2 ft OUTSIDE the
    // corrected region while the describe text said he "stands in the slot"; at (78, 4)
    // his glyph overhung the band's top edge and its white halo ate the last letter of
    // the zone label, which is drawn at the polygon's centroid and occupies rink y 0 to
    // about +2.3 (about +2.9 at the W641 floor size, 3.95 ft). Below the label instead:
    // r 2.9 at y -4 spans -6.9 to -1.1, so he is
    // wholly inside a band that stops at -7 and wholly clear of the word.
    { id: 'F', team: 'opp', pos: 'F', at: { at: 'slot', dx: 2, dy: -4 } },   // (78, -4)
  ],

  // Bowed hard enough to pass behind the goal frame (which reaches x = 92.3) and
  // still stay inside the end boards: the arc's furthest point is about x = 95.
  routes: [
    { from: { at: 'faceoff-dot:right', dx: 16, dy: -4 },
      to:   { at: 'faceoff-dot:left', dx: 16, dy: 4 }, kind: 'pass', bow: 20 },
  ],

  puck: { at: 'faceoff-dot:right', dx: 17, dy: -3 },
};

// ---------------------------------------------------------------------------
// winger.md, "Defensive Zone: Carrying the Puck — Under Pressure".
//
// A PAIR, and they must be read as one. The section's teaching is not "here is a
// rim" but the CHOICE between two plays that beat opposite mistakes: "A rim beats a
// checker who is sealing you against the boards, because it goes past them. A
// reverse beats a checker who has over-committed and skated past you, because it
// goes back into the space they just left." One picture cannot hold two different
// checker positions, so there are two, and each caption names the other.
//
// GEOMETRY, checkable against src/data/rink.json and rink.mjs:
//   boards        y = 42.5            half-wall:right = (69, 38.5)
//   forward       circle r 2.9 + stroke 0.75/2 = 3.275 ft of ink from centre
//   defenceman    triangle, circumradius 3.6 + 0.4 of ROUND-joined stroke = 4.0 ft
// ⚠️ THIS BLOCK USED TO READ "own circle / opposition equilateral triangle ... joined
// MITER", which is the inverted axis on top of the wrong join, and it concluded "an
// OPPOSITION glyph cannot stand there: 38.5 + 4.4 = 42.9 would draw a body through the
// boards." That conclusion is FALSE for the glyphs actually drawn. Shape carries the
// POSITION: both checkers below are `pos: 'F'`, so both are circles — solid, because
// they are opposition — and a circle on the half-wall reaches 41.775 whichever side it
// belongs to. What cannot stand on this datum is a DEFENCEMAN of either team, whose
// triangle reaches 42.5 and sits on the dasher; that is the one glyph rink.json's
// `half-wall` $comment is about.
// ⚠️ AND DO NOT PUT A BOARD DISTANCE BACK IN EITHER `describe`. Both read "stands three
// feet off the boards", which was `dy: -3.1` read as though the datum were the dasher.
// It is not: `half-wall` is y 38.5 and the boards are 42.5, so the winger's CENTRE is
// 7.1 ft off them and his ink stops 3.8 ft short. winger.md gives no number — its
// Position line says "Against the boards" — so the figure was invented as well as
// wrong, in the one diagram whose whole subject is how close to the wall you are. The
// describes now say "on the wall", which is the owner's claim and what the picture
// shows. If you want the drawn winger nearer the dasher, the constraint to solve is the
// puck: he sits inside the datum only so the puck can sit outside him at dy +2.3 and
// still clear the boards.
// So a winger ON the half-wall reaches y = 41.775 and clears the dasher by 0.725 ft,
// which is what half-wall's y was tuned for. Both checkers below are placed inside him
// because that is where the prose puts them — containment and over-commitment are read
// off the ice they take away — and not because the boards forced it.
// ⚠️ SHOULDER, 19 Sep 2026 — BOTH DZ CAPTIONS BELOW. They carried "forearm and hip into the
// contact rather than the point of your shoulder", which is the narrow half of USA Hockey's
// instruction and, read aloud, put the negation in front of the head-up limb.
// (1) THE LIMB. USA Hockey writes two sentences and they differ on both axes: sources/ibc.txt
//     :1453, "Never hit the boards or glass with the tip of your shoulder - it can cause
//     injury" (absolute, narrow), and :692, "Avoid hitting the boards with the shoulder" (soft,
//     broad, under the objective "checked while skating parallel to the boards" — the wall
//     battle these two diagrams draw); ibc.txt:1537 and huh.txt:647 print "No shoulder contact
//     on the boards, if possible". All read this session. A listener told only that the TIP is
//     ruled out infers the flat of the shoulder is available.
// (2) "not", NEVER "never", for the whole shoulder. USA Hockey writes exactly one "never" here
//     and it is the tip; the broad sentences are "avoid" and "if possible".
// (3) THE CLAUSE ORDER MOVED, and that is not a tidy. With the shoulder limb mid-sentence,
//     appending the hedge would give "rather than the point of your shoulder, and not the whole
//     shoulder if you can help it, head up and chin off your chest" — a negation still live
//     when the list resumes, reaching a listener as an instruction NOT to keep the head up.
//     That inversion is what commit 49f1dc6 exists to repair, and forechecking_systems.mjs
//     states the placement rule in terms: the shoulder limb goes AFTER "chin off your chest",
//     never before it, so the sentence ends on the negation with nothing to carry onto.
//     The replacement is content/positions/winger.md:662's own sentence, adopted verbatim.
// (4) NO COUNT MOVED. "Those are two different injuries" counts the turned back and the tucked
//     chin, which the corpus keeps as a pair because their EVIDENCE differs. The shoulder is a
//     posture instruction with no mechanism named for it and was never a member of that pair,
//     so it does not make the count three here — unlike forechecking_systems.mjs, whose owner
//     section does enumerate three prohibitions and whose captions say so.
const wingerDzRim = {
  id: 'winger-dz-rim',
  title: 'Rimming past a sealing checker',
  owner: 'content/positions/winger.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-checked at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  // ✂️ SHORTENED 8 November 2026 (SG208, 1,122 chars). Two hosts, winger.md :119 (chunk 8) and
  // passing_and_receiving.md :209 (chunk 9), both rendered 8 Nov. Cut:
  //   - the gloss on what a rim is ("a hard shot along the boards that follows the curve of the
  //     rink past them to a teammate further around"): winger.md "What to do" :113 (chunk 7, the
  //     paragraph before the marker's own two) voices it word for word; passing_and_receiving.md
  //     voices it in its rim/reverse table, "Hard, flat, low on the boards, following the curve
  //     of the rink" (:203, chunk 8, directly before the marker).
  //   - "It is a valid play and not an admission of failure": tactical reassurance, not a
  //     hazard; winger.md :135 voices it ("a completely valid play"), passing_and_receiving.md
  //     does not, so it is cut as narrative rather than as a carried limb.
  // KEPT WORD FOR WORD: "keep your feet wide and low and still moving" (passing_and_receiving.md
  // never voices the pinned-on-the-wall point), the timing sentence, and the WHOLE wall limb
  // with SHOULDER_TAIL (since W375 the posture half sits before the ⚠️, the prohibitions after it).
  // (W507 comment fix, 19 Nov 2026: this note used to say passing_and_receiving.md :213 reads "the
  // wall-contact warning both captions carry". It no longer does. Since W459 :213 states the two
  // prohibitions itself under ⚠️ and :215 the posture; the limb is kept here because
  // winger-dz-reverse no longer carries it and leans on this caption -- the DEPENDENCY declared
  // in scripts/check_caption_pairs.py -- and because a reader of this picture alone needs it.)
  // ✂️ RE-ORDERED 16 November 2026 (W375), no word changed: the posture sentence with SHOULDER_TAIL
  // now comes BEFORE the glyph, so the amber run (glyph to end of caption) is the two prohibitions
  // and the two injuries only, 222 chars instead of 402. SHOULDER_TAIL still follows the posture,
  // never a prohibition, and both hosts still voice the whole wall limb.
  // ✂️ W458 (18 November 2026), 192 -> 162 words. Both hosts rendered this session: winger.md
  // :117 (chunk 008; chunk 007 directly before voices "A rim beats a checker who is sealing you
  // against the boards, because it goes past them" and "Make that pick before the puck is on
  // your stick") and passing_and_receiving.md :209 (chunk 009; chunk 008's facts and table voice
  // "Rim if they still have you pinned" and "A checker sealing you against the wall — the puck
  // goes past them"). CUT as restatement: the why-the-puck-is-drawn-there clause (now an
  // instruction, "as drawn"), "containing rather than chasing", "exactly", "not once you are
  // pinned". KEPT WORD FOR WORD, for the reasons above: the feet-moving / pinned limb, and the
  // WHOLE wall limb with SHOULDER_TAIL before the glyph and both prohibitions and the two
  // injuries after it. (Reason as of W458, superseded: passing_and_receiving.md :213 then said
  // "the wall-contact warning both captions carry"; see the W507 note above for why the limb
  // stays.)
  caption:
    // W609 (21 Nov 2026), long-caption census: CUT "The checker is inside you, taking away the middle,
    // so a RIM beats them because it goes where they are not." -- both hosts voice it in the chunk
    // before the marker (winger.md "A rim beats a checker who is sealing you against the boards, because
    // it goes past them"; passing_and_receiving.md's table "the puck goes past them"); the opening now
    // names the play ("Rimming past a checker ..."). The wall limb, SHOULDER_TAIL and every
    // check_caption_pairs CARRIES phrase (never turn your back / never duck / chin off your chest) are
    // untouched.
    'Rimming past a checker who has sealed you against the boards, in your own end. Keep the puck on ' +
    'the far side of your body from them, as drawn, and ' +
    'keep your feet wide and low and still moving: a stationary player on the wall gets pinned. ' +
    'Decide where the puck is going while you are still skating to ' +
    'it. Skates parallel to the boards, ' +
    'forearm and hip to the wall, head up and chin off your chest' + SHOULDER_TAIL +
    ' ⚠️ Rim or reverse, never turn your back to anyone coming at you and ' +
    'never duck. Those are two different injuries — a hit from behind you cannot brace for, and a ' +
    'chin tucked to the chest, which does not need speed to do it.',

  describe:
    'The defending half of the rink, your own net at the right. Your goalie is in the crease. ' +
    'Your right winger is on the wall, level with the faceoff dot, ' +
    'holding the puck on the ' +
    'boards side of their body. An opposition forward is a little inside the winger and a little up-ice, ' +
    'between the winger and the middle of the ice, sealing them to the wall. A second player of yours ' +
    'waits on the same boards up at the blue line. A passing route runs from the winger along the ' +
    'boards, bowed into the wall so it hugs it, past the checker and up to that teammate.',

  players: [
    { id: 'G',  pos: 'G', at: { at: 'crease', dx: -1 } },
    // Inside him and slightly up-ice: "sealing you against the boards" is containment,
    // so he takes the middle away rather than attacking the puck. At y = 29 his apex
    // reaches 33.4 and the winger's ink stops at 35.225, so 1.825 ft of ice separates
    // two players the prose has leaning on each other. Any closer and the glyphs merge.
    { id: 'F',  team: 'opp', pos: 'F', at: { at: 'half-wall:right', dx: -3, dy: -9.5 },
      label: 'seals you to the wall' },
    { id: 'RW', pos: 'F', at: { at: 'half-wall:right', dy: -3.1 } },
    // The rim's destination, on the same wall at the blue line: dx -44 from (69, 38.5)
    // puts him at x = 25, the blue line, at the half-wall's own y — so he clears the
    // dasher by the identical 0.725 ft and the coordinate tracks half-wall if it moves.
    // W611 labelHint (21 Nov 2026): "up the wall" was drawn across the blue line. W641: at the
    // floor size no slot inside the zone clears that line, so [-12, -6.5] sits it just outside
    // the zone, below-left of W2, leaderless and clear of paint.
    { id: 'W2', pos: 'F', at: { at: 'half-wall:right', dx: -44 }, label: 'up the wall', labelHint: [-12, -6.5] },
  ],

  // Bowed into the boards so the rim hugs the wall rather than cutting the middle —
  // a rim that leaves the wall is a pass, and a pass through your own zone is the
  // thing the section tells you not to force.
  routes: [
    { from: { at: 'half-wall:right', dy: -2.5 }, to: { at: 'half-wall:right', dx: -38, dy: -2.5 }, kind: 'pass', bow: -6 },
  ],

  // On the boards side of the winger — "puck on the far side of your body from the
  // checker", which is the one spatial fact this diagram exists to assert. 5.4 ft from
  // his centre: the circle carries 3.275 ft of ink and the puck 1.1, leaving 1.025 ft
  // of white. The move is split between the two so the puck stays off the wall — the
  // winger to dy -3.1 and the puck to dy +2.3 — and the puck's outer ink reaches
  // y = 41.6, 0.65 ft inside the boards.
  // ⚠️ THIS WAS 4.5 FT, AND THE NOTE HERE CALLED THE RESULT "0.125 ft of white" AS
  // THOUGH THAT SETTLED IT. It does not: 0.125 ft is 0.95 px at 1440 and **0.42 px on a
  // 375 px phone**, so the two shapes rendered as one and the picture read as a lollipop
  // rather than a player with the puck outside his body. The arithmetic was right and
  // the conclusion was wrong, because nothing converted feet into pixels at the width a
  // reader actually holds. Found by rendering the page, not by reading the spec.
  puck: { at: 'half-wall:right', dy: 2.3 },
};

const wingerDzReverse = {
  id: 'winger-dz-reverse',
  title: 'Reversing past an over-committed checker',
  owner: 'content/positions/winger.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-checked at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  // CAPTION HISTORY, condensed W507 (19 Nov 2026). The W375 re-order and the 8 Nov / W458 notes
  // that said the WHOLE wall limb was "KEPT IN FULL" here described text that is no longer in
  // this caption and have been removed so the file does not contradict itself.
  //  - 8 Nov 2026 and W458: the gloss on what a reverse is, "read which of the two you are
  //    facing", the puck-protection technique and "the other half of the rim-or-reverse
  //    decision" were cut as restatement; both hosts voice them beside the marker.
  //  - ⚠️ WHO CALLS, corrected W458 after diagram review: the RECEIVER calls, not the carrier --
  //    on_ice_communication.md :159 ("Said by a teammate arriving behind the carrier"), :345
  //    ("called to the retriever, not chosen by them"), breakouts.md :332 ("The receiving
  //    teammate must call for it"). "Do not reverse on hope" is passing_and_receiving.md
  //    :194/:219. A reviewer sketch "because you are facing the wall" was NOT written: the
  //    carrier on the wall is side-on, skates parallel to the boards.
  //  - ✂️ W507: the WHOLE wall limb CUT (posture + SHOULDER_TAIL + the ⚠️ prohibitions and the
  //    two injuries). Both hosts embed winger-dz-rim DIRECTLY before this diagram (winger.md
  //    :117/:119, passing_and_receiving.md :209/:211), and that caption carries the identical
  //    limb word for word, so a listener heard it twice in two breaths. Layer test, both hosts,
  //    19 Nov: winger.md voices both prohibitions in the facts Never lines (:99-:100) before
  //    the markers and in the bullet at :126 right after, posture at :125;
  //    passing_and_receiving.md :213 states the prohibitions itself under ⚠️ (since W459) and
  //    :215 the posture and the two injuries. A reader of this picture alone loses the limb; the
  //    W459 safety ruling accepted that for the reverse and not for the rim, and the W507 safety
  //    review upheld the cut. The caption carries no ⚠️ now, so it speaks no "Important.".
  //  - ⚠️ DEPENDENCY, declared in scripts/check_caption_pairs.py: winger-dz-rim must stay
  //    embedded directly before this diagram in every host and must keep the wall limb. If
  //    either stops being true, the limb comes back here.
  caption:
    'Beating a checker who has over-committed and skated past you up the wall, in your own end.' +
    ' The ice they have just left is behind you, so the play that beats them is a REVERSE to a ' +
    'teammate arriving there, and that teammate calls it — "reverse!" — because you cannot see them ' +
    'behind you; without the call, do not reverse on hope.',

  describe:
    'The defending half of the rink, your own net at the right. Your goalie is in the crease. ' +
    'Your right winger is on the wall, level with the faceoff dot, ' +
    'with the puck on the ' +
    'boards side of their body. An opposition forward has skated past the winger and is now up-ice of the winger ' +
    'and slightly inside, the forward’s momentum carrying them away from the puck. Your defenceman is ' +
    'arriving behind the winger, deeper toward the corner. A passing route runs from the winger ' +
    'back down the boards to that defenceman, in the opposite direction to the checker.',

  players: [
    { id: 'G',  pos: 'G', at: { at: 'crease', dx: -1 } },
    // Past him and still going: 9 ft up-ice, so there is no glyph overlap in x at all
    // (the winger's ink spans x 65.725 to 72.275; this centroid is at x = 60) and the
    // picture reads as a player who has gone by rather than one standing beside him.
    { id: 'F',  team: 'opp', pos: 'F', at: { at: 'half-wall:right', dx: -9, dy: -5.5 },
      // labelHint: to his left, clear of every line. The unhinted slot put the words across the
      // faceoff dot (label audit, 3 Nov 2026). W641: on two lines and leaderless, so the floor-
      // size words stay off the blue line.
      label: 'has skated past you', labelHint: [-16, -0.5], labelWrap: true },
    { id: 'RW', pos: 'F', at: { at: 'half-wall:right', dy: -3.1 } },
    // Arriving behind, from the corner side. At (80, 28) he is 12.6 ft from the winger,
    // so the two circles are 6.05 ft apart in ink, and he is deeper than the puck —
    // which is what "behind you" means when you are facing up the wall.
    // W611 labelHint (21 Nov 2026): "arriving behind you" crossed the circle and the goal line.
    // W641: on two lines inside the circle, below its dot and below-left of the D, leaderless;
    // one line at the floor size crossed the circle again.
    // W647 (4 Dec 2026): [-12, -9.5] centred the block at x 70, directly under the RW (x 69)
    // and the faceoff dot, so by eye it read as the RW's, and the "a" of "arriving" touched
    // the dot. [-4, -9.5] centres it at x 78, under the D, with the first line about 1 ft
    // clear of the dot. Still leaderless (the placer judges a leader here a stub under the
    // token); proximity alone now ties it to the D. COST, accepted: the right end of both
    // lines now crosses the circle's arc (haloed). No slot inside the circle both sits under
    // the D and clears the arc, because the arc runs at x 81-84 at this height.
    { id: 'D',  pos: 'D', at: { at: 'half-wall:right', dx: 13, dy: -13 }, label: 'arriving behind you',
      labelHint: [-4, -9.5], labelWrap: true },
  ],

  routes: [
    { from: { at: 'half-wall:right', dy: -2.5 }, to: { at: 'half-wall:right', dx: 8, dy: -8 }, kind: 'pass' },
  ],

  puck: { at: 'half-wall:right', dy: 2.3 },
};

// ---------------------------------------------------------------------------
// switching_positions.md, "Playing your off wing" — the document's first diagram.
//
// The drawn claim is the section's own: "that separation is what leaves you able to
// skate, pass to the centre, pass back to your defenceman or attack the middle.
// Flush against the wall you can do one of those." Three routes leave one player
// because they are three answers to ONE instant, not a sequence — so the diagram is
// deliberately NOT `numbered`, which would assert an order the prose does not.
//
// ⚠️ WHICH THREE OF THE FOUR — SETTLED AS UNSETTLEABLE, DO NOT REOPEN IT. The caption
// and the `describe` used to say "three of the four options ... the fourth is not
// drawn", which asserts a one-to-one mapping onto the section's list and then leaves
// the reader to work out which one is missing. It cannot be worked out. The carry runs
// dx -8, dy -16 from the winger: eight feet UP THE ICE and sixteen feet TOWARD THE
// MIDDLE, so it answers to "skate" and to "attack the middle" equally, and
// switching_positions.md §"Playing your off wing" distinguishes those two words
// without defining either. Naming the undrawn fourth would therefore be authoring a
// distinction the owner does not make — and narrowing the route to force the mapping
// would be authoring geometry to fit a caption. Both captions now describe the three
// routes that are drawn and claim no correspondence at all.
//
// ⚠️ NO BOARD DISTANCE IN THE `describe`. It read "a clear four feet off the boards",
// which was `dy: -4` read against the wrong datum — `half-wall` is 38.5 and the boards
// 42.5, so the drawn winger's centre is EIGHT feet off them. switching_positions.md
// states no figure at all; it says "a step or two off the boards" and "flush against
// the wall you can do one of those", and those are the words the describe now uses. A
// measurement no owner states is a claim the picture authored.
//
// ARRIVAL GEOMETRY. The forechecker is placed so that no route carrying an arrowhead
// finishes near him. Re-derived against rink.json's `half-wall` y = 38.5: the winger is
// at (69, 34.5), the carry route ends at (61, 22.5) and the forechecker stands at
// (53, 38.5) — 17.9 ft apart, well outside the 9 ft inside which the notation block
// forbids an arrowhead drawn at an opponent.
// The separation does not depend on the datum: both the forechecker and the carry
// terminus are anchored to `half-wall`, so it cancels — dx 8, dy 16, √320 = 17.889 —
// and the invariant holds at any value this datum could take.
// ⚠️ This note previously read "the skate option ends at (63, 28.5) and he stands at
// (53, 36.5), which is 12.8 ft apart", and added that the forechecker "is at dy -2
// ... an opposition triangle carries 4.4 ft of ink". None of it matches the spec: there
// is no `dy` on the forechecker, he is a FORWARD and so a circle rather than a triangle,
// and every coordinate was computed against a `half-wall` of 38.5 with a mitred join.
// The conclusion held; none of the arithmetic under it did.
// ⚠️ AND THEN THIS NOTE ITSELF WENT STALE, IN THE DIRECTION THAT DOES REAL DAMAGE. It
// was rewritten against a `half-wall` of 38.2 — a change that was made and then
// REVERTED, because moving that datum falsified 54 comments in ten modules to fix one
// glyph. This note kept the 38.2 coordinates and, worse, called **38.5 "superseded"**
// when 38.5 is the live value, restored deliberately and guarded by a ⚠️ in `rink.json`
// that says DO NOT MOVE THIS TO FIX ONE GLYPH. A warning written to stop the next
// editor re-deriving against the wrong number was pointing them at the wrong number.
const offWingOpenToTheIce = {
  id: 'off-wing-open-to-the-ice',
  // ⚠️ TRIMMED 25 October 2026 (1,290 chars). Its one host, switching_positions.md, voices in the
  // same chunk (039) as the caption, before or after it: the backhand cost, the four options and "flush against the
  // wall you can do one", the two prohibitions and both injuries (hit from behind; tucked chin at
  // walking speed). Chunk 039 (after the caption) voices the CARHA back-to-the-boards note. CUT from the caption: the
  // off-wing definition, the fourth option and its ranking note, the CARHA note and the two-
  // injuries line. KEPT: both prohibitions verbatim, the wall posture and SHOULDER_TAIL.
  title: 'Receiving a pass on your off wing',
  owner: 'content/positions/switching_positions.md',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-checked at that size so each label sits nearest its own player; older
  // labelHint comments below record the placements at the previous 2.8 ft size.
  labelFloor: true,
  width: 900,

  // W602 (21 Nov 2026), caption-echo cut: the instruction "Take it OPEN TO THE ICE ... so you can
  // still ..." became a description of the drawn reception. Capitals dropped: the host's bold
  // "Receive it open to the ice" directly above the marker already carries the emphasis.
  // "hips turned out and a step or two off the boards" is KEPT (the sketch cut it): the winger
  // glyph is unlabelled (see players below), so this is the only text saying why it stands off the wall.
  caption:
    'Receiving a breakout pass up the wall on your off wing, in your own end: it arrives on your ' +
    'backhand with a forechecker coming. Taken open to the ice, hips turned out and a step or two ' +
    'off the boards, it leaves three options, drawn as alternatives rather than a sequence: skate, ' +
    'pass to the centre or pass back to your defenceman. ⚠️ Never turn your back to ' +
    'anyone coming at you as you receive it, and never duck. If contact comes, skates parallel to the wall,' +
    ' forearm and hip to it, head up and chin off your chest' + SHOULDER_TAIL,

  describe:
    'The defending half of the rink, your own net at the right. Your goalie is in the crease ' +
    'and your defenceman is in the right corner with the puck already moved. Your winger stands on ' +
    'the right side a step or two off the boards rather than flush against them, level with the ' +
    'faceoff dot, with the puck on the inside of their body. An opposition forechecker is up-ice ' +
    'of the winger and hard against the boards, arriving. Three routes leave the winger at once, and ' +
    'they are alternatives rather than a sequence: one route carrying the puck inside and up ' +
    'the ice, one pass into the middle to the centre, and one pass back down to the defenceman ' +
    'in the corner. The section lists four options and the picture draws three routes, without '
    + 'mapping them one to one onto that list.',

  players: [
    { id: 'G',  pos: 'G', at: { at: 'crease', dx: -1 } },
    { id: 'F',  team: 'opp', pos: 'F', at: { at: 'half-wall:right', dx: -16 },
      label: 'arriving', labelHint: [-6, -6.5] },  // W641: below-left, leaderless
    // NO label on the winger. Boards above him, the forechecker inside, a route below
    // and another behind: the placer has no legal slot within reach, and it exiled the
    // label 30 ft down the ice on a leader line. The caption carries "off the wall,
    // hips open" instead, and the OPTIONS are labelled where there is room for them —
    // which is also the thing the section is actually teaching.
    { id: 'W',  pos: 'F', at: { at: 'half-wall:right', dy: -4 } },
    // labelHints (W641): "to the centre" below-left of him, clear of the lower circle's hash
    // marks; "back to your D" on two lines just below him, which crosses only the circle's
    // edge where one line crossed the circle and the goal line.
    { id: 'C',  pos: 'F', at: { at: 'high-slot', dx: -6 }, label: 'to the centre', labelHint: [-10, -6.5] },
    { id: 'D',  pos: 'D', at: { at: 'corner:right', dy: -6 }, label: 'back to your D', labelHint: [-2, -9.5], labelWrap: true },
  ],

  routes: [
    { from: { at: 'half-wall:right', dy: -4 }, to: { at: 'half-wall:right', dx: -8, dy: -16 }, kind: 'carry' },
    { from: { at: 'half-wall:right', dy: -4 }, to: { at: 'high-slot', dx: -6, dy: 5 }, kind: 'pass' },
    { from: { at: 'half-wall:right', dy: -4 }, to: { at: 'corner:right', dx: -5, dy: -5 }, kind: 'pass' },
  ],

  // On the stick, on the inside of his body — which is what "off wing" means and is
  // the reason the pass is awkward in the first place.
  // dx 1.5 keeps the puck inside the body — which is what "off wing" means and is the
  // point of the picture — while clearing the pass-to-the-centre route by 2.56 ft. At
  // dx 0 it sat 1.09 ft off that route, i.e. its ink touched the dashes and it rendered
  // as a blob welded to one, which is the same failure the separation from the carrier
  // was widened to fix. Distance measured to the segment, not to the route's endpoints.
  puck: { at: 'half-wall:right', dx: 1.5, dy: -9.4 },
};

export default [
  lowZoneCollapse, swingLow, backcheckMiddleLane,
  wingerHighThenWall, wingerOffensiveZone, wingerDzRim, wingerDzReverse, offWingOpenToTheIce,
  twoOnOne, threeDepths, dToD,
];
