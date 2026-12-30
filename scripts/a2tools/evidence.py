"""Summarize local, normalized Ductura A2 evidence snapshots as JSON.

Run `python3 -m a2tools.evidence COMMAND FILE`, or pass `-` for stdin.
Each file contains an object. An optional observed_at records the capture
time as an ISO timestamp with an offset. Git IDs are full hexadecimal SHAs.

pr: {"number": 123, "head_sha": "...", "state": "open",
     "mergeable": true, "review": "approved", "checks": [...]}
    State: open, closed, merged. Review: approved, changes_requested,
    review_required. Mergeability, review and checks may each be null.
ci: {"head_sha": "...", "checks": [{"id": 123, "head_sha": "...",
     "status": "failure", "reason_code": "test_failed"}]}
    Status: success, failure, queued, in_progress, cancelled, skipped,
    timed_out, action_required, neutral, stale, startup_failure. A null
    status or checks field means unknown. A check without a SHA is unbound.
    Reason codes are optional. See REASONS for the approved vocabulary.
packet: {"task": "M5-13", "head_sha": "...", "tests": [
         {"id": "resume", "head_sha": "...", "device": "mobile",
          "result": "pass"}]}
    Tests may also include structured artifact IDs in "artifacts". Test
    results are pass, fail or blocked. Missing test fields stay visible.
    A verified packet establishes recorded test coverage for this head.
staging: {"synthetic": true, "expected": {"web": "...", "server": "..."},
          "observed": {"web": "...", "server": "..."}}
    A missing component SHA is unknown. This command uses local fixtures.
tokens: {"calls": [{"provider": "openai", "call_id": "run-1",
         "requested_model": "model-a", "confirmed_model": "model-a",
         "usage": {"input_tokens": 40, "cached_input_tokens": 10,
                   "output_tokens": 4, "cache_in_input": true}}]}
    Supply one entry per actual call, including retries, keyed by provider
    and call_id. Missing fields are unknown. cached_input_tokens measures
    cache reads. For a provider with separate cache write counts, include
    those writes in input_tokens. cache_in_input declares whether input
    already includes reads. By-model metrics are null on incomplete coverage.
"""

import argparse
from collections import Counter, defaultdict
from datetime import datetime
import json
from pathlib import Path
import re
import sys


VERSION = 1
SHA = re.compile(r"(?:[a-fA-F0-9]{40}|[a-fA-F0-9]{64})\Z")
IDENTIFIER = re.compile(r"[A-Za-z0-9][A-Za-z0-9_.:/@+-]{0,127}\Z")
TIMESTAMP = re.compile(
    r"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})\Z"
)
REASONS = {
    "build_failed",
    "dependency_failed",
    "lint_failed",
    "runner_error",
    "test_failed",
    "timeout",
}
CHECK_STATES = {
    "action_required",
    "cancelled",
    "failure",
    "in_progress",
    "neutral",
    "queued",
    "skipped",
    "stale",
    "startup_failure",
    "success",
    "timed_out",
}
ATTENTION = {"action_required", "cancelled", "failure", "stale", "startup_failure", "timed_out"}
PENDING = {"in_progress", "queued"}


def object_value(value, field):
    if not isinstance(value, dict):
        raise ValueError(f"{field} must be an object")
    return value


def list_value(value, field):
    if not isinstance(value, list):
        raise ValueError(f"{field} must be a list")
    return value


def sha_value(value, field, optional=False):
    if value is None and optional:
        return None
    if not isinstance(value, str) or not SHA.fullmatch(value):
        raise ValueError(f"{field} must be a full Git SHA")
    return value.lower()


def identifier(value, field, optional=False):
    if value is None and optional:
        return None
    if not isinstance(value, str) or not IDENTIFIER.fullmatch(value):
        raise ValueError(f"{field} must be a structured identifier")
    return value


def choice(value, options, field, optional=False):
    if value is None and optional:
        return None
    if not isinstance(value, str) or value not in options:
        raise ValueError(f"{field} has an unsupported value")
    return value


def count_value(value, field, minimum=0, optional=False):
    if value is None and optional:
        return None
    if type(value) is not int or value < minimum:
        raise ValueError(f"{field} must be an integer >= {minimum}")
    return value


def boolean_value(value, field):
    if value is not None and type(value) is not bool:
        raise ValueError(f"{field} must be a boolean or null")
    return value


def capture_time(data):
    value = data.get("observed_at")
    if value is None:
        return None
    if not isinstance(value, str) or not TIMESTAMP.fullmatch(value):
        raise ValueError("observed_at must be an ISO timestamp with an offset")
    try:
        datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        raise ValueError("observed_at must be an ISO timestamp with an offset") from None
    return value


def head_binding(candidate, head_sha):
    if candidate is None:
        return "unbound"
    return "current" if candidate == head_sha else "stale"


def ci_summary(data):
    head_sha = sha_value(data.get("head_sha"), "head_sha")
    if data.get("checks") is None:
        return {"head_sha": head_sha, "status": "unknown", "counts": None, "attention": []}

    counts = Counter()
    attention = []
    seen = set()
    for raw_check in list_value(data["checks"], "checks"):
        check = object_value(raw_check, "check")
        check_id = count_value(check.get("id"), "check.id", minimum=1)
        if check_id in seen:
            raise ValueError("duplicate check.id")
        seen.add(check_id)
        check_sha = sha_value(check.get("head_sha"), "check.head_sha", optional=True)
        binding = head_binding(check_sha, head_sha)
        status = choice(check.get("status"), CHECK_STATES, "check.status", optional=True)
        if binding != "current":
            counts[f"{binding}_head"] += 1
            continue
        counts[status or "unknown"] += 1
        if status in ATTENTION:
            reason_code = check.get("reason_code")
            known_reason = isinstance(reason_code, str) and reason_code in REASONS
            attention.append({
                "id": check_id,
                "status": status,
                "reason_code": reason_code if known_reason else None,
                "reason_source": "metadata" if known_reason else None,
            })

    if attention:
        status = "attention"
    elif any(counts[state] for state in PENDING):
        status = "pending"
    elif seen and counts["success"] == len(seen):
        status = "passed"
    else:
        status = "unknown"
    return {"head_sha": head_sha, "status": status, "counts": dict(counts), "attention": attention}


def pr_summary(data):
    ci = ci_summary(data)
    review = choice(
        data.get("review"), {"approved", "changes_requested", "review_required"},
        "review", optional=True,
    )
    return {
        "number": count_value(data.get("number"), "number", minimum=1),
        "head_sha": ci["head_sha"],
        "state": choice(data.get("state"), {"open", "closed", "merged"}, "state"),
        "mergeable": boolean_value(data.get("mergeable"), "mergeable"),
        "review": review,
        "ci": {key: value for key, value in ci.items() if key != "head_sha"},
    }


def evidence_packet(data):
    head_sha = sha_value(data.get("head_sha"), "head_sha")
    task = identifier(data.get("task"), "task")
    tests = []
    for raw_test in list_value(data.get("tests", []), "tests"):
        test = object_value(raw_test, "test")
        test_id = identifier(test.get("id"), "test.id", optional=True)
        test_sha = sha_value(test.get("head_sha"), "test.head_sha", optional=True)
        device = identifier(test.get("device"), "test.device", optional=True)
        result = choice(test.get("result"), {"pass", "fail", "blocked"}, "test.result", optional=True)
        artifacts = [
            identifier(artifact, "test.artifact")
            for artifact in list_value(test.get("artifacts", []), "test.artifacts")
        ]
        tests.append({
            "id": test_id,
            "head_sha": test_sha,
            "binding": head_binding(test_sha, head_sha),
            "device": device,
            "result": result,
            "artifacts": artifacts,
        })

    status = "unverified"
    if any(test["binding"] == "current" and test["result"] == "fail" for test in tests):
        status = "failed"
    elif all(test["binding"] == "stale" for test in tests) and tests:
        status = "stale"
    elif tests and all(
        test["binding"] == "current" and test["id"] and test["device"] and test["result"] == "pass"
        for test in tests
    ):
        status = "verified"
    return {"task": task, "head_sha": head_sha, "status": status, "tests": tests}


def staging_compatibility(data):
    if data.get("synthetic") is not True:
        raise ValueError("staging input must declare synthetic: true")
    expected = object_value(data.get("expected"), "expected")
    observed = object_value(data.get("observed"), "observed")
    components = {}
    for component in ("web", "server"):
        expected_sha = sha_value(expected.get(component), f"expected.{component}", optional=True)
        observed_sha = sha_value(observed.get(component), f"observed.{component}", optional=True)
        status = "unknown"
        if expected_sha and observed_sha:
            status = "match" if expected_sha == observed_sha else "mismatch"
        components[component] = {
            "expected_sha": expected_sha,
            "observed_sha": observed_sha,
            "status": status,
        }
    states = {component["status"] for component in components.values()}
    status = "unknown"
    if "mismatch" in states:
        status = "incompatible"
    elif states == {"match"}:
        status = "compatible"
    return {"synthetic": True, "status": status, "components": components}


def usage_values(usage):
    usage = {} if usage is None else object_value(usage, "usage")
    inputs = count_value(usage.get("input_tokens"), "usage.input_tokens", optional=True)
    cached = count_value(usage.get("cached_input_tokens"), "usage.cached_input_tokens", optional=True)
    outputs = count_value(usage.get("output_tokens"), "usage.output_tokens", optional=True)
    cache_in_input = boolean_value(usage.get("cache_in_input"), "usage.cache_in_input")
    if cache_in_input is True and inputs is not None and cached is not None and cached > inputs:
        raise ValueError("included cache reads must fit in input_tokens")
    total_input = None
    if cache_in_input is True or cached == 0:
        total_input = inputs
    elif cache_in_input is False and inputs is not None and cached is not None:
        total_input = inputs + cached
    total = None if total_input is None or outputs is None else total_input + outputs
    return {
        "input_tokens": total_input,
        "cached_input_tokens": cached,
        "output_tokens": outputs,
        "total_tokens": total,
    }


def complete_metric(values):
    measured = [value for value in values if value is not None]
    return {
        "value": sum(measured) if len(measured) == len(values) else None,
        "measured_calls": len(measured),
    }


def token_report(data):
    groups = defaultdict(list)
    seen = set()
    for raw_call in list_value(data.get("calls"), "calls"):
        call = object_value(raw_call, "call")
        provider = identifier(call.get("provider"), "call.provider")
        call_id = identifier(call.get("call_id"), "call.call_id")
        key = (provider, call_id)
        if key in seen:
            raise ValueError("duplicate provider and call_id")
        seen.add(key)
        requested = identifier(call.get("requested_model"), "call.requested_model", optional=True)
        confirmed = identifier(call.get("confirmed_model"), "call.confirmed_model", optional=True)
        groups[provider, requested, confirmed].append(usage_values(call.get("usage")))

    by_model = []
    for group in sorted(groups, key=lambda group: tuple(value or "" for value in group)):
        provider, requested, confirmed = group
        usages = groups[group]
        by_model.append({
            "provider": provider,
            "requested_model": requested,
            "confirmed_model": confirmed,
            "calls": len(usages),
            "tokens": {metric: complete_metric([usage[metric] for usage in usages]) for metric in usages[0]},
        })
    return {"calls": len(seen), "by_model": by_model}


COMMANDS = {
    "pr": pr_summary,
    "ci": ci_summary,
    "packet": evidence_packet,
    "staging": staging_compatibility,
    "tokens": token_report,
}


def unique_object(items):
    result = {}
    for key, value in items:
        if key in result:
            raise ValueError("duplicate JSON object key")
        result[key] = value
    return result


def reject_nonfinite(_value):
    raise ValueError("nonfinite JSON value")


def main(argv=None):
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter
    )
    parser.add_argument("command", choices=COMMANDS)
    parser.add_argument("file", help="UTF-8 JSON file or - for stdin")
    args = parser.parse_args(argv)
    try:
        try:
            raw = sys.stdin.read() if args.file == "-" else Path(args.file).read_text(encoding="utf-8")
        except (OSError, UnicodeError):
            raise ValueError("cannot read UTF-8 input") from None
        try:
            data = json.loads(raw, object_pairs_hook=unique_object, parse_constant=reject_nonfinite)
        except json.JSONDecodeError:
            raise ValueError("invalid JSON input") from None
        object_value(data, "input")
        report = {
            "version": VERSION,
            "command": args.command,
            "source": "stdin" if args.file == "-" else Path(args.file).name,
            "observed_at": capture_time(data),
            "result": COMMANDS[args.command](data),
        }
    except (ValueError, RecursionError) as error:
        print(json.dumps({"error": str(error)}), file=sys.stderr)
        return 2
    print(json.dumps(report, separators=(",", ":"), sort_keys=True))
    return 0


if __name__ == "__main__":
    sys.exit(main())
