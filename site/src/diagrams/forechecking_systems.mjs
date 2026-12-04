/**
 * Diagrams for content/systems/forechecking_systems.md.
 *
 * The section is the source of truth. Every player and every route below is one
 * its prose describes; where the prose hedges, the caption hedges.
 *
 * ⚠️ THIS FILE HOLDS ONE OVERVIEW DIAGRAM, `forecheck-angling`, ALONGSIDE THE EIGHT SHAPE
 * DIAGRAMS. It is the exception to "every player and every route below is one its prose
 * describes [a named system]" — see its own header comment, just above `forecheck212`
 * below, for the design argument and why it was contested.
 */

import { WALL_POSTURE_SHORT } from './wall_contact_clauses.mjs';

// The carrier's exit point, named once because three things refer to it: the end
// of the carry, the start of the pass, and the lane F2 is attacking.
const EXIT = { at: 'faceoff-dot:right', dx: 12, dy: 4 };   // (81, 26)
const F1_AT = { at: 'goal-line', dy: -14 };                // (89, -14)
const F2_AT = { at: 'top-of-circle:right', dx: 14, dy: -2 }; // (68, 20)
// Clear of the goal frame (x 89-92.3, y +-3): at dy 2 the defender triangle was drawn sitting on
// the net's back rail. CARRIER is the one-character "D" of forecheck-angling, on the 3.6 triangle:
// base ink 0.63 ft above the frame's ink, and its 1.0 ft white halo just clears the rail.
// CARRIER_D1 (W646, 3 Dec 2026) is the same carrier as the two-character D1 of every other
// diagram here except forecheck-pinch. A two-character id now draws in a triangle of
// circumradius 4.5, 7.8 ft across; at dy 6 its base ink sat 0.17 ft above the frame and its
// 1.0 ft halo ERASED the net's top rail, so the net read as a three-sided bracket with D1 on its
// corner (diagram review). Raised 1.5 ft: base ink 1.68 ft above the frame's ink, halo about
// 1.1 ft clear of it; 1.4 ft of base ink inside the end boards; the puck (OPP_PUCK) 0.53 ft from
// his ink, at his stick. The captions say only "behind the net". Routes that START at the
// carrier move with him. Its halo still nicks the goal line beside the base's left corner,
// as it did at dy 6: that is set by x, and x 94 cannot move right without the halo reaching
// the end boards.
const CARRIER = { at: 'behind-net', dy: 6 };               // (94, 6)
const CARRIER_D1 = { at: 'behind-net', dy: 7.5 };          // (94, 7.5)

// WHERE BODY CHECKING IS BARRED -- the enumeration three captions carry (forecheck-212,
// forecheck-roles-rotate, forecheck-2-3-lock). W457 (18 November 2026) made it ONE constant:
// the three copies were word-identical apart from forecheck-212's rule numbers ("Rule 604(a)",
// "604(b)", "Rule 7.3"), which W457 dropped there as citations, not scope -- every limb, book and
// division is unchanged. Each caller supplies its own lead-in ("USA Hockey bars it" /
// "USA Hockey bars body checking") so the pronoun always has an antecedent heard alone.
// USA Hockey 604(a) and 604(b) stay in ONE sentence (see the 604(b) note above forecheck-pinch).
// Provenance for every limb is in the W362 note on forecheck-212's caption.
// ⚠️ W457 LAYER TEST: no host of forecheck-212 except forechecking_systems.md voices this list
// near the marker, and that one only in part (604(a)/(b) and 7.3; not the local opt-out, Ice
// Hockey UK U10/U12, the Women's NIHL or CARHA before the 2-1-2 marker), and rink_map.md voices
// none of it beside forecheck-roles-rotate. So it is KEPT in all three, and the gap is reported
// for routing into host prose rather than cut.
// W458 (18 November 2026): forecheck-2-3-lock NO LONGER uses this constant. Its sole host now
// voices the complete list before the forecheck-212 marker, so the 2-3-lock caption keeps only
// the find-out prompt. forecheck-212 and forecheck-roles-rotate still carry it, unchanged: their
// other hosts (winger, center, game_management, how_to_watch_hockey, rink_map) do not voice it,
// and cutting it there needs a separate safety ruling.
// W471 (18 November 2026): THAT RULING WAS MADE. A safety-reviewer ruled the enumeration can come
// out of forecheck-212's caption in all five hosts; it now carries a one-sentence summary (see the
// W471 note on its caption). forecheck-roles-rotate is now this constant's ONLY user.
// W-next (19 November 2026): CHECKING_BARRED_WHERE DELETED. forecheck-roles-rotate, its last user,
// now carries forecheck-212's W471 one-sentence summary instead of the enumeration (see the note on
// that caption). The enumeration's provenance stays recorded in the W360/W362 notes on both captions.

// ===========================================================================
// OVERVIEW — ANGLING. The only diagram in this file that is not a shape.
//
// AN AUDIT OF ALL 31 RINK DOCUMENTS FOUND ONLY TWO THAT JUSTIFY AN OVERVIEW DIAGRAM, and
// this document is one of them, for a specific and quotable reason: its own "A Note on
// Language" section calls angling "the foundation of everything below" — the strongest
// explicit page-defining-idea marker the audit found anywhere — while every other diagram
// in this file, including the five named systems and the F1/F2/F3 rotation set, draws a
// SHAPE rather than the skill underneath it. ⚠️ THE VERDICT WAS CONTESTED: independent
// review passes split 2-2 on whether this earns an Overview diagram at all, against five
// sibling `positions/` documents in the same audit where every pass agreed the answer was
// no. It is carried on the Note-on-Language evidence alone, and a future editor who
// disagrees has as much standing to remove it as the argument that put it here.
//
// FOLLOWS THE OVERVIEW DESIGN RULE `defender-pair-overview` established (defender.mjs):
// draw the ONE page-defining idea as a single representative SITUATION, not a map of the
// page's regions. This document alone names at least three region-scale coaching choices
// (which side F1 angles to, weak-side vs. strong-side F3, spread vs. stacked) — three
// hedges will not fit one caption a listener hears cold, first, with no context. So this
// draws the one moment the whole document depends on and nothing else: a forechecker
// closing on a puck carrier retrieving it behind his own net.
//
// AN EXISTING ANGLING DIAGRAM WAS CHECKED AND REJECTED AS A BORROW.
// body_contact_and_battles.mjs already owns `angling-your-route`, but it draws open-ice
// angling against a rush carrier in the neutral zone, defined against a shaded middle
// lane and owned by a document teaching a different moment entirely — not a forecheck
// closing on a retrieval behind the net. Its carrier is never behind his own net and its
// defender is never a forechecker, so borrowing it here would misdirect the reader to the
// wrong picture rather than teach this document's own idea.
//
// NO F1/F2/F3. The section defining those labels ("F1 / F2 / F3 — Roles, Not People")
// comes LATER in the document than the Overview, so a reader meeting this picture first
// has not been told the roles exist. The two players are drawn as the generic
// "forechecker" and "puck carrier" the Overview's own prose uses, not as roster letters —
// unlike every system diagram below, which is free to use them because its section
// already has.
//
// REUSES F1_AT AND forecheck-212's CARRIER POINT, DELIBERATELY, rather than inventing a
// second pair of anchors for the same idea (W646: forecheck-212's two-character D1 now stands
// 1.5 ft higher, at CARRIER_D1, because of his bigger triangle; this one-character D keeps
// CARRIER, where the 3.6 triangle leaves the net drawn whole), and the route is forecheck-212's own route 1
// — "F1 takes away the weak side" — copied verbatim, `bow: -2` included. That route
// already stops well short of the carrier for a reason recorded in forecheck-212's own
// comment: two earlier attempts to draw the finish of the angle were each wrong (one
// pointed at the puck, one curved through the crease), and both passed every geometric
// check that existed at the time. Reusing the survivor costs nothing new to get wrong.
//
// CLEARANCE, measured on the drawn quadratic and not merely at the endpoint — the
// file-wide warning is that `check-arrivals.mjs` tests only the straight chord and the
// terminal tangent, so a route that bows through a glyph mid-curve is invisible to it.
// Sampled at k = 0..1 in steps of 0.0005 on this exact curve: closest approach to the
// carrier's anchor (94, 6) is 11.40 ft, against the 4.0 ft triangle threshold
// (site/scripts/lib/rink.mjs's GLYPH_INK.triangleR inflated by its stroke). The minimum
// lands at k ~ 1, i.e. at the tip, so the route never passes closer to the carrier's
// glyph mid-curve than it finishes — there is no hidden near-miss partway along.
//
// A GOALTENDER IS DRAWN (see the players comment below), unlike an earlier version of
// this diagram, which dropped the glyph to suppress a check-arrivals advisory. That was
// wrong: `check-arrivals.mjs` grades an opposing goaltender WARN, never FAIL — the rule
// is deliberately built to tolerate exactly this near-miss on the one target every
// rulebook protects unconditionally (see THE ARRIVAL INVARIANT in rink.mjs). This route's
// tip sits 7.81 ft from the goaltender's usual crease anchor, inside `ARRIVAL.noArrow`
// (9 ft), and forecheck-212 already carries the identical WARN on this identical route —
// so this diagram repeats a reviewed advisory rather than introducing a new one. Eight of
// this file's eight other diagrams ALL draw a goaltender for scene context and this one should
// not be the exception.
//
// NO CONTACT DRAWN, on the brief's own instruction, and the geometry above is why this
// picture carries none of the SAFETY SCOPE paragraphs on forecheck-212 and its siblings
// below: those pictures put a carrier and an ARRIVING forechecker close enough together
// that the ARRIVAL INVARIANT in rink.mjs (9 ft, for a hard arrowhead violation) is the
// operative constraint. This route finishes more than 11 ft from the carrier, i.e. the
// angle being SET, well before any arrival — a materially different moment from the one
// those paragraphs exist to cover. The caption still says plainly that no contact is
// drawn and states the document's own "eliminate options, not a hit" framing (both
// already in the Overview's own body text, not a new claim), but carries no quotation
// about where a hit lands or what tier it draws, because this picture does not depict one.
// ===========================================================================

const forecheckAngling = {
  id: 'forecheck-angling',
  owner: 'content/systems/forechecking_systems.md',
  title: 'Angling the retrieval',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player (the
  // W641 notes below); a hint the placer no longer takes at that size was removed.
  labelFloor: true,
  width: 900,

  caption:
    'The skill every forecheck here assumes: skate at the space you want to deny, not at the ' +
    'puck. One forechecker comes in from the weak side, along the goal line toward a carrier retrieving ' +
    'behind their own net, to take that side away and leave the strong-side wall as the carrier’s only route. No contact is ' +
    'drawn, because the aim is to eliminate options rather than land a hit. Which side to take ' +
    'away is a coaching choice, not a rule — the common default takes the middle, some coaches ' +
    'invert it, so find out which your team plays before your first shift.',

  describe:
    'Attacking half of the rink, the opposition net at the right. Three players: the goalie ' +
    'in the crease, their defenceman behind the net with the puck, and one forechecker on the goal ' +
    'line below them, a little nearer centre ice. A short route runs from the forechecker along the goal line ' +
    'toward the net, finishing just below the bottom post, well short of the defenceman. No ' +
    'route is drawn for the defenceman and no contact is shown.',

  players: [
    // A goaltender, as scene context — see the header comment above for why this glyph was
    // restored and what it costs (one reviewed WARN, shared with forecheck-212 on this
    // identical route, never a build failure).
    { id: 'G', team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    // labelHint (W641): up and left of him on two lines, short leader across the goal line. The
    // 27 Oct slot (a leader clear of painted lines, dots and the puck) no longer fits at the floor
    // size; this one's leader crosses the goal line once and runs along nothing.
    { id: 'D', team: 'opp', pos: 'D', at: CARRIER, label: 'retrieving the puck', labelHint: [-15, 6], labelWrap: true },
    // labelHint (W641): left of F, level with him, leaderless, the words across the goal line and
    // the top of the faceoff circle, clear of its dot. Directly below F (27 Oct) would run off the
    // ice at the floor size: the label is wider than the gap between F and the boards.
    { id: 'F', pos: 'F', at: F1_AT,                label: 'the forechecker', labelHint: [-21, -2] },
  ],

  routes: [
    // Verbatim forecheck-212's route 1 — see the header comment above for the measured
    // clearance (11.40 ft to the carrier, on the drawn curve).
    { from: F1_AT, to: { at: 'behind-net', dx: -3, dy: -5 }, kind: 'skate', bow: -2 },
  ],

  puck: { at: 'behind-net', dx: -3.5, dy: 10 },
};

const forecheck212 = {
  numbered: true,
  id: 'forecheck-212',
  owner: 'content/systems/forechecking_systems.md',
  title: 'The 2-1-2 forecheck',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player (the
  // W641 notes below); a hint the placer no longer takes at that size was removed.
  labelFloor: true,
  width: 900,

  caption:
    // LEFT WHOLE 11 November 2026, W289 (1,400 chars). Re-rendered all five hosts: winger (026),
    // center (023), game_management (008) and how_to_watch_hockey (007) still voice no 604(a)/(b)
    // or 7.3 enumeration within one chunk, and forechecking_systems.md voices no "one system among
    // several" disclosure within one chunk (020-023). forecheck-212-stacked and how_to_watch's
    // forecheck-122 also rely on this caption's safety block. Nothing could go.
    // ⚠️ SHORTENED 24 October 2026 (1,574 chars; owner: shorter is better). Narrative only: the
    // coaching-choice disclosure, "at the top of the circles", "is treated separately" and the whole
    // safety block with its rule sentence are kept, because winger, centre, game_management and
    // how_to_watch_hockey voice no 604(a)/604(b)/7.3 scope in the caption's own or adjacent chunk.
    'A 2-1-2 forecheck as the opposing defenceman retrieves the puck behind the net. ' +
    'F1 arrives from the weak side and angles the carrier towards the strong-side wall; F2 ' +
    'attacks the first passing option rather than the puck; ' +
    // ⚠️ "at the top of the circles" IS LOAD-BEARING FOR A HOST, not decoration. It was cut
    // for length and restored: how_to_watch_hockey.md's prose beside this marker counts
    // "two forwards ... below the top of the circles in the first picture and one in the
    // second", so a listener needs that line named in the caption to check the host's own
    // sentence. A per-host coverage table shows it as duplicated and safe to cut; it is not.
    // It survived the 2026 length cut for the same reason. Do not cut it again.
    'F3 stays high in the middle at the top of the circles; both defencemen hold the offensive ' +
    // ✂️ TRIMMED 12 November 2026, W304: 1,400 -> 1,249 chars. CUT: "the spread shape rather
    // than the stacked variant" as a third coaching choice, and "or settle whether the first pass
    // beats F2, which is the contest the system turns on". Where each host voices both (caption
    // chunk -> limb chunk, rendered after the W304 build): how_to_watch_hockey 007 -> 008 (added
    // paragraph after the 1-2-2 one); winger 026 -> spread/stacked choice at 026 (F3 bullet before
    // the caption, and forecheck-212-stacked's caption after it), first-pass contest at 027 (added to
    // "Key considerations"); center 023 -> 023 (added paragraph after the marker); game_management
    // 008 -> 009 (added to "This is a system choice"); forechecking_systems 022 -> spread/stacked
    // choice at 022 (forecheck-212-stacked's caption) and 023 ("Variants worth knowing"), first-pass
    // contest at 023 ("How it is beaten"; not edited). KEPT word for word: the
    // F1-angle and F3-side coaching choices, "one system among several", "find out", "at the top of
    // the circles", the "how a forechecker finishes an angle ... is treated separately" disclosure and
    // the whole ⚠️ safety block with the USA Hockey 604(a)/(b) / Hockey Canada 7.3 enumeration, so
    // the check_caption_pairs.py dependencies of forecheck-212-stacked and forecheck-122 still hold.
    'blue line. It is one system among several, and which way F1 angles and which ' +
    // W501(10) (19 November 2026): "find out which your team runs" -> "ask which your team runs",
    // the wording forecheck-122's caption already uses. The caption carried two "find out"
    // imperatives one sentence apart (this coaching one, then "Find out first whether you may body
    // check in this game"), so a listener heard "find out ... find out first". The coaching-choice
    // instruction (non-negotiable 7) is kept as an instruction; the body-check sentence is untouched
    // byte for byte (check_caption_pairs CARRIES it). Same change on forecheck-roles-rotate.
    'side F3 sits on are coaching choices, not rules: ask which your team runs. ' +
    'The picture does not show how a forechecker finishes an angle, which ' +
    // "is treated separately" RESTORED after a length cut removed it, and kept through the
    // 2026 length cut. It is the host-neutral repair of an earlier "and is its own section",
    // which was true in one of five hosts. A reader told the picture will not show the finish
    // of an angle has to be told something shows it, and this phrase is the only pointer that
    // is true in all five.
    'is treated separately. ' +
    // SAFETY SCOPE, ruled by safety-reviewer. WHY IT IS HERE AND WHY IT IS SHORT.
    // The long body-checking block forecheck-122 and forecheck-131 carried until 22 October 2026
    // (both now carry a short shared block) was NOT the general
    // treatment: it is the reader-facing half of a round-27 remedy for two routes graded
    // Critical, and it opens by naming the route it is about ("Note what F2 is drawn doing").
    // So it tracked those two routes' history rather than the reader's exposure -- and the
    // section with the MOST exposure is this one, the standard forecheck, whose F1 "goes hard at
    // the puck carrier", and whose caption carried no rule-set scope flag of any kind.
    // Pasting the 1,187-char block here would make the warning longer than the teaching on a
    // 994-char caption voiced as one unbroken block, so it is not pasted. What is carried is
    // the part this PICTURE creates: the carrier is drawn behind his own net and route 2 takes
    // him out to the wall with his back turned. Rule 43.2 and the major tier are NOT repeated
    // here because the section's own facts block, three sentences earlier in the audio, now
    // carries them -- see forechecking_systems.md, the 2-1-2 block.
    // GLYPH LAST, no exceptions: remark-corpus.mjs captionNodes() promotes from the first
    // warning glyph to the END with no closing delimiter, so anywhere but last ambers the
    // tactical prose after it. md_to_speech.py maps the glyph away, so this is site-only.
    // Rule text checked against sources/ this session, not carried in:
    // USAH 604(a) prohibits body checking "in the 12 & under youth age classifications and
    // below, all Girls'/Women's age classifications and all non-check Adult classifications";
    // HC 7.3 "applies only in divisions of U13 and below, in female hockey, and any other
    // divisions approved by a Member of Hockey Canada" (the rule's own sentence opens "This
    // rule applies only..."; the elided form is the one the owning section carries inline).
    // \u2702\uFE0F W321 (13 November 2026): wording only. "Going hard at the carrier does not mean going
    // through them" became the instruction "Go hard at the carrier, never through them"; the
    // repeated "The carrier behind their net" became "They". Every safety limb and the whole
    // 604(a)/(b) / 7.3 enumeration are word for word, so check_caption_pairs.py still holds.
    // \u2702\uFE0F W360 (16 November 2026): ORDER only, no word changed. captionNodes() ambers from the
    // glyph to the END, so the 631-char block made a 400px screen ~82% amber. The scope sentence and
    // the 604(a)/(b) / 7.3 enumeration now come FIRST as plain caption text, and the glyph opens the
    // instruction ("Go hard ... never finish into their back."), which is now the whole amber run.
    // "Find out first" still precedes the enumeration that its "it" points at, and "They" still
    // follows "the carrier".
    // W360 M2 (16 November 2026): "and CARHA in every game" ADDED, and the "and" that stood before
    // "Hockey Canada Rule 7.3" DROPPED so the list ends on CARHA -- so after M2 the caption is no longer
    // word-identical to HEAD apart from order. CARHA 49(a) penalises any player
    // who "intentionally bodies, pushes, shoves" or "does not avert body contact", and carha_2026.txt
    // has no checking division; center.md and game_management.md embed this diagram alone.
    // W362 (16 November 2026): ADDED to the list, plain text before the glyph, amber unchanged:
    // USA Hockey 604(a)'s local opt-out (usah.txt, after 604(a): "A local governing body may
    // prohibit body checking in any classification"); Ice Hockey UK junior U10 and U12
    // (ihuk_junior_roc.txt "Game Length & Format": U10 "Cross-ice jamboree, non-checking", U12 "Full
    // ice, non-checking"; U14 up "checking"); the Women's NIHL (ihuk_wnihl_roc.txt: both formats
    // "Full ice, non-checking"). The list was closed and omitted all three.
    // W457 (18 November 2026): the enumeration is now CHECKING_BARRED_WHERE, shared with
    // forecheck-roles-rotate and forecheck-2-3-lock. Rule numbers dropped (citations, not scope);
    // 604(b)'s "outright any time" became the shared "whenever", same limb, same sentence as 604(a).
    // Every other word of this caption is unchanged: the five hosts were re-read and none but
    // forechecking_systems.md carries any of the list beside the marker (see the constant's note),
    // and the check_caption_pairs dependencies of forecheck-212-stacked and forecheck-122 rest on
    // this caption carrying it.
    // W471 (18 November 2026): ENUMERATION REPLACED BY A SUMMARY, on a safety-reviewer ruling that
    // CHECKING_BARRED_WHERE can come out of this caption in all five hosts. "Find out first whether
    // you may body check in this game" is kept byte for byte (check_caption_pairs CARRIES it for
    // forecheck-212-stacked and forecheck-122). "commonly barred at younger ages, in girls' and
    // women's hockey and in non-check adult leagues" summarises the books the constant enumerates:
    // USA Hockey 604(a) (12 & under and below, all girls'/women's, non-check adult) and 604(b);
    // Hockey Canada 7.3 (U13 and below, female hockey); Ice Hockey UK junior U10/U12 and the
    // Women's NIHL (non-checking); CARHA 49(a), an adult book with no checking division. "commonly",
    // not "always": the IIHF allows a puck-directed check in women's hockey (101.1), and USA Hockey's
    // local opt-out and fixture rule reach beyond the three groups -- which the "find out" prompt
    // and "per fixture" carry. The coordinator's sketch joined the summary to "not just per division"
    // with ", and"; a FULL STOP closes that negation instead (brief: close a negation with a full
    // stop before the next clause). CHECKING_BARRED_WHERE was NOT deleted then: forecheck-roles-rotate
    // still used it (until 19 November 2026, when it was deleted).
    'Find out first whether you may body check in this game \u2014 the answer can change per fixture, not just per division. It is commonly barred at younger ages, in girls\' and women\'s hockey and in non-check adult leagues. \u26A0\uFE0F Go hard at the carrier, never through them. They are about to turn their back to you, so the onus is on you: take the puck, take the ice, or angle them off it, and never finish into their back.',

  describe:
    'Attacking half of the rink, the opposition net at the right. Four opposition players: ' +
    'the defenceman D1 behind the net with the puck; the partner D2 low on the weak side, the ' +
    'reverse option; the winger W1 on the strong-side half-wall, the first passing option; the ' +
    'winger W2 on the weak-side half-wall; and the goalie in the crease. Five own players: ' +
    'F1 deep on the weak side at the goal line, F2 deep inside the strong-side circle, F3 high in ' +
    'the middle at the top of the circles, and two defencemen on the offensive blue line. ' +
    'Four numbered routes: one, F1 takes the weak side away; two, the carrier ' +
    'skates the puck out to the strong-side wall; three, F2 attacks the passing lane; four, the ' +
    'first pass to W1. The opposition centre is not drawn.',

  players: [
    // Opposition. All four are players the section names: the carrier, the partner
    // it reverses to, the strong-side winger, and the cross-ice option F3 covers.
    // The first draft drew only two, which made the forecheck look free — and the
    // section's headline concession is that it is not ("What it concedes:
    // everything behind it").
    { id: 'G',  team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    // W641 wording: "carrier", not "puck carrier" -- the section's own word ("The carrier behind
    // their net will turn up the wall", 2-1-2 section; the caption's "angles the carrier"). At the
    // floor size "puck carrier" had no slot nearer D1 than the goaltender; "carrier" sits just
    // left of him, nearer him than the G. It touched route tag 2 (placeLabels named it), and stayed
    // legible at 288 px. W646 (3 Dec 2026): with D1 raised to CARRIER_D1 the placer's slot rose
    // 2 ft and ran "carrier" into tag 2's box. labelHint [-13, 2] keeps it at HEAD's height,
    // (81, 9.5), leaderless and clear of the tag (placeLabels no longer warns): D1 nearer by ink
    // by 2.58 ft (F2 next; 2.45 ft at HEAD, G next).
    { id: 'D1', team: 'opp', pos: 'D', at: CARRIER_D1,                              label: 'carrier', labelHint: [-13, 2] },
    // No labelHint (W641): the 27 Oct [-13.5, 3] is not taken at the floor size; the placer's
    // own slot (left of D2 on a short leader, beside the faceoff spot) is identical without it.
    { id: 'D2', team: 'opp', pos: 'D', at: { at: 'corner:left', dx: -4, dy: 6 }, label: 'the reverse' },
    { id: 'W1', team: 'opp', pos: 'F', at: 'half-wall:right',                    label: 'first option' },
    // No labelHint (W641): the 27 Oct [-16.5, 0] is not taken at the floor size and the placer's
    // own slot is identical without it; no label in this diagram needs the leader-hazard relaxation.
    { id: 'W2', team: 'opp', pos: 'F', at: 'half-wall:left',                     label: 'cross-ice option' },

    // Own team. Two deep, one high, two on the line — the shape the facts block states.
    // F3's coordinate is the section's own phrase rather than a guess: the facts
    // block says "roughly the top of the circles", so it is top-of-circle with the
    // sided offset taken back out, i.e. (54, 0).
    // No labelHint (W641): the 27 Oct [-20, -2] (level with F1, to its left) is not taken at the
    // floor size. The placer's own slot is just below-left of F1 on a short leader, nearest F1,
    // clear of "high, middle" -- not the 27 Oct failure of a long leader along the circle.
    { id: 'F1', pos: 'F', at: F1_AT,                                  label: 'takes the weak side' },
    // labelHints (W641): "takes the option" up and left of F2 on two lines, leaderless (one line
    // below him collided with D1's label); "high, middle" below F3, leaderless.
    { id: 'F2', pos: 'F', at: F2_AT,                                  label: 'takes the option', labelHint: [-15, 5], labelWrap: true },
    { id: 'F3', pos: 'F', at: { at: 'top-of-circle:right', dy: -22 }, label: 'high, middle', labelHint: [0, -10] },
    { id: 'D',  pos: 'D', at: 'point:right',                          label: 'holds the line' },
    { id: 'D',  pos: 'D', at: 'point:left',                           label: 'holds the line' },
  ],

  // Numbered, because four simultaneous arrows do not say what happened first —
  // and here the order is the whole lesson. The section names route 4 twice: once
  // as the thing F2 exists to prevent, once as the counter that beats the system
  // ("a quick first pass before F2 arrives").
  routes: [
    // 1 — F1 takes away the weak side, so the carrier's only route out is the
    //     strong-side wall. This route deliberately stops there and does **not**
    //     draw the finish of the angle.
    //
    //     Two earlier attempts drew that finish and both were wrong. The second
    //     ended with F1's terminal tangent at 85 degrees against the carrier's
    //     134 — within 5 degrees of pointing straight at the puck, which is what
    //     "Do not skate at the puck. Skate at the space you want to deny" forbids
    //     by name — and its curve crossed y=0 at x=85.7, through the crease. Both
    //     were invisible in the picture and both passed every geometric check.
    //     Angling is a long section about movement over time; a still frame cannot
    //     carry it, so this diagram stops asserting it and the caption sends the
    //     reader to the section instead.
    //
    //     badge: the default tag, at the midpoint on the left of travel, sat on F1's glyph
    //     and his white halo cut into its box. The midpoint on the right still touched the
    //     halo and sat on the dashed trapezoid line. 6.5 ft along on the right puts it beside
    //     the arrowhead, between the goal line and the boards, clear of F1, the net and the
    //     trapezoid line (diagram review, 27 Oct 2026).
    { from: F1_AT, to: { at: 'behind-net', dx: -3, dy: -5 }, kind: 'skate', bow: -2,
      badge: { along: 6.5, side: 'right' } },
    // 2 — the carrier, with the middle taken away, carries out to the strong-side wall.
    // Bowed towards the end boards, so the carrier's route hugs the wall and F1's
    // arrives inside it. Bowed the other way the two curves overlay each other and
    // the picture shows one line where it means to show a forechecker and a carrier.
    { from: CARRIER_D1, to: EXIT, kind: 'carry', bow: -6 },
    // 3 — F2 attacks the lane, not the puck.
    { from: F2_AT, to: { at: 'half-wall:right', dx: 9, dy: -8 }, kind: 'skate', bow: 2 },
    // 4 — the first pass. Whether it beats F2 is not settled here, and must not be.
    // badge: on the default left of travel this tag (4) sat on top of tag 3 — the two routes'
    // midpoints are a few feet apart and both default tags were nudged toward the same spot.
    // Two feet along, it sits beside the start of the pass, inside the circle, just off
    // the pass and close to F2's arrowhead. The right of travel was tried and
    // rejected — the pass runs just inside the faceoff circle, so a tag on that side sat on
    // the arc and its white box hid about 4 ft of the painted circle.
    { from: EXIT, to: { at: 'half-wall:right', dy: -3 }, kind: 'pass', badge: { along: 2 } },
  ],

  puck: { at: 'behind-net', dx: -3.5, dy: 10 },
};

// ===========================================================================
// The other systems, drawn against the same opposition as the 2-1-2 above.
//
// The section's argument is that these are ALTERNATIVES a reader has to be able
// to tell apart — "there is no single correct forecheck ... a family of named
// systems, each buying pressure at the price of risk". A reader can only compare
// pictures if the only thing that changes between them is the thing being
// compared. So the opposition cast, the puck and the carrier's position are held
// identical across forecheck-212, forecheck-212-stacked, forecheck-122 and
// forecheck-131, and every difference the reader sees is a difference in the
// system.
//
// CARRIER_D1 is shared with forecheck-212 above deliberately: it is the same point,
// and a second copy of it is a second place it can drift. (forecheck-angling's
// one-character D uses CARRIER, 1.5 ft lower; see the W646 note at the top.)
//
// THE FROZEN SHAPE IS THE CLAIM. A system named for its rows is a lie if the
// glyphs do not sit in those rows, and the reader who most needs the picture is
// exactly the one who cannot tell. Count the glyphs in the render, by depth,
// before believing any of these. The bands here are: 1-2-2 → one forward at x 78,
// two at x 54 and 57, two defencemen at x 25; 1-3-1 → x 78, then three at exactly
// x 54, then one at x 25; both 2-1-2s → two forwards deep, one at x 54, two at
// x 25.
const OPP_D2 = { at: 'corner:left', dx: -4, dy: 6 };      // (78, -28) — the partner
const OPP_PUCK = { at: 'behind-net', dx: -3.5, dy: 10 };  // (90.5, 10)

// NO LABEL ON THE CARRIER IN THE THREE DIAGRAMS BELOW, and that is deliberate.
// The carrier sits at x 94, and a label of any useful length placed directly
// above or below it runs off the end boards, so the placer pushes it sideways —
// where, in these shapes, it lands nearer the goaltender than the defenceman it
// names. That is the exact defect the placer's own comments record ("'puck
// carrier' was once placed 7.4 ft from F1 and 20.3 ft from the carrier it
// named"), and the placer cannot see it here because it only knows about
// *labelled* anchors and the goaltender carries no label. The puck glyph sits on
// the carrier and the `describe` names them, which is enough. The 2-1-2 above can
// carry the label because its F1 is on the other side of the net.

// ---------------------------------------------------------------------------

// The stacked variant. It exists as a diagram because the 2-1-2 above has to
// hedge in its caption that it is "drawn as a spread 2-1-2 ... rather than the
// stacked variant that sends both at the same corner", and a hedge a reader
// cannot picture is a hedge that does nothing. Two pictures of the same system
// settle it in a glance. (Since W304, 12 November 2026, the spread-versus-stacked
// choice is voiced in the host prose beside forecheck-212, not in its caption.)
const STACK_F1 = { at: 'goal-line', dy: 18 };                // (89, 18)
// Inside the strong-side circle rather than up on the wall beside their winger.
// At (78, 27) the only label slot the placer could find for F2 was one that came
// out 7.2 ft from the opposing winger and 13 ft from F2 — a label reads as
// belonging to whatever is nearest it, whatever the leader line says, and the
// placer cannot see the winger because the winger carries no label of its own.
const STACK_F2 = { at: 'faceoff-dot:right', dx: 5, dy: 2 };  // (74, 24)

const forecheck212Stacked = {
  id: 'forecheck-212-stacked',
  owner: 'content/systems/forechecking_systems.md',
  title: 'The stacked 2-1-2',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player (the
  // W641 notes below); a hint the placer no longer takes at that size was removed.
  labelFloor: true,
  width: 900,

  caption:
    // TRIMMED 24 October 2026 (1,521 chars; owner: shorter is better). Both hosts
    // (forechecking_systems.md, winger.md) embed this directly after forecheck-212, whose
    // caption is the IMMEDIATELY PRECEDING spoken chunk in both renders and carries, word for
    // word, the "how a forechecker finishes an angle" picture disclosure and the full
    // USA Hockey 604(a)/(b) and Hockey Canada 7.3 enumeration. So those two are cut here; the
    // instruction to find out first, and "per fixture", are kept. If either host ever stops
    // embedding forecheck-212 straight before this diagram, the enumeration must come back.
    // W457 (18 November 2026): WORDING ONLY, 160 -> 141 words, no limb cut. "against the same
    // carrier" dropped (a pointer at the neighbouring caption; "The carrier is behind their own
    // net" below now introduces them); the count sentence compressed; "Sending two forwards into
    // one corner" -> "Two forwards in one corner". The coaching-call disclosure, "find out first",
    // "per fixture", the onus and the amber instruction are word for word.
    'The stacked, or strong-side, 2-1-2: F1 and F2 come from the same ' +
    'side to overload one corner, and F3 shades to the puck side too, so all three forwards are ' +
    // W470 (18 November 2026): CUT "Still two deep, one high and both defencemen on the blue line;
    // only the sides move." -- narrative restatement of forecheck-212's caption, which both hosts
    // voice immediately before this one in the same chunk (winger 025, forechecking_systems 023).
    'on one half of the ice. The cost is drawn too: the far-side breakout, conceded ' +
    'on purpose. Which version your team runs is a coaching call, so find out. ' +
    // SAFETY SCOPE, ruled by safety-reviewer. See the note on forecheck-212 above for why this
    // is short and why it is here at all. ONE OBJECTION ANSWERED, because it is a good one: a
    // diagram reviewer argued a counterweight about finishing a check is "a claim the picture
    // does not make", since the only route in this diagram belongs to the OPPOSITION carrier.
    // True of the routes, not of the caption. The caption itself instructs "F1 and F2 both come
    // from the same side to overload one corner", against a carrier it names as being behind
    // his own net -- so the caption is the thing making the claim, and the counterweight is
    // attached to the caption's instruction rather than to a route. Glyph last, same reason.
    // W362 (16 November 2026): ORDER, plus punctuation. captionNodes() ambers from the glyph to the
    // END, so the 384-char amber carried the framing and the scope sentence too. Now plain: the
    // "not a licence" framing, then "Find out first" (moved up), then the carrier sentence, whose
    // colon became a full stop; the glyph opens the instruction alone, "Take the puck ... into
    // their back." No word added or cut.
    // W470 (18 November 2026): CUT the "Find out first whether you may body check in this game --
    // the answer can change per fixture" sentence. forecheck-212's caption voices it word for word
    // as the unit immediately before this caption, in the same chunk, in both hosts (winger 025,
    // forechecking_systems 023), and check_caption_pairs enforces that adjacency. The "not a
    // licence" framing, the onus and the amber instruction are kept word for word. SUPERSEDES the
    // 24 Oct note above that "find out first" and "per fixture" are kept here: if either host stops
    // embedding forecheck-212 straight before this diagram, this sentence must come back too.
    'Two forwards in one corner is not a licence to go through the player in it. The carrier is behind their own net and about to turn their back to you, so the onus is on you. \u26A0\uFE0F Take the puck, take the ice, or angle them off it, and never finish into their back.',

  describe:
    'Attacking half of the rink, the opposition net at the right, and the same five opposition players as the ' +
    'other forecheck diagrams: the defenceman D1 behind the net with the puck, the partner D2 low on the far ' +
    'side, the wingers W1 and W2 on the two half-walls, and the goalie in the crease. Five own players, ' +
    'all three forwards on the strong side: F1 deep at the goal line towards the strong-side corner, F2 deep ' +
    'inside the strong-side circle, F3 high but shaded across to the strong side rather than sitting in the ' +
    'middle, and both defencemen on the offensive blue line at the two points. One route: the carrier taking ' +
    'the puck out around the back of the net to the far corner, the escape the shape concedes. The whole weak ' +
    'side of the ice below the net is empty of own players.',

  players: [
    { id: 'G',  team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    { id: 'D1', team: 'opp', pos: 'D', at: CARRIER_D1 },
    { id: 'D2', team: 'opp', pos: 'D', at: OPP_D2 },
    { id: 'W1', team: 'opp', pos: 'F', at: 'half-wall:right' },
    // Unlabelled, and not for want of trying. Their winger and their partner sit
    // 13.8 ft apart down there (10.3 ft when half-wall.y was 33, which is where the
    // "10 ft" this used to read came from), so every label slot the placer can
    // reach is about as near one as the other — "the far-side option" came out
    // 11.1 ft from the
    // defenceman and 11.5 ft from the winger it named. The conceded side is said
    // by the route running into it, by the emptiness of that half, and by the
    // caption, which is enough.
    { id: 'W2', team: 'opp', pos: 'F', at: 'half-wall:left' },

    // "F1 and F2 both come from the same side to overload one corner". F1 is at
    // the same depth as the spread version's F1 and on the opposite side of the
    // net, so the two pictures differ in exactly the thing being compared.
    // labelHints (W641): "first in" below-left of F1, leaderless, clear of D1; "same corner" up
    // and left of F2 on a short leader. Below F2 every slot sits nearer F1 at the floor size, and
    // the placer's own slot put the words under W1.
    { id: 'F1', pos: 'F', at: STACK_F1,                       label: 'first in', labelHint: [-9, -7] },
    { id: 'F2', pos: 'F', at: STACK_F2,                       label: 'same corner', labelHint: [-16.5, 3] },
    // "F3 shades to the puck side instead, so that all three forwards overload
    // one corner and the far-side breakout is conceded deliberately." Same depth
    // as the spread version's F3 (x 54); only the side has changed.
    // labelHint (W641): below-left of him on two lines ("shades / to the puck"), leaderless.
    { id: 'F3', pos: 'F', at: { at: 'top-of-circle:right', dy: -6 }, label: 'shades to the puck', labelHint: [-9, -10], labelWrap: true },
    { id: 'D',  pos: 'D', at: 'point:right',                  label: 'holds the line' },
    { id: 'D',  pos: 'D', at: 'point:left',                   label: 'holds the line' },
  ],

  // One route, and it is the cost rather than the benefit: "the far-side breakout
  // is conceded deliberately".
  //
  // Bowed hard, because the straight line between these two points goes through
  // the net. At bow 4 it cleared the back rail (x 92.33) by a tenth of a foot on
  // the base curve — and a carry is drawn as a wave with an amplitude of 1.25 ft
  // either side, so the drawn line sat on the net. At bow 8 the base curve crosses
  // the middle of the ice at x 94.9 and the wave's inner edge at 93.65 (94.8 and 93.6 from
  // (94, 6) before W646 raised the carrier to CARRIER_D1). Its terminal tangent passes D2's
  // 4.5 triangle by 0.18 ft of ink: D2 is the carrier's own partner in the corner he is
  // carrying to, so it reads as the corner, not as a pass.
  routes: [
    { from: CARRIER_D1, to: { at: 'corner:left', dx: 4, dy: 8 }, kind: 'carry', bow: 8 },
  ],

  puck: OPP_PUCK,
};

// ---------------------------------------------------------------------------

// F1 in BOTH containment systems below. The section describes the two jobs in
// almost the same words — 1-2-2: "pressures the carrier but does not commit to
// winning the puck ... cut the ice in half"; 1-3-1: "does not chase. They steer.
// They take away the middle and shepherd the breakout to one side" — and nowhere
// distinguishes where the two stand. Drawing them in one place says what the
// section says: the difference between a 1-2-2 and a 1-3-1 is entirely BEHIND F1.
//
// Deep and inside the strong-side dot, so the glyph itself shows "stay on the
// inside so it cannot come back across". Neither system gets an F1 route: how a
// forechecker finishes an angle is movement over time, it is its own section, and
// the note on route 1 of the 2-1-2 above records what happened both times it was
// drawn anyway.
const F1_STEER = { at: 'faceoff-dot:right', dx: 9, dy: -8 };   // (78, 14)

const EXIT_122 = { at: 'faceoff-dot:right', dx: 14, dy: 5 };   // (83, 27)
const F2_FOX = { at: 'top-of-circle:right', dy: 8 };           // (54, 30)

const forecheck122 = {
  numbered: true,
  id: 'forecheck-122',
  owner: 'content/systems/forechecking_systems.md',
  title: 'The 1-2-2 forecheck',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player (the
  // W641 notes below); a hint the placer no longer takes at that size was removed.
  labelFloor: true,
  width: 900,

  caption:
    // W289 (11 November 2026) left this whole at 1,188 chars: how_to_watch_hockey.md did not voice
    // the 1-2-2's jobs, shape or coaching choices in chunks 006-008.
    // ✂️ TRIMMED 12 November 2026, W296: 1,188 -> 1,030 chars. CUT: "It concedes the retrieval and
    // builds a wall instead" and the F1/F2/F3 jobs sentence; the dog/fox/hawk note was reworded to
    // name the roles it labels. how_to_watch_hockey.md now voices the concession and all three
    // jobs in a new paragraph in chunk 008 ("The 1-2-2 is the containment version"), the chunk
    // after the caption's chunk 007 (the shorter caption now shares chunk 007 with forecheck-212's).
    // forechecking_systems.md voices the concession in the caption's chunk 025 ("What it's good
    // at") and the three jobs at a fuller tier in chunk 024, which ends directly before the caption
    // opens chunk 025 -- the chunk BEFORE, a declared deviation of the W293 kind. KEPT: the shape,
    // the coaching-choice disclosure, the picture note and the whole safety block, word for word;
    // forechecking_systems.md voices no part of the safety block in chunks 024-026, and
    // how_to_watch_hockey.md defers body-checking law to Forechecking Systems (chunk 006).
    // SHORTENED 22 October 2026 (~2,330 chars). Picture, jobs, label note and coaching-choice
    // disclosure kept; both hosts' bodies carry the rest beside the marker.
    // ✂️ TRIMMED 12 November 2026, W308: 1,030 -> 998 chars, by rewording the three sentences
    // before the shared SAFETY SCOPE block. NO LIMB CUT: "drawn against the same carrier as the
    // 2-1-2" became "same carrier as the 2-1-2" (content-reviewer wording, so the 1-2-2 is never heard as playing against a 2-1-2); "The labels dog, fox and hawk on F1, F2
    // and F3" became "Dog, fox and hawk on F1, F2 and F3"; the coaching-choice list keeps all three
    // items (the system, the side F1 cuts off, where the weak-side defenceman sits) and its "so ask
    // which your team runs". The shared block below is untouched, so it is still byte-identical to
    // forecheck-131's, and how_to_watch_hockey.md still embeds forecheck-212 directly before this
    // diagram (check_caption_pairs). Caption chunks after the trim: how_to_watch_hockey 007,
    // forechecking_systems 025.
    'The 1-2-2, same carrier as the 2-1-2: one forward deep, two across the ' +
    // W393 (17 Nov 2026): "Dog, fox and hawk ... not standard terms." is NOT cuttable: this diagram draws the
    // labels on its players, and how_to_watch_hockey.md embeds it without explaining them, so this sentence is
    // that page's only gloss. A cut was tried and reverted at the commit gate.
    'middle, two defencemen high. Dog, fox and hawk on F1, F2 and F3 are a memory ' +
    'hook, not standard terms. The system itself, the side F1 cuts off and where the weak-side defenceman sits are ' +
    'coaching choices, so ask which your team runs. ' +
    // SAFETY SCOPE, CUT 18 November 2026 (W456, owner priority: readable beats defendable; captions
    // target 25-50 words). VERBATIM SHARED by forecheck-122 and forecheck-131; edit both together or
    // they drift. The multi-book tariff this block carried until W456 (NHL/PWHL/IIHF no-minor floor,
    // Hockey Canada/CARHA game misconduct on the minor with the HC head counterweight, the HC 7.5(c) /
    // CARHA 53(b) match into the boards or net, the USA Hockey 608/620(b)/602(a) tiers and the 608(c)
    // match, the IIHF women's 101.1 / Women's NIHL limb, and the may-you-body-check prompt) was
    // REMOVED AFTER A LAYER TEST, not deleted unseen. In forechecking_systems.md every limb is voiced
    // in the 2-1-2 section's body and facts (the "Hard" describes the speed of your arrival paragraph
    // and the "find out whether you may body check" paragraph; facts Rule lines on the hit from
    // behind, 620(b) and 604/7.3), again in "What it costs -> A hit from behind" (body, facts and the
    // USA Hockey / IIHF head / Hockey Canada head bullets, 602(a) included). The 101.1 limb: see the
    // W456 Minor correction below -- only its step-or-glide half precedes these markers.
    // how_to_watch_hockey.md voices none of the tariff and says so on purpose ("their body-checking
    // law belongs to Forechecking Systems. From a seat, read only the count and the depth"); the
    // never-into-a-back instruction and the may-you-check prompt reach that listener in
    // forecheck-212's caption, voiced directly before this one (check_caption_pairs dependency).
    // The kept sentence is the corpus's own floor wording (defensive_zone_coverage.md base shape:
    // "In most books a call for checking from behind ends your game every time, and in every book it
    // can. Under USA Hockey it does whenever it is forceful at the boards"). "most": NHL 43.2/43.3/
    // 43.5, PWHL 43.2/43.5, IIHF 43.2/43.3 (no minor; the only penalty written is major + automatic
    // GM), CARHA 53(a) (each tier plus a GM). "every book it can": Hockey Canada 7.5(a) minor + GM,
    // USA Hockey 608(a) major + GM option. USA Hockey "must whenever", NEVER "only": Casebook 608
    // Sit. 1 makes major + GM or match "must be called" for a forceful check on a player along the
    // boards, head first into the boards or goal frame, or reckless; 620(b)/602(a)/608(c) eject in
    // further cases the hosts voice. Glyph on the instruction so the amber run (captionNodes: glyph
    // to END) is the instruction and its price only.
    // W456 diagram review (MAJOR, arrival-test rule 4): pass 3 to W1 fixes W1's facing, so the
    // arriving player's onus and the level caveat ("If your game allows body checking") are
    // restored here. W456 Minor: CORRECTION to the layer-test note above -- the hosts carry only
    // the STEP-OR-GLIDE half of IIHF 101.1 before either marker, not the boards half ("not allowed
    // to use the boards to ... push her into the boards, or pin her along the boards",
    // iihf_rules_2026-27.txt:7601-7602), which FS first voices in the pinch section after both
    // markers. So the boards half is kept here as "never use the boards on an opponent" -- the
    // whole of 101.1's boards ban (eliminate, push or pin), not "pin" alone, which dropped the
    // injurious push; "an opponent", not "her", because "her" has no antecedent heard alone.
    // "sends them head first into the boards or net" = 608(b) / Casebook 608 Sit. 1's "head first
    // into the boards or goal frame"; a bare "head first" was broader than the book.
    'F2 is drawn arriving at the wall, not at the winger. ' +
    // W456 site review (Major, readability): captionNodes() in remark-corpus.mjs splits at the FIRST
    // warning glyph and wraps EVERYTHING from it to the END of the caption in one .warn-inline run --
    // nothing else bounds it. So the price sentence now comes BEFORE the glyph as plain caption text,
    // and the glyph opens the closing instructions, which are the whole amber run. No word changed.
    'In most books a call for checking from behind ends your game every time, in every book it ' +
    'can, and under USA Hockey it must whenever it is forceful at the boards, sends them head first ' +
    'into the boards or net, or is reckless. ' +
    '⚠️ If your game allows body checking, the arriving player carries the whole onus: take the ' +
    'puck, take the ice, or angle them off it, and never finish into the back of a player facing ' +
    'away. In IIHF women\'s hockey, never use the boards on an opponent.',

  describe:
    'Attacking half of the rink, the opposition net at the right. The same five opposition players as the ' +
    '2-1-2 diagram: the defenceman D1 behind the net with the puck, the partner D2 low on the far side as the ' +
    'D-to-D reset, the wingers W1 and W2 on the two half-walls, and the goalie in the crease. Five own ' +
    'players in three bands: F1 alone deep, inside the strong-side faceoff dot; F2 up the strong-side wall ' +
    'and F3 in the high middle, level with each other around the top of the circles; and both defencemen on ' +
    'the offensive blue line, the strong-side one at the point and the weak-side one shaded into the middle. ' +
    'Three numbered routes: one, the carrier picks the puck up unmolested and carries it out to the ' +
    'strong-side wall; two, F2 jumps down the wall onto the outlet; three, the outlet pass to W1. F1 is drawn ' +
    'with no route.',

  players: [
    // Opposition — identical to forecheck-212, for the comparison to mean anything.
    { id: 'G',  team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    { id: 'D1', team: 'opp', pos: 'D', at: CARRIER_D1 },
    // The section's own counter to this system: "D-to-D passes to shift the wall",
    // and "if the whole shape simply shifts across ... D-to-D is a free reset".
    // labelHint (W641): up and left of him on two lines, short leader. W646 (3 Dec 2026): was
    // [-15, 6]; the 4.5 ft triangle a two-character id now draws in reserves a box that slot
    // overlapped, so the hint was refused and the label fell to one line above him across the goal
    // line. [-15.5, 7] is the same slot half a foot out: owner D2 nearer by ink by 4.44 ft (3.83 at HEAD).
    { id: 'D2', team: 'opp', pos: 'D', at: OPP_D2,             label: 'the D-to-D reset', labelHint: [-15.5, 7], labelWrap: true },
    // Unlabelled (W641 diagram review): at the floor size "the outlet" had no slot beside W1 and
    // landed nearer F2's glyph than W1's. F2 is the player who jumps the outlet, so it read as
    // F2 BEING the outlet (W405). The describe and the section prose carry "the outlet"; route
    // three is the pass to W1. W2 is unlabelled too.
    { id: 'W1', team: 'opp', pos: 'F', at: 'half-wall:right' },
    { id: 'W2', team: 'opp', pos: 'F', at: 'half-wall:left' },

    // One glyph deep (x 78), two level in the middle band (x 54 and 57), two on
    // the line (x 25). The labels are the animal names alone because the jobs do
    // not fit: the placer sizes a label by its character count, and the long
    // versions crowded the carrier's corner badly enough to move other labels
    // onto the goaltender. The caption carries the jobs.
    // labelHints (W641): "the dog" left of F1 and "the fox" below F2, both leaderless. With
    // "the fox" to F2's right (and W1 still labelled), the placer stacked "the fox", "the outlet"
    // and "the dog" in the circle as one three-line label; below F2 it reads as F2's alone.
    { id: 'F1', pos: 'F', at: F1_STEER,                        label: 'the dog', labelHint: [-12, 0] },
    { id: 'F2', pos: 'F', at: F2_FOX,                          label: 'the fox', labelHint: [0, -7] },
    // "F3 (hawk) roams the high middle, protecting the centre lane." Level with
    // F2 rather than behind it, because the shape's middle layer is a layer.
    { id: 'F3', pos: 'F', at: { at: 'high-slot', dx: -12 },     label: 'the hawk', labelHint: [-6, -8] },
    { id: 'D',  pos: 'D', at: 'point:right',                    label: 'holds the line' },
    // "the weak-side D stays home in the middle as the safety" — and the counter
    // section is explicit that this player is "the safety *inside* the shape,
    // covering the middle behind the forwards, not a fifth man stationed behind
    // the pair". Drawn at the line, shaded to the middle, which is what that says.
    { id: 'D',  pos: 'D', at: { at: 'point:left', dy: 12 },     label: 'the safety' },
  ],

  routes: [
    // 1 — "You are letting their defencemen pick the puck up unmolested and
    //     choose a play." That concession is the system, so it is route one.
    //     Bowed toward the end boards so it hugs the wall; it crosses the goal
    //     line at y = 21, nowhere near the goal mouth.
    { from: CARRIER_D1, to: EXIT_122, kind: 'carry', bow: -6 },
    // 2 — "F2 is the one who actually creates the turnover in this system, by
    //     jumping an outlet pass that F1 has made predictable." Ordered BEFORE
    //     the pass, because jumping a pass means anticipating it — the same
    //     ordering the 2-1-2 above uses for F2 attacking the option.
    //
    //     Bowed inward and finishing outward toward the wall. The measurement
    //     that matters is against the PLAYER, not the puck — an earlier version of
    //     this comment quoted an angle to the puck, which is the wrong reference,
    //     and quoted two figures neither of which reproduced against either
    //     coordinate set. A guard whose arithmetic does not check out is worse
    //     than none: the next editor "corrects" the drawing to match it.
    //     SAFETY, ruled by safety-reviewer. This route is governed by THE ARRIVAL
    //     INVARIANT — stated normatively above `playSvg` in scripts/lib/rink.mjs and
    //     enforced by scripts/check-arrivals.mjs, which fails the build. It is
    //     deliberately NOT restated here. SIX copies of it existed, no two alike and
    //     none enforced: two verbatim in this file, a differently-scoped third in
    //     rink.mjs, two more in faceoffs.mjs and defensive_zone_coverage.mjs, and a
    //     reader-facing sixth in reading_ice_hockey_diagrams.md — plus an operative
    //     ANGLE in defending_the_rush.mjs that the invariant disclaims. The first
    //     consolidation pass found four of the six and would have claimed all of them,
    //     which is how a route came to finish on a player in positions.mjs three
    //     lines below a comment forbidding exactly that. The case history below is
    //     what belongs in this file; the rule is not.
    //     Both of the corpus's previously accepted arrivals sit at d ~ 7 ft with a
    //     bar. This route sat at d = 6.3 ft with an arrowhead, and its clearance
    //     was 0.83 ft against the half-wall value that was committed at the time —
    //     i.e. the ray went through the winger. It only cleared at all because an
    //     unrelated, uncommitted change had moved the half-wall 5.5 ft (33 to 38.5,
    //     site/src/data/rink.json; this said 7 ft). Safety must
    //     not depend on a coordinate edited for a cosmetic reason, so the endpoint
    //     is now expressed relative to the winger himself and capped.
    //     badge (SG157, 3 Nov 2026): the default tag, at the midpoint of this 7.7 ft route,
    //     sat on F2's ring. Measured with the tag's 0.4 stroke against the ring's ink
    //     (r 3.275) and the end bars' 0.8 stroke: on the LEFT of travel no `along` clears
    //     both (6 ft cleared the ring by 0.06 ft and covered the bars' left ends). On the
    //     RIGHT, 4.5 ft along clears the ring by 0.65 ft, the end bars by 0.65 ft and the
    //     route by about 0.1 ft. The cost is a short arc of the faceoff circle under the
    //     tag's white box. A flatter bow would move the route, which the arrival history
    //     above says not to do for looks.
    { from: F2_FOX, to: { at: 'half-wall:right', dx: -11, dy: -2 }, kind: 'pressure', bow: -2,
      badge: { along: 4.5, side: 'right' } },
    // 3 — the outlet. Whether it beats F2 is not settled here.
    // badge: the default tag, at the pass's midpoint, sat on the end of "the outlet". Three
    // feet along it sits beside the start of the pass, inside the circle and clear of the
    // label. The right of travel was tried and rejected: it put the tag's white box over
    // the faceoff circle, which the pass runs just inside.
    { from: EXIT_122, to: { at: 'half-wall:right', dx: 4, dy: -3 }, kind: 'pass',
      badge: { along: 3 } },
  ],

  puck: OPP_PUCK,
};

// ---------------------------------------------------------------------------

// The line of three, flat. "the line is flat, so anything behind it is behind all
// three at once" — so all three sit at exactly the same x, and any temptation to
// stagger them for a prettier picture destroys the thing being taught.
const LINE3_WALL = { at: 'top-of-circle:right', dy: 11 };   // (54, 33)
const LINE3_MID = { at: 'high-slot', dx: -15 };             // (54, 0)
const LINE3_FAR = { at: 'top-of-circle:left', dy: -11 };    // (54, -33)

const forecheck131 = {
  id: 'forecheck-131',
  owner: 'content/systems/forechecking_systems.md',
  title: 'The 1-3-1 forecheck',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player (the
  // W641 notes below); a hint the placer no longer takes at that size was removed.
  labelFloor: true,
  width: 900,

  caption:
    // SHORTENED 22 October 2026 (~2,610 chars). "Not three forwards across" is dropped: the
    // host body voices it in the chunk immediately before the marker.
    // SHORTENED again 11 November 2026, W289 (1,194 chars). The only host is
    // forechecking_systems.md (`## 1-3-1`), caption voiced in chunk 028. CUT, because that
    // section voices each at the same tier or fuller in the caption's own chunk or the one either
    // side: the line-of-three convention and its forward-in-the-middle alternative (facts
    // Convention line, chunk 027; the body's "That arrangement is coaching convention ... Ask which
    // your team runs", chunk 028, directly before the marker); "a chip past a flat line" (facts
    // Countered by, 027; "anything behind it is behind all three at once", 029); "not a beginner
    // system" (facts Risk, 027; body, 029); and the passive neutral-zone meaning of the name
    // ("Coaching material usually describes it the second way", 028, directly after the marker).
    // KEPT: the picture, the steer-don't-chase instruction and the line's shift, and the whole
    // safety block, which no chunk near this marker voices.
    'The 1-3-1 pushed up into the offensive zone: one forward pressuring, three flat across the ' +
    'ice, one last man behind. F1 steers rather than chases, and the line shifts with the puck, ' +
    'its puck-side player becoming a second attacker. ' +
    // SAFETY SCOPE, CUT 18 November 2026 (W456, owner priority: readable beats defendable; captions
    // target 25-50 words). VERBATIM SHARED by forecheck-122 and forecheck-131; edit both together or
    // they drift. The multi-book tariff this block carried until W456 (NHL/PWHL/IIHF no-minor floor,
    // Hockey Canada/CARHA game misconduct on the minor with the HC head counterweight, the HC 7.5(c) /
    // CARHA 53(b) match into the boards or net, the USA Hockey 608/620(b)/602(a) tiers and the 608(c)
    // match, the IIHF women's 101.1 / Women's NIHL limb, and the may-you-body-check prompt) was
    // REMOVED AFTER A LAYER TEST, not deleted unseen. In forechecking_systems.md every limb is voiced
    // in the 2-1-2 section's body and facts (the "Hard" describes the speed of your arrival paragraph
    // and the "find out whether you may body check" paragraph; facts Rule lines on the hit from
    // behind, 620(b) and 604/7.3), again in "What it costs -> A hit from behind" (body, facts and the
    // USA Hockey / IIHF head / Hockey Canada head bullets, 602(a) included). The 101.1 limb: see the
    // W456 Minor correction below -- only its step-or-glide half precedes these markers.
    // how_to_watch_hockey.md voices none of the tariff and says so on purpose ("their body-checking
    // law belongs to Forechecking Systems. From a seat, read only the count and the depth"); the
    // never-into-a-back instruction and the may-you-check prompt reach that listener in
    // forecheck-212's caption, voiced directly before this one (check_caption_pairs dependency).
    // The kept sentence is the corpus's own floor wording (defensive_zone_coverage.md base shape:
    // "In most books a call for checking from behind ends your game every time, and in every book it
    // can. Under USA Hockey it does whenever it is forceful at the boards"). "most": NHL 43.2/43.3/
    // 43.5, PWHL 43.2/43.5, IIHF 43.2/43.3 (no minor; the only penalty written is major + automatic
    // GM), CARHA 53(a) (each tier plus a GM). "every book it can": Hockey Canada 7.5(a) minor + GM,
    // USA Hockey 608(a) major + GM option. USA Hockey "must whenever", NEVER "only": Casebook 608
    // Sit. 1 makes major + GM or match "must be called" for a forceful check on a player along the
    // boards, head first into the boards or goal frame, or reckless; 620(b)/602(a)/608(c) eject in
    // further cases the hosts voice. Glyph on the instruction so the amber run (captionNodes: glyph
    // to END) is the instruction and its price only.
    // W456 diagram review (MAJOR, arrival-test rule 4): pass 3 to W1 fixes W1's facing, so the
    // arriving player's onus and the level caveat ("If your game allows body checking") are
    // restored here. W456 Minor: CORRECTION to the layer-test note above -- the hosts carry only
    // the STEP-OR-GLIDE half of IIHF 101.1 before either marker, not the boards half ("not allowed
    // to use the boards to ... push her into the boards, or pin her along the boards",
    // iihf_rules_2026-27.txt:7601-7602), which FS first voices in the pinch section after both
    // markers. So the boards half is kept here as "never use the boards on an opponent" -- the
    // whole of 101.1's boards ban (eliminate, push or pin), not "pin" alone, which dropped the
    // injurious push; "an opponent", not "her", because "her" has no antecedent heard alone.
    // "sends them head first into the boards or net" = 608(b) / Casebook 608 Sit. 1's "head first
    // into the boards or goal frame"; a bare "head first" was broader than the book.
    'F2 is drawn arriving at the wall, not at the winger. ' +
    // W456 site review (Major, readability): captionNodes() in remark-corpus.mjs splits at the FIRST
    // warning glyph and wraps EVERYTHING from it to the END of the caption in one .warn-inline run --
    // nothing else bounds it. So the price sentence now comes BEFORE the glyph as plain caption text,
    // and the glyph opens the closing instructions, which are the whole amber run. No word changed.
    'In most books a call for checking from behind ends your game every time, in every book it ' +
    'can, and under USA Hockey it must whenever it is forceful at the boards, sends them head first ' +
    'into the boards or net, or is reckless. ' +
    '⚠️ If your game allows body checking, the arriving player carries the whole onus: take the ' +
    'puck, take the ice, or angle them off it, and never finish into the back of a player facing ' +
    'away. In IIHF women\'s hockey, never use the boards on an opponent.',

  describe:
    'Attacking half of the rink, the opposition net at the right, and the same five opposition players as the ' +
    'other forecheck diagrams. Five own players in three bands: F1 alone deep, inside the strong-side faceoff ' +
    'dot; then a flat line of three at the top of the circles — F2 on the strong-side wall, a defenceman in ' +
    'the middle of the ice, F3 on the far wall, all three at exactly the same depth; then the second ' +
    'defenceman alone on the offensive blue line in the middle, as the safety behind them. Three unnumbered ' +
    'routes, because they happen together: F2 becomes the immediate second attacker, stepping out to the ' +
    'strong-side wall, and the ' +
    'defenceman in the middle and F3 on the far wall both slide laterally towards the puck side. F1 is drawn ' +
    'with no route.',

  players: [
    { id: 'G',  team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    { id: 'D1', team: 'opp', pos: 'D', at: CARRIER_D1 },
    { id: 'D2', team: 'opp', pos: 'D', at: OPP_D2 },
    // labelHint (W641): below W1, inside the circle, leaderless.
    { id: 'W1', team: 'opp', pos: 'F', at: 'half-wall:right', label: 'the outlet', labelHint: [3, -8] },
    { id: 'W2', team: 'opp', pos: 'F', at: 'half-wall:left' },

    // 1 — 3 — 1, counted from the goal line outwards: F1 at x 78, the line at
    // x 54, the safety at x 25. Three unambiguous bands.
    // labelHint (W641): one line, left of him across the circle, on a leader. At the floor size
    // the label is ~49 ft long; no two-line slot near him is free (the circle, its dot and the
    // wall labels crowd it), and the 27 Oct slot sat on a neighbour's label.
    { id: 'F1', pos: 'F', at: F1_STEER,   label: 'steers, does not chase', labelHint: [-28.5, 2] },
    // labelHint (W641): below-left of F2, leaderless, clear of "the outlet" above and of
    // "steers, does not chase" below (27 Oct: below him the two read as one two-line label).
    { id: 'F2', pos: 'F', at: LINE3_WALL, label: 'on the wall', labelHint: [-6, -8] },
    // "with the defenceman in the middle as the read-maker" — a defender triangle
    // in the middle of the line of three is what makes this a 1-3-1 rather than
    // the three-forward shape the section explicitly rules out.
    { id: 'D',  pos: 'D', at: LINE3_MID,  label: 'the read-maker', labelHint: [9, -12] },
    { id: 'F3', pos: 'F', at: LINE3_FAR,  label: 'the far wall', labelHint: [-18, -2] },
    // "The single high player is the safety, responsible for anything that gets
    // behind the line of three." One player, in the middle, behind the line.
    // No labelHint (W641): the 27 Oct [-8.5, -7] (under the D, toward our end, short leader across
    // the blue line rather than down it) is not taken at the floor size, and the placer's own slot is
    // identical without it: directly under the D, leaderless, the words across the blue line and
    // clear of "the read-maker" (which stacked with it when it sat to the right, 27 Oct 2026).
    { id: 'D',  pos: 'D', at: 'centre-point', label: 'the safety, last man' },
  ],

  // Unnumbered on purpose. "As the puck commits to one side, the whole line
  // shifts with it" is one movement by three players at once, not a sequence —
  // numbering it would invent an order the section does not state.
  routes: [
    // F2: "the puck-side player becomes an immediate second attacker". Finishes
    // outward towards the wall rather than in at the carrier.
    //     SAFETY, ruled by safety-reviewer. This route is governed by THE ARRIVAL
    //     INVARIANT — stated normatively above `playSvg` in scripts/lib/rink.mjs and
    //     enforced by scripts/check-arrivals.mjs, which fails the build. It is
    //     deliberately NOT restated here. SIX copies of it existed, no two alike and
    //     none enforced: two verbatim in this file, a differently-scoped third in
    //     rink.mjs, two more in faceoffs.mjs and defensive_zone_coverage.mjs, and a
    //     reader-facing sixth in reading_ice_hockey_diagrams.md — plus an operative
    //     ANGLE in defending_the_rush.mjs that the invariant disclaims. The first
    //     consolidation pass found four of the six and would have claimed all of them,
    //     which is how a route came to finish on a player in positions.mjs three
    //     lines below a comment forbidding exactly that. The case history below is
    //     what belongs in this file; the rule is not.
    //     Both of the corpus's previously accepted arrivals sit at d ~ 7 ft with a
    //     bar. This route sat at d = 6.3 ft with an arrowhead, and its clearance
    //     was 0.83 ft against the half-wall value that was committed at the time —
    //     i.e. the ray went through the winger. It only cleared at all because an
    //     unrelated, uncommitted change had moved the half-wall 5.5 ft (33 to 38.5,
    //     site/src/data/rink.json; this said 7 ft). Safety must
    //     not depend on a coordinate edited for a cosmetic reason, so the endpoint
    //     is now expressed relative to the winger himself and capped.
    //     ⚠️ LEGIBILITY, 22 September 2026, AND THE SAFETY NUMBERS IMPROVED RATHER THAN
    //     TRADED. This route ran to { dx: -11, dy: -3 }, i.e. (58, 35.5) from LINE3_WALL's
    //     (54, 33) -- a chord of 4.72 ft drawn under a player glyph 5.80 ft across. The
    //     ENTIRE shaft was hidden and only the terminal bar escaped, reading at 360 px as a
    //     stray tick beside F2, under a caption that says "Note what F2 is drawn doing:
    //     arriving at the wall, not at the winger". The picture did not support the sentence.
    //     LENGTHENING ALONG THE OLD BEARING WAS NOT AVAILABLE and the cap above is why: that
    //     chord already ran nearly at W1, clearing rule 1 by 0.38 ft (d 11.41 ft, theta 16.7
    //     deg, miss 3.28 ft against the 2.9 ft floor), so any extension toward him drops miss
    //     under the floor. The endpoint moves ONTO the wall instead -- dy 0 puts it on the
    //     half-wall line, which is what "arriving at the wall" means literally -- and the
    //     approach turns to meet the boards rather than to run along them:
    //         chord (54,33) -> (59,38.5)   length 7.43 ft, i.e. 1.63 ft clear of the glyph
    //         d to W1 at (69, 38.5)        10.00 ft   (was 11.41; still over the 9 ft mark)
    //         theta, chord against bearing 47.7 deg   (was 16.7)
    //         miss = d.sin(theta)          7.40 ft    (was 3.28, floor 2.9)
    //     So d falls 1.4 ft and the clearance that actually decides legality more than
    //     doubles. Still 'pressure', never an arrowhead: a bar says arrive and contain.
    //     ⚠️ MEASURED AGAINST COMMITTED site/src/data/rink.json -- half-wall {x:69, y:38.5},
    //     top-of-circle {x:54, y:22}, player glyph radius 2.9 ft. The file was unmodified in
    //     the working tree when these were taken, which is the check the cap above exists to
    //     force. Figures are chord-based; check-arrivals.mjs uses the terminal tangent and is
    //     the authority -- it was run after this edit.
    { from: LINE3_WALL, to: { at: 'half-wall:right', dx: -10, dy: 0 }, kind: 'pressure', bow: -2 },
    // The other two: "the whole line shifts with it ... while the others cover
    // the retreat". Lateral, so the key's LATERAL CROSSOVERS symbol and not
    // forward skating — the two mean different things and the key defines both.
    { from: LINE3_MID, to: { at: 'high-slot', dx: -15, dy: 11 }, kind: 'crossovers' },
    { from: LINE3_FAR, to: 'top-of-circle:left', kind: 'crossovers' },
  ],

  puck: OPP_PUCK,
};

// ---------------------------------------------------------------------------

// The pinch. Drawn inside a 2-1-2 because a picture of a defenceman needs forwards
// somewhere and any arrangement of them names a system — so it names the
// document's declared standard forecheck rather than pretending to be system-neutral,
// and the caption says so. The exchange itself the section states generally: "at
// 5-on-5 in every forecheck described above, only one defenceman pinches at a
// time", and every system above keeps F3 high.
//
// Their strong-side winger is NOT drawn. The section's pinch test has two cases —
// arrive on contact so you can "play the puck or legally seal the opposing winger
// against the boards", or, on "a pure race for a loose puck or a dying rim with
// nobody contesting it", arrive clearly first. Drawing the second case keeps every
// arrowhead off a player: a diagram of a defenceman finishing into a winger pinned
// against the boards is a checking-from-behind picture waiting for a bad reader,
// and this section is not the place to teach that contact.
const RIM_FROM = { at: 'corner:right', dx: -1, dy: 1 };     // (81, 35)
const RIM_TO = { at: 'boards:right', dx: -12, dy: -5 };     // (57, 37.5)
const D_STRONG = 'point:right';                             // (25, 20)
const F3_HIGH = { at: 'high-slot', dx: -15 };               // (54, 0)

const forecheckPinch = {
  numbered: true,
  id: 'forecheck-pinch',
  owner: 'content/systems/forechecking_systems.md',
  title: 'The pinch from the point',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player (the
  // W641 notes below); a hint the placer no longer takes at that size was removed.
  labelFloor: true,
  width: 900,

  caption:
    // SHORTENED 22 October 2026 (owner: shorter is better; ~2,850 chars was too long to read or
    // hear). Both hosts -- forechecking_systems.md's pinch section and game_management.md's
    // 'Pinching defencemen' item -- carry the checking scope and the full receiving posture in
    // their own bodies beside the marker, so the caption keeps the instruction, the go/no-go test,
    // the coaching-choice disclosure, the scope prompt and the posture short form.
    'The pinch, inside a 2-1-2: their defenceman rims the puck up the wall, your strong-side ' +
    'defenceman steps down to kill it, and F3 leaves the high middle to cover the point. The test ' +
    'for going is "if you can\'t arrive on contact, don\'t go": you and the puck reach the wall ' +
    'together. On a dying rim with nobody to seal, arrive clearly first or hold the line. The weak-side defenceman stays in the middle, so a failed ' +
    'pinch is a two-on-one, not a breakaway. F3 covering is a common choice, not a law; some teams ' +
    'slide the weak-side defenceman across instead, so ask which yours is. ' +
    // ⚠️ CUT, and the cut is the point: this caption used to end with "a rim that gets past a
    // pinching defenceman is the counter that hurts a 2-1-2 most ... that ranking is coaching
    // emphasis, not a counted one". A RANKING CLAIM AND ITS OWN HEDGE, in a picture that does
    // not depict the ranking. Both live in the owner's 2-1-2 section under "How it is beaten",
    // hedge included, and the cost of a missed pinch survives here in the sentence above
    // ("what makes a failed pinch a two-on-one rather than a breakaway"). Do not re-add it
    // without the hedge; better, do not re-add it.
    // SAFETY SCOPE. The caption's go/no-go test is a CONTACT instruction, so it carries the same
    // scope sentence as forecheck-press, verbatim (forecheck-122 and forecheck-131 carry the same
    // sentence inside their own shared block).
    // It sits LAST, and the placement is load-bearing rather than stylistic. The renderer promotes
    // caption text from the first warning glyph to the END of the caption with no closing delimiter
    // (`captionNodes()` in remark-corpus.mjs), so a glyph on this block anywhere but last would
    // amber every tactical sentence after it and destroy the treatment's meaning. This block used
    // to sit at 29% of the caption, unglyphed, on the argument that the section puts the caveat
    // BEFORE the test ("First, though: none of this applies if you may not body check at all") --
    // but unglyphed it rendered as the faintest text on the page, which is the defect. The section's
    // ordering survives the move because the caption's test is a RESTRAINT ("if you can't arrive on
    // contact, don't go"), not an instruction to hit, so a reader who meets it first is not being
    // told to make contact before being told they may not. Rule text checked against sources/ this
    // session, not carried in:
    // USAH 604(a) "Body checking is prohibited in the 12 & under youth age classifications and
    // below, all Girls'/Women's age classifications and all non-check Adult classifications", plus
    // "A local governing body may prohibit body checking in any classification"; HC 7.3 "This rule
    // applies only in divisions of U13 and below, in female hockey, and any other divisions approved
    // by a Member of Hockey Canada"; IIHF 101.1 bodychecking in women's hockey "allowed when there
    // is a clear intention of playing the puck or attempting to 'gain possession' of the puck with
    // the exception from the situation described in this rule" -- two limbs, then a qualifier. Read
    // at sources/iihf_rules_v1.1.txt:7491-7493 this session, and identical there in v1.0, in the
    // repaired mirror iihf_rules.txt, and in the 2026/27 book.
    // ⚠ THIS QUOTATION USED TO STOP AT "playing the puck" -- one limb short, qualifier gone --
    // and the caption below was written off it and shipped the same truncation. With "only" in
    // front of it that is not a truncation but a FALSE PROHIBITION: it told a woman playing under
    // the IIHF book that a check made while going for a puck she does not yet have is illegal. It
    // is legal. A truncated quotation in a provenance comment is how a half-rule reaches a
    // listener; the same half-rule shipped in on_ice_communication.mjs and in this file's
    // forecheck-122 and forecheck-131 captions, and all four were repaired together. The short
    // form for the qualifier is the corpus's settled one, matched to on_ice_communication.mjs so
    // the two files cannot drift.
    // And its SEPARATE boards limb: where two or more
    // players are competing for possession "they are not allowed to use the boards to make contact
    // with an opponent to eliminate her from the play, push her into the boards, or pin her along
    // the boards". ⚠ An earlier version of this comment attached the proviso "provided that
    // 'possession of the puck' remains the sole object" to that boards limb. It does not belong to
    // it -- it qualifies the PRECEDING sentence, the push-and-lean permission -- and the boards
    // limb has its own trigger, which is competing for the puck. Re-read in sources/ this session.
    // ⚠ THE CAPTION USED TO SAY that where checking is barred "the seal against the boards is not
    // available to you" and that 101.1 bars using the boards "to eliminate an opponent". Both were
    // harsher than the book and than the owning section: 101.1's second-to-last paragraph lets a
    // player "hold their ground" any time they have "established their position on the ice", and
    // its boards limb bars ELIMINATE, PUSH and PIN -- all three -- not position; USA Hockey's
    // Glossary names a wall battle competitive contact. Repaired (29 Sep 2026) to the wording of
    // forechecking_systems.md's section "What your book allows when you get there".
    // ⚠ AND THE HOLD-GROUND PERMISSION IS CONDITIONAL ON ARRIVING FIRST. 101.1's LAST paragraph is
    // "Any move by a Player to step or glide into an opposing Player will be assessed at least a
    // minor penalty (2') for an 'illegal hit'", and the stationary-player paragraph obliges the
    // OPPONENT to skate around a player already stationed between her and the puck. So the IIHF
    // clause says "only once you got there first": an unconditioned "hold the ice" licensed moving
    // into a player who was there before you. The USA Hockey clause was also re-voiced from "still
    // counts as competitive contact" (a defined term, undecodable voiced alone) to "is still
    // allowed". Re-read in sources/iihf_rules_2026-27.txt this session.
    // ⚠ HISTORY: the comments from here down describe the LONG scope block this caption carried
    // until 22 October 2026. It now carries a short scope sentence (see the SHORTENED note at the
    // top of the caption). Since the same date no caption carries the long block: forecheck-122
    // and forecheck-131 were cut to a shorter shared block too. The provenance and the ", so"
    // ruling below still govern the short sentence every one of them keeps.
    // The second sentence is the consequence, without which the reader has a rule and no play.
    // ⚠ 604(b) IS CARRIED WITH 604(a) AND MUST STAY IN THE SAME SENTENCE AS IT. USAH 604(b)
    // (sources/usah.txt:3577), read this session: "Any time a team from a Competitive Contact
    // category (see sub-section (a) above) plays a team from a Body Checking category, body
    // checking shall be prohibited under this rule." 604's Note 2 (:3546) names the two categories
    // -- Competitive Contact is where checking is prohibited, Body Checking where a legal check is
    // permissible -- and (a) closes "These levels would be considered the Competitive Contact
    // Category of play" (:3558). That pairing is what makes "any time a checking team plays a
    // non-checking one" the whole of (b) rather than a narrowing of it.
    // WHY: (a) on its own is an enumeration of DIVISIONS, and a fifteen-year-old in a 16U checking
    // division hears it, finds himself in none of the listed bars, and concludes he may check. (b)
    // makes the permission a property of the FIXTURE -- the exposure at a tournament with mixed
    // entries, or a girls' team entered on a boys' schedule. The framing verb was widened with it,
    // because the clause alone answers a question the old verb ("which book you are under") did not
    // ask. Both halves are inside ONE sentence deliberately: _split_paragraph breaks only where the
    // previous atom ended a sentence, so a hazard and its counterweight split across two sentences
    // can be voiced as two units, and this pair may not be.
    // (Until 22 Oct 2026) this block was VERBATIM SHARED with forecheck-122, forecheck-131 and
    // forecheck-press.
    // ⚠ HISTORY: until 22 October 2026 all four captions carried the full 604/7.3/101.1
    // enumeration, byte-identical from "many leagues" onward. None does now: forecheck-press
    // carries the short sentence "In many leagues body checking is not allowed at all, so find
    // out whether you may body check in this game, not just in your division."; since W470
    // (18 November 2026) forecheck-pinch carries it without the "In many leagues ... so" lead
    // ("Find out whether you may body check in this game, not just in your division."); and
    // forecheck-122 and forecheck-131 carry that same sentence inside their own shorter shared
    // block. The lead-ins differ on purpose; diff from "In many leagues", not from the glyph.
    //
    // ⚠ THE ", so" SHAPE IN THIS SENTENCE WAS REFERRED AS A POSSIBLE INVERSION AND RULED **NOT A
    // DEFECT**, on the rendered audio, by safety-reviewer. Recorded here so the next reader of this
    // shape does not re-refer it. The sentence — "body checking is not allowed at all, so find out
    // which book you are under" — genuinely IS a main-clause negation sitting immediately before a
    // separator that is not a full stop, with an imperative tail, which is the first half of the
    // corpus's named inversion shape and is why it was right to refer it rather than wave it through.
    // It fails the shape on the discriminator's last limb. Applied one limb at a time: main-clause
    // negation — yes. Separator not a full stop — yes. Embedded in a relative or subordinate clause —
    // no. Behind a MATCHED PAIR of parenthetical dashes — no. Resolved by an intervening "so" or
    // "but" — YES, the separator is the word "so". Leave.
    // AND THE TEST THAT OUTRANKS THE DISCRIMINATOR — ask what the inverted reading actually SAYS,
    // not merely whether one is available — clears it twice over.
    // (1) The proposed inversion, "do not find out which book you are under", needs negation to
    // project out of a declarative clause with an inanimate subject ("body checking"), across a
    // consequence connective, and into an IMPERATIVE clause with a different subject. English marks
    // that reading with "so don't". Every inversion this corpus has actually repaired attaches its
    // tail to a BARE separator — an em dash or a colon, no connective — so the tail reads as one more
    // item inside the negation's scope. There is no bare separator here, and "so" does the opposite
    // job: it marks what follows as the CONSEQUENCE of the negation.
    // (2) The decisive half, and the same ground on which `winger-dz-reverse` was read and left:
    // carrying the negation forward does not produce the opposite instruction. The negation here IS
    // the protective half — checking may be barred where you play — and the tail is protective too,
    // so the two clauses point the same way. A listener who mis-carries polarity anywhere in this
    // sentence ends up MORE cautious, not less. Every inversion the corpus has repaired runs the
    // other way: a protective instruction coming out prohibited.
    // READ ALONE BEFORE RULING, not reasoned about. `python3 scripts/md_to_speech.py --only
    // forechecking_systems` voiced this sentence as its own <p>, and in the forecheck-122 and
    // forecheck-131 hosts the chunk packer put it CHUNK-INITIAL (before 22 October 2026, when those
    // captions were cut) — the listener met it with no preceding sentence at all, the hardest case,
    // and the case it was ruled in.
    // ⚠ DO NOT "REPAIR" IT BY BREAKING THE SENTENCE AT THE "so". A full stop there would separate the
    // hazard from what to do about it, which is the split _split_paragraph makes voiceable as two
    // units — the one thing the 604(a)/604(b) note above forbids for this exact block.
    // W362 (16 November 2026): GLYPH MOVED only, no word changed. captionNodes() ambers from the
    // glyph to the END, so the 417-char amber carried this scope sentence too; the glyph now opens
    // the receiving-posture prohibition below, which is the hazard this caption warns of.
    // W470 (18 November 2026): CUT the lead "In many leagues body checking is not allowed at all,
    // so" -- the find-out prompt and the barred-case instruction after it carry the scope, and the
    // ", so" ruling above therefore no longer applies to THIS caption (forecheck-press keeps the
    // long form). Same sentence otherwise; the negation still closes on a full stop.
    'Find out whether you may body check ' +
    'in this game, not just in your division. Where it is barred, a pinch is a play on the puck, ' +
    'not a check. ' +
    // RECEIVING POSTURE, SHORT FORM. This caption's go/no-go test sends a defenceman down the wall
    // at speed, so it keeps the prohibition, scoped as its owner scopes it ("in every league,
    // checking or not" -- unexpected contact happens in non-check hockey too), even though the
    // sentence before it is about where checking is barred. It sits inside the amber band, at
    // the end, so the glyph-to-end promotion covers safety and nothing else.
    // ⚠️ DEMOTED 22 October 2026 (owner ruling 23 Sep: the full posture belongs where the page is
    // ABOUT board contact; demote it where inherited). This caption used to carry the whole of
    // it -- skates parallel, "not the whole shoulder if you can help it", "three separate
    // prohibitions", the cervical-spine mechanism and Heads Up Hockey's "can occur at walking
    // speed" (sources/huh.txt:228-229). The pinch section now carries all of that in its own
    // body, beside the marker: forechecking_systems.md's paragraph opening "And a pinch takes you
    // to the wall, so the receiving posture is yours too", and its ```facts Never: line. The
    // other host, content/systems/game_management.md, uses the picture for the pinch decision and
    // teaches no wall play, so the prohibition plus the short form is what a listener there needs.
    // Its wording and order are WALL_POSTURE_SHORT's -- see wall_contact_clauses.mjs.
    '⚠️ In every league, checking or not, never turn your back to anyone coming at you on the ' +
    'wall, and never duck. ' +
    WALL_POSTURE_SHORT,

  describe:
    'Attacking half of the rink, the opposition net at the right, with the puck in the strong-side corner. ' +
    'Three opposition players: the defenceman D1 in the corner rimming the puck up the wall, their far winger ' +
    'W2 already high on the weak side heading for the exit, and the goalie. Five own players in a 2-1-2: ' +
    'F1 deep, sealing the strong-side corner; F2 deep inside the strong-side circle; F3 high in the middle at ' +
    'the top of the circles; the strong-side defenceman at the offensive blue line; and the weak-side ' +
    'defenceman at the line but shaded into the middle of the ice. Three numbered routes: one, the rim ' +
    'travelling up the boards outside everybody; two, the strong-side defenceman stepping down the wall to ' +
    'meet it, the two arrows finishing about ten feet apart and pointing at each other; three, F3 leaving the ' +
    'high middle for the vacated point, stopping short of the defenceman who is still drawn on it.',

  players: [
    { id: 'G',  team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    // Short label on purpose. "rims it up the wall" is 19 characters, and the
    // placer sizes a label by its character count: the long version was wide
    // enough to collide with F1's glyph in every slot near the carrier, so it fell
    // through to the grid fallback and landed nearer F1 than the carrier it named.
    // The route and the caption say what a rim is.
    // labelHint (W641): just below him, leaderless; the placer's own slot was a leader nearer
    // F1's glyph than his. W646 (3 Dec 2026): was [3, -7]; the 4.5 ft triangle a two-character id
    // now draws in reserves a box that slot overlapped, the hint was refused, and the placer put
    // the words 8 ft lower on a leader, 2.75 ft from F1's ink and 8.95 from D1's. [4, -8] is the
    // old slot one foot out: leaderless, D1 nearer by ink by 2.16 ft (1.71 at HEAD).
    { id: 'D1', team: 'opp', pos: 'D', at: 'corner:right',   label: 'the rim', labelHint: [4, -8] },
    // "by the time their defenceman has the puck down there their forwards have
    // already released above it — climbing towards their blue line looking for
    // the exit". Drawn because it is the reason the weak-side defenceman stays
    // home; without an opponent going the other way, a safety looks like a player
    // doing nothing.
    { id: 'W2', team: 'opp', pos: 'F', at: { at: 'top-of-circle:left', dx: -6, dy: -4 },
      label: 'already climbing', labelHint: [0, -7] },

    // Two deep, one high, two on the line — the 2-1-2 of the section above, with
    // the puck now in the corner rather than behind the net.
    // Both deliberately unlabelled: this diagram is about the defencemen, and the
    // five labels it does carry are the five things it teaches. A label on F1 came
    // out 11 ft from F1 and 13.9 ft from F2, which is close enough to be either.
    { id: 'F1', pos: 'F', at: { at: 'faceoff-dot:right', dx: 3, dy: 5 } },
    { id: 'F2', pos: 'F', at: { at: 'half-wall:right', dx: -9, dy: -10 } },
    // "Pinch only when F3 is high and in position to rotate back and cover the
    // point you are vacating. This is the exchange that makes pinching safe: you
    // go down, F3 comes back. If F3 is in the corner, the exchange is not
    // available."
    // labelHints (W641): "covers the point" below F3, leaderless; "arrive on contact" left of the
    // D on two lines, leaderless, off the blue line.
    { id: 'F3', pos: 'F', at: F3_HIGH,                                     label: 'covers the point', labelHint: [-6, -8] },
    { id: 'D',  pos: 'D', at: D_STRONG,                                    label: 'arrive on contact', labelHint: [-15, -2], labelWrap: true },
    { id: 'D',  pos: 'D', at: { at: 'point:left', dy: 12 },                label: 'the safety' },
  ],

  routes: [
    // 1 — the rim. It hugs the boards and passes outside F2, which is the whole
    //     reason a rim beats a forechecker sealing you in: it goes around
    //     everybody rather than through them. Drawn with the key's PASSING symbol
    //     because that is the published symbol for a puck travelling on its own;
    //     the key has no separate symbol for a rim, and inventing one is the
    //     failure the notation header in rink.mjs records.
    { from: RIM_FROM, to: RIM_TO, kind: 'pass', bow: -2 },
    // 2 — the pinch. Ends about ten feet short of where the rim's arrow ends, so
    //     the two point at each other and the picture says "these arrive
    //     together" rather than "the defenceman gets there first", which the
    //     section never promises. Neither arrowhead lands on a player.
    { from: D_STRONG, to: { at: 'boards:right', dx: -22, dy: -5 }, kind: 'skate', bow: 3 },
    // 3 — the rotation behind the pinch. "The common default is that F3 recovers
    //     towards the middle and replaces them at the blue line" — that clause is
    //     what this arrow draws, and it is the only part worth quoting here: the
    //     rationale the section attaches to it has already been rewritten once (it
    //     used to end "this is the single most commonly missed job on the
    //     forecheck", a ranking the corpus no longer makes), while the clause the
    //     arrow depends on did not change. A default and not a law — the caption
    //     names the same two alternatives the section does, the weak-side D sliding
    //     across and pinching only on F3's call.
    //     Stops nine feet short of the defenceman's glyph, which is still drawn at
    //     the point it is in the act of leaving.
    { from: F3_HIGH, to: { at: 'point:right', dx: 6, dy: -7 }, kind: 'skate', bow: -2 },
  ],

  puck: { at: 'corner:right', dx: -1.5, dy: 1.5 },
};

// ===========================================================================
// THE ROTATION. This is the only diagram in the file that is not about a shape.
//
// The section it belongs to ("F1 / F2 / F3 — Roles, Not People") is a DEFINITION
// and a definition is not a thing to draw. Its subsection "The roles rotate
// mid-shift" is not: it is three players changing job at one instant, which is
// who-is-where-when and is exactly what a picture can carry and a sentence
// cannot. So the diagram is placed on the subsection, not on the section.
//
// THE DEVICE, stated once because everything below depends on it: the GLYPH
// carries the role the player has just TAKEN and the LABEL carries the role they
// held a second ago. That is why an `F3` is drawn deep and an `F2` high — the
// labels have moved and the bodies have not yet. Read the other way round the
// picture is nonsense, so the caption says the device outright in its second
// sentence rather than leaving it to be inferred.
//
// Five opposition players, the same cast as the four system diagrams, because a
// rotation drawn against two opponents looks like a rotation nobody is
// contesting. D2 is the ONE cast member that moves: OPP_D2 (78, -28) sits 12 ft
// from where the new F1 has to stand, which left no room to draw him arriving.
// He is at (84, -32) here — still the far corner, further from the middle.
const ROT_D2 = { at: 'corner:left', dx: 2, dy: 2 };            // (84, -32)
// Deep on the strong side, where the beaten forechecker actually was: he was on
// the carrier when the carrier still had it.
const ROT_BEATEN = { at: 'goal-line', dy: 18 };                // (89, 18)
const ROT_NEAREST = { at: 'faceoff-dot:left', dx: -3, dy: -4 }; // (66, -26)
// The high middle, the same (54, 0) every other diagram in this file uses for a
// forward in the middle band.
const ROT_HIGH = { at: 'high-slot', dx: -15 };                 // (54, 0)

const forecheckRolesRotate = {
  id: 'forecheck-roles-rotate',
  owner: 'content/systems/forechecking_systems.md',
  title: 'The roles rotate mid-shift',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player (the
  // W641 notes below); a hint the placer no longer takes at that size was removed.
  labelFloor: true,
  width: 900,

  // ⚠️ TRIMMED AGAIN 25 October 2026 (1,311 chars). CUT: "nobody has swapped position, they
  // have swapped job" and "who is nearest the puck decides it", both voiced beside the marker in
  // each host (forechecking_systems.md chunk 008, rink_map.md chunk 042), and the restated
  // definition of F1/F2/F3. The safety unit from the ⚠️ to the end is unchanged.
  // ⚠️ SHORTENED 23 October 2026 (voiced 1,856 chars). CUT: the step-by-step rotation narrative,
  // which forechecking_systems.md voices in the chunk before ("First... Second... Third") and
  // rink_map.md in the chunk before ("Nobody swaps positions; they swap jobs"), reduced to one
  // sentence keyed to the glyphs. KEPT IN FULL SENSE, because neither host voices it beside the
  // marker: the onus/back limb and the body-checking scope (USA Hockey 604(a)/(b), Hockey Canada
  // 7.3), now without rule numbers -- the sibling forecheck captions keep the cited form.
  // SAFETY SCOPE, ruled by safety-reviewer. The caption instructs a forward to close on a
  // carrier picking a puck up in his own corner, which is the same exposure forecheck-212's
  // "goes hard at the puck carrier" creates, so it carries the same short scope sentence in
  // the same settled words. GLYPH LAST: remark-corpus.mjs captionNodes() promotes from the
  // first warning glyph to the END with no closing delimiter, so a glyph anywhere but last
  // ambers the tactical prose after it.
  // Rule text checked against sources/ this session, not carried in:
  // USAH 604(a) (sources/usah.txt:3555) "Body checking is prohibited in the 12 & under youth
  // age classifications and below, all Girls'/Women's age classifications and all non-check
  // Adult classifications"; HC 7.3 (sources/hc.txt:6005) "This rule applies only in divisions
  // of U13 and below, in female hockey, and any other divisions approved by a Member of
  // Hockey Canada".
  // USAH 604(b) (sources/usah.txt:3577), read this session: "Any time a team from a Competitive
  // Contact category (see sub-section (a) above) plays a team from a Body Checking category, body
  // checking shall be prohibited under this rule." 604's Note 2 (:3546) names the two categories --
  // Competitive Contact is where checking is prohibited, Body Checking where a legal check is
  // permissible -- and (a) closes "These levels would be considered the Competitive Contact
  // Category of play" (:3558). That pairing is what makes "any time a checking team plays a
  // non-checking one" the whole of (b) rather than a narrowing of it. WHY IT IS IN THE CAPTION AT
  // ALL: (a) alone is an enumeration of DIVISIONS, and a reader in a checking division finds
  // himself in none of them and stops. (b) makes the permission a property of the FIXTURE, which
  // is the exposure at a tournament with mixed entries or a girls' team on a boys' schedule. It
  // is inside the same sentence as (a) on purpose: the hazard and its counterweight have to be
  // one voiced unit, and _split_paragraph breaks only at sentence ends.
  // W361 (16 November 2026): ORDER, plus one addition. captionNodes() ambers from the glyph to the
  // END, so the 608-char amber put the body-checking scope list in amber. The scope sentence and its
  // list now come BEFORE the glyph as plain caption text, and the amber is the onus instruction alone
  // ("Being the new F1 ... never finish into their back."). "Find out first" still precedes the list.
  // ADDED: "; and CARHA in every game", as W360 M2 added to forecheck-212 -- the list was a closed
  // list of the books that bar checking and omitted CARHA, which bars it in every game (carha_2026.txt
  // Rule 49(a): a penalty for any player who "intentionally bodies, pushes, shoves" or "does not
  // avert body contact"). The comment above about the glyph being LAST still holds.
  // W362 (16 November 2026): ADDED to the plain list before the glyph (amber unchanged), as on
  // forecheck-212: USA Hockey 604(a)'s local opt-out ("A local governing body may prohibit body
  // checking in any classification"), Ice Hockey UK junior U10/U12 (ihuk_junior_roc.txt,
  // "non-checking") and the Women's NIHL (ihuk_wnihl_roc.txt, "Full ice, non-checking").
  // rink_map.md hosts this diagram, so British readers hear the list.
  // W289 (11 November 2026) left this whole at 1,121 chars: rink_map.md (chunk 042) did not voice
  // the rotation, the lock-system alternative or any body-checking scope near the marker.
  // ✂️ TRIMMED 12 November 2026, W296: 1,121 -> 957 chars. CUT: the rotation sentence ("The
  // beaten F1 climbs into support as the new F3, the old F2 ... as the new F2"). rink_map.md now
  // voices it in a new paragraph directly after the marker, in the caption's chunk 042;
  // forechecking_systems.md voices it in the "First / Second / Third" list directly before the
  // marker, in the caption's chunk 009. KEPT: the glyph/label key, the 2-1-2 default and
  // lock-system alternative, the defencemen-do-not-rotate note, and the whole safety unit from
  // the glyph to the end, word for word -- rink_map.md (chunk 042) and forechecking_systems.md
  // (chunk 009) voice no body-checking scope beside the marker, and the lock system is voiced in
  // neither host's caption chunk or the next.
  caption:
    // W470 (18 November 2026): lead reworded, same moment -- the picture draws the opposition's
    // D-to-D (D1 to D2, both team 'opp') as a dashed pass. "the opponents" is kept so the pass is
    // not heard as your own defencemen's, which the next sentence but one is about.
    // forechecking_systems.md voices the opponents' D-to-D in the paragraph before the marker;
    // rink_map.md (:599) voices it only in the paragraph AFTER the marker ("The jobs change hands
    // mid-shift too"), so there the caption is the first time a listener hears it.
    'Drawn just after the opponents pass it defenceman to defenceman. The letter in ' +
    'each glyph is the role just taken; the label beside it is the role held a second earlier. ' +
    'The shape is this guide\'s ' +
    // W457 (18 November 2026): the list is now CHECKING_BARRED_WHERE (byte-identical to what
    // stood here). KEPT, because rink_map.md voices no body-checking scope at all beside this
    // marker (its F1/F2/F3 section is vocabulary). GLYPH MOVED, as on forecheck-212-stacked: the
    // "not a licence" framing and the onus clause are now plain text and the amber run is the
    // instruction alone ("Take the puck ... into their back."). The colon after "on you" became a
    // full stop for that; no word cut. Spoken "Important." is per caption, so unchanged.
    // W-next (19 November 2026), 1,101 chars -> see diagrams.json: the CHECKING_BARRED_WHERE
    // enumeration REPLACED by forecheck-212's W471 summary, word for word ("It is commonly barred at
    // younger ages, in girls' and women's hockey and in non-check adult leagues."), which a
    // safety-reviewer ruled sufficient for forecheck-212 in five hosts, forechecking_systems.md among
    // them. The find-out prompt and "per fixture, not just per division" (USA Hockey 604(b)) are KEPT.
    // rink_map.md, this caption's other host, voices the full list in its own "Where checking is
    // barred" paragraph (section 6, not beside this marker) -- so the per-host safety call for
    // rink_map.md was not covered by the W471 ruling; a safety-reviewer ruled the summary
    // sufficient there too on 19 Nov 2026 (W501 record).
    // ADDED "so find out which your team runs" after the lock-system alternative (non-negotiable 7:
    // the caption named a default and an alternative but never sent the reader to find out).
    // W501(10) (19 November 2026): "so find out which your team runs" -> "so ask which your team
    // runs", the wording forecheck-122 uses, because "Find out first whether you may body check"
    // follows one sentence later and the caption said "find out" twice. Body-check sentence, "per
    // fixture, not just per division" and the amber instruction unchanged byte for byte. Same change
    // on forecheck-212. "and in every CARHA game" was considered and NOT added: "non-check adult
    // leagues" already covers a CARHA game, and naming one book reopens the enumeration W471 replaced.
    'default 2-1-2; a lock system pins one winger to the third job instead, so ask which your ' +
    'team runs. The defencemen hold the offensive blue line and do not rotate. Find out first ' +
    'whether you may body check in this game at all — it can change per fixture, not just per ' +
    'division. It is commonly barred at younger ages, in girls\' and women\'s hockey and in ' +
    'non-check adult leagues. ' +
    'Being the new F1 is not' +
    ' a licence to go through the carrier. The new carrier is about to turn their back to you, ' +
    'so the onus is on you. ⚠️ Take the puck, take the ice, or ' +
    'angle them off it, and never finish into their back.',

  describe:
    'Attacking half of the rink, the opposition net at the right, and the same five opposition players as ' +
    'the forecheck diagrams: the defenceman D1 behind the net, who has just passed; their partner D2 taking ' +
    'that pass in the corner at the bottom of the picture (your right as you attack); the wingers W1 and W2 on the two half-walls; and the goalie in the ' +
    'crease. Five own players. The three forwards are labelled twice over — the letters inside the glyphs ' +
    'are the roles they have just taken and the words beside them are the roles they held before the pass. ' +
    'Deep beside the net toward the top of the picture, the side the pass left from, stands the forward marked F3, labelled "was F1, beaten", with an ' +
    'arrow taking them up ice towards the high middle. Down toward the bottom of the picture, near the new carrier, stands the forward marked F1, ' +
    'labelled "was F2, closest", with a short route ending in two bars up ice of the new carrier and on their inside, toward the middle, short of them and pointed past them rather than at them. In the ' +
    'high middle stands the forward marked F2, labelled "was F3, high", with an arrow taking them down and ' +
    'across toward the bottom of the picture. The two defencemen are on the offensive blue line at the points, with no ' +
    'routes at all. A dashed pass runs from behind the net, round the back of the goal, to the corner at the bottom of the picture.',

  players: [
    { id: 'G',  team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    // Unlabelled (W641 diagram review): "the D-to-D" had no slot beside D1 at the floor size and
    // landed nearer F2's glyph than D1's -- a wrong-player read (W405). The caption opens "Drawn
    // just after the opponents pass it defenceman to defenceman" and the dashed D1 -> D2 pass
    // shows it, so the picture loses nothing.
    { id: 'D1', team: 'opp', pos: 'D', at: CARRIER_D1 },
    { id: 'D2', team: 'opp', pos: 'D', at: ROT_D2,              label: 'the new carrier' },
    { id: 'W1', team: 'opp', pos: 'F', at: 'half-wall:right' },
    { id: 'W2', team: 'opp', pos: 'F', at: 'half-wall:left' },

    // GLYPH = the new role, LABEL = the old one. See the header note.
    { id: 'F3', pos: 'F', at: ROT_BEATEN,  label: 'was F1, beaten', labelHint: [-12, 8] },
    { id: 'F1', pos: 'F', at: ROT_NEAREST, label: 'was F2, closest', labelHint: [-21, -4] },
    // labelHints (W641): "was F1, beaten" up and left on a leader, "was F2, closest" and "was F3,
    // high" left of their players, leaderless. "the new carrier" keeps the placer's slot with a
    // leader: no hint is taken at the floor size, and it sat nearer another glyph than D2 at the
    // old size too. The caption needs it.
    { id: 'F2', pos: 'F', at: ROT_HIGH,    label: 'was F3, high', labelHint: [-18, 0] },
    // Unlabelled deliberately: five labels is already the ceiling the placer
    // handles well here, and these two do not rotate, which is the caption's job
    // to say rather than the picture's.
    { id: 'D',  pos: 'D', at: 'point:right' },
    { id: 'D',  pos: 'D', at: 'point:left' },
  ],

  // UNNUMBERED, and the reason is forecheck-131's: the three responses happen at
  // once, and numbering them would teach a reader to wait for one before starting
  // the next. The section numbers its three steps, but that is an order of
  // exposition, not an order in time. The pass is told apart from the responses by
  // being drawn as a pass — dashed — rather than by a numeral.
  routes: [
    // The D-to-D itself, round the BACK of the goal. Bowed 5 because the straight
    // chord goes through the net: sampled on the drawn quadratic, the curve's
    // minimum x while |y| <= 3.6 is 93.63 against a back rail at 92.33, and its
    // maximum x is 94.08 against end boards at 100. At bow 0 that minimum is 91.46,
    // i.e. inside the goal frame.
    // ENDS SHORT OF D2 (W646, 3 Dec 2026). It used to end on D2's anchor, and once D2's
    // two-character triangle grew to circumradius 4.5 the arrowhead was painted entirely
    // under it and vanished. The tip is now corner:left +(4, 6.5) = (86, -27.5): 4.92 ft from
    // D2's anchor, 1.33 ft of white from his ink (clear of his 1.0 ft halo), with an end
    // tangent of (-0.47, -0.88), so the arrowhead still points into him and reads as the pass
    // to D2. The start is CARRIER_D1 (94, 7.5). Same rule as defender.mjs: a pass drawn to a
    // receiver's anchor buries its arrowhead inside the glyph. The corpus's own instruction is to take a D-to-D
    // behind your own net rather than through the slot, so a picture of one cutting
    // across the goal mouth would contradict the sibling document that owns it.
    { from: CARRIER_D1, to: { at: 'corner:left', dx: 4, dy: 6.5 }, kind: 'pass', bow: 5 },
    // The new F1 closing. `pressure`, so it ends in two bars: arrive and contain,
    // not continue through.
    // ⚠️ RE-AIMED W555 (20 Nov 2026): the old tip (75, -29) made the route (66,-26) -> (75,-29),
    // unit (0.949, -0.316), point DEAD at D2's body -- check-arrivals form [f]: d 9.49 ft, tangent
    // miss 0.00 -- under a caption that says "never finish into their back". The puck is still in
    // flight behind the net, so no stick-on-puck reading was available. New tip (76, -27): chord
    // (10, -1), unit (0.995, -0.0995); tip -> D2 (84, -32) is (8, -5), d 9.43 ft, and the tangent
    // passes D2's anchor by 4.18 ft on his INSIDE (the middle side). The tip itself is ~8 ft UP ICE
    // of D2 and ~5 ft toward the middle -- NOT between him and the net (it is 8.7 ft off the D2 -> net
    // line; a W555 draft said otherwise and was corrected on review). It points into the ice D2 would
    // skate out into -- "take the ice", not the man. The tip is now 7.8 ft off the D2 -> W2 line
    // (was 10.9). All figures assume site/src/data/rink.json as of 20 Nov 2026 (corner:left (82,-34),
    // faceoff-dot:left (69,-22), half-wall:left (69,-38.5)); re-derive if that file's anchors move.
    { from: ROT_NEAREST, to: { at: 'corner:left', dx: -6, dy: 7 }, kind: 'pressure' },
    // The beaten forechecker climbing. THE MOST IMPORTANT ARROW IN THE PICTURE,
    // because it draws the thing the section says not to do the opposite of: he
    // goes up ice, not back at the puck. Its tip is in open ice with no opponent
    // within 25 ft.
    { from: ROT_BEATEN, to: { at: 'top-of-circle:right', dx: 6, dy: -12 }, kind: 'skate' },
    // The old F3 dropping into the support job.
    { from: ROT_HIGH, to: { at: 'high-slot', dx: -12, dy: -16 }, kind: 'skate' },
  ],

  puck: OPP_PUCK,
};

// ---------------------------------------------------------------------------

// The 2-3 and the left-wing lock. Drawn against the same opposition cast as the
// four system diagrams above, for the same reason they share it: the reader is
// being asked to tell these shapes apart, and can only do that if the only thing
// that changes between the pictures is the thing being compared.
//
// F1 and F2 sit on STACK_F1 and STACK_F2, the stacked 2-1-2's two deep forwards,
// and that is deliberate rather than lazy. Against the stacked picture this one
// then differs in EXACTLY ONE THING — where the third forward is — which is
// exactly what the section says the lock is: "instead of joining the attack, they
// drop back to the half-boards".
//
// The third forward is `F3` and not `LW`. The style guide's label set has no LW,
// and the section's own headline rule is that F1/F2/F3 are roles set by order of
// arrival and not people, so putting a body's position inside the glyph would
// contradict the document three sections earlier. The caption carries the classic
// personnel and the modern variant that does not use it.
// W515(1), 20 November 2026: was 'half-wall:left' (58, -38.5), the BOTTOM wall -- which in the
// attacking frame (+x attacking, so +y is the attacker's LEFT) is the RIGHT winger's wall, under a
// title, caption and host paragraph that all say the LEFT winger locks. rink.json's sided keys
// name +y "right", so the attacker's left half-wall is 'half-wall:right'. Route mirrored with it.
const LOCK_WINGER = { at: 'half-wall:right', dx: -11 };        // (58, 38.5)

const forecheck23Lock = {
  id: 'forecheck-2-3-lock',
  owner: 'content/systems/forechecking_systems.md',
  title: 'The left-wing lock',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player (the
  // W641 notes below); a hint the placer no longer takes at that size was removed.
  labelFloor: true,
  width: 900,

  // ⚠️ SHORTENED 23 October 2026 (voiced 1,933 chars). CUT: the cost sentence (fifth attacker,
  // a disciplined winger), which forechecking_systems.md voices in the chunk before (facts
  // "Risk.") and the paragraph after ("What it concedes"). KEPT: the default-plus-ask, the
  // highest-winger alternative, the lane disclosure, the onus/back limb and the checking scope.
  // 24 October 2026 (1,218 -> shorter): CUT the onus/back limb ("take the puck, take the ice,
  // or angle them off it, and never finish into their back") and "hard means how fast you
  // arrive". forechecking_systems.md is the ONLY host, and the paragraph directly above the
  // marker voices the onus limb word for word under its own ⚠️, with the facts block's
  // "Never:" line carrying it too. KEPT, because the host's adjacent prose has only the short
  // "find out first" form: the whole USAH 604(a)/(b) and HC 7.3 checking scope, unchanged.
  // Also cut: "against the same puck carrier..." and "the famous version is the left-wing
  // lock" (the paragraph above opens on exactly that).
  // SAFETY SCOPE, ruled by safety-reviewer. The caption instructs two forwards in on a carrier
  // the picture puts behind his own net, so it carries the same exposure as forecheck-212 and
  // the same settled scope sentence -- which is also what the section itself does: '"Hard"
  // means the same thing here as it does in the 2-1-2, and carries the same two conditions'.
  // GLYPH LAST, same renderer reason as every other caption in this file.
  // Rule text checked against sources/ this session, not carried in: USAH 604(a)
  // (sources/usah.txt:3555); HC 7.3 (sources/hc.txt:6005).
  // USAH 604(b) (sources/usah.txt:3577), read this session: "Any time a team from a Competitive
  // Contact category (see sub-section (a) above) plays a team from a Body Checking category, body
  // checking shall be prohibited under this rule." 604's Note 2 (:3546) names the two categories --
  // Competitive Contact is where checking is prohibited, Body Checking where a legal check is
  // permissible -- and (a) closes "These levels would be considered the Competitive Contact
  // Category of play" (:3558). That pairing is what makes "any time a checking team plays a
  // non-checking one" the whole of (b) rather than a narrowing of it. WHY IT IS IN THE CAPTION AT
  // ALL: (a) alone is an enumeration of DIVISIONS, and a reader in a checking division finds
  // himself in none of them and stops. (b) makes the permission a property of the FIXTURE, which
  // is the exposure at a tournament with mixed entries or a girls' team on a boys' schedule. It
  // is inside the same sentence as (a) on purpose: the hazard and its counterweight have to be
  // one voiced unit, and _split_paragraph breaks only at sentence ends.
  caption:
    // W602 (21 Nov 2026), caption-echo census: the shape and the lock's mechanics are CUT. The
    // host's "Shape:" line and the left-wing-lock paragraph directly above the marker say both
    // ("drop back to the half-boards and, if the puck is not won, slide into line"). The arrow
    // legend stays because the arrow is on the picture.
    'The 2-3 lock. The third forward’s arrow stops short of the blue line because they slide ' +
    'into line only if the puck is not won; the lane they fill is a coaching detail. Some teams lock whichever winger is ' +
    'highest rather than always the left. This guide\'s default is a 2-1-2, so ask which your ' +
    // W362 (16 November 2026): ORDER, plus one word change. captionNodes() ambers from the glyph to
    // the END, so the 387-char amber carried the 604(a)/(b) / 7.3 list. The list now comes FIRST as
    // plain text, still one sentence holding (a) and (b) together, and its "it" became "body
    // checking" because the sentence it pointed back to now follows it. The glyph opens "Find out
    // first", which is now the whole amber run.
    // W362 also ADDED to the list, as on forecheck-212 and forecheck-roles-rotate (the same closed
    // list, same omissions): 604(a)'s local opt-out, Ice Hockey UK junior U10/U12, the Women's NIHL
    // and CARHA (Rule 49(a); no checking division).
    // W457 (18 November 2026): list now CHECKING_BARRED_WHERE, byte-identical. KEPT: the sole host
    // voices 604(a)/(b) and 7.3 in its 2-1-2 section and points back to it from the paragraph above
    // this marker, but voices the local opt-out nowhere and Ice Hockey UK U10/U12 and the Women's
    // NIHL only after the marker (the pinch section and What it costs). Reported for routing.
    // W458 (18 November 2026): the enumeration is CUT from this caption only. The host,
    // forechecking_systems.md, now voices the complete list in the paragraph before the
    // forecheck-212 marker (chunk 022 when rendered this session: 604(a) with the girls' and
    // women's and non-check limbs, 604(b), the local opt-out, HC 7.3, Ice Hockey UK U10/U12 and
    // the Women's NIHL, CARHA 49(a)), and the paragraph directly above this marker (chunk 032,
    // this caption's own chunk) voices the onus limb and "find out first whether you may body
    // check in this game at all", pointing back to 2-1-2. The find-out prompt stays here as the
    // instruction. (CHECKING_BARRED_WHERE has since left forecheck-212 (W471) and forecheck-roles-rotate
    // (19 November 2026) and is deleted.)
    'team plays. ⚠️ Find out first whether you may body check in this game at all — it can change per fixture, not just per division.',

  describe:
    'Attacking half of the rink, the opposition net at the right, and the same five opposition players as ' +
    'the other forecheck diagrams: the defenceman D1 behind the net with the puck, the partner D2 low in ' +
    'the far corner, the wingers W1 and W2 on the two half-walls, and the goalie in the crease. Five ' +
    'own players in two groups rather than three: F1 deep at the goal line on the puck side and F2 deep ' +
    'inside the puck-side circle, the two who forecheck; and behind them the two defencemen on the ' +
    'offensive blue line at the two points. The third forward, F3, is the odd one out. They stand on the ' +
    'top wall (your left as you attack, and the puck side), nearer the blue line than the opposing winger there, out of the attack, and a single arrow runs from them ' +
    'diagonally back up the ice, finishing short of the blue line between the two defencemen. Nobody else ' +
    'is drawn with a route.',

  players: [
    { id: 'G',  team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    // Unlabelled for the reason set out above forecheck-212-stacked: a label on a
    // player at x 94 gets pushed sideways and lands nearer the goaltender.
    { id: 'D1', team: 'opp', pos: 'D', at: CARRIER_D1 },
    { id: 'D2', team: 'opp', pos: 'D', at: OPP_D2 },
    { id: 'W1', team: 'opp', pos: 'F', at: 'half-wall:right' },
    { id: 'W2', team: 'opp', pos: 'F', at: 'half-wall:left' },

    // "Two forwards forechecking aggressively" — the stacked 2-1-2's two, on the
    // same two points, so the comparison isolates the third forward.
    // W586 labelHints (20 Nov 2026) kept "first in" off the goal line and a faceoff circle and both
    // "holds the line" labels off the blue line, at the old 2.8 ft size.
    // W641 (floor size): "first in" below-left of F1 on a short leader; "second in" below-left of
    // F2, leaderless. Neither W586 slot for "holds the line" is taken any more (the label is ~31 ft
    // long), so each sits across the blue line beside its defenceman, leaderless, as on the other
    // forecheck diagrams; the two-line slots off the line covered or abutted a neutral-zone dot and
    // pushed "the winger locks" onto a leader.
    { id: 'F1', pos: 'F', at: STACK_F1,    label: 'first in', labelHint: [-9, -8] },
    { id: 'F2', pos: 'F', at: STACK_F2,    label: 'second in', labelHint: [-6, -8] },
    // 11 ft above their winger, which is what lets him lock: he is between that
    // winger and the line he has to get back to. At the bare half-wall datum the
    // two glyphs sit on the same point.
    // No labelHint (W641): [-21, 1] is not taken at the floor size; the placer's own slot is the
    // same with or without it (left of him, short leader).
    { id: 'F3', pos: 'F', at: LOCK_WINGER, label: 'the winger locks' },
    { id: 'D',  pos: 'D', at: 'point:right', label: 'holds the line', labelHint: [0, 7] },
    { id: 'D',  pos: 'D', at: 'point:left',  label: 'holds the line' },
  ],

  // One route, and it is the conditional half of the job: "if the puck is not
  // won, slide into line with the two defencemen". It stops 8 ft short of the
  // line, because a glyph planted on the line would draw the third defenceman as
  // a fact rather than as what happens when the forecheck does not win it.
  routes: [
    { from: LOCK_WINGER, to: { at: 'centre-point', dx: 8, dy: 6 }, kind: 'skate', bow: 3 },
  ],

  puck: OPP_PUCK,
};

// ---------------------------------------------------------------------------

// The full-ice press. What this diagram has to teach is an ABSENCE — "what it
// concedes: literally everything" — and an absence is the one thing prose is bad
// at and a picture is good at. Three forwards deep, both defencemen leaving the
// line, and the whole middle third of the drawing empty.
//
// F1 and F2 again sit on the stacked 2-1-2's two deep forwards, so that what the
// reader sees against that picture is one extra forward deep and two defencemen
// with routes. The section's own preferred name for the system is "an aggressive
// 2-1-2 with both D pinching", so drawing it as one is the section's framing and
// not an editorial choice.
const PRESS_F3 = { at: 'faceoff-dot:left', dx: 4, dy: 4 };     // (73, -18)

const forecheckPress = {
  id: 'forecheck-press',
  owner: 'content/systems/forechecking_systems.md',
  title: 'Forwards deep, both defencemen stepping down',
  half: true,
  // W641 (1 Dec 2026): labels drawn at LABEL_MIN (~11 px on a 320 px phone); a label that
  // does not fit on one line beside its player may wrap to two. Every labelHint/labelWrap in
  // this spec was re-tuned at that size so each label sits nearest its own player (the
  // W641 notes below); a hint the placer no longer takes at that size was removed.
  labelFloor: true,
  width: 900,

  caption:
    // SHORTENED 22 October 2026 (owner: shorter is better; ~2,900 chars was too long to read or
    // hear). The one host, forechecking_systems.md's 'The full-ice press', carries the name note,
    // the delayed-penalty rule and the "on anything" limb in its own body and facts block.
    'The full-ice press: all three forwards deep and both defencemen stepping down from the ' +
    'offensive blue line. ' +
    // W602 (21 Nov 2026), caption-echo census: "one clean pass out is a breakaway or an empty-net
    // goal against" is CUT. The only host says it in the jobs paragraph directly above the marker
    // and, word for word, in "What the press concedes" two blocks below.
    // W457 (18 November 2026): CUT "That is the trade, which is why coaches use it almost
    // exclusively late and trailing: down a goal, with the goalie pulled, or on a delayed
    // penalty." -- restatement. The sole host voices it before the marker: forechecking_systems.md
    // press facts "Read: Almost exclusively late and trailing -- down a goal in the last two or
    // three minutes, or with the goalie pulled" and the jobs paragraph's "in a delayed-penalty or
    // empty-net situation", and in full after it ("When a coach picks it"). KEPT: the called-
    // situation default (non-negotiable 7; the section does not voice it -- only Key focus and
    // "When not to pinch" do).
    'Both defencemen going is a called situation, not your own read; the common default ' +
    'is one at a time. ' +
    // SAFETY SCOPE, ruled by safety-reviewer. This caption instructs BOTH defencemen down the
    // walls, which is the pinch exposure rather than the arriving-forechecker one, so it carries
    // forecheck-pinch's settled sentence rather than forecheck-212's -- the section makes the
    // same distinction itself: '"On anything" is about the puck, not about the man.'
    // GLYPH LAST, same renderer reason as every other caption in this file.
    // Rule text checked against sources/ this session, not carried in: USAH 604(a)
    // (sources/usah.txt:3555); HC 7.3 (sources/hc.txt:6005); IIHF 101.1
    // (sources/iihf_rules_v1.1.txt:7492 and :7503) -- the permission has TWO limbs and a
    // qualifier, "allowed when there is a clear intention of playing the puck or attempting to
    // 'gain possession' of the puck with the exception from the situation described in this
    // rule", and the boards limb is SEPARATE and triggered by competing for the puck: "If two
    // (2) or more Players are competing for 'possession of the puck', they are not allowed to
    // use the boards to make contact with an opponent to eliminate her from the play, push her
    // into the boards, or pin her along the boards."
    // ⚠ THAT QUOTATION USED TO BE SPLICED IN TWO by the 604(b) paragraph below, which was pasted
    // in between "If two" and "(2) or more Players" -- so the boards limb read as stopping at its
    // first two words. Rejoined; the 604(b) note follows it whole. A truncated quotation in a
    // provenance comment is how a half-rule reaches a listener, and this file already carries one
    // case of exactly that (see the IIHF 101.1 note above forecheck-pinch).
    // (Until 22 October 2026) 604(b) was carried alongside 604(a) here as in the other three
    // captions sharing this block; its text, its provenance and why it may not be split from (a) are argued out in the
    // comment above forecheck-pinch and are not restated -- and so is the ruling that this block's
    // ", so" is NOT an inversion, checked on the rendered audio. Do not re-refer it.
    // W362 (16 November 2026): GLYPH MOVED only, no word changed, as on forecheck-pinch: the
    // 412-char amber now starts at the receiving-posture prohibition below.
    // W457: CUT "Pinching on anything is about the puck, not about the man." -- the sole host says
    // it twice directly above the marker: the press facts "Never: Take 'pinch on anything' as a
    // licence to seal a winger against the wall -- 'on anything' is about the puck, not the man"
    // and the jobs paragraph's bolded "'On anything' is about the puck, not about the man."
    'In many leagues body checking ' +
    'is not allowed at all, so find out whether you may body check in this game, not just in your ' +
    'division. ' +
    // RECEIVING POSTURE, SHORT FORM, identical to forecheck-pinch's so the two cannot drift. This
    // is the one picture in the set that sends BOTH defencemen down BOTH walls at once, so it
    // keeps the prohibition. ⚠️ DEMOTED 22 October 2026 to the short form: the full press section
    // (forechecking_systems.md, "The full-ice press") is about accepting risk to keep the puck in,
    // not about board contact, and the document carries the full mechanics in its pinch section
    // and in its "One safety rule outranks every tactical choice above" paragraph.
    '⚠️ In every league, checking or not, never turn your back to anyone coming at you on the ' +
    'wall, and never duck. ' +
    WALL_POSTURE_SHORT,

  describe:
    'Attacking half of the rink, the opposition net at the right, and the same five opposition players as ' +
    'the other forecheck diagrams: the defenceman D1 behind the net with the puck, the partner D2 low in ' +
    'the far corner, the wingers W1 and W2 on the two half-walls, and the goalie in the crease. Five ' +
    'own players, all of them below the top of the circles or heading there: F1 deep at the goal line on ' +
    'the puck side, F2 deep inside the puck-side circle, and F3 deep as well on the far side rather than ' +
    'high in the middle. Both defencemen are drawn at the offensive blue line in the act of leaving it, ' +
    'each with an arrow running down its own wall towards the boards. The entire middle of the picture ' +
    'behind them, from the blue line back, is empty of own players.',

  players: [
    { id: 'G',  team: 'opp', pos: 'G', at: { at: 'crease', dx: -1 } },
    { id: 'D1', team: 'opp', pos: 'D', at: CARRIER_D1 },
    { id: 'D2', team: 'opp', pos: 'D', at: OPP_D2 },
    { id: 'W1', team: 'opp', pos: 'F', at: 'half-wall:right' },
    { id: 'W2', team: 'opp', pos: 'F', at: 'half-wall:left' },

    // "Three forwards deep or nearly deep". F1 and F2 unlabelled: the thing this
    // picture teaches is the third forward and the second defenceman, and the
    // caption carries what all three forwards are doing.
    { id: 'F1', pos: 'F', at: STACK_F1 },
    { id: 'F2', pos: 'F', at: STACK_F2 },
    // 11.2 ft off their far-side defenceman and 20.9 off their far winger, so the
    // glyph reads as a third forechecker rather than as a man marking either.
    // labelHints (W641): each left of its player, leaderless.
    { id: 'F3', pos: 'F', at: PRESS_F3,      label: 'deep as well', labelHint: [-18, -2] },
    { id: 'D',  pos: 'D', at: 'point:right', label: 'pinches', labelHint: [-12, -2] },
    { id: 'D',  pos: 'D', at: 'point:left',  label: 'pinches', labelHint: [-12, 0] },
  ],

  // Both defencemen down both walls — the one thing that separates this from the
  // 2-1-2, where "only one defenceman pinches at a time". Neither arrowhead
  // finishes near a player: each tip is 22 ft from the winger on its own wall,
  // well outside the 9 ft the arrival rule in site/scripts/lib/rink.mjs sets, and
  // each ray runs on off the ice rather than into anybody. Unnumbered: the two
  // pinches are one decision, not a sequence.
  routes: [
    { from: 'point:right', to: { at: 'boards:right', dx: -22, dy: -5 }, kind: 'skate', bow: 3 },
    { from: 'point:left',  to: { at: 'boards:left',  dx: -22, dy: 5 },  kind: 'skate', bow: -3 },
  ],

  puck: OPP_PUCK,
};

// Document order, so the registry reads the way the page does.
export default [
  forecheckAngling,
  forecheckRolesRotate,
  forecheck212,
  forecheck212Stacked,
  forecheck122,
  forecheck131,
  forecheck23Lock,
  forecheckPress,
  forecheckPinch,
];
