/**
 * Diagrams for content/hockey-iq/playing_without_the_puck.md.
 *
 * The section is the source of truth. Every player and every route below is one
 * its prose describes; where the prose hedges, the caption hedges.
 *
 * A NOTE ON THIS PARTICULAR DOCUMENT, because it shaped what got drawn and what
 * did not. Most of what it teaches is a *relationship* rather than a place — your
 * body relative to your man and your net, your body relative to the goalie's eyes
 * and the puck, your blade relative to a line the puck could travel. A relationship
 * has to be drawn as one concrete instance of itself, and every caption below says
 * so in terms, because the failure mode of a rink picture is a reader memorising
 * the spot instead of learning the arrangement.
 *
 * Two things this notation cannot draw, both of which matter here:
 *
 *   - A STICK. The published symbol key has no stick symbol, and this document's
 *     two central defensive ideas ("blade on the ice, flat, in the passing lane"
 *     and "a defenceman's stick lying flat across the only line") are about where a
 *     blade is, not where a body is. So those diagrams draw the body where the body
 *     goes, shade the lane, and the caption says plainly that the stick is not
 *     drawn. Inventing a stick glyph would be exactly the defect the notation
 *     header records: a symbol whose meaning came from memory rather than a key.
 *
 *   - TIME. Several claims here are two-moment claims. See the list of what was
 *     deliberately not drawn, at the foot of this file.
 */

// A caption clause that appears in more than one diagram is imported, never
// retyped (see wall_contact_clauses.mjs). ⚠️ SHOULDER_NOT_THE_SURFACE was imported
// here until 8 November 2026 (SG209), when its only user in this file,
// loose-puck-who-goes, stopped prescribing the wall posture; re-import it if a
// caption here prescribes the posture again — it is owed wherever that is done.


/* ------------------------------------------------------------------------- *
 * 1 — Stick in the lane, body between man and net.
 *
 * Section: "State 2 — They have the puck" -> "Stick in the lane, body between man
 * and net". Drawn in YOUR OWN end: the net on the right is yours. Four glyphs, no
 * routes — the section describes a frozen body-position problem, not a movement,
 * and a route here would be authored.
 *
 * The opposition are given role letters rather than F1/F2, deliberately. This
 * document states twice, with emphasis, that "F1, F2 and F3 are roles defined by
 * order of arrival, not positions"; reusing those letters for opposition players
 * in its own diagrams would teach the inference the prose kills.
 * ------------------------------------------------------------------------- */

// The puck carrier is on the half-wall because that is the position this document
// names when it needs one: "the puck is on the opposite half-wall (the boards area
// roughly level with the faceoff dot)".
const D1_PUCK = 'half-wall:right';                       // (69, 38.5)
// "Your man" in the low slot — the glossary's layer "from the dots down toward the
// goalmouth, outside the crease". At (74,-10) he is outside the left faceoff
// circle, so he reads as low slot rather than as a man in the circle.
const D1_MAN = { at: 'slot', dx: -2, dy: -10 };          // (74, -10)
// You, on the goal side of him. This sits 7.6 ft from your man and 8.6 ft from your
// own goaltender (glyphs need ~6.5 ft of clearance not to touch — the first render
// had you drawn on top of your own goalie), and 2.5 ft off the straight line from
// your man to the goalmouth, which is what "between your man and your own net"
// means. It is also ~7 ft off the passing lane, and that gap is the whole point of
// the picture: the body and the blade are not in the same place, and only a stick
// joins them. Well outside the crease (which really begins at x=83).
const D1_YOU = { at: 'net-front', dx: -3, dy: -7 };      // (81, -7)

const stickLaneBodyNet = {
  id: 'stick-in-lane-body-net-side',
  title: 'Stick in the lane, body goal side',
  owner: 'content/hockey-iq/playing_without_the_puck.md',
  half: true,
  // W642 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,

  // ⚠️ SHORTENED to the owner's 25-50 word target, 15 September 2026. KEPT: the
  // no-stick-symbol disclosure (this module's header requires it — the picture
  // cannot draw the blade that does half the job) and the SCOPE on the priority
  // ("in the defensive zone"), without which "net-side wins" becomes a law of
  // hockey. CUT: the reason behind that priority (a completed pass twenty feet out
  // is survivable, a man alone at the goalmouth is not) — the owner's prose carries
  // it — and the "relationship, not a spot" gloss, compressed to "one instant".
  caption:
    'Your own end, your net at the right: an opponent has the puck on the half-wall, and the ' +
    'shaded band is the passing lane to the player you are covering. ' +
    'Your body is not in it — you are on the goal side of them, between them and your net. ' +
    'Blade in the lane and body net-side are two tools, not one; this notation has no stick ' +
    'symbol, so only the body is drawn. ' +
    'Read it as one instant, not a spot on the ice. Where you cannot do both, net-side wins in ' +
    'the defensive zone.',

  describe:
    'One end zone, the net at the right, defended by your own goalie in the crease. Two ' +
    'opposition players: one with the puck on the right half-wall, level with the faceoff dot, ' +
    'and one in the low slot, the player you are covering. You are drawn as a defender roughly ' +
    'eight feet from them, on the goal side, between them and the net, and about eight feet clear ' +
    'of the shaded band. The shaded band runs from the puck down to the player in the low slot and ' +
    'is labelled "the lane". No routes are drawn: nobody moves in this picture. Sticks are not ' +
    'drawn, because the notation has no symbol for one.',

  // The lane, as a narrow band from the puck to your man. It stops a few feet short
  // of both glyphs so it reads as the space between them rather than as something
  // attached to either. Corners are perpendicular offsets from the two named
  // positions the band runs between; the label is short on purpose, because a zone
  // label is drawn at the polygon's centroid with no collision handling and a long
  // one runs out across the glyphs.
  zones: [
    {
      points: [
        { at: 'half-wall:right', dx: 2.45, dy: -3.75 }, // (71.45, 34.75)
        { at: 'slot', dx: 0, dy: -5.75 },               // (76, -5.75)
        { at: 'slot', dx: -4.95, dy: -6.3 },            // (71.05, -6.3)
        { at: 'half-wall:right', dx: -1.55, dy: -4.2 }, // (67.45, 34.3)
      ],
      label: 'the lane',
    },
  ],

  players: [
    { id: 'G', pos: 'G', at: 'crease' },
    { id: 'P', team: 'opp', pos: 'F', at: D1_PUCK, label: 'the puck carrier' },
    // SG165 labelHint: under M, clear of the faceoff dot. W642: [2.5, -10.8] laid the
    // floored words across the dot; [0, -9] sits them between M and the dot, clear of both.
    { id: 'M', team: 'opp', pos: 'F', at: D1_MAN,  label: 'your man', labelHint: [0, -9] },
    // A triangle, because this document's own by-position table gives the
    // defenceman "net-front coverage, stick in the lane" as his off-puck job.
    { id: 'D', pos: 'D', at: D1_YOU, label: 'you, net-side' },
  ],

  puck: { at: 'half-wall:right', dx: -3.5, dy: -3 },
};

/* ------------------------------------------------------------------------- *
 * 2 — A loose puck in your own corner: who goes.
 *
 * Section: "State 3 — The puck is loose" -> "Who goes", the own-zone sentence:
 * "In your own zone, under a low zone collapse, the loose puck in the corner is
 * taken by whoever is closest with one teammate immediately supporting on the
 * boards side and one covering the net front — never two."
 *
 * The frozen shape IS the lesson here: three jobs, three places, and no fourth
 * player. Only one route is drawn — the closest player going — because the other
 * two jobs are positions, not movements.
 *
 * No opposition player is drawn. The section places none in this sentence, and the
 * one thing that could sensibly be added — a second player racing the same puck to
 * the same wall — is the exact picture this corpus must not draw casually: the
 * document hands the whole of how-you-arrive to Body Contact and Battles §6/§10.
 *
 * ⚠️  THIS COMMENT USED TO QUOTE THE DOCUMENT AS CALLING A PUCK RACE TO THE WALL
 * "the single most dangerous moment in hockey". IT DOES NOT, AND A GREP FOR THAT
 * STRING ACROSS content/ RETURNS ZERO. The claim was retracted; the owner now says
 * the opposite at playing_without_the_puck.md:291 -- it ranks the HABIT, not the
 * moment, and "nothing in the safety material held for this corpus ranks game
 * situations by danger". Corrected 2 September 2026, found by a retraction census.
 *
 * The REASONING above survives the retraction and is why this note stays: a second
 * player racing the same puck to the same wall is a picture that fixes the target's
 * facing, and this corpus does not draw that casually. It does not need a
 * superlative to justify it, and the superlative was the part that was wrong.
 * ------------------------------------------------------------------------- */

const D2_PUCK = { at: 'corner:right', dx: 0, dy: 1 };        // (82, 35)
// Eighteen and a half feet below the boards-side support (half-wall:right, y 38.5
// — site/src/data/rink.json), because at nine the two circles read as one stacked
// blob rather than as two players with two different jobs. This said thirteen,
// which was the gap while half-wall.y was 33; the clearance argument survives the
// correction, since the separation grew rather than shrank.
const D2_GOER = { at: 'faceoff-dot:right', dx: 0, dy: -2 };  // (69, 20)
// Finishes about five feet short of the puck. It does not finish on the puck and it
// does not reach the boards: what happens in the last five feet is the other
// document's subject, and this one says so in its own words.
const D2_GOER_TO = { at: 'corner:right', dx: -4, dy: -3 };   // (78, 31)

const loosePuckWhoGoes = {
  id: 'loose-puck-who-goes',
  title: 'Who goes to a loose puck',
  owner: 'content/hockey-iq/playing_without_the_puck.md',
  half: true,
  // W642 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,

  // ⚠️ DELIBERATELY OVER THE 25-50 WORD TARGET. Cut from 319 words to about 215 on
  // 15 September 2026, and everything cut was outside the warning: the reason two
  // arrivals leave nobody available, "how you arrive into one is a whole subject of
  // its own" (the arrow stopping five feet short already says it), and the long form
  // of the letters-are-roles note.
  // ⚠️ THE SAFETY UNIT IS ABOUT 118 OF THE REMAINING WORDS AND HAS FOUR PARTS THAT
  // MUST TRAVEL TOGETHER: the two postures stated as two different dangers, the USA
  // Hockey attribution on each, "neither depends on the angle you arrive at" (which
  // is what stops the angling instruction being heard as the whole answer), and the
  // instruction itself. If this caption must reach 50 words, that unit has to be
  // routed into §"State 3 — The puck is loose" FIRST. It may not simply be deleted.
  // ⚠️ TRIMMED 24 October 2026 (SG72), all outside the safety unit. Cut, each voiced in the
  // host's preceding chunk (016, "Who goes" and its facts block): "who goes is a coaching
  // choice, and the worst version is not knowing" (016: "this is a coaching choice, and the
  // worst version is not knowing … Find out which of these your team plays"), and the
  // letters-are-roles note (016: "roles defined by order of arrival, not by position").
  // The arrow note was a picture note. The safety unit is unchanged except that the two
  // hit-from-behind sentences are joined; the quotation and its addressee are kept.
  // ⚠️ SG209, 8 November 2026: trimmed 1,052 -> 805, and THE ⚠️ UNIT CHANGED. Cut from inside it:
  // the posture instruction "Go in on an angle rather than straight at the wall, get your skates
  // parallel to it, take the contact on your forearm and hip — and SHOULDER_NOT_THE_SURFACE —
  // head up and chin off your chest." The single host, playing_without_the_puck.md:320, voices
  // it twice beside the marker (render of 8 Nov 2026):
  //   - :329-:331, the facts block of "Then how you arrive", chunk 017, THE CAPTION'S OWN CHUNK,
  //     a few lines after it: "Come to the wall on an angle, feet apart and knees bent, skates
  //     parallel to it before contact, forearm and hip to the wall — not the point of your
  //     shoulder, nor the whole shoulder if you can help it" / "Head up, chin off your chest" /
  //     "Never — Turn your back to anyone coming at you, and never duck".
  //   - :339, the ⚠️ paragraph "So arrive the safe way round", chunk 018, the next chunk, voiced
  //     "Important." — the same tier as this caption — with the shoulder clause in full.
  // This is the routing the note above asks for: the instruction now lives in §"State 3"'s own
  // subsection, so the caption no longer has to carry it. KEPT VERBATIM: the two dangers with
  // their USA Hockey attributions (the hit-from-behind quotation is voiced nowhere near the
  // marker), "Neither warning depends on the angle you arrive at" (it now pre-empts the facts
  // block's angling line rather than the caption's), and the closing absolutes. The glyph
  // stays on "Two postures carry two different dangers", so the spoken "Important." is kept.
  // W369, 16 November 2026: the glyph MOVED to the closing instruction, "Never turn your back
  // to anyone coming at you, and never duck." A caption's amber runs from its glyph to its end,
  // so on the old placement the whole 511-char danger unit was amber and filled 62% of a 400px
  // window. No word changed; the caption still carries one glyph, so "Important." is kept.
  // SHOULDER_NOT_THE_SURFACE is no longer imported here (its only use in this file).
  caption:
    'A loose puck in your own corner, your net at the right, drawn under a low zone collapse: ' +
    'the closest player goes hard to it, one teammate supports on the boards side, one covers ' +
    'the net front, and nobody else joins. Find out which coverage your team plays. ' +
    'The other two skaters are not drawn. ' +
    // ✂️ Caption wave, 20 Nov 2026 (805 -> 772 chars). CUT from the chin limb "with the boards or
    // the goal post" (", on head-on contact" restored after review, so the caption alone does not
    // tie the injuries to the chin posture alone): the single host voices that clause in the
    // caption's own chunk, a few lines after the marker ("Then how you arrive": "head-down,
    // head-on contact with the boards or a goal post, even at walking speed") and again in the
    // ⚠️ "So arrive the safe way round" passage. The four-part safety unit is otherwise word for
    // word: both dangers, both USA Hockey attributions, the quotation and its addressee, "Neither
    // warning depends on the angle", and the closing absolutes.
    'Two postures carry two different dangers. A chin dropped to the chest is ' +
    'the one USA Hockey ties to almost all on-ice cervical spine injuries, on head-on contact. ' +
    // ⚠️ QUOTED, AND THE ADDRESSEE NAMED. sources/ibc.txt:1570 sits under §5 Checking From
    // Behind and is addressed to the player delivering the check; the caption carried its
    // wording with the word order shuffled and no quotation marks, which is invisible to
    // check_quote_drift.py. The source's own "Even a light hit" carries the not-only-fast-hits
    // point that the old trailing "even when the hit is light" was carrying by paraphrase.
    'A back turned to anyone coming at you makes the ' +
    'contact a hit from behind, and USA Hockey warns the checker delivering one: "Even a light ' +
    'hit from behind could inflict a severe head or neck injury." Neither warning depends on the ' +
    'angle you arrive at. ' +
    '⚠️ Never turn your back to anyone coming at you, and never duck.',

  describe:
    'Your own end zone, the net at the right, your goalie in the crease. A loose puck sits ' +
    'in the right corner with no player on it. Three of your players: one starting near the ' +
    'faceoff dot with an arrow into the corner that stops about five feet short of the puck; one ' +
    'holding the right half-wall as boards-side support; and one defender in front of the net, ' +
    'outside the crease. No opposition player is drawn, and neither are your other two skaters.',

  players: [
    // Off-centre toward the near post, with the puck loose in that corner — and
    // because at dx 2 the glyph was drawn inside the goal frame, and at y 0 it
    // merged with the net-front defender it sits seven feet from.
    { id: 'G', pos: 'G', at: { at: 'crease', dy: 2.5 } },
    { id: 'F', pos: 'F', at: D2_GOER, label: 'goes hard' },
    // labelHint: to the left along the boards, clear of the faceoff circle. The half-wall
    // spot sits 1.5 ft outside the top of the circle, so every slot below or below-left drew a
    // leader running beside the arc (the earlier [-13.5, -9] lay within about 1.2 ft of it).
    // W642: at the floored size the one-line [-18.5, -1] was refused, and the one-line slot
    // that still fits runs its first word onto the blue line; two lines ("boards-side" over
    // "support") on a short leader up to the glyph sit between the blue line and the circle.
    { id: 'F', pos: 'F', at: 'half-wall:right', label: 'boards-side support', labelHint: [-20, -4], labelWrap: true },
    // Triangle at the net front: this document's by-position table gives net-front
    // coverage to the defenceman, and the glossary's standard coverage puts the
    // weak-side defenceman there. Three and a half feet off the net-front node and
    // outside the crease (x=83 in the real dimensions), on the weak side — the
    // glossary is strict that the net front and the slot are two different layers
    // with two different owners, so he does not drift out into the slot.
    { id: 'D', pos: 'D', at: { at: 'net-front', dx: -3, dy: -4.5 }, label: 'the net front' },
  ],

  routes: [
    { from: D2_GOER, to: D2_GOER_TO, kind: 'skate' },
  ],

  puck: D2_PUCK,
};

/* ------------------------------------------------------------------------- *
 * 3 — Unmarked is not the same as available.
 *
 * Section: "Getting open: the mechanics of separating from a check" -> "Unmarked
 * is not the same as available", requirement three: "You are ten feet from anyone,
 * waving, and there is a defenceman's stick lying flat across the only line between
 * you and the puck. You are unmarked and unavailable."
 *
 * The mirror image of diagram 1, on purpose: there it is your blade in their lane,
 * here it is their blade in yours. Same drawing constraint, same honesty in the
 * caption — the body is where the body is, and the reach is not drawn.
 *
 * NO ROUTE for the three-or-four-foot adjustment the section prescribes. At rink
 * scale a four-foot sidestep by a receiver thirty feet from the carrier swings the
 * lane past the blocking stick by about two feet, so the "before" and "after" bands
 * lie on top of one another and the picture would show one blob and claim two
 * lanes. The caption carries the fix in the section's own words instead.
 * ------------------------------------------------------------------------- */

const D3_CARRIER = 'half-wall:right';        // (69, 38.5)
const D3_RECEIVER = 'high-slot';             // (69, 0) — dots to the top of the circles
// Exactly ten feet from the receiver — the section's own figure, "you are ten feet
// from anyone, waving" — and six feet off the lane, near enough for a stick lying
// flat to reach into it. Kept low enough that the zone's centre label, which the
// renderer draws at the polygon's centroid with no collision handling, does not
// land on the triangle.
const D3_BLOCKER = { at: 'high-slot', dx: -6, dy: 8 };   // (63, 8)

const unmarkedNotAvailable = {
  id: 'unmarked-but-unavailable',
  title: 'Unmarked but not available',
  owner: 'content/hockey-iq/playing_without_the_puck.md',
  half: true,
  // W642 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,

  caption:
    'The attacking zone, a teammate carrying the puck on the half-wall and you alone in the ' +
    'high slot: the nearest defender is a good ten feet away, and you are still not available. ' +
    'The shaded band is the only line the puck can travel to your blade, and a defenceman has ' +
    'laid their stick flat across it — the requirement your own position cannot tell you about. ' +
    'The stick is not drawn; this notation has no symbol for one. ' +
    'The fix is three or four feet sideways until the angle opens, a change too small to draw ' +
    'as a second band.',

  describe:
    'The attacking end zone, the opposition net at the right. Your teammate has the puck on the ' +
    'half-wall at the top of the picture. You stand in the high slot, level with the faceoff dots, with nobody ' +
    'marking you. A shaded band runs straight down the ice between the two of you: it is the ' +
    'passing lane. An opposition defenceman stands about six feet to one side of it and about ' +
    'ten feet from you; their stick, which is not drawn, is what lies across the lane. No routes ' +
    'are drawn.',

  zones: [
    {
      points: [
        { at: 'half-wall:right', dx: 1.8, dy: -4 },   // (70.8, 34.5)
        { at: 'high-slot', dx: 2.4, dy: 3.5 },        // (71.4, 3.5)
        { at: 'high-slot', dx: -2.4, dy: 3.5 },       // (66.6, 3.5)
        { at: 'half-wall:right', dx: -1.8, dy: -4 },  // (67.2, 34.5)
      ],
      // Deliberately unlabelled, unlike the same band in the first diagram. A zone
      // label is drawn at the polygon's centroid and is invisible to the label
      // placer, so it cannot be moved and nothing gets moved out of its way: with
      // "the lane" written here, the blocker's own label was placed straight
      // through it. The band is named by the blocker's label and by the caption.
    },
  ],

  players: [
    { id: 'P', pos: 'F', at: D3_CARRIER, label: 'the carrier' },
    // labelHint (W403): low and to his left. The slot under him laid the words along the
    // top of the lower faceoff circle. W642: [-20, -5.5] was refused at the floored size and
    // the fallback ran the words along that arc and a red line; [-21.5, -7.5] is the same slot.
    { id: 'R', pos: 'F', at: D3_RECEIVER, label: 'unmarked, unavailable', labelHint: [-21.5, -7.5] },
    // "a defenceman's stick lying flat across the only line" — the section's word,
    // so a triangle.
    // labelHint: moves this label off a neighbour's label, where the two stacked and read
    // as one player's two-line label (label audit, 27 Oct 2026). W642: [-15, 6] was refused at
    // the floored size and the fallback stacked it under "the carrier" again; [-14, 6.5].
    { id: 'D', team: 'opp', pos: 'D', at: D3_BLOCKER, label: 'stick flat in the lane', labelHint: [-14, 6.5] },
  ],

  puck: { at: 'half-wall:right', dx: -3.5, dy: -3 },
};

/* ------------------------------------------------------------------------- *
 * 4 — Screening the goaltender: the sightline.
 *
 * Section: "Occupying defenders: the work nobody claps for" -> "Screen the goalie".
 *
 * THE RULE. This diagram sits next to goaltender interference, and a picture is the
 * most absolute-looking thing on a page. So: the caption states the constraint in
 * the document's own terms and names the rule the document cites, and it says in
 * terms that the picture does not and cannot establish that any drawn position is
 * legal. The section's own conclusion — "staying out of the blue paint is
 * necessary, not sufficient", because Rule 69.1 turns on impairment "either by his
 * positioning or by contact" — is why the caption cannot simply say "outside the
 * crease, therefore legal".
 *
 * No shot is drawn. The screen stands on the puck-to-goalie line by construction,
 * so a shot route would run straight through the screener's glyph and terminate in
 * the crease, both of which this project forbids. The wedge carries it.
 * ------------------------------------------------------------------------- */

// The puck at the top point (the attackers' LEFT point — `point:right` is a mirrored
// key, see site/scripts/lib/rink.mjs). Everything else in the picture is derived from the
// straight line between it and the middle of the goal, because that line is what
// the section means by "the sightline between the puck and the goalie".
const D4_POINT = 'point:right';                        // (25, 20)
// On that line, five feet in front of the crease's real front edge (x=83) and well
// clear of the crease as drawn. "Keep both feet outside the crease."
const D4_SCREEN = { at: 'slot', dx: 2, dy: 3.4 };      // (78, 3.4)
// The goaltender on his angle, i.e. on the same line — not parked on the centre of
// the goal line while the puck sits out at the point.
const D4_GOALIE = { at: 'crease', dy: 1 };             // (86, 1)

const screenSightline = {
  id: 'screen-the-goalie-sightline',
  title: 'Screening the goalie’s sightline',
  owner: 'content/hockey-iq/playing_without_the_puck.md',
  half: true,
  // W642 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,

  caption:
    // SHORTENED 22 October 2026 (1,931 chars; owner: shorter is better). Host trace, rendered with
    // md_to_speech for all three hosts (playing_without_the_puck.md "To screen properly",
    // rules_primer.md "Screening is legal outside the crease", body_contact_and_battles.md "Where
    // you may stand when you screen"):
    //  - DROPPED: TABLES_ALLOW_OUTSIDE (the Table 14 / 5E citation) and CREASE_LINE_IS_THE_CREASE
    //    (which books count the red line as crease, and the IIHF answering both ways). Every host
    //    voices both within two or three chunks before the caption. The instruction they lead to,
    //    "off its red line", stays. The constants are untouched and still used elsewhere.
    //  - SHORTENED: the verbatim NHL 69.1 quotation and the "disallowing sentence names the
    //    crease" working. Kept as one sentence carrying BOTH halves — the permissive "normally
    //    legal" and the 69.1 positioning-or-contact limb — because the owner host voices the
    //    positioning limb five chunks back, and dropping either half alone would teach the rule
    //    as stricter or looser than it is. Wording matches body_contact_and_battles.md's facts
    //    line; nhl_rules_layout.txt 69.1 re-read this session: "either by his positioning or by
    //    contact, impairs the goalkeeper's ability to move freely within his crease or defend
    //    his goal".
    //  - KEPT: what the picture shows, the instruction, that the picture cannot show what is
    //    legal, and the head-first limb (rules_primer.md does not voice it at all).
    //  - "Not drawn: keep your stick on the ice" became "Keep your stick on the ice too": the
    //    negation sat on the colon and could carry onto the instruction when voiced.
    // ⚠️ FULL STOP AFTER "not where the puck is going": a negation sitting on a colon or comma
    // can carry onto the next clause when voiced. (The "not a place to stand" and "cannot show
    // what is legal" sentences this note once named were cut in W469.)
    // ✂️ W469 (18 November 2026), 183 -> 149 words, 150 whitespace tokens with the glyph (counted by importing the module in node).
    // Three hosts, rendered 18 Nov: playing_without_the_puck.md chunk 045 (043/044 before it voice
    // the stick-on-the-ice, move-late, off-the-red-line and head-first limbs), rules_primer.md
    // chunk 101 (099/100 voice the full Rule 69 legality and "off the red line"),
    // body_contact_and_battles.md chunk 116 (113/114 voice the same Rule 69 facts and 115 the red
    // line). CUT: the opening "One instance of a relationship, not a place to stand." -- the
    // caption now leads with what the picture teaches (the wedge is the sightline) and "The wedge
    // swings as the puck moves" carries the not-a-spot point; "The picture cannot show what is
    // legal." -- the next sentence states the legal position outright. SHORTENED, same claims:
    // the stick/tip/rebound limb, and the paint/red-line instruction. KEPT WHOLE: the Rule 69
    // sentence and its citation (the owner host voices the positioning limb only five chunks
    // back), and both head-first sentences (rules_primer.md voices neither).
    // W472 (18 Nov 2026): "the right point" -> "the point". The D stands at the TOP point; attacking
    // the net at the right, that is the shooter's own LEFT. The host prose names no side.
    'The shaded wedge is the sightline between the puck at the point and the goalie, with ' +
    'the screen inside it, outside the crease. The wedge swings as the puck moves: stand ' +
    'where the goalie’s eyes are, not where the puck is going. ' +
    'Keep your stick on the ice for tips and rebounds, and move late. ' +
    'Outside the crease and touching nobody, a screen is normally ' +
    'legal, but contact, a position that stops the goalie moving freely in their crease, or a ' +
    'screen held inside it, can still cost the goal (NHL and IIHF 69.1 and 69.3). So stay off the ' +
    'paint and its red line, and touch nobody. ' +
    // ✂️ W459 (18 November 2026), 185 -> 183 words. Three hosts (render 18 Nov, after the
    // cut: playing_without_the_puck.md chunk 044, rules_primer.md chunk 101,
    // body_contact_and_battles.md chunk 116). CUT: 'Here "screen" means the goalie's sightline and
    // nothing else.' A vocabulary note a player does nothing with in a section that is about the
    // goalie's sightline; it guards the traffic/screen distinction, which the owner states in its
    // facts (chunk 031) and "A word about the word" (chunk 035), and neither other host uses
    // "screen" of skaters. MOVED, no word changed: the walking-speed mechanism now comes BEFORE the
    // glyph, so the amber is the instruction alone and the caption still ENDS on it. NOT CUT, though
    // the owner voices all of it in chunk 043 directly before: rules_primer.md voices neither the
    // stick-on-the-ice / tip limb nor the head-first limb anywhere near chunk 101, and
    // body_contact_and_battles.md voices the head-first limb only five chunks back (111).
    'A head-down, head-first hit on a goal post is the same injury as one on the boards, and can ' +
    'happen at walking speed. ' +
    // ⚠️ W459 RULES REVIEW, AND ITS FIX WAS ITSELF WRONG. A rules review flagged this sentence
    // as omitting 69.1's "or defend his goal" limb, and "or defending their goal" was added. That
    // over-forbade a legal screen: NHL, IIHF and PWHL Table 14 Situations 5C and 5E ALLOW the goal
    // for a screen outside the crease that impairs the goalie, and the books apply the defend limb
    // only to an attacker inside the crease (5B and 5D; 69.3's significant-position paragraph).
    // The reviewer withdrew the finding. The sentence now names three costs -- contact, a position
    // that stops the goalie moving freely in their crease, or a screen held inside the crease --
    // and cites 69.1 and 69.3. Do not add the defend limb to the outside-the-crease case.
    // SAFETY. Owner's own wording, the "Never:" fact in
    // content/hockey-iq/playing_without_the_puck.md § "Screening the goaltender". LAST.
    // ⚠️ THE FULL STOP AFTER "never duck" IS LOAD-BEARING AND MUST NOT BECOME AN EM DASH.
    // An em dash here lets the negation carry across, and a listener hears "never keep your
    // head up, never keep your chin off your chest" — the cervical-flexion mechanism taught as
    // the instruction.
    '⚠️ Never meet a goal post head first, and never duck. Head up, chin off your chest instead.',

  describe:
    'The attacking end zone, the opposition net at the right with its goalie in the crease, ' +
    'positioned on their angle. One of your players stands at the point at the top of the picture, with the puck. A ' +
    'narrow shaded wedge, labelled "the sightline", runs from the puck down to the goalie, ' +
    'widening as it goes. A second player of yours stands inside that wedge about eight feet in ' +
    'front of the goalie and clear of the crease. No routes are drawn: no shot, and no ' +
    'movement.',

  zones: [
    {
      points: [
        { at: 'point:right', dx: 0.5, dy: 1.5 },   // (25.5, 21.5)
        { at: 'crease', dx: -1, dy: 4.5 },         // (85, 4.5)
        { at: 'crease', dx: -1, dy: -2.5 },        // (85, -2.5)
        { at: 'point:right', dx: -0.5, dy: -1.5 }, // (24.5, 18.5)
      ],
      label: 'the sightline',
    },
  ],

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: D4_GOALIE },
    // A triangle at the point: this document's by-position table gives the
    // defenceman the offensive blue line. Which of your players holds the puck
    // there is not the section's subject, and the caption does not make it one.
    { id: 'D', pos: 'D', at: D4_POINT },
    // labelHint (W642): level with S on its left, no leader. The placer's slot under S sat
    // nearer the goaltender than S at the floored size.
    { id: 'S', pos: 'F', at: D4_SCREEN, label: 'the screen', labelHint: [-15, -2] },
  ],

  puck: { at: 'point:right', dx: 3, dy: -1.5 },
};

/* ------------------------------------------------------------------------- *
 * 5 — Width, and the middle lane it creates.
 *
 * Section: "Occupying defenders: the work nobody claps for" -> "Stretch the defence
 * for width", second bullet: "On a rush, a wide forward forces the defenceman to
 * respect the outside lane, which widens the gap between them and their partner —
 * and the gap between defencemen is where the middle drive goes."
 *
 * Drawn as a three-on-two entry because that is the shape the sentence describes,
 * and because it puts the document's thesis on one page: the two players who never
 * touch the puck are the reason the lane exists.
 *
 * OFFSIDE. The puck is already across the blue line, carried in, and both wingers
 * are drawn behind it. The first version put the wingers on twelve-foot routes
 * finishing inside the zone while the puck was still eleven feet outside it, which
 * — read as one instant, which is how a reader reads a diagram — is a picture of an
 * offside.
 *
 * No zone polygon. The gap is the space between the two defenders, and a shaded
 * rectangle there would have its label drawn at its centroid — directly on top of
 * the carry route running through it.
 * ------------------------------------------------------------------------- */

const D5_CARRIER = { at: 'blue-line', dx: 5 };                    // (30, 0)
// Eighteen feet, which is two wavelengths of the key's "skating with control of the
// puck" wave. At sixteen it rendered as a squiggle rather than as a notation.
const D5_CARRY_TO = { at: 'blue-line', dx: 23 };                  // (48, 0)
// ASSUME neutral-dot.x = 20 (site/src/data/rink.json). These four carried (27, 34),
// (39, 34), (27, -34), (39, -34), which were resolved when neutral-dot.x was 30 —
// the value rink.json's own $comment records as wrong, because it disagreed with
// the derived faceoff.neutral_dot_x and put anything anchored here 10 ft from the
// dot the same picture drew. The glyphs moved with the table; the notes did not.
const D5_WIDE_R = { at: 'neutral-dot:right', dx: -3, dy: 12 };    // (17, 34)
const D5_WIDE_R_TO = { at: 'neutral-dot:right', dx: 9, dy: 12 };  // (29, 34)
const D5_WIDE_L = { at: 'neutral-dot:left', dx: -3, dy: -12 };    // (17, -34)
const D5_WIDE_L_TO = { at: 'neutral-dot:left', dx: 9, dy: -12 };  // (29, -34)

const widthMakesTheMiddle = {
  id: 'width-makes-the-middle-lane',
  title: 'Width and the middle lane',
  owner: 'content/hockey-iq/playing_without_the_puck.md',
  half: true,
  // W642 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,

  // CUT, and it was the hardest call here: "if both wingers drift inside to look busy,
  // the defence compresses and the gap closes" — the alternative the picture cannot
  // draw. The owner's own bullet states it, and it is a comparison rather than a
  // scope, a hedge or a warning. The coaching-choice hedge about settled-zone width,
  // with BOTH of its named alternatives, is 40 of the remaining words and stays whole.
  caption:
    'A three-on-two just inside the attacking blue line, drawn for what the two players without ' +
    'the puck are doing: each winger holds their width near the boards, which keeps a defenceman ' +
    'out on each side, and the middle drive goes through the gap that opens between them. ' +
    'Neither wide forward touches the puck on this rush, and their width is what made that lane ' +
    'exist. ' +
    'How much width a team wants once the puck is settled in the offensive zone is a coaching ' +
    'choice, so ask — some coaches want the far winger high and wide against the counter-attack, ' +
    'others want them crashing the back post on every shot. This is one instant of a rush, not ' +
    'a system.',

  describe:
    'The attacking half of the sheet, the opposition net and goalie at the right. Three of ' +
    'your forwards have just crossed the blue line: one carrying the puck up the middle with a ' +
    'route driving further into the zone, and one on each side near the boards, each behind the ' +
    'puck and each with a short route straight up the wall that keeps their width. Two opposition ' +
    'defenders are drawn ahead of them, one on each side, held out toward their wingers, with a ' +
    'wide gap between them that the middle carrier is driving into. Your defencemen are not ' +
    'drawn.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: 'crease' },
    // labelHint (W642): two lines under the carrier and a little up-ice, so neither line
    // reaches back onto the blue line he has just crossed.
    { id: 'F', pos: 'F', at: D5_CARRIER, label: 'drives the middle', labelHint: [5, -9], labelWrap: true },
    // labelHints: tight to each winger on the middle side, no leader; the placer's own slots
    // put a neutral-zone dot inside the words (faceoff-dot census, 27 Oct 2026). W642: at the
    // floored size the words are about as wide as the 25 ft between the red and blue lines,
    // so they are centred between the two lines (x 12.5) rather than under the winger.
    { id: 'F', pos: 'F', at: D5_WIDE_R, label: 'holds width', labelHint: [-4.5, -6.5] },
    { id: 'F', pos: 'F', at: D5_WIDE_L, label: 'holds width', labelHint: [-4.5, 6.5] },
    // Twenty-one feet inside their wingers, twenty-six feet apart. Wide enough that
    // the middle lane is visibly the widest thing on the picture, which is the
    // section's claim, and not so wide that the pair has abandoned the middle
    // altogether, which would be a picture of two badly positioned defencemen.
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'top-of-circle:right', dx: -2, dy: -9 }, label: 'held wide' },
    { id: 'D', team: 'opp', pos: 'D', at: { at: 'top-of-circle:left', dx: -2, dy: 9 },   label: 'held wide' },
  ],

  // Not numbered: these are simultaneous, and badges would assert an order the
  // section does not give.
  routes: [
    { from: D5_CARRIER, to: D5_CARRY_TO, kind: 'carry' },
    { from: D5_WIDE_R, to: D5_WIDE_R_TO, kind: 'skate' },
    { from: D5_WIDE_L, to: D5_WIDE_L_TO, kind: 'skate' },
  ],

  puck: { at: 'blue-line', dx: 7, dy: -2.5 },
};

/* ------------------------------------------------------------------------- *
 * 6 and 7 — Drive the net, before and after.
 *
 * Section: "Occupying defenders: the work nobody claps for" -> "Drive the net".
 *
 * THIS FILE PREVIOUSLY RECORDED THIS AS UNDRAWABLE, and the note is left below in
 * its corrected form rather than deleted, because the reasoning is worth keeping.
 * Both objections it raised were objections to a SINGLE FRAME — that one frame
 * either aims the driver's arrow at the defenceman it is meant to be pulling, or
 * shades an "open" high slot that still contains the man who has not left it — and
 * a pair dissolves both. Frame one: the driver going, the defenceman still high and
 * standing in the high slot, and no shading, because the ice is not open yet.
 * Frame two: the defenceman bent low, the high slot shaded and empty, and a
 * teammate arriving into it. The deferral was right about one frame and wrong about
 * two, and leaving the note standing beside the drawing would have been a comment
 * saying this cannot be done next to the thing being done.
 *
 * A BEFORE AND AFTER, and the captions say so. This is the opposite case from the
 * alternatives pairs elsewhere in the corpus: these two frames really are a beat
 * apart, and reading them as two options would destroy the claim, which is causal —
 * the drive is what bends the defence.
 *
 * SAFETY. The driver's route stops more than twenty feet short of the goalmouth and its
 * terminal tangent is more than ninety degrees off the bearing to the defenceman it
 * is pulling, so nothing here is a contact picture. What happens in the last few
 * feet of a genuine net drive is body contact in front of a goaltender, which this
 * section does not teach and this diagram does not show.
 *
 * NO PUCK. The section places it nowhere — its whole subject is the player who does
 * not have it — and the two things it says the drive opens are the high slot and
 * the point, so a carrier drawn in either would fill the space the picture exists
 * to show. Nor is the third of the drive's three effects drawn: "a rebound and
 * deflection threat, which changes the goalie's depth and attention" is not
 * spatial. Both are said rather than left as silent omissions: the missing puck in the
 * captions, the third effect (since W459, 18 November 2026) in the host prose and facts
 * directly above the pair, in the chunk before it.
 * ------------------------------------------------------------------------- */

// The defenceman the drive is pulling. Frame one: standing in the high slot, which
// is why the high slot is not shaded there. Frame two: bent low, on the line
// between the driver and his own goalmouth, nine feet clear of the driver and
// eleven of his own goaltender — at five feet from the goaltender, which is where
// he first went, the two triangles were drawn on top of each other.
const D6_D_HIGH = { at: 'high-slot', dx: -2, dy: 4 };        // (67, 4)
const D6_D_LOW = { at: 'slot', dx: 2, dy: 9 };               // (78, 9)
// The driver. Starts wide at the top of the strong-side circle and finishes short
// of the net front and off the line between the defenceman and his own goal.
const D6_DRIVE_FROM = { at: 'top-of-circle:right', dx: -4, dy: 2 };  // (50, 24)
const D6_DRIVE_TO = { at: 'net-front', dx: -13, dy: 14 };           // (71, 14)
// The late man. Frame one at the far point, frame two halfway down and still
// outside the high slot, so that in frame two the shaded region contains nobody.
const D6_LATE_START = { at: 'point:left', dx: 6, dy: 6 };    // (31, -14)
const D6_LATE_MID = { at: 'point:left', dx: 20, dy: 8 };     // (45, -12)
const D6_LATE_TO = { at: 'high-slot', dx: -6, dy: -5 };      // (63, -5)

// "the high slot (dots to the top of the circles)" — the section's own
// parenthesis, and the glossary's own polygon in rink_map_and_glossary.mjs, which
// owns the definition: the four named positions with the circle radius taken off
// the sides, so the band is the ice BETWEEN the circles rather than a rectangle
// laid across them.
//
// ⚠️ This comment used to end "(positions.mjs shades the full 44-foot-wide
// rectangle instead. The two disagree, the owner is the glossary, and that is a
// finding about positions.mjs rather than something to copy here.)" That finding
// is CLOSED — positions.mjs now builds the same polygon and renders byte-identical
// SVG to the glossary's own. It is recorded here rather than deleted because of
// how it was closed: the finding sat in this file, correct and unactioned, while
// positions.mjs was edited in the same round, and it was found by a reviewer
// comparing polygons rather than by anything mechanical. check_geometry.py
// validates named POINTS and check-arrivals.mjs never reads `zones` at all, so a
// zone drawn 3.14x its definition passes every gate this project has.
//
// ⚠️ A finding written into a neighbouring file's comments is not a finding
// actioned. If you record one here again, open a plan row for it too.
const CIRCLE_RADIUS = 15;
const HIGH_SLOT = {
  points: [
    { at: 'top-of-circle:right', dy: -CIRCLE_RADIUS },
    { at: 'faceoff-dot:right', dy: -CIRCLE_RADIUS },
    { at: 'faceoff-dot:left', dy: CIRCLE_RADIUS },
    { at: 'top-of-circle:left', dy: CIRCLE_RADIUS },
  ],
  label: 'the high slot',
};

const driveTheNetBefore = {
  id: 'drive-the-net-before',
  title: 'Driving the net, first frame',
  owner: 'content/hockey-iq/playing_without_the_puck.md',
  half: true,
  // W642 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,

  // ✂️ W459 (18 November 2026), 178 -> 140 words. Single host, playing_without_the_puck.md
  // :629, both frames in render chunk 038 (18 Nov). CUT: "The drive has to be genuine" -- the
  // host's own sentence in chunk 038 directly after the pair, and its facts "a half-hearted glide
  // does not move anybody" (chunk 037); "the defender who has to leave it has not left it" and
  // "No puck is drawn: the subject is the player who does not have it" -- picture narrative (the
  // second frame, voiced next in the same chunk, says "and no puck"), which also removes a
  // negation on a colon. KEPT: why the high slot is unshaded, effort-not-path, the
  // twenty-feet-short scope disclosure, and the head-first instruction VERBATIM even though the
  // host's facts Never line (chunk 037) carries it word for word -- a caption that drops the
  // hazard because the prose carries it is the failure the promotion rule exists to stop.
  caption:
    'The first of two frames a beat apart, in the attacking end with the opposition net at the ' +
    'right. You are skating hard at the net without the puck, and the defender you are about to ' +
    'pull is still high, in the high slot, which is not shaded because it is not open yet. ' +
    'Read the arrow as effort rather than as a path. It stops more than twenty feet short of the ' +
    'goalmouth and off the defender’s line on purpose, because the last few feet of a net drive ' +
    'are contact in front of a goalie, which this picture does not teach. ' +
    // SAFETY. The scope disclaimer above ("this picture does not teach") is not a warning when it
    // is read aloud, so the owner's own instruction follows it verbatim in substance:
    // content/hockey-iq/playing_without_the_puck.md:507 — "Never: Arrive into the goal frame head
    // first. Know where the posts are, and take a post or the boards with an arm or a leg instead.
    // Head up, chin off your chest, and never duck". LAST, for the promotion rule.
    '⚠️ Never arrive into the goal frame head first. Know where the posts are, and take a post ' +
    'or the boards with an arm or a leg instead. Head up, chin off your chest, and never duck.',

  describe:
    'The attacking half of the rink, the opposition net and goalie at the right. One of your ' +
    'forwards starts wide, at the top of the near faceoff circle, with a curved route driving in ' +
    'toward the net front that stops well short of it and to one side. One opposition defenceman ' +
    'stands in the high slot, level with the faceoff dots and just off the middle of the ice, ' +
    'between the driver and the net. A second forward of yours stands at the far point with no ' +
    'route, not yet involved. Nothing is shaded. No puck is drawn, and neither are the rest of ' +
    'either team.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    // labelHint (W642): below and up-ice of the defenceman. The placer's slot under him sat
    // nearer the goaltender than him.
    { id: 'D', team: 'opp', pos: 'D', at: D6_D_HIGH, label: 'high, in the slot', labelHint: [-11, -8] },
    { id: 'F', pos: 'F', at: D6_DRIVE_FROM, label: 'drives the net' },
    // labelHint (W642): under the late man and toward the net, so the words clear the blue
    // line and the neutral-zone dot the placer's slot laid them across.
    { id: 'F', pos: 'F', at: D6_LATE_START, label: 'the late man', labelHint: [8, -8] },
  ],

  routes: [
    // Bowed so the route finishes running across the net front rather than turning
    // in toward the defenceman: the terminal tangent is about 106 degrees off the
    // bearing back to him. Bowed the other way it comes back to about 78, which is
    // still legal and much less clearly so.
    { from: D6_DRIVE_FROM, to: D6_DRIVE_TO, kind: 'skate', bow: -3 },
  ],
};

const driveTheNetAfter = {
  id: 'drive-the-net-after',
  title: 'Driving the net, second frame',
  owner: 'content/hockey-iq/playing_without_the_puck.md',
  half: true,
  // W642 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,

  // ⚠️ OPENED "The same drive a beat later". The pair is adjacent in this diagram's only
  // host (:521 and :523) so the pointer resolved — but "the same" is one of the exact
  // words the style guide's deixis rule names, and naming the drive costs nothing and
  // survives a marker move. "A before and an after, not two alternatives" stays: read as
  // two options the pair states the opposite of the causal claim it exists to make.
  caption:
    // ✂️ W459 (18 November 2026), 170 -> 113 words. Single host, render chunk 038, the same
    // chunk as the first frame. CUT, each voiced in chunk 037 directly before (the three bullets at
    // :623-627 and the facts Goal lines): "because leaving a player driving the goalmouth is
    // unacceptable to a defenceman", and the third effect, "a rebound and deflection threat, which
    // changes the goalie's depth and attention". The header note at the top of this group said the
    // third effect is "said in the captions"; it is now said in the host prose beside them, which
    // is where a listener meets it first. FULL STOPS after "not two alternatives" and after "no
    // puck" (was a comma and a colon), so neither negation runs on into the next clause.
    // W459 review: "Of the defence," added, because the late-arriving teammate and the driver are
    // drawn too, so "only the pulled defender is drawn" read as false of the picture.
    'A net drive a beat later: a before and an after, not two alternatives. This second frame is ' +
    'the reason for the first. The defender has bent low with the driver, and the high slot they ' +
    'were standing in is now shaded and empty. That ice, and the point behind it, is what the ' +
    'drive opens, and a teammate arriving into it late is how it gets cashed. The shaded band ' +
    'names a piece of ice, not a marking on a real rink. Of the defence, only the pulled defender ' +
    'is drawn, and no puck is drawn. Read the arriving route as one instance of the play, not as a place to stand.',

  describe:
    'The attacking half of the rink, the opposition net and goalie at the right, a beat after ' +
    'the previous diagram. The driver has arrived, standing more than twenty feet out from the ' +
    'goalmouth and to one side, where the previous frame’s route ended, and has no route now. ' +
    'The opposition defenceman who was in the high slot has come down with the driver and now stands ' +
    'between them and the net and well outside the crease. The high slot — the band between the ' +
    'two faceoff circles, from the dots up to the tops of them — is shaded, labelled, and ' +
    'contains nobody. Your second forward, ' +
    'who was at the far point, is halfway down with a route finishing inside that shaded region ' +
    'and running across it rather than on toward the net. No puck is drawn.',

  zones: [HIGH_SLOT],

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    // labelHint (W642): to his right, toward the goal line. The placer's slot above him laid
    // the floored words across the faceoff dot, which the caption names as the bottom of the
    // high slot, and read nearer the unlabelled driver than him; this slot reads as his.
    { id: 'D', team: 'opp', pos: 'D', at: D6_D_LOW, label: 'pulled low', labelHint: [9, 6.5] },
    // Where frame one's route ended. If these two ever disagree the pair stops
    // being a pair. Deliberately unlabelled: the two labels this frame carries are
    // the two things it teaches, and a third one down here had nowhere to go — the
    // placer put "came with him" straight across the zone's own label, which is
    // drawn at the polygon's centroid and is invisible to the placer. He is named
    // in the caption and in the frame beside this one.
    { id: 'F', pos: 'F', at: D6_DRIVE_TO },
    { id: 'F', pos: 'F', at: D6_LATE_MID, label: 'arrives late' },
  ],

  routes: [
    // Bowed so it finishes flat, running into the high slot rather than on through
    // it at the net: the terminal tangent is 40 degrees off the bearing to the
    // defenceman now standing at the net front and 66 off the driver. Drawn
    // straight it finished within 8 degrees of the defenceman's back, which is the
    // shape this project has twice graded Critical. It does finish 14 degrees off
    // the bearing to the goaltender 23 feet away, which is deliberate and not the
    // same thing: a player arriving in the high slot is arriving to shoot, and
    // width-makes-the-middle-lane in this same file already draws a carry
    // finishing dead at the goaltender from 38 feet. The constraint is skaters.
    { from: D6_LATE_MID, to: D6_LATE_TO, kind: 'skate', bow: 4 },
  ],
};

/* ------------------------------------------------------------------------- *
 * 8 — A legal route through traffic.
 *
 * Section: "Getting open: the mechanics of separating from a check" -> "Screens and
 * picks — what is actually legal", the practical paragraph: "run your route close
 * past a teammate so that your check has to go around them. You are not hitting
 * anybody, your teammate is not moving into anybody, and the defender simply loses
 * a stride navigating traffic."
 *
 * THE WORD. This document reserves "screen" for the goaltender's sightline and says
 * so in terms — "the rulebook's vocabulary for skater-on-skater obstruction is body
 * position, blocking, picks and interference ... so this document calls it traffic,
 * or a route". The id, the caption and the labels obey that, and
 * screen-the-goalie-sightline is the diagram that owns the other word. It is also
 * why the stationary teammate is drawn out on the weak side rather than in the
 * slot: a teammate standing still in front of the net is standing in the
 * goaltender's sightline, and the picture would then illustrate the one word it
 * exists to keep separate.
 *
 * SAFETY, and it governs the whole frame. The hazard this section engineers is a
 * defender at chase speed into a teammate who is standing still and facing away —
 * the document says so itself, in the paragraph after the one drawn here. So NO
 * ROUTE IS DRAWN ON THE CHECK AT ALL, on the precedent of nz-stand-up-at-the-line
 * in neutral_zone_systems.mjs, where the defenceman carries none because that frame
 * is exactly where a beginner reaches for a hit. Nothing in this picture finishes
 * at a body: the single arrow belongs to the reader, passes OUTSIDE the stationary
 * teammate, and finishes in open ice with its terminal tangent pointing away from
 * every glyph in the frame.
 *
 * MEASURED, on the curve actually drawn rather than on the chord, and assuming
 * site/src/data/rink.json at sha 24396ccc1109c262c0c77668c6f6fd81f6d9b08b:
 *   - the route's closest approach to the stationary teammate is 6.83 ft centre to
 *     centre, which is 2.96 ft of daylight from his ink, and a glyph's ink reaches
 *     3.875 ft. Close past him, and visibly not through him. Drawn straight it is
 *     5.83 ft and 1.96 ft of daylight, which is why there is a bow.
 *   - closest approach to the check, 9.94 ft; to the goaltender, 32.74 ft.
 *   - the arrowhead is 16.28 ft from the teammate, 26.48 ft from the check and
 *     38.48 ft from the goaltender, and both skaters lie BEHIND the tip, so neither
 *     form of the arrival invariant fires on it.
 *   - and the thing the picture exists to show: the straight line the check would
 *     take to the ice this route finishes on passes 0.08 ft from the teammate's
 *     centre — through him. He has to go round, and that is the stride.
 *
 * MEASURED IN THE SPEECH RENDER, NOT IN THE SOURCE, and it cost three sentences. The
 * first caption written here said "you are not hitting anybody and your teammate is
 * not moving into anybody" and "that stride is the whole gain". The very next
 * paragraph says both in almost the same words, and md_to_speech puts the caption
 * and that paragraph in ONE CHUNK — 033 — one breath apart. A third sentence
 * restated the vocabulary rule in the document's own words ("screen is kept for the
 * goaltender's sightline and means nothing else here") two paragraphs above the
 * document's own "A word about the word". All three went. What replaced the first
 * two is a statement about the DRAWING — "no arrow in this picture ends at a body" —
 * which the prose cannot duplicate, because the prose is not about a drawing; what
 * replaced the third names the picture and stops, "traffic, or a route, and not a
 * screen", which is the guard a caption read alone still needs.
 *
 * THE ONE ECHO KEPT IS THE SAFETY CAUTION, deliberately. The document repeats it two
 * paragraphs later in fuller terms, and a caption that drops the hazard because the
 * prose carries it is the failure the promotion rule exists to stop.
 * drive-the-net-before does the same thing for the same reason.
 *
 * ⚠️ check-arrivals.mjs CANNOT SEE THE CLEARANCE THAT MATTERS HERE. It measures a
 * route against the route owner's OPPONENTS, and the body this route runs past is
 * the reader's own teammate, so a clean run says nothing about the 6.83 ft. That
 * figure was computed by hand off the renderer's own Bezier construction and is
 * covered by no gate. If either anchor moves, recompute it.
 * ------------------------------------------------------------------------- */

// You, low on the weak side. Anchored to the weak-side corner rather than to a bare
// coordinate, and ten feet off the boards, which have curved in to y = -42.2 by
// x = 76.
const D8_YOU = { at: 'corner:left', dx: -6, dy: 2 };            // (76, -32)
// Open ice up the weak side, just above the top of the circle: the route finishes
// on ice nobody is standing on and nobody is arriving at.
const D8_YOU_TO = { at: 'top-of-circle:left', dx: -4, dy: 6 };  // (50, -16)
// The teammate you run past, standing still just inside the weak-side dot. Well off
// the net front, for the reason in the header note.
const D8_MATE = { at: 'faceoff-dot:left', dx: -3, dy: 3 };      // (66, -19)
// Your check, inside you — between you and the middle of the ice, which is where a
// defender marking a forward low in the zone stands. Eleven feet from you and ten
// from your teammate, so no two glyphs in the picture come near touching: a circle
// carries 3.875 ft of ink.
const D8_CHECK = { at: 'faceoff-dot:left', dx: 7, dy: 1 };      // (76, -21)

const legalRouteThroughTraffic = {
  id: 'legal-route-through-traffic',
  title: 'Your route past a teammate',
  owner: 'content/hockey-iq/playing_without_the_puck.md',
  half: true,
  // W642 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. labelHints in this module
  // were re-tuned at that size; older labelHint notes record placements at 2.8 ft.
  labelFloor: true,
  width: 900,

  caption:
    // ⚠️ "legal" IS IN THE OPENING CLAUSE ON PURPOSE. Without it the caption's only
    // statement of legality was the subordinate "What makes the arrangement legal …
    // is settled by the section around the picture" — which PRESUPPOSES legality
    // rather than stating it, so a listener, who gets this caption alone, was told
    // the picture cannot settle whether this is legal and never told that what is
    // drawn IS the legal one. THE MARKER STAYS WHERE IT IS, and the alternative fix
    // — moving it below the "practical, legal version" paragraph — was declined:
    // at the section head this caption's "settled by the section around the picture"
    // would point at prose entirely below it, and a picture of a skater running past
    // another player's body would arrive AHEAD of "you may not step laterally into
    // someone" in a section about interference. The caption fix costs one word.
    // SG209, 8 November 2026: trimmed 1,041 -> 858. Single host, playing_without_the_puck.md:558
    // (render of 8 Nov 2026: the caption is chunk 032, after the :556 paragraph). Cut:
    //   - "This guide calls this traffic, or a route, and not a screen.": :552, the facts Key
    //     line ("call yours traffic, or a route"), chunk 031, the chunk before; :556 itself calls
    //     it "a legal route through traffic" in the caption's own chunk; :572 "A word about the
    //     word" sets the vocabulary out in full (chunk 035).
    //   - "the subject is the player who does not have it, and this is one instance of an
    //     arrangement rather than a spot on the ice": narrative; the document's subject is
    //     already "playing without the puck". "No puck is drawn." stays as the picture note.
    // KEPT: "legal" in the opening; "What makes the arrangement legal, and the other version a
    // penalty, is settled by the section around the picture" — without it "legal" would read as
    // unconditional, and :556 makes it conditional under Hockey Canada and CARHA; "A chaser
    // arriving at the back of a player standing still is not drawn"; and the ⚠️ safety caution
    // (the host's own fuller copy is :570, chunk 034, two chunks on). Not verbatim since W507:
    // the caption says "your check" where :570 says "a defender", because the glyph is a forward.
    'Your own legal route past a teammate, in the attacking end with the opposition net at the right. ' +
    'Your route goes round the outside of your teammate, who is standing still, and finishes in ' +
    'open ice, while the straight line your check would take to that same ice runs through them. ' +
    'No arrow in this picture ends at a body. ' +
    // ✂️ W469 (18 November 2026), 153 -> 144 words, 145 whitespace tokens with the glyph (counted by importing the module in node).
    // Single host, render chunk 032 (18 Nov). SHORTENED, same job: the legality hedge was
    // "What makes the arrangement legal, and the other version a penalty, is settled by the
    // section around the picture rather than by the drawing." It still makes "legal" in the
    // opening conditional, and the conditions it points at -- not the man pressuring your
    // carrier; under Hockey Canada and CARHA only past a teammate doing their own job -- are
    // voiced in the :556 paragraph directly before it IN THE SAME CHUNK. The illegal version is
    // voiced as the "Never:" fact in chunk 031. Two sentences, so the negation closes on a full
    // stop.
    'The section around the picture says when this route is legal. The drawing cannot show it. A chaser ' +
    // ⚠️ "is not drawn" — NOT "is not something this corpus draws". The sentence's
    // work is the safety statement that the arrival at a standing man's back is
    // deliberately absent from the picture; naming the corpus was never part of it.
    'arriving at the back of a player standing still is not drawn. No puck is drawn. ' +
    // SAFETY. The owner's own caution, from the paragraph below the one this picture draws:
    // content/hockey-iq/playing_without_the_puck.md — "The collision you are engineering is a
    // defender at chase speed into a teammate who is standing still and facing away, and who
    // cannot see them coming. Give them a shout as you come, and run past your teammate rather
    // than into the space they are standing in. That is a coaching caution, not a rulebook
    // requirement." LAST, for the promotion rule, and the qualifier travels with it.
    // ✂️ W459 (18 November 2026), 159 -> 153 words. Single host, render chunk 032 (18 Nov),
    // with the :556 paragraph directly before it in the same chunk. CUT: "Your check has to go
    // round." -- :556 "so that your check has to go around them", same chunk, and the sentence before
    // it in the caption already says the straight line runs through your teammate. KEPT: "legal" in
    // the opening and the "settled by the section around the picture" hedge (it resolves to :556 in
    // the same chunk), both not-drawn statements, and the safety caution. MOVED, no word
    // changed: the glyph now opens "Shout as you come", so the hazard sentence is plain text before
    // it and the amber is the instruction and its coaching-caution qualifier. The full caution is
    // also at :570, chunk 034.
    'The collision you are engineering is your check at chase speed into a teammate who is ' +
    'facing away and cannot see them. ⚠️ Shout as you come, and run past your teammate rather than ' +
    'into the space they are standing in. That is a coaching caution, not a rulebook requirement.',

  describe:
    'The attacking end zone, the opposition net and goalie at the right. Three skaters, all ' +
    'on the weak side of the ice and none of them near the net front. One of your forwards ' +
    'stands low, about ten feet off the boards and below the faceoff dot, with a curved route ' +
    'running up the ice and in toward the middle: it passes outside a second forward of yours ' +
    'and finishes in open ice just above the top of the faceoff circle, pointing away from ' +
    'everybody. That second forward stands still a few feet inside the route, level with and ' +
    'just above the faceoff dot, with no route of their own. An opposition skater, labelled as ' +
    'your check, stands between you and the middle of the ice, ten feet from your teammate and ' +
    'eleven from you, and they carry no route at all. No puck is drawn and nothing is shaded.',

  players: [
    { id: 'G', team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    // W611 labelHint (21 Nov 2026): "you" crossed the circle arc. W642: [0, -6] (directly
    // below) is refused at the floored size; [-7, -4] sits it below-left, clear of paint.
    { id: 'F', pos: 'F', at: D8_YOU, label: 'you', labelHint: [-7, -4] },
    // labelHint (W403): clear of the top of the circle he stands in. W642: the old [0, 13.2]
    // put the floored words nearer the goaltender than him; [-11, 8] is up and up-ice of him.
    { id: 'F', pos: 'F', at: D8_MATE, label: 'standing still', labelHint: [-11, 8] },
    // A role letter rather than a position, and a circle rather than a triangle:
    // the section says only "your check", "a defender", "a chaser", and the
    // published key states that the letters inside a glyph are roles, not
    // positions. Diagram 1 above gives the opposition role letters for the same
    // reason — this document kills the F1/F2 inference in terms.
    // labelHint (W642): two lines to his right, toward the goal line, so the words do not
    // sit over your teammate standing still beside him.
    { id: 'CH', team: 'opp', pos: 'F', at: D8_CHECK, label: 'your check', labelHint: [10, 3], labelWrap: true },
  ],

  routes: [
    // Bowed +2, which offsets the control point toward the boards side, i.e. AWAY
    // from the teammate: the drawn curve arcs round the outside of him rather than
    // cutting the corner at him, and the closest approach goes from 5.83 ft to
    // 6.83. The terminal tangent is (-0.776, 0.630) — up ice and toward the middle
    // — with the check 23.3 ft behind the tip along it and the goaltender 17.1 ft
    // behind. Nothing is ahead of the arrowhead at all.
    { from: D8_YOU, to: D8_YOU_TO, kind: 'skate', bow: 2 },
  ],
};

/* ------------------------------------------------------------------------- *
 * DELIBERATELY NOT DRAWN
 *
 * - "Layer, do not duplicate". The section hands the geometry to Puck Support and
 *   Spacing in terms ("how far behind and how far off to the side to sit... take
 *   the distances from there rather than from memory"). A diagram is a distance.
 * - Backchecking lanes. Three named alternatives, all coaching choices, with the
 *   full treatment owned by Defending the Rush. A picture of one of the three is
 *   the cardinal-rule failure in its most absolute-looking form.
 * - The scramble priority list, the four off-puck states, effort, habit, attention,
 *   the possession arithmetic, and the bench questions. None of them are spatial.
 * - THE ILLEGAL VERSION of the route above, and this one was decided rather than
 *   overlooked. The section names it in terms — "stopping in a defender's path and
 *   taking the contact, or drifting sideways into a chaser" — and both halves are a
 *   body arriving at a body, which is the shape this project has twice graded
 *   Critical. Drawn with the arrow it would need, it IS a route terminating in an
 *   opponent. Drawn as positions alone, it is INDISTINGUISHABLE FROM THE LEGAL CASE
 *   the same section states four bullets above it: "a player is allowed the ice he
 *   is standing on and is not required to move in order to let an opponent
 *   proceed". What separates the two is how the player got there — moving laterally
 *   without establishing body position — which is TIME, and the header of this file
 *   already records that this notation cannot draw time. So a positions-only
 *   illegal frame would teach the opposite of the rule it illustrates. It stays in
 *   the prose, which states it in a sentence, and in the facts block, which states
 *   it as a "Never:" — both layers a listener hears. See legal-route-through-traffic
 *   above, which draws the legal half on its own.
 *
 * RESOLVED, and left here as a record. "Drive the net" was on this list, on the
 * grounds that a single frame cannot carry a two-moment claim. That was correct
 * and it was not a reason not to draw it: it was a reason to draw two frames. See
 * drive-the-net-before / drive-the-net-after above.
 * ------------------------------------------------------------------------- */

export default [
  stickLaneBodyNet,
  loosePuckWhoGoes,
  unmarkedNotAvailable,
  screenSightline,
  widthMakesTheMiddle,
  driveTheNetBefore,
  driveTheNetAfter,
  legalRouteThroughTraffic,
];
