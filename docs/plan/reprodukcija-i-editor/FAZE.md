# Prva verzija i poslije probe

Generirano: `node scripts/faze.mjs`. Ne uređuje se ručno; iznimke su u `PRVA-VERZIJA.json`, a kartice u `RED.jsonl`.

Daniel, 31. 12. 2026.: prva verzija je editor, reprodukcija, predaja i osnovno ocjenjivanje. Ostalo dolazi poslije probe na fakultetu i ništa se ne briše.

- Prva verzija: 681 otvorenih kartica. Samo se one sada rade.
- Poslije probe: 548 otvorenih kartica. Ostaju u planu i uzimaju se nakon probe.

## Prva verzija

### P0 (6)

- TEH-49: Svaki element rada ima svoj identitet, izvor, natpis, podrijetlo i verzije
- OC-1: Rubrika s kriterijima vidljiva na probnoj (demo) verziji, nikad prazna stranica
- FAK-8-SRV: Prijava s neuključenog fakulteta javlja pravi razlog, tek nakon AAI potvrde
- FAK-8: Poruka da fakultet još nije uključen
- FAK-14-SRV: Ista korisnička oznaka nikad ne otvara tuđi stari račun
- FAK-16-SRV: Student s dva studija ima pravo na mentora po svakom

### E1 (18)

- R-51: Jasno piše je li rad spremljen, čeka li vezu i kad je zadnje potvrđen
- ED-POB-10.a: Nastavak pisanja ondje gdje se stalo
- ED-POB-10.b: Nastavak pisanja ondje gdje se stalo
- ED-POB-63: Novi radovi imaju sve nove alate; stariji kažu zašto alat nije dostupan
- EF-48: Stariji radovi prelaze na novi oblik dokumenta bez gubitka citata i komentara
- TEH-151: Datoteke se provjeravaju po sadržaju i granicama, opasna se odbija bez rušenja
- TEH-157: Složene datoteke obrađuju se odvojeno, uz granice i pokusne zlonamjerne datoteke
- GR-85: Na slaboj vezi prvo se šalje tekst, pa prilozi, sa stanjem po dijelu
- IDE-B1: Alati se učitavaju tek kad se otvore
- IDE-B4: Spremaju se samo promjene, ne cijeli dokument
- IDE-B8: Rad se otvara trenutačno i bez mreže
- IDE-B11: Manje ponovnih crtanja okolnih ploča dok se tipka
- ED-POB-19: Vrlo dugi radovi prikazuju se brže
- ED-POB-63-SRV: Poslužitelj otvara nove radove u inačici 5
- TEH-87: Bilježenje mjerenja i fotografija na terenu bez mreže, sukob se vidi
- TEH-158: Zastarjele izvedene slike se ne prikazuju, a brisanje ih ne dira izvornik
- IDE-S9: Gumb „nastavi ovdje” za prelazak s drugog uređaja
- IDE-B9: Sljedeći vjerojatni rad priprema se u mirovanju

### E2 (27)

- ED-POB-03: Brži odabir rečenice, odlomka i bloka mišem i tipkovnicom
- ED-POB-12: Desni klik nudi popravak nalaza, obično lijepljenje, izvor i pitanje nastavniku
- ED-POB-37: Lijepljenje iz Docsa, Worda i weba čuva navode i bilješke
- ED-POB-76: Svaka radnja dostupna i na listu i u prozoru
- ED-POB-94: Naslovi, potpisi i opisi uređuju se klikom ondje gdje stoje
- ED-POB-96: Fusnota, navod, poveznica i referenca mijenjaju se u prozorčiću uz mjesto
- EF-219: Upoznavanje s aplikacijom može se preskočiti i nastaviti, po ulozi
- TEH-143: Traženje po formulama, simbolima, vrijednostima i oznakama unutar svojih radova
- NAR-2: Uz naredbu se vide prečac i razlog zašto nije dostupna
- NAR-4: Jedna naredba ima jedan naziv svugdje
- NAR-7: Sve se može umetnuti kosom naredbom
- NAR-10: Sitnice: savjet o prečacu, brzo poništavanje, veće mete
- IDE-V3: Uski rub uz tekst s oznakama komentara i nedostajućih izvora
- IDE-R3: Gumb za sljedeće mjesto bez izvora, redom kroz rad
- IDE-R13: Donja traka: riječi, navodi, mjesta za provjeru i komentari
- ED-KRUG-02: Krug za prazan redak i ćeliju tablice
- ED-STUD-MANJE-KONTROLA.a: Manje gumba na zaslonu i poruka „Za provjeru” na jednom mjestu
- ED-STUD-MANJE-KONTROLA.b: Manje gumba na zaslonu i poruka „Za provjeru” na jednom mjestu
- ED-POB-77.a: Klik na ručku ili plus otvara krug s radnjama za taj blok
- ED-POB-77.b: Klik na ručku ili plus otvara krug s radnjama za taj blok
- ED-POB-77.c: Klik na ručku ili plus otvara krug s radnjama za taj blok
- ED-POB-78: Drugi krug s pregledom promjene na listu prije potvrde
- ED-POB-79: Krug po mjeri: student bira svojih pet radnji
- ED-POB-82: Povlačenje jednog ili više blokova uz crtu koja pokazuje mjesto
- NAR-8: Sve površine pune se iz jednog popisa naredbi
- NAR-9: Kratka stalna traka i gumbi prema fazi rada
- ED-KRUG-03: Jedan izbornik umjesto alatne trake i ploča

### E3 (33)

- ED-POB-101-SRV: Novi redak u odlomku se sprema, uvozi i izvozi
- ED-POB-113: Više vrsta i boja podcrtavanja
- ED-POB-113-SRV: Oblik i boja podcrtavanja se spremaju i izvoze
- ED-POB-114.a: Boja slova i marker iz iste palete čitljivih boja
- ED-POB-114.b: Boja slova i marker iz iste palete čitljivih boja
- ED-POB-116.a: Kapitalke, razmak slova i prikaz skrivenih znakova
- ED-POB-116.b: Kapitalke, razmak slova i prikaz skrivenih znakova
- ED-POB-118: Prored, razmaci, uvlake, obrub i podloga odlomka
- ED-POB-118-SRV: Svojstva odlomka se spremaju, uvoze i izvoze
- ED-POB-119: Naslov ne ostaje sam na dnu i odlomci se drže na okupu
- ED-POB-119-SRV: Pravila tijeka teksta prenose se u izvoz
- ED-POB-120.a: Popisi s a), (i), 1.1, vlastitim znakom i početnim brojem
- ED-POB-120.b: Popisi s a), (i), 1.1, vlastitim znakom i početnim brojem
- ED-POB-120.c: Popisi s a), (i), 1.1, vlastitim znakom i početnim brojem
- ED-POB-122: Rastavljanje riječi po jeziku i neprekidivi znakovi
- ED-POB-123: Zaglavlje s poglavljem, „stranica X od Y”, parne i neparne, rub za uvez
- ED-POB-123-SRV: Zaglavlja i podnožja po odjeljku u izvozu
- IDE-V10: Sličice stranica za skok na stranicu
- ED-FAK-09: Odjeljci stranice: svoje zaglavlje, rimski brojevi na početku, položena stranica
- ED-POB-70: Dvije stranice jedna uz drugu
- ED-POB-101: Shift+Enter radi novi redak unutar odlomka
- ED-POB-114-SRV: Boja slova se sprema, uvozi i izvozi
- ED-POB-116-SRV: Kapitalke i razmak slova se spremaju i izvoze
- ED-POB-117: Stilovi odlomka: jedna promjena mijenja sve odlomke tog stila
- ED-POB-117-SRV: Stilovi odlomka kao pravi stilovi u Wordu i ODT-u
- ED-POB-121: Tabulatori s točkicama i vodoravna crta
- ED-POB-121-SRV: Tabulatori i crta se spremaju i izvoze
- ED-POB-122-SRV: Isto rastavljanje u PDF-u i Wordu
- ED-POB-124: Tekst u dva ili tri stupca i brojevi redaka
- ED-POB-124-SRV: Stupci i brojevi redaka u izvozu
- ED-POB-125: Tekstni okvir uz tekst koji se pomiče i širi
- ED-POB-125-SRV: Tekstni okvir se sprema, uvozi i izvozi
- TEH-117: Provjera prije tiska velikih formata: crte, sivi tonovi, margine, mjerilo

### E4 (46)

- ED-POB-26: Nepotpun izvor ne ispada; polja DOI, ISBN, izdanje, prevoditelj, serija, datum pristupa
- ED-POB-26-SRV: Poslužitelj prima nova polja izvora i nepotpune izvore
- ED-POB-28: Izvještaj uvoza po zapisu s popravkom i spajanje duplikata
- ED-POB-29: Navod s više izvora, uvodom i dodatkom, bez autora, vrste lokatora
- ED-NOV-15: Arhivska poveznica i automatski datum pristupa mrežnom izvoru
- ED-POB-107: Navodi i popis literature po potvrđenom stilu fakulteta
- ED-POB-107-SRV: Poslužitelj šalje stil fakulteta i isti koristi u izvozu
- ED-POB-108: Popis literature ima red i skupine po pravilu stila
- ED-POB-109: PDF povučen na literaturu postaje izvor s priloženom datotekom
- ED-POB-110: Cijeli popis literature uveze se odjednom i poveže s navodima
- ED-POB-170: Hrvatske knjige i članci provjeravaju se i na Hrčku i Dabru
- EF-155: Tablica literature: pitanje, metoda, nalaz i ograničenje po izvoru
- TEH-18: Norma se navodi oznakom i člankom kao izvor
- TEH-164: Uz tuđu sliku, nacrt i podatke zapisani autor, licenca i rok uporabe
- TEH-249: Upozorenje da je citirani izvor povučen ili ispravljen
- OC-342: Primarni i sekundarni izvori su označeni
- OC-347: Student traži hrvatsku literaturu (Hrčak, CROSBI) iz uređivača
- V5: Svaki doslovni navod ima isječak stranice izvora kao potvrdu
- IDE-A10: Uz izvor zapis zašto je uzet i gdje, vidljiv i pri citiranju
- IDE-R1: Bilješka o rupi (mjesto bez izvora) dolazi i na drugi uređaj
- IDE-R2: Kod popunjavanja rupe prvo ponuditi izvore iz istog poglavlja
- ED-FAK-02: Više stilova navođenja: MLA, Harvard, ISO 690 i drugi
- ED-FAK-03: Bilješke po Chicagu: prvi navod puni, zatim kratki i „isto”
- ED-FAK-05: Još vrsta izvora: arhivska građa, norma, patent, podaci, program, intervju, umjetničko djelo, film i zvuk
- ED-NOV-10: Isticanja i bilješke u PDF izvoru ostaju na mjestu i idu u bilježnicu
- ED-NOV-15-SRV: Poslužitelj prima arhivsku poveznicu izvora
- ED-POB-108-SRV: Isti red i skupine literature u izvozu u Word, ODT i PDF
- ED-POB-112: Novi izvor iz Zotera ili Mendeleya sam se pojavi u radu
- ED-POB-112-SRV: Sigurna veza s knjižnicom studenta: dopuštenje, ključ i opoziv
- ED-POB-170-SRV: Pretraga domaćih radova samo po podacima izvora
- TEH-93: Norma se navodi bez kopiranja njezina teksta, izvadak samo uz licencu fakulteta
- TEH-250: Ispravan navod tuđe slike ili teksta po licenci i provjera smije li se objaviti
- TEH-254: Popis hrvatskih javnih izvora podataka s licencama i pripisom
- OC-278: Zadani paket izvora uz zadatak, vidljivo odvojen od studentovih
- OC-337: Student zapisuje strategiju pretraživanja: baze, pojmovi, datum
- OC-340: Upozorenje na mogući predatorski časopis s putem provjere
- OC-341: Uz svaki izvor vidi se je li znanstveni, stručni, novinski ili podatkovni
- OC-344: Uz tvrdnju se vidi lanac do izvornog izvora
- OC-345: Uz izvor se bilježi financiranje i sukob interesa kad je poznat
- OC-346: Upozorenje na star izvor prema pravilu kolegija
- OC-350: Mrtva poveznica ili DOI izvora označeni su studentu prije predaje
- V16: Članak se otvara kroz pretplate fakultetske knjižnice
- IDE-R4: Jedan klik za slaganje navoda u istoj zagradi po stilu
- ED-FAK-04: Zakoni, presude i drugi pravni izvori s vlastitim poljima i hrvatskim pravnim stilom
- ED-FAK-04-SRV: Poslužitelj prima i izvozi pravne izvore
- ED-FAK-05-SRV: Poslužitelj prima i izvozi nove vrste izvora

### E5 (26)

- ED-POB-43: Popis slika i tablica s kratkim naslovom; jasna poruka kad je tablica prevelika
- ED-NOV-18: Provjera slika za daltoniste i crno-bijeli ispis; kredit i licenca
- ED-POB-92: Slike iz Worda ostaju pri lijepljenju ili se jasno ponudi dodavanje
- ED-POB-137: Duga tablica ponavlja zaglavlje, ima „nastavak” i bilješke ispod
- ED-POB-137-SRV: Ponavljanje zaglavlja i bilješke tablice u izvozu
- ED-POB-138: Gotovi oblici tablice, oblik brojeva i jednake širine
- ED-POB-140: Više vrsta grafikona s osima, greškama i regresijom
- ED-POB-143: Primaju se SVG, PDF, TIFF, HEIC i GIF uz okretanje i svjetlinu
- ED-POB-143-SRV: Sigurna obrada novih vrsta slika i vektorska slika u izvozu
- ED-POB-42: Poravnanje brojeva po stupcu i vjerna tablica u LaTeXu
- ED-POB-42-SRV: Word izvoz poravnanja po stupcu
- ED-POB-90: Izbor obruba tablice
- ED-POB-90-SRV: Obrubi tablice se spremaju i prenose u Word i ODT
- ED-POB-136: U ćeliji se može oblikovati, umetnuti formulu, navod i fusnotu
- ED-POB-136-SRV: Bogat sadržaj ćelije se sprema, uvozi i izvozi
- ED-POB-139: Računi u tablici rada koji se sami osvježe
- ED-POB-139-SRV: Izraz ćelije se sprema, a u izvoz ide broj
- ED-POB-141: Više slika u jednoj s potpisima (a), (b), (c)
- ED-POB-141-SRV: Skupina slika u spremanju, popisu i izvozu
- ED-POB-142: Strelice, kote, uvećanje i zamućivanje na slici
- ED-POB-142-SRV: Oznake slike se spremaju i izvoze
- TEH-78: Slika uzorka s mjernom trakom, oznakama i povećanjem, izvornik netaknut
- OC-343: Slika bez izvora i prava uporabe označena je prije predaje
- SL-3: Manja inačica slike za čitanje na ekranu i pamćenje u pregledniku
- SL-4: Manje slike u izvezenom Wordu i PDF-u
- SL-5: Trajno spremište slika i sigurnosna kopija prije objave

### E6 (19)

- ED-POB-44: Jasne pogreške u formuli, kopiranje kao LaTeX ili slika, vlastite oznake
- ED-POB-46: Isticanje redaka koda, ispis u crno-bijelom i prijelom dugih redaka
- ED-POB-145: Poravnane jednadžbe, sustavi, brojevi (1a) i kretanje kroz matricu
- ED-POB-147: Svi traženi programski jezici u jednom popisu
- ED-POB-147-SRV: Prošireni popis jezika koda u spremanju i izvozu
- ED-POB-151: Strukturne kemijske formule i sheme reakcija na listu
- TEH-4: Proračun u više poravnatih redaka, mentor komentira pojedini korak
- TEH-8: Zalijepljena slika formule vodi se kao slika, ne kao formula
- TEH-89: Ćelija koda koja se može ponoviti: podaci, verzije, sjeme i izlaz
- ED-POB-45: Vizualni unos formula bez poznavanja TeX-a
- ED-POB-47: Naslov teorema, znak kraja dokaza i izbor brojača
- ED-POB-47-SRV: Word izvoz naslova teorema i brojača
- ED-POB-144: Dijagrami koji se crtaju i uređuju na listu
- ED-POB-144-SRV: Dijagram se sprema i izvozi kao vektorska slika s opisom
- ED-POB-146: Graf funkcije, skica i dijagram koji se mogu ponovno urediti
- ED-POB-148: Kod iz datoteke, usporedba prije i poslije i ispis programa
- GR-137: Proračun s odvojenim pretpostavkama, svaka promjena formule ima autora i razlog
- ED-FAK-07: Pseudokod i algoritmi s brojem i upućivanjem iz teksta
- PRAZ-31: Crtež opisan u TikZ-u i matematički dijagrami sa strelicama

### E7 (27)

- ED-POB-20: Pravila fakulteta i gramatika provjeravaju se nad tekstom rada dok se piše
- ED-POB-21: Nalazi podcrtani uz mjesto u tekstu, s popravkom, zanemarivanjem i isključivanjem
- ED-POB-23: Provjera sažetka i ključnih riječi prema pravilu fakulteta
- ED-NOV-03: Brojanje po pravilu fakulteta: znakovi, kartice, autorski arak, izjava o broju riječi
- ED-NOV-09: Nalazi za statistiku, prejake tvrdnje, jedinice i brojeve
- ED-NOV-11: Upozorenje studentu kad je parafraza preblizu izvoru
- ED-POB-163: Savjet o prvom licu navodi pravilo vlastitog fakulteta
- ED-POB-164: Bolja hrvatska gramatika iz Lekte, podcrtana u tekstu kad je pouzdana
- ED-POB-166: Svaki nalaz u „Provjeri rad” vodi na mjesto u radu
- ED-POB-167: Podcrtavanje i kartica Provjere kažu isto o stilu
- ED-POB-168: Usporedba s vlastitim izvorima: doslovni tekst bez navoda i brojke
- ED-POB-175: Savjet kad tablica ili slika nije spomenuta ili objašnjena
- ED-POB-176: Ravnoteža izvora po poglavlju
- ED-POB-179: Popravi u 15 minuta: nalazi poredani po trudu, popravak odjednom
- EF-269: Tipografski savjet o obliku, bez ikakve oznake o studentu
- OC-61: Mjesta podudaranja s izvorima uz kriterij izvora, bez postotka
- OC-62: Provjera postoje li citirani izvori, uz kriterij izvora
- OC-63: Jezik i pravopis kao kriterij uz Lektine prijedloge
- ED-POB-22-SRV: Vlastiti rječnik prati studenta na drugi uređaj
- ED-POB-171: Student vidi napredak od zadnje provjere: riješeno, ostalo, novo
- ED-POB-173: Brojke, metoda i nazivi u sažetku slažu se s tekstom rada
- ED-POB-174: Savjet kad se u zaključku prvi put pojavi nešto novo
- ED-POB-180: Savjet kad se kroz rad miješaju lice i vrijeme
- TEH-161: Upozorenje na zastarjelo izdanje norme, programa, karte ili podataka
- TEH-182: Rječnik struke kolegija koji nastavnik odobrava, za dosljedne pojmove
- V25: Uz engleski pojam predlaže se hrvatski stručni naziv
- PRAZ-36: Latinski nazivi vrsta pišu se kurzivom i provjerava se njihov oblik

### E8 (40)

- ED-POB-33: LaTeX izvoz sa stvarnim navodima povezanim s popisom izvora
- ED-POB-36: Uvoz s komentarima, većim datotekama i izvještajem što i gdje je izostalo
- ED-POB-62: Uvoz Worda unosi i tablice, slike, formule i fusnote
- ED-POB-62-SRV: Poslužitelj potvrđuje puni uvoz bez dvostrukog unosa
- ED-POB-160: Pristupačan PDF s provjerom prije preuzimanja
- ED-POB-160-SRV: Označeni PDF s poslužitelja i njegova provjera
- ED-POB-161: Radna kopija s oznakom „NACRT”, rasponom i dvije stranice na listu
- EF-253: Uvoz PDF-a jasno označen kao rekonstrukcija
- TEH-53: Izvoz u Word, PDF i LaTeX iz istog zapisa, uz provjeru povratnog uvoza
- TEH-252: Prije izvoza popis što se u formuli izgubi u Wordu
- OC-411: Uvoz studenata i grupa iz Merlina s pregledom prije primjene
- OC-415: Fakultet vidi što je poslano vanjskom sustavu, kome i kada
- FAK-24-SRV: Preuzeti Word i PDF imaju istu naslovnicu, sadržaj, literaturu i izjave kao list
- ED-POB-34: Uvoz iz Worda prepoznaje Zotero i Mendeley navode
- ED-POB-34-SRV: Poslužitelj čita Zotero i Mendeley polja iz Worda
- ED-POB-35: Uvoz čuva indekse, poveznice, podcrtano, popise i potpise slika
- ED-POB-35-SRV: Poslužitelj pri uvozu čuva preostalo oblikovanje
- ED-POB-36-SRV: Poslužitelj uvozi komentare iz Worda i prima veće datoteke
- ED-POB-51: Popis kratica u PDF-u, Wordu i LaTeXu, i bez zagrade
- ED-POB-51-SRV: Word izvoz popisa kratica
- ED-POB-53: Ono na zaslonu jednako je PDF-u; izvoz samo jednog poglavlja
- ED-POB-53-SRV: Poslužitelj izvozi odabrani dio rada
- ED-NOV-21: Izvezena datoteka dobiva naziv po pravilu repozitorija
- ED-NOV-21-SRV: Poslužitelj imenuje datoteku po pravilu repozitorija
- ED-POB-75-SRV: Provjera da izvoz i ponovni uvoz ne gube sadržaj
- ED-POB-161-SRV: Oznaka i raspored stranica u PDF-u
- EF-249: Izvoz članka u znanstvenom zapisu JATS uz provjeru ispravnosti
- EF-250: Izvoz humanističkog rada u zapisu TEI
- TEH-27: Izvoz sheme u vektorsku i običnu sliku te u zapis za LaTeX
- TEH-94: Čitanje skeniranog teksta i tablice uz potvrdu svakog polja
- TEH-166: Izvezeni proračun i crtež nose napomenu da nisu ovjereni projekt
- OC-401: Razmjena popisa, kolegija i ocjena standardom OneRoster
- OC-402: Izvoz zadatka i rezultata u obliku QTI
- OC-403: Događaji ocjenjivanja za analitiku fakulteta uz pravnu osnovu
- OC-404: Zapisi o predaji i povratnoj informaciji u sustav učenja fakulteta
- OC-407: Podaci o ocjeni studenta na razmjeni preko Erasmus Without Paper
- OC-409: Vanjski sustav čita rubrike i ocjene s istim ovlastima i dnevnikom
- OC-410: Obavijesti sustavu fakulteta o predaji, objavi i žalbi, bez ocjene u poruci
- OC-413: Isti kriterij i ishod imaju isti identifikator u svim sustavima
- V15: Iz rada nastaju pristupačne inačice: EPUB, zvuk i sažetak lakim jezikom

### E9 (31)

- ED-POB-38: Kurziv, indeks, poveznica i navod iz popisa izvora u fusnoti
- ED-POB-39: Upućivanje na fusnotu i ploča svih bilješki s uređivanjem
- ED-POB-40: Više oblika upućivanja i popis pokvarenih upućivanja s popravkom
- ED-POB-41: Upućivanje na dokaz, sažetak i priloge; pametni oblik u LaTeXu
- ED-POB-48: Poglavlja bez broja i sadržaj s brojevima stranica
- ED-POB-48-SRV: Word sadržaj kao pravo polje i poglavlja bez broja
- ED-POB-50: Puni nazivi kratica spremljeni u rad i upozorenja o njihovoj uporabi
- ED-POB-126: Referenca klikom na cilj ili upisom @ i natpisa
- ED-POB-127-SRV: Raspon, više ciljeva i oznaka mjesta kao polja u Wordu
- ED-POB-128: Skok na cilj i povratak; vidi se gdje se tablica ili slika spominje
- ED-POB-129: Popisi formula, koda, priloga, propisa i sudske prakse
- ED-POB-131: Kazalo pojmova i imena iz označenih mjesta u tekstu
- ED-POB-132: Polja koja se sama osvježe: datum, naslov, poglavlje, mentor, broj stranica
- ED-POB-134: Napredno traženje i „Idi na” stranicu, tablicu ili fusnotu
- TEH-3: Formule se same numeriraju i na njih se upućuje klikom
- TEH-137: Numeriranje po radu ili poglavlju, prilozi vlastitim oznakama, natpis na traženoj strani
- TEH-146: PDF s klikabilnim popisima i provjera slomljenih poveznica prije predaje
- ED-FAK-08: Jednadžbe i teoremi broje se sami, i po poglavlju, a upućivanje prati broj
- ED-POB-13: Povlačenje poglavlja i blokova mišem ili tipkama
- ED-POB-50-SRV: Poslužitelj čuva nazive kratica uz rad
- ED-POB-74: Krajnje bilješke i brojanje fusnota po poglavlju
- ED-POB-74-SRV: Uvoz i izvoz krajnjih bilješki u Wordu
- ED-POB-127: Referenca na stavku, odlomak, redak; raspon i „vidi gore”
- ED-POB-129-SRV: Popisi su prava polja u Wordu i ODT-u
- ED-POB-130: Prilozi s vlastitom numeracijom i popisom
- ED-POB-130-SRV: Prilog kao vrsta poglavlja u spremanju i izvozu
- ED-POB-131-SRV: Oznake pojmova se spremaju i postaju kazalo u Wordu
- ED-POB-132-SRV: Polja se spremaju i izvoze
- TEH-50: Student upisuje odakle je element; bez upisa stoji podsjetnik, bez bodova
- IDE-V8: Umanjena karta dugog rada sa strane
- ED-POB-182-SRV: Indeks i eksponent u fusnoti na poslužitelju

### E10 (29)

- R-123: Plan rada na početku, promjene s razlogom i usporedba plana s ostvarenim
- ED-NOV-13: Dvojezični pojmovnik rada s provjerom dosljednosti
- ED-POB-59: Izbor položaja retka, fokus na rečenicu i tihi podsjetnik na odmor
- ED-NOV-20: Pregled poglavlja kao redovi sa sažetkom i premještanjem
- ED-POB-172: Usporedba najavljenog u uvodu s poglavljima i zaključkom
- EF-31: Kostur rada složen iz rubrike, s pitanjem za svako poglavlje
- EF-100: Pitanje poglavlja stalno je vidljivo dok se piše
- EF-191: Popis koraka za prvi rad na oglednom primjeru
- EF-201: Vježba citata, parafraze i sažetka prije prvog rada
- V22: Kad student zapne, uređivač predloži najmanji sljedeći korak
- IDE-S1: Student vidi koliko je kojeg dana napisao po poglavlju
- IDE-S8: Studentov vlastiti popis provjera prije slanja
- IDE-F4: Pretraga kroz sve vlastite radove i bilješke
- IDE-V6: Stablo argumenta: teza, tvrdnje i dokazi
- ED-POB-24-SRV: Vlastiti ciljevi po poglavlju prate studenta na drugi uređaj
- ED-POB-49: Status poglavlja, dublje razine i popis definicija u strukturi
- ED-NOV-14: Povezane bilješke među odlomcima i izvorima, izvan predaje
- ED-NOV-14-SRV: Poslužitelj čuva veze među bilješkama
- ED-POB-115: Boje kojima student da značenje, skok po njima i čist izvoz
- ED-POB-178: Moje česte greške: osobni popis samo na uređaju studenta
- ED-POB-181: Uz česte mentorove komentare objašnjenje što se traži i pitanja za provjeru
- EF-162: Provjera odgovara li naslov sadržaju rada
- EF-170: Dnevnik odluka: student zapiše zašto je promijenio strukturu ili metodu
- EF-221: Refleksivni dnevnik s privatnim i podijeljenim dijelom
- OC-302: Okvirni raspon sati za zadatak iz opsega i vrste
- OC-332: Studentova bilješka o strategiji pisanja prije nacrta
- V33: Knjižnica dobrih radova fakulteta po metodi
- V49: Vođeni program diplomskog u 90 dana s fazama i skupinom
- IDE-V4: Prsten cilja po poglavlju

### E11 (14)

- ED-POB-54: Usporedba bilo kojih dviju verzija i imenovane verzije s bilješkom
- ED-POB-55: Usporedba pokazuje promjene formula, slika, tablica i premještene odlomke
- ED-POB-56: Rok uz obvezni komentar, privatna bilješka mentora, promjene po danu
- ED-POB-56-SRV: Poslužitelj čuva rokove uz komentar i promjene po autoru
- ED-POB-57: Komentar na sliku, tablicu, formulu ili bilješku i bolji filtri
- ED-POB-73: Praćene izmjene: prijedlog u tekstu, prihvaćanje po izmjeni, izvoz u Word
- ED-POB-73-SRV: Poslužitelj za umetanje, više odlomaka i Word praćene izmjene
- TEH-175: Komentari s vrstom, rokom i ponovnim otvaranjem kad se element promijeni
- IDE-N12: Povijest jednog odlomka kroz sve runde
- ED-POB-58: Komentari u Wordu po izboru i ispis s marginama
- ED-POB-58-SRV: Poslužitelj upisuje prave Word komentare na mjesto
- ED-POB-169: Komentari mentora iz Worda postaju zadaci koje student rješava
- TEH-41: Komentar na ćeliju ili redak i usporedba tablice po ćelijama
- TEH-260: Izvoz mentorovih komentara u otvoren standard čitljiv izvan aplikacije

### E12 (30)

- ED-NOV-19: Blok-citat po pravilu o duljini i zaglavlje za recenziju knjige
- ED-POB-150: Stranice A3, položene stranice i ploče sa slikama
- ED-POB-150-SRV: Veličina stranice po odjeljku u izvozu
- ED-POB-153: Ispis iz SPSS-a, R-a ili Excela postaje tablica po obliku fakulteta
- TEH-2: Skup simbola u formulama prema struci i fakultetu
- ED-NOV-06: Disertacija od članaka: status objave, doprinos, dozvole
- ED-NOV-06-SRV: Poslužiteljska podloga za rad od članaka
- ED-NOV-07: Vremenska crta slučaja, izjava o pristanku i sažetak sa zaglavljima
- ED-NOV-07-SRV: Word izvoz vremenske crte i strukturiranog sažetka
- ED-NOV-08: Tablica mjerenja s nesigurnošću; etički blok i vremenski plan
- ED-NOV-08-SRV: Word izvoz mjerenja i etičkog bloka
- ED-NOV-17: Plakat i prezentacijski list rada
- ED-NOV-17-SRV: Izvoz plakata na poslužitelju
- ED-NOV-19-SRV: Word izvoz zaglavlja recenzije
- ED-POB-103: Vrsta rada i fakultet određuju koji alati stoje prvi
- ED-POB-154: Upitnik s ljestvicom i prijepis s brojevima redaka, bez imena
- ED-POB-154-SRV: Prijepis i upitnik se spremaju i izvoze
- ED-POB-155: Pravni radovi: brojevi odlomaka, članak–stavak–točka i inačica propisa
- ED-POB-155-SRV: Brojevi odlomaka i pravne razine u izvozu
- ED-POB-156: Kontrolne liste za medicinske radove uz tekst
- ED-POB-157: Glose, numerirani primjeri i tipkovnica za IPA
- ED-POB-157-SRV: Glose i primjeri se spremaju i izvoze kao tablica
- ED-POB-158: Stihovi s brojevima, izvornik uz prijevod i kritički aparat
- ED-POB-158-SRV: Stihovi, usporedni tekst i aparat u izvozu
- ED-POB-159: Notni primjer s potpisom i brojem
- EF-223: Predložak tehničkog izvještaja: problem, rješenje, provjera, ograničenja
- GR-144: Poslovni slučaj u kojem preporuka pokazuje na kojim pretpostavkama stoji
- V40: Nastavnici pišu vlastite članke u istom uređivaču
- V43: Isti uređivač za pravne podneske i službene dokumente
- PRAZ-33: Vremenska crta za povijesne radove

### R1 (3)

- R-185: Od pregleda do detalja: sužavanje, povezivanje i izvoz odabranog dijela
- R-63: Stanje se vidi prelaskom preko trake, a vježba obrane na kopiji ne dira predani rad
- R-42: Sužavanje trenutka kad se odlomak promijenio u nekoliko koraka

### R2 (6)

- R-1: Student i nastavnik prekidačem vide točno isti prikaz, uz poruku da skrivenih polja nema
- R-7: Svako poglavlje ima svoju traku i otvara se njegova reprodukcija, vidi se redoslijed nastanka
- R-16: Nekoliko ključnih trenutaka nastanka rada, svaki s poveznicom u reprodukciju
- OC-49: Sažetak nastanka rada uz rubriku
- R-201: Redoslijed i grupiranje studenta ostaju, a izvedeni prikazi jasno su označeni
- R-24: Na mobitelu priča, ključni trenuci i izjava na jednom zaslonu, detalji na dodir

### R3 (6)

- R-79: Za svaku promjenu vidi se što, kada, gdje i kako je nastala, od izvora do cijelog rada
- R-145: Diktiranje i pomoćna tehnologija prikazuju se kao ravnopravan način unosa
- R-74: Slojevi teksta, navoda, izjave, komentara i objašnjenja pale se i gase u reprodukciji
- R-150: Za odlomak se vidi na čemu se temelji i što o njemu ovisi, uz upozorenje na prekinutu vezu
- R-97: Svaki prijedlog ima stanje: predložen, prihvaćen, odbijen, povučen, ugrađen
- TEH-51: Uvezeni element je označen, a vidi se što je dorađeno u aplikaciji

### R4 (4)

- R-12: Obrisani odlomci mogu se pregledati i vratiti kao nova verzija
- R-65: Čitanje po verziji i po danu; vraćanje stvara novu verziju, a predana se ne mijenja
- R-111: Alternativna inačica argumenta kao grana koju se može usporediti i spojiti
- OC-60: Usporedba dviju poslanih verzija grupirana po kriterijima rubrike

### R5 (2)

- R-8: Svaki izvor kroz vrijeme: kad je dodan, gdje citiran, je li nađen u katalogu i je li uklonjen
- R-9: Po odlomcima kroz vrijeme vidi se prijedlog iz AI pomoćnika, prihvaćeno, odbijeno i izjava

### R6 (7)

- R-10: Komentar mentora, dorada prije i poslije i zatvaranje kao nit u reprodukciji
- R-30: Mentor složi popis trenutaka za razgovor, a student ga vidi unaprijed
- R-22: Nastavnik prati pisanje uživo, student to vidi, a poslije se reproducira
- R-38: Student jednim klikom javlja mentoru da je zapeo
- OC-50: Od kriterija do odlomka i njegove povijesti
- R-193: Mentor planira intervencije s razlogom i ostavlja izvještaj zamjeni
- EF-172: Nastavnik postavi pitanje uz točan trenutak reprodukcije rada

### R7 (8)

- R-121: Nastavnik najprije čita trenutak, zatim studentovo objašnjenje; student vidi isti redoslijed
- R-14: Pitanja za usmenu obranu iz nastanka rada, koja student vidi unaprijed
- R-15: Student se priprema za obranu na trenucima iz vlastitog rada i vježba s odbrojavanjem
- R-135: Razgovor počinje slobodnim studentovim iskazom, a zapis razgovora student vidi i ispravlja
- OC-191: Pitanja recenzenta za obranu vezana na kriterij
- OC-192: Zapis obrane i odluke povjerenstva odvojen od ocjene teksta
- R-134: Drugi nastavnik čita činjenice bez prvog zaključka, a treći presuđuje neslaganje
- OC-317: Postavke obrane: na daljinu ili u mirnoj prostoriji

### R8 (16)

- R-189: Predaja pamti koja je verzija aplikacije i pravila vrijedila
- R-25: Izvezeni rad nosi potpisane podatke o nastanku, izjavi i predaji, provjerljive bez računa
- R-57: Predaja ulazi u dnevni zapis ustanove koji student može sam provjeriti
- R-50: Fakultet može uključiti vanjsku potvrdu vremena predaje, bez slanja teksta
- R-58: Fakultet bira razinu dokaza predaje do kvalificiranog vremenskog žiga s obnavljanjem
- R-156: Ako ugovor prestane, sve se izvozi u otvorenom obliku i provjerava bez poslužitelja
- TEH-135: QR kod na potvrdi i ispisanom crtežu vodi na provjeru verzije
- OC-83: Izvoz zapisa ocjene: verzija, rubrika, bodovi, komentari i izjava
- OC-248: Fakultet može otići s rubrikama, ocjenama i komentarima u otvorenom obliku
- R-59: Arhivski paket rada po knjižničarskom standardu s provjerom cjelovitosti
- R-94: Iz svakog mjesta predane datoteke ovlaštena osoba otvara njegov nastanak
- R-26: Fakultet može preuzeti događaje kolegija u standardnom obliku, bez teksta rada
- R-71: Student pokazuje odabrane tvrdnje o nastanku bez teksta i cijelog zapisa
- TEH-245: Strojno čitljiv izvoz podrijetla rada za druge sustave
- OC-233: Student izvozi vjerodajnicu i bira s kim je dijeli
- OC-241: Objavljena ocjena ima potpisani otisak paketa evidencije

### R9 (17)

- R-117: Jasno je što se iz zapisa koliko čuva, a zapis u korist studenta ne briše se
- R-132: Prikaz kaže do kada je potpun, a kasno pristigle promjene vide se s oba vremena
- R-143: Uz prazninu u zapisu piše mogući uzrok: pad, bez mreže, uvoz, drugi uređaj ili nepoznato
- R-153: Pristup radu samo po potrebi i s rokom; hitni pristup je vidljiv studentu
- R-169: Uz svaku promjenu čuvaju se vrijeme uređaja, vrijeme poslužitelja i redni broj
- R-194: Sustav ne dopušta nemoguća stanja rada, a kvar zapisa nikad se ne tumači protiv studenta
- R-49: Prije predaje student vidi koliko se verzija čuva, koliko dugo i kad se briše
- R-61: Praznina zaustavlja reprodukciju s oznakom nepoznato i svaka tvrdnja ima razinu dokaza
- R-139: Prije uvoza, spajanja ili popravka sprema se stanje, a zahvat alata uvijek se razlikuje
- R-6: Student vidi svaki pristup svom radu u istoj crti kao i pisanje
- R-152: U postupku se ništa ne briše, a uskraćena stavka vidi se s vrstom, datumom i temeljem
- OC-85: Nova potvrda identiteta prije izvoza zapisa i promjene ocjene
- OC-245: Prigovor na točnost zapisa nastanka odvojen je od žalbe na ocjenu
- OS-2: Sažetak procesa i potvrda predaje pokazuju isti prekid kao reprodukcija
- EF-183: Bilježi se samo ono što treba za svrhu zadatka
- OS-1: Nakon odbijenog slanja student zadržava tekst i nastavlja, a prekid se vidi u reprodukciji
- OS-3: Isti oporavak slanja u prezentacijama i tablicama

### R10 (3)

- R-11: Formule, crteži, tablice i grafovi grade se korak po korak u reprodukciji
- R-21: Grupna reprodukcija po autoru: tko je što pisao i gradio na čijem odlomku
- R-77: Istodobne i vremenski nesigurne promjene stoje jedna uz drugu, bez izmišljenog redoslijeda

### R11 (14)

- R-155: Rad se uvijek čita po pravilima koja su vrijedila kad je zadatak počeo
- R-27: Uz svaku tvrdnju piše je li opažena, izjavio ju je student ili je izvedena
- R-172: Uz svaki broj piše na koji se zadatak, vrstu rada, način unosa i pravilo o AI-ju odnosi
- R-3: Uz veći umetak vidi se njegova priča: umetnut, dorađen, objašnjen i razgovor
- R-4: Student uz točan trenutak pričvrsti objašnjenje prije predaje, a nastavnik ga vidi prije razgovora
- R-18: Pravila kolegija provjerena iz zapisa, svaka stavka činjenica s poveznicom, bez ocjene
- R-122: Odmah se ističe samo činjenica iz zapisa, tumačenje nikad; vrste zadaje pravilo kolegija
- R-146: Student prije predaje mirno ispravi izjavu i izvore, a poslije predaje sam prijavi ispravak
- R-168: Promjena pravila prolazi obrazloženje, odobrenje, obavijest i vidljivo povlačenje
- EF-232: Student kroz kolegije prati vlastite revizije, dijeli samo uz svoj pristanak
- OC-54: Nastavnik uz kriterij sam označi mjesto za razgovor
- OC-55: Studentovo objašnjenje uz mjesto za razgovor i zatvaranje s razlogom
- EF-217: Nastavnik bira što se zbraja, a student taj izbor vidi
- TEH-52: Isti nacrt, tablica ili formula u dva rada prikazani kao činjenica s izjavom

### E13 (35)

- ED-POB-06: Čitač zaslona javlja spremanje, promjene i broj nalaza
- ED-POB-07: Uređivač dostupan čitaču zaslona, tipkovnici i visokom kontrastu
- ED-POB-08: Pisanje na mobitelu: tipkovnica ne zaklanja tekst, prozori stanu na uski zaslon
- ED-NOV-01: Provjera pristupačnosti dokumenta s popravkom
- ED-POB-60: Zapamćeno povećanje, objašnjen razmak za disleksiju, bolje čitanje naglas
- TEH-11: Na mobitelu tipkovnica simbola, a formula se ne lomi na malom ekranu
- GR-80: Komentari, prijedlozi, verzije i doprinos dostupni samo tipkovnicom
- OC-90: Ocjenjivanje na mobitelu bez vodoravnog pomicanja
- OC-311: Student na prvi pogled nalazi rok, opseg i kriterije
- NAR-6: Prečaci rade na hrvatskoj tipkovnici
- IDE-T1: Čitanje i komentiranje na mobitelu
- IDE-T3: Bilješka fotografijom ili glasom za kasnije
- IDE-T5: Instalacija na uređaj kao aplikacija
- OC-89: Ocjenjivanje radi s čitačem zaslona, dobrim kontrastom i tipkovnicom
- ED-STUD-KONTROLE-IMENA: Svaka kontrola ima ime i dovoljno veliku metu
- IDE-P6: Provjera da uređivač radi pri povećanju od 200 %
- EF-242: Izgovoreni tekst čuva se odvojeno od dotjeranog
- EF-245: Nastavnik olovkom piše po radu i prije potvrdi je li to komentar
- EF-262: Ponuda ranijih prijevoda samo iz vlastitog rada
- EF-286: Student diktira po dijelovima plana rada
- TEH-95: Pisanje olovkom na tabletu s prijedlogom oblika koji student prihvaća ili odbija
- TEH-131: Materijali razlikovani bojom i uzorkom, čitljivo i crno-bijelo
- TEH-139: Dvojezični natpisi i sažetak; decimalni zarez ili točka mijenja se samo u izvozu
- TEH-183: Prijevod tehničkog rada koji čuva formule i brojeve, kao nova verzija
- GR-79: Čitljiv popis tko je što promijenio od zadnjeg čitanja, i za čitač ekrana
- GR-86: Recenzija na mobitelu: jedan odlomak, jedna odluka, velike tipke
- OC-216: Čitač zaslona i druga pomoć pristupačnosti ne računaju se kao AI
- OC-225: Rubrika na više jezika s označenom mjerodavnom verzijom
- OC-226: Prijevod opisa razina objavljuje se tek nakon stručne potvrde
- OC-236: Rječnik kriterija za jezike regije uz lokalnu provjeru
- OC-305: Upute zadatka i kao zvuk ili video s titlovima
- OC-309: Rubrika i u jednostavnom jeziku, s istim kriterijima
- V10: Hrvatska i engleska verzija uz sebe, s oznakom zastarjelog odlomka
- IDE-T10: Način samo za čitanje na posuđenom ili javnom uređaju
- ED-FAK-10: Pisanje zdesna nalijevo (arapski, hebrejski) i pisma: ćirilica, grčki, kineski, japanski

### E14 (45)

- ED-POB-30: Stilovi navođenja potvrđeni s fakultetom i pravilan popis literature
- ED-POB-52: Oblik fakulteta jednak u PDF-u, Wordu i LaTeXu
- EF-10: Naslovnica i struktura rada same prema fakultetu s AAI prijave
- EF-208: Kratak sažetak pravila jednostavnim riječima i poveznica na pravilnik
- TEH-148: Uz zadatak je zaključana verzija pravila i predloška fakulteta
- OC-283: Student prije pisanja vidi uvjete: izvore, suradnju, AI razinu i vrijeme
- OC-284: Opseg rada s rasponom, obrazloženjem i objavljenim pravilom prekoračenja
- V2: Javni registar pravila fakulteta koji mogu čitati i drugi alati
- V46: Javna oznaka fakulteta s provjerenim pravilima
- IDE-F3: Predlošci po fakultetu i vrsti rada s obveznim dijelovima
- IDE-A5: Predlošci strukture (uvod, metode, rezultati, rasprava) po disciplini
- IDE-U1: Fakultet uređuje pravila rada (rokovi, opseg, AI) bez programera
- IDE-U4: Kalendar ispitnih rokova koji sam postavlja rokove radova
- FAK-3-SRV: Za svaki rad uvijek se zna koja pravila vrijede i odakle su
- FAK-6-SRV: Predlošci rada primaju stil važećeg fakulteta
- FAK-3: Zahtjevi i kostur rada prema pravilima vlastitog fakulteta
- FAK-5: Znak, naziv i pozdrav fakulteta za sve uloge
- FAK-6: Obrazac predloška rada bez zadanog tuđeg fakulteta
- FAK-20: Naslovnica na listu iz predloška fakulteta, popunjena sama
- FAK-21: Rad se odmah otvara s naslovnicom, sadržajem i literaturom
- FAK-22: Novi prazan rad otvara se već s dijelovima i izjavom
- ED-NOV-16: Upozorenje kad vrsta izvora nije dopuštena prema uputama fakulteta
- TEH-21: Predložak proračunskog elaborata iz pravila fakulteta
- TEH-149: Predložak i skup simbola prenose se među kolegijima uz vidljivog autora i izmjene
- TEH-184: Održavanje predložaka i simbola s vlasnikom, verzijom i probom prije objave
- TEH-246: Identifikatori osobe, ustanove i objavljenog rada u metapodacima uz provjeru oblika
- OC-304: Pravila kasne i ponovne predaje programa na jednom mjestu
- OC-319: Uz zadatak piše što je prilagođeno i kome se obratiti
- OC-351: Pravilo kolegija o ponovnoj uporabi vlastitog teksta
- V41: Iz PDF pravilnika nastaje nacrt pravila koji čovjek potvrdi
- V42: Paket za novu državu: pravopis, stilovi citiranja, repozitorij
- V44: Članak spreman za predaju časopisu prema njegovim uputama
- IDE-U2: Fakultetski rječnik dopuštenih izraza po struci
- FAK-7-SRV: Operater dodaje fakultet izborom iz popisa, podaci se popune sami
- FAK-9-SRV: Fakultet ima svoju boju s dobrim kontrastom
- FAK-7: Operater izabere fakultet i ne upisuje domenu ni naziv
- FAK-9: Boja fakulteta kao naglasak, podloga ostaje papir i grafit
- FAK-11: Kad fakultet ima više pravila, odlučuje studij; student bira jednom
- FAK-19: Uz naziv fakulteta uvijek piše sveučilište
- FAK-22-SRV: Početni dijelovi rada i izjava fakulteta i bez predloška nastavnika
- FAK-23-SRV: Osoba sama bira oblik student ili studentica, mentor ili mentorica
- FAK-23: Naslovnica i izjave koriste izabrani oblik i odobreni naslov
- FAK-26-SRV: Za svaki fakultet zapisano traži li sažetak, gdje i koliko dug
- FAK-28: Kad prijevod nije dopušten, engleski dio ostaje prazan uz razlog
- PRAZ-26: Posveta, zahvala i životopis kao gotovi dijelovi rada

### E15 (16)

- TEH-56: Pravila kolegija o AI pomoći vrijede i za crteže i formule, uz izjavu
- TEH-163: Izjava o AI pomoći po elementu: alat, verzija, što je napravljeno i kako provjereno
- TEH-248: Nacrt izjava uz rad iz zapisanog: podaci, financiranje, doprinos, AI
- GR-98: Izjava o pomoći izvana po vrsti (instruktor, tvrtka, obitelj, kolega), bez privatnih detalja
- GR-153: AI sugovornik u ulozi kritičara ili prvog čitatelja, ne piše u rad
- GR-159: Dopuštena razina AI-ja može biti različita po fazi zadatka, vidljivo prije početka
- OC-217: Prije vanjskog AI alata student dobiva napomenu o privatnosti
- OC-223: Student navodi alat ili model samo ako to pravilo fakulteta traži
- IDE-F6: Dva jezika jedan uz drugi i pomoć pri prijevodu kad zadatak to dopušta
- FAK-27-SRV: Prijevod sažetka samo kad zadatak to dopušta
- EF-126: Student prvo sam kaže što ne valja, pa tek onda dobiva prijedlog pomoćnika
- OC-48: AI pomoćnik studentu daje povratnu informaciju po kriteriju, bez bodova
- OC-222: Promjena AI pravila usred kolegija ne vrijedi unatrag za započete radove
- V18: Pomoćnik odgovara samo iz studentovih PDF-ova, s brojem stranice
- FAK-10-SRV: Tekst o uporabi alata dolazi od vlastitog fakulteta
- FAK-27: Engleski sažetak pojavljuje se uz hrvatski i ulazi u rad kad ga student potvrdi

### E16 (42)

- ED-POB-25: Jedan zaslon „spremno za predaju” s popisom svega otvorenog
- EF-207: Predaja vođena korak po korak, jedna radnja po koraku
- TEH-54: Potvrda predaje navodi elemente i njihove verzije s otiskom
- TEH-55: Provjera tehničkog rada prije predaje: natpisi, upućivanja, jedinice, izjave, opisi slika
- TEH-88: Iz fotografija se uklanjaju skriveni podaci, a student vidi što je uklonjeno
- TEH-134: Embargo i povjerljivi prilog tvrtke: javna verzija s uklonjenim sadržajem
- TEH-140: Student preuzima sve: tekst, elemente, tablice, crteže, priloge i povijest
- TEH-141: Rokovi čuvanja i brisanja po vrsti zapisa, s izvozom prije brisanja
- TEH-147: Izvezene datoteke bez osobnih podataka koje pravila fakulteta ne traže
- TEH-159: Sigurnosna kopija cijelog rada s probnim vraćanjem i provjerom otiskom
- TEH-173: Popis predanih listova i priloga s potvrdom primitka točne verzije
- GR-23: Predaja za grupu bilježi tko je predao, i svaki član dobije potvrdu
- GR-107: Predaja nedovršenog rada uz izjavu što nedostaje i zašto
- GR-174: Prije roka provjera nedostaje li dio, izjava ili literatura
- GR-197: Nakon studija rok za čitanje i izvoz vlastitih radova s najavom prije isteka
- GR-200: Vidi se tko je iz uprave pristupio podacima grupe, kada i zašto
- OC-43: Provjera prije predaje vezana na rubriku: opseg, citati, izjava
- OC-86: Arhiva ocjena s rokom čuvanja, brisanje ostavlja trag
- OC-243: Ovlasti ocjenjivača i administratora povremeno se provjeravaju i uklanjaju
- OC-244: Student traži uvid i ispravak podataka o ocjenjivanju, uz rok i odgovornu osobu
- OC-249: Student zna što se briše s računom, a što fakultet mora čuvati
- OC-251: Svaki pristup radovima i ocjenama vidi se u dnevniku
- ED-STUD-PRIJE-PREDAJE: Prozor prije predaje jasno kaže može li se predati i što samo upozorava
- IDE-U8: Obrasci prijave i obrane popunjeni iz rada
- IDE-U9: Fakultet postavlja koliko se čuvaju nacrti i komentari nakon obrane
- TEH-167: Gubitak računa ili promjena ustanove ne briše predani rad
- ED-NOV-02: Podaci o radu za repozitorij (sažeci, ključne riječi, licenca, pristup)
- ED-NOV-02-SRV: Poslužiteljska podloga za podatke o radu za repozitorij
- ED-NOV-05: Studenta upozori da ponavlja tekst iz svog ranije predanog rada
- ED-NOV-05-SRV: Poslužiteljska usporedba s vlastitim ranijim predajama
- EF-14: Kratak studentov osvrt uz predaju povezan s komentarima i izmjenama
- EF-78: Tri jasno odvojena načina pisanja s pravilima objavljenima unaprijed
- TEH-150: Arhiva ostaje čitljiva: otvoreni format uz izvor i povremena provjera otisaka
- TEH-155: Mentor, tvrtka i recenzent vide samo odobreni dio, uz rok i zapis pristupa
- TEH-156: Vodeni žig s primateljem na povjerljivom prilogu, uz napomenu o granicama
- TEH-165: Zamagljivanje lica i osobnih podataka, a točne koordinate samo ovlaštenima
- TEH-257: Pohrana u repozitorij s potvrdom primitka i statusom
- OC-255: Student daje i opoziva pristanak da mu rad bude ogledni primjer
- OC-306: Izbor pisanog, zvučnog ili video oblika predaje s istom rubrikom
- OC-308: Jednak prozor roka za sve, objavljen unaprijed
- V37: Izjave i suglasnost mentora potpisane digitalno
- FAK-18: Jasan prelazak na drugi fakultet i uvoz starog nacrta

### N1 (11)

- OC-3: Nastavnik slaže rubriku: kriteriji, opisi i razine s bodovima
- OC-4: Tri vrste rubrike: bodovi, postoci s težinom ili samo opis
- OC-8: Bodovanje kriterij po kriterij uz vidljiv opis razine
- OC-16: Ispravak ocjene uz obavezan razlog, povijest i obavijest studentu
- OC-34: Student označava gdje je kriterij pokriven i skače na to mjesto
- OC-36: Samoprovjera po kriteriju, bez bodova i bez slanja nastavniku
- OC-45: Kasna predaja po unaprijed objavljenom pravilu, bez skrivene kazne
- OC-53: Izjava o AI-ju vidljiva uz ocjenjivanje, ista rubrika za sve
- OC-133: Opisna ocjena bez brojke, s autorom
- OC-9: Sustav sam zbraja bodove rubrike i računa postotak
- OC-31: Gotovi hrvatski predlošci rubrika za seminar, esej, istraživački i završni rad

### N2 (16)

- R-20: Nastavnik vidi radove po vremenu predaje i filtrira po činjenicama, bez rangiranja
- EF-101: Zajednički kalendar točaka s mentorom: plan, nacrt, konačna verzija, obrana
- EF-194: Popis za nastavnika prije objave: zadatak, rubrika, razina pomoći, etape
- OC-14: Vođena završna povratna informacija: što je dobro, što nedostaje, što dalje
- OC-15: Jasna stanja: predano, u ocjenjivanju, ocijenjeno, objavljeno
- OC-17: Red ocjenjivanja po kolegiju, grupi, stanju i roku, bez rangiranja
- OC-22: Komentar vezan na odlomak i na kriterij
- OC-26: Nacrt ocjene sam se sprema i nastavlja gdje je stao
- OC-40: Komentar na nacrtu otvoren ili riješen, s odgovorom studenta
- OC-51: Uz komentar se vidi što je student poslije promijenio
- IDE-N1: Nastavnički pregled tko čeka povratnu informaciju i tko nije predao
- IDE-V5: Vremenska crta mentorstva od teme do predaje
- IDE-T7: Vertikalni pregled komentara za nastavnika na mobitelu
- GR-82: Upute zadatka provjere se na jednostavnost, a rok i rubrika su na jednom mjestu
- OC-28: Obavijest studentu da je ocjena objavljena, bez ocjene u poruci
- IDE-T2: Brzi odgovor mentoru bez otvaranja cijelog uređivača

### N4 (2)

- OC-273: Pitanja nastavniku prije objave: može li se zadatak riješiti bez gradiva
- FAK-15-SRV: Kolegij i rad znaju svoj fakultet i na zajedničkoj domeni sveučilišta

### T1 (2)

- TEH-190: Mohrova kružnica s koracima konstrukcije
- TEH-192: Smithov dijagram s točkom impedancije

### X (80)

- PL-3R01: Spajanje dokaznih PR-ova po valovima
- PL-3R02: 17 vrsta događaja u logu radnji
- PL-3R03: Kartica sesije i aktivno vrijeme
- PL-3R13: Paritet pogleda studenta i profesora
- PL-3R14: Što se ne bilježi i što log ne dokazuje
- PL-3R24: Događaji s filterima i CSV izvoz
- PL-3R26: Životni ciklus znaka
- PL-3R29: Proračun lažnih znakova i pauza pravila
- PL-3R36: Refleksija i dosje nastanka bez ocjene procesa
- PL-E03: Outline, skok na poglavlje, broj riječi ukupno i po poglavlju
- PL-E09: Plan sesije i nastavak gdje je student stao
- PL-E12: Provjera izmišljenog citata prije predaje
- PL-E16: Performanse na radu od 100 stranica, izmjereno
- PL-E28: Draft checkpoint vidljiv oboma
- PL-E33: Izvoz evidencije uz dodatnu potvrdu, trag u dnevniku
- ADM-KOR-2-SRV: Promjena uloge (mentor, asistent, demonstrator, admin), razlog, trag
- ADM-NOV-3-SRV: Obavijesti ustanove: publika (svi ili uloga), trajanje
- ADM-NOV-6-SRV: Sigurnost ustanove: obvezni drugi faktor za admine i mentore, trajanje sesije, aktivne sesije
- ADM-ZNK-1-SRV: Znak ustanove: boja naglaska iz palete, adresa, kontakt, pravilnik
- NTE-KOL-2-SRV: Poslužitelj za „Materijali i objave kolegija”: materijali po tjednima, vidljivost od datuma, objave
- NTE-PLO-1-SRV: „Što danas”: radovi za ocjenu (najstariji prvi), produljenja, mentorstva, pitanja, sve s izravnom radnjom; rok
- NTE-PRF-1-SRV: Postavke obavijesti po vrsti: predaja odmah ili dnevno, produljenje, pitanje, mentorstvo
- NTE-ZDK-1-SRV: Predlošci zadataka (vlastiti i fakultetski); rubrika iz banke s težinama; pregled „kako vidi student”, prema
- OPR-BAK-1-SRV: Popis kopija i probni povrat (samo staging, uz Daniela)
- PLT-UST-1-SRV: Popis ustanova: stanje (pilot, aktivna, zamrznuta), brojke
- PLT-UST-2-SRV: Nova ustanova: AAI domena, prvi admin, zadane postavke; spaja `lekta.faculty-requests`
- ADM-KOR-5-SRV: Zaključavanje i otključavanje računa uz razlog
- ADM-NOV-5-SRV: Zahtjevi ispitanika: uvid, ispravak, brisanje; rok 30 dana; zakonsko čuvanje blokira brisanje
- ADM-TRG-1-SRV: Izvoz traga pristupa i dnevnika radnji, uz zapis tko je izvezao
- IDN-10-SRV: Uklonjeni zapis iz ISVU-a: pristup prestaje, predani rad ostaje; povratak zapisa vraća isti upis
- IDN-14-SRV: Mjerenja i zapisi bez imena, a JMBAG se ne pojavljuje ni u jednom odgovoru ni zapisu
- IDN-2-SRV: Od AAI-ja se traže samo podaci koje on javno nudi; test uspoređuje popis s datiranom kopijom javnog opisa
- IDN-8-SRV: Čitač ISVU odgovora prema javnoj dokumentaciji, samo na lažnim odgovorima: poveznice, stranice, nepoznata
- OPR-ODR-1-SRV: Najava održavanja; ponuda produljenja roka za predaje u tom razdoblju
- PLT-DNE-1-SRV: Dnevnik platforme: nepromjenjiv zapis, izvoz
- PLT-POD-1-SRV: Podrška: sve prijave, dodjela, odgovor korisniku
- PLT-PRA-1-SRV: Verzije pravnih tekstova i ponovna potvrda korisnika
- PLT-ULO-1-SRV: Uloga `platform_admin`: migracija, RLS, obvezni drugi faktor, ugovor
- IDN-3: Popis podataka iz prijave: svrha, čuva li se, koliko i smije li se ne tražiti; tekst opisa usluge na hrvatskom
- IDN-6: Dijalog potvrde na ta tri mjesta
- IDN-13: Proba cijelog puta s lažnom prijavom: poveznica na zadaću, istek usred pisanja, povratak na isti tekst;
- IDN-16: Popis neprevedenih ekrana i njihov engleski tekst, najprije prijava, predaja i rokovi
- V9: Isti uređivač od maturalnog rada do doktorata
- IDE-R20: Pregled što još čeka poslužitelj, umjesto tihih isključenih stavki
- ADM-KOR-3-SRV: Pozivnica s unaprijed dodijeljenom ulogom; prijava i dalje isključivo AAI
- ADM-NOV-1-SRV: Odsjeci, studijski programi i razine; veza kolegija i rada na program
- ADM-NOV-2-SRV: Akademski kalendar: semestri, praznici, rokovi
- ADM-NOV-4-SRV: Predlošci e-poruka po ustanovi
- IDN-5-SRV: Zbroj uspjelih i neuspjelih prijava po ustanovi i danu, i popis domena koje nisu uključene
- IDN-9-SRV: Ponašanje kod preopterećenja i potrošene dnevne kvote, s rezervom za druge sustave ustanove
- NTE-NOV-2-SRV: Skupno ocjenjivanje odabranih predaja
- NTE-NOV-4-SRV: Ocjena usmenog dijela i zapisnik obrane s potpisom komisije
- NTE-NOV-6-SRV: Dolasci (uključuje ih fakultet)
- NTE-PRD-1-SRV: Filtri (predano, kasni, nije predano, ocijenjeno), poredak po vremenu; „Podsjeti sve koji nisu predali”
- NTE-TIJ-2-SRV: Poslužitelj za burzu tema po vrsti rada, kao pogled u Tijeku rada
- OPR-MRZ-1-SRV: Promet i latencija po ustanovi, blokirane IP adrese (čitanje)
- OPR-RED-1-SRV: Pozadinski poslovi: stanje, greške, ponovno pokretanje
- OPR-SLA-1-SRV: Dostupnost po dijelu i mjesecu
- PLT-UGO-1-SRV: Ugovori i licence po ustanovi (bez naplate; naplata ide samo uz Daniela)
- PLT-UVI-1-SRV: „Pogledaj kao korisnik”: samo čitanje, pristanak korisnika, vremensko ograničenje, trag vidljiv korisniku
- PLT-ZNA-1-SRV: Uključivanje funkcija po ustanovi
- STE-NOV-5-SRV: Sažetak podrijetla teksta za studenta: zbirno, bez pojedinosti izvora
- STE-RAD-1-SRV: Filtri (kolegij, stanje, godina); pretraga po naslovu i sadržaju; vlastite oznake
- STUDIO-09-SRV: STUDIO-09: poslužiteljski zadatak Studija bez zapisanog opisa
- IDN-5: Prikaz tih zbrojeva operateru
- IDN-11: Prikaz stanja veza administratoru i kratka poruka ostalima
- IDN-12: Četiri kratke upute: pad AAI-ja na dan roka, tko rješava koji problem, popis koraka za ISVU koordinatora,
- STUDIO-02: STUDIO-02: zadatak Studija bez zapisanog opisa
- STUDIO-03: STUDIO-03: zadatak Studija bez zapisanog opisa
- STUDIO-04: STUDIO-04: zadatak Studija bez zapisanog opisa
- STUDIO-05: STUDIO-05: zadatak Studija bez zapisanog opisa
- STUDIO-06: STUDIO-06: zadatak Studija bez zapisanog opisa
- STUDIO-07: STUDIO-07: zadatak Studija bez zapisanog opisa
- STUDIO-08: STUDIO-08: zadatak Studija bez zapisanog opisa
- STUDIO-10: STUDIO-10: zadatak Studija bez zapisanog opisa
- STUDIO-11: STUDIO-11: zadatak Studija bez zapisanog opisa
- STUDIO-12: STUDIO-12: zadatak Studija bez zapisanog opisa
- STUDIO-13: STUDIO-13: zadatak Studija bez zapisanog opisa
- STUDIO-14: STUDIO-14: zadatak Studija bez zapisanog opisa
- STUDIO-16: STUDIO-16: zadatak Studija bez zapisanog opisa

## Poslije probe

### E1 (1)

- GR-195: Grupa ne gubi rad kad član koji ga je započeo ode ili mu se zatvori račun

### E4 (2)

- GR-44: Grupa odbacuje izvor uz razlog svakog člana, i manjinski ostaje vidljiv
- GR-90: Jedan član doda izvor, drugi potvrdi navod u izvorniku

### E6 (2)

- GR-136: Programski kod grupe povezan s repozitorijem i pregledima, bez brojanja redaka
- GR-142: Koraci dokaza ili crteža s autorom, drugi član provjerava korak

### E10 (5)

- GR-47: Plan riječi po dijelu za dogovor grupe, bez ocjene
- GR-43: Vježba štafete: tvrdnja, dokaz, prigovor i zaključak pišu različiti članovi
- GR-129: Zajednička mapa tvrdnji, dokaza, prigovora i praznina uz odlomke
- GR-186: Član objasni svoj dio ostalima, a njihova pitanja vode ispravku teksta
- V24: Zajedničke tihe sesije pisanja, svatko piše svoj rad

### E12 (5)

- GR-134: Vježba sa slučajem: anonimiziran slučaj i potvrda mentora s terena
- GR-143: Anketa i intervju: dvoje neovisno kodira, neslaganja se rješavaju dogovorom
- GR-139: Grupni prijevod po segmentima s prevoditeljem, revizorom i nazivljem
- GR-140: Pravna ili poslovna simulacija s ulogama i odvojenim podnescima
- GR-150: Uz dio interdisciplinarnog rada zapisano je koja struka stoji iza tvrdnje

### R8 (1)

- OC-408: Prijepis ocjena u obliku ELMO za priznavanje

### R9 (1)

- GR-194: Student ospori zapis o tome tko je što napravio, a ispravak se doda uz nastavnikovu odluku

### E13 (3)

- GR-81: Član se nikad ne označava samo bojom: uz boju idu ime i uzorak
- GR-83: Bilješke ostaju na jeziku člana, a prijevod nosi ime prevoditelja i izvornik
- GR-84: Titlovi i prijepis za zvučne i video priloge grupe, s autorom i ispravcima

### E14 (1)

- V38: Pravila dvaju sveučilišta odjednom za zajednički rad

### E15 (5)

- GR-16: Svaki član daje izjavu o AI-ju za svoj dio, a zbirna se složi sama
- GR-158: Svaki član navede AI alate izvan aplikacije i svrhu, bez razgovora
- GR-96: Zajednički upit AI pomoćniku: tko je pitao, što je grupa uzela i zašto
- GR-156: AI sažetak sastanka samo uz pristanak svih, član ga ispravi prije spremanja
- GR-157: Vježba sa simuliranim klijentom ili ispitanikom, uvijek jasno označena

### E16 (6)

- GR-120: Arhiva grupe samo za čitanje do roka čuvanja, zatim brisanje sa zapisom
- GR-26: Nastavnik može grupnu predaju razdvojiti u pojedinačne uz obrazloženje
- GR-28: Izvoz zapisa za žalbu bez osobnih podataka drugih članova
- GR-119: Javna verzija rada nakon ocjene, bez osobnih podataka i uz pristanak svih
- GR-121: Rad se nastavlja sljedeći semestar kao nova verzija vezana uz staru predaju
- OC-316: Alternativa za grupni i usmeni oblik planirana unaprijed

### N1 (93)

- TEH-100: Ocjena po koraku proračuna i elementu prema mjerilima nastavnika
- TEH-113: Više mentora ocjenjuje isti ogledni rad radi usklađivanja kriterija
- GR-42: Član na usmenoj ili pisanoj obrani objašnjava odlomak koji nije pisao
- GR-100: Proizvod se ocjenjuje naslijepo, a prilagodba po članu dolazi tek poslije
- GR-106: Ocjena se objavi svim članovima istodobno, nakon zatvaranja procjene članova
- GR-171: Više ocjenjivača s istim primjerima za ujednačavanje i izjavom o sukobu interesa
- GR-173: Termini obrana s pristupačnim terminima i zamjenom bez kazne
- OC-5: Ljestvica bodova u ocjenu 1 do 5, s pragom prolaza vidljivim studentu prije predaje
- OC-30: Preuzimanje rubrike iz datoteke ili s prošlog zadatka
- OC-38: Ogledni rad s bilješkama po rubrici, primjer dobre i slabe razine
- OC-158: Revizija rubrike nakon semestra s razlogom i novom inačicom
- OC-186: Ponovna predaja nakon neprolaza po pravilu, strop ocjene samo ako je propisan
- OC-209: Uz svaki kriterij vidi se što je dopušteno po razini AI-ja
- OC-240: Stara rubrika i ljestvica ostaju dostupne za objašnjenje ocjene godinama
- OC-272: Uz svaku izmjenu rubrike vidi se zašto je napravljena
- OC-325: Student predviđa svoju razinu po kriteriju i sigurnost u procjenu
- EF-233: Pomoć nastavniku da složi rubriku iz ishoda
- EF-277: Nastavnik na uzorku usporedi svoje bodove i prijedlog prije uključivanja
- TEH-97: Svaki student dobiva svoje ulazne vrijednosti zadatka
- TEH-111: Prilagodbe ocjenjivanja: uvećanje, čitač zaslona, dodatno vrijeme, razlog ne vide drugi
- GR-24: Nastavnik unaprijed objavi kako se ocjenjuje grupa: zajednički, mješovito ili pojedinačno
- GR-78: Pitanja i odgovori s obrane pred drugom grupom vežu se uz odlomak
- GR-99: Drugi nastavnik provjeri uzorak ocjena grupa prije objave
- GR-101: Odvojene rubrike za proizvod i za suradnju
- GR-102: Primjeri ocijenjenih radova uz dopuštenje autora, za uvježbavanje prije rada
- GR-145: Dvije ustanove ocjenjuju isti grupni rad, svaka svoje studente
- GR-170: Unaprijed objavljen nasumični uzorak za usmenu obranu, s jednakom zamjenom
- OC-10: Kriterij koji nije primjenjiv izuzima se po vidljivom pravilu, nikad tiha nula
- OC-11: Obavezni kriteriji i uvjeti prolaza prije objave ocjene
- OC-35: Savjet studentu kad nedostaje zaključak, izvori ili naslovnica
- OC-37: Student nakon objave vidi gdje se njegova procjena razlikuje od nastavnikove
- OC-52: Kriterij izvora pokazuje citate bez zapisa i zapise bez citata
- OC-58: Ocjena obrane kao dio ocjene rada, težina vidljiva prije predaje
- OC-64: Greška koju stvara aplikacija ne skida bodove za oblikovanje
- OC-92: AI složi nacrt rubrike iz ishoda učenja, nastavnik ga uređuje i objavljuje
- OC-95: Prije izmjene rubrike vidi se na koje ocijenjene radove utječe
- OC-96: AI predloži bodove po kriteriju uz mjesto u tekstu, nastavnik potvrđuje svaki kriterij
- OC-129: Ocjenjivanje 'ispunjeno' ili 'još nije' po unaprijed danim zahtjevima
- OC-130: Paketi zadataka koji vode do ocjene, objavljeni unaprijed
- OC-131: Ponovna predaja do praga uz ograničen broj pokušaja
- OC-132: Unaprijed zapisan dogovor o opsegu i razini rada za ocjenu
- OC-135: Student predlaže ocjenu s obrazloženjem, odlučuje nastavnik
- OC-136: Studenti predlažu kriterije prije zaključavanja rubrike
- OC-137: Student bira težine kriterija unutar nastavnikova raspona
- OC-138: Izborni kriteriji iz ponuđenog skupa
- OC-140: Ukupni dojam uz kriterije, razlika se mora obrazložiti
- OC-141: Prikaz po svakom standardu umjesto prosjeka
- OC-142: Pravilo najboljeg pokušaja umjesto prosjeka
- OC-143: Pravilo da noviji pokušaj vrijedi više, težine vidljive unaprijed
- OC-144: Način ocjenjivanja zaključan prije početka, promjena traži obavijest
- OC-152: Stručni pregled rubrike prije prve uporabe, zapisan uz inačicu
- OC-154: Oznaka graničnog rada za drugo čitanje po pravilu
- OC-156: Nova rubrika isprobava se na oglednim radovima prije uporabe
- OC-157: Provjera razumiju li studenti opise razina
- OC-161: Predložak za laboratorijski izvještaj: metoda, podaci, nesigurnost
- OC-162: Predložak za programski zadatak: kod, testovi i obrazloženje odluka
- OC-163: Predložak za pravni problem: činjenice, pravilo, primjena, zaključak
- OC-164: Predložak za klinički slučaj: sigurnost, anonimnost, odluka uz dokaze
- OC-165: Predložak za dizajn i arhitekturu: iteracije, crteži, obrazloženje
- OC-166: Predložak za matematički dokaz, komentar na korak dokaza
- OC-167: Predložak za prijevod, s usporednim izvornikom i prijevodom
- OC-168: Predložak za terenski rad: dnevnik, etika, pristanak, sigurnost
- OC-169: Zasebna rubrika za prezentaciju uz rad i zapis pitanja
- OC-170: Predložak za analizu podataka: skup, obrada, graf, ograničenja
- OC-171: Predložak za kreativno pisanje: glas, struktura, revizija
- OC-173: Predložak za nastavnu pripremu: ishodi, aktivnosti, prilagodbe
- OC-174: Predložak za istraživački prijedlog: pitanje, metoda, etika
- OC-175: Predložak za pregled literature: pretraživanje, odabir, sinteza
- OC-176: Kriterij vezan na tehnički crtež i formulu s povijesti promjena
- OC-210: Kriterij kritičke provjere AI odgovora, samo kad je to ishod kolegija
- OC-235: Rubrika se uvozi i izvozi u otvorenom obliku
- OC-256: Predlošci rubrika imaju vlasnika, odobrenje i datum revizije
- OC-257: Upozorenje kad jedan kriterij mjeri dvije stvari
- OC-258: Upozorenje na razinu bez opisa vidljivog ponašanja
- OC-259: Provjera preklapanja i praznina među susjednim razinama
- OC-260: Provjera da razine uspoređuju istu stvar kroz cijelu ljestvicu
- OC-261: Rječnik pojmova rubrike koji vide student i ocjenjivač
- OC-262: Upozorenje na neodređene i apsolutne izraze u opisu
- OC-263: Upozorenje kad niža razina samo kaže što rad nema
- OC-264: Broj razina po odluci nastavnika, uz upozorenje kad ih je previše
- OC-265: Prikaz razmaka bodova među razinama prije objave
- OC-266: Vidljiv udio oblika i jezika u ukupnim bodovima prije zadatka
- OC-267: Provjera čitljivosti opisa razina na mobitelu
- OC-268: Savjet o pristranom jeziku u opisima, konačno potvrđuje nastavnik
- OC-270: Prikaz što svaki kriterij odlučuje i koji je suvišan
- OC-271: Ocjenjivači probaju opise na graničnom oglednom radu prije objave
- OC-274: Zadatak nosi lokalni slučaj ili podatke koje rubrika boduje
- OC-281: Rubrika boduje obrazloženje izbora, ne jedan točan put
- OC-326: Pitanje uz kriterij: što bi rad podiglo za jednu razinu
- OC-327: Vježba: isti odlomak, dva kriterija, dvije razine
- OC-335: Student bira vidjeti ocjenu odmah ili nakon komentara
- OC-348: Student obrazlaže kvalitetu izvora i to se boduje
- V36: Jedna stranica za povjerenstvo s ključnim podacima o radu

### N2 (63)

- EF-61: Uz povratnu informaciju piše odnosi li se na tekst, verziju, komentar ili način rada
- TEH-101: Spremni komentari za česte tehničke pogreške koje mentor doradi prije slanja
- TEH-110: Zapisnik usmene obrane uz element rada, bez ocjene govora
- TEH-172: Pitanje mentoru uz element, s rokom i statusom, vidljivo prije predaje
- TEH-176: Obavijest e-poštom bez povjerljivog sadržaja, poveznica vodi na točno mjesto
- GR-67: Pitanje nastavniku uz dio rada; opći odgovor vide sve grupe bez imena pitača
- GR-68: Zbirne obavijesti po izboru člana i tišina izvan dogovorenih sati
- GR-88: Glasovni komentar s prijepisom koji autor ispravi prije slanja
- GR-89: Zadatak primjerima pokaže što se smije dijeliti među grupama, a što se mora navesti
- GR-104: Ispravak nakon povratne informacije kao nova verzija koju nastavnik i grupa usporede
- GR-187: Grupa zapiše što mijenja zbog povratne informacije i vidi je li napravljeno
- OC-19: Banka komentara: osobna, kolegijska i fakultetska
- OC-24: Glasovna povratna informacija uz odlomak, s prijepisom
- OC-25: Ocjenjivanje samo tipkovnicom: sljedeći rad, razina, komentar, spremi
- OC-27: Skupna objava ocjena cijeloj grupi, uz zapis tko i kada
- OC-115: Student odgovara: razumijem, ne razumijem, trebam primjer
- OC-121: Komentar se može svrstati: cilj, stanje, sljedeći korak
- OC-123: Konzultacije vezane uz kriterij, dogovor vide oboje
- OC-125: Najviše tri glavna komentara jasno istaknuta
- OC-127: Student pretražuje sve ranije povratne informacije po kriteriju
- OC-187: Odgoda predaje zbog okolnosti, bez osjetljivih detalja
- OC-195: Raspodjela radova ocjenjivačima po opterećenju i stručnosti
- OC-206: Kalendar rokova ocjenjivanja za sve kolegije nastavnika
- OC-276: Stupnjevane predaje s rokom i povratnom informacijom po stupnju
- OC-312: Student bira oblik povratne informacije: tekst, zvuk ili razgovor
- V30: Prijava teme i plana rada po obrascu fakulteta
- IDE-S6: Popis pitanja za mentora skupljen uz tekst i poslan odjednom
- IDE-N10: Poruka svima na istom zadatku jednom
- IDE-T4: Obavijest na mobitelu o komentaru ili roku
- IDE-R8: Odbrojavanje do roka runde u zaglavlju i podsjetnik dan prije
- IDE-R19: Nakon konzultacija popis dogovorenog i što je napravljeno
- EF-128: Student bira da povratnu informaciju vidi kasnije
- EF-275: AI predloži nacrt komentara, nastavnik ga uredi i pošalje
- EF-276: Student prije početka zna pomaže li AI nastavniku i u čemu
- TEH-99: Ispitni način za tehnički rad s dopuštenim alatima i prilagodbama
- TEH-105: Nastavnik na satu crta i računa, primjer ulazi u rad označen kao nastavnikov
- TEH-109: Riješeni primjer se otkriva nakon roka za usporedbu po koracima
- TEH-112: Na obrani nastavnik mijenja ulaz, student predviđa učinak i to se zapiše
- TEH-174: Odobrenje vanjskog mentora ili tvrtke po listu i prilogu
- GR-103: Privatna povratna informacija svakom članu i zajednička cijeloj grupi
- GR-169: Nastavnik vidi prvo grupe koje trebaju pogledati, ostale samo po stanju
- GR-172: Povratna informacija grupi nosi primjer iz njezina rada
- OC-20: Pri odabiru razine nude se spremljeni komentari za taj kriterij
- OC-42: Jedan komentar cijeloj grupi o čestoj pogrešci, bez imena
- OC-91: Ocjenjivanje bez mreže, sukobi se prikažu i ništa se tiho ne briše
- OC-93: AI sažme nastavnikove komentare grupe, bez bodova
- OC-94: Upozorenje kad komentar ne odgovara odabranoj razini
- OC-113: Student nakon ocjene piše plan po kriterijima
- OC-114: Student po izboru prenosi cilj u sljedeći zadatak
- OC-116: Nastavnik potvrđuje je li raniji savjet primijenjen u novom radu
- OC-122: Uz kriterij nakon ocjene ponuditi primjer, vodič ili vježbu
- OC-124: Student prije nacrta bira dvije teme na koje želi povratnu informaciju
- OC-126: Kratko pitanje studentu je li povratna informacija razumljiva
- OC-194: Plan kapaciteta: radovi, rok, ocjenjivači i sati
- OC-196: Rok za povratnu informaciju s podsjetnikom prije kašnjenja
- OC-197: Ocjenjivanje jednog kriterija kroz sve radove
- OC-199: Podsjetnik da komentar bude konkretan, uz kriterij i sljedeći korak
- OC-200: Upozorenje na osobnu ili uvredljivu formulaciju komentara
- OC-205: Zamjena ocjenjivača uz prijenos nacrta
- OC-323: Povratna informacija stiže prije ocjene, ocjena se otvara kasnije
- OC-324: Student sažme povratnu informaciju svojim riječima prije ocjene
- OC-334: Uz ocjenu vodič za primanje kritike i sljedeći korak
- IDE-V11: Mreža studenata i faza, bez rangiranja

### N3 (27)

- EF-70: Nastavnik moderira štetnu recenziju i ostaje trag
- GR-69: Grupa recenzira rad druge grupe po rubrici, anonimno među studentima
- GR-70: Recenzent se prije prave recenzije uvježba na primjeru i dobije osvrt na svoju recenziju
- GR-71: Grupa odgovara na recenziju stavku po stavku i veže je uz novu verziju
- GR-105: Žalba jednog člana s rokom, drugim ocjenjivačem i zapisanom odlukom
- OC-67: Moderacija: pregled raspodjele po grupi i ocjenjivaču
- OC-76: Studenti anonimno recenziraju radove po kriterijima
- OC-77: Dodjela recenzija izvan vlastite grupe, uz prijavu sukoba interesa
- OC-79: Mentor i povjerenstvo na završnom radu uz jedan zapis
- OC-183: Zapisnik povjerenstva koje potvrđuje ocjene
- OC-321: Student prije pisanja boduje ogledne radove po rubrici, bez ocjene
- TEH-108: Zapis da je drugi student ili mentor provjerio proračun i kako
- GR-11: Članovi grupe anonimno procijene ponašanje jedni drugih, nastavnik vidi tko je što napisao
- GR-13: Samoprocjena suradnje za razmišljanje i razgovor, bez bodova
- GR-46: Grupe zamijene nacrte i objasne što su zbog toga promijenile
- OC-66: Dva ocjenjivača neovisno boduju, a velika razlika traži usklađivanje
- OC-69: Ocjenjivač se izuzima zbog sukoba interesa i rad dobiva drugi
- OC-72: Drugo čitanje i povjerenstvo kao koraci žalbe s rokovima
- OC-139: Usporedba radova u parovima samo za usklađivanje ocjenjivača
- OC-145: Mjera slaganja ocjenjivača uz broj radova i ocjenjivača
- OC-146: Prikaz strogosti ocjenjivača za moderaciju, bez mijenjanja ocjena
- OC-147: Ponovno bodovanje uzorka bez uvida u prvu ocjenu radi provjere pomaka
- OC-148: Biblioteka anonimiziranih oglednih radova po razinama
- OC-155: Mjerno dvostruko bodovanje uzorka koje ne mijenja ocjene
- OC-190: Pisana recenzija završnog rada po kriterijima, odvojena od mentora
- OC-220: Student prigovara na AI komentar i on bez pregleda ne utječe na ocjenu
- OC-330: Razred zajedno boduje anonimni odlomak i raspravlja

### N4 (121)

- R-19: Fakultet vidi samo zbirne brojke o pisanju i navođenju, bez pojedinaca
- TEH-102: Zbirno gdje skupina zapinje po komentarima, bez imena i rangiranja
- TEH-256: Veza sa sustavom za učenje: zadatak iz kolegija i ocjena koju je nastavnik odobrio
- GR-114: Zbirni izvoz za fakultet bez malih skupina u kojima se netko može prepoznati
- GR-118: Portfelj člana s odabranim dijelovima i ulogama, bez tuđih procjena i zapisa
- GR-175: Zbirna procjena vremena ocjenjivanja po zadatku za planiranje nastavnika
- GR-176: Sljedeći nastavnik dobiva upute, rubriku, primjere i bilješku što je zapinjalo
- OC-29: Izvoz ocjena u tablicu za ISVU i Merlin bez prepisivanja
- OC-32: Udio rada u ocjeni kolegija i zbroj svih dijelova
- OC-88: Upis konačne ocjene u ISVU uz dogovor i ovlasti
- OC-107: Uvoz ishoda iz silabusa kolegija uz potvrdu nastavnika
- OC-112: Student prije kolegija vidi ishode i kriterije ocjenjivanja
- OC-117: Portfelj radova koje student sam bira kroz studij
- OC-118: Osvrt uz portfelj po kriterijima programa
- OC-128: Izvoz portfelja za poslodavca uz studentov odabir
- OC-149: Analiza kriterija: raspodjela i preklapanje
- OC-177: Vanjski mentor prakse vidi samo svog studenta i svoje kriterije
- OC-178: Dogovor prakse student, fakultet i poslodavac: ishodi, sati, ocjenjivač
- OC-185: Nadoknada slabijeg dijela jačim samo po pravilniku
- OC-277: Nastavnik odobrava temu prije pisanja i navodi razlog odbijanja
- OC-290: Gomilanje rokova iste generacije vidi se prije objave zadatka
- OC-298: Rok u ispitnom tjednu ili na praznik traži potvrdu nastavnika
- OC-380: Vidi se koriste li se sve razine ljestvice kako je zamišljeno
- V17: Uprava vidi opterećenje mentora i dobiva prijedlog mentora po temi
- IDE-U3: Zbirni pregled po fazama završnih radova, bez imena i ocjena
- TEH-98: Nastavnikov popis formula i tablica priložen zadatku, student ga ne mijenja
- TEH-180: Sigurnosna procjena laboratorija i terena prije rada s potvrdom
- TEH-181: Etička odobrenja i pristanci uz rad; bez odobrenja se ne objavljuje
- TEH-243: Povezivanje elemenata rada s ishodima učenja, zbirno bez rangiranja
- GR-74: Rasprava u nastavi o razlikama pristupa dviju grupa, bez poretka
- GR-109: Nastavnik vidi na kojim dijelovima zadatak zapinje, bez poretka grupa
- GR-122: Nastavnikova preporuka uz potvrđene uloge, student bira što šalje
- GR-123: Grupa nakon ocjene može objaviti rad kao otvoreni materijal uz pristanak svih
- GR-178: Nastavnik procijeni sate po dijelu i usporedi s ECTS bodovima
- GR-179: Studenti nakon predaje dobrovoljno upišu uloženo vrijeme, samo zbirno
- GR-180: Anonimizirani uzorak radova s rubrikom i zapisom moderacije za akreditaciju
- GR-181: Studenti vide što je u zadatku promijenjeno na temelju prošle generacije
- GR-182: Grupni rad od vođenog do samostalnog kroz godine s istim ulogama
- GR-183: Vanjski ispitivač dobiva uzorak predaja i kriterije samo za čitanje
- GR-184: Student dokazuje raniju ulogu u grupnom radu, a odluku donosi nastavnik
- OC-82: Usporedba kriterija istog kolegija kroz godine, bez rangiranja studenata
- OC-97: Svaki kriterij rubrike vezan na ishod učenja ili označen da ga nema
- OC-98: Ishodi kolegija povezani s ishodima programa i razinom HKO-a
- OC-99: Matrica: koji zadaci ocjenjuju koji ishod i koji ostaje neocijenjen
- OC-100: Koliko koji kriterij doprinosi ishodu, bez dvostrukog brojanja
- OC-101: Neobvezna oznaka zahtjevnosti kriterija kao savjet
- OC-106: Inačice ishoda i prikaz utjecaja promjene na rubrike
- OC-108: Savjet pri pisanju ishoda: je li mjerljiv
- OC-109: Jedan prikaz gdje se ishod uči i gdje se ocjenjuje
- OC-110: Prag ostvarenosti ishoda odvojen od prolaza kolegija
- OC-111: Pokrivenost ishoda kroz kolegije programa, bez profila studenta
- OC-119: Student vidi svoj rast na ranom i kasnom radu po istoj rubrici
- OC-120: Prekretnice portfelja kao potvrda predaje, bez ocjene
- OC-150: Upozorenje na kriterij koji ne razlikuje razine
- OC-151: Provjera ponaša li se kriterij različito po skupinama
- OC-153: Fakultet vidi koji kriterij ruši prolaz i zašto
- OC-159: Usporedba rubrika srodnih kolegija bez prisilnog ujednačavanja
- OC-160: Izvještaj o kvaliteti ocjenjivanja s uzorkom i ograničenjima
- OC-179: Povratna informacija na sredini prakse
- OC-180: Završna procjena prakse s primjerima ili 'nije opaženo'
- OC-182: Izvještaj vanjskog ispitivača i odgovor fakulteta uz rubriku
- OC-188: Prijenos položenih dijelova pri ponovnom upisu
- OC-189: Godišnji napredak doktoranda s rubrikom i povjerenstvom
- OC-201: Skupna usporedba opsega komentara po razini ocjene
- OC-202: Voditelj kolegija pregledava najavljeni uzorak povratnih informacija
- OC-203: Trošak ocjenjivanja po kolegiju iz sati i pravila fakulteta
- OC-204: Evidencija sati vanjskih ocjenjivača za isplatu, bez ocjena studenata
- OC-207: Skupni izvještaj fakultetu o pravodobnosti povratne informacije, bez imena
- OC-208: Obuka ocjenjivača s oglednim radovima i potvrdom
- OC-227: Ljestvice ocjena drugih zemalja kao postavke ustanove, s izvorom i datumom
- OC-228: Tablica pretvorbe ocjena za razmjenu, s imenom tko ju je odobrio
- OC-229: Prijepis ocjena s objašnjenjem ljestvice, ishoda i ECTS bodova
- OC-230: Podaci za dodatak diplomi koje odobrava fakultet
- OC-232: Mikrovjerodajnica fakulteta s kriterijima, dokazom i datumom
- OC-234: Razmjena ishoda i rubrika otvorenim standardom CASE
- OC-238: Uz zadatak je zapisan dogovor za ocjenjivanje studenta na razmjeni
- OC-239: Zajednička rubrika dviju ustanova za dvostruku diplomu
- OC-275: Varijante zadatka jednake težine za grupe s istom rubrikom
- OC-279: Zadatak za stvarnog naručitelja sa zapisanim rokom i oblikom proizvoda
- OC-280: Student bira ponuđenu temu ili predlaže svoju uz odobrenje
- OC-286: Kolega pregleda zadatak prije objave
- OC-288: Arhiva zadataka s nastavnikovom bilješkom za sljedeću godinu
- OC-289: Program vidi sve zadatke, rokove i težine jedne generacije
- OC-292: Program vidi ponavlja li se isti oblik ocjenjivanja
- OC-294: Jedan zadatak više kolegija, svaki nastavnik boduje svoj kriterij
- OC-295: Program vidi iste zadatke na dva kolegija
- OC-296: Pokazuje stiže li povratna informacija prije sljedećeg sličnog zadatka
- OC-297: Program vidi broj ocjenjivanih zadataka po kolegiju
- OC-299: Sukobi rokova za stvarne kombinacije izbornih kolegija
- OC-300: Godišnji zapis promjena ocjenjivanja s razlogom
- OC-331: Kratka provjera razumijevanja zadatka prije pisanja, bez ocjene
- OC-336: Skupni pregled koliko generacija razumije ocjenjivanje
- OC-369: Zapisan opis studenta koji jedva prolazi, prije ocjenjivanja
- OC-370: Procjena praga po kriteriju metodom Angoff
- OC-371: Drugi krug procjene praga nakon rasprave, prvi ostaje zapisan
- OC-372: Povjerenstvo vidi učinak praga na prošlogodišnjim rezultatima bez imena
- OC-373: Prag iz radova koje ocjenjivači označe kao granične
- OC-374: Prag unutar granica fakulteta metodom Hofstee
- OC-375: Odluka povjerenstva o pragu s članovima i datumom
- OC-376: Isti sidreni radovi kroz godine drže isti standard
- OC-377: Usklađivanje praga među varijantama zadatka
- OC-378: Izvještaj koliko ocjenjivača i zadataka treba za pouzdanu odluku
- OC-379: Analiza studenta, kriterija, ocjenjivača i zadatka zajedno
- OC-382: Skupni pregled koliko je prigovora promijenilo ocjenu i zašto
- OC-385: Kriterij povezan s DigComp kompetencijom i razinom
- OC-386: Kriterij povezan s drugim europskim okvirima samo gdje je ishod
- OC-387: Uz ishod ESCO vještina za prikaz poslodavcu uz pristanak
- OC-388: Strukovni standard s izdavateljem i verzijom uz kriterij
- OC-389: Jedan dokaz ne broji se kao tri kompetencije
- OC-390: Razina vještine iz više radova, potvrđuje nastavnik
- OC-391: Skupni prikaz vještina generacije prema okviru, bez imena
- OC-392: Savjet programu koji zadatak pokriva nepokrivenu kompetenciju
- OC-393: Europass prikaz vještina iz radova uz pristanak studenta
- OC-394: Stara ocjena ostaje vezana na staru verziju okvira
- OC-395: Provjeren hrvatski naziv kompetencije uz izvorni
- OC-396: Vještine suradnje i mišljenja boduju se samo iz dokaza u radu
- OC-398: Poduzetnička i projektna vještina iz zadatka za naručitelja
- V12: Tvrtke nude teme, a student sam odlučuje što im pokazuje
- V8: Iz anonimne literature svih radova vidi se što se citira i što nije istraženo
- V35: Fakultet vidi koja se pravila najčešće krše i ispravlja nejasna
- V21: Student vidi kad kasniji rad citira njegov

### T1 (116)

- ED-POB-61.A: Iz bilježnice Jupyter uvoze se i slike i tablice rezultata
- ED-POB-61.B: Iz bilježnice Jupyter uvoze se i slike i tablice rezultata
- TEH-13.A: Lanac koraka proračuna: formula, jedinica, objašnjenje i norma
- TEH-13.B: Lanac koraka proračuna: formula, jedinica, objašnjenje i norma
- TEH-70: Tablica statističkog rezultata s modelom, uzorkom i pretpostavkama
- TEH-79.A: Sirovi podaci ostaju nepromijenjeni, a svaka obrada je zapisan korak
- TEH-79.B: Sirovi podaci ostaju nepromijenjeni, a svaka obrada je zapisan korak
- TEH-90.A: Paket skupa podataka s opisom, licencom, podrijetlom i uvjetima pristupa
- TEH-90.B: Paket skupa podataka s opisom, licencom, podrijetlom i uvjetima pristupa
- V23.A: Snimka intervjua postaje tekst na vlastitom uređaju
- V23.B: Snimka intervjua postaje tekst na vlastitom uređaju
- EF-140.A: Broj u tekstu vezan uz podatak i vidi se kako je izračunan
- EF-140.B: Broj u tekstu vezan uz podatak i vidi se kako je izračunan
- TEH-14: Vrijednost iz ranijeg koraka povezana s kasnijim, promjena traži provjeru
- TEH-15: Provjera graničnog stanja usporedbom, zaključak piše student
- TEH-17: Tablica pokazuje koliko se rezultat mijenja kad se promijeni ulaz
- TEH-40: Stupcu se zadaju vrsta i jedinica, a broj izvan raspona traži provjeru
- TEH-64: Fazorski dijagram vezan uz kompleksne vrijednosti iz formule
- TEH-71: Geodetske tablice nivelmana i poligonskog vlaka s računom zatvaranja
- TEH-75.A: Brojanje prometa i profili ceste s kotama i mjerilom
- TEH-75.B: Brojanje prometa i profili ceste s kotama i mjerilom
- TEH-76: Hidrogram i krivulja oborina s izvorom i razdobljem podataka
- TEH-77.A: Termodinamički dijagrami s točkama stanja i izvorom svojstava
- TEH-77.B: Termodinamički dijagrami s točkama stanja i izvorom svojstava
- TEH-80: Uz uvoz s instrumenta upisani instrument, postavke i verzija programa
- TEH-81: Zapis o umjeravanju instrumenta uz mjerenje, s upozorenjem na istekli rok
- TEH-84: Opis stupaca tablice: značenje, jedinica, dopuštene vrijednosti, tko je prikupio
- TEH-85: Isključena vrijednost ima razlog i vidi se rezultat s njom i bez nje
- TEH-86: Vremenski niz sa zonom i prazninama, bez lažnog skoka pri pomaku sata
- TEH-92: Konstante i svojstva materijala s izvorom; bez izvora traži provjeru
- TEH-96: Simulirani podaci su označeni i ne miješaju se s mjerenjima bez oznake
- TEH-114.A: Elementi iz kolegija prenose se u završni rad s poviješću i oznakom ranijeg zadatka
- TEH-114.B: Elementi iz kolegija prenose se u završni rad s poviješću i oznakom ranijeg zadatka
- TEH-123: Troškovnik s količinama, cijenama, izvorom cijene i odvojenim PDV-om
- TEH-154.A: Medicinske slike samo bez osobnih podataka, uz provjeru teksta na slici
- TEH-154.B: Medicinske slike samo bez osobnih podataka, uz provjeru teksta na slici
- TEH-160: Neovisna provjera jednostavnog računa s nastavnikovom tolerancijom, kao pitanje
- TEH-162: Provjera kvalitete podataka: dupli reci, nemoguće vrijednosti, skokovi kao pitanje
- TEH-169.A: Veze među ulazima, računima, tablicama i crtežima: promjena pokazuje što provjeriti
- TEH-169.B: Veze među ulazima, računima, tablicama i crtežima: promjena pokazuje što provjeriti
- TEH-170.A: Zahtjev za promjenu s razlogom, pogođenim dijelovima i odobrenjem mentora
- TEH-170.B: Zahtjev za promjenu s razlogom, pogođenim dijelovima i odobrenjem mentora
- TEH-177.A: Primopredaja projekta sljedećem studentu ili laboratoriju s popisom
- TEH-177.B: Primopredaja projekta sljedećem studentu ili laboratoriju s popisom
- TEH-178: Procjena ugljičnog otiska s izvorom faktora i nesigurnošću
- TEH-179: Trošak kroz životni vijek s pretpostavkama i osjetljivošću
- TEH-185: Gantogram s ovisnostima i kritičnim putem
- TEH-186: Mrežni graf s odabranim putem i tablicom veza
- TEH-187: Konture iz mreže podataka s označenim područjem izvan mjerenja
- TEH-188: Spektar s vrhovima i zapisanom obradom signala
- TEH-189: Biološke sekvence i poravnanje kao prilog s prikazom
- TEH-191: Bodeov i Nyquistov dijagram iz prijenosne funkcije
- TEH-193: Psihrometrijski dijagram s točkama stanja zraka
- TEH-194: Krivulja naprezanja i deformacije s odabranim rasponom
- TEH-195: Dijagram toka energije i materijala s provjerom zbroja
- TEH-196: Vremenski dijagram digitalnih signala iz tekstualnog zapisa
- TEH-197.A: Plan analize zaključan s vremenom prije mjerenja, odstupanja s razlogom
- TEH-197.B: Plan analize zaključan s vremenom prije mjerenja, odstupanja s razlogom
- TEH-198.A: Protokol rada s verzijom koju je mentor odobrio i zapisom odstupanja
- TEH-198.B: Protokol rada s verzijom koju je mentor odobrio i zapisom odstupanja
- TEH-199: Zahtjevi s identifikatorom i mjerljivim kriterijem
- TEH-200: Tablica sljedivosti: koji zahtjev pokriva koji element i dokaz
- TEH-201: Plan provjere po zahtjevu: pregled, analiza, demonstracija ili test
- TEH-202: Zapis testa vezan uz zahtjev, neuspjeli ostaje u povijesti
- TEH-203: Plan pokusa s faktorima i slučajnim redoslijedom prije mjerenja
- TEH-204: Obrazloženje veličine uzorka prije prikupljanja
- TEH-205: Plan uzorkovanja za teren i ankete
- TEH-206: Tok uzorka: uključeni, isključeni i analizirani s razlozima
- TEH-207: Skrivene oznake skupina do zaključavanja plana analize
- TEH-208: Zapis neuspjelih pokušaja i negativnih rezultata
- TEH-209: Tablica odluke među rješenjima s težinama i razlogom odbijanja
- TEH-210: Analiza načina otkazivanja proizvoda s mjerama
- TEH-211: Popis mogućih poteškoća projekta s okidačem, rezervom i vlasnikom
- TEH-212: Popis pretpostavki i ograničenja rada s ovisnim dijelovima
- TEH-213.A: Kontrolne probe u seriji mjerenja; pala serija ide mentoru na odluku
- TEH-213.B: Kontrolne probe u seriji mjerenja; pala serija ide mentoru na odluku
- TEH-214: Provjera kalibracijske krivulje s granicama otkrivanja
- TEH-215.A: Praćenje uzorka od uzimanja do zbrinjavanja s oznakom za skeniranje
- TEH-215.B: Praćenje uzorka od uzimanja do zbrinjavanja s oznakom za skeniranje
- TEH-216.A: Postupak na klupi potvrđuje se korak po korak uz vrijeme i fotografije
- TEH-216.B: Postupak na klupi potvrđuje se korak po korak uz vrijeme i fotografije
- TEH-217: Kemijska sigurnost uz postupak: listovi, oznake opasnosti i zbrinjavanje
- TEH-218: Provjera mjeri li mjerni sustav dovoljno dobro
- TEH-219: Zbroj tolerancija sklopa s doprinosom svake kote
- TEH-220: Simulacija nesigurnosti slučajnim brojevima sa zapisanim postavkama
- TEH-221: Provjera smije li se vjerovati trendu na tim podacima
- TEH-222: Ocjena modela razvrstavanja: matrica zabune, osjetljivost, prag
- TEH-223: Provjera jesu li se podaci za učenje i provjeru modela pomiješali
- TEH-224: List o skupu podataka: svrha, prikupljanje, pristanak i uporaba
- TEH-225: Kartica modela strojnog učenja s namjenom i ograničenjima
- TEH-226: Popis svih pokretanja pokusa strojnog učenja, ne samo najboljeg
- TEH-227: Analiza satelitske snimke s provjerom na terenu
- TEH-228: Pregled oštećenja na fotografiji i planu s praćenjem kroz vrijeme
- TEH-229: Usporedba komponenti sa zahtjevom i podatkovnim listom
- TEH-230: Popis spojeva sustava s vlasnicima i pogođenim elementima
- TEH-231: Zapis odluke o arhitekturi s razlozima i zamjenama
- TEH-232: Opis programskog sučelja s primjerima i verzijama, bez tajni
- TEH-233: Model prijetnji sustava s mjerama i testovima
- TEH-234: Dokumentacija sukladnosti proizvoda za nastavu, bez oznake i certifikata
- TEH-235: Plan sigurnosti hrane s kritičnim točkama i mjerama
- TEH-236: Slojevi građevnog elementa s prolazom topline i upozorenjima
- TEH-238: Radna točka pumpe ili ventilatora na istom grafu
- TEH-239: Zamor materijala prikazom krivulje i zbrojem oštećenja
- TEH-240: Linearno programiranje s prikazom dopuštenog područja i optimuma
- TEH-241: Ostvarena vrijednost projekta: plan, ostvareno i trošak
- TEH-242: Ispitivanje uporabljivosti sa zadacima i nalazima
- TEH-253: Strojna oznaka jedinice uz hrvatski zapis, za razmjenu
- TEH-258: Zapis kako citirati vlastiti kod i podatke iz rada
- TEH-259: Popis korištenih biblioteka i licenci uz kod, s upozorenjem na copyleft
- GR-94.A: Osjetljiv materijal ispitanika anonimizira se prije nego uđe u zajednički rad
- GR-94.B: Osjetljiv materijal ispitanika anonimizira se prije nego uđe u zajednički rad
- GR-133.A: Laboratorijski dnevnik grupe: tko je mjerio, tko provjerio, i neuspjeli pokusi ostaju
- GR-133.B: Laboratorijski dnevnik grupe: tko je mjerio, tko provjerio, i neuspjeli pokusi ostaju
- OC-352: Podaci i kod uz rad imaju pohranu i trajni identifikator
- V20.A: Radovi s podacima postaju zadaci za sljedeću generaciju
- V20.B: Radovi s podacima postaju zadaci za sljedeću generaciju

### T2 (44)

- ED-POB-149.A: Crtež iz kartice Crteži umeće se u rad u mjerilu sa sastavnicom
- ED-POB-149.B: Crtež iz kartice Crteži umeće se u rad u mjerilu sa sastavnicom
- TEH-28: Vektorski nacrt očišćen na poslužitelju i oštar pri uvećanju
- TEH-36: Uz nacrt piše kojim je programom rađen, je li vlastit ili preuzet i kada izvezen
- TEH-116: Popis listova i revizija crteža sa statusom
- ED-POB-152: Shema sklopa sa simbolima i vrijednostima
- TEH-23.A: Crtanje sheme povlačenjem točaka, svaka promjena ostaje kao verzija
- TEH-23.B: Crtanje sheme povlačenjem točaka, svaka promjena ostaje kao verzija
- TEH-24: Gotovi tehnički simboli struke: oslonci, zglobovi, opterećenja, kote
- TEH-25: Kota je vezana uz oblik, a nevezana je posebno označena
- TEH-26: Slojevi crteža: oblik, kote, oznake, pomoćne linije
- TEH-29: Mentor komentira točno određenu točku nacrta
- TEH-30: Usporedba dviju verzija nacrta preklapanjem i klizačem
- TEH-31: Vidi se koja verzija nacrta ide uz koju verziju teksta
- TEH-34: Bilješke preko nacrta kao zaseban sloj s autorom, izvornik netaknut
- TEH-47: Dijagram unutarnjih sila s pravilima predznaka, ne kao obični grafikon
- TEH-65: Strojarski simboli na crtežu: tolerancije, hrapavost, zavari, navoji
- TEH-66: Sastavnica dijelova povezana s oznakama na crtežu i modelu
- TEH-72.A: Karta s slojevima, legendom, sjeverom i mjerilom u hrvatskom koordinatnom sustavu
- TEH-72.B: Karta s slojevima, legendom, sjeverom i mjerilom u hrvatskom koordinatnom sustavu
- TEH-73: Geološki stup i zapis bušotine po dubini
- TEH-74: Popis prostorija s površinama povezan s oznakama na tlocrtu
- TEH-115: Sastavnica crteža popunjava se sama iz podataka rada
- TEH-118.A: Duboko uvećanje velikog nacrta koje na mobitelu učitava samo vidljivi dio
- TEH-118.B: Duboko uvećanje velikog nacrta koje na mobitelu učitava samo vidljivi dio
- TEH-119.A: Pregled 3D modela s presjekom i komentarom na točku
- TEH-119.B: Pregled 3D modela s presjekom i komentarom na točku
- TEH-120.A: Pregled oblaka točaka s približnim mjerenjem
- TEH-120.B: Pregled oblaka točaka s približnim mjerenjem
- TEH-122: Poravnavanje slike karte kontrolnim točkama s prikazom pogreške
- TEH-124: Količina iz crteža vezana uz stavku, promjena traži potvrdu
- TEH-125.A: Procesna shema s popisom opreme koji nastaje sam
- TEH-125.B: Procesna shema s popisom opreme koji nastaje sam
- TEH-126: Plan evakuacije sa simbolima, označen kao studentski prijedlog
- TEH-127: Slike sjene s mjestom, datumom i satom te navedenim programom
- TEH-128: Profil terena i presjeci iz točaka visine s označenim pretjerivanjem mjerila
- TEH-129: Mreža osi na tlocrtu s vezama na presjeke i detalje
- TEH-130: Detalj spoja kao zaseban list povezan s mjestom na crtežu
- TEH-132: Oznake promjena na crtežu vezane uz opis i verziju
- TEH-237: Dijagram sila na tijelu povezan s jednadžbama ravnoteže
- TEH-255.A: Provjera ograničenja lokacije preklapanjem slojeva, kao upozorenje
- TEH-255.B: Provjera ograničenja lokacije preklapanjem slojeva, kao upozorenje
- GR-138.A: Verzije skica i modela s kritikom vezanom uz verziju i odgovorom grupe
- GR-138.B: Verzije skica i modela s kritikom vezanom uz verziju i odgovorom grupe

### G1 (7)

- GR-21: Komentar se zatvara odlukom: prihvaćeno, djelomično ili odbijeno s razlogom
- GR-36: Više članova piše istodobno u istom radu i vidi kursore drugih
- GR-37: Rad bez mreže spaja se s radom drugih bez gubitka i s točnim autorom
- TEH-145: Dok član uređuje element, drugi predlaže izmjenu i ništa se ne prepisuje tiho
- GR-127: Gruba slika tko radi na kojem dijelu i što je nedavno promijenjeno
- GR-128: Jedan član uskladi dijelove u jedan glas, a izvorni autori ostaju vidljivi
- GR-131: Svaki dio prije predaje pročita član koji ga nije pisao

### G2 (36)

- GR-09: Kontrolna točka na pola rada na kojoj grupa sama vidi dokle je stigla
- GR-27: Kad član ode, njegov raniji posao ostaje zabilježen s razdobljem članstva
- GR-50: Aplikacija predloži sastav grupa s vidljivim razlogom, a nastavnik ga mijenja
- GR-51: Student povjerljivo javi nastavniku s kim ne može raditi
- GR-56: Kratka probna grupna vježba prije pravog zadatka, bez ocjene
- GR-57: Zamjena grupe u prvom tjednu bez posljedica, student ne nosi tuđi nacrt
- GR-58: Popis studenata bez grupe i rok do kojeg ih nastavnik mora rasporediti
- GR-146: Rok i praznici dviju ustanova prikazani s datumom u obje vremenske zone
- GR-149: Student na kratkom boravku ulazi i izlazi usred zadatka uz prijenos dijela
- GR-165: Povjerljivo javljanje brige nastavniku, odvojeno od procjene članova
- OC-366: Veličina i sastav tima prema zadatku, s razlogom nastavnika
- IDE-U7: Povjerenstvo za obranu s pristupom radu samo za čitanje
- R-39: Član radi na svojoj inačici odlomka, a spajanje bilježi oba autora
- GR-07: Dogovor grupe u šest polja koji potvrde svi članovi
- GR-08: Plan dijelova rada s odgovornim članom i rokom, uključujući posao izvan teksta
- GR-14: Nastavniku se uz grupu pokaže razlog za razgovor umjesto bodova
- GR-15: Grupa prvo dobije blagu ponudu pomoći prije nego što se išta javi nastavniku
- GR-39: Svaki član donese polaznu ideju, a zajednički zaključak se mora osvrnuti na svaku
- GR-41: Grupa zapiše stavove prije rasprave, pa odluku i razlog
- GR-48: Kratka anonimna provjera kako grupi ide, nastavnik vidi samo trend
- GR-49: Prije slaganja grupa student upiše kada je slobodan i kakav pristup ima
- GR-52: Grupa poreda željene teme, a dodjela spriječi dvije grupe na istoj
- GR-61: Sastanak grupe s dnevnim redom, odlukama i zadacima koji ulaze u plan
- GR-62: Odluka bez sastanka: prijedlog, rok za prigovor i unaprijed dogovoreno značenje šutnje
- GR-63: Podsjetnik samo onima čiji dio čeka drugi dio
- GR-64: Koraci pomoći kad grupa zapne: grupa, mentor, nastavnik, s rokom odgovora
- GR-65: Privremena zamjena za dio kad član ne odgovara, uz povratak
- GR-72: Mentor vidi samo dijelove na koje je pozvan, s istekom i zapisom pristupa
- GR-73: Vanjski partner komentira proizvod bez uvida u zapis nastanka i ocjene
- GR-117: Prije početka dogovor tko mora pristati da se rad pokaže izvan fakulteta
- GR-130: Popis otvorenih pitanja grupe s odgovornim i rokom
- GR-161: Kod spora se prvo odredi radi li se o zadatku, postupku ili odnosu
- GR-163: Umjesto kazne član dobiva plan popravka s dijelom, rokom i podrškom
- GR-164: Nastavnik vidi promjene uloga i procjena nakon prigovora, s datumom
- GR-185: Matične i stručne grupe po podtemama s bilješkama i poučavanjem drugih
- GR-192: Nakon ocjene svaki član privatno zapiše što nosi u sljedeću grupu

### G3 (9)

- TEH-104: Zapis tko je mjerio, računao, crtao i pisao, s potvrdom članova
- GR-01: Kartica na kojoj se vidi tko je u grupi što radio, bez postotka i ljestvice
- GR-03: Za svaki odlomak vidi se tko je napisao prvu verziju, tko ga je doradio i dodao izvor
- GR-04: Kad netko prepiše tuđi odlomak, ostaje zabilježeno tko ga je prvi napisao
- GR-05: Verzije zajedničkog rada filtrirane po članu, s istaknutim njegovim dijelovima
- GR-19: Član može prijaviti da je dio pisan izvan aplikacije, bez ikakve oznake sumnje
- R-127: Predložene uloge doprinosa koje tim sam potvrđuje, bez postotaka
- GR-06: Premješten odlomak vidi se kao premještanje, a ne kao brisanje i novo pisanje
- OC-364: Svaki član vlastitim riječima izjavljuje svoj doprinos
