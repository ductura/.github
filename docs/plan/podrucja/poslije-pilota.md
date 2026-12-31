# Područje 10: poslije pilota

Jedini plan za ideje i radove koji počinju poslije pilota: Ductus Copilot, Studio, podudarnost, razumijevanje rada, grupni rad, istodobno pisanje i platno. Cilj, faze i vrata su u [PLAN.md](../PLAN.md).

## Cilj

Ništa iz ovog područja ne usporava pilot; ideje su na jednom mjestu i biraju se prema podacima iz pilota.

## Pravila

1. Posao iz ovog područja počinje poslije pilota, osim ako Daniel izričito odluči drukčije.
2. Sustav ne ocjenjuje, ne kažnjava i ne optužuje; o radu odlučuje nastavnik.
3. Naglasak ostaje plav i alatna traka puna; zlatna boja i crni prozori idu u „Završno vizualno uređivanje”.
4. Nova vanjska obrada podataka ili nova ovisnost traži pravnu i sigurnosnu provjeru prije izrade.

## Namjerno ne radimo

- Automatsko označavanje rada kao prijevare ni postotak „napisano programom” kao dokaz.
- Nove velike module prije nego pilot pokaže potrebu.

## Redoslijed

Zadaci nemaju datumske rokove: radi se po redoslijedu, prioritetu, ovisnostima i valovima. Kao cilj ostaju dvije točke: 15. 1. 2027. (tehnička provjera) i 22. 2. 2027. (proba pilota); drugih rokova nema (radna odluka orkestratora). Vanjski vremenski žig dolazi poslije pilota.

Poredak: nalazi iz pilota → izbor nekoliko smjerova → razrada i odluka → izrada.

## Popis zadataka

Redak iz izvora čuva formulaciju; ovo je popis mogućeg posla, ne obveza.

### AGENT-MCP · Korisnikov AI agent spojen na Ducturu

Izvor: `docs/plan/AGENT-MCP.md`.

Poglavlja: 1. Cilj; 2. Granica (predložena tvrda granica); 3. Alati po ulozi (faza 1: samo čitanje); 4. Sigurnost; 5. Privatnost (ZA DPO); 6. Odluke i otvorena pitanja; 7. Što se ne gradi; 8. Zadaci (nakon F4).

| Oznaka | Redak iz izvora |
| --- | --- |
| C3 | Otkrivanje je li korisnik koristio agenta (Ustav: nema AI detektora, C3). |
| C15 | 7. Pomoćnik u editoru (P-1.md, C15, Q-10) ostaje zaseban. MCP agent nije pomoćnik i ne ulazi u podudaranje s … |
| C16 | Fakultet može MCP potpuno isključiti, po ulozi ili po kolegiju (mcp_disabled, kao ai_disabled). Za prave … |
| D-194 | Ductura ne plaća model i ne naplaćuje korisniku. Korisnik koristi svoju pretplatu, kao i kod pomoćnika (Q-10, … |
| D-316 | Ductura ne plaća model i ne naplaćuje korisniku. Korisnik koristi svoju pretplatu, kao i kod pomoćnika (Q-10, … |
| E2E | E2E-MCP · WEB · Playwright: spajanje, čitanje, opoziv, pokušaj pisanja odbijen · WEB-MCP-1, SRV-MCP-2 |
| F4 | 8. Zadaci (nakon F4) |
| MCP-1 | SRV-MCP-1 · SRV · vrsta tokena agent, OAuth 2.1 + PKCE, popis klijenata ustanove, opoziv, mcp_disabled; test … |
| MCP-2 | SRV-MCP-2 · SRV · MCP poslužitelj (Streamable HTTP) na /mcp, studentski alati iz §3, evidencija pristupa, … |
| MCP-3 | Predloženo pojašnjenje PRODUCT.md §5 pravila 13 (unosi ga Daniel u Ustav, governance): „AI postoji samo kao … |
| O1 | MCP-O1 · ODLUČENO (Daniel, 30. 11. 2026.): Ustav i agenti izvan studenta. Agent koji korisnik sam donese kao … |
| O2 | MCP-O2 · ODLUČENO (Daniel, 30. 11. 2026.): doseg. Uži doseg je prihvaćen: faza 1 samo čitanje, faza 2 samo … |
| O3 | MCP-O3 (Daniel + DPO): nastavnički agent i studentski radovi. Prijedlog: ne u fazi 1. To prenosi osobne … |
| O4 | MCP-O4 (Daniel + DPO): student i tekst vlastitog rada. Prijedlog: ne u fazi 1 (preklapa se s pomoćnikom u … |
| O5 | MCP-O5 (Daniel): Lab i mobilna aplikacija. Prijedlog: samo web Ductura u fazi 1. |
| P-1 | 6. Ništa što agent radi ne mijenja „Podrijetlo teksta”. Tekst koji student prepiše od agenta u editor ostaje … |
| Q-10 | Ductura ne plaća model i ne naplaćuje korisniku. Korisnik koristi svoju pretplatu, kao i kod pomoćnika (Q-10, … |

### Ductura Copilot: deterministički akademski pomoćnik prilagođen temi rada

Izvor: `docs/plan/DUCTURA-COPILOT.md`.

Poglavlja: 1. Svrha i temeljna načela; 2. Što već postoji u našem kodu (osnova bez prepisivanja); 3. Usporedba sa sličnim rješenjima i što preuzimamo; 4. Arhitektura Ductura Copilot Enginea; 5. Detaljan plan po fazama; 6. Mjerenje kvalitete i kriteriji prihvata (3688).

| Oznaka | Redak iz izvora |
| --- | --- |
| E2E | Gotovo kad: prolaze postojeći E2E i unit testovi editora, desktop + mobilni prikaz provjeren s izmišljenim … |
| L3 | Paketi pravila ustanove (Faza 5) · Institution_server/server/domain/lekta/paketi/ · obrazac verzioniranih … |
| L5 | Gotovo kad: svaki paket ima semver, SHA-256 i ≥ 90 % točnost klasifikacije na testnom skupu iz Faze 2; lažni … |
| RAZ-2 | Dijeljenje rečenica i učenje iz odluka · RAZUMIJEVANJE-RADA-ML.md · budući spoj s RAZ-2 stemmerom i obrascem … |
| RAZ-9 | 3. Opcionalno, uz pravnu provjeru: dodati zbirno bilježenje prihvaćenih/odbijenih ruleId po obrascu RAZ-9 … |

### Poboljšanja editora: ideje za poslije prijenosa

Izvor: `docs/plan/EDITOR-IDEJE.md`.

Poglavlja: 1. Studentska strana; 2. Nastavnik i mentor; 3. Nove funkcije; 4. Brzina i optimizacija; 5. Prikaz i vizualizacija; 6. Pristupačnost; 7. Akademsko pisanje i izvori; 8. Ustanova i administracija; 9. Mobitel i rad u pokretu; 10. Nadogradnje onoga što je ušlo u PR 1424; 11. Kvaliteta i pouzdanost (iz iskustva ovog PR-a); Otvorena pitanja za Daniela.

| Oznaka | Redak iz izvora |
| --- | --- |
| A1 | A1 · Provjera DOI-ja i ISBN-a pri unosu izvora, uz dopunu podataka · S · da (vanjski upit preko poslužitelja) … |
| A2 | A2 · Upozorenje na povučene članke (retraction) među izvorima · S · da · nema |
| A3 | A3 · Izvor citiran samo jednom ili nijednom: popis za čišćenje literature · M · ne · nema |
| A4 | A4 · Pomoć pri parafrazi: pokaže preveliko poklapanje s izvorom koji je student sam unio · S · da · samo … |
| A5 | A5 · Struktura poglavlja po vrsti rada (uvod, metoda, rezultati, rasprava) kao kontrolni popis · M · ne … |
| A6 | A6 · Brojanje riječi bez literature, sažetka i priloga, kako fakultet broji · M · ne · pravila fakulteta |
| A7 | A7 · Popis kratica koji nastaje iz teksta, s provjerom da je svaka objašnjena pri prvoj uporabi · M · ne · … |
| A8 | A8 · Unakrsne reference (slika 3, tablica 2, poglavlje 4.1) koje se same prenumeriraju · S · ne · nema |
| A9 | A9 · Sažetak i ključne riječi na dva jezika s provjerom duljine prema pravilima fakulteta · M · djelomično · … |
| A10 | A10 · Bilješke uz izvor (zašto je bitan, gdje se koristi) vidljive pri umetanju navoda · M · da (bilješke … |
| B1 | B1 · Provjere, asistent i povijest učitavaju se tek kad se otvore · S · ne · nema |
| B2 | B2 · Dugi radovi (100+ stranica): lakše crtanje i spremanje · V · možda (spremanje po dijelovima) · nema |
| B3 | B3 · Provjere u pozadinskoj niti (Web Worker), da tipkanje nikad ne zastaje · S · ne · nema |
| B4 | B4 · Spremanje samo promjena umjesto cijelog dokumenta · S · da · sinkronizacija je osjetljiva |
| B5 | B5 · Mjerenje vremena odziva tipkanja u CI-ju, s granicom koja ne smije pasti · M · ne · nema |
| B6 | B6 · Manji paket: provjera koje biblioteke su prevelike (pdf.js, matematika), pa učitavanje po potrebi · M · … |
| B7 | B7 · Slike u radu smanjene na uređaju prije slanja · M · ne · nema |
| B8 | B8 · Brže prvo otvaranje: kostur editora odmah, sadržaj iz lokalne kopije, mreža poslije · S · ne · nema |
| B9 | B9 · Predučitavanje sljedećeg rada u redu čitanja za mentora · M · ne · nema |
| B10 | B10 · Rad na slabijim računalima: način bez animacija i sjena, sam se uključi kad je sporo · M · ne · nema |
| B11 | B11 · Manje ponovnih iscrtavanja panela (brojači i kartice samo kad se nešto stvarno promijeni) · S · ne · … |
| B20 | R8 · rok dorade (C-16, B20) · Odbrojavanje do roka dorade u zaglavlju i podsjetnik dan prije, samo studentu · … |
| B39 | R4 · susjedni navodi u jednoj zagradi (B39) · Redoslijed unutar zagrade po pravilu stila (abecedno ili po … |
| B44 | R7 · usporedba s poslanom verzijom (B44, B46) · Uz svaki komentar mentora gumb „što sam promijenio ovdje”, … |
| B46 | R7 · usporedba s poslanom verzijom (B44, B46) · Uz svaki komentar mentora gumb „što sam promijenio ovdje”, … |
| C-16 | R8 · rok dorade (C-16, B20) · Odbrojavanje do roka dorade u zaglavlju i podsjetnik dan prije, samo studentu · … |
| C-60 | R10 · traka za tablicu (C-60, spajanje ćelija) · Gotovi oblici tablica (rezultati ankete, usporedba, popis) i … |
| D17 | R19 · kartica „Mentor i predaja” · U kartici mentora „sljedeći korak”: što mentor očekuje prije iduće … |
| D43 | R5 · vrste komentara (D43) i opći komentar (D49) · Filtar komentara po vrsti uz brojač („3 obavezna … |
| D49 | S6 · Kartica nedoumica: kratka pitanja sebi i mentoru, vezana uz mjesto u tekstu, koja se šalju odjednom · S … |
| D53 | N2 · Usporedba dviju runda jednim klikom · M · djelomično (runda komentara, D53) · nema |
| D69 | N6 · Pregled samo onoga što se promijenilo od zadnje runde, s komentarima koji su još otvoreni · S · … |
| F1 | F1 · Zajedničko pisanje u paru ili grupi (seminar), s jasnim autorstvom odlomaka · V · da · evidencija … |
| F2 | F2 · Uvoz iz Zotera i BibTeX-a u izvore rada · S · ne ili malo · nema |
| F3 | F3 · Predlošci radova po fakultetu (završni, seminar, esej) s gotovom strukturom · S · da (predlošci … |
| F4 | F4 · Pretraga po svim vlastitim radovima i bilješkama · S · da · samo vlastiti radovi |
| F5 | F5 · Diktat (govor u tekst) u editoru · M · ne (preglednik) · nema |
| F6 | F6 · Prijevod sažetka na engleski kao prijedlog koji student mora pregledati i potvrditi · S · da · pravila … |
| F7 | F7 · Provjera formata prema pravilima fakulteta prije predaje (margine, citiranje, naslovi) · S · da (pravila … |
| F8 | F8 · Grafikoni iz tablice u radu (stupčasti, linijski) koji se izvoze u Word i PDF · S · ne · nema |
| F9 | F9 · Rječnik pojmova rada: definirani pojmovi s provjerom dosljedne uporabe · M · ne · nema |
| F10 | F10 · Vremenska kapsula: zaključana verzija na dan obrane, s potvrdom · S · da · evidencija i predaja su … |
| F11 | F11 · Dodatak s privitcima (anketa, kod, podaci) uz rad, s veličinom koju odredi fakultet · S · da (pohrana) … |
| K1 | K1 · Lokalni paket lažnih odgovora iste verzije kao u CI-ju (sada laptop 3.0.1, CI 5.0.0), uz provjeru pri … |
| K2 | K2 · e2e za svaki tekst „Čeka Poslužitelja”: stavka je onemogućena i kaže zašto, da se ne izgubi pri promjeni … |
| K3 | K3 · Zajednička pomoćna funkcija za e2e koja otvara v3 ili v4 rad, umjesto kopiranja override-a po specovima … |
| K4 | K4 · Provjera zabranjenih izraza već pri spremanju datoteke s porukama (pre-commit), ne tek u CI-ju · M · ne … |
| K5 | K5 · Test utrke za prečace: tipka odmah nakon označavanja (kao Ctrl+Alt+M) za svaku radnju nad označenim … |
| K6 | K6 · Vizualna usporedba s prototipom u CI-ju na 1440, 1250, 1050 i 400 px, s pragom razlike · S · ne · nema |
| K7 | K7 · Paritet tablica koja se sama broji iz testova (svaki redak „postoji” vezan uz test), umjesto ručnog … |
| K8 | K8 · Upozorenje u editoru kad je rad u starijem obliku (v3) pa neke stavke nisu dostupne, uz ponudu prelaska … |
| N1 | N1 · Jedan pogled na sve studente s nekim zadatkom: tko kasni, tko čeka odgovor · S · da (zbirna ruta) · … |
| N2 | N2 · Usporedba dviju runda jednim klikom · M · djelomično (runda komentara, D53) · nema |
| N3 | N3 · Glasovni komentar · V · da (pohrana datoteka) · privatnost i rok čuvanja snimki |
| N4 | N4 · Banka komentara s kategorijama i brojem korištenja, dijeljena unutar katedre · S · da · dijeljenje samo … |
| N5 | N5 · Red čitanja: sljedeći rad koji čeka mentora, sa „sljedeći” bez povratka na popis · M · da (popis koji … |
| N6 | N6 · Pregled samo onoga što se promijenilo od zadnje runde, s komentarima koji su još otvoreni · S · … |
| N7 | N7 · Rubrika uz tekst: kriterij se klikom veže uz mjesto u radu kao dokaz ocjene · S · da (kriteriji, r.566) … |
| N8 | N8 · Termini konzultacija iz kalendara mentora, uz zapisnik koji nastaje iz dogovorenog · S · da · nema |
| N9 | N9 · Obavijest mentoru tek kad student stvarno pošalje, ne na svaku izmjenu · M · da (postavke obavijesti) · … |
| N10 | N10 · Grupna poruka svim studentima zadatka uz rok, iz editora zadatka · M · da · nema |
| N11 | N11 · Ispis ili PDF rada s komentarima na margini, za čitanje na papiru · M · djelomično (izvoz postoji) · … |
| N12 | N12 · Pregled povijesti podrijetla teksta po rundi, za razgovor sa studentom, a ne za kažnjavanje · S · da · … |
| P1 | P1 · Način za disleksiju: slova, razmak redaka i širina stupca za čitanje, samo na ekranu · M · ne · izvoz … |
| P2 | P2 · Cijeli editor bez miša: popis prečaca i provjera u CI-ju da je svaka radnja dostupna tipkovnicom · S · … |
| P3 | P3 · Čitač ekrana najavljuje komentare, provjere i spremanje kratko i bez ponavljanja · M · ne · nema |
| P4 | P4 · Visoki kontrast kao treći izgled, uz svijetli i tamni · M · ne · nema |
| P5 | P5 · Smanjeno kretanje: poštuje postavku sustava i ima vlastiti prekidač · M · ne · nema |
| P6 | P6 · Povećanje do 200 % bez vodoravnog pomicanja, provjereno u e2e · M · ne · nema |
| P7 | P7 · Opis slike obavezan prije slanja mentoru, uz kratko objašnjenje zašto · M · ne · samo podsjetnik, ne … |
| P8 | P8 · Provjera pristupačnosti izvezenog PDF-a (oznake, redoslijed čitanja, jezik) · S · možda · nema |
| P9 | P9 · Jednostavniji jezik poruka: svaka poruka sučelja ispod zadane duljine, provjera u CI-ju · M · ne · … |
| P10 | P10 · Fokus ostaje na mjestu nakon zatvaranja dijaloga i panela, provjereno testom za svaki dijalog · M · ne … |
| Q-6 | R1 · bilješka uz mjesto bez izvora (r.525, samo na uređaju) · Bilješke „za provjeru” idu na poslužitelj i … |
| R1 | R1 · bilješka uz mjesto bez izvora (r.525, samo na uređaju) · Bilješke „za provjeru” idu na poslužitelj i … |
| R2 | R2 · „Zadnje korišteni” izvori (r.525) · Prijedlog izvora po susjedstvu: izvori koji su već citirani u istom … |
| R3 | R3 · novi izvor iz navoda s upisanim autorom i godinom (r.524) · Jedan prolaz kroz sve navode bez izvora: … |
| R4 | R4 · susjedni navodi u jednoj zagradi (B39) · Redoslijed unutar zagrade po pravilu stila (abecedno ili po … |
| R5 | R5 · vrste komentara (D43) i opći komentar (D49) · Filtar komentara po vrsti uz brojač („3 obavezna … |
| R6 | R6 · krug komentara (D53) · „Što je novo u ovom krugu”: samo komentari i odgovori nastali od zadnjeg slanja, … |
| R7 | R7 · usporedba s poslanom verzijom (B44, B46) · Uz svaki komentar mentora gumb „što sam promijenio ovdje”, … |
| R8 | R8 · rok dorade (C-16, B20) · Odbrojavanje do roka dorade u zaglavlju i podsjetnik dan prije, samo studentu · … |
| R9 | R9 · fusnote u v4 radu · Pretvaranje svih navoda iz autor-godina u fusnote i natrag jednim potezom, kad … |
| R10 | R10 · traka za tablicu (C-60, spajanje ćelija) · Gotovi oblici tablica (rezultati ankete, usporedba, popis) i … |
| R11 | R11 · crtanje spojenih ćelija i pozadine (v4) · Provjera tablice prije izvoza: prazne ćelije, nejednak broj … |
| R12 | R12 · naziv fakulteta u sadržaju (HostValue) · Naslovni list koji se sam složi po predlošku fakulteta iz … |
| R13 | R13 · podnožje raila (r. podnožje) · Podnožje kao mjesto za stanje rada jednim pogledom: zadnje slanje, rok, … |
| R14 | R14 · list „Literatura” uz tekst · Provjera da je svaki izvor iz literature citiran i svaki navod ima izvor, … |
| R15 | R15 · „Prvi koraci” · Prvi koraci koji se sami skrate: koraci koje je student već napravio nestanu, ostane … |
| R16 | R16 · proba predaje · Proba predaje kao popis koji se može otvoriti bilo kad, ne tek pred rok, s brojem … |
| R17 | R17 · savjetodavne oznake razine 3 (r.519) · Student sam bira koje se savjetodavne oznake crtaju (duge … |
| R18 | R18 · prečac za komentar (Ctrl+Alt+M) · Ploča prečaca koju student može sam preslagivati, uz provjeru sudara … |
| R19 | R19 · kartica „Mentor i predaja” · U kartici mentora „sljedeći korak”: što mentor očekuje prije iduće … |
| R20 | R20 · „Čeka Poslužitelja” tekstovi · Jedna stranica „što još dolazi”, s popisom onemogućenih stavki i … |
| S1 | S1 · Vremenska crta napretka: koliko je napisano kojeg dana, po poglavljima, prema roku · S · čita postojeći … |
| S2 | S2 · Način „samo ovo poglavlje”: ostalo se smiri, a skok vodi na sljedeću stvar koja čeka · M · ne · nema |
| S3 | S3 · Jasniji rad bez mreže: popis onoga što je još samo na uređaju i kada je zadnji put poslano · M · ne · … |
| S4 | S4 · Plan pisanja unatrag od roka: koliko riječi dnevno treba za svako poglavlje · M · ne (rok i raspon već … |
| S5 | S5 · „Gdje sam stao”: pri otvaranju rada kursor i pogled idu na zadnje mjesto pisanja, uz kratak podsjetnik · … |
| S6 | S6 · Kartica nedoumica: kratka pitanja sebi i mentoru, vezana uz mjesto u tekstu, koja se šalju odjednom · S … |
| S7 | S7 · Čitanje naglas cijelog poglavlja s praćenjem rečenice, za ispravljanje po sluhu · M · ne (govor u … |
| S8 | S8 · Kontrolni popis prije slanja mentoru koji student sam slaže, uz zadani od fakulteta · M · ne (lokalno), … |
| S9 | S9 · Prijelaz s mobitela na računalo: „nastavi ovdje” uz isto mjesto i otvorene kartice · S · možda (stanje … |
| S10 | S10 · Bilježnica citata po izvoru: brzo spremanje rečenice iz PDF-a sa stranicom, pa umetanje navoda · S · da … |
| S11 | S11 · Mjerač čitljivosti po odlomku (duge rečenice, pasiv, ponavljanja), samo kao savjet koji se može ugasiti … |
| S12 | S12 · Tamni način i veličina slova za list posebno od ljuske, za dugo pisanje noću · M · ne · izvoz ostaje po … |
| T1 | T1 · Način čitanja na mobitelu: list bez panela, komentari kao kartice ispod odlomka · S · ne · nema |
| T2 | T2 · Brzi odgovor na komentar mentora s mobitela, bez otvaranja cijelog editora · M · ne (postojeće rute) · … |
| T3 | T3 · Bilješka glasom ili fotografijom (npr. stranica knjige) koja čeka u radu kao zadatak · S · da (pohrana) … |
| T4 | T4 · Obavijest na mobitel kad mentor odgovori, s jednim dodirom do mjesta u tekstu · S · da (push) · nema |
| T5 | T5 · Instalacija kao aplikacija (PWA) s ikonom i radom bez mreže · S · ne · nema |
| T6 | T6 · Pisanje na tabletu s tipkovnicom: alatna traka prilagođena dodiru · M · ne · nema |
| T7 | T7 · Mentor ocjenjuje rundu na mobitelu: popis otvorenih komentara i „riješeno” jednim dodirom · S · ne · … |
| T8 | T8 · Pregled napretka (riječi, rok, sljedeći korak) kao mala kartica na početnom zaslonu · M · ne · vidi samo … |
| T9 | T9 · Usklađivanje nakon rada bez mreže s jasnim prikazom ako je ista rečenica mijenjana na dva uređaja · S · … |
| T10 | T10 · Uštedni način za mobilne podatke: slike i PDF-ovi tek na zahtjev · M · ne · nema |
| U1 | U1 · Fakultet uređuje pravila rada (format, citiranje, duljina) bez programera · V · da · promjene pravila su … |
| U2 | U2 · Zajednički rječnik zabranjenih i preporučenih izraza fakulteta za provjere u tekstu · S · da · nema |
| U3 | U3 · Zbirni pregled po smjeru: koliko radova je u kojoj etapi, bez imena · S · da · samo zbirno; RLS kritičan |
| U4 | U4 · Rokovi akademske godine na jednom mjestu, iz kojih se rokovi radova sami postave · S · da · nema |
| U5 | U5 · Promjena mentora uz prijenos komentara i povijesti, s tragom tko je odobrio · S · da · prava i … |
| U6 | U6 · Izvoz predanih radova u repozitorij ustanove (npr. Dabar) s metapodacima · V · da · predaja je kritična |
| U7 | U7 · Povjerenstvo za obranu dobiva pristup samo za čitanje predane verzije · S · da · prava su kritična |
| U8 | U8 · Predlošci obrazaca fakulteta (izjave, suglasnosti) koji se popune iz podataka rada · S · da · nema |
| U9 | U9 · Postavke zadržavanja: koliko dugo se čuvaju nacrti i komentari nakon obrane · S · da · GDPR i rok čuvanja |
| U10 | U10 · Izvještaj o uporabi editora po ustanovi za ugovor, bez sadržaja radova · M · da · samo zbirno |
| V1 | V1 · Karta strukture rada: poglavlja kao blokovi, veličina po riječima, boja po stanju · M · ne · nema |
| V2 | V2 · Veze izvora po poglavljima: koji se izvor gdje koristi · M · ne · nema |
| V3 | V3 · Toplinska traka uz rub lista: gdje su komentari, mjesta za provjeru i navodi bez izvora · M · ne · nema |
| V4 | V4 · Napredak prema cilju riječi kao jedan prsten u zaglavlju, po poglavlju i ukupno · M · ne · nema |
| V5 | V5 · Vremenska crta rada (runde, slanja, konzultacije, rokovi) na jednoj traci · S · djelomično · nema |
| V6 | V6 · Pregled argumenta: teza i glavne tvrdnje poglavlja kao stablo, iz naslova i označenih rečenica · S · ne … |
| V7 | V7 · Usporedba dviju verzija jedna uz drugu, s poravnatim odlomcima · S · ne · nema |
| V8 | V8 · Literatura po godini i vrsti izvora (knjiga, članak, web), kao mali grafikon · M · ne · nema |
| V9 | V9 · Ritam pisanja po danima za samog studenta, kao kalendar s nijansama · M · čita postojeći ritam · vidi … |
| V10 | V10 · Pregled stranica: sličice A4 stranica kako će izgledati u PDF-u, za skok · S · ne · nema |
| V11 | V11 · Nastavnikov pregled grupe kao matrica (studenti × etape), s bojom stanja · S · da (kao N1) · prava i … |

### Grupni rad za Ducturu: doprinos po autoru bez postotka presude, verzije

Izvor: `docs/plan/GRUPNI-RAD-ISTRAZIVANJE-2026-12-24.md`.

Poglavlja: 1. Sažetak; 2. Stanje danas: 17 posto; 3. Zašto je ovo prodajno važno; 4. Što tržište već ima; 5. Načela: doprinos bez postotka presude; 6. Model: grupa, dijelovi, događaji, verzije; 7. Tok za studenta; 8. Tok za nastavnika i kartica doprinosa; 9. Uloge doprinosa: CRediT prilagođen studentima; 10. Peer evaluacija bez presude; 11. Modeli ocjene; 12. Rubni slučajevi; 13. Privatnost, sigurnost, spor; 14. Tehnika: prvo asinkrono, pa živo; 15. Faze i uvjeti gotovo; 16. Numerirane jedinstvene funkcije grupnog rada; 17. Proširenje u krugovima: GR-49 do GR-124; 18. Testiranje: zlatni grupni radovi; 19. Rizici; 20. Odluke za Daniela; 21. Izvori.

| Oznaka | Redak iz izvora |
| --- | --- |
| GR-01 | 1. GR-01 Kartica doprinosa po vrsti posla, bez postotka, ranga i zbroja. (5) |
| GR-02 | 2. GR-02 Uloge doprinosa prilagođene studentima, predložene iz traga, potvrđene od tima, neslaganje vidljivo. … |
| GR-03 | 3. GR-03 Autorstvo odlomka po vrsti: prvi nacrt, revizija, izvor, uređivanje, provjera. (5) |
| GR-04 | 4. GR-04 Prepisivanje tuđeg odlomka ne briše izvornog autora. (5) |
| GR-05 | 5. GR-05 Verzije po autoru: filter, istaknuti dijelovi člana, usporedba po autoru promjene. (5) |
| GR-06 | 6. GR-06 Premještanje odlomka nije brisanje i ponovno pisanje. (5) |
| GR-07 | 7. GR-07 Povelja grupe u 6 polja, potvrđena od svih. (5) |
| GR-08 | 8. GR-08 Plan dijelova s odgovornim članom, uključujući nevidljiv posao. (5) |
| GR-09 | 9. GR-09 Checkpoint na pola s tragom vidljivim grupi samoj, prije roka. (5) |
| GR-10 | 10. GR-10 Formativna peer ocjena na checkpointu, bez utjecaja na ocjenu. (5) |
| GR-11 | 11. GR-11 Završna peer ocjena po ponašanju, anonimna među studentima, vidljiva nastavniku. (5) |
| GR-12 | 12. GR-12 Ocjena ispod dogovorenog traži primjer. (5) |
| GR-13 | 13. GR-13 Samoprocjena samo za refleksiju, razlika prema peer ocjeni kao tema razgovora. (5) |
| GR-14 | 14. GR-14 Zastavice za razgovor umjesto bodova. (5) |
| GR-15 | 15. GR-15 Blaga poruka podrške grupi prije zastavice nastavniku. (5) |
| GR-16 | 16. GR-16 Deklaracija AI po članu i dijelu, zbirna se sklapa sama. (5) |
| GR-17 | 17. GR-17 Član koji odbije AI ne snosi dodatni teret. (5) |
| GR-18 | 18. GR-18 Tihi znak zalijepljenog dijela veže se uz člana koji je dio unio, ne cijelu grupu. (5) |
| GR-19 | 19. GR-19 Deklariran unos dijela pisanog izvan aplikacije, bez oznake sumnje. (5) |
| GR-20 | 20. GR-20 Prijedlog izmjene tuđeg odlomka s odlukom i razlogom odbijanja. (5) |
| GR-21 | 21. GR-21 Komentar zatvoren odlukom. (5) |
| GR-22 | 22. GR-22 Zaključavanje odlomka s oznakom tko ga drži. (5) |
| GR-23 | 23. GR-23 Predaja bilježi tko je predao, tko potvrdio, otisak verzije, potvrda svim članovima. (5) |
| GR-24 | 24. GR-24 Modeli ocjene A, B i C objavljeni u zadatku prije početka. (5) |
| GR-25 | 25. GR-25 Obrazloženje obavezno kad se pojedinačna ocjena razlikuje od grupne. (5) |
| GR-26 | 26. GR-26 Razdvajanje grupne predaje u pojedinačne uz obrazloženje. (5) |
| GR-27 | 27. GR-27 Izlazak člana ne briše raniji doprinos, članstvo ima interval. (5) |
| GR-28 | 28. GR-28 Izvoz evidencije za žalbu bez tuđih osobnih podataka izvan odobrenog opsega. (5) |
| GR-29 | 29. GR-29 Dnevnik pristupa kartici doprinosa vidljiv studentu. (5) |
| GR-30 | 30. GR-30 Isti zapis o studentu za studenta i nastavnika, bez tajnog dosjea. (5) |
| GR-31 | 31. GR-31 Vanjski posao u planu: teren, laboratorij, mjerenje, verzionirani privici. (5) |
| GR-32 | 32. GR-32 Negativne kontrole pravila znaka: pošten grupni, diktiran i tehnički rad bez lažnog znaka. (5) |
| GR-33 | 33. GR-33 Grupni replay s trakama po članu, gradnja na tuđem odlomku kao veza. (6) |
| GR-34 | 34. GR-34 Grana odlomka, spajanje kao događaj s autorima obje strane. (6) |
| GR-35 | 35. GR-35 Odbačena grana teksta kao dokaz razmatranja, ne greška. (6) |
| GR-36 | 36. GR-36 Živo uređivanje s kursorima, prisutnost prolazna, ne ulazi u povijest. (6) |
| GR-37 | 37. GR-37 Offline rad pa spajanje bez gubitka, autorstvo točno nakon spajanja. (6) |
| GR-38 | 38. GR-38 Uklonjen član ne može upisati ni offline replikom. (6) |
| GR-39 | 39. GR-39 Sjeme po članu, zajednički zaključak mora koristiti svako sjeme. (6) |
| GR-40 | 40. GR-40 Rotacija uloga s tragom po ulozi. (6) |
| GR-41 | 41. GR-41 Dokaz neslaganja grupe: stavovi prije rasprave, odluka i razlog. (6) |
| GR-42 | 42. GR-42 Tuđi odlomak, tvoja obrana, u aplikaciji ili usmeno. (6) |
| GR-43 | 43. GR-43 Štafeta odlomaka: tvrdnja, dokaz, prigovor, zaključak, trag po koraku. (6) |
| GR-44 | 44. GR-44 Grupno odbijanje izvora, svaki član drugi razlog, manjinski razlog vidljiv. (6) |
| GR-45 | 45. GR-45 Karta promjene mišljenja: čiji se stav promijenio i zbog čijeg argumenta. (6) |
| GR-46 | 46. GR-46 Zamjena nacrta među grupama uz objašnjenje zaokreta. (6) |
| GR-47 | 47. GR-47 Proračun riječi po dijelu kao alat rasprave, ne ocjena. (6) |
| GR-48 | 48. GR-48 Sentiment check grupe, nastavnik vidi trend, ne pojedinačne odgovore po defaultu. (6) |
| GR-49 | 17. Proširenje u krugovima: GR-49 do GR-124 |
| GR-50 | 50. GR-50 Prijedlog sastava grupe s vidljivim kriterijima i razlogom, nastavnik mijenja bez objašnjenja … |
| GR-51 | 51. GR-51 Privatna poruka nastavniku s kim student ne može raditi, bez razloga koji bi išao grupi. (5) |
| GR-52 | 52. GR-52 Preferencije tema: grupa rangira teme, dodjela sprječava dvije grupe na istoj temi kad zadatak to … |
| GR-53 | 53. GR-53 Kalendar nedostupnosti prikazan samo kao slobodan ili zauzet, bez razloga odsutnosti. (5) |
| GR-54 | 54. GR-54 Vještine i cilj učenja po članu: što znam, što želim naučiti. Plan dijelova ne smije sav posao dati … |
| GR-55 | 55. GR-55 Vođeni prvi sastanak: upoznavanje, očekivanja, kako se daje prigovor, kome se javlja zapinjanje. (6) |
| GR-56 | 56. GR-56 Probni mini zadatak prije pravog, kratka zajednička vježba čiji se trag ne ocjenjuje. (6) |
| GR-57 | 57. GR-57 Zamjena grupe u prvom tjednu bez kazne, student nosi samo vlastite bilješke, ne tuđi nacrt. (5) |
| GR-58 | 17.1 Krug 1: formiranje grupe i početak, GR-49 do GR-58 |
| GR-59 | 17.2 Krug 2: koordinacija i komunikacija, GR-59 do GR-68 |
| GR-60 | 60. GR-60 Kratki status grupe u tri retka: napravljeno, sljedeće, zapelo. Piše se na checkpointu, ne svaki … |
| GR-61 | 61. GR-61 Sastanak s dnevnim redom, odlukama i zadacima koji ulaze u plan dijelova. Bilješke imaju autora i … |
| GR-62 | 62. GR-62 Odluka bez sastanka: prijedlog, rok za prigovor, pravilo što znači šutnja zapisano u povelji prije … |
| GR-63 | 63. GR-63 Podsjetnik po ovisnosti dijelova: dio koji čeka drugi dio javlja se odgovornim članovima, ne … |
| GR-64 | 64. GR-64 Eskalacija zapinjanja u koracima: grupa, pa mentor, pa nastavnik, svaki korak s rokom odgovora. (5) |
| GR-65 | 65. GR-65 Privremena zamjena odgovornog člana kad član ne odgovara, uz zapis i mogućnost povratka na dio. (5) |
| GR-66 | 66. GR-66 Zajednički rječnik pojmova grupe, definicija ima autora i verziju i koristi se u tekstu rada. (6) |
| GR-67 | 67. GR-67 Pitanje nastavniku vezano uz dio rada. Opći odgovor postaje vidljiv svim grupama, bez imena grupe … |
| GR-68 | 17.2 Krug 2: koordinacija i komunikacija, GR-59 do GR-68 |
| GR-69 | 17.3 Krug 3: druge grupe, mentor i vanjski glas, GR-69 do GR-78 |
| GR-70 | 70. GR-70 Kalibracija recenzenta na primjeru prije prave recenzije, povratna informacija o kvaliteti … |
| GR-71 | 71. GR-71 Odgovor grupe na recenziju: prihvaćeno, djelomično ili odbijeno s razlogom, svaka stavka vezana uz … |
| GR-72 | 72. GR-72 Mentor vidi samo pozvane dijelove i checkpoint, pristup ima rok isteka i zapis u dnevniku pristupa. … |
| GR-73 | 73. GR-73 Vanjski partner ili klijent daje povratnu informaciju na proizvod, bez pristupa tragu, ulogama i … |
| GR-74 | 74. GR-74 Usporedba dviju grupa na istoj temi u nastavi: razlike u pristupu i dokazima, bez rangiranja grupa. … |
| GR-75 | 75. GR-75 Gostujući kritičar za metodu ili struku komentira dio rada, ne ocjenjuje članove. (7) |
| GR-76 | 76. GR-76 Formativna ocjena kvalitete primljene recenzije, služi učenju recenzenta, ne ocjeni autora rada. (6) |
| GR-77 | 77. GR-77 Skriveni identitet grupe tijekom recenzije, otkrivanje tek nakon ocjene i samo ako nastavnik … |
| GR-78 | 17.3 Krug 3: druge grupe, mentor i vanjski glas, GR-69 do GR-78 |
| GR-79 | 17.4 Krug 4: pristupačnost, jezik i uređaji, GR-79 do GR-88 |
| GR-80 | 80. GR-80 Navigacija tipkovnicom kroz komentare, prijedloge, verzije i karticu doprinosa, bez miša. (5) |
| GR-81 | 81. GR-81 Autor se ne označava samo bojom: ime, oznaka i uzorak uz svaku boju, provjera kontrasta prije … |
| GR-82 | 82. GR-82 Provjera čitljivosti uputa zadatka prije objave, jednostavan jezik, rok i rubrika na jednom mjestu. … |
| GR-83 | 83. GR-83 Višejezični nacrt: bilješke na jeziku člana ostaju, prijevod je događaj s prevoditeljem i … |
| GR-84 | 84. GR-84 Titlovi i transkript za audio i video priloge grupe, autor transkripta vidljiv, ispravak je nova … |
| GR-85 | 85. GR-85 Rad na slaboj vezi: tekst se sinkronizira prije slika i privitaka, stanje sinkronizacije vidljivo … |
| GR-86 | 86. GR-86 Mobilni način recenzije: jedan odlomak, jedna odluka, bez vodoravnog pomicanja i bez sitnih meta za … |
| GR-87 | 87. GR-87 Prilagodbe bez otkrivanja dijagnoze grupi: produljeno vrijeme peer evaluacije, veći font, mirnije … |
| GR-88 | 17.4 Krug 4: pristupačnost, jezik i uređaji, GR-79 do GR-88 |
| GR-89 | 17.5 Krug 5: integritet, izvori, podaci i pomoć izvana, GR-89 do GR-98 |
| GR-90 | 90. GR-90 Dvostruka provjera citata: jedan član dodaje izvor, drugi potvrđuje citat u izvorniku, obje radnje … |
| GR-91 | 91. GR-91 Popis literature zaključan uz predaju, promjena nakon roka znači novu predaju, stara ostaje. (5) |
| GR-92 | 92. GR-92 Sirovi podaci samo za čitanje, čišćenje i izbacivanje podataka je nova verzija s razlogom. (6) |
| GR-93 | 93. GR-93 Reproducibilnost tablice i grafa: vezani uz podatke i korake izrade, drugi član ih može ponoviti iz … |
| GR-94 | 94. GR-94 Suglasnost ispitanika i anonimizacija prije dijeljenja materijala s grupom, osjetljivi materijal ne … |
| GR-95 | 95. GR-95 Licenca i dopuštenje za tuđu sliku, kod, upitnik i podatke zapisani uz dio u kojem se koriste. (5) |
| GR-96 | 96. GR-96 Zajednički AI upit grupe u granicama razine kolegija: tko ga je postavio, što je grupa uzela, što … |
| GR-97 | 97. GR-97 Provjera sumnjivog citata od drugog člana prije predaje, rezultat je zadatak ispravka za grupu, ne … |
| GR-98 | 17.5 Krug 5: integritet, izvori, podaci i pomoć izvana, GR-89 do GR-98 |
| GR-99 | 17.6 Krug 6: ocjenjivanje, moderacija i žalba, GR-99 do GR-108 |
| GR-100 | 100. GR-100 Slijepa ocjena proizvoda odvojena od kartice doprinosa, tek nakon nje pojedinačna prilagodba uz … |
| GR-101 | 101. GR-101 Rubrika proizvoda i rubrika procesa odvojene, proces ne nadoknađuje nepostojeći proizvod … |
| GR-102 | 102. GR-102 Primjeri ocjenjenih radova uz dopuštenje autora, za kalibraciju grupe prije početka rada. (6) |
| GR-103 | 103. GR-103 Povratna informacija po članu privatna, grupna povratna informacija odvojena i vidljiva svima u … |
| GR-104 | 104. GR-104 Ispravak nakon povratne informacije kao nova verzija, usporedba sa starom vidljiva nastavniku i … |
| GR-105 | 105. GR-105 Žalba jednog člana kao postupak: rok, drugi ocjenjivač, paket dokaza po pravilu, odluka zapisana. … |
| GR-106 | 106. GR-106 Ocjena se objavljuje svim članovima istodobno, peer evaluacija se zatvara prije objave. (5) |
| GR-107 | 107. GR-107 Predaja nedovršenog rada uz izjavu što nedostaje i zašto, bez lažnog prikazivanja završetka. (5) |
| GR-108 | 17.6 Krug 6: ocjenjivanje, moderacija i žalba, GR-99 do GR-108 |
| GR-109 | 17.7 Krug 7: analitika i poboljšanje zadatka, GR-109 do GR-116 |
| GR-110 | 110. GR-110 Znak preopterećenog zadatka: mnogo grupa kasni na istom mjestu, poruka nastavniku da provjeri … |
| GR-111 | 111. GR-111 Provjera pristranosti zastavica po načinu unosa, jeziku i uređaju, samo agregirano i samo za … |
| GR-112 | 112. GR-112 Kontekst uz trag: student dodaje bilješku da je radio na terenu ili izvan aplikacije, događaji se … |
| GR-113 | 113. GR-113 Istraživačka uporaba podataka samo uz odobrenje ustanove i pristanak gdje je potreban, odvojeno … |
| GR-114 | 114. GR-114 Agregirani izvoz za fakultet bez malih skupina u kojima bi se član mogao prepoznati. (6) |
| GR-115 | 115. GR-115 Provjera dviju verzija uputa zadatka samo formativno, ista rubrika, isti rok i ista ocjena za … |
| GR-116 | 17.7 Krug 7: analitika i poboljšanje zadatka, GR-109 do GR-116 |
| GR-117 | 17.8 Krug 8: nakon predaje, prava i portfelj, GR-117 do GR-124 |
| GR-118 | 118. GR-118 Portfelj člana: odabrani dijelovi, potvrđene uloge i refleksija, bez tuđih peer ocjena i bez … |
| GR-119 | 119. GR-119 Javna verzija rada nakon ocjene, uklonjeni osobni podaci, suglasnost svih autora zapisana. (6) |
| GR-120 | 120. GR-120 Arhiva grupe samo za čitanje do isteka roka čuvanja, zatim brisanje po ugovoru ustanove, s … |
| GR-121 | 121. GR-121 Nastavak rada u sljedećem semestru kao nova verzija vezana uz staru predaju, povijest se ne … |
| GR-122 | 122. GR-122 Preporuka nastavnika vezana uz potvrđene uloge, student bira što šalje poslodavcu. (7) |
| GR-123 | 123. GR-123 Otvoreni obrazovni materijal: grupa bira licencu tek nakon ocjene, uz suglasnost svih i provjeru … |
| GR-124 | 17. Proširenje u krugovima: GR-49 do GR-124 |
| GR-125 | 17.10 Krug 10: način suradničkog pisanja i svijest o radu drugih, GR-125 do GR-132 |
| GR-126 | 126. GR-126 Promjena načina suradnje na checkpointu, s razlogom i novim planom dijelova. Stari trag se ne … |
| GR-127 | 127. GR-127 Gruba svijest o radu drugih: tko radi na kojem dijelu i što je nedavno promijenjeno, bez minuta, … |
| GR-128 | 128. GR-128 Integracijski prolaz: jedan član spaja dijelove u jedan glas i argument, odluke spajanja vidljive … |
| GR-129 | 129. GR-129 Mapa argumenata grupe: tvrdnje, dokazi, prigovori i praznine bez dokaza, vezani uz odlomke. … |
| GR-130 | 130. GR-130 Registar otvorenih pitanja grupe: pitanje, odgovoran član, do kada, odgovor ili odluka da pitanje … |
| GR-131 | 131. GR-131 Dvostruko čitanje prije predaje: svaki dio pročita član koji ga nije pisao, potvrda čitanja i … |
| GR-132 | 17.10 Krug 10: način suradničkog pisanja i svijest o radu drugih, GR-125 do GR-132 |
| GR-133 | 17.11 Krug 11: struke i vrste artefakta izvan seminarskog teksta, GR-133 do GR-144 |
| GR-134 | 134. GR-134 Klinička praksa i vježba sa slučajem: anonimizirani slučaj, radnja i mentor s terena koji je … |
| GR-135 | 135. GR-135 Terenski zapis: bilješka nastala na licu mjesta odvojena od naknadne obrade, gruba lokacija samo … |
| GR-136 | 136. GR-136 Kod kao artefakt: veza na repozitorij, zahtjev za spajanje i pregled koda kao događaji doprinosa, … |
| GR-137 | 137. GR-137 Proračunski model i tablica: pretpostavke odvojene od rezultata, promjena formule ima autora i … |
| GR-138 | 138. GR-138 Studio i dizajn: iteracije skice, modela i crteža kao verzije, kritika na critu vezana uz verziju … |
| GR-139 | 139. GR-139 Prijevod kao grupni rad: izvorni segment, prevoditelj, revizor i terminološka odluka po segmentu, … |
| GR-140 | 140. GR-140 Pravna i poslovna simulacija: uloge stranaka, podnesak i replika kao odvojeni događaji, etička … |
| GR-141 | 141. GR-141 Prezentacija, poster, video i podcast: scenarij, snimanje, montaža i proba kao vrste posla u … |
| GR-142 | 142. GR-142 Dokaz, izvod i tehnički crtež: korak dokaza ima autora, drugi član provjerava korak ili nudi … |
| GR-143 | 143. GR-143 Anketa i intervju: vodič, transkript i kodiranje u paru, neslaganje kodera bilježi se i rješava … |
| GR-144 | 17.11 Krug 11: struke i vrste artefakta izvan seminarskog teksta, GR-133 do GR-144 |
| GR-145 | 17.12 Krug 12: međunarodna, međufakultetska i interdisciplinarna grupa, GR-145 do GR-152 |
| GR-146 | 146. GR-146 Kalendar dviju ustanova u planu grupe: praznici, ispitni rokovi i vremenske zone, rok predaje … |
| GR-147 | 147. GR-147 Jezik suradnje dogovoren u povelji: jezik dokumenta, tko piše sažetak na drugom jeziku, procesne … |
| GR-148 | 148. GR-148 Norme komunikacije u povelji bez stereotipa: oslovljavanje, izravnost prigovora, rok odgovora i … |
| GR-149 | 149. GR-149 Gostujući student na kratkom boravku: ulazak i izlazak usred zadatka, prijenos dijela drugom … |
| GR-150 | 150. GR-150 Potpis struke po dijelu u interdisciplinarnoj grupi: koji član i koja struka stoje iza tvrdnje, … |
| GR-151 | 151. GR-151 Zajednički prostor dviju ustanova: tko je voditelj obrade, gdje su podaci, prijenos izvan EU … |
| GR-152 | 17.12 Krug 12: međunarodna, međufakultetska i interdisciplinarna grupa, GR-145 do GR-152 |
| GR-153 | 17.13 Krug 13: AI kao sudionik, ne autor, GR-153 do GR-160 |
| GR-154 | 154. GR-154 Zabranjene AI uloge u grupi: AI ne dodjeljuje zadatke članovima, ne ocjenjuje doprinos, ne … |
| GR-155 | 155. GR-155 Grupna provjera AI tvrdnje: tvrdnja, izvor koji je grupa sama našla, protuprimjer ako postoji, … |
| GR-156 | 156. GR-156 AI sažetak sastanka samo uz pristanak svih članova, član ispravlja sažetak prije nego postane … |
| GR-157 | 157. GR-157 Simulirani klijent, pacijent ili ispitanik za vježbu, jasno označen kao simulacija u svakom … |
| GR-158 | 158. GR-158 Deklaracija AI alata izvan Ductura po članu: alat i svrha uporabe, bez sadržaja privatnih … |
| GR-159 | 159. GR-159 Matrica AI razine po fazi zadatka: ideja, izvori, nacrt, revizija i prezentacija mogu imati … |
| GR-160 | 17.13 Krug 13: AI kao sudionik, ne autor, GR-153 do GR-160 |
| GR-161 | 17.14 Krug 14: sukob, popravak i psihološka sigurnost, GR-161 do GR-168 |
| GR-162 | 162. GR-162 Posredovanje neutralne osobe u koracima: zapisuje se samo dogovor i rokovi, ne sadržaj razgovora, … |
| GR-163 | 163. GR-163 Popravni plan člana umjesto kazne: konkretan dio, rok, podrška koju grupa ili nastavnik daje i … |
| GR-164 | 164. GR-164 Zaštita od odmazde: promjena uloga, dijelova ili peer ocjena nakon prigovora ili žalbe vidljiva … |
| GR-165 | 165. GR-165 Povjerljivi kanal brige nastavniku, odvojen od peer ocjene: student opisuje problem, nastavnik … |
| GR-166 | 166. GR-166 Prekid suradnje bez utvrđivanja krivnje: grupa se razdvaja, dijelovi i trag se prenose, ocjena do … |
| GR-167 | 167. GR-167 Povratak člana nakon sukoba ili dulje odsutnosti: reintegracijski dogovor, novi plan dijelova, … |
| GR-168 | 17.14 Krug 14: sukob, popravak i psihološka sigurnost, GR-161 do GR-168 |
| GR-169 | 17.15 Krug 15: velike kohorte i opterećenje nastavnika, GR-169 do GR-176 |
| GR-170 | 170. GR-170 Uzorkovanje obrane objavljeno unaprijed: svi se pripremaju, obranu radi nasumičan uzorak i grupe … |
| GR-171 | 171. GR-171 Tim ocjenjivača: asistenti i drugi nastavnici s kalibracijom na istim primjerima, dodjela grupa … |
| GR-172 | 172. GR-172 Predložak povratne informacije mora sadržavati primjer iz rada grupe prije slanja, sustav ne … |
| GR-173 | 173. GR-173 Raspored obrana i prezentacija s pristupačnim terminima i zamjenom termina bez kazne, termin se … |
| GR-174 | 174. GR-174 Provjera potpunosti predaje prije roka: nedostaje li dio, deklaracija ili popis literature prema … |
| GR-175 | 175. GR-175 Mjerenje vremena ocjenjivanja samo zbirno po zadatku, za planiranje opterećenja nastavnika, bez … |
| GR-176 | 17.15 Krug 15: velike kohorte i opterećenje nastavnika, GR-169 do GR-176 |
| GR-177 | 17.16 Krug 16: ishodi učenja, ECTS opterećenje i akreditacija, GR-177 do GR-184 |
| GR-178 | 178. GR-178 Planirano opterećenje po dijelu u satima procjene nastavnika, usporedba ukupnog opterećenja s … |
| GR-179 | 179. GR-179 Dobrovoljni zbirni zapis stvarnog opterećenja nakon predaje, samo agregirano za reviziju ECTS, ne … |
| GR-180 | 180. GR-180 Paket dokaza za akreditaciju: anonimizirani uzorak radova po razini postignuća, rubrika, zapis … |
| GR-181 | 181. GR-181 Zatvaranje petlje vidljivo studentima: što je prošla kohorta pokazala i što je u zadatku … |
| GR-182 | 182. GR-182 Progresija suradnje kroz studij: vođena grupa na početku studija, samostalna grupa i mentoriranje … |
| GR-183 | 183. GR-183 Paket za vanjskog ispitivača: uzorak predaja, kriteriji i zapis moderacije, bez imena peer … |
| GR-184 | 17.16 Krug 16: ishodi učenja, ECTS opterećenje i akreditacija, GR-177 do GR-184 |
| GR-185 | 17.17 Krug 17: učenje suradnje, jigsaw i primjena povratne informacije, GR-185 do GR-192 |
| GR-186 | 186. GR-186 Učenje poučavanjem: član objašnjava dio ostalima, pitanja slušatelja i nerazumijevanja bilježe se … |
| GR-187 | 187. GR-187 Plan primjene povratne informacije: grupa zapisuje što će promijeniti zbog primljene povratne … |
| GR-188 | 188. GR-188 Prijenos povratne informacije u sljedeći zadatak uz pristanak studenta: cilj suradnje koji … |
| GR-189 | 189. GR-189 Metakognitivni checkpoint suradnje: što je grupa naučila o vlastitom radu i što mijenja do … |
| GR-190 | 190. GR-190 Refleksija vezana uz konkretan događaj ili verziju: student bira trenutak iz traga i objašnjava … |
| GR-191 | 191. GR-191 Samoprocjena spremnosti za ulogu prije dodjele dijela, s podrškom i učenjem uloge umjesto … |
| GR-192 | 17.17 Krug 17: učenje suradnje, jigsaw i primjena povratne informacije, GR-185 do GR-192 |
| GR-193 | 17.18 Krug 18: prava, brisanje i životni vijek podataka u grupi, GR-193 do GR-200 |
| GR-194 | 194. GR-194 Osporavanje autorstva događaja: student traži ispravak traga, izvorni zapis ostaje, ispravak se … |
| GR-195 | 195. GR-195 Prijenos vlasništva dokumenta kad član koji je grupu osnovao napusti kolegij ili mu se račun … |
| GR-196 | 196. GR-196 Oporavak grupe nakon slučajnog brisanja ili tehničkog incidenta iz sigurnosne kopije, predana … |
| GR-197 | 197. GR-197 Pristup nakon završetka studija: rok čitanja vlastitog portfelja i izvoz prije zatvaranja računa, … |
| GR-198 | 198. GR-198 Zabrana treniranja AI modela na grupnim radovima bez izričitog pristanka svih autora i ustanove, … |
| GR-199 | 199. GR-199 Dodatna zaštita kad projekt uključuje maloljetne ili ranjive sudionike: suglasnost, ograničen … |
| GR-200 | 17.18 Krug 18: prava, brisanje i životni vijek podataka u grupi, GR-193 do GR-200 |
| Z39 | CRediT taksonomija · 14 uloga doprinosa, standard ANSI/NISO Z39.104-2022, stupanj vodeći, jednaki, … |

### Ideje kojih nema nitko, prilog Master planu 5.0

Izvor: `docs/plan/IDEJE-NITKO-NEMA-2026-12-29.md`.

### Provjera podudarnosti: plan po fazama (ZADATAK)

Izvor: `docs/plan/PLAN-PODUDARNOST.md`.

Poglavlja: Dvije staze; Pregled; Faza 0: temelj (gotovo); Faza 1: hrvatska zbirka (u tijeku); Faza 2: brzina i točnost (u tijeku); Faza 2b: bolji agent; Faza 3: cijela provjera na jednom računalu; Faza 4: regija; Faza 5: prijevodi s engleskog; Faza 6: svjetska znanost; Faza 7: usporedba s Turnitinom; Faza 8: ugradnja u Ducturu (čeka uvjete); Faza 9: stalni rad; Odluke koje čekaju Daniela; Kako se plan održava.

| Oznaka | Redak iz izvora |
| --- | --- |
| D-260 | Ranija analiza i odluke: PROVJERA-PODUDARNOSTI-ISTR i D-260 (DECISIONS.md u Ductusu). |

### Provjera podudarnosti s izvorima: analiza tri dokumenta, provjera tvrdnji i prijedlog …

Izvor: `docs/plan/PROVJERA-PODUDARNOSTI-ISTR.md`.

Poglavlja: 0. Okvir: D-260 je već odlučen; 1. Što već postoji; 2. Sažetak dokumenata; 3. Provjera tvrdnji (12. 12. 2026.); 4. Slabe točke dokumenata; 5. Prijedlog; 6. Otvorene vlasničke odluke; 7. Izvori.

| Oznaka | Redak iz izvora |
| --- | --- |
| A100 | 500.000 dokumenata: 16 jezgri, 128 GB, 2–4 TB NVMe; 10.000 dokumenata bez GPU-a · djelomično · Za doslovni … |
| BM25 | Doslovno: otisci od 5 riječi uz winnowing, obrnuto kazalo, BM25. |
| D-25 | D-25: citiranje i bibliografija iz zajedničkog paketa s Lektom. |
| D-29 | FPZG kao akademski partner: već je pilot (D-29) i ima pravilo citiranja koje Ductura već modelira. |
| D-30 | (c) Radovi u Ducturi · Šifrirani cijeli tekst i otisci, samo unutar iste ustanove (ne dijeli se među … |
| D-32 | D-32: student dobiva sve funkcije pisanja, uključujući citiranje i bibliografiju. |
| D-48 | D-48: postojanje DOI-ja i URL-a, „bez suda o studentu”. |
| D-55 | Što se plaća. Pravno mišljenje o autorskom pravu (O-3 i D-55, potrebno ionako). |
| D-260 | 0. Okvir: D-260 je već odlučen |
| ED-13 | Usporedba s odgovorima pomoćnika (ED-13) · SRV server/domain/ai-match, … |
| F1 | Mjerenje po PAN/CLEF 2014 · potvrđeno · PAN 2014 ima dva zadatka, dohvat izvora i poravnanje teksta. Mjere su … |
| FP16 | 50 odlomaka s vektorom po dokumentu, 1024 dimenzije, 2 B po dimenziji (FP16). |
| FP32 | Prijavljena „nedosljednost 5 M prema 25 M” nije greška, jer se odnosi na dva različita scenarija. 128 GB … |
| L4 | 500.000 dokumenata: 16 jezgri, 128 GB, 2–4 TB NVMe; 10.000 dokumenata bez GPU-a · djelomično · Za doslovni … |
| M3 | Parafraza: BGE-M3 vektori. |
| O-1 | O-1 · Je li provjera citata (A) dio D-260 (val 2) ili zasebna funkcija koja može ranije? · Ne treba vanjske … |
| O-2 | O-2 · Smije li semantički sloj (BGE-M3) za parafraze i prijevod? · D-260 t. 4: semantička usporedba AI … |
| O-3 | O-3 · Pohrana po vrsti izvora: samo otisci svugdje, ili cijeli tekst za otvorene repozitorije? · D-260 t. 5 … |
| O-4 | O-4 · Mehanizam kao zasebni servis i repo (B), s vlastitim proračunom? · Odvaja teški pogon od vlaka. … |
| O-5 | O-5 · Pozicioniranje uz Srčevu nacionalnu licenciju: prvo privatna učilišta i hrvatski citati, ili čekati … |
| O-6 | O-6 · Prva faza od 7.000 €: kad i uz koje dvije ustanove? · Poslovna odluka. |

### Razumijevanje rada bez slanja AI-ju: uloge rečenica i pitanja za obranu

Izvor: `docs/plan/RAZUMIJEVANJE-RADA-ML.md`.

Poglavlja: 1. Što vlasnik traži; 2. Što već postoji (stanje 18. 12. 2026.); 3. Granice koje se ne mijenjaju bez nove odluke; 4. Predložena arhitektura; 5. Faze; 6. Odluke (18. 12. 2026., vlasnik prepustio Studentskoj).

| Oznaka | Redak iz izvora |
| --- | --- |
| A-04 | 6. Pravilo 5: ako student smije vidjeti pripremu za obranu (A-04), vidi isto što i mentor, iz iste funkcije. |
| C2 | Ne mijenja se: C-38 i D-260 ostaju na snazi. Učenje na samim radovima i dalje je RAZ-8 i traži pravnu osnovu … |
| C-23 | RAZ-4-ULOGE-SRV · SRV · Ruta work.sentence-roles.get (samo uz odnos mentor–rad, C-23), ugovor, bez upisa u … |
| C-38 | 4. C-38 / D-260: modeli se ne uče na studentskim radovima. Do pilota vrijede samo javni tekstovi s dopuštenom … |
| D-53 | 2. PRODUCT §5 pravilo 13: „Nema AI analize procesa pisanja” (AI Act, Prilog III). Model ne smije čitati … |
| D-55 | 5. D-256: izlaz ne ulazi u ocjenu, rubriku ni nastavnikov sažetak. Inače bi to bio Prilog III točka 3 (visok … |
| D-151 | 5. D-256: izlaz ne ulazi u ocjenu, rubriku ni nastavnikov sažetak. Inače bi to bio Prilog III točka 3 (visok … |
| D-256 | 5. D-256: izlaz ne ulazi u ocjenu, rubriku ni nastavnikov sažetak. Inače bi to bio Prilog III točka 3 (visok … |
| D-260 | 4. C-38 / D-260: modeli se ne uče na studentskim radovima. Do pilota vrijede samo javni tekstovi s dopuštenom … |
| F1 | Učenje: izvan aplikacije, skriptom, na javnom korpusu. Oznake daje čovjek na uzorku od oko 3.000–5.000 … |
| RAZ-0 | RAZ-0-ODLUKA · Ductus docs · Vlasnikova odluka o §6, upis D-xxx; pravno mišljenje o Prilogu III ako izlaz … |
| RAZ-1 | RAZ-1-KORPUS · .github / alati · Popis javnih izvora s licencom, alat za označavanje, upute za oznake, 3–5 … |
| RAZ-2 | RAZ-2-RECENICE-SRV · SRV · Dijeljenje na rečenice s rasponima, hrvatski stemmer, testovi na izmišljenim … |
| RAZ-3 | RAZ-3-MODEL · SRV (skripte) · Učenje CRF-a ili logističke regresije na slabim oznakama, izvještaj kappa i F1 … |
| RAZ-4 | RAZ-4-ULOGE-SRV · SRV · Ruta work.sentence-roles.get (samo uz odnos mentor–rad, C-23), ugovor, bez upisa u … |
| RAZ-5 | RAZ-5-PITANJA-SRV · SRV · Predlošci i ključni izrazi, ruta prijedloga, spajanje s mjestima iz D-53, … |
| RAZ-6 | RAZ-6-PITANJA-WEB · WEB · Prijedlozi u nastavnikovom pregledu predanog rada; izgled radi Design Studio · RAZ-5 |
| RAZ-7 | RAZ-7-MJERENJE · Lab · Mjerenje na probnim radovima uz privolu (bez učenja na njima), procjena korisnosti s … |
| RAZ-8 | RAZ-8-UCENJE-PILOT · SRV, Lab · Učenje na stvarnim radovima pilota; drži se do pravne osnove i Danielova … |
| RAZ-9 | RAZ-9-UCENJE-ODLUKE · SRV, WEB · Učenje iz prihvaćenih i odbijenih prijedloga i upozorenja, bez teksta rada … |

### AI za crteže u Studiju

Izvor: `docs/plan/STUDIO-AI-CRTEZI.md`.

Poglavlja: Kako radi; Što prvo; Što nastavnik vidi; Tko odlučuje; Pisanje; Što nije u prvoj verziji; Odluke vlasnika (22. 12. 2026.).

| Oznaka | Redak iz izvora |
| --- | --- |
| V12 | Vezano: STUDIO-PLAN.md, STUDIO-V12-CONNECT.md (paket 8), Ductus docs/PRODUCT.md §5 i §8. |

### Što studio treba za društvene, humanističke, biomedicinske i umjetničke fakultete

Izvor: `docs/plan/STUDIO-FAKULTETI-OSTALI.md`.

Poglavlja: Kako čitati; Što studiji danas stvarno mogu; 1. Tablica po fakultetima; 2. Deset najboljih dopuna; 3. Što ne pokušavati i što ponuditi umjesto toga; Što nije potvrđeno.

| Oznaka | Redak iz izvora |
| --- | --- |
| A3 | Grafički dizajn (visualarts10.js) · Pet jednostavnih oblika i tekst do 120 znakova, stranice A3 i A4, mreža, … |
| A4 | Grafički dizajn (visualarts10.js) · Pet jednostavnih oblika i tekst do 120 znakova, stranice A3 i A4, mreža, … |
| BIL307 | Kemoinformatika, Rijeka · ChemSketch, DataWarrior, PyMOL, Avogadro [S] · Nacrtaj molekulu, pregledaj protein … |
| C4 | Ekonomija i stručni studiji, Split · Excel: funkcije, grafikoni, pivot tablice [P]; skripta iz dvojnog … |
| C5 | Ekonomija i stručni studiji, Split · Excel: funkcije, grafikoni, pivot tablice [P]; skripta iz dvojnog … |
| E2 | Fonetika, Zagreb · Praat: F0, trajanje, PSOLA; IPA transkripcija [P] · Izmjeri formante, transkribiraj … |
| F0 | Fonetika, Zagreb · Praat: F0, trajanje, PSOLA; IPA transkripcija [P] · Izmjeri formante, transkribiraj … |
| KBF226 | Teologija, Zagreb i Split · Egzegetske metode na biblijskim tekstovima [P]; grčki, gramatička analiza [P] · … |

### Tehnički i prirodoslovni fakulteti: programi u nastavi i što Studiju nedostaje

Izvor: `docs/plan/STUDIO-FAKULTETI-TEHNIKA.md`.

Poglavlja: 0. Što Studio danas stvarno može (pročitano iz koda); 1. Tablica po fakultetima; 2. Deset najboljih dodataka; 3. Što ne pokušavati i što ponuditi umjesto toga; 4. Granice ovog istraživanja.

| Oznaka | Redak iz izvora |
| --- | --- |
| A4 | Modni dizajn (fields10.js) · 4 mjere kroja, krojni arak SVG u mm, ispis na A4 · gradiranje veličina, vlastiti … |
| C5 | Sveučilište Sjever, geodezija · Kolegiji GIS i WEB GIS [P]: brošura str. 14 i 16. [N] program · isto · ne · … |
| HTRS96 | Zadaci: učitati slojeve, izrezati, okružiti pojasom, razvrstati i ispisati tematsku kartu (Zadar, GIS I); … |
| RP2 | PMF Kemija · [P] Excel i Word: Računalni praktikum 1 str. 77. [T] ChemSketch: praktikum 2 · strukturna … |
| SKS002 | Stručni studiji Split · [P] AutoCAD: Tehničko crtanje i CAD Inventor: CAD II · nacrt jednostavnog dijela · … |
| SKS018 | Stručni studiji Split · [P] AutoCAD: Tehničko crtanje i CAD Inventor: CAD II · nacrt jednostavnog dijela · … |
| T7D | Ostaje nemoguće: službene podloge bez mreže (WMS i pločice traže poslužitelj), veliki LiDAR oblaci i obrada … |

### Ductura Studio: ocjena i plan

Izvor: `docs/plan/STUDIO-PLAN.md`.

Poglavlja: Je li dosad napravljeno dobro; Greške nađene 21. 12. 2026.; Povezani uređaji; Plan po fazama; Studiji po fakultetima; Nove ideje (PRIJEDLOG); Odluke vlasnika.

| Oznaka | Redak iz izvora |
| --- | --- |
| V12 | Kôd: ductura/studio. Zadatak i odluke o paketima: STUDIO-V12-CONNECT.md. U sukobu vrijede odluke ondje. |

### Studio (60 radnji): kako ga ugraditi u aplikaciju bez prepisivanja (19. 12. 2026.)

Izvor: `docs/plan/STUDIO-UGRADNJA.md`.

Poglavlja: 1. Što već postoji; 2. Načelo ugradnje; 3. Gdje se Studio nalazi; 4. Kako izgleda; 5. Što je osjetljivo (kritično); 6. Redoslijed (malo koda); 7. Što je na ductura/.github.

| Oznaka | Redak iz izvora |
| --- | --- |
| S1 | S1 · Izdvojiti „StudioProzor” iz StudioWorkspace; nastavničke poveznice „↗” otvaraju prozor umjesto nove … |
| S2 | S2 · Ulazi kod nastavnika: priprema razgovora, konzultacije, recenzija, upute · Nastavnička (logika) + Design … |
| S3 | S3 · Studentski ulaz u editoru (gumb i izbornik odabira), uz most samo za čitanje · Lab-editor · srednji |
| S4 | S4 · Prijenos teksta iz Studija u rad uz zapis u evidenciji · Lab-editor + LAB-SIGURNOST, neovisni pregled · … |
| S5 | S5 · Ulazi u Predaji, Razgovoru o radu, Tijeku rada i Mojim radovima · Studentska (logika) + Design Studio · … |
| S6 | S6 · Tema svijetla/tamna kroz most · Design Studio · mali |
| S7 | S7 · Sinkronizacija bilješki na poslužitelj · Poslužitelj · kasnije |

### Ductura Studio V12 · Connect

Izvor: `docs/plan/STUDIO-V12-CONNECT.md`.

Poglavlja: 1. Odluka vlasnika; 2. Arhitektura; 3. Pravila za sve pakete; 4. Paket 0 · Temelj Studija kao samostalne aplikacije; 5. Paketi po dijelovima; 6. Skice; 7. Redoslijed spajanja; 8. Što V12 ne obećava; 9. Definicija gotovog za V12; 10. Vlasnička radnja izvan V12.

| Oznaka | Redak iz izvora |
| --- | --- |
| V7 | Polazište: Ductura-Studio-v11.html, radna skica ductura-radne-skice.totalcoyote65.chatgpt.site, dokument … |
| V11 | 4. Spajanje jedan po jedan, redoslijedom iz točke 7. Nakon svakog spajanja prolazi cijeli regresijski skup … |
| V12 | V12 obuhvaća svih šest nadogradnji i razvija se paralelno i lokalno. Sve postojeće funkcije Studija 11 ostaju … |

### Velike ideje: Lekta i Ductura (V1 do V50)

Izvor: `docs/plan/VELIKE-IDEJE.md`.

Poglavlja: A. Standard i tvrtka; B. Distribucija i nova tržišta; C. Fakulteti: zašto plaćaju; D. Studenti: zašto ostaju; Preporuka.

| Oznaka | Redak iz izvora |
| --- | --- |
| A1 | V27 · Sumnjivi izvori · Upozorenje na grabežljive časopise i povučene članke prije nego uđu u literaturu. · … |
| A2 | V27 · Sumnjivi izvori · Upozorenje na grabežljive časopise i povučene članke prije nego uđu u literaturu. · … |
| A3 | V7 · Paket za akreditaciju · Anonimni zbirni dokazi o kvaliteti radova za agenciju za kvalitetu (AZVO i … |
| A4 | V5 · Svaki citat dokazan · Doslovni navod vezan uz snimku stranice PDF-a s otiskom; jamstvo "nula izmišljenih … |
| D0 | V36 · Dosje za povjerenstvo · Jedna stranica za članove povjerenstva: sažetak, presude hipoteza, stanje Lekte … |
| D10 | V6 · Rad ne umire na polici · Nakon obrane: repozitorij s metapodacima, nacrt članka, engleski sažetak, … |
| E1 | V9 · Putovnica pisanja od srednje škole · Isti editor za maturalni rad (maturiraj.hr). Tko uđe sa 17, ostaje … |
| E8 | V9 · Putovnica pisanja od srednje škole · Isti editor za maturalni rad (maturiraj.hr). Tko uđe sa 17, ostaje … |
| L3 | V2 · Pravila fakulteta kao otvoreni standard · Lektini profili kao javni registar koji čitaju svi alati … |
| N1 | V4 · Rad koji se sam provjerava · Klik na brojku pokazuje podatke i izračun. · N1, N5 |
| N5 | V4 · Rad koji se sam provjerava · Klik na brojku pokazuje podatke i izračun. · N1, N5 |
| N8 | V36 · Dosje za povjerenstvo · Jedna stranica za članove povjerenstva: sažetak, presude hipoteza, stanje Lekte … |
| V1 | V1 · Potvrda autorstva uz diplomu · Zapis nastanka rada kao provjerljiva digitalna vjerodajnica (EU digitalne … |
| V2 | V2 · Pravila fakulteta kao otvoreni standard · Lektini profili kao javni registar koji čitaju svi alati … |
| V3 | V3 · Obrana u 10 minuta · Osobna usmena pitanja iz procesa pisanja (lijepljeno, najviše prepravljano, jedva … |
| V4 | V4 · Rad koji se sam provjerava · Klik na brojku pokazuje podatke i izračun. · N1, N5 |
| V5 | V5 · Svaki citat dokazan · Doslovni navod vezan uz snimku stranice PDF-a s otiskom; jamstvo "nula izmišljenih … |
| V6 | V6 · Rad ne umire na polici · Nakon obrane: repozitorij s metapodacima, nacrt članka, engleski sažetak, … |
| V7 | V7 · Paket za akreditaciju · Anonimni zbirni dokazi o kvaliteti radova za agenciju za kvalitetu (AZVO i … |
| V8 | V8 · Karta znanja države · Iz anonimne literature svih radova: što se citira, što se ponavlja, o čemu nitko … |
| V9 | V9 · Putovnica pisanja od srednje škole · Isti editor za maturalni rad (maturiraj.hr). Tko uđe sa 17, ostaje … |
| V10 | V10 · Dvojezični rad uvijek usklađen · Hrvatski i engleski odlomak po odlomak, zastarjeli odlomak označen. · … |
| V11 | V11 · Ductura u Merlinu i Moodleu (LTI 1.3) · Nastavnik zada rad u Merlinu, student ga otvori u Ducturi, … |
| V12 | V12 · Teme iz gospodarstva · Tvrtke objavljuju stvarna istraživačka pitanja, student bira temu, tvrtka prati … |
| V13 | V13 · Plaćanje po obranjenom radu · Fakultet plaća po uspješno obranjenom radu, ne licencu unaprijed. Za … |
| V14 | V14 · Otvoreni podaci iz radova · Podaci rada uz pristanak u repozitorij s DOI-jem, po pravilima FAIR. … |
| V15 | V15 · Pristupačni rad automatski · EPUB, zvučna inačica, sažetak lakim jezikom, provjereni opisi slika. … |
| V16 | V16 · Cjeloviti tekst iz knjižnice · Članak se otvara kroz pretplate fakultetske knjižnice. Veće korištenje … |
| V17 | V17 · Pametniji raspored mentora · Prijedlog mentora po temi i prikaz opterećenja mentora za upravu. · samo … |
| V18 | V18 · AI koji zna samo tvoje izvore · Odgovara isključivo iz studentovih PDF-ova, s brojem stranice. Ne piše … |
| V19 | V19 · Simulirano povjerenstvo · Metodolog, stručnjak za temu i strogi recenzent napadaju rad po rubrici … |
| V20 | V20 · Replikacijski lanac · Radovi s podacima postaju zadaci za iduću generaciju: ponovi analizu. · alat za … |
| V21 | V21 · Citiranost studentskih radova · Kad budući rad citira tvoj diplomski, vidi se u profilu. Uz V1 … |
| V22 | V22 · Izlaz iz blokade · Kad student danima stoji, editor predloži najmanji sljedeći korak iz strukture rada … |
| V23 | V23 · Lokalna transkripcija intervjua · Snimka intervjua postaje tekst na uređaju i ide ravno u kvalitativno … |
| V24 | V24 · Zajedničko pisanje u tišini · Online sesije od 50 minuta sa studentima istog fakulteta, svatko piše … |
| V25 | V25 · Hrvatsko strukovno nazivlje · Uz engleski pojam editor predloži hrvatski iz Strune (IHJJ) i pazi da se … |
| V26 | V26 · Jezični savjetnik · Hrvatske jezične dvojbe i anglizmi s objašnjenjem, ne samo pravopis. · Lekta … |
| V27 | V27 · Sumnjivi izvori · Upozorenje na grabežljive časopise i povučene članke prije nego uđu u literaturu. · … |
| V28 | V28 · Konzultacije uz odlomak · Dogovor konzultacija iz editora, mentor odmah vidi odlomak o kojem se radi. · … |
| V29 | V29 · Portfelj i vlastiti raniji radovi · Seminari kroz studij na jednom mjestu, uz upozorenje na preklapanje … |
| V30 | V30 · Prijava teme i plan rada · Obrazac prijave teme i plana i programa rada po predlošku fakulteta. · … |
| V31 | V31 · Etičko povjerenstvo i ispitanici · Zahtjev etičkom povjerenstvu, informirani pristanak i obavijest … |
| V32 | V32 · Word u oba smjera · Mentor radi u Wordu s praćenjem promjena, Ductura vraća njegove izmjene i komentare … |
| V33 | V33 · Ogledni radovi po metodi · Knjižnica dobrih radova fakulteta po metodi ("kako su drugi radili anketu"), … |
| V34 | V34 · Ujednačeno ocjenjivanje · Anonimna raspodjela ocjena prema rubrici po fakultetu, da mentori vide … |
| V35 | V35 · Pravilnik koji uči · Fakultet vidi koja pravila studenti najčešće krše i prepravi nejasna. Lektini … |
| V36 | V36 · Dosje za povjerenstvo · Jedna stranica za članove povjerenstva: sažetak, presude hipoteza, stanje Lekte … |
| V37 | V37 · Digitalni potpis izjava · Izjava o izvornosti i suglasnost mentora potpisane digitalno (npr. … |
| V38 | V38 · Zajednički studiji · Pravila dvaju sveučilišta odjednom za zajednički rad (Erasmus, joint degree). … |
| V39 | V39 · Doktorski studij · Doktorat kroz članke (kumulativna disertacija), više mentora, rokovi doktorske … |
| V40 | V40 · Nastavnici pišu svoje radove u Ducturi · Isti editor za članke profesora. Kad profesor koristi alat, … |
| V41 | V41 · Pravila iz PDF pravilnika automatski · Fakultet učita pravilnik, AI izvuče nacrt pravila s brojem … |
| V42 | V42 · Paket za novu zemlju · Nova država = paket: pravopis, tipografija, citatni stilovi, agencija za … |
| V43 | V43 · Pravo i javna uprava · Isti motor za odvjetničke podneske (NN, članci zakona) i dokumente javne uprave … |
| V44 | V44 · Znanstveni časopisi · "Upute autorima" časopisa kao Lekta pravila; Hrčak okuplja stotine hrvatskih … |
| V45 | V45 · Mentor glasom s mobitela · Mentor snimi kratku poruku uz odlomak, student je čuje ili pročita kao … |
| V46 | V46 · Oznaka "provjerena pravila" · Fakultet čija su pravila strojno provjerena dobiva javnu oznaku. … |
| V47 | V47 · Podaci za istraživanje učenja · Anonimni podaci o procesu pisanja, uz pristanak, za istraživače … |
| V48 | V48 · Godišnje "Stanje akademskog pisanja u Hrvatskoj" · Javni izvještaj iz zbirnih podataka. Mediji, … |
| V49 | V49 · Diplomski u 90 dana · Vođeni program s fazama, rokovima i grupom studenata iste godine. Prodaje se i … |
| V50 | V50 · Suvereni smještaj podataka · Podaci na nacionalnoj infrastrukturi (npr. Srce) ili u državi kupca. Javna … |

### Ductura Copilot, arhitektura za svaki fakultet na svijetu

Izvor: `docs/plan/copilot-faze/ARHITEKTURA-SVIJET.md`.

Poglavlja: Slojevi; Što se mijenja po zemlji; Kako se replicira; Pravila arhitekture od sada.

### Ductura Copilot, Faza 1: detaljan plan izvedbe

Izvor: `docs/plan/copilot-faze/FAZA-1-PLAN.md`.

Poglavlja: 1. Cilj Faze 1; 2. Što već postoji u PR-u 330; 3. Ulaz i izlaz faze; 4. Ovisnosti; 5. Zadaci redom; 6. Redoslijed PR-ova; 7. Rizici i zamke; 8. Što se ne smije tvrditi nakon Faze 1; 9. Odluke koje čekaju Daniela; 10. Završna provjera cijele faze; Dodatak 2026-12-28, vrsta rada kao dimenzija; Dodatak 2026-12-28, sve vrste radova i sve discipline; Dodatak 2026-12-28, zadaci iz audita rupa, dio B.

| Oznaka | Redak iz izvora |
| --- | --- |
| COP-1 | Daljnji valovi polja dodaju se redom po broju fakulteta i profila u Lekta paketima. Redoslijed valova nije … |
| FAZE-1 | Gdje: izvještaj u opisu završnog PR-a ili u copilot-v1/PROVJERA-FAZE-1.md, odluka u PR-u. Popravci idu u … |
| L3 | 3. Pravila verzija: semver paketa, kada raste glavna, sporedna i zakrpna verzija, što znači promjena pravila … |
| R-01 | COP-1.13 Vrste radova izvan četiri (R-01) |
| R-06 | COP-1.14 Engleski radovi na hrvatskim fakultetima (R-06) |
| R-22 | COP-1.15 Sukob pravila fakulteta i Copilota, redoslijed prednosti (R-22) |
| R-31 | COP-1.16 Održavanje mape 135 prefiksa (R-31) |

### Ductura Copilot, Faza 2: čista deterministička jezgra, MVP engine

Izvor: `docs/plan/copilot-faze/FAZA-2-PLAN.md`.

Poglavlja: 1. Cilj Faze 2; 2. Ulaz i izlaz; 3. Ovisnost o Fazi 1; 4. Gdje se gradi; 5. Zadaci redom; 6. Redoslijed PR-ova; 7. Performanse i granice; 8. Rizici; 9. Odluke za Daniela; 10. Završna provjera faze; Dodatak 2026-12-28, vrsta rada u jezgri; Dodatak 2026-12-28, zadaci iz audita rupa, dio B.

| Oznaka | Redak iz izvora |
| --- | --- |
| COP-2 | testovi uz svaku datoteku, po konvenciji repozitorija, za provjeru pri COP-2.1 |
| R-10 | COP-2.14 Miješani jezik i citati na stranom jeziku (R-10) |
| R-14 | COP-2.15 Performanse na jeftinom mobitelu i budžet veličine paketa (R-14) |
| R-23 | COP-2.16 Rad bez poglavlja i vrlo kratak rad (R-23) |
| R-24 | COP-2.17 Više metodologija u jednom radu (R-24) |
| R-32 | COP-2.18 Testni radovi, pravi uzorci (R-32) |

### Ductura Copilot, Faza 3: pocetna verzionirana baza pravila v1

Izvor: `docs/plan/copilot-faze/FAZA-3-PLAN.md`.

Poglavlja: 1. Cilj Faze 3; 2. Tvrda nacela za svako pravilo; 3. Ulaz i izlaz; 4. Ovisnosti; 5. Kako se pise jedno pravilo, korak po korak; 6. Zadaci redom; 7. Zbroj zadataka; 8. Kako se provjerava kvaliteta pravila; 9. Valovi dodavanja ostalih polja; 10. Redoslijed PR-ova; 11. Rizici; 12. Odluke za Daniela; 13. Zavrsna provjera Faze 3; Dodatak 2026-12-28, pravila po vrsti rada; Dodatak 2026-12-28, zadaci iz audita rupa, dio B.

| Oznaka | Redak iz izvora |
| --- | --- |
| COP-3 | COP-3.1 · infrastruktura · 0 |
| R-02 | COP-3.24 Sva polja NN 3/2024 izvan 6 pilot-polja, valovi s vlasnikom i budžetom (R-02) |
| R-03 | COP-3.25 Tko piše i održava pravila, model autorstva (R-03) |
| R-09 | COP-3.26 Jezici osim hrvatskog i engleskog (R-09) |
| R-16 | COP-3.27 Verzije i migracije pravila, preimenovanje ruleId (R-16) |
| R-18 | COP-3.28 Lažni alarmi po polju, prag po paketu (R-18) |
| R-21 | COP-3.29 Natjecanje s AI alatima, usporedba za prodaju (R-21) |
| R-25 | COP-3.30 Umjetničko područje bez teksta (R-25) |
| R-26 | COP-3.31 Doktorski rad i izvorni znanstveni doprinos (R-26) |

### Ductura Copilot, Faza 4: integracija u editor (desktop i mobitel)

Izvor: `docs/plan/copilot-faze/FAZA-4-PLAN.md`.

Poglavlja: 1. Cilj; 2. Ulaz i izlaz; 3. Ovisnosti i redoslijed unutar faze; 4. Zadaci; 5. Redoslijed PR-ova; 6. Rizici; 7. Odluke za Daniela; 8. Završna provjera faze; Dodatak 2026-12-28, mentor i sinkronizacija odabira; Dodatak 2026-12-28, zadaci iz audita rupa, dio B.

| Oznaka | Redak iz izvora |
| --- | --- |
| COP-4 | 1. COP-4.1 adapter, jer hook bez ulaza nema što slati motoru. |
| E2E | Testovi: jedinice, DOM, E2E na 1440 px i 390 px, tipkovnica i čitač zaslona. |
| R-04 | COP-4.8 Pravna odgovornost za savjet, ograda u kartici i uvjetima (R-04) |
| R-05 | COP-4.9 Testiranje s pravim studentima (R-05) |
| R-08 | COP-4.10 Što ako student ignorira sve, gašenje po radu (R-08) |
| R-11 | COP-4.11 Grupni rad (R-11) |
| R-12 | COP-4.12 Pristupačnost izvan osnova (R-12) |
| R-13 | COP-4.13 Offline i slaba mreža, pad workera ili IndexedDB (R-13) |
| R-19 | COP-4.14 GDPR i DPIA za lokalnu pohranu (R-19) |
| R-28 | COP-4.15 Izvoz i ispis smjernica (R-28) |
| R-29 | COP-4.16 Tamna tema i veličina slova (R-29) |

### Ductura Copilot, Faza 5: konfiguracija ustanove na poslužitelju

Izvor: `docs/plan/copilot-faze/FAZA-5-PLAN.md`.

Poglavlja: 1. Cilj Faze 5; 2. Ulaz i izlaz; 3. Ovisnosti i redoslijed prema drugim fazama; 4. Načela koja vrijede za svaki zadatak; 5. Predložene putanje; 6. Zadaci redom; 7. Sigurnost potpisa i hasha, sažetak; 8. Ovlasti i tko smije mijenjati; 9. Redoslijed PR-ova; 10. Rizici; 11. Odluke za Daniela; 12. Završna provjera Faze 5; Dodatak 2026-12-28, sinkronizacija odabira i oznaka za mentora; Dodatak 2026-12-28, zadaci iz audita rupa, dio B.

| Oznaka | Redak iz izvora |
| --- | --- |
| COP-5 | COP-5.1 Provjera postojećeg stanja i zaključavanje ugovora |
| R-07 | COP-5.13 Cijena i prodajna vrijednost fakultetu, Danielova odluka (R-07) |
| R-15 | COP-5.14 Sigurnost paketa izvan potpisa, opoziv i granice regexa (R-15) |
| R-17 | COP-5.15 Mjerenje kvalitete u produkciji (R-17) |
| R-20 | COP-5.16 AAI i ISVU veza, podaci zadatka ispred klasifikacije (R-20) |
| R-27 | COP-5.17 Plagijat i AI detekcija, zapisana granica (R-27) |
| R-30 | COP-5.18 Statistika za fakultet bez osobe (R-30) |
| RAZ-9 | 3. Opcionalno zbirno bilježenje prihvaćenih i odbijenih ruleId vrijednosti, bez teksta rada, bez naslova, bez … |

### Ductura Copilot, nove ideje 2026-12-28

Izvor: `docs/plan/copilot-faze/NOVE-IDEJE.md`.

Poglavlja: 1. Upute kolegija kao paket pravila; 2. Mod kratkih radova: esej, osvrt, podnesak, seminar; 3. Specijalistički i stručni rad kao vrsta; 4. Priprema obrane iz vlastitog rada; 5. Kontrola citata i literature u oba smjera; 6. Starost i vrsta izvora; 7. Brojevi u tekstu protiv tablica; 8. Etika istraživanja i privola; 9. Plan pisanja unatrag od roka; 10. Glosar i dosljednost pojmova; 11. Engleski sažetak i ključne riječi; 12. Pristupačnost dokumenta; 13. Slike, tablice i autorska prava; 14. Odgovor na mentorske komentare; 15. Izjava o korištenju AI-ja po pravilima kolegija; 16. Usporedba s oglednim radom fakulteta; 17. Statističko izvještavanje po području; 18. Jedinice, norme i oznake u tehnici; 19. Pravni podnesak i poslovni dokument; 20. Grupni rad bez ocjenjivanja doprinosa; 21. Provjera prije predaje u jednom prolazu; 22. Paket fakulteta koji radi offline; 23. Pravilo s citatom izvora; 24. Napredak kroz verzije bez nadzora.

### Ductura Copilot, audit rupa u planovima Faza 1 do 5

Izvor: `docs/plan/copilot-faze/RUPE-AUDIT.md`.

Poglavlja: Sažetak; Visoka važnost; Srednja važnost; Niska važnost; Broj rupa po važnosti; Redoslijed zatvaranja.

| Oznaka | Redak iz izvora |
| --- | --- |
| COP-1 | Prijedlog: COP-1.13, Faza 1, popis vrsta radova iz Lekta paketa i pravilnika fakulteta, WorkTypeId proširiti … |
| COP-2 | Prijedlog: COP-2.14, Faza 2, prag udjela citata i isključenje iz bodovanja. |
| COP-3 | Prijedlog: COP-3.24, Faza 3, tablica svih polja NN 3/2024 s brojem fakulteta iz mape 135 prefiksa, … |
| COP-4 | Prijedlog: COP-4.8, Faza 4, tekst ograde u kartici i u uvjetima, pravna provjera prije pilota. |
| COP-5 | Prijedlog: COP-5.13, Faza 5, odluka o pakiranju i cijeni prije poslužiteljske konfiguracije, jer … |
| E2E | Gdje fali: Faza 2 ima 30 izmišljenih radova, Faza 4 E2E testove. Nema testa s pravim studentima, ni broja, ni … |
| R-01 | R-01 Vrste radova izvan četiri |
| R-02 | R-02 Sva polja NN 3/2024 izvan 6 pilot-polja |
| R-03 | R-03 Tko piše i održava pravila |
| R-04 | R-04 Pravna odgovornost za savjet |
| R-05 | R-05 Testiranje s pravim studentima |
| R-06 | R-06 Engleski radovi na hrvatskim fakultetima |
| R-07 | R-07 Cijena i prodajna vrijednost fakultetu |
| R-08 | R-08 Što ako student ignorira sve |
| R-09 | R-09 Jezici osim hrvatskog i engleskog |
| R-10 | R-10 Miješani jezik i citati na stranom jeziku |
| R-11 | R-11 Grupni rad |
| R-12 | R-12 Pristupačnost izvan osnova |
| R-13 | R-13 Offline i slaba mreža |
| R-14 | R-14 Performanse na jeftinom mobitelu |
| R-15 | R-15 Sigurnost paketa izvan potpisa |
| R-16 | R-16 Verzije i migracije pravila |
| R-17 | R-17 Mjerenje kvalitete u produkciji |
| R-18 | R-18 Lažni alarmi po polju |
| R-19 | R-19 GDPR i DPIA za lokalnu pohranu |
| R-20 | R-20 AAI i ISVU veza |
| R-21 | R-21 Natjecanje s AI alatima |
| R-22 | R-22 Sukob pravila fakulteta i Copilota |
| R-23 | R-23 Rad bez poglavlja i vrlo kratak rad |
| R-24 | R-24 Više metodologija u jednom radu |
| R-25 | R-25 Umjetničko područje bez teksta |
| R-26 | R-26 Doktorski rad i izvorni znanstveni doprinos |
| R-27 | R-27 Plagijat i AI detekcija, granica |
| R-28 | R-28 Izvoz i ispis smjernica |
| R-29 | R-29 Tamna tema i veličina slova |
| R-30 | R-30 Statistika za fakultet bez osobe |
| R-31 | R-31 Održavanje mape 135 prefiksa |
| R-32 | R-32 Testni radovi, pravi uzorci |
| RAZ-9 | Gdje fali: Faza 3 mjeri na testnom skupu, u produkciji samo opcionalni RAZ-9 brojači. |

### Ductura Copilot, usporedba s alatima na internetu i GitHubu

Izvor: `docs/plan/copilot-faze/USPOREDBA-INTERNET.md`.

Poglavlja: 1. Kratki zakljucak; 2. Alati jedan po jedan; 3. Rupe kod nas prema njima; 4. Sto ne smijemo preuzeti; 5. Prijedlog redoslijeda.

### Ductura Copilot, vrste studentskih i akademskih radova u Hrvatskoj

Izvor: `docs/plan/copilot-faze/VRSTE-RADOVA-HR.md`.

Poglavlja: 1. Kratki radovi na kolegiju; 2. Radovi koji završavaju studij; 3. Znanstveni i stručni radovi za objavu; 4. Praktični i projektni radovi; 5. Prikazni i umjetnički radovi; 6. Predložena WorkTypeId taksonomija u 2 razine; 7. Izvori.

| Oznaka | Redak iz izvora |
| --- | --- |
| A0 | Duljina: jedan list, najčešće A0, nekoliko stotina riječi ukupno. |
| ZR-1 | Veleučilište u Virovitici, Upute za pripremu i pisanje završnog rada: (adresa) |

### Provjera Faze 1, 2026-12-28

Izvor: `docs/plan/copilot-v1/PROVJERA-FAZE-1.md`.

### Ductura Copilot v1 — ugovor Faze 1 (3688)

Izvor: `docs/plan/copilot-v1/README.md`.

Poglavlja: Zašto 2-razinska taksonomija (umjesto samo „6 disciplina”)?; Napomena o oznakama NN 3/2024; Faza 1 dovrsena 2026-12-28.

| Oznaka | Redak iz izvora |
| --- | --- |
| FAZE-1 | Sidro: anchor.md. Odluke: ODLUKE.md. Provjera faze: PROVJERA-FAZE-1.md. |

### Ductura Copilot, zatvaranje propusta, dio A

Izvor: `docs/plan/copilot-v1/ZATVARANJE-A.md`.

Poglavlja: 1. Jedna taksonomija vrsta radova; 2. NN 3/2024 provjereno u službenom tekstu; 3. Nejasni Lekta prefiksi, zatvoreno 2026-12-29; 4. Validator, puna provjera sheme; 5. ISCED-F, languageId, svjetska arhitektura; Što ostaje.

| Oznaka | Redak iz izvora |
| --- | --- |
| R-01 | 5 vrijednosti: seminar, zavrsni, diplomski, doktorski, ostalo · copilot-faza-1-plan, dodatak vrsta rada kao … |

### Sidro anchor

Izvor: `docs/plan/copilot-v1/anchor.md`.

### Mapa prefiksa Lekta paketa

Izvor: `docs/plan/copilot-v1/taxonomy/lekta-prefiksi-mapa.md`.

### Ideje i prijedlozi

Izvor: `docs/plan/ideje/README.md`.

| Oznaka | Redak iz izvora |
| --- | --- |
| B5 | ISTR-2: žig vremena RFC 3161 za dnevnu kontrolnu točku (nacrt stavke plana, B5) |
| F4 | Prepoznavanje pisanja programom u editoru (PRIJEDLOG, nakon F4) |
| ISTR-2 | ISTR-2: žig vremena RFC 3161 za dnevnu kontrolnu točku (nacrt stavke plana, B5) |
| V1 | Velike ideje: Lekta i Ductura (V1 do V50) |
| V50 | Velike ideje: Lekta i Ductura (V1 do V50) |

### Podaci i izračuni u radu

Izvor: `docs/plan/podaci-i-izracuni/README.md`.

Poglavlja: Pravila; Prva verzija; Uvoz podataka; Dopune; Kasniji koraci; Uvjeti i otvorena pitanja.

| Oznaka | Redak iz izvora |
| --- | --- |
| N1 | Dva puta spajaju se u jedan zaslon, kako traži točka 2b u NOVE-FUNKCIJE-2. Uz to idu STE-STA-1 i STE-STA-2 iz … |
| N5 | Dva puta spajaju se u jedan zaslon, kako traži točka 2b u NOVE-FUNKCIJE-2. Uz to idu STE-STA-1 i STE-STA-2 iz … |
| STA-1 | Dva puta spajaju se u jedan zaslon, kako traži točka 2b u NOVE-FUNKCIJE-2. Uz to idu STE-STA-1 i STE-STA-2 iz … |
| STA-2 | Dva puta spajaju se u jedan zaslon, kako traži točka 2b u NOVE-FUNKCIJE-2. Uz to idu STE-STA-1 i STE-STA-2 iz … |
| TEH-70 | Aplikacija računa i objašnjava postupak. Zaključak piše student, a rezultat se ne predstavlja kao istina … |
| TEH-85 | Dva puta spajaju se u jedan zaslon, kako traži točka 2b u NOVE-FUNKCIJE-2. Uz to idu STE-STA-1 i STE-STA-2 iz … |
| TEH-162 | Dva puta spajaju se u jedan zaslon, kako traži točka 2b u NOVE-FUNKCIJE-2. Uz to idu STE-STA-1 i STE-STA-2 iz … |

## Prihvat po poslu

- Izabrani smjer ima podatke iz pilota koji ga opravdavaju i pisanu odluku prije izrade.

## Glavni rizici

- Ideje se počnu raditi prije pilota i pojedu vrijeme.
- Izvori se međusobno razlikuju; vrijedi zadnja izričita Danielova odluka.

## Otvoreno (odlučuje Daniel)

1. Koji smjerovi idu prvi poslije pilota.

## Izvori koje ovaj plan zamjenjuje

- `docs/plan/AGENT-MCP.md`
- `docs/plan/DUCTURA-COPILOT.md`
- `docs/plan/EDITOR-IDEJE.md`
- `docs/plan/GRUPNI-RAD-ISTRAZIVANJE-2026-12-24.md`
- `docs/plan/IDEJE-NITKO-NEMA-2026-12-29.md`
- `docs/plan/PLAN-PODUDARNOST.md`
- `docs/plan/PROVJERA-PODUDARNOSTI-ISTR.md`
- `docs/plan/RAZUMIJEVANJE-RADA-ML.md`
- `docs/plan/STUDIO-AI-CRTEZI.md`
- `docs/plan/STUDIO-FAKULTETI-OSTALI.md`
- `docs/plan/STUDIO-FAKULTETI-TEHNIKA.md`
- `docs/plan/STUDIO-PLAN.md`
- `docs/plan/STUDIO-UGRADNJA.md`
- `docs/plan/STUDIO-V12-CONNECT.md`
- `docs/plan/VELIKE-IDEJE.md`
- `docs/plan/copilot-faze/ARHITEKTURA-SVIJET.md`
- `docs/plan/copilot-faze/FAZA-1-PLAN.md`
- `docs/plan/copilot-faze/FAZA-2-PLAN.md`
- `docs/plan/copilot-faze/FAZA-3-PLAN.md`
- `docs/plan/copilot-faze/FAZA-4-PLAN.md`
- `docs/plan/copilot-faze/FAZA-5-PLAN.md`
- `docs/plan/copilot-faze/NOVE-IDEJE.md`
- `docs/plan/copilot-faze/RUPE-AUDIT.md`
- `docs/plan/copilot-faze/USPOREDBA-INTERNET.md`
- `docs/plan/copilot-faze/VRSTE-RADOVA-HR.md`
- `docs/plan/copilot-v1/PROVJERA-FAZE-1.md`
- `docs/plan/copilot-v1/README.md`
- `docs/plan/copilot-v1/ZATVARANJE-A.md`
- `docs/plan/copilot-v1/anchor.md`
- `docs/plan/copilot-v1/taxonomy/lekta-prefiksi-mapa.md`
- `docs/plan/ideje/README.md`
- `docs/plan/podaci-i-izracuni/README.md`

## Ostaje na svom mjestu

Ovisno o kodu, prototipu ili drugom repozitoriju:

- `docs/plan/copilot-v1/discipline-pack.schema.json`: ostaje: ovise skripte i testovi.
- `docs/plan/copilot-v1/taxonomy/isced-f.json`: ostaje: ovise skripte i testovi.
- `docs/plan/copilot-v1/taxonomy/lekta-prefiksi-mapa.json`: ostaje: ovise skripte i testovi.
- `docs/plan/copilot-v1/taxonomy/nn-3-2024.json`: ostaje: ovise skripte i testovi.
- `docs/plan/copilot-v1/taxonomy/vrste-radova.json`: ostaje: ovise skripte i testovi.
- `docs/plan/podaci-i-izracuni/uzorak.html`: ostaje: odobreni prototip.
- `docs/plan/reprodukcija-i-editor/ISTODOBNO-PISANJE.md`: ostaje: kartice su u tijeku; poslije postaju popis zadataka područja 1 i 2.
- `docs/plan/ED-YJS-PLAN.md`: drugi repozitorij.
- `docs/nalazi/ip-1-istodobno-pisanje.md`: drugi repozitorij.
- `docs/nalazi/ip-6-dohvat-promjena.md`: drugi repozitorij.
- `docs/PLAN-PLATNO.md`: drugi repozitorij.

Paketi podataka Copilota (ovise skripte i testovi):

- `docs/plan/copilot-v1/examples/`: 7 datoteka
- `docs/plan/copilot-v1/examples/podrucja/`: 8 datoteka
- `docs/plan/copilot-v1/paketi/`: 43 datoteka
- `docs/plan/copilot-v1/tests/`: 2 datoteka
- `docs/plan/copilot-v1/tests/pad/`: 22 datoteka
