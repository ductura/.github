"""Read a Markdown operations queue and report acceptance and scheduling readiness.

Examples (from a repository containing scripts/a2tools):
    python3 scripts/a2tools/queue_plan.py
    python3 scripts/a2tools/queue_plan.py --graph proposed --wave 1 --state state.json

The JSON report includes source cards and diagnostics for both graphs. A graph
with a duplicate ID, unknown dependency, cycle, or invalid row cannot select work
(exit 2). A later-wave predecessor is reported and defers the dependent's
earliest completion. The proposal is opt-in and does not change the source.

State is optional, local JSON:
    {"tasks": {"M5-01": {"status": "accepted", "proof": "review record",
                         "shas": {"WEB": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", "SRV": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"}}},
     "current_shas": {"WEB": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", "SRV": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"},
     "conditions": {"M5-31": "decision record"},
     "reservations": {"M5-13": "S05"},
     "blocked": {"M5-38": "waiting for CI access"}}
Accepted records require a nonempty proof reference. Technical acceptance also
requires a nonempty set of full Git SHAs. Every recorded SHA must match the
corresponding current SHA. M5-01 specifically requires WEB and SRV. M5-02 also requires PRELOADER. A condition confirmation
covers the complete set of reported conditions for that card. External gates
use an accepted record with its own proof. The tool does not verify references,
assign work, or write queue state. Ready means the card is eligible for work
under the selected graph and supplied state, subject to its acceptance proof.
"""

import argparse
from collections import Counter
from dataclasses import asdict, dataclass
from datetime import datetime, timezone
from pathlib import Path
import json
import re
import sys


VERSION = "1.0"
REQUIRED_SHA_COMPONENTS = {"M5-01": {"WEB", "SRV"}, "M5-02": {"WEB", "SRV", "PRELOADER"}}


def default_queue():
    return Path(__file__).resolve().parents[2] / "docs" / "plan" / "MASTER-5-OPERATIVNI-RED-ZADATAKA.md"

TASK_ID = r"(?:[A-Z]+[0-9]+-|[0-9]+-[A-Z]+|[A-Z]+)[0-9]+(?:[a-z])?"
ID = re.compile(TASK_ID)
ID_AT_START = re.compile(rf"({TASK_ID})(?![\w-])")
RANGE = re.compile(rf"({TASK_ID})(?:\s+do\s+|\s*[–-]\s*)({TASK_ID})(?![\w-])")
NUMBERED = re.compile(r"(.*?)(\d+)")
REPLAY = re.compile(r"R\d+")
SHA = re.compile(r"(?:[a-fA-F0-9]{40}|[a-fA-F0-9]{64})")
DOCUMENT_SCOPE = re.compile(r"^(?:1 dok|Dokument|Odluka):", re.IGNORECASE)
COMPANY_SECTION = re.compile(r"\bdio\s+9\b", re.IGNORECASE)
GATES = {
    "G-AI": (2, "Written permissions matrix for levels 0–3, including the level 3 block."),
    "G-AI3": (2, "Daniel's provider and cost decision. Record the locked level 3 scope if declined."),
    "G-IP": (2, "IP-4, IP-12a and IP-8 in order, with two-author and undo evidence."),
}
PROPOSED_REMOVALS = {"E10": ("E31",), "8-P14": ("7-P13",)}
PROPOSED_ADDITIONS = {
    "E10": ("G-AI",), "E31": ("G-AI3",), "5-M41": ("G-IP",),
    "U02": ("7-P13", "SP26"), "SP26": ("8-P14",), "M5-35": ("M5-34",),
    "M5-40": ("M5-01", "M5-02"), "5-M22": ("M5-10",),
    "6-M08": ("M5-22",), "M5-39": ("M5-37", "M5-38"),
    "3-R01": ("M5-32", "M5-33", "M5-34", "M5-35", "M5-36"),
}
# The source asks for shared work and evidence. This identifies overlaps for review.
# Each card still has its own acceptance criteria.
OVERLAPS = (
    ("8-P12", "7-P03"), ("8-P13", "7-P49"), ("8-P14", "7-P13"),
    ("8-P30", "7-P45"), ("8-P31", "7-P46", "7-P44"),
    ("U01", "SP43"), ("U02", "SP26"), ("U05", "SP46"),
    ("U06", "SP40"), ("U07", "SP09", "SP39"),
)


@dataclass(frozen=True)
class Card:
    id: str
    source_id: str
    line: int
    section: str
    title: str
    scope: str
    owner: str
    model: str
    effort: str
    raw_dependencies: str
    proof: str
    wave: int
    conditions: tuple


@dataclass
class Queue:
    cards: dict
    graph: dict
    issues: list
    declared_waves: dict


def cells(line):
    """Split a pipe table row while keeping escaped pipes within their cell."""
    return [cell.strip() for cell in re.split(r"(?<!\\)\|", line.strip())[1:-1]]


def scoped_id(value, section):
    if REPLAY.fullmatch(value):
        return ("9-" if COMPANY_SECTION.search(section) else "3-") + value
    return value


def expand_range(first, last):
    start, end = [NUMBERED.fullmatch(value) for value in (first, last)]
    if not start or not end:
        raise ValueError(f"invalid dependency range {first}–{last}")
    prefix, lower = start.groups()
    other_prefix, upper = end.groups()
    if prefix != other_prefix or len(lower) != len(upper) or int(lower) > int(upper):
        raise ValueError(f"invalid dependency range {first}–{last}")
    if int(upper) - int(lower) > 999:
        raise ValueError(f"dependency range exceeds 1000 IDs: {first}–{last}")
    return tuple(f"{prefix}{number:0{len(lower)}d}" for number in range(int(lower), int(upper) + 1))


def dependency_fields(raw):
    """Split separators outside parenthesized explanations."""
    depth = start = 0
    for index, character in enumerate(raw):
        if character == "(":
            depth += 1
        elif character == ")" and depth:
            depth -= 1
        elif character in ",;" and not depth:
            yield raw[start:index]
            start = index + 1
    yield raw[start:]


def parse_dependencies(raw, section):
    """Return predecessor groups, reverse links and unparsed conditions.

    Commas and semicolons separate groups. A slash between IDs records an
    alternative. A leading 'prije ID' records an explicit reverse link.
    Explanatory tails are kept for manual confirmation, never mined for IDs.
    """
    groups, before, conditions = [], [], []
    for field in dependency_fields(raw):
        field = field.strip().replace("`", "")
        if field in {"", "nema", "—", "–", "-"}:
            continue
        ordering = re.fullmatch(rf"prije\s+({TASK_ID})", field, re.IGNORECASE)
        if ordering:
            before.append(scoped_id(ordering[1], section))
            continue
        interval = RANGE.match(field)
        if interval:
            groups.extend((scoped_id(key, section),) for key in expand_range(*interval.groups()))
            tail = field[interval.end():].strip()
        else:
            match = ID_AT_START.match(field)
            if not match:
                conditions.append(field)
                continue
            alternatives = [scoped_id(match[1], section)]
            tail = field[match.end():].strip()
            while (alternative := re.match(rf"/\s*({TASK_ID})(?![\w-])", tail)):
                alternatives.append(scoped_id(alternative[1], section))
                tail = tail[alternative.end():].strip()
            if re.match(r"^(?:do\b|[–-])", tail):
                raise ValueError(f"invalid dependency range: {field}")
            groups.append(tuple(dict.fromkeys(alternatives)))
        if tail:
            conditions.append(field)
    return list(dict.fromkeys(groups)), before, conditions


def parse_queue(markdown):
    cards, graph, issues, declared = {}, {}, [], {}
    reverse = []
    section = ""
    in_tasks = False
    in_global_summary = False
    for line_number, raw in enumerate(markdown.splitlines(), 1):
        line = raw.strip()
        if line.startswith("# "):
            section = line[2:]
        if line.startswith("#"):
            in_tasks = False
            in_global_summary = bool(
                re.match(r"(?i)^Master plan .*operativni red", section)
                and line == "## Sažetak po valu"
            )
        if not (line.startswith("|") and line.endswith("|")):
            if in_tasks and line.startswith("|"):
                issues.append({"line": line_number, "error": "task row must end with a pipe"})
            in_tasks = False
            continue
        fields = cells(line)
        if in_global_summary and len(fields) == 2:
            summary = re.match(r"([123])(?:,|\s|$)", fields[0])
            if summary and fields[1].isdigit():
                declared[int(summary[1])] = int(fields[1])
        if fields and fields[0] == "ID":
            in_tasks = fields[-1] == "Val" and "Ovisnosti" in fields
            if in_tasks and len(fields) != 9:
                issues.append({"line": line_number, "error": "expected nine task columns"})
            continue
        if not in_tasks:
            continue
        if all(re.fullmatch(r":?-{3,}:?", cell) for cell in fields):
            continue
        if len(fields) != 9:
            issues.append({"line": line_number, "error": "expected nine task columns"})
            continue
        source_id, title, scope, owner, model, effort, dependencies, proof, wave = fields
        if not ID.fullmatch(source_id) or wave not in {"1", "2", "3"}:
            issues.append({"line": line_number, "error": f"invalid task ID or wave: {source_id}, {wave}"})
            continue
        key = scoped_id(source_id, section)
        if key in cards:
            issues.append({"line": line_number, "task": key, "error": f"duplicate ID from line {cards[key].line}"})
            continue
        try:
            groups, before, conditions = parse_dependencies(dependencies, section)
        except ValueError as error:
            issues.append({"line": line_number, "task": key, "error": str(error)})
            groups, before, conditions = [], [], [dependencies]
        if not proof:
            issues.append({"line": line_number, "task": key, "error": "acceptance proof criteria are missing"})
        conditions.extend(
            match.group(0).strip()
            for match in re.finditer(r"(?:Uvjet|Vanjski rok):.*?(?=(?:Uvjet|Vanjski rok):|$)", proof)
        )
        cards[key] = Card(key, source_id, line_number, section, title, scope, owner, model, effort,
                          dependencies, proof, int(wave), tuple(conditions))
        graph[key] = groups
        reverse.extend((key, target, line_number) for target in before)
    if not cards:
        issues.append({"error": "no task cards found"})
    for key, target, line_number in reverse:
        if target not in graph:
            issues.append({"line": line_number, "task": key, "error": f"unknown ordering target {target}"})
        elif (key,) not in graph[target]:
            graph[target].append((key,))
    return Queue(cards, graph, issues, declared)


def proposed_graph(queue):
    """Build the documented proposal on a copy."""
    graph = {key: groups.copy() for key, groups in queue.graph.items()}
    for key, additions in PROPOSED_ADDITIONS.items():
        if key in graph:
            graph[key].extend((dep,) for dep in additions if (dep,) not in graph[key])
    if "6-M12" in graph:
        graph["6-M12"].extend(
            (key,) for key, card in queue.cards.items()
            if key.startswith("5-M") and card.wave == 1 and (key,) not in graph["6-M12"]
        )
    for key, removals in PROPOSED_REMOVALS.items():
        for dep in removals:
            if key in graph and (dep,) in queue.graph[key]:
                graph[key].remove((dep,))
    for key in GATES:
        if any(key in group for groups in graph.values() for group in groups):
            graph[key] = []
    changes = {
        key: {
            "added": [group for group in graph[key] if group not in queue.graph[key]],
            "removed": [group for group in queue.graph[key] if group not in graph[key]],
        }
        for key in queue.graph if graph[key] != queue.graph[key]
    }
    return graph, changes


def cycles(graph):
    """Find a witness for each back edge among known task references."""
    visited, active, stack, found = set(), set(), [], []

    def visit(key):
        visited.add(key)
        active.add(key)
        stack.append(key)
        for group in graph[key]:
            for dep in group:
                if dep in active:
                    found.append(stack[stack.index(dep):] + [dep])
                elif dep in graph and dep not in visited:
                    visit(dep)
        stack.pop()
        active.remove(key)

    for key in graph:
        if key not in visited:
            visit(key)
    return found


def inspect_graph(queue, graph):
    waves = {key: card.wave for key, card in queue.cards.items()}
    waves.update({key: wave for key, (wave, _) in GATES.items() if key in graph})
    unknown = [(key, dep) for key, groups in graph.items() for group in groups
               for dep in group if dep not in graph]
    cross_wave = [(key, dep) for key, groups in graph.items() for group in groups
                  for dep in group if dep in waves and waves[dep] > waves[key]]
    completion = waves.copy()
    # Waves only increase. Fixed-point propagation also works when a source
    # cycle exists, in which case these are lower bounds rather than a schedule.
    while True:
        updated = {
            key: max([wave] + [min(completion[dep] for dep in group)
                               for group in graph[key] if all(dep in completion for dep in group)])
            for key, wave in completion.items()
        }
        if updated == completion:
            break
        completion = updated
    return {
        "unknown": unknown, "cycles": cycles(graph), "cross_wave": cross_wave,
        "deferred": {key: completion[key] for key in queue.cards if completion[key] > waves[key]},
    }


def nonempty(value):
    return isinstance(value, str) and bool(value.strip())


def requires_shas(queue, key):
    if key in GATES:
        return key == "G-IP"
    return key != "M5-31" and not DOCUMENT_SCOPE.match(queue.cards[key].scope)


def validate_shas(key, shas):
    if not isinstance(shas, dict) or not all(
        nonempty(repo) and isinstance(sha, str) and SHA.fullmatch(sha)
        for repo, sha in shas.items()
    ):
        raise ValueError(f"{key} must map repositories to full Git SHAs")


def state_maps(state, graph):
    if not isinstance(state, dict):
        raise ValueError("state must be an object")
    allowed = {"tasks", "conditions", "reservations", "blocked", "current_shas"}
    if unknown := state.keys() - allowed:
        raise ValueError(f"unknown state fields: {', '.join(sorted(unknown))}")
    fields = {key: state.get(key, {}) for key in allowed}
    for key, records in fields.items():
        if not isinstance(records, dict):
            raise ValueError(f"{key} must be an object")
        if key != "current_shas" and (unknown := records.keys() - graph.keys()):
            raise ValueError(f"unknown IDs in {key}: {', '.join(sorted(unknown))}")
        if key != "tasks" and not all(nonempty(value) for value in records.values()):
            raise ValueError(f"{key} values must be nonempty strings")
    validate_shas("current_shas", fields["current_shas"])
    for key, record in fields["tasks"].items():
        if not isinstance(record, dict) or record.keys() - {"status", "proof", "shas"}:
            raise ValueError(f"invalid task state for {key}")
        if record.get("status") not in ("open", "merged", "accepted"):
            raise ValueError(f"invalid status for {key}")
        if "proof" in record and not isinstance(record["proof"], str):
            raise ValueError(f"proof must be a string for {key}")
        shas = record.get("shas", {})
        validate_shas(f"shas for {key}", shas)
    return fields


def select(queue, graph, report, state, wave):
    fields = state_maps(state, graph)
    result = {"ready": [], "blocked": {}, "accepted": {}}
    if queue.issues or report["unknown"] or report["cycles"]:
        result["selection_error"] = "Fix graph errors before selecting work."
        return result
    candidates = {
        key: record["proof"]
        for key, record in fields["tasks"].items()
        if (record["status"] == "accepted" and nonempty(record.get("proof"))
            and (record.get("shas") or not requires_shas(queue, key))
            and REQUIRED_SHA_COMPONENTS.get(key, set()).issubset(
                repo.upper() for repo in record.get("shas", {})
            )
            and all(fields["current_shas"].get(repo, "").lower() == sha.lower()
                    for repo, sha in record.get("shas", {}).items())
            and (key not in queue.cards or not queue.cards[key].conditions or key in fields["conditions"])
            and key not in fields["blocked"])
    }
    accepted = result["accepted"]
    # A recorded proof only unlocks work after its predecessors are accepted.
    while True:
        new = {
            key: proof for key, proof in candidates.items() if key not in accepted
            and all(any(dep in accepted for dep in group) for group in graph[key])
        }
        if not new:
            break
        accepted.update(new)
    for key, card in sorted(queue.cards.items(), key=lambda item: (item[1].wave, item[1].line)):
        if key in result["accepted"] or card.wave > wave:
            continue
        held = fields["reservations"].get(key)
        waiting = [group for group in graph[key] if not any(dep in result["accepted"] for dep in group)]
        reasons = {}
        if held:
            reasons["reservation"] = held
        if key in fields["blocked"]:
            reasons["manual_block"] = fields["blocked"][key]
        if waiting:
            reasons["predecessors"] = waiting
        if card.conditions and key not in fields["conditions"]:
            reasons["conditions"] = card.conditions
        if fields["tasks"].get(key, {}).get("status") in {"merged", "accepted"}:
            reasons["acceptance"] = "Current acceptance evidence is missing or unconfirmed."
        if reasons:
            result["blocked"][key] = reasons
        else:
            result["ready"].append(key)
    return result


def make_report(queue, graph_name="source", state=None, wave=1):
    proposal, changes = proposed_graph(queue)
    source = inspect_graph(queue, queue.graph)
    proposed = inspect_graph(queue, proposal)
    selected, diagnostics = (queue.graph, source) if graph_name == "source" else (proposal, proposed)
    counts = dict(sorted(Counter(card.wave for card in queue.cards.values()).items()))
    gate_data = {
        key: {"wave": wave, "proof": proof, "proof_requires_shas": requires_shas(queue, key)}
        for key, (wave, proof) in GATES.items() if key in proposal
    }
    return {
        "tasks": len(queue.cards), "wave_counts": counts, "declared_wave_counts": queue.declared_waves,
        "wave_count_differences": {
            wave: {"declared": count, "parsed": counts.get(wave, 0)}
            for wave, count in queue.declared_waves.items() if count != counts.get(wave, 0)
        },
        "issues": queue.issues, "source": source, "proposed": proposed,
        "proposal_changes": changes, "proposal_gates": gate_data,
        "overlaps": [group for group in OVERLAPS if all(key in queue.cards for key in group)],
        "cards": {
            key: {**asdict(card), "predecessors": queue.graph[key],
                  "proof_requires_shas": requires_shas(queue, key),
                  "required_sha_components": sorted(REQUIRED_SHA_COMPONENTS.get(key, ()))}
            for key, card in queue.cards.items()
        },
        "selected_graph": graph_name, "maximum_wave": wave,
        "selection": select(queue, selected, diagnostics, {} if state is None else state, wave),
    }


def unique_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f"duplicate JSON key {key}")
        result[key] = value
    return result


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("queue", nargs="?", type=Path, default=default_queue(),
                        help="operations queue Markdown file (default: repository plan)")
    parser.add_argument("--graph", choices=("source", "proposed"), default="source")
    parser.add_argument("--state", type=Path, help="JSON acceptance evidence, blocks and reservations")
    parser.add_argument("--wave", type=int, choices=(1, 2, 3), default=1, help="highest wave to select")
    parser.add_argument("--summary", action="store_true", help="omit card details and per-card blocks")
    args = parser.parse_args(argv)
    try:
        queue = parse_queue(args.queue.read_text(encoding="utf-8"))
        state = (
            json.loads(args.state.read_text(encoding="utf-8"), object_pairs_hook=unique_object)
            if args.state else {}
        )
        report = make_report(queue, args.graph, state, args.wave)
    except (OSError, ValueError) as error:
        print(json.dumps({"version": VERSION, "error": str(error)}, ensure_ascii=False))
        return 2
    if args.summary:
        del report["cards"]
        report["selection"]["blocked_count"] = len(report["selection"].pop("blocked"))
    report["version"] = VERSION
    report["source_path"] = str(args.queue)
    report["time_utc"] = datetime.now(timezone.utc).isoformat(timespec="seconds")
    print(json.dumps(report, ensure_ascii=False, indent=2))
    return 2 if "selection_error" in report["selection"] else 0


if __name__ == "__main__":
    sys.exit(main())
