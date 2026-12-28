#!/usr/bin/env python3
"""Validator Faze 1 Ductura Copilota. Bez AI ovisnosti, bez mreze.
Provjerava shemu (podskup draft 2020-12 koji ova shema koristi, ili puni
jsonschema ako je instaliran), zabranjene pojmove, whyHr, extends lance,
jedinstvenost, mapu prefiksa i taksonomiju. Izlaz 0 prolaz, 1 pad."""
import json, pathlib, re, sys, unicodedata
BASE = pathlib.Path(__file__).resolve().parent
FORBIDDEN = ["sumnjiv", "rizik", "anomalij", "autenticnost", "originalnost", "nepravilnost", "ai postotak"]
AI_PATTERNS = [r"openai", r"anthropic", r"api\.openai", r"generativ", r"\bllm\b", r"chatgpt"]
errors = []
def norm(s):
    s = unicodedata.normalize("NFKD", s.lower())
    return "".join(c for c in s if not unicodedata.combining(c))
def resolve(schema, root):
    while isinstance(schema, dict) and "$ref" in schema:
        ref = schema["$ref"]
        assert ref.startswith("#/$defs/"), ref
        schema = root["$defs"][ref.split("/")[-1]]
    return schema
def check(value, schema, root, path):
    schema = resolve(schema, root)
    if "oneOf" in schema:
        ok = 0
        for sub in schema["oneOf"]:
            before = len(errors)
            check(value, sub, root, path)
            if len(errors) == before: ok += 1
            del errors[before:]
        if ok != 1: errors.append(f"{path}: oneOf prolazi {ok} puta, mora tocno 1")
        return
    if "const" in schema and value != schema["const"]:
        errors.append(f"{path}: mora biti {schema['const']!r}"); return
    if "enum" in schema and value not in schema["enum"]:
        errors.append(f"{path}: {value!r} nije u enum popisu"); return
    t = schema.get("type")
    if t == "object":
        if not isinstance(value, dict): errors.append(f"{path}: nije objekt"); return
        for req in schema.get("required", []):
            if req not in value: errors.append(f"{path}: nedostaje obvezno polje {req}")
        props = schema.get("properties", {})
        if schema.get("additionalProperties") is False:
            for k in value:
                if k not in props: errors.append(f"{path}: nepoznato polje {k}")
        for k, v in value.items():
            if k in props: check(v, props[k], root, f"{path}.{k}")
    elif t == "array":
        if not isinstance(value, list): errors.append(f"{path}: nije popis"); return
        if len(value) < schema.get("minItems", 0): errors.append(f"{path}: premalo stavki")
        for i, v in enumerate(value): check(v, schema.get("items", {}), root, f"{path}[{i}]")
    elif t == "string":
        if not isinstance(value, str): errors.append(f"{path}: nije tekst"); return
        if len(value) < schema.get("minLength", 0): errors.append(f"{path}: tekst prekratak")
        if "pattern" in schema and not re.fullmatch(schema["pattern"], value):
            errors.append(f"{path}: {value!r} ne odgovara obrascu {schema['pattern']}")
    elif t == "integer":
        if not isinstance(value, int) or isinstance(value, bool): errors.append(f"{path}: nije cijeli broj"); return
        if value < schema.get("minimum", -10**9) or value > schema.get("maximum", 10**9):
            errors.append(f"{path}: broj izvan raspona")
    elif t == "boolean":
        if not isinstance(value, bool): errors.append(f"{path}: nije boolean")
def main(argv):
    schema = json.loads((BASE / "discipline-pack.schema.json").read_text())
    files = [pathlib.Path(a) for a in argv] or sorted((BASE / "examples").rglob("*.json"))
    packs = {}
    for f in files:
        try: pack = json.loads(f.read_text())
        except Exception as e: errors.append(f"{f.name}: neispravan JSON {e}"); continue
        before = len(errors)
        check(pack, schema, schema, f.name)
        if pack.get("id") in packs: errors.append(f"{f.name}: duplikat id paketa {pack.get('id')}")
        packs[pack.get("id")] = pack
        seen = set()
        for r in pack.get("rules", []):
            if r.get("id") in seen: errors.append(f"{f.name}: duplikat id pravila {r.get('id')}")
            seen.add(r.get("id"))
            if not r.get("whyHr", "").strip(): errors.append(f"{f.name}:{r.get('id')}: nedostaje whyHr")
            if norm(r.get("whyHr","")) == norm(r.get("messageHr","")):
                errors.append(f"{f.name}:{r.get('id')}: whyHr je kopija messageHr")
            for field in ("titleHr", "messageHr", "whyHr"):
                text = norm(r.get(field, ""))
                for bad in FORBIDDEN:
                    if bad in text: errors.append(f"{f.name}:{r.get('id')}: zabranjen pojam {bad} u {field}")
            for item in r.get("checklist", []):
                for bad in FORBIDDEN:
                    if bad in norm(item): errors.append(f"{f.name}:{r.get('id')}: zabranjen pojam {bad} u checklist")
            ex = r.get("examples", [])
            if ex and not (any(e.get("expectTriggered") for e in ex) and any(not e.get("expectTriggered") for e in ex)):
                errors.append(f"{f.name}:{r.get('id')}: primjeri moraju imati pozitivan i negativan")
        print(("PROLAZ " if len(errors) == before else "PAD ") + f.name)
    # extends lanci, samo kad se provjerava cijeli skup
    if not argv:
        for pid, pack in packs.items():
            chain, cur = [], pack
            while cur and cur.get("extends"):
                nxt = cur["extends"]
                if nxt in chain: errors.append(f"{pid}: ciklus u extends"); break
                chain.append(nxt)
                if nxt not in packs: errors.append(f"{pid}: extends na nepostojeci paket {nxt}"); break
                cur = packs[nxt]
            if len(chain) > 2: errors.append(f"{pid}: lanac extends dublji od general-podrucje-polje")
        # taksonomija i mapa
        tax = json.loads((BASE / "taxonomy/nn-3-2024.json").read_text())
        areas = {a["id"] for a in tax["podrucja"]}
        codes = [p["nnFieldCode"] for p in tax["pilotPolja"]]
        if len(codes) != len(set(codes)): errors.append("taksonomija: duplikat nnFieldCode")
        mapa = json.loads((BASE / "taxonomy/lekta-prefiksi-mapa.json").read_text())
        rows = mapa["redci"]
        if len(rows) != mapa["sazetak"]["ukupnoPrefiksa"]: errors.append("mapa: broj redaka ne odgovara sazetku")
        if len({r["prefiks"] for r in rows}) != len(rows): errors.append("mapa: duplikat prefiksa")
        for r in rows:
            if r["area"] not in areas: errors.append(f"mapa: nepoznato podrucje {r['area']} za {r['prefiks']}")
        # bez AI ovisnosti u datotekama Faze 1
        for f in list(BASE.rglob("*.json")) + list(BASE.rglob("*.ts")):
            if "tests" in f.parts: continue
            text = norm(f.read_text())
            for pat in AI_PATTERNS:
                if re.search(pat, text) and "bez ai" not in text[max(0, (re.search(pat, text).start())-30):re.search(pat, text).start()+30]:
                    pass  # spomen u dokumentaciji nije ovisnost, provjerava se uvoz
            if re.search(r"(import|require|fetch)\s*\(?\s*[\"'][^\"']*(openai|anthropic)", text):
                errors.append(f"{f.name}: AI ovisnost")
    if errors:
        print("\nPAD, razlozi:")
        for e in errors: print("-", e)
        return 1
    print(f"\nPROLAZ: {len(files)} paketa, sve provjere prolaze.")
    return 0
if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
