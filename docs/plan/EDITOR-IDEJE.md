# Poboljšanja editora: ideje za poslije prijenosa

Otvoreno 2. 12. 2026. Ovdje se ideje samo skupljaju. Ništa od ovoga se ne gradi prije nego što je editor jednak prototipu (PR #1424) i prije F4.

Uz svaku ideju stoji:
- **Veličina:** M je dan posla pisca, S je nekoliko dana, V je više od tjedna.
- **Poslužitelj:** treba li nova ruta ili polje.
- **Pravila:** sudara li se s ustavom ili s §5 PRODUCT.md (rječnik zabranjenih izraza i pravila koja proizvod nikad ne krši).

Sve ideje u ovom krugu je predložio Claude.

## 1. Studentska strana

| # | Ideja | Veličina | Poslužitelj | Pravila |
|---|---|---|---|---|
| S1 | Vremenska crta napretka: koliko je napisano kojeg dana, po poglavljima, prema roku | S | čita postojeći ritam pisanja; možda zbirna ruta | ne smije postati nadzor; vidi je samo student |
| S2 | Način „samo ovo poglavlje”: ostalo se smiri, a skok vodi na sljedeću stvar koja čeka | M | ne | nema |
| S3 | Jasniji rad bez mreže: popis onoga što je još samo na uređaju i kada je zadnji put poslano | M | ne | nema |
| S4 | Plan pisanja unatrag od roka: koliko riječi dnevno treba za svako poglavlje | M | ne (rok i raspon već postoje) | nema |
| S5 | „Gdje sam stao”: pri otvaranju rada kursor i pogled idu na zadnje mjesto pisanja, uz kratak podsjetnik | M | ne | nema |
| S6 | Kartica nedoumica: kratka pitanja sebi i mentoru, vezana uz mjesto u tekstu, koja se šalju odjednom | S | djelomično (komentar bez sidra, D49) | nema |
| S7 | Čitanje naglas cijelog poglavlja s praćenjem rečenice, za ispravljanje po sluhu | M | ne (govor u pregledniku) | nema |
| S8 | Kontrolni popis prije slanja mentoru koji student sam slaže, uz zadani od fakulteta | M | ne (lokalno), da za fakultetski | nema |
| S9 | Prijelaz s mobitela na računalo: „nastavi ovdje” uz isto mjesto i otvorene kartice | S | možda (stanje sesije) | sesije su kritične |
| S10 | Bilježnica citata po izvoru: brzo spremanje rečenice iz PDF-a sa stranicom, pa umetanje navoda | S | da (bilješke izvora postoje djelomično) | nema |
| S11 | Mjerač čitljivosti po odlomku (duge rečenice, pasiv, ponavljanja), samo kao savjet koji se može ugasiti | M | ne | ne smije pisati umjesto studenta; samo pokazuje |
| S12 | Tamni način i veličina slova za list posebno od ljuske, za dugo pisanje noću | M | ne | izvoz ostaje po pravilima fakulteta |

## 2. Nastavnik i mentor

| # | Ideja | Veličina | Poslužitelj | Pravila |
|---|---|---|---|---|
| N1 | Jedan pogled na sve studente s nekim zadatkom: tko kasni, tko čeka odgovor | S | da (zbirna ruta) | prava i RLS su kritični |
| N2 | Usporedba dviju runda jednim klikom | M | djelomično (runda komentara, D53) | nema |
| N3 | Glasovni komentar | V | da (pohrana datoteka) | privatnost i rok čuvanja snimki |
| N4 | Banka komentara s kategorijama i brojem korištenja, dijeljena unutar katedre | S | da | dijeljenje samo unutar ustanove |
| N5 | Red čitanja: sljedeći rad koji čeka mentora, sa „sljedeći” bez povratka na popis | M | da (popis koji čeka) | nema |
| N6 | Pregled samo onoga što se promijenilo od zadnje runde, s komentarima koji su još otvoreni | S | djelomično (D69) | nema |
| N7 | Rubrika uz tekst: kriterij se klikom veže uz mjesto u radu kao dokaz ocjene | S | da (kriteriji, r.566) | ocjena ostaje ljudska odluka |
| N8 | Termini konzultacija iz kalendara mentora, uz zapisnik koji nastaje iz dogovorenog | S | da | nema |
| N9 | Obavijest mentoru tek kad student stvarno pošalje, ne na svaku izmjenu | M | da (postavke obavijesti) | nema |
| N10 | Grupna poruka svim studentima zadatka uz rok, iz editora zadatka | M | da | nema |
| N11 | Ispis ili PDF rada s komentarima na margini, za čitanje na papiru | M | djelomično (izvoz postoji) | nema |
| N12 | Pregled povijesti podrijetla teksta po rundi, za razgovor sa studentom, a ne za kažnjavanje | S | da | ton i formulacije provjeriti prema §5 |

## 3. Nove funkcije

| # | Ideja | Veličina | Poslužitelj | Pravila |
|---|---|---|---|---|
| F1 | Zajedničko pisanje u paru ili grupi (seminar), s jasnim autorstvom odlomaka | V | da | evidencija autorstva je kritična |
| F2 | Uvoz iz Zotera i BibTeX-a u izvore rada | S | ne ili malo | nema |
| F3 | Predlošci radova po fakultetu (završni, seminar, esej) s gotovom strukturom | S | da (predlošci ustanove) | nema |
| F4 | Pretraga po svim vlastitim radovima i bilješkama | S | da | samo vlastiti radovi |
| F5 | Diktat (govor u tekst) u editoru | M | ne (preglednik) | nema |
| F6 | Prijevod sažetka na engleski kao prijedlog koji student mora pregledati i potvrditi | S | da | pravila AI-ja i izjava o AI-ju |
| F7 | Provjera formata prema pravilima fakulteta prije predaje (margine, citiranje, naslovi) | S | da (pravila fakulteta) | nema |
| F8 | Grafikoni iz tablice u radu (stupčasti, linijski) koji se izvoze u Word i PDF | S | ne | nema |
| F9 | Rječnik pojmova rada: definirani pojmovi s provjerom dosljedne uporabe | M | ne | nema |
| F10 | Vremenska kapsula: zaključana verzija na dan obrane, s potvrdom | S | da | evidencija i predaja su kritične |
| F11 | Dodatak s privitcima (anketa, kod, podaci) uz rad, s veličinom koju odredi fakultet | S | da (pohrana) | nema |

## 4. Brzina i optimizacija

| # | Ideja | Veličina | Poslužitelj | Pravila |
|---|---|---|---|---|
| B1 | Provjere, asistent i povijest učitavaju se tek kad se otvore | S | ne | nema |
| B2 | Dugi radovi (100+ stranica): lakše crtanje i spremanje | V | možda (spremanje po dijelovima) | nema |
| B3 | Provjere u pozadinskoj niti (Web Worker), da tipkanje nikad ne zastaje | S | ne | nema |
| B4 | Spremanje samo promjena umjesto cijelog dokumenta | S | da | sinkronizacija je osjetljiva |
| B5 | Mjerenje vremena odziva tipkanja u CI-ju, s granicom koja ne smije pasti | M | ne | nema |
| B6 | Manji paket: provjera koje biblioteke su prevelike (pdf.js, matematika), pa učitavanje po potrebi | M | ne | nema |
| B7 | Slike u radu smanjene na uređaju prije slanja | M | ne | nema |
| B8 | Brže prvo otvaranje: kostur editora odmah, sadržaj iz lokalne kopije, mreža poslije | S | ne | nema |
| B9 | Predučitavanje sljedećeg rada u redu čitanja za mentora | M | ne | nema |
| B10 | Rad na slabijim računalima: način bez animacija i sjena, sam se uključi kad je sporo | M | ne | nema |
| B11 | Manje ponovnih iscrtavanja panela (brojači i kartice samo kad se nešto stvarno promijeni) | S | ne | nema |

## 5. Prikaz i vizualizacija

| # | Ideja | Veličina | Poslužitelj | Pravila |
|---|---|---|---|---|
| V1 | Karta strukture rada: poglavlja kao blokovi, veličina po riječima, boja po stanju | M | ne | nema |
| V2 | Veze izvora po poglavljima: koji se izvor gdje koristi | M | ne | nema |
| V3 | Toplinska traka uz rub lista: gdje su komentari, mjesta za provjeru i navodi bez izvora | M | ne | nema |
| V4 | Napredak prema cilju riječi kao jedan prsten u zaglavlju, po poglavlju i ukupno | M | ne | nema |
| V5 | Vremenska crta rada (runde, slanja, konzultacije, rokovi) na jednoj traci | S | djelomično | nema |
| V6 | Pregled argumenta: teza i glavne tvrdnje poglavlja kao stablo, iz naslova i označenih rečenica | S | ne | samo prikaz, bez pisanja umjesto studenta |
| V7 | Usporedba dviju verzija jedna uz drugu, s poravnatim odlomcima | S | ne | nema |
| V8 | Literatura po godini i vrsti izvora (knjiga, članak, web), kao mali grafikon | M | ne | nema |
| V9 | Ritam pisanja po danima za samog studenta, kao kalendar s nijansama | M | čita postojeći ritam | vidi samo student |
| V10 | Pregled stranica: sličice A4 stranica kako će izgledati u PDF-u, za skok | S | ne | nema |
| V11 | Nastavnikov pregled grupe kao matrica (studenti × etape), s bojom stanja | S | da (kao N1) | prava i RLS su kritični |

## 6. Pristupačnost

| # | Ideja | Veličina | Poslužitelj | Pravila |
|---|---|---|---|---|
| P1 | Način za disleksiju: slova, razmak redaka i širina stupca za čitanje, samo na ekranu | M | ne | izvoz ostaje po pravilima fakulteta |
| P2 | Cijeli editor bez miša: popis prečaca i provjera u CI-ju da je svaka radnja dostupna tipkovnicom | S | ne | nema |
| P3 | Čitač ekrana najavljuje komentare, provjere i spremanje kratko i bez ponavljanja | M | ne | nema |
| P4 | Visoki kontrast kao treći izgled, uz svijetli i tamni | M | ne | nema |
| P5 | Smanjeno kretanje: poštuje postavku sustava i ima vlastiti prekidač | M | ne | nema |
| P6 | Povećanje do 200 % bez vodoravnog pomicanja, provjereno u e2e | M | ne | nema |
| P7 | Opis slike obavezan prije slanja mentoru, uz kratko objašnjenje zašto | M | ne | samo podsjetnik, ne blokira predaju |
| P8 | Provjera pristupačnosti izvezenog PDF-a (oznake, redoslijed čitanja, jezik) | S | možda | nema |
| P9 | Jednostavniji jezik poruka: svaka poruka sučelja ispod zadane duljine, provjera u CI-ju | M | ne | rječnik §5 |
| P10 | Fokus ostaje na mjestu nakon zatvaranja dijaloga i panela, provjereno testom za svaki dijalog | M | ne | nema |

## 7. Akademsko pisanje i izvori

| # | Ideja | Veličina | Poslužitelj | Pravila |
|---|---|---|---|---|
| A1 | Provjera DOI-ja i ISBN-a pri unosu izvora, uz dopunu podataka | S | da (vanjski upit preko poslužitelja) | nema |
| A2 | Upozorenje na povučene članke (retraction) među izvorima | S | da | nema |
| A3 | Izvor citiran samo jednom ili nijednom: popis za čišćenje literature | M | ne | nema |
| A4 | Pomoć pri parafrazi: pokaže preveliko poklapanje s izvorom koji je student sam unio | S | da | samo pokazuje; ne prepravlja; ton prema §5 |
| A5 | Struktura poglavlja po vrsti rada (uvod, metoda, rezultati, rasprava) kao kontrolni popis | M | ne (predložak) | nema |
| A6 | Brojanje riječi bez literature, sažetka i priloga, kako fakultet broji | M | ne | pravila fakulteta |
| A7 | Popis kratica koji nastaje iz teksta, s provjerom da je svaka objašnjena pri prvoj uporabi | M | ne | nema |
| A8 | Unakrsne reference (slika 3, tablica 2, poglavlje 4.1) koje se same prenumeriraju | S | ne | nema |
| A9 | Sažetak i ključne riječi na dva jezika s provjerom duljine prema pravilima fakulteta | M | djelomično | nema |
| A10 | Bilješke uz izvor (zašto je bitan, gdje se koristi) vidljive pri umetanju navoda | M | da (bilješke izvora) | nema |

## 8. Ustanova i administracija

| # | Ideja | Veličina | Poslužitelj | Pravila |
|---|---|---|---|---|
| U1 | Fakultet uređuje pravila rada (format, citiranje, duljina) bez programera | V | da | promjene pravila su evidencija |
| U2 | Zajednički rječnik zabranjenih i preporučenih izraza fakulteta za provjere u tekstu | S | da | nema |
| U3 | Zbirni pregled po smjeru: koliko radova je u kojoj etapi, bez imena | S | da | samo zbirno; RLS kritičan |
| U4 | Rokovi akademske godine na jednom mjestu, iz kojih se rokovi radova sami postave | S | da | nema |
| U5 | Promjena mentora uz prijenos komentara i povijesti, s tragom tko je odobrio | S | da | prava i evidencija su kritični |
| U6 | Izvoz predanih radova u repozitorij ustanove (npr. Dabar) s metapodacima | V | da | predaja je kritična |
| U7 | Povjerenstvo za obranu dobiva pristup samo za čitanje predane verzije | S | da | prava su kritična |
| U8 | Predlošci obrazaca fakulteta (izjave, suglasnosti) koji se popune iz podataka rada | S | da | nema |
| U9 | Postavke zadržavanja: koliko dugo se čuvaju nacrti i komentari nakon obrane | S | da | GDPR i rok čuvanja |
| U10 | Izvještaj o uporabi editora po ustanovi za ugovor, bez sadržaja radova | M | da | samo zbirno |

## 9. Mobitel i rad u pokretu

| # | Ideja | Veličina | Poslužitelj | Pravila |
|---|---|---|---|---|
| T1 | Način čitanja na mobitelu: list bez panela, komentari kao kartice ispod odlomka | S | ne | nema |
| T2 | Brzi odgovor na komentar mentora s mobitela, bez otvaranja cijelog editora | M | ne (postojeće rute) | nema |
| T3 | Bilješka glasom ili fotografijom (npr. stranica knjige) koja čeka u radu kao zadatak | S | da (pohrana) | privatnost |
| T4 | Obavijest na mobitel kad mentor odgovori, s jednim dodirom do mjesta u tekstu | S | da (push) | nema |
| T5 | Instalacija kao aplikacija (PWA) s ikonom i radom bez mreže | S | ne | nema |
| T6 | Pisanje na tabletu s tipkovnicom: alatna traka prilagođena dodiru | M | ne | nema |
| T7 | Mentor ocjenjuje rundu na mobitelu: popis otvorenih komentara i „riješeno” jednim dodirom | S | ne | ocjena ostaje ljudska odluka |
| T8 | Pregled napretka (riječi, rok, sljedeći korak) kao mala kartica na početnom zaslonu | M | ne | vidi samo student |
| T9 | Usklađivanje nakon rada bez mreže s jasnim prikazom ako je ista rečenica mijenjana na dva uređaja | S | da | sinkronizacija je osjetljiva |
| T10 | Uštedni način za mobilne podatke: slike i PDF-ovi tek na zahtjev | M | ne | nema |

## 10. Nadogradnje onoga što je ušlo u PR #1424

Dodano 3. 12. 2026. Svaka ideja ovdje polazi od nečega što je u prijenosu već napravljeno.

| # | Polazi od | Ideja | Veličina | Poslužitelj | Pravila |
|---|---|---|---|---|---|
| R1 | bilješka uz mjesto bez izvora (r.525, samo na uređaju) | Bilješke „za provjeru” idu na poslužitelj i prate tekst kad se mijenja, pa ih vidi i drugi uređaj | S | da (Q-6, ista ruta kao privatna bilješka r.522) | nema |
| R2 | „Zadnje korišteni” izvori (r.525) | Prijedlog izvora po susjedstvu: izvori koji su već citirani u istom poglavlju idu prvi, ne samo zadnji korišteni | M | ne | samo redoslijed, bez pisanja umjesto studenta |
| R3 | novi izvor iz navoda s upisanim autorom i godinom (r.524) | Jedan prolaz kroz sve navode bez izvora: „Sljedeći navod bez izvora” s istim dijalogom, dok se ne isprazni | M | ne | nema |
| R4 | susjedni navodi u jednoj zagradi (B39) | Redoslijed unutar zagrade po pravilu stila (abecedno ili po godini), uz jedan klik „složi” | M | ne | stil citiranja fakulteta |
| R5 | vrste komentara (D43) i opći komentar (D49) | Filtar komentara po vrsti uz brojač („3 obavezna otvorena”), da student zna što prvo | M | ne | nema |
| R6 | krug komentara (D53) | „Što je novo u ovom krugu”: samo komentari i odgovori nastali od zadnjeg slanja, uz skok kroz njih | M | ne | nema |
| R7 | usporedba s poslanom verzijom (B44, B46) | Uz svaki komentar mentora gumb „što sam promijenio ovdje”, koji pokaže razliku samo za taj odlomak | S | djelomično (compare postoji) | nema |
| R8 | rok dorade (C-16, B20) | Odbrojavanje do roka dorade u zaglavlju i podsjetnik dan prije, samo studentu | M | ne | ne smije zvučati kao kazna |
| R9 | fusnote u v4 radu | Pretvaranje svih navoda iz autor-godina u fusnote i natrag jednim potezom, kad fakultet promijeni stil | S | ne | stil citiranja fakulteta |
| R10 | traka za tablicu (C-60, spajanje ćelija) | Gotovi oblici tablica (rezultati ankete, usporedba, popis) i uvoz tablice iz Excela ili CSV-a lijepljenjem | S | ne | nema |
| R11 | crtanje spojenih ćelija i pozadine (v4) | Provjera tablice prije izvoza: prazne ćelije, nejednak broj stupaca, nedostaje naslov ili izvor tablice | M | ne | nema |
| R12 | naziv fakulteta u sadržaju (HostValue) | Naslovni list koji se sam složi po predlošku fakulteta iz podataka rada (mentor, smjer, godina) | S | da (polja fakulteta) | nema |
| R13 | podnožje raila (r. podnožje) | Podnožje kao mjesto za stanje rada jednim pogledom: zadnje slanje, rok, otvoreni komentari | M | ne | nema |
| R14 | list „Literatura” uz tekst | Provjera da je svaki izvor iz literature citiran i svaki navod ima izvor, uz popis razlika | M | ne | nema |
| R15 | „Prvi koraci” | Prvi koraci koji se sami skrate: koraci koje je student već napravio nestanu, ostane samo ono što nije probao | M | ne | nema |
| R16 | proba predaje | Proba predaje kao popis koji se može otvoriti bilo kad, ne tek pred rok, s brojem preostalih stavki u zaglavlju | M | djelomično (pravila fakulteta) | predaja je kritična |
| R17 | savjetodavne oznake razine 3 (r.519) | Student sam bira koje se savjetodavne oznake crtaju (duge rečenice da, tvrdnje bez izvora ne) i to se pamti po radu | M | ne | savjet se smije ugasiti |
| R18 | prečac za komentar (Ctrl+Alt+M) | Ploča prečaca koju student može sam preslagivati, uz provjeru sudara s preglednikom | S | ne | nema |
| R19 | kartica „Mentor i predaja” | U kartici mentora „sljedeći korak”: što mentor očekuje prije iduće konzultacije, iz zadnjeg zapisnika | S | da (zapisnik, D17) | nema |
| R20 | „Čeka Poslužitelja” tekstovi | Jedna stranica „što još dolazi”, s popisom onemogućenih stavki i razlogom, da student ne traži po izbornicima | M | ne | iskren tekst, bez obećanja datuma |

## 11. Kvaliteta i pouzdanost (iz iskustva ovog PR-a)

| # | Ideja | Veličina | Poslužitelj | Pravila |
|---|---|---|---|---|
| K1 | Lokalni paket lažnih odgovora iste verzije kao u CI-ju (sada laptop 3.0.1, CI 5.0.0), uz provjeru pri pokretanju testova | M | ne | nema |
| K2 | e2e za svaki tekst „Čeka Poslužitelja”: stavka je onemogućena i kaže zašto, da se ne izgubi pri promjeni izbornika | M | ne | nema |
| K3 | Zajednička pomoćna funkcija za e2e koja otvara v3 ili v4 rad, umjesto kopiranja override-a po specovima | M | ne | nema |
| K4 | Provjera zabranjenih izraza već pri spremanju datoteke s porukama (pre-commit), ne tek u CI-ju | M | ne | ne slabi CI; samo raniji signal |
| K5 | Test utrke za prečace: tipka odmah nakon označavanja (kao Ctrl+Alt+M) za svaku radnju nad označenim tekstom | M | ne | nema |
| K6 | Vizualna usporedba s prototipom u CI-ju na 1440, 1250, 1050 i 400 px, s pragom razlike | S | ne | nema |
| K7 | Paritet tablica koja se sama broji iz testova (svaki redak „postoji” vezan uz test), umjesto ručnog brojanja | S | ne | nema |
| K8 | Upozorenje u editoru kad je rad u starijem obliku (v3) pa neke stavke nisu dostupne, uz ponudu prelaska kad poslužitelj podrži v4 | M | da (v4) | nema |

## Otvorena pitanja za Daniela

- Što ti najviše smeta kad gledaš editor kao student?
- Što ti najviše smeta kao nastavnik?
- Koje tri ideje bi stavio prve?
