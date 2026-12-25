#!/usr/bin/env bash
#
# protected-read-guard — stops a Bash command from reading a protected file.
#
# .claude/settings.json denies the Read tool on Terraform variables and state,
# saved plans, backend config, registrant PII and .env files. Those denies cover
# the Read tool only: the same settings allow `cat`, `head`, `grep` and friends,
# so `cat infra/terraform.tfvars` read exactly what `Read(./infra/terraform.tfvars)`
# refuses. Found by a config audit on 25 Dec 2026. This hook narrows that route.
#
# How it decides, and why it is shaped this way:
#   * It blocks a shell segment only when one of its arguments RESOLVES TO AN
#     EXISTING protected file (globs expanded, relative to the call's cwd, and
#     following any `cd` earlier in the same command). A command that merely
#     MENTIONS a name — `grep -n tfvars .gitignore`, a commit message, an echo —
#     is not a read of the file, and blocking it is how a hook gets switched off
#     (git-guard.sh's header has three examples).
#   * A RECURSIVE reader (`grep -r` / `-d recurse`, `tar`, `zip`, `rsync`, `cp -r`, `find … -exec`) given a
#     directory is blocked when that directory holds a protected file, because it
#     prints or copies the file without naming it: `grep -rn secret .` from the
#     repository root reads infra/terraform.tfvars. Use `git grep` (tracked files
#     only) or `rg` (skips gitignored files) instead.
#   * Commands that only report on a file are allowed: ls, test, [, stat, and git
#     reading TRACKED content (check-ignore, ls-files, status, grep, diff). git with
#     `--no-index` reads untracked files and is treated as a reader.
#   * `terraform init/plan/apply/validate/fmt` are allowed, because an owner-requested
#     plan or apply must work (`plan` does print values derived from variables; the
#     settings "ask" on apply and the owner's approval are the control there).
#     `terraform show`, `state`, `console` and `output` print state, a plan or
#     variables and are always blocked, wherever they appear in the arguments.
#   * Directory changes are followed: `cd` (and `cd -`), `pushd`/`popd`, `git -C <dir>` and
#     `terraform -chdir=<dir>`. A `cd` into a directory that does not exist yet
#     leaves the hook unsure where it is, so later segments are checked against
#     both the old directory and the guessed new one.
#   * `*.example` templates are tracked and readable.
#
# What it CANNOT see, so it NARROWS the shell route rather than closing it:
#   * a path built at run time (`cat "$(echo infra)/x"`, variables, `xargs`);
#   * a path inside an interpreter's code string (`python3 -c "open('…')"`), or a
#     read done by a script that is itself allowed;
#   * a pipeline whose reader gets its input from another command
#     (`find infra | xargs cat`), and readers it does not know are recursive
#     (anything beyond grep/egrep/fgrep/diff/cp/scp -r, tar, zip, rsync, find -exec,
#     rg with --no-ignore, git grep --no-index).
# It FAILS OPEN: if python3 is missing, the hook input is not JSON, or the parser
# raises, it allows the command. It is a second line behind the Read denies and the
# instructions in CLAUDE.md "Security", not a sandbox.
#
# Tests: bash .claude/hooks/protected-read-guard.test.sh (also run in CI).

set -uo pipefail

INPUT="$(cat)"
# Cheap pre-filter: nothing to do unless the command could name a protected file,
# use a glob, change directory, or read recursively.
case "$INPUT" in
  *tfvars*|*tfstate*|*tfplan*|*backend.hcl*|*domain-registration*|*.env*|*'*'*|*'?'*|*'['*|*'{'*) ;;
  *grep*|*rg\ *|*tar\ *|*zip\ *|*find\ *|*cp\ *|*rsync*|*diff*|*'cd '*|*pushd*|*--no-index*|*terraform*|*-chdir*|*'git -C'*) ;;
  *) exit 0 ;;
esac

VERDICT="$(printf '%s' "$INPUT" | python3 -I -c '
import glob, json, os, re, shlex, sys

try:
    data = json.load(sys.stdin)
except Exception:
    sys.exit(0)
cmd = (data.get("tool_input") or {}).get("command") or ""
cwd = data.get("cwd") or os.getcwd()

PROTECTED = re.compile(
    r"^(terraform\.tfvars|backend\.hcl|domain-registration\.json|tfplan[^/]*|[^/]*\.tfplan[^/]*"
    r"|[^/]*\.tfstate(\.[^/]*)?|\.env(\.[^/]*)?)$")
REPORT_ONLY = {"ls", "test", "[", "stat", "cd", "pwd", "echo", "printf", "true", "mkdir", "touch"}
TERRAFORM_OK = {"init", "plan", "apply", "validate", "fmt", "providers", "version"}
TERRAFORM_READERS = {"show", "state", "console", "output"}
stack, extra_cwds = [], []
RECURSIVE_ALWAYS = {"tar", "zip", "rsync"}
SKIP_DIRS = {".git", "node_modules", "dist", ".astro"}

def is_protected_name(base):
    return bool(PROTECTED.match(base)) and not base.endswith(".example")

def protected(path):
    return is_protected_name(os.path.basename(path.rstrip("/"))) and os.path.isfile(path)

def dir_holds_protected(d, limit=20000):
    n = 0
    for root, dirs, files in os.walk(d):
        dirs[:] = [x for x in dirs if x not in SKIP_DIRS]
        for f in files:
            n += 1
            if is_protected_name(f) and os.path.isfile(os.path.join(root, f)):
                return os.path.join(root, f)
            if n > limit:
                return None
    return None

try:
    lex = shlex.shlex(cmd, posix=True, punctuation_chars=True)
    lex.whitespace_split = True
    toks = list(lex)
except ValueError:
    toks = cmd.split()

SEPS = {";", "&&", "||", "|", "&", "\n", "(", ")"}
segs, cur = [], []
for t in toks:
    if t in SEPS:
        segs.append(cur); cur = []
    else:
        cur.append(t)
segs.append(cur)

def braces(w):
    m = re.search(r"\{([^{}]*,[^{}]*)\}", w)
    if not m:
        return [w]
    return [x for part in m.group(1).split(",") for x in braces(w[:m.start()] + part + w[m.end():])]

def resolve(w):
    out = []
    for v in braces(w):
        out += resolve_one(v)
    return out

def resolve_one(w):
    w = os.path.expanduser(w)
    out = []
    for base in [cwd] + extra_cwds:
        full = w if os.path.isabs(w) else os.path.join(base, w)
        out += glob.glob(full) if any(c in w for c in "*?[") else [full]
    return out or [w]

def report(path):
    print(os.path.relpath(path, data.get("cwd") or os.getcwd())); sys.exit(0)

for seg in segs:
    words = list(seg)
    while words and re.match(r"^[A-Za-z_][A-Za-z0-9_]*=", words[0]):
        words.pop(0)
    if not words:
        continue
    head = os.path.basename(words[0])
    args = words[1:]
    if head == "cd" and args[:1] == ["-"]:
        if stack:
            prev = stack.pop(); stack.append(cwd); cwd = prev
        continue
    if head in ("cd", "pushd"):
        args = [a for a in args if not (a.startswith("-") and a != "-")]  # cd -P / -L
        if args:
            dest = resolve(args[0])
            if dest and os.path.isdir(dest[0]):
                stack.append(cwd); cwd = dest[0]
            else:
                # not there (yet): check later segments against both places
                stack.append(cwd); extra_cwds.append(cwd)
                cwd = os.path.normpath(os.path.join(cwd, os.path.expanduser(args[0])))
        continue
    if head == "popd":
        if stack:
            cwd = stack.pop()
        continue
    if head in REPORT_ONLY:
        continue
    if head == "git":
        if "-C" in args[:-1]:
            cwd = resolve(args[args.index("-C") + 1])[0]
        if "--no-index" not in args:
            continue
    if head == "terraform":
        for a in args:
            if a.startswith("-chdir="):
                cwd = resolve(a.split("=", 1)[1])[0]
        if any(a in TERRAFORM_READERS for a in args):
            print("terraform " + next(a for a in args if a in TERRAFORM_READERS) + " (prints state, a plan or variables)"); sys.exit(0)
        if any(a in TERRAFORM_OK for a in args):
            continue
    recursive = head in RECURSIVE_ALWAYS or any(
        a in ("-r", "-R", "--recursive", "-a", "--archive") or (re.match(r"^-[A-Za-z]*[rR][A-Za-z]*$", a) and head in ("grep", "egrep", "fgrep", "diff", "cp", "scp")) or a in ("-exec", "-execdir", "-ok", "-okdir", "--directories=recurse", "-drecurse")
        or (a == "-d" and "recurse" in args)
        for a in args)
    if head == "rg" and not any(a in ("--no-ignore", "-u", "-uu", "-uuu", "--hidden") or a.startswith("-uu") for a in args):
        recursive = False
    elif head == "rg":
        recursive = True
    if head == "git" and "grep" in args:
        recursive = True  # git grep --no-index walks the directory
    for w in args:
        if w.startswith("--") and "=" in w:
            w = w.split("=", 1)[1]
        for c in resolve(w):
            if protected(c):
                report(c)
            if recursive and os.path.isdir(c):
                hit = dir_holds_protected(c)
                if hit:
                    report(hit)
' 2>/dev/null)"

if [ -n "$VERDICT" ]; then
  printf 'BLOCKED by .claude/hooks/protected-read-guard.sh\n\n%s\n' \
"This command would read ${VERDICT} (directly, or by reading a directory that holds it), which holds credentials, Terraform state or
variables, a saved plan, or registrant PII. The Read tool is denied on it in
.claude/settings.json, and this hook blocks the commonest shell routes for the same reason.

If you need to know something about the file (whether it exists, whether git
ignores it), use ls, test, stat or git check-ignore. To search the repository,
use git grep (tracked files only) or rg (skips gitignored files), or name the
directories you mean. If you need the file's contents,
ask the owner to run the command themselves." >&2
  exit 2
fi
exit 0
