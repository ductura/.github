# Master 5, dio 6: mobilno i pristupačnost

Prilog Master planu 5.0, jedinom glavnom planu. Razrađuje poglavlje 23, Mobilno iskustvo i pristupačnost, i povezane stavke iz poglavlja 12, 18, 19, 22, 26, 27, 28, 31, 32, 33, 35, 36, 37 i 39. Ne širi opseg i nije zaseban plan. Ako se ovaj prilog i Master plan 5.0 razlikuju, vrijedi Master plan 5.0 i Danielova dokumentirana odluka.

Temelji: DUCTURA-MASTER-PLAN-5.0.md od 29.12.2026., MASTER-5-IZVRSNI-PLAN.md, MASTER-5-DIO-1-40-STAVKI.md, MASTER-5-DIO-2-EDITOR.md, pregled-implementacije-2026-12-23.md, editor-pregled-student-2026-12-24.md, standard-ogledni-rad.md od 17.12.2026., sigurnost-gdpr-istrazivanje-2026-12-24.md stavke SIG-56 i SIG-75, logovi-proces-mock-poboljsanja-2026-12-24.md i fokus-prodajni-proizvod-2026-12-29.md.

Kontrolne točke: 15.1.2027. tehnička spremnost nužnog toka, 22.2.2027. proba na fakultetu, ljetni semestar 2027. prvi formalni pilot. Rok u tablici završava dokazom na stagingu i, gdje je navedeno, na stvarnom uređaju. Spojen PR nije prihvaćen posao. Jedan zadatak, jedan PR, zelen CI, najviše dva PR-a po integracijskom valu, jedan vlasnik kritičnog modula.

## 1. Odluka i granice opsega

1. Mobilno znači responzivni web koji cijeli akademski tok radi na telefonu. Izvorni mobilni klijent nije uvjet probe ni prvog pilota. Repozitorij Institution_web_mobile je arhiviran, a mobilni klijent je u fokusu od 29.12.2026. odgođen nakon prvog plaćenog pilota.
2. Desktop je odgođen poslije probe. To ne uklanja obvezu da web radi na Windows i macOS računalu u preglednicima koji se potvrde za probu.
3. Cilj pristupačnosti je WCAG 2.2 AA prema projektnoj specifikaciji iz poglavlja 23.3. Dok ručna provjera i provjera s pomoćnom tehnologijom ne prođu, ne tvrdi se da je Ductura usklađena s WCAG-om. Automatizirani axe nije dovoljan za završni prihvat.
4. SIG-56 uz WCAG navodi i EN 301 549 kao mjerilo te izjavu o pristupačnosti i kontakt za prigovor. Pravna obveza Ducture i obveza fakulteta kao javnog tijela provjeravaju se prije ugovora. Ugovor može obvezu prenijeti na dobavljača i kad izravna obveza nije jasna.
5. Ogledni rad je standard opcija, izgleda i ponašanja. Novi, započeti i predani rad ne smiju na mobitelu imati siromašniji editor, manje alata ili skrivenu predaju. Prikazi na različitim širinama ne moraju biti geometrijski identični, ali hijerarhija, identitet i dostupnost funkcija moraju biti dosljedni.
6. Prva stranica nosi samo bitno, detalji idu iza kartica na klik, pomicanja je malo, postoji povratak na vrh. To vrijedi za studentsku i nastavničku početnu stranicu, editor, komentare, rubriku i Replay.
7. Način unosa nije znak i nije presuda. Diktiranje, čitač zaslona, pomoćna tehnologija i mobilno pisanje ne smiju podizati sumnju, mijenjati ocjenu ni stvarati negativnu pretpostavku o studentu. Bez AI postotka. Student vidi isti zapis procesa kao nastavnik.
8. AAI@EduHr nije odobren ni gotov. Mobilna prijava do tada se dokazuje na odobrenom demo ili simuliranom toku i tako se i označava u dokazu. Ne obećava se produkcijska AAI prijava.
9. Samo sintetički podaci do odobrenja za prave podatke. Slike u dokazu i prezentaciji su doslovne snimke zaslona stvarne aplikacije, ne rekonstruirani prikazi. Mock procesa od 24.12.2026. je ogledni podatak, ne dokaz aplikacije.

## 2. Polazište, pošteno zapisano

Stanje u nastavku je iz pregleda od 23.12.2026. i dokumenata od 24. i 29.12.2026. Nije svježa staging provjera i ne smije se izdavati za današnji dokaz.

- Mobilno je u pregledu od 23.12.2026. imalo 4 stavke: mobilni klijent nije napravljen, responzivni web identičan na 390, 768 i 1440 djelomičan i neprovjeren, paketi za računala nepotpisani i nespojeni, ostali preglednici osim Chromea nisu napravljeni. Postotak iz tog pregleda je zastarjela snimka, ne mjera napretka ovog priloga.
- Pristupačnost je u istom pregledu imala 3 stavke: axe WCAG provjere u frontu djelomične, kontrast svih ekrana nije napravljen, tipkovnica, čitači zaslona i izjava o pristupačnosti djelomični i neprovjereni.
- Kontrast je poznati nedostatak faze 0: crne i nečitljive nastavničke kartice, blijedi tekst panela, ogledni rad loš na dijelu širina. Kontrast se popravlja prije pilota, ne poslije pritužbe.
- Dio 2, posao E06, traži mobilni editor i pristupačnost tipkovnicom i čitačem do 14.1.2027. i dovršetak PR-a web #3687. Fokus od 29.12.2026. #3687 vodi kao iPhone posao za kasnije u odnosu na blokere pravog toka. Ovaj prilog to spaja ovako: do 15.1. nužni tok na 390 bez kritične prepreke, do 22.2. cijeli tok na stvarnim uređajima, uključujući iPhone.
- R-24, mobilni pregled procesa, u Master planu je među dodatno zatvorenim stavkama registra. To nije staging prihvat. Mobilni Replay i dalje prolazi ručnu provjeru iz ovog priloga.
- Rizik RSK-16, nedovoljna mobilna provjera, vlasnik S11, prioritet P1. Rizik RSK-13, složeno sučelje, vlasnik S06, P1. Nedostupnost temeljnog akademskog toka je P0 prema poglavlju 8.1.

## 3. Što znači gotovo

### 3.1. Kritična prepreka

Kritična prepreka pristupačnosti ili mobilnog toka je svaki nalaz koji korisniku u nužnom toku onemogućuje dovršetak radnje ili ga vodi u pogrešnu radnju. Primjeri: gumb bez dostupnog imena, fokus koji nestane ili uđe u skriveni sadržaj, predaja skrivena iza virtualne tipkovnice, poruka pogreške samo bojom, stanje spremanja koje čitač zaslona ne objavi, vodoravno pomicanje koje skriva tekst ili naredbu, dodirna meta koju se ne može pouzdano pogoditi, kontrast ispod AA praga na tekstu nužnog toka, povlačenje bez alternative za obveznu radnju, Replay koji se ne može zaustaviti i čitati bez animacije.

Na kontrolnim točkama 15.1. i 22.2. broj kritičnih prepreka u opsegu te točke mora biti 0. Nalaz niže razine smije ostati samo s vlasnikom, rokom i zapisanim ograničenjem. Ne zatvara se preimenovanjem u prihvatljiv rizik bez Danielove odluke.

### 3.2. Dokazni paket svakog posla

Svaki posao iz tablice zatvara se istim dokaznim paketom, primjereno opsegu posla:

- točna kombinacija verzija, SHA weba i servera gdje tok ovisi o serveru, okruženje i datum provjere
- uloga, sintetička ustanova i sintetički dokument, po mogućnosti DOC oznaka iz poglavlja 27
- uređaj, operativni sustav, preglednik i verzija, širina prikaza, tema sučelja i tema papira
- pomoćna tehnologija i verzija kad se provjerava pristupačnost
- koraci scenarija i rezultat po koraku, ne samo ukupan prolaz
- doslovne snimke zaslona za vizualne tvrdnje, axe izvještaj za automatsku provjeru, zapis ručne provjere za tipkovnicu, fokus, čitač i dodir
- popis nalaza po težini, popravak i ponovna provjera na istoj ili novijoj zamrznutoj kombinaciji
- ograničenje koje ostaje, vlasnik i rok, ili izričita rečenica da ograničenja u opsegu posla nema

Povijesni prolaz na staroj kombinaciji ne vrijedi kao aktualni dokaz. Staging smoke koji samo čita nije dokaz pisanja, predaje ni pristupačnosti.

### 3.3. Pravilo cjelovitosti

Prema poglavlju 28 svaka vrsta sadržaja prolazi primjenjive korake životnog ciklusa. Za ovaj prilog obvezni su korak 11, mobilni prikaz, i korak 12, pristupačnost, uz umetanje, uređivanje, brisanje, undo, redo, lokalno spremanje, sinkronizaciju, ponovno otvaranje, oporavak, komentiranje, verzije, evidenciju, Replay, izvoz, predaju i nastavnički pregled gdje su primjenjivi. Neprimjenjiva kombinacija obrazlaže se u dokazu. Funkcija dostupna u alatnoj traci nije gotova ako na telefonu ili s čitačem ne radi.

## 4. Matrice provjere

### 4.1. Širine

Referentne širine iz poglavlja 12.7: 360, 390, 400, 768, 1050, 1100, 1250, 1280 i 1440 px.

- Svaki PR koji dira sučelje provjerava najmanje 390 i 1440, a editor, predaju, komentare, rubriku i Replay i na 768.
- Generalna proba provjerava svih devet širina na nužnom toku.
- Na 360 i 390 nema vodoravnog pomicanja stranice, teksta koji izlazi iz kartice, preklapanja naredbi ni sadržaja skrivenog iza donjeg docka ili virtualne tipkovnice.
- Povećanje prikaza na 200 posto, stavka IDE-P6, provjerava se na telefonu i računalu. Sadržaj se preslaguje, funkcija se ne gubi, fokus ostaje vidljiv.
- Uspravan i vodoravan položaj telefona i tableta provjeravaju se na editoru, predaji i Replayu. Okretanje uređaja ne gubi tekst, odabir, komentar u pisanju ni mjesto u Replayu.

### 4.2. Uređaji i preglednici

Stvarni uređaji iz poglavlja 23.2: Android telefon, iPhone, Android tablet gdje je dostupan, iPad, Windows računalo, macOS računalo.

Popis podržanih preglednika objavljuje se prema stvarnoj potvrdi. Prije zamrzavanja za probu Daniel i S11 potvrđuju točan popis preglednika i najniže verzije. Do tada se ni u prodajnom ni u korisničkom tekstu ne tvrdi podrška koja nije provjerena. Chrome je polazište iz pregleda od 23.12.2026., ostali preglednici nisu dokazani.

Za svaki uređaj iz matrice zapisuje se model ili razred uređaja, operativni sustav, preglednik, veličina zaslona i je li provjera bila na stvarnom uređaju ili emulatoru. Emulator ne zamjenjuje stvarni iPhone i Android telefon za prihvat mobilnog toka.

### 4.3. Pomoćna tehnologija i načini unosa

- Tipkovnica na računalu: cijeli nužni tok bez miša, vidljiv fokus, pravilan redoslijed, Esc zatvara, povratak fokusa nakon dijaloga, vodiča i kartice.
- Čitač zaslona na računalu i telefonu: najmanje jedna kombinacija za Windows, jedna za macOS ili iOS i jedna za Android, točne kombinacije potvrđuje S11 prema dostupnosti uređaja. Provjeravaju se naslovi, orijentiri, imena kontrola, stanja, pogreške i objave spremanja i predaje.
- Dodir: primarne naredbe imaju veliku metu za prst. Interni cilj projekta za primarne mobilne naredbe je najmanje 44 puta 44 CSS px, a svaka meta zadovoljava najmanje WCAG 2.2 AA zahtjev veličine ili razmaka, uz dokumentiranu iznimku gdje standard iznimku dopušta. Interni cilj potvrđuju S06 i Daniel prije zamrzavanja 13.1.2027.
- Diktiranje i unos bez tipkovnice: DOC-11, diktirani rad, prolazi pisanje, ispravak, citat, predaju i Replay. Ako glasovni unos šalje zvuk ili tekst van uređaja, student to vidi prije slanja, isto kao kod Lekte.
- Smanjeno kretanje: postavka operacijskog sustava i aplikacije gasi nebitnu animaciju, Replay se može pauzirati, ništa bitno ne ovisi o animaciji.
- Veća slova i razmak teksta: korisničko povećanje slova ne reže naredbe, ne skriva predaju i ne lomi kartice.

### 4.4. Uloge i tokovi

- Student: svih 20 koraka iz poglavlja 23.1, od prijave do sigurne odjave.
- Nastavnik i mentor: početna stranica, red pregleda, otvaranje predaje, komentar, prijedlog izmjene, rubrika i ocjenjivanje OC-89, Replay, izvoz evidencije uz dodatnu potvrdu gdje je primjenjivo. Službena ocjena ostaje u Merlinu.
- Administrator ustanove: samo radnje potrebne za probu, prijava, uloge, kolegiji, zadaci i operativno stanje. Administratorski tok ne smije biti jedini put koji radi na računalu dok studentski pada na telefonu, i obrnuto.
- Javne stranice: stanje, privatnost, kontakt i preuzimanja bez 404, čitljive na telefonu, s kontaktom za pristupačnost kad izjava bude objavljena.

### 4.5. Sadržaj

Mobilni prikaz i pristupačnost provjeravaju se na odlomku, naslovu, listi, poveznici, citatu, izvoru, fusnoti, unakrsnoj referenci, tablici, slici, formuli, grafikonu, crtežu, prilogu, komentaru, prijedlogu izmjene, grupnoj promjeni i uvezenom sadržaju, prema podržanom opsegu i pravilu cjelovitosti. Tablica ima zaglavlja i čitljiv redoslijed, slika alternativni tekst, natpis i izvor, grafikon tablicu podataka kao zamjenu, formula pristupačan zapis prema podržanom opsegu uz LaTeX iza vizualnog prikaza.

## 5. Kalendar

- 30.12.2026. do 2.1.2027. popis površina nužnog toka, matrica uređaja i preglednika za odluku, razrješenje nejasnih stavki na papiru, axe baza na aktualnoj kombinaciji.
- 3.1. do 7.1.2027. kontrast, imena kontrola, fokus, mobilni početni ekran, manje kontrola, stanja spremanja.
- 8.1. do 12.1.2027. cijeli mobilni studentski tok, predaja i izjava na telefonu, komentari, rubrika, Replay, povećanje na 200 posto, ručna provjera čitačem i tipkovnicom.
- 13.1. do 15.1.2027. zamrzavanje kombinacije, samo nužni popravci, generalna proba 14.1., Danielova provjera na mobitelu, zapis kritičnih prepreka 15.1.
- 16.1. do 31.1.2027. mobilni editor do kraja, izvori i citiranje na telefonu, Lekta u editoru, tehnički sadržaj prema podržanom opsegu, diktirani rad DOC-11.
- 1.2. do 12.2.2027. premium sučelje, mobilni uređaji, pristupačnost, vizualna kvaliteta i uklanjanje složenosti prema kalendaru Master plana, PERF-14 na slabijem mobilnom uređaju, pristupačan Replay i ocjenjivanje.
- 13.2. do 17.2.2027. generalna proba na stvarnim uređajima, referentni dokumenti, oporavak, performanse, upute i demonstracijski scenarij.
- 18.2. do 21.2.2027. zamrzavanje kandidata, samo dogovoreni nužni popravci, završne provjere, Danielov pregled na telefonu.
- 22.2.2027. fakultetska proba. Mobilni tok i pristupačnost zasebne su stavke prihvata probe iz poglavlja 31.6.
- Nakon probe, prije pravih podataka i pilota: izjava o pristupačnosti, kontakt za prigovor, provjera s pravim studentima i nastavnicima uključujući korisnike pomoćne tehnologije, mjerenje poštenja pravila znaka po načinu unosa, pravna provjera obveze i ugovorni tekst.

## 6. Poslovi

Sesije: S01 orkestracija, S02 vizualni editor i mobilne naredbe, S03 jezgra editora, S04 server i identiteti, S05 podaci i oporavak, S06 dizajnerski sustav i UX, S07 tokovi, izvori, mentorstvo i rubrike, S08 arhitektura i neovisan pregled, S09 privatnost i sigurnost, S10 sistemski testovi i referentni dokumenti, S11 vizualni QA, pristupačnost i stvarni uređaji, S12 Replay i vjerodostojnost. Prvi navedeni vlasnik vodi posao i dokaz.

### 6.1. Do tehničke kontrolne točke 15.1.2027.

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| M01 | Popis površina nužnog toka i matrica provjere: student, nastavnik, administrator, javne stranice, širine, uređaji, preglednici, pomoćna tehnologija | S11, S06, S01 | 2.1.2027. | Popis svake površine s rutom, ulogom i razinom provjere, Danielova odluka o preglednicima zapisana ili označena za odluku do 7.1., nijedna površina nužnog toka bez vlasnika | Provjera na krivim ekranima, podrška obećana bez dokaza |
| M02 | Razriješiti nejasne stavke poglavlja 23.4: OC-89, ED-STUD-MOB-RED-STANJA, ED-STUD-MANJE-KONTROLA, ED-STUD-KONTROLE-IMENA, IDE-P6, OC-1 | S11, S06, S10 | 5.1.2027. | Svaka stavka ima stvarno stanje uz dokaz, kriterij prolaza i posao iz ove tablice koji je zatvara, cilj NEJASNO prema nuli za ovih šest, bez zatvaranja na riječ | Nejasna stavka prođe kao gotova, rupa se otkrije na probi |
| M03 | Axe baza i vizualne CI provjere na nužnom toku, posao 22 iz poglavlja 39 | S11, S10 | 7.1.2027. | Axe u CI na dogovorenim rutama i širinama 390, 768 i 1440, izvještaj po ruti, kritični nalazi blokiraju spajanje, vizualna provjera hvata prelijevanje i preklapanje, pragovi zapisani | Zelen axe proglasi se pristupačnošću, lažna sigurnost |
| M04 | Kontrast svih ekrana nužnog toka, svijetla i tamna tema, tema papira odvojena od teme sučelja | S06, S02, S11 | 9.1.2027. | Mjerenje kontrasta teksta, kartica, panela, gumba, fokusa i stanja na studentskim i nastavničkim ekranima, crne kartice i blijedi tekst uklonjeni, axe bez kritičnog nalaza kontrasta, ručna provjera na telefonu | Nečitljiv tekst, student i nastavnik odustaju, AA pada na prvoj provjeri |
| M05 | Imena kontrola i dodirne površine, ED-STUD-KONTROLE-IMENA | S11, S02, S06 | 9.1.2027. | Svaka kontrola nužnog toka ima dostupno ime koje odgovara vidljivoj oznaci, ikona bez teksta ima ime, primarne mete najmanje interni cilj 44 puta 44 CSS px ili dokumentirana iznimka, popis izmjerenih meta u dokazu | Čitač najavi gumb bez imena, prst promašuje predaju i komentar |
| M06 | Tipkovnica, vidljiv fokus i redoslijed fokusa, ED-STUD-VODIC-FOKUS | S02, S11, S06 | 10.1.2027. | Cijeli nužni tok bez miša, fokus uvijek vidljiv i logičan, Esc i povratak fokusa nakon dijaloga, vodiča i kartice testirani, nema zamke fokusa osim modalnog dijaloga s izlazom | Korisnik tipkovnice ne može predati, fokus nestane u skriveni sadržaj |
| M07 | Mobilni početni ekran i manje kontrola, IDE-T8 i ED-STUD-MANJE-KONTROLA | S06, S02, S07 | 10.1.2027. | Student na 390 prvo vidi nastavi pisanje, sljedeći rok, potrebnu radnju i mentorove odgovore, nastavnik vidi što danas traži odgovor, detalji iza kartica, povratak na vrh radi, broj primarnih naredbi po ekranu zapisan i smanjen gdje je složenost bila nalaz | Složeno sučelje RSK-13, bitno ispod pregiba, student bježi u Docs |
| M08 | Mobilna stanja spremanja, ED-STUD-MOB-RED-STANJA i R-51 | S02, S03, S05, S11 | 11.1.2027. | Stanja spremljeno, sprema se, čeka vezu, odbijeno i oporavljeno vidljiva na 390 bez otvaranja panela, ista istina u editoru i prozoru predaje, čitač objavi promjenu bez prekidanja pisanja, test prekida i povratka veze prolazi | Neistinito spremanje, P0, student misli da je rad spremljen ili predan |
| M09 | Mobilni studentski tok od prijave do odjave, poglavlje 23.1, posao 25 iz poglavlja 39, E06 i PR web #3687 dio za nužni tok | S02, S11, S07 | 12.1.2027. | Svih 20 koraka na stvarnom Android telefonu i iPhoneu ili zapisana blokada uređaja s vlasnikom, virtualna tipkovnica ne skriva naredbu ni tekst, odabir i oblikovanje rade dodirom, izvor, citat i slika se umeću, komentar se čita i odgovara, izjava i predaja prolaze, potvrda se čita, Replay se otvara, odjava gasi lokalni sadržaj | Temeljni tok nedostupan na telefonu, P0, proba pada pred fakultetom |
| M10 | Poruke pogrešaka i stanja svake površine: učitavanje, prazno, pogreška, bez ovlasti, istek sesije, loša poveznica, prekid mreže, nedostupan server, dodatna potvrda, uspjeh | S06, S07, S11 | 12.1.2027. | Svako stanje na mobilnom i računalu ima razumljivu poruku riječima, ne samo bojom, sljedeći korak i očuvan unos gdje je siguran, fokus ide na sažetak pogreške, čitač objavi stanje, dosljedne poruke predaje ED-STUD-OBAVIJEST-OZNAKE | Student ne zna je li predao, ponavlja predaju ili gubi unos |
| M11 | Povećanje na 200 posto i veća slova, IDE-P6 | S11, S02, S06 | 12.1.2027. | Nužni tok na 200 posto na telefonu i računalu bez gubitka funkcije i bez vodoravnog pomicanja stranice, veća slova sustava ne režu naredbe, snimke prije i poslije u dokazu | Slabovidan korisnik isključen, tekst izlazi iz kartica |
| M12 | Generalna proba mobilnog i pristupačnosti za 15.1. i zapis kritičnih prepreka | S11, S10, S01 | 14.1.2027. | A01 do A10 dio koji dira mobilni tok na zamrznutoj kombinaciji, Daniel provjerio na mobitelu, kritične prepreke u nužnom toku 0 ili točan popis s vlasnikom i rokom, odluka za 15.1. zapisana bez ukupnog postotka | Kontrolna točka prođe na papiru, rupa ostane za fakultet |

### 6.2. Od 16.1. do 12.2.2027.

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| M13 | Mobilni editor do kraja: dock, alatna traka, odabir, oblikovanje, outline, broj riječi, zadatak uz rad | S02, S03, S06 | 20.1.2027. | Editor na 360, 390 i 400 bez vodoravnog pomicanja, naredbe dostupne bez skrivanja teksta, outline i skok na poglavlje rade dodirom i tipkovnicom, zadatak, rubrika, rok, minimum i AI razina vidljivi bez izlaska, ogledni rad i pravi rad imaju iste opcije | Mobilni editor siromašniji od oglednog, student piše drugdje |
| M14 | Izvori, citiranje i bibliografija na telefonu | S07, S02, S11 | 24.1.2027. | Dodavanje izvora, umetanje citata i provjera bibliografije na 390 i s čitačem, citat ostaje nakon osvježavanja i ponovnog otvaranja, pogreška citata razumljiva riječima, duga bibliografija ne lomi prikaz | Citiranje puca u pravom toku, izvor nestane |
| M15 | Lekta u mobilnom editoru uz oznaku prije slanja | S03, S07, S09 | 29.1.2027. | Popravak vidljiv i objašnjen prije slanja na poslužitelj, student prihvaća ili odbija svaki popravak dodirom, tipkovnicom i čitačem, strana imena s dijakriticima točna uz čuvanje velikih slova | Tekst poslan bez studentova znanja, privatnost i povjerenje |
| M16 | Komentari, prijedlozi izmjene i dorada na telefonu | S07, S02, S11 | 31.1.2027. | Usidreni i opći komentar čitljiv na 390, odgovor, prihvaćanje i odbijanje prijedloga s razlogom rade dodirom i čitačem, zatvoren komentar ostaje u povijesti, usporedba prije i poslije čitljiva bez vodoravnog pomicanja | Mentor i student ne mogu doraditi rad s telefona |
| M17 | Pristupačno ocjenjivanje i rubrika, OC-89 i OC-1 | S07, S11, S06 | 3.2.2027. | Rubrika studentu prije predaje i nastavniku pri ocjenjivanju čitljiva na telefonu, tipkovnici i čitaču, kriterij i razina imaju ime i stanje, promjena ocjene traži dodatnu potvrdu i ostavlja trag, demonstracijska rubrika OC-1 ima stvarno stanje uz dokaz, službena ocjena ostaje u Merlinu | Ocjenjivanje nedostupno ili bez traga, spor oko ocjene |
| M18 | Pristupačan i mobilni Replay, R-24 | S12, S02, S11 | 5.2.2027. | Sažetak od 30 sekundi, pregled od dvije minute i detaljna reprodukcija na 390, markeri dostupni tipkovnicom, pauza i nastavak, pauza kad se kartica sakrije, tablica riječi kao zamjena za graf, isti prikaz studentu i nastavniku, bez rangiranja i bez AI postotka, smanjeno kretanje poštovano | Proces se vidi samo na računalu, evidencija postane animacija bez čitanja |
| M19 | Tablice, slike, formule, grafikoni i crtež prema podržanom opsegu | S02, S03, S11 | 8.2.2027. | Tablica se čita po zaglavljima i uređuje na telefonu bez gubitka podataka, slika ima alternativni tekst, natpis i izvor, grafikon ima tablicu podataka, formula ima pristupačan zapis i LaTeX iza prikaza, crtež ima alternativu povlačenju za obveznu radnju, izvoz čuva sadržaj | Tehnički rad nedostupan, formula i tablica raspadnu se na mobitelu |
| M20 | Alternative povlačenju i složenim gestama | S06, S02, S11 | 8.2.2027. | Premještanje odlomka, poglavlja, slike i markera Replaya ima gumb ili izbornik kao alternativu povlačenju, gesta nije jedini način ni za jednu obveznu radnju, alternativa radi tipkovnicom i čitačem | Korisnik bez precizne geste ne može dovršiti radnju |
| M21 | Diktiranje i pomoćni unos, DOC-11 | S03, S07, S09, S11 | 10.2.2027. | Diktirani rad prolazi pisanje, ispravak, citat, predaju i Replay, način unosa zapisan bez dijagnoze i bez negativne pretpostavke, slanje glasa ili teksta van uređaja označeno prije slanja, pravilo znaka ne podiže sumnju zbog diktiranja na testnim primjerima | Diskriminacija načina unosa, lažna sumnja, curenje glasa |
| M22 | Smanjeno kretanje, teme i postavke prikaza | S06, S02, S11 | 10.2.2027. | Smanjeno kretanje sustava i aplikacije gasi nebitnu animaciju, svijetla i tamna tema i tema papira prolaze kontrast, veća slova, prored i skrivanje panela rade na telefonu i ostaju spremljeni po korisniku bez curenja drugom korisniku | Animacija smeta ili skriva sadržaj, postavka drugog studenta ostane na uređaju |
| M23 | Performanse na slabijem mobilnom uređaju, PERF-14 | S10, S03, S02 | 11.2.2027. | Mjerenje otvaranja, tipkanja, pomicanja, pretraživanja, spremanja, sinkronizacije i predaje na definiranom slabijem uređaju i referentnim dokumentima, uređaj i verzija zapisani, pragovi potvrđeni mjerenjem prije obveznih CI ograničenja, bez zastoja pri tipkanju na seminarskom radu | Spor editor na pravom telefonu studenta, odustajanje prije predaje |
| M24 | Prekid, offline i nastavak na telefonu | S05, S03, S11 | 11.2.2027. | Prekid veze usred pisanja, zatvaranje preglednika, istek sesije i povratak veze bez gubitka i bez duplikata, nastavak na istom mjestu, stanje spremanja istinito, odjava i drugi korisnik na istom uređaju ne vide sadržaj ni dnevnik | Gubitak rada ili tuđi rad na zajedničkom uređaju, P0 |
| M25 | Grupni rad i mobilni sudionik prema odobrenom opsegu | S05, S07, S11 | 12.2.2027. | Mobilni sudionik vidi zadatak, svoj doprinos i komentare, grupna predaja i potvrde članovima čitljive na telefonu, bez postotka doprinosa i bez rangiranja, istodobno pisanje samo iza prekidača do IP-19 | Grupni rad radi samo na računalu, doprinos postane presuda |
| M26 | Javne stranice i pomoć na telefonu | S06, S07, S11 | 12.2.2027. | Stanje, privatnost, kontakt i preuzimanja bez 404, čitljivo na 360 i 390, tipkovnica i čitač prolaze, upute za studenta i nastavnika imaju mobilni prikaz i kontakt za pomoć | Fakultet prvo vidi 404 ili nečitljivu stranicu |
| M27 | Ručna provjera čitačem zaslona cijelog toka | S11, S07, S02 | 12.2.2027. | Student i nastavnik prolaze nužni tok čitačem na računalu i telefonu, naslovi, orijentiri, imena, stanja, pogreške, spremanje, predaja i Replay objavljeni razumljivo, nalazi popravljeni i ponovno provjereni, axe nije jedini dokaz | Automatika zelena, pravi korisnik čitača zapne |
| M28 | Vizualna kvaliteta i uklanjanje složenosti, tjedan 6.2. do 12.2. | S06, S11, S02 | 12.2.2027. | Svih devet referentnih širina na nužnom toku, doslovne snimke zaslona, hijerarhija i identitet dosljedni, prva stranica samo bitno, detalji iza kartica, malo pomicanja, povratak na vrh, Danielov vizualni pregled zapisan | Generičko ili prenatrpano sučelje, premium dojam izgubljen na telefonu |

### 6.3. Generalna proba i fakultetska proba 22.2.2027.

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| M29 | Matrica stvarnih uređaja do kraja | S11, S10 | 15.2.2027. | Android telefon, iPhone, iPad, Windows i macOS provjereni na nužnom toku, Android tablet provjeren gdje je dostupan ili ograničenje zapisano, model, sustav, preglednik i verzija u dokazu, popis podržanih preglednika objavljen prema potvrdi | Podrška tvrđena bez uređaja, iPhone rupa iz PR-a #3687 ostane |
| M30 | Referentni dokumenti na mobilnom i s pomoćnom tehnologijom | S10, S11, S12 | 16.2.2027. | DOC-01 do DOC-16 primjenjivi dio prolazi mobilni prikaz i pristupačnost, obvezno DOC-09 rad bez mreže i DOC-11 diktirani rad, DOC-05 tehnički rad i DOC-07 rad sa 100 stranica na telefonu prema podržanom opsegu, ograničenja zapisana | Proba na kratkom oglednom radu sakrije pad na pravom radu |
| M31 | Generalna proba student i nastavnik na telefonu i računalu | S10, S11, S07 | 17.2.2027. | Cijeli studentski i nastavnički tok na sintetičkoj ustanovi, ista zamrznuta kombinacija, scenarij probe prolazi bez izlaska u drugi alat, kritične prepreke 0, preostali nalazi s vlasnikom i rokom | Proba se raspadne na prvom pravom pitanju fakulteta |
| M32 | Upute, demonstracijski scenarij i rezervni scenarij | S07, S06, S11 | 17.2.2027. | Upute za studenta i nastavnika čitljive na telefonu i čitačem, demonstracija pokazuje mobilni tok i pristupačnost doslovnim snimkama ili živim tokom, rezervni scenarij radi bez mreže na sintetičkim podacima | Dobra aplikacija, loša proba, fakultet ne vidi vrijednost |
| M33 | Zamrzavanje kandidata i samo nužni popravci | S01, S11, S08 | 20.2.2027. | Kombinacija verzija zamrznuta, svaki popravak ima ponovnu mobilnu i pristupačnu provjeru pogođene površine, neovisan pregled kritičnih promjena, Daniel provjerio na telefonu | Zadnji popravak slomi mobilni tok bez provjere |
| M34 | Zapis prihvata za probu 22.2. | S11, S01, S10 | 21.2.2027. | Jedan zapis: SHA kombinacija, uređaji, preglednici, širine, pomoćna tehnologija, M01 do M33 rezultat po poslu, kritične prepreke, ograničenja, odluka o probi, bez ukupnog postotka dovršenosti | Proba bez dokaza, ograničenja se otkriju pred fakultetom |

### 6.4. Nakon probe, prije pravih podataka i pilota

| # | Posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| M35 | Izjava o pristupačnosti i kontakt za prigovor, SIG-56 | S11, S09, S06 | 15.3.2027. | Izjava objavljena na javnoj stranici, opseg, poznata ograničenja, datum provjere, način prigovora i rok odgovora, tekst bez tvrdnje usklađenosti iznad dokaza, pravna provjera obveze zapisana | Fakultet traži izjavu, Ductura nema odgovor ili pretjeruje |
| M36 | Provjera s pravim studentima i nastavnicima, uključujući korisnike pomoćne tehnologije | S11, S07, S06 | 15.4.2027. | Test na pravom kolegiju ili pripremi pilota uz privolu, zadaci prijave, pisanja, citata, komentara, predaje i Replaya na telefonu i s pomoćnom tehnologijom, apsolutni brojevi uz postotke kod malog uzorka, nalazi popravljeni prije pilota | Sintetički prolaz ne znači da pravi student uspijeva |
| M37 | Poštenje pravila znaka po načinu unosa, SIG-75 | S12, S09, S10 | 30.4.2027. | Mjerenje na diktiranju, čitaču, pomoćnoj tehnologiji, mobilnom pisanju i hrvatskom kao drugom jeziku na sintetičkim ili privolom prikupljenim primjerima, razlike u učestalosti znaka pregledane, prag ispravljen, bez dijagnoze u evidenciji, nalaz je razlog za razgovor, ne presuda | Lažna sumnja zbog načina unosa, diskriminacija i gubitak povjerenja |
| M38 | Neovisna provjera pristupačnosti opsega pilota | S11, S08, S09 | 15.5.2027. | Neovisan pregled WCAG 2.2 AA opsega pilota ručno i s pomoćnom tehnologijom, kritične prepreke 0 prije pravih podataka, izvještaj s ograničenjima, odluka Daniela o vanjskoj provjeri i trošku zapisana prije narudžbe | Vlastita provjera propusti prepreku, ugovor i pilot zapnu |
| M39 | Paket odgovora za upitnik nabave o pristupačnosti i mobilnom | S09, S11, S01 | 31.5.2027. | Svaki odgovor vezan uz dokaz, datum i vlasnika, odgovor bez dokaza glasi nije ili u planu s rokom, popis podržanih uređaja i preglednika prema potvrdi, izjava i kontakt priloženi | Prodajna tvrdnja bez dokaza, stari odgovor poslan ponovno |
| M40 | Odluka o mobilnom klijentu i desktopu nakon prvog plaćenog pilota | Daniel, S01, S02 | Nakon prvog plaćenog pilota | Odluka zapisana na temelju uporabe responzivnog weba, zahtjeva fakulteta i troška, do tada responzivni web ostaje jedini mobilni put i tako se komunicira | Kapacitet ode u klijent prije prodaje, web ostane nedovršen |

## 7. Scenariji prihvata

### 7.1. Student na telefonu

Prijava, kolegij, zadatak, započinjanje rada, pisanje virtualnom tipkovnicom, odabir teksta, oblikovanje, izvor, citat, slika s alternativnim tekstom i izvorom, komentar mentora, odgovor, pregled izmjena, stanje spremanja, prekid i nastavak, izjava, predaja točne verzije, potvrda, Replay i sigurna odjava. Scenarij prolazi na 390, na stvarnom Android telefonu i iPhoneu, u svijetloj i tamnoj temi. Virtualna tipkovnica, donji dock i obavijesti ne skrivaju naredbu, tekst ni poruku pogreške.

### 7.2. Nastavnik na telefonu i računalu

Početna stranica pokazuje što danas traži odgovor. Red pregleda ide po roku i statusu, bez rangiranja po sumnji. Nastavnik otvara predaju, vidi sažetak nastanka i Replay, komentira, predlaže izmjenu, ocjenjuje rubrikom, vidi trag promjene ocjene i zna da službena ocjena ide u Merlin. Isti tok prolazi tipkovnicom i čitačem za opseg probe.

### 7.3. Pristupačnost bez miša i bez vida na zaslon

Cijeli nužni tok tipkovnicom, zatim čitačem. Fokus je vidljiv, redoslijed logičan, imena kontrola točna, stanja i pogreške objavljene, spremanje i predaja objavljeni, Replay čitljiv bez animacije, tablica i grafikon imaju tekstualnu zamjenu, formula ima pristupačan zapis prema podržanom opsegu. Nalaz koji zaustavi tok je kritična prepreka.

### 7.4. Povećanje, dodir i gesta

Povećanje na 200 posto, veća slova, primarne mete za prst, alternativa svakoj obveznoj gesti, smanjeno kretanje. Korisnik ne mora precizno povlačiti, držati ni pogađati malu ikonu da bi predao rad, odgovorio na komentar ili zaustavio Replay.

### 7.5. Prekid i zajednički uređaj

Prekid veze, zatvaranje preglednika, istek sesije, odbijeno slanje, povratak veze, odjava i prijava drugog korisnika na istom telefonu. Rad se ne gubi, ne udvostručuje i ne curi sljedećem korisniku. Stanje spremanja govori istinu u svakom koraku.

## 8. Pravila za svaki PR koji dira sučelje

1. U opisu PR-a stoje pogođene površine, širine provjere, tipkovnica, čitač gdje je primjenjivo, kontrast, dodirne mete i ograničenje koje ostaje.
2. Novi gumb, ikona, kartica, dijalog i poruka ne ulaze bez dostupnog imena, vidljivog fokusa, stanja i poruke riječima.
3. Nova boja ne ulazi bez mjerenja kontrasta u obje teme i na papiru gdje se papir dira.
4. Nova gesta ne ulazi bez alternative gumbom ili izbornikom.
5. Nova animacija ne ulazi bez smanjenog kretanja i pauze gdje animacija nosi sadržaj.
6. Promjena editora, predaje, komentara, rubrike i Replaya provjerava se na 390, 768 i 1440 i na oglednom i pravom radu.
7. Test se ne slabi da bi CI bio zelen. Crveni test pristupačnosti dijagnosticira se kao moguća prava prepreka.
8. Vizualna promjena koju bi Daniel morao ponovno raditi ne spaja se bez njegova pregleda. Snimke u PR-u su doslovne snimke stvarne aplikacije.

## 9. Najveći rizici

1. Mobilni tok koji tjera studenta u Docs, M09 i M13. To ruši evidenciju nastanka i prodaju.
2. Kontrast i nečitljive kartice, M04. Poznat nedostatak, vidljiv fakultetu u prvoj minuti.
3. Zelen axe bez ručne provjere, M03 i M27. Master plan izričito kaže da axe nije dovoljan.
4. Neistinito stanje spremanja na telefonu, M08 i M24. P0, gubitak povjerenja i mogući gubitak rada.
5. Predaja skrivena iza tipkovnice, docka ili povećanja, M09 i M11. Pogrešna ili propuštena predaja.
6. Replay čitljiv samo kao animacija na računalu, M18. Srž proizvoda nedostupna studentu i nastavniku na telefonu.
7. Diktiranje i pomoćna tehnologija podignu sumnju, M21 i M37. Diskriminacija načina unosa.
8. Podrška preglednicima i uređajima tvrđena bez provjere, M01, M29 i M39. Prodajna i pravna neistina.
9. Složeno sučelje i previše kontrola, M07 i M28, rizik RSK-13.
10. Nedovoljna mobilna provjera zbog kapaciteta, rizik RSK-16. Mjera je matrica M01, kritične prepreke 0 na kontrolnim točkama i Danielova provjera na mobitelu prije 15.1. i 22.2.

## 10. Danielove odluke

1. Podržani preglednici i najniže verzije za probu, do 7.1.2027., M01. Bez odluke objavljuje se samo ono što je provjereno.
2. Interni cilj dodirne mete 44 puta 44 CSS px za primarne mobilne naredbe, do 13.1.2027., M05.
3. Dostupnost Android tableta i iPada za matricu stvarnih uređaja, do 31.1.2027., M29. Ako uređaja nema, ograničenje se zapisuje, ne prešućuje.
4. Vanjska provjera pristupačnosti i trošak prije pilota, do 30.4.2027., M38. Narudžba tek uz Danielovo odobrenje troška.
5. Kontakt i rok odgovora za prigovor na pristupačnost, do 15.3.2027., M35.
6. Mobilni klijent i desktop tek nakon prvog plaćenog pilota, M40. Do tada se ne obećavaju.

## 11. Izlaz 22.2.2027.

Jedan zapis: kombinacija SHA, uređaji i preglednici s verzijama, širine, pomoćna tehnologija, M01 do M34 rezultat po poslu, kritične prepreke, preostala ograničenja s vlasnikom i rokom, Danielova provjera na telefonu i odluka o probi na fakultetu. Mobilni tok i pristupačnost zasebno prolaze ili zasebno padaju. Bez jednog ukupnog postotka dovršenosti.
