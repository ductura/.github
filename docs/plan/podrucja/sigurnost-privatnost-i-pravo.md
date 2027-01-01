# Područje 7: sigurnost, privatnost i pravo

Jedini plan za sigurnost, pouzdanost, privatnost i pravne preduvjete. Cilj, faze i vrata su u [PLAN.md](../PLAN.md). Ovo nije pravni savjet. Pravni i privatnosni dokumenti (DPIA i obrade) ostaju zasebni. Potpuna interna analiza nalaza nije u javnom repozitoriju.

## Cilj

Student ne gubi rad i vidi istinito stanje spremanja; nitko ne vidi tuđe podatke; prije prvih pravih studentskih podataka postoje ugovor, DPIA, neovisna sigurnosna provjera i proba povrata, brisanja i izvoza. Fakultetu se tvrdi samo ono uz što stoji dokaz.

## Pravila

1. Jedan vlasnik kritičnog modula. Najviše dva PR-a po integracijskom valu. Server i ugovor prije ovisnog klijenta.
2. Neovisan pregled obvezan za prijavu, sesije, ovlasti, migracije, evidenciju, predaju, izvoz, brisanje i CI. Pregled radi sesija koja nije pisala kod, na točnom SHA.
3. Bez slabljenja testova i bez brisanja neuspješnih testova radi zelenog CI-ja. Popravlja se kod u aplikaciji.
4. Bez pravih studentskih podataka, lozinki, OIB-a, adresa prijave i ključeva u repozitorijima, dnevnicima i komentarima. Sigurnosni nalazi idu samo u privatni repozitorij.
5. Bez AI postotka i bez presude. Evidencija je razlog za razgovor. Student vidi isti zapis kao nastavnik, uključujući dnevnik pristupa vlastitom radu.
6. Obrada podataka ne širi se bez odobrenja. Nova funkcija koja dira rad, evidenciju, AI ili izvoz prvo dobiva modeliranje prijetnji, SIG-50.
7. Tvrdnja fakultetu vrijedi samo s dokazom uz nju. Bez dokaza piše za provjeru, plan ili nije.
8. Najnoviji kod ostaje. Stari PR prilagođava se novom mainu ili se preskače, nikad ne prepisuje noviji rad.

Sesije: S01 orkestracija i izdavanje, S02 vizualni editor i mobilno, S03 jezgra editora, S04 server, API i identiteti, S05 podaci, revizije i oporavak, S06 UX, S07 tokovi, izvori i mentorstvo, S08 arhitektura i neovisni pregled, S09 privatnost, sigurnost i institucionalne kontrole, S10 sistemski testovi, S11 vizualni QA i pristupačnost, S12 Replay i vjerodostojnost. Vlasnik posla je prva sesija u stupcu. Druga sesija je neovisan pregled ili obvezna suradnja i ne dijeli vlasništvo.

Odluke vlasnika od 24. 12. 2026. (D-333 do D-337):

- D-333 do D-337: AI pomaže nastavniku i može se isključiti; ako predlaže ocjene, vodi se kao visokorizičan po Aktu o UI-ju (Prilog III, obveze od 2. 12. 2027.).
- Nastavnik vidi riječi u minuti, pauze i ritam samo kao opis, bez prosjeka, poretka, boje i praga; student vidi isto. Zadano isključeno, pa ga uključuju fakultet i nastavnik po kolegiju.
- Recenzije kolega: student ih vidi bez imena, nastavnik s imenom.
- Više osoba smije istodobno pisati isti rad.
- Vanjski vremenski žig dokaza dolazi poslije pilota (radna odluka orkestratora).

## Namjerno ne radimo

- Bez AI postotka, presude, rangiranja nastavnika i predviđanja odustajanja.
- Bez pravih studentskih podataka do vrata 3; bez slanja teksta vanjskom AI-ju bez ugovora i zabrane treniranja.
- Zaštita od automatizacije tek nakon mjerenja.
- Izvor: MASTER-5-DIO-10 i PLAN-SIGURNOST.

## Redoslijed

- Prvo: okruženja i regije: SIG-01 do SIG-05, preview zaštita, popis usluga koje vide osobne podatke, javne stranice.
- pouzdanost jezgre i identitet: OS-1, A05, A06, FAK-14-SRV, očuvanje rada, R-194 i R-203, R-73 i R-61.
- A07 do A10, testovi tuđeg pristupa, RLS, sesije, dnevnik pristupa, povrat sintetičkih podataka.
- zamrzavanje, generalna proba, neovisan pregled, Danielova provjera na mobitelu, C16 i C23 odluke.
- DPIA kreće odmah, registar obrade, matrica ovlasti do kraja, dvostruka verifikacija i dodatna potvrda, privici i sanitizacija, API sigurnost, zaglavlja, lanac opskrbe.
- čuvanje, brisanje, izvoz, backup i povrat, incident vježba, opterećenje u roku predaje, generalna proba, zamrzavanje kandidata.
- Pravne i sigurnosne provjere prije prvih stvarnih podataka: DPA, DPIA završetak, podizvršitelji, AAI produkcija, pen test na zamrznutom kandidatu, popravci i ponovni test.
- Ožujak do ljetni semestar 2027. pilot s pravim podacima tek nakon vratašaca 3, tjedni pregled sigurnosnog dnevnika, prava studenata u praksi, izlazak i arhiva probani.
- Nakon prvog plaćenog pilota: ključ po fakultetu, provjera sličnosti u produkciji unutar ustanove, zaštita od automatizacije tek nakon mjerenja, ISO 27001 u laganom obliku, godišnji pen test.

Pravilo od 29. 12. 2026.: zadaci nemaju datumske rokove, radi se po redoslijedu, prioritetu, ovisnostima i valovima. Datumi u fazama ispod pokazuju redoslijed, a ciljevi ostaju 15. 1. i 22. 2. 2027. (proba sa sintetičkim podacima).

### Vrata

**Vratašca 1: prva kontrolna točka, tehnička spremnost.** Aktualan ci-ok, V1 i V2 formalno zatvoreni, A01 do A10 deset od deset na stvarnom stogu, 40 od 40 nužnih stavki, nula poznatih P0 u nužnom toku, predaja, mentorstvo i oporavak potvrđeni. Sigurnosni dio: A09 izolacija i A10 odjava prolaze, OS-1 i FAK-14-SRV prolaze, povrat sintetičkih podataka iz backupa dokazan, C16 narudžba i C23 imenovanje pripremljeni za Danielovu odluku. Ako kriterij ne prođe, zapisuje se točno što ne prolazi. Rok se ne pomiče tiho.

**Vratašca 2: fakultetska proba.** Cijeli studentski i nastavnički tok na demonstracijskoj ustanovi, mobilni tok, Replay odlomka, oporavak sintetičkih podataka, pristupačnost, dokumentacija i operativna podrška. Ako nema odobrenja za prave podatke, proba ostaje na sintetičkim podacima. To nije neuspjeh probe, to je pošten status.

**Vratašca 3: prije prvih pravih studentskih podataka.** Sve mora postojati zajedno, bez iznimke koju odobrava sesija: d.o.o. osnovan tek nakon HZZ prijave i u pravom redoslijedu, DPA prema članku 28. GDPR-a, dovršena DPIA s mišljenjem službenika za zaštitu podataka fakulteta i pisano prihvaćen preostali rizik, odluka o prethodnom savjetovanju s AZOP-om prema članku 36., popis podizvršitelja s EU mjestom obrade, testovi tuđeg pristupa u CI, test brisanja, test izvoza, test povratka kopije, incident plan proban vježbom, AAI@EduHr produkcija (jedini način prijave studenata, [D-09 i D-104](../../ductus/DECISIONS.md)), pen test s popravljenim i ponovno testiranim kritičnim i visokim nalazima, izričito Danielovo odobrenje. Plaćeni pilot s pravim podacima ne potpisuje se prije pen testa i ponovnog testa, ili ugovor sadrži vratašca s pravom raskida, SIG-136.

## Popis zadataka

### A: pouzdanost rada

| # | Posao | Dokaz prihvata | Rizik |
| --- | --- | --- | --- |
| SP01 | OS-1 odbijeno slanje: server odbije promjenu, lokalni sadržaj ostaje, prikaz ne laže o spremanju, student vidi razlog, siguran nastavak, oporavak i preuzimanje gdje je primjenjivo, prekid vjerodostojno označen u reprodukciji bez negativne pretpostavke | Test prije i poslije prolazi, rad očuvan cijeli, stanje spremanja istinito na mobitelu i računalu | Gubitak rada, P0, RSK-01 i RSK-02 |
| SP02 | Dvanaest obveznih stanja spremanja iz poglavlja 11.2 prikazana istinito: nespremljeno, spremanje na uređaj, spremljeno na uređaju, izvan mreže, čeka sinkronizaciju, sinkronizacija, čeka potvrdu, spremljeno na poslužitelju, sukob, oporavak, nova prijava, problem spremanja | Svako stanje izazvano u testu i na stagingu, prikaz odgovara stvarnom stanju, student razumije gdje je sadržaj | Neistinito spremanje uništi povjerenje, P0 |
| SP03 | A05 pisanje i sinkronizacija: lokalna izmjena, odgovarajuća transakcija i revizija, zakašnjeli odgovor ne potvrđuje noviju izmjenu, ponovljena identična transakcija bez duplikata | E2E na stvarnom stogu, test zakašnjelog odgovora i idempotentnosti zelen | Novija izmjena proglašena spremljenom, a nije |
| SP04 | A07 prekid i jedna potvrda: izgubljen odgovor, čekanje potvrde, jedna konačna potvrda, oporavak pozadinske obrade, normalan nastavak | Prekid simuliran usred pisanja, nema duplikata ni dvostruke predaje, student vidi stanje | Dvostruka predaja ili izgubljena izmjena, P0 |
| SP05 | Obvezni scenariji oporavka iz poglavlja 11.3 bez aktualnog dokaza: prekid mreže, pad preglednika, gašenje uređaja, nedostatak lokalnog prostora, istek sesije usred pisanja, nadogradnja aplikacije usred rada, dvije kartice, sukob dvaju uređaja, prijenos slike, složeni dokument, odjava s nesinkroniziranim promjenama | Svaki scenarij ima zapis prolaza ili zapisanu blokadu s vlasnikom, nijedan se ne proglašava gotovim bez dokaza | Tihi gubitak u rubnom slučaju koji se dogodi pred rok |
| SP06 | A08 predaja točno odabrane verzije: potvrđena starija i novija lokalna verzija, jasna odluka studenta, nepromjenjiva predaja, noviji sadržaj očuvan, dosljedan prikaz i izvoz, dvostruka predaja odbijena | Predana revizija zaključana i jednaka odabranoj, novija lokalna postoji, test dvostruke predaje pada kako treba | Pogrešna revizija predana, P0, RSK-03 |
| SP07 | Verzije dokumenta: automatske i imenovane verzije, bilješka, pregled bez izmjene, usporedba, vraćanje kao nova revizija, očuvanje povijesti, izvoz starije verzije, očuvanje predane verzije | Stara verzija vraćena kao nova, povijest i predana verzija nepromijenjene, test na stagingu | Prepisivanje povijesti ruši evidenciju |
| SP08 | A06 restart i trajnost: stvarno ponovno pokretanje servera, svježi kontekst, četiri jednake vrijednosti prije i poslije, izvršni dokaz V2 formalno evidentiran bez ručnog mijenjanja SHA | Restart dokazan promjenom procesa, vrijednosti jednake, vs-run.json neizmijenjen, pravilo dokaznog commita zapisano | Dokaz na staroj kombinaciji vrijedi kao aktualan, RSK-18 |
| SP09 | Povrat sintetičkih podataka iz backupa u odvojeno okruženje, SIG-21 i SIG-22 temelj | Povrat napravljen, vrijeme izmjereno, cjelovitost provjerena po stavkama, zapis datuma i trajanja | Backup postoji, povrat ne radi, otkrije se u incidentu |
| SP10 | Vjerodostojnost evidencije: R-194 i R-203 neispravna evidencija, R-73 i R-61 vjernost Replaya, nepotpuna evidencija nikad prikazana kao potpuna, činjenice, objašnjenja i nepoznato razdvojeni | Nedopuštena stanja spriječena, rekonstrukcija jednaka snimci, nepodudarna zaustavljena s porukom | Replay laže, P0, RSK-06 i RSK-07 |
| SP11 | Hash lanac provjerljiv izvan sustava, SIG-11: izvoz evidencije provjerava se bez poslužitelja, izmijenjena verzija pada na provjeri, potvrda predaje nosi vrijeme, hash i kolegij, SIG-71 | Izvoz i vanjska provjera daju isti rezultat, izmjena jednog znaka ruši provjeru, sat sinkroniziran, vrijeme u UTC i zoni fakulteta | Evidencija se može tiho mijenjati, spor oko roka bez dokaza |
| SP12 | Opterećenje i vrh u roku predaje, SIG-67 i matrica performansi PERF-01 do PERF-15: istodobno pisanje, spremanje i predaja cijelog kolegija, red za izvoz i AI ne blokira predaju | Test opterećenja zapisan s uređajem, verzijom i brojkama, predaja prolazi u vrhu, poruka studentu kaže je li predaja zaprimljena | Pad sustava u roku predaje, najgori mogući trenutak |

### B: identitet, ovlasti i izolacija

| # | Posao | Dokaz prihvata | Rizik |
| --- | --- | --- | --- |
| SP13 | A09 izolacija: studenti, nastavnici, mentori, administratori, više ustanova, promjena i ukidanje ovlasti, ograničenja API-ja i podataka, SIG-06 | Dvije sintetičke ustanove, strani pristup odbijen u sučelju, API-ju i izravno na bazi, testovi u CI blokiraju spajanje | Curenje između ustanova, P0 |
| SP14 | RLS na svakoj tablici s podacima fakulteta i zamke koje zaobilaze RLS: pogledi, funkcije s povišenim pravima, realtime kanali, broadcast i presence, SIG-07, SIG-91, SIG-92 | Test korisničke uloge baze vidi samo svoje retke, inventura pogleda i funkcija zapisana, kanali bez tuđih podataka | Tablica zaštićena, pogled ili kanal vraća tuđe retke |
| SP15 | Matrica korisničkih ovlasti i A04 ekrani po ulozi: student, nastavnik, mentor, administrator ustanove, platformni administrator, duboke poveznice, pogreške i povratak | Matrica testirana po ulozi i radnji, zabranjene rute odbijene i kroz duboku poveznicu | Ovlast procure kroz poveznicu ili zaboravljenu rutu |
| SP16 | FAK-14-SRV zaštita od pogrešnog povezivanja računa i AAI atributi bez OIB-a, SIG-101: OIB i broj kartice izričito se ne traže, odbacuju se ako stignu i nikad se ne zapisuju ni u dnevnik | Serverski test pogrešnog povezivanja prolazi, OIB odbačen i nezapisan, zapis provjere dnevnika | Pogrešan identitet i privatnost, P0, RSK-04 |
| SP17 | Razlikovanje identiteta osobe, pripadnosti ustanovi, studijskog programa, kolegija, aktivnih uloga i povijesnih predaja, FAK-8, FAK-16-SRV, TEH-167, OC-253 | Student s više studija vidi točne kontekste, pravi razlog nedostupnosti ustanove, granice asistentskih ovlasti testirane | Student vidi tuđi kolegij ili izgubi vlastitu predaju |
| SP18 | Sesije i A10 odjava: istek, odjava na svakoj širini, poništenje nakon promjene uloge, CSRF, ograničenje pokušaja, dvije kartice, drugi korisnik, kontrolirani oporavak, SIG-12 i SIG-68 | Odjava gasi obje kartice, drugi korisnik ne vidi sadržaj ni dnevnik, lokalni nacrt šifriran ili obrisan pri odjavi, testovi u CI | Lokalni sadržaj ostane sljedećem korisniku na dijeljenom računalu |
| SP19 | Dvostruka verifikacija: administratori i vlasnički pristup produkciji obvezno, studenti samo AAI@EduHr bez dodatne provjere u Ducturi, SIG-08 | Prijava administratora bez druge provjere pada, s njom prolazi na stagingu, oporavak drugog faktora ide kroz fakultet ili AAI davatelja, SIG-107 | Ukradena administratorska lozinka otvara sve ustanove |
| SP20 | Dodatna potvrda nastavnika za izvoz evidencije, promjenu ocjene nakon objave i brisanje, SIG-09. Službena ocjena ostaje u Merlinu dok ISVU nije odobren | Test svake radnje bez potvrde pada, s potvrdom prolazi i ostavlja trag u dnevniku | Izvoz ili promjena ocjene bez traga |
| SP21 | Dnevnik pristupa u pravom toku, SIG-10: nastavnik otvori rad, student vidi zapis, drugi student ne vidi, izvoz i gledanje u Nastavi zapisani, SIG-111 temelj | Prolaz na stagingu mobilno i računalo, isti zapis studentu i nastavniku, bez skrivenih polja | Pristup radu bez traga, student ne zna tko je gledao |
| SP22 | Životni ciklus računa i uloga, SIG-102 do SIG-106: više konteksta iste osobe, upis i ispis kolegija, odlazak nastavnika i zamjena, vanjski mentor, pristup nakon završetka studija, zabrana glumljenja korisnika | Svaki prijelaz testiran, odlazak ukida pristup isti dan, zamjena vidljiva studentu u dnevniku, nema prikaza kao drugi korisnik bez traga | Bivši nastavnik i dalje vidi radove, podrška glumi studenta |

### C: privatnost i GDPR

| # | Posao | Dokaz prihvata | Rizik |
| --- | --- | --- | --- |
| SP23 | Registar obrade podataka iz poglavlja 25.1 i evidencija aktivnosti obrade, SIG-51: naziv, svrha, izvor, odgovorna osoba, ovlašteni korisnici, vidljivost, lokacija, rok čuvanja, ispravak, brisanje, izvoz, ograničenja interpretacije | Registar bez praznih redaka, karta tokova podataka uz njega, svaka kategorija ima vlasnika | Obrada bez svrhe i roka, DPIA nema temelj |
| SP24 | Razdvajanje podataka iz poglavlja 25.2: privatne studentske bilješke, privatne nastavničke bilješke, objavljeni komentari, predane verzije, procesni događaji, izjave, dnevnik pristupa, dijagnostika | Test ovlasti po kategoriji, privatna bilješka vidljiva samo vlasniku, mentor i drugi student je ne vide | Curenje privatnih bilješki u evidenciju ili izvoz |
| SP25 | Evidentiranje procesa pošteno, poglavlje 25.3 i SIG-30: obavijest prije pisanja jednaka stvarnom ponašanju, uključeno, isključeno i nepoznato razlikovano, kartica što se ne bilježi, paritet pogleda studenta i nastavnika, bez biometrije i ritma tipkanja kao dokaza | Isti prikaz bez skrivenih polja provjeren na mobitelu, obavijest uspoređena s ponašanjem sustava | Sustav bilježi više nego što obavijest kaže, pravni i prodajni rizik |
| SP26 | DPIA kreće u siječnju, ne u travnju, SIG-15, SIG-131, SIG-132: bodovanje rizika jednom metodom, mišljenje službenika fakulteta, preostali rizik prihvaćen pisano, odluka o članku 36. i rok AZOP-a 8 tjedana uz produljenje 6 | DPIA pilot fakulteta potpisana ili zapisano zašto čeka, sažetak za studente jednostavnim jezikom, SIG-133 | AZOP savjetovanje kasni pa pilot s pravim podacima kasni mjesecima |
| SP27 | Pravna osnova i obavijest studentima, SIG-16 i SIG-109: osnova pisano od fakulteta, obavijest prije prve prijave, verzija obavijesti i dokaz što je student vidio, mišljenje studentskog zbora gdje je prikladno | Obavijest objavljena, osnova u ugovoru, sustav bilježi viđenu verziju | Obrada bez osnove, student sazna za evidenciju tek u postupku |
| SP28 | Rokovi čuvanja isti u ugovoru, obavijesti i postavkama, SIG-18: prijedlog rad do kraja akademske godine nakon predaje pa predaja fakultetu ili brisanje, evidencija do kraja žalbe, tehnički dnevnik 90 dana, kopije 30 dana, automatsko brisanje | Postavka sustava briše testni zapis po roku, rokovi jednaki na sva tri mjesta, zadržavanje zbog postupka samo za taj rad, SIG-77 | Predugo čuvanje verzija i otisaka, sukob s arhivom fakulteta |
| SP29 | Test brisanja, SIG-19: sučelje, API, pretraga, izvoz, privitak, dnevnik, otisci, kopija nakon rotacije, vektori kad postoje, SIG-124 | Zapis testa bez sadržaja obrisanog rada, obrisano se ne vraća kroz pretragu ni izvoz | Brisanje na zaslonu, sadržaj i dalje u indeksu ili kopiji |
| SP30 | Test izvoza, SIG-20 i SIG-78: student, kolegij i cijeli fakultet, bez retka drugog fakulteta, izvoz se otvara bez računa, lanac se provjerava, metapodaci i formule neutralizirani | Tri razine izvoza testirane, tuđi redak ne postoji, DOCX i PDF bez skrivene povijesti | Izvoz odnese tuđe podatke ili skrivenu povijest |
| SP31 | Prava studenata i nastavnika u praksi, SIG-32 i SIG-108: pristup, ispravak, prigovor, brisanje kroz fakultet u roku iz DPA, identitet provjeren prijavom bez kopije osobne iskaznice, širenje ispravka SIG-54 | Vježba s testnim zahtjevom riješena u roku, tuđi podaci redaktirani, evidencija rokova vođena | Zahtjev čeka bez vlasnika, rok GDPR-a probijen |
| SP32 | Granice analitike i pošten postupak, SIG-75, SIG-76, SIG-112, SIG-113: bez rang lista nastavnika, bez predviđanja rizika odustajanja, tihi znak testiran na diktiranju, pomoćnoj tehnologiji i mobilnom pisanju, znak se briše kad je student oslobođen sumnje | Granica zapisana u ugovor i DPIA, pošteni testni radovi bez znaka, postupak žalbe opisan | Evidencija postane nadzor zaposlenika ili jedini dokaz protiv studenta |

### D: operativna sigurnost

| # | Posao | Dokaz prihvata | Rizik |
| --- | --- | --- | --- |
| SP33 | Regije i podizvršitelji, SIG-01, SIG-02, SIG-17, SIG-58: Supabase i Vercel regija provjerena, popis svih usluga koje vide osobne podatke, DPA, zabrana treniranja, rok obavijesti o promjeni, procjena prijenosa izvan EGP-a | Snimka postavke i zapis regije, popis bez praznih redaka, ako je izvan EU plan migracije prije pravih podataka | Tvrdnja podaci u EU nije istina, regija se naknadno ne mijenja |
| SP34 | Okruženja odvojena, SIG-04, SIG-60, SIG-93, SIG-94: staging bez pravih podataka i produkcijskih tajni, preview zaštita uključena, popis dopuštenih adresa povratka bez zamjenskog znaka, sintetički podaci u demo, Lab i pen testu | Zapis provjere po okruženju, stari preview ne otvara bazu, token ne ide na tuđi projekt | Preview javno dostupan i spojen na pravu bazu |
| SP35 | Tajne i pristup produkciji, SIG-05, SIG-61, SIG-62, SIG-89: popis tajni bez vrijednosti, rotacija prije pilota, pristup samo po potrebi i vremenu, izvanredni pristup uz zapis i naknadni pregled, tromjesečni pregled pristupa, uređaji sa šifriranim diskom | Popis s datumima rotacije, zapis pregleda pristupa, osoba koja deploya ne odobrava vlastitu kritičnu promjenu | Jedna ukradena tajna ili stalan pristup sadržaju radova |
| SP36 | Napadna površina sadržaja, SIG-41, SIG-42, SIG-43, SIG-98, SIG-118: privici po vrsti i sadržaju, veličina prije obrade, sanitizacija bogatog teksta i uvoza, zaštita od SSRF kod dohvaćanja izvora, metapodaci datoteka uklonjeni, formule i SVG bez izvršavanja | Test zlonamjernog privitka, uvoza i poveznice pada kako treba, EXIF s položajem ne prolazi | Uvezeni dokument ili slika izvrši kod ili oda položaj studenta |
| SP37 | API sigurnost na razini polja, ograničenje zlouporabe i zaglavlja, SIG-44, SIG-45, SIG-47, SIG-48, SIG-57, SIG-95: korisnik ne šalje ulogu, fakultet, ocjenu ni AI razinu, odgovor ne vraća skrivena polja, ograničenja po korisniku i fakultetu, CSP i ostala zaglavlja, samo nužni kolačići, bez snimanja sesije | Testovi polja i ograničenja u CI, zaglavlja provjerena na stagingu, obavijest e-poštom bez teksta rada i ocjene | Skriveno polje u API-ju oda evidenciju, trošak AI-ja iscrpljen zlouporabom |
| SP38 | Lanac opskrbe i ranjivosti, SIG-49, SIG-64, SIG-85, SIG-96, SIG-97: zaključane ovisnosti, SBOM, Actions vezane uz točnu reviziju, najmanje ovlasti CI poslova, rokovi zakrpa po težini, domena i DNS s dvostrukom verifikacijom, security.txt, pravila AI alata za kodiranje | Izvještaj skeniranja uz izdanje, iznimke od roka zapisane s vlasnikom, security.txt važeći | Ranjiva ovisnost ili preuzeta zastarjela poddomena |
| SP39 | Backup i povrat do kraja, SIG-21, SIG-22, SIG-69: PITR ili dnevne kopije odlučene i uključene, kopija privitaka, šifriran izvoz izvan pružatelja u EU, jedna kopija nepromjenjiva ili izdvojena od produkcijskih vjerodajnica, povrat u odvojeno okruženje s mjerenjem | Postavke kopija zapisane, prvi izvoz napravljen, povrat izmjeren, ciljevi povratka tek tada u ugovor | Ucjenjivački softver obriše i kopije, gubitak svih radova |
| SP40 | Incident plan i kontinuitet, SIG-23, SIG-59, SIG-70, SIG-84: imena, telefoni, rokovi obavijesti fakultetu, zamjena za Daniela, zahtjevi tijela vlasti, socijalni inženjering prema podršci, pristup u nuždi do domene, repozitorija i podizvršitelja bez dijeljenja lozinki | Vježba na papiru provedena i zapisana, C23 zamjenik imenovan u prvom valu i proban prije drugog vala | Incident čeka Daniela koji nije dostupan, rok obavijesti probijen |
| SP41 | Nadzor dostupnosti bez sadržaja i promjene u osjetljivim rokovima, SIG-65, SIG-66: sintetička provjera prijave i spremanja, upozorenja bez teksta rada, zamrzavanje nehitnih promjena u tjednima predaje, prekidač za gašenje funkcije, povratak na prethodnu verziju proban | Upozorenje stiže bez sadržaja, povratak verzije proban na stagingu, migracije unatrag kompatibilne | Nova funkcija padne u tjednu predaje bez brzog gašenja |
| SP42 | Nepromjenjiv sigurnosni dnevnik, SIG-90: dnevnik pristupa i sigurnosni dnevnik odvojeni od produkcijske baze, u EU, zaštićeni od brisanja i izmjene u roku zadržavanja, administrator ne briše zapis vlastite radnje, tjedni pregled u pilotu SIG-31 | Test brisanja zapisa pada, zapisi tjednog pregleda postoje s imenom preglednika | Trag pristupa obriše onaj tko je pristupio |

### E: prije pravih podataka i pilot

| # | Posao | Dokaz prihvata | Rizik |
| --- | --- | --- | --- |
| SP43 | C16 pravno mišljenje i neovisna sigurnosna provjera naručeni: voditelj i izvršitelj, osnova, AAI atributi, evidencija, čuvanje, prava, DPA, podizvršitelji, AI razine, korpus, autorska prava, znak za razgovor, incident. Najmanje tri ponude za pen test istog opsega | Fiksne ponude s opsegom, rokom i što nije uključeno, Daniel bira izvođača, ništa plaćeno prije HZZ i d.o.o. provjere ako plaća tvrtka | Pravno i pen test kasne pa vratašca 3 kasne |
| SP44 | DPA i ugovor s fakultetom, SIG-14, SIG-80, SIG-137, SIG-139: članak 28., revizija ili zamjenski dokaz, rokovi pomoći kraći od rokova fakulteta, potvrda brisanja, autorska prava ostaju studentu, izlazak iz usluge po aktu o podacima | Verzija provjerena od odvjetnika, potpisana ili spremna za potpis nakon d.o.o. | Ugovor bez DPA, fakultet ne smije dati prave podatke |
| SP45 | AAI@EduHr produkcija i veza računa prema fakultetu, SIG-24; drugi način prijave ne postoji ([D-09 i D-104](../../ductus/DECISIONS.md)). ISVU samo odobrene mogućnosti, upis ocjene natrag tek uz dodatnu potvrdu i idempotentnost, SIG-46 i SIG-110 | Student se prijavljuje pravim AAI računom na pilot fakultetu, bez tvrdnje da je gotovo prije dokaza. Uvjet: Prije pravih podataka | Pilot krene na demo prijavi s pravim studentima |
| SP46 | Pen test na zamrznutom kandidatu, SIG-25, SIG-134, SIG-135, SIG-136: sintetički podaci više fakulteta, računi svake uloge, web, API, izolacija, prijava, predaja, izvoz, Replay, pohrana i backup, retest uključen, proračun (iznos je u privatnoj mapi cijene) za provjeru ponudama | Izvještaj i ponovni test, kritični i visoki nalazi popravljeni, fakultet dobiva potvrdu i sažetak, cijeli izvještaj samo pod NDA. Uvjet: Prije pravih podataka | Kritičan nalaz otkrije se tek na pravim podacima |
| SP47 | AI razine 0 do 3 provedene, SIG-28, SIG-73, SIG-74, SIG-100, SIG-121, SIG-122, SIG-126, SIG-128: razina 0 ne šalje ništa van, Lekta i citati zapisuju što točno izlazi, pružatelj bez treniranja i s nultim čuvanjem ili pilot bez vanjskog UI-ja, prijedlog se ne umeće sam, deklaracija vidljiva nastavniku | Svaka razina testirana, tekst ne ide van bez ugovora, oznaka i evidencija prijedloga rade. Uvjet: Prije pravih podataka | Tekst studenta ode pružatelju koji ga čuva ili trenira na njemu |
| SP48 | Klasifikacija po EU aktu o UI-ju, SIG-27 i SIG-126, procjena NIS2 i zakona o kibernetičkoj sigurnosti SIG-81, procjena službenika za zaštitu podataka za d.o.o. SIG-86, granica desktopa SIG-138 | Pisano mišljenje odvjetnika uz ponudu, procjene zapisane s datumom i vlasnikom | Obveza se otkrije tek u nabavi fakulteta |
| SP49 | Javne stranice i paket za nabavu, SIG-03, SIG-56, SIG-140: privatnost i kontakt, pošten status integracija, izjava o pristupačnosti, odgovori na sigurnosni upitnik s dokazom, datumom i vlasnikom uz svaki odgovor | Stranice rade na mobitelu bez tvrdnje GDPR usklađenosti, odgovor bez dokaza glasi za provjeru | Prodajna tvrdnja bez dokaza, gubitak povjerenja u nabavi |
| SP50 | Izlazak fakulteta i arhiva, SIG-33, SIG-63, SIG-83, SIG-105: izvoz nakon roka, paket s popisom datoteka i otiscima, potvrda primitka fakulteta tek nakon koje Ductura briše, izlazak od podizvršitelja proban, diplomirani student izvozi prije brisanja | Vježba izvoza i brisanja na testnom fakultetu, arhiva čitljiva bez Ductura računa | Fakultet zaključan u Ducturi, arhiva nečitljiva bez računa |

### F: nakon prvog plaćenog pilota

| # | Posao | Dokaz prihvata | Rizik |
| --- | --- | --- | --- |
| SP51 | Ključ po fakultetu dokazan testom rotacije i brisanja, SIG-34, ili pošteno prijavljen nedostatak s rokom. NF-6 rok čuvanja ključa pečaćene poruke odlučen u drugom valu | Test čitanja stare verzije nakon rotacije, brisanje ključa briše čitljivost. Uvjet: Nakon pilota | Ključ obećan, rotacija lomi stare verzije |
| SP52 | Provjera sličnosti u produkciji unutar ustanove, SIG-35, SIG-79, SIG-123, SIG-125, SIG-129: indeksiranje tek uz ugovor i DPIA, otisci i vektori s rokom i brisanjem, podrijetlo korpusa zapisano, student vidi isti izvještaj, bez postotka presude | Indeks nastaje tek nakon ugovora, brisanje uključuje vektore do kraja, izvještaj pokazuje najkraći nužan ulomak. Uvjet: Nakon pilota | Korpus bez prava, tuđi tekst umnožen bez osnove |
| SP53 | Zaštita od automatizacije u produkciji tek nakon mjerenja na pravim sesijama uz privolu i kalibracije, SIG-36. Zajednički korpus preko fakulteta zadano ne, SIG-37 | Lažno pozitivni na poštenim načinima unosa mjereni i niski prije puštanja. Uvjet: Nakon pilota | Pošten student označen kao automatizacija |
| SP54 | ISO 27001 ISMS u laganom obliku, pa certifikacija ili SOC 2 kad prihod nosi, SIG-38. Godišnji pen test i pri velikoj promjeni, SIG-39. Izvještaj o transparentnosti, SIG-87 | Politike s vlasnikom i pregledom, evidencija incidenata, izvještaji po godini. Uvjet: Nakon pilota | Certifikat obećan prije nego postoji |
| SP55 | Rast izvan Hrvatske po ćelijama, SIG-88: nova država znači lokalno pravo, jezik obavijesti, EU mjesto obrade, odvajanje po fakultetu ili državi, bez spajanja korpusa i statistike preko granica po zadanoj postavci. Desktop i zaključavanje uređaja samo za ispitni režim uz zasebnu DPIA, SIG-40 | Procjena po državi zapisana prije ulaska, zasebna DPIA prije gradnje desktopa. Uvjet: Nakon pilota | Hrvatski model prenesen bez lokalne provjere |

### AI, ritam, recenzije i istodobni rad

| ID | Zadatak | Prihvat |
| --- | --- | --- |
| AI-1 | Uskladiti pravilo 13 u PRODUCT.md, Ustav i bilješku o Aktu s odlukom o tome kome AI pomaže; ispraviti datume u bilješci | Nijedan dokument ne kaže da AI pomaže samo studentu; pravnik ima novu bilješku |
| AI-2 | Tri odvojena prekidača: rubrika, komentari, bodovi. Razina fakulteta i razina kolegija, zadano isključeno | Isključenje odmah zaustavlja i poslužitelj, ne samo gumb; piše tko je i kada uključio |
| AI-3 | Nacrt rubrike iz opisa zadatka, bez ijednog studentskog podatka | Test dokazuje da u upit ne ulaze ime, rad ni ocjena; rubrika se ne objavljuje bez nastavnika |
| AI-4 | Granica potrošnje i jasna poruka kad AI nije dostupan; ocjenjivanje radi i bez njega | Isključeni pružatelj ne zaustavlja nijednu ocjenu |
| AI-5 | Sažetak samo nastavnikovih komentara, označen kao AI prijedlog, uz uređivanje prije slanja | Bez potvrde nastavnika student ne vidi ništa; oznaka ostaje u izvozu |
| AI-6 | Tekst rada je za AI samo podatak; imena se uklanjaju prije slanja | Skup testova sa skrivenim uputama prolazi i za nastavničku pomoć |
| AI-7 | Prijedlog bodova po kriteriju: nastavnik najprije vidi rad, prijedlog ima obrazloženje iz teksta, a svaki kriterij se potvrđuje zasebno | Nema gumba „prihvati sve”; zapisano je što je predloženo, a što odlučeno; ritam i tempo ne ulaze u upit |
| AI-8 | Dopuna procjene učinka i procjena učinka na temeljna prava, podjela uloga Ducture i fakulteta | Pisano mišljenje i potpis fakulteta prije prvog stvarnog rada |
| AI-9 | Student prije predaje vidi da se AI koristi, za što, i kako traži objašnjenje ili ponovni pregled čovjeka | Obavijest ima verziju; zahtjev dolazi do nastavnika |
| RIT-1 | Ispraviti obavijest studentu i javne stranice prije ikakvog prikaza tempa (isto što i NOVO-3) | Tekst točno kaže što se bilježi, što se računa, tko vidi i koliko dugo |
| RIT-2 | Bilježenje ritma zadano isključeno; uključuje ga fakultet, pa nastavnik po kolegiju | Novi kolegij kreće bez bilježenja; student vidi tko je uključio |
| RIT-3 | Jedan isti prikaz za studenta i nastavnika, iz iste funkcije, s rečenicom da ništa ne dokazuje | Test uspoređuje oba odgovora i nema razlike |
| RIT-4 | Samo opis: bez prosjeka drugih, bez ljestvice, bez boje, bez praga | Test sučelja i poslužitelja pada ako se pojavi usporedba s drugim studentom |
| RIT-5 | Oznaka prilagodbe isključuje prikaz tempa, a nastavniku se ne kaže zašto | Nastavnik ne može iz praznine zaključiti da student ima prilagodbu |
| RIT-6 | Ritam i tempo u izvozu osobnih podataka, u brisanju i u popisu rokova | Student u izvozu nalazi isto što vidi na zaslonu; nakon roka nema ničega |
| RIT-7 | Dopuna procjene učinka i mišljenja: opis, prigovor, zabrana prepoznavanja osobe, isključeno u ispitnom načinu | Zabrana piše u ugovoru, obavijesti i pravilima |
| KOL-1 | Iznimka od pravila 5 u PRODUCT.md: student vidi sadržaj, nastavnik i ime | Iznimka je zapisana i potvrđena |
| KOL-2 | Obavijest prije početka: „Kolege ne vide Vaše ime. Nastavnik ga vidi.” | Bez prikazane obavijesti nema pisanja; verzija se pamti |
| KOL-3 | Poslužitelj studentu nikad ne šalje ime, redoslijed ni točno vrijeme koje odaje autora | Test provjerava zaslon, izvoz, obavijest i zapis pristupa |
| KOL-4 | Pravilo za male timove i odgovor na zahtjev za pristup podacima | U timu od dvoje jasno piše da se autor podrazumijeva; prikaz se pušta tek kad svi predaju ili istekne rok; fakultet potvrdio pravilo odgovora |
| KOL-5 | Bez automatskog množitelja ocjene i ljestvice; rok brisanja procjena | Procjena ne mijenja ni jedan bod sama |
| KOL-6 | Prijava uvredljive procjene nastavniku, uz skrivanje i sačuvan trag | Skrivena procjena ostaje dostupna za postupak |
| IST-1 | Dopuna procjene učinka i obavijesti: članovi vide tekst dok nastaje i tko ga piše | Obavijest se vidi prije ulaska u zajednički rad |
| IST-2 | Prisutnost samo za trenutačne članove, ne sprema se i ne pokazuje nastavniku | Bivši član i tuđi student ne dobivaju ništa; u bazi nema povijesti pokazivača |
| IST-3 | Izvoz osobnih podataka iz zajedničkog rada: moj doprinos i zajednički tekst, bez ritma, bilješki i razgovora drugih | Test s tri člana ne nalazi tuđe zapise |
| IST-4 | Odlazak člana i brisanje: pristup daljnjem radu prestaje odmah, a zapisi nastali za članstva ostaju osobi (D-344); doprinos ostaje pripisan | Pravilo je u obavijesti; predani rad ostaje cijel (isto GR-193) |
| IST-5 | Ritam i tempo svakog člana vidi samo taj član i nastavnik, nikad ostali u timu | Test odbija čitanje kolege iz tima |
| IST-6 | Proba tuđeg pristupa i opterećenja za vezu uživo | Uklonjenom članu veza se prekida, a predaja radi pod vršnim opterećenjem |

### Sigurnosne stavke SIG-01 do SIG-140

Naslovi stavki po fazama i krugovima istraživanja. Stanje pojedine stavke ne vodi se ovdje.

#### Faza 0, odmah, prosinac 2026. i siječanj 2027., bez pravih podataka

- SIG-01 Provjera regije Supabase projekata i Vercel funkcija, zapis u popis podizvršitelja
- SIG-02 Popis svih usluga koje vide osobne podatke: baza, hosting, e-pošta, dnevnici, nadzor, analitika, AI
- SIG-03 Javna stranica privatnosti i kontakta, pošten status integracija
- SIG-04 Staging bez pravih podataka i bez produkcijskih tajni, provjereno
- SIG-05 Rotacija tajni prije pilota i popis tajni bez vrijednosti

#### Faza 1, siječanj 2027., temelj koji blokira prodaju

- SIG-06 Testovi tuđeg pristupa, 14 testova iz specifikacije, u CI, neuspjeh blokira spajanje
- SIG-07 RLS politike na svakoj tablici s podacima fakulteta, test izravno na bazi
- SIG-08 2FA za administratore i ownera dokazana na stagingu, TOTP iz koda u pravi tok
- SIG-09 Dodatna potvrda nastavnika za izvoz evidencije, promjenu ocjene nakon objave i brisanje
- SIG-10 Dnevnik pristupa radi u pravom toku: nastavnik otvori rad, student vidi zapis, drugi student ne vidi
- SIG-11 Hash lanac provjerljiv izvan sustava, test izmijenjene verzije pada
- SIG-12 Sesije: istek, odjava na svakoj širini, poništenje nakon promjene uloge, CSRF i ograničenje pokušaja

#### Faza 2, veljača do travnja 2027., sigurnost i pravno prije pravih podataka

- SIG-13 HZZ prijava pa osnivanje d.o.o., tek tada ugovori i fakture
- SIG-14 DPA prema čl. 28. i ugovor s fakultetom, uvjeti i politika privatnosti provjereni od odvjetnika
- SIG-15 DPIA dovršena s fakultetom, mišljenje službenika za zaštitu podataka, preostali rizik prihvaćen pisano, odluka o čl. 36
- SIG-16 Pravna osnova obrade pisano od fakulteta, obavijest studentima jednostavnim jezikom prije prve prijave, mišljenje studentskog zbora gdje je prikladno
- SIG-17 Popis podizvršitelja s EU mjestom obrade, DPA, zabranom treniranja i rokom obavijesti o promjeni
- SIG-18 Rokovi čuvanja isti u ugovoru, obavijesti i postavkama, automatsko brisanje
- SIG-19 Test brisanja: sučelje, API, pretraga, izvoz, privitak, dnevnik, otisci, kopija nakon rotacije
- SIG-20 Test izvoza studenta, kolegija i cijelog fakulteta, bez retka drugog fakulteta
- SIG-21 Backup: PITR ili dnevne kopije odlučene i uključene, kopija privitaka, izvoz izvan pružatelja šifriran u EU
- SIG-22 Test povratka kopije u odvojeno okruženje s mjerenjem trajanja
- SIG-23 Incident plan s imenima, telefonima, rokovima obavijesti fakultetu i zamjenom za Daniela, proban vježbom na papiru
- SIG-24 AAI@EduHr produkcija i veza računa prema fakultetu ([D-09 i D-104](../../ductus/DECISIONS.md): nema drugog načina prijave)
- SIG-25 Pen test na kandidatu za pilot, kritični i visoki nalazi popravljeni i ponovno testirani
- SIG-26 Osiguranje, podrška s kanalom i rokovima koji odgovaraju osoblju i cijeni, obuka nastavnika da evidencija nije presuda
- SIG-27 Klasifikacija po EU aktu o UI-ju pisano od odvjetnika, članak 50 po AI razini

#### Faza 3, ožujak do ljetnog semestra 2027., pilot s pravim podacima

- SIG-28 AI razine 0 do 3 provedene s vidljivom oznakom, deklaracijom i ugovorom s AI pružateljem bez treniranja, ili pilot bez vanjskog UI-ja
- SIG-29 Tihi znak za velik zalijepljeni dio bez dorade, student vidi isti zapis, razgovor ne presuda
- SIG-30 Kartica što se ne bilježi i paritet pogleda student i nastavnik u prikazu evidencije
- SIG-31 Tjedni pregled sigurnosnog dnevnika u pilotu, zapis tko je pregledao i što je našao
- SIG-32 Postupak prava studenata u praksi: pristup, ispravak, prigovor, brisanje kroz fakultet u roku iz DPA
- SIG-33 Izlazak i predaja arhive: izvoz fakultetu nakon roka, brisanje u Ducturi, brisanje ključa fakulteta kad ključ postoji

#### Faza 4, nakon prvog plaćenog pilota, rast

- SIG-34 Ključ po fakultetu dokazan testom rotacije i brisanja, ili pošteno prijavljen nedostatak s rokom
- SIG-35 Provjera sličnosti u produkciji unutar ustanove uz ugovor i DPIA, otisci s rokom i brisanjem
- SIG-36 Zaštita od automatizacije u produkciji tek nakon mjerenja na pravim sesijama uz privolu i kalibracije
- SIG-37 Zajednički korpus preko fakulteta samo uz ugovore svih strana i novu DPIA
- SIG-38 ISO 27001 ISMS u laganom obliku, pa certifikacija ili SOC 2 kad prihod nosi
- SIG-39 Godišnji pen test i pri velikoj promjeni, redovito skeniranje postavki i ovisnosti
- SIG-40 Desktop i zaključavanje uređaja samo za ispitni režim uz zasebnu DPIA, ugovor i pravnu procjenu

#### Krug 1, napadna površina aplikacije

- SIG-41 Sigurno učitavanje privitaka
- SIG-42 Sanitizacija bogatog teksta i uvoza
- SIG-43 Zaštita od SSRF kod dohvaćanja izvora
- SIG-44 Ograničenje zlouporabe i troška
- SIG-45 Sigurnost API-ja na razini polja
- SIG-46 Integritet integracija i webhook poruka
- SIG-47 Sigurnost obavijesti i e-pošte
- SIG-48 Zaglavlja preglednika i predmemorija osjetljivih stranica
- SIG-49 Sigurnost lanca opskrbe softvera
- SIG-50 Modeliranje prijetnji po funkciji

#### Krug 2, inženjerstvo privatnosti

- SIG-51 Evidencija aktivnosti obrade i karta tokova podataka
- SIG-52 Privatnost po zadanoj postavci po kolegiju
- SIG-53 Pseudonimizacija izvan glavnog prikaza
- SIG-54 Širenje ispravka
- SIG-55 Studenti mlađi od 18 godina i dodatna ranjivost
- SIG-56 Pristupačnost kao uvjet poštenog postupka
- SIG-57 Kolačići i lokalna pohrana bez praćenja
- SIG-58 Procjena prijenosa i zahtjevi vlasti prema podizvršiteljima
- SIG-59 Zahtjevi tijela vlasti prema Ducturi
- SIG-60 Sintetički i maskirani testni podaci

#### Krug 3, ljudi, rad i otpornost

- SIG-61 Životni ciklus pristupa ljudi i izvođača
- SIG-62 Pristup produkciji samo po potrebi
- SIG-63 Izlazak od podizvršitelja i koncentracija rizika
- SIG-64 Upravljanje ranjivostima i rokovi zakrpa
- SIG-65 Promjene u osjetljivim rokovima
- SIG-66 Nadzor dostupnosti bez sadržaja
- SIG-67 Vrh opterećenja u roku predaje
- SIG-68 Dijeljeno računalo i trag na uređaju
- SIG-69 Kopije otporne na ucjenjivački softver
- SIG-70 Socijalni inženjering prema podršci

#### Krug 4, integritet dokaza, AI i pošten postupak

- SIG-71 Integritet vremena i spor oko roka
- SIG-72 Grupni rad i pripisivanje doprinosa
- SIG-73 Ubrizgavanje uputa kroz tekst i izvore prema AI modelu
- SIG-74 Ponovljivost AI prijedloga
- SIG-75 Provjera poštenja pravila znaka i AI prijedloga
- SIG-76 Pošten postupak i brisanje znaka kad je student oslobođen sumnje
- SIG-77 Zadržavanje zbog postupka nasuprot brisanju
- SIG-78 Metapodaci izvoza i ubrizgavanje formula
- SIG-79 Autorska prava u izvještaju sličnosti
- SIG-80 Prava studenta na vlastiti rad

#### Krug 5, upravljanje, nabava i rast

- SIG-81 NIS2 i Zakon o kibernetičkoj sigurnosti
- SIG-82 Kvalificirani vremenski žig i pečat, procjena
- SIG-83 Predaja u arhivu fakulteta s metapodacima
- SIG-84 Kontinuitet poslovanja i ključna osoba
- SIG-85 Domena, DNS i certifikati
- SIG-86 Službenik za zaštitu podataka za Ducturu, procjena
- SIG-87 Izvještaj o transparentnosti
- SIG-88 Rast izvan Hrvatske po ćelijama
- SIG-89 Sigurnost uređaja ljudi koji održavaju sustav
- SIG-90 Nepromjenjiv sigurnosni dnevnik

#### Krug 6, platforma i okruženja u dubinu

- SIG-91 Pogledi i funkcije baze koje zaobilaze RLS. Faza 1, blokira prave podatke
- SIG-92 Realtime kanali, broadcast i presence
- SIG-93 Vercel preview okruženja
- SIG-94 Popis dopuštenih adresa povratka nakon prijave
- SIG-95 Treće strane u pregledniku
- SIG-96 AI alati za kodiranje i oblaci pisaca koda
- SIG-97 security.txt i koordinirano otkrivanje ranjivosti
- SIG-98 Metapodaci učitanih datoteka
- SIG-99 Offline rad, PWA i predmemorija preglednika
- SIG-100 Lekta i dohvaćanje citata, što točno izlazi

#### Krug 7, životni ciklus identiteta i prava u praksi

- SIG-101 AAI atributi i OIB koji se ne prima
- SIG-102 Isti čovjek, više konteksta
- SIG-103 Upis, ispis i prijenos kolegija u novu akademsku godinu
- SIG-104 Odlazak nastavnika, zamjena i vanjski mentor
- SIG-105 Pristup nakon završetka studija
- SIG-106 Zabrana glumljenja korisnika
- SIG-107 Oporavak računa i resetiranje druge provjere
- SIG-108 Zahtjev za pristup podacima u praksi
- SIG-109 Verzije obavijesti i dokaz što je student vidio
- SIG-110 Upis ocjene natrag i usklađivanje

#### Krug 8, Nastava, analitika i ljudi u tekstu

- SIG-111 Nastava uživo, pogled nastavnika u rad u nastajanju
- SIG-112 Analitika nastavnika kao nadzor zaposlenika
- SIG-113 Predviđanje rizika od odustajanja i slična analitika učenja
- SIG-114 Otkrivanje nevolje u tekstu studenta
- SIG-115 Uznemiravanje u komentarima i grupnom radu
- SIG-116 Tuđi podaci u istraživačkim radovima
- SIG-117 Diktiranje i glas
- SIG-118 Formule i tehnički crtež, prikaz bez izvršavanja
- SIG-119 Javna provjera potvrde predaje bez otkrivanja rada
- SIG-120 Pretraga unutar aplikacije bez curenja kroz isječke

#### Krug 9, AI pružatelj i korpus u dubinu

- SIG-121 Nulto čuvanje kod AI pružatelja, dokaz i iznimke
- SIG-122 Zabrana značajki s trajnim stanjem kod AI pružatelja
- SIG-123 Vektorski prikazi teksta jesu osobni podaci
- SIG-124 Brisanje iz vektorskog indeksa do kraja
- SIG-125 Podrijetlo korpusa i pravo rudarenja teksta
- SIG-126 Akt o UI-ju u praksi: oznaka, pismenost, uloge
- SIG-127 Dokumentacija modela i promjena modela kod pružatelja
- SIG-128 Šteta iz AI prijedloga i ispravak
- SIG-129 Zlouporaba korpusa sličnosti
- SIG-130 Sintetički podaci ne nastaju iz pravih radova

#### Krug 10, izvedba DPIA, pen testa i ugovora

- SIG-131 Bodovanje rizika u DPIA i potpis preostalog rizika
- SIG-132 Rok prethodnog savjetovanja u planu unatrag
- SIG-133 Sažetak DPIA za studente i fakultet
- SIG-134 Pen test, priprema i pravila angažmana
- SIG-135 Pen test, dokaz za fakultet bez predaje oružja
- SIG-136 Popravak nalaza, rokovi i vratašca plaćenog ugovora
- SIG-137 Akt o podacima, izlazak iz usluge u ugovoru
- SIG-138 Akt o kibernetičkoj otpornosti, granica desktopa
- SIG-139 DPA u radu: revizija, pomoć, potvrda brisanja
- SIG-140 Paket odgovora za sigurnosni upitnik nabave

## Prihvat po poslu

Tehnički kriteriji iz poglavlja 36.6, bez jednog ukupnog postotka:

- Poznati gubitak potvrđeno sačuvanog rada: 0.
- Poznata tiha prepisivanja: 0.
- Pogrešno predane revizije: 0.
- Otvorene P0 greške u obveznom opsegu: 0.
- A01 do A10: 10 od 10 na istoj zamrznutoj kombinaciji.
- Potvrđene nužne stavke: 40 od 40.
- Nepotpuna evidencija predstavljena kao potpuna: 0.
- Vjernost potpune podržane evidencije na prihvatnom skupu: 100 posto.
- Povrat sintetičke sigurnosne kopije: obvezan i izmjeren.
- Kritične promjene bez potrebnog neovisnog pregleda: 0.
- Strani pristup u testovima tuđeg pristupa: 0 prolaza.
- Brisanje i izvoz: testirani, bez tuđeg retka i bez povratka obrisanog.
- Pravi studentski podaci prije vratašaca 3: 0.

Student vjeruje Ducturi kad može pisati, prekinuti rad, nastaviti, oporaviti sadržaj i razumjeti stanje dokumenta. Ustanova vjeruje Ducturi kad može upravljati korisnicima, pravilima, predajama, ovlastima, privatnošću, oporavkom, podrškom, vlastitim podacima i izlaskom iz sustava. Obje rečenice dokazuju se poslovima SP01 do SP55, ne prezentacijom.

## Glavni rizici

1. Gubitak rada i neistinito spremanje, SP01 do SP05, RSK-01 i RSK-02.
2. Pogrešna predana revizija, SP06, RSK-03.
3. Pogrešan identitet i curenje između ustanova, SP13 do SP17, RSK-04.
4. Netočna rekonstrukcija i nepotpuna evidencija kao potpuna, SP10 i SP11, RSK-06 i RSK-07.
5. Evidencija upotrijebljena kao jedini dokaz protiv studenta, SP25 i SP32.
6. Tekst koji ode vanjskom AI pružatelju bez ugovora, SP47.
7. Podizvršitelji čije mjesto obrade nitko nije provjerio, SP33.
8. Backup bez povrata i kopije obrisane zajedno s produkcijom, SP09 i SP39.
9. DPIA i AZOP kasne jer su krenuli prekasno, SP26.
10. Pen test kasni ili se plaćeni pilot potpiše prije ponovnog testa, SP43 i SP46.
11. Daniel bez zamjenika u incidentu, SP40, RSK-20.
12. Institucionalna odobrenja za prave podatke, vratašca 3, RSK-19.

## Otvoreno (odlučuje Daniel)

- C16 pravno mišljenje i neovisna sigurnosna provjera, narudžba u prvom valu, SP43.
- C23 operativni zamjenik, imenovanje u prvom valu, vježba prije druge kontrolne točke, SP40.
- D7 DPIA i odgovarajuća odobrenja u drugom valu kao odluka, završetak prije pravih podataka, SP26.
- D3 produkcijski računi i tajne u drugom valu, SP35.
- NF-6 rok čuvanja ključa pečaćene poruke u drugom valu, SP51.
- C17 poslovna organizacija u drugom valu uz HZZ redoslijed: registracija, prijava na natječaj, tek tada d.o.o., ugovori i fakture.
- Proračun pen testa (iznos je u privatnoj mapi cijene), izvođač i opseg po ponudama, SP46.
- PITR 7 dana oko (iznos je u privatnoj mapi cijene) mjesečno po produkcijskom projektu ili dnevne kopije s većim gubitkom, odluka uz cijenu pilota, SP39. Cijena za provjeru kod pružatelja prije ugovora.
- AI pružatelj za razine 2 i 3 ili pilot bez vanjskog UI-ja, SP47. Bez ugovora i zabrane treniranja tekst ne ide van.
- Rokovi čuvanja kao prijedlog fakultetu, SP28.
- Ključ po fakultetu prije pilota ili pošteno prijavljen nedostatak s rokom, SP51.
- Vanjski službenik za zaštitu podataka za d.o.o. ako procjena SIG-86 kaže da treba, cijena prije ugovora, SP48.
- Nepromjenjiva kopija i nepromjenjiv dnevnik u cijenu pilota ili kao stavka rasta, SP39 i SP42.
- Kvalificirani vremenski žig samo ako fakultet traži jaču dokaznu snagu i cijena po predaji stane u pilot, SIG-82.
- Nastava uživo samo s oznakom studentu, dnevnikom gledanja i isključenim snimanjem zadano, SP21 i SIG-111.
- Analitika predviđanja i rang liste nastavnika ne grade se, granica u ugovor i DPIA, SP32.

## Izvori koje ovaj plan zamjenjuje

- `docs/plan/MASTER-5-DIO-10-SIGURNOST-POUZDANOST.md`
- `docs/plan/PLAN-SIGURNOST.md`
- `docs/plan/SIGURNOST-GDPR-ISTRAZIVANJE-2026-12-24.md`

Ne zamjenjuje `docs/plan/DPIA-OBRADE.md`: pravni dokument ostaje.
