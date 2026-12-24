# Nove funkcije, drugi krug: popis za odluku (ODLUČENO)

**Odlučeno 24. 12. 2026. (D-340).** Daniel: „Sve ide u pilot.” Upit Srcu o Hrčku nije potreban. Ovo je samo dokument: gradnja počinje kad orkestrator od stavke napravi zadatak, a vidljiva promjena ide prvo u prototip. Oblik stavke je iz [NOVE-FUNKCIJE.md](NOVE-FUNKCIJE.md).

## 1. Popis za odluku

☒ je Danielova odluka. Stupac „Preporuka” ostaje kao zapis onoga što je bilo predloženo.

| # | Stavka | Veličina | Server | Preporuka | Za pilot | Nakon pilota | Ne |
|---|---|---|---|---|---|---|---|
| 1a | Fakultet vidi samo svoje pravilo o AI-ju; bez pravila ne vidi FPZG-ovo | M | da | **za pilot** | ☒ | ☐ | ☐ |
| 1b | Upis pravila za FOI, ERF, FESB i ostale iz odjeljka 3 | M | ne, samo podaci | nakon pilota | ☒ | ☐ | ☐ |
| 1c | Nastavnik ili mentor odobrava višu razinu za jedan rad | L | da, kritično | nakon pilota | ☒ | ☐ | ☐ |
| 2a | Provjera postojanja literature: spojiti | S | ne, ruta postoji | **za pilot**; prema #2083 već odobreno 24. 12. | ☒ | ☐ | ☐ |
| 2b | Statistika u tablici: spojiti | M | ne | nakon pilota | ☒ | ☐ | ☐ |
| 2c | Kartice za obranu: spojiti u postojeću „Pripremu za obranu” | S | ne | nakon pilota | ☒ | ☐ | ☐ |
| 3 | Klik na citat otvara izvor i najbliže odlomke iz PDF-a | M | ne | nakon pilota | ☒ | ☐ | ☐ |
| 4a | Prijavljena statistika: p-vrijednost i stupnjevi slobode | M | ne | nakon pilota | ☒ | ☐ | ☐ |
| 4b | Zbrojevi u tablicama i tekstu | M | ne | nakon pilota | ☒ | ☐ | ☐ |
| 4c | Hipoteze kroz rad, dopuna postojećeg | S | ne | nakon pilota | ☒ | ☐ | ☐ |
| 5 | Citati i brojevi kojih u novoj verziji nema | M | citati: možda | nakon pilota | ☒ | ☐ | ☐ |
| 6a | Hrčak: upit Srcu o uvjetima, bez koda | S | ne | otpada: Hrčkova pravila već daju odgovor (odjeljak 8) | ☐ | ☐ | ☒ |
| 6b | Hrčak: pretraga iz uređivača | L | da, kritično | nakon pilota, poslije DPIA | ☒ | ☐ | ☐ |

**Rokovi:** odluka je iznimka od pravila da u pilot ne ulazi ništa novo ([PLAN.md](PLAN.md) §1). Kontrolne točke iz PLAN.md §4 se ne mijenjaju. Što ne stigne do 22. 2. 2027., isporučuje se tijekom pilota, kao i ostale stavke. Redoslijed određuje orkestrator. Stavka 1a nije nova: to su zadaci FAK-10-SRV i FAK-10, ovdje samo preciznije opisani.

**Samo zapisano, za poslije pilota:**

- **Pretraga zakona po članku.** Srodno je ED-POB-155 (članak, stavak, točka i inačica propisa) i V43.
- **Ponavljanje analize (V20).** Razrađeno kao R01 do R06 u [planu Verita, Numeris i Replikata](verita-numeris-replikata/README.md). [VELIKE-IDEJE.md](VELIKE-IDEJE.md) uz V20 navodi alat iz Katedre. To više ne vrijedi: Ductura i Katedra su odvojeni proizvodi.

## 2. Što je provjereno

- **Kod:** WEB `eacfb50` i SRV `910f264`, čitanjem i pretragom uvoza. Aplikacija nije pokretana.
- **Plan:** `docs/plan`, registar od 1907 redaka i kanali Ductus #2074, #2077 i #2083.
- **Red zadataka:** `red.json` nije dostupan iz oblaka. Orkestrator prije upisa treba potvrditi da stavka nije već u redu.

| # | Već postoji ili je planirano | Što je ovdje novo |
|---|---|---|
| 1 | Razine po fakultetu na serveru (`ai-levels-v1`); FAK-10-SRV i FAK-10 u [FAKULTET-AUTOMATSKI.md](FAKULTET-AUTOMATSKI.md) | Sadržaj po fakultetu, pravilo kad nastavnik ništa ne odredi, tko odobrava iznimku |
| 2 | Kod bez zaslona; GRADITELJ radi NOVO-1 na #2083 | Preporuka za svaki od tri modula |
| 3 | Klik na citat već otvara prozorčić; čitač PDF-a i pretraga PDF-ova postoje; ED-POB-02, ED-POB-96, V05a i V05b | Veza od citata do odlomka u PDF-u |
| 4 | N00 (postotak i n, t i p), ED-NOV-09; praćenje oznaka H1, H2 kroz poglavlja | F, r i z, zbrojevi, mjesto u radu |
| 5 | Usporedba dviju poslanih verzija; ED-POB-54 i ED-POB-72 | Popis citata i brojeva kojih više nema |
| 6 | Poveznice koje otvaraju vanjsku pretragu (OC-347); ED-POB-170; Z05 | Nalaz da službeno sučelje nema pretragu po naslovu |

## 3. AI pravila po fakultetu (stavke 1a, 1b, 1c)

### Što pišu službeni dokumenti

Svi su dokumenti otvoreni 24. 12. 2026. Brojevi razina navedeni su samo ondje gdje ih dokument sam propisuje.

| Fakultet | Razine u dokumentu | Kad nastavnik ništa ne odredi | Izjava | Tko odobrava više | Izvor |
|---|---|---|---|---|---|
| **FOI** | 0 do 4 | Za završni i diplomski rad razina 0 | U završnom i diplomskom radu, i kad AI nije korišten | Mentor za 1 i 2; za 3 i 4 i katedra, uz pisano obrazloženje | [Smjernice][foi], Fakultetsko vijeće 19. 2. 2026., poglavlje o završnim i diplomskim radovima |
| **ERF** | 0 do 4 | Razina 1 | Uz svaki rad, i kad AI nije korišten | Mentor, zapisano u prijavi teme ili suglasnosti; Vijeće studija provjerava | [Smjernice][erf], Fakultetsko vijeće 23. 11. 2026., t. 4, 6 i 7 |
| **FESB** | R0 do R3, samo preporuka nastavnicima | Izostanak pravila izričito nije zabrana | Kad je AI korišten za više od jezične dorade ili jednog upita; uz završni i diplomski uvijek | Dogovor s mentorom prije početka | [Upute studentima][fesb-s], t. 6 i 8.5; [upute nastavnicima][fesb-n], t. 4.1 i 9.1; objavljeno 9. 7. 2026., tijelo koje ih je donijelo nije navedeno |
| **FPZG** | nema; nastavnik zabranjuje, djelomično dopušta ili potiče | Vrijede primjerena i neprimjerena uporaba iz čl. 8 | Svaki rad, o korištenju ili nekorištenju | Nastavnik na kolegiju; za završni i diplomski prethodno savjetovanje s mentorom | [Smjernice][fpzg], 21. 5. 2026., čl. 8, 9, 10, 12 i 15 |
| **Sveučilište VERN'** | 0 do 4 | Student mora tražiti pojašnjenje | Kad je AI korišten; izjava da nije korišten je moguća | Nastavnik, mentor ili studijski program | [Politika][vern], rektor 5. 10. 2026., t. 4 i 7.1 |
| **FER** | nema | U ocjenskim zadacima i ispitima nije dopušteno | Alat, način, osobni osvrt; zapis razgovora se čuva | Izričito dopuštenje nastavnika ili mentora | [Vodič za studente][fer], primjeri 2, 3 i 11; datum donošenja nije naveden |
| **FF Split** | nema | Bez izričitog dopuštenja nije dopušteno | Alat, verzija, upiti, način i datum | Nastavnik ili mentor | [Smjernice][ffst], vijeće 21. 1. 2026., t. 2.3 |
| **Agronomski, Zagreb** | nema | Dopuštene su svrhe iz t. V; za zadatke i provjere znanja traži se dopuštenje nastavnika (t. VII) | Kad je AI korišten: alat, način, dijelovi rada, osvrt | Nastavnik | [Odluka][agr], Fakultetsko vijeće 14. 4. 2026., t. V do VII |
| **PBF, Zagreb** | nema | Izrada teksta nije dopuštena, osim jezične i stilske provjere | Kad je AI korišten, u poglavlju Materijali i metode | Nije propisano; u nedoumici nastavnik ili mentor | [Smjernice][pbf], Fakultetsko vijeće 26. 2. 2025., „Studentski radovi” |
| **PMF, Zagreb** | nema | Samo potpora učenju | Naziv alata, svrha i način | Za ispit nastavnik; drugo nije propisano | [Smjernice][pmf]; tijelo i datum donošenja nisu navedeni |

Sveučilište u Rijeci ima [sveučilišne smjernice][uniri]: uporabu dopušta nastavnik, a pravila objavljuje u planu kolegija.

**Nije provjereno u izvorniku:**

- **FERIT Osijek:** dokument postoji u tražilici, a obje poveznice daju grešku 404.
- **Sveučilište u Zadru:** politika iz 2026. poznata je samo iz medija; službena stranica nije odgovorila.
- **Ostali:** jednom pretragom nisu nađena pravila za FFZG, EFZG, Pravni fakultet u Zagrebu, Pulu, Sjever, Dubrovnik i Slavonski Brod. To ne znači da ih nema.

### Što iz toga slijedi

1. **Isti broj ne znači isto.** Kod FOI-ja i ERF-a razina 3 nije ista: FOI dopušta izolirane manje zadatke, a ERF nacrt dijelova sadržaja. Naziv i opis razine zato moraju doći od fakulteta.
2. **Šutnja nastavnika svugdje znači nešto drugo.** Na FER-u i FF-u Split znači „nije dopušteno”, na ERF-u razinu 1, a na FESB-u izričito nije zabrana. Jedno zajedničko zadano pravilo bilo bi krivo barem jednom fakultetu.
3. **Većina nema ljestvicu 0 do 4.** Za njih je razina Ducturin raspored, pa se ne smije prikazati kao pravilo fakulteta.
4. **Završni rad ima vlastito pravilo,** odvojeno od kolegija.

### Prijedlog zapisa

Jedan zapis po fakultetu, s verzijom i datumom od kojeg vrijedi:

| Polje | Sadržaj |
|---|---|
| Fakultet | iz imenika sastavnica (FAK-1-SRV) |
| Razine | 0 do 4; za svaku naziv i opis fakulteta, te oznaka „propisao fakultet” ili „raspored Ducture” |
| Dopuštene i nedopuštene radnje | po razini, ili zajednički popis kad fakultet nema razine |
| Zadano pravilo | što vrijedi kad nastavnik ništa ne odredi, odvojeno za kolegij i za završni ili diplomski rad |
| Izjava | nikad, kad je AI korišten ili uvijek; obvezni podaci i tekst izjave |
| Tko odobrava iznimku | nastavnik, mentor, mentor i katedra, ili mentor uz provjeru vijeća |
| Izvor | naziv, tijelo, datum, članak ili točka, poveznica, datum provjere |

Svaki podatak bez članka, točke ili naslova poglavlja ostaje prazan. Prazno polje prikazuje se kao „fakultet to nije propisao”.

Server danas ima tri provedbe: zabranjeno, djelomično dopušteno i potiče se. Prijedlog: 0 je zabranjeno, 1 do 3 djelomično dopušteno. I 4 je djelomično dopušteno dok fakultet sam ne odredi drukčije (odluka 2), jer „integrirana uporaba” ne znači nužno da je fakultet potiče.

### 1a. Fakultet vidi samo svoje pravilo

- **Opis:** tekst o AI-ju dolazi iz zapisa fakulteta. Bez zapisa student vidi samo pravilo koje je postavio nastavnik i rečenicu „Za tvoj fakultet nije upisano pravilo o uporabi AI-ja. Vrijedi ono što odredi nastavnik.”
- **Korist:** danas naslov „FPZG čl. 8” stoji u zajedničkim tekstovima, pa bi ga vidio i student drugog fakulteta. Mjesta: WEB `locales/hr.ts:601,924,1425`, `student/enrol/messages.hr.ts:32`, `student/i18n/messages.hr.ts:78`; SRV `locales/hr.ts:528,840,1345`.
- **Veličina:** M. **Server:** da, nova polja za izvor, zadano pravilo, izjavu i odobravanje (FAK-10-SRV). **Prototip:** da, obavijest prije rada, pravila zadatka i postavke ustanove.
- **Rizik:** srednji. Zapis je verzioniran, a rad zadržava pravilo koje je student potvrdio.
- **Gotovo kad:** FPZG vidi svoj članak, a izmišljeni fakultet bez zapisa nigdje ne vidi FPZG.

### 1b. Upis pravila za ostale fakultete

- **Opis:** zapisi iz tablice gore ulaze kao nacrt. Vrijede tek kad ih potvrdi administrator tog fakulteta.
- **Korist:** novi fakultet ne kreće od praznog obrasca.
- **Veličina:** M. **Server:** ne, samo podaci, uz uvjet 1a. **Prototip:** oznaka „nacrt, čeka potvrdu” u postavkama ustanove.
- **Rizik:** srednji: pravila se mijenjaju, pa svaki zapis ima datum provjere.

### 1c. Viša razina za jedan rad

- **Opis:** student može zatražiti, ali dopuštenje daje samo nastavnik ili mentor, uz razinu, svrhu i opseg. Gdje fakultet traži i katedru ili vijeće, mentor upisuje i njihovu odluku. Odobrenje ulazi u izjavu.
- **Korist:** FOI i ERF ovo izričito propisuju za završne i diplomske radove.
- **Veličina:** L. **Server:** da, kritično: nova ruta, prava i trag. **Prototip:** da, mentorstvo i izjava.
- **Rizik:** visok. Pravilo 14 (PRODUCT §5) kaže da se potvrđena pravila zadatka ne proširuju, pa viša razina ide samo kao nova verzija (odluka 1). Pravilo 14 je usklađeno (D-340).

## 4. Dovršavanje postojećeg (2a, 2b, 2c)

Potvrđeno za sva tri modula: na WEB `eacfb50` ih izvan vlastite mape ne uvozi nijedna datoteka, pa ih korisnik ne može otvoriti.

### 2a. Provjera postojanja literature: spojiti, već odobreno

- **Opis:** `bibliography/existence` u prozoru „Uskladi literaturu”, samo na gumb.
- **Stanje:** prema GRADITELJU (#2083, 24. 12.) Daniel je uzorak odobrio, a PR ide nakon web#2984. Ne treba nova odluka ni novi zadatak.
- **Korist:** FESB i FPZG traže provjeru izvora. **Veličina:** S. **Server:** ruta postoji. **Prototip:** dopuna istog prozora.
- **Rizik:** nizak. „Nije pronađeno” ne znači da izvor ne postoji, i to mora pisati.

### 2b. Statistika u tablici: spojiti

- **Opis:** `sheet-stats` računa t-test i hi-kvadrat nad stupcima tablice u radu i daje zapis poput „t(28)=2,14; p=0,04”.
- **Korist:** student ne prepisuje rezultat iz drugog programa. GRADITELJ nije našao fakultet koji traži sam alat. Psihologija u Osijeku traži stupnjeve slobode i p uz svaki test, što ovaj zapis daje.
- **Veličina:** M. **Server:** ne. **Prototip:** da, radnja nad tablicom.
- **Rizik:** srednji: krivo odabran test daje točan račun krivog pitanja. Alat zato ne bira test umjesto studenta.
- **Zašto ne ukloniti:** isti račun p-vrijednosti treba stavki 4a. Ako su 2b i 4a „ne”, modul treba obrisati.
- **Usklađivanje:** GRADITELJ već radi uzorak za srodni `statistical-analysis`; oba trebaju jedan zaslon.

### 2c. Kartice za obranu: spojiti u postojeći prozor

- **Opis:** `defense-cards` daje pitanje po poglavlju, brojke iz tog poglavlja i mjesta gdje ista veličina ima različite vrijednosti. Pitanja po poglavljima već postoje u „Pripremi za obranu”. Dodaju se samo brojke i neusklađene vrijednosti, bez novog zaslona.
- **Korist:** student prije obrane vidi brojke koje treba znati objasniti. Fakultet koji to traži nije nađen.
- **Veličina:** S. **Server:** ne. **Prototip:** mala dopuna istog prozora.
- **Rizik:** nizak. Ako je odgovor „ne”, modul treba obrisati (ukloniti).

## 5. Citat i odlomak (3)

- **Opis:** klik na citat već otvara prozorčić sa zapisom izvora i stranicom. Dodaje se „Otvori u PDF-u” i do tri odlomka s najviše zajedničkih riječi s rečenicom uz citat. Kad citat ima stranicu, ona je prva.
- **Korist:** student brzo provjeri vlastiti navod.
- **Veličina:** M. **Server:** ne. **Prototip:** da, prozorčić citata.
- **Granice:** sve ostaje na uređaju, pretraga je po riječima, bez AI-ja. Naslov je „Odlomci sa zajedničkim riječima”, bez postotka i bez tvrdnje podupire li izvor rečenicu.
- **Što nedostaje:** PDF u pretrazi danas vrijedi samo dok je uređivač otvoren i nije vezan uz izvor. Student ga mora jednom povezati s izvorom.
- **Rizik:** srednji. Skenirani PDF nema tekst, pa mora pisati „Ovaj PDF nema tekst koji se može pretražiti”. Prije gradnje uskladiti s V05a i pravnom odlukom Z04.

## 6. Prijavljena statistika (4a, 4b, 4c)

Zajedničko: samo činjenica uz mjesto u radu, vidi je student, bez ocjene i bez utjecaja na predaju.

- **4a. P-vrijednost i stupnjevi slobode.** Iz zapisa t, F, hi-kvadrat, r ili z ponovno se računa p. Primjer: „Uz t(28) = 2,14 dvostrani p je 0,04. U radu piše p = 0,004.” Veličina M. Računa se s granicama zaokruživanja, a jednostrani test se navodi kao mogućnost.
- **4b. Zbrojevi.** Zbroj redaka ili postotaka uspoređuje se s upisanim ukupnim. Primjer: „Zbroj redaka je 98, a u retku Ukupno piše 100.” Veličina M. Zaokruživanje i više mogućih odgovora moraju se prepoznati, inače će biti krivih napomena.
- **4c. Hipoteze.** Uređivač već prati oznake H1, H2 kroz poglavlja i javlja kad se neka ne spominje u raspravi ili zaključku. Dodaje se samo veza s mjestom postavljanja i s rezultatom. Veličina S.
- **Korist:** student nađe tipfeler u brojci prije mentora.
- **Server:** ne. N00 je u planu upisan za server; predlažem da se napravi jednom, na uređaju, jer račun za t i hi-kvadrat već postoji u `sheet-stats`.
- **Prototip:** da, nova skupina napomena u „Pregledu”.
- **Rizik:** srednji: kriva napomena zbunjuje. Kad podataka nema dovoljno, ne prikazuje se ništa.

## 7. Usporedba verzija (5)

- **Opis:** uz postojeću usporedbu stoji popis „Nije u novoj verziji”: citati i brojevi iz stare verzije kojih u novoj nema, s vezom na staro mjesto. Kad u istoj rečenici stoji novi broj, prikazuju se oba.
- **Korist:** student primijeti slučajno izbrisan izvor, a mentor ne traži razlike ručno.
- **Veličina:** M. **Prototip:** da, prozor usporedbe.
- **Server:** brojevi ne trebaju ništa novo. Usporedba šalje samo tekst odlomaka, bez oznake izvora, pa za pouzdan popis citata vjerojatno treba novo polje u odgovoru.
- **Granice:** samo poslane verzije (D-202); student i nastavnik vide isti popis. Bez objašnjenja zašto nečega nema. Izrazi „nestali” i „izgubljeni podaci” ne koriste se.
- **Rizik:** nizak do srednji. Premješten citat ne smije biti na popisu.

## 8. Hrčak (6a, 6b)

**Nalaz 24. 12. 2026.:**

- `robots.txt` Hrčka svim programima zabranjuje `/pretraga`. Automatska pretraga preko te stranice zato otpada.
- Službeno sučelje OAI-PMH (`https://hrcak.srce.hr/oai/`) radi, ali služi skupnom preuzimanju zapisa i nema pretragu po naslovu.
- [Hrčkova pravila korištenja](https://hrcak.srce.hr/politike) dopuštaju korištenje metapodataka u bilo kojem mediju **bez prethodne dozvole**. Uvjeti su poveznica na zapis i izvor „Hrčak - Portal hrvatskih znanstvenih i stručnih časopisa”.
- Za preuzimanje **cijelih radova** radi pretraživanja Hrčak traži prethodnu obavijest e-poštom. To ovdje nije potrebno jer se radovi ne preuzimaju.

Zato „pretraga preko službenog sučelja” znači da Ductura povremeno preuzme javne podatke o člancima i pretražuje vlastiti popis.

- **6a. Upit Srcu: otpada.** Dozvola za podatke o člancima nije potrebna, a Daniel je odlučio da se upit ne šalje.
- **6b. Pretraga iz uređivača: za pilot.** Plan je u [HRCAK-PRETRAGA.md](HRCAK-PRETRAGA.md). Student upiše temu, a rezultat vodi na zapis na Hrčku. Preuzimaju se samo naslov, autori, časopis, godina i poveznica, bez punog teksta. Studentov upit ne ide izvan Ducture.
  - **Korist:** hrvatski izvori bez izlaska iz rada; danas uređivač samo otvara vanjsku pretragu.
  - **Veličina:** L. **Server:** da, kritično: preuzimanje, popis i ruta. **Prototip:** da, dodavanje izvora.
  - **Rizik:** srednji. Smije se graditi, ali ostaje isključena dok DPIA nije gotova (uvjet iz Danielova naloga).

## 9. Danielove odluke od 24. 12. 2026.

1. **Uz 1c:** mentor smije povisiti razinu nakon što je student potvrdio pravila, ali samo kao novu verziju koju student ponovno potvrdi. Ne vrijedi unatrag.
2. **Uz 1a:** razina 4 je na serveru „djelomično dopušteno” dok fakultet sam ne odredi drukčije.
3. **Uz 6a:** upit Srcu se ne šalje.

## 10. Izvan prijedloga

Po nalogu se ne predlaže: AI koji piše ili prerađuje poglavlja, automatska ocjena rada, mjerenje „tragova AI-ja” i oponašanje stila studenta. Ništa ovdje ne uzima kod, podatke ni usluge iz Katedre.

[foi]: https://www.foi.unizg.hr/sites/default/files/smjernice_za_koristenje_umjetne_inteligencije_u_nastavi_i_studentskim_radovima_suzg_foi.pdf
[erf]: https://www.erf.unizg.hr/_download/repository/erfunizg_smjernice_za_koristenje_UI_2026_web.pdf
[fesb-s]: https://data.fesb.unist.hr/public/documents/general_curriculum/12_Upute-studentima-FESB-koristenje-AI.pdf
[fesb-n]: https://data.fesb.unist.hr/public/documents/general_curriculum/11_Upute-nastavnicima-FESB-koristenje-AI.pdf
[fpzg]: https://www.fpzg.unizg.hr/_download/repository/Smjernice%20za%20uporabu%20generativne%20umjetne%20inteligencije%20u%20nastavi%20i%20izradi%20studentskih%20radova_21.5.2026%5B1%5D.pdf
[vern]: https://vern.hr/wp-content/uploads/2026/10/Politika_AIo.pdf
[fer]: https://www.fer.unizg.hr/_news/132335/FER_Vodic_ai_HR.pdf
[ffst]: https://www.ffst.unist.hr/_download/repository/Smjernice%20za%20primjereno%20koristenje%20alata%20UI-ja%20-%20za%20Vijece.pdf
[agr]: https://www.agr.unizg.hr/upload/dokumenti/odluka_o_donosenju_smjernica_za_koristenje_ai.pdf
[pbf]: https://www.pbf.hr/_download/repository/Download(1)/Studiji/Smjernice%20za%20koristenje%20alata%20umjetne%20inteligencije-SUZGPBF.pdf
[pmf]: https://www.pmf.unizg.hr/_download/repository/Smjernice%20AI%20alati-PMF.pdf
[uniri]: https://uniri.hr/wp-content/uploads/2025/12/2025_12_16_Smjernice_za_odgovorno_koristenje_alata_UI-a-1.pdf
