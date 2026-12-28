#!/usr/bin/env bash
#
# Test suite for .claude/hooks/git-guard.sh. Run from the repository root:
#
#     bash .claude/hooks/git-guard.test.sh
#
# Exits non-zero on any failure. It drives the hook with synthetic PreToolUse
# JSON and never runs the commands it tests.
#
# ⚠️ IT RUNS AGAINST A THROWAWAY INDEX, NOT YOURS. The hook reads the index (a
# commit with nothing staged is blocked), so until 25 Dec 2026 six commit cases
# passed or failed depending on whether the person running the suite happened to
# have something staged — and CI, with an empty index, would have failed them.
# GIT_INDEX_FILE points at a temp index built from HEAD plus one harmless staged
# path that reuses an existing blob, so no object is written and your real
# index is never touched.
#
# The "mention is not invocation" section is not padding. Three separate false
# positives shipped in this hook, each blocking a legitimate command, and each
# was a regex scanning the raw command line instead of the parsed git
# invocation. Add a case there whenever a new flag rule goes in.
GUARD=./.claude/hooks/git-guard.sh
fail=0; n=0

IDX_DIR="$(mktemp -d)"
trap 'rm -rf "$IDX_DIR"' EXIT
export GIT_INDEX_FILE="$IDX_DIR/index"
git read-tree HEAD || { echo "could not build a temp index from HEAD"; exit 1; }
git update-index --add --cacheinfo "100644,$(git rev-parse HEAD:README.md),docs/.git-guard-test-fixture" \
  || { echo "could not stage the test fixture"; exit 1; }

t() { # t <BLOCK|allow|ASK> <command>
  n=$((n+1))
  out="$(printf '{"tool_name":"Bash","tool_input":{"command":%s}}' \
      "$(python3 -c 'import json,sys;print(json.dumps(sys.argv[1]))' "$2")" \
    | "$GUARD" 2>&1)"
  code=$?
  case $code in
    0) got=$( [ "x$out" != "x" ] && echo "ASK" || echo "allow" ) ;;
    2) got="BLOCK" ;;
    *) got="ERR($code)" ;;
  esac
  if [ "$got" = "$1" ]; then m="  ok "; else m="FAIL"; fail=$((fail+1)); fi
  printf '%s %-6s(want %-6s) %s\n' "$m" "$got" "$1" "$(printf '%s' "$2" | head -1 | cut -c1-92)"
}

echo "── allowed: ordinary work ──"
t allow 'ls -la'
t allow 'python3 scripts/check_facts.py'
t allow 'git status --porcelain'
t allow 'git diff --cached --name-only'
t allow 'git log --grep=claude --oneline'
t allow 'git stash push -u -m wip'
t allow 'git add CLAUDE.md project/review_process.md'
t allow 'git add ./content/systems/breakouts.md'
t allow 'git add -p content/systems/faceoffs.md'
t allow 'git commit --amend --no-edit'
t allow 'git restore --staged content/systems/faceoffs.md'

echo
echo "── blocked: destructive ──"
t BLOCK 'git push --force origin main'
# Global options and aliases (27 Dec 2026): the rules anchor on `git <sub>`.
t BLOCK 'git -C . push --force'
t BLOCK 'git --git-dir=.git push -f'
t BLOCK 'git -c x=y push --force origin main'
# The alias is defined here, not taken from whoever runs the suite: until 27 Dec 2026
# this case used an alias in one machine's global config, so CI failed it.
GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=alias.guardtest GIT_CONFIG_VALUE_0='reset --hard' \
  t BLOCK 'git guardtest'
t BLOCK 'env git push -f'
t BLOCK 'GIT_TRACE=1 git reset --hard'
t BLOCK 'git -C . add -A'
t allow 'git -C site log -1'
t allow 'git --no-pager log -1'
t allow 'git -C . status'
t BLOCK 'env -i git push -f'
t BLOCK 'nice -n 5 git push --force'
t BLOCK "git -c alias.x='push --force' x"
t BLOCK 'git push origin +main'
t BLOCK 'git push -uf origin main'
t allow 'git push -u origin feature'
t allow 'git push --dry-run origin main'
t BLOCK "git -c alias.X='push -f' x origin main"
t allow 'git push --tags'
t allow 'git push origin --delete old-branch'
t BLOCK 'git push --mirror'
t BLOCK 'git push --delete origin main'
t BLOCK 'git push origin :main'
# A self-referential shell alias must terminate, and must not hide what follows it.
GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=alias.zz GIT_CONFIG_VALUE_0='!git zz' t BLOCK 'git zz; git push -f'
GIT_CONFIG_COUNT=2 GIT_CONFIG_KEY_0=alias.a GIT_CONFIG_VALUE_0='!git b' GIT_CONFIG_KEY_1=alias.b GIT_CONFIG_VALUE_1='!git a' t allow 'git a'
# A chain of plain aliases is followed.
GIT_CONFIG_COUNT=2 GIT_CONFIG_KEY_0=alias.q GIT_CONFIG_VALUE_0=r GIT_CONFIG_KEY_1=alias.r GIT_CONFIG_VALUE_1='push -f' t BLOCK 'git q'
# A newline outside quotes separates commands; a backslash-newline continues one.
t BLOCK $'git status\ngit push -f'
t BLOCK $'git push \\\n  --force origin main'
t allow $'git log -1\ngit status --short'
t BLOCK '( git push -f )'
t BLOCK '{ git push -f; }'
t allow '( cd site && git status )'
t BLOCK "echo \$'it\\'s'; git push -f"
t allow $'for f in a b; do\n  git log -1 -- "$f"\ndone'
# A very long command line must not time the hook out (aliases are read once per run).
t BLOCK "$(python3 -c "print('git status; '*3000 + 'git push -f')")"
t BLOCK 'git push -f'
t BLOCK 'git push --force-with-lease origin main'
t BLOCK 'git reset --hard HEAD~1'
t BLOCK 'git clean -fd'
t BLOCK 'git checkout .'
t BLOCK 'git restore .'
t BLOCK 'git filter-branch --tree-filter true HEAD'
t BLOCK 'git rebase -i HEAD~3'
t BLOCK 'git reflog expire --expire=now --all'
t BLOCK 'git branch -D main'
t BLOCK 'rm -rf .git/refs/original'

echo
echo "── blocked: skipping checks / secrets ──"
t BLOCK 'git commit --no-verify -m "x"'
t BLOCK 'git commit -n -m "x"'
t BLOCK 'git add infra/terraform.tfvars'
t BLOCK 'git add .env'

# A plan saved as `tfplan.www301` matched neither `tfplan` nor `*.tfplan` in
# .gitignore, and the guard's own patterns were anchored the same way, so it sat
# untracked and unignored in a public repository's working tree. The suite that
# exists to catch exactly this carried no tfplan case at all — which is why it
# escaped. These are those cases.
t BLOCK 'git add infra/tfplan'
t BLOCK 'git add infra/tfplan.www301'
t BLOCK 'git add infra/my.tfplan'
t BLOCK 'git add infra/my.tfplan.bak'

echo
echo "── blocked: blanket staging (both routes) ──"
t BLOCK 'git add .'
t BLOCK 'git add -A'
t BLOCK 'git add --all'
t BLOCK 'git add -u'
t BLOCK 'git add :/'
t BLOCK 'git add *'
t BLOCK 'git add -f .'
t BLOCK 'git add file.md && git add .'
t BLOCK 'git commit -am "sweep"'
t BLOCK 'git commit -a -m "sweep"'
t BLOCK 'git commit --all -m "sweep"'

echo
echo "── blocked: AI attribution in the message ──"
t BLOCK 'git commit -m "tidy

Co-Authored-By: Claude <n@a.com>"'
t BLOCK 'git commit -m "generated with an AI assistant"'
t BLOCK 'git commit -m "tidy up, thanks Claude"'
t BLOCK "$(printf 'git commit -F - <<EOF\nfix\n\nCo-Authored-By: Claude <x@y>\nEOF')"

echo
echo "── mention is not invocation (the three shipped false positives) ──"
t allow 'echo "never use git add . in this repo" >> notes.md'
t allow 'grep -rn "git add -A" project/'
t allow 'git commit -m "Block blanket staging: git add -A and git commit -am both sweep other agents work"'
t allow 'git commit -m "note -a and --all are now refused"'
t allow 'git commit -m "add .claude/agents/safety-reviewer.md"'
t allow 'git commit -m "wire .claude/hooks/git-guard.sh into .claude/settings.json"'
t allow 'out=$(git status); [ -n "$out" ] && echo dirty'
t allow "$(printf 'git commit -F - <<EOF\ndocument that git add -A is blocked\nEOF')"
t allow 'git commit --only -m "gate the corpus" -- CLAUDE.md project/review_process.md'

echo
echo "── plain push (no prompt since 13 Nov 2026; force-push still blocked above) ──"
t allow 'git push origin main'

echo
echo "── nothing staged (temp index reset to HEAD) ──"
git read-tree HEAD
t BLOCK 'git commit -m "x"'
t allow 'git commit --amend --no-edit'


echo
echo "── subagents (agent_id present): only read-only git and gh; no control-file writes ──"
ts() { # ts <BLOCK|allow> <command> — same as t, with agent_id set, as Claude Code sends for a subagent
  n=$((n+1))
  out="$(printf '{"tool_name":"Bash","agent_id":"t","agent_type":"x","tool_input":{"command":%s}}' \
      "$(python3 -c 'import json,sys;print(json.dumps(sys.argv[1]))' "$2")" | "$GUARD" 2>&1)"
  got=$( [ $? -eq 2 ] && echo BLOCK || echo allow )
  if [ "$got" != "$1" ]; then fail=$((fail+1)); echo "FAIL (want $1, got $got): $2"; fi
}
tf() { # tf <BLOCK|allow> <file_path> — the Edit/Write hook
  n=$((n+1))
  printf '{"tool_name":"Write","agent_id":"t","tool_input":{"file_path":"%s"}}' "$2" \
    | python3 ./.claude/hooks/subagent_guard.py 2>/dev/null
  got=$( [ $? -eq 2 ] && echo BLOCK || echo allow )
  if [ "$got" != "$1" ]; then fail=$((fail+1)); echo "FAIL (want $1, got $got): file $2"; fi
}
for c in 'git push' 'git commit -m x' 'git add f' 'GIT_DIR=.git git push' "bash -c 'git push'" \
         '(git push)' 'echo $(git push)' 'env git push' 'xargs git push' 'GIT push' \
         'git -C "a b" push' 'git pull-push-rec' 'git branch -f main HEAD~1' 'git send-pack origin' \
         'gh api -X PUT repos/a/b/contents/x' 'gh api repos/a/b/issues -f title=x' 'gh pr merge 1' \
         'echo x > .git/config' "sed -i '' s/a/b/ .claude/hooks/git-guard.sh" 'git config core.hooksPath /tmp' \
         "git log -1 --format='exit 0' --output=.claude/hooks/git-guard.sh" 'git -c core.fsmonitor=touch status' \
         'git grep -Otouch x' 'GIT_PAGER=touch git log' 'echo "$(git push)"' "bash -lc 'git push'" \
         "bash <<< 'git push'" 'echo push | xargs git' 'exec -a foo git push' \
         'gh api -f a=b -X PUT --jq GET repos/a/b/contents/x' 'gh api graphql -f query=x' 'gh auth token' \
         'curl -X PUT https://api.github.com/repos/a/b/contents/x' 'echo x>.claude/hooks/x' \
         'cd .claude && echo x > hooks/git-guard.sh' "python3 -c \"open('.git/config','w')\"" \
         'cp x scripts/check_links.py' 'echo x >> ~/.gitconfig' 'git $(echo push)' 'xcrun git push' \
         '/usr/libexec/git-core/git-credential-osxkeychain get' 'HOME=/x git status' \
         'export GIT_CONFIG_COUNT=1; git status' 'dd if=x of=.claude/hooks/x' 'pushd .claude && echo x > hooks/x' \
         'curl -K cfg' 'gh api -X GET /graphql -f query=x' 'echo x > site/astro.config.mjs' \
         'echo x >> ~/.nvm/nvm.sh' 'ln -s .claude c' 'tar -C .git/ -xf x.tar'; do
  ts BLOCK "$c"
done
for c in 'git status' 'git diff --cached' 'git log --grep commit' 'git show :content/x.md' \
         'git remote -v' 'git stash list' 'git config --get user.name' 'git branch --show-current' \
         'echo "git commit"' 'gh pr list' 'gh api repos/a/b' 'gh auth status' \
         'cat .claude/hooks/git-guard.sh' 'ls > /tmp/out.txt' \
         'bash .claude/hooks/git-guard.test.sh 2>&1 | tail -5' 'git diff .claude/ > /tmp/d.txt' \
         'git show HEAD:.claude/hooks/git-guard.sh > /tmp/old.sh' 'ls .claude/agents/ 2>/dev/null' \
         "python3 -c \"print(open('.claude/settings.json').read())\"" 'xargs -0 grep -l x' \
         'gh api --paginate repos/a/b/issues > /tmp/i.json' 'git ls-remote origin' \
         'cp scripts/check_facts.py /tmp/s/' 'tar -czf /tmp/s/x.tgz .claude' 'PAGER=cat git log' \
         'git -c core.quotepath=off status' 'git show $(git rev-parse HEAD) --stat'; do
  ts allow "$c"
done
tf BLOCK '.claude/hooks/git-guard.sh'
tf BLOCK '/Users/x/repo/.claude/settings.json'
tf BLOCK '.git/config'
tf BLOCK './.github/workflows/ci.yml'
tf BLOCK '.CLAUDE/hooks/git-guard.sh'
tf BLOCK 'scripts/check_facts.py'
tf BLOCK "$HOME/.gitconfig"
tf BLOCK '.claude/worktrees/w1/.git/config'
tf allow '.claude/worktrees/w1/content/x.md'
tf allow 'content/foundation/rink_map.md'
tf allow '/private/tmp/scratch/notes.md'
# The main session (no agent_id) is never affected by the subagent rules.
t allow 'git status'
n=$((n+1)); printf '{"tool_name":"Write","tool_input":{"file_path":".claude/x"}}' | python3 ./.claude/hooks/subagent_guard.py 2>/dev/null \
  || { fail=$((fail+1)); echo "FAIL: main-session Write to .claude/ blocked"; }
echo
echo "$n cases; $fail failure(s)"
[ $fail -eq 0 ] && echo "ALL PASS"
exit $fail
