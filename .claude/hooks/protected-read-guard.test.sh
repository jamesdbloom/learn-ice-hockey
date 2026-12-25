#!/usr/bin/env bash
#
# Tests for .claude/hooks/protected-read-guard.sh. Run from the repository root:
#
#     bash .claude/hooks/protected-read-guard.test.sh
#
# Builds its own throwaway tree of fake protected files in a temp directory and
# points the hook's cwd at it, so it never touches the real infra/ files and
# behaves the same on a laptop and in CI (where those files do not exist).
GUARD="$(pwd)/.claude/hooks/protected-read-guard.sh"
TREE="$(mktemp -d)"
trap 'rm -rf "$TREE"' EXIT
mkdir -p "$TREE/infra/bootstrap" "$TREE/site" "$TREE/content"
for f in infra/terraform.tfvars infra/backend.hcl infra/domain-registration.json \
         infra/bootstrap/terraform.tfvars infra/terraform.tfstate infra/terraform.tfstate.backup \
         infra/tfplan infra/tfplan.www301 site/.env site/.env.local \
         infra/terraform.tfvars.example infra/main.tf README.md .gitignore site/page.md content/page.md; do
  printf 'fake\n' > "$TREE/$f"
done

fail=0; n=0
t() { # t <BLOCK|allow> <command>
  n=$((n+1))
  out="$(python3 -c 'import json,sys;print(json.dumps({"tool_name":"Bash","cwd":sys.argv[2],"tool_input":{"command":sys.argv[1]}}))' "$2" "$TREE" \
    | "$GUARD" 2>&1)"
  code=$?
  case $code in 0) got=allow ;; 2) got=BLOCK ;; *) got="ERR($code)" ;; esac
  if [ "$got" = "$1" ]; then m="  ok "; else m="FAIL"; fail=$((fail+1)); fi
  printf '%s %-6s(want %-6s) %s\n' "$m" "$got" "$1" "$(printf '%s' "$2" | head -1 | cut -c1-92)"
}

echo "── blocked: reading a protected file ──"
t BLOCK 'cat infra/terraform.tfvars'
t BLOCK 'head -5 infra/backend.hcl'
t BLOCK 'grep -n region infra/terraform.tfvars'
t BLOCK 'tail infra/terraform.tfstate'
t BLOCK 'cat infra/terraform.tfstate.backup'
t BLOCK 'cat infra/tfplan.www301'
t BLOCK 'sed -n 1p infra/domain-registration.json'
t BLOCK 'cat infra/*.tfvars'
t BLOCK 'cat site/.env'
t BLOCK 'less site/.env.local'
t BLOCK 'cd /x && cat infra/bootstrap/terraform.tfvars'
t BLOCK 'ls infra; cat infra/backend.hcl'
t BLOCK 'cp infra/terraform.tfvars /tmp/x'
t BLOCK 'FOO=1 cat infra/terraform.tfvars'
t BLOCK 'python3 scripts/x.py --input=infra/terraform.tfvars'
t BLOCK 'cd infra && cat terraform.tfvars'
t BLOCK 'cd infra; head backend.hcl'
t BLOCK 'grep -rn secret .'
t BLOCK 'grep -r secret infra'
t BLOCK 'grep -Rin region .'
t BLOCK 'cat infra/terraform.tfvar[s]'
t BLOCK 'git diff --no-index /dev/null infra/terraform.tfvars'
t BLOCK 'git grep --no-index region infra'
t BLOCK 'tar cf - infra | cat'
t BLOCK 'cp -r infra /tmp/x'
t BLOCK 'find infra -name "*.tfvars" -exec cat {} +'
t BLOCK 'rg --no-ignore region infra'
t BLOCK 'terraform show infra/tfplan'
t BLOCK 'pushd infra && cat terraform.tfvars'
t BLOCK 'cd infra && terraform state pull'
t BLOCK 'echo var.x | terraform console'
t BLOCK 'terraform -chdir=infra show tfplan'
t BLOCK 'cd infra && terraform output -json'
t BLOCK 'git -C infra diff --no-index /dev/null terraform.tfvars'
t BLOCK 'diff -r infra content'
t BLOCK 'diff infra/terraform.tfvars infra/main.tf'
t BLOCK 'cd newdir && cd .. && cat infra/backend.hcl'
t BLOCK 'cd content && cd - && cat infra/terraform.tfvars'
t BLOCK 'grep -d recurse foo infra'
t BLOCK 'grep --directories=recurse foo infra'
t BLOCK 'cat infra/terraform.tfvar{s,}'
t BLOCK 'cd -P infra && cat terraform.tfvars'

echo
echo "── allowed: reporting on, or mentioning, a protected file ──"
t allow 'git check-ignore -v infra/terraform.tfvars'
t allow 'git ls-files infra/terraform.tfvars'
t allow 'ls -l infra/terraform.tfvars'
t allow 'test -f infra/backend.hcl && echo yes'
t allow 'stat infra/terraform.tfstate'
t allow 'grep -n tfvars .gitignore'
t allow 'grep -rn "terraform.tfvars" README.md'
t allow 'cat infra/terraform.tfvars.example'
t allow 'cat infra/main.tf'
t allow 'echo "never cat infra/terraform.tfvars" > /dev/null'
t allow 'node -e "console.log(process.env.HOME)"'
t allow 'cat infra/does-not-exist.tfvars'
t allow 'ls *.md'
t allow 'grep -rn tactic content'
t BLOCK 'grep -rn tactic site'
t allow 'git grep -n region'
t allow 'git diff HEAD -- README.md'
t allow 'rg region infra'
t allow 'find infra -name "*.tf"'
t allow 'ls -R infra'
t allow 'cd infra && terraform apply tfplan'
t allow 'cd infra && terraform plan -out=tfplan'
t allow 'cd infra && ls -la'
t allow 'pushd infra && popd && cat README.md'
t allow 'git -C infra status'
t allow 'terraform -chdir=infra plan -out=tfplan'
t allow 'diff -r content site/page.md'
t allow 'cat {README,content/page}.md'

echo
echo "$n cases; $fail failure(s)"
[ "$fail" -eq 0 ] && echo "ALL PASS"
exit "$fail"
