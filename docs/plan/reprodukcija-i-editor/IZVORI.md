# Što već imamo u Lekti i Katedri

Prije pisanja kartice pogledaj ima li je u tablici. Strojni oblik je [IZVORI.jsonl](IZVORI.jsonl). Kartica bez retka nema potvrđen pogodak, što ne znači da izvora sigurno nema.

## Revizije

- Lekta: `3baea761eca2462ff0eae7396a21e14a1768e9ef`, kopija u webu (`packages/lekta`, `LEKTA-PIN.json`). Putanje su unutar tog paketa. Logika provjere ostaje u Lekti i uzima se kroz paket.
- katedra-pkg: `27ce8df997cb7a42289079422b070c2bbf8e32de`. Skripte su u Pythonu, pa su samo uzor.
- Lekta master: `f9274d9132d63ef7d515f2ee11e05486a8252b1f`, novije od kopije u webu. Putanje `src/`, `data/` i `tests/` bez `packages/lekta`.
- katedra: `8a64b1590b2b0e470ef7ea9b4b49f84863569810`. Repozitorij nema datoteku licence.
- Web `94ad8a19b0c053d39622a20bcc9da1822248e8cc`, server `84b8f3124ab3f7116b3713bfa34a989dfad87de3`.

## Što nije pregledano

- Katedra: pregledani su samo kandidati za editor i Word u `lib/manuscript` i `app/pisi`; `lib/evidence`, `lib/academic`, `lib/language` i `lib/quality/rubric` nisu čitani.
- Novija Lekta: pregledane su nove datoteke u `import`, `docx`, `citations` i `declarations`; ostala područja nisu.
- Ništa iz tih repozitorija nije pokretano. Ovisnosti i licence biblioteka provjeriti prije prijenosa koda.

Stupac „U mainu” provjeren je samo za kartice s pogotkom, pretragom koda i bez pokretanja.

## Pogoci

| Kartica | Način | Izvor | U mainu | Što prilagoditi | Test istog ponašanja |
|---|---|---|---|---|---|
| ED-POB-169 | LEKTA-PAKET | Lekta: `src/mentor/comment-tasks.ts` | nema | Modul daje zadatke iz komentara; dodati čitanje comments.xml i mjesta pri uvozu. Nema odgovora ni stanja riješeno. | `tests/comment-tasks.test.ts` |
| ED-POB-168 | LEKTA-PAKET | Lekta: `src/analysis/source-overlap.ts`, `src/analysis/source-claim-check.ts` | nema | Ishod prikazati bez postotka i bez riječi plagijat, prepisano, kopirano; usporedba ostaje na uređaju. ED-NOV-05: izvor usporedbe je raniji vlastiti rad i vidi ga samo student. Uspoređuje tvrdnje (brojke) s tekstom izvora; izvore daje editor s uređaja. | `tests/source-overlap.test.ts`, `tests/source-overlap-stop-phrases.test.ts`, `tests/source-claim-check.test.ts` |
| ED-NOV-05 | LEKTA-PAKET | Lekta: `src/analysis/source-overlap.ts` | nema | Ishod prikazati bez postotka i bez riječi plagijat, prepisano, kopirano; usporedba ostaje na uređaju. ED-NOV-05: izvor usporedbe je raniji vlastiti rad i vidi ga samo student. | `tests/source-overlap.test.ts`, `tests/source-overlap-stop-phrases.test.ts` |
| ED-POB-173 | LEKTA-PAKET | Lekta: `src/audits/summary-figures.ts` | nema | Pokriva samo brojke sažetka koje nisu u tijelu; uzorak, metoda i nazivi ostaju za napisati. Modul nema test. | nema |
| ED-POB-43 | LEKTA-PAKET | Lekta: `src/analysis/caption-lists.ts`, `src/repair/element-caption-list.ts` | djelomično | Već postoji popis slika i tablica i odbijanje prevelike tablice (SheetToc.tsx); ostaju kratki natpis i prijedlog podjele. Radi nad OOXML-om i pretvara samo natpise numerirane 1..n u SEQ; kratki naslov i granicu 3000 ćelija ne pokriva. | `src/repair/element-caption-list.test.ts`, `tests/gate-mutations-popis-natpisa.test.ts` |
| ED-POB-129-SRV | SAMO UZOR | Lekta: `src/repair/element-caption-list.ts` | nema | Uzor za polja popisa u Wordu; ODT ne pokriva. | `src/repair/element-caption-list.test.ts` |
| TEH-147 | LEKTA-PAKET | Lekta: `src/repair/submission-metadata-fixer.ts` | djelomično | Danas upisuje potvrđen naslov i autora u docProps/core.xml; brisanje ostalih osobnih polja (i u PDF-u) dodaje se u Lekti, ne prepisivanjem ovdje. | `src/repair/submission-metadata-fixer.test.ts` |
| ED-POB-34 | LEKTA-PAKET | Lekta: `src/citations/import-references.ts` | nema | Iskoristivo je samo preslikavanje CSL-JSON u referencu; čitanje Zotero/Mendeley polja iz .docx mora se napisati. | `tests/import-references.test.ts`, `tests/citation-tools-findings.test.ts`, `ductura/codex-nalazi.test.ts` |
| OC-350 | LEKTA-PAKET | Lekta: `src/analysis/link-doi-structure.ts`, `src/citations/verify-existence.ts` | djelomično | Već postoji provjera postojanja preko Crossrefa; verify-existence već imamo, ostaju provjere poveznica. Modul prepoznaje i sređuje poveznice; mrežnu provjeru mrtve poveznice radi poslužitelj uz SSRF zaštitu. | `src/analysis/link-doi-structure.test.ts`, `tests/l2-link-doi.test.ts`, `tests/verify-existence.test.ts` |
| ED-POB-170 | LEKTA-PAKET | Lekta: `src/citations/verify-existence.ts` | djelomično | Pokriva samo Crossref; Hrčak i Dabar treba napisati. | `tests/corpus-verify.test.ts`, `ductura/codex-nalazi.test.ts` |
| TEH-249 | LEKTA-PAKET | Lekta: `src/citations/verify-existence.ts`, `src/citations/verify-badges.ts` | djelomično | Povlačenje i izražena zabrinutost već postoje i prikazuju se u popisu literature studenta (web: host/editor/bibliography/existence). Ostaju ispravak, preprint i datum provjere. Opis karte da nijedan zaslon to ne koristi više ne vrijedi. | `tests/t98-retraction-golden.test.ts`, `tests/l2-citations-ispravci.test.ts` |
| ED-POB-107 | LEKTA-PAKET | Lekta: `src/citations/faculty-styles.ts` | djelomično | Modul već koristi brzi navod (web: host/editor/quick-citation). Isti popis stilova ponuditi za navod u tekstu, fusnotu i popis. Test modula nije nađen. | nema |
| ED-NOV-03 | LEKTA-PAKET | Lekta: `src/tools/counter.ts` | djelomično | Daje znakove, kartice i vrijeme čitanja; autorski arak i pravilo po profilu treba dodati. | `tests/counter.test.ts` |
| ED-POB-48 | SAMO UZOR | Lekta: `src/repair/manual-toc.ts`, `src/analysis/toc-field-entries.ts` | djelomično | Već postoji sadržaj sa stranicama i preskakanje nekih naziva (chapters.ts, isUnnumberedSection); ostaje izbor po poglavlju. Radi nad OOXML-om postojećeg sadržaja; izbor bez broja po poglavlju mora ući u model editora. | `src/repair/manual-toc.test.ts` |
| ED-POB-139 | SAMO UZOR | katedra-pkg: `rad-audit/scripts/check_tablice.py` | djelomično | Motor formula već postoji za listove; ostaje ga koristiti u tablicama dokumenta. Provjerava zbrojeve u gotovom .docx; uzor za test računa, ne za žive formule. Skripta nema test, a repozitorij nema datoteku licence. | nema |
| ED-POB-119 | SAMO UZOR | katedra-pkg: `rad-docx/scripts/prikazi.py` | djelomično | Uzor za keepNext i cantSplit u izvozu (natpis, prikaz i izvor zajedno). Skripta nema test, a repozitorij nema datoteku licence. | nema |
| ED-POB-51 | SAMO UZOR | katedra: `lib/manuscript/consistency.ts` | djelomično | abbreviationReport nalazi uporabu prije uvođenja i bez punog naziva uz negativne kontrole; web prepoznaje samo kraticu iz zagrade. Izvoz popisa ne pokriva. | `lib/manuscript/consistency.test.ts` |
| ED-POB-73 | SAMO UZOR | katedra: `lib/manuscript/word-return.ts` | djelomično | Već postoji prijedlog zamjene u kartici; ostaju primjena u tekstu, umetanje, više odlomaka i Word. Pokriva samo povratak iz Worda: razlike po odlomku i prihvaćanje odabranih, bez prepisivanja odlomka promijenjenog u međuvremenu. Vezano uz Katedrin model rukopisa. | `lib/manuscript/word-return.test.ts` |
| ED-POB-54 | SAMO UZOR | katedra: `lib/manuscript/version-diff.ts` | djelomično | Uspoređuje bilo koje dvije verzije po odlomcima; premještanje vidi kao brisanje i dodavanje. Bilješku uz verziju ne pokriva. | `lib/manuscript/version-diff.test.ts` |
| ED-POB-62 | SAMO UZOR | katedra: `lib/manuscript/docx-import.ts` | djelomično | Uvozi tablice i fusnote u Katedrin model; slike i formule provjeriti zasebno, a potvrda uvoza mora pisati u zapis v5. | `lib/manuscript/docx-import.test.ts` |
| OC-343 | PRENESI | katedra: `lib/manuscript/figures.ts` | djelomično | Zatvoreni popis prava uporabe (FIGURE_LICENSES) i provjera da slika ima pravo uporabe; upozorenje spojiti na postojeću provjeru izvora slike, bez blokade predaje. | `lib/manuscript/figures.test.ts` |
| TEH-164 | PRENESI | katedra: `lib/manuscript/figures.ts` | djelomično | Popis prava uporabe za sliku; autor, rok uporabe, nacrti i podaci dodaju se. | `lib/manuscript/figures.test.ts` |
| TEH-250 | SAMO UZOR | katedra: `lib/manuscript/figures.ts` | nema | Licencija uz sliku i njezina izmjena u tekstu; upozorenja za ND i SA te sastavljanje potpisa treba napisati. | `lib/manuscript/figures.test.ts` |
| ED-POB-137 | SAMO UZOR | katedra: `lib/manuscript/paginate.ts`, `lib/manuscript/docx-document.ts` | djelomično | Listanje dodaje visinu ponovljenog zaglavlja (repeatHeader), a test listanja to ne provjerava. Oznaku nastavka i bilješke tablice treba napisati. | nema |
| ED-POB-144 | SAMO UZOR | katedra: `lib/manuscript/diagrams.ts` | djelomično | Dijagram iz podataka s determinističkim SVG-om i PNG-om u Wordu; slobodne oblike i povezane strelice ne pokriva. | `lib/manuscript/diagrams.test.ts` |
| FAK-22 | LEKTA-PAKET | Lekta: `src/declarations/declaration-loader.ts`, `src/declarations/declaration-schema.ts`, `data/declarations/declarations.json` | djelomično | Predlošci izjave po sastavnici i vrsti rada s oznakom podrijetla; nijedan još nema status verified. Nije u kopiji u webu, pa treba proširiti paket. | `tests/declaration-loader.test.ts` |
| FAK-22-SRV | LEKTA-PAKET | Lekta: `src/declarations/declaration-loader.ts`, `src/declarations/declaration-schema.ts`, `data/declarations/declarations.json` | djelomično | Predlošci izjave po sastavnici i vrsti rada s oznakom podrijetla; nijedan još nema status verified. Nije u kopiji u webu, pa treba proširiti paket. | `tests/declaration-loader.test.ts` |
| FAK-24-SRV | SAMO UZOR | Lekta: `src/docx/docx-writer.ts` | djelomično | Poslužiteljski izvoz već slaže naslovnicu u DOCX i ODT (server/downloads/export/README.md); iz statementDoc uzeti samo raspored lista s izjavom. Polje sadržaja i PDF ne pokriva. | `tests/docx-writer.test.ts` |
| EF-253 | LEKTA-PAKET | Lekta: `src/import/pdf/nemjerljivo.ts` | djelomično | Web u pretpregledu PDF-a već kaže da je tekst rekonstrukcija; u izvještaju to nije potvrđeno. Modul popisuje provjere koje iz PDF-a nemaju smisla. | `tests/pdf-uvoz.test.ts` |

## Što bi Lekti i Katedri trebalo od nas

- Lekta: brisanje ostalih osobnih metapodataka (TEH-147), test za `audits/summary-figures` (ED-POB-173), autorski arak (ED-NOV-03). U Lektu se iz ovog zadatka ništa ne piše.
- Katedra i katedra-pkg: datoteka licence prije ikakvog prijenosa koda.
