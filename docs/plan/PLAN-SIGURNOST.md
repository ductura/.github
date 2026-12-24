# Plan: sigurnost, zaštita podataka i umjetna inteligencija

Datum: 24. 12. 2026. Izvor: `docs/plan/SIGURNOST-GDPR-ISTRAZIVANJE-2026-12-24.md` (SIG-01 do SIG-140) i četiri odluke vlasnika od istog dana (D-333 do D-337). Ovo nije pravno mišljenje.

## 1. Kratko

- Ovdje je 28 zadataka iz odluka vlasnika: AI-1 do AI-9, RIT-1 do RIT-7, KOL-1 do KOL-6 i IST-1 do IST-6.
- Razrada svih 140 stavki, sa stanjem zaštite i dokazima, vodi se u privatnom repozitoriju. Sesija ondje čita stavku na koju se zadatak poziva. Pojedinosti se ne prepisuju ovamo.
- Pravila za AI-1 i KOL-1 upisana su u PRODUCT.md uz D-336 i D-337; od AI-1 ostaje bilješka o Aktu.
- Gradi se redom: istinita obavijest studentu, zatim prekidači zadano isključeni, zatim nove mogućnosti.
- AI za nastavnika ide redom: nacrt rubrike, sažetak komentara, a prijedlog bodova zadnji.
- Proba 22. 2. 2027. ide samo s izmišljenim podacima. Prvi stvarni student čeka ugovor, procjenu učinka i vanjski pregled.

## 2. Četiri nove odluke vlasnika

Izvori su otvoreni 24. 12. 2026. i popisani u odjeljku 3. „Akt” je Uredba (EU) 2024/1689, izmijenjena Uredbom (EU) 2026/1744. „Nacrt smjernica” je nacrt Komisije od 19. 5. 2026. o visokorizičnim sustavima; konačna inačica nije nađena, pa se nacrt navodi kao smjer, a ne kao pravilo.

### 2.1 AI pomaže nastavniku, uz isključivanje

**Što piše u izvorima**

- Prilog III. t. 3. (b) Akta: visokorizični su sustavi „namijenjeni za evaluaciju ishoda učenja”.
- Nacrt smjernica, t. 220. do 224.: to vrijedi za ocjenu koja ulazi u konačnu ocjenu. Kao primjer visokorizičnog izričito navodi sustav koji analizira zadatke i **predlaže ocjene**. Povratna informacija koja služi samo učenju je izvan toga, ali prestaje biti kad je nastavnik koristi za ocjenu.
- Čl. 6. st. 3.: iznimka postoji za usku ili pripremnu zadaću, ali **nikad ako sustav izrađuje profil osobe**. Tko se na nju poziva, mora to zapisati prije puštanja (čl. 6. st. 4.) i upisati sustav u bazu EU-a (čl. 49. st. 2.). Izmjena iz 2026. upis je pojednostavnila, nije ga ukinula.
- Obveze za visokorizične sustave iz Priloga III. vrijede od **2. 12. 2027.** (čl. 113. nakon izmjene).
- Fakultet tada, među ostalim, određuje osobu za nadzor (čl. 26. st. 2.), čuva zapise najmanje šest mjeseci (čl. 26. st. 6.), obavještava studenta (čl. 26. st. 11.) i, ako je javno tijelo, radi procjenu učinka na temeljna prava (čl. 27.). Student ima pravo na objašnjenje (čl. 86.).
- Tko općem modelu da visokorizičnu namjenu, postaje dobavljač tog sustava (čl. 25. st. 1. (c)). To bi vjerojatno bila Ductura **[potvrđuje pravnik]**.
- GDPR, čl. 22.: student ima pravo da se na njega ne odnosi odluka donesena isključivo automatski. Sud EU-a (C-634/21, SCHUFA) smatra odlukom i automatsku ocjenu koja je za drugoga odlučujuća. Zato gumb „prihvati sve” nije dovoljan ljudski nadzor.
- GDPR, čl. 35. i popis AZOP-a, t. 1. i 7.: procjena učinka se dopunjuje prije uključivanja.
- Student ima pravo pristupa i napomenama uz svoj ispit (C-434/16, Nowak).

**Što to znači za svaku mogućnost**

| Mogućnost | Podaci studenta idu pružatelju | Radna oznaka prema Aktu | Kada |
| --- | --- | --- | --- |
| Nacrt rubrike iz opisa zadatka | ne | Vjerojatno nije visokorizično: ne ocjenjuje studenta. Nacrt smjernica izuzima provjeru ispita koji je nastavnik napisao, a izradu od nule izrijekom ne spominje **[pravnik]** | prvi, može na izmišljenim podacima |
| Prijedlog pitanja za razgovor o radu (već u kodu, čita predani rad) | da | Zasad nejasno: ovisi služi li razgovor za ocjenu **[pravnik]** | ostaje isključeno za stvarne radove |
| Sažetak nastavnikovih komentara | da | Izvan ako ga dobiva samo student za učenje; moguće unutra ako služi za ocjenu | drugi, nakon mišljenja |
| Prijedlog bodova koji nastavnik potvrđuje | da | **Računati kao visokorizično** | zadnji; na stvarnim radovima tek nakon mišljenja i procjene |

**Zadaci**

| Oznaka | Zadatak | Gotovo kad | Vrsta | Ovisi o |
| --- | --- | --- | --- | --- |
| AI-1 | Uskladiti pravilo 13 u PRODUCT.md, Ustav i bilješku o Aktu s današnjom odlukom; ispraviti datume u bilješci | Nijedan dokument ne kaže da AI pomaže samo studentu; pravnik ima novu bilješku | dokument, kritično | vlasnikova potvrda teksta |
| AI-2 | Tri odvojena prekidača: rubrika, komentari, bodovi. Razina fakulteta i razina kolegija, zadano isključeno | Isključenje odmah zaustavlja i poslužitelj, ne samo gumb; piše tko je i kada uključio | kod, kritično | AI-1 |
| AI-3 | Nacrt rubrike iz opisa zadatka, bez ijednog studentskog podatka | Test dokazuje da u upit ne ulaze ime, rad ni ocjena; rubrika se ne objavljuje bez nastavnika | kod | AI-2 |
| AI-4 | Granica potrošnje i jasna poruka kad AI nije dostupan; ocjenjivanje radi i bez njega | Isključeni pružatelj ne zaustavlja nijednu ocjenu | kod | AI-2 |
| AI-5 | Sažetak samo nastavnikovih komentara, označen kao AI prijedlog, uz uređivanje prije slanja | Bez potvrde nastavnika student ne vidi ništa; oznaka ostaje u izvozu | kod, kritično | AI-2, SIG-27, SIG-121 |
| AI-6 | Tekst rada je za AI samo podatak; imena se uklanjaju prije slanja | Skup testova sa skrivenim uputama prolazi i za nastavničku pomoć | kod, kritično | SIG-73 |
| AI-7 | Prijedlog bodova po kriteriju: nastavnik najprije vidi rad, prijedlog ima obrazloženje iz teksta, a svaki kriterij se potvrđuje zasebno | Nema gumba „prihvati sve”; zapisano je što je predloženo, a što odlučeno; ritam i tempo ne ulaze u upit | kod, kritično | AI-8, OC-96 |
| AI-8 | Dopuna procjene učinka i procjena učinka na temeljna prava, podjela uloga Ducture i fakulteta | Pisano mišljenje i potpis fakulteta prije prvog stvarnog rada | vanjski, kritično | SIG-15, SIG-27 |
| AI-9 | Student prije predaje vidi da se AI koristi, za što, i kako traži objašnjenje ili ponovni pregled čovjeka | Obavijest ima verziju; zahtjev dolazi do nastavnika | kod, kritično | AI-2, SIG-109 |

Ovo mijenja stavke OC-92, OC-93 i OC-96 te EF-275 do EF-277 u planu reprodukcije i editora, koje su čekale ovaj odgovor.

### 2.2 Nastavnik vidi riječi u minuti, pauze i ritam kao opis, student isto

**Što piše u izvorima**

- GDPR, čl. 4. t. 4.: profil je automatska obrada kojom se **ocjenjuju** osobni aspekti, npr. ponašanje ili pouzdanost. Sam opis brojke je bliže evidenciji, ali usporedba s „normalnim” ili s drugim studentima ide prema profilu **[pravnik]**.
- GDPR, čl. 4. t. 14. i čl. 9.: ritam tipkanja postaje biometrijski podatak ako omogućuje ili potvrđuje identitet. Zakon o provedbi GDPR-a (NN 42/18), čl. 21.: tijelo javne vlasti takvu obradu smije raditi samo ako je određena zakonom. Zato se ritam **nikad ne smije koristiti za provjeru tko piše** ni uspoređivati s ranijim ritmom iste osobe.
- GDPR, čl. 25. st. 2.: zadano se obrađuje samo nužno. Zadano uključeno bilježenje teško je obraniti.
- GDPR, čl. 21.: ako je osnova javni interes, student ima pravo na prigovor. Prigovor mora imati put.
- Popis AZOP-a, t. 7.: nove tehnologije za analizu ponašanja traže procjenu učinka.
- Akt, čl. 3. t. 1.: izračun po unaprijed zadanom pravilu vjerojatno nije sustav umjetne inteligencije **[pravnik]**. Ako se ikad ubaci model, čl. 5. st. 1. (f) zabranjuje zaključivanje o emocijama u obrazovanju, a Prilog III. t. 3. (d) čini visokorizičnim otkrivanje nedopuštenog ponašanja na ispitu. Nacrt smjernica, t. 232. izričito spominje analizu tipkanja, a t. 235. kaže da domaći radovi bez nadzora nisu taj slučaj.

**Zadaci**

| Oznaka | Zadatak | Gotovo kad | Vrsta | Ovisi o |
| --- | --- | --- | --- | --- |
| RIT-1 | Ispraviti obavijest studentu i javne stranice prije ikakvog prikaza tempa (isto što i NOVO-3) | Tekst točno kaže što se bilježi, što se računa, tko vidi i koliko dugo | kod i pravnik, kritično | vlasnikova odluka |
| RIT-2 | Bilježenje ritma zadano isključeno; uključuje ga fakultet, pa nastavnik po kolegiju | Novi kolegij kreće bez bilježenja; student vidi tko je uključio | kod, kritično | pitanje 2 |
| RIT-3 | Jedan isti prikaz za studenta i nastavnika, iz iste funkcije, s rečenicom da ništa ne dokazuje | Test uspoređuje oba odgovora i nema razlike | kod, kritično | RIT-1 |
| RIT-4 | Samo opis: bez prosjeka drugih, bez ljestvice, bez boje, bez praga | Test sučelja i poslužitelja pada ako se pojavi usporedba s drugim studentom | kod, kritično | RIT-3 |
| RIT-5 | Oznaka prilagodbe isključuje prikaz tempa, a nastavniku se ne kaže zašto | Nastavnik ne može iz praznine zaključiti da student ima prilagodbu | kod, kritično | D-50, D-319 |
| RIT-6 | Ritam i tempo u izvozu osobnih podataka, u brisanju i u popisu rokova | Student u izvozu nalazi isto što vidi na zaslonu; nakon roka nema ničega | kod, kritično | SIG-18, SIG-20 |
| RIT-7 | Dopuna procjene učinka i mišljenja: opis, prigovor, zabrana prepoznavanja osobe, isključeno u ispitnom načinu | Zabrana piše u ugovoru, obavijesti i pravilima | vanjski, kritično | SIG-15, SIG-27 |

Mijenja R-124 i R-172 u planu reprodukcije i editora: smiju se graditi, ali poslije RIT-1.

### 2.3 Procjene kolega u timu: student bez imena, nastavnik s imenima

**Što piše u izvorima**

- To nije anonimno nego skriveno ime: podatak se i dalje može pripisati osobi, pa cijeli GDPR vrijedi (čl. 4. t. 5.).
- Procjena je osobni podatak **obojice**: onoga koga opisuje i onoga tko ju je napisao (isto načelo kao C-434/16).
- GDPR, čl. 13.: autor prije pisanja mora znati da nastavnik vidi njegovo ime.
- GDPR, čl. 15. st. 1. (g): student na zahtjev dobiva i dostupnu informaciju o izvoru, ali kopija ne smije štetiti pravima drugih (st. 4.). Fakultet mora unaprijed odlučiti kako odgovara.
- Akt: nema umjetne inteligencije, pa se ne primjenjuje. Ako bi AI sažimao ili bodovao te procjene, vrijedi 2.1.

**Zadaci**

| Oznaka | Zadatak | Gotovo kad | Vrsta | Ovisi o |
| --- | --- | --- | --- | --- |
| KOL-1 | Iznimka od pravila 5 u PRODUCT.md: student vidi sadržaj, nastavnik i ime | Iznimka je zapisana i potvrđena | dokument | vlasnikova potvrda teksta |
| KOL-2 | Obavijest prije početka: „Kolege ne vide Vaše ime. Nastavnik ga vidi.” | Bez prikazane obavijesti nema pisanja; verzija se pamti | kod, kritično | KOL-1 |
| KOL-3 | Poslužitelj studentu nikad ne šalje ime, redoslijed ni točno vrijeme koje odaje autora | Test provjerava zaslon, izvoz, obavijest i zapis pristupa | kod, kritično | GR-11 |
| KOL-4 | Pravilo za male timove i odgovor na zahtjev za pristup podacima | U timu od dvoje jasno piše da se autor podrazumijeva; prikaz se pušta tek kad svi predaju ili istekne rok; fakultet potvrdio pravilo odgovora | kod i fakultet, kritično | SIG-108 |
| KOL-5 | Bez automatskog množitelja ocjene i ljestvice; rok brisanja procjena | Procjena ne mijenja ni jedan bod sama | kod | SIG-18 |
| KOL-6 | Prijava uvredljive procjene nastavniku, uz skrivanje i sačuvan trag | Skrivena procjena ostaje dostupna za postupak | kod | SIG-115 |

### 2.4 Više osoba istodobno piše isti rad

**Što piše u izvorima**

- Zajednički rad je osobni podatak svih članova. Kopija jednome ne smije štetiti drugima (GDPR, čl. 15. st. 4.).
- Brisanje jednog člana ne smije uništiti predani rad ostalih, ali se mora odlučiti što ostaje i na kojoj osnovi (čl. 17. st. 3.).
- Prikaz „tko je sada u radu” je nova obrada: smije pokazati samo ono što treba za pisanje (čl. 5. st. 1. (c)).
- Fakultet određuje svrhu, Ductura je izvršitelj (čl. 28.). Članovi tima time ne postaju voditelji obrade **[pravnik]**.
- Akt: nema umjetne inteligencije, pa se ne primjenjuje.

**Zadaci**

| Oznaka | Zadatak | Gotovo kad | Vrsta | Ovisi o |
| --- | --- | --- | --- | --- |
| IST-1 | Dopuna procjene učinka i obavijesti: članovi vide tekst dok nastaje i tko ga piše | Obavijest se vidi prije ulaska u zajednički rad | dokument, kritično | SIG-15 |
| IST-2 | Prisutnost samo za trenutačne članove, ne sprema se i ne pokazuje nastavniku | Bivši član i tuđi student ne dobivaju ništa; u bazi nema povijesti pokazivača | kod, kritično | IP-1 |
| IST-3 | Izvoz osobnih podataka iz zajedničkog rada: moj doprinos i zajednički tekst, bez ritma, bilješki i razgovora drugih | Test s tri člana ne nalazi tuđe zapise | kod, kritično | SIG-20, SIG-108 |
| IST-4 | Odlazak člana i brisanje: pristup daljnjem radu prestaje odmah, a zapisi nastali za članstva ostaju osobi (D-344); doprinos ostaje pripisan | Pravilo je u obavijesti; predani rad ostaje cijel (isto GR-193) | kod i fakultet, kritično | SIG-19 |
| IST-5 | Ritam i tempo svakog člana vidi samo taj član i nastavnik, nikad ostali u timu | Test odbija čitanje kolege iz tima | kod, kritično | RIT-3 |
| IST-6 | Proba tuđeg pristupa i opterećenja za vezu uživo | Uklonjenom članu veza se prekida, a predaja radi pod vršnim opterećenjem | kod, kritično | IP-1, IST-2 |

## 3. Izvori

Sve otvoreno 24. 12. 2026.

| Izvor | Za što |
| --- | --- |
| [Uredba (EU) 2024/1689](http://publications.europa.eu/resource/celex/32024R1689), hrvatski tekst | čl. 3., 5., 6., 25. do 27., 49., 50., 86., Prilog III. |
| [Uredba (EU) 2026/1744](http://publications.europa.eu/resource/celex/32026R1744), hrvatski tekst | novi datumi (čl. 113.), čl. 4., čl. 111. |
| [Nacrt smjernica Komisije](https://digital-strategy.ec.europa.eu/en/library/draft-commission-guidelines-classification-high-risk-ai-systems), 19. 5. 2026. | t. 220. do 224. i 230. do 235. |
| [Uredba (EU) 2016/679 (GDPR)](http://publications.europa.eu/resource/celex/32016R0679), hrvatski tekst | navedeni članci |
| [Zakon o provedbi GDPR-a, NN 42/18](https://narodne-novine.nn.hr/clanci/sluzbeni/2018_05_42_805.html) | čl. 21. i 22., biometrija |
| [Popis AZOP-a od 21. 12. 2018.](https://azop.hr/odluka-o-uspostavi-i-javnoj-objavi-popisa-vrsta-postupaka-obrade-koje-podlijezu-zahtjevu-za-procjenu-ucinka-na-zastitu-podataka/) | svih 13 točaka |
| [C-434/16 Nowak](http://publications.europa.eu/resource/celex/62016CJ0434) i [C-634/21 SCHUFA](http://publications.europa.eu/resource/celex/62021CJ0634) | napomene ispitivača; odlučujuća automatska ocjena |
| [Uredba (EU) 2023/2854 (Akt o podacima)](http://publications.europa.eu/resource/celex/32023R2854) | čl. 25. i 29. |
| [Uredba (EU) 2024/2847 (kibernetička otpornost)](http://publications.europa.eu/resource/celex/32024R2847) | datumi 11. 9. 2026. i 11. 12. 2027. |
| [Hrvatska tijela za temeljna prava](https://mpudt.gov.hr/news-25399/list-of-competent-authorities-under-artificial-inteligence-act-notified/29658) | među njima AZOP |

