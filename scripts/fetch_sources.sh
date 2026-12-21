#!/usr/bin/env bash
#
# Fetch the primary rulebooks into sources/ and extract them to text.
#
# Everything it writes is gitignored — see sources/README.md for why (copyright,
# not secrecy). This script exists so a new machine, or a session that finds
# sources/ empty, can rebuild it in one command instead of rediscovering seven
# URLs and two user-agent workarounds.
#
# Idempotent: a PDF that is already present and non-trivial is not re-fetched.
#
# Usage:  bash scripts/fetch_sources.sh [--force]

set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEST="$HERE/sources"
mkdir -p "$DEST"

FORCE=0
[ "${1:-}" = "--force" ] && FORCE=1

# A browser user-agent is load-bearing, not cargo cult. USA Hockey's CDN serves
# 403 to curl's default agent, and additionally wants a usahockey.com referer.
UA='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'

# name | referer | url
DOCS=(
  # ⚠️ v1.1, the edition EIH/SIHA/BUIHA adopt. Round 52 found the publisher-original at this
  # 3_the_iihf/ path (200, 11,795,028 bytes, MD5 ca5e829a949581491ddf435d92e98af5, Producer
  # "Adobe PDF Library 18.0"). The officiating-section link this used to name still serves the
  # SUPERSEDED v1.0 — and the corpus was fetching v1.0 while citing v1.1 against it. Note the
  # filename says -v1 while the document says Version 1.1; that is the IIHF's, not a typo here.
  # Do NOT substitute the rbihf.be mirror: it is a Ghostscript re-distillation whose broken
  # fi/fl ToUnicode map needs the ligature repair in sources/README.md. This file does not.
  # ⚠️ 1 Dec 2026: blob.iihf.com is NXDOMAIN (the whole IIHF document host is gone; www.iihf.com
  # is a rebuild holding page). The IIHF lines below fetch byte-identical Wayback `id_` captures,
  # each verified by MD5 or byte-identical extraction against the file on disk (sources/README.md).
  # The original URL stays inside each Wayback URL. Re-point to iihf.com if the documents return.
  # 6 Dec 2026: the rebuilt site carries only the CURRENT (2026/27) books; the 2025/26 lines stay
  # on Wayback.
  "iihf_rules|https://www.iihf.com/|https://web.archive.org/web/20261116100957id_/https://blob.iihf.com/iihf-media/iihfmvc/media/contentimages/3_the_iihf/2025-26_iihf_rulebook_22122025-v1.pdf"
  # ⚠️ THIS URL CHANGED WHAT IT SERVES WITHOUT CHANGING. It fetched **v1.0, June 2025** in July
  # 2026 (that file is sources/iihf_situations.txt) and serves **v1.1, August 2025** as of
  # 29 August 2026. The publisher replaced the document behind an unchanged link, so this line
  # used to overwrite iihf_situations.txt with a different book — shifting every
  # iihf_situations.txt:NNNN citation in project/ and silently changing four rulings, one of
  # them reversed (Situation 63.19, a puck off the skate over the glass: "No" became "Yes").
  # It now writes its own file so the two editions cannot clobber each other. Both are cited:
  # v1.1 is the current book the corpus verifies against, v1.0 is kept for comparison.
  # See "The IIHF Situation Handbook changed underneath its own URL" in sources/README.md.
  # There is no v1.0 URL to re-fetch from — that document is only still here because it was
  # already on disk. Do not delete it.
  "iihf_situations_v1.1|https://www.iihf.com/|https://web.archive.org/web/20250903051640id_/https://blob.iihf.com/iihf-media/iihfmvc/media/downloads/officiating%20files/situation%20handbook/2025_iihf_situationhandbook_17082025-v1_1.pdf"
  # ⚠️ THE 2026/27 BOOKS. Published June 2026 and found on 29 August 2026 — by an agent auditing
  # link TARGETS, not link liveness. The IIHF book is the base rule set at EVERY level of British
  # hockey, and the corpus's IIHF layer is still 2025/26 across 13 documents. Rules 76.6 and 76.7
  # changed substantively: the IIHF has adopted the NHL's ejection regime for face-off
  # encroachment, reversing the corpus's load-bearing "nobody is ejected from a draw in British
  # hockey". Twenty other cited rules were compared and are textually identical; the rest of the
  # book, and the whole 2026/27 Situation Handbook, have NOT been read.
  # See "The IIHF published 2026/27 books, and the faceoff regime changed" in sources/README.md.
  # ⚠️ These are ADDITIONAL files, not replacements. Do not point the 2025/26 entries at them —
  # the corpus cites 2025/26 by name and those citations are honest about their edition.
  # 6 Dec 2026: back on the rebuilt IIHF site (www.iihf.com/rules-regulations). This 9.3 MB PDF is a
  # different file from the 13.6 MB Wayback capture, but its pdftotext -layout is byte-identical to
  # sources/iihf_rules_2026-27.txt. Old source: web.archive.org/web/20261028182404id_/<blob URL>.
  "iihf_rules_2026-27|https://www.iihf.com/|https://content-delivery-api.iihf.com/media/urwiu40k/iihf-official-rule-book-2026-27.pdf"
  # 6 Dec 2026: back on the rebuilt IIHF site (www.iihf.com/officiating, Downloads). The old
  # blob.iihf.com URL is NXDOMAIN and its only Wayback capture is truncated. This 3.0 MB PDF's
  # pdftotext -layout is byte-identical to sources/iihf_situations_2026-27.txt (extracted on
  # 29 Aug 2026 from the 32 MB original, which /rules-regulations also links as media/zgbbr2j3/).
  "iihf_situations_2026-27|https://www.iihf.com/|https://content-delivery-api.iihf.com/media/h51dkmjv/iihf-official-situation-handbook-2026-27.pdf"
  # 6 Dec 2026: back on the rebuilt IIHF site (www.iihf.com/rules-regulations), sha256 and cmp
  # identical to the file on disk. Old source: web.archive.org/web/20260318215815id_/<blob URL>.
  "iihf_disciplinary_regs_2026|https://www.iihf.com/|https://content-delivery-api.iihf.com/media/gu3pa1jn/iihf_disciplinary_regulations_2026.pdf"  # in effect 6 Oct 2025; see sources/README.md
  # adultsskatetoo_how_to_fall is an HTML page, not a PDF, so this script does not fetch it:
  # https://adultsskatetoo.com/pages/how-to-fall-safely-and-get-back-up-on-ice (browser UA; see sources/README.md)
  "nhl_rules|https://www.nhl.com/|https://media.d3.nhle.com/image/private/t_document/prd/slwjuaqwmuvj5bkplixo.pdf"
  # ⚠️ THE SUPERSEDED 2024-2025 NHL EDITION. It is here as DATING EVIDENCE and
  # nothing else. The corpus asserted that NHL Rule 60.1 and 60.3 were rewritten
  # for 2025-26, sourced to a BLOG, which is non-negotiable 2. Two editions of
  # primary text settle it: 2024-2025 reads "A 'high stick' is one which is
  # CARRIED ABOVE the height of the opponent's shoulders", where 2025-2026 reads
  # "one which CONTACTS an opponent above the shoulders, provided their shoulders
  # are at waist level or higher". The whole waist floor is new in 2025-26.
  # A bonus the corpus now teaches: IIHF 2025/26 v1.1's 60.1 is word for word the
  # NHL's SUPERSEDED sentence, which is why the two books diverge.
  # ⚠️ NEVER CITE THIS FILE FOR A CURRENT RULE. It is a superseded book; a rule
  # quoted from it is wrong unless the point being made is precisely that it
  # changed. And it does not date the change beyond "first edition carrying it" —
  # the NHL book contains no rule-change summary and dates no rule, and no edition
  # earlier than 2024-2025 has been consulted, so how long the older wording had
  # stood is NOT established. Do not let that gap close itself by repetition.
  "nhl_rules_2024-25|https://www.nhl.com/|https://media.d3.nhle.com/image/private/t_document/prd/yikcdsxofkmgsrhjl3di.pdf"
  "usah|https://www.usahockey.com/|https://cdn2.sportngin.com/attachments/document/945a-3442848/2025-29_USAH_Playing_Rules.pdf"
  # ⚠️ The separate Rules AND CASEBOOK, 476pp. Round 52 fetched it and the corpus now cites it —
  # Rule 630 Situation 41 (which writes the NHL's delayed-offside own-goal exception OUT), Rule 607
  # Situation 2, Rule 203(a) Situation 6. Until this line existed it lived only in a session
  # scratchpad, so the corpus cited a book no later round could re-derive from the repository.
  # Note its own "Rule Reference 630(d.3)" in Situations 40/41 cites a sub-clause that does not
  # exist in the printed rule — the book's error, recorded rather than repaired.
  "usah_casebook|https://www.usahockey.com/|https://cdn3.sportngin.com/attachments/document/4f1a-3442850/2025-29_USAH_Playing_Rules___Casebook.pdf"
  # ⚠️ THE CURRENT BRITISH DOCUMENT, obtained 29 Aug 2026.
  # ⚠️ It does NOT settle which IIHF edition British hockey is played under — it CONTRADICTS ITSELF.
  # Its cover says "in conjunction with the Current IIHF Rule Book"; its Introduction says "adopt
  # the latest IIHF Official Rule Book (Version 1.1, published July 2025)" — and v1.1/July 2025 IS
  # the 2025/26 book. An earlier note here asserted the cover's reading; that was wrong and is
  # retracted. The edition question cannot be settled from this document.
  # What it DOES do is ADD a Rule 76 section the 2025-26 edition did not have —
  # "the linesperson shall immediately replace the centre for all violations", with the post-icing
  # exception — so IHUK wrote the IIHF's new ejection regime into its own rules.
  # ⚠️ Both editions are kept. Do not point the 2025-26 entry at the new file: uk_rules.md is built
  # on 2025-26 end to end and cites it by name. See sources/README.md.
  "eiha_inhouse_2026-27|https://englandicehockey.com/|https://englandicehockey.com/wp-content/uploads/2026/08/IHUK-In-House-Rules-2026-2027.pdf"
  "eiha_inhouse|https://englandicehockey.com/|https://englandicehockey.com/wp-content/uploads/2025/11/IHUK-In-House-Rules-25-26-R1.pdf"  # 2025-26, superseded; kept for comparison
  "eih_rr|https://englandicehockey.com/|https://englandicehockey.com/wp-content/uploads/2024/09/1.0-5.0-EIH-Rules-and-Regulations.pdf"
  "iihf_coachdev_off_tactics|https://www.hockeyeasternontario.ca/|https://www.hockeyeasternontario.ca/media/n4pf15hp/iihf_coachdev_off_tactics.pdf"
  "heo_intl_drill_symbols|https://www.hockeyeasternontario.ca/|https://www.hockeyeasternontario.ca/media/ns2jrj0c/dev1_international_drill_symbols.pdf"
  # ⚠️ EXTRACT THIS ONE WITH PLAIN pdftotext, NOT -layout. It is a multi-column brochure: -layout
  # preserves the columns spatially and splices them mid-sentence, making the spinal-injury passage
  # the corpus quotes unrecoverable. Plain follows reading order and renders it intact.
  # See "One book on this disk INVERTS the -layout rule" in sources/README.md.
  "huh|https://www.usahockey.com/|https://cdn4.sportngin.com/attachments/document/0138/6193/HUH_Program_Guide_FINAL.pdf"
  "ibc|https://www.usahockey.com/|https://cdn4.sportngin.com/attachments/document/55c1-2114751/IntroductiontoBodyContact.pdf"
  "hc|https://www.hockeycanada.ca/|https://cdn.hockeycanada.ca/hockey-canada/Hockey-Programs/Officiating/Downloads/2026-28-hc-rulebook-e.pdf"
  # Hockey Canada NCCP Goaltending 1: Reference Material, Version 1.0 (2020), hosted by Hockey
  # Saskatchewan, not hockeycanada.ca. goaltender.md cites pp. 12-13 "Basic Slides" for the butterfly
  # slide and the power slide (W646, 3 Dec 2026). Archived copy: web.archive.org/web/20250807032643/<url>.
  # Hockey Alberta Goaltender Guide (2019). goaltender.md cites pp. 8-9 (butterfly slides; backside push,
  # "Push off front half of blade"); skating.md cites its post-play progressions (W646, 3 Dec 2026).
  "ha_goaltender_guide|https://www.hockeyalberta.ca/|https://www.hockeyalberta.ca/uploads/source/Goaltender%20Skills%20Camp/Goaltender_Guide_2019_FINAL_SM_BOOKLET.pdf"
  "hc_goaltending1|https://www.hockeysask.ca/|https://hockeysask.ca/pub/Coaching/goaltending-1_reference-material_2021-en.pdf"
  # CARHA — the adult-recreational association's own book, PRINTED 2020, 99pp. Five documents
  # cited it and it was in NO reproducible source: not here, not in sources/README.md, and its
  # only record anywhere was a row in project/verification/link_baseline.tsv. A rules-verifier
  # fetched it at the fourth gate pass and located seven corpus quotations verbatim, so the
  # claims were never unverifiable — the BOOK was simply never registered.
  # ⚠️ It governs CARHA-affiliated leagues only. It is not a general rec-hockey standard, and
  # the corpus's disclosures that no book governs rec hockey as a whole are about APPLICABILITY
  # and stay. Extracts cleanly with -layout; 1,008,517 bytes at time of verification.
  # CRT6 — the Concussion Recognition Tool the corpus quotes for the on-ice spinal-injury
  # response. Echemendia RJ, et al., Br J Sports Med June 2023;57(11):692-694,
  # doi 10.1136/bjsports-2023-107021. England Ice Hockey hosts it; BMJ itself 403s.
  #
  # ⚠️ THE EXTRACTED .txt IS USELESS AND LOOKS FINE. Its content pages are IMAGES.
  # pdftotext yields ~1,535 bytes of BMJ stamp and page furniture, so a grep for any
  # content word returns zero from a file that is not obviously empty. Two agents and a
  # coordinator concluded from that zero that no source stated "leave the helmet on";
  # the tool's own "Remember" box says "Do not remove helmet (if present) or other
  # equipment." Render with pdftoppm and read the pages. See sources/README.md.
  # The UK Concussion Guidelines for Non-Elite (Grassroots) Sport, November 2024 update.
  # Quoted verbatim in content/foundation/uk_rules.md for the 999/111 split, the red-flag
  # list and the suspected-neck-injury instruction. England Ice Hockey has formally adopted
  # it. Real text layer, 27pp, ~2.7 KB/page - this one greps honestly.
  #
  # WARNING The SRA page carries <base href="https://sportandrecreation.org.uk/">, so its
  # "../files/..." hrefs resolve to the SITE ROOT. Resolving them against the page path
  # returns a 404 - the shape that manufactures a false dead-link report. The URL below is
  # the resolved one. EIH links the older April 2023 edition; the sentences the corpus
  # quotes are verbatim in both, so nothing turns on which a reader opens.
  "ukcg|https://sportandrecreation.org.uk/|https://sportandrecreation.org.uk/files/uk-concussion-guidelines-for-grassroots-non-elite-sport---november-2024-update-061124084139.pdf"
  "crt6|https://englandicehockey.com/|https://englandicehockey.com/wp-content/uploads/2024/02/Concussion-tool-CRT6.pdf"
  "carha|https://carhahockey.ca/|https://carhahockey.ca/wp-content/uploads/2024/01/RuleBk-2020-interactive-1.pdf"
  "carha_2026|https://carhahockey.ca/|https://carhahockey.ca/wp-content/uploads/2026/09/RuleBk-2026e.pdf"  # the book the corpus cites from 15 Oct 2026 (owner ruling); carha.txt (2020) kept for comparison.md

  # ⚠️ THE FOUR IHUK RULES OF COMPETITION. These answer a question the corpus spent a long time
  # saying no British document answers: WHICH AGE GROUPS MAY BODY CHECK. The two rule books
  # really are silent on it — the answer is in the COMPETITION regulations, which sit on the
  # same England Ice Hockey page as the In-House Rules and had never been opened.
  #
  # ⚠️ THEY LIVED ONLY IN A SESSION SCRATCHPAD WHILE THE CORPUS QUOTED THEM. That is the
  # carha.txt failure verbatim — a document the corpus depends on with no way to rebuild it.
  #
  # ⚠️ EVERY ONE CARRIES A ModDate LATER THAN ITS CreationDate — WNIHL's was three days old
  # when fetched. IHUK REVISES THESE IN PLACE AT UNCHANGED URLs, so a silent replacement is
  # invisible. Re-fetch before trusting a quotation, and check the dates.
  "ihuk_junior_roc|https://englandicehockey.com/|https://englandicehockey.com/wp-content/uploads/2026/08/Junior-Rules-of-Competition-2026-27.pdf"
  "ihuk_u10_roc|https://englandicehockey.com/|https://englandicehockey.com/wp-content/uploads/2026/08/U10-Rules-of-Competition-2026-2027.pdf"
    # ⚠️ 2026/09 path with the trailing -1, NOT 2026/08 — the publisher moved it and the OLD URL STILL
  #    RETURNS 200 serving the 26 Aug original, which is OLDER than the copy on disk. See sources/README.md.
"ihuk_nihl_roc|https://englandicehockey.com/|https://englandicehockey.com/wp-content/uploads/2026/09/NIHL-1-and-2-ROC-2026-2027-1.pdf"
  "ihuk_wnihl_roc|https://englandicehockey.com/|https://englandicehockey.com/wp-content/uploads/2026/09/WNIHL-Rules-of-Competition-2026-2027.pdf"
  # ⚠️ 2026/09 path. The 2026/08 one ALSO returns 200 with an older, smaller revision (358,330 vs
  #    544,036). Named as a blocker by two agents before it was fetched on 22 September 2026.
  "ihuk_coaching_regs|https://englandicehockey.com/|https://englandicehockey.com/wp-content/uploads/2026/09/Coaching-Regulations-2026-2027.pdf"

  # The Elite League's own casebook. Added 22 September 2026, after five separate
  # sessions cited it and NONE of them had read it -- sources/README.md listed it under
  # "Still not obtained" for months while the corpus asserted its existence in eleven
  # places across three documents, sourced to the League's news reporting.
  #
  # ⚠️ IT WAS ONE CLICK AWAY. The homepage has no rules link; the Casebook sits behind
  # About -> /the-eihl, whose submenu lists it, and that page links the PDF directly.
  # The lesson is not "fetch harder" -- it is that "no source on disk supports it" was
  # read as "label the claim" when the correct move was to go and get the document.
  #
  # ⚠️ ITS PREAMBLE MAKES IT SUPERSEDING, NOT SUPPLEMENTARY: the interpretations "will
  # replace or in specific cases, supersede" the IIHF ruling, and the IIHF book governs
  # only "For all rules not mentioned in the EIHL Casebook". So an EIHL claim sourced to
  # the IIHF book alone is unsafe until this file has been checked for that rule.
  #
  # ⚠️ THREE VERSION STAMPS DISAGREE — AND THEY WERE RESOLVED ON 23 September 2026:
  #      link text / version table  -> "Version 1.1 080926"
  #      PDF Title metadata         -> "[PUBLIC] EIHL Casebook 26 - 27 Version 1.0 080926"
  #      all 27 page footers        -> "SECTION D VERSION 1.0 010826"
  #    ✅ THE FRONT-MATTER VERSION TABLE SETTLES IT, and it settles it in the corpus's
  #    favour: it names 1.1 080926 as REPLACING 1.0 010826, "Valid From 09/26 - 07/27".
  #    So the FOOTERS ARE STALE BOILERPLATE and the Title metadata is a typo. The file
  #    on disk is the current one. This entry previously said "if the footers are right,
  #    a superseded Section D is what is on disk" — that worry is closed.
  # ✅ REFETCHED 23 September 2026: HTTP 200, no redirect, SHA-256 BYTE-IDENTICAL to
  #    sources/eihl_casebook.pdf (690,498 bytes), and fresh pdftotext output byte-identical
  #    to both extractions. The League's page says "Last updated: 08.09.26" and carries
  #    exactly ONE document link — there is no Version 1.2.
  # ⚠️ THE IRREDUCIBLE LIMIT REMAINS: the Preamble says in-season interpretations go out
  #    "by email, on the EIHL web site and in print". The website carries nothing newer;
  #    an EMAIL-ONLY bulletin to clubs is invisible to every check available here.
  "eihl_casebook|https://www.eliteleague.co.uk/casebook|https://www.eliteleague.co.uk/document/191-eihl-casebook-26-27-version-1-1-080926"
)

# Books extracted BOTH ways. The plain extraction keeps the canonical name
# because every existing line citation was derived against it; the -layout
# extraction lands alongside as <name>_layout.txt. See the note in the loop.
# ⚠️ nhl_rules_2024-25 is here because it is only useful COMPARED to nhl_rules,
# and nhl_rules.txt is the PLAIN extraction. Extracting the two editions by
# different methods would make every diff between them an artefact of the method
# rather than of the rewrite -- which is the one thing this file is held for.
# ⚠️ THE IHUK REGULATIONS ARE HERE FOR A SHARPER REASON THAN THE OTHERS.
#    The checking answer is a TABLE, and the PLAIN extraction reads it COLUMN BY COLUMN:
#      "Age group U10 U12 U14 U16 U19s  Length ...  Format Cross-ice jamboree, non-checking
#       Full ice, non-checking, running clock  Full ice, checking, stop clock ..."
#    ⚠️ SO "U14" SITS NOWHERE NEAR "checking" IN THE PLAIN TEXT. This is WORSE than a false
#    zero: a proximity grep PAIRS THE WRONG AGE WITH THE WRONG FORMAT, and would happily
#    "confirm" that U12 is a checking category or that U16 is not. The -layout extraction
#    keeps the row intact: "U14  3 x 15-minute periods  Full ice, checking, stop clock".
#    ⚠️ QUOTE THE CHECKING TABLE FROM `_layout` ONLY.
# ⚠️⚠️ THIS COMMENT PREVIOUSLY GAVE A FALSE REASON, WRITTEN BY THE COORDINATOR ON THE DAY THE
#    SOURCE WAS INSTALLED, AND IT WAS REFUTED THE SAME DAY BY AN AGENT THAT MEASURED IT.
#    It claimed Rule 86.6's warm-up provisions "LINE-WRAP in the plain extraction -- a grep for
#    'Any violations of game rules that occur during the warmup' returns ZERO there."
#    ⚠️ IT RETURNS 1 IN BOTH FILES. Flattened to alphanumerics both extractions are 36,090 chars
#    and are CHARACTER-IDENTICAL from offset 1373 to the end. Either file greps identically for
#    any rule. A raw multi-word grep is defeated by line breaks in BOTH, equally.
#    ⚠️ The lesson is the one this repository keeps relearning: A MEASUREMENT NOBODY RAN IS NOT A
#    MEASUREMENT. It was written as fact, in bold, and carried into three files before an agent
#    that actually ran it said so.
#
# ⚠️ DUAL_EXTRACT IS STILL WARRANTED, FOR THE REAL REASON: the two files differ at offsets
#    88-1373 -- the FRONT-MATTER VERSION TABLE, whose cells extract in a different order in each.
#    That table is the evidence for the three disagreeing version stamps below, so losing either
#    extraction loses the ability to read it. Nothing in the rule sections needs the twin.
DUAL_EXTRACT=(nhl_rules nhl_rules_2024-25 hc ihuk_junior_roc ihuk_u10_roc ihuk_nihl_roc ihuk_wnihl_roc eihl_casebook ihuk_coaching_regs)

command -v pdftotext >/dev/null 2>&1 || {
  echo "pdftotext not found — install poppler (brew install poppler)" >&2
  exit 2
}

fail=0
for entry in "${DOCS[@]}"; do
  IFS='|' read -r name referer url <<< "$entry"
  pdf="$DEST/$name.pdf"
  txt="$DEST/$name.txt"

  if [ "$FORCE" -eq 0 ] && [ -s "$txt" ]; then
    printf '  skip     %-18s (already extracted)\n' "$name"
    continue
  fi

  printf '  fetch    %-18s' "$name"
  if curl -sfL --max-time 120 -A "$UA" -e "$referer" "$url" -o "$pdf"; then
    size=$(wc -c < "$pdf" | tr -d ' ')
    # A challenge page or an error page is small and is not a PDF. Catch it
    # here rather than letting pdftotext produce a plausible-looking empty file.
    if [ "$size" -lt 50000 ] || ! head -c 4 "$pdf" | grep -q '%PDF'; then
      echo " FAILED (got ${size} bytes, not a PDF — bot challenge or moved)"
      rm -f "$pdf"; fail=1; continue
    fi
    # -layout preserves the column structure of the penalty tables. Without it
    # the columns interleave and rule numbers detach from their text.
    #
    # ⚠️ EXCEPT for the two books in DUAL_EXTRACT. Those are extracted BOTH ways,
    # and the PLAIN one keeps the canonical name. That is not a style choice:
    # every nhl_rules.txt:NNNN and hc.txt:NNNN citation in project/ was derived
    # against the plain text, and this script used to write -layout to those
    # names — so a fresh clone got text whose line numbers did not match the
    # citations, silently. Round 52 found it.
    #
    # The two flags have COMPLEMENTARY failure modes (see sources/README.md):
    #   plain    joins hyphenated line breaks — "face-off" becomes "faceoff",
    #            measured at 88 corrupted word-instances across the two books
    #            with zero survivals. Authority for SENTENCE CONTIGUITY.
    #   -layout  puts both halves of a two-column table on one physical line, so
    #            a left-column sentence stops being contiguous. Eleven corpus
    #            quotations are greppable in plain and not in -layout.
    #            Authority for WORDING.
    # Replacing one with the other recovers 12 quotations and loses 11. Keep both.
    if printf '%s\n' "${DUAL_EXTRACT[@]}" | grep -qx "$name"; then
      pdftotext "$pdf" "$txt"
      pdftotext -layout "$pdf" "$DEST/${name}_layout.txt"
      echo " ok ($(wc -c < "$txt" | tr -d ' ') plain + $(wc -c < "$DEST/${name}_layout.txt" | tr -d ' ') layout)"
    else
      pdftotext -layout "$pdf" "$txt"
      echo " ok ($(wc -c < "$txt" | tr -d ' ') bytes of text)"
    fi
  else
    echo " FAILED (fetch)"; fail=1
  fi
done

# Hockey Canada IS scripted now — the comment that used to sit here said its rules
# were "behind a portal rather than a stable public PDF URL", and that stopped being
# true. The CDN link above serves 200 with a 30 MB PDF of the 2026-2028 book.
#
# ⚠️ One thing to know before you regenerate it. The `hc.txt` this corpus has cited
# since before that change was extracted with PLAIN pdftotext, not `-layout` — the
# two are byte-comparable and the plain one is 370,730 bytes against -layout's
# 449,195. (Both re-derived 2026-08-25 from a fresh download of the URL above: it
# serves 200 with a 30,185,748-byte PDF, plain extraction is byte-identical to the
# sources/hc.txt this corpus cites, and -layout gives the larger figure. The numbers
# are measured, not carried.) So Hockey Canada is the one book whose on-disk text has the interleaved
# columns the -layout flag exists to prevent, which is the documented cause of the
# stray "Rule 7.8" header sitting between Interpretation 3 and its own carve-out
# sentence. Re-extracting with -layout is better evidence and WILL shift every
# hc.txt:NNNN line citation in project/reviews/. Decide deliberately; do not let it
# happen as a side effect of a --force run.
#
# ⚠️ ROUND 52 SETTLED THIS, AND THE ANSWER IS "KEEP BOTH". Measured 2026-08-29 from
# fresh downloads of both URLs (NHL 21,695,323 bytes MD5 14a2e6c1…; HC 30,185,748
# bytes MD5 511592dc…; plain extraction of each is byte-identical to the on-disk
# file, so neither PDF has drifted).
#
# ⚠️ THE HC FIGURES ABOVE ARE THE AUGUST PRINT. Hockey Canada republished the PDF on
# 10 September 2026 at the same URL: 30,153,556 bytes, sha256 4628570e…b9c, 167 pages.
# Re-downloaded 21 Dec 2026, its plain and -layout extractions are byte-identical to
# the current sources/hc.txt and sources/hc_layout.txt (see sources/README.md).
#
#   Plain pdftotext SILENTLY JOINS HYPHENATED LINE BREAKS. Measured: 96 hyphen
#   breaks across the two books, 84 adjacency-confirmed, 88 corrupted word-instances
#   (56 NHL across 23 words, 32 HC across 24), and ZERO cases where the hyphen
#   survived. It is deterministic, not sporadic. "face-off" becomes "faceoff"
#   (0 occurrences in -layout, 11 in plain, all artefacts); "Off-Ice Officials"
#   becomes "OffIce Officials".
#
#   Consequences, both of which have already bitten:
#     * 12 corpus quotations are VERBATIM CORRECT against the book and CANNOT BE
#       GREPPED in the plain text. A verifier searching sources/ finds zero hits and
#       concludes fabrication. One agent was dispatched to "fix" five of them and
#       correctly REFUSED, proving the extraction wrong rather than the corpus.
#     * A negative-existence search for a hyphenated term returns a FALSE ABSENCE.
#       Nine terms are invisible to a hyphenated grep of the plain files while the
#       books do use them (NHL "fore-check", "stick-measuring"; HC "self-defence",
#       "stick-checked", "three-ply", "non-playing", "re-surfaced", …). No corpus
#       claim rests on one yet. The next one written against these files is the one
#       that fires it.
#
#   BUT -layout IS NOT STRICTLY BETTER, which is why this is not a swap. It puts the
#   two halves of a two-column table on the same physical line, so a left-column
#   sentence stops being contiguous. Eleven quotations — NHL Rule 69 Table 6 (four in
#   positions/goaltender.md, plus rules_primer.md and risk_management.md) and four HC
#   glossary entries — are GREPPABLE IN PLAIN AND NOT IN -layout. Replacing the files
#   recovers 12 quotations and loses 11.
#
#   So: the two extractions have COMPLEMENTARY failure modes. Generate both.
#   -layout is the authority for WORDING; plain is the authority for SENTENCE
#   CONTIGUITY inside two-column tables and glossaries. Keeping both is additive and
#   leaves every existing nhl_rules.txt:NNNN and hc.txt:NNNN citation valid, which a
#   swap would not.
#
#   This is now implemented — see DUAL_EXTRACT above and the branch in the
#   extraction loop. It is no longer a placeholder for a human to run.

# The edition Britain actually adopts. See sources/README.md.
[ -s "$DEST/iihf_rules_v1.1.txt" ] || cat <<'EOF'
  MISSING  iihf_rules_v1.1    Britain adopts IIHF Rule Book v1.1 (July 2025);
                              this corpus verifies against v1.0. The IIHF
                              listing page is behind a bot challenge, so this
                              one needs a browser:
                              https://www.iihf.com/en/statichub/4719/rules-and-regulations
EOF

exit $fail
