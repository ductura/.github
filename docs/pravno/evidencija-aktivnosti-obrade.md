# Evidencija aktivnosti obrade, čl. 30. GDPR-a (predložak)

> **PREDLOŽAK, nije pravni savjet ni pravno mišljenje.** Dio A je evidencija izvršitelja obrade (operater usluge Ductura) prema čl. 30. st. 2. GDPR-a. Dio B je nacrt evidencije voditelja obrade (fakultet) prema čl. 30. st. 1., koji fakultet preuzima i dovršava uz službenika za zaštitu podataka. Tekst opisuje što sustav radi prema repozitoriju i `docs/ductus`; ne ocjenjuje zakonitost i ne obećava ništa što nije izgrađeno. Polja **[UPIŠI]** popunjavaju Daniel ili fakultet. Polja **[PRAVNIK]** čekaju pravno mišljenje. Bez osobnih podataka, ključeva i adresa baza.
>
> Verzija: **[UPIŠI: broj verzije]** · Datum: **[UPIŠI]** · Stanje činjenica o sustavu: 11. 12. 2026. · Evidenciju vodi (operater): **[UPIŠI: ime i uloga]** · Evidenciju vodi (fakultet): **[UPIŠI: ime i uloga]**
>
> Namjena: evidencija za Srce i fakultete (Daniel, 10. 12. 2026.). Veze: politika privatnosti `docs/pravno/politika-privatnosti.md`, ugovor o obradi `docs/pravno/ugovor-o-obradi-dpa.md`, ulaz za DPIA `docs/pravno/dpia-ulaz-za-fakultet.md`, bilješka o Aktu o UI `docs/pravno/eu-ai-akt-klasifikacija.md`, tehničke i organizacijske mjere `docs/pravno/tehnicke-organizacijske-mjere.md`. Odnos prema ranijem nacrtu: `docs/pravo/EVIDENCIJA-OBRADA.md` je radni nacrt s obradama O-1 do O-18; ovaj predložak preuzima te oznake i ne mijenja taj nacrt.

## 0. Kako se koristi

- Raspodjela uloga je radni prijedlog: fakultet je voditelj, operater izvršitelj (D-29, D-194 t. 6). Potvrđuje je **[PRAVNIK]**.
- Evidencija se vodi u pisanom obliku, uključujući elektronički, i daje se nadzornom tijelu na zahtjev (čl. 30. st. 3. i 4.). Primjenjuje li se iznimka iz čl. 30. st. 5., ocjenjuje **[PRAVNIK]**; ovaj predložak pretpostavlja da se evidencija vodi.
- Oznake stanja: **izgrađeno** (kod postoji u repozitoriju), **planirano** (samo u dokumentima ili kod koji nitko ne poziva), **odluka** (ODLUČENO), **prijedlog** (nije odlučeno). Ništa planirano nije obećanje.
- Brojevi klasa su iz `docs/ductus/privacy/06-klase-podataka.md` (klase 1 do 31). Oznake O-1 do O-18 su iz `docs/pravo/EVIDENCIJA-OBRADA.md`.
- Stanje izgradnje u ovom dokumentu preuzeto je iz dokumenata, ne iz izravne provjere koda. Prije predaje fakultetu osvježiti: **[UPIŠI: datum provjere i SHA repozitorija]**.
- Pilot sa stvarnim studentima ne počinje prije DPIA fakulteta i pravnog mišljenja (D-29, D-55, D-143). Do tada sustav radi samo s izmišljenim podacima.

## Dio A. Evidencija izvršitelja obrade (čl. 30. st. 2.)

Jedan primjerak po voditelju (fakultetu). Ako operater radi za više fakulteta, retci A-2 i A-3 ponavljaju se za svakog: **[UPIŠI: jedan dokument po fakultetu ili zajednički s prilogom]**.

| Oznaka | Stavka (čl. 30. st. 2.) | Sadržaj | Stanje |
| --- | --- | --- | --- |
| A-1 | Izvršitelj: ime i kontakt (t. a) | **[UPIŠI: naziv pravne osobe operatera, pravni oblik, OIB, sjedište, kontakt za zaštitu podataka]** | Pravna osoba operatera je preduvjet ugovora o obradi (D-194 t. 3 i 6) |
| A-2 | Voditelj u čije ime se obrađuje (t. a) | **[UPIŠI: naziv fakulteta, OIB, sjedište, kontakt]** | prijedlog (D-29); **[PRAVNIK]** |
| A-3 | Službenik za zaštitu podataka voditelja i izvršitelja; predstavnik, ako postoji (t. a) | Fakultet: **[UPIŠI: ime i kontakt]**. Operater: **[UPIŠI: ime i kontakt ili „nije imenovan”]**. Je li operater dužan imenovati službenika: **[PRAVNIK]** | |
| A-4 | Ugovor o obradi (čl. 28.) | `docs/pravno/ugovor-o-obradi-dpa.md`; datum potpisa **[UPIŠI]** | predložak, nije potpisan |
| K-1 | Kategorija obrade: prijava i sesije (O-1) | Prijava isključivo preko AAI@EduHr (OIDC, Authorization Code s PKCE-om). Račun, ime i prezime, sesija. Lozinku operater ne vidi ni ne sprema (D-09). Klase 1, 2, 3 | izgrađeno |
| K-2 | Nastava i članstvo; zadaci, pravila, obavijesti (O-3, O-4) | Kolegiji, članstvo, uloge, mentorstva, zadaci i njihove verzije, pravila fakulteta, jezik rada, oznaka prilagodbe, obavijesti i njihove potvrde, trag promjena ovlasti. Klase 4 do 7, 9, 10, 26 | izgrađeno; čitanje obavijesti u sučelju planirano |
| K-3 | Pisanje rada i evidencija nastanka (O-5, O-6) | Projekt i dokument, revizije, kontrolne točke s punim tekstom, odsječci promjena, potvrde s hashem. Lokalni dnevnik u pregledniku dok se rad ne sinkronizira. Klase 11, 13, 14, 21, 27, 30 | izgrađeno; potpis potvrda izvan razvoja i testa planirano (KMS, D-92) |
| K-4 | Vrijeme po promjeni (D-143) | Redoslijed i vrijeme svake promjene dokumenta, zasebna klasa 22. Lokalno se bilježi; slanje poslužitelju planirano | samo demo i testovi s izmišljenim podacima; sa stvarnim studentima tek uz DPIA i mišljenje |
| K-5 | Prikaz uživo, sažetak procesa, ponovni prikaz (O-7) | Nastavnik zadatka i mentor čitaju rad po odnosu (Ustav C-23, D-142). Čitanje nastavničke uloge ostavlja zapis pristupa. Klase 15, 21, 25 | izgrađeno, uključujući studentov uvid u vlastiti zapis pristupa |
| K-6 | Predaja, komentari, dorade (O-8) | Predani rad, potvrda predaje, komentari, zahtjevi za doradu i odgovori. Klase 16, 18, 19, 27 | izgrađeno |
| K-7 | Kriteriji ocjene i ocjena | Radni kriteriji ocjene rada (šest kriterija, procjena i bilješka nastavnika) vidljivi su studentu vlasniku rada (D-317). Ocjena i obrazloženje vide se studentu tek nakon objave (PRODUCT §5 pr. 5). Ocjenu daje nastavnik; sustav ne ocjenjuje (D-01). Klasa u `06` nije dodijeljena | **[UPIŠI: stanje izgradnje, tablice i klasa]** |
| K-8 | Podudaranje s odgovorom AI pomoćnika (O-9) | Deterministička usporedba teksta (8 i više riječi zaredom), bez modela. Nije dokaz autorstva, ne blokira predaju, ne ulazi u ocjenu. Klasa 24 | **[UPIŠI: stanje]**; ne uključuje se sa stvarnim studentima bez mišljenja |
| K-9 | AI pomoćnik (O-10) | Odlomak koji student sam pošalje i poslužiteljske upute. Identitet iz AAI@EduHr ne ulazi u upit. Zapis prijenosa nosi samo hash. Izjava o pomoći AI-ja. Klase 17, 24 | **isključen za prave studente** (`ai_disabled`) dok nema pravnog mišljenja i DPIA (D-316); demo samo s izmišljenim podacima |
| K-10 | Prijava problema (O-11) | Opis problema do 1000 znakova i zatvoreni tehnički kontekst, bez teksta rada. Klasa 31 | izgrađeno (API put); čitanje za podršku je zaseban korak |
| K-11 | Prihvat pravnih tekstova (O-12) | Tko je prihvatio koju verziju uvjeta i politike i kada (D-301) | **[UPIŠI: stanje]** |
| K-12 | Zapisi rada sustava (O-2) | Zatvoreni kodovi grešaka bez imena, identifikatora osoba i teksta rada. Upozorenja spremnika evidencije nose identifikator ustanove, paketa i hash odsječka. Središnji zapis događaja sa skraćenom IP adresom i identifikatorom zahtjeva: **[UPIŠI: potvrditi što se sprema]** | dijelom izgrađeno; opseg i rok otvoreni |
| K-13 | Sigurnosne kopije (O-15) | Kopije baze i pohrane objekata, sve klase. Klasa 29 | alat za šifriranu kopiju baze izgrađen; redovito pokretanje i kopija pohrane objekata planirano; rok po vrsti kopije nije odlučen (D-12) |
| K-14 | Evaluacija pilota (O-16) | Ankete i razgovori, odvojeno od evidencije nastanka. Klasa 8 | planirano |
| K-15 | Uzajamna recenzija i izvozni paket (O-17, O-18) | Tuđi rad u krugu anonimne recenzije (recenzent je neutralna uloga). Paket vlastitih podataka studenta s poveznicom od 24 sata (D-173). Klasa 20 | **[UPIŠI: stanje; izvori se razlikuju, vidi §7 t. 6]** |
| A-5 | Prijenosi u treću zemlju i zaštitne mjere (t. c) | Jedini predviđeni prijenos: AI pomoćnik, OpenAI Ireland Ltd, standardne ugovorne klauzule (SCC 2021). Vrijedi samo kad je pomoćnik uključen. Pojedinosti u §2. Ostali dobavljači: **[UPIŠI: lokacije i mehanizmi iz ugovora]** | za prave studente nema prijenosa dok je pomoćnik isključen |
| A-6 | Opći opis tehničkih i organizacijskih mjera (t. d, čl. 32. st. 1.) | Vidi `docs/pravno/tehnicke-organizacijske-mjere.md`. Ovdje se mjere ne ponavljaju | dokument u izradi |

Obrade u kojima bi operater mogao biti samostalni voditelj, a ne izvršitelj (administratori platforme O-13, podaci o ustanovi O-14, dio zapisa rada sustava O-2): **[PRAVNIK]**. Ako se to potvrdi, operater za njih vodi vlastitu evidenciju prema čl. 30. st. 1.: **[UPIŠI]**.

## Dio B. Nacrt evidencije voditelja obrade (čl. 30. st. 1.)

Nacrt je pomoć fakultetu. Fakultet ga preuzima u vlastitu evidenciju i odgovara za njezin sadržaj.

- Voditelj (t. a): **[UPIŠI: naziv fakulteta, adresa, OIB, kontakt]**. Zajednički voditelj, ako postoji: **[UPIŠI]**, **[PRAVNIK]**.
- Službenik za zaštitu podataka (t. a): **[UPIŠI: ime, e-pošta, telefon]**.
- Pravna osnova po aktivnosti nije obvezni dio čl. 30., ali je fakultet upisuje radi cjelovitosti: **[UPIŠI: čl. 6. st. 1. točka]**, **[PRAVNIK]**. Privola nije osnova (D-29).
- Opis mjera (t. g): `docs/pravno/tehnicke-organizacijske-mjere.md`, uz mjere samog fakulteta **[UPIŠI]**.

Ispitanici: S student, N nastavnik ili mentor, O osoblje ustanove s ulogom u sustavu. Primatelji unutar fakulteta vide podatke samo po odnosu (student u kolegiju, nastavnik zadatka, mentor rada; Ustav C-23). Operater i njegovi podizvršitelji (§1) su primatelji u svakom retku i ne ponavljaju se.

| # | Aktivnost i svrha (t. b) | Ispitanici (t. c) | Kategorije podataka i klase (t. c) | Primatelji (t. d) | Prijenos izvan EU/EGP (t. e) | Rok brisanja (t. f) | Stanje |
| --- | --- | --- | --- | --- | --- | --- | --- |
| B-1 | Prijava i zaštita sesije | S, N, O | AAI atributi: `hrEduPersonUniqueID`, izdavatelj i `sub`, ustanova iz `hrEduPersonHomeOrg` (sirova vrijednost se ne sprema), ime i prezime. Sesija: hash tokena, nastanak, istek, zatvaranje. OIB i e-pošta se ne preuzimaju. Klase 1, 2, 3 | ime vide nastavnik, mentor i administrator ustanove | ne | sesije: 30 dana nakon kraja (odluka D-273). Račun i ime: **[UPIŠI]** | izgrađeno |
| B-2 | Organizacija nastave: kolegiji, članstvo, uloge, mentorstva | S, N, O | članstvo, seminarske grupe, kodovi i pokušaji upisa, uloge, mentorstva, trag promjena ovlasti. Klase 4, 5, 26 | nastavnik kolegija, administrator ustanove | ne | **[UPIŠI]** (D-30 prijedlog) | izgrađeno |
| B-3 | Zadaci, pravila fakulteta, obavijesti | N, S | zadaci i verzije, pravila o AI-ju, jezik rada, oznaka prilagodbe (bez razloga, D-50), obavijesti, potvrda obavijesti. Klase 6, 7, 9, 10 | studenti kolegija, nastavnik | ne | **[UPIŠI]** | izgrađeno |
| B-4 | Pisanje rada i zapis nastanka rada | S | tekst rada, revizije, kontrolne točke, odsječci promjena (vrijeme zaokruženo na minutu, D-24), hash i potvrde. Klase 11, 13, 14, 21, 27 | student; nastavnik zadatka i mentor | ne | revizije: prijedlog „do kraja akademske godine”. Odsječci: prijedlog „kao predaja”. Hash i potvrde: vidi §3. **[UPIŠI]** | izgrađeno |
| B-5 | Vrijeme po promjeni za ponovni prikaz (D-143) | S | redoslijed i vrijeme svake promjene. Klasa 22. Je li biometrijski podatak: **[PRAVNIK]** (D-55) | nastavnik zadatka, mentor, student | ne | **[UPIŠI]**; D-143 traži kraći rok od ostale evidencije | samo demo s izmišljenim podacima |
| B-6 | Prikaz rada uživo i sažetak procesa (D-142) | S, N | stanje prikaza, sažetak procesa, zapis pristupa (tko je kada otvorio rad). Klase 15, 21, 25 | nastavnik zadatka, mentor; student vidi svoj rad i svoj zapis pristupa | ne | stanje prikaza briše se pri kraju rada ili povlačenju (D-12). Zapis pristupa: prijedlog „dulje od predaje”. **[UPIŠI]** | izgrađeno, uključujući uvid studenta u zapis pristupa |
| B-7 | Predaja rada, komentari, dorade | S, N | predani rad, potvrda predaje, komentari, zahtjevi za doradu i odgovori. Klase 16, 18, 19, 27 | student, nastavnik zadatka, mentor | ne | prijedlog „prema pravilniku fakulteta”: **[UPIŠI: pravilnik i rok]** | izgrađeno |
| B-8 | Ocjenjivanje: kriteriji ocjene, ocjena i obrazloženje | S, N | radni kriteriji ocjene (procjena i bilješka nastavnika), ocjena, obrazloženje (D-317, PRODUCT §5 pr. 5) | student vlasnik rada, nastavnik | ne | **[UPIŠI]**. Vodi li se službena ocjena u Ducturi ili samo u sustavu fakulteta: **[UPIŠI]** | **[UPIŠI: stanje]** |
| B-9 | Oznake podrijetla teksta i podudaranja s odgovorom AI-ja | S, N | deterministička usporedba, oznaka „za pregled”. Nije dokaz autorstva, ne ulazi u ocjenu. Klasa 24 | nastavnik; student vidi isto | ne | **[UPIŠI]** | samo demo do mišljenja i DPIA |
| B-10 | AI pomoćnik pri pisanju | S | odlomak koji student sam pošalje, odgovor, izjava o pomoći AI-ja, zapis prijenosa (samo hash). Klase 17, 24 | OpenAI Ireland Ltd, samo kad je pomoćnik uključen | **da, uz SCC 2021** (§2) | **[UPIŠI]** | isključen za prave studente |
| B-11 | Podrška: prijava problema | S, N | opis problema i zatvoreni tehnički kontekst, bez teksta rada. Klasa 31 | podrška operatera | ne | **[UPIŠI]** | izgrađeno (API put) |
| B-12 | Sigurnost i rad sustava: tehnički zapisi | S, N, O | događaji, skraćena IP adresa i identifikator zahtjeva **[UPIŠI: potvrditi što se sprema]**; bez teksta rada | operater | **[UPIŠI]** | **[UPIŠI]** (otvoreno) | dijelom izgrađeno |
| B-13 | Prihvat uvjeta i politike | S, N, O | verzija prihvaćenog teksta i vrijeme (D-301) | operater | ne | **[UPIŠI]**; stara verzija teksta se ne briše | **[UPIŠI: stanje]** |
| B-14 | Sigurnosne kopije | svi | sve klase; klasa 29 | dobavljač kopija **[UPIŠI]** | **[UPIŠI]** | rok po vrsti kopije **[UPIŠI]** (D-12) | alat za šifriranu kopiju baze izgrađen; redovito pokretanje i kopija pohrane objekata planirano |
| B-15 | Evaluacija pilota | S, N | ankete i razgovori. Klasa 8 | tim pilota **[UPIŠI]** | **[UPIŠI]** | prijedlog „do kraja evaluacije” | planirano |
| B-16 | Uzajamna recenzija; izvoz vlastitih podataka | S | tuđi rad u krugu recenzije; izvozni paket. Klasa 20 | recenzent (neutralna uloga), nastavnik; student | ne | izvozni paket: 24 sata (odluka D-173, D-273) | **[UPIŠI: stanje]** |

Posebne kategorije podataka i podaci trećih osoba mogu se pojaviti u slobodnom tekstu (tekst rada, komentari, opis problema). Sustav ih ne traži i ne prepoznaje. Pravilo ustanove o unosu takvih podataka: **[UPIŠI]**. Je li oznaka prilagodbe podatak o zdravlju: **[PRAVNIK]**.

Ne bilježi se: koja je tipka pritisnuta, druge aplikacije i kartice, kamera, mikrofon, zaslon (PRODUCT §5, §9). Pojedinosti: `dpia-ulaz-za-fakultet.md` §1.5.

## 1. Primatelji i podizvršitelji

Dobavljači **nisu ugovoreni ni konačno odabrani** (D-08, dio o dobavljačima je prijedlog). Dokumenti navode različite kandidate; konačni popis upisuje se iz ugovora, ne iz ovog predloška. Odluka: sadržaj radova ostaje u EU (D-08, dio o aplikaciji).

| Primatelj | Namjena | Lokacija | Prijenos izvan EU/EGP | Stanje |
| --- | --- | --- | --- | --- |
| Hosting poslužitelja i baze: **[UPIŠI: dobavljač]** | poslužitelj, baza, kopije baze | **[UPIŠI]** (ugovor o obradi, Prilog 3, navodi EU, Frankfurt) | **[UPIŠI]** | DPA **[UPIŠI: da/ne, datum]** |
| Hosting web aplikacije: **[UPIŠI: dobavljač, samo ako se koristi]** | web aplikacija i rub | **[UPIŠI]** | **[UPIŠI]** | DPA **[UPIŠI]** |
| Pohrana objekata: **[UPIŠI: dobavljač]** | odsječci evidencije, jedan spremnik po domeni ustanove (D-102) | **[UPIŠI]** | **[UPIŠI]** | nije izabrano |
| Dobavljač kopija: **[UPIŠI]** | šifrirana kopija baze i objekata | **[UPIŠI]** | **[UPIŠI]** | alat izgrađen; račun i redovito pokretanje planirano |
| AWS KMS | potpis potvrda; prima samo prefiksirani digest (D-92) | **[UPIŠI: regija u EU, ako se potvrdi]** | **[UPIŠI]** | planirano (D-71, D-92) |
| OpenAI Ireland Ltd | odgovor AI pomoćnika (D-316) | EU projekt, ako ga Daniel uključi **[UPIŠI: da/ne, datum]** | **da; SCC 2021, ne DPF** | DPA od 1. 1. 2026.; za prave studente isključeno |
| Praćenje grešaka, nadzor dostupnosti, e-pošta | **[UPIŠI: samo ako se uvede]** | **[UPIŠI]** | **[UPIŠI]** | planirano; nije odabrano |

Srce (AAI@EduHr) je izvor identiteta. Je li izvršitelj, zasebni voditelj ili primatelj: **[PRAVNIK]**. Ne navodi se kao podizvršitelj dok ta ocjena ne postoji.

Primatelji unutar fakulteta (nastavnici, mentori, administrator ustanove) nisu treće strane; navedeni su po aktivnosti u Dijelu B. Operater po pravilu ne vidi sadržaj radova (D-172).

## 2. Prijenosi u treće zemlje

- Zadani smještaj podataka je EU. Lokacije po dobavljaču: **[UPIŠI: iz ugovora]**. Je li lokacija obrade dovoljna kad matična grupa dobavljača ima sjedište izvan EU-a: **[PRAVNIK]**.
- Jedini predviđeni prijenos je AI pomoćnik. Ugovorna strana je OpenAI Ireland Ltd. DPA vrijedi od 1. 1. 2026. Mehanizam prijenosa su standardne ugovorne klauzule (SCC 2021), ne okvir EU-SAD (DPF).
- DPF: Opći sud EU potvrdio ga je 3. 9. 2025. (T-553/23). Žalba C-703/25 P je u tijeku. SCC je zato mehanizam neovisan o ishodu žalbe. Procjena učinka prijenosa: **[PRAVNIK]**.
- EU rezidentnost API-ja postoji (projekt u regiji EU). Preporuka je uključiti je prije pilota. Postavku računa radi Daniel: **[UPIŠI: datum uključivanja]**. Regionalna pohrana ne znači nužno regionalnu obradu: **[PRAVNIK]**.
- Što odlazi: samo odlomak koji student sam pošalje i poslužiteljske upute. AAI atributi i podaci o procesu pisanja ne odlaze. Čuvanje kod pružatelja i nulta retencija: **[UPIŠI: ZDR da/ne]**.
- Model računa (projekt operatera ili studentov vlastiti račun, D-316, D-194 t. 6) nije pravno potvrđen: **[PRAVNIK]**. Ovaj predložak opisuje projekt operatera **[UPIŠI: potvrditi]**.
- Stanje: pomoćnik je isključen za prave studente, pa prijenosa stvarnih podataka nema.

## 3. Rokovi čuvanja

Odlučena su samo tri roka. Sve ostalo je prijedlog ili nepoznato (D-30 je prijedlog; potvrđuju fakultet i službenik za zaštitu podataka). Kod ne briše ništa bez upisanog broja dana. Izvori: `docs/ductus/privacy/07-prijedlog-rokova-cuvanja.md`, `docs/pravo/ROKOVI-CUVANJA.md`.

| Klasa | Podatak | Rok | Vrsta | Stanje u kodu |
| --- | --- | --- | --- | --- |
| 3 | Sesije | 30 dana nakon kraja; sesija istječe nakon 12 sati | odluka (D-273 MQ08) | brisanje izgrađeno; pokreće li ga raspored: **[UPIŠI]** |
| 20 | Izvozni paket | 24 sata, koliko i poveznica | odluka (D-173, D-273) | **[UPIŠI: stanje]** |
| 23 | Odbačeni privremeni objekti | brišu se prije potvrde D-30; trajanje nije zapisano | odluka (D-273 MQ08) | planirano |
| 13 | Revizije dokumenta | do kraja akademske godine | prijedlog | samo brojanje (probni prolaz) |
| 16, 18, 19, 21 | Predani rad, komentari, dorade, odsječci | prema pravilniku fakulteta **[UPIŠI: pravilnik i rok]** | prijedlog | nema brisanja |
| 25 | Zapis pristupa radu | dulje od predaje **[UPIŠI: koliko]** | prijedlog | samo brojanje |
| 27 | Hash i potvrde | rok klase 16 uz rok za prigovor **[UPIŠI: rok za prigovor]** | prijedlog | ne brišu se (D-272 MQ06); do potvrde tretiraju se kao osobni podatak (D-264 Q11), **[PRAVNIK]** |
| 8 | Evaluacija pilota | do kraja evaluacije | prijedlog | planirano |
| 15 | Stanje prikaza uživo | briše se pri kraju rada ili povlačenju (D-12); rok **[UPIŠI]** | nepoznato | samo brojanje |
| 22 | Vrijeme po promjeni | **[UPIŠI]**; kraći rok od ostale evidencije (D-143) | nepoznato | samo brojanje |
| 17, 24 | Izjava o AI-ju, zapis pomoćnika | **[UPIŠI]** | nepoznato | planirano |
| 1, 2, 4 do 7, 9 do 11, 14, 26, 28, 31 | Račun, ime, nastava, uloge, obavijesti, zadaci, pravila, dokument, kontrolne točke, trag ovlasti, evidencija brisanja, prijave problema | **[UPIŠI]** | nepoznato | nema brisanja |
| | Ocjena i kriteriji ocjene | **[UPIŠI]** | nepoznato | **[UPIŠI]** |
| | Tehnički zapisi rada sustava | **[UPIŠI]** | nepoznato | **[UPIŠI]** |
| 29 | Kopije | rok po vrsti kopije **[UPIŠI]** (D-12). PITR od 3 dana je tehnička postavka, ne rok | alat kopije briše skupove starije od zadanog roka (zadano 30 dana) | alat za šifriranu kopiju baze izgrađen; redovito pokretanje i kopija pohrane objekata planirano |
| 30 | Lokalni dnevnik u pregledniku | živi do sinkronizacije; briše se pri odjavi. Rok trajanja **[UPIŠI]** (D-118, D-122) | nepoznato | izgrađeno |

Izbrisani podatak može ostati u kopijama do isteka njihova roka. Brisanje u kopijama i brisanje računa nisu izgrađeni. Povlačenje studenta: predani radovi ostaju po pravilima fakulteta, ostalo se briše (D-12).

## 4. Tehničke i organizacijske mjere

Opći opis mjera iz čl. 30. st. 1. t. g i st. 2. t. d nalazi se u `docs/pravno/tehnicke-organizacijske-mjere.md`. Ovaj dokument ga ne ponavlja. Dovoljnost mjera ocjenjuju službenik za zaštitu podataka i **[PRAVNIK]**. Mjere samog fakulteta (pristup zaposlenika, uređaji, edukacija): **[UPIŠI]**.

## 5. AAI@EduHr i AZOP

- Pravila certificiranja usluge za AAI@EduHr traže objavljenu politiku privatnosti i godišnje certificiranje. Atributi se smiju primati samo prema Registru resursa: **[UPIŠI: datum i broj registracije usluge]**.
- Točan tekst Pravilnika (v1.3.1) **nije potvrđen**. Daniel traži potvrdu od Srca: **[UPIŠI: odgovor Srca]**.
- Primaju se `hrEduPersonUniqueID`, `hrEduPersonHomeOrg` te ime i prezime. `hrEduPersonAffiliation` se ne čita: **[UPIŠI: traži li se]**. E-pošta, OIB, adresa i telefon se ne traže. Točni nazivi atributa za ime i opseg pod kojim ih AAI pušta: **[UPIŠI: potvrditi nakon registracije]**.
- Odluka AZOP-a KLASA 004-04/18-01/01 od 21. 12. 2018. (azop.hr), točke 1, 7 i 10, relevantna je za ocjenu je li DPIA obvezna. Doslovni tekst točaka nije u repozitoriju: **[UPIŠI]**. Koja se točka odnosi na koju aktivnost: **[PRAVNIK]**. Odgovori po točkama: `dpia-ulaz-za-fakultet.md` §5.

## 6. Polja za popunjavanje (Daniel / fakultet)

| Polje | Tko | Vrijednost |
| --- | --- | --- |
| Operater: pravna osoba, OIB, sjedište, kontakt | Daniel | **[UPIŠI]** |
| Fakultet: naziv, OIB, sjedište, službenik za zaštitu podataka | fakultet | **[UPIŠI]** |
| Pravna osnova po aktivnosti (B-1 do B-16) | fakultet, pravnik | **[UPIŠI]** |
| Konačni popis dobavljača, lokacije, DPA-i | Daniel | **[UPIŠI]** |
| Rokovi čuvanja po klasi i rok kopija | fakultet | **[UPIŠI]** |
| EU projekt i nulta retencija kod pružatelja AI-ja | Daniel | **[UPIŠI]** |
| Registracija u Registru resursa; odgovor Srca o Pravilniku | Daniel, fakultet | **[UPIŠI]** |
| Opseg tehničkih zapisa (što se sprema, rok) | Daniel | **[UPIŠI]** |
| Stanje izgradnje za K-7, K-8, K-11, K-15 | Daniel | **[UPIŠI]** |
| Datum sljedećeg pregleda evidencije | operater, fakultet | **[UPIŠI]** (predloženo: pri svakoj promjeni obrade ili dobavljača i najmanje godišnje) |

## 7. Otvorena pitanja za pravnika

1. Uloga (voditelj ili izvršitelj) po obradi; obrade u kojima je operater samostalni voditelj (O-2, O-13, O-14).
2. Uloga Srca (AAI@EduHr).
3. Jesu li hash i potvrde osobni podatak; rok i rok za prigovor na predaju.
4. Procjena učinka prijenosa za OpenAI; odnos regionalne pohrane i obrade; model računa.
5. Primjena iznimke iz čl. 30. st. 5. i obveza operatera da imenuje službenika za zaštitu podataka.
6. Izvozni paket i uzajamna recenzija: `docs/ductus/privacy/06` i `dpia-ulaz-za-fakultet.md` navode da izvoz s poslužitelja nije izgrađen, a `docs/pravo/EVIDENCIJA-OBRADA.md` navodi obrade O-17 i O-18 kao dodane. Stanje potvrditi iz koda prije upisa.
7. Vrijeme po promjeni kao mogući biometrijski podatak; oznaka prilagodbe kao podatak o zdravlju.

## 8. Izvori činjenica

`docs/ductus/DECISIONS.md` (D-01, D-08, D-09, D-12, D-24, D-29, D-30, D-50, D-55, D-92, D-102, D-142, D-143, D-172, D-173, D-194, D-264, D-272, D-273, D-301, D-316, D-317); `docs/ductus/PRODUCT.md` §5, §9; `docs/ductus/privacy/04`, `06`, `07`, `08`; `docs/pravo/EVIDENCIJA-OBRADA.md`, `docs/pravo/ROKOVI-CUVANJA.md`; `docs/pravno/politika-privatnosti.md`, `ugovor-o-obradi-dpa.md`, `dpia-ulaz-za-fakultet.md`, `eu-ai-akt-klasifikacija.md`. Inventar `08` opisuje stanje koda od 9. 11. 2026., a `06` od 8. 11. 2026.; kasnije promjene nisu provjerene iz koda.
