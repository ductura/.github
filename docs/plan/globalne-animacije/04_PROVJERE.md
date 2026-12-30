# Provjere na stvarnom sučelju

Za sve uloge na postojećim i budućim ekranima primijeni [Sky Blue i Moje zadatke · v153, G81–G83](../DIZAJN-PRAVILA.md#7-popisi-izbornici-i-dijalozi-u-aplikaciji). Provjeri prvi ulazak, spremljeni prikaz, napredak i kontrast na računalu, tabletu i mobitelu. Starije snimke služe za provjeru funkcija i rasporeda.

Ovo su scenariji za buduću provedbu. Za svaki primjenjiv scenarij priloži stvarni rezultat na testiranom SHA. Nedostupnu provjeru označi **NEPROVJERENO** i navedi razlog. Kod nepostojeće kontrole navedi zašto se scenarij ne primjenjuje. Ne dodaj funkciju samo kako bi se mogao snimiti efekt.

## Uvjeti usporedbe

- Koristi iste sintetičke podatke, sat, vremensku zonu, temu, instalirane fontove, povećanje i položaj stranice prije i poslije promjene. Zabilježi OS, preglednik i DPR. Stvarni studentski radovi, imena, tokeni, adrese s parametrima za pristup i tajne ne ulaze u snimke, mrežne zapise ni izvještaje.
- Usporedi referentni tamni stolni prikaz 1363 × 936 CSS px, DPR 1. Dodatno probaj 1440 × 900 pri DPR 1 i 400 × 844 pri DPR 2, HR i EN, svijetlu i tamnu temu. Uključi rubnu širinu 320 CSS px, veći tekst, povećanje preglednika, dodir, tipkovnicu, Chromium i WebKit gdje ih okruženje podržava. Mobilna provjera s WebKitom ne dokazuje izvođenje na fizičkom iPhoneu.
- **Izgled** provjeri sa zaustavljenim animacijama na cijeloj stranici prije radnje i poslije smirivanja. Usporedi sa stvarnim početnim buildom. Promjena geometrije, bočne trake, teksta ili ikona traži objašnjenje.
- **Pokret** snimi odvojeno s uključenim animacijama u stvarnoj brzini. Snimi i prekid na približno pola puta. Za mjerenje koristi trag preglednika, vremena događaja i vidljivih promjena. Ne izvodi zaključak o glatkoći iz statične slike ili samo iz postavke trajanja u CSS-u.

## M · Moji zadaci

| ID | Radnja na sintetičkim podacima | Očekivani rezultat |
|---|---|---|
| M01 | Pripremi jedan otvoreni `rad` s rokom za 51 dan, dva nepredana zadatka s prošlim rokom, dva s rokom za 7 i 11 dana te 14 kasnijih. Vrijeme je fiksno, rok +7 dana uključiv. Otvori Sve. | Ukupno 19 jedinstvenih stavki. Vodeći rad je prikazan jednom. Preostale grupe imaju 2, 2 i 14 redaka. Ovaj tjedan daje 1, Rok prošao 2, Predano 0 i onemogućenu kontrolu. Ponovni dohvat istog skupa ne ponavlja ulaz. |
| M02 | Izaberi Ovaj tjedan → Rok prošao → Sve, zatim po kolegiju i natrag uz razmake 70–120 ms. Ponovi strelicama. Zatvori i otvori grupu kojoj je rok prošao. | Posljednja namjera pobjeđuje. Zaustavljeni popis odgovara čistom učitavanju s istim stanjem. Izbornik ostaje upotrebljiv, nema dvostrukog naslova ni retka. |
| M03 | Upotrijebi testni naslov „Čitanje izvora”. Upiši `citanje`, zatim upit koji nema rezultata. U kompaktnom prikazu pritisni Escape dvaput. Ponovi uz aktivni filtar. | Pretraga nalazi naslov. Brojevi slijede pretraženi skup. Prazno stanje nudi postojeći povratak. Prvi Escape čisti upit, drugi zatvara polje i vraća fokus. Filtar i poredak ostaju prema pravilima aplikacije. |
| M04 | Na običnom retku otvori upute, zatvori nakon 100 ms i odmah ponovno otvori. Odgodi odgovor. Ponovi s pogreškom pa ponovnim pokušajem. | Nema dohvata uputa prije prvog otvaranja. Isti se zahtjev dijeli, uspješan se rezultat ponovno koristi, neuspjeh dopušta ponavljanje. Zatvoren detalj nema dostupne skrivene kontrole. Kasni odgovor ne otvara zatvoreni redak. |
| M05 | Prikvači, poništi na pola puta, ponovno prikvači. Probaj šestu stavku, promjenu poretka postojećom tipkovničkom radnjom i uklanjanje. Ponovi dok je traka na mobitelu skrivena. | Svaka stavka postoji najviše jednom. Šesta ne dobiva potvrdu dodavanja. Stvarno odredište ostaje točno pri promjeni širine. Na mobitelu traka se sama ne otvara. |
| M06 | Otvori redom `obavijest`, `rad`, `zadatak` i `predano`, uz po jedan povratak. Dodaj dva započeta rada različitog roka. Provjeri srednji klik i Cmd/Ctrl + klik. | Obavijest vodi na obavijest, predani rad na potvrdu, ostali na radni prostor. Vodeći je najbliži započeti rad u prikazanom skupu. Zadržane su nativne poveznice. |
| M07 | Uđi iz sredine popisa, vrati se kroz povijest, ponovi naprijed i natrag. Ponovi nakon promjene širine i nakon što izvorni redak postane nedostupan. | Isti dostupan redak ostaje prepoznatljiv, uz postojeći filtar i poredak. Ne vraćaj fokus na nepostojeću kontrolu. Pri promjeni sesije nema traga sadržaju prethodne osobe. |
| M08 | Prođi sve postojeće korake predaje. Ispitaj grešku provjere, odbijeni odgovor, prekid veze, dvostruki klik, zatim zaseban uspješan pokušaj. Ponovno otvori potvrdu. | Nijedan korak nije preskočen. Za jedan pokušaj nema dvostrukog zahtjeva. Potvrda se javlja samo uz odgovarajući potvrđeni uspjeh i naglašava samo prvi put. Prikaz predanog prati stvarne podatke. |

## G · Zajedničke komponente i rizici

| ID | Kako isprobati | Što mora ostati istinito |
|---|---|---|
| G01 | Pokreni radnju dodirom, mišem, tipkovnicom te prekini pritisak skrolanjem. Provjeri dodirne površine uz susjedne ikone. | Odziv je vidljiv u prvom mogućem kadru, svakako ispod 400 ms. Mete su barem 44 × 44 CSS px bez preklapanja. Prsten fokusa 2 px s razmakom 2 px ostaje vidljiv. |
| G02 | Usporedi klik i držanje, uspjeh i odbijanje kopiranja, aktivaciju preko tipkovnice i dodir bez hovera. | Nema dvostruke radnje, trajno pritisnutog stanja ili kvačice za pogrešku. Čitač ekrana dobiva razumljivu promjenu jednom. |
| G03 | Brzo mijenjaj odabir, povećaj tekst na 115 i 130 %, promijeni jezik i orijentaciju. | Podloga odgovara stvarnoj širini odabira. Nema rezanja oznaka, horizontalnog pomaka cijelog dokumenta ni skoka pri prvom prikazu. |
| G04 | Usporedi praznu, jednu i dugu listu, povratak iz detalja, promjenu grupe i uklanjanje fokusiranog retka. | Identitet, poredak tipkovnice i smislen fokus prate stvarni sadržaj. Samo vidljivi promijenjeni redci sudjeluju u preslagivanju. |
| G05 | Usred prijelaza opozovi pristup demo računu u testnom okruženju ili vrati simulirani odgovor bez prava. Ponovi s promjenom ustanove i izravnim URL-om. | Zabranjeni sadržaj nestaje odmah. Nema odgođene kopije, zaostalog fokusiranog sloja, ponovnog prikaza ni ispisa privatnih podataka u trag. |
| G06 | Otvori i zatvori izbornik, ploču i dijalog usred pokreta. Probaj Escape, klik izvan, ponovni klik te ugniježđeni dijalog gdje postoji. | Aktivna je samo dopuštena površina. Ispravni su fokus, zaključavanje pozadine, `aria-expanded` i povratak izvornom gumbu. Nakon zatvaranja nema nevidljive prepreke. |
| G07 | Promijeni širinu bočne trake do oba ruba, prijeđi na uski mobilni prikaz i otvori postojeći izlet. Ponovi na ruti bez zajedničke trake. | Nema dvostrukog pomaka glavnog dijela ili ovisnosti dijaloga o traci. Položaj cilja prati povećanje. U mirovanju traka ostaje jednaka početnom stanju. |
| G08 | Odgodi odgovor za 2 s, zatim zasebno vrati uspjeh, odbijanje i istek zahtjeva. Simuliraj stariji odgovor nakon novijeg. | Čekanje se vidi odmah. Prikazana je prava konačna poruka uz izvornu radnju. Nema lažnog uspjeha, skoka širine ili gubitka najnovijeg stanja. |
| G09 | Prekini postupak dok je prijelaz aktivan. Ponovi uz povratnu radnju koja ne uspije. Nakon 20 uzastopnih promjena promijeni rutu. | Nema naknadnog poziva, curenja promatrača, preostalih slojeva ili zaglavljene kontrole. Vraća se valjano stanje uz razlog. |
| G10 | Prođi četiri kombinacije sustava i profila iz tablice ispod. Promijeni postavku usred prijelaza i ponovi pri sporoj mreži. | U smanjenom načinu nema pomaka, odgode, zamućenja, glatkog skrolanja, vrtnje ni pulsa. Status i fokus ostaju jasni. |

| Sustav | Ductura u profilu | Očekivanje za predložene prijelaze |
|---|---|---|
| Uobičajeno | `system` | Redovni način |
| Smanjeno | `system` | Odmah, 0 ms |
| Uobičajeno | `reduce` | Odmah, 0 ms |
| Smanjeno | `reduce` | Odmah, 0 ms |

## E · Editor i trag rada

| ID | Radnja | Očekivano |
|---|---|---|
| E01 | Piši brzo, slaži znak kroz IME, zalijepi odlomak, poništi i vrati izmjenu. Istodobno se mijenja status spremanja. | Sadržaj, odabir, kursor, povijest i događaji zapisivanja podudaraju se s početnim ponašanjem. Nema izmjene dokumenta zbog animacije. |
| E02 | U sintetičkom scenariju izazovi lokalno spremanje, mrežni prekid, povratak mreže, kasnu potvrdu stare inačice, konflikt i oporavak. | Lokalna trajnost i potvrda poslužitelja ostaju odvojene. Zastarjela potvrda ne proglašava noviji tekst sinkroniziranim. Pogreška je odmah dostupna. |
| E03 | Odaberi dvije primjedbe brzo jednu za drugom. Ponovi s vidljivim, udaljenim, zastarjelim i nepostojećim sidrom. | Istaknuti su samo zadnja valjana primjedba i stvarno mjesto. Vidljiv odlomak ne skače. Nema drugog pomicanja, nagađanja raspona i novih prava. |
| E04 | Otvori i zatvori postojeće panele na širokom i uskom prikazu, s aktivnom mobilnom tipkovnicom i odabranim tekstom. | Nema dodatnog pomaka osim nužnog izvornog rasporeda. Papir se ne skalira radi prijelaza. Fokus i mogućnost nastavka pisanja ostaju dostupni. |
| E05 | Usporedi iste događaje u reprodukciji i prikazu razlika prije i poslije vizualne izmjene. Testiraj pauzu, preskakanje i brzi prikaz. | Isti vremenski slijed, iste razlike i iste pauze. Ne interpoliraju se događaji, autorstvo ili statistika pisanja. |

## U · Cijela aplikacija

| ID | Prikaz i radnja | Očekivani dokaz |
|---|---|---|
| U01 | Nastavnik filtrira predaje, otvara rad, bira primjedbu i vraća se. Pokušaj spremanja ocjene završi odbijanjem. | Vidljivi izvor i povratak na isti rad. Odbijena ocjena nije prikazana kao zapisana. |
| U02 | Administrator uređuje ulogu, dobije odbijanje i ponovno pregleda redak. U drugom prikazu promijeni raspon agregata. | Ista osoba ostaje vidljiva, prikazana ovlast je potvrđena. Potisnute vrijednosti nikad se ne pojavljuju. |
| U03 | Operater čita stariji događaj tijekom 20 osvježavanja. Promijeni stanje jedne usluge u incident pa u oporavak. | Redak ostaje čitljiv. Promijenjeno stanje prepoznatljivo je tekstom odmah. Stabilni susjedi i ponovljena očitanja ostaju mirni. |
| U04 | Otvori obavijest i pokreni raspoloživu radnju s povratom. Pokušaj povrat tipkovnicom i simuliraj neuspjeh. | Jedna najava, točan broj, položaj prema aktualnom poretku i objašnjenje pri neuspjehu. |
| U05 | Pristupi javnoj stranici te provjeri postojeći simulirani tijek prijave, potvrđeni institucionalni ulaz i ekran bez ovlasti. | Nema izmišljene ustanove, dodatne odgode, ponovnog uvoda ili ostataka prethodnog sadržaja. Zabilježi je li AAI provjeren samo simulacijom. |

## Mjerenje i postojeći alati

Iz korijena odgovarajućeg web-repozitorija najprije potvrdi aktualne skripte i upute za lokalno testno okruženje. Primijeni potrebne provjere iz aktivnog ugovora. Primjeri za odabir i ponavljanje nakon promjene su u nastavku.

```sh
pnpm --filter @ductura/ui run test
pnpm --filter @ductura/app run typecheck
pnpm --filter @ductura/app run test
pnpm --filter @ductura/app exec playwright test e2e/editor-typing-latency.spec.ts
pnpm --filter @ductura/app run test:a11y
pnpm --filter @ductura/app run test:mobile
pnpm --filter @ductura/app run viz
pnpm --filter @ductura/catalog run test:visual
pnpm run typecheck
pnpm run tekst:lint
pnpm run test
pnpm run build
```

Postojeći `pnpm --filter @ductura/app run reference:report` pokreni uz propisane lokalne reference i preduvjete, uključujući `DUCTURA_REFERENCES` ako to i dalje traži aktualna konfiguracija. Ne osvježavaj očekivane snimke samo kako bi provjera prošla. Prototip sam po sebi nije skup početnih snimki stvarne aplikacije.

- Mjeri od ulaznog događaja do prvog stvarno prikazanog odziva. Odvojeno zabilježi trajanje prijelaza i vrijeme odgovora podatkovnog izvora. Usporedi p50 i p95, broj uzoraka i najlošiji primjer. Posebno zabilježi duge poslove, izgubljene kadrove, prisilne izračune rasporeda i podatke o uređaju.
- Pri 60 Hz na raspolaganju je oko 16,7 ms po kadru, pri 120 Hz oko 8,3 ms. To su vremenski okviri za pronalazak trzaja. Ne obećavaj brzinu osvježavanja na neizmjerenom uređaju. Pri usporenom CPU-u prvo ukloni zamućenje i suvišne slojeve. Kontrole moraju ostati upotrebljive.
- U pregledanoj verziji testa tipkanja CI traži p95 obrade izmjerenih događaja ispod 20 ms i najdulje poslove ispod 170 ms tijekom pisanja, 210 ms u pauzi, 200 ms pri lijepljenju i 340 ms za sliku. Provjeri oba opsega teksta, oko 15.000 i više od 30.000 riječi. Lokalni pragovi su trostruki. Izvijesti o stvarnim vrijednostima i uvjetima. Ne popuštaj pragove i ne izjednačuj lokalni prolaz s CI-jem.

## Dokaz u postojećem IZVJEŠTAJU

Zabilježi poveznicu na vizualni ugovor, repo, granu, puni base i testirani HEAD, način posluživanja, naredbe, rezultate i matricu uređaja. Priloži usporedbu referenca / prije / poslije, snimku redovnog i smanjenog načina, odstupanja po regijama i neizvedene provjere. Navedi koji su retci iz karte provjereni uživo, koje pokriva samo test zajedničke komponente i koji su ostali bez dokaza. Za preostalu razliku napiši jedan sljedeći korak i nositelja. Ne pretvaraj ovu tablicu u novi statusni registar.

## Otvorena stanja

Dopuna G03, G06 i M07 za [zajedničke obrasce](../DIZAJN-PRAVILA.md#7-popisi-izbornici-i-dijalozi-u-aplikaciji). U WEB-u iste provjere pokreni na zajedničkoj komponenti i na stvarnoj ruti za svaku primjenjivu ulogu. Uz postojeće širine uključi 390, 768, 1024 i 1440 CSS px te neposredno ispod i iznad prijeloma. Na 320 px provjeri najdulji naziv i otvorenu tipkovnicu. Zabilježi temu, širinu, način unosa, SHA i ishod. Odvoji simulaciju od fizičkog uređaja.

| Provjera | Radnja i očekivani rezultat |
|---|---|
| G03a | Upiši upit, prijeđi preko opcije pa izađi. Izbor i pohrana ostaju isti. Potvrdi dodirom i tipkovnicom. Broj, filtrirani sadržaj i oznaka odabira odgovaraju. Čišćenje filtara čuva poredak. |
| G03b | Promijeni svaki dostupni raspored, sažmi skupine i rotiraj tablet. Brojke ostaju poravnane. Nema rezanja naziva, izlaska iz zaslona ni pokrivanja donje radnje. |
| G06a | U obje teme izmjeri kontrast početne i završne radnje na stvarnoj podlozi. U Mojim recenzijama zasebno provjeri „Predaj mentoru na pregled” i „Da, pošalji”. Otvaranje i odustajanje ne šalju zahtjev za predaju. |
| G06b | U izborniku „Više” otvori potvrdu odbacivanja skice. Tab i Shift+Tab ostaju u modalnoj potvrdi. Escape zadržava skicu i vraća fokus. Ponovi uz neuspjelo spremanje odgovora. |
| M07a | Iz proširenog rada vrati se na odabrani odlomak. Provjeri običnu rečenicu „Odlomak 2 dobro objašnjava primjer.” u općem komentaru. Cijeli tekst mora ostati vidljiv. |
| M07b | U testnom okruženju ukloni obrađeni zapis iz trenutačnog filtra nakon uspješne predaje. Povratak čuva upit i popis. Sljedeća recenzija ne smije se sama otvoriti. |

Za izgled priloži snimku otvorenog stanja. Za fokus, spremanje i povratak priloži rezultat testa. Nepokriven slučaj ostaje otvoren. Provjere na oglednim podacima ne potvrđuju spremanje na poslužitelju.
