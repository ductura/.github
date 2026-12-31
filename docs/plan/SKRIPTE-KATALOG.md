# Katalog skripti za štednju

Prije ručnog čitanja ili čekanja potraži posao u tablici i pokreni skriptu. Naredbe se pokreću iz korijena `ductura/.github`; `<WEB>` je mapa klona `ductura/Institution_front_web_chrome`. „Piše” opisuje što naredba mijenja. Stanje: 31. 12. 2026., sesija u oblaku.

| Umjesto | Naredba | Primjer izlaza | Piše? |
| --- | --- | --- | --- |
| čitanja plana radi izbora zadataka | `node scripts/plan-zadaci.mjs --paketi E2,E3 --iduci 8 --repo <WEB>` | `E2 ED-POB-03 [dio] Brži odabir rečenice…` | ne |
| pretrage jednog zadatka u planu | `node scripts/plan-zadaci.mjs --id ED-POB-03 --repo <WEB>` | zadatak, `Napomena:`, `Dokaz: …:38` | ne |
| brojenja otvorenih zadataka | `node scripts/plan-zadaci.mjs --stanje --repo <WEB>` | `E1: 21` | ne |
| čitanja cijele kartice reda | `cd scripts && python3 -B -m a2tools.context_card 3-R01` | JSON: `id`, `title`, `scope`, `owner` | ne |
| pregleda svih PR-ova | `node scripts/oblak-stanje.mjs --repo ductura/.github --sve` | `#377 NACRT \| 680c5229 \| docs(plan): …` | GitHub ne; `--spoji` **spaja** |
| čekanja CI-ja | `python3 -I scripts/lokalno/ci.py cekaj gh#292 --max 30` | `gh#292: isteklo 1 min, još traje` (uz `--max 1`) | ne |
| čitanja trajanja poslova CI-ja | `python3 -I scripts/lokalno/ci.py mjeri gh#292` | `ukupno 3:06 · poslova 6`, tri najsporija | ne |
| traženja nestabilnog CI-ja | `node scripts/ci-nestabilni.mjs --repo ductura/.github --branch main --workflow self-test` (za WEB i server bez `--workflow`) | `Zelenih zaredom od najnovijeg: 10.` | ne |
| otvaranja snimki jedne po jedne | `python3 -I scripts/slike-pr.py <WEB> <puni SHA glave> <izlazna mapa>` | jedna složena slika ili `Nema novih snimaka.` | sliku u izlaznu mapu |
| provjere registra ekrana | `node scripts/ductura-verify.mjs` | `156 ruta, 204 konteksta. Provjerena evidencija.` | ne (`--write` i `--import` pišu) |
| čitanja podataka o ekranu | `node scripts/ductura-verify.mjs S001` | JSON: uloga, ruta, scenarij, status | ne |
| pregleda oznaka | `node scripts/labels.mjs` | `labels.yml: 13 label(s), no problems` | ne |
| provjere pinova akcija | `node scripts/pin-check.mjs .github/workflows` | `4 file(s), … 0 unpinned reference(s)` | ne |
| provjere dozvola workflowa | `node scripts/permissions-check.mjs .github/workflows` (prije `npm ci --ignore-scripts`) | `4 file(s), 0 finding(s)` | ne |
| provjere Dependabota | `node scripts/dependabot-check.mjs .github/dependabot.yml` (prije `npm ci --ignore-scripts`) | `matches the Dependabot schema…` | ne |
| testova a2tools | `cd scripts && python3 -B -m unittest discover -s a2tools` | `Ran 48 tests … OK` | ne |
| ručnog spajanja pregledanih PR-ova | `node scripts/straza.mjs <popis.json> --jednom` | nije pokretano | **da, spaja** |
| ručnog vlaka PR-ova | `node scripts/vlak.mjs sastavi\|zatvori --repo <o/r> --pr <n,m> --mapa <klon>` | nije pokretano | **da** |
| ručne lokalne probe vlaka (spoji odobrene, pokreni brze provjere, složi opis) | `node scripts/vlak-lokalno.mjs --pr <n,m> --mapa <klon>` | `#2: sukob u shared.txt` … `OPIS <putanja>` (iz testa; na stvarnim PR-ovima još nije pokretano) | samo lokalnu granu u klonu, ne šalje |
| ručne objave stanja plana | `node scripts/stanje-plana.mjs --objavi` | nije pokretano | **da, objavljuje** |

## Ne radi u oblaku ili nije potvrđeno

Nemojte na ove naredbe računati bez nove provjere.

- `stanje-plana.mjs` (samo ispis) i `drift.mjs`: trebaju pristup svim repoima `ductura`; uz samo `.github` vraćaju HTTP 403 (`drift`: „nije čitljivo”).
- `a2tools.queue_plan --summary`: izlaz 2, `selection_error: Fix graph errors before selecting work.`
- `a2tools.path_check` i `a2tools.evidence`: provjeren je samo `--help` i testovi; trebaju privatne snimke stanja.
- `token-report.mjs` iz WEB-a: u ovoj sesiji u oblaku nalazi 0 transkripata.
- `plan-zadaci.mjs` bez `--repo` traži klonove uz `.github`; ako ih nema, ispisuje `UPOZORENJE` i ne računa spojene zadatke.
