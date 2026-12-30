# Master 5.0 · Kako iz plana doći do prihvaćenog rada

Prijedlog za odluku vlasnika · 30. prosinca 2026. · Samo plan razvoja aplikacije

[467 dodjela](MASTER-5-MATRICA.md) · [Dopune i automatizacija](MASTER-5-DOPUNE.md) · [Tri prompta](MASTER-5-ORKESTRATOR.md) · [103 planska izvora](MASTER-5-IZVORI.md)

**Preporuka je zadržati deset dijelova Mastera i ispraviti operativni red prije masovne dodjele.** Prvi rezultat koji vrijedi pokazati fakultetu jest rad koji student može nastaviti nakon prekida, predati u točno odabranoj verziji i dobiti natrag na doradu bez gubitka. Reprodukcija, izvori i ocjena moraju pratiti tu istu verziju. Broj spojenih promjena ne mjeri nijedan od tih ishoda.

## Što vrijedi kad se planovi razilaze

[PLAN.md](PLAN.md) određuje prijelaz nakon spajanja #336, dok [Master](DUCTURA-MASTER-PLAN-5.0.md) još nosi oznaku prijedloga. Za raspored koristiti Master 5.0, potvrđene odluke vlasnika i detaljne kriterije iz njegovih priloga. Starije planove čuvati za detalje. Kad je odluka proturječna, izdvojiti samo sporni kriterij za vlasnika. Ovaj prilog ne mijenja ovlasti ni status prihvata. Datumi u strateškim dokumentima označavaju kontrolne točke. Po #344 i #345 rad napreduje po ovisnostima. Vanjske uvjete, najraniji dopušteni početak i stvarne rokove zadržati.

Osnova su spojeni planski dokumenti i povezane odluke u ductura/.github između 17. i 30. prosinca prema vremenu Zagreba, do snimke 895ce0ba. U užem razdoblju 29. i 30. prosinca to su #332, #334, #336, #337, #338, #340, #342, #343, #344, #345 i #349. Otvoreni prijedlozi, implementacije, promjene ovisnosti i CI popravci nisu izvor novih odluka. Ovo je pregled planova. Za tvrdnju o ponašanju aplikacije treba zaseban dokaz.

## Red razvoja i izlazni kriteriji

| Korak | Prvo napraviti | Što mora biti dokazano prije nastavka |
|---|---|---|
| 0. Usklađivanje | M5-01 pa M5-02. Paralelno pripremiti M5-13, M5-15, M5-17, M5-38 i vlasničku odluku M5-31. | Popis verzija, izvor svakog dokaza i neriješena pitanja. Bez odluke M5-31 nema tvrdnje 40/40. |
| 1. Ulaz i pripadnost | M5-03 do 06, FAK-1 do 28, ARH-S7. Prvo razriješiti identitet, zatim uloge i prikaz. | Dvije sintetičke ustanove s istim nazivima, promjena studija, dva fakulteta i zajednički kolegij. Pogrešna ustanova ne dobiva pristup. Ručna potvrda studija vrijedi do mjerodavnog ISVU podatka (#297). Simulacija ostaje jasno označena. |
| 2. Pisanje i predaja | M5-07 do 20, E04, E05, 5-M22 i SP01 do 18 prema matrici. | Odbijanje, prekid, ponovno slanje i restart. Ostaju puni lokalni tekst, jedna potvrda, nepromijenjena predana verzija i mogućnost nastavka. Odjava uklanja pristup na dijeljenom uređaju. Povrat kopije zasebno dokazati. |
| 3. Cijeli nužni tok | M5-21 do 40. Uskladiti studentski i nastavnički prikaz s oglednim radom. Prije vidljive promjene provjeriti odobren uzor. | Svih deset scenarija prolazi na istoj kombinaciji verzija. Svih 40 stavke imaju vlastiti dokaz ili otvorenu blokadu. Prikaz predaje tek poslije potvrde. Dorada otvara radnu kopiju i čuva prethodnu predaju. |
| 4. Akademski rad | E01–E34, C01–C38, 3-R01–36, 5-M01–50 i 6-M01–40 po izvornom valu. Razvijati dostupne dijelove usporedno s koracima 1–3. | Jedan referentni rad prolazi uređivanje, provjeru izvora, pregled, prijedlog, povrat, ponovnu predaju i ocjenu. Provjeriti kratki rad, rad od 100 stranica i tehnički rad. Na telefonu obuhvatiti tipkovnicu, rotaciju, prekid i povrat fokusa. |
| 5. Fakultetska proba | Samo sintetički podaci do posebnog odobrenja. Uključiti nastavnika, studenta i administratora. | Mjerenje vremena do prve predaje i pregleda, broja intervencija podrške i svih izgubljenih ili dvostrukih radnji. Gubitak rada, pogrešna verzija ili pristup tuđem radu zaustavljaju probu. |
| 6. Pravi pilot | Proći puni popis iz [dijela 10](MASTER-5-DIO-10-SIGURNOST-POUZDANOST.md) zajedno s dijelovima 7–9. | Zasebna provjera ugovora, DPIA, postavki obrade, odobrene prijave, izvoza, brisanja, povrata, vježbe incidenta i neovisnog testa s ponovnom provjerom. Sažetak ovdje ne zamjenjuje nijednu stavku. Vlasnik odlučuje o aktivaciji. |
| 7. Širenje | Nakon dokaza koristi proširivati pakete fakulteta, Studio, analitiku i distribuciju. | Za svaki smjer unaprijed odrediti korisnički ishod, mjerenje prije i poslije, trošak podrške i povratak na staro. Pitanja cijene i ugovora ostaju vlasniku. |

## Ispravci koji mijenjaju redoslijed

Izvor ima 126, 217 i 124 retka po valovima, ali samo 458 različitih kratkih oznaka. U matrici 3-R01 do 3-R36 znače Replay, a 9-R01 do 9-R09 poslovni dio. R-01 u nalazu Copilota, R-1 u starijem registru i 3-R01 nisu zamjenjivi. Prefiks služi povezivanju, bez preimenovanja izvora.

| Problem | Predloženo rješenje i kontrola |
|---|---|
| E10 traži pravilo E31, E31 traži E10 | G-AI je pisana matrica dozvola 0–3 iz dijela 2. Nakon nje E10 provjerava 0 bez pomoći, 1 Lektu i 2 prijedloge bez pisanja. Za 3 testirati blokadu. G-AI3 je vlasnikova odluka o pružatelju i trošku prije E31. Ako je odbijena, 3 ostaje zaključana i opseg se izričito evidentira. |
| 7-P13 i 8-P14 čekaju jedan drugoga | 7-P11 → 8-P14 početni popis obrada → 7-P13 nacrt s dodatnim uvjetom 7-P20. Odvojiti početak od mišljenja i konačnog prihvata. |
| 7-P21 i 7-P48 čekaju 7-P08 iz trećeg vala | Pripremiti zabranu treniranja i vježbu incidenta odmah na sintetičkim primjerima. Usklađenje s konačnim DPA ostaje otvoreno. |
| U02 čeka SP23, SP28 čeka SP26 | Pripremiti registar i rokove prije probe. U02 zatvoriti tek uz 7-P13 i SP26. SP29 i SP30 isprobati ranije, ponoviti nakon konačne politike. |
| Z04 čeka 9-R08, P07 čeka N16, I03 čeka T04 | Odvojiti pripremu od obveze. Ne naručivati, ugovarati ni prijavljivati prije odgovarajuće odluke. |
| Opisne veze nisu pouzdane | M5-15 prethodi M5-05. M5-13 prethodi M5-07. Predloženi red M5-32 → 33 → 34 → 35 → 36 čuva uvjet M5-17. Prije M5-39 zaključiti i 37 i 38. 3-R01 preuzima postojeće dokaze. M5-40 provjerava svih prethodnih 39. |
| Timovi | G-IP zahtijeva IP-4 → IP-12a → IP-8. Dva autora upisuju tekst, poništavanje jednog čuva izmjenu drugoga. Provjeriti prije prvoga zajedničkog pisanja i grupnog ocjenjivanja. |

Sedam izravnih veza prema kasnijem valu utječe na devet završetaka kad se uključe posredne veze. Strelice u matrici pokazuju posljedicu zadržavanja tih uvjeta. Ne pomiču početak niti dopuštaju rad s pravim podacima. Formalna provjera pokriva izdvojene ID-eve i navedene dopune. Slobodni tekst uvjeta mora ostati na kartici.

## Jedan posao, više provjera

| Nositelj dokaza | Povezane stavke | Što se dodatno provjerava |
|---|---|---|
| M5-13 | SP01, OS-1, E04 | Odbijeno slanje, prekid vidljiv u evidenciji, povrat na telefonu bez duplikata |
| M5-07, 08 i 09 | SP03, 08 i 04 | Svaki događaj ima zaseban rezultat. Restart nije dokaz za prekid veze. |
| M5-10 | SP06, 5-M22 | Novija lokalna verzija ostaje, potvrda pripada odabranoj reviziji |
| M5-11 | SP13, 5-M47 | Ista ustanova s pogrešnom ulogom i druga ustanova s istom ulogom |
| M5-19 | SP09, SP39, U07 | Odvojiti tehnički povrat, cjelovitost i operativnu odgovornost |
| U01, U02, U05, U06 | SP43, SP26, SP46, SP40 redom | Jedna narudžba ili nacrt, odvojene potvrde opsega, izvedbe i ponovne provjere |
| E14, E26, E27, E30 | 5-M17, 5-M09, 5-M11, 5-M29 | Usporedba prije i poslije, sidro komentara, odluka o prijedlogu, trag promjene ocjene |

Unutar dijelova 7 i 8 zadržati vlasnika iz dijela 7. Povezati 8-P12 s 7-P03, 8-P13 sa 7-P49, 8-P14 sa 7-P13 te 8-P30 i 8-P31 s provjerama 7-P45, 7-P46 i 7-P44. Oznake C16 i C23 u poslovnim odlukama ne povezivati automatski s istoimenim zadacima citiranja.

U registru reprodukcije i editora na pregledanoj verziji postoji 1.921 redak. Stanje je IMA 183, DIO 684, NEMA 1.033 i NEJASNO 21. Drugo polje, odluka, sadrži 1.325 UVESTI, 526 SPOJENO, 68 IZVAN i 2 NE. Ne zbrajati registar s 467 stavki. Za svaku vezu čuvati ID izvora, ciljni ID, preostalu razliku i dokaz. SPOJENO u polju odluke ne potvrđuje prihvat proizvoda. Po #329 prvo provjeriti već evidentiranih 11 cijelih i sedam djelomičnih stavki.

## Kako se stariji planovi uklapaju

- **Uloge i fakulteti** (#208, #232, #258–262, #266, #285–286, #290, #297). Za 91 stavku iz #208 prvo provjeriti vezu s arhitekturom. Prema #285 preostaju provjera uvođenja S7 i odgođeni R6. Ne obnavljati cijeli projekt. Fakultet izvođač određuje pravila zajedničkog kolegija. Testirati prijelaz, dvojezični sažetak i esej prema smjernicama za seminar.
- **Editor i Replay** (#209, #218, #247–248, #255–257, #263, #293, #302, #314–329). Zadržati jedinstveni ogledni rad i predloške za studenta i mentora. Usporediti samo neprovedene dijelove. Diktiranje u aplikaciji pripada oznaci „Upisano u Ducturi”. Ukinuti prag za upisani i nepoznati unos prema #280–284. Ritam opisuje proces. Rupa u zapisu mora se vidjeti, bez automatske presude. Član vidi zajednički plan dok je u timu, bivši član samo zapise iz razdoblja članstva.
- **Lekta, citiranje i pravila** (#215–216, #250, #275, #277–278, #289). Predana verzija zadržava tadašnji stil citiranja i oblikovanje. Na radnoj kopiji ispitati promjenu pravila. Za #277 zasebno potvrditi svih šest pilot-tema, uključujući nedovršene module i prijavljenu statistiku. Usporediti jedan citat u dvije verzije istoga izvora. Nedostupnost Lekte ne smije onemogućiti pisanje.
- **Copilot** (#200, #308, #330, #332, #334). Deterministička jezgra, hrvatski paket s osam glavnih vrsta i 33 podvrste, zatim ustanova i pravila zadatka. Isti ulaz i verzija daju iste najviše tri kartice bez mreže. Nepoznata vrsta dobiva opća pravila. RAZ-9 izdvojiti od jezgre. Povratne informacije bez teksta rada i zasebne odluke o dopuštenju. Modeli koji razvijaju aplikaciju ne ulaze u studentski Copilot.
- **Podudarnost i izvori** (#228–229, #283, #289, #309). Hrčak i Dabar dijele katalog metapodataka. Odvojiti mogućnost pronalaska zapisa od dopuštenja uporabe sadržaja. Po D-346 ograničiti ponovnu provjeru istog rada na razmak od pet minuta. Nema slanja u tuđu bazu bez pisane suglasnosti fakulteta. Nalaz mora pokazati odlomak i izvor, uz mogućnost osporavanja.
- **Podaci i izračuni** (#310–312). Poslije probe, uz najraniji početak iz #312, prvo CSV i Excel, zatim povezana tablica. Na jednom primjeru ponoviti čišćenje, izbor postupka, ljestvice, hipoteze, opis uzorka, otvorene odgovore, prilog i primjer za nastavu. Nastavnik na istoj verziji dobiva iste brojke i graf. Odvojiti od osnovnih tablica E20.
- **Studio i radni prostor** (#207, #210, #221–223, #239–244). Prvo izričit prijenos odabranog sadržaja iz lokalne bilježnice, s izvorom i zaštitom od ponavljanja. Zatim bogatiji tekst, zvuk, analiza pogreške, crteži, veze i kartice po odobrenom redu. AI za crteže ostaje zasebna odluka o obradi. Slobodno slaganje radnog prostora nakon vrata 3. Samostalni editor i 50 ideja iz #217 ne otvarati kao paralelni pilot.
- **Izbor jezika** (#349). Zadržati postojeći jezik za svaki modul dok mjerenje na stvarnom scenariju ne pokaže usko grlo. Za eventualni Rust ili drugi runtime usporediti jednak rezultat, p95, memoriju, veličinu paketa i održavanje. Sintetička petlja ne određuje migraciju aplikacije.

## Dodjela modela

| Profil i broj | Samo Codex | Samo Claude | Zajedno | Granica |
|---|---|---|---|---|
| P · 17 | L low | Ha medium | L low | Provjera dokaza i dijagnostika. Odluke o integraciji ostaju vlasniku. |
| D · 143 | L low | Ha medium | L low | Izvadak iz odobrenog materijala i popis nedostajućih činjenica. Bez odluke ili slanja. |
| U · 89 | S medium | Sn medium | Sn medium | Sučelje i ponašanje editora |
| B · 12 | S medium | Sn medium | S medium | Logika, neprivilegirani alati i testovi |
| V · 32 | T medium | Sn medium | T medium | Vizualna provjera i pristupačnost. Ručni dokaz daje osoba. |
| K · 127 | A high | O medium | O medium | Samo kritična promjena nakon pripreme. Neovisan pregled u zajedničkom načinu radi A high. |
| H · 47 | osoba | osoba | osoba | Vlasnik, ovlašteni stručnjak ili stvarni korisnik |

L = `gpt-6-luna`, S = `gpt-6.2-sol`, T = `gpt-6.1-terra`, A = `gpt-6.3-astra`. Ha = Claude Haiku 5.5, Sn = Claude Sonnet 5.6, O = Claude Opus 5.6. Za sva tri vrijedi medium prema odluci vlasnika. Ova odluka ima prednost nad starijim zadanim postavkama modela u #347. Prije prve dodjele utvrditi stvarni ID, dopušten napor i pristup za svaku ulogu. Alias ne jamči verziju. Ako nema odgovarajućeg modela, blokirati samo taj posao i predložiti zamjenu. Način rada vrijedi samo uz odobrenje pripadajuće politike modela. Ne zaobilaziti stroža pravila projekta.

**Orkestrator** je S medium u Codexu i zajedničkom načinu, Sn medium u Claudeu. Ako je početni razgovor već na Astri, poslati jednu kratku predaju koordinatoru S i ne vraćati mu rutinski promet. Bez mogućnosti izbora modela prikazati ograničenje. Za K najprije deterministička provjera, zatim L ili Ha za izdvajanje nepoznatog. S ili Sn može pripremiti izoliran primjer. Tek potvrđena kritična promjena ide A ili O. Prema #347 za pregled K potreban je drugi odobreni model. Ako u odabranom sustavu takav pregled nije dostupan, prihvat ostaje blokiran. Za ostale poslove recenzent je zaseban S ili Sn, u zajedničkom načinu drugi sustav. Ista sesija ne prihvaća svoj rezultat.

Pri dodiru prijave, ovlasti, ugovora, migracije, tajni, predaje, evidencije, izmjene ocjene ili pravila repozitorija primijeni K bez obzira na početni profil. D i H nikad ne stječu ovlast potpisivanja. Za 45 oznaka ∗ prvo ograničiti posao na jednu provjerljivu tvrdnju. Primjerice M5-10 prvo dokazuje izbor verzije na poslužitelju, zatim očuvanje novije lokalne kopije i na kraju potvrdu na uređaju. Svaki dio ima zaseban dokaz. Nakon dva neuspjela pokušaja istog uzroka proslijediti samo minimalni primjer i konkretno pitanje.

## Potrošnja i koordinacija

Dopuna nakon početnog pregleda izvora. Za dijelove 3–10 koristiti usklađene kontrolne točke iz #339 i #340. Za mjerenje, potvrdu modela i neovisnu recenziju primijeniti [workflow iz #347](WORKFLOW-SKRIPTE-MODELI-2026-12-29.md). Prvi posao u načinu OBA obuhvaća samo alate i provjeru delegiranja. Popis od 103 izvora ostaje povijesna snimka prije tih dopuna.

1. Jedan red i jedan koordinator. Ključ rezervacije čine ID, dio zadatka i verzija plana. Prije delegiranja rezervirati i zahvaćene putanje. U odvojenim okruženjima samo koordinator zapisuje rezervacije. Bez zajedničkog zapisa odvojene sesije rade serijski ili na unaprijed razdvojenim popisima. Po #320 najviše dva nedovršena posla po liniji, za editor do četiri uz različite datoteke i dokaz koristi. Bez mjerenja krenuti s dva.
2. Skripta učitava promjene od zadnje provjere, izvorne retke, preduvjete i već prikupljene dokaze. Predmemorija ovisi o verziji plana, izvoru, dopuštenju i SHA. Bez promjene nema poziva modelu. Najprije iskoristiti postojeći odabir iz #320. Specifikacije za preostale alate su u dopunama.
3. Početna kartica cilja do 600 riječi, povrat do 120 riječi uz poveznice. Predati samo cilj, granice, izvor, prethodnike, uređaj, negativan primjer i dokaz. Ne prenositi povijest razgovora. Kritični pregled uvijek dobiva punu relevantnu promjenu. Nema rezanja testa zbog uštede.
4. Odvojeno bilježiti zahtijevani i potvrđeni model, ulazne, predmemorirane i izlazne tokene, ponavljanja, trajanje, prihvaćene rezultate i ponovno otvorene stavke. Ne zbrajati predmemorirane tokene dvaput. Nepoznato ostaje neizmjereno. Po pružatelju usporediti potrošnju po prihvaćenoj stavci iste vrste i udio jakih poziva. Cilj od najviše 10 % spornih zapisa proslijeđenih modelu vrijedi za mehaničku obradu. To nije procjena uštede tokena.
5. Prekinuti ponavljanje kad su ulaz i pogreška isti. Javiti se vlasniku samo za odluku, promjenu rizika ili završnu predaju. Bez automatskog prelaska na plaćeni API, pokretanja vanjskih servisa ili slanja privatnog sadržaja drugom sustavu.
