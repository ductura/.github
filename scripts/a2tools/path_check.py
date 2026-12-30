"""Read-only preflight for a complete private snapshot of active and proposed scopes."""

import argparse
import json
from pathlib import Path
import re
import sys
import unicodedata

from a2tools.queue_plan import unique_object


def parts(path):
    if not isinstance(path, str) or any(c in path for c in '\\:*?"<>|\0'):
        raise ValueError("use literal repository-relative paths with forward slashes")
    result = unicodedata.normalize("NFC", path).casefold().split("/")
    if any(not p or p in (".", "..") or p.strip() != p or p.endswith(".") for p in result):
        raise ValueError("ambiguous path")
    return tuple(result)


def inspect(snapshot):
    if not isinstance(snapshot, dict) or set(snapshot) != {"active", "proposed"}:
        raise ValueError("both active and proposed lists are mandatory")
    if not all(isinstance(v, list) for v in snapshot.values()) or not snapshot["proposed"]:
        raise ValueError("expected lists with at least one proposal")
    seen = set()
    paths = {}
    conflicts = []
    for row in snapshot["active"] + snapshot["proposed"]:
        if not isinstance(row, dict) or set(row) != {"task", "paths"}:
            raise ValueError("expected task and paths")
        task = row["task"]
        if not isinstance(task, str) or not re.fullmatch(r"[A-Za-z0-9_/-]+", task):
            raise ValueError("bad task ID")
        if task.casefold() in seen:
            raise ValueError("duplicate task reservation")
        seen.add(task.casefold())
        if not isinstance(row["paths"], list) or not row["paths"]:
            raise ValueError("missing scope")
        for path in row["paths"]:
            scope = parts(path)
            for other, owners in paths.items():
                n = min(len(other), len(scope))
                if scope[:n] == other[:n]:
                    for owner in sorted(owners - {task}):
                        conflicts.append([owner, task, "/".join(scope[:n])])
            paths.setdefault(scope, set()).add(task)
    return {"conflicts": conflicts, "reservations_written": 0}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("snapshot", type=Path)
    try:
        data = parser.parse_args().snapshot.read_text(encoding="utf-8")
        report = inspect(json.loads(data, object_pairs_hook=unique_object))
    except (ValueError, OSError) as exc:
        print(json.dumps({"error": str(exc)}))
        sys.exit(2)
    print(json.dumps(report))
    sys.exit(1 if report["conflicts"] else 0)
