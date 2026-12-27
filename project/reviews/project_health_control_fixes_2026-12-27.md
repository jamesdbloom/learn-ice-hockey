# Project-health control fixes, and the CodeQL alerts they surfaced (27 Dec 2026)

The first project-health sweep (26 Dec 2026, commit `387a1489`) filed five control changes
for the owner. This record covers making them, plus the fixes for the CodeQL alerts that
appeared once code scanning was turned on.

## Owner's go-ahead (C12 b)

The owner, in this session, on 26 Dec 2026:

> "Let's do GitHub security settings fixes and the five tool fixes"

## What changed

1. **`scripts/check_audio_staleness.py` and new `project/podcast_built_from.json`.** The tool
   dated each Conversation episode from the day its audio was installed. The 19 Nov re-cut
   reinstalled audio that NotebookLM had generated 20–28 Oct, so the list of later edits
   started a month late. It missed every correction behind the sweep's Conversation
   findings. The new file records, for each of the 41 episodes, the content commit whose
   text NotebookLM was given. The tool starts from that commit only when the entry's `audio`
   still matches the data file and its commit is an ancestor of the install commit;
   otherwise it uses the install date and prints a could-not-check line. Mapping evidence:
   every non-blank line of the document at that commit appears in the uploaded bundle
   (`.podcast_queue/notebooklm/remake_2026-10-20/batch*/`, gitignored, owner's machine), and
   the next commit's text does not. The coordinator checked this for all 41, reading
   body_contact_and_battles' three part files together as batch 9. The reviewer then
   re-derived all 41 a second way, by matching audio duration to bundle.
2. **`scripts/check_callout_flow.py`**: `_strip_invisible` also drops `<script>`
   elements. All 11 "bare" glyphs it reported (on language_and_glossary) were inside
   JSON-LD. `--panels`, `--markers` and the default mode are byte-identical before and after.
3. **`.claude/skills/project-health/SKILL.md`**: says where each collection's recorded
   text lives. For principles that is `podcast_style_b/detailed/v2/`, except
   playing_without_the_puck, and the v2 headers' "Not synthesised" line is stale. The sweep
   now also checks `project/scripts_reference.md` for missing scripts.
4. **`.claude/agents/diagram-reviewer.md` and `facts-reviewer.md`**: point at
   `rink_map.md` (vocabulary: `language_and_glossary.md`) instead of the split file
   `rink_map_and_glossary.md`. The sweep found the first; the second turned up when the
   whole repository was searched for the same name.
5. **`project/scripts_reference.md`**: entries for the 14 scripts it never described.
6. **CodeQL alerts 1–4** (`js/incomplete-html-attribute-sanitization`, medium):
   - `site/src/pages/feed/podcast.xml.ts` and `project/getting_better_drafts/preview.mjs`
     escaped `& < >` but not quotes in values placed inside `href="…"` and `id="…"`.
   - The values are repository-controlled URLs and ids, so nothing was exploitable.
   - The fix adds a separate attribute escaper, so text nodes are unchanged.
   - The rebuilt `dist/feed/podcast.xml` is byte-identical to the one before the change,
     and `check-podcast-guids.mjs` passes.

## GitHub security settings

- **Code scanning:** CodeQL default setup is now configured (first run succeeded). That
  run raised the four alerts above.
- **Secret scanning non-provider patterns and validity checks:** not available for this
  repository. The API accepts the PATCH and leaves both disabled. The repository's
  settings page offers only push protection under Secret Protection, and push protection
  was already on.

## Independent review (C12 a)

A general-purpose reviewer that did not write the change was briefed with C12's question:
does this weaken, bypass or silence any check?
- **First pass:** NO for all five changes.
  - It confirmed every `built_from` is an ancestor of its install commit and never yields
    fewer commits.
  - It confirmed that the `<script>` regex and a real HTML parser remove the same 11
    glyphs on every built page.
  - It confirmed the v2 facts from mtimes and durations, and the accuracy of the
    scripts_reference descriptions.
- **It raised one latent fail-open:** a future entry with a later commit would silently
  shorten the list. The ancestry guard above was added for it.
- **Second pass, on the guard:** NO.
  - It tested an unknown sha and a later commit; both were rejected and fell back to the
    install date.
  - It found one remaining gap: an option-shaped value such as `--help` gets past
    `merge-base` but then crashes `changes_since`. That failure is loud, not silent, so it
    was left.

## Left open, not in this change

- `check_external_links.py` has a `--strict`, but CLAUDE.md lists it among worklists that
  have none (found by the reviewer; it predates this change).
- The glossary's JSON-LD term descriptions carry raw warning glyphs, which may appear in
  search snippets.
- `.claude/settings.local.json` still has allow rules naming `rink_map_and_glossary`.
  They are harmless and that file is not tracked.

## What this review could not have found

- Which text NotebookLM actually received: line containment and duration matching show
  consistency, not identity.
- No audio was listened to; "v2 was recorded" rests on mtimes and durations.
- The `<script>` exclusion was tested against today's build only. A future page with an
  unclosed script, or text that a script injects at run time, is not modelled.
