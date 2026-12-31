# Područje 1: editor

Prenesene odluke, pravila i preostale stavke: [editor-odluke.md](editor-odluke.md).

Jedini plan za editor za pisanje. Cilj, faze i vrata su u [PLAN.md](../PLAN.md). Reprodukcija i evidencija imaju vlastito područje.

## Cilj

Student na mobitelu i računalu, bez izlaska u drugi alat: otvori zadatak, piše, citira, koristi Lektu uz oznaku prije slanja, odgovara na komentar, vidi rubriku i AI razinu, preda točnu verziju i vidi potvrdu; nastavnik vidi isti rad, komentare, rubriku i evidenciju. Test cijelog toka u CI-ju, pad blokira spajanje. Danielova provjera na telefonu prije 22. 2. 2027. (Izvor: `MASTER-5-DIO-2-EDITOR.md`, „Prihvat editora”.)

## Pravila

1. Prvo sučelje, editor vrhunski sa svim opcijama, reprodukcija vrhunska, sve ostalo dodaci. Gotovo je tek kad radi na stagingu i Daniel vidi na mobitelu; spojeno nije prihvaćeno. (Odluka vlasnika, `MASTER-5-DIO-2-EDITOR.md`.)
2. Bez AI postotka i presude; student vidi isti zapis kao nastavnik. (Isto.)
3. Jedan zadatak, jedan PR, zelen CI; neovisan pregled za prijavu, ovlasti, evidenciju, predaju i CI. (Isto.)
4. Kritično je sve što dira evidenciju, predaju, lijepljenje, povlačenje, sukob kartica, oporavak, diktat u tekst, prijavu, prava ili migracije: traži ODOBRENO na točnoj glavi. (`editor-istrazivanje/F-plan-zadataka.md` §1.)
5. Vizualni zadaci rade se lokalno i imaju snimke na 1440, 1250, 1050 i 400 px; izgled ostaje kao ogledni rad, dodaci idu u prozor. (Isto.)
6. Poslužiteljski dio postoji samo kad se mijenja ugovor, migracija, Word izvoz ili uvoz, ili dohvat DOI-ja; web ne počinje prije ugovora. (Isto.)
7. Motor ostaje postojeći Tiptap/ProseMirror. (PLAN.md, tehnološki temelji.)
8. Naglasak je plavi Sky Blue svugdje, i u editoru. Vizualno uređivanje cijele aplikacije je zadnja faza, nakon svih funkcija; tada se ponovno razmatra zlatna u editoru i crna podloga prozora. (Daniel, 31. 12. 2026., prenio orkestrator.)
9. Citate i literaturu oblikuje vlastiti formatter s JSON stilovima (`config/citation-styles/*.json`). Bez `citeproc-js`, `@citation-js/plugin-csl` i CSL XML stilova zbog licencija; MPL-2.0 paket smije samo nepromijenjen, zaseban i bez naplate. (D-255, D-83; `editor-istrazivanje/F-plan-zadataka.md`, ED-POB-31/33.)

## Namjerno ne radimo

Izvor: `REVIZIJA-EDITORI-WORD-LIBREOFFICE-LATEX-2026-12-29.md` §3.

- AI koji neograničeno piše tekst i gotove rečenice na razinama 0 do 2.
- Slanje teksta vanjskom AI-ju bez studentova znanja.
- Tiha mentorova izmjena studentova teksta (samo prijedlog koji student prihvati ili odbije).
- Službena ocjena u Ducturi (ostaje u Merlinu) i rangiranje studenata po sumnji ili ocjeni.
- OIB i drugi nepotrebni osobni podaci.
- Predložak koji krši pravila fakulteta i zatvoren format kao jedini izlaz.

## Redoslijed

Pravilo od 29. 12. 2026.: zadaci nemaju datumske rokove, radi se po redoslijedu, prioritetu, ovisnostima i valovima ([DIO 3](../MASTER-5-DIO-3-REPLAY-EVIDENCIJA.md)). Vanjski rokovi natječaja, konferencija i HZZ-a ostaju. Kao cilj ostaju i dvije točke: 15. 1. 2027. (tehnička provjera) i 22. 2. 2027. (proba pilota); drugih rokova nema (radna odluka orkestratora).

1. Jezgra koja ne gubi rad: zadatak uz rad, struktura, outline, offline oporavak, povratak verzije, mobilni editor.
2. Pisanje: kostur, bilješke, plan sesije, pomoć po AI razini, argument i izvor, provjera citata, Lekta u editoru.
3. Revizija, prečaci, performanse, uvoz i izvoz, oznake izvora, tehničko pisanje.
4. Ostali poslovi E01–E34 iz DIO 2.

## Popis zadataka

Jedini popis zadataka za područja 1 i 2 su kartice u `docs/plan/reprodukcija-i-editor/` (`RED.md` i `RED.jsonl`: ID, datoteke, gotovo kad, ovisi o, kritično, model, stanje). Mapu održava sesija „13 · Razrada zadataka”; ovdje se kartice ne prepisuju. Do spajanja te mape na main vrijedi dosadašnji `editor-istrazivanje/F-red.json`.

## Praznine bez kartice

Preneseno iz `PLAN-REPRODUKCIJA-I-EDITOR.md`. NOVO-1 do NOVO-8 nisu u registru kartica i ovdje nisu provjereni u kodu. Održivač kartica (sesija 13) od njih radi kartice ili ih spaja s postojećima. NOVO-9 do NOVO-11 preneseni su iz `RADNI-PROSTOR.md`, također bez kartica.

| Oznaka | Zadatak | Kritično | Gotovo kad | Srodne kartice |
|---|---|---|---|---|
| NOVO-1 | Dovršene značajke u `packages/app/src/host/` koje ne koristi nijedan zaslon: `editor/bibliography/existence` (povučen ili nepostojeći izvor), `editor/typography-live`, `editor/import-repair`, `editor/defense-cards`, `editor/sheet-stats`, `teacher/direct-edit/browser`, `teacher/similarity-categories`, `teacher/rubric-history`, `student/portable-record`, `student/conversations`, `student/statistical-analysis`, `student/qual-search`; uz njih `CropDialog` (izrezivanje slike) | po dijelu | svaka je spojena, zamijenjena ili obrisana s razlogom | — |
| NOVO-2 | Radnje poslužitelja bez poziva iz aplikacije (oko 270, gornja granica) | ne | popis razvrstan: treba zaslon, nije za preglednik, suvišno | — |
| NOVO-3 | Obavijest studentu kaže da se brzina i ritam ne računaju, a nastavnikov „Rad” prikazuje riječi u minuti, pauze i ritam; D-319 dopušta opis bez presude; vrijede i [D-334 i D-338](reprodukcija-i-evidencija.md) | da | student vidi iste brojke kao nastavnik i obavijest je točna | — |
| NOVO-4 | Traka i dijalog predaje proturječe si o mjestima bez izvora | da | oba kažu isto | ED-STUD-OBAVIJEST-OZNAKE (gotovo), ED-STUD-PRIJE-PREDAJE |
| NOVO-5 | Nastavnik ne može uključiti zajednički dokument; kartica doprinosa je svima isključena | da | nastavnik ga uključuje i kartica doprinosa radi | GR-01 |
| NOVO-6 | FPZG stil citiranja i dalje je zadani za sve | ne | zadani stil ne ovisi o jednom fakultetu | ED-POB-107 i poslužiteljski dio |
| NOVO-7 | Izvoz novog oblika ne prati stil, uvijek je numerički | ne | izvoz prati odabrani stil | ED-POB-107-SRV, ED-POB-108-SRV |
| NOVO-8 | Novi radovi još se otvaraju u starom obliku v4; prije koraka 5 | da | novi rad nastaje u novom obliku | ED-POB-63, ED-POB-63-SRV |
| NOVO-9 | Isti rad u dva okna (RAD-ED-1): piše samo jedno, ostala su samo za čitanje i to jasno pokazuju; poslužitelj provjerava verziju; kopiranje iz okna za čitanje u okno za pisanje bilježi se kao interno lijepljenje s porijeklom | da | dva okna istog rada ne mogu oba pisati; dokaz ima jedan niz događaja i razlikuje interno od vanjskog lijepljenja | |
| NOVO-10 | Raspored u ispitu (RAD-ISP-1): spremljeni raspored se ne primjenjuje, izdvojeni prozori zatvaraju se na početku i vraćaju poslije, prava se ponovno provjeravaju | da | prolazi scenarij ispita s otvorenim i izdvojenim oknima | NOVO-9 |
| NOVO-11 | Pomoćna okna editora (Lekta, komentari, struktura) mijenjaju širinu (RAD-PLO-4) | ne | okna se razvlače mišem i tipkovnicom; na uskom zaslonu nema razdjelnika | RAD-UI-3 iz RADNI-PROSTOR |

Uvjet D-337, kojeg nema u kartici GR-11: procjenu kolega u timu student vidi bez imena, nastavnik s imenima, i to piše u obavijesti prije početka.

## Prihvat po poslu

Mjerila „gotovo kad” za poslove E01–E34 stoje u [DIO 2](../MASTER-5-DIO-2-EDITOR.md); ovdje se ne prepisuju. Izvedba ide po karticama. Posao završava dokazom na stagingu. Ta datoteka se ne briše dok svaki ID E01–E34 nije pridružen kartici ili odbačen s razlogom (`plan-pokrivenost`).

Poslovi po ID-u (kratki naziv; vezu na kartice dodaje sesija 26):

- **E01** Zadatak uz rad
- **E02** Struktura i naslovnica po fakultetu
- **E03** Outline, skok na poglavlje, broj riječi ukupno i po poglavlju
- **E04** Offline oporavak bez gubitka i bez duplikata
- **E05** Povratak na stariju verziju kao nova verzija, PR #3828
- **E06** Mobilni editor i pristupačnost tipkovnicom i čitačem, PR #3687 dovršiti
- **E07** Kostur iz zadatka i rubrike, bez gotovog teksta
- **E08** Bilješke i izvori uz odlomak, samo studentu
- **E09** Plan sesije i nastavak gdje je student stao
- **E10** Pomoć kad student zapne, po AI razini, bez gotovih rečenica na razinama 0 do 2
- **E11** Argument, dokaz i stranica izvora, PR #3845 popraviti
- **E12** Provjera izmišljenog citata prije predaje
- **E13** Lekta u editoru
- **E14** Revizija nakon komentara, prije i poslije, PR #3848 spojiti i #3838 popraviti
- **E15** Prečaci kao Docs i Word, lijepljenje bez tuđeg formatiranja, evidencija zalijepljenog …
- **E16** Performanse na radu od 100 stranica, izmjereno
- **E17** Uvoz DOCX s evidencijom uvoza vidljivom nastavniku, PR #3849 spojiti
- **E18** Izvoz DOCX, PDF i LaTeX vjeran oglednom radu, provjeren na pravim radovima, PR #3841 …
- **E19** Šest oznaka izvora na zapisu, web #3846 i server #2188 spojiti
- **E20** Tablice i graf iz tablice provjereni, natpis i izvor
- **E21** Slike s natpisom i izvorom, slika bez izvora označena
- **E22** Vizualna formula s LaTeX-om iza nje, PR #3840
- **E23** Crtež povlačenjem, svaka promjena verzionirana
- **E24** Tehničke promjene u povijesti rada
- **E25** Poravnanje i uvlake, PR #3842
- **E26** Komentari otvoren, riješen, zatvoren, povijest ostaje
- **E27** Prijedlog izmjene, student prihvaća ili odbija s razlogom
- **E28** Draft checkpoint vidljiv oboma
- **E29** Red pregleda bez rangiranja studenata
- **E30** Rubrika do kraja, promjena ocjene uz dodatnu potvrdu i trag
- **E31** AI razine 0 do 3 u sučelju
- **E32** Tihi znak za velik zalijepljeni blok bez revizije, student vidi isti zapis i objašnjava …
- **E33** Izvoz evidencije uz dodatnu potvrdu, trag u dnevniku
- **E34** Brisanje računa i zadržavanje predaje, PR #3775 prije pravih podataka

## Glavni rizici

Gubitak rada pri prekidu veze (E04); mobilni editor koji tjera studenta u Docs (E06); pomoć koja prekrši AI razinu (E10, E31); Lekta šalje tekst bez znanja studenta (E13); uvoz i lijepljenje prikriju podrijetlo (E15, E17, E19); lažan tihi znak (E32); izvoz nevjeran oglednom radu (E18, E25); tehnički elementi bez evidencije (E20–E24).

## Otvoreno (odlučuje Daniel)

| # | Pitanje | Do kada | Izvor |
|---|---|---|---|
| 1 | Pružatelj i trošak AI razine 3 | prije gradnje E31 | MASTER-5-DIO-2 |
| 2 | Prag tihog znaka i prihvatljiv broj lažnih znakova | prije pilota (E32) | MASTER-5-DIO-2 |
| 3 | Oblik izvoza evidencije | E33 | MASTER-5-DIO-2 |
| 4 | Koliko se čuvaju zapis i predaja | E34 | MASTER-5-DIO-2 |
| 5 | Fusnote kao P0 (pravo, humanistika) ili P1 | ovisi o pilot fakultetu | REVIZIJA §7 |
| 6 | Zotero uvoz za pilot ili poslije | — | REVIZIJA §7 |
| 7 | Ulazi li grupno istodobno pisanje u pilot (gradnju je vlasnik odobrio 24. 12.) | — | ISTODOBNO-PISANJE §10 |
| 8 | Faze rada: izvedene ili ih student bira | — | EDITOR-ISTRAZIVANJE §7 |
| 9 | MathLive i KaTeX za formule; vlastita SVG scena za crtež; DWG samo kao verzionirani prilog; bez živog Excel proračuna (preporuka istraživanja: da na sve) | prije E22 i E23 | TEHNICKO-PISANJE §15 |
| 10 | Granice veličine slike i uvoza, nakon mjerenja | — | TEHNICKO-PISANJE §15 |

Diktiranje na hrvatskom ne obećava se prije provjere na stvarnom uređaju (REVIZIJA §7).

## Izvori koje ovaj plan zamjenjuje

Popis i sudbina svake datoteke su u [POPIS-PLANOVA.md](../POPIS-PLANOVA.md). Stare datoteke ostaju dok `scripts/plan-pokrivenost.mjs` ne potvrdi da su njihovi zadaci i odluke preneseni.
