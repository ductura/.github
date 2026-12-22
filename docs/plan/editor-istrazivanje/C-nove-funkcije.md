# Editor: istraživanje, faza C (nove funkcije izvan prvog prolaza)

Nastavak dokumenta `docs/plan/editor-funkcije-istrazivanje.md` (36 stavki, valovi 1 do 5). Ovdje nema ponavljanja tih stavki ni stavki već planiranih (ED-OGL-20..27, ED-STU-01..18 iz `prijedlozi-student-karta.md`). Nijedna stavka ne traži da AI piše tekst umjesto studenta; generativno parafraziranje, generiranje sažetaka i naslova namjerno su izostavljeni.

## Sažetak

1. Pronađeno je 28 novih stavki: 5 prioriteta A, 14 B, 9 C. Od njih je 11 djelomično već u kodu, 15 nemamo, a 2 nisu potvrđene.
2. Za većinu zahtjeva fakulteta editor već ima osnovu (Fraze, PDF čitač, provjera citata, provjera postojanja i povlačenja izvora, ciljevi poglavlja); nedostaju proširenja, a ne novi stupovi.
3. Najvažnije novo za predaju: provjera pristupačnosti dokumenta, metapodaci za repozitorij s granicama sažetka, pravilo brojanja riječi, provjera osobnih podataka u samom dokumentu i upozorenje na ponovnu uporabu vlastitog rada.
4. Za studij pisanja: trajne oznake u PDF-u izvora, lokalna provjera parafraze prema priloženom izvoru, oprezan jezik u Lekti, fraze po disciplini i jeziku.
5. Ograničenje: web-dohvat nije bio dostupan, pa su zahtjevi FER-a i Arhitektonskog fakulteta ostali neprovjereni, a za Pravni, Medicinski i FFZG samo iz isječaka pretrage.

## Što već imamo (provjereno u kodu, ne ulazi u valove)

| Mogućnost | Putanja |
| --- | --- |
| Fraze za pisanje, 7 skupina na hrvatskom | `packages/app/src/host/editor/phrases/phrases.ts` |
| PDF čitač: citat i stranica idu u bilježnicu izvora | `host/editor/pdf-reader/`, `host/editor/source-notebook/` |
| Provjera doslovnih citata prema priloženoj stranici ili bilješci | `host/editor/stem/quote-check.ts` |
| Poklapanje od 8 riječi u nizu s izvorima, poslužiteljska provjera | `host/editor/assistant-match-notice/segment-check.ts` |
| Provjera postojanja reference (CrossRef) i povučeni radovi | `packages/lekta/src/citations/verify-existence.ts`, `verify-badges.ts` |
| Ciljevi poglavlja iz zadatka, plan rada, ritam pisanja | `host/editor/chapter-length/`, `host/editor/writing-pace/` |
| Tipografska lektura (navodnici, crtice, decimalni separator) | `packages/lekta/src/tools/typo-lint.ts` |
| Naslovnica i izjava (alat) | `packages/lekta/src/title-pages/`, `tools/title-page.ts`, `tools/statement.ts` |
| Obrana: priprema i uvježbavanje | `host/editor/mentor/defense-*` |
| Polje "datum pristupa" u izvoru | `host/editor/bibliography/student/messages.hr.ts` |

## Tablica novih funkcija

Oznake u stupcu "dira": S shema dokumenta, W Word i izvoz, R SRV (ugovor, migracija; mijenja samo Poslužitelj), E evidencija i predaja. Crtica znači da ništa od toga nije dirnuto.

| # | funkcija | kome treba | imamo / djelomično / nemamo (putanja) | prio | dira | napomena |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Provjera pristupačnosti dokumenta prije izvoza (alt tekst slika, redoslijed naslova, zaglavlja tablica, jezik dokumenta), s gumbom "Popravi" | svi, posebno javni repozitoriji | nemamo (u `host/editor` nema nalaza za alt tekst; ED-OGL-21 planira samo unos) | A | W | Word Accessibility Checker kao uzor; nadovezuje se na PDF/UA iz prvog prolaza (#22) |
| 2 | Metapodaci za repozitorij: ograničenja sažetka po jeziku (znakovi, riječi), dvojezični naslov, ključne riječi na dva jezika, licenca (CC), ograničenje pristupa | diplomski, doktorat | djelomično (`packages/lekta/src/title-pages/`, `tools/title-page.ts`) | A | S, W, R, E | Sorbonne 4000 znakova po jeziku, Tokyo 2000 riječi ili 4000 znakova, Oxford oko 300 riječi, MIT licenca na naslovnici, TUM po katedri |
| 3 | Pravilo brojanja riječi (što se računa: naslovnica, sažetak, literatura, bilješke) i izjava o broju riječi | svi s ograničenjem duljine | djelomično (`host/editor/ogl-alati/word-count.ts`, `host/editor/chapter-length/assignment-rules.ts`) | A | W | Oxford traži broj na stotinu točno; TUM u broj uključuje naslovnicu i literaturu |
| 4 | Provjera osobnih podataka u samom dokumentu (imena, OIB, datumi, adrese) uz odluku studenta o pseudonimizaciji | medicina, pravo, ankete | djelomično (`host/editor/assistant-chat/personal-data.ts` radi samo za upite Asistentu) | A | - | ništa se ne mijenja samo; nalaz s "Idi na mjesto"; testovi samo sa sintetičkim podacima |
| 5 | Upozorenje na ponovnu uporabu vlastitog ranije predanog rada (samoplagijat) uz mogućnost navođenja | svi | nemamo (`packages/lekta/src/fingerprint/` nije provjeren za ovu namjenu) | A | R, E | ETH i Oxford navode pravilo; student sam odlučuje što s nalazom |
| 6 | Rad kao skup članaka: poglavlje po članku, status objave, udio studenta, dozvola izdavača, izjava o doprinosu koautora (uloge CRediT) | doktorat, poslijediplomski | nemamo | B | S, W, E | Massey, Adelaide, Canterbury, QMUL, Melbourne; povezano s timskom predajom |
| 7 | Vremenska crta slučaja i izjava o pristanku (CARE) | medicina, zdravstvo | nemamo | B | S, W | CARE 13 točaka; vremenska crta kao tablica ili slika |
| 8 | Pravila za statističko izvješćivanje u Lekti (p, interval pouzdanosti, veličina učinka, n, decimalni zarez) | psihologija, medicina, ekonomija | nemamo (`typo-lint.ts` pokriva samo decimalni separator) | B | - | samo nalazi, ne mijenja tekst |
| 9 | Tablica mjerenja s mjernom nesigurnošću i značajnim znamenkama | prirodne i tehničke znanosti | nemamo | B | S, W | lab izvještaji: rezultati bez tumačenja, analiza pogreške u prilogu |
| 10 | Strukturirani sažetak (zaglavlja unutar sažetka: cilj, metode, rezultati, zaključak) | medicina, prirodne znanosti | nemamo | B | S, W | uz ograničenje iz stavke 2 |
| 11 | Etički blok i vremenski plan prijedloga istraživanja (odobrenje povjerenstva, ispitanici, vremenska tablica, proračun) | doktorat, projektni zadaci | nemamo | B | S, W | okosnica prijedloga već je planirana (ED-STU), ovdje samo posebni blokovi |
| 12 | Trajne oznake u PDF-u izvora (isticanje i bilješka vezani uz mjesto) s prijenosom u bilježnicu izvora | svi | djelomično (`host/editor/pdf-reader/reader-model.ts`, `host/editor/source-notebook/notebook.ts`) | B | R | uzor Zotero; PDF ostaje na uređaju studenta |
| 13 | Lokalna provjera parafraze prema priloženom tekstu izvora: oznaka kad je rečenica preblizu izvoru, bez prepisivanja | svi | djelomično (`host/editor/stem/quote-check.ts` za citate; `assistant-match-notice/segment-check.ts` poslužiteljski) | B | - | samo upozorenje, student sam preoblikuje |
| 14 | Oprezan jezik: Lekta označava jake tvrdnje bez izvora (sveobuhvatni izrazi poput "uvijek", "očito") | svi | nemamo | B | - | popis pravila, bez generiranja zamjene |
| 15 | Fraze po disciplini i jeziku (engleski, njemački) uz postojeće hrvatske | studenti koji pišu na stranom jeziku | djelomično (`host/editor/phrases/phrases.ts`, samo hr) | B | - | Academic Phrasebank kao uzor: gotove neutralne fraze koje je napisao čovjek |
| 16 | Osobni dvojezični pojmovnik rada (hr/en) uz provjeru dosljednosti | višejezični studenti | nemamo | B | S | provjera dosljednosti pojmova već je planirana (ED-STU); ovdje je unos pojmovnika |
| 17 | Povezane bilješke: veze među bilješkama, odlomcima i izvorima, uz povratne veze | svi, posebno veći radovi | djelomično (`host/editor/assist/work-notes.ts` samo u pregledniku; `source-notebook/`) | B | R | bilješke ne ulaze u dokument ni predaju, pravilo ostaje |
| 18 | Arhivska poveznica i automatski datum pristupa mrežnog izvora | svi | djelomično (polje datuma pristupa postoji) | B | R | automatski unos pri dodavanju izvora |
| 19 | Skup dopuštenih vrsta izvora po uputama fakulteta (npr. bez Wikipedije i tuđih seminarskih radova) | EFZG i slični | djelomično: vrste izvora donose ED-FAK-04-PRAVNI-IZVORI i ED-FAK-05-VRSTE-IZVORA, a skup dopuštenih vrsta po fakultetu treba provjeriti | B | S | provjeriti prije nego se stavka dodijeli |
| 20 | Plakat i prezentacijski list (A1, A0, QR poveznica na rad) | prirodne znanosti, arhitektura | nemamo (`packages/editor-core/src/slides` nije provjeren za plakat) | C | S, W | |
| 21 | Provjera slika i grafikona za daltoniste i crno-bijeli ispis | svi | nemamo | C | W | |
| 22 | Jedinice i brojevi (SI, razmak, decimalni zarez) | prirodne i tehničke znanosti | djelomično (`packages/lekta/src/tools/typo-lint.ts`) | C | - | |
| 23 | Blok-citat po stilu (granica duljine citata) | humanistika | nepoznato (nije provjereno) | C | S | |
| 24 | Pregled poglavlja kao redovi sa sažetkom uz premještanje (Scrivener corkboard bez kartica) | svi | djelomično (`host/editor/left/` ima premještanje) | C | S | pravilo "Bez kartica" od 17. 12.: samo redovi |
| 25 | Naziv izvezene datoteke po konvenciji repozitorija | diplomski, doktorat | nemamo | C | W | Paris 3 ima konvenciju |
| 26 | Podsjetnik na česte jezične zamke pri pisanju na stranom jeziku (statičan popis) | višejezični studenti | nemamo | C | - | |
| 27 | Recenzija knjige: zaglavni blok s podacima recenzirane knjige | humanistika | nemamo | C | S, W | |
| 28 | Dozvola i izvor za svaku sliku (kredit, licenca) | svi | djelomično (`host/editor/image/image-view.ts` ima kredit) | C | W | |

Broj stavki po prioritetu: A 5, B 14, C 9 (ukupno 28).

## Valovi (nastavak prvog prolaza)

Prvi prolaz imao je valove 1 do 5 (izlaz i stilovi, izvori, STEM, doseg stranice i svijeta, humanistika i niše).

- Val 6, predaja i pristupačnost (A): stavke 1, 2, 3, 4, 5. Dira SRV i evidenciju, pa prije koda ugovor kod Poslužitelja.
- Val 7, studij pisanja (B): stavke 12, 13, 14, 15, 16, 17, 18, 19. Bez sheme i bez SRV-a osim 12, 17 i 18.
- Val 8, vrste radova (B): stavke 6, 7, 8, 9, 10, 11. Dira shemu i Word, pa slijedi nakon vala 3 iz prvog prolaza.
- Val 9, niše (C): stavke 20 do 28, po potrebi.

## Ograničenja istraživanja

- Web-dohvat nije bio dostupan, rad je na isječcima pretrage. Zahtjevi FER-a i Arhitektonskog fakulteta nisu pronađeni, pa im se ništa ne pripisuje.
- Uputa Medicinskog fakulteta nije dodatno tražena (u prvom prolazu je Vancouver).
- Popis ED-FAK-01..10 sada je poznat (`F-plan-zadataka.md`, odjeljak 1). Stavka 19 je ED-NOV-16; prije početka treba provjeriti opseg ED-FAK-04 i ED-FAK-05.
- Za Word Accessibility Checker, Obsidian, Notion, Overleaf, Typst, Grammarly i LanguageTool nema provjerenog izvora u ovom prolazu; stavke se oslanjaju na prethodno znanje i označene su kao takve.

## Izvori

- FERIT (usporedba): https://www.ferit.unios.hr/preuzmi/1350/upute_za_izradu_diplomskog_rada_26-01-2010.pdf
- PMF kemija: https://www.chem.pmf.hr/_download/repository/Upute_za_pisanje_ocjenskih_radova_%282009%29.pdf
- PMF diplomski: https://www.pmf.unizg.hr/_download/repository/Upute_za_Diplomski_rad.pdf
- FFZG (odsjeci): https://www.fhs.unizg.hr/_download/repository/Upute_za_izradu_diplomskog_i_zavrsnog_rada.pdf, https://www.ffzg.unizg.hr/socio/wp-content/uploads/2014/02/Upute-za-diplomski.pdf
- EFZG: https://www.efzg.unizg.hr/UserDocsImages/dokumenti/efzg_diplomski_seminarski_upute.pdf
- Pravni fakultet Zagreb: https://www.pravo.unizg.hr/wp-content/uploads/2024/05/Upute-za-oblikovanje-i-uredenje-teksta-i-navodenje-izvora_diplomski_zavrsni_rad.pdf
- GF Rijeka (usporedba za arhitekturu): https://gradri.uniri.hr/wp-content/uploads/2022/06/GF-Zavrsni-i-Diplomski-rad-upute-2022.pdf
- ETH: https://ethz.ch/students/en/studies/performance-assessments/plagiarism
- TU München: https://academics.nat.tum.de/en/studies/org/faq/studies/thesis-format
- MIT: https://libraries.mit.edu/archives/thesis-specs/
- Tokyo: https://www.pp.u-tokyo.ac.jp/wp-content/uploads/2024/02/EN_GraSPP_Guidelines-for-Thesis-Submission_AY2024.pdf
- Oxford: https://www.ox.ac.uk/sites/files/oxford/GSO.20a_Sept%202019%20Final%20v.1.pdf
- Sorbonne: https://www.sorbonne-universite.fr/sites/default/files/media/2020-07/Guide2014.pdf
- Rad iz članaka: https://www.massey.ac.nz/documents/1054/Doctoral_Thesis_with_Publications_Guidelines.pdf, https://www.adelaide.edu.au/graduate-research/ua/media/2530/publication-guidelines-for-hdr-students.pdf, https://gradresearch.unimelb.edu.au/preparing-my-thesis/thesis-with-publication
- CARE: https://www.care-statement.org/checklist
- PRISMA 2020: https://pubmed.ncbi.nlm.nih.gov/33789819/
- Lab izvještaj: https://dur.ac.uk/departments/academic/physics/labs/level-1/report-writing-guidance/report-structure/, https://library.soton.ac.uk/writinglabreports/sections
- Prijedlog istraživanja: https://www.anu.edu.au/students/academic-skills/research-writing/research-proposals/structuring
- Recenzija knjige: https://writingcenter.tamu.edu/guides/resources/academic-book-review.html
- Academic Phrasebank: https://www.phrasebank.manchester.ac.uk/
- Writefull: https://www.writefull.com/writefull-for-word
- Trinka: https://www.trinka.ai/features
- Scrivener: https://literatureandlatte.com/scrivener/features
- Zotero PDF čitač: https://www.zotero.org/support/pdf_reader
