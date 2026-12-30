"""Tests for the operations-queue planner using only local fixtures."""

import json
from pathlib import Path
import subprocess
import sys
import unittest

if __package__:
    from .queue_plan import default_queue, make_report, parse_queue, unique_object
else:
    from queue_plan import default_queue, make_report, parse_queue, unique_object


SCRIPT = Path(__file__).with_name("queue_plan.py").resolve()
CURRENT_SHA = "1" * 40
STALE_SHA = "2" * 40
HEADER = """| ID | Naziv | Jedan PR opseg | Vlasnik | Model | Effort | Ovisnosti | Dokaz | Val |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
"""


def card(key, dependencies="—", wave=1, proof="Passing staging result", scope="1 PR"):
    return f"| {key} | title | {scope} | S01 | Sol | low | {dependencies} | {proof} | {wave} |\n"


def fixture(*rows):
    return parse_queue("# Fixture\n\n" + HEADER + "".join(rows))


def accepted(proof="record", **extra):
    return {"status": "accepted", "proof": proof, "shas": {"web": CURRENT_SHA}, **extra}


class SourceQueueTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.queue = parse_queue(default_queue().read_text(encoding="utf-8"))
        cls.report = make_report(cls.queue)
        cls.proposed = make_report(cls.queue, "proposed")

    def test_counts_and_qualified_ids(self):
        self.assertEqual(len(self.queue.cards), 467)
        self.assertEqual(self.report["wave_counts"], {1: 126, 2: 217, 3: 124})
        self.assertEqual(self.report["declared_wave_counts"], self.report["wave_counts"])
        self.assertEqual(self.report["issues"], [])
        self.assertEqual(self.queue.cards["3-R01"].source_id, "R01")
        self.assertEqual(self.queue.cards["9-R01"].source_id, "R01")
        self.assertNotEqual(self.queue.cards["3-R01"].line, self.queue.cards["9-R01"].line)

    def test_retains_source_conditions_without_inferring_evidence(self):
        self.assertIn(("E31",), self.queue.graph["E10"])
        self.assertEqual(self.queue.cards["E10"].conditions, ("E31 pravilo",))
        self.assertEqual(self.queue.cards["5-M22"].conditions, ("— (dio 1, A08)",))
        selection = self.proposed["selection"]
        self.assertIn("M5-01", selection["ready"])
        self.assertEqual(selection["accepted"], {})
        self.assertEqual(self.proposed["proposal_gates"]["G-IP"]["proof_requires_shas"], True)
        self.assertEqual(self.proposed["proposal_gates"]["G-AI"]["proof_requires_shas"], False)

    def test_m5_01_requires_both_repositories(self):
        state = {
            "tasks": {"M5-01": accepted(shas={"WEB": CURRENT_SHA})},
            "current_shas": {"WEB": CURRENT_SHA, "SRV": STALE_SHA},
        }
        selection = make_report(self.queue, "proposed", state=state)["selection"]
        self.assertIn("acceptance", selection["blocked"]["M5-01"])
        self.assertNotIn("M5-02", selection["ready"])
        state["tasks"]["M5-01"]["shas"]["SRV"] = STALE_SHA
        selection = make_report(self.queue, "proposed", state=state)["selection"]
        self.assertIn("M5-01", selection["accepted"])
        self.assertIn("M5-02", selection["ready"])

        state["tasks"]["M5-02"] = accepted(shas=dict(state["current_shas"]))
        selection = make_report(self.queue, "proposed", state=state)["selection"]
        self.assertNotIn("M5-02", selection["accepted"])
        state["current_shas"]["Preloader"] = "3" * 40
        state["tasks"]["M5-02"]["shas"]["Preloader"] = "3" * 40
        selection = make_report(self.queue, "proposed", state=state)["selection"]
        self.assertIn("M5-02", selection["accepted"])
        state["current_shas"]["Preloader"] = "4" * 40
        selection = make_report(self.queue, "proposed", state=state)["selection"]
        self.assertNotIn("M5-02", selection["accepted"])

    def test_source_and_proposal_are_separate(self):
        source = self.report["source"]
        proposed = self.proposed["proposed"]
        self.assertEqual(source["unknown"], [])
        self.assertEqual({frozenset(cycle) for cycle in source["cycles"]},
                         {frozenset(("E10", "E31")), frozenset(("7-P13", "8-P14"))})
        self.assertEqual((len(source["cross_wave"]), len(source["deferred"])), (7, 9))
        self.assertEqual((proposed["unknown"], proposed["cycles"]), ([], []))
        self.assertEqual(len(proposed["deferred"]), 9)
        self.assertEqual((source["deferred"]["U02"], proposed["deferred"]["U02"]), (2, 3))
        self.assertEqual(self.proposed["proposal_changes"]["E10"],
                         {"added": [("G-AI",)], "removed": [("E31",)]})
        self.assertIn(("M5-15",), self.queue.graph["M5-05"])
        self.assertIn(("M5-13",), self.queue.graph["M5-07"])
        self.assertEqual(self.report["selection"]["ready"], [])
        self.assertEqual(self.proposed["selection"]["ready"][:5],
                         ["M5-01", "M5-13", "M5-15", "M5-17", "M5-38"])


class SyntheticTests(unittest.TestCase):
    def test_range_reverse_link_alternative_and_conditions(self):
        queue = fixture(card("C01", "nema, prije C03"),
                        card("C02", "— (example, A08)"),
                        card("C03", "C01 do C02, C01-C02; owner decision"),
                        card("C04", "C01/C02", proof="Proof. Uvjet: after review"))
        self.assertEqual(queue.issues, [])
        self.assertEqual(queue.graph["C03"], [("C01",), ("C02",)])
        self.assertEqual(queue.graph["C04"], [("C01", "C02")])
        self.assertEqual(queue.cards["C04"].conditions, ("Uvjet: after review",))
        state = {"tasks": {"C01": accepted()}, "conditions": {"C04": "confirmed"},
                 "current_shas": {"web": CURRENT_SHA}}
        self.assertIn("C04", make_report(queue, state=state)["selection"]["ready"])

    def test_invalid_ranges(self):
        for dependencies in ("C03 do C02", "C01 do E02", "C01 do nonsense", "C01-C3"):
            with self.subTest(dependencies=dependencies):
                queue = fixture(card("C04", dependencies))
                self.assertIn("invalid dependency range", queue.issues[0]["error"])
                self.assertIn("selection_error", make_report(queue)["selection"])

    def test_duplicate_invalid_wave_and_unknown_reference(self):
        queue = fixture(card("E01"), card("E01"), card("E02", wave=4),
                        card("E03", "E90"), card("E04", "—, prije E91"))
        self.assertEqual(len(queue.issues), 3)
        report = make_report(queue)
        self.assertEqual(report["source"]["unknown"], [("E03", "E90")])
        self.assertIn("selection_error", report["selection"])

    def test_synthetic_cycle_and_indirect_wave_effect(self):
        queue = fixture(card("C01", "C02", wave=1), card("C02", "C03", wave=2),
                        card("C03", "C01", wave=3), card("C04", "C01"))
        report = make_report(queue)
        self.assertEqual(report["source"]["cycles"], [["C01", "C02", "C03", "C01"]])
        self.assertEqual(report["source"]["deferred"], {"C01": 3, "C02": 3, "C04": 3})
        self.assertEqual(report["selection"]["ready"], [])

    def test_selection_requires_current_proof_and_respects_blocks(self):
        queue = fixture(card("C01"), card("C02", "C01"), card("C03", "C02"),
                        card("C04", "approval"), card("C05"), card("C06"), card("C07", wave=2))
        state = {
            "tasks": {"C01": {"status": "merged"}, "C02": accepted(shas={"web": STALE_SHA})},
            "current_shas": {"web": CURRENT_SHA},
            "reservations": {"C05": "S05"},
            "blocked": {"C06": "no staging access"},
        }
        selection = make_report(queue, state=state)["selection"]
        self.assertEqual(selection["ready"], [])
        self.assertIn("acceptance", selection["blocked"]["C01"])
        self.assertEqual(selection["blocked"]["C02"]["predecessors"], [("C01",)])
        self.assertEqual(selection["blocked"]["C04"]["conditions"], ("approval",))
        self.assertEqual(selection["blocked"]["C05"]["reservation"], "S05")
        self.assertEqual(selection["blocked"]["C06"]["manual_block"], "no staging access")
        self.assertNotIn("C07", selection["blocked"])
        state["tasks"]["C01"] = accepted("staging run")
        self.assertEqual(make_report(queue, state=state)["selection"]["accepted"], {"C01": "staging run"})
        state["current_shas"]["web"] = STALE_SHA
        state["tasks"]["C01"] = accepted(shas={"web": STALE_SHA})
        state["conditions"] = {"C04": "recorded owner approval"}
        ready = make_report(queue, state=state, wave=2)["selection"]["ready"]
        self.assertEqual(ready, ["C03", "C04", "C07"])
        self.assertEqual(ready, make_report(queue, state=state, wave=2)["selection"]["ready"])

    def test_technical_proof_needs_full_shas_and_decisions_can_use_document_proof(self):
        queue = fixture(card("C01"), card("C02", scope="Odluka: budget"))
        state = {"tasks": {"C01": accepted(shas={}), "C02": accepted(shas={})}}
        selection = make_report(queue, state=state)["selection"]
        self.assertIn("acceptance", selection["blocked"]["C01"])
        self.assertIn("C02", selection["accepted"])
        state["tasks"]["C01"] = accepted(shas={"web": "abc"})
        with self.assertRaisesRegex(ValueError, "shas for C01.*full Git SHAs"):
            make_report(queue, state=state)
        state["tasks"]["C01"] = accepted()
        state["current_shas"] = {"web": "abc"}
        with self.assertRaisesRegex(ValueError, "current_shas.*full Git SHAs"):
            make_report(queue, state=state)

    def test_state_typo_and_duplicate_reservation_fail(self):
        queue = fixture(card("E01"))
        with self.assertRaisesRegex(ValueError, "unknown IDs in reservations"):
            make_report(queue, state={"reservations": {"E02": "S05"}})
        with self.assertRaisesRegex(ValueError, "invalid status for E01"):
            make_report(queue, state={"tasks": {"E01": {"status": []}}})
        with self.assertRaisesRegex(ValueError, "duplicate JSON key E01"):
            json.loads('{"reservations":{"E01":"S01","E01":"S02"}}', object_pairs_hook=unique_object)

    def test_cli_exit_codes_and_json_summary(self):
        command = [sys.executable, "-B", str(SCRIPT), "--summary"]
        source = subprocess.run(command, capture_output=True, text=True)
        proposed = subprocess.run(command + ["--graph", "proposed"],
                                  capture_output=True, text=True)
        self.assertEqual(source.returncode, 2, source.stderr)
        self.assertEqual(proposed.returncode, 0, proposed.stderr)
        summary = json.loads(proposed.stdout)
        self.assertNotIn("cards", summary)
        self.assertEqual(Path(summary["source_path"]), default_queue())
        self.assertIn("time_utc", summary)


if __name__ == "__main__":
    unittest.main()
