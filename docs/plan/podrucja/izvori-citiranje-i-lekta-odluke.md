# Izvori, citiranje i Lekta: odluke, pravila i preostale stavke

Doslovno preneseni retci s odlukama, pravilima i otvorenim pitanjima te retci s ID-evima kojih nije bilo u planu. Područje: [izvori-citiranje-i-lekta.md](izvori-citiranje-i-lekta.md). Ostali tekst dokumenta nije ovdje; ostaje u izvoru. Stanje u kodu nije provjereno.

## [HRCAK-PRETRAGA.md](../HRCAK-PRETRAGA.md)

- **Stanje 24. 12. 2026.: u gradnji.** HR-1 i HR-2 su spojeni. HR-3 čeka odobrenje [dopune plana napada](https://github.com/danielrisavi77-create/Ductus/issues/2085#issuecomment-8046248831). Risk: critical. Funkcija ostaje isključena dok DPIA nije gotova.
- Pročitano 24. 12. 2026.:
- **Stranica za pretragu** zabranjena je programima ([robots.txt](https://hrcak.srce.hr/robots.txt)), pa se ne koristi.
- **Jedan čitač.** Hrčak i Dabar čita samo servis za podudarnost (odluka orkestratora 24. 12. 2026.), da se nijedan katalog ne čita dvaput. Raspored, razmak između poziva i potpuni prolazi njegova su obveza.
- Kvačice i velika slova ne smiju utjecati na rezultat: „skolstvo” nalazi „školstvo”.
- Autori članaka su imenovane osobe. Podaci su javni, ali Ductura ih sprema, pa trebaju svrha, rok i način uklanjanja na zahtjev.
- **Otvoreno:** kad se izvor isključi na zahtjev autora, njegov naslov i ime autora zasad ostaju u već izrađenim izvještajima o podudarnosti. Treba odlučiti ostaju li.
- **Otvoreno:** do odluke vrijedi stroži izbor, pa isključenje iz pretrage znači i prestanak uspoređivanja.
- Službeni kontakt u zaglavlju poziva mora biti adresa službe, ne osobna.

## [LEKTA-MOTOR.md](../LEKTA-MOTOR.md)

- 12. 2026. · Daniel Rišavi
- Stanje 19. 12. 2026. (izmjereno u repoima):
- Cilj: isti editor kao proizvod koji student koristi sam, online bez fakulteta ili kao lokalnu desktop aplikaciju, a da prodaja ustanovama ostane jaka. Izvor: tri neovisna pregleda koda editora i planova 19. 12. 2026. (iz čitanja koda, bez pokretanja testova).
- Odluke (Daniel, 19. 12. 2026.):
- [x] Licenca: Lekta se unosi u Ducturin d.o.o. kao imovina (jedan vlasnik koda)
- [x] Brand: Lekta ostaje zaseban brand za studente, u Ducturi uz potpis "provjeru pokreće Lekta"
- [x] Cijene Lekte: provjera besplatna, popravak i paket za predaju plaćeni jednokratno (iznos je u privatnoj mapi cijene)
- [x] Ductura-plagijat: prvo usporedba s Lektinim `source-check` i `integrity-check`, zatim bolji dio ide u Lektu
- [x] hr-dict: licenca je već utvrđena (LGPL/SISSL, Daniel 18. 12.); rječnik ostaje u `packages/lekta` kao zasebna, nepromijenjena datoteka uz atribuciju, a dopune idu u zasebnu datoteku

## [LEKTA-PORUKA-FAKULTETIMA.md](../LEKTA-PORUKA-FAKULTETIMA.md)

- Zadatak: LM-P4-GH `lm-p4-gh` (DAN-1639), val 5., P4 iz [LEKTA-MOTOR.md](../LEKTA-MOTOR.md). Samo tekst. Ustanovama ga šalje samo Daniel; ovaj dokument ništa ne šalje.
- Lektin generirani `docs/STANJE.md` (repo `ductura/Lekta`) nije dostupan oblaku (403). Brojke su zato izmjerene iz Lektinih podataka u `packages/lekta` na Institution_front_web_chrome, pin `272ea0f` (9. 12. 2026.), datoteka `data/profiles/verified-profiles-heavy.json`. Pin je 57 commita iza Lekte.

| Što | Broj | Napomena |
| --- | --- | --- |
| Lektinih provjera | 71 | iz LEKTA-MOTOR.md (stanje 19. 12. 2026.) |

- **Četiri profila `partial` bez izvora** (od 462). Do popune poruka kaže 496 od 500, ne „svaki”.
- **Brojke** su s pina `272ea0f`; zamjenjuju se iz Lektina `docs/STANJE.md` (Lekta repo nije dostupan oblaku).
- **Pravno/DPIA:** rečenica o privatnosti odnosi se na analizu .docx-a u pregledniku; ostale obrade (Crossref, korpus) idu kroz adapter i ovdje nisu opisane.

## [MASTER-5-DIO-4-CITIRANJE-LEKTA.md](../MASTER-5-DIO-4-CITIRANJE-LEKTA.md)

- Gotovo tek kad radi na stagingu i Daniel vidi na mobitelu. Jedan zadatak, jedan PR, zelen CI, neovisan pregled za ovlasti, privatnost, evidenciju i ugovore. Spojeno nije prihvaćeno. Rok u tablici završava dokazom na stagingu, ne spajanjem PR-a. Svi rokovi su 2027. ako nije drukčije zapisano.
- Lekta: besplatna analiza radi lokalno u studentovu pregledniku. Plaćeni popravak radi na poslužitelju i mora biti označen prije slanja, student prihvaća ili odbija svaki popravak. Tekst ne odlazi na poslužitelj bez studentova znanja.
- Strana imena: Lekta vraća dijakritike poznatim stranim imenima uz čuvanje velikih slova i padeža koji je pisac upotrijebio, prema Danielovu odobrenju od 14.12.2026.
- Citiranje u aplikaciji postoji, ali je u provjeri 23.12.2026. zabilježeno da sinkronizacija citata staje i izvor nestaje. To je posao dijela 1 i preduvjet ovog dijela. Bez citata koji ostaje nakon osvježavanja nema profesionalnog citiranja.
- Otvorene implementacije za izvore prvo se pregledavaju, ne pišu se nove: web #3794, #3786, #3783, #3788 i #3752, prema poglavlju 14.6 Master plana. #3752 (privatna provjera autora i izdavača) dio je integracijskog PR-a #3777, čiji CI i jednakost sadržaja na dan 29.12.2026. nisu potvrđeni.
- Lekta je živa na lekta.hr i integrirana u Dukturu. Svježi testovi 24.12.2026. iz čistog klona: 12.729 prošlo, 35 palo, 21 preskočeno od 12.785, nakon čega je PR #538 spojen s popravcima koda, ne testova. FPZG matrica ostaje 46 redaka, 21 prolaz, 25 djelomično, 0 pad, sve provjereno nije dosegnuto jer dva profila nemaju ogledne radove.
- Slovenija: crawler je 25.12.2026. došao do 79 verified-oblik, 19 djelomično i 3 nepoznato od 101 ustanove. To je priprema za širenje, izvan opsega ovog dijela. Lekta se širi tek nakon prvog plaćenog pilota Ducture, redoslijed iz lekta-konkurencija-europa.md ostaje.

## [STUDIO-FAKULTETI-OSTALI.md](../STUDIO-FAKULTETI-OSTALI.md)

- Datum: 21. 12. 2026. Samo istraživanje, kod nije mijenjan.

| Fakultet | Program ili zadatak u nastavi (dokaz) | Tipičan studentski zadatak | Danas | Što nedostaje |
| --- | --- | --- | --- | --- |
| Ekonomija i stručni studiji, Split | [Excel: funkcije, grafikoni, pivot tablice](https://www.oss.unist.hr/sites/default/files/dokumenti/studiji/strucni-studiji/racunovodstvo-i-financije/nastavni-program/SRF009_Poslovna_statistika.pdf) [P]; [skripta iz dvojnog knjigovodstva](https://www.oss.unist.hr/sites/default/files/file_attach/Osnove%20ra%C4%8Dunovodstva%20RIF%20-%20Dijana%20Perku%C5%A1i%C4%87.pdf) [P] | Pivot tablica; knjiženje promjena na kontima | djelomično | Prava tablica s formulama, konta, bilanca |
| Sociologija, Zagreb | [Izvori za Atlas.ti, MAXQDA i NVivo](https://thetha.ffzg.hr/ECTS/Predmet/Index/33878) [P, kao literatura, ne kao obvezan program] | Kodiraj intervjue, izvedi teme | ne | Kodiranje, knjiga kodova, matrica |

- **3. Računovodstvo i financije (M).** Riješiti: knjiženje u dnevnik i na T-konta, provjera da duguje odgovara potražuje, bruto bilanca, bilanca i račun dobiti i gubitka, amortizacija, točka pokrića, neto sadašnja vrijednost, interna stopa, plan otplate kredita, pokazatelji. Treba: zadani zadatak s vježbenim kontnim planom, prikaz pogreške po stavci, izvoz u tablicu. Postojeći studio Ekonomija postaje jedan od predložaka. Nemoguće: službene porezne prijave i stopa koja je uvijek ažurna; stope mora upisati korisnik.

## [STUDIO-FAKULTETI-TEHNIKA.md](../STUDIO-FAKULTETI-TEHNIKA.md)

- Istraženo 21. 12. 2026. Bez izmjena koda. Studio statistike, jača matematika i pisanje po PDF-u već se rade, pa nisu među prijedlozima.

| Fakultet (studenti) | Programi u nastavi | Tipičan zadatak | Studio danas | Što nedostaje |
| --- | --- | --- | --- | --- |
| Geodetski Zagreb (590) | [N] po kolegiju; [L] trag: radionica u Pythonu i R-u, [godišnjak](https://www.geof.unizg.hr/wp-content/uploads/2025/12/Geodetski-fakultet-Godisnjak-24-25.pdf), str. 3 | poligonski vlak, transformacija koordinata, karta | ne | geodetski računi, karta, HTRS96/TM |
| Geografija: PMF Zagreb, Zadar | [P] AutoCAD: [PMF](https://www.pmf.unizg.hr/geog/en/course/boditap); ArcGIS Pro, str. 144, SPSS, str. 96: [plan 2025./2026.](https://www.pmf.unizg.hr/images/50021106/Izvedbeni%20plan%202025.-2026.%20-%20s%20vrednovanjem%20-%2009.07.2025.%20(1).pdf). [P] QGIS: [Zadar, GIS I](https://www.unizd.hr/Portals/6/Izvedbeni%20plan%20-%20GIS%20I%202021-2022%20D.pdf) | tematska karta, slojevi, geoprocesiranje | ne | mala karta |
| Grafički Zagreb (860) | [P] samo na doktorskom: PostScript, str. 21: [plan 2026.](https://www.grf.unizg.hr/wp-content/uploads/2026/07/Plan_program_od-01.10.2026.-1.pdf). [N] InDesign, Illustrator i Photoshop na nižim razinama | knjižni prijelom, vektorski znak, priprema za tisak | djelomično | krivulje, prijelom, CMYK i obrez |

- **Izvedba:** paket se preuzima jednom i ostaje na uređaju. Današnja samostalna datoteka ima oko 1 MB, a ovo je višestruko veće, pa mora biti neobavezno i izvan te datoteke. Treba proširiti i sigurnosno pravilo stranice (CSP) za WebAssembly.
- **Ostaje nemoguće:** dokaz nosivosti po Eurokodu za stvarnu građevinu. Uz rezultat mora stajati da služi za učenje.
- **Poruka fakultetima.** Ne bih tvrdio da Studio "radi jednako ili bolje" od ovih programa. Točna i dalje jaka tvrdnja je: "Zadatke iz prvih godina riješiš bez instalacije i licence, na bilo kojem uređaju, s vidljivim postupkom, a datoteku otvoriš u programu koji traži tvoj fakultet." Nacrt, tablica i kod moraju zato imati provjeren prijenos u AutoCAD, Excel i Jupyter.

## [copilot-v1/taxonomy/lekta-prefiksi-mapa.md](../copilot-v1/taxonomy/lekta-prefiksi-mapa.md)

- Datum popisa: 2026-12-28. Izvor: Institution_server/server/domain/lekta/paketi/ preko GitHuba.
- Prefiks je dio imena datoteke prije prve crtice. 2026-12-29 svih 26 nejasnih prefiksa provjereno je po sluzbenom izvoru ustanove: 5 ih je dodijeljeno podrucju, 21 ostaje general s razlogom jer ustanova pokriva vise podrucja ili prefiks nije ustanova. Nejasnih vise nema; kod general prefiksa student bira podrucje. Izvor je u stupcu Izvor gdje ustanova postoji.
