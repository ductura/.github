# Najbolja reprodukcija i najbolji editor: plan svega

Datum: 24. 12. 2026. · Vlasnik: Daniel · Vodi: orkestrator
Temelj: Danielov nalog od 24. 12. 2026. ([zapis](https://github.com/danielrisavi77-create/Ductus/issues/2077#issuecomment-8032498814)). Skoro sve ideje ulaze u aplikaciju, ponovljene se spajaju, a istodobno pisanje više osoba gradi se sada.

## 1. Ukratko

- Pregledano je **1907 ideja i zadataka** iz planova i istraživanja u ovom repozitoriju (popis u §8).
- **1316 ulazi**, 526 je spojeno jer se ponavlja, 68 nije funkcija aplikacije (mjerenja, ugovori, obuka), 2 ne ulaze.
- Od 1316 stavki **122 već postoji**, 480 postoji djelomično, 703 ne postoji, a 11 traži provjeru u pregledniku.
- Stanje je utvrđeno čitanjem koda na `main` (WEB `5d6513013`, SRV `72afb3421`), bez pokretanja aplikacije. Deset stavki reprodukcije usklađeno je 25. 12. sa spojenim radom ([popis](reprodukcija-i-editor/REPRODUKCIJA.md)). Prije svakog zadatka sesija ga provjerava ponovno.

| Prilog | Sadržaj |
| --- | --- |
| [ISTODOBNO-PISANJE.md](reprodukcija-i-editor/ISTODOBNO-PISANJE.md) | Kako više osoba piše isti rad: izvedba i zadaci IP-1 do IP-19 |
| [REPRODUKCIJA.md](reprodukcija-i-editor/REPRODUKCIJA.md) | Skupine R1 do R11, sve stavke redom |
| [EDITOR.md](reprodukcija-i-editor/EDITOR.md) | P0 i skupine E1 do E16 |
| [TEHNICKI-RADOVI.md](reprodukcija-i-editor/TEHNICKI-RADOVI.md) | Skupine T1 i T2 |
| [GRUPA-I-OCJENJIVANJE.md](reprodukcija-i-editor/GRUPA-I-OCJENJIVANJE.md) | Skupine G1 do G3, N1 do N4 i X |
| [IZOSTAVLJENO-I-SPOJENO.md](reprodukcija-i-editor/IZOSTAVLJENO-I-SPOJENO.md) | Što ne ulazi i zašto, i što je spojeno u što |
| [registar.jsonl](reprodukcija-i-editor/registar.jsonl) | Svaka ideja s izvornim tekstom, odlukom i dokazom iz koda |

## 2. Pravila za svaki zadatak

1. **Najprije zasloni po prototipu.** Ovaj plan kreće kad zasloni na `main` izgledaju kao prototip. Iznimka su korak 0 i dijelovi istodobnog pisanja bez izgleda (IP-1 do IP-7).
2. **Najprije istraživanje.** Prije koda sesija pročita stvarna pravila hrvatskih fakulteta koja se tiču zadatka i u PR upiše izvore i datum. Ako se fakulteti razlikuju, razlika je postavka fakulteta, a ne jedno pravilo za sve.
3. **Novi izgled prvo kao uzorak.** Daniel ga vidi prije koda (Design Studio ili Lab). Popravci i zasloni po postojećem prototipu to ne traže.
4. **Pročitati izvorni tekst.** Uz stavku i sve što je u stupcu „Uključuje”, iz `registar.jsonl`. Dio „dodaj” iz napomena mora ući.
5. **Provjeriti stanje.** Ako stavka već postoji, zapisati dokaz i prijeći na iduću. Spojiti postojeće prije pisanja novoga.
6. Jedan zadatak je jedan PR, oko 400 redaka. Poslužiteljski dio ide prvi. Kritično traži neovisni pregled.
7. **Gotovo znači:** radi na pravom poslužitelju nakon ponovnog učitavanja, tipkovnicom, čitačem zaslona i na 360 px; ulazi u izvoz i u reprodukciju ako mijenja rad.
8. Student vidi isto što i nastavnik. Nema postotka AI-ja, oznake sumnje ni ljestvice. Prijava studenata samo AAI@EduHr.
9. Dok pilot nije siguran, njegov tok ima prednost ([PLAN.md](PLAN.md) §4). Ovaj plan ne mijenja opseg pilota.

## 3. Redoslijed

| Korak | Naziv | Skupine | Stavki | Već postoji | Napravljen dio | Nema | Napomena |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | Istina i osnovni put | P0 | 14 | 6 | 4 | 4 | Prije svega ostalog, usporedno sa zaslonima po prototipu. |
| 1 | Istodobno pisanje | G1, G3, R10 | 20 | 1 | 11 | 8 | Odluka od 24. 12. 2026.: sada. Zadaci IP-1 do IP-19. |
| 2 | Temelj: siguran tekst i pouzdan zapis | E1, R9 | 53 | 13 | 34 | 6 | Sve ostalo stoji na ovome. |
| 3 | Reprodukcija, prvi dio | R1, R2, R3, R4 | 35 | 4 | 19 | 12 | Ono što se svaki put gleda. |
| 4 | Svakodnevno pisanje | E2, E3, E4, E9 | 170 | 18 | 83 | 69 | Ono što svaki student koristi u svakom radu. |
| 5 | Tablice, slike, formule, uvoz i verzije | E5, E6, E8, E11 | 141 | 22 | 52 | 67 | Ovisi o novom obliku dokumenta (v5) za sve radove. |
| 6 | Reprodukcija, drugi dio | R5, R6, R7, R8, R11 | 59 | 5 | 33 | 21 | Izvori, mentor, obrana i provjera izvan aplikacije. |
| 7 | Provjere, pomoć i predaja | E7, E10, E13, E14, E15, E16 | 256 | 24 | 120 | 112 | Pristupačnost se uz to provjerava u svakom PR-u od početka. |
| 8 | Ocjenjivanje i grupa | N1, N2, N3, G2 | 269 | 22 | 93 | 154 | Veliki dio postoji na poslužitelju. |
| 9 | Alati po struci | E12, T1, T2 | 168 | 1 | 17 | 150 | Red struka prema fakultetima koji prvi ulaze. |
| 10 | Program i ostalo | N4, X | 131 | 6 | 25 | 100 | Zbirni podaci tek kad ispod njih postoje pravi radovi. |
| | **Ukupno** | | **1316** | **122** | **491** | **703** | |

Koraci nisu strogo jedan za drugim. Usporedno mogu ići četiri linije koje ne diraju iste datoteke:

| Linija | Radi | Ne smije usporedno |
| --- | --- | --- |
| Zapis i spremanje | koraci 1 i 2 | Samo jedan PR odjednom dira `evidence-session.ts`, lokalni dnevnik ili oblik dokumenta |
| Editor | koraci 4, 5 i 7 | Promjene oblika dokumenta skupljaju se u jednu verziju, ne svaka zasebno |
| Reprodukcija | koraci 3 i 6 | R10 čeka IP-13 |
| Nastavnik i ocjenjivanje | korak 8 | AI nastavniku zadnji, vidi §7 |

Alati po struci (korak 9) mogu početi ranije za struku fakulteta koji prvi ulazi.

## 3a. Linije u oblaku (Daniel, 26. 12. 2026.: više sesija na editor i reprodukciju)

| Linija | Skupine redom | Samo ona dira |
| --- | --- | --- |
| PISANJE-SIGURNOST | P0, E1, E11 | lokalni dnevnik, `evidence-session.ts`, oblik dokumenta, verzije |
| PISANJE-NAREDBE | E2, E3 | izbornici, naredbe, stilovi i stranica |
| PISANJE-IZVORI | E4, E9 | izvori, navodi, literatura, upućivanja, bilješke |
| EDITOR | E5, E6, zatim E8 | tablice, slike, grafikoni, formule, uvoz i izvoz |
| REPRODUKCIJA | R1 do R7 | prikaz reprodukcije |
| REPRO-ZAPIS | R8, R9, R11 | izvoz, potpis i pouzdanost zapisa |
| PISANJE-SRV | poslužiteljska polja koja linije zatraže | ugovor i migracije za editor |

Svaka linija ima najviše dva nedovršena posla, a Editor najviše četiri, uz uvjet da poslovi ne diraju iste datoteke (Daniel, 27. 12. 2026., „Digni na četiri”). Orkestrator 29. 12. uspoređuje brojke i Editor vraća na dva ako nema koristi. Kad linija završi, uzima sljedeće skupine: E7, E10, E14, E16, E13, E15, pa N2, N1, N3 i G2. Koji su zadaci otvoreni kaže `node scripts/plan-zadaci.mjs --paketi <skupine>`; cijeli prilozi se ne čitaju.

## 4. Korak 0: najprije spojiti što već postoji

Ovo su nalazi pregleda koda koje nijedan stari plan nije imao. Daju najviše za najmanje posla.

| Oznaka | Zadatak | Krit. | Gotovo kad |
| --- | --- | --- | --- |
| NOVO-1 | **Dvanaest gotovih mogućnosti nije spojeno ni na jedan zaslon.** U `packages/app/src/host/`: `editor/bibliography/existence` (povučen ili nepostojeći izvor), `editor/typography-live`, `editor/import-repair`, `editor/defense-cards`, `editor/sheet-stats`, `teacher/direct-edit/browser`, `teacher/similarity-categories`, `teacher/rubric-history`, `student/portable-record`, `student/conversations`, `student/statistical-analysis`, `student/qual-search`. Uz njih `CropDialog` (izrezivanje slike). | po dijelu | Za svaku piše: spojena na zaslon, zamijenjena novijom ili obrisana uz razlog |
| NOVO-2 | **Poslužitelj ima oko 270 radnji za koje u aplikaciji nije nađen poziv.** Broj je gornja granica jer se neke zovu drugim putem ili nisu za preglednik. Primjeri: obavijesti na uređaj, bilješke na izvoru, bilješka sebi, zapis konzultacija, nacrti komentara. | ne | Popis razvrstan: treba zaslon, nije za preglednik, višak; prve idu u svoje skupine |
| NOVO-3 | **Obavijest studentu i nastavnikov zaslon ne govore isto.** Obavijest kaže da se iz vremena ne računaju brzina ni ritam (`src/lib/i18n/messages.hr.ts:2225` i `:2866`), a zaslon „Rad” pokazuje riječi u minuti, pauzu i ritam (`teacher/n06/ProcessTimeline.tsx`). D-319 od 8. 12. dopušta opis bez presude; student te brojke mora vidjeti jednako (pravilo 5). Komentari u kodu navode D-317, a radi se o D-319. | da | Obavijest, zaslon i studentov prikaz govore isto |
| NOVO-4 | **Traka i prozor predaje proturječe si** oko mjesta bez izvora: jedan kaže „blokira”, drugi da ne blokira. Ide uz ED-STUD-OBAVIJEST-OZNAKE i ED-STUD-PRIJE-PREDAJE. | da | Isti tekst i isto ponašanje na oba mjesta |
| NOVO-5 | **Nastavnik ne može uključiti zajednički dokument**, a kartica doprinosa ugašena je za sve. Uvjet za korak 1; ide uz GR-01. | da | Nastavnik bira način rada tima; student i nastavnik vide istu karticu |
| NOVO-6 | **FPZG je i dalje zadan svima** u stilu navođenja i dijelu tekstova (`citation-styles/catalog.ts`). Ide uz ED-POB-107 i njegov poslužiteljski dio. | ne | Fakultet bez vlastitog pravila ne dobiva FPZG |
| NOVO-7 | **Izvoz novog oblika rada zanemaruje stil:** uvijek piše brojčane navode. Ide uz ED-POB-107-SRV i ED-POB-108-SRV. | ne | Izvoz i list imaju isti stil za svaki stil u ponudi |
| NOVO-8 | **Novi radovi još se otvaraju u starom obliku (v4)**, pa im dio alata nije dostupan. To je ED-POB-63 i ED-POB-63-SRV i ide prije koraka 5. | da | Novi rad ima sve alate; stari se prevodi bez gubitka |

## 5. Istodobno pisanje

Jedan rad i jedan lanac zapisa; poslužitelj određuje redoslijed promjena, a editor onoga tko zakasni premjesti njegove promjene i pošalje ih ponovno. Autor svake promjene ostaje poznat iz prijave. Za to služi `prosemirror-collab` (MIT). Yjs bi tražio drugi zapis istog rada.

Mali pokus na jednostavnom obliku rada: 392 od 400 nasumičnih sudara završila su istim tekstom i točnom obnovom, a za osam je uzrok poznat. Baza, mreža, brzina i noviji oblici rada još nisu isprobani, zato **IP-1 mjeri prije ostalog**. Najveći rizik je broj odsječaka pri dugom zajedničkom pisanju.

- **Prvi vidljiv rezultat je IP-8:** dvoje piše u istom radu bez sukoba.
- Do IP-19 sve je iza prekidača, a timski radovi rade kao danas.
- U pilot ulazi tek kad IP-19 prođe.
- Članovi vide tko je u radu i gdje piše. To se ne sprema i nastavnik to ne vidi. Prije stvarnih studenata ulazi u procjenu učinka (DPIA).

## 6. Skupine

| Skupina | Što se dobije | Gotovo kad |
| --- | --- | --- |
| P0 · Osnovni put bez greške | Student i nastavnik prođu cijeli put bez krive poruke, mrtvog gumba i tuđeg fakulteta. | Cijeli put na probnom stogu prolazi za izmišljene osobe s tri fakulteta; nijedna poruka ne govori suprotno od druge. |
| G1 · Istodobno pisanje | Više studenata piše isti rad u isto vrijeme, bez sukoba i s točnim autorom. | Vidi zadatke IP-1 do IP-19. |
| G3 · Doprinos | Vidi se tko je napisao, doradio i dodao izvor, uz studentovu riječ, bez postotka i ljestvice. | Kartica doprinosa radi i za radove novog oblika; zbroj se ne prikazuje. |
| R10 · Reprodukcija grupnog i tehničkog rada | Vidi se tko je što pisao, a formule, tablice i crteži grade se korak po korak. | Ovisi o istodobnom pisanju (IP-13, IP-14); obje strane vide isti prikaz bez zbroja i poretka. |
| E1 · Sigurnost teksta i brzina | Ništa napisano se ne gubi, ni bez mreže ni nakon pada, a rad od 300 stranica ostaje brz. | Prekid u bilo kojem trenutku ne gubi i ne udvostručuje tekst; tipkanje je izmjereno na 100, 200 i 300 stranica. |
| R9 · Pouzdan zapis | Praznine imaju objašnjenje, kvar se nikad ne tumači protiv studenta, a rokovi čuvanja i pristup su vidljivi. | Skup oglednih zapisa (pošten, diktiran, grupni, tehnički, bez mreže) prolazi pri svakom izdanju. |
| R1 · Kretanje i prikaz reprodukcije | Reprodukcija se gleda za 30 sekundi, 2 ili 10 minuta, miš po traci pokazuje stanje, a klik na rečenicu u gotovom radu vodi na njezin nastanak. | Iz završnog teksta i iz trake dolazi se na točan trenutak; sve radi tipkovnicom i čitačem zaslona. |
| R2 · Priča o nastanku | Sažetak, ključni trenuci i traka po poglavljima kažu kako je rad nastao, isto studentu i nastavniku. | Svaka rečenica sažetka ima poveznicu na trenutak u reprodukciji; na kraju piše što zapis ne dokazuje. |
| R3 · Događaji i slojevi | Za svaku promjenu vidi se što je točno dodano ili obrisano, a slojevi (tekst, navodi, izjava, komentari) pale se i gase. | Prije i poslije svake promjene slaže se s točnom obnovom rada; izvorni zapis se ne mijenja. |
| R4 · Obrisani tekst, verzije i grane | Student vraća obrisani odlomak kao novu verziju i uspoređuje inačice; predana verzija ostaje ista. | Vraćanje ostavlja oba zapisa; predani rad je isti bajt po bajt. |
| E2 · Naredbe i rad izravno na listu | Sve se može na samom listu: krug s radnjama, desni klik, kosa crta, povlačenje blokova, uređivanje klikom. | Svaka ponuđena naredba radi, ima jedan naziv svugdje i dostupna je tipkovnicom. |
| E3 · Oblikovanje i stranica | Stilovi, popisi, zaglavlja, stupci, okviri i prikazi kakve student zna iz Worda. | Što se vidi na listu isto je u PDF-u i Wordu. |
| E4 · Izvori, navodi i literatura | Izvor se dohvati sam, navod i popis slažu se po stilu fakulteta, a povučeni i sumnjivi izvori se jave. | Pravila su iz stvarnih uputa hrvatskih fakulteta, sa zapisanim izvorom; pogrešan ili nepotpun izvor nikad ne nestane. |
| E9 · Struktura, upućivanja i bilješke | Upućivanja, fusnote, popisi, prilozi, kratice i kazalo sami prate promjene. | Premještanje poglavlja ne pokvari nijedno upućivanje; pokvareno se odmah javi. |
| E5 · Tablice, slike i grafikoni | Tablice i slike uređuju se mišem na mjestu, s računima, više vrsta grafikona i tekstom oko slike. | Spremanje, ponovno otvaranje, Word i PDF daju isti izgled. |
| E6 · Formule, kod, crteži i proračuni | Formula bez poznavanja TeX-a, dijagrami i grafovi koji se mogu ponovno urediti, kod koji se ispiše čitljivo. | Svaki element se sprema kao podatak, a ne kao slika, i radi u izvozu. |
| E8 · Uvoz i izvoz | Word, PDF, LaTeX i ODT ulaze i izlaze bez gubitka; ako se nešto izgubi, piše što i gdje. | Povratni uvoz izvezene datoteke daje isti rad; popis izgubljenog je točan. |
| E11 · Verzije, komentari i praćene izmjene | Prijedlog se vidi u samom tekstu i prihvaća po izmjeni; verzije se imenuju i uspoređuju. | Izmjena uvijek ima autora; Word izvoz čuva praćene izmjene i komentare. |
| R5 · Izvori, navodi i izjava kroz vrijeme | Vidi se kad je izvor dodan, gdje je citiran i čemu služi te što je student uzeo od pomoćnika. | Povijest svakog izvora ima skok u reprodukciju; nema postotka. |
| R6 · Mentor i komentari u reprodukciji | Komentar, dorada i zatvaranje vide se kao jedna nit; mentor složi trenutke za razgovor, a student ih vidi unaprijed. | Nit od komentara do dorade otvara točna mjesta; student vidi kad ga netko prati uživo. |
| R7 · Razgovor i obrana | Pitanja za obranu nastaju iz rada, student vježba na vlastitim trenucima, zapis razgovora vidi i ispravlja. | Student vidi ista pitanja i isti redoslijed kao nastavnik; odluka tek nakon studentova odgovora. |
| R8 · Izvoz, potpis i provjera zapisa | Predani rad i zapis mogu se provjeriti bez računa i bez Ducture. | Neovisan program potvrđuje izvezeni paket; promijenjen bajt se otkriva. |
| R11 · Činjenice za razgovor i pravila kolegija | Uz istaknutu činjenicu stoje poštena objašnjenja i studentova riječ, bez oznake i bodova. | Nijedna činjenica nije ocjena ni sumnja; student može objasniti prije predaje, a nastavnik to vidi prvi put zajedno s činjenicom. |
| E7 · Lekta i provjere | Jezik, pravila fakulteta, brojke i navodi provjeravaju se dok se piše, uz popravak na mjestu. | Svaki nalaz vodi na mjesto i kaže odakle pravilo; student ga može odbiti ili isključiti. |
| E10 · Pisanje i razmišljanje | Plan, ciljevi, bilješke i pregled poglavlja pomažu studentu, a vidi ih samo on dok sam ne podijeli. | Ništa od privatnog ne ulazi u predaju ni nastavniku; provjereno testom. |
| E13 · Pristupačnost, mobitel, jezici i glas | Editor radi čitačem zaslona, tipkovnicom, na mobitelu, glasom i na više jezika. | Automatska provjera bez nalaza i ručna provjera s dva čitača zaslona, 360 px i povećanje od 200 %. |
| E14 · Pravila fakulteta i predlošci | Rad se otvori s naslovnicom, dijelovima, stilom i izjavama vlastitog fakulteta. | Za svaki fakultet piše izvor pravila i datum; gdje pravila nema, to piše, a ne podmeće se tuđe. |
| E15 · AI pomoć i izjava | Pomoćnik pita i objašnjava kad zadatak dopušta, a izjava se složi iz stvarno korištenog. | Bez dopuštenja zadatka pomoćnika nema; nema bodova ni postotka. |
| E16 · Predaja, potvrda i čuvanje | Jedan zaslon kaže je li rad spreman; predani rad ostaje točan i dostupan i poslije studija. | Tehnička greška ne sprječava predaju; raspon riječi samo upozorava (odluka od 18. 12.). |
| N1 · Rubrika i ocjena | Rubrika od nacrta do objave, veza s mjestom u tekstu i povijest svake ocjene. | Ocjenu uvijek daje nastavnik; službena se upisuje u Merlin ili ISVU (D-335). AI samo predlaže i može se isključiti (D-336). |
| N2 · Povratna informacija i nastavnikov dan | Brži komentari, glas, banka komentara, kalendar i obavijesti; student vidi što dalje. | Student dobije obavijest o svakoj objavi i ispravku; nastavnik ne traži što ga čeka. |
| N3 · Recenzija kolega, moderacija i žalba | Anonimna recenzija, drugo čitanje i žalba s rokom i zapisom. | Anonimnost se ne probija ni jednim odgovorom poslužitelja. |
| G2 · Grupa, dogovor i sporovi | Grupa ima dogovor, podjelu posla, sastanke, zamjenu člana i miran put kad zapne. | Nastavnik i student vide isto o studentu; nema bodova ponašanja ni oznake. |
| E12 · Alati po struci | Pravo, medicina, jezici, povijest, glazba, društvene znanosti i disertacije dobivaju svoje oblike. | Za svaku struku postoji ogledni rad koji prolazi pisanje, izvoz i ponovni uvoz. |
| T1 · Mjerenja, pokusi, podaci i zahtjevi | Tehnički i prirodoslovni radovi dobivaju statistiku, mjerenja s nesigurnošću, planove pokusa i zahtjeve. | Izračuni se slažu s neovisnim primjerima iz struke; sve je pomoć, ne ovjereni projekt. |
| T2 · Nacrti, sheme i modeli | Nacrti, karte, sheme i 3D modeli žive uz rad, s verzijama i komentarom na točku. | Komentar i verzija ostaju na mjestu; biblioteke imaju dopuštenu licencu. |
| N4 · Kolegij, program i ishodi | Pregled po ishodima, opterećenju i programu, samo zbirno. | Skupina premala za anonimnost se ne prikazuje. |
| X · Šire od jednog rada | Dvije ideje koje se rade kad sve gore bude gotovo. | Zaseban dogovor. |

## 7. Danielovi odgovori (24. 12. 2026.)

Zapis: [Ductus#2077](https://github.com/danielrisavi77-create/Ductus/issues/2077#issuecomment-8032729952). Pitanja više nisu otvorena.

| Odluka | Odgovor | Stavke |
| --- | --- | --- |
| D-334 | Riječi u minuti, pauze i ritam ostaju nastavniku kao opis bez zaključka. Student vidi isto, a obavijest se ispravlja. | NOVO-3, R-124, R-172 |
| D-338 | Ritam se čuva uz rad i briše zajedno s njim. Rok čuvanja određuje svaki fakultet. Ritam i brzinu fakultet može isključiti. Student ga sam ne briše. | NOVO-3, R-124 |
| D-335 | Nastavnik ocjenjuje u Ducturi po rubrici, a službenu ocjenu upisuje u Merlin ili ISVU. | N1 |
| D-336 | AI pomaže i nastavniku, uz mogućnost isključivanja. Samo predlaže; ocjenu daje nastavnik. | OC-92, OC-93, OC-96, EF-275, EF-276, EF-277 |
| D-337 | Procjenu kolega u timu student vidi bez imena, a nastavnik s imenima. Piše u obavijesti prije početka. | GR-11 |

Redoslijed za AI nastavniku: prekidač i obavijest studentu (EF-276), nacrt rubrike (OC-92), sažetak i nacrt komentara (OC-93, EF-275), usporedba na uzorku (EF-277), prijedlog bodova (OC-96). Sve je zadano isključeno, a sa stvarnim studentima radi tek nakon pravnog mišljenja i procjene učinka.

## 8. Što je pregledano

| Izvor | Stavki |
| --- | --- |
| [Reprodukcija i logovi](LOGOVI-REPLAY-PLAN-IMPLEMENTACIJE.md) (R) | 204 |
| [Zadaci editora](editor-istrazivanje/F-plan-zadataka.md), [studentski editor](EDITOR-STUDENT-PLAN.md) i NAR | 298 |
| [Istraživanje editora 24. 12.](EDITOR-ISTRAZIVANJE-2026-12-24.md) (EF) | 300 |
| [Tehničko pisanje](TEHNICKO-PISANJE-ISTRAZIVANJE-2026-12-24.md) (TEH) | 260 |
| [Grupni rad](GRUPNI-RAD-ISTRAZIVANJE-2026-12-24.md) (GR) | 200 |
| [Ocjenjivanje i rubrika](OCJENJIVANJE-RUBRIKA-ISTRAZIVANJE-2026-12-24.md) (OC) | 416 |
| [Velike ideje](VELIKE-IDEJE.md) (V) | 50 |
| [Starije ideje za editor](EDITOR-IDEJE.md) (IDE) | 125 |
| [Fakultet sam pri prijavi](FAKULTET-AUTOMATSKI.md) (FAK) | 40 |
| [Starije praznine editora](editor-funkcije-istrazivanje.md) (ED-FAK i PRAZ), samo ono što drugi popisi ne pokrivaju | 14 |

**Imaju vlastiti plan i ovdje se ne ponavljaju:**

- [Radni prostor po mjeri](RADNI-PROSTOR.md) (R0 do R9: razvlačive ploče, kartice, podjela zaslona). Ide uz korak 4, kad zasloni budu gotovi. Oznake R0 do R9 ondje nisu iste kao skupine R1 do R11 ovdje.
- [Lekta kao motor](LEKTA-MOTOR.md), [Studio](STUDIO-PLAN.md), [Verita, Numeris i Replikata](verita-numeris-replikata/README.md) i [arhitektura po ulogama](ARHITEKTURA-ULOGA.md).
- [Prepoznavanje pisanja programom](PISANJE-PROGRAMOM.md), [vlastiti AI agent](AGENT-MCP.md) i [provjera podudarnosti](istrazivanja/PROVJERA-PODUDARNOSTI-ISTR.md).
- Istraživanja od 24. 12. o [prijavi i ISVU-u](istrazivanja/AAI-ISVU-ISTRAZIVANJE-2026-12-24.md) (158), [sigurnosti](SIGURNOST-GDPR-ISTRAZIVANJE-2026-12-24.md) (140) i [prodaji](PREZENTACIJA-PRODAJA-ISTRAZIVANJE-2026-12-24.md) (142). Trebaju zaseban plan.

## 9. Što nije utvrđeno

- Aplikacija nije pokretana za ovaj pregled. „Nema” znači da kod nije nađen pretragom.
- Za 11 stavki stanje se vidi tek u pregledniku.
- Kod svih oznaka „ima” i „dio” računalno je provjereno postoji li navedena datoteka i vodi li web kod do nekog zaslona. Radi li mogućnost ispravno, nije ispitano.
- Trajanje nije procijenjeno. Procjena ima smisla nakon IP-1 i prvih zadataka iz koraka 0.
