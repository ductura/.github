# Master 5, dio 7: pravno, GDPR, AAI, ISVU

Prilog Master planu 5.0, jedinom glavnom planu. Ne širi opseg i nije zaseban plan. Razrađuje točke 24 i 25 Master plana 5.0, kontrolne točke 15.1.2027. i 22.2.2027. iz točke 31, odluke C16, C23 i D7 iz točke 37 te plan C16 i C23 od 29.12.2026.

Temelj: dokumenti u mapi pravno (c16-c23-plan-2026-12-29, gdpr-dpia-nacrt, dokumentacija-za-fakultet, klasifikacija-eu-akt-o-ui-ju, napomena-provjera-plagijata-nije-visokorizicna, osnivanje-doo-odluke, eracun-od-2027) i istraživanja aai-isvu-istrazivanje-2026-12-24 i sigurnost-gdpr-istrazivanje-2026-12-24. Ovo nije pravni savjet. Konačne pravne zaključke daje odvjetnik, DPIA dovršava fakultet sa svojim službenikom za zaštitu podataka.

## Stanje danas, pošteno

1. Produkcijska AAI@EduHr prijava nije napravljena ni odobrena. Staging radi s demo pružateljem identiteta i izmišljenim računima. Gumb AAI@EduHr na stagingu nije dokaz integracije.
2. ISVU pristup ne postoji. Nijedan fakultet nije kreirao vjerodajnice za Ducturu, višeinstitucijski status ne postoji, sinkronizacija u kodu je djelomična i bez dogovora.
3. Srce je 17.12.2026. odgovorilo da korištenje njegovih usluga uređuju pravilnici i akti Srca. Nije bilo dogovora o AAI@EduHr, ISVU ni pilotu. Ti razgovori se ne prikazuju kao dogovor u tijeku.
4. Bez d.o.o. Ductura ne može sama registrirati AAI resurs ni tražiti partner status federacije. Davatelj usluge mora biti matična ustanova ili partner AAI@EduHr federacije.
5. Veza AAI računa prema fakultetu nije napravljena. Profil se bira u sučelju, atribut matične ustanove nije potvrđen u pravom toku.
6. GDPR nacrti postoje, ali pravna osnova, rokovi čuvanja, popis podizvršitelja, DPA i obavijest studentima nisu zatvoreni. Pravi studentski podaci ne ulaze prije procjena, odobrenja i Danielova izričitog odobrenja, kako stoji u točki 25.5 Master plana.
7. Istinita prodajna rečenica danas: prijava je projektirana za AAI@EduHr, staging radi s demo identitetom, produkcijska registracija i ISVU pristup idu kroz Srce i fakultet nakon formalizacije. Svaka jača rečenica je neistinita.

## Pravila ovog dijela

- Evidencija nastanka rada pokazuje postupak pisanja u Ducturi. Nije dokaz povrede pravila sama po sebi, nije AI postotak, nije presuda. Odluku donosi čovjek, student vidi isti zapis i ima pravo objasniti postupak.
- OIB se ne traži i ne sprema. AAI shema ga nosi, Ductura ga izričito ne zahtijeva, a ako stigne, odbacuje se. Isto vrijedi za kućnu adresu, mobilni broj i datum rođenja u pilotu.
- Student se prijavljuje samo AAI@EduHr računom u ciljanom proizvodu, bez dodatne dvostruke verifikacije u Ducturi. Administrator ima obaveznu dvostruku verifikaciju. Nastavnik ima dodatnu potvrdu za izvoz evidencije, promjenu ocjene i brisanje.
- Ductura nikad ne traži AAI lozinku na vlastitom ekranu.
- Podaci u EU ili EGP-u. Prijenos izvan toga samo uz pravni mehanizam i pisano odobrenje fakulteta.
- Rokovi čuvanja moraju biti isti u ugovoru, obavijesti studentima i postavkama sustava. Jedan rok, tri mjesta, bez razlike.
- Ništa se ne šalje, potpisuje ni plaća bez Danielova odobrenja. Narudžbe tek nakon provjere redoslijeda HZZ i d.o.o., ako plaća tvrtka.
- Ako odobrenja za prave podatke ne postoje, proba 22.2.2027. ostaje na sintetičkim podacima. To je prihvatljiv ishod, ne neuspjeh koji se prikriva.

Sesije: S01 orkestracija, S04 server i identiteti, S05 podaci i oporavak, S07 tokovi i mentorstvo, S08 arhitektura i neovisni pregled, S09 privatnost i sigurnost, S10 sistemski testovi, S12 Replay i vjerodostojnost. Daniel odlučuje i odobrava slanje, trošak i potpis. Vanjski izvođači: odvjetnički ured za TMT i GDPR, neovisni DPO savjetnik, izvođač pen testa, operativni zamjenik.

Kontrolne točke: do 2.1.2027. upitnici i opsezi, do 7.1. ponude, 15.1. C16 i C23 narudžba i imenovanje, siječanj DPIA, veljača pen test na zamrznutoj verziji, 22.2. D7 i proba na fakultetu, ljetni semestar 2027. prvi formalni pilot.

## Kalendar

- Do 2.1.2027.: upitnici za pravno mišljenje, DPIA savjetnika i pen test, opseg svakog posla zapisan.
- Do 7.1.2027.: fiksne ponude s rokom, opsegom i onim što nije uključeno, usporedba istog opsega.
- Do 15.1.2027.: Daniel bira izvođače i zamjenika, C16 i C23 zatvoreni kao narudžba i imenovanje, ne kao završene provjere.
- Siječanj 2027.: DPIA krenuta i vođena do nacrta spremnog za fakultet i DPO, registar obrade i popis podizvršitelja zatvoreni, AAI Lab put pripremljen.
- Veljača 2027.: pen test na zamrznutoj verziji, popravci i retest, vježba incidenta i oporavka sa zamjenikom.
- 22.2.2027.: D7 odluka, proba na fakultetu na sintetičkim podacima ako prava odobrenja još ne postoje.
- Ožujak do svibanj 2027.: produkcijska AAI registracija i ISVU po fakultetu nakon formalizacije, ugovori potpisani prije pravih podataka, pilot ljetni semestar.

## Poslovi

### A. C16 pravno mišljenje i ugovorni paket

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| P01 | Upitnik za pravno mišljenje: voditelj i izvršitelj obrade, pravna osnova, AAI atributi bez OIB-a, evidencija i Replay, rokovi čuvanja, prava studenta, ugovor i DPA, podizvršitelji i regije, AI razine, provjera podudarnosti i korpus, autorska prava, odgovornost za znak za razgovor, incident | S09, Daniel odobrava slanje | 2.1.2027. | Upitnik poslan odobrenim primateljima, svako pitanje iz C16 plana ima svoj red | Općenit upit donese općenito mišljenje koje fakultet ne prihvaća |
| P02 | Ponude odvjetničkog ureda za TMT i GDPR i neovisnog DPO savjetnika, fiksna cijena, rok, opseg, isključenja | S09, S01 | 7.1.2027. | Najmanje dvije usporedive ponude istog opsega na jednom ekranu za Daniela | Jeftina ponuda bez DPIA i DPA dijela, posao se plaća dvaput |
| P03 | Danielov izbor izvođača i narudžba C16, potpis tek nakon provjere redoslijeda HZZ i d.o.o. ako plaća tvrtka | Daniel, S01 priprema | 15.1.2027. | Zapisana odluka, narudžba ili svjesna odgoda s razlogom i novim rokom | Potpis prije HZZ prijave ugrozi potporu |
| P04 | Pisano pravno mišljenje na sva pitanja iz P01, s jasnim što smije stajati u ponudi fakultetu, a što ne smije | Odvjetnik, S09 prati | 13.2.2027. | Mišljenje zaprimljeno, svako pitanje ima odgovor ili izričito otvoreno s razlogom | Mišljenje stigne nakon ponude fakultetu, ponuda se povlači |
| P05 | Klasifikacija prema EU Aktu o UI-ju potvrđena za konačan popis funkcija, uključujući Lektu, AI pomoćnika, tihi znak i provjeru podudarnosti | Odvjetnik, S09 | 13.2.2027. | Pisana potvrda ili ispravak nacrta klasifikacije, granice iz točke 5 nacrta unesene u pravila razvoja | Funkcija prijeđe u Prilog III točku 3 bez nove procjene, puni visokorizični režim |
| P06 | Obveze transparentnosti članka 50 po funkciji: označavanje UI prijedloga, student prihvaća ili odbija, prihvaćanje u evidenciji | S07, S09 | 20.2.2027. | Svaka UI funkcija ima oznaku u sučelju na stagingu, test prolazi | Neoznačen UI tekst, povreda članka 50 od 2.8.2026. |
| P07 | Nacrt ugovora s fakultetom: predmet, opseg pilota, cijena i što nije uključeno, stanje AAI i ISVU točno kako jest, ljudski nadzor, izlazak ustanove i povrat podataka | Odvjetnik, Daniel | 27.2.2027. | Nacrt spreman za pregled, bez tvrdnje o odobrenoj integraciji | Ugovor obeća integraciju koja ne postoji |
| P08 | DPA prema članku 28 GDPR-a: upute fakulteta, povjerljivost, sigurnosne mjere, podizvršitelji, pomoć kod prava studenta, brisanje ili povrat na kraju, revizija | Odvjetnik, S09 | 27.2.2027. | DPA nacrt usklađen s DPIA i popisom podizvršitelja, ista imena i rokovi svugdje | DPA i stvarni sustav se razilaze, fakultet odbije potpis |
| P09 | Autorska prava i korpus: student zadržava prava na rad, indeksiranje samo uz pravnu osnovu, ugovor s ustanovom ili privolu, bez treniranja na studentskim tekstovima | Odvjetnik, S09 | 27.2.2027. | Klauzule u ugovoru i DPA, pravilo uneseno u plan provjere podudarnosti | Indeksiranje bez prava, tužba i gubitak povjerenja |
| P10 | Paket dokumentacije za fakultet po popisu iz dokumentacija-za-fakultet: opis i namjena, klasifikacija, upute po ulogama, ograničenja bez sitnih slova, DPA nacrt, DPIA podloga, podizvršitelji, sigurnost i incidenti, cijena i opseg, stanje integracija | S09, S01 | 6.3.2027. | Svih deset dokumenata postoji, verzije i datumi usklađeni, Daniel odobrio slanje | Fakultet dobije nepotpun paket i odgodi odluku za semestar |

### B. GDPR i DPIA, odluka D7

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| P11 | Registar obrade po točki 25.1 Master plana: svaka kategorija podatka ima svrhu, izvor, odgovornu osobu, ovlaštene korisnike, vidljivost, lokaciju, rok čuvanja, ispravak, brisanje, izvoz i ograničenja tumačenja | S09, S05 | 20.1.2027. | Registar popunjen za tekst i verzije, komentare, evidenciju, zapisnike pristupa, tehničke zapisnike, podatke o kolegiju i identitetu | Podatak bez vlasnika i roka ostane zauvijek |
| P12 | Razdvajanje podataka po točki 25.2: privatne bilješke studenta i nastavnika, objavljeni komentari, predane verzije, procesni događaji, izjave, dnevnik pristupa, dijagnostika | S05, S09, S08 pregled | 27.1.2027. | Test ovlasti: privatna bilješka nevidljiva mentoru i drugom studentu, dijagnostika bez teksta rada | Curenje privatnih bilješki uništi povjerenje studenata |
| P13 | DPIA nacrt dovršen do razine za fakultet i DPO: svrha, kategorije, pravna osnova kao pitanje fakultetu, uloge, rokovi, prava, mjere, rizici i ublažavanje | DPO savjetnik, S09 | 31.1.2027. | DPIA nacrt bez praznih točaka iz popisa nedostajućeg u nacrtu od 13.12.2026. | DPIA krene prekasno, AZOP rok pojede pilot |
| P14 | Odluka o prethodnom savjetovanju s AZOP-om prema članku 36: ako preostali rizik ostane visok, savjetovanje se traži odmah | DPO savjetnik, Daniel | 6.2.2027. | Pisana odluka da i zašto, ili ne i zašto, s procjenom preostalog rizika | Visok rizik bez savjetovanja, nezakonita obrada |
| P15 | Ako AZOP treba: zahtjev poslan, rok 8 tjedana i produljenje 6 tjedana upisani u kalendar pilota | S09, Daniel odobrava | 13.2.2027. | Potvrda primitka AZOP-a, proba 22.2. ostaje na sintetičkim podacima dok odgovor ne stigne | Pilot s pravim podacima prije odgovora AZOP-a |
| P16 | Rokovi čuvanja odlučeni s fakultetom: rad i verzije, evidencija prema žalbi i stegovnom roku, tehnički zapisnici prijedlog 90 dana, brisanje iz sigurnosnih kopija | Daniel, S09, fakultet | 20.2.2027. | Isti rokovi u ugovoru, obavijesti studentima i postavkama sustava, provjera znak po znak | Tri različita roka, povreda obećanja studentu |
| P17 | Automatsko brisanje i anonimizacija nakon roka, s testom brisanja i provjerom kopija | S05, S10 | 13.3.2027. | Sintetički rad obrisan nakon roka, kopija obrisana u ugovorenom roku, zapis o brisanju postoji | Brisanje na papiru, podaci i dalje u bazi i kopijama |
| P18 | Prava studenta provedena: pristup radu, verzijama i evidenciji, ispravak, brisanje i ograničenje u granicama obveza fakulteta, prigovor, žalba fakultetu i AZOP-u | S07, S09 | 13.3.2027. | Student na stagingu vidi svoj rad i evidenciju, zahtjev ide fakultetu kao voditelju, Ductura pomaže u ugovorenom roku | Student ne može vidjeti što se o njemu čuva |
| P19 | Obavijest studentima jednostavnim jezikom: što se bilježi, tko vidi evidenciju, koliko se čuva, kome se žale, evidencija nije dokaz sama po sebi | S09, S07 | 20.3.2027. | Obavijest prikazana prije pisanja i usklađena sa stvarnim ponašanjem sustava po točki 25.3 | Obavijest obeća manje bilježenja nego što sustav radi |
| P20 | Popis podizvršitelja i mjesta obrade: hosting, baza, e-pošta, UI pružatelj ako postoji, nadzor i zapisnici, svaka usluga s regijom i mehanizmom prijenosa | S09, S04 | 27.1.2027. | Popis zatvoren, svaka stavka EU ili EGP ili ima pravni mehanizam i odobrenje fakulteta | Skriveni podizvršitelj izvan EU otkrije se u nabavi |
| P21 | Zabrana treniranja na studentskim tekstovima i opcija rada bez vanjskog UI-ja, ugovorno i tehnički | S09, S07 | 20.2.2027. | Klauzula u DPA i postavka u sustavu, test da tekst ne odlazi van bez odobrenja | Tekst studenta završi u tuđem modelu |
| P22 | Postupak za osjetljive podatke koje student sam upiše u rad: pristup samo mentoru i nastavniku, uputa studentima, brisanje na zahtjev fakulteta | S09, S07 | 13.3.2027. | Postupak zapisan i testiran na sintetičkom radu s osjetljivim sadržajem | Posebne kategorije podataka bez postupka |

### C. AAI@EduHr

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| P23 | Odluka o nositelju resursa: put B Ductura d.o.o. partner federacije kao glavni, put A fakultet nositelj samo kao pilotni most uz izričito dopuštenje Srca i pisani pristanak fakulteta | Daniel, S09 priprema | 31.1.2027. | Zapisana odluka s uvjetima za put A | Fakultet postane administrativni vlasnik tuđeg proizvoda za 400 fakulteta |
| P24 | Pitanja za Srce pripremljena i odobrena prije slanja: uvjeti partner statusa, rok, naknada, dokumentacija, OIDC naspram SAML, jači stupanj autentikacije za administratore, točan atribut matične ustanove | S09, S04, Daniel odobrava | 6.2.2027. | Popis pitanja odobren, ništa poslano bez Danielova odobrenja, odgovori zapisani kad stignu | Pitanje poslano bez odobrenja ili odgovor protumačen kao dogovor |
| P25 | Minimalni skup atributa s obrazloženjem po atributu za Registar resursa: stabilan identifikator, matična ustanova, naziv ustanove, pripadnost, scoped pripadnost, ime i prezime, e-pošta | S04, S09 | 13.2.2027. | Tablica atribut, namjena, što bez njega, OIB i ostali nepotrebni izričito isključeni | Preširok zahtjev uspori odobrenje i poveća GDPR rizik |
| P26 | Odbacivanje OIB-a i nepotrebnih atributa u kodu, i ako ih pružatelj pošalje | S04, S09 pregled | 20.2.2027. | Test: sintetički identitet s OIB-om, OIB nije spremljen ni u zapisnicima | OIB u bazi bez osnove, najteži nalaz u provjeri |
| P27 | Veza računa prema fakultetu na lažnim i Lab računima: jedna tablica mapiranja ustanova na fakultet i profil, ništa hardkodirano, nepoznata ustanova dobiva opći profil i jasnu poruku | S04, S02 | 27.2.2027. | Medicina vidi medicinu, ekonomija ekonomiju, šumarstvo šumarstvo, na svim širinama, nepoznata ustanova nikad tuđi fakultet | Student dobije tuđi fakultet, predloške i pravila |
| P28 | Rubni slučajevi identiteta: dva fakulteta, student na jednom i zaposlenik na drugom, završen studij uz neocijenjen rad, promjena e-pošte, dijakritike, povratak u drugoj kartici, dvostruki klik | S04, S10 | 6.3.2027. | Svaki slučaj testiran, rad ostaje vezan uz kolegij i fakultet tog kolegija | Pogrešno povezivanje računa, RSK-04 iz Master plana |
| P29 | AAI Lab registracija i testiranje s pravim Lab računima, potvrda točnog naziva atributa matične ustanove u OIDC isporuci | S04 | 20.3.2027. | Lab prijava radi, atribut potvrđen zapisom, ne nagađanjem | Produkcija se gradi na krivom atributu |
| P30 | Produkcijska registracija resursa nakon formalizacije: račun u Registru resursa, autorizacija administratora, OIDC modul, confidential client, redirect URI, opsezi s obrazloženjem | S04, Daniel | Nakon d.o.o. i statusa, prije pilota | Resurs u produkcijskom statusu, prijava pravim AAI računom na produkciji, odjava radi | Registracija odbijena ili kasni, pilot bez prave prijave |
| P31 | Sesije i odjava: sigurna odjava, drugi korisnik na istom uređaju, povratak prvog, kompromitiran AAI identitet odbijen uz uputu o promjeni lozinke | S04, S10 | 20.3.2027. | Scenarij A10 iz Master plana prolazi na aktualnom stogu | Tuđi rad vidljiv sljedećem korisniku |
| P32 | Dvostruka verifikacija administratora i dodatna potvrda nastavnika za izvoz evidencije, promjenu ocjene i brisanje | S04, S09 | 27.3.2027. | Svaka osjetljiva radnja traži potvrdu i ostavlja trag u dnevniku pristupa | Izvoz evidencije bez traga |

### D. ISVU

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| P33 | Odluka o ISVU putu: vjerodajnica po učilištu kao pilotni most, višeinstitucijski status kao cilj, samo čitanje za pilot | Daniel, S04 priprema | 13.2.2027. | Zapisana odluka, pisanje ocjena izričito zadnje i samo uz dozvolu fakulteta | Pisanje u ISVU bez dozvole, službena ocjena u krivom sustavu |
| P34 | Popis ISVU resursa koji trebaju pilotu, samo čitanje: student, studij, kolegij, upis, mentor, svaki s namjenom i pravnom osnovom | S04, S09 | 20.2.2027. | Tablica resurs, namjena, kategorija podatka, ovlast pregleda | Preširoke ovlasti, fakultet odbije kreirati pristup |
| P35 | ISVU probni sustav: pristupni podaci za probu, spajanje studenta po AAI identifikatoru, ručna provjera s fakultetom kad spajanje ne radi, bez skupljanja OIB-a | S04, S05 | 20.3.2027. | Probni podaci čitani, spajanje testirano, nespojeni slučaj ima postupak | Duplikati studenata ili spajanje krive osobe |
| P36 | Granice ISVU sinkronizacije: što se osvježava, kada, što se događa pri promjeni studija i akademske godine, povijesne predaje ostaju | S04, S05 | 27.3.2027. | Test prijelaza akademske godine na probnim podacima, predaja netaknuta | Sinkronizacija prepiše predaju ili ovlasti |
| P37 | Vjerodajnice po fakultetu za pilot: fakultet sam kreira pristup u ISVU Admin Koordinatoru, ovlasti po kategoriji i metodi, tajne izvan repozitorija | Fakultet, S04, Daniel | Prije pilota, nakon ugovora | Pristup radi samo na podacima tog fakulteta, test izolacije prolazi | Vjerodajnica jednog fakulteta otvara podatke drugog |
| P38 | Višeinstitucijski status: dokumentacija i suglasnosti, povijesno najmanje tri visoka učilišta, svako učilište posebno daje dozvolu | S09, Daniel | Nakon pilota | Evidencija u Centru potpore ISVU i dozvole učilišta zapisane | Skaliranje na 400 fakulteta zapne na administrativnom putu |
| P39 | Službena ocjena ostaje u Merlinu i ISVU dok integracija pisanja nije odobrena i dokazana, rubrika u Ducturi to jasno kaže | S07 | 20.2.2027. | Tekst u sučelju i uputama, bez tvrdnje o upisu ocjene | Student i nastavnik misle da je ocjena službeno upisana |

### E. Sigurnost i pen test, drugi dio C16

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| P40 | Upitnici za pen test najmanje trima izvođačima, isti opseg: web, API, uloge student nastavnik mentor admin, izolacija ustanova, AAI prijava, predaja i izvoz evidencije, Replay, pohrana i backup povrat, OWASP, retest uključen | S09, Daniel odobrava slanje | 2.1.2027. | Upitnici poslani, opseg isti za sve, sintetički podaci navedeni | Ponude različitog opsega, usporedba bez smisla |
| P41 | Usporedba ponuda: ručna potvrda nalaza, izvještaj za fakultet, retest, rok, cijena prema okviru 4.500 do 8.000 EUR bez PDV-a za provjeru ponudama | S09, S01 | 7.1.2027. | Tablica ponuda istog opsega za Danielovu odluku | Sken prodan kao puni test, lažna sigurnost |
| P42 | Matrica ovlasti i izolacija ustanova dokazana testovima prije pen testa, scenarij A09 iz Master plana | S04, S09, S10 | 13.2.2027. | Studenti, nastavnici, mentori, administratori i više ustanova testirani, promjena i ukidanje ovlasti radi | Pen test pronađe osnovnu rupu, rok i novac potrošeni |
| P43 | Šifriranje u prijenosu i mirovanju, upravljanje tajnama i ključevima, dokumentiran pristup produkciji, opoziv pristupa | S04, S09 | 20.2.2027. | Provjera u stvarnom sustavu zapisana, ništa obećano fakultetu prije provjere | Mjera na papiru, ne u sustavu |
| P44 | Sigurnosne kopije i provjera obnove, uključujući povrat predanog rada i evidencije | S05, S10 | 20.2.2027. | Obnova iz kopije izvedena i izmjerena, zapis s vremenom i verzijom | Kopija postoji, obnova nikad nije radila |
| P45 | Pen test na zamrznutoj verziji, sintetički podaci, prije pravih podataka | Vanjski izvođač, S09 prati | Veljača 2027. | Izvještaj s nalazima po težini, verzija testa zapisana | Test na verziji koja se mijenja, nalazi ne vrijede |
| P46 | Popravci blokirajućih nalaza i retest, zatvaranje po točki 25.4 Master plana | S04, S09, S08 pregled | Prije pravih podataka | Retest potvrđuje zatvaranje, otvoreni nalazi imaju vlasnika i rok | Pravi podaci uđu s otvorenom blokirajućom rupom |
| P47 | Dnevnik pristupa evidenciji: tko je vidio čiji rad i evidenciju, student vidi pristupe svom radu | S09, S12 | 27.2.2027. | Pristup nastavnika i administratora vidljiv studentu, izvoz u dnevniku | Neovlašten pristup bez traga |

### F. Incident, C23 zamjenik i operativna spremnost

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| P48 | Plan odgovora na incident: kanal prijave fakulteta, rok odgovora, osoba za kontakt, obavijest fakultetu bez odgode, točan rok u ugovoru | S09, odvjetnik | 20.2.2027. | Plan zapisan i usklađen s ugovorom i DPA, rokovi isti svugdje | Incident bez kanala i roka, fakultet sazna zadnji |
| P49 | Imenovanje operativnog zamjenika C23: kontakt za hitne slučajeve, pristup statusu i uputama, break-glass uz dvostruku verifikaciju i zapis, ovlast zaustaviti pilot i obavijestiti fakultet, bez samostalnog mijenjanja produkcije, tajni i podataka | Daniel, S01 priprema | 15.1.2027. | Imenovana osoba, ugovor o povjerljivosti potpisan ili svjesna odgoda s razlogom | Daniel nedostupan, pilot bez ikoga tko smije reagirati, RSK-20 |
| P50 | Probna vježba oporavka i incidenta sa zamjenikom prije probe na fakultetu | S09, S05, zamjenik | 20.2.2027. | Vježba izvedena, vrijeme reakcije i nedostaci zapisani, popravci dodijeljeni | Zamjenik postoji na papiru, u incidentu ne zna postupak |
| P51 | Izlazak ustanove: izvoz svih radova, evidencije i zapisnika fakultetu u čitljivom obliku, brisanje nakon potvrde primitka | S05, S09 | 27.3.2027. | Sintetička ustanova izvezena i obrisana, fakultet može otvoriti izvoz bez Ducture | Fakultet zaključan u sustavu, nabava odbije |
| P52 | Obuka nastavnika i mentora: evidencija nije dokaz sama po sebi, razgovor sa studentom, žalbeni postupak, AI razine kolegija | S07, fakultet | Prije pilota | Materijal obuke i zapis tko je prošao obuku na pilotnom kolegiju | Nastavnik koristi znak kao presudu |

### G. Formalizacija koja otključava pravno

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| P53 | Redoslijed HZZ i d.o.o. provjeren prije svake narudžbe, potpisa i računa: prijava na potporu prije osnivanja, osnivanje prije invoicinga fakultetu, bez povratnog datiranja | Daniel, S01 prati | Prije P03 i P07 | Zapisana provjera redoslijeda uz svaku narudžbu i ugovor | Osnivanje prerano košta potporu do 15.000 EUR |
| P54 | Odluke za osnivanje d.o.o.: naziv, sjedište i najam, djelatnosti, temeljni kapital, direktor i zastupanje, banka, knjigovodstvo, PDV | Daniel | Nakon HZZ prijave | Odluke zapisane, osnivanje kroz START ili e-Notara, upis i OIB društva | Bez pravne osobe nema AAI partner statusa ni ugovora |
| P55 | eRačun od 1.1.2027. riješen pri osnivanju: tko izdaje, kojim alatom, vjerodajnica najmanje značajne razine za MIKROeRAČUN, provjera s knjigovođom | Daniel, knjigovodstvo | Prije prvog računa | Prvi račun fakultetu izdan kao eRačun i fiskaliziran | PDF račun koji od 2027. nije dovoljan |

## Vrata za prave podatke

Pravi studentski podaci ulaze tek kad su sva vrata zatvorena. Jedna otvorena stavka znači sintetički podaci.

1. Pravno mišljenje zaprimljeno, P04, i klasifikacija potvrđena, P05.
2. DPIA dovršena s fakultetom i DPO-om, P13, odluka o AZOP-u donesena, P14, i ako treba, odgovor AZOP-a stigao, P15.
3. Pravna osnova fakulteta pisana, rokovi čuvanja isti na tri mjesta, P16.
4. Ugovor i DPA potpisani, P07 i P08, popis podizvršitelja zatvoren, P20.
5. Pen test prošao, blokirajući nalazi zatvoreni i retestiran, P45 i P46.
6. Obnova iz sigurnosne kopije dokazana, P44, incidentni plan i zamjenik vježbani, P48 do P50.
7. AAI produkcijska prijava radi ili fakultet pisano prihvaća pilotni most, P30, ISVU pristup po fakultetu odobren ili pilot svjesno bez ISVU-a, P37.
8. Danielovo izričito odobrenje za prave podatke, po točki 25.5 Master plana.

## Najveći rizici

1. AZOP savjetovanje od 8 do 14 tjedana pojede pilot ako DPIA krene kasno, P13 do P15.
2. Bez d.o.o. nema AAI partner statusa, a potpis prije HZZ prijave ugrozi potporu, P23, P30, P53.
3. OIB ili preširoki atributi u bazi bez osnove, P25 i P26.
4. Pogrešno povezivanje računa i fakulteta, student u tuđem profilu, P27 i P28, RSK-04.
5. Evidencija upotrijebljena kao jedini dokaz protiv studenta, P19 i P52.
6. Pen test na nezamrznutoj verziji ili sken prodan kao puni test, P41 i P45.
7. Tvrdnja u ponudi da je AAI ili ISVU gotov, P07 i P10.
8. Daniel bez zamjenika u incidentu, P49, RSK-20.

## Danielove odluke

Izvođači C16 i pen testa do 15.1.2027., P03 i P41. Operativni zamjenik do 15.1.2027., P49. Nositelj AAI resursa, put B glavni, P23. ISVU put i granica samo čitanje, P33. Rokovi čuvanja s fakultetom, P16. Oblik izvoza evidencije i izlaska ustanove, P47 i P51. Odobrenje za prave podatke tek na vratima iznad.

## Izlaz 22.2.2027.

Jedan zapis: C16 i C23 stanje, DPIA i AZOP stanje, D7 odluka, pen test nalazi i retest, AAI i ISVU stanje točno kako jest, popis otvorenih vrata za prave podatke s vlasnikom i rokom, odluka o probi na fakultetu i na kojim podacima. Bez jednog ukupnog postotka dovršenosti.
