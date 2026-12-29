#!/usr/bin/env python3
"""Validator Ductura Copilota, zatvaranje A 2026-12-29. Bez AI, bez mreze.

Puna provjera sheme koju paketi koriste: svaka kljucna rijec JSON Schema
draft 2020-12 prisutna u discipline-pack.schema.json, plus anyOf, allOf,
not, if/then/else, type kao popis i null, number, maxLength, maxItems,
uniqueItems, exclusiveMinimum/Maximum, multipleOf, additionalProperties
kao shema, patternProperties, propertyNames, contains, min/maxProperties.
Nepoznata kljucna rijec u shemi je pad validatora, ne tiho preskakanje,
pa se shema ne moze prosiriti izvan onoga sto validator stvarno provjerava.

Uz shemu: zabranjeni pojmovi, whyHr razlicit od messageHr, pozitivan i
negativan primjer, kanonska taksonomija vrsta radova (8 glavnih, 33
podvrste), nnFieldCode postoji u taxonomy/nn-3-2024.json i prva znamenka
odgovara podrucju paketa, iscedFCode oblik i siroko polje, languageId i
countryId, extends lanci i hijerarhija general-podrucje-polje, jedinstvenost
id paketa, pravila, poglavlja i kljucnih rijeci, granice predicate dubine
i broja cvorova, mapa prefiksa i taksonomija kad se provjerava cijeli skup.

Uporaba:
  validate.py                      examples/ + taxonomy + mapa, cijeli skup
  validate.py paket.json [...]     pojedini paketi, semantika bez extends cilja
  validate.py --provjeri-extends paket.json [...]
                                   extends cilj mora postojati u zadanom skupu
Izlaz 0 prolaz, 1 pad s razlogom po datoteci.
"""
import json, pathlib, re, sys, unicodedata

BASE = pathlib.Path(__file__).resolve().parent
FORBIDDEN = ["sumnjiv", "rizik", "anomalij", "autenticnost", "originalnost",
             "nepravilnost", "ai postotak"]
KNOWN_KEYWORDS = {
    "$schema", "$id", "$defs", "$ref", "title", "description", "type",
    "const", "enum", "properties", "required", "additionalProperties",
    "patternProperties", "propertyNames", "minProperties", "maxProperties",
    "items", "contains", "minItems", "maxItems", "uniqueItems", "minLength",
    "maxLength", "pattern", "minimum", "maximum", "exclusiveMinimum",
    "exclusiveMaximum", "multipleOf", "oneOf", "anyOf", "allOf", "not",
    "if", "then", "else",
}
AREA_NN = {"prirodne": "1", "tehnicke": "2", "biomedicina": "3",
           "biotehnicke": "4", "drustvene": "5", "humanisticke": "6",
           "interdisciplinarno": "7"}
ISCED_BROAD = {"00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "10"}
errors = []


def norm(s):
    s = unicodedata.normalize("NFKD", str(s).lower())
    return "".join(c for c in s if not unicodedata.combining(c))


def resolve(schema, root):
    while isinstance(schema, dict) and "$ref" in schema:
        ref = schema["$ref"]
        if not ref.startswith("#/$defs/"):
            errors.append(f"shema: nepodrzan $ref {ref}")
            return {}
        schema = root["$defs"][ref.split("/")[-1]]
    return schema


def schema_keywords_ok(schema, root, path="shema"):
    if not isinstance(schema, dict):
        return
    for key in schema:
        if key not in KNOWN_KEYWORDS:
            errors.append(f"{path}: validator ne poznaje kljucnu rijec {key!r}, "
                          "prosiri validator prije sheme")
    for key, sub in schema.items():
        if key in ("properties", "patternProperties", "$defs") and isinstance(sub, dict):
            for name, s in sub.items():
                schema_keywords_ok(s, root, f"{path}.{name}")
        elif key in ("items", "contains", "additionalProperties", "propertyNames",
                     "not", "if", "then", "else") and isinstance(sub, dict):
            schema_keywords_ok(sub, root, path)
        elif key in ("oneOf", "anyOf", "allOf") and isinstance(sub, list):
            for s in sub:
                schema_keywords_ok(s, root, path)


def type_ok(value, t):
    return {
        "object": isinstance(value, dict),
        "array": isinstance(value, list),
        "string": isinstance(value, str),
        "integer": isinstance(value, int) and not isinstance(value, bool),
        "number": (isinstance(value, (int, float)) and not isinstance(value, bool)),
        "boolean": isinstance(value, bool),
        "null": value is None,
    }.get(t, False)


def check(value, schema, root, path):
    schema = resolve(schema, root)
    if not isinstance(schema, dict):
        return
    if "oneOf" in schema:
        ok = 0
        for sub in schema["oneOf"]:
            before = len(errors)
            check(value, sub, root, path)
            if len(errors) == before:
                ok += 1
            del errors[before:]
        if ok != 1:
            errors.append(f"{path}: oneOf prolazi {ok} puta, mora tocno 1")
    if "anyOf" in schema:
        ok = 0
        for sub in schema["anyOf"]:
            before = len(errors)
            check(value, sub, root, path)
            if len(errors) == before:
                ok += 1
            del errors[before:]
        if ok == 0:
            errors.append(f"{path}: anyOf ne prolazi nijednom")
    if "allOf" in schema:
        for sub in schema["allOf"]:
            check(value, sub, root, path)
    if "not" in schema:
        before = len(errors)
        check(value, schema["not"], root, path)
        if len(errors) == before:
            errors.append(f"{path}: vrijednost prolazi zabranjenu 'not' shemu")
        del errors[before:]
    if "if" in schema:
        before = len(errors)
        check(value, schema["if"], root, path)
        matched = len(errors) == before
        del errors[before:]
        if matched and "then" in schema:
            check(value, schema["then"], root, path)
        if not matched and "else" in schema:
            check(value, schema["else"], root, path)
    if "const" in schema and value != schema["const"]:
        errors.append(f"{path}: mora biti {schema['const']!r}")
        return
    if "enum" in schema and value not in schema["enum"]:
        errors.append(f"{path}: {value!r} nije u enum popisu")
        return
    t = schema.get("type")
    if t is not None:
        types = t if isinstance(t, list) else [t]
        if not any(type_ok(value, x) for x in types):
            errors.append(f"{path}: tip mora biti {t}, dobiven {type(value).__name__}")
            return
    if isinstance(value, dict):
        for req in schema.get("required", []):
            if req not in value:
                errors.append(f"{path}: nedostaje obvezno polje {req}")
        if len(value) < schema.get("minProperties", 0):
            errors.append(f"{path}: premalo polja")
        if "maxProperties" in schema and len(value) > schema["maxProperties"]:
            errors.append(f"{path}: previse polja")
        props = schema.get("properties", {})
        patterns = schema.get("patternProperties", {})
        if "propertyNames" in schema:
            for k in value:
                check(k, schema["propertyNames"], root, f"{path} (ime polja)")
        for k, v in value.items():
            matched = False
            if k in props:
                matched = True
                check(v, props[k], root, f"{path}.{k}")
            for pat, sub in patterns.items():
                if re.search(pat, k):
                    matched = True
                    check(v, sub, root, f"{path}.{k}")
            if not matched:
                add = schema.get("additionalProperties", True)
                if add is False:
                    errors.append(f"{path}: nepoznato polje {k}")
                elif isinstance(add, dict):
                    check(v, add, root, f"{path}.{k}")
    elif isinstance(value, list):
        if len(value) < schema.get("minItems", 0):
            errors.append(f"{path}: premalo stavki")
        if "maxItems" in schema and len(value) > schema["maxItems"]:
            errors.append(f"{path}: previse stavki")
        if schema.get("uniqueItems"):
            seen = [json.dumps(x, sort_keys=True, ensure_ascii=False) for x in value]
            if len(set(seen)) != len(seen):
                errors.append(f"{path}: duplikat stavke, uniqueItems")
        if "items" in schema:
            for i, v in enumerate(value):
                check(v, schema["items"], root, f"{path}[{i}]")
        if "contains" in schema:
            ok = 0
            for v in value:
                before = len(errors)
                check(v, schema["contains"], root, path)
                if len(errors) == before:
                    ok += 1
                del errors[before:]
            if ok == 0:
                errors.append(f"{path}: nijedna stavka ne prolazi 'contains'")
    elif isinstance(value, str):
        if len(value) < schema.get("minLength", 0):
            errors.append(f"{path}: tekst prekratak")
        if "maxLength" in schema and len(value) > schema["maxLength"]:
            errors.append(f"{path}: tekst predug")
        if "pattern" in schema and not re.search(schema["pattern"], value):
            errors.append(f"{path}: {value!r} ne odgovara obrascu {schema['pattern']}")
    elif isinstance(value, (int, float)) and not isinstance(value, bool):
        if "minimum" in schema and value < schema["minimum"]:
            errors.append(f"{path}: broj ispod minimuma {schema['minimum']}")
        if "maximum" in schema and value > schema["maximum"]:
            errors.append(f"{path}: broj iznad maksimuma {schema['maximum']}")
        if "exclusiveMinimum" in schema and value <= schema["exclusiveMinimum"]:
            errors.append(f"{path}: broj mora biti veci od {schema['exclusiveMinimum']}")
        if "exclusiveMaximum" in schema and value >= schema["exclusiveMaximum"]:
            errors.append(f"{path}: broj mora biti manji od {schema['exclusiveMaximum']}")
        if "multipleOf" in schema and value % schema["multipleOf"] != 0:
            errors.append(f"{path}: broj nije visekratnik {schema['multipleOf']}")


def predicate_limits(pred, path, depth=0, counter=None):
    if counter is None:
        counter = [0]
    counter[0] += 1
    if depth > 6:
        errors.append(f"{path}: predicate dublji od 6 razina")
        return
    if counter[0] > 64:
        errors.append(f"{path}: predicate ima vise od 64 cvora")
        return
    if isinstance(pred, dict):
        for sub in pred.get("rules", []):
            predicate_limits(sub, path, depth + 1, counter)
        if "rule" in pred:
            predicate_limits(pred["rule"], path, depth + 1, counter)


def load_taxonomy():
    tax_path = BASE / "taxonomy/nn-3-2024.json"
    vrste_path = BASE / "taxonomy/vrste-radova.json"
    nn_codes, work_types = {}, set()
    if tax_path.exists():
        tax = json.loads(tax_path.read_text())
        for p in tax.get("polja", []):
            nn_codes[p["nnFieldCode"]] = p
        for p in tax.get("pilotPolja", []):
            nn_codes.setdefault(p["nnFieldCode"], p)
    if vrste_path.exists():
        vrste = json.loads(vrste_path.read_text())
        for g in vrste.get("glavne", []):
            work_types.add(g["id"])
            for sub in g.get("podvrste", []):
                work_types.add(f"{g['id']}/{sub}")
    return nn_codes, work_types


def semantic(pack, name, nn_codes, work_types):
    area = pack.get("area")
    code = pack.get("nnFieldCode")
    if code:
        if nn_codes and code not in nn_codes:
            errors.append(f"{name}: nnFieldCode {code} ne postoji u NN 3/2024 taksonomiji")
        expected = AREA_NN.get(area)
        if expected and not code.startswith(expected + "."):
            errors.append(f"{name}: nnFieldCode {code} ne pripada podrucju {area} ({expected}.xx)")
        if area in ("general", "umjetnicko"):
            errors.append(f"{name}: area {area} ne nosi nnFieldCode, vidi taxonomy/nn-3-2024.json")
    isced = pack.get("iscedFCode")
    if isced and isced[:2] not in ISCED_BROAD:
        errors.append(f"{name}: iscedFCode {isced} nema poznato siroko polje")
    if pack.get("extends") and pack.get("extends") == pack.get("id"):
        errors.append(f"{name}: extends pokazuje na sam paket")
    sec_ids = [s.get("id") for s in pack.get("expectedSections", [])]
    if len(set(sec_ids)) != len(sec_ids):
        errors.append(f"{name}: duplikat id ocekivanog poglavlja")
    for s in pack.get("expectedSections", []):
        for wt in s.get("requiredFor", []):
            if work_types and wt not in work_types:
                errors.append(f"{name}: requiredFor {wt} nije u kanonskoj taksonomiji vrsta radova")
    stems = [k.get("stem") for k in pack.get("keywords", [])]
    if len(set(stems)) != len(stems):
        errors.append(f"{name}: duplikat keyword stema")
    seen = set()
    for r in pack.get("rules", []):
        rid = r.get("id")
        if rid in seen:
            errors.append(f"{name}: duplikat id pravila {rid}")
        seen.add(rid)
        if r.get("area") and area and r["area"] != area:
            errors.append(f"{name}:{rid}: area pravila {r['area']} != area paketa {area}")
        if not str(r.get("whyHr", "")).strip():
            errors.append(f"{name}:{rid}: nedostaje whyHr")
        if norm(r.get("whyHr", "")) == norm(r.get("messageHr", "")):
            errors.append(f"{name}:{rid}: whyHr je kopija messageHr")
        for field in ("titleHr", "messageHr", "whyHr"):
            text = norm(r.get(field, ""))
            for bad in FORBIDDEN:
                if bad in text:
                    errors.append(f"{name}:{rid}: zabranjen pojam {bad} u {field}")
        for item in r.get("checklist", []):
            for bad in FORBIDDEN:
                if bad in norm(item):
                    errors.append(f"{name}:{rid}: zabranjen pojam {bad} u checklist")
        ex = r.get("examples", [])
        if ex and not (any(e.get("expectTriggered") for e in ex)
                       and any(not e.get("expectTriggered") for e in ex)):
            errors.append(f"{name}:{rid}: primjeri moraju imati pozitivan i negativan")
        for wt in r.get("workTypes", []):
            if work_types and wt not in work_types:
                errors.append(f"{name}:{rid}: workType {wt} nije u kanonskoj taksonomiji vrsta radova")
        if r.get("iscedFCode") and r["iscedFCode"][:2] not in ISCED_BROAD:
            errors.append(f"{name}:{rid}: iscedFCode nema poznato siroko polje")
        if "predicate" in r:
            predicate_limits(r["predicate"], f"{name}:{rid}")


def main(argv):
    check_extends = "--provjeri-extends" in argv
    argv = [a for a in argv if a != "--provjeri-extends"]
    schema = json.loads((BASE / "discipline-pack.schema.json").read_text())
    schema_keywords_ok(schema, schema)
    nn_codes, work_types = load_taxonomy()
    full_set = not argv
    files = [pathlib.Path(a) for a in argv] or sorted((BASE / "examples").rglob("*.json"))
    packs = {}
    for f in files:
        try:
            pack = json.loads(f.read_text())
        except Exception as e:
            errors.append(f"{f.name}: neispravan JSON {e}")
            continue
        before = len(errors)
        check(pack, schema, schema, f.name)
        semantic(pack, f.name, nn_codes, work_types)
        if pack.get("id") in packs:
            errors.append(f"{f.name}: duplikat id paketa {pack.get('id')}")
        packs[pack.get("id")] = pack
        print(("PROLAZ " if len(errors) == before else "PAD ") + f.name)
    if full_set or check_extends:
        for pid, pack in packs.items():
            chain, cur = [], pack
            while cur and cur.get("extends"):
                nxt = cur["extends"]
                if nxt in chain or nxt == pid:
                    errors.append(f"{pid}: ciklus u extends")
                    break
                chain.append(nxt)
                if nxt not in packs:
                    errors.append(f"{pid}: extends na nepostojeci paket {nxt}")
                    break
                cur = packs[nxt]
            if len(chain) > 2:
                errors.append(f"{pid}: lanac extends dublji od general-podrucje-polje")
            # hijerarhija: polje -> svoje podrucje -> general; podrucje -> general
            ext = pack.get("extends")
            if ext and ext in packs:
                target = packs[ext]
                if pack.get("nnFieldCode") and target.get("area") != pack.get("area"):
                    errors.append(f"{pid}: paket polja mora nasljedivati svoje podrucje")
                if not pack.get("nnFieldCode") and pack.get("area") not in ("general",) \
                        and target.get("id") != "general" and pack.get("id") not in (
                        "literature_review", "survey_quantitative",
                        "qualitative_interview", "engineering_design"):
                    errors.append(f"{pid}: paket podrucja mora nasljedivati general")
    if full_set:
        tax = json.loads((BASE / "taxonomy/nn-3-2024.json").read_text())
        areas = {a["id"] for a in tax["podrucja"]}
        codes = [p["nnFieldCode"] for p in tax.get("polja", [])]
        if len(codes) != len(set(codes)):
            errors.append("taksonomija: duplikat nnFieldCode u poljima")
        mapa_path = BASE / "taxonomy/lekta-prefiksi-mapa.json"
        if mapa_path.exists():
            mapa = json.loads(mapa_path.read_text())
            rows = mapa["redci"]
            if len(rows) != mapa["sazetak"]["ukupnoPrefiksa"]:
                errors.append("mapa: broj redaka ne odgovara sazetku")
            if len({r["prefiks"] for r in rows}) != len(rows):
                errors.append("mapa: duplikat prefiksa")
            for r in rows:
                if r["area"] not in areas and r["area"] != "general":
                    errors.append(f"mapa: nepoznato podrucje {r['area']} za {r['prefiks']}")
        for f in list(BASE.rglob("*.json")) + list(BASE.rglob("*.ts")):
            if "tests" in f.parts:
                continue
            if re.search(r"(import|require|fetch)\s*\(?\s*[\"'][^\"']*(openai|anthropic)",
                         norm(f.read_text())):
                errors.append(f"{f.name}: AI ovisnost")
    if errors:
        print("\nPAD, razlozi:")
        for e in errors:
            print("-", e)
        return 1
    print(f"\nPROLAZ: {len(files)} paketa, sve provjere prolaze.")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
