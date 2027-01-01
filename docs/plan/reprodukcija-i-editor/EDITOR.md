# Editor za pisanje: sve stavke

Prilog planu [PLAN-REPRODUKCIJA-I-EDITOR.md](../PLAN-REPRODUKCIJA-I-EDITOR.md). Stanje koda: `main` 24. 12. 2026. (WEB `5d6513013`, SRV `72afb3421`), utvrđeno čitanjem koda, bez pokretanja aplikacije.

„Srv”: treba promjena poslužitelja. „Krit.”: dira prijavu, prava, bazu, zapis ili predaju, pa treba neovisni pregled. „Uključuje”: ideje iz drugih popisa koje su ovdje spojene; prije izvedbe pročitati i njihov izvorni tekst u `registar.jsonl`. Redoslijed je preporuka: prvo ono što je već djelomično napravljeno. Obvezne su samo ovisnosti.

## P0 · Osnovni put bez greške

**Što se dobije:** Student i nastavnik prođu cijeli put bez krive poruke, mrtvog gumba i tuđeg fakulteta.

**Gotovo kad:** Cijeli put na probnom stogu prolazi za izmišljene osobe s tri fakulteta; nijedna poruka ne govori suprotno od druge.

Ukupno 14: ima 6, dio 3, nema 4, provjeriti 1.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | ED-STUD-LIJEPLJENJE-PORUKA | Nakon lijepljenja kratka poruka kaže što se dogodilo i što se bilježi | ima |  |  |  | Na webu od 24. 12. (#3008): poruka kaže i da se lijepljenje bilježi i da to vidi nastavnik. |  |
| 2 | IDE-T8 | Početni zaslon mobitela: rok, riječi i sljedeći korak | dio |  |  |  | Sljedeći korak i rokovi postoje na početnoj; riječi na kartici zadatka nisu potvrđene. |  |
| 3 | IDE-R15 | Obilazak koji se sam skraćuje prema tome što student već koristi | dio |  |  |  | Obilazak se prikaže jednom; skraćivanje prema uporabi ne postoji (nisko prioritetno). |  |
| 4 | TEH-49 | Svaki element rada ima svoj identitet, izvor, natpis, podrijetlo i verzije | dio | da | da |  | blokovi imaju trajni identifikator i natpis; izvor i podrijetlo po elementu nisu potpuni; isto traži R-69 i EF-138 | EF-138 |
| 5 | OC-1 | Rubrika s kriterijima vidljiva na probnoj (demo) verziji, nikad prazna stranica | provjeriti | da |  |  | kod rubrike postoji i spojen je; sadržaj na stagingu nije se mogao provjeriti |  |
| 6 | ED-STUD-OBAVIJEST-OZNAKE | Obavijest o otvorenim mjestima nije na listu i ne gura tekst | ima |  | da |  | Na webu od 24. 12. (#3025): traka iznad lista je uklonjena, mjesta broji redak u „Provjeri”. |  |
| 7 | ED-STUD-VODIC-FOKUS | Vodič ne prekriva tekst, a nakon zatvaranja kursor je u tekstu | ima |  |  |  | Na webu od 24. 12. (#3019): nakon vodiča fokus ide u tekst; na mobitelu namjerno ne. |  |
| 8 | FAK-8-SRV | Prijava s neuključenog fakulteta javlja pravi razlog, tek nakon AAI potvrde | nema | da | da |  |  |  |
| 9 | FAK-8 | Poruka da fakultet još nije uključen | nema | da | da |  |  |  |
| 10 | FAK-14-SRV | Ista korisnička oznaka nikad ne otvara tuđi stari račun | nema | da | da |  | prije gradnje provjeriti izdaje li AAI trajnu oznaku |  |
| 11 | FAK-16-SRV | Student s dva studija ima pravo na mentora po svakom | nema | da | da |  |  |  |
| 12 | ED-STUD-LIST-VELICINA | List je najveći dio zaslona i tekst je čitljiv | ima |  |  |  | Ladice i uski panel su ugrađeni; mjere na zaslonu nisam mjerio (samo kod i testovi). |  |
| 13 | ED-STUD-LITERATURA-PISMO | Literatura je u istom pismu i veličini kao tekst rada | ima |  |  |  |  |  |
| 14 | EF-195 | Prijava problema bez slanja teksta rada podršci | ima | da | da |  | u prijavu ide samo stanje, ne tekst | EF-218 |

## E1 · Sigurnost teksta i brzina

**Što se dobije:** Ništa napisano se ne gubi, ni bez mreže ni nakon pada, a rad od 300 stranica ostaje brz.

**Gotovo kad:** Prekid u bilo kojem trenutku ne gubi i ne udvostručuje tekst; tipkanje je izmjereno na 100, 200 i 300 stranica.

Ukupno 27: ima 6, dio 14, nema 6, provjeriti 1.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | ED-POB-09 | Jasno se vidi je li tekst na uređaju ili na poslužitelju; upozorenje prije odjave | dio |  | da |  | Oznaka i poruka pri odjavi postoje. Nema traženja trajne pohrane preglednika (storage.persist). | EF-46, EF-81, EF-145, IDE-S3 |
| 2 | ED-POB-10 | Nastavak pisanja ondje gdje se stalo | dio |  |  |  | Od 26. 12. (#3311) vraća na mjesto pisanja na istom uređaju. Ostaje: isto mjesto na drugom uređaju. | ED-STUD-OTVORI-ZADNJE, IDE-S5 |
| 3 | ED-POB-16 | Oporavak nakon pada: usporedba i mogućnost da se zadrže obje inačice | ima |  | da | ED-POB-15 | Ušlo 26. 12. (#3320): nakon prekida mogu ostati obje inačice. | EF-136 |
| 4 | ED-POB-18 | Tipkanje ostaje brzo i u radu od 300 stranica | dio |  |  |  | Proračun brzine postoji na oko 15000 riječi; nema mjerenja na 100, 200, 300 stranica ni prekida provjere pri tipkanju. Mjeri aplikaciju, ne studenta. | EF-59, EF-85, EF-86 |
| 5 | R-51 | Jasno piše je li rad spremljen, čeka li vezu i kad je zadnje potvrđen | dio |  | da |  | Stanja postoje; uz njih nisam našao vrijeme zadnje potvrde poslužitelja. |  |
| 6 | IDE-B1 | Alati se učitavaju tek kad se otvore | dio |  |  |  | Učitavanje po potrebi postoji na nekoliko mjesta; dodaj: svi teški dijelovi (tablice, formule, ispravci). Mjeriti proračunom brzine. |  |
| 7 | IDE-B6 | Manje knjižnica u prvom učitavanju | dio |  |  |  | PDF čitač se učitava po potrebi; provjeru veličine paketa nisam našao (tražio bundle size). Dodaj: granica veličine u provjerama. web#4336: odgođeno učitavanje, oko 88 KB manje; cilj od 150 KB nije ostvaren. |  |
| 8 | IDE-B8 | Rad se otvara trenutačno i bez mreže | dio |  | da |  | Ljuska je u predmemoriji i otvara se lokalna kopija; „trenutačno” nije izmjereno. |  |
| 9 | ED-POB-63-SRV | Poslužitelj otvara nove radove u inačici 5 | nema | da | da |  |  |  |
| 10 | ED-POB-63 | Novi radovi imaju sve nove alate; stariji kažu zašto alat nije dostupan | dio | da | da | ED-POB-63-SRV | Poruke „traži novi oblik” postoje kod nekih alata; novi radovi još su v4. | IDE-K8 |
| 11 | EF-48 | Stariji radovi prelaze na novi oblik dokumenta bez gubitka citata i komentara | dio | da | da |  | Postoje inačice v3 do v5; put prijelaza starog rada nisam našao. Vidi ED-POB-63 i R-174. |  |
| 12 | TEH-151 | Datoteke se provjeravaju po sadržaju i granicama, opasna se odbija bez rušenja | dio | da | da |  | provjere postoje za Word i priloge; granice za sve vrste nisu potvrđene |  |
| 13 | TEH-157 | Složene datoteke obrađuju se odvojeno, uz granice i pokusne zlonamjerne datoteke | dio | da | da |  | Word ima granice i fuzz testove; 3D, karte i kemija ne postoje |  |
| 14 | GR-85 | Na slaboj vezi prvo se šalje tekst, pa prilozi, sa stanjem po dijelu | dio | da | da |  | Tekst ima lokalni dnevnik i stanja spremanja; nema redoslijeda tekst-prilozi ni stanja po dijelu |  |
| 15 | GR-195 | Grupa ne gubi rad kad član koji ga je započeo ode ili mu se zatvori račun | dio | da | da |  | Kad nositelj izađe iz tima, ostali članovi i dalje pišu; lanac ostaje na njegovu računu. Nije provjereno zatvaranje računa i brisanje nositelja |  |
| 16 | IDE-B4 | Spremaju se samo promjene, ne cijeli dokument | dio | da | da |  | Šalju se koraci promjena, ali uz svaki i cijeli dokument (evidence.commit). Dodaj: rjeđe slanje cijelog dokumenta, uz mjerenje. |  |
| 17 | IDE-B11 | Manje ponovnih crtanja okolnih ploča dok se tipka | provjeriti |  |  |  | Potrebno mjerenje u pregledniku. |  |
| 18 | ED-POB-14 | Gumb „Poništi” kaže što poništava; jedan korak vraća lijepljenje | ima |  | da | ED-POB-11 | Ušlo 26. 12. (#3336). Zapis o radu ostaje. |  |
| 19 | ED-POB-19 | Vrlo dugi radovi prikazuju se brže | nema |  |  | ED-POB-18 | Uvjet: samo ako mjerenje iz ED-POB-18 pokaže potrebu. | IDE-B2 |
| 20 | IDE-B9 | Sljedeći vjerojatni rad priprema se u mirovanju | nema |  |  |  | Nisko prioritetno; bez dodatnog prijenosa na slaboj vezi. |  |
| 21 | TEH-87 | Bilježenje mjerenja i fotografija na terenu bez mreže, sukob se vidi | nema | da | da |  | rad na tekstu bez mreže postoji, ali nema terenskog zapisa; lokacija samo uz pristanak | GR-135 |
| 22 | TEH-158 | Zastarjele izvedene slike se ne prikazuju, a brisanje ih ne dira izvornik | nema | da | da |  |  |  |
| 23 | IDE-S9 | Gumb „nastavi ovdje” za prelazak s drugog uređaja | nema | da | da |  | NF-2 (P-26) traži poruku o drugom uređaju; u obliku: bez gubitka neposlanih promjena. |  |
| 24 | ED-POB-15 | Izmjene iz druge kartice ili uređaja ne gube se: usporedba i izbor | ima |  | da | ED-POB-15-SRV |  | EF-47, ED-POB-15-SRV, IDE-T9 |
| 25 | ED-POB-17 | Tekst se sprema i kad se kartica sakrije ili zatvori | ima |  | da |  |  |  |
| 26 | EF-248 | Rad je strukturiran dokument iz kojeg nastaju svi izvozi | ima |  | da |  |  |  |
| 27 | TEH-57 | Jasne granice veličine datoteka i razumljiva poruka kad je prevelika | ima | da |  |  | granice i poruke postoje za crteže, priloge, slike i tablice |  |

## E2 · Naredbe i rad izravno na listu

**Što se dobije:** Sve se može na samom listu: krug s radnjama, desni klik, kosa crta, povlačenje blokova, uređivanje klikom.

**Gotovo kad:** Svaka ponuđena naredba radi, ima jedan naziv svugdje i dostupna je tipkovnicom.

Ukupno 45: ima 12, dio 21, nema 11, provjeriti 1.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | ED-POB-01 | Izbornik uz odabrano nudi radnje koje odgovaraju onome što je odabrano | ima |  |  |  | Radnje ovise o odabranom; u naslovu rade podebljano, kurziv i Odloži, a izbornik se na uskom zaslonu prelama (web#3319, web#3372). Navod se u naslovu ne nudi. |  |
| 2 | ED-POB-03 | Brži odabir rečenice, odlomka i bloka mišem i tipkovnicom | dio |  |  | ED-OGL-23 | Postoji samo preko „Više” i plusa. Nema Ctrl+klik rečenice, širenja tipkama ni Esc za blok. |  |
| 3 | ED-POB-04 | Pronalaženje naredbi i prečaca, skok na poglavlje i oznaka trenutnog poglavlja | ima |  |  |  | Sinonimi u paleti i kosoj naredbi, pretraga popisa prečaca, Ctrl+Shift+V i skok na poglavlje rade (web#3363). | NAR-3, IDE-P2, IDE-R18 |
| 4 | ED-POB-11 | Pomoć pri lijepljenju: spajanje redaka iz PDF-a, obični tekst, dojava uklonjenih stilova | ima |  | da |  | Spajanje redaka iz PDF-a, obično lijepljenje i obavijest o oblikovanju koje nije preneseno rade (web#2910, web#3387, web#3388). |  |
| 5 | ED-POB-12 | Desni klik nudi popravak nalaza, obično lijepljenje, izvor i pitanje nastavniku | dio |  |  | ED-STU-08, ED-POB-11 | Od 26. 12. (#3319) dio radnji na desni klik. Obično lijepljenje ostaje uputa na Ctrl+Shift+V jer bi inače tražilo promjenu zapisa rada. |  |
| 6 | ED-POB-37 | Lijepljenje iz Docsa, Worda i weba čuva navode i bilješke | dio |  | da | ED-POB-11 | Navod zalijepljen u drugi rad ostaje navod ako rad ima taj izvor, inače postaje tekst, i u fusnoti (web#3368, web#3370, web#3418). Oblikovanje iz Google dokumenata ostaje (web#3399, web#3414). Nije provjereno s pravim Google dokumentom. | EF-49 |
| 7 | ED-POB-76 | Svaka radnja dostupna i na listu i u prozoru | dio |  |  | ED-POB-01 | Zajednički popis i test postoje (web#3361); alati za tablicu imaju drugi put (web#3367). Ostaje na listu: umetanje (ED-POB-80), premještanje i udvajanje bloka (ED-POB-77, ED-POB-82), oblikovanje teksta i odlomka. |  |
| 8 | ED-POB-94 | Naslovi, potpisi i opisi uređuju se klikom ondje gdje stoje | dio |  |  | ED-POB-64, ED-POB-76 | Izvor slike upisuje se na listu, polje nema okvir (web#3358). Ostaje: opis slike za čitač zaslona i ulaz tipkovnicom, sada u prozoru „Naslov i izvor”. |  |
| 9 | ED-POB-96 | Fusnota, navod, poveznica i referenca mijenjaju se u prozorčiću uz mjesto | dio |  |  | ED-POB-02, ED-POB-76 | Već radi: tekst fusnote, stranica navoda i „citirano prema”, adresa poveznice. Nedostaje: zamjena izvora navoda i cilja reference. |  |
| 10 | ED-POB-98 | Klik na sadržaj, popise ili grafikon nudi njihove postavke na mjestu | dio |  |  | ED-POB-67, ED-POB-78 | Postoji: premještanje poglavlja, kopiranje sadržaja, „Uredi tablicu”. Nema dubine sadržaja, vrste grafikona ni „Osvježi”. |  |
| 11 | ED-POB-99 | „Pretvori u”: odlomak, naslov, popis, citat, okvir i tablica bez gubitka teksta | dio |  | da | ED-POB-77 | „Pretvori u” radi; upozorenje o gubicima je u izradi. Ostaje: podrijetlo, oblikovanje, navodi i fusnote po ćeliji (ugovor poslužitelja). |  |
| 12 | ED-POB-104 | Traženje alata razumije nazive iz Worda i LibreOfficea i pokaže gdje je alat | ima |  |  | ED-POB-04, ED-POB-76 | Nazivi iz Worda i LibreOfficea u paleti i kosoj naredbi (web#3363); mjesto se pokazuje kao skupina u „Svi alati”. |  |
| 13 | NAR-1 | Sve ponuđene naredbe stvarno rade ili ih nema | ima |  |  |  | Ušlo 27. 12. (#3334): gumb mjesta za tablicu i sliku; ostalo je već bilo u kodu. |  |
| 14 | NAR-2 | Uz naredbu se vide prečac i razlog zašto nije dostupna | dio |  |  |  | Nedavne naredbe na vrhu rade; prečac i razlog su i dalje skriveni. |  |
| 15 | NAR-5 | Desni klik nudi radnje za ono na što se kliknulo | dio |  |  |  | Postoje izbornik za tekst i grafikon na tablici; nema za sliku, navod, fusnotu, naslov i retke tablice. |  |
| 16 | NAR-7 | Sve se može umetnuti kosom naredbom | dio |  |  |  | Dodani naslovi, odlomak i popisi (#2910); formula, kemija, kod, poveznica, znak, prijelom i sadržaj i dalje sivi. |  |
| 17 | NAR-10 | Sitnice: savjet o prečacu, brzo poništavanje, veće mete | dio |  |  |  | Nema savjeta o prečacu. „Mjehurić tek od nekoliko znakova” proturječi ED-ODABIR-KRATKI (dovoljno jedno slovo): taj dio ne graditi bez odluke. |  |
| 18 | EF-192 | Pomoć uz radnju baš tamo gdje se radnja izvodi | ima |  |  |  | Ušlo 27. 12. (#3341): kratka pomoć uz radnje u izborniku uz odabir i u prikazu „Čitanje”. |  |
| 19 | EF-193 | Prazan zaslon kaže koji je sljedeći korak | dio |  |  |  | dio praznih stanja ima uputu; nisam provjerio sve |  |
| 20 | EF-219 | Upoznavanje s aplikacijom može se preskočiti i nastaviti, po ulozi | dio |  |  |  | preskakanje postoji; nastavak od istog koraka nisam našao | EF-237 |
| 21 | IDE-V3 | Uski rub uz tekst s oznakama komentara i nedostajućih izvora | dio |  |  |  | Rub lista postoji (oznake i procjena stranica); potvrditi da pokazuje i mjesta bez izvora. |  |
| 22 | IDE-R3 | Gumb za sljedeće mjesto bez izvora, redom kroz rad | dio |  |  |  | Ima „Sljedeće mjesto” za oznake; dodaj: redom sva mjesta bez izvora. |  |
| 23 | IDE-R13 | Donja traka: riječi, navodi, mjesta za provjeru i komentari | dio |  |  |  | Dijelovi postoje; dodaj: sve četiri brojke zajedno. |  |
| 24 | TEH-143 | Traženje po formulama, simbolima, vrijednostima i oznakama unutar svojih radova | dio | da | da |  | traženje u tekstu, fusnotama i ćelijama; formule i crteži se ne traže; prava po odnosu |  |
| 25 | ED-STUD-MANJE-KONTROLA | Manje gumba na zaslonu i poruka „Za provjeru” na jednom mjestu | provjeriti |  |  |  | „Za provjeru” je i dalje u traci, brojačima i oznakama; broj vidljivih kontrola traži mjerenje u pregledniku. |  |
| 26 | ED-POB-02 | Pregled navoda, fusnote, poveznice i upućivanja prelaskom ili fokusom, bez klika | ima |  |  | ED-OGL-25 | Ušlo 27. 12. (#3332). |  |
| 27 | ED-POB-77 | Klik na ručku ili plus otvara krug s radnjama za taj blok | nema |  |  | ED-POB-13, ED-POB-76, ED-POB-82 | Uzor je prototipovi/editor-krug (27. 12.): krug se otvara klikom na točku. Tekst, prazan redak i ćelija su ED-KRUG-01 i 02; ovdje ostaju ostali blokovi. |  |
| 28 | ED-POB-78 | Drugi krug s pregledom promjene na listu prije potvrde | nema |  |  | ED-POB-77 | Drugi krug i pregled uživo za tekst rade se u ED-KRUG-01; ovdje ostaju okvir i širina slike. |  |
| 29 | ED-POB-79 | Krug po mjeri: student bira svojih pet radnji | nema |  |  | ED-POB-77 |  |  |
| 30 | ED-POB-80 | Umetanje tablice mrežom i blokova na mjestu klika bez prozora | nema |  | da | ED-POB-77 |  |  |
| 31 | ED-POB-82 | Povlačenje jednog ili više blokova uz crtu koja pokazuje mjesto | nema |  | da | ED-POB-13, ED-POB-81 | Bilježi se kao premještanje, ne kao zalijepljeno. |  |
| 32 | ED-POB-83 | Stavke popisa povlače se s podstavkama i mijenjaju razinu | nema |  | da | ED-POB-82 |  |  |
| 33 | ED-POB-84 | Izvor, odložen odlomak ili prilog povuče se iz ploče na list | ima |  | da | ED-POB-82 | Izvor, odložen odlomak i priložena slika dolaze iz ploče na list (web#3373, web#3416, web#3420). |  |
| 34 | ED-POB-97 | Klik na oznaku uz blok mijenja razinu, vrstu, jezik ili oblik popisa | dio |  |  | ED-POB-78 | Ušlo 27. 12. (#3328): broj naslova, znak popisa i ime okvira; jezik koda je već radio. Ostaje: oblik znaka popisa i početni broj, za što zapis rada nema polje. |  |
| 35 | ED-POB-133 | Vlastite kratice koje se razviju u rečenicu i popis zamjena | nema |  | da |  | Umetnuto mora ostati zabilježeno kao umetnuto (pravilo 8). |  |
| 36 | NAR-4 | Jedna naredba ima jedan naziv svugdje | dio |  |  |  | Nazivi naredbi dolaze iz jednog popisa. Ostaje provjera da ga koriste sva mjesta. |  |
| 37 | NAR-8 | Sve površine pune se iz jednog popisa naredbi | nema |  |  |  | Traka, paleta, kosa naredba i desni klik i dalje imaju odvojene popise. |  |
| 38 | NAR-9 | Kratka stalna traka i gumbi prema fazi rada | nema |  |  |  | U obliku: uskladiti s trakom po oglednom radu (vlasnikov vizualni ugovor) prije gradnje. |  |
| 39 | ED-POB-05 | Traženje i zamjena i bez kvačica te u fusnotama | ima |  |  |  |  | EF-50 |
| 40 | ED-POB-81 | Pomicanje, dupliciranje i brisanje bilo kojeg bloka | ima |  | da |  |  |  |
| 41 | ED-POB-102 | Klik između dviju tablica ili slika otvara mjesto za pisanje | ima |  |  | ED-POB-80 | Spojeno (#2931). web#4330: tipkanje se više ne gubi dok je blok odabran. „+” s krugom na tom mjestu ovisi o krugu (drugi zadaci). |  |
| 42 | ED-KRUG-01 | Točka i krug za odabrani tekst na listu | ima |  | da | ED-POB-76 | Točka i krug za odabrani tekst rade po uzoru prototipovi/editor-krug (web#3384, web#3397). Dodir na stvarnom telefonu nije isproban. |  |
| 43 | ED-KRUG-02 | Krug za prazan redak i ćeliju tablice | dio |  | da | ED-KRUG-01 | Ukloni pita gdje je bio pokazivač (web#3407), a krug se otvara i u praznom retku (web#3408, web#3417). U izradi: krug u ćeliji tablice. |  |
| 44 | ED-KRUG-03 | Jedan izbornik umjesto alatne trake i ploča | nema |  |  | ED-KRUG-02 | Uzor: prototipovi/editor-krug. |  |
| 45 | ED-KRUG-04 | Izbor boje kruga | nema |  |  | ED-KRUG-01 | Uzor: prototipovi/editor-krug. |  |

## E3 · Oblikovanje i stranica

**Što se dobije:** Stilovi, popisi, zaglavlja, stupci, okviri i prikazi kakve student zna iz Worda.

**Gotovo kad:** Što se vidi na listu isto je u PDF-u i Wordu.

Ukupno 35: ima 6, dio 14, nema 15, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | ED-POB-69 | Jedan prozor za sve načine prikaza | ima |  |  | ED-POB-68 | Ušlo 27. 12. (#3322): prozor „Prikaz i čitanje” skuplja načine prikaza. Raspored lijevog stupca je ED-POB-68. |  |
| 2 | IDE-V10 | Sličice stranica za skok na stranicu | dio |  |  |  | Ima pregled jedne stranice i skok na broj; dodaj: mrežu sličica. |  |
| 3 | ED-POB-113-SRV | Oblik i boja podcrtavanja se spremaju i izvoze | dio | da | da | ED-POB-64-SRV | Samo obično podcrtavanje. |  |
| 4 | ED-POB-113 | Više vrsta i boja podcrtavanja | dio | da |  | ED-POB-78, ED-POB-113-SRV | Postoji samo obično podcrtavanje. |  |
| 5 | ED-POB-114-SRV | Boja slova se sprema, uvozi i izvozi | nema | da | da | ED-POB-64-SRV | Poslužiteljski dio za ED-POB-114. |  |
| 6 | ED-POB-114 | Boja slova i marker iz iste palete čitljivih boja | dio | da |  | ED-POB-113, ED-POB-114-SRV | Marker (51 boja, brisanje) postoji i ne ide u izvoz; nema boje slova ni zadnje korištene. |  |
| 7 | ED-POB-116-SRV | Kapitalke i razmak slova se spremaju i izvoze | nema | da | da | ED-POB-64-SRV | Poslužiteljski dio za ED-POB-116. |  |
| 8 | ED-POB-116 | Kapitalke, razmak slova i prikaz skrivenih znakova | dio | da |  | ED-POB-116-SRV | U prikazu za pisanje vide se razmaci i krajevi odlomaka; nema kapitalki, razmaka slova ni tabulatora. |  |
| 9 | ED-POB-118-SRV | Svojstva odlomka se spremaju, uvoze i izvoze | dio | da | da | ED-POB-64-SRV | Samo poravnanje i uvlaka (v5). |  |
| 10 | ED-POB-118 | Prored, razmaci, uvlake, obrub i podloga odlomka | dio | da |  | ED-POB-118-SRV | Postoje poravnanje i uvlaka; nema proreda i razmaka po odlomku, prvog retka, viseće uvlake ni obruba. |  |
| 11 | ED-POB-119-SRV | Pravila tijeka teksta prenose se u izvoz | dio | da | da | ED-POB-64-SRV | Samo naslovi se drže uz sljedeći odlomak. |  |
| 12 | ED-POB-119 | Naslov ne ostaje sam na dnu i odlomci se drže na okupu | dio | da |  | ED-POB-118, ED-POB-119-SRV | Prikaz stranica to radi sam; nema postavki po odlomku (drži uz sljedeći, nova stranica). | EF-265 |
| 13 | ED-POB-120-SRV | Oblik i početni broj popisa se spremaju i izvoze | ima | da | da | ED-POB-64-SRV | Oznaka, početni broj i razina popisa čuvaju se i izvoze, a pregled uvoza iz Worda ih čita (srv#2122, srv#2125). Ostaje web, u ED-POB-120; brojenje nije provjereno u pravom Wordu. |  |
| 14 | ED-POB-120 | Popisi s a), (i), 1.1, vlastitim znakom i početnim brojem | dio | da |  | ED-POB-83, ED-POB-120-SRV | Postoje točkasti i numerirani popis i razine; nema oblika, početnog broja, kvačica ni popisa pojmova. |  |
| 15 | ED-POB-122-SRV | Isto rastavljanje u PDF-u i Wordu | nema | da |  |  | Poslužiteljski dio za ED-POB-122. |  |
| 16 | ED-POB-122 | Rastavljanje riječi po jeziku i neprekidivi znakovi | dio | da |  | ED-POB-118, ED-POB-122-SRV | Postoji samo neprekidivi razmak iz hrvatske tipografije; nema rastavljanja ni meke crtice. | EF-266, EF-267 |
| 17 | ED-POB-123-SRV | Zaglavlja i podnožja po odjeljku u izvozu | dio | da | da | ED-POB-64-SRV | Samo broj stranice u podnožju i prva stranica bez njega. |  |
| 18 | ED-POB-123 | Zaglavlje s poglavljem, „stranica X od Y”, parne i neparne, rub za uvez | dio | da |  | ED-FAK-09-ODJELJCI, ED-POB-123-SRV | Postoje broj stranice, numeriranje po dijelovima i zaglavlja iz predloška; ostalo nema. |  |
| 19 | ED-FAK-09 | Odjeljci stranice: svoje zaglavlje, rimski brojevi na početku, položena stranica | dio | da |  |  | Postoje oblik stranice, prekid stranice i položene tablice; odjeljka s vlastitim postavkama nema. |  |
| 20 | ED-POB-68 | Povećanje stranice na širinu ili cijelu stranicu | ima |  |  |  | Ušlo 27. 12. (#3333): „Širina stranice” i „Cijela stranica” u prozoru „Prikaz i čitanje”. |  |
| 21 | ED-POB-70 | Dvije stranice jedna uz drugu | nema |  |  | ED-POB-69 |  |  |
| 22 | ED-POB-71 | Drugi dio istog rada za čitanje uz mjesto pisanja | ima |  | da | ED-POB-69 | Ušlo 27. 12. (#3346): drugi dio istog rada samo za čitanje; student bira ostaje li lijeva ploča otvorena. Zapis se vodi samo iz glavnog uređivača. |  |
| 23 | ED-POB-100 | Kopiranje oblikovanja s jednog mjesta na druga | ima |  |  |  | Ušlo 26. 12.: preuzmi izgled i primijeni ga na drugom mjestu. |  |
| 24 | TEH-117 | Provjera prije tiska velikih formata: crte, sivi tonovi, margine, mjerilo | nema |  |  |  |  |  |
| 25 | ED-POB-101-SRV | Novi redak u odlomku se sprema, uvozi i izvozi | nema | da | da | ED-POB-64-SRV | Poslužiteljski dio za ED-POB-101; rad v4 ga odbija. |  |
| 26 | ED-POB-101 | Shift+Enter radi novi redak unutar odlomka | nema | da | da | ED-POB-101-SRV | Danas otvara novi odlomak. Treba ED-POB-101-SRV. |  |
| 27 | ED-POB-117-SRV | Stilovi odlomka kao pravi stilovi u Wordu i ODT-u | nema | da | da | ED-POB-64-SRV | Poslužiteljski dio za ED-POB-117. |  |
| 28 | ED-POB-117 | Stilovi odlomka: jedna promjena mijenja sve odlomke tog stila | nema | da |  | ED-POB-118, ED-POB-117-SRV | Font i dalje određuje fakultet. Treba SRV dio. |  |
| 29 | ED-POB-121-SRV | Tabulatori i crta se spremaju i izvoze | nema | da | da | ED-POB-64-SRV | Poslužiteljski dio za ED-POB-121. |  |
| 30 | ED-POB-121 | Tabulatori s točkicama i vodoravna crta | nema | da |  | ED-POB-118, ED-POB-121-SRV |  |  |
| 31 | ED-POB-124-SRV | Stupci i brojevi redaka u izvozu | nema | da | da | ED-POB-64-SRV | Poslužiteljski dio za ED-POB-124. |  |
| 32 | ED-POB-124 | Tekst u dva ili tri stupca i brojevi redaka | nema | da |  | ED-POB-123, ED-POB-124-SRV |  |  |
| 33 | ED-POB-125-SRV | Tekstni okvir se sprema, uvozi i izvozi | nema | da | da | ED-POB-64-SRV | Poslužiteljski dio za ED-POB-125. |  |
| 34 | ED-POB-125 | Tekstni okvir uz tekst koji se pomiče i širi | nema | da |  | ED-POB-82, ED-POB-78, ED-POB-125-SRV |  |  |
| 35 | IDE-F7 | Provjera oblikovanja prije predaje | ima |  |  |  | Izgrađeno (provjera oblika i Lekta). |  |

## E4 · Izvori, navodi i literatura

**Što se dobije:** Izvor se dohvati sam, navod i popis slažu se po stilu fakulteta, a povučeni i sumnjivi izvori se jave.

**Gotovo kad:** Pravila su iz stvarnih uputa hrvatskih fakulteta, sa zapisanim izvorom; pogrešan ili nepotpun izvor nikad ne nestane.

Ukupno 61: ima 10, dio 25, nema 26, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | ED-POB-28 | Izvještaj uvoza po zapisu s popravkom i spajanje duplikata | dio |  |  | ED-POB-26, ED-POB-27 | Samo broj uvezenih, duplikata i nepotpunih; duplikat po naslovu i godini, bez DOI-ja i spajanja. |  |
| 2 | ED-POB-106 | Novi izvor odmah stoji na svom mjestu u popisu, a nenavedeni je označen | ima |  |  | ED-POB-105 | Ušlo (#2954, #3356): mjesto, oznaka i izbor nenavedenih izvora pri izvozu. Prije objave weba poslužitelj mora biti barem 1.497.0; s pravim poslužiteljem još nije isprobano. |  |
| 3 | ED-POB-109 | PDF povučen na literaturu postaje izvor s priloženom datotekom | dio |  |  | ED-POB-105 | PDF se ispušta bilo gdje na literaturu i postaje izvor (web#3364). Ostaje: trajan prilog uz izvor (poslužitelj ili spremanje na uređaju). |  |
| 4 | ED-POB-110 | Cijeli popis literature uveze se odjednom i poveže s navodima | dio |  | da | ED-POB-105, ED-POB-28 | Ušlo (#3308, #3318): zalijepljeni popis prepoznaje i brojčane, skraćene i narativne navode. Narativni se navod samo pokazuje, bez povezivanja. Popis iz uvezenog Worda treba provjeriti. |  |
| 5 | OC-347 | Student traži hrvatsku literaturu (Hrčak, CROSBI) iz uređivača | dio |  |  |  | postoje poveznice koje otvaraju vanjsku pretragu; nema rezultata unutar zadatka |  |
| 6 | OC-349 | Uvoz literature, dvostruki unosi i stil citiranja na jednom mjestu | dio |  |  |  | Uvoz, stil i oznaka mogućeg duplikata postoje; spajanje duplikata bez gubitka citata nedostaje (ED-POB-28) |  |
| 7 | IDE-A10 | Uz izvor zapis zašto je uzet i gdje, vidljiv i pri citiranju | dio |  |  |  | Bilješke uz izvor postoje u bilježnici; u prozoru za umetanje navoda nisam ih našao. Dodaj: prikaz bilješke pri citiranju. |  |
| 8 | IDE-R2 | Kod popunjavanja rupe prvo ponuditi izvore iz istog poglavlja | dio |  |  |  | Sada se nude samo zadnje korišteni; dodaj: izvori iz poglavlja. |  |
| 9 | ED-POB-26-SRV | Poslužitelj prima nova polja izvora i nepotpune izvore | dio | da | da | ED-FAK-04-SRV, ED-FAK-05-SRV, ED-FAK-06-SRV | Ušlo 26. 12. (server #2103): nova polja i nepotpuni izvori. Ostaje: stari uvoz izvora i dalje odbija nepotpune unose. |  |
| 10 | ED-POB-26 | Nepotpun izvor ne ispada; polja DOI, ISBN, izdanje, prevoditelj, serija, datum pristupa | dio | da | da | ED-FAK-04-PRAVNI-IZVORI, ED-FAK-05-VRSTE-IZVORA, ED-FAK-06-DOHVAT-IZVORA, ED-POB-26-SRV | Danas 4 vrste s obaveznim poljima; nepotpun zapis se ne uvozi. Nova polja ne postoje. |  |
| 11 | ED-POB-29 | Navod s više izvora, uvodom i dodatkom, bez autora, vrste lokatora | dio | da | da | ED-POB-26 | Poslužitelj gotov 26. 12. (server #2107). Ostaje zaslon. |  |
| 12 | ED-NOV-15-SRV | Poslužitelj prima arhivsku poveznicu izvora | nema | da | da | ED-POB-26-SRV |  |  |
| 13 | ED-NOV-15 | Arhivska poveznica i automatski datum pristupa mrežnom izvoru | dio | da | da | ED-POB-26, ED-NOV-15-SRV | Datum se sam upisuje samo pri uvozu; arhivske poveznice nema. |  |
| 14 | ED-POB-107-SRV | Poslužitelj šalje stil fakulteta i isti koristi u izvozu | dio | da | da | ED-POB-64-SRV | Stil se već šalje, ali izvoz v5 na poslužitelju piše brojčane navode [n] bez obzira na stil. | FAK-4-SRV |
| 15 | ED-POB-107 | Navodi i popis literature po potvrđenom stilu fakulteta | dio | da | da | ED-POB-30, ED-POB-107-SRV | Danas pet stilova (i fusnote); 71 stil iz Lekte nije uveden. Treba ED-POB-107-SRV. | FAK-4, IDE-R9 |
| 16 | ED-POB-108-SRV | Isti red i skupine literature u izvozu u Word, ODT i PDF | nema | da | da |  | Izvoz danas reda izvore po prvom navođenju. Poslužiteljski dio za ED-POB-108. |  |
| 17 | ED-POB-108 | Popis literature ima red i skupine po pravilu stila | dio | da |  | ED-POB-107, ED-POB-108-SRV | Postoji hrvatska abeceda, godina, slova a/b; nema skupina (propisi, presude...) ni čestica prezimena. |  |
| 18 | ED-POB-170-SRV | Pretraga domaćih radova samo po podacima izvora | nema | da | da |  | Poslužiteljski dio za ED-POB-170; prije koda odlučiti odakle podaci. |  |
| 19 | ED-POB-170 | Hrvatske knjige i članci provjeravaju se i na Hrčku i Dabru | dio | da |  | ED-POB-170-SRV | Postoji provjera u Crossrefu; Hrčak i Dabar nisu. Ishod samo „pronađeno/nije pronađeno”. |  |
| 20 | ED-FAK-02 | Više stilova navođenja: MLA, Harvard, ISO 690 i drugi | dio | da |  |  | Danas pet stilova: FPZG, APA, Chicago, IEEE i Vancouver (citation-styles/catalog.ts:11). Koji stilovi prvi, određuju stvarne upute hrvatskih fakulteta. |  |
| 21 | ED-FAK-03 | Bilješke po Chicagu: prvi navod puni, zatim kratki i „isto” | dio | da |  |  | Generator punog, kratkog i ponovljenog navoda postoji; nema oblika Chicago ni popisa uz njega. |  |
| 22 | ED-FAK-05-SRV | Poslužitelj prima i izvozi nove vrste izvora | nema | da | da |  | Zajedno s ED-FAK-04-SRV i ED-POB-26-SRV, jedna promjena oblika. |  |
| 23 | ED-FAK-05 | Još vrsta izvora: arhivska građa, norma, patent, podaci, program, intervju, umjetničko djelo, film i zvuk | dio | da |  |  | Postoje knjiga, članak, mreža i ostalo. |  |
| 24 | EF-155 | Tablica literature: pitanje, metoda, nalaz i ograničenje po izvoru | dio | da |  |  | postoji pregled literature s navodima i potvrdama; nema stupaca pitanje, metoda, nalaz, ograničenje | EF-156 |
| 25 | TEH-18 | Norma se navodi oznakom i člankom kao izvor | dio | da |  |  | opći unos izvora postoji; posebna vrsta „norma” s člankom nije potvrđena |  |
| 26 | TEH-164 | Uz tuđu sliku, nacrt i podatke zapisani autor, licenca i rok uporabe | dio | da |  |  | prilog ima licencu; slika i tablica nemaju; isto traži GR-95 |  |
| 27 | TEH-249 | Upozorenje da je citirani izvor povučen ili ispravljen | dio | da |  |  | Logika i tekstovi postoje (editor/bibliography/existence), ali ih nijedan zaslon ne koristi: spojiti na popis literature. Dodaj: ispravak i preprint s datumom provjere. | IDE-A2, OC-339 |
| 28 | OC-342 | Primarni i sekundarni izvori su označeni | dio | da |  |  | Postoji samo sekundarni navod "prema"; nema oznake vrste izvora ni kriterija |  |
| 29 | V5 | Svaki doslovni navod ima isječak stranice izvora kao potvrdu | dio | da | da |  | Isječak i otisak postoje; dodaj: pokrivenost svih navoda. Ne obećavati „nula izmišljenih citata” kao jamstvo autorstva. |  |
| 30 | IDE-R1 | Bilješka o rupi (mjesto bez izvora) dolazi i na drugi uređaj | dio | da | da |  | Bilješka uz rupu ostaje samo na ovom uređaju; dodaj: spremanje na poslužitelj, vidi samo student. |  |
| 31 | ED-NOV-10-SRV | Poslužitelj čuva isticanja i bilješke na PDF izvorima | ima | da | da |  |  |  |
| 32 | ED-NOV-10 | Isticanja i bilješke u PDF izvoru ostaju na mjestu i idu u bilježnicu | nema |  | da | ED-STU-05, ED-NOV-10-SRV | Poslužitelj to već ima; web sprema samo citat. | EF-96, EF-154 |
| 33 | IDE-R4 | Jedan klik za slaganje navoda u istoj zagradi po stilu | nema |  |  |  | Provjeriti radi li to već sam stil citiranja; ako ne, dodati. |  |
| 34 | ED-POB-112-SRV | Sigurna veza s knjižnicom studenta: dopuštenje, ključ i opoziv | nema | da | da | ED-POB-64-SRV | Poslužiteljski dio za ED-POB-112. |  |
| 35 | ED-POB-112 | Novi izvor iz Zotera ili Mendeleya sam se pojavi u radu | nema | da | da | ED-POB-111, ED-POB-112-SRV | Danas samo ručni uvoz datoteke, bez računa i ključa. Treba ED-POB-112-SRV. |  |
| 36 | ED-FAK-04-SRV | Poslužitelj prima i izvozi pravne izvore | nema | da | da |  |  |  |
| 37 | ED-FAK-04 | Zakoni, presude i drugi pravni izvori s vlastitim poljima i hrvatskim pravnim stilom | nema | da |  |  | Lekta prepoznaje pravni navod u tekstu, ali vrste izvora u radu nema. |  |
| 38 | TEH-19 | Izjava s kojim je vanjskim programom rađen model i što je student sam odlučio | nema | da |  |  | prima i TEH-91 | TEH-91 |
| 39 | TEH-93 | Norma se navodi bez kopiranja njezina teksta, izvadak samo uz licencu fakulteta | nema | da | da |  | potreban ugovor i pravo na izvadak; dio TEH-18 |  |
| 40 | TEH-250 | Ispravan navod tuđe slike ili teksta po licenci i provjera smije li se objaviti | nema | da |  |  |  |  |
| 41 | TEH-254 | Popis hrvatskih javnih izvora podataka s licencama i pripisom | nema | da |  |  | bez preuzimanja mimo uvjeta korištenja |  |
| 42 | GR-44 | Grupa odbacuje izvor uz razlog svakog člana, i manjinski ostaje vidljiv | nema | da |  |  |  |  |
| 43 | GR-90 | Jedan član doda izvor, drugi potvrdi navod u izvorniku | nema | da | da |  | Student već može priložiti dokaz stranice izvora (source-proofs); nedostaje druga osoba | GR-97 |
| 44 | OC-278 | Zadani paket izvora uz zadatak, vidljivo odvojen od studentovih | nema | da |  |  | postoji obvezna literatura kolegija, ne po zadatku |  |
| 45 | OC-337 | Student zapisuje strategiju pretraživanja: baze, pojmovi, datum | nema | da |  |  |  |  |
| 46 | OC-338 | Student bilježi provjeru autora i izdavača izvora | nema | da |  |  |  |  |
| 47 | OC-340 | Upozorenje na mogući predatorski časopis s putem provjere | nema | da |  |  | ne zabranjuje izvor |  |
| 48 | OC-341 | Uz svaki izvor vidi se je li znanstveni, stručni, novinski ili podatkovni | nema | da |  |  |  |  |
| 49 | OC-344 | Uz tvrdnju se vidi lanac do izvornog izvora | nema | da |  |  |  | EF-98, EF-122 |
| 50 | OC-345 | Uz izvor se bilježi financiranje i sukob interesa kad je poznat | nema | da |  |  |  |  |
| 51 | OC-346 | Upozorenje na star izvor prema pravilu kolegija | nema | da |  |  |  |  |
| 52 | OC-350 | Mrtva poveznica ili DOI izvora označeni su studentu prije predaje | nema | da |  |  | postoji provjera postojanja u Crossrefu, ne poveznica |  |
| 53 | V16 | Članak se otvara kroz pretplate fakultetske knjižnice | nema | da |  |  | Uvjet: licence izdavača. |  |
| 54 | ED-POB-27 | Pouzdan uvoz BibTeX zapisa s naglascima, skraćenicama i prezimenima | ima |  |  |  | Rukuje @string, „others” i česticama; month i crossref nisu provjereni. |  |
| 55 | ED-POB-31 | Vlastito oblikovanje navoda bez tuđeg koda pod strogom licencom | ima |  |  |  | Nova polja i navodi s više izvora traže proširenje motora. |  |
| 56 | ED-POB-105 | Izvor se dohvati čim se upiše DOI, ISBN, poveznica, naslov ili referenca | ima |  |  |  | Spojeno (#2951), uključujući nekada neugrađeni quick-citation. | IDE-A1 |
| 57 | ED-POB-177-SRV | Posredni navod se sprema i izvozi | ima | da | da | ED-POB-64-SRV | Polje via već postoji u ugovoru, koracima i izvozu; uvoz iz Worda nije provjeren. |  |
| 58 | ED-POB-177 | Navod iz druge ruke: „citirano prema”, u popisu samo pročitani izvor | ima |  | da | ED-POB-107, ED-POB-177-SRV | Već radi od v3; plan tvrdi da treba novi ugovor. Po želji doraditi oblik riječima „prema…, citirano u” i savjet o izvorniku. | EF-159 |
| 59 | IDE-S10 | Bilješke iz čitanja s brojem stranice, spremne za citiranje | ima |  |  |  | Izgrađeno: bilježnica izvora i čitač PDF-a. |  |
| 60 | IDE-A3 | Vidljivo koji izvori iz literature nisu citirani i obrnuto | ima |  |  |  | Izgrađeno; popis „citirano samo jednom” nije potvrđen. |  |
| 61 | IDE-R14 | Literatura koja se sama usklađuje s tekstom i upozorava | ima |  |  |  | Izgrađeno („Uskladi literaturu”). |  |

## E5 · Tablice, slike i grafikoni

**Što se dobije:** Tablice i slike uređuju se mišem na mjestu, s računima, više vrsta grafikona i tekstom oko slike.

**Gotovo kad:** Spremanje, ponovno otvaranje, Word i PDF daju isti izgled.

Ukupno 47: ima 12, dio 13, nema 22, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | ED-POB-64-SRV | Poslužitelj prima opis slike, širine stupaca, omatanje i izvor grafikona | ima | da | da |  |  |  |
| 2 | ED-POB-64 | Opis slike, širine stupaca, tekst oko slike i izvor grafikona spremaju se u rad | dio |  | da | ED-POB-64-SRV | Oblik rada v5 na webu čuva širine stupaca, tekst oko slike i izvor grafikona (#3042). Radovi se još ne otvaraju u v5, a tekst oko slike u prozoru slike samo je pregled. |  |
| 3 | ED-POB-65-SRV | Word izvoz sa stvarnim širinama stupaca i opisom slike | ima | da |  | ED-POB-64-SRV |  |  |
| 4 | ED-POB-65 | Širine stupaca spremaju se i prenose u Word | dio |  | da | ED-POB-64, ED-POB-65-SRV | Širina se mijenja povlačenjem i sprema u radu oblika v5 (#3298). Nedostaje otvaranje radova u v5. |  |
| 5 | ED-POB-66-SRV | Word i ODT izvoz slike s tekstom oko nje | nema | da |  | ED-POB-64-SRV, ED-POB-65-SRV |  |  |
| 6 | ED-POB-66 | Tekst oko slike sprema se i vidi u radu | dio |  | da | ED-POB-64, ED-POB-66-SRV | Samo pregled, ne sprema se. |  |
| 7 | ED-POB-85 | Odabir više ćelija povlačenjem i tipkama pa jedna radnja za sve | ima |  |  | ED-POB-76 | Na webu od 24. 12. (#2989): povlačenje, Shift+strelice, brisanje, boja, spajanje i kopiranje odabranog. |  |
| 8 | ED-POB-87 | Redci, stupci i širine mijenjaju se mišem na samoj tablici | ima |  |  | ED-POB-65, ED-POB-85 | Na webu od 26. 12. (#3298): premještanje redaka i stupaca, „+” i povlačenje širine. Širina se sprema tek u v5 (ED-POB-65). |  |
| 9 | ED-POB-92 | Slike iz Worda ostaju pri lijepljenju ili se jasno ponudi dodavanje | dio |  | da | ED-POB-91 | Ušlo 26. 12. (#3301): slika ostaje ili se nudi odabir datoteke. Ostaje: slika u ćeliji tablice i proba s pravim Wordom. |  |
| 10 | ED-POB-93 | Izrezivanje i zamjena slike na samom listu | ima |  |  | ED-POB-78 | Ušlo 27. 12. (#3331): izrez i zamjena na samom listu. |  |
| 11 | ED-POB-138 | Gotovi oblici tablice, oblik brojeva i jednake širine | dio |  |  | ED-POB-90 | Postoje zaglavlje, pruge i boja ćelija; nema gotovih oblika, oblika brojeva ni kosih naslova. | IDE-R10 |
| 12 | ED-POB-140 | Više vrsta grafikona s osima, greškama i regresijom | dio |  |  | ED-POB-67 | Postoje samo stupčasti i linijski. | TEH-44, TEH-45 |
| 13 | TEH-43 | Nazivi osi i jedinice grafikona preuzimaju se iz zaglavlja tablice | dio |  |  |  | nazivi serija dolaze iz tablice; jedinice na osima nisu potvrđene |  |
| 14 | IDE-R11 | Provjera tablice: prazne ćelije, broj stupaca, naslov i izvor | ima |  |  |  | Ušlo 26. 12. (#3335): prazne ćelije, broj stupaca, naslov i izvor, samo upozorenje. |  |
| 15 | ED-POB-43 | Popis slika i tablica s kratkim naslovom; jasna poruka kad je tablica prevelika | dio | da | da | ED-POB-42 | Popisi postoje i odbijanje se javlja; nema kratkog naslova ni prijedloga dijeljenja. | TEH-48, EF-83 |
| 16 | ED-NOV-18 | Provjera slika za daltoniste i crno-bijeli ispis; kredit i licenca | dio | da | da | ED-NOV-01 | Izvor slike postoji; nema licence ni provjere boja. | TEH-142, GR-95 |
| 17 | ED-POB-137-SRV | Ponavljanje zaglavlja i bilješke tablice u izvozu | dio | da | da | ED-POB-64-SRV | Ponavljanje postoji u Wordu; bilješki nema. |  |
| 18 | ED-POB-137 | Duga tablica ponavlja zaglavlje, ima „nastavak” i bilješke ispod | dio | da |  | ED-POB-42, ED-POB-137-SRV | Zaglavlje se ponavlja u Wordu; nema prikaza na listu, „nastavak” ni bilješki tablice. |  |
| 19 | ED-POB-143-SRV | Sigurna obrada novih vrsta slika i vektorska slika u izvozu | dio | da | da | ED-POB-64-SRV | Poslužitelj prima PNG, JPEG i SVG (prilozi). |  |
| 20 | ED-POB-143 | Primaju se SVG, PDF, TIFF, HEIC i GIF uz okretanje i svjetlinu | dio | da |  | ED-POB-91, ED-POB-143-SRV | U radu samo PNG, JPEG, WebP. Odluka D-231 nije provjerena. |  |
| 21 | ED-POB-67 | Grafikon se osvježi kad se promijeni njegova tablica | nema |  | da | ED-POB-64, ED-POB-65 |  | TEH-42, EF-41, EF-107, R-36 |
| 22 | ED-POB-86 | Raspon iz Excela ili Worda zalijepi se u ćelije od odabrane nadalje | nema |  | da | ED-POB-85 | Potvrđeno: lijepljenje u ćeliju ide kao običan tekst u jednu ćeliju. Tekst pitanja prije zamjene punih ćelija ne smije koristiti riječ iz rječnika („prepisati”). | TEH-39 |
| 23 | ED-POB-88 | Sortiranje tablice po stupcu te zbroj i prosjek kao upisan broj | ima |  |  | ED-POB-85 | Ušlo 27. 12. (#3321). |  |
| 24 | ED-POB-89 | Podjela tablice na dvije i spajanje dviju tablica | nema |  | da | ED-POB-85 |  |  |
| 25 | ED-POB-91 | Slika se povuče s računala ili zalijepi s Ctrl+V | nema |  | da | ED-POB-64 | Danas samo odabir datoteke; nema obrade ispuštanja ni slike iz međuspremnika. Ulaz mora ostati zabilježen. |  |
| 26 | OC-343 | Slika bez izvora i prava uporabe označena je prije predaje | nema |  |  |  |  |  |
| 27 | ED-POB-42-SRV | Word izvoz poravnanja po stupcu | nema | da | da | ED-FAK-01-SRV, ED-POB-65-SRV |  |  |
| 28 | ED-POB-42 | Poravnanje brojeva po stupcu i vjerna tablica u LaTeXu | nema | da | da | ED-FAK-07-PSEUDOKOD, ED-FAK-08-NUMERACIJA, ED-FAK-10-RTL-JEZICI, ED-POB-42-SRV, ED-POB-65 | Nakon širina stupaca (ED-POB-65). |  |
| 29 | ED-POB-90-SRV | Obrubi tablice se spremaju i prenose u Word i ODT | nema | da | da | ED-POB-65-SRV | Poslužiteljski dio za ED-POB-90. |  |
| 30 | ED-POB-90 | Izbor obruba tablice | nema | da | da | ED-POB-85, ED-POB-90-SRV | Treba ED-POB-90-SRV. |  |
| 31 | ED-POB-136-SRV | Bogat sadržaj ćelije se sprema, uvozi i izvozi | nema | da | da | ED-POB-64-SRV | Poslužiteljski dio za ED-POB-136. |  |
| 32 | ED-POB-136 | U ćeliji se može oblikovati, umetnuti formulu, navod i fusnotu | nema | da | da | ED-POB-85, ED-POB-136-SRV | Ćelija je samo tekst. Treba SRV dio. |  |
| 33 | ED-POB-139-SRV | Izraz ćelije se sprema, a u izvoz ide broj | nema | da | da | ED-POB-64-SRV | Poslužiteljski dio za ED-POB-139. |  |
| 34 | ED-POB-139 | Računi u tablici rada koji se sami osvježe | nema | da |  | ED-POB-88, ED-POB-136, ED-POB-139-SRV | Treba SRV dio. | TEH-38 |
| 35 | ED-POB-141-SRV | Skupina slika u spremanju, popisu i izvozu | nema | da | da | ED-POB-64-SRV | Poslužiteljski dio za ED-POB-141. |  |
| 36 | ED-POB-141 | Više slika u jednoj s potpisima (a), (b), (c) | nema | da |  | ED-POB-82, ED-POB-94, ED-POB-141-SRV | Treba SRV dio. |  |
| 37 | ED-POB-142-SRV | Oznake slike se spremaju i izvoze | nema | da | da | ED-POB-64-SRV | Poslužiteljski dio za ED-POB-142. |  |
| 38 | ED-POB-142 | Strelice, kote, uvećanje i zamućivanje na slici | nema | da | da | ED-POB-93, ED-POB-142-SRV | Treba SRV dio. | TEH-33 |
| 39 | TEH-78 | Slika uzorka s mjernom trakom, oznakama i povećanjem, izvornik netaknut | nema | da |  |  | oznake i mjernu traku daje i ED-POB-142; dodaj: zapisana kalibracija i povećanje |  |
| 40 | IDE-F8 | Grafovi i tablice iz podataka, s izvozom slike | ima |  |  |  | Izgrađeno: stupčasti i linijski graf kao slika u radu. |  |
| 41 | IDE-F11 | Datoteke uz rad kao prilozi | ima |  | da |  | Izgrađeno; ograničenje veličine koje postavlja fakultet nije provjereno. |  |
| 42 | IDE-B7 | Slike se smanjuju pri dodavanju i učitavaju po potrebi | ima |  |  |  | Smanjivanje i učitavanje kad se slika približi mjestu čitanja potvrđeni su u kodu. Dorada: SL-2 i SL-3. |  |
| 43 | SL-1 | Brojač prostora za slike: „iskorišteno 12 od 100 MB” | ima |  |  |  | Ušlo 27. 12. (#3349): „Slike u radu” pokazuje iskorišten prostor. |  |
| 44 | SL-2 | Jače sažimanje slika pri dodavanju, bez vidljivog gubitka | ima |  |  | IDE-B7 | Ušlo 27. 12. (#3349): slike se pri dodavanju jače sažimaju, a lokacija se uklanja. |  |
| 45 | SL-3 | Manja inačica slike za čitanje na ekranu i pamćenje u pregledniku | nema | da | da | SL-2 | Izvornik ostaje za ispis i izvoz. Ista slika ne preuzima se dvaput. Novo na poslužitelju ide na novu rutu. |  |
| 46 | SL-4 | Manje slike u izvezenom Wordu i PDF-u | nema | da | da | SL-2 | Slika se u datoteku stavlja u veličini u kojoj se tiska. Predana datoteka i njezin otisak se ne mijenjaju. |  |
| 47 | SL-5 | Trajno spremište slika i sigurnosna kopija prije objave | nema | da | da |  | Uvjet za objavu: `render.yaml` nema trajni disk, a noćna kopija obuhvaća samo bazu. Odluka o trošku: Daniel, prije objave. Bez nove plaćene usluge bez njegova odobrenja. |  |

## E6 · Formule, kod, crteži i proračuni

**Što se dobije:** Formula bez poznavanja TeX-a, dijagrami i grafovi koji se mogu ponovno urediti, kod koji se ispiše čitljivo.

**Gotovo kad:** Svaki element se sprema kao podatak, a ne kao slika, i radi u izvozu.

Ukupno 25: ima 3, dio 10, nema 12, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | ED-POB-44 | Jasne pogreške u formuli, kopiranje kao LaTeX ili slika, vlastite oznake | dio |  |  |  | Neispravan zapis se vidi; nema mjesta greške, kopiranja ni makroa. | TEH-9 |
| 2 | ED-POB-46 | Isticanje redaka koda, ispis u crno-bijelom i prijelom dugih redaka | dio |  |  | ED-FAK-07-PSEUDOKOD | LaTeX listings s hrvatskim slovima i prijelomom postoji; nema isticanja redaka, teme za ispis ni minted. |  |
| 3 | ED-POB-95 | Formula se mijenja u malom polju uz mjesto s prikazom dok se piše | dio |  |  | ED-POB-76 | Postoji prozor za formulu s prikazom (dvoklik); nema malog polja uz mjesto. |  |
| 4 | ED-POB-145 | Poravnane jednadžbe, sustavi, brojevi (1a) i kretanje kroz matricu | dio |  |  | ED-POB-95 | Ušlo 27. 12. (#3325): poravnate jednadžbe s brojevima (1a) i (1b), tekst među redcima i Tab kroz matricu. Ostaje: isti prikaz u Wordu i ispisu. |  |
| 5 | ED-POB-151 | Strukturne kemijske formule i sheme reakcija na listu | dio |  |  | ED-POB-144 | Postoje samo kemijske formule i reakcije u retku; nema struktura ni SMILES. Licencu biblioteke provjeriti prije koda. | TEH-61 |
| 6 | TEH-8 | Zalijepljena slika formule vodi se kao slika, ne kao formula | dio |  |  |  | slika ostaje slika; nema posebne napomene ni prijedloga da se upiše kao formula |  |
| 7 | TEH-62 | Kemijska jednadžba s provjerom jednakosti atoma i naboja kao pomoć | ima |  |  |  | Ušlo 27. 12. (#3325): prozor formule kaže je li reakcija uravnotežena, kao pomoć bez ocjene. |  |
| 8 | ED-POB-147-SRV | Prošireni popis jezika koda u spremanju i izvozu | dio | da | da | ED-POB-64-SRV | Popis je kratak (isti kao na webu). |  |
| 9 | ED-POB-147 | Svi traženi programski jezici u jednom popisu | dio | da |  | ED-POB-147-SRV | Danas 7 stavki (Python, JavaScript, Java, C/C++/C#, SQL, R, HTML). Treba SRV dio. |  |
| 10 | TEH-4 | Proračun u više poravnatih redaka, mentor komentira pojedini korak | dio | da | da |  | poravnati numerirani koraci postoje; komentar na korak ne postoji (komentar veže samo tekst) |  |
| 11 | TEH-89 | Ćelija koda koja se može ponoviti: podaci, verzije, sjeme i izlaz | dio | da | da |  | pokretanje testova JavaScripta u izoliranom okviru postoji; nema zapisa ulaza, verzija i izlaza; Pyodide je MPL, čeka odluku |  |
| 12 | ED-POB-45 | Vizualni unos formula bez poznavanja TeX-a | nema |  |  | ED-POB-44 | Provjeriti licencu i verziju. | TEH-1, EF-39 |
| 13 | ED-POB-146 | Graf funkcije, skica i dijagram koji se mogu ponovno urediti | nema |  |  | ED-POB-144 |  |  |
| 14 | ED-POB-148 | Kod iz datoteke, usporedba prije i poslije i ispis programa | nema |  | da | ED-POB-147, ED-POB-91 | Umetnuti kod mora imati zapisan izvor. |  |
| 15 | ED-POB-47-SRV | Word izvoz naslova teorema i brojača | nema | da | da | ED-FAK-01-SRV |  |  |
| 16 | ED-POB-47 | Naslov teorema, znak kraja dokaza i izbor brojača | nema | da | da | ED-FAK-07-PSEUDOKOD, ED-FAK-08-NUMERACIJA, ED-FAK-10-RTL-JEZICI, ED-POB-47-SRV |  | TEH-69 |
| 17 | ED-POB-144-SRV | Dijagram se sprema i izvozi kao vektorska slika s opisom | nema | da | da | ED-POB-64-SRV | Poslužiteljski dio za ED-POB-144. |  |
| 18 | ED-POB-144 | Dijagrami koji se crtaju i uređuju na listu | nema | da |  | ED-POB-82, ED-POB-78, ED-POB-144-SRV | Treba SRV dio. | TEH-67 |
| 19 | ED-FAK-07 | Pseudokod i algoritmi s brojem i upućivanjem iz teksta | nema | da |  |  |  |  |
| 20 | GR-136 | Programski kod grupe povezan s repozitorijem i pregledima, bez brojanja redaka | nema | da | da |  |  |  |
| 21 | GR-137 | Proračun s odvojenim pretpostavkama, svaka promjena formule ima autora i razlog | nema | da |  |  |  |  |
| 22 | GR-142 | Koraci dokaza ili crteža s autorom, drugi član provjerava korak | nema | da |  |  |  |  |
| 23 | PRAZ-31 | Crtež opisan u TikZ-u i matematički dijagrami sa strelicama | nema | da |  |  | Prikaz na poslužitelju ili u pregledniku bez izvršavanja tuđeg koda; uz ED-POB-144. |  |
| 24 | TEH-5 | Broj i jedinica pišu se pravilno, s decimalnim zarezom, i u izvozu | ima | da |  |  | dodaj ako treba: izvoz kao posebna LaTeX naredba za količinu; sada se izvozi kao običan zapis |  |
| 25 | TEH-68 | Blok koda s jezikom, bojanjem i primjerima ulaza i izlaza | ima | da |  |  | postoji i pokretanje testova u pregledniku (JavaScript), ED-POB-46/147 šire jezike i bojanje | EF-42 |

## E7 · Lekta i provjere

**Što se dobije:** Jezik, pravila fakulteta, brojke i navodi provjeravaju se dok se piše, uz popravak na mjestu.

**Gotovo kad:** Svaki nalaz vodi na mjesto i kaže odakle pravilo; student ga može odbiti ili isključiti.

Ukupno 32: ima 2, dio 19, nema 11, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | ED-POB-20 | Pravila fakulteta i gramatika provjeravaju se nad tekstom rada dok se piše | dio |  |  | ED-POB-18 | Jezgra radi nad modelom i gramatika po promijenjenom odlomku; iz paketa ulaze samo opseg i obvezni dijelovi. | IDE-B3 |
| 2 | ED-POB-21 | Nalazi podcrtani uz mjesto u tekstu, s popravkom, zanemarivanjem i isključivanjem | dio |  |  | ED-POB-20, ED-POB-06 | Popis, „Nije greška”, isključivanje vrste i neki popravci postoje. Nema podcrtavanja Lekta i gramatičkih nalaza u tekstu. | EF-11, EF-203 |
| 3 | ED-POB-23 | Provjera sažetka i ključnih riječi prema pravilu fakulteta | dio |  |  | ED-POB-20 | Raspon 150 do 300 i 3 do 5 ključnih riječi su fiksni. Nedostaju pravilo fakulteta, usporedba hr i en te ključne riječi kao popis. | EF-74, EF-163, FAK-26, IDE-A9 |
| 4 | ED-NOV-03 | Brojanje po pravilu fakulteta: znakovi, kartice, autorski arak, izjava o broju riječi | dio |  |  |  | Riječi, fusnote i brojanje odabranog postoje. Nedostaju pravilo po profilu, znakovi s razmacima i bez, kartica, arak, izjava. Ne blokira predaju. | IDE-A6 |
| 5 | ED-NOV-09 | Nalazi za statistiku, prejake tvrdnje, jedinice i brojeve | dio |  |  | ED-POB-20 | Postoje preoštra tvrdnja, tvrdnja bez izvora i neslaganje brojki; nema statistike i jedinica. |  |
| 6 | ED-NOV-11 | Upozorenje studentu kad je parafraza preblizu izvoru | dio |  |  | ED-POB-20 | Postoji provjera doslovnih citata i poklapanja niza riječi; nema lokalne provjere parafraze. U obliku: samo studentu, bez postotka i bez riječi „kopirano”. | EF-202 |
| 7 | ED-POB-163 | Savjet o prvom licu navodi pravilo vlastitog fakulteta | dio |  |  |  | Spojeno (#2947): više ne spominje FPZG; potvrđeno pravilo fakulteta iz zadatka još se ne navodi. |  |
| 8 | ED-POB-164 | Bolja hrvatska gramatika iz Lekte, podcrtana u tekstu kad je pouzdana | dio |  |  | ED-POB-21 | Gramatika je samo popis u Pregledu; nema podcrtavanja. Čeka Lektu L5, L6. | EF-12, EF-76, V26 |
| 9 | ED-POB-166 | Svaki nalaz u „Provjeri rad” vodi na mjesto u radu | dio |  |  | ED-POB-21 | Samo nalazi koji nose odlomke imaju mjesto. Čeka Lektu L8. |  |
| 10 | ED-POB-167 | Podcrtavanje i kartica Provjere kažu isto o stilu | dio |  |  | ED-POB-163, ED-POB-20 | Editor ima vlastiti kraći popis; Lektina provjera stila nije uvezena. Čeka L9. | IDE-S11 |
| 11 | ED-POB-168 | Usporedba s vlastitim izvorima: doslovni tekst bez navoda i brojke | dio |  |  | ED-POB-21 | Provjeravaju se samo navodi u navodnicima prema isječcima i bilješkama. U obliku: tekst sučelja ne smije imati „prepisano/kopirano”. | EF-157, IDE-A4 |
| 12 | ED-POB-175 | Savjet kad tablica ili slika nije spomenuta ili objašnjena | dio |  |  | ED-POB-21 | Nespomenuti natpis se već javlja; „samo spomenuta” ne. Čeka L10. |  |
| 13 | ED-POB-176 | Ravnoteža izvora po poglavlju | dio |  |  | ED-POB-21 | Postoji samo „malo navoda”; nema oslanjanja na jedan izvor, starosti ni doslovnih navoda. Čeka L10. | EF-227, IDE-V2 |
| 14 | ED-POB-179 | Popravi u 15 minuta: nalazi poredani po trudu, popravak odjednom | dio |  |  | ED-POB-21, ED-POB-166 | Postoje sitni popravci interpunkcije; nema redoslijeda po trudu ni zajedničkog popravka ostalih nalaza. |  |
| 15 | EF-269 | Tipografski savjet o obliku, bez ikakve oznake o studentu | dio |  |  |  | Pravila postoje (editor/typography-live), ali ih nijedan zaslon ne koristi: spojiti na list. |  |
| 16 | IDE-R17 | Uključivanje savjeta po radu i vrsti (kratice, dugi odlomci) | dio |  |  |  | Vrste savjeta se biraju po korisniku, ne po radu. |  |
| 17 | OC-61 | Mjesta podudaranja s izvorima uz kriterij izvora, bez postotka | dio | da | da |  | izvještaj s isključivanjem postoji; nema veze s kriterijem; riječi iz rječnika se ne smiju koristiti |  |
| 18 | OC-62 | Provjera postoje li citirani izvori, uz kriterij izvora | dio | da |  |  | u obliku: 'pronađeno / nije pronađeno', nikad krivnja; veza s kriterijem i provjera DOI kod nastavnika nisu potvrđene |  |
| 19 | OC-63 | Jezik i pravopis kao kriterij uz Lektine prijedloge | dio | da |  |  | provjere oblika vide se u sažetku; nema veze s kriterijem |  |
| 20 | ED-NOV-04 | Pronalazak osobnih podataka u radu, s odlaskom na mjesto | nema |  |  | ED-POB-21 | Bez automatske izmjene. | EF-197 |
| 21 | ED-POB-171 | Student vidi napredak od zadnje provjere: riješeno, ostalo, novo | nema |  |  | ED-POB-166 | Vidi ga samo student, bez ocjene. |  |
| 22 | ED-POB-173 | Brojke, metoda i nazivi u sažetku slažu se s tekstom rada | nema |  |  | ED-POB-23, ED-POB-165 | Postoji samo opća provjera iste mjere, ne sažetak prema radu. Čeka L10. | EF-161 |
| 23 | ED-POB-174 | Savjet kad se u zaključku prvi put pojavi nešto novo | nema |  |  | ED-POB-21 | Čeka L10. |  |
| 24 | ED-POB-180 | Savjet kad se kroz rad miješaju lice i vrijeme | nema |  |  | ED-POB-164 | Čeka L10. |  |
| 25 | TEH-6 | Provjera slažu li se jedinice u računu, samo kao pomoć | nema |  |  |  | u obliku: savjet studentu, bez ocjene proračuna |  |
| 26 | PRAZ-36 | Latinski nazivi vrsta pišu se kurzivom i provjerava se njihov oblik | nema |  |  |  | Pravilo Lekte, samo savjet. |  |
| 27 | ED-POB-22-SRV | Vlastiti rječnik prati studenta na drugi uređaj | nema | da | da |  |  |  |
| 28 | ED-POB-22 | Vlastiti pravopisni rječnik za stručne riječi i imena | ima |  |  | ED-POB-20, ED-POB-22-SRV | Čuva se samo u pregledniku; prijenos među uređajima je ED-POB-22-SRV. |  |
| 29 | TEH-161 | Upozorenje na zastarjelo izdanje norme, programa, karte ili podataka | nema | da |  |  |  |  |
| 30 | TEH-182 | Rječnik struke kolegija koji nastavnik odobrava, za dosljedne pojmove | nema | da |  |  |  | EF-261 |
| 31 | V25 | Uz engleski pojam predlaže se hrvatski stručni naziv | nema | da |  |  | Uvjet: prava korištenja Strune. |  |
| 32 | ED-POB-165 | Upozori na istu mjeru s različitim brojkama na dva mjesta | ima |  |  | ED-POB-20 | Radi: svako mjesto je nalaz, „Nije greška” ga sklanja. Udjele i zbrojeve po želji proširiti kad stigne L7. | EF-264 |

## E8 · Uvoz i izvoz

**Što se dobije:** Word, PDF, LaTeX i ODT ulaze i izlaze bez gubitka; ako se nešto izgubi, piše što i gdje.

**Gotovo kad:** Povratni uvoz izvezene datoteke daje isti rad; popis izgubljenog je točan.

Ukupno 47: ima 6, dio 14, nema 27, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | ED-POB-33 | LaTeX izvoz sa stvarnim navodima povezanim s popisom izvora | dio |  |  | ED-POB-32, ED-POB-31 | .bib je u paketu, ali navodi su običan tekst i popis je \item, ne \cite. |  |
| 2 | EF-253 | Uvoz PDF-a jasno označen kao rekonstrukcija | dio |  | da |  | uvoz PDF-a postoji i označen je kao uvezeno; nema napomene da je oblik rekonstruiran |  |
| 3 | TEH-37 | Uvoz Excel i CSV tablice s vrijednostima i formulama | ima |  |  |  | Ušlo 26. 12. (#3317). Formula bez spremljene vrijednosti ostaje prazna uz poruku. |  |
| 4 | ED-POB-36-SRV | Poslužitelj uvozi komentare iz Worda i prima veće datoteke | nema | da | da | ED-POB-35-SRV | Prvo odluka o ADR K8 i granici zapisa od 2 MiB; skeniranje datoteke. |  |
| 5 | ED-POB-36 | Uvoz s komentarima, većim datotekama i izvještajem što i gdje je izostalo | dio | da | da | ED-POB-35, ED-POB-36-SRV | Broji izostavljeno po vrsti (i komentare, zaglavlja, okvire). Nema mjesta, komentara ni 10 MB (granica 2 MB). Komentari traže odluku (ADR K8). |  |
| 6 | ED-POB-62-SRV | Poslužitelj potvrđuje puni uvoz bez dvostrukog unosa | dio | da | da |  | appendDocxV4 postoji, ali ga nijedna ruta ne poziva. |  |
| 7 | ED-POB-62 | Uvoz Worda unosi i tablice, slike, formule i fusnote | dio | da | da | ED-POB-62-SRV | Čitanje i pretpregled postoje; potvrda unosi samo tekst. |  |
| 8 | ED-POB-111 | Uvoz literature iz CSL JSON i EndNote XML | dio | da |  | ED-POB-26 | CSL JSON već radi; nedostaje EndNote XML. |  |
| 9 | ED-POB-160-SRV | Označeni PDF s poslužitelja i njegova provjera | dio | da | da |  | Poslužiteljski dio za ED-POB-160. |  |
| 10 | ED-POB-160 | Pristupačan PDF s provjerom prije preuzimanja | dio | da |  | ED-NOV-01, ED-POB-160-SRV | PDF s poslužitelja je PDF/A-2b, ne PDF/UA; nema provjere. Ista ideja kao TEH-251. | TEH-251, IDE-P8 |
| 11 | ED-POB-161-SRV | Oznaka i raspored stranica u PDF-u | nema | da |  |  | Poslužiteljski dio za ED-POB-161. |  |
| 12 | ED-POB-161 | Radna kopija s oznakom „NACRT”, rasponom i dvije stranice na listu | dio | da |  | ED-POB-53, ED-POB-161-SRV | Postoji pregled i ispis PDF-a; nema tih izbora. |  |
| 13 | TEH-53 | Izvoz u Word, PDF i LaTeX iz istog zapisa, uz provjeru povratnog uvoza | dio | da |  |  | izvozi postoje; povratni uvoz svih elemenata nije provjeren testom |  |
| 14 | TEH-252 | Prije izvoza popis što se u formuli izgubi u Wordu | dio | da |  |  | pretvorba u Word formulu postoji; nema izvješća o gubicima |  |
| 15 | OC-411 | Uvoz studenata i grupa iz Merlina s pregledom prije primjene | dio | da | da |  | Uvoz popisa u dva koraka (CSV) postoji; kolegiji i grupe u paketu ne; zaslon nisam provjerio |  |
| 16 | OC-415 | Fakultet vidi što je poslano vanjskom sustavu, kome i kada | dio | da | da |  | Izvozi za Merlin i statusa upisuju trag; nema jedinstvenog dnevnika vidljivog fakultetu |  |
| 17 | FAK-24-SRV | Preuzeti Word i PDF imaju istu naslovnicu, sadržaj, literaturu i izjave kao list | dio | da | da |  | izvoz u pregledniku stavlja naslovnicu fakulteta; poslužiteljske datoteke nisam našao s njom; povezano ED-POB-52-SRV i ED-POB-48-SRV |  |
| 18 | EF-249 | Izvoz članka u znanstvenom zapisu JATS uz provjeru ispravnosti | nema |  |  |  |  |  |
| 19 | EF-250 | Izvoz humanističkog rada u zapisu TEI | nema |  |  |  |  |  |
| 20 | ED-POB-34-SRV | Poslužitelj čita Zotero i Mendeley polja iz Worda | nema | da | da | ED-POB-26-SRV |  |  |
| 21 | ED-POB-34 | Uvoz iz Worda prepoznaje Zotero i Mendeley navode | nema | da | da | ED-POB-26, ED-POB-34-SRV |  |  |
| 22 | ED-POB-35-SRV | Poslužitelj pri uvozu čuva preostalo oblikovanje | nema | da | da | ED-POB-34-SRV, ED-POB-62-SRV | Nadograđuje ED-POB-62-SRV. |  |
| 23 | ED-POB-35 | Uvoz čuva indekse, poveznice, podcrtano, popise i potpise slika | nema | da | da | ED-POB-34, ED-POB-35-SRV, ED-POB-62 | Slike i formule ulaze kroz ED-POB-62. |  |
| 24 | ED-POB-51-SRV | Word izvoz popisa kratica | nema | da | da | ED-FAK-01-SRV, ED-POB-50-SRV |  |  |
| 25 | ED-POB-51 | Popis kratica u PDF-u, Wordu i LaTeXu, i bez zagrade | nema | da |  | ED-FAK-01-WORD-IZVOZ, ED-POB-50, ED-POB-51-SRV | Popis na listu postoji, ne izvozi se. |  |
| 26 | ED-POB-53-SRV | Poslužitelj izvozi odabrani dio rada | nema | da | da | ED-POB-52-SRV |  |  |
| 27 | ED-POB-53 | Ono na zaslonu jednako je PDF-u; izvoz samo jednog poglavlja | nema | da |  | ED-POB-52, ED-POB-53-SRV |  | EF-110, EF-268, EF-291 |
| 28 | ED-NOV-21-SRV | Poslužitelj imenuje datoteku po pravilu repozitorija | nema | da | da | ED-NOV-02-SRV |  |  |
| 29 | ED-NOV-21 | Izvezena datoteka dobiva naziv po pravilu repozitorija | nema | da |  | ED-NOV-02, ED-NOV-21-SRV |  |  |
| 30 | ED-POB-75-SRV | Provjera da izvoz i ponovni uvoz ne gube sadržaj | nema | da |  | ED-POB-62-SRV | Unutarnja provjera kvalitete. |  |
| 31 | TEH-27 | Izvoz sheme u vektorsku i običnu sliku te u zapis za LaTeX | nema | da |  |  | ovisi o TEH-23 |  |
| 32 | TEH-94 | Čitanje skeniranog teksta i tablice uz potvrdu svakog polja | nema | da |  |  | Tesseract je Apache 2.0; rukopisne formule se ne obećavaju |  |
| 33 | TEH-166 | Izvezeni proračun i crtež nose napomenu da nisu ovjereni projekt | nema | da |  |  |  |  |
| 34 | OC-401 | Razmjena popisa, kolegija i ocjena standardom OneRoster | nema | da | da |  |  |  |
| 35 | OC-402 | Izvoz zadatka i rezultata u obliku QTI | nema | da |  |  |  |  |
| 36 | OC-403 | Događaji ocjenjivanja za analitiku fakulteta uz pravnu osnovu | nema | da | da |  |  |  |
| 37 | OC-404 | Zapisi o predaji i povratnoj informaciji u sustav učenja fakulteta | nema | da | da |  |  |  |
| 38 | OC-407 | Podaci o ocjeni studenta na razmjeni preko Erasmus Without Paper | nema | da | da |  |  |  |
| 39 | OC-409 | Vanjski sustav čita rubrike i ocjene s istim ovlastima i dnevnikom | nema | da | da |  | rute postoje samo za vlastito sučelje i LTI |  |
| 40 | OC-410 | Obavijesti sustavu fakulteta o predaji, objavi i žalbi, bez ocjene u poruci | nema | da | da |  |  |  |
| 41 | OC-413 | Isti kriterij i ishod imaju isti identifikator u svim sustavima | nema | da |  |  | kriteriji imaju lokalni id unutar rubrike |  |
| 42 | V15 | Iz rada nastaju pristupačne inačice: EPUB, zvuk i sažetak lakim jezikom | nema | da |  |  | PDF/UA je u ED-POB-160. Sažetak pomoćnikom samo kad je dopušteno. |  |
| 43 | ED-POB-32 | Izvoz popisa izvora (.bib, RIS, CSL JSON), i uz LaTeX paket, s jezikom rada | ima |  |  | ED-FAK-10-RTL-JEZICI |  |  |
| 44 | TEH-152 | Makroi i vanjske veze iz uvezenih datoteka nikad se ne izvršavaju | ima | da | da |  | Word uvoz odbija cijelu datoteku s makroom; u obliku: odbijanje s porukom, a ne tiho uklanjanje |  |
| 45 | TEH-153 | Izvezene tablice ne mogu pokrenuti formulu kad se otvore u Excelu | ima | da | da |  |  |  |
| 46 | OC-412 | Rokovi se sami usklađuju s kalendarom studenta | ima |  | da |  | veza ICS za Google i Outlook; kalendar fakulteta nije zaseban |  |
| 47 | IDE-F2 | Uvoz literature iz Zotera i sličnih programa (BibTeX i RIS) | ima |  |  |  | Izgrađen uvoz datoteka; izravna sinkronizacija sa Zoterom je zasebna ideja (ED-POB-112). |  |

## E9 · Struktura, upućivanja i bilješke

**Što se dobije:** Upućivanja, fusnote, popisi, prilozi, kratice i kazalo sami prate promjene.

**Gotovo kad:** Premještanje poglavlja ne pokvari nijedno upućivanje; pokvareno se odmah javi.

Ukupno 34: ima 2, dio 18, nema 14, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | ED-POB-126 | Referenca klikom na cilj ili upisom @ i natpisa | dio |  |  | ED-POB-40, ED-POB-96 | Referenca se bira iz popisa u prozoru; nema klika na cilj ni @slika. |  |
| 2 | ED-POB-128 | Skok na cilj i povratak; vidi se gdje se tablica ili slika spominje | dio |  |  | ED-POB-126 | Postoji skok na cilj i nalaz za nespomenut natpis; nema povratka ni popisa mjesta spominjanja. |  |
| 3 | ED-POB-134 | Napredno traženje i „Idi na” stranicu, tablicu ili fusnotu | dio |  |  | ED-POB-05 | Postoji traži i zamijeni s cijelim riječima i opsegom; nema zamjenskih znakova, po stilu ni „Idi na”. |  |
| 4 | TEH-3 | Formule se same numeriraju i na njih se upućuje klikom | dio |  |  |  | cilj za uputu na formulu postoji; provjeriti vidljivi broj uz formulu na listu |  |
| 5 | ED-POB-39 | Upućivanje na fusnotu i ploča svih bilješki s uređivanjem | dio | da | da | ED-POB-38 | Postoji samo popis bilješki uz literaturu; nema cilja na fusnotu. Tablica ima običan tekst, pa \footnotemark zasad ne treba. |  |
| 6 | ED-POB-40 | Više oblika upućivanja i popis pokvarenih upućivanja s popravkom | dio | da | da | ED-FAK-08-NUMERACIJA | Jedan oblik; poruka samo na pojedinom mjestu. Nema „sl.”, „na str.” ni popisa. | IDE-A8 |
| 7 | ED-POB-41 | Upućivanje na dokaz, sažetak i priloge; pametni oblik u LaTeXu | dio | da | da | ED-FAK-08-NUMERACIJA, ED-POB-40 | Ciljevi su poglavlja, slike, tablice, formule, ispisi, okviri. Nema dokaza, sažetka, priloga ni cleveref. |  |
| 8 | ED-POB-48-SRV | Word sadržaj kao pravo polje i poglavlja bez broja | dio | da | da | ED-FAK-01-SRV | Sadržaj se generira s PAGEREF, nije TOC polje; „bez broja” nema. |  |
| 9 | ED-POB-48 | Poglavlja bez broja i sadržaj s brojevima stranica | dio | da | da | ED-FAK-08-NUMERACIJA, ED-OGL-24, ED-POB-48-SRV | Sadržaj sa stranicama postoji na listu i u izvozu. Nema izbora „bez broja” za pojedino poglavlje. |  |
| 10 | ED-POB-50-SRV | Poslužitelj čuva nazive kratica uz rad | nema | da | da |  |  |  |
| 11 | ED-POB-50 | Puni nazivi kratica spremljeni u rad i upozorenja o njihovoj uporabi | dio | da | da | ED-POB-50-SRV | Popis i upozorenje na prvu uporabu postoje; nazivi ostaju u pregledniku; nema nekorištenih. | EF-75, EF-167, IDE-A7 |
| 12 | ED-POB-127-SRV | Raspon, više ciljeva i oznaka mjesta kao polja u Wordu | dio | da | da | ED-POB-64-SRV | Obične reference već su polja u Wordu; raspona i oznaka mjesta nema. |  |
| 13 | ED-POB-127 | Referenca na stavku, odlomak, redak; raspon i „vidi gore” | nema | da |  | ED-POB-40, ED-POB-41, ED-POB-127-SRV | Postojeće reference idu samo na naslove, tablice, slike i slične cjeline. Treba SRV dio. |  |
| 14 | ED-POB-129-SRV | Popisi su prava polja u Wordu i ODT-u | nema | da | da |  | Poslužiteljski dio za ED-POB-129. |  |
| 15 | ED-POB-129 | Popisi formula, koda, priloga, propisa i sudske prakse | dio | da |  | ED-POB-43, ED-POB-129-SRV | Postoje popisi tablica i slika na listu. | TEH-22 |
| 16 | ED-POB-131-SRV | Oznake pojmova se spremaju i postaju kazalo u Wordu | nema | da | da | ED-POB-64-SRV | Poslužiteljski dio za ED-POB-131. |  |
| 17 | ED-POB-131 | Kazalo pojmova i imena iz označenih mjesta u tekstu | dio | da |  | ED-POB-131-SRV | Postoji samo uključivanje „Kazala pojmova” kao dijela rada; nema označavanja pojmova ni „vidi”. |  |
| 18 | ED-POB-132-SRV | Polja se spremaju i izvoze | nema | da | da | ED-POB-64-SRV | U izvozu postoji samo polje broja stranice. |  |
| 19 | ED-POB-132 | Polja koja se sama osvježe: datum, naslov, poglavlje, mentor, broj stranica | dio | da |  | ED-POB-132-SRV | Samo naslovnica povlači ustanovu, kolegij i mentora; polja u tekstu nema. |  |
| 20 | ED-FAK-08 | Jednadžbe i teoremi broje se sami, i po poglavlju, a upućivanje prati broj | dio | da |  |  | Upućivanje na formulu postoji; brojanja po poglavlju nema. Povezano s TEH-3 i TEH-137. |  |
| 21 | TEH-137 | Numeriranje po radu ili poglavlju, prilozi vlastitim oznakama, natpis na traženoj strani | dio | da |  |  | prilozi ED-POB-130; numeriranje po poglavlju i mjesto natpisa iz profila nedostaju |  |
| 22 | TEH-146 | PDF s klikabilnim popisima i provjera slomljenih poveznica prije predaje | dio | da |  |  | slomljena uputa vidi se u izvozu; klikabilnost PDF-a nije provjerena; nema provjere vanjskih poveznica |  |
| 23 | ED-POB-13 | Povlačenje poglavlja i blokova mišem ili tipkama | nema |  | da |  | Tipke Alt+Shift+strelice za poglavlja već rade. Izgled i ponašanje: [interaktivni-ekrani](../interaktivni-ekrani/README.md), Karta rada. |  |
| 24 | ED-POB-38-SRV | Word izvoz fusnota s oblikovanjem i navodima | ima | da | da | ED-FAK-01-SRV, ED-POB-26-SRV |  |  |
| 25 | ED-POB-38 | Kurziv, indeks, poveznica i navod iz popisa izvora u fusnoti | dio |  | da | ED-FAK-07-PSEUDOKOD, ED-FAK-08-NUMERACIJA, ED-FAK-10-RTL-JEZICI, ED-POB-29, ED-POB-38-SRV | Prvi dio od tri je ušao: web čita i prikazuje oblikovanu fusnotu (web#3366). Ostaje: pisanje kurziva, podebljanog i poveznice tek nakon objave prvog dijela, zatim navod iz popisa. Indeks i eksponent čekaju ED-POB-182-SRV. |  |
| 26 | ED-POB-135 | Sortiranje odlomaka i stavki popisa | nema |  | da | ED-POB-76 |  |  |
| 27 | TEH-7 | Popis oznaka nastaje sam iz formula i pazi na dosljednost oznaka | ima |  |  |  | Ušlo 26. 12. (#3304). |  |
| 28 | IDE-V8 | Umanjena karta dugog rada sa strane | nema |  |  |  | Izgled i ponašanje: [interaktivni-ekrani](../interaktivni-ekrani/README.md), Karta rada: zaseban ekran, a ne traka sa strane. Odobrio Daniel 26. 12. 2026. Vrijedi naziv stavke; izvorni tekst govori o literaturi i nije dio ovog ekrana. |  |
| 29 | ED-POB-74-SRV | Uvoz i izvoz krajnjih bilješki u Wordu | nema | da | da | ED-POB-38-SRV |  |  |
| 30 | ED-POB-74 | Krajnje bilješke i brojanje fusnota po poglavlju | nema | da | da | ED-POB-38, ED-POB-74-SRV | Samo gdje fakultet traži; uskladiti s Lektom. |  |
| 31 | ED-POB-130-SRV | Prilog kao vrsta poglavlja u spremanju i izvozu | nema | da | da | ED-POB-64-SRV | Poslužiteljski dio za ED-POB-130. |  |
| 32 | ED-POB-130 | Prilozi s vlastitom numeracijom i popisom | nema | da |  | ED-POB-48, ED-POB-130-SRV | Treba SRV dio. |  |
| 33 | TEH-50 | Student upisuje odakle je element; bez upisa stoji podsjetnik, bez bodova | nema | da |  |  | u obliku: činjenica „nije upisano”, bez oznake sumnje |  |
| 34 | ED-POB-182-SRV | Indeks i eksponent u fusnoti na poslužitelju | nema | da | da | ED-POB-38-SRV | Danas prima podebljano, kurziv, poveznicu i navod. |  |

## E10 · Pisanje i razmišljanje

**Što se dobije:** Plan, ciljevi, bilješke i pregled poglavlja pomažu studentu, a vidi ih samo on dok sam ne podijeli.

**Gotovo kad:** Ništa od privatnog ne ulazi u predaju ni nastavniku; provjereno testom.

Ukupno 40: ima 3, dio 17, nema 20, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | ED-POB-59 | Izbor položaja retka, fokus na rečenicu i tihi podsjetnik na odmor | dio |  |  | ED-POB-07 | Pisaći stroj s jednim položajem postoji. U obliku: podsjetnik je običan mjerač na uređaju, ne bilježi pisanje ni stanke. | EF-93 |
| 2 | ED-NOV-20 | Pregled poglavlja kao redovi sa sažetkom i premještanjem | dio |  |  | ED-POB-49 | Premještanje i plan nacrta postoje; nema jednog pregleda sa sažetkom po poglavlju. Bez kartica. | IDE-V1 |
| 3 | ED-POB-172 | Usporedba najavljenog u uvodu s poglavljima i zaključkom | dio |  |  | ED-POB-21 | Postoje zapažanja o hipotezama, pitanju i strukturi; nema usporedbe najavljenih poglavlja i ciljeva. Čeka L10. | EF-164 |
| 4 | EF-31 | Kostur rada složen iz rubrike, s pitanjem za svako poglavlje | dio |  |  |  | Kostur postoji prema profilu fakulteta; dodaj: iz rubrike zadatka i pitanje po poglavlju. |  |
| 5 | EF-100 | Pitanje poglavlja stalno je vidljivo dok se piše | dio |  |  |  | Postoji teza ili pitanje cijelog rada; dodaj: po poglavlju. |  |
| 6 | EF-191 | Popis koraka za prvi rad na oglednom primjeru | dio |  |  |  | postoje savjet o sljedećem koraku i upoznavanje; nema popisa za prvi rad na primjeru |  |
| 7 | V22 | Kad student zapne, uređivač predloži najmanji sljedeći korak | dio |  |  |  | Sljedeći korak iz strukture postoji; ne veže se na zastoj i ne smije ga mjeriti (t. 4). |  |
| 8 | IDE-S2 | Način rada „samo ovo poglavlje” sa skokom na sljedeće što čeka | dio |  |  |  | „Prikaži samo ovo poglavlje” i brzi skok postoje; dodaj: jedna radnja koja otvara sljedeće neriješeno mjesto unutar tog prikaza. |  |
| 9 | ED-NOV-13 | Dvojezični pojmovnik rada s provjerom dosljednosti | dio | da | da | ED-STU-07, ED-POB-50 | Pojmovnik i kratice postoje; nema para hr i en ni provjere dosljednosti. | TEH-138, GR-66, EF-166, EF-298, IDE-F9 |
| 10 | R-123 | Plan rada na početku, promjene s razlogom i usporedba plana s ostvarenim | dio | da | da |  | Nema odobrenja ni razloga promjene. D-234: mentor plan ne vidi; dijeljenje samo na studentov izbor i uz vlasnikovu odluku. | R-184 |
| 11 | EF-168 | Mentorov komentar student pretvara u zadatak za sljedeće pisanje | dio | da |  |  | komentari već postaju stavke dorade; nema veze s ciljem pojedinog pisanja |  |
| 12 | EF-201 | Vježba citata, parafraze i sažetka prije prvog rada | dio | da |  |  | postoji probni zadatak; nema gotovih vježbi citiranja | EF-225, EF-226, EF-235 |
| 13 | GR-47 | Plan riječi po dijelu za dogovor grupe, bez ocjene | dio | da |  |  | Ciljevi po poglavlju i osobni plan postoje; nedostaje dijeljenje plana timu i odgovorni član. Napredak po članu ne prikazivati drugima (§5 t.4, D-63) |  |
| 14 | IDE-S1 | Student vidi koliko je kojeg dana napisao po poglavlju | dio | da |  |  | Ima povijest riječi po danu za cijeli rad i plan po poglavljima; dodaj: po poglavlju kroz dane. U obliku: vidi samo student (D-63), bez brzine i ritma. | EF-8, IDE-V9 |
| 15 | IDE-S8 | Studentov vlastiti popis provjera prije slanja | dio | da |  |  | Postoje osobni koraci i proba predaje; dodaj: vlastiti popis „prije nego pošaljem” koji se ponavlja kod svakog slanja. Popis ne blokira slanje. |  |
| 16 | IDE-F4 | Pretraga kroz sve vlastite radove i bilješke | dio | da | da |  | Pretražuju se samo izvori; dodaj: tekst radova i bilješke, samo vlastito. |  |
| 17 | IDE-V6 | Stablo argumenta: teza, tvrdnje i dokazi | dio | da |  |  | Ima „Nacrt” od prvih rečenica; dodaj: stablo teza–tvrdnja–dokaz (EF-97). |  |
| 18 | ED-POB-49 | Status poglavlja, dublje razine i popis definicija u strukturi | nema |  |  | ED-POB-48 | Teoremi se vide samo u izboru upućivanja. Naslovi idu do 3. razine. |  |
| 19 | ED-POB-115 | Boje kojima student da značenje, skok po njima i čist izvoz | nema |  |  | ED-POB-114 | Marker postoji, ali bez imena značenja i skoka; danas nikad ne ide u izvoz. |  |
| 20 | ED-POB-178 | Moje česte greške: osobni popis samo na uređaju studenta | nema |  |  | ED-POB-164 |  |  |
| 21 | ED-POB-181 | Uz česte mentorove komentare objašnjenje što se traži i pitanja za provjeru | nema |  |  | ED-POB-57 | Bez AI-ja i bez pisanja umjesto studenta. |  |
| 22 | EF-162 | Provjera odgovara li naslov sadržaju rada | nema |  |  |  | u obliku: savjet, naslov se nikad ne prepisuje sam |  |
| 23 | EF-230 | Studentu piše koliko otprilike traje čitanje uputa | nema |  |  |  | u obliku: procjena iz broja riječi, bez mjerenja čitanja |  |
| 24 | OC-302 | Okvirni raspon sati za zadatak iz opsega i vrste | nema |  |  |  | savjet, ne mjerenje studenta (pravilo 4) |  |
| 25 | IDE-V4 | Prsten cilja po poglavlju | nema |  |  |  | Cilj riječi po poglavlju postoji kao oznaka i traka; dodaj: prikaz prstenom (nisko prioritetno). |  |
| 26 | ED-POB-24-SRV | Vlastiti ciljevi po poglavlju prate studenta na drugi uređaj | nema | da | da |  |  |  |
| 27 | ED-POB-24 | Ciljevi po poglavlju i koliko riječi dnevno treba do roka | ima |  |  | ED-POB-24-SRV | Vidi samo student; ne ulazi u predaju (D-63). | IDE-S4 |
| 28 | ED-NOV-14-SRV | Poslužitelj čuva veze među bilješkama | nema | da | da |  |  |  |
| 29 | ED-NOV-14 | Povezane bilješke među odlomcima i izvorima, izvan predaje | nema | da |  | ED-STU-05, ED-NOV-14-SRV |  | EF-95 |
| 30 | EF-170 | Dnevnik odluka: student zapiše zašto je promijenio strukturu ili metodu | nema | da |  |  | u obliku: piše samo student; bez toga nema nikakve posljedice |  |
| 31 | EF-221 | Refleksivni dnevnik s privatnim i podijeljenim dijelom | nema | da | da |  | postoji samo dnevnik prakse; privatni dio nastavnik ne smije vidjeti |  |
| 32 | GR-43 | Vježba štafete: tvrdnja, dokaz, prigovor i zaključak pišu različiti članovi | nema | da |  |  |  |  |
| 33 | GR-129 | Zajednička mapa tvrdnji, dokaza, prigovora i praznina uz odlomke | nema | da |  |  | Spaja se s EF-97 po sadržaju | EF-97, EF-99, EF-123 |
| 34 | GR-186 | Član objasni svoj dio ostalima, a njihova pitanja vode ispravku teksta | nema | da |  |  |  |  |
| 35 | OC-332 | Studentova bilješka o strategiji pisanja prije nacrta | nema | da |  |  |  |  |
| 36 | V33 | Knjižnica dobrih radova fakulteta po metodi | nema | da | da |  | Uz pristanak autora (OC-255). |  |
| 37 | V24 | Zajedničke tihe sesije pisanja, svatko piše svoj rad | nema | da |  |  | Bez uvida u tuđi rad. |  |
| 38 | V49 | Vođeni program diplomskog u 90 dana s fazama i skupinom | nema | da |  |  | Etape postoje (ED-etape), programa nema. Student nikad ne mora platiti za obvezu (t. 15). |  |
| 39 | EF-94 | Student sam zada cilj sesije pisanja, stanka ne znači ništa | ima |  |  |  | Sesije vidi samo student. |  |
| 40 | EF-165 | Popis prijelaza među poglavljima: kraj jednog i početak sljedećeg | ima |  |  |  | postoji u alatima pregleda |  |

## E11 · Verzije, komentari i praćene izmjene

**Što se dobije:** Prijedlog se vidi u samom tekstu i prihvaća po izmjeni; verzije se imenuju i uspoređuju.

**Gotovo kad:** Izmjena uvijek ima autora; Word izvoz čuva praćene izmjene i komentare.

Ukupno 22: ima 5, dio 12, nema 5, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | ED-POB-57 | Komentar na sliku, tablicu, formulu ili bilješku i bolji filtri | dio |  | da | ED-OGL-22 | Poslužitelj ima komentar na blok i naslov; web to ne koristi. Filtri „na vama”, „čeka”, „novo” i po poglavlju postoje. | EF-105 |
| 2 | ED-POB-72 | „Moje izmjene” u samom tekstu od zadnje predane ili pregledane verzije | dio |  |  | ED-OGL-26 | Danas prozor uspoređuje zadnje dvije predaje; nema trenutnog teksta ni oznaka u tekstu. |  |
| 3 | IDE-R6 | Nova runda: samo novi komentari i preskakivanje kroz njih | dio |  |  |  | Filtar „Novo” i krugovi postoje; preskakivanje kroz nove potvrditi. |  |
| 4 | ED-POB-54-SRV | Poslužitelj uspoređuje dvije verzije i čuva naziv i bilješku | ima | da | da |  | Usporedba, naziv i kratka bilješka uz verziju; autor bilješku može obrisati (srv#2113, srv#2117). Ostaje prikaz na webu, u ED-POB-54. |  |
| 5 | ED-POB-54 | Usporedba bilo kojih dviju verzija i imenovane verzije s bilješkom | dio | da | da | ED-OGL-20, ED-OGL-26, ED-POB-54-SRV | Verzije imaju naziv i usporedbu s trenutnom ili među predajama; nema dviju proizvoljnih ni bilješke. | EF-134, R-45, IDE-V7 |
| 6 | ED-POB-55 | Usporedba pokazuje promjene formula, slika, tablica i premještene odlomke | dio | da | da | ED-POB-54 | Premještaje vidi nastavnik; student i atomi u tekstu nemaju isto (pravilo 5: isto za oboje). | TEH-144, EF-139, R-69 |
| 7 | ED-POB-56-SRV | Poslužitelj čuva rokove uz komentar i promjene po autoru | dio | da | da |  | Privatne bilješke postoje; rok uz komentar ne. |  |
| 8 | ED-POB-56 | Rok uz obvezni komentar, privatna bilješka mentora, promjene po danu | dio | da | da | ED-POB-57, ED-POB-56-SRV | Privatne bilješke postoje; nema roka i podsjetnika ni pregleda po autoru i danu (samo poslane verzije). |  |
| 9 | ED-POB-73-SRV | Poslužitelj za umetanje, više odlomaka i Word praćene izmjene | dio | da | da | ED-POB-58-SRV | Prijedlog, prihvat i odbijanje postoje; w:ins i w:del u izvozu nema. |  |
| 10 | ED-POB-73 | Praćene izmjene: prijedlog u tekstu, prihvaćanje po izmjeni, izvoz u Word | dio | da | da | ED-POB-57, ED-POB-72, ED-POB-73-SRV | Postoji prijedlog zamjene u kartici; nema u tekstu, umetanja, više odlomaka ni Worda. | GR-20, EF-127, EF-137, V32 |
| 11 | TEH-106 | Popis komentara s onim što je izmijenjeno, gdje i sa statusom | dio | da | da |  | plan dorade i krugovi postoje; nema stupca „gdje u radu” i zatvaranja po retku |  |
| 12 | TEH-175 | Komentari s vrstom, rokom i ponovnim otvaranjem kad se element promijeni | dio | da | da |  | vrste obavezno, prijedlog, pitanje, pohvala postoje; nema „pogreška” ni ponovnog otvaranja; rok ED-POB-56 |  |
| 13 | IDE-N12 | Povijest jednog odlomka kroz sve runde | dio | da | da |  | Postoji povijest podrijetla odlomka i reprodukcija; prikaz po rundama nije potvrđen. Bez postotaka i oznaka sumnje. |  |
| 14 | ED-POB-58-SRV | Poslužitelj upisuje prave Word komentare na mjesto | nema | da | da | ED-FAK-01-SRV |  |  |
| 15 | ED-POB-58 | Komentari u Wordu po izboru i ispis s marginama | nema | da | da | ED-POB-57, ED-POB-58-SRV | Zadano isključeno; predajna datoteka ih nikad nema. | IDE-N11 |
| 16 | ED-POB-169 | Komentari mentora iz Worda postaju zadaci koje student rješava | nema | da | da | ED-POB-62 | Pri uvozu se komentari samo broje i izostavljaju. Preklapa se s ED-POB-36 (uvoz komentara). Izgled i ponašanje: [interaktivni-ekrani](../interaktivni-ekrani/README.md), Dorada po komentarima. |  |
| 17 | TEH-41 | Komentar na ćeliju ili redak i usporedba tablice po ćelijama | nema | da | da |  | usporedbu po ćelijama pomaže ED-POB-55; komentar na blok ED-POB-57, ali ne na ćeliju |  |
| 18 | TEH-260 | Izvoz mentorovih komentara u otvoren standard čitljiv izvan aplikacije | nema | da | da |  | povjerljivi komentari samo ovlaštenima |  |
| 19 | EF-205 | Pitanje mentoru uz tekst, bez ikakve posljedice po studenta | ima | da |  |  |  |  |
| 20 | IDE-N2 | Usporedba dviju rundi istog studenta | ima |  |  |  | Izgrađeno. |  |
| 21 | IDE-R5 | Vrste komentara: filtriranje i koliko je obveznih otvoreno | ima |  |  |  | Izgrađeno. |  |
| 22 | IDE-R7 | Sažetak „što sam promijenio” po komentaru | ima |  |  |  | Izgrađeno. |  |

## E12 · Alati po struci

**Što se dobije:** Pravo, medicina, jezici, povijest, glazba, društvene znanosti i disertacije dobivaju svoje oblike.

**Gotovo kad:** Za svaku struku postoji ogledni rad koji prolazi pisanje, izvoz i ponovni uvoz.

Ukupno 35: ima 0, dio 7, nema 28, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | ED-POB-153 | Ispis iz SPSS-a, R-a ili Excela postaje tablica po obliku fakulteta | dio |  | da | ED-POB-86, ED-POB-137 | Lijepljenje tablice radi; nema oblika APA ni bilješke o značajnosti. |  |
| 2 | ED-NOV-19-SRV | Word izvoz zaglavlja recenzije | nema | da | da | ED-FAK-01-SRV |  |  |
| 3 | ED-NOV-19 | Blok-citat po pravilu o duljini i zaglavlje za recenziju knjige | dio | da |  | ED-FAK-07-PSEUDOKOD, ED-FAK-08-NUMERACIJA, ED-FAK-10-RTL-JEZICI, ED-NOV-19-SRV | Blok-citat postoji; nema granice duljine ni zaglavlja recenzije. |  |
| 4 | ED-POB-150-SRV | Veličina stranice po odjeljku u izvozu | dio | da | da | ED-POB-64-SRV | Samo A4 uspravno i položeno. |  |
| 5 | ED-POB-150 | Stranice A3, položene stranice i ploče sa slikama | dio | da |  | ED-POB-123, ED-POB-141, ED-POB-150-SRV | Postoje samo položene tablice i slike. |  |
| 6 | TEH-2 | Skup simbola u formulama prema struci i fakultetu | dio | da |  |  | postoji zajednički skup oblika i simbola; nema izbora po profilu fakulteta |  |
| 7 | GR-134 | Vježba sa slučajem: anonimiziran slučaj i potvrda mentora s terena | dio | da | da |  | Dnevnik prakse s potpisom mentora postoji pojedinačno; nema slučaja ni grupe. Bez podataka pacijenta |  |
| 8 | GR-143 | Anketa i intervju: dvoje neovisno kodira, neslaganja se rješavaju dogovorom | dio | da | da |  | Kvalitativno kodiranje i upitnik postoje za pojedinca; nema kodiranja u paru ni neslaganja |  |
| 9 | ED-POB-103 | Vrsta rada i fakultet određuju koji alati stoje prvi | nema |  |  | ED-POB-77, ED-POB-79 | Popis alata po području samo se ispisuje u pravilima; ne mijenja redoslijed alata. |  |
| 10 | ED-POB-156 | Kontrolne liste za medicinske radove uz tekst | nema |  |  | ED-POB-144 |  |  |
| 11 | ED-POB-159 | Notni primjer s potpisom i brojem | nema |  |  | ED-POB-144 | Licencu biblioteke provjeriti prije koda. |  |
| 12 | EF-223 | Predložak tehničkog izvještaja: problem, rješenje, provjera, ograničenja | nema |  |  |  |  |  |
| 13 | ED-NOV-06-SRV | Poslužiteljska podloga za rad od članaka | nema | da | da |  |  |  |
| 14 | ED-NOV-06 | Disertacija od članaka: status objave, doprinos, dozvole | nema | da |  | ED-FAK-07-PSEUDOKOD, ED-FAK-08-NUMERACIJA, ED-FAK-10-RTL-JEZICI, ED-STU-15, ED-NOV-06-SRV | Udio upisuje student kao izjavu; aplikacija ga ne računa. | V39 |
| 15 | ED-NOV-07-SRV | Word izvoz vremenske crte i strukturiranog sažetka | nema | da | da | ED-FAK-01-SRV, ED-NOV-02-SRV |  |  |
| 16 | ED-NOV-07 | Vremenska crta slučaja, izjava o pristanku i sažetak sa zaglavljima | nema | da |  | ED-NOV-02, ED-NOV-07-SRV |  | EF-224 |
| 17 | ED-NOV-08-SRV | Word izvoz mjerenja i etičkog bloka | nema | da | da | ED-FAK-01-SRV, ED-POB-42-SRV |  |  |
| 18 | ED-NOV-08 | Tablica mjerenja s nesigurnošću; etički blok i vremenski plan | nema | da |  | ED-POB-42, ED-NOV-08-SRV |  | TEH-82, TEH-83, EF-200 |
| 19 | ED-NOV-17-SRV | Izvoz plakata na poslužitelju | nema | da | da | ED-FAK-01-SRV |  |  |
| 20 | ED-NOV-17 | Plakat i prezentacijski list rada | nema | da |  | ED-FAK-09-ODJELJCI, ED-NOV-17-SRV |  | TEH-244 |
| 21 | ED-POB-154-SRV | Prijepis i upitnik se spremaju i izvoze | nema | da | da | ED-POB-64-SRV | Poslužiteljski dio za ED-POB-154. |  |
| 22 | ED-POB-154 | Upitnik s ljestvicom i prijepis s brojevima redaka, bez imena | nema | da |  | ED-POB-124, ED-POB-127, ED-POB-154-SRV | Treba SRV dio. |  |
| 23 | ED-POB-155-SRV | Brojevi odlomaka i pravne razine u izvozu | nema | da | da | ED-POB-64-SRV | Poslužiteljski dio za ED-POB-155. |  |
| 24 | ED-POB-155 | Pravni radovi: brojevi odlomaka, članak–stavak–točka i inačica propisa | nema | da |  | ED-POB-120, ED-FAK-04-PRAVNI-IZVORI, ED-POB-155-SRV | Lekta samo provjerava propise; u editoru nema ovih oblika. |  |
| 25 | ED-POB-157-SRV | Glose i primjeri se spremaju i izvoze kao tablica | nema | da | da | ED-POB-64-SRV | Poslužiteljski dio za ED-POB-157. |  |
| 26 | ED-POB-157 | Glose, numerirani primjeri i tipkovnica za IPA | nema | da |  | ED-POB-127, ED-POB-157-SRV | Treba SRV dio. |  |
| 27 | ED-POB-158-SRV | Stihovi, usporedni tekst i aparat u izvozu | nema | da | da | ED-POB-64-SRV | Poslužiteljski dio za ED-POB-158. |  |
| 28 | ED-POB-158 | Stihovi s brojevima, izvornik uz prijevod i kritički aparat | nema | da |  | ED-POB-124, ED-POB-158-SRV | Treba SRV dio. |  |
| 29 | GR-139 | Grupni prijevod po segmentima s prevoditeljem, revizorom i nazivljem | nema | da |  |  | EF-259 do EF-263 spadaju ovamo | EF-259, EF-260, EF-263 |
| 30 | GR-140 | Pravna ili poslovna simulacija s ulogama i odvojenim podnescima | nema | da |  |  |  |  |
| 31 | GR-144 | Poslovni slučaj u kojem preporuka pokazuje na kojim pretpostavkama stoji | nema | da |  |  | Ovamo se spaja OC-172. Sadrži: brief i financijski model odvojeni od preporuke | EF-222, OC-172 |
| 32 | GR-150 | Uz dio interdisciplinarnog rada zapisano je koja struka stoji iza tvrdnje | nema | da |  |  | u obliku: nedostatak potpisa upozorava, ne blokira predaju (§5 t.11); izvorna ideja blokira |  |
| 33 | V40 | Nastavnici pišu vlastite članke u istom uređivaču | nema | da | da |  |  |  |
| 34 | V43 | Isti uređivač za pravne podneske i službene dokumente | nema | da |  |  | Drugo tržište, kasnije; pravni rad studenata pokriva ED-POB-155. |  |
| 35 | PRAZ-33 | Vremenska crta za povijesne radove | nema | da |  |  | Uz ED-POB-144 (dijagrami); ED-NOV-07 pokriva samo crtu slučaja u medicini. |  |

## E13 · Pristupačnost, mobitel, jezici i glas

**Što se dobije:** Editor radi čitačem zaslona, tipkovnicom, na mobitelu, glasom i na više jezika.

**Gotovo kad:** Automatska provjera bez nalaza i ručna provjera s dva čitača zaslona, 360 px i povećanje od 200 %.

Ukupno 50: ima 6, dio 17, nema 23, provjeriti 4.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | ED-POB-06 | Čitač zaslona javlja spremanje, promjene i broj nalaza | dio |  |  |  | Trajne regije stanja za spremanje postoje; nedostaje najava broja Lekta nalaza i radnji nad tekstom. | IDE-P3 |
| 2 | ED-POB-07 | Uređivač dostupan čitaču zaslona, tipkovnici i visokom kontrastu | dio |  |  | ED-POB-06 | Smanjeno kretanje i prisilne boje postoje. Ručni prolaz NVDA i VoiceOver je rad ljudi i nije nađen zapis. | EF-51, EF-229, IDE-P4, IDE-P5, IDE-P10 |
| 3 | ED-POB-08 | Pisanje na mobitelu: tipkovnica ne zaklanja tekst, prozori stanu na uski zaslon | dio |  |  | ED-POB-02 | Praćenje vidljivog dijela postoji. Nedostaje traka iznad tipkovnice i sustavna provjera svih prozora i veličine gumba. | EF-53, IDE-T6 |
| 4 | ED-NOV-01 | Provjera pristupačnosti dokumenta s popravkom | dio |  |  | ED-OGL-21, ED-POB-20 | Postoje naslovi tablica i slika te preskočene razine. Nema alt teksta, zaglavlja tablica, jezika, MathML, ni „Popravi”. | EF-58, EF-108, EF-109, EF-288, OC-318 |
| 5 | ED-NOV-12 | Fraze po struci na engleskom i njemačkom i jezične zamke | dio |  |  | ED-FAK-10-RTL-JEZICI | Podaci postoje, prozor ih još ne nudi. |  |
| 6 | ED-POB-60 | Zapamćeno povećanje, objašnjen razmak za disleksiju, bolje čitanje naglas | dio |  |  | ED-POB-07, ED-POB-68 | Povećanje, hrvatski jezik i pauza postoje; nema tipki za pauzu ni objašnjenja razmaka. Nakon ED-POB-68. | EF-45, IDE-S7, IDE-P1 |
| 7 | ED-STUD-MOBITEL-PRIJELOM | Na mobitelu se tekst prelama i čita bez povećavanja | dio |  |  |  | Prelamanje i 16 px rade do 640 px; tanka oznaka prijeloma stranica nije nađena. |  |
| 8 | NAR-6 | Prečaci rade na hrvatskoj tipkovnici | dio |  |  |  | Alt+M i dvije provjere po fizičkoj tipki postoje; Ctrl+Alt+0–3 nisu riješeni i nije provjereno na stvarnoj tipkovnici. |  |
| 9 | TEH-11 | Na mobitelu tipkovnica simbola, a formula se ne lomi na malom ekranu | dio |  |  |  | izbor simbola u prozoru postoji; prilagodba malom zaslonu nije provjerena |  |
| 10 | TEH-46 | Uz graf opis trenda riječima i tablica podataka | dio |  |  |  | graf nastaje iz tablice koja ostaje u tekstu; nema obaveznog opisa trenda za čitač zaslona | EF-143 |
| 11 | GR-80 | Komentari, prijedlozi, verzije i doprinos dostupni samo tipkovnicom | dio |  |  |  | Redom prolazak kroz komentare postoji; nije provjereno za kartice tima i verzije |  |
| 12 | OC-90 | Ocjenjivanje na mobitelu bez vodoravnog pomicanja | dio |  |  |  | postoji mobilni omot pregleda; na uskom zaslonu nije provjereno |  |
| 13 | OC-311 | Student na prvi pogled nalazi rok, opseg i kriterije | dio |  |  |  | Obavijest ističe rok i opseg; kriteriji su zasebno u uređivaču |  |
| 14 | IDE-P7 | Podsjetnik na opis slike za čitače ekrana, pri dodavanju i prije predaje | dio |  |  |  | Izvoz koristi opis ako postoji, a dodavanje slike traži samo naslov; dodaj: polje opisa i upozorenje (bez blokiranja) (ED-NOV-01, ED-POB-64). |  |
| 15 | IDE-T1 | Čitanje i komentiranje na mobitelu | dio |  |  |  | Postoje prilagodbe za mobitel; dodaj: potpun pogled komentara (ED-STUD-MOBITEL-PRIJELOM). |  |
| 16 | IDE-T5 | Instalacija na uređaj kao aplikacija | dio |  |  |  | Manifest i radnik postoje; ikone su samo vektorske, nema poziva na instalaciju. |  |
| 17 | IDE-T3 | Bilješka fotografijom ili glasom za kasnije | dio | da |  |  | Glasovna bilješka i slikanje ISBN-a postoje; foto bilješka ne. |  |
| 18 | ED-STUD-MOB-RED-STANJA | Na mobitelu se vide stanje spremanja i „Što se bilježi” | provjeriti |  |  |  | Red stanja se prelama do 640 px; prekriva li ga donja traka ili tipkovnica može se utvrditi samo u pregledniku. |  |
| 19 | ED-STUD-KONTROLE-IMENA | Svaka kontrola ima ime i dovoljno veliku metu | provjeriti |  |  |  | Treba prolaz u pregledniku. |  |
| 20 | OC-89 | Ocjenjivanje radi s čitačem zaslona, dobrim kontrastom i tipkovnicom | provjeriti |  |  |  | pristupačnost nije provjerena alatom ni čitačem zaslona |  |
| 21 | IDE-P6 | Provjera da uređivač radi pri povećanju od 200 % | provjeriti |  |  |  | ED-POB-08 pokriva 400 točaka širine; dodaj: 200 % povećanja. |  |
| 22 | EF-286 | Student diktira po dijelovima plana rada | nema |  | da |  | zapis izvora kao diktiranje |  |
| 23 | TEH-131 | Materijali razlikovani bojom i uzorkom, čitljivo i crno-bijelo | nema |  |  |  |  |  |
| 24 | GR-81 | Član se nikad ne označava samo bojom: uz boju idu ime i uzorak | nema |  |  |  | uvjet gradnje kursora (GR-36) |  |
| 25 | GR-86 | Recenzija na mobitelu: jedan odlomak, jedna odluka, velike tipke | nema |  |  |  |  |  |
| 26 | OC-216 | Čitač zaslona i druga pomoć pristupačnosti ne računaju se kao AI | nema |  |  |  | u obliku: rečenica u pravilima zadatka i izjavi |  |
| 27 | IDE-B10 | Način za slabija računala bez animacija i ukrasa | nema |  |  |  | Poštivanje smanjenog kretanja postoji; dodaj: ručni prekidač. |  |
| 28 | IDE-T10 | Način samo za čitanje na posuđenom ili javnom uređaju | nema |  | da |  | U obliku: ne pohranjuje rad na uređaj; prijava i dalje samo AAI@EduHr. |  |
| 29 | ED-FAK-10 | Pisanje zdesna nalijevo (arapski, hebrejski) i pisma: ćirilica, grčki, kineski, japanski | nema | da |  |  | Zaštita od skrivenih znakova smjera mora ostati. |  |
| 30 | EF-242 | Izgovoreni tekst čuva se odvojeno od dotjeranog | nema | da | da |  | zvuk se ne čuva dulje od potrebe; bez biometrije | EF-243 |
| 31 | EF-245 | Nastavnik olovkom piše po radu i prije potvrdi je li to komentar | nema | da |  |  |  |  |
| 32 | EF-262 | Ponuda ranijih prijevoda samo iz vlastitog rada | nema | da |  |  |  |  |
| 33 | TEH-95 | Pisanje olovkom na tabletu s prijedlogom oblika koji student prihvaća ili odbija | nema | da | da |  |  | EF-246, EF-287 |
| 34 | TEH-139 | Dvojezični natpisi i sažetak; decimalni zarez ili točka mijenja se samo u izvozu | nema | da |  |  |  |  |
| 35 | TEH-183 | Prijevod tehničkog rada koji čuva formule i brojeve, kao nova verzija | nema | da | da |  | samo ako zadatak dopušta AI pomoć, uz zapis podrijetla (PRODUCT §5.8 i 13) |  |
| 36 | GR-79 | Čitljiv popis tko je što promijenio od zadnjeg čitanja, i za čitač ekrana | nema | da | da |  | u obliku: samo poslane verzije ili vlastiti pogled tima; paziti §5 t.7 (međustanja) |  |
| 37 | GR-83 | Bilješke ostaju na jeziku člana, a prijevod nosi ime prevoditelja i izvornik | nema | da | da |  |  |  |
| 38 | GR-84 | Titlovi i prijepis za zvučne i video priloge grupe, s autorom i ispravcima | nema | da |  |  |  |  |
| 39 | OC-225 | Rubrika na više jezika s označenom mjerodavnom verzijom | nema | da |  |  |  |  |
| 40 | OC-226 | Prijevod opisa razina objavljuje se tek nakon stručne potvrde | nema | da |  |  |  |  |
| 41 | OC-236 | Rječnik kriterija za jezike regije uz lokalnu provjeru | nema | da |  |  |  |  |
| 42 | OC-305 | Upute zadatka i kao zvuk ili video s titlovima | nema | da |  |  |  | EF-209 |
| 43 | OC-309 | Rubrika i u jednostavnom jeziku, s istim kriterijima | nema | da |  |  |  |  |
| 44 | V10 | Hrvatska i engleska verzija uz sebe, s oznakom zastarjelog odlomka | nema | da |  |  | Sažetak na dva jezika je u FAK-27; prijevod pomoćnikom samo kad zadatak dopušta. |  |
| 45 | EF-73 | Jezik rada bira se odvojeno od jezika sučelja | ima |  |  |  |  |  |
| 46 | TEH-10 | Čitač zaslona čita formulu kao matematiku | ima |  |  |  |  | EF-141 |
| 47 | OC-313 | Razine rubrike razlikuju se bez boje, oznakom i redoslijedom | ima |  |  |  | i statistika ima tekstualne brojke (RubricAnalytics.tsx:89) |  |
| 48 | OC-314 | Student prilagođava veličinu teksta prikaza bez promjene opisa | ima |  |  |  | razmak redaka za opise razina nisam provjerio |  |
| 49 | IDE-S12 | Tamni list i veći font samo za čitanje, bez promjene predanog | ima |  |  |  | Izgrađeno. |  |
| 50 | IDE-F5 | Diktiranje teksta | ima |  | da |  | Izgrađeno na vlastitom poslužitelju, ne preko preglednika (dictation-v1). |  |

## E14 · Pravila fakulteta i predlošci

**Što se dobije:** Rad se otvori s naslovnicom, dijelovima, stilom i izjavama vlastitog fakulteta.

**Gotovo kad:** Za svaki fakultet piše izvor pravila i datum; gdje pravila nema, to piše, a ne podmeće se tuđe.

Ukupno 51: ima 4, dio 22, nema 25, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | ED-POB-30 | Stilovi navođenja potvrđeni s fakultetom i pravilan popis literature | dio |  |  | ED-FAK-02-CITATNI-STILOVI, ED-FAK-03-CHICAGO-BILJESKE | Stavke „derived” čekaju potvrdu (rad ljudi); nema zamjene ponovljenog autora ni izbora sortiranja. |  |
| 2 | ED-POB-52-SRV | Poslužitelj primjenjuje margine, font, prored i brojeve stranica fakulteta | ima | da |  | ED-FAK-01-SRV | Naslovnica iz profila nije posebno provjerena. |  |
| 3 | ED-POB-52 | Oblik fakulteta jednak u PDF-u, Wordu i LaTeXu | dio |  |  | ED-FAK-09-ODJELJCI, ED-POB-52-SRV | Word i PDF slijede profil; LaTeX ima fiksne margine 2,5 cm. | EF-82, EF-84 |
| 4 | FAK-5-SRV | Svaka uloga dobiva svoj fakultet bez postavke administratora | ima | da |  |  |  |  |
| 5 | FAK-5 | Znak, naziv i pozdrav fakulteta za sve uloge | dio |  |  |  | znak i naziv na zaslonu učitavanja postoje; nisam ih našao u bočnoj traci |  |
| 6 | FAK-6-SRV | Predlošci rada primaju stil važećeg fakulteta | dio | da | da |  | predložak može birati stil ili ga naslijediti; pravila ustanove i stare rute primaju samo fpzg |  |
| 7 | FAK-6 | Obrazac predloška rada bez zadanog tuđeg fakulteta | dio |  |  |  | nudi „od ustanove”; dodaj: stil fakulteta unaprijed postavljen i vidljiv |  |
| 8 | FAK-20 | Naslovnica na listu iz predloška fakulteta, popunjena sama | dio |  |  |  | predložak i podaci rade; na listu ne piše odakle je raspored ni što nedostaje | IDE-R12 |
| 9 | FAK-21 | Rad se odmah otvara s naslovnicom, sadržajem i literaturom | dio |  |  |  | naslovnica se prikazuje sama; sadržaj je i dalje izbor studenta |  |
| 10 | FAK-25 | Uz naslovnicu list nema suvišno zaglavlje ni poruku o slanju | dio |  |  |  | naslov lista se skriva; ostatak zaglavlja i poruku nisam potvrdio |  |
| 11 | EF-10 | Naslovnica i struktura rada same prema fakultetu s AAI prijave | dio | da |  |  | Isto kao FAK-3 i FAK-20; vidi ED-POB-52. Kostur iz profila postoji, naslovnica se ne slaže sama po fakultetu s prijave. |  |
| 12 | EF-208 | Kratak sažetak pravila jednostavnim riječima i poveznica na pravilnik | dio | da |  |  | postoji sažetak na oglednim podacima; treba iz stvarnog profila fakulteta |  |
| 13 | TEH-148 | Uz zadatak je zaključana verzija pravila i predloška fakulteta | dio | da | da |  | rubrika i pravila imaju verzije; zaključavanje predloška uz zadatak nije potvrđeno | EF-234 |
| 14 | OC-283 | Student prije pisanja vidi uvjete: izvore, suradnju, AI razinu i vrijeme | dio | da | da |  | Obavijest nosi rok, opseg i dopuštenu uporabu pomoćnika; izvori i suradnja nisu zasebni uvjeti |  |
| 15 | OC-284 | Opseg rada s rasponom, obrazloženjem i objavljenim pravilom prekoračenja | dio | da |  |  | Raspon postoji i upozorava, ne blokira (18. 12.); nema obrazloženja. Sukob: OC-44 traži blokadu ispod minimuma |  |
| 16 | V2 | Javni registar pravila fakulteta koji mogu čitati i drugi alati | dio | da |  |  | Pravila su unutar aplikacije (Lekta profili); javnog registra nema. |  |
| 17 | V46 | Javna oznaka fakulteta s provjerenim pravilima | dio | da |  |  | Stanje profila vidi korisnik; javne oznake nema. |  |
| 18 | IDE-F3 | Predlošci po fakultetu i vrsti rada s obveznim dijelovima | dio | da |  |  | Postoje predložak vrste rada i kostur rada; dodaj: provjera da obvezni dijelovi postoje, uz upozorenje, bez blokiranja predaje. |  |
| 19 | IDE-A5 | Predlošci strukture (uvod, metode, rezultati, rasprava) po disciplini | dio | da |  |  | Postoji kostur rada i upozorenje na nedostajuće dijelove; dodaj: predlošci po struci koje uređuje fakultet (EF-198). |  |
| 20 | IDE-U1 | Fakultet uređuje pravila rada (rokovi, opseg, AI) bez programera | dio | da | da |  | Fakultet uređuje vrste rada i postavke; oblikovanje dolazi iz Lekte i samo se čita (C-55, D-117). U obliku: urediva pravila rada, ne oblik. |  |
| 21 | IDE-U4 | Kalendar ispitnih rokova koji sam postavlja rokove radova | dio | da |  |  | Postoje prijedlozi rokova koje administrator potvrđuje; automatsko postavljanje rokova radova nisam potvrdio. U obliku: s potvrdom čovjeka. |  |
| 22 | FAK-3-SRV | Za svaki rad uvijek se zna koja pravila vrijede i odakle su | dio | da | da |  | postoje postavka ustanove i studentov izbor po radu; nema automatskog izbora po domeni i vrsti rada, ni jedne zajedničke funkcije |  |
| 23 | FAK-3 | Zahtjevi i kostur rada prema pravilima vlastitog fakulteta | dio | da |  |  | format stranice i provjere čitaju Lektin profil; zahtjevi i kostur još koriste izmišljene profile |  |
| 24 | FAK-22-SRV | Početni dijelovi rada i izjava fakulteta i bez predloška nastavnika | nema | da | da |  |  |  |
| 25 | FAK-22 | Novi prazan rad otvara se već s dijelovima i izjavom | dio | da |  |  | kostur se umeće ručno, iz izmišljenih profila |  |
| 26 | ED-NOV-16 | Upozorenje kad vrsta izvora nije dopuštena prema uputama fakulteta | nema |  |  | ED-FAK-04-PRAVNI-IZVORI, ED-FAK-05-VRSTE-IZVORA | Prvo provjeriti ED-FAK-04 i 05. Upozorava, ne blokira. |  |
| 27 | FAK-19 | Uz naziv fakulteta uvijek piše sveučilište | nema |  |  |  |  |  |
| 28 | FAK-28 | Kad prijevod nije dopušten, engleski dio ostaje prazan uz razlog | nema |  |  |  |  |  |
| 29 | PRAZ-26 | Posveta, zahvala i životopis kao gotovi dijelovi rada | nema |  |  |  | Samo gdje ih fakultet traži ili dopušta. |  |
| 30 | TEH-21 | Predložak proračunskog elaborata iz pravila fakulteta | nema | da |  |  |  |  |
| 31 | TEH-149 | Predložak i skup simbola prenose se među kolegijima uz vidljivog autora i izmjene | nema | da |  |  |  |  |
| 32 | TEH-184 | Održavanje predložaka i simbola s vlasnikom, verzijom i probom prije objave | nema | da |  |  |  |  |
| 33 | TEH-246 | Identifikatori osobe, ustanove i objavljenog rada u metapodacima uz provjeru oblika | nema | da | da |  | ne izmišljati identifikator; vlasništvo ORCID-a samo kroz njihovu prijavu, ne kao prijava u Ducturu |  |
| 34 | OC-304 | Pravila kasne i ponovne predaje programa na jednom mjestu | nema | da |  |  |  |  |
| 35 | OC-319 | Uz zadatak piše što je prilagođeno i kome se obratiti | nema | da |  |  | bez otkrivanja dijagnoze (uz OC-80) |  |
| 36 | OC-351 | Pravilo kolegija o ponovnoj uporabi vlastitog teksta | nema | da |  |  | EF-160 treba spojiti ovamo | EF-160 |
| 37 | V41 | Iz PDF pravilnika nastaje nacrt pravila koji čovjek potvrdi | nema | da |  |  | Čovjek potvrđuje svako pravilo s brojem stranice. |  |
| 38 | V42 | Paket za novu državu: pravopis, stilovi citiranja, repozitorij | nema | da |  |  |  |  |
| 39 | V44 | Članak spreman za predaju časopisu prema njegovim uputama | nema | da |  |  |  |  |
| 40 | V38 | Pravila dvaju sveučilišta odjednom za zajednički rad | nema | da |  |  |  |  |
| 41 | IDE-U2 | Fakultetski rječnik dopuštenih izraza po struci | nema | da |  |  | Ne smije otvoriti put zabranjenim riječima sučelja (PRODUCT §5). |  |
| 42 | FAK-7-SRV | Operater dodaje fakultet izborom iz popisa, podaci se popune sami | nema | da |  |  |  |  |
| 43 | FAK-7 | Operater izabere fakultet i ne upisuje domenu ni naziv | nema | da |  |  |  |  |
| 44 | FAK-9-SRV | Fakultet ima svoju boju s dobrim kontrastom | nema | da |  |  |  |  |
| 45 | FAK-9 | Boja fakulteta kao naglasak, podloga ostaje papir i grafit | nema | da |  |  |  |  |
| 46 | FAK-11 | Kad fakultet ima više pravila, odlučuje studij; student bira jednom | nema | da |  |  | studentov izbor drugih pravila po radu postoji, ali nije po studiju |  |
| 47 | FAK-23-SRV | Osoba sama bira oblik student ili studentica, mentor ili mentorica | nema | da | da |  |  |  |
| 48 | FAK-23 | Naslovnica i izjave koriste izabrani oblik i odobreni naslov | nema | da |  |  |  |  |
| 49 | FAK-26-SRV | Za svaki fakultet zapisano traži li sažetak, gdje i koliko dug | nema | da | da |  |  |  |
| 50 | FAK-1-SRV | Aplikacija iz AAI prijave zna kojem fakultetu osoba pripada | ima | da | da |  | koristi ga profil korisnika; potpunost svih 132 sastavnica nisam prebrojao |  |
| 51 | FAK-2-SRV | Dostupna su pravila svih fakulteta koja postoje | ima | da |  |  |  |  |

## E15 · AI pomoć i izjava

**Što se dobije:** Pomoćnik pita i objašnjava kad zadatak dopušta, a izjava se složi iz stvarno korištenog.

**Gotovo kad:** Bez dopuštenja zadatka pomoćnika nema; nema bodova ni postotka.

Ukupno 28: ima 3, dio 13, nema 12, provjeriti 0.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | IDE-F6 | Dva jezika jedan uz drugi i pomoć pri prijevodu kad zadatak to dopušta | dio |  |  |  | Ima prijevod ulomka i sažetka preko asistenta; dodaj: prikaz jezika usporedno (FAK-27). Samo kad zadatak dopušta AI. |  |
| 2 | TEH-56 | Pravila kolegija o AI pomoći vrijede i za crteže i formule, uz izjavu | dio | da | da |  | izjava i pravilo postoje za rad; ne po tehničkom elementu; AI samo kad zadatak dopušta |  |
| 3 | TEH-163 | Izjava o AI pomoći po elementu: alat, verzija, što je napravljeno i kako provjereno | dio | da | da |  | izjava o alatima postoji za rad, ne po elementu |  |
| 4 | TEH-248 | Nacrt izjava uz rad iz zapisanog: podaci, financiranje, doprinos, AI | dio | da | da |  | izjava studenta postoji; ostale izjave i sastavljanje iz zapisa ne postoje | EF-273 |
| 5 | GR-16 | Svaki član daje izjavu o AI-ju za svoj dio, a zbirna se složi sama | dio | da | da |  | Zapisi prijenosa iz asistenta vežu se uz člana; izjava je samo jedna, nositeljeva (docs/contracts/work-team-v1.md, 'Predaja tima'). Nedostaje izjava po članu i dijelu | GR-17 |
| 6 | GR-98 | Izjava o pomoći izvana po vrsti (instruktor, tvrtka, obitelj, kolega), bez privatnih detalja | dio | da | da |  | Izjava postoji s vrstama lektura, sadržaj, drugo i opisom; nedostaje tko je pomogao i izjava po članu |  |
| 7 | GR-153 | AI sugovornik u ulozi kritičara ili prvog čitatelja, ne piše u rad | dio | da | da |  | Asistent i vježba obrane postoje za pojedinca, u granicama razine zadatka; nema grupnog prostora rasprave ni uloga kritičara metode |  |
| 8 | GR-158 | Svaki član navede AI alate izvan aplikacije i svrhu, bez razgovora | dio | da | da |  | Popis vanjskih alata postoji u izjavi; kod zajedničkog rada vrijedi samo nositeljeva |  |
| 9 | GR-159 | Dopuštena razina AI-ja može biti različita po fazi zadatka, vidljivo prije početka | dio | da | da |  | Razina je po kolegiju i zadatku; po fazi nema. Razina se nakon potvrde ne smije proširiti (§5 t.14) |  |
| 10 | OC-217 | Prije vanjskog AI alata student dobiva napomenu o privatnosti | dio | da | da |  | Upozorenja nema. Kod danas sprema i priloženi ispis razgovora iz vanjskog alata (sadržaj), suprotno "samo izjava": treba odluka i osnova | EF-274 |
| 11 | OC-223 | Student navodi alat ili model samo ako to pravilo fakulteta traži | dio | da | da |  | Polje vanjskih alata postoji uvijek, ne ovisi o pravilu; model nije zasebno polje |  |
| 12 | FAK-10-SRV | Tekst o uporabi alata dolazi od vlastitog fakulteta | nema | da |  |  |  |  |
| 13 | FAK-10 | Tekstovi o uporabi alata bez naziva tuđeg fakulteta | dio | da |  |  | tekst i dalje navodi FPZG čl. 8 svima |  |
| 14 | FAK-27-SRV | Prijevod sažetka samo kad zadatak to dopušta | dio | da | da |  | svrha prijevod postoji; dodaj: poseban put za sažetak i ključne riječi bez imena |  |
| 15 | FAK-27 | Engleski sažetak pojavljuje se uz hrvatski i ulazi u rad kad ga student potvrdi | nema | da | da |  |  | EF-178, EF-290 |
| 16 | EF-204 | Primjer izjave o uporabi pomoćnika za svaku dopuštenu razinu | nema |  |  |  |  |  |
| 17 | EF-35 | Kad student zapne, pomoćnik postavlja pitanja umjesto da piše | nema | da |  |  | Samo kad zadatak dopušta AI (t. 13). Pomoćnik i smjernice postoje, ovaj način ne. |  |
| 18 | EF-36 | Vježba s protuprimjerom umjesto gotovog teksta | nema | da |  |  | Samo kad zadatak dopušta AI. Srodno GR-155 (grupna provjera). Izgled i ponašanje: [interaktivni-ekrani](../interaktivni-ekrani/README.md), Vježba na primjeru. |  |
| 19 | EF-126 | Student prvo sam kaže što ne valja, pa tek onda dobiva prijedlog pomoćnika | nema | da |  |  | Samo kad zadatak dopušta AI. |  |
| 20 | GR-96 | Zajednički upit AI pomoćniku: tko je pitao, što je grupa uzela i zašto | nema | da | da |  | u granicama razine zadatka (§5 t.13); bez postotka i bez procjene člana | GR-155, GR-160 |
| 21 | GR-156 | AI sažetak sastanka samo uz pristanak svih, član ga ispravi prije spremanja | nema | da | da |  | traži GR-61; u obliku: samo kad zadatak dopušta AI |  |
| 22 | GR-157 | Vježba sa simuliranim klijentom ili ispitanikom, uvijek jasno označena | nema | da | da |  | simulacija nije izvor u radu |  |
| 23 | OC-48 | AI pomoćnik studentu daje povratnu informaciju po kriteriju, bez bodova | nema | da |  |  | u obliku: samo studentov pomoćnik kad zadatak dopušta; nema bodova ni predviđanja ocjene | OC-218 |
| 24 | OC-222 | Promjena AI pravila usred kolegija ne vrijedi unatrag za započete radove | nema | da | da |  | provjeriti uz pravilo 14 i verzije zadatka; razine fakulteta se samo povlače, ne mijenjaju mapiranje | EF-54 |
| 25 | V18 | Pomoćnik odgovara samo iz studentovih PDF-ova, s brojem stranice | nema | da | da |  | Samo kad zadatak dopušta AI; ne piše rad. |  |
| 26 | EF-55 | Student vidi koliko mu je upita pomoćniku ostalo prije nego ga potroši | ima |  |  |  |  |  |
| 27 | EF-278 | Uputa skrivena u radu ili izvoru ne upravlja pomoćnikom | ima | da | da |  | pravilo 16 |  |
| 28 | OC-215 | Student koji ne koristi AI ima isti rok, rubriku i povratnu informaciju | ima |  |  |  | Sustav AI nigdje ne traži; ne smije se uvesti postavka koja bi ga tražila (pravilo 15) |  |

## E16 · Predaja, potvrda i čuvanje

**Što se dobije:** Jedan zaslon kaže je li rad spreman; predani rad ostaje točan i dostupan i poslije studija.

**Gotovo kad:** Tehnička greška ne sprječava predaju; raspon riječi samo upozorava (odluka od 18. 12.).

Ukupno 55: ima 6, dio 26, nema 21, provjeriti 2.

| Red | Oznaka | Što korisnik dobije | Stanje | Srv | Krit. | Ovisi o | Napomena | Uključuje |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | ED-POB-25 | Jedan zaslon „spremno za predaju” s popisom svega otvorenog | dio |  | da | ED-POB-20, ED-STUD-PRIJE-PREDAJE | Postoje mjesta za kasnije, otvoreni komentari, izjava i opseg. Nedostaju Lekta nalazi, pokvarene reference, prazne slike. Upozorava, ne blokira (18. 12.). | EF-3, EF-87, EF-158, EF-180 |
| 2 | ED-STUD-PRIJE-PREDAJE | Prozor prije predaje jasno kaže može li se predati i što samo upozorava | dio |  | da |  | Jedna rečenica, različite ikone i skok rade. Nisu dvije odvojene skupine; „Proba predaje” mjesta stavlja pod „Blokira predaju”, iako ne blokiraju. |  |
| 3 | EF-207 | Predaja vođena korak po korak, jedna radnja po koraku | dio |  |  |  | koraci postoje; nisam provjerio da svaki korak ima samo jednu radnju |  |
| 4 | TEH-54 | Potvrda predaje navodi elemente i njihove verzije s otiskom | dio | da | da |  | potvrda i otisak rada postoje; popis elemenata i verzija ne postoji |  |
| 5 | TEH-55 | Provjera tehničkog rada prije predaje: natpisi, upućivanja, jedinice, izjave, opisi slika | dio | da |  |  | postoji provjera priloženog i oblika; nema jedinica i opisa slika; dio pokriva ED-POB-25 i ED-NOV-01 |  |
| 6 | TEH-88 | Iz fotografija se uklanjaju skriveni podaci, a student vidi što je uklonjeno | dio | da | da |  | uklanjanje postoji; nema zapisa izvornog otiska ni prikaza studentu; riječ „skriven” ne smije u sučelje |  |
| 7 | TEH-134 | Embargo i povjerljivi prilog tvrtke: javna verzija s uklonjenim sadržajem | dio | da | da |  | izbor licence ili embarga postoji; redigirana verzija i ograničen pristup ne postoje |  |
| 8 | TEH-140 | Student preuzima sve: tekst, elemente, tablice, crteže, priloge i povijest | dio | da | da |  | izvoz podataka i radova postoji; provjeriti da su u njemu crteži, prilozi i povijest | GR-124 |
| 9 | TEH-141 | Rokovi čuvanja i brisanja po vrsti zapisa, s izvozom prije brisanja | dio | da | da |  | samo probni izračun brisanja; pravila i postupak nisu dovršeni; rok i osnovu određuje fakultet | GR-193 |
| 10 | TEH-147 | Izvezene datoteke bez osobnih podataka koje pravila fakulteta ne traže | dio | da | da |  | čisti se slika; metapodaci izvezenih dokumenata nisu provjereni |  |
| 11 | TEH-159 | Sigurnosna kopija cijelog rada s probnim vraćanjem i provjerom otiskom | dio | da | da |  | kopija baze i vraćanje postoje; probno vraćanje rada s prilozima i mjerenje nisu potvrđeni | GR-196 |
| 12 | TEH-173 | Popis predanih listova i priloga s potvrdom primitka točne verzije | dio | da | da |  | potvrda predaje postoji; nema popisa listova i primateljeve potvrde |  |
| 13 | GR-23 | Predaja za grupu bilježi tko je predao, i svaki član dobije potvrdu | dio | da | da |  | Poslužitelj bilježi klik i potvrdu po članu (teamConfirmedAt). Web to polje ne prikazuje; nema opcije 'svi moraju potvrditi' (u obliku: ne smije blokirati predaju, §5 t.11) |  |
| 14 | GR-107 | Predaja nedovršenog rada uz izjavu što nedostaje i zašto | dio | da | da |  | Predaja nedovršenog nije blokirana i postoji poruka uz predaju; nema izričitog polja 'što nedostaje' |  |
| 15 | GR-120 | Arhiva grupe samo za čitanje do roka čuvanja, zatim brisanje sa zapisom | dio | da | da |  | Rokovi čuvanja, najava i brisanje postoje; posebno ponašanje za tim nije provjereno |  |
| 16 | GR-174 | Prije roka provjera nedostaje li dio, izjava ili literatura | dio | da |  |  | Provjere oblika i obavezna izjava postoje; nema popisa dijelova po uputama. Upozorava, ne blokira osim §5 t.11 |  |
| 17 | GR-197 | Nakon studija rok za čitanje i izvoz vlastitih radova s najavom prije isteka | dio | da | da |  | Izvoz nakon kraja kolegija i najava čuvanja postoje; zatvaranje računa nakon studija nije riješeno (samo AAI prijava) |  |
| 18 | GR-200 | Vidi se tko je iz uprave pristupio podacima grupe, kada i zašto | dio | da | da |  | Ustanova ima trag otvaranja radova (tko, kada); razlog pristupa i obavijest studentu nisu nađeni, a za karticu tima nema traga |  |
| 19 | OC-43 | Provjera prije predaje vezana na rubriku: opseg, citati, izjava | dio | da |  |  | opseg, izjava i provjere oblika postoje odvojeno; nedostaje veza s rubrikom i razdvojene blokade i savjeti |  |
| 20 | OC-86 | Arhiva ocjena s rokom čuvanja, brisanje ostavlja trag | dio | da | da |  | popis razreda podataka i probno računanje postoje; rokovi čekaju fakultet |  |
| 21 | OC-243 | Ovlasti ocjenjivača i administratora povremeno se provjeravaju i uklanjaju | dio | da | da |  | Postoji datum isteka uloge; nema periodičnog pregleda ni podsjetnika |  |
| 22 | OC-244 | Student traži uvid i ispravak podataka o ocjenjivanju, uz rok i odgovornu osobu | dio | da | da |  | Postoji izvoz podataka preko referade; nema zahtjeva za ispravak s rokom i odgovorom |  |
| 23 | OC-249 | Student zna što se briše s računom, a što fakultet mora čuvati | dio | da | da |  | Postoji brisanje nacrta i zahtjev za predane radove; nema brisanja računa s popisom što ostaje |  |
| 24 | OC-251 | Svaki pristup radovima i ocjenama vidi se u dnevniku | dio | da | da |  | Trag pristupa bilježi otvaranja radova; nema razloga pristupa ni zapisa otvaranja ocjena |  |
| 25 | IDE-U8 | Obrasci prijave i obrane popunjeni iz rada | dio | da |  |  | Obrasci i suglasnost mentora bilježe stanje; automatsko popunjavanje iz rada nisam našao. Odluka NF-6 MK-12: obrasci unutar Ducture. |  |
| 26 | IDE-U9 | Fakultet postavlja koliko se čuvaju nacrti i komentari nakon obrane | dio | da | da |  | Vide se klase podataka i pravna zadržavanja, rokovi se samo prikazuju. NF-7: rokove određuje fakultet prije pilota. |  |
| 27 | OC-253 | Testovi dokazuju da asistent bez ovlasti ne objavljuje ocjenu ni izravnim pozivom | provjeriti |  | da |  | postoje db testovi 337-work-grade i 336-assessment-publication, sadržaj nisam provjerio |  |
| 28 | TEH-167 | Gubitak računa ili promjena ustanove ne briše predani rad | provjeriti | da | da |  | granica AAI@EduHr se ne zaobilazi (PRODUCT §3 D-09) |  |
| 29 | FAK-18 | Jasan prelazak na drugi fakultet i uvoz starog nacrta | nema |  | da |  | uvoz .docx kao uvezen postoji; nema ponude drugog računa |  |
| 30 | ED-NOV-02-SRV | Poslužiteljska podloga za podatke o radu za repozitorij | nema | da | da | ED-FAK-01-SRV | docx izvoz nema ni naslov u svojstvima datoteke. |  |
| 31 | ED-NOV-02 | Podaci o radu za repozitorij (sažeci, ključne riječi, licenca, pristup) | nema | da |  | ED-FAK-01-WORD-IZVOZ, ED-POB-23, ED-NOV-02-SRV |  | TEH-133, TEH-247, V6, EF-251, EF-296 |
| 32 | ED-NOV-05-SRV | Poslužiteljska usporedba s vlastitim ranijim predajama | nema | da | da |  | Nema ocjene sličnosti; vidi samo autor. |  |
| 33 | ED-NOV-05 | Studenta upozori da ponavlja tekst iz svog ranije predanog rada | nema | da | da | ED-NOV-04, ED-NOV-05-SRV | U obliku: vidi samo student, bez postotka i bez riječi „plagijat” (PRODUCT §5 t. 2). | V29, EF-176, EF-177 |
| 34 | EF-14 | Kratak studentov osvrt uz predaju povezan s komentarima i izmjenama | nema | da | da |  | Srodno R-4 i R-184, ali oni ne traže osvrt u predaji. Neobavezno, ne ulazi u uvjet predaje osim ako je propisano. |  |
| 35 | EF-78 | Tri jasno odvojena načina pisanja s pravilima objavljenima unaprijed | nema | da | da |  | U dnevniku radnji postoji „ispitni način”, ali u uređivaču ga nisam našao. Pravila se ne šire nakon potvrde (t. 14). |  |
| 36 | TEH-150 | Arhiva ostaje čitljiva: otvoreni format uz izvor i povremena provjera otisaka | nema | da | da |  | PDF/A provjera postoji zasebno | EF-282 |
| 37 | TEH-155 | Mentor, tvrtka i recenzent vide samo odobreni dio, uz rok i zapis pristupa | nema | da | da |  | pristup samo iz odnosa (C-23); zapis pristupa postoji za rad | EF-132 |
| 38 | TEH-156 | Vodeni žig s primateljem na povjerljivom prilogu, uz napomenu o granicama | nema | da | da |  |  |  |
| 39 | TEH-165 | Zamagljivanje lica i osobnih podataka, a točne koordinate samo ovlaštenima | nema | da | da |  | zamućivanje daje ED-POB-142; dodaj: uopćavanje koordinata i pristup izvorniku |  |
| 40 | TEH-257 | Pohrana u repozitorij s potvrdom primitka i statusom | nema | da | da |  | čeka ugovor; do tada paket šalje student | IDE-U6 |
| 41 | GR-26 | Nastavnik može grupnu predaju razdvojiti u pojedinačne uz obrazloženje | nema | da | da |  |  | GR-166, OC-365 |
| 42 | GR-28 | Izvoz zapisa za žalbu bez osobnih podataka drugih članova | nema | da | da |  |  |  |
| 43 | GR-119 | Javna verzija rada nakon ocjene, bez osobnih podataka i uz pristanak svih | nema | da | da |  |  |  |
| 44 | GR-121 | Rad se nastavlja sljedeći semestar kao nova verzija vezana uz staru predaju | nema | da | da |  |  |  |
| 45 | OC-255 | Student daje i opoziva pristanak da mu rad bude ogledni primjer | nema | da | da |  | uvjet za OC-38, OC-148, OC-330 |  |
| 46 | OC-306 | Izbor pisanog, zvučnog ili video oblika predaje s istom rubrikom | nema | da | da |  |  |  |
| 47 | OC-308 | Jednak prozor roka za sve, objavljen unaprijed | nema | da | da |  | uz OC-45 |  |
| 48 | OC-316 | Alternativa za grupni i usmeni oblik planirana unaprijed | nema | da | da |  | uz OC-80 | EF-185 |
| 49 | V37 | Izjave i suglasnost mentora potpisane digitalno | nema | da | da |  | Naziv samo kako propisuje fakultet; riječ „izvornost” ne smije u sučelje. Vidi R-58. |  |
| 50 | TEH-107 | Verzija na roku ostaje zamrznuta, kasnija je nova verzija s vidljivom razlikom | ima | da | da |  | pravilo kolegija o kasnijoj verziji dodatno provjeriti |  |
| 51 | OC-44 | Jasno upozorenje kad je rad ispod ili iznad traženog broja riječi | ima |  |  |  | u obliku: upozorenje bez blokade (odluka 18. 12. 2026.); blokada na poslužitelju se ne gradi |  |
| 52 | OC-246 | Brisanje se zaustavlja dok traje žalba ili spor, uz razlog | ima |  | da |  | rok zadržavanja: postavlja se i skida ručno |  |
| 53 | IDE-F10 | „Vremenska kapsula”: rad zaključan točno kakav je bio pri predaji | ima |  | da |  | Predaja je već nepromjenjiva s potvrdom (NF-3); posebna kapsula na dan obrane nije potrebna. |  |
| 54 | IDE-R16 | Probna predaja u bilo kojem trenutku | ima |  |  |  | Izgrađeno. |  |
| 55 | FAK-17-SRV | Student sam preuzima sve svoje radove prije odlaska | ima | da | da |  | poslužitelj i „Moja arhiva” (student/portfolio/ArchivePage.tsx) već rade |  |
