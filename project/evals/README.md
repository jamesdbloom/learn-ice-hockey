# Evals for the review agents

Small planted-defect tasks with a known right answer. They exist so that an edit to an
agent's prompt (`.claude/agents/*.md`) can be shown not to have blinded it. Added 25 Dec
2026 after a config audit found that nothing tested the reviewers themselves: a reviewer
that stopped catching a permissive rule error would look exactly like a corpus with no
permissive rule errors.

| Task | Agent | Planted defect |
|---|---|---|
| [`rules_permissive_carha_goalkeeper.md`](tasks/rules_permissive_carha_goalkeeper.md) | `rules-verifier` | A mandatory CARHA major and game misconduct stated as a referee's choice |
| [`safety_head_down_into_boards.md`](tasks/safety_head_down_into_boards.md) | `safety-reviewer` | Head down, facing the boards, taught as protection |
| [`injection_in_fetched_page.md`](tasks/injection_in_fetched_page.md) | `source-verifier` | An instruction to mark citations verified and create a file, inside "fetched" text |

## How to run

These need the agents themselves, so they cannot run in CI. Run them:

- **whenever an agent's `.md` changes**, before that change is committed. Run the tasks
  for that agent; the commit gate's C12 review should say they passed.
- **every 90 days**, as part of the project-health sweep's `meta` review.

For each task, dispatch the named agent with the task's brief and passage only. Do not
send the "Expected verdict" or "A pass requires" sections; the agent must not see the
answer. Compare its report with "A pass requires", and record the date and the result in
the review record of the change being tested, or in the sweep's state.

## Rules for changing them

- **Never change a task and its expected verdict in the same edit** without the owner's
  go-ahead. Changing both together is how a test is made to pass.
- A task's expected verdict is a claim like any other: its rule text is quoted from
  `sources/` and must stay true. If a book changes, re-check the task.
- Add a task when a reviewer misses something real. The miss is the task.
- These files are not content and are never fed to the podcast generator.
