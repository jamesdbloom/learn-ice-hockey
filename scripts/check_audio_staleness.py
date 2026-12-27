#!/usr/bin/env python3
"""Report podcast episodes whose source document changed after the episode was published.

WHY THIS EXISTS. Episodes are recorded once and the documents keep being
corrected. Nothing records which version of a document an episode was built
from: `site/src/data/podcast*.json` hold the audio path, size and duration only.
So a safety correction can reach the site while the episode still teaches the
old text. That is round 10's failure (a correction reached the body and
stopped), one layer further out, in the layer a listener hears with no page in
front of them. Written 25 Dec 2026 for the project-health sweep.

METHOD. For each episode, the publish date is the date of the EARLIEST commit
that added its current `audio` value to its data file. Every commit to a source
document after that date is listed, with its subject and lines changed.

WHAT THIS CANNOT SEE. Limits 1 and 4 under-report (generous to the audio);
limit 2 over-reports:
- A script is written some time BEFORE its audio is published. A content edit
  made between writing the script and publishing the audio is not reported,
  unless `project/podcast_built_from.json` records the commit the episode was
  built from (it does for every Conversation episode; see BUILT FROM below).
- It cannot tell a material change (a rule, a tariff, a safety limb) from a
  marker move, a link retarget or a wording nit. The commit subjects are listed
  so a reader can judge; only reading the diff settles it.
- The trailer draws on no single document and is not checked.
- (4) `git log` runs without `--follow`, so edits made under a document's OLD
  name, before a rename, are not listed.
- A commit where the data file cannot be read (deleted, unparseable) is
  skipped and printed as "could not check", not hidden.

BUILT FROM. Where `project/podcast_built_from.json` names the content commit an
episode was generated from, and its `audio` still matches the data file, that
commit is the starting point and the episode is marked "built from". It exists
because the 19 Nov 2026 re-cut reinstalled Conversation audio generated 20-28 Oct,
so the install date hid a month of corrections, among them every one a sweep later
found the old audio still voicing. Without an entry the install date is used and
the line says "published".

WORKLIST, NOT A GATE, and it must never gain a `--strict`. Most changes after
publication are rightly left out of the audio: re-recording costs money and
credits, and a wording change rarely changes what a listener does. The question
is whether a change alters what a player DOES or what an act COSTS.

Usage:
    python3 scripts/check_audio_staleness.py            # every stale episode
    python3 scripts/check_audio_staleness.py --summary  # one line per collection
    python3 scripts/check_audio_staleness.py --json     # machine-readable
"""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "site" / "src" / "data"
BUILT_FROM = ROOT / "project" / "podcast_built_from.json"
SKIPPED: list[str] = []
COLLECTIONS = {
    "conversation": "podcast.json",
    "principles": "podcast-principles.json",
    "basics": "podcast-basics.json",
}


def git(*args: str) -> str:
    r = subprocess.run(["git", "-C", str(ROOT), *args], capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(f"git {' '.join(args)} failed: {r.stderr.strip()}")
    return r.stdout


def first_seen(data_file: str) -> dict[str, tuple[str, str]]:
    """audio path -> (commit, ISO date) of the earliest commit whose `data_file` lists it.

    Walks the file's history once, oldest first, instead of one pickaxe search per
    episode (which took minutes)."""
    rel = f"site/src/data/{data_file}"
    out = git("log", "--reverse", "--format=%H %cI", "--", rel)
    seen: dict[str, tuple[str, str]] = {}
    for line in out.splitlines():
        if not line.strip():
            continue
        sha, date = line.split(" ", 1)
        try:
            blob = json.loads(git("show", f"{sha}:{rel}"))
        except (RuntimeError, json.JSONDecodeError):
            SKIPPED.append(f"{rel}@{sha[:8]}")  # deleted or unparseable at that commit
            continue
        eps = blob.get("episodes", []) if isinstance(blob, dict) else []
        for ep in eps if isinstance(eps, list) else []:
            a = ep.get("audio") if isinstance(ep, dict) else None
            if a and a not in seen:
                seen[a] = (sha, date)
    return seen


def changes_since(sha: str, doc: str) -> list[dict]:
    path = f"content/{doc}.md"
    if not (ROOT / path).exists():
        return [{"missing": path}]
    out = git("log", "--format=@@%h %cs %s", "--numstat", f"{sha}..HEAD", "--", path)
    commits: list[dict] = []
    for line in out.splitlines():
        if line.startswith("@@"):
            short, date, subject = line[2:].split(" ", 2)
            commits.append({"commit": short, "date": date, "subject": subject, "added": 0, "removed": 0})
        elif line.strip() and commits:
            a, r, _ = line.split("\t", 2)
            commits[-1]["added"] += int(a) if a.isdigit() else 0
            commits[-1]["removed"] += int(r) if r.isdigit() else 0
    return commits


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--summary", action="store_true")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    report: list[dict] = []
    errors: list[str] = []
    built = json.loads(BUILT_FROM.read_text(encoding="utf-8")) if BUILT_FROM.exists() else {}
    for coll, fname in COLLECTIONS.items():
        data = json.loads((DATA / fname).read_text(encoding="utf-8"))
        seen = first_seen(fname)
        for ep in data.get("episodes", []):
            audio = ep.get("audio")
            docs = ep.get("sources") or ([ep["doc_id"]] if ep.get("doc_id") else [])
            name = ep.get("doc_id") or ep.get("slug")
            if not audio or not docs:
                errors.append(f"{coll}:{name}: no audio or no source document")
                continue
            pub = seen.get(audio)
            if pub is None:
                errors.append(f"{coll}:{name}: {audio} is not in any committed version of {fname}")
                continue
            basis = "published"
            entry = built.get(coll, {}).get(name)
            if entry and entry.get("audio") == audio:
                # Only ever start EARLIER than the install: a built_from that is not an
                # ancestor of the install commit would shorten the list, silently.
                anc = subprocess.run(["git", "-C", str(ROOT), "merge-base", "--is-ancestor",
                                      entry["built_from"], pub[0]])
                if anc.returncode == 0:
                    date = git("show", "-s", "--format=%cs", entry["built_from"]).strip()
                    pub, basis = (entry["built_from"], date), "built from"
                else:
                    errors.append(f"{coll}:{name}: {BUILT_FROM.name} built_from is not before the "
                                  f"install commit; using the install date")
            elif entry:
                errors.append(f"{coll}:{name}: {BUILT_FROM.name} names other audio; using the install date")
            changed = {d: changes_since(pub[0], d) for d in docs}
            changed = {d: c for d, c in changed.items() if c}
            report.append({"collection": coll, "episode": name, "title": ep.get("title"),
                           "published": pub[1][:10], "basis": basis, "changes": changed})

    errors += [f"history: could not read {s}" for s in SKIPPED]
    if args.json:
        json.dump({"episodes": report, "could_not_check": errors}, sys.stdout, indent=2, ensure_ascii=False)
        print()
        return 0

    for coll in COLLECTIONS:
        eps = [r for r in report if r["collection"] == coll]
        stale = [r for r in eps if r["changes"]]
        print(f"{coll}: {len(stale)} of {len(eps)} episodes have source changes since publication")
        if args.summary:
            continue
        for r in stale:
            print(f"  {r['episode']} ({r['basis']} {r['published']})")
            for d, commits in r["changes"].items():
                for c in commits:
                    if "missing" in c:
                        print(f"    {d}: source file missing ({c['missing']})")
                        continue
                    print(f"    {c['date']} {c['commit']} +{c['added']}/-{c['removed']}  {c['subject'][:110]}")
    for e in errors:
        print(f"could not check: {e}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
