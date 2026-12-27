# Prompt-injection hardening for the project-health sweep (27 Dec 2026)

The owner asked whether the project-health sweep exposes the project to prompt injection
when it reads GitHub issues, PRs, listener comments and other internet content. The sweep
reads text strangers wrote AND can push to a branch that deploys to production, so the
answer was yes, and six changes were proposed. This record covers making them.

## Owner's go-ahead (C12 b)

The owner, in this session, on 27 Dec 2026, answering the six proposed changes:

> "yes all 6"

## What changed

1. **Quarantine readers.** New agents `.claude/agents/untrusted-reader.md` (tools: `Read`,
   `Glob`; no network, no commands, no writes) and `untrusted-page-reader.md` (Chrome
   read-only tools: open a named URL and read its text; no clicks, no JavaScript, no files).
   Each returns a fixed form (kind, date, summary in its own words, content problem, asks
   for reply, injection suspected) and never quotes, passes on links or commands, or
   records personal details. The sweep saves stranger text to a file with `gh` or `curl`
   without printing it, and only a reader sees it. Neither reader holds both local files and
   the network. Residual risk, stated in the page reader's definition and in the skill: the
   logged-in pages it reads run their own scripts, and it could carry what one page shows
   into a URL it opens; that it opens only the URLs in its brief is a rule it follows, not a
   limit.
2. **Browser hygiene** (`SKILL.md`): feedback pages are read with page text only, never a
   click, in their own tab, closed before any settings or admin page; the sweep never opens
   them itself; browser sections are skipped in loop mode.
3. **Subagents lose the routes to production.** New `.claude/hooks/subagent_guard.py`,
   called by `git-guard.sh` for any Bash call carrying an `agent_id` and directly as a
   PreToolUse hook for Edit/Write/MultiEdit/NotebookEdit (`settings.json`). For a subagent
   it allows only read-only git and gh, blocks git options that run a command or write a
   file, blocks HTTP writes to GitHub by curl, wget and httpie, and blocks writes to the
   controls (`.claude/`, `.git/`, `.github/`, the repository's checkers, build config and
   plugins, and the home files that configure git, the shell, node, npm, gh and aws). The
   main session is untouched: no `agent_id` means nothing applies, and malformed input
   fails open for the main session and closed for a subagent.
4. **Rulebook intake** (`SKILL.md`, new section): fetch only from the publisher domain in
   `sources/README.md`, record SHA-256 and size, note that the corporate TLS proxy means
   integrity cannot be confirmed from this machine, diff the new extraction against the old
   with the diff summarised by `untrusted-reader`, and the owner confirms before anything in
   `sources/` is replaced.
5. **No stranger text into files** (`project/untrusted_input.md` rule 6, `SKILL.md`): plan
   rows, records, state and commit messages paraphrase, name the source, and say it came
   from outside.
6. **iVoox**: the skill's listings row, `PODCAST_MANUAL_STEPS.md` step 6 and the
   `OPEN_ITEMS.md` owner-only row now record the live listing (confirmed 27 Dec 2026).

Also: `CLAUDE.md` agent table gains the two readers; `OPEN_ITEMS.md` gains a row, found by
the review, that `git-guard.sh`'s main-session rules miss git global options
(`git -C . push --force`); that is a separate control change, not made here.

## Review (C12 a)

The reviewer was one `general-purpose` subagent dispatched by the coordinator for this
review ("C12 review of injection hardening", agent id `a2bbff179ba006110`), resumed for each
pass. It wrote none of the change: every edit to the staged files was the coordinator's, and
the reviewer worked only in its own scratch directory. It ran four passes, each asking
whether anything weakens, bypasses or silences a check, and attacking the guard with
synthetic hook input.

- **Pass 1** found bypasses through git aliases, `bash -c` and command substitution;
  the guard became an allowlist.
- **Pass 2** found the most serious hole: an allowlisted `git log --output=<file>` could
  overwrite `git-guard.sh` itself, which would disable every rule for the main session too.
  Also git's command-running options (`-c core.fsmonitor`, `grep -O`, `GIT_PAGER`), quoted
  substitution, shell flag clusters, stdin-fed shells, wrapper option values, gh api body
  and graphql loopholes, case-variant paths, and false positives on commands reviewers run.
  All closed.
  Its fsmonitor proof ran for real in the repository root and created two empty files; the
  coordinator inspected and removed them, and later passes used synthetic input only.
- **Pass 3** found about 20 narrower bypasses (unquoted `git $(echo push)`, unlisted
  wrappers, git's dashed binaries and credential helper, config through `export` or
  `HOME=`, unmodelled writers, build files the deploy workflow runs). The cheap ones were
  closed and false positives fixed.
- **Pass 4**, on the final delta: no weakening (197 cases without `agent_id`, all exit 0),
  no false positive on commands reviewers, the commit gate or site-reviewer run, and two
  doc lines that overclaimed, both corrected. The `git-<name>` rule it found firing on
  text inside `grep` and `echo` was narrowed to command position.
- **Commit gate (first run)** blocked only because this record did not name the reviewer
  (added above), and flagged a sentence in `SKILL.md` section 4 that an earlier edit had
  split; it was restored to the committed wording plus the new routing sentence.

Tests: `.claude/hooks/git-guard.test.sh` 149 cases, 0 failures;
`protected-read-guard.test.sh` all pass; the coordinator's harnesses of every reported
bypass and false positive, 0 wrong.

## What this does not do, and the residual risk

- **A parser cannot contain Bash.** Every pass found new bypass classes, and a further pass
  would too. The guard's docstring says its "cannot see" list is a sample. It narrows what an
  injected subagent can do; it is not a security boundary. Behind it sit the written rule,
  auto mode's classifier and the commit gate.
- **Known open classes:** git or gh run from a script file or another language; names built
  at run time; writes by a route that never names the path; code the coordinator or CI runs
  from an unprotected place (for example `site/src/components`, built on deploy); MCP tools a
  subagent holds.
- **Still blocked though harmless:** a read-only `gh api graphql` query, and
  `... | xargs git show`. Both have read-only alternatives.
- **Untested against live input:** the passes used synthetic hook JSON. Whether Claude Code
  always supplies `cwd` and `CLAUDE_PROJECT_DIR` as assumed was not checked; one live
  subagent call (`git push --dry-run` blocked, `git status` allowed) was.
- **Worktree-isolation agents:** writes under `.claude/worktrees/<name>/` are allowed except
  that worktree's own controls; not exercised with a real isolated agent.
- **New agent definitions** register when a session starts; this session's registry picked
  up `untrusted-page-reader` mid-session, and `untrusted-reader`'s new definition was not
  re-checked.
