# Brief: Lekta kao motor, Ductura kao kuća

19. 12. 2026. · Daniel Rišavi

Izvornik: [Claude Doc](https://claude.ai/artifact/LocUUUVBmBXd4cCP6jFpTW) · pregled na ploči: [Lekta i Ductura: jedan motor](https://claude.ai/artifact/NXkiwL5jRcavGCXEmBWraq)

## Svrha i izmjereno stanje

Cilj: Lekta postaje jedini izvor logike provjere radova, a Ductura je ugrađuje bez prepisivanja. Svaka provjera, pravilo i popravak pišu se jednom, u Lekti.

Stanje 19. 12. 2026. (izmjereno u repoima):

| Što | Stanje |
| --- | --- |
| Lekta repo | v2.2.2, 2282 commita, zadnji commit 13. 12.; 116 migracija, 27 Edge funkcija |
| lekta.hr | živa, besplatna beta, .docx bez računa, pravne stranice postoje, cjenik bez cijena |
| Lekta `docs/` | zastarjeli (NASTAVAK iz kolovoza, OTVORENI_NALAZI iz rujna) |
| Supabase staging | pauziran od 16. 11. |
| `packages/lekta` u Institution_front_web_chrome | 218 Lektinih datoteka, pin `272ea0f` (9. 12.), 57 commita iza Lekte, `PRILAGODBE.patch` 621 redak |
| Stvarna upotreba paketa u aplikaciji | 3 mjesta: pravopis (`@ductura/lekta/spell`) i 3 funkcije analize samo kao referenca u `identity.test.ts` |
| Vlastita jezgra u editoru | `packages/app/src/host/editor/lekta-core` (naslovi, obvezni dijelovi, opseg, sadržaj, elementi, dosljednost) i `format-check` |
| Paketi pravila na Institution_serveru | 485 JSON paketa iz `scripts/lekta-izvadak.ts`, zadnji 11. 12. |
| Paralelne implementacije | naslovnica, izjava, otisci (hashevi) u Ducturi; Lekta ima `title-pages`, `declarations`, `fingerprint` |
| Dvije liste zahtjeva fakulteta | Lekta `faculty-request` i Ductura `lekta-faculty-requests` |

Nije provjereno: privatni repo `ductura/Ductura-plagijat` (moguće preklapanje s Lektinim `source-check` i `integrity-check`).

## Pravila za orkestratora i sesije

1. Lekta je uzvodno: logika provjere mijenja se samo u Lekta repou, po Lektinim pravilima (`lekta-protokol`, CLAUDE.md, gateovi). Ductus orkestrator ne dodjeljuje Lekta pisce (D-224); L-zadatke vodi Lekta sesija uz Linear tiket povezan s D-zadatkom.
2. Ductura je nizvodno: ne piše vlastitu verziju provjere koja postoji u Lekti. Ako Lekti nešto fali, otvara se L-zadatak, ne zaobilazni kod.
3. Privatnost ostaje: Lektina analiza i dalje radi lokalno u pregledniku, a mrežni pozivi idu kroz injektiran adapter (Crossref, korpus, analitika).
4. Jednakost se dokazuje testom: isti ulaz daje isti nalaz u Lekti i Ducturi (`jednakost.test.ts`, `identity.test.ts` ostaju dok se ne zamijene zajedničkim testom).
5. Isporuka kroz GitHub PR-ove (dizajn u `docs/design/ductura`, kod s `Task: DAN-xxx`); odluke iz chata zapisuje orkestrator na #2012.
6. Nijedan zadatak ne mijenja bodovanje profila ni sadržaj pravila; to su odluke vlasnika.

## Zadaci u Lekta repou (L1 do L10)

### L1. Zajednička jezgra `packages/core`

- **Cilj:** provjere rade nad modelom dokumenta neovisnim o Wordu. Lekta: .docx → model → provjere. Ductura: editor → model → iste provjere.
- **Polazište:** `CoreDoc`, `CoreRules`, `CoreFinding` iz Ducturina `lekta-core/types.ts` prenijeti u Lektu kao javni ugovor.
- **Prvi opseg:** `heading-structure`, `required-sections-structure`, `field-integrity` (TOC), opseg, elementi, dosljednost: točno ono što je Ductura prepisala.
- **Gotovo kad:** Lektini postojeći testovi i golden snimke prolaze bez promjene nalaza; paket se gradi bez Supabasea, workera i DOM-a.

### L2. Mrežni pozivi kao ulaz u API

- **Cilj:** `verify-existence`, `bibliography-enrichment`, `tool-analytics`, `spellcheck-runner`, `config/deployment` primaju funkciju dohvata ili pogon izvana umjesto zakrpe.
- **Uz to:** prenijeti u Lektu ispravke iz Codex pregleda koji su sad samo u Ducturinoj zakrpi (`ductura/codex-nalazi.test.ts`, vlak #1973, #1980, #1981, #1985, #1988) i dopune rječnika `hr-dopune`.
- **Gotovo kad:** `PRILAGODBE.patch` u Ducturi pada na nulu ili samo na `config/deployment` zamjenu.

### L3. Paket pravila s verzijom

- **Cilj:** Lekta CI generira i objavljuje paket pravila po profilu (po uzoru na `katedra-pack`), s verzijom i SHA-256 izvora, umjesto da ga Institution_server vadi iz Lektina repoa.
- **Uključiti:** status pravila (verified/unverified), citatni stil, predloške naslovnice i izjave.
- **Gotovo kad:** isti JSON kao danas u `server/domain/lekta/paketi/` (485 datoteka), plus test zanošenja u Lekti.

### L4. Oznake izdanja i čist `docs/`

- Semver tag na svaki zeleni main koji mijenja jezgru ili pakete pravila.
- Generirani `docs/STANJE.md` (broj profila, provjera, fixera, zadnji gate); zastarjele primopredaje u `docs/arhiva/`.

### L5 do L10. Bolje provjere za editor (dopuna 23. 12. 2026.)

Nalazi proba i razlozi su u `editor-istrazivanje/J-lekta-u-editoru.md`. Vode se u Lekta sesiji (pravilo 1). Nijedan ne mijenja bodovanje ni sadržaj pravila fakulteta (pravilo 6). Svi testovi koriste samo izmišljene rečenice.

| ID | Zadatak | Gotovo kad | Ductura preuzima u |
| --- | --- | --- | --- |
| L5 | Ogledni skup za jezik: za svako pravilo ispravne i pogrešne rečenice, s mjerom propuštenog i lažnog | skup radi u CI-ju; uz svako pravilo piše rezultat; predloženi prag za podcrtavanje je najviše 2 lažna nalaza na 100 ispravnih rečenica | ED-POB-164 |
| L6 | Nova pravila u `grammar-hr`: kondicional kad pisac govori o sebi, sročnost zbirnih imenica (djeca, braća), „zbog toga jer”, s/sa, zarez ispred „i” u nabrajanju, veći popis anglizama | svako novo pravilo prolazi prag iz L5; dvojbeni slučajevi se ne prijavljuju | ED-POB-164 |
| L7 | `numeric-consistency` za sve struke: ispitanici, ankete, udjeli, zbrojevi i godine, ne samo mjere iz tehnike | nalazi 120 i 95 ispitanika; ne javlja podskup („od 120 ispitanika 95 je žena”) | ED-POB-165 |
| L8 | Svaki nalaz nosi svoje odlomke (`paragraphIndex`) kad ih provjera zna | nalazi bez mjesta su samo oni koji vrijede za cijeli rad | ED-POB-166 |
| L9 | `register` kao jedini popis stila: spojiti izraze iz editora; pravilo o prvom licu čita profil fakulteta | editor nema vlastiti popis izraza | ED-POB-167 |
| L10 | Provjere cjeline rada nad modelom iz L1: najave u uvodu, sažetak prema tekstu, novo u zaključku, tablica bez objašnjenja, ravnoteža izvora, lice i vrijeme | svaka provjera ima ogledni skup i može se isključiti | ED-POB-172 do 176 i 180 |

Redoslijed: L5 prije L6. L10 čeka L1.

## Zadaci u Ductura repoima (D0 do D5)

### D0. Lektina puna provjera nad izvezenim .docx-om (najviši prioritet)

- **Cilj:** sve Lektine provjere (71) u Ducturi gotovo bez novog koda. Editor već izvozi .docx (`src/components/editor/print-export/docx-download`); taj .docx se u pregledniku, bez slanja na poslužitelj, provlači kroz `analyze-docx` iz `packages/lekta` s profilom iz rada (`student.assignment-format-rules.get`).
- **Novi kod samo za:** izvoz u memoriju umjesto preuzimanja; povezivanje nalaza s odlomkom u editoru (redni broj odlomka ili tekst odlomka iz izvoza); prikaz nalaza u desnom panelu (Provjera, Probna predaja).
- **Kada se pokreće:** na klik ("Provjeri rad", Probna predaja), ne na svaki pritisak tipke. Provjere uživo i dalje čekaju L1.
- **Gotovo kad:** isti testni rad daje iste nalaze u Lekti (učitan .docx) i u Ducturi (izvezen .docx); svaki nalaz koji ima odlomak vodi na njega u editoru; nalazi bez odlomka (margine, stilovi, polja) prikazuju se kao nalazi cijelog rada.
- **Ne ulazi:** Lektin popravak (repair) nad radom u editoru; editor ostaje izvor istine.
- **Posljedica:** D2 i dio D4 postaju manje hitni, jer provjera na klik već dolazi iz Lekte.

### D1. Automatski sinkron pina (Institution_front_web_chrome)

- GitHub Action na svaki novi Lektin tag (ili tjedno) pokreće `node scripts/lekta-sinkron.mjs --sha <tag> --primijeni` i otvara PR.
- PR prolazi `pin.test.ts`, `uvozi.test.ts`, `jednakost.test.ts` i čuvar `no-direct-api` (iznimke vezane na SHA-256 ponovno potvrđuje pregled).
- Može odmah, prije L1: odmah smanjuje zaostatak od 57 commita.

### D2. Editor na Lektinu jezgru (nakon L1)

- `lekta-core/from-editor.ts` ostaje kao jedini Ducturin dio: pretvara dokument editora u `CoreDoc`.
- Ostatak `lekta-core/*` i preklapanja u `format-check` brišu se; provjere se uvoze iz `@lekta/core`.
- `identity.test.ts` zamjenjuje zajednički test jednakosti.

### D3. Paketi pravila iz Lektina izdanja (nakon L3, Institution_server)

- `scripts/lekta-izvadak.ts` mijenja se u preuzimanje objavljenog paketa po verziji; `catalog.ts` i `LEKTA_CATALOG_SKIPPED` ostaju.

### D4. Uzeti gotovo umjesto gradnje

| Ductura potreba | Lektin modul |
| --- | --- |
| Naslovnica po fakultetu | `src/title-pages` |
| Izjava o izvornosti | `src/declarations` |
| Provjera citata i literature, citatni stilovi | `src/citations`, `data/tools/citation-specs/verified` |
| Uvoz rada vjeran izvorniku | `src/docx/parser`, `src/repair` |
| Probna predaja (`submission-rehearsal`) | `src/preflight`, `src/submission` |
| Otisci uvezenog rada | `src/fingerprint` |
| Mentorovi komentari kao zadaci | `src/mentor/comment-tasks` |
| Provjera izvora (Zapis nastanka rada) | `source-check`, `integrity-check` |

Za svaki redak: prvo popis razlika između Ducturine i Lektine verzije, pa odluka što se prenosi u Lektu, a tek onda zamjena.

### D5. Jedna lista zahtjeva fakulteta

- Ducturin `lekta-faculty-requests` i Lektin `faculty-request` pišu u isti izvor (ili jedan zrcali drugi), da se pokrivenost profila planira s jednog popisa.

## Editor bolji od Worda i aplikacija (D6 do D12, A1 do A3)

Cilj: editor koji za hrvatski akademski rad radi ono što Word i LibreOffice ne rade, uz Lektin kod i podatke gdje već postoje. Poredano po vrijednosti; svaki zadatak počinje popisom što Lekta već ima, a novi kod piše se samo za ono čega nema.

Već stiže s D0 (na klik, bez novog koda za provjere): hrvatska gramatika (`audits/grammar-hr`), dosljednost brojeva (`audits/numeric-consistency`), poveznice i DOI (`link-check`). Uživo tek nakon L1.

| Red | Zadatak | Što student dobije | Iz Lekte |
| --- | --- | --- | --- |
| 1 | D7 Citat iz jednog unosa | DOI, ISBN ili poveznica na Hrčak ili CROSBI daje gotov zapis u stilu fakulteta | `src/citations` (domaći korpus, `bibliography-enrichment`), `citation-specs/verified` |
| 2 | D10 Predaja jednim klikom | naslovnica i izjava po fakultetu, D0 provjera, PDF spreman za repozitorij i .docx | `title-pages`, `declarations`, `pdf/pdf-preflight`, `preflight` |
| 3 | D8 Uvoz koji se sam namjesti | fakultet, studij i vrsta rada prepoznaju se iz .docx-a; "Popravi sve" za uvezeni rad | `corpus/detect-profile`, `corpus/detect-unit`, `programs`, `repair` (16 vrsta) |
| 4 | D6 Hrvatska tipografija uživo | navodnici „ ”, crtice, tvrdi razmak (str. 12, čl. 5, 10 %), rastavljanje riječi na hrvatskom | `repair/croatian-typography-fixer`, `tools/typo-lint` |
| 5 | D9 Stranice kako će se ispisati | pregled po stranicama po pravilima fakulteta, broj stranica po normi, kartice od 1800 znakova | `preview/render-facsimile`, `scoring/lines-per-page`, `tools/counter` |
| 6 | D11 Pravni radovi | "NN 123/23" postaje ispravan navod i fusnota po pravilima pravnih fakulteta | `citations/legal-citation`, `repair/legal-footnote-repair-fixer` |
| 7 | D12 Obrana | kartice s pitanjima i ključnim brojkama iz rada, spojeno s postojećim dijelom za obranu | brojke iz `numeric-consistency`; ostalo Ductura |

Aplikacija:

- **A1. Fakultet potvrđuje svoja pravila** u administraciji Ducture; potvrda ide u Lektin registar provjera (`src/verification`), pa pravilo iz preporuke postaje potvrđeno pravilo.
- **A2. Jedan sustav rokova:** Lektini podsjetnici (`send-reminders`, `submission/deadline-registry`) i Ducturini ispitni rokovi (`rokovi:skupi`) spajaju se u jedan izvor.
- **A3. Anonimna statistika za fakultet:** najčešći nalazi po studiju i godini (`corpus/defect-catalog`), samo zbirno; prije toga DPIA (`docs/plan/DPIA-OBRADE.md`).

Dodatno, po vrijednosti odmah iza D7:

- **A4. Izmišljeni izvori:** `citations/verify-existence` (već u paketu, kroz Ductura API) označava citat koji ne postoji u Crossrefu; vidi ga student prije predaje i mentor u pogledu s provjerama.
- **A5. Lektini nalazi u mentorskom pogledu:** nalazi iz D0 ulaze u mentorov pogled s provjerama (rad lijevo, provjere desno), da mentor čita sadržaj, a ne lovi margine i citate.
- **A6. Lekta kao plaćeni popravak za studente izvan Ducture:** prihod i podaci o tome koji fakulteti najviše trebaju Ducturu, kao popis prvih kandidata za ugovor.

Otvoreno: izravna predaja u repozitorij Dabar uz D10 (treba provjeriti postoji li sučelje za predaju i tko ga odobrava).

## Samostalni editor: online i desktop za studente (E1 do E8, N1 do N10)

Cilj: isti editor kao proizvod koji student koristi sam, online bez fakulteta ili kao lokalnu desktop aplikaciju, a da prodaja ustanovama ostane jaka. Izvor: tri neovisna pregleda koda editora i planova 19. 12. 2026. (iz čitanja koda, bez pokretanja testova).

Stanje: editor je zreo kao dio platforme (spremanje prvo na uređaj u IndexedDB, rad bez mreže, dugi radovi, fusnote, sadržaj, formule, tablice i sheet, čitač PDF-a, bilježnica izvora, BibTeX/RIS, pravopis, čitanje naglas, mentorski komentari, povijest verzija). Za samostalni proizvod nedostaje:

| Rupa | Dokaz u kodu |
| --- | --- |
| Izvoz .docx i PDF ide preko poslužitelja | `src/client/work-export.ts`, `packages/app/src/host/editor/export/pdf.ts`; lokalno samo .txt, LaTeX i ispis |
| Nema rada bez prijave (osim demoa) | `src/components/editor/LocalDocument.tsx` vezan uz prijavu, odjavu i `session-marks`; odjava briše dnevnik bez izvoza |
| Nema statičkog builda | `packages/app/next.config.ts`, samo `next start` |
| Desktop repoi samo učitavaju ductura.org | `Desktop_windows`, `Desktop_macos` (bez lokalnih datoteka, ažuriranja i potpisa) |
| Plan studentskog editora nije krenuo | `EDITOR-STUDENT-PLAN.md`, 11 zadataka ED-STUD bez traga u kodu; nema visokog kontrasta |

### Arhitektura: jedan editor, tri ljuske

Ljuske: Ustanova (današnja aplikacija), Online za studente (posebna domena, vlastiti CSP i kolačići), Desktop (Tauri s istim statički izvezenim kodom). Editor sve vanjsko dobiva kroz priključke, a čuvar `no-direct-api` ostaje:

| Priključak | Ustanova | Samostalno i desktop |
| --- | --- | --- |
| Spremanje | lokalni dnevnik i evidencija na poslužitelju | lokalni dnevnik i datoteka na disku |
| Pravila | `student.assignment-format-rules.get` | Lektin paket pravila iz datoteke (L3) |
| Provjere | Lekta (D0) | Lekta (D0), bez mreže |
| Izvori | Ductura API | Crossref i Hrčak izravno, uz privolu |
| AI | ustanova (`student.assistant-request.post`) | vlastiti ključ, poziv izravno pružatelju |
| Prijava | AAI | nijedna (lokalni profil) |

Samo ustanovi ostaju: AAI, mentor i mentorski dnevnik, Zapis nastanka rada i evidencija, predaja s potvrdom, potvrđena pravila ustanove, statistika i nastavnički pogled. Student sam dobiva: pisanje, Lektine provjere, vlastiti AI, uvoz i izvoz .docx. Prijelaz na ustanovu ide uvozom rada (`work.imports.*` već postoji).

### Zadaci (E1 do E8), redom

1. **E1 Lokalni izvoz .docx i PDF** u pregledniku, bez poslužitelja (Lektin `src/docx` i `title-pages` za naslovnicu po fakultetu). Rupa broj 1. Lab-editor.
2. **E2 = D0** Lektina puna provjera nad izvezenim .docx-om. Lab-editor.
3. **E3 Plan studentskog editora** (ED-STUD iz `EDITOR-STUDENT-PLAN.md`: list na 1440 do 1050 px, prelom na mobitelu, manje kontrola, zadnje mjesto pisanja) uz visoki kontrast i imenovane kontrole. Lab-editor (izgled), uz Design Studio gdje dira `packages/ui`.
4. **E4 Priključci** (tablica gore): `format-rules-port.ts`, `assistant-chat.ts`, `evidence-session-deps.ts` na priključke; za ustanovu se ništa ne mijenja. Lab-editor, uz Poslužitelja za ugovore.
5. **E5 Rad bez prijave:** lokalna sesija u `LocalDocument.tsx` odvojena od prijave, odjave i `logout-hold`; spremanje kao datoteka `.ductura` (rad, izvori, bilješke, povijest) i `.docx` na disk. Lab-editor.
6. **E6 Statički build** samostalnog editora (vlastiti ulaz, bez AAI) i **E7 probni Tauri paket** za Windows (lokalni rječnik, ažuriranje, potpis, pristup datotekama). Graditelj.
7. **E8 Kanal pravila:** potpisani manifest paketa pravila (L3) za samostalne i desktop korisnike; statusi `verified` i `unverified` vidljivi studentu.

### Novi prijedlozi (N1 do N10), po vrijednosti

| Red | Prijedlog | Što student dobije | Gradi na | Trud |
| --- | --- | --- | --- | --- |
| 1 | N1 Statistika bez SPSS-a | frekvencije, t-test, hi-kvadrat iz tablice, zapis "t(28)=2,14; p=0,04" | `editor-core/src/sheet/formula/evaluate.ts`, `table/table-chart.ts` | srednji |
| 2 | N2 Narativni navod s padežom | "prema Horvatu (2020)", pohrana u nominativu | Lekta `citations/surname-stems.ts`, `author-year.ts` | srednji |
| 3 | N3 Pregled navoda na lebdenje | kartica izvora, bilješka i izrezak PDF-a | `marks/cite-source.ts`, `sources/proofs/crop.ts` | mali |
| 4 | N4 Traži izvor za ovu tvrdnju | pretraga Hrčka, CROSBI-ja, Crossrefa iz rečenice | `assistant-chat/search-links.ts`, `praznine/`, Lekta `corpus-verify.ts` | srednji do velik |
| 5 | N5 Brojka iz tablice u tekstu | polje vezano uz ćeliju, Lekta pazi na dosljednost | `table/`, Lekta `numeric-consistency.ts` | srednji |
| 6 | N6 Pretraga svih mojih izvora | jedna pretraga kroz PDF-ove i bilješke rada | `pdf-reader/reader-model.ts`, `source-notebook/` | srednji |
| 7 | N7 Matrica literature | izvor × tema, kostur pregleda literature | `source-notebook/`, `sheet/SheetGrid.tsx` | srednji |
| 8 | N8 Okvir rada | pitanje, hipoteze, metoda; provjera presude hipoteza | `left/RailThesis.tsx`, Lekta `methodology` | srednji |
| 9 | N9 Slajdovi za obranu iz rada | nacrt prezentacije iz strukture rada | `editor-core/src/slides/` (model postoji, sučelje nema) | velik |
| 10 | N10 Prijedlozi izmjena za mentora | mentor predlaže, student prihvaća ili odbija | `comments/`, `work-history/compare-current.ts` | velik, kritično (evidencija) |

Uz to mali zadatak: uvoz CSV-a iz anketa i SPSS-a s čišćenjem (decimalni zarez, prazne ćelije), `sheet-import/`.

Brze pobjede uz E1 do E3: N3 i N2.

Otvoreno za vlasnika: što je u samostalnom editoru besplatno, a što plaćeno; DPIA za samostalni proizvod (postojeći `DPIA-OBRADE.md` pokriva samo ustanovu); pružatelj AI-ja i privola za Crossref i Hrčak.

## Povezivanje proizvoda (P1 do P4)

Podjela: Lekta je besplatni ulaz za studente (B2C, bez računa), a Ductura proizvod za ustanove (AAI, mentori, Zapis nastanka rada).

- **P1. Lekta → Ductura:** nakon provjere .docx-a ponuda "Nastavi pisati u Ducturi" (uvoz rada s istim nalazima). Na fakultetima bez Ducture to je poziv za zahtjev ustanove (D5).
- **P2. Ductura → Lekta:** Probna predaja u editoru daje isti izvještaj kao Lekta; nalaz ima isti ID i isto objašnjenje u oba proizvoda (Lektin `src/integration/finding-identity.ts`).
- **P3. Katedra veze:** `katedra-handoff`, `katedra-capture`, `katedra-result-cta` i Edge funkcija `katedra-agent-worker` ostaju (odluka 19. 12.): Katedra je paralelan proizvod, a u Ducturinoj zakrpi i dalje je isključena.
- **P4. Poruka prema fakultetima:** "Provjeru oblika u Ducturi pokreće Lekta", uz broj profila i to da svako pravilo ima izvor i stranicu pravilnika.

## Lekta kao zasebna stranica (S1 do S5)

- **S1. Naplata:** odluka o cijenama (plan od srpnja: jednokratno (iznos je u privatnoj mapi cijene), automatski popravak kao plaćeni dio). Ako beta ostaje besplatna, maknuti prazan cjenik.
- **S2. Staging:** vratiti staging (lokalni Supabase ili branch) prije prve stvarne naplate i provjere `webhook-mor`.
- **S3. Pokrivenost na naslovnici:** broj fakulteta i profila te tvrdnja da svako pravilo ima izvor i stranicu pravilnika (brojke iz generiranog `docs/STANJE.md`).
- **S4. Mjerenje toka:** učitavanje → rezultat → popravak → plaćanje, kroz postojeći `analytics-event`, uz privolu.
- **S5. Tek nakon S4:** PDF i Google Docs kao ulaz, provjera izvora kao plaćena opcija.

## Redoslijed i odluke za vlasnika

Redoslijed (svaki korak čeka samo one navedene u zagradi):

1. D0 puna Lektina provjera nad izvezenim .docx-om, D1 sinkron pina i L4 čišćenje docs/ (odmah, paralelno; D0 prvi)
2. L2 adapteri i povratak ispravaka u Lektu
3. L1 zajednička jezgra (nakon L2)
4. L3 paket pravila s verzijom (paralelno s L1)
5. D2 editor na jezgru (nakon L1) i D3 paketi iz izdanja (nakon L3)
6. D4 redak po redak, D5, P1 do P4, zatim D7, D10, D8, D6, D9, D11, D12 tim redom; A1 do A3 kad postoji administracija ustanove
7. S1 do S5 teku neovisno, u Lekta sesiji

Odluke (Daniel, 19. 12. 2026.):

- [x] Licenca: Lekta se unosi u Ducturin d.o.o. kao imovina (jedan vlasnik koda)
- [x] Brand: Lekta ostaje zaseban brand za studente, u Ducturi uz potpis "provjeru pokreće Lekta"
- [x] Cijene Lekte: provjera besplatna, popravak i paket za predaju plaćeni jednokratno ((iznos je u privatnoj mapi cijene))
- [x] Katedra veze u Lekti ostaju; Katedra je paralelan proizvod (P3 se ne radi)
- [x] Ductura-plagijat: prvo usporedba s Lektinim `source-check` i `integrity-check`, zatim bolji dio ide u Lektu
- [x] hr-dict: licenca je već utvrđena (LGPL/SISSL, Daniel 18. 12.); rječnik ostaje u `packages/lekta` kao zasebna, nepromijenjena datoteka uz atribuciju, a dopune idu u zasebnu datoteku
