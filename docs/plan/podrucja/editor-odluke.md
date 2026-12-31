# Editor: odluke, pravila i preostale stavke

Doslovno preneseni retci s odlukama, pravilima i otvorenim pitanjima te retci s ID-evima kojih nije bilo u planu. Područje: [editor.md](editor.md). Ostali tekst dokumenta nije ovdje; ostaje u izvoru. Stanje u kodu nije provjereno.

## [EDITOR-STUDENT-PLAN.md](../EDITOR-STUDENT-PLAN.md)

- Otvoreno 11. 12. 2026. Vlasnik plana: sesija lab-editor. Daniel je plan odobrio 11. 12. („Može, zapiši plan u docs/plan i kreni”).
- Nikad obojen lijevi rub na obavijesti, navodu ni grešci. Bez točkica „·”. Ikone govore što znače.
- Nalaz je iz lokalnog pregleda 11. 12. 2026. na izmišljenom radu, u tamnoj temi, na 1440, 1250, 1050 i 400 px.

| Zadatak | Što ne valja | Gotovo je kad |
|---|---|---|
| ED-STUD-MOBITEL-PRIJELOM | Na 400 px list je smanjena stranica i tekst je oko 8 px. | Na širini do 640 px tekst se prelama na širinu zaslona u veličini od najmanje 16 px. Nema vodoravnog pomicanja lista. Prijelomi stranica vide se kao tanka oznaka, a ne kao smanjena stranica. Usklađeno s ED-DIZ-MOBITEL-M1 do M4, bez dupliranja. |

## [MASTER-5-DIO-2-EDITOR.md](../MASTER-5-DIO-2-EDITOR.md)

- Prilog uz [PLAN.md](../PLAN.md), razrada Mastera 5.0. Ne širi opseg i nije zaseban plan. Temelj: plan editora i reprodukcije od 29.12.2026., ovdje samo editor dio, poslovi 23 do 56 tog plana. Reprodukcija je dio 3.
- Kontrolne točke: 15.1.2027. tehnička spremnost, 22.2.2027. proba na fakultetu, ljetni semestar 2027. prvi formalni pilot. Rokovi u tablici završavaju dokazom na stagingu, ne spajanjem PR-a.

## [PROGRAMSKI-JEZICI-DUCTURA-2026-12-29.md](../istrazivanja/PROGRAMSKI-JEZICI-DUCTURA-2026-12-29.md)

- AI agenti dobro rade Rust kad imaju testove i poruke prevoditelja, ali vlasništvo i životni vijek i dalje uzrokuju više krugova popravaka nego u TypeScriptu, Pythonu ili Gou. Zato Rust modul mora biti malen, s jasnim ulazom i izlazom, jakim testovima i mjerenjem prije i poslije.
- Ekosustav je manji od Nodea, a kompatibilnost s npm paketima nije uvijek bez trenja. Za glavni Ductura poslužitelj nema dovoljnu prednost. Za sigurno pokretanje tuđih ili generiranih skripti može biti koristan.
- Za Ducturu Go ima smisla za buduće pozadinske servise: obrada datoteka, izvoz, obavijesti, sinkronizacija, provjere u pozadini, alati za orkestratora i servisi koji moraju jeftino raditi pod opterećenjem.
- Mjerenje pokazuje da je sadašnji dio stvarno usko grlo.
- Prototip na pravim podacima pokazuje veliku korist, ne samo mikrotest.
- Modul ima jasnu granicu, testove i mogućnost povratka na staro.
- AI agenti ga mogu održavati bez stalnog ljudskog spašavanja.
- Funkcionalni jezici i BEAM ekosustav: https://ttlab.hopto.org/blog/culture/2026-05-14-functional-languages-2026-survey-haskell-elm-roc-gleam-unison-ocaml-fsharp-deep-dive?lang=en

## [REVIZIJA-EDITORI-WORD-LIBREOFFICE-LATEX-2026-12-29.md](../REVIZIJA-EDITORI-WORD-LIBREOFFICE-LATEX-2026-12-29.md)

- Provjereno prema službenoj dokumentaciji 29.12.2026. Neprovjereno je označeno.

| Funkcija | Tko ima | Zašto Ductura ne |
|---|---|---|
| Gotove rečenice na razinama 0 do 2 | AI pisanje općenito | pomoć ne smije prekršiti pravilo kolegija, kostur bez gotovog teksta |
| Rangiranje studenata po sumnji ili ocjeni | analitike i redovi pregleda | red pregleda po roku i statusu, rangiranje postaje presuda |

- LibreOffice 26.8 nova grana od 26.8.2026., 26.2 održavanje, bez generativne AI funkcije prema TDF. Pages 16.0 traži iOS 26, iPadOS 26, macOS 26, dio AI funkcija traži Creator Studio i Apple Intelligence, Intelligent Assistant beta samo američki engleski. Word funkcije ovise o Microsoft 365 pretplati, Word 2024 jednokratna verzija bez stalnih nadogradnji, opseg Copilota neprovjeren u potpunosti. Docs natpisi, križne reference i popis natpisa novo od 18.11.2026. Typst komentari traže Pro ili Teams vlasnika, praćenje izmjena i povijest verzija planirani, ne dovršeni. Overleaf Track Changes, puna povijest i integracije literature premium, offline 2 minute besplatno. Hrvatski pravopis, gramatika i diktiranje u Word, Docs, Pages, LibreOffice, Overleaf i Typst nisu dokazani u ovoj provjeri. To je prostor za Lekta.
- Grupno istodobno pisanje za pilot ili poslije. Plan ga odgađa.
- Zotero uvoz za pilot ili poslije. Studenti ga već koriste.
- Diktiranje hrvatski provjeriti na stvarnom uređaju prije obećanja.
- AI razina 3 pružatelj i trošak, prag tihog znaka, oblik izvoza evidencije i zadržavanje loga i dalje čekaju iz plana editora.

## [STUDIO-AI-CRTEZI.md](../STUDIO-AI-CRTEZI.md)

- Datum: 22. 12. 2026.
- Status: vlasnik je 22. 12. 2026. prihvatio smjer („može sve”) i oba prijedloga s kraja dokumenta („Da, vrijede oba prijedloga”). Gradnja je u tijeku.
- Vezano: [STUDIO-PLAN.md](../STUDIO-PLAN.md), [STUDIO-V12-CONNECT.md](../STUDIO-V12-CONNECT.md) (paket 8), Ductus `docs/PRODUCT.md` §5 i §8.

| Red | Crtež | Zašto |
| --- | --- | --- |
| 3 | Tlocrt i jednostavan tehnički crtež | Mjere moraju biti točne, a crtanje je često baš ono što se ocjenjuje. |

- **Granica:** student može nacrtati nešto pomoću AI-ja izvan Studija i to precrtati ili uvesti. Studio to ne može otkriti i ne smije tvrditi da može.
- Dopuštenje daje nastavnik za svaki zadatak. Studio je bez prijave, pa sam ne zna pravila kolegija: student ih vidi u Ducturi, a zadatak ih može prenijeti u Studio kroz paket.
- Izvan zadatka, za vlastite bilješke, student AI crtež koristi slobodno.
- Zadatak ne smije zahtijevati AI (Ductus `docs/PRODUCT.md` §8).
- [x] **Upit:** uz oznaku „navedeno: iz AI alata” sprema se i upit koji je Studio složio. Nastavnik ga vidi u poslanom radu, a student prije slanja vidi što se šalje.
- [x] **Zadatak bez pravila o AI-ju:** funkcija radi, a uz crtež uvijek stoji oznaka.

## [V3-VIZ.md](../V3-VIZ.md)

- Stanje 23. 11. 2026. Snimka Claude Doca (https://claude.ai/artifact/42ZpGSuVfoDsXX1jNRxBHG); ova datoteka je mjerodavna kopija u repou.
- axe prolazi na svakom ekranu; kontrast se popravlja tokenom, nikad gašenjem provjere.

| Zadatak | Područje | Stanje | Tko radi |
| --- | --- | --- | --- |
| VIZ-0, S1–S4b, E1–E4, N1–N6 | Tokeni, komponente i svi ekrani triju uloga | Spojeno | — |

- Stil samo iz tokena i komponenti @ductura/ui. Ono čega nema dodaje se kao komponenta ili varijanta u packages/ui s kataloškim unosom svih pet stanja, nikad kao lokalni stil na stranici.
- axe se nikad ne gasi; kontrast se popravlja tokenom.
- **Stvarne brojke danas.** Ekran „student: moji zadaci” odstupa 10,0 / 6,5 / 4,8 / 4,1 % na 390 / 768 / 1100 / 1280 px (mjereno u #543, prije VIZ-CSS i VIZ-PODACI).
- **Vrata.** Uključuju se kad svi ekrani budu ispod praga; do tada viz-usporedba samo izvještava.
- **Mjera.** Razlika se računa po pikselima s tolerancijom 24 po kanalu, zadana tema je svijetla. Tamna tema još nema svoj prolaz; treba ga dodati u viz-usporedbu.
- **Lokalni RAM.** VIZ rad pisaca ide samo u oblak; graditelj lokalno radi VIZ-WCAG.
- **Odluka Daniela 23. 11.:** „Da, i tamna tema neka prođe prag od 2 %.” Prolaz tamne teme dodaje se u viz-usporedbu prije uključivanja vrata.

## [editor-dorada.md](../editor-dorada.md)

- Daniel je plan odobrio 7. 12. 2026.

| # | Dio | Što | Vel. |
|---|---|---|---|
| 1 | Prekršaji pravila | Statusna traka spaja tekst s „ · ” (`StatusBar.tsx:135,144`, zabranjeno), a njezini testovi to zaključavaju. Ostali prekršaji: zakucani „Student A” (`PagedSheet.tsx:47`) i „Zagreb” (`PrintExportDialog.tsx:52`) te proturječni tekst „sve provjereno u redu, 0 u redu”. | S |
| 4 | Statusna traka | Spremanje lijevo, broj riječi i provjere desno. Broj s razdjelnikom tisućica; rok dalji od godinu dana kao datum. Na 400 px samo broj riječi. | S |

| # | Dio | Što | Vel. |
|---|---|---|---|
| 10 | Asistent i Mentor | Kartice ne smiju izgledati onemogućeno. „Razgovori” u jednom stupcu, bez velikih slova. Onemogućeni gumbi dobivaju jasan obris i razlog. | M |

## [editor-istrazivanje/A-interakcija.md](../editor-istrazivanje/A-interakcija.md)

- Evidencija pisanja je zaštićena (`editor-core/src/editor/source.ts` `handlePaste`/`handleDrop`, oznaka `paste`); svaki prijedlog o lijepljenju, povlačenju i umetanju mora proći isti put i označen je „evidencija”.

| Točka | Sada (putanja) | Kako rade drugi | Prijedlog | Prior. | Dira |
|---|---|---|---|---|---|
| Bubble: koje radnje | Uvijek isti: podebljano, kurziv, citiraj, odloži, kopiraj, komentar (`bubble-model.ts` `BUBBLE_ACTIONS`); „U blok-citat” i „U fusnotu” samo u desnom kliku i paleti | Docs/Notion: bubble ovisi o odabiru (poveznica: otvori, uredi, ukloni; slika: poravnanje, zamjena; tablica: stupci) | `bubbleActions(input)` već prima kontekst: dodati vrstu odabira. Poveznica: Otvori, Uredi, Ukloni. Naslov: razina gore/dolje. Citat: Navedi izvor. Slika/formula/tablica: „Uredi” (kao `contextButton` u `toolbar/context-button.ts`). Više odlomaka: bez „Citiraj”, s „U popis”. Isti gumbi, isti kompaktni oblik | A | ne (Evid samo ako se doda umetanje) |
| Povlačenje blokova/slika/poglavlja | Slika: samo promjena širine (`image/image-view.ts`); poglavlja: tipke Alt+Shift+↑/↓ i gumbi (`left/ChapterPanel.tsx`); bez ručke bloka; PM `handleDrop` samo bilježi izvor (`source.ts`) | Notion: ručka ⋮⋮ na hoveru, plave vodilice, Alt kopira (potvrđeno); Scrivener: povlačenje dokumenata i fusnota (potvrđeno) | (1) Povlačenje poglavlja u lijevoj strukturi (isto što i tipke, ista funkcija). (2) Ručka bloka tek nakon (1), uz Mod+Alt+↑/↓ kao tipkovnička zamjena. Drop mora ostati događaj izvora „drop” | B | Evid (drop), Shema ne |
| Lijepljenje | Uređivač: `handlePaste` samo bilježi izvor (`source.ts`); `transformPasted` samo čisti nepohranjive znakove (`storable-input.ts`); HTML se čita samo ako prolazi shemu (`extensions-v4.ts`); ugniježđeni popisi postaju razine u v5 (`paste-levels-v5.test.ts`); kod je običan tekst; nakon lijepljenja ponuda „Što je ovo?” (`paste-what/paste-what.ts`, 3+ riječi) i „Prepoznat izvor” (`paste-source/paste-source.ts`, 8+ riječi). Nema tihog popravka tvrdih lomova redaka i crtica iz PDF-a pri umetanju | Word: tri izbora (zadrži izvor, spoji, samo tekst), zadani postavlja korisnik (potvrđeno); Docs: Ctrl+Shift+V običan tekst (potvrđeno) | (1) Ponuda „Spoji retke PDF-a” samo kad zalijepljeno ima tvrde lomove sredine rečenice; popravlja kao `normal()` (crtica+novi red+malo slovo = spoji). (2) Eksplicitni „Zalijepi kao običan tekst” (Mod+Shift+V) kao radnja izbornika i palete. (3) Dojava „Zalijepljeno iz Worda: stilovi uklonjeni”. Sve ostaje oznaka `paste` | A | **Evid** (kritično): izmjena teksta prije ili poslije mora biti `asAppChange` kao u `quotePasted`, a izvor ostati „paste”; ne smije skriti količinu zalijepljenog |
| Poništi i ponovi | Mod+Z, Ctrl+Y (Mac Cmd+Shift+Z) u popisu; svježa povijest nakon učitavanja (`startFreshHistory` u `LocalDocument.tsx`); izmjene tražilice nisu u povijesti pri pregledu, „zamijeni sve” je jedan korak | Word: gumb poništi s popisom radnji; Docs: isto | Gumb „Poništi” s imenom radnje u opisu („Poništi: lijepljenje”), isti korak poništava ponudu „Što je ovo?”; jedan korak poništava jedno lijepljenje i oznaku | C | Evid (ne smije poništiti zapis nego samo izmjenu) |
| Pristupačnost | Tekstno polje `role="textbox"`, `aria-multiline`, `aria-label` (`LocalDocument.tsx` r. 520); popis „/” je `listbox` s `aria-activedescendant`; 163 pojave `aria-live`/`role="status"` u host/editor; `spellcheck: "false"` zadano (Lekta umjesto preglednika) | WCAG 4.1.3: poruke stanja bez fokusa (živa regija mora postojati prije poruke) | Jedna trajna `role="status"` regija za editor: „Zalijepljeno 120 riječi”, „Poglavlje premješteno”, „Odabrana rečenica” (već postoje tekstovi, npr. `t.chapter.moved`); najava broja rezultata „/”; bubble s `role="toolbar"` i strelicama | A | ne |

## [editor-istrazivanje/B-postojece-funkcije.md](../editor-istrazivanje/B-postojece-funkcije.md)

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Dohvat po DOI i ISBN preko poslužitelja (Crossref, Open Library); polite pool traži kontakt e-mail pa to ne smije biti osobni podatak studenta | Unos izvora ručno je najveći trošak u pisanju | Zotero „Add by identifier”, Word (ne), Paperpal, Writefull | A | SRV |
| Potvrda stilova s fakultetom, uklanjanje „derived”; test na stvarnim primjerima iz priručnika | Student ne smije pasti na zarez; provenance sam kaže da nije potvrđeno | Ustanove objave vlastiti CSL; Zotero style repository | A | - |

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Poveznica na bilješku iz teksta (unakrsna referenca na fusnotu) | Pravo i humanistika: „vidi bilj. 12” mora ostati točno nakon umetanja | Word NOTEREF | B | S |

- Slabosti: tablica je jedan atom, ćelije su čisti tekst do 1000 točaka koda, najviše 3000 ćelija; nema poravnanja stupaca (postoji `isNumeric` u `table-ops`, ali LaTeX uvijek `l`); nema bilješki ispod tablice (samo „izvor”); nema zaglavlja koje se ponavlja na sljedećoj stranici; nema oznaka ni formula u ćelijama; LaTeX izvoz piše `\begin{tabular}{|l|l|}` i ne zna za spajanja, boje ni dugu tablicu; potpis slike je jedan red; nema podslika.

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Poravnanje po stupcu (lijevo, sredina, desno, po decimalnoj točki za brojeve) | Brojke u tablici moraju biti poravnate; `isNumeric` već postoji | Word, Google Docs, LaTeX `siunitx` S stupci | A | S, W |
| Popis slika i tablica: potpuni naslov, kratki naslov za popis (kao `\caption[kratki]{dugi}`) | Dug potpis ne smije u popis | Word „Table of Figures”, LaTeX | C | S |

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Automatska oznaka jezika (`lang`) za cijeli summary i ključne riječi na engleskom, pravopis po jeziku | Pravopis ne smije označiti engleski tekst kao pogrešku | Word proofing language po odlomku | A | - |

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Upozorenje: kratica upotrijebljena prije definicije ili definirana pa nikad upotrijebljena | Pravilo svih priručnika; lako izvedivo iz iste liste | Grammarly, Paperpal provjera kratica | A | - |

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Podsjetnik i rok uz komentar tipa „obavezno” (`must`), vidljiv u ploči roka | Veže na plan rada | Linear/Asana stil | C | SRV |

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Prepoznavanje premještenog odlomka | Preuređivanje poglavlja ne smije izgledati kao brisanje i dodavanje | diff-match-patch semantika, Word Compare „moved” | B | - |

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Provjera „jednako na ekranu i u PDF-u” (paged pregled naspram poslužiteljskog PDF-a) kao automatski test s tolerancijom | Student mora vidjeti što predaje | Typst (jedan motor), Word | A | SRV |

| Poboljšanje | Zašto | Kako rade drugi | Prio | Dira |
|---|---|---|---|---|
| Slike i OMML formule iz .docx (sa dodjelom potpisa i alt teksta) | Rad sa slikama ne smije izgubiti slike | Pandoc, Docs | B | S, SRV |

## [editor-istrazivanje/D-tijek-pristupacnost.md](../editor-istrazivanje/D-tijek-pristupacnost.md)

- Datum: 19. 12. 2026. Samo čitanje koda i web pretraga. Kod: `C:\ductura\wt-ed-oblik`. Granice: izgled ostaje ogledni rad, dodatno ide u prozor.
- Spremanje je već jače od uobičajenog: osam stanja (`packages/editor-core/src/sync/states.ts`), bez općenitog „Spremljeno", sukob i oporavak uvijek odlučuje autor. Nedostaje vidljivost: stanje treba biti stalno čitljivo i najavljeno čitaču zaslona.
- Za duge radove postoji dobar uzorak (PERF-4, 7, 9, 11, 12: odgođeno brojanje, provjere u workeru), ali nema virtualizacije ni `content-visibility` u editoru; to je najveći rizik na 100+ stranica i mjeri se prije izmjene.

| Tema | Sada (putanja) | Kako rade drugi | Prijedlog | Prioritet | Dira |
|---|---|---|---|---|---|
| Mobitel: tipkovnica | Nema `visualViewport` ni VirtualKeyboard API u `host/editor` | Docs i Notion drže traku nad tipkovnicom; iOS se ponaša drugačije od Chromea | `visualViewport` resize + `env(keyboard-inset-height)` kao rezervni put: kursor uvijek vidljiv, traka iznad tipkovnice | A | WEB |

- Tipkovnica na zaslonu: `visualViewport` + traka iznad tipkovnice, kursor uvijek vidljiv (A).

## [editor-istrazivanje/G-pracene-izmjene.md](../editor-istrazivanje/G-pracene-izmjene.md)

- Status: **ODLUČENO** (Daniel, 22. 12. 2026.: „Da, prihvaćam sve tri”). Vrijede sve tri preporuke iz odjeljka 6. Izrada ide redom kroz `red.json`. Stanje u odjeljcima 1 i 2 pročitano je iz koda na `main` (WEB i SRV, 22. 12.); aplikacija za ovaj nacrt nije pokretana.

| Word | Naš editor danas |
|---|---|
| Mentor piše izravno u tekst, a svaka promjena postaje prijedlog | Mora označiti tekst i ispuniti polje |

- Obični izvoz ostaje potpuno isti, s istim kontrolnim zbrojem. Datoteka za predaju nikad ne sadrži izmjene.
- **Tko smije predlagati?** Odluka: mentor i nastavnici koji već imaju pristup radu. Odlučuje samo student. Kolege studenti ne predlažu zamjene.
- **Kako se vidi autor?** Odluka: uloga („Mentor” ili „Nastavnik”), a autoru „Vaš prijedlog”. Ime se ne prikazuje. Razlika između mentora i nastavnika traži promjenu na poslužitelju, jer je danas nema.
- **Smije li Word s izmjenama izaći iz aplikacije?** Odluka: da, studentu i nastavniku tog rada, uz izričit odabir pri izvozu. Kao autor u Wordu piše uloga, ne ime.

| Dio | Repo | Što | Kritično | Čeka |
|---|---|---|---|---|
| a | WEB | Postojeći prijedlozi vidljivi u tekstu, sljedeća i prethodna, prihvati i odbij na mjestu | da | POB-57 |
| b | WEB | Prihvati sve i odbij sve | da | a |
| c | SRV | Umetanje bez označenog teksta, povlačenje i promjena vlastitog prijedloga, uloga autora | da | - |
| d | WEB | Način „Predlažem” za mentora | da | a, c |
| e | SRV | Izmjena preko više odlomaka | da | c |
| f | SRV | Word s izmjenama kao zasebna inačica izvoza | da | POB-58-SRV |
| g | WEB | Odabir pri izvozu | da | f |

## [podaci-i-izracuni/README.md](../podaci-i-izracuni/README.md)

- Zamisao je odobrio Daniel 26. 12. 2026.: „Može, upiši u plan i napravi uzorak. Ali ne želim njima ništa plaćati, nego da mi napravimo to za obrazovanje što oni nude ovako”. Izgled je odobrio istog dana: „Ali mi se sviđa izgled, ideja je top, baš mi se sviđa”. Izrada počinje nakon 22. 2. 2027., nakon osnovnih funkcija uređivača i reprodukcije.
- Dva puta spajaju se u jedan zaslon, kako traži točka 2b u [NOVE-FUNKCIJE-2](../NOVE-FUNKCIJE-2.md). Uz to idu STE-STA-1 i STE-STA-2 iz [EKRANI-ZADACI](../EKRANI-ZADACI.md), N1 i N5 iz [LEKTA-MOTOR](../LEKTA-MOTOR.md) te TEH-70, TEH-85 i TEH-162 iz [TEHNICKI-RADOVI](../reprodukcija-i-editor/TEHNICKI-RADOVI.md).
- Daniel, 26. 12. 2026.: „da li se može recimo uvesti podaci preko CSV, recimo iz Excelice ili iz Google ankete, znači pomoću toga, kada može biti automatizirano”.
- Svih osam odobrio je Daniel 26. 12. 2026.: „Može sve”. Sve su u [uzorku](../podaci-i-izracuni/uzorak.html). Rade se nakon prve verzije, istim redom.
- Vezanje brojke uz podatke mijenja dokument, a prilaganje podataka mijenja predaju. Oboje je kritično i traži neovisni pregled.
- Nastavnikova provjera traži da student podatke priloži. Prije toga treba odgovor iz DPIA-e o podacima ispitanika, rok čuvanja i uklanjanje imena i drugih osobnih podataka.
- Nastavnik u primjeru za nastavu vidi studente abecedno, bez poretka i ocjene. Student ne vidi rezultate drugih.
- Podaci promijenjeni nakon predaje ne mijenjaju predani rad.
- Svaki postupak ima test prema neovisno izračunatim vrijednostima. U uzorku se Welchov t-test i hi-kvadrat na oglednim podacima podudaraju sa SciPyjem, a Cronbachov alfa s NumPyjem.
- Za kasnije korake otvorena je licenca: Pyodide je pod MPL-om, koji sadašnje pravilo o licencama ne propušta. Izvođenje koda traži i izmjenu CSP-a za WebAssembly. Oboje se rješava prije izrade.

Daljnje preneseni redci: [editor-odluke-2.md](editor-odluke-2.md).
