# Reprodukcija i evidencija

Prenesene odluke, pravila i preostale stavke: [reprodukcija-i-evidencija-odluke.md](reprodukcija-i-evidencija-odluke.md).

Jedini plan za područje 2. Sažetak i pravila su ovdje, a red posla i vrata u [PLAN.md](../PLAN.md). Editor je u [editor.md](editor.md).

## Cilj

Nastavnik i student iz istog zapisa vide kako je rad nastao. Središnja radnja je „Pokaži nastanak ovog odlomka”: prva pojava, ranije verzije, izvori, komentar, odgovor, revizija, predana verzija i ograničenja dokaza.

## Pravila

1. Zapis je dokaz o tome kako je rad nastao, ne dokaz krivnje. Nema postotka AI-ja, postotka sličnosti kao presude, ocjene procesa, ljestvice, usporedbe s prosjekom ni redanja po sumnjivosti. Odluku donosi čovjek. (DIO 3; [PLAN-REPRODUKCIJA-I-EDITOR](../PLAN-REPRODUKCIJA-I-EDITOR.md) §2)
2. Student vidi isto što i nastavnik, u istom trenutku, bez skrivenih polja. (DIO 3)
3. Nema nadzora zaslona, drugih kartica, kamere ni tipkovnice izvan editora, sirovog zapisa tipki za nastavnika, toplinske karte klikova ni stilometrije kao znaka. (DIO 3)
4. Svaki znak je razlog za razgovor, ne presuda. Praznina u zapisu piše se kao nepoznato, a neispravan zapis ne daje zaključke. Kvar evidencije nije znak protiv studenta. (DIO 3)
5. Riječi u minuti, pauze i ritam ostaju nastavniku kao opis bez zaključka; student vidi isto i obavijest to kaže (D-334). Ritam se čuva uz rad i briše s njim, rok čuvanja određuje fakultet, fakultet ga može isključiti, student ga sam ne briše (D-338). Odluke 24. 12. 2026., [Ductus#2077](https://github.com/danielrisavi77-create/Ductus/issues/2077#issuecomment-8032729952).
6. Pravilo znaka ne uključuje se bez mjerenja. Do tada je prag označen kao neizmjeren. (DIO 3)
7. Ciljevi brzine (sažetak 2 s, skok na učitan trenutak 150 ms, povijest odlomka 300 ms, povratak u dokument 500 ms) mjere se, ne obećavaju. U CI postaju obvezni tek nakon mjerenja. (DIO 3)
8. Novi izgled Daniel prvo vidi kao uzorak. (PLAN-REPRODUKCIJA-I-EDITOR §2)
9. Ne gradi se drugi reproduktor. Postojeća osnova je ReplayView, pisaća sesija, evidencija sesije, dnevnik radnji na poslužitelju i usporedba verzija. (DIO 3)

## Granica s editorom i vlasništvo

Editor drži površinu pisanja, a ovo područje dokaz iza nje. Tihi znak je E32, izvoz dokaza E33, brisanje i zadržavanje E34. Ovdje su životni ciklus znaka, provjera izvoza bez mreže i pravila zadržavanja u zapisu. Jedan posao ima jednog vlasnika. Glavni upravljač reprodukcije i `evidence-session.ts` ima jednog aktivnog vlasnika. Poslužitelj i ugovor idu prije klijenta koji o njima ovisi.

## Vanjski vremenski žig

Odluke od 27. 11. 2026. ([ISTR-2-TSA](../ISTR-2-TSA.md) §8; Daniel ih je prepustio orkestratoru), stavka M3.9a. Žig dolazi **poslije pilota**, jer ga [DIO 3](../MASTER-5-DIO-3-REPLAY-EVIDENCIJA.md) izričito odgađa (radna odluka orkestratora); odluke O-1 do O-5 vrijede kad se bude radio.

| # | Odluka |
|---|---|
| O-1 | FINA nije u pilotu; dodaje se kao treći TSA uz DigiCert i Sectigo kad postoji obrt ili je FPZG ugovorna strana. |
| O-2 | Nema rezervnog TSA-a. Dan bez valjanog žiga daje alarm i zapisanu prazninu, a idući dan žigosa se isti potpis. |
| O-3 | Korijenski certifikati fiksirani su u repou i mijenjaju se samo kroz PR. |
| O-4 | Ponovni pokušaji s eksponencijalnim odmakom unutar dnevnog prozora, svaki s novim nonceom. |
| O-5 | Uz `.tsr` (`certReq = true`) spremaju se posrednički i korijenski certifikat te CRL ili OCSP iz trenutka žiga. |
| O-6 | Žigosaju se bajtovi cijele potpisane bilješke, nakon usklađivanja zapisa na poslužitelju. |

## Ne gradi se sada

Nakon prvog plaćenog pilota, i to uz Danielovu odluku: reprodukcija grupnog rada po autoru iznad kartice doprinosa, tehnička reprodukcija formula, crteža i koda iznad jezgre editora, sat uživo s reprodukcijom, anonimni zbirni prikazi fakulteta i dekanova vremenska crta, arhivski paketi i xAPI, Caliper, C2PA, PREMIS, vanjsko vremensko sidrenje, slijepo drugo čitanje, popis trenutaka i ostale istražene funkcije izvan jezgre.

## Redoslijed

Pravilo od 29. 12. 2026.: nema datumskih rokova; radi se po redoslijedu, ovisnostima i valovima. Kao cilj ostaju samo 15. 1. 2027. (tehnička provjera) i 22. 2. 2027. (proba pilota) (radna odluka orkestratora).

1. Temelj povjerenja: registarske stavke R-194, R-203, R-73, R-61, dokazni PR-ovi po valovima, test vjernosti kao kočnica spajanja.
2. Zapis i sesija: 17 vrsta događaja, kartica sesije i aktivno vrijeme, snimka i lanac hasheva, zapis bez mreže, faze rada, zadržavanje.
3. Sažetak i vremenska crta: sažetak za 30 sekundi, ključni trenuci, tri dubine čitanja, dnevna crta, jednak prikaz; „Pokaži nastanak ovog odlomka” radi u osnovnom obliku.
4. Reprodukcija: mobilne kontrole, skok iz oznaka, poglavlja i rečenice, obrisani odlomci, razlike, mentorova petlja, navodi i izjava kroz vrijeme, potpun test vjernosti.
5. Događaji, znak, razgovor i izvoz: filtri, zapis pristupa, životni ciklus znaka, objašnjenje studenta, pitanja za obranu, potpisana potvrda, izvoz s provjerom bez mreže.
6. Generalna proba na mobitelu i računalu, zamrzavanje za probu na fakultetu, samo nužni popravci.

Nakon toga samo popravci i izmjerena poboljšanja; prag znaka kalibrira se tijekom i nakon pilota.

## Popis zadataka

Kartice s ID-em, datotekama, uvjetom gotovosti, ovisnostima, kritičnošću, modelom i stanjem vodi [REPRODUKCIJA.md](../reprodukcija-i-editor/REPRODUKCIJA.md), skupine R1–R11 (sesija 13).. Skupine R1–R11, poslovi R01–R36 i registarske stavke s crticom (R-194) tri su različite oznake.
Opis prikaza, faza i testova stoji u [prilogu s razradom](reprodukcija-i-evidencija-razrada.md).

## Prihvat po poslu

Mjerila „gotovo kad” za poslove R01–R36 stoje u [DIO 3](../MASTER-5-DIO-3-REPLAY-EVIDENCIJA.md); ovdje se ne prepisuju. Izvedba ide po karticama. Ta datoteka se ne briše dok svaki ID R01–R36 nije pridružen kartici ili odbačen s razlogom (`plan-pokrivenost`).

Poslovi po ID-u (`3-` označava DIO 3; vezu na kartice dodaje sesija 26):

- **3-R01** Spojiti zelene dokazne PR-ove jedan po jedan po valovima dijela 1
- **3-R02** Sedamnaest vrsta događaja u postojećem logu radnji, nepromjenjive činjenice
- **3-R03** Kartica sesije i aktivno vrijeme bez pauza
- **3-R04** Snimka na kraju sesije i nakon važnih događaja, predaja, deklaracija, komentar, veliki …
- **3-R05** Faze rada nacrt, razrada, revizija, završna
- **3-R06** Offline log bez gubitka i duplikata
- **3-R07** Nemogući prijelazi zabranjeni tablicom dopuštenih prijelaza
- **3-R08** Zadržavanje loga i pravila vidljivi prije predaje, R-49, R-117 i R-152, minimalni opseg …
- **3-R09** Sažetak nastanka u 30 sekundi, glavni novi posao
- **3-R10** Pet ključnih trenutaka i kronologija značajnih događaja, R-16, umjesto popisa svega
- **3-R11** Čitanje u tri dubine
- **3-R12** Timeline dana
- **3-R13** Paritet pogleda studenta i profesora s dokazom
- **3-R14** Što se ne bilježi i što log ne dokazuje uz svaki prikaz
- **3-R15** Rupa u logu označena kao nepoznato, R-61 praznine i razine dokaza, R-143 objašnjenje …
- **3-R16** Kontrole replaya
- **3-R17** Skok iz markera, događaja, citata i komentara u točan trenutak, pauziran, s istaknutim …
- **3-R18** Replay po poglavljima, klik na rečenicu skače na njezino nastajanje, pouzdano povezana …
- **3-R19** Obrisani odlomci u povijesti, pregled obrisanog sadržaja prema ovlastima, vraćanje kao …
- **3-R20** Diff po događaju, dvije sesije jedna ispod druge, dvije verzije, prije i poslije komentara
- **3-R21** Mentor petlja na timelineu do zatvaranja komentara
- **3-R22** Citati i deklaracija kroz vrijeme
- **3-R23** Test vjernosti replaya kao blokada spajanja, uveden u prvom valu, puni prolaz u drugom …
- **3-R24** Događaji s filterima
- **3-R25** Log pristupa u istom timelineu
- **3-R26** Životni ciklus znaka odvojen u korake
- **3-R27** Razlozi i prag znaka
- **3-R28** Objašnjenje studenta uz trenutak prije razgovora, izjava neslaganja, zatvaranje u dvije …
- **3-R29** Proračun lažnih znakova po kolegiju pauzira pravilo automatski, pauza vidljiva studentu i …
- **3-R30** Vlastita referenca studenta umjesto populacije, uobičajena varijacija pisanja, kanal …
- **3-R31** Provjera pravila kolegija iz loga bez ocjene studenta
- **3-R32** Pitanja usmene obrane iz loga, student ih vidi unaprijed, svako s replay poveznicom …
- **3-R33** Razgovor bez krivnje, postmortem oblik, pitanje uz konkretan trenutak, odgovor studenta …
- **3-R34** Potpisana potvrda predaje s lancem otisaka, zaključavanje predane verzije R-96, provjera …
- **3-R35** Izvoz JSON i PDF s offline provjerom bez Ductura poslužitelja, prijenosni dokaz i …
- **3-R36** Procjena procesa odvojena od ocjene

## Prihvat i izlaz

Nastavnik na mobitelu i računalu otvara predan ogledni rad, za 30 sekundi vidi sažetak nastanka, sesije i oznake na vremenskoj crti, odabere odlomak zaključka i vidi njegov nastanak; student vidi isto. Praznina se prikazuje kao nepoznato, neispravan zapis ne daje zaključke, pošten ogledni rad nema znaka, a izvoz se provjerava bez mreže (skraćen se odbija).

Izlaz je jedan zapis: verzije i kombinacija SHA-ova, rezultat testa vjernosti i cijelog toka, Danielova provjera na mobitelu, R01–R36 po poslu, popis P0, zapreke s vlasnikom i rokom, prošao ili nije prošao ogledni tok, odluka o probi. Nema ukupnog postotka ni tvrdnje da je prag izmjeren.

## Glavni rizici

| Rizik | Poslovi koji ga drže |
|---|---|
| Netočna rekonstrukcija prikazana kao pouzdana (RSK-06) | R04, R17, R18, R23 |
| Nepotpuna evidencija prikazana kao potpuna (RSK-07) | R07, R15 |
| Lažan znak na poštenom radu | R26–R30 |
| Skriveno polje ili različit prikaz | R13, R25 |
| Izgubljeni ili udvostručeni događaji bez mreže | R02, R06 |
| Pristup bez traga ili curenje među ustanovama | R25 |
| Sažetak izmišlja zaključke | R09, R10 |
| Opseg od 204 istražene funkcije proguta jezgru od tridesetak | R01 |
| Stvarni podaci studenata prije DPIA, pravila zadržavanja i penetracijskog testa | R08 |
| Ogledni podaci prodani kao dokaz | cijelo područje |

## Otvoreno (odlučuje Daniel)

| # | Pitanje | Prije čega | Izvor |
|---|---|---|---|
| 1 | Faze rada izvode se iz događaja ili ih student bira? | R05 | DIO 3, LOGOVI-REPLAY §13 |
| 2 | Potvrda konačnog prikaza reprodukcije | R09 | DIO 3 |
| 3 | Prag velikog bloka, vrijeme revizije, proračun lažnih znakova po kolegiju i tko odobrava uključivanje pravila znaka | pilota | DIO 3, LOGOVI-REPLAY §13 |
| 4 | Zadržavanje zapisa nakon ocjene po ugovoru ustanove; DPIA i GDPR papiri (za ritam vidi pravilo 5) | R08 i stvarnih podataka | DIO 3 |
| 5 | Oblik izvoza: PDF, JSON ili oboje, s manifestom | R35 | LOGOVI-REPLAY §13 |
| 6 | Proračun i termin penetracijskog testa na zamrznutoj verziji | stvarnih podataka | DIO 3 |
| 7 | Opseg grupne i tehničke reprodukcije | nakon plaćenog pilota | LOGOVI-REPLAY §13 |
| 8 | Javna tvrdnja jedinstvenosti traži provjeru tržišta i patenata | prije svake takve tvrdnje | LOGOVI-REPLAY §13 |

## Izvori koje ovaj plan zamjenjuje

`MASTER-5-DIO-3-REPLAY-EVIDENCIJA.md`, `PLAN-REPRODUKCIJA-I-EDITOR.md` (dijeli ga s editorom), `LOGOVI-REPLAY-PLAN-IMPLEMENTACIJE.md` (uključujući prilog s 204 funkcije), `LOGOVI-PROCES-RADA.md`, `LOGOVI-REPLAY-ISTRAZIVANJE.md` i `ISTR-2-TSA.md`. Popis svih datoteka je u [POPIS-PLANOVA.md](../POPIS-PLANOVA.md). Nijedna se ne briše dok `scripts/plan-pokrivenost.mjs` ne dokaže da su svi ID-evi i odluke preneseni ili odbačeni s razlogom.
