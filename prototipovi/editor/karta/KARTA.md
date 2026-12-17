# KARTA PONAŠANJA prototipa editora

Izvor: `.github` origin/main (prototip 7fddeb2), mapa `prototipovi/editor`. Nastalo: 2026-11-30 22:00. Alat: `_raspored\proto-karta.mjs`.

## Brojke

- Stavki na popisu: **479**
- Dosegnuto u pregledniku: **296** (s ponašanjem klika: 174; samo vidljivi prikaz/natpis: 122)
- Nedostupno: **183**
- Klikano elemenata: 1191; s vidljivom promjenom: **1031**; bez vidljive promjene: 160; nekliknuto (vanjske poveznice, nije stiglo, greške): 5
- Stanja prototipa: 151; snimki: 1355 (164 MB); trajanje: 14.2 min
- Kodna imena (data-act) s popisa: 384; od toga viđeno u DOM-u: 168

Kako čitati: svaki redak je `naziv → što se dogodi → snimka poslije`. „Prije” je snimka stanja (odjeljak Stanja). U zagradi je putanja kartice/odjeljka. Snimke su 1440x900.

## Stanja panela, traka i izbornika

### S00 Početno stanje (učitani prototip s primjerom rada)
[puna](snimke/S00-puna.png) · [lijevo](snimke/S00-lijevo.png) · [glavno](snimke/S00-glavno.png) · [desno](snimke/S00-desno.png) — 97 klikabilnih elemenata

### S01 Označen odlomak u listu (trostruki klik)
[puna](snimke/S01-puna.png) · [desno](snimke/S01-desno.png) — 88 klikabilnih elemenata

### S02 alatna traka › mode Kako vidi nastavnik
[puna](snimke/S02-puna.png) · [lijevo](snimke/S02-lijevo.png) · [desno](snimke/S02-desno.png) — 80 klikabilnih elemenata

### S03 Označen odlomak u listu (trostruki klik) → alatna traka › Poništi
[puna](snimke/S03-puna.png) — 97 klikabilnih elemenata

### S04 alatna traka › mode Kako vidi nastavnik → alatna traka › Spremljeni komentari ▾
[puna](snimke/S04-puna.png) · [lijevo](snimke/S04-lijevo.png) · [desno](snimke/S04-desno.png) — 85 klikabilnih elemenata

### S05 alatna traka › mode Kako vidi nastavnik → alatna traka › Opći komentar
[puna](snimke/S05-puna.png) · [lijevo](snimke/S05-lijevo.png) · [desno](snimke/S05-desno.png) — 82 klikabilnih elemenata

### S06 Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾
[puna](snimke/S06-puna.png) — 150 klikabilnih elemenata

### S07 alatna traka › Popis
[puna](snimke/S07-puna.png) · [lijevo](snimke/S07-lijevo.png) — 97 klikabilnih elemenata

### S08 alatna traka › Navod
[puna](snimke/S08-puna.png) — 103 klikabilnih elemenata

### S09 Označen odlomak u listu (trostruki klik) → alatna traka › Za provjeru ?
[puna](snimke/S09-puna.png) · [lijevo](snimke/S09-lijevo.png) · [desno](snimke/S09-desno.png) — 86 klikabilnih elemenata

### S10 alatna traka › Umetni ▾
[puna](snimke/S10-puna.png) — 111 klikabilnih elemenata

### S11 Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Oznake ▾
[puna](snimke/S11-puna.png) — 98 klikabilnih elemenata

### S12 Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾
[puna](snimke/S12-puna.png) · [desno](snimke/S12-desno.png) — 106 klikabilnih elemenata

### S13 alatna traka › Pošalji mentoru 5
[puna](snimke/S13-puna.png) — 101 klikabilnih elemenata

### S14 Označen odlomak u listu (trostruki klik) → alatna traka › Navodi bez izvora 1
[puna](snimke/S14-puna.png) · [desno](snimke/S14-desno.png) — 92 klikabilnih elemenata

### S15 alatna traka › mode Kako vidi nastavnik → alatna traka › Dokle sam stao ▾
[puna](snimke/S15-puna.png) · [lijevo](snimke/S15-lijevo.png) · [desno](snimke/S15-desno.png) — 81 klikabilnih elemenata

### S16 alatna traka › Prikaz ▾
[puna](snimke/S16-puna.png) — 120 klikabilnih elemenata

### S17 Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Traži
[puna](snimke/S17-puna.png) — 102 klikabilnih elemenata

### S18 Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾
[puna](snimke/S18-puna.png) · [desno](snimke/S18-desno.png) — 98 klikabilnih elemenata

### S19 alatna traka › mode Kako vidi nastavnik → alatna traka › Vrati na doradu
[puna](snimke/S19-puna.png) · [lijevo](snimke/S19-lijevo.png) · [desno](snimke/S19-desno.png) — 82 klikabilnih elemenata

### S20 alatna traka › Fokus
[puna](snimke/S20-puna.png) — 18 klikabilnih elemenata

### S21 Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Naredbe
[puna](snimke/S21-puna.png) — 107 klikabilnih elemenata

### S22 Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel
[puna](snimke/S22-puna.png) · [desno](snimke/S22-desno.png) — 123 klikabilnih elemenata

### S23 alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s
[puna](snimke/S23-puna.png) · [lijevo](snimke/S23-lijevo.png) · [desno](snimke/S23-desno.png) — 93 klikabilnih elemenata

### S24 lijevi panel › nxGo Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, prvi u 1. U
[puna](snimke/S24-puna.png) · [desno](snimke/S24-desno.png) — 99 klikabilnih elemenata

### S25 Označen odlomak u listu (trostruki klik) → lijevi panel › railFold Sklopi sve
[puna](snimke/S25-puna.png) · [lijevo](snimke/S25-lijevo.png) · [desno](snimke/S25-desno.png) — 93 klikabilnih elemenata

### S26 Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → lijevi panel › nxMore Što još (4)
[puna](snimke/S26-puna.png) · [lijevo](snimke/S26-lijevo.png) — 101 klikabilnih elemenata

### S27 lijevi panel › jump 1. Uvod 2 za popraviti
[puna](snimke/S27-puna.png) · [desno](snimke/S27-desno.png) — 89 klikabilnih elemenata

### S28 Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯
[puna](snimke/S28-puna.png) · [desno](snimke/S28-desno.png) — 117 klikabilnih elemenata

### S29 Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → lijevi panel › jump 2. Teorijski okvir 2 za popraviti
[puna](snimke/S29-puna.png) · [desno](snimke/S29-desno.png) — 93 klikabilnih elemenata

### S30 lijevi panel › Opcije poglavlja Teorijski okvir ⋯
[puna](snimke/S30-puna.png) — 119 klikabilnih elemenata

### S31 Označen odlomak u listu (trostruki klik) → lijevi panel › jump 2.1. Rječnik i fonološka svjesnost 2 za popraviti
[puna](snimke/S31-puna.png) · [desno](snimke/S31-desno.png) — 100 klikabilnih elemenata

### S32 alatna traka › mode Kako vidi nastavnik → lijevi panel › Opcije poglavlja Rječnik i fonološka svjesnost ⋯
[puna](snimke/S32-puna.png) · [lijevo](snimke/S32-lijevo.png) · [desno](snimke/S32-desno.png) — 86 klikabilnih elemenata

### S33 lijevi panel › Opcije poglavlja Analiza ⋯
[puna](snimke/S33-puna.png) — 117 klikabilnih elemenata

### S34 Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → lijevi panel › jump 3. Analiza
[puna](snimke/S34-puna.png) · [desno](snimke/S34-desno.png) — 87 klikabilnih elemenata

### S35 alatna traka › mode Kako vidi nastavnik → lijevi panel › Opcije poglavlja Zaključak ⋯
[puna](snimke/S35-puna.png) · [lijevo](snimke/S35-lijevo.png) · [desno](snimke/S35-desno.png) — 85 klikabilnih elemenata

### S36 Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → lijevi panel › railAcc Odloženo (1) ▸
[puna](snimke/S36-puna.png) · [lijevo](snimke/S36-lijevo.png) — 99 klikabilnih elemenata

### S37 alatna traka › mode Kako vidi nastavnik → lijevi panel › railAcc Napredak ▸
[puna](snimke/S37-puna.png) · [lijevo](snimke/S37-lijevo.png) · [desno](snimke/S37-desno.png) — 84 klikabilnih elemenata

### S38 Označen odlomak u listu (trostruki klik) → lijevi panel › railAcc Rokovi ▸
[puna](snimke/S38-puna.png) · [lijevo](snimke/S38-lijevo.png) · [desno](snimke/S38-desno.png) — 95 klikabilnih elemenata

### S39 Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → lijevi panel › railAcc 140 / 2 000 riječi · još 0 dana
[puna](snimke/S39-puna.png) · [lijevo](snimke/S39-lijevo.png) — 102 klikabilnih elemenata

### S40 glavni dio (list) › pgCoverEdit Podaci za naslovnicu
[puna](snimke/S40-puna.png) — 97 klikabilnih elemenata

### S41 alatna traka › mode Kako vidi nastavnik → glavni dio (list) › često se opisuje kao
[puna](snimke/S41-puna.png) · [lijevo](snimke/S41-lijevo.png) · [desno](snimke/S41-desno.png) — 80 klikabilnih elemenata

### S42 alatna traka › mode Kako vidi nastavnik → glavni dio (list) › (Autor C, 2017: 7)
[puna](snimke/S42-puna.png) · [lijevo](snimke/S42-lijevo.png) · [desno](snimke/S42-desno.png) — 80 klikabilnih elemenata

### S43 desni panel › Pregled
[puna](snimke/S43-puna.png) · [desno](snimke/S43-desno.png) — 90 klikabilnih elemenata

### S44 Označen odlomak u listu (trostruki klik) → desni panel › Izvori
[puna](snimke/S44-puna.png) · [desno](snimke/S44-desno.png) — 95 klikabilnih elemenata

### S45 desni panel › Mentor i predaja Mentor
[puna](snimke/S45-puna.png) · [desno](snimke/S45-desno.png) — 98 klikabilnih elemenata

### S46 Označen odlomak u listu (trostruki klik) → desni panel › Asistent
[puna](snimke/S46-puna.png) · [desno](snimke/S46-desno.png) — 92 klikabilnih elemenata

### S47 Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → desni panel › Prilagodi desni panel
[puna](snimke/S47-puna.png) — 128 klikabilnih elemenata

### S48 desni panel › quick + Izvor
[puna](snimke/S48-puna.png) — 103 klikabilnih elemenata

### S49 Označen odlomak u listu (trostruki klik) → desni panel › impOpen Uvezi
[puna](snimke/S49-puna.png) · [desno](snimke/S49-desno.png) — 121 klikabilnih elemenata

### S50 Označen odlomak u listu (trostruki klik) → desni panel › srcOpen Autor C (2017) Jezični razvoj u školi
[puna](snimke/S50-puna.png) · [desno](snimke/S50-desno.png) — 103 klikabilnih elemenata

### S51 Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → desni panel › plainLink Poveži s izvorom
[puna](snimke/S51-puna.png) · [lijevo](snimke/S51-lijevo.png) · [desno](snimke/S51-desno.png) — 91 klikabilnih elemenata

### S52 Označen odlomak u listu (trostruki klik) → desni panel › citeIns Citiraj
[puna](snimke/S52-puna.png) · [lijevo](snimke/S52-lijevo.png) · [desno](snimke/S52-desno.png) — 87 klikabilnih elemenata

### S53 desni panel › srcOpen Autor A (2019b) Naslov knjige
[puna](snimke/S53-puna.png) · [desno](snimke/S53-desno.png) — 105 klikabilnih elemenata

### S54 desni panel › srcOpen MZO (2023) Kurikulum nastavnoga predmeta Hrvatski jezik
[puna](snimke/S54-puna.png) · [desno](snimke/S54-desno.png) — 105 klikabilnih elemenata

### S55 Označen odlomak u listu (trostruki klik) → desni panel › OSTALI IZVORI (4)
[puna](snimke/S55-puna.png) · [desno](snimke/S55-desno.png) — 96 klikabilnih elemenata

### S56 alatna traka › mode Kako vidi nastavnik → desni panel › s2Rec + Preporuči izvor
[puna](snimke/S56-puna.png) · [lijevo](snimke/S56-lijevo.png) · [desno](snimke/S56-desno.png) — 82 klikabilnih elemenata

### S57 desni panel › srcOpen Autor B (2021) Naslov članka
[puna](snimke/S57-puna.png) · [desno](snimke/S57-desno.png) — 103 klikabilnih elemenata

### S58 Označen odlomak u listu (trostruki klik) → desni panel › STANJE LITERATURE
[puna](snimke/S58-puna.png) · [desno](snimke/S58-desno.png) — 91 klikabilnih elemenata

### S59 alatna traka › mode Kako vidi nastavnik → desni panel › s2LitView Pregled literature
[puna](snimke/S59-puna.png) · [lijevo](snimke/S59-lijevo.png) · [desno](snimke/S59-desno.png) — 87 klikabilnih elemenata

### S60 Označen odlomak u listu (trostruki klik) → desni panel › sessNew Započni sesiju pisanja
[puna](snimke/S60-puna.png) · [desno](snimke/S60-desno.png) — 98 klikabilnih elemenata

### S61 Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → desni panel › srcOpen Autor A (2019a) Čitanje naglas u razrednoj nastavi
[puna](snimke/S61-puna.png) · [desno](snimke/S61-desno.png) — 103 klikabilnih elemenata

### S62 alatna traka › mode Kako vidi nastavnik → alatna traka › Što se bilježi
[puna](snimke/S62-puna.png) · [lijevo](snimke/S62-lijevo.png) · [desno](snimke/S62-desno.png) — 81 klikabilnih elemenata

### S63 Označen odlomak u listu (trostruki klik) → alatna traka › holes 2 za provjeru
[puna](snimke/S63-puna.png) · [desno](snimke/S63-desno.png) — 91 klikabilnih elemenata

### S64 Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Jedna rečenica za sljedeći put Poruka sebi
[puna](snimke/S64-puna.png) — 99 klikabilnih elemenata

### S65 alatna traka › Popis → alatna traka › menu-ctx Popis ▾
[puna](snimke/S65-puna.png) · [lijevo](snimke/S65-lijevo.png) — 98 klikabilnih elemenata

### S66 alatna traka › Popis → lijevi panel › railAcc 148 / 2 000 riječi · još 0 dana
[puna](snimke/S66-puna.png) · [lijevo](snimke/S66-lijevo.png) — 102 klikabilnih elemenata

### S67 Označen odlomak u listu (trostruki klik) → alatna traka › Za provjeru ? → lijevi panel › railAcc 108 / 2 000 riječi · još 0 dana
[puna](snimke/S67-puna.png) · [lijevo](snimke/S67-lijevo.png) · [desno](snimke/S67-desno.png) — 91 klikabilnih elemenata

### S68 Označen odlomak u listu (trostruki klik) → alatna traka › Za provjeru ? → desni panel › OSTALI IZVORI (5)
[puna](snimke/S68-puna.png) · [lijevo](snimke/S68-lijevo.png) · [desno](snimke/S68-desno.png) — 96 klikabilnih elemenata

### S69 alatna traka › mode Kako vidi nastavnik → alatna traka › Spremljeni komentari ▾ → izbornik › c2Tpls Uredi spremljene komentare
[puna](snimke/S69-puna.png) · [lijevo](snimke/S69-lijevo.png) · [desno](snimke/S69-desno.png) — 86 klikabilnih elemenata

### S70 alatna traka › Umetni ▾ → izbornik › insPrikaz Tablica s brojem i izvorom
[puna](snimke/S70-puna.png) · [lijevo](snimke/S70-lijevo.png) — 110 klikabilnih elemenata

### S71 Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾ → izbornik › findOpen Traži i zamijeni Ctrl+F
[puna](snimke/S71-puna.png) · [desno](snimke/S71-desno.png) — 100 klikabilnih elemenata

### S72 alatna traka › Umetni ▾ → izbornik › insPrikaz Slika s brojem, naslovom i izvorom
[puna](snimke/S72-puna.png) · [lijevo](snimke/S72-lijevo.png) — 102 klikabilnih elemenata

### S73 Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾ → izbornik › stash Odloži označeni tekst
[puna](snimke/S73-puna.png) · [lijevo](snimke/S73-lijevo.png) · [desno](snimke/S73-desno.png) — 92 klikabilnih elemenata

### S74 alatna traka › Umetni ▾ → izbornik › insFn Fusnota objašnjenje na dnu
[puna](snimke/S74-puna.png) — 99 klikabilnih elemenata

### S75 alatna traka › Umetni ▾ → izbornik › insXref Unakrsna referenca poglavlje, tablica, slika
[puna](snimke/S75-puna.png) — 102 klikabilnih elemenata

### S76 alatna traka › Umetni ▾ → izbornik › tbHole Za provjeru oznaka [?], vratite se poslije
[puna](snimke/S76-puna.png) · [lijevo](snimke/S76-lijevo.png) — 97 klikabilnih elemenata

### S77 alatna traka › Pošalji mentoru 5 → izbornik › sendReview Pošalji doradu
[puna](snimke/S77-puna.png) — 99 klikabilnih elemenata

### S78 alatna traka › Umetni ▾ → izbornik › phrases Fraza /fraza
[puna](snimke/S78-puna.png) — 109 klikabilnih elemenata

### S79 Označen odlomak u listu (trostruki klik) → alatna traka › Navodi bez izvora 1 → desni panel › OSTALI IZVORI (3)
[puna](snimke/S79-puna.png) · [desno](snimke/S79-desno.png) — 98 klikabilnih elemenata

### S80 alatna traka › Umetni ▾ → izbornik › menu-chars Posebni znak „ ” … ° ×
[puna](snimke/S80-puna.png) — 125 klikabilnih elemenata

### S81 Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾ → izbornik › toFn Označeno u fusnotu
[puna](snimke/S81-puna.png) · [lijevo](snimke/S81-lijevo.png) · [desno](snimke/S81-desno.png) — 92 klikabilnih elemenata

### S82 alatna traka › Prikaz ▾ → izbornik › help Pomoć u tekstu koliko upozorenja želite
[puna](snimke/S82-puna.png) — 114 klikabilnih elemenata

### S83 Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾ → izbornik › noteSelf Poruka sebi za sljedeći put
[puna](snimke/S83-puna.png) · [desno](snimke/S83-desno.png) — 97 klikabilnih elemenata

### S84 alatna traka › Umetni ▾ → izbornik › acParts Dijelovi rada izjava, zahvala, životopis, kazalo
[puna](snimke/S84-puna.png) — 105 klikabilnih elemenata

### S85 Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾ → izbornik › history Povijest rada
[puna](snimke/S85-puna.png) · [desno](snimke/S85-desno.png) — 92 klikabilnih elemenata

### S86 Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾ → ostalo › comment Komentar (prekinuto)
[puna](snimke/S86-puna.png) · [desno](snimke/S86-desno.png) — 97 klikabilnih elemenata

### S87 Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾ → ostalo › tbCiteEnd Navod (nedostupno: put do stanja se nije mogao ponoviti)


### S88 Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾ → ostalo › tbSel U fusnotu
[puna](snimke/S88-puna.png) · [desno](snimke/S88-desno.png) — 95 klikabilnih elemenata

### S89 Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾ → ostalo › tbSel Odloži (nedostupno: put do stanja se nije mogao ponoviti)


### S90 Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾ → ostalo › menu-hl Marker ▾ (nedostupno: put do stanja se nije mogao ponoviti)


### S91 alatna traka › Prikaz ▾ → izbornik › t2Legend Što znače oznake
[puna](snimke/S91-puna.png) — 105 klikabilnih elemenata

### S92 Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾ → izbornik › print Pregled ispisa A4 po FPZG-u
[puna](snimke/S92-puna.png) · [desno](snimke/S92-desno.png) — 109 klikabilnih elemenata

### S93 Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾ → ostalo › menu-ai Pomoćnik ▾ (nedostupno: put do stanja se nije mogao ponoviti)


### S94 alatna traka › Prikaz ▾ → izbornik › rMods Dodaci editora formule, kod
[puna](snimke/S94-puna.png) — 107 klikabilnih elemenata

### S95 alatna traka › Prikaz ▾ → izbornik › pgInfo Oblik stranice po pravilima fakulteta
[puna](snimke/S95-puna.png) — 98 klikabilnih elemenata

### S96 Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Naredbe → ostalo › ckRun Tablica umetni
[puna](snimke/S96-puna.png) · [lijevo](snimke/S96-lijevo.png) — 110 klikabilnih elemenata

### S97 alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku
[puna](snimke/S97-puna.png) — 161 klikabilnih elemenata

### S98 alatna traka › Prikaz ▾ → izbornik › tbKeys Prečaci Ctrl+/
[puna](snimke/S98-puna.png) — 98 klikabilnih elemenata

### S99 alatna traka › Prikaz ▾ → izbornik › tbOnb Prvi koraci kratak uvod
[puna](snimke/S99-puna.png) — 99 klikabilnih elemenata

### S100 Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is
[puna](snimke/S100-puna.jpg) · [lijevo](snimke/S100-lijevo.jpg) · [desno](snimke/S100-desno.jpg) — 134 klikabilnih elemenata

### S101 Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p
[puna](snimke/S101-puna.jpg) · [lijevo](snimke/S101-lijevo.jpg) · [desno](snimke/S101-desno.jpg) — 114 klikabilnih elemenata

### S102 alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil
[puna](snimke/S102-puna.jpg) · [lijevo](snimke/S102-lijevo.jpg) · [desno](snimke/S102-desno.jpg) — 143 klikabilnih elemenata

### S103 alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › finding ! Sažetak u jednom odlomku, bez navoda Sažetak još nije upisan.
[puna](snimke/S103-puna.jpg) · [lijevo](snimke/S103-lijevo.jpg) · [desno](snimke/S103-desno.jpg) — 101 klikabilnih elemenata

### S104 Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on
[puna](snimke/S104-puna.jpg) · [lijevo](snimke/S104-lijevo.jpg) · [desno](snimke/S104-desno.jpg) — 123 klikabilnih elemenata

### S105 alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › finding ! Komentari mentora Otvoreno: 2.
[puna](snimke/S105-puna.jpg) · [lijevo](snimke/S105-lijevo.jpg) · [desno](snimke/S105-desno.jpg) — 98 klikabilnih elemenata

### S106 Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on
[puna](snimke/S106-puna.jpg) · [lijevo](snimke/S106-lijevo.jpg) · [desno](snimke/S106-desno.jpg) — 123 klikabilnih elemenata

### S107 Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno
[puna](snimke/S107-puna.jpg) · [lijevo](snimke/S107-lijevo.jpg) · [desno](snimke/S107-desno.jpg) — 123 klikabilnih elemenata

### S108 alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › Izvori pravila (4)
[puna](snimke/S108-puna.jpg) · [lijevo](snimke/S108-lijevo.jpg) · [desno](snimke/S108-desno.jpg) — 97 klikabilnih elemenata

### S109 Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena
[puna](snimke/S109-puna.jpg) · [lijevo](snimke/S109-lijevo.jpg) · [desno](snimke/S109-desno.jpg) — 121 klikabilnih elemenata

### S110 lijevi panel › nxGo Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, prvi u 1. U → desni panel › walkStart Riješi redom (2)
[puna](snimke/S110-puna.jpg) · [desno](snimke/S110-desno.jpg) — 86 klikabilnih elemenata

### S111 lijevi panel › nxGo Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, prvi u 1. U → desni panel › Više
[puna](snimke/S111-puna.jpg) · [desno](snimke/S111-desno.jpg) — 103 klikabilnih elemenata

### S112 lijevi panel › nxGo Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, prvi u 1. U → desni panel › suggOk Prihvati
[puna](snimke/S112-puna.jpg) · [lijevo](snimke/S112-lijevo.jpg) · [desno](snimke/S112-desno.jpg) — 94 klikabilnih elemenata

### S113 lijevi panel › nxGo Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, prvi u 1. U → desni panel › rpOpen Odgovori
[puna](snimke/S113-puna.jpg) · [desno](snimke/S113-desno.jpg) — 97 klikabilnih elemenata

### S114 lijevi panel › nxGo Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, prvi u 1. U → desni panel › cmResolve Označi riješeno
[puna](snimke/S114-puna.jpg) · [desno](snimke/S114-desno.jpg) — 101 klikabilnih elemenata

### S115 Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → lijevi panel › nxMore Što još (4) → lijevi panel › nxGo Poglavlje 3. Analiza je prazno.
[puna](snimke/S115-puna.jpg) · [lijevo](snimke/S115-lijevo.jpg) · [desno](snimke/S115-desno.jpg) — 91 klikabilnih elemenata

### S116 Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → lijevi panel › nxMore Što još (4) → lijevi panel › nxGo Zahtjevi fakulteta: Sažetak u jednom odlomku, bez navoda. Sažetak još 
[puna](snimke/S116-puna.jpg) · [lijevo](snimke/S116-lijevo.jpg) · [desno](snimke/S116-desno.jpg) — 102 klikabilnih elemenata

### S117 lijevi panel › nxGo Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, prvi u 1. U → desni panel › rpOpen Odgovori
[puna](snimke/S117-puna.jpg) · [desno](snimke/S117-desno.jpg) — 97 klikabilnih elemenata

### S118 lijevi panel › jump 1. Uvod 2 za popraviti → alatna traka › menu-ctx Naslov ▾
[puna](snimke/S118-puna.jpg) · [desno](snimke/S118-desno.jpg) — 94 klikabilnih elemenata

### S119 Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › statusSet gotovo
[puna](snimke/S119-puna.jpg) · [desno](snimke/S119-desno.jpg) — 90 klikabilnih elemenata

### S120 Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hTarget + cilj riječi
[puna](snimke/S120-puna.jpg) · [desno](snimke/S120-desno.jpg) — 90 klikabilnih elemenata

### S121 Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hDue + rok
[puna](snimke/S121-puna.jpg) · [desno](snimke/S121-desno.jpg) — 97 klikabilnih elemenata

### S122 lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › statusSet gotovo
[puna](snimke/S122-puna.jpg) — 99 klikabilnih elemenata

### S123 lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › hTarget + cilj riječi
[puna](snimke/S123-puna.jpg) — 99 klikabilnih elemenata

### S124 Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › Premjesti poglavlje dolje ↓
[puna](snimke/S124-puna.jpg) · [lijevo](snimke/S124-lijevo.jpg) · [desno](snimke/S124-desno.jpg) — 89 klikabilnih elemenata

### S125 lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › hDue + rok
[puna](snimke/S125-puna.jpg) — 99 klikabilnih elemenata

### S126 lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › Premjesti poglavlje gore ↑
[puna](snimke/S126-puna.jpg) · [lijevo](snimke/S126-lijevo.jpg) · [desno](snimke/S126-desno.jpg) — 93 klikabilnih elemenata

### S127 lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › Premjesti poglavlje dolje ↓
[puna](snimke/S127-puna.jpg) · [lijevo](snimke/S127-lijevo.jpg) · [desno](snimke/S127-desno.jpg) — 93 klikabilnih elemenata

### S128 lijevi panel › Opcije poglavlja Analiza ⋯ → izbornik › Premjesti poglavlje gore ↑
[puna](snimke/S128-puna.jpg) · [lijevo](snimke/S128-lijevo.jpg) · [desno](snimke/S128-desno.jpg) — 87 klikabilnih elemenata

### S129 lijevi panel › Opcije poglavlja Analiza ⋯ → izbornik › Premjesti poglavlje dolje ↓
[puna](snimke/S129-puna.jpg) · [lijevo](snimke/S129-lijevo.jpg) · [desno](snimke/S129-desno.jpg) — 87 klikabilnih elemenata

### S130 Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › chReview Pregledaj poglavlje
[puna](snimke/S130-puna.jpg) · [desno](snimke/S130-desno.jpg) — 89 klikabilnih elemenata

### S131 lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › chReview Pregledaj poglavlje
[puna](snimke/S131-puna.jpg) — 98 klikabilnih elemenata

### S132 Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → lijevi panel › railAcc Odloženo (1) ▸ → lijevi panel › unstash vrati
[puna](snimke/S132-puna.jpg) · [lijevo](snimke/S132-lijevo.jpg) — 97 klikabilnih elemenata

### S133 Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hSub Dodaj podnaslov
[puna](snimke/S133-puna.jpg) · [desno](snimke/S133-desno.jpg) — 97 klikabilnih elemenata

### S134 lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › hSub Dodaj podnaslov
[puna](snimke/S134-puna.jpg) — 99 klikabilnih elemenata

### S135 Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hRename Preimenuj
[puna](snimke/S135-puna.jpg) · [desno](snimke/S135-desno.jpg) — 97 klikabilnih elemenata

### S136 lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › hRename Preimenuj
[puna](snimke/S136-puna.jpg) — 99 klikabilnih elemenata

### S137 Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hLevel Spusti razinu (podnaslov)
[puna](snimke/S137-puna.jpg) · [lijevo](snimke/S137-lijevo.jpg) — 104 klikabilnih elemenata

### S138 lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › hLevel Spusti razinu (podnaslov)
[puna](snimke/S138-puna.jpg) · [lijevo](snimke/S138-lijevo.jpg) — 97 klikabilnih elemenata

### S139 Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hPurpose Svrha poglavlja
[puna](snimke/S139-puna.jpg) · [desno](snimke/S139-desno.jpg) — 90 klikabilnih elemenata

### S140 lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › hPurpose Svrha poglavlja
[puna](snimke/S140-puna.jpg) — 99 klikabilnih elemenata

### S141 Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hNote Bilješka uz poglavlje
[puna](snimke/S141-puna.jpg) · [desno](snimke/S141-desno.jpg) — 97 klikabilnih elemenata

### S142 lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › hNote Bilješka uz poglavlje
[puna](snimke/S142-puna.jpg) — 99 klikabilnih elemenata

### S143 Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hAsk Pitaj mentora
[puna](snimke/S143-puna.jpg) · [desno](snimke/S143-desno.jpg) — 90 klikabilnih elemenata

### S144 lijevi panel › Opcije poglavlja Analiza ⋯ → izbornik › hLevel Spusti razinu (podnaslov)
[puna](snimke/S144-puna.jpg) · [lijevo](snimke/S144-lijevo.jpg) — 97 klikabilnih elemenata

### S145 lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › hAsk Pitaj mentora
[puna](snimke/S145-puna.jpg) — 99 klikabilnih elemenata

### S146 Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hOnly Prikaži samo ovo poglavlje
[puna](snimke/S146-puna.jpg) · [desno](snimke/S146-desno.jpg) — 96 klikabilnih elemenata

### S147 lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › hDel Obriši poglavlje
[puna](snimke/S147-puna.jpg) — 99 klikabilnih elemenata

### S148 Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hDel Obriši poglavlje
[puna](snimke/S148-puna.jpg) · [desno](snimke/S148-desno.jpg) — 90 klikabilnih elemenata

### S149 Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → lijevi panel › railAcc 140 / 2 000 riječi · još 0 dana → lijevi panel › distribute Predloži raspodjelu opsega
[puna](snimke/S149-puna.jpg) · [lijevo](snimke/S149-lijevo.jpg) — 102 klikabilnih elemenata

### S150 lijevi panel › Opcije poglavlja Analiza ⋯ → izbornik › hAsk Pitaj mentora
[puna](snimke/S150-puna.jpg) — 99 klikabilnih elemenata

## Elementi po dijelu

### Lijevi panel (148)

**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **Prilagodi panel** `railCfg` _(.body › .rvar)_ → Otvara se dijalog «Prilagodi panel»; polja: «Broj riječi», «Traka napretka», «Točka stanja», «Napomene „za popraviti”» i još 2; gumbi: «Popis Sva poglavlja i potpoglavlja u jednom popisu; opcije …», «Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice…», «Dvije razine Prvo samo poglavlja; klik otvara poglavlje s o…», «Isti raspored» i još 15. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S22)_ [snimka](snimke/E0038-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 o…** `rqOpen` _(.body)_ → U lijevi panel: dodano «Službene tehničke provjere», «provjereno 28. 06. 2026.», «Promijeni profil», «Fakultet traži, provjerava Ductura» i još 22. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Stanje elementa: aria-expanded false → true _(otvara stanje S23)_ [snimka](snimke/E0039-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …** `nxGo` _(.body › .nx)_ → U desni panel: dodano «čeka doradu», «runda 1 · rok 24. 11. 2026.», «Stanje rada ›», «Riješi redom (2)» i još 27; uklonjeno «+ Izvor», «Uvezi», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)» i još 23. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→1488) _(otvara stanje S24)_ [snimka](snimke/E0040-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **Sklopi sve** `railFold` _(.body › .rhead)_ → U lijevi panel: dodano «Rasklopi sve», «▸»; uklonjeno «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 2. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika _(otvara stanje S25)_ [snimka](snimke/E0041-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **Što još (4)** `nxMore` _(.body › .nx)_ → U lijevi panel: dodano «Sakrij ostalo», «2 mjesta za provjeru, prvo u 1. Uvod. Dok stoje, rad se ne …», «Poglavlje 3. Analiza je prazno.», «1 navod nije povezan s popisom literature.» i još 1; uklonjeno «Što još (4)». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika _(otvara stanje S26)_ [snimka](snimke/E0042-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **⧉** `copyToc` _(.body › .rhead)_ → Obavijest: «Sadržaj rada je kopiran.» [snimka](snimke/E0043-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **≡** `outlineOnly` _(.body › .rhead)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Tekst u listu se mijenja (-949 znakova); uklonjeno «Čitanje naglas u razredu često se opisuje kao jednostavna i…», «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…», «Više autora tvrdi da redovito zajedničko čitanje proširuje …», «Kurikulum predviđa čitanje naglas kao redovitu aktivnost u …» i još 1 [snimka](snimke/E0044-poslije.png)
- **Redovito čitanje naglas u prvim razredima povezano je s već…** `thesisEdit` _(.body)_ → Element je onemogućen (disabled) u ovom stanju.
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **Navod bez izvora 1 ›** `railNext` _(.body › .rtools › .rchips)_ → U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», «Autor C (2017)», «Jezični razvoj u školi» i još 9. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=p). Pomiče prikaz (scroll glavno: 0→1625) [snimka](snimke/E0046-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **Za provjeru 2 ›** `railNext` _(.body › .rtools › .rchips)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2187) [snimka](snimke/E0047-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **Čitanje naglas i razvoj rječnika u prvim razredima** `jump` _(.body)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→1465) [snimka](snimke/E0048-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **Komentar 2 ›** `railNext` _(.body › .rtools › .rchips)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2047) [snimka](snimke/E0049-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **1. Uvod 2 za popraviti** `jump` _(.body › .ra)_ → U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (1)», «OSTALI IZVORI (4)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 17. U alatna traka: dodano «Naslov ▾», «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 0→1534) _(otvara stanje S27)_ [snimka](snimke/E0050-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **⋯** `hSheet` _(.body › .ra)_ → Otvara se izbornik/skočni prozor sa stavkama: «skica», «u radu», «gotovo», «+ cilj riječi» i još 18. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=p,=uvod) _(otvara stanje S28)_ [snimka](snimke/E0051-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **▾** `collapse` _(.body › .ra)_ → U lijevi panel: dodano «▸»; uklonjeno «▾», «2.1.», «Rječnik i fonološka svjesnost», «2 za popraviti» i još 1. Element nestaje nakon klika. Pomiče prikaz (scroll lijevo: 85→77) [snimka](snimke/E0052-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **2. Teorijski okvir 2 za popraviti** `jump` _(.body › .ra)_ → U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», «Autor C (2017)», «Jezični razvoj u školi» i još 9. U alatna traka: dodano «Naslov ▾», «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2161→2242) _(otvara stanje S29)_ [snimka](snimke/E0053-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **⋯** `hSheet` _(.body › .ra)_ → Otvara se izbornik/skočni prozor sa stavkama: «skica», «u radu», «gotovo», «+ cilj riječi» i još 18. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=teorija) _(otvara stanje S30)_ [snimka](snimke/E0054-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **2.1. Rječnik i fonološka svjesnost 2 za popraviti** `jump` _(.body › .ra)_ → U desni panel: dodano «2. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 9; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 1. U alatna traka: dodano «Naslov ▾», «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…», «označeno: 32 riječi». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h3). Pomiče prikaz (scroll glavno: 2161→2287) _(otvara stanje S31)_ [snimka](snimke/E0055-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **⋯** `hSheet` _(.body › .ra)_ → Otvara se izbornik/skočni prozor sa stavkama: «Što ovakvo poglavlje obično sadrži», «Označi kao pregledano», «Plan poglavlja», «Moji zadaci» i još 2. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» _(otvara stanje S32)_ [snimka](snimke/E0056-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **⋯** `hSheet` _(.body › .ra)_ → Otvara se izbornik/skočni prozor sa stavkama: «skica», «u radu», «gotovo», «+ cilj riječi» i još 16. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=empirija) _(otvara stanje S33)_ [snimka](snimke/E0057-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **3. Analiza** `jump` _(.body › .ra)_ → U desni panel: dodano «3. Analiza», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 21. U alatna traka: dodano «Naslov ▾», «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2161→2490) _(otvara stanje S34)_ [snimka](snimke/E0058-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **⋯** `hSheet` _(.body › .ra)_ → Otvara se izbornik/skočni prozor sa stavkama: «Što ovdje ide», «Označi kao pregledano», «Plan poglavlja», «Moji zadaci» i još 1. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» _(otvara stanje S35)_ [snimka](snimke/E0059-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **4. Zaključak 1 za popraviti** `jump` _(.body › .ra)_ → U desni panel: dodano «4. Zaključak», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 3. U alatna traka: dodano «Naslov ▾», «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…», «označeno: 32 riječi». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2161→2576) [snimka](snimke/E0060-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **Prikazi i fusnote (0) ▸** `railAcc` _(.body › .raccs)_ → U lijevi panel: dodano «▾», «Rad još nema tablica ni slika.», «FUSNOTE», «Još nema fusnota.»; uklonjeno «▸». Element nestaje nakon klika [snimka](snimke/E0061-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **Odloženo (1) ▸** `railAcc` _(.body › .raccs)_ → U lijevi panel: dodano «▾», «Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…», «iz: Uvod», «vrati» i još 1; uklonjeno «▸». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika _(otvara stanje S36)_ [snimka](snimke/E0062-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **Nit rada ▸** `railAcc` _(.body › .raccs)_ → U lijevi panel: dodano «▾», «Redovito čitanje naglas u prvim razredima povezano je s već…», «U radu nema oznaka hipoteza (H1, H2…). Ako ih rad ima, ozna…»; uklonjeno «▸». U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika [snimka](snimke/E0063-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **Napredak ▸** `railAcc` _(.body › .raccs)_ → U lijevi panel: dodano «▾», «Opseg», «140 / 2 000 do 2 500», «Stranice» i još 17; uklonjeno «▸». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Element nestaje nakon klika _(otvara stanje S37)_ [snimka](snimke/E0064-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **Rokovi ▸** `railAcc` _(.body › .raccs)_ → U lijevi panel: dodano «▾», «!», «Rok dorade», «24. 11. 2026. · prošao · traži mentor» i još 2; uklonjeno «▸». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika _(otvara stanje S38)_ [snimka](snimke/E0065-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **140 / 2 000 riječi · još 0 dana** `railAcc` _(.body)_ → U lijevi panel: dodano «▾», «Opseg», «140 / 2 000 do 2 500», «Stranice» i još 19; uklonjeno «▸». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S39)_ [snimka](snimke/E0066-poslije.png)
**Stanje S07** — alatna traka › Popis

- **148 / 2 000 riječi · još 0 dana** `railAcc` _(.body)_ → U lijevi panel: dodano «▾», «Opseg», «148 / 2 000 do 2 500», «Stranice» i još 19; uklonjeno «▸». Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S66)_ [snimka](snimke/E0123-poslije.png)
**Stanje S09** — Označen odlomak u listu (trostruki klik) → alatna traka › Za provjeru ?

- **108 / 2 000 riječi · još 0 dana** `railAcc` _(.body)_ → U lijevi panel: dodano «▾», «Opseg», «108 / 2 000 do 2 500», «Stranice» i još 19; uklonjeno «▸». Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S67)_ [snimka](snimke/E0129-poslije.png)
**Stanje S23** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s

- **Promijeni profil** `rqPick` _(.body › .rq › .rq-meta)_ → Otvara se dijalog «Fakultet i profil»; polja: «Traži fakultet»; gumbi: «Prirodoslovno-matematički fakultet», «Arhitektonski fakultet», «Fakultet elektrotehnike i računarstva», «Fakultet kemijskog inženjerstva i tehnologije» i još 46 _(otvara stanje S102)_ [snimka](snimke/E0256-poslije.png)
- **! Sažetak u jednom odlomku, bez navoda Sažetak još nije upi…** `finding` _(.body › .rq › .rq-g)_ → U desni panel: dodano «Stanje rada», «Rad je kod studenta», «rok 24. 11. 2026. (prije 6 dana) · 2 obvezna komentara otvo…», «Sljedeća etapa: Prvo poglavlje» i još 28; uklonjeno «Ovo poglavlje», «Cijeli rad», «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «+ Preporuči izvor» i još 20 _(otvara stanje S103)_ [snimka](snimke/E0258-poslije.png)
- **U redu (1)** _(.rq › .rq-g › .rq-ok)_ → U lijevi panel: dodano «✓», «Tablice i slike imaju naslov i izvor», «U radu nema prikaza.» [snimka](snimke/E0261-poslije.png)
- **Provjeriti raspon riječi/stranica i obveznu strukturu u sil…** _(.body › .rq › .rq-g)_ → bez vidljive promjene
- **on** _(.rq › .rq-g › .fx)_ → Element je onemogućen (disabled) u ovom stanju.
- **Provjeriti minimalan broj i vrstu izvora u uputi nastavnika.** _(.body › .rq › .rq-g)_ → bez vidljive promjene
- **on** _(.rq › .rq-g › .fx)_ → Element je onemogućen (disabled) u ovom stanju.
- **! Za provjeru 2 mjesta s oznakom [?] ili [izvor]. Blokira p…** `finding` _(.body › .rq › .rq-g)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→1564) [snimka](snimke/E0268-poslije.png)
- **! Navodi povezani s izvorima 1 navod nije povezan s popisom.** `finding` _(.body › .rq › .rq-g)_ → bez vidljive promjene
- **! Komentari mentora Otvoreno: 2.** `finding` _(.body › .rq › .rq-g)_ → U desni panel: dodano «čeka doradu», «runda 1 · rok 24. 11. 2026.», «Stanje rada ›», «+ Opći komentar» i još 24; uklonjeno «+ Preporuči izvor», «Pregled literature», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)» i još 17 _(otvara stanje S105)_ [snimka](snimke/E0273-poslije.png)
- **Rješava izvoz (5)** _(.body › .rq › .rq-g)_ → U lijevi panel: dodano «Ovo ne morate raditi sami.», «Provjeriti vanjsku i unutarnju naslovnu stranicu prema služ…», «Prednje stranice trebaju imati rimske brojeve, a glavni tek…», «Najviše četiri razine decimalnog numeriranja naslova.» i još 4 [snimka](snimke/E0275-poslije.png)
- **Rokovi i napomene (2)** _(.body › .rq › .rq-g)_ → U lijevi panel: dodano «Opseg zadaje nastavnik u zadatku», «U ovom zadatku: 2 000 do 2 500 riječi. Sada 140.», «Posebne upute mentora, nositelja kolegija ili studijskog pr…» [snimka](snimke/E0278-poslije.png)
- **Izvori pravila (4)** _(.body › .rq › .rq-g)_ → U lijevi panel: dodano «Upute za pisanje akademskih radova na Fakultetu političkih …», «Pravila navođenja bibliografskih jedinica i citatnica na FP…», «Ocjena kvalitete akademskog pisanja – smjernice za nastavni…», «FPZG – Diplomski i završni radovi (aktualna službena strani…» i još 1 _(otvara stanje S108)_ [snimka](snimke/E0281-poslije.png)
**Stanje S25** — Označen odlomak u listu (trostruki klik) → lijevi panel › railFold Sklopi sve

- **Rasklopi sve** `railFold` _(.body › .rhead)_ → U lijevi panel: dodano «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 2; uklonjeno «Rasklopi sve», «▸». Element nestaje nakon klika [snimka](snimke/E0300-poslije.png)
- **▸** `collapse` _(.body › .ra)_ → U lijevi panel: dodano «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 2; uklonjeno «Rasklopi sve», «▸». Element nestaje nakon klika [snimka](snimke/E0304-poslije.png)
**Stanje S26** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → lijevi panel › nxMore Što još (4)

- **Sakrij ostalo** `nxMore` _(.body › .nx)_ → U lijevi panel: dodano «Što još (4)»; uklonjeno «Sakrij ostalo», «2 mjesta za provjeru, prvo u 1. Uvod. Dok stoje, rad se ne …», «Poglavlje 3. Analiza je prazno.», «1 navod nije povezan s popisom literature.» i još 1. Element nestaje nakon klika [snimka](snimke/E0309-poslije.png)
- **2 mjesta za provjeru, prvo u 1. Uvod. Dok stoje, rad se ne …** `nxGo` _(.body › .nx)_ → U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (1)», «OSTALI IZVORI (4)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 17. Mijenja se odabir u padajućem popisu (blockStyle=p). Pomiče prikaz (scroll glavno: 2161→2187, lijevo: 0→411) [snimka](snimke/E0313-poslije.png)
- **Poglavlje 3. Analiza je prazno.** `nxGo` _(.body › .nx)_ → U desni panel: dodano «3. Analiza», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 21. U alatna traka: dodano «Naslov ▾». Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2161→2490, lijevo: 0→411) _(otvara stanje S115)_ [snimka](snimke/E0317-poslije.png)
- **1 navod nije povezan s popisom literature.** `nxGo` _(.body › .nx)_ → bez vidljive promjene
- **Zahtjevi fakulteta: Sažetak u jednom odlomku, bez navoda. S…** `nxGo` _(.body › .nx)_ → U desni panel: dodano «Stanje rada», «Rad je kod Vas: dorada», «rok 24. 11. 2026. (prije 6 dana) · 2 obvezna komentara otvo…», «Sljedeća etapa: Prvo poglavlje» i još 27; uklonjeno «+ Izvor», «Uvezi», «Ovo poglavlje», «Cijeli rad» i još 26 _(otvara stanje S116)_ [snimka](snimke/E0324-poslije.png)
**Stanje S36** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → lijevi panel › railAcc Odloženo (1) ▸

- **Odloženo (1) ▾** `railAcc` _(.body › .raccs)_ → U lijevi panel: dodano «▸»; uklonjeno «▾», «Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…», «iz: Uvod», «vrati» i još 1. Element nestaje nakon klika. Pomiče prikaz (scroll lijevo: 326→241) [snimka](snimke/E0386-poslije.png)
- **vrati** `unstash` _(.raccb › .stash › .meta)_ → U lijevi panel: dodano «Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…», «Odloženo (0)», «Označite tekst i odaberite „Odloži” u izborniku Više.»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima», «Odloženo (1)», «Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…», «iz: Uvod» i još 2. U alatna traka: dodano «Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+81 znakova): dodano «Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika _(otvara stanje S132)_ [snimka](snimke/E0389-poslije.png)
- **obriši** `stashDel` _(.raccb › .stash › .meta)_ → U lijevi panel: dodano «Odloženo (0)», «Označite tekst i odaberite „Odloži” u izborniku Više.»; uklonjeno «Odloženo (1)», «Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…», «iz: Uvod», «vrati» i još 1. Element nestaje nakon klika. Pomiče prikaz (scroll lijevo: 326→320) [snimka](snimke/E0392-poslije.png)
**Stanje S37** — alatna traka › mode Kako vidi nastavnik → lijevi panel › railAcc Napredak ▸

- **Napredak ▾** `railAcc` _(.body › .raccs)_ → U lijevi panel: dodano «▸»; uklonjeno «▾», «Opseg», «140 / 2 000 do 2 500», «Stranice» i još 17. Element nestaje nakon klika. Pomiče prikaz (scroll lijevo: 366→122) [snimka](snimke/E0399-poslije.png)
- **1. Uvod 73 riječi · skica** `jump` _(.body › .raccs › .raccb)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→1554) [snimka](snimke/E0403-poslije.png)
- **2. Teorijski okvir 51 riječi · skica** `jump` _(.body › .raccs › .raccb)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→1585) [snimka](snimke/E0406-poslije.png)
- **3. Analiza 0 riječi · skica** `jump` _(.body › .raccs › .raccb)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→1674) [snimka](snimke/E0410-poslije.png)
- **4. Zaključak 16 riječi · skica** `jump` _(.body › .raccs › .raccb)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→1703) [snimka](snimke/E0414-poslije.png)
**Stanje S38** — Označen odlomak u listu (trostruki klik) → lijevi panel › railAcc Rokovi ▸

- **Rokovi ▾** `railAcc` _(.body › .raccs)_ → U lijevi panel: dodano «▸»; uklonjeno «▾», «!», «Rok dorade», «24. 11. 2026. · prošao · traži mentor» i još 2. Element nestaje nakon klika. Pomiče prikaz (scroll lijevo: 403→241) [snimka](snimke/E0418-poslije.png)
**Stanje S39** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → lijevi panel › railAcc 140 / 2 000 riječi · još 0 dana

- **Predloži raspodjelu opsega** `distribute` _(.raccs › .raccb › .row)_ → U lijevi panel: dodano «2 za popraviti · nedostaje 1», «2 za popraviti · nedostaje 1», «nedostaje 1», «1 za popraviti · nedostaje 1» i još 6; uklonjeno «2 za popraviti», «2 za popraviti», «1 za popraviti», «73 riječi · skica» i još 3. Obavijest: «Ciljevi su raspodijeljeni na oko 2 250 riječi.» _(otvara stanje S149)_ [snimka](snimke/E0425-poslije.png)
**Stanje S51** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → desni panel › plainLink Poveži s izvorom

- **Što još (3)** `nxMore` _(.body › .nx)_ → U lijevi panel: dodano «Sakrij ostalo», «2 mjesta za provjeru, prvo u 1. Uvod. Dok stoje, rad se ne …», «Poglavlje 3. Analiza je prazno.», «Zahtjevi fakulteta: Sažetak u jednom odlomku, bez navoda. S…»; uklonjeno «Što još (3)». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika [snimka](snimke/E0497-poslije.png)
- **ZAHTJEVI RADA FPZG · opći akademski rad 3 za riješiti · 2 o…** `rqOpen` _(.body)_ → U lijevi panel: dodano «Službene tehničke provjere», «provjereno 28. 06. 2026.», «Promijeni profil», «Fakultet traži, provjerava Ductura» i još 20. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Stanje elementa: aria-expanded false → true [snimka](snimke/E0501-poslije.png)
- **137 / 2 000 riječi · još 0 dana** `railAcc` _(.body)_ → U lijevi panel: dodano «▾», «Opseg», «137 / 2 000 do 2 500», «Stranice» i još 19; uklonjeno «▸». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0505-poslije.png)
**Stanje S52** — Označen odlomak u listu (trostruki klik) → desni panel › citeIns Citiraj

- **Za provjeru 1 ›** `railNext` _(.body › .rtools › .rchips)_ → U desni panel: dodano «4. Zaključak», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 3. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2585, lijevo: 0→241) [snimka](snimke/E0516-poslije.png)
- **1. Uvod 1 za popraviti** `jump` _(.body › .ra)_ → U alatna traka: dodano «Naslov ▾», «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2161→2011) [snimka](snimke/E0520-poslije.png)
**Stanje S67** — Označen odlomak u listu (trostruki klik) → alatna traka › Za provjeru ? → lijevi panel › railAcc 108 / 2 000 riječi · još 0 dana

- **1. Uvod 41 riječi · skica** `jump` _(.body › .raccs › .raccb)_ → U alatna traka: dodano «Naslov ▾». Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2161→2011) [snimka](snimke/E0587-poslije.png)
**Stanje S72** — alatna traka › Umetni ▾ → izbornik › insPrikaz Slika s brojem, naslovom i izvorom

- **Tablica ili slika 1 ›** `railNext` _(.body › .rtools › .rchips)_ → U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (1)», «OSTALI IZVORI (4)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 17. U alatna traka: uklonjeno «Slika ▾». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 1818→2098) [snimka](snimke/E0598-poslije.png)
**Stanje S70** — alatna traka › Umetni ▾ → izbornik › insPrikaz Tablica s brojem i izvorom

- **ZAHTJEVI RADA FPZG · opći akademski rad 5 za riješiti · 2 o…** `rqOpen` _(.body)_ → U lijevi panel: dodano «Službene tehničke provjere», «provjereno 28. 06. 2026.», «Promijeni profil», «Fakultet traži, provjerava Ductura» i još 24. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Tekst u listu se mijenja (+2 znakova): dodano «1». Stanje elementa: aria-expanded false → true. Pomiče prikaz (scroll glavno: 1144→2047) [snimka](snimke/E0599-poslije.png)
**Stanje S73** — Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾ → izbornik › stash Odloži označeni tekst

- **Odloženo (2) ▸** `railAcc` _(.body › .raccs)_ → U lijevi panel: dodano «▾», «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…», «iz: Uvod», «vrati» i još 5; uklonjeno «▸». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika [snimka](snimke/E0601-poslije.png)
**Stanje S72** — alatna traka › Umetni ▾ → izbornik › insPrikaz Slika s brojem, naslovom i izvorom

- **Prikazi i fusnote (1) ▸** `railAcc` _(.body › .raccs)_ → U lijevi panel: dodano «▾», «Slika 1. bez naslova», «FUSNOTE», «Još nema fusnota.»; uklonjeno «▸». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 1433→1818) [snimka](snimke/E0602-poslije.png)
**Stanje S76** — alatna traka › Umetni ▾ → izbornik › tbHole Za provjeru oznaka [?], vratite se poslije

- **[?] Čitanje naglas i razvoj rječnika u prvim razredima** `jump` _(.body)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 1585→1955) [snimka](snimke/E0617-poslije.png)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **Struktura** `railTab=str` _(.body › .rtabs)_ → bez vidljive promjene
- **Zahtjevi** `railTab=req` _(.body › .rtabs)_ → U lijevi panel: dodano «Službene tehničke provjere», «provjereno 28. 06. 2026.», «Promijeni profil», «Fakultet traži, provjerava Ductura» i još 22; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Što još (4)», «STRUKTURA» i još 54. Mijenja se odabir u padajućem popisu (blockStyle=p). Stanje elementa: aria-selected false → true (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0747-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **1. Uvod skica 2 za popraviti ›** `railDrill` _(.body)_ → U lijevi panel: dodano «‹ Sva poglavlja», «u radu», «gotovo», «+ cilj riječi» i još 28; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Što još (4)», «ZAHTJEVI RADA» i još 34. U alatna traka: dodano «Naslov ▾»; uklonjeno «označeno: 32 riječi». Mijenja se odabir u padajućem popisu (blockStyle=h2,=uvod). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 2161→2389, lijevo: 166→10) (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0748-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **Prikazi** `railTab=pri` _(.body › .rtabs)_ → U lijevi panel: dodano «TABLICE I SLIKE», «Rad još nema tablica ni slika.», «FUSNOTE», «Još nema fusnota.»; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Što još (4)», «ZAHTJEVI RADA» i još 57. Mijenja se odabir u padajućem popisu (blockStyle=p). Stanje elementa: aria-selected false → true (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0751-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **2. Teorijski okvir skica · 1 potpoglavlje 2 za popraviti ›** `railDrill` _(.body)_ → U lijevi panel: dodano «‹ Sva poglavlja», «u radu», «gotovo», «+ cilj riječi» i još 30; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Što još (4)», «ZAHTJEVI RADA» i još 33. U desni panel: dodano «2. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 9; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 1. U alatna traka: dodano «Naslov ▾»; uklonjeno «označeno: 32 riječi». Mijenja se odabir u padajućem popisu (blockStyle=h2,=teorija). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 2161→2612, lijevo: 247→49) (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0752-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **Odloženo 1** `railTab=odl` _(.body › .rtabs)_ → U lijevi panel: dodano «ODLOŽENO», «Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…», «iz: Uvod», «vrati» i još 1; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Što još (4)», «ZAHTJEVI RADA» i još 57. Mijenja se odabir u padajućem popisu (blockStyle=p). Stanje elementa: aria-selected false → true (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0755-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **3. Analiza skica ›** `railDrill` _(.body)_ → U lijevi panel: dodano «‹ Sva poglavlja», «u radu», «gotovo», «+ cilj riječi» i još 23; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Što još (4)», «ZAHTJEVI RADA» i još 33. U desni panel: dodano «3. Analiza», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 3. U alatna traka: dodano «Naslov ▾»; uklonjeno «označeno: 32 riječi». Mijenja se odabir u padajućem popisu (blockStyle=h2,=empirija). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 2161→2826, lijevo: 314→0) (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0756-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **Napredak** `railTab=nap` _(.body › .rtabs)_ → U lijevi panel: dodano «NAPREDAK», «Opseg», «140 / 2 000 do 2 500», «Stranice» i još 19; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Što još (4)», «ZAHTJEVI RADA» i još 57. Mijenja se odabir u padajućem popisu (blockStyle=p). Stanje elementa: aria-selected false → true (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0759-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **4. Zaključak skica 1 za popraviti ›** `railDrill` _(.body)_ → U lijevi panel: dodano «‹ Sva poglavlja», «u radu», «gotovo», «+ cilj riječi» i još 27; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Što još (4)», «ZAHTJEVI RADA» i još 34. U desni panel: dodano «4. Zaključak», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 3. U alatna traka: dodano «Naslov ▾»; uklonjeno «označeno: 32 riječi». Mijenja se odabir u padajućem popisu (blockStyle=h2,=zakljucak). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 2161→2898, lijevo: 314→0) (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0760-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **Rokovi** `railTab=rok` _(.body › .rtabs)_ → U lijevi panel: dodano «ROKOVI», «!», «Rok dorade», «24. 11. 2026. · prošao · traži mentor» i još 2; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Što još (4)», «ZAHTJEVI RADA» i još 57. Mijenja se odabir u padajućem popisu (blockStyle=p). Stanje elementa: aria-selected false → true (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0763-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **Prikazi i fusnote (0) ›** `railSub=pri` _(.body › .raccs)_ → U lijevi panel: dodano «‹ Sva poglavlja», «PRIKAZI I FUSNOTE», «Rad još nema tablica ni slika.», «FUSNOTE» i još 1; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Što još (4)», «ZAHTJEVI RADA» i još 39. Element nestaje nakon klika. Pomiče prikaz (scroll lijevo: 314→0) (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0765-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **Nit** `railTab=nit` _(.body › .rtabs)_ → U lijevi panel: dodano «NIT RADA», «U radu nema oznaka hipoteza (H1, H2…). Ako ih rad ima, ozna…»; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Što još (4)», «ZAHTJEVI RADA» i još 56. Mijenja se odabir u padajućem popisu (blockStyle=p). Stanje elementa: aria-selected false → true (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0767-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **Odloženo (1) ›** `railSub=odl` _(.body › .raccs)_ → U lijevi panel: dodano «‹ Sva poglavlja», «ODLOŽENO», «Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…», «iz: Uvod» i još 2; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Što još (4)», «ZAHTJEVI RADA» i još 39. Element nestaje nakon klika. Pomiče prikaz (scroll lijevo: 314→0) (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0769-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **skica** `statusSet=0` _(.body › .rbdet › .seg)_ → bez vidljive promjene
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **Napredak · 140 / 2 000 riječi · još 0 dana ›** `railSub=nap` _(.body › .raccs)_ → U lijevi panel: dodano «‹ Sva poglavlja», «NAPREDAK», «Opseg», «140 / 2 000 do 2 500» i još 20; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Što još (4)», «ZAHTJEVI RADA» i još 39. Element nestaje nakon klika. Pomiče prikaz (scroll lijevo: 314→0) (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0773-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **u radu** `statusSet=1` _(.body › .rbdet › .seg)_ → Stanje elementa: aria-pressed false → true (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0776-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **Rokovi ›** `railSub=rok` _(.body › .raccs)_ → U lijevi panel: dodano «‹ Sva poglavlja», «ROKOVI», «!», «Rok dorade» i još 3; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Što još (4)», «ZAHTJEVI RADA» i još 39. Element nestaje nakon klika. Pomiče prikaz (scroll lijevo: 314→0) (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0777-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **gotovo** `statusSet=2` _(.body › .rbdet › .seg)_ → U dijalogu: dodano «Pregled poglavlja», «1. Uvod · 73 riječi · 1 navod · Uvod», «POPRAVI», «!» i još 7; uklonjeno «Prilagodi panel», «Postavke vrijede samo za Vas i pamte se. Opcije poglavlja i…», «RASPORED», «Popis» i još 43 (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0780-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **Nit rada ›** `railSub=nit` _(.body › .raccs)_ → U lijevi panel: dodano «‹ Sva poglavlja», «NIT RADA», «U radu nema oznaka hipoteza (H1, H2…). Ako ih rad ima, ozna…»; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Što još (4)», «ZAHTJEVI RADA» i još 38. Element nestaje nakon klika. Pomiče prikaz (scroll lijevo: 314→0) (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0781-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **+ cilj riječi** `hTarget` _(.body › .rbdet › .row)_ → U dijalogu: dodano «Cilj poglavlja», «Broj riječi (prazno uklanja cilj)», «Odustani», «Spremi»; uklonjeno «Prilagodi panel», «Postavke vrijede samo za Vas i pamte se. Opcije poglavlja i…», «RASPORED», «Popis» i još 43. Fokus prelazi na polje input#askV (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0784-poslije.jpg)
- **+ rok** `hDue` _(.body › .rbdet › .row)_ → U dijalogu: dodano «Rok poglavlja», «Vaš rok za ovo poglavlje (prazno uklanja rok)», «Odustani», «Spremi»; uklonjeno «Prilagodi panel», «Postavke vrijede samo za Vas i pamte se. Opcije poglavlja i…», «RASPORED», «Popis» i još 43. Fokus prelazi na polje input#askV[npr. 22. 11.] (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0788-poslije.jpg)
- **↑** `move` _(.body › .rbdet › .row)_ → Obavijest: «Poglavlje je već prvo.» (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0792-poslije.jpg)
- **↓** `move` _(.body › .rbdet › .row)_ → U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «1.1.»; uklonjeno «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «2.1.». U desni panel: dodano «2. Uvod»; uklonjeno «1. Uvod». U alatna traka: dodano «Naslov ▾», «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen», «označeno: 32 riječi». Tekst u listu se mijenja (+0 znakova). Mijenja se odabir u padajućem popisu (blockStyle=h2,=uvod). Pomiče prikaz (scroll glavno: 2161→2259) (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0796-poslije.jpg)
- **Više radnji ⋯** `hMenu` _(.body › .rbdet)_ → Otvara se izbornik/skočni prozor sa stavkama: «Dodaj podnaslov», «Preimenuj», «Spusti razinu (podnaslov)», «Svrha poglavlja» i još 4 (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0800-poslije.jpg)
- **Uloga poglavlja Uvod Teorijski okvir Metodologija Empirijsk…** _(.rbdet › .rinfo › .arole)_ → [Teorijski okvir] Mijenja se odabir u padajućem popisu (blockStyle=p,=teorija) | [Metodologija] Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=p,=metodologija). Pomiče prikaz (scroll lijevo: 514→0) | [Empirijsko poglavlje] Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=p,=empirija). Pomiče prikaz (scroll lijevo: 514→0) | [Rasprava] Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=p,=rasprava). Pomiče prikaz (scroll lijevo: 514→0) | [Zaključak] Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=p,=zakljucak). Pomiče prikaz (scroll lijevo: 514→0) | [Drugo] Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=p,=drugo). Pomiče prikaz (scroll lijevo: 514→0) [snimka](snimke/E0805-poslije-teorija.jpg)
- **Što ovakvo poglavlje obično sadrži** _(.rbdet › .rinfo › .rec)_ → U lijevi panel: dodano «Preporuka Ducture prema ulozi poglavlja (Uvod). Nije pravil…», «Kontekst i dosadašnja istraživanja», «Praznina u literaturi i pitanje rada», «Hipoteze ili očekivanja, ako ih rad ima» i još 2 (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0824-poslije.jpg)
- **Pregledaj poglavlje** `chReview` _(.body › .rbdet › .rinfo)_ → U dijalogu: dodano «Pregled poglavlja», «1. Uvod · 73 riječi · 1 navod · Uvod», «POPRAVI», «!» i još 6; uklonjeno «Prilagodi panel», «Postavke vrijede samo za Vas i pamte se. Opcije poglavlja i…», «RASPORED», «Popis» i još 43 (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0828-poslije.jpg)
- **Plan poglavlja** _(.rbdet › .rinfo › .rec)_ → U lijevi panel: dodano «Nekoliko natuknica što će biti u poglavlju. Upisuju se prij…», «+ Upiši plan» (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0833-poslije.jpg)
- **Moji zadaci** _(.rbdet › .rinfo › .rec)_ → U lijevi panel: dodano «+ Moj zadatak» (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0837-poslije.jpg)
- **Građa koja čeka (1)** _(.rbdet › .rinfo › .rec)_ → U lijevi panel: dodano «odloženi tekst», «Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…», «Vrati na mjesto kursora» (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0841-poslije.jpg)
- **Izvori u poglavlju (1)** _(.rbdet › .rinfo › .rec)_ → U lijevi panel: dodano «Autor C (2017)» (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0846-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **1. Uvod 2 za popraviti 73** `jump` _(.body › .ra)_ → U alatna traka: dodano «Naslov ▾»; uklonjeno «označeno: 32 riječi». Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2161→2011) (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0928-poslije.jpg)
- **2. Teorijski okvir 2 za popraviti 51** `jump` _(.body › .ra)_ → Pomiče prikaz (scroll glavno: 2161→2242) (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0932-poslije.jpg)
- **2.1. Rječnik i fonološka svjesnost 2 za popraviti 51** `jump` _(.body › .ra)_ → U desni panel: dodano «2. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 9; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 1. U alatna traka: dodano «Naslov ▾»; uklonjeno «označeno: 32 riječi». Mijenja se odabir u padajućem popisu (blockStyle=h3). Pomiče prikaz (scroll glavno: 2161→2287) (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0936-poslije.jpg)
- **3. Analiza 0** `jump` _(.body › .ra)_ → U desni panel: dodano «3. Analiza», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 3. U alatna traka: dodano «Naslov ▾»; uklonjeno «označeno: 32 riječi». Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2161→2490) (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0940-poslije.jpg)
- **4. Zaključak 1 za popraviti 16** `jump` _(.body › .ra)_ → U desni panel: dodano «4. Zaključak», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 3. U alatna traka: dodano «Naslov ▾»; uklonjeno «označeno: 32 riječi». Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2161→2579) (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0944-poslije.jpg)
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **1. Uvod** `jump` _(.body › .ra)_ → U alatna traka: dodano «Naslov ▾»; uklonjeno «označeno: 32 riječi». Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2161→2011) (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0978-poslije.jpg)
- **2. Teorijski okvir** `jump` _(.body › .ra)_ → U alatna traka: dodano «označeno: 14 riječi»; uklonjeno «označeno: 32 riječi». Pomiče prikaz (scroll glavno: 2161→2242) (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0982-poslije.jpg)
- **2.1. Rječnik i fonološka svjesnost** `jump` _(.body › .ra)_ → U desni panel: dodano «2. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 9; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 1. U alatna traka: dodano «Naslov ▾»; uklonjeno «označeno: 32 riječi». Mijenja se odabir u padajućem popisu (blockStyle=h3). Pomiče prikaz (scroll glavno: 2161→2287) (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0986-poslije.jpg)
- **4. Zaključak** `jump` _(.body › .ra)_ → U desni panel: dodano «4. Zaključak», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 3. U alatna traka: dodano «Naslov ▾»; uklonjeno «označeno: 32 riječi». Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2161→2579) (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0990-poslije.jpg)
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **1. Uvod2 za popraviti** `jump` _(.body › .ra)_ → U alatna traka: dodano «Naslov ▾»; uklonjeno «označeno: 32 riječi». Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2161→2011) (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0993-poslije.jpg)
- **2. Teorijski okvir2 za popraviti** `jump` _(.body › .ra)_ → Pomiče prikaz (scroll glavno: 2161→2242) (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0997-poslije.jpg)
**Stanje S108** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › Izvori pravila (4)

- **Upute za pisanje akademskih radova na Fakultetu političkih …** _(.body › .rq › .rq-g)_ → **vanjska poveznica (nije kliknuto).** Vanjska poveznica: https://www.fpzg.unizg.hr/images/50442907/Upute_za_pisanje_akademskih_radova_na_Fakultetu_politickih_znanosti.pdf
- **Pravila navođenja bibliografskih jedinica i citatnica na FP…** _(.body › .rq › .rq-g)_ → **vanjska poveznica (nije kliknuto).** Vanjska poveznica: https://www.fpzg.unizg.hr/images/50442907/Pravila_navodenja_bibliografskih_jedinica_i_citatnica_na_Fakultetu_politickih_znanosti.pdf
- **Ocjena kvalitete akademskog pisanja – smjernice za nastavni…** _(.body › .rq › .rq-g)_ → **vanjska poveznica (nije kliknuto).** Vanjska poveznica: https://www.fpzg.unizg.hr/images/50442907/Akademsko%20pisanje__smjernice%20za%20nastavnike%20i%20studente.pdf
- **FPZG – Diplomski i završni radovi (aktualna službena strani…** _(.body › .rq › .rq-g)_ → **vanjska poveznica (nije kliknuto).** Vanjska poveznica: https://www.fpzg.unizg.hr/studenti/obrane_diplomskih_radova
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **2.1. Rječnik i fonološka svjesnost2 za popraviti** `jump` _(.body › .ra)_ → U desni panel: dodano «2. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 9; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 1. U alatna traka: dodano «Naslov ▾»; uklonjeno «označeno: 32 riječi». Mijenja se odabir u padajućem popisu (blockStyle=h3). Pomiče prikaz (scroll glavno: 2161→2287) (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E1004-poslije.jpg)
- **4. Zaključak1 za popraviti** `jump` _(.body › .ra)_ → U desni panel: dodano «4. Zaključak», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 3. U alatna traka: dodano «Naslov ▾»; uklonjeno «označeno: 32 riječi». Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2161→2573) (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E1008-poslije.jpg)
**Stanje S112** — lijevi panel › nxGo Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, prvi u 1. U → desni panel › suggOk Prihvati

- **Mentor čeka doradu do 24. 11. 2026.: 1 otvoren komentar, pr…** `nxGo` _(.body › .nx)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2033→2321) [snimka](snimke/E1127-poslije.jpg)
- **Komentar 1 ›** `railNext` _(.body › .rtools › .rchips)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2037→2321) [snimka](snimke/E1131-poslije.jpg)
- **139 / 2 000 riječi · još 0 dana** `railAcc` _(.body)_ → U lijevi panel: dodano «▾», «Opseg», «139 / 2 000 do 2 500», «Stranice» i još 19; uklonjeno «▸». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». U glavnom dijelu (izvan teksta): dodano «1». Pomiče prikaz (scroll glavno: 2021→2047) [snimka](snimke/E1134-poslije.jpg)
**Stanje S124** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › Premjesti poglavlje dolje ↓

- **Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …** `nxGo` _(.body › .nx)_ → U desni panel: dodano «čeka doradu», «runda 1 · rok 24. 11. 2026.», «Stanje rada ›», «Riješi redom (2)» i još 27; uklonjeno «+ Izvor», «Uvezi», «U OVOM POGLAVLJU (1)», «Autor C (2017)» i još 5. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2259→2090) [snimka](snimke/E1161-poslije.jpg)
**Stanje S126** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › Premjesti poglavlje gore ↑

- **1.1. Rječnik i fonološka svjesnost 2 za popraviti** `jump` _(.body › .ra)_ → Mijenja se odabir u padajućem popisu (blockStyle=h3). Pomiče prikaz (scroll glavno: 1980→2056) [snimka](snimke/E1162-poslije.jpg)
**Stanje S127** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › Premjesti poglavlje dolje ↓

- **2. Analiza** `jump` _(.body › .ra)_ → U desni panel: dodano «2. Analiza», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «3. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 11. Pomiče prikaz (scroll glavno: 2318→2242) [snimka](snimke/E1164-poslije.jpg)
**Stanje S124** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › Premjesti poglavlje dolje ↓

- **1. Teorijski okvir 2 za popraviti** `jump` _(.body › .ra)_ → U desni panel: dodano «1. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 9; uklonjeno «2. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 1. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Pomiče prikaz (scroll glavno: 2259→2011) [snimka](snimke/E1165-poslije.jpg)
**Stanje S126** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › Premjesti poglavlje gore ↑

- **2. Uvod 2 za popraviti** `jump` _(.body › .ra)_ → U desni panel: dodano «2. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 1; uklonjeno «1. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 9. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Pomiče prikaz (scroll glavno: 1588→2243) [snimka](snimke/E1166-poslije.jpg)
**Stanje S128** — lijevi panel › Opcije poglavlja Analiza ⋯ → izbornik › Premjesti poglavlje gore ↑

- **3.1. Rječnik i fonološka svjesnost 2 za popraviti** `jump` _(.body › .ra)_ → U desni panel: dodano «3. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 11; uklonjeno «2. Analiza», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)». Mijenja se odabir u padajućem popisu (blockStyle=h3). Pomiče prikaz (scroll glavno: 2215→2377) [snimka](snimke/E1167-poslije.jpg)
**Stanje S127** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › Premjesti poglavlje dolje ↓

- **3. Teorijski okvir 2 za popraviti** `jump` _(.body › .ra)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Pomiče prikaz (scroll glavno: 1816→2323) [snimka](snimke/E1168-poslije.jpg)
**Stanje S129** — lijevi panel › Opcije poglavlja Analiza ⋯ → izbornik › Premjesti poglavlje dolje ↓

- **3. Zaključak 1 za popraviti** `jump` _(.body › .ra)_ → U desni panel: dodano «3. Zaključak»; uklonjeno «4. Analiza». Pomiče prikaz (scroll glavno: 2537→2490) [snimka](snimke/E1176-poslije.jpg)
- **4. Analiza** `jump` _(.body › .ra)_ → U desni panel: dodano «4. Analiza»; uklonjeno «3. Zaključak». Pomiče prikaz (scroll glavno: 2490→2607) [snimka](snimke/E1177-poslije.jpg)
**Stanje S132** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → lijevi panel › railAcc Odloženo (1) ▸ → lijevi panel › unstash vrati

- **Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…** `jump` _(.body)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→1983) [snimka](snimke/E1181-poslije.jpg)
- **Odloženo (0) ▾** `railAcc` _(.body › .raccs)_ → U lijevi panel: dodano «▸»; uklonjeno «▾», «Označite tekst i odaberite „Odloži” u izborniku Više.». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika. Pomiče prikaz (scroll lijevo: 359→280) [snimka](snimke/E1185-poslije.jpg)
**Stanje S137** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hLevel Spusti razinu (podnaslov)

- **Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …** `nxGo` _(.body › .nx)_ → U desni panel: dodano «čeka doradu», «runda 1 · rok 24. 11. 2026.», «Stanje rada ›», «Riješi redom (2)» i još 27; uklonjeno «+ Izvor», «Uvezi», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)» i još 23. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2040) [snimka](snimke/E1186-poslije.jpg)
**Stanje S138** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › hLevel Spusti razinu (podnaslov)

- **1. Uvod 3 za popraviti** `jump` _(.body › .ra)_ → U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (3)», «OSTALI IZVORI (2)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», «NIJE CITIRANO (2)», «Autor B (2021)» i još 5. U alatna traka: dodano «Naslov ▾». Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 0→1472) [snimka](snimke/E1188-poslije.jpg)
**Stanje S137** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hLevel Spusti razinu (podnaslov)

- **0.1. Uvod 2 za popraviti** `jump` _(.body › .ra)_ → U alatna traka: dodano «Naslov ▾», «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…», «označeno: 32 riječi». Mijenja se odabir u padajućem popisu (blockStyle=h3). Pomiče prikaz (scroll glavno: 2161→2006) [snimka](snimke/E1190-poslije.jpg)
**Stanje S138** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › hLevel Spusti razinu (podnaslov)

- **1.1. Teorijski okvir** `jump` _(.body › .ra)_ → U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (3)», «OSTALI IZVORI (2)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», «NIJE CITIRANO (2)», «Autor B (2021)» i još 5. U alatna traka: dodano «Naslov ▾», «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». U glavnom dijelu (izvan teksta): dodano «1». Mijenja se odabir u padajućem popisu (blockStyle=h3). Pomiče prikaz (scroll glavno: 0→1480) [snimka](snimke/E1192-poslije.jpg)
- **1.2. Rječnik i fonološka svjesnost 2 za popraviti** `jump` _(.body › .ra)_ → U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (3)», «OSTALI IZVORI (2)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», «NIJE CITIRANO (2)», «Autor B (2021)» i još 5. U alatna traka: dodano «Naslov ▾», «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». U glavnom dijelu (izvan teksta): dodano «1». Mijenja se odabir u padajućem popisu (blockStyle=h3). Pomiče prikaz (scroll glavno: 0→1584) [snimka](snimke/E1194-poslije.jpg)
**Stanje S144** — lijevi panel › Opcije poglavlja Analiza ⋯ → izbornik › hLevel Spusti razinu (podnaslov)

- **2.2. Analiza** `jump` _(.body › .ra)_ → U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», «Autor C (2017)», «Jezični razvoj u školi» i još 9. U alatna traka: dodano «Naslov ▾». Mijenja se odabir u padajućem popisu (blockStyle=h3). Pomiče prikaz (scroll glavno: 0→1747) [snimka](snimke/E1200-poslije.jpg)
**Stanje S149** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → lijevi panel › railAcc 140 / 2 000 riječi · još 0 dana → lijevi panel › distribute Predloži raspodjelu opsega

- **1. Uvod 2 za popraviti · nedostaje 1** `jump` _(.body › .ra)_ → Pomiče prikaz (scroll glavno: 2161→2011) [snimka](snimke/E1206-poslije.jpg)
- **2. Teorijski okvir 2 za popraviti · nedostaje 1** `jump` _(.body › .ra)_ → U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», «Autor C (2017)», «Jezični razvoj u školi» i još 9. U alatna traka: dodano «Naslov ▾». Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2011→2242) [snimka](snimke/E1207-poslije.jpg)
- **3. Analiza nedostaje 1** `jump` _(.body › .ra)_ → U desni panel: dodano «3. Analiza», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 21. U alatna traka: dodano «Naslov ▾». Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2161→2488) [snimka](snimke/E1210-poslije.jpg)
- **4. Zaključak 1 za popraviti · nedostaje 1** `jump` _(.body › .ra)_ → U desni panel: dodano «4. Zaključak», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 21. U alatna traka: dodano «Naslov ▾». Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2161→2579) [snimka](snimke/E1211-poslije.jpg)
- **1. Uvod 73 / 200 riječi · nedostaje 127 · skica** `jump` _(.body › .raccs › .raccb)_ → Pomiče prikaz (scroll glavno: 2161→2011) [snimka](snimke/E1212-poslije.jpg)
- **2. Teorijski okvir 51 / 450 riječi · nedostaje 399 · skica** `jump` _(.body › .raccs › .raccb)_ → U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», «Autor C (2017)», «Jezični razvoj u školi» i još 9. U alatna traka: dodano «Naslov ▾». Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2161→2242, lijevo: 864→309) [snimka](snimke/E1213-poslije.jpg)
- **3. Analiza 0 / 1 450 riječi · nedostaje 1 450 · skica** `jump` _(.body › .raccs › .raccb)_ → U desni panel: dodano «3. Analiza», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 21. U alatna traka: dodano «Naslov ▾». Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2161→2488, lijevo: 893→409) [snimka](snimke/E1214-poslije.jpg)
- **4. Zaključak 16 / 150 riječi · nedostaje 134 · skica** `jump` _(.body › .raccs › .raccb)_ → U desni panel: dodano «4. Zaključak», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 21. U alatna traka: dodano «Naslov ▾». Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2161→2579, lijevo: 893→463) [snimka](snimke/E1215-poslije.jpg)

### Glavni dio (list) (56)

**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **Podaci za naslovnicu** `pgCoverEdit` _(.body › #pgCover › .cv-note)_ → Otvara se dijalog «Podaci za naslovnicu»; polja: «Student», «Ime i prezime», «npr. izv. prof. dr. sc. Ime Prezime», «Studij» i još 5; gumbi: «Gotovo». U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→592) (element zaklonjen: ništa; kliknuto programski) _(otvara stanje S40)_ [snimka](snimke/E0067-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **1. Uvod 1** `jump` _(.body › #toc › .tocbox)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→1544) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0068-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **2. Teorijski okvir 1** `jump` _(.body › #toc › .tocbox)_ → U desni panel: dodano «2. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 9; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 1. U alatna traka: dodano «Naslov ▾», «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…», «označeno: 32 riječi». Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2161→2242) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0069-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **3. Analiza 1** `jump` _(.body › #toc › .tocbox)_ → U desni panel: dodano «3. Analiza», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 21. U alatna traka: dodano «Naslov ▾», «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 0→1678) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0070-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **2.1. Rječnik i fonološka svjesnost 1** `jump` _(.body › #toc › .tocbox)_ → U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», «Autor C (2017)», «Jezični razvoj u školi» i još 9. U alatna traka: dodano «Naslov ▾», «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Mijenja se odabir u padajućem popisu (blockStyle=h3). Pomiče prikaz (scroll glavno: 2161→2287) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0071-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **4. Zaključak 1** `jump` _(.body › #toc › .tocbox)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→1738) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0072-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **Literatura 1** `jumpBib` _(.body › #toc › .tocbox)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2968) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0073-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **Čitanje naglas i razvoj rječnika u prvim razredima Uvod Čit…** _(.body › #ed)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→1900) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0074-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **često se opisuje kao** _(.body › #ed › .tiptap)_ → U desni panel: dodano «čeka doradu», «runda 1 · rok 24. 11. 2026.», «Stanje rada ›», «+ Opći komentar» i još 24; uklonjeno «+ Preporuči izvor», «Pregled literature», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)» i još 17. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→1766) (element zaklonjen: ništa; kliknuto programski) _(otvara stanje S41)_ [snimka](snimke/E0075-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **Prevedi sažetak pomoćnikom** `aiSum` _(.body › #absBox › .absai)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Obavijest: «Najprije napišite sažetak na hrvatskom.». Pomiče prikaz (scroll glavno: 2161→3471) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0076-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **on** _(.body › #absBox › .check)_ → U glavnom dijelu (izvan teksta): dodano «1», «Prevodi automatski kad promijenim sažetak ili ključne riječ…», «3»; uklonjeno «Prevodi automatski kad promijenim sažetak ili ključne riječi». Stanje elementa: označeno false → true. Pomiče prikaz (scroll glavno: 2161→3330) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0077-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **Komentar: Dodajte uz ovu tvrdnju stranicu u navodu i razrad…** `t2Go` _(.body › #t2gut)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→424) [snimka](snimke/E0078-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **(Autor C, 2017: 7)** _(.body › #ed › .tiptap)_ → Otvara se izbornik/skočni prozor sa stavkama: «Zatraži potvrdu». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Pomiče prikaz (scroll glavno: 0→1869) (element zaklonjen: ništa; kliknuto programski) _(otvara stanje S42)_ [snimka](snimke/E0079-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **Za provjeru** `t2Go` _(.body › #t2gut)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2187) [snimka](snimke/E0080-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **Komentar: Kraće i izravnije.** `t2Go` _(.body › #t2gut)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2049) [snimka](snimke/E0081-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **Za provjeru** `t2Go` _(.body › #t2gut)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 27→1918) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0082-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **[provjeri]** _(.body › #ed › .tiptap)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Pomiče prikaz (scroll glavno: 0→1702) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0083-poslije.png)
- **redovito zajedničko čitanje proširuje rječnik djeteta** _(.body › #ed › .tiptap)_ → U desni panel: dodano «čeka doradu», «runda 1 · rok 24. 11. 2026.», «Stanje rada ›», «+ Opći komentar» i još 24; uklonjeno «+ Preporuči izvor», «Pregled literature», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)» i još 17. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→2059) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0087-poslije.png)
- **(Autor A, 2019b)** _(.body › #ed › .tiptap)_ → Otvara se izbornik/skočni prozor sa stavkama: «Zatraži potvrdu». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Pomiče prikaz (scroll glavno: 0→1982) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0092-poslije.png)
- **(Autor B, 2021)** _(.body › #ed › .tiptap)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Pomiče prikaz (scroll glavno: 0→2200) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0096-poslije.png)
- **(MZO, 2023)** _(.body › #ed › .tiptap)_ → Otvara se izbornik/skočni prozor sa stavkama: «Zatraži potvrdu». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Pomiče prikaz (scroll glavno: 0→2004) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0100-poslije.png)
- **[izvor]** _(.body › #ed › .tiptap)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Pomiče prikaz (scroll glavno: 0→2178) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0103-poslije.png)
**Stanje S70** — alatna traka › Umetni ▾ → izbornik › insPrikaz Tablica s brojem i izvorom

- **Tablica 1. bez naslova 1** `jump` _(.body › #toc › .tocbox)_ → U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (1)», «OSTALI IZVORI (4)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 17. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Tablica ▾», «Sprema se…». Tekst u listu se mijenja (+2 znakova): dodano «1». Pomiče prikaz (scroll glavno: 964→2017) [snimka](snimke/E0603-poslije.png)
**Stanje S72** — alatna traka › Umetni ▾ → izbornik › insPrikaz Slika s brojem, naslovom i izvorom

- **4. Zaključak 2** `jump` _(.body › #toc › .tocbox)_ → U desni panel: dodano «4. Zaključak», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 21. U alatna traka: dodano «Naslov ▾», «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Slika ▾», «Sprema se…». Tekst u listu se mijenja (+2 znakova): dodano «1». Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 1433→2763, lijevo: 0→241) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0606-poslije.png)
**Stanje S70** — alatna traka › Umetni ▾ → izbornik › insPrikaz Tablica s brojem i izvorom

- **Čitanje naglas i razvoj rječnika u prvim razredima Tablica …** _(.body › #ed)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Tekst u listu se mijenja (+2 znakova): dodano «1». Pomiče prikaz (scroll glavno: 827→2200) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0607-poslije.png)
**Stanje S72** — alatna traka › Umetni ▾ → izbornik › insPrikaz Slika s brojem, naslovom i izvorom

- **Literatura 2** `jumpBib` _(.body › #toc › .tocbox)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». U glavnom dijelu (izvan teksta): dodano «3». Pomiče prikaz (scroll glavno: 1479→3101) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0610-poslije.png)
**Stanje S70** — alatna traka › Umetni ▾ → izbornik › insPrikaz Tablica s brojem i izvorom

- **+ Redak** `pkDo` _(.tiptap › .prikaz › .pk-bar)_ → Tekst u listu se mijenja (+4 znakova): dodano «1». Pomiče prikaz (scroll glavno: 827→2062) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0611-poslije.png)
**Stanje S72** — alatna traka › Umetni ▾ → izbornik › insPrikaz Slika s brojem, naslovom i izvorom

- **Slika 1. bez naslova 1** `jump` _(.body › #toc › .tocbox)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 1381→2818) [snimka](snimke/E0614-poslije.png)
**Stanje S70** — alatna traka › Umetni ▾ → izbornik › insPrikaz Tablica s brojem i izvorom

- **+ Stupac** `pkDo` _(.tiptap › .prikaz › .pk-bar)_ → Tekst u listu se mijenja (+4 znakova): dodano «1». Pomiče prikaz (scroll glavno: 1033→1960) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0615-poslije.png)
**Stanje S72** — alatna traka › Umetni ▾ → izbornik › insPrikaz Slika s brojem, naslovom i izvorom

- **Čitanje naglas i razvoj rječnika u prvim razredima Slika 1.…** _(.body › #ed)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». U glavnom dijelu (izvan teksta): dodano «3». Pomiče prikaz (scroll glavno: 1381→2473) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0618-poslije.png)
**Stanje S70** — alatna traka › Umetni ▾ → izbornik › insPrikaz Tablica s brojem i izvorom

- **− Redak** `pkDo` _(.tiptap › .prikaz › .pk-bar)_ → Tekst u listu se mijenja (+0 znakova): dodano «1». Pomiče prikaz (scroll glavno: 1113→2024) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0619-poslije.png)
**Stanje S76** — alatna traka › Umetni ▾ → izbornik › tbHole Za provjeru oznaka [?], vratite se poslije

- **[?] Čitanje naglas i razvoj rječnika u prvim razredima Uvod…** _(.body › #ed)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». U glavnom dijelu (izvan teksta): dodano «[?] Čitanje naglas i razvoj rječnika u prvim razredima», «1»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Pomiče prikaz (scroll glavno: 1300→2282) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0621-poslije.png)
**Stanje S72** — alatna traka › Umetni ▾ → izbornik › insPrikaz Slika s brojem, naslovom i izvorom

- **Odaberi sliku** `pkDo` _(.tiptap › .prikaz › .pk-drop)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». U glavnom dijelu (izvan teksta): dodano «3». Pomiče prikaz (scroll glavno: 1381→2072). Otvara odabir datoteke (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0622-poslije.png)
**Stanje S70** — alatna traka › Umetni ▾ → izbornik › insPrikaz Tablica s brojem i izvorom

- **− Stupac** `pkDo` _(.tiptap › .prikaz › .pk-bar)_ → Tekst u listu se mijenja (+0 znakova): dodano «1». Pomiče prikaz (scroll glavno: 777→1944) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0623-poslije.png)
**Stanje S72** — alatna traka › Umetni ▾ → izbornik › insPrikaz Slika s brojem, naslovom i izvorom

- **Ukloni** `pkDo` _(.tiptap › .prikaz › .pk-bar)_ → U lijevi panel: dodano «4 za riješiti · 2 označavate sami · 1 u redu», «Prikazi i fusnote (0)»; uklonjeno «5 za riješiti · 2 označavate sami · 0 u redu», «Tablica ili slika 1 ›», «Prikazi i fusnote (1)». U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (1)», «OSTALI IZVORI (4)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 17. U alatna traka: dodano «Naslov ▾»; uklonjeno «Slika ▾». Tekst u listu se mijenja (-88 znakova); uklonjeno «Slika 1.», «Odaberi sliku», «ili je povucite ovamo, ili zalijepite (Ctrl+V)», «Izvor:» i još 2. Obavijest: «Uklonjeno. Ctrl+Z vraća.». Mijenja se odabir u padajućem popisu (blockStyle=h2). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 1381→2162) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0626-poslije.png)
**Stanje S70** — alatna traka › Umetni ▾ → izbornik › insPrikaz Tablica s brojem i izvorom

- **Zaglavlje** `pkDo` _(.tiptap › .prikaz › .pk-bar)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Stanje elementa: aria-pressed true → false. Pomiče prikaz (scroll glavno: 1444→2158) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0627-poslije.png)
- **Boja ▾** `menu-pkfill` _(.tiptap › .prikaz › .pk-bar)_ → Otvara se izbornik/skočni prozor sa stavkama: «Boja #fba7a7», «Boja #fbcea7», «Boja #fbeaa7», «Boja #d1fba7» i još 49. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Tekst u listu se mijenja (+2 znakova): dodano «1». Pomiče prikaz (scroll glavno: 1113→2145) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0631-poslije.png)
- **Pruge** `pkDo` _(.tiptap › .prikaz › .pk-bar)_ → Tekst u listu se mijenja (+2 znakova): dodano «1». Stanje elementa: aria-pressed false → true. Pomiče prikaz (scroll glavno: 977→2103) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0634-poslije.png)
- **Spoji ▾** `menu-pkmerge` _(.tiptap › .prikaz › .pk-bar)_ → Otvara se izbornik/skočni prozor sa stavkama: «Spoji s ćelijom desno», «Spoji s ćelijom ispod», «Razdvoji». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Tekst u listu se mijenja (+2 znakova): dodano «1». Pomiče prikaz (scroll glavno: 1000→2094) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0637-poslije.png)
- **Položeno** `pkDo` _(.tiptap › .prikaz › .pk-bar)_ → Tekst u listu se mijenja (+27 znakova): dodano «Tablica 1.položena stranica u Wordu», «1»; uklonjeno «Tablica 1.». Stanje elementa: aria-pressed false → true. Pomiče prikaz (scroll glavno: 977→2141) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0641-poslije.png)
**Stanje S124** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › Premjesti poglavlje dolje ↓

- **1. Teorijski okvir 1** `jump` _(.body › #toc › .tocbox)_ → U desni panel: dodano «1. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 9; uklonjeno «2. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 1. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Pomiče prikaz (scroll glavno: 2259→2011) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E1169-poslije.jpg)
**Stanje S126** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › Premjesti poglavlje gore ↑

- **1.1. Rječnik i fonološka svjesnost 1** `jump` _(.body › #toc › .tocbox)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Mijenja se odabir u padajućem popisu (blockStyle=h3). Pomiče prikaz (scroll glavno: 1588→2045) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E1170-poslije.jpg)
**Stanje S128** — lijevi panel › Opcije poglavlja Analiza ⋯ → izbornik › Premjesti poglavlje gore ↑

- **2. Analiza 1** `jump` _(.body › #toc › .tocbox)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». U glavnom dijelu (izvan teksta): dodano «1». Pomiče prikaz (scroll glavno: 1644→2216) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E1171-poslije.jpg)
**Stanje S127** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › Premjesti poglavlje dolje ↓

- **3. Teorijski okvir 1** `jump` _(.body › #toc › .tocbox)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». U glavnom dijelu (izvan teksta): dodano «1». Pomiče prikaz (scroll glavno: 1685→2272) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E1172-poslije.jpg)
**Stanje S124** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › Premjesti poglavlje dolje ↓

- **2. Uvod 1** `jump` _(.body › #toc › .tocbox)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E1173-poslije.jpg)
**Stanje S126** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › Premjesti poglavlje gore ↑

- **Čitanje naglas i razvoj rječnika u prvim razredima Teorijsk…** _(.body › #ed)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Pomiče prikaz (scroll glavno: 1534→2286) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E1174-poslije.jpg)
**Stanje S128** — lijevi panel › Opcije poglavlja Analiza ⋯ → izbornik › Premjesti poglavlje gore ↑

- **3.1. Rječnik i fonološka svjesnost 1** `jump` _(.body › #toc › .tocbox)_ → U desni panel: dodano «3. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 11; uklonjeno «2. Analiza», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». U glavnom dijelu (izvan teksta): dodano «1». Mijenja se odabir u padajućem popisu (blockStyle=h3). Pomiče prikaz (scroll glavno: 1644→2338) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E1175-poslije.jpg)
**Stanje S129** — lijevi panel › Opcije poglavlja Analiza ⋯ → izbornik › Premjesti poglavlje dolje ↓

- **3. Zaključak 1** `jump` _(.body › #toc › .tocbox)_ → U desni panel: dodano «3. Zaključak»; uklonjeno «4. Analiza». Pomiče prikaz (scroll glavno: 2607→2490) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E1178-poslije.jpg)
- **4. Analiza 1** `jump` _(.body › #toc › .tocbox)_ → U desni panel: dodano «4. Analiza»; uklonjeno «3. Zaključak». Pomiče prikaz (scroll glavno: 2490→2607) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E1180-poslije.jpg)
**Stanje S132** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → lijevi panel › railAcc Odloženo (1) ▸ → lijevi panel › unstash vrati

- **Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…** _(.body › #ed)_ → U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», «Autor C (2017)», «Jezični razvoj u školi» i još 9. U alatna traka: dodano «Naslov ▾», «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Mijenja se odabir u padajućem popisu (blockStyle=h3). Pomiče prikaz (scroll glavno: 2161→2326) [snimka](snimke/E1189-poslije.jpg)
**Stanje S137** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hLevel Spusti razinu (podnaslov)

- **0.1. Uvod 1** `jump` _(.body › #toc › .tocbox)_ → U alatna traka: dodano «Naslov ▾», «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…», «označeno: 32 riječi». Mijenja se odabir u padajućem popisu (blockStyle=h3). Pomiče prikaz (scroll glavno: 2161→2006) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E1193-poslije.jpg)
**Stanje S138** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › hLevel Spusti razinu (podnaslov)

- **1.1. Teorijski okvir 1** `jump` _(.body › #toc › .tocbox)_ → U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (3)», «OSTALI IZVORI (2)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», «NIJE CITIRANO (2)», «Autor B (2021)» i još 5. U alatna traka: dodano «Naslov ▾», «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». U glavnom dijelu (izvan teksta): dodano «1». Mijenja se odabir u padajućem popisu (blockStyle=h3). Pomiče prikaz (scroll glavno: 0→1572) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E1197-poslije.jpg)
- **1.2. Rječnik i fonološka svjesnost 1** `jump` _(.body › #toc › .tocbox)_ → U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (3)», «OSTALI IZVORI (2)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», «NIJE CITIRANO (2)», «Autor B (2021)» i još 5. U alatna traka: dodano «Naslov ▾», «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». U glavnom dijelu (izvan teksta): dodano «1». Mijenja se odabir u padajućem popisu (blockStyle=h3). Pomiče prikaz (scroll glavno: 0→1667) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E1201-poslije.jpg)
**Stanje S144** — lijevi panel › Opcije poglavlja Analiza ⋯ → izbornik › hLevel Spusti razinu (podnaslov)

- **2.2. Analiza 1** `jump` _(.body › #toc › .tocbox)_ → U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», «Autor C (2017)», «Jezični razvoj u školi» i još 9. U alatna traka: dodano «Naslov ▾», «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Mijenja se odabir u padajućem popisu (blockStyle=h3). Pomiče prikaz (scroll glavno: 0→1853) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E1203-poslije.jpg)
**Stanje S146** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hOnly Prikaži samo ovo poglavlje

- **Prikaži cijeli rad** `showAll` _(.body › #banner › .banner)_ → Tekst u listu se mijenja (+611 znakova): dodano «Čitanje naglas i razvoj rječnika u prvim razredima», «Teorijski okvir», «Rječnik i fonološka svjesnost», «Više autora tvrdi da redovito zajedničko čitanje proširuje …» i još 4. Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 2201→456) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E1204-poslije.jpg)
- **Uvod Čitanje naglas u razredu često se opisuje kao jednosta…** _(.body › #ed)_ → U alatna traka: uklonjeno «označeno: 32 riječi». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2201→2113) [snimka](snimke/E1209-poslije.jpg)

### Desni panel (163)

**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **Pregled** `rpTab=pre` _(.body)_ → U desni panel: dodano «IMA POSLA», «!», «Provjere u tekstu», «duge rečenice, tvrdnje bez izvora, razgovorni izrazi» i još 16; uklonjeno «+ Izvor», «Uvezi», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)» i još 23. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Stanje elementa: aria-selected false → true _(otvara stanje S43)_ [snimka](snimke/E0084-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **Izvori** `rpTab=src` _(.body)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S44)_ [snimka](snimke/E0085-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **Komentari2** `rpTab=cmt` _(.body)_ → U desni panel: dodano «čeka doradu», «runda 1 · rok 24. 11. 2026.», «Stanje rada ›», «Riješi redom (2)» i još 27; uklonjeno «+ Izvor», «Uvezi», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)» i još 23. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Stanje elementa: aria-selected false → true [snimka](snimke/E0086-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **Mentor** `rpTab=rad` _(.body)_ → U desni panel: dodano «Stanje rada», «Rad je kod Vas: dorada», «rok 24. 11. 2026. (prije 6 dana) · 2 obvezna komentara otvo…», «Sljedeća etapa: Prvo poglavlje» i još 27; uklonjeno «+ Izvor», «Uvezi», «Ovo poglavlje», «Cijeli rad» i još 26. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Stanje elementa: aria-selected false → true _(otvara stanje S45)_ [snimka](snimke/E0088-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **Asistent** `rpTab=ai` _(.body)_ → U desni panel: dodano «AI osigurava», «Fakultet», «Promijeni», «AI je dobrovoljan. Tekst odlazi pružatelju tek kad pokrenet…» i još 18; uklonjeno «+ Izvor», «Uvezi», «Ovo poglavlje», «Cijeli rad» i još 8. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Stanje elementa: aria-selected false → true _(otvara stanje S46)_ [snimka](snimke/E0089-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **Prilagodi desni panel** `rpCfg` _(.body)_ → Otvara se dijalog «Prilagodi desni panel»; gumbi: «Kartice Kartice u jednom redu: Izvori, Komentari, Pregled, …», «Uz tekst Bez kartica. Panel prati poglavlje u kojem pišete;…», «Ikone uz rub Uska traka s ikonama. Panel se otvori na klik …», «Isti raspored» i još 15. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S47)_ [snimka](snimke/E0090-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **+ Izvor** `quick` _(.body › .row)_ → Otvara se dijalog «Brzi izvor»; polja: «DOI, ISBN ili naslov», «Vrsta», «Autor u navodu», «Autori u literaturi» i još 4; gumbi: «Dohvati podatke», «Skeniraj crtični kod», «Odustani», «Samo u Literaturu» i još 1. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=knjiga) _(otvara stanje S48)_ [snimka](snimke/E0091-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **Uvezi** `impOpen` _(.body › .row)_ → U desni panel: dodano «Uvoz literature», «Zalijepite BibTeX ili RIS zapis (izvoz iz Zotera, Mendeleya…», «Ili odaberite datoteku .bib / .ris», «Uvezi» i još 58; uklonjeno «Ovo poglavlje», «Cijeli rad», «U OVOM POGLAVLJU (1)», «1×» i još 2. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S49)_ [snimka](snimke/E0093-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **Cijeli rad** `rpScope=all` _(.body › .rpscope › .seg)_ → U desni panel: uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.». U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0094-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **Ovo poglavlje** `rpScope=ch` _(.body › .rpscope › .seg)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0095-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **Autor C (2017) Jezični razvoj u školi** `srcOpen` _(.body › .rps › .rps-r)_ → U desni panel: dodano «knjiga», «u radu 1× ›», «Uredi», «Ukloni» i još 9. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Stanje elementa: aria-expanded false → true _(otvara stanje S50)_ [snimka](snimke/E0097-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **Pokaži** `jump` _(.body › .card › .row)_ → U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», «Autor C (2017)», «Jezični razvoj u školi» i još 9. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=p). Pomiče prikaz (scroll glavno: 0→1625) [snimka](snimke/E0098-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **Poveži s izvorom** `plainLink` _(.body › .card › .row)_ → U lijevi panel: dodano «Što još (3)», «3 za riješiti · 2 označavate sami · 2 u redu», «137 / 2 000 riječi · još 0 dana»; uklonjeno «Što još (4)», «4 za riješiti · 2 označavate sami · 1 u redu», «Navod bez izvora 1 ›», «140 / 2 000 riječi · još 0 dana». U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (3)», «OSTALI IZVORI (2)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 9. U alatna traka: dodano «4», «Navod ▾», «137 / 2000 do 2500 riječi · ≈ 1 str.»; uklonjeno «1», «5», «140 / 2000 do 2500 riječi · ≈ 1 str.». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Navod je povezan s izvorom.». Mijenja se odabir u padajućem popisu (blockStyle=p). Element nestaje nakon klika _(otvara stanje S51)_ [snimka](snimke/E0099-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **Citiraj** `citeIns` _(.body › .rps › .rps-r)_ → U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječi · još 0 dana». U alatna traka: dodano «1», «4», «108 / 2000 do 2500 riječi · ≈ 1 str.», «1 za provjeru»; uklonjeno «2», «5», «140 / 2000 do 2500 riječi · ≈ 1 str.», «2 za provjeru» i još 1. Tekst u listu se mijenja (-194 znakova): dodano «(Autor C, 2017)»; uklonjeno «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…» _(otvara stanje S52)_ [snimka](snimke/E0101-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **Autor A (2019b) Naslov knjige** `srcOpen` _(.body › .rps › .rps-r)_ → U desni panel: dodano «knjiga», «u radu 1× ›», «Uredi», «Ukloni» i još 9. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Stanje elementa: aria-expanded false → true _(otvara stanje S53)_ [snimka](snimke/E0102-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **Citiraj** `citeIns` _(.body › .rps › .rps-r)_ → Tekst u listu se mijenja (+16 znakova): dodano «(Autor C, 2017) Čitanje naglas i razvoj rječnika u prvim ra…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima» [snimka](snimke/E0104-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **MZO (2023) Kurikulum nastavnoga predmeta Hrvatski jezik** `srcOpen` _(.body › .rps › .rps-r)_ → U desni panel: dodano «institucijski autor», «u radu 1× ›», «Uredi», «Ukloni» i još 9. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Stanje elementa: aria-expanded false → true _(otvara stanje S54)_ [snimka](snimke/E0105-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **OSTALI IZVORI (4)** _(.body › .rpd)_ → U desni panel: dodano «Autor A (2019b)», «Naslov knjige», «1×», «Citiraj» i još 10. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S55)_ [snimka](snimke/E0106-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **+ Preporuči izvor** `s2Rec` _(.body › .row)_ → Otvara se dijalog «Preporuči izvor»; polja: «Prezime, Ime (godina) Naslov. Mjesto: Nakladnik»; gumbi: «Odustani», «Pošalji studentu». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». U glavnom dijelu (izvan teksta): dodano «1»; uklonjeno «Podaci za naslovnicu», «Pravilo fakulteta: Provjeriti vanjsku i unutarnju naslovnu …». Fokus prelazi na polje input#askV _(otvara stanje S56)_ [snimka](snimke/E0107-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **Autor B (2021) Naslov članka** `srcOpen` _(.body › .rps › .rps-r)_ → U desni panel: dodano «članak», «nije citirano», «Uredi», «Ukloni» i još 6. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Stanje elementa: aria-expanded false → true _(otvara stanje S57)_ [snimka](snimke/E0108-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **Citiraj** `citeIns` _(.body › .rps › .rps-r)_ → Tekst u listu se mijenja (+12 znakova): dodano «(MZO, 2023) Čitanje naglas i razvoj rječnika u prvim razred…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima» [snimka](snimke/E0109-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **STANJE LITERATURE** _(.body › .rpd)_ → U desni panel: dodano «Navodi s priloženom potvrdom: 0 od 1», «Pregled literature», «OBVEZNA LITERATURA KOLEGIJA (2)», «SLIKA LITERATURE». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S58)_ [snimka](snimke/E0110-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **Pregled literature** `s2LitView` _(.body › .row)_ → Otvara se dijalog «Pregled literature»; gumbi: «Autor A (2019b) Naslov knjige knjiga 1», «Autor A (2019a) Čitanje naglas u razrednoj nastavi članak 0», «Autor B (2021) Naslov članka članak 0», «Autor C (2017) Jezični razvoj u školi knjiga 1» i još 3. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» _(otvara stanje S59)_ [snimka](snimke/E0111-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **Citiraj** `citeIns` _(.body › .rps › .rps-r)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+16 znakova): dodano «(Autor B, 2021) Čitanje naglas i razvoj rječnika u prvim ra…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Pomiče prikaz (scroll glavno: 0→1210) [snimka](snimke/E0112-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **Započni sesiju pisanja** `sessNew` _(.body › #pfoot)_ → Otvara se dijalog «Sesija pisanja»; gumbi: «150», «300», «500», «bez cilja» i još 5. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S60)_ [snimka](snimke/E0113-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **Autor A (2019a) Čitanje naglas u razrednoj nastavi** `srcOpen` _(.body › .rps › .rps-r)_ → U desni panel: dodano «članak», «nije citirano», «Uredi», «Ukloni» i još 6. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Stanje elementa: aria-expanded false → true _(otvara stanje S61)_ [snimka](snimke/E0114-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **Citiraj** `citeIns` _(.body › .rps › .rps-r)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+17 znakova): dodano «(Autor A, 2019a) Čitanje naglas i razvoj rječnika u prvim r…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Pomiče prikaz (scroll glavno: 0→1300) [snimka](snimke/E0115-poslije.png)
**Stanje S09** — Označen odlomak u listu (trostruki klik) → alatna traka › Za provjeru ?

- **OSTALI IZVORI (5)** _(.body › .rpd)_ → U desni panel: dodano «Autor A (2019b)», «Naslov knjige», «1×», «Citiraj» i još 13. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S68)_ [snimka](snimke/E0133-poslije.png)
**Stanje S14** — Označen odlomak u listu (trostruki klik) → alatna traka › Navodi bez izvora 1

- **OSTALI IZVORI (3)** _(.body › .rpd)_ → U desni panel: dodano «Autor B (2021)», «Naslov članka», «Citiraj», «Autor C (2017)» i još 6. Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S79)_ [snimka](snimke/E0163-poslije.png)
**Stanje S24** — lijevi panel › nxGo Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, prvi u 1. U

- **Stanje rada ›** `rpTab=rad` _(.body › .c2st)_ → U desni panel: dodano «Stanje rada», «Rad je kod Vas: dorada», «rok 24. 11. 2026. (prije 6 dana) · 2 obvezna komentara otvo…», «Sljedeća etapa: Prvo poglavlje» i još 27; uklonjeno «čeka doradu», «runda 1 · rok 24. 11. 2026.», «Stanje rada ›», «Riješi redom (2)» i još 30. Element nestaje nakon klika [snimka](snimke/E0284-poslije.png)
- **Riješi redom (2)** `walkStart` _(.body)_ → U desni panel: dodano «Komentar 1 od 2», «Završi», «Što ste promijenili (ide mentoru uz doradu)», «Riješeno, dalje» i još 2; uklonjeno «čeka doradu», «runda 1 · rok 24. 11. 2026.», «Stanje rada ›», «Riješi redom (2)» i još 22. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 1608→2047) _(otvara stanje S110)_ [snimka](snimke/E0287-poslije.png)
- **Više** _(.body › .row › .c2more)_ → U desni panel: dodano «Povijest rundi», «Ispis za konzultacije», «Što sam promijenio/la», «Dnevnik». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 1552→2045) _(otvara stanje S111)_ [snimka](snimke/E0289-poslije.png)
- **Uz tekst** `m3Align` _(.body › .row)_ → U desni panel: dodano «Vide se komentari uz dio teksta koji je na zaslonu.»; uklonjeno «Poravnaj komentare s mjestom u tekstu.». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Stanje elementa: aria-pressed false → true. Pomiče prikaz (scroll glavno: 1608→2045) [snimka](snimke/E0292-poslije.png)
- **često se opisuje kao** `cmFocus` _(.body › .card)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 1658→2046) [snimka](snimke/E0295-poslije.png)
- **Prihvati** `suggOk` _(.card › .sugg › .row)_ → U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 1 otvoren komentar, pr…», «Komentar 1 ›», «1 za popraviti», «139 / 2 000 riječi · još 0 dana»; uklonjeno «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Komentar 2 ›», «2 za popraviti», «140 / 2 000 riječi · još 0 dana». U desni panel: dodano «Komentari1», «Riješi redom (1)», «riješeno», «opisuje se kao» i još 2; uklonjeno «Komentari2», «Riješi redom (2)», «često se opisuje kao», «Prihvati» i još 5. U alatna traka: dodano «1», «4», «139 / 2000 do 2500 riječi · ≈ 1 str.»; uklonjeno «2», «5», «140 / 2000 do 2500 riječi · ≈ 1 str.». Tekst u listu se mijenja (-6 znakova): dodano «Čitanje naglas u razredu opisuje se kao jednostavna i jefti…»; uklonjeno «Čitanje naglas u razredu često se opisuje kao jednostavna i…». Obavijest: «Prijedlog je unesen u tekst.». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 1608→2047, desno: 43→4) _(otvara stanje S112)_ [snimka](snimke/E0298-poslije.png)
- **Odbij** `suggNo` _(.card › .sugg › .row)_ → U desni panel: dodano «Prijedlog je odbijen.»; uklonjeno «Prihvati», «Odbij». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 1608→2047, desno: 43→36) [snimka](snimke/E0301-poslije.png)
- **Odgovori** `rpOpen` _(.body › .card › .row)_ → U desni panel: dodano «Pošalji», «Odustani»; uklonjeno «Odgovori», «Označi riješeno», «Trebam pojašnjenje», «Ne slažem se». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 1608→2047). Fokus prelazi na polje textarea#rpText[Odgovor] _(otvara stanje S113)_ [snimka](snimke/E0305-poslije.png)
- **Označi riješeno** `cmResolve` _(.body › .card › .row)_ → Otvara se dijalog «Riješeno bez izmjene odlomka»; polja: «Zašto tekst ostaje kakav jest? (neobavezno)», «Npr. službena definicija iz zakona.»; gumbi: «Odustani», «Označi riješeno». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 1552→2046). Fokus prelazi na polje textarea#askV[Npr. službena definicija iz zakona.] _(otvara stanje S114)_ [snimka](snimke/E0308-poslije.png)
- **Trebam pojašnjenje** `c2Quick=Trebam pojašnjenje: ` _(.body › .card › .row)_ → U desni panel: dodano «Pošalji», «Odustani»; uklonjeno «Odgovori», «Označi riješeno», «Trebam pojašnjenje», «Ne slažem se». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 1608→2045). Fokus prelazi na polje textarea#rpText[Odgovor] [snimka](snimke/E0312-poslije.png)
- **Ne slažem se** `c2Quick=Ne slažem se, jer ` _(.body › .card › .row)_ → U desni panel: dodano «Pošalji», «Odustani»; uklonjeno «Odgovori», «Označi riješeno», «Trebam pojašnjenje», «Ne slažem se». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Pomiče prikaz (scroll glavno: 1702→2047). Fokus prelazi na polje textarea#rpText[Odgovor] [snimka](snimke/E0315-poslije.png)
- **redovito zajedničko čitanje proširuje rječnik djeteta** `cmFocus` _(.body › .card)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 1608→2311) [snimka](snimke/E0319-poslije.png)
- **Pravilo: Navod sa stranicom** `rule` _(.body › .card)_ → U desni panel: dodano «Doslovni navod i preuzeta tvrdnja navode stranicu izvora, k…». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 1608→2047) [snimka](snimke/E0322-poslije.png)
- **Odgovori** `rpOpen` _(.body › .card › .row)_ → U desni panel: dodano «Pošalji», «Odustani»; uklonjeno «Odgovori», «Označi riješeno», «Trebam pojašnjenje», «Ne slažem se». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 1552→2047). Fokus prelazi na polje textarea#rpText[Odgovor] _(otvara stanje S117)_ [snimka](snimke/E0326-poslije.png)
- **Označi riješeno** `cmResolve` _(.body › .card › .row)_ → Otvara se dijalog «Riješeno bez izmjene odlomka»; polja: «Zašto tekst ostaje kakav jest? (neobavezno)», «Npr. službena definicija iz zakona.»; gumbi: «Odustani», «Označi riješeno». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 1658→2046). Fokus prelazi na polje textarea#askV[Npr. službena definicija iz zakona.] [snimka](snimke/E0330-poslije.png)
- **Trebam pojašnjenje** `c2Quick=Trebam pojašnjenje: ` _(.body › .card › .row)_ → U desni panel: dodano «Pošalji», «Odustani»; uklonjeno «Odgovori», «Označi riješeno», «Trebam pojašnjenje», «Ne slažem se». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 1608→2047). Fokus prelazi na polje textarea#rpText[Odgovor] [snimka](snimke/E0333-poslije.png)
- **Ne slažem se** `c2Quick=Ne slažem se, jer ` _(.body › .card › .row)_ → U desni panel: dodano «Pošalji», «Odustani»; uklonjeno «Odgovori», «Označi riješeno», «Trebam pojašnjenje», «Ne slažem se». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 1608→2047). Fokus prelazi na polje textarea#rpText[Odgovor] [snimka](snimke/E0337-poslije.png)
**Stanje S43** — desni panel › Pregled

- **! Provjere u tekstu duge rečenice, tvrdnje bez izvora, razg…** `rpPre=chk` _(.body)_ → U desni panel: dodano «‹ Pregled», «Provjere», «5 mjesta za pogledati. Ništa od ovoga ne blokira predaju.», «ZA PROVJERU (2)» i još 7; uklonjeno «IMA POSLA», «!», «Provjere u tekstu», «duge rečenice, tvrdnje bez izvora, razgovorni izrazi» i još 16. Element nestaje nakon klika [snimka](snimke/E0427-poslije.png)
**Stanje S45** — desni panel › Mentor i predaja Mentor

- **Riješi redom** `walkStart` _(.body › .card › .row)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→1488) [snimka](snimke/E0429-poslije.png)
**Stanje S43** — desni panel › Pregled

- **! Struktura naslova 2** `rpPre=str` _(.body)_ → U desni panel: dodano «‹ Pregled», «Naslovi i raspored poglavlja, za pogledati.», «2. Teorijski okvir», «ima samo jedno potpoglavlje; dijeli se na dva ili više, ili…» i još 2; uklonjeno «IMA POSLA», «!», «Provjere u tekstu», «duge rečenice, tvrdnje bez izvora, razgovorni izrazi» i još 15. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika [snimka](snimke/E0430-poslije.png)
**Stanje S46** — Označen odlomak u listu (trostruki klik) → desni panel › Asistent

- **Promijeni** `aiSrcOpen` _(.body › .rpai-line)_ → U desni panel: dodano «Zatvori», «Fakultet ima svoj ugovor s pružateljem. Vas ne košta ništa.…», «Osigurava fakultet, bez troška za Vas», «Fakultet» i još 26; uklonjeno «Promijeni», «AI je dobrovoljan. Tekst odlazi pružatelju tek kad pokrenet…». Mijenja se odabir u padajućem popisu (blockStyle=p,aiProv=Mistral (EU)). Element nestaje nakon klika [snimka](snimke/E0432-poslije.png)
**Stanje S45** — desni panel › Mentor i predaja Mentor

- **Pošalji doradu** `sendReview` _(.body › .card › .row)_ → Otvara se dijalog «Pošalji doradu na pregled»; polja: «Poruka mentoru (neobavezno): na što želite komentar i što j…», «npr. Molim komentar na teorijski okvir. Analizu još pišem.»; gumbi: «Odustani», «Pošalji». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0433-poslije.png)
**Stanje S43** — desni panel › Pregled

- **U REDU (7)** _(.body › .rpd)_ → U desni panel: dodano «Ponavljanja», «✓», «Dosljednost», «u redu» i još 18. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0434-poslije.png)
**Stanje S45** — desni panel › Mentor i predaja Mentor

- **Podrijetlo teksta** `m3Prov` _(.body › .row)_ → Otvara se dijalog «Podrijetlo teksta»; polja: «Bilježi ritam tipkanja»; gumbi: «Čitanje naglas i razvoj rječnika u prvim razredima», «Uvod», «Čitanje naglas u razredu često se opisuje kao jednostavna i…», «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…» i još 9. Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0436-poslije.png)
**Stanje S46** — Označen odlomak u listu (trostruki klik) → desni panel › Asistent

- **Lektura pravopis i gramatika Vašeg teksta, izmjene su označ…** `aiPick=lekt` _(.body › .rpai-g)_ → U desni panel: dodano «‹ Svrhe», «Vaš tekst (označeni tekst ili odlomak s kursorom)», «Može i ovako», «Samo pravopis i interpunkcija» i još 3; uklonjeno «ČIME VAM POMOĆNIK SMIJE POMOĆI», «pravopis i gramatika Vašeg teksta, izmjene su označene», «Prijevod», «prijevod ulomka izvora ili Vašeg sažetka» i još 9. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Element nestaje nakon klika [snimka](snimke/E0437-poslije.png)
**Stanje S43** — desni panel › Pregled

- **Nacrt prva rečenica svakog odlomka, s brojem riječi i navoda** `rpPre=ro` _(.body)_ → U desni panel: dodano «‹ Pregled», «Poslušaj», «čita od kursora naglas», «Prva rečenica svakog odlomka. Ako se ovako čita kao argumen…» i još 15; uklonjeno «IMA POSLA», «!», «Provjere u tekstu», «duge rečenice, tvrdnje bez izvora, razgovorni izrazi» i još 15. Element nestaje nakon klika [snimka](snimke/E0438-poslije.png)
**Stanje S45** — desni panel › Mentor i predaja Mentor

- **Usporedi predaje** `m3Hist` _(.body › .row)_ → Otvara se dijalog «Usporedi predaje»; polja: «Od Prva predaja na pregled · 15. 11. 2026. Trenutna verzija…», «Do Prva predaja na pregled · 15. 11. 2026. Trenutna verzija…», «Samo promjene»; gumbi: «Prva predaja na pregled 15. 11. 2026.», «Trenutna verzija sada», «Od Prva predaja na pregled · 15. 11. 2026. Trenutna verzija…», «Do Prva predaja na pregled · 15. 11. 2026. Trenutna verzija…» i još 2. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=hmx3sz7kc0,=now) [snimka](snimke/E0439-poslije.png)
**Stanje S46** — Označen odlomak u listu (trostruki klik) → desni panel › Asistent

- **Prijevod prijevod ulomka izvora ili Vašeg sažetka** `aiPick=prij` _(.body › .rpai-g)_ → U desni panel: dodano «‹ Svrhe», «Tekst za prijevod (označeni tekst ili odlomak s kursorom)», «Na koji jezik», «engleski» i još 4; uklonjeno «ČIME VAM POMOĆNIK SMIJE POMOĆI», «Lektura», «pravopis i gramatika Vašeg teksta, izmjene su označene», «prijevod ulomka izvora ili Vašeg sažetka» i još 9. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Element nestaje nakon klika [snimka](snimke/E0440-poslije.png)
**Stanje S43** — desni panel › Pregled

- **Šavovi kraj jednog i početak sljedećeg poglavlja** `rpPre=sav` _(.body)_ → U desni panel: dodano «‹ Pregled», «Kraj jednog i početak sljedećeg poglavlja. Čita li se drugo…», «Kraj: 1. Uvod», «Rad se oslanja na tri skupine izvora, a podatke o broju sat…» i još 10; uklonjeno «IMA POSLA», «!», «Provjere u tekstu», «duge rečenice, tvrdnje bez izvora, razgovorni izrazi» i još 15. Element nestaje nakon klika [snimka](snimke/E0442-poslije.png)
**Stanje S45** — desni panel › Mentor i predaja Mentor

- **Vremenska crta** `m2Time` _(.body › .row)_ → Otvara se dijalog «Vremenska crta rada»; gumbi: «Zatvori». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0443-poslije.png)
**Stanje S46** — Označen odlomak u listu (trostruki klik) → desni panel › Asistent

- **Traženje literature ključne riječi i gdje tražiti; naslove …** `aiPick=lit` _(.body › .rpai-g)_ → U desni panel: dodano «‹ Svrhe», «Tema ili pitanje», «Može i ovako», «Samo izvori na hrvatskom» i još 3; uklonjeno «ČIME VAM POMOĆNIK SMIJE POMOĆI», «Lektura», «pravopis i gramatika Vašeg teksta, izmjene su označene», «Prijevod» i još 9. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Element nestaje nakon klika. Fokus prelazi na polje textarea#aiIn[npr. postindustrijska tranzicija lučkih gradova] [snimka](snimke/E0444-poslije.png)
**Stanje S43** — desni panel › Pregled

- **Pojmovnik pojmovi i kratice rada** `rpPre=poj` _(.body)_ → U desni panel: dodano «‹ Pregled», «Pojam definirate jednom. Ductura pazi da ga koristite tek n…», «rječnik», «Broj riječi koje dijete razumije i aktivno koristi.» i još 15; uklonjeno «Ovo poglavlje», «Cijeli rad», «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «IMA POSLA» i još 18. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika [snimka](snimke/E0445-poslije.png)
**Stanje S45** — desni panel › Mentor i predaja Mentor

- **ETAPE · 2 OD 5 ODOBRENO** _(.body › .rpd)_ → U desni panel: dodano «Mentor: Nastavnik A. Mentor dobiva obavijest, a tekst se sp…», «✓», «Prijava teme», «odobreno 20. 10.» i još 12. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0447-poslije.png)
**Stanje S43** — desni panel › Pregled

- **✓ Promjene od zadnjeg slanja u redu** `rpPre=chg` _(.body)_ → U desni panel: dodano «‹ Pregled», «Što je mijenjano otkad je rad zadnji put poslan mentoru (ru…», «Od zadnjeg slanja ništa nije mijenjano.», «Usporedba teksta»; uklonjeno «IMA POSLA», «!», «Provjere u tekstu», «duge rečenice, tvrdnje bez izvora, razgovorni izrazi» i još 15. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika [snimka](snimke/E0448-poslije.png)
**Stanje S46** — Označen odlomak u listu (trostruki klik) → desni panel › Asistent

- **Formatiranje podatke o izvoru složi u traženi oblik** `aiPick=form` _(.body › .rpai-g)_ → U desni panel: dodano «‹ Svrhe», «Podaci o izvoru», «Pružatelju se šalje samo tekst iz ovog polja i svrha. Ostat…», «Pošalji pomoćniku»; uklonjeno «ČIME VAM POMOĆNIK SMIJE POMOĆI», «Lektura», «pravopis i gramatika Vašeg teksta, izmjene su označene», «Prijevod» i još 9. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Element nestaje nakon klika. Fokus prelazi na polje textarea#aiIn[autor, godina, naslov, nakladnik…] [snimka](snimke/E0449-poslije.png)
**Stanje S45** — desni panel › Mentor i predaja Mentor

- **PORUKE** _(.body › .rpd)_ → U desni panel: dodano «Kratke poruke koje nisu komentar uz tekst. Ostaju uz rad.», «Pošalji». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0451-poslije.png)
**Stanje S43** — desni panel › Pregled

- **Sažetak rada na jednoj stranici** `r2Digest` _(.body › .row)_ → Otvara se dijalog «Sažetak rada»; gumbi: «Kopiraj», «Zatvori». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0452-poslije.png)
**Stanje S46** — Označen odlomak u listu (trostruki klik) → desni panel › Asistent

- **Pravila fakulteta kako se navodi, oblikuje i predaje; odgov…** `aiPick=prav` _(.body › .rpai-g)_ → U desni panel: dodano «‹ Svrhe», «Vaše pitanje», «Može i ovako», «Navedi primjer oblika» i još 4; uklonjeno «ČIME VAM POMOĆNIK SMIJE POMOĆI», «Lektura», «pravopis i gramatika Vašeg teksta, izmjene su označene», «Prijevod» i još 9. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Element nestaje nakon klika. Pomiče prikaz (scroll desno: 6→0). Fokus prelazi na polje textarea#aiIn[npr. kako se navodi poglavlje u zborniku?] [snimka](snimke/E0453-poslije.png)
**Stanje S45** — desni panel › Mentor i predaja Mentor

- **KONZULTACIJE** _(.body › .rpd)_ → U desni panel: dodano «Termini», «Nema dogovorenih termina.», «Zatraži konzultacije», «Zapisnik (vide ga student i mentor)» i još 10. Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0454-poslije.png)
**Stanje S46** — Označen odlomak u listu (trostruki klik) → desni panel › Asistent

- **Transkripcija uskoro snimka intervjua u tekst** `aiPick=trans` _(.body › .rpai-g)_ → U desni panel: dodano «‹ Svrhe», «Transkripcija», «Transkripcija snimke traži poslužitelj i dolazi s njim. Dik…»; uklonjeno «ČIME VAM POMOĆNIK SMIJE POMOĆI», «Lektura», «pravopis i gramatika Vašeg teksta, izmjene su označene», «Prijevod» i još 10. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Element nestaje nakon klika. Pomiče prikaz (scroll desno: 6→0) [snimka](snimke/E0457-poslije.png)
**Stanje S45** — desni panel › Mentor i predaja Mentor

- **KAKO MENTOR RADI** _(.body › .rpd)_ → U desni panel: dodano «Odgovaram unutar pet radnih dana. Šaljite cijela poglavlja,…». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0458-poslije.png)
- **Sažetak, Summary i ključne riječi nije napisan · pišu se u …** `m2Abs` _(.body)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→1890) [snimka](snimke/E0461-poslije.png)
**Stanje S46** — Označen odlomak u listu (trostruki klik) → desni panel › Asistent

- **NIJE UKLJUČENO ZA OVAJ ZADATAK (6)** _(.body › .rpd)_ → U desni panel: dodano «Objašnjenje pojma», «kratko objašnjenje koje sami provjerite u izvoru», «Brainstorming», «pomoćnik Vas pita, ne daje gotove ideje» i još 9. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0462-poslije.png)
**Stanje S45** — desni panel › Mentor i predaja Mentor

- **IZJAVE, UVOZ I POVIJEST** _(.body › .rpd)_ → U desni panel: dodano «Uvoz postojećeg teksta», «Tekst napisan prije Ducture dobiva oznaku uvezeno i Vašu iz…», «Uvezi», «Izjava o korištenju AI-ja» i još 19. Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0465-poslije.png)
**Stanje S46** — Označen odlomak u listu (trostruki klik) → desni panel › Asistent

- **PRENESENO U RAD (0)** _(.body › .rpd)_ → U desni panel: dodano «Još ništa nije preneseno. Svaki prijenos bilježi se sa svrh…». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0466-poslije.png)
**Stanje S45** — desni panel › Mentor i predaja Mentor

- **OBRASCI FAKULTETA (1 OD 4)** _(.body › .rpd)_ → U desni panel: dodano «Prijava teme», «predano», «Izjava o izvornosti rada», «još nije predano» i još 5. Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0467-poslije.png)
**Stanje S46** — Označen odlomak u listu (trostruki klik) → desni panel › Asistent

- **RAZGOVORI (0)** _(.body › .rpd)_ → U desni panel: dodano «Nastavnik razgovor vidi tek ako ga priložite izjavi pri sla…». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0469-poslije.png)
**Stanje S45** — desni panel › Mentor i predaja Mentor

- **Proba predaje** `proba` _(.body › .row)_ → Otvara se dijalog «Proba predaje»; gumbi: «! Za provjeru: 2 Oznake poput [?] i [izvor] moraju biti rij…», «Otvori», «! Opseg je ispod zadanog 140 od najmanje 2000 riječi.», «! Poglavlje „Analiza” nema teksta Naslov bez teksta ispod s…» i još 9. Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0470-poslije.png)
**Stanje S46** — Označen odlomak u listu (trostruki klik) → desni panel › Asistent

- **KORIŠTENJE U OVOM RADU** _(.body › .rpd)_ → U desni panel: dodano «Pomoćnik u ovom radu još nije korišten.». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0472-poslije.png)
**Stanje S45** — desni panel › Mentor i predaja Mentor

- **Predaj rad** `submit` _(.body › .row)_ → Otvara se dijalog «Prije predaje»; gumbi: «Odustani», «Dalje». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0473-poslije.png)
**Stanje S46** — Označen odlomak u listu (trostruki klik) → desni panel › Asistent

- **IZJAVA O KORIŠTENJU AI-JA** _(.body › .rpd)_ → U desni panel: dodano «Izjava još nema što navesti. Ako ne koristite AI, to označi…». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0475-poslije.png)
**Stanje S45** — desni panel › Mentor i predaja Mentor

- **Izvezi ▾** `menu-export` _(.body › .row)_ → Otvara se izbornik/skočni prozor sa stavkama: «Pregled ispisa A4 po FPZG-u», «Kopiraj tekst rada», «LaTeX (.tex) za odsjeke koji ga traže». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0477-poslije.png)
- **NAKON PREDAJE I OBRANA** _(.body › .rpd)_ → U desni panel: dodano «predano referadi», «kod povjerenstva», «zakazan termin obrane», «obranjeno» i još 4. Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0480-poslije.png)
**Stanje S49** — Označen odlomak u listu (trostruki klik) → desni panel › impOpen Uvezi

- **Uvezi** `impRun` _(.body › .card › .row)_ → Obavijest: «Nije prepoznat nijedan BibTeX ili RIS zapis.» [snimka](snimke/E0481-poslije.png)
**Stanje S45** — desni panel › Mentor i predaja Mentor

- **PROTOTIP** _(.body › .rpd)_ → U desni panel: dodano «Sve se čuva samo u ovom pregledniku. Učitavanje primjera br…», «Učitaj izmišljeni primjer rada», «Novi prazan rad», «Vrati početni primjer». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0484-poslije.png)
**Stanje S49** — Označen odlomak u listu (trostruki klik) → desni panel › impOpen Uvezi

- **Odustani** `impCancel` _(.body › .card › .row)_ → U desni panel: dodano «Ovo poglavlje», «Cijeli rad», «U OVOM POGLAVLJU (1)», «1×» i još 2; uklonjeno «Uvoz literature», «Zalijepite BibTeX ili RIS zapis (izvoz iz Zotera, Mendeleya…», «Ili odaberite datoteku .bib / .ris», «Uvezi» i još 58. Element nestaje nakon klika. Pomiče prikaz (scroll desno: 24→0) [snimka](snimke/E0485-poslije.png)
**Stanje S50** — Označen odlomak u listu (trostruki klik) → desni panel › srcOpen Autor C (2017) Jezični razvoj u školi

- **u radu 1× ›** `citeNext` _(.rps › .rps-x › .meta)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2147) [snimka](snimke/E0487-poslije.png)
**Stanje S45** — desni panel › Mentor i predaja Mentor

- **KRITERIJI OCJENE · 0 OD 6** _(.body › .rpd)_ → U desni panel: dodano «Tema, cilj i istraživačko pitanje», «još nije ocijenjeno», «Struktura i logika izlaganja», «još nije ocijenjeno» i još 9. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0488-poslije.png)
**Stanje S49** — Označen odlomak u listu (trostruki klik) → desni panel › impOpen Uvezi

- **citirano 1× ›** `citeNext` _(.body › .card › .meta)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2320) [snimka](snimke/E0489-poslije.png)
**Stanje S50** — Označen odlomak u listu (trostruki klik) → desni panel › srcOpen Autor C (2017) Jezični razvoj u školi

- **Uredi** `srcEdit` _(.rps › .rps-x › .meta)_ → U desni panel: dodano «Uredi izvor», «Vrsta», «članak», «poglavlje» i još 67; uklonjeno «Ovo poglavlje», «Cijeli rad», «U OVOM POGLAVLJU (1)», «1×» i još 12. Mijenja se odabir u padajućem popisu (blockStyle=p,=knjiga). Element nestaje nakon klika [snimka](snimke/E0490-poslije.png)
**Stanje S49** — Označen odlomak u listu (trostruki klik) → desni panel › impOpen Uvezi

- **Citiraj** `citeIns` _(.body › .card › .row)_ → U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječi · još 0 dana». U desni panel: dodano «CITIRANO (2)», «citirano 2× ›», «NIJE CITIRANO (3)», «nije citirano» i još 1; uklonjeno «CITIRANO (3)», «citirano 1× ›», «citirano 1× ›», «NIJE CITIRANO (2)» i još 1. U alatna traka: dodano «1», «4», «Sprema se…», «108 / 2000 do 2500 riječi · ≈ 1 str.» i još 1; uklonjeno «2», «5», «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.» i još 2. Tekst u listu se mijenja (-193 znakova): dodano «(Autor A, 2019b)»; uklonjeno «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…» [snimka](snimke/E0493-poslije.png)
**Stanje S50** — Označen odlomak u listu (trostruki klik) → desni panel › srcOpen Autor C (2017) Jezični razvoj u školi

- **Ukloni** `srcDel` _(.rps › .rps-x › .meta)_ → Obavijest: «Izvor je citiran 1×. Kliknite Ukloni još jednom za potvrdu.» [snimka](snimke/E0495-poslije.png)
**Stanje S49** — Označen odlomak u listu (trostruki klik) → desni panel › impOpen Uvezi

- **Uredi** `srcEdit` _(.body › .card › .row)_ → U desni panel: dodano «Uredi izvor», «Vrsta», «poglavlje», «mrežni izvor» i još 10. Mijenja se odabir u padajućem popisu (blockStyle=p,=knjiga). Pomiče prikaz (scroll desno: 320→0) [snimka](snimke/E0498-poslije.png)
**Stanje S50** — Označen odlomak u listu (trostruki klik) → desni panel › srcOpen Autor C (2017) Jezični razvoj u školi

- **1 Rječnik se ovdje shvaća kao broj riječi koje dijete razum…** `jump` _(.rps › .rps-x › .rpplaces)_ → U alatna traka: dodano «Navod ▾»; uklonjeno «označeno: 32 riječi». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2147) [snimka](snimke/E0499-poslije.png)
**Stanje S49** — Označen odlomak u listu (trostruki klik) → desni panel › impOpen Uvezi

- **Ukloni** `srcDel` _(.body › .card › .row)_ → Obavijest: «Izvor je citiran 1×. Kliknite Ukloni još jednom za potvrdu.» [snimka](snimke/E0502-poslije.png)
**Stanje S50** — Označen odlomak u listu (trostruki klik) → desni panel › srcOpen Autor C (2017) Jezični razvoj u školi

- **Slikaj** `proofCam` _(.rps-x › .pfbox › .row)_ → Otvara odabir datoteke [snimka](snimke/E0503-poslije.png)
**Stanje S49** — Označen odlomak u listu (trostruki klik) → desni panel › impOpen Uvezi

- **Kopiraj navod** `copyCite` _(.body › .card › .row)_ → Obavijest: «Navod je kopiran.» [snimka](snimke/E0506-poslije.png)
**Stanje S50** — Označen odlomak u listu (trostruki klik) → desni panel › srcOpen Autor C (2017) Jezični razvoj u školi

- **Slika** `proofImg` _(.rps-x › .pfbox › .row)_ → Otvara odabir datoteke [snimka](snimke/E0507-poslije.png)
**Stanje S51** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → desni panel › plainLink Poveži s izvorom

- **OSTALI IZVORI (2)** _(.body › .rpd)_ → U desni panel: dodano «Autor C (2017)», «Jezični razvoj u školi», «1×», «Citiraj» i još 3. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0509-poslije.png)
**Stanje S49** — Označen odlomak u listu (trostruki klik) → desni panel › impOpen Uvezi

- **1 bilješka ▾** `srcOpen` _(.body › .card › .row)_ → U desni panel: dodano «1 bilješka ▴», «PDF nije priložen. Kad priložite PDF izvora, ovdje se prika…», «str. 14», «Zajedničko čitanje u predškolskoj dobi povezano je s većim …» i još 4; uklonjeno «1 bilješka ▾» [snimka](snimke/E0510-poslije.png)
**Stanje S50** — Označen odlomak u listu (trostruki klik) → desni panel › srcOpen Autor C (2017) Jezični razvoj u školi

- **PDF** `proofPdf` _(.rps-x › .pfbox › .row)_ → Otvara odabir datoteke [snimka](snimke/E0511-poslije.png)
**Stanje S49** — Označen odlomak u listu (trostruki klik) → desni panel › impOpen Uvezi

- **citirano 1× ›** `citeNext` _(.body › .card › .meta)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2147) [snimka](snimke/E0514-poslije.png)
**Stanje S50** — Označen odlomak u listu (trostruki klik) → desni panel › srcOpen Autor C (2017) Jezični razvoj u školi

- **Više** _(.rps › .rps-x › .rpd)_ → U desni panel: dodano «Stanje izvora», «Treba nabaviti», «Imam», «Pročitano» i još 7 [snimka](snimke/E0515-poslije.png)
**Stanje S49** — Označen odlomak u listu (trostruki klik) → desni panel › impOpen Uvezi

- **Citiraj** `citeIns` _(.body › .card › .row)_ → U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječi · još 0 dana». U alatna traka: dodano «1», «4», «Sprema se…», «108 / 2000 do 2500 riječi · ≈ 1 str.» i još 1; uklonjeno «2», «5», «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.» i još 2. Tekst u listu se mijenja (-194 znakova): dodano «(Autor C, 2017)»; uklonjeno «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…» [snimka](snimke/E0518-poslije.png)
**Stanje S53** — desni panel › srcOpen Autor A (2019b) Naslov knjige

- **2.1 Više autora tvrdi da redovito zajedničko čitanje prošir…** `jump` _(.rps › .rps-x › .rpplaces)_ → U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», «Autor C (2017)», «Jezični razvoj u školi» i još 9. U alatna traka: dodano «Navod ▾». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=p). Pomiče prikaz (scroll glavno: 0→1508, desno: 77→68) [snimka](snimke/E0519-poslije.png)
**Stanje S49** — Označen odlomak u listu (trostruki klik) → desni panel › impOpen Uvezi

- **Uredi** `srcEdit` _(.body › .card › .row)_ → U desni panel: dodano «Uredi izvor», «Vrsta», «poglavlje», «mrežni izvor» i još 10. Mijenja se odabir u padajućem popisu (blockStyle=p,=knjiga). Pomiče prikaz (scroll desno: 474→0) [snimka](snimke/E0522-poslije.png)
**Stanje S54** — desni panel › srcOpen MZO (2023) Kurikulum nastavnoga predmeta Hrvatski jezik

- **2.1 Kurikulum predviđa čitanje naglas kao redovitu aktivnos…** `jump` _(.rps › .rps-x › .rpplaces)_ → U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», «Autor C (2017)», «Jezični razvoj u školi» i još 9. U alatna traka: dodano «Navod ▾». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=p). Pomiče prikaz (scroll glavno: 0→1727, desno: 210→87) [snimka](snimke/E0523-poslije.png)
**Stanje S49** — Označen odlomak u listu (trostruki klik) → desni panel › impOpen Uvezi

- **Ukloni** `srcDel` _(.body › .card › .row)_ → Obavijest: «Izvor je citiran 1×. Kliknite Ukloni još jednom za potvrdu.» [snimka](snimke/E0525-poslije.png)
**Stanje S55** — Označen odlomak u listu (trostruki klik) → desni panel › OSTALI IZVORI (4)

- **Autor A (2019b) Naslov knjige** `srcOpen` _(.rpd › .rps › .rps-r)_ → U desni panel: dodano «knjiga», «u radu 1× ›», «Uredi», «Ukloni» i još 9. Stanje elementa: aria-expanded false → true [snimka](snimke/E0527-poslije.png)
**Stanje S49** — Označen odlomak u listu (trostruki klik) → desni panel › impOpen Uvezi

- **Kopiraj navod** `copyCite` _(.body › .card › .row)_ → Obavijest: «Navod je kopiran.» [snimka](snimke/E0529-poslije.png)
**Stanje S55** — Označen odlomak u listu (trostruki klik) → desni panel › OSTALI IZVORI (4)

- **Citiraj** `citeIns` _(.rpd › .rps › .rps-r)_ → U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječi · još 0 dana». U desni panel: uklonjeno «1×». U alatna traka: dodano «1», «4», «Sprema se…», «108 / 2000 do 2500 riječi · ≈ 1 str.» i još 1; uklonjeno «2», «5», «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.» i još 2. Tekst u listu se mijenja (-193 znakova): dodano «(Autor A, 2019b)»; uklonjeno «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…» [snimka](snimke/E0532-poslije.png)
**Stanje S49** — Označen odlomak u listu (trostruki klik) → desni panel › impOpen Uvezi

- **Bilješke ▾** `srcOpen` _(.body › .card › .row)_ → U desni panel: dodano «Bilješke ▴», «PDF nije priložen. Kad priložite PDF izvora, ovdje se prika…», «Za ovaj izvor nemate bilježaka.», «+ Bilješka iz čitanja»; uklonjeno «Bilješke ▾» [snimka](snimke/E0534-poslije.png)
**Stanje S55** — Označen odlomak u listu (trostruki klik) → desni panel › OSTALI IZVORI (4)

- **Autor B (2021) Naslov članka** `srcOpen` _(.rpd › .rps › .rps-r)_ → U desni panel: dodano «članak», «nije citirano», «Uredi», «Ukloni» i još 6. Stanje elementa: aria-expanded false → true [snimka](snimke/E0536-poslije.png)
**Stanje S49** — Označen odlomak u listu (trostruki klik) → desni panel › impOpen Uvezi

- **citirano 1× ›** `citeNext` _(.body › .card › .meta)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2434) [snimka](snimke/E0537-poslije.png)
**Stanje S55** — Označen odlomak u listu (trostruki klik) → desni panel › OSTALI IZVORI (4)

- **Citiraj** `citeIns` _(.rpd › .rps › .rps-r)_ → U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječi · još 0 dana». U alatna traka: dodano «1», «4», «Sprema se…», «108 / 2000 do 2500 riječi · ≈ 1 str.» i još 1; uklonjeno «2», «5», «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.» i još 2. Tekst u listu se mijenja (-194 znakova): dodano «(Autor B, 2021)»; uklonjeno «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…» [snimka](snimke/E0538-poslije.png)
**Stanje S58** — Označen odlomak u listu (trostruki klik) → desni panel › STANJE LITERATURE

- **Pregled literature** `s2LitView` _(.body › .rpd › .row)_ → Otvara se dijalog «Pregled literature»; gumbi: «Autor A (2019b) Naslov knjige knjiga 1», «Autor A (2019a) Čitanje naglas u razrednoj nastavi članak 0», «Autor B (2021) Naslov članka članak 0», «Autor C (2017) Jezični razvoj u školi knjiga 1» i još 2 [snimka](snimke/E0540-poslije.png)
- **OBVEZNA LITERATURA KOLEGIJA (2)** _(.body › .rpd › .rpd)_ → U desni panel: dodano «Autor D, Ana (2015) Priručnik za pisanje akademskih radova.…», «nije u literaturi · primjer», «Dodaj», «Autor E, Ivo (2019) Uvod u metode istraživanja. Zagreb: Nak…» i još 2 [snimka](snimke/E0541-poslije.png)
**Stanje S49** — Označen odlomak u listu (trostruki klik) → desni panel › impOpen Uvezi

- **Citiraj** `citeIns` _(.body › .card › .row)_ → U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječi · još 0 dana». U desni panel: dodano «CITIRANO (2)», «citirano 2× ›», «NIJE CITIRANO (3)», «nije citirano» i još 1; uklonjeno «CITIRANO (3)», «citirano 1× ›», «citirano 1× ›», «NIJE CITIRANO (2)» i još 1. U alatna traka: dodano «1», «4», «Sprema se…», «108 / 2000 do 2500 riječi · ≈ 1 str.» i još 1; uklonjeno «2», «5», «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.» i još 2. Tekst u listu se mijenja (-198 znakova): dodano «(MZO, 2023)»; uklonjeno «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…» [snimka](snimke/E0542-poslije.png)
**Stanje S55** — Označen odlomak u listu (trostruki klik) → desni panel › OSTALI IZVORI (4)

- **Autor A (2019a) Čitanje naglas u razrednoj nastavi** `srcOpen` _(.rpd › .rps › .rps-r)_ → U desni panel: dodano «članak», «nije citirano», «Uredi», «Ukloni» i još 6. Stanje elementa: aria-expanded false → true [snimka](snimke/E0543-poslije.png)
**Stanje S58** — Označen odlomak u listu (trostruki klik) → desni panel › STANJE LITERATURE

- **SLIKA LITERATURE** _(.body › .rpd › .rpd)_ → U desni panel: dodano «5 izvora u popisu», «knjiga 2 · članak 2 · institucijski autor 1», «Starije od deset godina: 0», «nije greška; provjerite ima li novijih radova o temi» i još 2 [snimka](snimke/E0545-poslije.png)
**Stanje S49** — Označen odlomak u listu (trostruki klik) → desni panel › impOpen Uvezi

- **Uredi** `srcEdit` _(.body › .card › .row)_ → U desni panel: dodano «Uredi izvor», «Vrsta», «poglavlje», «mrežni izvor» i još 10. Mijenja se odabir u padajućem popisu (blockStyle=p,=institucijski autor). Pomiče prikaz (scroll desno: 627→0) [snimka](snimke/E0546-poslije.png)
**Stanje S55** — Označen odlomak u listu (trostruki klik) → desni panel › OSTALI IZVORI (4)

- **Citiraj** `citeIns` _(.rpd › .rps › .rps-r)_ → U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječi · još 0 dana». U alatna traka: dodano «1», «4», «Sprema se…», «108 / 2000 do 2500 riječi · ≈ 1 str.» i još 1; uklonjeno «2», «5», «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.» i još 2. Tekst u listu se mijenja (-193 znakova): dodano «(Autor A, 2019a)»; uklonjeno «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…» [snimka](snimke/E0547-poslije.png)
**Stanje S49** — Označen odlomak u listu (trostruki klik) → desni panel › impOpen Uvezi

- **Ukloni** `srcDel` _(.body › .card › .row)_ → Obavijest: «Izvor je citiran 1×. Kliknite Ukloni još jednom za potvrdu.» [snimka](snimke/E0549-poslije.png)
**Stanje S55** — Označen odlomak u listu (trostruki klik) → desni panel › OSTALI IZVORI (4)

- **MZO (2023) Kurikulum nastavnoga predmeta Hrvatski jezik** `srcOpen` _(.rpd › .rps › .rps-r)_ → U desni panel: dodano «institucijski autor», «u radu 1× ›», «Uredi», «Ukloni» i još 9. Stanje elementa: aria-expanded false → true [snimka](snimke/E0551-poslije.png)
**Stanje S49** — Označen odlomak u listu (trostruki klik) → desni panel › impOpen Uvezi

- **Kopiraj navod** `copyCite` _(.body › .card › .row)_ → Obavijest: «Navod je kopiran.» [snimka](snimke/E0554-poslije.png)
**Stanje S55** — Označen odlomak u listu (trostruki klik) → desni panel › OSTALI IZVORI (4)

- **Citiraj** `citeIns` _(.rpd › .rps › .rps-r)_ → U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječi · još 0 dana». U desni panel: uklonjeno «1×». U alatna traka: dodano «1», «4», «Sprema se…», «108 / 2000 do 2500 riječi · ≈ 1 str.» i još 1; uklonjeno «2», «5», «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.» i još 2. Tekst u listu se mijenja (-198 znakova): dodano «(MZO, 2023)»; uklonjeno «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…» [snimka](snimke/E0555-poslije.png)
**Stanje S49** — Označen odlomak u listu (trostruki klik) → desni panel › impOpen Uvezi

- **Bilješke ▾** `srcOpen` _(.body › .card › .row)_ → U desni panel: dodano «Bilješke ▴», «PDF nije priložen. Kad priložite PDF izvora, ovdje se prika…», «Za ovaj izvor nemate bilježaka.», «+ Bilješka iz čitanja»; uklonjeno «Bilješke ▾» [snimka](snimke/E0557-poslije.png)
- **Citiraj** `citeIns` _(.body › .card › .row)_ → U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječi · još 0 dana». U desni panel: dodano «Autor B (2021)»; uklonjeno «Autor C (2017)». U alatna traka: dodano «1», «4», «Sprema se…», «108 / 2000 do 2500 riječi · ≈ 1 str.» i još 1; uklonjeno «2», «5», «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.» i još 2. Tekst u listu se mijenja (-194 znakova): dodano «(Autor B, 2021)»; uklonjeno «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…» [snimka](snimke/E0561-poslije.png)
- **Uredi** `srcEdit` _(.body › .card › .row)_ → U desni panel: dodano «Uredi izvor», «Vrsta», «poglavlje», «mrežni izvor» i još 10. Mijenja se odabir u padajućem popisu (blockStyle=p,=članak). Pomiče prikaz (scroll desno: 815→0) [snimka](snimke/E0565-poslije.png)
- **Ukloni** `srcDel` _(.body › .card › .row)_ → U desni panel: dodano «Dodaj izvor», «NIJE CITIRANO (1)»; uklonjeno «Poveži s izvorom», «NIJE CITIRANO (2)», «Autor B (2021)», «Naslov članka» i još 7. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen» [snimka](snimke/E0568-poslije.png)
- **Kopiraj navod** `copyCite` _(.body › .card › .row)_ → Obavijest: «Navod je kopiran.» [snimka](snimke/E0572-poslije.png)
- **1 bilješka ▾** `srcOpen` _(.body › .card › .row)_ → U desni panel: dodano «1 bilješka ▴», «PDF nije priložen. Kad priložite PDF izvora, ovdje se prika…», «str. 33», «U promatranim razredima učitelji su čitanje naglas najčešće…» i još 4; uklonjeno «1 bilješka ▾». Element nestaje nakon klika [snimka](snimke/E0576-poslije.png)
- **Citiraj** `citeIns` _(.body › .card › .row)_ → U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječi · još 0 dana». U desni panel: dodano «Autor A (2019a)»; uklonjeno «Autor C (2017)». U alatna traka: dodano «1», «4», «Sprema se…», «108 / 2000 do 2500 riječi · ≈ 1 str.» i još 1; uklonjeno «2», «5», «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.» i još 2. Tekst u listu se mijenja (-193 znakova): dodano «(Autor A, 2019a)»; uklonjeno «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…» [snimka](snimke/E0580-poslije.png)
- **Uredi** `srcEdit` _(.body › .card › .row)_ → U desni panel: dodano «Uredi izvor», «Vrsta», «poglavlje», «mrežni izvor» i još 10. Mijenja se odabir u padajućem popisu (blockStyle=p,=članak). Pomiče prikaz (scroll desno: 969→0) [snimka](snimke/E0584-poslije.png)
- **Ukloni** `srcDel` _(.body › .card › .row)_ → U desni panel: dodano «Autor A (2019)», «NIJE CITIRANO (1)», «Autor A (2019), MZO (2023)»; uklonjeno «Autor A (2019b)», «NIJE CITIRANO (2)», «Autor A (2019a)», «Čitanje naglas u razrednoj nastavi» i još 8. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (-1 znakova): dodano «Više autora tvrdi da redovito zajedničko čitanje proširuje …»; uklonjeno «Više autora tvrdi da redovito zajedničko čitanje proširuje …». Element nestaje nakon klika. Pomiče prikaz (scroll desno: 969→857) [snimka](snimke/E0586-poslije.png)
**Stanje S68** — Označen odlomak u listu (trostruki klik) → alatna traka › Za provjeru ? → desni panel › OSTALI IZVORI (5)

- **Autor C (2017) Jezični razvoj u školi** `srcOpen` _(.rpd › .rps › .rps-r)_ → U desni panel: dodano «knjiga», «nije citirano», «Uredi», «Ukloni» i još 6. Stanje elementa: aria-expanded false → true [snimka](snimke/E0588-poslije.png)
**Stanje S49** — Označen odlomak u listu (trostruki klik) → desni panel › impOpen Uvezi

- **Kopiraj navod** `copyCite` _(.body › .card › .row)_ → Obavijest: «Navod je kopiran.» [snimka](snimke/E0590-poslije.png)
**Stanje S68** — Označen odlomak u listu (trostruki klik) → alatna traka › Za provjeru ? → desni panel › OSTALI IZVORI (5)

- **Citiraj** `citeIns` _(.rpd › .rps › .rps-r)_ → U desni panel: dodano «U OVOM POGLAVLJU (1)», «OSTALI IZVORI (4)»; uklonjeno «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)». U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+12 znakova): dodano «[?] (MZO, 2023)»; uklonjeno «[?]». Element nestaje nakon klika [snimka](snimke/E0593-poslije.png)
**Stanje S49** — Označen odlomak u listu (trostruki klik) → desni panel › impOpen Uvezi

- **Bilješke ▾** `srcOpen` _(.body › .card › .row)_ → U desni panel: dodano «Bilješke ▴», «PDF nije priložen. Kad priložite PDF izvora, ovdje se prika…», «Za ovaj izvor nemate bilježaka.», «+ Bilješka iz čitanja»; uklonjeno «Bilješke ▾». Element nestaje nakon klika [snimka](snimke/E0594-poslije.png)
**Stanje S86** — Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾ → ostalo › comment Komentar

- **Diktiraj** `c2Dict` _(.body › .card › .row)_ → Obavijest: «Diktiranje radi u objavljenom prototipu, uz dopuštenje za m…» [snimka](snimke/E0687-poslije.png)
- **Objavi** `cmPost` _(.body › .card › .row)_ → Obavijest: «Upišite komentar.» [snimka](snimke/E0689-poslije.png)
- **Odustani** `cmCancel` _(.body › .card › .row)_ → U desni panel: uklonjeno «Novi komentar», «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…», «Diktiraj», «radi u objavljenom prototipu» i još 2. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika. Pomiče prikaz (scroll desno: 146→0) [snimka](snimke/E0690-poslije.png)
- **Još 1 komentar u drugim poglavljima** `rpScope=all` _(.body)_ → **nedostupno: stanje se nije moglo vratiti.**
**Stanje S103** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › finding ! Sažetak u jednom odlomku, bez navoda Sažetak još nije upisan.

- **Pregled runde** `m3In` _(.body › .row)_ → Otvara se dijalog «Pregled runde 1»; gumbi: «Čitaj samo promjene», «Usporedi predaje», «Otvori komentare», «Otvori Pregled» i još 2 [snimka](snimke/E0920-poslije.jpg)
- **Moji studenti** `m2All` _(.body › .row)_ → Otvara se dijalog «Moji studenti»; gumbi: «Zatvori» [snimka](snimke/E0921-poslije.jpg)
- **Odobravam predaju** `m2Consent` _(.body › .fx)_ → U desni panel: dodano «OBRASCI FAKULTETA (2 OD 4)», «✓», «dana 30. 11. 2026.», «Povuci»; uklonjeno «OBRASCI FAKULTETA (1 OD 4)», «!», «još je niste dali», «Odobravam predaju». U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Obavijest: «Suglasnost je zabilježena.». Element nestaje nakon klika [snimka](snimke/E0923-poslije.jpg)
**Stanje S105** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › finding ! Komentari mentora Otvoreno: 2.

- **+ Opći komentar** `c2GenNew` _(.body › .row)_ → Otvara se dijalog «Opći komentar»; polja: «Uz cijeli rad»; gumbi: «Odustani», «Objavi». Fokus prelazi na polje textarea#askV [snimka](snimke/E0969-poslije.jpg)
- **+ Privatna bilješka** `c2Priv` _(.body › .row)_ → Obavijest: «Najprije označite tekst u radu, unutar jednog odlomka.» [snimka](snimke/E0970-poslije.jpg)
- **+ Isto i ovdje (označeni tekst)** `c2Also` _(.body › .card › .row)_ → bez vidljive promjene
- **+ Isto i ovdje (označeni tekst)** `c2Also` _(.body › .card › .row)_ → bez vidljive promjene
**Stanje S110** — lijevi panel › nxGo Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, prvi u 1. U → desni panel › walkStart Riješi redom (2)

- **Završi** `walkEnd` _(.body › .rpwalk › .meta)_ → U desni panel: dodano «čeka doradu», «runda 1 · rok 24. 11. 2026.», «Stanje rada ›», «Riješi redom (2)» i još 22; uklonjeno «Komentar 1 od 2», «Završi», «Što ste promijenili (ide mentoru uz doradu)», «Riješeno, dalje» i još 2. Element nestaje nakon klika [snimka](snimke/E1092-poslije.jpg)
- **često se opisuje kao** `jump` _(.body › .rpwalk › .card)_ → Mijenja se odabir u padajućem popisu (blockStyle=p). Pomiče prikaz (scroll glavno: 2033→2047) [snimka](snimke/E1096-poslije.jpg)
- **Riješeno, dalje** `walkDone` _(.body › .rpwalk › .row)_ → U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 1 otvoren komentar, pr…», «Komentar 1 ›», «1 za popraviti»; uklonjeno «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Komentar 2 ›», «2 za popraviti». U desni panel: dodano «Komentari1», «Komentar 2 od 2», «#1», «16. 11. 2026., 18:20» i još 2; uklonjeno «Komentari2», «Komentar 1 od 2», «#2», «16. 11. 2026., 18:24» i još 5. U alatna traka: dodano «1», «4», «Sprema se…»; uklonjeno «2», «5», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2027→2321) [snimka](snimke/E1099-poslije.jpg)
- **Preskoči** `walkSkip` _(.body › .rpwalk › .row)_ → U desni panel: dodano «Komentar 2 od 2», «#1», «16. 11. 2026., 18:20», «redovito zajedničko čitanje proširuje rječnik djeteta» i još 1; uklonjeno «Komentar 1 od 2», «#2», «16. 11. 2026., 18:24», «često se opisuje kao» i još 4. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2033→2321) [snimka](snimke/E1102-poslije.jpg)
**Stanje S111** — lijevi panel › nxGo Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, prvi u 1. U → desni panel › Više

- **Povijest rundi** `c2Rounds` _(.row › .c2more › .c2morel)_ → Otvara se dijalog «Povijest rundi»; gumbi: «! #1 Dodajte uz ovu tvrdnju stranicu u navodu i razradite j…», «! #2 Kraće i izravnije. otvoreno», «Dnevnik», «Zatvori». U desni panel: uklonjeno «Povijest rundi», «Ispis za konzultacije», «Što sam promijenio/la», «Dnevnik» [snimka](snimke/E1106-poslije.jpg)
- **Ispis za konzultacije** `c2Print` _(.row › .c2more › .c2morel)_ → Otvara se dijalog «Ispis za konzultacije»; gumbi: «Kopiraj», «Ispiši», «Zatvori». U desni panel: uklonjeno «Povijest rundi», «Ispis za konzultacije», «Što sam promijenio/la», «Dnevnik». Pomiče prikaz (scroll glavno: 2027→2047) [snimka](snimke/E1110-poslije.jpg)
- **Što sam promijenio/la** `diff` _(.row › .c2more › .c2morel)_ → Otvara se dijalog «Promjene od runde 1»; gumbi: «Zatvori». U desni panel: uklonjeno «Povijest rundi», «Ispis za konzultacije», «Što sam promijenio/la», «Dnevnik». Pomiče prikaz (scroll glavno: 2037→2047) [snimka](snimke/E1114-poslije.jpg)
- **Dnevnik** `log` _(.row › .c2more › .c2morel)_ → Otvara se dijalog «Dnevnik dorade»; gumbi: «Zatvori». U desni panel: uklonjeno «Povijest rundi», «Ispis za konzultacije», «Što sam promijenio/la», «Dnevnik». Pomiče prikaz (scroll glavno: 2037→2047) [snimka](snimke/E1118-poslije.jpg)
**Stanje S112** — lijevi panel › nxGo Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, prvi u 1. U → desni panel › suggOk Prihvati

- **Komentari1** `rpTab=cmt` _(.body)_ → Pomiče prikaz (scroll glavno: 2037→2047) [snimka](snimke/E1138-poslije.jpg)
**Stanje S113** — lijevi panel › nxGo Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, prvi u 1. U → desni panel › rpOpen Odgovori

- **Pošalji** `rpSend` _(.card › .reply › .row)_ → Obavijest: «Upišite odgovor.» [snimka](snimke/E1139-poslije.jpg)
- **Odustani** `rpCancel` _(.card › .reply › .row)_ → U desni panel: dodano «Odgovori», «Označi riješeno», «Trebam pojašnjenje», «Ne slažem se»; uklonjeno «Pošalji», «Odustani». Element nestaje nakon klika. Pomiče prikaz (scroll desno: 108→48) [snimka](snimke/E1141-poslije.jpg)
**Stanje S112** — lijevi panel › nxGo Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, prvi u 1. U → desni panel › suggOk Prihvati

- **Riješi redom (1)** `walkStart` _(.body)_ → U desni panel: dodano «Komentar 1 od 1», «Završi», «Što ste promijenili (ide mentoru uz doradu)», «Riješeno, dalje» i još 2; uklonjeno «čeka doradu», «runda 1 · rok 24. 11. 2026.», «Stanje rada ›», «Riješi redom (1)» i još 22. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 2043→2321) [snimka](snimke/E1143-poslije.jpg)
- **opisuje se kao** `cmFocus` _(.body › .card)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Pomiče prikaz (scroll glavno: 2041→2047) [snimka](snimke/E1147-poslije.jpg)
- **Otvori ponovno** `cmResolve` _(.body › .card › .row)_ → U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Komentar 2 ›», «2 za popraviti»; uklonjeno «Mentor čeka doradu do 24. 11. 2026.: 1 otvoren komentar, pr…», «Komentar 1 ›», «1 za popraviti». U desni panel: dodano «Komentari2», «Riješi redom (2)», «na Vama», «Označi riješeno» i još 2; uklonjeno «Komentari1», «Riješi redom (1)», «riješeno», «Otvori ponovno». U alatna traka: dodano «2», «5»; uklonjeno «1», «4». U glavnom dijelu (izvan teksta): dodano «1». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 2033→2047) [snimka](snimke/E1149-poslije.jpg)

### Alatna traka (53)

**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **Pisanje** `mode=write` _(.top › .seg)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0002-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **Kako vidi nastavnik** `mode=teacher` _(.top › .seg)_ → U lijevi panel: uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Što još (4)». U desni panel: dodano «+ Preporuči izvor», «Pregled literature»; uklonjeno «+ Izvor», «Uvezi», «Poveži s izvorom», «Citiraj» i još 6. U alatna traka: dodano «Sprema se…»; uklonjeno «Odlomak», «Naslov rada», «Poglavlje», «Potpoglavlje» i još 15. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se način rada aplikacije: {"mode":"teacher"}. Mijenja se odabir u padajućem popisu (). Stanje elementa: aria-pressed false → true _(otvara stanje S02)_ [snimka](snimke/E0003-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **Poništi** `undo` → U desni panel: dodano «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 17; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «OSTALI IZVORI (4)». U alatna traka: uklonjeno «označeno: 32 riječi». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1) _(otvara stanje S03)_ [snimka](snimke/E0004-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **Ponovi** `redo` → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0005-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **Komentar** `comment` → Obavijest: «Označite dio teksta unutar jednog odlomka.» [snimka](snimke/E0006-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **Stil odlomka** → [Naslov rada] U lijevi panel: dodano «Za provjeru 1 ›», «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…», «1 za popraviti», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječi · još 0 dana». U desni panel: dodano «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi», «1×» i još 2. U alatna traka: dodano «1», «4», «108 / 2000 do 2500 riječi · ≈ 1 str.», «1 za provjeru»; uklonjeno «2», «5», «140 / 2000 do 2500 riječi · ≈ 1 str.», «2 za provjeru». Tekst u listu se mijenja (-1 znakova). Mijenja se odabir u padajućem popisu (blockStyle=h1) | [Poglavlje] U lijevi panel: dodano «Za provjeru 1 ›», «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…», «3.1.», «5.» i još 3; uklonjeno «Za provjeru 2 ›», «2.1.», «2 za popraviti», «140 / 2 000 riječi · još 0 dana». U desni panel: dodano «2. Rječnik se ovdje shvaća kao broj riječi koje dijete razu…», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 3. U alatna traka: dodano «1», «4», «Naslov ▾», «108 / 2000 do 2500 riječi · ≈ 1 str.» i još 1; uklonjeno «2», «5», «140 / 2000 do 2500 riječi · ≈ 1 str.», «2 za provjeru». Tekst u listu se mijenja (-1 znakova). Mijenja se odabir u padajućem popisu (blockStyle=h2) | [Potpoglavlje] U lijevi panel: dodano «Za provjeru 1 ›», «1.1.», «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…», «▾» i još 3; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječi · još 0 dana». U desni panel: dodano «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi», «1×» i još 2. U alatna traka: dodano «1», «4», «Naslov ▾», «108 / 2000 do 2500 riječi · ≈ 1 str.» i još 1; uklonjeno «2», «5», «140 / 2000 do 2500 riječi · ≈ 1 str.», «2 za provjeru». Tekst u listu se mijenja (-1 znakova). Mijenja se odabir u padajućem popisu (blockStyle=h3) [snimka](snimke/E0007-poslije-h1.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **▾** `menu-tpl` → Otvara se izbornik/skočni prozor sa stavkama: «Tvrdnja traži izvor. Odakle je ovaj podatak? mora se poprav…», «Ovo je prepričavanje izvora. Što iz toga sl… mora se poprav…», «Dodajte stranicu u navod. mora se popraviti», «Dobro povezano s prethodnim poglavljem. pohvala» i još 1 _(otvara stanje S04)_ [snimka](snimke/E0008-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **I** `italic` → Mijenja se stil elementa (klasa) [snimka](snimke/E0009-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **Opći komentar** `c2GenNew` → Otvara se dijalog «Opći komentar»; polja: «Uz cijeli rad»; gumbi: «Odustani», «Objavi». Fokus prelazi na polje textarea#askV _(otvara stanje S05)_ [snimka](snimke/E0010-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **B** `bold` → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0011-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **▾** `menu-hl` → Otvara se izbornik/skočni prozor sa stavkama: «Boja #fba7a7», «Boja #fbcea7», «Boja #fbeaa7», «Boja #d1fba7» i još 49 _(otvara stanje S06)_ [snimka](snimke/E0012-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **Privatna bilješka** `c2Priv` → Obavijest: «Najprije označite tekst u radu, unutar jednog odlomka.» [snimka](snimke/E0013-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **1 2 3** `olist` → U lijevi panel: dodano «148 / 2 000 riječi · još 0 dana»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima», «140 / 2 000 riječi · još 0 dana». U alatna traka: dodano «Rad bez naslovaprototip», «Sprema se…», «148 / 2000 do 2500 riječi · ≈ 1 str.»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.». Tekst u listu se mijenja (+1 znakova). Mijenja se odabir u padajućem popisu (blockStyle=p) [snimka](snimke/E0014-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **Zatraži potvrdu** `tReq` → Obavijest: «Označite rečenicu s navodom ili kliknite na navod u tekstu.» [snimka](snimke/E0015-poslije.png)
- **Prethodni komentar** `cmPrev` → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Komentar 2 od 2». Pomiče prikaz (scroll glavno: 0→1697) [snimka](snimke/E0016-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **Popis** `list` → U lijevi panel: dodano «148 / 2 000 riječi · još 0 dana»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima», «140 / 2 000 riječi · još 0 dana». U alatna traka: dodano «Rad bez naslovaprototip», «Popis ▾», «Sprema se…», «148 / 2000 do 2500 riječi · ≈ 1 str.»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.». Tekst u listu se mijenja (+1 znakova). Mijenja se odabir u padajućem popisu (blockStyle=p). Pomiče prikaz (scroll glavno: 0→1297) _(otvara stanje S07)_ [snimka](snimke/E0017-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **Blok-citat** `quote` → U alatna traka: dodano «Blok-citat ▾». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0018-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **Navod** `cite` → Otvara se izbornik/skočni prozor sa stavkama: «Autor A (2019b) Naslov knjige», «Autor B (2021) Naslov članka», «Autor C (2017) Jezični razvoj u školi», «Autor A (2019a) Čitanje naglas u razrednoj» i još 2. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S08)_ [snimka](snimke/E0019-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **Sljedeći komentar** `cmNext` → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Komentar 1 od 2». Pomiče prikaz (scroll glavno: 0→1571) [snimka](snimke/E0020-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **?** `hole` → U lijevi panel: dodano «108 / 2 000 riječi · još 0 dana»; uklonjeno «140 / 2 000 riječi · još 0 dana». U desni panel: dodano «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi», «1×» i još 2. U alatna traka: dodano «108 / 2000 do 2500 riječi · ≈ 1 str.»; uklonjeno «140 / 2000 do 2500 riječi · ≈ 1 str.», «označeno: 32 riječi». Tekst u listu se mijenja (-206 znakova): dodano «[?]»; uklonjeno «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…» _(otvara stanje S09)_ [snimka](snimke/E0021-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **▾** `menu-ins` → Otvara se izbornik/skočni prozor sa stavkama: «Navod @», «Novi izvor dodaj i odmah citiraj», «Tablica s brojem i izvorom», «Slika s brojem, naslovom i izvorom» i još 10. Obavijest: «Prvi koraci su u izborniku Prikaz, ako ih želite pogledati.» _(otvara stanje S10)_ [snimka](snimke/E0022-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **Sljedeća promjena** `chNext` → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Obavijest: «Od prošlog slanja ništa nije mijenjano.» [snimka](snimke/E0023-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **▾** `menu-marks` → Otvara se izbornik/skočni prozor sa stavkama: «Označi ovaj odlomak vratite se poslije». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» _(otvara stanje S11)_ [snimka](snimke/E0024-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **▾** `menu-edit` → Otvara se izbornik/skočni prozor sa stavkama: «Traži i zamijeni Ctrl+F», «Odloži označeni tekst», «Rečenica gore Alt+↑», «Rečenica dolje Alt+↓» i još 7. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» _(otvara stanje S12)_ [snimka](snimke/E0025-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **? 2** `cntHole` → U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (1)», «OSTALI IZVORI (4)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 17. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=p). Pomiče prikaz (scroll glavno: 0→1737) [snimka](snimke/E0026-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **Samo promjene** `tbOnly` → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Obavijest: «Od prošlog slanja ništa nije mijenjano.» [snimka](snimke/E0027-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **2** `cntCmt` → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Pomiče prikaz (scroll glavno: 2161→2047) [snimka](snimke/E0028-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **5** `tbSend` → Otvara se izbornik/skočni prozor sa stavkama: «2 mjesta za provjeru idi na sljedeće», «2 otvorena komentara 2 mora se popraviti», «1 navod bez izvora idi na sljedeći», «Pošalji doradu». U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S13)_ [snimka](snimke/E0029-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **1** `cntSrc` → U desni panel: dodano «2. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 9; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 1. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…», «označeno: 32 riječi». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2388) _(otvara stanje S14)_ [snimka](snimke/E0030-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **▾** `menu-stop` → Otvara se izbornik/skočni prozor sa stavkama: «Stao sam ovdje označeni ili prvi vidljivi odlomak». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» _(otvara stanje S15)_ [snimka](snimke/E0031-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **▾** `menu-view` → Otvara se izbornik/skočni prozor sa stavkama: «Pomoć u tekstu koliko upozorenja želite», «Bijeli ✓», «Tamni», «Tamna ✓» i još 19. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S16)_ [snimka](snimke/E0032-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **Traži** `findOpen` → U alatna traka: dodano «cijeli rad», «ovo poglavlje», «samo u citatima „…”», «Dalje» i još 4; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,findScope=all). Fokus prelazi na polje input#findQ[Traži…] _(otvara stanje S17)_ [snimka](snimke/E0033-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **▾** `menu-export` → Otvara se izbornik/skočni prozor sa stavkama: «Pregled ispisa A4 po FPZG-u», «Kopiraj tekst rada», «LaTeX (.tex) za odsjeke koji ga traže». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» _(otvara stanje S18)_ [snimka](snimke/E0034-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **Vrati na doradu** `m2Back` → Otvara se dijalog «Vrati na doradu»; polja: «Što treba doraditi», «Rok», «npr. 1. 12. 2026.»; gumbi: «Odustani», «Pošalji studentu». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» _(otvara stanje S19)_ [snimka](snimke/E0035-poslije.png)
**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **Fokus** `focus` → U lijevi panel: uklonjeno «Popis», «Prilagodi panel», «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …» i još 44. U desni panel: uklonjeno «Izvori», «Komentari2», «Pregled», «Mentor» i još 33. U alatna traka: dodano «Sprema se…»; uklonjeno «Ductura», «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Pisanje», «Kako vidi nastavnik» i još 22. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Način fokusa. Esc ili Ctrl+. za izlaz.». Mijenja se odabir u padajućem popisu (). Element nestaje nakon klika _(otvara stanje S20)_ [snimka](snimke/E0036-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **Naredbe** `tbCmd` → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Fokus prelazi na polje input#ckQ[Upišite naredbu, poglavlje ili izvor] _(otvara stanje S21)_ [snimka](snimke/E0037-poslije.png)
**Stanje S02** — alatna traka › mode Kako vidi nastavnik

- **Što se bilježi** `logInfo` → Otvara se dijalog «Što se bilježi»; gumbi: «Zatvori». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» _(otvara stanje S62)_ [snimka](snimke/E0116-poslije.png)
**Stanje S01** — Označen odlomak u listu (trostruki klik)

- **2 za provjeru** `holes` → Otvara se dijalog «Za provjeru»; gumbi: «! Poglavlje 1 …čitanja u nastavi treba još provjeriti [prov…», «! Poglavlje 4 …pomaže, ali se razlikuju u procjeni koliko […», «Zatvori». U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (1)», «OSTALI IZVORI (4)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 17. Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S63)_ [snimka](snimke/E0117-poslije.png)
**Stanje S03** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi

- **Poruka sebi** `noteSelf` → Otvara se dijalog «Poruka sebi»; polja: «Poruka», «npr. sutra: dovrši primjer u 2.2»; gumbi: «Odustani», «Spremi». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Fokus prelazi na polje input#askV[npr. sutra: dovrši primjer u 2.2] _(otvara stanje S64)_ [snimka](snimke/E0118-poslije.png)
**Stanje S07** — alatna traka › Popis

- **Popis ▾** `menu-ctx` → Otvara se izbornik/skočni prozor sa stavkama: «Izađi iz popisa» _(otvara stanje S65)_ [snimka](snimke/E0122-poslije.png)
**Stanje S17** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Traži

- **Opseg traženja** → [ovo poglavlje] Mijenja se odabir u padajućem popisu (blockStyle=h1,findScope=chap) | [samo u citatima „…”] Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,findScope=quote) [snimka](snimke/E0188-poslije-chap.png)
- **Dalje** `findNext` → bez vidljive promjene
- **Zamijeni** `findRep` → bez vidljive promjene
- **Sve** `findAll` → bez vidljive promjene
- **✕** `findClose` → U alatna traka: uklonjeno «cijeli rad», «ovo poglavlje», «samo u citatima „…”», «Dalje» i još 3. Mijenja se odabir u padajućem popisu (blockStyle=h1). Element nestaje nakon klika [snimka](snimke/E0207-poslije.png)
**Stanje S27** — lijevi panel › jump 1. Uvod 2 za popraviti

- **Naslov ▾** `menu-ctx` → Otvara se izbornik/skočni prozor sa stavkama: «Poglavlje ✓», «Potpoglavlje», «Premjesti gore Alt+Shift+↑», «Premjesti dolje Alt+Shift+↓» i još 1 _(otvara stanje S118)_ [snimka](snimke/E0328-poslije.png)
**Stanje S51** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → desni panel › plainLink Poveži s izvorom

- **4** `tbSend` → Otvara se izbornik/skočni prozor sa stavkama: «2 mjesta za provjeru idi na sljedeće», «2 otvorena komentara 2 mora se popraviti», «Pošalji doradu» [snimka](snimke/E0492-poslije.png)
- **Navod ▾** `menu-ctx` → Otvara se izbornik/skočni prozor sa stavkama: «Stranica i potvrda otvara navod», «Ukloni navod» [snimka](snimke/E0494-poslije.png)
**Stanje S52** — Označen odlomak u listu (trostruki klik) → desni panel › citeIns Citiraj

- **? 1** `cntHole` → U desni panel: dodano «4. Zaključak», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 3. Pomiče prikaz (scroll glavno: 2161→2585, lijevo: 0→241) [snimka](snimke/E0513-poslije.png)
- **1 za provjeru** `holes` → Otvara se dijalog «Za provjeru»; gumbi: «! Poglavlje 4 …pomaže, ali se razlikuju u procjeni koliko […», «Zatvori». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0524-poslije.png)
**Stanje S70** — alatna traka › Umetni ▾ → izbornik › insPrikaz Tablica s brojem i izvorom

- **Tablica ▾** `menu-ctx` → Otvara se izbornik/skočni prozor sa stavkama: «Uredi naslov, izvor, sadržaj», «Ukloni». Pomiče prikaz (scroll glavno: 2027→2052) [snimka](snimke/E0595-poslije.png)
**Stanje S72** — alatna traka › Umetni ▾ → izbornik › insPrikaz Slika s brojem, naslovom i izvorom

- **Slika ▾** `menu-ctx` → Otvara se izbornik/skočni prozor sa stavkama: «Uredi naslov, izvor, sadržaj», «Ukloni». Pomiče prikaz (scroll glavno: 1796→1818) [snimka](snimke/E0597-poslije.png)
**Stanje S112** — lijevi panel › nxGo Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, prvi u 1. U → desni panel › suggOk Prihvati

- **1** `cntCmt` → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2047→2321) [snimka](snimke/E1123-poslije.jpg)

### Dijalozi (542)

**Stanje S05** — alatna traka › mode Kako vidi nastavnik → alatna traka › Opći komentar

- **Odustani** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0120-poslije.png)
- **Objavi** `askOk` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0125-poslije.png)
**Stanje S19** — alatna traka › mode Kako vidi nastavnik → alatna traka › Vrati na doradu

- **Odustani** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0217-poslije.png)
- **Pošalji studentu** `m2BackSend` _(.dialog › .foot)_ → Zatvara se dijalog. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Obavijest: «Rad je vraćen studentu na doradu.». Element nestaje nakon klika [snimka](snimke/E0221-poslije.png)
**Stanje S22** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel

- **Popis Sva poglavlja i potpoglavlja u jednom popisu; opcije …** `rcSet=a` _(.dialog)_ → bez vidljive promjene
- **Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice…** `rcSet=b` _(.dialog)_ → U lijevi panel: dodano «Kartice», «Struktura», «Zahtjevi», «Prikazi» i još 33; uklonjeno «Popis», «⋯», «⋯», «⋯» i još 11. Mijenja se odabir u padajućem popisu (blockStyle=p,=uvod). Stanje elementa: aria-pressed false → true _(otvara stanje S100)_ [snimka](snimke/E0246-poslije.png)
- **Dvije razine Prvo samo poglavlja; klik otvara poglavlje s o…** `rcSet=c` _(.dialog)_ → U lijevi panel: dodano «Dvije razine», «skica», «›», «skica · 1 potpoglavlje» i još 11; uklonjeno «Popis», «Sklopi sve», «⋯», «▾» i još 14. Stanje elementa: aria-pressed false → true _(otvara stanje S101)_ [snimka](snimke/E0249-poslije.png)
- **Isti raspored** `rcSet=same` _(.dialog › .seg)_ → U glavnom dijelu (izvan teksta): dodano «1». Stanje elementa: aria-pressed false → true [snimka](snimke/E0251-poslije.png)
- **Dvije razine** `rcSet=c` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0254-poslije.png)
- **Popis** `rcSet=a` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0257-poslije.png)
- **on** _(.dialog › .check)_ → U lijevi panel: dodano «73», «51», «51», «0» i još 1. Stanje elementa: označeno false → true. Fokus prelazi na polje input _(otvara stanje S104)_ [snimka](snimke/E0260-poslije.png)
- **on** _(.dialog › .check)_ → Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E0263-poslije.png)
- **on** _(.dialog › .check)_ → Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E0270-poslije.png)
- **on** _(.dialog › .check)_ → U lijevi panel: uklonjeno «2 za popraviti», «2 za popraviti», «2 za popraviti», «1 za popraviti». Stanje elementa: označeno true → false. Fokus prelazi na polje input _(otvara stanje S106)_ [snimka](snimke/E0274-poslije.png)
- **Prozračno** `rcSet=false` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0277-poslije.png)
- **Zbijeno** `rcSet=true` _(.dialog › .seg)_ → U lijevi panel: dodano «Uvod2 za popraviti», «Teorijski okvir2 za popraviti», «Rječnik i fonološka svjesnost2 za popraviti», «Zaključak1 za popraviti»; uklonjeno «Uvod», «2 za popraviti», «Teorijski okvir», «2 za popraviti» i još 4. Stanje elementa: aria-pressed false → true _(otvara stanje S107)_ [snimka](snimke/E0279-poslije.png)
- **Rasklopljena** `rcSet=open` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0282-poslije.png)
- **Sklopljena** `rcSet=closed` _(.dialog › .seg)_ → U lijevi panel: dodano «Rasklopi sve», «▸»; uklonjeno «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 2. Stanje elementa: aria-pressed false → true _(otvara stanje S109)_ [snimka](snimke/E0285-poslije.png)
- **Samo u aktivnom** `rcSet=active` _(.dialog › .seg)_ → U lijevi panel: uklonjeno «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 2. Stanje elementa: aria-pressed false → true [snimka](snimke/E0288-poslije.png)
- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Prikazi i fusnote (0)», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E0291-poslije.png)
- **↑** `rcMove` _(.dialog › .rcsec)_ → Element je onemogućen (disabled) u ovom stanju.
- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Odloženo (1)», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E0299-poslije.png)
- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Napredak», «▸», «140 / 2 000 riječi · još 0 dana». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E0310-poslije.png)
- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Rokovi», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E0321-poslije.png)
- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Nit rada», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E0335-poslije.png)
- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
- **↓** `rcMove` _(.dialog › .rcsec)_ → Element je onemogućen (disabled) u ovom stanju.
- **Uska** `rcSet=s` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0341-poslije.png)
- **Srednja** `rcSet=m` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0345-poslije.png)
- **Široka** `rcSet=l` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0349-poslije.png)
- **Vrati zadano** `rcReset` _(.dialog › .foot)_ → bez vidljive promjene
- **Gotovo** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0357-poslije.png)
**Stanje S47** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → desni panel › Prilagodi desni panel

- **Kartice Kartice u jednom redu: Izvori, Komentari, Pregled, …** `rpSet=a` _(.dialog)_ → bez vidljive promjene
- **Uz tekst Bez kartica. Panel prati poglavlje u kojem pišete;…** `rpSet=b` _(.dialog)_ → U desni panel: dodano «Uz tekst», «Kursor nije u poglavlju», «Dorada do 24. 11. 2026.», «›» i još 25; uklonjeno «Komentari2», «Mentor», «+ Izvor», «Uvezi» i još 15. Stanje elementa: aria-pressed false → true [snimka](snimke/E0441-poslije.png)
- **Ikone uz rub Uska traka s ikonama. Panel se otvori na klik …** `rpSet=c` _(.dialog)_ → U desni panel: dodano «Komentari», «2», «Izvori»; uklonjeno «Komentari2», «Započni sesiju pisanja», «cilj za danas». Stanje elementa: aria-pressed false → true [snimka](snimke/E0446-poslije.png)
- **Isti raspored** `rpSet=same` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0450-poslije.png)
- **Kartice** `rpSet=a` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0455-poslije.png)
**Stanje S48** — desni panel › quick + Izvor

- **Dohvati podatke** `s2Look` _(.dialog › .row)_ → U dijalogu: dodano «Upišite DOI, ISBN ili naslov.». U glavnom dijelu (izvan teksta): dodano «1» [snimka](snimke/E0456-poslije.png)
**Stanje S47** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → desni panel › Prilagodi desni panel

- **Uz tekst** `rpSet=b` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0459-poslije.png)
**Stanje S48** — desni panel › quick + Izvor

- **Skeniraj crtični kod** `s2Scan` _(.dialog › .row)_ → U dijalogu: dodano «Ovaj preglednik ne čita crtične kodove. Upišite ISBN s pole…». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0460-poslije.png)
- **select** _(.dialog)_ → [članak] Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=članak) | [poglavlje u knjizi] Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=poglavlje u knjizi) | [mrežni izvor] Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=mrežni izvor) | [institucijski autor] Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=institucijski autor) [snimka](snimke/E0463-poslije-_lanak.png)
**Stanje S47** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → desni panel › Prilagodi desni panel

- **Ikone** `rpSet=c` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0464-poslije.png)
- **Ovo poglavlje** `rpSet=ch` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0468-poslije.png)
- **Cijeli rad** `rpSet=all` _(.dialog › .seg)_ → U desni panel: uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.». Stanje elementa: aria-pressed false → true [snimka](snimke/E0471-poslije.png)
**Stanje S48** — desni panel › quick + Izvor

- **Odustani** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Mijenja se odabir u padajućem popisu (blockStyle=h1). Element nestaje nakon klika [snimka](snimke/E0474-poslije.png)
**Stanje S47** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → desni panel › Prilagodi desni panel

- **on** _(.dialog › .rcsec › .check)_ → Stanje elementa: označeno true → false [snimka](snimke/E0476-poslije.png)
- **↑** `rpMove` _(.dialog › .rcsec)_ → Element je onemogućen (disabled) u ovom stanju.
**Stanje S48** — desni panel › quick + Izvor

- **Samo u Literaturu** `quickAdd` _(.dialog › .foot)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Upišite barem autora i godinu.» [snimka](snimke/E0479-poslije.png)
**Stanje S47** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → desni panel › Prilagodi desni panel

- **↓** `rpMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S48** — desni panel › quick + Izvor

- **Dodaj i citiraj** `quickAdd` _(.dialog › .foot)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Upišite barem autora i godinu.» [snimka](snimke/E0483-poslije.png)
**Stanje S47** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → desni panel › Prilagodi desni panel

- **on** _(.dialog › .rcsec › .check)_ → U desni panel: uklonjeno «Komentari2». Stanje elementa: označeno true → false [snimka](snimke/E0486-poslije.png)
- **↑** `rpMove` _(.dialog › .rcsec)_ → bez vidljive promjene
- **↓** `rpMove` _(.dialog › .rcsec)_ → bez vidljive promjene
- **on** _(.dialog › .rcsec › .check)_ → U desni panel: uklonjeno «Pregled». Stanje elementa: označeno true → false [snimka](snimke/E0500-poslije.png)
- **↑** `rpMove` _(.dialog › .rcsec)_ → bez vidljive promjene
- **↓** `rpMove` _(.dialog › .rcsec)_ → bez vidljive promjene
- **on** _(.dialog › .rcsec › .check)_ → U desni panel: uklonjeno «Mentor». Stanje elementa: označeno true → false [snimka](snimke/E0512-poslije.png)
- **↑** `rpMove` _(.dialog › .rcsec)_ → bez vidljive promjene
- **↓** `rpMove` _(.dialog › .rcsec)_ → bez vidljive promjene
- **on** _(.dialog › .rcsec › .check)_ → U desni panel: uklonjeno «Asistent». Stanje elementa: označeno true → false [snimka](snimke/E0526-poslije.png)
**Stanje S56** — alatna traka › mode Kako vidi nastavnik → desni panel › s2Rec + Preporuči izvor

- **Odustani** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0528-poslije.png)
**Stanje S47** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → desni panel › Prilagodi desni panel

- **↑** `rpMove` _(.dialog › .rcsec)_ → bez vidljive promjene
- **↓** `rpMove` _(.dialog › .rcsec)_ → Element je onemogućen (disabled) u ovom stanju.
**Stanje S56** — alatna traka › mode Kako vidi nastavnik → desni panel › s2Rec + Preporuči izvor

- **Pošalji studentu** `askOk` _(.dialog › .foot)_ → Zatvara se dijalog. U glavnom dijelu (izvan teksta): dodano «1». Obavijest: «Upišite barem autora, godinu u zagradi i naslov.». Element nestaje nakon klika [snimka](snimke/E0533-poslije.png)
**Stanje S47** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → desni panel › Prilagodi desni panel

- **Prozračno** `rpSet=false` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0535-poslije.png)
- **Zbijeno** `rpSet=true` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0539-poslije.png)
- **Uska** `rpSet=s` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0544-poslije.png)
- **Srednja** `rpSet=m` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0548-poslije.png)
**Stanje S59** — alatna traka › mode Kako vidi nastavnik → desni panel › s2LitView Pregled literature

- **Autor A (2019b) Naslov knjige knjiga 1** `s2Open` _(.dialog › .s2tab)_ → Zatvara se dijalog. U desni panel: dodano «knjiga», «u radu 1× ›», «Gdje je citirano (1)», «2.1» i još 4; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.». Element nestaje nakon klika. Pomiče prikaz (scroll desno: 0→162) [snimka](snimke/E0550-poslije.png)
**Stanje S47** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → desni panel › Prilagodi desni panel

- **Široka** `rpSet=l` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0552-poslije.png)
**Stanje S59** — alatna traka › mode Kako vidi nastavnik → desni panel › s2LitView Pregled literature

- **Autor A (2019a) Čitanje naglas u razrednoj nastavi članak 0** `s2Open` _(.dialog › .s2tab)_ → Zatvara se dijalog. U desni panel: dodano «članak», «nije citirano», «Potvrde iz izvora (0)», «Student nije priložio potvrdu.» i još 1; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.». Element nestaje nakon klika. Pomiče prikaz (scroll desno: 0→85) [snimka](snimke/E0553-poslije.png)
- **Autor B (2021) Naslov članka članak 0** `s2Open` _(.dialog › .s2tab)_ → Zatvara se dijalog. U desni panel: dodano «članak», «nije citirano», «Potvrde iz izvora (0)», «Student nije priložio potvrdu.» i još 1; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.». U glavnom dijelu (izvan teksta): dodano «1». Element nestaje nakon klika. Pomiče prikaz (scroll desno: 0→85) [snimka](snimke/E0556-poslije.png)
**Stanje S47** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → desni panel › Prilagodi desni panel

- **Vrati zadano** `rpReset` _(.dialog › .foot)_ → bez vidljive promjene
**Stanje S60** — Označen odlomak u listu (trostruki klik) → desni panel › sessNew Započni sesiju pisanja

- **150** `sessPick=150` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0559-poslije.png)
**Stanje S59** — alatna traka › mode Kako vidi nastavnik → desni panel › s2LitView Pregled literature

- **Autor C (2017) Jezični razvoj u školi knjiga 1** `s2Open` _(.dialog › .s2tab)_ → Zatvara se dijalog. U desni panel: dodano «knjiga», «u radu 1× ›», «Gdje je citirano (1)», «1» i još 4; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.». Element nestaje nakon klika. Pomiče prikaz (scroll desno: 0→162) [snimka](snimke/E0560-poslije.png)
**Stanje S47** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → desni panel › Prilagodi desni panel

- **Gotovo** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0562-poslije.png)
**Stanje S60** — Označen odlomak u listu (trostruki klik) → desni panel › sessNew Započni sesiju pisanja

- **300** `sessPick=300` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0563-poslije.png)
**Stanje S59** — alatna traka › mode Kako vidi nastavnik → desni panel › s2LitView Pregled literature

- **MZO (2023) Kurikulum nastavnoga predmeta Hrvatski jezik ins…** `s2Open` _(.dialog › .s2tab)_ → Zatvara se dijalog. U desni panel: dodano «institucijski autor», «u radu 1× ›», «Gdje je citirano (1)», «2.1» i još 4; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.». Element nestaje nakon klika. Pomiče prikaz (scroll desno: 0→162) [snimka](snimke/E0564-poslije.png)
**Stanje S60** — Označen odlomak u listu (trostruki klik) → desni panel › sessNew Započni sesiju pisanja

- **500** `sessPick=500` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0566-poslije.png)
**Stanje S59** — alatna traka › mode Kako vidi nastavnik → desni panel › s2LitView Pregled literature

- **Označi literaturu pregledanom** `s2Seen` _(.dialog › .foot)_ → U dijalogu: dodano «5 izvora · citirano 3 · s potvrdom 0 · novo od pregleda 30.…»; uklonjeno «5 izvora · citirano 3 · s potvrdom 0 · mentor još nije ozna…». Obavijest: «Zapisano. Izvori dodani nakon ovoga bit će označeni kao nov…» [snimka](snimke/E0567-poslije.png)
**Stanje S62** — alatna traka › mode Kako vidi nastavnik → alatna traka › Što se bilježi

- **Zatvori** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0569-poslije.png)
**Stanje S60** — Označen odlomak u listu (trostruki klik) → desni panel › sessNew Započni sesiju pisanja

- **bez cilja** `sessPick=0` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0570-poslije.png)
**Stanje S59** — alatna traka › mode Kako vidi nastavnik → desni panel › s2LitView Pregled literature

- **Zatvori** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0571-poslije.png)
**Stanje S63** — Označen odlomak u listu (trostruki klik) → alatna traka › holes 2 za provjeru

- **! Poglavlje 1 …čitanja u nastavi treba još provjeriti [prov…** `jumpClose` _(.dialog)_ → Zatvara se dijalog. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 2161→2187) [snimka](snimke/E0573-poslije.png)
**Stanje S60** — Označen odlomak u listu (trostruki klik) → desni panel › sessNew Započni sesiju pisanja

- **25 min** `sessPick=25` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0574-poslije.png)
**Stanje S64** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Jedna rečenica za sljedeći put Poruka sebi

- **Odustani** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0575-poslije.png)
**Stanje S63** — Označen odlomak u listu (trostruki klik) → alatna traka › holes 2 za provjeru

- **! Poglavlje 4 …pomaže, ali se razlikuju u procjeni koliko […** `jumpClose` _(.dialog)_ → Zatvara se dijalog. U desni panel: dodano «4. Zaključak», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 3. U alatna traka: uklonjeno «označeno: 32 riječi». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 2161→2640, lijevo: 0→241) [snimka](snimke/E0577-poslije.png)
**Stanje S60** — Označen odlomak u listu (trostruki klik) → desni panel › sessNew Započni sesiju pisanja

- **45 min** `sessPick=45` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0578-poslije.png)
**Stanje S64** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Jedna rečenica za sljedeći put Poruka sebi

- **Spremi** `askOk` _(.dialog › .foot)_ → Zatvara se dijalog. Obavijest: «Poruka je obrisana.». Element nestaje nakon klika [snimka](snimke/E0579-poslije.png)
**Stanje S63** — Označen odlomak u listu (trostruki klik) → alatna traka › holes 2 za provjeru

- **Zatvori** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0581-poslije.png)
**Stanje S60** — Označen odlomak u listu (trostruki klik) → desni panel › sessNew Započni sesiju pisanja

- **90 min** `sessPick=90` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0582-poslije.png)
- **bez cilja** `sessPick=0` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0585-poslije.png)
- **Odustani** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0589-poslije.png)
- **Započni** `sessStart` _(.dialog › .foot)_ → Zatvara se dijalog. U desni panel: dodano «Sesija +0 / 300 riječi · 0 / 45 min», «Završi»; uklonjeno «Započni sesiju pisanja», «cilj za danas». Element nestaje nakon klika [snimka](snimke/E0591-poslije.png)
**Stanje S69** — alatna traka › mode Kako vidi nastavnik → alatna traka › Spremljeni komentari ▾ → izbornik › c2Tpls Uredi spremljene komentare

- **Ukloni** `c2TplDel` _(.dialog › .fx)_ → U dijalogu: ; uklonjeno «Tvrdnja traži izvor. Odakle je ovaj podatak?», «mora se popraviti · pravilo: Tvrdnja traži izvor», «Ukloni» [snimka](snimke/E0592-poslije.png)
- **Ukloni** `c2TplDel` _(.dialog › .fx)_ → U dijalogu: ; uklonjeno «Ovo je prepričavanje izvora. Što iz toga slijedi za Vaše pi…», «mora se popraviti», «Ukloni» [snimka](snimke/E0596-poslije.png)
- **Ukloni** `c2TplDel` _(.dialog › .fx)_ → U dijalogu: ; uklonjeno «Dodajte stranicu u navod.», «mora se popraviti · pravilo: Navod sa stranicom», «Ukloni» [snimka](snimke/E0600-poslije.png)
- **Ukloni** `c2TplDel` _(.dialog › .fx)_ → U dijalogu: ; uklonjeno «Dobro povezano s prethodnim poglavljem.», «pohvala», «Ukloni». Element nestaje nakon klika [snimka](snimke/E0604-poslije.png)
**Stanje S74** — alatna traka › Umetni ▾ → izbornik › insFn Fusnota objašnjenje na dnu

- **Odustani** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0605-poslije.png)
**Stanje S69** — alatna traka › mode Kako vidi nastavnik → alatna traka › Spremljeni komentari ▾ → izbornik › c2Tpls Uredi spremljene komentare

- **+ Novi** `c2TplNew` _(.dialog › .foot)_ → U dijalogu: dodano «Novi spremljeni komentar», «Tekst komentara», «Odustani», «Spremi»; uklonjeno «Spremljeni komentari», «Česte primjedbe koje ubacujete jednim klikom. U Ducturi vri…», «Tvrdnja traži izvor. Odakle je ovaj podatak?», «mora se popraviti · pravilo: Tvrdnja traži izvor» i još 12. Element nestaje nakon klika. Fokus prelazi na polje textarea#askV [snimka](snimke/E0608-poslije.png)
**Stanje S74** — alatna traka › Umetni ▾ → izbornik › insFn Fusnota objašnjenje na dnu

- **Umetni** `askOk` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0609-poslije.png)
**Stanje S69** — alatna traka › mode Kako vidi nastavnik → alatna traka › Spremljeni komentari ▾ → izbornik › c2Tpls Uredi spremljene komentare

- **Gotovo** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0613-poslije.png)
**Stanje S77** — alatna traka › Pošalji mentoru 5 → izbornik › sendReview Pošalji doradu

- **Odustani** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0625-poslije.png)
- **Pošalji** `sendDo` _(.dialog › .foot)_ → Zatvara se dijalog. Obavijest: «Dorada je poslana. Mentor dobiva obavijest.». Element nestaje nakon klika [snimka](snimke/E0629-poslije.png)
**Stanje S78** — alatna traka › Umetni ▾ → izbornik › phrases Fraza /fraza

- **Uvod i cilj** `phrCat` _(.dialog › .row)_ → bez vidljive promjene
- **Pregled literature** `phrCat` _(.dialog › .row)_ → U dijalogu: dodano «Prema …, …», «… ističe da …», «U literaturi se razlikuju dva pristupa: …», «Za razliku od …, … tvrdi da …»; uklonjeno «Cilj je ovog rada …», «Rad polazi od pitanja …», «U radu se analizira …», «Rad je podijeljen na … dijela.» [snimka](snimke/E0633-poslije.png)
- **Argument** `phrCat` _(.dialog › .row)_ → U dijalogu: dodano «Iz toga proizlazi da …», «To upućuje na zaključak da …», «Ključan razlog za to jest …»; uklonjeno «Cilj je ovog rada …», «Rad polazi od pitanja …», «U radu se analizira …», «Rad je podijeljen na … dijela.» [snimka](snimke/E0636-poslije.png)
**Stanje S82** — alatna traka › Prikaz ▾ → izbornik › help Pomoć u tekstu koliko upozorenja želite

- **Mirno** `level=mirno` _(.dialog › .seg)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0638-poslije.png)
**Stanje S78** — alatna traka › Umetni ▾ → izbornik › phrases Fraza /fraza

- **Ograda** `phrCat` _(.dialog › .row)_ → U dijalogu: dodano «Međutim, …», «S druge strane, …», «Ta se tvrdnja može osporiti jer …», «Unatoč tome, …»; uklonjeno «Cilj je ovog rada …», «Rad polazi od pitanja …», «U radu se analizira …», «Rad je podijeljen na … dijela.» [snimka](snimke/E0640-poslije.png)
**Stanje S82** — alatna traka › Prikaz ▾ → izbornik › help Pomoć u tekstu koliko upozorenja želite

- **Osnovno** `level=osnovno` _(.dialog › .seg)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen» [snimka](snimke/E0642-poslije.png)
**Stanje S78** — alatna traka › Umetni ▾ → izbornik › phrases Fraza /fraza

- **Prijelaz** `phrCat` _(.dialog › .row)_ → U dijalogu: dodano «Osim toga, …», «Nadalje, …», «Iz toga proizlazi da …», «Nakon što je opisano …, u nastavku se razmatra …»; uklonjeno «Cilj je ovog rada …», «Rad polazi od pitanja …», «U radu se analizira …», «Rad je podijeljen na … dijela.» [snimka](snimke/E0644-poslije.png)
**Stanje S82** — alatna traka › Prikaz ▾ → izbornik › help Pomoć u tekstu koliko upozorenja želite

- **Sve** `level=sve` _(.dialog › .seg)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0645-poslije.png)
**Stanje S83** — Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾ → izbornik › noteSelf Poruka sebi za sljedeći put

- **Odustani** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0646-poslije.png)
**Stanje S78** — alatna traka › Umetni ▾ → izbornik › phrases Fraza /fraza

- **Primjer** `phrCat` _(.dialog › .row)_ → U dijalogu: dodano «Primjerice, …», «To se vidi na primjeru …», «Kao ilustracija može poslužiti …»; uklonjeno «Cilj je ovog rada …», «Rad polazi od pitanja …», «U radu se analizira …», «Rad je podijeljen na … dijela.» [snimka](snimke/E0648-poslije.png)
**Stanje S82** — alatna traka › Prikaz ▾ → izbornik › help Pomoć u tekstu koliko upozorenja želite

- **Vlastito** `level=vlastito` _(.dialog › .seg)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen» [snimka](snimke/E0649-poslije.png)
**Stanje S83** — Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾ → izbornik › noteSelf Poruka sebi za sljedeći put

- **Spremi** `askOk` _(.dialog › .foot)_ → Zatvara se dijalog. Obavijest: «Poruka je obrisana.». Element nestaje nakon klika [snimka](snimke/E0651-poslije.png)
**Stanje S78** — alatna traka › Umetni ▾ → izbornik › phrases Fraza /fraza

- **Zaključak** `phrCat` _(.dialog › .row)_ → U dijalogu: dodano «Zaključno, …», «Analiza je pokazala da …», «Ograničenje je ovog rada …», «Otvorenim ostaje pitanje …»; uklonjeno «Cilj je ovog rada …», «Rad polazi od pitanja …», «U radu se analizira …», «Rad je podijeljen na … dijela.» [snimka](snimke/E0652-poslije.png)
**Stanje S82** — alatna traka › Prikaz ▾ → izbornik › help Pomoć u tekstu koliko upozorenja želite

- **on** _(.dialog › .check)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Stanje elementa: označeno true → false [snimka](snimke/E0653-poslije.png)
**Stanje S84** — alatna traka › Umetni ▾ → izbornik › acParts Dijelovi rada izjava, zahvala, životopis, kazalo

- **on** _(.dialog › .check)_ → U dijalogu: dodano «Ako ostavite prazno, koristi se opći tekst prikazan u polju…». Stanje elementa: označeno false → true [snimka](snimke/E0655-poslije.png)
**Stanje S78** — alatna traka › Umetni ▾ → izbornik › phrases Fraza /fraza

- **Cilj je ovog rada …** `phrIns` _(.dialog)_ → Zatvara se dijalog. U lijevi panel: dodano «Cilj je ovog rada …Čitanje naglas i razvoj rječnika u prvim…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «Cilj je ovog rada …Čitanje naglas i razvoj rječnika u prvim…», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+19 znakova): dodano «Cilj je ovog rada …Čitanje naglas i razvoj rječnika u prvim…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0656-poslije.png)
**Stanje S82** — alatna traka › Prikaz ▾ → izbornik › help Pomoć u tekstu koliko upozorenja želite

- **on** _(.dialog › .check)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Stanje elementa: označeno true → false [snimka](snimke/E0657-poslije.png)
**Stanje S84** — alatna traka › Umetni ▾ → izbornik › acParts Dijelovi rada izjava, zahvala, životopis, kazalo

- **on** _(.dialog › .check)_ → Stanje elementa: označeno false → true [snimka](snimke/E0659-poslije.png)
**Stanje S78** — alatna traka › Umetni ▾ → izbornik › phrases Fraza /fraza

- **Rad polazi od pitanja …** `phrIns` _(.dialog)_ → Zatvara se dijalog. U lijevi panel: dodano «Rad polazi od pitanja …Čitanje naglas i razvoj rječnika u p…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «Rad polazi od pitanja …Čitanje naglas i razvoj rječnika u p…», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+23 znakova): dodano «Rad polazi od pitanja …Čitanje naglas i razvoj rječnika u p…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0660-poslije.png)
**Stanje S82** — alatna traka › Prikaz ▾ → izbornik › help Pomoć u tekstu koliko upozorenja želite

- **on** _(.dialog › .check)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Stanje elementa: označeno true → false [snimka](snimke/E0661-poslije.png)
**Stanje S84** — alatna traka › Umetni ▾ → izbornik › acParts Dijelovi rada izjava, zahvala, životopis, kazalo

- **on** _(.dialog › .check)_ → Stanje elementa: označeno false → true [snimka](snimke/E0663-poslije.png)
**Stanje S78** — alatna traka › Umetni ▾ → izbornik › phrases Fraza /fraza

- **U radu se analizira …** `phrIns` _(.dialog)_ → Zatvara se dijalog. U lijevi panel: dodano «U radu se analizira …Čitanje naglas i razvoj rječnika u prv…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «U radu se analizira …Čitanje naglas i razvoj rječnika u prv…», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+21 znakova): dodano «U radu se analizira …Čitanje naglas i razvoj rječnika u prv…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1300) [snimka](snimke/E0664-poslije.png)
**Stanje S82** — alatna traka › Prikaz ▾ → izbornik › help Pomoć u tekstu koliko upozorenja želite

- **on** _(.dialog › .check)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». U glavnom dijelu (izvan teksta): dodano «1». Stanje elementa: označeno true → false [snimka](snimke/E0665-poslije.png)
**Stanje S84** — alatna traka › Umetni ▾ → izbornik › acParts Dijelovi rada izjava, zahvala, životopis, kazalo

- **on** _(.dialog › .check)_ → Stanje elementa: označeno false → true [snimka](snimke/E0667-poslije.png)
**Stanje S78** — alatna traka › Umetni ▾ → izbornik › phrases Fraza /fraza

- **Rad je podijeljen na … dijela.** `phrIns` _(.dialog)_ → Zatvara se dijalog. U lijevi panel: dodano «Rad je podijeljen na … dijela.Čitanje naglas i razvoj rječn…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «Rad je podijeljen na … dijela.Čitanje naglas i razvoj rječn…», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+30 znakova): dodano «Rad je podijeljen na … dijela.Čitanje naglas i razvoj rječn…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1300) [snimka](snimke/E0668-poslije.png)
**Stanje S82** — alatna traka › Prikaz ▾ → izbornik › help Pomoć u tekstu koliko upozorenja želite

- **on** _(.dialog › .check)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Stanje elementa: označeno true → false [snimka](snimke/E0669-poslije.png)
**Stanje S84** — alatna traka › Umetni ▾ → izbornik › acParts Dijelovi rada izjava, zahvala, životopis, kazalo

- **on** _(.dialog › .check)_ → U glavnom dijelu (izvan teksta): dodano «1». Stanje elementa: označeno false → true [snimka](snimke/E0671-poslije.png)
**Stanje S78** — alatna traka › Umetni ▾ → izbornik › phrases Fraza /fraza

- **Zatvori** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0672-poslije.png)
**Stanje S82** — alatna traka › Prikaz ▾ → izbornik › help Pomoć u tekstu koliko upozorenja želite

- **on** _(.dialog › .check)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Stanje elementa: označeno false → true [snimka](snimke/E0673-poslije.png)
**Stanje S84** — alatna traka › Umetni ▾ → izbornik › acParts Dijelovi rada izjava, zahvala, životopis, kazalo

- **on** _(.dialog › .check)_ → Stanje elementa: označeno false → true [snimka](snimke/E0675-poslije.png)
**Stanje S85** — Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾ → izbornik › history Povijest rada

- **Spremi točku** `pointSave` _(.dialog)_ → U dijalogu: dodano «Naziv nove točke», «Odustani», «Spremi»; uklonjeno «Povijest rada», «Spremljene točke. Točka nastaje sama pri predaji etape, sla…», «Prva predaja na pregled, runda 1», «30. 11. 2026., 22:54 · 140 riječi» i još 3. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika. Fokus prelazi na polje input#askV[npr. Prije preslagivanja Analize] [snimka](snimke/E0676-poslije.png)
**Stanje S82** — alatna traka › Prikaz ▾ → izbornik › help Pomoć u tekstu koliko upozorenja želite

- **on** _(.dialog › .check)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». U glavnom dijelu (izvan teksta): dodano «1». Stanje elementa: označeno false → true [snimka](snimke/E0677-poslije.png)
**Stanje S84** — alatna traka › Umetni ▾ → izbornik › acParts Dijelovi rada izjava, zahvala, životopis, kazalo

- **on** _(.dialog › .check)_ → Stanje elementa: označeno false → true [snimka](snimke/E0679-poslije.png)
**Stanje S82** — alatna traka › Prikaz ▾ → izbornik › help Pomoć u tekstu koliko upozorenja želite

- **on** _(.dialog › .check)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Stanje elementa: označeno false → true [snimka](snimke/E0680-poslije.png)
**Stanje S85** — Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾ → izbornik › history Povijest rada

- **Usporedi sa sadašnjim** `pointCmp` _(.dialog › .fx)_ → U dijalogu: dodano «Usporedba s točkom „Prva predaja na pregled, runda 1”», «Brisano je precrtano, dodano je označeno.», «Nema promjena od zadnje predaje na pregled.»; uklonjeno «Povijest rada», «Spremljene točke. Točka nastaje sama pri predaji etape, sla…», «Spremi točku», «Prva predaja na pregled, runda 1» i još 3. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika [snimka](snimke/E0681-poslije.png)
**Stanje S84** — alatna traka › Umetni ▾ → izbornik › acParts Dijelovi rada izjava, zahvala, životopis, kazalo

- **Gotovo** `acPartsOk` _(.dialog › .foot)_ → Zatvara se dijalog. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Element nestaje nakon klika [snimka](snimke/E0683-poslije.png)
**Stanje S82** — alatna traka › Prikaz ▾ → izbornik › help Pomoć u tekstu koliko upozorenja želite

- **on** _(.dialog › .check)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Stanje elementa: označeno false → true [snimka](snimke/E0684-poslije.png)
**Stanje S85** — Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾ → izbornik › history Povijest rada

- **Vrati** `pointBack` _(.dialog › .fx)_ → U dijalogu: dodano «Potvrdi vraćanje»; uklonjeno «Vrati». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika [snimka](snimke/E0685-poslije.png)
**Stanje S82** — alatna traka › Prikaz ▾ → izbornik › help Pomoć u tekstu koliko upozorenja želite

- **on** _(.dialog › .check)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Stanje elementa: označeno false → true [snimka](snimke/E0688-poslije.png)
**Stanje S85** — Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾ → izbornik › history Povijest rada

- **Zatvori** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika [snimka](snimke/E0692-poslije.png)
**Stanje S82** — alatna traka › Prikaz ▾ → izbornik › help Pomoć u tekstu koliko upozorenja želite

- **on** _(.dialog › .check)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Stanje elementa: označeno false → true [snimka](snimke/E0693-poslije.png)
- **on** _(.dialog › .check)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Stanje elementa: označeno true → false [snimka](snimke/E0696-poslije.png)
- **Zatvori** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0698-poslije.png)
**Stanje S91** — alatna traka › Prikaz ▾ → izbornik › t2Legend Što znače oznake

- **[?]** _(.dialog › .fx › .t2s)_ → bez vidljive promjene
**Stanje S92** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾ → izbornik › print Pregled ispisa A4 po FPZG-u

- **često** _(.dialog › .a4 › .a4p)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0701-poslije.png)
**Stanje S91** — alatna traka › Prikaz ▾ → izbornik › t2Legend Što znače oznake

- **(Autor, 2020)** _(.dialog › .fx › .t2s)_ → bez vidljive promjene
**Stanje S94** — alatna traka › Prikaz ▾ → izbornik › rMods Dodaci editora formule, kod

- **Isključeno** `rModTog` _(.dialog › .fx)_ → U dijalogu: dodano «Matematički izrazi s brojem, upisani u LaTeX-u · Vaš izbor», «Uključeno»; uklonjeno «Matematički izrazi s brojem, upisani u LaTeX-u · profil ga …», «Isključeno» [snimka](snimke/E0704-poslije.png)
**Stanje S91** — alatna traka › Prikaz ▾ → izbornik › t2Legend Što znače oznake

- **označeni tekst** _(.dialog › .fx › .t2s)_ → bez vidljive promjene
**Stanje S92** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾ → izbornik › print Pregled ispisa A4 po FPZG-u

- **se** _(.dialog › .a4 › .a4p)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0706-poslije.png)
**Stanje S94** — alatna traka › Prikaz ▾ → izbornik › rMods Dodaci editora formule, kod

- **Isključeno** `rModTog` _(.dialog › .fx)_ → U dijalogu: dodano «Blok programskog koda u pismu jednake širine · Vaš izbor», «Uključeno»; uklonjeno «Blok programskog koda u pismu jednake širine · profil ga ne…», «Isključeno» [snimka](snimke/E0708-poslije.png)
**Stanje S91** — alatna traka › Prikaz ▾ → izbornik › t2Legend Što znače oznake

- **(Autor, 2020)** _(.dialog › .fx › .t2s)_ → bez vidljive promjene
**Stanje S92** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾ → izbornik › print Pregled ispisa A4 po FPZG-u

- **opisuje** _(.dialog › .a4 › .a4p)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0711-poslije.png)
**Stanje S94** — alatna traka › Prikaz ▾ → izbornik › rMods Dodaci editora formule, kod

- **Isključeno** `rModTog` _(.dialog › .fx)_ → U dijalogu: dodano «Kemijski izrazi i jednadžbe, upisani kao \ce{H2SO4} · Vaš i…», «Uključeno»; uklonjeno «Kemijski izrazi i jednadžbe, upisani kao \ce{H2SO4} · profi…», «Isključeno». Element nestaje nakon klika [snimka](snimke/E0712-poslije.png)
**Stanje S91** — alatna traka › Prikaz ▾ → izbornik › t2Legend Što znače oznake

- **pogrješka** _(.dialog › .fx › .t2s)_ → bez vidljive promjene
**Stanje S92** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾ → izbornik › print Pregled ispisa A4 po FPZG-u

- **kao** _(.dialog › .a4 › .a4p)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0715-poslije.png)
**Stanje S94** — alatna traka › Prikaz ▾ → izbornik › rMods Dodaci editora formule, kod

- **FPZG (autor, godina)** `m2Cite=fpzg` _(.dialog › .row)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen» [snimka](snimke/E0716-poslije.png)
**Stanje S91** — alatna traka › Prikaz ▾ → izbornik › t2Legend Što znače oznake

- **zalijepljeni tekst** _(.dialog › .fx › .t2s)_ → bez vidljive promjene
**Stanje S92** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾ → izbornik › print Pregled ispisa A4 po FPZG-u

- **(Autor C, 2017: 7)** _(.dialog › .a4 › .a4p)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0719-poslije.png)
**Stanje S94** — alatna traka › Prikaz ▾ → izbornik › rMods Dodaci editora formule, kod

- **APA** `m2Cite=apa` _(.dialog › .row)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+5 znakova): dodano «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…»; uklonjeno «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…» [snimka](snimke/E0720-poslije.png)
**Stanje S91** — alatna traka › Prikaz ▾ → izbornik › t2Legend Što znače oznake

- **tekst iz pomoćnika** _(.dialog › .fx › .t2s)_ → bez vidljive promjene
**Stanje S94** — alatna traka › Prikaz ▾ → izbornik › rMods Dodaci editora formule, kod

- **Chicago** `m2Cite=chicago` _(.dialog › .row)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (-3 znakova): dodano «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…», «Više autora tvrdi da redovito zajedničko čitanje proširuje …», «Kurikulum predviđa čitanje naglas kao redovitu aktivnost u …»; uklonjeno «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…», «Više autora tvrdi da redovito zajedničko čitanje proširuje …», «Kurikulum predviđa čitanje naglas kao redovitu aktivnost u …» [snimka](snimke/E0723-poslije.png)
**Stanje S92** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾ → izbornik › print Pregled ispisa A4 po FPZG-u

- **[** _(.dialog › .a4 › .a4p)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0724-poslije.png)
**Stanje S91** — alatna traka › Prikaz ▾ → izbornik › t2Legend Što znače oznake

- **Zatvori** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0725-poslije.png)
**Stanje S94** — alatna traka › Prikaz ▾ → izbornik › rMods Dodaci editora formule, kod

- **IEEE [1]** `m2Cite=ieee` _(.dialog › .row)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (-28 znakova): dodano «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…», «Više autora tvrdi da redovito zajedničko čitanje proširuje …», «Kurikulum predviđa čitanje naglas kao redovitu aktivnost u …»; uklonjeno «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…», «Više autora tvrdi da redovito zajedničko čitanje proširuje …», «Kurikulum predviđa čitanje naglas kao redovitu aktivnost u …» [snimka](snimke/E0727-poslije.png)
**Stanje S95** — alatna traka › Prikaz ▾ → izbornik › pgInfo Oblik stranice po pravilima fakulteta

- **Zatvori** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0728-poslije.png)
**Stanje S92** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾ → izbornik › print Pregled ispisa A4 po FPZG-u

- **provjeri** _(.dialog › .a4 › .a4p)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0729-poslije.png)
**Stanje S94** — alatna traka › Prikaz ▾ → izbornik › rMods Dodaci editora formule, kod

- **Vancouver [1]** `m2Cite=vancouver` _(.dialog › .row)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (-28 znakova): dodano «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…», «Više autora tvrdi da redovito zajedničko čitanje proširuje …», «Kurikulum predviđa čitanje naglas kao redovitu aktivnost u …»; uklonjeno «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…», «Više autora tvrdi da redovito zajedničko čitanje proširuje …», «Kurikulum predviđa čitanje naglas kao redovitu aktivnost u …» [snimka](snimke/E0731-poslije.png)
**Stanje S92** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾ → izbornik › print Pregled ispisa A4 po FPZG-u

- **]** _(.dialog › .a4 › .a4p)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0732-poslije.png)
**Stanje S94** — alatna traka › Prikaz ▾ → izbornik › rMods Dodaci editora formule, kod

- **U fusnotama (pravo)** `m2Cite=fusnote` _(.dialog › .row)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0734-poslije.png)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Ikone** `tbLook=i` _(.dialog › .row)_ → bez vidljive promjene
**Stanje S98** — alatna traka › Prikaz ▾ → izbornik › tbKeys Prečaci Ctrl+/

- **Zatvori** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0736-poslije.png)
**Stanje S92** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾ → izbornik › print Pregled ispisa A4 po FPZG-u

- **redovito** _(.dialog › .a4 › .a4p)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0737-poslije.png)
**Stanje S94** — alatna traka › Prikaz ▾ → izbornik › rMods Dodaci editora formule, kod

- **Gotovo** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. U glavnom dijelu (izvan teksta): dodano «1». Element nestaje nakon klika [snimka](snimke/E0738-poslije.png)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Ikone i riječi** `tbLook=b` _(.dialog › .row)_ → U alatna traka: dodano «Poništi», «Navod», «Komentar», «Umetni» i još 6; uklonjeno «B», «I», «3», «▾» i još 5. U glavnom dijelu (izvan teksta): dodano «1» [snimka](snimke/E0739-poslije.png)
**Stanje S99** — alatna traka › Prikaz ▾ → izbornik › tbOnb Prvi koraci kratak uvod

- **Preskoči** `onbEnd` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0740-poslije.png)
**Stanje S92** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾ → izbornik › print Pregled ispisa A4 po FPZG-u

- **zajedničko** _(.dialog › .a4 › .a4p)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0741-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Riječi** `tbLook=w` _(.dialog › .row)_ → U alatna traka: dodano «Poništi», «Podebljano», «Kurziv», «Marker▾» i još 11; uklonjeno «B», «I», «▾», «1» i još 13 [snimka](snimke/E0743-poslije.jpg)
**Stanje S99** — alatna traka › Prikaz ▾ → izbornik › tbOnb Prvi koraci kratak uvod

- **Dalje** `onbNext` _(.dialog › .foot)_ → U dijalogu: dodano «Prvi koraci · 2 od 3», «Naredbe s /», «Upišite / za tablicu, sliku, fusnotu, frazu ili oznaku Za p…»; uklonjeno «Prvi koraci · 1 od 3», «Navod s @», «Upišite @ i početak prezimena autora. Ductura ponudi izvore…» [snimka](snimke/E0744-poslije.jpg)
**Stanje S92** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾ → izbornik › print Pregled ispisa A4 po FPZG-u

- **čitanje** _(.dialog › .a4 › .a4p)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0745-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **←** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S92** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾ → izbornik › print Pregled ispisa A4 po FPZG-u

- **proširuje** _(.dialog › .a4 › .a4p)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0749-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **→** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S92** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾ → izbornik › print Pregled ispisa A4 po FPZG-u

- **rječnik** _(.dialog › .a4 › .a4p)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0753-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Na traci** `tbTog` _(.dialog › .fx)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾». U glavnom dijelu (izvan teksta): dodano «1» [snimka](snimke/E0754-poslije.jpg)
- **←** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S92** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾ → izbornik › print Pregled ispisa A4 po FPZG-u

- **djeteta** _(.dialog › .a4 › .a4p)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0758-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **→** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S92** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾ → izbornik › print Pregled ispisa A4 po FPZG-u

- **(Autor A, 2019b)** _(.dialog › .a4 › .a4p)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0762-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Na traci** `tbTog` _(.dialog › .fx)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾» [snimka](snimke/E0764-poslije.jpg)
**Stanje S92** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾ → izbornik › print Pregled ispisa A4 po FPZG-u

- **(Autor B, 2021)** _(.dialog › .a4 › .a4p)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0766-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **←** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S92** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾ → izbornik › print Pregled ispisa A4 po FPZG-u

- **(MZO, 2023)** _(.dialog › .a4 › .a4p)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0770-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **→** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S92** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾ → izbornik › print Pregled ispisa A4 po FPZG-u

- **[** _(.dialog › .a4 › .a4p)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0774-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Na traci** `tbTog` _(.dialog › .fx)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «B» [snimka](snimke/E0775-poslije.jpg)
**Stanje S92** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾ → izbornik › print Pregled ispisa A4 po FPZG-u

- **izvor** _(.dialog › .a4 › .a4p)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0778-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **←** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S92** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾ → izbornik › print Pregled ispisa A4 po FPZG-u

- **]** _(.dialog › .a4 › .a4p)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0782-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **→** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **Popis Sva poglavlja i potpoglavlja u jednom popisu; opcije …** `rcSet=a` _(.dialog)_ → U lijevi panel: dodano «Popis», «Sklopi sve», «⋯», «▾» i još 14; uklonjeno «Dvije razine», «skica», «›», «skica · 1 potpoglavlje» i još 11. Stanje elementa: aria-pressed false → true [snimka](snimke/E0785-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Na traci** `tbTog` _(.dialog › .fx)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «I» [snimka](snimke/E0786-poslije.jpg)
**Stanje S92** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾ → izbornik › print Pregled ispisa A4 po FPZG-u

- **Zatvori** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika [snimka](snimke/E0787-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice…** `rcSet=b` _(.dialog)_ → U lijevi panel: dodano «Kartice», «Struktura», «Zahtjevi», «Prikazi» i još 38; uklonjeno «Dvije razine», «›», «skica · 1 potpoglavlje», «›» i još 13. Mijenja se odabir u padajućem popisu (blockStyle=p,=uvod). Stanje elementa: aria-pressed false → true [snimka](snimke/E0789-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **←** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Prirodoslovno-matematički fakultet** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Prirodoslovno područje», «formule i teoremi, programski kod, kemijske formule», «autor-godina (APA) (iz pravila fakulteta)», «Popis kratica» i još 15; uklonjeno «Društveno područje», «osnovni alati, bez dodataka», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad» i još 23 [snimka](snimke/E0791-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **→** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **Dvije razine Prvo samo poglavlja; klik otvara poglavlje s o…** `rcSet=c` _(.dialog)_ → bez vidljive promjene
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Arhitektonski fakultet** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Tehničko područje», «formule i teoremi», «IEEE, brojčani (uobičajeno za područje, fakultet ga nije pr…», «Popis kratica» i još 5; uklonjeno «Društveno područje», «osnovni alati, bez dodataka», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad» i još 23 [snimka](snimke/E0795-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Na traci** `tbTog` _(.dialog › .fx)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci» [snimka](snimke/E0797-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **Isti raspored** `rcSet=same` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0798-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Fakultet elektrotehnike i računarstva** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Tehničko područje», «formule i teoremi, programski kod», «IEEE, brojčani (fakultet ima vlastiti stil; do unosa vrijed…», «Popis kratica» i još 5; uklonjeno «Društveno područje», «osnovni alati, bez dodataka», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad» i još 23 [snimka](snimke/E0799-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **←** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **Dvije razine** `rcSet=c` _(.dialog › .seg)_ → bez vidljive promjene
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Fakultet kemijskog inženjerstva i tehnologije** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Tehničko područje», «formule i teoremi, programski kod, kemijske formule», «IEEE, brojčani (uobičajeno za područje, fakultet ga nije pr…», «Popis kratica» i još 5; uklonjeno «Društveno područje», «osnovni alati, bez dodataka», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad» i još 23 [snimka](snimke/E0803-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **→** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **Popis** `rcSet=a` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0806-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Fakultet prometnih znanosti** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Tehničko područje», «formule i teoremi, programski kod», «IEEE, brojčani (fakultet ima vlastiti stil; do unosa vrijed…», «Popis kratica» i još 3; uklonjeno «Društveno područje», «osnovni alati, bez dodataka», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad» i još 23 [snimka](snimke/E0807-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Na traci** `tbTog` _(.dialog › .fx)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾» [snimka](snimke/E0808-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **on** _(.dialog › .check)_ → U lijevi panel: dodano «73 riječi · skica», «51 riječi · skica · 1 potpoglavlje», «0 riječi · skica», «16 riječi · skica»; uklonjeno «skica», «skica · 1 potpoglavlje», «skica», «skica». Stanje elementa: označeno false → true. Fokus prelazi na polje input [snimka](snimke/E0809-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Fakultet strojarstva i brodogradnje** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Tehničko područje», «formule i teoremi, programski kod», «IEEE, brojčani (fakultet ima vlastiti stil; do unosa vrijed…», «Popis kratica» i još 7; uklonjeno «Društveno područje», «osnovni alati, bez dodataka», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad» i još 23 [snimka](snimke/E0810-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **←** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **on** _(.dialog › .check)_ → Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E0812-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **→** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Geodetski fakultet** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Tehničko područje», «formule i teoremi, programski kod», «autor-godina (APA) (iz pravila fakulteta)», «Popis kratica» i još 5; uklonjeno «Društveno područje», «osnovni alati, bez dodataka», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad» i još 23 [snimka](snimke/E0814-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **on** _(.dialog › .check)_ → U lijevi panel: dodano «1 potpoglavlje»; uklonjeno «skica», «skica · 1 potpoglavlje», «skica», «skica». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E0815-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Na traci** `tbTog` _(.dialog › .fx)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «3», «2», «1». U glavnom dijelu (izvan teksta): dodano «1» [snimka](snimke/E0816-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Geotehnički fakultet** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Tehničko područje», «formule i teoremi, programski kod, kemijske formule», «IEEE, brojčani (uobičajeno za područje, fakultet ga nije pr…», «Popis kratica» i još 5; uklonjeno «Društveno područje», «osnovni alati, bez dodataka», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad» i još 23 [snimka](snimke/E0817-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **←** `tbOrd` _(.dialog › .fx)_ → U glavnom dijelu (izvan teksta): dodano «1» [snimka](snimke/E0818-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **on** _(.dialog › .check)_ → U lijevi panel: uklonjeno «2 za popraviti», «2 za popraviti», «1 za popraviti». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E0819-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Grafički fakultet** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Tehničko područje», «formule i teoremi, programski kod», «IEEE, brojčani (fakultet ima vlastiti stil; do unosa vrijed…», «Popis kratica» i još 5; uklonjeno «Društveno područje», «osnovni alati, bez dodataka», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad» i još 23 [snimka](snimke/E0820-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **→** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **Prozračno** `rcSet=false` _(.dialog › .seg)_ → bez vidljive promjene
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Građevinski fakultet** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Tehničko područje», «formule i teoremi, programski kod», «IEEE, brojčani (fakultet ima vlastiti stil; do unosa vrijed…», «Popis kratica» i još 5; uklonjeno «Društveno područje», «osnovni alati, bez dodataka», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad» i još 23 [snimka](snimke/E0823-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Na traci** `tbTog` _(.dialog › .fx)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾» [snimka](snimke/E0825-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **Zbijeno** `rcSet=true` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0826-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Metalurski fakultet** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Tehničko područje», «formule i teoremi, programski kod, kemijske formule», «IEEE, brojčani (uobičajeno za područje, fakultet ga nije pr…», «Popis kratica» i još 2; uklonjeno «Društveno područje», «osnovni alati, bez dodataka», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad» i još 24 [snimka](snimke/E0827-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **←** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **Rasklopljena** `rcSet=open` _(.dialog › .seg)_ → bez vidljive promjene
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Rudarsko-geološko-naftni fakultet** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Tehničko područje», «formule i teoremi, programski kod, kemijske formule», «autor-godina (APA) (iz pravila fakulteta)», «Popis kratica» i još 3; uklonjeno «Društveno područje», «osnovni alati, bez dodataka», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad» i još 23 [snimka](snimke/E0831-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **→** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **Sklopljena** `rcSet=closed` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0834-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Tekstilno-tehnološki fakultet** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Tehničko područje», «formule i teoremi, programski kod, kemijske formule», «Vancouver, brojčani (iz pravila fakulteta)», «Popis kratica» i još 9; uklonjeno «Društveno područje», «osnovni alati, bez dodataka», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad» i još 23 [snimka](snimke/E0835-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Na traci** `tbTog` _(.dialog › .fx)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾» [snimka](snimke/E0836-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **Samo u aktivnom** `rcSet=active` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0838-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **←** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Farmaceutsko-biokemijski fakultet** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Biomedicinsko područje», «formule i teoremi, kemijske formule», «Vancouver, brojčani (uobičajeno za područje, fakultet ga ni…», «Popis kratica» i još 3; uklonjeno «Društveno područje», «osnovni alati, bez dodataka», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad» i još 23 [snimka](snimke/E0840-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Prikazi i fusnote (0)», «›». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E0842-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **→** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **↑** `rcMove` _(.dialog › .rcsec)_ → Element je onemogućen (disabled) u ovom stanju.
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Medicinski fakultet** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Biomedicinsko područje», «kemijske formule», «autor-godina (APA) (iz pravila fakulteta)», «Popis kratica» i još 3; uklonjeno «Društveno područje», «osnovni alati, bez dodataka», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad» i još 23 [snimka](snimke/E0845-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Na traci** `tbTog` _(.dialog › .fx)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾» [snimka](snimke/E0848-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Stomatološki fakultet** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Biomedicinsko područje», «kemijske formule», «Vancouver, brojčani (iz pravila fakulteta)», «Popis kratica» i još 4; uklonjeno «Društveno područje», «osnovni alati, bez dodataka», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad» i još 24 [snimka](snimke/E0849-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **Popis Sva poglavlja i potpoglavlja u jednom popisu; opcije …** `rcSet=a` _(.dialog)_ → U lijevi panel: dodano «Popis», «⋯», «⋯», «⋯» i još 11; uklonjeno «Kartice», «Struktura», «Zahtjevi», «Prikazi» i još 33. Mijenja se odabir u padajućem popisu (blockStyle=p). Stanje elementa: aria-pressed false → true [snimka](snimke/E0850-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **←** `tbOrd` _(.dialog › .fx)_ → U glavnom dijelu (izvan teksta): dodano «1» [snimka](snimke/E0851-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Odloženo (1)», «›». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E0852-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Veterinarski fakultet** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Biomedicinsko područje», «kemijske formule», «autor-godina (APA) (iz pravila fakulteta)», «Popis kratica» i još 5; uklonjeno «Društveno područje», «osnovni alati, bez dodataka», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad» i još 23 [snimka](snimke/E0853-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice…** `rcSet=b` _(.dialog)_ → bez vidljive promjene
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **→** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Agronomski fakultet** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Biotehničko područje», «formule i teoremi, kemijske formule», «autor-godina (APA) (iz pravila fakulteta)», «Popis kratica» i još 5; uklonjeno «Društveno područje», «osnovni alati, bez dodataka», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad» i još 23 [snimka](snimke/E0857-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Na traci** `tbTog` _(.dialog › .fx)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «?» [snimka](snimke/E0858-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **Dvije razine Prvo samo poglavlja; klik otvara poglavlje s o…** `rcSet=c` _(.dialog)_ → U lijevi panel: dodano «Dvije razine», «›», «skica · 1 potpoglavlje», «›» i još 13; uklonjeno «Kartice», «Struktura», «Zahtjevi», «Prikazi» i još 38. Mijenja se odabir u padajućem popisu (blockStyle=p). Stanje elementa: aria-pressed false → true [snimka](snimke/E0859-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Fakultet šumarstva i drvne tehnologije** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Biotehničko područje», «formule i teoremi, kemijske formule», «autor-godina (APA) (iz pravila fakulteta)», «Popis kratica» i još 3; uklonjeno «Društveno područje», «osnovni alati, bez dodataka», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad» i još 23 [snimka](snimke/E0861-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **←** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **Isti raspored** `rcSet=same` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0863-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Napredak · 140 / 2 000 riječi · još 0 dana», «›». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E0864-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Prehrambeno-biotehnološki fakultet** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Biotehničko područje», «formule i teoremi, kemijske formule», «autor-godina (APA) (iz pravila fakulteta)», «Popis kratica» i još 4; uklonjeno «Društveno područje», «osnovni alati, bez dodataka», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad» i još 24 [snimka](snimke/E0865-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **→** `tbOrd` _(.dialog › .fx)_ → U glavnom dijelu (izvan teksta): dodano «1» [snimka](snimke/E0866-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **Dvije razine** `rcSet=c` _(.dialog › .seg)_ → bez vidljive promjene
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Na traci** `tbTog` _(.dialog › .fx)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci» [snimka](snimke/E0869-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Edukacijsko-rehabilitacijski fakultet** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «autor-godina (APA) (iz pravila fakulteta)», «Edukacijsko-rehabilitacijski fakultet, diplomski rad», «Edukacijsko-rehabilitacijski fakultet, doktorski rad»; uklonjeno «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad», «Pravila potvrđena», «FPZG · Master of European Studies · Master's Thesis» i još 21 [snimka](snimke/E0870-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **Popis** `rcSet=a` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0871-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **←** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Ekonomski fakultet** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «formule i teoremi», «autor-godina (APA) (iz pravila fakulteta)», «Ekonomski fakultet, diplomski rad», «Službene tehničke provjere · 40 do 60 str.» i još 8; uklonjeno «osnovni alati, bez dodataka», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad», «Pravila potvrđena» i još 22 [snimka](snimke/E0874-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **on** _(.dialog › .check)_ → U lijevi panel: dodano «73», «51», «51», «0» i još 1. Stanje elementa: označeno false → true. Fokus prelazi na polje input [snimka](snimke/E0875-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Rokovi», «›». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E0876-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **→** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Fakultet organizacije i informatike** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «formule i teoremi, programski kod», «autor-godina (APA) (uobičajeno za područje, fakultet ga nij…», «FOI, diplomski rad», «FOI, zavrsni rad»; uklonjeno «osnovni alati, bez dodataka», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad», «Pravila potvrđena» i još 22 [snimka](snimke/E0878-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **on** _(.dialog › .check)_ → Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E0879-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Na traci** `tbTog` _(.dialog › .fx)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci» [snimka](snimke/E0880-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Fakultet političkih znanosti** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → bez vidljive promjene
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **on** _(.dialog › .check)_ → Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E0883-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **←** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Kineziološki fakultet** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «formule i teoremi», «autor-godina (APA) (iz pravila fakulteta)», «Kineziološki fakultet, diplomski rad», «Službene tehničke provjere · 4 000+ riječi» i još 3; uklonjeno «osnovni alati, bez dodataka», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad», «Pravila potvrđena» i još 23 [snimka](snimke/E0886-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **→** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **on** _(.dialog › .check)_ → U lijevi panel: uklonjeno «2 za popraviti», «2 za popraviti», «2 za popraviti», «1 za popraviti». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E0888-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Nit rada», «›». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E0889-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Pravni fakultet** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «fusnote (iz pravila fakulteta)», «Pravni fakultet · doktorski studij Pravne znanosti · doktor…», «Pravni fakultet · integrirani studij Pravo · diplomski rad», «Pravni fakultet · Stručni diplomski studij Javna uprava · d…» i još 19; uklonjeno «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad», «FPZG · Master of European Studies · Master's Thesis», «FPZG · Politologija – Nacionalna sigurnost · diplomski rad» i još 19 [snimka](snimke/E0890-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Na traci** `tbTog` _(.dialog › .fx)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci» [snimka](snimke/E0891-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **Prozračno** `rcSet=false` _(.dialog › .seg)_ → bez vidljive promjene
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
- **↓** `rcMove` _(.dialog › .rcsec)_ → Element je onemogućen (disabled) u ovom stanju.
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Učiteljski fakultet** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «autor-godina (APA) (iz pravila fakulteta)», «Učiteljski fakultet, diplomski rad», «Službene tehničke provjere · 25 do 50 str.», «Učiteljski fakultet, doktorski rad» i još 2; uklonjeno «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad», «Pravila potvrđena», «FPZG · Master of European Studies · Master's Thesis» i još 22 [snimka](snimke/E0895-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **←** `tbOrd` _(.dialog › .fx)_ → U glavnom dijelu (izvan teksta): dodano «1» [snimka](snimke/E0896-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **Zbijeno** `rcSet=true` _(.dialog › .seg)_ → U lijevi panel: dodano «Uvod2 za popraviti», «Teorijski okvir2 za popraviti», «Rječnik i fonološka svjesnost2 za popraviti», «Zaključak1 za popraviti»; uklonjeno «2 za popraviti», «Uvod», «Teorijski okvir», «2 za popraviti» i još 4. Stanje elementa: aria-pressed false → true [snimka](snimke/E0897-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **Uska** `rcSet=s` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0898-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **→** `tbOrd` _(.dialog › .fx)_ → U glavnom dijelu (izvan teksta): dodano «1» [snimka](snimke/E0899-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Fakultet filozofije i religijskih znanosti** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Humanističko područje», «autor-godina (APA) (iz pravila fakulteta)», «Fakultet filozofije i religijskih znanosti, bakalaureatski …», «Službene tehničke provjere · 30+ str.» i još 3; uklonjeno «Društveno područje», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad», «Pravila potvrđena» i još 23 [snimka](snimke/E0900-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **Rasklopljena** `rcSet=open` _(.dialog › .seg)_ → bez vidljive promjene
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **Srednja** `rcSet=m` _(.dialog › .seg)_ → bez vidljive promjene
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Na traci** `tbTog` _(.dialog › .fx)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «?», «2» [snimka](snimke/E0903-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Fakultet hrvatskih studija** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Humanističko područje», «autor-godina (APA) (iz pravila fakulteta)», «Fakultet hrvatskih studija, diplomski rad», «Fakultet hrvatskih studija, doktorski rad» i još 2; uklonjeno «Društveno područje», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad», «Pravila potvrđena» i još 22 [snimka](snimke/E0904-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **Sklopljena** `rcSet=closed` _(.dialog › .seg)_ → U lijevi panel: dodano «Rasklopi sve», «▸»; uklonjeno «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 1. Stanje elementa: aria-pressed false → true [snimka](snimke/E0905-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **Široka** `rcSet=l` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0906-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **←** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Filozofski fakultet** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Humanističko područje», «fusnote (iz pravila fakulteta)», «Filozofski fakultet (Odsjek za arheologiju), diplomski (mag…», «Filozofski fakultet (Odsjek za etnologiju i kulturnu antrop…» i još 18; uklonjeno «Društveno područje», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad», «Pravila potvrđena» i još 22 [snimka](snimke/E0908-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **Samo u aktivnom** `rcSet=active` _(.dialog › .seg)_ → U lijevi panel: uklonjeno «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 1. Stanje elementa: aria-pressed false → true [snimka](snimke/E0909-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **Vrati zadano** `rcReset` _(.dialog › .foot)_ → U lijevi panel: dodano «Popis», «Sklopi sve», «⋯», «▾» i još 14; uklonjeno «Dvije razine», «skica», «›», «skica · 1 potpoglavlje» i još 11 [snimka](snimke/E0910-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **→** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Katolički bogoslovni fakultet** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Humanističko područje», «fusnote (iz pravila fakulteta)», «Katolički bogoslovni fakultet, diplomski rad», «Katolički bogoslovni fakultet, doktorski rad» i još 2; uklonjeno «Društveno područje», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad», «Pravila potvrđena» i još 22 [snimka](snimke/E0912-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Prikazi». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E0913-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Na traci** `tbTog` _(.dialog › .fx)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «2» [snimka](snimke/E0914-poslije.jpg)
**Stanje S101** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Dvije razine Prvo samo poglavlja; klik otvara poglavlje s opcijama i p

- **Gotovo** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0915-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **↑** `rcMove` _(.dialog › .rcsec)_ → Element je onemogućen (disabled) u ovom stanju.
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Teološki fakultet Matija Vlačić Ilirik** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Humanističko područje», «fusnote (uobičajeno za područje, fakultet ga nije propisao)», «TFMVI, diplomski rad», «TFMVI, prijediplomski bakalaurski rad»; uklonjeno «Društveno područje», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad», «Pravila potvrđena» i još 22 [snimka](snimke/E0917-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **←** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Akademija dramske umjetnosti** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Umjetničko područje», «Chicago autor-godina (uobičajeno za područje, fakultet ga n…», «Akademija dramske umjetnosti, Odsjek dramaturgije, diplomsk…», «Akademija dramske umjetnosti, Odsjek filmske i TV režije, d…» i još 12; uklonjeno «Društveno područje», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad», «Pravila potvrđena» i još 22 [snimka](snimke/E0922-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **→** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Odloženo 1». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E0925-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Akademija likovnih umjetnosti** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Umjetničko područje», «Chicago autor-godina (uobičajeno za područje, fakultet ga n…», «Akademija likovnih umjetnosti, diplomski rad», «Akademija likovnih umjetnosti, doktorski rad / disertacija» i još 12; uklonjeno «Društveno područje», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad», «Pravila potvrđena» i još 22 [snimka](snimke/E0926-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Na traci** `tbTog` _(.dialog › .fx)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «1» [snimka](snimke/E0927-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Muzička akademija** `rqUnit` _(.dialog › .rq-pick › .rq-units)_ → U dijalogu: dodano «Umjetničko područje», «Chicago autor-godina (fakultet ima vlastiti stil; do unosa …», «Muzička akademija, diplomski rad», «Muzička akademija, doktorski rad»; uklonjeno «Društveno područje», «FPZG autor-godina (iz pravila fakulteta)», «FPZG · doktorski studij Politologija · doktorski rad», «Pravila potvrđena» i još 22 [snimka](snimke/E0930-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **←** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **FPZG · doktorski studij Politologija · doktorski rad Pravil…** `rqSet` _(.dialog › .rq-pick › .rq-profs)_ → U lijevi panel: dodano «FPZG · doktorski studij Politologija · doktorski rad», «7 za riješiti · 5 označavate sami · 4 u redu», «Pravila potvrđena», «Sažetak na hrvatskom» i još 18; uklonjeno «FPZG · opći akademski rad», «4 za riješiti · 2 označavate sami · 1 u redu», «Službene tehničke provjere», «Sažetak u jednom odlomku, bez navoda» i još 5. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». U glavnom dijelu (izvan teksta): dodano «Doktorski rad», «Doktorski rad · Sveučilište u Zagrebu, Fakultet političkih …», «3»; uklonjeno «Seminarski rad», «Seminarski rad · Sveučilište u Zagrebu, Fakultet političkih…». Obavijest: «Namješteno: društveno područje, osnovni alati, bez dodataka…». Stanje elementa: aria-pressed false → true [snimka](snimke/E0934-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **→** `tbOrd` _(.dialog › .fx)_ → bez vidljive promjene
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Napredak». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E0937-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Na traci** `tbTog` _(.dialog › .fx)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «5». U glavnom dijelu (izvan teksta): dodano «1» [snimka](snimke/E0938-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **FPZG · Master of European Studies · Master's Thesis Pravila…** `rqSet` _(.dialog › .rq-pick › .rq-profs)_ → U lijevi panel: dodano «FPZG · Master of European Studies · Master's Thesis», «8 za riješiti · 1 označavate sami · 4 u redu», «Pravila potvrđena», «Sažetak na hrvatskom» i još 16; uklonjeno «FPZG · opći akademski rad», «4 za riješiti · 2 označavate sami · 1 u redu», «Službene tehničke provjere», «U redu (1)» i još 5. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». U glavnom dijelu (izvan teksta): dodano «Diplomski rad», «Diplomski rad · Sveučilište u Zagrebu, Fakultet političkih …»; uklonjeno «Seminarski rad», «Seminarski rad · Sveučilište u Zagrebu, Fakultet političkih…». Obavijest: «Namješteno: društveno područje, osnovni alati, bez dodataka…». Stanje elementa: aria-pressed false → true [snimka](snimke/E0939-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Na traci** `tbTog` _(.dialog › .fx)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾». U glavnom dijelu (izvan teksta): dodano «1» [snimka](snimke/E0942-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **FPZG · Politologija – Nacionalna sigurnost · diplomski rad …** `rqSet` _(.dialog › .rq-pick › .rq-profs)_ → U lijevi panel: dodano «FPZG · Politologija – Nacionalna sigurnost · diplomski rad», «11 za riješiti · 4 u redu», «Pravila potvrđena», «Opseg: 10 000 do 12 000 riječi» i još 25; uklonjeno «FPZG · opći akademski rad», «4 za riješiti · 2 označavate sami · 1 u redu», «Službene tehničke provjere», «U redu (1)» i još 8. U alatna traka: dodano «Sprema se…», «140 / 10000 do 12000 riječi · ≈ 1 str.»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.». U glavnom dijelu (izvan teksta): dodano «Diplomski rad», «Diplomski rad · Sveučilište u Zagrebu, Fakultet političkih …»; uklonjeno «Seminarski rad», «Seminarski rad · Sveučilište u Zagrebu, Fakultet političkih…». Obavijest: «Namješteno: društveno područje, osnovni alati, bez dodataka…». Stanje elementa: aria-pressed false → true [snimka](snimke/E0943-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Na traci** `tbTog` _(.dialog › .fx)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci» [snimka](snimke/E0946-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **FPZG · diplomsko Novinarstvo · diplomski rad Pravila potvrđ…** `rqSet` _(.dialog › .rq-pick › .rq-profs)_ → U lijevi panel: dodano «FPZG · diplomsko Novinarstvo · diplomski rad», «11 za riješiti · 4 u redu», «Pravila potvrđena», «Opseg: 12 000 do 15 000 riječi» i još 25; uklonjeno «FPZG · opći akademski rad», «4 za riješiti · 2 označavate sami · 1 u redu», «Službene tehničke provjere», «U redu (1)» i još 8. U alatna traka: dodano «Sprema se…», «140 / 12000 do 15000 riječi · ≈ 1 str.»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.». U glavnom dijelu (izvan teksta): dodano «Diplomski rad», «Diplomski rad · Sveučilište u Zagrebu, Fakultet političkih …»; uklonjeno «Seminarski rad», «Seminarski rad · Sveučilište u Zagrebu, Fakultet političkih…». Obavijest: «Namješteno: društveno područje, osnovni alati, bez dodataka…». Stanje elementa: aria-pressed false → true [snimka](snimke/E0947-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Popis Sva poglavlja i potpoglavlja u jednom popisu; opcije …** `rcSet=a` _(.dialog)_ → bez vidljive promjene
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Na traci** `tbTog` _(.dialog › .fx)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci» [snimka](snimke/E0949-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Rokovi». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E0950-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **FPZG · prijediplomsko Novinarstvo · završni rad · audiovizu…** `rqSet` _(.dialog › .rq-pick › .rq-profs)_ → U lijevi panel: dodano «FPZG · prijediplomsko Novinarstvo · završni rad · audiovizu…», «4 za riješiti · 1 označavate sami · 1 u redu», «Provjeriti jesu li prava korištenja snimki, glazbe, fotogra…», «Rokovi i napomene (6)» i još 1; uklonjeno «FPZG · opći akademski rad», «4 za riješiti · 2 označavate sami · 1 u redu», «Provjeriti raspon riječi/stranica i obveznu strukturu u sil…», «Provjeriti minimalan broj i vrstu izvora u uputi nastavnika.» i još 2. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». U glavnom dijelu (izvan teksta): dodano «Završni rad», «Završni rad · Sveučilište u Zagrebu, Fakultet političkih zn…»; uklonjeno «Seminarski rad», «Seminarski rad · Sveučilište u Zagrebu, Fakultet političkih…». Obavijest: «Namješteno: društveno područje, osnovni alati, bez dodataka…». Stanje elementa: aria-pressed false → true [snimka](snimke/E0951-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice…** `rcSet=b` _(.dialog)_ → U lijevi panel: dodano «Kartice», «Struktura», «Zahtjevi», «Prikazi» i još 33; uklonjeno «Popis», «⋯», «⋯», «⋯» i još 11. Mijenja se odabir u padajućem popisu (blockStyle=p,=uvod). Stanje elementa: aria-pressed false → true [snimka](snimke/E0952-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Na traci** `tbTog` _(.dialog › .fx)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾» [snimka](snimke/E0953-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **FPZG · prijediplomsko Novinarstvo · završni rad · tekstualn…** `rqSet` _(.dialog › .rq-pick › .rq-profs)_ → U lijevi panel: dodano «FPZG · prijediplomsko Novinarstvo · završni rad · tekstualni», «9 za riješiti · 4 u redu», «Pravila potvrđena», «Opseg: 5 000 do 6 000 riječi» i još 19; uklonjeno «FPZG · opći akademski rad», «4 za riješiti · 2 označavate sami · 1 u redu», «Službene tehničke provjere», «U redu (1)» i još 8. U alatna traka: dodano «Sprema se…», «140 / 5000 do 6000 riječi · ≈ 1 str.»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.». U glavnom dijelu (izvan teksta): dodano «Završni rad», «Završni rad · Sveučilište u Zagrebu, Fakultet političkih zn…»; uklonjeno «Seminarski rad», «Seminarski rad · Sveučilište u Zagrebu, Fakultet političkih…». Obavijest: «Namješteno: društveno područje, osnovni alati, bez dodataka…». Stanje elementa: aria-pressed false → true [snimka](snimke/E0955-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Na traci** `tbTog` _(.dialog › .fx)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾». Element nestaje nakon klika [snimka](snimke/E0956-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Dvije razine Prvo samo poglavlja; klik otvara poglavlje s o…** `rcSet=c` _(.dialog)_ → U lijevi panel: dodano «Dvije razine», «73 riječi · skica», «›», «51 riječi · skica · 1 potpoglavlje» i još 11; uklonjeno «Popis», «Sklopi sve», «73», «⋯» i još 19. Stanje elementa: aria-pressed false → true [snimka](snimke/E0957-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **FPZG · opći akademski rad Službene tehničke provjere** `rqSet` _(.dialog › .rq-pick › .rq-profs)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Obavijest: «Namješteno: društveno područje, osnovni alati, bez dodataka…» [snimka](snimke/E0959-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Vrati zadano** `tbReset` _(.dialog › .foot)_ → bez vidljive promjene
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Isti raspored** `rcSet=same` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0961-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Nit». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E0962-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **FPZG · diplomska Politologija · diplomski rad Pravila potvr…** `rqSet` _(.dialog › .rq-pick › .rq-profs)_ → U lijevi panel: dodano «FPZG · diplomska Politologija · diplomski rad», «11 za riješiti · 4 u redu», «Pravila potvrđena», «Opseg: 10 000 do 12 000 riječi» i još 25; uklonjeno «FPZG · opći akademski rad», «4 za riješiti · 2 označavate sami · 1 u redu», «Službene tehničke provjere», «U redu (1)» i još 8. U alatna traka: dodano «Sprema se…», «140 / 10000 do 12000 riječi · ≈ 1 str.»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.». U glavnom dijelu (izvan teksta): dodano «Diplomski rad», «Diplomski rad · Sveučilište u Zagrebu, Fakultet političkih …»; uklonjeno «Seminarski rad», «Seminarski rad · Sveučilište u Zagrebu, Fakultet političkih…». Obavijest: «Namješteno: društveno područje, osnovni alati, bez dodataka…». Stanje elementa: aria-pressed false → true [snimka](snimke/E0963-poslije.jpg)
**Stanje S97** — alatna traka › Prikaz ▾ → izbornik › tbCfg Prilagodi alatnu traku

- **Gotovo** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0964-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Dvije razine** `rcSet=c` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0965-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
- **↓** `rcMove` _(.dialog › .rcsec)_ → Element je onemogućen (disabled) u ovom stanju.
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **FPZG · prijediplomska Politologija · završni rad Pravila po…** `rqSet` _(.dialog › .rq-pick › .rq-profs)_ → U lijevi panel: dodano «FPZG · prijediplomska Politologija · završni rad», «9 za riješiti · 4 u redu», «Pravila potvrđena», «Opseg: 5 000 do 6 000 riječi» i još 19; uklonjeno «FPZG · opći akademski rad», «4 za riješiti · 2 označavate sami · 1 u redu», «Službene tehničke provjere», «U redu (1)» i još 8. U alatna traka: dodano «Sprema se…», «140 / 5000 do 6000 riječi · ≈ 1 str.»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.». U glavnom dijelu (izvan teksta): dodano «Završni rad», «Završni rad · Sveučilište u Zagrebu, Fakultet političkih zn…»; uklonjeno «Seminarski rad», «Seminarski rad · Sveučilište u Zagrebu, Fakultet političkih…». Obavijest: «Namješteno: društveno područje, osnovni alati, bez dodataka…». Stanje elementa: aria-pressed false → true [snimka](snimke/E0968-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Popis** `rcSet=a` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0971-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **Uska** `rcSet=s` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0972-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **FPZG · Odnosi s javnošću · završni specijalistički rad Prav…** `rqSet` _(.dialog › .rq-pick › .rq-profs)_ → U lijevi panel: dodano «FPZG · Odnosi s javnošću · završni specijalistički rad», «11 za riješiti · 1 označavate sami · 4 u redu», «Pravila potvrđena», «Opseg: 8 000 do 12 000 riječi» i još 26; uklonjeno «FPZG · opći akademski rad», «4 za riješiti · 2 označavate sami · 1 u redu», «Službene tehničke provjere», «U redu (1)» i još 6. U alatna traka: dodano «Sprema se…», «140 / 8000 do 12000 riječi · ≈ 1 str.»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.». U glavnom dijelu (izvan teksta): dodano «Specijalistički rad», «Specijalistički rad · Sveučilište u Zagrebu, Fakultet polit…»; uklonjeno «Seminarski rad», «Seminarski rad · Sveučilište u Zagrebu, Fakultet političkih…». Obavijest: «Namješteno: društveno područje, osnovni alati, bez dodataka…». Stanje elementa: aria-pressed false → true [snimka](snimke/E0975-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **on** _(.dialog › .check)_ → U lijevi panel: uklonjeno «73», «51», «51», «0» i još 1. Stanje elementa: označeno true → false [snimka](snimke/E0976-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **Srednja** `rcSet=m` _(.dialog › .seg)_ → bez vidljive promjene
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **FPZG · Prilagodba Europskoj uniji: upravljanje projektima i…** `rqSet` _(.dialog › .rq-pick › .rq-profs)_ → U lijevi panel: dodano «FPZG · Prilagodba Europskoj uniji: upravljanje projektima i…», «11 za riješiti · 1 označavate sami · 4 u redu», «Pravila potvrđena», «Opseg: 8 000 do 12 000 riječi» i još 26; uklonjeno «FPZG · opći akademski rad», «4 za riješiti · 2 označavate sami · 1 u redu», «Službene tehničke provjere», «U redu (1)» i još 6. U alatna traka: dodano «Sprema se…», «140 / 8000 do 12000 riječi · ≈ 1 str.»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.». U glavnom dijelu (izvan teksta): dodano «Specijalistički rad», «Specijalistički rad · Sveučilište u Zagrebu, Fakultet polit…»; uklonjeno «Seminarski rad», «Seminarski rad · Sveučilište u Zagrebu, Fakultet političkih…». Obavijest: «Namješteno: društveno područje, osnovni alati, bez dodataka…». Stanje elementa: aria-pressed false → true [snimka](snimke/E0979-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **on** _(.dialog › .check)_ → Stanje elementa: označeno true → false [snimka](snimke/E0980-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **Široka** `rcSet=l` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0981-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **FPZG · Sigurnosna politika Republike Hrvatske · završni spe…** `rqSet` _(.dialog › .rq-pick › .rq-profs)_ → U lijevi panel: dodano «FPZG · Sigurnosna politika Republike Hrvatske · završni spe…», «11 za riješiti · 1 označavate sami · 4 u redu», «Pravila potvrđena», «Opseg: 8 000 do 12 000 riječi» i još 26; uklonjeno «FPZG · opći akademski rad», «4 za riješiti · 2 označavate sami · 1 u redu», «Službene tehničke provjere», «U redu (1)» i još 6. U alatna traka: dodano «Sprema se…», «140 / 8000 do 12000 riječi · ≈ 1 str.»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.». U glavnom dijelu (izvan teksta): dodano «Specijalistički rad», «Specijalistički rad · Sveučilište u Zagrebu, Fakultet polit…»; uklonjeno «Seminarski rad», «Seminarski rad · Sveučilište u Zagrebu, Fakultet političkih…». Obavijest: «Namješteno: društveno područje, osnovni alati, bez dodataka…». Stanje elementa: aria-pressed false → true [snimka](snimke/E0983-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **on** _(.dialog › .check)_ → Stanje elementa: označeno true → false [snimka](snimke/E0984-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **Vrati zadano** `rcReset` _(.dialog › .foot)_ → U lijevi panel: dodano «Popis», «⋯», «⋯», «⋯» i još 11; uklonjeno «Kartice», «Struktura», «Zahtjevi», «Prikazi» i još 33. Mijenja se odabir u padajućem popisu (blockStyle=p) [snimka](snimke/E0985-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **FPZG · Vanjska politika i diplomacija · završni specijalist…** `rqSet` _(.dialog › .rq-pick › .rq-profs)_ → U lijevi panel: dodano «FPZG · Vanjska politika i diplomacija · završni specijalist…», «11 za riješiti · 1 označavate sami · 4 u redu», «Pravila potvrđena», «Opseg: 8 000 do 12 000 riječi» i još 26; uklonjeno «FPZG · opći akademski rad», «4 za riješiti · 2 označavate sami · 1 u redu», «Službene tehničke provjere», «U redu (1)» i još 6. U alatna traka: dodano «Sprema se…», «140 / 8000 do 12000 riječi · ≈ 1 str.»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.». U glavnom dijelu (izvan teksta): dodano «Specijalistički rad», «Specijalistički rad · Sveučilište u Zagrebu, Fakultet polit…»; uklonjeno «Seminarski rad», «Seminarski rad · Sveučilište u Zagrebu, Fakultet političkih…». Obavijest: «Namješteno: društveno područje, osnovni alati, bez dodataka…». Stanje elementa: aria-pressed false → true [snimka](snimke/E0987-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **on** _(.dialog › .check)_ → U lijevi panel: uklonjeno «2 za popraviti», «2 za popraviti», «2 za popraviti», «1 za popraviti». Stanje elementa: označeno true → false [snimka](snimke/E0988-poslije.jpg)
**Stanje S100** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice; opcije is

- **Gotovo** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0989-poslije.jpg)
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Sve sastavnice** `fkTable` _(.dialog › .foot)_ → U dijalogu: dodano «Sastavnice Sveučilišta u Zagrebu», «35 sastavnica u sedam područja. Područje određuje dodatne a…», «Sastavnica Dodatni alati Stil citiranja Profila», «Prirodoslovno-matematički fakultet formule i teoremi, progr…» i još 36; uklonjeno «Fakultet i profil», «U aplikaciji fakultet dolazi iz prijave (AAI), a vrsta rada…», «Prirodoslovno-matematički fakultet», «Arhitektonski fakultet» i još 69. Element nestaje nakon klika [snimka](snimke/E0991-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Prozračno** `rcSet=false` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0992-poslije.jpg)
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Popis Sva poglavlja i potpoglavlja u jednom popisu; opcije …** `rcSet=a` _(.dialog)_ → bez vidljive promjene
**Stanje S102** — alatna traka › mode Kako vidi nastavnik → lijevi panel › rqOpen ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s → lijevi panel › rqPick Promijeni profil

- **Gotovo** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0995-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Zbijeno** `rcSet=true` _(.dialog › .seg)_ → U lijevi panel: dodano «Uvod2 za popraviti», «Teorijski okvir2 za popraviti», «Rječnik i fonološka svjesnost2 za popraviti», «Zaključak1 za popraviti»; uklonjeno «Uvod», «2 za popraviti», «Teorijski okvir», «2 za popraviti» i još 4. Stanje elementa: aria-pressed false → true [snimka](snimke/E0996-poslije.jpg)
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice…** `rcSet=b` _(.dialog)_ → U lijevi panel: dodano «Kartice», «Struktura», «Zahtjevi», «Prikazi» i još 33; uklonjeno «Popis», «⋯», «⋯», «⋯» i još 11. Mijenja se odabir u padajućem popisu (blockStyle=p,=uvod). Stanje elementa: aria-pressed false → true [snimka](snimke/E0998-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Rasklopljena** `rcSet=open` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E1003-poslije.jpg)
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Dvije razine Prvo samo poglavlja; klik otvara poglavlje s o…** `rcSet=c` _(.dialog)_ → U lijevi panel: dodano «Dvije razine», «skica», «›», «skica · 1 potpoglavlje» i još 11; uklonjeno «Popis», «Sklopi sve», «⋯», «▾» i još 13. Stanje elementa: aria-pressed false → true [snimka](snimke/E1005-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **Popis Sva poglavlja i potpoglavlja u jednom popisu; opcije …** `rcSet=a` _(.dialog)_ → bez vidljive promjene
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Sklopljena** `rcSet=closed` _(.dialog › .seg)_ → U lijevi panel: dodano «Rasklopi sve», «▸»; uklonjeno «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 3. Stanje elementa: aria-pressed false → true [snimka](snimke/E1007-poslije.jpg)
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Isti raspored** `rcSet=same` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E1009-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice…** `rcSet=b` _(.dialog)_ → U lijevi panel: dodano «Kartice», «Struktura», «Zahtjevi», «Prikazi» i još 33; uklonjeno «Popis», «⋯», «⋯», «⋯» i još 10. Mijenja se odabir u padajućem popisu (blockStyle=p,=uvod). Stanje elementa: aria-pressed false → true [snimka](snimke/E1010-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Samo u aktivnom** `rcSet=active` _(.dialog › .seg)_ → U lijevi panel: uklonjeno «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 3. Stanje elementa: aria-pressed false → true [snimka](snimke/E1011-poslije.jpg)
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **Popis Sva poglavlja i potpoglavlja u jednom popisu; opcije …** `rcSet=a` _(.dialog)_ → bez vidljive promjene
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Dvije razine** `rcSet=c` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E1013-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **Dvije razine Prvo samo poglavlja; klik otvara poglavlje s o…** `rcSet=c` _(.dialog)_ → U lijevi panel: dodano «Dvije razine», «skica», «›», «skica · 1 potpoglavlje» i još 11; uklonjeno «Popis», «Rasklopi sve», «⋯», «▸» i još 10. Stanje elementa: aria-pressed false → true [snimka](snimke/E1014-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Prikazi i fusnote (0)», «▸». Stanje elementa: označeno true → false [snimka](snimke/E1015-poslije.jpg)
- **↑** `rcMove` _(.dialog › .rcsec)_ → Element je onemogućen (disabled) u ovom stanju.
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice…** `rcSet=b` _(.dialog)_ → U lijevi panel: dodano «Kartice», «Struktura», «Zahtjevi», «Prikazi» i još 33; uklonjeno «Popis», «⋯», «⋯», «⋯» i još 11. Mijenja se odabir u padajućem popisu (blockStyle=p,=uvod). Stanje elementa: aria-pressed false → true [snimka](snimke/E1017-poslije.jpg)
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Popis** `rcSet=a` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E1018-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **Isti raspored** `rcSet=same` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E1019-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **Dvije razine Prvo samo poglavlja; klik otvara poglavlje s o…** `rcSet=c` _(.dialog)_ → U lijevi panel: dodano «Dvije razine», «Uvod», «skica», «2 za popraviti» i još 17; uklonjeno «Popis», «Sklopi sve», «Uvod2 za popraviti», «⋯» i još 16. Stanje elementa: aria-pressed false → true [snimka](snimke/E1021-poslije.jpg)
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **on** _(.dialog › .check)_ → U lijevi panel: dodano «73», «51», «51», «0» i još 1. Stanje elementa: označeno false → true [snimka](snimke/E1022-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **Dvije razine** `rcSet=c` _(.dialog › .seg)_ → bez vidljive promjene
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Odloženo (1)», «▸». Stanje elementa: označeno true → false [snimka](snimke/E1024-poslije.jpg)
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **Isti raspored** `rcSet=same` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E1025-poslije.jpg)
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **on** _(.dialog › .check)_ → Stanje elementa: označeno true → false [snimka](snimke/E1026-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **Popis** `rcSet=a` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E1027-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **Dvije razine** `rcSet=c` _(.dialog › .seg)_ → bez vidljive promjene
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **on** _(.dialog › .check)_ → Stanje elementa: označeno true → false [snimka](snimke/E1030-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **on** _(.dialog › .check)_ → U lijevi panel: dodano «73», «51», «0», «16». Stanje elementa: označeno false → true. Fokus prelazi na polje input [snimka](snimke/E1031-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **Popis** `rcSet=a` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E1033-poslije.jpg)
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **on** _(.dialog › .check)_ → U lijevi panel: dodano «2 za popraviti», «2 za popraviti», «2 za popraviti», «1 za popraviti». Stanje elementa: označeno false → true [snimka](snimke/E1034-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **on** _(.dialog › .check)_ → Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E1035-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Napredak», «▸», «140 / 2 000 riječi · još 0 dana». Stanje elementa: označeno true → false [snimka](snimke/E1036-poslije.jpg)
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **on** _(.dialog › .check)_ → U lijevi panel: dodano «73», «51», «51», «0» i još 1. Stanje elementa: označeno false → true. Fokus prelazi na polje input [snimka](snimke/E1037-poslije.jpg)
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Prozračno** `rcSet=false` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E1038-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **on** _(.dialog › .check)_ → Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E1039-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **on** _(.dialog › .check)_ → Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E1041-poslije.jpg)
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Zbijeno** `rcSet=true` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E1042-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **on** _(.dialog › .check)_ → U lijevi panel: uklonjeno «2 za popraviti», «2 za popraviti», «1 za popraviti». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E1043-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **on** _(.dialog › .check)_ → Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E1045-poslije.jpg)
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Rasklopljena** `rcSet=open` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E1046-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **Prozračno** `rcSet=false` _(.dialog › .seg)_ → bez vidljive promjene
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Rokovi», «▸». Stanje elementa: označeno true → false [snimka](snimke/E1048-poslije.jpg)
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **on** _(.dialog › .check)_ → U lijevi panel: dodano «Uvod», «Teorijski okvir», «Rječnik i fonološka svjesnost», «Zaključak»; uklonjeno «Uvod2 za popraviti», «Teorijski okvir2 za popraviti», «Rječnik i fonološka svjesnost2 za popraviti», «Zaključak1 za popraviti». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E1049-poslije.jpg)
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Sklopljena** `rcSet=closed` _(.dialog › .seg)_ → U lijevi panel: dodano «Rasklopi sve», «▸»; uklonjeno «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 1. Stanje elementa: aria-pressed false → true [snimka](snimke/E1050-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **Zbijeno** `rcSet=true` _(.dialog › .seg)_ → U lijevi panel: dodano «Uvod2 za popraviti», «Teorijski okvir2 za popraviti», «Zaključak1 za popraviti»; uklonjeno «Uvod», «2 za popraviti», «Teorijski okvir», «2 za popraviti» i još 2. Stanje elementa: aria-pressed false → true [snimka](snimke/E1051-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **Prozračno** `rcSet=false` _(.dialog › .seg)_ → U lijevi panel: dodano «Uvod», «2 za popraviti», «Teorijski okvir», «2 za popraviti» i još 4; uklonjeno «Uvod2 za popraviti», «Teorijski okvir2 za popraviti», «Rječnik i fonološka svjesnost2 za popraviti», «Zaključak1 za popraviti». Stanje elementa: aria-pressed false → true [snimka](snimke/E1053-poslije.jpg)
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Samo u aktivnom** `rcSet=active` _(.dialog › .seg)_ → U lijevi panel: uklonjeno «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 1. Stanje elementa: aria-pressed false → true [snimka](snimke/E1054-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **Rasklopljena** `rcSet=open` _(.dialog › .seg)_ → U lijevi panel: dodano «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 2; uklonjeno «Rasklopi sve», «▸». Stanje elementa: aria-pressed false → true [snimka](snimke/E1055-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **Zbijeno** `rcSet=true` _(.dialog › .seg)_ → bez vidljive promjene
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Prikazi i fusnote (0)», «▸». Stanje elementa: označeno true → false [snimka](snimke/E1058-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **Sklopljena** `rcSet=closed` _(.dialog › .seg)_ → bez vidljive promjene
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **↑** `rcMove` _(.dialog › .rcsec)_ → Element je onemogućen (disabled) u ovom stanju.
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Nit rada», «▸». Stanje elementa: označeno true → false [snimka](snimke/E1061-poslije.jpg)
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **Rasklopljena** `rcSet=open` _(.dialog › .seg)_ → bez vidljive promjene
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **Samo u aktivnom** `rcSet=active` _(.dialog › .seg)_ → U lijevi panel: uklonjeno «Rasklopi sve», «▸». Stanje elementa: aria-pressed false → true [snimka](snimke/E1064-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
- **↓** `rcMove` _(.dialog › .rcsec)_ → Element je onemogućen (disabled) u ovom stanju.
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **Sklopljena** `rcSet=closed` _(.dialog › .seg)_ → U lijevi panel: dodano «Rasklopi sve», «▸»; uklonjeno «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost2 za popraviti» i još 1. Stanje elementa: aria-pressed false → true [snimka](snimke/E1067-poslije.jpg)
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Odloženo (1)», «▸». Stanje elementa: označeno true → false [snimka](snimke/E1068-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Prikazi i fusnote (0)», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E1069-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Uska** `rcSet=s` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E1070-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **↑** `rcMove` _(.dialog › .rcsec)_ → Element je onemogućen (disabled) u ovom stanju.
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **Samo u aktivnom** `rcSet=active` _(.dialog › .seg)_ → U lijevi panel: uklonjeno «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost2 za popraviti» i još 1. Stanje elementa: aria-pressed false → true [snimka](snimke/E1072-poslije.jpg)
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Srednja** `rcSet=m` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E1075-poslije.jpg)
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Prikazi i fusnote (0)», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E1076-poslije.jpg)
- **↑** `rcMove` _(.dialog › .rcsec)_ → Element je onemogućen (disabled) u ovom stanju.
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Odloženo (1)», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E1079-poslije.jpg)
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Široka** `rcSet=l` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E1080-poslije.jpg)
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Napredak», «▸», «140 / 2 000 riječi · još 0 dana». Stanje elementa: označeno true → false [snimka](snimke/E1082-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Vrati zadano** `rcReset` _(.dialog › .foot)_ → U lijevi panel: uklonjeno «73», «51», «51», «0» i još 1 [snimka](snimke/E1084-poslije.jpg)
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Odloženo (1)», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E1085-poslije.jpg)
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S104** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Gotovo** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E1088-poslije.jpg)
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Napredak», «▸», «140 / 2 000 riječi · još 0 dana». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E1091-poslije.jpg)
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Rokovi», «▸». Stanje elementa: označeno true → false [snimka](snimke/E1094-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Napredak», «▸», «140 / 2 000 riječi · još 0 dana». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E1097-poslije.jpg)
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Rokovi», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E1104-poslije.jpg)
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Nit rada», «▸». Stanje elementa: označeno true → false [snimka](snimke/E1107-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Rokovi», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E1109-poslije.jpg)
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **↓** `rcMove` _(.dialog › .rcsec)_ → Element je onemogućen (disabled) u ovom stanju.
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Uska** `rcSet=s` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E1116-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Nit rada», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E1117-poslije.jpg)
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **↓** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Srednja** `rcSet=m` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E1120-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
- **↓** `rcMove` _(.dialog › .rcsec)_ → Element je onemogućen (disabled) u ovom stanju.
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **on** _(.dialog › .rcsec › .check)_ → U lijevi panel: uklonjeno «Nit rada», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input [snimka](snimke/E1124-poslije.jpg)
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Široka** `rcSet=l` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E1125-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **Uska** `rcSet=s` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E1126-poslije.jpg)
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **↑** `rcMove` _(.dialog › .rcsec)_ → bez vidljive promjene
- **↓** `rcMove` _(.dialog › .rcsec)_ → Element je onemogućen (disabled) u ovom stanju.
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Vrati zadano** `rcReset` _(.dialog › .foot)_ → U lijevi panel: dodano «2 za popraviti», «2 za popraviti», «2 za popraviti», «1 za popraviti» [snimka](snimke/E1130-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **Srednja** `rcSet=m` _(.dialog › .seg)_ → bez vidljive promjene
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **Uska** `rcSet=s` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E1133-poslije.jpg)
**Stanje S106** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › on

- **Gotovo** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E1135-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **Široka** `rcSet=l` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E1136-poslije.jpg)
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **Srednja** `rcSet=m` _(.dialog › .seg)_ → bez vidljive promjene
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **Vrati zadano** `rcReset` _(.dialog › .foot)_ → bez vidljive promjene
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **Široka** `rcSet=l` _(.dialog › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E1142-poslije.jpg)
**Stanje S109** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Sklopljena

- **Gotovo** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E1144-poslije.jpg)
**Stanje S114** — lijevi panel › nxGo Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, prvi u 1. U → desni panel › cmResolve Označi riješeno

- **Odustani** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E1145-poslije.jpg)
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **Vrati zadano** `rcReset` _(.dialog › .foot)_ → U lijevi panel: dodano «Uvod», «2 za popraviti», «Teorijski okvir», «2 za popraviti» i još 4; uklonjeno «Uvod2 za popraviti», «Teorijski okvir2 za popraviti», «Rječnik i fonološka svjesnost2 za popraviti», «Zaključak1 za popraviti» [snimka](snimke/E1146-poslije.jpg)
**Stanje S114** — lijevi panel › nxGo Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, prvi u 1. U → desni panel › cmResolve Označi riješeno

- **Označi riješeno** `askOk` _(.dialog › .foot)_ → Zatvara se dijalog. U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 1 otvoren komentar, pr…», «Komentar 1 ›», «1 za popraviti»; uklonjeno «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Komentar 2 ›», «2 za popraviti». U desni panel: dodano «Komentari1», «Riješi redom (1)», «riješeno bez izmjene», «Otvori ponovno»; uklonjeno «Komentari2», «Riješi redom (2)», «na Vama», «Označi riješeno» i još 2. U alatna traka: dodano «1», «4», «Sprema se…»; uklonjeno «2», «5», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 2033→2047, desno: 48→42) [snimka](snimke/E1148-poslije.jpg)
**Stanje S107** — Označen odlomak u listu (trostruki klik) → lijevi panel › railCfg Prilagodi panel → dijalog › rcSet Zbijeno

- **Gotovo** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E1150-poslije.jpg)
**Stanje S119** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › statusSet gotovo

- **Vratit ću se** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E1152-poslije.jpg)
**Stanje S120** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hTarget + cilj riječi

- **Odustani** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E1153-poslije.jpg)
**Stanje S121** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hDue + rok

- **Odustani** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E1154-poslije.jpg)
**Stanje S119** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › statusSet gotovo

- **Ipak označi gotovo** `chMarkDone` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E1156-poslije.jpg)
**Stanje S120** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hTarget + cilj riječi

- **Spremi** `askOk` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E1157-poslije.jpg)
**Stanje S121** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hDue + rok

- **Spremi** `askOk` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E1159-poslije.jpg)
**Stanje S131** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › chReview Pregledaj poglavlje

- **Zatvori** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E1179-poslije.jpg)
**Stanje S133** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hSub Dodaj podnaslov

- **Odustani** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E1182-poslije.jpg)
**Stanje S134** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › hSub Dodaj podnaslov

- **Spremi** `askOk` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E1183-poslije.jpg)
**Stanje S135** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hRename Preimenuj

- **Odustani** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E1184-poslije.jpg)
- **Spremi** `askOk` _(.dialog › .foot)_ → Zatvara se dijalog. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Element nestaje nakon klika [snimka](snimke/E1187-poslije.jpg)
**Stanje S139** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hPurpose Svrha poglavlja

- **Odustani** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E1191-poslije.jpg)
- **Spremi** `askOk` _(.dialog › .foot)_ → Zatvara se dijalog. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Element nestaje nakon klika [snimka](snimke/E1195-poslije.jpg)
**Stanje S141** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hNote Bilješka uz poglavlje

- **Odustani** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E1196-poslije.jpg)
**Stanje S143** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hAsk Pitaj mentora

- **Odustani** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E1198-poslije.jpg)
**Stanje S141** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hNote Bilješka uz poglavlje

- **Spremi** `askOk` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E1199-poslije.jpg)
**Stanje S143** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯ → izbornik › hAsk Pitaj mentora

- **Pošalji** `askOk` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E1202-poslije.jpg)
**Stanje S147** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯ → izbornik › hDel Obriši poglavlje

- **Odustani** `dlgClose` _(.dialog › .foot)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E1205-poslije.jpg)
- **Obriši** `askOk` _(.dialog › .foot)_ → Zatvara se dijalog. U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 1 otvoren komentar, pr…», «Što još (3)», «3 za riješiti · 2 označavate sami · 2 u redu», «Komentar 1 ›» i još 1; uklonjeno «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Što još (4)», «4 za riješiti · 2 označavate sami · 1 u redu», «Komentar 2 ›» i još 11. U desni panel: dodano «CITIRANO (1)», «NIJE CITIRANO (4)»; uklonjeno «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži», «Poveži s izvorom» i još 4. U alatna traka: dodano «3», «Sprema se…», «89 / 2000 do 2500 riječi · ≈ 1 str.»; uklonjeno «2», «5», «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.». Tekst u listu se mijenja (-428 znakova); uklonjeno «Teorijski okvir», «Rječnik i fonološka svjesnost», «Više autora tvrdi da redovito zajedničko čitanje proširuje …», «Kurikulum predviđa čitanje naglas kao redovitu aktivnost u …». Element nestaje nakon klika. Pomiče prikaz (scroll lijevo: 203→113) [snimka](snimke/E1208-poslije.jpg)

### Izbornici (235)

**Stanje S04** — alatna traka › mode Kako vidi nastavnik → alatna traka › Spremljeni komentari ▾

- **Tvrdnja traži izvor. Odakle je ovaj podatak? mora se poprav…** `tbTpl` → Zatvara se izbornik. Obavijest: «Najprije označite tekst u radu, unutar jednog odlomka.». Element nestaje nakon klika [snimka](snimke/E0119-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #fba7a7** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0121-poslije.png)
**Stanje S04** — alatna traka › mode Kako vidi nastavnik → alatna traka › Spremljeni komentari ▾

- **Ovo je prepričavanje izvora. Što iz toga sl… mora se poprav…** `tbTpl` → Zatvara se izbornik. Obavijest: «Najprije označite tekst u radu, unutar jednog odlomka.». Element nestaje nakon klika [snimka](snimke/E0124-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #fbcea7** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0126-poslije.png)
**Stanje S08** — alatna traka › Navod

- **Autor A (2019b) Naslov knjige** `citeIns` → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+17 znakova): dodano «(Autor A, 2019b) Čitanje naglas i razvoj rječnika u prvim r…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0127-poslije.png)
**Stanje S04** — alatna traka › mode Kako vidi nastavnik → alatna traka › Spremljeni komentari ▾

- **Dodajte stranicu u navod. mora se popraviti** `tbTpl` → Zatvara se izbornik. Obavijest: «Najprije označite tekst u radu, unutar jednog odlomka.». Element nestaje nakon klika [snimka](snimke/E0128-poslije.png)
**Stanje S08** — alatna traka › Navod

- **Autor B (2021) Naslov članka** `citeIns` → Zatvara se izbornik. Tekst u listu se mijenja (+16 znakova): dodano «(Autor B, 2021) Čitanje naglas i razvoj rječnika u prvim ra…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0130-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #fbeaa7** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0131-poslije.png)
**Stanje S04** — alatna traka › mode Kako vidi nastavnik → alatna traka › Spremljeni komentari ▾

- **Dobro povezano s prethodnim poglavljem. pohvala** `tbTpl` → Zatvara se izbornik. Obavijest: «Najprije označite tekst u radu, unutar jednog odlomka.». Element nestaje nakon klika [snimka](snimke/E0132-poslije.png)
**Stanje S08** — alatna traka › Navod

- **Autor C (2017) Jezični razvoj u školi** `citeIns` → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+16 znakova): dodano «(Autor C, 2017) Čitanje naglas i razvoj rječnika u prvim ra…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0134-poslije.png)
**Stanje S04** — alatna traka › mode Kako vidi nastavnik → alatna traka › Spremljeni komentari ▾

- **Uredi spremljene komentare** `c2Tpls` → Otvara se dijalog «Spremljeni komentari»; gumbi: «Ukloni», «+ Novi», «Gotovo». Zatvara se izbornik _(otvara stanje S69)_ [snimka](snimke/E0135-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #d1fba7** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0136-poslije.png)
**Stanje S10** — alatna traka › Umetni ▾

- **Navod @** `cite` → U glavnom dijelu (izvan teksta): dodano «1». Element nestaje nakon klika [snimka](snimke/E0137-poslije.png)
**Stanje S08** — alatna traka › Navod

- **Autor A (2019a) Čitanje naglas u razrednoj** `citeIns` → Zatvara se izbornik. Tekst u listu se mijenja (+17 znakova): dodano «(Autor A, 2019a) Čitanje naglas i razvoj rječnika u prvim r…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0138-poslije.png)
**Stanje S10** — alatna traka › Umetni ▾

- **Novi izvor dodaj i odmah citiraj** `quick` → Otvara se dijalog «Brzi izvor»; polja: «DOI, ISBN ili naslov», «Vrsta», «Autor u navodu», «Autori u literaturi» i još 4; gumbi: «Dohvati podatke», «Skeniraj crtični kod», «Odustani», «Samo u Literaturu» i još 1. Zatvara se izbornik. Mijenja se odabir u padajućem popisu (blockStyle=h1,=knjiga) [snimka](snimke/E0139-poslije.png)
**Stanje S11** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Oznake ▾

- **Označi ovaj odlomak vratite se poslije** `tbMarkAdd` → Zatvara se izbornik. Obavijest: «Odlomak je označen. Oznake su pod gumbom Oznake.». Element nestaje nakon klika [snimka](snimke/E0140-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #a7fbd1** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0141-poslije.png)
**Stanje S08** — alatna traka › Navod

- **MZO (2023) Kurikulum nastavnoga predm** `citeIns` → Zatvara se izbornik. Tekst u listu se mijenja (+12 znakova): dodano «(MZO, 2023) Čitanje naglas i razvoj rječnika u prvim razred…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1368) [snimka](snimke/E0142-poslije.png)
**Stanje S10** — alatna traka › Umetni ▾

- **Tablica s brojem i izvorom** `insPrikaz` → Zatvara se izbornik. U lijevi panel: dodano «5 za riješiti · 2 označavate sami · 0 u redu», «Tablica ili slika 1 ›», «Prikazi i fusnote (1)»; uklonjeno «4 za riješiti · 2 označavate sami · 1 u redu», «Prikazi i fusnote (0)». U alatna traka: dodano «Tablica ▾». Tekst u listu se mijenja (+118 znakova): dodano «Tablica 1.», «Izvor: izrada autora», «+ Redak», «+ Stupac» i još 8. Mijenja se odabir u padajućem popisu (blockStyle=p). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1113) _(otvara stanje S70)_ [snimka](snimke/E0143-poslije.png)
**Stanje S08** — alatna traka › Navod

- **Dodaj novi izvor…** `quick` → Otvara se dijalog «Brzi izvor»; polja: «DOI, ISBN ili naslov», «Vrsta», «Autor u navodu», «Autori u literaturi» i još 4; gumbi: «Dohvati podatke», «Skeniraj crtični kod», «Odustani», «Samo u Literaturu» i još 1. Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=knjiga) [snimka](snimke/E0144-poslije.png)
**Stanje S12** — Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾

- **Traži i zamijeni Ctrl+F** `findOpen` → Zatvara se izbornik. U alatna traka: dodano «cijeli rad», «ovo poglavlje», «samo u citatima „…”», «Dalje» i još 3. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=p,findScope=all). Element nestaje nakon klika. Fokus prelazi na polje input#findQ[Traži…] _(otvara stanje S71)_ [snimka](snimke/E0145-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #a7f4fb** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0146-poslije.png)
**Stanje S10** — alatna traka › Umetni ▾

- **Slika s brojem, naslovom i izvorom** `insPrikaz` → Zatvara se izbornik. U lijevi panel: dodano «5 za riješiti · 2 označavate sami · 0 u redu», «Tablica ili slika 1 ›», «Prikazi i fusnote (1)»; uklonjeno «4 za riješiti · 2 označavate sami · 1 u redu», «Prikazi i fusnote (0)». U alatna traka: dodano «Slika ▾», «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+88 znakova): dodano «Slika 1.», «Odaberi sliku», «ili je povucite ovamo, ili zalijepite (Ctrl+V)», «Izvor:» i još 2. Mijenja se odabir u padajućem popisu (blockStyle=p). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1381). Otvara odabir datoteke _(otvara stanje S72)_ [snimka](snimke/E0147-poslije.png)
**Stanje S13** — alatna traka › Pošalji mentoru 5

- **2 mjesta za provjeru idi na sljedeće** `cntHole` → Zatvara se izbornik. U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (1)», «OSTALI IZVORI (4)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 17. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=p). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1547) [snimka](snimke/E0148-poslije.png)
**Stanje S12** — Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾

- **Odloži označeni tekst** `stash` → Zatvara se izbornik. U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «Odloženo (2)», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «Odloženo (1)», «140 / 2 000 riječi · još 0 dana». U desni panel: dodano «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi», «1×» i još 2. U alatna traka: dodano «1», «4», «Sprema se…», «108 / 2000 do 2500 riječi · ≈ 1 str.» i još 1; uklonjeno «2», «5», «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.» i još 2. Tekst u listu se mijenja (-209 znakova); uklonjeno «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…». Obavijest: «Odloženo. Vratite ga iz Strukture kad zatreba.». Element nestaje nakon klika _(otvara stanje S73)_ [snimka](snimke/E0149-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #a7cafb** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0150-poslije.png)
**Stanje S10** — alatna traka › Umetni ▾

- **Fusnota objašnjenje na dnu** `insFn` → Otvara se dijalog «Fusnota»; polja: «Tekst fusnote (samo objašnjenje, bez citiranja)»; gumbi: «Odustani», «Umetni». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Fokus prelazi na polje textarea#askV _(otvara stanje S74)_ [snimka](snimke/E0151-poslije.png)
**Stanje S13** — alatna traka › Pošalji mentoru 5

- **2 otvorena komentara 2 mora se popraviti** `cntCmt` → Zatvara se izbornik. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1488) [snimka](snimke/E0152-poslije.png)
**Stanje S12** — Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾

- **Rečenica gore Alt+↑** `sentUp` → Zatvara se izbornik. Obavijest: «Rečenica je već prva u odlomku.». Element nestaje nakon klika [snimka](snimke/E0153-poslije.png)
**Stanje S10** — alatna traka › Umetni ▾

- **Unakrsna referenca poglavlje, tablica, slika** `insXref` → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika _(otvara stanje S75)_ [snimka](snimke/E0154-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #caa7fb** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0155-poslije.png)
**Stanje S13** — alatna traka › Pošalji mentoru 5

- **1 navod bez izvora idi na sljedeći** `cntSrc` → Zatvara se izbornik. U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», «Autor C (2017)», «Jezični razvoj u školi» i još 9. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=p). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1708) [snimka](snimke/E0156-poslije.png)
**Stanje S12** — Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾

- **Rečenica dolje Alt+↓** `sentDown` → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen», «označeno: 32 riječi». Tekst u listu se mijenja (+0 znakova): dodano «Rad se oslanja na tri skupine izvora, a podatke o broju sat…»; uklonjeno «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…». Element nestaje nakon klika [snimka](snimke/E0157-poslije.png)
**Stanje S10** — alatna traka › Umetni ▾

- **Za provjeru oznaka [?], vratite se poslije** `tbHole` → Zatvara se izbornik. U lijevi panel: dodano «[?] Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «[?] Čitanje naglas i razvoj rječnika u prvim razredimaproto…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip». Tekst u listu se mijenja (+4 znakova): dodano «[?] Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1258) _(otvara stanje S76)_ [snimka](snimke/E0158-poslije.png)
**Stanje S13** — alatna traka › Pošalji mentoru 5

- **Pošalji doradu** `sendReview` _(.pad)_ → Otvara se dijalog «Pošalji doradu na pregled»; polja: «Poruka mentoru (neobavezno): na što želite komentar i što j…», «npr. Molim komentar na teorijski okvir. Analizu još pišem.»; gumbi: «Odustani», «Pošalji». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S77)_ [snimka](snimke/E0159-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #fba7ed** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0160-poslije.png)
**Stanje S10** — alatna traka › Umetni ▾

- **Fraza /fraza** `phrases` → Otvara se dijalog «Fraze»; gumbi: «Uvod i cilj», «Pregled literature», «Argument», «Ograda» i još 8. Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S78)_ [snimka](snimke/E0161-poslije.png)
**Stanje S12** — Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾

- **Označeno u blok-citat uvučeno, bez navodnika** `toQuote` → Zatvara se izbornik. U alatna traka: dodano «Blok-citat ▾», «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen», «označeno: 32 riječi». Tekst u listu se mijenja (+3 znakova). Obavijest: «Citat je u blok-citatu. Navodnici su uklonjeni, navod je os…». Element nestaje nakon klika [snimka](snimke/E0162-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #f56666** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0164-poslije.png)
**Stanje S10** — alatna traka › Umetni ▾

- **Inačica odlomka dodaj još jednu** `insVar` → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Postavite kursor u odlomak s tekstom.». Element nestaje nakon klika [snimka](snimke/E0165-poslije.png)
**Stanje S12** — Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾

- **Blok-citat u odlomak vraća navodnike** `fromQuote` → Zatvara se izbornik. Obavijest: «Postavite kursor u blok-citat.». Element nestaje nakon klika [snimka](snimke/E0166-poslije.png)
**Stanje S15** — alatna traka › mode Kako vidi nastavnik → alatna traka › Dokle sam stao ▾

- **Stao sam ovdje označeni ili prvi vidljivi odlomak** `tbStopSet` → Zatvara se izbornik. Obavijest: «Zapamćeno. Sljedeći put odaberite Nastavi od oznake.». Element nestaje nakon klika [snimka](snimke/E0167-poslije.png)
**Stanje S10** — alatna traka › Umetni ▾

- **Posebni znak „ ” … ° ×** `menu-chars` → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Element nestaje nakon klika _(otvara stanje S80)_ [snimka](snimke/E0168-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #f5a966** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0169-poslije.png)
**Stanje S12** — Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾

- **Označeno u fusnotu** `toFn` → Zatvara se izbornik. U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «Prikazi i fusnote (1)», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «Prikazi i fusnote (0)», «140 / 2 000 riječi · još 0 dana». U desni panel: dodano «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi», «1×» i još 2. U alatna traka: dodano «1», «4», «Sprema se…», «108 / 2000 do 2500 riječi · ≈ 1 str.» i još 1; uklonjeno «2», «5», «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.» i još 2. Tekst u listu se mijenja (-208 znakova): dodano «1»; uklonjeno «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…». Element nestaje nakon klika _(otvara stanje S81)_ [snimka](snimke/E0170-poslije.png)
**Stanje S16** — alatna traka › Prikaz ▾

- **Pomoć u tekstu koliko upozorenja želite** `help` → Otvara se dijalog «Što Ductura podcrtava dok pišete»; polja: «Porijeklo teksta Zalijepljeni tekst dok ga ne parafrazirate…», «Tvrdnje bez izvora Rečenice o istraživanjima i literaturi b…», «Pojmovi Pojam prije definicije ili pod drugim nazivom. · u …», «Kratice Kratica bez punog naziva kod prve upotrebe.» i još 8; gumbi: «Mirno», «Osnovno», «Sve», «Vlastito» i još 2. Zatvara se izbornik. U glavnom dijelu (izvan teksta): dodano «1» _(otvara stanje S82)_ [snimka](snimke/E0171-poslije.png)
**Stanje S10** — alatna traka › Umetni ▾

- **Prijelom stranice novi list u Wordu** `m2Pb` → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+24 znakova): dodano «prijelom stranice», «1». Obavijest: «Sljedeći tekst u Wordu počinje na novoj stranici.». Mijenja se odabir u padajućem popisu (blockStyle=p). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1411) [snimka](snimke/E0172-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #f5d866** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0173-poslije.png)
**Stanje S12** — Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾

- **Oblik rečenica duljine u odlomku** `bars` → Element nestaje nakon klika [snimka](snimke/E0174-poslije.png)
**Stanje S16** — alatna traka › Prikaz ▾

- **Bijeli ✓** `setView=light` → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika [snimka](snimke/E0175-poslije.png)
**Stanje S10** — alatna traka › Umetni ▾

- **Popis kratica slaže se sam** `m2Abbr` → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Popis kratica je na listu, ispod sadržaja.». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1464) [snimka](snimke/E0176-poslije.png)
**Stanje S12** — Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾

- **Poruka sebi za sljedeći put** `noteSelf` → Otvara se dijalog «Poruka sebi»; polja: «Poruka», «npr. sutra: dovrši primjer u 2.2»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Fokus prelazi na polje input#askV[npr. sutra: dovrši primjer u 2.2] _(otvara stanje S83)_ [snimka](snimke/E0177-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #adf566** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0178-poslije.png)
**Stanje S16** — alatna traka › Prikaz ▾

- **Tamni** `setView=dark` → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika [snimka](snimke/E0179-poslije.png)
**Stanje S10** — alatna traka › Umetni ▾

- **Poveznica na označeni tekst** `acLink` → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji postaje poveznica.». Element nestaje nakon klika [snimka](snimke/E0180-poslije.png)
**Stanje S12** — Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾

- **Sljedeća promjena od zadnjeg slanja** `tbChNext` → Zatvara se izbornik. Obavijest: «Od zadnjeg slanja ništa niste mijenjali.». Element nestaje nakon klika [snimka](snimke/E0181-poslije.png)
**Stanje S16** — alatna traka › Prikaz ▾

- **Tamna ✓** `setView=dark` → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika [snimka](snimke/E0182-poslije.png)
**Stanje S10** — alatna traka › Umetni ▾

- **Dijelovi rada izjava, zahvala, životopis, kazalo** `acParts` → Otvara se dijalog «Dijelovi rada»; polja: «Izjava o izvornosti», «Zahvala», «Popis kratica slaže se sam iz teksta», «Rimski brojevi na uvodnim stranicama i, ii, iii do početka …» i još 3; gumbi: «on», «Gotovo». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S84)_ [snimka](snimke/E0183-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #66f5ad** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0184-poslije.png)
**Stanje S12** — Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾

- **Povijest rada** `history` → Otvara se dijalog «Povijest rada»; gumbi: «Spremi točku», «Usporedi sa sadašnjim», «Vrati», «Zatvori». Zatvara se izbornik _(otvara stanje S85)_ [snimka](snimke/E0185-poslije.png)
**Stanje S16** — alatna traka › Prikaz ▾

- **Svijetla** `setView=light` → Zatvara se izbornik. Mijenja se tema/klase stranice (||light). Element nestaje nakon klika [snimka](snimke/E0186-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #66e9f5** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0187-poslije.png)
**Stanje S16** — alatna traka › Prikaz ▾

- **Manji tekst** `menu-zoom` → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Tekst na zaslonu: 90 %. Izvoz i ispis ostaju po pravilima f…». Element nestaje nakon klika [snimka](snimke/E0189-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #66a1f5** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0191-poslije.png)
**Stanje S16** — alatna traka › Prikaz ▾

- **Veći tekst 100 %** `menu-zoom` → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Tekst na zaslonu: 115 %. Izvoz i ispis ostaju po pravilima …». Element nestaje nakon klika [snimka](snimke/E0192-poslije.png)
- **Sadržaj na listu ✓** `tocToggle` → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika [snimka](snimke/E0195-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #a166f5** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0196-poslije.png)
**Stanje S16** — alatna traka › Prikaz ▾

- **Struktura rada Ctrl+\** `railToggle` → Zatvara se izbornik. U lijevi panel: uklonjeno «Popis», «Prilagodi panel», «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …» i još 44. Element nestaje nakon klika [snimka](snimke/E0198-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #f566dd** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0200-poslije.png)
**Stanje S16** — alatna traka › Prikaz ▾

- **Način fokusa Ctrl+.** `tbFocus` → Zatvara se izbornik. U lijevi panel: uklonjeno «Popis», «Prilagodi panel», «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …» i još 44. U desni panel: uklonjeno «Izvori», «Komentari2», «Pregled», «Mentor» i još 33. U alatna traka: uklonjeno «Ductura», «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Pisanje», «Kako vidi nastavnik» i još 21. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Način fokusa. Esc ili Ctrl+. za izlaz.». Mijenja se odabir u padajućem popisu (). Element nestaje nakon klika [snimka](snimke/E0202-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #e83030** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0204-poslije.png)
**Stanje S16** — alatna traka › Prikaz ▾

- **Čisti tekst Ctrl+Alt+H** `t2Clean` → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Savjeti su skriveni. Obvezno i komentari mentora ostaju. Ct…». Element nestaje nakon klika [snimka](snimke/E0206-poslije.png)
- **Što znače oznake** `t2Legend` → Otvara se dijalog «Što znače oznake u tekstu»; gumbi: «[?]», «(Autor, 2020)», «označeni tekst», «pogrješka» i još 3. Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S91)_ [snimka](snimke/E0209-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #e88630** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0210-poslije.png)
**Stanje S18** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾

- **Pregled ispisa A4 po FPZG-u** `print` → Otvara se dijalog «Pregled ispisa»; gumbi: «često», «se», «opisuje», «kao» i još 15. Zatvara se izbornik _(otvara stanje S92)_ [snimka](snimke/E0211-poslije.png)
**Stanje S16** — alatna traka › Prikaz ▾

- **Rub lista s oznakama ✓** `t2Gut` → Zatvara se izbornik. Element nestaje nakon klika [snimka](snimke/E0212-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #e8c330** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0214-poslije.png)
**Stanje S16** — alatna traka › Prikaz ▾

- **Procjena stranica u rubu** `t2Pg` → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Brojevi stranica su procjena prema broju riječi. Točan broj…». Element nestaje nakon klika [snimka](snimke/E0215-poslije.png)
**Stanje S18** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾

- **Kopiraj tekst rada** `copy` → Obavijest: «Tekst rada je kopiran.» [snimka](snimke/E0216-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #8ce830** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0218-poslije.png)
**Stanje S16** — alatna traka › Prikaz ▾

- **Pravopis učitava se** `spToggle` → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Obavijest: «Pravopis je isključen.». Element nestaje nakon klika [snimka](snimke/E0219-poslije.png)
**Stanje S18** — Označen odlomak u listu (trostruki klik) → alatna traka › Izvezi ▾

- **LaTeX (.tex) za odsjeke koji ga traže** `stTex` → Zatvara se izbornik. U glavnom dijelu (izvan teksta): dodano «1». Obavijest: «Preuzimanje radi u objavljenom artefaktu. Zapis je složen (…». Element nestaje nakon klika [snimka](snimke/E0220-poslije.png)
**Stanje S16** — alatna traka › Prikaz ▾

- **Dodaci editora formule, kod** `rMods` → Otvara se dijalog «Dodaci editora»; gumbi: «Isključeno», «FPZG (autor, godina)», «APA», «Chicago» i još 4. Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S94)_ [snimka](snimke/E0222-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #30e88c** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0223-poslije.png)
**Stanje S16** — alatna traka › Prikaz ▾

- **List podijeljen na stranice ✓** `pgToggle` → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «List je opet u jednom komadu.». Element nestaje nakon klika [snimka](snimke/E0225-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #30d9e8** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0226-poslije.png)
**Stanje S16** — alatna traka › Prikaz ▾

- **Oblik stranice po pravilima fakulteta** `pgInfo` → Otvara se dijalog «Oblik stranice»; gumbi: «Zatvori». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S95)_ [snimka](snimke/E0227-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #307de8** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0229-poslije.png)
**Stanje S16** — alatna traka › Prikaz ▾

- **Podaci za naslovnicu** `pgCoverEdit` → Otvara se dijalog «Podaci za naslovnicu»; polja: «Student», «Ime i prezime», «npr. izv. prof. dr. sc. Ime Prezime», «Studij» i još 5; gumbi: «Gotovo». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0230-poslije.png)
- **Tipografija dok tipkam ✓ „ ” – …** `acTypo` → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Automatska tipografija je isključena.». Element nestaje nakon klika [snimka](snimke/E0232-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #7d30e8** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0233-poslije.png)
**Stanje S16** — alatna traka › Prikaz ▾

- **Prilagodi alatnu traku** `tbCfg` → Otvara se dijalog «Prilagodi alatnu traku»; gumbi: «Ikone», «Ikone i riječi», «Riječi», «←» i još 4. Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S97)_ [snimka](snimke/E0235-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #e830c9** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0236-poslije.png)
**Stanje S16** — alatna traka › Prikaz ▾

- **Prečaci Ctrl+/** `tbKeys` → Otvara se dijalog «Prečaci»; gumbi: «Zatvori». Zatvara se izbornik. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» _(otvara stanje S98)_ [snimka](snimke/E0237-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #b62020** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0239-poslije.png)
**Stanje S16** — alatna traka › Prikaz ▾

- **Prvi koraci kratak uvod** `tbOnb` → Otvara se dijalog «Prvi koraci · 1 od 3»; gumbi: «Preskoči», «Dalje». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti) _(otvara stanje S99)_ [snimka](snimke/E0240-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Boja #b66620** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0242-poslije.png)
- **Boja #b69820** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0245-poslije.png)
- **Boja #6bb620** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0248-poslije.png)
- **Boja #20b66b** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0252-poslije.png)
- **Boja #20aab6** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0255-poslije.png)
- **Boja #205fb6** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0259-poslije.png)
- **Boja #5f20b6** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0262-poslije.png)
- **Boja #b6209d** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0269-poslije.png)
- **Boja #7a1f1f** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0272-poslije.png)
- **Boja #7a491f** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0276-poslije.png)
- **Boja #7a681f** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0280-poslije.png)
- **Boja #4d7a1f** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0283-poslije.png)
- **Boja #1f7a4d** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0286-poslije.png)
- **Boja #1f737a** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0290-poslije.png)
- **Boja #1f457a** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0294-poslije.png)
- **Boja #451f7a** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0297-poslije.png)
- **Boja #7a1f6b** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0302-poslije.png)
- **Boja #ffffff** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0307-poslije.png)
- **Boja #e6e6e6** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0311-poslije.png)
- **Boja #bfbfbf** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0316-poslije.png)
- **Boja #8c8c8c** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0320-poslije.png)
- **Boja #595959** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0325-poslije.png)
- **Boja #262626** `rHl` _(.swg)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0329-poslije.png)
**Stanje S28** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯

- **skica** `statusSet=0` _(.pad › .seg)_ → bez vidljive promjene
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Druga boja… bilo koja** `pgPick` → Zatvara se izbornik. Element nestaje nakon klika [snimka](snimke/E0334-poslije.png)
**Stanje S28** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯

- **u radu** `statusSet=1` _(.pad › .seg)_ → Stanje elementa: aria-pressed false → true [snimka](snimke/E0336-poslije.png)
- **gotovo** `statusSet=2` _(.pad › .seg)_ → Otvara se dijalog «Pregled poglavlja»; gumbi: «Vratit ću se», «Ipak označi gotovo». Zatvara se izbornik. Mijenja se odabir u padajućem popisu (blockStyle=p) _(otvara stanje S119)_ [snimka](snimke/E0340-poslije.png)
**Stanje S06** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Marker ▾

- **Ukloni marker** `rHl` → Zatvara se izbornik. Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika [snimka](snimke/E0342-poslije.png)
**Stanje S28** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯

- **+ cilj riječi** `hTarget` _(.pad › .row)_ → Otvara se dijalog «Cilj poglavlja»; polja: «Broj riječi (prazno uklanja cilj)»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Mijenja se odabir u padajućem popisu (blockStyle=p). Fokus prelazi na polje input#askV _(otvara stanje S120)_ [snimka](snimke/E0343-poslije.png)
**Stanje S30** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯

- **skica** `statusSet=0` _(.pad › .seg)_ → U glavnom dijelu (izvan teksta): dodano «1» [snimka](snimke/E0344-poslije.png)
- **u radu** `statusSet=1` _(.pad › .seg)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Stanje elementa: aria-pressed false → true [snimka](snimke/E0346-poslije.png)
**Stanje S28** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯

- **+ rok** `hDue` _(.pad › .row)_ → Otvara se dijalog «Rok poglavlja»; polja: «Vaš rok za ovo poglavlje (prazno uklanja rok)», «npr. 22. 11.»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Mijenja se odabir u padajućem popisu (blockStyle=p). Fokus prelazi na polje input#askV[npr. 22. 11.] _(otvara stanje S121)_ [snimka](snimke/E0347-poslije.png)
**Stanje S32** — alatna traka › mode Kako vidi nastavnik → lijevi panel › Opcije poglavlja Rječnik i fonološka svjesnost ⋯

- **Što ovakvo poglavlje obično sadrži** _(.pad › .rinfo › .rec)_ → bez vidljive promjene
**Stanje S30** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯

- **gotovo** `statusSet=2` _(.pad › .seg)_ → Otvara se dijalog «Pregled poglavlja»; gumbi: «Vratit ću se», «Ipak označi gotovo». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1) _(otvara stanje S122)_ [snimka](snimke/E0350-poslije.png)
**Stanje S28** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯

- **↑** `move` _(.pad › .row)_ → Zatvara se izbornik. Obavijest: «Poglavlje je već prvo.». Mijenja se odabir u padajućem popisu (blockStyle=p). Element nestaje nakon klika [snimka](snimke/E0351-poslije.png)
**Stanje S32** — alatna traka › mode Kako vidi nastavnik → lijevi panel › Opcije poglavlja Rječnik i fonološka svjesnost ⋯

- **Označi kao pregledano** `mentorSeen` _(.pad › .rinfo › .fl)_ → Obavijest: «Poglavlje je označeno kao pregledano.» [snimka](snimke/E0352-poslije.png)
**Stanje S30** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯

- **+ cilj riječi** `hTarget` _(.pad › .row)_ → Otvara se dijalog «Cilj poglavlja»; polja: «Broj riječi (prazno uklanja cilj)»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1). Fokus prelazi na polje input#askV _(otvara stanje S123)_ [snimka](snimke/E0354-poslije.png)
**Stanje S28** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯

- **↓** `move` _(.pad › .row)_ → Zatvara se izbornik. U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «1.1.»; uklonjeno «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «2.1.». U desni panel: dodano «2. Uvod»; uklonjeno «1. Uvod». U alatna traka: dodano «Naslov ▾», «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen», «označeno: 32 riječi». Tekst u listu se mijenja (+0 znakova). Mijenja se odabir u padajućem popisu (blockStyle=h2). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 2161→2259) _(otvara stanje S124)_ [snimka](snimke/E0355-poslije.png)
**Stanje S32** — alatna traka › mode Kako vidi nastavnik → lijevi panel › Opcije poglavlja Rječnik i fonološka svjesnost ⋯

- **Plan poglavlja** _(.pad › .rinfo › .rec)_ → bez vidljive promjene
**Stanje S30** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯

- **+ rok** `hDue` _(.pad › .row)_ → Otvara se dijalog «Rok poglavlja»; polja: «Vaš rok za ovo poglavlje (prazno uklanja rok)», «npr. 22. 11.»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1). Fokus prelazi na polje input#askV[npr. 22. 11.] _(otvara stanje S125)_ [snimka](snimke/E0358-poslije.png)
**Stanje S28** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯

- **Uloga poglavlja Uvod Teorijski okvir Metodologija Empirijsk…** _(.pad › .rinfo › .arole)_ → [Teorijski okvir] Mijenja se odabir u padajućem popisu (blockStyle=p,=teorija) | [Metodologija] Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=p,=metodologija) | [Empirijsko poglavlje] Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=p,=empirija) | [Rasprava] Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=p,=rasprava) | [Zaključak] Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=p,=zakljucak) | [Drugo] Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=p,=drugo) [snimka](snimke/E0359-poslije-teorija.png)
**Stanje S32** — alatna traka › mode Kako vidi nastavnik → lijevi panel › Opcije poglavlja Rječnik i fonološka svjesnost ⋯

- **Moji zadaci** _(.pad › .rinfo › .rec)_ → bez vidljive promjene
**Stanje S30** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯

- **↑** `move` _(.pad › .row)_ → Zatvara se izbornik. U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «1.1.»; uklonjeno «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «2.1.». U desni panel: dodano «1. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», «Autor C (2017)», «Jezični razvoj u školi» i još 9. U alatna traka: dodano «Naslov ▾», «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+0 znakova). Mijenja se odabir u padajućem popisu (blockStyle=h2). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1534) _(otvara stanje S126)_ [snimka](snimke/E0361-poslije.png)
**Stanje S33** — lijevi panel › Opcije poglavlja Analiza ⋯

- **skica** `statusSet=0` _(.pad › .seg)_ → U glavnom dijelu (izvan teksta): dodano «1» [snimka](snimke/E0362-poslije.png)
**Stanje S32** — alatna traka › mode Kako vidi nastavnik → lijevi panel › Opcije poglavlja Rječnik i fonološka svjesnost ⋯

- **Građa koja čeka (1)** _(.pad › .rinfo › .rec)_ → bez vidljive promjene
**Stanje S33** — lijevi panel › Opcije poglavlja Analiza ⋯

- **u radu** `statusSet=1` _(.pad › .seg)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Stanje elementa: aria-pressed false → true [snimka](snimke/E0364-poslije.png)
**Stanje S30** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯

- **↓** `move` _(.pad › .row)_ → Zatvara se izbornik. U lijevi panel: dodano «3.1.»; uklonjeno «2.1.». U desni panel: dodano «3. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», «Autor C (2017)», «Jezični razvoj u školi» i još 9. U alatna traka: dodano «Naslov ▾», «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+0 znakova). Mijenja se odabir u padajućem popisu (blockStyle=h2). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1685) _(otvara stanje S127)_ [snimka](snimke/E0365-poslije.png)
**Stanje S32** — alatna traka › mode Kako vidi nastavnik → lijevi panel › Opcije poglavlja Rječnik i fonološka svjesnost ⋯

- **Izvori u poglavlju (2)** _(.pad › .rinfo › .rec)_ → bez vidljive promjene
**Stanje S33** — lijevi panel › Opcije poglavlja Analiza ⋯

- **gotovo** `statusSet=2` _(.pad › .seg)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Stanje elementa: aria-pressed false → true [snimka](snimke/E0367-poslije.png)
**Stanje S30** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯

- **Uloga poglavlja Uvod Teorijski okvir Metodologija Empirijsk…** _(.pad › .rinfo › .arole)_ → [Uvod] U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=uvod) | [Metodologija] U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=metodologija) | [Empirijsko poglavlje] U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=empirija) | [Rasprava] U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=rasprava) | [Zaključak] U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=zakljucak) | [Drugo] U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=drugo) [snimka](snimke/E0368-poslije-uvod.png)
**Stanje S33** — lijevi panel › Opcije poglavlja Analiza ⋯

- **+ cilj riječi** `hTarget` _(.pad › .row)_ → Otvara se dijalog «Cilj poglavlja»; polja: «Broj riječi (prazno uklanja cilj)»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1). Fokus prelazi na polje input#askV [snimka](snimke/E0369-poslije.png)
- **+ rok** `hDue` _(.pad › .row)_ → Otvara se dijalog «Rok poglavlja»; polja: «Vaš rok za ovo poglavlje (prazno uklanja rok)», «npr. 22. 11.»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1). Fokus prelazi na polje input#askV[npr. 22. 11.] [snimka](snimke/E0370-poslije.png)
**Stanje S35** — alatna traka › mode Kako vidi nastavnik → lijevi panel › Opcije poglavlja Zaključak ⋯

- **Što ovdje ide** _(.pad › .rinfo › .rec)_ → bez vidljive promjene
**Stanje S33** — lijevi panel › Opcije poglavlja Analiza ⋯

- **↑** `move` _(.pad › .row)_ → Zatvara se izbornik. U lijevi panel: dodano «3.1.»; uklonjeno «2.1.». U desni panel: dodano «2. Analiza», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 21. U alatna traka: dodano «Naslov ▾», «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+0 znakova). Mijenja se odabir u padajućem popisu (blockStyle=h2). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1644) _(otvara stanje S128)_ [snimka](snimke/E0372-poslije.png)
**Stanje S35** — alatna traka › mode Kako vidi nastavnik → lijevi panel › Opcije poglavlja Zaključak ⋯

- **Označi kao pregledano** `mentorSeen` _(.pad › .rinfo › .fl)_ → Obavijest: «Poglavlje je označeno kao pregledano.» [snimka](snimke/E0373-poslije.png)
**Stanje S28** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯

- **Što ovakvo poglavlje obično sadrži** _(.pad › .rinfo › .rec)_ → bez vidljive promjene
**Stanje S33** — lijevi panel › Opcije poglavlja Analiza ⋯

- **↓** `move` _(.pad › .row)_ → Zatvara se izbornik. U desni panel: dodano «4. Analiza», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 21. U alatna traka: dodano «Naslov ▾», «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+0 znakova). Mijenja se odabir u padajućem popisu (blockStyle=h2). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1796) _(otvara stanje S129)_ [snimka](snimke/E0375-poslije.png)
**Stanje S35** — alatna traka › mode Kako vidi nastavnik → lijevi panel › Opcije poglavlja Zaključak ⋯

- **Plan poglavlja** _(.pad › .rinfo › .rec)_ → bez vidljive promjene
**Stanje S33** — lijevi panel › Opcije poglavlja Analiza ⋯

- **Uloga poglavlja Uvod Teorijski okvir Metodologija Empirijsk…** _(.pad › .rinfo › .arole)_ → [Uvod] U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=uvod) | [Teorijski okvir] U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=teorija) | [Metodologija] U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=metodologija) | [Rasprava] U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=rasprava) | [Zaključak] U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=zakljucak) | [Drugo] U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=drugo) [snimka](snimke/E0377-poslije-uvod.png)
**Stanje S28** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯

- **Pregledaj poglavlje** `chReview` _(.pad › .rinfo)_ → Otvara se dijalog «Pregled poglavlja»; gumbi: «Zatvori». Zatvara se izbornik. Mijenja se odabir u padajućem popisu (blockStyle=p) _(otvara stanje S130)_ [snimka](snimke/E0378-poslije.png)
**Stanje S35** — alatna traka › mode Kako vidi nastavnik → lijevi panel › Opcije poglavlja Zaključak ⋯

- **Moji zadaci** _(.pad › .rinfo › .rec)_ → bez vidljive promjene
**Stanje S30** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯

- **Što ovakvo poglavlje obično sadrži** _(.pad › .rinfo › .rec)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0380-poslije.png)
**Stanje S28** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯

- **Plan poglavlja** _(.pad › .rinfo › .rec)_ → bez vidljive promjene
**Stanje S30** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯

- **Pregledaj poglavlje** `chReview` _(.pad › .rinfo)_ → Otvara se dijalog «Pregled poglavlja»; gumbi: «Zatvori». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1) _(otvara stanje S131)_ [snimka](snimke/E0382-poslije.png)
**Stanje S35** — alatna traka › mode Kako vidi nastavnik → lijevi panel › Opcije poglavlja Zaključak ⋯

- **Izvori u poglavlju (0)** _(.pad › .rinfo › .rec)_ → bez vidljive promjene
**Stanje S28** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯

- **Moji zadaci** _(.pad › .rinfo › .rec)_ → bez vidljive promjene
**Stanje S30** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯

- **Plan poglavlja** _(.pad › .rinfo › .rec)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0385-poslije.png)
**Stanje S28** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯

- **Građa koja čeka (1)** _(.pad › .rinfo › .rec)_ → bez vidljive promjene
**Stanje S30** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯

- **Moji zadaci** _(.pad › .rinfo › .rec)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0388-poslije.png)
**Stanje S28** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯

- **Izvori u poglavlju (1)** _(.pad › .rinfo › .rec)_ → bez vidljive promjene
**Stanje S30** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯

- **Građa koja čeka (1)** _(.pad › .rinfo › .rec)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0391-poslije.png)
**Stanje S33** — lijevi panel › Opcije poglavlja Analiza ⋯

- **Što ovdje ide** _(.pad › .rinfo › .rec)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0393-poslije.png)
**Stanje S28** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯

- **Dodaj podnaslov** `hSub` → Otvara se dijalog «Novi podnaslov»; polja: «Naslov»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Mijenja se odabir u padajućem popisu (blockStyle=p). Fokus prelazi na polje input#askV _(otvara stanje S133)_ [snimka](snimke/E0394-poslije.png)
**Stanje S30** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯

- **Izvori u poglavlju (2)** _(.pad › .rinfo › .rec)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0395-poslije.png)
**Stanje S33** — lijevi panel › Opcije poglavlja Analiza ⋯

- **Plan poglavlja** _(.pad › .rinfo › .rec)_ → bez vidljive promjene
**Stanje S30** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯

- **Dodaj podnaslov** `hSub` → Otvara se dijalog «Novi podnaslov»; polja: «Naslov»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1). Fokus prelazi na polje input#askV _(otvara stanje S134)_ [snimka](snimke/E0397-poslije.png)
**Stanje S28** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯

- **Preimenuj** `hRename` → Otvara se dijalog «Preimenuj»; polja: «Novi naslov poglavlja:»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Mijenja se odabir u padajućem popisu (blockStyle=p). Fokus prelazi na polje input#askV _(otvara stanje S135)_ [snimka](snimke/E0398-poslije.png)
**Stanje S33** — lijevi panel › Opcije poglavlja Analiza ⋯

- **Moji zadaci** _(.pad › .rinfo › .rec)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0400-poslije.png)
**Stanje S30** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯

- **Preimenuj** `hRename` → Otvara se dijalog «Preimenuj»; polja: «Novi naslov poglavlja:»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1). Fokus prelazi na polje input#askV _(otvara stanje S136)_ [snimka](snimke/E0401-poslije.png)
**Stanje S28** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯

- **Spusti razinu (podnaslov)** `hLevel` → Zatvara se izbornik. U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «0.1.», «1.1.»; uklonjeno «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «2.1.», «4.». U desni panel: dodano «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 17; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «OSTALI IZVORI (4)». U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=p). Element nestaje nakon klika _(otvara stanje S137)_ [snimka](snimke/E0402-poslije.png)
**Stanje S33** — lijevi panel › Opcije poglavlja Analiza ⋯

- **Izvori u poglavlju (0)** _(.pad › .rinfo › .rec)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0404-poslije.png)
**Stanje S30** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯

- **Spusti razinu (podnaslov)** `hLevel` → Zatvara se izbornik. U lijevi panel: dodano «3 za popraviti», «1.1.», «1.2.»; uklonjeno «2 za popraviti», «2.1.», «2 za popraviti», «4.». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1). Element nestaje nakon klika _(otvara stanje S138)_ [snimka](snimke/E0405-poslije.png)
**Stanje S28** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯

- **Svrha poglavlja** `hPurpose` → Otvara se dijalog «Svrha poglavlja»; polja: «Što ovo poglavlje radi u argumentu?»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Mijenja se odabir u padajućem popisu (blockStyle=p). Fokus prelazi na polje textarea#askV _(otvara stanje S139)_ [snimka](snimke/E0407-poslije.png)
**Stanje S33** — lijevi panel › Opcije poglavlja Analiza ⋯

- **Dodaj podnaslov** `hSub` → Otvara se dijalog «Novi podnaslov»; polja: «Naslov»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1). Fokus prelazi na polje input#askV [snimka](snimke/E0408-poslije.png)
**Stanje S30** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯

- **Svrha poglavlja** `hPurpose` → Otvara se dijalog «Svrha poglavlja»; polja: «Što ovo poglavlje radi u argumentu?»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Mijenja se odabir u padajućem popisu (blockStyle=h1). Fokus prelazi na polje textarea#askV _(otvara stanje S140)_ [snimka](snimke/E0409-poslije.png)
**Stanje S28** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯

- **Bilješka uz poglavlje** `hNote` → Otvara se dijalog «Bilješka uz poglavlje»; polja: «Što ovdje još treba…»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Mijenja se odabir u padajućem popisu (blockStyle=p). Fokus prelazi na polje textarea#askV _(otvara stanje S141)_ [snimka](snimke/E0411-poslije.png)
**Stanje S33** — lijevi panel › Opcije poglavlja Analiza ⋯

- **Preimenuj** `hRename` → Otvara se dijalog «Preimenuj»; polja: «Novi naslov poglavlja:»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1). Fokus prelazi na polje input#askV [snimka](snimke/E0412-poslije.png)
**Stanje S30** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯

- **Bilješka uz poglavlje** `hNote` → Otvara se dijalog «Bilješka uz poglavlje»; polja: «Što ovdje još treba…»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Mijenja se odabir u padajućem popisu (blockStyle=h1). Fokus prelazi na polje textarea#askV _(otvara stanje S142)_ [snimka](snimke/E0413-poslije.png)
**Stanje S28** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯

- **Pitaj mentora** `hAsk` → Otvara se dijalog «Pitanje mentoru»; polja: «Pitanje uz poglavlje „Uvod”», «Npr. je li ovaj okvir preširok?»; gumbi: «Odustani», «Pošalji». Zatvara se izbornik. Mijenja se odabir u padajućem popisu (blockStyle=p). Fokus prelazi na polje textarea#askV[Npr. je li ovaj okvir preširok?] _(otvara stanje S143)_ [snimka](snimke/E0415-poslije.png)
**Stanje S33** — lijevi panel › Opcije poglavlja Analiza ⋯

- **Spusti razinu (podnaslov)** `hLevel` → Zatvara se izbornik. U lijevi panel: dodano «2.2.»; uklonjeno «4.». U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1). Element nestaje nakon klika. Pomiče prikaz (scroll lijevo: 241→234) _(otvara stanje S144)_ [snimka](snimke/E0416-poslije.png)
**Stanje S30** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯

- **Pitaj mentora** `hAsk` → Otvara se dijalog «Pitanje mentoru»; polja: «Pitanje uz poglavlje „Teorijski okvir”», «Npr. je li ovaj okvir preširok?»; gumbi: «Odustani», «Pošalji». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1). Fokus prelazi na polje textarea#askV[Npr. je li ovaj okvir preširok?] _(otvara stanje S145)_ [snimka](snimke/E0417-poslije.png)
**Stanje S28** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯

- **Prikaži samo ovo poglavlje** `hOnly` → Zatvara se izbornik. Tekst u listu se mijenja (-611 znakova); uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima», «Teorijski okvir», «Rječnik i fonološka svjesnost», «Više autora tvrdi da redovito zajedničko čitanje proširuje …» i još 4. Mijenja se odabir u padajućem popisu (blockStyle=p). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 2161→2201) _(otvara stanje S146)_ [snimka](snimke/E0419-poslije.png)
**Stanje S33** — lijevi panel › Opcije poglavlja Analiza ⋯

- **Svrha poglavlja** `hPurpose` → Otvara se dijalog «Svrha poglavlja»; polja: «Što ovo poglavlje radi u argumentu?»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1). Fokus prelazi na polje textarea#askV [snimka](snimke/E0420-poslije.png)
**Stanje S30** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯

- **Prikaži samo ovo poglavlje** `hOnly` → Zatvara se izbornik. Tekst u listu se mijenja (-642 znakova); uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima», «Uvod», «Čitanje naglas u razredu često se opisuje kao jednostavna i…», «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…» i još 3. Mijenja se odabir u padajućem popisu (blockStyle=h1). Element nestaje nakon klika [snimka](snimke/E0421-poslije.png)
**Stanje S33** — lijevi panel › Opcije poglavlja Analiza ⋯

- **Bilješka uz poglavlje** `hNote` → Otvara se dijalog «Bilješka uz poglavlje»; polja: «Što ovdje još treba…»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1). Fokus prelazi na polje textarea#askV [snimka](snimke/E0422-poslije.png)
**Stanje S30** — lijevi panel › Opcije poglavlja Teorijski okvir ⋯

- **Obriši poglavlje** `hDel` → Otvara se dijalog «Obriši poglavlje»; gumbi: «Odustani», «Obriši». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1) _(otvara stanje S147)_ [snimka](snimke/E0423-poslije.png)
**Stanje S28** — Označen odlomak u listu (trostruki klik) → lijevi panel › Opcije poglavlja Uvod ⋯

- **Obriši poglavlje** `hDel` → Otvara se dijalog «Obriši poglavlje»; gumbi: «Odustani», «Obriši». Zatvara se izbornik. Mijenja se odabir u padajućem popisu (blockStyle=p) _(otvara stanje S148)_ [snimka](snimke/E0424-poslije.png)
**Stanje S33** — lijevi panel › Opcije poglavlja Analiza ⋯

- **Pitaj mentora** `hAsk` → Otvara se dijalog «Pitanje mentoru»; polja: «Pitanje uz poglavlje „Analiza”», «Npr. je li ovaj okvir preširok?»; gumbi: «Odustani», «Pošalji». Zatvara se izbornik. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Mijenja se odabir u padajućem popisu (blockStyle=h1). Fokus prelazi na polje textarea#askV[Npr. je li ovaj okvir preširok?] _(otvara stanje S150)_ [snimka](snimke/E0426-poslije.png)
- **Prikaži samo ovo poglavlje** `hOnly` → Zatvara se izbornik. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Tekst u listu se mijenja (-1058 znakova); uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima», «Uvod», «Čitanje naglas u razredu često se opisuje kao jednostavna i…», «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…» i još 6. Mijenja se odabir u padajućem popisu (blockStyle=h1). Element nestaje nakon klika [snimka](snimke/E0428-poslije.png)
- **Obriši poglavlje** `hDel` → Otvara se dijalog «Obriši poglavlje»; gumbi: «Odustani», «Obriši». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1) [snimka](snimke/E0431-poslije.png)
**Stanje S65** — alatna traka › Popis → alatna traka › menu-ctx Popis ▾

- **Izađi iz popisa** `list` → U alatna traka: dodano «Sprema se…»; uklonjeno «Popis ▾», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0583-poslije.png)
**Stanje S75** — alatna traka › Umetni ▾ → izbornik › insXref Unakrsna referenca poglavlje, tablica, slika

- **1. Uvod** `xrefIns` → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+12 znakova): dodano «poglavlje 1 Čitanje naglas i razvoj rječnika u prvim razred…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1300) [snimka](snimke/E0612-poslije.png)
- **2. Teorijski okvir** `xrefIns` → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+12 znakova): dodano «poglavlje 2 Čitanje naglas i razvoj rječnika u prvim razred…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1300) [snimka](snimke/E0616-poslije.png)
- **2.1. Rječnik i fonološka svjesnost** `xrefIns` → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+14 znakova): dodano «poglavlje 2.1 Čitanje naglas i razvoj rječnika u prvim razr…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0620-poslije.png)
- **3. Analiza** `xrefIns` → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+12 znakova): dodano «poglavlje 3 Čitanje naglas i razvoj rječnika u prvim razred…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0624-poslije.png)
- **4. Zaključak** `xrefIns` → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+12 znakova): dodano «poglavlje 4 Čitanje naglas i razvoj rječnika u prvim razred…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0628-poslije.png)
**Stanje S80** — alatna traka › Umetni ▾ → izbornik › menu-chars Posebni znak „ ” … ° ×

- **„** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «„Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «„Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «„Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1300) [snimka](snimke/E0632-poslije.png)
- **”** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «”Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «”Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «”Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1300) [snimka](snimke/E0635-poslije.png)
- **‚** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «‚Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «‚Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «‚Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1300) [snimka](snimke/E0639-poslije.png)
- **’** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «’Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «’Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «’Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1300) [snimka](snimke/E0643-poslije.png)
- **»** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «»Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «»Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «»Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1210) [snimka](snimke/E0647-poslije.png)
- **«** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano ««Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano ««Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano ««Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0650-poslije.png)
- **–** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «–Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «–Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «–Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1336) [snimka](snimke/E0654-poslije.png)
- **…** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «…Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «…Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «…Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0658-poslije.png)
- **°** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «°Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «°Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «°Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1300) [snimka](snimke/E0662-poslije.png)
- **×** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «×Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «×Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «×Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0666-poslije.png)
- **±** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «±Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «±Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «±Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0670-poslije.png)
- **≤** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «≤Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «≤Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «≤Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1300) [snimka](snimke/E0674-poslije.png)
- **≥** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «≥Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «≥Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «≥Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0678-poslije.png)
- **≠** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «≠Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «≠Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «≠Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0682-poslije.png)
- **≈** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «≈Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «≈Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «≈Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0686-poslije.png)
- **§** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «§Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «§Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «§Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1300) [snimka](snimke/E0691-poslije.png)
- **€** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «€Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «€Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «€Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1210) [snimka](snimke/E0695-poslije.png)
- **‰** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «‰Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «‰Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «‰Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1300) [snimka](snimke/E0697-poslije.png)
- **†** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «†Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «†Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «†Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1300) [snimka](snimke/E0700-poslije.png)
- **µ** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «µČitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «µČitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «µČitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0703-poslije.png)
- **α** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «αČitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «αČitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «αČitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1154) [snimka](snimke/E0707-poslije.png)
- **β** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «βČitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «βČitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «βČitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1300) [snimka](snimke/E0710-poslije.png)
- **χ** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «χČitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «χČitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «χČitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1300) [snimka](snimke/E0714-poslije.png)
- **²** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «²Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «²Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «²Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0718-poslije.png)
- **³** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «³Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «³Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «³Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0722-poslije.png)
- **½** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «½Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «½Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «½Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1300) [snimka](snimke/E0726-poslije.png)
- **→** `tbCh` _(.chg)_ → Zatvara se izbornik. U lijevi panel: dodano «→Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «→Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova): dodano «→Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0730-poslije.png)
- **⎵** `tbCh` _(.chg)_ → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakova). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0733-poslije.png)
**Stanje S118** — lijevi panel › jump 1. Uvod 2 za popraviti → alatna traka › menu-ctx Naslov ▾

- **Poglavlje ✓** `tbLevel=2` → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika [snimka](snimke/E1151-poslije.jpg)
- **Potpoglavlje** `tbLevel=3` → Zatvara se izbornik. U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «0.1.», «1.1.»; uklonjeno «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «2.1.», «4.». U desni panel: dodano «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 17; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «OSTALI IZVORI (4)». U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h3). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 2006→2011) [snimka](snimke/E1155-poslije.jpg)
- **Premjesti gore Alt+Shift+↑** `tbMove` → Zatvara se izbornik. Obavijest: «Poglavlje je već prvo.». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 1993→2011) [snimka](snimke/E1158-poslije.jpg)
- **Premjesti dolje Alt+Shift+↓** `tbMove` → Zatvara se izbornik. U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «1.1.»; uklonjeno «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «2.1.». U desni panel: dodano «2. Uvod»; uklonjeno «1. Uvod». U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+0 znakova). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 1993→2259) [snimka](snimke/E1160-poslije.jpg)
- **Uputi na ovaj naslov unakrsna referenca** `tbXrefHere` → Zatvara se izbornik. U glavnom dijelu (izvan teksta): dodano «1». Obavijest: «Postavite kursor na mjesto upućivanja pa odaberite Umetni, …». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 1993→2011) [snimka](snimke/E1163-poslije.jpg)

### Ostalo (18)

**Stanje S00** — Početno stanje (učitani prototip s primjerom rada)

- **Preskoči na tekst rada** → Pomiče prikaz (scroll glavno: 28→1700) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0001-poslije.png)
**Stanje S12** — Označen odlomak u listu (trostruki klik) → alatna traka › Uredi ▾

- **Komentar** `comment` _(#selBub)_ → Zatvara se izbornik. U desni panel: dodano «čeka doradu», «runda 1 · rok 24. 11. 2026.», «Stanje rada ›», «Riješi redom (2)» i još 23; uklonjeno «+ Izvor», «Uvezi», «U OVOM POGLAVLJU (1)», «Autor C (2017)» i još 5. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika. Fokus prelazi na polje textarea#cmText[Komentar (Ctrl+Enter objavi, Esc odustani)] _(otvara stanje S86)_ [snimka](snimke/E0190-poslije.png)
- **Navod** `tbCiteEnd` _(#selBub)_ → U alatna traka: uklonjeno «označeno: 32 riječi». Element nestaje nakon klika _(otvara stanje S87)_ [snimka](snimke/E0193-poslije.png)
- **U blok-citat** `tbSel=toQuote` _(#selBub)_ → Zatvara se izbornik. U alatna traka: dodano «Blok-citat ▾», «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen», «označeno: 32 riječi». Tekst u listu se mijenja (+3 znakova). Obavijest: «Citat je u blok-citatu. Navodnici su uklonjeni, navod je os…». Element nestaje nakon klika [snimka](snimke/E0197-poslije.png)
- **U fusnotu** `tbSel=toFn` _(#selBub)_ → Zatvara se izbornik. U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «Prikazi i fusnote (1)», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «Prikazi i fusnote (0)», «140 / 2 000 riječi · još 0 dana». U desni panel: dodano «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi», «1×» i još 2. U alatna traka: dodano «1», «4», «Sprema se…», «108 / 2000 do 2500 riječi · ≈ 1 str.» i još 1; uklonjeno «2», «5», «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.» i još 2. Tekst u listu se mijenja (-208 znakova): dodano «1»; uklonjeno «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…». Element nestaje nakon klika (element zaklonjen: button; kliknuto programski) _(otvara stanje S88)_ [snimka](snimke/E0201-poslije.png)
- **Odloži** `tbSel=stash` _(#selBub)_ → Zatvara se izbornik. U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «Odloženo (2)», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «Odloženo (1)», «140 / 2 000 riječi · još 0 dana». U desni panel: dodano «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi», «1×» i još 2. U alatna traka: dodano «1», «4», «Sprema se…», «108 / 2000 do 2500 riječi · ≈ 1 str.» i još 1; uklonjeno «2», «5», «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.» i još 2. Tekst u listu se mijenja (-209 znakova); uklonjeno «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…». Obavijest: «Odloženo. Vratite ga iz Strukture kad zatreba.». Element nestaje nakon klika (element zaklonjen: button; kliknuto programski) _(otvara stanje S89)_ [snimka](snimke/E0205-poslije.png)
- **Marker ▾** `menu-hl` _(#selBub)_ → Element nestaje nakon klika (element zaklonjen: button; kliknuto programski) _(otvara stanje S90)_ [snimka](snimke/E0208-poslije.png)
- **Pomoćnik ▾** `menu-ai` _(#selBub)_ → Element nestaje nakon klika (element zaklonjen: button; kliknuto programski) _(otvara stanje S93)_ [snimka](snimke/E0213-poslije.png)
**Stanje S21** — Označen odlomak u listu (trostruki klik) → alatna traka › Poništi → alatna traka › Naredbe

- **Navod umetni iz izvora** `ckRun` _(#cmdk › .ck › #ckL)_ → Otvara se izbornik/skočni prozor sa stavkama: «Autor A (2019b) Naslov knjige», «Autor B (2021) Naslov članka», «Autor C (2017) Jezični razvoj u školi», «Autor A (2019a) Čitanje naglas u razrednoj» i još 2. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0224-poslije.png)
- **Novi izvor dodaj i citiraj** `ckRun` _(#cmdk › .ck › #ckL)_ → Otvara se dijalog «Brzi izvor»; polja: «DOI, ISBN ili naslov», «Vrsta», «Autor u navodu», «Autori u literaturi» i još 4; gumbi: «Dohvati podatke», «Skeniraj crtični kod», «Odustani», «Samo u Literaturu» i još 1. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=knjiga) [snimka](snimke/E0228-poslije.png)
- **Tablica umetni** `ckRun` _(#cmdk › .ck › #ckL)_ → U alatna traka: dodano «Tablica ▾», «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+118 znakova): dodano «Tablica 1.», «Izvor: izrada autora», «+ Redak», «+ Stupac» i još 8. Mijenja se odabir u padajućem popisu (blockStyle=p). Element nestaje nakon klika _(otvara stanje S96)_ [snimka](snimke/E0231-poslije.png)
- **Slika umetni** `ckRun` _(#cmdk › .ck › #ckL)_ → U lijevi panel: dodano «5 za riješiti · 2 označavate sami · 0 u redu», «Tablica ili slika 1 ›», «Prikazi i fusnote (1)»; uklonjeno «4 za riješiti · 2 označavate sami · 1 u redu», «Prikazi i fusnote (0)». U alatna traka: dodano «Slika ▾», «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+86 znakova): dodano «Slika 1.», «Odaberi sliku», «ili je povucite ovamo, ili zalijepite (Ctrl+V)», «Izvor:» i još 1. Mijenja se odabir u padajućem popisu (blockStyle=p). Element nestaje nakon klika. Otvara odabir datoteke [snimka](snimke/E0234-poslije.png)
- **Fusnota umetni** `ckRun` _(#cmdk › .ck › #ckL)_ → Otvara se dijalog «Fusnota»; polja: «Tekst fusnote (samo objašnjenje, bez citiranja)»; gumbi: «Odustani», «Umetni». U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». U glavnom dijelu (izvan teksta): dodano ; uklonjeno «1». Fokus prelazi na polje textarea#askV [snimka](snimke/E0238-poslije.png)
- **Unakrsna referenca umetni** `ckRun` _(#cmdk › .ck › #ckL)_ → Otvara se izbornik/skočni prozor sa stavkama: «1. Uvod», «2. Teorijski okvir», «2.1. Rječnik i fonološka svjesnost», «3. Analiza» i još 1. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0241-poslije.png)
- **Za provjeru oznaka [?], vratite se poslije** `ckRun` _(#cmdk › .ck › #ckL)_ → U lijevi panel: dodano «[?] Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». U alatna traka: dodano «[?] Čitanje naglas i razvoj rječnika u prvim razredimaproto…», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+4 znakova): dodano «[?] Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika [snimka](snimke/E0244-poslije.png)
- **Fraze akademske fraze** `ckRun` _(#cmdk › .ck › #ckL)_ → Otvara se dijalog «Fraze»; gumbi: «Uvod i cilj», «Pregled literature», «Argument», «Ograda» i još 8. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0247-poslije.png)
- **Posebni znak „ ” … ° ×** `ckRun` _(#cmdk › .ck › #ckL)_ → Otvara se izbornik/skočni prozor sa stavkama: «„», «”», «‚», «’» i još 24. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0250-poslije.png)
- **Komentar uz označeni tekst** `ckRun` _(#cmdk › .ck › #ckL)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite dio teksta unutar jednog odlomka.». Element nestaje nakon klika [snimka](snimke/E0253-poslije.png)

## Stavke s popisa (editor.json) po dijelu

### Lijevi panel (37)

- **Čitanje naglas i razvoj rječnika u prvim razredima** _(naslov, editor-64)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→1465) [snimka](snimke/E0048-poslije.png)
- **Uvod** _(naslov, editor-65)_ → U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (1)», «OSTALI IZVORI (4)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 17. U alatna traka: dodano «Naslov ▾», «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 0→1534) [snimka](snimke/E0050-poslije.png)
- **Teorijski okvir** _(naslov, editor-66)_ → U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», «Autor C (2017)», «Jezični razvoj u školi» i još 9. U alatna traka: dodano «Naslov ▾», «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 2161→2242) [snimka](snimke/E0053-poslije.png)
- **Rječnik i fonološka svjesnost** _(naslov, editor-67)_ → U desni panel: dodano «2. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 9; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 1. U alatna traka: dodano «Naslov ▾», «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…», «označeno: 32 riječi». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h3). Pomiče prikaz (scroll glavno: 2161→2287) [snimka](snimke/E0055-poslije.png)
- **Analiza** _(naslov, editor-68)_ → Otvara se izbornik/skočni prozor sa stavkama: «skica», «u radu», «gotovo», «+ cilj riječi» i još 16. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=empirija) [snimka](snimke/E0057-poslije.png)
- **Struktura** _(naslov, editor-70)_ → bez vidljive promjene [snimka](snimke/S100-puna.jpg)
- **Prije predaje** _(naslov, editor-78)_ → vidljivo tek nakon klika «ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 označavate s» (E0039): U lijevi panel: dodano «Službene tehničke provjere», «provjereno 28. 06. 2026.», «Promijeni profil», «Fakultet traži, provjerava Ductura» i… [snimka](snimke/E0039-poslije.png)
- **Naslov** _(gumb, editor-84)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Tekst u listu se mijenja (-949 znakova); uklonjeno «Čitanje naglas u razredu često se opisuje kao jednostavna i…», «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…», «Više autora tvrdi da redovito zajedničko čitanje proširuje …», «Kurikulum predviđa čitanje naglas kao redovitu aktivnost u …» i još 1 [snimka](snimke/E0044-poslije.png)
- **Kopiraj** _(gumb, editor-105)_ → Obavijest: «Sadržaj rada je kopiran.» [snimka](snimke/E0043-poslije.png)
- **Samo naslovi i svrhe poglavlja** _(title, editor-153)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Tekst u listu se mijenja (-949 znakova); uklonjeno «Čitanje naglas u razredu često se opisuje kao jednostavna i…», «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…», «Više autora tvrdi da redovito zajedničko čitanje proširuje …», «Kurikulum predviđa čitanje naglas kao redovitu aktivnost u …» i još 1 [snimka](snimke/E0044-poslije.png)
- **Samo naslovi** _(aria-label, editor-154)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Tekst u listu se mijenja (-949 znakova); uklonjeno «Čitanje naglas u razredu često se opisuje kao jednostavna i…», «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…», «Više autora tvrdi da redovito zajedničko čitanje proširuje …», «Kurikulum predviđa čitanje naglas kao redovitu aktivnost u …» i još 1 [snimka](snimke/E0044-poslije.png)
- **Kopiraj sadržaj rada** _(aria-label, editor-155)_ → Obavijest: «Sadržaj rada je kopiran.» [snimka](snimke/E0043-poslije.png)
- **Jedna rečenica: što rad tvrdi ili pita?** _(title, editor-156)_ → Element je onemogućen (disabled) u ovom stanju.
- **Sklopi ili rasklopi** _(aria-label, editor-157, približno)_ → U lijevi panel: dodano «▸»; uklonjeno «▾», «2.1.», «Rječnik i fonološka svjesnost», «2 za popraviti» i još 1. Element nestaje nakon klika. Pomiče prikaz (scroll lijevo: 85→77) [snimka](snimke/E0052-poslije.png)
- **Sažetak na hrvatskom** _(placeholder, editor-173)_ → vidljivo tek nakon klika «FPZG · doktorski studij Politologija · doktorski rad Pravila potvrđena» (E0934): U lijevi panel: dodano «FPZG · doktorski studij Politologija · doktorski rad», «7 za riješiti · 5 označavate sami · 4 u redu», «Pravila pot… [snimka](snimke/E0934-poslije.jpg)
- **Obriši** _(gumb, editor-184)_ → U lijevi panel: dodano «Odloženo (0)», «Označite tekst i odaberite „Odloži” u izborniku Više.»; uklonjeno «Odloženo (1)», «Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…», «iz: Uvod», «vrati» i još 1. Element nestaje nakon klika. Pomiče prikaz (scroll lijevo: 326→320) [snimka](snimke/E0392-poslije.png)
- **vrati** _(gumb, editor-191)_ → U lijevi panel: dodano «Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…», «Odloženo (0)», «Označite tekst i odaberite „Odloži” u izborniku Više.»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima», «Odloženo (1)», «Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…», «iz: Uvod» i još 2. U alatna traka: dodano «Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…», «Sprema se…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+81 znakova): dodano «Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima». Element nestaje nakon klika [snimka](snimke/E0389-poslije.png)
- **Sadržaj** _(naslov, editor-223)_ → Obavijest: «Sadržaj rada je kopiran.» [snimka](snimke/E0043-poslije.png)
- **U redu** _(gumb, editor-329)_ → U lijevi panel: dodano «✓», «Tablice i slike imaju naslov i izvor», «U radu nema prikaza.» [snimka](snimke/E0261-poslije.png)
- **Traži naslov** _(placeholder, editor-340)_ → vidljivo u stanju S00 (samo prikaz, nije klikabilno) [snimka](snimke/S00-puna.png)
- **Traži naslov u strukturi** _(aria-label, editor-341)_ → vidljivo u stanju S00 (samo prikaz, nije klikabilno) [snimka](snimke/S00-puna.png)
- **Skoči na sljedeće** _(title, editor-342)_ → U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», «Autor C (2017)», «Jezični razvoj u školi» i još 9. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=p). Pomiče prikaz (scroll glavno: 0→1625) [snimka](snimke/E0046-poslije.png)
- **Predloži raspodjelu opsega** _(gumb, editor-346)_ → U lijevi panel: dodano «2 za popraviti · nedostaje 1», «2 za popraviti · nedostaje 1», «nedostaje 1», «1 za popraviti · nedostaje 1» i još 6; uklonjeno «2 za popraviti», «2 za popraviti», «1 za popraviti», «73 riječi · skica» i još 3. Obavijest: «Ciljevi su raspodijeljeni na oko 2 250 riječi.» [snimka](snimke/E0425-poslije.png)
- **Ravnoteža poglavlja** _(naslov, editor-350)_ → vidljivo tek nakon klika «Napredak ▸» (E0064): U lijevi panel: dodano «▾», «Opseg», «140 / 2 000 do 2 500», «Stranice» i još 17; uklonjeno «▸». U alatna traka: dodano «Spremljeno na ovom… [snimka](snimke/E0064-poslije.png)
- **Sklopi ili rasklopi potpoglavlja** _(aria-label, editor-371)_ → U lijevi panel: dodano «▸»; uklonjeno «▾», «2.1.», «Rječnik i fonološka svjesnost», «2 za popraviti» i još 1. Element nestaje nakon klika. Pomiče prikaz (scroll lijevo: 85→77) [snimka](snimke/E0052-poslije.png)
- **Radnje nad potpoglavljem** _(aria-label, editor-372)_ → vidljivo tek nakon klika «2. Teorijski okvir skica · 1 potpoglavlje 2 za popraviti ›» (E0752): U lijevi panel: dodano «‹ Sva poglavlja», «u radu», «gotovo», «+ cilj riječi» i još 30; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do … [snimka](snimke/E0752-poslije.jpg)
- **Više radnji ⋯** _(gumb, editor-376)_ → Otvara se izbornik/skočni prozor sa stavkama: «Dodaj podnaslov», «Preimenuj», «Spusti razinu (podnaslov)», «Svrha poglavlja» i još 4 (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0800-poslije.jpg)
- **‹ Sva poglavlja** _(gumb, editor-377)_ → vidljivo tek nakon klika «1. Uvod skica 2 za popraviti ›» (E0748): U lijevi panel: dodano «‹ Sva poglavlja», «u radu», «gotovo», «+ cilj riječi» i još 28; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do … [snimka](snimke/E0748-poslije.jpg)
- **+ Dodaj podnaslov** _(gumb, editor-378)_ → vidljivo tek nakon klika «1. Uvod skica 2 za popraviti ›» (E0748): U lijevi panel: dodano «‹ Sva poglavlja», «u radu», «gotovo», «+ cilj riječi» i još 28; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do … [snimka](snimke/E0748-poslije.jpg)
- **Prilagodi panel** _(gumb, editor-379)_ → Otvara se dijalog «Prilagodi panel»; polja: «Broj riječi», «Traka napretka», «Točka stanja», «Napomene „za popraviti”» i još 2; gumbi: «Popis Sva poglavlja i potpoglavlja u jednom popisu; opcije …», «Kartice Struktura, Prikazi, Odloženo i Napredak kao kartice…», «Dvije razine Prvo samo poglavlja; klik otvara poglavlje s o…», «Isti raspored» i još 15. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0038-poslije.png)
- **Fusnote** _(naslov, editor-381)_ → U lijevi panel: dodano «▾», «Rad još nema tablica ni slika.», «FUSNOTE», «Još nema fusnota.»; uklonjeno «▸». Element nestaje nakon klika [snimka](snimke/E0061-poslije.png)
- **Tablice i slike** _(naslov, editor-383)_ → vidljivo tek nakon klika «Prikazi» (E0751): U lijevi panel: dodano «TABLICE I SLIKE», «Rad još nema tablica ni slika.», «FUSNOTE», «Još nema fusnota.»; uklonjeno «SLJEDEĆI KORAK», «Me… [snimka](snimke/E0751-poslije.jpg)
- **Odloženo** _(naslov, editor-384)_ → U lijevi panel: dodano «▾», «Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…», «iz: Uvod», «vrati» i još 1; uklonjeno «▸». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika [snimka](snimke/E0062-poslije.png)
- **Napredak** _(naslov, editor-385)_ → U lijevi panel: dodano «NAPREDAK», «Opseg», «140 / 2 000 do 2 500», «Stranice» i još 19; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Što još (4)», «ZAHTJEVI RADA» i još 57. Mijenja se odabir u padajućem popisu (blockStyle=p). Stanje elementa: aria-selected false → true (element zaklonjen: #dlg; kliknuto programski) [snimka](snimke/E0759-poslije.jpg)
- **Potpoglavlja** _(naslov, editor-386)_ → U lijevi panel: dodano «▸»; uklonjeno «▾», «2.1.», «Rječnik i fonološka svjesnost», «2 za popraviti» i još 1. Element nestaje nakon klika. Pomiče prikaz (scroll lijevo: 85→77) [snimka](snimke/E0052-poslije.png)
- **Popravi** _(gumb, editor-388)_ → U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (1)», «OSTALI IZVORI (4)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 17. U alatna traka: dodano «Naslov ▾», «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h2). Pomiče prikaz (scroll glavno: 0→1534) [snimka](snimke/E0050-poslije.png)
- **Promijeni profil** _(gumb, editor-409)_ → Otvara se dijalog «Fakultet i profil»; polja: «Traži fakultet»; gumbi: «Prirodoslovno-matematički fakultet», «Arhitektonski fakultet», «Fakultet elektrotehnike i računarstva», «Fakultet kemijskog inženjerstva i tehnologije» i još 46 [snimka](snimke/E0256-poslije.png)

### Glavni dio (list) (17)

- **Literatura** _(gumb, editor-71)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2968) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0073-poslije.png)
- **Spoji** _(gumb, editor-101)_ → Otvara se izbornik/skočni prozor sa stavkama: «Spoji s ćelijom desno», «Spoji s ćelijom ispod», «Razdvoji». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Tekst u listu se mijenja (+2 znakova): dodano «1». Pomiče prikaz (scroll glavno: 1000→2094) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0637-poslije.png)
- **Pogled nastavnika** _(naslov, editor-109)_ → vidljivo tek nakon klika «Kako vidi nastavnik» (E0003): U lijevi panel: uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Što još (4)». U desni panel: d… [snimka](snimke/E0003-poslije.png)
- **Summary in English** _(placeholder, editor-175)_ → vidljivo u stanju S00 (samo prikaz, nije klikabilno) [snimka](snimke/S00-puna.png)
- **Nastavi pisati** _(gumb, editor-181)_ → vidljivo tek nakon klika «≡» (E0044): U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Tekst u listu se mijenja (-949 znako… [snimka](snimke/E0044-poslije.png)
- **Prikaži cijeli rad** _(gumb, editor-182)_ → Tekst u listu se mijenja (+611 znakova): dodano «Čitanje naglas i razvoj rječnika u prvim razredima», «Teorijski okvir», «Rječnik i fonološka svjesnost», «Više autora tvrdi da redovito zajedničko čitanje proširuje …» i još 4. Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 2201→456) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E1204-poslije.jpg)
- **Dodaj** _(gumb, editor-197)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→424) [snimka](snimke/E0078-poslije.png)
- **Popis tablica** _(naslov, editor-224)_ → vidljivo tek nakon klika «Tablica s brojem i izvorom» (E0143): Zatvara se izbornik. U lijevi panel: dodano «5 za riješiti · 2 označavate sami · 0 u redu», «Tablica ili slika 1 ›», «Prikazi i fusnote (1)… [snimka](snimke/E0143-poslije.png)
- **Popis slika** _(naslov, editor-225)_ → vidljivo tek nakon klika «Slika s brojem, naslovom i izvorom» (E0147): Zatvara se izbornik. U lijevi panel: dodano «5 za riješiti · 2 označavate sami · 0 u redu», «Tablica ili slika 1 ›», «Prikazi i fusnote (1)… [snimka](snimke/E0147-poslije.png)
- **Sažetak** _(naslov, editor-234)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Obavijest: «Najprije napišite sažetak na hrvatskom.». Pomiče prikaz (scroll glavno: 2161→3471) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0076-poslije.png)
- **Sažetak na hrvatskom, 150 do 300 riječi** _(placeholder, editor-293)_ → vidljivo u stanju S00 (samo prikaz, nije klikabilno) [snimka](snimke/S00-puna.png)
- **3 do 5 riječi, odvojene zarezom** _(placeholder, editor-294)_ → vidljivo u stanju S00 (samo prikaz, nije klikabilno) [snimka](snimke/S00-puna.png)
- **comma separated** _(placeholder, editor-295)_ → vidljivo u stanju S00 (samo prikaz, nije klikabilno) [snimka](snimke/S00-puna.png)
- **Keywords** _(label, editor-317)_ → vidljivo u stanju S00 (samo prikaz, nije klikabilno) [snimka](snimke/S00-puna.png)
- **Podaci za naslovnicu** _(gumb, editor-337)_ → Otvara se dijalog «Podaci za naslovnicu»; polja: «Student», «Ime i prezime», «npr. izv. prof. dr. sc. Ime Prezime», «Studij» i još 5; gumbi: «Gotovo». U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→592) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0067-poslije.png)
- **U Wordu na položenoj stranici** _(title, editor-396)_ → Tekst u listu se mijenja (+27 znakova): dodano «Tablica 1.položena stranica u Wordu», «1»; uklonjeno «Tablica 1.». Stanje elementa: aria-pressed false → true. Pomiče prikaz (scroll glavno: 977→2141) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0641-poslije.png)
- **Boja ▾** _(gumb, editor-398, približno)_ → Otvara se izbornik/skočni prozor sa stavkama: «Boja #fba7a7», «Boja #fbcea7», «Boja #fbeaa7», «Boja #d1fba7» i još 49. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Tekst u listu se mijenja (+2 znakova): dodano «1». Pomiče prikaz (scroll glavno: 1113→2145) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0631-poslije.png)

### Desni panel (97)

- **Komentar (Ctrl+Enter objavi, Esc odustani)** _(placeholder, editor-25)_ → vidljivo tek nakon klika «Komentar» (E0190): Zatvara se izbornik. U desni panel: dodano «čeka doradu», «runda 1 · rok 24. 11. 2026.», «Stanje rada ›», «Riješi redom (2)» i još 23; uklo… [snimka](snimke/E0190-poslije.png)
- **Odgovor** _(placeholder, editor-27)_ → U desni panel: dodano «Pošalji», «Odustani»; uklonjeno «Odgovori», «Označi riješeno», «Trebam pojašnjenje», «Ne slažem se». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 1608→2047). Fokus prelazi na polje textarea#rpText[Odgovor] [snimka](snimke/E0305-poslije.png)
- **Citiraj** _(gumb, editor-33)_ → U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječi · još 0 dana». U alatna traka: dodano «1», «4», «108 / 2000 do 2500 riječi · ≈ 1 str.», «1 za provjeru»; uklonjeno «2», «5», «140 / 2000 do 2500 riječi · ≈ 1 str.», «2 za provjeru» i još 1. Tekst u listu se mijenja (-194 znakova): dodano «(Autor C, 2017)»; uklonjeno «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…» [snimka](snimke/E0101-poslije.png)
- **Ukloni** _(gumb, editor-34)_ → Obavijest: «Izvor je citiran 1×. Kliknite Ukloni još jednom za potvrdu.» [snimka](snimke/E0495-poslije.png)
- **Uvezi** _(gumb, editor-37)_ → U desni panel: dodano «Uvoz literature», «Zalijepite BibTeX ili RIS zapis (izvoz iz Zotera, Mendeleya…», «Ili odaberite datoteku .bib / .ris», «Uvezi» i još 58; uklonjeno «Ovo poglavlje», «Cijeli rad», «U OVOM POGLAVLJU (1)», «1×» i još 2. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0093-poslije.png)
- **Pokaži** _(gumb, editor-38)_ → U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITIRANO (3)», «Autor C (2017)», «Jezični razvoj u školi» i još 9. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=p). Pomiče prikaz (scroll glavno: 0→1625) [snimka](snimke/E0098-poslije.png)
- **Poveži s izvorom** _(gumb, editor-39)_ → U lijevi panel: dodano «Što još (3)», «3 za riješiti · 2 označavate sami · 2 u redu», «137 / 2 000 riječi · još 0 dana»; uklonjeno «Što još (4)», «4 za riješiti · 2 označavate sami · 1 u redu», «Navod bez izvora 1 ›», «140 / 2 000 riječi · još 0 dana». U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (3)», «OSTALI IZVORI (2)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 9. U alatna traka: dodano «4», «Navod ▾», «137 / 2000 do 2500 riječi · ≈ 1 str.»; uklonjeno «1», «5», «140 / 2000 do 2500 riječi · ≈ 1 str.». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Navod je povezan s izvorom.». Mijenja se odabir u padajućem popisu (blockStyle=p). Element nestaje nakon klika [snimka](snimke/E0099-poslije.png)
- **Dodaj izvor** _(gumb, editor-40)_ → vidljivo tek nakon klika «Ukloni» (E0568): U desni panel: dodano «Dodaj izvor», «NIJE CITIRANO (1)»; uklonjeno «Poveži s izvorom», «NIJE CITIRANO (2)», «Autor B (2021)», «Naslov član… [snimka](snimke/E0568-poslije.png)
- **+ Izvor** _(gumb, editor-41)_ → Otvara se dijalog «Brzi izvor»; polja: «DOI, ISBN ili naslov», «Vrsta», «Autor u navodu», «Autori u literaturi» i još 4; gumbi: «Dohvati podatke», «Skeniraj crtični kod», «Odustani», «Samo u Literaturu» i još 1. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=knjiga) [snimka](snimke/E0091-poslije.png)
- **Što sam promijenio/la** _(gumb, editor-44)_ → Otvara se dijalog «Promjene od runde 1»; gumbi: «Zatvori». U desni panel: uklonjeno «Povijest rundi», «Ispis za konzultacije», «Što sam promijenio/la», «Dnevnik». Pomiče prikaz (scroll glavno: 2037→2047) [snimka](snimke/E1114-poslije.jpg)
- **Dnevnik** _(gumb, editor-45)_ → Otvara se dijalog «Dnevnik dorade»; gumbi: «Zatvori». U desni panel: uklonjeno «Povijest rundi», «Ispis za konzultacije», «Što sam promijenio/la», «Dnevnik». Pomiče prikaz (scroll glavno: 2037→2047) [snimka](snimke/E1118-poslije.jpg)
- **Prihvati** _(gumb, editor-48)_ → U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 1 otvoren komentar, pr…», «Komentar 1 ›», «1 za popraviti», «139 / 2 000 riječi · još 0 dana»; uklonjeno «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Komentar 2 ›», «2 za popraviti», «140 / 2 000 riječi · još 0 dana». U desni panel: dodano «Komentari1», «Riješi redom (1)», «riješeno», «opisuje se kao» i još 2; uklonjeno «Komentari2», «Riješi redom (2)», «često se opisuje kao», «Prihvati» i još 5. U alatna traka: dodano «1», «4», «139 / 2000 do 2500 riječi · ≈ 1 str.»; uklonjeno «2», «5», «140 / 2000 do 2500 riječi · ≈ 1 str.». Tekst u listu se mijenja (-6 znakova): dodano «Čitanje naglas u razredu opisuje se kao jednostavna i jefti…»; uklonjeno «Čitanje naglas u razredu često se opisuje kao jednostavna i…». Obavijest: «Prijedlog je unesen u tekst.». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 1608→2047, desno: 43→4) [snimka](snimke/E0298-poslije.png)
- **Odbij** _(gumb, editor-49)_ → U desni panel: dodano «Prijedlog je odbijen.»; uklonjeno «Prihvati», «Odbij». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 1608→2047, desno: 43→36) [snimka](snimke/E0301-poslije.png)
- **Odgovori** _(gumb, editor-50)_ → U desni panel: dodano «Pošalji», «Odustani»; uklonjeno «Odgovori», «Označi riješeno», «Trebam pojašnjenje», «Ne slažem se». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 1608→2047). Fokus prelazi na polje textarea#rpText[Odgovor] [snimka](snimke/E0305-poslije.png)
- **Predaj rad** _(gumb, editor-52)_ → Otvara se dijalog «Prije predaje»; gumbi: «Odustani», «Dalje». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0473-poslije.png)
- **Vrati početni primjer** _(gumb, editor-54)_ → vidljivo tek nakon klika «PROTOTIP» (E0484): U desni panel: dodano «Sve se čuva samo u ovom pregledniku. Učitavanje primjera br…», «Učitaj izmišljeni primjer rada», «Novi prazan rad», … [snimka](snimke/E0484-poslije.png)
- **Uvoz literature** _(naslov, editor-72)_ → vidljivo tek nakon klika «Uvezi» (E0093): U desni panel: dodano «Uvoz literature», «Zalijepite BibTeX ili RIS zapis (izvoz iz Zotera, Mendeleya…», «Ili odaberite datoteku .bib / .ri… [snimka](snimke/E0093-poslije.png)
- **Novi komentar** _(naslov, editor-74)_ → vidljivo tek nakon klika «Komentar» (E0190): Zatvara se izbornik. U desni panel: dodano «čeka doradu», «runda 1 · rok 24. 11. 2026.», «Stanje rada ›», «Riješi redom (2)» i još 23; uklo… [snimka](snimke/E0190-poslije.png)
- **Autor u navodu (npr. Kovač ili Kovač i Horvat)** _(label, editor-81)_ → vidljivo tek nakon klika «Uredi» (E0490): U desni panel: dodano «Uredi izvor», «Vrsta», «članak», «poglavlje» i još 67; uklonjeno «Ovo poglavlje», «Cijeli rad», «U OVOM POGLAVLJU (1… [snimka](snimke/E0490-poslije.png)
- **Autor u popisu (npr. Kovač, Ana)** _(label, editor-82)_ → vidljivo tek nakon klika «Uredi» (E0490): U desni panel: dodano «Uredi izvor», «Vrsta», «članak», «poglavlje» i još 67; uklonjeno «Ovo poglavlje», «Cijeli rad», «U OVOM POGLAVLJU (1… [snimka](snimke/E0490-poslije.png)
- **Nakladnik ili časopis (npr. Zagreb: Nakladnik)** _(label, editor-85)_ → vidljivo tek nakon klika «Uredi» (E0490): U desni panel: dodano «Uredi izvor», «Vrsta», «članak», «poglavlje» i još 67; uklonjeno «Ovo poglavlje», «Cijeli rad», «U OVOM POGLAVLJU (1… [snimka](snimke/E0490-poslije.png)
- **Ili odaberite datoteku .bib / .ris** _(label, editor-86)_ → vidljivo tek nakon klika «Uvezi» (E0093): U desni panel: dodano «Uvoz literature», «Zalijepite BibTeX ili RIS zapis (izvoz iz Zotera, Mendeleya…», «Ili odaberite datoteku .bib / .ri… [snimka](snimke/E0093-poslije.png)
- **Nisam koristio/la alate umjetne inteligencije** _(label, editor-93)_ → vidljivo tek nakon klika «IZJAVE, UVOZ I POVIJEST» (E0465): U desni panel: dodano «Uvoz postojećeg teksta», «Tekst napisan prije Ducture dobiva oznaku uvezeno i Vašu iz…», «Uvezi», «Izjava o korišten… [snimka](snimke/E0465-poslije.png)
- **zalijepite ključ** _(placeholder, editor-98)_ → vidljivo tek nakon klika «Promijeni» (E0432): U desni panel: dodano «Zatvori», «Fakultet ima svoj ugovor s pružateljem. Vas ne košta ništa.…», «Osigurava fakultet, bez troška za Vas», «… [snimka](snimke/E0432-poslije.png)
- **Prijavi se** _(gumb, editor-103)_ → vidljivo tek nakon klika «Promijeni» (E0432): U desni panel: dodano «Zatvori», «Fakultet ima svoj ugovor s pružateljem. Vas ne košta ništa.…», «Osigurava fakultet, bez troška za Vas», «… [snimka](snimke/E0432-poslije.png)
- **‹ Svrhe** _(gumb, editor-104)_ → vidljivo tek nakon klika «Lektura pravopis i gramatika Vašeg teksta, izmjene su označene» (E0437): U desni panel: dodano «‹ Svrhe», «Vaš tekst (označeni tekst ili odlomak s kursorom)», «Može i ovako», «Samo pravopis i interpunkcija» i još… [snimka](snimke/E0437-poslije.png)
- **Pošalji pomoćniku** _(gumb, editor-106)_ → vidljivo tek nakon klika «Lektura pravopis i gramatika Vašeg teksta, izmjene su označene» (E0437): U desni panel: dodano «‹ Svrhe», «Vaš tekst (označeni tekst ili odlomak s kursorom)», «Može i ovako», «Samo pravopis i interpunkcija» i još… [snimka](snimke/E0437-poslije.png)
- **Vlastiti ključ** _(naslov, editor-107)_ → vidljivo tek nakon klika «Promijeni» (E0432): U desni panel: dodano «Zatvori», «Fakultet ima svoj ugovor s pružateljem. Vas ne košta ništa.…», «Osigurava fakultet, bez troška za Vas», «… [snimka](snimke/E0432-poslije.png)
- **Prijava pretplatom** _(naslov, editor-108)_ → vidljivo tek nakon klika «Promijeni» (E0432): U desni panel: dodano «Zatvori», «Fakultet ima svoj ugovor s pružateljem. Vas ne košta ništa.…», «Osigurava fakultet, bez troška za Vas», «… [snimka](snimke/E0432-poslije.png)
- **Pružatelj (popis dopušta fakultet)** _(label, editor-111)_ → vidljivo tek nakon klika «Promijeni» (E0432): U desni panel: dodano «Zatvori», «Fakultet ima svoj ugovor s pružateljem. Vas ne košta ništa.…», «Osigurava fakultet, bez troška za Vas», «… [snimka](snimke/E0432-poslije.png)
- **API ključ** _(label, editor-112)_ → vidljivo tek nakon klika «Promijeni» (E0432): U desni panel: dodano «Zatvori», «Fakultet ima svoj ugovor s pružateljem. Vas ne košta ništa.…», «Osigurava fakultet, bez troška za Vas», «… [snimka](snimke/E0432-poslije.png)
- **Na koji jezik** _(label, editor-114)_ → vidljivo tek nakon klika «Prijevod prijevod ulomka izvora ili Vašeg sažetka» (E0440): U desni panel: dodano «‹ Svrhe», «Tekst za prijevod (označeni tekst ili odlomak s kursorom)», «Na koji jezik», «engleski» i još 4; uklonjen… [snimka](snimke/E0440-poslije.png)
- **+ Opći komentar** _(gumb, editor-128)_ → Otvara se dijalog «Opći komentar»; polja: «Uz cijeli rad»; gumbi: «Odustani», «Objavi». Fokus prelazi na polje textarea#askV [snimka](snimke/E0969-poslije.jpg)
- **+ Privatna bilješka** _(gumb, editor-129)_ → Obavijest: «Najprije označite tekst u radu, unutar jednog odlomka.» [snimka](snimke/E0970-poslije.jpg)
- **Povijest rundi** _(gumb, editor-130)_ → Otvara se dijalog «Povijest rundi»; gumbi: «! #1 Dodajte uz ovu tvrdnju stranicu u navodu i razradite j…», «! #2 Kraće i izravnije. otvoreno», «Dnevnik», «Zatvori». U desni panel: uklonjeno «Povijest rundi», «Ispis za konzultacije», «Što sam promijenio/la», «Dnevnik» [snimka](snimke/E1106-poslije.jpg)
- **Ispis za konzultacije** _(gumb, editor-131)_ → Otvara se dijalog «Ispis za konzultacije»; gumbi: «Kopiraj», «Ispiši», «Zatvori». U desni panel: uklonjeno «Povijest rundi», «Ispis za konzultacije», «Što sam promijenio/la», «Dnevnik». Pomiče prikaz (scroll glavno: 2027→2047) [snimka](snimke/E1110-poslije.jpg)
- **Stanje rada ›** _(gumb, editor-133)_ → U desni panel: dodano «Stanje rada», «Rad je kod Vas: dorada», «rok 24. 11. 2026. (prije 6 dana) · 2 obvezna komentara otvo…», «Sljedeća etapa: Prvo poglavlje» i još 27; uklonjeno «čeka doradu», «runda 1 · rok 24. 11. 2026.», «Stanje rada ›», «Riješi redom (2)» i još 30. Element nestaje nakon klika [snimka](snimke/E0284-poslije.png)
- **+ Isto i ovdje (označeni tekst)** _(gumb, editor-135)_ → bez vidljive promjene [snimka](snimke/S105-puna.jpg)
- **Trebam pojašnjenje** _(gumb, editor-138)_ → U desni panel: dodano «Pošalji», «Odustani»; uklonjeno «Odgovori», «Označi riješeno», «Trebam pojašnjenje», «Ne slažem se». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 1608→2045). Fokus prelazi na polje textarea#rpText[Odgovor] [snimka](snimke/E0312-poslije.png)
- **Ne slažem se** _(gumb, editor-139)_ → U desni panel: dodano «Pošalji», «Odustani»; uklonjeno «Odgovori», «Označi riješeno», «Trebam pojašnjenje», «Ne slažem se». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Pomiče prikaz (scroll glavno: 1702→2047). Fokus prelazi na polje textarea#rpText[Odgovor] [snimka](snimke/E0315-poslije.png)
- **Sljedeće mjesto u tekstu** _(title, editor-167)_ → vidljivo tek nakon klika «Pojmovnik pojmovi i kratice rada» (E0445): U desni panel: dodano «‹ Pregled», «Pojam definirate jednom. Ductura pazi da ga koristite tek n…», «rječnik», «Broj riječi koje dijete razu… [snimka](snimke/E0445-poslije.png)
- **Ukloni iz pojmovnika** _(title, editor-168)_ → vidljivo tek nakon klika «Pojmovnik pojmovi i kratice rada» (E0445): U desni panel: dodano «‹ Pregled», «Pojam definirate jednom. Ductura pazi da ga koristite tek n…», «rječnik», «Broj riječi koje dijete razu… [snimka](snimke/E0445-poslije.png)
- **Dodaj u pojmovnik** _(title, editor-169)_ → vidljivo tek nakon klika «Pojmovnik pojmovi i kratice rada» (E0445): U desni panel: dodano «‹ Pregled», «Pojam definirate jednom. Ductura pazi da ga koristite tek n…», «rječnik», «Broj riječi koje dijete razu… [snimka](snimke/E0445-poslije.png)
- **Povucite u tekst ili odaberite Umetni** _(title, editor-170)_ → vidljivo tek nakon klika «1 bilješka ▾» (E0510): U desni panel: dodano «1 bilješka ▴», «PDF nije priložen. Kad priložite PDF izvora, ovdje se prika…», «str. 14», «Zajedničko čitanje u pred… [snimka](snimke/E0510-poslije.png)
- **Npr. ChatGPT, DeepL. Prazno ako niste koristili nijedan.** _(placeholder, editor-177)_ → vidljivo tek nakon klika «IZJAVE, UVOZ I POVIJEST» (E0465): U desni panel: dodano «Uvoz postojećeg teksta», «Tekst napisan prije Ducture dobiva oznaku uvezeno i Vašu iz…», «Uvezi», «Izjava o korišten… [snimka](snimke/E0465-poslije.png)
- **Gdje se koristi ›** _(gumb, editor-196)_ → vidljivo tek nakon klika «Pojmovnik pojmovi i kratice rada» (E0445): U desni panel: dodano «‹ Pregled», «Pojam definirate jednom. Ductura pazi da ga koristite tek n…», «rječnik», «Broj riječi koje dijete razu… [snimka](snimke/E0445-poslije.png)
- **+ Novi pojam** _(gumb, editor-198)_ → vidljivo tek nakon klika «Pojmovnik pojmovi i kratice rada» (E0445): U desni panel: dodano «‹ Pregled», «Pojam definirate jednom. Ductura pazi da ga koristite tek n…», «rječnik», «Broj riječi koje dijete razu… [snimka](snimke/E0445-poslije.png)
- **Kopiraj navod** _(gumb, editor-199)_ → Obavijest: «Navod je kopiran.» [snimka](snimke/E0506-poslije.png)
- **Samo navod** _(gumb, editor-201)_ → vidljivo tek nakon klika «1 bilješka ▾» (E0510): U desni panel: dodano «1 bilješka ▴», «PDF nije priložen. Kad priložite PDF izvora, ovdje se prika…», «str. 14», «Zajedničko čitanje u pred… [snimka](snimke/E0510-poslije.png)
- **+ Bilješka iz čitanja** _(gumb, editor-202)_ → vidljivo tek nakon klika «Uredi» (E0490): U desni panel: dodano «Uredi izvor», «Vrsta», «članak», «poglavlje» i još 67; uklonjeno «Ovo poglavlje», «Cijeli rad», «U OVOM POGLAVLJU (1… [snimka](snimke/E0490-poslije.png)
- **Odobri** _(gumb, editor-205, približno)_ → vidljivo tek nakon klika «Promijeni» (E0432): U desni panel: dodano «Zatvori», «Fakultet ima svoj ugovor s pružateljem. Vas ne košta ništa.…», «Osigurava fakultet, bez troška za Vas», «… [snimka](snimke/E0432-poslije.png)
- **Složi iz rada** _(gumb, editor-210)_ → vidljivo tek nakon klika «KONZULTACIJE» (E0454): U desni panel: dodano «Termini», «Nema dogovorenih termina.», «Zatraži konzultacije», «Zapisnik (vide ga student i mentor)» i još 10. Oblik… [snimka](snimke/E0454-poslije.png)
- **Izvezi ▾** _(gumb, editor-211)_ → Otvara se izbornik/skočni prozor sa stavkama: «Pregled ispisa A4 po FPZG-u», «Kopiraj tekst rada», «LaTeX (.tex) za odsjeke koji ga traže». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0477-poslije.png)
- **Učitaj izmišljeni primjer rada** _(gumb, editor-212)_ → vidljivo tek nakon klika «PROTOTIP» (E0484): U desni panel: dodano «Sve se čuva samo u ovom pregledniku. Učitavanje primjera br…», «Učitaj izmišljeni primjer rada», «Novi prazan rad», … [snimka](snimke/E0484-poslije.png)
- **Novi prazan rad** _(gumb, editor-213)_ → vidljivo tek nakon klika «PROTOTIP» (E0484): U desni panel: dodano «Sve se čuva samo u ovom pregledniku. Učitavanje primjera br…», «Učitaj izmišljeni primjer rada», «Novi prazan rad», … [snimka](snimke/E0484-poslije.png)
- **Upiši** _(gumb, editor-218, približno)_ → vidljivo tek nakon klika «Stil odlomka» (E0007): [Naslov rada] U lijevi panel: dodano «Za provjeru 1 ›», «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…», «1 za popraviti», «… [snimka](snimke/E0007-poslije-h1.png)
- **Uvoz postojećeg teksta** _(naslov, editor-228)_ → vidljivo tek nakon klika «IZJAVE, UVOZ I POVIJEST» (E0465): U desni panel: dodano «Uvoz postojećeg teksta», «Tekst napisan prije Ducture dobiva oznaku uvezeno i Vašu iz…», «Uvezi», «Izjava o korišten… [snimka](snimke/E0465-poslije.png)
- **Predajni paket** _(gumb, editor-229)_ → vidljivo tek nakon klika «IZJAVE, UVOZ I POVIJEST» (E0465): U desni panel: dodano «Uvoz postojećeg teksta», «Tekst napisan prije Ducture dobiva oznaku uvezeno i Vašu iz…», «Uvezi», «Izjava o korišten… [snimka](snimke/E0465-poslije.png)
- **Summary** _(naslov, editor-235)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→1890) [snimka](snimke/E0461-poslije.png)
- **Pojam** _(label, editor-237)_ → vidljivo tek nakon klika «Uz tekst Bez kartica. Panel prati poglavlje u kojem pišete; ostalo se » (E0441): U desni panel: dodano «Uz tekst», «Kursor nije u poglavlju», «Dorada do 24. 11. 2026.», «›» i još 25; uklonjeno «Komentari2», «Mentor», «+ … [snimka](snimke/E0441-poslije.png)
- **Alati koje ste koristili izvan Ducture** _(label, editor-240)_ → vidljivo tek nakon klika «IZJAVE, UVOZ I POVIJEST» (E0465): U desni panel: dodano «Uvoz postojećeg teksta», «Tekst napisan prije Ducture dobiva oznaku uvezeno i Vašu iz…», «Uvezi», «Izjava o korišten… [snimka](snimke/E0465-poslije.png)
- **Bočni panel** _(aria-label, editor-256)_ → vidljivo u stanju S00 (samo prikaz, nije klikabilno) [snimka](snimke/S00-puna.png)
- **Poglavlje** _(izbornik, editor-288)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0095-poslije.png)
- **cijeli rad** _(izbornik, editor-290)_ → U desni panel: uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.». U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0094-poslije.png)
- **ovo poglavlje** _(izbornik, editor-291)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0095-poslije.png)
- **+ Zapis s konzultacija** _(gumb, editor-303)_ → vidljivo tek nakon klika «KONZULTACIJE» (E0454): U desni panel: dodano «Termini», «Nema dogovorenih termina.», «Zatraži konzultacije», «Zapisnik (vide ga student i mentor)» i još 10. Oblik… [snimka](snimke/E0454-poslije.png)
- **Termin obrane** _(gumb, editor-305, približno)_ → vidljivo tek nakon klika «NAKON PREDAJE I OBRANA» (E0480): U desni panel: dodano «predano referadi», «kod povjerenstva», «zakazan termin obrane», «obranjeno» i još 4. Oblikovanje/oznake u listu se m… [snimka](snimke/E0480-poslije.png)
- **Kostur za obranu** _(gumb, editor-307)_ → vidljivo tek nakon klika «NAKON PREDAJE I OBRANA» (E0480): U desni panel: dodano «predano referadi», «kod povjerenstva», «zakazan termin obrane», «obranjeno» i još 4. Oblikovanje/oznake u listu se m… [snimka](snimke/E0480-poslije.png)
- **Povuci** _(gumb, editor-308)_ → vidljivo tek nakon klika «Odobravam predaju» (E0923): U desni panel: dodano «OBRASCI FAKULTETA (2 OD 4)», «✓», «dana 30. 11. 2026.», «Povuci»; uklonjeno «OBRASCI FAKULTETA (1 OD 4)», «!», «još … [snimka](snimke/E0923-poslije.jpg)
- **Odobravam predaju** _(gumb, editor-309)_ → U desni panel: dodano «OBRASCI FAKULTETA (2 OD 4)», «✓», «dana 30. 11. 2026.», «Povuci»; uklonjeno «OBRASCI FAKULTETA (1 OD 4)», «!», «još je niste dali», «Odobravam predaju». U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Obavijest: «Suglasnost je zabilježena.». Element nestaje nakon klika [snimka](snimke/E0923-poslije.jpg)
- **Proba predaje** _(gumb, editor-310)_ → Otvara se dijalog «Proba predaje»; gumbi: «! Za provjeru: 2 Oznake poput [?] i [izvor] moraju biti rij…», «Otvori», «! Opseg je ispod zadanog 140 od najmanje 2000 riječi.», «! Poglavlje „Analiza” nema teksta Naslov bez teksta ispod s…» i još 9. Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0470-poslije.png)
- **Vremenska crta** _(gumb, editor-311)_ → Otvara se dijalog «Vremenska crta rada»; gumbi: «Zatvori». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0443-poslije.png)
- **Moji studenti** _(gumb, editor-312)_ → Otvara se dijalog «Moji studenti»; gumbi: «Zatvori» [snimka](snimke/E0921-poslije.jpg)
- **Ključne riječi** _(label, editor-316)_ → U desni panel: dodano «‹ Svrhe», «Tema ili pitanje», «Može i ovako», «Samo izvori na hrvatskom» i još 3; uklonjeno «ČIME VAM POMOĆNIK SMIJE POMOĆI», «Lektura», «pravopis i gramatika Vašeg teksta, izmjene su označene», «Prijevod» i još 9. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Element nestaje nakon klika. Fokus prelazi na polje textarea#aiIn[npr. postindustrijska tranzicija lučkih gradova] [snimka](snimke/E0444-poslije.png)
- **Usporedi predaje** _(gumb, editor-325)_ → Otvara se dijalog «Usporedi predaje»; polja: «Od Prva predaja na pregled · 15. 11. 2026. Trenutna verzija…», «Do Prva predaja na pregled · 15. 11. 2026. Trenutna verzija…», «Samo promjene»; gumbi: «Prva predaja na pregled 15. 11. 2026.», «Trenutna verzija sada», «Od Prva predaja na pregled · 15. 11. 2026. Trenutna verzija…», «Do Prva predaja na pregled · 15. 11. 2026. Trenutna verzija…» i još 2. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=hmx3sz7kc0,=now) [snimka](snimke/E0439-poslije.png)
- **Pregled runde** _(gumb, editor-330)_ → Otvara se dijalog «Pregled runde 1»; gumbi: «Čitaj samo promjene», «Usporedi predaje», «Otvori komentare», «Otvori Pregled» i još 2 [snimka](snimke/E0920-poslije.jpg)
- **Uz tekst** _(gumb, editor-331)_ → U desni panel: dodano «Vide se komentari uz dio teksta koji je na zaslonu.»; uklonjeno «Poravnaj komentare s mjestom u tekstu.». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Stanje elementa: aria-pressed false → true. Pomiče prikaz (scroll glavno: 1608→2045) [snimka](snimke/E0292-poslije.png)
- **Podrijetlo teksta** _(gumb, editor-332)_ → Otvara se dijalog «Podrijetlo teksta»; polja: «Bilježi ritam tipkanja»; gumbi: «Čitanje naglas i razvoj rječnika u prvim razredima», «Uvod», «Čitanje naglas u razredu često se opisuje kao jednostavna i…», «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…» i još 9. Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0436-poslije.png)
- **Slikaj** _(gumb, editor-361)_ → Otvara odabir datoteke [snimka](snimke/E0503-poslije.png)
- **Slika** _(gumb, editor-362)_ → Otvara odabir datoteke [snimka](snimke/E0507-poslije.png)
- **PDF** _(gumb, editor-363)_ → Otvara odabir datoteke [snimka](snimke/E0511-poslije.png)
- **Po poglavljima** _(naslov, editor-382, približno)_ → vidljivo tek nakon klika «Uvezi» (E0093): U desni panel: dodano «Uvoz literature», «Zalijepite BibTeX ili RIS zapis (izvoz iz Zotera, Mendeleya…», «Ili odaberite datoteku .bib / .ri… [snimka](snimke/E0093-poslije.png)
- **Usporedba teksta** _(gumb, editor-389)_ → vidljivo tek nakon klika «✓ Promjene od zadnjeg slanja u redu» (E0448): U desni panel: dodano «‹ Pregled», «Što je mijenjano otkad je rad zadnji put poslan mentoru (ru…», «Od zadnjeg slanja ništa nije mijenjano.… [snimka](snimke/E0448-poslije.png)
- **U komentar** _(gumb, editor-390, približno)_ → vidljivo tek nakon klika «PORUKE» (E0451): U desni panel: dodano «Kratke poruke koje nisu komentar uz tekst. Ostaju uz rad.», «Pošalji». Oblikovanje/oznake u listu se mijenjaju (teks… [snimka](snimke/E0451-poslije.png)
- **Sažetak rada na jednoj stranici** _(gumb, editor-394)_ → Otvara se dijalog «Sažetak rada»; gumbi: «Kopiraj», «Zatvori». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0452-poslije.png)
- **Sažetak rada** _(naslov, editor-395)_ → Otvara se dijalog «Sažetak rada»; gumbi: «Kopiraj», «Zatvori». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0452-poslije.png)
- **Prilagodi desni panel** _(naslov, editor-403)_ → Otvara se dijalog «Prilagodi desni panel»; gumbi: «Kartice Kartice u jednom redu: Izvori, Komentari, Pregled, …», «Uz tekst Bez kartica. Panel prati poglavlje u kojem pišete;…», «Ikone uz rub Uska traka s ikonama. Panel se otvori na klik …», «Isti raspored» i još 15. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0090-poslije.png)
- **‹ Pregled** _(gumb, editor-404)_ → vidljivo tek nakon klika «! Provjere u tekstu duge rečenice, tvrdnje bez izvora, razgovorni izra» (E0427): U desni panel: dodano «‹ Pregled», «Provjere», «5 mjesta za pogledati. Ništa od ovoga ne blokira predaju.», «ZA PROVJERU (2)» i još 7; uklo… [snimka](snimke/E0427-poslije.png)
- **Stanje literature** _(naslov, editor-406)_ → U desni panel: dodano «Navodi s priloženom potvrdom: 0 od 1», «Pregled literature», «OBVEZNA LITERATURA KOLEGIJA (2)», «SLIKA LITERATURE». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0110-poslije.png)
- **Nacrt poglavlja** _(naslov, editor-407)_ → vidljivo tek nakon klika «Uz tekst Bez kartica. Panel prati poglavlje u kojem pišete; ostalo se » (E0441): U desni panel: dodano «Uz tekst», «Kursor nije u poglavlju», «Dorada do 24. 11. 2026.», «›» i još 25; uklonjeno «Komentari2», «Mentor», «+ … [snimka](snimke/E0441-poslije.png)
- **+ Preporuči izvor** _(gumb, editor-416)_ → Otvara se dijalog «Preporuči izvor»; polja: «Prezime, Ime (godina) Naslov. Mjesto: Nakladnik»; gumbi: «Odustani», «Pošalji studentu». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». U glavnom dijelu (izvan teksta): dodano «1»; uklonjeno «Podaci za naslovnicu», «Pravilo fakulteta: Provjeriti vanjsku i unutarnju naslovnu …». Fokus prelazi na polje input#askV [snimka](snimke/E0107-poslije.png)
- **Pregled literature** _(gumb, editor-417)_ → Otvara se dijalog «Pregled literature»; gumbi: «Autor A (2019b) Naslov knjige knjiga 1», «Autor A (2019a) Čitanje naglas u razrednoj nastavi članak 0», «Autor B (2021) Naslov članka članak 0», «Autor C (2017) Jezični razvoj u školi knjiga 1» i još 3. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0111-poslije.png)
- **npr. dodana stranica u navod** _(placeholder, editor-465)_ → vidljivo tek nakon klika «Riješi redom (2)» (E0287): U desni panel: dodano «Komentar 1 od 2», «Završi», «Što ste promijenili (ide mentoru uz doradu)», «Riješeno, dalje» i još 2; uklonjeno «ček… [snimka](snimke/E0287-poslije.png)
- **Završi** _(gumb, editor-469)_ → U desni panel: dodano «čeka doradu», «runda 1 · rok 24. 11. 2026.», «Stanje rada ›», «Riješi redom (2)» i još 22; uklonjeno «Komentar 1 od 2», «Završi», «Što ste promijenili (ide mentoru uz doradu)», «Riješeno, dalje» i još 2. Element nestaje nakon klika [snimka](snimke/E1092-poslije.jpg)
- **Riješeno, dalje** _(gumb, editor-470)_ → U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 1 otvoren komentar, pr…», «Komentar 1 ›», «1 za popraviti»; uklonjeno «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Komentar 2 ›», «2 za popraviti». U desni panel: dodano «Komentari1», «Komentar 2 od 2», «#1», «16. 11. 2026., 18:20» i još 2; uklonjeno «Komentari2», «Komentar 1 od 2», «#2», «16. 11. 2026., 18:24» i još 5. U alatna traka: dodano «1», «4», «Sprema se…»; uklonjeno «2», «5», «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2027→2321) [snimka](snimke/E1099-poslije.jpg)
- **Započni sesiju pisanja** _(gumb, editor-474)_ → Otvara se dijalog «Sesija pisanja»; gumbi: «150», «300», «500», «bez cilja» i još 5. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0113-poslije.png)
- **Što ste promijenili (ide mentoru uz doradu)** _(label, editor-479)_ → vidljivo tek nakon klika «Riješi redom (2)» (E0287): U desni panel: dodano «Komentar 1 od 2», «Završi», «Što ste promijenili (ide mentoru uz doradu)», «Riješeno, dalje» i još 2; uklonjeno «ček… [snimka](snimke/E0287-poslije.png)

### Alatna traka (38)

- **Uredi** _(gumb, editor-2)_ → Otvara se izbornik/skočni prozor sa stavkama: «Traži i zamijeni Ctrl+F», «Odloži označeni tekst», «Rečenica gore Alt+↑», «Rečenica dolje Alt+↓» i još 7. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0025-poslije.png)
- **Dalje** _(gumb, editor-56)_ → bez vidljive promjene [snimka](snimke/S17-puna.png)
- **Spremljeni komentari** _(gumb, editor-132)_ → Otvara se izbornik/skočni prozor sa stavkama: «Tvrdnja traži izvor. Odakle je ovaj podatak? mora se poprav…», «Ovo je prepričavanje izvora. Što iz toga sl… mora se poprav…», «Dodajte stranicu u navod. mora se popraviti», «Dobro povezano s prethodnim poglavljem. pohvala» i još 1 [snimka](snimke/E0008-poslije.png)
- **Što se bilježi** _(gumb, editor-162)_ → Otvara se dijalog «Što se bilježi»; gumbi: «Zatvori». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0116-poslije.png)
- **Jedna rečenica za sljedeći put** _(title, editor-163)_ → Otvara se dijalog «Poruka sebi»; polja: «Poruka», «npr. sutra: dovrši primjer u 2.2»; gumbi: «Odustani», «Spremi». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Fokus prelazi na polje input#askV[npr. sutra: dovrši primjer u 2.2] [snimka](snimke/E0118-poslije.png)
- **Poruka sebi** _(gumb, editor-192)_ → Otvara se dijalog «Poruka sebi»; polja: «Poruka», «npr. sutra: dovrši primjer u 2.2»; gumbi: «Odustani», «Spremi». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Fokus prelazi na polje input#askV[npr. sutra: dovrši primjer u 2.2] [snimka](snimke/E0118-poslije.png)
- **Pošalji mentoru** _(gumb, editor-208)_ → Otvara se izbornik/skočni prozor sa stavkama: «2 mjesta za provjeru idi na sljedeće», «2 otvorena komentara 2 mora se popraviti», «1 navod bez izvora idi na sljedeći», «Pošalji doradu». U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0029-poslije.png)
- **Alati za pisanje** _(aria-label, editor-257)_ → vidljivo u stanju S00 (samo prikaz, nije klikabilno) [snimka](snimke/S00-puna.png)
- **Poništi** _(alat, editor-258)_ → U desni panel: dodano «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 17; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «OSTALI IZVORI (4)». U alatna traka: uklonjeno «označeno: 32 riječi». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1) [snimka](snimke/E0004-poslije.png)
- **Ponovi** _(alat, editor-259)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0005-poslije.png)
- **Stil odlomka** _(alat, editor-260)_ → [Naslov rada] U lijevi panel: dodano «Za provjeru 1 ›», «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…», «1 za popraviti», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječi · još 0 dana». U desni panel: dodano «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi», «1×» i još 2. U alatna traka: dodano «1», «4», «108 / 2000 do 2500 riječi · ≈ 1 str.», «1 za provjeru»; uklonjeno «2», «5», «140 / 2000 do 2500 riječi · ≈ 1 str.», «2 za provjeru». Tekst u listu se mijenja (-1 znakova). Mijenja se odabir u padajućem popisu (blockStyle=h1) | [Poglavlje] U lijevi panel: dodano «Za provjeru 1 ›», «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…», «3.1.», «5.» i još 3; uklonjeno «Za provjeru 2 ›», «2.1.», «2 za popraviti», «140 / 2 000 riječi · još 0 dana». U desni panel: dodano «2. Rječnik se ovdje shvaća kao broj riječi koje dijete razu…», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 3. U alatna traka: dodano «1», «4», «Naslov ▾», «108 / 2000 do 2500 riječi · ≈ 1 str.» i još 1; uklonjeno «2», «5», «140 / 2000 do 2500 riječi · ≈ 1 str.», «2 za provjeru». Tekst u listu se mijenja (-1 znakova). Mijenja se odabir u padajućem popisu (blockStyle=h2) | [Potpoglavlje] U lijevi panel: dodano «Za provjeru 1 ›», «1.1.», «Rječnik se ovdje shvaća kao broj riječi koje dijete razumij…», «▾» i još 3; uklonjeno «Za provjeru 2 ›», «2 za popraviti», «140 / 2 000 riječi · još 0 dana». U desni panel: dodano «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi», «1×» i još 2. U alatna traka: dodano «1», «4», «Naslov ▾», «108 / 2000 do 2500 riječi · ≈ 1 str.» i još 1; uklonjeno «2», «5», «140 / 2000 do 2500 riječi · ≈ 1 str.», «2 za provjeru». Tekst u listu se mijenja (-1 znakova). Mijenja se odabir u padajućem popisu (blockStyle=h3) [snimka](snimke/E0007-poslije-h1.png)
- **Podebljano** _(alat, editor-261)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→1258) [snimka](snimke/E0011-poslije.png)
- **Kurziv** _(alat, editor-262)_ → Mijenja se stil elementa (klasa) [snimka](snimke/E0009-poslije.png)
- **Popis** _(alat, editor-263)_ → U lijevi panel: dodano «148 / 2 000 riječi · još 0 dana»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredima», «140 / 2 000 riječi · još 0 dana». U alatna traka: dodano «Rad bez naslovaprototip», «Popis ▾», «Sprema se…», «148 / 2000 do 2500 riječi · ≈ 1 str.»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Spremljeno na ovom uređaju · poslužitelj nije spojen», «140 / 2000 do 2500 riječi · ≈ 1 str.». Tekst u listu se mijenja (+1 znakova). Mijenja se odabir u padajućem popisu (blockStyle=p). Pomiče prikaz (scroll glavno: 0→1297) [snimka](snimke/E0017-poslije.png)
- **Blok-citat** _(alat, editor-264)_ → U alatna traka: dodano «Blok-citat ▾». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0018-poslije.png)
- **Traži** _(gumb, editor-271)_ → U alatna traka: dodano «cijeli rad», «ovo poglavlje», «samo u citatima „…”», «Dalje» i još 4; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,findScope=all). Fokus prelazi na polje input#findQ[Traži…] [snimka](snimke/E0033-poslije.png)
- **Zamijeni** _(gumb, editor-274)_ → bez vidljive promjene [snimka](snimke/S17-puna.png)
- **Zamijeni s** _(aria-label, editor-275)_ → vidljivo tek nakon klika «Traži» (E0033): U alatna traka: dodano «cijeli rad», «ovo poglavlje», «samo u citatima „…”», «Dalje» i još 4; uklonjeno «Sprema se…». Oblikovanje/oznake u … [snimka](snimke/E0033-poslije.png)
- **Opseg traženja** _(aria-label, editor-276)_ → [ovo poglavlje] Mijenja se odabir u padajućem popisu (blockStyle=h1,findScope=chap) | [samo u citatima „…”] Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,findScope=quote) [snimka](snimke/E0188-poslije-chap.png)
- **Zatvori traženje** _(aria-label, editor-277)_ → U alatna traka: uklonjeno «cijeli rad», «ovo poglavlje», «samo u citatima „…”», «Dalje» i još 3. Mijenja se odabir u padajućem popisu (blockStyle=h1). Element nestaje nakon klika [snimka](snimke/E0207-poslije.png)
- **Pisanje** _(gumb, editor-278)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0002-poslije.png)
- **Navod** _(gumb, editor-280)_ → Otvara se izbornik/skočni prozor sa stavkama: «Autor A (2019b) Naslov knjige», «Autor B (2021) Naslov članka», «Autor C (2017) Jezični razvoj u školi», «Autor A (2019a) Čitanje naglas u razrednoj» i još 2. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0019-poslije.png)
- **Komentar** _(gumb, editor-283)_ → Obavijest: «Označite dio teksta unutar jednog odlomka.» [snimka](snimke/E0006-poslije.png)
- **Sve** _(gumb, editor-284)_ → bez vidljive promjene [snimka](snimke/S17-puna.png)
- **Naslov rada** _(izbornik, editor-287)_ → vidljivo u stanju S00 (samo prikaz, nije klikabilno) [snimka](snimke/S00-puna.png)
- **samo u citatima „…”** _(izbornik, editor-292)_ → vidljivo tek nakon klika «Traži» (E0033): U alatna traka: dodano «cijeli rad», «ovo poglavlje», «samo u citatima „…”», «Dalje» i još 4; uklonjeno «Sprema se…». Oblikovanje/oznake u … [snimka](snimke/E0033-poslije.png)
- **Vrati na doradu** _(gumb, editor-315)_ → Otvara se dijalog «Vrati na doradu»; polja: «Što treba doraditi», «Rok», «npr. 1. 12. 2026.»; gumbi: «Odustani», «Pošalji studentu». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0035-poslije.png)
- **Samo promjene** _(alat, editor-333)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Obavijest: «Od prošlog slanja ništa nije mijenjano.» [snimka](snimke/E0027-poslije.png)
- **Prethodni komentar** _(alat, editor-430)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Komentar 2 od 2». Pomiče prikaz (scroll glavno: 0→1697) [snimka](snimke/E0016-poslije.png)
- **Sljedeći komentar** _(alat, editor-431)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Komentar 1 od 2». Pomiče prikaz (scroll glavno: 0→1571) [snimka](snimke/E0020-poslije.png)
- **Naredbe** _(alat, editor-446)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Fokus prelazi na polje input#ckQ[Upišite naredbu, poglavlje ili izvor] [snimka](snimke/E0037-poslije.png)
- **Zatraži potvrdu** _(alat, editor-455)_ → Obavijest: «Označite rečenicu s navodom ili kliknite na navod u tekstu.» [snimka](snimke/E0015-poslije.png)
- **Sljedeća promjena** _(alat, editor-456)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Obavijest: «Od prošlog slanja ništa nije mijenjano.» [snimka](snimke/E0023-poslije.png)
- **Fokus** _(alat, editor-457)_ → U lijevi panel: uklonjeno «Popis», «Prilagodi panel», «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …» i još 44. U desni panel: uklonjeno «Izvori», «Komentari2», «Pregled», «Mentor» i još 33. U alatna traka: dodano «Sprema se…»; uklonjeno «Ductura», «Čitanje naglas i razvoj rječnika u prvim razredimaprototip», «Pisanje», «Kako vidi nastavnik» i još 22. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Način fokusa. Esc ili Ctrl+. za izlaz.». Mijenja se odabir u padajućem popisu (). Element nestaje nakon klika [snimka](snimke/E0036-poslije.png)
- **Otvoreni komentari** _(alat, editor-461)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Pomiče prikaz (scroll glavno: 2161→2047) [snimka](snimke/E0028-poslije.png)
- **Navodi bez izvora** _(alat, editor-462)_ → U desni panel: dodano «2. Teorijski okvir», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 9; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «Autor C (2017)», «Jezični razvoj u školi» i još 1. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…», «označeno: 32 riječi». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2388) [snimka](snimke/E0030-poslije.png)
- **Oznake** _(alat, editor-463)_ → Otvara se izbornik/skočni prozor sa stavkama: «Označi ovaj odlomak vratite se poslije». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0024-poslije.png)
- **Dokle sam stao** _(alat, editor-464)_ → Otvara se izbornik/skočni prozor sa stavkama: «Stao sam ovdje označeni ili prvi vidljivi odlomak». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0031-poslije.png)

### Dijalozi (66)

- **Kratak životopis u trećem licu** _(placeholder, editor-1)_ → vidljivo tek nakon klika «on» (E0679): Stanje elementa: označeno false → true [snimka](snimke/E0679-poslije.png)
- **Otvori** _(gumb, editor-8)_ → U desni panel: dodano «Komentari», «2», «Izvori»; uklonjeno «Komentari2», «Započni sesiju pisanja», «cilj za danas». Stanje elementa: aria-pressed false → true [snimka](snimke/E0446-poslije.png)
- **Kazalo pojmova** _(naslov, editor-9)_ → vidljivo tek nakon klika «Dijelovi rada izjava, zahvala, životopis, kazalo» (E0183): Otvara se dijalog «Dijelovi rada»; polja: «Izjava o izvornosti», «Zahvala», «Popis kratica slaže se sam iz teksta», «Rimski brojevi na uvod… [snimka](snimke/E0183-poslije.png)
- **Ipak označi gotovo** _(gumb, editor-13)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E1156-poslije.jpg)
- **Pregled poglavlja** _(naslov, editor-14)_ → vidljivo tek nakon klika «gotovo» (E0340): Otvara se dijalog «Pregled poglavlja»; gumbi: «Vratit ću se», «Ipak označi gotovo». Zatvara se izbornik. Mijenja se odabir u padajućem popi… [snimka](snimke/E0340-poslije.png)
- **Spremi** _(gumb, editor-35)_ → Zatvara se dijalog. Obavijest: «Poruka je obrisana.». Element nestaje nakon klika [snimka](snimke/E0579-poslije.png)
- **Odustani** _(gumb, editor-36)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0120-poslije.png)
- **Pošalji** _(gumb, editor-46)_ → Zatvara se dijalog. Obavijest: «Dorada je poslana. Mentor dobiva obavijest.». Element nestaje nakon klika [snimka](snimke/E0629-poslije.png)
- **Objavi** _(gumb, editor-47)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0125-poslije.png)
- **Zatvori** _(gumb, editor-55)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0569-poslije.png)
- **Natrag** _(gumb, editor-57, približno)_ → vidljivo tek nakon klika «Prečaci Ctrl+/» (E0237): Otvara se dijalog «Prečaci»; gumbi: «Zatvori». Zatvara se izbornik. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije s… [snimka](snimke/E0237-poslije.png)
- **Zaključak** _(naslov, editor-69)_ → U dijalogu: dodano «Zaključno, …», «Analiza je pokazala da …», «Ograničenje je ovog rada …», «Otvorenim ostaje pitanje …»; uklonjeno «Cilj je ovog rada …», «Rad polazi od pitanja …», «U radu se analizira …», «Rad je podijeljen na … dijela.» [snimka](snimke/E0652-poslije.png)
- **Dnevnik dorade** _(naslov, editor-77)_ → vidljivo tek nakon klika «Dnevnik» (E1118): Otvara se dijalog «Dnevnik dorade»; gumbi: «Zatvori». U desni panel: uklonjeno «Povijest rundi», «Ispis za konzultacije», «Što sam promijen… [snimka](snimke/E1118-poslije.jpg)
- **Vrsta** _(label, editor-80)_ → vidljivo tek nakon klika «+ Izvor» (E0091): Otvara se dijalog «Brzi izvor»; polja: «DOI, ISBN ili naslov», «Vrsta», «Autor u navodu», «Autori u literaturi» i još 4; gumbi: «Dohvati po… [snimka](snimke/E0091-poslije.png)
- **Godina** _(label, editor-83)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen» [snimka](snimke/E0716-poslije.png)
- **Što treba doraditi** _(label, editor-88)_ → vidljivo tek nakon klika «Vrati na doradu» (E0035): Otvara se dijalog «Vrati na doradu»; polja: «Što treba doraditi», «Rok», «npr. 1. 12. 2026.»; gumbi: «Odustani», «Pošalji studentu». U alat… [snimka](snimke/E0035-poslije.png)
- **Rok** _(label, editor-89)_ → vidljivo tek nakon klika «Vrati na doradu» (E0035): Otvara se dijalog «Vrati na doradu»; polja: «Što treba doraditi», «Rok», «npr. 1. 12. 2026.»; gumbi: «Odustani», «Pošalji studentu». U alat… [snimka](snimke/E0035-poslije.png)
- **Priloži** _(gumb, editor-113, približno)_ → vidljivo tek nakon klika «Što znače oznake» (E0209): Otvara se dijalog «Što znače oznake u tekstu»; gumbi: «[?]», «(Autor, 2020)», «označeni tekst», «pogrješka» i još 3. Zatvara se izbornik. O… [snimka](snimke/E0209-poslije.png)
- **Ispiši** _(gumb, editor-140)_ → vidljivo tek nakon klika «Ispis za konzultacije» (E1110): Otvara se dijalog «Ispis za konzultacije»; gumbi: «Kopiraj», «Ispiši», «Zatvori». U desni panel: uklonjeno «Povijest rundi», «Ispis za konz… [snimka](snimke/E1110-poslije.jpg)
- **+ Novi** _(gumb, editor-141)_ → U dijalogu: dodano «Novi spremljeni komentar», «Tekst komentara», «Odustani», «Spremi»; uklonjeno «Spremljeni komentari», «Česte primjedbe koje ubacujete jednim klikom. U Ducturi vri…», «Tvrdnja traži izvor. Odakle je ovaj podatak?», «mora se popraviti · pravilo: Tvrdnja traži izvor» i još 12. Element nestaje nakon klika. Fokus prelazi na polje textarea#askV [snimka](snimke/E0608-poslije.png)
- **Traži fakultet** _(placeholder, editor-144)_ → vidljivo tek nakon klika «Promijeni profil» (E0256): Otvara se dijalog «Fakultet i profil»; polja: «Traži fakultet»; gumbi: «Prirodoslovno-matematički fakultet», «Arhitektonski fakultet», «Fak… [snimka](snimke/E0256-poslije.png)
- **Sve sastavnice** _(gumb, editor-145)_ → U dijalogu: dodano «Sastavnice Sveučilišta u Zagrebu», «35 sastavnica u sedam područja. Područje određuje dodatne a…», «Sastavnica Dodatni alati Stil citiranja Profila», «Prirodoslovno-matematički fakultet formule i teoremi, progr…» i još 36; uklonjeno «Fakultet i profil», «U aplikaciji fakultet dolazi iz prijave (AAI), a vrsta rada…», «Prirodoslovno-matematički fakultet», «Arhitektonski fakultet» i još 69. Element nestaje nakon klika [snimka](snimke/E0991-poslije.jpg)
- **Natrag na izbor** _(gumb, editor-146)_ → vidljivo tek nakon klika «Sve sastavnice» (E0991): U dijalogu: dodano «Sastavnice Sveučilišta u Zagrebu», «35 sastavnica u sedam područja. Područje određuje dodatne a…», «Sastavnica Dodatni … [snimka](snimke/E0991-poslije.jpg)
- **Fakultet i profil** _(naslov, editor-147)_ → vidljivo tek nakon klika «Promijeni profil» (E0256): Otvara se dijalog «Fakultet i profil»; polja: «Traži fakultet»; gumbi: «Prirodoslovno-matematički fakultet», «Arhitektonski fakultet», «Fak… [snimka](snimke/E0256-poslije.png)
- **Sastavnice Sveučilišta u Zagrebu** _(naslov, editor-148)_ → vidljivo tek nakon klika «Sve sastavnice» (E0991): U dijalogu: dodano «Sastavnice Sveučilišta u Zagrebu», «35 sastavnica u sedam područja. Područje određuje dodatne a…», «Sastavnica Dodatni … [snimka](snimke/E0991-poslije.jpg)
- **Sastavnica** _(tablica, editor-149)_ → vidljivo tek nakon klika «Sve sastavnice» (E0991): U dijalogu: dodano «Sastavnice Sveučilišta u Zagrebu», «35 sastavnica u sedam područja. Područje određuje dodatne a…», «Sastavnica Dodatni … [snimka](snimke/E0991-poslije.jpg)
- **Dodatni alati** _(tablica, editor-150)_ → vidljivo tek nakon klika «Promijeni profil» (E0256): Otvara se dijalog «Fakultet i profil»; polja: «Traži fakultet»; gumbi: «Prirodoslovno-matematički fakultet», «Arhitektonski fakultet», «Fak… [snimka](snimke/E0256-poslije.png)
- **Stil citiranja** _(tablica, editor-151)_ → vidljivo tek nakon klika «Dodaci editora formule, kod» (E0222): Otvara se dijalog «Dodaci editora»; gumbi: «Isključeno», «FPZG (autor, godina)», «APA», «Chicago» i još 4. Zatvara se izbornik. Oblikovanje… [snimka](snimke/E0222-poslije.png)
- **Profila** _(tablica, editor-152)_ → vidljivo tek nakon klika «Sve sastavnice» (E0991): U dijalogu: dodano «Sastavnice Sveučilišta u Zagrebu», «35 sastavnica u sedam područja. Područje određuje dodatne a…», «Sastavnica Dodatni … [snimka](snimke/E0991-poslije.jpg)
- **Prezime, Ime; Prezime, Ime** _(placeholder, editor-179)_ → vidljivo tek nakon klika «+ Izvor» (E0091): Otvara se dijalog «Brzi izvor»; polja: «DOI, ISBN ili naslov», «Vrsta», «Autor u navodu», «Autori u literaturi» i još 4; gumbi: «Dohvati po… [snimka](snimke/E0091-poslije.png)
- **Samo u Literaturu** _(gumb, editor-215)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Upišite barem autora i godinu.» [snimka](snimke/E0479-poslije.png)
- **Dodaj i citiraj** _(gumb, editor-216)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Upišite barem autora i godinu.» [snimka](snimke/E0483-poslije.png)
- **Spremi točku** _(gumb, editor-219)_ → U dijalogu: dodano «Naziv nove točke», «Odustani», «Spremi»; uklonjeno «Povijest rada», «Spremljene točke. Točka nastaje sama pri predaji etape, sla…», «Prva predaja na pregled, runda 1», «30. 11. 2026., 22:54 · 140 riječi» i još 3. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika. Fokus prelazi na polje input#askV[npr. Prije preslagivanja Analize] [snimka](snimke/E0676-poslije.png)
- **Usporedi sa sadašnjim** _(gumb, editor-220)_ → U dijalogu: dodano «Usporedba s točkom „Prva predaja na pregled, runda 1”», «Brisano je precrtano, dodano je označeno.», «Nema promjena od zadnje predaje na pregled.»; uklonjeno «Povijest rada», «Spremljene točke. Točka nastaje sama pri predaji etape, sla…», «Spremi točku», «Prva predaja na pregled, runda 1» i još 3. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Element nestaje nakon klika [snimka](snimke/E0681-poslije.png)
- **Preskoči** _(gumb, editor-221)_ → Zatvara se dijalog. Element nestaje nakon klika [snimka](snimke/E0740-poslije.png)
- **Što Ductura podcrtava dok pišete** _(naslov, editor-226)_ → vidljivo tek nakon klika «Pomoć u tekstu koliko upozorenja želite» (E0171): Otvara se dijalog «Što Ductura podcrtava dok pišete»; polja: «Porijeklo teksta Zalijepljeni tekst dok ga ne parafrazirate…», «Tvrdnje bez i… [snimka](snimke/E0171-poslije.png)
- **Brzi izvor** _(naslov, editor-227)_ → vidljivo tek nakon klika «+ Izvor» (E0091): Otvara se dijalog «Brzi izvor»; polja: «DOI, ISBN ili naslov», «Vrsta», «Autor u navodu», «Autori u literaturi» i još 4; gumbi: «Dohvati po… [snimka](snimke/E0091-poslije.png)
- **Pošalji doradu na pregled** _(gumb, editor-231)_ → vidljivo tek nakon klika «Pošalji doradu» (E0159): Otvara se dijalog «Pošalji doradu na pregled»; polja: «Poruka mentoru (neobavezno): na što želite komentar i što j…», «npr. Molim komentar … [snimka](snimke/E0159-poslije.png)
- **Pitanje rada** _(naslov, editor-236)_ → vidljivo tek nakon klika «Sažetak rada na jednoj stranici» (E0452): Otvara se dijalog «Sažetak rada»; gumbi: «Kopiraj», «Zatvori». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen… [snimka](snimke/E0452-poslije.png)
- **Autor u navodu** _(label, editor-247)_ → vidljivo tek nakon klika «+ Izvor» (E0091): Otvara se dijalog «Brzi izvor»; polja: «DOI, ISBN ili naslov», «Vrsta», «Autor u navodu», «Autori u literaturi» i još 4; gumbi: «Dohvati po… [snimka](snimke/E0091-poslije.png)
- **Autori u literaturi** _(label, editor-248)_ → vidljivo tek nakon klika «+ Izvor» (E0091): Otvara se dijalog «Brzi izvor»; polja: «DOI, ISBN ili naslov», «Vrsta», «Autor u navodu», «Autori u literaturi» i još 4; gumbi: «Dohvati po… [snimka](snimke/E0091-poslije.png)
- **Izdanje (nakladnik ili časopis)** _(label, editor-249)_ → vidljivo tek nakon klika «+ Izvor» (E0091): Otvara se dijalog «Brzi izvor»; polja: «DOI, ISBN ili naslov», «Vrsta», «Autor u navodu», «Autori u literaturi» i još 4; gumbi: «Dohvati po… [snimka](snimke/E0091-poslije.png)
- **npr. 1. 12. 2026.** _(placeholder, editor-298)_ → vidljivo tek nakon klika «Vrati na doradu» (E0035): Otvara se dijalog «Vrati na doradu»; polja: «Što treba doraditi», «Rok», «npr. 1. 12. 2026.»; gumbi: «Odustani», «Pošalji studentu». U alat… [snimka](snimke/E0035-poslije.png)
- **Potvrdi** _(gumb, editor-299, približno)_ → vidljivo tek nakon klika «Proba predaje» (E0470): Otvara se dijalog «Proba predaje»; gumbi: «! Za provjeru: 2 Oznake poput [?] i [izvor] moraju biti rij…», «Otvori», «! Opseg je ispod zadan… [snimka](snimke/E0470-poslije.png)
- **Pošalji studentu** _(gumb, editor-313)_ → Zatvara se dijalog. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Obavijest: «Rad je vraćen studentu na doradu.». Element nestaje nakon klika [snimka](snimke/E0221-poslije.png)
- **Vremenska crta rada** _(naslov, editor-314)_ → vidljivo tek nakon klika «Vremenska crta» (E0443): Otvara se dijalog «Vremenska crta rada»; gumbi: «Zatvori». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; u… [snimka](snimke/E0443-poslije.png)
- **Čitaj samo promjene** _(gumb, editor-324)_ → vidljivo tek nakon klika «Pregled runde» (E0920): Otvara se dijalog «Pregled runde 1»; gumbi: «Čitaj samo promjene», «Usporedi predaje», «Otvori komentare», «Otvori Pregled» i još 2 [snimka](snimke/E0920-poslije.jpg)
- **Otvori komentare** _(gumb, editor-326)_ → vidljivo tek nakon klika «Pregled runde» (E0920): Otvara se dijalog «Pregled runde 1»; gumbi: «Čitaj samo promjene», «Usporedi predaje», «Otvori komentare», «Otvori Pregled» i još 2 [snimka](snimke/E0920-poslije.jpg)
- **Otvori Pregled** _(gumb, editor-327)_ → vidljivo tek nakon klika «Pregled runde» (E0920): Otvara se dijalog «Pregled runde 1»; gumbi: «Čitaj samo promjene», «Usporedi predaje», «Otvori komentare», «Otvori Pregled» i još 2 [snimka](snimke/E0920-poslije.jpg)
- **Otvori izvještaj** _(gumb, editor-328)_ → vidljivo tek nakon klika «Pregled runde» (E0920): Otvara se dijalog «Pregled runde 1»; gumbi: «Čitaj samo promjene», «Usporedi predaje», «Otvori komentare», «Otvori Pregled» i još 2 [snimka](snimke/E0920-poslije.jpg)
- **Pomakni gore** _(aria-label, editor-373)_ → Element je onemogućen (disabled) u ovom stanju.
- **Pomakni dolje** _(aria-label, editor-374)_ → bez vidljive promjene [snimka](snimke/S22-puna.png)
- **Vrati zadano** _(gumb, editor-380)_ → bez vidljive promjene [snimka](snimke/S22-puna.png)
- **nije greška** _(gumb, editor-391, približno)_ → vidljivo tek nakon klika «Pomoć u tekstu koliko upozorenja želite» (E0171): Otvara se dijalog «Što Ductura podcrtava dok pišete»; polja: «Porijeklo teksta Zalijepljeni tekst dok ga ne parafrazirate…», «Tvrdnje bez i… [snimka](snimke/E0171-poslije.png)
- **Makni** _(title, editor-412, približno)_ → Element je onemogućen (disabled) u ovom stanju.
- **Skeniraj crtični kod** _(gumb, editor-414)_ → U dijalogu: dodano «Ovaj preglednik ne čita crtične kodove. Upišite ISBN s pole…». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0460-poslije.png)
- **Danas** _(gumb, editor-420)_ → vidljivo tek nakon klika «Vremenska crta» (E0443): Otvara se dijalog «Vremenska crta rada»; gumbi: «Zatvori». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; u… [snimka](snimke/E0443-poslije.png)
- **Označi literaturu pregledanom** _(gumb, editor-421)_ → U dijalogu: dodano «5 izvora · citirano 3 · s potvrdom 0 · novo od pregleda 30.…»; uklonjeno «5 izvora · citirano 3 · s potvrdom 0 · mentor još nije ozna…». Obavijest: «Zapisano. Izvori dodani nakon ovoga bit će označeni kao nov…» [snimka](snimke/E0567-poslije.png)
- **npr. Molim komentar na teorijski okvir. Analizu još pišem.** _(placeholder, editor-435)_ → vidljivo tek nakon klika «Pošalji doradu» (E0159): Otvara se dijalog «Pošalji doradu na pregled»; polja: «Poruka mentoru (neobavezno): na što želite komentar i što j…», «npr. Molim komentar … [snimka](snimke/E0159-poslije.png)
- **Što znače oznake u tekstu** _(naslov, editor-443)_ → vidljivo tek nakon klika «Što znače oznake» (E0209): Otvara se dijalog «Što znače oznake u tekstu»; gumbi: «[?]», «(Autor, 2020)», «označeni tekst», «pogrješka» i još 3. Zatvara se izbornik. O… [snimka](snimke/E0209-poslije.png)
- **Pomakni ulijevo** _(aria-label, editor-449)_ → bez vidljive promjene [snimka](snimke/S97-puna.png)
- **Pomakni udesno** _(aria-label, editor-450)_ → bez vidljive promjene [snimka](snimke/S97-puna.png)
- **Dopuni** _(gumb, editor-468, približno)_ → vidljivo tek nakon klika «Vrati na doradu» (E0035): Otvara se dijalog «Vrati na doradu»; polja: «Što treba doraditi», «Rok», «npr. 1. 12. 2026.»; gumbi: «Odustani», «Pošalji studentu». U alat… [snimka](snimke/E0035-poslije.png)
- **Kako će izgledati ispis** _(gumb, editor-472)_ → vidljivo tek nakon klika «Proba predaje» (E0470): Otvara se dijalog «Proba predaje»; gumbi: «! Za provjeru: 2 Oznake poput [?] i [izvor] moraju biti rij…», «Otvori», «! Opseg je ispod zadan… [snimka](snimke/E0470-poslije.png)
- **Započni** _(gumb, editor-475)_ → Zatvara se dijalog. U desni panel: dodano «Sesija +0 / 300 riječi · 0 / 45 min», «Završi»; uklonjeno «Započni sesiju pisanja», «cilj za danas». Element nestaje nakon klika [snimka](snimke/E0591-poslije.png)
- **Sesija pisanja** _(naslov, editor-478)_ → vidljivo tek nakon klika «Započni sesiju pisanja» (E0113): Otvara se dijalog «Sesija pisanja»; gumbi: «150», «300», «500», «bez cilja» i još 5. U alatna traka: dodano «Spremljeno na ovom uređaju · p… [snimka](snimke/E0113-poslije.png)

### Izbornici (35)

- **Gotovo** _(gumb, editor-5)_ → Otvara se dijalog «Pregled poglavlja»; gumbi: «Vratit ću se», «Ipak označi gotovo». Zatvara se izbornik. Mijenja se odabir u padajućem popisu (blockStyle=p) [snimka](snimke/E0340-poslije.png)
- **Životopis** _(naslov, editor-10)_ → Otvara se dijalog «Dijelovi rada»; polja: «Izjava o izvornosti», «Zahvala», «Popis kratica slaže se sam iz teksta», «Rimski brojevi na uvodnim stranicama i, ii, iii do početka …» i još 3; gumbi: «on», «Gotovo». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0183-poslije.png)
- **Dijelovi rada** _(naslov, editor-11)_ → Otvara se dijalog «Dijelovi rada»; polja: «Izjava o izvornosti», «Zahvala», «Popis kratica slaže se sam iz teksta», «Rimski brojevi na uvodnim stranicama i, ii, iii do početka …» i još 3; gumbi: «on», «Gotovo». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0183-poslije.png)
- **Pregledaj poglavlje** _(gumb, editor-12)_ → Otvara se dijalog «Pregled poglavlja»; gumbi: «Zatvori». Zatvara se izbornik. Mijenja se odabir u padajućem popisu (blockStyle=p) [snimka](snimke/E0378-poslije.png)
- **Odgovor na pitanje rada** _(alat, editor-15)_ → vidljivo tek nakon klika «⋯» (E0059): Otvara se izbornik/skočni prozor sa stavkama: «Što ovdje ide», «Označi kao pregledano», «Plan poglavlja», «Moji zadaci» i još 1. U alatna t… [snimka](snimke/E0059-poslije.png)
- **Premjesti gore** _(title, editor-17)_ → Zatvara se izbornik. Obavijest: «Poglavlje je već prvo.». Mijenja se odabir u padajućem popisu (blockStyle=p). Element nestaje nakon klika [snimka](snimke/E0351-poslije.png)
- **Premjesti poglavlje gore** _(aria-label, editor-18)_ → Zatvara se izbornik. Obavijest: «Poglavlje je već prvo.». Mijenja se odabir u padajućem popisu (blockStyle=p). Element nestaje nakon klika [snimka](snimke/E0351-poslije.png)
- **Premjesti dolje** _(title, editor-19)_ → Zatvara se izbornik. U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «1.1.»; uklonjeno «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «2.1.». U desni panel: dodano «2. Uvod»; uklonjeno «1. Uvod». U alatna traka: dodano «Naslov ▾», «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen», «označeno: 32 riječi». Tekst u listu se mijenja (+0 znakova). Mijenja se odabir u padajućem popisu (blockStyle=h2). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 2161→2259) [snimka](snimke/E0355-poslije.png)
- **Premjesti poglavlje dolje** _(aria-label, editor-20)_ → Zatvara se izbornik. U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «1.1.»; uklonjeno «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «2.1.». U desni panel: dodano «2. Uvod»; uklonjeno «1. Uvod». U alatna traka: dodano «Naslov ▾», «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen», «označeno: 32 riječi». Tekst u listu se mijenja (+0 znakova). Mijenja se odabir u padajućem popisu (blockStyle=h2). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 2161→2259) [snimka](snimke/E0355-poslije.png)
- **Traži izvor** _(placeholder, editor-22)_ → Zatvara se izbornik. Obavijest: «Najprije označite tekst u radu, unutar jednog odlomka.». Element nestaje nakon klika [snimka](snimke/E0119-poslije.png)
- **Kopiraj tekst rada** _(gumb, editor-53)_ → Obavijest: «Tekst rada je kopiran.» [snimka](snimke/E0216-poslije.png)
- **Ukloni navod** _(gumb, editor-59)_ → vidljivo tek nakon klika «Navod ▾» (E0494): Otvara se izbornik/skočni prozor sa stavkama: «Stranica i potvrda otvara navod», «Ukloni navod» [snimka](snimke/E0494-poslije.png)
- **Umetni navod** _(gumb, editor-62)_ → vidljivo tek nakon klika «Navod» (E0019): Otvara se izbornik/skočni prozor sa stavkama: «Autor A (2019b) Naslov knjige», «Autor B (2021) Naslov članka», «Autor C (2017) Jezični razv… [snimka](snimke/E0019-poslije.png)
- **Izjava** _(naslov, editor-79, približno)_ → Otvara se dijalog «Dijelovi rada»; polja: «Izjava o izvornosti», «Zahvala», «Popis kratica slaže se sam iz teksta», «Rimski brojevi na uvodnim stranicama i, ii, iii do početka …» i još 3; gumbi: «on», «Gotovo». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0183-poslije.png)
- **Stranica** _(label, editor-96, približno)_ → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Brojevi stranica su procjena prema broju riječi. Točan broj…». Element nestaje nakon klika [snimka](snimke/E0215-poslije.png)
- **Vrati na mjesto kursora** _(gumb, editor-161)_ → vidljivo tek nakon klika «Građa koja čeka (1)» (E0387): bez vidljive promjene [snimka](snimke/S28-puna.png)
- **Umetni kao citat** _(gumb, editor-200)_ → vidljivo tek nakon klika «Građa koja čeka (1)» (E0391): Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0391-poslije.png)
- **Povijest rada** _(naslov, editor-230)_ → Otvara se dijalog «Povijest rada»; gumbi: «Spremi točku», «Usporedi sa sadašnjim», «Vrati», «Zatvori». Zatvara se izbornik [snimka](snimke/E0185-poslije.png)
- **Pregled ispisa** _(naslov, editor-233)_ → Otvara se dijalog «Pregled ispisa»; gumbi: «često», «se», «opisuje», «kao» i još 15. Zatvara se izbornik [snimka](snimke/E0211-poslije.png)
- **Svrha** _(label, editor-241)_ → Otvara se dijalog «Svrha poglavlja»; polja: «Što ovo poglavlje radi u argumentu?»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Mijenja se odabir u padajućem popisu (blockStyle=p). Fokus prelazi na polje textarea#askV [snimka](snimke/E0407-poslije.png)
- **Struktura rada** _(aria-label, editor-254)_ → Zatvara se izbornik. U lijevi panel: uklonjeno «Popis», «Prilagodi panel», «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …» i još 44. Element nestaje nakon klika [snimka](snimke/E0198-poslije.png)
- **Odlomak** _(izbornik, editor-286)_ → Zatvara se izbornik. Obavijest: «Odlomak je označen. Oznake su pod gumbom Oznake.». Element nestaje nakon klika [snimka](snimke/E0140-poslije.png)
- **Potpoglavlje** _(izbornik, editor-289)_ → Zatvara se izbornik. U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «0.1.», «1.1.»; uklonjeno «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «2.1.», «4.». U desni panel: dodano «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVORA (1)», «(Autor B, 2021)», «Pokaži» i još 17; uklonjeno «1. Uvod», «U OVOM POGLAVLJU (1)», «OSTALI IZVORI (4)». U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h3). Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 2006→2011) [snimka](snimke/E1155-poslije.jpg)
- **Popis kratica** _(naslov, editor-336)_ → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Popis kratica je na listu, ispod sadržaja.». Element nestaje nakon klika. Pomiče prikaz (scroll glavno: 0→1464) [snimka](snimke/E0176-poslije.png)
- **Bez boje** _(gumb, editor-338)_ → vidljivo tek nakon klika «Boja ▾» (E0631): Otvara se izbornik/skočni prozor sa stavkama: «Boja #fba7a7», «Boja #fbcea7», «Boja #fbeaa7», «Boja #d1fba7» i još 49. U alatna traka: doda… [snimka](snimke/E0631-poslije.png)
- **Oblik stranice** _(naslov, editor-339)_ → Otvara se dijalog «Oblik stranice»; gumbi: «Zatvori». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0227-poslije.png)
- **Označi kao pregledano** _(gumb, editor-347)_ → Obavijest: «Poglavlje je označeno kao pregledano.» [snimka](snimke/E0352-poslije.png)
- **+ Moj zadatak** _(gumb, editor-348)_ → vidljivo tek nakon klika «Moji zadaci» (E0384): bez vidljive promjene [snimka](snimke/S28-puna.png)
- **Fakultet** _(naslov, editor-351)_ → Otvara se dijalog «Oblik stranice»; gumbi: «Zatvori». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0227-poslije.png)
- **Potvrda iz izvora** _(naslov, editor-368, približno)_ → vidljivo tek nakon klika «(Autor C, 2017: 7)» (E0079): Otvara se izbornik/skočni prozor sa stavkama: «Zatraži potvrdu». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spoj… [snimka](snimke/E0079-poslije.png)
- **Dodaci editora** _(naslov, editor-402)_ → Otvara se dijalog «Dodaci editora»; gumbi: «Isključeno», «FPZG (autor, godina)», «APA», «Chicago» i još 4. Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0222-poslije.png)
- **LaTeX (.tex) za odsjeke koji ga traže** _(gumb, editor-427, približno)_ → Zatvara se izbornik. U glavnom dijelu (izvan teksta): dodano «1». Obavijest: «Preuzimanje radi u objavljenom artefaktu. Zapis je složen (…». Element nestaje nakon klika [snimka](snimke/E0220-poslije.png)
- **Pošalji doradu** _(gumb, editor-452)_ → Otvara se dijalog «Pošalji doradu na pregled»; polja: «Poruka mentoru (neobavezno): na što želite komentar i što j…», «npr. Molim komentar na teorijski okvir. Analizu još pišem.»; gumbi: «Odustani», «Pošalji». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0159-poslije.png)
- **Prečaci** _(naslov, editor-453)_ → Otvara se dijalog «Prečaci»; gumbi: «Zatvori». Zatvara se izbornik. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…» [snimka](snimke/E0237-poslije.png)
- **Prilagodi alatnu traku** _(naslov, editor-454)_ → Otvara se dijalog «Prilagodi alatnu traku»; gumbi: «Ikone», «Ikone i riječi», «Riječi», «←» i još 4. Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0235-poslije.png)

### Ostalo (6)

- **Potvrda** _(gumb, editor-31, približno)_ → vidljivo tek nakon klika «Naredbe» (E0037): U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenj… [snimka](snimke/E0037-poslije.png)
- **Fraze** _(gumb, editor-75)_ → Otvara se dijalog «Fraze»; gumbi: «Uvod i cilj», «Pregled literature», «Argument», «Ograda» i još 8. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti) [snimka](snimke/E0247-poslije.png)
- **Komentar uz označeni tekst** _(title, editor-270)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite dio teksta unutar jednog odlomka.». Element nestaje nakon klika [snimka](snimke/E0253-poslije.png)
- **Preskoči na tekst rada** _(poveznica, editor-285)_ → Pomiče prikaz (scroll glavno: 28→1700) (element zaklonjen: ništa; kliknuto programski) [snimka](snimke/E0001-poslije.png)
- **Upišite naredbu, poglavlje ili izvor** _(placeholder, editor-447)_ → vidljivo tek nakon klika «Naredbe» (E0037): U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenj… [snimka](snimke/E0037-poslije.png)
- **Naredba, poglavlje ili izvor** _(aria-label, editor-448)_ → vidljivo tek nakon klika «Naredbe» (E0037): U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenj… [snimka](snimke/E0037-poslije.png)

## Nedostupne stavke (183)

- **Ukloni poveznicu** _(gumb, editor-3, acad.js › b())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Uredi u Dijelovima rada** _(gumb, editor-4, acad.js › fmPaint())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Grafikon iz tablice: stupci** _(gumb, editor-6, acad.js › ent())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Grafikon iz tablice: linija** _(gumb, editor-7, acad.js › ent())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Promijeni stanje poglavlja** _(title, editor-16, app.js › Struktura)_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Zatvori panel** _(aria-label, editor-21, app.js › Literatura)_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Jedna rečenica o svrsi poglavlja** _(placeholder, editor-23, app.js › panelNacrt())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **npr. 30. 11. 2026.** _(placeholder, editor-24, app.js › panelCmt())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **Tekst koji bi zamijenio označeno** _(placeholder, editor-26, app.js › panelCmt())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **Sažetak, 150 do 300 riječi** _(placeholder, editor-28, app.js › panelRad())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **npr. alat za provjeru pravopisa** _(placeholder, editor-29, app.js › panelRad())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **npr. 14 ili 14-16** _(placeholder, editor-30, app.js › edClick())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **Vrati u uređivanje (samo prototip)** _(gumb, editor-32, app.js › Literatura)_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Zatraži doradu** _(gumb, editor-42, app.js › panelCmt())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Prihvati rad** _(gumb, editor-43, app.js › panelCmt())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Potvrda o predaji** _(gumb, editor-51, app.js › panelRad())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Otvori Literaturu** _(gumb, editor-58, app.js › edClick())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Sljedeće mjesto ›** _(gumb, editor-60, app.js › edClick())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Poveži u Literaturi** _(gumb, editor-61, app.js › edClick())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Označi [izvor]** _(gumb, editor-63, app.js › edClick())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Zahtjev za doradu** _(naslov, editor-73, app.js › panelCmt())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (naslov dijaloga/odjeljka koji nije otvoren)
- **Za provjeru [?]** _(gumb, editor-76, app.js › Za provjeru)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Glavna tvrdnja rada** _(label, editor-87, app.js › panelNacrt())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **Prijedlog izmjene (nije obvezno)** _(label, editor-90, app.js › panelCmt())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **Pravilo uz komentar** _(label, editor-91, app.js › panelCmt())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **Ključne riječi (3 do 5, odvojene zarezom)** _(label, editor-92, app.js › panelRad())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **Koji alati** _(label, editor-94, app.js › panelRad())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **Za što** _(label, editor-95, app.js › panelRad())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **bez pravila** _(izbornik, editor-97, app.js › panelCmt())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Nastavite razgovor u istoj svrsi** _(placeholder, editor-99, assist.js › wdiff())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **Odspoji ključ** _(gumb, editor-100, assist.js › pick())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Odjavi pretplatu** _(gumb, editor-102, assist.js › pick())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Tko osigurava AI** _(naslov, editor-110, assist.js › wdiff())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (naslov dijaloga/odjeljka koji nije otvoren)
- **Ova izmjena dira navod ili fusnotu, pa je pomoćnik ne unosi** _(title, editor-115, assist2.js › hk())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Ukloni ih i pošalji** _(gumb, editor-116, assist2.js › pii())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Pošalji svejedno** _(gumb, editor-117, assist2.js › pii())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Prihvati sve** _(gumb, editor-118, assist2.js › hk())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Odbij sve** _(gumb, editor-119, assist2.js › hk())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Dodaj u Izvore** _(gumb, editor-120, assist2.js › hk())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Google Scholar** _(poveznica, editor-121, assist2.js › hk())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Hrčak** _(poveznica, editor-122, assist2.js › hk())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **CROSBI** _(poveznica, editor-123, assist2.js › hk())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Svrhe za ovaj zadatak** _(naslov, editor-124, assist2.js › statement())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (naslov dijaloga/odjeljka koji nije otvoren)
- **Pročitao/la sam izjavu i potvrđujem da je točna** _(label, editor-125, assist2.js › statement())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **Objasni kao studentu prve godine** _(alat, editor-126, assist2.js › ruleSrc())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Pokaži redom ›** _(gumb, editor-127, comments2.js › chip())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **ukloni mjesto** _(gumb, editor-134, comments2.js › chip())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Potvrdi rješenje** _(gumb, editor-136, comments2.js › chip())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Vrati studentu** _(gumb, editor-137, comments2.js › chip())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Više ▾** _(gumb, editor-142, comments2.js › chip())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **spremi kao čest komentar** _(label, editor-143, comments2.js › chip())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **Kliknite za promjenu cilja poglavlja** _(title, editor-158, features.js › Struktura)_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Promijeni rok poglavlja** _(title, editor-159, features.js › Struktura)_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Radnje nad poglavljem** _(aria-label, editor-160, features.js › Struktura)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Pitaj asistenta…** _(placeholder, editor-164, features.js › flagsOf())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **Pitanje još nije zapisano.** _(placeholder, editor-165, features.js › flagsOf())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **Svrha nije zapisana · zapišite što poglavlje radi u argumentu** _(placeholder, editor-166, features.js › flagsOf())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **Citat ili Vaša bilješka iz izvora** _(placeholder, editor-171, features.js › flagsOf())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **str.** _(placeholder, editor-172, features.js › flagsOf())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **Ključne riječi, odvojene zarezom** _(placeholder, editor-174, features.js › stage())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **Keywords, comma separated** _(placeholder, editor-176, features.js › stage())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **npr. izrada autora** _(placeholder, editor-178, features.js › Što Ductura podcrtava dok pišete)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **Zalijepite tekst. Odlomke odvojite praznim retkom.** _(placeholder, editor-180, features.js › Uvoz postojećeg teksta)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **Idi tamo** _(gumb, editor-183, features.js › headEnd())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Zaustavi** _(gumb, editor-185, features.js › headEnd())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Stavi u navodnike** _(gumb, editor-186, features.js › markRange())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Potvrdi uz obrazloženje** _(gumb, editor-187, features.js › markRange())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Otvori pojmovnik** _(gumb, editor-188, features.js › hintPop())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Dodaj navod** _(gumb, editor-189, features.js › tn())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Umetni kostur FPZG** _(gumb, editor-190, features.js › Struktura)_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Ponovno otvori obavijest zadatka** _(gumb, editor-193, features.js › flagsOf())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Promijeni pomoć u tekstu** _(gumb, editor-194, features.js › flagsOf())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Otvori zaključak** _(gumb, editor-195, features.js › flagsOf())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Predaj etapu** _(gumb, editor-203, features.js › stage())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Predaj ponovno** _(gumb, editor-204, features.js › stage())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Vrati s napomenom** _(gumb, editor-206, features.js › stage())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **+ Dodaj dogovor** _(gumb, editor-207, features.js › stage())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Složi ponovno** _(gumb, editor-209, features.js › stage())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Ukloni prikaz** _(gumb, editor-214, features.js › Što Ductura podcrtava dok pišete)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Preuzmi** _(gumb, editor-217, features.js › Predajni paket)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Preuzmi Word (.docx)** _(gumb, editor-222, features.js › Summary)_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Prije prve rečenice** _(naslov, editor-232, features.js › Prije prve rečenice)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (naslov dijaloga/odjeljka koji nije otvoren)
- **Kako se pojam shvaća u ovom radu** _(label, editor-238, features.js › flagsOf())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **Drugi nazivi koje ne koristite, odvojeni zarezom** _(label, editor-239, features.js › flagsOf())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **Naslov (ide iznad prikaza)** _(label, editor-242, features.js › Što Ductura podcrtava dok pišete)_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **Izvor (ide ispod prikaza)** _(label, editor-243, features.js › Što Ductura podcrtava dok pišete)_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **Ćelije: svaki redak u novi red, stupci odvojeni znakom |. Prvi redak …** _(label, editor-244, features.js › Što Ductura podcrtava dok pišete)_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **Slika (do 400 KB)** _(label, editor-245, features.js › Što Ductura podcrtava dok pišete)_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **DOI, ISBN ili poveznica** _(label, editor-246, features.js › Brzi izvor)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **Ili datoteka (.txt)** _(label, editor-250, features.js › Uvoz postojećeg teksta)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **Poruka mentoru (neobavezno): što ste promijenili i zašto** _(label, editor-251, features.js › Pošalji doradu na pregled)_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **Sinteza novim riječima** _(alat, editor-252, features.js › ed())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **paste** _(alat, editor-253, features.js › partsOf())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Prikaz ▾** _(gumb, editor-255, index.html)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Navod (ili upišite @)** _(title, editor-265, index.html)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Dodajte izvor i odmah ga citirajte** _(title, editor-266, index.html)_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Tablica, slika, fusnota, unakrsna referenca, inačica odlomka** _(title, editor-267, index.html)_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Akademske fraze (ili upišite /fraza)** _(title, editor-268, index.html)_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Za provjeru: nastavite pisati, vratite se poslije** _(title, editor-269, index.html)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Pomoć u tekstu, izgled lista, stil citiranja** _(title, editor-272, index.html)_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Mirni način** _(aria-label, editor-273, index.html)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Kako vidi nastavnik Nastavnik** _(gumb, editor-279, index.html)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Umetni ▾** _(gumb, editor-281, index.html)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Pretvori ▾** _(gumb, editor-282, index.html)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **npr. 20. 11. 2026. u 12:30** _(placeholder, editor-296, mentor2.js › Vremenska crta rada)_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **npr. struktura poglavlja 5 i izbor izvora** _(placeholder, editor-297, mentor2.js › Vremenska crta rada)_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **Predloži drugi termin** _(gumb, editor-300, mentor2.js › status())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Potvrđujem** _(gumb, editor-301, mentor2.js › status())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Imam primjedbu** _(gumb, editor-302, mentor2.js › status())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Promijeni stanje** _(gumb, editor-304, mentor2.js › status())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **+ Pitanje** _(gumb, editor-306, mentor2.js › status())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Predloženi termin** _(label, editor-318, mentor2.js › Vremenska crta rada)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **O čemu želite razgovarati** _(label, editor-319, mentor2.js › Vremenska crta rada)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **Priloži pripremu za konzultacije (što je napravljeno, što je otvoreno)** _(label, editor-320, mentor2.js › Vremenska crta rada)_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **ritam unosa** _(aria-label, editor-321, mentor3.js › rhythm())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Korak nastanka** _(aria-label, editor-322, mentor3.js › Podrijetlo teksta)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Promijeni pragove** _(gumb, editor-323, mentor3.js › Podrijetlo teksta)_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Boja ćelije ›** _(gumb, editor-334, more2.js › ctxMenu())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Boja zaglavlja ›** _(gumb, editor-335, more2.js › ctxMenu())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Obriši zadatak** _(aria-label, editor-343, plus.js › Ravnoteža poglavlja)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Radni naslov, može se mijenjati** _(placeholder, editor-344, plus.js › Započnite rad)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **npr. Kako je čitanje naglas povezano s razvojem rječnika u prvim razr…** _(placeholder, editor-345, plus.js › Pitanje rada)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **Stvori kostur** _(gumb, editor-349, plus.js › Kostur rada)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Započnite rad** _(naslov, editor-352, plus.js › Započnite rad)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (naslov dijaloga/odjeljka koji nije otvoren)
- **Kostur rada** _(naslov, editor-353, plus.js › Kostur rada)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (naslov dijaloga/odjeljka koji nije otvoren)
- **Otvori potvrdu** _(title, editor-354, proofs.js › thumbs())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Prethodna stranica** _(aria-label, editor-355, proofs.js › Potvrda iz izvora)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Sljedeća stranica** _(aria-label, editor-356, proofs.js › Potvrda iz izvora)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Doslovni tekst navoda** _(placeholder, editor-357, proofs.js › Potvrda iz izvora)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **npr. 14** _(placeholder, editor-358, proofs.js › Potvrda iz izvora)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **Bilješka (nije obvezno)** _(placeholder, editor-359, proofs.js › Potvrda iz izvora)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **Isječak izvora** _(alt, editor-360, proofs.js › Priložena potvrda)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Nađi u PDF-u** _(gumb, editor-364, proofs.js › Potvrda iz izvora)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Cijela slika** _(gumb, editor-365, proofs.js › Potvrda iz izvora)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Spremi isječak** _(gumb, editor-366, proofs.js › Potvrda iz izvora)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Ukloni potvrdu** _(gumb, editor-367, proofs.js › Priložena potvrda)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Priložena potvrda** _(naslov, editor-369, proofs.js › Priložena potvrda)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (naslov dijaloga/odjeljka koji nije otvoren)
- **Stranica u izvoru** _(label, editor-370, proofs.js › Potvrda iz izvora)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **Započni rad u tri koraka** _(gumb, editor-375, rail.js › Struktura)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **pri** _(alat, editor-387, rail.js › ed())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Ne javljaj ovu vrstu** _(gumb, editor-392, review2.js › hints())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Cijeli rad i provjere predaje** _(gumb, editor-393, review2.js › hints())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Povucite za promjenu veličine** _(title, editor-397, rich.js › isNum())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Izreži** _(gumb, editor-399, rich.js › Izreži sliku)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Osvježi prijevod** _(gumb, editor-400, rich.js › absKey())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Izreži sliku** _(naslov, editor-401, rich.js › Izreži sliku)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (naslov dijaloga/odjeljka koji nije otvoren)
- **Provjere cijelog rada i pravila** _(gumb, editor-405, right.js › vPre())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **src** _(alat, editor-408, right.js › ed())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Profil pravila** _(naslov, editor-410, rules.js › Profil pravila)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (naslov dijaloga/odjeljka koji nije otvoren)
- **npr. Bell, 1973** _(placeholder, editor-411, sources2.js › reqPos())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **Prepišite rečenicu iz isječka; kasnije je povučete u tekst s navodom …** _(placeholder, editor-413, sources2.js › Pregled literature)_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **Povuci zahtjev** _(gumb, editor-415, sources2.js › reqPos())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Odbaci** _(gumb, editor-418, sources2.js › srcParts())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **+ Obvezni izvor** _(gumb, editor-419, sources2.js › srcParts())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Konzultirana literatura** _(naslov, editor-422, sources2.js › Konzultirana literatura)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (naslov dijaloga/odjeljka koji nije otvoren)
- **Citirano prema (ako izvornik niste čitali)** _(label, editor-423, sources2.js › reqPos())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **Nije citiran: ostavi u popisu kao konzultiranu literaturu** _(label, editor-424, sources2.js › line())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **Citat za bilješku iz čitanja (nije obvezno)** _(label, editor-425, sources2.js › Pregled literature)_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **U redu je ovako** _(gumb, editor-426, stem.js › qMsg())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Popis ispisa** _(naslov, editor-428, stem.js › blk())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (naslov dijaloga/odjeljka koji nije otvoren)
- **Zapis (LaTeX); možete ga i sami upisati** _(label, editor-429, stem.js › inCode())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **Procjena prema broju riječi. Točan broj stranice daje Word pri izvozu.** _(title, editor-432, text2.js › gutter())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **npr. broj sati iz kurikuluma za 2. razred** _(placeholder, editor-433, text2.js › holePop())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **npr. https://… ili Kurikulum, str. 12** _(placeholder, editor-434, text2.js › holePop())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (polje je vjerojatno u dijalogu/stanju koje nije otvoreno ili u uvjetnom prikazu)
- **Otvori Asistenta** _(gumb, editor-436, text2.js › own())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Pokaži u literaturi** _(gumb, editor-437, text2.js › Što znače oznake u tekstu)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Spremi bilješku** _(gumb, editor-438, text2.js › holePop())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Provjereno, ukloni oznaku** _(gumb, editor-439, text2.js › holePop())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Zapravo treba izvor** _(gumb, editor-440, text2.js › holePop())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Otvori poveznicu** _(poveznica, editor-441, text2.js › holePop())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Potvrda iz izvora i citirano prema** _(naslov, editor-442, text2.js › card())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (naslov dijaloga/odjeljka koji nije otvoren)
- **Što treba provjeriti** _(label, editor-444, text2.js › holePop())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **Gdje (poveznica ili naziv dokumenta)** _(label, editor-445, text2.js › holePop())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (natpis polja u dijalogu/stanju koje nije otvoreno)
- **Ukloni oznaku** _(aria-label, editor-451, toolbar2.js › extra())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **undo** _(alat, editor-458, toolbar2.js › fake())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **comment** _(alat, editor-459, toolbar2.js › fake())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **findOpen** _(alat, editor-460, toolbar2.js › fake())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Pokaži u tekstu** _(title, editor-466, tools.js › top())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Pokaži navode ›** _(gumb, editor-467, tools.js › norm())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **+ Bilješka s konzultacija** _(gumb, editor-471, tools.js › initTts())_ — nema ga ni u WEB-u (pregled razlike); tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Složi ponovno iz rada** _(gumb, editor-473, tools.js › Kostur za obranu)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (dinamički/uvjetni prikaz, tipkovnički prečac ili rubno stanje)
- **Prije i poslije** _(naslov, editor-476, tools.js › openC())_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (naslov dijaloga/odjeljka koji nije otvoren)
- **Sesija je gotova** _(naslov, editor-477, tools.js › Sesija je gotova)_ — tekst se ne pojavljuje ni u jednom dosegnutom stanju prototipa (naslov dijaloga/odjeljka koji nije otvoren)

## Elementi iz preglednika koji nisu na popisu (542)

- **Kako vidi nastavnik** _(alatna traka, S00, E0003)_ → U lijevi panel: uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena komentara, …», «Što još (4)». U desni panel: dodano «+ Preporuči i…
- **▾** _(alatna traka, S03, E0012)_ → Otvara se izbornik/skočni prozor sa stavkama: «Boja #fba7a7», «Boja #fbcea7», «Boja #fbeaa7», «Boja #d1fba7» i još 49
- **Privatna bilješka** _(alatna traka, S02, E0013)_ → Obavijest: «Najprije označite tekst u radu, unutar jednog odlomka.»
- **?** _(alatna traka, S01, E0021)_ → U lijevi panel: dodano «108 / 2 000 riječi · još 0 dana»; uklonjeno «140 / 2 000 riječi · još 0 dana». U desni panel: dodano «U OVOM POGLAVLJU (0)», «U ovom po…
- **▾** _(alatna traka, S00, E0022)_ → Otvara se izbornik/skočni prozor sa stavkama: «Navod @», «Novi izvor dodaj i odmah citiraj», «Tablica s brojem i izvorom», «Slika s brojem, naslovom i izvorom»…
- **? 2** _(alatna traka, S00, E0026)_ → U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (1)», «OSTALI IZVORI (4)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «NAVODI BEZ IZVO…
- **▾** _(alatna traka, S00, E0032)_ → Otvara se izbornik/skočni prozor sa stavkama: «Pomoć u tekstu koliko upozorenja želite», «Bijeli ✓», «Tamni», «Tamna ✓» i još 19. U alatna traka: dodano «Sprem…
- **▾** _(alatna traka, S01, E0034)_ → Otvara se izbornik/skočni prozor sa stavkama: «Pregled ispisa A4 po FPZG-u», «Kopiraj tekst rada», «LaTeX (.tex) za odsjeke koji ga traže». U alatna traka: dod…
- **ZAHTJEVI RADA FPZG · opći akademski rad 4 za riješiti · 2 o…** _(lijevi panel, S02, E0039)_ → U lijevi panel: dodano «Službene tehničke provjere», «provjereno 28. 06. 2026.», «Promijeni profil», «Fakultet traži, provjerava Ductura» i još 22. U alatna tr…
- **Sklopi sve** _(lijevi panel, S01, E0041)_ → U lijevi panel: dodano «Rasklopi sve», «▸»; uklonjeno «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 2. Oblikovanje/oznake u listu se mijenja…
- **Što još (4)** _(lijevi panel, S03, E0042)_ → U lijevi panel: dodano «Sakrij ostalo», «2 mjesta za provjeru, prvo u 1. Uvod. Dok stoje, rad se ne …», «Poglavlje 3. Analiza je prazno.», «1 navod nije poveza…
- **Nit rada ▸** _(lijevi panel, S00, E0063)_ → U lijevi panel: dodano «▾», «Redovito čitanje naglas u prvim razredima povezano je s već…», «U radu nema oznaka hipoteza (H1, H2…). Ako ih rad ima, ozna…»; ukl…
- **Rokovi ▸** _(lijevi panel, S01, E0065)_ → U lijevi panel: dodano «▾», «!», «Rok dorade», «24. 11. 2026. · prošao · traži mentor» i još 2; uklonjeno «▸». U alatna traka: dodano «Spremljeno na ovom uređa…
- **140 / 2 000 riječi · još 0 dana** _(lijevi panel, S03, E0066)_ → U lijevi panel: dodano «▾», «Opseg», «140 / 2 000 do 2 500», «Stranice» i još 19; uklonjeno «▸». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužite…
- **često se opisuje kao** _(glavni dio (list), S02, E0075)_ → U desni panel: dodano «čeka doradu», «runda 1 · rok 24. 11. 2026.», «Stanje rada ›», «+ Opći komentar» i još 24; uklonjeno «+ Preporuči izvor», «Pregled litera…
- **on** _(glavni dio (list), S01, E0077)_ → U glavnom dijelu (izvan teksta): dodano «1», «Prevodi automatski kad promijenim sažetak ili ključne riječ…», «3»; uklonjeno «Prevodi automatski kad promijenim …
- **(Autor C, 2017: 7)** _(glavni dio (list), S02, E0079)_ → Otvara se izbornik/skočni prozor sa stavkama: «Zatraži potvrdu». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Spre…
- **Za provjeru** _(glavni dio (list), S01, E0080)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Po…
- **Za provjeru** _(glavni dio (list), S00, E0082)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 27→1918) (element zaklonjen: ništa; kliknuto programski)
- **[provjeri]** _(glavni dio (list), S02, E0083)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Pomiče prikaz (scroll glavno: 0→1702) (element zaklonjen…
- **Pregled** _(desni panel, S00, E0084)_ → U desni panel: dodano «IMA POSLA», «!», «Provjere u tekstu», «duge rečenice, tvrdnje bez izvora, razgovorni izrazi» i još 16; uklonjeno «+ Izvor», «Uvezi», «NA…
- **Izvori** _(desni panel, S01, E0085)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **redovito zajedničko čitanje proširuje rječnik djeteta** _(glavni dio (list), S02, E0087)_ → U desni panel: dodano «čeka doradu», «runda 1 · rok 24. 11. 2026.», «Stanje rada ›», «+ Opći komentar» i još 24; uklonjeno «+ Preporuči izvor», «Pregled litera…
- **Mentor** _(desni panel, S00, E0088)_ → U desni panel: dodano «Stanje rada», «Rad je kod Vas: dorada», «rok 24. 11. 2026. (prije 6 dana) · 2 obvezna komentara otvo…», «Sljedeća etapa: Prvo poglavlje»…
- **Asistent** _(desni panel, S01, E0089)_ → U desni panel: dodano «AI osigurava», «Fakultet», «Promijeni», «AI je dobrovoljan. Tekst odlazi pružatelju tek kad pokrenet…» i još 18; uklonjeno «+ Izvor», «U…
- **(Autor A, 2019b)** _(glavni dio (list), S02, E0092)_ → Otvara se izbornik/skočni prozor sa stavkama: «Zatraži potvrdu». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Spre…
- **(Autor B, 2021)** _(glavni dio (list), S02, E0096)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Pomiče prikaz (scroll glavno: 0→2200) (element zaklonjen…
- **Autor C (2017) Jezični razvoj u školi** _(desni panel, S01, E0097)_ → U desni panel: dodano «knjiga», «u radu 1× ›», «Uredi», «Ukloni» i još 9. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonj…
- **(MZO, 2023)** _(glavni dio (list), S02, E0100)_ → Otvara se izbornik/skočni prozor sa stavkama: «Zatraži potvrdu». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Spre…
- **[izvor]** _(glavni dio (list), S02, E0103)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Pomiče prikaz (scroll glavno: 0→2178) (element zaklonjen…
- **MZO (2023) Kurikulum nastavnoga predmeta Hrvatski jezik** _(desni panel, S00, E0105)_ → U desni panel: dodano «institucijski autor», «u radu 1× ›», «Uredi», «Ukloni» i još 9. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređa…
- **OSTALI IZVORI (4)** _(desni panel, S01, E0106)_ → U desni panel: dodano «Autor A (2019b)», «Naslov knjige», «1×», «Citiraj» i još 10. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spoje…
- **Autor A (2019a) Čitanje naglas u razrednoj nastavi** _(desni panel, S03, E0114)_ → U desni panel: dodano «članak», «nije citirano», «Uredi», «Ukloni» i još 6. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklo…
- **2 za provjeru** _(alatna traka, S01, E0117)_ → Otvara se dijalog «Za provjeru»; gumbi: «! Poglavlje 1 …čitanja u nastavi treba još provjeriti [prov…», «! Poglavlje 4 …pomaže, ali se razlikuju u procjeni kol…
- **Boja #fba7a7** _(izbornik, S06, E0121)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **148 / 2 000 riječi · još 0 dana** _(lijevi panel, S07, E0123)_ → U lijevi panel: dodano «▾», «Opseg», «148 / 2 000 do 2 500», «Stranice» i još 19; uklonjeno «▸». Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **Boja #fbcea7** _(izbornik, S06, E0126)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **108 / 2 000 riječi · još 0 dana** _(lijevi panel, S09, E0129)_ → U lijevi panel: dodano «▾», «Opseg», «108 / 2 000 do 2 500», «Stranice» i još 19; uklonjeno «▸». Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **Boja #fbeaa7** _(izbornik, S06, E0131)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **OSTALI IZVORI (5)** _(desni panel, S09, E0133)_ → U desni panel: dodano «Autor A (2019b)», «Naslov knjige», «1×», «Citiraj» i još 13. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spoje…
- **Autor C (2017) Jezični razvoj u školi** _(izbornik, S08, E0134)_ → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+16 znako…
- **Boja #d1fba7** _(izbornik, S06, E0136)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Autor A (2019a) Čitanje naglas u razrednoj** _(izbornik, S08, E0138)_ → Zatvara se izbornik. Tekst u listu se mijenja (+17 znakova): dodano «(Autor A, 2019a) Čitanje naglas i razvoj rječnika u prvim r…»; uklonjeno «Čitanje naglas i…
- **Boja #a7fbd1** _(izbornik, S06, E0141)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **MZO (2023) Kurikulum nastavnoga predm** _(izbornik, S08, E0142)_ → Zatvara se izbornik. Tekst u listu se mijenja (+12 znakova): dodano «(MZO, 2023) Čitanje naglas i razvoj rječnika u prvim razred…»; uklonjeno «Čitanje naglas i…
- **Tablica s brojem i izvorom** _(izbornik, S10, E0143)_ → Zatvara se izbornik. U lijevi panel: dodano «5 za riješiti · 2 označavate sami · 0 u redu», «Tablica ili slika 1 ›», «Prikazi i fusnote (1)»; uklonjeno «4 za r…
- **Boja #a7f4fb** _(izbornik, S06, E0146)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **2 mjesta za provjeru idi na sljedeće** _(izbornik, S13, E0148)_ → Zatvara se izbornik. U desni panel: dodano «1. Uvod», «U OVOM POGLAVLJU (1)», «OSTALI IZVORI (4)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli ra…
- **Odloži označeni tekst** _(izbornik, S12, E0149)_ → Zatvara se izbornik. U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «Odloženo (2)», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›»…
- **Boja #a7cafb** _(izbornik, S06, E0150)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Fusnota objašnjenje na dnu** _(izbornik, S10, E0151)_ → Otvara se dijalog «Fusnota»; polja: «Tekst fusnote (samo objašnjenje, bez citiranja)»; gumbi: «Odustani», «Umetni». Zatvara se izbornik. Oblikovanje/oznake u l…
- **Rečenica gore Alt+↑** _(izbornik, S12, E0153)_ → Zatvara se izbornik. Obavijest: «Rečenica je već prva u odlomku.». Element nestaje nakon klika
- **Boja #caa7fb** _(izbornik, S06, E0155)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Rečenica dolje Alt+↓** _(izbornik, S12, E0157)_ → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen», «označeno: 32 riječi». Tekst u list…
- **Boja #fba7ed** _(izbornik, S06, E0160)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Fraza /fraza** _(izbornik, S10, E0161)_ → Otvara se dijalog «Fraze»; gumbi: «Uvod i cilj», «Pregled literature», «Argument», «Ograda» i još 8. Zatvara se izbornik. Oblikovanje/oznake u listu se mijenja…
- **OSTALI IZVORI (3)** _(desni panel, S14, E0163)_ → U desni panel: dodano «Autor B (2021)», «Naslov članka», «Citiraj», «Autor C (2017)» i još 6. Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **Boja #f56666** _(izbornik, S06, E0164)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Posebni znak „ ” … ° ×** _(izbornik, S10, E0168)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Element nestaje nakon klika
- **Boja #f5a966** _(izbornik, S06, E0169)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Označeno u fusnotu** _(izbornik, S12, E0170)_ → Zatvara se izbornik. U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «Prikazi i fusnote (1)», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za prov…
- **Pomoć u tekstu koliko upozorenja želite** _(izbornik, S16, E0171)_ → Otvara se dijalog «Što Ductura podcrtava dok pišete»; polja: «Porijeklo teksta Zalijepljeni tekst dok ga ne parafrazirate…», «Tvrdnje bez izvora Rečenice o ist…
- **Prijelom stranice novi list u Wordu** _(izbornik, S10, E0172)_ → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+24 znako…
- **Boja #f5d866** _(izbornik, S06, E0173)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Oblik rečenica duljine u odlomku** _(izbornik, S12, E0174)_ → Element nestaje nakon klika
- **Bijeli ✓** _(izbornik, S16, E0175)_ → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijen…
- **Boja #adf566** _(izbornik, S06, E0178)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Tamni** _(izbornik, S16, E0179)_ → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijen…
- **Poveznica na označeni tekst** _(izbornik, S10, E0180)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji postaje poveznica.». Element nestaje nakon klika
- **Tamna ✓** _(izbornik, S16, E0182)_ → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijen…
- **Boja #66f5ad** _(izbornik, S06, E0184)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Svijetla** _(izbornik, S16, E0186)_ → Zatvara se izbornik. Mijenja se tema/klase stranice (||light). Element nestaje nakon klika
- **Boja #66e9f5** _(izbornik, S06, E0187)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Manji tekst** _(izbornik, S16, E0189)_ → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijen…
- **Boja #66a1f5** _(izbornik, S06, E0191)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Veći tekst 100 %** _(izbornik, S16, E0192)_ → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijen…
- **Boja #a166f5** _(izbornik, S06, E0196)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Boja #f566dd** _(izbornik, S06, E0200)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **U fusnotu** _(ostalo, S12, E0201)_ → Zatvara se izbornik. U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «Prikazi i fusnote (1)», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za prov…
- **Boja #e83030** _(izbornik, S06, E0204)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Odloži** _(ostalo, S12, E0205)_ → Zatvara se izbornik. U lijevi panel: dodano «Za provjeru 1 ›», «1 za popraviti», «Odloženo (2)», «108 / 2 000 riječi · još 0 dana»; uklonjeno «Za provjeru 2 ›»…
- **Čisti tekst Ctrl+Alt+H** _(izbornik, S16, E0206)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Savjeti su skriveni. Obvezno i komentari mentora ostaju. Ct…». Element n…
- **Marker ▾** _(ostalo, S12, E0208)_ → Element nestaje nakon klika (element zaklonjen: button; kliknuto programski)
- **Boja #e88630** _(izbornik, S06, E0210)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Rub lista s oznakama ✓** _(izbornik, S16, E0212)_ → Zatvara se izbornik. Element nestaje nakon klika
- **Pomoćnik ▾** _(ostalo, S12, E0213)_ → Element nestaje nakon klika (element zaklonjen: button; kliknuto programski)
- **Boja #e8c330** _(izbornik, S06, E0214)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Boja #8ce830** _(izbornik, S06, E0218)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Pravopis učitava se** _(izbornik, S16, E0219)_ → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Obavijest: «Pravopis je isključen.»…
- **Boja #30e88c** _(izbornik, S06, E0223)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **List podijeljen na stranice ✓** _(izbornik, S16, E0225)_ → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijen…
- **Boja #30d9e8** _(izbornik, S06, E0226)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Boja #307de8** _(izbornik, S06, E0229)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Tablica umetni** _(ostalo, S21, E0231)_ → U alatna traka: dodano «Tablica ▾», «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+118 znakova): do…
- **Tipografija dok tipkam ✓ „ ” – …** _(izbornik, S16, E0232)_ → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijen…
- **Boja #7d30e8** _(izbornik, S06, E0233)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Boja #e830c9** _(izbornik, S06, E0236)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Fusnota umetni** _(ostalo, S21, E0238)_ → Otvara se dijalog «Fusnota»; polja: «Tekst fusnote (samo objašnjenje, bez citiranja)»; gumbi: «Odustani», «Umetni». U alatna traka: dodano «Sprema se…»; uklonj…
- **Boja #b62020** _(izbornik, S06, E0239)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Unakrsna referenca umetni** _(ostalo, S21, E0241)_ → Otvara se izbornik/skočni prozor sa stavkama: «1. Uvod», «2. Teorijski okvir», «2.1. Rječnik i fonološka svjesnost», «3. Analiza» i još 1. U alatna traka: doda…
- **Boja #b66620** _(izbornik, S06, E0242)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Boja #b69820** _(izbornik, S06, E0245)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Boja #6bb620** _(izbornik, S06, E0248)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Posebni znak „ ” … ° ×** _(ostalo, S21, E0250)_ → Otvara se izbornik/skočni prozor sa stavkama: «„», «”», «‚», «’» i još 24. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · posluži…
- **Isti raspored** _(dijalog, S22, E0251)_ → U glavnom dijelu (izvan teksta): dodano «1». Stanje elementa: aria-pressed false → true
- **Boja #20b66b** _(izbornik, S06, E0252)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Dvije razine** _(dijalog, S22, E0254)_ → Stanje elementa: aria-pressed false → true
- **Boja #20aab6** _(izbornik, S06, E0255)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Boja #205fb6** _(izbornik, S06, E0259)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **on** _(dijalog, S22, E0260)_ → U lijevi panel: dodano «73», «51», «51», «0» i još 1. Stanje elementa: označeno false → true. Fokus prelazi na polje input
- **Boja #5f20b6** _(izbornik, S06, E0262)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **on** _(dijalog, S22, E0263)_ → Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **on** _(lijevi panel, S23, E0265)_ → Element je onemogućen (disabled) u ovom stanju.
- **Provjeriti minimalan broj i vrstu izvora u uputi nastavnika.** _(lijevi panel, S23, E0266)_ → bez vidljive promjene
- **on** _(lijevi panel, S23, E0267)_ → Element je onemogućen (disabled) u ovom stanju.
- **! Za provjeru 2 mjesta s oznakom [?] ili [izvor]. Blokira p…** _(lijevi panel, S23, E0268)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→1564)
- **Boja #b6209d** _(izbornik, S06, E0269)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **on** _(dijalog, S22, E0270)_ → Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **Boja #7a1f1f** _(izbornik, S06, E0272)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **on** _(dijalog, S22, E0274)_ → U lijevi panel: uklonjeno «2 za popraviti», «2 za popraviti», «2 za popraviti», «1 za popraviti». Stanje elementa: označeno true → false. Fokus prelazi na polj…
- **Rješava izvoz (5)** _(lijevi panel, S23, E0275)_ → U lijevi panel: dodano «Ovo ne morate raditi sami.», «Provjeriti vanjsku i unutarnju naslovnu stranicu prema služ…», «Prednje stranice trebaju imati rimske bro…
- **Boja #7a491f** _(izbornik, S06, E0276)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Prozračno** _(dijalog, S22, E0277)_ → Stanje elementa: aria-pressed false → true
- **Rokovi i napomene (2)** _(lijevi panel, S23, E0278)_ → U lijevi panel: dodano «Opseg zadaje nastavnik u zadatku», «U ovom zadatku: 2 000 do 2 500 riječi. Sada 140.», «Posebne upute mentora, nositelja kolegija ili s…
- **Zbijeno** _(dijalog, S22, E0279)_ → U lijevi panel: dodano «Uvod2 za popraviti», «Teorijski okvir2 za popraviti», «Rječnik i fonološka svjesnost2 za popraviti», «Zaključak1 za popraviti»; uklonje…
- **Boja #7a681f** _(izbornik, S06, E0280)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Izvori pravila (4)** _(lijevi panel, S23, E0281)_ → U lijevi panel: dodano «Upute za pisanje akademskih radova na Fakultetu političkih …», «Pravila navođenja bibliografskih jedinica i citatnica na FP…», «Ocjena …
- **Rasklopljena** _(dijalog, S22, E0282)_ → Stanje elementa: aria-pressed false → true
- **Boja #4d7a1f** _(izbornik, S06, E0283)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Sklopljena** _(dijalog, S22, E0285)_ → U lijevi panel: dodano «Rasklopi sve», «▸»; uklonjeno «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 2. Stanje elementa: aria-pressed false →…
- **Boja #1f7a4d** _(izbornik, S06, E0286)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Riješi redom (2)** _(desni panel, S24, E0287)_ → U desni panel: dodano «Komentar 1 od 2», «Završi», «Što ste promijenili (ide mentoru uz doradu)», «Riješeno, dalje» i još 2; uklonjeno «čeka doradu», «runda 1 …
- **Samo u aktivnom** _(dijalog, S22, E0288)_ → U lijevi panel: uklonjeno «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 2. Stanje elementa: aria-pressed false → true
- **Više** _(desni panel, S24, E0289)_ → U desni panel: dodano «Povijest rundi», «Ispis za konzultacije», «Što sam promijenio/la», «Dnevnik». U alatna traka: dodano «Spremljeno na ovom uređaju · poslu…
- **Boja #1f737a** _(izbornik, S06, E0290)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **on** _(dijalog, S22, E0291)_ → U lijevi panel: uklonjeno «Prikazi i fusnote (0)», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **Boja #1f457a** _(izbornik, S06, E0294)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **često se opisuje kao** _(desni panel, S24, E0295)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Po…
- **Boja #451f7a** _(izbornik, S06, E0297)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **on** _(dijalog, S22, E0299)_ → U lijevi panel: uklonjeno «Odloženo (1)», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **Rasklopi sve** _(lijevi panel, S25, E0300)_ → U lijevi panel: dodano «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 2; uklonjeno «Rasklopi sve», «▸». Element nestaje nakon klika
- **Boja #7a1f6b** _(izbornik, S06, E0302)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Boja #ffffff** _(izbornik, S06, E0307)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Označi riješeno** _(desni panel, S24, E0308)_ → Otvara se dijalog «Riješeno bez izmjene odlomka»; polja: «Zašto tekst ostaje kakav jest? (neobavezno)», «Npr. službena definicija iz zakona.»; gumbi: «Odustani…
- **Sakrij ostalo** _(lijevi panel, S26, E0309)_ → U lijevi panel: dodano «Što još (4)»; uklonjeno «Sakrij ostalo», «2 mjesta za provjeru, prvo u 1. Uvod. Dok stoje, rad se ne …», «Poglavlje 3. Analiza je prazn…
- **on** _(dijalog, S22, E0310)_ → U lijevi panel: uklonjeno «Napredak», «▸», «140 / 2 000 riječi · još 0 dana». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **Boja #e6e6e6** _(izbornik, S06, E0311)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Boja #bfbfbf** _(izbornik, S06, E0316)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **redovito zajedničko čitanje proširuje rječnik djeteta** _(desni panel, S24, E0319)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Po…
- **Boja #8c8c8c** _(izbornik, S06, E0320)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **on** _(dijalog, S22, E0321)_ → U lijevi panel: uklonjeno «Rokovi», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **Boja #595959** _(izbornik, S06, E0325)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Boja #262626** _(izbornik, S06, E0329)_ → Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (tekst isti). Obavijest: «Označite tekst koji želite obojiti.». Element nestaje nakon klika
- **Označi riješeno** _(desni panel, S24, E0330)_ → Otvara se dijalog «Riješeno bez izmjene odlomka»; polja: «Zašto tekst ostaje kakav jest? (neobavezno)», «Npr. službena definicija iz zakona.»; gumbi: «Odustani…
- **skica** _(izbornik, S28, E0332)_ → bez vidljive promjene
- **Druga boja… bilo koja** _(izbornik, S06, E0334)_ → Zatvara se izbornik. Element nestaje nakon klika
- **on** _(dijalog, S22, E0335)_ → U lijevi panel: uklonjeno «Nit rada», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **u radu** _(izbornik, S28, E0336)_ → Stanje elementa: aria-pressed false → true
- **Uska** _(dijalog, S22, E0341)_ → Stanje elementa: aria-pressed false → true
- **+ cilj riječi** _(izbornik, S28, E0343)_ → Otvara se dijalog «Cilj poglavlja»; polja: «Broj riječi (prazno uklanja cilj)»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Mijenja se odabir u padajućem…
- **skica** _(izbornik, S30, E0344)_ → U glavnom dijelu (izvan teksta): dodano «1»
- **Srednja** _(dijalog, S22, E0345)_ → Stanje elementa: aria-pressed false → true
- **u radu** _(izbornik, S30, E0346)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). St…
- **+ rok** _(izbornik, S28, E0347)_ → Otvara se dijalog «Rok poglavlja»; polja: «Vaš rok za ovo poglavlje (prazno uklanja rok)», «npr. 22. 11.»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Mi…
- **Široka** _(dijalog, S22, E0349)_ → Stanje elementa: aria-pressed false → true
- **+ cilj riječi** _(izbornik, S30, E0354)_ → Otvara se dijalog «Cilj poglavlja»; polja: «Broj riječi (prazno uklanja cilj)»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Oblikovanje/oznake u listu se…
- **Plan poglavlja** _(izbornik, S32, E0356)_ → bez vidljive promjene
- **+ rok** _(izbornik, S30, E0358)_ → Otvara se dijalog «Rok poglavlja»; polja: «Vaš rok za ovo poglavlje (prazno uklanja rok)», «npr. 22. 11.»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Ob…
- **Moji zadaci** _(izbornik, S32, E0360)_ → bez vidljive promjene
- **skica** _(izbornik, S33, E0362)_ → U glavnom dijelu (izvan teksta): dodano «1»
- **Građa koja čeka (1)** _(izbornik, S32, E0363)_ → bez vidljive promjene
- **u radu** _(izbornik, S33, E0364)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). St…
- **Izvori u poglavlju (2)** _(izbornik, S32, E0366)_ → bez vidljive promjene
- **+ cilj riječi** _(izbornik, S33, E0369)_ → Otvara se dijalog «Cilj poglavlja»; polja: «Broj riječi (prazno uklanja cilj)»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Oblikovanje/oznake u listu se…
- **+ rok** _(izbornik, S33, E0370)_ → Otvara se dijalog «Rok poglavlja»; polja: «Vaš rok za ovo poglavlje (prazno uklanja rok)», «npr. 22. 11.»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Ob…
- **Što ovdje ide** _(izbornik, S35, E0371)_ → bez vidljive promjene
- **Plan poglavlja** _(izbornik, S35, E0376)_ → bez vidljive promjene
- **Moji zadaci** _(izbornik, S35, E0379)_ → bez vidljive promjene
- **Plan poglavlja** _(izbornik, S28, E0381)_ → bez vidljive promjene
- **Izvori u poglavlju (0)** _(izbornik, S35, E0383)_ → bez vidljive promjene
- **Moji zadaci** _(izbornik, S28, E0384)_ → bez vidljive promjene
- **Plan poglavlja** _(izbornik, S30, E0385)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **Građa koja čeka (1)** _(izbornik, S28, E0387)_ → bez vidljive promjene
- **Moji zadaci** _(izbornik, S30, E0388)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **Izvori u poglavlju (1)** _(izbornik, S28, E0390)_ → bez vidljive promjene
- **Građa koja čeka (1)** _(izbornik, S30, E0391)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **Što ovdje ide** _(izbornik, S33, E0393)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…»
- **Izvori u poglavlju (2)** _(izbornik, S30, E0395)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…»
- **Plan poglavlja** _(izbornik, S33, E0396)_ → bez vidljive promjene
- **Preimenuj** _(izbornik, S28, E0398)_ → Otvara se dijalog «Preimenuj»; polja: «Novi naslov poglavlja:»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Mijenja se odabir u padajućem popisu (blockSt…
- **Moji zadaci** _(izbornik, S33, E0400)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…»
- **Preimenuj** _(izbornik, S30, E0401)_ → Otvara se dijalog «Preimenuj»; polja: «Novi naslov poglavlja:»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (teks…
- **Izvori u poglavlju (0)** _(izbornik, S33, E0404)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **Preimenuj** _(izbornik, S33, E0412)_ → Otvara se dijalog «Preimenuj»; polja: «Novi naslov poglavlja:»; gumbi: «Odustani», «Spremi». Zatvara se izbornik. Oblikovanje/oznake u listu se mijenjaju (teks…
- **Pitaj mentora** _(izbornik, S28, E0415)_ → Otvara se dijalog «Pitanje mentoru»; polja: «Pitanje uz poglavlje „Uvod”», «Npr. je li ovaj okvir preširok?»; gumbi: «Odustani», «Pošalji». Zatvara se izbornik…
- **Pitaj mentora** _(izbornik, S30, E0417)_ → Otvara se dijalog «Pitanje mentoru»; polja: «Pitanje uz poglavlje „Teorijski okvir”», «Npr. je li ovaj okvir preširok?»; gumbi: «Odustani», «Pošalji». Zatvara …
- **Rokovi ▾** _(lijevi panel, S38, E0418)_ → U lijevi panel: dodano «▸»; uklonjeno «▾», «!», «Rok dorade», «24. 11. 2026. · prošao · traži mentor» i još 2. Element nestaje nakon klika. Pomiče prikaz (scro…
- **Pitaj mentora** _(izbornik, S33, E0426)_ → Otvara se dijalog «Pitanje mentoru»; polja: «Pitanje uz poglavlje „Analiza”», «Npr. je li ovaj okvir preširok?»; gumbi: «Odustani», «Pošalji». Zatvara se izbor…
- **! Provjere u tekstu duge rečenice, tvrdnje bez izvora, razg…** _(desni panel, S43, E0427)_ → U desni panel: dodano «‹ Pregled», «Provjere», «5 mjesta za pogledati. Ništa od ovoga ne blokira predaju.», «ZA PROVJERU (2)» i još 7; uklonjeno «IMA POSLA», «…
- **Riješi redom** _(desni panel, S45, E0429)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 0→1488)
- **Promijeni** _(desni panel, S46, E0432)_ → U desni panel: dodano «Zatvori», «Fakultet ima svoj ugovor s pružateljem. Vas ne košta ništa.…», «Osigurava fakultet, bez troška za Vas», «Fakultet» i još 26; …
- **Lektura pravopis i gramatika Vašeg teksta, izmjene su označ…** _(desni panel, S46, E0437)_ → U desni panel: dodano «‹ Svrhe», «Vaš tekst (označeni tekst ili odlomak s kursorom)», «Može i ovako», «Samo pravopis i interpunkcija» i još 3; uklonjeno «ČIME …
- **Prijevod prijevod ulomka izvora ili Vašeg sažetka** _(desni panel, S46, E0440)_ → U desni panel: dodano «‹ Svrhe», «Tekst za prijevod (označeni tekst ili odlomak s kursorom)», «Na koji jezik», «engleski» i još 4; uklonjeno «ČIME VAM POMOĆNIK…
- **Šavovi kraj jednog i početak sljedećeg poglavlja** _(desni panel, S43, E0442)_ → U desni panel: dodano «‹ Pregled», «Kraj jednog i početak sljedećeg poglavlja. Čita li se drugo…», «Kraj: 1. Uvod», «Rad se oslanja na tri skupine izvora, a po…
- **Pojmovnik pojmovi i kratice rada** _(desni panel, S43, E0445)_ → U desni panel: dodano «‹ Pregled», «Pojam definirate jednom. Ductura pazi da ga koristite tek n…», «rječnik», «Broj riječi koje dijete razumije i aktivno koris…
- **ETAPE · 2 OD 5 ODOBRENO** _(desni panel, S45, E0447)_ → U desni panel: dodano «Mentor: Nastavnik A. Mentor dobiva obavijest, a tekst se sp…», «✓», «Prijava teme», «odobreno 20. 10.» i još 12. U alatna traka: dodano …
- **Formatiranje podatke o izvoru složi u traženi oblik** _(desni panel, S46, E0449)_ → U desni panel: dodano «‹ Svrhe», «Podaci o izvoru», «Pružatelju se šalje samo tekst iz ovog polja i svrha. Ostat…», «Pošalji pomoćniku»; uklonjeno «ČIME VAM PO…
- **Isti raspored** _(dijalog, S47, E0450)_ → Stanje elementa: aria-pressed false → true
- **PORUKE** _(desni panel, S45, E0451)_ → U desni panel: dodano «Kratke poruke koje nisu komentar uz tekst. Ostaju uz rad.», «Pošalji». Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **KONZULTACIJE** _(desni panel, S45, E0454)_ → U desni panel: dodano «Termini», «Nema dogovorenih termina.», «Zatraži konzultacije», «Zapisnik (vide ga student i mentor)» i još 10. Oblikovanje/oznake u list…
- **Kartice** _(dijalog, S47, E0455)_ → Stanje elementa: aria-pressed false → true
- **Dohvati podatke** _(dijalog, S48, E0456)_ → U dijalogu: dodano «Upišite DOI, ISBN ili naslov.». U glavnom dijelu (izvan teksta): dodano «1»
- **Transkripcija uskoro snimka intervjua u tekst** _(desni panel, S46, E0457)_ → U desni panel: dodano «‹ Svrhe», «Transkripcija», «Transkripcija snimke traži poslužitelj i dolazi s njim. Dik…»; uklonjeno «ČIME VAM POMOĆNIK SMIJE POMOĆI», «…
- **KAKO MENTOR RADI** _(desni panel, S45, E0458)_ → U desni panel: dodano «Odgovaram unutar pet radnih dana. Šaljite cijela poglavlja,…». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spo…
- **NIJE UKLJUČENO ZA OVAJ ZADATAK (6)** _(desni panel, S46, E0462)_ → U desni panel: dodano «Objašnjenje pojma», «kratko objašnjenje koje sami provjerite u izvoru», «Brainstorming», «pomoćnik Vas pita, ne daje gotove ideje» i još…
- **Ikone** _(dijalog, S47, E0464)_ → Stanje elementa: aria-pressed false → true
- **IZJAVE, UVOZ I POVIJEST** _(desni panel, S45, E0465)_ → U desni panel: dodano «Uvoz postojećeg teksta», «Tekst napisan prije Ducture dobiva oznaku uvezeno i Vašu iz…», «Uvezi», «Izjava o korištenju AI-ja» i još 19. …
- **PRENESENO U RAD (0)** _(desni panel, S46, E0466)_ → U desni panel: dodano «Još ništa nije preneseno. Svaki prijenos bilježi se sa svrh…». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spo…
- **RAZGOVORI (0)** _(desni panel, S46, E0469)_ → U desni panel: dodano «Nastavnik razgovor vidi tek ako ga priložite izjavi pri sla…». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spo…
- **KORIŠTENJE U OVOM RADU** _(desni panel, S46, E0472)_ → U desni panel: dodano «Pomoćnik u ovom radu još nije korišten.». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Spre…
- **on** _(dijalog, S47, E0476)_ → Stanje elementa: označeno true → false
- **NAKON PREDAJE I OBRANA** _(desni panel, S45, E0480)_ → U desni panel: dodano «predano referadi», «kod povjerenstva», «zakazan termin obrane», «obranjeno» i još 4. Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **PROTOTIP** _(desni panel, S45, E0484)_ → U desni panel: dodano «Sve se čuva samo u ovom pregledniku. Učitavanje primjera br…», «Učitaj izmišljeni primjer rada», «Novi prazan rad», «Vrati početni primj…
- **on** _(dijalog, S47, E0486)_ → U desni panel: uklonjeno «Komentari2». Stanje elementa: označeno true → false
- **u radu 1× ›** _(desni panel, S50, E0487)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2147)
- **KRITERIJI OCJENE · 0 OD 6** _(desni panel, S45, E0488)_ → U desni panel: dodano «Tema, cilj i istraživačko pitanje», «još nije ocijenjeno», «Struktura i logika izlaganja», «još nije ocijenjeno» i još 9. U alatna traka…
- **citirano 1× ›** _(desni panel, S49, E0489)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2320)
- **Što još (3)** _(lijevi panel, S51, E0497)_ → U lijevi panel: dodano «Sakrij ostalo», «2 mjesta za provjeru, prvo u 1. Uvod. Dok stoje, rad se ne …», «Poglavlje 3. Analiza je prazno.», «Zahtjevi fakulteta:…
- **1 Rječnik se ovdje shvaća kao broj riječi koje dijete razum…** _(desni panel, S50, E0499)_ → U alatna traka: dodano «Navod ▾»; uklonjeno «označeno: 32 riječi». Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→214…
- **on** _(dijalog, S47, E0500)_ → U desni panel: uklonjeno «Pregled». Stanje elementa: označeno true → false
- **ZAHTJEVI RADA FPZG · opći akademski rad 3 za riješiti · 2 o…** _(lijevi panel, S51, E0501)_ → U lijevi panel: dodano «Službene tehničke provjere», «provjereno 28. 06. 2026.», «Promijeni profil», «Fakultet traži, provjerava Ductura» i još 20. U alatna tr…
- **137 / 2 000 riječi · još 0 dana** _(lijevi panel, S51, E0505)_ → U lijevi panel: dodano «▾», «Opseg», «137 / 2 000 do 2 500», «Stranice» i još 19; uklonjeno «▸». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužite…
- **OSTALI IZVORI (2)** _(desni panel, S51, E0509)_ → U desni panel: dodano «Autor C (2017)», «Jezični razvoj u školi», «1×», «Citiraj» i još 3. U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nij…
- **1 bilješka ▾** _(desni panel, S49, E0510)_ → U desni panel: dodano «1 bilješka ▴», «PDF nije priložen. Kad priložite PDF izvora, ovdje se prika…», «str. 14», «Zajedničko čitanje u predškolskoj dobi poveza…
- **on** _(dijalog, S47, E0512)_ → U desni panel: uklonjeno «Mentor». Stanje elementa: označeno true → false
- **? 1** _(alatna traka, S52, E0513)_ → U desni panel: dodano «4. Zaključak», «U OVOM POGLAVLJU (0)», «U ovom poglavlju još nema navoda. Upišite @ u tekstu ili od…», «OSTALI IZVORI (5)»; uklonjeno «1…
- **citirano 1× ›** _(desni panel, S49, E0514)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2147)
- **Više** _(desni panel, S50, E0515)_ → U desni panel: dodano «Stanje izvora», «Treba nabaviti», «Imam», «Pročitano» i još 7
- **2.1 Više autora tvrdi da redovito zajedničko čitanje prošir…** _(desni panel, S53, E0519)_ → U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITI…
- **2.1 Kurikulum predviđa čitanje naglas kao redovitu aktivnos…** _(desni panel, S54, E0523)_ → U desni panel: dodano «2. Teorijski okvir», «U OVOM POGLAVLJU (2)», «OSTALI IZVORI (3)»; uklonjeno «Kursor nije u poglavlju, pa je prikazan cijeli rad.», «CITI…
- **1 za provjeru** _(alatna traka, S52, E0524)_ → Otvara se dijalog «Za provjeru»; gumbi: «! Poglavlje 4 …pomaže, ali se razlikuju u procjeni koliko […», «Zatvori». U alatna traka: dodano «Spremljeno na ovom u…
- **on** _(dijalog, S47, E0526)_ → U desni panel: uklonjeno «Asistent». Stanje elementa: označeno true → false
- **Bilješke ▾** _(desni panel, S49, E0534)_ → U desni panel: dodano «Bilješke ▴», «PDF nije priložen. Kad priložite PDF izvora, ovdje se prika…», «Za ovaj izvor nemate bilježaka.», «+ Bilješka iz čitanja»;…
- **Prozračno** _(dijalog, S47, E0535)_ → Stanje elementa: aria-pressed false → true
- **citirano 1× ›** _(desni panel, S49, E0537)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Pomiče prikaz (scroll glavno: 2161→2434)
- **Zbijeno** _(dijalog, S47, E0539)_ → Stanje elementa: aria-pressed false → true
- **Autor A (2019a) Čitanje naglas u razrednoj nastavi** _(desni panel, S55, E0543)_ → U desni panel: dodano «članak», «nije citirano», «Uredi», «Ukloni» i još 6. Stanje elementa: aria-expanded false → true
- **Uska** _(dijalog, S47, E0544)_ → Stanje elementa: aria-pressed false → true
- **Srednja** _(dijalog, S47, E0548)_ → Stanje elementa: aria-pressed false → true
- **MZO (2023) Kurikulum nastavnoga predmeta Hrvatski jezik** _(desni panel, S55, E0551)_ → U desni panel: dodano «institucijski autor», «u radu 1× ›», «Uredi», «Ukloni» i još 9. Stanje elementa: aria-expanded false → true
- **Široka** _(dijalog, S47, E0552)_ → Stanje elementa: aria-pressed false → true
- **Autor A (2019a) Čitanje naglas u razrednoj nastavi članak 0** _(dijalog, S59, E0553)_ → Zatvara se dijalog. U desni panel: dodano «članak», «nije citirano», «Potvrde iz izvora (0)», «Student nije priložio potvrdu.» i još 1; uklonjeno «Kursor nije …
- **Bilješke ▾** _(desni panel, S49, E0557)_ → U desni panel: dodano «Bilješke ▴», «PDF nije priložen. Kad priložite PDF izvora, ovdje se prika…», «Za ovaj izvor nemate bilježaka.», «+ Bilješka iz čitanja»;…
- **150** _(dijalog, S60, E0559)_ → Stanje elementa: aria-pressed false → true
- **Autor C (2017) Jezični razvoj u školi knjiga 1** _(dijalog, S59, E0560)_ → Zatvara se dijalog. U desni panel: dodano «knjiga», «u radu 1× ›», «Gdje je citirano (1)», «1» i još 4; uklonjeno «Kursor nije u poglavlju, pa je prikazan cije…
- **300** _(dijalog, S60, E0563)_ → Stanje elementa: aria-pressed false → true
- **MZO (2023) Kurikulum nastavnoga predmeta Hrvatski jezik ins…** _(dijalog, S59, E0564)_ → Zatvara se dijalog. U desni panel: dodano «institucijski autor», «u radu 1× ›», «Gdje je citirano (1)», «2.1» i još 4; uklonjeno «Kursor nije u poglavlju, pa j…
- **500** _(dijalog, S60, E0566)_ → Stanje elementa: aria-pressed false → true
- **bez cilja** _(dijalog, S60, E0570)_ → Stanje elementa: aria-pressed false → true
- **25 min** _(dijalog, S60, E0574)_ → Stanje elementa: aria-pressed false → true
- **1 bilješka ▾** _(desni panel, S49, E0576)_ → U desni panel: dodano «1 bilješka ▴», «PDF nije priložen. Kad priložite PDF izvora, ovdje se prika…», «str. 33», «U promatranim razredima učitelji su čitanje n…
- **45 min** _(dijalog, S60, E0578)_ → Stanje elementa: aria-pressed false → true
- **90 min** _(dijalog, S60, E0582)_ → Stanje elementa: aria-pressed false → true
- **bez cilja** _(dijalog, S60, E0585)_ → Stanje elementa: aria-pressed false → true
- **Autor C (2017) Jezični razvoj u školi** _(desni panel, S68, E0588)_ → U desni panel: dodano «knjiga», «nije citirano», «Uredi», «Ukloni» i još 6. Stanje elementa: aria-expanded false → true
- **Bilješke ▾** _(desni panel, S49, E0594)_ → U desni panel: dodano «Bilješke ▴», «PDF nije priložen. Kad priložite PDF izvora, ovdje se prika…», «Za ovaj izvor nemate bilježaka.», «+ Bilješka iz čitanja»;…
- **Tablica ▾** _(alatna traka, S70, E0595)_ → Otvara se izbornik/skočni prozor sa stavkama: «Uredi naslov, izvor, sadržaj», «Ukloni». Pomiče prikaz (scroll glavno: 2027→2052)
- **ZAHTJEVI RADA FPZG · opći akademski rad 5 za riješiti · 2 o…** _(lijevi panel, S70, E0599)_ → U lijevi panel: dodano «Službene tehničke provjere», «provjereno 28. 06. 2026.», «Promijeni profil», «Fakultet traži, provjerava Ductura» i još 24. U alatna tr…
- **Umetni** _(dijalog, S74, E0609)_ → Zatvara se dijalog. Element nestaje nakon klika
- **+ Redak** _(glavni dio (list), S70, E0611)_ → Tekst u listu se mijenja (+4 znakova): dodano «1». Pomiče prikaz (scroll glavno: 827→2062) (element zaklonjen: ništa; kliknuto programski)
- **+ Stupac** _(glavni dio (list), S70, E0615)_ → Tekst u listu se mijenja (+4 znakova): dodano «1». Pomiče prikaz (scroll glavno: 1033→1960) (element zaklonjen: ništa; kliknuto programski)
- **− Redak** _(glavni dio (list), S70, E0619)_ → Tekst u listu se mijenja (+0 znakova): dodano «1». Pomiče prikaz (scroll glavno: 1113→2024) (element zaklonjen: ništa; kliknuto programski)
- **Odaberi sliku** _(glavni dio (list), S72, E0622)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». U glavnom dijelu (izvan teksta): dodano «3». Pomiče prik…
- **− Stupac** _(glavni dio (list), S70, E0623)_ → Tekst u listu se mijenja (+0 znakova): dodano «1». Pomiče prikaz (scroll glavno: 777→1944) (element zaklonjen: ništa; kliknuto programski)
- **Zaglavlje** _(glavni dio (list), S70, E0627)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti). Stanje elementa: aria-pressed true → false. Pomiče prikaz (scroll glavno: 1444→2158) (element zaklonjen: …
- **Pruge** _(glavni dio (list), S70, E0634)_ → Tekst u listu se mijenja (+2 znakova): dodano «1». Stanje elementa: aria-pressed false → true. Pomiče prikaz (scroll glavno: 977→2103) (element zaklonjen: ništ…
- **Argument** _(dijalog, S78, E0636)_ → U dijalogu: dodano «Iz toga proizlazi da …», «To upućuje na zaključak da …», «Ključan razlog za to jest …»; uklonjeno «Cilj je ovog rada …», «Rad polazi od pit…
- **Mirno** _(dijalog, S82, E0638)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **Ograda** _(dijalog, S78, E0640)_ → U dijalogu: dodano «Međutim, …», «S druge strane, …», «Ta se tvrdnja može osporiti jer …», «Unatoč tome, …»; uklonjeno «Cilj je ovog rada …», «Rad polazi od pi…
- **Osnovno** _(dijalog, S82, E0642)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen»
- **Prijelaz** _(dijalog, S78, E0644)_ → U dijalogu: dodano «Osim toga, …», «Nadalje, …», «Iz toga proizlazi da …», «Nakon što je opisano …, u nastavku se razmatra …»; uklonjeno «Cilj je ovog rada …»,…
- **Primjer** _(dijalog, S78, E0648)_ → U dijalogu: dodano «Primjerice, …», «To se vidi na primjeru …», «Kao ilustracija može poslužiti …»; uklonjeno «Cilj je ovog rada …», «Rad polazi od pitanja …»,…
- **Vlastito** _(dijalog, S82, E0649)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen»
- **on** _(dijalog, S82, E0653)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Stanje elementa: označeno true → false
- **–** _(izbornik, S80, E0654)_ → Zatvara se izbornik. U lijevi panel: dodano «–Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredim…
- **on** _(dijalog, S84, E0655)_ → U dijalogu: dodano «Ako ostavite prazno, koristi se opći tekst prikazan u polju…». Stanje elementa: označeno false → true
- **Cilj je ovog rada …** _(dijalog, S78, E0656)_ → Zatvara se dijalog. U lijevi panel: dodano «Cilj je ovog rada …Čitanje naglas i razvoj rječnika u prvim…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim …
- **on** _(dijalog, S82, E0657)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). St…
- **…** _(izbornik, S80, E0658)_ → Zatvara se izbornik. U lijevi panel: dodano «…Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredim…
- **on** _(dijalog, S84, E0659)_ → Stanje elementa: označeno false → true
- **Rad polazi od pitanja …** _(dijalog, S78, E0660)_ → Zatvara se dijalog. U lijevi panel: dodano «Rad polazi od pitanja …Čitanje naglas i razvoj rječnika u p…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim …
- **on** _(dijalog, S82, E0661)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). St…
- **°** _(izbornik, S80, E0662)_ → Zatvara se izbornik. U lijevi panel: dodano «°Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredim…
- **on** _(dijalog, S84, E0663)_ → Stanje elementa: označeno false → true
- **U radu se analizira …** _(dijalog, S78, E0664)_ → Zatvara se dijalog. U lijevi panel: dodano «U radu se analizira …Čitanje naglas i razvoj rječnika u prv…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim …
- **on** _(dijalog, S82, E0665)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». U glavnom dijelu (izvan teksta): dodano «1». Stanje elem…
- **×** _(izbornik, S80, E0666)_ → Zatvara se izbornik. U lijevi panel: dodano «×Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredim…
- **on** _(dijalog, S84, E0667)_ → Stanje elementa: označeno false → true
- **Rad je podijeljen na … dijela.** _(dijalog, S78, E0668)_ → Zatvara se dijalog. U lijevi panel: dodano «Rad je podijeljen na … dijela.Čitanje naglas i razvoj rječn…»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim …
- **on** _(dijalog, S82, E0669)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Stanje elementa: označeno true → false
- **±** _(izbornik, S80, E0670)_ → Zatvara se izbornik. U lijevi panel: dodano «±Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredim…
- **on** _(dijalog, S84, E0671)_ → U glavnom dijelu (izvan teksta): dodano «1». Stanje elementa: označeno false → true
- **on** _(dijalog, S82, E0673)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Stanje elementa: označeno false → true
- **≤** _(izbornik, S80, E0674)_ → Zatvara se izbornik. U lijevi panel: dodano «≤Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredim…
- **on** _(dijalog, S84, E0675)_ → Stanje elementa: označeno false → true
- **on** _(dijalog, S82, E0677)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». U glavnom dijelu (izvan teksta): dodano «1». Stanje elem…
- **≥** _(izbornik, S80, E0678)_ → Zatvara se izbornik. U lijevi panel: dodano «≥Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredim…
- **on** _(dijalog, S84, E0679)_ → Stanje elementa: označeno false → true
- **on** _(dijalog, S82, E0680)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Stanje elementa: označeno false → true
- **≠** _(izbornik, S80, E0682)_ → Zatvara se izbornik. U lijevi panel: dodano «≠Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredim…
- **on** _(dijalog, S82, E0684)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Stanje elementa: označeno false → true
- **≈** _(izbornik, S80, E0686)_ → Zatvara se izbornik. U lijevi panel: dodano «≈Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredim…
- **Diktiraj** _(desni panel, S86, E0687)_ → Obavijest: «Diktiranje radi u objavljenom prototipu, uz dopuštenje za m…»
- **on** _(dijalog, S82, E0688)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). St…
- **§** _(izbornik, S80, E0691)_ → Zatvara se izbornik. U lijevi panel: dodano «§Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredim…
- **on** _(dijalog, S82, E0693)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Stanje elementa: označeno false → true
- **€** _(izbornik, S80, E0695)_ → Zatvara se izbornik. U lijevi panel: dodano «€Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredim…
- **on** _(dijalog, S82, E0696)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti). St…
- **‰** _(izbornik, S80, E0697)_ → Zatvara se izbornik. U lijevi panel: dodano «‰Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredim…
- **[?]** _(dijalog, S91, E0699)_ → bez vidljive promjene
- **†** _(izbornik, S80, E0700)_ → Zatvara se izbornik. U lijevi panel: dodano «†Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredim…
- **često** _(dijalog, S92, E0701)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **(Autor, 2020)** _(dijalog, S91, E0702)_ → bez vidljive promjene
- **µ** _(izbornik, S80, E0703)_ → Zatvara se izbornik. U lijevi panel: dodano «µČitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredim…
- **Isključeno** _(dijalog, S94, E0704)_ → U dijalogu: dodano «Matematički izrazi s brojem, upisani u LaTeX-u · Vaš izbor», «Uključeno»; uklonjeno «Matematički izrazi s brojem, upisani u LaTeX-u · profi…
- **označeni tekst** _(dijalog, S91, E0705)_ → bez vidljive promjene
- **se** _(dijalog, S92, E0706)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **α** _(izbornik, S80, E0707)_ → Zatvara se izbornik. U lijevi panel: dodano «αČitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredim…
- **Isključeno** _(dijalog, S94, E0708)_ → U dijalogu: dodano «Blok programskog koda u pismu jednake širine · Vaš izbor», «Uključeno»; uklonjeno «Blok programskog koda u pismu jednake širine · profil ga…
- **(Autor, 2020)** _(dijalog, S91, E0709)_ → bez vidljive promjene
- **β** _(izbornik, S80, E0710)_ → Zatvara se izbornik. U lijevi panel: dodano «βČitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredim…
- **opisuje** _(dijalog, S92, E0711)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **Isključeno** _(dijalog, S94, E0712)_ → U dijalogu: dodano «Kemijski izrazi i jednadžbe, upisani kao \ce{H2SO4} · Vaš i…», «Uključeno»; uklonjeno «Kemijski izrazi i jednadžbe, upisani kao \ce{H2SO4} …
- **pogrješka** _(dijalog, S91, E0713)_ → bez vidljive promjene
- **χ** _(izbornik, S80, E0714)_ → Zatvara se izbornik. U lijevi panel: dodano «χČitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredim…
- **kao** _(dijalog, S92, E0715)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **zalijepljeni tekst** _(dijalog, S91, E0717)_ → bez vidljive promjene
- **²** _(izbornik, S80, E0718)_ → Zatvara se izbornik. U lijevi panel: dodano «²Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredim…
- **(Autor C, 2017: 7)** _(dijalog, S92, E0719)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **APA** _(dijalog, S94, E0720)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+5 znakova): dodano «Rječnik s…
- **tekst iz pomoćnika** _(dijalog, S91, E0721)_ → bez vidljive promjene
- **³** _(izbornik, S80, E0722)_ → Zatvara se izbornik. U lijevi panel: dodano «³Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredim…
- **Chicago** _(dijalog, S94, E0723)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (-3 znakova): dodano «Rječnik s…
- **[** _(dijalog, S92, E0724)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **½** _(izbornik, S80, E0726)_ → Zatvara se izbornik. U lijevi panel: dodano «½Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredim…
- **IEEE [1]** _(dijalog, S94, E0727)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (-28 znakova): dodano «Rječnik …
- **provjeri** _(dijalog, S92, E0729)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **→** _(izbornik, S80, E0730)_ → Zatvara se izbornik. U lijevi panel: dodano «→Čitanje naglas i razvoj rječnika u prvim razredima»; uklonjeno «Čitanje naglas i razvoj rječnika u prvim razredim…
- **Vancouver [1]** _(dijalog, S94, E0731)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (-28 znakova): dodano «Rječnik …
- **]** _(dijalog, S92, E0732)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **⎵** _(izbornik, S80, E0733)_ → Zatvara se izbornik. U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Tekst u listu se mijenja (+1 znakov…
- **U fusnotama (pravo)** _(dijalog, S94, E0734)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **Ikone** _(dijalog, S97, E0735)_ → bez vidljive promjene
- **redovito** _(dijalog, S92, E0737)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **Ikone i riječi** _(dijalog, S97, E0739)_ → U alatna traka: dodano «Poništi», «Navod», «Komentar», «Umetni» i još 6; uklonjeno «B», «I», «3», «▾» i još 5. U glavnom dijelu (izvan teksta): dodano «1»
- **zajedničko** _(dijalog, S92, E0741)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **Riječi** _(dijalog, S97, E0743)_ → U alatna traka: dodano «Poništi», «Podebljano», «Kurziv», «Marker▾» i još 11; uklonjeno «B», «I», «▾», «1» i još 13
- **čitanje** _(dijalog, S92, E0745)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **Zahtjevi** _(lijevi panel, S100, E0747)_ → U lijevi panel: dodano «Službene tehničke provjere», «provjereno 28. 06. 2026.», «Promijeni profil», «Fakultet traži, provjerava Ductura» i još 22; uklonjeno «…
- **proširuje** _(dijalog, S92, E0749)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **Prikazi** _(lijevi panel, S100, E0751)_ → U lijevi panel: dodano «TABLICE I SLIKE», «Rad još nema tablica ni slika.», «FUSNOTE», «Još nema fusnota.»; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do …
- **rječnik** _(dijalog, S92, E0753)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **Na traci** _(dijalog, S97, E0754)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾». U glavnom dijelu (izvan teksta): dodano «1»
- **djeteta** _(dijalog, S92, E0758)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **(Autor A, 2019b)** _(dijalog, S92, E0762)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **Rokovi** _(lijevi panel, S100, E0763)_ → U lijevi panel: dodano «ROKOVI», «!», «Rok dorade», «24. 11. 2026. · prošao · traži mentor» i još 2; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11.…
- **Na traci** _(dijalog, S97, E0764)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»
- **(Autor B, 2021)** _(dijalog, S92, E0766)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **Nit** _(lijevi panel, S100, E0767)_ → U lijevi panel: dodano «NIT RADA», «U radu nema oznaka hipoteza (H1, H2…). Ako ih rad ima, ozna…»; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2…
- **(MZO, 2023)** _(dijalog, S92, E0770)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **skica** _(lijevi panel, S100, E0771)_ → bez vidljive promjene
- **[** _(dijalog, S92, E0774)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **Na traci** _(dijalog, S97, E0775)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «B»
- **u radu** _(lijevi panel, S100, E0776)_ → Stanje elementa: aria-pressed false → true (element zaklonjen: #dlg; kliknuto programski)
- **Rokovi ›** _(lijevi panel, S101, E0777)_ → U lijevi panel: dodano «‹ Sva poglavlja», «ROKOVI», «!», «Rok dorade» i još 3; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka doradu do 24. 11. 2026.: 2 otvorena kom…
- **izvor** _(dijalog, S92, E0778)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **Nit rada ›** _(lijevi panel, S101, E0781)_ → U lijevi panel: dodano «‹ Sva poglavlja», «NIT RADA», «U radu nema oznaka hipoteza (H1, H2…). Ako ih rad ima, ozna…»; uklonjeno «SLJEDEĆI KORAK», «Mentor čeka …
- **]** _(dijalog, S92, E0782)_ → Oblikovanje/oznake u listu se mijenjaju (tekst isti)
- **+ cilj riječi** _(lijevi panel, S100, E0784)_ → U dijalogu: dodano «Cilj poglavlja», «Broj riječi (prazno uklanja cilj)», «Odustani», «Spremi»; uklonjeno «Prilagodi panel», «Postavke vrijede samo za Vas i pa…
- **Na traci** _(dijalog, S97, E0786)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «I»
- **+ rok** _(lijevi panel, S100, E0788)_ → U dijalogu: dodano «Rok poglavlja», «Vaš rok za ovo poglavlje (prazno uklanja rok)», «Odustani», «Spremi»; uklonjeno «Prilagodi panel», «Postavke vrijede samo …
- **Na traci** _(dijalog, S97, E0797)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci»
- **Isti raspored** _(dijalog, S101, E0798)_ → Stanje elementa: aria-pressed false → true
- **Dvije razine** _(dijalog, S101, E0802)_ → bez vidljive promjene
- **Na traci** _(dijalog, S97, E0808)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»
- **on** _(dijalog, S101, E0809)_ → U lijevi panel: dodano «73 riječi · skica», «51 riječi · skica · 1 potpoglavlje», «0 riječi · skica», «16 riječi · skica»; uklonjeno «skica», «skica · 1 potpog…
- **on** _(dijalog, S101, E0812)_ → Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **on** _(dijalog, S101, E0815)_ → U lijevi panel: dodano «1 potpoglavlje»; uklonjeno «skica», «skica · 1 potpoglavlje», «skica», «skica». Stanje elementa: označeno true → false. Fokus prelazi n…
- **Na traci** _(dijalog, S97, E0816)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «3», «2», «1». U glavnom dijelu (izvan teksta): dodano «1»
- **on** _(dijalog, S101, E0819)_ → U lijevi panel: uklonjeno «2 za popraviti», «2 za popraviti», «1 za popraviti». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **Prozračno** _(dijalog, S101, E0822)_ → bez vidljive promjene
- **Na traci** _(dijalog, S97, E0825)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»
- **Zbijeno** _(dijalog, S101, E0826)_ → Stanje elementa: aria-pressed false → true
- **Rasklopljena** _(dijalog, S101, E0830)_ → bez vidljive promjene
- **Plan poglavlja** _(lijevi panel, S100, E0833)_ → U lijevi panel: dodano «Nekoliko natuknica što će biti u poglavlju. Upisuju se prij…», «+ Upiši plan» (element zaklonjen: #dlg; kliknuto programski)
- **Sklopljena** _(dijalog, S101, E0834)_ → Stanje elementa: aria-pressed false → true
- **Na traci** _(dijalog, S97, E0836)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»
- **Moji zadaci** _(lijevi panel, S100, E0837)_ → U lijevi panel: dodano «+ Moj zadatak» (element zaklonjen: #dlg; kliknuto programski)
- **Samo u aktivnom** _(dijalog, S101, E0838)_ → Stanje elementa: aria-pressed false → true
- **Građa koja čeka (1)** _(lijevi panel, S100, E0841)_ → U lijevi panel: dodano «odloženi tekst», «Dio o povijesti čitanja naglas u školama 19. stoljeća; možd…», «Vrati na mjesto kursora» (element zaklonjen: #dlg; kl…
- **on** _(dijalog, S101, E0842)_ → U lijevi panel: uklonjeno «Prikazi i fusnote (0)», «›». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **Izvori u poglavlju (1)** _(lijevi panel, S100, E0846)_ → U lijevi panel: dodano «Autor C (2017)» (element zaklonjen: #dlg; kliknuto programski)
- **Na traci** _(dijalog, S97, E0848)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»
- **on** _(dijalog, S101, E0852)_ → U lijevi panel: uklonjeno «Odloženo (1)», «›». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **Na traci** _(dijalog, S97, E0858)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «?»
- **Isti raspored** _(dijalog, S100, E0863)_ → Stanje elementa: aria-pressed false → true
- **on** _(dijalog, S101, E0864)_ → U lijevi panel: uklonjeno «Napredak · 140 / 2 000 riječi · još 0 dana», «›». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **Dvije razine** _(dijalog, S100, E0867)_ → bez vidljive promjene
- **Na traci** _(dijalog, S97, E0869)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci»
- **on** _(dijalog, S100, E0875)_ → U lijevi panel: dodano «73», «51», «51», «0» i još 1. Stanje elementa: označeno false → true. Fokus prelazi na polje input
- **on** _(dijalog, S101, E0876)_ → U lijevi panel: uklonjeno «Rokovi», «›». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **on** _(dijalog, S100, E0879)_ → Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **Na traci** _(dijalog, S97, E0880)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci»
- **on** _(dijalog, S100, E0883)_ → Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **on** _(dijalog, S100, E0888)_ → U lijevi panel: uklonjeno «2 za popraviti», «2 za popraviti», «2 za popraviti», «1 za popraviti». Stanje elementa: označeno true → false. Fokus prelazi na polj…
- **on** _(dijalog, S101, E0889)_ → U lijevi panel: uklonjeno «Nit rada», «›». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **Na traci** _(dijalog, S97, E0891)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci»
- **Prozračno** _(dijalog, S100, E0892)_ → bez vidljive promjene
- **Zbijeno** _(dijalog, S100, E0897)_ → U lijevi panel: dodano «Uvod2 za popraviti», «Teorijski okvir2 za popraviti», «Rječnik i fonološka svjesnost2 za popraviti», «Zaključak1 za popraviti»; uklonje…
- **Uska** _(dijalog, S101, E0898)_ → Stanje elementa: aria-pressed false → true
- **Rasklopljena** _(dijalog, S100, E0901)_ → bez vidljive promjene
- **Srednja** _(dijalog, S101, E0902)_ → bez vidljive promjene
- **Na traci** _(dijalog, S97, E0903)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «?», «2»
- **Sklopljena** _(dijalog, S100, E0905)_ → U lijevi panel: dodano «Rasklopi sve», «▸»; uklonjeno «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 1. Stanje elementa: aria-pressed false →…
- **Široka** _(dijalog, S101, E0906)_ → Stanje elementa: aria-pressed false → true
- **Samo u aktivnom** _(dijalog, S100, E0909)_ → U lijevi panel: uklonjeno «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 1. Stanje elementa: aria-pressed false → true
- **on** _(dijalog, S100, E0913)_ → U lijevi panel: uklonjeno «Prikazi». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **Na traci** _(dijalog, S97, E0914)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «2»
- **Akademija dramske umjetnosti** _(dijalog, S102, E0922)_ → U dijalogu: dodano «Umjetničko područje», «Chicago autor-godina (uobičajeno za područje, fakultet ga n…», «Akademija dramske umjetnosti, Odsjek dramaturgije, d…
- **on** _(dijalog, S100, E0925)_ → U lijevi panel: uklonjeno «Odloženo 1». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **Akademija likovnih umjetnosti** _(dijalog, S102, E0926)_ → U dijalogu: dodano «Umjetničko područje», «Chicago autor-godina (uobičajeno za područje, fakultet ga n…», «Akademija likovnih umjetnosti, diplomski rad», «Akad…
- **Na traci** _(dijalog, S97, E0927)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «1»
- **Muzička akademija** _(dijalog, S102, E0930)_ → U dijalogu: dodano «Umjetničko područje», «Chicago autor-godina (fakultet ima vlastiti stil; do unosa …», «Muzička akademija, diplomski rad», «Muzička akademij…
- **FPZG · doktorski studij Politologija · doktorski rad Pravil…** _(dijalog, S102, E0934)_ → U lijevi panel: dodano «FPZG · doktorski studij Politologija · doktorski rad», «7 za riješiti · 5 označavate sami · 4 u redu», «Pravila potvrđena», «Sažetak na…
- **on** _(dijalog, S100, E0937)_ → U lijevi panel: uklonjeno «Napredak». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **Na traci** _(dijalog, S97, E0938)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»; uklonjeno «5». U glavnom dijelu (izvan teksta): dodano «1»
- **FPZG · Master of European Studies · Master's Thesis Pravila…** _(dijalog, S102, E0939)_ → U lijevi panel: dodano «FPZG · Master of European Studies · Master's Thesis», «8 za riješiti · 1 označavate sami · 4 u redu», «Pravila potvrđena», «Sažetak na …
- **Na traci** _(dijalog, S97, E0942)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾». U glavnom dijelu (izvan teksta): dodano «1»
- **FPZG · Politologija – Nacionalna sigurnost · diplomski rad …** _(dijalog, S102, E0943)_ → U lijevi panel: dodano «FPZG · Politologija – Nacionalna sigurnost · diplomski rad», «11 za riješiti · 4 u redu», «Pravila potvrđena», «Opseg: 10 000 do 12 000…
- **Na traci** _(dijalog, S97, E0946)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci»
- **FPZG · diplomsko Novinarstvo · diplomski rad Pravila potvrđ…** _(dijalog, S102, E0947)_ → U lijevi panel: dodano «FPZG · diplomsko Novinarstvo · diplomski rad», «11 za riješiti · 4 u redu», «Pravila potvrđena», «Opseg: 12 000 do 15 000 riječi» i još…
- **Na traci** _(dijalog, S97, E0949)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci»
- **on** _(dijalog, S100, E0950)_ → U lijevi panel: uklonjeno «Rokovi». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **FPZG · prijediplomsko Novinarstvo · završni rad · audiovizu…** _(dijalog, S102, E0951)_ → U lijevi panel: dodano «FPZG · prijediplomsko Novinarstvo · završni rad · audiovizu…», «4 za riješiti · 1 označavate sami · 1 u redu», «Provjeriti jesu li prav…
- **Na traci** _(dijalog, S97, E0953)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾»
- **FPZG · prijediplomsko Novinarstvo · završni rad · tekstualn…** _(dijalog, S102, E0955)_ → U lijevi panel: dodano «FPZG · prijediplomsko Novinarstvo · završni rad · tekstualni», «9 za riješiti · 4 u redu», «Pravila potvrđena», «Opseg: 5 000 do 6 000 …
- **Na traci** _(dijalog, S97, E0956)_ → U dijalogu: dodano «U izborniku Više»; uklonjeno «Na traci». U alatna traka: dodano «▾». Element nestaje nakon klika
- **FPZG · opći akademski rad Službene tehničke provjere** _(dijalog, S102, E0959)_ → U alatna traka: dodano «Sprema se…»; uklonjeno «Spremljeno na ovom uređaju · poslužitelj nije spojen». Obavijest: «Namješteno: društveno područje, osnovni alat…
- **Isti raspored** _(dijalog, S104, E0961)_ → Stanje elementa: aria-pressed false → true
- **on** _(dijalog, S100, E0962)_ → U lijevi panel: uklonjeno «Nit». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **FPZG · diplomska Politologija · diplomski rad Pravila potvr…** _(dijalog, S102, E0963)_ → U lijevi panel: dodano «FPZG · diplomska Politologija · diplomski rad», «11 za riješiti · 4 u redu», «Pravila potvrđena», «Opseg: 10 000 do 12 000 riječi» i jo…
- **Dvije razine** _(dijalog, S104, E0965)_ → Stanje elementa: aria-pressed false → true
- **FPZG · prijediplomska Politologija · završni rad Pravila po…** _(dijalog, S102, E0968)_ → U lijevi panel: dodano «FPZG · prijediplomska Politologija · završni rad», «9 za riješiti · 4 u redu», «Pravila potvrđena», «Opseg: 5 000 do 6 000 riječi» i jo…
- **Uska** _(dijalog, S100, E0972)_ → Stanje elementa: aria-pressed false → true
- **FPZG · Odnosi s javnošću · završni specijalistički rad Prav…** _(dijalog, S102, E0975)_ → U lijevi panel: dodano «FPZG · Odnosi s javnošću · završni specijalistički rad», «11 za riješiti · 1 označavate sami · 4 u redu», «Pravila potvrđena», «Opseg: …
- **on** _(dijalog, S104, E0976)_ → U lijevi panel: uklonjeno «73», «51», «51», «0» i još 1. Stanje elementa: označeno true → false
- **Srednja** _(dijalog, S100, E0977)_ → bez vidljive promjene
- **FPZG · Prilagodba Europskoj uniji: upravljanje projektima i…** _(dijalog, S102, E0979)_ → U lijevi panel: dodano «FPZG · Prilagodba Europskoj uniji: upravljanje projektima i…», «11 za riješiti · 1 označavate sami · 4 u redu», «Pravila potvrđena», «O…
- **on** _(dijalog, S104, E0980)_ → Stanje elementa: označeno true → false
- **Široka** _(dijalog, S100, E0981)_ → Stanje elementa: aria-pressed false → true
- **FPZG · Sigurnosna politika Republike Hrvatske · završni spe…** _(dijalog, S102, E0983)_ → U lijevi panel: dodano «FPZG · Sigurnosna politika Republike Hrvatske · završni spe…», «11 za riješiti · 1 označavate sami · 4 u redu», «Pravila potvrđena», «O…
- **on** _(dijalog, S104, E0984)_ → Stanje elementa: označeno true → false
- **FPZG · Vanjska politika i diplomacija · završni specijalist…** _(dijalog, S102, E0987)_ → U lijevi panel: dodano «FPZG · Vanjska politika i diplomacija · završni specijalist…», «11 za riješiti · 1 označavate sami · 4 u redu», «Pravila potvrđena», «O…
- **on** _(dijalog, S104, E0988)_ → U lijevi panel: uklonjeno «2 za popraviti», «2 za popraviti», «2 za popraviti», «1 za popraviti». Stanje elementa: označeno true → false
- **Prozračno** _(dijalog, S104, E0992)_ → Stanje elementa: aria-pressed false → true
- **Zbijeno** _(dijalog, S104, E0996)_ → U lijevi panel: dodano «Uvod2 za popraviti», «Teorijski okvir2 za popraviti», «Rječnik i fonološka svjesnost2 za popraviti», «Zaključak1 za popraviti»; uklonje…
- **Pravila navođenja bibliografskih jedinica i citatnica na FP…** _(lijevi panel, S108, E1000)_ → Vanjska poveznica: https://www.fpzg.unizg.hr/images/50442907/Pravila_navodenja_bibliografskih_jedinica_i_citatnica_na_Fakultetu_politickih_znanosti.pdf
- **Ocjena kvalitete akademskog pisanja – smjernice za nastavni…** _(lijevi panel, S108, E1001)_ → Vanjska poveznica: https://www.fpzg.unizg.hr/images/50442907/Akademsko%20pisanje__smjernice%20za%20nastavnike%20i%20studente.pdf
- **Rasklopljena** _(dijalog, S104, E1003)_ → Stanje elementa: aria-pressed false → true
- **Sklopljena** _(dijalog, S104, E1007)_ → U lijevi panel: dodano «Rasklopi sve», «▸»; uklonjeno «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 3. Stanje elementa: aria-pressed false →…
- **Isti raspored** _(dijalog, S106, E1009)_ → Stanje elementa: aria-pressed false → true
- **Samo u aktivnom** _(dijalog, S104, E1011)_ → U lijevi panel: uklonjeno «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 3. Stanje elementa: aria-pressed false → true
- **Dvije razine** _(dijalog, S106, E1013)_ → Stanje elementa: aria-pressed false → true
- **on** _(dijalog, S104, E1015)_ → U lijevi panel: uklonjeno «Prikazi i fusnote (0)», «▸». Stanje elementa: označeno true → false
- **Isti raspored** _(dijalog, S109, E1019)_ → Stanje elementa: aria-pressed false → true
- **on** _(dijalog, S106, E1022)_ → U lijevi panel: dodano «73», «51», «51», «0» i još 1. Stanje elementa: označeno false → true
- **Dvije razine** _(dijalog, S109, E1023)_ → bez vidljive promjene
- **on** _(dijalog, S104, E1024)_ → U lijevi panel: uklonjeno «Odloženo (1)», «▸». Stanje elementa: označeno true → false
- **Isti raspored** _(dijalog, S107, E1025)_ → Stanje elementa: aria-pressed false → true
- **on** _(dijalog, S106, E1026)_ → Stanje elementa: označeno true → false
- **Dvije razine** _(dijalog, S107, E1029)_ → bez vidljive promjene
- **on** _(dijalog, S106, E1030)_ → Stanje elementa: označeno true → false
- **on** _(dijalog, S109, E1031)_ → U lijevi panel: dodano «73», «51», «0», «16». Stanje elementa: označeno false → true. Fokus prelazi na polje input
- **on** _(dijalog, S106, E1034)_ → U lijevi panel: dodano «2 za popraviti», «2 za popraviti», «2 za popraviti», «1 za popraviti». Stanje elementa: označeno false → true
- **on** _(dijalog, S109, E1035)_ → Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **on** _(dijalog, S104, E1036)_ → U lijevi panel: uklonjeno «Napredak», «▸», «140 / 2 000 riječi · još 0 dana». Stanje elementa: označeno true → false
- **on** _(dijalog, S107, E1037)_ → U lijevi panel: dodano «73», «51», «51», «0» i još 1. Stanje elementa: označeno false → true. Fokus prelazi na polje input
- **Prozračno** _(dijalog, S106, E1038)_ → Stanje elementa: aria-pressed false → true
- **on** _(dijalog, S109, E1039)_ → Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **on** _(dijalog, S107, E1041)_ → Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **Zbijeno** _(dijalog, S106, E1042)_ → Stanje elementa: aria-pressed false → true
- **on** _(dijalog, S109, E1043)_ → U lijevi panel: uklonjeno «2 za popraviti», «2 za popraviti», «1 za popraviti». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **on** _(dijalog, S107, E1045)_ → Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **Rasklopljena** _(dijalog, S106, E1046)_ → Stanje elementa: aria-pressed false → true
- **Prozračno** _(dijalog, S109, E1047)_ → bez vidljive promjene
- **on** _(dijalog, S104, E1048)_ → U lijevi panel: uklonjeno «Rokovi», «▸». Stanje elementa: označeno true → false
- **on** _(dijalog, S107, E1049)_ → U lijevi panel: dodano «Uvod», «Teorijski okvir», «Rječnik i fonološka svjesnost», «Zaključak»; uklonjeno «Uvod2 za popraviti», «Teorijski okvir2 za popraviti»…
- **Sklopljena** _(dijalog, S106, E1050)_ → U lijevi panel: dodano «Rasklopi sve», «▸»; uklonjeno «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 1. Stanje elementa: aria-pressed false →…
- **Zbijeno** _(dijalog, S109, E1051)_ → U lijevi panel: dodano «Uvod2 za popraviti», «Teorijski okvir2 za popraviti», «Zaključak1 za popraviti»; uklonjeno «Uvod», «2 za popraviti», «Teorijski okvir»,…
- **Prozračno** _(dijalog, S107, E1053)_ → U lijevi panel: dodano «Uvod», «2 za popraviti», «Teorijski okvir», «2 za popraviti» i još 4; uklonjeno «Uvod2 za popraviti», «Teorijski okvir2 za popraviti», …
- **Samo u aktivnom** _(dijalog, S106, E1054)_ → U lijevi panel: uklonjeno «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 1. Stanje elementa: aria-pressed false → true
- **Rasklopljena** _(dijalog, S109, E1055)_ → U lijevi panel: dodano «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost» i još 2; uklonjeno «Rasklopi sve», «▸». Stanje elementa: aria-pressed false →…
- **Zbijeno** _(dijalog, S107, E1057)_ → bez vidljive promjene
- **on** _(dijalog, S106, E1058)_ → U lijevi panel: uklonjeno «Prikazi i fusnote (0)», «▸». Stanje elementa: označeno true → false
- **Sklopljena** _(dijalog, S109, E1059)_ → bez vidljive promjene
- **on** _(dijalog, S104, E1061)_ → U lijevi panel: uklonjeno «Nit rada», «▸». Stanje elementa: označeno true → false
- **Rasklopljena** _(dijalog, S107, E1062)_ → bez vidljive promjene
- **Samo u aktivnom** _(dijalog, S109, E1064)_ → U lijevi panel: uklonjeno «Rasklopi sve», «▸». Stanje elementa: aria-pressed false → true
- **Sklopljena** _(dijalog, S107, E1067)_ → U lijevi panel: dodano «Rasklopi sve», «▸»; uklonjeno «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost2 za popraviti» i još 1. Stanje elementa: aria-p…
- **on** _(dijalog, S106, E1068)_ → U lijevi panel: uklonjeno «Odloženo (1)», «▸». Stanje elementa: označeno true → false
- **on** _(dijalog, S109, E1069)_ → U lijevi panel: uklonjeno «Prikazi i fusnote (0)», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **Uska** _(dijalog, S104, E1070)_ → Stanje elementa: aria-pressed false → true
- **Samo u aktivnom** _(dijalog, S107, E1072)_ → U lijevi panel: uklonjeno «Sklopi sve», «▾», «2.1.», «Rječnik i fonološka svjesnost2 za popraviti» i još 1. Stanje elementa: aria-pressed false → true
- **Srednja** _(dijalog, S104, E1075)_ → Stanje elementa: aria-pressed false → true
- **on** _(dijalog, S107, E1076)_ → U lijevi panel: uklonjeno «Prikazi i fusnote (0)», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **on** _(dijalog, S109, E1079)_ → U lijevi panel: uklonjeno «Odloženo (1)», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **Široka** _(dijalog, S104, E1080)_ → Stanje elementa: aria-pressed false → true
- **on** _(dijalog, S106, E1082)_ → U lijevi panel: uklonjeno «Napredak», «▸», «140 / 2 000 riječi · još 0 dana». Stanje elementa: označeno true → false
- **on** _(dijalog, S107, E1085)_ → U lijevi panel: uklonjeno «Odloženo (1)», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **on** _(dijalog, S109, E1091)_ → U lijevi panel: uklonjeno «Napredak», «▸», «140 / 2 000 riječi · još 0 dana». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **on** _(dijalog, S106, E1094)_ → U lijevi panel: uklonjeno «Rokovi», «▸». Stanje elementa: označeno true → false
- **često se opisuje kao** _(desni panel, S110, E1096)_ → Mijenja se odabir u padajućem popisu (blockStyle=p). Pomiče prikaz (scroll glavno: 2033→2047)
- **on** _(dijalog, S107, E1097)_ → U lijevi panel: uklonjeno «Napredak», «▸», «140 / 2 000 riječi · još 0 dana». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **on** _(dijalog, S109, E1104)_ → U lijevi panel: uklonjeno «Rokovi», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **on** _(dijalog, S106, E1107)_ → U lijevi panel: uklonjeno «Nit rada», «▸». Stanje elementa: označeno true → false
- **on** _(dijalog, S107, E1109)_ → U lijevi panel: uklonjeno «Rokovi», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **Uska** _(dijalog, S106, E1116)_ → Stanje elementa: aria-pressed false → true
- **on** _(dijalog, S109, E1117)_ → U lijevi panel: uklonjeno «Nit rada», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **Srednja** _(dijalog, S106, E1120)_ → Stanje elementa: aria-pressed false → true
- **on** _(dijalog, S107, E1124)_ → U lijevi panel: uklonjeno «Nit rada», «▸». Stanje elementa: označeno true → false. Fokus prelazi na polje input
- **Široka** _(dijalog, S106, E1125)_ → Stanje elementa: aria-pressed false → true
- **Uska** _(dijalog, S109, E1126)_ → Stanje elementa: aria-pressed false → true
- **Srednja** _(dijalog, S109, E1132)_ → bez vidljive promjene
- **Uska** _(dijalog, S107, E1133)_ → Stanje elementa: aria-pressed false → true
- **139 / 2 000 riječi · još 0 dana** _(lijevi panel, S112, E1134)_ → U lijevi panel: dodano «▾», «Opseg», «139 / 2 000 do 2 500», «Stranice» i još 19; uklonjeno «▸». U alatna traka: dodano «Spremljeno na ovom uređaju · poslužite…
- **Široka** _(dijalog, S109, E1136)_ → Stanje elementa: aria-pressed false → true
- **Srednja** _(dijalog, S107, E1137)_ → bez vidljive promjene
- **Široka** _(dijalog, S107, E1142)_ → Stanje elementa: aria-pressed false → true
- **Riješi redom (1)** _(desni panel, S112, E1143)_ → U desni panel: dodano «Komentar 1 od 1», «Završi», «Što ste promijenili (ide mentoru uz doradu)», «Riješeno, dalje» i još 2; uklonjeno «čeka doradu», «runda 1 …
- **opisuje se kao** _(desni panel, S112, E1147)_ → U alatna traka: dodano «Spremljeno na ovom uređaju · poslužitelj nije spojen»; uklonjeno «Sprema se…». Pomiče prikaz (scroll glavno: 2041→2047)
- **Označi riješeno** _(dijalog, S114, E1148)_ → Zatvara se dijalog. U lijevi panel: dodano «Mentor čeka doradu do 24. 11. 2026.: 1 otvoren komentar, pr…», «Komentar 1 ›», «1 za popraviti»; uklonjeno «Mentor …
- _(bez natpisa)_ `` _(dijalog, .dialog, E0463)_ → [članak] Oblikovanje/oznake u listu se mijenjaju (tekst isti). Mijenja se odabir u padajućem popisu (blockStyle=h1,=članak) | [poglavlje u knjizi] Oblikovanje/…

## Elementi koji nisu klikani (5)

- E0694 **Još 1 komentar u drugim poglavljima** (desno, S86) — nedostupno: stanje se nije moglo vratiti
- E0999 **Upute za pisanje akademskih radova na Fakultetu p…** (lijevo, S108) — vanjska poveznica (nije kliknuto)
- E1000 **Pravila navođenja bibliografskih jedinica i citat…** (lijevo, S108) — vanjska poveznica (nije kliknuto)
- E1001 **Ocjena kvalitete akademskog pisanja – smjernice z…** (lijevo, S108) — vanjska poveznica (nije kliknuto)
- E1002 **FPZG – Diplomski i završni radovi (aktualna služb…** (lijevo, S108) — vanjska poveznica (nije kliknuto)