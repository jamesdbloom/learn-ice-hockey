# Scripts reference

What each tool in `scripts/` does, its traps, and why it exists. Moved word for word out of
CLAUDE.md's "Repository layout" on 25 Dec 2026, because that file had grown to 1,750 lines
and a config audit judged it likely to be partly ignored. Nothing was reworded; the text
keeps its original dates and line references, so read figures in it as of the date they
carry, and run the tool for a current one.

CLAUDE.md keeps the list of names. **`ls scripts/*.py` is the authority**: a new script goes
in both CLAUDE.md's list and here, and the project-health sweep checks the first.

```
check_diagram_labels.py -- reads the BUILT SVGs: (a) zone labels (placed by a fixed
labelDx/labelDy, which no placer test reaches) whose letters hit a glyph, the puck, a
route or the boards; (b) labels nearer another glyph than the player their leader
starts at, measured to REAL ink (a D triangle reaches past the 2.9 ft circle radius,
the W642 blind spot). Added 3 Dec 2026 (W644). WORKLIST: about half of (b) is noise
where the leader and the label's bulk point home. Its glyph sizes are copied from
rink.mjs and must move if that file's glyphs change. NO FIGURE IS WRITTEN HERE.
check_audio_staleness.py -- podcast episodes whose source document changed after the
episode was published, with the commits since. Added 25 Dec 2026 for the project-health
sweep (.claude/skills/project-health). WORKLIST: most changes rightly stay out of the
audio; the question is whether a change alters what a player DOES or what an act COSTS,
tested against the episode's SCRIPT. It dates an episode by when its audio was first
committed, so an edit between script and publication is invisible. NO FIGURE HERE.
check_unit_openers.py -- spoken units (paragraph, list item, facts line) that OPEN on a
bare "it/its/they/them/their", printed beside the END of the unit heard before. Added
20 Nov 2026 (W518) after four hand-found defects: a bullet "Once it reaches the head" heard
straight after "careless contact". Uses md_to_speech's own block parser. WORKLIST: most
hits read fine; --demonstratives adds this/that/these/those, --loose widens to six words.
It does not resolve diagram captions (shown as [diagram: id]). NO FIGURE IS WRITTEN HERE.
md_to_speech.py
NOT CHECKERS, but in this directory and absent from every earlier version of
this list: build_podcast_audio.py, build_podcast_cover.py, podcast_queue.py,
tts_sample.py, synthesize_style_b.py, synthesize_studio.py (one long-form
ElevenLabs Studio render of a Style B script; paid API; key from the
environment only).
⚠️⚠️ synthesize_style_b.py IS THE THIRD RECORDED INSTANCE OF THE FAILURE THIS BLOCK
ALREADY WARNS ABOUT TWICE, AND IT WAS FOUND BY AN AUDIT LOOKING FOR SOMETHING ELSE.
Measured 24 September 2026: it scored 0 mentions in CLAUDE.md and 0 in
OPEN_ITEMS.md. It synthesises a Style B script into one finished audio file via
ElevenLabs, and its own header says its settings are "CHOSEN AND UNHEARD" with a
CLI override on every one — so it is a tool with an explicit open question in it,
that nobody outside its own file knew existed. ⚠️ THE WARNING ABOVE DID NOT WORK
THE FIRST TWO TIMES AND HAS NOT WORKED NOW; the remedy is the mechanical one this
block already names — run `ls scripts/*.py` AGAINST THIS LIST, rather than
intending to remember. ⚠️ tts_sample.py synthesises ONE script on every TTS engine a
credential exists for and reports the rest as SKIPPED with the reason, so the
ear test is one command rather than four integrations written under pressure on
the day someone has the keys. It reads keys from the ENVIRONMENT ONLY and never
prints one. ⚠️ SINGLE-VOICE by decision — do not re-add a dialogue path here (synthesize_style_b.py has an opt-in --dialogue mode for the owner's 25 Oct Basics two-voice pilot; adopting it reopens that decision); that
narrows the engine field rather than widening it, and OpenAI is only in
contention because the decision was made.
podcast_queue.py derives the episode queue from the site's own canonical page
order (`site/src/data/structure.json`), tracks per-episode workflow state and
enforces the batching ceiling. ⚠️ It does NOT drive a browser — NotebookLM has
no API; `.claude/skills/notebooklm-episode/` does that, using this script's
`next-batch` output as its worklist. ⚠️ It deliberately follows what is
DEPLOYED (one episode per document) rather than the skill's own grouping
table, which the corpus has never shipped.
⚠️ THIS LIST WAS FIVE TOOLS SHORT until round 69 — check_diagram_quotes,
check_chunk_tails, check_leaders, check_plan_rows and check_disclosures
all existed and none was named here. A tool nobody knows about does not
get run. `ls scripts/*.py` is the authority; this list is a convenience
and goes stale the moment someone adds a tool without editing it.
⚠️ IT WENT TWO SHORT AGAIN ON 15 SEPTEMBER 2026, AND THE COORDINATOR WHO
ADDED THE TOOLS HAD READ THE WARNING DIRECTLY ABOVE. check_readability_census
was committed in the morning and named nowhere; check_caption_echo in the
afternoon. ⚠️ The lesson is not "remember" — it is that the two actions are
SEPARATE EDITS TO SEPARATE FILES, and nothing connects them. Run
`ls scripts/*.py` against this block whenever you add one.
check_readability_census.py — the diagram-marker, opener, word and citation
censuses, with `--json` for per-marker line numbers. Written because four
censuses were run from a session scratchpad and written into a plan, and a
commit gate pointed out that no figure in that section would be reproducible
once the session ended.
check_quote_drift.py — quotations whose ORIGINAL CHARACTERS differ from the
source: a capital silently lowered, a terminal period added inside the quote
marks where the source sentence CONTINUES. ⚠️ Every gate passes on all of it,
because the Markdown is valid and the claim is true. A `safety-reviewer` read
fourteen quotations in one section and reported every one verbatim; three had
drifted. A systematic pass over ONE document then found 47 more.
⚠️ NO PER-FILE FIGURE IS WRITTEN HERE. This line said `rules_primer.md` "flags 106";
an agent ran the tool on 23 September 2026 and it reports 72. THE TOOL TAKES A FILE
PATH — run it. A figure copied out of its owner goes stale silently, and this is the
second stale number found in this block by an agent that was not looking for one. ⚠️ It matches on ALPHANUMERICS ONLY, which is what
defeats the page-furniture splice recorded in sources/README.md, then compares
the originals. ⚠️ WORKLIST: the `[a]` bracket form is the corpus's disclosed-
insertion convention and is CORRECT, and an ALL-CAPS source heading is a
judgement call. ⚠️ It CANNOT see attribution drift — it keeps the closest match
across ALL sources, so a sentence credited to the NHL but carrying the IIHF's
wording scores clean — and it cannot see a quotation whose source is not on disk.
⚠️⚠️ AND IT IS NOT A NET FOR THE TRUNCATED QUOTATION, WHICH IS THE DEFECT CLASS IT
LOOKS MOST LIKE IT COVERS. Measured 24 September 2026 on two instances of the SAME
shape — a quotation cut at a clause boundary and closed with a terminal period
INSIDE the quote marks, where the source sentence continues. It FLAGGED
`goaltender.md:1090` (`ADDED '.'`) and was BLIND to `shooting.md:472`. Because it
matches on alphanumerics and keeps the CLOSEST match, a truncation simply scores as
a clean SHORTER quotation; it reports `ADDED '.'` only when the continuation happens
to fall inside the matched span. ⚠️ A COORDINATOR BRIEFED "the tool CAN see this one"
AND THE AGENT MEASURED OTHERWISE. The `shooting.md:472` instance was a mandatory
ejection understated in the permissive direction, and it survived a wave that
repaired three other sites in the same file. ⚠️ ONLY READING THE SOURCE SENTENCE
PAST THE QUOTATION'S CLOSING MARK FINDS THIS. A clean `check_quote_drift` run is not
evidence that a quotation is complete — only that the characters inside it are real.
check_facts_antecedents.py — ` ```facts ` lines that POINT AT SOMETHING A
LISTENER HAS NOT HEARD. ⚠️ Every facts line is voiced ALONE, in its own <p>
with a 300 ms break either side, so a line referring to the line above it
refers, for a listener, to nothing. Two were found by hand in two consecutive
rounds, in different documents, and no checker could see either.
⚠️ THE OBVIOUS PATTERN IS USELESS AND THE TOOL EXISTS TO SAY SO: matching every
demonstrative returns 100+ hits and nearly all are CORRECT, because the corpus's
disclosure convention RESTATES its claim ("That a change of speed beats top speed
is coaching craft") and because "Both defencemen back toward your blue line"
points at nothing. The discriminator is a demonstrative attached to a SHORT
ABSTRACT NOUN — that count, that ranking, that pair, that exchange — where the
noun is a pointer rather than a description. ⚠️ WORKLIST: a hit is a CANDIDATE.
Read it voiced alone and ask what a listener knows at that moment. `--all` shows
the broad pattern's noise for calibration, never to fix.
⚠️ Fixing one: TRY SUBSTITUTION FIRST — naming the thing is often SHORTER than
pointing at it, measured several times now. Never trade out a caveat to make room.
⚠⚠ BUT IT DOES NOT HOLD FOR A LOCATION, AND A BRIEF THAT PROMISES IT WILL SENDS AN
AGENT HUNTING FOR A SHORTER FORM THAT DOES NOT EXIST. Measured 23 September 2026 in
one file: replacing a forward-pointing demonstrative ran 78 → 57 chars, while
glossing a term of art for a PLACE ran +54 — *"there is no shorter way to define a
location than to state it."* SO: substitution shrinks a POINTER; a definition is an
ADDITION, and that is not a defect.
check_caption_hosts.py — diagram captions SPOKEN INTO a document that does
not own them. ⚠️ It exists because a sole-carrier audit keyed on the `owner`
field in `site/src/data/diagrams.json` UNDER-COUNTS BY CONSTRUCTION, and one
did: `owner` names ONE document per diagram, but `![](diagram:id)` markers
embed it in more. The audit cleared the owner and stopped; a later layer test
of the OTHER hosts found `systems/zone_entries.md` sending a player "driving
the net" with the crease boundary living only in the caption. ⚠️ NO COUNT IS
WRITTEN HERE — run the tool, it prints them, and a count of an actively edited
corpus goes stale silently. `--rule-like` ranks the captions that state a rule
or a boundary; `--by-host` groups them so one agent can be dispatched per
document. ⚠️ WORKLIST: a diagram reused in a second document is the NORMAL
case and most hits are correct. It reports where to look; only a LAYER TEST on
the host decides. ⚠️ AND CAPTION TEXT IS OFTEN A SHARED CONSTANT — editing one
to repair one host silently rewrites every caption that imports it. Check
`grep -ln '<CONSTANT>' site/src/diagrams/*.mjs` first.
check_instruction_first.py — units that LEAD with a tariff instead of with what a
player does. ⚠️⚠️ IT MEASURES POSITION, NOT CRAFT, AND ITS HITS ARE OFTEN FALSE
POSITIVES. Measured 24 September 2026: a coordinator briefed it as "the measurement
that should move" on two files; the agent checked both flagged units and BOTH lead
with the instruction — they scored tariff-first only because the opening sentence
happens to contain a book name. Its words: "Had I been judged on that number I would
have DAMAGED TWO CORRECT SENTENCES." ⚠️ WORKLIST, NOT A TARGET. Read every hit, and
never brief a wave to drive this number down.
check_layer_echo.py — the five fixed SUMMARY LAYERS restating each other
instead of adding to each other. ⚠️ Added 22 September 2026 after the owner
reported that Key focus, Overview and Key Takeaways read one after another felt
REPETITIVE rather than reinforcing. It is a measured failure mode, not a worry:
`project/reviews/corpus_structure_measurements.md` row P2 found Overviews
restating their own facts blocks VERBATIM and that repair reached only 5 of 9
documents. ⚠️ Repetition is a CORRECTNESS risk too — the style guide's own
*"a third restatement is one more place for a correction to fail to reach"*.
⚠️ WORKLIST: the target is NEVER zero. A safety limb, an honest disclosure and a
definition matching its owner all score here and are all CORRECT, and a document
scoring 0% may simply have failed to propagate. The test is whether each layer
does a DIFFERENT JOB — instruction / map / mechanism / failure mode / kernel —
not whether it shares words. ⚠️ NEVER trade a caveat away to lower a score.
⚠️ NO FIGURE IS WRITTEN HERE — run it; `--show` prints the shared phrases.
⚠️⚠️ ITS FLAGS ARE `--doc <stem>` AND `--show <stem>`. THERE IS NO `--file`, AND A
COORDINATOR PUT `--show --file <path>` IN FOUR BRIEFS ON 24 September 2026. It
errors out rather than failing silently, so nothing was measured wrongly — but it
costs every agent a round trip, and the agent that hit it said so. ⚠️ A GATE
COMMAND IN A BRIEF IS A CLAIM LIKE ANY OTHER: run it once yourself before
shipping it to ten agents.
check_tactics_ratio.py — how much of each document sits in RULES-BEARING units
rather than tactical ones, by layer. ⚠️ Added 22 September 2026 when the owner made a
RATIO the standard: *"tactics and strategy and how to play should be overwhelmingly the
largest amount of content, as that is what readers want to read most."* Nothing measured
it, and five agents each guessing at "overwhelmingly" is how this corpus's counts went
stale before. ⚠️ NO TARGET IS ENCODED AND NO FIGURE IS WRITTEN HERE — run it.
⚠️ IT COUNTS FORM, NOT SUBSTANCE: a unit scores rules-bearing if it carries a rule
citation, a book name or penalty vocabulary. It CANNOT tell a rule that IS the tactic
("never put it over the glass from your own zone") from a rule that is background — and
the owner's instruction turns on exactly that distinction. ⚠️ WORKLIST: a rules
document is SUPPOSED to score high; `rules_primer.md` near the top is correct, not a
defect. A high score is a CANDIDATE FOR READING. NEVER SWEEP THIS PATTERN.
check_callout_flow.py — where the ⚠️ callouts sit and which INTERRUPT a
section instead of closing it. ⚠️ Added 22 September 2026 after the owner reported
that the warnings *"break up the flow of the content too much"* and that the Key focus
on `core_principles.md` *"totally ruins the flow"* by carrying two before its first idea.
⚠️ IT EXISTS BECAUSE TWO CALLOUT CENSUSES WERE WRITTEN INTO THE PLAN AS PROSE AND BOTH
WENT STALE — one said "1,538 callouts, runs of up to 18"; a re-measurement days later
found 1,553 and a longest run of 16, and a third count under a tighter definition found
428. **None was wrong; none said which population it counted.** NO FIGURE IS WRITTEN
HERE — run it, it prints them, and it names its own definition in the output.
Three definitions: `--all` is every marker line including list items (calibration noise
— a Common Mistakes bullet is SUPPOSED to warn); the default is flow-breaking callouts
(blockquote or own-paragraph, outside the summary sections); `--stacks` is runs of
consecutive ones.
⚠⚠ AND A FOURTH THE REST OF THIS ENTRY DID NOT NAME UNTIL 23 SEPTEMBER 2026:
`--panels` COUNTS WHAT THE SITE ACTUALLY RENDERS AS AMBER, via the anchored
`WARNING_RE`. IT IS THE ONE THAT PREDICTS THE SITE — BUT ONLY SINCE IT WAS FIXED
THAT DAY, AND THE BUG IS THE WARNING WORTH CARRYING.
⚠⚠ IT RAN THE ANCHORED REGEX OVER THE RAW LINE, SO EVERY CALLOUT NESTED IN A
BLOCKQUOTE — `> ⚠️ …` — SCORED "NOT A PANEL". IT IS A PANEL:
`remark-corpus.mjs:615` is `visit(tree, 'paragraph', …)`, RECURSIVE and commented
as recursive, and its only skip is a parent that is ALREADY a callout — a
blockquote is not, so the paragraph gets an amber aside nested inside a grey
blockquote. DOUBLE FURNITURE, which is worse than either.
⚠⚠ THE DIRECTION IS WHAT MATTERS: it reported ZERO panels for `goaltender.md`.
AN AGENT BRIEFED OFF THAT WOULD HAVE READ "0" AS "CLEAN" — A SILENT FALSE PASS IN
THE CORPUS'S DENSEST TARIFF AREA.
⚠️⚠️ NO FIGURE IS GIVEN FOR WHAT THE REAL COUNT WAS, AND THAT IS A CORRECTION.
This passage said TWENTY-SIX, and "the corpus-wide figure moved 270 → 331 on the
fix". BOTH WERE MEASURED BY A TOOL THAT WAS STILL WRONG — two further bugs were
found later, so every figure in this paragraph's own history is superseded.
⚠️ A NUMBER MEASURED BY A BROKEN TOOL DOES NOT BECOME TRUE BY BEING WRITTEN DOWN,
AND THIS PARAGRAPH CARRIED THREE SUCH NUMBERS WHILE DESCRIBING THE BUG THAT
PRODUCED THEM. Run `--panels --file <path>`.
⚠️⚠️ AND `--panels` WITHOUT `--file` TRUNCATES ITS LISTING AT 40 ENTRIES.
the `--panels` branch slices its listing — `for f, n, t in
panelled[:40]:` — a HARD SLICE. The header reports the whole figure; the listing
shows 40 of them, in PATH ORDER. So
`--panels | grep <file>` is a FALSE NEGATIVE for any document past the cut:
A DOCUMENT PAST THE CUT SCORES ZERO IN A CORPUS-WIDE
LISTING WHATEVER ITS REAL FIGURE. USE `--file` FOR A PER-FILE FIGURE, ALWAYS.
⚠️⚠️ BUT `--file` FIXES THE FIGURE AND NOT THE LISTING — THE 40-ROW SLICE STILL
APPLIES, AND THIS PASSAGE USED TO IMPLY OTHERWISE. Measured 24 September 2026:
`--panels --file technique/body_contact_and_battles.md` printed a header of 47 and
listed 40. An agent repaired the 40 it was shown, re-ran, and SEVEN MORE appeared,
in that file's densest penalty area. ⚠️ IT WOULD HAVE LEFT 15% OF THE WORK UNDONE
AND EVERY MEASUREMENT WOULD HAVE LOOKED LIKE PROGRESS. The tool now PRINTS
"... N more NOT LISTED" rather than relying on anyone reading this line — but
⚠️ THE STANDING RULE IS: REPAIR, RE-RUN, REPEAT UNTIL THE HEADER REACHES ZERO OR
THE LISTING STOPS CHANGING. Never treat one listing as the worklist.
⚠️⚠️ AND NO PER-DOCUMENT HIT COUNT IS WRITTEN HERE, BECAUSE THE ONE THAT WAS
HERE WAS FALSE WHEN IT SHIPPED. This sentence carried "`rules_primer` scores 20
hits"; a commit gate re-derived it against the FIXED tool and got 16. The 20 was
measured on the PRE-FIX tool, whose listing composition the fix changed — so the
figure went stale the moment the thing it described was repaired, inside the
paragraph warning that this tool's figures go stale. THE LISTING IS A FUNCTION OF
THE TOOL AND THE CORPUS, AND BOTH MOVE. Run it.
⚠️⚠️ AND THE FIGURE THIS PASSAGE ORIGINALLY GAVE FOR `goaltender` — "really has
14" — WAS ITSELF WRONG, BECAUSE `--panels` WAS STILL WRONG WHEN IT WAS WRITTEN.
Two further errors were found on 24 September 2026 and BOTH OVER-REPORTED, which
is why neither was noticed: an over-count reads as thoroughness. (1) It counted
one panel per `⚠️` PARAGRAPH inside a blockquote; `remark-corpus.mjs:567` makes
the whole blockquote ONE aside and `:615` then skips its children. (2) It counted
indented CONTINUATION lines, which are part of the paragraph above and open no
panel. It also MISSED `> ### ⚠️` headings, the one under-counting limb.
⚠️ `--panels` NOW AGREES WITH `site/dist` ON EVERY FILE, NOT ONLY IN TOTAL —
validated per file against the built HTML, zero mismatches. **VALIDATE IT THAT WAY
AFTER ANY CHANGE TO IT, AND RUN IT FOR THE FIGURE**: a total can agree by
cancellation, and this tool's history is three successive wrong answers that each
looked plausible in aggregate.
⚠️⚠️ THE LESSON IS NOT "THE TOOL IS NOW RIGHT." It is that EVERY figure this tool
produced was quoted into this file and into briefs as measured fact, three times,
and the built HTML — which was sitting in `site/dist` the whole time — was never
the thing it was checked against. A TOOL THAT CLAIMS TO MIRROR ANOTHER FILE MUST
BE DIFFED AGAINST THAT FILE'S OUTPUT, NOT AGAINST ITS SOURCE READ BY EYE.
⚠️⚠️ NO LINE NUMBER IS CITED FOR THAT SLICE ANY MORE, AND THE REASON IS THIS
PASSAGE'S OWN HISTORY. It said `check_callout_flow.py:288`; the real line is 414,
AND IT WAS THIS VERY COMMIT'S OWN +140-LINE EDIT TO THAT SCRIPT THAT MOVED IT.
The passage that carries "A LINE NUMBER IS A FIGURE" was not updated with the
change it was describing. ⚠️ A LINE NUMBER IN A FILE YOU ARE EDITING IS STALE
BEFORE THE COMMIT LANDS — name the IDENTIFIER, which moves with the code.
⚠️ It also said "all 331 panels" while a line nineteen rows below, in the same
passage, said 358 — the paragraph contradicted itself. NO PANEL FIGURE IS WRITTEN
HERE; run the tool.
⚠️⚠️ THIS PASSAGE FIRST SAID THE LISTING WAS EMPTY — "prints its header and NO
LISTING AT ALL" — AND THAT WAS THE COORDINATOR'S OWN GREP PATTERN FAILING, NOT THE
TOOL. It grepped `^\s+content/` where the format is `^  panel  content/…`, got
zero, and wrote the zero into this file in bold as measured fact. A commit gate
reproduced the real behaviour and blocked on it. ⚠️ THE CORRECTED WARNING IS
MATERIALLY DIFFERENT FROM THE FALSE ONE: "no listing" tells an agent the output is
useless and it never greps; "sliced at 40" tells it to grep AND check whether its
file fell past the cut.
⚠️ AND IT WAS FOUND BY READING `remark-corpus.mjs`, NOT THIS TOOL: the docstring
claimed to mirror the plugin "exactly" and had done since it was written.
A COMMENT ASSERTING FIDELITY TO ANOTHER FILE IS NOT FIDELITY TO IT.
✅ FIXED 22 Oct 2026: `classify()` now files a `**`-opening line as "own paragraph"
only when its text starts with ⚠️ once the emphasis is stripped, so a move-2 repair
no longer reappears in the default or `--stacks` counts (default fell 848 → 32 with no
content change). FIGURES FROM BEFORE THAT DATE COUNT A DIFFERENT POPULATION. The
history below is kept as the record of why.
⚠⚠ THIS MATTERED BECAUSE THE DEFAULT AND `--stacks` OVER-COUNTED BY CONSTRUCTION:
`classify()` filed ANY paragraph OPENING `**bold**` as "own paragraph" wherever its
marker sat. Measured: a coordinator briefed "ELEVEN amber panels in a row" in
`rules_primer.md` on the strength of `--stacks`; the agent checked with `--panels` and
found THREE, with prose between two of them. ⚠️ THE OTHER EIGHT WERE ALREADY REPAIRED
— the marker had been moved mid-paragraph in an earlier round, which is exactly the
fix this file recommends.
⚠⚠ AND A MOVE-2 REPAIR REAPPEARS IN `--stacks` FOREVER: the tool's header says
"the AUDIO benefit is real and permanent; the COUNT benefit was an artefact. Do not
bank it." ⚠️ SO NEVER BRIEF A CALLOUT WAVE FROM `--stacks` ALONE, and never judge
one by whether `--stacks` fell — it will not. `--panels` is the measurement that moves.
⚠️ AND THE TWO CENSUSES ANSWER DIFFERENT QUESTIONS: `--panels` is what a READER sees;
the marked-PARAGRAPH count is what a LISTENER hears. A run of eleven bold prose
paragraphs each speaking "Important." is a real listener defect that `--panels` scores
as clean. `--by-section` groups them so one agent can be dispatched per document.
⚠️ `--stacks` LABELS TWO SHAPES AND THEY ARE NOT THE SAME DEFECT: `[one blockquote]`
is ONE long warning region, `[separate blocks]` is the real flow break.
⚠️⚠️ AND THE FIRST VERSION OF THIS PASSAGE GOT ITS OWN EXAMPLE WRONG, WHICH IS WHY THE
LABEL IS NOT TO BE TRUSTED OVER THE RAW LINES. It said the `goaltender.md:1049-1071` run
was "a single ~30-line nested blockquote" and that calling it nine callouts "would
describe a defect that is not there". THE RUN HAS BLANK LINES AT :1052 AND :1056 — it is
THREE PANELS. The coordinator put that false premise in a brief, the agent left the run
alone on the strength of it, and the tool's `stacks()` was the source: it called a run
"one blockquote" whenever every marked line began with ">", never looking at the blank
lines between them. Fixed now — but ⚠️ A BLANK LINE ENDS A BLOCKQUOTE, and when the
label and the raw lines disagree, THE RAW LINES ARE THE ANSWER.
⚠️ WORKLIST, and the target is NEVER zero. The test is the style guide's: does a
reader who acts on the section WITHOUT the warning get hurt, ejected or penalised? If
yes it STAYS and may only be moved or merged; if no it was a hedge wearing a marker.
⚠️ THE WORK IS PLACEMENT AND CONCISION, NOT REMOVAL — non-negotiables 3, 4 and 6
all bite here, and a document that ends with fewer callouts but a lost exception has
failed. NEVER SWEEP THIS PATTERN.
check_caption_echo.py — captions that REPEAT the prose block now directly
above them, which is the defect the caption wave and the marker wave create
together and neither creates alone. ⚠️ Three kinds of overlap are CORRECT and
its docstring names them: a region definition must match its owner word for
word, a disclosure voiced in two layers is propagation, and a repeated safety
limb is repeated on purpose. Only narrative restatement is cuttable, and the
tool cannot tell the difference.
check_readability.py — the readability programme's progress meter (owner, 19 Oct 2026):
per-document prose words, sentence lengths, paragraphs over 1,200 chars, Key Takeaways
over 60 words, rule references and ⚠ in prose. WORKLIST, never a gate. --json for
before/after; READABILITY_CONTENT_DIR points it at an archived tree for a baseline.
check_marker_pairs.py — paragraphs that carried a ⚠️ in HEAD and carry none
now. ⚠️ `md_to_speech.py` sets `important` PER PARAGRAPH, so a paragraph losing
its LAST marker silently loses a spoken "Important." and NO other checker can
see it. ⚠️⚠️ AND AN AGGREGATE DELTA HIDES IT IN BOTH DIRECTIONS: a wave showed
79 → 77 and the −2 was explained away as a sanctioned MERGE — only one of the two
was; on 25 September `team_play_and_culture.md` rose 24 → 33 while no paragraph
had lost its own marker, so a RISE hides a loss exactly as a fall does. ⚠️ It pairs
SPOKEN UNITS the way md_to_speech sets `important` — per paragraph, per LIST ITEM,
per blockquote inner paragraph, per facts line. Until 29 September 2026 it split on
blank lines only and MISSED SIX losses in one wave (rules_primer :798, shooting
:512/:514, special_teams :712/:1115/:1157); `--base <rev>` re-checks a committed
wave and reproduced all six. ✅ The list-fusion blind spot is fixed (19 Oct 2026):
units now come from md_to_speech's own `parse_blocks` and `_list_items`, so an
indented continuation no longer fuses a Common Mistakes list into one 13k-char
unit. List markers are no longer part of the key, so a Key Takeaway opening like
an Overview paragraph can collide with it and a LOST may pair two different
units — grep the key. ⚠️ It keys a unit by its first 60 characters with ⚠
and ** stripped, so a REWRITTEN OPENING reports as "no longer present by key" — a
CANDIDATE, not a finding. ⚠️ Keying on the opening hid the NEW half of a split ⚠️
paragraph (S3, body_contact_and_battles, nine halves), so since 19 October 2026
it also reports SPLIT HALF UNMARKED: an unmarked new unit whose text lies inside,
or shares 80+ alphanumerics with, a marked base unit. WORKLIST: read every hit.
```

## Scripts with no entry above

The block above is the old "Repository layout" text, and it never described these. Added
26 Dec 2026, when a project-health sweep found them missing. Each line gives the tool's
purpose from its own docstring and where its traps are written down. **Read that before
running the tool or naming it in a brief.**

**Gates.** CLAUDE.md "Writing content", step 6, gives their run order and build traps.
- `check_links.py`: internal link integrity for the markdown corpus. It takes `--quiet`.
- `check_absolutes.py`: unscoped absolute denials of a penalty tier. It reads diagram
  captions from `site/src/data/diagrams.json`, so run `build-diagrams.mjs` first if a
  diagram module changed.
- `check_geometry.py`: the rink coordinate table against `content/foundation/rink_map.md`,
  which owns the dimensions.
- `check_secrets.py`: fails on account-identifying or credential-shaped strings.
- `check_counts.py`: re-derives every live claim about the corpus's own size. `--update`
  is the last step before staging.

**Worklists described in CLAUDE.md "Writing content".** None has a `--strict`.
- `check_pointers.py`: spoken sentences that point at a layer the listener never hears.
- `check_rule_scope.py`: rule numbers whose book scope differs between the sites that cite them.
- `check_tables.py`: tables the speech renderer drops instead of reading aloud.
  `--near` lists the tables an ordinary edit will break.
- `check_zones.py`: shaded zone polygons that disagree about the region they name. It
  reads the built SVGs, so run `build-diagrams.mjs` first.

**Worklists described only in their docstrings.**
- `check_caption_negations.py`: negations that can carry onto a tail in the diagram caption layer.
- `check_caption_pairs.py`: diagram embeds whose trimmed caption relies on a sibling
  diagram that is not beside it.
- `check_chunk_splits.py`: a repaired value whose prohibition and remedy fall in
  different audio chunks.
- `check_external_links.py`: link-rot detection against a captured baseline.
- `check_label_paint.py`: diagram label text that crosses painted rink lines.

`check_audio_staleness.py` is described above. Since 26 Dec 2026 it starts each
Conversation episode from the commit recorded in `project/podcast_built_from.json`, where
one is recorded, and from the audio's install date otherwise.
