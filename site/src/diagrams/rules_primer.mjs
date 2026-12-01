/**
 * Diagrams for content/foundation/rules_primer.md.
 *
 * The section is the source of truth. Every player and every route below is one
 * its prose describes; where the prose hedges, the caption hedges.
 *
 * THESE ARE ALL RULES DIAGRAMS, which changes what a caption may contain. A rule
 * in a caption comes from the rulebook text the owning document quotes, with the
 * document's own rule number, and from nowhere else — not from a second book, not
 * from a reading of the rule the document does not make. The primer is written to
 * NHL rules and flags divergences inline; where it flags none, the caption says
 * so rather than quietly implying the rule travels.
 *
 * A NOTE ON THE PUCK GLYPH. `playSvg` draws exactly one puck. The first two diagrams
 * are comparisons between two pucks — two ways the puck can enter a zone, and two
 * places the puck can be when a dump-in leaves the stick — so neither can mark
 * both with a glyph. offside-faceoff-location therefore draws no puck at all and
 * relies on the key's own symbols (the wave means "skating with control of the
 * puck", the dashed line means a puck travelling on its own); icing-gaining-the-
 * line puts the one glyph on the puck that is touching the red line, because that
 * contact is the entire rule, and says so in the caption. Inventing a second puck
 * symbol is the failure the notation header in rink.mjs records. The third diagram,
 * icing-the-race-and-the-dot, has only one puck to draw and draws it: it IS the
 * object of the race, and the whole caption turns on where it is relative to the
 * dots. The fourth draws none, because nothing is in play in it.
 *
 * REGISTERED in index.mjs. (A note here once said it was not, and then that it was
 * new and awaiting an import; both are stale. `grep -n rules_primer index.mjs`.)
 */

// A caption clause that appears in more than one diagram is imported, never
// retyped. These captions already agreed byte for byte; the constant is what keeps
// them agreeing. See wall_contact_clauses.mjs.
import { SHOULDER_TAIL } from './wall_contact_clauses.mjs';


import { boardArc } from './risk_management.mjs';

// ---------------------------------------------------------------------------
// 1 — where the faceoff goes after an offside
// ---------------------------------------------------------------------------
//
// §2 "Where the faceoff goes", quoting NHL Rule 83.6:
//
//   "Offside caused by an attacker **carrying** the puck over the line → faceoff
//    at the **neutral-zone spot nearest that attacking zone**. You lose the zone
//    but keep the neutral-zone draw."
//   "Offside caused by a **shot or pass** into the zone → faceoff **back at the
//    spot in the zone where that pass or shot originated**. If your defenceman
//    fired it in from his own end, the draw goes all the way back there."
//   "So: a carried offside costs you a little; a pass-created offside can cost
//    you 120 feet."
//
//    STALE QUOTATION, KEPT SO THE REASONING IS TRACEABLE. Section 2 has since been
//    corrected twice: the 120 ft figure was wrong (the two draws are 89 ft apart, and
//    the corpus now labels that as its own arithmetic, not a rulebook number), and the
//    pass bullet wrongly sent the draw back to the point of origin where Rule 83.6
//    sends it to the faceoff spot in the zone CLOSEST to that point. The drawing was
//    already right on both counts. Re-read the section before trusting the quote above.
//
// WHY FULL SHEET. The claim is a distance. Cropped to one half, the far marker —
// which is the whole point — is off the page.
//
// WHY AN ATTACKER IS DRAWN OVER THE LINE. The section's compressed wording reads
// as though the carrier himself causes the offside, which cannot happen: §2 also
// quotes the carrier's exemption ("A player carrying the puck may cross the line
// ahead of it, provided he had possession and control"). What the rule turns on
// is how the PUCK entered the zone. So the offside itself is drawn as §2's own
// Rule 83.1 — "Players of the attacking team must not precede the puck into the
// attacking zone" — one attacker already over the line, and the two entries are
// drawn as the alternatives they are. The caption says so in terms.
//
// TWO OFFSIDES, NOT ONE PLAY. Nothing here is a sequence and it is not numbered:
// numbering would assert that the carry and the pass happened in an order, and
// they are alternatives.

const ATT_BLUE = 'blue-line';                 // (25, 0) — the attacking blue line
const NZ_DOT = 'neutral-dot:right';           // (20, 22) — a neutral-zone spot
const OWN_DOT = 'faceoff-dot:left:far';       // (-69, -22) — a spot in our own zone

// The carrier, in the neutral zone, entering wide. Well clear of the marked
// neutral-zone spot below him, so the carry wave and the marker do not overlap.
const OFF_CARRIER = { at: NZ_DOT, dx: -13, dy: 12 };        // (7, 34)
const OFF_CARRY_TO = { at: ATT_BLUE, dx: 10, dy: 34 };      // (35, 34)
// "If your defenceman fired it in from behind his own net" (:236). Placed outside the marked
// spot rather than on it — a player standing in the box that marks where the draw
// goes reads as a player taking the draw.
// M3 (diagram-reviewer): at (-77,-32) the passer stood 12.8 ft from the marked spot, so
// the box read as "where the pass came from" — which is exactly the misreading Rule 83.6
// does NOT say and which the section was corrected to kill. Moved behind his own net, the
// section's own worked example, so the distance between where he shot and where the draw
// happens is visible at a glance.
const OFF_D = { at: 'behind-net::far', dy: -6 };            // (-94, -6)
const OFF_PASS_TO = { at: ATT_BLUE, dx: 8, dy: -10 };       // (33, -10)

const offsideFaceoffLocation = {
  id: 'offside-faceoff-location',
  title: 'Faceoff location after an offside',
  owner: 'content/foundation/rules_primer.md',
  // Both entries are ours: "a teammate in the neutral zone carries it over the blue
  // line" and "one of our defencemen deep in our own end passes it the length of the
  // ice". The only opposition glyph is their goaltender, defending the zone we enter.
  half: false,
  width: 1100,

  // ⚠️ FULL STOP, NOT A COLON, at "...and not a fixed destination. Move the pass...".
  // The colon let the negation carry, and the inverted reading — the spot does NOT move
  // with the pass — reverses Rule 83.6 itself: "from the face-off spot in the zone closest
  // to the point of origin of the shot or pass" (sources/nhl_rules.txt, Rule 83.6, read with
  // whitespace flattened, that file being the plain extraction). No word of the claim
  // changed; only the sentence boundary.
  // ⚠️ Kept OUT of the string run: a // line inside `caption:` ends the run for
  // check_caption_negations.py's CAPTION regex, which then scans only the prefix.
  // ✂️ TRIMMED 12 November 2026, W308: 1,001 -> 996 chars. One word cut, "here" from "drawn here
  // as a defenceman firing it in". NO LIMB CUT: the opening's book scope and "check your own book",
  // the carried-unintentionally and deliberate (83.7) limbs, the spot-not-patch clause, the 89 ft
  // arithmetic disclosure and the "move the pass" sentence are word for word. The only host is
  // rules_primer.md (caption at chunk 019).
  // ✂️ TRIMMED 18 November 2026, W468, from 189 words. CUT, because rules_primer.md voices both in
  // the caption's own chunk: the 89 ft sentence WITH its arithmetic disclosure (the host gives the
  // figure and says it is the sheet's spot positions added up), and the "not a fixed destination"
  // clause ("move the pass" says it positively). The spot-not-patch clause is now its own sentence so the negation ends on a full
  // stop. KEPT: the book scope and "check your own book" (the host names only USA Hockey's
  // differing wording), the carried / deliberate (83.7) / shot-or-passed limbs that name the two
  // markers, the alternatives-not-sequence reading, and "move the pass".
  caption:
    'Where the draw goes after an offside, under NHL Rule 83.6 — the IIHF and PWHL write it the ' +
    'same way; USA Hockey, Hockey Canada and CARHA word it differently, so check your own book. ' +
    'One attacker has preceded the puck into the zone at the right. The two entries are ' +
    'alternatives, not a sequence. The rule turns on how the puck then came in. Carried in ' +
    'unintentionally, and the draw is the neutral-zone spot nearest that zone; a deliberate ' +
    'offside goes to the offending team’s own end (83.7). Shot or passed in, it goes to the ' +
    'faceoff spot in the zone closest to where the pass came from, drawn as a defenceman firing ' +
    'it in from their own end. That is a faceoff spot, not the patch of ice it left. The far ' +
    'marker is this pass’s answer. Move the pass and the spot moves with it.',

  describe:
    'The full sheet. The attacking zone is at the right, the attacking blue line a quarter of the ' +
    'way in from that end, and our own end is at the left. One of our attackers stands well ' +
    'inside the attacking zone, having preceded the puck. Two alternative ways the puck then ' +
    'enters are drawn. First, a teammate in the neutral zone carries it over the blue line near ' +
    'the far boards, and the neutral-zone faceoff spot just outside that blue line on the same ' +
    'side is marked and labelled "if carried". Second, one of our defencemen deep in our own end ' +
    'passes it the length of the ice across the same blue line, and the end-zone faceoff spot ' +
    'beside them is marked and labelled "if shot or passed". Both goalies are drawn. No puck ' +
    'is drawn, because two different offsides are shown side by side rather than one play, and ' +
    'no route is numbered, because neither entry comes before the other.',

  // The two draw spots. A marked box is not a painted line: the faceoff spots are
  // already drawn on the ice by the renderer, and these boxes only say which one
  // the rule sends you to. The points are listed so the polygon's mean — which is
  // where the renderer writes the label, with no collision handling — sits a
  // couple of feet clear of the dot rather than on top of it.
  zones: [
    {
      // Label below the dot rather than above it: the carry route runs along the
      // top of the sheet, and with the label above the spot it was written into
      // the carrier's own label.
      points: [
        { at: NZ_DOT, dx: -6, dy: -14 },  // (14, 8)
        { at: NZ_DOT, dx: 6, dy: -14 },   // (26, 8)
        { at: NZ_DOT, dx: 6, dy: 2 },     // (26, 24)
        { at: NZ_DOT, dx: -6, dy: 2 },    // (14, 24)
      ],
      label: 'if carried',
      // labelDx/labelDy (W403): centred on the box (x 20) the bold blue words ran across
      // the blue line (same colour) through "ied". Shifted toward centre ice so all
      // 22.4 ft sit between the red and blue lines, and raised half a foot so the "i"
      // clears the centre circle's arc; the top still clears the faceoff dot at (20, 22).
      labelDx: -7.5,
      labelDy: 0.6,
    },
    {
      points: [
        { at: OWN_DOT, dx: -7, dy: -3 },  // (-76, -25)
        { at: OWN_DOT, dx: 7, dy: -3 },   // (-62, -25)
        { at: OWN_DOT, dx: 7, dy: 13 },   // (-62, -9)
        { at: OWN_DOT, dx: -7, dy: 13 },  // (-76, -9)
      ],
      label: 'if shot or passed',
    },
  ],

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    { id: 'G', pos: 'G', at: { at: 'crease::far', dx: 1 } },

    // Rule 83.1, quoted in this section: "Players of the attacking team must not
    // precede the puck into the attacking zone." Both skates well over the line —
    // this is the offside, and it is the same offside in both cases.
    { id: 'A1', pos: 'F', at: { at: ATT_BLUE, dx: 12, dy: 6 }, label: 'preceded the puck' },
    // labelHint: HEAD's slot under the carrier, drawn without a leader. Unhinted, the pushed slot ran
    // the words into the corner of the "if carried" box (27 Oct 2026).
    // id 'F', not 'C': a circled C reads as a centre in this corpus, and this is just the
    // carrier — the caption never says which forward. `F` is the generic forward.
    { id: 'F', pos: 'F', at: OFF_CARRIER, label: 'carries it in', labelHint: [0, -7.5] },
    // Short label on purpose: the placer sizes a label by its character count, and
    // "fires it in from his own end" is wide enough to be dragged across the pass
    // route it belongs to. The caption says whose end it is.
    // labelHint: below and left of the "if shot or passed" box, with a leader. The placer's
    // own slot put "fires it in" INSIDE that box, where it read as the place the puck is
    // fired from — the opposite of the caption (site review, 27 Oct 2026; HEAD had it too).
    // The corner arc and the box leave no closer slot that keeps the words out of it.
    { id: 'D', pos: 'D', at: OFF_D, label: 'fires it in', labelHint: [20, -26] },
  ],

  routes: [
    // The carried entry. "Skating with control of the puck", per the key.
    { from: OFF_CARRIER, to: OFF_CARRY_TO, kind: 'carry' },
    // The shot-or-passed entry. The key's passing symbol, which is also the
    // symbol this corpus uses for a puck travelling on its own. It finishes
    // eight feet inside the zone, because the puck has to completely cross the
    // leading edge of the line for the question of offside to arise at all.
    { from: OFF_D, to: OFF_PASS_TO, kind: 'pass' },
  ],
};

// ---------------------------------------------------------------------------
// 2 — gaining the line
// ---------------------------------------------------------------------------
//
// §3 "Gaining the line", quoting NHL Rule 81.1:
//
//   "To nullify a potential icing, your team must 'gain the line': the puck,
//    while on a player's stick — not a skate — must make contact with the centre
//    red line (Rule 81.1)."
//   "This is the detail almost nobody knows... the question is not where *you*
//    were, it is where *the puck on your stick* was. Carry it that extra
//    half-stride so the puck touches the red line and you can dump it in freely."
//
// THE WHOLE DESIGN IS ONE CONSTRAINT: the two bodies must be in exactly the same
// place. Both carriers sit on x = 0, the centre red line, one above the other.
// Everything that differs between the two halves of the picture is where the puck
// is when the dump-in leaves. Stagger the bodies and the picture quietly teaches
// the thing the section exists to kill.
//
// THE STICK IS NOT DRAWN and cannot be: the published symbol key has no stick
// symbol. So each dump-in line simply starts where that player's puck is, six
// feet off his body, and the caption says that is what the gap is. The alternative
// — implying the body carries the distinction — is the misreading the section
// calls "the detail almost nobody knows".
//
// NOT the hybrid-icing race. Two skaters converging on a corner puck is a contact
// picture this corpus handles with great care, and it would need an "NHL and IIHF
// only, USA Hockey is automatic icing" hedge on top of everything above.

const RED = 'centre-ice';

// Bodies: identical x, one in each half of the sheet.
const ICE_BODY = { at: RED, dy: 22 };          // (0, 22)  — iced it
const LEGAL_BODY = { at: RED, dy: -22 };       // (0, -22) — gained the line
// Pucks: five feet apart, and the only difference between the two halves.
const ICE_PUCK = { at: RED, dx: -5, dy: 28 };  // (-5, 28) — still in his own half
const LEGAL_PUCK = { at: RED, dy: -28 };       // (0, -28) — touching the red line

const icingGainingTheLine = {
  id: 'icing-gaining-the-line',
  title: 'Icing and the centre red line',
  owner: 'content/foundation/rules_primer.md',
  // Inert as drawn — "no goaltenders, no opponents and no chase" — so the renderer
  // draws circles either way. Declared anyway so the frame is on record.
  half: false,
  width: 1100,

  caption:
    'Two players in exactly the same place — both bodies on the centre red line, one drawn above the ' +
    'other — and only one of them has iced the puck. NHL Rule 81.1, for a team equal or superior in ' +
    'numerical strength: to nullify a potential icing the puck must make contact with the centre red ' +
    'line while it is on a player’s stick, not on a skate. So the question is not where you were. It ' +
    'is where the puck on your stick was. The shading is the shooting team’s own half: the upper ' +
    'player’s dump-in leaves with the puck still inside it and is iced, while the lower player’s ' +
    'leaves with the puck touching the line — the black dot, which is the whole rule. This notation ' +
    'has no symbol for a stick, so what you can see is only where each dump-in begins.',

  describe:
    'The full sheet, with the attacking end at the right. Two of our players are drawn, one in ' +
    'each half of the width, and both stand on the centre red line at exactly the same point ' +
    'along the ice. Each has dumped the puck the length of the ice into the far corner, drawn as ' +
    'a long dashed line crossing the far goal line. The whole of their own half, from the centre ' +
    'red line back to the end boards, is lightly shaded and labelled. The upper player’s dashed ' +
    'line begins about five feet short of the centre red line, inside the shaded half, and they are ' +
    'labelled as not ' +
    'having gained the line. The lower player’s dashed line begins on the red line itself, where ' +
    'a black puck is drawn, and they are labelled as having gained it. Nothing else is drawn — no ' +
    'goalies, no opponents and no chase — because the picture is about one thing.',

  // The rule's own geography, and the reason the picture is legible at all: five
  // feet of difference between two puck positions is hard to see on a 200-foot
  // sheet, but "inside the shaded half" against "on its edge" is not. §3 states
  // it — "If a team ... shoots ... the puck from their own half of the ice across
  // the opposition goal line", and "The centre red line divides the ice into
  // halves for this purpose".
  //
  // ⚠️ THIS POLYGON USED TO STOP 8.5 FT SHORT OF BOTH SIDE BOARDS AND STOP DEAD AT
  // THE GOAL LINE, never reaching the end boards — six points at dy ±34 chamfering
  // to ±20. It contradicted the rule (the half is the half: boards to boards, and
  // behind your own net), and it contradicted this diagram's OWN `describe`, which
  // says "from the centre red line back to the end boards". In the render the
  // faceoff circles visibly poked out of it top and bottom.
  //
  // ⚠️ AND IT CARRIED A DASHED STROKE along that false inset. Every other
  // board-touching zone in the corpus reaches the boards AND sets `stroke: 'none'`
  // — this was the sole outlier on both counts. risk_management.mjs's own boardArc
  // comment names exactly this failure: "the fill stopping short of the boards, and
  // the dashes asserting a boundary where the only boundary is the wall." Here every
  // edge IS a real boundary — the painted red line and the wall — so nothing needs
  // drawing and the stroke is gone.
  //
  // ⚠️ `check_zones.py` COULD NOT HAVE FOUND THIS. All three of its passes compare
  // diagrams to each other, and "your own half" has a single instance in the corpus:
  // nothing to pair on label, nothing to pair on IoU, nothing to pair on span.
  //
  // ⚠️ THE LABEL MOVED AND HAD TO BE PUT BACK. The renderer sites a zone label at the
  // polygon's VERTEX MEAN, not its area centroid. Six points gave x -61.67; the arc
  // samples at 1 ft, so 60 points now give x -83.13, and "your own half" at 13
  // characters would have run past the end boards. `labelDx` restores it to where it
  // was and where it was already known to read. Re-check it against the boards if the
  // arc's step ever changes.
  zones: [
    {
      points: [
        { at: RED, dy: 42.5 },
        ...boardArc(1, -1),
        ...boardArc(-1, -1).reverse(),
        { at: RED, dy: -42.5 },
      ],
      label: 'your own half',
      labelDx: 21.46,
      stroke: 'none',
    },
  ],

  players: [
    // labelHint (W440): each label on the OUTER side of its player, beside its own puck. The
    // placer's slots between the players laid both along the centre circle (W403 found no
    // other clear slot); out here the only paint is the red line itself, crossing the words
    // at right angles — the line the labels are about.
    { id: 'P', pos: 'F', at: ICE_BODY, label: 'did not gain the line', labelHint: [-8, 12] },
    { id: 'P', pos: 'F', at: LEGAL_BODY, label: 'gained the line', labelHint: [-6, -12] },
  ],

  // Both dump-ins drawn with the key's passing symbol — the published symbol for
  // a puck travelling on its own, which is what the corpus already uses for a rim.
  // Each starts at that player's puck and runs above his body rather than through
  // it, so the glyph and the line's origin stay separately readable.
  routes: [
    { from: ICE_PUCK, to: { at: 'goal-line', dx: 2, dy: 30 }, kind: 'pass' },
    { from: LEGAL_PUCK, to: { at: 'goal-line', dx: 2, dy: -30 }, kind: 'pass' },
  ],

  // The one puck goes on the legal case, because "contact with the centre red
  // line" is the rule and this is the only place in the picture where the rule is
  // visibly satisfied. The other player's puck is where his dashed line starts.
  puck: LEGAL_PUCK,
};

// ---------------------------------------------------------------------------
// 3 — hybrid icing: the dot is a deadline, not a finish line
// ---------------------------------------------------------------------------
//
// §3 "Hybrid, no-touch and touch icing" states the mechanism in four steps and then
// the clarification the whole picture exists to carry: "the determining factor is
// who would touch the puck first, not who reaches the dot first. The dot is a
// deadline for the decision, not the finish line of the race."
//
// WHY THIS IS DRAWABLE AND THE TIMING DIAGRAMS ARE NOT. A still sheet has no time
// axis, so a rule whose teaching is "when" cannot be drawn. This one's teaching is
// "where": the rule names TWO PLACES — the dots, where the decision is due, and the
// puck, which is what the decision is about — and the misconception it kills is a
// misconception about places ("I got to the dot level with him, so it's my puck").
// Two marked positions and the distance between them is exactly what a plan view
// can say and prose cannot.
//
// THE ONE CONSTRAINT THE DESIGN IS BUILT ON: both skaters sit on x = 69, the
// end-zone dot line, so they reach the deadline at the same instant — and they are
// still NOT a dead heat, because the wall lane is about 25 ft from the puck and the
// inside lane about 30. Stagger them along the ice and the picture quietly teaches
// that reaching the dot first is what wins, which is the sentence the section spends
// a paragraph killing. Those two distances are read off THIS DRAWING and are not
// rulebook figures; the caption says so.
//
// NOT A CONTACT PICTURE, deliberately. Two skaters converging on a corner puck is
// the shape this corpus handles most carefully, and rules_primer's own §3 closes on
// the boarding clause for exactly this play. So the lanes are drawn 24 ft apart in
// width rather than shoulder to shoulder, neither arrowhead points at the other
// skater, both stop six feet short of the puck (5.99 and 6.00 ft, computed from the
// route endpoints against RACE_PUCK at (93,28) — an earlier draft stopped them at
// 8-9 ft and this sentence was left saying so after the routes were shortened; see
// the note on `routes` below), and the caption carries the boarding clause in all
// four books as its amber limb, plus the receiving posture, because this is a
// picture of two players skating hard at the end boards.
//
// WHY THE GOALTENDER IS DRAWN AND HAS NO ROUTE. Rule 81.3 waves the icing off if he
// "skates in the direction of the puck ... at any time", so a goaltender with a
// route on this picture would be drawing a second, different rule. Omitting him
// instead would read as an empty net, which changes the play completely.

const DOT_R = 'faceoff-dot:right';                 // (69, 22) — the near end-zone dot

// Level along the ice, 24 ft apart across it. The wall lane is the shorter line to
// the corner; that difference, and not the dead heat at the dots, is the judgement.
const RACE_D = { at: DOT_R, dy: 12 };              // (69, 34) — our D, wall lane
const RACE_F = { at: DOT_R, dy: -12 };             // (69, 10) — their F, inside lane
const RACE_PUCK = { at: 'goal-line', dx: 4, dy: 28 }; // (93, 28) — over the goal line, in the corner

const icingTheRaceAndTheDot = {
  id: 'icing-the-race-and-the-dot',
  title: 'Hybrid icing: the faceoff dot is the deadline',
  owner: 'content/foundation/rules_primer.md',
  half: true,
  labelFloor: true,
  width: 900,

  // ⚠️ CAPTION SHORTENED 22 October 2026 (owner: shorter is better), from 2,440 chars.
  // Hosts: content/foundation/rules_primer.md (§3) and content/positions/goaltender.md (icing).
  // KEPT, because goaltender.md voices none of them beside the marker: the dot-as-deadline
  // mechanism (NHL and IIHF 81.1, paraphrased, no longer claimed as "the same words", so the
  // round-72 "not the whole rule" disclosure has no claim left to qualify), the USA Hockey /
  // CARHA automatic-icing limb, the boarding limb and the full receiving posture.
  // KEPT SHORT: the goalie wave-off (both hosts voice it within two chunks) and Hockey Canada's
  // hybrid scope (both hosts voice it within three chunks).
  // Re-read this session: NHL 81.1/81.3/41.1 (sources/nhl_rules.txt), IIHF 81.1/81.3/41.1
  // (iihf_rules_2026-27.txt), PWHL 83.3/41.1, USA Hockey 624 Note and 624(d) and the sled
  // "Hybrid icing will be used in adult classification games" (usah.txt), Hockey Canada
  // 6.7(e) and 7.2 (hc.txt), CARHA 65(a) and its Situation ("Referee shall
  // immediately call") (carha_2026.txt).
  // ⚠️ POSTURE ORDER IS LOAD-BEARING (49f1dc6): the prohibitions end in their own sentence
  // ("never duck."), and the instruction after them ends on the shoulder negation.
  // Not WALL_POSTURE_SHORT: this picture IS two players skating hard at the end boards, so the
  // owner's 23 September ruling puts the full posture in it. No // line inside the string run.
  // ⚠️ SHORTENED AGAIN 23 October 2026 (voiced 1,811 chars). CUT: "not who reached the dots
  // first" (rules_primer.md voices it in the chunk after the caption), the PWHL's rule number,
  // the turned-back / tucked-chin explanation sentence, and the "how you arrive is the part that hurts"
  // lead-in, reduced to its scope ("in any league, checking or not"). Every limb listed as KEPT
  // above is still here. With the explanation gone, "never duck." is followed directly by the
  // instruction, the same join WALL_POSTURE_SHORT uses; the shoulder negation still ends it.
  // ✂️ SHORTENED AGAIN 24 October 2026 (owner: shorter is better), 1,375 → see diagrams.json.
  // CUT: the goalie wave-off sentence ("Your goalie stays put on purpose…"). goaltender.md voices
  // the NHL/IIHF/PWHL wave-off in the SAME chunk, just before the marker; rules_primer.md voices
  // its scope in the NEXT chunk ("In short: Outside NHL, IIHF and PWHL rules, do not expect a
  // goalie skating out … to wave icing off") and the full item one chunk later. The opening two
  // sentences were merged; "deadline, not a finish line" is voiced in rules_primer's prose just
  // before the marker. The 81.1 mechanism, the ⚠️ scope limb, the boarding limb and the full
  // posture are unchanged word for word.
  // ✂️ SHORTENED AGAIN 12 November 2026 (W294), 1,236 → 979 chars. CUT, after both hosts were made
  // to voice them beside the marker: "Under NHL and IIHF Rule 81.1" with "by the time the first skate
  // reaches the dots" (the opening sentence already makes the dot the deadline), and the scope
  // sentence after the ⚠️ (USA Hockey outside adult sled hockey and CARHA automatic; Hockey Canada
  // hybrid only in U18AAA, Junior and optional Senior). goaltender.md now voices the book scope (NHL
  // and IIHF 81.1, PWHL 83.1, USA Hockey, CARHA, Hockey Canada) in the sentence just before the
  // marker, which ends the chunk before the caption's; the chunk after it repeats the Hockey Canada
  // scope. rules_primer.md voices the 81.1 mechanism in the caption's own chunk and USA Hockey,
  // CARHA and Hockey Canada in the next. The scope sentence ("This is not everybody’s icing."),
  // "Ask which your league plays.", the boarding limb and the full posture are unchanged word for
  // word; since W360 the ⚠️ sits before "Whoever wins" (see below), not on the scope sentence.
  // ✂️ W360 (16 November 2026): GLYPH MOVED, no word changed. captionNodes() ambers from the
  // glyph to the END, so the 634-char run from "This is not everybody’s icing" made a 400px
  // screen ~66% amber. The glyph now opens the posture instruction ("Whoever wins ... shoulder"),
  // the clause the picture of two skaters racing at the end boards creates; the scope sentence and
  // the boarding / 624(d) limb are unchanged and stay as plain caption text in front of it. The
  // caption still carries a glyph, so md_to_speech still voices "Important." for it.
  // ✂️ TRIMMED 18 November 2026, W468, from 183 words. CUT: "be clearly on course to reach the
  // puck first" (the mechanism sentence still says arriving level settles nothing and a race too
  // close to call is icing), "This is not everybody’s icing." folded into "Ask which icing your
  // league plays." (both hosts voice the book scope beside the marker), and the rule NUMBERS of
  // the boarding limb (41.1, 7.2, 624(d)); the book names and the limb itself stay, because
  // neither host voices it near the marker (rules_primer.md carries it in "What this means for
  // how you play", goaltender.md not at all). Boarding limb re-read: NHL and IIHF 41.1, Hockey
  // Canada 7.2, PWHL 41.1, USA Hockey 624(d). "charging if not" added W468: all four books' clause
  // ends "In other instances where there is no contact with the boards, it should be treated as
  // 'charging'"; HEAD carried only the boarding half, which read as permissive away from the boards.
  // The ⚠️ and the full posture are unchanged word for word.
  caption:
    'Hybrid icing: the boxed dot is a deadline, not a finish line. By then the ' +
    'linesperson must judge who would touch the puck first, so arriving level settles nothing. ' +
    'A race too close to call is icing. Ask which icing your league plays. ' +
    'The race is no licence to hit. ' +
    'In the NHL, IIHF, PWHL and Hockey Canada, unnecessary contact with the player on the puck ' +
    'on an obvious icing is boarding if they hit the boards, charging if not. USA Hockey ' +
    'penalises any such ' +
    'contact. ⚠️ Whoever wins, in any league, checking or not, never turn your back to anyone coming ' +
    'at you, and never duck. Get your skates parallel to the wall instead, take it on your ' +
    'forearm and hip, head up and chin off your chest' +
    SHOULDER_TAIL,

  describe:
    'The defending half of the rink, your own net at the right and your goalie in the crease. ' +
    'The puck sits in the right corner, past the goal line. Two skaters are level with each other ' +
    'along the ice, both on the line of the end-zone faceoff dots and about twenty-four feet apart ' +
    'across the ice: your defenceman is out near the boards, and an opposition forward is inside ' +
    'them toward the middle. Each has a plain skating route running toward the puck and stopping ' +
    'short of it, on clearly different bearings; the wall route is the shorter of the two. A small ' +
    'unlabelled box is drawn around the near end-zone faceoff dot, between the two skaters, marking ' +
    'the dot as the cut-off for the decision rather than as a place a draw is taken. Nothing else is ' +
    'drawn: no other skaters, no shot and no chase behind them.',

  // The box marks the dot as the DECISION CUT-OFF. It is deliberately small and does
  // not span the ice: the rule says "the instant the first player reaches the end zone
  // face-off dots", which is a pair of points, and a band drawn across the width would
  // invent a line the rulebook does not draw.
  //
  // ⚠️ NO ZONE LABEL, AND THE REASON IS THE ONE ALREADY WRITTEN DOWN IN `the-privileged-area`
  // BELOW. The renderer writes a zone's label at the polygon's MEAN, with no collision
  // handling. The comment that used to sit here reasoned that an asymmetric box would put
  // the mean "below the dot rather than on it" — and it was wrong by two feet. The points
  // are (63,14) (75,14) (75,26) (63,26), so the mean is (69,20) against a dot at (69,22):
  // two feet, against roughly 2.2 ft of type carrying a halo. Rendered, "the deadline" ran
  // about nineteen feet wide across a twelve-foot box and punched a white bite out of the
  // red dot — THE OBJECT THE ENTIRE RULE TURNS ON. Do not restore it, and do not try to
  // solve it by moving the mean: pulling it far enough clear stops the box reading as
  // centred on the dot, which is the one thing it has to say.
  //
  // The naming therefore lives in the caption and in `describe`, both of which say in
  // terms that the box is a decision cut-off and not a faceoff location — a box round a
  // faceoff dot in an icing diagram is otherwise read as one, and after an icing the draw
  // really does come to this end.
  zones: [
    {
      points: [
        { at: DOT_R, dx: -6, dy: -8 },   // (63, 14)
        { at: DOT_R, dx: 6, dy: -8 },    // (75, 14)
        { at: DOT_R, dx: 6, dy: 4 },     // (75, 26)
        { at: DOT_R, dx: -6, dy: 4 },    // (63, 26)
      ],
    },
  ],

  players: [
    { id: 'G', pos: 'G', at: { at: 'crease', dx: -1 } },
    // labelHint (W642 review, 1 Dec 2026): one line, well left of D on a leader. At the floored
    // size the placer's slot nicked the faceoff-dot box -- the deadline the title names.
    { id: 'D', pos: 'D', at: RACE_D, label: 'nearer the puck', labelHint: [-22, 2], labelWrap: false },
    { id: 'F', team: 'opp', pos: 'F', at: RACE_F, label: 'further from it' },
  ],

  // Plain forward skating, the key's own symbol, terminating in arrowheads because
  // both skaters carry on through the deadline — the decision is made behind them.
  // Each stops six feet short of the puck so neither picture asserts who won it.
  // ⚠️ These stopped 8-9 ft short in the first draft and the picture did not work:
  // rendered, both arrowheads died in open ice level with the top of the faceoff
  // circle, six feet apart and nowhere near the puck, so neither read as aimed at it
  // and the inside one read as pointing at the marked box instead. Six feet short is
  // close enough that the target is unmistakable and still far enough that the
  // picture does not assert who won.
  routes: [
    { from: RACE_D, to: { at: 'goal-line', dx: -1.8, dy: 29.5 }, kind: 'skate' },
    { from: RACE_F, to: { at: 'goal-line', dx: -0.8, dy: 24.4 }, kind: 'skate' },
  ],

  puck: RACE_PUCK,
};

// ---------------------------------------------------------------------------
// 4 — USA Hockey's goalkeeper's privileged area
// ---------------------------------------------------------------------------
//
// §7 "The trapezoid (goalkeeper's restricted area)" and the paragraph under it,
// "⚠️ But USA Hockey is not restriction-free behind the net". The region is defined
// in the rulebook THREE times, not twice — Rule 607(d) Note 2 and the Note closing
// Rule 614(c) in identical words, and the Glossary at "Goalkeeper's Privileged Area"
// in slightly shorter ones (usah.txt:6104-6107). ⚠️ The Glossary entry ends "(see rink
// diagram)", so USA Hockey may mark the region on its own rink plate; that has NOT been
// checked, because the plate is a figure and this file is read from the text extraction.
// The Casebook settles the far edge at Rule 607, Situation 6.
//
// WHY IT EARNS A PICTURE. "No trapezoid" is the fact everyone repeats, and the thing
// it is heard as — "so the goalie may do what he likes back there" — is wrong twice
// over: he may not FREEZE the puck outside this region, and contact on him INSIDE it
// is priced under a rule with no bare minor in it. The region is a rectangle bounded
// by the dots and the end boards, with the corners cut off, and building that shape
// from the prose is exactly the work a reader should not have to do in their head.
//
// THE TRAPEZOID IS NOT REDRAWN HERE — and it turns up anyway. `the-trapezoid`, owned
// by content/foundation/rink_map.md, is the diagram that draws it. But
// `rinkSvg`'s `endZone` paints the trapezoid lines on EVERY end of EVERY diagram, so
// this picture shows a USA Hockey rule on an NHL-marked sheet whether it wants to or
// not. Found by rendering it; invisible in the source. That is a conflict — the
// caption's whole point is that this book marks no trapezoid — so the caption names
// the dashed lines, says whose they are and why they are on the ice here, and uses
// the accident: the two shapes side by side are the comparison the section is making
// in prose. Do not try to suppress them; site/scripts/lib/rink.mjs is a shared tool.
//
// GEOMETRY. Rule 607(d) Note 2: "connecting the end zone face-off spots with an
// imaginary line and imaginary lines from each face-off spot running perpendicular to
// the end boards", plus the Casebook's "extends to the closer end boards". So:
// x from 69 (the dot line) to the boards, |y| <= 22. The boards are a rounded
// rectangle — corner radius 28, arc centre (72, 14.5) at this end — so the last few
// feet follow the curve rather than a square corner, and the polygon is inset about
// half a foot so its dashed stroke sits inside the dasher rather than on it:
//     y = ±22   ->  x = 72 + sqrt(27.5² − 7.5²)  = 98.46
//     y = ±19   ->  x = 72 + sqrt(27.5² − 4.5²)  = 99.13
//     y = ±14.5 ->  x = 72 + 27.5                = 99.50   (arc meets the straight boards)
// Those are derived from sheet.corner_radius and sheet.length in rink.json, not
// measured off a picture. NOT a rink datum and not added to one: this region belongs
// to one book's rule, not to the ice.
//
// THE LABEL. The region is symmetric about y = 0 and so its centroid — where the
// renderer writes the label, with no collision handling — lands on the net. The
// goaltender is therefore drawn off the centre line, behind the net on the short
// side, and the label is left to sit across the goal line where the region genuinely
// is. Read the rendered picture before moving either.

const PRIV_DOT_R = 'faceoff-dot:right';   // (69, 22)
const PRIV_DOT_L = 'faceoff-dot:left';    // (69, -22)

const thePrivilegedArea = {
  id: 'the-privileged-area',
  title: 'The goalkeeper’s privileged area (USA Hockey)',
  owner: 'content/foundation/rules_primer.md',
  half: true,
  labelFloor: true,
  width: 900,

  // ⚠️ CAPTION SHORTENED 22 October 2026 (owner: shorter is better), from 1,801 chars. One host,
  // content/foundation/rules_primer.md §7, whose paragraphs one and two chunks before the marker
  // voice 614(c) (its puck-position triggers quoted; (c)(2) and (c)(4) are in the caption too), "not the corners", 607(c)'s no-bare-minor ladder,
  // 607(e)'s match and 607(d)'s "fair game" in full. So the quotations go and the instructions
  // stay. The trapezoid ⚠️ limb stays whole: no prose can say what the dashed lines on THIS
  // picture are. "Draw nothing like it": `privileged` scores 0 flattened in every sources/*.txt
  // but usah.txt and usah_casebook.txt (so: no such AREA; the NHL and IIHF do draw a trapezoid),
  // and the perpendicular construction is in none of the
  // NHL, IIHF, PWHL, Hockey Canada or CARHA books (checked 22 October 2026).
  // SG209, 8 November 2026: trimmed 1,071 -> 608. One host, rules_primer.md:858 (render of
  // 8 Nov 2026: the caption is chunk 097, after the 607(c) paragraph in the same chunk). Cut,
  // each voiced by the host at the same tier within one chunk:
  //   - the four 614(c) freeze triggers ("When the puck is outside it … delay-of-game minor",
  //     "Inside it, so does one who freezes it behind the goal line with their body entirely
  //     outside the crease, who had time to play it with the stick, or who pins it against the
  //     frame or boards"): rules_primer.md:850, chunk 096, the chunk before — all four as
  //     minors, with 614(c)'s own words quoted.
  //   - "Outside it they are still not fair game (607(d))": rules_primer.md:856, chunk 097,
  //     the caption's own chunk ("Outside the area the goalie is still not 'fair game'").
  //   - "a goalie anywhere in it … 607(c) writes no bare minor for it": rules_primer.md:856,
  //     chunk 097, the caption's own chunk, ⚠️-led and fuller (minor plus misconduct or major
  //     plus game misconduct, 607(e)'s match, 602(a)).
  // KEPT: the book scope ("draw no such area"), the 607(d) Note 2 construction and "not the
  // corners" (this is the picture), the ⚠️ trapezoid limb VERBATIM (no prose can say what the
  // dashed lines on this picture are), and "a boundary, not a licence" (the reading guide
  // tells readers the caption says what a shaded region means).
  caption:
    'The goalkeeper’s privileged area, shaded: USA Hockey’s term and shape, and the NHL, IIHF, ' +
    'PWHL, Hockey Canada and CARHA books draw no such area. Rule 607(d) Note 2 builds it from ' +
    'the end-zone face-off spots, with a line from each spot straight back to the end boards, ' +
    'so it takes in the net front, the goal line and all the ice directly behind the net, but not ' +
    'the corners. ⚠️ The two red dashed lines behind the net are not part of it. That is the ' +
    'trapezoid, a much smaller shape, drawn because these diagrams use the NHL rink, and USA Hockey ' +
    'marks it nowhere. Read the shading as a boundary, not a licence.',

  describe:
    'The defending half of the rink, the net at the right, and no play in progress. A large shaded ' +
    'region is drawn on the ice: its inner edge is a straight line joining the two end-zone ' +
    'faceoff dots, and from each dot a straight edge runs directly back to the end boards, so the ' +
    'region is a rectangle taking in the net front, the goal line, the crease and all the ice ' +
    'behind the net, and stopping short of both corners. Its far edge follows the curve of the end ' +
    'boards. The two red dashed trapezoid lines the rink itself carries run behind the net inside ' +
    'the shading, splaying out from beside the goal to the end boards, and are a different and ' +
    'much smaller shape. The goalie stands behind their own net, inside the shaded region and ' +
    'off to one side of it, and it is their label that names the region. No other players are drawn.',

  zones: [
    {
      points: [
        { at: PRIV_DOT_L },                          // (69, -22)
        { at: 'goal-line', dx: 9.46, dy: -22 },      // (98.46, -22)
        { at: 'goal-line', dx: 10.13, dy: -19 },     // (99.13, -19)
        { at: 'goal-line', dx: 10.5, dy: -14.5 },    // (99.50, -14.5)
        { at: 'goal-line', dx: 10.5, dy: 14.5 },     // (99.50, 14.5)
        { at: 'goal-line', dx: 10.13, dy: 19 },      // (99.13, 19)
        { at: 'goal-line', dx: 9.46, dy: 22 },       // (98.46, 22)
        { at: PRIV_DOT_R },                          // (69, 22)
      ],
      // ⚠️ NO ZONE LABEL, AND THE REASON IS GEOMETRIC RATHER THAN EDITORIAL. The
      // renderer writes a zone's label at the polygon's MEAN, with no collision
      // handling. This region is symmetric about y = 0, so its mean is (91.5, 0) —
      // on the net. Rendered with a label there, "privileged area" first ran off the
      // right-hand edge of the picture and was clipped mid-word; pulled back into
      // frame by extra boundary points, it then sat squarely across the goal frame
      // and hid the net, which is the landmark the whole region is described
      // against ("all the ice directly behind the net"). Both states were seen, not
      // reasoned about. So the naming goes on the goaltender's label instead, which
      // the label placer DOES route around obstacles, and the caption and the
      // description both name the region in words.
    },
  ],

  // The goaltender only, and he carries the region's name because the zone cannot —
  // see the note in the zone above. Placed behind his own net, which is the part of
  // the region readers are most likely to get wrong: a trapezoid would not let him
  // stand there under the NHL's book, and this shape is not a trapezoid. No attacker
  // is drawn: 607(c) is a contact rule, and a picture of the contact is not what
  // teaches the region.
  players: [
    // dy -14 rather than +9: at +9 the placer, routing round the goal frame, laid the
    // label straight across the net — the landmark the caption describes the region
    // against. Dropped below the goal line it has the empty ice between the lower
    // circle and the boards to sit in. Rendered both.
    { id: 'G', pos: 'G', at: { at: 'behind-net', dy: -14 }, label: 'inside the privileged area' },
  ],
};

export default [
  offsideFaceoffLocation,
  icingGainingTheLine,
  icingTheRaceAndTheDot,
  thePrivilegedArea,
];
