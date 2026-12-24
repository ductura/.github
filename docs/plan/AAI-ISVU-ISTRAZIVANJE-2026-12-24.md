# AAI@EduHr i ISVU integracije za Ducturu - detaljno istraživanje

Datum: 24.12.2026.
Status: istraživanje i plan. Ništa ovdje nije odobreno od Srca i ništa nije gotovo za produkciju.
Opseg: 158 numeriranih funkcija. Prvih 38 je izvorno istraživanje, funkcije 39 do 98 dodane su u 10 krugova u točki 13, a funkcije 99 do 158 u drugom valu, krugovi 11 do 20 u točki 15, svaki krug novo područje bez ponavljanja. Točka 14 zapisuje zašto je prvi val stao na 98, točka 16 zašto drugi val staje na 158.

## 1. Kratki zaključak

1. Ductura danas nema produkcijsku AAI@EduHr prijavu i nema dogovorenu ISVU integraciju.
2. Staging koristi demo pružatelja identiteta s izmišljenim računima bez prave AAI lozinke. Gumb AAI@EduHr na stagingu nije dokaz prave integracije.
3. Srce je 10.12.2026. održalo sastanak, a 17.12.2026. odgovorilo da korištenje njegovih usluga uređuju pravilnici i akti Srca. Nije bilo dogovora o AAI@EduHr, ISVU ni pilotu. Te razgovore ne prikazivati kao dogovor u tijeku.
4. Tehnički put postoji i javno je dokumentiran. Glavna prepreka nije kod, nego status davatelja usluge, pravna osoba, suglasnosti fakulteta i odobrenje atributa i resursa.
5. Za AAI@EduHr davatelj usluge mora biti matična ustanova ili partner AAI@EduHr federacije. Ductura kao fizička osoba bez d.o.o. to danas ne ispunjava sama. Za provjeru: može li pilotni fakultet biti nositelj resursa, ili Ductura d.o.o. mora prvo postati partner federacije.
6. Za ISVU postoje dva puta. Prvi je vjerodajnica po visokom učilištu, koju učilište samo kreira u ISVU Admin Koordinatoru. Drugi je višeinstitucijski informacijski sustav, koji Centar potpore ISVU evidentira na temelju dokumentacije i suglasnosti, povijesno najmanje tri visoka učilišta, pa svako učilište posebno daje dozvolu. Za Ducturu je drugi put pravi cilj, prvi je brži pilotni most.
7. Preporučeni redoslijed: prvo AAI Lab i mapiranje fakulteta na lažnim i Lab računima, zatim partner status ili fakultet nositelj, pa produkcijska AAI prijava. ISVU prvo samo čitanje na probnom sustavu, zatim po fakultetu, tek onda višeinstitucijski status. Pisanje ocjena u ISVU zadnje i samo uz izričitu dozvolu fakulteta.
8. Proširenje u točki 13 ne mijenja zaključak. Dodaje 60 funkcija u 10 krugova: životni ciklus računa, ovlasti, Merlin LTI, dublji ISVU podaci, sigurnost integracije, privatnost i prava, operacije, pristupačnost, dokaz i analitika te ugovorno skaliranje. Merlin, Dabar, ISeVO i NIAS također nisu odobreni ni gotovi za Ducturu. Svaka funkcija ima fazu, a faza ne znači obećanje roka.
9. Drugi val u točki 15 također ne mijenja zaključak i ne pomiče granice: produkcijska AAI prijava nije odobrena ni gotova, bez d.o.o. Ductura ne može sama registrirati resurs ni tražiti partner status, a ISVU pristup ne postoji dok ga fakultet ili Centar potpore ne odobri. Dodaje 60 funkcija, 99 do 158, u krugovima 11 do 20: otkrivanje i aktivacija ustanove, kategorije entiteta i pseudonimni identifikatori, svježa autentikacija i federirana odjava, hijerarhija i pokrivenost izvan AAI i ISVU, ISVU identifikatori i korekcije, prijelaz akademske godine, mobilnost i ESI, cjeloživotno obrazovanje, naplata i sekundarna uporaba te susjedni ekosustavi i dokaz predaje.

## 2. Izvori i što je provjereno

### 2.1 Dokumenti Ducture

- funkcije/pregled-implementacije-2026-12-23.md: područje Prijava AAI i ISVU 17 posto, 6 stavki. Produkcijska AAI nije napravljena, veza računa prema fakultetu nije napravljena, tok prijave i fake OIDC djelomični, ISVU sinkronizacija djelomična u kodu bez dogovora sa Srcem.
- funkcije/logika-fakultet-racun.md, odluka 17.12.2026.: cijela aplikacija prilagođava se fakultetu prema AAI računu, ništa hardkodirano. U kodu postoje hrEduPersonAffiliation, eduPersonAffiliation i eduPersonScopedAffiliation. schacHomeOrganization nije pronađen, 0 rezultata. Profil se bira u sučelju, veza račun i fakultet nije dokazana.
- funkcije/kako-ductura-mora-funkcionirati-detaljno.md: studenti samo AAI@EduHr u ciljanom proizvodu, integracija nije odobrena ni gotova, ISVU nije gotov, ocjena se ne upisuje u ISVU dok integracija nije gotova.
- funkcije/zahtjev-dvostruka-verifikacija.md, odobreno 14.12.2026.: studenti samo AAI bez dodatne dvostruke verifikacije u Ducturi, administratori obavezna dvostruka verifikacija, nastavnici dodatna potvrda za izvoz evidencije, promjenu ocjene i brisanje. Kompromitirani AAI identiteti odbijaju se od 3.12.2026., uputa je promjena AAI lozinke pa ponovni pokušaj.
- funkcije/plan-do-kraja-2026-12-23.md: AAI produkcija, veza računa prema fakultetu i ISVU po dogovoru sa Srcem u fazi sigurnosti i pravnog, veljača do travnja, nakon HZZ prijave i osnivanja d.o.o.
- sastanci/dodatak-integracije-srce.md, 8. i 9.12.2026.: javno provjereni put registracije, OIDC kao protokol koji server danas oponaša lažnim pružateljem, minimalni atributi i ISVU samo čitanje.
- Memorija projekta: staging demo identitet, Srce bez dogovora 17.12.2026., ERF interes za pilot u siječnju 2027. u nekom obliku, formalni pilot ljetni semestar 2027.

### 2.2 Javni izvori Srca, provjereni 24.12.2026.

- Koraci razvoja aplikacije s AAI@EduHr: https://wiki.srce.hr/pages/viewpage.action?pageId=287899875
- Registar resursa: https://aaiedu.hr/registar-resursa
- Sheme i atributi hrEdu: https://www.aaiedu.hr/sheme/atributi
- O sustavu AAI@EduHr: https://www.aaiedu.hr/o-sustavu
- ISVU REST API dokumentacija: https://www.isvu.hr/api/dokumentacija/index.html
- ISVU REST API upute: https://www.isvu.hr/api/dokumentacija/upute.html
- ISVU REST API informacije: https://www.isvu.hr/api/dokumentacija/informacije.html

Napomena: javne stranice ne daju rok odobrenja, cijenu partner statusa ni jamstvo da će privatna tvrtka dobiti status partnera. To je za provjeru kod Srca, aai@srce.hr i isvu@srce.hr. Ništa slati bez Danielova odobrenja.

## 3. Stanje danas, pošteno

| Stavka | Stanje | Dokaz |
|---|---|---|
| Produkcijska AAI@EduHr prijava | Nije napravljeno, nije odobreno | Pregled 23.12., staging demo IdP |
| Tok prijave, sesije, fake OIDC | Djelomično | Popis funkcija 13.12., lažni OIDC u razvoju |
| Veza AAI računa prema fakultetu | Nije napravljeno | logika-fakultet-racun.md, profil se bira u sučelju |
| Fakultet se postavlja sam, FAK-1 do 13 | Samo plan | ductura/.github PR 258 |
| Dva fakulteta i prijelazi, FAK-14 do 19 | Samo plan | PR 259 i 262, odluke O1 do O8 otvorene |
| ISVU sinkronizacija u kodu | Djelomično, bez dogovora | Institution_server isvu-sync.ts |
| ISVU vjerodajnice fakulteta | Nema | Nijedan fakultet nije kreirao pristup za Ducturu |
| Višeinstitucijski ISVU status | Nema | Nema suglasnosti tri učilišta ni evidencije u Centru potpore |
| Partner AAI federacije | Nema | Nema d.o.o., nema zahtjeva u zapisima |
| GDPR, DPIA, DPA za ove podatke | Nije gotovo | Pregled 23.12., sigurnost i privatnost 43 posto |

Prodajna rečenica koja je istinita danas: prijava je projektirana za AAI@EduHr, staging radi s demo identitetom, produkcijska registracija i ISVU pristup idu kroz Srce i fakultet nakon formalizacije. Svaka jača rečenica je neistinita.

## 4. AAI@EduHr - uvjeti Srca

### 4.1 Tko smije registrirati uslugu

1. Pristup Registru resursa imaju samo ovlašteni predstavnici davatelja usluga.
2. Davatelj usluge može biti matična ustanova u sustavu AAI@EduHr ili partner AAI@EduHr federacije.
3. Tvrtka ili ustanova koja će biti davatelj usluge mora imati jedan od ta dva statusa prije registracije aplikacije.
4. Administrator AAI@EduHr autorizira korisnički račun u Registru resursa nakon registracije i navedene svrhe. Autorizacija može biti odbijena.
5. Administrator usluge potvrđuje da će usluga biti pružana sukladno Pravilniku o ustroju AAI@EduHr.
6. Resurs se veže uz matičnu ustanovu ili uz partnera federacije. To polje je obavezno, ovisno o vrsti nositelja.

Posljedica za Ducturu: bez d.o.o. i bez partner statusa nema samostalne registracije. Dva moguća nositelja:

- Put A, fakultet nositelj: pilotni fakultet registrira Ducturu kao resurs vezan uz svoju ustanovu. Brže za jedan pilot, loše za prodaju 400 fakultetima jer svaki fakultet postaje administrativni vlasnik tuđeg proizvoda. Za provjeru je li to dopušteno za komercijalnu uslugu treće strane.
- Put B, Ductura partner federacije: Ductura d.o.o. traži partner status, pa sama registrira resurs za sve fakultete. To je jedini skalabilan put. Uvjeti, rok, naknada i potrebna dokumentacija nisu javno pronađeni. Za provjeru kod aai@srce.hr.

Danielova odluka potrebna: ciljati Put B kao glavni, Put A samo kao pilotni most ako Srce to izričito dopusti i ako fakultet pristane pisano.

### 4.2 Protokol: OIDC ili SAML

Srce preporučuje SAML, alternativno CAS ili OIDC. Za globalnu dostupnost kroz eduGAIN usluga mora koristiti SAML i biti dostupna i na engleskom.

Ducturin server danas je građen oko OIDC toka: auth.ts, auth-flow.ts i lažni OIDC pružatelj za lokalni razvoj, SAML se u README-u ne spominje. Zato je prijedlog iz 9.12. OIDC Authorization Code s PKCE i confidential client.

Odluka ima cijenu:

- OIDC: manje posla sada, radi za hrvatske fakultete, ne ulazi u eduGAIN. Rizik: Srce može tražiti obrazloženje zašto ne SAML, ili neki fakultet može tražiti SAML.
- SAML: preporuka Srca i uvjet za eduGAIN, otvara regiju i Europu, ali traži novi tok, metapodatke, certifikate i testiranje. Registar resursa dopušta najviše jedan autentikacijski modul po vrsti protokola, ali resurs može imati više vrsta modula, pa OIDC sada ne zatvara SAML kasnije.

Preporuka: OIDC za hrvatski pilot, arhitektura spremna za SAML modul kao drugu fazu širenja. Ne obećavati eduGAIN dok SAML ne postoji.

### 4.3 Registracija resursa, korak po korak

1. Osigurati status: partner federacije ili matična ustanova nositelj.
2. Otvoriti račun u Registru resursa, navesti svrhu, čekati autorizaciju administratora.
3. Registrirati resurs: naziv, opis, vrsta, ustanova ili partner, kontakti za podršku. Podaci su uglavnom javni na popisu aplikacija koje koriste AAI@EduHr.
4. Dodati OIDC modul: client ID dodjeljuje AAI@EduHr, client secret, tip klijenta confidential, redirect URI, opsezi i obrazloženje za svaki opseg.
5. Za razvoj i testiranje koristiti AAI@EduHr Lab, odvojen od produkcije. Testne usluge povezane su samo s Lab infrastrukturom.
6. Kad je usluga spremna, kroz Registar resursa zatražiti produkcijski status i prebaciti na produkcijski SSO.
7. Produkcijska OIDC konfiguracija: https://login.aaiedu.hr/.well-known/openid-configuration

Rok Lab prema produkciji i tko točno odobrava nisu javno pronađeni. Za provjeru.

### 4.4 Atributi: minimalni skup i obrazloženje

Pravilo Srca i GDPR: minimalno potreban skup, svaki atribut obrazložen pri registraciji, korisnik informiran o namjeni. Neki atributi nisu obavezni u imeniku, aplikacija mora očekivati da vrijednost možda neće dobiti.

Sheme hrEduPerson i hrEduOrg temelje se na person, inetOrgPerson, eduPerson i SCHAC. Obavezni atributi osobe uključuju hrEduPersonUniqueID, hrEduPersonUniqueNumber, sn, cn, hrEduPersonPrimaryAffiliation, hrEduPersonAffiliation, hrEduPersonHomeOrg, postalAddress, o i givenName. Obavezan u imeniku ne znači da ga Ductura smije tražiti. Traži se samo ono što proizvod treba.

Prijedlog minimalnog skupa za pilot, svaki s namjenom za Registar resursa:

| Atribut | Namjena u Ducturi | Bez njega |
|---|---|---|
| hrEduPersonUniqueID ili uid | Stabilan ključ računa i spojni ključ prema ISVU studentu po AAI UID-u | Nema pouzdanog spajanja, duplikati |
| hrEduPersonHomeOrg | Oznaka matične ustanove, mapiranje na fakultet i profil | Cijela aplikacija ne zna čiji je fakultet |
| o | Naziv matične ustanove za prikaz i provjeru mapiranja | Prikaz šifre umjesto naziva |
| hrEduPersonPrimaryAffiliation i hrEduPersonAffiliation | Razlikovanje student, nastavnik, zaposlenik | Nema početne uloge, ručna dodjela svima |
| eduPersonScopedAffiliation | Pripadnost vezana uz domenu ustanove, važno kod dvije ustanove | Dva fakulteta se miješaju |
| givenName i sn | Prikaz imena studentu, mentoru i na predaji | Prikaz samo identifikatora |
| mail | Obavijesti o roku, komentaru i predaji | Nema obavijesti izvan aplikacije |

Ne tražiti u pilotu: OIB osobe, kućnu adresu, mobilni broj, datum rođenja, hrEduPersonUniqueNumber ako UID dovoljan. Svaki dodatni atribut usporava odobrenje i povećava GDPR rizik. Ako ISVU spajanje po UID-u ne radi za nekoga, rješenje je ručna provjera s fakultetom, ne skupljanje OIB-a od svih.

Otvoreno tehničko pitanje: koji točan naziv atributa OIDC isporučuje za matičnu ustanovu. U kodu danas nema schacHomeOrganization. Kandidati su hrEduPersonHomeOrg, o, dc, hrEduOrgUniqueNumber i scope iz eduPersonScopedAffiliation. To se potvrđuje u Labu s pravim Lab računima, ne nagađanjem.

### 4.5 Višestupanjska autentikacija i sigurnost prijave

AAI@EduHr ima višestupanjsku autentikaciju s jednokratnim tokenima. Ducturino pravilo ostaje: student bez dodatne dvostruke verifikacije u Ducturi, administrator obavezna, nastavnik dodatna potvrda za osjetljive radnje. Za provjeru: može li Ductura kao davatelj usluge zatražiti jači stupanj autentikacije za administratorski pristup kroz AAI, umjesto vlastitog TOTP-a, i kako se to traži u Registru resursa.

Ductura nikad ne traži AAI lozinku na vlastitom ekranu. To je prihvatni kriterij STU-PRI-02 i ne smije se prekršiti ni za demo.

## 5. Veza računa prema fakultetu

Ovo je Ducturin vlastiti posao i ne čeka Srce. Može se napraviti i testirati na fake OIDC i Lab računima prije produkcijskog odobrenja.

Pravilo od 17.12.2026.: cijela aplikacija prilagođava se fakultetu AAI računa, algoritamski, ništa hardkodirano. Medicina ne dobiva ekonomiju. Nepoznata ustanova dobiva opći profil i jasnu poruku, nikad tuđi fakultet.

Što fali, iz logika-fakultet-racun.md:

1. Prijava čita atribute matične ustanove, pripadnosti i scopea.
2. Jedna tablica mapiranja ustanova na fakultet i profil, bez hardkodiranja u sučelju.
3. Cijela aplikacija čita isti kontekst fakulteta: rad, predlošci, citiranje, rubrike, kolegiji, obavijesti, pomoć.
4. Nepoznata ustanova: opći profil i poruka.
5. Test: medicina vidi medicinu, ekonomija ekonomiju, šumarstvo šumarstvo, na svim širinama.

Rubni slučajevi koje treba riješiti prije pilota: student na dva fakulteta, nastavnik na dva fakulteta, osoba je student na jednom i zaposlenik na drugom, završen studij ali rad još nije ocijenjen, promjena e-pošte, dijakritike u imenu, ista osoba s dvije pripadnosti, povratak s AAI-ja u drugoj kartici, dvostruki klik na prijavu. Rad ostaje vezan uz kolegij i fakultet tog kolegija, promjena konteksta ne mijenja profil već započetog rada.

## 6. ISVU - uvjeti i dva puta pristupa

### 6.1 Što ISVU REST API jest

- Programsko sučelje za podatke i procedure pojedinog visokog učilišta u ISVU. Razvoj i održavanje Srce, nositelj MZOM.
- Produkcija https://www.isvu.hr/api/ i probni sustav https://www.isvu.hr/apiproba/ . Podaci se na probni prebacuju nekoliko puta godišnje, pristupni podaci se ne prebacuju, za probni trebaju novi.
- Svaki zahtjev Basic Authentication, samo kroz TLS. Format XML, metode GET, POST, PUT, DELETE. Novija dokumentacija ima i HAL v2 prikaz resursa.
- API je živ i održava se: verzija dokumentacije 2026.11.2, novi resursi u srpnju 2026., izmjene u listopadu 2026., ograničenje 200 zahtjeva u 60 sekundi po IP adresi za sumarne podatke studenta od 12.11.2026.
- Podrška isvu@srce.hr, helpdesk@isvu.hr, telefon +385 1 616 5862, radnim danom 8 do 16. Mailing lista api@srce.hr, članove dodaje Centar potpore na zahtjev ISVU koordinatora.

### 6.2 Put 1: vjerodajnica po učilištu

Visoko učilište samo kreira pristupne podatke i ovlasti u ISVU Admin Koordinatoru. Učilište pristupa isključivo svojim podacima i dužno je štititi podatke dobivene servisom. Ovlasti se definiraju po kategoriji podataka i metodi, pregled ili rad s resursima.

Za Ducturu to znači: svaki pilotni fakultet kreira zasebnu vjerodajnicu, definira dozvoljene funkcije, evidentira IP raspon Ducturina poslužitelja i predaje podatke sigurnim kanalom. Ductura čuva N vjerodajnica, svaku vezanu uz jedno učilište, i nikad ne miješa podatke.

Prednost: može početi s jednim fakultetom, bez čekanja tri suglasnosti. Mana: svaki novi fakultet je novi administrativni posao, a prodaja na 400 fakulteta ovako ne skalira bez automatizacije onboardinga.

### 6.3 Put 2: višeinstitucijski informacijski sustav

Višeinstitucijski sustav pristupa podacima onih učilišta koja to sama dopuste. Evidentira ga Centar potpore ISVU na temelju dobivene dokumentacije. Povijesni izvor iz 2013. kaže suglasnost najmanje tri visoka učilišta, vlasnik može biti i ustanova izvan visokog obrazovanja, a ovlasti evidentira svako učilište kroz ISVU Admin Koordinator. Merlin je prvi takav sustav, Dabar je kasniji primjer s odvojenim instancama za produkciju i probu.

Postupak po javnim uputama:

1. Visoka učilišta šalju ovjerene preporuke, odnosno suglasnosti, Srcu. Digitalno kvalificiranim elektroničkim potpisom na ured@srce.hr ili fizički s pečatom na adresu Josipa Marohnića 5, 10000 Zagreb.
2. Centar potpore ISVU evidentira višeinstitucijski sustav.
3. Svako učilište zatim u svom Admin Koordinatoru evidentira dozvolu za svoju ustanovu i dozvoljene funkcije po vrsti resursa.
4. Tek tada sustav smije čitati podatke tog učilišta.

Za provjeru danas: vrijedi li i dalje prag od tri učilišta, može li vlasnik biti privatni d.o.o., koji dokumenti trebaju uz preporuke, i koliko evidencija traje. Stari izvor je iz 2013., ne prodavati ga kao današnje pravilo bez potvrde.

### 6.4 Ograničenja i pravila korištenja

1. IP ograničenje: dozvoljeni raspon IP adresa evidentira se u ISVU Admin Koordinatoru. Ducturin produkcijski poslužitelj mora imati stabilne izlazne IP adrese. Vercel staging za to nije prikladan bez fiksnog izlaza. Za provjeru u arhitekturi.
2. Dnevni limit po učilištu: 200 puta broj predmeta plus 200 puta broj studenata. Prekoračenje daje 429.
3. Preopterećenje daje 503, ostali korisnici ISVU-a imaju prioritet.
4. Sumarni podaci studenta: najviše 200 zahtjeva u 60 sekundi po IP adresi.
5. Preporuka dokumentacije: podatke dohvaćati povremeno i spremati lokalno, tipično osvježavati jednom dnevno, ne zvati API za svaki prikaz.
6. API se ne prilagođava potrebama jednog informacijskog sustava. Ductura se prilagođava ISVU-u, ne obrnuto.

Posljedica: Ductura mora imati lokalnu kopiju kolegija, upisa i grupa, dnevnu sinkronizaciju, resurse izmijenjeno od jučer, 7 dana i 30 dana, te jasnu oznaku starosti podataka u sučelju. Pad ISVU-a ne smije zaustaviti pisanje i predaju.

### 6.5 Resursi koji Ducturi trebaju, samo čitanje za pilot

Iz popisa resursa i pripreme 8.12.2026.:

1. Detaljni podaci o studentu, dohvat po AAI@EduHr UID-u i po OIB-u. Ductura koristi UID, OIB ne traži.
2. Sumarni podaci studenta.
3. Upisni list studenta i popis upisnih listova, akademska godina, status studiranja.
4. Predmeti i kolegiji u akademskoj godini, izvođači nastave, grupe studenata.
5. Podaci o osobi, također po UID-u, za nastavnika i mentora.
6. Tema završnog rada i detalji završnog ili diplomskog zadatka: mentor, naslov, jezik, rok, povjerenstvo.
7. Ustroj visokog učilišta: organizacijske jedinice, odsjeci, katedre.
8. Resursi promjena: izmijenjeno od jučer, 7 dana, 30 dana, za sinkronizaciju bez punog dohvaćanja.

Dozvole po uzoru na Dabar, samo pregled: pregled podataka o studentima i upisima, pregled ustroja, pregled zaposlenika, pregled nastavnog programa. Točne šifre funkcija potvrđuje ISVU koordinator fakulteta.

Ne tražiti u pilotu: upis ocjene, evidenciju ispita, financijske podatke, sliku studenta, podatke o kandidatima razredbenog postupka. Ocjena iz Ducture ne ide u ISVU dok fakultet to izričito ne odobri i dok pisanje nije testirano na probnom sustavu.

### 6.6 Što ISVU ne rješava

- ISVU ne daje AI pravila fakulteta, rubrike ni predloške radova. To ostaje Ducturin profil fakulteta.
- ISVU ne jamči da je kolegij u Ducturi isti kao predmet u ISVU bez mapiranja šifri. Mapiranje radi administrator ustanove, jednom, uz provjeru.
- ISVU podaci mogu biti zastarjeli ili krivi u izvoru. Ductura prikazuje izvor i datum sinkronizacije, ispravak ide kroz studentsku referadu, ne kroz Ducturu.
- Ne brkati s ISeVO public API-jem na visokoobrazovanje.hr. To je evidencijski sustav MZOM-a, drugi pristup i druga namjena.

## 7. Faze

Faze su poredane tako da svaka daje vrijednost i bez sljedeće, i da nijedna ne ovisi o obećanju Srca.

### Faza 0: sada, bez ičijeg odobrenja

Cilj: sve što Ductura može napraviti sama.
1. Mapiranje ustanova na fakultet i profil, kontekst cijele aplikacije, nepoznata ustanova.
2. Fake OIDC računi za najmanje tri fakulteta, dva fakulteta kod iste osobe, student i zaposlenik.
3. Prihvatni testovi STU-PRI-01 do 04 na svim širinama.
4. ISVU sinkronizacija protiv lažnih XML odgovora i snimljenih primjera iz dokumentacije, bez pravih podataka.
5. Ručni uvoz kolegija i studenata iz datoteke kao pilotni most, jasno označen da nije ISVU.
6. Pripremiti tekstove: opis resursa, obrazloženje atributa, privatnost, DPIA nacrt, upute fakultetu za Admin Koordinator.

Izlaz: demo koji pošteno pokazuje tok, bez tvrdnje da je AAI ili ISVU gotov.

### Faza 1: formalizacija

Cilj: pravni nositelj postoji.
1. HZZ registracija i prijava, pa osnivanje d.o.o. Redoslijed ne mijenjati bez provjere da grant ne propada.
2. Ugovor s pilotnim fakultetom, DPA, uloge voditelja i izvršitelja obrade za povijest pisanja.
3. Pismo namjere najmanje jednog fakulteta, ciljano tri za višeinstitucijski ISVU put.

Izlaz: Ductura d.o.o. smije potpisivati i tražiti statuse.

### Faza 2: AAI Lab

Cilj: pravi AAI tok na testnoj infrastrukturi.
1. Zahtjev za partner status ili fakultet nositelj, po Danielovoj odluci iz točke 4.1.
2. Račun u Registru resursa, registracija resursa, OIDC modul, minimalni atributi.
3. Povezivanje na AAI@EduHr Lab, test s Lab računima, potvrda točnih naziva atributa.
4. Testovi: student, nastavnik, dva fakulteta, nepoznata ustanova, odjava, istek sesije, kompromitiran identitet.

Izlaz: dokaz da tok radi na Labu. I dalje nije produkcija i tako se govori.

### Faza 3: ISVU probni sustav, jedan fakultet

Cilj: čitanje pravih oblika podataka bez produkcijskog rizika.
1. Pilotni fakultet kreira vjerodajnice za probni sustav u Admin Koordinatoru Proba.
2. Dozvoljene funkcije samo pregled, IP raspon evidentiran, stabilna izlazna IP adresa.
3. Dnevna sinkronizacija, lokalna kopija, oznaka starosti, rukovanje 429 i 503.
4. Spajanje AAI UID prema ISVU studentu, popis nespojenih za ručnu provjeru.

Izlaz: kolegiji i upisi dolaze iz ISVU probe za jedan fakultet.

### Faza 4: produkcijska AAI prijava za pilot

Cilj: pravi studenti ulaze pravim računom.
1. Zahtjev za produkcijski status resursa u Registru resursa.
2. Prebacivanje na produkcijski SSO, client secret u tajnom spremištu, rotacija tajne.
3. Obavijest studentima, uputa za promjenu lozinke kod neuspjele prijave, podrška prva dva tjedna.
4. Praćenje: uspjeh prijave po ustanovi, nepoznate ustanove, odbijene pripadnosti.

Izlaz: pilot s pravim računima na fakultetima koji su u mapiranju. Ostale ustanove vide opći profil i poruku, ne tuđi fakultet.

### Faza 5: ISVU produkcija po fakultetu, pa višeinstitucijski status

Cilj: skaliranje bez ručnog posla po fakultetu.
1. Produkcijske vjerodajnice po fakultetu za prve pilote, isti postupak kao proba.
2. Prikupljanje suglasnosti najmanje tri učilišta, evidencija višeinstitucijskog sustava u Centru potpore ISVU.
3. Svako novo učilište samo evidentira dozvolu i funkcije, Ductura ne dobiva nove tajne po fakultetu.
4. Onboarding popis za ISVU koordinatora fakulteta, jedan ekran, provjera u 15 minuta.

Izlaz: novi fakultet se uključuje dozvolom, ne novim ugovorom sa Srcem.

### Faza 6: pisanje u ISVU i širenje, tek uz dokaz

1. Prijedlog ocjene ili završnog rada prema ISVU samo ako fakultet to traži pisano, prvo probni sustav, dvostruka potvrda nastavnika, zapis svake promjene.
2. SAML modul i eduGAIN za regiju i Europu, englesko sučelje.
3. Merlin i Moodle LTI kao zasebna integracija, ne miješati s AAI i ISVU rokovima.

## 8. Jedinstvene funkcije, numerirane

Svaka funkcija ima jedan broj i jedno značenje. Stanje: radi, djelomično, plan, nije.

### AAI funkcije

1. AAI-01 Prijava studenta samo AAI@EduHr računom, bez Ducturine lozinke. Stanje: plan, staging demo.
2. AAI-02 Prijava nastavnika i mentora istim tokom, uloga iz pripadnosti i odnosa prema kolegiju. Stanje: djelomično u demo toku.
3. AAI-03 Ductura nikad ne traži AAI lozinku. Stanje: pravilo, test STU-PRI-02.
4. AAI-04 Čitanje minimalnih atributa uz obrazloženje po atributu. Stanje: plan, popis u točki 4.4.
5. AAI-05 Mapiranje matične ustanove na fakultet i profil jednom tablicom. Stanje: nije.
6. AAI-06 Kontekst fakulteta u cijeloj aplikaciji, ne samo u radu. Stanje: nije.
7. AAI-07 Nepoznata ustanova dobiva opći profil i poruku, nikad tuđi fakultet. Stanje: plan.
8. AAI-08 Dva fakulteta kod iste osobe, izbor konteksta, rad vezan uz kolegij. Stanje: plan, FAK-14 do 19.
9. AAI-09 Student i zaposlenik u istoj osobi, odvojene ovlasti po kontekstu. Stanje: plan.
10. AAI-10 Odjava, istek sesije i povratak na vlastite radove. Stanje: djelomično.
11. AAI-11 Uputa za neuspjelu prijavu i kompromitiran identitet, promjena lozinke pa ponovni pokušaj. Stanje: pravilo zapisano.
12. AAI-12 Administratorska dvostruka verifikacija povrh AAI prijave. Stanje: djelomično u kodu.
13. AAI-13 Dodatna potvrda nastavnika za izvoz evidencije, promjenu ocjene i brisanje. Stanje: plan.
14. AAI-14 Registracija resursa i OIDC modula u Registru resursa. Stanje: nije, čeka nositelja.
15. AAI-15 AAI@EduHr Lab testiranje prije produkcije. Stanje: nije.
16. AAI-16 Produkcijski status resursa i prebacivanje na produkcijski SSO. Stanje: nije, nije odobreno.
17. AAI-17 Praćenje uspjeha prijave po ustanovi i popis nepoznatih ustanova. Stanje: plan.
18. AAI-18 SAML modul za eduGAIN i englesko sučelje. Stanje: plan, faza 6.

### ISVU funkcije

19. ISVU-01 Vjerodajnica po učilištu iz Admin Koordinatora, čuvana kao tajna po fakultetu. Stanje: plan.
20. ISVU-02 Višeinstitucijski status, evidencija u Centru potpore, dozvola po učilištu. Stanje: plan.
21. ISVU-03 Probni sustav prije produkcije, odvojene vjerodajnice. Stanje: plan.
22. ISVU-04 Čitanje studenta po AAI UID-u, spajanje računa bez OIB-a. Stanje: djelomično u kodu, bez dogovora.
23. ISVU-05 Upisni list i status studiranja. Stanje: plan.
24. ISVU-06 Kolegiji, predmeti, izvođači i grupe u akademskoj godini. Stanje: plan.
25. ISVU-07 Automatski upis studenata i nastavnika na kolegij iz ISVU-a. Stanje: plan.
26. ISVU-08 Tema i detalji završnog rada, mentor i rok. Stanje: plan.
27. ISVU-09 Ustroj učilišta, odsjeci i katedre za mapiranje profila. Stanje: plan.
28. ISVU-10 Dnevna sinkronizacija resursima promjena, lokalna kopija, oznaka starosti. Stanje: djelomično u kodu.
29. ISVU-11 Rukovanje limitima: IP raspon, dnevni limit, 429, 503, red ponovnih pokušaja. Stanje: plan.
30. ISVU-12 Popis nespojenih i neusklađenih zapisa za administratora ustanove. Stanje: plan.
31. ISVU-13 Ručni uvoz iz datoteke kao most dok ISVU nije gotov, jasno označen. Stanje: plan.
32. ISVU-14 Pisanje ocjene ili završnog rada u ISVU uz pisanu dozvolu i dvostruku potvrdu. Stanje: plan, faza 6, ne obećavati.
33. ISVU-15 Onboarding popis za ISVU koordinatora fakulteta. Stanje: plan.

### Zajedničke funkcije

34. INT-01 Jedan identitet kroz AAI i ISVU, UID kao spojni ključ, bez duplikata. Stanje: plan.
35. INT-02 Izolacija podataka po fakultetu, test tuđeg pristupa prije pilota. Stanje: djelomično, ovlasti i RLS za provjeru.
36. INT-03 GDPR: svrha po podatku, čuvanje, brisanje s testom, DPA, DPIA. Stanje: nije gotovo.
37. INT-04 Dnevnik pristupa vidljiv studentu, tko je gledao rad i kada. Stanje: djelomično.
38. INT-05 Rad bez ISVU-a i bez AAI-ja u demo načinu, izmišljeni podaci jasno označeni. Stanje: radi na stagingu kao demo.

## 9. Rizici i kako se vide rano

1. Partner status odbijen ili spor. Rani znak: odgovor aai@srce.hr na upit o uvjetima. Priprema: fakultet nositelj kao most, pisani pristanak.
2. Fakultet ne želi kreirati ISVU vjerodajnice trećoj strani. Rani znak: ISVU koordinator traži ugovor i DPA prije ikakvog pristupa. Priprema: paket dokumenata prije prvog sastanka.
3. Atribut matične ustanove ne dolazi u OIDC toku. Rani znak: Lab test. Priprema: scope kao pričuvni ključ, mapiranje po domeni.
4. Ista osoba, dva fakulteta, krivi profil na radu. Rani znak: test AAI-08. Priprema: rad vezan uz kolegij, ne uz trenutačni kontekst.
5. ISVU podaci zastarjeli, student nije na kolegiju. Rani znak: popis nespojenih ISVU-12 raste. Priprema: ručni upis kodom uz odobrenje nastavnika, zapis razloga.
6. IP adresa poslužitelja se mijenja i ISVU odbija zahtjeve. Rani znak: 403 ili tišina nakon deploya. Priprema: fiksna izlazna IP adresa prije produkcije.
7. Dnevni limit potrošen punim dohvaćanjem. Rani znak: 429. Priprema: sinkronizacija promjena, lokalna kopija, brojač zahtjeva po učilištu.
8. Prodaja obeća integraciju prije odobrenja. Rani znak: rečenica u prezentaciji bez riječi planirano. Priprema: pravilo iz točke 3, svaka prezentacija prolazi provjeru tvrdnji.

## 10. Pitanja za Srce i fakultet, za Danielovo odobrenje prije slanja

Za aai@srce.hr:
1. Može li privatni d.o.o. postati partner AAI@EduHr federacije, pod kojim uvjetima, uz koju dokumentaciju, naknadu i rok?
2. Smije li pilotni fakultet registrirati komercijalnu uslugu treće strane kao resurs vezan uz svoju ustanovu?
3. Je li OIDC prihvatljiv za ovu vrstu usluge ili se očekuje SAML, i što to mijenja za eduGAIN kasnije?
4. Koji atribut u OIDC toku nosi matičnu ustanovu i koji opsezi pokrivaju popis iz točke 4.4?
5. Koliko traje put Lab prema produkcijskom statusu i tko odobrava?
6. Može li davatelj usluge zatražiti višestupanjsku autentikaciju za administratorski pristup?

Za isvu@srce.hr:
7. Vrijedi li i dalje prag od tri učilišta za višeinstitucijski sustav i može li vlasnik biti privatni d.o.o.?
8. Koja dokumentacija ide uz preporuke učilišta i koliko evidencija traje?
9. Koje dozvoljene funkcije pokrivaju samo čitanje iz točke 6.5?
10. Je li spajanje studenta po AAI UID-u pouzdano za sva učilišta ili postoje iznimke?

Za pilotni fakultet:
11. Tko je ISVU koordinator i tko odobrava dozvoljene funkcije i IP raspon?
12. Tko je voditelj obrade za povijest pisanja i tko potpisuje DPA?
13. Želi li fakultet ikad pisanje ocjene u ISVU ili ostaje samo čitanje?

Ništa od ovoga ne slati bez Danielova izričitog odobrenja, po pravilu slanja pošte.

## 11. Odluke koje čekaju Daniela

1. Nositelj AAI resursa: Ductura partner federacije kao cilj, fakultet nositelj samo kao most, da ili ne.
2. Protokol: OIDC za pilot uz pripremu za SAML, da ili ne.
3. Minimalni atributi iz točke 4.4, bez OIB-a i adrese, da ili ne.
4. ISVU samo čitanje za pilot, pisanje tek u fazi 6 uz pisanu dozvolu, da ili ne.
5. Redoslijed faza 0 do 5 i vezanje uz HZZ i d.o.o. rokove.

## 12. Izvori

- https://wiki.srce.hr/pages/viewpage.action?pageId=287899875
- https://aaiedu.hr/registar-resursa
- https://www.aaiedu.hr/sheme/atributi
- https://www.aaiedu.hr/o-sustavu
- https://www.isvu.hr/api/dokumentacija/index.html
- https://www.isvu.hr/api/dokumentacija/upute.html
- https://www.isvu.hr/api/dokumentacija/informacije.html
- Lokalno: funkcije/pregled-implementacije-2026-12-23.md, funkcije/logika-fakultet-racun.md, funkcije/kako-ductura-mora-funkcionirati-detaljno.md, funkcije/zahtjev-dvostruka-verifikacija.md, funkcije/plan-do-kraja-2026-12-23.md, sastanci/dodatak-integracije-srce.md

## 13. Proširenje u krugovima, funkcije 39 do 98

Pravilo krugova: svaki krug je novo područje. Funkcija koja samo drugim riječima ponavlja raniju ne dobiva novi broj. Stanje je plan ako nije drukčije zapisano. Faze su one iz točke 7: 0 sada bez odobrenja, 1 formalizacija, 2 AAI Lab, 3 ISVU proba za jedan fakultet, 4 produkcijska AAI prijava za pilot, 5 ISVU produkcija i višeinstitucijski status, 6 pisanje i širenje tek uz dokaz i odluku.

### Krug 1: životni ciklus računa i studija

Zašto je novo: točke 1 do 38 opisuju ulaz u sustav, ne što se događa kad studij, ime ili pripadnost prestanu vrijediti.

39. ZIV-01 Promjena statusa studiranja iz ISVU-a, na primjer aktivan, mirovanje, ispisan, završen, s prijelaznim razdobljem koje fakultet odredi. Novi rad se ne otvara bez prava, započeti rad se ne briše sam. Faza 3 na probi, 5 u produkciji.
40. ZIV-02 Završetak studija i gubitak AAI računa: student prije gubitka pristupa izvozi vlastite radove i evidenciju predaje, fakultet zadržava ono što mu ugovor i rokovi čuvanja nalažu. Nema trajnog alumni pristupa tuđim kolegijima. Faza 4, pravilo se piše u fazi 1.
41. ZIV-03 Mirovanje, prekid i ispis: obustava novih predaja i upisa, čuvanje postojećeg, povratak u studij vraća pristup bez novog duplikata računa. Faza 3 i 5.
42. ZIV-04 Promjena imena, e-pošte ili korisničke oznake te spajanje duplikata samo uz dokaz matične ustanove i zapis tko je spojio, kada i zašto. Povijest pisanja se ne prepisuje. Faza 2 na Lab računima, 4 u pilotu.
43. ZIV-05 Vanjski mentor, član povjerenstva ili gost iz gospodarstva bez AAI računa: poziv samo na jedan rad ili kolegij, s istekom, bez pristupa popisu studenata i bez studentskih podataka iz ISVU-a. ORCID ili NIAS nisu zamjena bez posebne Danielove i fakultetske odluke. Faza 6, ne za pilot.
44. ZIV-06 Student na razmjeni i strani student: matična ustanova iz AAI atributa nije isto što i fakultet domaćin kolegija. Kontekst rada određuje kolegij domaćina, profil se ne preuzima od strane ustanove bez mapiranja. Faza 2 test, 4 pilot ako takav student postoji.

Granica kruga: Ductura ne odlučuje tko je student. To odlučuju matična ustanova kroz AAI i fakultet kroz ISVU. Ductura samo provodi posljedicu i ostavlja zapis.

### Krug 2: uloge i ovlasti u detalju

Zašto je novo: pripadnost student ili nastavnik iz točke 4.4 nije dovoljna za stvarne ovlasti na kolegiju, radu i fakultetu.

45. OVL-01 Matrica uloga po fakultetu i kolegiju: student, nastavnik, mentor, su-mentor, povjerenstvo, administrator ustanove, administrator Ducture. Svaka radnja ima dopuštenu ulogu, ne samo skriveni gumb. Faza 0.
46. OVL-02 Delegirani administrator fakulteta upravlja samo svojim fakultetom, kolegijima i mapiranjem. Ne vidi drugi fakultet i ne dodjeljuje globalne ovlasti. Faza 0, uključivanje u fazi 4.
47. OVL-03 Zamjena nastavnika, su-mentor i član povjerenstva dobivaju vremenski ograničen pristup točno određenim radovima. Istek ukida pristup sam, produljenje je nova odluka. Faza 0, pilot faza 4.
48. OVL-04 Student asistent i demonstrator: pristup materijalima i zadacima koje nastavnik odredi, bez ocjena, bez evidencije pisanja drugih studenata i bez izvoza. Faza 0.
49. OVL-05 Izvanredni administratorski pristup, takozvani break-glass: razlog unaprijed, kratko trajanje, dvostruka verifikacija, zapis vidljiv fakultetu i automatsko ukidanje. Danielov pristup nije iznimka od zapisa. Faza 1 pravilo, 4 provedba.
50. OVL-06 Tromjesečni pregled ovlasti: popis neaktivnih administratora, istekao pristup i uloge bez vlasnika, izvještaj fakultetu i ukidanje onoga što fakultet ne potvrdi. Faza 5, ručno od faze 4.

Granica kruga: ISVU koordinator fakulteta nije automatski administrator Ducture, a nastavnik na predmetu nije automatski mentor svakog završnog rada. Ovlast dolazi iz odnosa prema kolegiju ili radu.

### Krug 3: Merlin i Moodle LTI

Zašto je novo: AAI rješava tko je osoba, ISVU što je službeno upisano, a Merlin gdje nastava već živi. Javni izvori Srca navode da Merlin na Moodleu ima LTI vanjske alate na razini e-kolegija. To nije odobrenje za Ducturu, nije dogovor sa Srcem i nije gotova integracija.

51. MER-01 LTI 1.3 pokretanje iz Merlina: nastavnik ili student otvara Ductura zadaću iz e-kolegija, Ductura provjerava potpisani token i mapira kontekst Merlina na kolegij Ducture. Prijava i dalje ne traži AAI lozinku u Ducturi. Faza 6, prototip izvan produkcije tek uz Danielovu odluku.
52. MER-02 Deep Linking: nastavnik u Merlinu odabire ili stvara Ductura zadaću i vraća poveznicu u e-kolegij, bez ručnog kopiranja adresa i šifri. Faza 6.
53. MER-03 Names and Role Provisioning, popis sudionika e-kolegija iz Merlina, samo za usporedbu i rano otkrivanje razlike. Službeni upis i dalje dolazi iz ISVU-a, Merlin popis ne nadjačava ISVU. Faza 6.
54. MER-04 Assignment and Grade Services, povrat bodova i komentara u Merlinov imenik ocjena nakon potvrde nastavnika. To nije pisanje u ISVU i ne smije se tako prodavati. Faza 6.
55. MER-05 Prikaz unutar Merlina i izvan njega: ugrađeni prikaz, kolačići treće strane, blokirano ugrađivanje i mobilni preglednik moraju imati radni izlaz u novu karticu bez gubitka teksta. Faza 6, test pristupačnosti prije ikakvog obećanja.
56. MER-06 Kopiranje e-kolegija u novu akademsku godinu: poveznica se može prenijeti, studenti, radovi, ocjene i evidencija pisanja ne prenose se sami. Faza 6.

Granica kruga: svaki fakultet i svaki nastavnik ne koriste Merlin jednako, a neki koriste vlastiti Moodle ili drugi sustav. LTI je standard, Merlin je jedna instanca. Graditi LTI općenito, testirati na Merlinu samo ako Srce ili fakultet to dopusti.

### Krug 4: dublji ISVU podaci, samo gdje pomažu pisanju

Zašto je novo: točka 6.5 nabraja pilotni minimum. Ovaj krug razdvaja kasnije korisne resurse od onih koje Ductura ne smije dirati.

57. ISV-16 Studijski program, ECTS, razina i vrsta studija te preduvjeti predmeta kao kontekst za predložak i očekivanja rada. Ductura ne odlučuje ima li student pravo upisa. Faza 5.
58. ISV-17 Akademski kalendar i ispitni rokovi samo kao prikaz datuma vezanih uz kolegij i zadaću. Nema prijave ispita, odjave ispita ni obavijesti na ispitnom roku iz Ducture. Faza 5, samo čitanje i samo ako fakultet traži.
59. ISV-18 Rješenje o upisu predmeta bez ispunjenja preduvjeta, resurs dodan u ISVU API u srpnju 2026. prema javnoj dokumentaciji, samo kao oznaka da iznimku objašnjava referada. Ductura iz toga ne zaključuje ništa o sposobnosti studenta. Faza 5, vjerojatno nikad ako fakultet ne nađe namjenu.
60. ISV-19 Poslijediplomski i doktorski završni rad odvojeno od prijediplomskog i diplomskog: mentor, povjerenstvo, jezik, naslov i odluka o temi, uz stroži pristup jer je rad često neobjavljen. Faza 5.
61. ISV-20 Šifrarnici i višejezični nazivi ustroja, zvanja i organizacijskih jedinica, uključujući engleski naziv gdje ISVU to daje, za prikaz bez ručnog prijevoda fakulteta. Faza 3 na probi.
62. ISV-21 HAL v2 linkovi, paginacija i nepoznata polja: klijent prati linkove iz odgovora, ne slaže adrese napamet, ignorira novo polje bez pada i ima test ugovora koji javlja promjenu sheme prije produkcije. Faza 0 s lažnim odgovorima, 3 na probi.

Granica kruga: financije, školarine, slika studenta, razredbeni kandidati, zdravstveni i socijalni podaci i evidencija ispita ostaju izvan Ducture. Novi resurs u ISVU API-ju nije razlog da ga Ductura traži.

### Krug 5: sigurnost same integracije

Zašto je novo: točke 4.5 i 6.4 govore o prijavi i limitima, ne o tome kako se tajne, tokeni i incidenti čuvaju kroz godine.

63. SIG-01 OIDC provjera u cijelosti: state, nonce, PKCE, potpis, izdavatelj, primatelj i istek tokena, uz osvježavanje javnih ključeva kad se rotiraju. Neuspjela provjera znači odbijanje, ne tihi prolaz. Faza 0 i 2.
64. SIG-02 Tajne u tajnom spremištu: OIDC client secret i ISVU Basic lozinka po učilištu, rotacija bez zastoja, pristup samo poslužitelju koji ih treba i nikad u zapisima, repozitoriju ili poruci. Faza 1 pravilo, 3 provedba.
65. SIG-03 Stabilan izlazni put prema ISVU-u: fiksna izlazna IP adresa ili posrednik, TLS, popis dopuštenih redirect adresa za AAI i potpuno odvojene tajne i adrese za probu, staging i produkciju. Faza 3.
66. SIG-04 Signal višestupanjske autentikacije, na primjer REFEDS MFA profil kroz acr tvrdnju ako ga AAI@EduHr isporučuje, za administratorske i osjetljive radnje. Ductura ne tvrdi da je MFA obavljen ako signal nije provjeren. Za provjeru kod Srca. Faza 2.
67. SIG-05 Sigurnosni kontakt i postupak za kompromitiran federirani račun po uzoru na Sirtfi: kome se javlja matična ustanova, kako se sesije ukidaju, koji se zapisi čuvaju i što se ne dijeli. Faza 1, vježba prije faze 4.
68. SIG-06 Provjera sigurnosti prije pilota i redovito poslije: penetracijsko testiranje opsega prijave i izolacije fakulteta, skeniranje ovisnosti, popis komponenti, javna adresa za prijavu ranjivosti i rok popravka po težini. Faza 1 priprema, 4 prije pravih studenata.

Granica kruga: sigurnosni certifikat, Sirtfi oznaka i MFA signal ne smiju se isticati dok nisu stvarno postignuti i provjereni. Papir bez testa nije dokaz.

### Krug 6: privatnost i prava osobe u detalju

Zašto je novo: funkcija 36 traži GDPR u jednoj rečenici. Ovaj krug rastavlja tko odlučuje, koliko se čuva i kako osoba ostvaruje prava.

69. PRI-01 Pravna osnova i uloge po svrsi: za nastavu i evidenciju pisanja fakultet je u pravilu voditelj obrade, Ductura izvršitelj. Za vlastiti račun, podršku i sigurnosne zapise Ductura može biti voditelj. Svaka svrha ima svoju osnovu, pristanak studenta nije osnova za obveznu nastavu. Faza 1, pravna provjera obavezna.
70. PRI-02 Procjena učinka na zaštitu podataka, DPIA, prije pilota, uz savjet službenika za zaštitu podataka fakulteta. AZOP navodi da se procjena radi prije obrade i da visok rizik koji ostane traži prethodno savjetovanje. Povijest pisanja je upravo vrsta obrade koju treba opisati, ne sakriti. Faza 1.
71. PRI-03 Prava studenta i nastavnika: pristup vlastitim podacima, izvoz, ispravak kroz izvorni sustav kad je podatak iz AAI-ja ili ISVU-a, prigovor i brisanje gdje rok čuvanja to dopušta, s rokom odgovora i zapisom odluke. Faza 1 postupak, 4 provedba.
72. PRI-04 Rokovi čuvanja po vrsti podatka odvojeno: AAI atributi, ISVU kopija, povijest pisanja, predani rad, dnevnik pristupa, sigurnosni zapisi i sigurnosne kopije. Istek roka briše ili anonimizira, s testom brisanja. Faza 1 odluka fakulteta, 4 provedba.
73. PRI-05 Podizvršitelji, mjesto obrade u Europskoj uniji, prijenos izvan Unije i izričita zabrana treniranja modela na studentskim radovima i povijesti pisanja. Promjena podizvršitelja najavljuje se fakultetu prije, ne poslije. Faza 1.
74. PRI-06 Povreda osobnih podataka: lanac obavijesti od Ducture prema fakultetu bez odgađanja, fakultet prema AZOP-u u zakonskom roku od 72 sata kad je to potrebno, evidencija i vježba s lažnim incidentom. Faza 1, vježba prije faze 4.

Granica kruga: ovaj dokument nije pravni savjet. Uloge, osnove i rokovi potvrđuju se s fakultetom i pravnikom prije potpisa. Studentu se ne obećava brisanje onoga što fakultet mora čuvati.

### Krug 7: operacije, podrška i izlazak

Zašto je novo: integracija koja radi na dan pokretanja može pasti na dan roka predaje, na početku semestra ili na dan kad fakultet odlazi.

75. OPS-01 Stanje ovisnosti vidljivo administratoru: AAI, ISVU proba, ISVU produkcija i kasnije Merlin, svaki sa zadnjim uspjehom, zadnjom pogreškom i jasnom porukom korisniku što i dalje radi. Faza 3.
76. OPS-02 Pad AAI-ja na dan roka: pisanje već prijavljenih se nastavlja, nove prijave čekaju, rok produžuje nastavnik ili fakultet, ne Ductura sama. Nema zaobilazne lozinke, nema prijave tuđim računom. Faza 4, postupak napisan u fazi 1.
77. OPS-03 Vršna opterećenja na početku semestra, upisima i rokovima: test opterećenja prijave i sinkronizacije, red čekanja za ISVU pozive i pravilo da sinkronizacija nikad ne troši dnevni limit potreban nastavi. Faza 3 i 5.
78. OPS-04 Praćenje promjena ISVU API-ja i AAI konfiguracije: novosti, mailing lista api@srce.hr kad pristup bude odobren, regresijski test na probnom sustavu i najava fakultetima prije promjene koja mijenja ponašanje. Faza 3.
79. OPS-05 Podrška s jasnim vlasnikom problema: AAI lozinku i račun rješava matična ustanova, ISVU podatak i dozvole ISVU koordinator fakulteta, aplikaciju Ductura. Razina usluge, radno vrijeme i vrijeme odgovora pišu u ugovor, ne u prezentaciju. Faza 1.
80. OPS-06 Izlazak fakulteta: izvoz radova, evidencije i mapiranja u čitljivom obliku, ukidanje ISVU dozvola i vjerodajnica, ukidanje administratorskih uloga, povrat ili brisanje podataka i pisana potvrda. Faza 1 ugovorna klauzula, provedba kad zatreba.

Granica kruga: Ductura ne može obećati dostupnost Srca, fakultetskog imenika ni ISVU-a. Može obećati vlastito ponašanje kad oni padnu i to mora biti testirano.

### Krug 8: pristupačnost i iskustvo prijave

Zašto je novo: ispravan protokol može i dalje zaključati studenta ako je ekran pogreške nerazumljiv, mobilni tok pukne ili se tekst izgubi pri isteku sesije.

81. PRS-01 Pristupačnost toka prijave i pogrešaka po WCAG-u: tipkovnica, vidljiv fokus, čitač ekrana, kontrast i poruka koja ne ovisi samo o boji. Faza 0.
82. PRS-02 Hrvatski i engleski prikaz, dijakritike u imenima, sortiranje, format datuma i nazivi ustanova bez skraćivanja koje mijenja značenje. Engleski je uvjet i za eduGAIN smjer iz funkcije 18. Faza 0 hrvatski, 6 engleski u cijelosti.
83. PRS-03 Duboka poveznica nakon prijave vraća studenta na zadaću s koje je krenuo, a istek sesije ne briše nezapisani tekst. Ponovna prijava nastavlja isti rad, ne stvara kopiju. Faza 0, test u fazi 2.
84. PRS-04 Dijeljeno računalo u laboratoriju i knjižnici: vidljiva odjava, upozorenje o tuđoj sesiji i kraći automatski istek za administratorske i osjetljive ekrane. Faza 0.
85. PRS-05 Mobilna prijava: preusmjeravanje na AAI i natrag u pregledniku telefona, prekid mreže usred toka i povratak iz druge aplikacije, testirano na malom ekranu jer Daniel i studenti žive na telefonu. Faza 0 i 2.
86. PRS-06 Razumljive poruke pogreške bez otkrivanja sigurnosnih detalja: što se dogodilo, što student može sam, kome se javlja i što ne treba slati podršci, na primjer lozinku. Faza 0.

Granica kruga: pristupačnost se ne dokazuje izjavom. Dokazuje se testom s tipkovnicom, čitačem ekrana i pravim mobilnim uređajem prije pilota.

### Krug 9: dokaz, analitika bez nadzora i susjedni sustavi

Zašto je novo: fakultet će tražiti dokaz da integracija radi i da je evidencija vjerodostojna, a ne samo da se student uspio prijaviti.

87. DOK-01 Pokazatelji kvalitete integracije: udio spojenih AAI i ISVU zapisa, starost sinkronizacije, neuspjeli zahtjevi po učilištu i vrijeme od dozvole do prvog uspješnog čitanja. Bez sadržaja radova. Faza 3.
88. DOK-02 Agregirani izvještaj fakultetu o korištenju i sinkronizaciji, uz prikrivanje malih skupina iz kojih bi se osoba mogla prepoznati. Nema rangiranja studenata po pisanju i nema prodaje podataka. Faza 5.
89. DOK-03 Otisak predanog rada, vremenski zapis i lanac čuvanja dokaza za žalbu i stegovni postupak: što je predano, kada, tko je gledao, što je izvezeno i je li paket mijenjan. Izvoz je cjelovit paket, ne slika ekrana. Faza 4, pravilo u fazi 1.
90. DOK-04 Dabar nakon obrane: prijenos metapodataka završnog rada prema institucijskom repozitoriju samo odlukom fakulteta i po njegovim pravilima objave. Ductura sama ne objavljuje rad javno i ne zaobilazi knjižnicu. Faza 6, nije odobreno ni dogovoreno.
91. DOK-05 ORCID i CroRIS povezivanje samo za nastavnika i mentora uz njegov pristanak, za prikaz istraživačkog identiteta. Ne traži se od studenata i nije uvjet prijave. Faza 6.
92. DOK-06 Usporedba među fakultetima samo uz izričit pristanak svakog fakulteta, anonimizirano i bez mogućnosti prepoznavanja ustanove koja nije pristala. Faza 6.

Granica kruga: analitika služi radu sustava i odluci fakulteta, ne nadzoru studenta izvan nastave. Svaki novi pokazatelj mora imati svrhu koju fakultet može objasniti studentu.

### Krug 10: ugovorno skaliranje i granice prema drugim sustavima

Zašto je novo: tehnički ispravna integracija može propasti na nabavi, cijeni ručnog rada, izlasku ili pogrešnom sustavu iz kojeg se vuku podaci.

93. UGO-01 Paket za javnu nabavu i sigurnosni upitnik fakulteta: opis obrade, podizvršitelji, sigurnosne mjere, dokazi testova, reference pilota i popis onoga što još nije gotovo. Isti paket za sve, bez izmišljanja po fakultetu. Faza 1.
94. UGO-02 Trošak integracije po fakultetu izračunat pošteno: partner status, ručni onboarding, podrška koordinatoru, fiksna IP adresa, testiranje i razina usluge. Tko plaća što piše prije potpisa, ručni rad se ne skriva u cijeni licence. Faza 1.
95. UGO-03 ISeVO granica: evidencijski sustav visokog obrazovanja na visokoobrazovanje.hr, s modulima za učilišta, programe, diplome, studente i zaposlenike, nije izvor kolegija za nastavu u Ducturi. Ductura ne šalje podatke u ISeVO bez obveze fakulteta ili MZOM-a i posebne odluke. Faza 6, vjerojatno nikad.
96. UGO-04 NIAS i e-Građani granica: javne usluge kroz NIAS dostavljaju OIB te ime i prezime, što je suprotno minimalnom skupu iz točke 4.4. Za studente se ne koristi. Samo ako Ductura ikad postane javna usluga i Daniel to odluči. Faza 6, vjerojatno nikad.
97. UGO-05 Vlastito sučelje Ducture prema fakultetu, API ili webhook za zadaće i rezultate, s ključevima po fakultetu, opsezima, limitima, verzijama i zapisom svakog poziva. Fakultet ne dobiva pristup bazi ni tuđim podacima. Faza 5.
98. UGO-06 Kontinuitet i arhiv: testirano vraćanje sigurnosne kopije mapiranja ustanova, konfiguracije i evidencije bez tajni u kopiji, te plan ako Srce promijeni uvjete, fakultet promijeni sustav ili Ductura prestane raditi. Faza 1 plan, 4 test vraćanja.

Granica kruga: ugovor ne smije obećati odobrenje Srca, rok treće strane ni funkciju iz faze 6 kao da je u pilotu. Svaka klauzula o integraciji navodi tko traži, tko odobrava i što se događa ako odobrenje ne dođe.

### Izvori za krugove 1 do 10, provjereni 24.12.2026.

- Merlin LTI vanjski alati na razini e-kolegija: https://wiki.srce.hr/download/attachments/133010964/Novosti_sustava_Moodle_4.4.pdf?api=v2
- ISVU API novosti, novi resursi srpanj 2026. i ograničenja: https://www.isvu.hr/api/dokumentacija/index.html
- ISVU HAL v2 dokumentacija: https://www.isvu.hr/api/dokumentacija/v2-hal/index.html
- Dabar kao višeinstitucijski sustav i dozvole samo čitanja, povijesni primjer: https://wiki.srce.hr/download/attachments/21004556/dabar-upute-isvu-v1.3.20151103.pdf?api=v2
- AAI@EduHr usluge i atributi hrEduPersonHomeOrg, hrEduPersonAffiliation i hrEduPersonUniqueID u praksi: https://www.aaiedu.hr/usluge/3907
- Hrčak prijava eduGAIN i ORCID kao primjer susjednog identiteta, ne kao Ducturin put: https://wiki.srce.hr/spaces/HRCAK/pages/292585679/Prijava+u+Hrčak+OJS+putem+AAI+eduGAIN+ili+ORCID+korisničkog+računa
- ISeVO moduli i uloge: https://dei.srce.hr/sites/default/files/2026-prezentacije/DE2026-isevo.pdf
- NIAS razine sigurnosti i set podataka OIB te ime i prezime: https://gov.hr/hr/cesta-pitanja/124
- AZOP procjena učinka na zaštitu podataka: https://azop.hr/procjena-ucinka/
- LTI Advantage usluge AGS, Deep Linking i NRPS: https://openedx.org/blog/lti-1-3-and-lti-advantage/
- Sirtfi i sigurnosni kontakt u federaciji: https://wiki.refeds.org/pages/viewpage.action?pageId=14417959

Napomena o izvorima: javni izvor da sustav postoji ne znači da Ductura smije ili može ući u njega. Za Merlin, Dabar, ISeVO i NIAS nema odobrenja, dogovora ni gotove integracije za Ducturu.

## 14. Zašto je prvi val stao na 98 funkcija

Napomena drugog vala, 24.12.2026.: ova točka ostaje zapis prvog vala. Istraživanje je ponovno otvoreno na Danielov zahtjev za još detaljnijim krugovima, a web provjera našla je područja koja prolaze četiri testa iz ove točke i ne ponavljaju funkcije 1 do 98. Kandidati odbačeni u ovoj točki ostaju odbačeni i nisu vraćeni pod drugim imenom. Novi krugovi su u točki 15, od broja 99 dalje.

Krug 11 je u prvom valu pokušan i odbačen. Kandidati su bili knjižnična posudba, studentska prehrana i dom, prijevoz, školarine i financije, raspored dvorana, e-potpis diplome, evidencija zaposlenika za plaće, sport i zdravstvene usluge te dodatni AAI atributi poput adrese, mobilnog broja i datuma rođenja.

Svaki kandidat pao je na barem jednom od četiri testa:

1. Korisnik i odluka: nema fakultetske odluke ni Danielove odluke da Ductura to radi. Pisanje, mentoriranje i evidencija nastanka rada ne traže posudbu, prehranu ni plaće.
2. Izvor podataka: za većinu nema javno dokumentiranog pristupa za treću stranu, a izmišljanje pristupa bilo bi neistinito.
3. Novo bez ponavljanja: dodatni atributi ponavljaju točku 4.4 i krše minimalni skup. Raspored dvorana i ispitni rokovi ponavljaju funkciju 58. E-potpis diplome ponavlja Dabar i ISeVO granice iz funkcija 90 i 95.
4. Faza i granica: kandidat se ne može pošteno staviti ni u fazu 6 bez obećanja koje nitko nije dao i koje bi odvuklo pilot.

Zato je u prvom valu daljnje širenje bilo ponavljanje ili izmišljanje opsega. Drugi val nije vratio ove kandidate, nego je našao druga područja s javnim izvorom, korisnikom i fazom, u točki 15.

Stanje ostaje isto kao u točki 3: produkcijska AAI prijava nije odobrena ni gotova, bez d.o.o. Ductura ne može sama registrirati resurs, ISVU za pilot ide vjerodajnicom po učilištu, a Merlin nije odobren ni gotov.

## 15. Drugi val krugova, funkcije 99 do 158

Pravilo je isto kao u točki 13: svaki krug je novo područje, funkcija koja drugim riječima ponavlja raniju ne dobiva novi broj, stanje je plan ako nije drukčije zapisano, a faze su one iz točke 7. Granice iz točke 3 vrijede za svaki krug: produkcijska AAI prijava nije odobrena ni gotova, bez d.o.o. nema samostalne registracije resursa ni zahtjeva za partner status, ISVU pristup ne postoji bez dozvole učilišta ili evidencije višeinstitucijskog sustava, a Merlin, Dabar, ISeVO, NIAS i ostali susjedni sustavi nisu odobreni ni gotovi za Ducturu. Javni izvor da standard ili sustav postoji nije odobrenje za Ducturu.

### Krug 11: otkrivanje ustanove i aktivacija po matičnoj ustanovi

Zašto je novo: funkcije 1 do 17 pretpostavljaju da student nekako dođe do prijave svoje ustanove i da atributi stignu. U federaciji to su dva zasebna koraka: odabir davatelja identiteta, takozvani discovery ili WAYF, i otpuštanje atributa od strane svake matične ustanove. Registracija resursa sama ne jamči da svaka ustanova otpušta traženi skup.

99. DIS-01 Odabir matične ustanove prije prijave: pretraživ popis uključenih ustanova s hrvatskim nazivima i kraticama, zadnji odabir zapamćen samo na uređaju korisnika i jasan izlaz za osobu čije ustanove nema na popisu. Popis ne sadrži ustanove koje nisu aktivirane, da student ne završi u slijepoj ulici. Faza 0 sučelje na lažnim podacima, 2 na Labu, 4 u pilotu.
100. DIS-02 Poveznica fakulteta s unaprijed odabranom ustanovom, takozvani IdP hint: poveznica s web stranice fakulteta, iz Merlina ili QR koda na predavanju preskače odabir ustanove, ali ne preskače AAI prijavu i ne upisuje studenta ni na koji kolegij sama od sebe. Faza 0, uključivanje u fazi 4.
101. DIS-03 Aktivacija po matičnoj ustanovi: za svaku ustanovu zapisano je otpušta li tražene atribute, tko je kontakt u ustanovi, kada je zadnji put provjereno i koji atributi nedostaju. Ustanova bez aktivacije vidi poruku iz funkcije 7, ne tuđi fakultet i ne polovičnu prijavu. Faza 2 popis, 4 provedba po pilotnom fakultetu, 5 skaliranje.
102. DIS-04 Probni račun po ustanovi: dogovoreni testni student i testni nastavnik svake uključene ustanove, provjera prijave prije početka semestra i nakon svake promjene u imeniku ustanove. Testni račun ne vidi prave radove. Faza 2 na Labu, 4 prije pilota.
103. DIS-05 Javni popis uključenih ustanova i stanja aktivacije, bez podataka o osobama: fakultet prije potpisa vidi je li njegova ustanova već aktivirana, što nedostaje i koliko je koraka do prvog studenta. Popis ne tvrdi da je ustanova korisnik Ducture dok ugovor ne postoji. Faza 4, tekst se priprema u fazi 1.
104. DIS-06 Pogrešan odabir ustanove: student koji odabere ustanovu na kojoj nema račun dobiva uputu da odabere matičnu ustanovu koja mu je izdala račun, bez otkrivanja postoji li račun negdje drugdje i bez stvaranja drugog Ductura računa. Faza 0, test u fazi 2.

Granica kruga: Ductura ne vodi imenik ustanova umjesto Srca i ne odlučuje koja ustanova smije otpuštati atribute. To rade matična ustanova i federacija. Ductura samo bilježi stanje aktivacije i ne prodaje neaktiviranu ustanovu kao uključenu.

### Krug 12: kategorije entiteta, metapodaci i pseudonimni identifikatori

Zašto je novo: točka 4.4 bira atribute, ali ne kaže kako davatelji identiteta u federaciji odlučuju otpuštanje na veliko. Za to postoje REFEDS kategorije entiteta: Research and Scholarship, Data Protection Code of Conduct v2 te Anonymous, Pseudonymous i Personalized Access, svaka s definiranim skupom atributa i zahtjevima za metapodatke i obavijest o privatnosti. Ductura treba ime i pripadnost, pa anonimni i pseudonimni skup sami nisu dovoljni, ali mehanizam odlučuje koliko ručnog dogovaranja po ustanovi treba.

105. KAT-01 Odluka o kategoriji entiteta za SAML smjer: Personalized Access ili Research and Scholarship uz Code of Conduct v2, prema tome što AAI@EduHr i eduGAIN stvarno podržavaju. Za provjeru kod Srca, ne pretpostavljati da kategorija postoji u hrvatskoj federaciji zato što postoji u REFEDS-u. Faza 2 pitanje, 6 provedba uz SAML iz funkcije 18.
106. KAT-02 Metapodaci usluge kao proizvod: naziv, opis, logotip, kontakti za podršku i sigurnost te adresa obavijesti o privatnosti na hrvatskom i engleskom, održavani na jednom mjestu i usklađeni s Registrom resursa. Student na ekranu prijave vidi tko traži podatke i zašto. Faza 1 tekstovi, 2 upis, 4 objava.
107. KAT-03 Pseudonimni identifikator uz osobni: pairwise-id ili subject-id, gdje ih federacija isporučuje, za analitiku i zapise koji ne trebaju ime, dok osobni ključ ostaje za nastavu i spajanje s ISVU-om. Pseudonim se ne koristi za zaobilaženje prava osobe iz kruga 6. Faza 6, samo ako ga AAI@EduHr ili eduGAIN stvarno isporučuje.
108. KAT-04 Razina osiguranja identiteta, eduPersonAssurance i REFEDS Assurance Framework: zapisano je koliko je matična ustanova sigurna tko je osoba i kako je račun izdan, pa se slabije osiguran račun ne tretira jednako za administratorske ovlasti. Za provjeru isporučuje li AAI@EduHr taj atribut. Faza 2 provjera, 4 pravilo za administratore.
109. KAT-05 Osvježavanje i potpisivanje metapodataka federacije: automatsko preuzimanje, provjera potpisa i roka valjanosti, alarm kad osvježavanje stane i postupak kad ustanova promijeni adresu davatelja identiteta. Zastarjeli metapodaci ne smiju tiho odbijati studente na dan roka. Faza 6 uz SAML, načelo se testira u fazi 2.
110. KAT-06 Zahtjev atributa u metapodacima točno jednak minimalnom skupu iz točke 4.4: svaki traženi atribut ima namjenu, nijedan se ne traži za svaki slučaj, a uklanjanje atributa iz proizvoda uklanja ga i iz zahtjeva. Faza 1 priprema, 2 upis.

Granica kruga: kategorija entiteta nije certifikat ni odobrenje Srca. Dok Srce ne potvrdi što AAI@EduHr podržava, ovo je priprema za SAML i eduGAIN smjer, ne tvrdnja u prodaji i ne zamjena za partner status.

### Krug 13: svježa autentikacija, registracija drugog faktora i federirana odjava

Zašto je novo: funkcija 63 provjerava token, funkcija 64 čuva tajne, a funkcija 10 govori o odjavi iz Ducture. Ovaj krug govori o tri druge stvari: koliko je prijava svježa kad se radi osjetljiva radnja, koliko traje da administrator uopće dobije drugi faktor u AAI sustavu i što se događa sa sesijom kad se osoba odjavi drugdje. Javne upute Srca kažu da se vjerodajnica drugog stupnja registrira kroz MojAAI@EduHr i da je odobrava ovlaštena osoba matične ustanove nakon osobne identifikacije, osim za vjerodajnice visokog stupnja sigurnosti poput eOsobne iskaznice.

111. SVJ-01 Svježa prijava za osjetljivu radnju: izvoz evidencije, promjena ocjene i brisanje traže prijavu ne stariju od granice koju fakultet odredi, kroz prompt=login ili max_age i provjeru auth_time u tokenu, ako ih AAI@EduHr podržava. Za provjeru na Labu. Faza 2 test, 4 pilot. Nadopunjuje funkciju 13, ne ponavlja je: funkcija 13 je potvrda u Ducturi, ovo je svježina federirane prijave.
112. SVJ-02 Provjera načina autentikacije u tokenu, acr i amr tvrdnje: Ductura bilježi je li drugi faktor stvarno obavljen i kojom metodom, a ne vjeruje samom zahtjevu. Ako tvrdnje ne stižu, osjetljiva radnja traži Ducturin drugi faktor iz funkcije 12. Faza 2.
113. SVJ-03 Registracija drugog faktora kao rok u onboardingu administratora: popis tko od administratora fakulteta ima registriranu vjerodajnicu drugog stupnja, uputa za MojAAI@EduHr i osobnu identifikaciju u matičnoj ustanovi te pričuvni administrator dok prvi ne završi registraciju. Pilot ne kreće s jedinim administratorom bez drugog faktora. Faza 1 priprema, 4 provedba.
114. SVJ-04 Odjava koja završava i federiranu sesiju, RP-initiated logout: odjava iz Ducture nudi i odjavu s AAI sesije, s jasnom porukom da se time zatvara prijava i za druge usluge u istom pregledniku. Za provjeru podržava li AAI@EduHr end_session adresu. Faza 2 test, 4 pilot.
115. SVJ-05 Obavijest o odjavi drugdje, back-channel logout: kad se osoba odjavi na AAI strani ili joj matična ustanova ukine račun, Ductura prima potpisanu obavijest i gasi vlastite sesije te osobe. Ako AAI@EduHr to ne podržava, sesije Ducture ostaju kratke i to se zapisuje kao poznata granica. Faza 2 provjera, 4 provedba ako postoji.
116. SVJ-06 Bez dugotrajnih tokena osvježavanja za studente: pristupni tokeni kratki, nema offline_access opsega, a produženje sesije ide kroz novu federiranu prijavu, ne kroz tiho obnavljanje u pozadini. Iznimka za poslužiteljske poslove sinkronizacije ne koristi studentski token. Faza 0 pravilo, 2 test.

Granica kruga: Ductura ne registrira drugi faktor umjesto matične ustanove i ne može ubrzati osobnu identifikaciju. Rok registracije je dio plana pilota, ne iznenađenje na dan pokretanja.

### Krug 14: hijerarhija sveučilište i sastavnica te pokrivenost izvan AAI i ISVU

Zašto je novo: mapiranje iz funkcije 5 pretpostavlja da matična ustanova jest fakultet. U stvarnosti račun može izdati sveučilište za više sastavnica, sastavnica može imati vlastiti imenik, a dio visokih učilišta uopće nije u ISVU-u: Srce navodi da ISVU koristi 110, po novijem priopćenju 119 visokih učilišta s oko 140.000 studenata, što nije svako učilište u Hrvatskoj, a cilj Ducture je 400 fakulteta i šire. Prodaja mora znati u kojem režimu radi svako učilište prije potpisa.

117. POK-01 Hijerarhija ustanova u mapiranju: sveučilište, sastavnica, odsjek i katedra kao razine, s pravilom koja razina određuje profil aplikacije i koja razina određuje kolegij. Atribut matične ustanove sam ne mora razlikovati dvije sastavnice istog sveučilišta. Faza 0 model, 2 potvrda na Lab i pravim primjerima.
118. POK-02 Zajednički imenik više sastavnica: kad više fakulteta dijeli davatelja identiteta, kontekst se određuje iz pripadnosti, organizacijske jedinice ili ISVU upisa, ne iz domene e-pošte. Ako se fakultet ne može utvrditi, student bira među sastavnicama na kojima je upisan, a izbor se zapisuje. Faza 2 test, 4 pilot.
119. POK-03 Provjera pokrivenosti prije prodaje: za svako učilište zapisano je ima li AAI@EduHr imenik, koristi li ISVU, tko je ISVU koordinator i koji režim rada iz toga slijedi. Provjera se radi iz javnih popisa i upita učilištu, ne iz pretpostavke. Faza 1, prije ponude.
120. POK-04 Režimi rada po učilištu, imenovani i ugovorni: AAI i ISVU, AAI bez ISVU uz ručni uvoz iz funkcije 31, ISVU bez AAI samo uz Danielovu odluku jer krši pravilo studenti samo AAI, te ni AAI ni ISVU kao demo ili odbijanje. Cijena i obećanja razlikuju se po režimu i pišu u ugovor. Faza 1.
121. POK-05 Učilište izvan Hrvatske bez AAI@EduHr i ISVU: identitet kroz eduGAIN ili federaciju te države, kolegiji ručnim uvozom ili vlastitim sučeljem učilišta, bez tvrdnje da hrvatski postupak vrijedi drugdje. Faza 6.
122. POK-06 Promjena ustroja: spajanje, razdvajanje ili preimenovanje sastavnice, nova šifra ustanove i prijelaz mapiranja bez gubitka radova i bez spajanja dvaju fakulteta u jedan profil. Stara šifra ostaje u zapisu kao povijest. Faza 5.

Granica kruga: broj učilišta u ISVU-u i AAI sustavu mijenja se i provjerava se za svako učilište posebno. Ductura ne tvrdi da svaki fakultet ima AAI račun i ISVU podatke dok to za taj fakultet nije provjereno.

### Krug 15: ISVU identifikatori, paralelni studij i korekcije podataka

Zašto je novo: točka 6.5 nabraja resurse, ali ne imenuje ključeve kojima se ti resursi adresiraju. Javna dokumentacija ISVU REST API-ja pokazuje da se student adresira JMBAG-om u adresi resursa, da postoji polje elektroničkog identiteta, resurs prelaska studenta na drugo visoko učilište i paralelni studij kao oznaka. Uz to, sinkronizacija iz funkcije 28 ne kaže što se događa kad ISVU podatak naknadno ispravi ili obriše.

123. IDK-01 JMBAG kao tehnički ključ ISVU resursa, ne kao podatak za prikaz: Ductura ga drži samo gdje ga API traži za adresiranje, ne prikazuje ga studentu ni nastavniku, ne traži ga od studenta u obrascu i ne koristi ga kao lozinku ni kao javni identifikator rada. Faza 3 na probi, pravilo se piše u fazi 1.
124. IDK-02 Šifra visokog učilišta u adresi API-ja i oznaka osobe za nastavnika: mapiranje šifre učilišta na fakultet u Ducturi i oznake osobe na mentora, s provjerom da šifra pripada istom učilištu kao vjerodajnica. Pogrešna šifra znači odbijanje, ne čitanje tuđih podataka. Faza 3.
125. IDK-03 Paralelni studij: isti student na dva studija istog učilišta ima dva konteksta upisa, a rad pripada kolegiju i studiju tog kolegija. Spajanje u jedan kontekst zabranjeno je bez odluke fakulteta. Faza 3 test na probi, 5 produkcija.
126. IDK-04 Prelazak studenta na drugo visoko učilište: resurs prelaska koristi se samo kao signal da se matična ustanova promijenila, radovi ostaju vezani uz fakultet na kojem su nastali, a prijenos evidencije na novo učilište traži odluku obaju učilišta. Faza 5.
127. IDK-05 Brisanje i korekcija u izvoru, takozvani tombstone zapis: kad ISVU ukloni upis, kolegij ili osobu, Ductura označava zapis uklonjenim s datumom i razlogom iz sinkronizacije, ne briše predani rad i ne ostavlja studenta upisanim zauvijek. Povratak zapisa vraća pristup bez duplikata. Faza 0 s lažnim odgovorima, 3 na probi.
128. IDK-06 Retroaktivna korekcija: ispravak upisa, mentora ili roka koji vrijedi unatrag ne prepisuje povijest pisanja ni datum predaje. Ductura prikazuje ispravljeni službeni podatak i zadržava zapis što je vrijedilo u trenutku predaje. Faza 3 i 5.

Granica kruga: JMBAG, OIB i drugi brojčani identifikatori ne postaju novi minimalni skup. Koriste se samo unutar ISVU poziva gdje ih API zahtijeva, a svako širenje traži obrazloženje kao u točki 4.4.

### Krug 16: prijelaz akademske godine i život kolegija

Zašto je novo: funkcije 24 i 25 govore o kolegijima i upisu u jednoj godini, a funkcija 56 o kopiranju e-kolegija u Merlinu. Ništa ne govori o prijelazu godine u ISVU režimu: novi upisni listovi, nova izvedba istog predmeta, ponavljač i arhiviranje završenog kolegija. To je trenutak kad sinkronizacija najlakše pomiješa dvije generacije.

129. GOD-01 Prijelaz akademske godine kao planirani postupak: datum prelaska po fakultetu, zamrzavanje starog upisa, učitavanje novog, provjera brojeva prije i poslije i zapis tko je prijelaz odobrio. Prijelaz se ne događa sam u ponoć bez provjere. Faza 3 vježba na probi, 5 produkcija.
130. GOD-02 Isti predmet, nova izvedba: kolegij nove godine je novi zapis povezan s istim predmetom, s novim studentima, rokovima i rubrikom koju nastavnik potvrdi. Radovi prošle godine ne sele se u novi kolegij. Faza 0 model, 3 sinkronizacija.
131. GOD-03 Ponavljač predmeta: student koji ponovno upisuje predmet dobiva novi pokušaj i novi rad, stari rad i stara ocjena ostaju vidljivi samo ovlaštenima po pravilima fakulteta, a nastavnik vidi da je riječ o ponavljanju samo ako fakultet to želi prikazati. Faza 5.
132. GOD-04 Arhiviranje završenog kolegija: nakon roka koji fakultet odredi kolegij postaje samo za čitanje, izvoz se radi prije arhiviranja, a brisanje ide po rokovima iz funkcije 72, ne po datumu sinkronizacije. Faza 4 pravilo, 5 provedba.
133. GOD-05 Promjena izvođača usred godine: novi nastavnik preuzima kolegij s zapisom prijenosa, stari gubi pristup radovima osim ako fakultet odluči drukčije, a studenti vide tko im je sada mentor. Faza 4.
134. GOD-06 Upis u tijeku semestra i naknadni upis predmeta: student upisan nakon početka nastave dobiva pristup od datuma upisa, rokovi koji su prošli rješava nastavnik, a Ductura ne izmišlja produženje. Faza 3 i 5.

Granica kruga: akademski kalendar i upisni rokovi pripadaju fakultetu i ISVU-u. Ductura provodi prijelaz, ne određuje ga i ne pomiče rokove predaje sama.

### Krug 17: mobilnost, europski identifikator studenta i regija

Zašto je novo: funkcija 44 govori o studentu na razmjeni i kontekstu domaćina. Ovaj krug govori o identifikatoru koji mobilnost prati kroz sustave: European Student Identifier, ESI, koji matično učilište generira i otpušta kao atribut schacPersonalUniqueCode pri prijavi na usluge Erasmus Without Paper kroz eduGAIN, te o federacijama regije, poput slovenske ArnesAAI u eduGAIN-u. To je put širenja izvan Hrvatske, ne pilotni posao.

135. MOB-01 ESI kao dodatni identifikator mobilnog studenta, samo ako ga matično učilište otpušta i fakultet domaćin ga traži: koristi se za spajanje dolaznog studenta s njegovim zapisom mobilnosti, ne zamjenjuje AAI račun i ne traži se od studenata koji nisu u mobilnosti. Faza 6.
136. MOB-02 Granica prema Erasmus Without Paper: Ductura ne postaje sustav za ugovore o učenju, nominacije ni prijepise ocjena. Ako fakultet ikad traži razmjenu tih podataka, to je zasebna integracija i zasebna Danielova odluka. Faza 6, vjerojatno nikad.
137. MOB-03 Dolazni student s eduGAIN prijavom: prijava računom stranog učilišta, kontekst kolegija domaćina, ime i pripadnost iz atributa stranog davatelja identiteta i jasan zapis da službeni upis i dalje vodi domaćin u ISVU-u ili svom sustavu. Faza 6 uz SAML iz funkcije 18.
138. MOB-04 Združeni studij dvaju učilišta: student ima dvije matične ustanove i dva konteksta, rad pripada kolegiju i učilištu koje kolegij izvodi, a pravila AI razine i rubrike dolaze od izvođača kolegija, ne od druge ustanove. Faza 5, test s lažnim računima u fazi 0.
139. MOB-05 Regija kroz eduGAIN prije zasebnih integracija: Slovenija i druge države s federacijom u eduGAIN-u dolaze kroz isti SAML modul, svaka država sa svojim pravilima atributa i jezikom. Zasebna integracija po državi radi se samo ako eduGAIN put ne radi. Faza 6.
140. MOB-06 Jezik i pravila domaćina za mobilnog studenta: sučelje na jeziku koji student odabere, ali predložak, citiranje i AI pravila kolegija domaćina, s prijevodom pravila koji odobrava fakultet, ne strojnim prijevodom bez provjere. Faza 6, hrvatski i engleski dio u fazi 4.

Granica kruga: ESI i eduGAIN ne otvaraju hrvatski pilot i ne mijenjaju redoslijed faza. Bez SAML modula i engleskog sučelja nema mobilnosti kroz Ducturu i to se tako govori.

### Krug 18: cjeloživotno obrazovanje, mikrokvalifikacije i polaznici bez statusa studenta

Zašto je novo: sve funkcije do 140 pretpostavljaju studenta upisanog na studij. Fakulteti izvode i programe cjeloživotnog obrazovanja koji se po pravilnicima sveučilišta ne smatraju studijem, s polaznicima, evidencijom polaznika i izdanih isprava te mikrokvalifikacijama kao zapisom o ishodima učenja malog opsega. Polaznik može, ali ne mora imati AAI račun ni ISVU upis, a pisanje i evidencija nastanka rada trebaju i njemu.

141. CJO-01 Polaznik kao zasebna vrsta korisnika: nije student, nema upisni list i ne dobiva studentska prava, a pristup ima samo programu u koji je upisan i samo dok program traje. Faza 5, model u fazi 0.
142. CJO-02 Evidencija polaznika izvan ISVU studija: popis polaznika dolazi iz evidencije programa fakulteta ručnim uvozom ili sučeljem fakulteta, jasno označen izvorom, i ne miješa se s ISVU upisima. Faza 5.
143. CJO-03 Prijava polaznika: AAI račun ako ga polaznik ima kao zaposlenik ili student drugdje, inače poziv fakulteta s istekom kao za gosta iz funkcije 43, uz Danielovu odluku jer odstupa od pravila studenti samo AAI. Bez odluke, program bez AAI računa se ne prodaje. Faza 5, odluka u fazi 1.
144. CJO-04 Mikrokvalifikacija i ishodi učenja kao metapodaci programa: naziv, ishodi, opseg i razina iz evidencije fakulteta prikazuju se uz zadaću, a Ductura ne izdaje mikrokvalifikaciju ni potvrdu o završetku. Ispravu izdaje fakultet. Faza 6.
145. CJO-05 Završetak programa i istek pristupa polaznika: izvoz vlastitih radova prije isteka, čuvanje evidencije po pravilima programa i bez trajnog pristupa tuđim programima. Faza 5.
146. CJO-06 Granica prema vaučerima i financiranju programa: Ductura ne provjerava pravo na vaučer, ne vodi plaćanje polaznika i ne izvještava o financiranju. To ostaje fakultetu i sustavima za to. Faza 6, vjerojatno nikad.

Granica kruga: cjeloživotno obrazovanje nije zaobilazni put za prodaju studentima bez AAI računa. Svaki program bez AAI prijave traži izričitu Danielovu i fakultetsku odluku zapisanu prije prodaje.

### Krug 19: naplata po aktivnom studentu, dokaz kvalitete i sekundarna uporaba podataka

Zašto je novo: funkcija 94 računa trošak integracije, a krug 9 daje agregirane izvještaje fakultetu. Ovaj krug rješava tri poslovna pitanja koja integracija mora odgovoriti: koliko studenata fakultet plaća, čime fakultet dokazuje kvalitetu u reakreditaciji i smiju li se podaci o pisanju koristiti za istraživanje. Za reakreditaciju postoji modul Reakreditacija u sustavu ISPiK koji podatke dohvaća iz ISeVO-a, CroRIS-a i ISVU-a; Ductura u taj sustav ne upisuje ništa, ali fakultetu može dati dokaz za samoanalizu.

147. NAP-01 Definicija aktivnog studenta za naplatu, ugovorna i mjerljiva: na primjer student s upisom predmeta na kojem se Ductura koristi u toj akademskoj godini, iz ISVU sinkronizacije, a ne svaki student fakulteta i ne svaka prijava. Definicija se piše prije potpisa i ne mijenja se usred godine bez dodatka ugovoru. Faza 1.
148. NAP-02 Brojanje bez duplikata: isti student na dva kolegija istog fakulteta broji se jednom, na dva fakulteta broji se svakom fakultetu za njegov ugovor, a testni i demo računi ne broje se nikad. Faza 4, pravilo u fazi 1.
149. NAP-03 Revizijski izvod broja: fakultet dobiva broj, datum sinkronizacije i pravilo brojanja, a popis imena samo ako ugovor to traži i samo administratoru fakulteta. Spor oko broja rješava se iz zapisa sinkronizacije, ne iz sjećanja. Faza 5.
150. NAP-04 Dokaz za samoanalizu i reakreditaciju: agregirani podaci o korištenju, pokrivenosti kolegija i evidenciji nastanka rada u obliku koji fakultet prilaže samoanalizi, bez podataka o pojedinom studentu i bez upisa u ISPiK, ISeVO ili CroRIS. Faza 5.
151. NAP-05 Sekundarna uporaba za istraživanje samo uz etičko odobrenje i pristanak gdje je potreban: povijest pisanja nastala za nastavu ne postaje istraživački skup samim time što postoji. Svako istraživanje ima svrhu, odobrenje povjerenstva fakulteta i anonimizaciju prije analize. Faza 6, pravilo se piše u fazi 1.
152. NAP-06 Izvoz događaja učenja u standardnom obliku, Caliper ili xAPI, samo fakultetu koji to traži za vlastitu analitiku učenja: događaji bez sadržaja radova, s pseudonimom gdje je moguće i s popisom događaja koji se izvoze. Ductura ne šalje događaje trećoj strani bez ugovora fakulteta s tom stranom. Faza 6.

Granica kruga: naplata se ne temelji na nadzoru pisanja i analitika se ne prodaje. Broj aktivnih studenata je ugovorna mjera iz upisa, ne mjera koliko je student pisao.

### Krug 20: susjedni ekosustavi, migracija i dokaz predaje

Zašto je novo: krug 3 pokriva Merlin i LTI. Fakulteti žive i u Microsoft 365 i Google Workspace okruženjima, koja LTI ne podržavaju na isti način i traže vlastita sučelja i privole administratora, a zadaće danas stižu i kroz te sustave. Uz to, predaja rada treba dokaz vremena jači od zapisa u vlastitoj bazi, a obavijesti e-poštom trebaju dostavljivost, inače rok iz funkcije 4 ne vrijedi.

153. EKO-01 Microsoft Teams i Microsoft 365: poveznica na Ductura zadaću iz Teamsa i, tek uz privolu administratora fakulteta i Danielovu odluku, sučelje Microsoft Graph za popis razreda i povrat ocjene u Teams imenik. To nije LTI i nije pisanje u ISVU. Faza 6.
154. EKO-02 Google Classroom i Google Workspace: poveznica i, tek uz odluku, Classroom dodatak ili sučelje za zadaću i ocjenu, uz pravila Google Workspace for Education računa fakulteta. Studentski Google račun nije zamjena za AAI prijavu. Faza 6.
155. EKO-03 Migracija postojećih zadaća i radova iz Merlina, Teamsa, Classrooma ili datoteka: uvoz s oznakom podrijetla i datuma uvoza, bez tvrdnje da je uvezeni rad nastao u Ducturi i bez izmišljene povijesti pisanja. Evidencija nastanka vrijedi samo za ono što je u Ducturi stvarno nastalo. Faza 5, uvoz datoteka u fazi 0.
156. EKO-04 Rokovi u kalendar studenta: izvoz roka zadaće u iCal oblik koji student sam dodaje u svoj kalendar, bez pristupa kalendaru studenta i bez upisa u fakultetski raspored. Promjena roka šalje ažuriranje, uklanjanje zadaće uklanja događaj. Faza 4.
157. EKO-05 Dostavljivost e-pošte obavijesti: pošiljateljska domena s SPF, DKIM i DMARC zapisima, odjava od neobaveznih obavijesti, zapis neuspjele dostave i poruka u aplikaciji kad e-pošta ne stigne. Adresa iz AAI atributa ne mijenja se u Ducturi, ispravak ide kroz matičnu ustanovu. Faza 1 priprema domene, 4 provedba.
158. EKO-06 Kvalificirani vremenski žig predaje: otisak predanog rada iz funkcije 89 dodatno se žigoše kod kvalificiranog pružatelja usluge povjerenja, pa vrijeme predaje dokazuje treća strana, ne samo Ductura. Žig dokazuje da je sadržaj postojao u tom trenutku, ne tko ga je napisao i ne da je sadržaj istinit. Trošak po žigu i tko ga plaća pišu u ugovor. Faza 5, samo ako fakultet traži jači dokaz.

Granica kruga: Teams, Classroom i kalendar su kanali, ne izvori službenog upisa i ne zamjena za AAI i ISVU. Migracija ne stvara evidenciju nastanka unatrag, a vremenski žig ne dokazuje autorstvo.

### Izvori za krugove 11 do 20, provjereni 24.12.2026.

- REFEDS Research and Scholarship kategorija i otpuštanje atributa: https://refeds.org/category/research-and-scholarship
- REFEDS pseudonimni i anonimni pristup, pairwise-id, subject-id, schacHomeOrganization i eduPersonAssurance u praksi federacije: https://wiki.sunet.se/x/-4AFAQ
- SeamlessAccess i discovery, odabir davatelja identiteta i filtriranje popisa: https://seamlessaccess.atlassian.net/wiki/spaces/DOCUMENTAT/pages/1397686273/Filtering+search+results+-+indicating+which+IdP+s+are+supported
- AAI@EduHr višestupanjska autentikacija, metode i zahtjev kroz Registar resursa: https://wiki.srce.hr/pages/viewpage.action?pageId=217358886
- Registracija vjerodajnice drugog stupnja kroz MojAAI@EduHr i odobrenje matične ustanove: https://wiki.srce.hr/spaces/AAIUPUTE/pages/99975195/Registracija+korisnika+za+vi%C5%A1estupanjsku+autentikaciju
- ISVU pokrivenost, 110 visokih učilišta i oko 140.000 studenata: https://www.isvu.hr/sustav/
- ISVU 25 godina, 119 visokih učilišta i gotovo 2 milijarde zahtjeva kroz REST API u godini: https://www.srce.unizg.hr/sites/default/files/srce/vijesti/press/2026-10-27/_Priopcenje%20-%2025%20godina%20ISVU_27.10.2026._.pdf
- ISVU student resurs, JMBAG u adresi, elektronički identitet, prelazak i paralelni studij: https://www.isvu.hr/api/dokumentacija/v2-hal/linkovi/student/student-v2/index.html
- European Student Identifier, generiranje na matičnom učilištu i otpuštanje kroz eduGAIN za Erasmus Without Paper: https://erasmus-plus.ec.europa.eu/european-student-card-initiative/card/european-student-identifier
- ArnesAAI federacija i eduGAIN u regiji, statistika 2024.: https://www.arnes.eu/files/2026/02/Pregled_aktivnosti_v_letu_2024_Arnes.pdf
- Cjeloživotno obrazovanje nije studij, evidencija polaznika i mikrokvalifikacija, primjer pravilnika sastavnice: https://www.ffzg.unizg.hr/api/downloads/93230cc3-db8d-463c-85e3-55e559239b72?filename=Pravilnik-o-cjelozivotnom-obrazovanju-Filozofskog-fakulteta-v2.pdf
- Reakreditacija u ISPiK-u, dohvat iz ISeVO-a, CroRIS-a i ISVU-a: https://wiki.srce.hr/spaces/TUT2/pages/191303191/Reakreditacija
- Microsoft Teams i Google Classroom integracije nisu LTI, vlastita sučelja i privola administratora: https://ed.link/community/integrating-with-microsoft-teams-vs-google-classroom/
- Caliper i xAPI kao standardi događaja učenja: https://www.iso.org/standard/74449.html
- Kvalificirani vremenski žig, pretpostavka točnosti vremena i cjelovitosti, ne istinitosti sadržaja: https://gov.hr/hr/usluge-povjerenja/2666

Napomena o izvorima: standard, kategorija ili sustav koji postoji u svijetu ne znači da ga AAI@EduHr podržava ni da Ductura smije ući u njega. Svaka funkcija ovog vala koja ovisi o podršci Srca označena je za provjeru i ništa se ne šalje Srcu ni fakultetu bez Danielova odobrenja.

## 16. Zašto drugi val staje na 158 funkcija

Krug 21 je pokušan i odbačen istim četirima testovima iz točke 14. Kandidati su bili: eduroam i pristup mreži, knjižnični sustavi i posudba, studentska iskaznica i X-ica, smještaj i prehrana, javni prijevoz, školarine i stipendije, raspored dvorana, kadrovska evidencija i plaće, zdravstvene i sportske usluge, alumni donacije i zapošljavanje, proctoring i nadzor ispita kamerom, dodatni AAI atributi poput adrese, mobilnog broja, spola i datuma rođenja te vlastiti Ductura račun s lozinkom kao trajna zamjena za AAI.

Svaki kandidat pao je na barem jednom testu: nema Danielove ni fakultetske odluke, nema javno dokumentiranog pristupa za treću stranu, ponavlja raniju funkciju ili granicu, ili se ne može pošteno staviti ni u fazu 6 bez obećanja koje nitko nije dao. Vlastiti račun s lozinkom dodatno krši odluku studenti samo AAI@EduHr. Proctoring krši pozicioniranje Ducture: evidencija nastanka rada, ne nadzor studenta.

Istraživanje se ponovno otvara tek uz novu činjenicu: odgovor Srca o partner statusu i podržanim kategorijama, atributima i odjavi, pisana suglasnost fakulteta, ISVU koordinator s konkretnim zahtjevom, Merlin ili Teams odluka, novi ISVU resurs s namjenom za pisanje, osnivanje d.o.o. ili Danielova odluka o novom području. Tada se dodaje krug 21 s brojevima od 159 dalje, istim pravilom bez ponavljanja.

Konačno stanje ostaje isto kao u točki 3: produkcijska AAI prijava nije odobrena ni gotova, bez d.o.o. Ductura ne može sama registrirati resurs ni tražiti partner status, ISVU pristup ne postoji bez dozvole učilišta ili evidencije višeinstitucijskog sustava, a Merlin, Teams, Classroom, Dabar, ISeVO i NIAS nisu odobreni ni gotovi za Ducturu.
