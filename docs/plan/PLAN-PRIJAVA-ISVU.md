# Plan: prijava AAI@EduHr i podaci iz ISVU-a

Izvor stavki: `docs/plan/istrazivanja/AAI-ISVU-ISTRAZIVANJE-2026-12-24.md` (158 stavki, ovdje AAI-1 do AAI-158 istim redom). Strojni popis je u `prijava-isvu/stavke.jsonl`. Stanje koda i vanjski izvori pregledani su 24. 12. 2026.

## 1. Kratko

- Od 158 stavki ulazi **136**. Spojeno je 13 ponavljanja, 3 stavke su samo granice, a 6 ne ulazi jer krši pravilo o prijavi.
- Od 136 stavki 15 već radi (IMA), 61 radi djelomično (DIO), 59 ne postoji (NEMA), a za 1 se bez stvarnog AAI-ja ne može reći (NEJASNO).
- Po vrsti: 104 traži kod, 10 dokument, 7 odluku vlasnika, 15 nekoga izvana.
- **Prijava je u kodu gotova, ali nikad nije isprobana na stvarnom AAI-ju.** Pravog ISVU-a u kodu nema: postoji samo izmišljeni izvor.
- **Najvažniji nalaz u kodu:** student danas smije zatražiti mentora samo ako prijava ili ISVU daju razinu, godinu i trajanje studija. AAI godinu i trajanje javno ne nudi, a ISVU nije spojen. U pilotu bi zahtjev za mentora zato bio zatvoren svima. To rješava IDN-1-SRV, prema odluci uz pitanje 4.
- **Najvažnije pitanje izvana:** Pravilnik AAI@EduHr, čl. 34, davatelju usluge ne dopušta čuvanje vrijednosti podataka iz prijave, osim u zapisima sa svrhom i rokom. Ductura čuva AAI oznaku, ime, pripadnost i stanje studija. Odgovor Srca treba prije pravih studenata.
- Pilot ne čeka ISVU. Popis studenata može doći iz datoteke, što već radi.

## 2. Pravila koja vrijede za svaki zadatak

- Svi se prijavljuju samo računom AAI@EduHr (D-09, D-16). Kad AAI ne radi, nema zamjenske lozinke.
- Uloga sama ne otvara sadržaj; otvara ga odnos prema kolegiju, zadatku ili radu.
- Zadaci FAK iz `FAKULTET-AUTOMATSKI.md` ne otvaraju se ponovno. Ovdje su samo navedeni kao ovisnost.
- I probni ISVU smatra se pravim podacima (D-258). Do ugovora se radi samo na izmišljenim odgovorima.
- Ductura ne vodi službenu ocjenu. Službena je u ISVU-u ili Merlinu.
- Najprije ugovor između poslužitelja i sučelja, zatim poslužitelj, zatim ekran. Jedan zadatak je jedan PR, najviše oko 400 redaka. Svaka nova tablica ima provjere pristupa u bazi.
- Računi, imena i radovi u testovima su izmišljeni. Agent ne uključuje produkciju.

## 3. Redoslijed

| Korak | Naziv | Prijeđi dalje kad | Stavke |
|---|---|---|---|
| 0 | Može odmah | zadaci iz odjeljka 5 su spojeni, a prijava i ISVU rade na lažnom pružatelju u svim opisanim slučajevima | AAI-4, AAI-5, AAI-6, AAI-7, AAI-8, AAI-9, AAI-10, AAI-11, AAI-12, AAI-13, AAI-17, AAI-29, AAI-31, AAI-33, AAI-35, AAI-37, AAI-38, AAI-40, AAI-42, AAI-45, AAI-46, AAI-47, AAI-62, AAI-63, AAI-75, AAI-76, AAI-79, AAI-81, AAI-82, AAI-83, AAI-89, AAI-106, AAI-107, AAI-116, AAI-117, AAI-118, AAI-119, AAI-123, AAI-124, AAI-127, AAI-130, AAI-133, AAI-138, AAI-156, AAI-157 |
| 1 | Nositelj i papiri | nositelj je pisano potvrđen; Srce je odgovorilo smiju li se čuvati podaci iz prijave; ugovor o obradi i procjena učinka su gotovi i potpisani | AAI-14, AAI-49, AAI-64, AAI-65, AAI-67, AAI-68, AAI-69, AAI-70, AAI-72, AAI-73, AAI-74, AAI-93, AAI-94, AAI-113, AAI-120, AAI-147, AAI-151 |
| 2 | Proba prijave u Labu | svaka proba iz odjeljka 6 ima zapis; poznato je što AAI stvarno šalje; ustanova pilota je provjerena | AAI-1, AAI-2, AAI-15, AAI-44, AAI-66, AAI-85, AAI-101, AAI-102, AAI-108, AAI-111, AAI-114, AAI-115 |
| 3 | Pilot s pravom prijavom | pilot je završen, a nema otvorenog ozbiljnog nalaza o prijavi ili razdvajanju fakulteta | AAI-16, AAI-50, AAI-71, AAI-77, AAI-80, AAI-88, AAI-98, AAI-100, AAI-103, AAI-132, AAI-140, AAI-155, AAI-158 |
| 4 | ISVU s jednim fakultetom | podaci jednoga fakulteta čitaju se najmanje jedan prijelaz semestra bez ručnog popravka; ukidanje pristupa je isprobano | AAI-19, AAI-21, AAI-22, AAI-23, AAI-24, AAI-25, AAI-28, AAI-30, AAI-39, AAI-41, AAI-78, AAI-87, AAI-125, AAI-128, AAI-129, AAI-134 |
| 5 | Više fakulteta i Merlin | drugi fakultet uključen je istim postupkom, bez posebnog koda | AAI-20, AAI-26, AAI-27, AAI-43, AAI-48, AAI-51, AAI-52, AAI-53, AAI-54, AAI-55, AAI-56, AAI-57, AAI-58, AAI-60, AAI-61, AAI-122, AAI-126, AAI-131, AAI-141, AAI-142, AAI-148, AAI-149 |
| 6 | Na zahtjev | radi se samo ono što fakultet zatraži i za što postoji ugovor | AAI-32, AAI-59, AAI-90, AAI-91, AAI-92, AAI-97, AAI-135, AAI-144, AAI-152, AAI-153, AAI-154 |

Koraci 0 i 1 idu istodobno. ISVU ide poslije pilota, samo za čitanje i najprije s jednim fakultetom; to je već dogovoreni red. Korak 4 smije početi i prije kraja pilota ako su ugovor, procjena učinka i ovlast fakulteta gotovi. Merlin je na redu prije ISVU upisa ocjena; poslužiteljski dio za Merlin već postoji.

## 4. Sve stavke koje ulaze

Stupac „Korak” upućuje na tablicu iz odjeljka 3. Dokaz za svako stanje (datoteka i redak) je u `prijava-isvu/stavke.jsonl`.

### Prijava računom AAI@EduHr

| Oznaka | Što se dobije | Stanje | Vrsta | Kritično | Korak | Ovisi o |
|---|---|---|---|---|---|---|
| AAI-1 | Student ulazi samo računom AAI@EduHr, a Ductura nikad ne vidi ni ne pita lozinku. Kod je gotov i proban na lažnom pružatelju; stvarni AAI još nije isproban (D-09, D-16). | DIO | kod | da | 2 | AAI-14, AAI-15 |
| AAI-2 | Nastavnik i mentor ulaze istim putem, a uloga nastaje iz pripadnosti i odnosa prema kolegiju ili radu. Nema drugog načina prijave ni za osoblje (D-16). Bez potvrde AAI-ja nema prava na nastavničku ulogu (D-171). | DIO | kod | da | 2 | AAI-1 |
| AAI-10 | Odjava, istek nakon dva sata mirovanja i siguran rad na zajedničkom računalu. Odluka D-200 P2: 2 sata mirovanja, najviše 12 sati. Kraći istek za administratora nije dogovoren. | IMA | kod | da | 0 |  |
| AAI-11 | Kad prijava ne uspije, osoba zna što se dogodilo, što može sama i komu se javlja. Poruke postoje za odbijenu prijavu, kvar i nedostupan AAI. Nedostaje uputa za ugrožen račun i za prijavu krivim računom. Poruka nikad ne otkriva postoji li račun. | DIO | kod |  | 0 | FAK-8-SRV |
| AAI-14 | Ductura je prijavljena u Srcovu popisu usluga. Za probu je nositelj FPZG (D-200 P6). Tvrtka može postati partner tek kad postoji. | NEMA | vanjski | da | 1 |  |
| AAI-15 | Prijava je isprobana u AAI@EduHr Labu s probnim osobama, prije ijednog pravog studenta. Probe su popisane u odjeljku „Korak 2”. | NEMA | vanjski | da | 2 | AAI-14, AAI-4 |
| AAI-16 | Prava prijava uključena je za pilot. Ide tek nakon Laba, ugovora i procjene učinka. Agent ne uključuje produkciju. | NEMA | vanjski | da | 3 | AAI-15, AAI-68, AAI-69, AAI-70 |
| AAI-63 | Svaka se prijava provjerava do kraja, a neispravna se odbija i kad Srce promijeni ključeve. Promjena ključeva i adresa provjerava se još jednom u Labu. | IMA | kod | da | 0 |  |
| AAI-83 | Poveznica na zadaću vraća studenta točno na nju nakon prijave, bez gubitka teksta. Povratak postoji; nedostaje proba cijelog puta s nespremljenim tekstom. | DIO | kod |  | 0 | AAI-10 |
| AAI-85 | Prijava na telefonu radi i kad se mreža prekine usred nje. Bez stvarnog AAI-ja ne može se dokazati. Prvo na lažnom, pa u Labu. | NEJASNO | kod |  | 2 | AAI-15 |
| AAI-100 | Fakultet na svojoj stranici ima poveznicu koja vodi ravno na prijavu, s njegovim nazivom. Poveznica ne preskače prijavu i nikoga ne upisuje. Naziv je samo prikaz; fakultet se uvijek određuje iz prijave. | NEMA | kod |  | 3 | AAI-5, AAI-103 |
| AAI-101 | Za svaku ustanovu zna se koje podatke stvarno šalje i kada je to zadnji put provjereno. Bez toga student vidi poruku, a ne napola ispravnu prijavu. | NEMA | vanjski | da | 2 | AAI-4, AAI-15 |
| AAI-102 | Prije svakog semestra prijava se provjeri probnim studentom i probnim nastavnikom. U Labu postoji najviše pet probnih osoba (upute Srca, pročitane iz sažetka pretrage). Za pravu ustanovu račune daje fakultet. | NEMA | vanjski |  | 2 | AAI-14 |
| AAI-106 | Na ekranu prijave student vidi tko traži podatke i zašto, na hrvatskom i engleskom. Tekst se piše sada, a upisuje se pri prijavi usluge. Bez osobnih kontakata u repozitoriju. | NEMA | dokument |  | 0 | AAI-4 |
| AAI-114 | Odjava iz Ducture može zatvoriti i prijavu u AAI-ju, uz upozorenje za druge usluge. AAI u javnom opisu navodi adresu za odjavu. Kod postoji, proba u Labu ne. | DIO | kod | da | 2 | AAI-10, AAI-15 |
| AAI-115 | Kad se osoba odjavi u AAI-ju, gasi se i njezin rad u Ducturi. AAI javno navodi da to podržava. Kod postoji, proba u Labu ne. | DIO | kod | da | 2 | AAI-15 |
| AAI-116 | Ductura ne čuva ključ kojim bi u ime studenta ostala prijavljena danima. AAI takvu mogućnost nudi, a kod je ne traži. | IMA | kod | da | 0 |  |

### Pravi fakultet i prava pravila

| Oznaka | Što se dobije | Stanje | Vrsta | Kritično | Korak | Ovisi o |
|---|---|---|---|---|---|---|
| AAI-5 | Aplikacija po domeni iz prijave zna kojem fakultetu osoba pripada. Poslužiteljski dio postoji; ostatak vodi plan fakulteta. Ne otvara se drugi zadatak. | DIO | kod | da | 0 | FAK-1-SRV, FAK-7-SRV, FAK-7 |
| AAI-6 | Naziv, znak, pravila rada i citiranje pravog fakulteta vide se u cijeloj aplikaciji. Radi se kroz FAK-3 do FAK-5. | DIO | kod | da | 0 | AAI-5, FAK-3-SRV, FAK-3, FAK-4, FAK-5 |
| AAI-7 | Osoba s fakulteta koji nije uključen dobiva jasnu poruku, nikad tuđi fakultet. Istraživanje traži opći profil za nepoznatu ustanovu. Po planu fakulteta takva se prijava odbija; opća pravila vrijede samo kad je ustanova uključena, a nema svojih pravila. | DIO | kod | da | 0 | FAK-8-SRV, FAK-8 |
| AAI-8 | Student dvaju fakulteta uz svaki kolegij i rad ima pravila fakulteta koji ga izvodi. Vrijede odluke O1 do O8 plana fakulteta. Dva AAI računa ostaju dva računa; ne spajaju se sama. | NEMA | kod | da | 0 | FAK-15-SRV, FAK-16-SRV, FAK-18 |
| AAI-9 | Osoba koja je i student i zaposlenik ima odvojena prava, prema odnosu u kojem radi. Pravo već nastaje iz odnosa prema kolegiju ili radu; nedostaje provjera na računu s obje pripadnosti. | DIO | kod | da | 0 | AAI-8 |
| AAI-44 | Student na razmjeni radi po pravilima domaćina, a ne svoje matične ustanove. Strani student ulazi AAI računom koji mu izda domaćin. Prijava stranim računom ne ulazi (vidi 18). | NEMA | kod | da | 2 | AAI-8, FAK-15-SRV |
| AAI-117 | Razlikuju se sveučilište, fakultet i odsjek, i zna se čija pravila vrijede. Imenik zna sveučilište i fakultet; kolegij još ne nosi fakultet. | DIO | kod | da | 0 | FAK-15-SRV |
| AAI-118 | Kad više fakulteta ima istu domenu, ne pogađa se, nego se bira među stvarnim mogućnostima. Fakultet kolegija bira nastavnik ili administrator (O1 do O8). Poslije može pomoći ISVU popis ustanova na kojima je student upisan. | NEMA | kod | da | 0 | AAI-117, FAK-15-SRV |
| AAI-122 | Spajanje ili preimenovanje fakulteta ne gubi radove, a stari naziv ostaje u povijesti. Predani rad zadržava naziv i pravila iz trenutka predaje. | NEMA | kod | da | 5 | AAI-5, AAI-117 |
| AAI-125 | Student dvaju studija na istom fakultetu ima svaki rad uz pravi studij. Danas baza čuva samo jedan studij po osobi. | NEMA | kod | da | 4 | AAI-8, FAK-16-SRV |
| AAI-138 | Na združenom studiju svaki rad slijedi pravila učilišta koje izvodi kolegij. Odluka O6 plana fakulteta. Provjera s izmišljenim računima. | NEMA | kod | da | 0 | AAI-8, FAK-15-SRV |
| AAI-140 | Strani student bira jezik sučelja, a pravila rada ostaju domaćinova, u prijevodu koji je fakultet odobrio. Izbor jezika postoji; odobrenih prijevoda pravila nema. | DIO | kod |  | 3 | AAI-44, AAI-82 |

### Tko što smije

| Oznaka | Što se dobije | Stanje | Vrsta | Kritično | Korak | Ovisi o |
|---|---|---|---|---|---|---|
| AAI-43 | Vanjski mentor, član povjerenstva ili gost dobiva pristup samo jednom radu ili kolegiju, na rok. Samo s AAI računom: fakultet ga može izdati i osobi s kojom je povezan (Pravilnik, čl. 29). Prijava pozivnicom bez AAI računa ne ulazi (D-16). | NEMA | kod | da | 5 | AAI-45, AAI-47 |
| AAI-45 | Za svaku radnju zna se tko je smije napraviti, i to provjerava poslužitelj, a ne samo skriveni gumb. Pet vrsta računa (D-297). Komentor i povjerenstvo su odnosi prema radu, ne nove uloge. | IMA | kod | da | 0 |  |
| AAI-46 | Administrator fakulteta uređuje samo svoj fakultet i ne čita sadržaj radova. Uloge dodjeljuje samo administrator ustanove (D-297). | IMA | kod | da | 0 | AAI-45 |
| AAI-47 | Zamjena i komentor dobivaju pristup na rok, a istekom ga gube bez ičije radnje. Zamjena mentora ima rok i ekran. Rok uloge postoji samo na poslužitelju. Povjerenstvo nema rok. | DIO | kod | da | 0 | AAI-45 |
| AAI-48 | Student demonstrator pomaže na kolegiju bez uvida u ocjene i tuđe pisanje. Asistent po grupama postoji, ali to je nastavnička uloga. Demonstrator je odnos na jednom kolegiju, ne nova vrsta računa. | NEMA | kod | da | 5 | AAI-45 |
| AAI-49 | Iznimni pristup podrške traži razlog, pristanak studenta, kratak rok i vidljiv zapis. Uvjeti su odlučeni (D-199, D-288, D-305), a dokument s postupkom još čeka vlasnikovu potvrdu. Do tada takvog pristupa nema, i to je ispravno. | NEMA | vlasnik | da | 1 |  |
| AAI-50 | Fakultet svaka tri mjeseca vidi popis svih s pristupom i ukida što više ne vrijedi. Popis pristupa postoji na poslužitelju; ekrana za pregled nema. | DIO | kod | da | 3 | AAI-46, AAI-47 |
| AAI-141 | Polaznik programa cjeloživotnog učenja vidi samo svoj program, i samo dok traje. Nije šesta vrsta računa (D-297), nego oznaka upisa. | NEMA | kod | da | 5 | AAI-43, AAI-45 |

### Sigurnost

| Oznaka | Što se dobije | Stanje | Vrsta | Kritično | Korak | Ovisi o |
|---|---|---|---|---|---|---|
| AAI-12 | Administrator uz AAI prijavu potvrđuje i kod iz aplikacije na telefonu. Mrežni inženjer ima i sigurnosni ključ (D-297). | IMA | kod | da | 0 |  |
| AAI-13 | Nastavnik još jednom potvrđuje izvoz evidencije, promjenu objavljene ocjene i brisanje. Drugi faktor nastavnika postoji kao postavka. Treba provjeriti svaku od tri radnje, a ne samo ulaz. | DIO | kod | da | 0 | AAI-12 |
| AAI-35 | Podaci jednog fakulteta ne vide se na drugom, i to se provjerava pri svakoj promjeni. Novi podaci iz ISVU-a moraju dobiti iste provjere. Vanjsku potvrdu daje 68. | IMA | kod | da | 0 |  |
| AAI-64 | Lozinke i ključevi za AAI i ISVU čuvaju se samo na poslužitelju i mijenjaju se bez prekida rada. Tajna prijave čita se iz okoline. Mjesta za zasebnu tajnu po fakultetu nema. | DIO | kod | da | 1 |  |
| AAI-66 | Kad AAI potvrdi dvostruku provjeru, administrator je ne ponavlja; bez potvrde vrijedi Ducturina. U javnom opisu prijave nema oznake dvostruke provjere. Pitanje za Srce. Do odgovora vrijedi 12. | NEMA | vanjski | da | 2 | AAI-12, AAI-15 |
| AAI-67 | Kad je nečiji račun ugrožen, zna se tko koga zove, kako se gasi pristup i što se čuva. Postupak za incident postoji kao nacrt; dio o računu matične ustanove treba dopisati i uvježbati. | DIO | dokument | da | 1 |  |
| AAI-68 | Neovisna provjera sigurnosti prije pravih studenata i jasan put za prijavu ranjivosti. Provjera je odobrena (C16), nije obavljena. Adresa za prijavu i popis sastavnica postoje. Poveži sa sigurnosnim planom, ne naručuj dvaput. | DIO | vanjski | da | 1 |  |
| AAI-108 | Zna se koliko je ustanova sigurna čiji je račun, prije nego što osoba postane administrator. AAI taj podatak ne navodi u javnom opisu. Do odgovora vrijedi pisana potvrda ustanove. | NEMA | vanjski | da | 2 | AAI-66 |
| AAI-111 | Osjetljiva radnja traži nedavnu prijavu, a ne onu od jutros. Kod već zna tražiti novu prijavu, ali samo nakon odjave. Poštuje li to AAI, pokazat će Lab. | DIO | kod | da | 2 | AAI-13, AAI-15 |
| AAI-113 | Pilot ne kreće dok fakultet nema dva administratora s uključenom dvostrukom provjerom. Uključivanje postoji; popisa tko ga još nije napravio nema. | DIO | kod | da | 1 | AAI-12 |

### Privatnost i pravo

| Oznaka | Što se dobije | Stanje | Vrsta | Kritično | Korak | Ovisi o |
|---|---|---|---|---|---|---|
| AAI-4 | Od AAI-ja se traži samo ono što treba, a uz svaki podatak piše čemu služi, čuva li se i koliko. Dva tražena podatka (godina i trajanje studija) nisu na javnom popisu AAI-ja, a o njima danas ovisi smije li student zatražiti mentora. Pravilnik u čl. 34 ograničava čuvanje podataka iz prijave: vidi pitanja za Srce. | DIO | kod | da | 0 |  |
| AAI-37 | Student vidi tko je i kada otvorio njegov rad. Vrijedi i za svaku novu ulogu iz ovog plana. | IMA | kod | da | 0 |  |
| AAI-69 | Potpisano je tko je voditelj, a tko izvršitelj obrade, i na kojoj osnovi. Nacrt ugovora postoji. Privola nije osnova za obveznu nastavu (D-29). Potrebni su pravnik i fakultet. | DIO | vanjski | da | 1 |  |
| AAI-70 | Procjena učinka gotova je prije prvog pravog podatka, i za AAI i za ISVU. Provodi je fakultet sa svojim službenikom za zaštitu podataka; Ductura daje podlogu. | DIO | vanjski | da | 1 | AAI-69 |
| AAI-71 | Student i nastavnik mogu dobiti svoje podatke, tražiti ispravak i brisanje, i dobiti odgovor u roku. Podatak iz AAI-ja ili ISVU-a ispravlja se kod izvora. Izvoz vlastitih podataka nema ekran. | DIO | kod | da | 3 | AAI-69 |
| AAI-72 | Za svaku vrstu podatka zna se koliko se čuva i brisanje je provjereno. Prijedlog i ekran postoje; rokove potvrđuje fakultet. Rok za podatke iz prijave ovisi o odgovoru na čl. 34. | DIO | vlasnik | da | 1 | AAI-69 |
| AAI-73 | Fakultet ima popis svih tvrtki koje obrađuju podatke i zabranu učenja modela na radovima. Popis postoji kao nacrt; promjena se najavljuje prije. | DIO | dokument | da | 1 | AAI-69 |
| AAI-74 | Kod povrede podataka fakultet je obaviješten odmah, a vježba je održana prije pilota. Nacrt postupka postoji; vježba nije održana. Rok fakulteta prema AZOP-u je 72 sata. | DIO | dokument | da | 1 | AAI-69 |
| AAI-107 | Mjerenja i zapisi rada sustava koriste oznaku umjesto imena osobe. AAI ne nudi zasebnu skrivenu oznaku za svaku uslugu, pa se koristi interna oznaka Ducture. | DIO | kod |  | 0 |  |
| AAI-123 | JMBAG se nikad ne prikazuje, ne traži od studenta i ne služi kao oznaka rada. Uvoz ga već ne prihvaća kao oznaku. Hoće li ga Ductura uopće spremati odlučuje se tek uz ISVU. | DIO | kod | da | 0 |  |
| AAI-151 | Radovi i povijest pisanja ne postaju istraživački podaci bez odobrenja i jasne svrhe. Pravilo ide u ugovor i obavijest studentima. | NEMA | dokument | da | 1 | AAI-69 |

### ISVU

| Oznaka | Što se dobije | Stanje | Vrsta | Kritično | Korak | Ovisi o |
|---|---|---|---|---|---|---|
| AAI-19 | Svaki fakultet sam izdaje i ukida Ducturin pristup svojim podacima u ISVU-u. Dokumentacija ISVU-a: ustanova sama stvara pristup i smije čitati samo svoje podatke. | NEMA | vanjski | da | 4 | AAI-64 |
| AAI-20 | Jedan dogovoreni pristup za više fakulteta umjesto zasebnog za svaki. Takav sustav u ISVU-u ima vlasnika koji je ustanova. Može li to biti privatna tvrtka i koliko preporuka treba, mora odgovoriti Srce. | NEMA | vanjski | da | 5 | AAI-14, AAI-19 |
| AAI-21 | Čitanje je isprobano na probnom ISVU-u prije pravoga. D-258: i probni ISVU smatra se pravim podacima, pa prvo idu procjena učinka, ovlast fakulteta i ugovor o obradi. Istraživanje ga pogrešno drži probom bez rizika. | NEMA | vanjski | da | 4 | AAI-19, AAI-62, AAI-69, AAI-70 |
| AAI-22 | Student iz ISVU-a prepoznaje se po AAI oznaci, bez OIB-a i bez dvostrukih računa. Uvoz popisa već traži AAI oznaku i odbija JMBAG i OIB kao oznaku. Čitanja iz ISVU-a nema. | DIO | kod | da | 4 | AAI-19, AAI-42 |
| AAI-23 | Fakultet vidi je li student ove godine doista upisan i u kojem je statusu. Od listopada 2026. ISVU uz upisni list daje i status studiranja (službena dokumentacija). | NEMA | kod | da | 4 | AAI-22 |
| AAI-24 | Kolegiji, izvođači i grupe za akademsku godinu dolaze iz ISVU-a. Ekran postoji, ali radi samo s izmišljenim kolegijima. | DIO | kod | da | 4 | AAI-22 |
| AAI-25 | Administrator jednim potvrđenim pregledom upisuje studente i nastavnike na kolegije. Uvijek postoji pregled prije upisa. Sam od sebe nitko se ne upisuje. | DIO | kod | da | 4 | AAI-24, AAI-30 |
| AAI-26 | Tema završnog rada, mentor i rok popune se iz ISVU-a. Ako se razlikuju od podatka u Ducturi, prikažu se oba; ništa se ne prepisuje samo. | NEMA | kod | da | 5 | AAI-22 |
| AAI-27 | Odsjeci i katedre fakulteta preuzmu se iz ISVU-a. Služi izboru pravih pravila rada, ne dodjeli prava. | NEMA | kod |  | 5 | AAI-24, AAI-117 |
| AAI-28 | Promjene iz ISVU-a stižu svaki dan, a uz podatak piše koliko je star. Istraživanje kaže da je to djelomično u kodu. Nije: postojeća ruta samo pokazuje zadnji potvrđeni uvoz. | NEMA | kod | da | 4 | AAI-22, AAI-29, AAI-127 |
| AAI-29 | Kad je ISVU preopterećen ili se potroši dnevna kvota, aplikacija čeka i nastavlja, bez gubitka podataka. Popis mrežnih adresa kod ISVU-a nije obvezan. Kvota se dijeli sa svim sustavima ustanove, pa Ductura mora ostaviti rezervu. | NEMA | kod |  | 0 | AAI-62 |
| AAI-30 | Administrator vidi popis osoba i kolegija koji se nisu mogli povezati i rješava ih jednog po jednog. Pregled uvoza iz datoteke već pokazuje neispravne retke. | DIO | kod | da | 4 | AAI-22 |
| AAI-31 | Dok nema ISVU-a, popis studenata i nastavnika učitava se iz datoteke, s oznakom izvora. Radi za Merlin i ISVU popis. Primjer prave datoteke i dalje nedostaje (OA-10). | IMA | kod | da | 0 |  |
| AAI-32 | Nastavnik uz dvije potvrde šalje konačnu ocjenu u ISVU. Ekran i potvrda postoje na izmišljenim podacima, u produkciji isključeni. Traži pisanu dozvolu ustanove i Srca. Ne obećavati u ponudi. | DIO | kod | da | 6 | AAI-25 |
| AAI-57 | Studij, bodovi i razina iz ISVU-a pomažu odabrati prava pravila rada. Ductura ne odlučuje ima li student pravo upisa. | NEMA | kod |  | 5 | AAI-24 |
| AAI-58 | Ispitni rokovi vide se uz kolegij, samo za čitanje. Rokovi se danas upisuju i potvrđuju ručno. Nema prijave ispita. | DIO | kod |  | 5 | AAI-24 |
| AAI-59 | Uz iznimku kod upisa piše da je objašnjava referada. Samo ako fakultet navede svrhu. Bez svrhe se podatak ne traži. | NEMA | vlasnik | da | 6 | AAI-24 |
| AAI-60 | Doktorski i poslijediplomski rad ima svoj tijek, povjerenstvo i strožu zaštitu neobjavljenog teksta. Tema, povjerenstvo i faze završnog rada postoje; zaseban doktorski tijek ne. | DIO | kod | da | 5 | AAI-26 |
| AAI-61 | Službeni engleski nazivi odsjeka i zvanja dolaze iz ISVU-a gdje postoje. Gdje ih ISVU nema, prikazuje se hrvatski naziv, bez strojnog prijevoda. | NEMA | kod |  | 5 | AAI-27 |
| AAI-62 | Veza prema ISVU-u ne pukne kad ISVU doda novo polje ili stranicu. Gradi se na lažnim odgovorima prema javnoj dokumentaciji. Oblik je JSON (HAL), ne XML kako piše istraživanje. | NEMA | kod |  | 0 |  |
| AAI-124 | Pristup jednog učilišta nikad ne čita podatke drugog, ni kad se šifra krivo upiše. Kriva šifra znači odbijanje. | NEMA | kod | da | 0 | AAI-62 |
| AAI-142 | Popis polaznika učitava se odvojeno od ISVU upisa, s jasnom oznakom izvora. Koristi postojeći uvoz s novim izvorom. | NEMA | kod | da | 5 | AAI-31, AAI-141 |

### Kad se studij ili kolegij promijeni

| Oznaka | Što se dobije | Stanje | Vrsta | Kritično | Korak | Ovisi o |
|---|---|---|---|---|---|---|
| AAI-39 | Kad student ode na mirovanje, ispiše se ili završi, novi rad se ne otvara, a započeti se ne briše. Stanje studija danas se čita samo iz prijave. Prijelazno razdoblje određuje fakultet. | DIO | kod | da | 4 | AAI-23 |
| AAI-40 | Prije gubitka računa student sam preuzima sve svoje radove i evidenciju. Stranica „Moja arhiva” već to radi. Nakon gubitka računa ide preko referade (D-173, D-271). Nedostaje podsjetnik prije kraja studija. | IMA | kod | da | 0 | FAK-17-SRV, FAK-18 |
| AAI-41 | Student koji se vrati u studij nastavlja s istim računom i starim radovima. Isti račun prepoznaje se po AAI oznaci. Povratak na kolegij odobrava nastavnik. | DIO | kod | da | 4 | AAI-39 |
| AAI-42 | Promjena imena ili korisničke oznake ne gubi radove i nikad ne otvara tuđi račun. AAI preko OIDC-a nudi trajnu oznaku; stvarnu isporuku treba potvrditi u Labu. Računi se nikad ne spajaju sami; ručno spajanje samo uz pisani dokaz ustanove. | DIO | kod | da | 0 | FAK-14-SRV |
| AAI-126 | Kod prelaska na drugo učilište stari radovi ostaju gdje su nastali, a novi počinju ondje. Evidencija se ne seli bez odluke obaju učilišta. | NEMA | kod | da | 5 | AAI-42, FAK-17-SRV, FAK-18 |
| AAI-127 | Kad ISVU ukloni upis ili kolegij, pristup prestaje, a predani rad ostaje. ISVU uklonjeni zapis najprije javi kao promijenjen, a zatim ga više nema. | NEMA | kod | da | 0 | AAI-62 |
| AAI-128 | Ispravak unatrag ne mijenja što je vrijedilo kad je rad predan. Prikazuju se službeni podatak i podatak iz trenutka predaje. | NEMA | kod | da | 4 | AAI-127 |
| AAI-129 | Prelazak u novu akademsku godinu ima pregled, provjeru brojeva i potvrdu osobe. Otvaranje godine s pregledom postoji; spoja s ISVU-om nema. | DIO | kod | da | 4 | AAI-24, AAI-130 |
| AAI-130 | Isti predmet nove godine novi je kolegij; stari radovi ostaju u starom. Rubrike i zadaci mogu se prenijeti, studenti i radovi ne. | IMA | kod | da | 0 |  |
| AAI-131 | Student koji ponavlja kolegij ima novi rad, a stari ostaje zaštićen. Nastavnik vidi da student ponavlja samo ako fakultet to odluči. | NEMA | kod | da | 5 | AAI-130 |
| AAI-132 | Završen kolegij postaje samo za čitanje, a briše se po rokovima čuvanja. Student svoje stare radove i dalje vidi. Zaključavanja kolegija nema. | DIO | kod | da | 3 | AAI-72, AAI-130 |
| AAI-133 | Kad se nastavnik promijeni usred godine, novi preuzima kolegij uz zapis, a stari gubi pristup. Primopredaja kolegija i prijenos mentorstva postoje. | IMA | kod | da | 0 |  |
| AAI-134 | Student upisan kasnije ulazi od dana upisa, a prošle rokove rješava nastavnik. Kod za upis i produženje roka postoje; naknadni upis iz ISVU-a ne. | DIO | kod | da | 4 | AAI-25 |

### Pouzdan rad

| Oznaka | Što se dobije | Stanje | Vrsta | Kritično | Korak | Ovisi o |
|---|---|---|---|---|---|---|
| AAI-17 | Vidi se koliko prijava uspijeva po ustanovi i s kojih neuključenih ustanova dolaze pokušaji, bez imena osoba. Broji se samo ustanova, ishod i dan. Računi se ne zapisuju. | NEMA | kod |  | 0 | AAI-5 |
| AAI-65 | Proba, staging i produkcija imaju odvojene adrese i ključeve. Stalna izlazna adresa treba samo ako je fakultet zatraži: ISVU popis adresa nije obvezan. | DIO | kod | da | 1 | AAI-64 |
| AAI-75 | Administrator vidi rade li AAI i ISVU, kada su zadnji put uspjeli i što i dalje radi. Stranica stanja postoji, ali govori samo o pisanju, predaji i pogledu mentora. | DIO | kod |  | 0 |  |
| AAI-76 | Ako AAI padne na dan roka, započeti rad se nastavlja, a rok produžuje nastavnik. Pisanje bez mreže i produženje roka postoje; napisanog postupka nema. Zamjenske lozinke nema. | DIO | dokument | da | 0 |  |
| AAI-77 | Početak semestra i dan roka ne ruše prijavu ni preuzimanje iz ISVU-a. Probe opterećenja postoje za rad i predaju, ne za prijavu i ISVU. | DIO | kod |  | 3 | AAI-29 |
| AAI-78 | Promjene ISVU-a i AAI-ja uoče se prije nego što nešto prestane raditi. Popis za najave ISVU-a otvara koordinator ustanove. Novosti treba provjeravati i ručno. | NEMA | vanjski |  | 4 | AAI-21 |
| AAI-87 | Vidi se koliko je zapisa povezano, koliko su stari i što nije uspjelo, bez sadržaja radova. Mjeri se kvaliteta veze, ne ponašanje studenta. | NEMA | kod |  | 4 | AAI-28 |
| AAI-98 | Podaci i postavke fakulteta mogu se vratiti iz kopije, i to je isprobano. Proba povrata postoji; treba uključiti povezivanje ustanova i plan ako Srce promijeni uvjete. | DIO | kod | da | 3 | AAI-80 |
| AAI-157 | Obavijesti stižu e-poštom, a kad ne stignu, vide se u aplikaciji. Zapisi domene su postavljeni. Neuspjela dostava ne vidi se nigdje. Adresa se mijenja kod ustanove, ne u Ducturi. | DIO | kod |  | 0 |  |

### Dokazi i izvještaji

| Oznaka | Što se dobije | Stanje | Vrsta | Kritično | Korak | Ovisi o |
|---|---|---|---|---|---|---|
| AAI-88 | Fakultet dobiva zbirni izvještaj o korištenju, i za samoanalizu, bez prepoznavanja pojedinca. Skupine manje od pet već se ne prikazuju. Bez rangiranja studenata. | DIO | kod |  | 3 |  |
| AAI-89 | Uz svaku predaju postoji potvrda s vremenom koju svatko može provjeriti. Paket predaje i javna provjera postoje. | IMA | kod | da | 0 |  |
| AAI-90 | Nakon obrane fakultet dobiva pripremljene podatke za svoj repozitorij. Ductura ništa ne objavljuje sama. Izravna veza s Dabrom nije dogovorena. | DIO | kod |  | 6 |  |
| AAI-92 | Usporedba među fakultetima samo ako svi pristanu i nijedan se ne može prepoznati. Traži dovoljno fakulteta; ne raditi s dva ili tri. | NEMA | vlasnik |  | 6 | AAI-88 |
| AAI-155 | Stari radovi mogu se uvesti, ali jasno piše da nisu nastali u Ducturi. Uvoz datoteke bilježi se kao uvoz. Uvoz više zadaća odjednom ne postoji. | DIO | kod | da | 3 |  |
| AAI-158 | Vrijeme predaje potvrđuje neovisna ustanova, a na zahtjev i kvalificirana. Neovisni vremenski žig za predaju već postoji u kodu (C7). Kvalificirani pružatelj i trošak čekaju vlasnika. Žig ne dokazuje tko je autor. | DIO | kod | da | 3 | AAI-89 |

### Ugovor, podrška i ulazak fakulteta

| Oznaka | Što se dobije | Stanje | Vrsta | Kritično | Korak | Ovisi o |
|---|---|---|---|---|---|---|
| AAI-33 | ISVU koordinator fakulteta dobiva kratak popis koraka: što uključiti, što ne i kako pristup ukinuti. Oslanja se samo na javne upute ISVU-a. | NEMA | dokument |  | 0 |  |
| AAI-38 | Demo radi bez ISVU-a i bez pravih računa, s jasno označenim izmišljenim podacima. Lažna prijava ne može raditi u produkciji. | IMA | kod |  | 0 |  |
| AAI-79 | Svatko zna koga pitati: za račun ustanovu, za upis ISVU koordinatora, za aplikaciju Ducturu. Radno vrijeme i brzina odgovora idu u ugovor. | DIO | dokument |  | 0 |  |
| AAI-80 | Fakultet koji odlazi dobiva sve svoje podatke, pristupi se ukidaju i dobiva pisanu potvrdu. Izvoz postoji na poslužitelju; ekrana, predaje paketa i potvrde o brisanju nema. | DIO | kod | da | 3 | AAI-69 |
| AAI-93 | Fakultet dobiva jedan pošten paket odgovora za nabavu i sigurnosni upitnik. Sigurnosne mjere postoje kao nacrt. Poveži sa sigurnosnim i prodajnim planom. | DIO | dokument |  | 1 | AAI-69, AAI-73 |
| AAI-94 | Prije potpisa zna se što spajanje jednog fakulteta stvarno košta i tko to plaća. U Pravilniku partner sam snosi svoje troškove. Pilot je besplatan (C10); iznosi ne idu u javni repozitorij. | NEMA | vlasnik |  | 1 |  |
| AAI-103 | Javna stranica pokazuje koje su ustanove uključene i što nedostaje ostalima. Bez ugovora ustanova se ne navodi kao korisnik. | NEMA | kod |  | 3 | AAI-101 |
| AAI-119 | Prije ponude zna se ima li učilište AAI i ISVU i koji mu način rada odgovara. Popis ustanova s AAI-jem je javan. Tko koristi ISVU provjerava se upitom učilištu. | NEMA | dokument |  | 0 |  |
| AAI-120 | Fakultet u ugovoru vidi jedan od dva načina rada: AAI s ISVU-om ili AAI s uvozom iz datoteke. Način bez AAI-ja ne postoji (D-09); takvom učilištu može se pokazati samo demo. | NEMA | vlasnik | da | 1 | AAI-119 |
| AAI-147 | Prije potpisa piše tko se broji kao aktivan student. Ne ovisi o ISVU-u: broji se upis na kolegij u Ducturi. Tijekom pilota nema naplate (C10). | NEMA | vlasnik |  | 1 |  |
| AAI-148 | Isti se student fakultetu broji jednom, a probni računi nikad. Na dva fakulteta broji se svakome za njegov ugovor. | NEMA | kod | da | 5 | AAI-147 |
| AAI-149 | Fakultet može provjeriti kako je broj nastao. Popis imena samo ako ugovor to traži. | NEMA | kod | da | 5 | AAI-148 |

### Sučelje

| Oznaka | Što se dobije | Stanje | Vrsta | Kritično | Korak | Ovisi o |
|---|---|---|---|---|---|---|
| AAI-81 | Prijava i sve njezine poruke rade tipkovnicom i čitačem ekrana. Ekrani imaju oznake za čitač; provjera cijelog toka nije zapisana. | DIO | kod |  | 0 |  |
| AAI-82 | Sučelje na hrvatskom i engleskom, s ispravnim imenima i nazivima. Izbor jezika postoji; nisu svi ekrani prevedeni. Naziv fakulteta uvijek uz sveučilište (FAK-19). | DIO | kod |  | 0 |  |
| AAI-156 | Rokovi se sami pojavljuju u studentovu kalendaru. Student sam dodaje poveznicu i može je ukinuti. | IMA | kod |  | 0 |  |

### Merlin

| Oznaka | Što se dobije | Stanje | Vrsta | Kritično | Korak | Ovisi o |
|---|---|---|---|---|---|---|
| AAI-51 | Zadaća se otvara izravno iz Merlina, a prijava i dalje ide preko AAI-ja. Poslužiteljski dio postoji, ekrana nema. Je li LTI 1.3 dostupan na Merlinu nije potvrđeno. | DIO | kod | da | 5 | AAI-1, AAI-24 |
| AAI-52 | Nastavnik u Merlinu odabere Ductura zadaću i poveznica se sama upiše. Poslužiteljski dio postoji. | DIO | kod | da | 5 | AAI-51 |
| AAI-53 | Popis iz Merlina služi samo za usporedbu i ne mijenja službeni upis. Poslužiteljski dio postoji. | DIO | kod | da | 5 | AAI-51 |
| AAI-54 | Bodovi koje je nastavnik potvrdio vraćaju se u Merlin. To nije upis ocjene u ISVU i tako se ne smije nazvati. | DIO | kod | da | 5 | AAI-51 |
| AAI-55 | Ako se Ductura ne može prikazati unutar Merlina, otvara se u novoj kartici i ništa se ne gubi. Pilot počinje novom karticom. | NEMA | kod |  | 5 | AAI-51 |
| AAI-56 | Kopiranje e-kolegija u novu godinu prenosi poveznicu, a ne studente, radove ni ocjene. Stara poveznica ne smije otvoriti prošlogodišnji kolegij novim studentima. | NEMA | kod | da | 5 | AAI-51, AAI-130 |

### Druge vanjske veze

| Oznaka | Što se dobije | Stanje | Vrsta | Kritično | Korak | Ovisi o |
|---|---|---|---|---|---|---|
| AAI-91 | Nastavnik može uz svoj pristanak povezati ORCID i CroRIS. Nije uvjet prijave i ne traži se od studenata. | NEMA | kod |  | 6 |  |
| AAI-97 | Fakultet može svojim sustavom čitati svoje zadaće i rezultate, uz vlastiti ključ i zapis svakog poziva. Bez pristupa bazi i tuđim podacima. | NEMA | kod | da | 6 | AAI-64 |
| AAI-135 | Dolazni student na razmjeni povezuje se sa svojim zapisom mobilnosti ako domaćin to traži. ISVU ima europsku studentsku oznaku; prijava preko AAI-ja je ne navodi. Ne traži se od ostalih. | NEMA | vanjski | da | 6 | AAI-44 |
| AAI-144 | Uz zadaću programa vide se njegovi ishodi i opseg. Ispravu izdaje fakultet, ne Ductura. | NEMA | kod |  | 6 | AAI-141 |
| AAI-152 | Fakultet može dobiti događaje učenja za vlastitu analizu, bez teksta i bez imena gdje je moguće. Samo na zahtjev i uz ugovor. Ne smije postati bodovanje studenata. | NEMA | kod | da | 6 | AAI-69 |
| AAI-153 | Zadaća se može otvoriti iz Microsoft Teamsa. Najprije obična poveznica. Povrat ocjene samo uz odluku fakulteta. | NEMA | kod |  | 6 | AAI-51 |
| AAI-154 | Zadaća se može otvoriti iz Google Classrooma. Google račun ne zamjenjuje AAI prijavu. | NEMA | kod |  | 6 | AAI-51 |

## 5. Korak 0 po zadacima

Oznaka sa „-SRV” je poslužitelj, bez toga sučelje, uputa ili proba. Svaki red je jedan PR.

| Zadatak | Što se radi | Gotovo kad | Stavke | Kritično |
|---|---|---|---|---|
| IDN-1-SRV | Pravo na zahtjev za mentora ne ovisi samo o podatku koji AAI ne objavljuje: uz AAI i ISVU dodaje se treći izvor, potvrda ustanove | bez podatka iz AAI-ja i ISVU-a student kojega je ustanova potvrdila može zatražiti mentora; nepotvrđeni ne može; izvor i osoba koja je potvrdila ostaju zapisani; čim ISVU pošalje podatak, vrijedi ISVU, bez ičije radnje | AAI-4 | da |
| IDN-1 | Administrator potvrđuje studij i godinu (pojedinačno ili iz popisa), a student vidi zašto zahtjev još nije otvoren | student nikad ne vidi samo sivi gumb bez razloga | AAI-4 | da |
| IDN-2-SRV | Od AAI-ja se traže samo podaci koje on javno nudi; test uspoređuje popis s datiranom kopijom javnog opisa | kod više ne traži nijedan podatak izvan popisa; novi podatak bez svrhe ruši test | AAI-4 | da |
| IDN-3 | Popis podataka iz prijave: svrha, čuva li se, koliko i smije li se ne tražiti; tekst opisa usluge na hrvatskom i engleskom; pitanja za Srce | popis, politika privatnosti i kod navode iste podatke | AAI-4, AAI-106 | da |
| IDN-4 | Poruke za ugrožen račun i prijavu krivim računom; uz svaku piše što osoba može sama i komu se javlja | nijedna poruka ne otkriva postoji li račun; sve se čita čitačem ekrana i radi tipkovnicom | AAI-11, AAI-81 |  |
| IDN-5-SRV | Zbroj uspjelih i neuspjelih prijava po ustanovi i danu, i popis domena koje nisu uključene | u zapisu nema oznake osobe ni mrežne adrese; male brojke se ne prikazuju izvan operatera | AAI-17 |  |
| IDN-5 | Prikaz tih zbrojeva operateru | vidi se skok neuspjelih prijava jedne ustanove | AAI-17 |  |
| IDN-6-SRV | Tri radnje nastavnika traže novu potvrdu: izvoz evidencije, promjena objavljene ocjene, brisanje | svaka od triju ruta bez potvrde vraća isti jasan razlog; test za svaku | AAI-13 | da |
| IDN-6 | Dijalog potvrde na ta tri mjesta | radnja se nastavlja nakon potvrde, bez ponovnog upisa | AAI-13 | da |
| IDN-7 | Administrator postavlja rok uloge i označi odlazak osobe; poslužitelj to već može | istekla uloga nestaje bez ičije radnje, a administrator to vidi unaprijed | AAI-47 | da |
| IDN-8-SRV | Čitač ISVU odgovora prema javnoj dokumentaciji, samo na lažnim odgovorima: poveznice, stranice, nepoznata polja, šifra učilišta vezana uz pristup | novo polje ne ruši čitanje; kriva šifra se odbija; test ne može otvoriti mrežu | AAI-62, AAI-124 | da |
| IDN-9-SRV | Ponašanje kod preopterećenja i potrošene dnevne kvote, s rezervom za druge sustave ustanove | lažni ISVU vraća 429, 503 i 403, a aplikacija čeka, nastavlja i ne gubi podatke | AAI-29 |  |
| IDN-10-SRV | Uklonjeni zapis iz ISVU-a: pristup prestaje, predani rad ostaje; povratak zapisa vraća isti upis | provjera baze za uklanjanje, povratak i ponovljenu istu promjenu | AAI-127 | da |
| IDN-11-SRV | Stanje veza (AAI, kasnije ISVU i Merlin): zadnji uspjeh, zadnja pogreška i što i dalje radi | stanje ne otkriva adrese ni unutarnje pogreške | AAI-75 |  |
| IDN-11 | Prikaz stanja veza administratoru i kratka poruka ostalima | kad je veza isključena, piše „isključeno”, ne „kvar” | AAI-75 |  |
| IDN-12 | Četiri kratke upute: pad AAI-ja na dan roka, tko rješava koji problem, popis koraka za ISVU koordinatora, upitnik o učilištu prije ponude | svaka stane na jednu stranicu; nema zamjenske lozinke ni obećanog vremena bez ugovora | AAI-33, AAI-76, AAI-79, AAI-119 | da |
| IDN-13 | Proba cijelog puta s lažnom prijavom: poveznica na zadaću, istek usred pisanja, povratak na isti tekst; računalo, telefon i tipkovnica | nespremljeni tekst ostaje; ne nastaje druga kopija rada | AAI-81, AAI-83 |  |
| IDN-14-SRV | Mjerenja i zapisi bez imena, a JMBAG se ne pojavljuje ni u jednom odgovoru ni zapisu | test s izmišljenim imenom i JMBAG-om prolazi kroz sve zapise | AAI-107, AAI-123 | da |
| IDN-15-SRV | Neuspjela dostava e-pošte se bilježi, a obavijest ostaje u aplikaciji | lažni pružatelj vrati odbijenicu i osoba to vidi pri sljedećem ulasku | AAI-157 |  |
| IDN-16 | Popis neprevedenih ekrana i njihov engleski tekst, najprije prijava, predaja i rokovi | ekrani na popisu nemaju miješanih jezika | AAI-82 |  |
| IDN-17 | Provjera računa koji je i student i zaposlenik | na jednom kolegiju predaje, na drugom ocjenjuje, i nijedno pravo ne prelazi na drugi | AAI-9 | da |

**Redoslijed:** IDN-2-SRV odmah, a uz njega IDN-1-SRV pa IDN-1, jer je pitanje 4 riješeno: bez njih u pilotu nitko ne bi mogao zatražiti mentora. Zatim IDN-3, IDN-4 i IDN-6-SRV. ISVU niz (IDN-8-SRV, pa IDN-9-SRV, pa IDN-10-SRV) može ići usporedno.

**Kroz plan fakulteta, bez novog zadatka:**

| Stavke | Vode ih | Što ovaj plan dodaje |
|---|---|---|
| AAI-5, AAI-6 | FAK-3-SRV, FAK-7-SRV, FAK-3 do FAK-5, FAK-7 | FAK-1-SRV i FAK-5-SRV već su u kodu |
| AAI-7 | FAK-8-SRV, FAK-8 | razlog se vraća tek nakon potvrđene prijave |
| AAI-8, AAI-117, AAI-118, AAI-138 | FAK-15-SRV, FAK-16-SRV | proba: razmjena, združeni studij i dva fakulteta na istoj domeni |
| AAI-42 | FAK-14-SRV | AAI trajnu oznaku javno nudi i preko OIDC-a; je li je ustanova šalje, pokazat će Lab |

## 6. Koraci 1 do 4 detaljno

### Korak 1: nositelj i papiri

| Posao | Tko | Gotovo kad | Stavke |
|---|---|---|---|
| Jedan paket pitanja Srcu (odjeljak 9) | vlasnik šalje, agent priprema | pisani odgovor je spremljen izvan javnog repozitorija, a zaključak ovdje | AAI-4, AAI-14, AAI-20, AAI-66, AAI-108 |
| FPZG kao nositelj probne usluge | FPZG i vlasnik | usluga je u Srcovu popisu, a osoba za Lab ovlaštena | AAI-14 |
| Ugovor o obradi, procjena učinka, rokovi čuvanja, popis podizvršitelja | fakultet, službenik za zaštitu podataka, pravnik | potpisano, i navodi AAI i ISVU posebno | AAI-69, AAI-70, AAI-72, AAI-73, AAI-151 |
| Postupak za povredu podataka i ugrožen račun, s vježbom | vlasnik i fakultet | održana vježba na izmišljenom slučaju | AAI-67, AAI-74 |
| Neovisna provjera sigurnosti | vlasnik naručuje, već odobreno (C16) | ozbiljni nalazi su zatvoreni i ponovno provjereni | AAI-68 |
| Dva administratora s dvostrukom provjerom i tajne po okolini | fakultet, zadatak u kodu | popis bez praznina; zamjena ključa isprobana bez prekida | AAI-64, AAI-65, AAI-113 |
| Potvrda postupka za iznimni pristup podrške | vlasnik | dokument više nije prijedlog; do tada se ne gradi | AAI-49 |
| Način rada, trošak, definicija aktivnog studenta i paket za nabavu | vlasnik i pravnik | tekst je u ugovoru; iznosi nisu u javnom repozitoriju | AAI-93, AAI-94, AAI-120, AAI-147 |

### Korak 2: probe u Labu

Svaka proba koristi samo probne osobe i ima zapis: što je očekivano, što se dogodilo, datum.

1. Student, nastavnik, osoba s obje pripadnosti i osoba bez pripadnosti (AAI-1, AAI-2).
2. Popis podataka koje AAI stvarno pošalje, uključujući trajnu oznaku. Podaci koji ne stižu brišu se iz zahtjeva (AAI-4, AAI-101).
3. Što se dogodi kad se zatraži podatak koji AAI ne poznaje: prijava se nastavlja ili pada.
4. Odjava iz Ducture, odjava na AAI strani i gašenje drugih otvorenih prozora (AAI-114, AAI-115).
5. Nova prijava na zahtjev i podatak o vremenu zadnje prijave (AAI-111).
6. Stiže li oznaka dvostruke provjere i razine sigurnosti računa (AAI-66, AAI-108).
7. Telefon, prekid mreže i povratak na zadaću (AAI-85).
8. Izmišljeni student na razmjeni i student dvaju fakulteta (AAI-44).
9. Provjera prijave prije semestra s dogovorenim probnim osobama (AAI-102).

Pad bilo koje probe pod 1, 2 ili 4 zaustavlja pilot.

### Korak 3: pilot

- Pravu prijavu (AAI-16) uključuje vlasnik, ne agent.
- Prije prvog studenta: poveznica fakulteta (AAI-100), prava na podatke (AAI-71), vraćanje iz kopije (AAI-98), opterećenje prijave (AAI-77).
- Tijekom pilota: pregled pristupa (AAI-50), zbirni izvještaj (AAI-88), uvoz starih radova (AAI-155).
- Prije kraja pilota: zaključavanje kolegija (AAI-132) i cijeli izlazak fakulteta s potvrdom (AAI-80).

### Korak 4: ISVU s jednim fakultetom

1. Fakultet sam izda probni pristup i dozvole samo za čitanje (AAI-19, AAI-21).
2. Čita se redom: student po AAI oznaci, upis i status, kolegiji i izvođači (AAI-22, AAI-23, AAI-24).
3. Prvi prolaz ništa ne mijenja: administrator vidi razlike i nepovezane zapise (AAI-30).
4. Tek nakon potvrde administratora ide upis na kolegije (AAI-25, AAI-134).
5. Dnevno osvježavanje, starost podatka i ispravci unatrag (AAI-28, AAI-87, AAI-128).
6. Promjena statusa studija, povratak i paralelni studij (AAI-39, AAI-41, AAI-125).
7. Vježba prelaska u novu akademsku godinu (AAI-129).
8. Isti postupak na pravom ISVU-u, s novim pristupom. Ocjene se ne šalju (AAI-32 je korak 6).

## 7. Što se može odmah, bez ičijeg odobrenja

- Svi zadaci iz odjeljka 5 (21) i navedeni zadaci FAK. Rade na lažnoj prijavi i izmišljenom ISVU-u.
- Već radi i samo se čuva testovima: AAI-10, AAI-12, AAI-31, AAI-35, AAI-37, AAI-38, AAI-40, AAI-45, AAI-46, AAI-63, AAI-89, AAI-116, AAI-130, AAI-133, AAI-156.

## 8. Što čeka

| Na koga | Što | Stavke |
|---|---|---|
| Srce | registracija, Lab, odgovor o čuvanju podataka, dvostruka provjera, vlasnik i preporuke za više fakulteta u ISVU-u | AAI-14, AAI-15, AAI-16, AAI-20, AAI-66, AAI-108 |
| Fakultet | nositelj, procjena učinka, rokovi čuvanja, ISVU pristup, probne osobe, dva administratora | AAI-19, AAI-21, AAI-70, AAI-72, AAI-101, AAI-102, AAI-113 |
| Pravnik | ugovor o obradi, čl. 34 Pravilnika, istraživačka uporaba | AAI-69, AAI-72, AAI-151 |
| Vlasnik | potvrda postupka podrške, trošak, način rada, definicija aktivnog studenta, naručivanje provjere sigurnosti, kvalificirani žig | AAI-49, AAI-68, AAI-94, AAI-120, AAI-147, AAI-158 |
| Merlin (Srce) | je li LTI 1.3 dostupan i pod kojim uvjetima | AAI-51 do AAI-56 |

## 9. Pitanja za vlasnika

1. **Tko je nositelj prijave?** Preporuka: FPZG za probu i pilot, kako je već odlučeno (D-200 P6), a tvrtka postaje partner čim postoji. Partner smije biti i privatna tvrtka: Srce ih na javnom popisu ima više od 50.
2. **Smije li se Srcu poslati jedan paket od pet pitanja?** Preporuka: da, odmah, jer o prvom odgovoru ovisi pilot. (a) Smije li Ductura trajno čuvati AAI oznaku, ime, pripadnost i stanje studija i pod kojim uvjetom. (b) Dodjeljuje li se oznaka ikad drugoj osobi i šalje li se trajna oznaka. (c) Dobiva li usluga potvrdu o dvostrukoj provjeri. (d) Može li privatna tvrtka biti vlasnik ISVU pristupa za više fakulteta i koliko preporuka treba. (e) Što se dogodi kad usluga zatraži nepoznat podatak.
3. **Ostaje li pravilo „samo AAI@EduHr” i za vanjske mentore, polaznike programa i strane studente?** Preporuka: da. Fakultet im po Pravilniku (čl. 29) smije izdati AAI račun ako su s njim povezani. Prijava pozivnicom ili stranim računom tada ne ulazi. Posljedica: učilište bez AAI@EduHr ne može biti korisnik.
4. **Smije li ustanova sama potvrditi studij i godinu studenta, dok ISVU nije spojen?** Preporuka: da, uz zapis tko je potvrdio. Dosadašnja odluka navodi samo AAI i ISVU kao izvore, pa bi bez ovoga zahtjev za mentora u pilotu bio zatvoren svima. Pravilo tko smije zatražiti mentora ostaje isto. **Odluka (Daniel, 26. 12. 2026.):** smije, ali samo kao rezerva dok ISVU ne radi. Glavni put je ISVU, automatski; ručna potvrda ostaje mala i ne gradi se kao zaseban sustav.

## 10. Što ne ulazi i što je spojeno

| Oznaka | Odluka | Zašto |
|---|---|---|
| AAI-18 | NE | SAML modul za eduGAIN i englesko sučelje. Prijava stranim računom preko eduGAIN-a nije prijava računom AAI@EduHr, pa je D-09 i D-16 ne dopuštaju. Engleski prikaz iz iste stavke ulazi kroz 82. Vraća se samo novom odlukom vlasnika. |
| AAI-95 | IZVAN | ISeVO granica. Granica, ne posao: Ductura ne šalje podatke u ISeVO. |
| AAI-96 | NE | NIAS i e-Građani granica. Studenti se prijavljuju samo AAI@EduHr (D-09). NIAS ne ulazi. |
| AAI-105 | NE | Odluka o kategoriji entiteta za SAML smjer. Vezano uz prijavu stranim računom (18), pa ne ulazi dok vrijede D-09 i D-16. |
| AAI-121 | NE | Učilište izvan Hrvatske bez AAI@EduHr i ISVU. Učilište bez AAI@EduHr ne može se uključiti dok vrijede D-09 i D-16. |
| AAI-136 | IZVAN | Granica prema Erasmus Without Paper. Granica, ne posao: ugovori o učenju i prijepisi ocjena ostaju u sustavima za razmjenu. |
| AAI-137 | NE | Dolazni student s eduGAIN prijavom. Prijava računom strane ustanove krši D-09. Dopušteni put je AAI račun domaćina, stavka 44. |
| AAI-139 | NE | Regija kroz eduGAIN prije zasebnih integracija. Isto ograničenje kao 121: bez AAI@EduHr nema prijave dok vlasnik ne promijeni D-09 i D-16. |
| AAI-146 | IZVAN | Granica prema vaučerima i financiranju programa. Granica, ne posao: vaučeri i financiranje ostaju fakultetu. |

| Oznaka | Ide pod | Zašto |
|---|---|---|
| AAI-3 | AAI-1 | Isto pravilo kao stavka 1. |
| AAI-34 | AAI-22 | Isti posao kao 22; dvostruke račune rješava 42. |
| AAI-36 | AAI-69 | Obuhvaća 69 do 74, gdje je razrađeno po dijelovima. |
| AAI-84 | AAI-10 | Zajedničko računalo dio je odjave i isteka u 10. |
| AAI-86 | AAI-11 | Iste poruke kao 11. |
| AAI-99 | AAI-103 | AAI@EduHr ima jednu zajedničku prijavu, pa odabir ustanove prije nje ne treba. Ostaje popis uključenih ustanova. |
| AAI-104 | AAI-11 | Prijava krivim računom rješava se porukom iz 11: odjava iz AAI-ja i ponovna prijava pravim računom. |
| AAI-109 | AAI-63 | Za sadašnju prijavu isti posao radi osvježavanje ključeva u 63. Popis stranih ustanova vezan je uz 18. |
| AAI-110 | AAI-4 | Isti posao: popis podataka u prijavi usluge mora biti jednak popisu iz 4. |
| AAI-112 | AAI-66 | Isti posao kao 66. |
| AAI-143 | AAI-43 | Polaznik ulazi samo AAI računom, svojim ili onim koji mu izda fakultet. Prijava pozivnicom ne ulazi (D-09). |
| AAI-145 | AAI-40 | Preuzimanje prije isteka isto je kao kod studenta; rok pristupa rješava 141. |
| AAI-150 | AAI-88 | Isti zbirni izvještaj, s tekstom za samoanalizu. |

## 11. Gdje istraživanje nije točno

| Tvrdnja istraživanja | Što je nađeno |
|---|---|
| Uvjeti za partnera nisu javni | Jesu. Pravilnik opisuje partnera, zahtjev i rok odluke od 8 dana, a popis partnera sadrži privatne tvrtke |
| Nije spomenuto čuvanje podataka iz prijave | Čl. 34 ga ograničava; to je najveće otvoreno pitanje za pilot |
| ISVU traži popis mrežnih adresa | Popis je neobvezan. Bez njega nema te provjere |
| ISVU šalje XML | Sadašnja druga verzija šalje JSON (HAL); prva je ukinuta 1. 2. 2021. |
| Prag od tri ustanove za zajednički ISVU pristup | Nije nađen u javnoj dokumentaciji |
| Probni ISVU je bez rizika za prave podatke | Kod nas vrijedi obrnuto (D-258) |
| Dnevna sinkronizacija i čitanje studenta djelomično su u kodu | Nisu. Postoji samo izmišljeni izvor i prikaz zadnjeg uvoza |
| Merlin, dvostruka provjera, kalendar, izlazak fakulteta, nova godina i arhiva tek su plan | Postoje djelomično ili u cijelosti, vidi stanje |
| Nepoznata ustanova dobiva opći profil | Po planu fakulteta takva se prijava odbija uz jasan razlog |
| Prije prijave treba odabir ustanove | AAI ima jednu zajedničku prijavu; popis uključenih ustanova je dovoljan |
| Gosti, polaznici i strani studenti mogu ući drukčije | Ne mogu dok vrijede D-09 i D-16 |

## 12. Vanjski izvori

Pročitano 24. 12. 2026., osim gdje piše drukčije.

| Što | Izvor |
|---|---|
| Koje podatke AAI nudi, odjava, vrsta potpisa | [javni opis prijave](https://login.aaiedu.hr/.well-known/openid-configuration) i [isti za Lab](https://fed-lab.aaiedu.hr/.well-known/openid-configuration) |
| Tko može biti davatelj usluge; Lab; godišnja provjera usluga | [aaiedu.hr, davatelji usluga](https://www.aaiedu.hr/davatelji-usluga) |
| Popis partnera | [aaiedu.hr, partneri](https://www.aaiedu.hr/partneri) |
| Popis matičnih ustanova | [aaiedu.hr, ustanove](https://www.aaiedu.hr/ustanove) |
| Čl. 25 do 34: partneri, rok od 8 dana, prijava svakog podatka s razlogom, čuvanje; čl. 29: komu ustanova smije dati račun | [Pravilnik o ustroju AAI@EduHr, inačica 1.3.1 od 11. 6. 2008.](https://www.iptpo.hr/images/cip/AAIEduHr-pravilnik-ver1.3.1.pdf), kopija na stranici jedne ustanove |
| ISVU: pristup, kvota, kodovi 403, 429 i 503, probni sustav | [upute ISVU API-ja](https://www.isvu.hr/api/dokumentacija/upute.html) |
| ISVU: verzije i oblik | [verzije](https://www.isvu.hr/api/dokumentacija/verzije.html) |
| ISVU: novosti, status studiranja | [novosti](https://www.isvu.hr/api/dokumentacija/index.html) |
| ISVU: ustanove na kojima je student upisan, po AAI oznaci | [opis](https://www.isvu.hr/api/dokumentacija/v2-hal/linkovi/informacijskisustav/viseinstitucijski/student/uid/index.html) |

## 13. Što nije provjereno

- Srcova wiki nije se otvorila. Zato su samo iz sažetka pretrage: najviše pet probnih osoba, postupak kroz Registar resursa, uključivanje dvostruke provjere i tvrdnja da je inačica 1.3.1 Pravilnika i danas važeća. Pravilnik je pročitan s kopije.
- Nitko nije isprobao stvarnu prijavu ni stvarni ISVU. Javni opis kaže što AAI nudi, ne i što pojedina ustanova šalje.
- Smije li privatna tvrtka biti vlasnik ISVU pristupa za više ustanova i koliko preporuka treba.
- Je li LTI 1.3 dostupan na Merlinu.
- Tumačenje čl. 34 nije pravno mišljenje; treba ga dati Srce ili pravnik.
- Stanje koda utvrđeno je čitanjem, bez pokretanja aplikacije. „NEMA” znači da nije nađeno pretragom navedenom u dokazu.
- Rok od 72 sata za povredu podataka preuzet je iz istraživanja i postojećeg nacrta; u ovom krugu nije ponovno otvoren kod AZOP-a.
- Preklapanje sa sigurnosnim i prodajnim planom nije usklađeno, jer oni nastaju istodobno. Vidi AAI-68 i AAI-93.
