# Editor: plan zadataka po valovima (faza F, 19. 12. 2026.)

Daniel je 19. 12. odlučio da u plan ide apsolutno sve iz drugog kruga istraživanja (A, B, C, D). Ovaj plan pretvara prijedloge u zadatke ED-POB-NN (poboljšanja postojećeg) i ED-NOV-NN (nove funkcije). Nastavlja se na `../editor-funkcije-istrazivanje.md` (ED-FAK, valovi 1 do 4), na ED-STU-01..18 iz `prijedlozi-student-karta.md` (odjeljak „Editor (radni prostor)”) i na ED-OGL-20..27. Kružni izbornik (E) je već predložen kao ED-KRUG-01 i ovdje se samo koristi kao ovisnost.

**Dopuna 22. 12. 2026.:** nakon pregleda što uređivaču još nedostaje prema Wordu, Daniel je odlučio da sve ide u ovaj plan, a ne u zaseban. Sedam postojećih zadataka je prošireno, a dodani su ED-POB-62 do 75 (odjeljak 10a). Plan je tada imao 132 zapisa u `F-red.json`: 95 WEB i 37 SRV.

**Dopuna 23. 12. 2026.:** na zahtjev korisnika dodani su ED-POB-76 do 102 (odjeljak 10b): pomicanje i uređivanje izravno na listu te krug na klik, uz alat ili prozor kao drugi put. Plan je tada imao 161 zapis: 122 WEB i 39 SRV.

**Druga dopuna 23. 12. 2026.:** na zahtjev korisnika dodani su ED-POB-103 do 162 (odjeljak 10c): literatura koja ide sama po fakultetu, sve što Word i LibreOffice imaju za akademsko pisanje i alati za sve struke. Zadatak je dobilo i svih devet prijedloga koji ga nisu imali. Plan je tada imao 256 zapisa: 182 WEB i 74 SRV.

**Treća dopuna 23. 12. 2026.:** na zahtjev korisnika dodani su ED-POB-163 do 181 (odjeljak 10d): popravci slabih mjesta Lekte, pet stvari iz Lekte koje editor još nema i deset novih provjera. Plan sada ima 277 zapisa: 201 WEB i 76 SRV.

## 1. Pravila plana

- Repo je za sve zadatke WEB. Putanje su kratice: `H` = `packages/app/src/host/editor`, `EC` = `packages/editor-core/src`, `LK` = `packages/lekta/src`.
- Jedan zadatak je jedan PR, oko 400 redaka koda. Što bi prešlo granicu, već je razdvojeno u dva zadatka.
- **Kritično (da)** je svaki zadatak koji dira evidenciju, predaju, lijepljenje, drop, sukob kartica, oporavak ili diktat u tekst, te svaki koji dira prijavu, sesije, prava ili migracije baze (`db/main/migrations`). SRV par s migracijom je kritičan i kad njegov WEB dio nije. Takav PR traži ODOBRENO neovisnog pregleda na točnom headu (CLAUDE.md §4).
- **Vizualni (da)** znači da se radi samo lokalno (Design Studio, Lab-editor ili Graditelj), uz snimke na 1440, 1250, 1050 i 400 px prije SPREMAN. Izgled ostaje ogledni rad, sve dodatno ide u prozor.
- **SRV par** je zadatak `ED-xxx-NN-SRV` za Poslužitelja. Otvara se samo kad se mijenja ugovor, migracija, Word izvoz ili uvoz, ili DOI dohvat. WEB dio ne počinje prije ugovora.
- **SRV par bez migracije:** POB-38, 42, 47, 48, 51, 53, 58 i NOV-07, 08, 17, 19, 21 mijenjaju samo izvoz ili njegov ugovor. Isto vrijedi za POB-65, 66 i 74, a POB-62, 64, 90 i 101 mijenjaju ugovor, bez migracije. Ako se pokaže da migracija ipak treba, zadatak staje i postaje kritičan.
- Ovisnosti o ED-FAK navode se ID-em iz `red.json` (skraćeno `ED-FAK-01` do `ED-FAK-10`, puni ID je u tablici niže). Broj praznine (#) je iz `editor-funkcije-istrazivanje.md`.
- Svi valovi počinju tek nakon ED-OGL-11..27 i ED-KRUG-01. Redoslijed unutar plana: prioritet A ide u ranije valove, B i C kasnije. Isto vrijedi za SRV parove. Valovi 6 do 13 nastavljaju numeraciju istraživanja; ED-FAK u `red.json` ima valove 1 do 4, a val 5 ne postoji.
- **Redoslijed valova je preporuka.** Obvezne su samo ovisnosti u polju `deps` u `F-red.json`: svaki zadatak čeka ED-OGL-27 i ED-KRUG-01, a ostalo samo ako je navedeno. Stupac „Ovisi o” u pregledu valova opisuje temu vala i ne blokira pojedini zadatak.
- **Iznimka od početnog uvjeta:** POB-62, 63 i 64 sa svojim SRV parovima te POB-75-SRV ne čekaju ED-OGL-27 ni ED-KRUG-01. Ne mijenjaju izgled, a o POB-64-SRV ovisi i opis slike iz ED-OGL-21.
- **Putanje SRV parova:** definicije ruta su u `server/contracts`, zajednički paket ugovora u `packages/contracts`, a migracije u `db/main/migrations`.

### ED-FAK u red.json

Veza ID-a i praznine izvedena je iz naziva zadatka, a opseg određuje opis u `red.json`.

| Val | ID | Praznina | SRV par |
|---|---|---|---|
| 1 | ED-FAK-01-WORD-IZVOZ | #11 | ED-FAK-01-SRV (spojen) |
| 1 | ED-FAK-02-CITATNI-STILOVI | #1 | |
| 1 | ED-FAK-03-CHICAGO-BILJESKE | #3 | |
| 2 | ED-FAK-04-PRAVNI-IZVORI | #2 | ED-FAK-04-SRV |
| 2 | ED-FAK-05-VRSTE-IZVORA | #4 | ED-FAK-05-SRV |
| 2 | ED-FAK-06-DOHVAT-IZVORA | #5 | ED-FAK-06-SRV (spojen) |
| 3 | ED-FAK-07-PSEUDOKOD | #7 | |
| 3 | ED-FAK-08-NUMERACIJA | #9 | |
| 4 | ED-FAK-09-ODJELJCI | #10 | |
| 4 | ED-FAK-10-RTL-JEZICI | #6, #12 | |

Praznine #8, #14, #15, #16, #18, #19, #20, #22, #23, #24, #25 i #34 od 23. 12. imaju zadatak u odjeljku 10c. Praznine #13 i #21 od 22. 12. pokrivaju POB-74 i POB-73. Zadaci plana na njih ne čekaju.

## 2. Pregled valova

| Val | Tema | Zadaci | Ovisi o |
|---|---|---|---|
| 6 | Interakcija, pristupačnost, mobitel, prikaz spremanja (bez sheme, bez evidencije) | POB-01..10 | ED-OGL-11..27, ED-KRUG-01 |
| 6 i 7, dopuna | Uvoz Worda, nova inačica rada, tablice i slike, načini prikaza | POB-62..71, 75 | odjeljak 10a |
| 6 do 10, dopuna | Rad izravno na listu i krug | POB-76..102 | odjeljak 10b |
| 8 do 16, dopuna | Literatura po fakultetu, Word i LibreOffice, sve struke | POB-103..162 | odjeljak 10c |
| 8, 9 i 12, dopuna | Lekta u editoru: popravci, prijenos iz Lekte, nove provjere | POB-163..181 | odjeljak 10d; L5 do L10 u Lekti |
| 7 | Lijepljenje, drop, sukob kartica, oporavak, zatvaranje, brzina (kritično) | POB-11..19 | val 6 (POB-12 nakon POB-11) |
| 8 | Lekta nad živim dokumentom i priprema predaje | POB-20..25, NOV-01..05 | ED-FAK-01 (Word izvoz) |
| 9 | Izvori, navodi i uvoz | POB-26..37 | ED-FAK-02 do 06 (stilovi, vrste izvora, dohvat), ED-FAK-10 (jezici) |
| 10 | Sadržaj dokumenta: fusnote, reference, tablice, formule, kod, teoremi, naslovi, kratice | POB-38..51 | ED-FAK-07, 08 i 10 (shema), ED-FAK-01 (Word) |
| 11 | Izvoz, povijest, rad s mentorom | POB-52..58 | ED-FAK-01 (Word), ED-FAK-09 (odjeljci) |
| 12 | Studij pisanja i vrste radova (nove funkcije) | NOV-06..16 | ED-FAK-04, 05, 07, 08 i 10 |
| 13 | Prilagodbe, niše, ostatak | POB-59..61, NOV-17..21 | ED-FAK-07 do 10 |

## 3. Val 6: interakcija i pristupačnost

| ID i naslov | Pokriva | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-01 Izbornik nad odabirom ovisi o vrsti odabira (poveznica, naslov, citat, slika, formula, tablica; bubble i nad atomom) | A-5, A-6 | `H/selection-bubble/bubble-model.ts`, `H/toolbar/context-button.ts` | ne | da | ne | ED-KRUG-01 (isti izvor radnji) |
| ED-POB-02 Pregled bez klika: hover i fokus kartica za navod, fusnotu, poveznicu, referencu; dvoklik na navod i fusnotu; dugi pritisak na dodiru; test hr riječi | A-1, A-8, A-16 | `H/footnote/`, `H/selection-bubble/`, novi `H/hover-preview/` | ne | da | ne | ED-OGL-25 |
| ED-POB-03 Odabir: Ctrl/Cmd+klik rečenica, Mod+Shift+strelice šire odabir, Esc odabire blok, Shift+strelica preko atoma | A-2, A-3, A-4, A-12 | `H/selection-bubble/selection-unit.ts`, `EC/editor/arrow-collapse.ts` | ne | ne | ne | ED-OGL-23 |
| ED-POB-04 Prečaci i paleta: pretraga po sadržanom tekstu i sinonimima, Mod+Shift+V u popisu, prozor popisa prečaca s pretragom, skok na poglavlje i oznaka trenutnog poglavlja | A-10, A-11, D-14, D-27 | `H/triggers/items.ts`, `H/commands/shortcut-definitions.ts`, `H/commands/palette.ts`, `H/left/ChapterPanel.tsx` | ne | da | ne | ED-KRUG-01 (prečac kruga je otvoreno pitanje, vidi odjeljak 13) |
| ED-POB-05 Traži i zamijeni bez razlike u dijakriticima i u fusnotama | A-15 | `H/find-replace/use-find-replace.ts`, `H/find/FindRow.tsx` | ne | ne | ne | |
| ED-POB-06 Trajna živa regija: najave promjena, stanja spremanja (samo pogreška, sukob, oporavak) i broja Lekta nalaza po zastoju | A-17, D-2, D-20 | `H/LocalDocument.tsx`, `H/lekta/`, `H/triggers/TriggerPopover.tsx` | ne (čita stanje) | ne | ne | |
| ED-POB-07 Pristupačnost editora: ručni prolaz NVDA i VoiceOver upisan u axe, test fokusa u prozorima, globalno smanjeno kretanje, visoki kontrast | D-13, D-19, D-21, D-22 | `H/shell/prototype-look.css`, `H/ogl-alati/typewriter.ts`, `e2e/` | ne | da | ne | POB-06 |
| ED-POB-08 Mobitel: `visualViewport` i traka iznad tipkovnice, provjera svih prozora na 400 px, e2e veličine dodirnih ciljeva | D-16, D-17, D-18 | `H/shell/prototype-look.css`, `H/selection-bubble/` | ne | da | ne | POB-02 |
| ED-POB-09 Stalna oznaka stanja spremanja i rečenica „Na uređaju, još nije na poslužitelju”, upozorenje u editoru prije odjave (tijek odjave i sesije se ne mijenjaju; ako bi trebalo, zadatak staje i postaje kritičan), traženje trajne pohrane | D-1, D-3 | `EC/sync/states.ts` (samo čitanje), `H/left/messages.hr.ts` | ne | da | ne | |
| ED-POB-10 „Nastavi gdje si stao”: položaj kursora po radu na uređaju | D-15 | `H/toolbar/bookmarks.ts`, `H/LocalDocument.tsx` | ne | da | ne | |

## 4. Val 7: lijepljenje, evidencija i brzina

Svaki zadatak osim POB-18 i POB-19 je kritičan. Izmjena teksta ide kroz `asAppChange` kao u `quotePasted`, a oznaka izvora (`paste`, `drop`) ostaje.

| ID i naslov | Pokriva | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-11 Lijepljenje: ponuda „Spoji retke PDF-a”, „Zalijepi kao običan tekst” (Mod+Shift+V), dojava „stilovi uklonjeni” | A-13 | `EC/editor/source.ts`, `H/paste-source/`, `H/paste-what/`, `EC/editor/storable-input.ts` | da | ne | ne | |
| ED-POB-12 Desni klik: blok „Lekta” na nalazu, „Zalijepi kao običan tekst”, „Poveži izvor”, „Pitaj nastavnika” | A-7 | `H/selection-bubble/TextMenu.tsx`, `H/toolbar/context-menu-model.ts`, `H/right/consult-request.ts` | da | da | ne | POB-11, ED-STU-08, ED-KRUG-01 |
| ED-POB-13 Povlačenje poglavlja u strukturi, zatim ručka bloka i Mod+Alt+strelice; drop ostaje događaj izvora | A-9 | `H/left/ChapterPanel.tsx`, `EC/editor/source.ts` | da | da | ne | |
| ED-POB-14 Poništi s imenom radnje; jedan korak poništava lijepljenje i ponudu, zapis ostaje | A-14 | `H/LocalDocument.tsx`, `H/paste-what/` | da | ne | ne | POB-11 |
| ED-POB-15 Sukob dviju kartica i uređaja za tekstni rad (zaključavanje i kanal), prozor usporedbe dviju verzija | D-4 | `EC/sync/conflict.ts`, `H/SheetPage.tsx` (obrazac), `EC/journal/` | da | da | POB-15-SRV (ako treba ugovor) | |
| ED-POB-16 Oporavak nakon pada: usporedba i „Zadrži oboje kao dvije inačice” | D-5 | `EC/sync/states.ts`, `H/import/CloudVersions` | da | da | ne | POB-15 |
| ED-POB-17 Spremanje pri `pagehide` i `visibilitychange` za glavni tekstni rad, test | D-6 | `H/DraftPanelHost.tsx`, `EC/journal/local-document-saver.ts` | da | ne | ne | |
| ED-POB-18 Stalni benchmark tipkanja na 100, 200 i 300 stranica; Lekta samo nad promijenjenim odlomcima, prekid pri tipkanju | D-7, D-9 | `e2e/`, `H/lekta/`, `H/right/UputeGroup.tsx` | ne | ne | ne | |
| ED-POB-19 `content-visibility` za stranice izvan vidljivog dijela (samo ako benchmark pokaže potrebu) | D-8 | `H/paged/`, `H/shell/prototype-look.css` | ne | da | ne | POB-18 |

## 5. Val 8: Lekta nad dokumentom i priprema predaje

NOV-02 ovisi o ED-FAK-01 (Word izvoz). Zadaci NOV-02 i NOV-05 traže ugovor Poslužitelja prije koda.

| ID i naslov | Pokriva | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-20 Pravila Lekta paketa nad modelom dokumenta (JSON, ne docx), pokretanje po bloku s odgodom. **Dopuna 22. 12.:** i gramatika, po promijenjenom odlomku, lokalno | B-Lekta-1, B-Lekta-3 | `LK/`, `H/lekta/lekta-check.ts`, `H/spelling/` | ne | ne | ne | POB-18 |
| ED-POB-21 Nalazi uz mjesto u tekstu: podcrtavanje, kartica s „Popravi”, razine, isključivanje pravila po radu. **Dopuna 22. 12.:** i gramatika se podcrtava u tekstu, uz „Popravi”, „Zanemari” i isključivanje; položaj nalaza je L-zadatak za Lektu (L8). **Dopuna 23. 12.:** podcrtavanje gramatike uključuje tek POB-164 | B-Lekta-2, B-Lekta-4 | `H/lekta/`, `H/format-check/` | ne | da | ne | POB-20, POB-06 |
| ED-POB-22 Pravopisni rječnik rada (riječi koje student označi kao dobre) | B-Lekta-7 | `H/spelling/` | ne | ne | POB-22-SRV | POB-20 |
| ED-POB-23 Provjere sažetka: broj riječi po pravilu fakulteta, 3 do 5 ključnih riječi, podudarnost hr i en, ključne riječi kao popis | B-Sazetak-2, B-Sazetak-3 | `H/skeleton/`, `LK/` | ne | ne | ne | POB-20 |
| ED-POB-24 Ciljevi po poglavlju uz predviđanje rokom („još 340 riječi dnevno”) | B-Brojanje-3 | `H/chapter-length/`, `H/writing-pace/` | ne | da | POB-24-SRV | |
| ED-POB-25 Zaslon „spremno za predaju” prije izvoza: nalazi Lekte, nerazriješeni komentari, pokvarene reference, prazne slike | B-Izvoz-6 | `H/export/preparation.ts`, `H/comments/` | da (predaja) | da | ne | POB-20, ED-STUD-PRIJE-PREDAJE (prozor „Prije predaje”) |
| ED-NOV-01 Provjera pristupačnosti dokumenta s „Popravi”: alt tekst slika, redoslijed naslova, zaglavlja tablica, jezik, MathML | C-1, B-Tablice-5, B-Naslovi-5, B-Formule-8 | `LK/` (novo pravilo), `H/image/`, `H/table/`, `H/formula/` | ne | da | ne | ED-OGL-21, POB-20 |
| ED-NOV-02 Metapodaci za repozitorij: ograničenja sažetka po jeziku, dvojezični naslov, ključne riječi na dva jezika, licenca, ograničenje pristupa; metapodaci u izvezenom PDF-u i Wordu | C-2, B-Sazetak-4 | `LK/title-pages/`, `LK/tools/title-page.ts`, `H/export/` | da (predaja) | da | NOV-02-SRV | POB-23, ED-FAK-01 |
| ED-NOV-03 Pravilo brojanja riječi po profilu, znakovi s razmacima i bez, kartica, autorski arak, brojanje odabranog, izjava o broju riječi | C-3, B-Brojanje-1, B-Brojanje-2, B-Brojanje-4 | `EC/document/document/word-count.ts`, `H/ogl-alati/word-count.ts`, `H/chapter-length/assignment-rules.ts` | ne | da | ne | |
| ED-NOV-04 Provjera osobnih podataka u dokumentu (imena, OIB, datumi, adrese), nalaz s „Idi na mjesto”, bez automatske izmjene | C-4 | `H/assistant-chat/personal-data.ts` (proširiti), `LK/` | ne | da | ne | POB-21 |
| ED-NOV-05 Upozorenje na ponovnu uporabu vlastitog ranije predanog rada, student odlučuje | C-5 | `LK/fingerprint/`, `H/export/` | da (evidencija, predaja) | da | NOV-05-SRV | ED-NOV-04 |

## 6. Val 9: izvori, navodi i uvoz

Ovisi o ED-FAK-04, 05 i 06 (vrste izvora i dohvat) te o ED-FAK-02 i 03 (stilovi i bilješke). ED-FAK-06-SRV je spojen u užem opsegu: DOI ili ISBN čita se iz same adrese, a adresa se ne otvara.

| ID i naslov | Pokriva | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-26 Izvor s manjkom polja ulazi s oznakom „nepotpuno”; polja doi, isbn, edition, translator, series, pages, accessed za sve vrste | B-Izvori-1, B-Izvori-2 | `H/bibliography/student/` (`toSource`, model), `EC/document/citation/` | ne | da | POB-26-SRV (ugovor, migracija) | ED-FAK-04, 05, 06 |
| ED-POB-27 Pravi BibTeX tokenizer (ugniježđene zagrade, `@string`, LaTeX naglasci, `and others`, čestice prezimena) | B-Izvori-3 | `H/bibliography/student/import-refs.ts` | ne | ne | ne | |
| ED-POB-28 Izvještaj uvoza po zapisu s popravkom u prozoru; spajanje duplikata po DOI-ju i normaliziranom naslovu | B-Izvori-4, B-Izvori-7 | `H/bibliography/student/` | ne | da | ne | POB-26, POB-27 |
| ED-POB-29 Navod s više izvora, prefiksom, sufiksom i „bez autora”; vrste lokatora (str., pogl., čl., st., t.) | B-Izvori-8, B-Izvori-9 | `EC/document/citation/`, `H/citation-styles/` | ne | da | ne | POB-26 |
| ED-POB-30 Potvrda stilova s fakultetom (uklanjanje „derived”, testovi na primjerima priručnika), prikaz popisa (ponovljeni autor, sortiranje) | B-Izvori-10, B-Izvori-14 | `H/citation-styles/catalog.ts`, `config/citation-styles/*.json` | ne | ne | ne | ED-FAK-02, 03 |
| ED-POB-31 Motor za oblikovanje navoda bez copyleft koda: ostaje vlastiti oblikovatelj (D-83) i vlastiti JSON format stilova `config/citation-styles/*.json`. Po D-255 ne ulaze citeproc-js (CPAL/AGPL), `@citation-js/plugin-csl` (MIT, ali povlači citeproc-js) ni CSL XML stilovi (CC-BY-SA-3.0). MPL-2.0 je od 18. 12. dopušten ako je paket nepromijenjen, zaseban i nije naplatan (§6), pa licenca paketa `citeproc-rs` (MPL-2.0, provjeriti) sama nije zapreka, ali on radi nad CSL XML-om i zato ne ulazi. Samo za uvoz, ne za oblikovanje, mogući su `@citation-js/core` (MIT) i `@retorquere/bibtex-parser` (ISC). CSL JSON kao format podataka smije za uvoz i izvoz | B-Izvori-11 | `H/citation-styles/` | ne | ne | ne | |
| ED-POB-32 Izvoz popisa izvora (.bib, RIS, CSL JSON) i u ZIP LaTeX paketa; `babel` prema jeziku rada i oznaci `lang` | B-Izvori-12, B-Izvoz-5 | `H/bibliography/student/export-refs.ts`, `H/stem/latex*.ts` | ne | ne | ne | ED-FAK-10 |
| ED-POB-33 LaTeX: stvarni `\cite` i `.bib` u paketu. Bez citeproc-js i bez CSL XML stilova (D-255); `\cite` i `thebibliography` generira naš vlastiti oblikovatelj iz POB-31 | B-Izvoz-4 | `H/stem/latex*.ts` | ne | ne | ne | POB-32, POB-31 |
| ED-POB-34 Uvoz .docx: čitanje Zotero i Mendeley polja (CSL JSON podaci) u izvore i atome navoda | B-Uvoz-1 | `H/import/`, `H/bibliography/student/` | ne (oznaka `imported` ostaje) | ne | POB-34-SRV | POB-26 (#20: POB-111; CSL JSON iz polja čita ovaj zadatak) |
| ED-POB-35 Uvoz: oblikovanje (indeks, eksponent, poveznica, podcrtano, razine popisa), slike i OMML formule. **Dopuna 22. 12.:** slike i formule ulaze u rad kroz POB-62, ovdje ostaje oblikovanje i potpis slike | B-Uvoz-2, B-Uvoz-3 | `H/import/` | ne | ne | POB-35-SRV | POB-34, POB-62 |
| ED-POB-36 Uvoz: komentari iz Worda, veća granica (10 MB) uz skeniranje, izvještaj uvoza po vrsti i mjestu. **Dopuna 22. 12.:** sadržaj Word komentara danas se namjerno ne čita (ADR K8), pa prvo treba odluka; granica zapisa rada je 2 MiB | B-Uvoz-4, B-Uvoz-5, B-Uvoz-6 | `H/import/`, `H/comments/` | ne | da | POB-36-SRV | POB-35 |
| ED-POB-37 Lijepljenje iz Docsa, Worda i weba s očuvanjem navoda i bilješki | B-Uvoz-7 | `H/paste-source/`, `EC/editor/source.ts` | da | ne | ne | POB-11 |

## 7. Val 10: sadržaj dokumenta (shema)

Zadaci koji mijenjaju shemu dokumenta (`schema.ts`: POB-38 i 47, uz njih tablični POB-42) čekaju ED-FAK-07, 08 i 10, jer i oni mijenjaju shemu. Val 5 zadataka ED-FAK u `red.json` ne postoji, pa se na njega ne čeka. Migracije i ugovore radi samo Poslužitelj.

| ID i naslov | Pokriva | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-38 Fusnote: oblikovan tekst (kurziv, indeks, poveznica) i navod iz popisa izvora u bilješci | B-Fusnote-1, B-Fusnote-2 | `H/footnote/`, `EC/document/document/schema.ts` | ne | da | POB-38-SRV (Word bilješke) | POB-29, ED-FAK-07, 08, 10 |
| ED-POB-39 Fusnote: poveznica na bilješku iz teksta, bočna ploča svih bilješki, LaTeX `\footnotemark` u tablici | B-Fusnote-5, B-Fusnote-6, B-Fusnote-7 | `H/footnote/`, `H/bibliography/student/footnote-list.ts`, `H/stem/latex.ts` | ne | da | ne | POB-38 |
| ED-POB-40 Reference: oblik navoda („Slika 3”, „sl. 3”, „(3)”, „na str. 12”), vidljiv popis pokvarenih referenci s popravkom, jedan izvor istine za ciljeve | B-Unakrsne-2, B-Unakrsne-3, B-Unakrsne-5 | `EC/editor/cross-references.ts`, `H/footnote/footnote-model.ts` | ne | da | ne | ED-FAK-08 |
| ED-POB-41 Reference: ciljevi dokaz, sažetak i prilozi; LaTeX `cleveref` | B-Unakrsne-6, B-Unakrsne-7 | `EC/editor/cross-references.ts`, `H/stem/latex.ts` | ne | ne | ne | POB-40, ED-FAK-08 (#15 prilozi: POB-130) |
| ED-POB-42 Tablica: poravnanje po stupcu (i po decimalnoj točki); LaTeX tablica sa spajanjima, poravnanjem, zaglavljem i `longtable`. **Dopuna 22. 12.:** nakon spremanja širina stupaca | B-Tablice-1, B-Tablice-9 | `H/table/table-ops.ts`, `H/table/table-edit.ts`, `H/stem/latex.ts` | ne | da | POB-42-SRV (Word) | ED-FAK-07, 08, 10 (#19: POB-137), POB-65 |
| ED-POB-43 Popis slika i tablica s kratkim naslovom; poruka i prijedlog pri granici od 3000 ćelija i 1000 znakova | B-Tablice-8, B-Tablice-10 | `H/toc/`, `H/table/` | ne | da | ne | POB-42 |
| ED-POB-44 Formule: poruka KaTeX greške s mjestom, kopiranje kao LaTeX, MathML i slika, makroi rada | B-Formule-1, B-Formule-4, B-Formule-5 | `H/formula/render.ts`, `H/formula/FormulaDialog.tsx` | ne | da | ne | |
| ED-POB-45 Vizualni unos formula (MathLive, MIT, provjeriti verziju) uz TeX prikaz | B-Formule-2 | `H/formula/` | ne | da | ne | POB-44 |
| ED-POB-46 Kod: isticanje redaka, crno-bijela tema za ispis, prelom dugog retka, LaTeX `listings` s UTF-8 i `minted` | B-Kod-3, B-Kod-4, B-Kod-5, B-Kod-6 | `H/code-block/`, `H/stem/latex.ts` | ne | da | ne | ED-FAK-07 (#8: POB-147) |
| ED-POB-47 Teoremi: naslov kutije i znak kraja dokaza, izbor zajedničkog brojača ili po vrsti, referenca s imenom u zagradi | B-Teoremi-1, B-Teoremi-2, B-Teoremi-5 | `EC/document/document/schema.ts` (`box`), `H/stem/latex.ts` | ne | da | POB-47-SRV (Word) | ED-FAK-07, 08, 10 |
| ED-POB-48 Poglavlja bez broja (sažetak, zahvale, literatura, prilozi); sadržaj s brojevima stranica u pregledu i izvozu | B-Naslovi-1, B-Naslovi-3 | `H/toc/`, `EC/editor/outline` | ne | da | POB-48-SRV (TOC polje) | ED-OGL-24, ED-FAK-08 (#15: POB-130) |
| ED-POB-49 Status poglavlja (nacrt, za pregled, gotovo); prikaz 4. razine ili upozorenje; popis definicija i teorema u ploči strukture | B-Naslovi-2, B-Naslovi-4, B-Teoremi-4 | `H/left/ChapterPanel.tsx`, `H/chapter-length/` | ne | da | ne | POB-48 |
| ED-POB-50 Kratice: spremanje naziva u dokument umjesto `localStorage`, upozorenje za upotrebu prije definicije i za nekorištene | B-Kratice-1, B-Kratice-2 | `H/abbreviations/abbreviations.ts` | ne | ne | POB-50-SRV (ako metapodaci rada) | |
| ED-POB-51 Kratice: stranica „Popis kratica” u PDF-u, Wordu i LaTeXu; prepoznavanje bez zagrade i množinski oblici | B-Kratice-3, B-Kratice-5 | `H/abbreviations/`, `H/export/` | ne | ne | POB-51-SRV (Word) | POB-50, ED-FAK-01 |

## 8. Val 11: izvoz, povijest, mentor

POB-52 ovisi o ED-FAK-09 (odjeljci stranice), a SRV parovi s Word izvozom o ED-FAK-01-SRV. Pristupačan izvoz (#22) je ED-POB-160.

| ID i naslov | Pokriva | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-52 Profil fakulteta (margine, font, razmak, naslovnica, brojevi stranica) jednako u PDF-u, Wordu i LaTeXu | B-Izvoz-2 | `H/page-format/`, `H/export/`, `H/stem/latex.ts` | ne | ne | POB-52-SRV | ED-FAK-09 |
| ED-POB-53 Automatski test „jednako na ekranu i u PDF-u” s tolerancijom; izvoz samo jednog poglavlja ili odabranog dijela | B-Izvoz-3, B-Izvoz-9 | `H/paged/`, `H/export/`, `e2e/` | ne | ne | POB-53-SRV | POB-52 |
| ED-POB-54 Usporedba dviju proizvoljnih verzija; imenovane verzije s bilješkom | B-Povijest-1, B-Povijest-2 | `H/work-history/`, `H/import/CloudVersions` | ne | da | POB-54-SRV | ED-OGL-20, ED-OGL-26 |
| ED-POB-55 Usporedba atoma (navod, formula, slika, tablica) i prepoznavanje premještenog odlomka | B-Povijest-3, B-Povijest-4 | `H/work-history/compare-current.ts` | ne | da | ne | POB-54 |
| ED-POB-56 Rad s mentorom: rok i podsjetnik uz komentar „obavezno”, privatna bilješka mentora, promjene po autoru i danu | B-Povijest-5, B-Komentari-5, B-Komentari-6 | `H/comments/`, `H/mentor/` | ne | da | POB-56-SRV | POB-57 |
| ED-POB-57 Komentar na blok (slika, tablica, formula, kutija) i na bilješku; filtri „riješeno”, „traži odgovor”, po poglavlju, spremljeni prikazi | B-Komentari-1, B-Komentari-4 | `H/comments/model.ts`, `H/comments/CommentsPanel.tsx` | ne | da | ne | ED-OGL-22 |
| ED-POB-58 Izvoz komentara u Word i ispis s margina. **Dopuna 22. 12.:** izbor pri izvozu, zadano isključen; predajna datoteka komentare nikad ne sadrži | B-Komentari-3 | `H/comments/`, `H/export/` | ne | ne | POB-58-SRV | POB-57 |

## 9. Val 12: studij pisanja i vrste radova (nove funkcije)

NOV-06 mijenja shemu dokumenta, pa čeka ED-FAK-07, 08 i 10, a ugovor ide prvi. NOV-12 čeka ED-FAK-10, a NOV-16 ED-FAK-04 i 05.

| ID i naslov | Pokriva | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-NOV-06 Rad kao skup članaka: poglavlje po članku, status objave, udio studenta, dozvola izdavača, izjava o doprinosu (CRediT) | C-6 | `H/skeleton/`, `EC/document/document/schema.ts` | da (evidencija, timska predaja) | da | NOV-06-SRV | ED-STU-15, ED-FAK-07, 08, 10 |
| ED-NOV-07 Vremenska crta slučaja i izjava o pristanku (CARE); strukturirani sažetak sa zaglavljima | C-7, C-10 | `H/skeleton/` | ne | da | NOV-07-SRV (Word) | NOV-02 |
| ED-NOV-08 Tablica mjerenja s mjernom nesigurnošću i značajnim znamenkama; etički blok i vremenski plan prijedloga | C-9, C-11 | `H/table/`, `H/skeleton/` | ne | da | NOV-08-SRV (Word) | POB-42 |
| ED-NOV-09 Nova pravila Lekte: statističko izvješćivanje, oprezan jezik (jake tvrdnje bez izvora), jedinice i brojevi; samo nalazi | C-8, C-14, C-22 | `LK/tools/typo-lint.ts`, `LK/` | ne | ne | ne | POB-20 |
| ED-NOV-10 Trajne oznake u PDF-u izvora (isticanje i bilješka vezani uz mjesto) s prijenosom u bilježnicu izvora | C-12 | `H/pdf-reader/reader-model.ts`, `H/source-notebook/notebook.ts` | ne | da | NOV-10-SRV | ED-STU-05 |
| ED-NOV-11 Lokalna provjera parafraze prema priloženom izvoru: oznaka kad je rečenica preblizu, bez prepisivanja | C-13 | `H/stem/quote-check.ts`, `H/assistant-match-notice/segment-check.ts` | ne | da | ne | POB-20 |
| ED-NOV-12 Fraze po disciplini i jeziku (en, de) i statičan podsjetnik na jezične zamke | C-15, C-26 | `H/phrases/phrases.ts` | ne | da | ne | ED-FAK-10 |
| ED-NOV-13 Osobni dvojezični pojmovnik rada (hr i en) povezan s kraticama, uz provjeru dosljednosti | C-16, B-Kratice-4 | `H/abbreviations/`, `H/draft-panel/` | ne | da | ne | POB-50, ED-STU-07 |
| ED-NOV-14 Povezane bilješke: veze među bilješkama, odlomcima i izvorima, povratne veze; bilješke ne ulaze u predaju | C-17 | `H/assist/work-notes.ts`, `H/source-notebook/` | ne | da | NOV-14-SRV | ED-STU-05 |
| ED-NOV-15 Arhivska poveznica i automatski datum pristupa mrežnog izvora | C-18 | `H/bibliography/student/` | ne | ne | NOV-15-SRV | POB-26 |
| ED-NOV-16 Skup dopuštenih vrsta izvora po uputama fakulteta (prvo provjeriti nije li pokriveno ED-FAK-04 ili ED-FAK-05) | C-19 | `H/bibliography/student/`, `LK/` | ne | da | ne | ED-FAK-04, 05 |

## 10. Val 13: prilagodbe i niše

| ID i naslov | Pokriva | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-59 Tijek pisanja: položaj pisaće mašine (sredina, 42 %, donja trećina), fokus na rečenicu ili odlomak, tihi isključivi podsjetnik na pauzu | D-10, D-11, D-26 | `H/ogl-alati/typewriter.ts`, `H/toolbar/view-menu.ts` | ne | da | ne | POB-07 |
| ED-POB-60 Zum teksta s pamćenjem po uređaju, opis postavke razmaka (disleksija), glas hr i tipke pauze u čitanju naglas. **Dopuna 22. 12.:** nakon POB-68 | D-12, D-23, D-24 | `H/host/shared/reading-prefs/model.ts`, `H/read-aloud/` | ne | da | ne | POB-07, POB-68 |
| ED-POB-61 ipynb: slike izlaza i tablice rezultata uz izbor | B-Uvoz-8 | `H/import/` | ne | ne | ne | POB-35 |
| ED-NOV-17 Plakat i prezentacijski list (A1, A0, QR poveznica na rad) | C-20 | `EC/slides` (provjeriti) | ne | da | NOV-17-SRV (Word) | ED-FAK-09 |
| ED-NOV-18 Provjera slika i grafikona za daltoniste i crno-bijeli ispis; kredit i licenca za svaku sliku | C-21, C-28 | `H/image/image-view.ts`, `LK/` | ne | da | ne | NOV-01 |
| ED-NOV-19 Blok-citat po stilu (granica duljine); recenzija knjige s zaglavnim blokom | C-23, C-27 | `H/skeleton/`, `EC/document/document/schema.ts` | ne | da | NOV-19-SRV (Word) | ED-FAK-07, 08, 10 |
| ED-NOV-20 Pregled poglavlja kao redovi sa sažetkom uz premještanje (bez kartica), mapa rada | C-24, B-Naslovi-6 | `H/left/` | ne | da | ne | POB-49 |
| ED-NOV-21 Naziv izvezene datoteke po konvenciji repozitorija | C-25 | `H/export/` | ne | ne | NOV-21-SRV | NOV-02 |

## 10a. Dopuna 22. 12.: ono u čemu je Word još bolji

Redoslijed preporuke: prvo POB-62, 63 i 64, jer bez njih student ne vidi ni uvezenu sliku ni nove alate, zatim tablice, slike i načini prikaza, a jezik (POB-18, 20, 21) odmah nakon toga. POB-73 je odlučen 22. 12. i ide po dijelovima iz `G-pracene-izmjene.md`, POB-74 ide zadnji.

| ID i naslov | Pokriva | Val | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|---|
| ED-POB-62 Uvoz Worda do kraja: potvrda uvoza unosi tablice, slike, formule i fusnote u rad, s oznakom `imported` | prvi dio B-Uvoz-3 (ostatak u POB-35) | 6 | `H/import/`, `src/client/import.ts` | da | ne | POB-62-SRV (kritično): Potvrda uvoza za radove v4 i v5: ponovno poslana datoteka, provjera osnovne verzije, `appendDocxV4`, vezanje uvoza uz verziju; ponovljeni zahtjev ne stvara dvostruki unos |  |
| ED-POB-63 Novi radovi otvaraju se u novoj inačici dokumenta (v5); u starijem radu alat koji traži v5 kaže zašto nije dostupan. Stari radovi ostaju v4, bez pretvorbe (odluka 19. 12.) | pregled 22. 12. | 6 | `src/components/editor/commands/messages.hr.ts` | ne | ne | POB-63-SRV (kritično): `app.open_student_work` stvara novi tekstni rad kao v5 (danas v4); uvjet je da su uređivač, izvoz, pregled i usporedba potvrđeni na v5 |  |
| ED-POB-64 Četiri neobavezna polja v5 odjednom: opis slike `alt`, širine stupaca `columnWidths`, tekst oko slike `wrap`, izvor grafikona `chartSource` | pregled 22. 12. | 6 | `EC/document/document/` | da | ne | POB-64-SRV (kritično): Validatori, koraci izmjene, zlatni primjeri i tekst ugovora za sva četiri polja; rad v4 s njima se odbija. `alt` je uvjet za spajanje WEB #2444 |  |
| ED-POB-65 Širine stupaca tablice spremaju se u rad (danas samo pregled) i prenose u Word | pregled 22. 12. | 7 | `H/table/ColumnPreview.tsx`, `H/table/table-edit.ts` | ne | da | POB-65-SRV: Word izvoz: stvarne širine u `gridCol` umjesto jednakih i opis slike u `descr` | POB-64 |
| ED-POB-66 Tekst oko slike: izbor lijevo ili desno se sprema i vidi u tekstu; na 400 px slika je pune širine | pregled 22. 12. | 7 | `H/image/ImagePlacement.tsx`, `H/image/messages.hr.ts` | ne | da | POB-66-SRV: Word i ODT izvoz slike s tekstom oko nje (`wp:anchor`, `wrapSquare`) | POB-64 |
| ED-POB-67 Grafikon pamti tablicu iz koje je nastao; kad se tablica promijeni, nudi „Osvježi grafikon” | pregled 22. 12. | 7 | `H/table/table-chart.ts`, `H/table/useTableChart.ts` | ne | da | ne | POB-64, POB-65 |
| ED-POB-68 Zum stranice: „Širina stranice” i „Cijela stranica” (danas se mijenja samo veličina teksta) | pregled 22. 12. | 6 | `H/status/StatusZoom.tsx`, `H/toolbar/text-size.ts`, `H/paged/` | ne | da | ne |  |
| ED-POB-69 Jedan prozor „Prikaz” za sve načine prikaza, u stilu oglednog rada | pregled 22. 12. | 6 | `H/toolbar/view-menu.ts` | ne | da | ne | POB-68 |
| ED-POB-70 Dvije stranice jedna uz drugu, za prikaz A4 od 1250 px | pregled 22. 12. | 7 | `H/paged/` | ne | da | ne | POB-69 |
| ED-POB-71 Podijeljeni prikaz: drugi dio istog rada samo za čitanje uz mjesto pisanja; evidencija se vodi samo iz glavnog uređivača | pregled 22. 12. | 7 | `H/split/`, `H/readonly/` | da | da | ne | POB-69 |
| ED-POB-72 „Moje izmjene”: dodano i obrisano u odnosu na zadnju predanu ili pregledanu verziju, u samom tekstu; samo prikaz, ništa se ne sprema | pregled 22. 12. | 8 | `H/work-history/` | ne | da | ne | ED-OGL-26 |
| ED-POB-73 Prave praćene izmjene: prijedlog kao zamjena teksta, prihvati ili odbij po izmjeni, izvoz u Word s ulogom autora. Odlučeno 22. 12., dijelovi u `G-pracene-izmjene.md` | B-Komentari-2 | 11 | `H/comments/`, `H/export/` | da | da | POB-73-SRV (kritično): Umetanje, više odlomaka, povlačenje i promjena vlastitog prijedloga, uloga autora, Word `w:ins` i `w:del` kao zasebna inačica izvoza | POB-57, POB-72 |
| ED-POB-74 Fusnote: brojanje iz početka po poglavlju i krajnje bilješke, samo za fakultete koji ih traže (Lekta bilješke na kraju dokumenta inače prijavljuje kao pogrešku) | B-Fusnote-4 | 13 | `H/footnote/`, `EC/document/document/` | ne | da | POB-74-SRV: Postavka bilješki u ugovoru, uvoz i izvoz krajnjih bilješki u Wordu | POB-38 |
| ED-POB-75-SRV Test kruga Worda: izvezeni rad ponovno se uveze i usporedi (tekst, tablice, slike, formule, fusnote) | pregled 22. 12. | 7 | `server/import/docx/` | ne | ne | samo SRV | POB-62-SRV |

Izvan dopune su istodobno pisanje više osoba (nakon pilota) i slobodan izbor fonta (font određuje fakultet).

ED-OGL-21 (opis slike, WEB #2444) ne spaja se prije POB-64-SRV: poslužitelj danas odbija nepoznato polje `alt`.

## 10b. Dopuna 23. 12.: rad izravno na listu i krug

Korisnik je zatražio da se sve u radu može pomicati i uređivati mišem na samom listu, da se na klik otvori krug s izborom i da uz to ostane i put kroz alat ili prozor. Načelo, tablica alata i sadržaj kruga su u `H-izravno-uredivanje.md`. `K` = `src/components/editor`. Ovisnosti ED-OGL-27 i ED-KRUG-01 vrijede za sve i nisu ispisane.

### Pravilo

| ID i naslov | Val | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-76 Jedna radnja, dva puta: zajednički popis svih radnji editora kaže za svaku gdje je na listu, a gdje u prozoru; oba puta zovu istu naredbu. Test pada kad radnja ima samo jedan put, a razlog nije upisan | 6 | `K/commands/`, `H/toolbar/context-button.ts`, `H/toolbar/context-menu-model.ts` | ne | ne | ne | POB-01 |

### Krug

| ID i naslov | Val | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-77 Krug na klik: klik na ručku bloka ili na „+” otvara krug za taj blok (tablica, slika, formula, kod, okvir, fusnota, popis, prazan redak, više blokova); povlačenje ručke i dalje pomiče blok | 7 | `H/selection-bubble/`, `H/toolbar/context-button.ts` | ne | da | ne | POB-13, POB-76, POB-82 |
| ED-POB-78 Drugi krug i pregled uživo: izbor koji ima više vrijednosti (boja, poravnanje, razina naslova, vrsta okvira, širina slike) otvara drugi krug; promjena se vidi na listu prije potvrde, Esc je vraća, potvrda je jedan korak za Ctrl+Z | 7 | `H/selection-bubble/` | ne | da | ne | POB-77 |
| ED-POB-79 Krug po mjeri: student zamijeni pet radnji svojima za svaku vrstu mjesta, šesta ostaje „Svi alati”; pamti se na uređaju, uz „Vrati zadano” | 8 | `H/selection-bubble/`, `H/editor-addons/` | ne | da | ne | POB-77 |
| ED-POB-80 Krug nudi umetanje bez prozora: tablica se bira mrežom (redci × stupci), okvir, popis, formula i prijelom stranice umeću se odmah na mjesto klika | 7 | `H/selection-bubble/`, `H/insert-blocks/`, `K/triggers/` | ne | da | ne | POB-77 |

### Pomicanje na listu

| ID i naslov | Val | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-81 „Pomakni gore” i „Pomakni dolje” rade za svaki blok: tablicu, sliku, formulu, kod, okvir i prijelom stranice (danas samo za odlomak s kursorom); „Dupliciraj” i „Obriši” za svaki blok | 7 | `EC/outline/`, `H/selection-bubble/selection-actions.ts` | da | ne | ne |  |
| ED-POB-82 Povlačenje jednog ili više odabranih blokova ručkom: crta pokazuje mjesto, list se pomiče kad se vuče do ruba, Esc prekida, sve je jedan korak; bilježi se kao premještanje, ne kao zalijepljen tekst | 7 | `EC/editor/source.ts`, `EC/outline/`, `H/selection-bubble/` | da | da | ne | POB-13, POB-81 |
| ED-POB-83 Stavke popisa povlače se zajedno s podstavkama; povlačenje udesno ili ulijevo mijenja razinu | 7 | `EC/editor/`, `EC/outline/` | da | da | ne | POB-82 |
| ED-POB-84 Povuci iz ploče na list: izvor iz literature postaje navod na mjestu ispuštanja, odlomak s Police vraća se u tekst, slika iz priloga postaje slika | 8 | `H/bibliography/`, `H/draft-panel/`, `H/attachments/`, `EC/editor/source.ts` | da | da | ne | POB-82 |

### Tablice

| ID i naslov | Val | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-85 Odabir više ćelija povlačenjem i sa Shift+strelice, pa brisanje sadržaja, boja, kopiranje i spajanje za sve odabrane | 7 | `EC/editor/table-view.ts`, `H/table/` | ne | da | ne | POB-76 |
| ED-POB-86 Lijepljenje raspona iz Excela ili Worda od odabrane ćelije nadalje; tablica se po potrebi proširi, a prije prepisivanja punih ćelija editor pita (danas sve ide u jednu ćeliju) | 7 | `H/table/TableHost.tsx`, `H/table/paste-table.ts`, `EC/editor/table-view.ts` | da | ne | ne | POB-85 |
| ED-POB-87 Redci i stupci na samoj tablici: povlačenje na drugo mjesto, „+” na rubu za novi, povlačenje ruba za širinu (spremanje širine je ED-POB-65) | 8 | `EC/editor/table-view.ts`, `H/table/table-edit.ts`, `H/table/ColumnPreview.tsx` | ne | da | ne | POB-65, POB-85 |
| ED-POB-88 Sortiranje po stupcu s hrvatskom abecedom i brojevima; zbroj i prosjek stupca upisuju se kao običan broj i ne mijenjaju se sami | 8 | `K/rich/table-image/table-ops.ts`, `H/table/table-edit.ts` | ne | da | ne | POB-85 |
| ED-POB-89 Podjela tablice na dvije od odabranog retka i spajanje dviju susjednih s istim brojem stupaca | 10 | `K/rich/table-image/table-ops.ts`, `H/table/table-edit.ts` | ne | ne | ne | POB-85 |
| ED-POB-90 Obrubi tablice: svi, samo vodoravni, samo vanjski, bez obruba | 10 | `EC/document/document/`, `H/table/` | ne | da | ED-POB-90-SRV (kritično): Polje za obrub u ugovoru dokumenta i prijenos u Word i ODT | POB-85 |

### Slike

| ID i naslov | Val | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-91 Slika se povuče s računala na list ili zalijepi s Ctrl+V, uz ista ograničenja vrste i veličine kao kod odabira datoteke; ulaz ostaje zabilježen kao zalijepljen ili ispušten | 7 | `H/image/`, `H/attachments/`, `EC/editor/source.ts` | da | da | ne | POB-64 |
| ED-POB-92 Slike iz Worda ostaju pri lijepljenju kad ih preglednik preda; inače poruka kaže koju sliku treba dodati i otvara odabir datoteke (danas ostaje „[Slika nije umetnuta]”) | 8 | `EC/editor/word-paste.ts`, `H/image/` | da | ne | ne | POB-91 |
| ED-POB-93 Izrezivanje na samoj slici povlačenjem rubova, uz „Zamijeni sliku” bez gubitka potpisa. Polje za izrez već postoji u zapisu rada i izvozu, a prikaz ga u editoru ne crta | 8 | `H/image/image-view.ts`, `K/rich/table-image/` | ne | da | ne | POB-78 |

### Uređivanje na mjestu

| ID i naslov | Val | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-94 Natpisi na mjestu: klik na naslov ili izvor tablice, potpis, izvor ili opis slike i natpis koda otvara polje ondje gdje tekst stoji | 7 | `EC/editor/table-view.ts`, `H/image/image-view.ts`, `H/code-block/code-view.ts` | ne | da | ne | POB-64, POB-76 |
| ED-POB-95 Formula na mjestu: klik otvara malo polje uz formulu i rezultat se crta dok se piše; „Otvori u prozoru” prenosi započeto u graditelj formula | 8 | `H/formula/` | ne | da | ne | POB-76 |
| ED-POB-96 Fusnota, navod, poveznica i unakrsna referenca mijenjaju se u malom prozoru uz mjesto: tekst fusnote, izvor i stranica navoda, adresa i cilj (ED-POB-02 daje samo pregled) | 8 | `H/footnote/`, `H/link/`, `H/quick-citation/` | ne | da | ne | POB-02, POB-76 |
| ED-POB-97 Oznaka bloka je ujedno i izbor: klik na broj naslova, vrstu okvira, jezik koda ili znak popisa mijenja razinu, vrstu, jezik ili oblik popisa | 8 | `H/code-block/code-view.ts`, `H/rich-blocks/`, `H/selection-bubble/` | ne | da | ne | POB-78 |
| ED-POB-98 Sadržaj, popisi slika i tablica te grafikon: klik na njih nudi postavke na mjestu (dubina sadržaja, vrsta grafikona, „Osvježi”, „Uredi tablicu”) | 10 | `H/toc/`, `H/table/useTableChart.ts` | ne | da | ne | POB-67, POB-78 |

### Tekst

| ID i naslov | Val | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-99 „Pretvori u”: odlomak u naslov, popis, citat ili okvir i natrag; redci s tabulatorom ili znakom &#124; u tablicu, tablica u tekst; sadržaj se ne gubi, a ono što novi oblik ne može nositi editor prvo pokaže | 8 | `H/selection-bubble/`, `H/table/`, `EC/editor/` | ne | da | ne | POB-77 |
| ED-POB-100 Kopiraj oblikovanje: preuzmi oblik s jednog mjesta i primijeni na drugo, a dvoklik ga zadrži za više mjesta do Esc | 8 | `H/toolbar/`, `EC/editor/` | ne | da | ne |  |
| ED-POB-101 Novi redak unutar istog odlomka (Shift+Enter); danas otvara novi odlomak | 10 | `EC/document/document/`, `EC/editor/` | da | ne | ED-POB-101-SRV (kritično): Prijelom retka u ugovoru dokumenta, koracima izmjene, uvozu i izvozu u Word i ODT; rad v4 s njim se odbija |  |
| ED-POB-102 Klik između dviju tablica ili slika, i ispred prve ili iza zadnje, otvara mjesto za pisanje; „+” na tom mjestu otvara krug | 7 | `EC/editor/schema.ts`, `H/selection-bubble/` | ne | da | ne | POB-80 |

## 10c. Dopuna 23. 12.: sve iz Worda i LibreOfficea za sve struke

Korisnik je zatražio da editor ima sve što Word i LibreOffice imaju za akademsko pisanje, za sve vrste radova, i da literatura ide sama po pravilima fakulteta. Usporedba i razlozi su u `I-word-libreoffice-struke.md`. Kratice putanja su iste kao u 10b. Ovisnosti ED-OGL-27 i ED-KRUG-01 vrijede za sve i nisu ispisane. Zadaci lektora su namjerno izostavljeni; dolaze u zasebnom krugu.

### Lako za korištenje

| ID i naslov | Val | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-103 Alati po struci: vrsta rada i fakultet određuju koje radnje stoje prve u krugu, na „+” i u izborniku „/” (npr. teorem i formula, kod, crtež, glosa); sve ostalo je uvijek u „Svi alati”, a student izbor mijenja | 8 | `H/selection-bubble/`, `K/triggers/`, `H/skeleton/` | ne | da | ne | POB-77, POB-79 |
| ED-POB-104 Traženje alata razumije nazive iz Worda i LibreOfficea na hrvatskom i engleskom („Reference”, „Caption”, „Prijelom odjeljka”) i pokazuje gdje je alat na listu | 8 | `K/commands/palette.ts`, `K/triggers/` | ne | ne | ne | POB-04, POB-76 |

### Literatura

| ID i naslov | Val | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-105 Unos izvora bez gumba: DOI, ISBN, poveznica, naslov ili cijela zalijepljena referenca prepoznaju se čim se upišu, podaci se sami dohvate, a student ih jednom potvrdi. Spaja postojeći, a neugrađeni `quick-citation` | 9 | `K/sources/quick-source/`, `H/quick-citation/`, `H/sources-mention/` | ne | da | ne |  |
| ED-POB-106 Novi izvor odmah sjeda na svoje mjesto u popisu (abeceda ili redni broj, prema stilu) i editor to mjesto pokaže; izvor koji još nije naveden u tekstu vidi se posebno označen i ne ide u izvoz dok se ne navede ili student ne odluči drukčije | 9 | `H/bibliography/student/styled-entries.ts`, `H/bibliography/student/SheetLiterature.tsx`, `H/sources-mention/` | ne | da | ne | POB-105 |
| ED-POB-107 Stil prema fakultetu za navod u tekstu, fusnotu i popis: potvrđeni stilovi iz Lekte (71 stil za 61 fakultet) umjesto današnjih pet. Kad fakultet nema potvrđen stil, editor to jasno kaže i traži izbor | 9 | `H/citation-styles/`, `H/quick-citation/`, `H/bibliography/student/styled-entries.ts`, `LK/citations/faculty-styles.ts` | ne | ne | ED-POB-107-SRV (kritično): Poslužitelj šalje potvrđeni stil fakulteta i isti stil koristi u izvozu; ako treba migracija, zadatak staje | POB-30 |
| ED-POB-108 Red i skupine u popisu po pravilu stila: abeceda, redoslijed navođenja ili skupine (knjige, članci, propisi, presude, mrežni izvori), čestice prezimena, više radova istog autora i strana pisma | 9 | `H/bibliography/student/styled-entries.ts`, `EC/document/citation/` | ne | ne | ED-POB-108-SRV: Isti red i skupine u izvozu u Word, ODT i PDF | POB-107 |
| ED-POB-109 Izvor iz PDF-a: PDF se povuče na literaturu, editor u njemu nađe DOI ili naslov, dohvati podatke i priloži PDF uz izvor | 9 | `H/pdf-reader/`, `H/sources-mention/`, `K/sources/quick-source/` | ne | da | ne | POB-105 |
| ED-POB-110 Cijeli popis literature odjednom: zalijepljen popis ili popis iz uvezenog Worda razdvaja se na izvore, svaki se provjeri, a navodi u tekstu povežu se s njima uz potvrdu | 9 | `H/bibliography/student/import-refs.ts`, `H/quick-citation/` | ne | da | ne | POB-105, POB-28 |
| ED-POB-111 Uvoz CSL JSON i EndNote XML (praznina #20) | 9 | `H/bibliography/student/import-refs.ts` | ne | ne | ne | POB-26 |
| ED-POB-112 Sinkronizacija sa Zoterom i Mendeleyem, samo čitanje: novi izvor iz knjižnice pojavi se u radu (praznina #20) | 13 | `H/sources-mention/`, `H/bibliography/student/` | da | da | ED-POB-112-SRV (kritično): Veza s knjižnicom studenta: dopuštenje, čuvanje ključa i opoziv | POB-111 |

### Boje, tekst i stranica

| ID i naslov | Val | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-113 Podcrtavanje po izboru: jednostruko, dvostruko, točkasto, crtkano i valovito, svako u izabranoj boji; Ctrl+U ostaje obično | 14 | `EC/document/document/`, `H/toolbar/underline-tool.ts` | ne | da | ED-POB-113-SRV (kritično): Oblik i boja podcrtavanja u ugovoru dokumenta, uvozu i izvozu | POB-78 |
| ED-POB-114 Boja slova i marker iz iste palete, s bojama koje su čitljive na svijetlom, tamnom i u ispisu, zadnje korištenom bojom i brisanjem boje | 14 | `EC/document/document/`, `H/insert-blocks/`, `H/toolbar/` | ne | da | ED-POB-114-SRV (kritično): Boja slova u ugovoru dokumenta, uvozu i izvozu | POB-113 |
| ED-POB-115 Boje sa značenjem: student bojama da imena („provjeriti”, „teza”, „izbaciti”), skače kroz sva mjesta iste boje i prije izvoza bira ostaju li boje ili se izvozi čist rad | 14 | `H/marks/`, `H/export/` | ne | da | ne | POB-114 |
| ED-POB-116 Kapitalke, razmak među slovima i prikaz skrivenih znakova (razmaci, neprekidivi razmak, kraj odlomka, tabulator) | 14 | `EC/document/document/`, `H/toolbar/`, `H/writing-view/` | ne | da | ED-POB-116-SRV (kritično): Kapitalke i razmak slova u ugovoru, uvozu i izvozu |  |
| ED-POB-117 Stilovi odlomka: promjena stila mijenja sve odlomke tog stila u radu. Zadani stilovi dolaze iz pravila fakulteta, a student može dodati svoj; font i dalje određuje fakultet | 14 | `EC/document/document/`, `H/toolbar/`, `H/page-format/` | ne | da | ED-POB-117-SRV (kritično): Stilovi odlomka u ugovoru i kao pravi stilovi u Wordu i ODT-u | POB-118 |
| ED-POB-118 Odlomak do kraja: prored, razmak prije i poslije, uvlaka prvog retka, viseća uvlaka, obrub i podloga; odstupanje od pravila fakulteta se označi, ne zabrani | 14 | `EC/document/document/`, `K/pages/`, `H/toolbar/paragraph-tools.ts` | ne | da | ED-POB-118-SRV (kritično): Svojstva odlomka u ugovoru, uvozu i izvozu |  |
| ED-POB-119 Tijek teksta: drži odlomak na okupu, drži uz sljedeći, započni na novoj stranici, bez usamljenih redaka; naslov nikad ne ostaje sam na dnu stranice | 14 | `EC/document/document/`, `H/paged/` | ne | ne | ED-POB-119-SRV (kritično): Pravila tijeka teksta u ugovoru i izvozu | POB-118 |
| ED-POB-120 Popisi do kraja: a), (i), I., 1.1, vlastiti znak, kvačice; nastavi ili počni ispočetka, počni od broja; popis s pojmom i opisom | 14 | `EC/document/document/`, `EC/editor/`, `K/triggers/` | ne | da | ED-POB-120-SRV (kritično): Oblik i početni broj popisa u ugovoru, uvozu i izvozu | POB-83 |
| ED-POB-121 Tabulatori (lijevo, sredina, desno, po decimalnom zarezu) s točkicama do ruba i vodoravna crta između odlomaka | 14 | `EC/document/document/`, `EC/editor/` | ne | da | ED-POB-121-SRV (kritično): Tabulatori i crta u ugovoru, uvozu i izvozu | POB-118 |
| ED-POB-122 Rastavljanje riječi na kraju retka prema jeziku odlomka, uz isključivanje po odlomku; neprekidivi razmak i crtica, meka crtica | 14 | `H/paged/`, `H/typography-live/` | ne | ne | ED-POB-122-SRV: Isto rastavljanje u PDF-u i postavka u Wordu | POB-118 |
| ED-POB-123 Stranica: naziv poglavlja u zaglavlju, „stranica X od Y”, različite parne i neparne stranice, rub za uvez, drukčija prva stranica odjeljka | 14 | `K/pages/`, `H/paged/` | ne | da | ED-POB-123-SRV (kritično): Zaglavlja i podnožja po odjeljku u ugovoru i izvozu | FAK-09-ODJELJCI |
| ED-POB-124 Dva ili tri stupca teksta u odjeljku i brojevi redaka uz tekst (članci, pravo, filologija) | 14 | `EC/document/document/`, `H/paged/` | ne | da | ED-POB-124-SRV (kritično): Stupci i brojevi redaka po odjeljku u ugovoru i izvozu | POB-123 |
| ED-POB-125 Tekstni okvir uz tekst (izdvojeni primjer, definicija sa strane) koji se pomiče i širi mišem | 14 | `EC/document/document/`, `H/rich-blocks/` | ne | da | ED-POB-125-SRV (kritično): Tekstni okvir u ugovoru, uvozu i izvozu | POB-82, POB-78 |

### Reference, popisi i traženje

| ID i naslov | Val | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-126 Referenca klikom na cilj: započne se referenca, klikne se tablica, slika, formula, naslov ili fusnota na listu i broj se upiše; radi i upis `@slika` uz pretragu po natpisu | 10 | `K/crossref/`, `K/triggers/`, `EC/editor/cross-references.ts` | ne | da | ne | POB-40, POB-96 |
| ED-POB-127 Novi ciljevi i oblici: stavka popisa, odlomak, redak koda, redak tablice i vlastita oznaka mjesta; raspon („slike 3–5”), više ciljeva i „vidi gore” ili „vidi dolje” | 15 | `EC/document/document/`, `EC/editor/cross-references.ts` | ne | ne | ED-POB-127-SRV (kritično): Raspon, više ciljeva i oznaka mjesta u ugovoru i kao polja u Wordu | POB-40, POB-41 |
| ED-POB-128 Natrag i naprijed: iz reference na cilj i povratak na isto mjesto; uz svaku tablicu i sliku piše gdje se spominje, a ona koju tekst nigdje ne spominje je označena | 10 | `K/crossref/`, `H/toc/` | ne | da | ne | POB-126 |
| ED-POB-129 Popis formula, ispisa koda, algoritama, priloga, propisa i sudske prakse, s istim postavkama kao popis slika (praznine #25 i #34) | 15 | `H/toc/` | ne | da | ED-POB-129-SRV: Popisi kao polja u Wordu i ODT-u | POB-43 |
| ED-POB-130 Prilozi s vlastitom numeracijom: Prilog A, Tablica A1, Slika B2 i popis priloga (praznina #15) | 15 | `EC/document/document/`, `EC/outline/`, `H/toc/` | ne | da | ED-POB-130-SRV (kritično): Prilog kao vrsta poglavlja u ugovoru i izvozu | POB-48 |
| ED-POB-131 Kazalo iz teksta: označi pojam ili ime, podpojam, „vidi” i „vidi također”, sve pojave odjednom; dopuna današnjeg „Kazala pojmova” iz pojmovnika (praznina #14) | 15 | `EC/document/document/`, `K/parts/` | ne | da | ED-POB-131-SRV (kritično): Oznaka pojma u ugovoru i polja kazala u Wordu i ODT-u |  |
| ED-POB-132 Polja koja se sama osvježe: datum, naslov rada, poglavlje, mentor, broj stranica i riječi | 15 | `EC/document/document/`, `EC/editor/` | ne | ne | ED-POB-132-SRV (kritično): Polja u ugovoru i izvozu |  |
| ED-POB-133 Vlastite kratice za duži tekst („npk” u punu rečenicu) i popis automatskih zamjena koji student uređuje; umetnuto ostaje zabilježeno kao umetnuto, ne kao tipkano | 13 | `H/typography-live/`, `H/phrases/` | da | da | ne |  |
| ED-POB-134 Napredno traženje: zamjenski znakovi, po obliku i stilu, samo u navodima ili tablicama; „Idi na” stranicu, tablicu, sliku, formulu ili fusnotu | 13 | `K/find-replace/`, `K/find/` | ne | da | ne | POB-05 |
| ED-POB-135 Sortiranje odabranih odlomaka i stavki popisa po hrvatskoj abecedi, broju ili datumu | 13 | `EC/editor/`, `K/commands/` | ne | ne | ne | POB-76 |

### Tablice, slike, grafikoni i dijagrami

| ID i naslov | Val | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-136 U ćeliji: podebljano, kurziv, indeks, eksponent, formula, navod, fusnota i novi redak (praznina #19) | 10 | `EC/document/document/`, `EC/editor/table-view.ts`, `H/table/` | ne | da | ED-POB-136-SRV (kritično): Bogat sadržaj ćelije u ugovoru, koracima izmjene, uvozu i izvozu | POB-85 |
| ED-POB-137 Duga tablica: zaglavlje se ponavlja na svakoj stranici, redak se ne lomi, piše „nastavak”; bilješke ispod tablice označene slovom ili zvjezdicom (praznina #19) | 10 | `EC/document/document/`, `H/table/`, `H/paged/` | ne | da | ED-POB-137-SRV (kritično): Ponavljanje zaglavlja i bilješke tablice u ugovoru i izvozu | POB-42 |
| ED-POB-138 Gotovi oblici tablice (znanstvena s tri crte, anketa, usporedba), oblik brojeva u stupcu, jednake širine i visine, kosi naslovi stupaca | 10 | `K/rich/table-image/table-ops.ts`, `H/table/` | ne | da | ne | POB-90 |
| ED-POB-139 Računi u tablici koji se osvježavaju: zbroj, prosjek, udio i vlastiti izraz, uz jasan prikaz izraza; u izvozu ostaje broj | 16 | `EC/document/document/`, `H/table/`, `H/sheet/` | ne | da | ED-POB-139-SRV (kritično): Izraz ćelije u ugovoru; izvoz upisuje izračunan broj | POB-88, POB-136 |
| ED-POB-140 Vrste grafikona: vodoravni i složeni stupci, raspršeni, kružni, površinski, histogram i kutijasti; dvije osi, logaritamska os, trake pogreške, pravac regresije s jednadžbom; podaci iz tablice ili Excela | 10 | `H/table/table-chart.ts`, `H/table/useTableChart.ts` | ne | da | ne | POB-67 |
| ED-POB-141 Više slika u jednoj: (a), (b), (c) sa zajedničkim i vlastitim potpisom, raster 2×2 ili 3×1 i razmještaj povlačenjem (praznina #23) | 10 | `EC/document/document/`, `H/image/` | ne | da | ED-POB-141-SRV (kritično): Skupina slika u ugovoru, popisu slika i izvozu | POB-82, POB-94 |
| ED-POB-142 Oznake na slici: strelica, broj, tekst, kota, mjerna traka, uvećani detalj i zamućivanje lica ili osobnih podataka; izvorna slika ostaje na uređaju ako student tako odabere | 16 | `H/image/`, `K/rich/table-image/` | ne | da | ED-POB-142-SRV (kritično): Oznake slike u ugovoru i izvozu | POB-93 |
| ED-POB-143 Sve vrste slika: SVG i PDF bez gubitka oštrine, TIFF, HEIC, GIF; okretanje, svjetlina i kontrast (odluka D-231) | 10 | `H/image/`, `H/attachments/` | ne | da | ED-POB-143-SRV (kritično): Prijem i sigurna obrada novih vrsta slika, vektorska slika u izvozu | POB-91 |
| ED-POB-144 Dijagram koji se uređuje na listu: tijek, stablo, ER, UML, PRISMA i CONSORT, umna mapa, vremenska crta i rodoslovlje; oblici se slažu mišem, strelice prate oblike (praznine #18 i #33) | 16 | `EC/document/document/`, `H/rich-blocks/` | ne | da | ED-POB-144-SRV (kritično): Blok dijagrama u ugovoru; izvoz kao vektorska slika s opisom | POB-82, POB-78 |

### Matematika

| ID i naslov | Val | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-145 Matematika: poravnane jednadžbe u više redaka, sustavi i slučajevi, brojevi (1a) i (1b), tekst između redaka, tipka Tab kroz matricu | 10 | `H/formula/` | ne | da | ne | POB-95 |
| ED-POB-146 Matematika: graf funkcije iz upisanog izraza, geometrijska skica i komutativni dijagram kao vektorska slika koja se može ponovno urediti (praznina #31) | 16 | `H/formula/`, `H/rich-blocks/` | ne | da | ne | POB-144 |

### Programiranje

| ID i naslov | Val | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-147 Programiranje: jedna lista jezika i svi traženi jezici (C++, C#, TypeScript, MATLAB, bash, Rust, Go, PHP, Kotlin, Swift, Julia, VHDL, Verilog, asembler) (praznina #8) | 10 | `EC/document/document/`, `H/code-block/highlight.ts` | ne | ne | ED-POB-147-SRV (kritično): Prošireni popis jezika koda u ugovoru i izvozu |  |
| ED-POB-148 Programiranje: kod se povuče iz datoteke s rasponom redaka, usporedba „prije i poslije”, ispis programa kao zaseban blok, duga datoteka u prilog | 16 | `H/code-block/`, `H/code-run/` | ne | da | ne | POB-147, POB-91 |

### Arhitektura, strojarstvo, umjetnost

| ID i naslov | Val | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-149 Arhitektura i strojarstvo: crtež iz kartice Crteži umeće se kao slika u izabranom mjerilu, s grafičkim mjerilom, sjeverom, sastavnicom i verzijom; nova verzija crteža nudi „Osvježi” | 16 | `H/drawings/`, `H/image/` | ne | da | ne | POB-143, POB-142 |
| ED-POB-150 Arhitektura i umjetnost: stranice A3 i veće unutar rada, položene stranice, ploča s rasterom slika i usporedba „prije i poslije” | 16 | `H/page-format/`, `H/paged/`, `H/image/` | ne | da | ED-POB-150-SRV (kritično): Veličina stranice po odjeljku u ugovoru i izvozu | POB-123, POB-141 |

### Kemija i elektrotehnika

| ID i naslov | Val | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-151 Kemija, farmacija i biologija: strukturne formule i reakcijske sheme crtane na listu ili iz zapisa SMILES (praznina #32; licencu biblioteke provjeriti prije koda) | 16 | `H/formula/`, `H/rich-blocks/` | ne | da | ne | POB-144 |
| ED-POB-152 Elektrotehnika: shema sklopa s gotovim simbolima i vrijednostima, uz uvoz sheme iz Studija | 16 | `H/rich-blocks/` | ne | da | ne | POB-144 |

### Društvene znanosti, pravo, medicina

| ID i naslov | Val | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-153 Društvene znanosti, psihologija i ekonomija: ispis iz SPSS-a, R-a, JASP-a ili Excela zalijepi se i postaje tablica u obliku fakulteta (npr. APA), s bilješkom o značajnosti | 16 | `H/table/paste-table.ts`, `H/sheet-stats/` | da | da | ne | POB-86, POB-137 |
| ED-POB-154 Ankete i intervjui: upitnik s ljestvicom odgovora, prijepis s govornicima i brojevima redaka na koje se tekst može pozvati, bez imena sudionika | 16 | `H/rich-blocks/`, `H/skeleton/` | ne | da | ED-POB-154-SRV (kritično): Blok prijepisa i upitnika u ugovoru i izvozu | POB-124, POB-127 |
| ED-POB-155 Pravo: brojevi odlomaka uz rub, članak, stavak i točka kao razine popisa, citat propisa s važećom inačicom | 16 | `EC/document/document/`, `EC/outline/` | ne | da | ED-POB-155-SRV (kritično): Brojevi odlomaka i pravne razine u ugovoru i izvozu | POB-120, FAK-04-PRAVNI-IZVORI |
| ED-POB-156 Medicina i zdravstvo: kontrolne liste CONSORT, PRISMA, STROBE i CARE uz rad; svaka točka vodi na mjesto u tekstu (praznina #24) | 16 | `H/skeleton/` | ne | da | ne | POB-144 |

### Jezici, književnost, glazba

| ID i naslov | Val | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-157 Jezici i lingvistika: glose u poravnatim stupcima, numerirani primjeri (1), (2a), tipkovnica za IPA i strana pisma (praznine #16 i #35) | 16 | `EC/document/document/`, `H/rich-blocks/`, `H/phrases/` | ne | da | ED-POB-157-SRV (kritično): Blok glose i primjera u ugovoru, izvoz kao tablica | POB-127 |
| ED-POB-158 Književnost i povijest: stihovi s brojevima redaka, izvornik i prijevod usporedno, kritički aparat (praznine #28, #29 i #30) | 16 | `EC/document/document/`, `H/rich-blocks/` | ne | da | ED-POB-158-SRV (kritično): Stihovi, usporedni tekst i aparat u ugovoru i izvozu | POB-124 |
| ED-POB-159 Glazba: notni primjer iz zapisa ABC ili MusicXML, s potpisom i brojem (praznina #27; licencu biblioteke provjeriti prije koda) | 16 | `H/rich-blocks/` | ne | da | ne | POB-144 |

### Izvoz i provjera

| ID i naslov | Val | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-160 Pristupačan PDF (PDF/UA): oznake, redoslijed čitanja, jezik i opis slika, uz provjeru prije preuzimanja (praznina #22) | 11 | `H/export/` | ne | da | ED-POB-160-SRV: Označeni PDF s poslužitelja i njegova provjera | NOV-01 |
| ED-POB-161 Ispis i radna kopija: oznaka „NACRT”, raspon stranica, dvije stranice na listu, s komentarima ili bez njih | 11 | `H/export/` | ne | da | ED-POB-161-SRV: Oznaka i raspored stranica u PDF-u | POB-53 |
| ED-POB-162 Test po struci: za svaku skupinu u ovom popisu jedan izmišljen ogledni rad prolazi pisanje, izvoz u Word i ODT te ponovni uvoz, bez gubitka | 16 | `packages/app/e2e/` | ne | ne | ne | POB-75-SRV |

## 10d. Dopuna 23. 12.: Lekta u editoru

Stanje, nalazi proba i razlozi su u `J-lekta-u-editoru.md`. Oznake L5 do L10 su zadaci u Lekta repou (`../LEKTA-MOTOR.md`); logika provjere mijenja se samo ondje, a editor je preuzima. ED-OGL-27 i ED-KRUG-01 vrijede za sve osim ED-POB-163 i nisu ispisani.

### Popravci slabih mjesta

| ID i naslov | Val | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-163 Savjet o prvom licu poštuje fakultet: danas svima piše „Upute FPZG-a traže treće lice ili pasiv”. Navodi se pravilo fakulteta iz zadatka, a bez potvrđenog pravila savjet kaže da student provjeri upute svojeg kolegija | 8 | `H/hints/messages.hr.ts`, `H/hints/HintsHost.tsx` | ne | ne | ne |  |
| ED-POB-164 Bolja gramatika: editor preuzima nova Lektina pravila (sročnost, kondicional, veznici, s/sa, zarezi, anglizmi). Gramatika se u tekstu podcrtava tek kad Lektin ogledni skup potvrdi da su lažni nalazi rijetki | 8 | `LK/audits/grammar-hr.ts`, `H/lekta-core/advice.ts` | ne | ne | ne | POB-21, L5, L6 |
| ED-POB-165 Brojke koje se ne slažu: isti uzorak, udio ili zbroj s različitim vrijednostima u radu (npr. 120 i 95 ispitanika). Nalaz pokaže oba mjesta, a student ga može označiti kao opravdan | 8 | `LK/audits/numeric-consistency.ts`, `H/lekta-core/advice.ts`, `K/review/checks.ts` | ne | da | ne | POB-20, L7 |
| ED-POB-166 Svaki nalaz koji ima mjesto vodi na njega: u provjeri „Provjeri rad” danas samo tri vrste nalaza skaču na odlomak, ostale stoje „za cijeli rad” | 8 | `H/lekta-docx/model.ts`, `H/lekta-docx/LektaDocxCheck.tsx` | ne | ne | ne | POB-21, L8 |

### Iz Lekte u editor

| ID i naslov | Val | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-167 Stil iz jednog izvora: Lektina provjera stila („od strane”, razgovorni izrazi, prvo lice, duge rečenice) zamjenjuje kraći popis u editoru, pa podcrtavanje i kartica „Provjere” kažu isto | 8 | `H/hints/hints-model.ts`, `LK/audits/register.ts` | ne | ne | ne | POB-163, POB-20, L9 |
| ED-POB-168 Usporedba s vlastitim izvorima u editoru: prepisani odlomci bez navoda i brojke kojih nema u izvoru, uz priložene PDF-ove, Word i tekst. Radi na uređaju i pokazuje oba mjesta. Provjera pojedine parafrazirane rečenice ostaje u ED-NOV-11 | 9 | `LK/analysis/source-cross-check.ts`, `H/pdf-reader/`, `H/stem/` | ne | da | ne | POB-21 |
| ED-POB-169 Mentorovi komentari iz Worda kao zadaci: pri uvozu se čita tekst komentara i mjesto u radu, a student ih rješava jedan po jedan. Komentari ostaju na uređaju i ne ulaze u predaju; odgovori i riješeni komentari iz Worda označe se kao nepročitani | 9 | `LK/mentor/comment-tasks.ts`, `H/import/`, `H/comments/` | ne | da | ne | POB-62 |
| ED-POB-170 Provjera domaćih izvora: knjige i članci s Hrčka i Dabra provjeravaju se uz Crossref. Ishod je „pronađeno” ili „nije pronađeno”, nikad tvrdnja da je izvor izmišljen | 9 | `H/bibliography/existence/`, `packages/lekta/ductura/adapteri.ts`, `LK/citations/corpus-verify.ts` | ne | ne | ED-POB-170-SRV (kritično): Ruta za pretragu domaćih radova. Šalju se samo autor, naslov, DOI i godina izvora. Prije koda treba odlučiti odakle podaci dolaze (Lektin popis ili izravan upit); vlastita tablica znači migraciju, RLS i retke u matrici pristupa |  |
| ED-POB-171 Napredak kroz provjere: riješeno, ostalo i novo od zadnje provjere, bez učitavanja datoteka i bez javne ocjene; vidi ga samo student | 9 | `H/lekta-docx/`, `LK/history/finding-revisions.ts` | ne | da | ne | POB-166 |

### Nove provjere i pomoć

| ID i naslov | Val | Putanje | Krit. | Viz. | SRV | Deps |
|---|---|---|---|---|---|---|
| ED-POB-172 Obećano i napravljeno: poglavlja, ciljevi, pitanja i hipoteze najavljeni u uvodu uspoređuju se s poglavljima i zaključkom; pokazuje se što nedostaje | 12 | `K/review/checks.ts`, `H/right/` | ne | da | ne | POB-21, L10 |
| ED-POB-173 Sažetak prema radu: brojke, uzorak, metoda i nazivi u sažetku moraju postojati i u tekstu, i to jednaki; vrijedi i za engleski sažetak | 12 | `K/review/checks.ts`, `H/skeleton/` | ne | da | ne | POB-23, POB-165, L10 |
| ED-POB-174 Čist zaključak: savjet kad se u zaključku prvi put pojavi izvor, brojka, tablica ili kratica | 12 | `K/review/checks.ts` | ne | ne | ne | POB-21, L10 |
| ED-POB-175 Tablica ili slika bez objašnjenja: savjet kad je tekst samo spomene, a ne kaže što pokazuje, ili je uopće ne spomene | 12 | `K/review/checks.ts`, `H/table/`, `H/image/` | ne | ne | ne | POB-21, L10 |
| ED-POB-176 Ravnoteža izvora po poglavlju: oslanjanje na jedan izvor, mnogo doslovnih navoda, stariji izvori i odlomci bez izvora. Pragovi dolaze iz pravila fakulteta; bez njih se prikazuju samo brojevi | 12 | `H/bibliography/`, `H/right/` | ne | da | ne | POB-21, L10 |
| ED-POB-177 Citat iz druge ruke: navod oblika „prema Horvatu, citirano u…” u stilu fakulteta. U literaturu ide samo pročitani izvor, a student dobije savjet da potraži izvornik | 9 | `H/sources-mention/`, `H/citation-styles/`, `EC/document/citation/` | da | da | ED-POB-177-SRV (kritično): Posredni navod u ugovoru dokumenta (v5), uvozu i izvozu u Word i ODT | POB-107 |
| ED-POB-178 Moje česte greške: osobni popis onoga što se ponavlja, s kratkim objašnjenjem i primjerom. Čuva se samo na uređaju, student ga može obrisati ili ugasiti, a mentor i ustanova ga ne vide | 12 | `K/review/ignored.ts`, `H/right/` | ne | da | ne | POB-164 |
| ED-POB-179 Popravi u 15 minuta: nalazi poredani po trudu, najprije mali i sigurni, zatim oni o kojima treba razmisliti. Isti nalaz popravlja se odjednom, uz pregled svakog mjesta i jedno poništavanje | 12 | `K/review/FindingList.tsx`, `H/right/`, `H/lekta/format-actions.ts` | da | da | ne | POB-21, POB-166 |
| ED-POB-180 Isto lice i vrijeme kroz rad: miješanje „analizirali smo”, „autorica analizira” i „analizirat će se”; dopušta razliku između metode, rezultata i najave | 12 | `K/review/checks.ts` | ne | ne | ne | POB-164, L10 |
| ED-POB-181 Što mentor traži: uz česte komentare („proširi”, „argumentiraj”, „nejasno”, „izvor?”) stoji kratko objašnjenje i pitanja za provjeru. Tekst je unaprijed napisan, bez AI-ja i bez pisanja umjesto studenta | 12 | `H/comments/`, `H/phrases/` | ne | da | ne | POB-57 |

## 11. Prijedlozi pokriveni drugdje

Prijedloge iz prve skupine pokriva postojeći zadatak. Devet prijedloga koji do 23. 12. nisu imali zadatak dobilo ga je u odjeljku 10c, na zahtjev korisnika.

| Oznaka | Pokriva |
|---|---|
| B-Izvori-5 | ED-POB-111 (CSL JSON uvoz, #20) |
| B-Izvori-6 | ED-FAK-06 (#5 dohvat po DOI i ISBN) |
| B-Izvori-13 | ED-POB-112 (sinkronizacija s Zoterom i Mendeleyem, #20) |
| B-Fusnote-3 | ED-FAK-03 (#3 generator bilješke, skraćeni oblik, „isto”) |
| B-Unakrsne-1, B-Formule-6, B-Teoremi-3 | ED-FAK-08 (#9 numeracija po poglavlju) |
| B-Unakrsne-4, B-Formule-3, B-Sazetak-1, B-Lekta-8 | ED-FAK-10 (#12 višejezičnost) |
| B-Tablice-2, B-Tablice-3, B-Tablice-4 | ED-POB-137 (B-Tablice-2 i 3) i ED-POB-136 (B-Tablice-4) (#19) |
| B-Tablice-7 | ED-POB-141 (podslike, #23) |
| B-Tablice-6 | ED-STU-12 (tablica iz CSV-a) |
| B-Kod-1, B-Kod-2 | ED-POB-147 (više jezika koda, jedna lista, #8) |
| B-Lekta-5, B-Lekta-9 | ED-STU-07 (stil i čitljivost u Lekti) |
| B-Lekta-6 | ED-STU-04 (necitirano i bez izvora) |
| B-Povijest-6 | ED-STU-13 (vrati verziju ili poglavlje, kritično) |
| B-Izvoz-1, B-Formule-7 | ED-FAK-01 (#11 Word izvoz s OMML) |
| B-Izvoz-7 | ED-POB-160 (PDF/UA, #22) |
| B-Izvoz-8 | ED-STU-11 (naslovna stranica i izjava) |
| D-25 | ED-STU-14 (diktat, kritično) |

Napomena: B-Brojanje-5 („ne diraj”, trajna statistika bez ocjenjivanja) je načelo, a ne prijedlog, i nije broj među 114 prijedloga odjeljka B. Ostaje pravilo evidencije.

## 12. Tablica pokrivenosti

Svaki prijedlog stoji točno jednom. Oznake B-xxx-n su redni broj retka unutar odjeljka (Izvori, Fusnote, Unakrsne, Tablice, Formule, Kod, Teoremi, Naslovi, Sazetak, Kratice, Komentari, Lekta, Brojanje, Povijest, Izvoz, Uvoz). A-n i D-n su redni brojevi redaka u tablicama datoteka A i D, C-n je broj iz tablice C.

### A (17)

A-1 POB-02; A-2 POB-03; A-3 POB-03; A-4 POB-03; A-5 POB-01; A-6 POB-01; A-7 POB-12; A-8 POB-02; A-9 POB-13; A-10 POB-04; A-11 POB-04; A-12 POB-03; A-13 POB-11; A-14 POB-14; A-15 POB-05; A-16 POB-02; A-17 POB-06.

### B (114)

- Izvori (14): 1 POB-26; 2 POB-26; 3 POB-27; 4 POB-28; 5 POB-111; 6 pokriva ED-FAK-06; 7 POB-28; 8 POB-29; 9 POB-29; 10 POB-30; 11 POB-31; 12 POB-32; 13 POB-112; 14 POB-30.
- Fusnote (7): 1 POB-38; 2 POB-38; 3 pokriva ED-FAK-03; 4 POB-74; 5 POB-39; 6 POB-39; 7 POB-39.
- Unakrsne (7): 1 pokriva ED-FAK-08; 2 POB-40; 3 POB-40; 4 pokriva ED-FAK-10; 5 POB-40; 6 POB-41; 7 POB-41.
- Tablice (10): 1 POB-42; 2 POB-137; 3 POB-137; 4 POB-136; 5 NOV-01; 6 pokriva ED-STU-12; 7 POB-141; 8 POB-43; 9 POB-42; 10 POB-43.
- Formule (8): 1 POB-44; 2 POB-45; 3 pokriva ED-FAK-10; 4 POB-44; 5 POB-44; 6 pokriva ED-FAK-08; 7 pokriva ED-FAK-01; 8 NOV-01.
- Kod (6): 1 POB-147; 2 POB-147; 3 POB-46; 4 POB-46; 5 POB-46; 6 POB-46.
- Teoremi (5): 1 POB-47; 2 POB-47; 3 pokriva ED-FAK-08; 4 POB-49; 5 POB-47.
- Naslovi (6): 1 POB-48; 2 POB-49; 3 POB-48; 4 POB-49; 5 NOV-01; 6 NOV-20.
- Sazetak (4): 1 pokriva ED-FAK-10; 2 POB-23; 3 POB-23; 4 NOV-02.
- Kratice (5): 1 POB-50; 2 POB-50; 3 POB-51; 4 NOV-13; 5 POB-51.
- Komentari (6): 1 POB-57; 2 POB-73; 3 POB-58; 4 POB-57; 5 POB-56; 6 POB-56.
- Lekta (9): 1 POB-20; 2 POB-21; 3 POB-20; 4 POB-21; 5 pokriva ED-STU-07; 6 pokriva ED-STU-04; 7 POB-22; 8 pokriva ED-FAK-10; 9 pokriva ED-STU-07.
- Brojanje (4 prijedloga): 1 NOV-03; 2 NOV-03; 3 POB-24; 4 NOV-03.
- Povijest (6): 1 POB-54; 2 POB-54; 3 POB-55; 4 POB-55; 5 POB-56; 6 pokriva ED-STU-13.
- Izvoz (9): 1 pokriva ED-FAK-01; 2 POB-52; 3 POB-53; 4 POB-33; 5 POB-32; 6 POB-25; 7 POB-160; 8 pokriva ED-STU-11; 9 POB-53.
- Uvoz (8): 1 POB-34; 2 POB-35; 3 POB-35; 4 POB-36; 5 POB-36; 6 POB-36; 7 POB-37; 8 POB-61.

### C (28)

C-1 NOV-01; C-2 NOV-02; C-3 NOV-03; C-4 NOV-04; C-5 NOV-05; C-6 NOV-06; C-7 NOV-07; C-8 NOV-09; C-9 NOV-08; C-10 NOV-07; C-11 NOV-08; C-12 NOV-10; C-13 NOV-11; C-14 NOV-09; C-15 NOV-12; C-16 NOV-13; C-17 NOV-14; C-18 NOV-15; C-19 NOV-16; C-20 NOV-17; C-21 NOV-18; C-22 NOV-09; C-23 NOV-19; C-24 NOV-20; C-25 NOV-21; C-26 NOV-12; C-27 NOV-19; C-28 NOV-18.

### D (27 redaka u tablici)

D-1 POB-09; D-2 POB-06; D-3 POB-09; D-4 POB-15; D-5 POB-16; D-6 POB-17; D-7 POB-18; D-8 POB-19; D-9 POB-18; D-10 POB-59; D-11 POB-59; D-12 POB-60; D-13 POB-07; D-14 POB-04; D-15 POB-10; D-16 POB-08; D-17 POB-08; D-18 POB-08; D-19 POB-07; D-20 POB-06; D-21 POB-07; D-22 POB-07; D-23 POB-60; D-24 POB-60; D-25 pokriva ED-STU-14; D-26 POB-59; D-27 POB-04.

### Zbroj

| Dio | Redaka | U zadacima | Pokriva postojeće | Bez zadatka |
|---|---|---|---|---|
| A | 17 | 17 | 0 | 0 |
| B | 114 | 97 | 17 | 0 |
| C | 28 | 28 | 0 | 0 |
| D | 27 | 26 | 1 | 0 |
| Ukupno | 186 | 168 | 18 | 0 |

Zbroj je 17 + 114 + 28 + 27 = 186, isto kao u `00-pregled.md`. Daniel je 19. 12. odlučio da u plan ide apsolutno sve, pa svih 186 ostaje u planu, uključujući D-18, D-23 i D-14 (POB-08, POB-60, POB-04).

## 13. Otvorena pitanja

1. **Prečac kružnog izbornika.** Mod+. je na Windowsu Ctrl+., a taj prečac u editoru već uključuje „Način fokusa” (`H/toolbar/messages.hr.ts`). Prije ED-KRUG-01 treba odlučiti: krug dobiva drugi prečac ili se premješta „Način fokusa”. Do tada ni ED-KRUG-01 ni POB-04 ne mijenjaju postojeći prečac.
2. **Stariji radovi.** Radovi v4 ostaju v4, bez pretvorbe (odluka 19. 12.). Ako student u starom radu želi nove alate, moguća je samo kopija u novi rad, s vidljivim podrijetlom. Takvog zadatka u planu nema dok Daniel ne odluči.
3. **Praćene izmjene (POB-73).** **Odlučeno 22. 12.:** predlažu mentor i nastavnici s pristupom radu, a odlučuje samo student; autor se vidi kao uloga, bez imena; Word s izmjenama smiju izvesti student i nastavnik rada uz izričit odabir, predajna datoteka ih nikad ne sadrži. Vidi `G-pracene-izmjene.md`.
4. **Komentari iz Worda (POB-36).** Čitanje njihova sadržaja i autora mijenja ADR K8.
5. **Klik koji otvara krug (riješeno).** Odluka od 19. 12. (Shift i desni klik) ostaje. ED-POB-77 dodaje klik na ručku bloka i na „+”. Korisnik je to 23. 12. prihvatio; obični klik u tekst i dalje samo postavlja kursor.
