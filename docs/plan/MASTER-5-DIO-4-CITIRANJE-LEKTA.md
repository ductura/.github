# Master 5, dio 4: citiranje i Lekta

Prilog Master planu 5.0, jedinom glavnom planu. Ne širi opseg i nije zaseban plan. Razrađuje poglavlje 14 Master plana 5.0 (F4, istraživanje i akademski izvori) i poglavlje 22 (AI, Lekta i akademska pomoć), u izvršnom redu poslova 21 (stabilizacija Lekte) i 23 (profesionalno citiranje). Dio 1 je 40 nužnih stavki do 15.1.2027., dio 2 je editor, dio 3 je reprodukcija. Ovaj dio ne ponavlja njihove poslove, nego ih povezuje: citat koji ostaje iz dijela 1, Lekta u editoru iz dijela 2 (E13) i izvor u povijesti rada iz dijela 3 ovdje dobivaju punu razradu.

Temelj: DUCTURA-MASTER-PLAN-5.0.md poglavlja 14, 22, 30, 32 i 33, MASTER-5-IZVRSNI-PLAN.md, MASTER-5-DIO-1-40-STAVKI.md, MASTER-5-DIO-2-EDITOR.md, dijelovi-kako-funkcionira/02-ocjenjivanje-ai-lekta.md, plagijat-citati-bibliografija-nalaz.md, zahtjev-lekta-strana-imena-dijakritike.md, lekta-test-matrica-fpzg-2026-12-24.md, lekta-konkurencija-europa.md, lekta-algoritam-sve-drzave-2026-12-25.md.

Gotovo tek kad radi na stagingu i Daniel vidi na mobitelu. Jedan zadatak, jedan PR, zelen CI, neovisan pregled za ovlasti, privatnost, evidenciju i ugovore. Spojeno nije prihvaćeno. Rok u tablici završava dokazom na stagingu, ne spajanjem PR-a. Svi rokovi su 2027. ako nije drukčije zapisano.

Sesije prema poglavlju 33 Master plana: S01 orkestracija i izdavanje, S02 vizualni editor i mobilno, S03 jezgra editora, S04 server, API i identiteti, S05 podaci, revizije i oporavak, S06 dizajnerski sustav i UX, S07 tokovi, izvori, mentorstvo i rubrike, S08 arhitektura i neovisan pregled, S09 privatnost i sigurnost, S10 sistemski testovi i referentni dokumenti, S11 vizualni QA i pristupačnost, S12 Replay i vjerodostojnost. Jedan vlasnik kritičnog modula, najviše dva PR-a po integracijskom valu, server i ugovor prije ovisnog klijenta.

Kontrolne točke: 15.1. tehnička spremnost, 22.2. proba na fakultetu, ljetni semestar 2027. prvi formalni pilot.

## Načela koja vrijede za cijeli dio

1. Biblioteka izvora se ne razvija ispočetka. Nadograđuje se postojeći sustav, kako piše u poglavlju 14 Master plana.
2. Provjera izvora nije presuda. Razlikuje se: pronađen bibliografski zapis, potpuni podaci, dostupan sadržaj, pronađen odlomak, nepotvrđen navod, nedovoljno podataka, obavijest o povlačenju. Postojanje zapisa nije potvrda tvrdnje, a nemogućnost potvrde nije dokaz da izvor ne postoji.
3. Nema AI postotka, nema postotka krivnje, nema ocjene vjerojatnosti. Nalaz o citatu je pomoć za razgovor i doradu, isti za studenta i nastavnika.
4. Privatne bilješke i anotacije uz izvor vidi samo student. Mentor vidi citate, bibliografiju i evidenciju nastanka, ne i privatne bilješke.
5. AI razine kolegija vrijede i ovdje: razina 0 bez pomoći, razina 1 pravopis i jezik kroz Lektu, razina 2 prijedlozi bez pisanja teksta, razina 3 AI pisanje samo uz deklaraciju vidljivu nastavniku. Student ne može prijeći granicu kolegija promjenom postavke u sučelju.
6. Lekta: besplatna analiza radi lokalno u studentovu pregledniku. Plaćeni popravak radi na poslužitelju i mora biti označen prije slanja, student prihvaća ili odbija svaki popravak. Tekst ne odlazi na poslužitelj bez studentova znanja.
7. Naplata Lekte ostaje isključena u beti dok nema pravne osobe nakon HZZ postupka, Stripea, PDV i OSS rješenja i pravog testa plaćanja. Cijene od 3,99 do 39,99 EUR su nepotvrđen prijedlog, ne cijena za ponudu.
8. Fakultetski profil se ne nasljeđuje tiho od druge ustanove. Svako pravilo profila nosi izvor i datum provjere, neutralna zadana pravila kad profil ne postoji.
9. Strana imena: Lekta vraća dijakritike poznatim stranim imenima uz čuvanje velikih slova i padeža koji je pisac upotrijebio, prema Danielovu odobrenju od 14.12.2026.

## Stanje na početku, pošteno

- Citiranje u aplikaciji postoji, ali je u provjeri 23.12.2026. zabilježeno da sinkronizacija citata staje i izvor nestaje. To je posao dijela 1 i preduvjet ovog dijela. Bez citata koji ostaje nakon osvježavanja nema profesionalnog citiranja.
- Otvorene implementacije za izvore prvo se pregledavaju, ne pišu se nove: web #3794, #3786, #3783, #3788 i #3752, prema poglavlju 14.6 Master plana. #3752 (privatna provjera autora i izdavača) dio je integracijskog PR-a #3777, čiji CI i jednakost sadržaja na dan 29.12.2026. nisu potvrđeni.
- Prototip provjere citata i bibliografije postoji izvan produkcije: 12 ispravnih oglednih radova bez lažnih nalaza, 34 od 34 namjerne greške uhvaćene, 265 od 265 testova prototipa. Ogledni radovi nisu pravi studentski radovi, pa je to gornja procjena, ne obećanje. Fusnote i nadpisani brojevi u prototipu nisu pokriveni.
- Lekta je živa na lekta.hr i integrirana u Dukturu. Svježi testovi 24.12.2026. iz čistog klona: 12.729 prošlo, 35 palo, 21 preskočeno od 12.785, nakon čega je PR #538 spojen s popravcima koda, ne testova. FPZG matrica ostaje 46 redaka, 21 prolaz, 25 djelomično, 0 pad, sve provjereno nije dosegnuto jer dva profila nemaju ogledne radove.
- Lekta paketi: 496 datoteka i 138 prefiksa, ispravak ranijeg broja 493 za 135. Verified oblik profila nije zlatni test.
- Slovenija: crawler je 25.12.2026. došao do 79 verified-oblik, 19 djelomično i 3 nepoznato od 101 ustanove. To je priprema za širenje, izvan opsega ovog dijela. Lekta se širi tek nakon prvog plaćenog pilota Ducture, redoslijed iz lekta-konkurencija-europa.md ostaje.
- Verzije Lekte, lekta-sinkron i serversko izdavanje nisu potvrđeni na dan Master plana. Ranije neuspješni workflowi traže ponovnu provjeru, ne automatski zaključak da funkcija ne radi.

## Kalendar

- Do 15.1. samo nužno iz dijela 1: citat ostaje nakon osvježavanja, izvor ne nestaje, Lekta ne ruši editor kad je nedostupna, verzije Lekte potvrđene. Ništa novo se ne gradi na nestabilnom toku.
- 16.1. do 22.1. priprema: pregled otvorenih PR-ova za izvore, model izvora i citata, ugovori servera, referentni radovi za citiranje, stabilizacija Lekte u pozadini.
- 23.1. do 29.1. glavni val prema kalendaru Master plana: akademski izvori, bibliografija, Lekta u editoru. Poslovi C01 do C24 u ovom tjednu završavaju dokazom, ne početkom.
- 30.1. do 12.2. dovršavanje: fakultetski profili, provjera izvora do kraja, dosljednost izvoza, mobilni tok citiranja, pristupačnost.
- 13.2. do 22.2. generalna proba na referentnim radovima, Danielova provjera na telefonu, zamrzavanje za probu na fakultetu. Nakon 22.2. samo popravci i mjerena poboljšanja iz probe.

## Poslovi

### A. Biblioteka izvora

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| C01 | Pregled otvorenih implementacija #3794, #3786, #3783, #3788, #3752 i integracije #3777, odluka što se uzima, što se zatvara | S07, S08 | 19.1. | Zapis po PR-u: sadržaj, CI, preklapanja, odluka i razlog, bez zatvaranja grana prije dokazanog očuvanja promjena | Dvostruki rad ili izgubljena promjena iz integracije |
| C02 | Model izvora i citata: osobna biblioteka, izvori rada i poglavlja, isti izvor u više radova, ugovor servera prije klijenta | S04, S07 | 21.1. | Ugovor zapisan i testiran, izvor u dva rada bez duplikata, stari radovi nepromijenjeni | Model koji kasnije ruši bibliografiju i Replay |
| C03 | Ručni unos izvora s provjerom obveznih polja i nepotpunim podacima označenim, ne blokiranim | S07, S06 | 23.1. | Student unosi knjigu, članak i mrežni izvor na mobitelu, nepotpun zapis označen, rad se sprema | Obvezna polja tjeraju studenta da izmišlja podatke |
| C04 | Uvoz po DOI-ju i ISBN-u s pregledom prije uvoza i izvještajem po zapisu | S07, S04 | 24.1. | DOI i ISBN daju točan zapis, pregled prije spremanja, neuspjeh daje razlog i ručni nastavak | Pogrešan zapis uvezen tiho, tuđi metapodaci kao istina |
| C05 | Uvoz BibTeX i RIS s pregledom, izvještajem po zapisu i upravljanjem duplikatima | S07, S10 | 25.1. | Datoteka s dobrim, lošim i duplim zapisima: dobri uvezeni, loši prijavljeni, dupli ponuđeni na spajanje | Uvoz prepiše postojeće izvore ili stvori duplikate |
| C06 | Kontrolirano spajanje duplikata: student bira, citati se premještaju, povijest ostaje | S07, S05 | 26.1. | Dva zapisa istog izvora spojena, svi citati i dalje rade, spajanje vidljivo u povijesti | Spajanje izgubi citate ili bilješke |
| C07 | Pretraživanje, filtriranje i grupiranje biblioteke, izvoz bibliografskih podataka | S07, S02 | 27.1. | Biblioteka od 200 izvora pretraživa na mobitelu bez zastoja, izvoz čitljiv i potpun | Sporost na velikoj biblioteci, izvoz bez polja |
| C08 | Privatne bilješke i anotacije uz izvor, samo studentu, test ovlasti | S07, S09 | 27.1. | Bilješku vidi samo vlasnik, mentor i drugi student je ne vide u sučelju ni u API-ju | Curenje privatnih bilješki, P0 za povjerenje |

### B. Profesionalno citiranje u editoru

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| C09 | Umetanje citata iz editora i brzo umetanje preko @, mobilno i računalo | S03, S07 | 23.1. | Citat umetnut u tri koraka ili manje na 390 širini, izvor ostaje nakon osvježavanja i ponovnog otvaranja | Citiranje sporije od ručnog pisanja, student odustaje |
| C10 | Izravni citat i parafraza, raspon stranica i vrste lokatora (stranica, poglavlje, članak propisa) | S07, S03 | 24.1. | Svaka vrsta točno prikazana u tekstu i bibliografiji, lokator se mijenja bez brisanja citata | Lokator izgubljen pri promjeni stila |
| C11 | Više izvora u jednom navodu, navod bez autora, sekundarni izvor, više radova istog autora s godinom i slovom | S07, S10 | 25.1. | Referentni rad sa svim slučajevima prolazi, sekundarni izvor označen kao informacija, ne kao greška | Dvosmislen citat istog autora i godine bez slova |
| C12 | Citiranje u fusnoti i u tablici, uređivanje postojeće reference na mjestu | S03, S07 | 26.1. | Fusnota i tablica nose citat, uređivanje mijenja sva mjesta uporabe istog izvora | Citat u fusnoti nevidljiv provjeri i bibliografiji |
| C13 | Automatska bibliografija: samo citirani izvori, redoslijed po stilu, obnova bez ručnog rada | S07, S03 | 27.1. | Dodavanje i uklanjanje citata mijenja bibliografiju točno, necitiran izvor nije u popisu | Bibliografija različita od citata u tekstu |
| C14 | Promjena citatnog stila cijelog rada i dosljednost dokumenta i izvoza | S07, S02 | 28.1. | Isti rad u dva stila, tekst, bibliografija, DOCX i PDF međusobno jednaki, razlike zapisane | Stil promijenjen u editoru, star u izvozu |
| C15 | Izvor kao povezana jedinica: podaci, bilješke, radovi, mjesta uporabe, stranice, svrha, rezultati provjere, povijest, povratak u dokument | S07, S06 | 28.1. | Otvaranje izvora pokazuje svih devet stavki iz poglavlja 14.3, povratak vodi na točno mjesto citata | Izvor kao mrtav zapis bez veze s tekstom |
| C16 | Argument, dokaz i stranica izvora povezani, mjesta bez potrebne reference označena kao savjet | S07, S12 | 29.1. | Tvrdnja povezana s dokazom i stranicom, mjesto bez reference označeno, student može odbiti savjet s razlogom | Savjet postane blokada ili presuda |

### C. Provjera izvora i citata prije predaje

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| C17 | Provjera nesklada citata i bibliografije iz prototipa u aplikaciju: citat bez stavke, stavka bez citata, godina i autor koji se ne podudaraju | S07, S10 | 27.1. | Ogledni radovi prototipa prolaze u aplikaciji, ispravan rad bez lažnih nalaza, nalaz isti studentu i nastavniku | Lažna uzbuna na pravom radu uništi povjerenje |
| C18 | Provjera postojanja izvora po katalogu: DOI, naslov, autor, godina, oblik DOI-ja, dvostruka i nepotpuna stavka, godina u budućnosti | S07, S04 | 28.1. | Izmišljen izvor označen kao nepronađen u katalogu, pravi hrvatski i pravni izvor ne dobiva lažan nalaz, poruka ne tvrdi da izvor ne postoji | Knjiga ili domaći izvor proglašen izmišljenim jer ga nema u Crossrefu |
| C19 | Razine provjere iz poglavlja 14.4 u sučelju, uključujući obavijesti o povlačenju izvora kad su dostupne | S07, S06 | 29.1. | Svaka razina ima svoju poruku, zapis nije prikazan kao potvrda tvrdnje, povučen izvor označen | Student i nastavnik čitaju provjeru kao presudu |
| C20 | Dug navod i blok-citat bez izvora, previše doslovnog citiranja po pragu fakulteta, prag kao postavka kolegija | S07, S08 | 29.1. | Prag postavlja nastavnik, pravni i književni rad s višim pragom prolazi, nalaz je poziv na provjeru | Jedan prag za sve discipline kažnjava legitimno citiranje |
| C21 | Kalibracija pragova i stila na pravim radovima istog kolegija u tihom pilotu, mjerenje lažnih nalaza | S10, S07 | 12.2. | Mjerenje zapisano s uzorkom i pragovima, lažni nalazi izbrojeni, prag promijenjen samo na temelju mjerenja | Pragovi iz prototipa proglašeni dokazanima bez pravih radova |

### D. Fakultetski profili i katalozi

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| C22 | Fakultetski citatni profil: stil, predložak, disciplina, neutralna zadana pravila, bez nasljeđivanja druge ustanove | S07, S04 | 30.1. | Dva sintetička profila daju različit točan stil, rad bez profila dobiva neutralna pravila, profil nosi izvor i datum provjere | Tuđi profil tiho primijenjen na rad |
| C23 | Jedan pravi fakultetski profil za probu 22.2., odabran prema fakultetu koji pristane, pravila iz službenog izvora | S07, Daniel | 12.2. | Profil provjeren prema službenim uputama fakulteta, ogledni rad prolazi zlatni test, razlike zapisane | Profil bez izvora prodan kao fakultetski |
| C24 | Odobreni vanjski katalozi i pretraživanje Hrčka prema uvjetima, povezivanje dostupnog PDF-a s konkretnom stranicom | S04, S09 | 5.2. | Pretraga radi samo uz odobreni katalog i uvjete, PDF otvara točnu stranicu citata, bez skidanja radova u masi | Kršenje uvjeta kataloga ili autorskih prava |
| C25 | Istraživački alati: matrica literature, evidencija strategije pretraživanja, prijedlozi postojećih izvora iz istog poglavlja | S07, S06 | 9.2. | Matrica i strategija spremljene uz rad, prijedlog dolazi samo iz studentove biblioteke | Alat postane gotov pregled literature umjesto studentova rada |

### E. Stabilizacija Lekte

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| C26 | Potvrditi posljednje uspješno izdanje Lekte, lekta-sinkron i serversko izdavanje, uskladiti verzije | S01, S03 | 15.1. | Zapis verzija na stagingu i u produkciji Lekte, sinkron provjeren, razlike uklonjene ili zapisane kao blokada | Editor i Lekta na različitim verzijama, popravci se gube |
| C27 | Ponovna provjera ranije neuspješnih workflowa Lekte, uzrok po workflowu | S10, S03 | 20.1. | Svaki workflow zelen ili s utvrđenim uzrokom, bez zaključka o funkciji bez provjere | Crven CI tumačen kao pokvarena funkcija ili obrnuto |
| C28 | Hrvatski jezik i dijakritika do kraja: pravopis, gramatika, strana imena s dijakriticima uz čuvanje velikih slova i padeža | S03, S10 | 27.1. | Testni skup stranih imena točan, uključujući padeže, bez lažnih popravaka hrvatskih riječi | Lekta kvari ispravan tekst, student gubi povjerenje |
| C29 | FPZG matrica i profili: dva profila bez oglednih radova dobivaju ogledne radove ili ostaju djelomični s razlogom | S10, S07 | 5.2. | Matrica ponovljena, brojke zapisane, verified oblik ne prikazan kao zlatni test | Brojke profila prodane kao provjerene bez oglednog rada |
| C30 | Editor radi bez dostupne Lekte: pisanje, spremanje i predaja ne ovise o Lekti | S03, S05 | 15.1. | Lekta isključena na stagingu, cijeli tok pisanja i predaje prolazi, student vidi jasnu poruku | Pad Lekte zaustavi predaju rada, P0 |

### F. Lekta u editoru

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| C31 | Lekta u editoru po AI razini kolegija: razina 0 bez Lekte, razina 1 pravopis i jezik, više razine prema pravilu kolegija | S03, S07 | 29.1. | Svaka razina testirana na stagingu, razina 0 ne nudi popravke, pravilo provodi server, ne samo sučelje | Lekta dostupna na kolegiju koji je zabranjuje |
| C32 | Prihvaćanje i odbijanje prijedloga jedan po jedan, pregled svake izmjene prije primjene, osobni popis pogrešaka iz #3774 pregledan u C01 | S03, S06 | 29.1. | Student prihvaća i odbija prijedloge, tekst se mijenja samo prihvaćanjem, odbijen prijedlog se ne vraća tiho | Popravak primijenjen bez studentove odluke |
| C33 | Oznaka prije slanja: besplatna analiza lokalno, plaćeni popravak na poslužitelju označen prije slanja, naplata isključena u beti | S03, S09 | 30.1. | Student vidi što odlazi na poslužitelj prije slanja, bez slanja analiza radi lokalno, naplata se ne može uključiti bez Danielove odluke | Tekst poslan bez znanja, pravni i GDPR rizik |
| C34 | Lekta popravci u evidenciji nastanka: prihvaćen popravak vidljiv u povijesti kao i tekst, isto studentu i nastavniku | S12, S03 | 5.2. | Povijest odlomka pokazuje Lekta popravak, vrijeme i prihvaćanje, bez AI postotka | Nastavnik ne vidi da je jezik popravljao alat koji je kolegij dopustio |
| C35 | Jezična objašnjenja i akademska terminologija bez generiranja nedopuštenog sadržaja | S07, S08 | 9.2. | Objašnjenje uz prijedlog, bez gotovih rečenica na razinama 0 do 2, test po razini prolazi | Objašnjenje postane pisanje rada |

### G. Dosljednost, mobilno i proba

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| C36 | Mobilni tok citiranja i Lekte na 390 širini, pristupačnost tipkovnicom i čitačem, natrag na vrh | S02, S11 | 9.2. | Cijeli tok na mobitelu bez vodoravnog pomicanja, velike mete, automatska provjera bez kritičnih nalaza, Daniel provjerio na telefonu | Student citira u drugom alatu jer je mobilno neupotrebljivo |
| C37 | Referentni radovi za citiranje: seminarski, završni i diplomski s izvorima, fusnotama, tablicama i bibliografijom, u CI | S10, S07 | 12.2. | Sva tri rada prolaze citiranje, provjeru, stil i izvoz, pad blokira spajanje | Regresija citiranja prođe neopaženo |
| C38 | Generalna proba dijela: student dodaje izvore, citira, mijenja stil, koristi Lektu po razini, predaje, nastavnik vidi isto | S10, S01 | 17.2. | Proba na stagingu na mobitelu i računalu zapisana s verzijama, P0 popis prazan ili s vlasnikom i rokom | Proba na fakultetu otkrije osnovnu grešku |

## Prihvat dijela 4

Dio je prihvaćen kad student na mobitelu i računalu, bez izlaska u drugi alat, doda izvor ručno, po DOI-ju i iz BibTeX datoteke, citira izravno i parafrazom s lokatorom, citira u fusnoti i tablici, promijeni citatni stil, vidi automatsku bibliografiju jednaku u dokumentu i izvozu, dobije provjeru citata bez lažnog nalaza na ispravnom radu, koristi Lektu točno na razini kolegija uz oznaku prije slanja i predaje točnu verziju, a nastavnik vidi iste citate, bibliografiju, Lekta popravke i evidenciju, bez privatnih bilješki. Test cijelog toka u CI, pad blokira spajanje. Danielova provjera na telefonu prije 22.2.

## Najveći rizici

1. Citat nestaje ili se sinkronizacija zaustavi, preduvjet iz dijela 1, C09 i C13.
2. Lažan nalaz provjere na pravom hrvatskom, pravnom ili knjiškom izvoru, C18 i C21.
3. Lekta šalje tekst na poslužitelj bez studentova znanja, C33.
4. Lekta dostupna iznad AI razine kolegija, C31.
5. Pad Lekte zaustavi pisanje ili predaju, C30.
6. Bibliografija različita od citata ili od izvoza, C13 i C14.
7. Privatne bilješke vidljive mentoru ili drugom studentu, C08.
8. Fakultetski profil bez službenog izvora ili tiho naslijeđen od druge ustanove, C22 i C23.
9. Verzije Lekte i editora razilaze se, popravci se gube, C26.
10. Širenje Lekte na nove jezike prije prvog plaćenog pilota pojede kapacitet citiranja. Slovenija i ostali jezici ostaju izvan opsega do pilota.

## Danielove odluke

Koji fakultet i profil za probu 22.2., C23, ovisi koji pristane. Prag doslovnog citiranja kao zadana vrijednost i tko ga smije mijenjati, C20. Uključivanje naplate Lekte tek nakon pravne osobe, Stripea, PDV i OSS rješenja i testa plaćanja, C33. Odobreni vanjski katalozi i uvjeti Hrčka prije gradnje C24. Širenje Lekte izvan Hrvatske tek nakon prvog plaćenog pilota.

## Izvan opsega ovog dijela

Novi jezici Lekte i profili drugih država, plaćena naplata, AI razina 3 pružatelj i trošak (dio 2, E31), provjera podudarnosti i korpus (Ductura-plagijat-cisto i Veritas), istodobno pisanje, desktop aplikacije. Ništa od toga ne ulazi u probu 22.2. bez Danielove odluke.

## Izlaz 22.2.2027.

Jedan zapis: verzije weba, servera i Lekte, test cijelog toka, Danielova provjera na telefonu, C01 do C38 rezultat po poslu, mjerenje lažnih nalaza provjere citata, P0 popis, blokade s vlasnikom i rokom, odluka o probi na fakultetu. Bez jednog ukupnog postotka dovršenosti.
