#!/usr/bin/env python3
"""Report shaded ZONE POLYGONS that disagree about the region they name.

WHY THIS EXISTS
---------------
`positions.mjs` shaded a band labelled "the high slot" across **660 square
feet**, cutting through both end-zone faceoff circles, while the owning
glossary and a third module drew the same label at **210 square feet** -- the
ice *between* the circles. 3.14x the region the corpus defines, under captions
that said "between the dots and the top of the circles".

⚠️ **It passed every gate this project has.** `check_geometry.py` validates
named POINTS -- its only slot assertion is that the slot's x exceeds the top of
the circle. `check-arrivals.mjs` reads routes and never looks at `zones` at
all. The defect was found by a reviewer comparing two polygons in a table, and
it had already been written down, correctly, in a comment in a neighbouring
module, where it sat unactioned while the file it described was edited.

The cause is structural and will recur: **three modules define their own
`HIGH_SLOT` constant**, two define `CIRCLE_EDGE`, three define `CIRCLE_RADIUS`.
Nothing makes them agree.

WHAT IT READS
-------------
The BUILT SVGs in `site/public/diagrams/`, not the `.mjs` sources -- so it sees
the **final resolved coordinates the reader actually gets**, after every `at:`
/ `dx:` / `dy:` anchor has been evaluated. A polygon is paired with the `<text>`
label that immediately follows it, which is how the renderer emits them.

⚠️ `site/public/diagrams/` is GITIGNORED and only exists after a build. Run
`node site/scripts/build-diagrams.mjs` first (~6 minutes). If the directory is
missing this exits 0 with a message rather than pretending the corpus is clean
-- a checker that passes because it found nothing to check is the trap this
project has hit with `crt6.txt` and with a 30-byte extraction.

⚠️ **THIS IS A WORKLIST, NOT A GATE.** It has no `--strict` and should not gain
one until the corpus has been clean for a round. Two labels can legitimately
differ: a region drawn at one end of a half-rink sheet and mirrored at the
other, or a label reused for a genuinely different area in a diagram about
something else. **Read every hit.** The corpus's own history is that four
sweeps in one round would each have damaged correct text.

WHAT IT CANNOT SEE
------------------
* Whether a polygon matches its OWNER DOCUMENT's definition. It compares
  diagrams to each other, so a region drawn consistently wrong everywhere is
  invisible. Only reading `content/foundation/rink_map.md` settles that.
  (This line named `rink_map_and_glossary.md` until 16 Sep 2026; that file was
  split into `rink_map.md` + `language_and_glossary.md` by commit fd9e903 and
  has not existed since. Regions are `rink_map.md`'s.)
* A zone with no text label, or one whose label is emitted elsewhere.
* Whether the label is the right name for the region at all.
"""

from __future__ import annotations

import argparse
import re
import sys
from collections import defaultdict

from pathlib import Path

SVG_DIR = Path(__file__).resolve().parent.parent / "site" / "public" / "diagrams"

#: Intersection-over-union above which two differently-named zones are judged to
#: be the SAME region under two names. 0.7 is deliberately high: this asks "same
#: ice, different name", not "one inside the other". A first attempt used
#: overlap-of-the-smaller at 0.6 and returned 45 pairs, essentially all correct
#: nesting. A reporting threshold on a worklist, never a pass/fail line.
OVERLAP_THRESHOLD = 0.7

#: The renderer emits a zone as a polygon immediately followed by its centroid
#: label. Anchored to that adjacency rather than to a class, because the fill is
#: an inline rgba() string with no stable hook.
ZONE_RE = re.compile(
    r'<polygon\s+points="(?P<points>[^"]+)"(?P<attrs>[^>]*)/>\s*'
    r'<text[^>]*>(?P<label>[^<]+)</text>'
)

#: A polygon with NEITHER fill NOR stroke draws nothing -- the renderer still
#: emits it so that a <text> label lands at the vertex mean, which is how a
#: module places a caption without shading anything.
#: ⚠️  MEASURED 10 September 2026: counting these over-reported the zone total
#:     and manufactured a "'goalmouth' vs 'no goalie' -- 100% the same ice" pair
#:     out of one real zone and one invisible label carrier. A reviewer had to
#:     open the module to find that NOTHING IS DRAWN there.
#: ⚠️  BOTH SYNTAXES. The renderer emits ATTRIBUTES (`fill="none" stroke="none"`),
#:     not a CSS style string -- a first version of this guard looked only for
#:     `fill: none` and silently skipped nothing, which is a false pass in the shape
#:     this whole file exists to prevent. Match either form.
INVISIBLE = (
    re.compile(r"""fill\s*[:=]\s*["']?\s*none""", re.I),
    re.compile(r"""stroke\s*[:=]\s*["']?\s*none""", re.I),
)


def draws_nothing(attrs: str) -> bool:
    """True when the polygon is a label anchor rather than a shaded region."""
    return all(rx.search(attrs) for rx in INVISIBLE)


def normalise(points: str) -> tuple[tuple[float, float], ...]:
    """'54.00,-7.00 69.00,-7.00' -> ((54.0, -7.0), (69.0, -7.0)).

    Rounded to 2dp because the renderer already formats to 2dp; comparing the
    strings directly would report a difference between "7" and "7.00".
    """
    out = []
    for pair in points.split():
        x, _, y = pair.partition(",")
        out.append((round(float(x), 2), round(float(y), 2)))
    # ⚠️  ROTATE TO THE LEXICOGRAPHICALLY SMALLEST VERTEX. The same region written
    #     from a different starting corner is the SAME REGION, but a raw tuple keys
    #     as a different one. ⚠️  MEASURED 10 September 2026: 'home plate' was
    #     reported as "drawn as more than one region" at IDENTICAL area and IDENTICAL
    #     centre, and the two polygons turned out to be THE SAME SIX VERTICES in a
    #     different rotation of the winding order. A permanent false positive, and a
    #     reviewer spent a render proving it was nothing.
    #     ⚠️  Rotation only, NOT reversal -- a polygon wound the other way round is
    #     still the same ice, but a MIRRORED one has sign-flipped coordinates and must
    #     keep reporting, because that is the legitimate other-end-of-the-rink case
    #     this tool is documented to allow.
    if out:
        k = min(range(len(out)), key=lambda i: out[i])
        out = out[k:] + out[:k]
    return tuple(out)


def area(poly: tuple[tuple[float, float], ...]) -> float:
    """Shoelace. Reported so a divergence carries its magnitude.

    The high-slot defect was 660 sq ft against 210 -- a ratio, not a nudge, and
    the ratio is what made it obvious once anyone looked.

    ⚠️ AREA EQUALITY IS NOT REGION EQUALITY, and reporting area alone was
    briefly misleading here: two polygons labelled "the middle" came back at
    1276 and 1232 sq ft -- "1.04x", which reads as agreement -- while sitting
    in DIFFERENT PLACES, overlapping over 15 ft of spans 29 ft and 44 ft long.
    That pair is legitimate, but for a different reason than this docstring
    gave until 16 Sep 2026. It said the glossary defines "the middle" as a
    DIRECTION. It does not: rink_map.md:483 reads "**Middle** = the central
    lane." ⚠️ A LANE HAS A WIDTH AND NO STATED LENGTH -- so the four polygons
    labelled "the middle" are right to agree on width (all are y +/-22, the
    faceoff-dot lines) and free to differ in length, which is what they do.
    The old wording would have licensed WIDTH divergence, which is the one
    dimension they must not differ in. The error had already propagated into
    risk_management.mjs's comment. Hence
    `centroid` below: separation is reported next to area so a future reader is
    not told two disjoint regions nearly match.
    """
    n = len(poly)
    if n < 3:
        return 0.0
    s = sum(poly[i][0] * poly[(i + 1) % n][1] - poly[(i + 1) % n][0] * poly[i][1]
            for i in range(n))
    return abs(s) / 2.0


def bbox(poly: tuple[tuple[float, float], ...]) -> tuple[float, float, float, float]:
    xs = [x for x, _ in poly]
    ys = [y for _, y in poly]
    return min(xs), min(ys), max(xs), max(ys)


def overlap_fraction(a: tuple, b: tuple) -> float:
    """Bounding-box intersection over UNION -- i.e. "are these the same region?"

    ⚠️ The first version of this divided by the SMALLER box instead, reasoning
    that a small band inside a larger one is worth reporting. That produced 45
    pairs, essentially all of them correct nesting -- 'goalmouth' inside 'home
    plate' scores 100% and always will, because it IS inside it. Dividing by
    the union asks the question actually worth asking: two names for the SAME
    ice. Containment is a different question and this tool does not ask it.

    Bounding boxes rather than true polygon intersection because every shaded
    zone in this corpus is an axis-aligned rectangle -- if that stops being
    true this over-reports rather than under-reports, which is the right
    direction for a worklist.
    """
    ax0, ay0, ax1, ay1 = bbox(a)
    bx0, by0, bx1, by1 = bbox(b)
    ix = max(0.0, min(ax1, bx1) - max(ax0, bx0))
    iy = max(0.0, min(ay1, by1) - max(ay0, by0))
    inter = ix * iy
    union = ((ax1 - ax0) * (ay1 - ay0)) + ((bx1 - bx0) * (by1 - by0)) - inter
    return inter / union if union else 0.0


def centroid(poly: tuple[tuple[float, float], ...]) -> tuple[float, float]:
    """Vertex mean -- deliberately NOT the area centroid.

    Every zone the renderer emits is a convex quad or a simple band, where the
    two agree closely, and the vertex mean cannot divide by a zero area on a
    degenerate polygon the way the shoelace formulation can.
    """
    return (sum(x for x, _ in poly) / len(poly), sum(y for _, y in poly) / len(poly))


def main(argv: list[str] | None = None) -> int:
    # ⚠️ No options yet, but parse anyway: before 22 Oct 2026 an unknown flag
    # (`--bogus`, a guessed `--file`) was ignored and the whole run exited 0, so
    # a brief that thought it had narrowed the check got a full run and a
    # "pass" it could not tell apart (plan row 56e). argparse exits 2 instead.
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.parse_args(argv)

    if not SVG_DIR.is_dir():
        print(f"check_zones: {SVG_DIR} does not exist -- run "
              f"`node site/scripts/build-diagrams.mjs` first.")
        print("check_zones: nothing checked. This is NOT a pass.")
        return 0

    svgs = sorted(SVG_DIR.glob("*.svg"))
    if not svgs:
        print(f"check_zones: no SVGs in {SVG_DIR}. This is NOT a pass.")
        return 0

    by_label: dict[str, dict[tuple, list[str]]] = defaultdict(lambda: defaultdict(list))
    zones = 0
    skipped = 0
    for svg in svgs:
        for m in ZONE_RE.finditer(svg.read_text()):
            label = " ".join(m.group("label").split())
            # A leading "the" is not a different name: "high slot" on a vocabulary
            # map and "the high slot" in a play diagram name the same region, and
            # pairing them as renamed ice was noise (W643). Labels print without it.
            label = re.sub(r"^the\s+", "", label, flags=re.IGNORECASE)
            if draws_nothing(m.group("attrs")):
                skipped += 1
                continue
            by_label[label][normalise(m.group("points"))].append(svg.stem)
            zones += 1

    if skipped:
        print(f"check_zones: {skipped} invisible polygon(s) skipped "
              f"(fill:none AND stroke:none -- label anchors, nothing drawn)")
    divergent = {lab: shapes for lab, shapes in by_label.items() if len(shapes) > 1}

    print(f"check_zones: {len(svgs)} diagrams · {zones} labelled zones · "
          f"{len(by_label)} distinct labels")

    if divergent:
        print(f"\n{len(divergent)} label(s) drawn as more than one region:\n")
    else:
        print("every label that appears in more than one diagram draws the same region.")
        print("⚠️  That is NOT a clean bill -- see the second pass below, which")
        print("    compares regions the label pass cannot pair up at all.\n")
    for label, shapes in sorted(divergent.items()):
        print(f"  {label!r}")
        ranked = sorted(shapes.items(), key=lambda kv: -area(kv[0]))
        biggest = area(ranked[0][0])
        ref = centroid(ranked[0][0])
        for poly, diagrams in ranked:
            a = area(poly)
            ratio = f" ({biggest / a:.2f}x smaller)" if a and a < biggest else ""
            cx, cy = centroid(poly)
            sep = ((cx - ref[0]) ** 2 + (cy - ref[1]) ** 2) ** 0.5
            # Separation is printed even when it is 0.0, so that "same area,
            # same place" and "same area, elsewhere" cannot be confused.
            where = "  same centre" if sep < 0.5 else f"  centre {sep:.0f} ft away"
            print(f"    {a:8.1f} sq ft{ratio}{where}  {', '.join(sorted(diagrams))}")
            print(f"             {' '.join(f'{x:g},{y:g}' for x, y in poly)}")
        print()


    # ------------------------------------------------------------------
    # Second pass: the same region under DIFFERENT names.
    #
    # The pass above groups by label text, so it can only compare regions
    # that were named identically. A diagram reviewer found that the four
    # diagrams drawing the neutral-zone centre lane carry THREE different
    # labels and one none at all -- so the label pass showed 1 of 4
    # comparisons, and it happened to be the pair whose 1.04x area ratio
    # made it look like agreement. This pass has no such blind spot.
    #
    # It is noisier by construction and it is NOT a gate: two names for
    # overlapping ice are often correct ("the slot" inside "the house").
    # ------------------------------------------------------------------
    flat: list[tuple[str, tuple, str]] = []
    for label, shapes in by_label.items():
        for poly, diagrams in shapes.items():
            for d in sorted(set(diagrams)):
                flat.append((label, poly, d))

    renamed: dict[tuple[str, str], list[tuple[float, tuple, tuple, str, str]]] = defaultdict(list)
    for i in range(len(flat)):
        for j in range(i + 1, len(flat)):
            la, pa, da = flat[i]
            lb, pb, db = flat[j]
            if la == lb or da == db:
                continue
            frac = overlap_fraction(pa, pb)
            if frac >= OVERLAP_THRESHOLD:
                key = tuple(sorted((la, lb)))
                renamed[key].append((frac, pa, pb, da, db))

    if renamed:
        print(f"{len(renamed)} label pair(s) drawing overlapping ice under different names:\n")
        for (la, lb), hits in sorted(renamed.items()):
            frac, pa, pb, da, db = max(hits, key=lambda h: h[0])
            print(f"  {la!r}  vs  {lb!r}   ({frac:.0%} the same ice, by area)")
            print(f"    {area(pa):8.1f} sq ft  {da}")
            print(f"    {area(pb):8.1f} sq ft  {db}")
            if len(hits) > 1:
                print(f"    (+{len(hits) - 1} more diagram pair(s) with the same two labels)")
            print()
        print("⚠️  TWO NAMES FOR THE SAME ICE IS OFTEN CORRECT -- a general term")
        print("    beside a specific one, or one book's name beside another's.")
        print("    This pass exists because the label pass above CANNOT SEE these")
        print("    at all, not because they are defects. Read each against the")
        print("    owner document before touching anything.\n")


    # ------------------------------------------------------------------
    # Third pass: identical CROSS-ICE span under different names.
    #
    # The lane case the second pass cannot see. Four diagrams draw the
    # neutral-zone centre lane over different stretches of its length, so
    # their IoU is low by construction -- but they share a y-span exactly,
    # which is what makes them the same lane. Grouping on that span finds
    # the family; grouping on area or centroid never will.
    # ------------------------------------------------------------------
    by_span: dict[tuple[float, float], set[tuple[str, str]]] = defaultdict(set)
    for label, poly, diagram in flat:
        _, y0, _, y1 = bbox(poly)
        by_span[(y0, y1)].add((label, diagram))

    lanes = {span: mem for span, mem in by_span.items()
             if len({lab for lab, _ in mem}) > 1}
    if lanes:
        print(f"{len(lanes)} cross-ice span(s) shared by differently-named regions:\n")
        for (y0, y1), mem in sorted(lanes.items()):
            print(f"  y {y0:g} to {y1:g}  ({y1 - y0:g} ft across)")
            for lab, diagram in sorted(mem):
                print(f"    {lab!r:24}  {diagram}")
            print()
        print("⚠️  A SHARED SPAN IS NOT A DEFECT. Lanes legitimately run the length")
        print("    of the ice under more than one name, and two unrelated regions")
        print("    can share a width by coincidence. This pass exists only because")
        print("    the label and IoU passes above are both blind to it.\n")

    print("⚠️  WORKLIST, NOT A GATE. A label can legitimately differ -- a region")
    print("    mirrored at the other end, or a name reused for a different area.")
    print("    READ EVERY HIT. And note this compares diagrams to EACH OTHER: a")
    print("    region drawn consistently wrong everywhere is invisible here, and")
    print("    only the owner document settles it.")
    print("    ⚠️  AND A CLOSE AREA RATIO IS NOT AGREEMENT -- read the centre")
    print("    separation beside it. Two regions of equal size in different")
    print("    places report as '1.04x'.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
