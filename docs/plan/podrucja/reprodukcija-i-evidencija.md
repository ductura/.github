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

Iz DIO 3. Brojevi PR-ova i sesija (S01–S12) preneseni su iz izvora i nisu ponovno provjereni.

| ID | Posao | Gotovo kad | Sesija |
|---|---|---|---|
| R01 | Spojiti zelene dokazne PR-ove jedan po jedan po valovima dijela 1: web #3849, #3848, #3847, #3846, #3841, #3840, #3828, server #2188 prije klijenta. Popraviti crvene #3845, #3843, #3838, #3844 provjeriti. Svaki neovisan pregled na točnom SHA | Svaki PR zelen na ci-ok, odluka o spajanju zapisana, staging na istoj kombinaciji, nijedan dokazni PR ne čeka bez vlasnika i roka | S01, S08 |
| R02 | Sedamnaest vrsta događaja u postojećem logu radnji, nepromjenjive činjenice: tko, što, kada, sesija, poglavlje i odlomak, verzija sheme. Redoslijed bez rupa, potvrđeni prefiks loga, dvostruko vrijeme događaja i hibridni sat, R-132 i R-169 | Ogledni rad ima potpun log bez rupa u redoslijedu, test to dokazuje, zakašnjela promjena ne mijenja prošlost tiho, vrijeme uređaja i poslužitelja odvojeno prikazano | S12, S04 |
| R03 | Kartica sesije i aktivno vrijeme bez pauza: početak i kraj, trajanje, riječi od do, uređaj bez otiska uređaja. Nova sesija nakon 30 minuta mirovanja ili zatvaranja rada, sesija kraća od minute bez promjene ne prikazuje se kao sesija | Sesije oglednog rada točne, aktivno vrijeme ne broji pauze dulje od 5 minuta, klik na sesiju otvara karticu s događajima i replayom od te sesije, isto studentu i nastavniku | S12, S03 |
| R04 | Snimka na kraju sesije i nakon važnih događaja, predaja, deklaracija, komentar, veliki blok, i lanac otisaka snimka po snimka. Replay jednak snimci, R-73 | Tekst replaya u svakom trenutku jednak snimci tog trenutka, test dokazuje, nepodudarna rekonstrukcija zaustavljena s jasnom porukom, snimke čuvane kao razlika, ne cijeli tekst svaki put | S05, S12 |
| R05 | Faze rada nacrt, razrada, revizija, završna. Izvedene iz događaja ili ih student bira, Danielova odluka prije gradnje. Student ispravlja fazu, ispravak ostaje u logu | Danielova odluka zapisana prije gradnje, faze pokrivaju sve sesije oglednog rada, studentov ispravak vidljiv oboma, traka faza u sažetku zbraja se na ukupno vrijeme | S06, S12 |
| R06 | Offline log bez gubitka i duplikata: događaji se šalju kad se veza vrati, izvorni redoslijed studenta čuva se, kasni upisi označeni | Prekid veze usred pisanja, povratak veze, svi događaji prisutni jednom, redoslijed točan, stanje spremanja istinito u ljudskom jeziku | S03, S05 |
| R07 | Nemogući prijelazi zabranjeni tablicom dopuštenih prijelaza: predaja bez deklaracije, ocjena prije predaje, zatvaranje znaka bez objašnjenja. Neispravan zapis ne proizvodi zaključke, R-194 i R-203. Kvar loga vodi u najograničenije stanje, bez znaka i bez predaje dok se evidencija ne provjeri | Nedopuštena stanja spriječena testom, neispravna evidencija označena i ne prikazana kao potpuna, kvar loga nikad nije znak protiv studenta, neovisan pregled prošao | S12, S08 |
| R08 | Zadržavanje loga i pravila vidljivi prije predaje, R-49, R-117 i R-152, minimalni opseg evidencije EF-183, ograničeni pristup R-153. Ispravak bez prepisivanja, osporavanje zapisa GR-194, razdvajanje vrsta prigovora OC-245, verzija aplikacije i pravila uz predaju | Student prije predaje vidi što se čuva, koliko dugo i tko vidi, ispravak i osporavanje ostavljaju trag bez brisanja izvornika, čuvanje tijekom postupka radi, pravila zamrznuta uz predaju | S09, S12 |
| R09 | Sažetak nastanka u 30 sekundi, glavni novi posao: sesije, aktivno vrijeme, verzije, graf riječi po danima, faze, citati i izvori, komentari, deklaracija, znakovi za razgovor. Svaka tvrdnja link na trenutak u replayu, OC-49 sažetak uz rubriku | Nastavnik na mobitelu u 30 sekundi vidi oblik nastanka, brojevi iz loga, graf zbraja se na ukupno, svaka tvrdnja otvara točan trenutak, bez ocjene procesa, semafora i rangiranja | S12, S06 |
| R10 | Pet ključnih trenutaka i kronologija značajnih događaja, R-16, umjesto popisa svega. Početak, važne revizije, izvori, mentorstvo, predaja, ograničenja evidencije | Kronologija oglednog rada bez izmišljenih događaja, svaki trenutak link na replay, nastavnik i student vide istu kronologiju | S12, S07 |
| R11 | Čitanje u tri dubine: brzi pregled oko 30 sekundi, prošireni oko 2 minute, detaljna reprodukcija. Detalji iza klika, Samo bitno način za mobitel, malo skrolanja, natrag na vrh, tekstualna priča i tablica umjesto grafa za čitač ekrana, replay bez pokreta | Cijeli tok na 390 bez vodoravnog pomicanja, tipkovnica i čitač ekrana prolaze, kontrast AA, boja nikad jedini nositelj značenja, Daniel provjerio na telefonu | S06, S11 |
| R12 | Timeline dana: sesije kao blokovi širine po aktivnom vremenu, boja po fazi, markeri citat, komentar, deklaracija, znak, legenda, odabir razdoblja sužava sve prikaze, trake po poglavljima R-7. Duga pauza sažeta i označena brojem dana, dan bez sesije nije greška | Timeline oglednog rada točan, marker gumb najmanje 44 točke, odabir razdoblja na mobitelu dvama dodirima, poništi odabir vraća sve, cilj prvog korisnog prikaza sažetka 2 sekunde izmjeren | S02, S12 |
| R13 | Paritet pogleda studenta i profesora s dokazom: prekidač Pogled studenta i Pogled profesora, točno isti prikaz, poruka da skrivenih polja nema, R-6 dnevnik pristupa studentu | Test pariteta prolazi, drugi student ne vidi tuđi log, svako nastavnikovo otvaranje rada i procesa u dnevniku koji student vidi | S12, S10 |
| R14 | Što se ne bilježi i što log ne dokazuje uz svaki prikaz: druge kartice, cijeli ekran, kamera, svako slovo zasebno. Lijepljenje nije dokaz nepoštenja, uvoz nije dokaz tuđeg autorstva, diktiranje nije dokaz AI generiranja, nepoznata povijest nije dokaz nedopuštenog ponašanja | Tekst uz sažetak, timeline i izvoz, isti studentu i nastavniku, usklađen sa stvarnim ponašanjem aplikacije i obavijesti prije pisanja | S09, S06 |
| R15 | Rupa u logu označena kao nepoznato, R-61 praznine i razine dokaza, R-143 objašnjenje prekida bez nagađanja. Zabilježeno, potvrđeno, samoprijavljeno, izvedeno, nepotpuno, nepoznato i nepodržano odvojeno. Uvezeni rad nosi samo trag uvoza, TEH-51 | Rad s rupom i uvezeni rad prikazani kao nepotpuni, bez automatskog štetnog zaključka, rekonstrukcija označena kao zaključak, ne kao činjenica | S12, S09 |
| R16 | Kontrole replaya: play, pauza, brzine 0,5 do 4, korak natrag i naprijed po događaju, skok na sljedeći marker, scrubber velik za prst, markeri na traci, poveznica na trenutak. Replay pauzira kad se kartica preglednika sakrije, poštuje smanjeno kretanje | Kontrole rade na mobitelu i tipkovnicom, razmaknica play i pauza, strelice miču scrubber, skok na učitani trenutak 150 milisekundi izmjeren, replay nikad ne mijenja rad | S02, S12 |
| R17 | Skok iz markera, događaja, citata i komentara u točan trenutak, pauziran, s istaknutim događajem u popisu i povratkom u dokument. Podrijetlo konkretnih promjena R-79, slojevi R-74 | Klik na svaki marker oglednog rada pokazuje tekst kakav je tada bio, povratak u dokument 500 milisekundi izmjeren, poveznica na trenutak radi nakon ponovnog otvaranja | S12, S03 |
| R18 | Replay po poglavljima, klik na rečenicu skače na njezino nastajanje, pouzdano povezana rečenica, tvrdnja, citat, izvor, fusnota i zaključak. Središnja demonstracija: nastavnik odabere odlomak zaključka, klikne Pokaži nastanak ovog odlomka i vidi prvo pojavljivanje, ranije verzije, razvoj tvrdnje, izvore, promjene citiranja, komentar, odgovor, doradu, predanu verziju i ograničenja | Demonstracija prolazi cijela na oglednom radu na mobitelu i računalu, otvaranje povijesti odlomka 300 milisekundi izmjereno, nepovezana rečenica označena kao nepovezana, ne nagađa se | S12, S07 |
| R19 | Obrisani odlomci u povijesti, pregled obrisanog sadržaja prema ovlastima, vraćanje kao nova verzija, nikad prepisivanje loga. Alternativne verzije argumenta | Obrisani odlomak vidljiv u povijesti oboma, vraćanje stvara novu verziju, povijest i predana verzija nepromijenjene | S12, S05 |
| R20 | Diff po događaju, dvije sesije jedna ispod druge, dvije verzije, prije i poslije komentara. Dodano i obrisano istaknuto, riječi, citati dodani i uklonjeni. Usporedba dvaju studenata i s prosjekom razreda ne postoji | Usporedbe oglednog rada točne, brojevi se slažu s logom, nema poretka studenata ni usporedbe s razredom u sučelju ni API-ju | S12, S10 |
| R21 | Mentor petlja na timelineu do zatvaranja komentara: komentar, vrijeme do revizije, revizija, studentski odgovor, zatvaranje. Jedinstvena stanja prijedloga R-97, ovisnosti akademskog sadržaja R-150 | Cijela petlja vidljiva oboma na timelineu i u replayu, zatvoren komentar i dalje čitljiv, mentor ne mijenja studentov tekst tiho | S07, S12 |
| R22 | Citati i deklaracija kroz vrijeme: povijest izvora i citiranja, namjera citata, provjera u trenutku dodavanja, status izvora, promjena deklaracije vidljiva, prijedlozi prihvaćeni i odbijeni odvojeni, pomoćni načini unosa R-145 | Citat dodan, uklonjen i deklaracija promijenjena vidljivi kroz vrijeme oboma, izmišljen citat označen, pravi prolazi, diktiranje i čitač ekrana ne izgledaju kao blok | S07, S12 |
| R23 | Test vjernosti replaya kao blokada spajanja, uveden u prvom valu, puni prolaz u drugom valu: početni dokument i niz potvrđenih promjena prema konačnom stanju, rekonstrukcija evidencije prema rekonstruiranom stanju, usporedba teksta, strukture, identiteta, redoslijeda, citiranja, referenci, fusnota, oblikovanja, tablica, formula i privitaka. Zlatni logovi i invarijante | Test u CI, pad blokira spajanje, razlika znači da se rekonstrukcija ne prikazuje kao potpuno pouzdana, opterećenje 100 stranica, 200 sesija i 10.000 događaja izmjereno | S10, S12 |
| R24 | Događaji s filterima: čipovi po vrsti, brojači, pretraga po poglavlju i izvoru, grupiranje pisanja po sesiji, samo markeri, poništavanje filtera, izvoz događaja u CSV. Svaki događaj isti opis oboma, na hrvatskom, bez tehničkih kodova | Svaki filter i kombinacija daju točan popis na oglednom radu, brojači odgovaraju popisu, događaji po stranici od 50, gumb za skok u replay radi | S12, S10 |
| R25 | Log pristupa u istom timelineu: tko je gledao rad i proces, student vidi svaki pristup, potvrda osjetljive radnje OC-85. Pristup bez stalnih prava, opoziv pristupa ostavlja trag | Svako gledanje zapisano i vidljivo studentu, neovlašten pristup odbijen u API-ju i sučelju, dvije sintetičke ustanove izolirane | S09, S04 |
| R26 | Životni ciklus znaka odvojen u korake: detekcija, validacija signala, analiza, procjena, akcija. Nevalidiran signal student ne nosi, signal bez nazivnika nije nalaz. Tihi znak iz E32 ovdje dobiva životni ciklus, jedan vlasnik znaka S12 | Svaki korak zasebno testiran, nevalidiran signal ne dolazi nastavniku kao nalaz, neovisan pregled prošao, pošteni testni radovi bez znaka | S12, S08 |
| R27 | Razlozi i prag znaka: najviše četiri specifična razloga, istinita prema logu, test uklanjanja razloga. Prag velikog bloka i vrijeme revizije označeni kao nemjereni do pilot mjerenja, veliki blok s revizijom nije znak, premještanje vlastitog teksta nije znak | Razlozi provjereni prema logu na testnim radovima, blok s revizijom i vlastiti tekst bez znaka, prag u sučelju označen nemjeren, Danielova odluka o pragu i proračunu lažnih znakova zapisana prije pilota | S12, S10 |
| R28 | Objašnjenje studenta uz trenutak prije razgovora, izjava neslaganja, zatvaranje u dvije faze, prvo pogreška sustava. Nedovoljno evidencije treće stanje, suzdržavanje uz razlog | Student objašnjava isti zapis koji vidi nastavnik, zatvaranje s obrazloženjem ostaje u logu, nedovoljno evidencije ne prikazuje se kao krivnja | S07, S12 |
| R29 | Proračun lažnih znakova po kolegiju pauzira pravilo automatski, pauza vidljiva studentu i nastavniku. Negativne kontrole, lažan znak kao podatak, kartica pravila znaka i promjena pravila kao pravilnik s rokom isteka | Brzo trošenje proračuna na testnim podacima pauzira pravilo, pauza vidljiva oboma, promjena pravila ne vrijedi unatrag tiho | S12, S09 |
| R30 | Vlastita referenca studenta umjesto populacije, uobičajena varijacija pisanja, kanal unosa kao evidencija bez dijagnoze. Diktiranje, mobilno pisanje i čitač ekrana nisu blok | Diktiran i mobilno pisan testni rad bez znaka, referenca je studentova vlastita povijest, bez dijagnoze i bez usporedbe s razredom | S12, S11 |
| R31 | Provjera pravila kolegija iz loga bez ocjene studenta: AI razina, minimum, deklaracija, citati, rok. Red pregleda po roku i statusu, bez sumnje i rangiranja, nastavnik čita trenutak prije objašnjenja | Pravila provjerena na oglednom kolegiju, red pregleda bez poretka po sumnji, ocjena se ne izvodi iz procesa i ostaje u Merlinu | S07, S06 |
| R32 | Pitanja usmene obrane iz loga, student ih vidi unaprijed, svako s replay poveznicom, priprema i vježba obrane na odvojenoj kopiji R-63, rubrika odvojena od procesa | Pitanja iz pravog loga oglednog rada, svako otvara točan trenutak, student vidi ista pitanja prije obrane, vježba ne mijenja predani rad | S07, S12 |
| R33 | Razgovor bez krivnje, postmortem oblik, pitanje uz konkretan trenutak, odgovor studenta točku po točku s replay poveznicom, zatvaranje s obrazloženjem i dokaznim standardom zaključka | Cijeli razgovor na oglednom slučaju vidljiv oboma, zaključak nosi obrazloženje i poveznice, žalba u sučelju radi | S07, S09 |
| R34 | Potpisana potvrda predaje s lancem otisaka, zaključavanje predane verzije R-96, provjera podudarnosti predane verzije. Daljnje pisanje nova je verzija, predani log se ne mijenja | Potvrda s vremenom i otiskom, predana verzija nepromjenjiva testom, novija lokalna verzija očuvana i odvojena, dvostruka predaja odbijena | S04, S12 |
| R35 | Izvoz JSON i PDF s offline provjerom bez Ductura poslužitelja, prijenosni dokaz i manifest rada, odabrani dijelovi evidencije, podrška institucionalnom izlasku. Oblik izvoza odlučuje Daniel prije gradnje. Izvoz uz dodatnu potvrdu i trag u dnevniku po E33, PR #3701 i server #2150 | Izvoz sadrži isti log koji vide student i nastavnik, offline provjera prolazi i pada na izmijenjenom paketu, svaki izvoz u dnevniku pristupa, Danielova odluka o obliku zapisana | S04, S09 |
| R36 | Procjena procesa odvojena od ocjene: refleksija studenta uz proces, pregled nakon predaje bez krivnje, dosje nastanka. Ocjena se ne izvodi iz procesa, nema ocjene procesa ni fitnessa studenta | Refleksija i dosje vidljivi oboma, nijedan broj procesa ne ulazi u ocjenu, rubrika i proces odvojeni u sučelju i izvozu | S06, S07 |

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
