#!/usr/bin/env python3
"""check_diagram_labels.py — diagram labels against the player glyphs, by REAL ink extent.

A WORKLIST, NOT A GATE. It has no --strict and should not gain one: a label
grazing a glyph's white halo can be invisible, and a label "nearer" another
player by half a foot may still read as its own because a leader ties it home.
Read every hit at 400 px, 1x, before moving anything.

Why it exists (plan rows from W642, 1 Dec 2026):
  (a) ZONE LABELS ARE CHECKED AGAINST NOTHING. A shaded region's label is drawn
      at its polygon's centroid plus a fixed `labelDx`/`labelDy` nudge, outside
      the label placer, so no collision test ever sees it. Floored, the "goal
      frame" label of net-front-walk-out-direction ran into A1 and the end
      boards and was caught only by eye. And a zone label is painted UNDER the
      routes, the glyph halos and the puck, so whatever it overlaps erases it.
  (b) THE TRIANGLE BLIND SPOT. Every W642 ownership check measured label box to
      glyph centre minus a fixed 2.9 ft. A defender triangle (circumradius 3.6; 4.5 for a two-character id since W646)
      reaches 4 ft (4.9 for the 4.5 triangle) toward its vertices, so a label near a D was under-measured
      and attack-the-seam passed its author. This tool measures to the drawn
      outline: the circle or the triangle path read from the SVG itself, plus
      the stroke.

What it reads: the BUILT SVGs in site/public/diagrams/ (read-only), so run
`node site/scripts/build-diagrams.mjs` first. It says so and exits 0 if the
directory is missing. It does not import rink.mjs, on purpose: the SVG is what a
reader gets, and a renderer edited since the build would answer for a different
picture.

What it recognises (each matches what rink.mjs's playSvg emits):
  * forward:  <circle r="2.9" stroke-width="0.75"> — body ink r 3.275, halo 3.875
  * defender: the triangle <path> with stroke-width="0.8" — body ink outline + 0.4,
              halo outline + 1.0 (GLYPH_INK.triangleHalo)
  * goalie:   the bare bold <text font-size="4.6"> letter — its estimated ink box
  * pylon:    the two-stroke X group — its strokes
  * puck:     <circle r="1.1" fill="#1b1c1e">
  * labels:   <text paint-order="stroke">; ZONE if font-weight="700", else ROLE
  * leaders:  <line stroke-dasharray="0.8 0.8">; routes: black fill="none" <path>s
              and black <line>s outside the ice clip

OWNERSHIP is recovered from the leader where there is one: every leader starts
at its player's anchor and is aimed at the label block's centre (rink.mjs
placeLabels), so the label whose centre lies on the leader's ray beyond its end
is that leader's (the NEAREST such label: mirrored labels can share a ray).
⚠️ A label with NO leader carries no ownership in the SVG, and it is NOT
guessed: nearest-by-centre (the placer's `ownsIt`) named the centre as owner
of "boards-side winger" sitting beside the winger. For those the tool reports
only the nearest and next glyph by ink when they are within AMBIG ft — a reader
has nothing but proximity to go on — and says when nearest-by-centre differs.

⚠️ "NEARER" means nearer by INK, measured from the letters to the drawn
outline. The placer's own `ownsIt` compares label CENTRE to ANCHORS of
LABELLED players only, so an unlabelled player beside a label, or a long label
whose end reaches past another glyph, is legal to the placer and a hit here.
Each row also says when the W642 agents' metric (line box to centre − 2.9 ft)
would have given the opposite answer ("MISSED" / "false alarm").

Ink of a label: one box PER CHARACTER (a line box's empty corners are what
graze a round glyph), descent only under g j p q y , ; ( ). Advance widths from
rink.mjs ADV_KEYS (Helvetica Neue regular) for a role label and from a bold
table measured the same way for a bold zone label; ascent 0.733 em, descent
0.211 em, as rink.mjs inkAvoid. ⚠️ Advance is not ink: side bearings make the
real ink a little narrower, kerning shifts it, and another platform's sans
differs by a few per cent — so a hit under ~0.3 ft is inside the estimate,
and a letter's box corner still over-states round letters: net-front's "g"
scores "over A1's body" where the render shows its tail cut by A1's halo.

"[END ONLY]" marks a NEARER row where, measured from the label's middle, the
owner is nearer: only the label's near end reaches past the rival. ⚠️ It is
triage, NOT a dismissal — the W642 attack-the-seam defect a reviewer caught by
eye scores END ONLY, and so does nz-hinge's label running under an opponent.

Calibrated 3 Dec 2026 (W644) against two W642 cases rebuilt in a scratch dir
from the committed renderer (54c6997f; its HEAD SVGs reproduced byte-for-byte):
"goal frame" at the pre-W642 nudge (3.85, 5.5) scores past the boards by 1.15
ft and into A1; attack-the-seam without its W642-review hints scores NEARER the
"stepped up" D by 1.12 ft where the centre − 2.9 metric said its owner won by
0.22. Both found; the HEAD attack-the-seam is clean.

WHAT IT CANNOT SEE:
  * anything outside these SVGs: the site's CSS (data-label-floor caps desktop
    width but does not move ink), the font the reader actually gets, kerning;
  * whether a hit is legible — a graze on a white halo over white ice is
    invisible, so section (a) separates "body" overlaps from "halo only";
  * which glyph a leaderless label was MEANT for — only that two are close;
  * a label that is nearest its owner and still reads as someone else's because
    of a route, an arrowhead or the caption — that is a reader's judgement;
  * role labels against routes, paint or each other (the placer tests those;
    check_label_paint covers paint, check_leaders covers leaders);
  * the vocabulary-overlay rink maps' dots, which are not player glyphs.

Usage:
    python3 scripts/check_diagram_labels.py               # every built diagram
    python3 scripts/check_diagram_labels.py --id net-front-walk-out-direction
    python3 scripts/check_diagram_labels.py --tie 0.5     # also list ownership margins within 0.5 ft
    python3 scripts/check_diagram_labels.py --dir <path>  # read SVGs from another directory
"""
from __future__ import annotations

import argparse
import math
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIAGRAMS = ROOT / "site" / "public" / "diagrams"

ATTR = re.compile(r'([\w:-]+)="([^"]*)"')
INK = "#1b1c1e"

# rink.mjs ADV_KEYS, thousandths of an em. Must move with it.
_ADV_KEYS = {
    "lower": ("abcdefghijklmnopqrstuvwxyz", "537 593 537 593 537 296 574 556 222 222 519 222 853 556 574 593 593 333 500 315 556 500 758 518 500 480"),
    "upper": ("ABCDEFGHIJKLMNOPQRSTUVWXYZ", "648 685 722 704 611 574 759 722 259 519 667 556 871 722 760 648 760 685 648 574 722 611 926 611 648 611"),
    "digit": ("0123456789", "556 556 556 556 556 556 556 556 556 556"),
    "punct": (" ,.-/:;'’‘!?()&—–“”\"", "278 278 278 389 333 278 278 278 278 278 259 556 259 259 630 1000 500 426 426 426"),
}
# The same characters in HelveticaNeue-Bold, for the bold zone labels. Measured here on
# 3 Dec 2026 with CoreText (NSString sizeWithAttributes at 1000 pt, via osascript JXA); the
# same call on HelveticaNeue reproduces every number in the regular table above, which is
# the validation. Bold runs 1.066-1.078x the regular width on the corpus's zone labels.
_ADV_BOLD = {
    "lower": "574 611 574 611 574 333 611 593 258 278 574 258 906 593 611 611 611 389 537 352 593 520 814 537 519 519",
    "upper": "685 704 741 741 648 593 759 741 295 556 722 593 907 741 778 667 778 722 649 611 741 630 944 667 667 648",
    "digit": "556 556 556 556 556 556 556 556 556 556",
    "punct": "278 278 278 407 371 278 278 278 278 278 278 556 296 296 685 1000 500 463 463 463",
}
ADV = {c: int(w) / 1000 for cs, ws in _ADV_KEYS.values() for c, w in zip(cs, ws.split())}
ADV_BOLD = {c: int(w) / 1000 for k, (cs, _) in _ADV_KEYS.items() for c, w in zip(cs, _ADV_BOLD[k].split())}
INK_PAD = 0.05
ASCENT, DESCENT = 0.733, 0.211

# Glyph ink outsets, read off rink.mjs playSvg's branches (GLYPH_INK / bodyReach). Must move with them.
FWD_R = 2.9
FWD_BODY = FWD_R + 0.75 / 2      # 3.275: fill plus outline
FWD_HALO = FWD_R + 1.95 / 2      # 3.875: the white ring
TRI_BODY = 0.8 / 2               # beyond the triangle outline
TRI_HALO = 2.0 / 2
PUCK_R = 1.1
G_FS, G_DY, G_W = 4.6, 1.6, 0.759  # goalie letter: font-size, baseline below anchor, bold G advance
OLD_R = 2.9                      # the W642 agents' fixed radius, for the blind-spot comparison

ZONE_NEAR = 1.0   # (b) for a zone label: a glyph body this close (ft) may claim it as a role label
AMBIG = 1.0       # (b) for a leaderless label: nearest and next glyph within this many ft is ambiguous
TIE_EPS = 0.05    # (b) margins this small are a tie (mirror-image placements score 0.00), not NEARER


def attrs(tag: str) -> dict[str, str]:
    return dict(ATTR.findall(tag))


def ink_half(text: str, fs: float, bold: bool) -> float:
    table = ADV_BOLD if bold else ADV
    return (sum(table.get(c, 0.6) for c in text) / 2 + INK_PAD) * fs


# ---------------------------------------------------------------- geometry

def seg_seg_dist(p, q, r, s) -> float:
    def ori(a, b, c):
        return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    d1, d2, d3, d4 = ori(p, q, r), ori(p, q, s), ori(r, s, p), ori(r, s, q)
    if ((d1 > 0) != (d2 > 0)) and ((d3 > 0) != (d4 > 0)) and d1 and d2 and d3 and d4:
        return 0.0
    return min(pt_seg(p, r, s), pt_seg(q, r, s), pt_seg(r, p, q), pt_seg(s, p, q))


def pt_seg(p, a, b) -> float:
    ex, ey = b[0] - a[0], b[1] - a[1]
    L = ex * ex + ey * ey
    k = 0.0 if not L else max(0.0, min(1.0, ((p[0] - a[0]) * ex + (p[1] - a[1]) * ey) / L))
    return math.hypot(p[0] - a[0] - ex * k, p[1] - a[1] - ey * k)


def in_poly(p, poly) -> bool:
    x, y = p
    inside = False
    for i in range(len(poly)):
        (x1, y1), (x2, y2) = poly[i], poly[(i + 1) % len(poly)]
        if (y1 > y) != (y2 > y) and x < x1 + (y - y1) * (x2 - x1) / (y2 - y1):
            inside = not inside
    return inside


def box_poly(b):
    x0, y0, x1, y1 = b
    return [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]


def dist_box_point(b, p) -> float:
    x0, y0, x1, y1 = b
    return math.hypot(max(x0 - p[0], 0, p[0] - x1), max(y0 - p[1], 0, p[1] - y1))


def dist_box_poly(b, poly) -> float:
    """0 when they overlap; otherwise the least gap."""
    bp = box_poly(b)
    if any(in_poly(v, poly) for v in bp) or any(dist_box_point(b, v) == 0 for v in poly):
        return 0.0
    return min(seg_seg_dist(bp[i], bp[(i + 1) % 4], poly[j], poly[(j + 1) % len(poly)])
               for i in range(4) for j in range(len(poly)))


def dist_box_segs(b, segs) -> float:
    bp = box_poly(b)
    best = math.inf
    for a, c in segs:
        if dist_box_point(b, a) == 0:
            return 0.0
        for i in range(4):
            best = min(best, seg_seg_dist(a, c, bp[i], bp[(i + 1) % 4]))
    return best


# ---------------------------------------------------------------- SVG parsing

class Glyph:
    def __init__(self, kind, anchor, gid, core):
        self.kind, self.anchor, self.id, self.core = kind, anchor, gid, core  # core: ('circle', r) | ('poly', pts) | ('box', b) | ('segs', s)

    def core_dist(self, b) -> float:
        k, v = self.core
        # SIGNED: negative is how far the box reaches INSIDE the outline, so an overlap
        # reports its depth rather than a flat "touches".
        if k == "circle":
            return dist_box_point(b, self.anchor) - v
        if k == "poly":
            d = dist_box_poly(b, v)
            if d > 0:
                return d
            x0, y0, x1, y1 = b
            depth = 0.0
            for i in range(21):
                for j in range(9):
                    p = (x0 + (x1 - x0) * i / 20, y0 + (y1 - y0) * j / 8)
                    if in_poly(p, v):
                        depth = max(depth, min(pt_seg(p, v[n], v[(n + 1) % len(v)]) for n in range(len(v))))
            return -depth
        if k == "box":
            x0, y0, x1, y1 = b
            X0, Y0, X1, Y1 = v
            return math.hypot(max(X0 - x1, 0, x0 - X1), max(Y0 - y1, 0, y0 - Y1))
        return dist_box_segs(b, v)

    def gap(self, b, which="body") -> float:
        """Ink gap from box b to this glyph, ft; <= 0 means the box touches the ink."""
        d = self.core_dist(b)
        if self.kind == "F":
            return d - (FWD_BODY - FWD_R if which == "body" else FWD_HALO - FWD_R)
        if self.kind == "D":
            return d - (TRI_BODY if which == "body" else TRI_HALO)
        if self.kind == "pylon":
            return d - 0.45
        return d   # goalie letter (no halo), puck

    def old_gap(self, b) -> float:
        return dist_box_point(b, self.anchor) - OLD_R

    def name(self) -> str:
        return f"{self.id or '?'}({self.kind}@{self.anchor[0]:.1f},{self.anchor[1]:.1f})"


def glyph_id_after(svg: str, end: int) -> str:
    m = re.match(r'\s*<text\b[^>]*font-weight="700"[^>]*>([^<]*)</text>', svg[end:])
    return m.group(1).strip() if m else ""


def parse_glyphs(svg: str):
    glyphs = []
    for m in re.finditer(r"<circle\b([^>]*)/>", svg):
        a = attrs(m.group(1))
        if a.get("r") == "2.9" and a.get("stroke-width") == "0.75" and a.get("fill") != "none":
            c = (float(a["cx"]), float(a["cy"]))
            glyphs.append(Glyph("F", c, glyph_id_after(svg, m.end()), ("circle", FWD_R)))
    for m in re.finditer(r"<path\b([^>]*)/>", svg):
        a = attrs(m.group(1))
        if a.get("stroke-width") != "0.8" or a.get("fill") == "none" or a.get("stroke-linejoin") != "round":
            continue
        nums = [float(n) for n in re.findall(r"-?\d+(?:\.\d+)?", a.get("d", ""))]
        if len(nums) != 6:
            continue
        pts = [(nums[0], nums[1]), (nums[2], nums[3]), (nums[4], nums[5])]
        cen = (sum(p[0] for p in pts) / 3, sum(p[1] for p in pts) / 3)
        glyphs.append(Glyph("D", cen, glyph_id_after(svg, m.end()), ("poly", pts)))
    for m in re.finditer(r"<text\b([^>]*)>([^<]*)</text>", svg):
        a = attrs(m.group(1))
        if a.get("font-size") == "4.6" and a.get("font-weight") == "700" and "paint-order" not in a:
            x, y = float(a["x"]), float(a["y"])
            w = G_W * G_FS * max(1, len(m.group(2).strip())) / 2
            glyphs.append(Glyph("G", (x, y - G_DY), m.group(2).strip(),
                                ("box", (x - w, y - 0.72 * G_FS, x + w, y))))
    for m in re.finditer(r'<g stroke="[^"]*" stroke-width="0.9" stroke-linecap="round">(.*?)</g>', svg, re.S):
        segs = []
        for ln in re.finditer(r"<line\b([^>]*)/>", m.group(1)):
            a = attrs(ln.group(1))
            segs.append(((float(a["x1"]), float(a["y1"])), (float(a["x2"]), float(a["y2"]))))
        if segs:
            xs = [p[0] for s in segs for p in s]; ys = [p[1] for s in segs for p in s]
            glyphs.append(Glyph("pylon", ((min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2), "X", ("segs", segs)))
    return glyphs


def parse_pucks(svg: str):
    out = []
    for m in re.finditer(r"<circle\b([^>]*)/>", svg):
        a = attrs(m.group(1))
        if a.get("r") == "1.1" and a.get("fill") == INK:
            out.append((float(a["cx"]), float(a["cy"])))
    return out


def parse_labels(svg: str):
    """Each label: dict(text, zone, lines=[box...], box=union, centre)."""
    out = []
    for m in re.finditer(r"<text\b([^>]*)>(.*?)</text>", svg, re.S):
        a = attrs(m.group(1))
        if a.get("paint-order") != "stroke":
            continue
        try:
            x, y, fs = float(a["x"]), float(a["y"]), float(a["font-size"])
        except (KeyError, ValueError):
            continue
        zone = a.get("font-weight") == "700"
        body = m.group(2)
        if "<tspan" in body:
            parts = [({**a, **attrs(t.group(1))}, t.group(2)) for t in
                     re.finditer(r"<tspan\b([^>]*)>([^<]*)</tspan>", body)]
        else:
            parts = [(a, re.sub(r"<[^>]+>", "", body))]
        boxes, words, ink = [], [], []
        for pa, raw in parts:
            t = raw.strip()
            if not t:
                continue
            lx, ly = float(pa.get("x", x)), float(pa.get("y", y))
            hw = ink_half(t, fs, zone)
            anc = a.get("text-anchor", "start")
            x0 = lx - hw if anc == "middle" else (lx - 2 * hw if anc == "end" else lx)
            boxes.append((x0, ly - ASCENT * fs, x0 + 2 * hw, ly + DESCENT * fs))
            words.append(t)
            # Per-CHARACTER ink boxes: a line box's corners are mostly empty, and a corner
            # is exactly what grazes a round glyph. Descent only under a descending letter
            # (rink.mjs's knock-out test uses the same set); spaces carry no ink.
            table = ADV_BOLD if zone else ADV
            cx = x0 + INK_PAD * fs
            for ch in t:
                w = table.get(ch, 0.6) * fs
                if not ch.isspace():
                    desc = DESCENT * fs if ch in "gjpqy,;()" else 0.0
                    ink.append((cx, ly - ASCENT * fs, cx + w, ly + desc))
                cx += w
        if not boxes:
            continue
        ub = (min(b[0] for b in boxes), min(b[1] for b in boxes), max(b[2] for b in boxes), max(b[3] for b in boxes))
        # The placer's `put`: x, and the baseline (one line) or the mid-point of the baselines (two).
        cy = y if len(parts) == 1 else sum(float(pa.get("y", y)) for pa, _ in parts) / len(parts)
        out.append({"text": " / ".join(words), "zone": zone, "lines": boxes, "ink": ink, "box": ub,
                    "put": (x, cy), "fs": fs})
    return out


def parse_leaders(svg: str):
    out = []
    for m in re.finditer(r"<line\b([^>]*)/>", svg):
        a = attrs(m.group(1))
        if a.get("stroke-dasharray") == "0.8 0.8":
            out.append(tuple(float(a[k]) for k in ("x1", "y1", "x2", "y2")))
    return out


def _path_segments(d: str):
    toks = re.findall(r"[MLQCAZmlqcaz]|-?\d+(?:\.\d+)?(?:e-?\d+)?", d)
    segs, cur, start, i, cmd = [], None, None, 0, None
    num = lambda k: float(toks[k])
    while i < len(toks):
        t = toks[i]
        if t.isalpha():
            cmd = t; i += 1
            if t in "Zz" and cur is not None:
                segs.append((cur, start)); cur = start
            continue
        if cmd == "M":
            cur = start = (num(i), num(i + 1)); i += 2; cmd = "L"
        elif cmd == "L":
            nxt = (num(i), num(i + 1)); segs.append((cur, nxt)); cur = nxt; i += 2
        elif cmd == "Q":
            c, e = (num(i), num(i + 1)), (num(i + 2), num(i + 3)); i += 4
            prev = cur
            for k in range(1, 13):
                t_ = k / 12
                p = ((1 - t_) ** 2 * cur[0] + 2 * (1 - t_) * t_ * c[0] + t_ ** 2 * e[0],
                     (1 - t_) ** 2 * cur[1] + 2 * (1 - t_) * t_ * c[1] + t_ ** 2 * e[1])
                segs.append((prev, p)); prev = p
            cur = e
        elif cmd == "C":
            c1, c2, e = (num(i), num(i + 1)), (num(i + 2), num(i + 3)), (num(i + 4), num(i + 5)); i += 6
            prev = cur
            for k in range(1, 17):
                t_ = k / 16; u = 1 - t_
                p = (u ** 3 * cur[0] + 3 * u * u * t_ * c1[0] + 3 * u * t_ * t_ * c2[0] + t_ ** 3 * e[0],
                     u ** 3 * cur[1] + 3 * u * u * t_ * c1[1] + 3 * u * t_ * t_ * c2[1] + t_ ** 3 * e[1])
                segs.append((prev, p)); prev = p
            cur = e
        elif cmd == "A":   # small skating arcs: taken as their chord
            nxt = (num(i + 5), num(i + 6)); segs.append((cur, nxt)); cur = nxt; i += 7
        else:
            i += 1
    return segs


def parse_routes(svg: str):
    """Black route ink painted over zone labels: fill="none" paths and black lines outside the ice clip."""
    cut = svg.find("</g>")          # the ice clip group closes before zones/routes/players
    tail = svg[cut:] if cut >= 0 else svg
    segs = []
    for m in re.finditer(r"<path\b([^>]*)/>", tail):
        a = attrs(m.group(1))
        if a.get("stroke") == INK and a.get("fill") == "none":
            hw = float(a.get("stroke-width", 0.7)) / 2
            segs += [(s, hw) for s in _path_segments(a.get("d", ""))]
    for m in re.finditer(r"<line\b([^>]*)/>", tail):
        a = attrs(m.group(1))
        if a.get("stroke") == INK:
            hw = float(a.get("stroke-width", 0.7)) / 2
            segs.append((((float(a["x1"]), float(a["y1"])), (float(a["x2"]), float(a["y2"]))), hw))
    return segs


def parse_frame(svg: str):
    vb = re.search(r'viewBox="([^"]+)"', svg)
    view = tuple(float(v) for v in vb.group(1).split()) if vb else None
    rink = None
    m = re.search(r'<rect\b([^>]*\brx="[^"]+"[^>]*)/>', svg)
    if m:
        a = attrs(m.group(1))
        rink = (float(a["x"]), float(a["y"]), float(a["width"]), float(a["height"]), float(a["rx"]),
                float(a.get("stroke-width", 0.6)))
    return view, rink


def past_boards(b, rink) -> float:
    """How far (ft) the box reaches past the boards' inner edge; 0 if it does not."""
    x, y, w, h, rx, sw = rink
    inset = sw / 2
    X0, Y0, X1, Y1 = x + inset, y + inset, x + w - inset, y + h - inset
    R = rx - inset
    worst = 0.0
    for px in (b[0], b[2]):
        for py in (b[1], b[3]):
            out = max(X0 - px, px - X1, Y0 - py, py - Y1, 0)
            cx = min(max(px, X0 + R), X1 - R); cy = min(max(py, Y0 + R), Y1 - R)
            if (px < X0 + R or px > X1 - R) and (py < Y0 + R or py > Y1 - R):
                out = max(out, math.hypot(px - cx, py - cy) - R)
            worst = max(worst, out)
    return worst


def past_view(b, view) -> float:
    vx, vy, vw, vh = view
    return max(vx - b[0], b[2] - (vx + vw), vy - b[1], b[3] - (vy + vh), 0)


# ---------------------------------------------------------------- ownership

def owners(labels, leaders, glyphs):
    """label index -> (glyph, how). 'leader' when a leader ties it; else nearest anchor by centre."""
    res = {}
    for x1, y1, x2, y2 in leaders:
        g = min(glyphs, key=lambda g: math.hypot(g.anchor[0] - x1, g.anchor[1] - y1), default=None)
        if g is None or math.hypot(g.anchor[0] - x1, g.anchor[1] - y1) > 0.05:
            continue
        ux, uy = x2 - x1, y2 - y1
        L = math.hypot(ux, uy)
        if not L:
            continue
        best = None
        for i, lab in enumerate(labels):
            if lab["zone"]:
                continue
            px, py = lab["put"][0] - x1, lab["put"][1] - y1
            along = (px * ux + py * uy) / L
            off = abs(px * uy - py * ux) / L
            # The NEAREST label on the ray, not the most collinear: two labels can sit on one
            # line (mirrored half-walls at x 69), and the far one is someone else's.
            if along >= L - 0.05 and off < 0.1 and (best is None or along < best[0]):
                best = (along, i)
        if best:
            res[best[1]] = (g, "leader")
    # A label with no leader carries no ownership in the SVG. It is NOT guessed: an earlier
    # version gave it the nearest anchor by centre (the placer's `ownsIt`), and that named the
    # centre "C" as the owner of "boards-side winger" sitting beside the winger. See check().
    return res


# ---------------------------------------------------------------- checks

def check(svg: str, tie: float):
    glyphs = parse_glyphs(svg)
    pucks = parse_pucks(svg)
    labels = parse_labels(svg)
    leaders = parse_leaders(svg)
    routes = parse_routes(svg)
    view, rink = parse_frame(svg)
    a_hits, b_hits = [], []

    for lab in labels:
        if not lab["zone"]:
            continue
        what = []
        ink = lab["ink"]
        for g in glyphs:
            gb = min(g.gap(b, "body") for b in ink)
            gh = min(g.gap(b, "halo") for b in ink)
            if gb <= 0:
                what.append(f"over {g.name()} body by {-gb:.2f} ft")
            elif gh <= 0:
                what.append(f"under {g.name()} halo only (letters {gb:.2f} ft clear of the body)")
        for p in pucks:
            if min(dist_box_point(b, p) for b in ink) - PUCK_R <= 0:
                what.append(f"under the puck at ({p[0]:.1f},{p[1]:.1f})")
        if any(dist_box_segs(b, [seg]) - hw <= 0 for seg, hw in routes for b in ink):
            what.append("crossed by route ink")
        if rink:
            pb = max(past_boards(b, rink) for b in ink)
            if pb > 0:
                what.append(f"past the boards by {pb:.2f} ft")
        if view:
            pv = max(past_view(b, view) for b in ink)
            if pv > 0:
                what.append(f"past the picture edge by {pv:.2f} ft")
        if what:
            a_hits.append((lab["text"], what))

    own = owners(labels, leaders, glyphs)
    for i, lab in enumerate(labels):
        if not glyphs:
            continue
        box = lab["box"]
        gap = lambda g: min(g.gap(b) for b in lab["ink"])
        ranked = sorted(glyphs, key=gap)
        old = lambda g: min(g.old_gap(b) for b in lab["lines"])
        if lab["zone"]:
            g = ranked[0]
            if 0 < gap(g) <= ZONE_NEAR:
                b_hits.append(("zone", lab["text"], f"zone label {gap(g):.2f} ft from {g.name()}'s body "
                               "— may read as its role label", None))
            continue
        if i not in own:
            # No leader: report the nearest and second-nearest glyph by ink when they are
            # within AMBIG ft of each other — a reader has nothing but proximity to go on.
            cand = [g for g in ranked if g.kind != "pylon"]
            if len(cand) >= 2 and gap(cand[1]) - gap(cand[0]) < AMBIG:
                near_c = min(glyphs, key=lambda g: math.hypot(g.anchor[0] - lab["put"][0], g.anchor[1] - lab["put"][1]))
                note = "" if near_c is cand[0] else f" [nearest by CENTRE is {near_c.name()}]"
                b_hits.append(("no leader", lab["text"],
                               f"nearest {cand[0].name()} ink gap {gap(cand[0]):.2f}; next {cand[1].name()} "
                               f"{gap(cand[1]):.2f}; margin {gap(cand[1]) - gap(cand[0]):.2f} ft{note}", "none"))
            continue
        og, how = own[i]
        others = [g for g in ranked if g is not og and g.kind != "pylon"]
        if not others:
            continue
        rival = others[0]
        margin = gap(og) - gap(rival)          # > 0: a rival is nearer by ink
        old_margin = old(og) - min(old(g) for g in glyphs if g is not og)
        if margin > TIE_EPS or (tie and margin > -tie):
            flag = "NEARER" if margin > TIE_EPS else "tie"
            note = ""
            if (margin > TIE_EPS) != (old_margin > TIE_EPS):
                note = f" [centre−2.9 metric says margin {old_margin:+.2f}: {'MISSED' if margin > TIE_EPS else 'false alarm'}]"
            # Triage: is it the label's BULK that sits nearer the rival, or only its nearest
            # letter (a long label whose end runs past another glyph)? Measured from the
            # middle of the label's box to each outline.
            mx, my = (box[0] + box[2]) / 2, (box[1] + box[3]) / 2
            mid = (mx, my, mx, my)
            cmargin = og.gap(mid) - rival.gap(mid)
            if flag == "NEARER" and cmargin <= 0:
                note += f" [END ONLY: from the label's middle its owner is nearer by {-cmargin:.2f}]"
            b_hits.append((flag, lab["text"],
                           f"owner {og.name()} ({how}) ink gap {gap(og):.2f}; {rival.name()} {gap(rival):.2f}; "
                           f"margin {margin:+.2f} ft{note}", how))
    return a_hits, b_hits, len(labels), sum(l["zone"] for l in labels)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--id", help="check one diagram id only")
    ap.add_argument("--dir", help="read SVGs from this directory instead of site/public/diagrams")
    ap.add_argument("--tie", type=float, default=0.0,
                    help="also list role labels whose owner is nearest by less than this many ft (default 0: only NEARER)")
    args = ap.parse_args()
    d = Path(args.dir) if args.dir else DIAGRAMS
    if not d.is_dir():
        print(f"check_diagram_labels: {d} is missing — run `node site/scripts/build-diagrams.mjs` first. Nothing checked.")
        return 0
    files = sorted(d.glob("*.svg"))
    if args.id:
        files = [f for f in files if f.stem == args.id]
        if not files:
            print(f"check_diagram_labels: no built diagram '{args.id}'.")
            return 0
    na = nb = nlab = nzone = 0
    inferred = 0
    print("(a) ZONE labels over glyph ink, the puck, route ink, the boards or the picture edge:")
    rows_b = []
    for f in files:
        a_hits, b_hits, nl, nz = check(f.read_text(encoding="utf-8"), args.tie)
        nlab += nl; nzone += nz
        for text, what in a_hits:
            na += 1
            print(f"  {f.stem}: \"{text}\" — " + "; ".join(what))
        for row in b_hits:
            rows_b.append((f.stem, *row))
    print("\n(b) labels nearer, by drawn ink, to a glyph other than their owner"
          + (f" (and ties within {args.tie} ft)" if args.tie else "") + ":")
    for stem, flag, text, msg, how in rows_b:
        nb += flag == "NEARER"
        inferred += flag == "no leader"
        print(f"  {stem}: [{flag}] \"{text}\" — {msg}")
    print(f"\ncheck_diagram_labels: {len(files)} diagram(s), {nlab} label(s) ({nzone} zone); "
          f"(a) {na} zone label(s) hit; (b) {nb} NEARER another glyph than the leader's owner, "
          f"{inferred} leaderless and ambiguous within {AMBIG} ft. "
          "A worklist — read each at 400 px, 1x; widths are estimated, not measured.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
