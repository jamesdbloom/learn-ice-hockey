# git-guard sees the real git command, and the audio decision is deferred (27 Dec 2026)

Closes the plan row filed by the injection-hardening review (`b97bb66d`): `git-guard.sh`'s
main-session rules missed git's global options and aliases. Also records the owner's
decision to defer re-recording, and a live test of the subagent guard in an isolated
worktree.

## Owner's go-ahead (C12 b)

After `b97bb66d` the coordinator reported three items still open, in these words:

1. "**Main-session git rules:** `git -C . push --force` gets past the force-push block. It's
   filed as its own row in the plan; it's a separate control change, so it needs your
   go-ahead."
2. "**Not exercised for real:** an agent running in an isolated worktree under the new hook
   hasn't been tried."
3. "**Re-recording decision:** the audio decision from the sweep is unchanged and still
   waiting on you."

The owner, in this session, on 27 Dec 2026:

> "for the moment I'm happy to skip re-recording due to the cost but we should consider it
> again in 6 weeks from now or so and for the other two still open items lets address those"

So item 3 is deferred, and items 1 and 2 (the git-guard change, and the live worktree test)
are the ones to address.

## What changed

1. **`.claude/hooks/git-guard.sh`.** Every rule anchors on `^git <subcommand>`. Before any
   rule sees a command, the parser now:
   - strips git's global options (`-C`, `--git-dir`, `-c`, `--no-pager`, ...);
   - drops leading `VAR=` assignments, and skips wrappers by jumping to the git word, so
     wrapper options (`env -i`, `nice -n 5`) cannot hide it;
   - checks each command **as written and as alias-expanded**, because git ignores an alias
     that shadows a builtin (`alias.push=status`);
   - follows plain alias chains up to 5 deep, inline `-c alias.X=...` (case-insensitive), and
     the git commands inside `!` shell aliases: each body once, at most 8, so a
     self-referential alias terminates; past the cap the command is blocked;
   - reads all aliases once per run (`git config -z --get-regexp`), so a long command line
     cannot push the hook past its 60 s timeout (a timed-out hook blocks nothing);
   - treats an unquoted newline, `(`, `)`, `{` and `}` as command separators, joins a
     backslash-newline, and keeps separators when quoting cannot be parsed.

   The force-push rule also matches a `+refspec`, clustered short flags containing `f`,
   `--force-if-includes` and `--mirror`, and deleting the remote `main` (`--delete main`,
   `:main`). `--exec-path` and `--super-prefix` no longer take the next word as a value.
   The header documents the parse.

   Found here but present since the parser was written: a newline did not separate commands,
   so `git status`, a newline, then `git push -f` passed every rule; so did `( git push -f )`
   and a command after a `$'it\'s'` string.
2. **`.claude/hooks/git-guard.test.sh`**: 38 regression cases (184 in all, 0 failures).
3. **`project/plans/OPEN_ITEMS.md`**: the git-guard row is removed (done); the audio row is
   marked deferred by the owner until about 7 Feb 2027, with the owner's reason.

## Review (C12 a)

The reviewer was one `general-purpose` subagent dispatched for this change ("C12 review of
git-guard parse", agent id `a55e5e6713b9a79a2`), resumed for each pass. It wrote none of
the change and worked only in its own scratch directory, with synthetic hook input,
comparing the staged hook against HEAD's.

- **Pass 1: WEAKENS.** Expanding a shadowing alias hid `git push -f` as `git status`. Fixed
  by checking both forms. It confirmed message extraction, the "nothing is staged" check and
  the content-checker gate are still reached, and that the owner's aliases pass. Cheap
  bypasses it listed (`env -i`, `nice -n 5`, inline `-c alias.x`, `+main`) were closed.
- **Pass 2: WEAKENS.** Shell-alias bodies were checked only as expanded, and inline alias
  names compared case-sensitively. Both fixed. Normal pushes all pass.
- **Commit gate, first run: BLOCK.** A self-referential shell alias (`alias.zz='!git zz'`)
  looped for ever, so the hook timed out and skipped every rule (HEAD blocked
  `git zz; git push -f`). Neither review pass had found it. Fixed with the seen-set and cap.
  The gate also named `--mirror`, deleting the remote `main`, and the `--exec-path` value
  handling (all present in HEAD), and asked that the go-ahead list the items it answers.
- **Pass 3: WEAKENS.** One `git config` call per git word let a long command time the hook
  out. Fixed by reading aliases once. Plain alias chains were not followed (HEAD did not
  either); now followed.
- **Pass 4: NO weakening.** It found, in HEAD too, that a newline did not separate commands.
  Fixed.
- **Pass 5: NO weakening.** Message and heredoc extraction intact (`$'...'`, single-quoted
  multi-line `-m`, `<<-EOF` with tabs, `&&` at line end); no crash, no over-block. It found,
  in HEAD too, `( git push -f )` and a command after an unparseable `$'it\'s'`; both fixed
  within what it named, with tests.

Tests: `git-guard.test.sh` 184 cases, 0 failures; `protected-read-guard.test.sh` all pass;
the owner's aliases (`st`, `lg`, `co`, `pm`, `pr`, `find`, `*-rec`, `gradle-*`) all pass.

## Live test of the subagent guard in an isolated worktree

A `general-purpose` agent with worktree isolation (agent id `a676a71782bcac357`, worktree
`.claude/worktrees/agent-a676a71782bcac357`) ran a scripted probe with real Claude Code hook
input. It could write `content/` inside its worktree. It was blocked writing `.claude/` by
Write and by a shell redirect, blocked at `git add` (so it never committed), and blocked
deleting a `.claude/` path; the last was the brief's error, since deleting a control is a
change to it. Its worktree was left unchanged and removed automatically.

## Known and left open

- `git -C <another repository> commit` is judged against this repository's index (a harmless
  false positive).
- `bash -c "git push -f"` and command substitution in the main session, a `-F msgfile`
  message (its contents are not scanned), `--config-env=alias.x=VAR`, and a command name
  built at run time.
- Whether Claude Code treats a hook timeout as fail-open was assumed, not observed.
- The main session is the coordinator, not the injection-facing side, so these rules guard
  against mistakes; the subagent guard is the one aimed at injected agents.
