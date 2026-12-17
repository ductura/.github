# Usporedba prototipa i editora aplikacije

Prototip: karta u [karta.json](karta.json) (479 stavki, 296 dosegnuto, 183 nedostupno; 901 različitih klikabilnih elemenata u 151 stanja).
Aplikacija: WEB `main` (d7b849ad), lokalni `next build` + `next start`, lažni `/api/v1` iz ugovornih vektora (uloga student, jedan izmišljeni rad). Slobodni prolaz istog alata: 151 evidentirano stanje, 490 kliknutih elemenata, 1001 s. Alat je obradio 141 stanje, prekinuo obradu 7 stanja i nije mogao ponoviti put do 3 stanja.

## Metoda

- Ključevi `elementi[].key` iz prototipa sadrže dijelove koji postoje samo u DOM-u prototipa (`data-act`, putanje `#rail`/`#panel`, recept `#ed p`). Ponavljanje istih klikova (`--ponovi`) u aplikaciji zato nađe 0 od 61 ključa početnog stanja i ne može ponoviti 149 od 151 stanja. Te brojke nisu nalaz o aplikaciji.
- Slobodni prolaz uparuje elemente po vidljivom tekstu, oznaci `aria-label` ili atributu `title`. Uparivanje zanemaruje veličinu slova i normalizira razmake. Iz izvornog prototipa zadržan je `elementi[].key` za svaki redak.
- Skupina **ima** znači da je alat našao isti natpis. **Radi drukčije** označava razliku u vidljivom ishodu klika ili dostupnosti u uparenim zapisima. **Nedostaje** označava natpis koji alat nije pronašao u dosegnutim stanjima. **Nije usporedivo** obuhvaća elemente bez natpisa i neuspoređene elemente nastavničkog prikaza.
- Kad se isti natpis pojavio više puta, alat je usporedio prvi zapis koji se podudara. Isti natpis može pripadati različitim kontrolama. Rezultati služe za ručnu provjeru mogućih razlika.
- U studentskoj ulozi alat je kliknuo **Kako vidi nastavnik** u početnom stanju aplikacije i zabilježio klik bez vidljive promjene. Zaseban prolaz s nastavničkom ulogom ostaje neprovjeren.

## Brojke

### Po stavkama popisa

| | Broj |
|---|---|
| Stavki na popisu | 479 |
| Dosegnuto u prototipu | 296 |
| Od toga dosegnuto i u aplikaciji | **160** |
| Od toga nije dosegnuto u aplikaciji | **136** |
| Dosegnuto samo u aplikaciji | 19 |
| Nije dosegnuto ni u jednom prolazu | 164 |

### Po klikabilnim elementima prototipa

| Skupina | Broj |
|---|---|
| Različitih elemenata u prototipu | 901 |
| Ima u aplikaciji | **156** |
| Radi drukčije | **87** |
| Nedostaje | **536** |
| Nije usporedivo | 122 |

## Radi drukčije

### alatna traka (23)

| Element | Ključ | Razlika |
|---|---|---|
| Pisanje | `traka\|mode=write\|Pisanje\|\|\|.top › .seg` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Kako vidi nastavnik | `traka\|mode=teacher\|Kako vidi nastavnik\|\|\|.top › .seg` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Poništi | `traka\|undo\|\|Poništi\|\|` | u aplikaciji onemogućeno, u prototipu radi |
| Ponovi | `traka\|redo\|\|Ponovi\|\|` | u aplikaciji onemogućeno, u prototipu radi |
| Komentar | `traka\|comment\|\|Komentar\|\|` | u aplikaciji onemogućeno, u prototipu radi |
| Stil odlomka | `traka\|select\|\|Stil odlomka\|\|` | u aplikaciji onemogućeno, u prototipu radi |
| I | `traka\|italic\|I\|Kurziv\|\|` | u aplikaciji onemogućeno, u prototipu radi |
| B | `traka\|bold\|B\|Podebljano\|\|` | u aplikaciji onemogućeno, u prototipu radi |
| Popis | `traka\|list\|\|Popis\|\|` | u aplikaciji onemogućeno, u prototipu radi |
| Blok-citat | `traka\|quote\|\|Blok-citat\|\|` | u aplikaciji onemogućeno, u prototipu radi |
| Navod | `traka\|cite\|\|Navod\|\|` | u aplikaciji onemogućeno, u prototipu radi |
| ? | `traka\|hole\|?\|Za provjeru\|\|` | u aplikaciji onemogućeno, u prototipu radi |
| ? 2 | `traka\|cntHole\|? 2\|Za provjeru\|\|` | u aplikaciji onemogućeno, u prototipu radi |
| ▾ | `traka\|menu-view\|▾\|Prikaz\|\|` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| ▾ | `traka\|menu-export\|▾\|Izvezi\|\|` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Popis ▾ | `traka\|menu-ctx\|Popis ▾\|\|\|` | u aplikaciji onemogućeno, u prototipu radi |
| Dalje | `traka\|findNext\|Dalje\|\|\|` | u aplikaciji onemogućeno, u prototipu radi |
| Zamijeni | `traka\|findRep\|Zamijeni\|\|\|` | u aplikaciji onemogućeno, u prototipu radi |
| Sve | `traka\|findAll\|Sve\|\|\|` | u aplikaciji onemogućeno, u prototipu radi |
| Naslov ▾ | `traka\|menu-ctx\|Naslov ▾\|\|\|` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Navod ▾ | `traka\|menu-ctx\|Navod ▾\|\|\|` | u aplikaciji onemogućeno, u prototipu radi |
| ? 1 | `traka\|cntHole\|? 1\|Za provjeru\|\|` | u aplikaciji onemogućeno, u prototipu radi |
| 1 za provjeru | `traka\|holes\|1 za provjeru\|\|\|` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |

### lijevi panel (12)

| Element | Ključ | Razlika |
|---|---|---|
| Prilagodi panel | `lijevo\|railCfg\|Prilagodi panel\|\|\|.body › .rvar` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| ⧉ | `lijevo\|copyToc\|⧉\|Kopiraj sadržaj rada\|Kopiraj sadržaj rada\|.body › .rhead` | u aplikaciji onemogućeno, u prototipu radi |
| Napredak ▸ | `lijevo\|railAcc\|Napredak ▸\|\|\|.body › .raccs` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| on | `lijevo\|input\|on\|\|\|.rq › .rq-g › .fx` | u prototipu onemogućeno, u aplikaciji radi |
| on | `lijevo\|input\|on\|\|\|.rq › .rq-g › .fx#2` | u prototipu onemogućeno, u aplikaciji radi |
| Napredak ▾ | `lijevo\|railAcc\|Napredak ▾\|\|\|.body › .raccs` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Zahtjevi | `lijevo\|railTab=req\|Zahtjevi\|\|\|.body › .rtabs` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Napredak | `lijevo\|railTab=nap\|Napredak\|\|\|.body › .rtabs` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| ↑ | `lijevo\|move\|↑\|Premjesti poglavlje gore\|Premjesti gore\|.body › .rbdet › .row` | u aplikaciji onemogućeno, u prototipu radi |
| ↓ | `lijevo\|move\|↓\|Premjesti poglavlje dolje\|Premjesti dolje\|.body › .rbdet › .row` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Pregledaj poglavlje | `lijevo\|chReview\|Pregledaj poglavlje\|\|\|.body › .rbdet › .rinfo` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Moji zadaci | `lijevo\|summary\|Moji zadaci\|\|\|.rbdet › .rinfo › .rec` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |

### list (3)

| Element | Ključ | Razlika |
|---|---|---|
| Podaci za naslovnicu | `glavno\|pgCoverEdit\|Podaci za naslovnicu\|\|\|.body › #pgCover › .cv-note` | u aplikaciji onemogućeno, u prototipu radi |
| Za provjeru | `glavno\|t2Go\|\|\|Za provjeru\|.body › #t2gut` | u aplikaciji onemogućeno, u prototipu radi |
| Za provjeru | `glavno\|t2Go\|\|\|Za provjeru\|.body › #t2gut#2` | u aplikaciji onemogućeno, u prototipu radi |

### desni panel (15)

| Element | Ključ | Razlika |
|---|---|---|
| Izvori | `desno\|rpTab=src\|Izvori\|\|Izvori\|.body` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Prilagodi desni panel | `desno\|rpCfg\|\|Prilagodi desni panel\|Prilagodi desni panel\|.body` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Uvezi | `desno\|impOpen\|Uvezi\|\|\|.body › .row` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Ovo poglavlje | `desno\|rpScope=ch\|Ovo poglavlje\|\|\|.body › .rpscope › .seg` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| STANJE LITERATURE | `desno\|summary\|STANJE LITERATURE\|\|\|.body › .rpd` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Započni sesiju pisanja | `desno\|sessNew\|Započni sesiju pisanja\|\|\|.body › #pfoot` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Više | `desno\|summary\|Više\|\|\|.body › .row › .c2more` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Vremenska crta | `desno\|m2Time\|Vremenska crta\|\|\|.body › .row` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Sažetak rada na jednoj stranici | `desno\|r2Digest\|Sažetak rada na jednoj stranici\|\|\|.body › .row` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| KAKO MENTOR RADI | `desno\|summary\|KAKO MENTOR RADI\|\|\|.body › .rpd` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Proba predaje | `desno\|proba\|Proba predaje\|\|\|.body › .row` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Izvezi ▾ | `desno\|menu-export\|Izvezi ▾\|\|\|.body › .row` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Uvezi | `desno\|impRun\|Uvezi\|\|\|.body › .card › .row` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Više | `desno\|summary\|Više\|\|\|.rps › .rps-x › .rpd` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Pošalji | `desno\|rpSend\|Pošalji\|\|\|.card › .reply › .row` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |

### ostalo (2)

| Element | Ključ | Razlika |
|---|---|---|
| Komentar | `ostalo\|comment\|Komentar\|\|\|#selBub` | u aplikaciji onemogućeno, u prototipu radi |
| Navod | `ostalo\|tbCiteEnd\|Navod\|\|\|#selBub` | u aplikaciji onemogućeno, u prototipu radi |

### izbornik (4)

| Element | Ključ | Razlika |
|---|---|---|
| Podaci za naslovnicu | `izbornik\|pgCoverEdit\|Podaci za naslovnicu\|\|\|` | u aplikaciji onemogućeno, u prototipu radi |
| ↑ | `izbornik\|move\|↑\|Premjesti poglavlje gore\|Premjesti gore\|.pad › .row` | u aplikaciji onemogućeno, u prototipu radi |
| ↓ | `izbornik\|move\|↓\|Premjesti poglavlje dolje\|Premjesti dolje\|.pad › .row` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Pregledaj poglavlje | `izbornik\|chReview\|Pregledaj poglavlje\|\|\|.pad › .rinfo` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |

### dijalog (28)

| Element | Ključ | Razlika |
|---|---|---|
| Dvije razine | `dijalog\|rcSet=c\|Dvije razine\|\|\|.dialog › .seg` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Popis | `dijalog\|rcSet=a\|Popis\|\|\|.dialog › .seg` | u aplikaciji onemogućeno, u prototipu radi |
| Prozračno | `dijalog\|rcSet=false\|Prozračno\|\|\|.dialog › .seg` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Rasklopljena | `dijalog\|rcSet=open\|Rasklopljena\|\|\|.dialog › .seg` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| ↑ | `dijalog\|rcMove\|↑\|Pomakni gore\|\|.dialog › .rcsec#2` | u aplikaciji onemogućeno, u prototipu radi |
| ↑ | `dijalog\|rcMove\|↑\|Pomakni gore\|\|.dialog › .rcsec#3` | u aplikaciji onemogućeno, u prototipu radi |
| ↑ | `dijalog\|rcMove\|↑\|Pomakni gore\|\|.dialog › .rcsec#4` | u aplikaciji onemogućeno, u prototipu radi |
| ↑ | `dijalog\|rcMove\|↑\|Pomakni gore\|\|.dialog › .rcsec#5` | u aplikaciji onemogućeno, u prototipu radi |
| ↓ | `dijalog\|rcMove\|↓\|Pomakni dolje\|\|.dialog › .rcsec#5` | u prototipu onemogućeno, u aplikaciji radi |
| Srednja | `dijalog\|rcSet=m\|Srednja\|\|\|.dialog › .seg` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Dohvati podatke | `dijalog\|s2Look\|Dohvati podatke\|\|\|.dialog › .row` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Ikone | `dijalog\|rpSet=c\|Ikone\|\|\|.dialog › .seg` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Ovo poglavlje | `dijalog\|rpSet=ch\|Ovo poglavlje\|\|\|.dialog › .seg` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| ↑ | `dijalog\|rpMove\|↑\|Pomakni gore\|\|.dialog › .rcsec#2` | u aplikaciji onemogućeno, u prototipu radi |
| ↑ | `dijalog\|rpMove\|↑\|Pomakni gore\|\|.dialog › .rcsec#3` | u aplikaciji onemogućeno, u prototipu radi |
| ↑ | `dijalog\|rpMove\|↑\|Pomakni gore\|\|.dialog › .rcsec#4` | u aplikaciji onemogućeno, u prototipu radi |
| ↑ | `dijalog\|rpMove\|↑\|Pomakni gore\|\|.dialog › .rcsec#5` | u aplikaciji onemogućeno, u prototipu radi |
| ↓ | `dijalog\|rpMove\|↓\|Pomakni dolje\|\|.dialog › .rcsec#5` | u prototipu onemogućeno, u aplikaciji radi |
| Prozračno | `dijalog\|rpSet=false\|Prozračno\|\|\|.dialog › .seg` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Srednja | `dijalog\|rpSet=m\|Srednja\|\|\|.dialog › .seg` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| 300 | `dijalog\|sessPick=300\|300\|\|\|.dialog › .seg` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| 45 min | `dijalog\|sessPick=45\|45 min\|\|\|.dialog › .seg` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Spremi | `dijalog\|askOk\|Spremi\|\|\|.dialog › .foot` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Pošalji | `dijalog\|sendDo\|Pošalji\|\|\|.dialog › .foot` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Osnovno | `dijalog\|level=osnovno\|Osnovno\|\|\|.dialog › .seg` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |
| Sve | `dijalog\|level=sve\|Sve\|\|\|.dialog › .seg` | u aplikaciji onemogućeno, u prototipu radi |
| Dalje | `dijalog\|onbNext\|Dalje\|\|\|.dialog › .foot` | u aplikaciji onemogućeno, u prototipu radi |
| Pošalji | `dijalog\|askOk\|Pošalji\|\|\|.dialog › .foot` | u prototipu klik nešto mijenja, u aplikaciji nema vidljive promjene |

## Natpisi koje prolaz aplikacije nije pronašao

### ostalo (16)

| Element | Ključ | Što radi u prototipu |
|---|---|---|
| Preskoči na tekst rada | `ostalo\|a\|Preskoči na tekst rada\|\|\|` | Pomiče prikaz (scroll glavno: 28→1700) (element zaklonjen: ništa; kliknuto programski) |
| U blok-citat | `ostalo\|tbSel=toQuote\|U blok-citat\|\|\|#selBub` | Zatvara se izbornik. U alatna traka: dodano «Blok-citat ▾», «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen», «označeno: 32 riječi |
| U fusnotu | `ostalo\|tbSel=toFn\|U fusnotu\|\|\|#selBub` | Zatvara se izbornik. U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «Prikazi i fusnote (1)», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provj |
| Odloži | `ostalo\|tbSel=stash\|Odloži\|\|\|#selBub` | Zatvara se izbornik. U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «Odloženo (2)», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», |
| Marker ▾ | `ostalo\|menu-hl\|Marker ▾\|\|\|#selBub` | Element nestaje nakon klika (element zaklonjen: button; kliknuto programski) |
| Pomoćnik ▾ | `ostalo\|menu-ai\|Pomoćnik ▾\|\|\|#selBub` | Element nestaje nakon klika (element zaklonjen: button; kliknuto programski) |
| Navod umetni iz izvora | `ostalo\|ckRun\|Navod umetni iz izvora\|\|\|#cmdk › .ck › #ckL` | Otvara se izbornik/skočni prozor sa stavkama: «Autor A (2019b) Naslov knjige», «Autor B (2021) Naslov članka», «Autor C (2017) Jezični razvoj u školi», «Autor A |
| Novi izvor dodaj i citiraj | `ostalo\|ckRun\|Novi izvor dodaj i citiraj\|\|\|#cmdk › .ck › #ckL` | Otvara se dijalog «Brzi izvor»; polja: «DOI, ISBN ili naslov», «Vrsta», «Autor u navodu», «Autori u literaturi» i još 4; gumbi: «Dohvati podatke», «Skeniraj crt |
| Tablica umetni | `ostalo\|ckRun\|Tablica umetni\|\|\|#cmdk › .ck › #ckL` | U alatna traka: dodano «Tablica ▾», «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+118 znakova): dod |
| Slika umetni | `ostalo\|ckRun\|Slika umetni\|\|\|#cmdk › .ck › #ckL` | U lijevi panel: dodano «5 za riješiti · 2 označavate sami · 0 u redu», «Tablica ili slika 1 ›», «Prikazi i fusnote (1)»; uklonjeno «4 za riješiti · 2 označavate |
| Fusnota umetni | `ostalo\|ckRun\|Fusnota umetni\|\|\|#cmdk › .ck › #ckL` | Otvara se dijalog «Fusnota»; polja: «Tekst fusnote (samo objašnjenje, bez citiranja)»; gumbi: «Odustani», «Umetni». U alatna traka: dodano «Sprema se…»; uklonje |
| Unakrsna referenca umetni | `ostalo\|ckRun\|Unakrsna referenca umetni\|\|\|#cmdk › .ck › #ckL` | Otvara se izbornik/skočni prozor sa stavkama: «1. Uvod», «2. Teorijski okvir», «2.1. Rječnik i fonološka svjesnost», «3. Analiza» i još 1. U alatna traka: dodan |
| Za provjeru oznaka [?], vratite se poslije | `ostalo\|ckRun\|Za provjeru oznaka [?], vratite se poslije\|\|\|#cmdk › .ck › #ckL` | U lijevi panel: dodano «[?] Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: |
| Fraze akademske fraze | `ostalo\|ckRun\|Fraze akademske fraze\|\|\|#cmdk › .ck › #ckL` | Otvara se dijalog «Fraze»; gumbi: «Uvod i cilj», «Pregled literature», «Argument», «Ograda» i još 8. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno  |
| Posebni znak „ ” … ° × | `ostalo\|ckRun\|Posebni znak „ ” … ° ×\|\|\|#cmdk › .ck › #ckL` | Otvara se izbornik/skočni prozor sa stavkama: «„», «”», «‚», «’» i još 24. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužit |
| Komentar uz označeni tekst | `ostalo\|ckRun\|Komentar uz označeni tekst\|\|\|#cmdk › .ck › #ckL` | U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Oba |

### alatna traka (9)

| Element | Ključ | Što radi u prototipu |
|---|---|---|
| ▾ | `traka\|menu-hl\|▾\|Marker\|\|` | Otvara se izbornik/skočni prozor sa stavkama: «Boja #fba7a7», «Boja #fbcea7», «Boja #fbeaa7», «Boja #d1fba7» i još 49 |
| 1 2 3 | `traka\|olist\|1 2 3\|Numerirani popis\|\|` | U lijevi panel: dodano «148 / 2 000 riječi · još 0 dana»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima», «140 / 2 000 riječi · još 0 dana». U a |
| ▾ | `traka\|menu-edit\|▾\|Uredi\|\|` | Otvara se izbornik/skočni prozor sa stavkama: «Traži i zamijeni Ctrl+F», «Odloži označeni tekst», «Rečenica gore Alt+↑», «Rečenica dolje Alt+↓» i još 7. U alatn |
| 2 | `traka\|cntCmt\|2\|Otvoreni komentari\|\|` | U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Pomiče prikaz (scroll glavno: 2161→2047) |
| Fokus | `traka\|focus\|\|Fokus\|\|` | U lijevi panel: uklonjeno «Popis», «Prilagodi panel», «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …» i još 44. U desni panel:  |
| 2 za provjeru | `traka\|holes\|2 za provjeru\|\|\|` | Otvara se dijalog «Za provjeru»; gumbi: «! Poglavlje 1 …čitanja u nastavi treba još provjeriti [prov…», «! Poglavlje 4 …pomaže, ali se razlikuju u procjeni koli |
| Opseg traženja | `traka\|select\|\|Opseg traženja\|\|` | [ovo poglavlje] Mijenja se odabir u padajućem popisu (blockStyle=h1,findScope=chap) \| [samo u citatima „…”] Oblikovanje/oznake u listu se mijenjaju (tekst isti |
| Tablica ▾ | `traka\|menu-ctx\|Tablica ▾\|\|\|` | Otvara se izbornik/skočni prozor sa stavkama: «Uredi naslov, izvor, sadržaj», «Ukloni». Pomiče prikaz (scroll glavno: 2027→2052) |
| Slika ▾ | `traka\|menu-ctx\|Slika ▾\|\|\|` | Otvara se izbornik/skočni prozor sa stavkama: «Uredi naslov, izvor, sadržaj», «Ukloni». Pomiče prikaz (scroll glavno: 1796→1818) |

### lijevi panel (94)

| Element | Ključ | Što radi u prototipu |
|---|---|---|
| Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, prvi u 1. U | `lijevo\|nxGo\|Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, prvi u 1. U\|\|\|.body › .nx` | U desni panel: dodano «čeka doradu», «runda 1 · rok 24. 11. 2026.», «Stanje rada ›», «Riješi redom (2)» i još 27; uklonjeno «+ Izvor», «Uvezi», «NAVODI BEZ IZVO |
| Što još (4) | `lijevo\|nxMore\|Što još (4)\|\|\|.body › .nx` | U lijevi panel: dodano «Sakrij ostalo», «2 mjesta za provjeru, prvo u 1. Uvod. Dok stoje, rad se ne …», «Poglavlje 3. Analiza je prazno.», «1 navod nije povezan |
| 1. Uvod 2 za popraviti | `lijevo\|jump\|1. Uvod 2 za popraviti\|\|\|.body › .ra` | U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (1)», «OSTALI IZVORI (4)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVOR |
| ⋯ | `lijevo\|hSheet\|⋯\|Opcije poglavlja Uvod\|\|.body › .ra` | Otvara se izbornik/skočni prozor sa stavkama: «skica», «u radu», «gotovo», «+ cilj riječi» i još 18. U alatna traka: dodano «Spremljeno na ovom uređaju · posluž |
| 2. Teorijski okvir 2 za popraviti | `lijevo\|jump\|2. Teorijski okvir 2 za popraviti\|\|\|.body › .ra` | U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIR |
| ⋯ | `lijevo\|hSheet\|⋯\|Opcije poglavlja Teorijski okvir\|\|.body › .ra` | Otvara se izbornik/skočni prozor sa stavkama: «skica», «u radu», «gotovo», «+ cilj riječi» i još 18. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno  |
| 2.1. Rječnik i fonološka svjesnost 2 za popraviti | `lijevo\|jump\|2.1. Rječnik i fonološka svjesnost 2 za popraviti\|\|\|.body › .ra` | U desni panel: dodano «2. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 9; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C  |
| ⋯ | `lijevo\|hSheet\|⋯\|Opcije poglavlja Analiza\|\|.body › .ra` | Otvara se izbornik/skočni prozor sa stavkama: «skica», «u radu», «gotovo», «+ cilj riječi» i još 16. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno  |
| 3. Analiza | `lijevo\|jump\|3. Analiza\|\|\|.body › .ra` | U desni panel: dodano «3. Analiza», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «Kurs |
| 4. Zaključak 1 za popraviti | `lijevo\|jump\|4. Zaključak 1 za popraviti\|\|\|.body › .ra` | U desni panel: dodano «4. Zaključak», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «1. |
| Prikazi i fusnote (0) ▸ | `lijevo\|railAcc\|Prikazi i fusnote (0) ▸\|\|\|.body › .raccs` | U lijevi panel: dodano «▾», «Rad još nema tablica ni slika.», «FUSNOTE», «Još nema fusnota.»; uklonjeno «▸». Element nestaje nakon klika |
| Odloženo (1) ▸ | `lijevo\|railAcc\|Odloženo (1) ▸\|\|\|.body › .raccs` | U lijevi panel: dodano «▾», «Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…», «iz: Uvod», «vrati» i još 1; uklonjeno «▸». U alatna traka: dodano « |
| 140 / 2 000 riječi · još 0 dana | `lijevo\|railAcc\|140 / 2 000 riječi · još 0 dana\|\|\|.body` | U lijevi panel: dodano «▾», «Opseg», «140 / 2 000 do 2 500», «Stranice» i još 19; uklonjeno «▸». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitel |
| 148 / 2 000 riječi · još 0 dana | `lijevo\|railAcc\|148 / 2 000 riječi · još 0 dana\|\|\|.body` | U lijevi panel: dodano «▾», «Opseg», «148 / 2 000 do 2 500», «Stranice» i još 19; uklonjeno «▸». Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| 108 / 2 000 riječi · još 0 dana | `lijevo\|railAcc\|108 / 2 000 riječi · još 0 dana\|\|\|.body` | U lijevi panel: dodano «▾», «Opseg», «108 / 2 000 do 2 500», «Stranice» i još 19; uklonjeno «▸». Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| ▸ | `lijevo\|collapse\|▸\|Sklopi ili rasklopi potpoglavlja\|\|.body › .ra` | U lijevi panel: dodano «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 2; uklonjeno «Rasklopi sve», «▸». Element nestaje nakon klika |
| Sakrij ostalo | `lijevo\|nxMore\|Sakrij ostalo\|\|\|.body › .nx` | U lijevi panel: dodano «Što još (4)»; uklonjeno «Sakrij ostalo», «2 mjesta za provjeru, prvo u 1. Uvod. Dok stoje, rad se ne …», «Poglavlje 3. Analiza je prazno |
| 2 mjesta za provjeru, prvo u 1. Uvod. Dok stoje, rad se ne može predat | `lijevo\|nxGo\|2 mjesta za provjeru, prvo u 1. Uvod. Dok stoje, rad se ne može predat\|\|\|.body › .nx` | U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (1)», «OSTALI IZVORI (4)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVOR |
| Poglavlje 3. Analiza je prazno. | `lijevo\|nxGo\|Poglavlje 3. Analiza je prazno.\|\|\|.body › .nx` | U desni panel: dodano «3. Analiza», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «Kurs |
| 1 navod nije povezan s popisom literature. | `lijevo\|nxGo\|1 navod nije povezan s popisom literature.\|\|\|.body › .nx` | bez vidljive promjene |
| Zahtjevi fakulteta: Sažetak u jednom odlomku, bez navoda. Sažetak još  | `lijevo\|nxGo\|Zahtjevi fakulteta: Sažetak u jednom odlomku, bez navoda. Sažetak još \|\|\|.body › .nx` | U desni panel: dodano «Stanje rada», «Rad je kod Vas: dorada», «rok 24. 11. 2026. (prije 6 dana) · 2 obvezna komentara otvo…», «Sljedeća etapa: Prvo poglavlje»  |
| Odloženo (1) ▾ | `lijevo\|railAcc\|Odloženo (1) ▾\|\|\|.body › .raccs` | U lijevi panel: dodano «▸»; uklonjeno «▾», «Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…», «iz: Uvod», «vrati» i još 1. Element nestaje nakon kl |
| vrati | `lijevo\|unstash\|vrati\|\|\|.raccb › .stash › .meta` | U lijevi panel: dodano «Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…», «Odloženo (0)», «Označite tekst i odaberite „Odloži” u izborniku Više.»;  |
| Predloži raspodjelu opsega | `lijevo\|distribute\|Predloži raspodjelu opsega\|\|\|.raccs › .raccb › .row` | U lijevi panel: dodano «2 za popraviti · nedostaje 1», «2 za popraviti · nedostaje 1», «nedostaje 1», «1 za popraviti · nedostaje 1» i još 6; uklonjeno «2 za po |
| Što još (3) | `lijevo\|nxMore\|Što još (3)\|\|\|.body › .nx` | U lijevi panel: dodano «Sakrij ostalo», «2 mjesta za provjeru, prvo u 1. Uvod. Dok stoje, rad se ne …», «Poglavlje 3. Analiza je prazno.», «Zahtjevi fakulteta:  |
| ZAHTJEVI RADA FPZG · opći akademski rad 3 za riješiti · 2 označavate s | `lijevo\|rqOpen\|ZAHTJEVI RADA FPZG · opći akademski rad 3 za riješiti · 2 označavate s\|\|\|.body` | U lijevi panel: dodano «Službene tehničke provjere», «provjereno 28. 06. 2026.», «Promijeni profil», «Fakultet traži, provjerava Ductura» i još 20. U alatna tra |
| 137 / 2 000 riječi · još 0 dana | `lijevo\|railAcc\|137 / 2 000 riječi · još 0 dana\|\|\|.body` | U lijevi panel: dodano «▾», «Opseg», «137 / 2 000 do 2 500», «Stranice» i još 19; uklonjeno «▸». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitel |
| 1. Uvod 1 za popraviti | `lijevo\|jump\|1. Uvod 1 za popraviti\|\|\|.body › .ra` | U alatna traka: dodano «Naslov ▾», «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (teks |
| 1. Uvod 41 riječi · skica | `lijevo\|jump\|1. Uvod 41 riječi · skica\|\|\|.body › .raccs › .raccb` | U alatna traka: dodano «Naslov ▾». Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2161→2011) |
| ZAHTJEVI RADA FPZG · opći akademski rad 5 za riješiti · 2 označavate s | `lijevo\|rqOpen\|ZAHTJEVI RADA FPZG · opći akademski rad 5 za riješiti · 2 označavate s\|\|\|.body` | U lijevi panel: dodano «Službene tehničke provjere», «provjereno 28. 06. 2026.», «Promijeni profil», «Fakultet traži, provjerava Ductura» i još 24. U alatna tra |
| Odloženo (2) ▸ | `lijevo\|railAcc\|Odloženo (2) ▸\|\|\|.body › .raccs` | U lijevi panel: dodano «▾», «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…», «iz: Uvod», «vrati» i još 5; uklonjeno «▸». Oblikovanje/oznake u lis |
| Prikazi i fusnote (1) ▸ | `lijevo\|railAcc\|Prikazi i fusnote (1) ▸\|\|\|.body › .raccs` | U lijevi panel: dodano «▾», «Slika 1. bez naslova», «FUSNOTE», «Još nema fusnota.»; uklonjeno «▸». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužit |
| [?] Čitanje naglas i razvoj rječnika u prvim razredima | `lijevo\|jump\|[?] Čitanje naglas i razvoj rječnika u prvim razredima\|\|\|.body` | Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 1585→1955) |
| 1. Uvod skica 2 za popraviti › | `lijevo\|railDrill\|1. Uvod skica 2 za popraviti ›\|\|\|.body` | U lijevi panel: dodano «‹ Sva poglavlja», «u radu», «gotovo», «+ cilj riječi» i još 28; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvo |
| Prikazi | `lijevo\|railTab=pri\|Prikazi\|\|\|.body › .rtabs` | U lijevi panel: dodano «TABLICE I SLIKE», «Rad još nema tablica ni slika.», «FUSNOTE», «Još nema fusnota.»; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 2 |
| 2. Teorijski okvir skica · 1 potpoglavlje 2 za popraviti › | `lijevo\|railDrill\|2. Teorijski okvir skica · 1 potpoglavlje 2 za popraviti ›\|\|\|.body` | U lijevi panel: dodano «‹ Sva poglavlja», «u radu», «gotovo», «+ cilj riječi» i još 30; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvo |
| Odloženo 1 | `lijevo\|railTab=odl\|Odloženo 1\|\|\|.body › .rtabs` | U lijevi panel: dodano «ODLOŽENO», «Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…», «iz: Uvod», «vrati» i još 1; uklonjeno «SLJEDEĆI KORAK», «Men |
| 3. Analiza skica › | `lijevo\|railDrill\|3. Analiza skica ›\|\|\|.body` | U lijevi panel: dodano «‹ Sva poglavlja», «u radu», «gotovo», «+ cilj riječi» i još 23; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvo |
| 4. Zaključak skica 1 za popraviti › | `lijevo\|railDrill\|4. Zaključak skica 1 za popraviti ›\|\|\|.body` | U lijevi panel: dodano «‹ Sva poglavlja», «u radu», «gotovo», «+ cilj riječi» i još 27; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvo |
| Prikazi i fusnote (0) › | `lijevo\|railSub=pri\|Prikazi i fusnote (0) ›\|\|\|.body › .raccs` | U lijevi panel: dodano «‹ Sva poglavlja», «PRIKAZI I FUSNOTE», «Rad još nema tablica ni slika.», «FUSNOTE» i još 1; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka dor |
| Nit | `lijevo\|railTab=nit\|Nit\|\|\|.body › .rtabs` | U lijevi panel: dodano «NIT RADA», «U radu nema oznaka hipoteza (H1, H2…). Ako ih rad ima, ozna…»; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 20 |
| Odloženo (1) › | `lijevo\|railSub=odl\|Odloženo (1) ›\|\|\|.body › .raccs` | U lijevi panel: dodano «‹ Sva poglavlja», «ODLOŽENO», «Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…», «iz: Uvod» i još 2; uklonjeno «SLJEDEĆI KO |
| skica | `lijevo\|statusSet=0\|skica\|\|\|.body › .rbdet › .seg` | bez vidljive promjene |
| Napredak · 140 / 2 000 riječi · još 0 dana › | `lijevo\|railSub=nap\|Napredak · 140 / 2 000 riječi · još 0 dana ›\|\|\|.body › .raccs` | U lijevi panel: dodano «‹ Sva poglavlja», «NAPREDAK», «Opseg», «140 / 2 000 do 2 500» i još 20; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026. |
| u radu | `lijevo\|statusSet=1\|u radu\|\|\|.body › .rbdet › .seg` | Stanje elementa: aria-pressed false → true (element zaklonjen: #dlg; kliknuto programski) |
| Rokovi › | `lijevo\|railSub=rok\|Rokovi ›\|\|\|.body › .raccs` | U lijevi panel: dodano «‹ Sva poglavlja», «ROKOVI», «!», «Rok dorade» i još 3; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena kome |
| Nit rada › | `lijevo\|railSub=nit\|Nit rada ›\|\|\|.body › .raccs` | U lijevi panel: dodano «‹ Sva poglavlja», «NIT RADA», «U radu nema oznaka hipoteza (H1, H2…). Ako ih rad ima, ozna…»; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka d |
| + cilj riječi | `lijevo\|hTarget\|+ cilj riječi\|\|\|.body › .rbdet › .row` | U dijalogu: dodano «Cilj poglavlja», «Broj riječi (prazno uklanja cilj)», «Odustani», «Spremi»; uklonjeno «Prilagodi panel», «Postavke vrijede samo za Vas i pam |
| + rok | `lijevo\|hDue\|+ rok\|\|\|.body › .rbdet › .row` | U dijalogu: dodano «Rok poglavlja», «Vaš rok za ovo poglavlje (prazno uklanja rok)», «Odustani», «Spremi»; uklonjeno «Prilagodi panel», «Postavke vrijede samo z |
| Više radnji ⋯ | `lijevo\|hMenu\|Više radnji ⋯\|\|\|.body › .rbdet` | Otvara se izbornik/skočni prozor sa stavkama: «Dodaj podnaslov», «Preimenuj», «Spusti razinu (podnaslov)», «Svrha poglavlja» i još 4 (element zaklonjen: #dlg; k |
| Uloga poglavlja Uvod Teorijski okvir Metodologija Empirijsko poglavlje | `lijevo\|select\|Uloga poglavlja Uvod Teorijski okvir Metodologija Empirijsko poglavlje\|\|\|.rbdet › .rinfo › .arole` | [Teorijski okvir] Mijenja se odabir u padajućem popisu (blockStyle=p,=teorija) \| [Metodologija] Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja s |
| Što ovakvo poglavlje obično sadrži | `lijevo\|summary\|Što ovakvo poglavlje obično sadrži\|\|\|.rbdet › .rinfo › .rec` | U lijevi panel: dodano «Preporuka Ducture prema ulozi poglavlja (Uvod). Nije pravil…», «Kontekst i dosadašnja istraživanja», «Praznina u literaturi i pitanje ra |
| Plan poglavlja | `lijevo\|summary\|Plan poglavlja\|\|\|.rbdet › .rinfo › .rec` | U lijevi panel: dodano «Nekoliko natuknica što će biti u poglavlju. Upisuju se prij…», «+ Upiši plan» (element zaklonjen: #dlg; kliknuto programski) |
| Građa koja čeka (1) | `lijevo\|summary\|Građa koja čeka (1)\|\|\|.rbdet › .rinfo › .rec` | U lijevi panel: dodano «odloženi tekst», «Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…», «Vrati na mjesto kursora» (element zaklonjen: #dlg; kli |
| Izvori u poglavlju (1) | `lijevo\|summary\|Izvori u poglavlju (1)\|\|\|.rbdet › .rinfo › .rec` | U lijevi panel: dodano «Autor C (2017)» (element zaklonjen: #dlg; kliknuto programski) |
| 1. Uvod 2 za popraviti 73 | `lijevo\|jump\|1. Uvod 2 za popraviti 73\|\|\|.body › .ra` | U alatna traka: dodano «Naslov ▾»; uklonjeno «označeno: 32 riječi». Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2161→201 |
| 2. Teorijski okvir 2 za popraviti 51 | `lijevo\|jump\|2. Teorijski okvir 2 za popraviti 51\|\|\|.body › .ra` | Pomiče prikaz (scroll glavno: 2161→2242) (element zaklonjen: #dlg; kliknuto programski) |
| 2.1. Rječnik i fonološka svjesnost 2 za popraviti 51 | `lijevo\|jump\|2.1. Rječnik i fonološka svjesnost 2 za popraviti 51\|\|\|.body › .ra` | U desni panel: dodano «2. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 9; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C  |
| 3. Analiza 0 | `lijevo\|jump\|3. Analiza 0\|\|\|.body › .ra` | U desni panel: dodano «3. Analiza», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «1. U |
| 4. Zaključak 1 za popraviti 16 | `lijevo\|jump\|4. Zaključak 1 za popraviti 16\|\|\|.body › .ra` | U desni panel: dodano «4. Zaključak», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «1. |
| 2. Teorijski okvir | `lijevo\|jump\|2. Teorijski okvir\|\|\|.body › .ra` | U alatna traka: dodano «označeno: 14 riječi»; uklonjeno «označeno: 32 riječi». Pomiče prikaz (scroll glavno: 2161→2242) (element zaklonjen: #dlg; kliknuto progr |
| 2.1. Rječnik i fonološka svjesnost | `lijevo\|jump\|2.1. Rječnik i fonološka svjesnost\|\|\|.body › .ra` | U desni panel: dodano «2. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 9; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C  |
| 4. Zaključak | `lijevo\|jump\|4. Zaključak\|\|\|.body › .ra` | U desni panel: dodano «4. Zaključak», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «1. |
| 1. Uvod2 za popraviti | `lijevo\|jump\|1. Uvod2 za popraviti\|\|\|.body › .ra` | U alatna traka: dodano «Naslov ▾»; uklonjeno «označeno: 32 riječi». Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2161→201 |
| 2. Teorijski okvir2 za popraviti | `lijevo\|jump\|2. Teorijski okvir2 za popraviti\|\|\|.body › .ra` | Pomiče prikaz (scroll glavno: 2161→2242) (element zaklonjen: #dlg; kliknuto programski) |
| 2.1. Rječnik i fonološka svjesnost2 za popraviti | `lijevo\|jump\|2.1. Rječnik i fonološka svjesnost2 za popraviti\|\|\|.body › .ra` | U desni panel: dodano «2. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 9; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C  |
| 4. Zaključak1 za popraviti | `lijevo\|jump\|4. Zaključak1 za popraviti\|\|\|.body › .ra` | U desni panel: dodano «4. Zaključak», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «1. |
| Mentor čeka doradu do 24. 11. 2026.: 1 otvoren komentar, prvi u 2.1. R | `lijevo\|nxGo\|Mentor čeka doradu do 24. 11. 2026.: 1 otvoren komentar, prvi u 2.1. R\|\|\|.body › .nx` | U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pom |
| 139 / 2 000 riječi · još 0 dana | `lijevo\|railAcc\|139 / 2 000 riječi · još 0 dana\|\|\|.body` | U lijevi panel: dodano «▾», «Opseg», «139 / 2 000 do 2 500», «Stranice» i još 19; uklonjeno «▸». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitel |
| Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, prvi u 1.1. | `lijevo\|nxGo\|Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, prvi u 1.1.\|\|\|.body › .nx` | U desni panel: dodano «čeka doradu», «runda 1 · rok 24. 11. 2026.», «Stanje rada ›», «Riješi redom (2)» i još 27; uklonjeno «+ Izvor», «Uvezi», «U OVOM POGLAVLJ |
| 1.1. Rječnik i fonološka svjesnost 2 za popraviti | `lijevo\|jump\|1.1. Rječnik i fonološka svjesnost 2 za popraviti\|\|\|.body › .ra` | Mijenja se odabir u padajućem popisu (blockStyle=h3). Pomiče prikaz (scroll glavno: 1980→2056) |
| 2. Analiza | `lijevo\|jump\|2. Analiza\|\|\|.body › .ra` | U desni panel: dodano «2. Analiza», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «3. T |
| 1. Teorijski okvir 2 za popraviti | `lijevo\|jump\|1. Teorijski okvir 2 za popraviti\|\|\|.body › .ra` | U desni panel: dodano «1. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 9; uklonjeno «2. Uvod», «U OVOM POGLAVLJU (1)», «Autor C  |
| 2. Uvod 2 za popraviti | `lijevo\|jump\|2. Uvod 2 za popraviti\|\|\|.body › .ra` | U desni panel: dodano «2. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 1; uklonjeno «1. Teorijski okvir», «NAVODI BEZ IZVORA  |
| 3.1. Rječnik i fonološka svjesnost 2 za popraviti | `lijevo\|jump\|3.1. Rječnik i fonološka svjesnost 2 za popraviti\|\|\|.body › .ra` | U desni panel: dodano «3. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 11; uklonjeno «2. Analiza», «U OVOM POGLAVLJU (0)», «U ov |
| 3. Teorijski okvir 2 za popraviti | `lijevo\|jump\|3. Teorijski okvir 2 za popraviti\|\|\|.body › .ra` | U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Pomiče prikaz (scroll glavno: 1816→2323) |
| 3. Zaključak 1 za popraviti | `lijevo\|jump\|3. Zaključak 1 za popraviti\|\|\|.body › .ra` | U desni panel: dodano «3. Zaključak»; uklonjeno «4. Analiza». Pomiče prikaz (scroll glavno: 2537→2490) |
| 4. Analiza | `lijevo\|jump\|4. Analiza\|\|\|.body › .ra` | U desni panel: dodano «4. Analiza»; uklonjeno «3. Zaključak». Pomiče prikaz (scroll glavno: 2490→2607) |
| Dio o povijesti čitanja naglas u školama 19. stoljeća; možda za uvod i | `lijevo\|jump\|Dio o povijesti čitanja naglas u školama 19. stoljeća; možda za uvod i\|\|\|.body` | U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pom |
| Odloženo (0) ▾ | `lijevo\|railAcc\|Odloženo (0) ▾\|\|\|.body › .raccs` | U lijevi panel: dodano «▸»; uklonjeno «▾», «Označite tekst i odaberite „Odloži” u izborniku Više.». U alatna traka: dodano «Spremljeno na ovom uređaju · posluži |
| Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, prvi u 0.1. | `lijevo\|nxGo\|Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, prvi u 0.1.\|\|\|.body › .nx` | U desni panel: dodano «čeka doradu», «runda 1 · rok 24. 11. 2026.», «Stanje rada ›», «Riješi redom (2)» i još 27; uklonjeno «+ Izvor», «Uvezi», «NAVODI BEZ IZVO |
| 1. Uvod 3 za popraviti | `lijevo\|jump\|1. Uvod 3 za popraviti\|\|\|.body › .ra` | U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (3)», «OSTALI IZVORI (2)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», « |
| 0.1. Uvod 2 za popraviti | `lijevo\|jump\|0.1. Uvod 2 za popraviti\|\|\|.body › .ra` | U alatna traka: dodano «Naslov ▾», «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…», «označeno: 32 riječi». Mijenja se odabir u pa |
| 1.1. Teorijski okvir | `lijevo\|jump\|1.1. Teorijski okvir\|\|\|.body › .ra` | U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (3)», «OSTALI IZVORI (2)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», « |
| 1.2. Rječnik i fonološka svjesnost 2 za popraviti | `lijevo\|jump\|1.2. Rječnik i fonološka svjesnost 2 za popraviti\|\|\|.body › .ra` | U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (3)», «OSTALI IZVORI (2)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», « |
| 2.2. Analiza | `lijevo\|jump\|2.2. Analiza\|\|\|.body › .ra` | U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIR |
| 1. Uvod 2 za popraviti · nedostaje 1 | `lijevo\|jump\|1. Uvod 2 za popraviti · nedostaje 1\|\|\|.body › .ra` | Pomiče prikaz (scroll glavno: 2161→2011) |
| 2. Teorijski okvir 2 za popraviti · nedostaje 1 | `lijevo\|jump\|2. Teorijski okvir 2 za popraviti · nedostaje 1\|\|\|.body › .ra` | U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIR |
| 3. Analiza nedostaje 1 | `lijevo\|jump\|3. Analiza nedostaje 1\|\|\|.body › .ra` | U desni panel: dodano «3. Analiza», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «Kurs |
| 4. Zaključak 1 za popraviti · nedostaje 1 | `lijevo\|jump\|4. Zaključak 1 za popraviti · nedostaje 1\|\|\|.body › .ra` | U desni panel: dodano «4. Zaključak», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «Ku |
| 1. Uvod 73 / 200 riječi · nedostaje 127 · skica | `lijevo\|jump\|1. Uvod 73 / 200 riječi · nedostaje 127 · skica\|\|\|.body › .raccs › .raccb` | Pomiče prikaz (scroll glavno: 2161→2011) |
| 2. Teorijski okvir 51 / 450 riječi · nedostaje 399 · skica | `lijevo\|jump\|2. Teorijski okvir 51 / 450 riječi · nedostaje 399 · skica\|\|\|.body › .raccs › .raccb` | U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIR |
| 3. Analiza 0 / 1 450 riječi · nedostaje 1 450 · skica | `lijevo\|jump\|3. Analiza 0 / 1 450 riječi · nedostaje 1 450 · skica\|\|\|.body › .raccs › .raccb` | U desni panel: dodano «3. Analiza», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «Kurs |
| 4. Zaključak 16 / 150 riječi · nedostaje 134 · skica | `lijevo\|jump\|4. Zaključak 16 / 150 riječi · nedostaje 134 · skica\|\|\|.body › .raccs › .raccb` | U desni panel: dodano «4. Zaključak», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «Ku |

### list (33)

| Element | Ključ | Što radi u prototipu |
|---|---|---|
| 2. Teorijski okvir 1 | `glavno\|jump\|2. Teorijski okvir 1\|\|\|.body › #toc › .tocbox` | U desni panel: dodano «2. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 9; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C  |
| 3. Analiza 1 | `glavno\|jump\|3. Analiza 1\|\|\|.body › #toc › .tocbox` | U desni panel: dodano «3. Analiza», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «Kurs |
| 2.1. Rječnik i fonološka svjesnost 1 | `glavno\|jump\|2.1. Rječnik i fonološka svjesnost 1\|\|\|.body › #toc › .tocbox` | U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIR |
| Literatura 1 | `glavno\|jumpBib\|Literatura 1\|\|\|.body › #toc › .tocbox` | U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pom |
| Prevedi sažetak pomoćnikom | `glavno\|aiSum\|Prevedi sažetak pomoćnikom\|\|\|.body › #absBox › .absai` | U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Obavijest: «Najprije napišite sažetak na hrvatskom.». Pom |
| Komentar: Dodajte uz ovu tvrdnju stranicu u navodu i razradite je jed… | `glavno\|t2Go\|\|\|Komentar: Dodajte uz ovu tvrdnju stranicu u navodu i razradite je jed…\|.body › #t2gut` | U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pom |
| Komentar: Kraće i izravnije. | `glavno\|t2Go\|\|\|Komentar: Kraće i izravnije.\|.body › #t2gut` | U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pom |
| Tablica 1. bez naslova 1 | `glavno\|jump\|Tablica 1. bez naslova 1\|\|\|.body › #toc › .tocbox` | U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (1)», «OSTALI IZVORI (4)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVOR |
| 4. Zaključak 2 | `glavno\|jump\|4. Zaključak 2\|\|\|.body › #toc › .tocbox` | U desni panel: dodano «4. Zaključak», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «Ku |
| Literatura 2 | `glavno\|jumpBib\|Literatura 2\|\|\|.body › #toc › .tocbox` | U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». U glavnom dijelu (izvan teksta): dodano «3». Pomiče prika |
| + Redak | `glavno\|pkDo\|+ Redak\|\|\|.tiptap › .prikaz › .pk-bar` | Tekst u listu se mijenja (+4 znakova): dodano «1». Pomiče prikaz (scroll glavno: 827→2062) (element zaklonjen: ništa; kliknuto programski) |
| Slika 1. bez naslova 1 | `glavno\|jump\|Slika 1. bez naslova 1\|\|\|.body › #toc › .tocbox` | U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pom |
| + Stupac | `glavno\|pkDo\|+ Stupac\|\|\|.tiptap › .prikaz › .pk-bar` | Tekst u listu se mijenja (+4 znakova): dodano «1». Pomiče prikaz (scroll glavno: 1033→1960) (element zaklonjen: ništa; kliknuto programski) |
| − Redak | `glavno\|pkDo\|− Redak\|\|\|.tiptap › .prikaz › .pk-bar` | Tekst u listu se mijenja (+0 znakova): dodano «1». Pomiče prikaz (scroll glavno: 1113→2024) (element zaklonjen: ništa; kliknuto programski) |
| Odaberi sliku | `glavno\|pkDo\|Odaberi sliku\|\|\|.tiptap › .prikaz › .pk-drop` | U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». U glavnom dijelu (izvan teksta): dodano «3». Pomiče prika |
| − Stupac | `glavno\|pkDo\|− Stupac\|\|\|.tiptap › .prikaz › .pk-bar` | Tekst u listu se mijenja (+0 znakova): dodano «1». Pomiče prikaz (scroll glavno: 777→1944) (element zaklonjen: ništa; kliknuto programski) |
| Zaglavlje | `glavno\|pkDo\|Zaglavlje\|\|\|.tiptap › .prikaz › .pk-bar` | Oblikovanje/oznake u listu se mijenjaju (tekst isti). Stanje elementa: aria-pressed true → false. Pomiče prikaz (scroll glavno: 1444→2158) (element zaklonjen: n |
| Boja ▾ | `glavno\|menu-pkfill\|Boja ▾\|\|\|.tiptap › .prikaz › .pk-bar` | Otvara se izbornik/skočni prozor sa stavkama: «Boja #fba7a7», «Boja #fbcea7», «Boja #fbeaa7», «Boja #d1fba7» i još 49. U alatna traka: dodano «Spremljeno na ovo |
| Pruge | `glavno\|pkDo\|Pruge\|\|\|.tiptap › .prikaz › .pk-bar` | Tekst u listu se mijenja (+2 znakova): dodano «1». Stanje elementa: aria-pressed false → true. Pomiče prikaz (scroll glavno: 977→2103) (element zaklonjen: ništa |
| Spoji ▾ | `glavno\|menu-pkmerge\|Spoji ▾\|\|\|.tiptap › .prikaz › .pk-bar` | Otvara se izbornik/skočni prozor sa stavkama: «Spoji s ćelijom desno», «Spoji s ćelijom ispod», «Razdvoji». U alatna traka: dodano «Spremljeno na ovom uređaju · |
| Položeno | `glavno\|pkDo\|Položeno\|\|U Wordu na položenoj stranici\|.tiptap › .prikaz › .pk-bar` | Tekst u listu se mijenja (+27 znakova): dodano «Tablica 1.položena stranica u Wordu», «1»; uklonjeno «Tablica 1.». Stanje elementa: aria-pressed false → true. P |
| 1. Teorijski okvir 1 | `glavno\|jump\|1. Teorijski okvir 1\|\|\|.body › #toc › .tocbox` | U desni panel: dodano «1. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 9; uklonjeno «2. Uvod», «U OVOM POGLAVLJU (1)», «Autor C  |
| 1.1. Rječnik i fonološka svjesnost 1 | `glavno\|jump\|1.1. Rječnik i fonološka svjesnost 1\|\|\|.body › #toc › .tocbox` | U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Mijenja se odabir u padajućem popisu (blockStyle=h3). Pom |
| 2. Analiza 1 | `glavno\|jump\|2. Analiza 1\|\|\|.body › #toc › .tocbox` | U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». U glavnom dijelu (izvan teksta): dodano «1». Pomiče prika |
| 3. Teorijski okvir 1 | `glavno\|jump\|3. Teorijski okvir 1\|\|\|.body › #toc › .tocbox` | U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». U glavnom dijelu (izvan teksta): dodano «1». Pomiče prika |
| 2. Uvod 1 | `glavno\|jump\|2. Uvod 1\|\|\|.body › #toc › .tocbox` | U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» (element zaklonjen: ništa; kliknuto programski) |
| 3.1. Rječnik i fonološka svjesnost 1 | `glavno\|jump\|3.1. Rječnik i fonološka svjesnost 1\|\|\|.body › #toc › .tocbox` | U desni panel: dodano «3. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 11; uklonjeno «2. Analiza», «U OVOM POGLAVLJU (0)», «U ov |
| 3. Zaključak 1 | `glavno\|jump\|3. Zaključak 1\|\|\|.body › #toc › .tocbox` | U desni panel: dodano «3. Zaključak»; uklonjeno «4. Analiza». Pomiče prikaz (scroll glavno: 2607→2490) (element zaklonjen: ništa; kliknuto programski) |
| 4. Analiza 1 | `glavno\|jump\|4. Analiza 1\|\|\|.body › #toc › .tocbox` | U desni panel: dodano «4. Analiza»; uklonjeno «3. Zaključak». Pomiče prikaz (scroll glavno: 2490→2607) (element zaklonjen: ništa; kliknuto programski) |
| 0.1. Uvod 1 | `glavno\|jump\|0.1. Uvod 1\|\|\|.body › #toc › .tocbox` | U alatna traka: dodano «Naslov ▾», «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…», «označeno: 32 riječi». Mijenja se odabir u pa |
| 1.1. Teorijski okvir 1 | `glavno\|jump\|1.1. Teorijski okvir 1\|\|\|.body › #toc › .tocbox` | U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (3)», «OSTALI IZVORI (2)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», « |
| 1.2. Rječnik i fonološka svjesnost 1 | `glavno\|jump\|1.2. Rječnik i fonološka svjesnost 1\|\|\|.body › #toc › .tocbox` | U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (3)», «OSTALI IZVORI (2)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», « |
| 2.2. Analiza 1 | `glavno\|jump\|2.2. Analiza 1\|\|\|.body › #toc › .tocbox` | U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIR |

### desni panel (118)

| Element | Ključ | Što radi u prototipu |
|---|---|---|
| Autor C (2017) Jezični razvoj u školi | `desno\|srcOpen\|Autor C (2017) Jezični razvoj u školi\|\|\|.body › .rps › .rps-r` | U desni panel: dodano «knjiga», «u radu 1× ›», «Uredi», «Ukloni» i još 9. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonje |
| Pokaži | `desno\|jump\|Pokaži\|\|\|.body › .card › .row` | U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIR |
| Poveži s izvorom | `desno\|plainLink\|Poveži s izvorom\|\|\|.body › .card › .row` | U lijevi panel: dodano «Što još (3)», «3 za riješiti · 2 označavate sami · 2 u redu», «137 / 2 000 riječi · još 0 dana»; uklonjeno «Što još (4)», «4 za riješiti |
| Citiraj | `desno\|citeIns\|Citiraj\|\|\|.body › .rps › .rps-r` | U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječ |
| Autor A (2019b) Naslov knjige | `desno\|srcOpen\|Autor A (2019b) Naslov knjige\|\|\|.body › .rps › .rps-r` | U desni panel: dodano «knjiga», «u radu 1× ›», «Uredi», «Ukloni» i još 9. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužite |
| Citiraj | `desno\|citeIns\|Citiraj\|\|\|.body › .rps › .rps-r#2` | Tekst u listu se mijenja (+16 znakova): dodano «(Autor C, 2017) Čitanje naglas i razvoj rječnika u prvim ra…»; uklonjeno «Čitanje naglas i razvoj rječnika u prv |
| MZO (2023) Kurikulum nastavnoga predmeta Hrvatski jezik | `desno\|srcOpen\|MZO (2023) Kurikulum nastavnoga predmeta Hrvatski jezik\|\|\|.body › .rps › .rps-r` | U desni panel: dodano «institucijski autor», «u radu 1× ›», «Uredi», «Ukloni» i još 9. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaj |
| OSTALI IZVORI (4) | `desno\|summary\|OSTALI IZVORI (4)\|\|\|.body › .rpd` | U desni panel: dodano «Autor A (2019b)», «Naslov knjige», «1×», «Citiraj» i još 10. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen |
| Autor B (2021) Naslov članka | `desno\|srcOpen\|Autor B (2021) Naslov članka\|\|\|.body › .rps › .rps-r` | U desni panel: dodano «članak», «nije citirano», «Uredi», «Ukloni» i još 6. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · posluži |
| Citiraj | `desno\|citeIns\|Citiraj\|\|\|.body › .rps › .rps-r#3` | Tekst u listu se mijenja (+12 znakova): dodano «(MZO, 2023) Čitanje naglas i razvoj rječnika u prvim razred…»; uklonjeno «Čitanje naglas i razvoj rječnika u prv |
| Citiraj | `desno\|citeIns\|Citiraj\|\|\|.body › .rps › .rps-r#4` | U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+16 znakova): dodano «(Autor B, |
| Autor A (2019a) Čitanje naglas u razrednoj nastavi | `desno\|srcOpen\|Autor A (2019a) Čitanje naglas u razrednoj nastavi\|\|\|.body › .rps › .rps-r` | U desni panel: dodano «članak», «nije citirano», «Uredi», «Ukloni» i još 6. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklon |
| Citiraj | `desno\|citeIns\|Citiraj\|\|\|.body › .rps › .rps-r#5` | U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+17 znakova): dodano «(Autor A, |
| OSTALI IZVORI (5) | `desno\|summary\|OSTALI IZVORI (5)\|\|\|.body › .rpd` | U desni panel: dodano «Autor A (2019b)», «Naslov knjige», «1×», «Citiraj» i još 13. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen |
| OSTALI IZVORI (3) | `desno\|summary\|OSTALI IZVORI (3)\|\|\|.body › .rpd` | U desni panel: dodano «Autor B (2021)», «Naslov članka», «Citiraj», «Autor C (2017)» i još 6. Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| Stanje rada › | `desno\|rpTab=rad\|Stanje rada ›\|\|\|.body › .c2st` | U desni panel: dodano «Stanje rada», «Rad je kod Vas: dorada», «rok 24. 11. 2026. (prije 6 dana) · 2 obvezna komentara otvo…», «Sljedeća etapa: Prvo poglavlje»  |
| Riješi redom (2) | `desno\|walkStart\|Riješi redom (2)\|\|\|.body` | U desni panel: dodano «Komentar 1 od 2», «Završi», «Što ste promijenili (ide mentoru uz doradu)», «Riješeno, dalje» i još 2; uklonjeno «čeka doradu», «runda 1 · |
| često se opisuje kao | `desno\|cmFocus\|često se opisuje kao\|\|\|.body › .card` | U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pom |
| Prihvati | `desno\|suggOk\|Prihvati\|\|\|.card › .sugg › .row` | U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 1 otvoren komentar, pr…», «Komentar 1 ›», «1 za popraviti», «139 / 2 000 riječi · još 0 dana»; uklo |
| Odbij | `desno\|suggNo\|Odbij\|\|\|.card › .sugg › .row` | U desni panel: dodano «Prijedlog je odbijen.»; uklonjeno «Prihvati», «Odbij». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika. |
| Odgovori | `desno\|rpOpen\|Odgovori\|\|\|.body › .card › .row` | U desni panel: dodano «Pošalji», «Odustani»; uklonjeno «Odgovori», «Označi riješeno», «Trebam pojašnjenje», «Ne slažem se». U alatna traka: dodano «Spremljeno n |
| Označi riješeno | `desno\|cmResolve\|Označi riješeno\|\|\|.body › .card › .row` | Otvara se dijalog «Riješeno bez izmjene odlomka»; polja: «Zašto tekst ostaje kakav jest? (neobavezno)», «Npr. službena definicija iz zakona.»; gumbi: «Odustani» |
| Trebam pojašnjenje | `desno\|c2Quick=Trebam pojašnjenje: \|Trebam pojašnjenje\|\|\|.body › .card › .row` | U desni panel: dodano «Pošalji», «Odustani»; uklonjeno «Odgovori», «Označi riješeno», «Trebam pojašnjenje», «Ne slažem se». U alatna traka: dodano «Spremljeno n |
| Ne slažem se | `desno\|c2Quick=Ne slažem se, jer \|Ne slažem se\|\|\|.body › .card › .row` | U desni panel: dodano «Pošalji», «Odustani»; uklonjeno «Odgovori», «Označi riješeno», «Trebam pojašnjenje», «Ne slažem se». U alatna traka: dodano «Spremljeno n |
| redovito zajedničko čitanje proširuje rječnik djeteta | `desno\|cmFocus\|redovito zajedničko čitanje proširuje rječnik djeteta\|\|\|.body › .card` | U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pom |
| Pravilo: Navod sa stranicom | `desno\|rule\|Pravilo: Navod sa stranicom\|\|\|.body › .card` | U desni panel: dodano «Doslovni navod i preuzeta tvrdnja navode stranicu izvora, k…». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spoj |
| Odgovori | `desno\|rpOpen\|Odgovori\|\|\|.body › .card › .row#2` | U desni panel: dodano «Pošalji», «Odustani»; uklonjeno «Odgovori», «Označi riješeno», «Trebam pojašnjenje», «Ne slažem se». U alatna traka: dodano «Spremljeno n |
| Označi riješeno | `desno\|cmResolve\|Označi riješeno\|\|\|.body › .card › .row#2` | Otvara se dijalog «Riješeno bez izmjene odlomka»; polja: «Zašto tekst ostaje kakav jest? (neobavezno)», «Npr. službena definicija iz zakona.»; gumbi: «Odustani» |
| Trebam pojašnjenje | `desno\|c2Quick=Trebam pojašnjenje: \|Trebam pojašnjenje\|\|\|.body › .card › .row#2` | U desni panel: dodano «Pošalji», «Odustani»; uklonjeno «Odgovori», «Označi riješeno», «Trebam pojašnjenje», «Ne slažem se». U alatna traka: dodano «Spremljeno n |
| Ne slažem se | `desno\|c2Quick=Ne slažem se, jer \|Ne slažem se\|\|\|.body › .card › .row#2` | U desni panel: dodano «Pošalji», «Odustani»; uklonjeno «Odgovori», «Označi riješeno», «Trebam pojašnjenje», «Ne slažem se». U alatna traka: dodano «Spremljeno n |
| ! Provjere u tekstu duge rečenice, tvrdnje bez izvora, razgovorni izra | `desno\|rpPre=chk\|! Provjere u tekstu duge rečenice, tvrdnje bez izvora, razgovorni izra\|\|\|.body` | U desni panel: dodano «‹ Pregled», «Provjere», «5 mjesta za pogledati. Ništa od ovoga ne blokira predaju.», «ZA PROVJERU (2)» i još 7; uklonjeno «IMA POSLA», «! |
| Riješi redom | `desno\|walkStart\|Riješi redom\|\|\|.body › .card › .row` | Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→1488) |
| ! Struktura naslova 2 | `desno\|rpPre=str\|! Struktura naslova 2\|\|\|.body` | U desni panel: dodano «‹ Pregled», «Naslovi i raspored poglavlja, za pogledati.», «2. Teorijski okvir», «ima samo jedno potpoglavlje; dijeli se na dva ili više, |
| Promijeni | `desno\|aiSrcOpen\|Promijeni\|\|\|.body › .rpai-line` | U desni panel: dodano «Zatvori», «Fakultet ima svoj ugovor s pružateljem. Vas ne košta ništa.…», «Osigurava fakultet, bez troška za Vas», «Fakultet» i još 26; u |
| U REDU (7) | `desno\|summary\|U REDU (7)\|\|\|.body › .rpd` | U desni panel: dodano «Ponavljanja», «✓», «Dosljednost», «u redu» i još 18. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklon |
| Lektura pravopis i gramatika Vašeg teksta, izmjene su označene | `desno\|aiPick=lekt\|Lektura pravopis i gramatika Vašeg teksta, izmjene su označene\|\|\|.body › .rpai-g` | U desni panel: dodano «‹ Svrhe», «Vaš tekst (označeni tekst ili odlomak s kursorom)», «Može i ovako», «Samo pravopis i interpunkcija» i još 3; uklonjeno «ČIME V |
| Nacrt prva rečenica svakog odlomka, s brojem riječi i navoda | `desno\|rpPre=ro\|Nacrt prva rečenica svakog odlomka, s brojem riječi i navoda\|\|\|.body` | U desni panel: dodano «‹ Pregled», «Poslušaj», «čita od kursora naglas», «Prva rečenica svakog odlomka. Ako se ovako čita kao argumen…» i još 15; uklonjeno «IMA |
| Usporedi predaje | `desno\|m3Hist\|Usporedi predaje\|\|\|.body › .row` | Otvara se dijalog «Usporedi predaje»; polja: «Od Prva predaja na pregled · 15. 11. 2026. Trenutna verzija…», «Do Prva predaja na pregled · 15. 11. 2026. Trenutn |
| Prijevod prijevod ulomka izvora ili Vašeg sažetka | `desno\|aiPick=prij\|Prijevod prijevod ulomka izvora ili Vašeg sažetka\|\|\|.body › .rpai-g` | U desni panel: dodano «‹ Svrhe», «Tekst za prijevod (označeni tekst ili odlomak s kursorom)», «Na koji jezik», «engleski» i još 4; uklonjeno «ČIME VAM POMOĆNIK  |
| Šavovi kraj jednog i početak sljedećeg poglavlja | `desno\|rpPre=sav\|Šavovi kraj jednog i početak sljedećeg poglavlja\|\|\|.body` | U desni panel: dodano «‹ Pregled», «Kraj jednog i početak sljedećeg poglavlja. Čita li se drugo…», «Kraj: 1. Uvod», «Rad se oslanja na tri skupine izvora, a pod |
| Traženje literature ključne riječi i gdje tražiti; naslove provjerite  | `desno\|aiPick=lit\|Traženje literature ključne riječi i gdje tražiti; naslove provjerite \|\|\|.body › .rpai-g` | U desni panel: dodano «‹ Svrhe», «Tema ili pitanje», «Može i ovako», «Samo izvori na hrvatskom» i još 3; uklonjeno «ČIME VAM POMOĆNIK SMIJE POMOĆI», «Lektura»,  |
| Pojmovnik pojmovi i kratice rada | `desno\|rpPre=poj\|Pojmovnik pojmovi i kratice rada\|\|\|.body` | U desni panel: dodano «‹ Pregled», «Pojam definirate jednom. Ductura pazi da ga koristite tek n…», «rječnik», «Broj riječi koje dijete razumije i aktivno korist |
| ETAPE · 2 OD 5 ODOBRENO | `desno\|summary\|ETAPE · 2 OD 5 ODOBRENO\|\|\|.body › .rpd` | U desni panel: dodano «Mentor: Nastavnik A. Mentor dobiva obavijest, a tekst se sp…», «✓», «Prijava teme», «odobreno 20. 10.» i još 12. U alatna traka: dodano « |
| ✓ Promjene od zadnjeg slanja u redu | `desno\|rpPre=chg\|✓ Promjene od zadnjeg slanja u redu\|\|\|.body` | U desni panel: dodano «‹ Pregled», «Što je mijenjano otkad je rad zadnji put poslan mentoru (ru…», «Od zadnjeg slanja ništa nije mijenjano.», «Usporedba teksta» |
| Formatiranje podatke o izvoru složi u traženi oblik | `desno\|aiPick=form\|Formatiranje podatke o izvoru složi u traženi oblik\|\|\|.body › .rpai-g` | U desni panel: dodano «‹ Svrhe», «Podaci o izvoru», «Pružatelju se šalje samo tekst iz ovog polja i svrha. Ostat…», «Pošalji pomoćniku»; uklonjeno «ČIME VAM POM |
| PORUKE | `desno\|summary\|PORUKE\|\|\|.body › .rpd` | U desni panel: dodano «Kratke poruke koje nisu komentar uz tekst. Ostaju uz rad.», «Pošalji». Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| Pravila fakulteta kako se navodi, oblikuje i predaje; odgovor samo iz  | `desno\|aiPick=prav\|Pravila fakulteta kako se navodi, oblikuje i predaje; odgovor samo iz \|\|\|.body › .rpai-g` | U desni panel: dodano «‹ Svrhe», «Vaše pitanje», «Može i ovako», «Navedi primjer oblika» i još 4; uklonjeno «ČIME VAM POMOĆNIK SMIJE POMOĆI», «Lektura», «pravop |
| KONZULTACIJE | `desno\|summary\|KONZULTACIJE\|\|\|.body › .rpd` | U desni panel: dodano «Termini», «Nema dogovorenih termina.», «Zatraži konzultacije», «Zapisnik (vide ga student i mentor)» i još 10. Oblikovanje/oznake u listu |
| Transkripcija uskoro snimka intervjua u tekst | `desno\|aiPick=trans\|Transkripcija uskoro snimka intervjua u tekst\|\|\|.body › .rpai-g` | U desni panel: dodano «‹ Svrhe», «Transkripcija», «Transkripcija snimke traži poslužitelj i dolazi s njim. Dik…»; uklonjeno «ČIME VAM POMOĆNIK SMIJE POMOĆI», «L |
| Sažetak, Summary i ključne riječi nije napisan · pišu se u dokumentu,  | `desno\|m2Abs\|Sažetak, Summary i ključne riječi nije napisan · pišu se u dokumentu, \|\|\|.body` | Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→1890) |
| NIJE UKLJUČENO ZA OVAJ ZADATAK (6) | `desno\|summary\|NIJE UKLJUČENO ZA OVAJ ZADATAK (6)\|\|\|.body › .rpd` | U desni panel: dodano «Objašnjenje pojma», «kratko objašnjenje koje sami provjerite u izvoru», «Brainstorming», «pomoćnik Vas pita, ne daje gotove ideje» i još  |
| IZJAVE, UVOZ I POVIJEST | `desno\|summary\|IZJAVE, UVOZ I POVIJEST\|\|\|.body › .rpd` | U desni panel: dodano «Uvoz postojećeg teksta», «Tekst napisan prije Ducture dobiva oznaku uvezeno i Vašu iz…», «Uvezi», «Izjava o korištenju AI-ja» i još 19. O |
| PRENESENO U RAD (0) | `desno\|summary\|PRENESENO U RAD (0)\|\|\|.body › .rpd` | U desni panel: dodano «Još ništa nije preneseno. Svaki prijenos bilježi se sa svrh…». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spoj |
| OBRASCI FAKULTETA (1 OD 4) | `desno\|summary\|OBRASCI FAKULTETA (1 OD 4)\|\|\|.body › .rpd` | U desni panel: dodano «Prijava teme», «predano», «Izjava o izvornosti rada», «još nije predano» i još 5. Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| RAZGOVORI (0) | `desno\|summary\|RAZGOVORI (0)\|\|\|.body › .rpd` | U desni panel: dodano «Nastavnik razgovor vidi tek ako ga priložite izjavi pri sla…». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spoj |
| KORIŠTENJE U OVOM RADU | `desno\|summary\|KORIŠTENJE U OVOM RADU\|\|\|.body › .rpd` | U desni panel: dodano «Pomoćnik u ovom radu još nije korišten.». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprem |
| Predaj rad | `desno\|submit\|Predaj rad\|\|\|.body › .row` | Otvara se dijalog «Prije predaje»; gumbi: «Odustani», «Dalje». Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| IZJAVA O KORIŠTENJU AI-JA | `desno\|summary\|IZJAVA O KORIŠTENJU AI-JA\|\|\|.body › .rpd` | U desni panel: dodano «Izjava još nema što navesti. Ako ne koristite AI, to označi…». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spoj |
| NAKON PREDAJE I OBRANA | `desno\|summary\|NAKON PREDAJE I OBRANA\|\|\|.body › .rpd` | U desni panel: dodano «predano referadi», «kod povjerenstva», «zakazan termin obrane», «obranjeno» i još 4. Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| PROTOTIP | `desno\|summary\|PROTOTIP\|\|\|.body › .rpd` | U desni panel: dodano «Sve se čuva samo u ovom pregledniku. Učitavanje primjera br…», «Učitaj izmišljeni primjer rada», «Novi prazan rad», «Vrati početni primje |
| u radu 1× › | `desno\|citeNext\|u radu 1× ›\|\|\|.rps › .rps-x › .meta` | Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2147) |
| KRITERIJI OCJENE · 0 OD 6 | `desno\|summary\|KRITERIJI OCJENE · 0 OD 6\|\|\|.body › .rpd` | U desni panel: dodano «Tema, cilj i istraživačko pitanje», «još nije ocijenjeno», «Struktura i logika izlaganja», «još nije ocijenjeno» i još 9. U alatna traka: |
| citirano 1× › | `desno\|citeNext\|citirano 1× ›\|\|\|.body › .card › .meta` | Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2320) |
| Uredi | `desno\|srcEdit\|Uredi\|\|\|.rps › .rps-x › .meta` | U desni panel: dodano «Uredi izvor», «Vrsta», «članak», «poglavlje» i još 67; uklonjeno «Ovo poglavlje», «Cijeli rad», «U OVOM POGLAVLJU (1)», «1×» i još 12. Mi |
| Citiraj | `desno\|citeIns\|Citiraj\|\|\|.body › .card › .row` | U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječ |
| Uredi | `desno\|srcEdit\|Uredi\|\|\|.body › .card › .row` | U desni panel: dodano «Uredi izvor», «Vrsta», «poglavlje», «mrežni izvor» i još 10. Mijenja se odabir u padajućem popisu (blockStyle=p,=knjiga). Pomiče prikaz ( |
| 1 Rječnik se ovdje shvaća kao broj riječi koje dijete razumije i aktiv | `desno\|jump\|1 Rječnik se ovdje shvaća kao broj riječi koje dijete razumije i aktiv\|\|\|.rps › .rps-x › .rpplaces` | U alatna traka: dodano «Navod ▾»; uklonjeno «označeno: 32 riječi». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2147 |
| Slikaj | `desno\|proofCam\|Slikaj\|\|\|.rps-x › .pfbox › .row` | Otvara odabir datoteke |
| Kopiraj navod | `desno\|copyCite\|Kopiraj navod\|\|\|.body › .card › .row` | Obavijest: «Navod je kopiran.» |
| Slika | `desno\|proofImg\|Slika\|\|\|.rps-x › .pfbox › .row` | Otvara odabir datoteke |
| OSTALI IZVORI (2) | `desno\|summary\|OSTALI IZVORI (2)\|\|\|.body › .rpd` | U desni panel: dodano «Autor C (2017)», «Jezični razvoj u školi», «1×», «Citiraj» i još 3. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije |
| 1 bilješka ▾ | `desno\|srcOpen\|1 bilješka ▾\|\|\|.body › .card › .row` | U desni panel: dodano «1 bilješka ▴», «PDF nije priložen. Kad priložite PDF izvora, ovdje se prika…», «str. 14», «Zajedničko čitanje u predškolskoj dobi povezan |
| PDF | `desno\|proofPdf\|PDF\|\|\|.rps-x › .pfbox › .row` | Otvara odabir datoteke |
| citirano 1× › | `desno\|citeNext\|citirano 1× ›\|\|\|.body › .card › .meta#2` | Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2147) |
| Citiraj | `desno\|citeIns\|Citiraj\|\|\|.body › .card › .row#2` | U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječ |
| 2.1 Više autora tvrdi da redovito zajedničko čitanje proširuje rječnik | `desno\|jump\|2.1 Više autora tvrdi da redovito zajedničko čitanje proširuje rječnik\|\|\|.rps › .rps-x › .rpplaces` | U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIR |
| Uredi | `desno\|srcEdit\|Uredi\|\|\|.body › .card › .row#2` | U desni panel: dodano «Uredi izvor», «Vrsta», «poglavlje», «mrežni izvor» i još 10. Mijenja se odabir u padajućem popisu (blockStyle=p,=knjiga). Pomiče prikaz ( |
| 2.1 Kurikulum predviđa čitanje naglas kao redovitu aktivnost u razredn | `desno\|jump\|2.1 Kurikulum predviđa čitanje naglas kao redovitu aktivnost u razredn\|\|\|.rps › .rps-x › .rpplaces` | U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIR |
| Autor A (2019b) Naslov knjige | `desno\|srcOpen\|Autor A (2019b) Naslov knjige\|\|\|.rpd › .rps › .rps-r` | U desni panel: dodano «knjiga», «u radu 1× ›», «Uredi», «Ukloni» i još 9. Stanje elementa: aria-expanded false → true |
| Kopiraj navod | `desno\|copyCite\|Kopiraj navod\|\|\|.body › .card › .row#2` | Obavijest: «Navod je kopiran.» |
| Citiraj | `desno\|citeIns\|Citiraj\|\|\|.rpd › .rps › .rps-r` | U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječ |
| Bilješke ▾ | `desno\|srcOpen\|Bilješke ▾\|\|\|.body › .card › .row` | U desni panel: dodano «Bilješke ▴», «PDF nije priložen. Kad priložite PDF izvora, ovdje se prika…», «Za ovaj izvor nemate bilježaka.», «+ Bilješka iz čitanja»;  |
| Autor B (2021) Naslov članka | `desno\|srcOpen\|Autor B (2021) Naslov članka\|\|\|.rpd › .rps › .rps-r` | U desni panel: dodano «članak», «nije citirano», «Uredi», «Ukloni» i još 6. Stanje elementa: aria-expanded false → true |
| citirano 1× › | `desno\|citeNext\|citirano 1× ›\|\|\|.body › .card › .meta#3` | Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2434) |
| Citiraj | `desno\|citeIns\|Citiraj\|\|\|.rpd › .rps › .rps-r#2` | U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječ |
| OBVEZNA LITERATURA KOLEGIJA (2) | `desno\|summary\|OBVEZNA LITERATURA KOLEGIJA (2)\|\|\|.body › .rpd › .rpd` | U desni panel: dodano «Autor D, Ana (2015) Priručnik za pisanje akademskih radova.…», «nije u literaturi · primjer», «Dodaj», «Autor E, Ivo (2019) Uvod u metode |
| Citiraj | `desno\|citeIns\|Citiraj\|\|\|.body › .card › .row#3` | U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječ |
| Autor A (2019a) Čitanje naglas u razrednoj nastavi | `desno\|srcOpen\|Autor A (2019a) Čitanje naglas u razrednoj nastavi\|\|\|.rpd › .rps › .rps-r` | U desni panel: dodano «članak», «nije citirano», «Uredi», «Ukloni» i još 6. Stanje elementa: aria-expanded false → true |
| SLIKA LITERATURE | `desno\|summary\|SLIKA LITERATURE\|\|\|.body › .rpd › .rpd` | U desni panel: dodano «5 izvora u popisu», «knjiga 2 · članak 2 · institucijski autor 1», «Starije od deset godina: 0», «nije greška; provjerite ima li novijih  |
| Uredi | `desno\|srcEdit\|Uredi\|\|\|.body › .card › .row#3` | U desni panel: dodano «Uredi izvor», «Vrsta», «poglavlje», «mrežni izvor» i još 10. Mijenja se odabir u padajućem popisu (blockStyle=p,=institucijski autor). Po |
| Citiraj | `desno\|citeIns\|Citiraj\|\|\|.rpd › .rps › .rps-r#3` | U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječ |
| MZO (2023) Kurikulum nastavnoga predmeta Hrvatski jezik | `desno\|srcOpen\|MZO (2023) Kurikulum nastavnoga predmeta Hrvatski jezik\|\|\|.rpd › .rps › .rps-r` | U desni panel: dodano «institucijski autor», «u radu 1× ›», «Uredi», «Ukloni» i još 9. Stanje elementa: aria-expanded false → true |
| Kopiraj navod | `desno\|copyCite\|Kopiraj navod\|\|\|.body › .card › .row#3` | Obavijest: «Navod je kopiran.» |
| Citiraj | `desno\|citeIns\|Citiraj\|\|\|.rpd › .rps › .rps-r#4` | U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječ |
| Bilješke ▾ | `desno\|srcOpen\|Bilješke ▾\|\|\|.body › .card › .row#2` | U desni panel: dodano «Bilješke ▴», «PDF nije priložen. Kad priložite PDF izvora, ovdje se prika…», «Za ovaj izvor nemate bilježaka.», «+ Bilješka iz čitanja»;  |
| Citiraj | `desno\|citeIns\|Citiraj\|\|\|.body › .card › .row#4` | U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječ |
| Uredi | `desno\|srcEdit\|Uredi\|\|\|.body › .card › .row#4` | U desni panel: dodano «Uredi izvor», «Vrsta», «poglavlje», «mrežni izvor» i još 10. Mijenja se odabir u padajućem popisu (blockStyle=p,=članak). Pomiče prikaz ( |
| Kopiraj navod | `desno\|copyCite\|Kopiraj navod\|\|\|.body › .card › .row#4` | Obavijest: «Navod je kopiran.» |
| 1 bilješka ▾ | `desno\|srcOpen\|1 bilješka ▾\|\|\|.body › .card › .row#2` | U desni panel: dodano «1 bilješka ▴», «PDF nije priložen. Kad priložite PDF izvora, ovdje se prika…», «str. 33», «U promatranim razredima učitelji su čitanje na |
| Citiraj | `desno\|citeIns\|Citiraj\|\|\|.body › .card › .row#5` | U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječ |
| Uredi | `desno\|srcEdit\|Uredi\|\|\|.body › .card › .row#5` | U desni panel: dodano «Uredi izvor», «Vrsta», «poglavlje», «mrežni izvor» i još 10. Mijenja se odabir u padajućem popisu (blockStyle=p,=članak). Pomiče prikaz ( |
| Autor C (2017) Jezični razvoj u školi | `desno\|srcOpen\|Autor C (2017) Jezični razvoj u školi\|\|\|.rpd › .rps › .rps-r` | U desni panel: dodano «knjiga», «nije citirano», «Uredi», «Ukloni» i još 6. Stanje elementa: aria-expanded false → true |
| Kopiraj navod | `desno\|copyCite\|Kopiraj navod\|\|\|.body › .card › .row#5` | Obavijest: «Navod je kopiran.» |
| Citiraj | `desno\|citeIns\|Citiraj\|\|\|.rpd › .rps › .rps-r#5` | U desni panel: dodano «U OVOM POGLAVLJU (1)», «OSTALI IZVORI (4)»; uklonjeno «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili o |
| Bilješke ▾ | `desno\|srcOpen\|Bilješke ▾\|\|\|.body › .card › .row#3` | U desni panel: dodano «Bilješke ▴», «PDF nije priložen. Kad priložite PDF izvora, ovdje se prika…», «Za ovaj izvor nemate bilježaka.», «+ Bilješka iz čitanja»;  |
| Objavi | `desno\|cmPost\|Objavi\|\|\|.body › .card › .row` | Obavijest: «Upišite komentar.» |
| Još 1 komentar u drugim poglavljima | `desno\|rpScope=all\|Još 1 komentar u drugim poglavljima\|\|\|.body` |  |
| Završi | `desno\|walkEnd\|Završi\|\|\|.body › .rpwalk › .meta` | U desni panel: dodano «čeka doradu», «runda 1 · rok 24. 11. 2026.», «Stanje rada ›», «Riješi redom (2)» i još 22; uklonjeno «Komentar 1 od 2», «Završi», «Što st |
| često se opisuje kao | `desno\|jump\|često se opisuje kao\|\|\|.body › .rpwalk › .card` | Mijenja se odabir u padajućem popisu (blockStyle=p). Pomiče prikaz (scroll glavno: 2033→2047) |
| Riješeno, dalje | `desno\|walkDone\|Riješeno, dalje\|\|\|.body › .rpwalk › .row` | U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 1 otvoren komentar, pr…», «Komentar 1 ›», «1 za popraviti»; uklonjeno «Mentor čeka doradu do 24. 11 |
| Preskoči | `desno\|walkSkip\|Preskoči\|\|\|.body › .rpwalk › .row` | U desni panel: dodano «Komentar 2 od 2», «#1», «16. 11. 2026., 18:20», «redovito zajedničko čitanje proširuje rječnik djeteta» i još 1; uklonjeno «Komentar 1 od |
| Povijest rundi | `desno\|c2Rounds\|Povijest rundi\|\|\|.row › .c2more › .c2morel` | Otvara se dijalog «Povijest rundi»; gumbi: «! #1 Dodajte uz ovu tvrdnju stranicu u navodu i razradite j…», «! #2 Kraće i izravnije. otvoreno», «Dnevnik», «Zatvo |
| Ispis za konzultacije | `desno\|c2Print\|Ispis za konzultacije\|\|\|.row › .c2more › .c2morel` | Otvara se dijalog «Ispis za konzultacije»; gumbi: «Kopiraj», «Ispiši», «Zatvori». U desni panel: uklonjeno «Povijest rundi», «Ispis za konzultacije», «Što sam p |
| Što sam promijenio/la | `desno\|diff\|Što sam promijenio/la\|\|\|.row › .c2more › .c2morel` | Otvara se dijalog «Promjene od runde 1»; gumbi: «Zatvori». U desni panel: uklonjeno «Povijest rundi», «Ispis za konzultacije», «Što sam promijenio/la», «Dnevnik |
| Dnevnik | `desno\|log\|Dnevnik\|\|\|.row › .c2more › .c2morel` | Otvara se dijalog «Dnevnik dorade»; gumbi: «Zatvori». U desni panel: uklonjeno «Povijest rundi», «Ispis za konzultacije», «Što sam promijenio/la», «Dnevnik». Po |
| Riješi redom (1) | `desno\|walkStart\|Riješi redom (1)\|\|\|.body` | U desni panel: dodano «Komentar 1 od 1», «Završi», «Što ste promijenili (ide mentoru uz doradu)», «Riješeno, dalje» i još 2; uklonjeno «čeka doradu», «runda 1 · |
| opisuje se kao | `desno\|cmFocus\|opisuje se kao\|\|\|.body › .card` | U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Pomiče prikaz (scroll glavno: 2041→2047) |
| Otvori ponovno | `desno\|cmResolve\|Otvori ponovno\|\|\|.body › .card › .row` | U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Komentar 2 ›», «2 za popraviti»; uklonjeno «Mentor čeka doradu do 24. 11 |

### izbornik (151)

| Element | Ključ | Što radi u prototipu |
|---|---|---|
| Boja #fba7a7 | `izbornik\|rHl\|\|Boja #fba7a7\|#fba7a7\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #fbcea7 | `izbornik\|rHl\|\|Boja #fbcea7\|#fbcea7\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Autor A (2019b) Naslov knjige | `izbornik\|citeIns\|Autor A (2019b) Naslov knjige\|\|\|` | Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+17 znakov |
| Autor B (2021) Naslov članka | `izbornik\|citeIns\|Autor B (2021) Naslov članka\|\|\|` | Zatvara se izbornik. Tekst u listu se mijenja (+16 znakova): dodano «(Autor B, 2021) Čitanje naglas i razvoj rječnika u prvim ra…»; uklonjeno «Čitanje naglas i  |
| Boja #fbeaa7 | `izbornik\|rHl\|\|Boja #fbeaa7\|#fbeaa7\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Autor C (2017) Jezični razvoj u školi | `izbornik\|citeIns\|Autor C (2017) Jezični razvoj u školi\|\|\|` | Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+16 znakov |
| Boja #d1fba7 | `izbornik\|rHl\|\|Boja #d1fba7\|#d1fba7\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Navod @ | `izbornik\|cite\|Navod @\|\|\|` | U glavnom dijelu (izvan teksta): dodano «1». Element nestaje nakon klika |
| Autor A (2019a) Čitanje naglas u razrednoj | `izbornik\|citeIns\|Autor A (2019a) Čitanje naglas u razrednoj\|\|\|` | Zatvara se izbornik. Tekst u listu se mijenja (+17 znakova): dodano «(Autor A, 2019a) Čitanje naglas i razvoj rječnika u prvim r…»; uklonjeno «Čitanje naglas i  |
| Novi izvor dodaj i odmah citiraj | `izbornik\|quick\|Novi izvor dodaj i odmah citiraj\|\|\|` | Otvara se dijalog «Brzi izvor»; polja: «DOI, ISBN ili naslov», «Vrsta», «Autor u navodu», «Autori u literaturi» i još 4; gumbi: «Dohvati podatke», «Skeniraj crt |
| Boja #a7fbd1 | `izbornik\|rHl\|\|Boja #a7fbd1\|#a7fbd1\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| MZO (2023) Kurikulum nastavnoga predm | `izbornik\|citeIns\|MZO (2023) Kurikulum nastavnoga predm\|\|\|` | Zatvara se izbornik. Tekst u listu se mijenja (+12 znakova): dodano «(MZO, 2023) Čitanje naglas i razvoj rječnika u prvim razred…»; uklonjeno «Čitanje naglas i  |
| Tablica s brojem i izvorom | `izbornik\|insPrikaz\|Tablica s brojem i izvorom\|\|\|` | Zatvara se izbornik. U lijevi panel: dodano «5 za riješiti · 2 označavate sami · 0 u redu», «Tablica ili slika 1 ›», «Prikazi i fusnote (1)»; uklonjeno «4 za ri |
| Dodaj novi izvor… | `izbornik\|quick\|Dodaj novi izvor…\|\|\|` | Otvara se dijalog «Brzi izvor»; polja: «DOI, ISBN ili naslov», «Vrsta», «Autor u navodu», «Autori u literaturi» i još 4; gumbi: «Dohvati podatke», «Skeniraj crt |
| Boja #a7f4fb | `izbornik\|rHl\|\|Boja #a7f4fb\|#a7f4fb\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Slika s brojem, naslovom i izvorom | `izbornik\|insPrikaz\|Slika s brojem, naslovom i izvorom\|\|\|` | Zatvara se izbornik. U lijevi panel: dodano «5 za riješiti · 2 označavate sami · 0 u redu», «Tablica ili slika 1 ›», «Prikazi i fusnote (1)»; uklonjeno «4 za ri |
| 2 mjesta za provjeru idi na sljedeće | `izbornik\|cntHole\|2 mjesta za provjeru idi na sljedeće\|\|\|` | Zatvara se izbornik. U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (1)», «OSTALI IZVORI (4)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad |
| Odloži označeni tekst | `izbornik\|stash\|Odloži označeni tekst\|\|\|` | Zatvara se izbornik. U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «Odloženo (2)», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», |
| Boja #a7cafb | `izbornik\|rHl\|\|Boja #a7cafb\|#a7cafb\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Fusnota objašnjenje na dnu | `izbornik\|insFn\|Fusnota objašnjenje na dnu\|\|\|` | Otvara se dijalog «Fusnota»; polja: «Tekst fusnote (samo objašnjenje, bez citiranja)»; gumbi: «Odustani», «Umetni». Zatvara se izbornik. Oblikovanje/oznake u li |
| 2 otvorena komentara 2 mora se popraviti | `izbornik\|cntCmt\|2 otvorena komentara 2 mora se popraviti\|\|\|` | Zatvara se izbornik. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Element nestaje nakon klika. Pomiče  |
| Rečenica gore Alt+↑ | `izbornik\|sentUp\|Rečenica gore Alt+↑\|\|\|` | Zatvara se izbornik. Obavijest: «Rečenica je već prva u odlomku.». Element nestaje nakon klika |
| Unakrsna referenca poglavlje, tablica, slika | `izbornik\|insXref\|Unakrsna referenca poglavlje, tablica, slika\|\|\|` | Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika |
| Boja #caa7fb | `izbornik\|rHl\|\|Boja #caa7fb\|#caa7fb\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| 1 navod bez izvora idi na sljedeći | `izbornik\|cntSrc\|1 navod bez izvora idi na sljedeći\|\|\|` | Zatvara se izbornik. U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan |
| Rečenica dolje Alt+↓ | `izbornik\|sentDown\|Rečenica dolje Alt+↓\|\|\|` | Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen», «označeno: 32 riječi». Tekst u listu |
| Za provjeru oznaka [?], vratite se poslije | `izbornik\|tbHole\|Za provjeru oznaka [?], vratite se poslije\|\|\|` | Zatvara se izbornik. U lijevi panel: dodano «[?] Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razred |
| Boja #fba7ed | `izbornik\|rHl\|\|Boja #fba7ed\|#fba7ed\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Fraza /fraza | `izbornik\|phrases\|Fraza /fraza\|\|\|` | Otvara se dijalog «Fraze»; gumbi: «Uvod i cilj», «Pregled literature», «Argument», «Ograda» i još 8. Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaj |
| Označeno u blok-citat uvučeno, bez navodnika | `izbornik\|toQuote\|Označeno u blok-citat uvučeno, bez navodnika\|\|\|` | Zatvara se izbornik. U alatna traka: dodano «Blok-citat ▾», «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen», «označeno: 32 riječi |
| Boja #f56666 | `izbornik\|rHl\|\|Boja #f56666\|#f56666\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Inačica odlomka dodaj još jednu | `izbornik\|insVar\|Inačica odlomka dodaj još jednu\|\|\|` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Postavite kursor u odlomak s tekstom.». Element nestaje nakon klika |
| Blok-citat u odlomak vraća navodnike | `izbornik\|fromQuote\|Blok-citat u odlomak vraća navodnike\|\|\|` | Zatvara se izbornik. Obavijest: «Postavite kursor u blok-citat.». Element nestaje nakon klika |
| Posebni znak „ ” … ° × | `izbornik\|menu-chars\|Posebni znak „ ” … ° ×\|\|\|` | U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Element nestaje nakon klika |
| Boja #f5a966 | `izbornik\|rHl\|\|Boja #f5a966\|#f5a966\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Pomoć u tekstu koliko upozorenja želite | `izbornik\|help\|Pomoć u tekstu koliko upozorenja želite\|\|\|` | Otvara se dijalog «Što Ductura podcrtava dok pišete»; polja: «Porijeklo teksta Zalijepljeni tekst dok ga ne parafrazirate…», «Tvrdnje bez izvora Rečenice o istr |
| Prijelom stranice novi list u Wordu | `izbornik\|m2Pb\|Prijelom stranice novi list u Wordu\|\|\|` | Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+24 znakov |
| Boja #f5d866 | `izbornik\|rHl\|\|Boja #f5d866\|#f5d866\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Oblik rečenica duljine u odlomku | `izbornik\|bars\|Oblik rečenica duljine u odlomku\|\|\|` | Element nestaje nakon klika |
| Bijeli ✓ | `izbornik\|setView=light\|Bijeli ✓\|\|\|` | Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenj |
| Popis kratica slaže se sam | `izbornik\|m2Abbr\|Popis kratica slaže se sam\|\|\|` | Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenj |
| Poruka sebi za sljedeći put | `izbornik\|noteSelf\|Poruka sebi za sljedeći put\|\|\|` | Otvara se dijalog «Poruka sebi»; polja: «Poruka», «npr. sutra: dovrši primjer u 2.2»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Oblikovanje/oznake u lis |
| Boja #adf566 | `izbornik\|rHl\|\|Boja #adf566\|#adf566\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Tamni | `izbornik\|setView=dark\|Tamni\|\|\|` | Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenj |
| Poveznica na označeni tekst | `izbornik\|acLink\|Poveznica na označeni tekst\|\|\|` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji postaje poveznica.». Element nestaje nakon klika |
| Sljedeća promjena od zadnjeg slanja | `izbornik\|tbChNext\|Sljedeća promjena od zadnjeg slanja\|\|\|` | Zatvara se izbornik. Obavijest: «Od zadnjeg slanja ništa niste mijenjali.». Element nestaje nakon klika |
| Tamna ✓ | `izbornik\|setView=dark\|Tamna ✓\|\|\|` | Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenj |
| Dijelovi rada izjava, zahvala, životopis, kazalo | `izbornik\|acParts\|Dijelovi rada izjava, zahvala, životopis, kazalo\|\|\|` | Otvara se dijalog «Dijelovi rada»; polja: «Izjava o izvornosti», «Zahvala», «Popis kratica slaže se sam iz teksta», «Rimski brojevi na uvodnim stranicama i, ii, |
| Boja #66f5ad | `izbornik\|rHl\|\|Boja #66f5ad\|#66f5ad\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Svijetla | `izbornik\|setView=light\|Svijetla\|\|\|` | Zatvara se izbornik. Mijenja se tema/klase stranice (\|\|light). Element nestaje nakon klika |
| Boja #66e9f5 | `izbornik\|rHl\|\|Boja #66e9f5\|#66e9f5\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #66a1f5 | `izbornik\|rHl\|\|Boja #66a1f5\|#66a1f5\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Veći tekst 100 % | `izbornik\|menu-zoom\|Veći tekst 100 %\|\|\|` | Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenj |
| Sadržaj na listu ✓ | `izbornik\|tocToggle\|Sadržaj na listu ✓\|\|\|` | Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenj |
| Boja #a166f5 | `izbornik\|rHl\|\|Boja #a166f5\|#a166f5\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Struktura rada Ctrl+\ | `izbornik\|railToggle\|Struktura rada Ctrl+\\|\|\|` | Zatvara se izbornik. U lijevi panel: uklonjeno «Popis», «Prilagodi panel», «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …» i jo |
| Boja #f566dd | `izbornik\|rHl\|\|Boja #f566dd\|#f566dd\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Način fokusa Ctrl+. | `izbornik\|tbFocus\|Način fokusa Ctrl+.\|\|\|` | Zatvara se izbornik. U lijevi panel: uklonjeno «Popis», «Prilagodi panel», «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …» i jo |
| Boja #e83030 | `izbornik\|rHl\|\|Boja #e83030\|#e83030\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Čisti tekst Ctrl+Alt+H | `izbornik\|t2Clean\|Čisti tekst Ctrl+Alt+H\|\|\|` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Savjeti su skriveni. Obvezno i komentari mentora ostaju. Ct…». Element ne |
| Boja #e88630 | `izbornik\|rHl\|\|Boja #e88630\|#e88630\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Pregled ispisa A4 po FPZG-u | `izbornik\|print\|Pregled ispisa A4 po FPZG-u\|\|\|` | Otvara se dijalog «Pregled ispisa»; gumbi: «često», «se», «opisuje», «kao» i još 15. Zatvara se izbornik |
| Rub lista s oznakama ✓ | `izbornik\|t2Gut\|Rub lista s oznakama ✓\|\|\|` | Zatvara se izbornik. Element nestaje nakon klika |
| Boja #e8c330 | `izbornik\|rHl\|\|Boja #e8c330\|#e8c330\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Kopiraj tekst rada | `izbornik\|copy\|Kopiraj tekst rada\|\|\|` | Obavijest: «Tekst rada je kopiran.» |
| Boja #8ce830 | `izbornik\|rHl\|\|Boja #8ce830\|#8ce830\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Pravopis učitava se | `izbornik\|spToggle\|Pravopis učitava se\|\|\|` | Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Obavijest: «Pravopis je isključen.». |
| LaTeX (.tex) za odsjeke koji ga traže | `izbornik\|stTex\|LaTeX (.tex) za odsjeke koji ga traže\|\|\|` | Zatvara se izbornik. U glavnom dijelu (izvan teksta): dodano «1». Obavijest: «Preuzimanje radi u objavljenom artefaktu. Zapis je složen (…». Element nestaje nak |
| Dodaci editora formule, kod | `izbornik\|rMods\|Dodaci editora formule, kod\|\|\|` | Otvara se dijalog «Dodaci editora»; gumbi: «Isključeno», «FPZG (autor, godina)», «APA», «Chicago» i još 4. Zatvara se izbornik. Oblikovanje/oznake u listu se mi |
| Boja #30e88c | `izbornik\|rHl\|\|Boja #30e88c\|#30e88c\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| List podijeljen na stranice ✓ | `izbornik\|pgToggle\|List podijeljen na stranice ✓\|\|\|` | Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenj |
| Boja #30d9e8 | `izbornik\|rHl\|\|Boja #30d9e8\|#30d9e8\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Oblik stranice po pravilima fakulteta | `izbornik\|pgInfo\|Oblik stranice po pravilima fakulteta\|\|\|` | Otvara se dijalog «Oblik stranice»; gumbi: «Zatvori». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| Boja #307de8 | `izbornik\|rHl\|\|Boja #307de8\|#307de8\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Tipografija dok tipkam ✓ „ ” – … | `izbornik\|acTypo\|Tipografija dok tipkam ✓ „ ” – …\|\|\|` | Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenj |
| Boja #7d30e8 | `izbornik\|rHl\|\|Boja #7d30e8\|#7d30e8\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #e830c9 | `izbornik\|rHl\|\|Boja #e830c9\|#e830c9\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #b62020 | `izbornik\|rHl\|\|Boja #b62020\|#b62020\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Prvi koraci kratak uvod | `izbornik\|tbOnb\|Prvi koraci kratak uvod\|\|\|` | Otvara se dijalog «Prvi koraci · 1 od 3»; gumbi: «Preskoči», «Dalje». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| Boja #b66620 | `izbornik\|rHl\|\|Boja #b66620\|#b66620\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #b69820 | `izbornik\|rHl\|\|Boja #b69820\|#b69820\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #6bb620 | `izbornik\|rHl\|\|Boja #6bb620\|#6bb620\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #20b66b | `izbornik\|rHl\|\|Boja #20b66b\|#20b66b\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #20aab6 | `izbornik\|rHl\|\|Boja #20aab6\|#20aab6\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #205fb6 | `izbornik\|rHl\|\|Boja #205fb6\|#205fb6\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #5f20b6 | `izbornik\|rHl\|\|Boja #5f20b6\|#5f20b6\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #b6209d | `izbornik\|rHl\|\|Boja #b6209d\|#b6209d\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #7a1f1f | `izbornik\|rHl\|\|Boja #7a1f1f\|#7a1f1f\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #7a491f | `izbornik\|rHl\|\|Boja #7a491f\|#7a491f\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #7a681f | `izbornik\|rHl\|\|Boja #7a681f\|#7a681f\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #4d7a1f | `izbornik\|rHl\|\|Boja #4d7a1f\|#4d7a1f\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #1f7a4d | `izbornik\|rHl\|\|Boja #1f7a4d\|#1f7a4d\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #1f737a | `izbornik\|rHl\|\|Boja #1f737a\|#1f737a\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #1f457a | `izbornik\|rHl\|\|Boja #1f457a\|#1f457a\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #451f7a | `izbornik\|rHl\|\|Boja #451f7a\|#451f7a\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #7a1f6b | `izbornik\|rHl\|\|Boja #7a1f6b\|#7a1f6b\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #ffffff | `izbornik\|rHl\|\|Boja #ffffff\|#ffffff\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #e6e6e6 | `izbornik\|rHl\|\|Boja #e6e6e6\|#e6e6e6\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #bfbfbf | `izbornik\|rHl\|\|Boja #bfbfbf\|#bfbfbf\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #8c8c8c | `izbornik\|rHl\|\|Boja #8c8c8c\|#8c8c8c\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #595959 | `izbornik\|rHl\|\|Boja #595959\|#595959\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| Boja #262626 | `izbornik\|rHl\|\|Boja #262626\|#262626\|.swg` | Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| skica | `izbornik\|statusSet=0\|skica\|\|\|.pad › .seg` | bez vidljive promjene |
| Druga boja… bilo koja | `izbornik\|pgPick\|Druga boja… bilo koja\|\|\|` | Zatvara se izbornik. Element nestaje nakon klika |
| u radu | `izbornik\|statusSet=1\|u radu\|\|\|.pad › .seg` | Stanje elementa: aria-pressed false → true |
| Ukloni marker | `izbornik\|rHl\|Ukloni marker\|\|\|` | Zatvara se izbornik. Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika |
| + cilj riječi | `izbornik\|hTarget\|+ cilj riječi\|\|\|.pad › .row` | Otvara se dijalog «Cilj poglavlja»; polja: «Broj riječi (prazno uklanja cilj)»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Mijenja se odabir u padajućem  |
| + rok | `izbornik\|hDue\|+ rok\|\|\|.pad › .row` | Otvara se dijalog «Rok poglavlja»; polja: «Vaš rok za ovo poglavlje (prazno uklanja rok)», «npr. 22. 11.»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Mij |
| Uloga poglavlja Uvod Teorijski okvir Metodologija Empirijsko poglavlje | `izbornik\|select\|Uloga poglavlja Uvod Teorijski okvir Metodologija Empirijsko poglavlje\|\|\|.pad › .rinfo › .arole` | [Teorijski okvir] Mijenja se odabir u padajućem popisu (blockStyle=p,=teorija) \| [Metodologija] Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja s |
| Izvori u poglavlju (1) | `izbornik\|summary\|Izvori u poglavlju (1)\|\|\|.pad › .rinfo › .rec` | bez vidljive promjene |
| Spusti razinu (podnaslov) | `izbornik\|hLevel\|Spusti razinu (podnaslov)\|\|\|` | Zatvara se izbornik. U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «0.1.», «1.1.»; uklonjeno «Mentor čeka doradu do 24. |
| Svrha poglavlja | `izbornik\|hPurpose\|Svrha poglavlja\|\|\|` | Otvara se dijalog «Svrha poglavlja»; polja: «Što ovo poglavlje radi u argumentu?»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Mijenja se odabir u padajuć |
| Bilješka uz poglavlje | `izbornik\|hNote\|Bilješka uz poglavlje\|\|\|` | Otvara se dijalog «Bilješka uz poglavlje»; polja: «Što ovdje još treba…»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Mijenja se odabir u padajućem popisu |
| Izađi iz popisa | `izbornik\|list\|Izađi iz popisa\|\|\|` | U alatna traka: dodano «Sprema se…»; uklonjeno «Popis ▾», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst |
| 2. Teorijski okvir | `izbornik\|xrefIns\|2. Teorijski okvir\|\|\|` | Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+12 znakov |
| 2.1. Rječnik i fonološka svjesnost | `izbornik\|xrefIns\|2.1. Rječnik i fonološka svjesnost\|\|\|` | Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+14 znakov |
| 3. Analiza | `izbornik\|xrefIns\|3. Analiza\|\|\|` | Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+12 znakov |
| 4. Zaključak | `izbornik\|xrefIns\|4. Zaključak\|\|\|` | Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+12 znakov |
| „ | `izbornik\|tbCh\|„\|navodnik, otvara\|navodnik, otvara\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «„Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| ” | `izbornik\|tbCh\|”\|navodnik, zatvara\|navodnik, zatvara\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «”Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| ‚ | `izbornik\|tbCh\|‚\|polunavodnik, otvara\|polunavodnik, otvara\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «‚Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| ’ | `izbornik\|tbCh\|’\|polunavodnik, zatvara\|polunavodnik, zatvara\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «’Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| » | `izbornik\|tbCh\|»\|navodnik\|navodnik\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «»Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| « | `izbornik\|tbCh\|«\|navodnik\|navodnik\|.chg` | Zatvara se izbornik. U lijevi panel: dodano ««Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| – | `izbornik\|tbCh\|–\|crtica za raspon, npr. 1990–1995\|crtica za raspon, npr. 1990–1995\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «–Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| … | `izbornik\|tbCh\|…\|tri točke\|tri točke\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «…Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| ° | `izbornik\|tbCh\|°\|stupanj\|stupanj\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «°Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| × | `izbornik\|tbCh\|×\|puta\|puta\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «×Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| ± | `izbornik\|tbCh\|±\|plus minus\|plus minus\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «±Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| ≤ | `izbornik\|tbCh\|≤\|manje ili jednako\|manje ili jednako\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «≤Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| ≥ | `izbornik\|tbCh\|≥\|veće ili jednako\|veće ili jednako\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «≥Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| ≠ | `izbornik\|tbCh\|≠\|različito\|različito\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «≠Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| ≈ | `izbornik\|tbCh\|≈\|približno\|približno\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «≈Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| § | `izbornik\|tbCh\|§\|paragraf\|paragraf\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «§Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| € | `izbornik\|tbCh\|€\|euro\|euro\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «€Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| ‰ | `izbornik\|tbCh\|‰\|promil\|promil\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «‰Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| † | `izbornik\|tbCh\|†\|preminuo\|preminuo\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «†Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| µ | `izbornik\|tbCh\|µ\|mikro\|mikro\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «µČitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| α | `izbornik\|tbCh\|α\|alfa\|alfa\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «αČitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| β | `izbornik\|tbCh\|β\|beta\|beta\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «βČitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| χ | `izbornik\|tbCh\|χ\|hi\|hi\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «χČitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| ² | `izbornik\|tbCh\|²\|na kvadrat\|na kvadrat\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «²Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| ³ | `izbornik\|tbCh\|³\|na treću\|na treću\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «³Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| ½ | `izbornik\|tbCh\|½\|polovina\|polovina\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «½Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| → | `izbornik\|tbCh\|→\|strelica\|strelica\|.chg` | Zatvara se izbornik. U lijevi panel: dodano «→Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima |
| ⎵ | `izbornik\|tbCh\|⎵\|razmak koji se ne lomi\|razmak koji se ne lomi\|.chg` | Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova |
| Poglavlje ✓ | `izbornik\|tbLevel=2\|Poglavlje ✓\|\|\|` | Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenj |
| Potpoglavlje | `izbornik\|tbLevel=3\|Potpoglavlje\|\|\|` | Zatvara se izbornik. U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «0.1.», «1.1.»; uklonjeno «Mentor čeka doradu do 24. |
| Premjesti gore Alt+Shift+↑ | `izbornik\|tbMove\|Premjesti gore Alt+Shift+↑\|\|\|` | Zatvara se izbornik. Obavijest: «Poglavlje je već prvo.». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 1993→2011) |
| Premjesti dolje Alt+Shift+↓ | `izbornik\|tbMove\|Premjesti dolje Alt+Shift+↓\|\|\|` | Zatvara se izbornik. U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «1.1.»; uklonjeno «Mentor čeka doradu do 24. 11. 202 |
| Uputi na ovaj naslov unakrsna referenca | `izbornik\|tbXrefHere\|Uputi na ovaj naslov unakrsna referenca\|\|\|` | Zatvara se izbornik. U glavnom dijelu (izvan teksta): dodano «1». Obavijest: «Postavite kursor na mjesto upućivanja pa odaberite Umetni, …». Element nestaje nak |

### dijalog (115)

| Element | Ključ | Što radi u prototipu |
|---|---|---|
| Popis Sva poglavlja i potpoglavlja u jednom popisu; opcije poglavlja n | `dijalog\|rcSet=a\|Popis Sva poglavlja i potpoglavlja u jednom popisu; opcije poglavlja n\|\|\|.dialog` | bez vidljive promjene |
| Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is | `dijalog\|rcSet=b\|Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is\|\|\|.dialog` | U lijevi panel: dodano «Kartice», «Struktura», «Zahtjevi», «Prikazi» i još 33; uklonjeno «Popis», «⋯», «⋯», «⋯» i još 11. Mijenja se odabir u padajućem popisu ( |
| Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p | `dijalog\|rcSet=c\|Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p\|\|\|.dialog` | U lijevi panel: dodano «Dvije razine», «skica», «›», «skica · 1 potpoglavlje» i još 11; uklonjeno «Popis», «Sklopi sve», «⋯», «▾» i još 14. Stanje elementa: ari |
| Isti raspored | `dijalog\|rcSet=same\|Isti raspored\|\|\|.dialog › .seg` | U glavnom dijelu (izvan teksta): dodano «1». Stanje elementa: aria-pressed false → true |
| Kartice Kartice u jednom redu: Izvori, Komentari, Pregled, Mentor i pr | `dijalog\|rpSet=a\|Kartice Kartice u jednom redu: Izvori, Komentari, Pregled, Mentor i pr\|\|\|.dialog` | bez vidljive promjene |
| Uz tekst Bez kartica. Panel prati poglavlje u kojem pišete; ostalo se  | `dijalog\|rpSet=b\|Uz tekst Bez kartica. Panel prati poglavlje u kojem pišete; ostalo se \|\|\|.dialog` | U desni panel: dodano «Uz tekst», «Kursor nije u poglavlju», «Dorada do 24. 11. 2026.», «›» i još 25; uklonjeno «Komentari2», «Mentor», «+ Izvor», «Uvezi» i još |
| Ikone uz rub Uska traka s ikonama. Panel se otvori na klik i zatvori k | `dijalog\|rpSet=c\|Ikone uz rub Uska traka s ikonama. Panel se otvori na klik i zatvori k\|\|\|.dialog` | U desni panel: dodano «Komentari», «2», «Izvori»; uklonjeno «Komentari2», «Započni sesiju pisanja», «cilj za danas». Stanje elementa: aria-pressed false → true |
| Isti raspored | `dijalog\|rpSet=same\|Isti raspored\|\|\|.dialog › .seg` | Stanje elementa: aria-pressed false → true |
| Skeniraj crtični kod | `dijalog\|s2Scan\|Skeniraj crtični kod\|\|\|.dialog › .row` | U dijalogu: dodano «Ovaj preglednik ne čita crtične kodove. Upišite ISBN s pole…». Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| Samo u Literaturu | `dijalog\|quickAdd\|Samo u Literaturu\|\|\|.dialog › .foot` | Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Upišite barem autora i godinu.» |
| Dodaj i citiraj | `dijalog\|quickAdd\|Dodaj i citiraj\|\|\|.dialog › .foot` | Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Upišite barem autora i godinu.» |
| ! Poglavlje 1 …čitanja u nastavi treba još provjeriti [provjeri] | `dijalog\|jumpClose\|! Poglavlje 1 …čitanja u nastavi treba još provjeriti [provjeri]\|\|\|.dialog` | Zatvara se dijalog. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 2161→2187) |
| ! Poglavlje 4 …pomaže, ali se razlikuju u procjeni koliko [izvor] | `dijalog\|jumpClose\|! Poglavlje 4 …pomaže, ali se razlikuju u procjeni koliko [izvor]\|\|\|.dialog` | Zatvara se dijalog. U desni panel: dodano «4. Zaključak», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI |
| Rad je podijeljen na … dijela. | `dijalog\|phrIns\|Rad je podijeljen na … dijela.\|\|\|.dialog` | Zatvara se dijalog. U lijevi panel: dodano «Rad je podijeljen na … dijela.Čitanje naglas i razvoj rječn…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim r |
| Spremi točku | `dijalog\|pointSave\|Spremi točku\|\|\|.dialog` | U dijalogu: dodano «Naziv nove točke», «Odustani», «Spremi»; uklonjeno «Povijest rada», «Spremljene točke. Točka nastaje sama pri predaji etape, sla…», «Prva pr |
| Usporedi sa sadašnjim | `dijalog\|pointCmp\|Usporedi sa sadašnjim\|\|\|.dialog › .fx` | U dijalogu: dodano «Usporedba s točkom „Prva predaja na pregled, runda 1”», «Brisano je precrtano, dodano je označeno.», «Nema promjena od zadnje predaje na pre |
| Vrati | `dijalog\|pointBack\|Vrati\|\|\|.dialog › .fx` | U dijalogu: dodano «Potvrdi vraćanje»; uklonjeno «Vrati». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika |
| [?] | `dijalog\|span\|[?]\|\|\|.dialog › .fx › .t2s` | bez vidljive promjene |
| često | `dijalog\|span\|često\|\|\|.dialog › .a4 › .a4p` | Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| (Autor, 2020) | `dijalog\|span\|(Autor, 2020)\|\|\|.dialog › .fx › .t2s` | bez vidljive promjene |
| Isključeno | `dijalog\|rModTog\|Isključeno\|\|\|.dialog › .fx` | U dijalogu: dodano «Matematički izrazi s brojem, upisani u LaTeX-u · Vaš izbor», «Uključeno»; uklonjeno «Matematički izrazi s brojem, upisani u LaTeX-u · profil |
| označeni tekst | `dijalog\|span\|označeni tekst\|\|\|.dialog › .fx › .t2s` | bez vidljive promjene |
| se | `dijalog\|span\|se\|\|\|.dialog › .a4 › .a4p` | Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| Isključeno | `dijalog\|rModTog\|Isključeno\|\|\|.dialog › .fx#2` | U dijalogu: dodano «Blok programskog koda u pismu jednake širine · Vaš izbor», «Uključeno»; uklonjeno «Blok programskog koda u pismu jednake širine · profil ga  |
| (Autor, 2020) | `dijalog\|span\|(Autor, 2020)\|\|\|.dialog › .fx › .t2s#2` | bez vidljive promjene |
| opisuje | `dijalog\|span\|opisuje\|\|\|.dialog › .a4 › .a4p` | Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| Isključeno | `dijalog\|rModTog\|Isključeno\|\|\|.dialog › .fx#3` | U dijalogu: dodano «Kemijski izrazi i jednadžbe, upisani kao \ce{H2SO4} · Vaš i…», «Uključeno»; uklonjeno «Kemijski izrazi i jednadžbe, upisani kao \ce{H2SO4} · |
| pogrješka | `dijalog\|span\|pogrješka\|\|\|.dialog › .fx › .t2s` | bez vidljive promjene |
| kao | `dijalog\|span\|kao\|\|\|.dialog › .a4 › .a4p` | Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| FPZG (autor, godina) | `dijalog\|m2Cite=fpzg\|FPZG (autor, godina)\|\|\|.dialog › .row` | U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen» |
| zalijepljeni tekst | `dijalog\|span\|zalijepljeni tekst\|\|\|.dialog › .fx › .t2s` | bez vidljive promjene |
| (Autor C, 2017: 7) | `dijalog\|span\|(Autor C, 2017: 7)\|\|\|.dialog › .a4 › .a4p` | Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| APA | `dijalog\|m2Cite=apa\|APA\|\|\|.dialog › .row` | U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+5 znakova): dodano «Rječnik se |
| tekst iz pomoćnika | `dijalog\|span\|tekst iz pomoćnika\|\|\|.dialog › .fx › .t2s` | bez vidljive promjene |
| Chicago | `dijalog\|m2Cite=chicago\|Chicago\|\|\|.dialog › .row` | U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (-3 znakova): dodano «Rječnik se |
| [ | `dijalog\|span\|[\|\|\|.dialog › .a4 › .a4p` | Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| IEEE [1] | `dijalog\|m2Cite=ieee\|IEEE [1]\|\|\|.dialog › .row` | U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (-28 znakova): dodano «Rječnik s |
| provjeri | `dijalog\|span\|provjeri\|\|\|.dialog › .a4 › .a4p` | Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| Vancouver [1] | `dijalog\|m2Cite=vancouver\|Vancouver [1]\|\|\|.dialog › .row` | U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (-28 znakova): dodano «Rječnik s |
| ] | `dijalog\|span\|]\|\|\|.dialog › .a4 › .a4p` | Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| U fusnotama (pravo) | `dijalog\|m2Cite=fusnote\|U fusnotama (pravo)\|\|\|.dialog › .row` | U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| redovito | `dijalog\|span\|redovito\|\|\|.dialog › .a4 › .a4p` | Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| Preskoči | `dijalog\|onbEnd\|Preskoči\|\|\|.dialog › .foot` | Zatvara se dijalog. Element nestaje nakon klika |
| zajedničko | `dijalog\|span\|zajedničko\|\|\|.dialog › .a4 › .a4p` | Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| Riječi | `dijalog\|tbLook=w\|Riječi\|\|\|.dialog › .row` | U alatna traka: dodano «Poništi», «Podebljano», «Kurziv», «Marker▾» i još 11; uklonjeno «B», «I», «▾», «1» i još 13 |
| čitanje | `dijalog\|span\|čitanje\|\|\|.dialog › .a4 › .a4p` | Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| ← | `dijalog\|tbOrd\|←\|Pomakni ulijevo\|Pomakni ulijevo\|.dialog › .fx` | bez vidljive promjene |
| proširuje | `dijalog\|span\|proširuje\|\|\|.dialog › .a4 › .a4p` | Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| → | `dijalog\|tbOrd\|→\|Pomakni udesno\|Pomakni udesno\|.dialog › .fx` | bez vidljive promjene |
| rječnik | `dijalog\|span\|rječnik\|\|\|.dialog › .a4 › .a4p` | Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| Na traci | `dijalog\|tbTog\|Na traci\|\|\|.dialog › .fx` | U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾». U glavnom dijelu (izvan teksta): dodano «1» |
| ← | `dijalog\|tbOrd\|←\|Pomakni ulijevo\|Pomakni ulijevo\|.dialog › .fx#2` | bez vidljive promjene |
| djeteta | `dijalog\|span\|djeteta\|\|\|.dialog › .a4 › .a4p` | Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| → | `dijalog\|tbOrd\|→\|Pomakni udesno\|Pomakni udesno\|.dialog › .fx#2` | bez vidljive promjene |
| (Autor A, 2019b) | `dijalog\|span\|(Autor A, 2019b)\|\|\|.dialog › .a4 › .a4p` | Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| Na traci | `dijalog\|tbTog\|Na traci\|\|\|.dialog › .fx#2` | U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾» |
| (Autor B, 2021) | `dijalog\|span\|(Autor B, 2021)\|\|\|.dialog › .a4 › .a4p` | Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| ← | `dijalog\|tbOrd\|←\|Pomakni ulijevo\|Pomakni ulijevo\|.dialog › .fx#3` | bez vidljive promjene |
| (MZO, 2023) | `dijalog\|span\|(MZO, 2023)\|\|\|.dialog › .a4 › .a4p` | Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| → | `dijalog\|tbOrd\|→\|Pomakni udesno\|Pomakni udesno\|.dialog › .fx#3` | bez vidljive promjene |
| [ | `dijalog\|span\|[\|\|\|.dialog › .a4 › .a4p#2` | Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| Na traci | `dijalog\|tbTog\|Na traci\|\|\|.dialog › .fx#3` | U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «B» |
| izvor | `dijalog\|span\|izvor\|\|\|.dialog › .a4 › .a4p` | Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| ← | `dijalog\|tbOrd\|←\|Pomakni ulijevo\|Pomakni ulijevo\|.dialog › .fx#4` | bez vidljive promjene |
| ] | `dijalog\|span\|]\|\|\|.dialog › .a4 › .a4p#2` | Oblikovanje/oznake u listu se mijenjaju (tekst isti) |
| → | `dijalog\|tbOrd\|→\|Pomakni udesno\|Pomakni udesno\|.dialog › .fx#4` | bez vidljive promjene |
| Na traci | `dijalog\|tbTog\|Na traci\|\|\|.dialog › .fx#4` | U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «I» |
| ← | `dijalog\|tbOrd\|←\|Pomakni ulijevo\|Pomakni ulijevo\|.dialog › .fx#5` | bez vidljive promjene |
| → | `dijalog\|tbOrd\|→\|Pomakni udesno\|Pomakni udesno\|.dialog › .fx#5` | bez vidljive promjene |
| Na traci | `dijalog\|tbTog\|Na traci\|\|\|.dialog › .fx#5` | U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci» |
| ← | `dijalog\|tbOrd\|←\|Pomakni ulijevo\|Pomakni ulijevo\|.dialog › .fx#6` | bez vidljive promjene |
| → | `dijalog\|tbOrd\|→\|Pomakni udesno\|Pomakni udesno\|.dialog › .fx#6` | bez vidljive promjene |
| Na traci | `dijalog\|tbTog\|Na traci\|\|\|.dialog › .fx#6` | U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾» |
| ← | `dijalog\|tbOrd\|←\|Pomakni ulijevo\|Pomakni ulijevo\|.dialog › .fx#7` | bez vidljive promjene |
| → | `dijalog\|tbOrd\|→\|Pomakni udesno\|Pomakni udesno\|.dialog › .fx#7` | bez vidljive promjene |
| Na traci | `dijalog\|tbTog\|Na traci\|\|\|.dialog › .fx#7` | U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «3», «2», «1». U glavnom dijelu (izvan teksta): dodano «1» |
| ← | `dijalog\|tbOrd\|←\|Pomakni ulijevo\|Pomakni ulijevo\|.dialog › .fx#8` | U glavnom dijelu (izvan teksta): dodano «1» |
| → | `dijalog\|tbOrd\|→\|Pomakni udesno\|Pomakni udesno\|.dialog › .fx#8` | bez vidljive promjene |
| Na traci | `dijalog\|tbTog\|Na traci\|\|\|.dialog › .fx#8` | U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾» |
| ← | `dijalog\|tbOrd\|←\|Pomakni ulijevo\|Pomakni ulijevo\|.dialog › .fx#9` | bez vidljive promjene |
| → | `dijalog\|tbOrd\|→\|Pomakni udesno\|Pomakni udesno\|.dialog › .fx#9` | bez vidljive promjene |
| Na traci | `dijalog\|tbTog\|Na traci\|\|\|.dialog › .fx#9` | U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾» |
| ← | `dijalog\|tbOrd\|←\|Pomakni ulijevo\|Pomakni ulijevo\|.dialog › .fx#10` | bez vidljive promjene |
| → | `dijalog\|tbOrd\|→\|Pomakni udesno\|Pomakni udesno\|.dialog › .fx#10` | bez vidljive promjene |
| Na traci | `dijalog\|tbTog\|Na traci\|\|\|.dialog › .fx#10` | U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾» |
| ← | `dijalog\|tbOrd\|←\|Pomakni ulijevo\|Pomakni ulijevo\|.dialog › .fx#11` | U glavnom dijelu (izvan teksta): dodano «1» |
| → | `dijalog\|tbOrd\|→\|Pomakni udesno\|Pomakni udesno\|.dialog › .fx#11` | bez vidljive promjene |
| Na traci | `dijalog\|tbTog\|Na traci\|\|\|.dialog › .fx#11` | U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «?» |
| ← | `dijalog\|tbOrd\|←\|Pomakni ulijevo\|Pomakni ulijevo\|.dialog › .fx#12` | bez vidljive promjene |
| → | `dijalog\|tbOrd\|→\|Pomakni udesno\|Pomakni udesno\|.dialog › .fx#12` | U glavnom dijelu (izvan teksta): dodano «1» |
| Na traci | `dijalog\|tbTog\|Na traci\|\|\|.dialog › .fx#12` | U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci» |
| ← | `dijalog\|tbOrd\|←\|Pomakni ulijevo\|Pomakni ulijevo\|.dialog › .fx#13` | bez vidljive promjene |
| → | `dijalog\|tbOrd\|→\|Pomakni udesno\|Pomakni udesno\|.dialog › .fx#13` | bez vidljive promjene |
| Na traci | `dijalog\|tbTog\|Na traci\|\|\|.dialog › .fx#13` | U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci» |
| ← | `dijalog\|tbOrd\|←\|Pomakni ulijevo\|Pomakni ulijevo\|.dialog › .fx#14` | bez vidljive promjene |
| → | `dijalog\|tbOrd\|→\|Pomakni udesno\|Pomakni udesno\|.dialog › .fx#14` | bez vidljive promjene |
| Na traci | `dijalog\|tbTog\|Na traci\|\|\|.dialog › .fx#14` | U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci» |
| ← | `dijalog\|tbOrd\|←\|Pomakni ulijevo\|Pomakni ulijevo\|.dialog › .fx#15` | U glavnom dijelu (izvan teksta): dodano «1» |
| → | `dijalog\|tbOrd\|→\|Pomakni udesno\|Pomakni udesno\|.dialog › .fx#15` | U glavnom dijelu (izvan teksta): dodano «1» |
| Na traci | `dijalog\|tbTog\|Na traci\|\|\|.dialog › .fx#15` | U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «?», «2» |
| ← | `dijalog\|tbOrd\|←\|Pomakni ulijevo\|Pomakni ulijevo\|.dialog › .fx#16` | bez vidljive promjene |
| → | `dijalog\|tbOrd\|→\|Pomakni udesno\|Pomakni udesno\|.dialog › .fx#16` | bez vidljive promjene |
| Na traci | `dijalog\|tbTog\|Na traci\|\|\|.dialog › .fx#16` | U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «2» |
| ← | `dijalog\|tbOrd\|←\|Pomakni ulijevo\|Pomakni ulijevo\|.dialog › .fx#17` | bez vidljive promjene |
| → | `dijalog\|tbOrd\|→\|Pomakni udesno\|Pomakni udesno\|.dialog › .fx#17` | bez vidljive promjene |
| Na traci | `dijalog\|tbTog\|Na traci\|\|\|.dialog › .fx#17` | U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «1» |
| ← | `dijalog\|tbOrd\|←\|Pomakni ulijevo\|Pomakni ulijevo\|.dialog › .fx#18` | bez vidljive promjene |
| → | `dijalog\|tbOrd\|→\|Pomakni udesno\|Pomakni udesno\|.dialog › .fx#18` | bez vidljive promjene |
| Na traci | `dijalog\|tbTog\|Na traci\|\|\|.dialog › .fx#18` | U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «5». U glavnom dijelu (izvan teksta): dodano «1» |
| Na traci | `dijalog\|tbTog\|Na traci\|\|\|.dialog › .fx#19` | U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾». U glavnom dijelu (izvan teksta): dodano «1» |
| Na traci | `dijalog\|tbTog\|Na traci\|\|\|.dialog › .fx#20` | U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci» |
| Na traci | `dijalog\|tbTog\|Na traci\|\|\|.dialog › .fx#21` | U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci» |
| Na traci | `dijalog\|tbTog\|Na traci\|\|\|.dialog › .fx#22` | U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾» |
| Na traci | `dijalog\|tbTog\|Na traci\|\|\|.dialog › .fx#23` | U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾». Element nestaje nakon klika |
| Označi riješeno | `dijalog\|askOk\|Označi riješeno\|\|\|.dialog › .foot` | Zatvara se dijalog. U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 1 otvoren komentar, pr…», «Komentar 1 ›», «1 za popraviti»; uklonjeno «Mentor č |

## Stavke popisa dosegnute u prototipu, a ne u aplikaciji

| Stavka | Vrsta | Tekst | Gdje u prototipu |
|---|---|---|---|
| editor-1 | placeholder | Kratak životopis u trećem licu | dijalog |
| editor-18 | aria-label | Premjesti poglavlje gore | izbornik, izbornik |
| editor-20 | aria-label | Premjesti poglavlje dolje | izbornik, izbornik |
| editor-22 | placeholder | Traži izvor | desno, desno |
| editor-25 | placeholder | Komentar (Ctrl+Enter objavi, Esc odustani) | desno, desno |
| editor-33 | gumb | Citiraj | desno, desno |
| editor-39 | gumb | Poveži s izvorom | desno, desno |
| editor-44 | gumb | Što sam promijenio/la | desno, desno |
| editor-47 | gumb | Objavi | dijalog, dijalog |
| editor-48 | gumb | Prihvati | desno, desno |
| editor-49 | gumb | Odbij | desno, desno |
| editor-50 | gumb | Odgovori | desno, desno |
| editor-52 | gumb | Predaj rad | desno, desno |
| editor-53 | gumb | Kopiraj tekst rada | izbornik, izbornik |
| editor-54 | gumb | Vrati početni primjer | desno |
| editor-59 | gumb | Ukloni navod | izbornik |
| editor-62 | gumb | Umetni navod | izbornik, izbornik |
| editor-64 | naslov | Čitanje naglas i razvoj rječnika u prvim razredima | traka, traka |
| editor-67 | naslov | Rječnik i fonološka svjesnost | lijevo, lijevo |
| editor-72 | naslov | Uvoz literature | desno, desno |
| editor-74 | naslov | Novi komentar | desno, desno |
| editor-77 | naslov | Dnevnik dorade | dijalog |
| editor-81 | label | Autor u navodu (npr. Kovač ili Kovač i Horvat) | desno, desno |
| editor-82 | label | Autor u popisu (npr. Kovač, Ana) | desno, desno |
| editor-85 | label | Nakladnik ili časopis (npr. Zagreb: Nakladnik) | desno, desno |
| editor-86 | label | Ili odaberite datoteku .bib / .ris | desno, desno |
| editor-88 | label | Što treba doraditi | dijalog, dijalog |
| editor-93 | label | Nisam koristio/la alate umjetne inteligencije | desno |
| editor-98 | placeholder | zalijepite ključ | desno |
| editor-101 | gumb | Spoji | desno |
| editor-103 | gumb | Prijavi se | desno |
| editor-104 | gumb | ‹ Svrhe | desno, desno |
| editor-105 | gumb | Kopiraj | dijalog, dijalog |
| editor-106 | gumb | Pošalji pomoćniku | desno, desno |
| editor-107 | naslov | Vlastiti ključ | desno |
| editor-108 | naslov | Prijava pretplatom | desno |
| editor-109 | naslov | Pogled nastavnika | glavno, glavno |
| editor-111 | label | Pružatelj (popis dopušta fakultet) | desno |
| editor-112 | label | API ključ | desno |
| editor-114 | label | Na koji jezik | desno |
| editor-128 | gumb | + Opći komentar | desno, desno |
| editor-129 | gumb | + Privatna bilješka | desno, desno |
| editor-130 | gumb | Povijest rundi | desno, desno |
| editor-131 | gumb | Ispis za konzultacije | desno, desno |
| editor-132 | gumb | Spremljeni komentari | traka, traka |
| editor-133 | gumb | Stanje rada › | desno, desno |
| editor-135 | gumb | + Isto i ovdje (označeni tekst) | desno, desno |
| editor-138 | gumb | Trebam pojašnjenje | desno, desno |
| editor-139 | gumb | Ne slažem se | desno, desno |
| editor-140 | gumb | Ispiši | dijalog |
| editor-141 | gumb | + Novi | dijalog, dijalog |
| editor-146 | gumb | Natrag na izbor | dijalog |
| editor-148 | naslov | Sastavnice Sveučilišta u Zagrebu | dijalog |
| editor-149 | tablica | Sastavnica | dijalog |
| editor-155 | aria-label | Kopiraj sadržaj rada | lijevo, lijevo |
| editor-161 | gumb | Vrati na mjesto kursora | izbornik, lijevo |
| editor-167 | title | Sljedeće mjesto u tekstu | desno |
| editor-168 | title | Ukloni iz pojmovnika | desno |
| editor-169 | title | Dodaj u pojmovnik | desno |
| editor-170 | title | Povucite u tekst ili odaberite Umetni | desno, desno |
| editor-173 | placeholder | Sažetak na hrvatskom | lijevo, lijevo |
| editor-175 | placeholder | Summary in English | glavno, glavno |
| editor-177 | placeholder | Npr. ChatGPT, DeepL. Prazno ako niste koristili nijedan. | desno |
| editor-179 | placeholder | Prezime, Ime; Prezime, Ime | dijalog, dijalog |
| editor-196 | gumb | Gdje se koristi › | desno |
| editor-198 | gumb | + Novi pojam | desno |
| editor-199 | gumb | Kopiraj navod | desno, desno |
| editor-200 | gumb | Umetni kao citat | izbornik, desno |
| editor-201 | gumb | Samo navod | desno, desno |
| editor-202 | gumb | + Bilješka iz čitanja | desno, desno |
| editor-205 | gumb | Odobri | desno |
| editor-212 | gumb | Učitaj izmišljeni primjer rada | desno |
| editor-213 | gumb | Novi prazan rad | desno |
| editor-215 | gumb | Samo u Literaturu | dijalog, dijalog |
| editor-216 | gumb | Dodaj i citiraj | ostalo, dijalog |
| editor-219 | gumb | Spremi točku | dijalog, dijalog |
| editor-220 | gumb | Usporedi sa sadašnjim | dijalog, dijalog |
| editor-224 | naslov | Popis tablica | glavno, glavno |
| editor-225 | naslov | Popis slika | glavno, glavno |
| editor-228 | naslov | Uvoz postojećeg teksta | desno |
| editor-240 | label | Alati koje ste koristili izvan Ducture | desno |
| editor-247 | label | Autor u navodu | dijalog, dijalog |
| editor-248 | label | Autori u literaturi | dijalog, dijalog |
| editor-249 | label | Izdanje (nakladnik ili časopis) | dijalog, dijalog |
| editor-257 | aria-label | Alati za pisanje | traka, traka |
| editor-276 | aria-label | Opseg traženja | traka, traka |
| editor-285 | poveznica | Preskoči na tekst rada | ostalo, ostalo |
| editor-293 | placeholder | Sažetak na hrvatskom, 150 do 300 riječi | glavno, glavno |
| editor-294 | placeholder | 3 do 5 riječi, odvojene zarezom | glavno, glavno |
| editor-295 | placeholder | comma separated | glavno, glavno |
| editor-298 | placeholder | npr. 1. 12. 2026. | dijalog, dijalog |
| editor-299 | gumb | Potvrdi | dijalog, dijalog |
| editor-303 | gumb | + Zapis s konzultacija | desno |
| editor-305 | gumb | Termin obrane | desno |
| editor-309 | gumb | Odobravam predaju | desno, desno |
| editor-312 | gumb | Moji studenti | desno, desno |
| editor-313 | gumb | Pošalji studentu | dijalog, dijalog |
| editor-315 | gumb | Vrati na doradu | traka, traka |
| editor-317 | label | Keywords | glavno, glavno |
| editor-324 | gumb | Čitaj samo promjene | dijalog |
| editor-325 | gumb | Usporedi predaje | desno, desno |
| editor-326 | gumb | Otvori komentare | dijalog |
| editor-327 | gumb | Otvori Pregled | dijalog |
| editor-328 | gumb | Otvori izvještaj | dijalog |
| editor-330 | gumb | Pregled runde | desno, desno |
| editor-333 | alat | Samo promjene | traka, traka |
| editor-338 | gumb | Bez boje | izbornik |
| editor-346 | gumb | Predloži raspodjelu opsega | lijevo, lijevo |
| editor-347 | gumb | Označi kao pregledano | izbornik, izbornik |
| editor-368 | naslov | Potvrda iz izvora | izbornik, izbornik |
| editor-372 | aria-label | Radnje nad potpoglavljem | lijevo |
| editor-376 | gumb | Više radnji ⋯ | lijevo, lijevo |
| editor-378 | gumb | + Dodaj podnaslov | lijevo, lijevo |
| editor-383 | naslov | Tablice i slike | lijevo |
| editor-389 | gumb | Usporedba teksta | desno |
| editor-390 | gumb | U komentar | desno |
| editor-396 | title | U Wordu na položenoj stranici | glavno, glavno |
| editor-398 | gumb | Boja ▾ |  |
| editor-402 | naslov | Dodaci editora | izbornik, izbornik |
| editor-404 | gumb | ‹ Pregled | desno, desno |
| editor-414 | gumb | Skeniraj crtični kod | dijalog, dijalog |
| editor-416 | gumb | + Preporuči izvor | desno, desno |
| editor-421 | gumb | Označi literaturu pregledanom | dijalog, dijalog |
| editor-427 | gumb | LaTeX (.tex) za odsjeke koji ga traže |  |
| editor-430 | alat | Prethodni komentar | traka, traka |
| editor-431 | alat | Sljedeći komentar | traka, traka |
| editor-435 | placeholder | npr. Molim komentar na teorijski okvir. Analizu još pišem. | dijalog, dijalog |
| editor-447 | placeholder | Upišite naredbu, poglavlje ili izvor | ostalo, ostalo |
| editor-448 | aria-label | Naredba, poglavlje ili izvor | ostalo, ostalo |
| editor-455 | alat | Zatraži potvrdu | traka, traka |
| editor-456 | alat | Sljedeća promjena | traka, traka |
| editor-461 | alat | Otvoreni komentari | traka, traka |
| editor-465 | placeholder | npr. dodana stranica u navod | desno, desno |
| editor-468 | gumb | Dopuni | dijalog, dijalog |
| editor-470 | gumb | Riješeno, dalje | desno, desno |
| editor-479 | label | Što ste promijenili (ide mentoru uz doradu) | desno, desno |

## Nije usporedivo

- Bez natpisa: 1
- Nastavnički pogled: 121
