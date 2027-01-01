# Master plan 5.0, operativni red zadataka

> Pravilo od 29.12.2026.: zadaci nemaju datumske rokove, radi se po redoslijedu, prioritetu, ovisnostima i valovima. Vanjski rokovi natječaja, konferencija i HZZ-a ostaju.

Datum: 29.12.2026. Izvor: dijelovi 1 do 10 Master plana 5.0. Jedan zadatak je jedan PR, dokument ili odluka. Spojeno nije prihvaćeno, dokaz je stvarno ponašanje na stagingu i Danielova provjera na mobitelu gdje je navedeno.

## Sažetak po valu

| Val | Zadataka |
|---|---:|
| 1, tehnička spremnost | 126 |
| 2, fakultetska proba | 217 |
| 3, poslije fakultetske probe | 124 |
| ukupno | 467 |

## Pravila modela i efforta

Orkestrator, plan i recenzija kritičnog koda: Opus ili Astra, effort medium do xhigh. Graditelji: Sonnet ili Sol, medium do high. Skupljanje, mehaničke provjere i podagenti: Haiku, low. Fable samo kad Opus zapne na dugom teškom zadatku, ne dodjeljuje se unaprijed osim vizualno složenih prikaza. Danielove odluke i vanjski izvođači nemaju model.

Effort u tablicama: low, medium, high, xhigh. XL zadaci iz izvora označeni su xhigh i prije početka treba ih suziti na jedan PR bez širenja opsega.

## Preklapanja, ne raditi dvaput

C16, C23, DPIA, pen test, zamjenik i backup pojavljuju se u više dijelova. Svaki par radi se kao jedan posao, drugi ID zatvara se istim dokazom. Detalji su u dijelovima 7 do 10 u nastavku.

## Redoslijed rada

Prvo val 1, tehnička spremnost, A01 do A10, 40 stavki, editor jezgra, sigurnost i pravne narudžbe. Zatim val 2, fakultetska proba, Replay, citiranje i Lekta, mentorstvo, mobilno, pilot priprema. U valu 3 ostaju tvrtka, prodaja, širenje i odgođene teme uz Danielovu odluku.

# Red 1 i 2, operativni zadaci iz Master 5 dio 1 i dio 2

Izvori: MASTER-5-DIO-1-40-STAVKI.md (40 stavki) i MASTER-5-DIO-2-EDITOR.md (E01 do E34). Jedan zadatak je jedan PR opseg. Model: orkestrator, plan i recenzija Opus ili Astra, graditelji Sonnet ili Sol, skupljanje Haiku, Fable samo ako zadatak zapne pa ovdje nije unaprijed dodijeljen nijednom zadatku. Spojeno nije prihvaćeno, dokaz je stvarno ponašanje na stagingu gdje dokument to trazi.

| ID | Naziv | Jedan PR opseg | Vlasnik sesija | Model | Effort | Ovisnosti | Dokaz prihvata | Val |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M5-01 | V1 formalno evidentirati zelenu bazu | Upis V1 u službeni red, bez promjene koda | S01 | Haiku | low | nema | WEB i SRV main zaštićeni, ci-ok obvezan i zelen na točnim SHA | 1 |
| M5-02 | V2 formalni dokaz, draft PR #3850 | Pregled i spajanje dokaznog PR-a #3850 | S01, S08 | Opus | medium | M5-01 | Neizmijenjen vs-run.json, ok true, VS-1 13/13, scenariji 5/5, četiri vrijednosti jednake | 1 |
| M5-03 | A01 ulaz kroz Preloader | E2E A01 i popravak ulaza ako padne | S10, S02 | Sonnet | high | M5-01, M5-02 | E2E na stvarnom stogu, mobilna širina, zapis SHA | 1 |
| M5-04 | A02 otvaranje ustanove i prvi administrator | E2E A02, idempotentno otvaranje ustanove | S04, S10 | Sol | high | M5-03 | Sinteticka ustanova otvorena dvaput bez duplikata, oporavak dokazan | 1 |
| M5-05 | A03 institucionalna prijava i identitet | Simulirana prijava, povratna adresa i pripadnost | S04, S09 | Sol | high | M5-04 | Simulirana prijava prolazi, uloge točne, zapis da stvarni AAI@EduHr nije odobren ni gotov | 1 |
| M5-06 | A04 ekrani i ovlasti po ulogama | Matrica uloga i odbijanje zabranjenih ruta | S07, S09 | Sonnet | high | M5-05 | Matrica uloga testirana, zabranjene rute i duboke poveznice odbijene | 1 |
| M5-07 | A05 pisanje i sinkronizacija | IndexedDB prije potvrde servera, idempotentnost | S03, S05 | Sol | xhigh | M5-06, M5-13 | Zakasnjeli odgovor ne potvrđuje noviju izmjenu, test prolazi | 1 |
| M5-08 | A06 restart servera i trajnost | Test restarta i usporedba četiri vrijednosti | S05, S10 | Sol | high | M5-07 | Stvarni restart, PID promijenjen, vrijednosti jednake prije i poslije | 1 |
| M5-09 | A07 prekid i jedna konačna potvrda | Pozadinski oporavak bez duplikata | S05, S10 | Sol | xhigh | M5-07, M5-08 | Prekid simuliran, nema duplikata, jedna potvrda, student vidi stanje | 1 |
| M5-10 | A08 predaja točno odabrane verzije | Zakljucavanje predane verzije, odbijanje dvostruke predaje | S04, S07 | Sol | xhigh | M5-09 | Predana verzija zakljucana, novija lokalna očuvana, dvostruka predaja odbijena | 1 |
| M5-11 | A09 izolacija ustanova i uloga | API i sučelje odbijaju strani pristup | S09, S10 | Sol | xhigh | M5-05, M5-06 | Dvije sintetičke ustanove, strani pristup odbijen u API-ju i sučelju | 1 |
| M5-12 | A10 odjava i lokalna privatnost | Odjava gasi obje kartice, čisti lokalni sadržaj | S05, S09 | Sol | high | M5-05 | Odjava gasi obje kartice, drugi korisnik ne vidi sadržaj ni dnevnik | 1 |
| M5-13 | OS-1 odbijeno slanje ne gubi rad | Odbijeno slanje čuva rad i pokazuje razlog | S03, S05 | Sol | xhigh | nema, prije M5-07 | Test prije i poslije, rad očuvan, student vidi razlog i nastavak | 1 |
| M5-14 | V5 novi radovi i V4/V5 kompatibilnost | Novi rad u V5 bez diranja starih radova | S03, S04 | Sol | high | M5-13 | Novi rad nastaje u V5, stari radovi i predaje nepromijenjeni | 1 |
| M5-15 | FAK-14-SRV identitet računa, OIB se odbacuje | Serverski identitet, OIB se ne traži i ne zapisuje | S04, S09 | Sol | xhigh | nema, prije M5-05 | Serverski test pogrešnog povezivanja, OIB odbačen i nezapisan | 1 |
| M5-16 | Očuvanje rada nakon promjene nositelja | Pravilo i test pristupa nakon promjene nositelja | S05, S09 | Sol | high | M5-11 | Pravilo zapisano, ovlašteni vidi, neovlašteni ne vidi, test prolazi | 1 |
| M5-17 | R-194 i R-203 neispravna evidencija | Spriječiti nedopuštena stanja, oznaciti neispravnu evidenciju | S12, S08 | Sol | xhigh | nema | Nedopustena stanja spriječena, neispravna evidencija označena, ne prikazana kao potpuna | 1 |
| M5-18 | R-73 i R-61 vjernost Replaya | Rekonstrukcija jednaka snimci ili zaustavljanje s porukom | S12 | Sol | high | M5-17, M5-35 | Rekonstrukcija jednaka snimci, nepodudarna zaustavljena s porukom | 1 |
| M5-19 | Povrat sintetičkih podataka iz backupa | Povrat u odvojeno okruzenje i mjerenje vremena | S05, S09 | Sol | high | M5-08 | Povrat u odvojeno okruzenje, vrijeme izmjereno, cjelovitost provjerena | 1 |
| M5-20 | Dosljednost poruka predaje | Iste poruke u editoru i prozoru predaje | S02, S07 | Sonnet | medium | M5-10 | Iste poruke na oba mjesta, blokada odvojena od savjeta, mobilna provjera | 1 |
| M5-21 | WEB-NUZ-NF1 obavijesti, rok i upis | E2E student-nuzno-nf1 na zamrznutoj kombinaciji | S07, S10 | Sonnet | high | M5-03 do M5-06 | E2E student-nuzno-nf1 prolazi na zamrznutoj kombinaciji | 1 |
| M5-22 | WEB-NUZ-EDITOR-1 započni rad i stanje spremanja | Otvaranje rada s uzrokom i izlazom, istinito stanje spremanja | S03, S02 | Sonnet | high | M5-07, M5-13 | Funkcionalna potvrda u pregledniku, stanje spremanja istinito | 1 |
| M5-23 | WEB-NUZ-PREDAJA-1 proba predaje i izjava | Predaja uvijek vidljiva s blokadama | S07 | Sonnet | high | M5-10, M5-20 | Staging potvrda na sintetičkim podacima, broj blokada točan | 1 |
| M5-24 | WEB-NUZ-PREDAJA-2 izvori, odbijena i kasna predaja | Cetiri slucaja predaje povezana s A08 | S07, S04 | Sol | high | M5-10, M5-23 | Sva četiri slucaja testirana, povezano s A08 dokazom | 1 |
| M5-25 | WEB-NUZ-NZ mrtve veze i popis studenata | Ukloniti mrtve veze u nuznom toku | S07, S11 | Sonnet | medium | M5-06 | Nema mrtvih veza u nuznom toku, popis sa sintetičkim podacima | 1 |
| M5-26 | WEB-NUZ-PG pregled rada i rubrika | E2E teacher-work-review, ocjena ostaje u Merlinu | S07 | Sonnet | high | M5-10 | E2E teacher-work-review prolazi, bez zabranjenih izraza | 1 |
| M5-27 | WEB-NUZ-MENTOR-1 kartica Mentor | E2E mentor-kartica cijelim tokom | S07 | Sonnet | high | M5-06, M5-26 | E2E mentor-kartica prolazi, mentorstvo radi cijelim tokom | 1 |
| M5-28 | WEB-NUZ-OPERATER stranica i mjerila pilota | Ruta /operater s točnim mjerilima | S04, S07 | Sonnet | medium | M5-04 | Ruta /operater radi, mjerila točna na sintetičkim podacima | 1 |
| M5-29 | WEB-NUZ-SCENARIJI predaja, nastavnik, mentorstvo | E2E scenariji na zamrznutoj kombinaciji | S10 | Sonnet | high | M5-21 do M5-28 | E2E scenariji prolaze na zamrznutoj kombinaciji | 1 |
| M5-30 | P-1 podrijetlo teksta, regresijska potvrda | Regresijski test podrijetla teksta | S12, S10 | Sonnet | medium | M5-17 | Regresijski test prolazi, tekst u docs/plan/P-1.md i dalje vrijedi | 1 |
| M5-31 | P-D1 do P-D8 odluka o zamjeni stavkama 13 do 20 | Istražiti lokalne izvore i zapisati Danielovu odluku, bez koda | S01 | Haiku | low | nema, blokira kriterij 40/40 | Daniel odobrava zamjenu ili se nazivi dohvaćaju lokalno | 1 |
| M5-32 | Val 1, web #3844 komentari i #3848 usporedba | Neovisan pregled i odluka o spajanju vala 1 | S08, S03 | Astra | high | M5-01 | Neovisan pregled na točnim SHA, ci-ok zelen, odluka zapisana | 1 |
| M5-33 | Val 2, server #2188 i web #3846 oznake podrijetla | Server prije klijenta, provjera ugovora | S08, S04 | Astra | high | M5-32 | Server prije klijenta, ugovor provjeren, ci-ok zelen | 1 |
| M5-34 | Val 3, web #3849 Studio i #3841 akademski izvori | Samo dio koji dira nužni tok, ostalo odgoditi | S08, S07 | Astra | medium | M5-33 | Samo nužni tok u prvom valu, ostalo zapisano za pilot u drugom valu | 1 |
| M5-35 | Val 4, web #3847 transparentnost i #3828 odlomci | Pregled vala 4 povezan s vjernošću Replaya | S08, S12 | Astra | high | M5-17 | Povezano sa stavkom 18, test vjernosti prolazi | 1 |
| M5-36 | Val 5 i 6, web #3840, #3842, #3839 tehnički elementi i A4 | Samo ako dira nužni tok, inace zapis za pilot | S08, S02 | Astra | medium | M5-35 | Do prvi val samo nužni tok, inace zapisano za pilot | 1 |
| M5-37 | Web #3845 kontekst navoda, contract-drift | Dijagnoza i popravak contract-drifta uz dokaz | S04 | Sol | xhigh | M5-33 | Ponovljena provjera, uzrok utvrđen, ugovor mijenjan samo uz dokaz nepodudaranja | 1 |
| M5-38 | Web #3838 sistem 2/3 i #3843 app 2/16 dijagnoza | Identificirati test i assertion, popravak bez slabljenja testa | S10, S03 | Sonnet | high | nema | Konkretan test i assertion identificirani, popravak bez slabljenja testa | 1 |
| M5-39 | Web #3777 integracijski paket osam PR-ova | Provjera jednakosti 37 datoteka i uzroka testa app 14/16 | S03, S08 | Sol | xhigh | M5-32 do M5-36 | Jednakost sadržaja 37 datoteka, svih osam funkcionalnosti očuvano, uzrok testa utvrđen | 1 |
| M5-40 | Generalna proba A01 do A10 i staging E2E | Zapis SHA, dokaza i blokada nakon probe | S10, S01 | Opus | high | M5-03 do M5-39 | Deset od deset na sintetičkoj ustanovi, SHA i dokazi zapisani, Daniel provjerio na mobitelu | 1 |
| E01 | Zadatak uz rad u editoru | Upute, rubrika, rok, minimum i AI razina uz rad | S07, S06 | Sonnet | medium | M5-22 | Student na stagingu vidi svih pet podataka uz rad, mobilno i računalo, test toka prolazi | 1 |
| E02 | Struktura i naslovnica po fakultetu | Struktura po fakultetu, veza računa zapisana | S02, S04 | Sonnet | high | M5-15, E01 | Dva sintetička profila fakulteta daju tocnu strukturu i naslovnicu, bez tvrdnje o odobrenom AAI | 1 |
| E03 | Outline, skok na poglavlje, broj riječi | Outline s brojanjem po poglavljima | S03, S02 | Sonnet | medium | E02 | Skok točan, zbroj po poglavljima jednak ukupnom, mobilno radi | 1 |
| E04 | Offline oporavak bez gubitka i duplikata | Offline oporavak editora | S03, S05 | Sol | xhigh | M5-07, M5-09, M5-13 | Prekid veze usred pisanja, tekst cijeli, nema duplih odlomaka, stanje spremanja istinito | 1 |
| E05 | Povratak na stariju verziju kao nova verzija | PR #3828, povratak verzije bez prepisivanja povijesti | S03, S12 | Sol | high | M5-35 | Stara verzija vracena kao nova, povijest i predana verzija netaknute | 1 |
| E06 | Mobilni editor i pristupačnost | Dovrsiti PR #3687, tok na 390 i pristupačnost | S02, S11 | Sonnet | high | E01 do E05 | Cijeli tok na 390 bez vodoravnog pomicanja, automatska provjera bez kritičnih nalaza, Daniel provjerio na telefonu | 1 |
| E07 | Kostur iz zadatka i rubrike | Kostur bez gotovog teksta | S07, S06 | Sonnet | medium | E01 | Kostur prati zadatak i kriterije, bez gotovih rečenica, student ga mijenja | 2 |
| E08 | Biljeske i izvori uz odlomak, samo studentu | Privatne bilješke uz odlomak s testom ovlasti | S03, S09 | Sonnet | high | M5-11 | Biljeska vidljiva samo studentu, mentor i drugi student je ne vide | 2 |
| E09 | Plan sesije i nastavak gdje je student stao | Nastavak na mjestu i plan sesije | S06, S03 | Sonnet | medium | E04 | Ponovno otvaranje vraca na mjesto i plan sesije bez gubitka stanja | 2 |
| E10 | Pomoc kad student zapne, po AI razini | Pomoc po razinama 0 do 3 bez gotovih rečenica na 0 do 2 | S07, S08 | Sonnet | high | E01, E31 pravilo | Svaka razina testirana, razina 3 samo uz deklaraciju | 2 |
| E11 | Argument, dokaz i stranica izvora | Popraviti PR #3845, veza tvrdnje, dokaza i stranice | S07, S04 | Sol | high | M5-37 | Tvrdnja povezana s dokazom i stranicom, contract-drift uzrok utvrđen | 2 |
| E12 | Provjera izmišljenog citata prije predaje | Oznacavanje izmišljenog citata prije predaje | S07, S10 | Sonnet | high | E11 | Izmisljen citat označen, pravi prolazi, poruka prema pravilu kolegija | 2 |
| E13 | Lekta u editoru | Lekta #696 i #695, provjeriti opseg #704 | S03, S07 | Sonnet | high | E06 | Popravak vidljiv prije slanja, strana imena točna, student prihvaća ili odbija svaki popravak | 2 |
| E14 | Revizija nakon komentara, prije i poslije | Spojit PR #3848 i popraviti #3838 | S03, S07 | Sonnet | high | M5-32, M5-38 | Komentar, izmjena i usporedba vidljivi oboma, sistemski test zelen | 2 |
| E15 | Precaci, čisto lijepljenje i evidencija bloka | Popraviti PR #3843, prečaci i evidencija zalijepljenog bloka | S03, S12 | Sonnet | high | M5-38, M5-30 | Precaci rade, zalijepljen tekst čist, blok zapisan jednako za studenta i nastavnika | 2 |
| E16 | Performanse na radu od 100 stranica | Mjerenje otvaranja i unosa na velikom radu | S03, S10 | Sonnet | medium | E06 | Mjerenje zapisano s uređajem i verzijom, bez zastoja pri tipkanju | 2 |
| E17 | Uvoz DOCX s evidencijom uvoza | Spojit PR #3849, uvoz vidljiv nastavniku | S03, S12 | Sonnet | high | M5-34, E15 | Uvezen rad čitljiv, uvoz zapisan i vidljiv oboma, izvorni tekst nepromijenjen | 2 |
| E18 | Izvoz DOCX, PDF i LaTeX vjeran oglednom radu | Spojit PR #3841, provjera tri izvoza | S02, S11 | Sonnet | high | M5-34, E02 | Sva tri izvoza uspoređena s oglednim radom, razlike zapisane | 2 |
| E19 | Sest oznaka izvora na zapisu | Server #2188 prije web #3846 | S04, S12 | Sol | high | M5-33 | Svih šest oznaka točno zapisano i prikazano, ugovor provjeren | 2 |
| E20 | Tablice i graf iz tablice | Tablica, graf, natpis i izvor | S02, S03 | Sonnet | medium | E18 | Tablica i graf točni, natpis i izvor uz svaki, izvoz ih čuva | 2 |
| E21 | Slike s natpisom i izvorom | Slika bez izvora označena prije predaje | S02, S07 | Sonnet | medium | E20 | Slika bez izvora označena, s izvorom prolazi | 2 |
| E22 | Vizualna formula s LaTeX-om iza nje | PR #3840, vizualna formula | S03, S02 | Sonnet | high | M5-36, E18 | Formula se uređuje vizualno, LaTeX ostaje iza nje, izvoz točan, mobilno upotrebljivo | 2 |
| E23 | Crtež povlačenjem, verzionirane promjene | Crtez povlačenjem s poviješću promjena | S03, S12 | Sonnet | high | E22 | Crtez se mijenja povlačenjem, svaka promjena u povijesti kao tekst | 2 |
| E24 | Tehničke promjene u povijesti rada | Povijest tablice, slike, formule i crteža | S12, S03 | Sol | high | E20 do E23 | Promjene vidljive u povijesti istim pravilima kao tekst | 2 |
| E25 | Poravnanje i uvlake | PR #3842, poravnanje na tri širine | S02 | Sonnet | medium | M5-36, E18 | Poravnanje i uvlake po oglednom radu na 390, 768 i 1440, izvoz vjeran | 2 |
| E26 | Komentari otvoren, riješen, zatvoren | Životni ciklus komentara s poviješću | S07 | Sonnet | medium | E14 | Cijeli ciklus testiran, zatvoren komentar čitljiv u povijesti | 2 |
| E27 | Prijedlog izmjene, prihvaćanje ili odbijanje | Prijedlog izmjene s razlogom odbijanja | S07, S03 | Sonnet | high | E26 | Prijedlog, prihvaćanje i odbijanje vidljivi oboma, tekst se mijenja samo prihvaćanjem | 2 |
| E28 | Draft checkpoint vidljiv oboma | Checkpoint iste verzije i vremena za oboje | S07, S05 | Sonnet | medium | E05 | Checkpoint spremljen, student i mentor vide istu verziju i vrijeme | 2 |
| E29 | Red pregleda bez rangiranja studenata | Red pregleda po roku i statusu | S07, S06 | Sonnet | medium | M5-26 | Red po roku i statusu, bez poretka po sumnji ili ocjeni | 2 |
| E30 | Rubrika do kraja i promjena ocjene s tragom | Rubrika, dodatna potvrda promjene ocjene | S07, S09 | Sonnet | high | E01, M5-26 | Kriteriji prije predaje, ocjena po kriteriju, promjena traži potvrdu i ostavlja trag, službena ocjena u Merlinu | 2 |
| E31 | AI razine 0 do 3 u sučelju | Razine u sučelju, razina 3 tek nakon Danielove odluke | S07, Daniel | Sonnet | high | E10, Danielova odluka o pružatelju i trošku | Razina vidljiva i provedena, razina 3 ne radi bez Danielove odluke, uvijek deklaracija i ograničenje | 2 |
| E32 | Tihi znak za velik zalijepljeni blok | Tihi znak bez lažnog znaka na poštenim radovima | S12, S07 | Sol | xhigh | E15, E19, prag i proračun lažnih znakova | Pošteni radovi bez znaka, velik blok označen tiho, isti zapis oboma, bez AI postotka i presude | 2 |
| E33 | Izvoz evidencije uz dodatnu potvrdu | Izvoz evidencije s tragom u dnevniku | S09, S07 | Sol | high | E24, oblik izvoza od Daniela | Izvoz traži dodatnu potvrdu, svaki izvoz u dnevniku koji student vidi | 2 |
| E34 | Brisanje računa i zadržavanje predaje | PR #3775 prije pravih podataka | S09, S04 | Sol | xhigh | M5-12, pravila zadržavanja | Pravila zapisana i provedena, predaja zadržana prema pravilu, obrisani račun ne otvara rad | 2 |

## Sažetak po valu

- u prvom valu: 46 zadataka
- u drugom valu: 28 zadataka
- poslije: 0 zadataka
- Ukupno: 74 zadataka

Napomena: M5-34 i M5-36 u prvom valu obuhvaćaju samo dio koji dira nužni tok, ostatak je u dokumentu zapisan za pilot u drugom valu, pa se ne broji kao poseban zadatak poslije. Nijedan zadatak iz oba dokumenta nema rok u trećem valu


# Red poslova: Master 5, dio 3 (Replay i evidencija) i dio 4 (citiranje i Lekta)

Izvor: `~/workspace/ductura/funkcije/MASTER-5-DIO-3-REPLAY-EVIDENCIJA.md` (R01-R36) i `MASTER-5-DIO-4-CITIRANJE-LEKTA.md` (C01-C38). Ukupno 74 operativna zadatka.

Napomena o dodjeli: ID, naziv, vlasnik, rok i dokaz preuzeti su iz izvora. Model, effort i ovisnosti nisu zapisani u izvoru pa su ovdje dodijeljeni operativno: Opus = kritična evidencija, ovlasti, ugovor ili rizik lažnog nalaza; Sonnet = standardna implementacija; Haiku = mehanička provjera; Fable = vizualno/mobilno sučelje; Astra = pregled i istraživačka procjena; Sol = testovi, CI i QA. Effort: S = do pola dana, M = 1-2 dana, L = 3-5 dana jedne sesije. Svaki red je opseg jednog PR-a; veći posao iz izvora sužen je na navedeni PR, ostatak ide u sljedeći PR istog ID-a tek nakon spajanja. Val se određuje prema roku iz izvora: u prvom valu, u drugom valu, poslije. Rok znači dokaz na stagingu, ne spajanje PR-a.

## Broj po valu

| Val | Dio 3 (R) | Dio 4 (C) | Ukupno |
|---|---:|---:|---:|
| u prvom valu | 2 | 2 | 4 |
| u drugom valu | 34 | 36 | 70 |
| 3, poslije fakultetske probe | 0 | 0 | 0 |
| Ukupno | 36 | 38 | 74 |

Poslije drugi val u izvorima nema datiranih poslova iz tablica; odgođene teme (kalibracija praga znaka na pravim radovima, grupni i tehnički replay iznad jezgre, agregati, arhiva i standardi izvoza, novi jezici Lekte, naplata Lekte) nisu operativni zadaci s ID-om i ulaze tek uz Danielovu odluku, odnosno nakon prvog plaćenog pilota.

## Dio 3: Replay i evidencija (R01-R36)

| ID | Naziv | Jedan PR opseg | Vlasnik sesija | Model | Effort | Ovisnosti | Dokaz | Val |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R01 | Spajanje dokaznih PR-ova po valovima | Samo redoslijed spajanja i odluke za navedene web i server PR-ove, server prije klijenta; bez novog koda | S01 (+S08 pregled) | Opus | high | Dio 1, valovi | Svaki PR zelen na ci-ok, odluka zapisana, staging na istoj kombinaciji, nijedan PR bez vlasnika i roka | 1 |
| R02 | 17 vrsta događaja u logu radnji | Samo shema događaja, redoslijed bez rupa i dvostruko vrijeme; bez prikaza | S12 (+S04) | Opus | high | R01, R07 | Ogledni rad ima potpun log bez rupa, test prolazi, vrijeme uređaja i poslužitelja odvojeno | 2 |
| R03 | Kartica sesije i aktivno vrijeme | Samo izračun sesije i aktivnog vremena te kartica sesije; bez timelinea | S12 (+S03) | Sonnet | medium | R02 | Sesije oglednog rada točne, pauze dulje od 5 min se ne broje, klik otvara događaje i replay sesije | 2 |
| R04 | Snimke i lanac otisaka | Samo snimka na kraju sesije i važnih događaja te provjera lanca; bez UI-ja | S05 (+S12) | Opus | high | R02 | Replay jednak snimci u svakom trenutku, test prolazi, nepodudarnost zaustavljena jasnom porukom | 2 |
| R05 | Faze rada | Samo traka faza i studentov ispravak faze; bez sažetka | S06 (+S12) | Sonnet | medium | Danielova odluka, R03 | Odluka zapisana prije gradnje, faze pokrivaju sve sesije, ispravak vidljiv oboma | 2 |
| R06 | Offline log bez gubitka i duplikata | Samo red čekanja i ponovno slanje događaja; bez promjene sheme | S03 (+S05) | Opus | high | R02 | Prekid i povratak veze: svi događaji prisutni jednom, redoslijed točan, stanje spremanja istinito | 2 |
| R07 | Zabranjeni prijelazi i kvar loga | Samo tablica dopuštenih prijelaza i najograničenije stanje kod kvara; bez znaka | S12 (+S08) | Opus | medium | R01 | Nedopuštena stanja spriječena testom, neispravna evidencija označena, neovisan pregled prošao | 1 |
| R08 | Zadržavanje loga, ispravak i osporavanje | Samo prikaz pravila prije predaje i trag ispravka/osporavanja; bez brisanja | S09 (+S12) | Opus | medium | R02, DPIA za prave podatke | Student prije predaje vidi što se čuva, koliko dugo i tko vidi; izvornik se ne briše | 2 |
| R09 | Sažetak nastanka u 30 sekundi | Samo kartica sažetka s brojevima iz loga i poveznicama na replay; bez timelinea | S12 (+S06) | Fable | high | R02, R03, R05, R08 | Nastavnik na mobitelu u 30 s vidi oblik nastanka, svaka tvrdnja otvara točan trenutak, bez ocjene i rangiranja | 2 |
| R10 | Pet ključnih trenutaka | Samo odabir i kronologija značajnih događaja; bez novih događaja | S12 (+S07) | Sonnet | medium | R09 | Kronologija bez izmišljenih događaja, svaki trenutak vodi u replay, ista oboma | 2 |
| R11 | Čitanje u tri dubine, mobilno | Samo slojevi prikaza, Samo bitno način i pristupačnost; bez novih podataka | S06 (+S11) | Fable | medium | R09 | Tok na širini 390 bez vodoravnog pomicanja, tipkovnica i čitač prolaze, kontrast AA, Daniel provjerio | 2 |
| R12 | Timeline dana | Samo timeline sesija s markerima i odabirom razdoblja; bez replay kontrola | S02 (+S12) | Fable | medium | R03, R05, R09 | Timeline točan, marker najmanje 44 točke, odabir razdoblja dvama dodirima, prvi prikaz sažetka izmjeren | 2 |
| R13 | Paritet pogleda studenta i profesora | Samo prekidač pogleda i test pariteta; bez novih polja | S12 (+S10) | Opus | medium | R09, dnevnik pristupa iz dijela 1 | Test pariteta prolazi, drugi student ne vidi tuđi log, svako otvaranje u dnevniku koji student vidi | 2 |
| R14 | Što se ne bilježi i što log ne dokazuje | Samo tekst obavijesti uz sažetak, timeline i izvoz; bez promjene bilježenja | S09 (+S06) | Sonnet | low | R08 | Tekst uz sva tri prikaza, isti oboma, usklađen sa stvarnim ponašanjem aplikacije | 2 |
| R15 | Rupa u logu i razine dokaza | Samo označavanje nepoznatog/nepotpunog i uvezenog rada; bez zaključaka | S12 (+S09) | Sonnet | medium | R02, R07 | Rad s rupom i uvezeni rad prikazani kao nepotpuni, bez automatskog štetnog zaključka | 2 |
| R16 | Kontrole replaya | Samo play/pauza, brzine, korak, scrubber i poveznica na trenutak; bez skoka iz markera | S02 (+S12) | Sonnet | medium | R04 | Kontrole rade na mobitelu i tipkovnicom, skok na učitani trenutak izmjeren, replay ne mijenja rad | 2 |
| R17 | Skok iz markera u točan trenutak | Samo skok iz markera, događaja, citata i komentara te povratak; bez poglavlja | S12 (+S03) | Sonnet | medium | R16 | Klik na svaki marker pokazuje tadašnji tekst, povratak izmjeren, poveznica radi nakon ponovnog otvaranja | 2 |
| R18 | Pokaži nastanak ovog odlomka | Samo povijest odlomka i klik na rečenicu; bez mentor petlje | S12 (+S07) | Opus | high | R17, C15 | Demonstracija prolazi cijela na mobitelu i računalu, nepovezana rečenica označena, bez nagađanja | 2 |
| R19 | Obrisani odlomci u povijesti | Samo pregled obrisanog i vraćanje kao nova verzija; bez prepisivanja loga | S12 (+S05) | Sonnet | medium | R04, R17 | Obrisani odlomak vidljiv oboma, vraćanje stvara novu verziju, povijest nepromijenjena | 2 |
| R20 | Diff verzija i sesija | Samo usporedba dviju verzija/sesija; bez usporedbe studenata | S12 (+S10) | Sonnet | medium | R17 | Usporedbe točne i slažu se s logom, nema poretka studenata ni usporedbe s razredom | 2 |
| R21 | Mentor petlja na timelineu | Samo prikaz komentar-revizija-odgovor-zatvaranje; bez novih stanja komentara | S07 (+S12) | Sonnet | medium | R12, R17 | Cijela petlja vidljiva oboma, zatvoren komentar čitljiv, mentor ne mijenja tekst tiho | 2 |
| R22 | Citati i deklaracija kroz vrijeme | Samo povijest izvora, citiranja i promjena deklaracije u replayu; bez provjere citata | S07 (+S12) | Sonnet | medium | R17, C17 | Dodan/uklonjen citat i promjena deklaracije vidljivi oboma, izmišljen citat označen | 2 |
| R23 | Test vjernosti replaya kao blokada | Samo zlatni logovi, invarijante i CI blokada; kostur u prvom valu, puni prolaz u drugom valu | S10 (+S12) | Opus | high | R04 | Test u CI, pad blokira spajanje, opterećenje 100 stranica / 200 sesija / 10.000 događaja izmjereno | 2 |
| R24 | Događaji s filterima i CSV izvoz | Samo filteri, brojači, pretraga i CSV; bez novih vrsta događaja | S12 (+S10) | Sonnet | medium | R02 | Svaki filter daje točan popis, brojači odgovaraju popisu, skok u replay radi | 2 |
| R25 | Log pristupa u timelineu | Samo prikaz pristupa i opoziv s tragom; bez novih prava | S09 (+S04) | Opus | medium | R13 | Svako gledanje zapisano i vidljivo studentu, neovlašten pristup odbijen, ustanove izolirane | 2 |
| R26 | Životni ciklus znaka | Samo koraci detekcija-validacija-analiza-procjena-akcija; bez praga | S12 (+S08) | Opus | high | R02, R15, E32 iz dijela 2 | Svaki korak zasebno testiran, nevalidiran signal nije nalaz, pošteni radovi bez znaka | 2 |
| R27 | Razlozi i prag znaka | Samo najviše 4 razloga i oznaka nemjerenog praga; bez kalibracije | S12 (+S10) | Opus | medium | R26 | Razlozi istiniti prema logu, blok s revizijom i vlastiti tekst bez znaka, prag označen nemjeren | 2 |
| R28 | Objašnjenje studenta i zatvaranje znaka | Samo objašnjenje uz trenutak, neslaganje i zatvaranje u dvije faze | S07 (+S12) | Sonnet | medium | R26 | Student objašnjava isti zapis, zatvaranje s obrazloženjem u logu, nedovoljno evidencije nije krivnja | 2 |
| R29 | Proračun lažnih znakova i pauza pravila | Samo brojač proračuna, automatska pauza i kartica pravila | S12 (+S09) | Sonnet | medium | R27 | Brzo trošenje proračuna pauzira pravilo, pauza vidljiva oboma, promjena ne vrijedi unatrag tiho | 2 |
| R30 | Vlastita referenca studenta, kanal unosa | Samo provjera da diktiranje, mobilno i čitač nisu blok; bez dijagnoze | S12 (+S11) | Sonnet | medium | R26 | Diktiran i mobilno pisan testni rad bez znaka, bez usporedbe s razredom | 2 |
| R31 | Provjera pravila kolegija iz loga | Samo provjera AI razine, minimuma, deklaracije, citata i roka; bez ocjene | S07 (+S06) | Sonnet | medium | R09 | Pravila provjerena na oglednom kolegiju, red pregleda bez poretka po sumnji | 2 |
| R32 | Pitanja usmene obrane iz loga | Samo generiranje pitanja s replay poveznicom i vježba na kopiji | S07 (+S12) | Sonnet | medium | R10, R17 | Pitanja iz pravog loga, svako otvara točan trenutak, student ih vidi unaprijed | 2 |
| R33 | Razgovor bez krivnje i žalba | Samo tijek pitanje-odgovor-zatvaranje s obrazloženjem i žalbom | S07 (+S09) | Sonnet | medium | R28, R32 | Cijeli razgovor vidljiv oboma, zaključak nosi obrazloženje i poveznice, žalba radi | 2 |
| R34 | Potpisana potvrda i zaključana predana verzija | Samo potvrda s otiskom i nepromjenjivost predane verzije | S04 (+S12) | Opus | medium | R04, R07 | Potvrda s vremenom i otiskom, predana verzija nepromjenjiva testom, dvostruka predaja odbijena | 2 |
| R35 | Izvoz JSON/PDF s offline provjerom | Samo jedan oblik izvoza po Danielovoj odluci i offline provjera; bez standarda xAPI/C2PA | S04 (+S09) | Opus | high | R25, R34, Danielova odluka o obliku | Offline provjera prolazi i pada na izmijenjenom paketu, svaki izvoz u dnevniku pristupa | 2 |
| R36 | Refleksija i dosje nastanka bez ocjene procesa | Samo refleksija studenta i dosje; bez ikakvog broja procesa u ocjeni | S06 (+S07) | Sonnet | medium | R09, R31 | Refleksija i dosje vidljivi oboma, rubrika i proces odvojeni u sučelju i izvozu | 2 |

## Dio 4: citiranje i Lekta (C01-C38)

| ID | Naziv | Jedan PR opseg | Vlasnik sesija | Model | Effort | Ovisnosti | Dokaz | Val |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C01 | Pregled otvorenih PR-ova za izvore | Samo zapis i odluka po PR-u (#3794, #3786, #3783, #3788, #3752, #3777); bez spajanja | S07 (+S08) | Astra | medium | - | Zapis po PR-u: sadržaj, CI, preklapanja, odluka i razlog, bez zatvaranja prije dokazanog očuvanja | 2 |
| C02 | Model izvora i citata, ugovor servera | Samo model i ugovor servera; bez klijenta | S04 (+S07) | Opus | high | C01 | Ugovor zapisan i testiran, izvor u dva rada bez duplikata, stari radovi nepromijenjeni | 2 |
| C03 | Ručni unos izvora | Samo obrazac unosa s oznakom nepotpunih podataka; bez uvoza | S07 (+S06) | Sonnet | medium | C02 | Student unosi knjigu, članak i mrežni izvor na mobitelu, nepotpun zapis označen, rad se sprema | 2 |
| C04 | Uvoz po DOI-ju i ISBN-u | Samo uvoz s pregledom prije spremanja i izvještajem; bez BibTeX/RIS | S07 (+S04) | Sonnet | medium | C02 | DOI i ISBN daju točan zapis, neuspjeh daje razlog i ručni nastavak | 2 |
| C05 | Uvoz BibTeX i RIS | Samo uvoz datoteke s izvještajem po zapisu; bez spajanja duplikata | S07 (+S10) | Sonnet | medium | C02 | Dobri zapisi uvezeni, loši prijavljeni, dupli ponuđeni na spajanje | 2 |
| C06 | Spajanje duplikata izvora | Samo kontrolirano spajanje s premještanjem citata; bez uvoza | S07 (+S05) | Sonnet | medium | C02, C05 | Dva zapisa spojena, svi citati rade, spajanje vidljivo u povijesti | 2 |
| C07 | Pretraživanje biblioteke i izvoz podataka | Samo pretraga, filtriranje, grupiranje i izvoz; bez bilješki | S07 (+S02) | Sonnet | medium | C02 | Biblioteka od 200 izvora pretraživa na mobitelu, izvoz čitljiv i potpun | 2 |
| C08 | Privatne bilješke uz izvor | Samo bilješke i test ovlasti; bez dijeljenja | S07 (+S09) | Opus | medium | C02 | Bilješku vidi samo vlasnik, mentor i drugi student ne vide je u sučelju ni API-ju | 2 |
| C09 | Umetanje citata i brzo umetanje @ | Samo umetanje citata u editoru; bez lokatora i stilova | S03 (+S07) | Sonnet | medium | Dio 1: citat ostaje, C02 | Citat u tri koraka ili manje na širini 390, izvor ostaje nakon osvježavanja | 2 |
| C10 | Izravni citat, parafraza i lokatori | Samo vrste navoda i lokatori; bez više izvora u navodu | S07 (+S03) | Sonnet | medium | C09 | Svaka vrsta točno u tekstu i bibliografiji, lokator se mijenja bez brisanja citata | 2 |
| C11 | Složeni navodi | Samo više izvora, navod bez autora, sekundarni izvor, godina i slovo | S07 (+S10) | Sonnet | medium | C10 | Referentni rad sa svim slučajevima prolazi, sekundarni izvor označen kao informacija | 2 |
| C12 | Citat u fusnoti i tablici | Samo fusnota, tablica i uređivanje reference na mjestu | S03 (+S07) | Sonnet | medium | C09 | Fusnota i tablica nose citat, uređivanje mijenja sva mjesta uporabe | 2 |
| C13 | Automatska bibliografija | Samo generiranje bibliografije iz citiranih izvora; bez promjene stila | S07 (+S03) | Sonnet | medium | C09, C10 | Dodavanje i uklanjanje citata mijenja bibliografiju točno, necitiran izvor nije u popisu | 2 |
| C14 | Promjena citatnog stila i dosljednost izvoza | Samo jedan dodatni stil kroz dokument, DOCX i PDF; bez profila | S07 (+S02) | Sonnet | high | C13 | Isti rad u dva stila, tekst, bibliografija i izvoz međusobno jednaki | 2 |
| C15 | Izvor kao povezana jedinica | Samo prikaz izvora s uporabom i povratkom u dokument; bez novih podataka | S07 (+S06) | Sonnet | medium | C02, C13 | Otvaranje izvora pokazuje svih devet stavki, povratak vodi na točno mjesto citata | 2 |
| C16 | Argument, dokaz i stranica povezani | Samo povezivanje tvrdnje s dokazom i savjet za mjesto bez reference | S07 (+S12) | Sonnet | medium | C15 | Tvrdnja povezana s dokazom i stranicom, savjet se može odbiti s razlogom | 2 |
| C17 | Provjera nesklada citata i bibliografije | Samo pravila iz prototipa u aplikaciji; bez kataloga | S07 (+S10) | Sonnet | medium | C13 | Ogledni radovi prototipa prolaze u aplikaciji, ispravan rad bez lažnih nalaza | 2 |
| C18 | Provjera postojanja izvora po katalogu | Samo DOI/naslov/autor/godina provjera s opreznom porukom; bez razina prikaza | S07 (+S04) | Opus | medium | C17 | Izmišljen izvor označen kao nepronađen, pravi hrvatski i pravni izvor bez lažnog nalaza | 2 |
| C19 | Razine provjere i povlačenje izvora | Samo poruke po razini provjere; bez novih provjera | S07 (+S06) | Sonnet | low | C18 | Svaka razina ima svoju poruku, zapis nije potvrda tvrdnje, povučen izvor označen | 2 |
| C20 | Dug navod bez izvora, prag po kolegiju | Samo prag doslovnog citiranja kao postavka kolegija | S07 (+S08) | Sonnet | medium | C17, Danielova odluka o zadanoj vrijednosti | Prag postavlja nastavnik, pravni i književni rad s višim pragom prolazi | 2 |
| C21 | Kalibracija pragova na pravim radovima | Samo mjerenje lažnih nalaza i zapis pragova; bez promjene pravila bez mjerenja | S10 (+S07) | Astra | high | C17-C20, pravi radovi tihog pilota | Mjerenje zapisano s uzorkom, lažni nalazi izbrojeni, prag mijenjan samo na temelju mjerenja | 2 |
| C22 | Fakultetski citatni profil | Samo model profila s neutralnim zadanim pravilima; bez pravog profila | S07 (+S04) | Sonnet | medium | C14 | Dva sintetička profila daju različit točan stil, bez profila neutralna pravila, izvor i datum zapisani | 2 |
| C23 | Jedan pravi fakultetski profil za probu | Samo profil fakulteta koji pristane, iz službenog izvora | S07 (+Daniel) | Sonnet | medium | C22, pristanak fakulteta | Profil provjeren prema službenim uputama, ogledni rad prolazi zlatni test | 2 |
| C24 | Odobreni katalozi i Hrčak | Samo pretraživanje odobrenog kataloga i PDF na točnu stranicu | S04 (+S09) | Opus | medium | Odobrenje i uvjeti kataloga, C04 | Pretraga radi samo uz odobreni katalog, PDF otvara točnu stranicu, bez skidanja u masi | 2 |
| C25 | Matrica literature i strategija pretraživanja | Samo matrica, strategija i prijedlozi iz vlastite biblioteke | S07 (+S06) | Sonnet | medium | C07, C15 | Matrica i strategija spremljene uz rad, prijedlog samo iz studentove biblioteke | 2 |
| C26 | Potvrda verzija Lekte i sinkrona | Samo zapis verzija i uklanjanje razlika; bez novih funkcija | S01 (+S03) | Haiku | low | - | Zapis verzija na stagingu i u produkciji Lekte, sinkron provjeren, razlike uklonjene ili blokada | 1 |
| C27 | Ranije neuspješni workflowi Lekte | Samo uzrok po workflowu i popravak CI-ja; bez funkcija | S10 (+S03) | Sol | medium | C26 | Svaki workflow zelen ili s utvrđenim uzrokom, bez zaključka bez provjere | 2 |
| C28 | Hrvatski jezik, dijakritika i strana imena | Samo pravopis/gramatika i dijakritike stranih imena s padežima | S03 (+S10) | Sonnet | high | C26 | Testni skup stranih imena točan uključujući padeže, bez lažnih popravaka | 2 |
| C29 | FPZG matrica i profili bez oglednih radova | Samo ponovljena matrica i razlog za djelomične profile | S10 (+S07) | Sol | medium | C28, ogledni radovi | Matrica ponovljena, brojke zapisane, verified oblik nije prikazan kao zlatni test | 2 |
| C30 | Editor radi bez dostupne Lekte | Samo degradirani način rada bez Lekte; bez popravaka | S03 (+S05) | Sonnet | medium | C26 | Lekta isključena na stagingu, pisanje i predaja prolaze, jasna poruka studentu | 1 |
| C31 | Lekta po AI razini kolegija | Samo provođenje razine na serveru i u sučelju; bez prijedloga | S03 (+S07) | Opus | medium | C30, AI razine iz dijela 2 | Svaka razina testirana, razina 0 ne nudi popravke, pravilo provodi server | 2 |
| C32 | Prihvaćanje i odbijanje prijedloga Lekte | Samo pregled, prihvaćanje i odbijanje jedan po jedan | S03 (+S06) | Sonnet | medium | C31, C01 | Tekst se mijenja samo prihvaćanjem, odbijen prijedlog se ne vraća tiho | 2 |
| C33 | Oznaka prije slanja na poslužitelj | Samo oznaka i potvrda prije slanja, naplata ostaje isključena | S03 (+S09) | Opus | medium | C31 | Student vidi što odlazi prije slanja, lokalna analiza bez slanja, naplata se ne može uključiti bez odluke | 2 |
| C34 | Lekta popravci u evidenciji nastanka | Samo zapis prihvaćenog popravka u povijesti odlomka | S12 (+S03) | Sonnet | medium | C32, R02 | Povijest pokazuje popravak, vrijeme i prihvaćanje, bez AI postotka | 2 |
| C35 | Jezična objašnjenja bez generiranja sadržaja | Samo objašnjenja uz prijedlog po razini; bez gotovih rečenica | S07 (+S08) | Sonnet | medium | C31 | Objašnjenje uz prijedlog, bez gotovih rečenica na razinama 0-2, test po razini prolazi | 2 |
| C36 | Mobilni tok citiranja i Lekte, pristupačnost | Samo mobilni prikaz na širini 390 i pristupačnost; bez novih funkcija | S02 (+S11) | Fable | medium | C09, C31 | Cijeli tok bez vodoravnog pomicanja, velike mete, bez kritičnih nalaza, Daniel provjerio | 2 |
| C37 | Referentni radovi za citiranje u CI | Samo tri referentna rada i CI blokada; bez novih pravila | S10 (+S07) | Sol | medium | C13, C14, C17 | Sva tri rada prolaze citiranje, provjeru, stil i izvoz, pad blokira spajanje | 2 |
| C38 | Generalna proba dijela 4 | Samo zapisana proba cijelog toka na stagingu; bez novih funkcija | S10 (+S01) | Sol | medium | C01-C37, R13 | Proba na mobitelu i računalu zapisana s verzijama, P0 popis prazan ili s vlasnikom i rokom | 2 |


# Red 5-6: mentorstvo i ocjenjivanje (dio 5) + mobilno i pristupačnost (dio 6)

Izvor: `MASTER-5-DIO-5-MENTORSTVO-OCJENJIVANJE.md` (50 poslova) i `MASTER-5-DIO-6-MOBILNO-PRISTUPACNOST.md` (40 poslova). ID je prefiksiran dijelom jer oba dijela koriste M01…

## Broj po valu

| Val | Dio 5 | Dio 6 | Ukupno |
|---|---|---|---|
| u prvom valu | 7 | 12 | 19 |
| u drugom valu | 30 | 22 | 52 |
| 3, poslije fakultetske probe | 13 | 6 | 19 |
| **Ukupno** | **50** | **40** | **90** |

Val „u drugom valu" znači rok od 16.1. u drugom valu (fakultetska proba); „poslije" je rok nakon druga kontrolna točka

## Pravila reda

- Jedan zadatak = jedan PR, zelen CI, najviše dva PR-a po integracijskom valu; server/ugovor prije ovisnog klijenta. Ako posao dira dva repozitorija, to je jedan operativni zadatak s povezanim PR-ovima po repozitoriju, ne dva zadatka.
- Neovisan pregled obvezan za ovlasti, evidenciju, predaju, promjenu ocjene i izvoz evidencije. Gotovo = radi na stagingu na sintetičkim podacima i Daniel vidio na mobitelu; spojeno nije prihvaćeno.
- Model i effort **nisu u izvoru**: dodijeljeni su ovdje po riziku i složenosti. Model: jak = najjači dostupni model sesije, srednji = standardni. Effort: S ≤ 0,5 dana, M 1–2 dana, L 3–5 dana, XL > 5 dana rada sesije (ne kalendarski rok). XL u jednom PR-u je rizik: prije početka provjeriti može li se suziti bez širenja opsega.
- Ovisnosti **nisu izričito u izvoru**: izvedene su iz sadržaja, rokova i pravila server prije klijenta. „—" znači nema prethodnika unutar dijelova 5 i 6.
- Dokaz je preuzet iz izvora. Za dio 6 uz svaki posao vrijedi i opći dokazni paket: SHA kombinacija, uređaj/preglednik/širina, pomoćna tehnologija, doslovne snimke, nalazi po težini, ograničenje s vlasnikom i rokom.

## Val: u prvom valu (19 zadataka)

| ID | Naziv | PR | Vlasnik sesija | Model | Effort | Ovisnosti | Dokaz | Val |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 6-M01 | Popis površina nužnog toka i matrica provjere: student, nastavnik, administrator, javne stranice, širine, uređaji, preglednici, pomoćna tehnologija | 1 | S11 (odgovoran), suradnici: S06, S01 | Sonnet | low | —; Daniel: preglednici | Popis svake površine s rutom, ulogom i razinom provjere, Danielova odluka o preglednicima zapisana ili označena za odluku, nijedna površina nužnog toka bez vlasnika | 1 |
| 6-M02 | Razriješiti nejasne stavke poglavlja 23.4: OC-89, ED-STUD-MOB-RED-STANJA, ED-STUD-MANJE-KONTROLA, ED-STUD-KONTROLE-IMENA, IDE-P6, OC-1 | 1 | S11 (odgovoran), suradnici: S06, S10 | Sonnet | low | 6-M01 | Svaka stavka ima stvarno stanje uz dokaz, kriterij prolaza i posao iz ove tablice koji je zatvara, cilj NEJASNO prema nuli za ovih šest, bez zatvaranja na riječ | 1 |
| 6-M03 | Axe baza i vizualne CI provjere na nužnom toku, posao 22 iz poglavlja 39 | 1 | S11 (odgovoran), suradnici: S10 | Sonnet | medium | 6-M01, 6-M02 | Axe u CI na dogovorenim rutama i širinama 390, 768 i 1440, izvještaj po ruti, kritični nalazi blokiraju spajanje, vizualna provjera hvata prelijevanje i preklapanje, pragovi zapisani | 1 |
| 6-M04 | Kontrast svih ekrana nužnog toka, svijetla i tamna tema, tema papira odvojena od teme sučelja | 1 | S06 (odgovoran), suradnici: S02, S11 | Sonnet | medium | 6-M01, 6-M03 | Mjerenje kontrasta teksta, kartica, panela, gumba, fokusa i stanja na studentskim i nastavničkim ekranima, crne kartice i blijedi tekst uklonjeni, axe bez kritičnog nalaza kontrasta, ručna provjera na telefonu | 1 |
| 6-M05 | Imena kontrola i dodirne površine, ED-STUD-KONTROLE-IMENA | 1 | S11 (odgovoran), suradnici: S02, S06 | Sonnet | medium | 6-M01, 6-M03; Daniel/S06: cilj 44×44 | Svaka kontrola nužnog toka ima dostupno ime koje odgovara vidljivoj oznaci, ikona bez teksta ima ime, primarne mete najmanje interni cilj 44 puta 44 CSS px ili dokumentirana iznimka, popis izmjerenih meta u dokazu | 1 |
| 5-M01 | Demo nastavnik s kolegijima, grupama i predajama, demo profesor više ne vodi na studenta (2) | 1 | S07 (odgovoran), suradnici: S04 | Opus | high | — (ulaz: demo identitet i kolegiji) | Na stagingu demo nastavnik otvara svoje kolegije i predaje, tok ocjenjivanja prolazi bez ručnog zaobilaženja, E2E zelen | 1 |
| 5-M03 | Kartica Mentor cijela, dio 1 stavka 27, i pregled rada sa sažetkom, dio 1 stavka 26 | 1 | S07 (odgovoran) | Sonnet | medium | 5-M01 | E2E mentor-kartica i teacher-work-review prolaze na zamrznutoj kombinaciji, ocjena ostaje u Merlinu u tekstu sučelja | 1 |
| 5-M07 | Opći komentar na rad koji radi, popravak tihe greške (23) | 1 | S07 (odgovoran), suradnici: S03 | Sonnet | medium | 5-M03 | Opći komentar sprema se, nastavnik ga vidi odmah, student nakon objave, greška spremanja prikazana glasno, test toka zelen | 1 |
| 5-M24 | Rubrika s kriterijima na stagingu, prazna rubrika nestaje (1, OC-1) | 1 | S07 (odgovoran), suradnici: S10 | Opus | high | 5-M01 | Demo nastavnik otvara rubriku s kriterijima, ne praznu stranicu, na sintetičkoj ustanovi i mobilno | 1 |
| 6-M06 | Tipkovnica, vidljiv fokus i redoslijed fokusa, ED-STUD-VODIC-FOKUS | 1 | S02 (odgovoran), suradnici: S11, S06 | Sonnet | medium | 6-M05 | Cijeli nužni tok bez miša, fokus uvijek vidljiv i logičan, Esc i povratak fokusa nakon dijaloga, vodiča i kartice testirani, nema zamke fokusa osim modalnog dijaloga s izlazom | 1 |
| 6-M07 | Mobilni početni ekran i manje kontrola, IDE-T8 i ED-STUD-MANJE-KONTROLA | 1 | S06 (odgovoran), suradnici: S02, S07 | Sonnet | medium | 6-M04, 6-M05 | Student na 390 prvo vidi nastavi pisanje, sljedeći rok, potrebnu radnju i mentorove odgovore, nastavnik vidi što danas traži odgovor, detalji iza kartica, povratak na vrh radi, broj primarnih naredbi po ekranu zapisan i smanjen gdje je složenost bila nalaz | 1 |
| 6-M08 | Mobilna stanja spremanja, ED-STUD-MOB-RED-STANJA i R-51 | 1 | S02 (odgovoran), suradnici: S03, S05, S11 | Opus | high | 6-M06; istinito spremanje editora (dio 2) | Stanja spremljeno, sprema se, čeka vezu, odbijeno i oporavljeno vidljiva na 390 bez otvaranja panela, ista istina u editoru i prozoru predaje, čitač objavi promjenu bez prekidanja pisanja, test prekida i povratka veze prolazi | 1 |
| 5-M02 | Nastavnička početna stranica: što danas zahtijeva odgovor, radovi za pregled, studentski odgovori, predaje, dorade, konzultacije, kolegiji, rokovi, nastavak prethodnog pregleda | 1 | S07 (odgovoran), suradnici: S06 | Opus | high | 5-M01 | Sintetički nastavnik s više kolegija vidi sve stavke s točnim brojevima, svaka stavka vodi na konkretan sadržaj, mobilno 390 bez vodoravnog pomicanja | 1 |
| 5-M22 | Predaja točno odabrane revizije, novija lokalna verzija očuvana, nepromjenjiva predana verzija i potvrda (A08, dio 1 stavka 10) | 1 | S04 (odgovoran), suradnici: S07, S10 | Opus | xhigh | — (dio 1, A08) | Predana revizija zaključana, novija lokalna postoji, dvostruka predaja odbijena, nastavnik, potvrda i izvoz odgovaraju istoj reviziji | 1 |
| 5-M47 | Izolacija i ovlasti mentorstva: student, nastavnik, mentor, asistent, administrator i ustanova (A04, A09, OC-253) | 1 | S09 (odgovoran), suradnici: S10 | Opus | xhigh | — (matrica uloga; dvije sintetičke ustanove) | Matrica uloga testirana, strani pristup odbijen u API-ju i sučelju, duboke poveznice ne zaobilaze ovlasti, dvije sintetičke ustanove | 1 |
| 6-M09 | Mobilni studentski tok od prijave do odjave, poglavlje 23.1, posao 25 iz poglavlja 39, E06 i PR web #3687 dio za nužni tok | 1 | S02 (odgovoran), suradnici: S11, S07 | Opus | xhigh | 6-M04, 6-M05, 6-M06, 6-M07, 6-M08; 5-M22 | Svih 20 koraka na stvarnom Android telefonu i iPhoneu ili zapisana blokada uređaja s vlasnikom, virtualna tipkovnica ne skriva naredbu ni tekst, odabir i oblikovanje rade dodirom, izvor, citat i slika se umeću, komentar se čita i odgovara, izjava i predaja prolaze, potvrda se čita, Replay se otvara, odjava gasi lokalni sadržaj | 1 |
| 6-M10 | Poruke pogrešaka i stanja svake površine: učitavanje, prazno, pogreška, bez ovlasti, istek sesije, loša poveznica, prekid mreže, nedostupan server, dodatna potvrda, uspjeh | 1 | S06 (odgovoran), suradnici: S07, S11 | Opus | high | 6-M09 | Svako stanje na mobilnom i računalu ima razumljivu poruku riječima, ne samo bojom, sljedeći korak i očuvan unos gdje je siguran, fokus ide na sažetak pogreške, čitač objavi stanje, dosljedne poruke predaje ED-STUD-OBAVIJEST-OZNAKE | 1 |
| 6-M11 | Povećanje na 200 posto i veća slova, IDE-P6 | 1 | S11 (odgovoran), suradnici: S02, S06 | Sonnet | medium | 6-M04, 6-M07 | Nužni tok na 200 posto na telefonu i računalu bez gubitka funkcije i bez vodoravnog pomicanja stranice, veća slova sustava ne režu naredbe, snimke prije i poslije u dokazu | 1 |
| 6-M12 | Generalna proba mobilnog i pristupačnosti za prvi val i zapis kritičnih prepreka | 1 | S11 (odgovoran), suradnici: S10, S01 | Opus | high | 6-M09, 6-M10, 6-M11; poslovi dijela 5 u prvom valu | A01 do A10 dio koji dira mobilni tok na zamrznutoj kombinaciji, Daniel provjerio na mobitelu, kritične prepreke u nužnom toku 0 ili točan popis s vlasnikom i rokom, odluka za prvi val zapisana bez ukupnog postotka | 1 |

## Val: u drugom valu (52 zadataka)

| ID | Naziv | PR | Vlasnik sesija | Model | Effort | Ovisnosti | Dokaz | Val |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 6-M13 | Mobilni editor do kraja: dock, alatna traka, odabir, oblikovanje, outline, broj riječi, zadatak uz rad | 1 | S02 (odgovoran), suradnici: S03, S06 | Opus | xhigh | 6-M09 | Editor na 360, 390 i 400 bez vodoravnog pomicanja, naredbe dostupne bez skrivanja teksta, outline i skok na poglavlje rade dodirom i tipkovnicom, zadatak, rubrika, rok, minimum i AI razina vidljivi bez izlaska, ogledni rad i pravi rad imaju iste opcije | 2 |
| 6-M14 | Izvori, citiranje i bibliografija na telefonu | 1 | S07 (odgovoran), suradnici: S02, S11 | Sonnet | medium | 6-M13 | Dodavanje izvora, umetanje citata i provjera bibliografije na 390 i s čitačem, citat ostaje nakon osvježavanja i ponovnog otvaranja, pogreška citata razumljiva riječima, duga bibliografija ne lomi prikaz | 2 |
| 5-M05 | Stanja rada i ocjenjivanja vidljiva oboma: predano, u ocjenjivanju, ocijenjeno, objavljeno, vraćeno na doradu (15) | 1 | S07 (odgovoran), suradnici: S04 | Sonnet | medium | 5-M01, 5-M22 | Svako stanje ima jasnu oznaku studentu i nastavniku, prijelaz stanja zapisan s autorom i vremenom, zabranjen prijelaz odbijen na serveru | 2 |
| 5-M20 | Pregled uvjeta predaje: fakultetska pravila, minimalni opseg, upozorenje odvojeno od blokade, obvezne otvorene stavke, izjave o autorstvu, AI pomoći i ljudskoj pomoći kad su primjenjive (43) | 1 | S07 (odgovoran), suradnici: S04 | Opus | high | 5-M24 | Student prije predaje vidi svaki uvjet i status, blokada i savjet jasno razdvojeni, ponovno potvrđivanje nakon relevantne izmjene | 2 |
| 5-M21 | Upozorenje na opseg na serveru, bez blokade predaje, i kasna predaja po pravilu objavljenom prije roka, bez računanja bodova (44, 45) (Danielova odluka 18. 12., [Ductus#2074](https://github.com/ductura/Ductus/issues/2074#issuecomment-7837637082)) | 1 | S04 (odgovoran), suradnici: S07 | Opus | high | 5-M20, 5-M22 | Opseg ispod minimuma daje samo upozorenje i ne blokira predaju ni izravnim API pozivom; kasna predaja vrijedi samo po pravilu vidljivom prije roka, bodovi se ne računaju | 2 |
| 5-M25 | Izrada rubrike: kriterij, opis, razine, bodovi po razini, predlošci na hrvatskom za seminar, esej, istraživački i završni rad (3, 31) | 1 | S07 (odgovoran), suradnici: S06 | Opus | high | 5-M24; Danielovi predlošci | Nastavnik složi rubriku od 6 kriterija za 10 minuta u probi, predložak se može mijenjati i nije zaključan, Daniel potvrdio predloške | 2 |
| 5-M29 | Bodovanje kriterij po kriterij s opisom razine, komentar usidren na odlomak vezan i na kriterij, automatski zbroj, postotak i ocjena (8, 9, 22) | 1 | S07 (odgovoran) | Opus | high | 5-M22, 5-M25, 5-M26 | Svaki kriterij ima odabranu razinu ili obrazloženo nije primjenjivo, zbroj uvijek odgovara kriterijima, komentar ne mijenja tekst predane revizije | 2 |
| 5-M30 | Nacrt ocjene skriven od studenta, automatsko spremanje nacrta i nastavak gdje je nastavnik stao (12, 26) | 1 | S07 (odgovoran), suradnici: S05 | Opus | high | 5-M29 | Nacrt nije vidljiv ni u sučelju, ni u obavijesti, ni u izvozu, prekid veze ne briše bodove ni komentare, nastavak vraća na isti rad i kriterij | 2 |
| 5-M31 | Završna povratna informacija što je dobro, što nedostaje, što sljedeći put, uz slobodan tekst (14) | 1 | S07 (odgovoran), suradnici: S06 | Sonnet | low | 5-M29 | Obrazac vodi nastavnika, slobodan tekst ostaje moguć, student vidi povratnu informaciju uz bodove po kriteriju | 2 |
| 5-M33 | Student vidi bodove po kriteriju, povratnu informaciju i komentare na mobitelu (13, 90) | 1 | S07 (odgovoran), suradnici: S02 | Sonnet | medium | 5-M29, 5-M32, 6-M11 | Student otvara ocjenu na 390 bez vodoravnog pomicanja, Daniel provjerio na telefonu, čitanje i komentar rade na uskom zaslonu | 2 |
| 6-M15 | Lekta u mobilnom editoru uz oznaku prije slanja | 1 | S03 (odgovoran), suradnici: S07, S09 | Opus | high | 6-M13 | Popravak vidljiv i objašnjen prije slanja na poslužitelj, student prihvaća ili odbija svaki popravak dodirom, tipkovnicom i čitačem, strana imena s dijakriticima točna uz čuvanje velikih slova | 2 |
| 5-M08 | Pouzdano vezivanje komentara, matrica od 12 slučajeva iz poglavlja 17.3: promjena prije, unutar i nakon označenog mjesta, premještanje odlomka, ponovljena riječ i rečenica, brisanje označenog sadržaja, spajanje i razdvajanje odlomaka, nejednoznačno mjesto, vraćanje starije verzije, zastarjeli prijedlog. PR-ovi #3844, #3838, #3845, #3843, #3828 provjeriti na točnom SHA | 1 | S03 (odgovoran), suradnici: S07, S08 | Opus | xhigh | 5-M07; provjera PR-ova #3844, #3838, #3845, #3843, #3828 na točnom SHA | Svih 12 slučajeva ima test, komentar ostaje na pravom mjestu ili je označen kao nejednoznačan, nikad tiho na jednakom tekstu drugdje, neovisan pregled na točnom SHA | 2 |
| 6-M16 | Komentari, prijedlozi izmjene i dorada na telefonu | 1 | S07 (odgovoran), suradnici: S02, S11 | Sonnet | medium | 6-M13; 5-M09, 5-M11 | Usidreni i opći komentar čitljiv na 390, odgovor, prihvaćanje i odbijanje prijedloga s razlogom rade dodirom i čitačem, zatvoren komentar ostaje u povijesti, usporedba prije i poslije čitljiva bez vodoravnog pomicanja | 2 |
| 6-M17 | Pristupačno ocjenjivanje i rubrika, OC-89 i OC-1 | 1 | S07 (odgovoran), suradnici: S11, S06 | Opus | high | 5-M25, 5-M29, 5-M33 | Rubrika studentu prije predaje i nastavniku pri ocjenjivanju čitljiva na telefonu, tipkovnici i čitaču, kriterij i razina imaju ime i stanje, promjena ocjene traži dodatnu potvrdu i ostavlja trag, demonstracijska rubrika OC-1 ima stvarno stanje uz dokaz, službena ocjena ostaje u Merlinu | 2 |
| 5-M04 | Red pregleda i ocjenjivanja po kolegiju, grupi, statusu i roku, bez rangiranja (17) | 1 | S07 (odgovoran), suradnici: S06 | Sonnet | medium | 5-M01, 5-M02, 5-M05 | Red pokazuje što čeka, što kasni i što je objavljeno, poredak samo po roku i statusu, test provjerava da nema poretka po znaku ili ocjeni | 2 |
| 5-M06 | Zahtjevi za produljenje, konzultacije i sljedeća potrebna radnja na radnom stolu | 1 | S07 (odgovoran), suradnici: S06 | Sonnet | medium | 5-M02 | Zahtjev i konzultacija vidljivi uz rad i rok, nastavnik odgovara iz istog mjesta, student vidi odgovor, bez osjetljivih detalja razloga | 2 |
| 5-M09 | Životni ciklus komentara: otvoren, odgovoren, predložena dorada, izmijenjen sadržaj, pregledano, riješeno, zatvoreno, uz opravdano ponovno otvaranje (TEH-175, dio 2 E26) | 1 | S07 (odgovoran) | Sonnet | medium | 5-M07, 5-M08 | Cijeli ciklus testiran oboma, zatvoren komentar čitljiv u povijesti, ponovno otvaranje traži razlog, student označava riješeno tek uz izmjenu ili obrazloženje | 2 |
| 5-M11 | Prijedlog izmjene, student prihvaća ili odbija s razlogom (dio 2 E27) | 1 | S07 (odgovoran), suradnici: S03 | Sonnet | medium | 5-M08, 5-M09 | Prijedlog, prihvaćanje i odbijanje s razlogom vidljivi oboma, tekst se mijenja samo prihvaćanjem, zastarjeli prijedlog označen i ne primjenjuje se tiho | 2 |
| 5-M15 | Što se promijenilo od mojeg zadnjeg pregleda: izmijenjeni odlomci, dodani izvori, izmijenjene tablice, studentski odgovori, otvoreni komentari, nova verzija zaključka, svaka stavka vodi na sadržaj (TEH-106, izvršni posao 26) | 1 | S07 (odgovoran), suradnici: S12 | Sonnet | medium | 5-M03, 5-M09 | Nastavnik koji je pregledao raniju verziju vidi točne brojeve i skače na svaku promjenu, privatne bilješke studenta nisu uključene, test na radu s dugom poviješću mentorstva DOC-08 | 2 |
| 5-M26 | Tri oblika rubrike, bodovi, postoci s težinom, opisna bez bodova, i ljestvica pretvorbe u ocjenu 1 do 5 kao postavka fakulteta (4, 5) | 1 | S07 (odgovoran), suradnici: S04 | Opus | xhigh | 5-M25 | Sva tri oblika daju ispravan zbroj ili jasnu oznaku bez bodova, prag prolaza i granice ocjena vidljivi studentu prije predaje, rubni slučajevi testirani | 2 |
| 5-M27 | Rubrika vidljiva studentu od početka, uz editor kao sklopiv panel na mobitelu, anotirani ogledni rad s primjerom dobre i slabe razine (6, 33, 38) | 1 | S07 (odgovoran), suradnici: S02 | Opus | high | 5-M25 | Student i nastavnik gledaju istu verziju rubrike istim riječima, student piše i vidi kriterije bez napuštanja rada, ogledni rad jednak je svakom novom radu u funkcijama | 2 |
| 6-M18 | Pristupačan i mobilni Replay, R-24 | 1 | S12 (odgovoran), suradnici: S02, S11 | Opus | xhigh | 6-M13; Replay (dio 3) | Sažetak od 30 sekundi, pregled od dvije minute i detaljna reprodukcija na 390, markeri dostupni tipkovnicom, pauza i nastavak, pauza kad se kartica sakrije, tablica riječi kao zamjena za graf, isti prikaz studentu i nastavniku, bez rangiranja i bez AI postotka, smanjeno kretanje poštovano | 2 |
| 6-M19 | Tablice, slike, formule, grafikoni i crtež prema podržanom opsegu | 1 | S02 (odgovoran), suradnici: S03, S11 | Opus | xhigh | 6-M13 | Tablica se čita po zaglavljima i uređuje na telefonu bez gubitka podataka, slika ima alternativni tekst, natpis i izvor, grafikon ima tablicu podataka, formula ima pristupačan zapis i LaTeX iza prikaza, crtež ima alternativu povlačenju za obveznu radnju, izvoz čuva sadržaj | 2 |
| 6-M20 | Alternative povlačenju i složenim gestama | 1 | S06 (odgovoran), suradnici: S02, S11 | Sonnet | medium | 6-M13, 6-M18 | Premještanje odlomka, poglavlja, slike i markera Replaya ima gumb ili izbornik kao alternativu povlačenju, gesta nije jedini način ni za jednu obveznu radnju, alternativa radi tipkovnicom i čitačem | 2 |
| 6-M21 | Diktiranje i pomoćni unos, DOC-11 | 1 | S03 (odgovoran), suradnici: S07, S09, S11 | Opus | high | 6-M09, 6-M13 | Diktirani rad prolazi pisanje, ispravak, citat, predaju i Replay, način unosa zapisan bez dijagnoze i bez negativne pretpostavke, slanje glasa ili teksta van uređaja označeno prije slanja, pravilo znaka ne podiže sumnju zbog diktiranja na testnim primjerima | 2 |
| 6-M22 | Smanjeno kretanje, teme i postavke prikaza | 1 | S06 (odgovoran), suradnici: S02, S11 | Sonnet | medium | 6-M04 | Smanjeno kretanje sustava i aplikacije gasi nebitnu animaciju, svijetla i tamna tema i tema papira prolaze kontrast, veća slova, prored i skrivanje panela rade na telefonu i ostaju spremljeni po korisniku bez curenja drugom korisniku | 2 |
| 6-M23 | Performanse na slabijem mobilnom uređaju, PERF-14 | 1 | S10 (odgovoran), suradnici: S03, S02 | Sonnet | medium | 6-M13 | Mjerenje otvaranja, tipkanja, pomicanja, pretraživanja, spremanja, sinkronizacije i predaje na definiranom slabijem uređaju i referentnim dokumentima, uređaj i verzija zapisani, pragovi potvrđeni mjerenjem prije obveznih CI ograničenja, bez zastoja pri tipkanju na seminarskom radu | 2 |
| 6-M24 | Prekid, offline i nastavak na telefonu | 1 | S05 (odgovoran), suradnici: S03, S11 | Opus | xhigh | 6-M08, 6-M09 | Prekid veze usred pisanja, zatvaranje preglednika, istek sesije i povratak veze bez gubitka i bez duplikata, nastavak na istom mjestu, stanje spremanja istinito, odjava i drugi korisnik na istom uređaju ne vide sadržaj ni dnevnik | 2 |
| 5-M10 | Vrste komentara, rok uz komentar i privatna bilješka nastavnika (TEH-175, ED-POB-56 i ED-POB-56-SRV) | 1 | S07 (odgovoran), suradnici: S04 | Opus | high | 5-M09 (server/ugovor prije klijenta) | Vrsta i rok spremaju se na serveru i vide oboma gdje je namijenjeno, privatna bilješka ne vidi se studentu ni u izvozu za studenta, test ovlasti prolazi | 2 |
| 5-M13 | Banka komentara na hrvatskom, osobna, kolegijska i fakultetska, umetanje jednim klikom uz dopunu (19) | 1 | S07 (odgovoran), suradnici: S06 | Sonnet | low | 5-M07, 5-M09 | Komentar banke umeće se jednim klikom, može se dopuniti prije slanja, osobna banka ne vidi se drugom nastavniku, vrijeme umetanja izmjereno u probi | 2 |
| 5-M16 | Draft checkpoint vidljiv oboma, nacrt poslan na povratnu informaciju kao zasebna revizija (39, dio 2 E28) | 1 | S07 (odgovoran), suradnici: S05 | Sonnet | medium | 5-M03 | Checkpoint spremljen s vremenom, student i mentor vide istu verziju, student dalje piše bez mijenjanja poslanog nacrta | 2 |
| 5-M17 | Revizija nakon komentara, usporedba prije i poslije, povijest odlomka kroz runde (41, IDE-N12, dio 2 E14) | 1 | S07 (odgovoran), suradnici: S12 | Sonnet | medium | 5-M09, 5-M15 | Komentar, izmjena i usporedba vidljivi oboma, klik na komentar pokazuje odlomak prije i poslije, sistemski test zelen | 2 |
| 5-M28 | Verzija rubrike i pravila kriterija: nije primjenjivo izuzima se iz nazivnika po pravilu, obavezan kriterij i uvjet prolaza (7, 10, 11) | 1 | S07 (odgovoran), suradnici: S04 | Opus | xhigh | 5-M25, 5-M26 | Promjena nakon početka pisanja stvara novu verziju, ocjena bilježi verziju rubrike, nula se ne upisuje tiho, objava blokirana dok uvjet prolaza nije ispunjen ili obrazložen | 2 |
| 5-M32 | Objava ocjene kao zasebna radnja, skupna objava grupi, obavijest studentu bez ocjene u poruci (27, 28) | 1 | S07 (odgovoran), suradnici: S04 | Opus | high | 5-M30, 5-M31 | Objava bilježi tko je objavio i kada za svaki rad, poruka vodi na prijavu i ne sadrži ocjenu, neobjavljeni radovi nisu zahvaćeni skupnom objavom | 2 |
| 5-M35 | Sažetak nastanka uz rubriku i deklaracija o AI-ju uz ocjenu, ista rubrika za sve (49, 53, OC-49) | 1 | S07 (odgovoran), suradnici: S12 | Opus | high | 5-M29; sažetak nastanka (dio 3) | Nastavnik u 2 minute razumije sesije, verzije, komentare i deklaraciju uz rubriku, deklaracija ne nosi bodove, razina kolegija vidljiva uz rad, student vidi isti sažetak | 2 |
| 5-M37 | Upozorenja na prazne kriterije tijekom pisanja, savjet odvojen od blokade (35) | 1 | S07 (odgovoran), suradnici: S06 | Sonnet | medium | 5-M27 | Upozorenje za zaključak, izvore i naslovnicu prikazano kao savjet, ne daje bodove i ne blokira osim po pravilu zadatka | 2 |
| 5-M45 | Dnevnik pristupa radu vidljiv studentu (84) | 1 | S09 (odgovoran), suradnici: S07 | Opus | high | 5-M47 | Student vidi tko je pristupio radu u opsegu fakulteta, dnevnik se ne može mijenjati iz sučelja, paritet pogleda dokazan testom | 2 |
| 6-M25 | Grupni rad i mobilni sudionik prema odobrenom opsegu | 1 | S05 (odgovoran), suradnici: S07, S11 | Opus | high | 6-M09; odobreni opseg grupnog rada | Mobilni sudionik vidi zadatak, svoj doprinos i komentare, grupna predaja i potvrde članovima čitljive na telefonu, bez postotka doprinosa i bez rangiranja, istodobno pisanje samo iza prekidača do IP-19 | 2 |
| 6-M26 | Javne stranice i pomoć na telefonu | 1 | S06 (odgovoran), suradnici: S07, S11 | Sonnet | low | 6-M04, 6-M05 | Stanje, privatnost, kontakt i preuzimanja bez 404, čitljivo na 360 i 390, tipkovnica i čitač prolaze, upute za studenta i nastavnika imaju mobilni prikaz i kontakt za pomoć | 2 |
| 6-M27 | Ručna provjera čitačem zaslona cijelog toka | 1 | S11 (odgovoran), suradnici: S07, S02 | Opus | xhigh | 6-M06, 6-M09, 6-M17, 6-M18 | Student i nastavnik prolaze nužni tok čitačem na računalu i telefonu, naslovi, orijentiri, imena, stanja, pogreške, spremanje, predaja i Replay objavljeni razumljivo, nalazi popravljeni i ponovno provjereni, axe nije jedini dokaz | 2 |
| 6-M28 | Vizualna kvaliteta i uklanjanje složenosti, tjedan 6.2. | 1 | S06 (odgovoran), suradnici: S11, S02 | Sonnet | medium | 6-M04, 6-M07 | Svih devet referentnih širina na nužnom toku, doslovne snimke zaslona, hijerarhija i identitet dosljedni, prva stranica samo bitno, detalji iza kartica, malo pomicanja, povratak na vrh, Danielov vizualni pregled zapisan | 2 |
| 6-M29 | Matrica stvarnih uređaja do kraja | 1 | S11 (odgovoran), suradnici: S10 | Opus | high | 6-M01, 6-M09; uređaji (Daniel) | Android telefon, iPhone, iPad, Windows i macOS provjereni na nužnom toku, Android tablet provjeren gdje je dostupan ili ograničenje zapisano, model, sustav, preglednik i verzija u dokazu, popis podržanih preglednika objavljen prema potvrdi | 2 |
| 6-M30 | Referentni dokumenti na mobilnom i s pomoćnom tehnologijom | 1 | S10 (odgovoran), suradnici: S11, S12 | Sonnet | medium | 6-M13, 6-M19, 6-M21, 6-M24 | DOC-01 do DOC-16 primjenjivi dio prolazi mobilni prikaz i pristupačnost, obvezno DOC-09 rad bez mreže i DOC-11 diktirani rad, DOC-05 tehnički rad i DOC-07 rad sa 100 stranica na telefonu prema podržanom opsegu, ograničenja zapisana | 2 |
| 5-M50 | Mjerenje nastavničkog vremena i generalna proba cijelog toka mentorstva i ocjenjivanja | 1 | S10 (odgovoran), suradnici: S07, S01 | Opus | xhigh | 5-M04, 5-M13, 5-M15, 5-M32, 5-M36, 5-M45, 5-M48 | Cijeli tok na stagingu bez greške: zadatak s rubrikom, student piše i predaje uz deklaraciju, upozorenje ispod minimuma radi i ne blokira predaju, nastavnik boduje, sprema nacrt, objavljuje, student vidi bodove i povratnu informaciju, izvoz za Merlin točan, odjava radi, vrijeme ocjenjivanja po radu izmjereno i zapisano s verzijom i uređajem | 2 |
| 6-M31 | Generalna proba student i nastavnik na telefonu i računalu | 1 | S10 (odgovoran), suradnici: S11, S07 | Opus | xhigh | 6-M27, 6-M28, 6-M29, 6-M30; 5-M50 | Cijeli studentski i nastavnički tok na sintetičkoj ustanovi, ista zamrznuta kombinacija, scenarij probe prolazi bez izlaska u drugi alat, kritične prepreke 0, preostali nalazi s vlasnikom i rokom | 2 |
| 6-M32 | Upute, demonstracijski scenarij i rezervni scenarij | 1 | S07 (odgovoran), suradnici: S06, S11 | Sonnet | low | 6-M31 | Upute za studenta i nastavnika čitljive na telefonu i čitačem, demonstracija pokazuje mobilni tok i pristupačnost doslovnim snimkama ili živim tokom, rezervni scenarij radi bez mreže na sintetičkim podacima | 2 |
| 5-M12 | Komentar na tehnički element i na ćeliju tablice (ED-POB-57, TEH-41) | 1 | S07 (odgovoran), suradnici: S03 | Sonnet | medium | 5-M08 | Komentar vezan na tablicu, sliku, formulu i ćeliju preživljava uređivanje i izvoz prema pravilu cjelovitosti, neprimjenjive kombinacije obrazložene | 2 |
| 5-M34 | Ispravak ocjene s razlogom, stara ocjena ostaje u povijesti, promjena traži dodatnu potvrdu (16, 85, dio 2 E30) | 1 | S07 (odgovoran), suradnici: S09 | Opus | high | 5-M32 | Promjena bez razloga i bez dodatne potvrde nije moguća, student dobiva obavijest, stara i nova ocjena, autor i vrijeme zapisani, neovisan pregled | 2 |
| 5-M36 | Izvoz ocjena u tablicu za Merlin i ISVU upis bez prepisivanja, službena ocjena ostaje u Merlinu (29) | 1 | S07 (odgovoran), suradnici: S04 | Opus | high | 5-M29, 5-M32; Daniel: tablica dovoljna za pilot | Stupci odgovaraju upisu, identifikator studenta i ocjena provjereni u testu na sintetičkim podacima, izvoz zapisan u dnevniku, tekst ne obećava ISVU vezu | 2 |
| 5-M48 | Pristupačnost ocjenjivanja: čitač zaslona, kontrast, tipkovnica, fokus uvijek vidljiv (89, OC-89) | 1 | S11 (odgovoran), suradnici: S07 | Opus | high | 5-M29, 5-M33, 6-M27 | Bodovanje prolazi bez miša i s čitačem zaslona, automatska provjera bez kritičnih nalaza, kontrast popravljen prije pilota | 2 |
| 6-M33 | Zamrzavanje kandidata i samo nužni popravci | 1 | S01 (odgovoran), suradnici: S11, S08 | Sonnet | medium | 6-M31, 6-M32 | Kombinacija verzija zamrznuta, svaki popravak ima ponovnu mobilnu i pristupačnu provjeru pogođene površine, neovisan pregled kritičnih promjena, Daniel provjerio na telefonu | 2 |
| 6-M34 | Zapis prihvata za probu drugi val | 1 | S11 (odgovoran), suradnici: S01, S10 | Sonnet | low | 6-M33 | Jedan zapis: SHA kombinacija, uređaji, preglednici, širine, pomoćna tehnologija, M01 do M33 rezultat po poslu, kritične prepreke, ograničenja, odluka o probi, bez ukupnog postotka dovršenosti | 2 |

## Val: u trećem valu (19 zadataka)

| ID | Naziv | PR | Vlasnik sesija | Model | Effort | Ovisnosti | Dokaz | Val |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 6-M35 | Izjava o pristupačnosti i kontakt za prigovor, SIG-56 | 1 | S11 (odgovoran), suradnici: S09, S06 | Opus | high | 6-M34; pravna provjera obveze | Izjava objavljena na javnoj stranici, opseg, poznata ograničenja, datum provjere, način prigovora i rok odgovora, tekst bez tvrdnje usklađenosti iznad dokaza, pravna provjera obveze zapisana | 3 |
| 5-M18 | Povratak rada na doradu s obrazloženjem, novim rokom i novom revizijom predaje (47) | 1 | S07 (odgovoran), suradnici: S04 | Opus | high | 5-M05, 5-M22 | Prethodna predaja sačuvana i nepromjenjiva, student vidi potrebne radnje, nova predaja dobiva novu potvrdu, sve predaje imaju jednoznačan redoslijed | 3 |
| 5-M23 | Produljenje roka pojedinom studentu s kategorijom razloga i prilagodbe bez otkrivanja dijagnoze (46, 80) | 1 | S07 (odgovoran), suradnici: S09 | Sonnet | medium | 5-M06, 5-M20 | Produljenje ne mijenja rok ostalima, razlog zapisan samo kao kategorija, zdravstveni detalji se ne traže i ne prikazuju | 3 |
| 6-M36 | Provjera s pravim studentima i nastavnicima, uključujući korisnike pomoćne tehnologije | 1 | S11 (odgovoran), suradnici: S07, S06 | Sonnet | medium | 6-M34, 6-M35; privola | Test na pravom kolegiju ili pripremi pilota uz privolu, zadaci prijave, pisanja, citata, komentara, predaje i Replaya na telefonu i s pomoćnom tehnologijom, apsolutni brojevi uz postotke kod malog uzorka, nalazi popravljeni prije pilota | 3 |
| 5-M14 | Uvoz mentorovih komentara i izvoz komentara, uključivo Word komentari (ED-POB-169, ED-POB-58, ED-POB-58-SRV) | 1 | S07 (odgovoran), suradnici: S04 | Opus | high | 5-M08, 5-M10 | Uvezen komentar vezan na pravo mjesto ili označen nejednoznačan, izvezen komentar čitljiv u Wordu, izvoz zapisan u dnevniku | 3 |
| 5-M19 | Kontrolne predaje, dogovorene međufaze i mentorski zahtjevi iz proširenog mentorstva | 1 | S07 (odgovoran), suradnici: S06 | Opus | high | 5-M06, 5-M16 | Međufaza ima rok, status i povratnu informaciju, promjena međufaze vidljiva oboma, ne mijenja rok finalne predaje tiho | 3 |
| 5-M38 | Kriterij vezan na odlomak, citat, tablicu i verziju u kojoj je dio nastao, komentar vezan na reviziju nakon komentara (34, 50, 51) | 1 | S07 (odgovoran), suradnici: S12 | Sonnet | medium | 5-M17, 5-M29 | Iz kriterija se dolazi do teksta i natrag, klik pokazuje odlomak i njegovu povijest, vidi se je li student reagirao na komentar i kako | 3 |
| 5-M39 | Znak za razgovor uz kriterij, najviše četiri istinita razloga iz zapisa, studentovo objašnjenje i zatvaranje s razlogom, prvi korak provjera greške sustava (54, 55, dio 2 E32) | 1 | S12 (odgovoran), suradnici: S07 | Opus | xhigh | 5-M35; Daniel: prag i proračun lažnih znakova | Pošteni testni radovi bez znaka, velik zalijepljen blok označen tiho, isti zapis oboma, znak ne mijenja ocjenu sam od sebe, bez AI postotka, prag i proračun lažnih znakova odlučio Daniel prije pilota | 3 |
| 5-M40 | Usmena obrana iz procesa: pitanja iz verzija, citata i deklaracije, rubrika obrane od 4 kriterija i zapis obrane (56, 57) | 1 | S07 (odgovoran), suradnici: S12 | Opus | high | 5-M35, 5-M38; Daniel | Pitanja se slažu iz zapisa i nastavnik ih uređuje, obrana od 8 do 12 minuta ima zapis uz rad, težina obrane vidljiva studentu prije predaje ako ulazi u ocjenu | 3 |
| 5-M41 | Grupna ocjena po unaprijed objavljenom pravilu i kartica doprinosa spojena na podatke, bez postotka i ranga (73, 74) | 1 | S07 (odgovoran), suradnici: S05 | Opus | xhigh | 5-M05, 5-M29 | Pravilo ista za grupu, grupna plus pojedinačna ili samo pojedinačna objavljeno prije početka, doprinos se vidi po dijelovima i komentarima, ne po znakovima, grupna kartica više nije prazna | 3 |
| 5-M42 | Dodjela mentora, kapacitet mentora, prava po studiju, evidencija konzultacija i dogovorenih razgovora | 1 | S07 (odgovoran), suradnici: S04 | Sonnet | medium | 5-M01, 5-M47 | Mentor vidi samo dodijeljene studente, promjena mentora čuva rad i povijest, konzultacija zapisana s datumom i dogovorom, test ovlasti po odnosu prolazi i API pozivom | 3 |
| 5-M46 | Dodatna potvrda za izvoz evidencije, izvoz evidencije ocjene kao paket koji se otvara bez Ductura računa (83, 85, dio 2 E33) | 1 | S09 (odgovoran), suradnici: S07 | Opus | high | 5-M34, 5-M45; Daniel: oblik izvoza | Izvoz traži dodatnu potvrdu, svaki izvoz u dnevniku koji student vidi, paket sadrži reviziju, rubriku, bodove, komentare i deklaraciju s popisom sadržaja, privatne bilješke isključene | 3 |
| 6-M37 | Poštenje pravila znaka po načinu unosa, SIG-75 | 1 | S12 (odgovoran), suradnici: S09, S10 | Opus | high | 6-M21; 5-M39 | Mjerenje na diktiranju, čitaču, pomoćnoj tehnologiji, mobilnom pisanju i hrvatskom kao drugom jeziku na sintetičkim ili privolom prikupljenim primjerima, razlike u učestalosti znaka pregledane, prag ispravljen, bez dijagnoze u evidenciji, nalaz je razlog za razgovor, ne presuda | 3 |
| 6-M38 | Neovisna provjera pristupačnosti opsega pilota | 1 | S11 (odgovoran), suradnici: S08, S09 | Opus | high | 6-M35, 6-M36; Daniel: vanjska provjera i trošak | Neovisan pregled WCAG 2.2 AA opsega pilota ručno i s pomoćnom tehnologijom, kritične prepreke 0 prije pravih podataka, izvještaj s ograničenjima, odluka Daniela o vanjskoj provjeri i trošku zapisana prije narudžbe | 3 |
| 6-M39 | Paket odgovora za upitnik nabave o pristupačnosti i mobilnom | 1 | S09 (odgovoran), suradnici: S11, S01 | Sonnet | low | 6-M35, 6-M38 | Svaki odgovor vezan uz dokaz, datum i vlasnika, odgovor bez dokaza glasi nije ili u planu s rokom, popis podržanih uređaja i preglednika prema potvrdi, izjava i kontakt priloženi | 3 |
| 5-M43 | Moderacija raspodjele, statistika po kriteriju za grupu i žalba vezana na reviziju, rubriku i ocjenu (67, 70, 71, 81) | 1 | S07 (odgovoran), suradnici: S06 | Opus | high | 5-M32, 5-M36 | Statistika pokazuje kriterij na kojem grupa pada, bez automatskog mijenjanja ocjena radi krivulje, rok i način žalbe dolaze od fakulteta, odgovor na žalbu čuva staru i novu ocjenu s razlogom | 3 |
| 5-M44 | Mentor i povjerenstvo za završni rad, više ocjenjivača, jedna evidencija (79) | 1 | S07 (odgovoran), suradnici: S04 | Sonnet | medium | 5-M29, 5-M42 | Mentor komentira, ocjenjuje samo ako je ocjenjivač, svaki ocjenjivač ima svoju rubriku i trag, konačna ocjena ima autora i razlog | 3 |
| 5-M49 | Arhiva ocjena, rok čuvanja prema ugovoru, brisanje s tragom, pravila prije pravih podataka (86, dio 2 E34) | 1 | S09 (odgovoran), suradnici: S04 | Opus | high | 5-M45, 5-M46; Daniel: rok čuvanja prije pravih podataka | Rok čuvanja zapisan i proveden, nakon roka podaci se brišu ili anonimiziraju s tragom, predaja zadržana prema pravilu, brisani račun ne otvara rad | 3 |
| 6-M40 | Odluka o mobilnom klijentu i desktopu nakon prvog plaćenog pilota | 1 | Daniel (odgovoran), suradnici: S01, S02 | Sonnet | low | Danielova odluka; prvi plaćeni pilot | Odluka zapisana na temelju uporabe responzivnog weba, zahtjeva fakulteta i troška, do tada responzivni web ostaje jedini mobilni put i tako se komunicira. Uvjet: Nakon prvog plaćenog pilota | 3 |


# Red zadataka: Master 5 dio 7 (pravno/GDPR/AAI/ISVU) i dio 8 (pilot/prodaja)

Izvor: `MASTER-5-DIO-7-PRAVNO-GDPR-AAI-ISVU.md` (55 zadataka, prefiks 7-) i `MASTER-5-DIO-8-PILOT-PRODAJA.md` (56 zadataka, prefiks 8-). Ukupno 111. Val: 1 tehnička spremnost, 2 fakultetska proba, 3 poslije. Model: jaki = pravno, sigurnost, AAI/ISVU, DPIA, evidencija; srednji = ostali operativni; — = Daniel ili vanjski izvođač odlučuje/izvodi, sesija samo prati. Effort S/M/L/XL je procjena, nije iz izvora. Ovisnosti su izvedene iz redoslijeda i sadržaja, nisu eksplicitne u izvoru.

**Broj po valu: u prvom valu = 21 (dio 7: 7, dio 8: 14); u drugom valu = 32 (dio 7: 24, dio 8: 8); poslije = 58 (dio 7: 24, dio 8: 34).**

Napomena o preklapanju: 8-P12/8-P13/8-P14 ponavljaju 7-P03/7-P49/7-P13 (C16, C23, DPIA) i 8-P30/8-P31 ponavljaju 7-P45/7-P46/7-P44; ne raditi dvaput, vlasnik je u dijelu 7.


## Val u prvom valu (21)

| ID | Naziv | Jedan PR / dokument / odluka | Vlasnik | Model | Effort | Ovisnosti | Dokaz | Val |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 7-P01 | Upitnik za pravno mišljenje: voditelj i izvršitelj obrade, pravna osnova, AAI atributi bez OIB-a, evidencija i Replay, rokovi čuvanja, prava studenta, ugovor i DPA, podizvršitelji i regije, AI razine, provjera podudarnosti i korpus, autorska prava, odgovornost za znak za razgovor, incident | Dokument: Upitnik za pravno mišljenje | S09, Daniel odobrava slanje | Opus | low | — | Upitnik poslan odobrenim primateljima, svako pitanje iz C16 plana ima svoj red | 1 |
| 7-P02 | Ponude odvjetničkog ureda za TMT i GDPR i neovisnog DPO savjetnika, fiksna cijena, rok, opseg, isključenja | Dokument: Ponude odvjetničkog ureda za TMT i GDPR i neovisnog DPO savjetnika, fiksna cijena, rok, opseg, isključenja | S09, S01 | Opus | medium | 7-P01, 7-P40 | Najmanje dvije usporedive ponude istog opsega na jednom ekranu za Daniela | 1 |
| 7-P03 | Danielov izbor izvođača i narudžba C16, potpis tek nakon provjere redoslijeda HZZ i d.o.o. ako plaća tvrtka | Odluka: Danielov izbor izvođača i narudžba C16, potpis tek nakon provjere redoslijeda HZZ i d.o.o. ako plaća tvrtka | Daniel, S01 priprema | — (Daniel/vanjski) | medium | 7-P02, 7-P53 | Zapisana odluka, narudžba ili svjesna odgoda s razlogom i novim rokom | 1 |
| 7-P40 | Upitnici za pen test najmanje trima izvođačima, isti opseg: web, API, uloge student nastavnik mentor admin, izolacija ustanova, AAI prijava, predaja i izvoz evidencije, Replay, pohrana i backup povrat, OWASP, retest uključen | Dokument: Upitnici za pen test najmanje trima izvođačima, isti opseg | S09, Daniel odobrava slanje | Opus | medium | — | Upitnici poslani, opseg isti za sve, sintetički podaci navedeni | 1 |
| 7-P41 | Usporedba ponuda: ručna potvrda nalaza, izvještaj za fakultet, retest, rok, cijena prema okviru (iznos je u privatnoj mapi cijene) bez PDV-a za provjeru ponudama | Dokument: Usporedba ponuda | S09, S01 | Sonnet | medium | 7-P40 | Tablica ponuda istog opsega za Danielovu odluku | 1 |
| 7-P49 | Imenovanje operativnog zamjenika C23: kontakt za hitne slučajeve, pristup statusu i uputama, break-glass uz dvostruku verifikaciju i zapis, ovlast zaustaviti pilot i obavijestiti fakultet, bez samostalnog mijenjanja produkcije, tajni i podataka | Odluka: Imenovanje operativnog zamjenika C23 | Daniel, S01 priprema | — (Daniel/vanjski) | medium | — | Imenovana osoba, ugovor o povjerljivosti potpisan ili svjesna odgoda s razlogom | 1 |
| 7-P53 | Redoslijed HZZ i d.o.o. provjeren prije svake narudžbe, potpisa i računa: prijava na potporu prije osnivanja, osnivanje prije invoicinga fakultetu, bez povratnog datiranja | Odluka: Redoslijed HZZ i d.o.o. provjeren prije svake narudžbe, potpisa i računa | Daniel, S01 prati | — (Daniel/vanjski) | medium | — | Zapisana provjera redoslijeda uz svaku narudžbu i ugovor. Uvjet: Prije P03 i P07 | 1 |
| 8-P01 | Očistiti glavnu evidenciju: 187 kontakata, status svakog toplog kontakta, razdoblje zadnje provjere pošte zapisano, Poslano provjereno prije svake tvrdnje da nešto čeka Daniela | Dokument: Očistiti glavnu evidenciju | S01 | Opus | medium | — | Evidencija bez dvostrukih statusa, svaki topli kontakt ima sljedeći korak i rok, provjera 12.1. upisana | 1 |
| 8-P02 | Registar tvrdnji prezentacije: svaka tvrdnja iz v6 ima dokaz, izvor, datum provjere, vlasnika i datum isteka, tvrdnja bez dokaza ublažena ili brisana | Dokument: Registar tvrdnji prezentacije | S08, S06 | Sonnet | medium | 8-P01 | Registar pokriva sve stranice v6, 8 tvrdnji za provjeru iz istraživanja zatvoreno odlukom po tvrdnji | 1 |
| 8-P03 | Paket dokaza pravog toka: jedan zapis prolaza od prijave do odjave na stagingu, koraci, što prolazi, što ne prolazi, doslovne snimke iz tog prolaza | Dokument: Paket dokaza pravog toka | S10, S02 | Sonnet | medium | 8-P02 | Zapis vezan uz zamrznutu kombinaciju verzija iz dijela 1, Daniel provjerio na mobitelu | 1 |
| 8-P04 | Knjižnica doslovnih snimki s metapodacima: datum, širina ekrana, scena, demo račun, vidljivi rok u snimci, datum do kojeg se smije koristiti | Dokument: Knjižnica doslovnih snimki s metapodacima | S02, S11 | Sonnet | medium | 8-P03 | Svaka snimka u materijalima ima zapis, istekla snimka nije u prezentaciji | 1 |
| 8-P05 | Tri duljine istog materijala iz istog registra tvrdnji: kratka za prosljeđivanje, srednja za sastanak od 15 do 20 minuta, jedna stranica za internog zagovornika | Dokument: Tri duljine istog materijala iz istog registra tvrdnji | S06, S01 | Sonnet | low | 8-P02 | Tri dokumenta, isti brojevi i tvrdnje, bez cijene, Daniel odobrio tekst | 1 |
| 8-P07 | Nacrti za kontakte na RGN-u i Sjeveru poslati tek na Danielovo odobrenje, u izvornim nitima, svaki personaliziran prema njihovom odgovoru | Dokument: Nacrti za kontakte na RGN-u i Sjeveru poslati tek na Danielovo odobrenje, u izvornim nitima, svaki personaliziran prema njihovom odgovoru | Daniel, S01 | — (Daniel/vanjski) | medium | — | Poslano zapisano u evidenciji s datumom, ili Danielova odluka da se ne šalje zapisana | 1 |
| 8-P08 | ERF priprema za sastanak 7.1. ili 8.1.2027.: kolegij, broj studenata i mentora, voditelj pilota, oblik formalizacije kroz DigipiS, koliko proračuna ostaje, pitanje cijene tek kad se zna oblik | Dokument: ERF priprema za sastanak 7.1. ili 8.1.2027. | S01, Daniel | Sonnet | medium | 8-P01 | Priprema od jedne stranice s pitanjima i granicama obećanja, varijante A i B neposlane dok Daniel ne odluči | 1 |
| 8-P09 | FPZ prodekan i FSB ishod: provjeriti Poslano i evidenciju, Danielu jedan upit za ishod FSB demonstracije i želi li podsjetnik FPZ-u | Dokument: FPZ prodekan i FSB ishod | S01 | Opus | low | — | Ishod zapisan ili izričito zapisan kao nepoznat, nijedan podsjetnik poslan bez odobrenja | 1 |
| 8-P10 | MZOM i dekan GFOS-a: provjera ujutro 8.1.2027. je li MZOM predložio termin, ako nije, nacrt za dekana GFOS-a Danielu na odobrenje, s pitanjima za MZOM iz analize tko plaća | Dokument: MZOM i dekan GFOS-a | S01, Daniel | Sonnet | low | — | Zapis provjere s razdobljem, nacrt predan Danielu, ništa poslano bez njega | 1 |
| 8-P11 | Nacrti zahvala za kontakte na EFST-u, FERIT-u, Libertasu i za knjižicu prakse, svaki prema onome što je osoba stvarno rekla, Danielu na odobrenje u jednom paketu | Dokument: Nacrti zahvala za kontakte na EFST-u, FERIT-u, Libertasu i za knjižicu prakse, svaki prema onome što je osoba stvarno rekla, Danielu na odobrenje u jednom paketu | S01, Daniel | Sonnet | low | — | Četiri nacrta s citatom na koji odgovaraju, odluka po nacrtu zapisana | 1 |
| 8-P12 | C16 pravno mišljenje i sigurnosna provjera naručeni: opseg, fiksna ponuda, rok, što nije uključeno, najmanje tri ponude za pen test usporedive po opsegu | Dokument: C16 pravno mišljenje i sigurnosna provjera naručeni | S09, Daniel | Opus | medium | 7-P01, 7-P40, 7-P02, 7-P41 | Narudžba ili odabrani izvođač zapisani, plaćanje tek nakon provjere HZZ i d.o.o. redoslijeda ako plaća tvrtka | 1 |
| 8-P13 | C23 operativni zamjenik imenovan: hitni kontakt, break-glass pristup uz dvostruku verifikaciju i zapis, ovlast zaustaviti pilot i obavijestiti fakultet, ugovor o povjerljivosti | Odluka: C23 operativni zamjenik imenovan | Daniel, S09 | — (Daniel/vanjski) | high | 7-P49 | Imenovanje i ovlasti zapisane, vježba incidenta zakazana prije drugog vala | 1 |
| 8-P15 | HZZ redoslijed zaštićen u svakom prodajnom dokumentu: registracija, prijava na poziv 2027. kad se otvori, tek onda d.o.o., ugovori i računi | Odluka: HZZ redoslijed zaštićen u svakom prodajnom dokumentu | S01, Daniel | Opus | high | — | Nijedan nacrt ugovora ni ponude ne pretpostavlja tvrtku prije HZZ prijave, stanje registracije zapisano | 1 |
| 8-P24 | Provjera registra odgovora drugog vala i odluka o trećem valu: tko je odgovorio, tko čeka, kome se više ne piše, FOI i MEF izuzeti | Odluka: Provjera registra odgovora drugog vala i odluka o trećem valu | S01 | Sonnet | low | — | Izvještaj s razdobljem provjere i brojevima iz evidencije, treći val samo uz Danielovu odluku | 1 |

## Val u drugom valu (32)

| ID | Naziv | Jedan PR / dokument / odluka | Vlasnik | Model | Effort | Ovisnosti | Dokaz | Val |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 7-P04 | Pisano pravno mišljenje na sva pitanja iz P01, s jasnim što smije stajati u ponudi fakultetu, a što ne smije | Dokument: Pisano pravno mišljenje na sva pitanja iz P01, s jasnim što smije stajati u ponudi fakultetu, a što ne smije | Odvjetnik, S09 prati | — (Daniel/vanjski) | xhigh | 7-P03 | Mišljenje zaprimljeno, svako pitanje ima odgovor ili izričito otvoreno s razlogom | 2 |
| 7-P05 | Klasifikacija prema EU Aktu o UI-ju potvrđena za konačan popis funkcija, uključujući Lektu, AI pomoćnika, tihi znak i provjeru podudarnosti | Dokument: Klasifikacija prema EU Aktu o UI-ju potvrđena za konačan popis funkcija, uključujući Lektu, AI pomoćnika, tihi znak i provjeru podudarnosti | Odvjetnik, S09 | — (Daniel/vanjski) | low | 7-P03 | Pisana potvrda ili ispravak nacrta klasifikacije, granice iz točke 5 nacrta unesene u pravila razvoja | 2 |
| 7-P06 | Obveze transparentnosti članka 50 po funkciji: označavanje UI prijedloga, student prihvaća ili odbija, prihvaćanje u evidenciji | 1 PR: Obveze transparentnosti članka 50 po funkciji | S07, S09 | Opus | medium | 7-P05 | Svaka UI funkcija ima oznaku u sučelju na stagingu, test prolazi | 2 |
| 7-P11 | Registar obrade po točki 25.1 Master plana: svaka kategorija podatka ima svrhu, izvor, odgovornu osobu, ovlaštene korisnike, vidljivost, lokaciju, rok čuvanja, ispravak, brisanje, izvoz i ograničenja tumačenja | Dokument: Registar obrade po točki 25.1 Master plana | S09, S05 | Sonnet | high | — | Registar popunjen za tekst i verzije, komentare, evidenciju, zapisnike pristupa, tehničke zapisnike, podatke o kolegiju i identitetu | 2 |
| 7-P12 | Razdvajanje podataka po točki 25.2: privatne bilješke studenta i nastavnika, objavljeni komentari, predane verzije, procesni događaji, izjave, dnevnik pristupa, dijagnostika | 1 PR: Razdvajanje podataka po točki 25.2 | S05, S09, S08 pregled | Sonnet | medium | 7-P11 | Test ovlasti: privatna bilješka nevidljiva mentoru i drugom studentu, dijagnostika bez teksta rada | 2 |
| 7-P13 | DPIA nacrt dovršen do razine za fakultet i DPO: svrha, kategorije, pravna osnova kao pitanje fakultetu, uloge, rokovi, prava, mjere, rizici i ublažavanje | Dokument: DPIA nacrt dovršen do razine za fakultet i DPO | DPO savjetnik, S09 | — (Daniel/vanjski) | xhigh | 7-P11, 7-P20, 8-P14 | DPIA nacrt bez praznih točaka iz popisa nedostajućeg u nacrtu od 13.12.2026. | 2 |
| 7-P14 | Odluka o prethodnom savjetovanju s AZOP-om prema članku 36: ako preostali rizik ostane visok, savjetovanje se traži odmah | Odluka: Odluka o prethodnom savjetovanju s AZOP-om prema članku 36 | DPO savjetnik, Daniel | — (Daniel/vanjski) | medium | 7-P13 | Pisana odluka da i zašto, ili ne i zašto, s procjenom preostalog rizika | 2 |
| 7-P15 | Ako AZOP treba: zahtjev poslan, rok 8 tjedana i produljenje 6 tjedana upisani u kalendar pilota | Dokument: Ako AZOP treba | S09, Daniel odobrava | Opus | medium | 7-P14 | Potvrda primitka AZOP-a, proba drugi val ostaje na sintetičkim podacima dok odgovor ne stigne | 2 |
| 7-P16 | Rokovi čuvanja odlučeni s fakultetom: rad i verzije, evidencija prema žalbi i stegovnom roku, tehnički zapisnici prijedlog 90 dana, brisanje iz sigurnosnih kopija | Dokument: Rokovi čuvanja odlučeni s fakultetom | Daniel, S09, fakultet | — (Daniel/vanjski) | medium | 7-P04, 7-P13 | Isti rokovi u ugovoru, obavijesti studentima i postavkama sustava, provjera znak po znak | 2 |
| 7-P20 | Popis podizvršitelja i mjesta obrade: hosting, baza, e-pošta, UI pružatelj ako postoji, nadzor i zapisnici, svaka usluga s regijom i mehanizmom prijenosa | Dokument: Popis podizvršitelja i mjesta obrade | S09, S04 | Sonnet | low | — | Popis zatvoren, svaka stavka EU ili EGP ili ima pravni mehanizam i odobrenje fakulteta | 2 |
| 7-P21 | Zabrana treniranja na studentskim tekstovima i opcija rada bez vanjskog UI-ja, ugovorno i tehnički | 1 PR: Zabrana treniranja na studentskim tekstovima i opcija rada bez vanjskog UI-ja, ugovorno i tehnički | S09, S07 | Opus | high | 7-P08 | Klauzula u DPA i postavka u sustavu, test da tekst ne odlazi van bez odobrenja | 2 |
| 7-P23 | Odluka o nositelju resursa: put B Ductura d.o.o. partner federacije kao glavni, put A fakultet nositelj samo kao pilotni most uz izričito dopuštenje Srca i pisani pristanak fakulteta | Odluka: Odluka o nositelju resursa | Daniel, S09 priprema | — (Daniel/vanjski) | medium | — | Zapisana odluka s uvjetima za put A | 2 |
| 7-P24 | Pitanja za Srce pripremljena i odobrena prije slanja: uvjeti partner statusa, rok, naknada, dokumentacija, OIDC naspram SAML, jači stupanj autentikacije za administratore, točan atribut matične ustanove | Dokument: Pitanja za Srce pripremljena i odobrena prije slanja | S09, S04, Daniel odobrava | Sonnet | low | 7-P23 | Popis pitanja odobren, ništa poslano bez Danielova odobrenja, odgovori zapisani kad stignu | 2 |
| 7-P25 | Minimalni skup atributa s obrazloženjem po atributu za Registar resursa: stabilan identifikator, matična ustanova, naziv ustanove, pripadnost, scoped pripadnost, ime i prezime, e-pošta | Dokument: Minimalni skup atributa s obrazloženjem po atributu za Registar resursa | S04, S09 | Sonnet | medium | 7-P23, 7-P24 | Tablica atribut, namjena, što bez njega, OIB i ostali nepotrebni izričito isključeni | 2 |
| 7-P26 | Odbacivanje OIB-a i nepotrebnih atributa u kodu, i ako ih pružatelj pošalje | 1 PR: Odbacivanje OIB-a i nepotrebnih atributa u kodu, i ako ih pružatelj pošalje | S04, S09 pregled | Sonnet | medium | 7-P25 | Test: sintetički identitet s OIB-om, OIB nije spremljen ni u zapisnicima | 2 |
| 7-P33 | Odluka o ISVU putu: vjerodajnica po učilištu kao pilotni most, višeinstitucijski status kao cilj, samo čitanje za pilot | Odluka: Odluka o ISVU putu | Daniel, S04 priprema | — (Daniel/vanjski) | medium | — | Zapisana odluka, pisanje ocjena izričito zadnje i samo uz dozvolu fakulteta | 2 |
| 7-P34 | Popis ISVU resursa koji trebaju pilotu, samo čitanje: student, studij, kolegij, upis, mentor, svaki s namjenom i pravnom osnovom | Dokument: Popis ISVU resursa koji trebaju pilotu, samo čitanje | S04, S09 | Opus | low | 7-P33 | Tablica resurs, namjena, kategorija podatka, ovlast pregleda | 2 |
| 7-P39 | Službena ocjena ostaje u Merlinu i ISVU dok integracija pisanja nije odobrena i dokazana, rubrika u Ducturi to jasno kaže | 1 PR: Službena ocjena ostaje u Merlinu i ISVU dok integracija pisanja nije odobrena i dokazana, rubrika u Ducturi to jasno kaže | S07 | Opus | medium | — | Tekst u sučelju i uputama, bez tvrdnje o upisu ocjene | 2 |
| 7-P42 | Matrica ovlasti i izolacija ustanova dokazana testovima prije pen testa, scenarij A09 iz Master plana | 1 PR: Matrica ovlasti i izolacija ustanova dokazana testovima prije pen testa, scenarij A09 iz Master plana | S04, S09, S10 | Opus | high | 7-P12 | Studenti, nastavnici, mentori, administratori i više ustanova testirani, promjena i ukidanje ovlasti radi | 2 |
| 7-P43 | Šifriranje u prijenosu i mirovanju, upravljanje tajnama i ključevima, dokumentiran pristup produkciji, opoziv pristupa | 1 PR: Šifriranje u prijenosu i mirovanju, upravljanje tajnama i ključevima, dokumentiran pristup produkciji, opoziv pristupa | S04, S09 | Sonnet | medium | 7-P42 | Provjera u stvarnom sustavu zapisana, ništa obećano fakultetu prije provjere | 2 |
| 7-P44 | Sigurnosne kopije i provjera obnove, uključujući povrat predanog rada i evidencije | Dokument: Sigurnosne kopije i provjera obnove, uključujući povrat predanog rada i evidencije | S05, S10 | Opus | medium | — | Obnova iz kopije izvedena i izmjerena, zapis s vremenom i verzijom | 2 |
| 7-P45 | Pen test na zamrznutoj verziji, sintetički podaci, prije pravih podataka | Dokument: Pen test na zamrznutoj verziji, sintetički podaci, prije pravih podataka | Vanjski izvođač, S09 prati | — (Daniel/vanjski) | xhigh | 7-P41, 7-P42, 7-P03 | Izvještaj s nalazima po težini, verzija testa zapisana. Uvjet: Veljača 2027. | 2 |
| 7-P48 | Plan odgovora na incident: kanal prijave fakulteta, rok odgovora, osoba za kontakt, obavijest fakultetu bez odgode, točan rok u ugovoru | Dokument: Plan odgovora na incident | S09, odvjetnik | Opus | high | 7-P08 | Plan zapisan i usklađen s ugovorom i DPA, rokovi isti svugdje | 2 |
| 7-P50 | Probna vježba oporavka i incidenta sa zamjenikom prije probe na fakultetu | Dokument: Probna vježba oporavka i incidenta sa zamjenikom prije probe na fakultetu | S09, S05, zamjenik | Sonnet | medium | 7-P49, 7-P44 | Vježba izvedena, vrijeme reakcije i nedostaci zapisani, popravci dodijeljeni | 2 |
| 8-P06 | Središnja demonstracija Pokaži nastanak ovog odlomka na sintetičkom radu, rezervni scenarij bez mreže | 1 PR: Središnja demonstracija Pokaži nastanak ovog odlomka na sintetičkom radu, rezervni scenarij bez mreže | S12, S10 | Sonnet | medium | 8-P03, 8-P04 | Demonstracija prolazi cijela na mobitelu i računalu, rezervni scenarij ispitan, vrijeme izmjereno | 2 |
| 8-P14 | DPIA započeta u siječnju: registar obrade, uloge voditelja i izvršitelja, pravna osnova, AAI atributi bez OIB-a, rokovi čuvanja, prava studenta, podizvršitelji i regije | Dokument: DPIA započeta u siječnju | S09 | Opus | high | 7-P11, 7-P13 | Nacrt DPIA s otvorenim pitanjima za odvjetnika, odluka treba li prethodno savjetovanje s AZOP-om | 2 |
| 8-P16 | Red sastanaka: 3 do 5 tjedno u siječnju, svaki s pripremom od jedne stranice, ciljem sastanka i sljedećim korakom, zapis ishoda isti dan | Dokument: Red sastanaka | S01, Daniel | Sonnet | high | 8-P07, 8-P08, 8-P05, 8-P06 | Evidencija sastanaka s ishodom i sljedećim korakom po fakultetu, bez sastanka bez pripreme | 2 |
| 8-P17 | Upitnik opsega pilota umjesto javnog cjenika: studenti, kolegiji, mentori, semestar, AI razina, integracije, voditelj pilota, proračun i nabava | Dokument: Upitnik opsega pilota umjesto javnog cjenika | S01, S08 | Sonnet | low | 8-P16 | Popis pitanja u materijalu za sastanak, odgovori upisani u evidenciju po fakultetu | 2 |
| 8-P18 | Tehnički prilog za IT, pravnu službu i financije fakulteta: opis sustava, što Ductura ne radi, sigurnost, podizvršitelji, stanje AAI i ISVU točno kako jest | Dokument: Tehnički prilog za IT, pravnu službu i financije fakulteta | S09, S08 | Opus | medium | 8-P02, 7-P20 | Prilog prošao neovisni pregled, svaka tvrdnja u registru tvrdnji | 2 |
| 8-P19 | Usporedba s konkurencijom s datumom provjere: Turnitin provjerava gotov tekst i Clarity bilježi proces, Ductura pokazuje hrvatski jezik, pravila po kolegiju, mentorski tok i istu sliku za studenta | Dokument: Usporedba s konkurencijom s datumom provjere | S08, S01 | Sonnet | medium | 8-P02 | Tablica s izvorima i datumom, bez tvrdnje da drugi nemaju proces | 2 |
| 8-P20 | Generalna proba 13.2. i zamrzavanje kandidata 18.2. po Master planu, samo dogovoreni nužni popravci | Dokument: Generalna proba 13.2. i zamrzavanje kandidata 18.2. po Master planu, samo dogovoreni nužni popravci | S10, S01 | Sonnet | high | 8-P03, 8-P06 | Zapis generalne probe, popis otvorenih ograničenja, Danielov pregled na mobitelu | 2 |
| 8-P21 | Fakultetska proba druga kontrolna točka na sintetičkim podacima ako nema odobrenja za prave podatke: cijeli studentski i nastavnički tok, Replay odlomka, mobilno, pristupačnost, oporavak | Dokument: Fakultetska proba druga kontrolna točka na sintetičkim podacima ako nema odobrenja za prave podatke | S10, Daniel | Opus | high | 8-P20 | Zapis probe po kontrolnoj listi 31.6 Master plana, odluka o institucionalnom pilotu zapisana | 2 |

## Poslije druga kontrolna točka (58)

| ID | Naziv | Jedan PR / dokument / odluka | Vlasnik | Model | Effort | Ovisnosti | Dokaz | Val |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 7-P07 | Nacrt ugovora s fakultetom: predmet, opseg pilota, cijena i što nije uključeno, stanje AAI i ISVU točno kako jest, ljudski nadzor, izlazak ustanove i povrat podataka | Dokument: Nacrt ugovora s fakultetom | Odvjetnik, Daniel | — (Daniel/vanjski) | high | 7-P04, 7-P53 | Nacrt spreman za pregled, bez tvrdnje o odobrenoj integraciji | 3 |
| 7-P08 | DPA prema članku 28 GDPR-a: upute fakulteta, povjerljivost, sigurnosne mjere, podizvršitelji, pomoć kod prava studenta, brisanje ili povrat na kraju, revizija | Dokument: DPA prema članku 28 GDPR-a | Odvjetnik, S09 | — (Daniel/vanjski) | high | 7-P04, 7-P13, 7-P20 | DPA nacrt usklađen s DPIA i popisom podizvršitelja, ista imena i rokovi svugdje | 3 |
| 7-P09 | Autorska prava i korpus: student zadržava prava na rad, indeksiranje samo uz pravnu osnovu, ugovor s ustanovom ili privolu, bez treniranja na studentskim tekstovima | Dokument: Autorska prava i korpus | Odvjetnik, S09 | — (Daniel/vanjski) | high | 7-P04 | Klauzule u ugovoru i DPA, pravilo uneseno u plan provjere podudarnosti | 3 |
| 7-P10 | Paket dokumentacije za fakultet po popisu iz dokumentacija-za-fakultet: opis i namjena, klasifikacija, upute po ulogama, ograničenja bez sitnih slova, DPA nacrt, DPIA podloga, podizvršitelji, sigurnost i incidenti, cijena i opseg, stanje integracija | Dokument: Paket dokumentacije za fakultet po popisu iz dokumentacija-za-fakultet | S09, S01 | Opus | high | 7-P07, 7-P08, 7-P13 | Svih deset dokumenata postoji, verzije i datumi usklađeni, Daniel odobrio slanje | 3 |
| 7-P17 | Automatsko brisanje i anonimizacija nakon roka, s testom brisanja i provjerom kopija | 1 PR: Automatsko brisanje i anonimizacija nakon roka, s testom brisanja i provjerom kopija | S05, S10 | Sonnet | medium | 7-P16 | Sintetički rad obrisan nakon roka, kopija obrisana u ugovorenom roku, zapis o brisanju postoji | 3 |
| 7-P18 | Prava studenta provedena: pristup radu, verzijama i evidenciji, ispravak, brisanje i ograničenje u granicama obveza fakulteta, prigovor, žalba fakultetu i AZOP-u | 1 PR: Prava studenta provedena | S07, S09 | Opus | medium | 7-P11, 7-P16 | Student na stagingu vidi svoj rad i evidenciju, zahtjev ide fakultetu kao voditelju, Ductura pomaže u ugovorenom roku | 3 |
| 7-P19 | Obavijest studentima jednostavnim jezikom: što se bilježi, tko vidi evidenciju, koliko se čuva, kome se žale, evidencija nije dokaz sama po sebi | Dokument: Obavijest studentima jednostavnim jezikom | S09, S07 | Opus | medium | 7-P16, 7-P18 | Obavijest prikazana prije pisanja i usklađena sa stvarnim ponašanjem sustava po točki 25.3 | 3 |
| 7-P22 | Postupak za osjetljive podatke koje student sam upiše u rad: pristup samo mentoru i nastavniku, uputa studentima, brisanje na zahtjev fakulteta | Dokument: Postupak za osjetljive podatke koje student sam upiše u rad | S09, S07 | Sonnet | medium | 7-P12 | Postupak zapisan i testiran na sintetičkom radu s osjetljivim sadržajem | 3 |
| 7-P27 | Veza računa prema fakultetu na lažnim i Lab računima: jedna tablica mapiranja ustanova na fakultet i profil, ništa hardkodirano, nepoznata ustanova dobiva opći profil i jasnu poruku | 1 PR: Veza računa prema fakultetu na lažnim i Lab računima | S04, S02 | Sonnet | high | 7-P25 | Medicina vidi medicinu, ekonomija ekonomiju, šumarstvo šumarstvo, na svim širinama, nepoznata ustanova nikad tuđi fakultet | 3 |
| 7-P28 | Rubni slučajevi identiteta: dva fakulteta, student na jednom i zaposlenik na drugom, završen studij uz neocijenjen rad, promjena e-pošte, dijakritike, povratak u drugoj kartici, dvostruki klik | 1 PR: Rubni slučajevi identiteta | S04, S10 | Sonnet | medium | 7-P27 | Svaki slučaj testiran, rad ostaje vezan uz kolegij i fakultet tog kolegija | 3 |
| 7-P29 | AAI Lab registracija i testiranje s pravim Lab računima, potvrda točnog naziva atributa matične ustanove u OIDC isporuci | 1 PR: AAI Lab registracija i testiranje s pravim Lab računima, potvrda točnog naziva atributa matične ustanove u OIDC isporuci | S04 | Opus | medium | 7-P25, 7-P24 | Lab prijava radi, atribut potvrđen zapisom, ne nagađanjem | 3 |
| 7-P30 | Produkcijska registracija resursa nakon formalizacije: račun u Registru resursa, autorizacija administratora, OIDC modul, confidential client, redirect URI, opsezi s obrazloženjem | 1 PR: Produkcijska registracija resursa nakon formalizacije | S04, Daniel | Sonnet | xhigh | 7-P23, 7-P29, 7-P54 | Resurs u produkcijskom statusu, prijava pravim AAI računom na produkciji, odjava radi. Uvjet: Nakon d.o.o. i statusa, prije pilota | 3 |
| 7-P31 | Sesije i odjava: sigurna odjava, drugi korisnik na istom uređaju, povratak prvog, kompromitiran AAI identitet odbijen uz uputu o promjeni lozinke | 1 PR: Sesije i odjava | S04, S10 | Opus | medium | 7-P27 | Scenarij A10 iz Master plana prolazi na aktualnom stogu | 3 |
| 7-P32 | Dvostruka verifikacija administratora i dodatna potvrda nastavnika za izvoz evidencije, promjenu ocjene i brisanje | 1 PR: Dvostruka verifikacija administratora i dodatna potvrda nastavnika za izvoz evidencije, promjenu ocjene i brisanje | S04, S09 | Opus | medium | 7-P31 | Svaka osjetljiva radnja traži potvrdu i ostavlja trag u dnevniku pristupa | 3 |
| 7-P35 | ISVU probni sustav: pristupni podaci za probu, spajanje studenta po AAI identifikatoru, ručna provjera s fakultetom kad spajanje ne radi, bez skupljanja OIB-a | 1 PR: ISVU probni sustav | S04, S05 | Opus | medium | 7-P34 | Probni podaci čitani, spajanje testirano, nespojeni slučaj ima postupak | 3 |
| 7-P36 | Granice ISVU sinkronizacije: što se osvježava, kada, što se događa pri promjeni studija i akademske godine, povijesne predaje ostaju | 1 PR: Granice ISVU sinkronizacije | S04, S05 | Opus | medium | 7-P35 | Test prijelaza akademske godine na probnim podacima, predaja netaknuta | 3 |
| 7-P37 | Vjerodajnice po fakultetu za pilot: fakultet sam kreira pristup u ISVU Admin Koordinatoru, ovlasti po kategoriji i metodi, tajne izvan repozitorija | Dokument: Vjerodajnice po fakultetu za pilot | Fakultet, S04, Daniel | — (Daniel/vanjski) | medium | 7-P07, 7-P34 | Pristup radi samo na podacima tog fakulteta, test izolacije prolazi. Uvjet: Prije pilota, nakon ugovora | 3 |
| 7-P38 | Višeinstitucijski status: dokumentacija i suglasnosti, povijesno najmanje tri visoka učilišta, svako učilište posebno daje dozvolu | Dokument: Višeinstitucijski status | S09, Daniel | Sonnet | medium | 7-P37 | Evidencija u Centru potpore ISVU i dozvole učilišta zapisane. Uvjet: Nakon pilota | 3 |
| 7-P46 | Popravci blokirajućih nalaza i retest, zatvaranje po točki 25.4 Master plana | 1 PR: Popravci blokirajućih nalaza i retest, zatvaranje po točki 25.4 Master plana | S04, S09, S08 pregled | Sonnet | medium | 7-P45 | Retest potvrđuje zatvaranje, otvoreni nalazi imaju vlasnika i rok. Uvjet: Prije pravih podataka | 3 |
| 7-P47 | Dnevnik pristupa evidenciji: tko je vidio čiji rad i evidenciju, student vidi pristupe svom radu | 1 PR: Dnevnik pristupa evidenciji | S09, S12 | Opus | medium | 7-P12 | Pristup nastavnika i administratora vidljiv studentu, izvoz u dnevniku | 3 |
| 7-P51 | Izlazak ustanove: izvoz svih radova, evidencije i zapisnika fakultetu u čitljivom obliku, brisanje nakon potvrde primitka | 1 PR: Izlazak ustanove | S05, S09 | Opus | medium | 7-P16 | Sintetička ustanova izvezena i obrisana, fakultet može otvoriti izvoz bez Ducture | 3 |
| 7-P52 | Obuka nastavnika i mentora: evidencija nije dokaz sama po sebi, razgovor sa studentom, žalbeni postupak, AI razine kolegija | Dokument: Obuka nastavnika i mentora | S07, fakultet | Opus | medium | 7-P19 | Materijal obuke i zapis tko je prošao obuku na pilotnom kolegiju. Uvjet: Prije pilota | 3 |
| 7-P54 | Odluke za osnivanje d.o.o.: naziv, sjedište i najam, djelatnosti, temeljni kapital, direktor i zastupanje, banka, knjigovodstvo, PDV | Odluka: Odluke za osnivanje d.o.o. | Daniel | — (Daniel/vanjski) | medium | 7-P53 | Odluke zapisane, osnivanje kroz START ili e-Notara, upis i OIB društva. Uvjet: Nakon HZZ prijave | 3 |
| 7-P55 | eRačun od 1.1.2027. riješen pri osnivanju: tko izdaje, kojim alatom, vjerodajnica najmanje značajne razine za MIKROeRAČUN, provjera s knjigovođom | Dokument: eRačun od 1.1.2027. riješen pri osnivanju | Daniel, knjigovodstvo | — (Daniel/vanjski) | medium | 7-P54 | Prvi račun fakultetu izdan kao eRačun i fiskaliziran. Uvjet: Prije prvog računa | 3 |
| 8-P22 | Pisma namjere za 5 do 10 fakulteta: opseg, semestar, voditelj pilota, obveza povratne informacije, datum odluke o nastavku, cijena nastavka kao okvir za odluku, bez obveze kupnje | Odluka: Pisma namjere za 5 do 10 fakulteta | S01, Daniel | Sonnet | high | 8-P16, 8-P17 | Potpisana pisma ili pisani pristanak u evidenciji, broj točan, ne procjena | 3 |
| 8-P23 | Prijedlog Ministarstvu pripremljen, ne poslan bez odluke: cijela Hrvatska, zajednička platforma, uvjeti iz odjeljka 7, pitanja o mjeri od (iznos je u privatnoj mapi cijene) i planu rada Srca | Odluka: Prijedlog Ministarstvu pripremljen, ne poslan bez odluke | S01, S08 | Sonnet | medium | 8-P10 | Prijedlog s brojkama vezanim uz izvor i datum, popis pitanja za MZOM, Daniel odlučuje o slanju | 3 |
| 8-P25 | Samohodna prezentacija od 14 koraka tek nakon paketa dokaza pravog toka, prototip u Labu, Danielova provjera na mobitelu prije bilo koje poveznice fakultetu | 1 PR: Samohodna prezentacija od 14 koraka tek nakon paketa dokaza pravog toka, prototip u Labu, Danielova provjera na mobitelu prije bilo koje poveznice fakultetu | S06, S12 | Sonnet | medium | 8-P03, 8-P04 | Prototip prolazi 14 koraka, snimke doslovne, poveznica ne ide bez odobrenja | 3 |
| 8-P26 | Ugovor o pilotu i DPA po članku 28 GDPR-a: opseg, rok, obrada podataka, prava na radove ostaju studentova, bez treniranja na radovima, čuvanje i brisanje, incident, izlaz i povrat podataka | Dokument: Ugovor o pilotu i DPA po članku 28 GDPR-a | S09, Daniel | Opus | xhigh | 7-P07, 7-P08, 8-P22 | Nacrt prošao odvjetnika, svaki fakultet ima potpisan dogovor prije pravih podataka | 3 |
| 8-P27 | Paket dokumentacije za fakultet dovršen po popisu iz pravno/dokumentacija-za-fakultet.md: upute po ulogama, ograničenja, ljudski nadzor, zapisnici, incidenti, što fakultet mora sam riješiti | Dokument: Paket dokumentacije za fakultet dovršen po popisu iz pravno/dokumentacija-za-fakultet.md | S07, S09 | Sonnet | high | 7-P10 | Deset dokumenata s popisa postoji, otvorene stavke označene, verzija zapisana | 3 |
| 8-P28 | Profil svakog pilot fakulteta: struktura i naslovnica, pravila AI razina po kolegiju, predlošci, veza računa prema fakultetu bez obećanja AAI-ja | 1 PR: Profil svakog pilot fakulteta | S02, S04 | Opus | high | 7-P27, 8-P22 | Svaki fakultet ima profil ispitan na sintetičkim računima, pogrešan profil ne prolazi | 3 |
| 8-P29 | Prijava studenata bez AAI-ja riješena pošteno: način prijave, uloge, ukidanje ovlasti, dvostruka verifikacija za administratore, OIB se ne traži i odbacuje | 1 PR: Prijava studenata bez AAI-ja riješena pošteno | S04, S09 | Opus | high | 7-P42, 7-P26 | Test uloga i izolacije dviju ustanova prolazi, zapis što AAI mijenja kad bude odobren | 3 |
| 8-P30 | Pen test na zamrznutoj verziji, popravci i retest prije pravih podataka, izvještaj u obliku koji fakultet može pročitati | Dokument: Pen test na zamrznutoj verziji, popravci i retest prije pravih podataka, izvještaj u obliku koji fakultet može pročitati | S09, S08 | Opus | xhigh | 7-P45, 7-P46 | Izvještaj, kritični nalazi zatvoreni i retestiran, trošak unutar okvira (iznos je u privatnoj mapi cijene) bez PDV-a ili odstupanje odobreno | 3 |
| 8-P31 | Backup i povrat dokazani na sintetičkim podacima, vrijeme povrata izmjereno, incident plan i zamjenik uvježbani | Dokument: Backup i povrat dokazani na sintetičkim podacima, vrijeme povrata izmjereno, incident plan i zamjenik uvježbani | S05, S09 | Sonnet | medium | 7-P44, 7-P50 | Povrat u odvojeno okruženje zapisan s vremenom, vježba incidenta zapisana | 3 |
| 8-P32 | Obuka mentora i upute studentima: jedna radionica do 2 sata po fakultetu, upute na mobitelu čitljive, granica da evidencija nije dokaz sama po sebi | Dokument: Obuka mentora i upute studentima | S07, S06 | Opus | medium | 8-P27 | Materijal obuke, popis mentora po fakultetu, termin radionice prije početka kolegija | 3 |
| 8-P33 | Operaterska stranica i mjerila pilota: aktivni studenti, kolegiji, predaje, greške, vrijeme odgovora podrške, bez rangiranja studenata po sumnji | 1 PR: Operaterska stranica i mjerila pilota | S04, S07 | Sonnet | medium | 8-P22 | Mjerila točna na sintetičkim podacima, definicija aktivnog studenta zapisana | 3 |
| 8-P34 | Valovi uvođenja: redoslijed fakulteta, najviše onoliko koliko podrška nosi, ERF i topli kontakti prvi, svaki val ima datum početka i kriterij za sljedeći | Dokument: Valovi uvođenja | S01, Daniel | Sonnet | medium | 8-P22 | Plan valova s imenima, datumima i granicom opsega po fakultetu | 3 |
| 8-P35 | Cijena nastavka za jesen pripremljena iz modela i troška uvođenja, Daniel odobrava okvir prije nego se kaže fakultetu | Dokument: Cijena nastavka za jesen pripremljena iz modela i troška uvođenja, Daniel odobrava okvir prije nego se kaže fakultetu | S08, Daniel | Sonnet | medium | 8-P17, 8-P22 | Interni okvir s donjom granicom i uvjetima popusta, zapisano što se smije reći | 3 |
| 8-P36 | Pokretanje pilota po valovima: kolegiji, mentori i studenti upisani, voditelj pilota imenovan, studenti obaviješteni što se bilježi, tko vidi evidenciju i kome se žale | Odluka: Pokretanje pilota po valovima | S01, S07 | Opus | xhigh | 8-P26, 8-P28, 8-P29, 8-P30, 8-P32, 8-P34 | Po fakultetu zapis početka s brojem kolegija, mentora i studenata, obavijest studentima poslana od fakulteta | 3 |
| 8-P37 | Tjedna podrška i zapis problema: kanal prijave, vrijeme odgovora, tjedni pregled grešaka, P0 isti dan Danielu i zamjeniku | Dokument: Tjedna podrška i zapis problema | S01, S10 | Sonnet | xhigh | 8-P36 | Tjedni zapisi, vrijeme odgovora izmjereno, P0 bez otvorenog bez vlasnika | 3 |
| 8-P38 | Mjerenje uporabe i vrijednosti: aktivni studenti, predani radovi, komentari mentora, vrijeme pregleda nastavnika, zadovoljstvo studenata i nastavnika, svaki broj s definicijom i razdobljem | 1 PR: Mjerenje uporabe i vrijednosti | S04, S01 | Sonnet | high | 8-P33, 8-P36 | Izvještaj po fakultetu i ukupno, sintetički i pravi podaci odvojeni, bez ukupnog postotka dovršenosti | 3 |
| 8-P39 | Kalibracija tihog znaka i pragova na pravim sesijama samo uz dogovor s fakultetom, pošteni radovi bez znaka, student vidi isti zapis i objašnjava | 1 PR: Kalibracija tihog znaka i pragova na pravim sesijama samo uz dogovor s fakultetom, pošteni radovi bez znaka, student vidi isti zapis i objašnjava | S12, S07 | Sonnet | medium | 8-P36 | Mjerenje lažnih znakova zapisano, prag mijenjan samo odlukom, bez AI postotka | 3 |
| 8-P40 | Sredina pilota, razgovor s voditeljem svakog fakulteta: što radi, što smeta, uvjeti nastavka, proračun i nabava za jesen | Dokument: Sredina pilota, razgovor s voditeljem svakog fakulteta | S01, Daniel | Sonnet | medium | 8-P36 | Zapis razgovora po fakultetu s uvjetima nastavka i rokom odluke | 3 |
| 8-P41 | Završno izvješće po fakultetu s rezultatima i preporukom za nastavak, ograničenja napisana bez sitnih slova | Dokument: Završno izvješće po fakultetu s rezultatima i preporukom za nastavak, ograničenja napisana bez sitnih slova | S01, S08 | Sonnet | high | 8-P38 | Izvješće predano voditelju pilota, brojke vezane uz mjerila iz P38 | 3 |
| 8-P42 | Reference i studije slučaja samo uz pisano dopuštenje fakulteta, doslovne snimke, bez imena studenata bez pristanka | Dokument: Reference i studije slučaja samo uz pisano dopuštenje fakulteta, doslovne snimke, bez imena studenata bez pristanka | S06, S01 | Sonnet | medium | 8-P41 | Dopuštenje zapisano po referenci, tekst odobrio fakultet i Daniel | 3 |
| 8-P43 | Trošak uvođenja izmjeren po fakultetu: sati podrške, obuke i prilagodbe, infrastruktura, AI trošak po razini ako postoji | Dokument: Trošak uvođenja izmjeren po fakultetu | S08, S04 | Sonnet | medium | 8-P38 | Tablica troška po fakultetu uspoređena s modelom iz cijene/, odstupanja objašnjena | 3 |
| 8-P44 | Ponude za jesen po fakultetu iz odobrenog okvira: opseg, aktivni studenti, AI razine s limitom, što nije uključeno, rok odluke | Odluka: Ponude za jesen po fakultetu iz odobrenog okvira | Daniel, S01 | — (Daniel/vanjski) | medium | 8-P35, 8-P41, 8-P43 | Ponuda poslana samo uz Danielovo odobrenje, svaka upisana u evidenciju | 3 |
| 8-P45 | Nabava po fakultetu provjerena: prag jednostavne nabave, plan nabave, treba li više ponuda, tko odobrava, bez cijepanja nabave radi praga | Dokument: Nabava po fakultetu provjerena | S01, S08 | Sonnet | medium | 8-P44 | Po fakultetu zapis postupka i roka, pravila fakulteta provjerena, ne pretpostavljena | 3 |
| 8-P46 | Ugovori potpisani i računi izdani tek kad d.o.o. postoji, plaćanje i rokovi po ugovoru, e-račun spreman | Dokument: Ugovori potpisani i računi izdani tek kad d.o.o. postoji, plaćanje i rokovi po ugovoru, e-račun spreman | Daniel, S01 | — (Daniel/vanjski) | high | 8-P44, 7-P54, 7-P55 | Potpisani ugovori u evidenciji, računi vezani uz ugovor, nijedan račun prije tvrtke | 3 |
| 8-P47 | Zamrzavanje za jesen u srpnju i kolovozu: administriranje, obuka novih fakulteta, backup i povrat ponovno dokazani, samo nužni popravci | Dokument: Zamrzavanje za jesen u srpnju i kolovozu | S10, S05 | Sonnet | medium | 8-P31 | Zapis zamrzavanja, popis otvorenih ograničenja, Danielova provjera na mobitelu | 3 |
| 8-P48 | Službeni početak u rujnu: dnevna podrška, drugi val prodaje fakultetima izvan pilota s referencama iz pilota | Dokument: Službeni početak u rujnu | S01, Daniel | Sonnet | xhigh | 8-P46, 8-P47 | Broj plaćenih fakulteta, aktivnih studenata i prihoda zapisan iz ugovora, ne iz najava | 3 |
| 8-P49 | Zapošljavanje po okidačima plana za 2027.: operativni zamjenik i podrška kod 10 pilot fakulteta ili prvog plaćenog ugovora ili pisma Ministarstva, tehnička podrška kod jesenskog početka ili 30 fakulteta, prodajna podrška treća | Odluka: Zapošljavanje po okidačima plana za 2027. | Daniel, S01 | — (Daniel/vanjski) | high | 8-P48 | Odluka vezana uz okidač i potpisani prihod, bez plaća iz nepotpisanog novca | 3 |
| 8-P50 | Investitor do (iznos je u privatnoj mapi cijene) tek nakon pilot dokaza: Fil Rouge i AYMO nakon HZZ prijave i osnivanja, Feelsgood nakon prvog plaćenog pilota, pitch ažuriran izmjerenim brojkama | Odluka: Investitor do (iznos je u privatnoj mapi cijene) tek nakon pilot dokaza | Daniel, S01 | — (Daniel/vanjski) | medium | 8-P41, 8-P48 | Materijal s pilot brojkama i izvorima, slanje samo uz Danielovu odluku | 3 |
| 8-P51 | Sveučilišni zajednički ugovor kao srednji put: više fakulteta istog sveučilišta, popust samo uz zajedničko ugovaranje, jedan DPA i jedan voditelj na sveučilištu | Dokument: Sveučilišni zajednički ugovor kao srednji put | S01, Daniel | Opus | high | 8-P44 | Prijedlog s brojem fakulteta i uštedom prema zbroju pojedinačnih cijena, odluka sveučilišta zapisana | 3 |
| 8-P52 | Ministarstvo, cijela Hrvatska: tražiti (iznos je u privatnoj mapi cijene) godišnje bez PDV-a, pod (iznos je u privatnoj mapi cijene), uvođenje oko (iznos je u privatnoj mapi cijene) prve godine, najmanje 3 godine, inflacija, granica aktivnih studenata, AI s limitom | Dokument: Ministarstvo, cijela Hrvatska | Daniel, S08 | — (Daniel/vanjski) | xhigh | 8-P23, 8-P43 | Ponuda tek uz Danielovu odluku, brojke provjerene na pilot trošku, uvjeti bez kojih cijena ne vrijedi napisani | 3 |
| 8-P53 | Srce i integracije kao zaseban trag: AAI@EduHr produkcija, ISVU opseg, naknade trećih strana, sve označeno za provjeru dok nadležni ne potvrde | Dokument: Srce i integracije kao zaseban trag | S04, S09 | Opus | medium | 7-P30, 7-P37 | Zapis svakog odgovora nadležnih, nijedna prodajna tvrdnja ispred potvrde | 3 |
| 8-P54 | Slovenija pilot dogovor u studenom 2027. tek nakon stabilne Hrvatske: popis 56 sastavnica provjeren prije slanja, jezik i pravila za provjeru, Lekta slovenski profili odvojeni od prodaje Ducture | Dokument: Slovenija pilot dogovor u studenom 2027. tek nakon stabilne Hrvatske | S01, Daniel | Sonnet | low | 8-P48 | Kratki popis kandidata s razlogom, slanje samo uz Danielovu odluku | 3 |
| 8-P55 | Regija nakon Slovenije: Bosna i Hercegovina, Srbija, Crna Gora, Sjeverna Makedonija iz popisa od 342 sastavnice, dekani i telefoni provjereni prije svakog vala, privatna sveučilišta i Kosovo kao zasebna dopuna | Dokument: Regija nakon Slovenije | S01 | Sonnet | low | 8-P54 | Plan valova po zemlji s provjerenim kontaktima, ništa poslano bez odluke | 3 |
| 8-P56 | Godišnji izvještaj i cijena za 2028.: plaćeni fakulteti, aktivni studenti, prihod, trošak po fakultetu, zadržavanje, sljedeći val, odluka o Katedri odvojena od Ducture | Odluka: Godišnji izvještaj i cijena za 2028. | S01, S08 | Sonnet | medium | 8-P48 | Izvještaj s brojkama iz ugovora i mjerila, cijena 2028. iz izmjerenog troška | 3 |


# Operativni red: Master 5, dio 9 i dio 10

Izvor: MASTER-5-DIO-9-TVRTKA-HZZ-NOVAC.md (63 zadatka) i MASTER-5-DIO-10-SIGURNOST-POUZDANOST.md (55 zadataka), ukupno 118.

## Broj po valu

| Val | Dio 9 | Dio 10 | Ukupno |
|---|---:|---:|---:|
| 1 (u prvom valu) | 17 | 19 | 36 |
| 2 (u drugom valu) | 15 | 20 | 35 |
| 3 (u trećem valu) | 31 | 16 | 47 |
| **Ukupno** | **63** | **55** | **118** |

## Kako je red složen

- Val: 1 tehnička spremnost, 2 fakultetska proba, 3 poslije. Zadaci vezani uz događaj (HZZ poziv, osnivanje, prije pravih podataka, prag zapošljavanja) ostaju u valu u kojem po redoslijedu pripadaju; stalni poslovi (dnevna/tjedna provjera) u valu početka.
- Naziv, vlasnik, rok i dokaz skraćeni su iz tablica izvora, puni tekst ostaje u izvoru. Model, effort, jedan PR/dokument i ovisnosti prijedlog su reda, u izvoru ih nema: jak = najjači model za kritičan kod/sigurnost/neovisni pregled, srednji = standardan model, — = ljudska odluka ili vanjski izvođač. Effort: S do pola dana, M 1 do 2 dana, L 3 do 5 dana, XL više od tjedna ili vanjski posao.
- Jedan zadatak = jedan PR (dio 10) ili jedan dokument/zapis (dio 9). Imena PR-a i dokumenata prijedlog su, ne postojeći zapisi.
- Preklapanja između dijelova nisu spajana: U01/SP43 (C16), U02/SP26 (DPIA), U05/SP46 (pen test), U06/SP40 (zamjenik), U07/SP09+SP39 (backup). Pri izvođenju svaki par raditi kao jedan posao, drugi ID zatvoriti istim dokazom.

## Val 1: u prvom valu (36 zadataka)

| ID | Naziv | Jedan PR/dokument | Vlasnik | Model | Effort | Ovisnosti | Dokaz | Val |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| N01 | Odluka besplatan ili plaćen pilot i prepisivanje HZZ poslovnog plana prema odluci, s prihodom… | 1 dok: pravno/n01-odluka-besplatan-ili-placen.md | Daniel odlučuje, Hana piše, S08 provjerava… | jak + Daniel | high | — | Jedna verzija plana u pravno/hzz-poslovni-plan.md, bez dvije cijene pilota, prihod prve i druge godine s… | 1 |
| N02 | Provjera je li prijava u evidenciju HZZ-a obavljena i spremanje potvrde s datumom | 1 dok: pravno/n02-provjera-je-li-prijava.md | Daniel, Hana bilježi | srednji (Hana) + Daniel | low | — | Potvrda i datum u evidenciji, ili zakazan osobni dolazak u siječnju jer online sustav ne radi | 1 |
| N03 | Prijava u evidenciju osobnim dolaskom ako online nije prošla | 1 dok: pravno/n03-prijava-u-evidenciju-osobnim.md | Daniel | — (Daniel) | medium | N02 | Potvrda o prijavi, ime savjetnika, termin javljanja zapisan. Uvjet: Prvi radni dan nakon provjere | 1 |
| N04 | Savjetniku reći plan | 1 dok: pravno/n04-savjetniku-reci-plan.md | Daniel, Hana priprema listu | srednji (Hana) + Daniel | medium | N02/N03 | Odgovori zapisani u pravno, posebno smije li osnivanje prije ocjene i koji NKD ulazi u (iznos je u privatnoj mapi cijene). Uvjet: Na prvom sastanku sa savjetnikom | 1 |
| N06 | Dokazi bodovanja | 1 dok: pravno/n06-dokazi-bodovanja.md | Hana skuplja, Daniel potvrđuje, S08… | jak + Daniel | medium | — | Svaka stavka bodovanja ima dokument, sken diplome spremljen, za provjeru što HZZ priznaje za IT djelatnost | 1 |
| N07 | Razlog prestanka prethodnog radnog odnosa provjeriti s savjetnikom | 1 dok: pravno/n07-razlog-prestanka-prethodnog-radnog.md | Daniel | — (Daniel) | low | — | Pisani odgovor u pravno, bez pretpostavke. Uvjet: Prvi sastanak sa savjetnikom | 1 |
| N10 | Dnevna provjera objave poziva 2027. i uvjeta, iznos, bodovi, rokovi | 1 dok: pravno/n10-dnevna-provjera-objave-poziva.md | Hana | srednji (Hana) | low | — | Datum objave i razlike prema 2026. zapisane isti dan. Uvjet: Svaki dan do predaje | 1 |
| P05 | Prodaja fakultet po fakultet paralelno s Ministarstvom, ne čekati državu | 1 dok: cijene/p05-prodaja-fakultet-po-fakultet.md | Daniel, Hana tajnica i evidencija | srednji (Hana) + Daniel | medium | — | Evidencija kontakata i odgovora ažurna, svaki odgovor s nacrtom Danielu. Uvjet: Cijela 2027. | 1 |
| I01 | Registar prilika ažuran, najviše dva aktivna natječaja, svaki s rokom, uvjetima i vlasnikom | 1 dok: cijene/i01-registar-prilika-azuran-najvise.md | Hana dnevna provjera, Daniel bira | srednji (Hana) + Daniel | low | — | Registar bez zastarjelih rokova, za provjeru označeno što nije provjereno. Uvjet: Svaki dan, pregled ponedjeljkom | 1 |
| I04 | ESCP Paris demo, rok 15.1.2027., tekst ispravljen 27.12.2026., ništa poslano | 1 dok: cijene/i04-escp-paris-demo-rok.md | Daniel odlučuje slanje i naknadu | — (Daniel) | low | — | Odluka zapisana, uvjet osnovanog društva i naknada provjereni u obrascu prije slanja. Vanjski rok: 15.1.2027. | 1 |
| U01 | C16 pravno mišljenje naručeno | 1 dok: pravno/u01-c16-pravno-misljenje-naruceno.md | Daniel bira izvođača, Hana upitnici, S09… | jak + Daniel | high | — | Fiksna ponuda, rok i opseg pisano, što nije uključeno zapisano. Uvjet: Upitnici, ponude, narudžba do… | 1 |
| U02 | DPIA dovršena prije pravih podataka, rokovi čuvanja isti u ugovoru, obavijesti studentima i… | 1 dok: pravno/u02-dpia-dovrsena-prije-pravih.md | S09, DPO savjetnik, Daniel odlučuje rokove | jak + Daniel | xhigh | U01,SP23 | DPIA dokument, odluke o čuvanju zapisane, AZOP savjetovanje pokrenuto ako preostali rizik ostane visok. Uvjet: krenuti odmah | 1 |
| U06 | C23 operativni zamjenik imenovan | 1 dok: pravno/u06-c23-operativni-zamjenik-imenovan.md | Daniel imenuje, S09 pristupi, Hana upute | jak + Daniel | medium | — | Ugovor o povjerljivosti, probna vježba oporavka i incidenta zapisana. Uvjet: Imenovanje u prvom valu, vježba prije druge kontrolne točke | 1 |
| Z04 | Vanjski suradnici prije zaposlenih | 1 dok: sastanci/z04-vanjski-suradnici-prije-zaposlenih.md | Daniel odobrava, Hana evidencija | srednji (Hana) + Daniel | medium | R08 | Ugovor i cijena za svakog, trošak u proračunu R08. Uvjet: Od siječnja 2027. | 1 |
| K01 | Tjedni pregled novca i rokova ponedjeljkom | 1 dok: sastanci/k01-tjedni-pregled-novca-i.md | Hana priprema, Daniel odlučuje | srednji (Hana) + Daniel | low | — | Kratak zapis odluka, ništa se ne ponavlja bez promjene. Uvjet: Svaki ponedjeljak | 1 |
| K02 | Registar dokaza | 1 dok: sastanci/k02-registar-dokaza.md | Hana | srednji (Hana) | medium | — | Dokument se nađe u minuti, verzija i datum jasni. Uvjet: Od, stalno | 1 |
| K03 | Provjera prije svakog slanja van | 1 dok: sastanci/k03-provjera-prije-svakog-slanja.md | S08, Hana, Daniel odobrava slanje | jak + Daniel | low | — | Provjera zapisana uz dokument. Uvjet: Prije slanja | 1 |
| SP01 | OS-1 odbijeno slanje | 1 PR: sp01-os-1-odbijeno-slanje | S03, S05 | Opus | medium | — | Test prije i poslije prolazi, rad očuvan cijeli, stanje spremanja istinito na mobitelu i računalu | 1 |
| SP02 | Dvanaest obveznih stanja spremanja iz poglavlja 11.2 prikazana istinito | 1 PR: sp02-dvanaest-obveznih-stanja-spremanja | S03, S06 | Opus | medium | SP01 | Svako stanje izazvano u testu i na stagingu, prikaz odgovara stvarnom stanju, student razumije gdje je sadržaj | 1 |
| SP03 | A05 pisanje i sinkronizacija | 1 PR: sp03-a05-pisanje-i-sinkronizacija | S03, S05 | Opus | medium | SP01 | E2E na stvarnom stogu, test zakašnjelog odgovora i idempotentnosti zelen | 1 |
| SP04 | A07 prekid i jedna potvrda | 1 PR: sp04-a07-prekid-i-jedna | S05, S10 | Opus | medium | SP03 | Prekid simuliran usred pisanja, nema duplikata ni dvostruke predaje, student vidi stanje | 1 |
| SP05 | Obvezni scenariji oporavka iz poglavlja 11.3 bez aktualnog dokaza | 1 PR: sp05-obvezni-scenariji-oporavka-iz | S05, S10 | Opus | xhigh | SP02,SP04 | Svaki scenarij ima zapis prolaza ili zapisanu blokadu s vlasnikom, nijedan se ne proglašava gotovim bez dokaza | 1 |
| SP06 | A08 predaja točno odabrane verzije | 1 PR: sp06-a08-predaja-tocno-odabrane | S04, S07 | Opus | medium | SP03,SP04 | Predana revizija zaključana i jednaka odabranoj, novija lokalna postoji, test dvostruke predaje pada kako… | 1 |
| SP07 | Verzije dokumenta | 1 PR: sp07-verzije-dokumenta | S03, S12 | Opus | medium | SP06 | Stara verzija vraćena kao nova, povijest i predana verzija nepromijenjene, test na stagingu | 1 |
| SP08 | A06 restart i trajnost | 1 PR: sp08-a06-restart-i-trajnost | S05, S01 | Opus | low | — | Restart dokazan promjenom procesa, vrijednosti jednake, vs-run.json neizmijenjen, pravilo dokaznog commita… | 1 |
| SP09 | Povrat sintetičkih podataka iz backupa u odvojeno okruženje, SIG-21 i SIG-22 temelj | 1 PR: sp09-povrat-sintetickih-podataka-iz | S05, S09 | Opus | low | SP08 | Povrat napravljen, vrijeme izmjereno, cjelovitost provjerena po stavkama, zapis datuma i trajanja | 1 |
| SP10 | Vjerodostojnost evidencije | 1 PR: sp10-vjerodostojnost-evidencije | S12, S08 | Opus | high | SP07 | Nedopuštena stanja spriječena, rekonstrukcija jednaka snimci, nepodudarna zaustavljena s porukom | 1 |
| SP13 | A09 izolacija | 1 PR: sp13-a09-izolacija | S09, S10 | Opus | xhigh | — | Dvije sintetičke ustanove, strani pristup odbijen u sučelju, API-ju i izravno na bazi, testovi u CI… | 1 |
| SP14 | RLS na svakoj tablici s podacima fakulteta i zamke koje zaobilaze RLS | 1 PR: sp14-rls-na-svakoj-tablici | S04, S09 | Opus | high | SP13 | Test korisničke uloge baze vidi samo svoje retke, inventura pogleda i funkcija zapisana, kanali bez tuđih… | 1 |
| SP15 | Matrica korisničkih ovlasti i A04 ekrani po ulozi | 1 PR: sp15-matrica-korisnickih-ovlasti-i | S09, S07 | Opus | medium | SP13 | Matrica testirana po ulozi i radnji, zabranjene rute odbijene i kroz duboku poveznicu | 1 |
| SP16 | FAK-14-SRV zaštita od pogrešnog povezivanja računa i AAI atributi bez OIB-a, SIG-101 | 1 PR: sp16-fak-14-srv-zastita | S04, S09 | Opus | low | — | Serverski test pogrešnog povezivanja prolazi, OIB odbačen i nezapisan, zapis provjere dnevnika | 1 |
| SP18 | Sesije i A10 odjava | 1 PR: sp18-sesije-i-a10-odjava | S04, S05 | Opus | medium | SP16 | Odjava gasi obje kartice, drugi korisnik ne vidi sadržaj ni dnevnik, lokalni nacrt šifriran ili obrisan pri… | 1 |
| SP21 | Dnevnik pristupa u pravom toku, SIG-10 | 1 PR: sp21-dnevnik-pristupa-u-pravom | S09, S07 | Opus | medium | SP13,SP15 | Prolaz na stagingu mobilno i računalo, isti zapis studentu i nastavniku, bez skrivenih polja | 1 |
| SP33 | Regije i podizvršitelji, SIG-01, SIG-02, SIG-17, SIG-58 | 1 PR: sp33-regije-i-podizvrsitelji-sig | S09, S04 | Opus | high | — | Snimka postavke i zapis regije, popis bez praznih redaka, ako je izvan EU plan migracije prije pravih podataka | 1 |
| SP34 | Okruženja odvojena, SIG-04, SIG-60, SIG-93, SIG-94 | 1 PR: sp34-okruzenja-odvojena-sig-04 | S04, S09 | Opus | medium | SP33 | Zapis provjere po okruženju, stari preview ne otvara bazu, token ne ide na tuđi projekt | 1 |
| SP43 | C16 pravno mišljenje i neovisna sigurnosna provjera naručeni | 1 PR: sp43-c16-pravno-misljenje-i | S09, Daniel | jak + Daniel | medium | U01 | Fiksne ponude s opsegom, rokom i što nije uključeno, Daniel bira izvođača, ništa plaćeno prije HZZ i d.o.o.… | 1 |

## Val 2: u drugom valu (35 zadataka)

| ID | Naziv | Jedan PR/dokument | Vlasnik | Model | Effort | Ovisnosti | Dokaz | Val |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| N05 | Prijava i odrada pripremne radionice HZZ-a prije predaje zahtjeva, 5 bodova | 1 dok: pravno/n05-prijava-i-odrada-pripremne.md | Daniel, Hana prati termine ponedjeljkom na… | srednji (Hana) + Daniel | medium | N02 | Potvrda o radionici u paketu zahtjeva, godina radionice priznata za poziv 2027. Uvjet: Prije predaje zahtjeva, prijava čim termini izađu | 2 |
| N08 | Ponude ili predračuni za varijabilni dio do (iznos je u privatnoj mapi cijene) bez PDV-a | 1 dok: pravno/n08-ponude-ili-predracuni-za.md | Hana priprema popis, Daniel odobrava… | srednji (Hana) + Daniel | medium | — | Ponuda za svaku stavku, zbroj bez PDV-a unutar ograničenja iz poziva (iznos je u privatnoj mapi cijene), troškovnik se nakon potpisa ne mijenja | 2 |
| N09 | Pisma namjere fakulteta za bodove popunjenosti plana, do 15 bodova s ponudama | 1 dok: pravno/n09-pisma-namjere-fakulteta-za.md | Hana priprema nacrt, Daniel odobrava svako… | srednji (Hana) + Daniel | medium | N01 | Potpisana pisma namjere priložena, ništa traženo bez Danielove odluke. Uvjet: Prije predaje zahtjeva | 2 |
| T01 | Odluke prije osnivanja | 1 dok: pravno/t01-odluke-prije-osnivanja.md | Daniel odlučuje, Hana priprema opcije s… | srednji (Hana) + Daniel | medium | — | Popis odluka potpisan, nijedna odluka ne čeka dan osnivanja. Uvjet: Prije predaje HZZ zahtjeva, odluke spremne | 2 |
| R01 | Knjigovodstveni servis izabran, ugovor, što radi servis, što Daniel, što Hana | 1 dok: cijene/r01-knjigovodstveni-servis-izabran-ugovor.md | Daniel bira, Hana priprema usporedbu ponuda | srednji (Hana) + Daniel | medium | T01 | Potpisan ugovor, mjesečna cijena poznata, rokovi predaje dokumenata zapisani. Uvjet: Prije osnivanja, ugovor od upisa | 2 |
| R03 | Cjenik i uvjeti plaćanja za fakultete | 1 dok: cijene/r03-cjenik-i-uvjeti-placanja.md | Daniel odobrava, Hana piše, S08 provjerava… | jak + Daniel | medium | N01 | Jedan dokument cijena, bez neograničenog AI-ja, popust samo za višegodišnji ugovor, nacionalnu licencu,…. Uvjet: Prije prve ponude | 2 |
| R08 | Proračun 2027. po mjesecima | 1 dok: cijene/r08-proracun-2027-po-mjesecima.md | Hana piše, S08 provjerava, Daniel odobrava | jak + Daniel | high | U01,U05 | Proračun s izvorom svake stavke, pen test i pravno kao zasebne stavke, rezerva zapisana. Uvjet: obnova nakon HZZ odluke | 2 |
| P02 | Granica besplatnog pilota | 1 dok: cijene/p02-granica-besplatnog-pilota.md | Daniel, S01 | jak + Daniel | medium | N01 | Pisana granica po valu uvođenja, lista čekanja kad se granica dosegne. Uvjet: Prije poziva fakultetima u veljači | 2 |
| P04 | Prijedlog Ministarstvu | 1 dok: cijene/p04-prijedlog-ministarstvu.md | Daniel odlučuje, Hana piše, S08 provjerava | jak + Daniel | high | R03 | Dokument s podom (iznos je u privatnoj mapi cijene) i traženjem (iznos je u privatnoj mapi cijene), uvjeti zapisani, naknade Srca i AAI označene kao nepoznate. Uvjet: Veljača 2027. prijedlog, slanje samo na Danielovo… | 2 |
| P07 | Plaćeni poslovi Daniela izvan Ducture samo ako ne ugrožavaju HZZ obvezu punog radnog vremena… | 1 dok: cijene/p07-placeni-poslovi-daniela-izvan.md | Daniel, Hana provjerava popis prilika | srednji (Hana) + Daniel | medium | N16 | Pisana provjera s računovođom ili savjetnikom HZZ-a kad posao dira obvezu. Uvjet: Prije prihvaćanja svakog posla | 2 |
| I03 | EUREKA Poticaj od 1.2.2027., do (iznos je u privatnoj mapi cijene), do 60 posto troškova, najmanje dva partnera iz… | 1 dok: cijene/i03-eureka-poticaj-od-1.md | Hana provjerava uvjete, Daniel odlučuje… | srednji (Hana) + Daniel | medium | T04 | Službeni uvjeti zapisani, partneri provjereni prije kontakta, nitko kontaktiran bez odluke. Vanjski rok: Provjera do 15.2.2027. | 2 |
| I05 | Ethical AI Zagreb, rok 15.2.2027., naknada (iznos je u privatnoj mapi cijene), odobrenje teksta, imenovanja Ducture,… | 1 dok: cijene/i05-ethical-ai-zagreb-rok.md | Daniel | — (Daniel) | medium | — | Odluka po stavci zapisana, ništa poslano bez nje. Vanjski rok: 15.2.2027. | 2 |
| U04 | Klasifikacija prema EU Aktu o UI-ju potvrđena od odvjetnika, granice koje se ne prelaze bez… | 1 dok: pravno/u04-klasifikacija-prema-eu-aktu.md | Odvjetnik, S09 | Opus | medium | U01 | Pisana potvrda u pravno, transparentnost po članku 50 riješena. Uvjet: Uz C16 mišljenje | 2 |
| U05 | Pen test naručen i odrađen na zamrznutoj verziji, opseg web, API, uloge, izolacija, AAI… | 1 dok: pravno/u05-pen-test-narucen-i.md | S09 opseg, Daniel bira izvođača, najmanje… | jak + Daniel | xhigh | SP43 | Izvještaj za fakultet, popravci i retest prije pravih podataka, trošak (iznos je u privatnoj mapi cijene) bez PDV-a za…. Uvjet: Ponude, narudžba u prvom valu, test | 2 |
| U07 | Backup povrat dokazan na sintetičkim podacima i upisan u ugovor kao obveza s rokom | 1 dok: pravno/u07-backup-povrat-dokazan-na.md | S05 podaci i oporavak, S09 provjera | Opus | medium | SP09 | Povrat iz kopije izmjeren i zapisan, rok brisanja iz kopija u ugovoru | 2 |
| SP11 | Hash lanac provjerljiv izvan sustava, SIG-11 | 1 PR: sp11-hash-lanac-provjerljiv-izvan | S12, S09 | Opus | medium | SP10 | Izvoz i vanjska provjera daju isti rezultat, izmjena jednog znaka ruši provjeru, sat sinkroniziran, vrijeme… | 2 |
| SP12 | Opterećenje i vrh u roku predaje, SIG-67 i matrica performansi PERF-01 do PERF-15 | 1 PR: sp12-opterecenje-i-vrh-u | S05, S10 | Opus | medium | SP06 | Test opterećenja zapisan s uređajem, verzijom i brojkama, predaja prolazi u vrhu, poruka studentu kaže je li… | 2 |
| SP17 | Razlikovanje identiteta osobe, pripadnosti ustanovi, studijskog programa, kolegija, aktivnih… | 1 PR: sp17-razlikovanje-identiteta-osobe-pripadnosti | S04, S09 | Opus | medium | SP16 | Student s više studija vidi točne kontekste, pravi razlog nedostupnosti ustanove, granice asistentskih… | 2 |
| SP19 | Dvostruka verifikacija | 1 PR: sp19-dvostruka-verifikacija | S04, S09 | Opus | medium | SP18 | Prijava administratora bez druge provjere pada, s njom prolazi na stagingu, oporavak drugog faktora ide kroz… | 2 |
| SP20 | Dodatna potvrda nastavnika za izvoz evidencije, promjenu ocjene nakon objave i brisanje,… | 1 PR: sp20-dodatna-potvrda-nastavnika-za | S07, S09 | Sonnet | medium | SP15 | Test svake radnje bez potvrde pada, s potvrdom prolazi i ostavlja trag u dnevniku | 2 |
| SP22 | Životni ciklus računa i uloga, SIG-102 do SIG-106 | 1 PR: sp22-zivotni-ciklus-racuna-i | S04, S09 | Opus | high | SP15,SP17 | Svaki prijelaz testiran, odlazak ukida pristup isti dan, zamjena vidljiva studentu u dnevniku, nema prikaza… | 2 |
| SP23 | Registar obrade podataka iz poglavlja 25.1 i evidencija aktivnosti obrade, SIG-51 | 1 PR: sp23-registar-obrade-podataka-iz | S09, S08 | Opus | high | — | Registar bez praznih redaka, karta tokova podataka uz njega, svaka kategorija ima vlasnika | 2 |
| SP24 | Razdvajanje podataka iz poglavlja 25.2 | 1 PR: sp24-razdvajanje-podataka-iz-poglavlja | S09, S05 | Opus | medium | SP23 | Test ovlasti po kategoriji, privatna bilješka vidljiva samo vlasniku, mentor i drugi student je ne vide | 2 |
| SP25 | Evidentiranje procesa pošteno, poglavlje 25.3 i SIG-30 | 1 PR: sp25-evidentiranje-procesa-posteno-poglavlje | S09, S12 | Opus | high | SP21,SP23 | Isti prikaz bez skrivenih polja provjeren na mobitelu, obavijest uspoređena s ponašanjem sustava | 2 |
| SP28 | Rokovi čuvanja isti u ugovoru, obavijesti i postavkama, SIG-18 | 1 PR: sp28-rokovi-cuvanja-isti-u | S09, S05 | Opus | medium | SP26 | Postavka sustava briše testni zapis po roku, rokovi jednaki na sva tri mjesta, zadržavanje zbog postupka… | 2 |
| SP29 | Test brisanja, SIG-19 | 1 PR: sp29-test-brisanja-sig-19 | S05, S09 | Opus | high | SP28 | Zapis testa bez sadržaja obrisanog rada, obrisano se ne vraća kroz pretragu ni izvoz | 2 |
| SP30 | Test izvoza, SIG-20 i SIG-78 | 1 PR: sp30-test-izvoza-sig-20 | S05, S09 | Opus | high | SP28,SP11 | Tri razine izvoza testirane, tuđi redak ne postoji, DOCX i PDF bez skrivene povijesti | 2 |
| SP35 | Tajne i pristup produkciji, SIG-05, SIG-61, SIG-62, SIG-89 | 1 PR: sp35-tajne-i-pristup-produkciji | S09, S04 | Opus | medium | SP34 | Popis s datumima rotacije, zapis pregleda pristupa, osoba koja deploya ne odobrava vlastitu kritičnu promjenu | 2 |
| SP36 | Napadna površina sadržaja, SIG-41, SIG-42, SIG-43, SIG-98, SIG-118 | 1 PR: sp36-napadna-povrsina-sadrzaja-sig | S04, S08 | Opus | high | SP13 | Test zlonamjernog privitka, uvoza i poveznice pada kako treba, EXIF s položajem ne prolazi | 2 |
| SP37 | API sigurnost na razini polja, ograničenje zlouporabe i zaglavlja, SIG-44, SIG-45, SIG-47,… | 1 PR: sp37-api-sigurnost-na-razini | S04, S09 | Opus | high | SP14,SP15 | Testovi polja i ograničenja u CI, zaglavlja provjerena na stagingu, obavijest e-poštom bez teksta rada i… | 2 |
| SP38 | Lanac opskrbe i ranjivosti, SIG-49, SIG-64, SIG-85, SIG-96, SIG-97 | 1 PR: sp38-lanac-opskrbe-i-ranjivosti | S08, S09 | Opus | medium | SP34 | Izvještaj skeniranja uz izdanje, iznimke od roka zapisane s vlasnikom, security.txt važeći | 2 |
| SP39 | Backup i povrat do kraja, SIG-21, SIG-22, SIG-69 | 1 PR: sp39-backup-i-povrat-do | S05, S09 | Opus | xhigh | SP09 | Postavke kopija zapisane, prvi izvoz napravljen, povrat izmjeren, ciljevi povratka tek tada u ugovor | 2 |
| SP40 | Incident plan i kontinuitet, SIG-23, SIG-59, SIG-70, SIG-84 | 1 PR: sp40-incident-plan-i-kontinuitet | S09, Daniel | jak + Daniel | high | U06 | Vježba na papiru provedena i zapisana, C23 zamjenik imenovan u prvom valu i proban prije drugog vala | 2 |
| SP41 | Nadzor dostupnosti bez sadržaja i promjene u osjetljivim rokovima, SIG-65, SIG-66 | 1 PR: sp41-nadzor-dostupnosti-bez-sadrzaja | S05, S10 | Opus | medium | SP12 | Upozorenje stiže bez sadržaja, povratak verzije proban na stagingu, migracije unatrag kompatibilne | 2 |
| SP49 | Javne stranice i paket za nabavu, SIG-03, SIG-56, SIG-140 | 1 PR: sp49-javne-stranice-i-paket | S09, S06 | Opus | medium | SP33 | Stranice rade na mobitelu bez tvrdnje GDPR usklađenosti, odgovor bez dokaza glasi za provjeru | 2 |

## Val 3: u trećem valu (47 zadataka)

| ID | Naziv | Jedan PR/dokument | Vlasnik | Model | Effort | Ovisnosti | Dokaz | Val |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| N11 | Potvrda FINA-e o neblokiranom računu, ne starija od 7 dana, uz zahtjev | 1 dok: pravno/n11-potvrda-fina-e-o.md | Daniel | — (Daniel) | low | N10 | Potvrda u paketu, datum unutar 7 dana. Uvjet: U tjednu predaje zahtjeva | 3 |
| N12 | Predaja zahtjeva online na mjere.hzz.hr kroz e-Građane, poslovni plan, troškovnik, dokazi | 1 dok: pravno/n12-predaja-zahtjeva-online-na.md | Daniel predaje, Hana priprema paket, S08… | jak + Daniel | high | N01,N05,N06,N08,N09,N10,N11 | Potvrda predaje s datumom spremljena, datum je granica za osnivanje. Uvjet: U 7 dana od objave poziva ako je paket spreman | 3 |
| N13 | Odluka osnivati prije ocjene ili čekati pozitivnu ocjenu, pisano, s razlogom | 1 dok: pravno/n13-odluka-osnivati-prije-ocjene.md | Daniel | — (Daniel) | medium | N12 | Odluka zapisana u pravno, Hana ne kreće osnivanje bez nje. Uvjet: Dan predaje zahtjeva | 3 |
| N14 | Ugovor s HZZ-om, bjanko zadužnica, rješenje o upisu, isplata na poslovni račun | 1 dok: pravno/n14-ugovor-s-hzz-om.md | Daniel potpisuje, računovođa provjerava | — (Daniel) | medium | N12,N13,T04 | Potpisan ugovor, isplata vidljiva na računu društva, obveze upisane u registar rokova. Uvjet: Rok iz poziva 2027., za provjeru | 3 |
| N15 | Trošenje varijabilnog dijela u prvih 12 mjeseci, samo transakcijski s poslovnog računa,… | 1 dok: pravno/n15-trosenje-varijabilnog-dijela-u.md | Daniel, računovođa, Hana vodi evidenciju | srednji (Hana) + Daniel | medium | N14,N08 | Računi i izvodi za svaku stavku troškovnika, fotografije naljepnica. Uvjet: 12 mjeseci od ugovora | 3 |
| N16 | Obveze 24 mjeseca | 1 dok: pravno/n16-obveze-24-mjeseca.md | Daniel, Hana mjesečno prati, računovođa… | srednji (Hana) + Daniel | medium | N14 | Mjesečni izvještaj prometa i udjela IKT prihoda, upozorenje 6 mjeseci prije kraja ako promet kasni. Uvjet: Svaki mjesec do kraja obveze | 3 |
| T02 | Provjera HZZ statusa neposredno prije osnivanja | 1 dok: pravno/t02-provjera-hzz-statusa-neposredno.md | Hana provjerava zapis, Daniel potvrđuje | srednji (Hana) + Daniel | low | N12 | Datum predaje zahtjeva raniji od datuma osnivanja, zapisano. Uvjet: Dan prije osnivanja | 3 |
| T03 | Osnivanje kroz START ili e-Notara, pristojba (iznos je u privatnoj mapi cijene) kroz START, kapital najmanje četvrtina… | 1 dok: pravno/t03-osnivanje-kroz-start-ili.md | Daniel | — (Daniel) | high | T01,T02,N13 | Izjava o osnivanju, potvrda uplate kapitala, prijava za upis obrazac Po. Uvjet: Nakon N13 odluke i pozitivne ocjene ako se čeka | 3 |
| T04 | Upis u sudski registar i OIB društva | 1 dok: pravno/t04-upis-u-sudski-registar.md | Daniel, Hana prati | srednji (Hana) + Daniel | medium | T03 | Rješenje o upisu spremljeno, OIB zapisan u evidenciju. Uvjet: Odmah nakon predaje | 3 |
| T05 | DZS obavijest o razvrstavanju, bankovni račun, Porezna uprava obrazac RPO | 1 dok: pravno/t05-dzs-obavijest-o-razvrstavanju.md | Daniel i računovođa | — (Daniel) | medium | T04 | Račun društva otvoren, RPO predan, obavijest DZS-a spremljena. Uvjet: U 7 dana od upisa | 3 |
| T06 | Ugovor o najmu sjedišta i adresa za poštu, domene i kontakt tvrtke | 1 dok: pravno/t06-ugovor-o-najmu-sjedista.md | Daniel | — (Daniel) | medium | T01 | Potpisan najam, adresa ista u registru, na računu i u ugovorima. Uvjet: Prije prvog ugovora s fakultetom | 3 |
| T07 | Prijenos prava i računa na društvo | 1 dok: pravno/t07-prijenos-prava-i-racuna.md | Hana popisuje, Daniel odobrava svaki… | jak + Daniel | high | T04 | Popis računa s vlasnikom društvom, Danielovi osobni računi odvojeni, tajne nisu u repozitorijima. Uvjet: U 30 dana od upisa | 3 |
| T08 | Interni akti | 1 dok: pravno/t08-interni-akti.md | Daniel, S09 | jak + Daniel | medium | T04 | Kratak pisani akt, pristupi po ulogama, dnevnik pristupa radi. Uvjet: Prije prvog zaposlenog i prvog većeg troška | 3 |
| T09 | Osiguranje odgovornosti i imovine, ponude i odluka | 1 dok: pravno/t09-osiguranje-odgovornosti-i-imovine.md | Hana priprema, Daniel odlučuje | srednji (Hana) + Daniel | medium | T04 | Polica ili pisana odluka da se čeka, s razlogom. Uvjet: Prije prvog ugovora s fakultetom | 3 |
| T10 | Registar obveza tvrtke | 1 dok: pravno/t10-registar-obveza-tvrtke.md | Hana vodi, računovođa potvrđuje porezne… | srednji (Hana) | medium | T04 | Registar s datumima i vlasnikom svake obveze, podsjetnik prije roka. Uvjet: Od osnivanja, pregled mjesečno | 3 |
| R02 | eRačun od 1.1.2027. | 1 dok: cijene/r02-eracun-od-1-1.md | Daniel i računovođa, Hana testira tok | srednji (Hana) + Daniel | medium | T04,R01 | Probni eRačun izdan i fiskaliziran, PDF e-poštom se ne koristi za tvrtke i javna tijela. Uvjet: Prije prvog računa fakultetu | 3 |
| R04 | Tok od ponude do naplate | 1 dok: cijene/r04-tok-od-ponude-do.md | Hana vodi, Daniel odobrava slanje i potpis | srednji (Hana) + Daniel | medium | R02,R03,U03 | Svaki račun povezan s ugovorom u evidenciji, neplaćeni računi vidljivi. Uvjet: Prije prvog ugovora | 3 |
| R05 | PDV i prodaja izvan Hrvatske | 1 dok: cijene/r05-pdv-i-prodaja-izvan.md | Računovođa, Daniel odlučuje | — (Daniel) | medium | R01 | Pisani odgovor računovođe u pravno, cijene s PDV-om i bez njega jasne. Uvjet: Prije prve prodaje izvan Hrvatske | 3 |
| R06 | Plaća i doprinosi Daniela u vlastitom društvu, puno radno vrijeme po HZZ obvezi | 1 dok: cijene/r06-placa-i-doprinosi-daniela.md | Računovođa računa, Daniel odlučuje iznos | — (Daniel) | medium | T04,R01 | Obračun i isplata na vrijeme, trošak u mjesečnom pregledu novca. Uvjet: Od osnivanja, svaki mjesec | 3 |
| R07 | Mjesečni pregled novca | 1 dok: cijene/r07-mjesecni-pregled-novca.md | Hana priprema, računovođa potvrđuje, Daniel… | srednji (Hana) + Daniel | medium | R01 | Jedna stranica brojki s izvorom, bez procjene bez izvora. Uvjet: Do 10. u mjesecu za prošli mjesec | 3 |
| R09 | Odvojeni novac potpore u evidenciji | 1 dok: cijene/r09-odvojeni-novac-potpore-u.md | Hana i računovođa | srednji (Hana) | medium | N14 | Evidencija po stavci troškovnika, ostatak vidljiv. Uvjet: Od isplate, pregled mjesečno | 3 |
| P01 | Cijena za jesen 2027. potvrđena svakom pilot fakultetu pisano prije pilota, s opsegom… | 1 dok: cijene/p01-cijena-za-jesen-2027.md | Daniel odobrava tekst, Hana priprema | srednji (Hana) + Daniel | medium | N01,R03,P02 | Ugovor ili pismo s cijenom, opsegom, trajanjem i obvezom povratne informacije. Uvjet: Prije potpisa pilot ugovora | 3 |
| P03 | Mjerenje aktivnih studenata i troška po aktivnom u pilotu, usporedba s modelom 65 posto… | 1 dok: cijene/p03-mjerenje-aktivnih-studenata-i.md | S05 podaci, Hana izvještaj, S08 provjera | Opus | medium | P01 | Izvještaj s izmjerenim aktivnima, troškom podrške i cloud troškom po fakultetu. Uvjet: Kraj ljetnog semestra | 3 |
| P06 | Lekta prihod | 1 dok: cijene/p06-lekta-prihod.md | Daniel odlučuje cijene, računovođa porez,… | jak + Daniel | medium | T04,R05 | Testna uplata prošla, uvjeti i povrat zapisani, popravak označen prije slanja na poslužitelj. Uvjet: Nakon osnivanja, prije uključivanja naplate | 3 |
| I02 | Inovacijski vaučer (iznos je u privatnoj mapi cijene), rok 30.4.2027. u 11 | 1 dok: cijene/i02-inovacijski-vaucer*.md | Hana priprema, Daniel odobrava slanje | srednji (Hana) + Daniel | medium | T04 | Uvjeti provjereni na stranici Ministarstva gospodarstva, udio sufinanciranja i pružatelji zapisani. Vanjski rok: Odluka do 31.3.2027. | 3 |
| I06 | Investitor do (iznos je u privatnoj mapi cijene) pre-seed tek nakon pilot dokaza ili pisma namjere, Fil Rouge i AYMO… | 1 dok: cijene/i06-investitor-do*.md | Daniel, Hana priprema materijal, S08… | jak + Daniel | medium | T04,P03 | Pitch s istinitim stanjem, AAI i ISVU kao planirani, uporaba sredstava 45, 20, 20 i 15 posto iz nacrta…. Uvjet: Nakon osnivanja i prvog dokaza potražnje | 3 |
| I07 | Uvjeti investitora provjereni prije potpisa | 1 dok: cijene/i07-uvjeti-investitora-provjereni-prije.md | Daniel i odvjetnik | — (Daniel) | medium | I06 | Pisano mišljenje odvjetnika, Danielova odluka po uvjetu. Uvjet: Prije bilo kakvog potpisa | 3 |
| U03 | Ugovor s fakultetom i DPA predložak | 1 dok: pravno/u03-ugovor-s-fakultetom-i.md | Odvjetnik piše, Daniel odobrava, S09… | jak + Daniel | high | U01,U02 | Predložak spreman za potpis, dokumentacija za fakultet priložena. Uvjet: Prije prvog pilot ugovora u ožujku | 3 |
| Z01 | Prvo zapošljavanje operativni zamjenik i podrška kad bude 10 pilot fakulteta ili prvi plaćeni… | 1 dok: sastanci/z01-prvo-zaposljavanje-operativni-zamjenik.md | Daniel odlučuje, Hana priprema opis posla i… | srednji (Hana) + Daniel | medium | P02 | Trošak plaće pokriven potpisanim prihodom, opis posla i ovlasti zapisani. Uvjet: Na pragu, ne prije | 3 |
| Z02 | Drugo zapošljavanje tehnička podrška i integracije kod jesenskog početka ili 30 fakulteta | 1 dok: sastanci/z02-drugo-zaposljavanje-tehnicka-podrska.md | Daniel | — (Daniel) | medium | Z01 | Opterećenje podrške izmjereno u pilotu, broj fakulteta po čovjeku zapisan. Uvjet: Rujan 2027. ili na pragu | 3 |
| Z03 | Treće zapošljavanje prodajna podrška tek s prihodom koji je nosi | 1 dok: sastanci/z03-trece-zaposljavanje-prodajna-podrska.md | Daniel | — (Daniel) | medium | Z02 | Prodajni tok i prihod po fakultetu izmjereni. Uvjet: Nakon jesenskih ugovora | 3 |
| SP26 | DPIA kreće u siječnju, ne u travnju, SIG-15, SIG-131, SIG-132 | 1 PR: sp26-dpia-krece-u-sijecnju | S09, Daniel | jak + Daniel | xhigh | SP23,SP33,U01 | DPIA pilot fakulteta potpisana ili zapisano zašto čeka, sažetak za studente jednostavnim jezikom, SIG-133 | 3 |
| SP27 | Pravna osnova i obavijest studentima, SIG-16 i SIG-109 | 1 PR: sp27-pravna-osnova-i-obavijest | S09, Daniel | jak + Daniel | medium | SP26 | Obavijest objavljena, osnova u ugovoru, sustav bilježi viđenu verziju | 3 |
| SP31 | Prava studenata i nastavnika u praksi, SIG-32 i SIG-108 | 1 PR: sp31-prava-studenata-i-nastavnika | S09, S07 | Opus | medium | SP27,SP29,SP30 | Vježba s testnim zahtjevom riješena u roku, tuđi podaci redaktirani, evidencija rokova vođena | 3 |
| SP32 | Granice analitike i pošten postupak, SIG-75, SIG-76, SIG-112, SIG-113 | 1 PR: sp32-granice-analitike-i-posten | S09, S12 | Opus | medium | SP25 | Granica zapisana u ugovor i DPIA, pošteni testni radovi bez znaka, postupak žalbe opisan | 3 |
| SP42 | Nepromjenjiv sigurnosni dnevnik, SIG-90 | 1 PR: sp42-nepromjenjiv-sigurnosni-dnevnik-sig | S09, S05 | Opus | medium | SP21 | Test brisanja zapisa pada, zapisi tjednog pregleda postoje s imenom preglednika | 3 |
| SP44 | DPA i ugovor s fakultetom, SIG-14, SIG-80, SIG-137, SIG-139 | 1 PR: sp44-dpa-i-ugovor-s | S09, Daniel | jak + Daniel | high | SP26,U03 | Verzija provjerena od odvjetnika, potpisana ili spremna za potpis nakon d.o.o. | 3 |
| SP45 | AAI@EduHr produkcija i veza računa prema fakultetu, SIG-24, ili pisano odobrenje fakulteta za… | 1 PR: sp45-aai-eduhr-produkcija-i | S04, S09 | Opus | high | SP16,SP17 | Student se prijavljuje pravim AAI računom na pilot fakultetu ili pisano odobrenje postoji, bez tvrdnje da je…. Uvjet: Prije pravih podataka | 3 |
| SP46 | Pen test na zamrznutom kandidatu, SIG-25, SIG-134, SIG-135, SIG-136 | 1 PR: sp46-pen-test-na-zamrznutom | S09, S08 | Opus | xhigh | SP43,SP13,SP39 | Izvještaj i ponovni test, kritični i visoki nalazi popravljeni, fakultet dobiva potvrdu i sažetak, cijeli…. Uvjet: Prije pravih podataka | 3 |
| SP47 | AI razine 0 do 3 provedene, SIG-28, SIG-73, SIG-74, SIG-100, SIG-121, SIG-122, SIG-126, SIG-128 | 1 PR: sp47-ai-razine-0-do | S07, S09 | Sonnet | xhigh | SP26 | Svaka razina testirana, tekst ne ide van bez ugovora, oznaka i evidencija prijedloga rade. Uvjet: Prije pravih podataka | 3 |
| SP48 | Klasifikacija po EU aktu o UI-ju, SIG-27 i SIG-126, procjena NIS2 i zakona o kibernetičkoj… | 1 PR: sp48-klasifikacija-po-eu-aktu | S09, Daniel | jak + Daniel | medium | U04 | Pisano mišljenje odvjetnika uz ponudu, procjene zapisane s datumom i vlasnikom | 3 |
| SP50 | Izlazak fakulteta i arhiva, SIG-33, SIG-63, SIG-83, SIG-105 | 1 PR: sp50-izlazak-fakulteta-i-arhiva | S05, S09 | Opus | medium | SP29,SP30 | Vježba izvoza i brisanja na testnom fakultetu, arhiva čitljiva bez Ductura računa | 3 |
| SP51 | Ključ po fakultetu dokazan testom rotacije i brisanja, SIG-34, ili pošteno prijavljen… | 1 PR: sp51-kljuc-po-fakultetu-dokazan | S04, S09 | Opus | medium | SP39 | Test čitanja stare verzije nakon rotacije, brisanje ključa briše čitljivost. Uvjet: Nakon pilota | 3 |
| SP52 | Provjera sličnosti u produkciji unutar ustanove, SIG-35, SIG-79, SIG-123, SIG-125, SIG-129 | 1 PR: sp52-provjera-slicnosti-u-produkciji | S09, S12 | Opus | high | SP44,SP26 | Indeks nastaje tek nakon ugovora, brisanje uključuje vektore do kraja, izvještaj pokazuje najkraći nužan…. Uvjet: Nakon pilota | 3 |
| SP53 | Zaštita od automatizacije u produkciji tek nakon mjerenja na pravim sesijama uz privolu i… | 1 PR: sp53-zastita-od-automatizacije-u | S09, S12 | Opus | medium | SP52 | Lažno pozitivni na poštenim načinima unosa mjereni i niski prije puštanja. Uvjet: Nakon pilota | 3 |
| SP54 | ISO 27001 ISMS u laganom obliku, pa certifikacija ili SOC 2 kad prihod nosi, SIG-38. Godišnji… | 1 PR: sp54-iso-27001-isms-u | S09, S01 | Opus | medium | SP46 | Politike s vlasnikom i pregledom, evidencija incidenata, izvještaji po godini. Uvjet: Nakon pilota | 3 |
| SP55 | Rast izvan Hrvatske po ćelijama, SIG-88 | 1 PR: sp55-rast-izvan-hrvatske-po | S09, S01 | Opus | high | SP44 | Procjena po državi zapisana prije ulaska, zasebna DPIA prije gradnje desktopa. Uvjet: Nakon pilota | 3 |

## Dokazi za editor, sinkronizaciju i predaju

### M5-11 · A09 izolacija ustanova i uloga

Dana 30. prosinca 2026. u lokalnom Chromiumu provjerena su čitanja između dviju sintetičkih ustanova u oba smjera. Svaka je imala studenta, nastavnika koji je ujedno mentor i administratora s drugim faktorom. Izravne poveznice na strani zadatak i mentorski rad nisu otvorile sadržaj. Adresa s tuđom oznakom ustanove vratila je korisnika u vlastiti prostor.

Strani kolegij, zadatak, mentorstvo i ključni datumi vratili su 404. Pregled predaja vratio je 200 s praznim popisom, dok je ovlašteni nastavnik vidio jednog studenta. Upiti kao `ductus_app` za svih šest računa vratili su nula stranih redaka za četiri provjerene vrste zapisa. Unutar iste ustanove drugi student nije mogao otvoriti tuđi zadatak, a drugi nastavnik nije mogao čitati tuđe mentorstvo.

Administrator ustanove A pokušao je potvrditi i ukinuti ulogu nastavnika ustanove B. Potvrda je vratila 404, a ukidanje 200 uz `revoked: false`. Obrnuti smjer tih dviju radnji nije provjeren. Nakon ukidanja ovlasti drugom nastavniku ustanove A u aktivnoj je sjednici nestala uloga, a poveznica na kolegije prikazala je čekanje potvrde. Ponovna potvrda vratila je ulogu. Provjera mentorstva obuhvaća navedena čitanja. Prijenos nositeljstva ostaje zasebna provjera M5-16.

| Repozitorij | SHA grane `main` pri lokalnoj provjeri 30. prosinca 2026. |
|---|---|
| WEB | `c26ffb73ae00b8cda6274024e931ec64d491ef7d` |
| SRV | `60a1ffa3e059c5faf52cde360ada7426ece4b6a2` |
| Preloader | `b59d046f6fb40b3e28ee4034d1033b22c0d82dc2` |

### M5-10 · A08 predaja odabrane verzije rada

Dana 30. prosinca 2026. student je u lokalnom Chromiumu izričito odabrao potvrđenu reviziju 1 dok je noviji tekst čekao sinkronizaciju. Nakon predaje rad je bio zaključan, a noviji je tekst ostao u IndexedDB-u. Otisak dokumenta podudarao se s potpisanom potvrdom, nastavničkim dohvatom i zapisom u bazi. Provjera potpisa Ed25519 prošla je.

Nastavnički prikaz i oba DOCX izvoza sadržavali su oba odlomka revizije 1 bez lokalnog dodatka. Izvozi sa zadanom i izričito odabranom verzijom bili su bajtno jednaki. PDF ruta bez pretvarača vratila je 503. Uz lokalni LibreOffice vratila je 200 i isti sadržaj. Gotenberg i PDF/A ostaju neprovjereni.

Ponavljanje iste predaje vratilo je 200 i istu potvrdu. Zahtjev za drugu reviziju odbijen je s 409 `already_requested`. Prije i poslije ponavljanja te nakon restarta SRV-a baza je sadržavala jedan zahtjev, jednu predaju i jednu potvrdu za taj zadatak.

| Repozitorij | Provjereni SHA grane `main` |
|---|---|
| WEB | `c26ffb73ae00b8cda6274024e931ec64d491ef7d` |
| SRV | `60a1ffa3e059c5faf52cde360ada7426ece4b6a2` |
| Preloader | `b59d046f6fb40b3e28ee4034d1033b22c0d82dc2` |

### M5-12 · A10 odjava i lokalna privatnost

Dana 30. prosinca 2026. student je u lokalnom Chromiumu otvorio dva rada u dvije kartice. Slanje je bilo zaustavljeno kako bi obje izmjene ostale samo na uređaju. Nakon odjave iz prve kartice obje su izgubile pristup (401), a druga je ostala bez uređivača i nakon osvježavanja. Oznaka za nastavak rada nestala je. Drugi student u istom pregledniku nije vidio radove na popisu ni preko izravnih poveznica.

U IndexedDB-u ostalo je deset šifriranih zapisa, među njima dvije snimke i dvije stavke za slanje. Pregled spremnika dnevnika, localStoragea i sessionStoragea nije pronašao tekstualne oznake radova. Vlasnik je nakon nove prijave mogao uređivati oba rada i prije slanja. Nakon dva odgovora 200 u bazi su bile dvije različite potvrde za reviziju 1 sa statusom `signed`. Svježi preglednik prikazao je svaku oznaku točno jednom u odgovarajućem radu.

Provjera obuhvaća sintetičke račune, lokalni OIDC i novi dnevnik. Indeksi i šifrirani sadržaj ostaju na uređaju. Postojeći dnevnik verzije 7 može sadržavati čitljiv tekst dok ga vlasnik ne otvori novim klijentom. Stvarna prijava AAI@EduHr i prihvat u ustanovi ostaju neprovjereni.

| Repozitorij | Provjereni SHA grane `main` |
|---|---|
| [WEB](https://github.com/ductura/Institution_front_web_chrome/actions/runs/52783292751) | `556930bf0c64ee7cee6980e9e102bedc328be48f` |
| [SRV](https://github.com/ductura/Institution_server/actions/runs/52780007506) | `21752723c45ab754974af313e895d0e9ff309d12` |
| Preloader | `b59d046f6fb40b3e28ee4034d1033b22c0d82dc2` |

Lokalna izgradnja WEB-a s `f8961d5b` razlikuje se u izvorima samo po dvjema testnim datotekama. [Sistemski CI za #3859](https://github.com/ductura/Institution_front_web_chrome/actions/runs/52780387911) koristio je verzije SRV-a i Preloadera iz tablice. Na grani WEB main [sistemski posao](https://github.com/ductura/Institution_front_web_chrome/actions/runs/52783292751/job/163378773608) koristio je Preloader s grane `migracija/nextjs` na `0a8fd6768916f46ec16c34a1a6e2845f73468512`. U oba je prošla provjera odjave u dvije kartice.

### M5-13 · OS-1 i M5-07 · A05 na lokalnom stogu

Dana 30. prosinca 2026. provjereni su oporavak nakon odbijanja i sinkronizacija studentskog rada u Chromiumu uz lokalni simulator prijave. Provjera ovlasti M5-06 evidentira se zasebno u [#360](https://github.com/ductura/.github/pull/360).

**M5-13.** Test je promijenio samo odlaznu kopiju dokumenta. Nakon stvarnog odgovora SRV-a 422 novi unos ostao je u uređivaču i IndexedDB-u na širinama 390 i 1320 CSS piksela. Sučelje je označilo grešku i objasnilo mogućnosti nastavka. Nakon odabira „Zadrži moj tekst” SRV je prihvatio izmjenu, a tekst je ostao nakon osvježavanja. Za revizije 1 i 2 provjerene su potpisane potvrde i oznake da dio koraka pisanja nije zaprimljen. Zasebno preuzimanje teksta i fizički mobitel nisu provjereni.

**M5-07.** Prije prosljeđivanja svakog zahtjeva test je pročitao lokalni unos u IndexedDB-u. Ponovljena prva transakcija vratila je `duplicate` za istu reviziju 5. Dok se čekala potvrda novije izmjene, zakašnjeli odgovor za reviziju 5 ostavio je prikaz „Sinkroniziram”. Tek nakon odgovora za reviziju 6 prikazano je „Spremljeno na poslužitelju”. Novi kontekst bez prethodnog dnevnika prikazao je obje izmjene po jednom, ispravnim redom. Oba identifikatora transakcija odgovarala su po jednoj potpisanoj potvrdi u bazi.

| Repozitorij | Provjereni SHA grane `main` |
|---|---|
| WEB | `c26ffb73ae00b8cda6274024e931ec64d491ef7d` |
| SRV | `60a1ffa3e059c5faf52cde360ada7426ece4b6a2` |
| Preloader | `b59d046f6fb40b3e28ee4034d1033b22c0d82dc2` |

### M5-14 · Novi tekstni radovi V5 i očuvanje V4

Dana 30. prosinca 2026. provjeren je kandidat [WEB #3862](https://github.com/ductura/Institution_front_web_chrome/pull/3862) na osnovi `620c0ce02f6de1ddab92163f2e543450b732e9dd`. Dok se PR ne spoji i provjera ne ponovi na spojenom kodu, M5-14 ostaje otvoren.

Pri lokalnoj izgradnji WEB-a posljednja promjena bila je ažuriranje SHA-a SRV-a u sistemskim testovima. SRV [#2192](https://github.com/ductura/Institution_server/pull/2192) promijenio je samo test prijave. Izvršni kod obiju aplikacija ostao je jednak.

U lokalnom Chromiumu student je kliknuo „Započni rad”. Zahtjev `evidence/open` s `start: true` i `maxWorkSchemaVersion: 5` stvorio je V5 u reviziji 0. Dohvat pravila vratio je isti ID rada. Spremanje je potvrdilo reviziju 1 u formatu `ductus-edit-steps-v5`. Nakon ponovnog učitavanja dodani se tekst pojavio jednom.

Ponovno otvaranje triju V4 radova uz podršku za V5 zadržalo je njihove verzije i otiske. Jedan je ostao u reviziji 0, a dva u reviziji 1. U lokalnoj bazi otisci dvaju potonjih radova, četiriju revizija, dviju potvrda spremanja, predaje i njezine potvrde ostali su jednaki. Studentski dohvat vratio je istu potvrđenu predaju.

Za „Nastavi pisati u Ducturi” iz Lekte test sučelja provjerava redoslijed otvaranja, dohvata pravila i uvoza. Gubitak odgovora pri otvaranju zaustavlja uvoz. Ova provjera koristi simulirane odgovore.

| Repozitorij | Provjereni SHA |
|---|---|
| [WEB #3862](https://github.com/ductura/Institution_front_web_chrome/actions/runs/52803675448) | `1fc6e9627b3bf5e1b0e5c69cab5bcc3c7170ea45` |
| SRV main | `4d4f87a62c8e0ed2fbdc41bb33d92a544897fb0c` |
| Preloader main | `eeb56e6d8d2eb68875cb0a6df42172c8bad2ccbc` |

### M5-15 · FAK-14-SRV · Povezivanje računa i OIB

Dana 30. prosinca 2026. [SRV #2192](https://github.com/ductura/Institution_server/pull/2192) dodao je samo testove. Na `main` reviziji `4d4f87a62c8e0ed2fbdc41bb33d92a544897fb0c` prošli su [ci-ok i tri skupine PostgreSQL/pgTAP](https://github.com/ductura/Institution_server/actions/runs/52803225239).

U provjeri sa simuliranim pružateljem OIDC-a među traženim opsezima nije bilo OIB-a. Četiri testa sa zamjenom za `openSession` provjerila su odbacivanje neželjenih atributa OIB-a zasebno u ID tokenu i UserInfo. Bez `hrEduPersonUniqueID` prijava je odbijena prije otvaranja sesije.

Zasebna lokalna provjera na PostgreSQL-u prošla je izvan CI-ja. Sintetička oznaka nije pronađena u parametrima SQL-a, računu ni sesiji. Pri istom izdavatelju promjena samo `sub` ili samo `hrEduPersonUniqueID` vratila je `ZD403`. Račun i sesija ostali su nepromijenjeni.

Stvarni AAI@EduHr, OIB unutar dopuštenih polja i vanjski dnevnici ostaju neprovjereni.

### M5-08 · A06 nakon ponovnog pokretanja SRV-a

Dana 30. prosinca 2026. lokalni test VS-1 zaustavio je SRV signalom SIGTERM, provjerio nedostupnost i pokrenuo isti program. PID se promijenio s 55639 na 57625. Student se ponovno prijavio preko Preloadera u novom kontekstu Chromiuma bez lokalnog dnevnika. Identifikator dokumenta, revizija 1, tekst i neovisno izračunani SHA-256 primljenih bajtova ostali su jednaki. Lokalni test zatvorio je uvodni vodič i koristio dulja čekanja. Sve izvorne provjere ostale su uključene.

Na istoj trojci [Sistem 52678452855](https://github.com/ductura/Institution_front_web_chrome/actions/runs/52678452855) potvrđuje zaseban prolaz s promjenom PID-a s 5402 na 7565 i četiri jednake vrijednosti za reviziju 19. U [artefaktu sistem-1](https://github.com/ductura/Institution_front_web_chrome/actions/runs/52678452855/artifacts/18211286391) prošlo je svih 13 tvrdnji VS-1 i pet scenarija. Izvorni `vs-run.json` ima SHA-256 `51e9c021f90f75b8d2ded2ff61d685ccc26a02f86d3bb613324be2768b22e461`. Zapis u WEB-u iz #3850 prethodi izmjeni SRV-a #2189 i ostaje neizmijenjen.

| Repozitorij | Provjereni SHA grane `main` |
|---|---|
| WEB | `c26ffb73ae00b8cda6274024e931ec64d491ef7d` |
| SRV | `60a1ffa3e059c5faf52cde360ada7426ece4b6a2` |
| Preloader | `b59d046f6fb40b3e28ee4034d1033b22c0d82dc2` |

### M5-09 · A07 nakon gubitka odgovora

Dana 30. prosinca 2026. lokalni Chromium prekinuo je vezu nakon što je SRV obradio izmjenu. Tekst je ostao u uređivaču i IndexedDB-u. Student je vidio „Spremljeno na uređaju. Čekamo potvrdu poslužitelja.” Ponovljeni zahtjevi imali su isti identifikator transakcije i isti SHA-256 tijela zahtjeva.

- Uz neposredni potpis prvi je zahtjev vratio 200 `committed`, a ponovljeni 200 `duplicate` za reviziju 1.
- Uz odgođeni potpis SRV je za reviziju 3 vratio 202 `pending_signature`. Radnik je pokrenut nakon provjere nepotpisanog zapisa. U prvom prolazu potpisao je isti zapis. Ponovljeni zahtjev potom je vratio 200 `duplicate` s potpisanom potvrdom.

U oba prolaza baza je sadržavala po jednu konačnu potvrdu za svaku izmjenu. Nastavak pisanja dao je zasebne revizije 2 i 4. Novi kontekst bez prethodnog dnevnika prikazao je oba unosa po jednom i ispravnim redom. Prošao je i 71 test uređivača. Provjera završne predaje pripada M5-10.

| Repozitorij | Provjereni SHA grane `main` |
|---|---|
| WEB | `c26ffb73ae00b8cda6274024e931ec64d491ef7d` |
| SRV | `60a1ffa3e059c5faf52cde360ada7426ece4b6a2` |
| Preloader | `b59d046f6fb40b3e28ee4034d1033b22c0d82dc2` |

## Provjera ulaska u ustanovu na lokalnom stogu

### M5-04 · A02 nakon spajanja [Aplication_front #40](https://github.com/ductura/Aplication_front/pull/40)

Dana 30. prosinca 2026. na spojenom frontu prošli su [CI s E2E testovima](https://github.com/ductura/Aplication_front/actions/runs/52684609835/job/163046627915), [ci-ok](https://github.com/ductura/Aplication_front/actions/runs/52684609835/job/163047224766) i [CodeQL](https://github.com/ductura/Aplication_front/actions/runs/52684608339). Prethodni A01 evidentira se zasebno u [#358](https://github.com/ductura/.github/pull/358).

Na svježoj lokalnoj bazi operater je kroz Chromium, simulator prijave, TOTP, virtualni WebAuthn ključ i BFF otvorio sintetičku ustanovu. SRV je vratio 201. Testni posrednik bio je konfiguriran za odgodu odgovora od 12,5 s. Od klika do 502 prošlo je 6247 ms, a platformni poslužitelj zatvorio je vezu nakon 10013 ms. Ponovno slanje istog obrasca vratilo je 409. Odabirom „Pokušaj ponovno” status je bio 200 uz isti zahtjev i isti ID ustanove na SRV-u.

Prije oporavka prikazan je jedan pokušaj, nakon osvježavanja dva i stanje „aktivna”. Provjerena je jedna ustanova s 13 računa. Operatorski API odbio je pristup bez WebAuthna. Ponovljeno imenovanje prvog administratora ostavilo je jednu važeću ulogu. Revizijski trag sadrži jedno otvaranje i jedno imenovanje.

### M5-05 · A03 na istoj ustanovi

Simulator je potvrdio issuer, povratak kroz isti edge i zasebne sesije administratora i studenta. Prije prijave ruta `/api/v1/me` vratila je 401, a nakon prijave 200 s odgovarajućom ustanovom. Studentska pripadnost potvrđena je prije upisa. Uloga studenta pojavila se tek nakon pripreme članstva u testnom kolegiju.

Prijava je dostupna. Ustanova nema konfiguriranu domenu evidencije, objektno spremište ni ključ potpisa. Pokušaj otvaranja rada za pripremljeni zadatak vratio je 503 bez stvaranja dokumenta. Ustanova nije operativno spremna za radove. Stvarni AAI@EduHr nije odobren ni dovršen.

| Zajedničke verzije za A02 i A03 | SHA grane `main` |
|---|---|
| Aplication_front | `efd259b694391a8ee7c5675e49d25a756a6ca2c4` |
| Aplication_server | `23915304856bbbfcd66e3dba51a707a6637efa05` |
| Institution_front_web_chrome | `c26ffb73ae00b8cda6274024e931ec64d491ef7d` |
| Institution_server | `60a1ffa3e059c5faf52cde360ada7426ece4b6a2` |
| Preloader | `b59d046f6fb40b3e28ee4034d1033b22c0d82dc2` |

Pri promjeni verzija ili konfiguracije ponoviti provjere.

### M5-06 · A04 za tri uloge na lokalnom stogu

Povijesna provjera vrijedi za niže navedene revizije. Nakon promjene povezanih komponenti potrebno je obnoviti pogođene dokaze prije njihova korištenja za prihvat.

Dana 30. prosinca 2026. Chromium je uz lokalni simulator prijave otvorio „Moje zadatke” studentu, „Moje kolegije” nastavniku i „Pregled ustanove” administratoru ustanove. Prethodna provjera A03 evidentira se zasebno u [#359](https://github.com/ductura/.github/pull/359).

Svaka uloga pokušala je otvoriti po dvije tuđe rute uz upit i fragment. Svih šest pokušaja vratilo je korisnika na njegov početni ekran. Navigacija nije nudila te poveznice. Dopuštene duboke poveznice sačuvale su prefiks, upit i fragment. Sve tri uloge dobile su prikaz „Nemate ovlasti za ovaj prikaz” za operatorska mjerila i HTTP 403 na `/api/v1/ops/pilot-metrics`.

Za svaku ulogu preglednik je zadržao dohvat radi provjere učitavanja te simulirao prazan rezultat i pogrešku 503. Nakon odabira „Pokušaj ponovno” lokalni SRV vratio je 200. Nastavniku su vraćena četiri kolegija, a administratoru se prikazao broj dvaju potvrđenih nastavnika. Dokaz obuhvaća navedene rute i početne ekrane. Izolacija između ustanova provjerava se zasebno u M5-11.

| Repozitorij | Provjereni SHA grane `main` |
|---|---|
| WEB | `c26ffb73ae00b8cda6274024e931ec64d491ef7d` |
| SRV | `60a1ffa3e059c5faf52cde360ada7426ece4b6a2` |
| Preloader | `b59d046f6fb40b3e28ee4034d1033b22c0d82dc2` |

## Evidencija provjera

### M5-03 · A01 nakon spajanja SRV [#2189](https://github.com/ductura/Institution_server/pull/2189)

Ulaz kroz Preloader provjeren je 30. prosinca 2026. na lokalnom stogu s PostgreSQL-om i simulatorom prijave. Na spojenom SRV-u prošao je [ci-ok](https://github.com/ductura/Institution_server/actions/runs/52677761225/job/163025984598). Evidencija M5-02 predložena je zasebno u [#356](https://github.com/ductura/.github/pull/356).

| Repozitorij | SHA grane `main` |
|---|---|
| Institution_front_web_chrome | `c26ffb73ae00b8cda6274024e931ec64d491ef7d` |
| Institution_server | `60a1ffa3e059c5faf52cde360ada7426ece4b6a2` |
| Preloader | `b59d046f6fb40b3e28ee4034d1033b22c0d82dc2` |
| Institution_web_mobile | `797789714f85c7469dbdaa6b6f40b4cea5a40626` |
| Desktop_windows | `c772447078f0261295212916855b236c4c91dffb` |
| Desktop_macos | `cd1a0be5db1bf7a33eaa0cb5e59b8eb198576767` |

- Zadana konfiguracija prošla je 11/11 provjera. Web radi, nedostupan mobilni cilj vraća korisnika na web, a prazan manifest ne nudi preuzimanja.
- Uz lokalno uključeno odredište u Preloaderu i neizmijenjeni SRV prošlo je 8/8 provjera. Chromium je za telefon (390 px) i iPad s desktop identitetom i dodirom (1024 px) nakon prijave dobio HTTP 303 izravno na `/app/mobile` i prikaz „Moji zadaci”. Provjeren je i ručni odabir weba.
- Uz privremeni lokalni manifest prošlo je 8/8 provjera. Tri preuzimanja kroz preglednik odgovaraju dvama artefaktima. Test je odbio izmijenjene bajtove i provjerio da nema gumba za Windows ARM64. Paketi nisu instalirani ni objavljeni.

| Paket iz GitHub Actions | SHA-256 preuzetih bajtova |
|---|---|
| [Ductura-macOS.dmg](https://github.com/ductura/Desktop_macos/actions/runs/51664633888/artifacts/17801285299) | `17d0d9f6c73ee21fb5ab3db162cea32576c3b563947dd5dc1405a1848459bb96` |
| [Ductura-Setup-x64.exe](https://github.com/ductura/Desktop_windows/actions/runs/51662622864/artifacts/17800340241) | `59b1231cecd915304b6f7bcb9b75be11e5a439e287dcb039d2177c4ff094688c` |

A01 vrijedi za navedene verzije i konfiguracije. Mobilni cilj i popunjeni manifest ostaju lokalne testne postavke. Pri promjeni verzije ili konfiguracije ponoviti provjeru.

### M5-01 · V1 potvrđen na provjerenim verzijama

S01 je 30. prosinca 2026. u 02:41 UTC provjerio zaštitu grane `main` i rezultat obvezne provjere `ci-ok` za oba repozitorija. GitHub zahtijeva tu provjeru od svih sudionika. Oba posla aplikacije GitHub Actions (ID 15368) završila su uspješno na navedenim commitovima.

| Repozitorij | SHA grane `main` | Dokaz |
|---|---|---|
| WEB | `3c5ec0752e49f57f4a96f9c96446f6956a83fa68` | [ci-ok prošao](https://github.com/ductura/Institution_front_web_chrome/actions/runs/52527456104/job/162520800555) |
| SRV | `1c02728b67098419d984e565ce808345ad6c4b1f` | [ci-ok prošao](https://github.com/ductura/Institution_server/actions/runs/52517982773/job/162483954571) |

Nakon promjene bilo koje glave ili pravila zaštite ponovno provjeriti V1. M5-02 traži zaseban dokaz V2 na aktualnoj trojci WEB, SRV i Preloader.

### M5-02 · V2 nakon spajanja dokaznog PR-a

[PR #3850](https://github.com/ductura/Institution_front_web_chrome/pull/3850) spojen je 30. prosinca 2026. u WEB `main`. [Sistem 52665053801](https://github.com/ductura/Institution_front_web_chrome/actions/runs/52665053801) prošao je sva tri dijela na sljedećim verzijama.

| Komponenta | Testirani SHA |
|---|---|
| WEB | `3c5ec0752e49f57f4a96f9c96446f6956a83fa68` |
| SRV | `1c02728b67098419d984e565ce808345ad6c4b1f` |
| Preloader | `b59d046f6fb40b3e28ee4034d1033b22c0d82dc2` |

[Datoteka vs-run.json](https://github.com/ductura/Institution_front_web_chrome/blob/c26ffb73ae00b8cda6274024e931ec64d491ef7d/e2e/vs-run/vs-run.json) bajt po bajt odgovara [artefaktu sistem-1](https://github.com/ductura/Institution_front_web_chrome/actions/runs/52665053801/artifacts/18205782874). SHA-256 datoteke je `ecb822746122286b6d31b2c24b87e6a9623b8333dfc9a30366b8fe6be6627694`.

Zapis sadrži `ok: true`, svih 13 tvrdnji VS-1 i svih pet uspješnih scenarija. Poslužitelj se ponovno pokrenuo (PID 6122 → 8818). U novom kontekstu preglednika bez lokalnog dnevnika podudaraju se ID dokumenta, revizija, tekst i hash prije i poslije ponovnog pokretanja.

[Usporedba WEB-a](https://github.com/ductura/Institution_front_web_chrome/compare/3c5ec0752e49f57f4a96f9c96446f6956a83fa68...c26ffb73ae00b8cda6274024e931ec64d491ef7d) potvrđuje da je commit `c26ffb73ae00b8cda6274024e931ec64d491ef7d` promijenio samo `e2e/vs-run/vs-run.json`. Takav dokazni commit čuva valjanost V2. Promjena koda bilo koje od tri komponente traži novi dokaz.

[CI nakon spajanja](https://github.com/ductura/Institution_front_web_chrome/actions/runs/52670302670) u sva tri dijela posla Sistem koristi Preloader s grane `migracija/nextjs` (`0a8fd6768916f46ec16c34a1a6e2845f73468512`). [Zapis iz tog pokretanja](https://github.com/ductura/Institution_front_web_chrome/actions/runs/52670302670/artifacts/18207574718) potvrđuje zasebnu kombinaciju. Za Preloader `main` vrijedi izvorni dokaz iz pokretanja 52665053801.

Nakon spajanja ponovno je potvrđen V1. Na zaštićenim granama `main` obvezni `ci-ok` prošao je za [WEB c26ffb73](https://github.com/ductura/Institution_front_web_chrome/actions/runs/52670302670/job/163010159179) i [SRV 1c02728b](https://github.com/ductura/Institution_server/actions/runs/52517982773/job/162483954571).
