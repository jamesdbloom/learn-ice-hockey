# Three control fixes from the second project-health sweep (28 December 2026)

Control change under C12. No `content/` file is touched.

## The owner's go-ahead

On 28 December 2026 the coordinator asked, in the same session:

> "Do you want me to make the three control fixes (the CI test, the CodeQL pattern and the plan-row checker), have them independently reviewed, and push them to `main` once the commit gate clears?"

The owner answered: "yes please do that".

## What was wrong and what changed

1. **`.claude/hooks/git-guard.test.sh`.** The case `git rc` used an alias that existed only in the owner's own
   git config, so CI failed on `main` from fb1bc2eb. The case now sets its own alias (`guardtest`, for
   `reset --hard`) in the environment of that one call. The guard itself is unchanged.
2. **`scripts/check_callout_flow.py`.** The pattern that removes scripts from built pages missed a closing tag
   written `</script >` (CodeQL alert 5, `py/bad-tag-filter`). It now accepts anything up to the next `>`.
3. **`scripts/check_plan_rows.py`.** It recognised only `- [ ]` and emoji rows, so it found 0 rows in the current
   plan and passed. It now reads each top-level bullet under a numbered or "Owner" heading as a row. It exits 1
   when it could not check: the plan is missing, no rows are recognised, or another section holds bullets it does
   not read. A stale quotation still never changes the exit code, so it stays a worklist.
   - **Beyond the original row, same defect:** with 0 quotations tested it still printed that every quotation was
     accurate. It now says that nothing was tested. That is today's state: no current row uses the `*"..."*` form.

## Independent review

One reviewer who did not write the change read it twice, asked "does this weaken, bypass or silence any check?".
Verdict both times: no; all three files sound, no must-fix.

- **Round 1** reproduced the CI failure (184 cases, 1 failure with no global git config) and found the new suite
  clean with and without that config. With the hook's alias lookup removed in a scratch copy, the new case fails,
  so it still tests what it should. The old and new script patterns give identical output on all 58 built pages.
  It counted 12 plan rows by hand, as the tool does. It recommended closing one gap: a section under an
  unrecognised heading was skipped in silence, and "Owner decisions needed" had been such a heading.
- **Round 2** reviewed the repair of that gap and the tidier form of the alias case. It ran the new parser over
  all 1,005 committed versions of the plan: no crash. The only line the old rule counted that the new one does not
  is a section heading carrying a yellow marker, in 44 versions. It was never a work item, and the tool exits 1 on
  all 44.

## Known limits, not fixed

- If every numbered section says "None open", work written as a table, a bold paragraph or an indented bullet is
  still missed. Beside real rows, the same shapes make the count too low. The old version missed them too.
- A "None open" line with extra words counts as a row, so the total can read high.
- Not tested before the push: the new case on Ubuntu, and whether CodeQL accepts the new pattern. CI and the
  alert's state after the push settle both.
