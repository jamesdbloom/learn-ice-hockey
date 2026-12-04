/**
 * Diagrams for content/systems/faceoffs.md.
 *
 * The section is the source of truth. Every player and every route below is one
 * its prose describes; where the prose hedges, the caption hedges — and the
 * "Full Five-Player Alignments" section opens by hedging everything at once:
 * "This entire section describes coaching choices, not rules of hockey... Find
 * out what your team runs before your first shift."
 *
 * A faceoff alignment is a five-player shape at a single instant, so most of
 * these carry no routes at all. That is the correct answer, not a thin one: the
 * frozen shape *is* the teaching, and an arrow added to make the picture look
 * busier would be a play the section does not describe.
 *
 * WHY THE POSITIONS ARE WHERE THEY ARE, geometrically.
 * All the end-zone diagrams are drawn at the right-hand circle. From
 * src/data/rink.json and Rule 1.9, which faceoffs.md quotes:
 *   - the end-zone dot is at (69, 22) — 20 ft out from the goal line, 22 ft off
 *     the middle;
 *   - the circle has a 15 ft radius, so its boards-side edge is y = 37 and its
 *     middle-of-the-ice edge is y = 7;
 *   - the four hash marks are 2 ft long, run parallel to the goal line at the
 *     outer edge of BOTH sides of the circle, and each pair is 5 ft 7 in apart —
 *     so each pair is a gate 5.58 ft wide in x, at x = 66.2 and x = 71.8.
 * Rule 76.7, as the document quotes it, forbids a non-taker from crossing into
 * the circle or "into the area between the hash marks", and Rule 76.6 requires
 * the eight non-takers to keep their bodies "on their own side of the hash
 * marks". So each winger stands just outside the circle, in the band the hash
 * marks mark out, on his own team's side of that gate: the DEFENDING team on the
 * goal-line side (x > 71.8), the ATTACKING team on the blue-line side (x < 66.2).
 * That is what makes the defensive and offensive alignments mirror images in x
 * rather than copies.
 *
 * FLAGGED: which side is "your own" is not spelled out either by faceoffs.md or
 * by the rule text it quotes. It is read here from Rule 76.4's requirement that a
 * player stand "squarely facing your opponent's end of the rink", so each team is
 * on the side toward its own end — which is also what the eye sees at any draw.
 * The reading decides only which way round the two pictures mirror, and NO
 * caption asserts it as a rule: a diagram must not state a rule its section does
 * not state.
 *
 * No diagram here draws a puck. Before the drop the puck is in the linesperson's
 * hand, not on the ice, and every one of these is frozen before or at the drop;
 * a black disc squeezed into the one-foot gap between the two centres' glyphs
 * said nothing and read as a third object in the dot.
 */

// ---------------------------------------------------------------------------
// Shared geometry. Every offset below is in rink feet from a named position.
// ---------------------------------------------------------------------------

const DOT = 'faceoff-dot:right';

// Half the separation of the two centres, who stand "roughly one stick length
// apart" (Rule 76.4, quoted in Positioning requirements). A stick is a little
// over five feet, but a player glyph is 5.8 ft across, so drawing the two
// centres a true stick length apart makes the two circles overlap into a single
// blob — which is what the first render did, and a reader cannot count two
// players in it. 4.2 ft each side is the honest way to draw "one stick length"
// at symbol scale: the glyphs separate, and nothing else in the picture moves.
const STICK = 4.2;

// Just clear of the 5 ft 7 in hash-mark gate (its edges are at x = 69 ± 2.79),
// on your own side of it.
const GATE = 5.69;   // half the 5 ft 7 in gate, plus the glyph radius, so the
                       // drawn body clears the hash marks rather than straddling them.

// Far enough off the dot line that the whole glyph clears the circle: at this y
// and GATE's x the glyph's CENTRE is exactly 17.9 ft from the dot, so its rim is
// tangent to the 15 ft circle and no part of the body is inside it. That puts the
// centre at y = 22 + 16.97 = 38.97 on the boards side — the outer edge of the 2 ft
// band the hash marks mark out (y 37 to 39), not its middle, and 3.53 ft off the
// dasher at 42.5.
const HASH = 16.97;   // was 16 — "the circle's 15 ft plus a foot" — which put both
                       // wingers 1.5 ft INSIDE the 15 ft circle once the 2.9 ft
                       // glyph radius and the dx offset were accounted for. Rule
                       // 76.7 makes a skate inside the circle a violation, and
                       // under 76.4 the price is your centre ejected from the
                       // draw. Derived, not chosen: sqrt(17.9^2 - GATE^2), where
                       // 17.9 = circle 15 + glyph 2.9. The prose above described
                       // the superseded 16 for as long as it stood next to 16.97.

// The defending five — the team whose own net is at the right of the picture, so
// they stand on the goal-line side of the hash-mark gate.
const D_CENTRE   = { at: DOT, dx: STICK };                    // (73.2, 22)
// These two trailing coordinates read (72.5, 38) and (72.5, 6) for as long as GATE
// and HASH have been 5.69 and 16.97 — they are the values of the constants BEFORE
// both were re-derived against the glyph radius, so they understated how far
// outside the hash-mark gate and the circle these two wingers actually stand.
const D_BOARDS_W = { at: DOT, dx: GATE, dy: HASH };           // (74.69, 38.97)
const D_INSIDE_W = { at: DOT, dx: GATE, dy: -HASH };          // (74.69, 5.03)
// "Just behind the boards-side winger, a few feet nearer your own goal line and on the
// same wall, ready to retrieve anything pulled back to the wall or to get behind the
// net." Behind is toward his own goal line (+x), and he is: 5.31 ft nearer it than the
// winger. On the same wall: his ink reaches the boards' inner edge (0.08 ft clear, below).
//
// W643 (2 Dec 2026): THE SECTION USED TO SAY "BEHIND AND OUTSIDE", and that spot does not
// exist on a rink. The winger stands at the outer hash marks, about 3.5 ft off the boards,
// so there is no ice outboard of him for a defenceman to stand on; the caption carried
// "nearer the boards than their winger, which there is no room to draw" as the disclosure.
// The prose now says "just behind ... on the same wall", the spot this glyph already
// drew, and the caption says the same. He is still drawn 1.97 ft further off the boards
// than his winger (y 37 against 38.97): the corner arc and his own triangle forbid more,
// and "on the same wall" stays true because his ink touches it. Moving him net-ward of
// x 80 to get nearer the boards is not available either: at x 79 the arc allows y 37.36
// at most and his base vertex then overlaps the winger's ring.
//
// The numbers, since two previous notes here got them wrong. `pos: 'D'` draws a
// TRIANGLE whatever team he is on — shape carries the position — whose apex reaches
// R = 3.6 ft above the centroid, plus 0.4 ft of stroke now that the path carries
// `stroke-linejoin="round"`. So his ink reaches y 41.0. The boards at x = 80 are NOT
// the dasher: the corner arc starts at x = 72 (r = 28, centred (72, 14.5)), so the
// boards centreline here is 14.5 + sqrt(28² − 8²) = 41.33 and its inner ink edge is
// 41.08. He clears by 0.08 ft — which is all the room there is.
//
// ⚠️ HIS WINGER DOES NOT CLEAR, and that one is still open. A forward's circle at
// y 38.97 carries 2.9 + 0.375 = 3.275 ft of ink, reaching 42.245 against an inner edge
// of 42.12 on the arc at x = 74.69: an overlap of 0.125 ft, in this diagram and in the
// clean-loss and tie-up diagrams beside it. Rounding the join does not touch a circle,
// and lowering HASH is not available — it is derived from Rule 76.7, and a smaller
// value puts a skate inside the faceoff circle. `check_geometry.py` cannot see it,
// because it checks the coordinate table and not glyph ink.
//
// ⚠️ TWO EARLIER NOTES HERE WERE WRONG, in opposite ways. The first read "an own-team
// glyph is a CIRCLE of radius 2.9 (shape carries team, not position — this player is a
// defenceman but he is ours, so he is not a triangle)": the superseded axis. The second
// corrected the axis and then miscomputed, claiming the apex reached 40.518 and
// "clears the boards by 1.98 ft" — 40.518 adds the base's *x* half-width (3.1176) to a
// *y* coordinate, and 1.98 measured against the dasher rather than the corner arc. It
// certified a collision as clearance. Re-derive from the rendered path, not from prose:
// the SVG says `<path d="M 80 -40.60 …">` for this glyph — that is the apex VERTEX, at
// 37 + 3.6. The 41.0 above is that vertex plus the 0.4 of stroke the round join carries;
// the path data does not change when the join does.
//
// The caption says the defenceman "stands just behind the boards-side winger, nearer your
// own goal line and on the same wall" — faceoffs.md's instruction, and what is drawn — and
// the `describe` says "about five feet nearer the goal line than their winger, close to the
// same wall". All three now name one spot (W643).
const D_WALL_D   = { at: DOT, dx: 11, dy: 15 };               // (80, 37)
// "In the slot in front of the goalie, responsible for the net front and for
// blocking a point shot." A foot and a half net-ward of the named slot position,
// which is the compromise those two jobs describe. Further net-ward than this and
// the defender's triangle and the goaltender's `G` touch, and the picture stops
// being able to say there are two players there. (The goaltender has no enclosing
// shape at all — both published keys draw a bare letter — so what collides with the
// triangle is the lettering, not a circle, as this note used to say.)
const D_SLOT_D   = { at: 'slot', dx: 1.5 };                   // (77.5, 0)
const D_GOALIE   = 'crease';                                  // (86, 0)

// The attacking five — mirrored in x about the dot, for the hash-mark reason in
// the header. Everything else about them is different, which is the point of
// drawing both.
const A_CENTRE   = { at: DOT, dx: -STICK };                   // (64.8, 22)
// Same stale pair mirrored: these read (65.5, 38) and (65.5, 6).
const A_BOARDS_W = { at: DOT, dx: -GATE, dy: HASH };          // (63.31, 38.97)
const A_INSIDE_W = { at: DOT, dx: -GATE, dy: -HASH };         // (63.31, 5.03)

// The faceoff circle as a polygon, so the one thing in these pictures that is a
// RULE rather than a coaching choice can be shaded. 15 ft is the circle radius
// from Rule 1.9, the same number the renderer paints the circle with.
const CIRCLE = Array.from({ length: 24 }, (_, i) => {
  const a = (i / 24) * Math.PI * 2;
  return { at: DOT, dx: +(15 * Math.cos(a)).toFixed(2), dy: +(15 * Math.sin(a)).toFixed(2) };
});

// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// The same defensive-zone alignment at the OTHER circle.
//
// ⚠️ THE OWNER REPORTED THAT THE END-ZONE DOTS ARE WHERE PLAYERS MOST OFTEN GET
// CONFUSED ABOUT WHERE TO STAND, and asked for the two dots drawn. This is the
// companion to `dzoneAlignment` above, mirrored across the centre line.
//
// ⚠️ AND IT IS A MIRROR, NOT A SECOND SYSTEM. The roles do not change and the
// instructions do not change: the boards-side winger is still on the boards, the
// inside winger still ~5 ft off the middle, the boards-side D still nearer the goal
// line than his winger. What changes is which physical side of the ice each of them
// stands on — which is exactly why `faceoffs.md` says "boards-side" and "inside"
// rather than "left" and "right". A reader who learns the alignment as "the winger on
// the left" has learned it wrong at one of the two circles, and there is no way to draw
// that with one picture.
//
// ⚠️ WHY A SEPARATE DIAGRAM AND NOT BOTH CIRCLES IN ONE. Drawing both alignments on
// one sheet puts two centres, four wingers and two boards-side defencemen on the ice —
// ten figures for a five-player team. The slot defenceman and the goaltender would be
// the only two that did not double, because they stand in the same place for a draw at
// either circle. A pair of pictures says the same thing without drawing a team that
// cannot exist.
const LDOT = 'faceoff-dot:left';

const dzoneAlignmentOtherCircle = {
  id: 'faceoff-dzone-alignment-other-circle',
  title: 'Defensive-zone alignment at the other circle',
  owner: 'content/systems/faceoffs.md',
  half: true,
  // W642 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two.
  labelFloor: true,
  width: 900,

  caption:
    // DEIXIS REPAIRED 19 November 2026 (content_style_guide.md, "A positional pointer can carry RULE
    // SCOPE"): the opening named no diagram ("The same alignment"), and the closing sentence resolved a
    // book split by position ("the diagram above"). Both now name the thing; the split is stated in the
    // same words as faceoff-dzone-alignment's caption, so the two cannot disagree.
    'The defensive-zone draw alignment at the left-hand end-zone circle instead of the right. Every job is unchanged, and the slot defenceman' +
    ' and the goalie stand in the same place at either circle; what changes is which side of the ' +
    'ice each of the others is on. The alignment is a coaching choice, not a rule — find out what ' +
    'your team runs. ' +
    // ⚠️ THE SHADED CIRCLE IS A CLAIM, AND IT NEEDED ITS CAVEAT. This diagram draws the
    // same no-skate-inside zone as its twin and asserted the same thing about it with
    // none of the twin's four-book warning. `dzoneCleanLoss` and `dzoneTieUp` omit that
    // warning too, but they draw NO shaded zone, so they were never a precedent for
    // dropping it here. A reader who meets this picture alone — a deep link, a search
    // result, a screen reader taking one figure — got an absolute-sounding rule.
    'The shaded circle is the rule rather than the choice: everyone but the two takers stays outside ' +
    // ⚠️ This said "not the same in all four books" until the split it points at was
    // corrected. The split names SIX -- the NHL, the IIHF and the PWHL permissive, Hockey
    // Canada and CARHA counting a skate on the line as encroachment, USA Hockey's Casebook
    // wanting everything behind the hash marks -- so the pointer's count was never the same
    // number as the thing it pointed at, and this caption's only host, faceoffs.md, declares
    // its own survey shelf as five. A pointer carries no count now; the diagram it points at
    // carries the books. (Superseded 19 November 2026: the pointer is gone and the split is stated.)
    'it. ⚠️ What counts as outside differs by book: the NHL, IIHF and PWHL allow a skate on the line; ' +
    'Hockey Canada and CARHA count a skate on the circle as encroachment; USA Hockey’s Casebook requires ' +
    'all sticks and skates completely behind the hash marks.',

  describe:
    'The defending half of the rink, your own net at the right, the draw at the ' +
    'left-hand end-zone circle — a mirror image of the alignment at the right-hand circle. The faceoff ' +
    'circle is shaded to mark the area no player other than the two takers may put a ' +
    'skate inside. Five own players: the centre in the dot on the goal-line side of it; ' +
    'the boards-side winger level with the dot at the outer hash marks, close to the ' +
    'wall; the inside winger level with the dot at the inner hash marks, about five feet ' +
    'off the middle of the ice; the boards-side defenceman about five feet nearer the ' +
    'goal line than their winger, close to the same wall; the second defenceman in the ' +
    'slot in front of the goalie, who is in the crease. One opposition player is ' +
    'drawn, the opposing centre, on the blue-line side of the dot. No routes: this is a ' +
    'still shape at the moment before the drop.',

  zones: [
    { points: Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2;
        return { at: LDOT, dx: +(15 * Math.cos(a)).toFixed(2), dy: +(15 * Math.sin(a)).toFixed(2) };
      }) },
  ],

  players: [
    // Mirrored across the centre line: every dy negated, every dx unchanged.
    { id: 'C', pos: 'F', at: { at: LDOT, dx: STICK } },
    // labelHints (W642, 1 Dec 2026, at the ~11 px floor). Each mirrors its twin's in
    // `faceoff-dzone-alignment` (dy negated, or as near as the placer accepts), so the pair
    // still reads as one alignment at two circles:
    //   boards-side winger: along the boards to his left, outside the shaded circle;
    //   inside winger: to his left, toward the middle, clear of the circle;
    //   slot D: just above him, nearer him than the G. It touches the other end-zone circle's
    //   arc, as it did at HEAD.
    { id: 'W', pos: 'F', at: { at: LDOT, dx: GATE, dy: -HASH }, label: 'boards-side winger', labelHint: [-24, 1] },
    { id: 'W', pos: 'F', at: { at: LDOT, dx: GATE, dy: HASH },  label: 'inside winger', labelHint: [-18, 2.5] },
    // NO LABEL ON THE BOARDS-SIDE D (W642, 1 Dec 2026), as in the twin. At the floor size
    // "boards-side D" is ~29 ft wide and cannot wrap ("D" alone is refused as a line). The only
    // ice beside him is toward the centre, and every slot the placer accepts there sat nearer
    // another player's glyph than his (a 1 ft hint grid, both wraps). The describe names him ("the boards-side defenceman about
    // five feet nearer the goal line than their winger, close to the same wall"), as does
    // faceoffs.md's "The standard setup".
    { id: 'D', pos: 'D', at: { at: LDOT, dx: 11, dy: -15 } },
    // Unmirrored on purpose — the slot and the crease are on the centre line, so these
    // two stand in the same place whichever circle the draw is at. That is the point.
    { id: 'D', pos: 'D', at: D_SLOT_D, label: 'slot D', labelHint: [-3, 6.6] },
    { id: 'G', pos: 'G', at: D_GOALIE },
    { id: 'C', pos: 'F', team: 'opp', at: { at: LDOT, dx: -STICK } },
  ],
};

const dzoneAlignment = {
  id: 'faceoff-dzone-alignment',
  title: 'Defensive-zone draw alignment',
  owner: 'content/systems/faceoffs.md',
  half: true,
  // W642 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two.
  labelFloor: true,
  width: 900,

  caption:
    // ✂️ W-next (19 November 2026), 1,031 chars: WORDING ONLY, every limb kept (a re-run host layer
    // test found the W304/W321 reasons still hold: how_to_watch_hockey.md sends the reader to this
    // caption for the circle-line split; game_management.md, defender.md and faceoffs.md voice no
    // contact or circle-line rule beside the marker). The coaching-choice sentence now comes before
    // the boards-side defenceman sentence, so the tactic leads. "the NHL, the IIHF and the PWHL" ->
    // "the NHL, IIHF and PWHL" as in the contact sentence; "and" before USA Hockey dropped.
    // W643 (2 Dec 2026): the defenceman sentence read "stands nearer the boards than their winger,
    // which there is no room to draw" — a disclosure for an instruction ("behind and outside") that
    // asked for a spot the rink does not have. faceoffs.md now says "just behind ... on the same
    // wall", which is what is drawn, so the sentence names him (he carries no label, W642) and
    // says where he stands, with nothing left undrawn to disclose.
    // W-frame (owner ruling, 3 Dec 2026): "as the defending team sees it" added. rink_map.md hosts
    // this beside rink-map-end-zone, whose caption says its labels are left and right "as the
    // attacking team sees them" — and this circle (DOT = faceoff-dot:right, +y, the TOP) is the
    // ATTACKER's left. Facing up ice from the net at the right, the top is the DEFENDER's right.
    // Same construction as that caption, so a reader hearing both meets both frames named.
    'A defensive-zone draw frozen before the drop, at the right-hand circle as the defending team sees it. Where everyone ' +
    'stands is a coaching choice, not a rule: this alignment goes with a low zone collapse, so ' +
    'find out what your team runs. The boards-side defenceman stands just behind the ' +
    'boards-side winger, nearer your own goal line and on the same wall. The shaded circle ' +
    // ✂️ TRIMMED 12 November 2026, W304: 1,356 -> 1,259 chars. CUT: ": everyone except the two
    // taking the draw keeps both skates outside the circle and the hash marks". It is not a host
    // cut: the same caption states it at a fuller tier later, in the ⚠️ sentence that closes it (skates
    // and stick behind your own hash mark, skates off the circle line, for anyone not taking the
    // draw) and in the book-by-book split. This cut needed no host edit.
    // LEFT WHOLE (W304, 12 November 2026) for the remaining limbs. Chunks are caption chunk / next
    // chunk, rendered after the W304 build.
    // - Contact limb ("Contact is priced separately ...", NHL/IIHF 76.7(iii), PWHL 78.7(iii),
    //   HC 6.2(a), CARHA 57(a)): winger.md voices it at 036 (caption at 035). center.md 034 quotes
    //   the NHL/IIHF/PWHL stick proviso "provided there is no physical contact" but does not say
    //   contact is itself a violation (caption at 033). faceoffs.md 022/023, defender.md 042/043,
    //   rink_map.md 020/021, game_management.md 007/008 and how_to_watch_hockey.md 016/017 carry no
    //   sentence on a non-taker's pre-drop contact. Voicing it would need a five-book rule sentence
    //   in six hosts, two of them (rink_map, game_management) pages where faceoff-contact law is
    //   detail in the wrong area, and each would have to carry the IIHF 2025/26 book's warning on a
    //   first violation (76.7: "A warning shall be issued to the offending team").
    // - Coaching-choice limb: faceoffs.md voices it at 023 (the other-circle caption), winger.md at
    //   035 and how_to_watch_hockey.md at 016; center.md 033/034, defender.md 042/043, rink_map.md
    //   020/021 and game_management.md 007/008 do not voice this alignment as a coaching choice.
    // - Book split: faceoff-dzone-alignment-other-circle's ⚠️ sentence points at it ("the diagram
    //   above carries that split"), and how_to_watch_hockey.md (016) sends the reader to this caption
    //   for it.
    // - The boards-side defenceman sentence names an unlabelled glyph in this drawing and stays with it.
    'is the rule. ' +
    // 8 November 2026: "Touching the line is not safe in every book." cut -- it announced the
    // sentence that follows, which states the same split book by book. Nothing else could go: of
    // seven hosts only winger.md (facts :580-582) and rink_map.md (:270, 76.7(ii) only) voice any
    // encroachment rule beside the marker; center.md, defender.md and game_management.md voice
    // none, and how_to_watch_hockey.md:266 sends the reader to THIS caption for the circle-line split.
    'The NHL, IIHF and PWHL allow a skate on ' +
    'the line and make crossing it the violation; ' +
    'Hockey Canada and CARHA count a skate on the circle as encroachment; USA Hockey’s ' +
    'Casebook requires all sticks and skates completely behind the hash marks. ' +
    // ✅ IHUK IN-HOUSE RULE 76 CHECKED W33 AND CHANGES NOTHING HERE. The 2026-27 In-House
    // Rules (sources/eiha_inhouse_2026-27.txt, "Rule 76: Face-Offs") amend only the CENTRES:
    // the linesperson replaces the centre immediately for every violation except after an
    // icing; both centres square up with the whole blade in the white of the circle; either
    // centre may put the stick down first. Nothing about where a non-taker stands, the circle
    // line, the hash marks or contact — so "behind your hash mark, hands off" still satisfies
    // every book, and an In-House reader's centre still pays for a teammate's encroachment.
    // ⚠️ THE COUNT AND THE SUFFICIENCY ARE TWO SEPARATE DEFECTS AND THIS CAPTION CARRIED
    // BOTH. It once ended "...and you are legal in all four books." The SUFFICIENCY half was
    // repaired first: NHL and IIHF 76.7(iii) make pre-drop contact a violation in its own right,
    // so foot position is not the whole of legality, and the corpus already knew that at
    // winger.md and faceoffs.md. THE COUNT HALF SURVIVED THAT REPAIR, and it was wrong twice.
    //
    // (1) It contradicted its own owner in the voiced layer. faceoffs.md declares its survey
    //     shelf in terms -- "'The five books' below means five, and there is a sixth on the
    //     shelf" -- and states THIS VERY INSTRUCTION as "legal in all five rulebooks this
    //     document covers", twice more in Common Mistakes and Key Takeaways. center.md's
    //     faceoff facts block says "now true in all five books" a few lines above the marker
    //     that embeds this picture.
    // (2) No count is true in all SEVEN hosts. defender.md declares six; faceoffs.md and
    //     center.md five; rink_map.md and game_management.md four; how_to_watch_hockey.md
    //     declares none. Count-free is the only wording true in every host -- and it is the
    //     owner's own ruling, faceoffs.md: "That is legal everywhere, it needs no edition and
    //     no book named."
    //
    // The book-by-book split was ALSO short two books, in BOTH directions, so widening the
    // count alone would not have repaired it. PWHL 78.7(i)-(ii) is the NHL's clause verbatim
    // (permissive, skate contact with the line allowed); CARHA's Glossary "Encroachment" is
    // Hockey Canada's verbatim -- a skate "either inside the face-off circle, on the face-off
    // circle, or in the area between the hash marks" -- so naming Hockey Canada alone told a
    // CARHA reader nothing about his own book.
    //
    // And the contact limb below was under-attributed to the NHL and IIHF. PWHL 78.7(iii) is
    // word-identical; Hockey Canada 6.2(a) and CARHA 57(a) both eject the CENTRE when a player
    // other than the taker "makes physical contact with an opponent" before the drop. USA
    // Hockey is the one book that does not name a non-taker's contact -- 613(e) reaches the
    // players facing off -- so it is left unnamed here rather than swept in.
    // ✂️ W321 (13 November 2026): contact limb kept whole in SUBSTANCE, reworded shorter. Every
    // book it named is still named; dropped only the lead-in "Contact is priced separately" and
    // the restatement "a non-taker who makes contact with an opponent". "usually gets your centre
    // thrown off the dot" now attaches to the NHL/IIHF/PWHL clause (the IIHF 2025/26 book's
    // first-violation warning is why it is "usually"), and HC 6.2(a) / CARHA 57(a) keep their
    // flat "shall be ejected" (hc.txt :4586-4594, carha_2026.txt :2726). The "usually"
    // limb is KEPT because game_management.md, defender.md and faceoffs.md voice no
    // centre-loses-the-draw consequence in the caption's chunk or either neighbour (W321 render).
    // ✂️ W465 (18 November 2026): rule numbers dropped from the voiced split and contact limb
    // (NHL and IIHF 76.7, PWHL 78.7; contact NHL/IIHF 76.7(iii), PWHL 78.7(iii), HC 6.2(a),
    // CARHA 57(a) -- cited in the notes above). Every book and every price is still named;
    // "those ... rules" pointed at the dropped citations, so the contact limb now names its books.
    'In the NHL, IIHF and PWHL, contact with an opponent before the drop is itself a violation ' +
    'that usually costs your centre the dot; under Hockey Canada and CARHA, contact by anyone ' +
    'but the taker always does. ' +
    // ⚠️ W361 (16 November 2026): INSTRUCTION LAST, SO THE AMBER IS ONLY THE INSTRUCTION.
    // `captionNodes` makes everything from the first ⚠ to the END of the caption one amber run.
    // W33 put the instruction first, which still left a 776-char amber run (the book split and
    // the contact limb rode inside it) — 68.5% of the worst 400px window on center.md. The
    // instruction sentence now closes the caption and carries the glyph; the book split and the
    // contact limb are plain caption text before it. No word changed; one glyph, so speech is
    // unchanged (one "Important." per caption). "that satisfies every book" now follows the
    // split it summarises. The W33 note on the earlier order is kept for the record:
    // (W33, superseded by W361:) INSTRUCTION FIRST. `captionNodes` makes everything from the first ⚠ to the end
    // one amber run, and this run was ~990 chars with the instruction ("Keep your skates…")
    // sitting under the book-by-book tariff. Re-ordered, not cut: every limb is still here, the
    // instruction now opens the amber run, and the second glyph (on "Contact is priced…"),
    // which was inert inside the same run, is gone. Speech unchanged — one "Important." per
    // caption whichever glyph carries it.
    '⚠️ If you are not taking the ' +
    'draw, keep your skates and stick behind your hash mark, your skates off the circle ' +
    'line, and your hands, body and stick off the opponent and their stick: that satisfies every book.',

  describe:
    'The defending half of the rink, your own net at the right, the draw at the right-hand ' +
    'end-zone circle. The faceoff circle is shaded to mark the area no player other than the two ' +
    'takers may put a skate inside. Five own players: the centre in the dot on the goal-line ' +
    'side of it; the boards-side winger level with the dot at the outer hash marks, close to the ' +
    'wall; the inside winger level with the dot at the inner hash marks, about five feet off the ' +
    'middle of the ice; the boards-side defenceman about five feet nearer the goal line than their ' +
    'winger, close to the same wall; the second defenceman in the slot in front of the goalie, who is in ' +
    'the crease. One opposition player is drawn, the opposing centre, on the blue-line side of ' +
    'the dot. The rest of the opposing five are drawn in the offensive-zone diagram instead. ' +
    'No routes: this is a still shape at the moment before the drop.',

  zones: [
    // The circle itself. Shaded rather than labelled — the label would be drawn
    // at the polygon's centroid, which is the dot, on top of the two centres.
    { points: CIRCLE },
  ],

  players: [
    // Own five, exactly the five bullets of "The standard setup".
    { id: 'C', pos: 'F', at: D_CENTRE },
    // labelHints (W642, 1 Dec 2026, at the ~11 px floor; they replace the W638 hints, which
    // the placer refuses at the larger size). Each reads as its own player with no leader:
    //   boards-side winger: along the boards to his left, outside the shaded circle and clear
    //     of its line (3.3 ft from his glyph against 8.6 from the next);
    //   inside winger: to his left, toward the middle, below the circle (2.3 against 5.4);
    //   slot D: just below him, nearer him than the G (0.8 against 3.4).
    // The other circle's twin uses the near-mirror of each. Without these the W and D labels
    // fell beside the C or under the boards-side D.
    { id: 'W', pos: 'F', at: D_BOARDS_W, label: 'boards-side winger', labelHint: [-24, -1] },
    { id: 'W', pos: 'F', at: D_INSIDE_W, label: 'inside winger', labelHint: [-18, -2] },
    // NO LABEL ON THE BOARDS-SIDE D (W642, 1 Dec 2026). At the floor size "boards-side D" is
    // ~29 ft wide and cannot wrap ("D" alone is refused as a line). The corner leaves no room
    // beside him except toward the centre, and every slot the placer accepts there sat nearer
    // the C's glyph than his (0.8 ft against 15.8 on the first render). A slot between him and
    // the C far enough out to show a leader is nearer the C; one close enough to need none must
    // beat every other player by 2 ft, and his own winger, 1.97 ft nearer the boards and 5.31 ft
    // further up them, is never that much further away. The caption names him ("The boards-side defenceman stands just
    // behind the boards-side winger, nearer your own goal line and on the same wall") and so does the describe.
    { id: 'D', pos: 'D', at: D_WALL_D },
    { id: 'D', pos: 'D', at: D_SLOT_D,   label: 'slot D', labelHint: [-2.5, -6.5] },
    { id: 'G', pos: 'G', at: D_GOALIE },
    // The opposing centre, because a faceoff needs two takers and the section
    // describes the draw as the official dropping the puck between the sticks of
    // two opposing players. Their other four are not drawn: the section describes
    // your alignment here, and drawing theirs would be a second team's coaching
    // choice this document does not make.
    { id: 'C', pos: 'F', team: 'opp', at: A_CENTRE },
  ],
};

const dzoneCleanLoss = {
  id: 'faceoff-dzone-clean-loss',
  title: 'Defensive-zone draw, lost clean',
  owner: 'content/systems/faceoffs.md',
  // Not the contested case: the draw has already gone the other way. "The same
  // defensive-zone alignment on a clean loss", with "the centre picks up the man who
  // beat him" — the puck is theirs, which is why the wingers are releasing at all.
  half: true,
  // W642 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two.
  labelFloor: true,
  width: 900,

  caption:
    'A defensive-zone draw lost clean. Both wingers release to the opposing points on the drop rather' +
    ' than after they see where the puck went — the boards-side winger to the near point, the inside ' +
    'winger the harder job, all the way to the far one. That is the zone call: under man-to-man each ' +
    'winger instead takes the specific opponent they were assigned before the draw and follows that opponent, ' +
    'which may mean staying low, and a hybrid keeps the wingers releasing while the low defender ' +
    'stays glued to a body — so ask which one your team plays. Nobody else moves yet: the centre ' +
    'picks up the player who beat them, the slot defenceman holds the net front rather than chasing the ' +
    'puck to the point, and the boards-side defenceman takes the strong-side corner or half-wall.',

  describe:
    'The defensive-zone draw at the right-hand circle, your own net at the right. Two ' +
    'opposition defencemen have been added at the points, just inside the blue line either side ' +
    'of the middle, and the opposing centre is in the dot. Two routes, both beginning on the drop ' +
    'rather than one after the other: the boards-side winger leaves the outer hash marks and ' +
    'goes straight up the ice to the near point; the inside winger leaves the inner hash marks ' +
    'and goes diagonally across to the far point on the other side of the ice. Each route runs ' +
    'at the defenceman it is going to and stops a few feet short of them, ending in two short bars ' +
    'across the line rather than an arrowhead, because the winger is arriving to take that man ' +
    'rather than skating past. The centre, the slot defenceman ' +
    'and the boards-side defenceman are drawn where the draw left them.',

  players: [
    { id: 'C', pos: 'F', at: D_CENTRE },
    // Labels (W642, 1 Dec 2026, at the ~11 px floor). "to the near point" takes the placer's
    // slot along the boards, on a leader, beside the near point it names: every hint and both
    // wraps were refused, because the route and the shaded ice leave no room nearer the winger.
    // It still sits nearer the opposing point man than its winger, as at HEAD it sat nearer the
    // C; it no longer touches the C. "to the far point" sits above the far release, left of
    // its winger, on a short leader. "holds / the net front" wraps below and left of the slot
    // D, nearer him than the G (at HEAD the two were level).
    { id: 'W', pos: 'F', at: D_BOARDS_W, label: 'to the near point' },
    { id: 'W', pos: 'F', at: D_INSIDE_W, label: 'to the far point', labelHint: [-22, 4] },
    { id: 'D', pos: 'D', at: D_WALL_D },
    { id: 'D', pos: 'D', at: D_SLOT_D,   label: 'holds the net front', labelHint: [-10, -14], labelWrap: true },
    { id: 'G', pos: 'G', at: D_GOALIE },
    { id: 'C', pos: 'F', team: 'opp', at: A_CENTRE },
    // The two opposing point men. They are in the section by name — the winger is
    // "the first man to the opposing point on a loss", and the danger the release
    // prevents is "a shot from the top of the circle" — and without them the two
    // routes end at empty ice and the reader cannot see what they are racing.
    { id: 'D', pos: 'D', team: 'opp', at: 'point:right' },
    { id: 'D', pos: 'D', team: 'opp', at: 'point:left' },
  ],

  // Not numbered. Numbering would say one release follows the other, and the
  // section's whole instruction is that both happen on the drop, simultaneously,
  // before anyone knows where the puck is.
  //
  // THE ROUTES GO TO THE POINTS, BECAUSE THAT IS THE SECTION'S OWN SENTENCE.
  // "Defensive-zone draws" leads its clean-loss list with "**Both wingers go
  // straight to the points.**"; the ```facts``` block above it repeats it as "On a
  // clean loss, both wingers go to the points on the drop"; and "The standard
  // setup" calls the boards-side winger "the first man to the opposing point on a
  // loss". So the destination is not a drawing choice, and a route that finishes
  // anywhere else is teaching something the document does not say.
  // (Quoted rather than cited by line: four line numbers stood here and all four
  // had gone stale, pointing into unrelated paragraphs.)
  //
  // WHAT THE ARRIVAL TEST ACTUALLY IMPLIES HERE. The test is THE ARRIVAL INVARIANT,
  // stated normatively above `playSvg` in scripts/lib/rink.mjs and enforced by
  // scripts/check-arrivals.mjs. Not restated here — this was one of four verbatim
  // copies, and the copy here also stated a STRONGER form of (a) than the invariant
  // supports: "fails (a) at every distance" drops the caveat that (a)'s reach is
  // unbounded and therefore advisory, never a build failure.
  // On THIS play the two forms are jointly unsatisfiable by any arrow-headed route, and
  // that is the whole finding rather than a tuning problem. The aim point IS the
  // defenceman, so an on-bearing tip has a miss of ~0 and fails (a) at every
  // distance; the only way to pass (a) is to bend the route off the man, and the
  // only way to pass (b) is to stop far enough short that the arrowhead is no
  // longer near him. Both bought compliance by drawing the wrong play. At the
  // ±9 version the tips sat 11.40 ft out at (32, ±29) — 11.4 ft from the point
  // men, 39° off bearing, short of the blue line and 9 ft outside their man
  // toward the boards. The picture passed the test and lost the lesson.
  //
  // `pressure` is the answer: a plain line ending in TWO bars, which is §21.1's
  // SUDDEN STOP mark, used here to mean arriving and taking the man. Be exact about
  // what that is and is not — no published key has a two-bar checking-pressure mark.
  // The Hockey Eastern Ontario sheet's "Checking pressure" is ONE bar, §21.1 has no
  // pressure symbol at all, and this corpus does not offer the one-bar terminal
  // (`rink.mjs`, above `suddenstop`). So a pressure route and a sudden stop draw the
  // same glyph here and are told apart by where the route finishes — the one place
  // these diagrams knowingly draw one mark for two things, disclosed to the reader in
  // reading_ice_hockey_diagrams.md. ⚠️ This note read "one bar" while `pressure` drew
  // two; the repair corrected the count and left "Checking pressure" standing beside
  // it, which asserted a glyph no key publishes. It
  // satisfies (b) by construction — there is no arrowhead to place — and it lets
  // the route run true to the point man and stop short of him, which is what (a)
  // is protecting. The previous note rejected `pressure` by citing this diagram's
  // own `describe` ("forward skating"), which is circular: the describe is ours,
  // and it is updated below to say what is now drawn. The document's own
  // vocabulary supports it too — "Offensive-zone draws" has the wingers "pressure
  // the puck rather than retreating" on a clean loss.
  //
  // Geometry, so the next agent can check rather than trust. Each route runs on
  // the true bearing from its winger to its point man and stops 5.5 ft short of
  // the anchor, expressed as an offset FROM `point` so it holds wherever the blue
  // line moves to:
  //   boards-side  (74.69, 38.97) -> (30.14, 21.96), bearing to (25, 20)
  //   inside       (74.69,  5.03) -> (29.91, -17.53), bearing to (25, -20)
  // The opposition triangle has its apex at cy + 3.6 and its base at cy - 1.8,
  // half-width 3.118, stroke 0.8, so a straight edge carries 0.4 ft of ink. At
  // 5.5 ft out on that bearing the line's end — and both ends of the 4 ft bar
  // drawn square across it, `bar()` being +/-2 ft — clear the nearer edge of that
  // triangle's ink by between 2.91 and 3.55 ft, the tightest being the outboard
  // end of the boards-side bar. The line stops visibly AT the man without
  // touching him, which is the whole reading of a checking-pressure mark.
  //
  // This is NOT the loose-puck false positive that clears the tie-up diagram
  // below. There, both routes aim at a puck lying on the dot and the two centres
  // merely happen to be near it. Here the aim point IS the defenceman — which is
  // exactly why the notation, and not the geometry, had to give.
  routes: [
    { from: D_BOARDS_W, to: { at: 'point:right', dx: 5.14, dy: 1.96 },  kind: 'pressure' },
    { from: D_INSIDE_W, to: { at: 'point:left',  dx: 4.91, dy: 2.47 },  kind: 'pressure' },
  ],
};

const dzoneTieUp = {
  id: 'faceoff-dzone-tie-up',
  title: 'Defensive-zone draw, tied up',
  owner: 'content/systems/faceoffs.md',
  half: true,
  // W642 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two.
  labelFloor: true,
  width: 900,

  caption:
    'A defensive-zone draw on a tie-up, which is the most likely of the three outcomes — a ' +
    'coaching estimate rather than a counted figure. A tied-up draw is a loose puck in a two-foot ' +
    'area with eight players around it, and it belongs to whoever moves first. The two arrows are the' +
    ' inside winger and the boards-side defenceman, the two this alignment usually sends at it ' +
    '— which is a coaching default rather than a rule, so which two go depends on what your ' +
    'team actually runs. Whoever has eyes on the puck calls it: "Loose!"',

  describe:
    'The defensive-zone draw at the right-hand circle, your own net at the right, at the instant the two centres ' +
    'have tied each other up and the puck is loose on the dot. Two forward-skating routes, both ' +
    'beginning on the drop: the inside winger comes up from the inner hash marks toward the dot, ' +
    'and the boards-side defenceman comes down from the wall toward it. Both finish short of the ' +
    'two centres rather than on them. The boards-side winger, the slot defenceman and the ' +
    'goalie hold their positions in the picture; the instruction is that ' +
    // W643 (2 Dec 2026): this read "the two drawn are the two nearest to it", and the caption
    // "usually the two closest bodies in this alignment". Measured from the dot (69, 22): inside
    // winger 17.90 ft, boards-side winger 17.90 ft, boards-side D 18.60 ft — the undrawn winger is
    // nearer than the drawn D. Both now say who the alignment SENDS, which is the coaching claim.
    'everyone jumps on a tied-up puck, and the two drawn are the two this alignment usually sends at it.',

  players: [
    { id: 'C', pos: 'F', at: D_CENTRE },
    { id: 'W', pos: 'F', at: D_BOARDS_W },
    // NO LABELS ON THE TWO ARROWED PLAYERS (W638, 1 Dec 2026; heading reworded W643, because the
    // boards-side D is not one of the two nearest — see the describe). The D's "nearest body" was drawn
    // at (87.41, 20.75), 16 ft from the D at (80, 37) and nearer the C than the D, so it read as
    // the centre's. A 1 ft hint grid (W404), a route-owner skip (W405, rejected) and a shortened
    // "nearest" all failed: the only slot that reads as the D's crosses the goal line and the
    // circle. The W's label alone would say only the winger jumps, so both go. The caption
    // names both arrows ("the inside winger and the boards-side defenceman, the two this alignment
    // usually sends at it"), and the describe does too.
    { id: 'W', pos: 'F', at: D_INSIDE_W },
    { id: 'D', pos: 'D', at: D_WALL_D },
    { id: 'D', pos: 'D', at: D_SLOT_D },
    { id: 'G', pos: 'G', at: D_GOALIE },
    { id: 'C', pos: 'F', team: 'opp', at: A_CENTRE },
  ],

  // Both stop short of the dot but stay aimed at it — extend either line and it
  // passes within 1.53 ft of (69, 22) from the inside winger and 0.02 ft (W647; was 0.62) from the
  // defenceman, which at a glyph radius of 2.9 ft is still an arrow pointing at the
  // loose puck. This read "and it arrives at (69, 22)" exactly, and did, from the
  // inside winger's superseded (72.5, 6); he moved 2.19 ft outboard when GATE was
  // re-derived and the aim went with him. They have to stop short: a route ending
  // on the dot terminates between the two centres' glyphs and reads as a
  // collision with them, which is not what "attack the loose puck" means.
  //
  // W647 (4 Dec 2026): the D's route started ON the D's anchor (80, 37) and ran to (74.5, 30).
  // The triangle is drawn over its first 1.4 ft, so the visible line emerged from the triangle's
  // base 1.7 ft from its LEFT corner — the corner nearest the boards-side winger — and at 288 px
  // the tail sat in the gap between the W and the D and could be read as the winger's. It now
  // starts at (80.8, 35.8), 1.44 ft from the D's anchor and still under its glyph, on the
  // bearing to the dot (69, 22); the visible line leaves the base near its MIDDLE (x 80.29),
  // under the D and away from the W. It finishes at (75.4, 29.5), 9.9 ft short of the dot as
  // before, and its extension now passes through the dot rather than 0.62 ft from it. Still
  // attributed to the D by check-arrivals (1.44 ft < ARRIVAL.glyph 2.9; the W is 6.88 ft away).
  routes: [
    { from: D_INSIDE_W, to: { at: DOT, dx: 1.8, dy: -8 }, kind: 'skate' },
    { from: { at: DOT, dx: 11.8, dy: 13.8 }, to: { at: DOT, dx: 6.4, dy: 7.5 }, kind: 'skate' },
  ],
};

const ozoneAlignment = {
  id: 'faceoff-ozone-alignment',
  title: 'Offensive-zone draw alignment',
  owner: 'content/systems/faceoffs.md',
  half: true,
  // W642 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two.
  labelFloor: true,
  width: 900,

  // W473 (18 Nov 2026): "at the right-hand circle" -> "at the circle on your left as you
  // attack". DOT is 'faceoff-dot:right', resolve()'s +y, the TOP of the picture; facing the
  // opposition net at the right, the top is your LEFT — the frame faceoffs.md itself uses
  // ("as you stand at the dot facing the opponent's end"). The four offensive-zone describes
  // said "right-hand end-zone circle" and now say "upper ... on your left". The defensive-
  // zone diagrams keep "right-hand"/"left-hand": there your own net is at the right, you face
  // -x, and the top IS your right.
  caption:
    'An offensive-zone draw, frozen before the drop, at the circle on your left as you attack. Both defencemen are up' +
    ' at the points — the area just inside the blue line, not the line itself. The draw-side one is ' +
    'the shooter, with their feet already set and their stick already loaded; the far one holds the line ' +
    'as the safety against a counterattack. This is the common default and not a rule; every team’s ' +
    'alignment differs, so ask what yours runs.',

  describe:
    'The attacking half of the rink, the opposition net at the right, the draw at the upper ' +
    'end-zone circle, on your left as you attack. Five own players: the centre in the dot on the blue-line side of it; the ' +
    'boards-side winger level with the dot at the outer hash marks, close to the wall; the ' +
    'inside winger level with the dot at the inner hash marks; the strong-side defenceman at the ' +
    'point on the draw side, just inside the blue line; the weak-side defenceman at the far ' +
    'point. Two ' +
    'opposition players are drawn, the opposing centre in the dot and the goalie in the ' +
    'crease; the rest of the defending five are drawn in the defensive-zone diagram instead. ' +
    'No routes: this is a still shape at the moment before the drop.',

  players: [
    { id: 'C', pos: 'F', at: A_CENTRE },
    { id: 'W', pos: 'F', at: A_BOARDS_W, label: 'boards-side winger' },
    // labelHint (W647, 4 Dec 2026): the placer's own slot had the baseline at y -5.74, so the
    // words sat across the lower circle's top hash marks (x 66.21 and 71.79, y -5 to -7) with a
    // leader up to the W. 2.2 ft higher (baseline -3.57) they clear the ticks and sit directly
    // under their own W with no leader.
    { id: 'W', pos: 'F', at: A_INSIDE_W, label: 'inside winger', labelHint: [0, -8.6] },
    // "Strong-side defenceman — at the point on the draw side, feet already set,
    // stick already loaded. This is the shooter."
    // labelWrap (W642, 1 Dec 2026): on two lines under the D at the ~11 px floor. On one line
    // it ran out across the centre circle as well as the blue line.
    { id: 'D', pos: 'D', at: 'point:right', label: 'the shooter, feet set', labelWrap: true },
    // "Weak-side defenceman — at the far point, holding the line as the safety
    // against a counterattack."
    { id: 'D', pos: 'D', at: 'point:left',  label: 'holds the line' },
    { id: 'C', pos: 'F', team: 'opp', at: D_CENTRE },
    { id: 'G', pos: 'G', team: 'opp', at: D_GOALIE },
  ],
};

const neutralZoneAlignment = {
  id: 'faceoff-neutral-zone',
  title: 'Neutral-zone draw alignment',
  owner: 'content/systems/faceoffs.md',
  // Full sheet: the shape only makes sense if you can see how far back the
  // defencemen are, and their reference point is the far blue line.
  half: false,
  width: 980,

  caption:
    'A neutral-zone alignment, drawn at centre ice so the whole sheet is visible; you attack to the ' +
    'right. Both wingers are wide in their own lanes, level with or just behind the dot, and both ' +
    'defencemen are back toward their own blue line, one either side of the middle. That depth is the' +
    ' argument for taking risks here: a lost neutral-zone draw costs you almost nothing so long as ' +
    'your defencemen are already gapped up to meet the rush. A coaching default rather than a rule, ' +
    'and every team’s differs.',

  describe:
    'The full sheet, your own net at the left, attacking to the right. The draw is at the centre ' +
    'dot. Five own players: the centre in the dot on their own side of it; the two wingers wide in ' +
    'their lanes, one either side of the middle and well outside the centre circle, level with ' +
    'or a stride behind the dot; the two ' +
    'defencemen well back, just in front of their own blue line, one either side of the middle ' +
    'of the ice. The own goalie is in the crease at the left. One opposition player is ' +
    'drawn, the opposing centre, on the far side of the dot. No routes: this is a still shape at ' +
    'the moment before the drop.',

  players: [
    // Centre ice, so nothing is sided: the centre stands on his own side of the
    // dot, which here is the defensive side.
    { id: 'C', pos: 'F', at: { at: 'centre-ice', dx: -STICK } },
    // "Both wingers wide, level with or just behind the dot, in their lanes."
    // Wide is 30 ft off the middle, which is outside the 15 ft centre circle and
    // still 12.5 ft off the boards at y ±42.5; a stride behind is 2 ft.
    // labelHint: above this winger, toward the boards; below it the label spanned both
    // neutral-zone dots on this side (faceoff-dot census, 27 Oct 2026).
    { id: 'W', pos: 'F', at: { at: 'centre-ice', dx: -2, dy: 30 },  label: 'wide, in their lane', labelHint: [0, 7] },
    { id: 'W', pos: 'F', at: { at: 'centre-ice', dx: -2, dy: -30 }, label: 'wide, in their lane' },
    // "Both defencemen back toward your own blue line, one either side of the
    // middle." point:right:far and point:left:far are the far blue line's two
    // point positions, (-25, +-20); the dy pulls them in toward the middle,
    // because "either side of the middle" is a narrower instruction than the
    // point, and the dx puts them a stride in front of their own line.
    { id: 'D', pos: 'D', at: { at: 'point:right:far', dx: 2, dy: -8 }, label: 'ready for the rush' },
    { id: 'D', pos: 'D', at: { at: 'point:left:far',  dx: 2, dy: 8 } },
    // The far-end crease. 'crease' is not a sided position, so the middle segment
    // of the name is inert and only ':far' does any work — it mirrors x.
    { id: 'G', pos: 'G', at: { at: 'crease:right:far', dx: -0.5 } },
    { id: 'C', pos: 'F', team: 'opp', at: { at: 'centre-ice', dx: STICK } },
  ],
};

const goaliePulled = {
  id: 'faceoff-goalie-pulled',
  title: 'Draw with the goalie pulled',
  owner: 'content/systems/faceoffs.md',
  // Full sheet, unlike the other end-zone diagrams. The whole subject of this one
  // is a goaltender who is not there, and on the attacking half alone his absence
  // is invisible — the picture would be the offensive-zone alignment plus one
  // skater, and the caption would be carrying the entire claim on its own.
  half: false,
  width: 980,

  caption:
    'An offensive-zone draw with your own goalie pulled for an extra attacker: your own net, at ' +
    'the far end of the picture, is empty. The extra attacker is drawn at the net front; the high ' +
    'slot is their other usual place, and both defencemen are at the points. The centre is under ' +
    'maximum pressure to win it back cleanly, because there is no safe outlet and no recovery from a ' +
    'loss. A goalie may not take part in a faceoff in any case: the NHL and IIHF books both say ' +
    'so in the same words, at Rule 76.1. The alignment is a default rather than a rule, so ask what ' +
    'your team runs with six skaters out.',

  describe:
    'The full sheet, attacking to the right, the draw at the upper end-zone circle, on your left, in the ' +
    'attacking zone. Your own net, at the left, has no goalie in it. Six own skaters: the ' +
    'centre in the dot on the blue-line side; the boards-side winger at the outer hash marks; the ' +
    'inside winger at the inner hash marks; the extra attacker at the net front, just outside the ' +
    'crease and off to the draw side; and both defencemen at the points, just inside the ' +
    'attacking blue line. Two opposition players are drawn, the opposing centre in the dot and ' +
    'their goalie in the crease. No routes: this is a still shape at the moment before the drop.',

  players: [
    { id: 'C',  pos: 'F', at: A_CENTRE },
    { id: 'W',  pos: 'F', at: A_BOARDS_W },
    { id: 'W',  pos: 'F', at: A_INSIDE_W },
    // "The extra attacker usually goes to the net front or the high slot." Net
    // front, offset off the middle so the glyph clears the goaltender's — a sixth
    // attacker standing on the goalie is not what "net front" means.
    // W645 (3 Dec 2026): "extra attacker" label REMOVED. At the full-sheet size it is ~33 ft
    // wide and no slot beside this F reads as his: the placer's slot sat directly under the
    // C pair (2.7 ft from the C's ink, 4.8 from the F's), hints above F still ran under the C
    // or lost the leader so it read as the opposing centre's, and left/below are the W and
    // the crease. The caption ("The extra attacker is drawn at the net front") and describe
    // carry it, and this is the only F on the sheet. Do not re-add without a slot that wins.
    { id: 'F',  pos: 'F', at: { at: 'net-front', dx: -4, dy: 4.5 } },
    // "Both defencemen are at the points."
    { id: 'D',  pos: 'D', at: 'point:right' },
    { id: 'D',  pos: 'D', at: 'point:left' },
    { id: 'C',  pos: 'F', team: 'opp', at: D_CENTRE },
    { id: 'G',  pos: 'G', team: 'opp', at: 'crease' },
  ],
};

// ---------------------------------------------------------------------------
// WHERE THE DRAW GOES — "What sends the draw to which spot".
//
// THE RENDERER HAS NO POINT-MARKER PRIMITIVE, and this section is entirely about
// points. The only two ways to mark a spot are a player glyph, which claims a
// player who is not there, and a `zones` entry, whose label is written at the
// polygon's VERTEX MEAN. The corpus already settled this: `offside-faceoff-location`
// in rules_primer.mjs marks two draw spots with small boxes, and records why that
// is honest — "a marked box is not a painted line: the faceoff spots are already
// drawn on the ice by the renderer, and these boxes only say which one the rule
// sends you to." Same construction here, and for the same reason.
//
// EVERY BOX IS DELIBERATELY ASYMMETRIC ABOUT ITS DOT. The label lands at the
// vertex mean with no collision handling, so a box centred on its spot writes its
// own label over the spot it is pointing at. Each box below puts its dot a couple
// of feet inside one edge, which pushes the mean — and therefore the text — clear.
//
// NO SKATERS AND NO PUCK. The four boxes are four DIFFERENT stoppages, not one
// play. A puck would anchor the picture to whichever one it sat nearest, and a
// skater would say a particular player was heading for a particular spot. The
// section's own instruction — start skating to the spot before the whistle
// finishes — is carried by the caption instead, because the picture cannot say it
// four times at once.
//
// TWO GOALTENDERS WERE TRIED HERE AND REMOVED, and the reason is worth recording
// because it is a property of the notation rather than of this diagram. A full
// sheet with four boxes on it is perfectly symmetrical, so the reader cannot tell
// "your own end" from "the end you are attacking" — and three of the four labels
// need that. A goaltender looked like the fix. It is not: the glyph is a bare
// letter with NO TEAM VARIANT, and `rink.mjs` says why in terms — "which net a
// goaltender is standing in settles whose they are." In this picture nothing
// settles which net is whose, so two identical Gs answer the question with the
// question. Orientation is therefore the caption's job here, as it is in every
// full-sheet diagram in the corpus.
// ---------------------------------------------------------------------------

// Our own end is at the LEFT of a full sheet (negative x), the end we attack at
// the right. ':far' mirrors x; 'faceoff-dot' is sided in y, so the middle token is
// the side and the last is the end.
const OUR_DOT   = 'faceoff-dot:right:far';   // (-69, 22)
const THEIR_DOT = 'faceoff-dot:left';        // (69, -22)
const NZ_DOT    = 'neutral-dot:right';       // (20, 22) — outside THEIR blue line

const whereTheDrawGoes = {
  id: 'faceoff-where-the-draw-goes',
  owner: 'content/systems/faceoffs.md',
  title: 'Where the draw goes',
  half: false,
  width: 1100,

  // SHORTENED 23 Oct 2026 (1,577 chars, the second-longest voiced caption). Every rule limb
  // is kept because rules_primer.md also hosts this diagram and voices none of the
  // choice-of-dot or USA Hockey divergences in the chunks either side of it; faceoffs.md
  // voices them all in the facts block that follows. Cut: "drawn on one sheet" and
  // wording only. The "your opponents" gloss on who chooses is load-bearing — see below.
  // ⚠️ "One of the two spots THERE", never "one of ITS two spots": "its" lands on "a
  // penalty you took", the noun just before it.
  // ⚠️ SHORTENED AGAIN 24 October 2026 (1,410 chars). Every rule limb is still kept, for the
  // reason above: the rules_primer.md render (24 Oct) voices only the NHL power-play and icing
  // choices and the two offside cases in chunks 098-099, and none of the USA Hockey or Hockey
  // Canada divergences. Cut: the picture notes ("drawn here on the lower side", "the boxes are
  // markers, not paint", "the end you are attacking at the right") and wording only. The HC
  // sentence on who declares the dot is unchanged.
  caption:
    // ✂️ W290, 11 November 2026 (1,069 -> ~1,000): wording only, no limb cut. Both hosts rendered:
    // faceoffs.md chunk 008 and rules_primer.md chunk 103 voice the NHL/IIHF dot choice, but it is kept
    // for the "your opponents here" gloss; neither host voices the shot-or-passed offside limb or the
    // USA Hockey goalie-freeze limb beside the marker in spoken prose, so both stay. (SUPERSEDED by
    // W297, below: both hosts now voice both limbs, and both are cut.)
    'Four common stoppages and where each sends the draw — four separate ' +
    'situations, not one play. Your own end is at the left. At centre ice: the start of every ' +
    'period, and after every goal. In your own end: an icing you caused, or a penalty you ' +
    'took. Only one of the two spots there is boxed, because the rule names the END, not the dot; ' +
    // ⚠️ SHORTENED AGAIN 8 November 2026 (1,274 chars). HOST CHANGE since 24 October: rules_primer.md
    // now voices the Hockey Canada and USA Hockey dot-choice limbs in the paragraph directly after the
    // marker (rules_primer.md:925 -- HC 6.4(b) "only in Junior and Senior, after an icing or a time
    // penalty, and only if you name the dot before the change"; "USA Hockey and CARHA give none"), and
    // faceoffs.md voices both in the facts block directly after it (:151-152). So the USA Hockey / HC
    // dot-choice sentence is cut; the NHL/IIHF clause stays because its "your opponents here" gloss
    // applies the rule to the picture. The comment on HC 6.4(b) below records why that sentence once
    // said "they": it is kept for the reasoning, the sentence itself is gone. KEPT: the USA Hockey
    // last-play / attacker-caused limb, because rules_primer.md voices no 612 anywhere near the marker;
    // and the shot-or-passed offside limb, because rules_primer.md carries it only in a table.
    // (Both KEPT limbs were cut in W297 once both hosts voiced them; see the ✂️ W297 note below.)
    'under the NHL and the IIHF the attacking team — your opponents here — picks which. ' +
    // ⚠️ THIS SAID "only if YOU tell the referee", in a caption whose own framing is
    // "an icing you caused, or a penalty you took". HC 6.4(b) gives the choice to the
    // "attacking (non-offending) team" (hc.txt:4857), so in the situation DRAWN it belongs
    // to the reader's OPPONENTS -- and so does the duty to declare it. The identical
    // inversion was found and fixed in `faceoff-strong-side-dot` and in three layers of
    // faceoffs.md IN THIS SAME ROUND, and left standing here. The clause immediately above
    // already said "the attacking team chooses" for the NHL and IIHF, so the caption also
    // contradicted itself.
    // ✂️ W297, 12 November 2026 (1,021 -> 739): two limbs cut, after both hosts were made to voice
    // them in the chunk after the caption's. CUT (1) the shot-or-passed offside limb, now voiced in
    // faceoffs.md's facts block (the "Never: Go offside by firing the puck" line, chunk 008, caption
    // at 007) and in rules_primer.md's paragraph after the marker (chunk 103, the caption's own chunk,
    // with the table row "Offside — passed or shot in" at 104). CUT (2) the USA Hockey 612(b)/(c)
    // limb, now voiced in a faceoffs.md facts Rule line (chunk 008) and in the same rules_primer.md
    // paragraph (chunk 103). KEPT: the NHL/IIHF dot-choice clause and its "your opponents here" gloss.
    'Outside the blue line you ' +
    'were attacking: an unintentional offside where the puck was carried over. In the ' +
    // W300, 12 November 2026: this said "or ANY other stoppage between the end-zone dots and the
    // end boards", which drops NHL 76.2's "unless otherwise expressly provided by these rules": an
    // attacker's high stick (NHL 80.2) or hand pass (NHL 79.3) in its attacking zone draws in the
    // neutral zone, and an attacker's penalty in its own end. Now limited to stoppages your team did
    // not cause.
    'end you are attacking: a goalie freeze, or another stoppage your team did not cause between ' +
    'the end-zone dots and the end boards, which the NHL and the IIHF draw at the spot on the side ' +
    'it happened. ' +
    'These four are the common ones, not the whole rule.',

  describe:
    'The full sheet, your own net at the left and the net you are attacking at the right. No ' +
    'players and no puck are drawn. Four spots are marked with boxes and labelled. One is the ' +
    'centre dot, labelled "after a goal". One is the upper end-zone faceoff spot in your own end, ' +
    'labelled "icing or penalty". One is the upper neutral-zone dot just outside the blue line ' +
    'you were attacking, labelled "carried offside". One is the lower end-zone faceoff spot in ' +
    'the end you are attacking, labelled "goalie freeze". Each label sits a few feet to one side ' +
    'of the spot it marks rather than on top of it.',

  zones: [
    // CENTRE ICE. Box 18 x 18, with the dot 1 ft inside its top edge, so the mean —
    // and the label — falls 8 ft below the dot and inside the centre circle.
    {
      points: [
        { at: 'centre-ice', dx: -9, dy: -17 },
        { at: 'centre-ice', dx: 9, dy: -17 },
        { at: 'centre-ice', dx: 9, dy: 1 },
        { at: 'centre-ice', dx: -9, dy: 1 },
      ],
      label: 'after a goal',
      // labelDx/labelDy (W403): at the box's mean the bold blue words sat inside the
      // centre circle with its blue arc (same colour) through both ends and the red line
      // through the middle "a". 29 ft of type cannot fit inside a 30 ft circle, so they
      // sit just below it, overlapping the box's lower edge, with the word space after
      // "after" on the red line.
      labelDx: 2.03,
      labelDy: -11.4,
    },
    // YOUR OWN END. The rule names the end, not the dot, so one of the two is boxed
    // as a concrete instance and the caption carries who picks. Label pushed 7 ft
    // toward the middle of the ice, where it crosses only the faceoff circle and
    // not the net.
    {
      points: [
        { at: OUR_DOT, dx: -9, dy: 2 },
        { at: OUR_DOT, dx: 9, dy: 2 },
        { at: OUR_DOT, dx: 9, dy: -16 },
        { at: OUR_DOT, dx: -9, dy: -16 },
      ],
      label: 'icing or penalty',
    },
    // OUTSIDE THE BLUE LINE YOU WERE ATTACKING. `neutral-dot` sits 5 ft outside the
    // blue line, in the neutral zone, which is where Rule 83.6 puts a carried-in
    // offside. Label 7 ft toward the middle again.
    {
      points: [
        { at: NZ_DOT, dx: -6, dy: 2 },
        { at: NZ_DOT, dx: 6, dy: 2 },
        { at: NZ_DOT, dx: 6, dy: -16 },
        { at: NZ_DOT, dx: -6, dy: -16 },
      ],
      label: 'carried offside',
      // labelDx/labelDy (W403): centred on the box the bold blue words ran across the
      // blue line (same colour) through "offside". At 36.8 ft they cannot fit in the
      // 24 ft between the red and blue lines, so the word space is put ON the blue line:
      // "carried" over the box, "offside" just over the line — and raised half a foot
      // off the centre circle's arc.
      labelDx: 4.79,
      labelDy: 0.5,
    },
    // THE END YOU ARE ATTACKING, lower side. Mirrored: the dot sits 2 ft inside the
    // BOTTOM edge so the label is pushed up toward the middle rather than into the
    // boards.
    {
      points: [
        { at: THEIR_DOT, dx: -9, dy: -2 },
        { at: THEIR_DOT, dx: 9, dy: -2 },
        { at: THEIR_DOT, dx: 9, dy: 16 },
        { at: THEIR_DOT, dx: -9, dy: 16 },
      ],
      label: 'goalie freeze',
    },
  ],
};

// ---------------------------------------------------------------------------
// STRONG SIDE — "Handedness and which side you're strong on".
//
// THE SAME CENTRE IS DRAWN TWICE, once at each circle in his own end, and that is
// the whole construction. A backward pull on the backhand goes to a fixed side of
// the PLAYER, and he faces his opponents' end at both circles — so the identical
// motion carries the puck to the boards at one circle and into the middle at the
// other. Both routes below therefore have the SAME displacement, (5.8, 11) ft from
// the centre's own position, and if one is ever changed the other must change with
// it or the picture stops making its point.
//
// HANDEDNESS IS NOT NAMED, deliberately. The section states the coaching mapping —
// right shot on the right side — and then flags that its sources "do not spell out
// the reference frame", offering instead a self-test that depends on nobody's
// convention: your strong side is the circle where your natural backward pull sends
// the puck toward the boards. That self-test is what is drawn, so the picture does
// not need the mapping and does not assert it.
//
// The pull is drawn with the key's PASSING symbol — a dashed line and an arrowhead
// — which is this corpus's mark for a puck travelling without a stick on it. It is
// not a shot and it is not a player skating.
// ---------------------------------------------------------------------------

// The same displacement from each dot: back toward his own goal line and to the
// same side of his body. 4 ft of "back" and 16 ft of "across".
//
// ⚠️ THESE WERE 5.8 AND 11, AND THE PICTURE DID NOT DELIVER EITHER CLAIM. At that
// size both arrows finished INSIDE their own faceoff circle — 14.9 ft from the dot
// against the circle's 15 — so the one labelled "pulls to the boards" stopped 8 ft
// short of the boards and the one labelled "pulls to the middle" never left its
// circle. Found by rendering it and looking; the arithmetic had been checked and
// was correct about the thing it checked, which was that the two displacements were
// equal. At 4 and 16 both tips are 18 ft from their dot, so both are outside the
// circle: the upper finishes 4 ft off the dasher, and the lower in the slot in
// front of the net and 10.6 ft clear of the goaltender.
const PULL_DX = 4;
const PULL_DY = 16;

const STRONG_C = { at: DOT, dx: STICK };                          // (73.2, 22)
const WEAK_C   = { at: 'faceoff-dot:left', dx: STICK };           // (73.2, -22)

const strongSideDot = {
  id: 'faceoff-strong-side-dot',
  owner: 'content/systems/faceoffs.md',
  title: 'Your strong-side circle',
  half: true,
  // W642 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two.
  labelFloor: true,
  width: 900,

  caption:
    // ✂️ W290, 11 November 2026 (1,015 -> ~895): the picture description only. The book-by-book
    // choice of dot is kept verbatim -- faceoffs.md chunks 018-020 voice none of it.
    // ✂️ W465 (18 November 2026): picture narrative compressed and "the safest place it can go"
    // cut -- faceoffs.md's strong/weak-side bullets voice "safest part of the ice" and "worst place
    // it can go" in the chunk before the caption's. "That difference is what makes a choice of dot
    // worth more than it looks" cut -- the bullet straight after the marker says it, in the
    // caption's own chunk. The book-by-book choice of dot is kept verbatim.
    'Which of the two circles in your own end is your strong side. The same centre makes the same ' +
    'backhand pull at each circle: at one it sends the puck toward the boards, at the other toward ' +
    'the middle, and a defensive-zone draw won into the slot ' +
    // SHORTENED 8 November 2026 (1,244 chars). Cut: the self-test sentence and the reason no
    // handedness is drawn -- both voiced in the paragraph directly above the marker
    // (faceoffs.md:389, the Flagged note: the sources give no reference frame, and the self-test
    // verbatim; facts :374). The "no handedness drawn" picture disclosure is kept. KEPT IN FULL: the
    // book-by-book choice of dot, because the only host voices nothing book by book near the marker
    // (:394 says only that the rules letting you choose are "worth more than they look").
    // The picture disclosure moved to the end so "That difference" keeps its antecedent.
    // W297, 12 November 2026 (905 -> 883): "the team that did not cause the stoppage" -> "the attacking
    // team", the words NHL and IIHF 81.2 and 63.8 use ("the attacking team will have the choice of which
    // end zone dot"), and the words `faceoff-where-the-draw-goes` and faceoffs.md's body use. The old
    // paraphrase named a test neither book writes; in the icing, power-play and 63.8 cases the two
    // describe the same team, so this is a consistency fix, not a reversal.
    'is barely better than a loss. Only some books give a team the choice of dot: the NHL and the IIHF to the attacking ' +
    'team, USA Hockey none at all, and Hockey Canada only after an icing or a ' +
    'time penalty, only in Junior and Senior divisions, and only to the attacking non-offending team,' +
    ' which loses it unless it tells the referee the dot it wants before the line change procedure ' +
    'starts (Rule 6.4(b)). No handedness is drawn here, so read none into it.',

  describe:
    'The defending half of the rink, your own net and goalie at the right, both end-zone ' +
    'circles visible. The same centre is drawn at both dots, each time on the goal-line side of ' +
    'the spot with an opposing centre facing them on the far side of it. From each of the two own ' +
    'centres a dashed line with an arrowhead runs back and across at the same angle, showing the ' +
    'puck pulled backwards. From the upper circle it finishes out toward the side boards; from ' +
    'the lower circle the identical line finishes in open ice toward the middle, in front of the ' +
    'net. No other skaters are drawn.',

  players: [
    // labelHint + labelWrap (W642, 1 Dec 2026): on two lines, goal-line side of this centre,
    // so the words are nearer him than the opposing centre (2.8 ft against 4.8). Centred under
    // the pair, as at HEAD, they were level with both. The lower label has no such slot (the
    // corner refuses it) and stays centred under its pair, level, as at HEAD.
    { id: 'C', pos: 'F', at: STRONG_C, label: 'pulls to the boards', labelHint: [10, -11], labelWrap: true },
    { id: 'C', pos: 'F', at: WEAK_C,   label: 'pulls to the middle' },
    { id: 'C', pos: 'F', team: 'opp', at: { at: DOT, dx: -STICK } },
    { id: 'C', pos: 'F', team: 'opp', at: { at: 'faceoff-dot:left', dx: -STICK } },
    { id: 'G', pos: 'G', at: D_GOALIE },
  ],

  // Not numbered: neither pull comes before the other. They are one motion drawn at
  // two places.
  //
  // The upper route finishes at (77.2, 38), which at that x is 4 ft short of the
  // dasher — unmistakably outboard, and 18 ft from its dot, so outside the 15 ft
  // circle. The lower finishes at the identical offset from its own dot, (77.2, -6),
  // which is in the slot in front of the net: 10.6 ft from the goaltender's glyph,
  // which is close enough to read as "toward the net" and far enough not to read as
  // a pass to him.
  routes: [
    { from: STRONG_C, to: { at: DOT, dx: STICK + PULL_DX, dy: PULL_DY }, kind: 'pass' },
    { from: WEAK_C,   to: { at: 'faceoff-dot:left', dx: STICK + PULL_DX, dy: PULL_DY }, kind: 'pass' },
  ],
};

// ---------------------------------------------------------------------------
// TWO OFFENSIVE-ZONE SET PLAYS — "Set Plays / Offensive-zone plays".
//
// Drawn as a PAIR, because the section defines the second by what it fixes in the
// first: the winger walk-out is "better than the D one-timer against a team that
// immediately pressures the point, because you're attacking the space they
// vacated". One picture cannot hold two different point-pressure states.
//
// THE INSIDE WINGER IS NOT DRAWN ON THE HASH MARKS IN THE ONE-TIMER, and this is
// the one thing in the pair that had to be decided rather than measured. Drawn at
// his alignment position, (63.31, 5.03), he sits about 2 ft from the line a
// strong-side point shot takes to the net — that is not a drawing artefact, it is
// the geometry of the play, and it is the section's own stated weakness of it:
// "the inside winger's shooting lane needs to be cleared by someone." A picture
// cannot show a lane being cleared and a shot going down it at the same instant.
// So these are plays drawn a beat AFTER the drop — the alignment before the drop is
// `faceoff-ozone-alignment` beside them — the winger is drawn already out of the
// lane, and the caption says so rather than the picture pretending to.
//
// WHERE the winger goes next is deliberately not drawn. The section now says the inside
// winger steps out of the shot's line on the drop, "usually to the net front to screen
// the goalie, staying off them" — so the lane is cleared by the winger moving, never by
// moving a defender. The caption says that in words; a route would have fixed one answer.
//
// NEITHER PLAY IS NUMBERED. Both were, and the badges are set a fixed distance
// along each route from its start, so on the one-timer the shot's badge landed
// beside the pull-back's arrowhead at the same defenceman — two numbers 4 ft apart,
// on different routes, at the busiest point in the picture. The notation already
// carries the order: you cannot shoot the puck before it reaches you.
// ---------------------------------------------------------------------------

const OT_WINGER = { at: DOT, dx: -3, dy: -28 };        // (66, -6) — already clear of
                                                        // the shooting lane
const OT_SHOOTER = 'point:right';                       // (25, 20)

const ozoneDOneTimer = {
  id: 'faceoff-ozone-d-one-timer',
  owner: 'content/systems/faceoffs.md',
  title: 'Offensive-zone draw back to the point',
  half: true,
  // W642 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two.
  labelFloor: true,
  width: 900,

  caption:
    // W602 (21 Nov 2026), caption-echo census: the play's description and "usually to the net
    // front to screen the goalie, staying off them" are CUT; faceoffs.md's "The D one-timer."
    // paragraph two blocks above the marker says both, word for word.
    // W604 (21 Nov 2026), short-caption echo: the step-out explanation CUT -- "The D one-timer." paragraph
    // two blocks above the marker and the facts Risk: line say it. Coaching-choice hedge kept verbatim.
    'The D one-timer, a beat after the drop, with the inside winger drawn already stepped out of ' +
    'the shot’s line. ' +
    'Where they go next is not drawn. All of it is a coaching choice ' +
    'and not a rule of hockey — find out what your team runs, and what the call is, before your first' +
    ' shift.',

  describe:
    'The attacking half of the rink, the opposition net and goalie at the right, the draw at ' +
    'the upper end-zone circle, on your left as you attack. Five own players: the centre in the dot on the blue-line ' +
    'side; the boards-side winger at the outer hash marks; the inside winger below the dot line ' +
    'and off to one side of the middle, clear of the shooting lane; and both defencemen at the ' +
    'points just inside the blue line. The opposing centre is on the far side of the dot, and ' +
    'their goalie is in the crease. Two routes. A dashed line runs from the centre in the ' +
    'dot back up the ice to the strong-side defenceman at the near point, stopping short of them. ' +
    'A double line — a shot — runs from that defenceman down to the front of the net, passing ' +
    'about eleven feet clear of the inside winger. No route is drawn for any other player.',

  players: [
    { id: 'C', pos: 'F', at: A_CENTRE },
    { id: 'W', pos: 'F', at: A_BOARDS_W },
    { id: 'W', pos: 'F', at: OT_WINGER, label: 'clear of the lane' },
    { id: 'D', pos: 'D', at: OT_SHOOTER,   label: 'feet already set' },
    { id: 'D', pos: 'D', at: 'point:left', label: 'the safety' },
    { id: 'C', pos: 'F', team: 'opp', at: D_CENTRE },
    { id: 'G', pos: 'G', team: 'opp', at: D_GOALIE },
  ],

  // THE PULL-BACK stops 5 ft short of the defenceman's anchor rather than on it, so
  // the arrowhead sits beside his triangle and not inside it.
  //
  // THE SHOT runs (25, 20) to (77, 1). Its line passes 10.6 ft from the winger's
  // anchor at (66, -6) — 7 ft of clear ice outside his drawn ink — which is how the
  // picture says the lane is open. It finishes 9 ft from the goaltender's glyph: a
  // shot ending at the goaltender is what a shot is, and THE ARRIVAL INVARIANT in
  // scripts/lib/rink.mjs excludes puck routes from both of its forms for exactly
  // that reason — but at (79, 1) the drawn arrowhead TOUCHED the letter, which is a
  // different complaint from the invariant's and only visible in a render.
  routes: [
    { from: A_CENTRE,   to: { at: OT_SHOOTER, dx: 5, dy: 0.25 }, kind: 'pass' },
    { from: OT_SHOOTER, to: { at: 'net-front', dx: -7, dy: 1 }, kind: 'shot' },
  ],
};

const ozoneWingerWalkout = {
  id: 'faceoff-ozone-winger-walkout',
  owner: 'content/systems/faceoffs.md',
  title: 'Offensive-zone draw to the inside winger',
  half: true,
  // W642 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two.
  labelFloor: true,
  width: 900,

  caption:
    // W602 (21 Nov 2026), caption-echo census: the play's description is CUT; faceoffs.md's
    // "The winger walk-out." paragraph above the marker says it nearly word for word.
    'The winger walk-out off an offensive-zone draw; whether the winger then shoots or feeds the slot is ' +
    'not drawn, because the picture stops where the choice begins. Both defencemen stay at the points, one of them as the safety against a ' +
    'counterattack. Every part of this is a coaching choice rather than a rule of hockey, and which ' +
    'play is on is a call rather than an individual read — ask what your team’s are.',

  describe:
    'The attacking half of the rink, the opposition net and goalie at the right, the draw at ' +
    'the upper end-zone circle, on your left as you attack, and the same five own players as the offensive-zone ' +
    'alignment: the centre in the dot on the blue-line side, the boards-side winger at the outer ' +
    'hash marks, the inside winger at the inner hash marks, and both defencemen at the points. ' +
    'The opposing centre is on the far side of the dot, and their goalie is in the crease. ' +
    'Two numbered routes. First, a dashed line runs from the centre in the dot down to the ' +
    'inside winger, stopping about six feet short of them. Second, a plain line with an ' +
    'arrowhead takes that winger about nine feet toward the middle of the ice, finishing level ' +
    'with the middle. Neither defenceman has a route: they hold the points, and nothing is drawn ' +
    'going to the net.',

  numbered: true,

  players: [
    { id: 'C', pos: 'F', at: A_CENTRE },
    { id: 'W', pos: 'F', at: A_BOARDS_W },
    // labelHint (W642, 1 Dec 2026): to his left, no leader. The placer's slot below him ran
    // along the top of the lower faceoff circle at the ~11 px floor; the route arrow shows the
    // direction of the walk-out.
    { id: 'W', pos: 'F', at: A_INSIDE_W, label: 'walks out', labelHint: [-12, -6.5] },
    { id: 'D', pos: 'D', at: 'point:right' },
    { id: 'D', pos: 'D', at: 'point:left', label: 'the safety' },
    { id: 'C', pos: 'F', team: 'opp', at: D_CENTRE },
    { id: 'G', pos: 'G', team: 'opp', at: D_GOALIE },
  ],

  // THE PULL-BACK stops 6 ft short of the winger's anchor, and both ends of that
  // number were set by looking at a render rather than by arithmetic.
  //
  // At 5 ft the arrowhead was drawn TOUCHING the top of his circle: the head is
  // 3.15 ft long and the glyph 2.9 ft in radius, so five feet of clearance from an
  // anchor is not five feet of clearance from what is drawn.
  //
  // At 8 ft it cleared, and then failed the other way: only 3.4 ft of line survived
  // the glyph and the head, which draws as ONE dash and a head. That is above
  // `playSvg`'s short-head threshold — which fires below a single dash — so nothing
  // warned, but a dashed route reduced to one dash is a `pass` doing an impression
  // of a `skate`, and `skate` is a symbol the same key publishes. It would have read
  // as the centre skating down to his winger. At 6 ft, 5.4 ft of line survives: two
  // dashes, and the head is still 2.7 ft clear of the winger's ink.
  //
  // THE WALK-OUT finishes at (69, -2), which is the high-slot line: 9 ft, or about a
  // stride and a half. A true single stride was tried at 7 ft and read as a stub. It
  // starts on the winger's own glyph rather than where the pull-back ends, because
  // `check-arrivals.mjs` infers whose route a route is from the player it starts on
  // and a route beginning in empty ice has no owner to infer.
  //
  // Only two routes, so the two numbered badges are 13 ft apart. A third — the shot
  // or the feed — was drawn and removed: the section gives both finishes, so drawing
  // one authors the choice, and the two badges landed within a few feet of each
  // other at the winger.
  routes: [
    { from: A_CENTRE,   to: { at: DOT, dx: -5.4, dy: -11 }, kind: 'pass' },
    { from: A_INSIDE_W, to: { at: 'high-slot', dy: -2 }, kind: 'skate' },
  ],
};

export default [
  dzoneAlignment,
  // Immediately after its twin: the pair only teaches anything read together.
  dzoneAlignmentOtherCircle,
  dzoneCleanLoss,
  dzoneTieUp,
  ozoneAlignment,
  neutralZoneAlignment,
  goaliePulled,
  whereTheDrawGoes,
  strongSideDot,
  ozoneDOneTimer,
  ozoneWingerWalkout,
];
