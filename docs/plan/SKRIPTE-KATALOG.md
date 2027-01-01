# Katalog skripti za štednju

Prije ručnog čitanja ili čekanja potraži posao u tablici i pokreni skriptu. Naredbe se pokreću iz korijena `ductura/.github`; `<WEB>` je mapa klona `ductura/Institution_front_web_chrome`. „Piše” opisuje što naredba mijenja. Stanje: 31. 12. 2026., sesija u oblaku.

| Umjesto | Naredba | Primjer izlaza | Piše? |
| --- | --- | --- | --- |
| nalaza koje bi tek pregled našao (prije predaje PR-a) | `node <.github>/scripts/prije-predaje.mjs --repo <klon>` | `PADA catalog coverage: …`, `ISHOD: PADA (1)` | ne |
| ručnog skupljanja uzroka iz presuda i CI-ja, i čitanja pouka prije kartice | `node scripts/pouke.mjs` ili `--podrucje editor` | `13× drugo-mjesto \| #4073 … \| PONOVLJENO BEZ ZAŠTITE` | ne |
| čitanja plana radi izbora zadataka | `node scripts/plan-zadaci.mjs --paketi E2,E3 --iduci 8 --repo <WEB>` | `E2 ED-POB-03 [dio] Brži odabir rečenice…` | ne |
| pretrage jednog zadatka u planu | `node scripts/plan-zadaci.mjs --id ED-POB-03 --repo <WEB>` | zadatak, `Napomena:`, `Dokaz: …:38` | ne |
| brojenja otvorenih zadataka | `node scripts/plan-zadaci.mjs --stanje --repo <WEB>` | `E1: 21` | ne |
| provjere postoji li kartica već (spojen PR, otvoren PR, grana) | `node scripts/red-gotovo.mjs --zauzeto TEH-54` | `otvoren PR srv#…`, `ZAUZETO`; izlaz 1 zauzeto, 0 slobodno | ne |
| ručnog označavanja gotovih kartica iz spojenih PR-ova | `node scripts/red-gotovo.mjs --repo <WEB>,<SRV> [--upisi --potvrdi ID,ID]` | `PRIJEDLOG`, `PROVJERI`, `DIO` uz PR i squash SHA; `KOD` kad je ID samo u nazivu datoteke ili kodu na mainu (ručna provjera, ne zatvara se); `--upisi` mijenja RED i FAZE | ne |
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
| ručnog vlaka PR-ova | `node scripts/vlak.mjs sastavi\|zatvori --repo <o/r> --pr <n,m> --mapa <klon>` (`zatvori` prima i granu `claude/vlak-*`) | nije pokretano | **da** |
| traženja odobrenih PR-ova za idući vlak | `node scripts/vlak-kandidati.mjs --vlak 3975` | `#3981 <glava> standard …`, na kraju `--pr 3981,3984` | ne |
| ručne lokalne probe vlaka (spoji odobrene, pokreni brze provjere, složi opis) | `node scripts/vlak-lokalno.mjs --pr <n,m> --mapa <klon>` | `#2: sukob u shared.txt` … `OPIS <putanja>` (iz testa; na stvarnim PR-ovima još nije pokretano) | samo lokalnu granu u klonu, ne šalje |
| ručne objave stanja plana | `node scripts/stanje-plana.mjs --objavi` | nije pokretano | **da, objavljuje** |
| ručne provjere jesu li „spremne” kartice već u mainu | `node scripts/razrada-spremne.mjs --repo <WEB>,<SRV>` | `TEH-43\tcommit 1\ttest 1\tkod 2` (kandidati, ne dokaz) | ne (bez `--bez-dohvata` radi `git fetch`) |
| čitanja CI loga | `node scripts/ci-uzrok.mjs --pr <n> [--repo <o/r>]` (ili `--run`, `--job`) | uzrok pada u nekoliko redaka (115.755 → 226 bajtova) | ne |
| čitanja cijelog diffa radi pregleda opsega | `node scripts/pr-sazetak.mjs <n> [--repo <o/r>] [--kartica "src/a/**"] [--diff <datoteka>]` | datoteke po području i popis kritičnih (17.023 → 3.932 bajta) | ne |
| otvaranja snimki jedne po jedne | `node scripts/snimke.mjs /ruta --baza <adresa> [--sirine 390,820,1440]` | jedna složena slika obiju tema | sliku |
| čitanja transkripata radi potrošnje | `node scripts/tokeni-izvjestaj.mjs [--dana 7] [--top 10]` | potrošnja po modelu, zadatku i sesiji | ne |
| traženja idućeg PR-a za pregled (recenzent sam, bez poruka) | `node scripts/red-pregleda.mjs --moj 20 --razina opus\|sonnet`; broj čekanja: `--stanje` | `…#4063 …`, `Glava …`, `Rizik critical · samo razlika od …`, datoteke | komentar rezervacija na #383 (`--stanje` ništa) |

## Ne radi u oblaku ili nije potvrđeno

Nemojte na ove naredbe računati bez nove provjere.

- `stanje-plana.mjs` (samo ispis) i `drift.mjs`: trebaju pristup svim repoima `ductura`; uz samo `.github` vraćaju HTTP 403 (`drift`: „nije čitljivo”).
- `a2tools.queue_plan --summary`: izlaz 2, `selection_error: Fix graph errors before selecting work.`
- `a2tools.path_check` i `a2tools.evidence`: provjeren je samo `--help` i testovi; trebaju privatne snimke stanja.
- `token-report.mjs` iz WEB-a: u ovoj sesiji u oblaku nalazi 0 transkripata.
- `plan-zadaci.mjs` bez `--repo` traži klonove uz `.github`; ako ih nema, ispisuje `UPOZORENJE` i ne računa spojene zadatke.
- Naredbe iz WEB-a koje navodi [zajednički nalog #383](https://github.com/ductura/.github/issues/383) (`e2e-povezano.mjs --popis`, `pnpm ci:quick`, `pnpm ci:local --changed`, `pnpm run mrtvi-kod`, `pnpm run tekst:lint`, `pnpm uzor:usporedi`) ovdje nisu pokretane.

Skripta ne zamjenjuje pregled kritičnog diffa: on se čita cijeli. `--spoji`, `straza` i `vlak` pokreće samo orkestrator.

## Planirano, nije izgrađeno

Preuzeto iz dosadašnjih planova skripti. Gradi se kad ručni posao postane vidljiv u `tokeni-izvjestaj`.

| Područje | Skripta: što radi → što dobiva model |
| --- | --- |
| Red i napredak | `red-parse.py`: red u JSON zadataka, broj po valu; `red-status.py`: spremno, blokirano, zatvoreno i razlog; `red-duplikati.py`: parovi preklapanja za ljudsku potvrdu; `red-dnevni.py`: popis po sesiji i modelu. Dio već rade `plan-zadaci` i `a2tools`. |
| PR i CI | `pr-ovisnosti.py`: server prije klijenta, ugovor, sukobi → predloženi val spajanja. |
| Staging i dokaz | `staging-sha.mjs`: SHA weba i servera, vrijeme, sklad ugovora; `dokaz-paket.py`: dokaz zadatka istim oblikom, s nedostacima; `e2e-izbor.mjs`: testovi prema promijenjenim datotekama, puni prolaz ostaje zasebna provjera. |
| Editor, Replay, evidencija | `replay-vjernost.py`: prolaz ili prva razlika; `log-rupe.py`: rupe, duplikati i redoslijed, bez zaključka o krivnji; `performanse.mjs`: medijan, P95, uređaj i verzija; `pristupacnost.mjs`: kritični axe nalazi (automatika nije cijela pristupačnost). |
| Citiranje i činjenice | `citatnice.py`: nedostaje, necitirano, kriv oblik; `referenca-dohvat.py`: Crossref, OpenAlex, Hrčak, povlačenje; `tablice-provjera.py`: zbrojevi, postoci, p vrijednosti; `tvrdnje-izvlacenje.py`: samo sporne tvrdnje za jak model. |
| Dokumenti, registar, mail | `dokumenti-indeks.py`, `poveznice-provjera.py`, `registar-usporedba.py` (osobni podaci ostaju lokalno), `mail-sažetak.py` (ništa ne šalje). |
| Kontekst i predmemorija | `kontekst-sazetak.py`: kartica s poveznicom na izvor; `predmemorija-dohvata.py`: predmemorija GitHub, Crossref i web dohvata s rokom. |

Provjera citata i činjenica radi dok student piše: deterministički dio javlja odmah uz odlomak, dohvat izvora ide u pozadini s predmemorijom, a jak model gleda samo spornu tvrdnju unutar AI razine kolegija. Pravila fakulteta primjenjuju se automatski i mogu se prilagoditi. Nalaz je tihi prijedlog, ne presuda, ne AI postotak i ne ocjena.

Planovi `plan-popis.mjs` i `plan-pokrivenost.mjs` pripadaju sesiji „15”.

## Odbačeno

| Što | Zašto |
| --- | --- |
| prijenos `evidence`, `merge-ready`, `pr-metrics` iz Ductusova `scripts/orchestrator/` | vezani uz Ductusova vrata spajanja |
| prijenos `failure-capsule` i `pr-brief` | preuzeta je samo ideja; `ci-uzrok` i `pr-sazetak` pisani su za ducturu |
| `tokeni-izvjestaj.py`, `ci-uzrok` i `pr-diff-sazetak` kao novi zasebni alati | izgrađeni kao `.mjs` u #390, #387 i #388 |
| `pr-stanje.mjs` i `mobilno-snimke.mjs` | posao rade `oblak-stanje` i `snimke` (širine 390, 820, 1440) |

Ductusov `pr-overlap.mjs` nije prenesen ni provjeren za ducturu; polazište je za `pr-ovisnosti`.

## Pravila za novu skriptu

Deterministički posao radi Node ili Python skripta bez modela; Haiku razvrstava, jak model samo odlučuje, planira i pregledava kritično. Skripta ima ulaz, kratak JSON ili Markdown izlaz, test na izmišljenim podacima, verziju i izvor podataka. Dugi log ostaje u datoteci. Kad podatak nije dostupan, to pošteno javlja. Ne ispisuje tajne. Sama ne spaja, ne šalje, ne briše i ne mijenja produkciju (postojeće skripte koje pišu označene su gore). Ne odlučuje o cijeni, pravu, ocjeni ni sumnji. Uštedu dokazuje mjerenjem (obrađeno prema poslanom modelu; inače NEIZMJERENO), s ciljem da model vidi najviše 10 % stavki.
