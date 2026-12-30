import json
import os
from pathlib import Path
import stat
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

if __package__:
    from . import context_card
else:
    import context_card


class ContextCardTest(unittest.TestCase):
    def setUp(self):
        workspace = tempfile.TemporaryDirectory()
        self.addCleanup(workspace.cleanup)
        self.workspace = Path(workspace.name)
        self.queue = self.workspace / "red.md"
        self.matrix = self.workspace / "matrix.md"
        self.cache = self.workspace / "cache"
        queue, matrix = context_card.default_sources()
        self.queue_data = queue.read_text(encoding="utf-8")
        self.matrix_data = matrix.read_text(encoding="utf-8")
        self.queue.write_text(self.queue_data, encoding="utf-8")
        self.matrix.write_text(self.matrix_data, encoding="utf-8")

    def card(self, task_id="3-R01", target_sha=None):
        return context_card.context_card(task_id, self.queue, self.matrix, self.cache, target_sha)

    def test_scoped_ids_resolve_to_distinct_source_lines(self):
        replay = self.card("3-R01")
        finance = self.card("9-R01")
        self.assertEqual(replay["source_id"], finance["source_id"])
        self.assertEqual(replay["source"]["line"], 142)
        self.assertEqual(finance["source"]["line"], 557)
        self.assertEqual(replay["routing"]["predecessors"], "M5-32, M5-33, M5-34, M5-35, M5-36")
        self.assertIn("Uvjet: Prije osnivanja", finance["acceptance_evidence"])
        self.assertNotEqual(replay["title"], finance["title"])
        with self.assertRaisesRegex(ValueError, "3-R01, 9-R01"):
            self.card("R01")

    def test_invalid_source_line_for_duplicate_raw_id_fails(self):
        lines = self.matrix_data.splitlines()
        lines[58] = lines[58].replace("#L142", "#L557")
        self.matrix.write_text("\n".join(lines), encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "disagrees with source line 557"):
            self.card()

    def test_title_and_wave_mismatches_fail_for_regular_id(self):
        source_lines = self.queue_data.splitlines()
        original_row = source_lines[36]
        for field, row in (
            ("title", original_row.replace("V2 formalni dokaz", "Stale title")),
            ("wave", original_row.removesuffix("1 |") + "2 |"),
        ):
            with self.subTest(field=field):
                source_lines[36] = row
                self.queue.write_text("\n".join(source_lines), encoding="utf-8")
                with self.assertRaisesRegex(ValueError, f"M5-02 {field} disagrees with source line 37"):
                    self.card("M5-02")

    def test_later_completion_wave_and_shortened_titles(self):
        card = self.card("U02")
        self.assertEqual(card["wave"], "1")
        self.assertEqual(card["routing"]["wave"], "1 → 3")
        self.assertIn("SIG-21", self.card("SP09")["title"])

    def test_repeat_uses_private_cache_without_extraction_or_model_calls(self):
        first_card = self.card()
        with patch.object(context_card, "extract_card", side_effect=AssertionError):
            cached_card = self.card()
        self.assertEqual(first_card["cache"], "miss")
        self.assertEqual(cached_card, {**first_card, "cache": "hit"})
        self.assertEqual(cached_card["new_model_calls"], 0)
        self.assertEqual(stat.S_IMODE(self.cache.stat().st_mode), 0o700)
        entry, = self.cache.iterdir()
        self.assertEqual(stat.S_IMODE(entry.stat().st_mode), 0o600)

    def test_source_edits_invalidate_cache(self):
        first_card = self.card()
        self.queue.write_text(
            self.queue_data.replace(
                "nijedan PR bez vlasnika i roka", "vlasnici svih PR-ova zapisani",
            ),
            encoding="utf-8",
        )
        updated_card = self.card()
        self.assertEqual(updated_card["cache"], "miss")
        self.assertIn("vlasnici svih PR-ova zapisani", updated_card["acceptance_evidence"])

        updated_sha = "c" * 40
        self.matrix.write_text(
            self.matrix_data.replace(first_card["source"]["sha"], updated_sha),
            encoding="utf-8",
        )
        updated_card = self.card()
        self.assertEqual(updated_card["cache"], "miss")
        self.assertEqual(updated_card["source"]["sha"], updated_sha)
        self.assertEqual(self.card()["cache"], "hit")

    def test_target_commit_change_invalidates_cache(self):
        self.assertEqual(self.card(target_sha="a" * 40)["cache"], "miss")
        self.assertEqual(self.card(target_sha="a" * 40)["cache"], "hit")
        self.assertEqual(self.card(target_sha="b" * 40)["cache"], "miss")
        self.assertEqual(self.card(target_sha="b" * 40)["cache"], "hit")

    def test_corrupt_cache_is_rebuilt(self):
        self.card()
        entry, = self.cache.iterdir()
        record = json.loads(entry.read_text(encoding="utf-8"))
        record["card"]["title"] = "modified"
        entry.write_text(json.dumps(record), encoding="utf-8")
        self.assertEqual(self.card()["cache"], "miss")
        entry.write_text("{", encoding="utf-8")
        self.assertEqual(self.card()["cache"], "miss")
        self.assertEqual(self.card()["cache"], "hit")

    def test_published_cli_uses_adjacent_plan_and_private_user_cache(self):
        script = self.workspace / "scripts" / "a2tools" / "context_card.py"
        script.parent.mkdir(parents=True)
        script.write_bytes(Path(context_card.__file__).read_bytes())
        plan = self.workspace / "docs" / "plan"
        plan.mkdir(parents=True)
        (plan / "MASTER-5-OPERATIVNI-RED-ZADATAKA.md").write_text(self.queue_data, encoding="utf-8")
        (plan / "MASTER-5-MATRICA.md").write_text(self.matrix_data, encoding="utf-8")
        command = [sys.executable, str(script), "M5-01"]
        env = {**os.environ, "XDG_CACHE_HOME": str(self.workspace)}
        first = subprocess.run(command, cwd=self.workspace, env=env, check=True, capture_output=True)
        second = subprocess.run(command, cwd=self.workspace, env=env, check=True, capture_output=True)
        card = json.loads(first.stdout)
        self.assertEqual(card["id"], "M5-01")
        self.assertEqual(card["cache"], "miss")
        self.assertEqual(json.loads(second.stdout), {**card, "cache": "hit", "new_model_calls": 0})
        self.assertEqual(stat.S_IMODE((self.workspace / "ductura/context-cards").stat().st_mode), 0o700)


if __name__ == "__main__":
    unittest.main()
