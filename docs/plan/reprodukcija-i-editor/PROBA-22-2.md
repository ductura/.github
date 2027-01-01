# Proba 22. 2.: redoslijed 108 neizvedenih i djelomičnih kartica

Prijedlog, ne odluka: redoslijed i popis za poslije probe potvrđuje Daniel. Ništa nije obrisano ni preseljeno iz prve verzije.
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

## B. Zatim: pomaže probi (48)

### B1 Predložak i naslovnica prema fakultetu

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| EF-10 | web | M | FAK-3, FAK-20 | djelomično | Naslovnica i struktura rada same prema fakultetu s AAI prijave |
| IDE-F3 | web | S | – | djelomično | Predlošci po fakultetu i vrsti rada s obveznim dijelovima |
| IDE-A5 | web+srv | M | – | nema | Predlošci strukture (uvod, metode, rezultati, rasprava) po disciplini |
| TEH-21 | web | S | FAK-3 | nema | Predložak proračunskog elaborata iz pravila fakulteta |
| FAK-28 | web | S | FAK-26-SRV | nema | Kad prijevod nije dopušten, engleski dio ostaje prazan uz razlog |

### B2 Pravila fakulteta uz zadatak

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| IDE-U1 | web+srv | M | FAK-3-SRV | djelomično | Fakultet uređuje pravila rada (rokovi, opseg, AI) bez programera |
| FAK-11 | web+srv | S | FAK-3-SRV | djelomično | Kad fakultet ima više pravila, odlučuje studij; student bira jednom |
| TEH-148 | web+srv | M | FAK-3-SRV | djelomično | Uz zadatak je zaključana verzija pravila i predloška fakulteta |
| OC-351 | web+srv | S | – | nema | Pravilo kolegija o ponovnoj uporabi vlastitog teksta |

### B3 Uključivanje fakulteta

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| FAK-7 | web | S | FAK-7-SRV | nema | Operater izabere fakultet i ne upisuje domenu ni naziv |
| FAK-8 | web | S | FAK-8-SRV | nema | Poruka da fakultet još nije uključen |
| FAK-9 | web | S | FAK-9-SRV | nema | Boja fakulteta kao naglasak, podloga ostaje papir i grafit |
| IDN-11 | web | M | – | djelomično | Prikaz stanja veza administratoru i kratka poruka ostalima |
| IDN-5 | web | M | IDN-5-SRV | nema | Prikaz tih zbrojeva operateru |

### B4 Izjava o pomoći i AI-ju

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| TEH-163 | web | M | – | djelomično | Izjava o AI pomoći po elementu: alat, verzija, što je napravljeno i kako provjereno |
| TEH-248 | web | M | TEH-163 | djelomično | Nacrt izjava uz rad iz zapisanog: podaci, financiranje, doprinos, AI |
| GR-98 | web | S | – | djelomično | Izjava o pomoći izvana po vrsti (instruktor, tvrtka, obitelj, kolega), bez privatnih detalja |
| TEH-56 | web+srv | M | TEH-163 | nema | Pravila kolegija o AI pomoći vrijede i za crteže i formule, uz izjavu |
| OC-223 | web | S | FAK-10-SRV | nema | Student navodi alat ili model samo ako to pravilo fakulteta traži |
| GR-159 | web+srv | L | – | nema | Dopuštena razina AI-ja može biti različita po fazi zadatka, vidljivo prije početka |

### B5 Uz predaju: osvrt, analitika, dosje

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| EF-14 | web+srv | M | – | djelomično | Kratak studentov osvrt uz predaju povezan s komentarima i izmjenama |
| EF-217 | web+srv | M | – | djelomično | Nastavnik bira što se zbraja, a student taj izbor vidi |
| PL-3R36 | web | L | – | djelomično | Refleksija i dosje nastanka bez ocjene procesa |

### B6 Pregled nastavnika

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| PL-3R13 | web | M | – | djelomično | Paritet pogleda studenta i profesora |
| ED-POB-73 | web | L | ED-POB-73-SRV | djelomično | Praćene izmjene: prijedlog u tekstu, prihvaćanje po izmjeni, izvoz u Word |
| IDN-6 | web | M | – | djelomično | Dijalog potvrde na ta tri mjesta |
| PL-E33 | web | M | – | nema | Izvoz evidencije uz dodatnu potvrdu, trag u dnevniku |
| R-57 | web+srv | L | – | djelomično | Predaja ulazi u dnevni zapis ustanove koji student može sam provjeriti |

### B7 Bilješke i upućivanja

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| ED-POB-39 | web+srv | L | – | djelomično | Upućivanje na fusnotu i ploča svih bilješki s uređivanjem |
| ED-POB-40 | web+srv | L | – | djelomično | Više oblika upućivanja i popis pokvarenih upućivanja s popravkom |
| ED-POB-127 | web+srv | L | – | nema | Referenca na stavku, odlomak, redak; raspon i „vidi gore” |
| ED-POB-74 | web | L | ED-POB-74-SRV | djelomično | Krajnje bilješke i brojanje fusnota po poglavlju |
| TEH-137 | web | L | ED-POB-130 | djelomično | Numeriranje po radu ili poglavlju, prilozi vlastitim oznakama, natpis na traženoj strani |
| TEH-143 | web+srv | L | – | djelomično | Traženje po formulama, simbolima, vrijednostima i oznakama unutar svojih radova |

### B8 Izvori i citati

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| ED-FAK-03 | web+srv | L | ED-FAK-02 | djelomično | Bilješke po Chicagu: prvi navod puni, zatim kratki i „isto” |
| ED-POB-112 | web | L | ED-POB-112-SRV | nema | Novi izvor iz Zotera ili Mendeleya sam se pojavi u radu |
| PL-E12 | web | M | – | djelomično | Provjera izmišljenog citata prije predaje |
| TEH-250 | web+srv | L | TEH-164 | djelomično | Ispravan navod tuđe slike ili teksta po licenci i provjera smije li se objaviti |

### B9 Provjere prije predaje

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| ED-POB-20 | web | L | – | djelomično | Pravila fakulteta i gramatika provjeravaju se nad tekstom rada dok se piše |
| TEH-55 | web | M | ED-POB-25 | djelomično | Provjera tehničkog rada prije predaje: natpisi, upućivanja, jedinice, izjave, opisi slika |
| ED-NOV-01 | web | M | – | djelomično | Provjera pristupačnosti dokumenta s popravkom |
| ED-POB-160 | web+srv | L | ED-POB-160-SRV | djelomično | Pristupačan PDF s provjerom prije preuzimanja |
| ED-NOV-05 | web | M | – | djelomično | Studenta upozori da ponavlja tekst iz svog ranije predanog rada |

### B10 Uređivač i spremanje

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
| TEH-49 | web+srv | L | – | djelomično | Svaki element rada ima svoj identitet, izvor, natpis, podrijetlo i verzije |
| ED-POB-136 | web | L | ED-POB-136-SRV | nema | U ćeliji se može oblikovati, umetnuti formulu, navod i fusnotu |
| ED-POB-142 | web | L | ED-POB-142-SRV | nema | Strelice, kote, uvećanje i zamućivanje na slici |
| IDE-B4 | web+srv | L | – | nema | Spremaju se samo promjene, ne cijeli dokument |
| IDE-T1 | web | S | – | nema | Čitanje i komentiranje na mobitelu |

## C. Prijedlog: poslije probe (odlučuje Daniel) (46)

### C1 Obrana i mentorstvo

| Kartica | Vrsta | Vel. | Ovisnost | Stanje | Što |
|---|---|---|---|---|---|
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
| PRAZ-36 | web | M | – | nema | Latinski nazivi vrsta pišu se kurzivom i provjerava se njihov oblik |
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
