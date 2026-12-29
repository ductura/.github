# Master 5, dio 10: sigurnost i pouzdanost

Prilog Master planu 5.0, jedinom glavnom planu. Ne širi opseg i nije zaseban plan. Razrađuje poglavlje 11 (F1 pouzdanost i zaštita rada), poglavlje 24 (institucionalna spremnost), poglavlje 25 (privatnost i sigurnost), scenarije A05 do A10 iz poglavlja 31, rizike i odluke iz poglavlja 37 i operativni red iz poglavlja 39.

Temelj, dokumenti Ducture: sigurnost-gdpr-istrazivanje-2026-12-24.md sa 140 stavki SIG-01 do SIG-140, pravno/gdpr-dpia-nacrt.md, pravno/c16-c23-plan-2026-12-29.md, funkcije/zahtjev-dvostruka-verifikacija.md, funkcije/aai-isvu-istrazivanje-2026-12-24.md, funkcije/dijelovi-kako-funkcionira/03-sigurnost-privatnost.md, pregled implementacije od 23.12.2026. i plan do kraja od 23.12.2026. Ovaj prilog te dokumente ne zamjenjuje. On ih pretvara u poslove s vlasnikom, rokom, dokazom i rizikom. Broj SIG u poslu znači da se detaljan opis i dokaz čitaju u istraživanju od 24.12.

Jedna rečenica cijelog dijela: student ne smije izgubiti rad, tuđa osoba ne smije vidjeti rad, evidencija ne smije lagati, a pravi studentski podaci ne ulaze dok vratašca iz ovog priloga nisu prođena dokazom, ne tvrdnjom.

## Stanje danas, pošteno

- Specifikacija je detaljna, dokaz u stvarnom sustavu uglavnom nedostaje. Pregled od 23.12.2026. sigurnost i privatnost ocjenjuje sa 43 posto na 7 stavki.
- Djelomično postoji: ovlasti i RLS, dnevnik pristupa, hash lanac, sesije, dvostruka verifikacija u kodu, lokalno i potvrđeno udaljeno spremanje, restart servera s trajnošću.
- Nije dokazano ili ne postoji: testovi tuđeg pristupa u CI, brisanje s testom, izvoz s testom, backup s testom povratka, DPIA, DPA, popis podizvršitelja s regijama, incident plan proban vježbom, pen test.
- AAI@EduHr produkcija nije odobrena ni gotova i ISVU nije odobren. To se ne smije reći fakultetu kao gotovo. Staging koristi demo davatelja identiteta.
- Do vratašaca za prave podatke rade se samo sintetičke ustanove, sintetički korisnici i izmišljeni radovi. Demo podaci označeni su kao izmišljeni.
- Spojeno nije prihvaćeno. Prihvaćeno znači dokaz stvarnog ponašanja na zamrznutoj kombinaciji verzija, po potrebi na stagingu, i zapis SHA, okruženja i rezultata.

## Pravila koja vrijede za svaki posao

1. Jedan vlasnik kritičnog modula. Najviše dva PR-a po integracijskom valu. Server i ugovor prije ovisnog klijenta.
2. Neovisan pregled obvezan za prijavu, sesije, ovlasti, migracije, evidenciju, predaju, izvoz, brisanje i CI. Pregled radi sesija koja nije pisala kod, na točnom SHA.
3. Bez slabljenja testova i bez brisanja neuspješnih testova radi zelenog CI-ja. Popravlja se kod u aplikaciji.
4. Bez pravih studentskih podataka, lozinki, OIB-a, adresa prijave i ključeva u repozitorijima, dnevnicima i komentarima. Sigurnosni nalazi idu samo u privatni repozitorij.
5. Bez AI postotka i bez presude. Evidencija je razlog za razgovor. Student vidi isti zapis kao nastavnik, uključujući dnevnik pristupa vlastitom radu.
6. Obrada podataka ne širi se bez odobrenja. Nova funkcija koja dira rad, evidenciju, AI ili izvoz prvo dobiva modeliranje prijetnji, SIG-50.
7. Tvrdnja fakultetu vrijedi samo s dokazom uz nju. Bez dokaza piše za provjeru, plan ili nije.
8. Najnoviji kod ostaje. Stari PR prilagođava se novom mainu ili se preskače, nikad ne prepisuje noviji rad.

Sesije: S01 orkestracija i izdavanje, S02 vizualni editor i mobilno, S03 jezgra editora, S04 server, API i identiteti, S05 podaci, revizije i oporavak, S06 UX, S07 tokovi, izvori i mentorstvo, S08 arhitektura i neovisni pregled, S09 privatnost, sigurnost i institucionalne kontrole, S10 sistemski testovi, S11 vizualni QA i pristupačnost, S12 Replay i vjerodostojnost. Vlasnik posla je prva sesija u stupcu. Druga sesija je neovisan pregled ili obvezna suradnja i ne dijeli vlasništvo.

## Vratašca, tri razine

### Vratašca 1: tehnička kontrolna točka 15.1.2027.

Aktualan ci-ok, V1 i V2 formalno zatvoreni, A01 do A10 deset od deset na stvarnom stogu, 40 od 40 nužnih stavki, nula poznatih P0 u nužnom toku, predaja, mentorstvo i oporavak potvrđeni. Sigurnosni dio: A09 izolacija i A10 odjava prolaze, OS-1 i FAK-14-SRV prolaze, povrat sintetičkih podataka iz backupa dokazan, C16 narudžba i C23 imenovanje pripremljeni za Danielovu odluku. Ako kriterij ne prođe, zapisuje se točno što ne prolazi. Rok se ne pomiče tiho.

### Vratašca 2: fakultetska proba 22.2.2027.

Cijeli studentski i nastavnički tok na demonstracijskoj ustanovi, mobilni tok, Replay odlomka, oporavak sintetičkih podataka, pristupačnost, dokumentacija i operativna podrška. Ako nema odobrenja za prave podatke, proba ostaje na sintetičkim podacima. To nije neuspjeh probe, to je pošten status.

### Vratašca 3: prije prvih pravih studentskih podataka

Sve mora postojati zajedno, bez iznimke koju odobrava sesija: d.o.o. osnovan tek nakon HZZ prijave i u pravom redoslijedu, DPA prema članku 28. GDPR-a, dovršena DPIA s mišljenjem službenika za zaštitu podataka fakulteta i pisano prihvaćen preostali rizik, odluka o prethodnom savjetovanju s AZOP-om prema članku 36., popis podizvršitelja s EU mjestom obrade, testovi tuđeg pristupa u CI, test brisanja, test izvoza, test povratka kopije, incident plan proban vježbom, AAI@EduHr produkcija ili pisano odobrenje fakulteta za drugi način prijave uz DPIA, pen test s popravljenim i ponovno testiranim kritičnim i visokim nalazima, izričito Danielovo odobrenje. Plaćeni pilot s pravim podacima ne potpisuje se prije pen testa i ponovnog testa, ili ugovor sadrži vratašca s pravom raskida, SIG-136.

## Kalendar

- Do 2.1.2027. okruženja i regije: SIG-01 do SIG-05, preview zaštita, popis usluga koje vide osobne podatke, javne stranice bez 404.
- 3.1. do 7.1.2027. pouzdanost jezgre i identitet: OS-1, A05, A06, FAK-14-SRV, očuvanje rada, R-194 i R-203, R-73 i R-61.
- 8.1. do 12.1.2027. A07 do A10, testovi tuđeg pristupa, RLS, sesije, dnevnik pristupa, povrat sintetičkih podataka.
- 13.1. do 15.1.2027. zamrzavanje, generalna proba, neovisan pregled, Danielova provjera na mobitelu, C16 i C23 odluke.
- 16.1. do 31.1.2027. DPIA kreće odmah, registar obrade, matrica ovlasti do kraja, dvostruka verifikacija i dodatna potvrda, privici i sanitizacija, API sigurnost, zaglavlja, lanac opskrbe.
- 1.2. do 22.2.2027. čuvanje, brisanje, izvoz, backup i povrat, incident vježba, opterećenje u roku predaje, generalna proba, zamrzavanje kandidata.
- Veljača do travanj 2027. pravno i sigurnost prije pravih podataka: DPA, DPIA završetak, podizvršitelji, AAI produkcija, pen test na zamrznutom kandidatu, popravci i ponovni test.
- Ožujak do ljetni semestar 2027. pilot s pravim podacima tek nakon vratašaca 3, tjedni pregled sigurnosnog dnevnika, prava studenata u praksi, izlazak i arhiva probani.
- Nakon prvog plaćenog pilota: ključ po fakultetu, provjera sličnosti u produkciji unutar ustanove, zaštita od automatizacije tek nakon mjerenja, ISO 27001 u laganom obliku, godišnji pen test.

## Poslovi A: pouzdanost rada, student ne gubi rad

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| SP01 | OS-1 odbijeno slanje: server odbije promjenu, lokalni sadržaj ostaje, prikaz ne laže o spremanju, student vidi razlog, siguran nastavak, oporavak i preuzimanje gdje je primjenjivo, prekid vjerodostojno označen u reprodukciji bez negativne pretpostavke | S03, S05 | 5.1.2027. | Test prije i poslije prolazi, rad očuvan cijeli, stanje spremanja istinito na mobitelu i računalu | Gubitak rada, P0, RSK-01 i RSK-02 |
| SP02 | Dvanaest obveznih stanja spremanja iz poglavlja 11.2 prikazana istinito: nespremljeno, spremanje na uređaj, spremljeno na uređaju, izvan mreže, čeka sinkronizaciju, sinkronizacija, čeka potvrdu, spremljeno na poslužitelju, sukob, oporavak, nova prijava, problem spremanja | S03, S06 | 7.1.2027. | Svako stanje izazvano u testu i na stagingu, prikaz odgovara stvarnom stanju, student razumije gdje je sadržaj | Neistinito spremanje uništi povjerenje, P0 |
| SP03 | A05 pisanje i sinkronizacija: lokalna izmjena, odgovarajuća transakcija i revizija, zakašnjeli odgovor ne potvrđuje noviju izmjenu, ponovljena identična transakcija bez duplikata | S03, S05 | 6.1.2027. | E2E na stvarnom stogu, test zakašnjelog odgovora i idempotentnosti zelen | Novija izmjena proglašena spremljenom, a nije |
| SP04 | A07 prekid i jedna potvrda: izgubljen odgovor, čekanje potvrde, jedna konačna potvrda, oporavak pozadinske obrade, normalan nastavak | S05, S10 | 8.1.2027. | Prekid simuliran usred pisanja, nema duplikata ni dvostruke predaje, student vidi stanje | Dvostruka predaja ili izgubljena izmjena, P0 |
| SP05 | Obvezni scenariji oporavka iz poglavlja 11.3 bez aktualnog dokaza: prekid mreže, pad preglednika, gašenje uređaja, nedostatak lokalnog prostora, istek sesije usred pisanja, nadogradnja aplikacije usred rada, dvije kartice, sukob dvaju uređaja, prijenos slike, složeni dokument, odjava s nesinkroniziranim promjenama | S05, S10 | 12.1.2027. | Svaki scenarij ima zapis prolaza ili zapisanu blokadu s vlasnikom, nijedan se ne proglašava gotovim bez dokaza | Tihi gubitak u rubnom slučaju koji se dogodi pred rok |
| SP06 | A08 predaja točno odabrane verzije: potvrđena starija i novija lokalna verzija, jasna odluka studenta, nepromjenjiva predaja, noviji sadržaj očuvan, dosljedan prikaz i izvoz, dvostruka predaja odbijena | S04, S07 | 8.1.2027. | Predana revizija zaključana i jednaka odabranoj, novija lokalna postoji, test dvostruke predaje pada kako treba | Pogrešna revizija predana, P0, RSK-03 |
| SP07 | Verzije dokumenta: automatske i imenovane verzije, bilješka, pregled bez izmjene, usporedba, vraćanje kao nova revizija, očuvanje povijesti, izvoz starije verzije, očuvanje predane verzije | S03, S12 | 13.1.2027. | Stara verzija vraćena kao nova, povijest i predana verzija nepromijenjene, test na stagingu | Prepisivanje povijesti ruši evidenciju |
| SP08 | A06 restart i trajnost: stvarno ponovno pokretanje servera, svježi kontekst, četiri jednake vrijednosti prije i poslije, izvršni dokaz V2 formalno evidentiran bez ručnog mijenjanja SHA | S05, S01 | 6.1.2027. | Restart dokazan promjenom procesa, vrijednosti jednake, vs-run.json neizmijenjen, pravilo dokaznog commita zapisano | Dokaz na staroj kombinaciji vrijedi kao aktualan, RSK-18 |
| SP09 | Povrat sintetičkih podataka iz backupa u odvojeno okruženje, SIG-21 i SIG-22 temelj | S05, S09 | 11.1.2027. | Povrat napravljen, vrijeme izmjereno, cjelovitost provjerena po stavkama, zapis datuma i trajanja | Backup postoji, povrat ne radi, otkrije se u incidentu |
| SP10 | Vjerodostojnost evidencije: R-194 i R-203 neispravna evidencija, R-73 i R-61 vjernost Replaya, nepotpuna evidencija nikad prikazana kao potpuna, činjenice, objašnjenja i nepoznato razdvojeni | S12, S08 | 7.1.2027. | Nedopuštena stanja spriječena, rekonstrukcija jednaka snimci, nepodudarna zaustavljena s porukom | Replay laže, P0, RSK-06 i RSK-07 |
| SP11 | Hash lanac provjerljiv izvan sustava, SIG-11: izvoz evidencije provjerava se bez poslužitelja, izmijenjena verzija pada na provjeri, potvrda predaje nosi vrijeme, hash i kolegij, SIG-71 | S12, S09 | 31.1.2027. | Izvoz i vanjska provjera daju isti rezultat, izmjena jednog znaka ruši provjeru, sat sinkroniziran, vrijeme u UTC i zoni fakulteta | Evidencija se može tiho mijenjati, spor oko roka bez dokaza |
| SP12 | Opterećenje i vrh u roku predaje, SIG-67 i matrica performansi PERF-01 do PERF-15: istodobno pisanje, spremanje i predaja cijelog kolegija, red za izvoz i AI ne blokira predaju | S05, S10 | 17.2.2027. | Test opterećenja zapisan s uređajem, verzijom i brojkama, predaja prolazi u vrhu, poruka studentu kaže je li predaja zaprimljena | Pad sustava u roku predaje, najgori mogući trenutak |

## Poslovi B: identitet, ovlasti i izolacija

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| SP13 | A09 izolacija: studenti, nastavnici, mentori, administratori, više ustanova, promjena i ukidanje ovlasti, ograničenja API-ja i podataka, SIG-06 | S09, S10 | 9.1.2027. | Dvije sintetičke ustanove, strani pristup odbijen u sučelju, API-ju i izravno na bazi, testovi u CI blokiraju spajanje | Curenje između ustanova, P0 |
| SP14 | RLS na svakoj tablici s podacima fakulteta i zamke koje zaobilaze RLS: pogledi, funkcije s povišenim pravima, realtime kanali, broadcast i presence, SIG-07, SIG-91, SIG-92 | S04, S09 | 12.1.2027. | Test korisničke uloge baze vidi samo svoje retke, inventura pogleda i funkcija zapisana, kanali bez tuđih podataka | Tablica zaštićena, pogled ili kanal vraća tuđe retke |
| SP15 | Matrica korisničkih ovlasti i A04 ekrani po ulozi: student, nastavnik, mentor, administrator ustanove, platformni administrator, duboke poveznice, pogreške i povratak | S09, S07 | 12.1.2027. | Matrica testirana po ulozi i radnji, zabranjene rute odbijene i kroz duboku poveznicu | Ovlast procure kroz poveznicu ili zaboravljenu rutu |
| SP16 | FAK-14-SRV zaštita od pogrešnog povezivanja računa i AAI atributi bez OIB-a, SIG-101: OIB i broj kartice izričito se ne traže, odbacuju se ako stignu i nikad se ne zapisuju ni u dnevnik | S04, S09 | 5.1.2027. | Serverski test pogrešnog povezivanja prolazi, OIB odbačen i nezapisan, zapis provjere dnevnika | Pogrešan identitet i privatnost, P0, RSK-04 |
| SP17 | Razlikovanje identiteta osobe, pripadnosti ustanovi, studijskog programa, kolegija, aktivnih uloga i povijesnih predaja, FAK-8, FAK-16-SRV, TEH-167, OC-253 | S04, S09 | 31.1.2027. | Student s više studija vidi točne kontekste, pravi razlog nedostupnosti ustanove, granice asistentskih ovlasti testirane | Student vidi tuđi kolegij ili izgubi vlastitu predaju |
| SP18 | Sesije i A10 odjava: istek, odjava na svakoj širini, poništenje nakon promjene uloge, CSRF, ograničenje pokušaja, dvije kartice, drugi korisnik, kontrolirani oporavak, SIG-12 i SIG-68 | S04, S05 | 9.1.2027. | Odjava gasi obje kartice, drugi korisnik ne vidi sadržaj ni dnevnik, lokalni nacrt šifriran ili obrisan pri odjavi, testovi u CI | Lokalni sadržaj ostane sljedećem korisniku na dijeljenom računalu |
| SP19 | Dvostruka verifikacija: administratori i vlasnički pristup produkciji obvezno, studenti samo AAI@EduHr bez dodatne provjere u Ducturi, SIG-08 | S04, S09 | 31.1.2027. | Prijava administratora bez druge provjere pada, s njom prolazi na stagingu, oporavak drugog faktora ide kroz fakultet ili AAI davatelja, SIG-107 | Ukradena administratorska lozinka otvara sve ustanove |
| SP20 | Dodatna potvrda nastavnika za izvoz evidencije, promjenu ocjene nakon objave i brisanje, SIG-09. Službena ocjena ostaje u Merlinu dok ISVU nije odobren | S07, S09 | 31.1.2027. | Test svake radnje bez potvrde pada, s potvrdom prolazi i ostavlja trag u dnevniku | Izvoz ili promjena ocjene bez traga |
| SP21 | Dnevnik pristupa u pravom toku, SIG-10: nastavnik otvori rad, student vidi zapis, drugi student ne vidi, izvoz i gledanje u Nastavi zapisani, SIG-111 temelj | S09, S07 | 12.1.2027. | Prolaz na stagingu mobilno i računalo, isti zapis studentu i nastavniku, bez skrivenih polja | Pristup radu bez traga, student ne zna tko je gledao |
| SP22 | Životni ciklus računa i uloga, SIG-102 do SIG-106: više konteksta iste osobe, upis i ispis kolegija, odlazak nastavnika i zamjena, vanjski mentor, pristup nakon završetka studija, zabrana glumljenja korisnika | S04, S09 | 22.2.2027. | Svaki prijelaz testiran, odlazak ukida pristup isti dan, zamjena vidljiva studentu u dnevniku, nema prikaza kao drugi korisnik bez traga | Bivši nastavnik i dalje vidi radove, podrška glumi studenta |

## Poslovi C: privatnost i GDPR

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| SP23 | Registar obrade podataka iz poglavlja 25.1 i evidencija aktivnosti obrade, SIG-51: naziv, svrha, izvor, odgovorna osoba, ovlašteni korisnici, vidljivost, lokacija, rok čuvanja, ispravak, brisanje, izvoz, ograničenja interpretacije | S09, S08 | 31.1.2027. | Registar bez praznih redaka, karta tokova podataka uz njega, svaka kategorija ima vlasnika | Obrada bez svrhe i roka, DPIA nema temelj |
| SP24 | Razdvajanje podataka iz poglavlja 25.2: privatne studentske bilješke, privatne nastavničke bilješke, objavljeni komentari, predane verzije, procesni događaji, izjave, dnevnik pristupa, dijagnostika | S09, S05 | 31.1.2027. | Test ovlasti po kategoriji, privatna bilješka vidljiva samo vlasniku, mentor i drugi student je ne vide | Curenje privatnih bilješki u evidenciju ili izvoz |
| SP25 | Evidentiranje procesa pošteno, poglavlje 25.3 i SIG-30: obavijest prije pisanja jednaka stvarnom ponašanju, uključeno, isključeno i nepoznato razlikovano, kartica što se ne bilježi, paritet pogleda studenta i nastavnika, bez biometrije i ritma tipkanja kao dokaza | S09, S12 | 22.2.2027. | Isti prikaz bez skrivenih polja provjeren na mobitelu, obavijest uspoređena s ponašanjem sustava | Sustav bilježi više nego što obavijest kaže, pravni i prodajni rizik |
| SP26 | DPIA kreće u siječnju, ne u travnju, SIG-15, SIG-131, SIG-132: bodovanje rizika jednom metodom, mišljenje službenika fakulteta, preostali rizik prihvaćen pisano, odluka o članku 36. i rok AZOP-a 8 tjedana uz produljenje 6 | S09, Daniel | 28.2.2027. | DPIA pilot fakulteta potpisana ili zapisano zašto čeka, sažetak za studente jednostavnim jezikom, SIG-133 | AZOP savjetovanje kasni pa pilot s pravim podacima kasni mjesecima |
| SP27 | Pravna osnova i obavijest studentima, SIG-16 i SIG-109: osnova pisano od fakulteta, obavijest prije prve prijave, verzija obavijesti i dokaz što je student vidio, mišljenje studentskog zbora gdje je prikladno | S09, Daniel | 28.2.2027. | Obavijest objavljena, osnova u ugovoru, sustav bilježi viđenu verziju | Obrada bez osnove, student sazna za evidenciju tek u postupku |
| SP28 | Rokovi čuvanja isti u ugovoru, obavijesti i postavkama, SIG-18: prijedlog rad do kraja akademske godine nakon predaje pa predaja fakultetu ili brisanje, evidencija do kraja žalbe, tehnički dnevnik 90 dana, kopije 30 dana, automatsko brisanje | S09, S05 | 22.2.2027. | Postavka sustava briše testni zapis po roku, rokovi jednaki na sva tri mjesta, zadržavanje zbog postupka samo za taj rad, SIG-77 | Predugo čuvanje verzija i otisaka, sukob s arhivom fakulteta |
| SP29 | Test brisanja, SIG-19: sučelje, API, pretraga, izvoz, privitak, dnevnik, otisci, kopija nakon rotacije, vektori kad postoje, SIG-124 | S05, S09 | 22.2.2027. | Zapis testa bez sadržaja obrisanog rada, obrisano se ne vraća kroz pretragu ni izvoz | Brisanje na zaslonu, sadržaj i dalje u indeksu ili kopiji |
| SP30 | Test izvoza, SIG-20 i SIG-78: student, kolegij i cijeli fakultet, bez retka drugog fakulteta, izvoz se otvara bez računa, lanac se provjerava, metapodaci i formule neutralizirani | S05, S09 | 22.2.2027. | Tri razine izvoza testirane, tuđi redak ne postoji, DOCX i PDF bez skrivene povijesti | Izvoz odnese tuđe podatke ili skrivenu povijest |
| SP31 | Prava studenata i nastavnika u praksi, SIG-32 i SIG-108: pristup, ispravak, prigovor, brisanje kroz fakultet u roku iz DPA, identitet provjeren prijavom bez kopije osobne iskaznice, širenje ispravka SIG-54 | S09, S07 | 31.3.2027. | Vježba s testnim zahtjevom riješena u roku, tuđi podaci redaktirani, evidencija rokova vođena | Zahtjev čeka bez vlasnika, rok GDPR-a probijen |
| SP32 | Granice analitike i pošten postupak, SIG-75, SIG-76, SIG-112, SIG-113: bez rang lista nastavnika, bez predviđanja rizika odustajanja, tihi znak testiran na diktiranju, pomoćnoj tehnologiji i mobilnom pisanju, znak se briše kad je student oslobođen sumnje | S09, S12 | 31.3.2027. | Granica zapisana u ugovor i DPIA, pošteni testni radovi bez znaka, postupak žalbe opisan | Evidencija postane nadzor zaposlenika ili jedini dokaz protiv studenta |

## Poslovi D: operativna sigurnost i pouzdanost sustava

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| SP33 | Regije i podizvršitelji, SIG-01, SIG-02, SIG-17, SIG-58: Supabase i Vercel regija provjerena, popis svih usluga koje vide osobne podatke, DPA, zabrana treniranja, rok obavijesti o promjeni, procjena prijenosa izvan EGP-a | S09, S04 | 2.1.2027. za regije, 28.2.2027. za popis | Snimka postavke i zapis regije, popis bez praznih redaka, ako je izvan EU plan migracije prije pravih podataka | Tvrdnja podaci u EU nije istina, regija se naknadno ne mijenja |
| SP34 | Okruženja odvojena, SIG-04, SIG-60, SIG-93, SIG-94: staging bez pravih podataka i produkcijskih tajni, preview zaštita uključena, popis dopuštenih adresa povratka bez zamjenskog znaka, sintetički podaci u demo, Lab i pen testu | S04, S09 | 7.1.2027. | Zapis provjere po okruženju, stari preview ne otvara bazu, token ne ide na tuđi projekt | Preview javno dostupan i spojen na pravu bazu |
| SP35 | Tajne i pristup produkciji, SIG-05, SIG-61, SIG-62, SIG-89: popis tajni bez vrijednosti, rotacija prije pilota, pristup samo po potrebi i vremenu, izvanredni pristup uz zapis i naknadni pregled, tromjesečni pregled pristupa, uređaji sa šifriranim diskom | S09, S04 | 31.1.2027. | Popis s datumima rotacije, zapis pregleda pristupa, osoba koja deploya ne odobrava vlastitu kritičnu promjenu | Jedna ukradena tajna ili stalan pristup sadržaju radova |
| SP36 | Napadna površina sadržaja, SIG-41, SIG-42, SIG-43, SIG-98, SIG-118: privici po vrsti i sadržaju, veličina prije obrade, sanitizacija bogatog teksta i uvoza, zaštita od SSRF kod dohvaćanja izvora, metapodaci datoteka uklonjeni, formule i SVG bez izvršavanja | S04, S08 | 31.1.2027. | Test zlonamjernog privitka, uvoza i poveznice pada kako treba, EXIF s položajem ne prolazi | Uvezeni dokument ili slika izvrši kod ili oda položaj studenta |
| SP37 | API sigurnost na razini polja, ograničenje zlouporabe i zaglavlja, SIG-44, SIG-45, SIG-47, SIG-48, SIG-57, SIG-95: korisnik ne šalje ulogu, fakultet, ocjenu ni AI razinu, odgovor ne vraća skrivena polja, ograničenja po korisniku i fakultetu, CSP i ostala zaglavlja, samo nužni kolačići, bez snimanja sesije | S04, S09 | 31.1.2027. | Testovi polja i ograničenja u CI, zaglavlja provjerena na stagingu, obavijest e-poštom bez teksta rada i ocjene | Skriveno polje u API-ju oda evidenciju, trošak AI-ja iscrpljen zlouporabom |
| SP38 | Lanac opskrbe i ranjivosti, SIG-49, SIG-64, SIG-85, SIG-96, SIG-97: zaključane ovisnosti, SBOM, Actions vezane uz točnu reviziju, najmanje ovlasti CI poslova, rokovi zakrpa po težini, domena i DNS s dvostrukom verifikacijom, security.txt, pravila AI alata za kodiranje | S08, S09 | 22.2.2027. | Izvještaj skeniranja uz izdanje, iznimke od roka zapisane s vlasnikom, security.txt važeći | Ranjiva ovisnost ili preuzeta zastarjela poddomena |
| SP39 | Backup i povrat do kraja, SIG-21, SIG-22, SIG-69: PITR ili dnevne kopije odlučene i uključene, kopija privitaka, šifriran izvoz izvan pružatelja u EU, jedna kopija nepromjenjiva ili izdvojena od produkcijskih vjerodajnica, povrat u odvojeno okruženje s mjerenjem | S05, S09 | 22.2.2027. | Postavke kopija zapisane, prvi izvoz napravljen, povrat izmjeren, ciljevi povratka tek tada u ugovor | Ucjenjivački softver obriše i kopije, gubitak svih radova |
| SP40 | Incident plan i kontinuitet, SIG-23, SIG-59, SIG-70, SIG-84: imena, telefoni, rokovi obavijesti fakultetu, zamjena za Daniela, zahtjevi tijela vlasti, socijalni inženjering prema podršci, pristup u nuždi do domene, repozitorija i podizvršitelja bez dijeljenja lozinki | S09, Daniel | 22.2.2027. | Vježba na papiru provedena i zapisana, C23 zamjenik imenovan do 15.1. i proban prije 22.2. | Incident čeka Daniela koji nije dostupan, rok obavijesti probijen |
| SP41 | Nadzor dostupnosti bez sadržaja i promjene u osjetljivim rokovima, SIG-65, SIG-66: sintetička provjera prijave i spremanja, upozorenja bez teksta rada, zamrzavanje nehitnih promjena u tjednima predaje, prekidač za gašenje funkcije, povratak na prethodnu verziju proban | S05, S10 | 22.2.2027. | Upozorenje stiže bez sadržaja, povratak verzije proban na stagingu, migracije unatrag kompatibilne | Nova funkcija padne u tjednu predaje bez brzog gašenja |
| SP42 | Nepromjenjiv sigurnosni dnevnik, SIG-90: dnevnik pristupa i sigurnosni dnevnik odvojeni od produkcijske baze, u EU, zaštićeni od brisanja i izmjene u roku zadržavanja, administrator ne briše zapis vlastite radnje, tjedni pregled u pilotu SIG-31 | S09, S05 | 31.3.2027. | Test brisanja zapisa pada, zapisi tjednog pregleda postoje s imenom preglednika | Trag pristupa obriše onaj tko je pristupio |

## Poslovi E: prije pravih podataka i pilot

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| SP43 | C16 pravno mišljenje i neovisna sigurnosna provjera naručeni: voditelj i izvršitelj, osnova, AAI atributi, evidencija, čuvanje, prava, DPA, podizvršitelji, AI razine, korpus, autorska prava, znak za razgovor, incident. Najmanje tri ponude za pen test istog opsega | S09, Daniel | 15.1.2027. narudžba | Fiksne ponude s opsegom, rokom i što nije uključeno, Daniel bira izvođača, ništa plaćeno prije HZZ i d.o.o. provjere ako plaća tvrtka | Pravno i pen test kasne pa vratašca 3 kasne |
| SP44 | DPA i ugovor s fakultetom, SIG-14, SIG-80, SIG-137, SIG-139: članak 28., revizija ili zamjenski dokaz, rokovi pomoći kraći od rokova fakulteta, potvrda brisanja, autorska prava ostaju studentu, izlazak iz usluge po aktu o podacima | S09, Daniel | 31.3.2027. | Verzija provjerena od odvjetnika, potpisana ili spremna za potpis nakon d.o.o. | Ugovor bez DPA, fakultet ne smije dati prave podatke |
| SP45 | AAI@EduHr produkcija i veza računa prema fakultetu, SIG-24, ili pisano odobrenje fakulteta za drugi način prijave uz DPIA. ISVU samo odobrene mogućnosti, upis ocjene natrag tek uz dodatnu potvrdu i idempotentnost, SIG-46 i SIG-110 | S04, S09 | Prije pravih podataka | Student se prijavljuje pravim AAI računom na pilot fakultetu ili pisano odobrenje postoji, bez tvrdnje da je gotovo prije dokaza | Pilot krene na demo prijavi s pravim studentima |
| SP46 | Pen test na zamrznutom kandidatu, SIG-25, SIG-134, SIG-135, SIG-136: sintetički podaci više fakulteta, računi svake uloge, web, API, izolacija, prijava, predaja, izvoz, Replay, pohrana i backup, retest uključen, proračun 4.500 do 8.000 EUR za provjeru ponudama | S09, S08 | Prije pravih podataka | Izvještaj i ponovni test, kritični i visoki nalazi popravljeni, fakultet dobiva potvrdu i sažetak, cijeli izvještaj samo pod NDA | Kritičan nalaz otkrije se tek na pravim podacima |
| SP47 | AI razine 0 do 3 provedene, SIG-28, SIG-73, SIG-74, SIG-100, SIG-121, SIG-122, SIG-126, SIG-128: razina 0 ne šalje ništa van, Lekta i citati zapisuju što točno izlazi, pružatelj bez treniranja i s nultim čuvanjem ili pilot bez vanjskog UI-ja, prijedlog se ne umeće sam, deklaracija vidljiva nastavniku | S07, S09 | Prije pravih podataka | Svaka razina testirana, tekst ne ide van bez ugovora, oznaka i evidencija prijedloga rade | Tekst studenta ode pružatelju koji ga čuva ili trenira na njemu |
| SP48 | Klasifikacija po EU aktu o UI-ju, SIG-27 i SIG-126, procjena NIS2 i zakona o kibernetičkoj sigurnosti SIG-81, procjena službenika za zaštitu podataka za d.o.o. SIG-86, granica desktopa SIG-138 | S09, Daniel | 31.3.2027. | Pisano mišljenje odvjetnika uz ponudu, procjene zapisane s datumom i vlasnikom | Obveza se otkrije tek u nabavi fakulteta |
| SP49 | Javne stranice i paket za nabavu, SIG-03, SIG-56, SIG-140: privatnost i kontakt bez 404, pošten status integracija, izjava o pristupačnosti, odgovori na sigurnosni upitnik s dokazom, datumom i vlasnikom uz svaki odgovor | S09, S06 | 31.1.2027. stranice, 31.3.2027. paket | Stranice rade na mobitelu bez tvrdnje GDPR usklađenosti, odgovor bez dokaza glasi za provjeru | Prodajna tvrdnja bez dokaza, gubitak povjerenja u nabavi |
| SP50 | Izlazak fakulteta i arhiva, SIG-33, SIG-63, SIG-83, SIG-105: izvoz nakon roka, paket s popisom datoteka i otiscima, potvrda primitka fakulteta tek nakon koje Ductura briše, izlazak od podizvršitelja proban, diplomirani student izvozi prije brisanja | S05, S09 | 30.4.2027. | Vježba izvoza i brisanja na testnom fakultetu, arhiva čitljiva bez Ductura računa | Fakultet zaključan u Ducturi, arhiva nečitljiva bez računa |

## Poslovi F: nakon prvog plaćenog pilota

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| SP51 | Ključ po fakultetu dokazan testom rotacije i brisanja, SIG-34, ili pošteno prijavljen nedostatak s rokom. NF-6 rok čuvanja ključa pečaćene poruke odlučen do 22.2.2027. | S04, S09 | Nakon pilota | Test čitanja stare verzije nakon rotacije, brisanje ključa briše čitljivost | Ključ obećan, rotacija lomi stare verzije |
| SP52 | Provjera sličnosti u produkciji unutar ustanove, SIG-35, SIG-79, SIG-123, SIG-125, SIG-129: indeksiranje tek uz ugovor i DPIA, otisci i vektori s rokom i brisanjem, podrijetlo korpusa zapisano, student vidi isti izvještaj, bez postotka presude | S09, S12 | Nakon pilota | Indeks nastaje tek nakon ugovora, brisanje uključuje vektore do kraja, izvještaj pokazuje najkraći nužan ulomak | Korpus bez prava, tuđi tekst umnožen bez osnove |
| SP53 | Zaštita od automatizacije u produkciji tek nakon mjerenja na pravim sesijama uz privolu i kalibracije, SIG-36. Zajednički korpus preko fakulteta zadano ne, SIG-37 | S09, S12 | Nakon pilota | Lažno pozitivni na poštenim načinima unosa mjereni i niski prije puštanja | Pošten student označen kao automatizacija |
| SP54 | ISO 27001 ISMS u laganom obliku, pa certifikacija ili SOC 2 kad prihod nosi, SIG-38. Godišnji pen test i pri velikoj promjeni, SIG-39. Izvještaj o transparentnosti, SIG-87 | S09, S01 | Nakon pilota | Politike s vlasnikom i pregledom, evidencija incidenata, izvještaji po godini | Certifikat obećan prije nego postoji |
| SP55 | Rast izvan Hrvatske po ćelijama, SIG-88: nova država znači lokalno pravo, jezik obavijesti, EU mjesto obrade, odvajanje po fakultetu ili državi, bez spajanja korpusa i statistike preko granica po zadanoj postavci. Desktop i zaključavanje uređaja samo za ispitni režim uz zasebnu DPIA, SIG-40 | S09, S01 | Nakon pilota | Procjena po državi zapisana prije ulaska, zasebna DPIA prije gradnje desktopa | Hrvatski model prenesen bez lokalne provjere |

## Prihvat sigurnosti i pouzdanosti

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

## Najveći rizici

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

## Danielove odluke

- C16 pravno mišljenje i neovisna sigurnosna provjera, narudžba do 15.1.2027., SP43.
- C23 operativni zamjenik, imenovanje do 15.1.2027., vježba prije 22.2.2027., SP40.
- D7 DPIA i odgovarajuća odobrenja do 22.2.2027. kao odluka, završetak prije pravih podataka, SP26.
- D3 produkcijski računi i tajne do 22.2.2027., SP35.
- NF-6 rok čuvanja ključa pečaćene poruke do 22.2.2027., SP51.
- C17 poslovna organizacija do 22.2.2027. uz HZZ redoslijed: registracija, prijava na natječaj, tek tada d.o.o., ugovori i fakture.
- Proračun pen testa 4.500 do 8.000 EUR, izvođač i opseg po ponudama, SP46.
- PITR 7 dana oko 100 USD mjesečno po produkcijskom projektu ili dnevne kopije s većim gubitkom, odluka uz cijenu pilota, SP39. Cijena za provjeru kod pružatelja prije ugovora.
- AI pružatelj za razine 2 i 3 ili pilot bez vanjskog UI-ja, SP47. Bez ugovora i zabrane treniranja tekst ne ide van.
- Rokovi čuvanja kao prijedlog fakultetu, SP28.
- Ključ po fakultetu prije pilota ili pošteno prijavljen nedostatak s rokom, SP51.
- Vanjski službenik za zaštitu podataka za d.o.o. ako procjena SIG-86 kaže da treba, cijena prije ugovora, SP48.
- Nepromjenjiva kopija i nepromjenjiv dnevnik u cijenu pilota ili kao stavka rasta, SP39 i SP42.
- Kvalificirani vremenski žig samo ako fakultet traži jaču dokaznu snagu i cijena po predaji stane u pilot, SIG-82.
- Nastava uživo samo s oznakom studentu, dnevnikom gledanja i isključenim snimanjem zadano, SP21 i SIG-111.
- Analitika predviđanja i rang liste nastavnika ne grade se, granica u ugovor i DPIA, SP32.

## Izlaz po kontrolnim točkama

15.1.2027. jedan zapis: kombinacija SHA, ci-ok, V1, V2, A01 do A10 rezultat po scenariju, SP01 do SP22 rezultat po poslu koji dospijeva, P0 popis, blokade s vlasnikom i rokom, C16 i C23 status, odluka o probi 22.2.

22.2.2027. jedan zapis: kandidati izdanja, demonstracijska ustanova, cijeli studentski i nastavnički tok, oporavak sintetičkih podataka, brisanje i izvoz testirani, incident vježba, popis otvorenih ograničenja, odluka o institucionalnom pilotu i je li proba ostala na sintetičkim podacima.

Prije pravih podataka jedan zapis vratašaca 3: d.o.o. i redoslijed, DPA, DPIA i AZOP odluka, podizvršitelji i regije, testovi tuđeg pristupa, brisanje, izvoz, povrat kopije, incident vježba, AAI status, pen test i ponovni test, Danielovo izričito odobrenje. Bez jednog ukupnog postotka dovršenosti i bez tvrdnje koju dokaz ne nosi.
