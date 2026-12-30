import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

from a2tools import evidence


HEAD = "a" * 40
OLD = "b" * 40
SERVER = "c" * 40


def check(check_id, status, sha=HEAD, **metadata):
    return {"id": check_id, "status": status, "head_sha": sha, **metadata}


def test_result(sha=HEAD, **fields):
    return {"id": "resume", "head_sha": sha, "device": "mobile", "result": "pass", **fields}


def call(call_id, usage=None, **fields):
    return {"call_id": call_id, "provider": "synthetic", "requested_model": "model-a",
            "confirmed_model": "model-a", "usage": usage} | fields


class CIEvidenceTests(unittest.TestCase):
    def test_pr_summary_keeps_operational_fields(self):
        data = {
            "number": 44,
            "head_sha": HEAD.upper(),
            "state": "open",
            "mergeable": False,
            "review": "changes_requested",
            "checks": [check(1, "success")],
        }
        self.assertEqual(evidence.pr_summary(data), {
            "number": 44,
            "head_sha": HEAD,
            "state": "open",
            "mergeable": False,
            "review": "changes_requested",
            "ci": {"status": "passed", "counts": {"success": 1}, "attention": []},
        })

    def test_failure_uses_allowlisted_codes_and_omits_raw_text(self):
        data = {"head_sha": HEAD, "checks": [
            check(1, "failure", reason_code="test_failed", log="sensitive data"),
            check(2, "timed_out", reason_code="sensitive data"),
            check(3, "queued"),
        ]}
        result = evidence.ci_summary(data)
        self.assertEqual(result["status"], "attention")
        self.assertEqual(result["attention"], [
            {"id": 1, "status": "failure", "reason_code": "test_failed", "reason_source": "metadata"},
            {"id": 2, "status": "timed_out", "reason_code": None, "reason_source": None},
        ])
        self.assertNotIn("sensitive data", json.dumps(result))

    def test_missing_and_empty_checks_are_distinct(self):
        self.assertIsNone(evidence.ci_summary({"head_sha": HEAD})["counts"])
        self.assertEqual(evidence.ci_summary({"head_sha": HEAD, "checks": []})["counts"], {})

    def test_old_head_and_unbound_check_do_not_establish_ci(self):
        result = evidence.ci_summary({"head_sha": HEAD, "checks": [
            check(1, "success", OLD), check(2, "failure", None),
        ]})
        self.assertEqual(result["status"], "unknown")
        self.assertEqual(result["counts"], {"stale_head": 1, "unbound_head": 1})
        self.assertEqual(result["attention"], [])

    def test_pending_ci_with_skips(self):
        result = evidence.ci_summary({"head_sha": HEAD, "checks": [
            check(1, "success"), check(2, "in_progress"), check(3, "skipped"),
        ]})
        self.assertEqual(result["status"], "pending")

    def test_pass_requires_every_check_to_succeed_on_current_head(self):
        for other, expected in (
            (check(2, "cancelled"), "attention"),
            (check(2, "skipped"), "unknown"),
            (check(2, "neutral"), "unknown"),
            (check(2, "stale"), "attention"),
            (check(2, "success", OLD), "unknown"),
        ):
            with self.subTest(other=other):
                result = evidence.ci_summary({"head_sha": HEAD, "checks": [check(1, "success"), other]})
                self.assertEqual(result["status"], expected)

    def test_duplicate_check_is_rejected(self):
        with self.assertRaisesRegex(ValueError, "duplicate check.id"):
            evidence.ci_summary({"head_sha": HEAD, "checks": [
                check(2, "success"), check(2, "failure"),
            ]})


class PacketTests(unittest.TestCase):
    def report(self, **fields):
        return evidence.evidence_packet({"task": "M5-13", "head_sha": HEAD, **fields})

    def test_current_test_and_artifact_are_bound_to_head(self):
        result = self.report(tests=[test_result(artifacts=["snapshot-mobile"])])
        self.assertEqual(result["status"], "verified")
        self.assertEqual(result["tests"][0]["binding"], "current")
        self.assertEqual(result["tests"][0]["artifacts"], ["snapshot-mobile"])

    def test_merged_pr_without_tests_remains_unverified(self):
        self.assertEqual(self.report(state="merged")["status"], "unverified")

    def test_old_head_invalidates_proof(self):
        self.assertEqual(self.report(tests=[test_result(OLD)])["status"], "stale")

    def test_missing_device_and_result_remain_visible(self):
        result = self.report(tests=[{"id": "photo", "head_sha": HEAD, "artifacts": ["snapshot"]}])
        self.assertEqual(result["status"], "unverified")
        self.assertIsNone(result["tests"][0]["device"])
        self.assertIsNone(result["tests"][0]["result"])

    def test_failed_current_test_blocks_packet(self):
        result = self.report(tests=[test_result(), {
            "id": "disconnect", "head_sha": HEAD, "device": "desktop", "result": "fail",
        }])
        self.assertEqual(result["status"], "failed")

    def test_short_sha_rejected(self):
        with self.assertRaisesRegex(ValueError, "full Git SHA"):
            self.report(tests=[test_result(HEAD[:7])])


class StagingTests(unittest.TestCase):
    def report(self, observed):
        return evidence.staging_compatibility({
            "synthetic": True,
            "expected": {"web": HEAD, "server": SERVER},
            "observed": observed,
        })

    def test_both_components_match(self):
        self.assertEqual(self.report({"web": HEAD, "server": SERVER})["status"], "compatible")

    def test_mismatch_and_missing_component(self):
        result = self.report({"web": OLD})
        self.assertEqual(result["status"], "incompatible")
        self.assertEqual(result["components"]["web"]["status"], "mismatch")
        self.assertEqual(result["components"]["server"]["status"], "unknown")
        self.assertEqual(self.report({"web": HEAD})["status"], "unknown")

    def test_requires_synthetic_input(self):
        with self.assertRaisesRegex(ValueError, "synthetic"):
            evidence.staging_compatibility({"expected": {}, "observed": {}})


class TokenTests(unittest.TestCase):
    def test_inclusive_and_exclusive_cache_are_counted_once(self):
        result = evidence.token_report({"calls": [
            call("1", {"input_tokens": 40, "cached_input_tokens": 10,
                       "output_tokens": 4, "cache_in_input": True}),
            call("2", {"input_tokens": 30, "cached_input_tokens": 10,
                       "output_tokens": 4, "cache_in_input": False}),
        ]})
        self.assertEqual(result["calls"], 2)
        self.assertEqual(result["by_model"][0]["tokens"], {
            "input_tokens": {"value": 80, "measured_calls": 2},
            "cached_input_tokens": {"value": 20, "measured_calls": 2},
            "output_tokens": {"value": 8, "measured_calls": 2},
            "total_tokens": {"value": 88, "measured_calls": 2},
        })

    def test_missing_usage_does_not_replace_measured_zero(self):
        usage = {"input_tokens": 0, "cached_input_tokens": 0, "output_tokens": 0}
        aggregate = evidence.token_report({"calls": [call("1", usage), call("2")]})
        self.assertEqual(aggregate["by_model"][0]["tokens"]["total_tokens"], {
            "value": None, "measured_calls": 1,
        })
        measured = evidence.token_report({"calls": [call("1", usage)]})
        self.assertEqual(measured["by_model"][0]["tokens"]["total_tokens"], {
            "value": 0, "measured_calls": 1,
        })

    def test_model_confirmation_and_provider_are_independent(self):
        result = evidence.token_report({"calls": [
            call("1"), call("2", confirmed_model=None), call("1", provider="other"),
        ]})
        self.assertEqual(result["calls"], 3)
        self.assertEqual(
            [(row["provider"], row["requested_model"], row["confirmed_model"]) for row in result["by_model"]],
            [("other", "model-a", "model-a"), ("synthetic", "model-a", None),
             ("synthetic", "model-a", "model-a")],
        )

    def test_unknown_cache_rule_preserves_known_fields(self):
        usage = {"input_tokens": 40, "cached_input_tokens": 10, "output_tokens": 4}
        result = evidence.token_report({"calls": [call("1", usage)]})
        tokens = result["by_model"][0]["tokens"]
        self.assertIsNone(tokens["input_tokens"]["value"])
        self.assertIsNone(tokens["total_tokens"]["value"])
        self.assertEqual(tokens["cached_input_tokens"]["value"], 10)
        self.assertEqual(tokens["output_tokens"]["value"], 4)

    def test_inclusive_cache_may_be_unobserved_with_known_total(self):
        usage = {"input_tokens": 40, "output_tokens": 4, "cache_in_input": True}
        result = evidence.token_report({"calls": [call("1", usage)]})
        tokens = result["by_model"][0]["tokens"]
        self.assertIsNone(tokens["cached_input_tokens"]["value"])
        self.assertEqual(tokens["total_tokens"]["value"], 44)

    def test_duplicate_calls_and_invalid_counters_are_rejected(self):
        for records in (
            [call("1"), call("1")],
            [call("1", {"cached_input_tokens": 20, "input_tokens": 10, "cache_in_input": True})],
            [call("1", {"output_tokens": -1})],
            [call("1", {"output_tokens": True})],
        ):
            with self.subTest(records=records), self.assertRaises(ValueError):
                evidence.token_report({"calls": records})


class CommandLineTests(unittest.TestCase):
    def run_cli(self, command, path, input_text=None):
        return subprocess.run(
            [sys.executable, "-B", "-m", "a2tools.evidence", command, path],
            input=input_text, text=True, capture_output=True, check=False,
        )

    def test_cli_file_and_versioned_output(self):
        observed_at = "2026-12-30T12:15:00+01:00"
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "snapshot.json"
            path.write_text(json.dumps({"observed_at": observed_at, "head_sha": HEAD}), encoding="utf-8")
            run = self.run_cli("ci", str(path))
        self.assertEqual(run.returncode, 0)
        self.assertEqual(json.loads(run.stdout), {
            "command": "ci", "source": "snapshot.json", "version": 1, "observed_at": observed_at,
            "result": {"attention": [], "counts": None, "head_sha": HEAD, "status": "unknown"},
        })

    def test_cli_input_errors_are_machine_readable(self):
        for input_text in ('{"calls":[], "calls":[]}', '{"calls":[NaN]}', '{"observed_at":"today"}', '{'):
            with self.subTest(input_text=input_text):
                result = self.run_cli("tokens", "-", input_text)
                self.assertEqual(result.returncode, 2)
                self.assertEqual(result.stdout, "")
                self.assertIn("error", json.loads(result.stderr))


if __name__ == "__main__":
    unittest.main()
