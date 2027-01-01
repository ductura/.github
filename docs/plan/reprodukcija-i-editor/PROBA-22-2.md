# Proba 22. 2.: redoslijed 108 neizvedenih i djelomičnih kartica

Odluka vlasnika 1. 1. 2027.: prije probe ostaje samo bitno. Skupina C i dio skupine B idu poslije probe; redoslijed unutar skupina ostaje prijedlog. Ništa nije obrisano.
Plan `748b77467c83a9d5a0587f50e4ef09e1d9d166df`, stavka: prva verzija za probu 22. 2. Stanje kartica iz provjere koda (PR #458).
Razvrstavanje je prosudba po tekstu kartica i nalazima provjere; tok pisanje–predaja–pregled nije isproban od kraja do kraja.

Paket = jedan PR po repozitoriju (`web+srv` su dva PR-a). Veličina S/M/L. Ovisnost = otvorene kartice koje treba prije.

## A. Najprije: pisanje, predaja i pregled (14)

### A1 Zapis nastanka za pregled

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| PL-3R02 | web+srv | L | – | djelomično | 17 vrsta događaja u logu radnji |
| PL-3R03 | web | M | – | djelomično | Kartica sesije i aktivno vrijeme |

### A2 Nacrt vidljiv mentoru

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| PL-E28 | web | M | – | djelomično | Draft checkpoint vidljiv oboma |

### A3 Predaja: nacrt i nastavak (PL-E09 ima sesija 11, R-146 sesija 59)

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| R-146 | web+srv | M | – | djelomično | Student prije predaje mirno ispravi izjavu i izvore, a poslije predaje sam prijavi ispravak |
| PL-E09 | web | M | – | djelomično | Plan sesije i nastavak gdje je student stao |

### A4 Uvjeti uz zadatak prije pisanja

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| OC-283 | web+srv | S | – | nema | Student prije pisanja vidi uvjete: izvore, suradnju, AI razinu i vrijeme |
| OC-284 | web+srv | S | – | djelomično | Opseg rada s rasponom, obrazloženjem i objavljenim pravilom prekoračenja |
| OC-319 | web+srv | S | – | nema | Uz zadatak piše što je prilagođeno i kome se obratiti |

### A5 Rok, kašnjenje, ponovna predaja

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| OC-304 | web+srv | M | – | djelomično | Pravila kasne i ponovne predaje programa na jednom mjestu |
| OC-308 | web+srv | M | – | nema | Jednak prozor roka za sve, objavljen unaprijed |

### A6 Stranice, zaglavlja, brojevi

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| ED-POB-123 | web | L | ED-POB-123-SRV | djelomično | Zaglavlje s poglavljem, „stranica X od Y”, parne i neparne, rub za uvez |
| ED-FAK-09 | web | L | ED-POB-123-SRV, ED-POB-119-SRV | djelomično | Odjeljci stranice: svoje zaglavlje, rimski brojevi na početku, položena stranica |

### A7 Naslovnica i izjave

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| FAK-23 | web | S | FAK-23-SRV, FAK-20 | nema | Naslovnica i izjave koriste izabrani oblik i odobreni naslov |

### A8 Uvoz postojećeg rada iz Worda

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| ED-POB-62 | web+srv | L | ED-POB-62-SRV | djelomično | Uvoz Worda unosi i tablice, slike, formule i fusnote |

## B. Zatim: pomaže probi (9)

### B1 Predložak i naslovnica prema fakultetu

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| EF-10 | web | M | FAK-3, FAK-20 | djelomično | Naslovnica i struktura rada same prema fakultetu s AAI prijave |
| IDE-F3 | web | S | – | djelomično | Predlošci po fakultetu i vrsti rada s obveznim dijelovima |

### B2 Pravila fakulteta uz zadatak

Sve je premješteno u „Poslije probe”.

### B3 Uključivanje fakulteta

Sve je premješteno u „Poslije probe”.

### B4 Izjava o pomoći i AI-ju

Sve je premješteno u „Poslije probe”.

### B5 Uz predaju: osvrt, analitika, dosje

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| EF-14 | web+srv | M | – | djelomično | Kratak studentov osvrt uz predaju povezan s komentarima i izmjenama |
| EF-217 | web+srv | M | – | djelomično | Nastavnik bira što se zbraja, a student taj izbor vidi |

### B6 Pregled nastavnika

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| IDN-6 | web | M | – | djelomično | Dijalog potvrde na ta tri mjesta |

### B7 Bilješke i upućivanja

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| ED-POB-39 | web+srv | L | – | djelomično | Upućivanje na fusnotu i ploča svih bilješki s uređivanjem |
| ED-POB-40 | web+srv | L | – | djelomično | Više oblika upućivanja i popis pokvarenih upućivanja s popravkom |

### B8 Izvori i citati

Sve je premješteno u „Poslije probe”.

### B9 Provjere prije predaje

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| ED-POB-20 | web | L | – | djelomično | Pravila fakulteta i gramatika provjeravaju se nad tekstom rada dok se piše |

### B10 Uređivač i spremanje

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| IDE-T1 | web | S | – | nema | Čitanje i komentiranje na mobitelu |

## C. Poslije probe (odluka vlasnika 1. 1. 2027.) (85)

### C1 Obrana i mentorstvo

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| GR-86 | web+srv | M | – | nema | Recenzija na mobitelu: jedan odlomak, jedna odluka, velike tipke |
| R-134 | web+srv | L | – | nema | Drugi nastavnik čita činjenice bez prvog zaključka, a treći presuđuje neslaganje |
| R-135 | web+srv | L | – | nema | Razgovor počinje slobodnim studentovim iskazom, a zapis razgovora student vidi i ispravlja |
| OC-192 | web+srv | L | – | nema | Zapis obrane i odluke povjerenstva odvojen od ocjene teksta |
| OC-317 | web+srv | M | – | nema | Postavke obrane: na daljinu ili u mirnoj prostoriji |
| IDE-U8 | web | M | – | nema | Obrasci prijave i obrane popunjeni iz rada |
| R-193 | web+srv | M | – | nema | Mentor planira intervencije s razlogom i ostavlja izvještaj zamjeni |
| R-71 | web+srv | L | – | nema | Student pokazuje odabrane tvrdnje o nastanku bez teksta i cijelog zapisa |
| OC-233 | web+srv | L | OC-83 | nema | Student izvozi vjerodajnicu i bira s kim je dijeli |

### C2 Prijevod, AI pomoć, uzorni radovi

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| TEH-183 | srv | L | – | nema | Prijevod tehničkog rada koji čuva formule i brojeve, kao nova verzija |
| IDE-F6 | web | M | FAK-27 | djelomično | Dva jezika jedan uz drugi i pomoć pri prijevodu kad zadatak to dopušta |
| FAK-27 | web | M | FAK-27-SRV | nema | Engleski sažetak pojavljuje se uz hrvatski i ulazi u rad kad ga student potvrdi |
| V10 | web | L | – | nema | Hrvatska i engleska verzija uz sebe, s oznakom zastarjelog odlomka |
| V33 | web+srv | L | OC-255 | nema | Knjižnica dobrih radova fakulteta po metodi |
| OC-255 | web+srv | M | – | nema | Student daje i opoziva pristanak da mu rad bude ogledni primjer |
| OC-48 | web+srv | M | – | nema | AI pomoćnik studentu daje povratnu informaciju po kriteriju, bez bodova |
| GR-153 | web | M | – | djelomično | AI sugovornik u ulozi kritičara ili prvog čitatelja, ne piše u rad |

### C3 Posebni sadržaji i oblici predaje

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| OC-305 | web | L | – | nema | Upute zadatka i kao zvuk ili video s titlovima |
| OC-306 | web+srv | L | – | nema | Izbor pisanog, zvučnog ili video oblika predaje s istom rubrikom |
| EF-78 | web+srv | M | – | nema | Tri jasno odvojena načina pisanja s pravilima objavljenima unaprijed |
| EF-221 | web+srv | L | – | nema | Refleksivni dnevnik s privatnim i podijeljenim dijelom |
| TEH-2 | web | M | – | nema | Skup simbola u formulama prema struci i fakultetu |
| PRAZ-36 | web | M | – | gotovo | Latinski nazivi vrsta pišu se kurzivom i provjerava se njihov oblik |
| TEH-182 | web | L | – | nema | Rječnik struke kolegija koji nastavnik odobrava, za dosljedne pojmove |
| TEH-89 | web | L | – | djelomično | Ćelija koda koja se može ponoviti: podaci, verzije, sjeme i izlaz |
| TEH-87 | web+srv | L | – | nema | Bilježenje mjerenja i fotografija na terenu bez mreže, sukob se vidi |
| ED-POB-144 | web | L | ED-POB-144-SRV | nema | Dijagrami koji se crtaju i uređuju na listu |
| ED-POB-146 | web | L | ED-POB-144-SRV | nema | Graf funkcije, skica i dijagram koji se mogu ponovno urediti |
| ED-POB-151 | web | L | – | nema | Strukturne kemijske formule i sheme reakcija na listu |
| ED-FAK-07 | web+srv | L | – | nema | Pseudokod i algoritmi s brojem i upućivanjem iz teksta |
| TEH-95 | web | L | – | nema | Pisanje olovkom na tabletu s prijedlogom oblika koji student prihvaća ili odbija |
| EF-245 | web | L | TEH-95 | nema | Nastavnik olovkom piše po radu i prije potvrdi je li to komentar |
| ED-POB-124 | web | L | ED-POB-124-SRV | nema | Tekst u dva ili tri stupca i brojevi redaka |
| ED-POB-125 | web | L | ED-POB-125-SRV | nema | Tekstni okvir uz tekst koji se pomiče i širi |
| ED-POB-155 | web | L | ED-POB-155-SRV | nema | Pravni radovi: brojevi odlomaka, članak–stavak–točka i inačica propisa |
| ED-NOV-17 | web+srv | L | ED-NOV-17-SRV | nema | Plakat i prezentacijski list rada |
| ED-FAK-10 | web+srv | L | – | djelomično | Pisanje zdesna nalijevo (arapski, hebrejski) i pisma: ćirilica, grčki, kineski, japanski |
| IDE-U2 | web+srv | M | – | nema | Fakultetski rječnik dopuštenih izraza po struci |
| TEH-149 | web+srv | M | FAK-3-SRV | nema | Predložak i skup simbola prenose se među kolegijima uz vidljivog autora i izmjene |
| TEH-184 | web+srv | M | TEH-149 | nema | Održavanje predložaka i simbola s vlasnikom, verzijom i probom prije objave |

### C4 Objava i poslije studija

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| GR-197 | web | M | – | djelomično | Nakon studija rok za čitanje i izvoz vlastitih radova s najavom prije isteka |
| TEH-134 | web | M | – | nema | Embargo i povjerljivi prilog tvrtke: javna verzija s uklonjenim sadržajem |
| ED-NOV-02 | web | M | ED-NOV-02-SRV | djelomično | Podaci o radu za repozitorij (sažeci, ključne riječi, licenca, pristup) |
| TEH-156 | web+srv | M | – | nema | Vodeni žig s primateljem na povjerljivom prilogu, uz napomenu o granicama |
| TEH-246 | web+srv | S | – | nema | Identifikatori osobe, ustanove i objavljenog rada u metapodacima uz provjeru oblika |
| V46 | web+srv | S | – | nema | Javna oznaka fakulteta s provjerenim pravilima |
| OC-251 | web | S | GR-200 | nema | Svaki pristup radovima i ocjenama vidi se u dnevniku |

### Premješteno iz skupine B

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| IDE-A5 | web+srv | M | – | nema | Predlošci strukture (uvod, metode, rezultati, rasprava) po disciplini |
| TEH-21 | web | S | FAK-3 | nema | Predložak proračunskog elaborata iz pravila fakulteta |
| FAK-28 | web | S | FAK-26-SRV | nema | Kad prijevod nije dopušten, engleski dio ostaje prazan uz razlog |
| IDE-U1 | web+srv | M | FAK-3-SRV | djelomično | Fakultet uređuje pravila rada (rokovi, opseg, AI) bez programera |
| FAK-11 | web+srv | S | FAK-3-SRV | djelomično | Kad fakultet ima više pravila, odlučuje studij; student bira jednom |
| TEH-148 | web+srv | M | FAK-3-SRV | djelomično | Uz zadatak je zaključana verzija pravila i predloška fakulteta |
| OC-351 | web+srv | S | – | nema | Pravilo kolegija o ponovnoj uporabi vlastitog teksta |
| FAK-7 | web | S | FAK-7-SRV | nema | Operater izabere fakultet i ne upisuje domenu ni naziv |
| FAK-8 | web | S | FAK-8-SRV | nema | Poruka da fakultet još nije uključen |
| FAK-9 | web | S | FAK-9-SRV | nema | Boja fakulteta kao naglasak, podloga ostaje papir i grafit |
| IDN-11 | web | M | – | djelomično | Prikaz stanja veza administratoru i kratka poruka ostalima |
| IDN-5 | web | M | IDN-5-SRV | nema | Prikaz tih zbrojeva operateru |
| TEH-163 | web | M | – | djelomično | Izjava o AI pomoći po elementu: alat, verzija, što je napravljeno i kako provjereno |
| TEH-248 | web | M | TEH-163 | djelomično | Nacrt izjava uz rad iz zapisanog: podaci, financiranje, doprinos, AI |
| GR-98 | web | S | – | djelomično | Izjava o pomoći izvana po vrsti (instruktor, tvrtka, obitelj, kolega), bez privatnih detalja |
| TEH-56 | web+srv | M | TEH-163 | nema | Pravila kolegija o AI pomoći vrijede i za crteže i formule, uz izjavu |
| OC-223 | web | S | FAK-10-SRV | nema | Student navodi alat ili model samo ako to pravilo fakulteta traži |
| GR-159 | web+srv | L | – | nema | Dopuštena razina AI-ja može biti različita po fazi zadatka, vidljivo prije početka |
| PL-3R36 | web | L | – | djelomično | Refleksija i dosje nastanka bez ocjene procesa |
| ED-POB-73 | web | L | ED-POB-73-SRV | djelomično | Praćene izmjene: prijedlog u tekstu, prihvaćanje po izmjeni, izvoz u Word |
| PL-E33 | web | M | – | nema | Izvoz evidencije uz dodatnu potvrdu, trag u dnevniku |
| R-57 | web+srv | L | – | djelomično | Predaja ulazi u dnevni zapis ustanove koji student može sam provjeriti |
| ED-POB-127 | web+srv | L | – | nema | Referenca na stavku, odlomak, redak; raspon i „vidi gore” |
| ED-POB-74 | web | L | ED-POB-74-SRV | djelomično | Krajnje bilješke i brojanje fusnota po poglavlju |
| TEH-137 | web | L | ED-POB-130 | djelomično | Numeriranje po radu ili poglavlju, prilozi vlastitim oznakama, natpis na traženoj strani |
| TEH-143 | web+srv | L | – | djelomično | Traženje po formulama, simbolima, vrijednostima i oznakama unutar svojih radova |
| ED-FAK-03 | web+srv | L | ED-FAK-02 | djelomično | Bilješke po Chicagu: prvi navod puni, zatim kratki i „isto” |
| ED-POB-112 | web | L | ED-POB-112-SRV | nema | Novi izvor iz Zotera ili Mendeleya sam se pojavi u radu |
| PL-E12 | web | M | – | djelomično | Provjera izmišljenog citata prije predaje |
| TEH-250 | web+srv | L | TEH-164 | djelomično | Ispravan navod tuđe slike ili teksta po licenci i provjera smije li se objaviti |
| TEH-55 | web | M | ED-POB-25 | djelomično | Provjera tehničkog rada prije predaje: natpisi, upućivanja, jedinice, izjave, opisi slika |
| ED-NOV-01 | web | M | – | djelomično | Provjera pristupačnosti dokumenta s popravkom |
| ED-POB-160 | web+srv | L | ED-POB-160-SRV | djelomično | Pristupačan PDF s provjerom prije preuzimanja |
| ED-NOV-05 | web | M | – | djelomično | Studenta upozori da ponavlja tekst iz svog ranije predanog rada |
| TEH-49 | web+srv | L | – | djelomično | Svaki element rada ima svoj identitet, izvor, natpis, podrijetlo i verzije |
| ED-POB-136 | web | L | ED-POB-136-SRV | nema | U ćeliji se može oblikovati, umetnuti formulu, navod i fusnotu |
| ED-POB-142 | web | L | ED-POB-142-SRV | nema | Strelice, kote, uvećanje i zamućivanje na slici |
| IDE-B4 | web+srv | L | – | nema | Spremaju se samo promjene, ne cijeli dokument |

### Premještene uz njih (nisu u tablicama iznad)

Poslužiteljski dijelovi, kartice koje ovise o premještenima i kartice koje je vlasnik imenovao:

IDE-R1, TEH-78, PRAZ-31, ED-FAK-08, TEH-165, TEH-257, FAK-8-SRV, ED-POB-124-SRV, ED-POB-125-SRV, ED-POB-112-SRV, ED-POB-136-SRV, ED-POB-144-SRV, ED-POB-160-SRV, ED-POB-127-SRV, ED-POB-74-SRV, ED-POB-73-SRV, ED-NOV-17-SRV, ED-POB-155-SRV, FAK-7-SRV, FAK-9-SRV, FAK-26-SRV, FAK-27-SRV, ADM-ZNK-1-SRV, IDN-5-SRV.

Kartice ostaju cijele. Što je već u mainu ostaje zapisano u stanju kartice; prenosi se samo ostatak. Otvoreni rad u trenutku odluke: web#4307 (GR-98, prvi od tri dijela), web#4306 i srv#2321 (ED-POB-142), srv#2337 (IDE-R1).

ED-POB-155 vraća se ako je proba na pravnom fakultetu, a OC-251 ako ga fakultet traži.

## Blokade skupine B

Popis je nastao prije odluke; retci za premještene kartice vrijede poslije probe.

Stanje 1. 1. 2027.: srv main `ea48795dc`, web main `1be8a8e9`, otvoreni PR-ovi. Traženo po ID-u kartice u commitima i PR-ovima; kod prema kriteriju nije provjeren.

| Blokira | Čeka | Stanje |
|---|---|---|
| FAK-3-SRV | IDE-U1, FAK-11, TEH-148, FAK-3 | Djelomično u mainu (#2002–#2014). Web FAK-3 ima tri dijela u mainu (#3053, #3055, #3093). |
| FAK-3, FAK-20 | EF-10, TEH-21 | Web dijelovi su u mainu (FAK-20 #2932), a kartice su još otvorene: provjeriti kriterij. |
| FAK-10-SRV | OC-223 | U mainu (#1977, #1988); kartica otvorena: provjeriti kriterij. |
| ED-POB-160-SRV | ED-POB-160 | U mainu traženje oznaka (#2172). verapdf.yml u CI-ju provjerava profil PDF/A-2u; provjeru profila PDF/UA-1 iz kriterija nisam našao. |
| ED-POB-130-SRV, ED-POB-130 | TEH-137 | Otvoreni nacrti: srv #2329, #2332; web #4256, #4292. |
| ED-POB-142-SRV | ED-POB-142 | Otvoren nacrt srv #2321. |
| FAK-26-SRV | FAK-28 | Nema u mainu ni PR-a. |
| FAK-7-SRV, FAK-8-SRV, FAK-9-SRV, IDN-5-SRV | FAK-7, FAK-8, FAK-9, IDN-5 | Nema u mainu ni PR-a. |
| ED-POB-73-SRV, -74-SRV, -112-SRV, -136-SRV | ED-POB-73, -74, -112, -136 | Nema u mainu ni PR-a. |
| ED-FAK-02 | ED-FAK-03 | Nema PR-a za samu karticu (srv #2261 i web #4165 pripadaju FAK-4). |
| TEH-163, TEH-164, ED-POB-25 | TEH-248, TEH-56, TEH-250, TEH-55 | Nema u mainu ni PR-a (web i srv). |

## Skupina C za Daniela

Odlučeno 1. 1. 2027.: sve iz skupine C ide poslije probe. Tablica ostaje kao obrazloženje.

Prijedlog je da ovo dođe poslije probe. Odgovorite brojem ako neku stavku treba pomaknuti naprijed.

**Obrana i mentorstvo**

| # | Stavka | Bez nje |
|---|---|---|
| 1 | R-134 drugo čitanje | Nastavnik ne može dobiti neovisnu drugu ocjenu kad se dvojica ne slažu. |
| 2 | R-135 razgovor | Student ne može vidjeti ni ispraviti zapisnik razgovora o svom radu. |
| 3 | OC-192 zapis obrane | Povjerenstvo ne može upisati odluku obrane odvojeno od ocjene teksta. |
| 4 | OC-317 postavke obrane | Student ne može tražiti mirnu prostoriju ili obranu na daljinu. |
| 5 | IDE-U8 obrasci | Student mora ručno prepisivati podatke rada u obrasce prijave i obrane. |
| 6 | R-193 plan mentora | Mentor nema kamo zapisati planirane poticaje ni predati ih zamjeni. |
| 7 | R-71 dokaz o nastanku | Student ne može pokazati dio dokaza o nastanku bez cijelog teksta i zapisa. |
| 8 | OC-233 vjerodajnica | Student ne može ponijeti potvrdu o radu i sam birati komu je pokazuje. |

**Prijevod, AI pomoć, uzorni radovi**

| # | Stavka | Bez nje |
|---|---|---|
| 9 | TEH-183 prijevod | Student mora prevedeni tehnički rad sam štititi od krivih brojeva i formula. |
| 10 | IDE-F6 dva jezika | Student ne vidi sažetak na dva jezika usporedno uz prijedlog prijevoda. |
| 11 | FAK-27 engleski sažetak | Student mora engleski sažetak pisati i ubacivati sam. |
| 12 | V10 dvojezični rad | Student ne vidi koji je odlomak prijevoda zastario. |
| 13 | V33 knjižnica radova | Student nema ogledne radove svog fakulteta po metodi. |
| 14 | OC-255 pristanak za primjer | Student ne može dati ni povući dopuštenje da mu rad bude primjer. |
| 15 | OC-48 AI povratna informacija | Student ne može dobiti primjedbe po kriteriju prije predaje. |
| 16 | GR-153 AI kritičar | Student nema sugovornika koji ispituje argument bez pisanja u rad. |

**Posebni sadržaji i oblici predaje**

| # | Stavka | Bez nje |
|---|---|---|
| 17 | OC-305 upute zvukom | Nastavnik ne može dati upute zadatka kao snimku s titlovima. |
| 18 | OC-306 oblik predaje | Student ne može rad predati kao zvuk ili video. |
| 19 | EF-78 načini pisanja | Nastavnik ne može unaprijed zadati jedan od tri jasna načina pisanja. |
| 20 | EF-221 dnevnik | Student nema dnevnik s privatnim i podijeljenim dijelom. |
| 21 | TEH-2 simboli | Student svoje stručne simbole mora tražiti među svima. |
| 22 | PRAZ-36 latinski nazivi | Gotovo (web#4240), za popis poznatih vrsta; nazivi izvan popisa se ne provjeravaju. |
| 23 | TEH-182 rječnik struke | Nastavnik ne može zadati jedinstvene pojmove kolegija. |
| 24 | TEH-89 ćelija koda | Nastavnik ne može ponoviti studentov izračun iz rada. |
| 25 | TEH-87 teren | Student bez mreže ne može upisati mjerenja i fotografije u rad. |
| 26 | ED-POB-144 dijagrami | Student dijagram mora crtati drugdje i umetati kao sliku. |
| 27 | ED-POB-146 grafovi | Student graf ili skicu ne može kasnije urediti. |
| 28 | ED-POB-151 kemija | Student ne može nacrtati strukturnu formulu u radu. |
| 29 | ED-FAK-07 pseudokod | Student nema numerirane algoritme na koje se može pozvati. |
| 30 | TEH-95 olovka studenta | Student ne može pisati formule i skice olovkom na tabletu. |
| 31 | EF-245 olovka nastavnika | Nastavnik ne može rukom pisati komentare po radu. |
| 32 | ED-POB-124 stupci | Student ne može složiti tekst u stupce ni numerirati retke. |
| 33 | ED-POB-125 okvir | Student ne može izdvojiti definiciju u okvir uz tekst. |
| 34 | ED-POB-155 pravni radovi | Student prava nema brojeve odlomaka ni navođenje inačice propisa. |
| 35 | ED-NOV-17 plakat | Student plakat mora raditi u drugom programu. |
| 36 | ED-FAK-10 pisma | Student ne može uredno pisati arapski, hebrejski ili istočnoazijska pisma. |
| 37 | IDE-U2 rječnik izraza | Student ne dobiva upozorenje za izraze koje fakultet ne prihvaća. |
| 38 | TEH-149 prijenos predloška | Nastavnik predložak drugog kolegija mora slagati iznova. |
| 39 | TEH-184 održavanje predložaka | Nitko ne može probati ni povući neispravan predložak prije štete. |

**Objava i poslije studija**

| # | Stavka | Bez nje |
|---|---|---|
| 40 | GR-197 rok nakon studija | Student nakon studija može ostati bez radova jer nema najavljenog roka za izvoz. |
| 41 | TEH-134 embargo | Student s povjerljivim prilogom tvrtke nema javnu verziju rada. |
| 42 | ED-NOV-02 repozitorij | Student podatke za repozitorij mora sastaviti ručno. |
| 43 | TEH-156 vodeni žig | Nastavnik ne može označiti tko je gledao povjerljivi prilog. |
| 44 | TEH-246 identifikatori | Student ne može upisati provjeren ORCID, ROR ili DOI. |
| 45 | V46 javna oznaka | Fakultet ne može javno pokazati da su mu pravila provjerena. |
| 46 | OC-251 dnevnik pristupa | Nitko ne uočava pristup radovima i ocjenama bez razloga. |
