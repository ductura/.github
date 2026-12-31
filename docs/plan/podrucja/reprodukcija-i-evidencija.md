# Reprodukcija i evidencija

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

Kartice s ID-em, datotekama, uvjetom gotovosti, ovisnostima, kritičnošću, modelom i stanjem vodi [REPRODUKCIJA.md](../reprodukcija-i-editor/REPRODUKCIJA.md), skupine R1–R11 (sesija 13). Dok ta mapa nije na mainu, vrijedi donja tablica. Skupine R1–R11, poslovi R01–R36 i registarske stavke s crticom (R-194) tri su različite oznake.

## Prihvat po poslu

Mjerila „gotovo kad” za poslove R01–R36 stoje u [DIO 3](../MASTER-5-DIO-3-REPLAY-EVIDENCIJA.md); ovdje se ne prepisuju. Izvedba ide po karticama. Ta datoteka se ne briše dok svaki ID R01–R36 nije pridružen kartici ili odbačen s razlogom (`plan-pokrivenost`).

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
