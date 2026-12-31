# Izgled, mobitel i pristupačnost: odluke, pravila i preostale stavke (2. dio)

Doslovno preneseni retci s odlukama, pravilima i otvorenim pitanjima te retci s ID-evima kojih nije bilo u planu. Područje: [izgled-mobitel-i-pristupacnost.md](izgled-mobitel-i-pristupacnost.md). Ostali tekst dokumenta nije ovdje; ostaje u izvoru. Stanje u kodu nije provjereno.

## [IZGLED-FIGMA-INVENTAR.md](../IZGLED-FIGMA-INVENTAR.md)

- Student: S-01 Prijava, S-02 Početna, S-03 Moji kolegiji, S-04 Upis, S-05 Obavijest, S-06 Planer rada, S-07 Pravopis, S-08 DOI/ISBN, S-09 PDF izvori, S-10 Editor (+10.1–10.7), S-11 Upute i provjera oblika, S-12 Komentari studenta, S-13 Literatura i bilježnica, S-14 Struktura, S-15 Panel Rad, S-16 Asistent, S-17 Kako vidi nastavnik, S-18 Vlastita povijest (uvjet U-5), S-19 Uvoz, S-20 Izvoz A4, S-30 Pregled prije predaje, S-31 Izjava, S31-AI, S-32 Potvrda, S-33 Sažetak procesa, S-34 Reprodukcija, S-40 Komentari na mobitelu, S-41 Obavijesti, S-42 Dnevnik pristupa, S-43 Napomene i osporavanje, S-44 Izvoz vlastitih podataka, S-45 Prvi ulazak i vodič, S-46 Paket zaštite (U-5), S-47 Moj rad u brojkama.

- ID-evi koje izvor navodi rasponom: S31.

## [IZGLED-FIGMA-STRANICE.md](../IZGLED-FIGMA-STRANICE.md)

- Ruta `work/review` (ReviewPage) je na **N-20 Pregled rada, jedno mjesto**.

| ID | Stranica |
|---|---|
| 309:205265 | L-01 Ljuska |
| 291:248 | S-04b Rad bez zadatka |
| 291:250 | S-48 Moja prava |
| 144:156 | N-00 Moji kolegiji |
| 319:22175 | N-21 Sažetak procesa |
| 319:34301 | N-22 Usporedba verzija |
| 321:6336 | N-23 Reprodukcija rada |
| 323:7818 | N-24 Jezik rada jednog studenta |
| 291:258 | U-09 Izvoz podataka studenta |
| 309:193803 | J-06 Nema ovlasti |
| 310:247 | J-07 Izvoz podataka |
| 310:12670 | J-08 Stranica ne postoji |

## [IZGLED-FIGMA-ULJEPSAVANJE.md](../IZGLED-FIGMA-ULJEPSAVANJE.md)

- Skupljeno iz izvještaja crtača 27. i 28. 11. 2026. Stavke označene s Kod (faza PR-a) idu u PR-ove po ekranu, stavke Knjižnica u prvi val završnog prolaza, a ostalo u drugi val po stranicama.
- S-08 I1: stari tekst „Potvrda se ne šalje poslužitelju…” proturječi katalogu (confirmSaved); uskladiti.
- U-01..U-09: bočne trake zamijenjene instancom Bocna traka Uloga=ustanova (142 mjesta). Na nižim okvirima 1440 (npr. U-01 K1) stavke se režu ispod „Završni i diplomski radovi”; u komponenti dodati pomicanje ili skupljanje stavki.
- N-00: „Demo ·” u Napomenama očistiti.
- Knjižnica: Button bez varijante „zauzet” (O-05, J-07 B glume prozirnošću 60 %); TextField ne ispunjava širinu kartice; Dialog padding 20 prema karticama 24.
- N-10/N-11: završne snimke P9–P12, P15, B5–C8 nisu napravljene; redak poveznica na 390 bez prelamanja.
- L-01: Knjižnica nema „Izbornik ljuske” ni stakleni Popover (Više i Obavijesti nacrtani lokalno); staklo dijaloga na Zatamnjenju; centriranje E1/E2.
- ZA VLASNIKA (promjena ruta): /kako-radi i 404 u hostu za neprijavljenog vode na prijavu AAI@EduHr (routes.ts bez public:true). Javni J-03 A i J-08 crtani su po starom src/app. Figma prati kod: vrijedi inačica u ljusci (J-03 B, L-01 E4); javne inačice ostaju samo ako vlasnik odluči rutu učiniti javnom.
- N-20 Q8 (Izjava): oznaku „Izjava potvrđena …” zamijeniti običnim retkom kao u kodu; nacrtati dijalog „Razgovor n, datum” (Zatvori); 1440 pregledati očima. Imena N stranica u Figmi ne prate inventar (N-06 Merlin, N-07 Produljenje, pregled rada N-10 i N-20): uskladiti inventar ili imena u završnom prolazu.
- N-16..N-24: breadcrumb uvijek „Početna > Moji kolegiji”, uskladiti s kodom (N-20 headingOf); duga Select vrijednost na 390 lomi (N-22, N-23); naslovi kartica h4 prema cardTitle 17 px (N-23, N-24); MarkedText N-20 i dirnuti odlomak N-23 bez accent-soft; N-24 razmak Radio stavki, poruka spremanja kao Notice.
- Nenacrtana stanja (fn, popisana u Napomenama): N-16 Checkbox onemogućen; N-21 notFound; N-22 compareError, notFound; N-23 praznina u tekstu, Zaustavi, obrisani odlomak; N-24 notFound, invalid/unauthorized/forbidden/unavailable, „Spremanje…”.
- Ostaje za završni prolaz preko svih stranica: pravilo kartice; snimke 390 u tamnoj temi (N-20 Q2 do Q7, N-21, N-23); MarkedText; okviri grešaka Q7, S2, R3; mrvica na N-24.
- Za knjižnicu: Steps nema inačicu s proizvoljnim nazivima (čarobnjak N-05, 112 lokalnih). U Tablici/Celiji nedostaje naziv stupca radnje.
- N-01: izdavanje je K4 do K8, a opoziv je novi K10 (AssignmentCards.tsx:282-300); Treća radnja je isključena. Tekstovi K4 do K8 se usklađuju s katalogom (ne čekaju vlasnika). K7 i K8 te N-03 M6 do M9 i M15 ostaju lokalni.
- N-01 K4 do K10: tekstovi su usklađeni s assignment-card/messages.hr.ts (dialogTitle, dialogLead, validUntilLabel, issue, issuing, cancel, revokeTitle, revokeLead, revokeCode, codeOnce, errors.unavailable).
- V13 P10: utor ima potvrdni okvir pa hint (SubmitStep.tsx:333-334). P9 do P13 na 1440 ostaju lokalni (520/16 prema Siroko 480/24).
- Rupe knjižnice: komponenta zaglavlja kartice; onemogućeni TextArea (N-11 K14 i K19 još ručno crtani).
- Nije napravljeno: snimke S-06 do S-08, S-43 do S-48, J, O, 1440 svijetlo; MarkedText; okviri grešaka Q7/S2/R3; utori dijaloga; V13, V15 do V21 i L-01 prelijevanje i skupina gap 6.
- Pregledano očima bez nalaza: S-06 N1, S-07 E1, S-08 I1, L-01 A1 (1440 svijetlo); S-43 do S-48 i J-01, J-02, J-03, J-06 (390 tamno). S-45 D1 i J-04 pregledao Design Studio sa snimke: bez rezanja.
- N-24: kod nema mrvicu na toj stranici (VIZ-0, bez gornje trake); traka „Početna, Moji kolegiji” sakrivena na J1 do J4 (vraćivo), povratak „Moji kolegiji” na dnu ostaje.

- ID-evi koje izvor navodi rasponom: J2, J3, K9, N-112, P11, Q6.

## [IZGLED-FIGMA.md](../IZGLED-FIGMA.md)

- Nacrt, 27. 11. 2026. Design Studio.

| Ruta | Figma |
| --- | --- |
| `/nastavnik` | N-00 Moji kolegiji |

- **Stanja ljuske** (učitavanje, sesija nedostupna, bez uloge, stranica ne postoji) crtaju se po uzoru na S-02 Z3, Z4 i Z6.
- **S-02 Z1 `/zadaci`.** Figma redom: zaglavlje (nadnaslov „Vaš studentski prostor”, naslov, gumb „+ Upiši kolegij kodom”), naslov „Moji kolegiji”, mreža kartica kolegija (kolegij, godina, nastavnici, zadaci s rokom i radnjom).
- Poredak (Po roku, Po kolegiju): segmentni prekidač desno od naslova „Moji kolegiji”, stakleni prekidač. Po roku: popis zadataka sa skupinama Uskoro, Kasnije i Predano, redak kao redak zadatka u kartici. Po kolegiju: Figma mreža.
- Oznake u retku (produljeni rok, prvo pročitajte obavijest, blizu roka, probni zadatak): uz red roka, kao u Figmi „Produljeni rok”.
- Obrazac koda na dnu ostaje samo u praznom stanju Z2, sa „Što slijedi nakon upisa?”. Inače ga zamjenjuje gumb u zaglavlju.
- Povijest produljenog roka (prethodni rok, razlog): otvara se ispod oznake „Produljeni rok”.
- „Ukratko” (dopušteno, Asistent, Moj tim, Recenzija radova): poveznice Moj tim i Recenzija idu u zaglavlje kao oznake ispod roka, a red o Asistentu u blok „Uporaba alata”.
- Izjava I1: Figma ima samo zabilježeno i potvrdu. Studentova izjava (vanjski alati, svrha, faza rada, ljudska pomoć), prilozi razgovora i pitanje nastavnika ulaze u karticu „Vaša izjava”, iznad gumba „Potvrđujem izjavu”.
- Podaci kolegija (uloga, upisano, sljedeći rok, broj u doradi): jedan red tihog teksta ispod naziva i godine.
- **N-01 K1 `/nastavnik/kolegiji`.** Prema odluci vlasnika to je zaseban ekran, a ne preusmjeravanje. Figma: kolegiji po akademskoj godini, redak (naziv, AI pomoć, broj zadataka, Kod za upis) i dijalog K4 do K9.
- **N-05 `/nastavnik/zadatak/novi`.** Figma: kartica kolegija, pet koraka (Osnovno, Rok i opseg, Pomoć, Što se bilježi, Pregled i objava), Nastavi ili Natrag, a na kraju „Objavi zadatak” i svi ishodi Z1 do Z20.
- **N-11 K8 `/nastavnik/rad/[id]/konzultacije`.** Figma: povratak, tablica zapisa, „Novi zapis konzultacije”, obrazac i dopune K9 do K22. Figma pokriva sve funkcije.
- 27. 11.: „treba sve”. Napravljeno, a nevidljivo, uključuje se.
- 27. 11.: ustanova dobiva pet stavki navigacije, a operater šest.
- Nastavnik: stranice `/nastavnik/rad/[id]/*` nemaju `current` i u Figmi nemaju aktivnu stavku (N-10, N-20 do N-23); N-18 ima aktivno „Moji kolegiji”. Kod se tu ne mijenja.
- Dijalog na uskom zaslonu: Figma (Dialog, Prikaz=Uski) ima gumbe u stupcu, primarni prvi, visine 44; kod (`Dialog.module.css`) ih drži u retku s prelamanjem, primarni zadnji. PR koda slijedi Figmu (stupac, obrnuti redoslijed ispod 640).
- Bočna traka: stavke ostaju visine 44; na niskom zaslonu traka se pomiče kao danas.
- L-01 Odjava: treća radnja „Odjavi sve sesije” (`text.ts:16`, `SignOut.tsx:63`, ton quiet) postoji u kodu i nacrtana je; redoslijed Ostani, Odjavi sve sesije, Odjavi se.
- S-42: A8 je DeniedState (`index.tsx:93`), 404 ide na J-08 (`read.ts:64`, `index.tsx:130`). Figma slijedi kod. Ključ `accessLog.notFound` je mrtav; ukloniti ga u PR-u koda.
- N-01: izdavanje (K4 do K8) i opoziv (K10) su odvojeni dijalozi (`AssignmentCards.tsx:282-300`). K7: dijalog se zatvara, kod ostaje na kartici kolegija (`AssignmentCards.tsx:198-203`, `257-266`). Kod se ne mijenja.

- ID-evi koje izvor navodi rasponom: K11, K12, K13, K14, K15, K16, K17, K18, K19, K20, K21, N-21, N-22, Z7, Z8, Z9, Z10, Z11, Z12, Z13, Z14, Z15, Z16, Z17, Z18, Z19.

## [MASTER-5-DIO-6-MOBILNO-PRISTUPACNOST.md](../MASTER-5-DIO-6-MOBILNO-PRISTUPACNOST.md)

- Kontrolne točke: prva kontrolna točka tehnička spremnost nužnog toka, druga kontrolna točka proba na fakultetu, ljetni semestar 2027. prvi formalni pilot. Rok u tablici završava dokazom na stagingu i, gdje je navedeno, na stvarnom uređaju. Spojen PR nije prihvaćen posao. Jedan zadatak, jedan PR, zelen CI, najviše dva PR-a po integracijskom valu, jedan vlasnik kritičnog modula.
- Mobilno znači responzivni web koji cijeli akademski tok radi na telefonu. Izvorni mobilni klijent nije uvjet probe ni prvog pilota. Repozitorij Institution_web_mobile je arhiviran, a mobilni klijent je u fokusu od 29.12.2026. odgođen nakon prvog plaćenog pilota.
- Desktop je odgođen poslije probe. To ne uklanja obvezu da web radi na Windows i macOS računalu u preglednicima koji se potvrde za probu.
- Cilj pristupačnosti je WCAG 2.2 AA prema projektnoj specifikaciji iz poglavlja 23.3. Dok ručna provjera i provjera s pomoćnom tehnologijom ne prođu, ne tvrdi se da je Ductura usklađena s WCAG-om. Automatizirani axe nije dovoljan za završni prihvat.
- Ogledni rad je standard opcija, izgleda i ponašanja. Novi, započeti i predani rad ne smiju na mobitelu imati siromašniji editor, manje alata ili skrivenu predaju. Prikazi na različitim širinama ne moraju biti geometrijski identični, ali hijerarhija, identitet i dostupnost funkcija moraju biti dosljedni.
- Prva stranica nosi samo bitno, detalji idu iza kartica na klik, pomicanja je malo, postoji povratak na vrh. To vrijedi za studentsku i nastavničku početnu stranicu, editor, komentare, rubriku i Replay.
- Način unosa nije znak i nije presuda. Diktiranje, čitač zaslona, pomoćna tehnologija i mobilno pisanje ne smiju podizati sumnju, mijenjati ocjenu ni stvarati negativnu pretpostavku o studentu. Bez AI postotka. Student vidi isti zapis procesa kao nastavnik.
- AAI@EduHr nije odobren ni gotov. Mobilna prijava do tada se dokazuje na odobrenom demo ili simuliranom toku i tako se i označava u dokazu. Ne obećava se produkcijska AAI prijava.
- Samo sintetički podaci do odobrenja za prave podatke. Slike u dokazu i prezentaciji su doslovne snimke zaslona stvarne aplikacije, ne rekonstruirani prikazi. Mock procesa od 24.12.2026. je ogledni podatak, ne dokaz aplikacije.
- Stanje u nastavku je iz pregleda od 23.12.2026. i dokumenata od 24. i 29.12.2026. Nije svježa staging provjera i ne smije se izdavati za današnji dokaz.
- Mobilno je u pregledu od 23.12.2026. imalo 4 stavke: mobilni klijent nije napravljen, responzivni web identičan na 390, 768 i 1440 djelomičan i neprovjeren, paketi za računala nepotpisani i nespojeni, ostali preglednici osim Chromea nisu napravljeni. Postotak iz tog pregleda je zastarjela snimka, ne mjera napretka ovog priloga.
- Na kontrolnim točkama prvi val i drugi val broj kritičnih prepreka u opsegu te točke mora biti 0. Nalaz niže razine smije ostati samo s vlasnikom, rokom i zapisanim ograničenjem. Ne zatvara se preimenovanjem u prihvatljiv rizik bez Danielove odluke.
- ograničenje koje ostaje, vlasnik i rok, ili izričita rečenica da ograničenja u opsegu posla nema
- Administrator ustanove: samo radnje potrebne za probu, prijava, uloge, kolegiji, zadaci i operativno stanje. Administratorski tok ne smije biti jedini put koji radi na računalu dok studentski pada na telefonu, i obrnuto.
- Početna stranica pokazuje što danas traži odgovor. Red pregleda ide po roku i statusu, bez rangiranja po sumnji. Nastavnik otvara predaju, vidi sažetak nastanka i Replay, komentira, predlaže izmjenu, ocjenjuje rubrikom, vidi trag promjene ocjene i zna da službena ocjena ide u Merlin. Isti tok prolazi tipkovnicom i čitačem za opseg probe.
- Povećanje na 200 posto, veća slova, primarne mete za prst, alternativa svakoj obveznoj gesti, smanjeno kretanje. Korisnik ne mora precizno povlačiti, držati ni pogađati malu ikonu da bi predao rad, odgovorio na komentar ili zaustavio Replay.

## [RADNI-PROSTOR.md](../RADNI-PROSTOR.md)

- Isti rad ne smije biti otvoren dvaput za pisanje.
- Kartica nikad ne miješa uloge.

| ID | Što | Linija | Ovisi | K |
|---|---|---|---|---|
| RAD-0 | Prototip ponašanja (ploče, kartice, podjela, samoskrivajuća traka) za studenta, nastavnika, admina i operatera | DS | | |
| RAD-UI-1 | `Splitter` i `Panel` u `packages/ui` (tipkovnica, dvoklik, skrivanje na rubu) | DS | RAD-0 | |
| RAD-UI-2 | `TabStrip`: premještanje, prikvačivanje, zatvaranje, popis na 400 px | DS | RAD-0 | |
| RAD-BOK-1 | Samoskrivajuća bočna traka za sve uloge, s gumbom za prikvačivanje | DS | RAD-0 | |
| RAD-PLO-1 | Razvlačive ploče: nastavnik (pregled rada, rubrika, zbirni pregled) | DS + NAS | RAD-UI-1 | |
| RAD-PLO-2 | Razvlačive ploče: student (rad, povratna informacija, izvori) | DS + STD | RAD-UI-1 | |
| RAD-PLO-3 | Razvlačive ploče: admin i operater (popisi s pojedinostima) | DS + PIS | RAD-UI-1 | |
| RAD-KAR-1 | Kartice unutar aplikacije: otvaranje, vraćanje nakon osvježavanja, najviše 12 | PIS | RAD-UI-2 | |
| RAD-POD-1 | Podjela zaslona povlačenjem kartice na rub (2 do 4 dijela) | PIS | RAD-KAR-1 | |
| RAD-PRO-1 | Izdvajanje kartice u zaseban prozor, usklađivanje stanja među prozorima | PIS | RAD-KAR-1 | |
| RAD-SPR-1 | Imenovani rasporedi, zadani po ulozi, „Vrati zadano” | PIS | RAD-SPR-SRV, RAD-POD-1 | |
| RAD-ZAD-1 | Zadani raspored po ulozi, provjeren: 3 najčešća zadatka svake uloge rade bez ijedne promjene rasporeda | DS | RAD-0 | |
| RAD-VRT-1 | Dvije razine vraćanja: „Vrati spremljeno” i „Vrati zadano”, plus „Poništi” nakon zatvaranja ili skrivanja ploče | PIS | RAD-SPR-1 | |
| RAD-PEEK-1 | Brzi pogled sa strane (kao u Notionu): stavka iz popisa otvara se u bočnom sloju sa „Sljedeći” i „Prethodni”, bez nove kartice | DS + PIS | RAD-UI-1 | |
| RAD-RUB-1 | Nastavnik: rubrika razvlačiva i izdvojiva u zaseban prozor (Canvas to ne nudi, a korisnici traže) | DS + NAS | RAD-PRO-1 | |
| RAD-QA-1 | E2e i axe za cijeli radni prostor, 4 širine, dva prozora | Graditelj | sve | |

- **Bočna traka je zadano prikvačena.** Samoskrivanje korisnik bira sam.
- **Najviše 4 dijela zaslona na velikim zaslonima, a 2 na manjima** (do 1250 px). Na 400 px nema podjele.
- **Student smije imati više svojih radova otvorenih za pisanje istodobno**, svaki u svojoj kartici ili dijelu zaslona, kao kartice u Chromeu.
- Granica iz §2 i dalje vrijedi: **isti** rad piše samo jedna ploča, a ostale ga samo čitaju.
- U ispitu je raspored zaključan.

## [ekrani/README.md](../ekrani/README.md)

- G88 Dimenzije
- G89 Širine
- G90 Jedna komponenta
- G91 Stabilan raspored
- Mjeri pomak tražilice, okidača i izbornika tijekom pretpregleda, učitavanja i praznog rezultata. Dopusti 1 CSS px za zaokruživanje. Nepomični pokazivač ne smije pokretati novi odabir kad se sadržaj promijeni.
- G92 Poravnanje
- G93 Interakcije
- G94 Stanja
- G95 Povratak
- G96 Pohrana
- Za svaki podatak odredi privremenu, lokalnu ili serversku pohranu, odjavu i drugu sesiju. Za serverske promjene provjeri ponovno čitanje, sukob, oporavak i dvostruko slanje. Na zajedničkom uređaju ne smije ostati dostupan tuđi sadržaj.
- G97 Regresije
- G98 Brzina
- G99 Lokalne provjere
- G100 Usporedivi podaci
- Zaključaj identifikator sintetičkog skupa, jezik, vrijeme, vremensku zonu, ulogu, temu i redoslijed. Isti identifikator vrijedi za obje strane samo ako su ti ulazi jednaki. Nikad ne objavljuj privatni prototip ili osobne podatke.
- G101 Utjecaj
- G102 Svi nalazi CI-ja
- G103 Trošak i modeli
- G104 Trajna odluka
- G105 Objavljena revizija
- Preuzmi iz @ductura/ui kontrole DeskSearch, DeskCategories, DeskToolbar i DeskChoices. Zadrži podatke i dozvole na ekranu. Pridruži deskMetrics korijenu popisa s data-view i data-tile. Definicije u packages/ui/src/components/list-controls/Desk.module.css određuju dodir 44 px, osnovni redak 52 px, razmak mreže 14 px i prilagodbu na 600 px. Dugačak tekst mora moći proširiti redak. U katalogu provjeri pet stanja po kontroli.

## [globalne-animacije/04_PROVJERE.md](../globalne-animacije/04_PROVJERE.md)

| ID | Kako isprobati | Što mora ostati istinito |
|---|---|---|
| G04 | Usporedi praznu, jednu i dugu listu, povratak iz detalja, promjenu grupe i uklanjanje fokusiranog retka. | Identitet, poredak tipkovnice i smislen fokus prate stvarni sadržaj. Samo vidljivi promijenjeni redci sudjeluju u preslagivanju. |
| G05 | Usred prijelaza opozovi pristup demo računu u testnom okruženju ili vrati simulirani odgovor bez prava. Ponovi s promjenom ustanove i izravnim URL-om. | Zabranjeni sadržaj nestaje odmah. Nema odgođene kopije, zaostalog fokusiranog sloja, ponovnog prikaza ni ispisa privatnih podataka u trag. |
| G06 | Otvori i zatvori izbornik, ploču i dijalog usred pokreta. Probaj Escape, klik izvan, ponovni klik te ugniježđeni dijalog gdje postoji. | Aktivna je samo dopuštena površina. Ispravni su fokus, zaključavanje pozadine, `aria-expanded` i povratak izvornom gumbu. Nakon zatvaranja nema nevidljive prepreke. |
| G07 | Promijeni širinu bočne trake do oba ruba, prijeđi na uski mobilni prikaz i otvori postojeći izlet. Ponovi na ruti bez zajedničke trake. | Nema dvostrukog pomaka glavnog dijela ili ovisnosti dijaloga o traci. Položaj cilja prati povećanje. U mirovanju traka ostaje jednaka početnom stanju. |
| G08 | Odgodi odgovor za 2 s, zatim zasebno vrati uspjeh, odbijanje i istek zahtjeva. Simuliraj stariji odgovor nakon novijeg. | Čekanje se vidi odmah. Prikazana je prava konačna poruka uz izvornu radnju. Nema lažnog uspjeha, skoka širine ili gubitka najnovijeg stanja. |
| G09 | Prekini postupak dok je prijelaz aktivan. Ponovi uz povratnu radnju koja ne uspije. Nakon 20 uzastopnih promjena promijeni rutu. | Nema naknadnog poziva, curenja promatrača, preostalih slojeva ili zaglavljene kontrole. Vraća se valjano stanje uz razlog. |
| G10 | Prođi četiri kombinacije sustava i profila iz tablice ispod. Promijeni postavku usred prijelaza i ponovi pri sporoj mreži. | U smanjenom načinu nema pomaka, odgode, zamućenja, glatkog skrolanja, vrtnje ni pulsa. Status i fokus ostaju jasni. |

- Pri 60 Hz na raspolaganju je oko 16,7 ms po kadru, pri 120 Hz oko 8,3 ms. To su vremenski okviri za pronalazak trzaja. Ne obećavaj brzinu osvježavanja na neizmjerenom uređaju. Pri usporenom CPU-u prvo ukloni zamućenje i suvišne slojeve. Kontrole moraju ostati upotrebljive.

| Provjera | Radnja i očekivani rezultat |
|---|---|
| G03a | Upiši upit, prijeđi preko opcije pa izađi. Izbor i pohrana ostaju isti. Potvrdi dodirom i tipkovnicom. Broj, filtrirani sadržaj i oznaka odabira odgovaraju. Čišćenje filtara čuva poredak. |
| G03b | Promijeni svaki dostupni raspored, sažmi skupine i rotiraj tablet. Brojke ostaju poravnane. Nema rezanja naziva, izlaska iz zaslona ni pokrivanja donje radnje. |
| G06a | U obje teme izmjeri kontrast početne i završne radnje na stvarnoj podlozi. U Mojim recenzijama zasebno provjeri „Predaj mentoru na pregled” i „Da, pošalji”. Otvaranje i odustajanje ne šalju zahtjev za predaju. |
| G06b | U izborniku „Više” otvori potvrdu odbacivanja skice. Tab i Shift+Tab ostaju u modalnoj potvrdi. Escape zadržava skicu i vraća fokus. Ponovi uz neuspjelo spremanje odgovora. |
| M07a | Iz proširenog rada vrati se na odabrani odlomak. Provjeri običnu rečenicu „Odlomak 2 dobro objašnjava primjer.” u općem komentaru. Cijeli tekst mora ostati vidljiv. |
| M07b | U testnom okruženju ukloni obrađeni zapis iz trenutačnog filtra nakon uspješne predaje. Povratak čuva upit i popis. Sljedeća recenzija ne smije se sama otvoriti. |

## [globalne-animacije/05_IZVORI_I_KOD.md](../globalne-animacije/05_IZVORI_I_KOD.md)

- [Linear · protokol koordinacije](https://linear.app/daniel77/document/protokol-koordinacije-agenata-ductus-i-lekta-40749fe0b6d2) i Ductus [AGENTS.md](https://github.com/danielrisavi77-create/Ductus/blob/d65b9dbdb8336fd70b5afc57845900af08f70bc5/AGENTS.md) · [CLAUDE.md](https://github.com/danielrisavi77-create/Ductus/blob/d65b9dbdb8336fd70b5afc57845900af08f70bc5/CLAUDE.md) · [STATE.md](https://github.com/danielrisavi77-create/Ductus/blob/d65b9dbdb8336fd70b5afc57845900af08f70bc5/STATE.md) · [ENGINEERING_SYSTEM.md](https://github.com/danielrisavi77-create/Ductus/blob/d65b9dbdb8336fd70b5afc57845900af08f70bc5/docs/ENGINEERING_SYSTEM.md) · [MULTI-ACCOUNT.md](https://github.com/danielrisavi77-create/Ductus/blob/d65b9dbdb8336fd70b5afc57845900af08f70bc5/docs/MULTI-ACCOUNT.md). Za vizualni ugovor i dokaz koristi [SESSIONS.md](https://github.com/danielrisavi77-create/Ductus/blob/d65b9dbdb8336fd70b5afc57845900af08f70bc5/docs/SESSIONS.md) odjeljke 6.2 i 6.5. Za značenja na ekranu provjeri [PRODUCT.md](https://github.com/danielrisavi77-create/Ductus/blob/d65b9dbdb8336fd70b5afc57845900af08f70bc5/docs/PRODUCT.md) i [DESIGN-SYSTEM.md](https://github.com/danielrisavi77-create/Ductus/blob/d65b9dbdb8336fd70b5afc57845900af08f70bc5/docs/design/DESIGN-SYSTEM.md).
- Lokalna pravila frontenda [AGENTS.md](https://github.com/ductura/Institution_front_web_chrome/blob/d408fdbcaf5149d351ff149dba8c96f43158f787/AGENTS.md) · [CLAUDE.md](https://github.com/ductura/Institution_front_web_chrome/blob/d408fdbcaf5149d351ff149dba8c96f43158f787/CLAUDE.md) opisuju stvarne putanje i razlike alata. U ovoj inačici `pnpm orch:overlap` i `pnpm orch:preflight` nisu dostupni u web-repozitoriju. Slijedi aktualni adapter i zabilježi što je preskočeno.
- [HomePage.tsx](https://github.com/ductura/Institution_front_web_chrome/blob/d408fdbcaf5149d351ff149dba8c96f43158f787/packages/app/src/host/student/home/HomePage.tsx) · [TasksDesk.tsx](https://github.com/ductura/Institution_front_web_chrome/blob/d408fdbcaf5149d351ff149dba8c96f43158f787/packages/app/src/host/student/home/TasksDesk.tsx) · [TasksDesk.module.css](https://github.com/ductura/Institution_front_web_chrome/blob/d408fdbcaf5149d351ff149dba8c96f43158f787/packages/app/src/host/student/home/TasksDesk.module.css). Odvoji zadržane retke od prvog prikaza. Prije zahvata već postoje `rise` od 260 ms, odgode po retku i `unfold` od 240 ms. Broj `.num` traje 400 ms, `.fill` jednu sekundu i `.emptyTick` 800 ms uz 300 ms odgode. U zahvaćenoj komponenti prikaži broj odmah, ograniči prikaz trajanja do roka i ne pokreći dugi crtež kvačice na svakom povratku. Očuvaj završni izgled.
- Priloženi HTML otvori lokalno za proučavanje redoslijeda i osjećaja pokreta. U njemu su namjerno pojednostavnjeni demo podaci, kalendar, lokalni model posljednjeg rada, spremanje nakon 600 ms i simulacija odgovora predaje nakon 510 ms. Te brojke ne smiju postati uvjet stvarnog spremanja ili predaje.

## [globalne-animacije/README.md](../globalne-animacije/README.md)

- Danielov dizajnerski paket „Globalne animacije” (12. 12. 2026). Polazište je odabrani prototip „Moji zadaci”; isti način reagiranja na dodir, promjenu odabira i povratak prenosi se kroz cijelu institucijsku web-aplikaciju. Ovaj paket **zamjenjuje jutarnju verziju** za zadatke DIZ-POKRET-1..6. Sadržaj je opis željenog rezultata i ne daje prava za spajanje, objavu ni nove ovisnosti.

- ID-evi koje izvor navodi rasponom: DIZ-POKRET-2, DIZ-POKRET-3, DIZ-POKRET-4, DIZ-POKRET-5, DIZ-POKRET-6.
