import ast
import asyncio
import re
from pathlib import Path

import pytest

import server

EXPECTED = {"ductus-vlasnik"}


def test_list():
    skills = server.list_skills()
    assert EXPECTED <= {s["name"] for s in skills}
    assert all(s["description"] for s in skills)


def test_get_identical_to_file():
    for s in server.list_skills():
        src = (server.SKILLS_DIR / s["name"] / "SKILL.md").read_bytes()
        assert server.get_skill(s["name"]).encode("utf-8") == src


def test_resource_identical_to_file():
    for name in EXPECTED:
        out = asyncio.run(server.mcp.read_resource(f"skill://{name}/SKILL.md"))
        src = (server.SKILLS_DIR / name / "SKILL.md").read_bytes()
        assert list(out)[0].content.encode("utf-8") == src


def test_resources_list_has_one_resource_per_skill():
    uris = {str(r.uri) for r in asyncio.run(server.mcp.list_resources())}
    assert {f"skill://{n}/SKILL.md" for n in EXPECTED} <= uris


def test_unknown_skill():
    with pytest.raises(ValueError):
        server.get_skill("ne-postoji")


def test_no_private_identifiers_in_skills():
    # The repo is public: machine and session identifiers are replaced with placeholders.
    # Patterns only: the test itself must not contain any real identifier or fragment of one.
    uuid = re.compile(r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}", re.I)
    # Windows-style generated machine names (and their short forms): 7-8 uppercase
    # letters and digits, containing both.
    machine = re.compile(r"\b(?=[A-Z0-9]*\d)(?=[A-Z0-9]*[A-Z])[A-Z0-9]{7,8}\b")
    for p in server.SKILLS_DIR.glob("*/SKILL.md"):
        text = p.read_text(encoding="utf-8")
        assert not uuid.search(text), p.parent.name
        assert not machine.search(text), (p.parent.name, "machine name")
        for bad in ("claude.ai/code/session_", "C:\\Users\\", "DESKTOP-", "LAPTOP-"):
            assert bad not in text, (p.parent.name, bad)


def test_server_has_no_write_or_network_calls():
    tree = ast.parse(Path(server.__file__).read_text(encoding="utf-8"))
    imported = set()
    for n in ast.walk(tree):
        if isinstance(n, ast.Import):
            imported |= {a.name.split(".")[0] for a in n.names}
        elif isinstance(n, ast.ImportFrom):
            imported.add((n.module or "").split(".")[0])
    assert not imported & {"socket", "urllib", "http", "requests", "httpx", "subprocess", "shutil", "os"}
    calls = {n.func.attr for n in ast.walk(tree) if isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute)}
    assert not calls & {"write_text", "write_bytes", "open", "mkdir", "unlink", "touch", "rename"}
    builtins = {n.func.id for n in ast.walk(tree) if isinstance(n, ast.Call) and isinstance(n.func, ast.Name)}
    assert not builtins & {"open", "exec", "eval", "compile", "__import__", "breakpoint", "input"}


def test_listed_name_opens_skill_even_if_frontmatter_differs(tmp_path, monkeypatch):
    # list_skills and get_skill must use the same key (the folder name).
    d = tmp_path / "mapa-skilla"
    d.mkdir()
    (d / "SKILL.md").write_bytes(b'---\nname: drugo-ime\ndescription: "Opis s \\"navodnicima\\""\n---\nTekst\n')
    monkeypatch.setattr(server, "SKILLS_DIR", tmp_path)
    listed = server.list_skills()
    assert [s["name"] for s in listed] == ["mapa-skilla"]
    assert listed[0]["description"] == 'Opis s "navodnicima"'
    assert server.get_skill(listed[0]["name"]).endswith("Tekst\n")


def test_requirements_pin_exact_versions():
    lines = [l.strip() for l in (Path(server.__file__).parent / "requirements.txt").read_text(encoding="utf-8").splitlines()]
    reqs = [l for l in lines if l and not l.startswith("#")]
    assert reqs and all(re.fullmatch(r"[A-Za-z0-9_.-]+==[0-9][0-9A-Za-z.]*", r) for r in reqs), reqs
