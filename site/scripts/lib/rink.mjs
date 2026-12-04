/**
 * Render the rink as SVG, from the coordinate table in src/data/rink.json.
 *
 * The point of generating rather than tracing a picture: **the viewBox is in rink
 * feet**. `x="69" y="22"` in the output is literally the end-zone faceoff dot. So a
 * diagram source never contains a pixel coordinate, positions cannot drift from the
 * dimensions the corpus owns, and scripts/check_geometry.py can assert both against
 * rink_map_and_glossary.md.
 *
 * Rink coordinates: origin at centre ice, +x toward the attacking end, +y toward the
 * top of the drawing. SVG's y grows downward, so `py()` flips it — that is the only
 * place the two coordinate systems meet.
 *
 * ⚠️ THE SIDED ANCHOR KEYS ARE MIRRORED FOR AN ATTACKER. `resolve()` maps `:right` to
 * +y (the TOP of the picture) and `:left` to -y. But +x is the attacking direction, so a
 * player skating toward the net at the right has the top of the picture on their LEFT.
 * `point:right` is therefore the attacker's LEFT point, `half-wall:right` the LEFT
 * winger's half-wall, `corner:right` the left corner. Authors placing "the left winger's
 * half-wall" write `half-wall:right`. The keys are NOT renamed — they are anchored across
 * most diagram modules — and the printed overlay labels (the `labels` branch of `rinkSvg`)
 * name sides in the attacking frame, so they read the OPPOSITE word to the key
 * (owner decision, 20 Nov 2026, W514). Never derive a printed or spoken side word from a
 * key's suffix; say "the top of the picture" or name the attacker's side.
 */

import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
export const RINK = JSON.parse(
  readFileSync(join(HERE, '..', '..', 'src', 'data', 'rink.json'), 'utf8')
);

/**
 * A short, deterministic id suffix for one diagram's internal references.
 *
 * `clip-path="url(#ice)"` and `marker-end="url(#ah)"` are document-scoped. Two
 * diagrams inlined into the same page — which is the EPUB story, and will be the
 * web story as soon as a document carries more than one — produce duplicate ids,
 * which is invalid XML and resolves every reference to whichever diagram came
 * first. Derived from content rather than a counter so a rebuild of the same
 * diagram produces the same file.
 */
function uid(seed) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0).toString(36).slice(0, 6);
}

/** Rink y -> SVG y. The single point of contact between the two systems. */
const py = (y) => -y;

/**
 * The boards outline again, with no fill, to be painted OVER the player halos.
 *
 * Each player glyph carries a ~0.6 ft white ring so that an open glyph crossing a solid
 * one is not erased by it — the corpus is monochrome, so there is no hue to fall back
 * on. That ring also punches through anything already painted beneath it, and the wall
 * is the one line where that is not survivable: a rendered pass found nine glyphs across
 * six diagrams cutting a white gap in an unbroken board line, which in dark theme reads
 * as the ice leaking out through the wall. In `breakout-reverse` it also breached the
 * invariant `rink.json` documents in its own `half-wall` note — the halo takes a
 * defenceman's apex to 4.6 ft where the clearance was derived for 4.0.
 * Re-painting the stroke above the halos and below the glyph bodies costs one element
 * per diagram and restores the wall without weakening the separation.
 * ⚠️ The hash marks and the faceoff dots take the same damage from the GLYPH halos and
 * are NOT repaired here — 13 hash marks go from partly visible to fully hidden, and the
 * red centre dot is pinched to a sliver in every faceoff diagram, in pictures whose
 * captions teach off both. The same remedy would fix them; it is recorded in OPEN_ITEMS
 * as an owner call because it means re-emitting marks the rink layer owns.
 *
 * ⚠️ THAT LIST IS THIS ELEMENT'S SCOPE, NOT THE SCOPE OF THE DAMAGE. A second and much
 * larger source of the same erasure was the halo behind the TEXT LABELS, and its
 * casualties were not hash marks and dots but a goal line, a goal-crease outline, two
 * faceoff circles and a shaded region's own dashed boundary. See `LABEL_HALO` below for
 * the measurements, the fix, and — importantly — why this over-paint could never have
 * been extended to cover it.
 */
function boardsOutline() {
  const S = RINK.sheet;
  return `<rect x="${-S.length / 2}" y="${py(S.width / 2)}" width="${S.length}" ` +
         `height="${S.width}" rx="${S.corner_radius}" fill="none" ` +
         `stroke="${PALETTE.boards}" stroke-width="0.6"/>`;
}

const PALETTE = {
  ice: '#ffffff',
  boards: '#1b1c1e',
  red: '#c8102e',
  blue: '#0f5a8f',
  creaseFill: '#cfe4f2',
  trapezoid: '#c8102e',
  label: '#5b5f66',
  home: '#0f5a8f',
  away: '#c8102e',
  puck: '#1b1c1e',
};

/**
 * The white halo behind a text label, as a FRACTION OF THAT LABEL'S FONT SIZE.
 *
 * Labels land on painted lines constantly — a count over the placer's own output found
 * 79 of the 140 diagrams with at least one label overlapping the 1 ft blue or centre-red
 * line — and grey text read straight over a blue band is not readable. So the text is
 * stroked white beneath its fill (`paint-order="stroke"`).
 *
 * ⚠️ THE HALO MUST STAY NARROWER THAN THE GAPS BETWEEN THE LETTERS. Past that width the
 * per-letter outlines merge into each other and the halo stops being an outline: it
 * becomes a solid white rectangle the size of the whole word, and that rectangle erases
 * every rink marking running behind it. This was a flat 0.9 ft — a 0.45 ft ring outward,
 * against faceoff circles, goal lines and crease lines stroked at 0.3–0.35 — so it did
 * not thin those lines, it removed them. A browser pass re-rendering each SVG with
 * `stroke-width="0"` on the labels restored every missing line, which is what proved the
 * cause rather than inferring it.
 *
 * What it was costing, at 1400 px: `net-front-walk-out-direction` lost a stretch of goal
 * line, the top of a faceoff circle and its hash marks; `icing-gaining-the-line` had the
 * centre-ice circle severed at the top AND the bottom, in the one diagram whose whole
 * subject is where the puck crosses a line; and `the-privileged-area` — a picture of a
 * region BOUNDED BY the goal line and the crease — cut the goal line, the crease outline,
 * and the dashed boundary of the region it exists to draw.
 *
 * ⚠️ The over-paint trick that saves the boards (`boardsOutline`, above) CANNOT be
 * extended to fix this, and the tempting one-line version of the fix is therefore wrong.
 * That element is emitted inside the glyph layer — above the player halos, below the
 * glyph bodies — but labels are placed AFTER the entire glyph layer, so an over-paint
 * that reached them would have to be painted on top of the text. Repainting a goal line
 * across a label is not a repair; it is the same defect facing the other way.
 *
 * A fraction rather than a constant because half-sheet diagrams draw labels at 2.8 ft and
 * full-sheet ones at 1.7x that: a flat width that hugs the letters at one scale floods
 * them at the other, which is how a single number came to be wrong everywhere. At 0.12
 * the ring is ~0.17 ft outward on a half-sheet label — comfortably inside the letter gaps
 * — and in a rendered check every line named above ran unbroken behind its text while the
 * labels stayed legible, including the ones sitting on the 1 ft blue line.
 *
 * ⚠️ Do not raise this to "make the labels pop". The halo's job is to separate a letter
 * from what is immediately behind it, not to clear a box for the word. The sweep that set
 * this value rendered one half-sheet label — "holds the line", sitting on the blue line in
 * `forecheck-212` — at 0, 0.28, 0.35, 0.45, 0.6 and 0.9 ft, and counted the scanlines of
 * that 75 px stretch of blue line on which any blue survived: 75, 74, 74, 73, 70, 64. The
 * damage is not linear in the width, it accelerates once the outlines start touching —
 * and at the value this file shipped with, an 11 px hole. Nothing mechanical checks any
 * of that, and every one of those six pictures looks deliberate.
 *
 * ⚠️ RAISED 0.12 -> 0.16 ON THE OWNER'S RULING, 26 Oct 2026, AND NO FURTHER. 195 player
 * labels in 99 diagrams sit across a 1 ft blue line, and at 0.12 a letter stroke lying
 * along the band's edge — the `t` of "holds the line" in `nz-1-2-2-trap`, the `p` of
 * "the points" in `pp-2-3` — had too thin a ring to separate it from the blue. Rendered
 * at 0.12, 0.14, 0.16, 0.18 and 0.20: 0.14 still let the blue run into the `t`'s
 * crossbar, 0.16 was the first value at which every crossing letter read as outlined.
 * On a half-sheet label that is 0.45 ft of stroke, which the sweep above measured at 73 of
 * 75 scanlines of blue surviving against 74 at the old value — inside the range where
 * the outlines have not started to merge. The warning above stands.
 */
const LABEL_HALO = 0.16;
// Glyph-box metrics as a fraction of font-size, for stopping a leader line before
// the words rather than inside them. Approximations for the sans stack above; they
// only have to be close enough that the line ends in white space.
const CAP_H = 0.72;      // baseline to cap height
const DESC_H = 0.21;     // baseline to descender
const LEADER_GAP = 0.4;  // clear air between the line's end and the glyph box
// ⚠️ The advance width used to CLIP A LEADER is deliberately NOT the one used to
// RESERVE SPACE for a label. `CH` below is size * 0.56, and a browser pass measured
// the real distribution over 118 labels: min 0.384, median 0.446, p75 0.473, max
// 0.562. So 0.56 is the distribution's MAXIMUM -- correct for collision reservation,
// where over-reserving only costs layout, and wrong for clipping, where the whole
// error lands along the leader's axis and stops it short of the words. Measured
// consequence of using 0.56 for both: 40 leaders stopped over a unit short, one
// showing 0.20 units of line across a 1.79-unit gap.
const CLIP_ADV = 0.473;  // p75 of the measured distribution, not the max
// Advance widths in thousandths of an em for the label font as Chrome resolves the stack
// below on macOS (Helvetica Neue metrics), measured with canvas `measureText` at 1000 px on
// 3 Nov 2026. Used ONLY to estimate a label's INK extent against small obstacles (`inkAvoid`):
// over all 631 built labels the measured ink half-width minus half this sum lay between
// -0.104 em (kerning) and +0.036 em, so half the sum plus INK_PAD covers every one. Another
// platform's sans differs by a few per cent; the white halo is the margin for that. An
// unlisted character counts as 600, wider than any lower-case letter but `m` and `w`.
const ADV_KEYS = {
  lower: ['abcdefghijklmnopqrstuvwxyz', '537 593 537 593 537 296 574 556 222 222 519 222 853 556 574 593 593 333 500 315 556 500 758 518 500 480'],
  upper: ['ABCDEFGHIJKLMNOPQRSTUVWXYZ', '648 685 722 704 611 574 759 722 259 519 667 556 871 722 760 648 760 685 648 574 722 611 926 611 648 611'],
  digit: ['0123456789', '556 556 556 556 556 556 556 556 556 556'],
  punct: [" ,.-/:;'’‘!?()&—–“”\"", '278 278 278 389 333 278 278 278 278 278 259 556 259 259 630 1000 500 426 426 426'],
};
const ADV = new Map(Object.values(ADV_KEYS).flatMap(([cs, ws]) => {
  const w = ws.split(' ').map(Number);
  return [...cs].map((c, i) => [c, w[i] / 1000]);
}));
const INK_PAD = 0.05;    // em, beyond half the advance sum
// Advance of a player id in em, from the same table; used to pin token widths (W644).
const advEm = (id) => [...String(id ?? '')].reduce((a, c) => a + (ADV.get(c) ?? 0.6), 0);
const CIRC2_FS = 3.2, CIRC2_DY = 1.15, CIRC2_MAXW = 1.25;   // two-character ids in a circle
const TRI1_FS = 3.1, TRI1_DY = 1.3;                          // one-character ids in a triangle
const TRI1_WIDE_FS = 2.75, TRI1_WIDE = 0.8;                 // ...whose letter is wider than 0.75 em (W, M)
// TWO-CHARACTER IDS IN A TRIANGLE (W646, owner 3 Dec 2026: "bigger triangle"). D1/D2/A1/A3/A4 get
// a triangle of circumradius 4.5 instead of 3.6, which holds them at 3.1 -- the one-character size --
// with every advance pinned by `textLength` to min(1.1 em, the ADV estimate) (condensed to 0.77-0.97
// of natural across SF Pro Display/Text, Helvetica Neue, Arial and Roboto bold). Clearance inside the
// 0.8 stroke measured from rendered outlines in those five faces: >= 0.12 ft (A3, SF Pro), against
// 0.08 ft for the old 2.15 in the 3.6 triangle. 4.5 is the smallest R at that size with a 0.1 ft
// margin (4.45 measured), and a 4.5 triangle has the circle's area (26.3 vs 26.4 sq ft).
// One-character triangles stay 3.6: growing every triangle moved 146 SVGs and 100 labels and put
// faceoff-circle D's through the boards (W646 study).
const TRI_R = 3.6, TRI2_R = 4.5, TRI2_FS = 3.1, TRI2_DY = 1.68, TRI2_MAXW = 1.1;
const triR = (id) => (String(id ?? '').length >= 2 ? TRI2_R : TRI_R);
// The box a player glyph reserves from labels and leader lines. 7 x 8 is the 3.6 triangle's ink
// (+-(0.866R + 0.4) by +-(R + 0.4)); a 4.5 triangle gets the same rule. Circles and G keep 7 x 8.
const glyphBox = (pl, p) => {
  if (pl.pos !== 'D' || triR(pl.id) === TRI_R) return { x: p.x, y: p.y, w: 7, h: 8 };
  const R = triR(pl.id);
  return { x: p.x, y: p.y, w: 2 * (0.866 * R + 0.4), h: 2 * (R + 0.4) };
};
const inkHalfWidth = (text) => [...text].reduce((a, c) => a + (ADV.get(c) ?? 0.6), 0) / 2 + INK_PAD;

/** Resolve a named position, optionally mirrored. `half-wall:right`, `corner:left:far`. */
export function resolve(name) {
  const [base, side, end] = String(name).split(':');
  const p = RINK.positions[base];
  if (!p) throw new Error(`unknown position: ${base}`);
  // 'blue-line:far' looks right and is not: with no side to name, 'far' lands in
  // the side slot and the near end comes back with no error. It mirrored a whole
  // full-sheet diagram onto the wrong half and stacked both goaltenders on one
  // crease. Unsided positions must be written 'blue-line::far'.
  if (side && side !== 'left' && side !== 'right') {
    throw new Error(
      `bad position "${name}": "${side}" is not a side. Unsided positions take an ` +
      `empty side slot — write "${base}::${side}", not "${base}:${side}".`);
  }
  if (end && end !== 'far' && end !== 'near') throw new Error(`bad position "${name}": "${end}" is not an end.`);
  // A left/right on an unsided position is redundant but harmless — it is ignored,
  // and several specs use it as a way to reach the far end. Only a *bad token* in
  // the side slot is dangerous, and that is what the check above catches.
  const sy = side === 'left' ? -1 : 1;
  const sx = end === 'far' ? -1 : 1;
  return { x: p.x * sx, y: (p.sided ? p.y * sy : p.y) };
}

/**
 * Resolve a location: either a named position, or a named position with an offset
 * in feet — `{ at: 'behind-net', dx: -4, dy: -6 }`.
 *
 * The offsets exist because a play is not made of vocabulary. A forechecker
 * finishes his route *short of* the puck carrier, not on the carrier's node, and
 * the first version of this file had no way to say that — so an arrow pointed at
 * an opponent's glyph and the picture read as a collision. An offset stays anchored
 * to a named position, so it is still reviewable as text and still cannot drift
 * from the table; it just admits that "six feet up-ice of the half-wall" is a real
 * thing a diagram needs to say. Offsets are in rink feet, +y toward the top.
 */
export function loc(v) {
  if (typeof v === 'string') return resolve(v);
  const p = resolve(v.at);
  return { x: p.x + (v.dx ?? 0), y: p.y + (v.dy ?? 0) };
}

function faceoffCircle(cx, cy, r, hashLen, hashSep) {
  const half = hashSep / 2;
  const parts = [
    `<circle cx="${cx}" cy="${py(cy)}" r="${r}" fill="none" stroke="${PALETTE.red}" stroke-width="0.35"/>`,
    `<circle cx="${cx}" cy="${py(cy)}" r="1" fill="${PALETTE.red}"/>`,
  ];
  // Four hash marks, two above and two below, outside the circle.
  for (const sy of [-1, 1]) {
    for (const sx of [-1, 1]) {
      const x = cx + sx * half;
      const y0 = cy + sy * r;
      parts.push(
        `<line x1="${x}" y1="${py(y0)}" x2="${x}" y2="${py(y0 + sy * hashLen)}" ` +
          `stroke="${PALETTE.red}" stroke-width="0.3"/>`
      );
    }
  }
  return parts.join('\n    ');
}

function endZone(sx) {
  const { lines: L, goal: G, trapezoid: T, faceoff: F } = RINK;
  const gx = L.goal_line_x * sx;
  const endX = (RINK.sheet.length / 2) * sx;

  // Crease: 8 ft wide, 6 ft deep. The lines run 1 ft in from the goal line and then
  // an arc of 6 ft radius closes them. Drawn *into* the zone — the first version
  // bulged toward the end boards, which is behind the net.
  const ix = -sx; // inward: away from the end boards
  const half = G.crease_width / 2;
  // Rule 1.7, via the owning document: the side lines run **4 ft 6 in** out from
  // the goal line and are joined by a 6 ft arc struck from the centre of the goal
  // line, giving a crease 8 ft wide and **6 ft deep**. This was 1 ft, which put the
  // apex 2.5 ft out — a crease less than half its real depth, on every diagram, for
  // the whole life of this renderer. Two agents drawing goaltender and screening
  // diagrams found it independently; check_geometry.py could not, because it checks
  // the table and never the drawing.
  const straight = 4.5;
  const crease =
    `<path d="M ${gx} ${py(half)} L ${gx + straight * ix} ${py(half)} ` +
    `A ${G.crease_arc_radius} ${G.crease_arc_radius} 0 0 ${sx > 0 ? 0 : 1} ` +
    `${gx + straight * ix} ${py(-half)} L ${gx} ${py(-half)} Z" ` +
    `fill="${PALETTE.creaseFill}" stroke="${PALETTE.red}" stroke-width="0.3"/>`;

  // Trapezoid: Rule 1.8 — 8 ft from each post at the goal line, 11 ft at the boards.
  const a = T.width_at_goal_line / 2;
  const b = T.width_at_end_boards / 2;
  const trap =
    `<path d="M ${gx} ${py(a)} L ${endX} ${py(b)} M ${gx} ${py(-a)} L ${endX} ${py(-b)}" ` +
    `fill="none" stroke="${PALETTE.trapezoid}" stroke-width="0.3" stroke-dasharray="1.5 1"/>`;

  const goal =
    `<rect x="${sx > 0 ? gx : gx - 3.33}" y="${py(G.post_y)}" width="3.33" height="${G.width}" ` +
    `fill="none" stroke="${PALETTE.red}" stroke-width="0.35"/>`;

  const circles = [F.dot_y, -F.dot_y]
    .map((cy) => faceoffCircle(F.end_zone_dot_x * sx, cy, F.circle_radius, F.hash_length, F.hash_separation))
    .join('\n    ');

  return [
    `<line x1="${gx}" y1="${py(RINK.sheet.width / 2)}" x2="${gx}" y2="${py(-RINK.sheet.width / 2)}" stroke="${PALETTE.red}" stroke-width="0.35"/>`,
    trap, crease, goal, circles,
  ].join('\n    ');
}

// Where a segment from (ax, ay) to (bx, by) first enters the box [X0, X1] x [Y0, Y1], as a
// fraction of the segment: null if it never does. Liang–Barsky. SVG coordinates.
const clipT = (ax, ay, bx, by, X0, X1, Y0, Y1) => {
  const dx = bx - ax, dy = by - ay;
  let t0 = 0, t1 = 1;
  const P = [-dx, dx, -dy, dy], Q = [ax - X0, X1 - ax, ay - Y0, Y1 - ay];
  for (let i = 0; i < 4; i += 1) {
    if (P[i] === 0) { if (Q[i] < 0) return null; }
    else {
      const r = Q[i] / P[i];
      if (P[i] < 0) { if (r > t1) return null; if (r > t0) t0 = r; }
      else { if (r < t0) return null; if (r < t1) t1 = r; }
    }
  }
  return t0;
};

/**
 * Place text labels near points without letting them collide.
 *
 * Labels stack into an unreadable pile if each is simply written above its point:
 * seven of the named positions sit on the centre line within 25 ft of each other,
 * and in a play diagram the five players of a forecheck crowd the same corner. So
 * place each greedily — the nearest free offset wins — and draw a leader line
 * whenever a label ended up far enough from its point to be ambiguous.
 *
 * Both the vocabulary overlay and the play diagrams go through here. They had
 * separate placement code for one afternoon, which is how the play diagrams
 * shipped with "takes the passing option" written straight through "first option".
 *
 * @param {Array<{text:string,x:number,y:number,dot?:boolean,
 *   reach?:number|((dx:number,dy:number)=>number)}>} entries — rink feet. `reach` is how far
 *   the opaque body drawn OVER the leader reaches from the anchor in the leader's direction;
 *   see the ⚠️ at `reachOf` below. Omitted, it is 0 and placement is unchanged.
 * @returns {string[] | Array<{under:string, over:string}>} SVG fragments, one per entry —
 *   or, with `split: true`, each entry's marker and leader (`under`) apart from its text
 *   (`over`), so the caller can paint the leader beneath the glyph bodies.
 */
// Where a floored label breaks into two lines (W640). Only labels of WRAP_MIN characters or
// more with a space are candidates; and `placeLabels` tries the wrap only when the one-line
// placement fails (sweep, relaxation) or the spec asks, so a label that fits never wraps.
// Breaks only at spaces, so a hyphenated compound ("back-door") is never split. Among the
// ACCEPTABLE breaks it picks the one that balances the two lines, preferring one just after
// a comma, colon or dash (a phrase boundary). A break is REFUSED outright -- never taken,
// however balanced -- if it leaves a function word dangling at the end of line 1 ("to the /
// high slot"), a line of two letters or fewer, a line 2 opening on a dash, or a lone word of
// four letters or fewer as line 2 ("to the high / slot"). If every break is refused the label
// does not wrap at all (returns null) and stays on one line, so each half always reads on
// its own.
const WRAP_MIN = 8;
const WRAP_DANGLE = new Set(['a', 'an', 'the', 'to', 'of', 'or', 'and', 'at', 'in',
  'not', 'as', 'is', 'has', 'by', 'for', 'with', 'from']);
export function wrapLabel(text) {
  if (text.length < WRAP_MIN || !text.includes(' ')) return null;
  const words = text.split(' ');
  let best = null;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' '), b = words.slice(i).join(' ');
    if (WRAP_DANGLE.has(words[i - 1].toLowerCase())) continue;   // dangling function word
    if (a.length <= 2 || b.length <= 2) continue;                 // a line too short to read
    if (/^[—–]/.test(b)) continue;                                // line 2 opening on a dash
    if (!b.includes(' ') && b.length <= 4) continue;              // orphaned short last word
    let cost = Math.max(a.length, b.length);
    if (/[,:;—–]$/.test(a)) cost -= 4;
    if (!best || cost < best.cost) best = { cost, lines: [a, b] };
  }
  return best ? best.lines : null;
}

function placeLabels(entries, opts = {}) {
  const { size = 2.4, dot = 0, half = false, reserve = [], avoid = [], leaderMin,
          noCrossLeaders = false, split = false, paint = null, onRelax = null,
          onHintRefused = null, inkAvoid = [], wrap = false } = opts;
  // A label further than this from its point gets a leader line drawn to it. Below
  // it no leader is drawn, so nothing can be crossed and `avoid` does not apply.
  //
  // ⚠️ 5.5 IS ABOVE THE FIRST TWO ENTRIES IN `OFFSETS` (4 and 4.5), so the commonest
  // placement of all — directly above or below the point — draws NO leader. That is
  // right for a play diagram, where a label sits beside the only glyph near it and a
  // leader would be noise. It is wrong for the vocabulary overlay, where eight named
  // areas sit within 25 ft of each other along the centre line and the reader has no
  // glyph to tie a word to: the owner reported not being able to tell which label
  // belonged to which dot. `rinkSvg`'s `labels` branch lowers it; nothing else does,
  // so every play diagram is byte-identical across this change.
  const LEADER_MIN = leaderMin ?? 5.5;
  // ⚠️ A LEADER PAINTED UNDER ITS TOKEN LOSES THE TOKEN'S REACH, SO THE LABEL MOVES OUT BY
  // EXACTLY THAT MUCH. Play diagrams paint leaders between the glyph halos and the glyph
  // bodies (owner, 26 Oct 2026), so a leader no longer strikes through the token's letter
  // — but the opaque body now hides its first few feet. Measured over the 628 leaders the
  // corpus drew before this change: drawn under the bodies with placement unchanged, 197
  // would have shown under 2 units of line against 2 drawn over the tokens, and that short
  // stub is the outcome the owner had already rejected once. So every candidate that WILL
  // draw a leader (centre distance over LEADER_MIN) is pushed out along its own direction
  // by the body's reach in that direction, and the visible line is as long as the whole
  // line used to be. Labels close enough to draw no leader do not move.
  // `reach` is per entry because a triangle's reach depends on direction (2.2 ft across a
  // flat side, 4 ft to a vertex). The vocabulary overlay passes none, so it is unchanged.
  const reachOf = (e, dx, dy) =>
    (typeof e.reach === 'function' ? e.reach(dx, dy) : (e.reach ?? 0));
  // The least visible leader a label may be given (see `showsLeader`). 3.6 is today's
  // shortest play-diagram leader less a hair: the [0, ±7.5] table offsets, which every
  // build before this change drew at 3.67 units.
  const LEADER_VIS_MIN = 3.6;
  const pushOut = (e, dx, dy) => {
    const d = Math.hypot(dx, dy);
    if (d <= LEADER_MIN) return [dx, dy];
    const k = (d + reachOf(e, dx, dy)) / d;
    return [dx * k, dy * k];
  };
  const CH = size * 0.56;   // approximate character width
  const LH = size * 1.25;   // line height
  // TWO-LINE LABELS (W640, 1 Dec 2026). Only with `wrap` (play diagrams whose spec sets
  // `labelFloor`); everywhere else `e.lines` is never set and every expression below that
  // reads `maxLen`/`upOf` reduces to the single-line arithmetic it replaced, operand for
  // operand (`x - 0` and `x + 0` are exact), so unfloored SVGs are byte-identical.
  // A wrapped entry carries `e.lines` (two strings). Its anchor `y` is then the MIDPOINT
  // between the two baselines, which sit LH/2 above and below it; the reservation box is
  // 2 x LH tall, centred there, exactly as a single line's 1 x LH box is centred on its
  // baseline. Every glyph-box test (leader clipping, visible leader, hazard, ink, ownership
  // distance) widens its vertical extent by `upOf(e)` on each side.
  const maxLen = (e) => (e.lines ? Math.max(...e.lines.map((l) => l.length)) : e.text.length);
  const upOf = (e) => (e.lines ? LH / 2 : 0);
  const inkHalf = (e) => (e.lines ? Math.max(...e.lines.map(inkHalfWidth)) : inkHalfWidth(e.text));
  const placed = [...reserve];  // {x, y, w, h} in rink feet — `reserve` blocks out
                                // space the caller has already drawn into, e.g. the
                                // player glyphs a label must not sit on top of.

  // ⚠️ A LABEL MAY SIT BESIDE THE LINE IT NAMES. Reserving the painted lines stopped
  // labels landing on paint, which was the point — and it also stopped `goal line` from
  // being placed anywhere near the goal line, which is the one place that label belongs.
  // A reserve box may carry an `owner`; the entry of that name ignores it. Every other
  // label still keeps off it.
  // ⚠️ TWO-LINE BLOCKS NEED A VISIBLE GAP (W640 review F1). Two wrapped labels one line
  // spacing apart read as ONE four-line label (`dump-hard-rim` stacked "rims it, / low and
  // hard" over "stepping up, / from inside"). So when either box is a wrapped label, the two
  // label boxes must be at least SEP (one line height) apart, on whichever axis separates
  // them. Only label boxes carry `label`; reserves (players, routes, zones) are unaffected,
  // and nothing here can fire without a wrapped label, so diagrams without one are unchanged.
  // Side by side the gap must be TWO line heights: one line height still read as a staircase
  // (one block's line 2 level with the next block's line 1, a word-gap apart).
  const SEP = LH;
  const hitsBox = (a, e, b) => {
    if (b.owner && e && b.owner === e.name) return false;
    const sep = b.label && (b.wrapped || (e && e.lines));
    const gx = sep ? 4 * SEP : 0, gy = sep ? 2 * SEP : 0;
    return Math.abs(a.x - b.x) * 2 < a.w + b.w + gx && Math.abs(a.y - b.y) * 2 < a.h + b.h + gy;
  };
  const collides = (a, e) => placed.some((b) => hitsBox(a, e, b));
  // The text of each label in `placed`, by index (reserves have none). Read only by the
  // refused-hint diagnostic below, so a report can say WHICH label a hint ran into.
  const placedText = reserve.map(() => null);

  // Keep labels off the boards — text running over the dasher is unreadable and
  // was the first thing to go wrong on the crowded end of the play diagrams.
  const maxY = RINK.sheet.width / 2 - 1.5;
  const minX = half ? 0 : -RINK.sheet.length / 2 + 1.5;
  const maxX = RINK.sheet.length / 2 - 1.5;
  // The boards are a rounded rectangle, not a rectangle. Testing the straight
  // bounds let labels sit up to five feet outside the dasher in the corners — four
  // of nine breakout diagrams did — because the corner arc cuts in 28 ft before the
  // rectangle's edge does. Test each corner of the label box against the arc.
  const R = RINK.sheet.corner_radius;
  const onIce = (x, y) => {
    if (Math.abs(y) > maxY || x < minX || x > maxX) return false;
    const cx = Math.sign(x) * (RINK.sheet.length / 2 - R);
    const cy = Math.sign(y) * (RINK.sheet.width / 2 - R);
    if (Math.abs(x) <= Math.abs(cx) || Math.abs(y) <= Math.abs(cy)) return true;
    return Math.hypot(x - cx, y - cy) <= R - 1.5;
  };
  const inside = (a) =>
    onIce(a.x - a.w / 2, a.y - a.h / 2) && onIce(a.x + a.w / 2, a.y - a.h / 2) &&
    onIce(a.x - a.w / 2, a.y + a.h / 2) && onIce(a.x + a.w / 2, a.y + a.h / 2);

  const OFFSETS = [
    [0, -4], [0, 4.5], [0, -7.5], [0, 8], [0, -11], [0, 11.5],
    [-9, -4], [9, -4], [-9, 4.5], [9, 4.5], [-13, 0], [13, 0],
    [0, -14.5], [0, 15], [-16, -8], [16, -8], [-16, 8], [16, 8],
  ];
  // The furthest displacement this table is willing to produce — hypot(16, 8) = 17.89 ft.
  // DERIVED FROM THE TABLE, not chosen: it is the placer's own declared idea of how far a
  // label may sit from the thing it names, so it is the right ceiling for the degraded
  // branch below. A census of the 399 leader lines the corpus drew before this change put
  // it at the 90th percentile (p90 = 18.46 ft, median 9.20), so it caps the tail and not
  // the body: 59 of the 79 labels that reach the sweep are unaffected by it, because they
  // take the `best` branch, which this ceiling deliberately does NOT constrain.
  const MAX_OFFSET = Math.max(...OFFSETS.map(([dx, dy]) => Math.hypot(dx, dy)));

  // THE LEADER LINE WAS THE ONE PART OF A LABEL NOTHING CHECKED. Placement tested the
  // label BOX against `reserve`, and the box alone: the dashed line joining box to anchor
  // was drawn wherever the two ended up. Measured over all 112 built diagrams, two leaders
  // came inside the 2.9 ft glyph radius of a player they did not belong to — the closest
  // 2.12 ft from a forward's centre, a dashed line drawn through a body — in diagrams whose
  // label boxes were both perfectly legal. `avoid` is the boxes the LINE may not
  // cross; the caller passes the players, because a leader through a route is ordinary and
  // a leader through a player is not.
  const segBox = (x1, y1, x2, y2, b) => {
    // Liang–Barsky against the box's slabs.
    const dx = x2 - x1, dy = y2 - y1;
    let t0 = 0, t1 = 1;
    for (const [p, q] of [[-dx, x1 - (b.x - b.w / 2)], [dx, (b.x + b.w / 2) - x1],
                          [-dy, y1 - (b.y - b.h / 2)], [dy, (b.y + b.h / 2) - y1]]) {
      if (p === 0) { if (q < 0) return false; continue; }
      const r = q / p;
      if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; }
      else { if (r < t0) return false; if (r < t1) t1 = r; }
    }
    return true;
  };
  const leaderClear = (cand, e) => {
    if (Math.hypot(cand.x - e.x, cand.y - e.y) <= LEADER_MIN) return true;
    return !avoid.some((b) =>
      // The label's own player sits under the anchor end of every leader. Excluding it is
      // not a fudge: the line starts there on purpose.
      !(Math.abs(b.x - e.x) < 0.5 && Math.abs(b.y - e.y) < 0.5) &&
      segBox(e.x, e.y, cand.x, cand.y, b));
  };

  // ⚠️ LEADERS THAT CROSS EACH OTHER ARE THE SECOND WAY A LABEL LOSES ITS ANCHOR, and
  // `leaderClear` above does not see it: that tests a leader against BOXES the caller
  // passed, never against another leader. On a play diagram it barely arises — the
  // glyphs are spread out. On the vocabulary overlay it is the dominant defect: the
  // owner reported not being able to tell which label belonged to which dot, and the
  // first repair (reserving the painted lines, lowering LEADER_MIN) fixed the blue-line
  // overlaps and then produced a fan of crossing leaders around the net, where
  // `net-front` 84, `goalmouth` 85, `crease` 86, `goal-line` 89 and `behind-net` 94 sit
  // within ten feet of each other.
  //
  // Two segments cross iff each straddles the other's line — the standard orientation
  // test. Endpoints that merely touch are not a crossing, hence the strict signs.
  const drawn = [];   // leaders already committed, as [x1,y1,x2,y2]
  const cross = (a, b, c, d) => {
    const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
    const o1 = o(a, b, c), o2 = o(a, b, d), o3 = o(c, d, a), o4 = o(c, d, b);
    return o1 !== o2 && o3 !== o4 && o1 !== 0 && o2 !== 0 && o3 !== 0 && o4 !== 0;
  };
  const leaderUncrossed = (cand, e) => {
    if (!noCrossLeaders) return true;
    if (Math.hypot(cand.x - e.x, cand.y - e.y) <= LEADER_MIN) return true;
    return !drawn.some(([x1, y1, x2, y2]) =>
      cross([e.x, e.y], [cand.x, cand.y], [x1, y1], [x2, y2]));
  };

  // A label belongs to the nearest thing to it, whatever the leader line says.
  // "puck carrier" was once placed 7.4 ft from F1 and 20.3 ft from the carrier it
  // named — the leader line disambiguated it only for a reader who traced the
  // leader, and nobody traces the leader. So a placement is only legal if this
  // entry's own anchor is the closest anchor to it.
  const ownsIt = (cand, e) => {
    const mine = Math.hypot(cand.x - e.x, cand.y - e.y);
    return entries.every((o) => o === e || Math.hypot(cand.x - o.x, cand.y - o.y) > mine);
  };

  // Place the crowded centre-line entries first, so they get the near slots.
  const order = [...entries].sort((a, b) => Math.abs(a.y) - Math.abs(b.y) || a.x - b.x);

  // One entry's placement, at a given strictness. `strict` requires the leader line to
  // clear every box in `avoid`; the caller retries without it rather than losing a label,
  // because a label that is not drawn is the failure mode this file has already paid for
  // once — 104 goaltenders vanished from 112 diagrams with a clean exit 0.
  // ⚠️ `pushOut` KEEPS A TABLE OFFSET'S VISIBLE LEADER EXACTLY AS LONG AS IT WAS, BUT THE
  // GRID SWEEP AND A SPEC'S `hint` ARE NOT TABLE OFFSETS. Measured on the first build of
  // this change: five sweep-placed labels showed 0.79–1.62 units of line, because a slot
  // whose CENTRE is well clear of the token can still have its box edge — where the leader
  // stops — inside the body's reach when the label is long and the leader arrives from the
  // side. So a candidate that would draw a leader must show at least LEADER_VIS_MIN of it
  // once the body has taken its reach. Only entries with a `reach` are tested, so the
  // vocabulary overlay is unchanged.
  const visibleLen = (e, cand) => {
    const ax = e.x, ay = py(e.y), bx = cand.x, by = py(cand.y);
    const cw = maxLen(e) * size * CLIP_ADV;
    const t = clipT(ax, ay, bx, by,
      cand.x - cw / 2 - LEADER_GAP, cand.x + cw / 2 + LEADER_GAP,
      by - upOf(e) - size * CAP_H - LEADER_GAP, by + upOf(e) + size * DESC_H + LEADER_GAP);
    const len = t === null ? Math.hypot(bx - ax, by - ay) : Math.hypot(bx - ax, by - ay) * t;
    return len - reachOf(e, cand.x - e.x, cand.y - e.y);
  };
  // ⚠️ A LEADER LYING ALONG A PAINTED LINE IS A LEADER NOBODY SEES, AND ONE CROSSING A PUCK OR
  // A DOT READS AS A PASS. `paint` (play diagrams only) names what is painted on the ice:
  // `vlines` (x of the blue, red and goal lines), `circles` ([cx, cy, r]) and `points`
  // ([x, y, r]: faceoff dots and pucks), rink feet. Pushing labels out so their leaders show
  // beside the token (above) made leaders longer, and a diagram audit on 27 Oct 2026 counted
  // leaders along a painted line going 24 -> 66 and along a circle 13 -> 28 across the
  // corpus. So a candidate that will draw a leader is rejected when the VISIBLE part of that
  // leader (beyond the body's reach, up to where it stops short of the words):
  //  - runs within 1.3 ft of a painted vertical line, or within 0.9 ft of a circle, for at
  //    least 2.5 ft and at least half its visible length; or
  //  - passes within 1 ft of the edge of a dot or a puck.
  // Thresholds are the audit's (`linecheck.py`). Without `paint` this test is off, so the
  // vocabulary overlay is unchanged.
  const leaderHazard = (cand, e) => {
    if (!paint || !e.reach) return false;
    if (Math.hypot(cand.x - e.x, cand.y - e.y) <= LEADER_MIN) return false;
    const cw = maxLen(e) * size * CLIP_ADV;
    const t = clipT(e.x, e.y, cand.x, cand.y,
      cand.x - cw / 2 - LEADER_GAP, cand.x + cw / 2 + LEADER_GAP,
      cand.y - upOf(e) - size * DESC_H - LEADER_GAP, cand.y + upOf(e) + size * CAP_H + LEADER_GAP);
    const full = Math.hypot(cand.x - e.x, cand.y - e.y);
    const end = (t === null ? 1 : t) * full;
    const start = Math.min(reachOf(e, cand.x - e.x, cand.y - e.y), end);
    if (end - start <= 0.25) return false;
    const ux = (cand.x - e.x) / full, uy = (cand.y - e.y) / full;
    const STEP = 0.25, pts = [];
    for (let d = start; d <= end + 1e-9; d += STEP) pts.push([e.x + ux * d, e.y + uy * d]);
    const along = (near) => { const k = pts.filter(near).length;
      return k * STEP >= 2.5 && k >= 0.5 * pts.length; };
    for (const x0 of paint.vlines ?? []) if (along(([x]) => Math.abs(x - x0) < 1.3)) return true;
    for (const [cx, cy, r] of paint.circles ?? []) {
      if (along(([x, y]) => Math.abs(Math.hypot(x - cx, y - cy) - r) < 0.9)) return true;
    }
    const ax = e.x + ux * start, ay = e.y + uy * start, bx = e.x + ux * end, by = e.y + uy * end;
    for (const [px, py0, r] of paint.points ?? []) {
      const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy;
      const u = L ? Math.max(0, Math.min(1, ((px - ax) * dx + (py0 - ay) * dy) / L)) : 0;
      if (Math.hypot(ax + u * dx - px, ay + u * dy - py0) < r + 1.0) return true;
    }
    return false;
  };
  const showsLeader = (cand, e) => !e.reach
    || Math.hypot(cand.x - e.x, cand.y - e.y) <= LEADER_MIN
    || visibleLen(e, cand) >= LEADER_VIS_MIN;
  // ⚠️ `inkAvoid` IS TESTED AGAINST THE LABEL'S INK, NOT ITS RESERVATION BOX. Boxes {x, y, w, h}
  // in rink feet that no label's ink or white halo may touch (play diagrams pass the numbered
  // route tags; a halo over a tag's outline erases it as surely as ink covers it). Ink width
  // comes from the measured advance table (`inkHalfWidth`); ascent 0.733 em and descent
  // 0.211 em are the maxima measured over the same 631 labels. The reservation box (`w`, `h`)
  // is 0.56 em per character and centred on the baseline, so it overhangs a long label's ink
  // by feet sideways and falls short of its ascenders: the wrong test for a small obstacle in
  // both directions. Tried first and measured: it moved 10 labels in 8 diagrams to clear the
  // ONE label in the corpus that actually touched a tag (by 0.09 ft).
  const inkHits = (cand, e) => {
    if (!inkAvoid.length) return false;
    const halo = LABEL_HALO / 2;
    const hw = (inkHalf(e) + halo) * size;
    const lo = cand.y - upOf(e) - (0.211 + halo) * size, hi = cand.y + upOf(e) + (0.733 + halo) * size;
    return inkAvoid.some((b) => Math.abs(cand.x - b.x) < hw + b.w / 2
      && hi > b.y - b.h / 2 && lo < b.y + b.h / 2);
  };
  // Distance from a player's anchor to entry `e`'s glyph box at `cand`, rink feet.
  const boxDist = (e, cand, x, y) => {
    const hw = maxLen(e) * size * CLIP_ADV / 2;
    const ddx = Math.max(cand.x - hw - x, 0, x - cand.x - hw);
    const ddy = Math.max(cand.y - upOf(e) - size * DESC_H - y, 0, y - cand.y - upOf(e) - size * CAP_H);
    return Math.hypot(ddx, ddy);
  };
  // Does the label read as this entry's to someone judging by the nearest TOKEN to the
  // WORDS — labelled or not, goaltender included? Every player in `avoid` must be more
  // than `margin` further from the glyph box than this entry's own anchor.
  const readsAsOwnOf = (e, cand, margin = 0) => {
    const mine = boxDist(e, cand, e.x, e.y);
    return avoid.every((b) => (Math.abs(b.x - e.x) < 0.5 && Math.abs(b.y - e.y) < 0.5)
      || boxDist(e, cand, b.x, b.y) > mine + margin);
  };
  const NO_LEADER_MARGIN = 2;   // see the ⚠️ at `ownsBare` in placeOne
  const placeOne = (e, w, h, strict, needLeader = true, hazardOn = true, inkOn = true) => {
    const ok = (cand) => inside(cand) && !collides(cand, e) && !(inkOn && inkHits(cand, e))
      && (!needLeader || (showsLeader(cand, e) && !(hazardOn && leaderHazard(cand, e))))
      && (!strict || (leaderClear(cand, e) && leaderUncrossed(cand, e)));
    // ⚠️ A PREFERRED OFFSET, TRIED FIRST AND NOT TRUSTED. The placer is greedy and
    // order-dependent, so on a crowded picture it is the earlier entries that get the
    // good slots and the later ones that end up wherever is left. `hint` lets the spec
    // say where a particular label reads best — but it goes through `ok` and `ownsIt`
    // exactly like every other candidate, so a hint that would collide, leave the ice,
    // or sit nearer someone else's anchor is silently ignored rather than honoured into
    // a defect. It is a preference, not an override.
    // A hint is held to the same no-stub rule as an un-pushed table slot below: if the body
    // would hide all but a stub of its line, it is honoured with NO leader rather than
    // rejected, so a spec can keep a label tight beside its player.
    const insideFree = (cand) => inside(cand) && !collides(cand, e) && !(inkOn && inkHits(cand, e));
    const readsAsOwn = (cand, margin = 0) => readsAsOwnOf(e, cand, margin);
    // ⚠️ A LABEL WITH NO LEADER HAS ONLY PROXIMITY TO SAY WHOSE IT IS, SO IT MUST WIN BY A
    // CLEAR MARGIN. `ownsIt` compares centres against LABELLED anchors only; an unlabelled
    // opponent or the goaltender sitting as near the words is invisible to it, and with the
    // leader gone nothing settles the tie. The first version of the un-pushed fallback below
    // was held to `ownsIt` alone and put "has to turn and retrieve" under the G in
    // `dump-soft-area` and "the trailer" beside D1 in `rush-trailer` (diagram review,
    // 27 Oct 2026). So a leaderless slot is taken only when its own player is nearer the
    // glyph box than EVERY other player by NO_LEADER_MARGIN; failing that the label keeps a
    // leader, on a later slot if need be.
    const ownsBare = (cand) => ownsIt(cand, e) && readsAsOwn(cand, NO_LEADER_MARGIN);
    if (e.hint) {
      const cand = { x: e.x + e.hint[0], y: e.y + e.hint[1], w, h };
      // A hinted slot WITH a leader may also pass on the glyph box rather than the centre:
      // `ownsIt` measures label CENTRES, which for a long label beside its player can sit
      // nearer someone else's anchor while every word is nearer its own. Held to the same
      // NO_LEADER_MARGIN as a leaderless slot, so it is only taken where the words clearly
      // read as this player's. Added for `oz-low-to-high`'s F1 (diagram review, 27 Oct 2026).
      // Play diagrams only (`reach`): the vocabulary overlay is unchanged.
      if (ok(cand) && (ownsIt(cand, e) || (e.reach && readsAsOwn(cand, NO_LEADER_MARGIN)))) return cand;
      if (e.reach && !showsLeader(cand, e) && insideFree(cand) && ownsBare(cand)) {
        return { ...cand, noLeader: true };
      }
    }
    // ⚠️ THE PUSHED SLOT FIRST, THEN THE SAME TABLE SLOT UN-PUSHED, BEFORE THE NEXT ENTRY.
    // Pushing every leadered offset out by the body's reach moved the commonest slot,
    // [0, ±7.5], to about [0, ±10.8] — and on a crowded picture that slot is taken, so the
    // greedy placer hopped 18-34 ft down the table and about a dozen diagrams read as
    // labelling the wrong player (diagram review, 26 Oct 2026). Proximity is the cue a
    // reader actually uses, so where the pushed slot is blocked the label keeps the slot
    // it had before leaders went under the bodies. There the body hides most of the line,
    // and a stub is the outcome the owner rejected — so such a label draws NO leader
    // (`noLeader`); sitting beside its own token, nearer it than any other, it needs none.
    // An un-pushed slot whose visible line still clears LEADER_VIS_MIN keeps its leader.
    //
    // ⚠️ AND A PUSHED SLOT THAT PASSES `ownsIt` CAN STILL READ AS SOMEONE ELSE'S. `ownsIt`
    // compares label CENTRES against LABELLED anchors only; a reader judges by the nearest
    // TOKEN to the WORDS, labelled or not, goaltender included. The push adds 3-4 ft to the
    // centre distance, and measured on the first build of this fix that alone left 38 more
    // labels whose glyph box sat nearer another player than their own. So a PUSHED candidate
    // must also pass `readsAsOwn` against every player in `avoid`; failing it, the
    // un-pushed slot is tried exactly as above. An un-pushed slot that keeps its LEADER is not
    // held to it, so a label that kept its old slot and line is placed exactly as it was; one
    // that would lose its leader is held to `ownsBare` (see NO_LEADER_MARGIN above).
    const okBare = insideFree;
    for (const off of OFFSETS) {
      const [dx, dy] = pushOut(e, off[0], off[1]);
      const pushed = !(dx === off[0] && dy === off[1]);
      const cand = { x: e.x + dx, y: e.y + dy, w, h };
      if (ok(cand) && ownsIt(cand, e) && (!pushed || readsAsOwn(cand))) return cand;
      if (!e.reach || !pushed) continue;
      const bare = { x: e.x + off[0], y: e.y + off[1], w, h };
      if (showsLeader(bare, e)) {
        if (ok(bare) && ownsIt(bare, e)) return bare;
      } else if (okBare(bare) && ownsBare(bare)) {
        return { ...bare, noLeader: true };
      }
      // Otherwise the next table slot is tried, pushed and with its leader.
    }
    // Fallback: none of the fixed offsets was free. Sweep the ice on a coarse grid and
    // take the nearest free slot that is unambiguously this entry's. The fallback before
    // that was "18 ft below the point and hope", which on the forecheck diagram dropped
    // F1's label straight onto an opposition player — a placer whose last resort ignores
    // collisions has no last resort, so there is no such branch here now.
    //
    // Ownership and the "keep the whole box on the ice" rule can be jointly unsatisfiable:
    // a long label anchored to a player in the corner has its Voronoi cell out past the
    // boards, so every legal box is nearer someone else. That is what the degraded branch
    // below is for — see the ⚠️ on it for how its objective used to be wrong.
    //
    // ⚠️ THE GRID SWEEP USED TO TEST ONLY THE STRAIGHT BOUNDS, so the rounded-corner rule
    // twelve lines above applied to the fixed offsets and not to the fallback: 13 of the
    // 79 labels that reach here were placed outside the dasher, which is the very defect
    // `inside` was written to stop. `ok` applies it to both paths now.
    let best = null, bestD = Infinity, nearD = Infinity;
    const free = [];
    for (let gx = minX + w / 2; gx <= maxX - w / 2; gx += 2) {
      for (let gy = -maxY + h / 2; gy <= maxY - h / 2; gy += 2) {
        const cand = { x: gx, y: gy, w, h };
        if (!ok(cand)) continue;
        const mine = Math.hypot(gx - e.x, gy - e.y) || 0.001;
        const other = Math.min(...entries.filter((o) => o !== e)
          .map((o) => Math.hypot(gx - o.x, gy - o.y)), Infinity);
        if (other > mine) {
          if (mine < bestD) { bestD = mine; best = { ...cand, fromSweep: true }; }
        } else {
          if (mine < nearD) nearD = mine;
          free.push({ cand, mine, ratio: other / mine });
        }
      }
    }
    if (best) return best;
    // ⚠️ THE DEGRADED BRANCH EXILED LABELS TO THE FAR BOARDS, and did it by construction.
    // It maximised `other / mine` over the whole sheet — and that ratio TENDS TO 1 AS
    // DISTANCE GROWS, because two anchors 10 ft apart are equidistant-ish from a point 150
    // ft away. So "most decisively its own anchor's" resolved to "as far away as possible":
    // a label for a player at (-94, 8) was drawn at (82, -38), 182 ft away in the other end
    // zone, on a leader line that crossed most of the rink. Three labels were placed ~19x
    // the median leader length this way.
    //
    // The objective was wrong, not just unbounded. In the `best` branch above, distance is
    // held down by a correctness guarantee — the label is nearer its own anchor than any
    // other, so the leader is confirmation. Here ownership has ALREADY been conceded, so
    // proximity is the only cue left tying label to player, and trading it away for a ratio
    // asymptote trades away the last thing the reader has. Hence: never further than
    // MAX_OFFSET, and never further than the nearest slot that exists at all.
    const limit = Math.max(MAX_OFFSET, nearD);
    let fall = null, fallR = -Infinity, fallD = Infinity;
    for (const f of free) {
      if (f.mine > limit) continue;
      // Tie-break by distance. Two entries on the SAME point — `blue-line` and
      // `centre-point` are both (25, 0) on the rink map — make the ratio exactly 1
      // everywhere, so without this the winner was whichever cell the sweep reached first,
      // i.e. the left edge of the ice. It put `centre-point` 10.7 ft from a point it could
      // have sat 0.8 ft from.
      if (f.ratio > fallR || (f.ratio === fallR && f.mine < fallD)) {
        fallR = f.ratio; fallD = f.mine; fall = { ...f.cand, fromSweep: true };
      }
    }
    return fall;
  };

  // Why the hint slot failed the STRICTEST tier, at the size the label was finally drawn,
  // against everything placed before it. Every predicate here is one `placeOne` uses; none
  // writes state. A hint can fail strict and still lose only because a table slot passed
  // strict first -- so a reason names what the hint lacked, not that nothing else could win.
  const hintWhy = (e, w, h) => {
    const cand = { x: e.x + e.hint[0], y: e.y + e.hint[1], w, h };
    const why = [];
    if (!inside(cand)) why.push('off the ice');
    placed.forEach((b, i) => {
      if (!hitsBox(cand, e, b)) return;
      why.push(placedText[i] != null ? `overlaps label "${placedText[i]}"`
        : `overlaps a reserved box at (${b.x.toFixed(1)}, ${b.y.toFixed(1)})`);
    });
    if (inkHits(cand, e)) why.push('ink touches a route tag');
    const leadered = Math.hypot(cand.x - e.x, cand.y - e.y) > LEADER_MIN;
    if (leadered) {
      if (!showsLeader(cand, e)) {
        why.push('leader would be a stub under the token');
        if (!(ownsIt(cand, e) && readsAsOwnOf(e, cand, NO_LEADER_MARGIN))) {
          why.push(`leaderless, not ${NO_LEADER_MARGIN} ft nearer its own player than any other`);
        }
      }
      if (leaderHazard(cand, e)) why.push('leader runs along paint or across a dot/puck');
      if (!leaderClear(cand, e)) why.push('leader crosses a player');
      if (!leaderUncrossed(cand, e)) why.push('leader crosses another leader');
    }
    if (!ownsIt(cand, e) && !(e.reach && readsAsOwnOf(e, cand, NO_LEADER_MARGIN))) {
      const mine = Math.hypot(cand.x - e.x, cand.y - e.y);
      const o = entries.find((q) => q !== e && Math.hypot(cand.x - q.x, cand.y - q.y) <= mine);
      why.push(`nearer ${o ? `"${o.text}"'s anchor` : "another label's anchor"}`);
    }
    if (!why.length) why.push('passes strict on its own; lost to tier/wrap/hazard ordering');
    return why;
  };

  return order.map((e) => {
    const solve = (w, h) => {
    // Strict first, then again without the leader-clearance rule. The old last resort was
    // "18 ft below the point and hope", which ignored collisions entirely; there is no
    // last resort that ignores collisions any more, because one is worse than none.
    // The third pass drops only the visible-leader floor: a label with a short leader is
    // better than a label that is not drawn.
    // ⚠️ `leaderHazard` MAY ONLY CHOOSE BETWEEN THE HINT AND THE TABLE SLOTS, NEVER SEND A LABEL
    // TO THE GRID SWEEP. Measured on the first build of the rule (27 Oct 2026): for a player
    // in a corner every near slot's leader crosses a faceoff circle or the goal line, so the
    // hazard test pushed the label into the sweep, and the sweep stacked it under a
    // neighbour's label — "battles for it" under "goes to the puck", "low — the corner" under
    // "the carrier", "arriving behind you" over "the carrier" — which reads as one player's
    // two-line label. That is worse than a leader crossing a painted line. So where the
    // hazard-aware placement would come from the sweep, the label is placed exactly as it was
    // before the rule.
    // ⚠️ `inkAvoid` FOLLOWS THE SAME RULE AS `leaderHazard`: it may choose between the hint and
    // the table slots, never send a label to the grid sweep or throw. And it is applied PER
    // TIER, so it can never downgrade one: within each tier the badge-aware result is taken only
    // if it is a hint or table slot; otherwise that tier's result without the rule stands, i.e.
    // exactly where the label went before it (diagram review, SG164). A label left touching a
    // tag is named below.
    const TIERS = [[true, true], [false, true], [false, false]];
    const attempt = (hz) => {
      for (const [strict, lead] of TIERS) {
        const a = placeOne(e, w, h, strict, lead, hz, true);
        if (a && (!inkAvoid.length || !a.fromSweep)) return a;
        if (!inkAvoid.length) continue;
        const b = placeOne(e, w, h, strict, lead, hz, false);
        if (b) return b;
      }
      return null;
    };
    let put = attempt(true), relax = null;
    if (paint && e.reach && (!put || put.fromSweep)) {
      put = attempt(false);
      // ⚠️ THE RELAXATION ABOVE IS SILENT BY DESIGN AND MUST NOT BE INVISIBLE. A label placed
      // here kept its pre-rule slot, so its leader may run along a painted line or across a
      // dot or the puck — the very thing `leaderHazard` exists to stop — and nothing in the
      // SVG says so. `onRelax` lets the build name each one, so a spec `labelHint` can be
      // tried where a hazard-free slot still reads as the player's own. Reported only when the
      // kept slot actually draws a hazardous leader; a relaxation that changed nothing a
      // reader sees is not worth a warning.
      // ⚠️ `relax` IS COMPUTED WHETHER OR NOT `onRelax` IS PASSED, BECAUSE IT IS NOT ONLY A
      // REPORT: it also decides whether a label tries two lines (below). It used to be set only
      // when the callback was present, so a script calling `playSvg` without `onRelax` measured
      // a different picture from the one the build ships (W641/W644). The callback only reports.
      if (put && !put.noLeader && Math.hypot(put.x - e.x, put.y - e.y) > LEADER_MIN
          && leaderHazard(put, e)) {
        relax = { text: e.text, x: e.x, y: e.y, fromSweep: !!put.fromSweep };
      }
    }
    return { put, relax };
    };
    // ⚠️ ONE LINE WHEN IT FITS (W640). A wrappable label is tried on one line first and kept
    // there unless that placement fell to the grid sweep, needed the leader-hazard relaxation,
    // or failed outright -- or the spec asks for the wrap (`labelWrap: true` on the player).
    // The two-line attempt is then taken if it reached a hint or table slot without
    // relaxation; if both fell to the sweep, the nearer one wins. `labelWrap: false` forbids it.
    let { put, relax } = solve(e.text.length * CH, LH);
    // `e.wrap === true` (a spec's `labelWrap: true`) asks for two lines on ANY sheet, floored or not
    // (W646: a full sheet never wraps by default, and `pk-nz-1-3`'s "token pressure" had no one-line
    // slot that read as F1's). No spec carried `labelWrap: true` on an unwrapped sheet before this.
    const lines = (wrap && e.wrap !== false) || e.wrap === true ? wrapLabel(e.text) : null;
    if (lines && (e.wrap === true || !put || put.fromSweep || relax)) {
      e.lines = lines;
      const r2 = solve(maxLen(e) * CH, 2 * LH);
      const fits = (r) => r.put && !r.put.fromSweep && !r.relax;
      const d = (q) => Math.hypot(q.x - e.x, q.y - e.y);
      const take = fits(r2) || (r2.put && (!put
        || (put.fromSweep && r2.put.fromSweep && !r2.relax && d(r2.put) < d(put))));
      if (take) ({ put, relax } = r2);
      else delete e.lines;
    }
    if (relax && onRelax) onRelax(relax);
    // ⚠️ A REFUSED HINT IS NAMED, NEVER SILENT (W641/W644). A spec hint is a preference the
    // placer may decline (see `hint` in placeOne); declining is correct when the slot is bad,
    // but nothing said it had happened, so a hint tuned to a hair (or broken by a later edit)
    // could stop working unnoticed. Diagnostic only: it reads the placer's state and changes
    // nothing, so every SVG is byte-identical with or without `onHintRefused`.
    if (onHintRefused && e.hint && put
        && !(Math.abs(put.x - (e.x + e.hint[0])) < 1e-9 && Math.abs(put.y - (e.y + e.hint[1])) < 1e-9)) {
      onHintRefused({ text: e.text, x: e.x, y: e.y, hint: e.hint,
        at: [+(put.x - e.x).toFixed(2), +(put.y - e.y).toFixed(2)],
        fromSweep: !!put.fromSweep, why: hintWhy(e, put.w, put.h) });
    }
    // Named, never silent: only the FINAL slot is tested, because an intermediate one may be
    // superseded by the `leaderHazard` relaxation above.
    if (put && inkHits(put, e)) {
      console.warn(`placeLabels: "${e.text}" at (${e.x}, ${e.y}) touches a numbered route tag ` +
        '(no tag-free slot outside the grid sweep); try a spec labelHint.');
    }
    if (!put) {
      throw new Error(
        `placeLabels: nowhere on the ice for "${e.text}" at (${e.x}, ${e.y}). ` +
        'Loud on purpose: a label that silently does not render is the defect this file ' +
        'has already shipped once.');
    }
    placed.push({ ...put, label: true, wrapped: !!e.lines });
    placedText.push(e.text);
    const moved = Math.hypot(put.x - e.x, put.y - e.y) > LEADER_MIN && !put.noLeader;
    if (moved) drawn.push([e.x, e.y, put.x, put.y]);
    // ⚠️ A LEADER MUST STOP SHORT OF THE WORDS, NOT RUN INTO THEM.
    //
    // This previously ended the line at `py(put.y) + (put.y > e.y ? -1.2 : 1.2)`.
    // SVG text is anchored at its BASELINE, not its centre, and `py` inverts the
    // axis — so that fixed offset pushed the endpoint PAST the baseline, away from
    // the anchor, which is the opposite of stopping before the text. The endpoint
    // was also always `put.x`, the text's horizontal CENTRE, so a leader arriving
    // from the side crossed half the glyphs by construction.
    //
    // ⚠️ Measured over the 534 leaders in the built corpus before this change:
    // 386 EXITED the far side of their own label, 142 ended among the glyphs, and
    // SIX were clean. The owner reported it from a rendered page, naming three
    // labels on `centre-low-zone-collapse`; it was 99% of the corpus.
    //
    // A fixed vertical offset cannot be right for a leader arriving diagonally, so
    // the segment is clipped to the label's glyph box and ends where it enters.
    const ax = e.x, ay = py(e.y), bx = put.x, by = py(put.y);
    // ⚠️ THE LEADER STILL STARTS AT THE TOKEN'S CENTRE, AND THAT IS DELIBERATE.
    // A browser pass proposed starting it at the token EDGE, because 341 of 534 leaders
    // cross their own position letter on the way out. I implemented that and MEASURED it:
    // it costs every leader the glyph's ink radius, 3.875 units, and most leaders are
    // 3-8 units long. The owner's three went from 5.08 to 1.21; `takes the strong side`
    // went from 4.40 to 0.52; two leaders disappeared under the minimum-length guard.
    // ⚠️ It made the VERIFIED-GOOD case worse to fix a cosmetic fault at the other end.
    // Reverted. The right fix was to emit leaders BEFORE the glyph bodies so the token
    // occludes them. That is now done (`split`, and `playSvg`'s paint order) — and it DID
    // cost length, the body's reach, which `pushOut` above gives back by moving the label.
    // The label half-width uses CLIP_ADV, not CH -- see the note at CLIP_ADV above.
    // A two-line label's box is both lines' extent, so a leader stops at the edge nearest
    // its player (above the top line, below the bottom one, or at a side) and aims at the
    // block's centre.
    const cw = maxLen(e) * size * CLIP_ADV;
    const tEnter = clipT(ax, ay, bx, by,
      put.x - cw / 2 - LEADER_GAP, put.x + cw / 2 + LEADER_GAP,
      by - upOf(e) - size * CAP_H - LEADER_GAP, by + upOf(e) + size * DESC_H + LEADER_GAP);
    // tEnter === null: the line never reaches the box, so it already stops short.
    // tEnter <= 0: the anchor is inside the label's own box — draw nothing rather
    // than a zero-length or backwards line.
    const ex = tEnter === null ? bx : ax + (bx - ax) * tEnter;
    const ey = tEnter === null ? by : ay + (by - ay) * tEnter;
    // "> 0.5" is the VISIBLE length — what is left once the body painted over the leader
    // has taken its reach — so a leader that would be a stub hidden under its own token
    // is not emitted at all rather than emitted invisible.
    const drawLeader = moved && (tEnter === null || tEnter > 0)
      && Math.hypot(ex - ax, ey - ay) - reachOf(e, put.x - e.x, put.y - e.y) > 0.5;
    const leader = drawLeader
      ? `<line x1="${ax.toFixed(2)}" y1="${ay.toFixed(2)}" x2="${ex.toFixed(2)}" y2="${ey.toFixed(2)}" ` +
        `stroke="${PALETTE.label}" stroke-width="0.18" stroke-dasharray="0.8 0.8"/>`
      : '';
    // ⚠️ PER-ENTRY, AND THE JSDOC PROMISED THIS BEFORE THE CODE DID. The signature has
    // said `dot?:boolean` on each entry since it was written; only the function-level
    // option was ever read, so every label got a marker whether or not the thing it
    // named was already drawn. On the vocabulary overlay that put a grey dot on top of
    // the painted red faceoff dots, the neutral dots and the crease — a marker saying
    // "a point is here" about features the ice already shows, which is noise at best
    // and, on the two red dots, ink over the very thing being named.
    const marker = (e.dot !== false) && dot
      ? `<circle cx="${e.x}" cy="${py(e.y)}" r="${dot}" fill="${PALETTE.label}"/>` : '';
    const text =
      `<text x="${put.x.toFixed(2)}" y="${py(put.y).toFixed(2)}" font-size="${size}" text-anchor="middle" ` +
      `fill="${PALETTE.label}" paint-order="stroke" stroke="#fff" ` +
      `stroke-width="${(size * LABEL_HALO).toFixed(2)}">${e.lines
        ? e.lines.map((l, i) => `<tspan x="${put.x.toFixed(2)}" y="${(py(put.y) + (i ? LH : -LH) / 2).toFixed(2)}">${l}</tspan>`).join('')
        : e.text}</text>`;
    // ⚠️ A HALF-COVERED SPOT READS AS A SMUDGE (W640 review F3). On a floored sheet, a painted
    // spot that a label's ink box touches at all is knocked out whole -- a white disc a little
    // larger than the spot, painted beneath the leader and the words -- so the reader sees
    // words on clean ice, never a red crescent peeping past a letter. Prefer a hint that
    // clears the spot; this is the fallback where no slot both clears it and stays nearest
    // its own player. check_label_paint still lists it, correctly.
    let knock = '';
    if (wrap && paint && paint.dots) {
      const ls = e.lines ?? [e.text];
      const ys = e.lines ? [put.y + LH / 2, put.y - LH / 2] : [put.y];
      for (const [dx0, dy0, r] of paint.dots) {
        // Only a spot the WORDS actually sit on: its centre inside the line's ink width and the
        // spot overlapping the ink height. A spot the halo merely grazes is left alone -- knocking
        // it out would delete a marking nobody saw covered.
        // W641 review: the descender depth (0.211 em) is reserved only for a line that HAS a
        // descending letter. Reserving it for every line knocked out oz-half-wall-options' weak-side
        // dot under "the seam" -- a 0.13 ft overlap with ink that does not exist -- deleting a dot
        // the same document teaches as a seam target. A line with no descender ends near its baseline.
        // Per GLYPH, not per line (W641 review, pk-box "strong side, low": the line has a "g" and a
        // ",", but the letters over the spot are "ro"). Letters are spaced evenly across the line's
        // ink width -- an estimate -- and the depth is reserved only if a descending letter's slot
        // overlaps the spot's x-range.
        const hit = ls.some((l, i) => {
          const hw = inkHalfWidth(l) * size;
          const step = (2 * hw) / Math.max(l.length, 1), x0 = put.x - hw;
          const descOver = [...l].some((ch, k) => /[gjpqy,;()]/.test(ch)
            && x0 + (k + 1) * step > dx0 - r && x0 + k * step < dx0 + r);
          // 0, not a small pad: pk-box's strong-side spot TOUCHES the baseline of "ro" (top edge on
          // the baseline) and a 0.02 em pad was enough to knock it out -- contact is not cover.
          const desc = descOver ? 0.211 : 0;
          const lo = ys[i] - desc * size, hi = ys[i] + 0.733 * size;
          return Math.abs(dx0 - put.x) < hw && dy0 + r > lo && dy0 - r < hi;
        });
        if (hit) knock += `<circle cx="${dx0}" cy="${py(dy0)}" r="${(r + 0.35).toFixed(2)}" fill="${PALETTE.ice}"/>`;
      }
    }
    return split ? { under: knock + marker + leader, over: text } : knock + marker + leader + text;
  });
}

/**
 * @param {{half?: boolean, labels?: boolean, width?: number}} opts
 *   half   — attacking half only, centre line to end boards
 *   labels — overlay the named-position vocabulary
 */
/**
 * THE ACCESSIBLE NAME, kept SHORT — and why that is a correctness question, not a style one.
 *
 * ⚠️ A browser renders an SVG's <title> as a HOVER TOOLTIP. Until 4 September 2026 this
 * corpus put the WHOLE CAPTION there: measured across all 167 built diagrams, the median
 * tooltip was 1,280 characters and the worst was 4,471. Hovering any diagram dumped a wall
 * of text over the page. The owner reported it as a readability defect and was right.
 *
 * ⚠️ UPDATED 21 October 2026. When this was written the site emitted
 * `<figcaption aria-hidden="true">`, so <title> and <desc> were the only route by which a
 * screen-reader user received the caption, and merely truncating <title> would have deleted
 * the teaching for exactly the readers the caption was lengthened for. That is no longer the
 * arrangement: since commit "Let screen readers read diagram captions as captions" the inline
 * figcaption is EXPOSED, and remark-corpus.mjs cuts the caption out of the INLINED <desc> so
 * it is announced once, as ordinary text in reading order. The standalone SVG in
 * public/diagrams/ still carries describe + caption in its <desc>, because no figcaption
 * travels with that file.
 *
 * So <title> is now purely a NAME: a screen reader announces it, then the (de-duplicated)
 * description, then reaches the figcaption. A <title> that is the caption's first sentence is
 * therefore heard twice — once as the name, once in the figcaption — which is why every
 * diagram now declares an explicit `title`: 3–8 words naming what is drawn, never a claim,
 * a rule or a hedge, so there is nothing in it to truncate or overstate.
 *
 * `title` on a spec overrides. Absent one, the caption's first sentence is used if short, and
 * otherwise the id (see below) — both are fallbacks, and a new diagram should set `title`.
 */
export function shortTitle(spec) {
  if (spec && typeof spec.title === 'string' && spec.title.trim()) return spec.title.trim();
  const cap = String((spec && spec.caption) || '').replace(/\s+/g, ' ').trim();
  if (!cap) return '';
  const m = cap.match(/^(.{10,120}?[.!?])(?:\s|$)/);
  if (m) return m[1];
  if (cap.length <= 120) return cap;
  // ⚠️ NEVER TRUNCATE. The first version of this sliced to 117 and appended an ellipsis,
  // and `diagram-reviewer` measured the result: 97 of 167 titles ended in "…" and
  // SEVENTEEN OF THEM CUT A HEDGE MID-SENTENCE. The worst announced a rule, named two other
  // rulebooks, and stopped immediately before "the draw is not established here, so do not
  // assume it is the same place." An accessible NAME that ends mid-qualification is worse
  // than a blunt one: it is announced first and unconditionally, and it asserts the half it
  // kept. So where no short first sentence exists we fall back to the ID, which is a name by
  // construction and cannot cut anything in half. Set an explicit `title` to do better.
  return String((spec && spec.id) || '')
    .replace(/-/g, ' ')
    .replace(/^./, (c) => c.toUpperCase());
}

/** <desc> text: what is drawn, then the caption. Never rendered as a tooltip. */
export function longDesc(spec) {
  const d = String((spec && spec.describe) || '').trim();
  const c = String((spec && spec.caption) || '').trim();
  if (d && c) return `${d} ${c}`;
  return d || c;
}

export function rinkSvg(opts = {}) {
  const { half = false, labels = false, width = 900, ns = 'r', caption, describe,
          zones: zoneSpecs = [] } = opts;
  // ⚠️ `labels` MAY BE AN OBJECT, NOT ONLY `true` (W643, 2 Dec 2026). The vocabulary overlay
  // drew every anchor at a flat 2.4 ft, 6.7 px on a 320 px phone, and the only map that uses
  // it was the one diagram on Getting Started. The config rides INSIDE `labels` because
  // build-diagrams.mjs passes `labels` through untouched and passes no other new key:
  //   floor  true -> labels at LABEL_MIN (and zone names at max(2.8, LABEL_MIN)), two-line
  //          wrapping, and `data-label-floor` on the root so global.css caps desktop width,
  //          exactly as `labelFloor: true` does in playSvg;
  //   only   anchor names to label (default: every anchor not in OMIT below);
  //   at     { name: {x, y} } — draw that anchor's dot here instead (y mirrored for a sided
  //          anchor). For an anchor whose owner gives it NO single spot (`boards` is the
  //          whole perimeter), so a dot can be moved away from a neighbour it was confused with;
  //   hints  { name: [dx, dy] } — replaces the built-in HINT for that anchor (dy mirrored),
  //          or { name: { left: [dx, dy], right: [dx, dy] } }, NOT mirrored, where a sided
  //          pair cannot be mirror images (text sits on its baseline, so a two-line label
  //          above a dot and one below it are not the same distance from it);
  //   size   overrides LABEL_MIN under `floor` (a map that must fit a label in a fixed gap);
  //   zoneSize  the zone names' size under `floor`, where it must differ from `size` (bold
  //          words that must fit inside their own region);
  //   sideWords  false -> a sided anchor prints its plain name on both sides, no left/right;
  //   plain  anchor names that print no side word even where `sideWords` is on (one name
  //          whose side word would push its label onto ice it does not name);
  //   wrap   anchor names whose label is ASKED to take two lines (playSvg's `labelWrap: true`);
  //   dotless  anchor names drawn with NO dot, only a leader to the paint or wall, the way the
  //          painted lines are: for a name that is a whole stretch, not a spot (the boards).
  // `labels: true` reads as an empty config, so every SVG drawn with it is unchanged.
  const LCFG = labels && typeof labels === 'object' ? labels : {};
  const LFLOOR = LCFG.floor === true;
  const LSIZE = LFLOOR ? (LCFG.size ?? LABEL_MIN) : 2.4;
  const { sheet: S, lines: L, faceoff: F } = RINK;
  // A diagram carries a one-line pointer to the notation, not a copy of it.
  //
  // The legend used to be stamped under every diagram. With one diagram that is
  // thorough; with forty it is forty copies of a definition that has already been
  // rewritten once wholesale — every one of them a place the notation can be left
  // stale. The key lives in exactly one document and the diagrams reference it,
  // which is the same ownership rule the corpus already applies to numbers.
  //
  // It is a footer rather than a caption because it must not reach the speech
  // transform: a listener being told "drill notation: see Reading the diagrams"
  // before every diagram learns nothing and loses the thread. Speech gets the caption,
  // which md_to_speech.py reads from site/src/data/diagrams.json — never the SVG itself,
  // so neither <title>, <desc> nor this footer reaches a listener.
  const foot = opts.footer ? 5 : 0;
  const vb = half
    ? `-2 ${-S.width / 2 - 2} ${S.length / 2 + 4} ${S.width + 4 + foot}`
    : `${-S.length / 2 - 2} ${-S.width / 2 - 2} ${S.length + 4} ${S.width + 4 + foot}`;
  const height = Math.round((width * (S.width + 4 + foot)) / (half ? S.length / 2 + 4 : S.length + 4));
  // The footer sits below the boards, i.e. outside the white ice rect, so on a dark
  // page it painted grey-on-near-black at 2.8:1. It carries its own white strip
  // rather than a theme-aware colour: the rink above it is white in both themes, so
  // matching that is the only treatment that cannot drift when the palette changes.
  const footer = opts.footer
    ? `<rect x="${-S.length / 2}" y="${S.width / 2 + 2.2}" width="${S.length}" height="${foot}" fill="#ffffff"/>` +
      `<text x="${half ? S.length / 2 : S.length / 2}" y="${S.width / 2 + 5.4}" font-size="2.5" ` +
      `text-anchor="end" fill="${PALETTE.label}">${opts.footer}</text>`
    : '';

  const boards =
    `<rect x="${-S.length / 2}" y="${py(S.width / 2)}" width="${S.length}" height="${S.width}" ` +
    `rx="${S.corner_radius}" fill="${PALETTE.ice}" stroke="${PALETTE.boards}" stroke-width="0.6"/>`;

  const blueLines = [1, -1]
    .map(
      (sx) =>
        `<line x1="${L.blue_line_x * sx}" y1="${py(S.width / 2)}" x2="${L.blue_line_x * sx}" y2="${py(-S.width / 2)}" stroke="${PALETTE.blue}" stroke-width="1"/>`
    )
    .join('\n    ');

  const centreLine = `<line x1="0" y1="${py(S.width / 2)}" x2="0" y2="${py(-S.width / 2)}" stroke="${PALETTE.red}" stroke-width="1"/>`;
  const centreCircle =
    `<circle cx="0" cy="0" r="${F.circle_radius}" fill="none" stroke="${PALETTE.blue}" stroke-width="0.35"/>` +
    `<circle cx="0" cy="0" r="1" fill="${PALETTE.blue}"/>`;

  const neutralDots = [1, -1]
    .flatMap((sx) => [F.dot_y, -F.dot_y].map((cy) =>
      `<circle cx="${F.neutral_dot_x * sx}" cy="${py(cy)}" r="1" fill="${PALETTE.red}"/>`))
    .join('\n    ');

  let overlay = '';
  // ⚠️ SHADED REGIONS FOR THIS MAP, AND THE REASON THEY ARE NOT DOTS.
  // A dot says "this spot"; the slot is an area, and the owner defines it as one.
  // The polygons are the owner's own, lifted from `the-high-slot` and `the-low-slot`
  // in the same module rather than re-derived: high slot x 54 to 69, low slot x 69 to
  // 83 (the goal line less the crease's 6 ft depth), both y ±7. `check_zones.py`
  // compares polygons BETWEEN diagrams, so copying the coordinates is the point —
  // inventing new ones here would manufacture a disagreement about what the slot is.
  const zoneReserve = [];
  const zoneOut = zoneSpecs.map((z) => {
    const pts = z.points.map((q) => `${q.x.toFixed(2)},${py(q.y).toFixed(2)}`).join(' ');
    let label = '';
    if (z.label) {
      const c = z.points.reduce((a, q) => ({ x: a.x + q.x / z.points.length,
                                             y: a.y + q.y / z.points.length }), { x: 0, y: 0 });
      const zs = LFLOOR ? Math.max(2.8, LCFG.zoneSize ?? LSIZE) : 2.8;
      // ⚠️ A ZONE LABEL IS CENTRED IN ITS POLYGON AND CAN BE WIDER THAN IT. The high
      // slot is 15 ft across (x 54 to 69) and "the high slot" renders about 20 ft at
      // this size, so two adjacent regions centred 14.5 ft apart printed straight
      // through each other — the first build read "the high slcthe low slot". `labelDy`
      // staggers them instead of shrinking the text, because the alternative is type
      // small enough to lose on a phone.
      //
      // Reserved AT THE DRAWN POSITION, not the centroid: the reservation exists to stop
      // the point-label placer dropping a word here, so it has to describe where the
      // words actually are. (playSvg reserves at the centroid deliberately — there the
      // nudge is a small correction for ink, and reserving the nudged box would let
      // something land back on the centroid. Here the nudge IS the layout.)
      const zdy = z.labelDy ?? 0, zdx = z.labelDx ?? 0;
      zoneReserve.push({ x: c.x + zdx, y: c.y + zdy, w: z.label.length * zs * 0.56, h: zs * 1.4 });
      label = `<text x="${(c.x + zdx).toFixed(2)}" y="${py(c.y + zdy).toFixed(2)}" font-size="${zs.toFixed(2)}" ` +
              `text-anchor="middle" fill="${PALETTE.home}" font-weight="700" paint-order="stroke" ` +
              `stroke="#fff" stroke-width="${(zs * LABEL_HALO).toFixed(2)}">${esc(z.label)}</text>`;
    }
    return `<polygon points="${pts}" fill="rgba(15,90,143,0.14)" ` +
           `stroke="rgba(15,90,143,0.45)" stroke-width="0.35" stroke-dasharray="1.6 1.2"/>` + label;
  }).join('\n    ');

  if (labels) {
    // ⚠️ NOT EVERY ANCHOR IS WORTH A LABEL, AND THREE OF THEM WERE ACTIVELY IN THE WAY.
    // `net-front` 84, `goalmouth` 85 and `crease` 86 are three names for overlapping ice
    // within two feet of each other, and `behind-net` 94 joins them: four long words
    // fighting for the same corner of the picture, which is what made the net end
    // unreadable however the placer arranged them. The crease is kept — it is a painted
    // marking with a rule attached, not a nickname for a patch of ice — and the other
    // three are what a reader can see for themselves. `neutral-zone-mid` names nothing
    // a player is ever told. The two slot anchors become shaded regions instead.
    //
    // ⚠️ THESE ARE DISPLAY DECISIONS ONLY. Every name stays in rink.json, because the
    // keys are anchors: `point` alone is referenced in over a hundred places across
    // eleven diagram modules, and its own $comment says so. Renaming a key to change a
    // label would move geometry.
    const OMIT = new Set(['behind-net', 'net-front', 'goalmouth', 'neutral-zone-mid',
                          'high-slot', 'slot', 'centre-point']);
    const PAINTED = new Set(['crease', 'neutral-dot', 'faceoff-dot', 'centre-ice',
                             'centre-point', 'blue-line', 'goal-line']);
    const entries = [];
    const only = LCFG.only ? new Set(LCFG.only) : null;
    for (const [name, p0] of Object.entries(RINK.positions)) {
      if (name.startsWith('$') || OMIT.has(name)) continue;
      if (only && !only.has(name)) continue;
      const p = LCFG.at && LCFG.at[name] ? { ...p0, ...LCFG.at[name] } : p0;
      for (const side of (p.sided ? [1, -1] : [0])) {
        const x = p.x, y = p.sided ? p.y * side : p.y;
        if (half && x < -2) continue;
        // Plain English. The keys are hyphenated identifiers — `top-of-circle`,
        // `half-wall` — and the sided ones were rendered `point:R`, which is a
        // debug string, not a name a reader uses. Hyphens out, side spelled out
        // and put in front, where English wants it: "the left point".
        const pretty = name.replace(/-/g, ' ');
        // No marker on anything the ice already marks. PAINTED is the test, not
        // "visible": the boards, the corner and the half-wall are physical and obvious,
        // but nothing on them says WHERE along them the anchor is, so those keep a dot.
        // `top-of-circle` keeps one too — the circle is painted, the top of it is not.
        // `centre-point` is dotless because its own rink.json note is "the middle of the
        // blue line", and the blue line is paint.
        // Owner-directed placements. `dy` is mirrored for the left-hand copy so a sided
        // pair sits the same way up on both halves — the asymmetry between the two
        // neutral-dot labels was reported, and it came from the greedy placer taking a
        // different free slot on each side rather than from anything in the data.
        const HINT = {
          // Off the boards and inward, away from the faceoff circle they were crowding.
          'boards': [-21, -4],
          // Both neutral dots to the same side of their own dot.
          // ⚠️ -8.5, NOT -9, AND THE 0.5 ft IS THE WHOLE POINT. "right neutral dot" is one
          // character longer than "left neutral dot", so at -9 the right-hand box reached
          // x -0.4 against a limit of 0, was rejected, and the placer put it somewhere else.
          // THAT IS THE ASYMMETRY THE OWNER REPORTED: not a data difference, a word length.
          // ⚠️ -7, AND THE VALUE WAS ARRIVED AT BY MEASUREMENT AFTER TWO WRONG GUESSES.
          // "right neutral dot" is 22.8 ft wide against "left neutral dot"'s 21.5, so the
          // right-hand box needs its centre at x >= 12.42 to clear the centre red line's
          // own reserve where the left needs 11.75. At -9 and at -8.5 the right-hand hint
          // was rejected and the placer put that label on the FAR side of its dot, 27 ft
          // from its twin. THE REPORTED ASYMMETRY WAS A WORD LENGTH, not the data.
          // ("right-hand box" above means the LONGER label's box. Since W514 the longer
          // word, "right neutral dot", is printed on the BOTTOM (-y) dot; the x constraint
          // is the same for both dots because both sit at x 20.)
          'neutral-dot': [-7.5, -4],
          // Off its own line. The own-line exemption below is what lets `goal line` sit
          // behind the goal; without a hint it also let `blue line` sit ON the blue line.
          'blue-line': [8, -4],
          // Behind the goal, which is where a reader looks for the goal line.
          // Behind the goal, which is where a reader looks for the goal line. 2.5 not 3.5:
          // at 3.5 the label's right edge reached x 98.6 against a 98.5 limit and `inside`
          // rejected it silently — the hint mechanism refusing a bad placement, as intended.
          'goal-line': [2.5, -9],
        }[name];
        const H = LCFG.hints && name in LCFG.hints ? LCFG.hints[name] : HINT;
        const hint = H && (Array.isArray(H) ? (p.sided ? [H[0], H[1] * side] : H)
                                            : H[side > 0 ? 'left' : 'right']);
        // ⚠️ SIDES ARE NAMED IN THE ATTACKING FRAME, AND THAT IS THE MIRROR OF THE KEY
        // (owner decision, 20 Nov 2026, plan row W514). The renderer's +x is toward the
        // attacking end, so a player skating toward the net at the right has the TOP of
        // the picture (+y) on their LEFT — and the corpus prose names sides that way
        // ("the left point" is the top one). This printed `side > 0 ? 'right'` for years,
        // which put "right point / right half wall / right corner" across the TOP of
        // `rink-map-end-zone`, the map getting_started.md tells beginners to "take the
        // names from". The anchor KEYS are not renamed (`point:right` is still +y — see the
        // header and rink.json's positions $comment); only the printed word follows the
        // attacker. `labels` is used by the two end-zone maps only (W643); check before adding a
        // labelled map drawn in a different frame.
        const sideWord = side > 0 ? 'left' : 'right';
        const sideOn = LCFG.sideWords !== false && !(LCFG.plain && LCFG.plain.includes(name));
        entries.push({ name, text: p.sided && sideOn ? `${sideWord} ${pretty}` : pretty,
                       x, y, dot: !PAINTED.has(name) && !(LCFG.dotless && LCFG.dotless.includes(name)), hint,
                       ...(LFLOOR && LCFG.wrap && LCFG.wrap.includes(name) ? { wrap: true } : {}) });
      }
    }
    const paint = [[RINK.lines.centre_line_x, 'centre-ice'],
                   [RINK.lines.blue_line_x, 'blue-line'], [-RINK.lines.blue_line_x, 'blue-line'],
                   [RINK.lines.goal_line_x, 'goal-line'], [-RINK.lines.goal_line_x, 'goal-line']]
      .filter(([x]) => !half || x >= -2)
      // ⚠️ w 1, THE TRUE WIDTH OF THE PAINT, NOT 2. The collision test compares the sum of
      // half-widths, so a 2 ft reserve demanded the label's EDGE stay half a foot clear of
      // the line's edge — half a foot of air nobody asked for, on a sheet where it matters.
      // Between the centre red line and the blue line there are 25 ft; "right neutral dot"
      // is 22.85 ft wide. At w 2 the legal window for its centre was 0.15 ft wide and the
      // label was exiled to the far side of its own dot, 27 ft from its twin. At w 1 the
      // window is 1.14 ft. The label still may not touch paint — that is what the box
      // width already guarantees — it simply need not hover half a foot off it.
      .map(([x, owner]) => ({ x, y: 0, w: 1, h: RINK.sheet.width, owner }));
    overlay = placeLabels(entries,
      { size: LSIZE, dot: 0.8, half, reserve: [...paint, ...zoneReserve], leaderMin: 2.5,
        noCrossLeaders: true, ...(LFLOOR ? { wrap: true } : {}),
        // Reports a declined anchor hint (built-in HINT or `labels.hints`); see placeLabels.
        onHintRefused: opts.onHintRefused ? (r) => opts.onHintRefused(ns, r) : null }).join('\n    ');
  }

  // Everything inside the ice is clipped to the boards, so a goal line drawn the
  // full width of the sheet stops where the corner curves in rather than running
  // out over the dasher. Computing each line's extent by hand would put the corner
  // radius in two places; this keeps it in one.
  const clip =
    `<clipPath id="ice-${ns}"><rect x="${-S.length / 2}" y="${py(S.width / 2)}" ` +
    `width="${S.length}" height="${S.width}" rx="${S.corner_radius}"/></clipPath>`;

  // THE ACCESSIBLE NAME. Same contract as `playSvg`'s `a11y` branch below, and it
  // exists for the same reason: `role="img"` with neither <title> nor <desc> tells a
  // screen reader to announce an image and then gives it nothing to announce.
  //
  // ⚠️ HISTORY: until 21 October 2026 the site emitted `<figcaption aria-hidden="true">`,
  // so a missing <title> here did not degrade to the caption — it deleted it. The two
  // bare rink maps shipped that way. The figcaption is now exposed (see shortTitle()),
  // but an image with role="img" and no name is still announced as an unlabelled
  // graphic, so the name still matters.
  //
  // `id` falls back to `ns`, which build-diagrams.mjs sets to the diagram id: the build
  // passes neither `id` nor `title` to this function, and without the fallback a rink
  // map whose first caption sentence runs over 120 characters got NO <title> at all
  // (rink-map-end-zone did). A spec's explicit `title` reaches here only if the caller
  // passes it as `opts.title`.
  //
  // `playSvg` injects its own pair after calling this, and never passes a caption, so
  // shortTitle() returns '' on that path and a play diagram never gets two titles.
  const _t = shortTitle({ title: opts.title, id: opts.id || (opts.ns !== 'r' ? opts.ns : undefined),
                          caption, describe });
  const _d = longDesc({ caption, describe });
  const a11y =
    (_t ? `<title>${esc(_t)}</title>` : '') +
    (_d ? `<desc>${esc(_d)}</desc>` : '');

  return hideLabels(`<svg ${LFLOOR ? 'data-label-floor="" ' : ''}xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${width}" height="${height}"
     font-family="-apple-system, Helvetica Neue, Arial, sans-serif" role="img">
    ${a11y}<defs>${clip}</defs>
    ${boards}
    <g clip-path="url(#ice-${ns})">
    ${centreLine}
    ${blueLines}
    ${centreCircle}
    ${neutralDots}
    ${endZone(1)}
    ${endZone(-1)}
    ${zoneOut}
    </g>
    ${overlay}
    ${footer}
</svg>`);
}

/**
 * Drill notation, from a published symbol key.
 *
 * SOURCES. There are two published keys and **they do not agree**. Both were
 * fetched and read; neither may be quoted from memory.
 *
 * (A) MOST OF THE LINE SYMBOLS COME FROM HERE — "International Drill Symbols", a one-page
 *     handout from Hockey Eastern Ontario's NCCP Development 1 coaching clinic.
 *       https://www.hockeyeasternontario.ca/media/ns2jrj0c/dev1_international_drill_symbols.pdf
 *       sha256 d0cfeca183c37dfcf34708a983bd0cb2b13cacff118656720bc41b817f5e49e7
 *       309,926 bytes, one page, retrieved 2026-07-30.
 *     The rendered page carries no logo, credit or date — but the *file* does:
 *     /Author (Brian Gillam), /CreationDate 2015-05-21, /Creator Microsoft Word
 *     2010. The title is live text typed in Word; the key beneath it is a single
 *     pasted, uncredited, cropped scan. Its origin is not recoverable.
 *
 * (B) THE PLAYER-GLYPH AXIS COMES FROM HERE, and it is the genuine
 *     "International Symbols" — IIHF Coach Development Program,
 *     Level I, Tactical (2002), section 21.1, IIHF-logo'd.
 *       https://www.hockeyeasternontario.ca/media/n4pf15hp/iihf_coachdev_off_tactics.pdf
 *       sha256 9b195d0325f74ccc2601b20ef009c77e44abd19c70dd09980babed21f5edbe01
 *       750,071 bytes, retrieved 2026-07-30.
 *
 * NEITHER KEY IS "THE BASE", and saying so in either direction is false.
 * DO NOT SUMMARISE THE SPLIT AS A COUNT — the legend's row list is edited, and a
 * count goes stale silently while a name does not. Read the rows in `legendSvg`.
 * `stop` takes **(B)'s** name — its legend row reads "Sudden stop", which is §21.1's
 * term — for a glyph **(A)** calls "Stopping"; the mark itself is the same in both,
 * and only the name diverges. `pressure` is a symbol only (A) publishes, and this
 * file no longer draws (A)'s one-bar version of it or gives it a legend row: a
 * pressure route ends in the same two bars as a sudden stop and is told apart by
 * where it finishes. `crossovers` is this corpus's adaptation of (A)'s glyph.
 * ⚠️ THIS SENTENCE WAS TRUE AT THE COMMIT BEFORE THIS ONE AND IS THE FIFTH
 * HALF-APPLIED REPAIR IN IT. It read "Five of the eight line symbols are common to
 * both. `stop` takes (A)'s name for a glyph (B) names differently." The legend went
 * from eight rows to twelve, backward skating was pulled out of the agreed set, and
 * the `stop` row was relabelled from (A)'s "Stopping" to (B)'s "Sudden stop" — so the
 * count was wrong twice over and the attribution was exactly REVERSED, in the file
 * `.claude/agents/diagram-reviewer.md` calls "the authority". THE PLAYER AXIS IS (A)'s — shape is the
 * position, per (A)'s `● ○ Forward / Player` and `▲ △ Defender / Player` rows.
 * ⚠️ This sentence read "The player axis is (B)'s" while the file rendered (A)'s, and
 * it is the SIXTH stale axis comment found here. An earlier version
 * of this header said (A) was what the file renders, and the reader-facing prose
 * said the base was (B); both were written honestly and both were wrong, which is
 * why the split is now enumerated symbol by symbol rather than summarised.
 *
 * DO NOT CALL THIS CORPUS'S NOTATION "INTERNATIONAL" IN READER-FACING TEXT.
 * A body of that name publishes a key of that name, and this is not it. (A)'s
 * title appears to be one coach's echo of (B)'s section heading, typed over a
 * scan of something else. The phrase "International Drill Symbols" has no
 * independent web footprint.
 *
 * WHERE (A) AND (B) DIVERGE — and the divergences land on the dangerous ones:
 *
 *   circle vs triangle   (B) encodes TEAM: circle offensive, triangle defensive.
 *                        (A) encodes POSITION: circle forward, triangle defender.
 *                        A reader trained on (B) reads every one of this corpus's
 *                        defencemen as "the defending team". This is the single
 *                        largest divergence and it is not cosmetic.
 *   line + two bars      (A) "Stopping".  (B) "SUDDEN STOP".  (B)'s STOP is `//`.
 *   line + one bar       (A) "Checking pressure". (B) HAS NO SUCH SYMBOL — and
 *                        the glyph is the left half of (B)'s SUDDEN STOP.
 *                        (B) gives BLOCKING (SCREENING) = line ending in `(` and
 *                        BODY CHECK = line ending in an S — one lobe bulging
 *                        forward, the next back, meeting on the line's end.
 *                        ⚠️ This line said BODY CHECK was `)`, the mirror of the
 *                        screen. It is not, and the file drew the mirror for two
 *                        revisions on the strength of this sentence. Traced off
 *                        page 32 at 1200 dpi: the screen is ONE arc, the check is
 *                        TWO opposed ones. Guessing symmetry is how three of the
 *                        four earlier attempts at this glyph went wrong.
 *   crossovers           (A) "Lateral crossovers", a bare picket of vertical bars.
 *                        (B) "BACKWARD CROSSOVER", a sawtooth zigzag.
 *
 * THEY AGREE ON: forward skating; skate-and-stickhandle (which (A) calls "skating
 * with control of the puck"); shoot; pass; pylon = X; and the drop pass. Those are
 * the symbols this file leans on hardest, which is the only reason the two keys can
 * be combined at all without a reader meeting two contradictory meanings for one
 * glyph.
 * ⚠️ NOT backward skating — (A) draws a tight wave, (B) a row of separate flattened
 * arches, and this line used to claim they agreed. That claim and the reason this
 * file now draws arches cannot both be true.
 * ⚠️ A previous edit spliced that warning INTO the middle of the list above, which
 * left `(= "skating with control of the puck")` dangling with no clause to attach to
 * and made the list unreadable. The warning now follows the list instead of
 * interrupting it.
 * ⚠️ NOTE A DISCREPANCY, unresolved: counting line symbols only, this list makes FIVE
 * shared — forward skating, skate-and-stickhandle, shoot, pass, drop pass — while
 * `reading_ice_hockey_diagrams.md` tells the reader "Four line symbols", omitting the
 * drop pass. One of the two is wrong and neither has been checked against a rendered
 * page for this purpose. Do not "fix" either by copying the other.
 *
 * CORPUS ADAPTATIONS — things this file draws that NEITHER key sanctions. They
 * are conventions, not transcriptions, and must be labelled as such wherever the
 * notation is explained to a reader:
 *   - fill for team: **OPEN own, SOLID opposition**. (A) prints a solid and an open
 *     variant of each player row without saying what the pair means, and has no
 *     opposition symbol at all, so both the reading and its direction are this
 *     corpus's. ⚠️ This line read "filled own, open opposition" — inverted, and the
 *     SEVENTH stale axis comment in this file. The code is the authority:
 *     `const fill = opp ? ink : '#fff'`, so the opposition takes the ink.
 *   - THE PUCK ITSELF. A small solid dot, `r = 1.1`, drawn by most specs — count them
 *     with the renderer's own guard (`DIAGRAMS.filter(d => d.puck).length`) rather than
 *     trusting a number here, because a number here goes stale. NEITHER key
 *     publishes a single-puck mark: (A) has only "Cluster of pucks", a scatter of dots,
 *     and (B) has none at all. It is a third the diameter of a player glyph and the same
 *     ink as the drop-puck marker, so it must stay small enough not to read as either.
 *     ⚠️ This was absent from this list, from the legend and from every reader-facing
 *     layer while the great majority of the diagrams drew it — the style guide's own test is "if a diagram uses
 *     a symbol, the key must define it", and for the puck no key did and neither did we.
 *   - `droppuck` drawn as a PLAIN line with the tick-and-dot and an arrowhead. BOTH
 *     keys begin the mark with a WAVE — the carrier skating with the puck up to the
 *     point of the drop, which is the part that says whose puck it was — and this file
 *     draws the drop without the carry. (A)'s row is transcribed above as "wave, a
 *     marker, then a straight line and arrowhead"; `droppuck` is `line: 'plain'`.
 *     ⚠️ This entry was MISSING, and its absence is why `reading_ice_hockey_diagrams.md`
 *     said four line symbols are shared rather than five: listing the drop pass among
 *     the agreed marks would have obliged the document to add that this file does not
 *     draw the agreed version. The missing adaptation and the miscount are one defect.
 *   - `pressure` drawn as TWO bars. (A)'s checking-pressure mark is one bar and (B) has
 *     no pressure symbol at all, so a pressure route here shares the sudden-stop mark
 *     and is told apart by where it finishes. Disclosed to the reader in
 *     "Reading the diagrams"; listed here because this is the list that governs.
 *   - `crossovers` drawn as bars ON a line WITH an arrowhead. (A)'s glyph is a
 *     free-standing picket with no line through it and no arrowhead. A picket
 *     with no direction is useless in a play diagram, so this file adds both —
 *     but that is an invention, and it was previously recorded as a transcription.
 *
 * WHAT STOOD HERE BEFORE WAS WRONG, and wrong in the way this project's whole
 * process exists to catch: it was written from memory, labelled honestly as
 * unverified ("nothing here has been verified against a governing body's published
 * symbol key"), and then used anyway. Three of the five symbols meant something
 * else in the published key, and two of the collisions invert a diagram's meaning:
 *
 *   was: carry = solid line with cross-ticks   key: cross-ticks are LATERAL CROSSOVERS
 *   was: shot  = solid line ending in a bar    key: a bar-ended line is CHECKING PRESSURE
 *   was: backward = dotted line                key: backward skating is a tight wave
 *   was: opposition = X                        key: X is a PYLON
 *
 * A forecheck diagram drawn in the old notation showed a shot where it meant
 * pressure, and marked every opponent as a traffic cone.
 *
 * The key, as published:
 *
 *   (the ten line symbols as (A) draws them. Which are identical in (B) is
 *    enumerated under WHERE (A) AND (B) DIVERGE below — do not restate it as a
 *    count here, because that is what went stale.)
 *
 *   Coach                              circled C
 *   Goaltender                         G
 *   Forward / Player                   circle, filled or open
 *   Defender / Player                  triangle, filled or open
 *   Position at end of the repetition  same shape, dashed outline
 *   Pylon                              X
 *   Cluster of pucks                   a scatter of dots
 *
 *   Forward skating                    straight line, arrowhead
 *   Backward skating                   tight wave
 *   Lateral crossovers                 a row of short bars across the line
 *   Pivoting                           tight wave ending in a hook, arrowhead reversed
 *   Skating with control of the puck   long, smooth wave, arrowhead
 *   Passing                            dashed line, arrowhead
 *   Shooting                           double line, single arrowhead
 *   Stopping                           straight line ending in two short bars
 *   Drop pass                          wave, a marker, then a straight line and arrowhead
 *   Checking pressure                  straight line ending in one bar
 *
 * PLAYERS — **shape is the POSITION, fill is the TEAM.** Read literally off key (A),
 * "International Drill Symbols", now on disk at `sources/heo_intl_drill_symbols.pdf`:
 *
 *     ● ○   Forward / Player          ▲ △   Defender / Player
 *     G     Goaltender (a bare letter, no enclosing shape)     X   Pylon
 *
 * This corpus assigns the pair: **own team OPEN, opposition SOLID**, monochrome, so
 * the encoding survives greyscale print, photocopying and colour blindness. The key
 * itself shows both variants of each row and does not say which team is which.
 *
 * ⚠️ THIS BLOCK HAS NOW BEEN WRONG THREE TIMES, AND THE LAST TWO WERE THE SAME AXIS
 * FLIPPED BACK AND FORTH. It once said shape carried own-team-versus-opposition
 * (wrong). It was then changed to shape-carries-POSSESSION on a reading of IIHF 21.1
 * — whose columns genuinely do read `TEAMS / OFFENSIVE / DEFENSIVE`, with the
 * position carried by a NUMERAL, 1 goaltender through 6 left wing. **That reading of
 * 21.1 is correct. It is also the only one of four published keys that works that
 * way**, and it produced the defect that exposed it: a player's shape changed
 * between diagrams, so a winger was a circle on the breakout and a triangle on the
 * forecheck. Shape follows the player now, not the situation.
 *
 * **Do not take any third-hand description of this on trust, this one included.**
 * Both keys are on disk and BOTH ARE IMAGE-ONLY — `pdftotext` on the HEO sheet
 * returns its title and nothing else, and the IIHF .txt loses every glyph. Render
 * the page. That is how three glyphs stayed wrong through every check ever run.
 *
 * Before you edit a spec: **`pos` DECIDES THE SHAPE.** `'F'` draws a circle, `'D'` a
 * triangle, `'G'` a bare letter and `'pylon'` an X. A comment in a diagram module
 * justifying a `pos: 'D'` as "a triangle, because he's a D" is CORRECT.
 * ⚠️ This paragraph said the exact opposite — "`pos` is inert except for `'pylon'`;
 * shape follows possession, never position" — for as long as the possession axis
 * lasted, and it survived the reversal because it sits twenty lines below the block
 * that describes the axis and reads as a separate instruction. An editor going
 * top-to-bottom met the correct paragraph first and this one last.
 *
 * Implemented below: skate, carry, pass, shot, backward, backxover, stop, stopmark,
 * suddenstop, pivot, droppuck, bodycheck, blocking, pressure, crossovers — the whole
 * of (B)'s line key plus (A)'s lateral crossovers. Add anything further from the
 * rendered page, not from memory and not from this comment.
 */

// Stroke weight as a fraction of arch HEIGHT for the backward-skating glyph. Shared by
// the legend and the diagrams, which render at different scales and so cannot share an
// absolute stroke width — only a proportion. Page 32 measures 0.18; 0.26 is the lightest
// that still renders at diagram scale on a full-rink picture.
const ARCH_WEIGHT = 0.26;

const NOTATION = {
  skate:      { line: 'plain', end: 'arrow' },
  // lambda short enough that a route shows several humps: at 9.0 a legend-length
  // sample showed one, and one hump does not read as a wave.
  carry:      { line: 'wave',  end: 'arrow', lambda: 5.0, amp: 1.05 },
  pass:       { line: 'plain', end: 'arrow', dash: '2.4 1.8' },
  shot:       { line: 'double', end: 'arrow' },
  // Backward skating is a run of separate C-CUTS in the key — see archPath. Not a
  // wave (that is skate-and-stickhandle) and not a connected coil.
  // No arrowhead: §21.1 draws both backward marks as a bare run of the pattern.
  // ⚠️ `stroke` is derived, not chosen, and it exists for this glyph alone. Whether the
  // overlapping arches stay open depends on stroke weight relative to arch HEIGHT:
  //     page 32   14px / 77px = 0.18
  //     legend    1.45 / 5.2  = 0.28   (the legend was already thinning its own stroke)
  //     diagrams  0.70 / 1.0  = 0.70   <- 4x the page, so every arch closed into a ring
  // Round 34 recorded "the stroke was too heavy for the arch radius, closing the
  // overlaps into a blob" as FIXED. **It was fixed on the legend side only**, so the key
  // showed open scallops while all eleven diagram routes drew a chain of near-closed
  // rings — the legend and the diagrams disagreeing about one symbol, which is the
  // defect this workstream exists to remove.
  // The fix is ONE ratio used by both, because the legend and a diagram render at
  // different scales and so cannot share an absolute width — only a proportion.
  backward:   { line: 'loops', end: 'none', lambda: 1.75, amp: 1.0, stroke: 1.0 * ARCH_WEIGHT },
  // The key's BACKWARD CROSSOVER: a zigzag, and a symbol this corpus never had.
  backxover:  { line: 'zigzag', end: 'none', lambda: 2.6, amp: 1.15 },
  stop:       { line: 'plain', end: 'bars2' },
  // `pressure` was a bar-ended line taken from the Hockey Eastern Ontario handout,
  // where it means "checking pressure". IIHF 21.1 has no pressure symbol — and a
  // bar-ended line IS its SUDDEN STOP, so the old glyph read as a player stopping
  // where the diagram meant a player closing. None of its twelve uses carries a
  // label, so the glyph was the only signal and the misread was unguarded.
  //
  // It is now forward skating, which is what the player is actually doing; the
  // destination and the caption carry the intent. The body-check hook was the other
  // candidate and is *wrong*, not merely imprecise: pressure and angling are legal
  // in every division, a body check is not, and eleven of the twelve uses are
  // penalty-kill or forecheck routes that a non-check reader also has to read.
  // TERMINATING, and that is the load-bearing part: a bar says arrive and contain,
  // an arrowhead says keep going through. The rule that follows from it is stated
  // normatively at THE ARRIVAL INVARIANT below and enforced by
  // `site/scripts/check-arrivals.mjs`; do not restate it, point at it.
  // ⚠️ This comment used to say "this file states that rule itself". It did not. All
  // four mentions of the invariant in this file were back-references to a rule no
  // file stated, and nothing enforced it — `check_geometry.py` reads `rink.json` and
  // never opens a spec. Retargeting this glyph to forward skating pointed nine
  // routes' arrowheads at a player, five of them within 2 ft, which is how the gap
  // was found rather than by anything catching it.
  // Two bars terminating a line is IIHF 21.1's SUDDEN STOP, which is a mark the key
  // actually contains and which means arrive-and-stop rather than continue-through.
  pressure:   { line: 'plain', end: 'bars2' },
  // The key's own symbols for the three things a bar-, hook- or curve-ended line
  // means there. None is used by a diagram yet; they are here so that the next
  // diagram that needs one takes it from the key rather than inventing it.
  // §21.1's SUDDEN STOP is a line ending in TWO perpendicular bars — read off the
  // rendered page at 1200 dpi, not off the extracted text, which loses every glyph.
  // A ONE-bar terminal is the Hockey Eastern Ontario checking-pressure mark and is
  // in no IIHF symbol, so it is not offered here at all.
  suddenstop: { line: 'plain', end: 'bars2' },
  bodycheck:  { line: 'plain', end: 'hook' },
  blocking:   { line: 'plain', end: 'curve' },
  // §21.1's STOP is a bare pair of slashes with NO line — a different mark from
  // SUDDEN STOP, which is the line ending in two bars above. The corpus had only
  // the second and called it "stopping", which is the Hockey Eastern Ontario name.
  stopmark:   { line: 'none',  end: 'slashes' },
  // PIVOT: a curve that turns back on itself, arrowhead reversed.
  pivot:      { line: 'pivot', end: 'arrow' },
  // DROPPING THE PUCK: a route with a tick partway along, then on to an arrowhead.
  droppuck:   { line: 'plain', end: 'arrow', dropTick: true },
  crossovers: { line: 'plain', end: 'arrow', bars: true },
};

/**
 * An arrowhead drawn in rink coordinates, pointing along (ux, uy).
 *
 * Sized to match the `ah` marker so hand-drawn and marker-drawn heads are the same
 * arrow: markerUnits defaults to strokeWidth, so markerWidth 4.5 at stroke 0.7 is
 * 3.15 user units long.
 */
function arrowHead(x, y, ux, uy, L = 3.15, W = 1.5) {
  const bx = x - ux * L, by = y - uy * L;
  return `<path d="M ${x.toFixed(2)} ${py(y).toFixed(2)} ` +
    `L ${(bx - uy * W).toFixed(2)} ${py(by + ux * W).toFixed(2)} ` +
    `L ${(bx + uy * W).toFixed(2)} ${py(by - ux * W).toFixed(2)} Z" fill="${PALETTE.boards}"/>`;
}

/**
 * A quadratic Bézier redrawn as a wave running along it.
 *
 * The key draws "skating with control of the puck" and "backward skating" as waves
 * that differ only in wavelength, so both come from here with different lambda.
 * Amplitude tapers to nothing at each end, so the route starts cleanly on the
 * player and finishes straight enough for the arrowhead to point where it means to.
 */
function wavePath(f, t, bow, lambda, amp, flat) {
  const dx = t.x - f.x, dy = t.y - f.y, len = Math.hypot(dx, dy) || 1;
  const mx = (f.x + t.x) / 2 + (-dy / len) * bow;
  const my = (f.y + t.y) / 2 + (dx / len) * bow;
  const at = (k) => ({
    x: (1 - k) ** 2 * f.x + 2 * (1 - k) * k * mx + k * k * t.x,
    y: (1 - k) ** 2 * f.y + 2 * (1 - k) * k * my + k * k * t.y,
  });
  const N = Math.max(40, Math.round(len * 6));
  const pts = [];
  let prev = at(0), s = 0;
  for (let i = 0; i <= N; i++) {
    const c = at(i / N);
    s += Math.hypot(c.x - prev.x, c.y - prev.y);
    prev = c;
    pts.push({ k: i / N, c, s });
  }
  const total = s || 1;
  const out = pts.map(({ k, c, s: sl }) => {
    const a = at(Math.max(0, k - 0.01)), b = at(Math.min(1, k + 0.01));
    const tl = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const nx = -(b.y - a.y) / tl, ny = (b.x - a.x) / tl;
    // Zero for the last TAIL feet, not merely approaching zero: the arrowhead has
    // to sit on a straight run of line, or it meets the wave at an angle.
    // Taper is a FRACTION of the route, not an absolute distance. Fixed distances
    // ate almost all of a short route: on the legend's 10 ft sample the pattern
    // survived only in the first third and the reader learned the wrong glyph from
    // the one picture that defines it.
    const TAIL = Math.min(2.6, total * 0.16);
    // In flat mode the leading ramp is dropped (the key draws uniform amplitude) but a
    // short trailing run is kept: without it the arrowhead lands on the last crest and
    // reads as a malformed head rather than a head on a line.
    const taper = flat
      // Only a token straight run. The head now begins where the route ends, so it can
      // no longer land on curvature — and on page 32 the head's base sits directly on
      // the wave's descending limb with NO straight line between them (base x=926, last
      // wave pixel x=925). An earlier revision pushed this to 30% chasing a complaint
      // about the tip, which moved the glyph further from the key AND did not fix it.
      ? Math.max(0, Math.min(1, (total - sl - total * 0.12) / (total * 0.08)))
      : Math.max(0, Math.min(1, sl / (total * 0.10 + 0.3), (total - sl - TAIL) / (total * 0.10 + 0.4)));
    const off = amp * taper * Math.sin((sl / lambda) * 2 * Math.PI);
    return `${(c.x + nx * off).toFixed(2)} ${py(c.y + ny * off).toFixed(2)}`;
  });
  return 'M ' + out.join(' L ');
}

/**
 * A row of overlapping arches along the route — IIHF 21.1 "BACKWARD SKATING".
 *
 * NOT a wave, NOT a coil, and NOT a row of sideways C's. Read off the published page:
 * the mark is a run of **semicircular arches standing on the line**, each starting
 * before the last has finished, so they cross near the baseline and read as a chain.
 *
 * This glyph has now been wrong four times in this file — a tight wave (which is the
 * key's SKATE AND STICKHANDLE, so an IIHF-trained reader took every backward route for
 * a puck carrier), a prolate cycloid, sideways C-cuts, and sparse C-cuts. Each was
 * closer than the last and none was the mark. **If you change it, compare it against
 * `sources/iihf_coachdev_off_tactics.pdf` page 32 rendered at 600 dpi or better — the
 * extracted .txt contains none of the glyphs, only their names.**
 *
 * Each arch is its own subpath so the run never becomes one continuous curve, and the
 * pitch is deliberately shorter than the arch width so consecutive arches overlap.
 */
// Each arch sweeps PAST a semicircle, so its legs turn inward and dip below the line;
// adjacent legs then cross low, near the baseline, which is what the key shows. True
// semicircles overlapped by a quarter put the crossings high and made spikes between
// the arches instead of scallops.
// The key's humps are WIDER THAN TALL — a flattened arch, not a circular one. Drawn as
// an elliptical half-arc: rx is the half-span, ry the height. Circular arcs at this size
// came out either as spikes (semicircles overlapped a quarter) or as near-closed rings
// (a 232-degree sweep). The ellipse gives steep legs that cross cleanly near the line.
const ARCH_ASPECT = 1.30;    // rx / ry
const ARCH_PITCH  = 0.70;    // pitch as a fraction of span; < 1 makes the legs cross

function archPath(f, t, bow, lambda, amp, flat) {
  const dx = t.x - f.x, dy = t.y - f.y, len = Math.hypot(dx, dy) || 1;
  const mx = (f.x + t.x) / 2 + (-dy / len) * bow;
  const my = (f.y + t.y) / 2 + (dx / len) * bow;
  const at = (k) => ({
    x: (1 - k) ** 2 * f.x + 2 * (1 - k) * k * mx + k * k * t.x,
    y: (1 - k) ** 2 * f.y + 2 * (1 - k) * k * my + k * k * t.y,
  });
  const N = 320, pts = [];
  let prev = at(0), acc = 0;
  for (let i = 0; i <= N; i++) {
    const c = at(i / N);
    acc += Math.hypot(c.x - prev.x, c.y - prev.y);
    prev = c;
    pts.push({ c, s: acc });
  }
  const total = acc || 1;
  const atS = (target) => {
    for (let i = 1; i < pts.length; i++) if (pts[i].s >= target) return pts[i].c;
    return pts[pts.length - 1].c;
  };
  const ry = amp, rx = amp * ARCH_ASPECT;
  const width = rx * 2;                // span of one flattened arch
  const pitch = width * ARCH_PITCH;    // overlap, so consecutive legs cross
  const inset = flat ? 0 : Math.min(0.8, total * 0.05);
  const usable = total - inset * 2;
  const n = Math.max(2, Math.round((usable - width) / pitch) + 1);
  const out = [];
  for (let i = 0; i < n; i++) {
    const s0 = inset + i * pitch;
    const s1 = Math.min(total - inset, s0 + width);
    const a = atS(s0), b = atS(s1);
    // Feet a touch below the route, so adjacent legs cross under the line rather than
    // meeting on it — that dip is what makes the run read as a chain and not as humps.
    // ⚠️ This was gated on `flat`, so the LEGEND's arches dipped and the DIAGRAMS' sat
    // on the line: the same symbol drawn two ways by one function. Ungated.
    const dip = ry * 0.22;
    // Consecutive humps face OPPOSITE ways: a backward skater cuts a C on one edge and
    // then the other, and the key draws it that way — which is what makes the run
    // interlock instead of repeating. Alternating the sweep flag flips the bulge.
    // (Two comments here used to say the opposite — that every hump sits the same side
    // on sweep flag 1, and that the large-arc flag is 1. The code alternates the sweep
    // and emits a large-arc flag of 0. Page 32 alternates too: four arcs below the line
    // and three above, offset by half a period.)
    const sweep = i % 2 === 0 ? 1 : 0;
    out.push(`M ${a.x.toFixed(2)} ${py(a.y - dip).toFixed(2)} ` +
             `A ${rx.toFixed(2)} ${ry.toFixed(2)} 0 0 ${sweep} ${b.x.toFixed(2)} ${py(b.y - dip).toFixed(2)}`);
  }
  return out.join(' ');
}

/**
 * A sharp zigzag along the route — IIHF 21.1 "BACKWARD CROSSOVER".
 *
 * A separate symbol in the key, and one this corpus never had: `crossovers` was an
 * adaptation of the HEO handout's cross-tick glyph, which the key uses for something
 * else. A triangle wave rather than a sine, so it cannot be mistaken at render size
 * for either the smooth wave or the loops.
 */
function zigzagPath(f, t, bow, lambda, amp, flat) {
  const dx = t.x - f.x, dy = t.y - f.y, len = Math.hypot(dx, dy) || 1;
  const mx = (f.x + t.x) / 2 + (-dy / len) * bow;
  const my = (f.y + t.y) / 2 + (dx / len) * bow;
  const at = (k) => ({
    x: (1 - k) ** 2 * f.x + 2 * (1 - k) * k * mx + k * k * t.x,
    y: (1 - k) ** 2 * f.y + 2 * (1 - k) * k * my + k * k * t.y,
  });
  const N = Math.max(60, Math.round(len * 10));
  const pts = [];
  let prev = at(0), s = 0;
  for (let i = 0; i <= N; i++) {
    const c = at(i / N);
    s += Math.hypot(c.x - prev.x, c.y - prev.y);
    prev = c;
    pts.push({ k: i / N, c, s });
  }
  const total = s || 1;
  // triangle wave in [-1,1] with period lambda
  const tri = (u) => { const x = ((u % 1) + 1) % 1; return x < 0.5 ? 4 * x - 1 : 3 - 4 * x; };
  const out = pts.map(({ k, c, s: sl }) => {
    const a = at(Math.max(0, k - 0.01)), b = at(Math.min(1, k + 0.01));
    const tl = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const nx = -(b.y - a.y) / tl, ny = (b.x - a.x) / tl;
    const TAIL = Math.min(1.2, total * 0.07);
    const taper = flat ? 1 : Math.max(0, Math.min(1, sl / (total * 0.07 + 0.3), (total - sl - TAIL) / (total * 0.07 + 0.3)));
    const off = amp * taper * tri(sl / lambda);
    return `${(c.x + nx * off).toFixed(2)} ${py(c.y + ny * off).toFixed(2)}`;
  });
  return 'M ' + out.join(' L ');
}

/**
 * A row of short bars across the line — the key's "lateral crossovers".
 *
 * Spaced by distance rather than by count, so a short crossover run and a long one
 * carry the same pitch; a notation whose pitch varies with route length is not a
 * notation. Bars follow the drawn quadratic, not the chord — on a bowed route the
 * chord version drew them beside the line instead of across it.
 *
 * This renderer was originally "cross-ticks meaning skating with the puck", which
 * is not what the key says a row of bars means. The drawing was fine; the meaning
 * attached to it was invented.
 */
function ticks(f, t, bow = 0) {
  const dx = t.x - f.x, dy = t.y - f.y;
  const len = Math.hypot(dx, dy) || 1;
  const mx = (f.x + t.x) / 2 + (-dy / len) * bow;
  const my = (f.y + t.y) / 2 + (dx / len) * bow;
  // Quadratic Bézier through the same control point playSvg draws with.
  const at = (k) => ({
    x: (1 - k) ** 2 * f.x + 2 * (1 - k) * k * mx + k * k * t.x,
    y: (1 - k) ** 2 * f.y + 2 * (1 - k) * k * my + k * k * t.y,
  });
  // Minimum FOUR bars, not two. At two this glyph is a line with two crossbars, which
  // is exactly IIHF 21.1's SUDDEN STOP — and both of the corpus's crossover routes are
  // short enough to hit the old minimum, so the only lateral-crossover pictures in the
  // corpus were drawing a different key's symbol. A picket reads as a picket.
  const n = Math.max(4, Math.min(8, Math.round(len / 4)));
  const out = [];
  for (let i = 1; i <= n; i++) {
    const k = i / (n + 1);
    const c = at(k), a = at(Math.max(0, k - 0.02)), b = at(Math.min(1, k + 0.02));
    const tx = b.x - a.x, ty = b.y - a.y, tl = Math.hypot(tx, ty) || 1;
    const nx = -ty / tl, ny = tx / tl;
    out.push(
      `<line x1="${(c.x + nx * 1.5).toFixed(2)}" y1="${py(c.y + ny * 1.5).toFixed(2)}" ` +
      `x2="${(c.x - nx * 1.5).toFixed(2)}" y2="${py(c.y - ny * 1.5).toFixed(2)}" ` +
      `stroke="${PALETTE.boards}" stroke-width="0.55"/>`
    );
  }
  return out.join('');
}

/**
 * Draw a play: players at named positions, routes between them in drill notation.
 *
 * A diagram source names positions in the corpus's own vocabulary —
 * `half-wall:right`, `behind-net` — never pixels and never feet. That is what makes
 * it writable by hand, reviewable as text, and unable to drift from the table.
 */
/**
 * THE ARRIVAL INVARIANT — the one normative statement. Everything else points here.
 * Enforced by `site/scripts/check-arrivals.mjs`, which imports these constants rather
 * than restating them. If this rule needs to change, change it HERE and only here.
 *
 * A route that finishes on or near an opposing player is a claim about CONTACT, not about
 * drawing. An arrowhead reads as continuing past the point the line ends at; the two-bar
 * terminal reads as arriving and stopping there. So, for a route owned by a SKATER
 * (`skate`, `carry`, `backxover` — the arrow-ended kinds; puck routes are out of scope,
 * because a shot ending at the goalie is what a shot IS):
 *
 *   (a) TANGENT — advisory. The extended terminal tangent must clear an opposing
 *       SKATER's anchor by more than ARRIVAL.glyph ft. Below that the drawn ray passes
 *       through the body.
 *   (b) ARROWHEAD — the hard rule; the build fails on it. If a route's tip finishes
 *       within ARRIVAL.noArrow ft of an opposing SKATER who lies AHEAD of the tip, it
 *       may not carry an arrowhead at all. End it in two bars, or stop it further short.
 *
 * Three scope conditions carry the correctness, and each was got wrong once:
 *
 *   AHEAD, not merely near. A backchecker's arrow pointing away from a trailing opponent
 *   is near him and not at him. The bare-distance form flagged three such routes and was
 *   wrong to — which is why the bare form is the wrong form.
 *
 *   SKATER, not goaltender, for the build failure. Every route that drives the net
 *   finishes near the goaltender by construction, so failing the build there would forbid
 *   drawing a net drive at all. He is reported as ADVISORY instead of dropped: he is the
 *   one target every book protects unconditionally (USA Hockey Rule 607 Charging (d),
 *   2025-29 — "A goalkeeper is NOT 'fair game' because they are outside the privileged area";
 *   IIHF 42.1 CHARGING carries the same RULE in different words, not the same sentence).
 *   Form (a) excludes
 *   him outright, because a directional test cannot discriminate on a player who stands
 *   where every offensive route already points.
 *
 *   ARROW-ENDED, not every route. A `pressure` route aimed at its target fails (a) by
 *   construction — that is what pressure IS — and terminating in bars is exactly what
 *   makes it safe, so applying either form to a bar-ended route would be unmeetable.
 *   ⚠️ The END MARK is safe; the LINE is not. check-arrivals now tests `pressure` routes
 *   for rule 1 as advisory form (p) — tip within ARRIVAL.noArrow of an opposing player,
 *   tangent miss <= ARRIVAL.glyph — exempting a stick-on-puck arrival (tangent within
 *   1 ft of `spec.puck`, puck ahead of the tip and nearer than the player). Promotion to
 *   a build failure is `PRESSURE_LEVEL` in check-arrivals.mjs.
 *
 * ⚠️ WHAT THESE NUMBERS ARE NOT. They are drawing conventions derived from the renderer's
 * own glyph sizes — NOT rules of hockey. 9 ft is 2.9 glyph + 3.15 arrowhead + 2.9 glyph,
 * the distance at which the DRAWING collides, not the players. The books partition the
 * circle at the target's shoulder line and a glyph has no facing, so no rulebook distance
 * translates into this test. Never render one into a body-scale phrase for a reader;
 * "within a stick's reach" was tried and was wrong.
 *
 * ⚠️ FORM (a) HAS NO BOUND ON REACH, and this is a known limit rather than an oversight.
 * A tangent is a ray and a ray crosses the rink, so (a) will meet a distant anchor that no
 * reader would ever follow the line to. The checker therefore reports how far beyond the
 * tip each near-miss falls, and a bound is deliberately NOT invented: none of the three
 * prior statements carried one, and a threshold chosen to separate the cases already known
 * would be fitted to them, not derived. That is why (a) is advisory and (b) is not.
 *
 * ⚠️ WHOSE ROUTE IT IS DECIDES WHO THE OPPONENT IS. Routes carry no team field, so the
 * checker infers the owner from the player a route starts on. Measured: all 80 arrow-ended
 * routes begin EXACTLY on an anchor (0.00 ft), and the smallest next-nearest player is
 * 5.66 ft away (`faceoff-dzone-tie-up`'s D route), comfortably outside the 2.9 ft tolerance,
 * so no route can resolve the wrong way. 22 of those 80 are skated by the OPPOSITION (every
 * rush carrier, every forecheck retrieval), and for those the players at risk are the
 * READER'S OWN. A check without this notion measures a quarter of the corpus against the
 * wrong team in both directions.
 * ⚠️ That licence first read "the next-nearest player 8.9 ft away". 8.9 is the FOURTH
 * smallest, not the smallest. The conclusion survives and the arithmetic did not — which is
 * the failure forechecking_systems.mjs names in terms: "a guard whose arithmetic does not
 * check out is worse than none: the next editor 'corrects' the drawing to match it."
 *
 * ⚠️ STATED THREE INCOMPATIBLE WAYS BEFORE THIS, and enforced by none of them: a bare
 * distance here, a two-part scoped test in forechecking_systems.mjs, and a purely
 * directional form in the reader-facing notation document. Two MORE verbatim copies were
 * found afterwards, in faceoffs.mjs and defensive_zone_coverage.mjs — so the count was six,
 * not four, and the faceoffs.mjs copy stated a stronger, unqualified form of (a). A third
 * file, defending_the_rush.mjs, had promoted a measured ANGLE to an operative criterion,
 * which this invariant disclaims outright. All now point here. `check_geometry.py` reads
 * `rink.json` against the glossary and never opens a spec.
 *
 * What enforcement found, measured on the curve actually drawn:
 *
 *   ONE hard (b) failure — `centre-backcheck-middle-lane`. The opposition middle-lane
 *   driver's arrowhead finished 8.94 ft from the reader's own centre, who lay in its forward
 *   half-plane. The spec's own comment three lines above the route forbids exactly that. Its
 *   tip is now 10.0 ft clear. (On that bearing the marks did not in fact collide — the
 *   tangent ran 71 degrees off him. It was a real threshold violation, not a picture of a
 *   check, and the spec now says so precisely.)
 *
 *   THREE goaltender advisories — `forecheck-212`, `nz-1-2-2-containment`, `entry-wide`,
 *   arrowheads finishing 7.8-8.6 ft from a goaltender. Rendered and inspected: none reads as
 *   a skater going through him. The first two finish BEHIND the goal line with the frame
 *   between tip and goalie; the third crosses the top of the crease to the far post.
 *
 *   FOUR (a) advisories: `nz-1-2-2-trap` at 0.91 ft — the tightest tangent in the corpus —
 *   and `faceoff-dzone-tie-up` ×2 at 2.32 and 2.68 ft. Plus `dz-walk-down-man` at 2.06 ft,
 *   28 ft beyond the tip, which is what an unbounded ray does.
 *
 *   THREE backchecks correctly NOT flagged (`rush-3-on-2-default`, `rush-backcheck-lanes`
 *   ×2), where the opponent trails the tip and the arrow points away from him.
 *
 * ⚠️ `faceoff-dzone-tie-up` IS NOT A DEFECT, and this record said it was. It read: "that
 * spec's comment measures its terminal clearance to the PUCK and never to the opposing
 * centre ... the author checked the constraint, against the wrong object." **The puck is the
 * right object.** Both routes are two players converging on a loose puck at a draw: the W
 * route passes 1.53 ft from the faceoff dot, the D route 0.61 ft, both stop 10 and 12.6 ft
 * short of the opposing centre, and the reader's own centre stands between the arrowheads
 * and him. It is the declared false-positive class. Telling the next editor that a correct
 * diagram was authored carelessly is the exact accident this checker's header records itself
 * nearly causing with `forecheck-212-stacked`.
 *
 * ⚠️ AND THE CHECK MEASURED THE WRONG LINE. Its first version took the terminal tangent as
 * `to - from` — the CHORD. Routes are quadratic Beziers and the tangent at k=1 is
 * `to - control`; 46 of the 80 are bowed, diverging by up to 59 degrees. The two clearances
 * this record once singled out as the tightest in the corpus, 0.54 ft in `forecheck-212` and
 * 0.83 ft in `nz-1-2-2-containment`, were artefacts: on the drawn curve they are 5.03 and
 * 3.85 ft and clear the glyph. The genuinely tightest, `nz-1-2-2-trap`, was UNDER-reported at
 * 2.02 against a true 0.91. No hard verdict changed, so this was never a safety emergency —
 * it was an evidence emergency, because those numbers had become the invariant's case
 * history. Third instrument error in three rounds; each was found by someone re-deriving the
 * measurement rather than re-reading the output.
 *
 * ⚠️ A GAP NEITHER FORM COVERS. (a) excludes the goaltender outright and (b) only fires
 * inside 9 ft, so an arrowhead stopping 9.5 ft short and pointing DEAD at a goaltender is
 * reported by nothing at all. Nothing does that today — the nearest is
 * `winger-offensive-zone-patches` at 10.05 ft with a 9.71 ft miss — but for the one target
 * the books protect unconditionally, "reported by nothing" belongs on the record.
 */
export const ARRIVAL = { glyph: 2.9, noArrow: 9.0 };
// Minimum role/zone label size, in rink feet, for a spec with `labelFloor: true`
// (see PHONE LABEL FLOOR in playSvg). 3.95 ft in a 104 ft half-sheet viewBox is ~11 px
// at a 288-291 px phone column.
export const LABEL_MIN = 3.95;

/**
 * The two arrowhead marker sizes, and how much route each one eats.
 *
 * `markerUnits` defaults to `strokeWidth`, so a marker's drawn size is
 * `markerWidth x stroke`, and `refX = 8.5` of a 0..10 viewBox puts the tip 85% of the
 * way along it. The head therefore reaches back from the tip by
 * `markerWidth * stroke * 0.85` feet — 2.68 ft at the full size on a 0.7 stroke.
 * That number is not decoration: it is subtracted from every dashed route's visible
 * run, and it is most of why two of them had no dash left to show.
 */
export const AH = { full: 4.5, short: 2.25, refFrac: 0.85 };
const headLen = (mw, stroke) => mw * stroke * AH.refFrac;

/**
 * Is (x, y) under the OPAQUE footprint of a player glyph?
 *
 * Routes are painted before players, and every glyph body is opaque — an own player is
 * `fill="#fff"`, an opponent `fill="#1b1c1e"` — over a white halo ring wider than the
 * body's own outline. So a route that starts on a player's anchor spends its first few
 * feet drawn and then buried. That is fine for a solid line and NOT fine for a dashed
 * one: see `dashoffset` in the route builder below.
 *
 * ⚠️ THESE NUMBERS ARE READ OFF THE GLYPH BRANCHES IN THIS SAME FUNCTION and must move
 * with them. They are NOT `ARRIVAL.glyph`: that is 2.9, the circle's radius, and the
 * ink actually reaches 3.875 because the halo is a 1.95-wide stroke centred on r = 2.9.
 * A brief that measured this defect used 2.9 + 0.6 = 3.5 — the 0.6 is the halo's visible
 * ring OUTSIDE the body outline, not its outer edge — and so under-counted every route.
 */
const GLYPH_INK = {
  forward: 2.9 + 1.95 / 2,        // circle r 2.9, halo stroke 1.95  -> 3.875
  triangleR: 3.6,                 // circumradius (4.5 for a two-character id: triR); halo 2.0 -> inflate by 1.0
  triangleHalo: 1.0,
};
function glyphCovers(g, x, y) {
  const dx = x - g.x, dy = y - g.y;
  // A goaltender is a bare letter and a pylon two thin strokes: neither has a halo and
  // neither fills. Treated as covering nothing, which is what they visibly do.
  if (g.pos === 'G' || g.pos === 'pylon') return false;
  if (g.pos !== 'D') return Math.hypot(dx, dy) <= GLYPH_INK.forward;
  // The triangle exactly as the D branch draws it: apex toward +y, centroid on the
  // anchor, inflated by the halo's half-stroke.
  const R = triR(g.id), hh = R * 1.5, half = R * 0.866;
  const V = [[0, R], [half, -(hh - R)], [-half, -(hh - R)]];
  let inside = true, near = Infinity;
  for (let i = 0; i < 3; i++) {
    const a = V[i], b = V[(i + 1) % 3];
    if ((b[0] - a[0]) * (dy - a[1]) - (b[1] - a[1]) * (dx - a[0]) > 0) inside = false;
    const ex = b[0] - a[0], ey = b[1] - a[1];
    const k = Math.max(0, Math.min(1, ((dx - a[0]) * ex + (dy - a[1]) * ey) / (ex * ex + ey * ey)));
    near = Math.min(near, Math.hypot(dx - (a[0] + ex * k), dy - (a[1] + ey * k)));
  }
  return inside || near <= GLYPH_INK.triangleHalo;
}

/**
 * How far a player glyph's OPAQUE BODY (fill plus outline stroke, not the white halo)
 * reaches from its anchor in direction (dx, dy), rink feet with +y up.
 *
 * This is the length of a leader line the body hides now that leaders are painted under
 * the bodies. ⚠️ Read off the glyph branches in `playSvg` and must move with them, like
 * `GLYPH_INK` above — which is the HALO's reach and is the wrong number here, because the
 * leader is painted above the halo.
 *  - forward: circle r 2.9, stroke 0.75 -> 3.275.
 *  - defence: triangle, circumradius 3.6 (4.5 for a two-character id), apex toward +y, centroid on the anchor, stroke
 *    0.8 -> ray exit + 0.4.
 *  - goaltender: a bare letter, no body. 0: the letter is painted over the leader, so the
 *    line shows through between its strokes, as it did before. Pylons carry no label.
 */
function bodyReach(pos, dx, dy, R = GLYPH_INK.triangleR) {
  if (pos === 'G' || pos === 'pylon') return 0;
  if (pos !== 'D') return 2.9 + 0.75 / 2;
  const d = Math.hypot(dx, dy);
  if (!d) return 0;
  const ux = dx / d, uy = dy / d;
  const hh = R * 1.5, half = R * 0.866;
  const V = [[0, R], [half, -(hh - R)], [-half, -(hh - R)]];
  let t = Infinity;
  for (let i = 0; i < 3; i++) {
    const [ax, ay] = V[i], [bx, by] = V[(i + 1) % 3];
    const ex = bx - ax, ey = by - ay;
    const den = ux * ey - uy * ex;
    if (Math.abs(den) < 1e-12) continue;
    const s = (ax * ey - ay * ex) / den;          // distance along the ray
    const u = (ax * uy - ay * ux) / den;          // position along the edge
    if (s > 0 && u >= -1e-9 && u <= 1 + 1e-9) t = Math.min(t, s);
  }
  return (Number.isFinite(t) ? t : R) + 0.8 / 2;
}

export function playSvg(spec, opts = {}) {
  const ns = uid(spec.id ?? spec.caption ?? JSON.stringify([spec.players, spec.routes]));
  // WHAT THIS DEPARTS FROM, AND WHY. The IIHF key puts a NUMERAL inside the glyph
  // to name the position: 1 goaltender, 2 right defense, 3 left defense, 4 right
  // wing, 5 centre, 6 left wing. This corpus cannot use them. Its most emphatic
  // section states that F1, F2 and F3 are roles set by order of arrival and *not*
  // people — "F1 is not 'the centre'" — and it spends fifty lines killing exactly
  // the inference an IIHF numeral would reinstate. Writing 5 where the section says
  // F1 would author a position assignment the prose refuses to make, which the
  // corpus forbids outright. So the glyph carries the section's own label instead.
  // That is a departure, it is deliberate, and it is documented for the reader in
  // "Reading the diagrams" rather than left for them to trip over.
  //
  // SHAPE carries the POSITION. FILL carries the TEAM.
  //
  //   circle    a forward        open (no fill)   the reader's own team
  //   triangle  a defenceman     solid            the opposition
  //   G         goaltender, a bare letter with no enclosing shape
  //   X         a pylon — never a player
  //
  // SOURCE: "International Drill Symbols", the Hockey Eastern Ontario NCCP
  // Development 1 handout — `sources/heo_intl_drill_symbols.pdf`, on disk and
  // sha256-verified. Its rows read literally `● ○  Forward / Player` and
  // `▲ △  Defender / Player`, so shape is the position and the filled/open pair in
  // each row is the team.
  //
  // ⚠️ THIS AXIS HAS NOW BEEN WRONG TWICE, IN OPPOSITE DIRECTIONS, AND THE SECOND
  // TIME WAS MINE. It was briefly changed to shape-carries-POSSESSION on a reading
  // of IIHF 21.1, whose columns really do read TEAMS / OFFENSIVE / DEFENSIVE with
  // circles in one and triangles in the other and the POSITION carried by a numeral
  // (1 goaltender … 6 left wing). That reading of 21.1 is correct — and 21.1 is the
  // only one of four published keys that does it that way. It also produced the
  // defect that exposed it: **a player's shape changed between diagrams**, so a
  // winger was a circle in the breakout picture and a triangle in the forecheck
  // picture. Shape now follows the player, not the situation.
  //
  // ⚠️ AND THE STALE COMMENTS OUTLIVE THE CODE. A comment block describing the
  // possession axis stood immediately above this one — inside this same function —
  // for five revisions after the renderer stopped using it, and it was the FIFTH such
  // comment found in this file. Round 34 recorded four and said "all corrected"; it
  // was wrong, and so was the sweep that followed it. A future editor acting on any
  // of them flips every glyph in the corpus. If you find a sixth, delete it rather
  // than adding a warning beside it — a warning is what let this one survive.
  //
  // The other keys, for the record: USA Hockey's 12U Practice Plan Manual legend
  // defines NO player symbols at all; Weiss Tech Hockey draws both teams as circles
  // and carries the team in the fill. Of the keys that encode position in shape,
  // the one this corpus cites does it this way.
  //
  // `spec.attacking` no longer exists and nothing should reintroduce it: it was
  // added only to choose circle vs triangle, and possession is carried by the puck
  // glyph and the caption.
  // TEXT SIZE COMPENSATION FOR FULL-SHEET DIAGRAMS.
  // A full rink holds twice the ice in the same column, so at any width every
  // dimension in it renders at half the size of a half-rink picture — 35 of the 109
  // diagrams, measured at 4.5-5.5 px per foot against the 73 at 9.0. `global.css`
  // already refuses to shrink the GEOMETRY to fit, and it is right to: a glyph's
  // 2.9 ft radius is a real dimension, quoted by the arrival rule that decides
  // whether a route may carry an arrowhead.
  //
  // **A label's font size asserts nothing about the ice.** So the type scales and
  // the geometry does not. Player letters are deliberately NOT scaled — they sit
  // inside a glyph and would overflow it.
  const TXT = (spec.half ?? opts.half ?? true) ? 1 : 1.7;
  // PHONE LABEL FLOOR (owner, 1 Dec 2026: "both, module by module"). A spec that sets
  // `labelFloor: true` draws its role and zone labels at no less than LABEL_MIN ft, which
  // is ~11 px on a 320 px phone on a half sheet. Opt-in per spec so one module moves at a
  // time and a module's own pictures stay one size (a page that borrows a diagram from an
  // unmigrated module will still mix sizes until that module moves). Full
  // sheets (2.8 * 1.7 = 4.76) are already above it and do not change. Route tags (2.6) are
  // deliberately NOT floored: raising them collided. A floored HALF sheet carries
  // `data-label-floor` on its root so global.css can cap its desktop width (labels there
  // would otherwise grow to ~30 px); unfloored half sheets keep today's desktop size.
  // A floored half sheet also lets a player label wrap to two lines when one line will not
  // fit beside its player (TWO-LINE LABELS in `placeLabels`); a player's `labelWrap: true`
  // asks for the wrap, `labelWrap: false` forbids it. On a sheet that does not wrap by
  // default (any full sheet, floored or not), `labelWrap: true` still asks for the wrap (W646) and
  // `labelWrap: false` has no effect.
  const FLOOR = spec.labelFloor === true;
  const floored = (s) => (FLOOR ? Math.max(s, LABEL_MIN) : s);

  const base = rinkSvg({ half: opts.half ?? true, width: opts.width ?? 820, ns,
                         footer: opts.footer ?? spec.footer });
  const P = PALETTE;

  // TWO ARROWHEADS, THE SECOND ONE HALF-SIZE. See SHORT-ROUTE ARROWHEAD in the route
  // builder for when the small one is used and why the alternative was rejected.
  // Both are the same triangle; only `markerWidth`/`markerHeight` differ, so there is
  // one shape in this file and no second mark to keep in step with the key.
  // Built AFTER the routes, because the second marker is emitted only if a route asked
  // for it — two of 112 diagrams do. An unused <marker> in the other 110 is inlined into
  // every page that carries them and is one more thing a reader has to account for.
  let usesShortHead = false;
  const arrowMarker = (id, w) =>
    `<marker id="${id}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="${w}" markerHeight="${w}" orient="auto-start-reverse">` +
    `<path d="M 0 0 L 10 5 L 0 10 z" fill="${P.boards}"/></marker>`;
  const defsOut = () =>
    `<defs>` + arrowMarker(`ah-${ns}`, AH.full) +
    (usesShortHead ? arrowMarker(`ah-short-${ns}`, AH.short) : '') +
    `</defs>`;

  // Sample points along each route, so labels can be kept off the lines as well as
  // off the players. Without this a label lands on an arrowhead and the reader
  // cannot tell which of two converging arrows the words belong to.
  const routeReserve = [];
  // ⚠️ THE NUMBERED TAGS ARE OBSTACLES TO LABEL INK (SG164, 3 Nov 2026). A tag is nudged
  // 3.4*TXT off its route and the route samples above reserve only 2.5 ft either side of the
  // line, so most of a tag was free ground for a label. Each tag's DRAWN box (rect plus half
  // its 0.4 stroke) is collected here as it is drawn below and handed to the placer as
  // `inkAvoid`, which tests the label's estimated INK box, not its reservation box (see the
  // ⚠️ on `inkHits`). The badge comment below records an earlier "reserve every tag" that
  // moved 14 diagrams, five for the worse; reserving by box reproduced that. Measure ink.
  const badgeBoxes = [];

  // Shaded regions — "the slot", "the high slot", the trapezoid, a coverage box.
  //
  // A region is the corpus's own vocabulary made visible, and the glossary defines
  // several of them in words that are already geometry ("from the level of the
  // faceoff dots up to the top of the circles"). So a region is a polygon of named
  // positions, exactly like a route, and it is the owning document that decides
  // where its corners are. Drawn beneath everything else, and never with a stroke
  // heavy enough to be mistaken for a painted line on the ice — a reader must not
  // come away thinking the slot is marked out on a real rink. It is not.
  // Zone labels are drawn at their polygon's centroid, independently of the label
  // placer — so the placer never knew they were there. At 3.2 ft they rarely clashed;
  // scaled up for full-sheet diagrams they collide, e.g. "owns the pass" landing on
  // "the passing lane". Their boxes are collected here and reserved below.
  const zoneReserve = [];
  const zones = (spec.zones ?? []).map((z) => {
    const pts = z.points.map(loc).map((q) => `${q.x.toFixed(2)},${py(q.y).toFixed(2)}`).join(' ');
    const label = z.label
      ? (() => {
          const c = z.points.map(loc).reduce((a, q) => ({ x: a.x + q.x / z.points.length, y: a.y + q.y / z.points.length }), { x: 0, y: 0 });
          // ⚠️ OPTIONAL NUDGE, IN FEET, FOR THE LABEL ONLY — never the polygon.
          //    The centroid is right for the region and wrong for the ink often enough
          //    to need this: in `rush-gap-and-angle` the centroid of (-54,±22),(-83,±22)
          //    put "the middle"'s left end at x -84.06 including its halo, directly over
          //    the crease arc's apex (x -82.97) and across the bare `G` at x -85, whose
          //    right edge is -83.6. The halo knocked out both.
          // ⚠️ MOVE THE LABEL, NOT THE ZONE. `check_zones.py` compares polygons between
          //    diagrams; editing `points` to shift text would make a claim about the
          //    REGION, which is a different and much larger assertion. That is why this
          //    offset exists at all instead of the obvious fix.
          // ⚠️ It is deliberately NOT applied to `zoneReserve` below: the reservation is
          //    what stops the label PLACER dropping other text on this one, and reserving
          //    the nudged box would let something land back on the centroid. Reserve
          //    where the text could be; draw where it is.
          const zdx = z.labelDx ?? 0, zdy = z.labelDy ?? 0;
          const zs = floored(3.2 * TXT);
          zoneReserve.push({ x: c.x, y: c.y, w: z.label.length * zs * 0.56, h: zs * 1.4 });
          return `<text x="${(c.x + zdx).toFixed(2)}" y="${py(c.y + zdy).toFixed(2)}" font-size="${zs.toFixed(2)}" ` +
                 `text-anchor="middle" fill="${P.home}" font-weight="700" ` +
                 `paint-order="stroke" stroke="#fff" ` +
                 `stroke-width="${(zs * LABEL_HALO).toFixed(2)}">${esc(z.label)}</text>`;
        })()
      : '';
    // `danger: true` paints the region as a warning rather than a target. One fill
    // meant "stand here" in one diagram and "never move the puck through here" in
    // another, in the same document, in identical blue — a notation with two
    // opposite meanings is worse than none.
    const fill = z.fill ?? (z.danger ? 'rgba(200,16,46,0.13)' : 'rgba(15,90,143,0.14)');
    const strk = z.stroke ?? (z.danger ? 'rgba(200,16,46,0.5)' : 'rgba(15,90,143,0.45)');
    return `<polygon points="${pts}" fill="${fill}" ` +
           `stroke="${strk}" stroke-width="0.35" ` +
           `stroke-dasharray="1.6 1.2"/>` + label;
  }).join('\n    ');

  // Resolved player anchors, for the dash-phase correction below. Same `loc` the
  // glyphs themselves are drawn from, so the two cannot drift.
  const occluders = (spec.players ?? []).map((pl) => ({ pos: pl.pos, id: pl.id, ...loc(pl.at) }));

  const routes = (spec.routes ?? []).map((r, i) => {
    const f = loc(r.from), t = loc(r.to);
    const n = NOTATION[r.kind] ?? NOTATION.skate;
    const bow = r.bow ?? 0;
    // Perpendicular offset for the control point, so a bowed route curves sensibly.
    const dx = t.x - f.x, dy = t.y - f.y, len = Math.hypot(dx, dy) || 1;
    const mx = (f.x + t.x) / 2 + (-dy / len) * bow;
    const my = (f.y + t.y) / 2 + (dx / len) * bow;
    const at = (k) => ({
      x: (1 - k) ** 2 * f.x + 2 * (1 - k) * k * mx + k * k * t.x,
      y: (1 - k) ** 2 * f.y + 2 * (1 - k) * k * my + k * k * t.y,
    });
    for (let s = 0; s <= 1.0001; s += 0.1) {
      const c = at(s);
      routeReserve.push({ x: c.x, y: c.y, w: 5, h: 5 });
    }

    const q = `M ${f.x} ${py(f.y)} Q ${mx} ${py(my)} ${t.x} ${py(t.y)}`;
    const d = n.line === 'wave'   ? wavePath(f, t, bow, n.lambda, n.amp)
            : n.line === 'loops'  ? archPath(f, t, bow, n.lambda, n.amp)
            : n.line === 'zigzag' ? zigzagPath(f, t, bow, n.lambda, n.amp)
            : q;

    // The terminal tangent, so end marks sit square across the route.
    const tanx = t.x - mx, tany = t.y - my, tanl = Math.hypot(tanx, tany) || 1;
    const ux = tanx / tanl, uy = tany / tanl;      // along travel
    const px_ = -uy, py_ = ux;                      // across travel

    let line;
    if (n.line === 'double') {
      // Shooting: two parallel lines converging on one arrowhead. Drawn as two
      // offset quadratics stopped short of the tip, plus a hand-drawn head — a
      // marker on each would give a shot two arrowheads.
      const o = 0.62, back = 2.6;
      const tipx = t.x, tipy = t.y;
      const ex = t.x - ux * back, ey = t.y - uy * back;
      const leg = (s) =>
        `<path d="M ${(f.x + px_ * o * s).toFixed(2)} ${py(f.y + py_ * o * s).toFixed(2)} ` +
        `Q ${(mx + px_ * o * s).toFixed(2)} ${py(my + py_ * o * s).toFixed(2)} ` +
        `${(ex + px_ * o * s).toFixed(2)} ${py(ey + py_ * o * s).toFixed(2)}" ` +
        `fill="none" stroke="${P.boards}" stroke-width="0.55"/>`;
      const head =
        `<path d="M ${tipx.toFixed(2)} ${py(tipy).toFixed(2)} ` +
        `L ${(ex + px_ * 1.9).toFixed(2)} ${py(ey + py_ * 1.9).toFixed(2)} ` +
        `L ${(ex - px_ * 1.9).toFixed(2)} ${py(ey - py_ * 1.9).toFixed(2)} Z" fill="${P.boards}"/>`;
      line = leg(1) + leg(-1) + head;
    } else {
      // A wave is emitted as a polyline, and `marker-end` orients itself off the
      // final segment — which is a fraction of a foot long and still carries the
      // residual slope of the wave. The head came out visibly askew from the line
      // it terminates. Draw it by hand along the *base curve's* terminal tangent,
      // which is the direction the route actually finishes in.
      const CURVED = n.line === 'wave' || n.line === 'loops' || n.line === 'zigzag';
      const useMarker = n.end === 'arrow' && !CURVED;
      // DASH PHASE IS MEASURED FROM THE PATH START, WHICH IS USUALLY BURIED.
      //
      // 51 of the corpus's 59 `pass` routes begin under a player's glyph — 42 of them
      // exactly on the anchor — and that glyph is opaque out to 3.875 ft. The dash pattern
      // still starts counting at the anchor, so up to a whole cycle of it is spent
      // under the glyph and the reader gets whatever phase is left. On a short pass that
      // is a single stub of line ENDING FLUSH AGAINST THE ARROWHEAD — `pp-overload`'s
      // second pass showed 1.44 ft of it and `support-distance-range` 1.81 ft, both fused
      // to the head so that what rendered read as one malformed arrow rather than as a
      // dashed passing route. In `support-distance-range`, whose `describe` promises "a
      // short dashed passing route", the arrowhead then points into the receiver's glyph
      // with nothing behind it — which is a SKATER'S ARRIVAL, a different symbol.
      //
      // Offsetting the pattern so the first dash begins where the line emerges costs no
      // geometry at all. ⚠️ AND THAT IS THE WHOLE POINT: the fix proposed for this defect
      // was to TRIM the drawn route back to the glyph edge, splitting the quadratic with
      // de Casteljau. That would have changed `len`, `mx`/`my`, `barHalf`, the `double`
      // branch and the badge parameter for no gain — the trimmed ink is invisible either
      // way, so the *only* thing trimming changes is the phase. It also credited itself
      // with recovering the buried 3.875 ft as new visible line, which it cannot: the
      // visible remainder is `arc − glyph − arrowhead` whether the ink is drawn or not.
      //
      // WHAT THIS DOES NOT FIX, stated because a phase correction looks like a cure: IT
      // ADDS NO LENGTH. Visible line is `arc − glyph − arrowhead`, and where that is under
      // one 2.4 ft dash the route draws a single unbroken segment flush against both the
      // glyph and the head — which is the `skate` mark, a different symbol. Two routes are
      // in that state and cannot be got out of it by any phase: `pp-overload` route 1
      // (1.77 ft clear, its two players 13.76 ft apart) and `support-distance-range`
      // route 0 (2.13 ft clear; C and S are 12.21 ft apart, which leaves 4.45 ft of ice
      // between the two glyphs before the head takes 2.68 of it). Those are a geometry
      // problem, not a rendering one — ⚠️ AND THE PARAGRAPH ABOVE STOPPED HERE, WHICH LEFT
      // TWO DIAGRAMS DRAWING THE WRONG SYMBOL WITH A NOTE EXPLAINING WHY. See SHORT-ROUTE
      // ARROWHEAD immediately below for what is done about it now.
      // A finer dash pitch would reach them and is rejected: 2.4/1.8 is already 9/6.75 px
      // on a 375 px phone, and halving it to rescue two routes costs legibility on 59.
      const cycleOf = (dash) => dash.split(/[\s,]+/).reduce((a, b) => a + Number(b), 0);
      const firstDash = n.dash ? Number(n.dash.split(/[\s,]+/)[0]) : 0;
      const sw = n.stroke ?? 0.7;
      let dashOff = 0, arcLen = 0, sOut = 0;
      if (n.dash) {
        const cycle = cycleOf(n.dash);
        // Step ~0.025 ft even on the 127 ft `offside-faceoff-location` pass. At a fixed
        // sample count the step grows with the route and the phase lands up to a third
        // of a foot late on the long ones, which is visible at 9 px per foot.
        //
        // The walk now runs to the end rather than breaking at emergence, because the
        // arc length is needed too and this is the only place it is measured. `len` is
        // the CHORD; on a bowed route it is short of the arc by several feet, and using
        // it here would have under-counted exactly the routes most at risk.
        const N = Math.max(400, Math.round(len * 40));
        let s = 0, prev = at(0), found = !occluders.some((g) => glyphCovers(g, f.x, f.y));
        for (let j = 1; j <= N; j++) {
          const c = at(j / N);
          s += Math.hypot(c.x - prev.x, c.y - prev.y);
          prev = c;
          if (!found && !occluders.some((g) => glyphCovers(g, c.x, c.y))) {
            found = true;
            sOut = s;
            dashOff = (cycle - (s % cycle)) % cycle;
          }
        }
        arcLen = s;
      }

      // SHORT-ROUTE ARROWHEAD — a bounded exception, and the only one.
      //
      // Visible line is `arc − glyph − arrowhead`. Where that falls under ONE DASH the
      // route draws a single unbroken segment fused to its head, which is not a degraded
      // pass: it is `skate`, a different symbol that the same key publishes. On
      // `support-distance-range` it reads as the support player skating at the carrier,
      // which is the opposite of what that document teaches. Two routes are in that
      // state — `pp-overload` route 1 (1.77 ft clear) and `support-distance-range`
      // route 0 (2.13 ft) — and nothing about phase reaches them.
      //
      // The head is the thing that is shortened, NOT the dash pitch, and the choice was
      // made by rendering both and looking at real device pixels rather than at a scaled
      // vector:
      //
      //   compressed pitch   two dashes at ~2 px each. At a 6x vector zoom it looked
      //                      convincing; magnified from the pixels a phone actually
      //                      draws, it is two specks beside an arrowhead, and one of
      //                      them fuses to the head's corner. It also contradicts the
      //                      rule recorded at `ticks` — "a notation whose pitch varies
      //                      with route length is not a notation" — which this file
      //                      adopted deliberately and which still holds.
      //   half-size head     recovers 1.34 ft and lands the two routes at 3.11 and
      //                      3.47 ft: one full-pitch dash, a clear gap, then a small
      //                      head. That is the SAME mark as `off-wing-open-to-the-ice`
      //                      and `winger-dz-reverse` at 3.16 ft, which an independent
      //                      blind reading took correctly as passes. The pitch is
      //                      untouched, so no second dash notation enters the corpus.
      //
      // ⚠️ Scaling an END MARK with the route it terminates is already this file's
      // practice — see the `bars2` branch, which does it for the same reason and says so.
      // Scaling a repeating pattern's pitch is not. The distinction is the whole basis
      // for choosing this one, so do not "simplify" the two into one rule.
      //
      // The failure modes are also asymmetric, which decides it if the visual does not:
      // a solid line with an arrowhead IS another published symbol, so the status quo is
      // WRONG; a dashed line with a small head is not any published symbol, so a head
      // that under-reads is DEGRADED. Prefer degraded.
      //
      // ⚠️ IT IS A THRESHOLD, NOT A GUARANTEE. It fires below one dash and shortens by a
      // fixed amount; a route with under ~1.1 ft clear would still draw solid, and there
      // is no such route today. It is deliberately not a function of length — that would
      // be the pitch objection again, wearing an arrowhead.
      const shortHead =
        !!n.dash && useMarker &&
        arcLen - sOut - headLen(AH.full, sw) < firstDash &&
        arcLen - sOut - headLen(AH.short, sw) >= firstDash;
      if (shortHead) usesShortHead = true;
      line =
        `<path d="${d}" fill="none" stroke="${P.boards}" stroke-width="${n.stroke ?? 0.7}"` +
        (n.dash ? ` stroke-dasharray="${n.dash}"` : '') +
        (dashOff > 0.005 ? ` stroke-dashoffset="${dashOff.toFixed(2)}"` : '') +
        (useMarker ? ` marker-end="url(#ah${shortHead ? '-short' : ''}-${ns})"` : '') +
        `/>`;
      if (n.end === 'arrow' && CURVED) line += arrowHead(t.x, t.y, ux, uy);
    }

    // Stopping and checking pressure BOTH end in two short bars here — the one-bar
    // terminal is not offered, so the two are told apart by where the route finishes.
    // (This read "checking pressure in one", describing a glyph `pressure` has not
    // drawn since it became `end: 'bars2'`.) Both are the
    // key's own end marks; neither is an arrowhead.
    // The mark scales to the route it terminates. A fixed 4 ft bar pair on a 4.7 ft
    // route is nearly as wide as the route is long and renders as a blob — five of the
    // twelve `pressure` routes are under 9 ft, and lengthening THEM is not an option:
    // it would carry the arrival closer to an opponent, which is what the 9 ft rule
    // above exists to prevent. So the glyph gives way, not the geometry. The floor
    // keeps two bars distinguishable from one at the shortest route in the corpus.
    const barHalf = Math.max(1.2, Math.min(2, len * 0.30));
    const bar = (back) =>
      `<line x1="${(t.x - ux * back + px_ * barHalf).toFixed(2)}" y1="${py(t.y - uy * back + py_ * barHalf).toFixed(2)}" ` +
      `x2="${(t.x - ux * back - px_ * barHalf).toFixed(2)}" y2="${py(t.y - uy * back - py_ * barHalf).toFixed(2)}" ` +
      `stroke="${P.boards}" stroke-width="0.8"/>`;
    // The key ends a line three ways besides an arrowhead: a perpendicular bar
    // (sudden stop), a hook (body check) and an open curve (blocking/screening).
    // Route-local frame: `e` points along travel, `n` across it. Both marks are built
    // in it so they read the same whichever way the route runs.
    const frame = () => {
      const ux2 = (t.x - f.x), uy2 = (t.y - f.y), L2 = Math.hypot(ux2, uy2) || 1;
      const ex = ux2 / L2, ey = uy2 / L2;
      // `at` returns an absolute "x y" already flipped for SVG, `a` along travel and
      // `b` across it, so the two marks below can be written as pure geometry.
      return (a, b) => `${(t.x + ex * a - ey * b).toFixed(2)} ${py(t.y + ey * a + ex * b).toFixed(2)}`;
    };
    // BODY CHECK — an S standing on the route's end, NOT a hook. Both lobes meet at the
    // end point; the leading one bulges along travel and its tip flicks back, the
    // trailing one mirrors it. Geometry taken from page 32 measured at 1200 dpi (see the
    // legend's own note); a single hook was the fourth wrong guess at this mark.
    const endHook = () => {
      const P = frame(), a = 2.6, bulge = 2.3, tip = 0.8;
      return `<path d="M ${P(-tip, -a)} C ${P(bulge, -a * 0.75)} ${P(bulge, -a * 0.2)} ${P(0, 0)} ` +
             `C ${P(-bulge, a * 0.2)} ${P(-bulge, a * 0.75)} ${P(tip, a)}" ` +
             `fill="none" stroke="${PALETTE.boards}" stroke-width="0.7"/>`;
    };
    // BLOCKING (SCREENING) — one arc, '(' : belly ON the route's end, both tips forward
    // of it. This previously had the tips on the end and the belly forward, which draws
    // the arc the other way round from both the key and this file's own legend.
    const endCurve = () => {
      const P = frame(), a = 2.6, fwd = 1.3;
      return `<path d="M ${P(fwd, -a)} Q ${P(-fwd, 0)} ${P(fwd, a)}" ` +
             `fill="none" stroke="${PALETTE.boards}" stroke-width="0.7"/>`;
    };
    // ⚠️ FAIL LOUDLY on a glyph the legend defines but this renderer cannot draw.
    // `stopmark` (a bare `//`), `pivot` and `droppuck` are all in the legend and none is
    // implemented here: `line: 'none'` and `line: 'pivot'` fall through to the plain
    // quadratic, `end: 'slashes'` has no case below, and `dropTick` is honoured only
    // inside legendSvg. So a diagram using any of them silently drew FORWARD SKATING —
    // a line with an arrowhead, which in this notation means "keep going through".
    // This file already throws at build time on a missing `attacking`, for the same
    // reason: a wrong diagram that renders is worse than a build that stops.
    if (n.line === 'none' || n.line === 'pivot' || n.end === 'slashes' || n.dropTick) {
      throw new Error(
        `diagram "${spec.id ?? '(unnamed)'}": route kind "${r.kind}" is defined in the legend ` +
        `but not implemented in playSvg — it would draw as forward skating, which means ` +
        `something else. Implement it from IIHF 21.1 page 32, or do not use it.`);
    }

    const barEnd =
      n.end === 'bars2' ? bar(0) + bar(Math.max(0.9, Math.min(1.4, len * 0.22))) :
      n.end === 'bar1'  ? bar(0) :
      n.end === 'hook'  ? endHook() :
      n.end === 'curve' ? endCurve() : '';
    // A numbered badge at the route's start. Four simultaneous arrows read as one
    // instant, and a reader cannot tell whether a pass beat a forechecker or the
    // forechecker beat the pass. Ordering the routes is the only way a still
    // picture can say which came first.
    const badge = spec.numbered
      ? (() => {
          // Far enough along the route to clear the player glyph sitting on its
          // start — at k=0.14 every badge but the pass's was drawn underneath a
          // player and invisible. ~9 ft along, or the midpoint on a short route.
          // ⚠️ `badge: { along, side }` ON A ROUTE MOVES ITS TAG, AND ONLY ITS TAG. `along` is
          // feet from the route's start (default 9, capped at the midpoint as before); `side`
          // is 'left' (the default) or 'right' of travel, at the same distance off the line.
          // Added for `nz-1-2-2-containment`, where tag 2 sat 0.47 ft from the opposition
          // goalie's anchor and half-covered the "G" (diagram audit, 27 Oct 2026). It is
          // OPT-IN on purpose: an automatic rule — move any tag touching a glyph, and reserve
          // every tag against the label placer — was built and measured the same day and
          // changed 14 diagrams, five of them for the worse (a label pushed under a
          // neighbour's, a tag moved onto a leader). A route without `badge` is unchanged.
          // ⚠️ AN EXPLICIT `along` MAY PASS THE MIDPOINT, UP TO 0.8 OF THE ROUTE; THE DEFAULT
          // STILL STOPS AT IT. Added for `forecheck-212`'s route 1, a 9.2 ft route starting on F1:
          // at the midpoint its tag sat inside F1's halo on either side of travel, so the only
          // clear spot was further along (diagram review, 27 Oct 2026). `dz-walk-down-man`'s
          // route 2 (along 14 of 25.1 ft) depends on it too. Every `along` set before this was
          // below its route's midpoint, so no other diagram moves.
          const k = Math.min(r.badge?.along != null ? 0.8 : 0.5, (r.badge?.along ?? 9) / len);
          const side = r.badge?.side === 'right' ? -1 : 1;
          const c = at(k);
          // Nudged to the left of travel rather than sitting on the line. Two routes
          // that converge on the same point — F2 arriving in the lane, and the pass
          // crossing it — otherwise stack their badges on top of each other, which
          // is exactly where the ordering matters most.
          //
          // ⚠️ THE NUDGE IS A FUNCTION OF THE BOX, AND IT DID NOT SCALE WITH IT. It was
          // a flat 3.4 ft against a tag drawn at `2.1 * TXT` by `1.9 * TXT`, so on a
          // full sheet (TXT = 1.7) the tag grew to half-extents of 3.57 x 3.23 ft while
          // the nudge stayed at 3.4 — and a tag whose own half-diagonal is 4.81 ft,
          // moved 3.4 ft, is still sitting on the line it was moved off. It is opaque
          // white, so it does not overlap the route, it ERASES it.
          //
          // Measured on `breakout-reverse`, where route 2 is the reverse pass the whole
          // diagram exists to teach: the route runs 33.3° off the horizontal, so the
          // axis-aligned tag reaches 3.57·sin 33.3 + 3.23·cos 33.3 = 4.66 ft along the
          // perpendicular and buried 1.26 ft of a 16.75 ft route. At 3.4 * TXT = 5.78 ft
          // the same route clears by 1.12 ft. Six diagrams are `numbered` AND
          // `half: false`, and the tag was drawn on a route in every one of them.
          //
          // ⚠️ HALF SHEETS ARE TXT = 1 AND ARE BYTE-FOR-BYTE UNCHANGED, which is why this
          // is a scale bug and not a re-tuning: the value that was tested is the value
          // that still applies wherever it was tested.
          const a = at(Math.max(0, k - 0.05)), b = at(Math.min(1, k + 0.05));
          const tl = Math.hypot(b.x - a.x, b.y - a.y) || 1;
          const nudge = 3.4 * TXT;
          const bx = c.x - side * ((b.y - a.y) / tl) * nudge;
          const by = c.y + side * ((b.x - a.x) / tl) * nudge;
          // A rounded tag, not a ring. An open ring is what the key's opposition
          // forward looks like, and in greyscale the badges read as two more
          // opposing players standing in the slot.
          badgeBoxes.push({ x: bx, y: by, w: 2 * (2.1 * TXT + 0.2), h: 2 * (1.9 * TXT + 0.2) });
          return `<rect x="${(bx - 2.1 * TXT).toFixed(2)}" y="${(py(by) - 1.9 * TXT).toFixed(2)}" ` +
            `width="${(4.2 * TXT).toFixed(2)}" height="${(3.8 * TXT).toFixed(2)}" rx="1" fill="#fff" stroke="${P.boards}" stroke-width="0.4"/>` +
            `<text x="${bx.toFixed(2)}" y="${(py(by) + 0.85 * TXT).toFixed(2)}" font-size="${(2.6 * TXT).toFixed(2)}" ` +
            `font-weight="700" text-anchor="middle" fill="${P.boards}">${i + 1}</text>`;
        })()
      : '';
    return line + barEnd + (n.bars ? ticks(f, t, bow) : '') + badge;
  }).join('\n    ');

  const parts = (spec.players ?? []).map((pl) => {
    const p = loc(pl.at);
    const opp = pl.team === 'opp';
    // MONOCHROME, and deliberately so. Own team = OPEN (no fill, dark outline, dark
    // lettering); opposition = SOLID (dark fill, white lettering). That is the HEO
    // sheet's own `● ○` / `▲ △` pairing, and it is the only encoding that survives
    // greyscale print, photocopying and red-green colour blindness.
    const ink = PALETTE.boards;
    const fill = opp ? ink : '#fff';
    // A WHITE HALO UNDER EVERY PLAYER OUTLINE. The corpus is monochrome, so an OPEN
    // glyph crossing a SOLID one used to be erased by it — same ink, no hue to fall
    // back on — and a reader lost a player. Three such pairs were found in the rendered
    // corpus; the halo fixes the class rather than the three, because which glyph is on
    // top depends on the order players happen to appear in a spec.
    // It is emitted for EVERY glyph, not just open ones, for that reason.
    // Cost, stated because it is real: ~0.6 ft of white ring outside each outline, which
    // occludes a little more of the rink lines beneath than the glyph's own fill already
    // did. `site-reviewer` should confirm the faceoff circles and goal lines still read.
    const halo = (s) => s;
    const text = opp ? '#fff' : ink;
    const r = 2.9;
    let shape, haloStr = '', dy = 1.05, fs = 3, tl = 0;
    if (pl.pos === 'pylon') {
      shape = `<g stroke="${ink}" stroke-width="0.9" stroke-linecap="round">` +
              `<line x1="${p.x - 2}" y1="${py(p.y) - 2}" x2="${p.x + 2}" y2="${py(p.y) + 2}"/>` +
              `<line x1="${p.x - 2}" y1="${py(p.y) + 2}" x2="${p.x + 2}" y2="${py(p.y) - 2}"/></g>`;
    } else if (pl.pos === 'G') {
      // GOALTENDER: a bare letter, no enclosing shape. Both keys draw it that way —
      // HEO "G  Goaltender", IIHF 21.1's standalone symbol block likewise — and any
      // shape would collide: a circle says forward, a triangle says defender.
      // No team variant, and none is needed: both keys offer a bare `G` — though §21.1
      // also draws a goaltender as the numeral 1 inside a team glyph, the convention
      // this corpus does not use — and which
      // net a goaltender is standing in settles whose they are. Outlining the letter
      // to encode the team was tried and blobbed at this size.
      // NO EARLY RETURN. Fall through to the shared `return { halo, body }` like every
      // other branch — see the ⚠️ on the join below for what an early return cost here.
      // No halo: a bare letter has no outline to protect, and a white ring round it
      // would read as a badge.
      shape = `<text x="${p.x}" y="${(py(p.y) + 1.6).toFixed(2)}" font-size="4.6" ` +
              `font-weight="700" text-anchor="middle" fill="${ink}">${esc(pl.id ?? 'G')}</text>`;
      return { halo: '', body: shape };
    } else if (pl.pos === 'D') {
      // DEFENCE: triangle. SHAPE CARRIES POSITION — HEO "International Drill
      // Symbols": `▲ △ Defender / Player`.
      const R = triR(pl.id), hh = R * 1.5, half = R * 0.866;   // centroid on the position
      const tri = `M ${p.x} ${(py(p.y) - R).toFixed(2)} ` +
                  `L ${(p.x + half).toFixed(2)} ${(py(p.y) + hh - R).toFixed(2)} ` +
                  `L ${(p.x - half).toFixed(2)} ${(py(p.y) + hh - R).toFixed(2)} Z`;
      haloStr = halo(`<path d="${tri}" fill="none" stroke="#fff" stroke-width="2.0" ` +
                     `stroke-linejoin="round"/>`);
      shape = `<path d="${tri}" fill="${fill}" stroke="${ink}" stroke-width="0.8" ` +
              `stroke-linejoin="round"/>`;
      // TWO-CHARACTER IDS DO NOT FIT A TRIANGLE AT THE CIRCLE'S TEXT SIZE. A circle
      // offers 4.59 ft of interior; a triangle offers 1.11 ft of half-width at the
      // cap-top when fs = 2.6 and the baseline sits at 1.0, against the 1.685 ft that
      // `D1` needs — so the sloping edges cut the letters. For how many glyphs, count
      // them with the predicate two lines below rather than trusting a number here:
      // `DIAGRAMS.flatMap(d => d.players ?? [])
      //   .filter(p => p.pos === 'D' && String(p.id ?? '').length >= 2).length`.
      // ⚠️ This sentence said "44 glyphs", which is the wrong denominator for a comment
      // sitting beside a spec predicate. 44 is the number of RENDERED INSTANCES; the
      // predicate matches 42 spec entries. The gap is exactly `breakout-d-to-d`, which
      // carries `D1` and `D2` and is referenced from both `content/systems/breakouts.md`
      // and `content/hockey-iq/risk_management.md`, so its two ids render twice: 42 + 2.
      // (Historical: since W646 two-character ids render at 3.1 in the 4.5 triangle, so the
      // 2.15 grep below now returns 0; count with the predicate above.)
      // Verify with `grep -c 'font-size="2.15"'` over `site/dist/**/index.html` (44) and
      // over `site/public/diagrams/*.svg` (42) — the two numbers are both right and count
      // different things. (Counting `![](diagram:…)` across `content/` gives 116 in a clean
      // checkout and 118 in a working tree that has unstaged diagram references. Neither
      // changes the 44: the extra duplicates carry no two-character triangle ids.) Two denominators, one number, minted two lines above a predicate
      // that counts for itself. A count goes stale silently; a denominator goes unstated.
      // Derived, not chosen: interior half-width at the cap-top is
      // `half * (dy - 0.72*fs + R)/hh - (0.4 / sin 60°)`, and it must exceed half the
      // text width, measured at 1.296 em for two bold characters.
      // That cost (D1 at ~6.0 px on a 320 px phone beside a D at ~8.7) was put to the owner,
      // who chose a bigger triangle for two-character ids (3 Dec 2026): see TRI2_R above. The
      // 2.15 derivation in this comment is kept as the record of why 3.6 could not hold them.
      const twoChar = String(pl.id ?? '').length >= 2;
      // ONE-CHARACTER IDS: fs 2.6 -> 3.1 (W644). The baseline sits 0.1 ft above the base's
      // inner stroke edge (1.4 - 0.1), where the triangle is widest; cap-top clearance was
      // measured from bold outlines in SF Pro, Helvetica Neue, Arial and Roboto. Letters over
      // 0.75 em in the REGULAR-weight ADV table are too wide for 3.1 — W and M are the only ones
      // in use (G, O and Q would also qualify, unmeasured in bold): they get 2.75 with the advance capped at 0.8 em (textLength), which
      // also stops the W crossing the stroke as it did at 2.6. (Condensing W to fit 3.1
      // needed ~0.68 and read as a squashed letter.) Two-character ids'
      // limit was the 3.6 triangle (≈2.12 at a 0.1 ft margin), not the text.
      // Two-character ids sit in the bigger triangle (TRI2_*, see the note at TRI2_R above).
      if (twoChar) { fs = TRI2_FS; dy = TRI2_DY; tl = Math.min(TRI2_MAXW, advEm(pl.id)) * fs; }
      else { dy = TRI1_DY; fs = TRI1_FS; }
      if (!twoChar && advEm(pl.id) > 0.75) { fs = TRI1_WIDE_FS; tl = TRI1_WIDE * fs; }
    } else {
      // FORWARD: circle. HEO: `● ○ Forward / Player`.
      haloStr = halo(`<circle cx="${p.x}" cy="${py(p.y)}" r="${r}" fill="none" ` +
                     `stroke="#fff" stroke-width="1.95"/>`);
      shape = `<circle cx="${p.x}" cy="${py(p.y)}" r="${r}" fill="${fill}" ` +
              `stroke="${ink}" stroke-width="0.75"/>`;
      // ONE-CHARACTER IDS GROW TO fs 3.9 (owner, 1 Dec 2026: token text toward ~11 px on a
      // 320 px phone). Two-character ids (F1, RW…) are sized separately below (W644).
      // dy = 0.35·fs puts the cap-height centre on the anchor.
      // Measured from bold outlines, not chosen: the widest letter, W, reaches 2.27 ft
      // (SF Pro), 2.32 (Helvetica Neue), 2.33 (Arial) from the centre, against the stroke's
      // inner edge at r − 0.75/2 = 2.525. That is ~0.2 ft of white, and it shrinks by ~0.06
      // per 0.1 of fs — so this is the ceiling for W, not a step on the way up. The radius
      // is the arrival rule's and does not move to make room.
      if (String(pl.id ?? '').length === 1) { fs = 3.9; dy = 0.35 * fs; }
      // TWO-CHARACTER IDS (W644): fs 3 -> 3.2 with every advance pinned by `textLength` to
      // min(1.25 em, the ADV estimate). At fs 3 `RW` crossed the stroke by 0.09-0.17 ft
      // (SF Pro, Helvetica Neue, Arial) and `W2` by 0.16 in SF Pro, whose digits are
      // proportional. Pinning the advance makes the width the same on every platform, so
      // the clearance (>= 0.15 ft in all four fonts measured) no longer depends on the font.
      // RW/LW/W1/W2/BD/CH are condensed to 0.76-0.87 of natural (0.76 is RW in Helvetica
      // Neue/Arial); the rest sit within 0.92-1.10, the outliers being SF Pro's narrow `1`
      // (F1 stretched 1.10) and wide `3` (A3 0.92).
      else if (String(pl.id ?? '').length === 2) {
        fs = CIRC2_FS; dy = CIRC2_DY; tl = Math.min(CIRC2_MAXW, advEm(pl.id)) * fs;
      }
    }
    // A pylon carries no label; without this guard it emitted an empty <text>.
    const id = pl.pos === 'pylon' ? '' :
      `<text x="${p.x}" y="${(py(p.y) + dy).toFixed(2)}" font-size="${fs}" ` +
      `font-weight="700" text-anchor="middle" fill="${text}"` +
      (tl ? ` textLength="${tl.toFixed(2)}" lengthAdjust="spacingAndGlyphs"` : '') +
      `>${esc(pl.id ?? '')}</text>`;
    return { halo: haloStr, body: shape + id };
  });
  // HALOS FIRST, THEN THE WALL, THEN THE GLYPH BODIES. The halos have to be under every
  // glyph body — otherwise one player's ring erases a neighbour's outline, which is the
  // defect they exist to prevent — but they must not be left on top of the boards.
  // ⚠️ EVERY BRANCH ABOVE MUST RETURN `{ halo, body }`. The goaltender branch once
  // returned a bare string, and when this join started consuming `parts` TWICE — once
  // for halos, once for bodies — `g.halo` and `g.body` were both `undefined` on that
  // entry. `Array.join` renders undefined as the empty string, so all 104 goaltenders
  // vanished from all 112 diagrams with no error and a clean exit 0, while 87 captions
  // and `describe` texts went on naming a player who was not drawn — and `describe` is
  // the accessible name, so a screen-reader user was told about a goaltender that a
  // sighted reader could at least see was missing. Nothing mechanical caught it; a
  // rendered pass did. Hence the assertion: this class must fail loudly.
  for (const g of parts) {
    if (!g || typeof g !== 'object' || !('halo' in g) || !('body' in g)) {
      throw new Error(
        `player glyph branch returned ${typeof g}, not { halo, body } — see the note above`);
    }
  }
  // Player labels go through the same placer as the vocabulary overlay, seeded
  // with the glyphs themselves so a label never lands on a player.
  //
  // ⚠️ PAINT ORDER: HALOS, WALL, LEADERS, BODIES, LABEL TEXT (owner, 26 Oct 2026). A leader
  // starts at its token's centre, and painted over the token it struck through the
  // position letter. Painted UNDER the halos it vanished into the white ring as well as the
  // body. Between the two, the body hides it and the halo does not, so the dashed line
  // emerges right at the token's outline. The length the body hides is handed to the
  // placer as `reach`, which moves the label out by that much — see `pushOut`.
  const labelled = (spec.players ?? []).filter((pl) => pl.label);
  const labelParts = placeLabels(
    // `labelHint: [dx, dy]` (rink feet from the player) is the placer's `hint`: tried first,
    // and honoured only if it passes the same collision, on-ice and ownership tests as every
    // other candidate. It exists for full-sheet labels the greedy offsets park on a painted
    // line; a spec without one places exactly as before.
    labelled.map((pl) => { const p = loc(pl.at);
      return { text: pl.label, x: p.x, y: p.y, reach: (dx, dy) => bodyReach(pl.pos, dx, dy, triR(pl.id)),
               ...(pl.labelHint ? { hint: pl.labelHint } : {}),
               ...(pl.labelWrap === true || (FLOOR && pl.labelWrap !== undefined) ? { wrap: pl.labelWrap } : {}) }; }),
    { size: floored(2.8 * TXT), half: opts.half ?? true, split: true, wrap: FLOOR && 2.8 * TXT < LABEL_MIN,
      // `opts.onRelax(spec.id, label)` is called for each label whose leader-hazard rule was
      // relaxed (see `onRelax` in `placeLabels`). Absent, nothing is reported.
      onRelax: opts.onRelax ? (r) => opts.onRelax(spec.id, r) : null,
      // `opts.onHintRefused(spec.id, report)` is called for each `labelHint` the placer did not
      // use, with the slot it took and why the hint failed (see placeLabels). Report only.
      onHintRefused: opts.onHintRefused ? (r) => opts.onHintRefused(spec.id, r) : null,
      // What is painted on the ice, for `leaderHazard`: lines, circles, dots and the puck.
      paint: (() => {
        const F = RINK.faceoff, Lx = RINK.lines;
        const ends = [F.end_zone_dot_x, -F.end_zone_dot_x], ys = [F.dot_y, -F.dot_y];
        return {
          vlines: [Lx.centre_line_x, Lx.blue_line_x, -Lx.blue_line_x, Lx.goal_line_x, -Lx.goal_line_x],
          circles: [[0, 0, F.circle_radius], ...ends.flatMap((x) => ys.map((y) => [x, y, F.circle_radius]))],
          points: [[0, 0, 0.5],
            ...[...ends, F.neutral_dot_x, -F.neutral_dot_x].flatMap((x) => ys.map((y) => [x, y, 1])),
            ...(spec.puck ? [(() => { const q = loc(spec.puck); return [q.x, q.y, 1.1]; })()] : [])],
          // The painted spots alone (drawn radius 1; the centre spot too), never the puck: what a
          // floored label may knock out rather than leave as a half-covered crescent. Read only
          // with `wrap`, so unfloored output is unchanged. SAFEGUARDS (W640 re-review): a spot is
          // never eligible (a) within ~1 ft of anything the picture anchors on it -- a player, the
          // puck, a route end or a zone corner -- or (b) at all when the caption or describe talks
          // about a dot or spot, because then the spot is part of what the diagram teaches.
          dots: (() => {
            const all = [[0, 0, 1],
              ...[...ends, F.neutral_dot_x, -F.neutral_dot_x].flatMap((x) => ys.map((y) => [x, y, 1]))];
            if (/\b(dots?|spots?)\b/i.test(`${spec.caption ?? ''} ${spec.describe ?? ''}`)) return [];
            const anchors = [
              ...(spec.players ?? []).map((pl) => loc(pl.at)),
              ...(spec.puck ? [loc(spec.puck)] : []),
              ...(spec.routes ?? []).flatMap((r) => [loc(r.from), loc(r.to)]),
              ...(spec.zones ?? []).flatMap((z) => (z.points ?? []).map(loc)),
            ];
            return all.filter(([x, y, r]) => anchors.every((q) => Math.hypot(q.x - x, q.y - y) > r + 1));
          })(),
        };
      })(),
      reserve: [
        ...(spec.players ?? []).map((pl) => glyphBox(pl, loc(pl.at))),
        ...routeReserve,
        ...zoneReserve,
      ],
      inkAvoid: badgeBoxes,
      // The leader line may cross a route — routes are what a diagram is mostly made of —
      // but not a player. Same 7x8 box the reserve above uses, so there is one statement
      // in this file of how much room a glyph takes, not two that can drift.
      avoid: (spec.players ?? []).map((pl) => glyphBox(pl, loc(pl.at))) }
  );
  const players = [
    ...parts.map((g) => g.halo),
    boardsOutline(),
    ...labelParts.map((l) => l.under),
    ...parts.map((g) => g.body),
    ...labelParts.map((l) => l.over),
  ].filter(Boolean).join('\n    ');

  const puck = spec.puck
    ? (() => { const p = loc(spec.puck); return `<circle cx="${p.x}" cy="${py(p.y)}" r="1.1" fill="${PALETTE.puck}"/>`; })()
    : '';

  // The accessible name, and the only thing a listener gets.
  //
  // md_to_speech.py substitutes an image for its alt text verbatim and inline, so
  // `spec.caption` is spoken as a bare sentence in the middle of the prose. A
  // caption that names the system and stops ("A 2-1-2 forecheck") leaves the
  // listener with nothing while the sighted reader gets the whole picture. It has
  // to teach on its own, and it has to carry the section's hedges — a diagram is
  // the most absolute-looking thing on a page.
  //
  // Emitted as <title> (the accessible name) plus <desc> (the long description).
  // role="img" without either is worse than no role at all: it tells a screen
  // reader to announce an image and then gives it nothing to announce.
  const _t = shortTitle(spec);
  const _d = longDesc(spec);
  const a11y =
    (_t ? `<title>${esc(_t)}</title>` : '') +
    (_d ? `<desc>${esc(_d)}</desc>` : '');

  return hideLabels(base
    .replace('<svg ', FLOOR && 2.8 * TXT < LABEL_MIN ? '<svg data-label-floor="" ' : '<svg ')
    .replace('<defs>', `${a11y}<defs>`)
    .replace('</svg>', `  ${defsOut()}\n    ${zones}\n    ${routes}\n    ${players}\n    ${puck}\n</svg>`));
}

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Hide every drawn <text> from assistive technology, leaving <title> and <desc> as the
 * image's only accessible text.
 *
 * `role="img"` should make an SVG's children presentational, but Chrome still exposes each
 * <text> in the accessibility tree after the description — a screen reader could read
 * "G LW D D D C the centre stepped down you" as noise after the real description (site
 * review, W472). The glyph letters, route labels, leader labels, zone names, legend entries
 * and footer all duplicate what <desc> already says in sentences.
 *
 * Applied once at each emitter's return (rinkSvg, playSvg, legendSvg) rather than at each of
 * the dozen <text> sites, so a label path added later is covered without anyone remembering.
 * ATTRIBUTE ONLY: nothing visual changes. Idempotent, because playSvg builds on rinkSvg's
 * already-treated output. The attribute goes FIRST so the checkers that parse
 * `<text\b([^>]*)>` (check_label_paint, check_leaders, check_zones) still see every other
 * attribute unchanged.
 */
function hideLabels(svg) {
  return svg.replace(/<text\b(?![^>]*\baria-hidden=)/g, '<text aria-hidden="true"');
}

/**
 * The legend, drawn beneath the ice so a diagram is self-describing.
 *
 * The legend *is* the definition of the notation — this corpus checks diagrams
 * against it rather than against anyone's memory — so it is the one part of the
 * picture that must never be the part that fails to render. Two consequences:
 *
 *  - Its viewBox is fixed and the `width` only scales it, so the text keeps its
 *    proportion of the picture at any width. The first version hard-coded a
 *    12 px font inside a 900-wide viewBox, which came out at 5 px on a phone.
 *  - It paints its own white background. Without one it inherits the page, and on
 *    a dark theme the near-black strokes and labels disappear — taking the
 *    definition of the notation with them.
 */
export function legendSvg(width = 820, opts = {}) {
  // Wording is the key's own, verbatim, so a reader who has seen the published
  // sheet reads the same words here. "Skating with control of the puck" is longer
  // than "Carry" and stays anyway — renaming a symbol is how a shared notation
  // quietly becomes a private one.
  // Every symbol the corpus actually draws must appear here. `stop` and
  // `crossovers` were used in diagrams while the legend omitted them, which left a
  // reader meeting a two-barred line with no way to know what it meant — and the
  // legend IS the definition, so an omission is not a gap, it is an undefined symbol.
  const rows = opts.rows ?? [
    ['skate', 'Forward skating'],
    ['carry', 'Skate and stickhandle'],
    ['pass', 'Passing'],
    ['shot', 'Shooting'],
    ['backward', 'Backward skating'],
    ['backxover', 'Backward crossover'],
    ['crossovers', 'Lateral crossovers'],
    // Two bars terminating a line is §21.1's SUDDEN STOP, read off the rendered page
    // at 1200 dpi. "Stopping" was the Hockey Eastern Ontario sheet's word for it, and
    // §21.1's own STOP is a bare pair of slashes with no line, which this corpus does
    // not draw. `pressure` renders the same mark deliberately: both mean the route
    // ends here rather than continuing through, which is the distinction that matters.
    ['stopmark', 'Stop'],
    ['pivot', 'Pivot'],
    ['stop', 'Sudden stop — the route ends here'],
    // NO `blocking` ROW (W34): implemented, but no diagram in this corpus draws it, so a
    // legend row would advertise a glyph the reader never meets. Same reason as `bodycheck`.
    // NO `bodycheck` ROW, DELIBERATELY. `bodycheck` is implemented (it is in §21.1 and
    // a reader may meet it on another key) but NO diagram in this corpus uses it, and a
    // legend that advertises a body-check glyph without saying who may legally deliver
    // one is a contact instruction with no scope attached. Body checking is prohibited
    // in USA Hockey 12U and below, all girls' and women's play and all non-check adult
    // play (Rule 604(a)), and at Hockey Canada U13 and below and in female hockey (7.3).
    // The same argument keeps `pressure` out of the rows above. If a diagram ever draws
    // one, the row comes back WITH the scope, and `body_contact_and_battles.md` owns it.
    ['droppuck', 'Dropping the puck'],
  ];
  // `pressure` is deliberately absent from the rows above: it draws the SAME mark as
  // sudden stop — a line ending in two bars — so a second row claiming a distinct glyph
  // would be a legend that lies. The two are told apart by where the route finishes,
  // not by shape, and that is disclosed to the reader in reading_ice_hockey_diagrams.md.
  // ⚠️ This comment said `pressure` "now draws as forward skating", which it has not
  // since the arrowhead on a closing route was found to be a safety defect — nine of
  // twelve routes finished within 9 ft of an opponent carrying a mark that means "keep
  // going through him". It sat eight lines below the correct note above it, and the
  // reader-facing document repeated it.
  //
  // `crossovers` stays and is the one symbol here taken from the Hockey Eastern Ontario
  // sheet rather than IIHF 21.1, because the IIHF key has no lateral-crossover symbol at
  // all — and a barred line collides with nothing in the key, so it cannot be misread as
  // a different symbol. That is the test: a departure is acceptable when it collides with
  // nothing, and a defect when the key already uses that mark for something else.
  const COL = 300, h = 26;
  const VB = 640;                    // fixed layout width; `width` scales the whole
  const ROWS = Math.ceil(rows.length / 2);
  const H = ROWS * h + 84;   // +22 for the pylon's own line, +28 for the puck row below it.
                             // gy = ROWS*h + 20, and the puck row sits at gy + 48 with its
                             // label baseline at gy + 52, so anything less clips it.

  // Miniature of a route, drawn by the same code paths as the diagram so the legend
  // cannot drift from what it claims to define. A legend maintained separately from
  // its renderer is a second place for the notation to be wrong.
  const sample = (kind, x, y) => {
    const n = NOTATION[kind];
    const L = 52, S = 5.2;           // length in px, and px-per-foot for the wave
    // Arrowhead geometry lifted from the `ahL` marker the straight rows use, so every
    // row in the key terminates at the same x. `markerUnits` defaults to strokeWidth,
    // so markerWidth 4 on a 1.9 stroke is 7.6px, and refX 8 of 10 puts the TIP 1.5px
    // BEYOND the path end. That offset is why the straight rows never showed line
    // past the tip and the hand-drawn wave row — tip and line both at L — did.
    const HEAD = 7.6, TIPX = L + 1.5, BASEX = TIPX - HEAD;
    const f = { x: 0, y: 0 }, t = { x: L / S, y: 0 };
    let g;
    if (n.line === 'wave' || n.line === 'loops' || n.line === 'zigzag') {
      // Same generator as the diagram, scaled to px — a legend drawn by different
      // code from the thing it defines is a second place for the notation to be
      // wrong. The generators emit feet with y already flipped, so only scaling is left.
      //
      // The route stops at the arrowhead's BASE, not at the tip. Measured off page 32
      // at 1200 dpi: SKATE AND STICKHANDLE runs x=178..1053, the head's base is at
      // x=926 and its tip at x=1053, and the wave's last pixel is x=925 — so the head
      // replaces the final eighth of the line rather than sitting on top of it. Drawing
      // the wave to `L` as well left its round linecap protruding ~1px PAST the tip,
      // which is what "the tip isn't at the end of the line" was describing. It was
      // reported twice and both of my earlier fixes — lengthening the straight run,
      // shrinking the head — changed the wrong number.
      const tw = n.end === 'arrow' ? { x: BASEX / S, y: 0 } : t;
      const gen = n.line === 'loops'  ? archPath(f, tw, 0, n.lambda, n.amp, true)
                : n.line === 'zigzag' ? zigzagPath(f, tw, 0, n.lambda, n.amp, true)
                :                       wavePath(f, tw, 0, n.lambda, n.amp, true);
      // Scale with a transform rather than by rewriting coordinates: cCutPath
      // emits arc commands, and the old flattener stripped M/L and multiplied
      // every number, which turns an `A rx ry 0 1 0 x y` into nonsense.
      const scaled = `<g transform="scale(${S})">` +
        `<path d="${gen}" fill="none" stroke="${PALETTE.boards}" ` +
        // Pre-scale units: this path is inside a scale(S) group, so the rendered stroke
        // is this value times S. For the arches that is amp * ARCH_WEIGHT * S = 1.35px,
        // which is where the hand-tuned 1.45 had landed — the ratio now derives it.
        `stroke-width="${(n.line === 'loops' ? n.amp * ARCH_WEIGHT : 1.9 / S).toFixed(3)}" stroke-linecap="round"/></g>`;
      // The arches overlap by design, so a stroke sized for a straight line closes
      // the gaps at the crossings and the run reads as a blob. Thinner only here.
      // Head drawn by hand pointing along +x, for the same reason as in the
      // diagram: a marker on a polyline orients off its last tiny segment. Omitted
      // where the key omits it — §21.1 draws both backward marks with no arrowhead.
      // Same size as the straight rows' marker, and it starts where the line stops.
      g = scaled + (n.end === 'arrow'
        ? `<path d="M ${TIPX} 0 L ${BASEX} -3.8 L ${BASEX} 3.8 Z" fill="${PALETTE.boards}"/>` : '');
    } else if (n.line === 'double') {
      g = `<path d="M 0 -2.6 L ${L - 11} -2.6" fill="none" stroke="${PALETTE.boards}" stroke-width="1.6"/>` +
          `<path d="M 0 2.6 L ${L - 11} 2.6" fill="none" stroke="${PALETTE.boards}" stroke-width="1.6"/>` +
          `<path d="M ${L} 0 L ${L - 11} -7 L ${L - 11} 7 Z" fill="${PALETTE.boards}"/>`;
    } else if (n.line === 'pivot') {
      // PIVOT: a single hook that comes in low, turns, and leaves upward — one
      // inflection, as the key draws it. An S-curve reads as two turns, which is a
      // different move.
      g = `<path d="M ${(L * 0.10).toFixed(1)} -2 C ${(L * 0.10).toFixed(1)} 11, ` +
          `${(L * 0.40).toFixed(1)} 13, ${(L * 0.60).toFixed(1)} 1" ` +
          `fill="none" stroke="${PALETTE.boards}" stroke-width="1.9" stroke-linecap="round"/>` +
          `<path d="M ${(L * 0.60).toFixed(1)} 1 L ${(L * 0.72).toFixed(1)} -11" ` +
          `fill="none" stroke="${PALETTE.boards}" stroke-width="1.9" stroke-linecap="round"/>` +
          `<path d="M ${(L * 0.78).toFixed(1)} -17 L ${(L * 0.635).toFixed(1)} -10.5 ` +
          `L ${(L * 0.745).toFixed(1)} -6.5 Z" fill="${PALETTE.boards}"/>`;
    } else if (n.line === 'none') {
      // STOP: two slashes, no line at all.
      g = `<g stroke="${PALETTE.boards}" stroke-width="2.4" stroke-linecap="round">` +
          `<line x1="${L * 0.34}" y1="7" x2="${L * 0.46}" y2="-7"/>` +
          `<line x1="${L * 0.5}" y1="7" x2="${L * 0.62}" y2="-7"/></g>`;
    } else {
      g = `<path d="M 0 0 L ${L} 0" fill="none" stroke="${PALETTE.boards}" stroke-width="1.9"` +
          (n.dash ? ` stroke-dasharray="${n.dash.split(' ').map((v) => v * 2.2).join(' ')}"` : '') +
          (n.end === 'arrow' ? ' marker-end="url(#ahL)"' : '') + '/>';
      if (n.end === 'bar1') g += `<line x1="${L}" y1="-6" x2="${L}" y2="6" stroke="${PALETTE.boards}" stroke-width="2.2"/>`;
      if (n.end === 'bars2') g += `<line x1="${L}" y1="-6" x2="${L}" y2="6" stroke="${PALETTE.boards}" stroke-width="2.2"/>` +
                                  `<line x1="${L - 5}" y1="-6" x2="${L - 5}" y2="6" stroke="${PALETTE.boards}" stroke-width="2.2"/>`;
      // BODY CHECK and BLOCKING are NOT a mirror pair, and treating them as one was the
      // last of four wrong guesses at the body check (smooth curve, chevron, brace,
      // mirrored arc). Measured off page 32 at 1200 dpi, tracing each mark's centreline:
      //
      //   BLOCKING   one arc, '('. Belly at the line end, both tips ~41px right of it
      //              over a 167px height — a single unbroken curve opening away.
      //   BODY CHECK an S. Upper lobe bulges RIGHT and its tip flicks back LEFT of the
      //              join; lower lobe bulges LEFT and its tip flicks RIGHT. The two
      //              lobes meet exactly at the line's end, and the whole mark has
      //              180-degree rotational symmetry about that point.
      //
      // So the check is a wave standing on the end of the route, not an arc. One arc is
      // the screen; two opposed arcs are the check, and the difference is the whole
      // distinction between shielding a goaltender's eyes and hitting somebody.
      // On the page both marks are the same height (167px and 168px) and the same
      // weight, so they are drawn that way here: half-height 8, stroke 2.1.
      //
      // ⚠️ ONE LABELLED EXAGGERATION, and it does NOT rest on a collision. The page's S
      // bulges 21px peak-to-peak on a 13.5px stroke — about 1.5 stroke widths — because
      // its mark is 12x as tall as it is thick. At the legend's scale the mark is only
      // 7.6x as tall as it is thick, so a faithful 1.5-stroke bulge is a deviation
      // NARROWER THAN THE PEN, and the mark reads as a slightly bowed bar. Nor can that
      // be fixed by thinning the stroke: the bulge is defined as a multiple of it. So the
      // lobes are opened to ~3 stroke widths — the minimum that still reads as two
      // opposed curves — and the honest justification is LEGIBILITY, not collision.
      //
      // An earlier version of this note claimed the faithful mark "renders as a straight
      // vertical bar, which is `suddenstop`". That was wrong: sudden stop is TWO bars,
      // as the notation block above says correctly. A single near-vertical mark at a line
      // end is the Hockey Eastern Ontario CHECKING-PRESSURE glyph, which is in neither
      // key this corpus follows and which the corpus does not draw. By this file's own
      // test — acceptable when it collides with nothing in the key — a faithful body
      // check PASSES. The exaggeration is a legibility choice at this row height, and if
      // the row box is ever made taller it should be reduced toward 1.5.
      if (n.end === 'hook') g += `<path d="M ${L - 1.1} -8 C ${L + 4.3} -6 ${L + 4.3} -1.6 ${L} 0 ` +
                                 `C ${L - 4.3} 1.6 ${L - 4.3} 6 ${L + 1.1} 8" ` +
                                 `fill="none" stroke="${PALETTE.boards}" stroke-width="2.1" stroke-linecap="round"/>`;
      // Tips 3.9 forward of a belly that lands exactly ON the line's end — the page has
      // the tips 41px forward over a half-height of 83.5, and the belly on the line.
      // The control point is placed so the quadratic's midpoint is L, not merely near it;
      // it used to leave the belly 1.5px past the end, which reads as a detached mark.
      if (n.end === 'curve') g += `<path d="M ${L + 3.9} -8 Q ${L - 3.9} 0 ${L + 3.9} 8" ` +
                                  `fill="none" stroke="${PALETTE.boards}" stroke-width="2.1" stroke-linecap="round"/>`;
      if (n.bars) g += [12, 22, 32, 42].map((o) =>
        `<line x1="${o}" y1="-4" x2="${o}" y2="4" stroke="${PALETTE.boards}" stroke-width="1.6"/>`).join('');
      if (n.dropTick) g += `<line x1="${L * 0.45}" y1="-5" x2="${L * 0.45}" y2="5" stroke="${PALETTE.boards}" stroke-width="2"/>` +
                           `<circle cx="${L * 0.52}" cy="0" r="2" fill="${PALETTE.boards}"/>`;

    }
    return `<g transform="translate(${x} ${y})">${g}</g>`;
  };

  const items = rows.map(([kind, text], i) => {
    const x = 8 + (i % 2) * COL, y = 16 + Math.floor(i / 2) * h;
    return sample(kind, x, y) +
      `<text x="${x + 62}" y="${y + 4}" font-size="12" fill="#1b1c1e">${text}</text>`;
  }).join('\n    ');

  // Player glyphs. **Shape carries the POSITION** — circle a forward, triangle a
  // defenceman — and **fill carries the TEAM**, open yours and solid theirs. Same
  // axis as `playSvg` and as the file header, and it must stay that way: this legend
  // is the one place a reader goes to find out, so a legend that disagrees with the
  // renderer is worse than no legend.
  //
  // ⚠️ This comment described shape-carries-POSSESSION, with the fill inverted as well
  // ("filled yours and open theirs"), while the rows below it rendered correctly. It
  // was the last of the stale possession-axis comments in this file. The rows are
  // right; nothing about them needs changing on the strength of a comment.
  //
  // The pylon is here because the prose promises "an X is a pylon and never a
  // player", and a promise about a symbol the key never shows is not a definition.
  const gy = ROWS * h + 20;
  const tri = (cx, cy, fill, stroke) =>
    `<path d="M ${cx} ${cy - 7} L ${cx + 6.5} ${cy + 4.5} L ${cx - 6.5} ${cy + 4.5} Z" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
  // Two facts, two channels: SHAPE is the POSITION, FILL is the TEAM. The legend has
  // to vary ONE channel per row or a reader reads the pair as a single distinction —
  // which is how the previous axis was misread. So the shape row holds the fill
  // constant and the fill row holds the shape constant.
  const INK = PALETTE.boards;
  const glyphs =
    // Shape row: both OPEN, so only the shape varies.
    `<circle cx="14" cy="${gy}" r="6.5" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` +
    tri(34, gy, '#fff', INK) +
    `<text x="46" y="${gy + 4}" font-size="12" fill="${INK}">Circle is a forward; triangle a defenceman</text>` +
    // Fill row: both CIRCLES, so only the fill varies.
    `<circle cx="${8 + COL + 6}" cy="${gy}" r="6.5" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` +
    `<circle cx="${8 + COL + 26}" cy="${gy}" r="6.5" fill="${INK}" stroke="${INK}" stroke-width="1.5"/>` +
    `<text x="${8 + COL + 38}" y="${gy + 4}" font-size="12" fill="${INK}">Open is your team; solid is theirs</text>` +
    // The pylon and the goaltender share the last line. The pylon sat alone before,
    // because on one line with two player channels it overran the viewBox.
    `<g stroke="${INK}" stroke-width="2" stroke-linecap="round">` +
    `<line x1="14" y1="${gy + 22}" x2="24" y2="${gy + 32}"/>` +
    `<line x1="14" y1="${gy + 32}" x2="24" y2="${gy + 22}"/></g>` +
    `<text x="34" y="${gy + 31}" font-size="12" fill="${INK}">A pylon — never a player</text>` +
    // GOALTENDER: a bare letter in both published keys, so the legend shows it bare.
    `<text x="${8 + COL + 10}" y="${gy + 32}" font-size="15" font-weight="700" ` +
    `text-anchor="middle" fill="${INK}">G</text>` +
    `<text x="${8 + COL + 26}" y="${gy + 31}" font-size="12" fill="${INK}">A goaltender</text>` +
    // THE PUCK. Neither key publishes a single-puck symbol, so this row is the corpus's
    // own and is labelled as such in "Reading the diagrams". It is here because most of
    // the diagrams draw a puck — `DIAGRAMS.filter(d => d.puck).length` for the current
    // figure — and a key that omits a symbol its pictures use fails its own purpose.
    // ⚠️ This read "97 diagrams", which was wrong (it is 92, and 97 came from grepping
    // `puck:` including comments). It survived a sweep for the same number thirty lines
    // above because the digits fell across a line break. Third instance of one count.
    // r 2.5 against the legend player's 6.5 = 38%, which is the ratio the DIAGRAMS draw
    // (puck 1.1 against player 2.9). It was 3.2, i.e. 49% — the legend is the one place a
    // reader calibrates the size from, and the body says "about a third the width".
    `<circle cx="14" cy="${gy + 48}" r="2.5" fill="${INK}"/>` +
    `<text x="34" y="${gy + 52}" font-size="12" fill="${INK}">The puck — this guide's own mark</text>`;

  // ⚠️ The provenance below was the ONLY text in the hard-coded <title> this replaces.
  // It is a source attribution and must not be dropped (non-negotiable 4), and `longDesc`
  // returns describe+caption, neither of which carries the section number. So it is appended
  // to the <desc> rather than deleted with the title it used to live in.
  const LEGEND_SOURCES =
    'Line symbols after IIHF Coach Development Program Level I section 21.1; player glyphs after ' +
    'the Hockey Eastern Ontario "International Drill Symbols" sheet.';
  // ⚠️ legendSvg was the THIRD emit site and round 64 patched only two. Its caller's own comment
  // records the lesson for `rink`: "Omitting them here did not degrade the name, it removed it".
  // The same omission left `notation-key` as the one built SVG in the corpus with no <desc> at all,
  // while the site hid its 1,573-char figcaption from assistive technology as a duplicate.
  const _t = shortTitle({ title: opts.title, id: opts.id || 'notation-key',
                          caption: opts.caption, describe: opts.describe })
             || 'The notation key';
  const _d = [longDesc(opts), LEGEND_SOURCES].filter(Boolean).join(' ');
  const height = Math.round((width * H) / VB);
  return hideLabels(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${VB} ${H}"
     font-family="-apple-system, Helvetica Neue, Arial, sans-serif" role="img">
    ${_t ? `<title>${esc(_t)}</title>` : ''}${_d ? `<desc>${esc(_d)}</desc>` : ''}
    <rect x="0" y="0" width="${VB}" height="${H}" fill="#ffffff"/>
    <defs><marker id="ahL" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="${PALETTE.boards}"/></marker></defs>
    ${items}
    ${glyphs}
</svg>`);
}
