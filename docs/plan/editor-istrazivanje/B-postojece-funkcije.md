# Editor: kako poboljšati postojeće sadržajne funkcije (faza B, 19. 12. 2026.)

Samo čitanje koda (grana `wt-ed-oblik`) i pretraga weba. Praznine (što nedostaje) su u `editor-funkcije-istrazivanje.md`; ovdje je samo ono što VEĆ imamo. Interakcija mišem i odabirom je faza A i nije ovdje. Izgled ostaje ogledni rad, sve dodatno ide u prozor.

Oznake u stupcu „dira”: S = shema dokumenta, W = izvoz u Word, SRV = ugovori ili migracije (vlasnik Poslužitelj), K = evidencija ili dokazi (kritično, neovisni pregled), "-" = ništa od toga. Prioritet: A velika vrijednost uz razuman trošak, B korisno, C kasnije.

## Sažetak

1. Jezgra je široka, ali duboko je samo na površini: izvori imaju samo 4 vrste s krutim obaveznim poljima (knjiga traži mjesto i nakladnika, mrežni izvor datum pristupa), nema DOI-ja, izdanja ni ISBN-a, pa i dobar uvoz iz Zotera gubi podatke.
2. Najveći dobici su u povezivanju onoga što već postoji: Lekta paket ima desetke strukturnih provjera (numeracija naslova, tipografija, usklađenost navoda i popisa, DOI veze, spojene ćelije), a editorski prozor Lekte prikazuje samo 4 retka (riječi, odjeljci, izvori, navodi).
3. Tablica je atom s čistim tekstom u ćelijama: nema poravnanja stupaca, zaglavlja koje se ponavlja, bilješke ispod tablice, ni oznaka u ćeliji; LaTeX izvoz ignorira spajanja i boje ćelija.
4. Fusnote su jedan odlomak čistog teksta (bez kurziva, bez navoda iz popisa izvora), kratice žive samo u `localStorage` preglednika, a brojanje riječi ne poznaje pravila fakulteta (što se ne računa, autorski arak).
5. Uvoz .docx bi najviše dobio čitanjem Zotero i Mendeley polja iz Worda (nose CSL JSON), a izvoz u LaTeX/Word čuvanjem stvarnih navoda i izvora umjesto običnog teksta. Napomena o licencama: CSL stilovi su CC BY-SA 3.0 (dijeli pod istim uvjetima), a citeproc-js je dvojno licenciran (copyleft); prije bilo kojeg CSL motora treba odluka o licenci (CLAUDE.md §6).

Metoda: pročitani su `import-refs.ts`, `styled-entries.ts`, `catalog.ts`, `apa.json`, `footnote-model.ts`, `cross-references.ts`, `table-edit.ts`, `table-ops.ts`, `latex.ts`, `render.ts`, `highlight.ts`, `abbreviations.ts`, `word-count.ts`, `lekta-check.ts`, `compare-current.ts`, `page-format-of.ts`, `import-model.ts`, `toc-model.ts`, `comments/model.ts`, `export/preparation.ts` i popis datoteka Lekta paketa. Teoremi, sažetak na dva jezika i ploča strukture pregledani su površnije (po popisu datoteka i dosadašnjem istraživanju); označeno „provjeriti”.

## 1. Izvori i navodi (unos, stilovi, popis literature, uvoz BibTeX/RIS)

Sada: `bibliography/student/` (model, `import-refs.ts`, `export-refs.ts`, `styled-entries.ts`), `citation-styles/catalog.ts` (fpzg, apa, chicago, ieee, vancouver iz `config/citation-styles/*.json`), format u `editor-core/src/document/citation/`.

Slabosti u kodu: `toSource` odbija izvor kojem nedostaje obavezno polje (knjiga bez mjesta ili nakladnika ne dobiva zapis u popisu, ide u „neformatirano”); samo 4 vrste (book, article, chapter, web); BibTeX parser je regex (`@(\w+)\s*\{...\n\s*\}`) pa pada na unosu bez novog retka prije `}`, na LaTeX naglascima (`\"{o}`, `\v{c}`), `@string` varijablama, ugniježđenim vitičastim zagradama dublje od 1 razine, `and others`; imena s česticama („van der Berg”, „de la Cruz”) razbija po zadnjoj riječi, jednoimeni autor postaje organizacija; RIS vrste osim JOUR, CHAP, ELEC, WEB sve postaju knjiga; DOI, ISBN, izdanje, urednik knjige, prevoditelj i broj stranica ukupno se ne čitaju; dedup je „godina + prvih 30 znakova naslova” (preskače, ne spaja); navod ima samo `locator` i `via`; stilovi APA i Chicago u JSON-u imaju status „derived” (nije potvrđeno s nositeljem stila).

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Opuštena obavezna polja: izvor s manjkom polja ulazi u popis s oznakom „nepotpuno”, a ne ispada | Student ne gubi izvor zbog nakladnika koji ne zna; Lekta već ima `missingFields` | Zotero i Mendeley dopuštaju nepotpun zapis, stil sam izostavi dio | A | S |
| Polja doi, isbn, edition, translator, series, pages ukupno, accessed za sve vrste; DOI ispisan po stilu | Uvoz iz Zotera/Crossrefa danas ih baca; DOI je uvjet većine časopisa i fakulteta | CSL JSON nosi sva ta polja; APA 7 traži DOI kao URL | A | S, SRV |
| Robustan BibTeX parser (pravi tokenizer: ugniježđene zagrade, `@string`, LaTeX naglasci u Unicode, `and others`, čestice prezimena, `month`, `crossref`) | Regex gubi zapise bez poruke; uvoz je prva stvar koju student pokuša | Zotero i JabRef koriste pravi parser; Zotero prevodi `\"{o}` u ö | A | - |
| Izvještaj uvoza po zapisu („preskočeno: ovaj jer nema godine”, „nepoznata vrsta”) s popravkom u prozoru | Danas se vidi samo broj `incomplete`; student ne zna što popraviti | Zotero „Import report”; Mendeley označi duplikate i nepotpune | A | - |
| Uvoz CSL JSON i RIS s više vrsta (report, thesis, conference, dataset, legislation, interview) | CSL JSON je zajednički jezik Zotera, Mendeleya, Crossrefa; najjeftiniji put do „bilo koje vrste” | Pandoc, Typst (Hayagriva), Zotero koriste CSL JSON | A | S |
| Dohvat po DOI i ISBN preko poslužitelja (Crossref, Open Library); polite pool traži kontakt e-mail pa to ne smije biti osobni podatak studenta | Unos izvora ručno je najveći trošak u pisanju | Zotero „Add by identifier”, Word (ne), Paperpal, Writefull | A | SRV |
| Spajanje duplikata umjesto preskakanja: ključ DOI, pa normalizirani naslov i prvi autor; prikaz „isti izvor?” | 30 znakova naslova daje lažne duplikate (serija „Uvod u…”) i propušta prave | Zotero „Duplicate Items” spaja polja; Mendeley slično | B | - |
| Navod s više izvora u jednoj zagradi, prefiksom i sufiksom, „bez autora” (kad je autor u rečenici) | Humanistika i APA to rutinski traže; danas je jedan navod = jedan izvor | Word i Zotero citation dialog (prefix, suffix, suppress author) | A | S, W |
| Vrste lokatora (str., pogl., čl., st., t.) umjesto samo teksta | Pravo i fizika citiraju članak i stavak; stil treba znati oznaku | CSL locator terms | B | S |
| Potvrda stilova s fakultetom, uklanjanje „derived”; test na stvarnim primjerima iz priručnika | Student ne smije pasti na zarez; provenance sam kaže da nije potvrđeno | Ustanove objave vlastiti CSL; Zotero style repository | A | - |
| Odluka o CSL motoru: ne uvoziti citeproc-js (copyleft dvojna licenca) ni CSL stilove (CC BY-SA) bez odobrenja; razmotriti dalje vlastiti JSON format ili motor s dopustivom licencom | Pravilo o licencama §6; alternativa je ručni rad po stilu | Typst koristi Hayagriva+CSL (Apache-2.0 motor, ali stilovi CC BY-SA) | A | - |
| Izvoz popisa izvora (.bib, RIS, CSL JSON) i u ZIP LaTeX paketa | Danas izvoz izvora postoji, ali LaTeX paket ne nosi `.bib` | Overleaf, Zotero | B | - |
| Zotero/Mendeley sinkronizacija (CSL JSON ili Zotero API, samo čitanje) | Studenti već imaju knjižnicu | Overleaf (plaćena integracija preko `.bib`), Word dodatak | B | SRV |
| Prikaz popisa: ponovljeni autor kao „———” ili „—.” (Chicago, MLA), izbor sortiranja | Stilovi to traže | CSL `subsequent-author-substitute` | C | - |

## 2. Fusnote

Sada: `footnote/` (model, `FootnoteHost`), inline atom `footnote` s `text`; `bibliography/student/footnote-list.ts`; LaTeX `\footnote{}`.

Slabosti: tekst je jedan odlomak čistog teksta (`prepareFootnoteText` pretvara prijelome u razmak, nema kurziva ni poveznice); nema navoda iz popisa izvora u bilješci (pravo i povijest pišu bilješke s navodima); brojanje globalno od 1 (nema ponovnog brojanja po poglavlju); nema krajnjih bilješki; ne može se pozvati na bilješku iz teksta („vidi bilj. 5”); LaTeX izvoz bilješku escapea kao običan tekst; brojanje riječi ne broji bilješke (namjerno).

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Oblikovan tekst u bilješci (kurziv za naslove, indeksi, poveznica), ostaje jedan odlomak | Naslovi djela se pišu kurzivom; sad ih student ne može označiti | Word, Google Docs: pun tekst u bilješci | A | S, W |
| Navod iz popisa izvora unutar bilješke (atom `citation` u bilješci) | Chicago i pravni stilovi: bilješka je navod; veže se na popis i provjeru necitiranog | Zotero u Wordu, Chicago notes-bibliography | A | S, W |
| Generator bilješke iz izvora: puni oblik prvi put, skraćeni poslije, „isto” (ibid.) | Ručno pisanje skraćenih oblika je izvor grešaka | Zotero Chicago notes, Word dodatak | B | S |
| Ponovno brojanje po poglavlju i izbor „krajnje bilješke” (po poglavlju ili na kraju) | Zahtjev nekih fakulteta i MLA | Word: Footnote and Endnote dijalog | B | S, W |
| Poveznica na bilješku iz teksta (unakrsna referenca na fusnotu) | Pravo i humanistika: „vidi bilj. 12” mora ostati točno nakon umetanja | Word NOTEREF | B | S |
| Prikaz svih bilješki u bočnoj ploči s uređivanjem tamo | Dugi rad s 150 bilješki; popis već postoji kao `footnote-list` | Google Docs, Scrivener (Inspector) | C | - |
| LaTeX: bilješka s oznakama i `\footnote` bez gubitka znakova; provjeriti `\footnote` unutar tablice (traži `\footnotemark`) | Pad kompilacije u tablici | Overleaf upozorenje | C | - |

## 3. Unakrsne reference i numeracija

Sada: `editor-core/src/editor/cross-references.ts` (poglavlja, tablice i slike kao „Tablica n”, „Slika n”, formule, ispisi koda, kutije: definicija, teorem, lema, korolar, primjer, napomena); u LaTeXu `\ref`.

Slabosti: brojevi su globalni po vrsti (nema „Slika 2.3” po poglavlju); prefiksi „Tablica”, „Slika”, „Ispis” upisani su u kod hrvatski; kutija „dokaz” nije cilj; komentar u `footnote-model.ts` još kaže da tablica i slika nema u shemi, a dvije funkcije `crossReferenceTargets` postoje (app i editor-core); u LaTeXu nepoznati cilj daje tekst „[referenca?]”, u editoru pokvarenu referencu treba vidljivo označiti i ponuditi popravak.

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Numeracija po poglavlju kao postavka rada (Slika 2.3, jed. (2.5), Teorem 3.1) | Zahtjev većine tehničkih i mnogih diplomskih radova | Word „Include chapter number”, LaTeX `\numberwithin` | A | W (S ako postavka) |
| Oblik navoda reference: „Slika 3”, „sl. 3”, samo „3”, „(3)”, plus „na str. 12” | Student bira stil rečenice; sad je jedan oblik | Word cross-reference dijalog (Reference type i For) | A | S |
| Vidljiv popis pokvarenih referenci (cilj obrisan) s popravkom u jednom koraku; Lekta ih broji | Brisanje slike tiho ostavlja mrtvu referencu | Word „Error! Reference source not found.” (loša poruka, pa nije uzor) | A | - |
| Nazivi prefiksa iz jezika rada (i18n), ne iz koda | Rad na engleskom treba „Figure 1” | Word i LaTeX babel | A | - |
| Jedan izvor istine za ciljeve (ukloniti staru funkciju u `footnote-model.ts`) | Dvije kopije se razilaze | - | C | - |
| Cilj „dokaz” i „sažetak” te reference na priloge | Nepotpun popis ciljeva | Word | C | S |
| LaTeX: `\autoref`/`cleveref` kad je prefiks poznat | Točne riječi u izvozu | cleveref | C | - |

## 4. Slike i tablice

Sada: `table/` (TableDialog, `table-edit.ts`, `table-ops.ts`: dodaj i briši redak i stupac, spajanje, zaglavlje, pruge, ležeća, boje ćelija; `paste-table.ts`, `table-chart.ts`), `image/` (veličina, izrez, potpis), popisi slika i tablica u `toc/sheetFigures`, `sheetTables`.

Slabosti: tablica je jedan atom, ćelije su čisti tekst do 1000 točaka koda, najviše 3000 ćelija; nema poravnanja stupaca (postoji `isNumeric` u `table-ops`, ali LaTeX uvijek `l`); nema bilješki ispod tablice (samo „izvor”); nema zaglavlja koje se ponavlja na sljedećoj stranici; nema oznaka ni formula u ćelijama; LaTeX izvoz piše `\begin{tabular}{|l|l|}` i ne zna za spajanja, boje ni dugu tablicu; potpis slike je jedan red; nema podslika.

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Poravnanje po stupcu (lijevo, sredina, desno, po decimalnoj točki za brojeve) | Brojke u tablici moraju biti poravnate; `isNumeric` već postoji | Word, Google Docs, LaTeX `siunitx` S stupci | A | S, W |
| Zaglavlje koje se ponavlja na svakoj stranici (opcija uz `header`) i zabrana prijeloma retka | Duge tablice u medicini i ekonomiji | Word „Repeat as header row”, LaTeX `longtable` | A | S, W |
| Bilješka ispod tablice (opća, označena slovom ili zvjezdicom) uz „izvor” | Znanstvene tablice nose bilješke; sad samo izvor | APA table notes, Word | B | S, W |
| Oblikovanje u ćeliji (kurziv, indeks, eksponent) i formula u ćeliji | Kemijski nazivi, jedinice, p vrijednosti | Word, Google Docs | B | S, W |
| LaTeX tablica koja poštuje spajanja, poravnanje i zaglavlje (`multirow`, `multicolumn`, `longtable`, `booktabs`) | Izvezena tablica danas ne liči na onu u editoru | Pandoc, Overleaf | A | - |
| Uvoz tablice iz CSV, TSV i zalijepljenog Excela s pregledom (zalijepi već postoji) | Brz unos podataka; planirano kao ED-OGL, treba proširiti na odvajače | Word, Docs | B | - |
| Podslike (a, b) i zajednički potpis | Biologija, arhitektura, umjetnost | Word tablica, LaTeX `subcaption` | B | S, W |
| Popis slika i tablica: potpuni naslov, kratki naslov za popis (kao `\caption[kratki]{dugi}`) | Dug potpis ne smije u popis | Word „Table of Figures”, LaTeX | C | S |
| Alt tekst obvezno upozorenje u Lekti, ne samo polje (ED-OGL-21 planira polje) | Pristupačnost i zahtjev nekih fakulteta | Word Accessibility Checker | B | - |
| Granica 3000 ćelija i 1000 znakova: poruka što se dogodilo i prijedlog (dijeli tablicu) | Student lijepi veliku tablicu i ne zna zašto ne ide | Word nema granicu, ali Docs ima | C | - |

## 5. Formule (KaTeX, mhchem, SI jedinice)

Sada: `formula/render.ts` (KaTeX 0.16.22, `trust` isključen, mhchem), `units.ts` (`\SI`, `\num`, `\pu`), `templates.ts`, `FormulaDialog.tsx`, korak računa s `\tag`.

Slabosti: neuspjela formula vraća `{ html: "", ok: false }` bez poruke KaTeX greške (student ne zna gdje je pogrešno); jedinice samo s decimalnim zarezom; nema vlastitih makroa po radu; nema kopiranja kao LaTeX/MathML; nema vizualnog unosa; ograničenja (`limits.ts`) javljaju samo ok/ne.

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Poruka greške s mjestom (KaTeX `ParseError.position`) i predložak popravka | Pisanje TeX-a bez poruke je najčešći razlog odustajanja | Overleaf označi redak; MathLive pokaže grešku | A | - |
| Vizualni unos (MathLive, MIT) uz TeX prikaz | Studenti bez TeX-a; planirano kao praznina B | Word equation editor, Docs equation toolbar | B | - |
| Decimalni zarez ili točka po jeziku rada u `\num` i `\SI` | Rad na engleskom traži točku | siunitx `output-decimal-marker` | A | - |
| Kopiraj kao LaTeX, MathML i sliku | Prijenos u Word i prezentaciju | Docs, Word (MathML) | B | - |
| Makroi rada (vlastite oznake poput `\R`) u jednom prozoru, s ograničenjem sigurnosti | Ponavljane oznake; `maxExpand` već brani | KaTeX `macros`, Overleaf preambula | C | S |
| Numeracija jednadžbi po poglavlju i prikaz „(2.5)” uz formulu, odvojena od `\tag` koraka računa | Vidi odjeljak 3 | Word | B | S |
| Izvoz formule u Word kao OMML (ne slika) | Mentor često dorađuje u Wordu | Pandoc OMML | A | W |
| Provjera pristupačnosti: MathML izlaz zadržati i testirati čitač | KaTeX već daje `htmlAndMathml` | - | C | - |

## 6. Kod s isticanjem

Sada: `code-block/` (highlight.js jezgra, 7 jezika: c, html, java, javascript, python, r, sql), brojevi redaka, potpis, `code-run/`.

Slabosti: popis jezika postoji u dvije kopije (shema `CODE_LANGUAGES` i `highlight.ts`), pa svaki novi jezik traži promjenu sheme; LaTeX `LISTING` isto ima 7; nema isticanja redaka, preklopa predugog koda, ni oznake „sažeto”; nema tema za ispis (crno-bijelo).

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Više jezika (C++, C#, TypeScript, MATLAB, bash, Rust, Go, PHP, Kotlin, Swift, Julia, VHDL, Verilog, assembler) uz učitavanje po potrebi | Računarstvo i elektrotehnika; highlight.js ih ima; dodavanje traži samo shemu | Overleaf `minted`, Word nema | A | S |
| Jedna lista jezika (generirati iz sheme) | Kopije se razilaze | - | B | S |
| Isticanje pojedinih redaka i raspon brojeva redaka | U radu se objašnjava „redak 12” | `listings`, `minted` | C | S |
| Crno-bijela tema za ispis i PDF/A | Ispis na laserskom pisaču | minted style | B | - |
| Prelom dugog retka s oznakom i vodoravno pomicanje u pregledu | Lom retka pokvari značenje | Docs, Overleaf | C | - |
| LaTeX: `listings` s UTF-8 (hrvatski znakovi u komentarima) i `minted` kao izbor | `lstlisting` ne zna č, ć, š bez postavki | Overleaf | B | - |

## 7. Teoremi i definicije

Sada: shema `box` (definicija, teorem, lema, korolar, primjer, napomena, dokaz), LaTeX okoline `definicija`, `teorem`, …; reference kao „Teorem n” (cross-references).

Slabosti (provjeriti): brojač po vrsti, ne zajednički kao u amsthm `[theorem]`; nema imenovanog teorema („Pitagorin teorem”); „dokaz” bez oznake kraja; nema popisa teorema.

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Opcionalni naslov kutije („Teorem 2 (Pitagora)”) i kraj dokaza (znak ∎) | Standard matematičkog pisanja | amsthm | A | S, W |
| Izbor brojača: zajednički (Teorem 1, Lema 2) ili po vrsti | Kategorije se razlikuju po struci | amsthm | B | S |
| Numeracija po poglavlju (vidi odjeljak 3) | Zahtjev struke | amsthm | B | S, W |
| Popis definicija i teorema u ploči strukture | Pregled za učenje i obranu | Scrivener, Typst outline | C | - |
| Referenca na kutiju s imenom u zagradi | Čitljiviji tekst | cleveref | C | S |

## 8. Naslovi, sadržaj i ploča strukture

Sada: `toc/` (sadržaj iz jedne projekcije poglavlja), `outline` u editor-core, `chapter-length/` (ciljevi duljine po poglavlju, mjerila, plan rada), `skeleton/`; sučelje prikazuje do 3 razine.

Slabosti: u ploči se sadržaj kopira kao tekst; razina 4 i dublje je skraćena na 3 u prikazu (`Math.min(3, …)`); nema numeriranja bez broja (sažetak, literatura, prilozi) kao postavke; nema statusa poglavlja (nacrt, gotovo) kao u Scrivener.

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Poglavlja bez broja (sažetak, zahvale, literatura, prilozi) kao svojstvo naslova | Svaki predložak ih traži; ujedno temelj za priloge A, B | Word „Heading (not numbered)”, LaTeX `\section*` | A | S, W |
| Status poglavlja (nacrt, za pregled, gotovo) u ploči uz brojke riječi | Scrivener-stil planiranje; veže `chapter-length` | Scrivener status | B | S |
| Sadržaj s brojevima stranica u pregledu i izvozu (ED-OGL-24 planira izvoz) | Sadržaj bez stranica je tek polovica | Word TOC polje | A | W |
| Prikaz 4. razine u ploči (ili upozorenje „dublje od 3”) | Tiho skraćivanje zbunjuje | Word, Docs | C | - |
| Provjera preskočene razine (H1 pa H3) kao nalaz Lekte (`heading-structure` već postoji u Lekta paketu) | Pristupačnost i struktura | Word Accessibility Checker | B | - |
| Mapa rada: sažetak jednim retkom po poglavlju | Brza orijentacija mentora i studenta | Scrivener Corkboard | C | S |

## 9. Sažetak na dva jezika i ključne riječi

Sada: `skeleton/` (kostur rada sa sažetkom, summary i ključnim riječima), oznaka `lang` u shemi. Provjeriti: provjera duljine i broja ključnih riječi.

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Automatska oznaka jezika (`lang`) za cijeli summary i ključne riječi na engleskom, pravopis po jeziku | Pravopis ne smije označiti engleski tekst kao pogrešku | Word proofing language po odlomku | A | - |
| Provjera: broj riječi sažetka prema pravilu fakulteta, 3 do 5 ključnih riječi, podudarnost broja ključnih riječi hr i en | Najčešća formalna greška pri predaji | Paperpal tehnička provjera, pravila fakulteta u Lekti | A | - |
| Ključne riječi kao popis (oznake) s upozorenjem kad riječ ne stoji u tekstu | Doprinosi pretraživosti | Docs, Word metapodaci | C | S |
| Metapodaci dokumenta (naslov, autor, jezik, ključne riječi) upisati u izvezeni PDF i Word | Repozitoriji (DABAR) čitaju metapodatke | Word, LaTeX `hyperref` | B | W |

## 10. Kratice

Sada: `abbreviations/abbreviations.ts`: popis iz teksta (2 do 9 velikih slova ili znamenki u zagradi), puni naziv pogađa iz početnih slova do 10 riječi unatrag; ručno upisani nazivi čuvaju se u `localStorage` po osobi i radu.

Slabosti: zapis je samo u pregledniku (gubi se na drugom računalu, ne ide u izvoz ni povijest); ne radi bez zagrade; ne otkriva upotrebu prije definicije ni nedosljednu upotrebu; množina („EU-a”) ne razlikuje; ne ide u izvoz kao stranica „Popis kratica”.

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Spremiti nazive kratica u dokument (ili metapodatke rada), ne u `localStorage` | Gubitak podataka i nema u izvozu | LaTeX `glossaries`, Word polja | A | S ili SRV |
| Upozorenje: kratica upotrijebljena prije definicije ili definirana pa nikad upotrijebljena | Pravilo svih priručnika; lako izvedivo iz iste liste | Grammarly, Paperpal provjera kratica | A | - |
| Popis kratica kao stranica u izvozu (PDF, Word, LaTeX) | Fakulteti ga traže prije sadržaja | LaTeX glossaries | A | W |
| Pojmovnik (pojam i opis), povezan s kraticama | Isti mehanizam, struka s puno pojmova | Word, Scrivener | C | S |
| Prepoznavanje i bez zagrade, plus množinski i padežni oblici | Točniji popis | - | C | - |

## 11. Komentari i rad s mentorom

Sada: `comments/` (uloge student, nastavnik, suradnik; vrste must, sugg, q, praise; mjesto je citat s pozicijom i znakom „izgubljeno”; odgovori; predlošci; prijedlog teksta koji student prihvaća ili odbija; ponavljanje nakon predaje `earlier-place`), `mentor/` (ploča obrane, pripreme, runde).

Slabosti: mjesto komentara je tekst (`from`, `to`, `quote`), pa komentar na sliku, tablicu, formulu ili bilješku nije moguć (provjeriti u `Place`); prijedlog zamjene vidi se samo na ploči, ne u tekstu (ispravak 22. 12.: prihvaćanje već stvarno mijenja označeni dio, vidi `G-pracene-izmjene.md`); nema izvoza komentara; nema @spominjanja, ni „riješeno” filtera s povijesti (planirano kao ED-OGL-22).

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Komentar na blok (slika, tablica, formula, kutija) i na bilješku | Mentor komentira tablicu češće nego rečenicu | Word, Docs | A | S |
| Prijedlog kao stvarna zamjena označenog teksta s prikazom prije i poslije i prihvaćanjem u jednom koraku; prihvaćanje se bilježi kao unos „iz prijedloga mentora” | Zamjena i unos u evidenciju već postoje (ispravak 22. 12.); nedostaje prikaz u tekstu i pisanje izravno u tekst | Docs suggesting mode, Word Track Changes, Overleaf tracked changes | A | S, K |
| Izvoz komentara u Word (komentari u `.docx`) i ispis s margina | Mentori često rade u Wordu | Word, Docs | B | W |
| Filtriranje „riješeno”, „traži odgovor”, po poglavlju, po vrsti uz brojke (dio već postoji) i spremljene prikaze | Dug rad ima stotine komentara | Docs, Word | B | - |
| Podsjetnik i rok uz komentar tipa „obavezno” (`must`), vidljiv u ploči roka | Veže na plan rada | Linear/Asana stil | C | SRV |
| Bilješka mentora za sebe (privatna) odvojena od vidljive studentu | Mentor ne želi sve pokazati | Docs (ne), Scrivener (da) | C | S, SRV |

## 12. Lekta (pravopis, stil, nalazi)

Sada: `host/editor/lekta/` (`lektaCheck`: riječi, odjeljci, izvori, navodi, nepotpuni izvori), `spelling/` (kontroler pravopisa), `format-check/`, paket `packages/lekta` (duboke provjere nad .docx datotekom: numeracija naslova, tipografija, sinkronizacija navoda i popisa, DOI i veze, spojene ćelije, pravne bilješke, struktura sažetka, popravci `check-fixer-map`).

Slabosti: paket ima desetke pravila, ali editorski prozor ih ne pokreće nad živim dokumentom (radi na docx); snimka se čita jednom pri otvaranju; nalazi nemaju mjesto u tekstu s podcrtavanjem i popravkom jednim klikom; nema stilskih savjeta (dugi odlomci, pasiv, ponavljanje riječi) ni razine strogosti.

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Pokrenuti postojeća pravila Lekta paketa nad modelom dokumenta (JSON), ne nad docx; isti nalazi u editoru | Najveći pojedinačni dobitak bez novog pravila | Word Editor, Grammarly, Paperpal | A | - |
| Nalazi vezani za mjesto u tekstu (blago podcrtavanje, kartica s objašnjenjem i „Popravi”) | Danas lista bez veze s tekstom | Grammarly, Writefull, Word Editor | A | - |
| Pokretanje po bloku (promijenjeni odlomak, s odgodom) bez serijalizacije cijelog dokumenta | Pravilo „ne serijaliziraj pri tipki” poštuje se i dalje | Grammarly inkrementalno | A | - |
| Nalazi po razini (greška, savjet, informacija) i isključivanje pravila za rad; zapamćeno po radu | Studentu smetaju savjeti koji ne vrijede za žanr | Grammarly goals, LanguageTool | B | - |
| Provjera akademskog stila: ponavljanje riječi, prekratki i predugi odlomci, nejasan zamjenik, „vrlo/jako”; bez generiranja teksta | Stil bez AI pisanja; u skladu s pravilima proizvoda | Writefull Language Check, Paperpal | B | - |
| Provjera usklađenosti: navod u tekstu bez zapisa, zapis bez navoda, godina u tekstu i popisu (`citation-bibliography-sync` već postoji) | Najčešća formalna greška | Zotero, Word | A | - |
| Pravopisni rječnik rada: riječi koje student označi kao „dobre” čuvaju se u radu i među radovima | Stručni nazivi i imena | Word, Docs rječnik | B | SRV |
| Višejezična provjera (en, de, itd.) po oznaci `lang` | Rad na engleskom | LanguageTool | B | - |
| Statistika čitljivosti prilagođena hrvatskom (duljina rečenica, riječi po rečenici) | Uvid bez „ocjene” | Grammarly, Hemingway | C | - |

## 13. Brojanje riječi i ciljevi

Sada: `editor-core/src/document/document/word-count.ts` (riječi odvojene razmakom po bloku, bilješke se ne broje), `chapter-length/` (ciljevi po poglavlju, `milestone-stages`, `work-plan`), `writing-pace/`, `writing-session/`.

Slabosti: jedno pravilo za sve; ne razlikuje što se računa (literatura, tablice, bilješke, prilozi, sažetak) iako fakulteti to propisuju; nema znakova s razmacima i bez njih ni autorskog arka i kartice (hrvatska norma); tablice, potpisi i kutije vjerojatno nisu uključeni (provjeriti na v4); razdvajanje po `\s+` ne vrijedi za jezike bez razmaka.

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Pravilo brojanja po profilu fakulteta (uključi ili izostavi: literaturu, bilješke, tablice, prilog, sažetak), prikazano u pojedinosti | Ograničenje „najviše 10 000 riječi” ima definiciju | Word „Include textboxes, footnotes”, Overleaf texcount | A | - |
| Znakovi s razmacima i bez, kartica (1800 znakova) i autorski arak (30 000 znakova) | Hrvatski fakulteti često zadaju duljinu u karticama | Word statistika | A | - |
| Ciljevi po poglavlju i ukupno uz predviđanje rokom („još 340 riječi dnevno”) | Plan rada već postoji, spojiti s rokom predaje | Scrivener targets, Word nema | B | SRV |
| Brojanje odabranog dijela | Uobičajeno | Word, Docs | B | - |
| Trajna statistika bez ocjenjivanja: broj riječi je pomoć, ne dokaz (dosadašnje načelo zadržati) | Ustav i pravila evidencije | - | - | K (ne diraj) |

## 14. Povijest, verzije i usporedba

Sada: `work-history/` (`WorkHistoryDialog`, usporedba s trenutnim tekstom: najdulji zajednički niz po blokovima, pa po riječima), `import/CloudVersions`; ED-OGL-20 (Ctrl+S ručna verzija), ED-OGL-26 (usporedba predaja) planirani.

Slabosti: usporedba je samo tekst (ne vidi promjenu oblikovanja, formula, navoda, slika, tablica); nema detekcije premještenog odlomka; nema imena verzija ni bilješke; prikaz „samo promijenjeno” postoji; nema usporedbe dvije proizvoljne verzije.

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Usporedba dvije proizvoljne verzije (ne samo s trenutnom) | Student uspoređuje predaju 1 i 2 | Docs „Version history”, Word Compare | A | SRV |
| Imenovane verzije s bilješkom („prije mentora”) | Planirano kao Ctrl+S; dodati naziv i bilješku | Docs named versions | A | SRV |
| Usporedba atoma: navod, formula, slika, tablica (promjena prikazana, ne izostavljena) | Promjena formule danas je nevidljiva | Word Compare (tablice i polja) | B | - |
| Prepoznavanje premještenog odlomka | Preuređivanje poglavlja ne smije izgledati kao brisanje i dodavanje | diff-match-patch semantika, Word Compare „moved” | B | - |
| Prikaz promjena po autoru i po danu | Timski rad | Docs | C | SRV |
| Vraćanje samo jednog poglavlja iz verzije | Vraćanje cijelog rada je preoštro | Scrivener snapshots | B | S, K |

Napomena: svaka promjena koja dira vraćanje, evidenciju ili dokaze o pisanju ide kroz kritični tok i neovisni pregled.

## 15. Izvoz i ispis (PDF, PDF/A, Word, LaTeX) i profili fakulteta

Sada: `export/` (PDF jedan GET, priprema za referadu s PDF/A i provjerom SHA-256 preko poslužitelja), `stem/latex*.ts` (LaTeX paket u ZIP), Word preko poslužitelja (`export?format=docx`), `page-format/` (margine, brojevi stranica, rimske uvodne stranice iz pravila profila), `paged/` (straničenje u pregledu), `skeleton/`.

Slabosti: u `preparation.ts` rute još nisu u `@ductura/contracts` (TODO ugovor); LaTeX: navodi su običan tekst (`texEscape(inText(...))`), nema `\cite` ni `.bib`; `\usepackage[croatian]{babel}` je fiksno (oznake `lang` samo kurziv); margina fiksno 2,5 cm i profil fakulteta (font, razmak, margine) ne ulazi u LaTeX; fusnota je običan tekst; slika bez datoteke postaje okvir s napomenom; tablica `l|` bez spajanja; nije jasno nosi li Word izvoz prave bilješke, polja (SEQ, REF, TOC) i stilove naslova (otvoreno u prvom istraživanju).

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Word izvoz s pravim Wordovim elementima: stilovi Heading 1..3, bilješke, SEQ polja za potpise, REF za reference, TOC polje, popis slika, ugrađeni OMML | Word je zadani format fakulteta; mentor dorađuje | Pandoc docx, Word | A | W, SRV |
| Profil fakulteta ulazi u sve izvoze (margine, font, razmak, veličina, naslovnica, brojevi stranica) jednako u PDF, Word i LaTeX | Danas LaTeX ima fiksne postavke | Overleaf predlošci fakulteta | A | W |
| Provjera „jednako na ekranu i u PDF-u” (paged pregled naspram poslužiteljskog PDF-a) kao automatski test s tolerancijom | Student mora vidjeti što predaje | Typst (jedan motor), Word | A | SRV |
| LaTeX: stvarni navodi (`\cite` ili `biblatex`) i `.bib` u paketu; stil iz CSL ili BibLaTeX prema profilu | Dobiven rad je urediv u Overleafu | Overleaf, Zotero | B | - |
| LaTeX: `babel` prema jeziku rada i `lang` oznaka po odlomku; UTF-8 i T1 već postoje | Rad na engleskom, njemačkom | Overleaf | B | - |
| Prije izvoza pregled „spremno za predaju”: nalazi Lekte, nerazriješeni komentari, pokvarene reference, prazne slike | Jedan zaslon prije predaje | Word Document Inspector | A | K (predaja) |
| PDF/UA (označeni PDF), jezik dokumenta i alt tekst | Pristupačnost; planirano kao B praznina | Word „Save as PDF with tags” | B | SRV |
| Naslovnica kao predložak s poljima (fakultet, mentor, datum) iz profila | `lekta/title-pages` već ima provjere; spojiti | Word predlošci, Overleaf | B | S |
| Izvoz po poglavlju ili odabranom dijelu | Slanje samo poglavlja mentoru | Scrivener Compile | C | - |

## 16. Uvoz (.docx, Google Docs, tekst, ipynb)

Sada: `import/` (dijalog: odabir, pregled, potvrda; docx i pdf do 2 MB preko poslužitelja; ipynb u pregledniku), `gdocs/`, `import-text/`, `paste-source/` (izvor lijepljenja), oznaka `imported`.

Slabosti: `editorContent` mapira samo oblikovanje bold i italic (indeks, eksponent i poveznice se gube); u pregledu se broje bilješke i tablice, ali valja provjeriti stvarno umetanje; Zotero i Mendeley polja iz Worda (`ADDIN ZOTERO_ITEM`, nose CSL JSON) se ne pretvaraju u izvore; slike, formule (OMML), komentari i praćene promjene iz Worda nisu spomenuti; granica 2 MB je mala za docx sa slikama; ipynb ne uvozi izlaze.

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Čitanje Zotero i Mendeley polja navoda iz .docx i pretvorba u izvore i atome navoda | Student s gotovim radom u Wordu dobiva popis literature bez prepisivanja | Zotero „Import from Word”, Pandoc `--citeproc` | A | S, SRV |
| Oblikovanje: indeks, eksponent, poveznica, podcrtano, popisi, razine popisa | Gubitak oblikovanja je prva zamjerka uvozu | Pandoc, Docs | A | S |
| Slike i OMML formule iz .docx (sa dodjelom potpisa i alt teksta) | Rad sa slikama ne smije izgubiti slike | Pandoc, Docs | B | S, SRV |
| Komentari iz Worda kao komentari u radu (bez praćenih promjena) | Mentor je već komentirao u Wordu | Docs uvoz | B | S |
| Veća granica (npr. 10 MB) uz skeniranje na poslužitelju i upozorenje o veličini | 2 MB je malo | Docs 50 MB | B | SRV |
| Bolji izvještaj uvoza: što je prevedeno, što izostavljeno, s brojem po vrsti (postoji `omitted`) i mjestom | Student zna što ručno dovršiti | Pandoc upozorenja | A | - |
| Lijepljenje iz Docs, Worda i weba s očuvanjem navoda i bilješki; poruka „izvor lijepljenja” (postoji) proširiti | Najčešći put unosa | Docs paste | B | - |
| ipynb: slike izlaza i tablice (rezultati) uz izbor | Analiza podataka u radu | Jupyter nbconvert | C | S |

## 15 najvećih dobitaka

1. Pokrenuti postojeća pravila Lekta paketa nad živim modelom dokumenta i prikazati nalaze uz mjesto u tekstu (odjeljak 12). Najviše vrijednosti uz najmanje novog koda.
2. Word izvoz s pravim stilovima naslova, bilješkama, poljima i OMML formulama (odjeljak 15). Presudno za predaju.
3. Uvoz .docx: Zotero/Mendeley polja pretvoriti u izvore, očuvati oblikovanje (odjeljak 16).
4. Izvori: opuštena obavezna polja, doi/isbn/edition i robustan BibTeX/CSL JSON uvoz s izvještajem po zapisu (odjeljak 1).
5. Dohvat izvora po DOI i ISBN preko poslužitelja (odjeljak 1; SRV).
6. Tablica: poravnanje stupaca, zaglavlje koje se ponavlja, bilješka ispod tablice; LaTeX koji poštuje spajanja (odjeljak 4).
7. Fusnote s oblikovanjem i s navodom iz popisa izvora, te generator skraćene bilješke (odjeljak 2).
8. Numeracija po poglavlju i izbor oblika reference; popis pokvarenih referenci (odjeljak 3).
9. Profil fakulteta ulazi u sve izvoze jednako (margine, font, razmak, naslovnica), uz test jednakosti ekrana i PDF-a (odjeljak 15).
10. Brojanje po pravilu fakulteta, znakovi, kartica i autorski arak (odjeljak 13).
11. Kratice u dokumentu umjesto u `localStorage`, provjera definicije prije upotrebe i stranica u izvozu (odjeljak 10).
12. Prijedlozi mentora kao stvarne zamjene teksta s prihvaćanjem u jednom koraku (K) i komentar na blokove (odjeljak 11).
13. Navod s više izvora, prefiksom, sufiksom i „bez autora” (odjeljak 1).
14. Provjera „spremno za predaju” prije izvoza (odjeljak 15; K).
15. Formule: poruka greške s mjestom, decimalni zarez ili točka po jeziku rada, vizualni unos (odjeljak 5).

## Izvori (URL)

- Citation Style Language, stilovi i licenca (CC BY-SA 3.0, obveza navođenja CSL projekta): https://github.com/citation-style-language/styles/ i https://citationstyles.org/developers/
- CSL u Wikipediji (oko 9000 stilova, oko 1700 jedinstvenih): https://en.wikipedia.org/wiki/Citation_Style_Language
- Crossref REST API, polite pool i ograničenja: https://crossref.org/documentation/retrieve-metadata/rest-api/access-and-authentication/ i https://community.crossref.org/t/rest-api-pools-which-to-use-and-when/15317
- Typst bibliografija (Hayagriva i CSL): https://typst.app/docs/reference/model/bibliography
- Word, zaglavlje tablice koje se ponavlja: https://support.microsoft.com/en-US/Word/repeat-table-header-on-subsequent-pages
- Overleaf, praćene promjene i komentari u rich text editoru: https://www.overleaf.com/blog/the-updated-rich-text-editor-simplifies-team-collaboration
- Overleaf, integracije s Zoterom i Mendeleyem: https://docs.overleaf.com/integrations-and-add-ons/reference-manager-integrations
- Ne dohvaćeno pretragom (znanje o alatima, treba provjeriti prije odluke): Word cross-reference dijalog, Zotero „Add by identifier”, Google Docs suggesting mode i version history, Grammarly, Paperpal, Writefull, Scrivener, amsthm, siunitx, glossaries, Pandoc.
