# Uloge: kartice zadataka

Kartice prenesene skriptom iz [ULOGE-ZADACI.md](../ULOGE-ZADACI.md), bez promjene teksta redaka. Redoslijed i pravila područja su u [prijava-uloge-ustanove-i-isvu.md](prijava-uloge-ustanove-i-isvu.md) i [izgled-mobitel-i-pristupacnost.md](izgled-mobitel-i-pristupacnost.md). Prije svake kartice provjeri odjeljak „Spomenuto u povijesti koda”.

Daniel je 19. 12. odobrio sve prijedloge („Može sve”), uključujući:
- novu ulogu **admin cijele aplikacije**;
- sažetak podrijetla teksta za studenta prije predaje.

Ovaj plan nadopunjuje `EKRANI-ZADACI.md`. Ništa od navedenog nije postojalo na `main` ni u tom planu na dan 19. 12.

## Oznake i pravila

**Linija (vlasnik)**
- **STD**: Studentska.
- **NAS**: Nastavnička.
- **SRV**: Poslužitelj; jedini vlasnik migracija i ugovora.
- **DS**: Design Studio; izgled, samo lokalno.
- **LAB**: LAB-SIGURNOST; dokazi i integritet.
- **PIS**: pisac u oblaku, samo logika. Admin i operater nemaju vlastitu sesiju do pilota.

**Oznake u tablicama**
- **K**: kritično po §4. Traži ODOBRENO neovisnog pregleda na točnom headu.
- **Ovisi**: ovaj zadatak ide tek kad je navedeni zadatak spojen.
- Zadatak s `-SRV` u imenu ide prvi. WEB dio gradi se na spojenom ugovoru.

**Pravila rada**
- Prije zadatka `git grep` traži duplikat u `origin/main`.
- Izgled je u stilu oglednog rada: bez kartica, popisi su redci, „Dodatno” se otvara u prozoru.
- Najviše 400 redaka po PR-u.
- Svaki WEB zadatak ima par **-IZGLED** (DS). DS ga radi nakon logike, lokalno, uz snimke na 1440/1250/1050/400 px.

---

## Val 1: odmah, bez poslužitelja

| ID | Ruta / mjesto | Što | Linija | K |
|---|---|---|---|---|
| ADM-ROK-1 | `/ustanova/ispitni-rokovi` (nova) | Ekran za postojeći `faculty-exam-terms`: prijedlozi rokova (potvrdi/odbij) i drugi rokovi | PIS | |
| ADM-PRD-1 | `/ustanova/predlozak-rada` | Ruta uvozi postavke fakulteta; povezati s `work-template.get/put` | PIS | |
| ADM-PRG-1 | `/ustanova/pregled` | „Što čeka mene”: kandidati, zahtjevi za kolegij, izvozi i prijave, s izravnom radnjom | PIS | |
| OPR-TOP-1 | `/operater/stanje-sustava` (odjeljak) | Topologija dijelova, boja po stanju, klik vodi na metrike; koristi postojeću konstantu `SYSTEM_TOPOLOGY` | PIS | |
| OPR-VER-1 | `/operater/stanje-sustava` (odjeljak) | Verzije WEB/SRV i što je novo; povratak na prethodnu verziju samo kao uputa (uz Daniela) | PIS | |
| NTE-NOV-3 | `/nastavnik/.../rubrika` | Analitika rubrike: raspodjela po kriteriju i najslabiji kriterij grupe | NAS | |
| STE-NOV-3 | `/student/rad/.../povratno` | Povijest povratnih informacija kroz sve verzije rada | STD | |
| STE-NOV-4 | prvi ulazak studenta | Upoznavanje u 3–4 koraka; preskoči, ponovi iz Pomoći | STD | |
| ZAJ-2 | prvi ulazak nastavnika i admina | Isto upoznavanje za nastavnika i admina (dijeli komponentu sa STE-NOV-4) | NAS + PIS | |
| ZAJ-1 | `/profil` „Izgled” | Provjera da STU-POSTAVKE-PRIKAZA vrijedi za sve uloge, ne samo studenta | DS | |
| ZAJ-3 | središte obavijesti | „Označi sve pročitano”, filtar po vrsti | PIS | |
| ZAJ-4 | ljuska, sve uloge | Traka s porukama platforme o smetnjama iz postojećeg `platform.service-notices.get`: otvorene i riješene u zadnjih 7 dana. Greška čitanja ne ruši stranicu. Istu traku poslije koriste ADM-NOV-3 i OPR-ODR-1 | PIS | |

## Val 2: temelji poslužitelja, pa WEB

SRV dijelovi rade se paralelno, unutar SRV granice od 12 pisaca. WEB dio pojedinog zadatka kreće čim mu je ugovor spojen.

| ID | Što | Linija | K | Ovisi |
|---|---|---|---|---|
| ADM-KOR-1-SRV | Ugovor: popis svih korisnika ustanove (uloga, zadnja prijava, stanje) | SRV | | |
| ADM-KOR-1 | `/ustanova/korisnici`: svi korisnici, pretraga, filtar po ulozi | PIS | | ADM-KOR-1-SRV |
| ADM-NOV-1-SRV | Odsjeci, studijski programi i razine; veza kolegija i rada na program | SRV | | |
| ADM-NOV-1 | `/ustanova/studiji` (novi ekran) | PIS | | ADM-NOV-1-SRV |
| ADM-NOV-2-SRV | Akademski kalendar: semestri, praznici, rokovi | SRV | | |
| ADM-NOV-2 | `/ustanova/kalendar`; svi rokovi u aplikaciji poštuju kalendar | PIS | | ADM-NOV-2-SRV |
| ADM-NOV-3-SRV | Obavijesti ustanove: publika (svi ili uloga), trajanje | SRV | | |
| ADM-NOV-3 | `/ustanova/obavijesti` + traka kod korisnika | PIS | | ADM-NOV-3-SRV |
| ADM-NOV-4-SRV | Predlošci e-poruka po ustanovi | SRV | | |
| ADM-NOV-4 | `/ustanova/predlosci-poruka`, s pregledom | PIS | | ADM-NOV-4-SRV |
| ADM-NOV-7-SRV | Prijave problema filtrirane po ustanovi | SRV | | |
| ADM-NOV-7 | `/ustanova/prijave-problema`: samo vlastiti fakultet (operaterski ekran ostaje operateru) | PIS | | ADM-NOV-7-SRV |
| ADM-KOR-4-SRV | Skupni uvoz nastavnika i uloga, pregled prije potvrde | SRV | | |
| ADM-KOR-4 | CSV uvoz na `/ustanova/korisnici` (po uzoru na ISVU uvoz) | PIS | | ADM-KOR-4-SRV |
| ADM-ZNK-1-SRV | Znak ustanove: boja naglaska iz palete, adresa, kontakt, pravilnik | SRV | | |
| ADM-ZNK-1 | `/ustanova/znak-ustanove`: dodatna polja | PIS | | ADM-ZNK-1-SRV |
| OPR-INC-1-SRV | Incidenti: stanja, vremenska crta, poruka za `/stanje` | SRV | | |
| OPR-INC-1 | `/operater/incidenti` (novi) | PIS | | OPR-INC-1-SRV |
| OPR-RED-1-SRV | Pozadinski poslovi: stanje, greške, ponovno pokretanje | SRV | | |
| OPR-RED-1 | `/operater/poslovi` (novi) | PIS | | OPR-RED-1-SRV |
| OPR-SLA-1-SRV | Dostupnost po dijelu i mjesecu | SRV | | |
| OPR-SLA-1 | `/operater/dostupnost` (novi) + izvještaj za ustanovu | PIS | | OPR-SLA-1-SRV |
| OPR-ODR-1-SRV | Najava održavanja; ponuda produljenja roka za predaje u tom razdoblju | SRV | | |
| OPR-ODR-1 | `/operater/odrzavanje` + traka kod korisnika | PIS | | OPR-ODR-1-SRV |
| OPR-CER-1-SRV | Istek TLS-a, DNS, SPF/DKIM (samo čitanje) | SRV | | |
| OPR-CER-1 | `/operater/certifikati` (novi), upozorenje 30 dana prije | PIS | | OPR-CER-1-SRV |
| OPR-MRZ-1-SRV | Promet i latencija po ustanovi, blokirane IP adrese (čitanje) | SRV | | |
| OPR-MRZ-1 | `/operater/mreza` (novi) | PIS | | OPR-MRZ-1-SRV |
| PAR-POR-SRV | Poruke student ↔ nastavnik po radu ili kolegiju | SRV | | |
| NTE-NOV-1 | Poruke na strani nastavnika; „nepročitane” u Zbirnom pregledu | NAS | | PAR-POR-SRV |
| STE-NOV-1 | Poruke na strani studenta | STD | | PAR-POR-SRV |
| NTE-NOV-2-SRV | Skupno ocjenjivanje odabranih predaja | SRV | | |
| NTE-NOV-2 | Skupna radnja u pregledu predaja, uz potvrdu | NAS | | NTE-NOV-2-SRV |
| NTE-NOV-6-SRV | Dolasci (uključuje ih fakultet) | SRV | | |
| NTE-NOV-6 | Dolasci po terminu nastave | NAS | | NTE-NOV-6-SRV |
| STE-NOV-5-SRV | Sažetak podrijetla teksta za studenta: zbirno, bez pojedinosti izvora | SRV + LAB | | |
| STE-NOV-5 | Sažetak prije predaje, **bez riječi „plagijat”**; postojeći test koji je zabranjuje ostaje | STD | | STE-NOV-5-SRV |

## Val 3: kritično (svaki uz neovisni pregled)

| ID | Što | Linija | K | Ovisi |
|---|---|---|---|---|
| ADM-KOR-2-SRV | Promjena uloge (mentor, asistent, demonstrator, admin), razlog, trag | SRV | K | ADM-KOR-1-SRV |
| ADM-KOR-2 | Dijalog promjene uloge na `/ustanova/korisnici` | PIS | K | ADM-KOR-2-SRV |
| ADM-KOR-3-SRV | Pozivnica s unaprijed dodijeljenom ulogom; prijava i dalje isključivo AAI | SRV | K | ADM-KOR-1-SRV |
| ADM-KOR-3 | Pozivnice na `/ustanova/korisnici` | PIS | K | ADM-KOR-3-SRV |
| ADM-KOR-5-SRV | Zaključavanje i otključavanje računa uz razlog | SRV | K | ADM-KOR-1-SRV |
| ADM-KOR-5 | Radnja zaključavanja na `/ustanova/korisnici` | PIS | K | ADM-KOR-5-SRV |
| ADM-TRG-1-SRV | Izvoz traga pristupa i dnevnika radnji, uz zapis tko je izvezao | SRV + LAB | K | |
| ADM-TRG-1 | Gumb izvoza (CSV/PDF) na `trag-pristupa` i `dnevnik-radnji` | PIS | K | ADM-TRG-1-SRV |
| ADM-NOV-5-SRV | Zahtjevi ispitanika: uvid, ispravak, brisanje; rok 30 dana; zakonsko čuvanje blokira brisanje | SRV + LAB | K | |
| ADM-NOV-5 | `/ustanova/zahtjevi-ispitanika` (novi) | PIS | K | ADM-NOV-5-SRV |
| ADM-NOV-6-SRV | Sigurnost ustanove: obvezni drugi faktor za admine i mentore, trajanje sesije, aktivne sesije | SRV | K | |
| ADM-NOV-6 | `/ustanova/sigurnost` (novi) | PIS | K | ADM-NOV-6-SRV |
| OPR-BAK-1-SRV | Popis kopija i probni povrat (samo staging, uz Daniela) | SRV | K | |
| OPR-BAK-1 | Odjeljak „Sigurnosne kopije” na `/operater/stanje-sustava` | PIS | K | OPR-BAK-1-SRV |
| NTE-NOV-4-SRV | Ocjena usmenog dijela i zapisnik obrane s potpisom komisije | SRV + LAB | K | |
| NTE-NOV-4 | Zapisnik obrane i usmeni dio | NAS | K | NTE-NOV-4-SRV |
| NTE-NOV-5-SRV | Prijenos kolegija drugom nastavniku uz potvrdu admina | SRV | K | |
| NTE-NOV-5 | Zahtjev za prijenos (nastavnik) i potvrda (admin) | NAS + PIS | K | NTE-NOV-5-SRV |
| PAR-ZAL-SRV | Žalba na ocjenu: rok fakulteta, obrazloženje, odluka, trag | SRV + LAB | K | |
| STE-NOV-2 | Zahtjev za ponovni pregled ocjene | STD | K | PAR-ZAL-SRV |
| NTE-NOV-7 | Odgovor na žalbu | NAS | K | PAR-ZAL-SRV |
| ZAJ-5 | „Preuzmi moje podatke” na `/profil`, sve uloge. Postojeće rute `profile.my-data-exports.post` i `profile.my-data-export.get`. Poveznica vrijedi 24 sata i jednom, a token se ne sprema i ne zapisuje. Ne zamjenjuje ADM-NOV-5 | PIS | K | |
| ADM-PRI-1 | `/ustanova/pregled-pristupa` (novi): tko ima koju ulogu, otkad i tko ju je potvrdio; izvoz CSV. Postojeće rute `institution.access-list.get` i `institution.access-list-export.get`. Ekran piše da se svako čitanje bilježi | PIS | K | |
| ADM-ODL-1 | „Osoba odlazi” na pregledu pristupa, uz razlog i potvrdu. Postojeća ruta `institution.person-offboarding.post`. Prije potvrde piše da se gase uloge i sesije, a kolegiji i mentorstva ostaju, uz poveznicu na prijenos | PIS | K | ADM-PRI-1 |
| ADM-IST-1-SRV | Čitanje isteka uloge za pregled pristupa: tko ima istek, do kada i zašto. `institution.role-expiry.post` istek samo upisuje, a nijedan odgovor `institution.*` ga ne vraća. Dodatna ruta, bez promjene postojećih | SRV | K | |
| ADM-IST-1 | Istek uloge nastavnika ili admina na pregledu pristupa: prikaz postojećeg isteka, postavljanje uz datum i razlog, ukidanje. Upis kroz postojeću rutu `institution.role-expiry.post`. Datum po satu ustanove; 409 kad nijedan drugi admin nema ulogu bez isteka | PIS | K | ADM-PRI-1, ADM-IST-1-SRV |

## Val 4: admin cijele aplikacije (nova uloga)

Sve ide redom iza PLT-ULO-1-SRV. Pristup je samo s drugim faktorom (sigurnosni ključ). Svaka radnja ide u nepromjenjiv dnevnik.

| ID | Što | Linija | K | Ovisi |
|---|---|---|---|---|
| PLT-ULO-1-SRV | Uloga `platform_admin`: migracija, RLS, obvezni drugi faktor, ugovor | SRV | K | |
| PLT-ULO-1 | Rute `/platforma/*`, pristup u `routes.ts`, izbornik uloge | PIS | K | PLT-ULO-1-SRV |
| PLT-DNE-1-SRV | Dnevnik platforme: nepromjenjiv zapis, izvoz | SRV + LAB | K | PLT-ULO-1-SRV |
| PLT-DNE-1 | `/platforma/dnevnik` | PIS | K | PLT-DNE-1-SRV |
| PLT-UST-1-SRV | Popis ustanova: stanje (pilot, aktivna, zamrznuta), brojke | SRV | | PLT-ULO-1-SRV |
| PLT-UST-1 | `/platforma/ustanove` | PIS | | PLT-UST-1-SRV |
| PLT-UST-2-SRV | Nova ustanova: AAI domena, prvi admin, zadane postavke; spaja `lekta.faculty-requests` | SRV | K | PLT-UST-1-SRV |
| PLT-UST-2 | Čarobnjak „Nova ustanova” | PIS | K | PLT-UST-2-SRV |
| PLT-ZNA-1-SRV | Uključivanje funkcija po ustanovi | SRV | K | PLT-ULO-1-SRV |
| PLT-ZNA-1 | `/platforma/funkcije` | PIS | K | PLT-ZNA-1-SRV |
| PLT-PRA-1-SRV | Verzije pravnih tekstova i ponovna potvrda korisnika | SRV | K | PLT-ULO-1-SRV |
| PLT-PRA-1 | `/platforma/pravni-tekstovi` + dijalog potvrde kod korisnika | PIS | K | PLT-PRA-1-SRV |
| PLT-UGO-1-SRV | Ugovori i licence po ustanovi (bez naplate; naplata ide samo uz Daniela) | SRV | | PLT-UST-1-SRV |
| PLT-UGO-1 | `/platforma/ugovori` | PIS | | PLT-UGO-1-SRV |
| PLT-MET-1 | `/platforma/metrike`: zbirno, najmanje 5 po skupini (postojeći `usage-metrics` po ustanovi) | PIS | | PLT-UST-1-SRV |
| PLT-OBJ-1 | `/platforma/obavijesti`: poruka svim ustanovama (koristi ADM-NOV-3-SRV) | PIS | | ADM-NOV-3-SRV, PLT-ULO-1 |
| PLT-POD-1-SRV | Podrška: sve prijave, dodjela, odgovor korisniku | SRV | | PLT-ULO-1-SRV |
| PLT-POD-1 | `/platforma/podrska` | PIS | | PLT-POD-1-SRV |
| PLT-UVI-1-SRV | „Pogledaj kao korisnik”: samo čitanje, pristanak korisnika, vremensko ograničenje, trag vidljiv korisniku | SRV + LAB | K | PLT-DNE-1-SRV |
| PLT-UVI-1 | Pomoć korisniku na `/platforma/podrska` | PIS | K | PLT-UVI-1-SRV |

## Čeka Daniela (§6)

**OPR-NAD-1 i OPR-NAD-1-SRV: hvatanje grešaka u pregledniku i `X-Request-Id`.**
- Alat: GlitchTip, prema `docs/ops/NADZOR-PRIJEDLOG.md`. Uzimam ga jer je MIT licenca; Sentry nije dopustiva licenca.
- Postavljanje poslužitelja alata i tajne idu samo uz Daniela.
- Do tada se smije napraviti samo WEB i SRV dio koji šalje na podesivu adresu, a u razvoju je isključen.

## Brojke

| Val | Zadataka | Kritičnih |
|---|---|---|
| 1 | 12 | 0 |
| 2 | 37 | 0 |
| 3 | 26 | 26 |
| 4 | 20 | 12 |
| Čeka Daniela | 2 | 0 |
| **Ukupno** | **97** | **38** |

Uz to svaki WEB zadatak dobiva par **-IZGLED** (DS).

Dodano 22. 12. 2026. iz [ARHITEKTURA-ULOGA](../ARHITEKTURA-ULOGA.md), faza 8: ZAJ-4, ZAJ-5, ADM-PRI-1, ADM-ODL-1 i ADM-IST-1. Poslužitelj za njih postoji, osim čitanja isteka uloge: zato je uz ADM-IST-1 dodan preduvjet ADM-IST-1-SRV. Gradnja čeka odobrenje orkestratora.

## Spomenuto u povijesti koda

Commitovi na `main` čija poruka navodi ID (WEB @721143d95, SRV @6d47bcf4). Spomen nije dokaz da je kartica dovršena: prije posla provjeri kod.

| ID | Commit |
|---|---|
| ADM-ROK-1 | WEB 7ad98dd09 |
| ADM-PRG-1 | WEB 7ad98dd09 |
| OPR-TOP-1 | WEB 7ad98dd09 |
| OPR-VER-1 | WEB 749af4a03 |
| NTE-NOV-3 | WEB 01d025ef7, 552a97a61 |
| STE-NOV-3 | WEB d0f653208 |
| STE-NOV-4 | WEB f7efba8b7, 3f144046c |
| ZAJ-2 | WEB f7efba8b7, 3f144046c |
| ADM-KOR-1-SRV | SRV 9c1516a7 |
| ADM-KOR-1 | WEB 54387cb16 |
| OPR-CER-1-SRV | SRV 09ed3771 |
| STE-NOV-1 | WEB a4143583b |
