#!/usr/bin/env python3
"""Extract one Ductura context card from local Markdown snapshots."""

import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import tempfile


CACHE_VERSION = 2
SOURCE_LINK = re.compile(
    r"\[[A-Z0-9-]+\]\((https://[^\s)#]+/blob/([0-9a-fA-F]{40,64})/[^\s)#]+"
    r"#L([1-9][0-9]*))\)"
)
QUEUE_FIELDS = (
    "source_id", "title", "scope", "owner", "model", "effort",
    "dependencies", "acceptance_evidence", "wave",
)
MATRIX_FIELDS = ("wave", "profile", "codex", "claude", "both", "predecessors")


def cells(line):
    line = line.strip()
    if not line.startswith("|") or not line.endswith("|"):
        return []
    return [cell.strip() for cell in re.split(r"(?<!\\)\|", line[1:-1])]


def extract_card(task_id, queue_text, matrix_text):
    matches = []
    for matrix_line, line in enumerate(matrix_text.splitlines(), 1):
        row = cells(line)
        if row and row[0].startswith(f"[{task_id}]("):
            matches.append((matrix_line, row))
    if len(matches) > 1:
        raise ValueError(f"{task_id} appears more than once in the matrix")
    if not matches:
        aliases = [
            f"{part}-{task_id}" for part in (3, 9)
            if f"[{part}-{task_id}](" in matrix_text
        ]
        if aliases:
            raise ValueError(f"Use a matrix ID: {', '.join(aliases)}")
        raise ValueError(f"Unknown matrix ID: {task_id}")

    matrix_line, matrix_row = matches[0]
    link = SOURCE_LINK.fullmatch(matrix_row[0])
    if len(matrix_row) != 8 or not link:
        raise ValueError(f"Invalid matrix row or source link at line {matrix_line}")
    url, source_sha, line_number = link.groups()
    source_line = int(line_number)
    queue_lines = queue_text.splitlines()
    if source_line > len(queue_lines):
        raise ValueError(f"Source line {source_line} is outside the queue")

    queue_row = cells(queue_lines[source_line - 1])
    if len(queue_row) != len(QUEUE_FIELDS):
        raise ValueError(f"Invalid queue row at source line {source_line}")
    queue = dict(zip(QUEUE_FIELDS, queue_row))
    source_id = task_id[2:] if re.fullmatch(r"[39]-R[0-9]{2}", task_id) else task_id
    if queue["source_id"] != source_id:
        raise ValueError(f"{task_id} does not match the queue ID at source line {source_line}")

    matrix_title = matrix_row[1]
    # The matrix omits trailing SIG references and may shorten long titles.
    source_title = queue["title"].split(", SIG-", 1)[0]
    title_matches = matrix_title in (queue["title"], source_title) or (
        matrix_title.endswith("…") and source_title.startswith(matrix_title[:-1])
    )
    if not title_matches:
        raise ValueError(f"{task_id} title disagrees with source line {source_line}")

    wave = re.fullmatch(r"([1-3])(?:\s*→\s*([1-3]))?", matrix_row[2])
    if not wave or wave[1] != queue["wave"] or (wave[2] and wave[2] < wave[1]):
        raise ValueError(f"{task_id} wave disagrees with source line {source_line}")

    return {
        "id": task_id,
        **queue,
        "routing": dict(zip(MATRIX_FIELDS, matrix_row[2:])),
        "source": {
            "url": url,
            "sha": source_sha.lower(),
            "line": source_line,
            "matrix_line": matrix_line,
        },
    }


def default_sources():
    plan = Path(__file__).resolve().parents[2] / "docs" / "plan"
    return plan / "MASTER-5-OPERATIVNI-RED-ZADATAKA.md", plan / "MASTER-5-MATRICA.md"


def default_cache_dir():
    xdg_cache = os.environ.get("XDG_CACHE_HOME")
    base = Path(xdg_cache) if xdg_cache and Path(xdg_cache).is_absolute() else Path.home() / ".cache"
    return base / "ductura" / "context-cards"


def prepare_cache_dir(directory):
    directory.mkdir(mode=0o700, parents=True, exist_ok=True)
    info = directory.lstat()
    if not stat.S_ISDIR(info.st_mode) or info.st_uid != os.getuid() or info.st_mode & 0o077:
        raise ValueError(f"Cache directory must be owned by the current user and private: {directory}")


def digest(card):
    return hashlib.sha256(json.dumps(card, sort_keys=True).encode()).hexdigest()


def read_cache(path, fingerprint):
    try:
        info = path.lstat()
    except FileNotFoundError:
        return None
    if not stat.S_ISREG(info.st_mode) or info.st_uid != os.getuid() or info.st_mode & 0o077:
        return None
    try:
        record = json.loads(path.read_text(encoding="utf-8"))
    except (FileNotFoundError, UnicodeError, json.JSONDecodeError):
        return None
    if isinstance(record, dict) and record.get("fingerprint") == fingerprint:
        card = record.get("card")
        if record.get("digest") == digest(card):
            return card
    return None


def write_cache(path, fingerprint, card):
    temporary_path = None
    try:
        with tempfile.NamedTemporaryFile(
            mode="w", encoding="utf-8", dir=path.parent, delete=False,
        ) as file:
            temporary_path = Path(file.name)
            json.dump({"fingerprint": fingerprint, "card": card, "digest": digest(card)}, file, ensure_ascii=False)
        temporary_path.replace(path)
    finally:
        if temporary_path is not None:
            temporary_path.unlink(missing_ok=True)


def context_card(task_id, queue_path, matrix_path, cache_dir, target_sha=None):
    queue_path = queue_path.resolve(strict=True)
    matrix_path = matrix_path.resolve(strict=True)
    queue_data = queue_path.read_bytes()
    matrix_data = matrix_path.read_bytes()
    source_paths = [str(queue_path), str(matrix_path)]
    fingerprint = {
        "version": CACHE_VERSION,
        "target_sha": target_sha,
        "queue": hashlib.sha256(queue_data).hexdigest(),
        "matrix": hashlib.sha256(matrix_data).hexdigest(),
    }
    key = hashlib.sha256(json.dumps([task_id, *source_paths]).encode("utf-8")).hexdigest()
    if not hasattr(os, "getuid"):
        card = extract_card(task_id, queue_data.decode("utf-8"), matrix_data.decode("utf-8"))
        return {**card, "cache": "disabled", "new_model_calls": 0}
    prepare_cache_dir(cache_dir)
    cache_path = cache_dir / f"{key}.json"
    card = read_cache(cache_path, fingerprint)
    if isinstance(card, dict) and card.get("id") == task_id:
        return {**card, "cache": "hit", "new_model_calls": 0}
    card = extract_card(task_id, queue_data.decode("utf-8"), matrix_data.decode("utf-8"))
    write_cache(cache_path, fingerprint, card)
    return {**card, "cache": "miss", "new_model_calls": 0}


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    queue, matrix = default_sources()
    parser.add_argument("task_id", help="Canonical matrix ID, for example 3-R01 or 9-R01")
    parser.add_argument("--queue", type=Path, default=queue)
    parser.add_argument("--matrix", type=Path, default=matrix)
    parser.add_argument("--cache-dir", type=Path, default=default_cache_dir())
    parser.add_argument("--sha", help="Optional target commit SHA for cache invalidation")
    args = parser.parse_args(argv)
    try:
        result = context_card(args.task_id, args.queue, args.matrix, args.cache_dir, args.sha)
    except (OSError, ValueError) as error:
        parser.exit(2, f"{parser.prog}: {error}\n")
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
