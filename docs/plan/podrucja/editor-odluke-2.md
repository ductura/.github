# Editor: odluke, pravila i preostale stavke (2. dio)

Doslovno preneseni retci s odlukama, pravilima i otvorenim pitanjima te retci s ID-evima kojih nije bilo u planu. Područje: [editor.md](editor.md). Ostali tekst dokumenta nije ovdje; ostaje u izvoru. Stanje u kodu nije provjereno.

## [AGENT-MCP.md](../AGENT-MCP.md)

- Status: **PLAN**. Smjer je odobrio Daniel 30. 11. 2026.: korisnik spaja vlastitog AI agenta preko MCP-a, a Ductura ne gradi ni ne naplaćuje svog agenta. Daniel je isti dan prihvatio MCP-O1 i MCP-O2 kako su predloženi (§6). Otvoreni su MCP-O3 do MCP-O5. Gradi se **tek nakon F4** (pravilo „nove funkcije tek nakon F4”). Zadaci iz §8 ulaze u `red.json` tek kad F4 završi.
- **Agent nikad ne upisuje sadržaj koji je dokaz.** Tekst rada, plan, izjavu i predaju upisuje čovjek u Ducturi.
- Agent ne vidi ono što ni korisnik ne vidi. Svaki alat ide kroz iste provjere prava i RLS kao korisnik, nikad kroz zaobilazni put.
- Agent nikad ne dobiva ritam unosa, biometriju tipkanja, sirove zapise evidencije ni podatke drugih studenata.

| Uloga | Alati (radni nazivi) | Ne smije |
|---|---|---|
| Student | `moji_kolegiji`, `moji_zadaci` (rok, status, upute, rubrika), `komentari_na_moj_rad` (samo tekst mentora/nastavnika), `stanje_predaje`, `obavijesti`, `trazi` (po naslovima i uputama), `poveznica` (do stranice) | čitati tekst vlastitog rada kroz MCP u fazi 1 (vidi §6, MCP-O4) |

- Nova obrada ulazi u `DPIA-OBRADE.md` kao zaseban redak: kategorije podataka po alatu, primatelj (korisnikov pružatelj), pravna osnova (**[PRAVNIK]**), rok čuvanja evidencije pristupa.
- Predloženo pojašnjenje PRODUCT.md §5 pravila 13 (unosi ga Daniel u Ustav, governance): „AI postoji samo kao pomoćnik studentu, ako ga zadatak dopušta. Vanjski agent kojeg korisnik sam spoji preko MCP-a nije AI u Ducturi: smije samo čitati ono što korisnik vidi, nikad ne upisuje dokaz, a na zadatku bez AI-ja ne dobiva njegov sadržaj.” Dok izmjena ne uđe u Ustav, vrijedi Ustav, a gradnja SRV-MCP-3 čeka tu izmjenu.

| ID | Repo | Sadržaj | Ovisi o |
|---|---|---|---|
| SRV-MCP-1 | SRV | vrsta tokena `agent`, OAuth 2.1 + PKCE, popis klijenata ustanove, opoziv, `mcp_disabled`; **test nad svim rutama iz openapi × sve metode: token agenta dobiva 403 svugdje osim `/mcp`** | F4 |
| SRV-MCP-2 | SRV | MCP poslužitelj (Streamable HTTP) na `/mcp`, studentski alati iz §3, evidencija pristupa, kvota | SRV-MCP-1 |
| WEB-MCP-1 | WEB | zaslon pristanka i stranica „Povezani agenti” (popis, zapis pristupa, opoziv), po DIZAJN-PRAVILA | SRV-MCP-1 |

## [EDITOR-IDEJE.md](../EDITOR-IDEJE.md)

- **Pravila:** sudara li se s ustavom ili s §5 PRODUCT.md (rječnik zabranjenih izraza i pravila koja proizvod nikad ne krši).

| # | Ideja | Veličina | Poslužitelj | Pravila |
|---|---|---|---|---|
| S6 | Kartica nedoumica: kratka pitanja sebi i mentoru, vezana uz mjesto u tekstu, koja se šalju odjednom | S | djelomično (komentar bez sidra, D49) | nema |

| # | Ideja | Veličina | Poslužitelj | Pravila |
|---|---|---|---|---|
| N2 | Usporedba dviju runda jednim klikom | M | djelomično (runda komentara, D53) | nema |
| N6 | Pregled samo onoga što se promijenilo od zadnje runde, s komentarima koji su još otvoreni | S | djelomično (D69) | nema |
| N11 | Ispis ili PDF rada s komentarima na margini, za čitanje na papiru | M | djelomično (izvoz postoji) | nema |
| N12 | Pregled povijesti podrijetla teksta po rundi, za razgovor sa studentom, a ne za kažnjavanje | S | da | ton i formulacije provjeriti prema §5 |

| # | Ideja | Veličina | Poslužitelj | Pravila |
|---|---|---|---|---|
| B10 | Rad na slabijim računalima: način bez animacija i sjena, sam se uključi kad je sporo | M | ne | nema |

| # | Ideja | Veličina | Poslužitelj | Pravila |
|---|---|---|---|---|
| P5 | Smanjeno kretanje: poštuje postavku sustava i ima vlastiti prekidač | M | ne | nema |
| P8 | Provjera pristupačnosti izvezenog PDF-a (oznake, redoslijed čitanja, jezik) | S | možda | nema |
| P9 | Jednostavniji jezik poruka: svaka poruka sučelja ispod zadane duljine, provjera u CI-ju | M | ne | rječnik §5 |
| P10 | Fokus ostaje na mjestu nakon zatvaranja dijaloga i panela, provjereno testom za svaki dijalog | M | ne | nema |

| # | Ideja | Veličina | Poslužitelj | Pravila |
|---|---|---|---|---|
| T5 | Instalacija kao aplikacija (PWA) s ikonom i radom bez mreže | S | ne | nema |
| T6 | Pisanje na tabletu s tipkovnicom: alatna traka prilagođena dodiru | M | ne | nema |
| T7 | Mentor ocjenjuje rundu na mobitelu: popis otvorenih komentara i „riješeno” jednim dodirom | S | ne | ocjena ostaje ljudska odluka |
| T8 | Pregled napretka (riječi, rok, sljedeći korak) kao mala kartica na početnom zaslonu | M | ne | vidi samo student |
| T9 | Usklađivanje nakon rada bez mreže s jasnim prikazom ako je ista rečenica mijenjana na dva uređaja | S | da | sinkronizacija je osjetljiva |
| T10 | Uštedni način za mobilne podatke: slike i PDF-ovi tek na zahtjev | M | ne | nema |

- Dodano 3. 12. 2026. Svaka ideja ovdje polazi od nečega što je u prijenosu već napravljeno.

| # | Polazi od | Ideja | Veličina | Poslužitelj | Pravila |
|---|---|---|---|---|---|
| R4 | susjedni navodi u jednoj zagradi (B39) | Redoslijed unutar zagrade po pravilu stila (abecedno ili po godini), uz jedan klik „složi” | M | ne | stil citiranja fakulteta |
| R5 | vrste komentara (D43) i opći komentar (D49) | Filtar komentara po vrsti uz brojač („3 obavezna otvorena”), da student zna što prvo | M | ne | nema |
| R7 | usporedba s poslanom verzijom (B44, B46) | Uz svaki komentar mentora gumb „što sam promijenio ovdje”, koji pokaže razliku samo za taj odlomak | S | djelomično (compare postoji) | nema |
| R8 | rok dorade (C-16, B20) | Odbrojavanje do roka dorade u zaglavlju i podsjetnik dan prije, samo studentu | M | ne | ne smije zvučati kao kazna |
| R10 | traka za tablicu (C-60, spajanje ćelija) | Gotovi oblici tablica (rezultati ankete, usporedba, popis) i uvoz tablice iz Excela ili CSV-a lijepljenjem | S | ne | nema |
| R14 | list „Literatura” uz tekst | Provjera da je svaki izvor iz literature citiran i svaki navod ima izvor, uz popis razlika | M | ne | nema |
| R16 | proba predaje | Proba predaje kao popis koji se može otvoriti bilo kad, ne tek pred rok, s brojem preostalih stavki u zaglavlju | M | djelomično (pravila fakulteta) | predaja je kritična |
| R19 | kartica „Mentor i predaja” | U kartici mentora „sljedeći korak”: što mentor očekuje prije iduće konzultacije, iz zadnjeg zapisnika | S | da (zapisnik, D17) | nema |
| R20 | „Čeka Poslužitelja” tekstovi | Jedna stranica „što još dolazi”, s popisom onemogućenih stavki i razlogom, da student ne traži po izbornicima | M | ne | iskren tekst, bez obećanja datuma |

| # | Ideja | Veličina | Poslužitelj | Pravila |
|---|---|---|---|---|
| K4 | Provjera zabranjenih izraza već pri spremanju datoteke s porukama (pre-commit), ne tek u CI-ju | M | ne | ne slabi CI; samo raniji signal |
| K7 | Paritet tablica koja se sama broji iz testova (svaki redak „postoji” vezan uz test), umjesto ručnog brojanja | S | ne | nema |

- Što ti najviše smeta kad gledaš editor kao student?
- Što ti najviše smeta kao nastavnik?
- Koje tri ideje bi stavio prve?

## [EDITOR-ISTRAZIVANJE-2026-12-24.md](../EDITOR-ISTRAZIVANJE-2026-12-24.md)

- Izvor: pregled implementacije 23.12.2026., 80 stavki, student editor 30 posto, nastavnik 33 posto, verzije i dokaz 50 posto, Lekta 21 posto, predaja 21 posto, pristupačnost 33 posto, mobilno 25 posto. Staging provjera 23.12. navečer i ranije provjere 13. i 18.12.
- Samo plan: rad na listu i 87 funkcija ED-POB-76 do 162, popunjavanje prema fakultetu FAK-20 do 24, sažetak na dva jezika, Lekta popravci u editoru ED-POB-163 do 181, Nastava uživo, tihi znak velikog bloka, rubrika tijekom pisanja.
- Prostor pisanja u LMS-u, upute uz rad, autosave, tablice i slike, pravopis, gramatika i provjera citata ako nastavnik uključi, stilovi APA MLA Harvard Chicago, AI chat ako je uključen i vidljiv nastavniku, PDF preuzimanje, predaja i ponovna predaja prije roka. Izvještaj pisanja nakon roka: timeline, znakovi, AI chat, sličnost i AI izvještaj po licenci. Bilježi odlazak na drugu karticu, ne rad na njoj, nije nadzor cijelog ekrana. Slabost za Hrvatsku: gramatika i citati na engleskom, nema hrvatskih profila fakulteta, nema Lekta pravopisa, postotak i znak kao sumnja.
- Student ih već zna: autosave, komentari usidreni u tekst, prijedlozi i tracked changes s autorom, povijest verzija, outline iz naslova, citati i bibliografija, fusnote, prečaci tipkovnice, glasovno tipkanje, suradnja uživo s kursorima. Ductura ne smije biti lošija u osnovnom pisanju, inače student bježi u Docs i lijepi gotovo.
- Osnovno, mora raditi bez greške:
- Otvori zadatak, upute i rubrika uz rad, rok i minimum riječi vidljivi.
- Red pregleda predaja bez rangiranja, po roku i kolegiju.
- Redoslijed otkrivanja: trenutak prije objašnjenja i podudaranja, VAR prag, činjenica se ističe, tumačenje nikad.
- Motor editora: zadržati sadašnji ili Tiptap, odluka tek nakon faze 0 mjerenja.
- Studio 60 funkcija: koje ulaze u pilot jezgru, ostale kasnije.
- Faze rada izvedene ili student bira.
- Rok zadržavanja loga i oblik izvoza.
- Prag velikog bloka, mjerenjem u pilotu.
- Tržište: Clarity drži upute uz rad, autosave najmanje svakih 5 sekundi, tablice i slike, PDF prije predaje, ponovnu predaju prije roka, gramatiku i citate samo na engleskom, bez offline načina, editor se zamrzne bez mreže. Cadmus ima pet dijelova student okruženja: upute, bilješke, rad, reference, priručnik, autosave, offline rad, reference formatirane po stilu zadatka, pregled prije predaje uz broj riječi i stanje spremanja.
- Zaključak kruga: student tok mora biti jedan neprekinut put bez izlaska u Docs. Svaki izlazak u Docs i lijepljenje gotovog slabi dokaz nastanka i stvara znak koji nije studentova krivnja nego posljedica lošeg editora. Zato je kvaliteta osnovnog pisanja uvjet poštenog znaka.
- Zadatak, upute, rubrika, rok, minimum i AI razina na jednom ekranu uz rad, bez traženja po kolegiju.
- Ponovna predaja prije roka kao nova verzija predaje, stara ostaje vidljiva, ocjena se veže uz zadnju.
- Tržište: Clarity nastavniku daje Writing Report tek nakon roka, timeline, znakove, AI chat, sličnost i AI izvještaj po licenci, prosjek razreda kad predaju najmanje tri studenta. Cadmus draft checkpointi: nacrt, povratna informacija, pa final, grupni rad s transparentnim doprinosom. Istraživanje povratne informacije: rubrika i anotirani primjer mogu dati napredak usporediv s komentarima nastavnika, rubrika prije zadatka potiče samoprocjenu, komentirati sve je štetno, prvo više razine argument, struktura, dokazi, pa jezik i forma.
- Draft checkpoint: plan, dva odlomka ili cijeli nacrt, rok nacrta odvojen od finala, povratna informacija prije finala.
- Red pregleda bez rangiranja studenata, po roku, kolegiju i statusu, ne po znaku.
- Ako se motor mijenja, Tiptap prvi kandidat, bez plaćene platforme, komentari i povijest vlastiti jer su dokaz nastanka i ne smiju ovisiti o tuđem cloudu.
- Diktiranje, čitač ekrana, povećalo i drugi jezik nisu znak i ne smiju aktivirati pravilo znaka.
- Citat je podatak, ne tekst: izvor, stranica, namjera, stil fakulteta, bibliografija izvedena, nikad ručno pisana kopija.

| Sposobnost | Clarity | Cadmus | Docs Word | Ductura danas | Ductura cilj |
|---|---|---|---|---|---|
| Replay procesa | da, nakon roka | da | povijest verzija | da, najjače | da, student vidi isto |

- Tržište i istraživanje: sustavi koji gledaju samo predani tekst daju povratnu informaciju o proizvodu, sustavi svjesni procesa koriste međuverzije i trag interakcije. Istraživanje process-aware povratne informacije: studenti je doživljavaju korisnom kad odgovara njihovoj reviziji, ali slabije kad tumači zašto su revidirali. Razlika opaženo i zaključeno mora ostati vidljiva. Adaptivna povratna informacija mijenja ritam: češće, kraće, ciljane revizije umjesto rijetkog velikog prepisivanja.
- Povratna informacija uvijek kaže na što se odnosi: predani tekst, međuverzija, komentar, proces. Bez miješanja.
- Ductura nema vršnjačko recenziranje ni slijepo ocjenjivanje, to je faza 6, ali model podataka mora to dopustiti od početka: autor, recenzent, anonimnost, moderacija.
- Vršnjačka recenzija tek nakon pilot jezgre, nastavnik zadržava konačnu ocjenu uvijek.
- Ductura: Nastava uživo je rad u aplikaciji, ne cijeli ekran. Ispitni način nije pilot jezgra, ali pravila moraju biti jasna prije prodaje.
- Ductura ima Lekta profile i naslovnice u kodu, ogledni rad mora biti identičan svugdje, performanse dugog rada nemjerene.
- Rokovi po fazama rada, podsjetnik bez kazne u evidenciji.
- Tržište: novi akademski editori spajaju pisanje s knjižnicom izvora, provjerom tvrdnje uz izvor, stranicom izvora i oznakom povučenog rada. Razlika postojanja izvora, točnosti metapodataka, potpore tvrdnji i primjenjivosti na opseg rada mora biti vidljiva. Valjan DOI sam ne dokazuje brojku u rečenici.
- Hipoteza, metoda, rezultat i zaključak ne smiju se tiho mijenjati nakon rezultata bez tragova verzije.
- Prijedlog uvijek ima autora, čovjeka ili deklarirani AI, i odluku o prihvaćanju.
- Rok faze rada s podsjetnikom i bez kazne u logu.
- Pokazatelj uvijek s objašnjenjem što ne mjeri.
- Tržište i istraživanje: govorno pisanje nije samo diktiranje naredbi. Istraživanje Rambler pokazuje da autori govorom šire kostur, slažu labave misli i pišu u pokretu, a LLM čišćenje govora mijenja tekst i zato mora biti vidljivo kao prijedlog. Olovka za anotaciju nastavnika može biti ulaz, ne samo trag: AnnotateGPT klasificira svrhu ručne bilješke i širi povratnu informaciju, uz potvrdu nastavnika.
- Terminološka baza kolegija i fakulteta: pojam, odobreni prijevod, zabranjena varijanta, primjer.
- Kratki plan podataka uz završni i doktorski rad: vrsta, format, osjetljivost, pohrana, dijeljenje, rok čuvanja.
- AI prijedlog komentara samo, ocjenu uvijek upisuje nastavnik nakon vlastitog čitanja.
- Prava pristupa i rok čuvanja u paketu, brisanje po ugovoru s zapisom.
- Prava i rok čuvanja u arhivskom paketu.

- ID-evi koje izvor navodi rasponom: FAK-24.

## [MASTER-5-DIO-3-REPLAY-EVIDENCIJA.md](../MASTER-5-DIO-3-REPLAY-EVIDENCIJA.md)

- Prilog uz [PLAN.md](../PLAN.md), razrada Mastera 5.0. Ne širi opseg i nije zaseban plan. Temelj: Master plan 5.0 poglavlja 4.3, 19, 20, 25.3 i 26.4, plan editora i reprodukcije od 29.12.2026. poslovi 57 do 92, logovi-proces dokumenti i plan implementacije logova od 24.12.2026. Editor je dio 2, 40 nužnih stavki dio 1.
- Kontrolne točke: prva kontrolna točka tehnička spremnost, druga kontrolna točka proba na fakultetu, ljetni semestar 2027. prvi formalni pilot. Rokovi u tablici završavaju dokazom na stagingu na sintetičkim podacima, ne spajanjem PR-a. Stariji plan logova razvlačio je faze do svibnja 2027. Master kalendar ih sažima do probe drugi val, pa do tada ulazi samo jezgra. Mjerenje praga znaka, kalibracija i proširenja ostaju za pilot i nakon njega, ne obećavaju se za probu.

| # | Posao | Vlasnik | Dokaz prihvata | Rizik |
| --- | --- | --- | --- | --- |
| R14 | Što se ne bilježi i što log ne dokazuje uz svaki prikaz: druge kartice, cijeli ekran, kamera, svako slovo zasebno. Lijepljenje nije dokaz nepoštenja, uvoz nije dokaz tuđeg autorstva, diktiranje nije dokaz AI generiranja, nepoznata povijest nije dokaz nedopuštenog ponašanja | S09, S06 | Tekst uz sažetak, timeline i izvoz, isti studentu i nastavniku, usklađen sa stvarnim ponašanjem aplikacije i obavijesti prije pisanja | Obavijest obećava manje nego što aplikacija bilježi, pravni rizik |
| R16 | Kontrole replaya: play, pauza, brzine 0,5 do 4, korak natrag i naprijed po događaju, skok na sljedeći marker, scrubber velik za prst, markeri na traci, poveznica na trenutak. Replay pauzira kad se kartica preglednika sakrije, poštuje smanjeno kretanje | S02, S12 | Kontrole rade na mobitelu i tipkovnicom, razmaknica play i pauza, strelice miču scrubber, skok na učitani trenutak 150 milisekundi izmjeren, replay nikad ne mijenja rad | Replay animacija bez kontrole, nastavnik odustaje od pregleda |
| R19 | Obrisani odlomci u povijesti, pregled obrisanog sadržaja prema ovlastima, vraćanje kao nova verzija, nikad prepisivanje loga. Alternativne verzije argumenta | S12, S05 | Obrisani odlomak vidljiv u povijesti oboma, vraćanje stvara novu verziju, povijest i predana verzija nepromijenjene | Vraćanje prepiše povijest i ruši evidenciju |
| R20 | Diff po događaju, dvije sesije jedna ispod druge, dvije verzije, prije i poslije komentara. Dodano i obrisano istaknuto, riječi, citati dodani i uklonjeni. Usporedba dvaju studenata i s prosjekom razreda ne postoji | S12, S10 | Usporedbe oglednog rada točne, brojevi se slažu s logom, nema poretka studenata ni usporedbe s razredom u sučelju ni API-ju | Usporedba postane rangiranje |
| R21 | Mentor petlja na timelineu do zatvaranja komentara: komentar, vrijeme do revizije, revizija, studentski odgovor, zatvaranje. Jedinstvena stanja prijedloga R-97, ovisnosti akademskog sadržaja R-150 | S07, S12 | Cijela petlja vidljiva oboma na timelineu i u replayu, zatvoren komentar i dalje čitljiv, mentor ne mijenja studentov tekst tiho | Petlja pokazuje krivi odlomak ili krivo vrijeme revizije |
| R22 | Citati i deklaracija kroz vrijeme: povijest izvora i citiranja, namjera citata, provjera u trenutku dodavanja, status izvora, promjena deklaracije vidljiva, prijedlozi prihvaćeni i odbijeni odvojeni, pomoćni načini unosa R-145 | S07, S12 | Citat dodan, uklonjen i deklaracija promijenjena vidljivi kroz vrijeme oboma, izmišljen citat označen, pravi prolazi, diktiranje i čitač ekrana ne izgledaju kao blok | Promjena deklaracije nestane iz povijesti |
| R24 | Događaji s filterima: čipovi po vrsti, brojači, pretraga po poglavlju i izvoru, grupiranje pisanja po sesiji, samo markeri, poništavanje filtera, izvoz događaja u CSV. Svaki događaj isti opis oboma, na hrvatskom, bez tehničkih kodova | S12, S10 | Svaki filter i kombinacija daju točan popis na oglednom radu, brojači odgovaraju popisu, događaji po stranici od 50, gumb za skok u replay radi | Filter sakrije događaj koji mijenja sliku procesa |
| R27 | Razlozi i prag znaka: najviše četiri specifična razloga, istinita prema logu, test uklanjanja razloga. Prag velikog bloka i vrijeme revizije označeni kao nemjereni do pilot mjerenja, veliki blok s revizijom nije znak, premještanje vlastitog teksta nije znak | S12, S10 | Razlozi provjereni prema logu na testnim radovima, blok s revizijom i vlastiti tekst bez znaka, prag u sučelju označen nemjeren, Danielova odluka o pragu i proračunu lažnih znakova zapisana prije pilota | Lažan znak na poštenom radu uništi povjerenje, najveći rizik dijela 3 |
| R28 | Objašnjenje studenta uz trenutak prije razgovora, izjava neslaganja, zatvaranje u dvije faze, prvo pogreška sustava. Nedovoljno evidencije treće stanje, suzdržavanje uz razlog | S07, S12 | Student objašnjava isti zapis koji vidi nastavnik, zatvaranje s obrazloženjem ostaje u logu, nedovoljno evidencije ne prikazuje se kao krivnja | Zatvaranje bez studentova glasa, postupak bez žalbe |
| R29 | Proračun lažnih znakova po kolegiju pauzira pravilo automatski, pauza vidljiva studentu i nastavniku. Negativne kontrole, lažan znak kao podatak, kartica pravila znaka i promjena pravila kao pravilnik s rokom isteka | S12, S09 | Brzo trošenje proračuna na testnim podacima pauzira pravilo, pauza vidljiva oboma, promjena pravila ne vrijedi unatrag tiho | Pravilo nastavi označavati poštene radove bez kočnice |
| R31 | Provjera pravila kolegija iz loga bez ocjene studenta: AI razina, minimum, deklaracija, citati, rok. Red pregleda po roku i statusu, bez sumnje i rangiranja, nastavnik čita trenutak prije objašnjenja | S07, S06 | Pravila provjerena na oglednom kolegiju, red pregleda bez poretka po sumnji, ocjena se ne izvodi iz procesa i ostaje u Merlinu | Red pregleda postane ljestvica sumnje |
| R32 | Pitanja usmene obrane iz loga, student ih vidi unaprijed, svako s replay poveznicom, priprema i vježba obrane na odvojenoj kopiji R-63, rubrika odvojena od procesa | S07, S12 | Pitanja iz pravog loga oglednog rada, svako otvara točan trenutak, student vidi ista pitanja prije obrane, vježba ne mijenja predani rad | Pitanje iz izmišljenog događaja, obrana kao zamka |
| R33 | Razgovor bez krivnje, postmortem oblik, pitanje uz konkretan trenutak, odgovor studenta točku po točku s replay poveznicom, zatvaranje s obrazloženjem i dokaznim standardom zaključka | S07, S09 | Cijeli razgovor na oglednom slučaju vidljiv oboma, zaključak nosi obrazloženje i poveznice, žalba u sučelju radi | Razgovor postane ispitivanje bez evidencije |
| R34 | Potpisana potvrda predaje s lancem otisaka, zaključavanje predane verzije R-96, provjera podudarnosti predane verzije. Daljnje pisanje nova je verzija, predani log se ne mijenja | S04, S12 | Potvrda s vremenom i otiskom, predana verzija nepromjenjiva testom, novija lokalna verzija očuvana i odvojena, dvostruka predaja odbijena | Predana verzija promijenjena nakon predaje, P0 |

## [NOVE-FUNKCIJE-2.md](../NOVE-FUNKCIJE-2.md)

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

| # | Već postoji ili je planirano | Što je ovdje novo |
|---|---|---|
| 3 | Klik na citat već otvara prozorčić; čitač PDF-a i pretraga PDF-ova postoje; ED-POB-02, ED-POB-96, V05a i V05b | Veza od citata do odlomka u PDF-u |
| 4 | N00 (postotak i n, t i p), ED-NOV-09; praćenje oznaka H1, H2 kroz poglavlja | F, r i z, zbrojevi, mjesto u radu |
| 6 | Poveznice koje otvaraju vanjsku pretragu (OC-347); ED-POB-170; Z05 | Nalaz da službeno sučelje nema pretragu po naslovu |

- Svi su dokumenti otvoreni 24. 12. 2026. Brojevi razina navedeni su samo ondje gdje ih dokument sam propisuje.

| Fakultet | Razine u dokumentu | Kad nastavnik ništa ne odredi | Izjava | Tko odobrava više | Izvor |
|---|---|---|---|---|---|
| **FOI** | 0 do 4 | Za završni i diplomski rad razina 0 | U završnom i diplomskom radu, i kad AI nije korišten | Mentor za 1 i 2; za 3 i 4 i katedra, uz pisano obrazloženje | [Smjernice][foi], Fakultetsko vijeće 19. 2. 2026., poglavlje o završnim i diplomskim radovima |
| **ERF** | 0 do 4 | Razina 1 | Uz svaki rad, i kad AI nije korišten | Mentor, zapisano u prijavi teme ili suglasnosti; Vijeće studija provjerava | [Smjernice][erf], Fakultetsko vijeće 23. 11. 2026., t. 4, 6 i 7 |
| **FESB** | R0 do R3, samo preporuka nastavnicima | Izostanak pravila izričito nije zabrana | Kad je AI korišten za više od jezične dorade ili jednog upita; uz završni i diplomski uvijek | Dogovor s mentorom prije početka | [Upute studentima][fesb-s], t. 6 i 8.5; [upute nastavnicima][fesb-n], t. 4.1 i 9.1; objavljeno 9. 7. 2026., tijelo koje ih je donijelo nije navedeno |
| **FPZG** | nema; nastavnik zabranjuje, djelomično dopušta ili potiče | Vrijede primjerena i neprimjerena uporaba iz čl. 8 | Svaki rad, o korištenju ili nekorištenju | Nastavnik na kolegiju; za završni i diplomski prethodno savjetovanje s mentorom | [Smjernice][fpzg], 21. 5. 2026., čl. 8, 9, 10, 12 i 15 |
| **Sveučilište VERN'** | 0 do 4 | Student mora tražiti pojašnjenje | Kad je AI korišten; izjava da nije korišten je moguća | Nastavnik, mentor ili studijski program | [Politika][vern], rektor 5. 10. 2026., t. 4 i 7.1 |
| **FF Split** | nema | Bez izričitog dopuštenja nije dopušteno | Alat, verzija, upiti, način i datum | Nastavnik ili mentor | [Smjernice][ffst], vijeće 21. 1. 2026., t. 2.3 |
| **Agronomski, Zagreb** | nema | Dopuštene su svrhe iz t. V; za zadatke i provjere znanja traži se dopuštenje nastavnika (t. VII) | Kad je AI korišten: alat, način, dijelovi rada, osvrt | Nastavnik | [Odluka][agr], Fakultetsko vijeće 14. 4. 2026., t. V do VII |
| **PBF, Zagreb** | nema | Izrada teksta nije dopuštena, osim jezične i stilske provjere | Kad je AI korišten, u poglavlju Materijali i metode | Nije propisano; u nedoumici nastavnik ili mentor | [Smjernice][pbf], Fakultetsko vijeće 26. 2. 2025., „Studentski radovi” |

- **Isti broj ne znači isto.** Kod FOI-ja i ERF-a razina 3 nije ista: FOI dopušta izolirane manje zadatke, a ERF nacrt dijelova sadržaja. Naziv i opis razine zato moraju doći od fakulteta.
- **Većina nema ljestvicu 0 do 4.** Za njih je razina Ducturin raspored, pa se ne smije prikazati kao pravilo fakulteta.

| Polje | Sadržaj |
|---|---|
| Izjava | nikad, kad je AI korišten ili uvijek; obvezni podaci i tekst izjave |

- Server danas ima tri provedbe: zabranjeno, djelomično dopušteno i potiče se. Prijedlog: 0 je zabranjeno, 1 do 3 djelomično dopušteno. I 4 je djelomično dopušteno dok fakultet sam ne odredi drukčije (odluka 2), jer „integrirana uporaba” ne znači nužno da je fakultet potiče.
- **Rizik:** nizak. „Nije pronađeno” ne znači da izvor ne postoji, i to mora pisati.
- **Što nedostaje:** PDF u pretrazi danas vrijedi samo dok je uređivač otvoren i nije vezan uz izvor. Student ga mora jednom povezati s izvorom.
- **Rizik:** srednji. Skenirani PDF nema tekst, pa mora pisati „Ovaj PDF nema tekst koji se može pretražiti”. Prije gradnje uskladiti s V05a i pravnom odlukom Z04.
- **4b. Zbrojevi.** Zbroj redaka ili postotaka uspoređuje se s upisanim ukupnim. Primjer: „Zbroj redaka je 98, a u retku Ukupno piše 100.” Veličina M. Zaokruživanje i više mogućih odgovora moraju se prepoznati, inače će biti krivih napomena.
- **Rizik:** nizak do srednji. Premješten citat ne smije biti na popisu.
- **Nalaz 24. 12. 2026.:**
- **Uz 1c:** mentor smije povisiti razinu nakon što je student potvrdio pravila, ali samo kao novu verziju koju student ponovno potvrdi. Ne vrijedi unatrag.
- **Uz 1a:** razina 4 je na serveru „djelomično dopušteno” dok fakultet sam ne odredi drukčije.
- **Uz 6a:** upit Srcu se ne šalje.
- [fpzg]: https://www.fpzg.unizg.hr/_download/repository/Smjernice%20za%20uporabu%20generativne%20umjetne%20inteligencije%20u%20nastavi%20i%20izradi%20studentskih%20radova_21.5.2026%5B1%5D.pdf

## [PISANJE-PROGRAMOM.md](../PISANJE-PROGRAMOM.md)

- Student mora pisati sam. Ductura treba prepoznati kad tekst u editor upisuje program umjesto čovjeka:
- **Pristupačnost.** Diktiranje, mobilne tipkovnice, unos kineskih i drugih znakova (IME) i pomagala za osobe s invaliditetom (glasovno upravljanje, zamjenske tipkovnice) također šalju tekst bez obične tipke. Signal ih ne smije prikazati kao varanje. Zato signal ima vrstu, a ne presudu, a student može napisati objašnjenje, kao kod lijepljenja.
- **Privatnost.** Bilježi se kako je unos stigao, nikad što je upisano. Nema sadržaja tipki, kodova tipki ni snimke zaslona. Isto pravilo već vrijedi za ritam (WEB-0910).
- **Prekidač nastavnika.** Ritam se već može isključiti (PIL-P1-RITAM-PREKIDAC). Signali iz odjeljka 4 broje se uz podrijetlo, koje se ne isključuje. Treba li i za njih prekidač, odlučuje Daniel (O-3).
- `src/client/input-rhythm.ts`: zatvoreni popis podrijetla `typed`, `assistant_inserted`, `assistant_match`, `imported_file`, `pasted_known`, `pasted_unknown`. Popis dolazi iz ugovora SRV-0910 a. `originOfInput` razvrstava po `InputEvent.inputType`.
- **Prepisivanje s drugog uređaja.** Student prepisuje tekst koji mu je napisao pomoćnik na mobitelu. Za preglednik je to pravo tipkanje. Djelomično ga odaje obrazac ritma (prijepis: jednolik tempo, gotovo bez ispravaka), ali to je slab znak i ne smije se prikazati kao činjenica o programu.
- **Pragovi su parametri.** Svaki prag je imenovana konstanta s početnom vrijednošću iz tablice. Konačna vrijednost dolazi iz probe u koraku 6.4, nikad iz procjene.
- **Rok čuvanja:** isti kao za ritam i dokaz rada.
- **Prepoznavanje otvorenog DevToolsa ili CDP-a** (trikovi s `console`, `debugger`, vremenom izvođenja). Nepouzdano je, lako se zaobilazi i dira otisak preglednika.
- **Popis instaliranih dodataka** (probanje poznatih adresa dodataka). Otisak preglednika, a Chrome ga sve više brani.
- **Omjer ispravaka kao znak prijepisa.** Preslab znak (odjeljak 5). Ne prikazuje se.

- ID-evi koje izvor navodi rasponom: PIL-P1.

## [PLAN-REPRODUKCIJA-I-EDITOR.md](../PLAN-REPRODUKCIJA-I-EDITOR.md)

- Datum: 24. 12. 2026. · Vlasnik: Daniel · Vodi: orkestrator
- Temelj: Danielov nalog od 24. 12. 2026. ([zapis](https://github.com/danielrisavi77-create/Ductus/issues/2077#issuecomment-8032498814)). Skoro sve ideje ulaze u aplikaciju, ponovljene se spajaju, a istodobno pisanje više osoba gradi se sada.
- **Pročitati izvorni tekst.** Uz stavku i sve što je u stupcu „Uključuje”, iz `registar.jsonl`. Dio „dodaj” iz napomena mora ući.

| Linija | Radi | Ne smije usporedno |
| --- | --- | --- |

| Oznaka | Zadatak | Krit. | Gotovo kad |
| --- | --- | --- | --- |
| NOVO-3 | **Obavijest studentu i nastavnikov zaslon ne govore isto.** Obavijest kaže da se iz vremena ne računaju brzina ni ritam (`src/lib/i18n/messages.hr.ts:2225` i `:2866`), a zaslon „Rad” pokazuje riječi u minuti, pauzu i ritam (`teacher/n06/ProcessTimeline.tsx`). D-319 od 8. 12. dopušta opis bez presude; student te brojke mora vidjeti jednako (pravilo 5). Komentari u kodu navode D-317, a radi se o D-319. | da | Obavijest, zaslon i studentov prikaz govore isto |

| Izvor | Stavki |
| --- | --- |
| [Istraživanje editora 24. 12.](../EDITOR-ISTRAZIVANJE-2026-12-24.md) (EF) | 300 |
| [Tehničko pisanje](../TEHNICKO-PISANJE-ISTRAZIVANJE-2026-12-24.md) (TEH) | 260 |
| [Grupni rad](../GRUPNI-RAD-ISTRAZIVANJE-2026-12-24.md) (GR) | 200 |
| [Ocjenjivanje i rubrika](../OCJENJIVANJE-RUBRIKA-ISTRAZIVANJE-2026-12-24.md) (OC) | 416 |

- [Radni prostor po mjeri](../RADNI-PROSTOR.md) (R0 do R9: razvlačive ploče, kartice, podjela zaslona). Ide uz korak 4, kad zasloni budu gotovi. Oznake R0 do R9 ondje nisu iste kao skupine R1 do R11 ovdje.
- Istraživanja od 24. 12. o [prijavi i ISVU-u](../istrazivanja/AAI-ISVU-ISTRAZIVANJE-2026-12-24.md) (158), [sigurnosti](../SIGURNOST-GDPR-ISTRAZIVANJE-2026-12-24.md) (140) i [prodaji](../PREZENTACIJA-PRODAJA-ISTRAZIVANJE-2026-12-24.md) (142). Trebaju zaseban plan.

## [RAZUMIJEVANJE-RADA-ML.md](../RAZUMIJEVANJE-RADA-ML.md)

- Status: **ODLUČENO** (vlasnikov zahtjev 18. 12. 2026. Studentskoj sesiji; odluke iz §6 vlasnik je istog dana prepustio Studentskoj: „pogledaj sva ta pitanja, vidi šta je najbolje, najlogičnije”). Pravno mišljenje iz §6.6 ostaje otvoreno i ne blokira RAZ-1 do RAZ-4.

| Što | Gdje | Napomena |
| --- | --- | --- |
| Pitanja koja mentor piše ručno, uz odlomak ili za cijeli rad | SRV `collaboration.teacher_defence_question` (SRV-PREDANO-2) | Vidi ih samo autor pitanja; nema broja ni ocjene |
| Obrana uživo (pitanje, odgovor, raspon teksta kao dokaz) | SRV `collaboration.work_defence_event` (STUDIO-15-SRV) | |
| Prijedlozi pitanja iz vanjskog AI modela | SRV `server/domain/assistant/interview-questions.ts` (PROC-RAZGOVOR-SRV) | Model dobiva samo tekst, nikad podatke o procesu; parser izbacuje pitanja o autorstvu, AI-ju i ocjeni |
| Podrijetlo teksta po rasponu znakova | `evidence.origin_segment` (typed, assistant_inserted, assistant_match, imported_file, pasted_known, pasted_unknown) | |
| Blokovi teksta iz dokumenta v1–v4 | SRV `server/domain/document/text-blocks.ts` | Rečenice se na poslužitelju danas ne dijele |
| Hrvatski pravopis i gramatika, navodi, n-grami prema izvorima | WEB `packages/lekta` | Pravila i regexi, bez ML-a |

- **Strojno učenje je AI u smislu AI Acta.** Članak 3. točka 1. kao AI sustav ubraja i modele naučene iz podataka. „Bez umjetne inteligencije, nego ML-om” pravno nije razlika: tehnički jest (nema vanjskog pružatelja, nema generiranja, isti ulaz daje isti izlaz), ali obveze ostaju.
- **Pravila 1–3 i rječnik:** nikad tko je napisao, nikad postotak, vjerojatnost, sumnja ni procjena. Pitanje nikad ne glasi „jeste li ovo sami napisali”.
- **C-38 / D-260: modeli se ne uče na studentskim radovima.** Do pilota vrijede samo javni tekstovi s dopuštenom licencom (npr. Hrčak, CC BY) i izmišljeni primjeri. Iznimka je RAZ-8 (§6.1), uz pravnu osnovu i izmjenu tih odluka.

| Uloga | Predložak |
| --- | --- |
| teza | „Kako biste u dvije rečenice objasnili cilj rada: {izraz}?” |
| metoda | „Zašto ste za {izraz} odabrali ovu metodu, a ne neku drugu?” |
| rezultat | „Što bi značilo da je rezultat o {izraz} drukčiji?” |
| tvrdnja_s_izvorom | „Što tvrdi {autor} i slažete li se?” |
| tvrdnja_bez_izvora | „Na čemu temeljite tvrdnju o {izraz}?” |
| ogranicenje | „Kako bi se ograničenje {izraz} moglo ukloniti?” |
| zakljucak | „Koji dio rada najviše podupire zaključak o {izraz}?” |

| ID | Repo | Opis | Ovisi o |
| --- | --- | --- | --- |
| RAZ-1-KORPUS | .github / alati | Popis javnih izvora s licencom, alat za označavanje, upute za oznake, 3–5 tisuća označenih rečenica (bez studentskih radova) | RAZ-0 |
| RAZ-4-ULOGE-SRV | SRV | Ruta `work.sentence-roles.get` (samo uz odnos mentor–rad, C-23), ugovor, bez upisa u dokaze | RAZ-3 |
| RAZ-6-PITANJA-WEB | WEB | Prijedlozi u nastavnikovom pregledu predanog rada; izgled radi Design Studio | RAZ-5 |
| RAZ-7-MJERENJE | Lab | Mjerenje na probnim radovima uz privolu (bez učenja na njima), procjena korisnosti s mentorima | RAZ-6 |
| RAZ-8-UCENJE-PILOT | SRV, Lab | Učenje na stvarnim radovima pilota; drži se do pravne osnove i Danielova „da”, uz izmjenu C-38 i D-260 | RAZ-7, pravna osnova |

- **Korpus za učenje:**
- Do pilota se uči samo na javnim radovima otvorenog pristupa s licencom koja to dopušta (Hrčak, CC BY i CC BY-SA, uz zapis izvora i licence za svaki rad) i na izmišljenim primjerima.
- Rangiranje pitanja uči iz toga što nastavnik prihvaća i odbacuje, bez čuvanja teksta rada. Algoritam čita rad samo u trenutku kad predlaže pitanja.
- **Postojeći AI predlagač (PROC-RAZGOVOR-SRV):** ostaje kao dodatna mogućnost, uključena samo kad ustanova uključi AI. Novi generator je zadan jer ništa ne šalje van i ne košta po radu.
- **Označavanje korpusa:** slabi nadzor.
- Pravila sa signalnim izrazima daju prve oznake.
- Studentska sesija predoznačava javni korpus; to su tekstovi javnih autora pod CC licencom, ne studentski radovi.
- Neovisni agent slijepo označava stalni slučajni uzorak od 500 rečenica (`docs/korpus/uzorak-500.jsonl`) u `docs/korpus/provjera-500.jsonl`. Ne vidi pravila, prijedloge, predprovjeru ni model. Te oznake su ispitni skup modela: na njima se model ne uči niti se prema njima ugađaju pravila ili postavke učenja.
- **Što se uči:** koje predloženo pitanje za obranu nastavnik prihvati, izmijeni ili odbaci i koje upozorenje uređivača student prihvati ili odbaci kao pogrešno. Ishod je bolji redoslijed pitanja i manje pogrešnih upozorenja.
- **Što se bilježi:** oznaka predloška ili pravila, njegova inačica i ishod. Ne bilježe se tekst rada, tekst pitanja, izmijenjeni tekst, naslov, sidro ni osoba, a prikaz i učenje rade samo na zbrojevima.
- **Granice:** odluke studenta nisu podatak o procesu pisanja, ne prikazuju se nastavniku i ne ulaze u ocjenu, rubriku ni sažetak. Ishod mijenja samo redoslijed i prag prijedloga, za sve jednako, a ne po studentu.
- **Kad:** izrada nakon osnovnih funkcija uređivača i reprodukcije. Do odgovora pravnika radi samo s izmišljenim podacima. Točka 2.1 nacrta [priloga pilot-ugovoru](../../pravno/prilog-pilot-ugovoru-tocke.md) sada zabranjuje i učenje na anonimiziranim i zbirnim podacima iz radova i evidencije nastanka, pa prije stvarnih podataka treba potvrditi da ove odluke pod nju ne spadaju ili uskladiti tekst.

## [STUDIO-UGRADNJA.md](../STUDIO-UGRADNJA.md)

- **Ništa iz Studija ne ulazi u rad samo od sebe.** Svaki tekst koji student prenese iz Studija u rad mora se u evidenciji vidjeti kao „iz Studija”, jednako kao lijepljenje. Taj dio ide uz LAB-SIGURNOST (§4: evidencija).
- Postoje samo zadaci STUDIO-02..16 (te STUDIO-09-SRV i STUDIO-15-SRV), koji se spominju u ulogama Lab-editora i Poslužitelja.
- rokovi čuvanja podataka;
- `INVENTAR-{student,nastavnik,editor}.md` ([povijest repozitorija](https://github.com/ductura/.github/tree/12410d841eacd4edbf5165c776adb18d4d4672b3/prototipovi/inventar); uklonjeno 22. 12. 2026.).

- ID-evi koje izvor navodi rasponom: STUDIO-03, STUDIO-04, STUDIO-05, STUDIO-06, STUDIO-07, STUDIO-08, STUDIO-09, STUDIO-10, STUDIO-11, STUDIO-12, STUDIO-13, STUDIO-14, STUDIO-15, STUDIO-16.

## [STUDIO-V12-CONNECT.md](../STUDIO-V12-CONNECT.md)

- **Ductura Studio je posebna aplikacija**, odvojena od glavne Ducture. Služi studentu kao bilježnica za skice: crtanje olovkom i rukopis na tabletu, tekst, modeli i ostali studiji na mobitelu, tabletu i računalu.
- **Sve ostaje kod studenta.** Studio radi bez prijave, bez poslužitelja i bez računa. Rad i njegova povijest spremaju se samo na studentovu uređaju.
- **Spajanje s Ducturom je dobrovoljno.** Student sam odlučuje hoće li i što će iz Studija uvesti u svoj rad u glavnoj aplikaciji.
- **Studio mogu koristiti svi**, i fakulteti i studenti bez Ducture. Prvotno je zamišljen kao dio Ducture.
- **Obični izvozi ostaju** (Word, slika, 3D model, MIDI, CSV, IPYNB…). **Samo u Ducturu ide paket s otiscima i poviješću nastanka**, koji Ductura provjerava. Vrijednost Ducture nije u tome da je jedino mjesto izvoza, nego da je jedino mjesto gdje izvoz nešto dokazuje.
- **Usklađivanje između studentovih uređaja nikad ne ide preko poslužitelja**: samo šifrirana datoteka, QR kod i izravna veza na istoj mreži (bez STUN i TURN poslužitelja). Ništa se ne plaća. Dopuna vlasnika 21. 12. 2026.: šifriranu datoteku student smije na klik spremiti i u vlastiti oblak (iCloud, Drive, OneDrive); vlastiti poslužitelj može se razmotriti tek kasnije, uz ograničen trošak ([STUDIO-PLAN.md](../STUDIO-PLAN.md), „Odluke vlasnika”).
- **Uvoz u Ducturu ima dva puta**: ručno datotekom `.ductura` i gumb „Pošalji u Ducturu” s prijavom preko AAI-ja (paket 3b). Oba šalju samo na izričit klik.
- **Za sada samo PWA.** App Store i Google Play dolaze kad krenu piloti.
- **Praćenje rada u drugim programima** ide kroz dodatke unutar tih programa i lokalni MCP za AI alate (paketi 7 i 8). Nikad kroz praćenje tipkovnice ili zaslona.
- Studio nikad ne šalje ništa automatski, ni Ducturi ni bilo kome drugom.
- Ductura ne smije tražiti pristup Studiju niti ga otvarati na daljinu.
- **Bez novih slojeva preko starih.** Zabranjeno je dodavati `eleven.css`, `twelve.css` ili skripte koje nadjačavaju ranije.
- **Iskreni tekstovi u sučelju.** Ne smije se obećavati praćenje poteza tamo gdje postoje samo spremljene verzije.
- Mora proći provjeru u cijelom klijentu glavne aplikacije (`Aplication_front`), ne samo u modelu editora.
- U dijalogu izvoza uz „Spremi paket” stoji „Pošalji u Ducturu”. Prvi put student se prijavljuje preko AAI-ja u Ducturi (OAuth s PKCE, preusmjeravanje u preglednik); Studio pamti samo kratkotrajni token, nikad lozinku.
- Studio ne šalje ništa drugo i nikad u pozadini. Bez prijave Studio radi kao i dosad.
- **Cilj:** kad student radi u programu koji mu treba za rad, Studio bilježi što je u tom programu napravljeno, ne samo spremljene verzije. Prati se samo program i dokument koje je student sam povezao, nikad tipkovnica ni zaslon.
- Dodatak šalje zapise samo Studiju na istom uređaju (lokalni Connect na računalu; na iPadu i webu datoteka zapisa koju student uveze). Nikad poslužitelju.
- │  kuca-na-obali.ductura · izvezeno 19. 12. 2026.    │
- Praćenje tipkovnice ili zaslona, nikad.

## [TEHNICKO-PISANJE-ISTRAZIVANJE-2026-12-24.md](../TEHNICKO-PISANJE-ISTRAZIVANJE-2026-12-24.md)

- Granice: bez postotka AI i bez presude o plagijatu, student vidi isti zapis kao nastavnik, AAI@EduHr i ISVU nisu odobreni ni gotovi, mock nije aplikacija, kod u repou nije dokaz da radi na stagingu. Samo permissive licence, copyleft je zabranjen osim neizmijenjenog hr-dict rječnika. Tehnički element je dokaz nastanka samo ako je nastao ili mijenjan u Ducturi, uvezeni element to nije i tako se označava.
- Tehničko pisanje nije dodatak editoru nego uvjet ulaska na tehničke fakultete. Građevinski rad traži matematičke formule, tablice, grafikone i slike nacrta te uvoz i izvoz Word, PDF i LaTeX. Daniel je 22.12.2026. odobrio smjer iz Scribe primjera: formula se piše vizualno kako izgleda, editor iza čuva LaTeX, a tehnički crtež pomiče se povlačenjem točke i svaka promjena ostaje obična verzionirana izmjena.
- Preporuka u jednoj rečenici: svaki tehnički element, formula, tablica, graf, crtež i slika, postaje element s identitetom, izvorom, natpisom, oznakom za pozivanje, deklaracijom podrijetla i verzijama, a vizualno uređivanje uvijek piše natrag u izvor koji se može izvesti, usporediti i reproducirati.
- Tablica iz Excela i CSV-a s vrijednostima i zapisom formule, graf vezan uz tablicu. Student računa u Excelu, Ductura ne mora postati Excel, ali mora pošteno nositi rezultat i formulu iza njega.
- Izvori: funkcije/scribe-formule-crtezi-2026-12-22.md, funkcije/editor-istrazivanje-2026-12-24.md, funkcije/plagijat-kod-formule-nalaz.md i plagijat-slike-tablice-podaci-nalaz.md od 17.12.2026. Ovo istraživanje nije svježa provjera koda ni staginga 24.12., stanje je kako je zapisano u tim dokumentima.
- Tehnički rad s formulama, tablicama, grafikonima i slikama nacrta, uvoz i izvoz Word, PDF i LaTeX, pohrana i zaštita podataka i tko vidi rad, AAI@EduHr i ISVU. Uklonjeno 24. 12. 2026.: imena, stanje razgovora s fakultetima i cijene ne objavljuju se. Puni zapis čuva vlasnik izvan javnog repozitorija.
- Norme se citiraju kao izvori: Eurokod 1 za djelovanja, Eurokod 5 za drvo, HRN EN oznake. Citiranje norme mora raditi kao citiranje literature, s oznakom norme i člankom.
- KaTeX ostaje prikaz: brz, sinkron, MIT, u izlazu nosi skriveni MathML koji čitač zaslona čita kao strukturu formule. Granica KaTeX-a je važna: nema label i eqref, pa numeriranje formula i pozivanje u tekstu Ductura mora raditi vlastitim slojem elementa, ne LaTeX naredbom. MathJax ima širi LaTeX opseg, numeriranje i alate za čitač zaslona, ali je teži, oko 280 KB prema oko 75 KB KaTeX-a. Odluka: KaTeX za prikaz plus vlastito numeriranje, MathJax samo ako pilot pokaže LaTeX konstrukcije koje KaTeX ne prolazi na pravim radovima.
- Overleaf Visual Editor pokazuje očekivanje tržišta: umetanje i uređivanje tablica, slika, math i simbola, citata i poveznica bez pisanja koda, lijepljenje formatiranog sadržaja, a kod ostaje iza. Složene tablice iz paketa i makroi i dalje se vide kao kod. Ductura preuzima obrazac vizualno ispred, izvor iza, ali ne postaje LaTeX editor koda. Student tehničkog fakulteta u Hrvatskoj češće dolazi iz Worda i Excela nego iz LaTeX-a, pa vizualni unos mora biti prvi, LaTeX zapis drugi prikaz za one koji ga znaju.
- Word jednadžba i Google Docs jednadžba postavljaju naviku: umetni jednadžbu, tipkaj, simboli iz palete. Ductura ne smije biti lošija, inače student proračun radi u Wordu i lijepi gotovo, a dokaz nastanka nestaje.
- DWG nema permissive biblioteku razine proizvođača. LibreDWG je GPL v3, zabranjen u Ducturi. ODA Drawings SDK je članstvo i licenca, tisuće do desetke tisuća USD godišnje. Autodesk Platform Services pretvara DWG u prikaz u Autodesk oblaku, podaci izlaze iz EU okvira ugovora i plaća se po uporabi. Zaključak ostaje: DWG kao verzionirani prilog, prikaz iz slike koju student izveze iz CAD programa, uređivanje u CAD programu. DXF je tekstualni format i parsiranje osnovne geometrije moguće je kasnije vlastitim kodom, ali tek kad pilot pokaže potrebu.
- Prikaz izveden iz izvora, nikad obrnuto. Slika formule bez LaTeX-a iza nije formula nego slika i tako se označava.
- Granice veličine određene troškom pohrane i brzinom učitavanja, ne napamet, i veće od današnjih 2 MB uvoza i 5 MB slike. Projektni rad s nacrtima mora proći cijeli tok na mobitelu i računalu bez rušenja, prevelika datoteka dobiva jasnu poruku s granicom.
- MathLive za vizualnu formulu i KaTeX za prikaz, vlastito numeriranje. Preporuka da, odluka Danielova.
- Vlastita SVG scena za crtež povlačenjem umjesto TikZ kompiliranja na poslužitelju i umjesto tldraw ili GeoGebra licence. Preporuka da.
- DWG samo verzionirani prilog s prikazom, uređivanje u CAD programu. Preporuka da.
- Živi Excel proračun ne graditi, vrijednost i zapis formule ulaze, zastarjela formula se označava. Preporuka da.
- Redoslijed faza 0 do 5 i što ulazi u pilot jezgru tehničkog rada, ostalo kasnije.
- Granice veličine slike i uvoza nakon mjerenja troška pohrane i brzine, brojku odlučuje Daniel.
- Poštena granica istraživanja: stanje je iz internih dokumenata do 24.12.2026., tržište iz javnih izvora navedenih dolje, oblik građevinskog rada iz javnog repozitorija. Nije svježa provjera koda ni staginga danas i nije razgovor s nastavnicima. Sljedeći korak nije novi krug istraživanja nego faza 0 i test s pravim tehničkim radom.
- Test za novu funkciju, sva četiri moraju proći: novi posao korisnika koji prvih 60 i raniji krugovi ne pokrivaju, uklapa se u model elementa i dokaz nastanka, gradi se vlastitim kodom ili permisivnom licencom, i vjerojatna je potreba fakulteta prije nego što širina postane teret održavanja. Primjer koji padne na prvom testu je predložak, paleta ili tip grafa, ne funkcija. Primjer koji padne na trećem testu zapisuje se kao granica, ne kao plan.
- Svaki novi uvoz je nova napadna površina i svaka provjera kvalitete može postati lažna optužba. Ovaj krug drži oboje pod kontrolom: zaštita ulazi s formatom, a nalaz je uvijek pitanje za razgovor, ne presuda.
- TEH-154 [faza 8] Medicinska slika DICOM samo deidentificirana po DICOM PS3.15 profilu povjerljivosti prije prikaza, s provjerom teksta upisanog u piksele i privatnih oznaka, bez jamstva potpune anonimnosti, uz pravnu osnovu i pristanak po pravilima fakulteta.
- Test za novu funkciju ostaje isti, sva četiri moraju proći: novi posao korisnika koji ranije funkcije ne pokrivaju, uklapanje u model elementa i dokaz nastanka, gradnja vlastitim kodom ili permisivnom licencom, i vjerojatna potreba fakulteta prije nego što širina postane teret održavanja. Predložak, paleta, tip grafa, novi format datoteke i još jedan kalkulator ne prolaze prvi test. Gdje je funkcija blizu ranije, razlika je napisana u samoj stavci. Ako razlika nestane u gradnji, stavka se spaja s ranijom i broj se ne brani.
- Prvih 196 funkcija uglavnom počinje kad student već ima zadatak, podatak ili crtež. Ovaj krug počinje ranije: što je student namjeravao, koji zahtjev mora zadovoljiti i kako je eksperiment osmišljen prije nego što rezultat može utjecati na odluku. To je prirodno proširenje dokaza nastanka, jer vrijeme odluke postaje vidljivo.
- Tehnički rad često nije samo proračun nego odluka o sustavu koji netko mora izraditi, kupiti, ispitati i koristiti. Ovaj krug nosi specifikaciju, sučelja, sigurnost sustava i dokaz da rješenje radi za ljude, bez pretvaranja Ducture u ERP, CAD, BIM ili sustav za upravljanje projektima.
- funkcije/scribe-formule-crtezi-2026-12-22.md
- funkcije/editor-istrazivanje-2026-12-24.md
- funkcije/plagijat-kod-formule-nalaz.md, 17.12.2026.
- funkcije/plagijat-slike-tablice-podaci-nalaz.md, 17.12.2026.
- funkcije/sto-jos-treba-fakultetima-2026-12-24.md
- Eurokod, autorsko pravo i dopuštenje za izvadke: https://eurocodes.jrc.ec.europa.eu/sites/default/files/2022-04/Overview%20of%20the%20evolution%20EN%201994%20-%20Horizontal%20aspects%20%28Issue%201%20dated%2001.06.2020%29.pdf
- DHMZ uvjeti uporabe, obvezan pripis izvora i granica automatiziranog preuzimanja hidroloških podataka: https://meteo.hr/o_nama.php?section=naslovnica&param=uvjeti

## [editor-funkcije-istrazivanje.md](../editor-funkcije-istrazivanje.md)

- **Odluka (Daniel, 19. 12.):** svih 10 najvažnijih stavki ulazi u plan po valovima iz odjeljka (c). Rad počinje tek kad editor izgleda i radi kao ogledni rad (ED-OGL-11..27). Uvoz skica i crteža dolazi kasnije. Zahtjeve FER-a, PMF-a i FFZG-a treba provjeriti izravno prije odluke o pojedinoj stavci, jer ih pretraga nije dohvatila. Izvoz u Word postoji preko poslužitelja (`/api/v1/works/.../export?format=docx`); otvoreno je samo nosi li prave fusnote, polja i stilove naslova.

| # | Funkcija | Područja kojima treba | Stanje | Prior. | Napomena |
|---|---|---|---|---|---|
| 1 | Više stilova citiranja: MLA 9, Harvard, ISO 690 / HRN, ABNT, DIN 1505, Turabian | humanistika, jezici, svi izvan hr kruga | DJELOMIČNO (5 stilova) | A | Samo JSON stila i katalog (`STYLE_IDS`); R: popis id-eva stila šalje poslužitelj; W: stil mora ići i u izvoz |
| 5 | Dohvat metapodataka izvora po DOI, ISBN, URL (Crossref, Open Library, CROSBI) | sva područja | NEMAMO (samo izvoz DOI-ja) | A | Mora ići kroz SRV (WEB nema izravni vanjski API); R: ruta, dopuštenje, privatnost |
| 6 | Desno-lijeva pisma (arapski, hebrejski, perzijski) i smjer po odlomku; fontovi za ćirilicu, grčki, CJK, devanagari | filologija, orijentalistika, bilo koji fakultet izvan Europe | NEMAMO (samo zaštita od bidi kontrolnih znakova, mora ostati) | A | S: atribut `dir` po bloku; W i PDF izvoz; fontovi |

- Pravila koja se ne mijenjaju: licence po CLAUDE.md §6, dakle dopustive (MIT, BSD, Apache, ISC i slične), a od 18. 12. i MPL-2.0 i LGPL ako je paket nepromijenjen, zaseban i nije naplatan (MathLive, VexFlow, abcjs su MIT, ali provjeriti verziju); vizual rade samo lokalne sesije; migracije i ugovori samo Poslužitelj; svaka nova funkcija u editoru mora biti kompaktna kao ogledni rad.

- ID-evi koje izvor navodi rasponom: ED-OGL-12, ED-OGL-13, ED-OGL-14, ED-OGL-15, ED-OGL-16, ED-OGL-17, ED-OGL-18, ED-OGL-19, ED-OGL-27.

## [editor-istrazivanje/00-pregled.md](../editor-istrazivanje/00-pregled.md)

- Daniel je 19. 12. zatražio detaljno istraživanje u dva smjera: kako poboljšati sve postojeće funkcije editora i koje funkcije još nedostaju. Ovaj krug nastavlja `../editor-funkcije-istrazivanje.md`, koji ima 36 praznina i ED-FAK-01..10. Sve navedeno ovdje dolazi tek nakon ED-OGL-11..27, kad editor izgleda kao ogledni rad. Izgled ostaje ogledni rad, a sve dodatno otvara se u prozoru.
- **Otvoreno:** prečac kružnog izbornika Mod+. sudara se s „Načinom fokusa” (F, odjeljak 13).

- ID-evi koje izvor navodi rasponom: ED-OGL-12, ED-OGL-13, ED-OGL-14, ED-OGL-15, ED-OGL-16, ED-OGL-17, ED-OGL-18, ED-OGL-19, ED-OGL-27.

## [editor-istrazivanje/C-nove-funkcije.md](../editor-istrazivanje/C-nove-funkcije.md)

- Nastavak dokumenta `docs/plan/editor-funkcije-istrazivanje.md` (36 stavki, valovi 1 do 5). Ovdje nema ponavljanja tih stavki ni stavki već planiranih (ED-OGL-20..27, ED-STU-01..18 iz `prijedlozi-student-karta.md`). Nijedna stavka ne traži da AI piše tekst umjesto studenta; generativno parafraziranje, generiranje sažetaka i naslova namjerno su izostavljeni.

| # | funkcija | kome treba | imamo / djelomično / nemamo (putanja) | prio | dira | napomena |
| --- | --- | --- | --- | --- | --- | --- |
| 14 | Oprezan jezik: Lekta označava jake tvrdnje bez izvora (sveobuhvatni izrazi poput "uvijek", "očito") | svi | nemamo | B | - | popis pravila, bez generiranja zamjene |

- ID-evi koje izvor navodi rasponom: ED-OGL-27, ED-STU-02, ED-STU-03, ED-STU-04, ED-STU-06, ED-STU-09, ED-STU-10, ED-STU-11, ED-STU-12, ED-STU-13, ED-STU-14, ED-STU-16, ED-STU-17, ED-STU-18.

## [editor-istrazivanje/E-kruzni-izbornik.md](../editor-istrazivanje/E-kruzni-izbornik.md)

| Pitanje | Prijedlog | Zašto |
|---|---|---|
| Otvaranje mišem | Shift i desni klik (odluka Daniela 19. 12.) | Desni klik bez Shifta ostaje kontekstni izbornik (TextMenu.tsx). Firefox na Shift i desni klik uvijek otvara svoj izbornik, a stranica ga ne može presresti. Zato krug ide na `pointerdown` desne tipke uz Shift, a ne na događaj `contextmenu`. Ako Firefox ipak prikaže svoj izbornik, ostaju prečac s tipkovnice i stavka u desnom kliku „Kružni alati”. Ponašanje treba provjeriti u Chromeu, Edgeu, Firefoxu i Safariju. |
| Sadržaj | Šest radnji po vrsti mjesta (tekst, odabir, navod, naslov, formula, tablica, slika). Šesta je uvijek „Svi alati”. | Isto načelo kao Design Studio. Radnje se uzimaju iz postojećih naredbi editora (palette.ts), ne dodaju se nove funkcije. |

- Mišem se kružni izbornik otvara **desnim klikom uz Shift**. Desni klik bez Shifta ostaje kontekstni izbornik. Držanje lijeve tipke ne otvara krug.
- Kružni izbornik je **zadano uključen na računalu, tabletu i mobitelu**. Na dodirnim uređajima otvara se dugim pritiskom, a tipkovnicom prečacem Mod+.. U postavkama se može isključiti.
- Ide nakon ED-OGL-11..27 (izgled kao ogledni rad), zajedno s prijedlogom iz faze A o izborniku nad odabirom.

- ID-evi koje izvor navodi rasponom: ED-OGL-12, ED-OGL-13, ED-OGL-14, ED-OGL-15, ED-OGL-16, ED-OGL-17, ED-OGL-18, ED-OGL-19, ED-OGL-27.

## [editor-istrazivanje/H-izravno-uredivanje.md](../editor-istrazivanje/H-izravno-uredivanje.md)

- Oba puta zovu istu naredbu. Nema druge kopije pravila, pa je rezultat uvijek isti.

## [editor-istrazivanje/I-word-libreoffice-struke.md](../editor-istrazivanje/I-word-libreoffice-struke.md)

- Popis se slaže sam i nikad se ne upisuje rukom. Pri stilovima autor-godina ide po hrvatskoj abecedi, a pri brojčanima po prvom navodu. Red je provjeren pokretanjem: Cvitan, Čačić, Ćosić, Dujić, Džaja, Đurić, Lučić, Ljubić, Zorić, Žanić.
