# Ulaz za procjenu učinka na zaštitu podataka (DPIA) koju provodi fakultet (predložak)

> **PREDLOŽAK, nije pravni savjet ni pravno mišljenje, a nije ni sama DPIA.** To je ulaz koji operater usluge Ductura daje fakultetu da ga fakultet, kao voditelj obrade, uz službenika za zaštitu podataka (DPO) iskoristi u vlastitoj procjeni (čl. 35. GDPR-a). Opisuje što sustav radi prema repozitoriju i `docs/ductus`; ne ocjenjuje zakonitost i ne donosi zaključak o prihvatljivosti obrade. Polja **[UPIŠI]** popunjavaju Daniel ili fakultet. Polja **[PRAVNIK]** čekaju pravno mišljenje. Bez osobnih podataka, ključeva i adresa baza.
>
> Verzija: **[UPIŠI: broj verzije]** · Datum: **[UPIŠI]** · Stanje činjenica o sustavu: 10. 12. 2026. · Voditelj procjene (fakultet): **[UPIŠI: ime i uloga]** · Priredio (operater): **[UPIŠI: ime i uloga]**
>
> Namjena: evidencija za Srce i fakultete (Daniel, 10. 12. 2026.). Veze: politika privatnosti `docs/pravno/politika-privatnosti.md`, ugovor o obradi `docs/pravno/ugovor-o-obradi-dpa.md`, bilješka o klasifikaciji prema Aktu o UI `docs/pravno/eu-ai-akt-klasifikacija.md`, nacrt DPIA za AI pomoćnika `docs/pravo/DPIA-OPENAI.md`, kostur `docs/ductus/privacy/02-procjena-ucinka-kostur.md`, inventar tokova `docs/ductus/privacy/08-inventar-tokova-podataka.md`.

## 0. Kako se koristi

- Fakultet je predloženi voditelj obrade, operater izvršitelj (D-29, **[PRAVNIK]** potvrđuje). DPIA je dužnost voditelja; ovaj dokument mu samo daje činjenice, nacrt rizika i mjera.
- Svaka tvrdnja o sustavu ima oznaku stanja: **izgrađeno** (kod postoji u repozitoriju), **planirano** (samo u dokumentima ili kod koji nitko ne poziva), **odluka** (ODLUČENO) ili **prijedlog** (PRIJEDLOG, nije odlučeno). Ništa planirano ne treba čitati kao obećanje.
- Težinu i vjerojatnost rizika ocjenjuje fakultet uz DPO; ovdje se ne ocjenjuju (stupac „Ocjena fakulteta” je prazan).
- Pilot sa stvarnim studentima ne počinje prije dovršene DPIA i pravnog mišljenja (D-143, D-55). Do tada samo demo s izmišljenim podacima.

## 1. Opis sustava i obrade

### 1.1 Što je Ductura

Usluga za pisanje, evidenciju nastanka i predaju studentskih radova. Student piše u uredniku u pregledniku; sustav bilježi kako rad nastaje (odsječci promjena, kontrolne točke, lijepljenja, uvozi, izjava o pomoći AI-ja) i omogućuje nastavniku i mentoru razgovor o radu. **Zaključak o autorstvu i ocjeni donosi čovjek** (D-01, D-02). Ductura ne tvrdi tko je napisao rad ni je li AI korišten nedopušteno (PRODUCT §5).

### 1.2 Pregled obrade

| Stavka | Opis | Stanje |
| --- | --- | --- |
| Svrha | Zapis nastanka rada, predaja s potvrdom, razgovor mentora i studenta o radu | odluka |
| Pravna osnova | Odabire fakultet; privola nije osnova (D-29), obavijest nije privola | **[PRAVNIK]**, **[UPIŠI: čl. 6. st. 1. točka, npr. javna ovlast ili zadaća od javnog interesa, ako je fakultet potvrdi]** |
| Voditelj | Fakultet: **[UPIŠI: naziv, adresa, OIB]** | prijedlog |
| Izvršitelj | Operater: **[UPIŠI: naziv pravne osobe, adresa, OIB]** | prijedlog |
| Službenik za zaštitu podataka | **[UPIŠI: ime i kontakt]** | |
| Ispitanici | Studenti; nastavnici, mentori i administratori ustanove (zaposlenici fakulteta) | |
| Maloljetnici | Dob studenata nije provjeravana; dobna granica **[PRAVNIK]** | otvoreno |
| Opseg pilota | **[UPIŠI: fakultet, kolegiji, broj studenata, razdoblje]**; plan: FPZG, ljetni semestar 2026./2027. (D-15, D-26); grupni radovi izvan pilota (D-78) | prijedlog |
| Obveznost korištenja | Odlučuje fakultet (D-04, D-79). Ako je dobrovoljno, mora postojati ravnopravna alternativa (PRODUCT §12) | **[UPIŠI: obvezno ili dobrovoljno, zamjenski postupak]** |

### 1.3 Tehnologija i smještaj

- Prijava studenata i nastavnika **isključivo preko AAI@EduHr** (OIDC, Authorization Code s PKCE-om) (D-09). Lozinku Ductura ne vidi ni ne sprema. Ne preuzimaju se OIB ni e-pošta. **izgrađeno**
- Web aplikacija (preglednik) i poslužitelj s API-jem `/api/v1`; PostgreSQL baza s pravima po recima (RLS); klijent ne piše izravno u tablice evidencije, predaje ni revizijskog traga, samo kroz RPC funkcije. **izgrađeno** (prema inventaru `08`; stanje repozitorija **[UPIŠI: SHA i datum zadnje provjere]**)
- Pristup sadržaju proizlazi iz odnosa, ne iz uloge: student u kolegiju, nastavnik zadatka, mentor rada (Ustav C-23). **izgrađeno** za identitet i nastavu; za tablice evidencije dokaz je **[UPIŠI: pgTAP matrica, status]**
- Hosting, pohrana objekata, kopije i potpis potvrda: dobavljači **nisu ugovoreni ni konačno odabrani**; popis u politici privatnosti §7 **[UPIŠI: konačni popis i lokacije]**. Odluka: sadržaj radova ostaje u EU (D-08, dio o aplikaciji).
- Lokalni dnevnik promjena u pregledniku (Dexie) briše se pri odjavi uz blokadu dok ima nesinkroniziranih promjena. **izgrađeno kao ugovor klase; spojenost u svaki tok odjave [UPIŠI: provjeriti]**

### 1.4 Kategorije podataka

Detalj i brojevi klasa: `docs/ductus/privacy/06-klase-podataka.md` i `08-inventar-tokova-podataka.md`.

| Skupina | Podaci | Stanje |
| --- | --- | --- |
| Identitet iz AAI@EduHr | `hrEduPersonUniqueID`, izdavatelj i `sub`, ustanova (`hrEduPersonHomeOrg`, sirova vrijednost se ne sprema), ime i prezime (dva zasebna atributa) | izgrađeno |
| Sesija | hash tokena, korisnik, ustanova, nastanak, istek (12 h), zatvaranje; brisanje završenih sesija nakon 30 dana | izgrađeno; posao brisanja **[UPIŠI: pokreće li ga išta]** |
| Nastava | članstvo u kolegiju, uloge, mentorstva, zadaci i pravila AI-ja, potvrde obavijesti | izgrađeno |
| Rad i evidencija | tekst rada i revizije, kontrolne točke, odsječci promjena (vrijeme zaokruženo na minutu), lijepljenja, uvozi, izjava o AI-ju, komentari, zahtjevi za doradu, produljenje roka s razlogom | dijelom izgrađeno, dijelom planirano **[UPIŠI: stanje po tablici]** |
| Vrijeme po promjeni (D-143) | svaka promjena dokumenta s redoslijedom i vremenom, zasebna klasa, kraći rok | **samo demo i testovi s izmišljenim podacima**; sa stvarnim studentima tek uz DPIA i mišljenje |
| Predaja | predani dokument, hash, potvrda i potpis | planirano / dijelom izgrađeno **[UPIŠI]** |
| Zapis pristupa | tko je kada otvorio rad (student vidi svoj zapis; kod anonimne recenzije recenzent je neutralna uloga) | izgrađeno (upis); čitanje za studenta **[UPIŠI: stanje]** |
| AI pomoćnik | odlomak koji student sam pošalje, odgovor, izjava o AI-ju, zapis prijenosa (samo hash, ne sadržaj) | **isključen za prave studente**; demo s izmišljenim podacima |
| Podrška | prijava problema (opis i zatvoreni tehnički kontekst, bez teksta rada) | izgrađeno |
| Tehnički zapisi | događaji poslužitelja, skraćena IP adresa **[UPIŠI: potvrditi što se sprema]** | **[UPIŠI]** |
| Evaluacija pilota | ankete, razgovori | planirano |

Posebne kategorije i podaci trećih osoba mogu se pojaviti u slobodnom tekstu (tekst rada, razlog produljenja roka, ispis razgovora s AI-jem). Sustav ih ne traži i ne prepoznaje; pravilo ustanove o unosu takvih podataka **[UPIŠI]**.

### 1.5 Što se izričito NE bilježi `[PRAVILO]`

Koja je tipka pritisnuta i koliko je držana; izvedene mjere (brzina tipkanja, pauze, ritam); druge aplikacije i kartice; međuspremnik izvan zalijepljenog sadržaja; kamera, mikrofon, zaslon (PRODUCT §9, §5). Pružatelju AI-ja ne šalju se identitet studenta ni podaci o procesu pisanja (PRODUCT §5 pr. 13). Iznimka za sadržaj tipki (Ustav v1.9, P-3) vrijedi samo u polju za pisanje u editoru, kao zasebna klasa, brisanje nakon izračuna i najkasnije 30 dana nakon predaje, nikad kao zapis tipki, i **ne radi se sa stvarnim studentima** bez novog pravnog mišljenja i DPIA; u ovoj procjeni nije u opsegu pilota.

## 2. Tokovi podataka (dijagram u tekstu)

```
[Student: preglednik]                         [Nastavnik / mentor / administrator: preglednik]
   |  (1) prijava                                   |  (1) prijava
   v                                                v
[AAI@EduHr (Srce)] --OIDC, atributi iz Registra resursa--> [Poslužitelj Ductura /api/v1]
                                                        |  (2) sesija, ustanova, ime
   (3) pisanje: lokalni dnevnik (Dexie, uređaj)         v
   |------ sinkronizacija (odsječci, kontrolne točke) --> [Baza PostgreSQL: RLS, RPC]
   |                                                      |        |
   |                                                      |        +--> (6) zapis pristupa (audit.access_log)
   |                                                      v
   |                                            [Pohrana objekata: odsječci po hashu]  (planirano)
   |                                                      |
   |  (4) prikaz uživo / rad -------------------->  mentor i nastavnik zadatka (po odnosu, C-23)
   |  (5) predaja + potvrda (hash, potpis) ------>  nastavnik zadatka
   |
   +--(7) samo ako je uključen i student sam pošalje odlomak--> [AI pružatelj: OpenAI Ireland Ltd]
                                                        (bez identiteta; u bazi ostaje samo hash prijenosa)

   Kopije (planirano): PITR baze, dnevni šifrirani dump, replika bucketa (drugi dobavljač)
   Javno (planirano): dnevni potpisani korijen i ukupan broj potvrda, bez sadržaja (D-93)
   Potpis potvrda (planirano): KMS, samo prefiksirani digest (D-92)
```

| # | Tok | Što teče | Primatelj | Izvan EU/EGP? | Stanje |
| --- | --- | --- | --- | --- | --- |
| 1 | Prijava | OIDC kod i atributi | AAI@EduHr, poslužitelj | Ne (Srce, HR) | izgrađeno |
| 2 | Sesija | identitet, ustanova, ime | baza | **[UPIŠI: lokacija hostinga]** | izgrađeno |
| 3 | Pisanje i sinkronizacija | odsječci promjena, kontrolne točke | baza, pohrana objekata | **[UPIŠI]** | dijelom izgrađeno |
| 4 | Prikaz uživo | tekst rada u nastajanju (D-142) | mentor i nastavnik zadatka | Ne | planirano |
| 5 | Predaja | dokument, hash, potvrda | nastavnik zadatka | Ne | **[UPIŠI]** |
| 6 | Zapis pristupa | tko je kada otvorio rad | baza | **[UPIŠI]** | izgrađeno |
| 7 | AI pomoćnik | odabrani odlomak i poslužiteljske upute | OpenAI Ireland Ltd | **Da, uz SCC 2021** (vidi §5.4) | isključeno za prave studente |
| 8 | Kopije | šifrirana kopija baze i objekata | drugi dobavljač | **[UPIŠI]** | planirano |
| 9 | Izvoz | TXT na uređaju (editor); izvoz s poslužitelja ne postoji | student | Ne | izgrađeno samo na uređaju |
| 10 | Podrška | opis problema, tehnički kontekst | baza | **[UPIŠI]** | izgrađeno |

AAI@EduHr (Srce) je izvor identiteta, a ne izvršitelj operatera; ulogu Srca **[PRAVNIK]** potvrđuje.

## 3. Nužnost i proporcionalnost

| Načelo | Što sustav radi | Što nedostaje / odlučuje fakultet |
| --- | --- | --- |
| Svrha i nužnost | Zapis nastanka rada služi razgovoru o radu i dokazu predaje, ne ocjeni i ne dokazu autorstva (D-01). Zašto je zapis nužan za nastavnu zadaću fakulteta: **[UPIŠI: obrazloženje fakulteta]** | Je li blaža mjera (npr. samo predaja bez zapisa nastanka) dovoljna za cilj **[UPIŠI]** |
| Pravna osnova | Privola nije osnova (D-29) | **[UPIŠI]**, **[PRAVNIK]** |
| Ograničenje svrhe | Nema AI analize procesa, ocjena, postotaka AI-ja, rangiranja (PRODUCT §5 pr. 2, 13); oznake („za pregled”, podudaranje s odgovorom AI-ja, ritam unosa) **nisu dokaz autorstva**, ne blokiraju predaju i ne ulaze u ocjenu ni izvoz | Pravilo fakulteta da se podaci ne koriste u stegovnom postupku ili ocjeni bez razgovora sa studentom **[UPIŠI]** |
| Smanjenje podataka | Vrijeme zaokruženo na minutu, odsječci do 30 s (D-24); bez tipki, drugih aplikacija, kamere; OIB i e-pošta se ne preuzimaju; AI-ju se ne šalje identitet | Opseg atributa u Registru resursa **[UPIŠI]**; je li razlog produljenja roka potreban kao slobodan tekst **[UPIŠI]** |
| Točnost | Praznina se prikazuje kao praznina (pr. 3); oznake razlikuju opaženo, uvezeno, izjavljeno (D-44) | Postupak ispravka podataka **[UPIŠI]** |
| Ograničenje čuvanja | Potvrđeno samo: sesije 30 dana nakon završetka, izvozni paket 24 h. Ostalo je prijedlog (D-30, ČEKA FPZG) | **Rokovi po klasi, rok kopija i posao brisanja: [UPIŠI: odluka fakulteta]**; brisanje u kopijama nije izgrađeno |
| Transparentnost | Obavijest je prvi ekran zadatka (pr. 6); student vidi isto što i nastavnik (pr. 5) i tko je otvorio njegov rad (pr. 17) | Objava politike privatnosti (i uvjet certificiranja AAI@EduHr); obavijest studentima **[UPIŠI: datum objave]** |
| Prava ispitanika | Izvoz rada u svakom trenutku (PRODUCT §6); povlačenje (D-12) | Postupak za pristup, ispravak, brisanje, prigovor i tko prima zahtjeve **[UPIŠI]**; brisanje računa nije izgrađeno |
| Integritet i povjerljivost | RLS, RPC, pristup po odnosu, zapis pristupa; web proces bez ključeva; operater po pravilu ne vidi sadržaj radova (D-172) | Dokaz za tablice evidencije; pen-test **[UPIŠI]** |
| Razmjernost naspram izbora studenta | Nastavnik i mentor vide rad uživo od prvog dana (D-142) | **Ocjena fakulteta i pravnika (D-55):** je li prikaz uživo razmjeran cilju, osobito ako je korištenje obvezno |
| Alternativa | PRODUCT §12: ravnopravna alternativa ako je korištenje dobrovoljno | Zamjenski postupak ako student odbije ili Ductura ne radi **[UPIŠI]** |

## 4. Rizici za studente i mjere ublažavanja

Skraćeno iz kostura `02-procjena-ucinka-kostur.md` §3; sustavni raspon je R1 do R16. Ocjena (vjerojatnost, težina) je prazna: popunjava fakultet.

### 4.1 Ocjenjivanje i posljedice za studenta

| # | Rizik | Mjere u dizajnu | Ostaje otvoreno | Ocjena fakulteta |
| --- | --- | --- | --- | --- |
| R2 | Podaci se tumače kao dokaz krivnje ili autorstva, izvan konteksta | Zabranjeni izrazi i skener (`scripts/forbidden-terms/`), stalna napomena „nije dokaz autorstva”, oznake ne blokiraju predaju i ne ulaze u ocjenu ni izvoz, student vidi isto što i nastavnik, zaključak donosi čovjek | Postupak fakulteta pri prigovoru studenta; zabrana uporabe zapisa kao jedinog dokaza u stegovnom postupku **[UPIŠI]** | **[UPIŠI]** |
| R2a | Oznaka „za pregled” ili podudaranje s odgovorom AI-ja shvaćena kao presuda | Ne rangira, ne sankcionira, ne ulazi u ocjenu (Ustav C-6, v1.7/v1.8); pravilo deterministički (8+ riječi), bez modela detektora | Ne uključivati sa stvarnim studentima bez mišljenja | **[UPIŠI]** |
| R4 | Prisila: korištenje obvezno, student nema stvarnog izbora | D-04, D-79, PRODUCT §12 | Odluka fakulteta i zamjenski postupak | **[UPIŠI]** |
| R13 | Student ne može dokazati što mu je bilo prikazano | Potvrda obavijesti veže nepromjenjivu verziju zadatka | Potvrda ne veže tekst obavijesti o privatnosti | **[UPIŠI]** |

### 4.2 AI

| # | Rizik | Mjere u dizajnu | Ostaje otvoreno | Ocjena fakulteta |
| --- | --- | --- | --- | --- |
| R16 | Odlomak teksta (možda s podacima trećih osoba ili posebnim kategorijama) odlazi AI pružatelju; prijenos izvan EU; čuvanje i treniranje kod pružatelja | Pomoćnik je dobrovoljan; šalje se samo odlomak koji student sam pošalje; bez identiteta i procesnih podataka (pr. 13, 16); upozorenje prije slanja; zapis prijenosa nosi samo hash; **isključen za prave studente** dok ne stignu mišljenje i DPIA | Pružatelj, model i račun nisu odlučeni (Q-10); DPA i prijenos u §5.4; uloga voditelj/izvršitelj ako student koristi vlastiti račun | **[UPIŠI]** |
| R16a | AI izlaz utječe na ocjenu | Izlaz ne ulazi u ocjenu, rubriku ni sažetak; test **[UPIŠI: naziv i putanja]**; razvrstavanje prema Aktu o UI: vidi `eu-ai-akt-klasifikacija.md` (radni zaključak: ne visokorizičan, uz uvjet) | Pravna potvrda klasifikacije **[PRAVNIK]** | **[UPIŠI]** |
| R16b | Student se oslanja na pogrešan odgovor AI-ja | Izjava o pomoći AI-ja, oznaka podrijetla prenesenog teksta (model, vrijeme) | Edukacija o UI (čl. 4. Akta) **[UPIŠI: plan]** | **[UPIŠI]** |

### 4.3 Nadzor pisanja

| # | Rizik | Mjere u dizajnu | Ostaje otvoreno | Ocjena fakulteta |
| --- | --- | --- | --- | --- |
| R1 | Osjećaj nadzora zbog prikaza uživo mentoru i nastavniku zadatka, uključujući tekst koji će student možda obrisati | Obavijest prije prve rečenice; student vidi isto što i nastavnik; prikaz samo po odnosu; ne prikazuju se međustanja izvan prikaza uživo i reprodukcije (PRODUCT §5 pr. 7) | Ocjena razmjernosti (D-55) | **[UPIŠI]** |
| R3 | Vrijeme po promjeni (znak po znak) kao mogući biometrijski podatak (čl. 4. t. 14. GDPR-a) | Samo demo s izmišljenim podacima; D-143 i D-56: zasebna klasa, kraći rok, vezano uz odsječak hashom, bez izvedenih mjera (brzina, pauze, ritam) | Pravno mišljenje i DPIA prije pilota sa stvarnim studentima; kontrolna točka uživo (Prilog III. t. 3(d) Akta) **[PRAVNIK]** | **[UPIŠI]** |
| R14 | Trajni javni tragovi (dnevni korijen, broj potvrda) | Samo hash i ukupni broj, bez sadržaja (D-93) | Je li to osobni podatak **[PRAVNIK]** | **[UPIŠI]** |

### 4.4 Pristup, sigurnost i trajanje

| # | Rizik | Mjere u dizajnu | Ostaje otvoreno | Ocjena fakulteta |
| --- | --- | --- | --- | --- |
| R5 | Neovlašten pristup tuđem radu (drugi kolegij, druga ustanova) | RLS, pristup samo iz odnosa (C-23), RPC umjesto izravnog pisanja, pgTAP matrica za identitet i nastavu | Dokaz za tablice evidencije | **[UPIŠI]** |
| R6 | Pristup operatera sadržaju | Web proces bez ključeva; operater po pravilu ne vidi sadržaj (D-172); revizijski trag | Ugovor o obradi; zapis pristupa podrške | **[UPIŠI]** |
| R7 | Prijenos izvan EU, neodređeni podizvršitelji | Sadržaj radova u EU (D-08); u KMS samo digesti (D-92) | Konačni popis dobavljača i DPA | **[UPIŠI]** |
| R8 | Predugo čuvanje; brisanje ne stigne do kopija | Planirano: brisanje po roku, verzije objekata, kopije s rokom | Rokovi (D-30), posao brisanja, test brisanja po svim kopijama | **[UPIŠI]** |
| R9 | Posebne kategorije i podaci trećih osoba u slobodnom tekstu; razlog produljenja roka može otkriti zdravstveno stanje | Oznaka prilagodbe bez razloga (D-50); razlog vidljiv samo nastavniku i studentu | Pravilo ustanove o unosu takvih podataka | **[UPIŠI]** |
| R10 | Gubitak rada ili lažan status „spremljeno” | Lokalni dnevnik, kopije, proba povrata (planirano) | Proba povrata baze i objekata | **[UPIŠI]** |
| R11 | Rad ostaje na zajedničkom računalu | Brisanje lokalnog dnevnika pri odjavi, back-channel odjava | Istek sesije bez odjave ostavlja dnevnik do ponovne prijave | **[UPIŠI]** |
| R12 | Pogrešno povezan identitet | Nema spajanja po e-pošti; promijenjen `sub` ili ustanova odbija se | Srce nije potvrdio trajnost `hrEduPersonUniqueID` | **[UPIŠI]** |
| R15 | Podaci nastavnika i mentora (revizijski trag, komentari) | Uloge i autori zadataka, zapis pristupa | Obavijest za zaposlenike | **[UPIŠI]** |

## 5. Odgovori na točke AZOP-ova popisa obrada za koje je DPIA obvezna

Izvor: Odluka AZOP-a KLASA 004-04/18-01/01 od 21. 12. 2018. (azop.hr). Broj Narodnih novina se ne navodi. Točke relevantne za obradu u visokom obrazovanju prema nalazu istraživanja: **1, 7 i 10**.

> **Provjera prije upotrebe:** doslovni tekst točaka 1, 7 i 10 nije preslikan u ovaj repozitorij. Stupac „Tekst točke” **[UPIŠI: doslovni tekst s azop.hr]** popunjava se prije predaje fakultetu. Odgovori ispod odnose se na činjenice o sustavu i ne ovise o tumačenju teksta; **koja točka na koje obilježje obrade upućuje, potvrđuje [PRAVNIK]**. Pokrivenost ostalih točaka popisa **[UPIŠI: pregled svih točaka]**.

| Točka | Tekst točke | Obilježje obrade u Ducturi koje bi se moglo odnositi na točku | Činjenice i odgovor (stanje 10. 12. 2026.) | Ocjena fakulteta |
| --- | --- | --- | --- | --- |
| 1 | **[UPIŠI]** | Sustavno praćenje i procjena osobnih aspekata studenata (nastanak rada, ocjenjivanje) | Sustav bilježi nastanak rada, ali **ne ocjenjuje, ne profilira, ne rangira i ne daje postotak AI-ja** (PRODUCT §5 pr. 1 do 3, 13). Odluku donosi nastavnik (D-01). Oznake su pomoćne, nisu dokaz autorstva i ne ulaze u ocjenu. Ostaje pitanje pretvara li prikaz uživo (D-142) i vrijeme po promjeni (D-143) obradu u sustavno praćenje **[PRAVNIK]** | **[UPIŠI]** |
| 7 | **[UPIŠI]** | Ranjivi ispitanici ili neravnoteža moći (student prema fakultetu); obvezno korištenje | Student je u podređenom odnosu prema fakultetu; privola nije osnova (D-29). Obveznost odlučuje fakultet (D-04, D-79); uz dobrovoljnost obvezna je ravnopravna alternativa (PRODUCT §12). Maloljetni studenti nisu obrađeni **[PRAVNIK]** | **[UPIŠI]** |
| 10 | **[UPIŠI]** | Nova tehnologija ili inovativna uporaba (zapis nastanka teksta, AI pomoćnik) | Zapis nastanka rada s potpisanim potvrdama i AI pomoćnik su nove tehnologije u nastavi. Mjere: AI isključen za prave studente do mišljenja i DPIA; bez modela detektora, bez analize procesa; bez bilježenja tipki izvan uskog, još neaktivnog pravila (§1.5). Klasifikacija prema Aktu o UI: `eu-ai-akt-klasifikacija.md` | **[UPIŠI]** |

Ako fakultet zaključi da DPIA nije obvezna za neki dio obrade, to je odluka voditelja uz DPO i treba je zapisati s obrazloženjem **[UPIŠI]**.

### 5.4 Prijenos i pružatelj AI-ja (činjenice 10. 12. 2026.)

- OpenAI Ireland Ltd; DPA od 1. 1. 2026.; prijenos izvan EU/EGP na temelju standardnih ugovornih klauzula (SCC 2021), **ne** okvira EU-SAD (DPF).
- DPF: Opći sud EU potvrdio ga je 3. 9. 2025. (T-553/23); žalba C-703/25 P je u tijeku. Zato se oslanjamo na SCC; procjena učinka prijenosa **[PRAVNIK]**.
- Preporuka prije pilota: EU rezidentnost API-ja (projekt u regiji EU). Postavku računa radi Daniel: **[UPIŠI: datum uključivanja]**. Regionalna pohrana ne znači nužno regionalnu obradu **[PRAVNIK]**.
- Pružatelj, model i način računa (projekt operatera ili student s vlastitim računom) nisu odlučeni (Q-10); ne biraju se ovdje.

### 5.5 AAI@EduHr i Srce

Certificiranje usluge za AAI@EduHr traži objavljenu politiku privatnosti, obnavlja se godišnje, a atributi se primaju samo prema Registru resursa (**[UPIŠI: datum i broj registracije usluge]**). Točan tekst važećeg Pravilnika **[UPIŠI: čeka potvrdu Srca, upit aai@srce.hr]**. Ova DPIA i politika privatnosti su dokazi za taj uvjet.

## 6. Preostali rizici i uvjeti za početak pilota

| Uvjet | Tko | Status |
| --- | --- | --- |
| DPIA fakulteta dovršena i potpisana | fakultet, DPO | **[UPIŠI]** |
| Pravno mišljenje (D-55): vrijeme po promjeni, razmjernost, Prilog III. t. 3(d) | pravnik | **[UPIŠI]** |
| Ugovor o obradi (čl. 28.) s operaterom | fakultet, operater | **[UPIŠI]** |
| Rokovi čuvanja po klasi (D-30) | fakultet | **[UPIŠI]** |
| Objavljena politika privatnosti | operater, fakultet | **[UPIŠI]** |
| Odluka o obveznosti i zamjenskom postupku | fakultet | **[UPIŠI]** |
| Konačni popis dobavljača i DPA-i | operater | **[UPIŠI]** |
| AI pomoćnik: odluka Q-10, DPA, EU projekt, mišljenje | Daniel, pravnik | isključen do tada |
| Prethodno savjetovanje s AZOP-om (čl. 36.) ako preostali rizik ostane visok | fakultet | **[UPIŠI: potrebno / nije potrebno]** |

## 7. Savjetovanje i potpisi (prazno)

| Stavka | Vrijednost |
| --- | --- |
| Mišljenje službenika za zaštitu podataka | **[UPIŠI]** |
| Stavovi studenata (čl. 35. st. 9.), ako ih fakultet traži | **[UPIŠI]** |
| Odluka voditelja o preostalim rizicima | **[UPIŠI]** |
| Potpisnik (voditelj) i datum | **[UPIŠI]** |
| Datum sljedećeg pregleda | **[UPIŠI]** (predloženo: prije svake promjene obuhvata, osobito prije bilježenja vremena po promjeni sa stvarnim studentima, i najmanje godišnje) |

## 8. Polja za popunjavanje (Daniel / fakultet)

| Polje | Vrijednost |
| --- | --- |
| Naziv fakulteta, OIB, DPO | **[UPIŠI]** |
| Operater usluge (pravna osoba, OIB) | **[UPIŠI]** |
| Kolegiji i broj studenata u pilotu | **[UPIŠI]** |
| Obvezno ili dobrovoljno korištenje; zamjenski postupak | **[UPIŠI]** |
| Pravna osnova (čl. 6.) | **[UPIŠI]** |
| Rokovi čuvanja po klasi | **[UPIŠI]** |
| Konačni popis dobavljača, lokacije, DPA-i | **[UPIŠI]** |
| Je li AI pomoćnik uključen i za koje kolegije | **[UPIŠI]** (pilot: isključen) |
| Doslovni tekst AZOP točaka 1, 7, 10 | **[UPIŠI]** |
| Registracija usluge u Registru resursa AAI@EduHr | **[UPIŠI]** |

## 9. Izvori činjenica

`docs/ductus/PRODUCT.md` §5, §6, §9, §12; `DECISIONS.md` (D-01, D-04, D-08, D-09, D-12, D-24, D-29, D-30, D-50, D-55, D-79, D-92, D-93, D-142, D-143, D-172, D-194, D-256, Q-10); `docs/ductus/privacy/01`, `02`, `06`, `08`; `docs/pravno/politika-privatnosti.md`; `docs/pravno/eu-ai-akt-klasifikacija.md`; `docs/pravo/DPIA-OPENAI.md`. Činjenice o sustavu koje se mijenjaju s kodom (inventar `08` je izveden iz grane `main` Ductusa) treba osvježiti prije predaje fakultetu **[UPIŠI: datum osvježavanja]**. Izvor činjenica o sustavu za Institution_server i Institution_front_web_chrome u ovoj sesiji nije provjeren iz koda, nego iz dokumenata (`docs/ductus`).
