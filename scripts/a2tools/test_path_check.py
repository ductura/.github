import unittest

from a2tools.path_check import inspect


def row(task, path):
    return {"task": task, "paths": [path]}


class PathTest(unittest.TestCase):
    def test_scopes(self):
        for path in ["web/src", "WEB/src/A.ts", "web"]:
            a, b = row("A", "web/src/a.ts"), row("B", path)
            for active, proposed in [([a], [b]), ([], [b, a])]:
                self.assertTrue(inspect(dict(active=active, proposed=proposed))["conflicts"])

    def test_distinct(self):
        data = dict(active=[row("A", "web/src")], proposed=[row("B", "web/src2")])
        self.assertEqual(inspect(data), {"conflicts": [], "reservations_written": 0})
        self.assertEqual(inspect(data), inspect(data))

    def test_invalid(self):
        for task, path in [("A", "server"), ("B", "../a"), ("C", "/x"), ("D", "web/*")]:
            with self.assertRaises(ValueError):
                inspect(dict(active=[row("A", "web/src")], proposed=[row(task, path)]))
        with self.assertRaises(ValueError):
            inspect({"proposed": []})
