# Što već imamo u Lekti i Katedri

Prije pisanja kartice pogledaj ima li je u tablici. Strojni oblik je [IZVORI.jsonl](IZVORI.jsonl). Kartica bez retka nema potvrđen pogodak, što ne znači da izvora sigurno nema.

## Revizije

- Lekta: `3baea761eca2462ff0eae7396a21e14a1768e9ef`, kopija u webu (`packages/lekta`, `LEKTA-PIN.json`). Putanje su unutar tog paketa. Logika provjere ostaje u Lekti i uzima se kroz paket.
- katedra-pkg: `27ce8df997cb7a42289079422b070c2bbf8e32de`. Skripte su u Pythonu, pa su samo uzor.
- Web `94ad8a19b0c053d39622a20bcc9da1822248e8cc`, server `84b8f3124ab3f7116b3713bfa34a989dfad87de3`.

## Što nije pregledano

Repozitoriji Lekta (master) i katedra (aplikacija) nisu bili dostupni ovoj sesiji, jer pravilo dopuštenja nije pustilo njihovo dodavanje. Zato nisu pregledani Lektin kod noviji od gornjeg pina ni Katedrini `app/pisi` i `lib/*`. Editor i reprodukcija iz Katedre stoga ovdje nemaju nijedan pogodak.

Stupac „U mainu” provjeren je samo za kartice s pogotkom, pretragom koda i bez pokretanja.

## Pogoci

| Kartica | Način | Izvor | U mainu | Što prilagoditi | Test istog ponašanja |
|---|---|---|---|---|---|
| ED-POB-169 | LEKTA-PAKET | Lekta: `src/mentor/comment-tasks.ts` | nema | Modul daje zadatke iz komentara; dodati čitanje comments.xml i mjesta pri uvozu. Nema odgovora ni stanja riješeno. | `tests/comment-tasks.test.ts` |
| ED-POB-168 | LEKTA-PAKET | Lekta: `src/analysis/source-overlap.ts`, `src/analysis/source-claim-check.ts` | nema | Ishod prikazati bez postotka i bez riječi plagijat, prepisano, kopirano; usporedba ostaje na uređaju. ED-NOV-05: izvor usporedbe je raniji vlastiti rad i vidi ga samo student. Uspoređuje tvrdnje (brojke) s tekstom izvora; izvore daje editor s uređaja. | `tests/source-overlap.test.ts`, `tests/source-overlap-stop-phrases.test.ts`, `tests/source-claim-check.test.ts` |
| ED-NOV-05 | LEKTA-PAKET | Lekta: `src/analysis/source-overlap.ts` | nema | Ishod prikazati bez postotka i bez riječi plagijat, prepisano, kopirano; usporedba ostaje na uređaju. ED-NOV-05: izvor usporedbe je raniji vlastiti rad i vidi ga samo student. | `tests/source-overlap.test.ts`, `tests/source-overlap-stop-phrases.test.ts` |
| ED-POB-173 | LEKTA-PAKET | Lekta: `src/audits/summary-figures.ts` | nema | Pokriva samo brojke sažetka koje nisu u tijelu; uzorak, metoda i nazivi ostaju za napisati. Modul nema test. | nema |
| ED-POB-43 | LEKTA-PAKET | Lekta: `src/analysis/caption-lists.ts`, `src/repair/element-caption-list.ts` | nema | Radi nad OOXML-om i pretvara samo natpise numerirane 1..n u SEQ; kratki naslov i granicu 3000 ćelija ne pokriva. | `src/repair/element-caption-list.test.ts`, `tests/gate-mutations-popis-natpisa.test.ts` |
| ED-POB-129-SRV | SAMO UZOR | Lekta: `src/repair/element-caption-list.ts` | nema | Uzor za polja popisa u Wordu; ODT ne pokriva. | `src/repair/element-caption-list.test.ts` |
| TEH-147 | LEKTA-PAKET | Lekta: `src/repair/submission-metadata-fixer.ts` | djelomično | Danas upisuje potvrđen naslov i autora u docProps/core.xml; brisanje ostalih osobnih polja (i u PDF-u) dodaje se u Lekti, ne prepisivanjem ovdje. | `src/repair/submission-metadata-fixer.test.ts` |
| ED-POB-34 | LEKTA-PAKET | Lekta: `src/citations/import-references.ts` | nema | Iskoristivo je samo preslikavanje CSL-JSON u referencu; čitanje Zotero/Mendeley polja iz .docx mora se napisati. | `tests/citation-tools-findings.test.ts`, `ductura/codex-nalazi.test.ts` |
| OC-350 | LEKTA-PAKET | Lekta: `src/analysis/link-doi-structure.ts`, `src/citations/verify-existence.ts` | nema | Modul prepoznaje i sređuje poveznice; mrežnu provjeru mrtve poveznice radi poslužitelj uz SSRF zaštitu. | `src/analysis/link-doi-structure.test.ts`, `tests/l2-link-doi.test.ts` |
| ED-POB-170 | LEKTA-PAKET | Lekta: `src/citations/verify-existence.ts` | djelomično | Pokriva samo Crossref; Hrčak i Dabar treba napisati. | `tests/corpus-verify.test.ts`, `ductura/codex-nalazi.test.ts` |
| TEH-249 | LEKTA-PAKET | Lekta: `src/citations/verify-existence.ts`, `src/citations/verify-badges.ts` | djelomično | Povlačenje i izražena zabrinutost već postoje i prikazuju se u popisu literature studenta (web: host/editor/bibliography/existence). Ostaju ispravak, preprint i datum provjere. Opis karte da nijedan zaslon to ne koristi više ne vrijedi. | `tests/t98-retraction-golden.test.ts`, `tests/l2-citations-ispravci.test.ts` |
| ED-POB-108 | LEKTA-PAKET | Lekta: `src/repair/bibliography-order.ts` | nema | Ima hrvatsku abecedu nad uzastopnim unosima; skupine i čestice prezimena nema. | `src/repair/bibliography-order.test.ts` |
| ED-POB-107 | LEKTA-PAKET | Lekta: `src/citations/faculty-styles.ts` | djelomično | Modul već koristi brzi navod (web: host/editor/quick-citation). Isti popis stilova ponuditi za navod u tekstu, fusnotu i popis. Test modula nije nađen. | nema |
| ED-NOV-03 | LEKTA-PAKET | Lekta: `src/tools/counter.ts` | djelomično | Daje znakove, kartice i vrijeme čitanja; autorski arak i pravilo po profilu treba dodati. | `tests/counter.test.ts` |
| ED-POB-48 | SAMO UZOR | Lekta: `src/repair/manual-toc.ts`, `src/analysis/toc-field-entries.ts` | nema | Radi nad OOXML-om postojećeg sadržaja; izbor bez broja po poglavlju mora ući u model editora. | `src/repair/manual-toc.test.ts` |
| ED-POB-139 | SAMO UZOR | katedra-pkg: `rad-audit/scripts/check_tablice.py` | nema | Provjerava zbrojeve u gotovom .docx; uzor za test računa, ne za žive formule. Skripta nema test, a repozitorij nema datoteku licence. | nema |
| ED-POB-119 | SAMO UZOR | katedra-pkg: `rad-docx/scripts/prikazi.py` | djelomično | Uzor za keepNext i cantSplit u izvozu (natpis, prikaz i izvor zajedno). Skripta nema test, a repozitorij nema datoteku licence. | nema |

## Što bi Lekti i Katedri trebalo od nas

- Lekta: brisanje ostalih osobnih metapodataka (TEH-147), test za `audits/summary-figures` (ED-POB-173), autorski arak (ED-NOV-03). U Lektu se iz ovog zadatka ništa ne piše.
- katedra-pkg: datoteka licence prije ikakvog prijenosa koda.
