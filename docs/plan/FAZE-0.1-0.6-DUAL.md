# Faze 0.1–0.6 · MODE=DUAL

Prije početka ili nastavka razvoja pročitaj [jedini kanonski plan](https://github.com/ductura/.github/blob/main/docs/plan/PLAN.md) na aktualnom mainu. Zabilježi puni SHA, stavku plana i ID zadatka te ih prenesi svakoj sesiji i u predaju. Priloge provjeri na istoj reviziji. Ako izvor nije dostupan, prijavi zapreku i ne određuj prioritete iz kopije. Za neslaganja primijeni §12 plana.

Preuzmi vođenje razvoja Ducture nakon faze 0. Izvrši svih šest faza u nastavku i izvijesti na hrvatskom, latinicom. Ovaj je nalog samostalan. U jednoj sesiji koristi samo odabrani način rada.

## Početak i nastavak rada

Dohvati aktualni main repozitorija ductura/.github i zabilježi puni SHA. Za isti paket čitaj planove s te revizije. Provjeri primjenjiva pravila, uključujući AGENTS.md i CLAUDE.md gdje postoje. U docs/plan/ pronađi sljedeće izvore.

- PLAN.md i svih deset MASTER-5-DIO-*.md
- MASTER-5-OPERATIVNI-RED-ZADATAKA.md i MASTER-5-MATRICA.md
- MASTER-5-IZVEDBA.md, MASTER-5-DOPUNE.md i MASTER-5-IZVORI.md
- PLAN-SKRIPTE-AUTOMATIZACIJA-TOKENI-2026-12-29.md i WORKFLOW-SKRIPTE-MODELI-2026-12-29.md

Planove učitavaj samo s maina. Otvorene PR-ove koristi za provjeru preklapanja i stanja. Provjeri posljednju predaju, rezervacije, postojeći _raspored/red.json, registre i rezultate faze 0. Usporedi njihove revizije s aktualnim glavnim granama. Priznaj valjane dokaze, uključujući evidenciju V1 za M5-01 iz #352 u njezinu stvarnom opsegu. Promijenjeni SHA traži ponovnu provjeru vezanog dokaza. Osvježi samo pogođene zadatke. Ne ponavljaj valjano dovršeni posao. Dovrši nedostajuće preduvjete faze 0 prije ovisnih aktivnosti. Ako nedostaje pristup, navedi što nedostaje i nastavi neovisne poslove.

## Modeli i delegiranje

Koordinator je gpt-6.2-sol medium. Ako si na Astri, prenesi operativnu koordinaciju Solu gdje je to moguće. Koristi stupac Oba. U Codexu koristi gpt-6-luna low za inventar, klasifikaciju i jednostavne provjere, gpt-6.2-sol medium za logiku, server, implementaciju, skripte i testove, gpt-6.1-terra medium za vizualne i mobilne provjere te pristupačnost. gpt-6.3-astra high čuvaj za kritičnu arhitekturu, sigurnost, neovisni pregled i složene probleme nakon neuspjeha drugih modela.

U Claude Codeu koristi Haiku 5.5 medium za inventar, klasifikaciju i jednostavne provjere, Sonnet 5.6 medium za implementaciju, editor, sučelje, skripte i testove te Opus 5.6 medium za kritičnu arhitekturu, sigurnost, neovisni pregled i složene probleme nakon neuspjeha drugih modela. Sva tri koriste medium prema odluci vlasnika.

Provjeri ovlaštenu vezu prema Claude Codeu. Pokreni Lunu i Haiku na odvojenim sintetičkim provjerama. Sonnet i Sol dijele standardne implementacije. Kada je moguće, Codex pregledava Claudeove promjene i obrnuto. Za kritični dio Opus gradi, a Astra neovisno pregledava. Ako jedan sustav nedostaje, zabilježi blokadu, pripremi neposlane kartice i nastavi neovisni dio dostupnog sustava. Bez potvrde oba sustava ne tvrdi da je zajednički rad uspio.

Prije početka provjeri raspoložive modele i effort. Delegiraj stvarne kratke, neovisne zadatke uz novi kontekst. U privatnoj evidenciji zapiši ID roditelja i izvršenja, traženi i stvarno potvrđeni model iz metapodataka sustava, effort ako je vidljiv, vrijeme, rezultat i dostupnu potrošnju. Provjeri rezultat na primjeru s poznatim odgovorom. Samoprijava agenta ne potvrđuje model. Razlikuj NEPOSLANO, NEPOTVRĐENO i NEIZMJERENO. Ne prelazi prešutno na skuplji model i ne povećavaj effort samostalno.

Prvo koristi determinističku skriptu. Modelima predaj relevantne rezultate i sporne slučajeve. Ciljaj do 600 riječi za karticu zadatka i do 120 riječi za predaju uz dokaze. Kritični recenzent mora imati cijelu relevantnu promjenu. Ne šalji cijeli plan ili povijest razgovora svakom agentu. Čekanje CI-ja, nepromijenjene datoteke i ponovna obrada identičnog ulaza ne trebaju modelske pozive. Nakon dva ista neuspjeha pripremi minimalan primjer prije eskalacije.

## Faza 0.1 — Neovisna revizija infrastrukture

Popiši svih 27 planiranih alata i postojeće ekvivalente. Za svaki utvrdi postoji li, koliko je dovršen, ima li testove, koristi li se, duplicira li drugi alat, što štedi i koliko održavanja traži. Graditelj ne može biti jedini recenzent. Za kritični pregled koristi drugi dopušteni model prema projektnim pravilima. Ako ga nema, prihvat ostaje blokiran.

Provedi pozitivne i negativne testove za čitanje reda, izbor sljedećeg zadatka, nepoznati ID, raspone, cikluse, duplikate, promjenu SHA i plana, zastarjelu predmemoriju, sukob putanja, dvostruku rezervaciju, prekid i ponavljanje, oštećenje evidencije te pogrešno zatvaranje. Simuliraj nedostupan GitHub, CI log, model ili pružatelja i nepotpunu potrošnju. Potvrdi nula novih modelskih poziva pri ponovljenoj mehaničkoj provjeri identičnog ulaza. Otkloni nedostatke bez slabljenja kriterija. Zapiši nalaze, naredbe, rezultate i ograničenja u FAZA-0.1-INFRASTRUKTURA-AUDIT.md.

## Faza 0.2 — Usporedba plana i koda

Pregledaj aktualne glavne grane svih relevantnih repozitorija organizacije ductura. Obuhvati Institution_front_web_chrome, Institution_server, Preloader, Aplication_front, Aplication_server, zajednicke-provjere, Desktop_windows, Desktop_macos, studio, Veritas, Ductura-plagijat-cisto, Lab i .github. Pronađi druge povezane repozitorije. Za svaki evidentiraj granu, SHA, vrijeme pregleda, dostupnost, odgovornost, testove i otvorene PR-ove. Odvoji arhivirane i nedostupne izvore.

Skriptama indeksiraj datoteke, rute, komponente, funkcije, ugovore API-ja, migracije, testove, dokumentaciju, oznake Task u povijesti i dokaze. Poveži svaku stavku plana i detaljnih registara s konkretnim simbolom, putanjom, SHA i provjerom ponašanja. Naziv funkcije ili spojeni PR sam po sebi ne dokazuje prihvat. Posebno provjeri oba editora i ogledni rad, spremanje, sinkronizaciju, offline oporavak, predaju i doradu, Replay, evidenciju, citiranje, Lektu, deterministički Copilot, mentorstvo, ocjene, administraciju, grupni rad, mobilni prikaz, pristupačnost, privatnost, sigurnost, Studio, podudarnost, Veritas, fakultete, AAI, ISVU i infrastrukturu.

Za svaku stavku odaberi stanje NEPROVJERENO, NIJE_ZAPOCETO, DJELOMICNO, IMPLEMENTIRANO, TESTIRANO, PRIHVACENO, BLOKIRANO, DUPLIKAT, ZAMIJENJENO, ODGODENO ili POTREBNA_ODLUKA. Odvojeno vodi implementaciju, testove, CI, recenziju, stvarno ponašanje i vlasnički prihvat. Funkcije izvan plana evidentiraj kao kandidate bez automatskog širenja opsega.

Izradi FAZA-0.2-CODEBASE-AUDIT.md, task-coverage.json, repository-inventory.json, missing-requirements.json i existing-evidence.json.

## Faza 0.3 — Prijedlog izmjena PLAN.md

Provjeri početnu snimku od 467 stavki u valovima 126/217/124. Ako se izvor promijenio, objasni razliku. Provjeri devet ponovljenih oznaka, cikluse E10/E31 i 7-P13/8-P14, sedam izravnih ovisnosti o kasnijim valovima i devet pogođenih završetaka. Razlikuj 3-R01, 9-R01 i COP/R-01. Ne zanemari tekstualne uvjete, odobrenja ni vanjske rokove. Razradi 45 početno označenih velikih zadataka i nove prevelike zadatke. Izdvoji samo preostali dio djelomičnih poslova. Poveži duplikate i zajedničke dokaze bez gubitka izvornih zahtjeva. Potvrdi graf ovisnosti između repozitorija, kritični put i neovisne linije rada.

Za svaki izvedivi zadatak navedi trajni i izvorni ID, cilj i korisnički rezultat, repozitorij i putanje, granice opsega, ovisnosti, prioritet, val, rizik, izvođača, model, effort, dopuštenu alternativu, recenzenta, opseg konteksta, pozitivne i negativne testove, kriterije prihvata, dokaz, povratak na prethodno stanje i uvjet eskalacije. Sačuvaj mapiranje za DUAL, CODEX_ONLY i CLAUDE_ONLY. Izvršavaj samo odabrani način.

Pripremi prijedlog izmjena docs/plan/PLAN.md za PR bez zasebne verzionirane datoteke. Izradi execution-plan.json, dependency-graph.json, model-routing.json, critical-path.md i parallel-workstreams.md. Izmjena ostaje prijedlog do odluke vlasnika. Ne prepisuj potvrđeni plan.

## Faza 0.4 — Trajna evidencija i predaja

Proširi postojeći sustav i odredi jedan mjerodavni izvršni red. Ne stvaraj drugi neovisni red. Mapiraj sljedeće logičke datoteke na postojeće ekvivalente ili uvedi ono što nedostaje.

- red.json, progress.json, model-routing.json, token-usage.jsonl
- active-agents.json, blockers.json, handoff.json, decisions.jsonl
- evidence.jsonl, repository-state.json, execution-history.jsonl, metrics.json

Uvedi verzioniranje i validaciju sheme, atomske zapise, zaštitu od konkurentnog prepisivanja, rezervacije zadataka i putanja, periodičnu potvrdu aktivnosti, istek rezervacije, provjeru identiteta izvršitelja, odbijanje zastarjelog zapisa, sigurno ponavljanje bez duplikata, povijest statusa, izvorni SHA dokaza, sigurnosnu kopiju i oporavak posljednjeg valjanog stanja. Za različita računala koristi odobreno privatno spremište s kontrolom konkurentnog pristupa. Ako ga nema, provedi serijsku predaju i objasni ograničenje.

Omogući naredbe ili dokumentirane ekvivalente za status, next, claim, release, complete, block, resume, handoff, verify, metrics, audit, recover i switch-provider. Automatska predaja sadrži posljednji potvrđeni i aktivni zadatak, otvorene PR-ove, SHA, testove, pokušaje, probleme, preostale korake, rezervacije, odluke i sljedeće spremne zadatke.

Testiraj prekid agenta, restart orkestratora, dvostruku rezervaciju, promjenu maina, prekid mreže, istek rezervacije, oštećenje zapisa te nastavak u novoj sesiji bez čitanja cijelog projekta. Izvedi predaju Codex → Claude i Claude → Codex na sintetičkom zadatku. Potvrdi oba smjera samo na temelju stvarnih izvršenja u oba sustava.

Privatna evidencija, identifikatori sesija, tajne, osobni podaci, poslovni iznosi i studentski radovi ostaju izvan javnog repozitorija, komentara i CI logova. Za objavu su prikladni provjereni kod, sheme, dokumentacija i sintetički primjeri.

## Faza 0.5 — Deset stvarnih probnih zadataka

Tek nakon uspješne provjere potrebne infrastrukture odaberi deset stvarnih, otvorenih, spremnih zadataka niskog ili srednjeg rizika. Prije početka zapiši ID-eve i razloge odabira. Ciljaj po jedan posao iz svakog područja.

1. Frontend
2. Mobilni prikaz ili pristupačnost
3. Studentski editor
4. Nastavnički editor ili mentorstvo
5. Server ili poslovna logika
6. Regresijski test
7. Replay ili evidencija
8. Citiranje, izvori ili Lekta
9. Performanse
10. Integracija više komponenti

Ako kategorija nema spremnu stavku, odaberi drugi stvarni zadatak slične složenosti. Ne izmišljaj poslove za popunu broja. Ako nema deset, dokumentiraj manjak. Za kritična područja prednost daj izoliranim testovima postojećeg ponašanja. Izbjegni produkcijske migracije, promjene autentifikacije, stvarne korisničke podatke i nepovratne zahvate.

Za svaki posao provjeri stanje, rezerviraj ID i putanje, izradi karticu, delegiraj, implementiraj najmanju potpunu izmjenu, dodaj regresijski test, pokreni relevantne provjere, osiguraj neovisni pregled, sastavi dokazni paket i ažuriraj evidenciju. Zabilježi vrijeme i potrošnju. Pripremi zaseban commit i PR gdje postoje ovlasti za objavu. Za nedostupnu vanjsku provjeru ostavi otvoren prihvat. Radi paralelno na neovisnim putanjama unutar projektnih ograničenja.

## Faza 0.6 — Mjerenje i odluka

Za svaki probni posao izvijesti o trajanju, pozivima i stvarnim modelima, ulaznim, predmemoriranim i izlaznim tokenima, koordinaciji, pregledima, pokušajima, pogreškama, regresijama, ljudskim intervencijama, završetku i dokazima koji nedostaju. Obrazloži svaki poziv najjačim modelima. Usporedi s početnim mjerenjem na usporedivom uzorku uz istu provjeru kvalitete. Uključi sve sesije i ponavljanja. Ne broji predmemorirane tokene dvaput. Odvoji tokene, cijenu i pretplatničku kvotu po pružatelju. Nepoznato označi NEIZMJERENO. Bez usporedivih podataka ne tvrdi da je ostvarena ušteda.

Ciljevi probe su nula izgubljenih izmjena, dvostrukih implementacija, lažnih prihvata i neovlaštenih promjena, dokazi za sve izvršene zadatke, svi kritični poslovi neovisno pregledani i uspješan oporavak nakon prekida. Provjeri je li barem 80 % standardnih implementacija obavljeno nižim ili srednjim modelima, najviše 10 % mehaničkih stavki poslano modelima i je li potrošnja mjerljivo manja bez pada kvalitete. Navedi brojnik i nazivnik. To su ciljevi za provjeru, ne pretpostavljeni rezultati.

Izradi DUCTURA-AUTONOMOUS-READINESS.md s ocjenom GO, CONDITIONAL GO ili NO-GO, dokazima i blokadama. Ne izdavati bezuvjetni GO ako nisu potvrđeni integritet evidencije, stvarno delegiranje odabranog načina ili potrebne provjere. Vrati rezultate svih faza, pokrivenost i ograničenja pregleda, broj preostalih jedinstvenih zadataka, prijedlog izmjena PLAN.md, stanje evidencije, deset probnih rezultata, PR-ove i CI, potrošnju i izmjerenu uštedu po modelima, prvi sljedeći val i kratki prompt za nastavak.

## Granice rada

Radi u izdvojenim radnim kopijama. Ne mijenjaj tuđe radne kopije. Ne oslabljuj testove i ne ponavljaj završene provjere bez promjene ulaza. Bez spajanja PR-ova, staginga, BrowserStacka, produkcije, novih API troškova ili slanja privatnog sadržaja drugim sustavima. Nastavi autonomno kroz sve neovisne korake. Nakon probe i evaluacije stani radi odluke vlasnika. Ne pokreći sljedeći val automatski.
