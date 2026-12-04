/**
 * Diagrams for content/systems/neutral_zone_systems.md.
 *
 * The section is the source of truth. Every player and every route below is one
 * its prose describes; where the prose hedges, the caption hedges.
 *
 * WHY THESE ARE FULL-SHEET (`half: false`). The neutral zone is the middle third,
 * and every structure here is defined by how five players are spread across the
 * *depth* of it as well as the width — F1 deep in the opponents' end and the
 * defence at your own blue line are 114 feet apart. Cropped to one half, a 1-2-2
 * loses its first number and a trap looks identical to a containment.
 *
 * ORIENTATION, held constant across every picture in this file. **Our own net is
 * always at the far (left) end**, x = -89, and the end our team attacks is always
 * +x. So:
 *
 *   - in the six defensive-structure diagrams our five hold the middle third and
 *     the *opponents* break out from the right and move right-to-left. The two
 *     blue-line frames are the same way round: the carrier there is an opponent
 *     coming at our line, and he moves right-to-left too;
 *   - in the regroup and the hinge our own players have the puck and move
 *     left-to-right.
 *
 * Either way "your own blue line" is x = -25 ('blue-line::far') and "their blue
 * line" is x = +25, which is the distinction the section keeps making and the one
 * a reader has to be able to take off the picture.
 *
 * A note on ':far' — the resolver splits on ':' into base/side/end, so an *unsided*
 * position needs the empty side slot: 'blue-line::far', not 'blue-line:far'. The
 * single-colon form silently resolves to the near end.
 *
 * A note on '+y' — the coordinate table calls +y "right", but that is a name for
 * the top of the drawing, not a skater's right hand. Nothing below claims a
 * skater's handedness or which physical side of a real rink anything is on; the
 * puck is put on the +y side throughout simply so "strong side" means one thing
 * across all seven pictures.
 */

// ---------------------------------------------------------------------------
// Shared anchors. Named once because several specs refer to the same feet.
// ---------------------------------------------------------------------------

const OUR_BLUE = 'blue-line::far';        // (-25, 0)  — "your own blue line"
const THEIR_BLUE = 'blue-line';           // ( 25, 0)  — "the opposing blue line"
const OUR_G = { at: 'crease::far', dx: 1 };   // (-85, 0)
const THEIR_G = { at: 'crease', dx: -1 };     // ( 85, 0)

// The lateral lanes. y = +-33 is a wall lane — a body skating a wall lane in open
// ice, about 9.5 ft off the dasher. It is NOT the coordinate table's `half-wall`,
// which is hard against the boards at y = +-38.5; this comment used to claim the
// two were the same figure, and they were, until half-wall was corrected. Nothing
// below is anchored to half-wall, so the pictures did not move — but do not
// "reconcile" the constant to half-wall's value on the strength of the old
// comment. (This said 40, which half-wall has never been: rink.json's own
// $comment records that 40 was tried and rejected for clipping wall players by
// half a foot, and 38.5 committed instead.) y = +-22 is
// the neutral-zone dot lane, which the glossary says defencemen defending the
// rush position between.
const WALL = 33;

// ---------------------------------------------------------------------------
// 1 — the 1-2-2 containment
// ---------------------------------------------------------------------------
//
// "One forward (F1) pressures near the opponent's goal line or hash marks. Two
// forwards (F2 and F3) sit across the middle of the neutral zone, usually near the
// opposing blue line or between it and the red line. Two defencemen hold the back
// layer, around your own blue line."
//
// The frozen shape has to BE 1-2-2 read from the puck outward: one glyph at x=89,
// two at x=15, two at x=-25. That is the whole reason this diagram exists — the
// section's own convention note ("named from the puck outward") is unreadable
// until you can see the three layers at once.

const C_F1 = { at: 'goal-line', dx: -4, dy: -22 };          // (85, -22) — "near the opponent's goal line", weak side
const C_F2 = { at: THEIR_BLUE, dx: -10, dy: 31 };          // (15, 31)  — middle third, strong-side wall
const C_F3 = { at: THEIR_BLUE, dx: -10, dy: -8 };          // (15, -8)  — same layer, middle/weak side
const C_CARRIER = { at: 'behind-net', dy: 6 };             // (94, 6)   — their D retrieving
const C_W1 = { at: THEIR_BLUE, dx: 8, dy: 34 };            // (33, 34)  — "the winger receiving on the boards"

const containment122 = {
  id: 'nz-1-2-2-containment',
  title: '1-2-2 neutral zone containment',
  owner: 'content/systems/neutral_zone_systems.md',
  half: false,
  width: 1100,
  numbered: true,

  caption:
    'A 1-2-2 neutral zone structure, frozen as the opposing defence starts its breakout: one ' +
    'forward pressuring deep in the opponents’ end, two forwards across the middle third, and ' +
    'both defencemen holding the back layer at your own blue line. The layers are named from the ' +
    'puck outward. F1 takes the middle away and shows the carrier one side rather than hunting ' +
    'the puck, so the first pass is conceded by design. ' +
    // W541 level/aim-point follow-up (20 Nov 2026, diagram-reviewer census of pressure routes ending
    // near a carrier on the boards): F2's route (step 3) ends at the winger receiving on
    // the wall and no host (neutral_zone_systems, winger, how_to_watch_hockey) voices a checking caveat
    // beside the marker. Aim point from the owner's F2 bullet ("steps up to meet the puck"); level
    // sentence as forecheck-pinch / pk-wedge-plus-1 carry it. No glyph added (the caption has none,
    // and the limb is a scope and an aim point rather than a hazard on its own).
    // Safety re-read (20 Nov 2026): "once the puck has arrived" ADDED -- without it a checking-league
    // listener could hear the hit as allowed before the pass lands (NHL 56.2(i), interference on a
    // player not in possession of the puck).
    // 20 Nov 2026 diagram review: F2 arrives ~122 deg off the receiver's pass-fixed facing, i.e.
    // diagonally from behind, so the back is now named ("stick first, and never into the receiver's body or their back" -- one
    // negation, not "not X, and never Y", which check_caption_negations flagged); and the owner host says the step up
    // is not a hit, so the level sentence now reads "Whether a hit may follow once they have the puck".
    // W547 (20 Nov 2026): "the receiver's body or their back" -> "the receiver's body or back". The
    // suggested "their body or back as you arrive" was NOT used: the caption never names the receiver
    // before this, so "their" would have no antecedent (or read as F2's), and "you" breaks F2's third person.
    'F2 steps up to meet the puck on the wall, stick first, and never into the receiver’s body ' +
    'or back. Whether a hit may follow once they have the puck depends on whether your game ' +
    'allows body checking. ' +
    'Every neutral-zone structure is a ' +
    'coaching choice, not a law — find out which one your team plays.',

  describe:
    'The full sheet. Our own net is at the left, the opponents’ net at the right, and the opponents ' +
    'are breaking out from right to left. Three opposition players and their goalie: the defenceman ' +
    'D1 behind their net with the puck, D1’s partner D2 in the far corner as the D-to-D option, and the ' +
    'winger W1 on the strong-side wall just inside their blue line. Our five: F1 at the opponents’ ' +
    'goal line on the weak side; F2 and F3 side by side across the middle third just inside the opposing ' +
    'blue line, F2 on the strong-side wall and F3 in the middle; and both defencemen on our own blue ' +
    'line, the strong-side one in the dot lane and the weak-side one nearer the middle. Three numbered ' +
    'routes: one, F1 curves across behind the net taking the middle and the D-to-D away; two, the ' +
    // W34: "steps up on that winger" read as a step onto the PLAYER, and the pass is still in
    // flight in this frame — contact before it arrives is interference in every book. The
    // owner (neutral_zone_systems.md, F2 bullet) times the arrival to the puck: "the puck,
    // not the player". Matched here. Not voiced (describe is screen-reader text only).
    'conceded first pass out to the winger on the wall; three, F2 steps up to meet the puck as it ' +
    'reaches that winger, arriving on the winger’s inside to play the puck rather than the player. The ' +
    'opposition centre, who can beat this ' +
    'structure by supporting low under F2 and F3, is not drawn.',

  players: [
    // Opposition: the three players the section names in this structure — the
    // carrier, the D-to-D partner F1's route exists to take away, and the winger
    // F2 steps up on. Nobody else is drawn, because the section names nobody else.
    { id: 'G', team: 'opp', pos: 'G', at: THEIR_G },
    // SG168 labelHint: lifts the words about 1.5 ft off the faceoff dot below them (ink gap
    // about 0.9 ft -> 2.5 ft), which crowded it at phone width. The leader still crosses paint.
    { id: 'D', team: 'opp', pos: 'D', at: C_CARRIER, label: 'puck carrier', labelHint: [-16.6, 19.5] },
    // labelHint: inside the circle, between the dot and him. The unhinted slot put the words
    // across the faceoff dot (label audit, 3 Nov 2026).
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'corner:left', dx: -6 }, label: 'the D-to-D', labelHint: [-9, 7] },
    { id: 'W', team: 'opp', pos: 'F', at: C_W1, label: 'receives on the wall' },

    // Ours. 1 - 2 - 2, read from the puck outward.
    { id: 'G', pos: 'G', at: OUR_G },
    // labelHint: the unhinted slot ran the words into route tag 1; this one leaves a gap of
    // about 1.5 ft and keeps the leader (diagram audit, 27 Oct 2026).
    { id: 'F1', pos: 'F', at: C_F1, label: 'forces one side', labelHint: [-22.5, 9] },
    // labelHint: moves this label off a neighbour's label, where the two stacked and read
    // as one player's two-line label (label audit, 27 Oct 2026).
    { id: 'F2', pos: 'F', at: C_F2, label: 'takes the wall', labelHint: [-10.5, -7.5] },
    { id: 'F3', pos: 'F', at: C_F3, label: 'middle and weak side' },
    // "D1 (strong side) steps up on the wall if the puck gets past F2" — a
    // condition, so it is a label and not an arrow. A still frame cannot say "if".
    // labelHint: below-left, as in nz-1-2-2-trap, so the leader no longer runs down the blue
    // line (diagram review, 27 Oct 2026).
    // W646 (3 Dec 2026): 1 ft further out on each axis. The bigger two-character triangle's
    // reserve made the old offset overlap it, and the placer stacked the words on the blue line.
    { id: 'D1', pos: 'D', at: { at: OUR_BLUE, dy: 18 }, label: 'steps up if beaten', labelHint: [-14.5, -8.5] },
    // labelHint: below-left, as in nz-1-2-2-trap, so the leader no longer runs down the blue
    // line (diagram review, 27 Oct 2026).
    // W646 (3 Dec 2026): 1 ft further out on each axis. The bigger two-character triangle's
    // reserve made the old offset overlap it, and the placer stacked the words on the blue line.
    { id: 'D2', pos: 'D', at: { at: OUR_BLUE, dy: -8 }, label: 'stays home', labelHint: [-16, -8.5] },
  ],

  routes: [
    // 1 — F1 "skates a curved route that shows the puck carrier the boards and
    //     takes away the D-to-D pass behind the net". It stops behind the net and
    //     does not draw the finish of the angle: the corpus forbids finishing a
    //     forechecker's route aimed at the puck ("Do not skate at the puck. Skate
    //     at the space you want to deny"), and how an angle finishes is movement
    //     over time that a still frame cannot carry. Terminal tangent here runs
    //     across the back of the net at about 95 degrees, roughly 20 degrees off
    //     the line to the carrier — checked, not eyeballed.
    { from: C_F1, to: { at: 'behind-net', dx: -3, dy: -5 }, kind: 'skate', bow: -4 },
    // 2 — the conceded first pass. "It concedes the first pass. A calm defence
    //     with time will break out cleanly against it most of the time."
    //     Stopped ~6 ft short of the receiver: an arrowhead is 3 ft long, so a
    //     pass drawn all the way to a glyph arrives inside it.
    //     badge: the default tag spot, 9 ft along on the left, half-covered their goalie's
    //     "G"; 16 ft along clears it by about 2.7 ft (diagram audit, 27 Oct 2026).
    { from: C_CARRIER, to: { at: C_W1.at, dx: C_W1.dx - 4, dy: C_W1.dy - 4 }, kind: 'pass',
      badge: { along: 16 } },
    // 3 — "Once F1 has forced the play to a side, F2 steps up on the winger
    //     receiving on the boards." Checking pressure, per the key. It finishes
    //     inside the winger and short of him: a route that finished into the back
    //     of a player facing the boards would be a checking-from-behind picture.
    { from: C_F2, to: { at: THEIR_BLUE, dx: 2, dy: 30 }, kind: 'pressure' },
  ],

  puck: { at: 'behind-net', dx: -3.5, dy: 10 },
};

// ---------------------------------------------------------------------------
// 2 — the 1-2-2 trap
// ---------------------------------------------------------------------------
//
// "The trap is a 1-2-2 with the layers dropped back and the intent changed.
// Instead of F1 pressuring deep, F1 sits high in the opponent's zone or at their
// blue line, still splitting the ice in half... F2 and F3 sit at or just inside
// the red line on the walls. The defence holds your own blue line."
//
// Drawn as the deliberate pair with the containment above: same five glyphs, same
// ids, same shape name, ~50 feet of depth different. That contrast is the thing
// the section spends a paragraph on and the thing prose is worst at.

const T_CARRIER = { at: THEIR_BLUE, dx: 18, dy: 18 };      // (43, 18) — allowed to skate
const T_F2 = { at: 'centre-ice', dx: 2, dy: WALL };        // (2, 33)  — "at or just inside the red line"
const T_ARRIVAL = { at: 'centre-ice', dx: 12, dy: 31 };    // (12, 31) — where the carrier is steered to

const trap122 = {
  id: 'nz-1-2-2-trap',
  title: '1-2-2 neutral zone trap',
  owner: 'content/systems/neutral_zone_systems.md',
  half: false,
  width: 1100,
  // Deliberately NOT numbered. The two routes converge on the same few feet of
  // ice — that convergence is the trap — and the badges, which sit a fixed
  // distance along each route, landed on top of the carry's arrowhead. With two
  // routes the order is not in doubt anyway.

  caption:
    // W595 (21 Nov 2026), caption-echo census: both hosts voice the trap's definition beside the marker
    // (neutral_zone_systems.md "What makes it a trap"; how_to_watch_hockey.md "dropped to the red line").
    // F1 is drawn at (31, 0), 6 ft inside their blue line -- the host's "at or near their blue line".
    // KEPT: the picture's positions and the closing still-frame disclosure.
    'The 1-2-2 trap, layers dropped back: F1 just inside their blue line still splits the ice, F2 ' +
    // W604 (21 Nov 2026), short-caption echo: the funnel sentence CUT -- neutral_zone_systems.md's
    // paragraph directly above the marker is the same sentence; how_to_watch_hockey.md's paragraph above
    // its markers carries "steered to a wall". Still-frame disclosure kept.
    'and F3 sit at the red line on the walls, and the defence holds your own blue line. ' +
    'Depth is the tell a still frame can show; whether F1 is closing or gliding ' +
    'is not.',

  describe:
    'The full sheet, our net at the left and the opponents’ at the right, with the opponents ' +
    'attacking right to left. One opposition defenceman carries the puck out of their zone; both ' +
    'goalies are shown. Our five: F1 alone just inside the opponents’ blue line in the middle ' +
    'of the ice; F2 and F3 level with each other at the centre red line, one on each wall; both ' +
    'defencemen on our own blue line, the strong-side one behind F2. Two routes: the carrier’s way ' +
    'out, curving toward the wall they are being steered to, and F2 stepping up as the carrier reaches the ' +
    'red line, finishing on the carrier’s inside rather than at them. F1 is drawn with no route at all, because in a ' +
    'trap F1 is not closing. Only the carrier is drawn of the opposition’s five skaters; this is not ' +
    'a five-on-one.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: THEIR_G },
    { id: 'D', team: 'opp', pos: 'D', at: T_CARRIER, label: 'allowed to skate' },

    { id: 'G', pos: 'G', at: OUR_G },
    // "F1 sits high in the opponent's zone or at their blue line, still splitting
    // the ice in half" — so: middle of the ice, just inside their line, no route.
    { id: 'F1', pos: 'F', at: { at: THEIR_BLUE, dx: 6 }, label: 'high, splits the ice' },
    // Label: 'steps up', the section's own action for F2 ("F2 stepping up"), with
    // labelHint: level with F2 on its left, no leader. The old label, 'kills it at the red
    // line', was too long to sit near F2 anywhere on the sheet and was read as D1's second
    // line; the caption still says "at the red line" (diagram review, 27 Oct 2026).
    { id: 'F2', pos: 'F', at: T_F2, label: 'steps up', labelHint: [-15, 0] },
    // labelHint: 1.7 ft further from F3 than the placer's own slot, which put the neutral-zone
    // dot inside "wall" (faceoff-dot census, 27 Oct 2026).
    { id: 'F3', pos: 'F', at: { at: 'centre-ice', dx: 2, dy: -WALL }, label: 'holds the far wall', labelHint: [1, 13] },
    // labelHint: level with D1 on its left, with no leader. The earlier below-left slot
    // [-13.5, -7.5] sat on top of F2's old, longer label and the two read as one two-line
    // label; [-14, 0] was refused by the placer (diagram audit, 27 Oct 2026).
    { id: 'D1', pos: 'D', at: { at: OUR_BLUE, dy: 20 }, label: 'behind F2', labelHint: [-16.5, 0] },
    // labelHint: moves this label off a neighbour's label, where the two stacked and read
    // as one player's two-line label (label audit, 27 Oct 2026).
    // W646 (3 Dec 2026): 1 ft further out on each axis. The bigger two-character triangle's
    // reserve made the old offset overlap it, and the placer stacked the words on the blue line.
    { id: 'D2', pos: 'D', at: { at: OUR_BLUE, dy: -8 }, label: 'holds the line', labelHint: [-16, -8.5] },
  ],

  routes: [
    // 1 — "The puck carrier is allowed to skate — the trap does not want the puck
    //     at the start — and is steered to a wall." Bowed toward the boards, which
    //     is the direction the funnel sends him.
    //
    //     ⚠️ THE TIGHTEST AIM IN THE CORPUS, AND IT IS LEGAL ON A 1.20 FT MARGIN.
    //     Measured against src/data/rink.json at commit b9ed6b7, sha256
    //     d441c7942e1ed27c1a55c1d6261c1232fe1eadd97cf79f3c2e8d4aa871b06579 — every
    //     number here is true only of THAT table:
    //       tip                  T_ARRIVAL = (12, 31)
    //       F2                   T_F2 = (2, WALL) = (2, 33)
    //       tip -> F2 anchor     d = 10.198 ft
    //       terminal tangent     (-0.9942, 0.1077), from the control point the
    //                            renderer builds at (29.434, 29.111) for bow -5 —
    //                            NOT the chord, which is 20 degrees off it here
    //       lateral miss         0.911 ft, 10.16 ft beyond the tip
    //     0.911 ft is far inside the 2.9 ft glyph, so this arrow's extended tangent
    //     passes through F2's body. It is legal solely because d exceeds
    //     ARRIVAL.noArrow = 9.0, by 1.198 ft: rule (b) is a hard failure and rule (a)
    //     is advisory. It reads correctly on the page because F2's own bar-ended route
    //     comes the other way, so the two marks meet rather than one running through
    //     the other — which is why it was inspected and kept rather than redrawn.
    //     ⚠️ A 1.2 ft nudge to `centre-ice`, to WALL, or to either endpoint turns a
    //     clean build into an illegal picture with NO DIFF TOUCHING A SPEC. If you
    //     move any of them, re-run scripts/check-arrivals.mjs and re-read this block.
    { from: T_CARRIER, to: T_ARRIVAL, kind: 'carry', bow: -5 },
    // 2 — "they arrive at the red line into F2 stepping up". Checking pressure,
    //     finishing on the inside shoulder: F2 is taking the ice away, not running
    //     the carrier into the boards. It runs underneath the carry route rather
    //     than crossing it — F2 is taking the inside ice, which is where the
    //     carrier would otherwise cut back.
    { from: T_F2, to: { at: 'centre-ice', dx: 18, dy: 25 }, kind: 'pressure' },
  ],

  puck: { at: THEIR_BLUE, dx: 15, dy: 21 },
};

// ---------------------------------------------------------------------------
// 3 — the 1-3-1
// ---------------------------------------------------------------------------
//
// "One forward (F1) pressures. Three players stand spread across the ice in a line
// — conventionally F2 and F3 on the walls with one defenceman in the middle... One
// defenceman sits behind them as the last man."
//
// COUNT THE GLYPHS. One at x=22, three at x=-2, one at x=-25. A reader who counts
// a different shape from the name is worse off than with no picture, and the
// section's own reading drill is literally "count the bodies across the middle".

const NZ_WALL_X = { dx: -2 };                              // the three-man line, just inside the red line
// How far the unit slides. Equal for all three, and set by legibility rather than by
// the section, which gives no distance — see the note on the routes below.
const SLIDE = 8.5;
const D131 = { at: 'centre-ice', dx: -2, dy: 0 };          // (-2, 0)  — the middle man, the read-maker
const F2_131 = { at: 'centre-ice', dx: -2, dy: WALL };     // (-2, 33)
const F3_131 = { at: 'centre-ice', dx: -2, dy: -WALL };    // (-2, -33)

const wall131 = {
  id: 'nz-1-3-1',
  title: '1-3-1 neutral zone structure',
  owner: 'content/systems/neutral_zone_systems.md',
  half: false,
  width: 1100,

  caption:
    'A 1-3-1 in the neutral zone: F1 pressuring alone, three players spread flat across the width ' +
    'of the ice, and a single defenceman behind them as the last man. Conventionally the three ' +
    'are F2 and F3 on the walls with a defenceman in the middle as the read-maker, and some ' +
    'coaches invert that; what does not happen is three forwards across, because F1 is already ' +
    'one of your three. They slide as a unit toward the puck and their job is to leave no lane ' +
    'through them. This is not the power play 1-3-1, which is a different shape in a different ' +
    'zone.',

  describe:
    'The full sheet, our net at the left, the opponents’ at the right, opponents attacking right to ' +
    'left. One opposition defenceman carries the puck out on the side at the top of the picture; both goalies are ' +
    'shown. Our five in three rows: F1 alone in the middle of the ice just inside the opponents’ ' +
    'blue line; then F2 on one wall, a defenceman in the middle and F3 on the other wall, all three level ' +
    'with each other just inside the centre red line and spanning the width of the sheet; then a single ' +
    'defenceman alone on our own blue line, in the middle. Three short parallel arrows show the ' +
    'three-player line sliding as a unit toward the side the puck is on. There is deliberately open ice ' +
    'between the three-player line and our own blue line: that is the ice a stretch pass is aimed into. ' +
    'Only the carrier is drawn of the opposition’s five skaters; this is not a ' +
    'five-on-one.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: THEIR_G },
    { id: 'D', team: 'opp', pos: 'D', at: { at: THEIR_BLUE, dx: 20, dy: 22 }, label: 'puck carrier' },

    { id: 'G', pos: 'G', at: OUR_G },
    // Row 1. "F1 does what F1 always does: splits the ice, takes the middle away,
    // forces a side. In the most passive versions F1 barely leaves the red line."
    { id: 'F1', pos: 'F', at: { at: THEIR_BLUE, dx: -3, dy: 2 }, label: 'forces a side' },
    // Row 2 — the three across. Same x, or it is not a row. Neither defenceman is
    // numbered, because the section numbers neither: it says "one defenceman in
    // the middle" and "the single back defenceman".
    { id: 'F2', pos: 'F', at: F2_131, label: 'own lane only' },
    // W440: was "the read-maker" at [0, -14.5], where the words ran along the bottom arc of
    // the centre circle and no hint cleared it (W403). Dropping "the" (the caption's term is
    // still "the read-maker") lets it sit inside the circle just under and right of him; only
    // the red line crosses it, at right angles. F1's label moves above F1 as a result.
    { id: 'D', pos: 'D', at: D131, label: 'read-maker', labelHint: [6, -8] },
    { id: 'F3', pos: 'F', at: F3_131, label: 'own lane only', labelHint: [21, 1] },
    // Row 3 — "the single back defenceman is the safety... and, crucially,
    // retrieves every dumped puck and starts the breakout."
    // labelHint: under the D, shifted 12 ft toward our end, drawn without a leader. Straight
    // under, the words reached the middle D and the leader ran down the blue line, where it
    // cannot be seen (site review, 27 Oct 2026). It also frees the read-maker's own slot.
    { id: 'D', pos: 'D', at: OUR_BLUE, label: 'last man, retrieves', labelHint: [-12, -7.5] },
  ],

  routes: [
    // "they slide as a unit toward whichever side the puck is on" — three equal,
    // parallel routes, because a unit that slides unevenly is not a unit.
    // Drawn as plain forward skating: the key's "lateral crossovers" symbol would
    // assert a skating technique the section does not name.
    //
    // ⚠️ THE LENGTH IS A LEGIBILITY CONSTRAINT, NOT A TACTICAL ONE. At 7 ft these
    // were the three shortest skater routes in the corpus — the next is 8.90 ft, and
    // that one is on a HALF-rink sheet at nearly twice the pixels per foot. A route
    // spends its first `glyph` feet under the player it starts on (3.6 for a triangle's
    // apex, 3.275 for a circle's inked edge) and its last 2.68 under the arrowhead
    // (markerWidth 4.5 x stroke 0.7 x refX 0.85), so 7 ft left 0.72 ft of visible
    // shaft — about four device pixels at this sheet's 5.39 px/ft. Rendered, all three
    // read as free-standing SOLID TRIANGLES, which is the opposition-defenceman glyph,
    // and the middle one sat directly above an open triangle so the picture showed an
    // opposing D standing on ours. In the one diagram whose caption opens "count the
    // rows", three marks that can be counted as players is the whole failure.
    //
    // 8.5 ft leaves 2.2-2.6 ft of shaft and reads as an arrow. It is also the ceiling:
    // F2 starts on the wall at y = WALL, so his tip lands at 41.5 against a dasher at
    // 42.5, and the arrowhead reaches back to 38.35 — inside the boards, but only just.
    // ⚠️ Do NOT reach for more by widening the diagram. `width` is nominal px on a
    // viewBox in rink feet, so head and shaft scale together and the RATIO never moves;
    // widening buys nothing a phone will see. And do not move WALL, which nz-1-2-2
    // above shares.
    { from: F2_131, to: { at: 'centre-ice', ...NZ_WALL_X, dy: WALL + SLIDE }, kind: 'skate' },
    { from: D131, to: { at: 'centre-ice', ...NZ_WALL_X, dy: SLIDE }, kind: 'skate' },
    { from: F3_131, to: { at: 'centre-ice', ...NZ_WALL_X, dy: -WALL + SLIDE }, kind: 'skate' },
  ],

  puck: { at: THEIR_BLUE, dx: 17, dy: 25 },
};

// ---------------------------------------------------------------------------
// 4 — the 1-4
// ---------------------------------------------------------------------------
//
// "One forechecker, and four skaters in a flat line across your own blue line."
//
// The section assigns no lanes within the four, so the assignment drawn here is
// declared in the caption rather than left to look like a rule. What it does state
// is the counter, and the reason the stretch pass is not it: "A 1-4 holds its flat
// line on its own blue line, so there is no legal ice behind it."

// The chip goes through the gap between two of the four, not down the boards: a
// route squeezed between a wall player and the dasher was unreadable at this
// scale, and the section's point is that the *flatness* is the weakness, not that
// there is a lane at the wall.
const FOUR_CARRIER = { at: 'centre-ice', dx: 2, dy: 30 };   // (2, 30) — already past F1
const FOUR_CHASER = { at: 'centre-ice', dx: 10, dy: 14 };   // (10, 14) — behind the puck, so onside

const flat14 = {
  id: 'nz-1-4',
  title: '1-4 neutral zone structure',
  owner: 'content/systems/neutral_zone_systems.md',
  half: false,
  width: 1100,
  numbered: true,

  caption:
    'A 1-4, the most conservative structure in hockey: one forechecker, and four skaters in a ' +
    // W602 (21 Nov 2026), caption-echo census: the strengths-and-weaknesses sentence is CUT. Both
    // hosts say it beside the marker: neutral_zone_systems.md's "Strengths." / "Weaknesses."
    // paragraphs directly below, forechecking_systems.md's "What it's good at" / "What the 1-4
    // concedes" bullets directly above. The chip legend, the goalie pull-up and the stretch-pass
    // offside condition are kept (neutral_zone_systems.md's prose does not voice the last nearby).
    'flat line across your own blue line. The answer ' +
    'drawn is a hard chip past the flat line and a race for the puck, because nobody in a flat ' +
    'line is deeper than anybody else. If the goalie comes out for the puck, pull up rather than ' +
    'finish on them. A stretch pass cannot beat a 1-4: a line held on its own blue line leaves no ' +
    'legal ice behind it, and a receiver already back there is offside the moment the puck ' +
    'crosses. Which skater takes which lane is one arrangement and not a rule.',

  describe:
    'The full sheet, our net at the left. Four of our skaters stand in a flat line across our own blue ' +
    'line, evenly spread from wall to wall, with the two defencemen in the middle two lanes and two ' +
    'forwards outside them; the fifth, F1, stands alone near the centre red line. Both goalies are ' +
    'shown. Two opposition forwards have come past F1 and are approaching the flat line, one with the ' +
    'puck and one behind them. Two numbered routes: one, the chip put through the gap between two of the ' +
    'four into the space behind the line; two, the second attacker’s race through the same gap to ' +
    'get to it first, starting from behind the puck so that they are onside when it crosses. There is no ' +
    'opposition receiver drawn waiting behind the line, because there cannot legally be one, and the ' +
    'other three opposition skaters are not drawn either.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: THEIR_G },
    // LABEL HINTS, nz-1-4 only. At full-sheet text size no label here is narrower than a
    // half of the neutral zone, so each one has to cross a painted line somewhere. The hints
    // put that line in a WORD GAP rather than through a letter (glyph advances measured in
    // headless Chrome: the space in each label is ~1.3 ft, the red and blue lines 1 ft).
    // Positions of players and routes are untouched; only where the words sit moved.
    // ⚠️ "races onto it" IS THE EXCEPTION, AND ITS HINT IS WHERE THE WORDS ALREADY SAT. Its old
    // [15.93, 10.5] put the blue line in the word gap above the neutral-zone dot, but the leader
    // to that slot ran across the dot, so the placer refused it every build and drew the words
    // at [18.93, -9.46] instead: below and right of the chaser, on a leader, the blue line
    // running between the "e" and the "s" of "races" (W644 refused-hint report). The word-gap
    // x tried below the chaser (dy -8.5 to -10.5) is refused too, for F1's box, and a slot
    // wholly right of the blue line takes the words 12.7 ft from their player.
    // This one keeps them a few feet from the chaser and further from F1, the next
    // nearest player, and well clear of the dot. Four decimals because the slot is the
    // placer's table offset [16, -8] pushed out by the token's reach; at two the leader's end
    // moved 0.01 ft and the SVG was no longer byte-identical to the one that shipped.
    { id: 'F', team: 'opp', pos: 'F', at: FOUR_CARRIER, label: 'chips it past', labelHint: [-1.17, 8] },
    { id: 'F', team: 'opp', pos: 'F', at: FOUR_CHASER, label: 'races onto it', labelHint: [18.9293, -9.4647] },

    { id: 'G', pos: 'G', at: OUR_G },
    // "F1 standing near the red line doing nothing -> 1-3-1 or 1-4" — the section's
    // own reading drill, so that is where F1 is drawn.
    { id: 'F1', pos: 'F', at: { at: 'centre-ice', dx: 6, dy: 2 }, label: 'the one', labelHint: [-5.38, -7.5] },
    // The four. Evenly spread; lane assignment is a drawing choice and the caption
    // says so. Nobody is deeper than anybody else — that flatness is the weakness
    // the chip exploits, so it must be exactly true in the picture.
    { id: 'F', pos: 'F', at: { at: OUR_BLUE, dy: 30 } },
    { id: 'D', pos: 'D', at: { at: OUR_BLUE, dy: 10 } },
    { id: 'D', pos: 'D', at: { at: OUR_BLUE, dy: -10 } },
    { id: 'F', pos: 'F', at: { at: OUR_BLUE, dy: -30 }, label: 'nobody is deeper', labelHint: [1.76, -7.5] },
  ],

  routes: [
    // 1 — "Enter with a hard chip past the flat line and hunt it." The puck, not a
    //     pass to anybody: there is no receiver behind the line and there legally
    //     cannot be one, which is the whole point of the caption.
    { from: FOUR_CARRIER, to: { at: OUR_BLUE, dx: -20, dy: 13 }, kind: 'pass' },
    // 2 — "a puck put behind them is a genuine race". A second attacker, starting
    //     behind the puck so that he is onside when it crosses, going through the
    //     same gap.
    { from: FOUR_CHASER, to: { at: OUR_BLUE, dx: -8, dy: 20 }, kind: 'skate' },
  ],

  puck: { at: 'centre-ice', dx: 0, dy: 27 },
};

// ---------------------------------------------------------------------------
// 5 — pressure: the neutral zone behind an aggressive forecheck
// ---------------------------------------------------------------------------
//
// "It is what the middle third looks like when your team is running a 2-1-2
// forecheck inside the opponent's end... Two of your forwards are gone... That
// leaves one forward holding the middle of the neutral zone as the only layer
// between the puck and your defence, and two defencemen holding a deliberately
// tight gap, both prepared to step up."
//
// The two forecheckers' shape inside the zone is NOT drawn in any detail, on
// purpose: Forechecking Systems owns the 2-1-2 and this document says so twice.

const P_CARRIER = { at: 'corner:right', dx: 2, dy: -2 };   // (84, 32) — under pressure in the corner
const P_W1 = { at: THEIR_BLUE, dx: -8, dy: 34 };           // (17, 34) — the wall outlet, in the neutral zone
const P_D1 = { at: OUR_BLUE, dx: 14, dy: 20 };             // (-11, 20) — tight gap, strong side

const pressure = {
  id: 'nz-pressure',
  title: 'F3 alone in the neutral zone',
  owner: 'content/systems/neutral_zone_systems.md',
  half: false,
  width: 1100,
  numbered: true,

  caption:
    'The neutral zone behind an aggressive forecheck: with two forwards gone hunting the puck in ' +
    'the opponents’ end, F3 is the only layer in front of your defence. F3 holds the middle; the ' +
    'strong-side defenceman closes the gap fast on a pass to the wall; the weak-side defenceman ' +
    'stays back as the last safety. Beat the two forecheckers with one pass and F3 is alone against ' +
    'three — a choice for when you are chasing a goal, not a default. ' +
    // W541 level/aim-point follow-up (20 Nov 2026, diagram-reviewer census of pressure routes ending
    // near a carrier on the boards): D1's pressure route ends at the wall outlet and
    // neither host (neutral_zone_systems, winger) voices a checking caveat beside the marker. Same
    // aim-point and level sentences as nz-1-2-2-containment; no glyph added.
    // Safety re-read (20 Nov 2026): "That step-up" pointed at a phrase the caption never used, so it
    // now names "The strong-side defenceman's step-up"; "once the puck has arrived" added for the same
    // interference reason as nz-1-2-2-containment.
    'The strong-side defenceman’s step-up goes to the puck, stick first, not the receiver’s body. ' +
    'Whether that may end in a hit once the puck has arrived depends on whether your game allows ' +
    'body checking.',

  describe:
    'The full sheet, our net at the left, the opponents’ at the right. Deep in the opponents’ ' +
    'end, two of our forwards pressure their defenceman, who has the puck in the corner; their winger has ' +
    'come up the wall into the neutral zone as the outlet. Our F3 stands alone in the middle of the ' +
    'neutral zone. Our two defencemen are between the red line and our own blue line rather than on it, ' +
    'the strong-side one in the dot lane and the weak-side one deeper and nearer the middle. Two numbered ' +
    'routes: one, the first pass out to the winger on the wall; two, the strong-side defenceman stepping ' +
    'up hard on it, finishing on the inside of the receiver. Both goalies are shown. Two of the ' +
    'opposition’s five skaters are drawn — the other three, the ones who make it ' +
    'a three-on-one if that first pass gets through, are not.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: THEIR_G },
    { id: 'D', team: 'opp', pos: 'D', at: P_CARRIER, label: 'under pressure' },
    // SG165 labelHint: the placer's slot, 0.9 ft lower so the words clear the neutral-zone dot.
    { id: 'W', team: 'opp', pos: 'F', at: P_W1, label: 'the wall outlet', labelHint: [12.5, -16.9] },

    { id: 'G', pos: 'G', at: OUR_G },
    // Two forwards deep. Placed only as "in the opponents' end hunting the puck";
    // their shape relative to each other is the other document's claim, not this
    // one's, so nothing here should be read as the 2-1-2's geometry. F1 pressures
    // from the inside rather than along the wall: drawn on the wall he sat on top
    // of the carrier's glyph and under the outlet pass.
    { id: 'F1', pos: 'F', at: { at: 'faceoff-dot:right', dx: 9, dy: -2 }, label: 'gone hunting' },
    // labelHint: just below F2, away from F1's identical label and clear of the faceoff dot,
    // which [-10, -7] put inside the words (27 Oct 2026).
    { id: 'F2', pos: 'F', at: { at: 'faceoff-dot:left', dx: 10, dy: 4 }, label: 'gone hunting', labelHint: [-2.5, -10] },
    { id: 'F3', pos: 'F', at: { at: THEIR_BLUE, dx: -8 }, label: 'the only layer' },
    { id: 'D1', pos: 'D', at: P_D1, label: 'steps up hard' },
    { id: 'D2', pos: 'D', at: { at: OUR_BLUE, dx: 8, dy: -10 }, label: 'your only safety' },
  ],

  routes: [
    // 1 — the first pass out, the thing the whole structure is a bet about.
    { from: P_CARRIER, to: { at: THEIR_BLUE, dx: -4, dy: 31 }, kind: 'pass' },
    // 2 — "The strong-side defenceman steps up hard on a pass to the wall."
    //     Checking pressure, finishing level with and *inside* the receiver, about
    //     60 degrees off the line to him. Drawn aimed at him it finished within 3
    //     degrees of his back, which is a checking-from-behind picture: the
    //     receiver is facing the puck, and the puck is coming from behind him.
    { from: P_D1, to: { at: THEIR_BLUE, dx: -9, dy: 27 }, kind: 'pressure', bow: -2 },
  ],

  puck: { at: 'corner:right', dx: 0, dy: -4 },
};

// ---------------------------------------------------------------------------
// 6 — the left-wing lock
// ---------------------------------------------------------------------------
//
// "Two forwards — conventionally the centre and the right wing — forecheck
// aggressively in the opponent's end... The moment possession is lost, the left
// wing drops back into line with the two defencemen, making a three-man defensive
// line, each responsible for roughly one third of the width of the ice."
//
// The three thirds are the section's own arithmetic, not a guess: 85 / 3 = 28.3,
// so the centres of the three lanes are y = +28, 0, -28.
//
// This is the one system in the document named for real positions rather than F1 /
// F2 / F3 roles, so the ids are C, RW, LW. No steering route is drawn: the section
// says the forecheck "often" steers to one side, and which physical side of a real
// rink that is cannot be read off a drawing whose "right" is a name for the top of
// the page.

const THIRD = 28;
const LOCK_LINE_X = -6;                                    // just inside the red line, our side

const leftWingLock = {
  id: 'nz-left-wing-lock',
  title: 'Left-wing lock in the neutral zone',
  owner: 'content/systems/neutral_zone_systems.md',
  half: false,
  width: 1100,

  caption:
    'The left-wing lock, frozen the moment possession has been lost: two forwards are still ' +
    'forechecking and the left wing has dropped back into line with the two defencemen, making a ' +
    // W602 (21 Nov 2026), caption-echo census: "The effect is a 2-3 ..." is CUT; the only host
    // says it in the one-paragraph block directly above the marker. Hedge and cost kept.
    'three-player line across the back. ' +
    'Conventionally the centre and the right wing are the two who forecheck, but that is a ' +
    'coaching choice rather than a law, and many teams now lock whichever winger is highest in ' +
    'the zone instead. The cost is real: it takes one player out of the counterattack and asks ' +
    'them to do a job most wingers are not trained for.',

  describe:
    'The full sheet, our net at the left, the opponents’ at the right. Two of our forwards, marked C ' +
    'and RW, are deep in the opponents’ end forechecking their defenceman, who has the puck behind ' +
    'their own net. Three of our players stand in a line across the ice just inside the centre red line: ' +
    'the left wing LW in one outside third, a defenceman in the middle third, and the second defenceman ' +
    'in the other outside third, evenly spaced so each covers about 28 feet of width. Both goalies ' +
    'are shown. No routes are drawn: the drop back into the line has already happened at the instant ' +
    'shown, and the forecheck’s own routes are not the subject here. Only the puck carrier is ' +
    'drawn of the opposition’s five skaters.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: THEIR_G },
    // Label "has the puck" dropped per owner ruling 18 Nov 2026 (W448): the drawn puck dot
    // shows possession, and the describe text names this defenceman as the one "who has the
    // puck behind their own net". Player and puck kept.
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'behind-net', dy: 5 } },

    { id: 'G', pos: 'G', at: OUR_G },
    // The two who forecheck. Deep, on opposite sides; nothing finer is claimed.
    // labelHint: just above the faceoff dot rather than on it, where the placer's own slot put
    // the dot inside the word; the slot tight above C crossed the goal line and read as a bullet
    // beside the dot (faceoff-dot census, 27 Oct 2026).
    { id: 'C', pos: 'F', at: { at: 'goal-line', dx: -5, dy: 14 }, label: 'forechecks', labelHint: [-7, 11.5] },
    { id: 'RW', pos: 'F', at: { at: 'faceoff-dot:left', dx: 6, dy: 2 }, label: 'forechecks' },
    // The three-man line: thirds of 85 feet, centred at +-28 and 0.
    { id: 'LW', pos: 'F', at: { at: 'centre-ice', dx: LOCK_LINE_X, dy: THIRD }, label: 'the third defender' },
    { id: 'D', pos: 'D', at: { at: 'centre-ice', dx: LOCK_LINE_X, dy: 0 }, label: 'a third of the width' },
    { id: 'D', pos: 'D', at: { at: 'centre-ice', dx: LOCK_LINE_X, dy: -THIRD }, label: 'a third of the width' },
  ],

  puck: { at: 'behind-net', dx: -3, dy: 8 },
};

// ---------------------------------------------------------------------------
// 7 — the D-to-D regroup
// ---------------------------------------------------------------------------
//
// Frame flips: here OUR team has the puck, so our five move left to right and the
// opponents are the ones holding the middle third. Our net stays at the far end.
//
// "A forward, unable to advance, turns and passes back to a defenceman... If the
// strong side is covered, they move it D-to-D across to their partner. This is the
// pivot of the whole tactic... As the puck travels D-to-D, all three forwards
// change lanes and build speed."
//
// And from Timing the forwards' swing: "Three forwards, three different depths...
// One supports close for the short outlet, one swings wide for the outside lane,
// one stays high as the stretch option."
//
// The curls themselves are NOT drawn. A curl is a reversal — back toward the puck,
// then up ice — and that is movement over time; the section describes it in five
// steps and a still frame cannot carry them. What the frame can carry, and what
// amateur teams get wrong, is the three depths and the flat D-to-D.

const R_D1 = { at: OUR_BLUE, dx: 5, dy: 20 };              // (-20, 20) — receives, hips open up the ice
const R_D2 = { at: OUR_BLUE, dx: 5, dy: -20 };             // (-20, -20) — the far point of attack
const R_F1 = { at: 'centre-ice', dx: 2, dy: 30 };          // (2, 30) — could not advance

const regroup = {
  id: 'nz-regroup-d-to-d',
  title: 'D-to-D neutral zone regroup',
  owner: 'content/systems/neutral_zone_systems.md',
  half: false,
  width: 1100,
  numbered: true,

  caption:
    // ✂️ Caption wave, 20 Nov 2026 (807 -> 586 chars). One host, the owner. CUT the consequence
    // clause "because an interception there is an instant 2-on-1 with both your defencemen
    // wrong-sided" and "changes the point of attack": the facts block directly above the marker
    // (Never: line) and the "The one hard rule" paragraph directly below it both voice the 2-on-1
    // consequence, and step 3 of the numbered list above voices the change of point of attack.
    // KEPT: the never-blind-across-the-middle instruction itself, the hips-open reception, the three
    // depths and the declining-not-retreating point. "with our team in possession" dropped: the
    // regroup is ours and "attacking left to right" orients it.
    'A D-to-D regroup, drawn at the instant the pass across is made, our team ' +
    // W602 (21 Nov 2026), caption-echo census: the turn-back and hips-open reception, and the
    // "flat and hard, never blind across the middle" instruction, are CUT. The only host's numbered
    // list directly above the marker gives the first, and "The one hard rule." paragraph directly
    // below gives the second word for word (and its facts Never: line). Tactical, not a safety limb.
    // W604 (21 Nov 2026), short-caption echo: "The pass across makes the opposing structure slide" CUT --
    // step 3 of the list directly above the marker says it.
    'attacking left to right. The three forwards sit at ' +
    'three different depths rather than all curling to the same place: short outlet, outside ' +
    'lane, stretch. You are declining a bad entry to buy a better one, not retreating.',

  describe:
    'The full sheet, with our own net at the left and our team attacking to the right. Two of our ' +
    'defencemen are just inside our own blue line, one on each side of the ice, with a clean lane between ' +
    'them. Our three forwards are at three clearly different depths in the neutral zone: one high on the ' +
    'puck’s wall (the top of the picture) who has just turned the puck back, one swinging wide and low on the far wall, and one high ' +
    'in the middle near the opponents’ blue line as the stretch option. Two opposition players hold ' +
    'the middle third, one of them pressuring the forward who turned the puck back; neither is in the ' +
    'lane between our defencemen. Two numbered routes, both passes: one, the forward’s pass back; ' +
    'two, the flat D-to-D across. Both goalies are shown; the opponents’ end is otherwise empty ' +
    'because the play has not gone there, and their other three skaters are not drawn.',

  players: [
    // The opposition, drawn only as much as the section requires: something that
    // makes "unable to advance" and "the strong side is covered" true. Neither is
    // between the two defencemen, because the section forbids that pass.
    { id: 'F', team: 'opp', pos: 'F', at: { at: 'centre-ice', dx: 11, dy: 24 }, label: 'takes the strong side', labelHint: [2.5, -8] },
    { id: 'F', team: 'opp', pos: 'F', at: { at: 'centre-ice', dx: 8, dy: -8 }, label: 'holds the middle' },
    { id: 'G', team: 'opp', pos: 'G', at: THEIR_G },

    { id: 'G', pos: 'G', at: OUR_G },
    // W645 labelHint: centred above D1 the words ended over the "close — short outlet" forward,
    // 4.7 ft from his ink and nearer him than D1. Up-left they end above D1, and the placer then
    // puts "close — short outlet" directly above its own forward instead of beside the opponent.
    { id: 'D1', pos: 'D', at: R_D1, label: 'hips open up the ice', labelHint: [-18, 16] },
    { id: 'D2', pos: 'D', at: R_D2, label: 'the new point of attack' },
    // The three forwards are not numbered. The section's own language note says
    // F1, F2 and F3 are set by order of arrival at the puck, and on a regroup
    // nobody has arrived at anything — what distinguishes them is depth, which is
    // what the labels carry.
    { id: 'F', pos: 'F', at: R_F1, label: 'close — short outlet' },
    { id: 'F', pos: 'F', at: { at: 'centre-ice', dx: -4, dy: -32 }, label: 'wide — outside lane' },
    // labelHint: 6 ft right of the placer's own slot, which put the centre dot inside "high";
    // 4 ft cleared it but left the dot reading as a bullet before the word (faceoff-dot
    // census, 27 Oct 2026).
    // W558 labelHint (20 Nov 2026): [6, -7] put the words over the centre-ice dot, across the centre
    // circle and the red line. [21, -7] keeps them level with and just right of the player, off the
    // dot and the circle; they still cross the blue line (33 ft of label next to a player 4 ft from it).
    { id: 'F', pos: 'F', at: { at: THEIR_BLUE, dx: -4, dy: 8 }, label: 'high — stretch option', labelHint: [21, -7] },
  ],

  routes: [
    // 1 — "A forward, unable to advance, turns and passes back to a defenceman."
    // badge: the default left-of-travel tag sat on "takes the strong side"; on the right of
    // travel it sits above the pass, toward the boards.
    { from: R_F1, to: { at: OUR_BLUE, dx: 10, dy: 23 }, kind: 'pass', badge: { side: 'right' } },
    // 2 — the D-to-D. Flat and hard, and drawn with nobody in the lane. Both
    //     passes stop ~6 ft short of their receiver; drawn to the glyph, the
    //     3 ft arrowhead lands on top of the triangle.
    { from: R_D1, to: { at: OUR_BLUE, dx: 5, dy: -14 }, kind: 'pass' },
  ],

  puck: { at: OUR_BLUE, dx: 6, dy: 23 },
};

// ---------------------------------------------------------------------------
// 8 — the hinge
// ---------------------------------------------------------------------------
//
// §"The hinge, and the skating hinge". The whole section is one sequence, and the
// prose needs three paragraphs to say which player ends up where: "You pass D-to-D,
// and then, instead of drifting up the ice after the puck, **you sink back into the
// middle behind your partner**. Your partner carries it up, looks, and finds that
// everything is covered — so rather than forcing it, they simply give it back to
// you. **You are now the best-placed player on the ice**: behind the play, in the
// middle of the sheet, facing up ice with everything in front of you and nobody
// near you, because the forecheck has committed to the other side."
//
// WHY A SECOND REGROUP PICTURE. `nz-regroup-d-to-d` above stops at the pass across
// and draws the three forwards' depths; it says nothing about what the passer does
// next, which is the entire subject of this section. The two share an orientation
// and a starting shape on purpose, so the difference between them is the thing the
// section is about.
//
// FOUR NUMBERED ROUTES, and the numbering is load-bearing. The puck leaves one
// defenceman and comes back to him, and he is not where he started when it does — a
// frame with no order cannot say that. Routes 1 and 2 are SIMULTANEOUS in the
// skating hinge ("drop deeper *as* you make the first pass"), which numbering
// cannot draw, so the caption says it in words.
//
// WHERE D1 ENDS UP IS AN ARROWHEAD, NOT A GLYPH. Drawing him twice would put one
// player in two places in a notation that has no ghost mark, so the arrival is
// carried by route 2's tip and by the return pass stopping short of it and pointing
// at it — the same treatment the two passes in the regroup above get, except that
// here there is no glyph for the eye to complete the line to. That is stated in
// `describe`, because a blind reader has no other way to know a glyph is missing.
//
// THE CARRY EARNS ITS PLACE TWICE. Tactically it is why the puck comes back at all.
// Structurally it is what keeps the two passes apart: drawn without it, the return
// leaves D2's glyph within about 20 degrees of the D-to-D arriving at it, and the
// picture has two dashed lines running side by side.
//
// THE TWO OPPONENTS ARE THE SECTION'S OWN, and there are only two because the
// section says only two things about the forecheck: that it "has committed to the
// other side", and that a forecheck taking away "the cross-ice pass
// to the far forward" is the one that concedes the hinge. So: one low on the puck's
// side, one in the lane from the puck to the far winger. NEITHER is between the two
// defencemen — the section above forbids a D-to-D made blind with a forechecker in
// the lane, and this picture must not contradict it.
//
// THE READ IS NOT DRAWN. "What decides whether it is available is how they
// forecheck" — a forecheck that takes the D-to-D away kills the hinge, and a frame
// showing the hinge being run cannot also show the case where it does not exist.
// The caption carries it, and says the picture cannot settle it.
//
// SPACING IS A CONSTRAINT HERE, NOT A PREFERENCE, and the first draft failed it.
// `numbered` puts each badge 9 ft along its own route, nudged 3.4 ft off it, and on
// a full sheet TXT is 1.7, so a badge covers about 7 x 6.5 ft of ice. Two
// consequences the coordinates below exist to satisfy:
//   - routes 1 and 2 SHARE A START, both being D1's, so their badges sit 9 ft from
//     the same point and only the angle between the routes separates them. At the
//     first draft's 20 degrees they overlapped into one box reading "2 1".
//   - routes 3 and 4 are a carry and its REVERSAL, so badge 4 lands back along the
//     line badge 3 is on. They clear only if the carry is long enough: at 23 ft
//     their centres were 4 ft apart and the boxes touched. It is 30 ft here.
// Anything that shortens the carry or straightens the sink brings a collision back,
// so re-render and look rather than trusting these numbers.

const H_D1 = { at: OUR_BLUE, dx: 15, dy: 26 };          // (-10,  26) — has the puck, makes the D-to-D
const H_D2 = { at: OUR_BLUE, dx: 15, dy: -26 };         // (-10, -26) — the partner
const H_D1_END = { at: OUR_BLUE, dx: 5, dy: 2 };        // (-20,   2) — mid-ice, behind his partner
const H_D2_END = { at: 'centre-ice', dx: 14, dy: -8 };  // ( 14,  -8) — carried up, found nothing
const H_W = { at: 'centre-ice', dx: 2, dy: 33 };        // (  2,  33) — the far winger, swung wide
const H_OPP_LOW = { at: 'centre-ice', dx: 6, dy: -30 }; // (  6, -30) — followed the puck to that side
const H_OPP_LANE = { at: 'centre-ice', dx: 9, dy: 8 };  // (  9,   8) — in the lane to the far winger

const hinge = {
  id: 'nz-hinge',
  title: 'The hinge regroup',
  owner: 'content/systems/neutral_zone_systems.md',
  half: false,
  width: 1100,
  numbered: true,

  caption:
    'The hinge, with our team in possession attacking left to right. The numbers are the order. ' +
    // W602 (21 Nov 2026), caption-echo census: the narrated steps are cut to a numbered legend,
    // and the skating-hinge clause and the availability read are CUT. The host tells steps 2-4
    // in the paragraph directly above the marker, the skating hinge in the bold paragraph
    // directly below it, and the forecheck read in the paragraph after that.
    'One, the D-to-D; two, the passer sinks back into mid-ice; three, the partner carries it up ' +
    'into coverage; four, the return to a player behind the play, in the middle, facing up ice. ' +
    // ⚠️ "because each player is drawn once" — NOT "because these diagrams draw each
    // player once". The sentence has to keep explaining why the arrival carries no
    // glyph; what it does not have to do is name the corpus to do it.
    'The only mark at that spot is their own arrowhead, because each player is drawn once.',

  describe:
    'The full sheet, with our own net at the left and our team attacking to the right. Two of our ' +
    'defencemen stand in the neutral zone, one on the upper side of the ice and one on the lower, ' +
    'with a clean lane between them and the puck beside the upper one. One of our forwards is drawn: ' +
    'a winger swung wide on the upper wall. Two opposition skaters are drawn, one low on the same ' +
    'side as the lower defenceman, and one in the middle of the neutral zone sitting in the lane ' +
    'from the lower defenceman to that winger. Neither is between our two defencemen, and neither is ' +
    'behind them. Four numbered routes. One, a flat pass from the upper defenceman straight across ' +
    'to the lower. Two, the upper defenceman’s own skating route, curling back and then down into ' +
    'the middle of the ice behind their partner. Three, the lower defenceman carrying the puck up ice ' +
    'and toward the middle, drawn as a wave. Four, a pass from there back to a point just short of ' +
    'where route two’s arrowhead finishes. No glyph is drawn at the place the upper defenceman ends ' +
    'up. Route two’s arrowhead is the only mark for it. Both goalies are shown. The centre and ' +
    'the third forward are not drawn, and neither are the opponents’ other three skaters.',

  players: [
    // Only as much opposition as the section describes, and no more.
    // "committed", not "committed to that side" (SG157, 3 Nov 2026). The long label was about
    // 50 ft wide and every slot the placer honoured for it covered the neutral-zone faceoff dot
    // at (20, -22) (hint sweep to 30 ft, SG108). At 20 ft wide it sits beside this F with no
    // leader, 4.6 ft clear of the dot. The word is the section's ("the forecheck has committed to
    // the other side", neutral_zone_systems.md:535); where the glyph stands shows which side.
    { id: 'F', team: 'opp', pos: 'F', at: H_OPP_LOW, label: 'committed', labelHint: [16, 0] },
    // ⚠️ THE LABEL NAMES THE LANE, NEVER THE PASS. "Takes the cross-ice pass" was
    // here, and in English and in hockey "takes the pass" means RECEIVES it — so the
    // label attributed the reception of a cross-ice pass to an OPPONENT, one word
    // away from the section's "one that takes the cross-ice pass AWAY concedes it".
    // Route 4 is a dashed cross-ice pass drawn ~14 ft from him, so the reader had a
    // pass to attach it to, and the section above ends on this corpus's most
    // emphatic warning against exactly that outcome. No verb of motion either: this
    // glyph carries no route, and "takes the pass away" would read as one.
    { id: 'F', team: 'opp', pos: 'F', at: H_OPP_LANE, label: 'in the cross-ice lane' },
    { id: 'G', team: 'opp', pos: 'G', at: THEIR_G },

    { id: 'G', pos: 'G', at: OUR_G },
    { id: 'D1', pos: 'D', at: H_D1, label: 'sinks into mid-ice' },
    // W645 labelHint: centred under D2 the words ran right under the "committed" opponent, whose
    // ink they reached within 0.24 ft (check_diagram_labels.py, NEARER him than D2). Down-left
    // they end under D2 and clear him by 7.6 ft, the owner nearer by 2.3 ft.
    { id: 'D2', pos: 'D', at: H_D2, label: 'carries up, finds nothing', labelHint: [-22, -11] },
    // ONE forward, and only because the section gives him a job: he is the "far
    // forward" the second opponent is covering, which is why the partner "finds
    // that everything is covered". The centre and the third forward are NOT drawn.
    // The section names the centre once, as the second look, and fixes no position
    // for him anywhere — drawing him would author one. He was also the single
    // biggest source of congestion in the middle of the frame, which is exactly
    // where the two arrowheads have to stay legible.
    { id: 'W', pos: 'F', at: H_W, label: 'the far winger' },
  ],

  routes: [
    // 1 — the D-to-D, flat and hard with nobody in the lane, stopping short of the
    //     receiver so the arrowhead does not land on the triangle. Same treatment
    //     as the two passes in nz-regroup-d-to-d above.
    { from: H_D1, to: { at: OUR_BLUE, dx: 15, dy: -20 }, kind: 'pass' },
    // 2 — the sink. Bowed toward our own end so it reads as dropping back first and
    //     then coming across, which is the order the section gives, and so that the
    //     badge clears route 1's. The drawn curve stays outside our own blue line
    //     (deepest about 21 ft from centre): the hinge is a neutral-zone reset, and
    //     taking it below the line is the LOW regroup, a different section.
    { from: H_D1, to: H_D1_END, kind: 'skate', bow: -10 },
    // 3 — "your partner carries it up, looks". A carry is the wave, never a plain
    //     line. Angled into the middle, so the low forechecker is behind the tip
    //     rather than ahead of it.
    { from: H_D2, to: H_D2_END, kind: 'carry' },
    // 4 — "they simply give it back to you", aimed at where route 2 finishes rather
    //     than at where its owner started, and stopping short of it for the same
    //     reason route 1 stops short of D2.
    { from: H_D2_END, to: { at: OUR_BLUE, dx: 9.3, dy: 0.7 }, kind: 'pass' },
  ],

  puck: { at: OUR_BLUE, dx: 16.5, dy: 24 },
};

// ---------------------------------------------------------------------------
// 9 and 10 — denying the blue line: stand up, or back off
// ---------------------------------------------------------------------------
//
// §"Denying the blue line: stand up or back off". The section's first sentence is
// the whole brief for this pair: "At your own blue line you have two broad
// options, and they are **genuinely a trade-off rather than one being correct**."
//
// A PAIR OF ALTERNATIVES, NOT A SEQUENCE. Modelled on dz-walk-down-zone /
// dz-walk-down-man, which answer one situation two ways — and modelled on the
// defect found in that pair, which is that adjacent frames read as "and then this
// happened" to a reader who has just met a genuine before/after pair elsewhere in
// the corpus. So: the carrier, the puck and the defenceman are at *identical*
// coordinates in both frames, the only difference is the answer, and BOTH captions
// say in terms that the other frame is the same instant answered differently.
//
// WHAT IS DELIBERATELY NOT DRAWN, in either frame: backpressure. The section makes
// the read the whole skill — "Standing up is a bet that you have help. Backing off
// is the play when you do not" — so a backchecker drawn in one frame and not the
// other would settle the read the reader is supposed to make, and a backchecker
// drawn in both would make one of the two frames wrong. Neither frame has one, and
// both captions say the picture cannot show the thing that decides it. The
// defence partner is not drawn either; the section describes one defenceman's
// choice.
//
// SAFETY, and it governs the first frame. "Standing up at the line" is exactly
// where a beginner reaches for a hit, and the teaching point is stopped feet — so
// the defenceman in nz-stand-up-at-the-line carries NO ROUTE AT ALL, and nothing
// in that frame finishes into the carrier. The counter is drawn as the puck going
// past him and the carrier going round him, which is what the section says beats
// it, and both finish pointing away from him and away from each other.
//
// ONE DIAGRAM, NOT THREE. zone_entries.md §11 and switching_positions.md describe
// the same decision from the attacker's side and from the pair's side. It is drawn
// once, here, in the document that owns "Denying the blue line".

// The carrier arrives on the +y side, which is the strong side across all of this
// file's diagrams. Anchored to the neutral-zone dot rather than to a bare
// coordinate: he is a few feet up-ice of it and slightly inside.
const BL_CARRIER = { at: 'neutral-dot:right:far', dx: 14, dy: -4 };  // (-6, 18)
const BL_PUCK = { at: 'neutral-dot:right:far', dx: 9, dy: -8 };      // (-11, 14)
// "Meet the attacker at or just inside your blue line" — one foot inside it.
const BL_D = { at: OUR_BLUE, dx: -1, dy: 12 };                       // (-26, 12)

const standUpAtTheLine = {
  id: 'nz-stand-up-at-the-line',
  title: 'Standing up at your blue line',
  owner: 'content/systems/neutral_zone_systems.md',
  half: false,
  width: 1100,

  caption:
    'Standing up at your own blue line: the defenceman meets the attacker at it with their feet ' +
    'stopped, refuses to give ground and tries to turn the carry into a dump, a pass or a ' +
    'turnover — a carried entry is worth roughly twice a dumped one in shot terms, on NHL ' +
    'tracking more than a decade old. Drawn with it is what beats it, the chip-and-chase past the ' +
    'defenceman’s hip: stopped feet cannot win that race. Beaten standing up is beaten ' +
    'completely. Nothing in the picture finishes into the carrier. That is deliberate: this is exactly ' +
    'where a beginner reaches for a hit. It is a bet that your forwards got back, which no still ' +
    'frame can show. Backing off is the other answer to this moment, not the next frame. ' +
    'Standing up or backing off is a coaching choice, so find out which your team wants.',

  describe:
    'The full sheet. Our own net is at the left with our goalie in it, our own blue line a ' +
    'quarter of the way in from that end, and an opposition puck carrier is coming the other way ' +
    'through the neutral zone on the puck’s side (the top of the picture), about twenty feet short of that line. One of our ' +
    'defencemen stands just inside the blue line in front of the carrier, in the dot lane, with no route ' +
    'drawn at all: their feet are stopped. Two routes come from the carrier and both pass outside ' +
    'the defenceman on the boards side rather than into them — a dashed line, the puck chipped ' +
    'past their hip into the zone behind, and a curved skating route round the outside of them. No ' +
    'backchecker is drawn, no defence partner is drawn, and the opposition’s other four skaters ' +
    'are not drawn. The opposing goalie is shown at the far end.',

  players: [
    { id: 'G', pos: 'G', at: OUR_G },
    { id: 'G', team: 'opp', pos: 'G', at: THEIR_G },
    // id 'F', not 'C': a circled C reads as a centre in this corpus, and this is the
    // opposition carrier, role unstated. `F` is the generic forward.
    { id: 'F', team: 'opp', pos: 'F', at: BL_CARRIER, label: 'chips past the hip' },
    // No route. See the header note above: this is the safety constraint, not an
    // omission, and it is also the teaching point.
    // labelHint (W403): the placer's slot, straight below him, put his own blue line
    // through the "o" of "stopped". Down and to the left, with a leader, keeps all 27 ft
    // of words behind the line in your own zone, clear of the faceoff circle.
    { id: 'D', pos: 'D', at: BL_D, label: 'feet stopped', labelHint: [-14.5, -7.5] },
  ],

  // Unnumbered on purpose. The badges sit a fixed distance along each route and
  // both of these leave the same glyph, so numbering stacked them on each other
  // within a few feet — and the two symbols already say which is the puck and
  // which is the man.
  routes: [
    // "a smart attacker will simply put the puck past your hip and run around
    // you". The puck, drawn with the key's passing symbol, which is what this
    // corpus uses for a puck travelling on its own. It clears the defenceman on
    // the boards side by about four and a half feet at his own line and finishes
    // 130 degrees away from him.
    { from: BL_CARRIER, to: { at: OUR_BLUE, dx: -37, dy: 26 }, kind: 'pass' },
    // "...and run around you, and if your gap has your feet stopped at the line
    // you cannot turn and win that race." Bowed outward so it arcs round him and
    // finishes running away down the wall; the terminal tangent is more than 90
    // degrees off the bearing back to the defenceman, checked rather than eyeballed.
    { from: BL_CARRIER, to: { at: OUR_BLUE, dx: -21, dy: 30 }, kind: 'skate', bow: -4 },
  ],

  puck: BL_PUCK,
};

const backOffAtTheLine = {
  id: 'nz-back-off-at-the-line',
  title: 'Backing off at your blue line',
  owner: 'content/systems/neutral_zone_systems.md',
  half: false,
  width: 1100,

  // ✂️ W291, 12 November 2026 (1,032 -> 922 chars). Two hosts, rendered: neutral_zone_systems.md
  // (chunk 026) and defending_the_rush.md (chunk 039 then, 040 on 18 Nov 2026). In BOTH, nz-stand-up-at-the-line is the
  // diagram directly before this one, in the same chunk, and its caption says backing off is
  // "the other answer to this moment, not the next frame" (W467 wording; it read "answers this
  // same instant the other way" at W291); both hosts' own prose in that chunk says "genuine
  // trade-off" too, just above both markers. So cut: "the answer standing up gives the other way" and "Neither
  // answer is the correct one". The coaching-choice disclosure is KEPT, renamed so it reads
  // alone on the page ("Backing off or standing up"). NOT cut, because neither host voices the
  // backing-off section until two or more chunks later (neutral_zone_systems 028, defending_the_rush
  // 042-043 on 18 Nov 2026): the funnel, the catastrophic-error line, the middle, the cost, and the four
  // conditions. The band disclosure is tightened, not cut. ⚠️ IF EITHER HOST STOPS EMBEDDING
  // nz-stand-up-at-the-line STRAIGHT BEFORE THIS DIAGRAM, THE TRADE-OFF LINE MUST COME BACK.
  caption:
    // ✂️ Caption wave, 20 Nov 2026 (808 -> 680 chars). CUT "Backing off or standing up is a
    // coaching choice, so find out which your team wants": nz-stand-up-at-the-line's caption, voiced
    // DIRECTLY BEFORE this one in both hosts and shown directly above it on the page, ends "Standing
    // up or backing off is a coaching choice, so find out which your team wants" -- the same
    // sentence with the two halves swapped. That adjacency is the pair check_caption_pairs.py
    // already declares for every host. ⚠️ IF THAT PAIR EVER BREAKS, THIS SENTENCE MUST COME BACK
    // (non-negotiable 7). The band disclosure is folded into the middle sentence, not cut; the
    // funnel, the catastrophic-error line, the middle, the cost and the four conditions are kept.
    'Backing off at your own blue line: the defenceman gives up the line and skates backwards ' +
    'at the attacker’s speed, keeping them in front and funnelling them outside, where the ' +
    'shot is low-percentage. You cannot be beaten wide by pure speed, and a catastrophic error is ' +
    'very hard to make. The shaded band is the middle, between two unpainted lines through the ' +
    'faceoff dots. Concede the blue line, never the middle or ' +
    'your body position. The cost is drawn too: they enter with speed and possession, ' +
    'and you defend skating backwards toward your own net. It is the play against a clear speed ' +
    'advantage, on a two-on-one or worse, when you are the last defender, or with no ' +
    'backpressure.',

  describe:
    'The full sheet, and the same arrangement as the diagram beside it: our own net at the left ' +
    'with our goalie, our own blue line a quarter of the way in, and an opposition puck ' +
    'carrier coming the other way on the puck’s side (the top of the picture), about twenty feet short of that line. Our ' +
    'defenceman is in exactly the same place as in that diagram, just inside the blue line, but ' +
    'here they have a backward skating route retreating into our zone and drifting toward the middle ' +
    'of the ice as they go. The carrier’s route curves away from the defenceman toward the boards on that side and ' +
    'deeper into the zone: the carrier has been let in and steered outside. A shaded band down the centre ' +
    'of the ice, its long edges on the faceoff-dot lines, running from the blue line back to the ' +
    'level of our end-zone faceoff dots, is labelled "the middle" — ' +
    'the ice the defenceman is not conceding. No backchecker, no defence partner and none of the ' +
    'opposition’s other four skaters are drawn. The opposing goalie is shown at the far end.',

  // "giving up the blue line but never giving up the middle or your body
  // position". The band runs from the blue line he has just conceded back to the
  // level of our end-zone faceoff dots, so it reads as a lane rather than a box:
  // the section gives the middle a width and no depth.
  //
  // ⚠️ WIDTH. This was drawn 28 ft wide (±14) behind a comment claiming that was
  // "the section's own arithmetic from its lane discipline rules — the ice divided
  // lengthways into three". The section does no such arithmetic. §"Lane discipline:
  // three lanes, three forwards" says only "Divide the ice lengthways into three
  // lanes: left wall, middle, right wall" and states no width, here or anywhere
  // else in the document. Equal thirds was this file's own inference, and the owner
  // contradicts it: rink_map.md §"The neutral-zone dots" has them
  // "44 ft apart" and says "they mark the standard lateral lanes for a neutral-zone
  // setup" — which is this diagram's zone exactly. The lanes are 20.5 / 44 / 20.5,
  // not 28 / 28 / 28, and three other diagrams already draw the middle on the dots:
  // rush-backcheck-lanes and rush-gap-and-angle (defending_the_rush.mjs, whose
  // section says "the middle lane between the faceoff dots" in terms) and
  // neutral-zone-lanes (puck_support_and_spacing.mjs). check_zones.py saw only one
  // of those three comparisons, because it groups by identical label text and the
  // four carry three different labels — one of them none at all.
  //
  // ASSUMES rink.json faceoff.dot_y = 22 (hence dot_separation = 44) and
  // neutral_dot_from_blue_line = 5. Every corner is anchored to a DOT rather than
  // to a remembered 22, so the edges land on landmarks the reader can see — the
  // near edge on the neutral-zone dots, the far edge on the end-zone dots — and if
  // dot_y ever moves the band moves with it instead of quietly leaving them.
  zones: [
    {
      points: [
        { at: 'neutral-dot:right:far', dx: -5 },   // (-25, 22)  our own blue line
        'faceoff-dot:right:far',                   // (-69, 22)
        'faceoff-dot:left:far',                    // (-69, -22)
        { at: 'neutral-dot:left:far', dx: -5 },    // (-25, -22)
      ],
      label: 'the middle',
      // W645: at the centroid the backward-skating route's arches touched the "t". 4 ft lower
      // clears them; still inside the band and clear of every glyph.
      labelDy: -4,
    },
  ],

  players: [
    { id: 'G', pos: 'G', at: OUR_G },
    { id: 'G', team: 'opp', pos: 'G', at: THEIR_G },
    // id 'F', not 'C', as in nz-stand-up-at-the-line: the carrier, not a centre.
    { id: 'F', team: 'opp', pos: 'F', at: BL_CARRIER, label: 'steered outside' },
    // labelHint: a slot whose leader neither runs along a painted line or circle nor passes near a dot or the puck (crossing a line is allowed); without it the leader-hazard rule was relaxed for this label (build warning, SG103, 27 Oct 2026).
    { id: 'D', pos: 'D', at: BL_D, label: 'concedes the line', labelHint: [-18, 7] },
  ],

  routes: [
    // "You skate backwards, keeping the attacker in front of you and matching
    // their speed." §21.1's BACKWARD SKATING — the row of overlapping arches this
    // corpus draws (`backward: { line: 'loops' }`, rink.mjs) — and not forward
    // skating, which would say the opposite of the whole section.
    // ⚠️ This said "a tight wave" until round 42. That is the Hockey Eastern Ontario
    // glyph, and in THIS corpus a wave means `carry` — skate and stickhandle. A
    // comment naming the wrong key's mark points the next editor at the symbol that
    // says the opposite of the one drawn; rink.mjs:482 records that the two keys were
    // once claimed to agree here and do not.
    // Retreating and drifting inward: he ends up in the middle he is protecting,
    // and the route finishes 180 degrees away from the carrier.
    // M4 (diagram-reviewer): the D covered 22 ft while the carrier covered 46 and finished
    // level with him and 2 ft goal-side — i.e. beaten wide, drawn in the frame captioned
    // "you cannot be beaten wide by pure speed". The invariant to hold is that at the
    // arrowheads the defenceman is on the goal side of the carrier-to-our-net line.
    { from: BL_D, to: { at: OUR_BLUE, dx: -33, dy: 4 }, kind: 'backward' },
    // "you funnel the attacker to the outside where the shot is low-percentage."
    // Bowed toward the boards, and the terminal tangent runs down the wall rather
    // than at the defenceman.
    { from: BL_CARRIER, to: { at: OUR_BLUE, dx: -25, dy: 32 }, kind: 'carry', bow: -3 },
  ],

  puck: BL_PUCK,
};

export default [
  containment122,
  trap122,
  wall131,
  flat14,
  pressure,
  leftWingLock,
  regroup,
  hinge,
  standUpAtTheLine,
  backOffAtTheLine,
];
