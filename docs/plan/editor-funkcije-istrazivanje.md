# Editor: što još nedostaje studentima pojedinih područja (istraživanje, 19. 12. 2026.)

Samo čitanje koda (WEB `Institution_front_web_chrome`, grana `ed/ogledni-sve`) i pretraga weba.

**Odluka (Daniel, 19. 12.):** svih 10 najvažnijih stavki ulazi u plan po valovima iz odjeljka (c). Rad počinje tek kad editor izgleda i radi kao ogledni rad (ED-OGL-11..27). Uvoz skica i crteža dolazi kasnije. Zahtjeve FER-a, PMF-a i FFZG-a treba provjeriti izravno prije odluke o pojedinoj stavci, jer ih pretraga nije dohvatila. Izvoz u Word postoji preko poslužitelja (`/api/v1/works/.../export?format=docx`); otvoreno je samo nosi li prave fusnote, polja i stilove naslova.

## (a) Sažetak

1. Jezgra editora je već vrlo bogata: fusnote, unakrsne reference, popis slika i tablica, kratice, formule s KaTeX i mhchem, SI jedinice, teoremi i definicije (kutije), kod s isticanjem i brojevima redaka, BibTeX/RIS uvoz i izvoz, LaTeX izvoz, PDF (PDF/A s poslužitelja), profili fakulteta, kostur rada, sažetak na dva jezika.
2. Najveće praznine su izvan jezgre humanistike i društvenih znanosti: citatni stilovi i vrste izvora (MLA, Harvard, ISO 690, pravni stil, bilješke po Chicagu), izvoz u Word, odjeljci stranice, desno-lijeva pisma i pseudokod.
3. Ukupno 36 praznina: 12 prioriteta A, 13 prioriteta B, 11 prioriteta C (brojevi su dolje u tablici).
4. Većina A stavki dira shemu dokumenta (v4) ili izvoz, pa ih treba rasporediti oko Poslužitelja kao jedinog vlasnika ugovora i migracija.
5. Za cilj „bilo koji fakultet u svijetu” najkritičnije su RTL, više jezika (sučelje, pravopis, brojevi) i širi skup citatnih stilova.

Metoda i granice: „imamo” znači da sam našao kôd u `packages/app/src/host/editor`, `packages/editor-core` ili `src/components/editor`. Izvoz u Word nisam našao u `export/` (samo PDF i LaTeX; uvoz .docx postoji), moguće je da živi na SRV strani: označeno „provjeriti”. Katalog stilova citiranja je `STYLE_IDS = fpzg, apa, chicago, ieee, vancouver`; Chicago je samo varijanta autor-datum.

## Što editor već ima (potvrđeno u kodu)

| Područje | Dokaz |
|---|---|
| Fusnote, unakrsne reference (`crossReference`), citati, izvori, bibliografija | `footnote/`, `bibliography/`, shema v4 |
| Stilovi citiranja FPZG, APA, Chicago (autor-datum), IEEE, Vancouver | `citation-styles/catalog.ts`, `config/citation-styles/*.json` |
| BibTeX i RIS uvoz i izvoz | `bibliography/student/export-refs.ts`, `import-refs` |
| Popis slika i tablica, sadržaj, popis kratica, pojmovnik nacrta | `toc/` (`sheetFigures`, `sheetTables`), `abbreviations/`, `draft-panel/` |
| Formule (KaTeX, mhchem `\ce`, `\pu`), SI jedinice (`\SI`, `\num`), koraci računa s `\tag` | `formula/render.ts`, `formula/units.ts` |
| Kutije: definicija, teorem, lema, korolar, primjer, napomena, dokaz | `stem/latex.ts` (`BOX_ENV`), shema `box` |
| Kod: c, html, java, javascript, python, r, sql; brojevi redaka; pokretanje | `code-block/`, `code-run/` |
| Tablice: spajanje ćelija, ispune, zaglavlje, ležeća orijentacija, izvor | `insert-blocks/TableDialog.tsx`, `table-ops.ts` |
| Slike s izvorom, video, prekid stranice, oznaka jezika (`lang` mark u shemi) | shema v4 |
| Izvoz: PDF (PDF/A s poslužitelja), LaTeX paket (ZIP) | `export/`, `stem/latex*.ts` |
| Uvoz: .docx, tekst, ipynb, Google Docs | `import/`, `gdocs/`, `import-text/` |
| Predlošci fakulteta: oblik stranice, naslovnica, kostur rada (sažetak, summary, ključne riječi) | `page-format/`, `skeleton/` |
| Pristupačnost: čitanje naglas, načini čitanja, dijktat u planu | `read-aloud/`, `reading-mode/` |
| Lekta, komentari, usporedba, povijest, dokazi o pisanju | više paketa |

## Već planirano (nije praznina)

ED-OGL-20 Ctrl+S ručna verzija, 21 slika s potpisom i alt tekstom, 22 „Mjesto” komentara, 23 Esc, 24 sadržaj pri izvozu, 25 povezani navod, 26 usporedba predaja, 27 poravnanje i uvlaka. Iz `prijedlozi-student-karta.md` (Editor, radni prostor), svih 16: Prošli put ti je rečeno, odgovor na komentar i „riješeno”, kostur rada po vrsti, citati i literatura (necitirano, bez izvora), bilješke uz izvor, osobna knjižnica, dosljednost pojmova u Lekti, Pitaj nastavnika, cilj sesije, napomena uz lijepljenje, naslovna stranica i izjava, formule, tablica iz CSV-a i graf iz analize, vrati verziju, diktat, podjela poglavlja u timu, komentari unutar tima, ne ometaj tijekom pisanja, što nastavnik vidi i zašto. Kasnije: uvoz skica i crteža.

## (b) Praznine

Oznake: IMAMO / DJELOMIČNO / PLANIRANO / NEMAMO. Napomena: S = dira shemu dokumenta, W = izvoz u Word, R = SRV (ugovori, migracije, ključevi izvora).

| # | Funkcija | Područja kojima treba | Stanje | Prior. | Napomena |
|---|---|---|---|---|---|
| 1 | Više stilova citiranja: MLA 9, Harvard, ISO 690 / HRN, ABNT, DIN 1505, Turabian | humanistika, jezici, svi izvan hr kruga | DJELOMIČNO (5 stilova) | A | Samo JSON stila i katalog (`STYLE_IDS`); R: popis id-eva stila šalje poslužitelj; W: stil mora ići i u izvoz |
| 2 | Pravni izvori: propisi (NN, EUR-Lex), sudska praksa (ECLI, ESLJP, Sud EU), OSCOLA, hrvatski pravni stil | pravo | NEMAMO | A | Nove vrste izvora; S/R: vrste izvora i polja; usporedi s OSCOLA-om (samo bilješke, bez popisa) |
| 3 | Chicago bilješke i bibliografija s kratkim bilješkama i „isto” | povijest, filozofija, umjetnost, pravo | NEMAMO (Chicago je samo autor-datum) | A | Fusnote postoje; treba generator bilješke iz izvora i skraćeni oblik; S: nije nužno, W: da |
| 4 | Šire vrste izvora: arhivska građa, norme, patenti, skupovi podataka, softver, intervjui, umjetnička djela, audio i video | povijest, tehnika, umjetnosti, medicina | DJELOMIČNO (knjiga, članak, mreža, ostalo; provjeriti puni popis) | A | S/R: enum vrste izvora i polja po vrsti |
| 5 | Dohvat metapodataka izvora po DOI, ISBN, URL (Crossref, Open Library, CROSBI) | sva područja | NEMAMO (samo izvoz DOI-ja) | A | Mora ići kroz SRV (WEB nema izravni vanjski API); R: ruta, dopuštenje, privatnost |
| 6 | Desno-lijeva pisma (arapski, hebrejski, perzijski) i smjer po odlomku; fontovi za ćirilicu, grčki, CJK, devanagari | filologija, orijentalistika, bilo koji fakultet izvan Europe | NEMAMO (samo zaštita od bidi kontrolnih znakova, mora ostati) | A | S: atribut `dir` po bloku; W i PDF izvoz; fontovi |
| 7 | Pseudokod i algoritmi (numerirani koraci, uvlake, ključne riječi, „Algoritam 1”) | računarstvo, matematika, tehnika | NEMAMO | A | Novi blok ili kutija; S; LaTeX izvoz (`algpseudocode`); referenca iz teksta |
| 8 | Više programskih jezika (C++, C#, TypeScript, MATLAB, bash, PowerShell, Rust, Go, PHP, Kotlin, Swift, Haskell, Julia, VHDL, Verilog, assembler) | računarstvo, elektrotehnika, strojarstvo | DJELOMIČNO (7 jezika) | A | `CODE_LANGUAGES` je u shemi v4 (dvije kopije: schema i `highlight.ts`); S |
| 9 | Automatska numeracija jednadžbi i teorema s referencom ("jed. (3)", "teorem 2.1") | matematika, fizika, tehnika, ekonomija | DJELOMIČNO (`\tag` u koracima računa, `crossReference` na formulu) | A | Provjeriti numeraciju po poglavlju; S: možda; LaTeX izvoz ima `\newtheorem` |
| 10 | Odjeljci stranice: različita zaglavlja i podnožja, rimski brojevi uvodnih stranica, ležeće stranice i stupci po odjeljku | svi (zahtjev gotovo svakog predloška) | DJELOMIČNO (oblik stranice, ležeće tablice i slike, prekid stranice) | A | S: odjeljak ili prekid odjeljka; W i PDF izvoz |
| 11 | Izvoz u Word (.docx) s pravim fusnotama, stilovima naslova, poljima i titlovima slika | sva područja (Word je zadani format fakulteta) | DJELOMIČNO: izvoz ide preko SRV-a (`/api/v1/works/.../export?format=docx`, `print-export/docx-download`); provjeriti fusnote, polja i stilove naslova | A | R/W; uvoz .docx postoji; presudno za predaju fakultetu |
| 12 | Višejezičnost: jezik odlomka (postoji oznaka `lang`), pravopis po jeziku, sučelje na više jezika, decimalni zarez ili točka po jeziku | svi izvan hrvatskog | DJELOMIČNO (`lang` u shemi, poruke samo `.hr`, jedinice samo s decimalnim zarezom) | A | i18n nije samo editor; S: ne; kritično za „svijet” |
| 13 | Krajnje bilješke (endnotes) umjesto podnožnih, po poglavlju ili na kraju | humanistika, MLA | NEMAMO (u prototipu `notesEnd`) | B | Postavka rada; S: da (način bilješki); W |
| 14 | Kazalo pojmova i imena (indeks) | humanistika, pravo, diplomski i doktorski | NEMAMO (samo stari prototip) | B | S: oznaka pojma; izvod u Wordu kao polje |
| 15 | Prilozi s vlastitom numeracijom (Prilog A, Tablica A1, Slika B2), popis priloga | tehnika, medicina, društvene | NEMAMO (datotečni prilozi `attachments/` nisu isto) | B | S: vrsta poglavlja; numeracija |
| 16 | Interlinearno glosiranje (Leipzig), numerirani primjeri (1), (2), IPA | lingvistika, filologija | NEMAMO | B | Novi blok s poravnatim stupcima; S; W kao tablica |
| 17 | Vizualni unos formula (bez pisanja TeX-a), prepoznavanje rukopisa | studenti bez TeX-a | DJELOMIČNO (TeX dijalog i predlošci) | B | Vendor MathLive (MIT) pod licencom; ne dira shemu |
| 18 | Dijagrami (tijek, PRISMA i CONSORT, ER, UML) kao uređivani objekt | medicina, informatika, društvene | NEMAMO (kasnije: uvoz crteža) | B | S: novi blok ili SVG; presudan predložak za PRISMA |
| 19 | Duge tablice preko stranica s ponovljenim zaglavljem, bilješka ispod tablice, formule u ćelijama, tablica iz CSV-a | medicina, ekonomija, statistika | DJELOMIČNO (CSV planiran) | B | S: bilješka tablice; izvoz |
| 20 | Sinkronizacija s Zotero, Mendeley i EndNote (CSL JSON, RDF, Zotero API) | sva područja | DJELOMIČNO (BibTeX i RIS) | B | R; CSL JSON je najjeftiniji korak |
| 21 | Praćenje izmjena u tekstu (prijedlozi mentora kao u Wordu) | svi, mentorski rad | DJELOMIČNO (prijedlozi u komentarima, usporedba predaja planirana) | B | S: oznaka prijedloga; poveznica s ED-OGL-26 |
| 22 | Pristupačan izvoz: označeni PDF (PDF/UA), jezik dokumenta, struktura naslova, alt tekst | svi, pravo na pristupačnost | DJELOMIČNO (alt tekst planiran, PDF/A postoji) | B | Izvoz; R |
| 23 | Podslike (1a, 1b) i galerija slika s popisom autora i licenci | umjetnost, arhitektura, biologija | DJELOMIČNO (jedna slika s izvorom) | B | S: skupina slika; popis slika |
| 24 | Predlošci izvješćivanja po vrsti istraživanja (CONSORT, PRISMA, STROBE, CARE) kao kostur i kontrolna lista | medicina, zdravstvo, psihologija | NEMAMO (kostur po vrsti planiran) | B | Podaci u kosturu; bez sheme |
| 25 | Popis propisa i popis sudske prakse (tablice izvora pravnog rada) | pravo | NEMAMO | B | Izvod iz izvora vrste pravni; veza s #2 |
| 26 | Posveta, zahvale, životopis, izjava o autorstvu | doktorski i diplomski | DJELOMIČNO (naslovnica i izjava planirane) | C | Dio kostura |
| 27 | Glazbena notacija (ABC, MusicXML) | muzikologija, glazbena umjetnost | NEMAMO | C | Biblioteka MIT; ili slika (kasnije uvoz) |
| 28 | Stihovi s numeracijom redaka i brojevi redaka u tekstu | filologija, pravo, književnost | NEMAMO (brojevi redaka samo u kodu) | C | S |
| 29 | Paralelni tekstovi i prijevodi (dva stupca) | filologija, pravo EU | NEMAMO | C | S: stupci |
| 30 | Kritički aparat (varijante, bilješke uz izdanje) | filologija, povijest | NEMAMO | C | Niša |
| 31 | Crteži iz TikZ-a i komutativni dijagrami, sheme (elektronika) | matematika, elektrotehnika | NEMAMO (kasnije: uvoz crteža) | C | Preko uvoza slike |
| 32 | Strukturne kemijske formule | kemija, farmacija | NEMAMO (mhchem pokriva jednadžbe) | C | Uvoz slike ili biblioteka |
| 33 | Vremenske crte | povijest | NEMAMO | C | Dijagram |
| 34 | Popis jednadžbi, algoritama i ostalih umetaka | tehnika, matematika | NEMAMO | C | Izvod iz oznaka |
| 35 | Paleta posebnih znakova i IPA | lingvistika | DJELOMIČNO (umetanje znakova u ogledom radu) | C | Bez sheme |
| 36 | Taksonomski nazivi (binomijalna nomenklatura, kurziv) i provjera | biologija, biotehnika, veterina | NEMAMO | C | Lekta pravilo |

Broj praznina po prioritetu: A = 12 (#1 do #12), B = 13 (#13 do #25), C = 11 (#26 do #36). Ukupno 36.

## Usporedba s alatima

| Alat | Što ima više od nas | Što mi imamo više |
|---|---|---|
| Word | izvoz .docx, odjeljci, praćenje izmjena, polja i kazalo, pristupačnost PDF-a | pravila fakulteta, Lekta, dokazi o pisanju, izvori u radu |
| Google Docs | praćenje izmjena, dodaci | profili fakulteta i oblik stranice |
| Overleaf i LaTeX | pseudokod, TikZ, glosiranje, kazalo, svi citatni stilovi (biblatex) | WYSIWYG, bez TeX-a, fakultetski kostur |
| Typst | brza obrada, `@label` reference, ugrađena literatura | isto |
| Scrivener | uređivanje velikih radova, kartice | povezanost s nastavnikom |
| Zotero i Mendeley | hvatanje izvora s weba, CSL (preko 10 000 stilova), dodaci za Word | uvoz BibTeX i RIS, izvori u istom prostoru |

## (c) Prijedlog redoslijeda u valovima (nakon pariteta s oglednim radom)

Pretpostavka: ED-OGL-20 do 27 i 16 stavki iz karte su dovršeni.

1. **Val 1: izlaz i stilovi (najmanje rizika, najveća vrijednost).** #11 Word izvoz, #1 MLA, Harvard, ISO 690, #3 Chicago bilješke, #20 CSL JSON uvoz. Ugovor Poslužitelja prvo, zatim WEB. Bez promjene sheme osim postavke načina bilješki.
2. **Val 2: izvori.** #4 i #2 vrste izvora (pravni, arhivski, norme), #5 dohvat po DOI i ISBN, #25 popis propisa. Jedna migracija i ugovor (Poslužitelj), zatim sučelje.
3. **Val 3: tehnika i STEM.** #7 pseudokod, #8 više jezika koda, #9 numeracija jednadžbi i teorema, #34 popisi, #15 prilozi. Shema v5 s jednim paketom izmjena.
4. **Val 4: stranica i svjetski opseg.** #10 odjeljci, #6 RTL i pisma, #12 više jezika i brojevi, #22 pristupačan izvoz. Zajedno jer svi dira shemu i izvoz.
5. **Val 5: humanistika i niše.** #13 krajnje bilješke, #14 kazalo, #16 glosiranje, #23 podslike, #18 dijagrami, #19 duge tablice, #24 predlošci izvješćivanja, #21 izmjene u tekstu, zatim C stavke prema potražnji fakulteta.

Stanje 22. 12.: u `red.json` postoje samo zadaci ED-FAK-01 do 10, u valovima 1 do 4. Praznine #8, #15, #20, #22, #25 i #34 te cijeli val 5 još nemaju zadatak. ID-evi po praznini su u `editor-istrazivanje/F-plan-zadataka.md`, odjeljak 1. Od 23. 12. zadatke imaju i #8, #14 do 16, #18 do 20, #22 do 25, #27 do 35 (isti dokument, odjeljak 10c).

Pravila koja se ne mijenjaju: licence po CLAUDE.md §6, dakle dopustive (MIT, BSD, Apache, ISC i slične), a od 18. 12. i MPL-2.0 i LGPL ako je paket nepromijenjen, zaseban i nije naplatan (MathLive, VexFlow, abcjs su MIT, ali provjeriti verziju); vizual rade samo lokalne sesije; migracije i ugovori samo Poslužitelj; svaka nova funkcija u editoru mora biti kompaktna kao ogledni rad.

## (d) Izvori

- Upute FER (arhiva, citiranje i pisanje): https://repozitorij.fer.unizg.hr/islandora/object/fer%3A7740/datastream/FILE0/view
- Upute FERIT (primjer predloška, 2010 i 2024): https://www.ferit.unios.hr/preuzmi/1350/upute_za_izradu_diplomskog_rada_26-01-2010.pdf i https://www.ferit.unios.hr/2021/./dokumenti/740/Pravilnik o završnim i diplomskim radovima_04-2024.pdf
- Pravni fakultet Zagreb, oblikovanje i navođenje izvora: https://www.pravo.unizg.hr/wp-content/uploads/2024/05/Upute-za-oblikovanje-i-uredenje-teksta-i-navodenje-izvora_diplomski_zavrsni_rad.pdf
- Pravni fakultet Zagreb, upute za diplomske i seminarske radove: https://scjujf.pravo.unizg.hr/_download/repository/UPUTE_-_Diplomski_i_seminarski_radovi_-_2016_05.pdf
- Pravni fakultet Rijeka, sudska praksa: https://arhiva.pravri.uniri.hr/files/Dokumenti/Pravilnici/uputeradovi.pdf
- Medicinski fakultet Zagreb, citiranje: https://mef.unizg.hr/app/uploads/2021/03/Citiranje_-diplomski_specijalisticki_doktorski_radovi-1.pdf
- Medicinski fakultet Zagreb, pravilnik: https://mef.unizg.hr/app/uploads/2023/07/Pravilnik-o-izradi-diplomskog-rada.pdf
- Medicinski fakultet Rijeka, upute (Vancouver): https://medri.uniri.hr/wp-content/uploads/2026/01/Upute-o-pisanju-diplomskog-rada-2025_26.pdf
- OSCOLA (Oxford): https://www.law.ox.ac.uk/sites/default/files/2026-04/OSCOLA_4_IntLaw2006.pdf i https://subjectguides.york.ac.uk/referencing-style-guides/oscola
- Leipzig Glossing Rules: https://www.eva.mpg.de/lingua/resources/glossing-rules.php
- CONSORT i PRISMA (smjernice izvješćivanja): https://pmc.ncbi.nlm.nih.gov/articles/PMC4897386
- Typst, LaTeX i Word (usporedba): https://en.wikipedia.org/wiki/Typst i https://geomatics.bk.tudelft.nl/geogeeks/writing/typst/
- APA, MLA, Chicago (razlike po područjima): https://www.scribbr.com/citing-sources/apa-vs-mla/ i https://casrai.org/news/citation-styles-compared-apa-mla-chicago-vancouver
- Interno: `C:\ductura\wt-zadaci\prijedlozi-student-karta.md`, `packages/app/public/ogledni-rad/tools.js`, `packages/app/src/host/editor/citation-styles/catalog.ts`, `packages/editor-core/src/document/document/schema.ts`.

Ograničenja: pretraga weba dala je samo popise dokumenata, ne cijele upute (FER Zagreb, PMF i FFZG nisu dohvaćeni izravno); točne zahtjeve fakulteta treba provjeriti u njihovim službenim uputama prije odluke o pojedinoj funkciji.
