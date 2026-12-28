# Ductura Copilot, Faza 5: konfiguracija ustanove na poslužitelju

Datum: 2026-12-28
Status: detaljan plan, nije odobrenje za implementaciju
Izvorni zadatak: Institution_front_web_chrome#3688
Poslužitelj: ductura/Institution_server
Klijent: ductura/Institution_front_web_chrome, uz provjeru uskih zaslona i Institution_web_mobile ako je to zaseban klijent, za provjeru

## 1. Cilj Faze 5

Omogućiti ustanovi i nastavniku da za kolegij ili zadatak odrede kako Ductura Copilot radi studentu, bez slanja teksta rada na poslužitelj radi analize i bez prikaza studentskih smjernica nastavniku.

Faza 5 dodaje samo tri stvari:

1. Verzionirane i potpisane pakete pravila koje klijent dohvaća s poslužitelja, provjerava i sprema za rad bez mreže.
2. Konfiguraciju na razini ustanove, kolegija ili zadatka: zadano znanstveno područje ili polje, dopuštene metodologije i isključivanje pojedinog pravila prema Pravilu 12 iz PRODUCT.md par. 5.
3. Opcionalno zbirno bilježenje prihvaćenih i odbijenih ruleId vrijednosti, bez teksta rada, bez naslova, bez sidra i bez osobe, po obrascu RAZ-9 i tek nakon pravne provjere.

Faza 5 ne dodaje nastavnički prikaz smjernica, ne ulazi u ocjenu, rubriku, sažetak nastanka rada ni evidenciju predaje. Svako proširenje prema nastavničkom prikazu traži novu provjeru PRODUCT.md par. 5 Pravilo 5, DPIA i posebnu odluku Daniela.

## 2. Ulaz i izlaz

### 2.1 Ulaz iz Faza 1 do 4

Faza 5 smije početi tek kad postoje i rade:

- Faza 1: tipovi, JSON Schema paketa, taksonomija NN 3/2024, mapa ustanova i područja, popis zabranjenih pojmova.
- Faza 2: čista deterministička jezgra bez mreže, isti ulaz i ista verzija paketa daju isti izlaz.
- Faza 3: ugrađeni paketi general, krovna područja i pilot polja, svaki sa semver oznakom, SHA-256 otiskom, whyHr tekstom i testnim primjerima.
- Faza 4: integracija u studentski editor, Web Worker, ručni odabir područja, lokalno prigušivanje pravila, prikaz ruleId, verzije paketa i dijela hasha, rad na desktopu i mobitelu.
- Postojeći obrazac dohvaćanja pravila oblikovanja, student.assignment-format-rules.get, kao uzor za ovlasti, oblik odgovora, pogreške i testove. Točna putanja tog ugovora na poslužitelju i klijentu je za provjeru prije prvog PR-a.

### 2.2 Ulaz u Fazu 5

- Ugrađeni paket pravila iz Faze 3, kao siguran pad kad poslužitelj nije dostupan.
- Identitet prijavljenog studenta, nastavnika i administratora ustanove iz postojećeg sustava ovlasti. Novi sustav prijave se ne gradi.
- Pripadnost zadatka kolegiju i ustanovi iz postojećih podataka. Točni nazivi tablica, ruta i identifikatora su za provjeru.
- Konfiguracija koju unosi ovlaštena osoba: područje ili polje, dopuštene metodologije, isključena pravila, razdoblje valjanosti ako se odluči da treba.
- Ključ za potpisivanje paketa i javni ključ za provjeru na klijentu. Vrsta ključa, mjesto čuvanja i rotacija su odluka Daniela i sigurnosna provjera, ne izbor izvođača u hodu.

### 2.3 Izlaz Faze 5

- Poslužiteljski ugovor za dohvat paketa i konfiguracije, s verzijom ugovora, semver oznakom paketa, SHA-256 otiskom, potpisom, vremenom izdavanja i rokom valjanosti.
- Poslužiteljski ugovor za upis i izmjenu konfiguracije, s provjerom ovlasti i revizijskim zapisom tko je što promijenio i kada.
- Klijent koji paket provjerava prije upotrebe, sprema zadnju ispravnu verziju lokalno, radi bez mreže i pada na ugrađeni paket kad provjera ne prođe.
- Sučelje za administratora ustanove i nastavnika, odvojeno od studentskog editora.
- Opcionalni zbirni brojači ruleId vrijednosti, samo ako pravna provjera i DPIA to dopuste.
- Testovi, dokumentacija ugovora, upute za rotaciju ključa, povlačenje paketa i povrat na prethodnu verziju.

### 2.4 Što nije izlaz

- Nema analize teksta rada na poslužitelju.
- Nema AI, LLM, ML ni vanjskog AI API poziva.
- Nema nastavničkog uvida u to koje je smjernice student vidio, prihvatio ili prigušio, osim mogućih zbirnih brojača bez osobe iz točke 2.1 stavke 3 ovog plana.
- Nema izmjene ocjene, rubrike, predaje ni evidencije nastanka rada.
- Nema slobodnog pisanja pravila u sučelju u prvom krugu. Ustanova bira među objavljenim paketima i isključuje pravila. Vlastita pravila ustanove su zasebna kasnija odluka.

## 3. Ovisnosti i redoslijed prema drugim fazama

1. Faza 1 mora zaključati oblik paketa. Ako se oblik mijenja u Fazi 5, mijenja se verzija ugovora i svi paketi prolaze ponovnu validaciju.
2. Faza 2 mora primati paket i konfiguraciju kao ulaz, bez čitanja mreže i bez čitanja lokalne pohrane. Faza 5 samo dostavlja paket do jezgre.
3. Faza 3 mora dati ugrađeni paket koji je potpisan istim postupkom ili jasno označen kao ugrađen, s poznatim hashom.
4. Faza 4 mora znati prikazati izvor konfiguracije studentu, na primjer: područje je zadano za ovaj zadatak, ili područje je odabrano ručno. Student mora vidjeti razliku.
5. Prije upisa konfiguracije u bazu treba provjeriti postojeći model ustanove, kolegija, zadatka, uloga i revizijskog zapisa. Nepoznato je za provjeru.
6. Prije zbirnog bilježenja treba pravna provjera, DPIA, odluka o roku čuvanja i najmanjem broju događaja za prikaz.
7. Migracije baze, produkcijski deploy, tajne i ključevi su owner odobrenja Daniela. Plan ih ne odobrava.

## 4. Načela koja vrijede za svaki zadatak

- Determinističnost: isti dokument, ista konfiguracija i ista verzija paketa daju isti izlaz, online i offline.
- Najmanja ovlast: svaka ruta provjerava ustanovu, kolegij i zadatak iz prijave, ne iz podatka koji klijent pošalje bez provjere.
- Odvajanje ustanova: konfiguracija jedne ustanove nikad ne smije biti vidljiva drugoj, ni u odgovoru, ni u pogrešci, ni u zbirnim brojačima.
- Siguran pad: neispravan, istekao, povučen ili nepotpisan paket se ne koristi. Klijent ostaje na zadnjoj ispravnoj verziji ili na ugrađenom paketu i studentu ne prikazuje tehničku pogrešku kao alarm.
- Bez tihog nadjačavanja studenta: ako ustanova zada područje, student to vidi. Ako student smije promijeniti područje, promjena je lokalna i vidljiva samo njemu.
- Isključeno pravilo ustanove ne može se vratiti lokalnim prigušivanjem ni ručnim odabirom. Lokalno prigušivanje i dalje vrijedi za pravila koja ustanova nije isključila.
- Svaka promjena konfiguracije ima autora, vrijeme, prethodnu i novu vrijednost u revizijskom zapisu, bez teksta studentskih radova.
- Svi tekstovi u sučelju prolaze provjeru zabranjenih pojmova iz PRODUCT.md par. 5.

## 5. Predložene putanje

Putanje su prijedlog po uzoru na postojeću strukturu. Svaka putanja označena za provjeru mora se potvrditi u kodu prije pisanja.

### 5.1 Poslužitelj, Institution_server

- server/domain/copilot/ , nova mapa domene, za provjeru slaže li se s postojećim rasporedom domena.
- server/domain/copilot/pack.ts , oblik paketa, kanonični JSON, hash i provjera sheme, za provjeru.
- server/domain/copilot/signing.ts , potpisivanje i provjera potpisa, za provjeru.
- server/domain/copilot/config.ts , pravila nasljeđivanja ustanova, kolegij, zadatak, za provjeru.
- server/domain/copilot/permissions.ts , tko smije čitati i mijenjati, za provjeru postoji li zajednički modul ovlasti koji treba koristiti umjesto novog.
- server/http/copilot/ , rute za dohvat i upis, za provjeru po uzoru na student.assignment-format-rules.get.
- server/domain/lekta/paketi/ , postojeći Lekta paketi kao uzor verzioniranja, ne kao mjesto za Copilot pakete bez posebne odluke.
- Migracije baze: putanja za provjeru, samo uz owner odobrenje Daniela.
- Testovi uz svaki modul i ugovorni testovi ruta, putanje za provjeru.

### 5.2 Klijent, Institution_front_web_chrome

- packages/app/src/host/editor/copilot/ , mapa iz Faze 4.
- packages/app/src/host/editor/copilot/from-editor.ts , adapter iz Faze 4, bez izmjene u Fazi 5 osim ako konfiguracija traži novi ulaz.
- packages/app/src/host/editor/copilot/use-copilot.ts , hook iz Faze 4, proširuje se izvorom paketa.
- packages/app/src/host/editor/copilot/copilot-store.ts , lokalna pohrana iz Faze 4, proširuje se spremljenim paketom i konfiguracijom.
- packages/app/src/host/editor/copilot/pack-client.ts , dohvat, provjera potpisa i hasha, odabir verzije, prijedlog nove datoteke.
- packages/app/src/host/editor/copilot/pack-cache.ts , lokalna pohrana zadnje ispravne verzije, prijedlog nove datoteke, može biti dio copilot-store.ts ako Faza 4 tako odluči.
- packages/app/src/host/editor/copilot/AreaPicker.tsx , ručni odabir iz Faze 4, proširuje se prikazom zadanog područja ustanove.
- Sučelje za nastavnika i administratora: putanja za provjeru, izvan studentskog editora, po uzoru na postojeće postavke kolegija i zadatka.
- Institution_web_mobile: za provjeru treba li ista provjera paketa i tamo ili mobitel koristi isti klijentski paket.

## 6. Zadaci redom

### COP-5.1 Provjera postojećeg stanja i zaključavanje ugovora

Što: popisati stvarne rute, tablice, uloge i testove za student.assignment-format-rules.get, ustanove, kolegije, zadatke i revizijski zapis. Zaključati oblik odgovora za paket i konfiguraciju.

Gdje: Institution_server, dokumentacija ugovora, putanja za provjeru. Klijent samo čita ugovor.

Kako korak po korak:
1. Naći postojeću rutu i njezin ugovor, ovlasti, pogreške i testove.
2. Naći model ustanove, kolegija, zadatka, nastavnika i administratora.
3. Naći kako se danas rade migracije, revizijski zapis i potpisivanje ili hash u Lekta paketima.
4. Napisati ugovor v1: polja paketa, polja konfiguracije, verzija ugovora, pogreške, pravila nasljeđivanja.
5. Označiti svako nepoznato kao za provjeru i zatvoriti ga prije koda.

Test: ugovor prolazi pregled, primjeri odgovora prolaze JSON Schema validaciju iz Faze 1, nema polja s tekstom rada, naslovom, sidrom ni osobom u zbirnom dijelu.

Gotovo kad: Daniel ili ovlašteni pregled potvrdi ugovor, a popis nepoznatih putanja je prazan.

### COP-5.2 Model podataka konfiguracije

Što: spremiti konfiguraciju na razini ustanove, kolegija i zadatka, s nasljeđivanjem i revizijom.

Gdje: Institution_server, domena copilot i migracije, putanje za provjeru.

Kako korak po korak:
1. Definirati zapis: ustanova, razina, identifikator kolegija ili zadatka ako razina to traži, područje ili polje, dopuštene metodologije, isključeni ruleId popis, verzija konfiguracije, autor, vrijeme.
2. Definirati nasljeđivanje: zadatak nadjačava kolegij, kolegij nadjačava ustanovu, ustanova nadjačava ugrađenu zadanu vrijednost.
3. Definirati spajanje isključenih pravila: isključenje na višoj razini ostaje, niža razina ga ne može poništiti bez posebne odluke Daniela.
4. Dodati ograničenja u bazi: pripadnost kolegija ustanovi, pripadnost zadatka kolegiju, jedinstven zapis po razini i cilju.
5. Dodati revizijski zapis svake promjene.
6. Pripremiti migraciju i povrat migracije, bez pokretanja na produkciji.

Test: unit testovi nasljeđivanja, testovi ograničenja, test da kolegij druge ustanove ne može dobiti tuđu konfiguraciju, test povrata migracije na testnoj bazi.

Gotovo kad: testovi prolaze, migracija je pregledana, a pokretanje migracije čeka owner odobrenje Daniela.

### COP-5.3 Objavljivanje paketa pravila

Što: postupak kojim objavljeni paket iz Faze 3 postaje poslužiteljski paket s verzijom, hashom i potpisom.

Gdje: Institution_server, server/domain/copilot/, i skripta objave, putanja za provjeru. Paketi se ne uređuju ručno na poslužitelju.

Kako korak po korak:
1. Uzeti paket koji je prošao validaciju Faze 1 i testove Faze 3.
2. Napraviti kanonični JSON: stalan redoslijed ključeva, bez suvišnih razmaka, UTF-8, jasna pravila za brojeve i popise.
3. Izračunati SHA-256 nad kanoničnim oblikom.
4. Potpisati hash i metapodatke: packId, semver, verzija ugovora, vrijeme izdavanja, rok valjanosti, prethodna verzija.
5. Spremti paket kao nepromjenjiv zapis. Ispravak je nova verzija, nikad izmjena objavljene verzije.
6. Dodati povlačenje paketa: označiti verziju povučenom, s razlogom i vremenom, bez brisanja revizije.
7. Dodati popis objavljenih verzija za administratora sustava, ne za studenta.

Test: isti paket uvijek daje isti hash, promjena jednog znaka mijenja hash, neispravan paket ne može se objaviti, objavljena verzija se ne može prepisati, povučena verzija se ne nudi klijentu.

Gotovo kad: objava radi na testnom okruženju, a produkcijski ključ i objava čekaju owner odobrenje Daniela.

### COP-5.4 Potpis, hash i ključevi

Što: odabrati i provesti potpisivanje tako da klijent može provjeriti paket bez tajne.

Gdje: Institution_server za potpisivanje, klijent za provjeru. Mjesto čuvanja privatnog ključa je za provjeru i owner odluka.

Kako korak po korak:
1. Odabrati algoritam potpisa koji radi na poslužitelju i u pregledniku bez teške ovisnosti. Kandidat je Ed25519, konačan izbor nakon provjere podrške i licence.
2. Privatni ključ držati izvan repozitorija, u tajnama okruženja ili namjenskoj pohrani, uz najmanji krug pristupa.
3. Javni ključ ugraditi u klijent s oznakom ključa, keyId, da rotacija bude moguća.
4. Potpisivati kanonični zapis koji sadrži packId, semver, hash paketa, verziju ugovora, vrijeme izdavanja i rok valjanosti.
5. Napisati postupak rotacije: novi ključ, razdoblje dvostruke provjere, uklanjanje starog ključa, što se događa s paketima potpisanim starim ključem.
6. Napisati postupak za sumnju na otkrivanje ključa: povlačenje paketa, novi ključ, prisilna nova verzija klijenta ako treba.
7. Zabraniti potpisivanje paketa koji nije prošao validaciju sheme i zabranjenih pojmova.

Test: ispravan potpis prolazi, izmijenjen paket pada, izmijenjen semver pada, nepoznat keyId pada, istekao paket pada, stari ključ radi samo u dogovorenom razdoblju rotacije.

Gotovo kad: sigurnosni pregled potvrdi algoritam, čuvanje ključa i rotaciju, a Daniel odobri produkcijski ključ.

### COP-5.5 Ruta za dohvat paketa i konfiguracije za studenta

Što: student za svoj zadatak dobiva važeću konfiguraciju i paket, slično student.assignment-format-rules.get.

Gdje: Institution_server, server/http/copilot/, putanja za provjeru. Klijent u pack-client.ts.

Kako korak po korak:
1. Ruta prima identifikator zadatka i trenutačnu verziju koju klijent ima, ako je ima.
2. Poslužitelj iz prijave provjerava da student smije vidjeti zadatak.
3. Poslužitelj slaže konfiguraciju nasljeđivanjem ustanova, kolegij, zadatak.
4. Poslužitelj bira objavljenu verziju paketa za područje ili polje i vraća paket, semver, hash, potpis, keyId, vrijeme izdavanja i rok valjanosti.
5. Ako klijent već ima istu verziju i hash, poslužitelj može vratiti kratak odgovor bez paketa. Oblik tog odgovora je dio ugovora iz COP-5.1.
6. Pogreške ne otkrivaju postojanje tuđeg zadatka ni tuđe ustanove.
7. Odgovor ne sadrži podatke o drugim studentima, nastavnicima ni radovima.

Test: ovlašten student dobiva paket, student druge ustanove ne dobiva ništa, nepostojeći i tuđi zadatak daju isti oblik pogreške, isključena pravila su u konfiguraciji, zadano područje je u konfiguraciji, dopuštene metodologije su u konfiguraciji.

Gotovo kad: ugovorni testovi prolaze i ruta radi na stagingu s izmišljenim podacima.

### COP-5.6 Klijentska provjera, pohrana i rad bez mreže

Što: klijent provjerava paket prije upotrebe, sprema zadnju ispravnu verziju i radi offline.

Gdje: klijent, packages/app/src/host/editor/copilot/pack-client.ts i copilot-store.ts.

Kako korak po korak:
1. Pri otvaranju zadatka klijent učitava spremljenu konfiguraciju i paket za taj zadatak, ako postoje i nisu istekli.
2. Klijent u pozadini traži noviju verziju, bez blokiranja tipkanja i bez čekanja mreže za prvi prikaz smjernica.
3. Novi paket prolazi redom: shema, hash, potpis, keyId, rok valjanosti, semver pravila, verzija ugovora.
4. Tek nakon svih provjera novi paket zamjenjuje stari, u jednom koraku, da pola zapisa ne ostane u pohrani.
5. Ako provjera padne, ostaje zadnja ispravna verzija. Ako ni nje nema, koristi se ugrađeni paket.
6. Zaštita od vraćanja na stariju verziju: klijent ne prihvaća niži semver od spremljenog, osim kad poslužitelj izričito povuče noviju i ponudi sigurnu zamjenu po postupku iz COP-5.3.
7. Pohrana je po zadatku i po ustanovi, s rokom valjanosti. Odjava i promjena korisnika brišu ili odvajaju spremljene pakete, za provjeru prema postojećem ponašanju editora.
8. Student u prikazu Zašto ovo vidim vidi packId, semver, prvih 8 znakova hasha i izvor konfiguracije.

Test: offline otvaranje radi sa spremljenim paketom, prvi posjet bez mreže radi s ugrađenim paketom, izmijenjen paket se odbacuje, istekao paket se odbacuje, niža verzija se odbacuje, prekid mreže usred dohvata ne ruši editor, tipkanje se ne blokira.

Gotovo kad: desktop i mobitel prolaze iste testove, a dugi rad ne usporava zbog provjere paketa.

### COP-5.7 Primjena konfiguracije u motoru i sučelju studenta

Što: zadano područje, dopuštene metodologije i isključena pravila stvarno mijenjaju smjernice, vidljivo i objašnjivo studentu.

Gdje: klijent, copilot mapa, AreaPicker.tsx, ChapterHelp.tsx i AssistCards.tsx iz Faze 4.

Kako korak po korak:
1. Motor prima konfiguraciju kao ulaz uz dokument, paket i lokalne postavke.
2. Zadano područje ustanove ima prednost pred automatskim prepoznavanjem, ali student vidi da je zadano i, ako pravila dopuštaju, može ga promijeniti lokalno.
3. Odluka o tome smije li student nadjačati zadano područje je za Daniela, vidi odluke na kraju. Plan mora raditi za oba ishoda bez promjene ugovora.
4. Dopuštene metodologije sužavaju izbor u sučelju i metodološke kontrolne liste. Metodologija izvan popisa se ne nudi.
5. Isključena pravila uklanjaju se prije rangiranja, pa ne troše mjesto među najviše 3 kartice.
6. Lokalno prigušena pravila i dalje rade povrh konfiguracije ustanove.
7. Kad se konfiguracija promijeni dok student piše, smjernice se osvježavaju tiho, bez gubitka teksta, fokusa i mjesta u dokumentu.

Test: zadano područje mijenja kartice, isključeno pravilo se ne prikazuje ni pod Prikaži sve, nedopuštena metodologija se ne nudi, lokalno prigušivanje i dalje radi, promjena konfiguracije ne pomiče fokus.

Gotovo kad: student može objasniti zašto vidi karticu i tko je zadao područje, iz samog sučelja.

### COP-5.8 Rute za upis konfiguracije

Što: administrator ustanove i nastavnik mijenjaju konfiguraciju samo u svom opsegu.

Gdje: Institution_server, server/http/copilot/, putanja za provjeru.

Kako korak po korak:
1. Ruta za čitanje konfiguracije ustanove, kolegija i zadatka za ovlaštene uloge.
2. Ruta za upis i izmjenu, s provjerom uloge i pripadnosti na poslužitelju.
3. Validacija ulaza: područje i polje iz taksonomije, metodologije iz popisa, ruleId mora postojati u objavljenom paketu.
4. Zaštita od istodobne izmjene: verzija konfiguracije u zahtjevu, odbijanje zastarjele izmjene s jasnom porukom.
5. Revizijski zapis svake izmjene i brisanja, s prethodnom i novom vrijednosti.
6. Brisanje konfiguracije vraća nasljeđivanje s više razine, ne briše reviziju.
7. Ograničenje učestalosti i veličine zahtjeva po uzoru na postojeće rute, za provjeru.

Test: nastavnik mijenja svoj kolegij, ne može mijenjati tuđi, administrator ustanove mijenja ustanovu, ne može mijenjati drugu ustanovu, student ne može pisati, nepoznat ruleId se odbija, zastarjela verzija se odbija.

Gotovo kad: testovi ovlasti prolaze za svaku ulogu i svaku razinu, uključujući pokušaj pristupa tuđoj ustanovi.

### COP-5.9 Sučelje za administratora i nastavnika

Što: jednostavno sučelje za zadano područje, dopuštene metodologije i isključivanje pravila, bez uređivanja teksta pravila.

Gdje: klijent, izvan studentskog editora, putanja za provjeru po uzoru na postavke kolegija i zadatka.

Kako korak po korak:
1. Prikaz trenutačne važeće konfiguracije i odakle dolazi svaka vrijednost: ustanova, kolegij ili zadatak.
2. Odabir područja i polja iz taksonomije NN 3/2024, s pretragom.
3. Odabir dopuštenih metodologija iz popisa.
4. Popis pravila aktivnog paketa s naslovom, ruleId i objašnjenjem, i prekidač za isključivanje pojedinog pravila.
5. Pregled učinka prije spremanja: što će student vidjeti drukčije, bez studentskih podataka.
6. Potvrda spremanja s porukom tko će promjenu vidjeti i od kada.
7. Prikaz povijesti promjena iz revizijskog zapisa, samo ovlaštenima.
8. Mobilni prikaz i pristupačnost: tipkovnica, čitač zaslona, fokus nakon zatvaranja, dovoljno velike dodirne mete.

Test: nastavnik mijenja kolegij i vidi učinak, administrator mijenja ustanovu, tuđa konfiguracija se ne prikazuje, spremanje zastarjele verzije daje jasnu poruku, sučelje radi na 390 px i 1440 px.

Gotovo kad: nastavnik bez uputa može isključiti jedno pravilo i vratiti ga, a student nakon osvježavanja vidi promjenu.

### COP-5.10 Opcionalno zbirno bilježenje ruleId, RAZ-9

Što: brojači prihvaćenih i odbijenih smjernica po ruleId, bez osobe i bez rada. Ovo je zaseban dio i smije se izostaviti bez utjecaja na ostatak Faze 5.

Gdje: klijent šalje zbirni događaj, poslužitelj sprema samo zbrojeve. Putanje za provjeru.

Kako korak po korak:
1. Pravna provjera i DPIA prije ikakvog koda koji šalje događaje.
2. Definirati događaj: ruleId, packId, semver, vrsta radnje prihvaćeno ili odbijeno ili prigušeno, dan bez točnog vremena. Bez teksta rada, bez naslova, bez sidra, bez identifikatora studenta, bez identifikatora rada, bez IP adrese u zapisu brojača.
3. Odlučiti razinu zbrajanja: cijeli sustav, ustanova ili kolegij. Što je razina uža, to je veći rizik prepoznavanja osobe. Zadana preporuka je cijeli sustav ili ustanova, uz najmanji broj događaja za prikaz.
4. Klijent šalje događaje zbirno i odgođeno, bez blokiranja pisanja, i samo ako je bilježenje uključeno odlukom.
5. Poslužitelj odbacuje svaki događaj s neočekivanim poljem.
6. Prikaz brojača samo ovlaštenima, samo iznad praga najmanjeg broja, bez izvoza sirovih događaja jer sirovi događaji ne postoje.
7. Rok čuvanja i brisanje zbrojeva po isteku, uz zapis o brisanju.
8. Studentu vidljiva obavijest što se bilježi, jednostavnim jezikom, ako pravna provjera to traži.

Test: događaj s tekstom rada se odbacuje, događaj s identifikatorom osobe se odbacuje, prikaz ispod praga je prazan, brojači ne mogu se povezati s jednim studentom u testnom skupu, isključivanje bilježenja zaustavlja slanje.

Gotovo kad: pravna provjera i DPIA su pisano odobreni, testovi privatnosti prolaze i Daniel odobri uključivanje. Bez toga zadatak ostaje neizgrađen.

### COP-5.11 Sigurnost, zloupotreba i otpornost

Što: provjeriti cijeli tok kao napadač i kao pokvaren klijent.

Gdje: poslužitelj i klijent, testovi i sigurnosni pregled.

Kako korak po korak:
1. Pokušaj dohvatiti paket i konfiguraciju tuđe ustanove promjenom identifikatora.
2. Pokušaj upisati konfiguraciju tuđem kolegiju i zadatku.
3. Pokušaj podmetnuti paket s izmijenjenim pravilom, hashom, potpisom, semver oznakom i rokom.
4. Pokušaj vratiti klijent na stariju verziju paketa s poznatom pogreškom.
5. Pokušaj poslati prevelik paket, previše isključenih pravila i nepoznate ruleId vrijednosti.
6. Provjera da paket i dalje nema eval, dinamički kod ni vanjske poveznice koje klijent sam otvara.
7. Provjera zapisnika poslužitelja: nema teksta rada, nema naslova, nema sidra, nema tajni.
8. Provjera ponašanja kad poslužitelj vraća pogrešku, spor odgovor ili prazan odgovor.

Test: svaki pokušaj pada sigurno, student i dalje može pisati, smjernice ostaju na zadnjoj ispravnoj verziji ili ugrađenom paketu.

Gotovo kad: sigurnosni pregled nema otvorenih nalaza visoke važnosti, a ostali nalazi imaju vlasnika i rok.

### COP-5.12 Dokumentacija, staging provjera i priprema za pilot

Što: upute za ustanovu, nastavnika, studenta i održavanje, te provjera na stagingu s izmišljenim podacima.

Gdje: dokumentacija u repozitorijima, putanje za provjeru, i staging okruženje.

Kako korak po korak:
1. Uputa za administratora ustanove: zadano područje, metodologije, isključivanje pravila, povijest promjena.
2. Uputa za nastavnika: razlika kolegij i zadatak, učinak na studenta, što nastavnik ne vidi.
3. Obavijest za studenta u sučelju: tko je zadao područje, što se sprema lokalno, što se šalje poslužitelju.
4. Uputa za održavanje: objava paketa, rotacija ključa, povlačenje paketa, povrat na prethodnu verziju, rješavanje pogreške provjere.
5. Staging scenarij s dvije izmišljene ustanove, dva kolegija i studentima svake ustanove.
6. Provjera offline rada, promjene konfiguracije, isključenog pravila i pada poslužitelja na stagingu.
7. Mjerenje učinka: vrijeme dohvata, veličina paketa, vrijeme provjere potpisa, utjecaj na tipkanje.

Test: scenarij prolazi od početka do kraja na desktopu i mobitelu, bez pravih studentskih podataka.

Gotovo kad: dokumentacija je pregledana, staging scenarij prolazi i popis preostalih odluka za produkciju je jasan Danielu.

## 7. Sigurnost potpisa i hasha, sažetak

- Hash: SHA-256 nad kanoničnim JSON oblikom paketa. Kanonični oblik mora biti isti na poslužitelju i klijentu, s testnim vektorima u oba repozitorija.
- Potpis: nad zapisom koji veže packId, semver, hash, verziju ugovora, keyId, vrijeme izdavanja i rok valjanosti. Potpisivanje samo hasha bez metapodataka nije dovoljno jer bi se semver i rok mogli mijenjati.
- Semver: glavna verzija za nekompatibilan oblik paketa, sporedna za nova pravila, zakrpa za ispravak teksta ili praga. Klijent odbija glavnu verziju koju ne razumije.
- Rok valjanosti: paket ima rok, nakon roka klijent traži novi, a offline radi s ugrađenim paketom ako spremljeni istekne. Duljina roka je odluka Daniela.
- Povlačenje: povučena verzija se više ne nudi, a klijent koji je ima prelazi na zamjenu ili ugrađeni paket po dogovorenom postupku.
- Ključevi: privatni izvan repozitorija, javni u klijentu s keyId oznakom, rotacija i postupak za otkrivanje ključa napisani prije produkcije.
- Deklarativnost: paket je podatak, ne kod. Bez eval, bez dinamičkih funkcija, bez vanjskih poziva iz pravila.

## 8. Ovlasti i tko smije mijenjati

| Uloga | Smije čitati | Smije mijenjati | Ne smije |
| --- | --- | --- | --- |
| Student | Konfiguraciju i paket za svoj zadatak, izvor zadanog područja | Lokalno područje ako je dopušteno, lokalno prigušivanje pravila | Mijenjati konfiguraciju ustanove, vidjeti tuđe zadatke, vratiti isključeno pravilo |
| Nastavnik | Konfiguraciju svog kolegija i svojih zadataka, povijest promjena svog opsega | Područje, metodologije i isključena pravila za svoj kolegij i zadatak | Mijenjati tuđi kolegij, mijenjati razinu ustanove, vidjeti studentske smjernice |
| Administrator ustanove | Konfiguraciju ustanove i njezinih kolegija, povijest promjena ustanove | Razinu ustanove, po odluci i razinu kolegija unutar ustanove | Mijenjati drugu ustanovu, vidjeti tekst radova kroz ovu funkciju |
| Administrator sustava | Objavljene pakete, verzije, povlačenja, stanje ključeva bez privatnog ključa | Objavu i povlačenje paketa po postupku | Uređivati objavljeni paket, potpisivati bez validacije |
| Daniel kao vlasnik | Sve odluke iz ovog plana | Odobravanje migracija, ključeva, produkcije, zbirnog bilježenja i nastavničkog prikaza | Nitko drugi ne odobrava te stavke umjesto njega |

Točne nazive uloga u postojećem sustavu treba potvrditi u COP-5.1. Ako uloga administratora ustanove ne postoji, njezino uvođenje je zasebna odluka i zaseban PR.

## 9. Redoslijed PR-ova

Svaki PR je jedan zadatak, zeleni CI, najnoviji kod ostaje, kritične promjene pregledava druga osoba ili drugi račun po postojećim pravilima.

1. PR 1, poslužitelj: ugovor i dokumentacija iz COP-5.1, bez koda koji mijenja ponašanje.
2. PR 2, poslužitelj: model podataka i migracija iz COP-5.2, bez produkcijske migracije.
3. PR 3, poslužitelj: objava paketa, hash i potpis iz COP-5.3 i COP-5.4, na testnim ključevima.
4. PR 4, poslužitelj: ruta za dohvat za studenta iz COP-5.5.
5. PR 5, klijent: provjera paketa, pohrana i offline rad iz COP-5.6, iza zastavice funkcije ako takav obrazac postoji, za provjeru.
6. PR 6, klijent: primjena konfiguracije u motoru i sučelju studenta iz COP-5.7.
7. PR 7, poslužitelj: rute za upis konfiguracije i ovlasti iz COP-5.8.
8. PR 8, klijent: sučelje za administratora i nastavnika iz COP-5.9.
9. PR 9, poslužitelj i klijent odvojeno: sigurnosni testovi i popravci iz COP-5.11.
10. PR 10, dokumentacija i staging scenarij iz COP-5.12.
11. Zasebno i zadnje, samo uz pravno odobrenje: zbirno bilježenje iz COP-5.10, poslužiteljski i klijentski PR odvojeno.

Ne spajati PR koji mijenja bazu, ovlasti i sučelje odjednom. Ne spajati klijentski PR koji ovisi o ruti koja još nije na stagingu, osim iza zastavice i s ugrađenim paketom kao padom.

## 10. Rizici

- Pogrešno zadano područje: ustanova zada polje koje ne odgovara zadatku, student dobiva loše smjernice. Ublažavanje: prikaz izvora, lokalna promjena ako je dopuštena, pregled učinka prije spremanja.
- Previše isključenih pravila: kolegij isključi korisna pravila i Copilot postane prazan. Ublažavanje: popis s objašnjenjima, povijest promjena, mogućnost vraćanja.
- Curenje među ustanovama: pogreška u ovlastima pokaže tuđu konfiguraciju. Ublažavanje: provjera pripadnosti na poslužitelju, testovi tuđeg pristupa, isti oblik pogreške za tuđe i nepostojeće.
- Podmetnut paket: izmijenjena pravila dođu do studenta. Ublažavanje: hash, potpis, keyId, rok, odbijanje niže verzije.
- Otkrivanje privatnog ključa: lažni paketi postaju mogući. Ublažavanje: ključ izvan repozitorija, rotacija, povlačenje, nova verzija klijenta.
- Zastarjeo paket offline: student dugo radi s starim pravilima. Ublažavanje: rok valjanosti, tiho osvježavanje, prikaz verzije u Zašto ovo vidim.
- Zbirni brojači postanu nadzor: premala skupina otkrije osobu. Ublažavanje: pravna provjera, DPIA, prag prikaza, bez identifikatora, mogućnost potpunog izostavljanja.
- Nastavnički prikaz kroz stražnja vrata: zahtjev da nastavnik vidi studentove kartice. Ublažavanje: izvan opsega, nova provjera Pravila 5 i DPIA, posebna odluka Daniela.
- Sukob s postojećim pravilima oblikovanja: dvije konfiguracije za isti zadatak daju proturječne poruke. Ublažavanje: usporedba s student.assignment-format-rules.get u COP-5.1 i jasna granica, oblikovanje ostaje Lekta, smjernice ostaju Copilot.
- Učinak na tipkanje: provjera potpisa i dohvat usporavaju editor. Ublažavanje: pozadinski dohvat, provjera izvan glavne niti ako treba, mjerenje na dugom radu.

## 11. Odluke za Daniela

1. Smije li student lokalno nadjačati područje koje je zadala ustanova ili nastavnik, ili je zadano područje obvezno za taj zadatak.
2. Smije li nastavnik mijenjati razinu zadatka, kolegija ili oboje, i smije li administrator ustanove mijenjati kolegije.
3. Postoji li uloga administratora ustanove ili je treba uvesti.
4. Algoritam potpisa, mjesto čuvanja privatnog ključa, tko ima pristup i postupak rotacije. Owner odobrenje za produkcijski ključ.
5. Duljina roka valjanosti paketa i ponašanje kad spremljeni paket istekne bez mreže.
6. Smije li niža razina vratiti pravilo koje je viša razina isključila.
7. Zbirno bilježenje ruleId: graditi ili ne, razina zbrajanja, prag prikaza, rok čuvanja, tekst obavijesti studentu. Prije toga pravna provjera i DPIA.
8. Migracije baze: odobrenje sheme, staging migracije i produkcijske migracije, svaka zasebno.
9. Produkcijski deploy poslužitelja i klijenta, zasebno od staginga.
10. Tajne i ključevi u produkciji, zasebno owner odobrenje.
11. Uključivanje funkcije za prvu ustanovu ili kolegij u pilotu, i kriterij za gašenje funkcije.
12. Bilo kakav nastavnički prikaz smjernica: izvan ovog plana, traži provjeru PRODUCT.md par. 5 Pravilo 5, DPIA i posebno odobrenje.

## 12. Završna provjera Faze 5

Faza 5 je gotova kad sve stavke vrijede i dokazane su testom ili staging scenarijem:

- Student dobiva paket i konfiguraciju samo za svoj zadatak.
- Paket se provjerava hashom i potpisom prije upotrebe, neispravan paket se odbacuje.
- Offline rad koristi zadnju ispravnu verziju, a bez nje ugrađeni paket.
- Zadano područje, dopuštene metodologije i isključena pravila mijenjaju smjernice i student vidi izvor.
- Nastavnik i administrator mijenjaju samo svoj opseg, tuđa ustanova je nedostupna.
- Svaka promjena konfiguracije ima revizijski zapis.
- Tekst rada, naslov i sidro ne šalju se poslužitelju radi Copilota.
- Zbirno bilježenje je ili neizgrađeno, ili pravno odobreno, bez osobe i iznad praga prikaza.
- Nastavnik ne vidi studentove smjernice, prihvaćanja ni prigušivanja.
- Desktop i mobitel prolaze iste scenarije, tipkanje ostaje glatko.
- Dokumentacija za ustanovu, nastavnika, studenta i održavanje je objavljena.
- Migracije, ključevi i produkcija imaju zasebna owner odobrenja Daniela, ili su jasno označeni kao neizvršeni.

## Dodatak 2026-12-28, sinkronizacija odabira i oznaka za mentora

Ako Daniel odluči za sinkronizaciju, Faza 5 dobiva zaseban zadatak: pohrana ručnog odabira područja, metodologije i prigušenih ruleId uz rad, bez teksta, naslova i sidra, uz privolu studenta i brisanje na zahtjev. Ako odluči za oznaku mentoru, mentor vidi samo naziv područja i vrstu rada, nikad smjernice, bodove ni prigušena pravila, i tek nakon provjere PRODUCT.md par. 5 i DPIA. Bez tih odluka ništa od toga se ne gradi.

## Dodatak 2026-12-28, zadaci iz audita rupa, dio B

Zadaci iz audita rupa od 2026-12-28, dio B, upisani 2026-12-28 uz Danielovo odobrenje. Izvor: copilot-rupe-audit-2026-12-28.md, rupe R-07, R-15, R-17, R-20, R-27 i R-30. Redoslijed zatvaranja iz audita: prije prodaje ide R-07. Cijena, oznaka za mentora i sinkronizacija odabira ostaju Danielove odluke i ne upisuju se kao donesene.

### COP-5.13 Cijena i prodajna vrijednost fakultetu, Danielova odluka (R-07)

Faza: 5. Važnost: visoka. Izvor: audit rupa R-07.

Opis: Nijedna faza ne kaže je li Copilot uključen u cijenu Ducture, Dodatak ili besplatan, ni koju rečenicu prodaje nosi. Bez toga se gradi funkcija bez kupca. Odluka o pakiranju i cijeni donosi se prije poslužiteljske konfiguracije, jer konfiguracija po kolegiju ima smisla samo ako se prodaje. Ovo je Danielova odluka, ne upisuje se kao donesena i nitko je ne donosi umjesto njega. Prije prodaje.

Vlasnik: Daniel, odluka o pakiranju i cijeni.

Kriterij gotovosti: Danielova odluka zapisana s datumom prije gradnje konfiguracije po kolegiju, prodajna rečenica zapisana, konfiguracija se gradi samo u opsegu koji odluka pokriva.

### COP-5.14 Sigurnost paketa izvan potpisa, opoziv i granice regexa (R-15)

Faza: 5. Važnost: srednja. Izvor: audit rupa R-15.

Opis: Faza 5 ima potpis i hash, ali nema opoziva paketa ni odgovora što ako je paket zlonamjeran regexom koji visi. Uvodi se opoziv verzije paketa, a granice regexa i vremena evaluacije provjerava validator Faze 1.

Vlasnik: izvođač Faze 5, granice u validatoru Faze 1.

Kriterij gotovosti: Opozvana verzija paketa ne učitava se na klijentu, validator odbija regex izvan granica, test s visećim regexom pada u validatoru, ne kod studenta.

### COP-5.15 Mjerenje kvalitete u produkciji (R-17)

Faza: 5. Važnost: srednja. Izvor: audit rupa R-17.

Opis: Faza 3 mjeri na testnom skupu, u produkciji samo opcionalni RAZ-9 brojači. Uvodi se kvartalni izvještaj prigušivanja po pravilu i ukidanje pravila s visokim prigusivanjem, bez podataka o osobi.

Vlasnik: vlasnik paketa pravila, kvartalni pregled ima imenovanog vlasnika.

Kriterij gotovosti: Kvartalni izvještaj postoji po pravilu bez osobe, pravila iznad praga prigušivanja imaju odluku ukidanje ili popravak s vlasnikom i rokom.

### COP-5.16 AAI i ISVU veza, podaci zadatka ispred klasifikacije (R-20)

Faza: 5. Važnost: srednja. Izvor: audit rupa R-20.

Opis: Plan ne kaže dolazi li područje i vrsta rada iz AAI računa, ISVU kolegija ili zadatka, iako to uklanja nagađanje. Podaci zadatka i kolegija imaju prednost nad klasifikacijom, AAI služi samo za ustanovu, bez OIB. Ne tvrdi se da je AAI ili ISVU integracija odobrena ili gotova.

Vlasnik: izvođač Faze 5, opseg integracije odobrava Daniel.

Kriterij gotovosti: Kad zadatak ili kolegij nosi područje i vrstu rada, klasifikacija ih ne nadjačava, AAI se ne koristi izvan ustanove i OIB se ne traži ni ne čuva, dokazano testom.

### COP-5.17 Plagijat i AI detekcija, zapisana granica (R-27)

Faza: 5. Važnost: niska. Izvor: audit rupa R-27.

Opis: Plan kaže bez postotka, ali prodajni razgovor će tražiti detekciju. Granica se zapisuje uz odgovor za prodaju: Copilot pokazuje kako je rad nastao i daje smjernice, ne daje postotak AI pisanja ni presudu o plagijatu. Bez funkcije detekcije.

Vlasnik: Daniel, tekst granice priprema izvođač Faze 5.

Kriterij gotovosti: Granica i prodajni odgovor zapisani su u dokumentaciji, nijedna funkcija ni materijal ne obećava detekciju ni postotak.

### COP-5.18 Statistika za fakultet bez osobe (R-30)

Faza: 5. Važnost: niska. Izvor: audit rupa R-30.

Opis: RAZ-9 je opcionalan, a fakultet će tražiti dokaz koristi. Radi se zbirni izvještaj po kolegiju s najmanjim brojem studenata ispod kojeg se izvještaj ne prikazuje, bez podataka o osobi. Uključivanje čeka pravnu provjeru i Danielovo odobrenje kao COP-5.10.

Vlasnik: izvođač Faze 5, uključivanje odobrava Daniel.

Kriterij gotovosti: Izvjestaj po kolegiju ne prikazuje se ispod praga broja studenata, nema podataka o osobi, bez pravnog odobrenja ostaje neizgrađen ili ugašen.
