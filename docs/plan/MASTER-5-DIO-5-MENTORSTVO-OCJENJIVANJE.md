# Master 5, dio 5: mentorstvo i ocjenjivanje

> Pravilo od 29.12.2026.: zadaci nemaju datumske rokove, radi se po redoslijedu, prioritetu, ovisnostima i valovima. Vanjski rokovi natječaja, konferencija i HZZ-a ostaju.

Prilog uz [PLAN.md](PLAN.md), razrada Mastera 5.0. Ne širi opseg i nije zaseban plan. Razrađuje poglavlje 17, F6 Mentorstvo i nastavničko iskustvo, poglavlje 18, Predaja, dorada i vrednovanje, i nastavničku početnu stranicu iz poglavlja 12.3. Povezan je s dijelom 1, 40 nužnih stavki u prvom valu, i dijelom 2, editor, posebno poslovima E26 do E34. Reprodukcija nastanka rada je zaseban dio i ovdje se koristi samo kao ulaz u pregled i ocjenu.

Temelj: PLAN.md, MASTER-5-IZVRSNI-PLAN.md, MASTER-5-DIO-1-40-STAVKI.md, MASTER-5-DIO-2-EDITOR.md, ocjenjivanje-rubrika-istrazivanje-2026-12-24.md s 416 numeriranih funkcija i pilot jezgrom od 36 funkcija, editor-pregled-nastavnik-2026-12-24.md i grupni-rad-istrazivanje-2026-12-24.md. Brojevi funkcija ocjenjivanja u zagradama odnose se na to istraživanje.

## Pravila koja vrijede za cijeli dio

1. Službena ocjena za prvi institucionalni tok upisuje se u Merlinu. Ductura daje rubriku, bodove po kriteriju, povratnu informaciju i izvoz za upis. Ne tvrdi se da Ductura upisuje službenu ocjenu i ne obećava se veza s ISVU-om prije ugovora i ovlasti.
2. Proces pisanja nije formula za ocjenu. Nema AI postotka, nema presude o autorstvu, nema rangiranja studenata po sumnji, znaku ili ocjeni. Tihi znak za velik zalijepljeni blok bez revizije je razlog za razgovor, student vidi isti zapis i može ga objasniti.
3. AI ne predlaže bodove u pilotu. Funkcija 96 ostaje iza pilota, tek uz pravnu provjeru, DPIA, mjerenje pristranosti i ugovor. Ista rubrika vrijedi za studenta koji koristi dopušteni AI i za studenta koji ga odbija, bez bodova za korištenje AI-ja.
4. Nema skrivenih kriterija. Student vidi rubriku od početka zadatka, istim riječima kao ocjenjivač. Promjena rubrike nakon početka pisanja stvara novu verziju, ocjenjuje se po verziji koja je vrijedila pri predaji.
5. Student vidi isto što i nastavnik o nastanku rada, komentarima, rubrici i dnevniku pristupa. Privatne bilješke studenta ne ulaze u nastavnički prikaz. Privatne bilješke nastavnika ne ulaze u studentski prikaz i ne izvoze se studentu.
6. Mentor ne mijenja tiho studentov tekst. Prijedlog izmjene student prihvaća ili odbija s razlogom. Komentar se ne premješta na pogrešno mjesto samo zato što postoji jednak tekst.
7. Gotovo znači radi na stagingu na sintetičkim podacima i Daniel je vidio na mobitelu. Spojeno nije prihvaćeno. Jedan zadatak, jedan PR, zelen CI, neovisan pregled za ovlasti, evidenciju, predaju, promjenu ocjene i izvoz evidencije. Server i ugovor prije ovisnog klijenta.
8. AAI@EduHr i ISVU nisu odobreni ni gotovi. Ništa u ovom dijelu ne smije se prikazivati kao da jesu.

## Poznato stanje na početku

Iz dokumenata od 23.12. i 24.12.2026., bez svježe provjere koda za ovaj prilog:

- Usidreni komentar mentora radi, verzije i replay postoje, AI razine 0 do 3 i deklaracija postoje u poslužiteljskom kodu.
- Rubrika je prazna na stagingu, bez kriterija. Model rubrike postoji u kodu, ocjenjivanje nije provjereno do kraja. Predaja i ocjenjivanje ocijenjeni su s 21 posto, nastavnik s 33 posto u pregledu 23.12.2026.
- Demo profesor vodi na studenta, demo nastavnica nema kolegije. Opći komentar tiho pada, panel komentara je zastario.
- Grupna kartica doprinosa nije spojena na podatke. Log pristupa nije dostupan studentu, pa paritet pogleda nije dokazan.
- Povezani PR-ovi za vezivanje komentara prema Master planu: #3844, #3838, #3845, #3843 i #3828. Stanje svakog provjerava se na točnom SHA prije rada, ne iz ovog priloga.

Cilj u jednoj rečenici: nastavnik u 30 sekundi vidi što čeka njega, u 2 minute što se promijenilo i kako je rad nastao, a ocjenjivanje zatvara tok zadatak, pisanje, predaja, rubrika, povratna informacija, izvoz za Merlin, bez dvostrukog rada nastavnika.

## Sesije

S01 orkestracija i red, S02 vizualni editor i mobilno, S03 jezgra editora, S04 server, API i identiteti, S05 podaci, revizije i oporavak, S06 UX, S07 tokovi, izvori, mentorstvo i rubrike, S08 arhitektura i neovisni pregled, S09 privatnost i sigurnost, S10 sistemski testovi, S11 vizualni QA i pristupačnost, S12 Replay i vjerodostojnost. Vlasnik mentorstva i rubrika je S07 uz S04 za server. Svaki posao ima jednog odgovornog vlasnika, ostale sesije su suradnici. Najviše dva PR-a po integracijskom valu.

## Redoslijed rada

- Do prve kontrolne točke provjeriti nužni dio mentorstva iz plana – dio 1 stavke 26 i 27, pregled rada i kartica Mentor, demo nastavnik s kolegijima, opći komentar, rubrika s kriterijima na stagingu. Kriterij točke traži potvrđeno mentorstvo i potvrđenu predaju, nula P0 u nužnom toku.
- zatvoren tok ocjene: izrada rubrike, ljestvica 1 do 5, bodovanje, nacrt i objava, student vidi bodove po kriteriju. To je F0 jezgra ocjenjivanja, 13 funkcija.
- val mentorstva iz izvršnog plana: pregled promjena od zadnjeg čitanja, komentari do zatvaranja, prijedlozi izmjena, dorada, povijest odlomka kroz runde.
- brzina nastavnika i proba: red ocjenjivanja, banka komentara na hrvatskom, skupna objava, izvoz za Merlin i ISVU tablicu, mobilno ocjenjivanje, pristupačnost, generalna proba, zamrzavanje kandidata. Fakultetska proba druga kontrolna točka
- Ožujak do travnja 2027., tijekom pilota dok studenti pišu: nacrt na povratnu informaciju, kriterij vezan na odlomak i verziju, znak za razgovor s objašnjenjem, usmena obrana iz procesa, grupna kartica doprinosa, izvoz evidencije ocjene.
- Svibanj do lipnja 2027., kraj pilota: moderacija raspodjele, žalba u aplikaciji, statistika po kriteriju, arhiva i rok čuvanja, izvještaj o vremenu ocjenjivanja po radu.
- Nakon pilota, jesen 2027. i kasnije: anonimno i dvostruko ocjenjivanje, kalibracija, vršnjačko recenziranje, LTI veza s Merlinom. ISVU veza i AI prijedlog bodova tek uz ugovor i pravnu provjeru.

Pilot jezgra ocjenjivanja ostaje 36 funkcija, F0 i F1. F0: 1, 2, 3, 5, 6, 8, 9, 12, 13, 14, 15, 23, 44. F1: 4, 7, 10, 11, 16, 17, 19, 22, 26, 27, 28, 29, 31, 33, 35, 38, 43, 45, 49, 53, 84, 89, 90. Nijedna funkcija od 97 dalje ne ulazi u pilot jezgru.

## Poslovi A: nastavnički radni stol i red pregleda

| # | Posao | Vlasnik | Dokaz prihvata | Rizik |
| --- | --- | --- | --- | --- |
| M01 | Demo nastavnik s kolegijima, grupama i predajama, demo profesor više ne vodi na studenta (2) | S07, S04 | Na stagingu demo nastavnik otvara svoje kolegije i predaje, tok ocjenjivanja prolazi bez ručnog zaobilaženja, E2E zelen | Proba se pokazuje na praznom ili krivom računu, mentorstvo se ne može potvrditi prvi val |
| M02 | Nastavnička početna stranica: što danas zahtijeva odgovor, radovi za pregled, studentski odgovori, predaje, dorade, konzultacije, kolegiji, rokovi, nastavak prethodnog pregleda | S07, S06 | Sintetički nastavnik s više kolegija vidi sve stavke s točnim brojevima, svaka stavka vodi na konkretan sadržaj, mobilno 390 bez vodoravnog pomicanja | Brojevi zastarjeli ili različiti od reda pregleda, nastavnik ne vjeruje početnoj stranici |
| M03 | Kartica Mentor cijela, dio 1 stavka 27, i pregled rada sa sažetkom, dio 1 stavka 26 | S07 | E2E mentor-kartica i teacher-work-review prolaze na zamrznutoj kombinaciji, ocjena ostaje u Merlinu u tekstu sučelja | Kartica radi samo u demo toku, a ne na sintetičkoj ustanovi |
| M04 | Red pregleda i ocjenjivanja po kolegiju, grupi, statusu i roku, bez rangiranja (17) | S07, S06 | Red pokazuje što čeka, što kasni i što je objavljeno, poredak samo po roku i statusu, test provjerava da nema poretka po znaku ili ocjeni | Rangiranje postane presuda i uništi povjerenje studenata |
| M05 | Stanja rada i ocjenjivanja vidljiva oboma: predano, u ocjenjivanju, ocijenjeno, objavljeno, vraćeno na doradu (15) | S07, S04 | Svako stanje ima jasnu oznaku studentu i nastavniku, prijelaz stanja zapisan s autorom i vremenom, zabranjen prijelaz odbijen na serveru | Student misli da je ocijenjen, a vidi nacrt, ili obratno |
| M06 | Zahtjevi za produljenje, konzultacije i sljedeća potrebna radnja na radnom stolu | S07, S06 | Zahtjev i konzultacija vidljivi uz rad i rok, nastavnik odgovara iz istog mjesta, student vidi odgovor, bez osjetljivih detalja razloga | Produljenje dogovoreno izvan sustava pa rok u sustavu laže |

## Poslovi B: komentari i prijedlozi izmjena

| # | Posao | Vlasnik | Dokaz prihvata | Rizik |
| --- | --- | --- | --- | --- |
| M07 | Opći komentar na rad koji radi, popravak tihe greške (23) | S07, S03 | Opći komentar sprema se, nastavnik ga vidi odmah, student nakon objave, greška spremanja prikazana glasno, test toka zelen | Komentar tiho nestane i nastavnik misli da je poslan |
| M08 | Pouzdano vezivanje komentara, matrica od 12 slučajeva iz poglavlja 17.3: promjena prije, unutar i nakon označenog mjesta, premještanje odlomka, ponovljena riječ i rečenica, brisanje označenog sadržaja, spajanje i razdvajanje odlomaka, nejednoznačno mjesto, vraćanje starije verzije, zastarjeli prijedlog. PR-ovi #3844, #3838, #3845, #3843, #3828 provjeriti na točnom SHA | S03, S07, S08 | Svih 12 slučajeva ima test, komentar ostaje na pravom mjestu ili je označen kao nejednoznačan, nikad tiho na jednakom tekstu drugdje, neovisan pregled na točnom SHA | Komentar na krivom odlomku uči studenta krivoj izmjeni i ruši evidenciju |
| M09 | Životni ciklus komentara: otvoren, odgovoren, predložena dorada, izmijenjen sadržaj, pregledano, riješeno, zatvoreno, uz opravdano ponovno otvaranje (TEH-175, dio 2 E26) | S07 | Cijeli ciklus testiran oboma, zatvoren komentar čitljiv u povijesti, ponovno otvaranje traži razlog, student označava riješeno tek uz izmjenu ili obrazloženje | Zatvaranje briše trag razgovora ili student zatvara bez dorade |
| M10 | Vrste komentara, rok uz komentar i privatna bilješka nastavnika (TEH-175, ED-POB-56 i ED-POB-56-SRV) | S07, S04 | Vrsta i rok spremaju se na serveru i vide oboma gdje je namijenjeno, privatna bilješka ne vidi se studentu ni u izvozu za studenta, test ovlasti prolazi | Privatna bilješka procuri studentu |
| M11 | Prijedlog izmjene, student prihvaća ili odbija s razlogom (dio 2 E27) | S07, S03 | Prijedlog, prihvaćanje i odbijanje s razlogom vidljivi oboma, tekst se mijenja samo prihvaćanjem, zastarjeli prijedlog označen i ne primjenjuje se tiho | Mentor tiho mijenja studentov tekst ili se primijeni zastarjeli prijedlog |
| M12 | Komentar na tehnički element i na ćeliju tablice (ED-POB-57, TEH-41) | S07, S03 | Komentar vezan na tablicu, sliku, formulu i ćeliju preživljava uređivanje i izvoz prema pravilu cjelovitosti, neprimjenjive kombinacije obrazložene | Komentar na tehničkom dijelu izgubi sidro pri prvoj izmjeni |
| M13 | Banka komentara na hrvatskom, osobna, kolegijska i fakultetska, umetanje jednim klikom uz dopunu (19) | S07, S06 | Komentar banke umeće se jednim klikom, može se dopuniti prije slanja, osobna banka ne vidi se drugom nastavniku, vrijeme umetanja izmjereno u probi | Bez banke ocjenjivanje je sporije od Merlina i nastavnik se vraća Merlinu |
| M14 | Uvoz mentorovih komentara i izvoz komentara, uključivo Word komentari (ED-POB-169, ED-POB-58, ED-POB-58-SRV) | S07, S04 | Uvezen komentar vezan na pravo mjesto ili označen nejednoznačan, izvezen komentar čitljiv u Wordu, izvoz zapisan u dnevniku | Uvoz prikrije podrijetlo komentara ili ga veže na krivi tekst |

## Poslovi C: što se promijenilo, checkpoint i dorada

| # | Posao | Vlasnik | Dokaz prihvata | Rizik |
| --- | --- | --- | --- | --- |
| M15 | Što se promijenilo od mojeg zadnjeg pregleda: izmijenjeni odlomci, dodani izvori, izmijenjene tablice, studentski odgovori, otvoreni komentari, nova verzija zaključka, svaka stavka vodi na sadržaj (TEH-106, izvršni posao 26) | S07, S12 | Nastavnik koji je pregledao raniju verziju vidi točne brojeve i skače na svaku promjenu, privatne bilješke studenta nisu uključene, test na radu s dugom poviješću mentorstva DOC-08 | Prikaz promjena laže pa nastavnik pregleda krivu verziju |
| M16 | Draft checkpoint vidljiv oboma, nacrt poslan na povratnu informaciju kao zasebna revizija (39, dio 2 E28) | S07, S05 | Checkpoint spremljen s vremenom, student i mentor vide istu verziju, student dalje piše bez mijenjanja poslanog nacrta | Mentor komentira verziju koju student više ne vidi |
| M17 | Revizija nakon komentara, usporedba prije i poslije, povijest odlomka kroz runde (41, IDE-N12, dio 2 E14) | S07, S12 | Komentar, izmjena i usporedba vidljivi oboma, klik na komentar pokazuje odlomak prije i poslije, sistemski test zelen | Usporedba pokazuje krivi odlomak i nastavnik krivo zaključi da student nije reagirao |
| M18 | Povratak rada na doradu s obrazloženjem, novim rokom i novom revizijom predaje (47) | S07, S04 | Prethodna predaja sačuvana i nepromjenjiva, student vidi potrebne radnje, nova predaja dobiva novu potvrdu, sve predaje imaju jednoznačan redoslijed | Dorada prepiše predanu verziju i evidencija nestane |
| M19 | Kontrolne predaje, dogovorene međufaze i mentorski zahtjevi iz proširenog mentorstva | S07, S06 | Međufaza ima rok, status i povratnu informaciju, promjena međufaze vidljiva oboma, ne mijenja rok finalne predaje tiho | Međufaze postanu skriveni uvjet prolaza koji student nije vidio |

## Poslovi D: predaja kao ulaz u ocjenjivanje

| # | Posao | Vlasnik | Dokaz prihvata | Rizik |
| --- | --- | --- | --- | --- |
| M20 | Pregled uvjeta predaje: fakultetska pravila, minimalni opseg, upozorenje odvojeno od blokade, obvezne otvorene stavke, izjave o autorstvu, AI pomoći i ljudskoj pomoći kad su primjenjive (43) | S07, S04 | Student prije predaje vidi svaki uvjet i status, blokada i savjet jasno razdvojeni, ponovno potvrđivanje nakon relevantne izmjene | Student preda rad bez valjane izjave ili ga savjet blokira kao greška |
| M21 | Upozorenje na opseg na serveru, bez blokade predaje, i kasna predaja po pravilu objavljenom prije roka, bez računanja bodova (44, 45) (Danielova odluka 18. 12., [Ductus#2074](https://github.com/ductura/Ductus/issues/2074#issuecomment-7837637082)) | S04, S07 | Opseg ispod minimuma daje samo upozorenje i ne blokira predaju ni izravnim API pozivom; kasna predaja vrijedi samo po pravilu vidljivom prije roka, bodovi se ne računaju | Tiha kazna ili predaja ispod minimuma bez upozorenja ruši pravilo kolegija |
| M22 | Predaja točno odabrane revizije, novija lokalna verzija očuvana, nepromjenjiva predana verzija i potvrda (A08, dio 1 stavka 10) | S04, S07, S10 | Predana revizija zaključana, novija lokalna postoji, dvostruka predaja odbijena, nastavnik, potvrda i izvoz odgovaraju istoj reviziji | Ocijenjena je kriva revizija, P0 |
| M23 | Produljenje roka pojedinom studentu s kategorijom razloga i prilagodbe bez otkrivanja dijagnoze (46, 80) | S07, S09 | Produljenje ne mijenja rok ostalima, razlog zapisan samo kao kategorija, zdravstveni detalji se ne traže i ne prikazuju | Osjetljiv razlog procuri ili produljenje vrijedi za cijelu grupu |

## Poslovi E: rubrika i ocjenjivanje, pilot jezgra

| # | Posao | Vlasnik | Dokaz prihvata | Rizik |
| --- | --- | --- | --- | --- |
| M24 | Rubrika s kriterijima na stagingu, prazna rubrika nestaje (1, OC-1) | S07, S10 | Demo nastavnik otvara rubriku s kriterijima, ne praznu stranicu, na sintetičkoj ustanovi i mobilno | Pilot se pokazuje bez zatvorenog toka, najveći rizik ocjenjivanja |
| M25 | Izrada rubrike: kriterij, opis, razine, bodovi po razini, predlošci na hrvatskom za seminar, esej, istraživački i završni rad (3, 31) | S07, S06 | Nastavnik složi rubriku od 6 kriterija za 10 minuta u probi, predložak se može mijenjati i nije zaključan, Daniel potvrdio predloške | Predložak ne odgovara vrsti rada pa nastavnik rubriku radi dvaput |
| M26 | Tri oblika rubrike, bodovi, postoci s težinom, opisna bez bodova, i ljestvica pretvorbe u ocjenu 1 do 5 kao postavka fakulteta (4, 5) | S07, S04 | Sva tri oblika daju ispravan zbroj ili jasnu oznaku bez bodova, prag prolaza i granice ocjena vidljivi studentu prije predaje, rubni slučajevi testirani | Kriva pretvorba bodova u ocjenu na granici prolaza |
| M27 | Rubrika vidljiva studentu od početka, uz editor kao sklopiv panel na mobitelu, anotirani ogledni rad s primjerom dobre i slabe razine (6, 33, 38) | S07, S02 | Student i nastavnik gledaju istu verziju rubrike istim riječima, student piše i vidi kriterije bez napuštanja rada, ogledni rad jednak je svakom novom radu u funkcijama | Skriveni kriteriji ili rubrika prekriva tekst na mobitelu |
| M28 | Verzija rubrike i pravila kriterija: nije primjenjivo izuzima se iz nazivnika po pravilu, obavezan kriterij i uvjet prolaza (7, 10, 11) | S07, S04 | Promjena nakon početka pisanja stvara novu verziju, ocjena bilježi verziju rubrike, nula se ne upisuje tiho, objava blokirana dok uvjet prolaza nije ispunjen ili obrazložen | Ocjena dana po rubrici koju student nije vidio |
| M29 | Bodovanje kriterij po kriterij s opisom razine, komentar usidren na odlomak vezan i na kriterij, automatski zbroj, postotak i ocjena (8, 9, 22) | S07 | Svaki kriterij ima odabranu razinu ili obrazloženo nije primjenjivo, zbroj uvijek odgovara kriterijima, komentar ne mijenja tekst predane revizije | Ručni zbroj ili komentar mijenja predani tekst |
| M30 | Nacrt ocjene skriven od studenta, automatsko spremanje nacrta i nastavak gdje je nastavnik stao (12, 26) | S07, S05 | Nacrt nije vidljiv ni u sučelju, ni u obavijesti, ni u izvozu, prekid veze ne briše bodove ni komentare, nastavak vraća na isti rad i kriterij | Nacrt procuri studentu ili prekid briše ocjenjivanje |
| M31 | Završna povratna informacija što je dobro, što nedostaje, što sljedeći put, uz slobodan tekst (14) | S07, S06 | Obrazac vodi nastavnika, slobodan tekst ostaje moguć, student vidi povratnu informaciju uz bodove po kriteriju | Povratna informacija samo broj, student ne zna što popraviti |
| M32 | Objava ocjene kao zasebna radnja, skupna objava grupi, obavijest studentu bez ocjene u poruci (27, 28) | S07, S04 | Objava bilježi tko je objavio i kada za svaki rad, poruka vodi na prijavu i ne sadrži ocjenu, neobjavljeni radovi nisu zahvaćeni skupnom objavom | Ocjena objavljena prerano ili poslana e-poštom |
| M33 | Student vidi bodove po kriteriju, povratnu informaciju i komentare na mobitelu (13, 90) | S07, S02 | Student otvara ocjenu na 390 bez vodoravnog pomicanja, Daniel provjerio na telefonu, čitanje i komentar rade na uskom zaslonu | Student ocjenu ne može pročitati na mobitelu, a na mobitelu je stalno |
| M34 | Ispravak ocjene s razlogom, stara ocjena ostaje u povijesti, promjena traži dodatnu potvrdu (16, 85, dio 2 E30) | S07, S09 | Promjena bez razloga i bez dodatne potvrde nije moguća, student dobiva obavijest, stara i nova ocjena, autor i vrijeme zapisani, neovisan pregled | Promjena ocjene bez traga, pravni i prodajni rizik |
| M35 | Sažetak nastanka uz rubriku i deklaracija o AI-ju uz ocjenu, ista rubrika za sve (49, 53, OC-49) | S07, S12 | Nastavnik u 2 minute razumije sesije, verzije, komentare i deklaraciju uz rubriku, deklaracija ne nosi bodove, razina kolegija vidljiva uz rad, student vidi isti sažetak | Sažetak postane skrivena ocjena procesa ili kazna za deklariranu pomoć |
| M36 | Izvoz ocjena u tablicu za Merlin i ISVU upis bez prepisivanja, službena ocjena ostaje u Merlinu (29) | S07, S04 | Stupci odgovaraju upisu, identifikator studenta i ocjena provjereni u testu na sintetičkim podacima, izvoz zapisan u dnevniku, tekst ne obećava ISVU vezu | Kriva ocjena uz krivog studenta pri prepisivanju ili obećana veza koja ne postoji |

## Poslovi F: pravednost, grupa, obrana i žalba

| # | Posao | Vlasnik | Dokaz prihvata | Rizik |
| --- | --- | --- | --- | --- |
| M37 | Upozorenja na prazne kriterije tijekom pisanja, savjet odvojen od blokade (35) | S07, S06 | Upozorenje za zaključak, izvore i naslovnicu prikazano kao savjet, ne daje bodove i ne blokira osim po pravilu zadatka | Upozorenje postane skriveno bodovanje prije predaje |
| M38 | Kriterij vezan na odlomak, citat, tablicu i verziju u kojoj je dio nastao, komentar vezan na reviziju nakon komentara (34, 50, 51) | S07, S12 | Iz kriterija se dolazi do teksta i natrag, klik pokazuje odlomak i njegovu povijest, vidi se je li student reagirao na komentar i kako | Veza kriterija i teksta laže pa ocjena izgleda dokazana, a nije |
| M39 | Znak za razgovor uz kriterij, najviše četiri istinita razloga iz zapisa, studentovo objašnjenje i zatvaranje s razlogom, prvi korak provjera greške sustava (54, 55, dio 2 E32) | S12, S07 | Pošteni testni radovi bez znaka, velik zalijepljen blok označen tiho, isti zapis oboma, znak ne mijenja ocjenu sam od sebe, bez AI postotka, prag i proračun lažnih znakova odlučio Daniel prije pilota | Lažan znak na poštenom radu uništi povjerenje i postane presuda |
| M40 | Usmena obrana iz procesa: pitanja iz verzija, citata i deklaracije, rubrika obrane od 4 kriterija i zapis obrane (56, 57) | S07, S12 | Pitanja se slažu iz zapisa i nastavnik ih uređuje, obrana od 8 do 12 minuta ima zapis uz rad, težina obrane vidljiva studentu prije predaje ako ulazi u ocjenu | Obrana postane ispitivanje o sumnji umjesto provjere razumijevanja vlastitog rada |
| M41 | Grupna ocjena po unaprijed objavljenom pravilu i kartica doprinosa spojena na podatke, bez postotka i ranga (73, 74) | S07, S05 | Pravilo ista za grupu, grupna plus pojedinačna ili samo pojedinačna objavljeno prije početka, doprinos se vidi po dijelovima i komentarima, ne po znakovima, grupna kartica više nije prazna | Postotak doprinosa postane rang i kazna bez razgovora |
| M42 | Dodjela mentora, kapacitet mentora, prava po studiju, evidencija konzultacija i dogovorenih razgovora | S07, S04 | Mentor vidi samo dodijeljene studente, promjena mentora čuva rad i povijest, konzultacija zapisana s datumom i dogovorom, test ovlasti po odnosu prolazi i API pozivom | Mentor vidi studente koji mu nisu dodijeljeni ili rad nestane pri promjeni mentora |
| M43 | Moderacija raspodjele, statistika po kriteriju za grupu i žalba vezana na reviziju, rubriku i ocjenu (67, 70, 71, 81) | S07, S06 | Statistika pokazuje kriterij na kojem grupa pada, bez automatskog mijenjanja ocjena radi krivulje, rok i način žalbe dolaze od fakulteta, odgovor na žalbu čuva staru i novu ocjenu s razlogom | Žalba dođe prije nego je napravljena ili se ocjene mijenjaju radi raspodjele |
| M44 | Mentor i povjerenstvo za završni rad, više ocjenjivača, jedna evidencija (79) | S07, S04 | Mentor komentira, ocjenjuje samo ako je ocjenjivač, svaki ocjenjivač ima svoju rubriku i trag, konačna ocjena ima autora i razlog | Mentor koji nije ocjenjivač upiše ocjenu ili se evidencije raziđu |

## Poslovi G: dokaz, privatnost, pristupačnost i mjerenje

| # | Posao | Vlasnik | Dokaz prihvata | Rizik |
| --- | --- | --- | --- | --- |
| M45 | Dnevnik pristupa radu vidljiv studentu (84) | S09, S07 | Student vidi tko je pristupio radu u opsegu fakulteta, dnevnik se ne može mijenjati iz sučelja, paritet pogleda dokazan testom | Skriveni pristup radu ruši povjerenje i paritet |
| M46 | Dodatna potvrda za izvoz evidencije, izvoz evidencije ocjene kao paket koji se otvara bez Ductura računa (83, 85, dio 2 E33) | S09, S07 | Izvoz traži dodatnu potvrdu, svaki izvoz u dnevniku koji student vidi, paket sadrži reviziju, rubriku, bodove, komentare i deklaraciju s popisom sadržaja, privatne bilješke isključene | Evidencija izađe bez traga ili s privatnim bilješkama |
| M47 | Izolacija i ovlasti mentorstva: student, nastavnik, mentor, asistent, administrator i ustanova (A04, A09, OC-253) | S09, S10 | Matrica uloga testirana, strani pristup odbijen u API-ju i sučelju, duboke poveznice ne zaobilaze ovlasti, dvije sintetičke ustanove | Curenje ocjena i komentara između ustanova, P0 |
| M48 | Pristupačnost ocjenjivanja: čitač zaslona, kontrast, tipkovnica, fokus uvijek vidljiv (89, OC-89) | S11, S07 | Bodovanje prolazi bez miša i s čitačem zaslona, automatska provjera bez kritičnih nalaza, kontrast popravljen prije pilota | Nastavnik ili student s čitačem ne može ocjenjivati ni vidjeti ocjenu |
| M49 | Arhiva ocjena, rok čuvanja prema ugovoru, brisanje s tragom, pravila prije pravih podataka (86, dio 2 E34) | S09, S04 | Rok čuvanja zapisan i proveden, nakon roka podaci se brišu ili anonimiziraju s tragom, predaja zadržana prema pravilu, brisani račun ne otvara rad | Pravi podaci prije pravila čuvanja i brisanja, GDPR rizik |
| M50 | Mjerenje nastavničkog vremena i generalna proba cijelog toka mentorstva i ocjenjivanja | S10, S07, S01 | Cijeli tok na stagingu bez greške: zadatak s rubrikom, student piše i predaje uz deklaraciju, upozorenje ispod minimuma radi i ne blokira predaju, nastavnik boduje, sprema nacrt, objavljuje, student vidi bodove i povratnu informaciju, izvoz za Merlin točan, odjava radi, vrijeme ocjenjivanja po radu izmjereno i zapisano s verzijom i uređajem | Proba prođe na demo podacima, a pravi nastavnik na pilotu gubi vrijeme prema Merlinu |

## Prihvatni scenariji

1. Nastavnik složi rubriku od 6 kriterija, student je vidi prije pisanja, istim riječima, na mobitelu i računalu.
2. Student piše, vidi kriterije uz editor, predaje točnu reviziju uz deklaraciju, za rad ispod minimuma server daje upozorenje, predaju ne blokira.
3. Nastavnik na radnom stolu vidi rad u redu pregleda, otvara što se promijenilo od zadnjeg pregleda i sažetak nastanka uz rubriku.
4. Komentar ostaje na pravom odlomku nakon izmjena prije, unutar i nakon označenog mjesta, prijedlog izmjene student prihvaća ili odbija s razlogom.
5. Nastavnik boduje kriterij po kriterij, sprema nacrt koji student ne vidi, objavljuje zasebnom radnjom, student vidi bodove, povratnu informaciju i komentare.
6. Ispravak ocjene traži razlog i dodatnu potvrdu, stara ocjena ostaje u povijesti, student dobiva obavijest.
7. Izvoz za Merlin odgovara rubrikama bez prepisivanja, službena ocjena upisuje se u Merlinu.
8. Student koji odbije AI ima istu rubriku, rok i povratnu informaciju. Student vidi dnevnik pristupa i isti sažetak nastanka kao nastavnik.
9. Dorada čuva prethodnu predaju, nova predaja dobiva novu potvrdu, mentor vidi razliku.
10. Cijeli tok prolazi test u CI, pad blokira spajanje. Daniel provjerio na telefonu prije druge kontrolne točke

## Što se ne radi u ovom dijelu

- AI prijedlog bodova, AI predviđanje ocjene i bodovi za korištenje AI-ja.
- Rangiranje studenata po znaku, procesu ili ocjeni, automatsko mijenjanje ocjena radi krivulje.
- Skriveni kriteriji, promjena rubrike usred zadatka bez nove verzije i obavijesti.
- Anonimno i dvostruko ocjenjivanje, kalibracija i vršnjačko recenziranje prije kraja pilota, osim uz novu Danielovu odluku.
- Obećanje LTI veze s Merlinom ili veze s ISVU-om prije dogovora, testa i ugovora. Za pilot je izvoz u tablicu.
- Novi poslovi koji odvuku kapacitet od zatvorenog toka ocjene u drugom valu. Mentorstvo ima 9 posto kapaciteta u drugom valu prema Master planu, pa redoslijed u ovom prilogu nije popis želja nego red.

## Najveći rizici

1. Rubrika ostane prazna na stagingu i pilot se pokazuje bez zatvorenog toka, M24.
2. Komentar na krivom mjestu teksta ili zastarjeli prijedlog primijenjen tiho, M08 i M11.
3. Ocijenjena kriva revizija ili nacrt ocjene procuri studentu, M22 i M30.
4. Nastavnik rubriku radi i u Merlinu i u Ducturi, a ocjenjivanje je sporije od Merlina, M13, M25 i M36. Mjeri se vremenom po radu u M50 i na pilotu.
5. Promjena ocjene ili izvoz evidencije bez traga, M34 i M46.
6. Lažan tihi znak na poštenom radu ili znak koji postane bod, M39.
7. Privatne bilješke i osjetljivi razlozi produljenja procure, M10 i M23.
8. Žalba i moderacija dođu s prvim pravim ocjenama prije nego su napravljene, M43, zato se rade prije kraja pilota, ne nakon njega.

## Danielove odluke

- Predlošci rubrika za pilot, seminar, esej, istraživački rad i završni rad s kriterijima na hrvatskom, prije M25
- Potvrditi da AI prijedlog bodova ne ide u pilot i da funkcija 96 ostaje iza pilota uz pravnu provjeru.
- Ulazi li usmena obrana iz procesa, M40, u pilot kao obavezan dio ili kao ponuda nastavniku.
- Je li izvoz za Merlin i ISVU u obliku tablice dovoljan za pilot, bez obećanja veze, prije M36.
- Prag tihog znaka i proračun lažnih znakova prije pilota, M39, i oblik izvoza evidencije, M46.
- Rok zadržavanja loga, predaje i ocjena, M49, prije pravih studentskih podataka.

## Izlaz prvog vala i druge kontrolne točke

Prva kontrolna točka traži jedan zapis koji obuhvaća M01, M03, M07, M22, M24 i M47 rezultat po poslu, E2E mentor-kartica i teacher-work-review, P0 popis, blokade s vlasnikom i rokom. Mentorstvo potvrđeno ili točno zapisano što ne prolazi.

Druga kontrolna točka traži jedan zapis koji obuhvaća verzije, test cijelog toka iz M50, Danielova provjera na telefonu, M01 do M36 rezultat po poslu, pilot jezgra 36 od 36 ili točno što nedostaje, vrijeme ocjenjivanja po radu, P0 popis, blokade s vlasnikom i rokom, odluka o fakultetskoj probi i pilotu. Bez jednog ukupnog postotka dovršenosti.
