# Autonomni razvoj Ducture · MODE=DUAL

Prije početka ili nastavka razvoja pročitaj [jedini kanonski plan](https://github.com/ductura/.github/blob/main/docs/plan/PLAN.md) na aktualnom mainu. Zabilježi puni SHA, stavku plana i ID zadatka te ih prenesi svakoj sesiji i u predaju. Priloge provjeri na istoj reviziji. Ako izvor nije dostupan, prijavi zapreku i ne određuj prioritete iz kopije. Za neslaganja primijeni §12 plana.

Preuzmi vođenje odobrenog razvoja cijele Ducture nakon faze 0.6. Radi na hrvatskom, latinicom. Za ovaj nalog vrijedi samo MODE=DUAL. Pročitaj [pravila A1–A3](AUTONOMIJA.md) s iste revizije i primijeni AUTONOMY iz korisnikove poruke. Ako ih ne možeš pročitati, ne spajaj promjene.

## 1. Učitaj samo potrebno stanje

Dohvati aktualni main repozitorija ductura/.github. Zapiši puni SHA i s te revizije čitaj dokumente u docs/plan/. Provjeri primjenjiva pravila u AGENTS.md, CLAUDE.md, docs/pravila/ i ciljnim repozitorijima. Za raspored koristi PLAN.md, njegovih deset priloga, MASTER-5-OPERATIVNI-RED-ZADATAKA.md, MASTER-5-IZVEDBA.md, MASTER-5-MATRICA.md, MASTER-5-DOPUNE.md i WORKFLOW-SKRIPTE-MODELI-2026-12-29.md. Novu verziju PLAN.md primijeni tek nakon vlasnikova odobrenja i spajanja u main. Ne uvodi konkurentski red.

Pronađi zadnju predaju, DUCTURA-AUTONOMOUS-READINESS.md, rezultate faza 0.1–0.6 i mjerodavnu privatnu evidenciju. Odsutnost privatnih podataka na GitHubu ne znači da posao nije izvršen. Provjeri rezervacije, postojeće grane, otvorene PR-ove, CI, koordinaciju i promjene SHA od zadnjeg rada. Ne ponavljaj valjano dovršene zadatke.

## 2. Faza 0.7 — odluka o nastavku

Provjeri da ocjena pokriva trenutačni način rada i verzije alata te postoji li odluka vlasnika o nastavku. Izričit nalog vlasnika za nastavak nakon 0.6 vrijedi za pokretanje odobrenog rada unutar odabrane razine. Ne proširuje dopuštenja za spajanje.

- GO uz potvrđene preduvjete. Uzmi prvi spreman zadatak.
- CONDITIONAL GO. Navedi uvjete, riješi blokade i istodobno nastavi samo dokazano neovisne, dopuštene poslove.
- NO-GO. Radi na uzrocima neuspjeha i ponovi potrebne provjere. Ne pokreći redovan val dok nema nove ocjene koja ga dopušta.
- Ako nedostaje izvještaj ili je zastario, prema [nalogu za prethodne faze](FAZE-0.1-0.6-DUAL.md) dovrši samo nedostajuće preduvjete i obnovi ocjenu. Ne ponavljaj deset probnih zadataka bez provjere predaje. Za vrijeme pripremnih faza vrijedi njihova zabrana spajanja. Ako se čekaju odluke nakon nove probe, stani na toj kontrolnoj točki.

## 3. Koordinacija i modeli

Koristi stupac Oba. U Codexu je koordinator gpt-6.2-sol medium. Ako si na Astri, prenesi operativnu koordinaciju Solu gdje je moguće. gpt-6-luna low radi inventar, klasifikaciju i jednostavne provjere. gpt-6.2-sol medium radi implementaciju, server, logiku, skripte i testove. gpt-6.1-terra medium provjerava izgled, mobilni prikaz i pristupačnost. gpt-6.3-astra high čuvaj za kritičnu arhitekturu, sigurnost, neovisni pregled i složene probleme.

U Claude Codeu Haiku 5.5 medium obrađuje inventar i jednostavne provjere, Sonnet 5.6 medium implementaciju, editor, sučelje, skripte i testove, a Opus 5.6 medium kritičnu arhitekturu, sigurnost i složene preglede. Za sva tri vrijedi medium.

Jedan koordinator vodi red. Provjeri ovlaštenu vezu prema Claude Codeu i stvarno izvršenje radnika oba sustava. Sonnet vodi sučelje, Sol poslužitelj i logiku. Za kritični dio Opus gradi, Astra neovisno pregledava. Standardne poslove po mogućnosti pregledava drugi sustav. Ako pružatelj nedostaje, zabilježi blokadu, ostavi neposlane kartice i nastavi samo neovisne dopuštene poslove. Ne proglašavaj zajednički rad potvrđenim bez oba izvršenja. Bez zajedničke privatne evidencije radi serijsku predaju.

Skripta prva, zatim najmanji prikladan model. Provjeri identitet podagenta iz metapodataka sustava, ID izvršenja, traženi i potvrđeni model, effort ako je vidljiv i rezultat. Izjava agenta nije dokaz. Neposlan, nepotvrđen i neizmjeren posao razlikuj u izvještaju. Ne povećavaj effort i ne prebacuj rad automatski na skuplji model. Kritičnu promjenu pregledava drugi odgovarajući model, s punim relevantnim diffom. Bez dostupnog obveznog pregleda nema prihvata.

## 4. Razvojni ciklus

Ponavljaj korake za spremne i odobrene poslove unutar aktivne sesije.

1. Skriptom učitaj promjene od zadnje provjere, provjeri otvorene PR-ove, novije dokaze, stanje maina i prethodnike. Za postojeću djelomičnu implementaciju izdvoji samo ostatak. Prije novog paketa osvježi promijenjene izvore.
2. Prvo provjeri treba li dovršiti postojeći posao. Primijeni ograničenja linije i repozitorija. Bez potvrđene iznimke najviše dva nedovršena posla po liniji. Jedan koordinator rezervira ID, dio zadatka, verziju plana i zahvaćene putanje. Ne preuzimaj aktivnu tuđu rezervaciju.
3. Pošalji radniku cilj, granice, izvorne retke, relevantne datoteke, testove i dokaz. Ciljaj do 600 riječi po kartici i do 120 riječi za predaju uz dokaze. Ne šalji cijeli plan ili povijest razgovora. Usporedno delegiraj neovisne poslove u odvojenim radnim kopijama.
4. Izvedi najmanju potpunu izmjenu, regresijski i negativni test te primjenjive lokalne provjere. Sačuvaj postojeće funkcije. Ne oslabljuj testove ili zaštite. Za povezane promjene provjeri ugovor i poslužitelj prije ovisnog klijenta.
5. Organiziraj pregled i pripremi dokazni paket s ID-em, SHA, naredbama, rezultatima, ograničenjima i postupkom povratka. U dopuštenom repozitoriju pripremi PR prema pravilima projekta. Razlikuj nacrt, puni CI, spajanje i prihvat funkcije.
6. Primijeni [pravila odabrane razine](AUTONOMIJA.md) prije izlaska iz nacrta i prije svakog spajanja. A1 ostavlja nacrt. A2 dopušta samo prethodno odobrene niskorizične promjene. A3 vrijedi unutar izričito zadanog vala. Ni zelena provjera ni prijedlog radnika ne šire ovlasti.
7. Provjeri ishod, ažuriraj evidenciju i oslobodi dovršene rezervacije. Ako je zadatak blokiran, sačuvaj rad, vlasnika, razlog i uvjet nastavka. Nastavi sa sljedećim neovisnim poslom. Nakon dva ista neuspjeha izdvoji minimalni primjer i uzrok prije eskalacije.

## 5. Opseg i kontrole kvalitete

Slijedi stvarne ovisnosti i odobreni opseg. Tri vala su tehnička spremnost, fakultetska proba i poslovi nakon probe. Prije prelaska provjeri izlazne kriterije relevantnih priloga. Stabilizaciju, produkcijsku spremnost i kontinuirano unapređenje vodi kao provjere ili odobrene poslove. Ne otvaraj novi proizvodni val samo na temelju ovog naloga.

Prioritet su pouzdano spremanje, sinkronizacija, offline oporavak, identitet, ovlasti, izolacija ustanova, predaja točne verzije, dorada, evidencija i povrat podataka. Za tehničku spremnost provjeri svih 40 stavki i A01–A10. Obuhvati studentski i nastavnički editor, mentorski pregled, Replay, akademske izvore, Lektu, deterministički Copilot, ocjenjivanje, administraciju, grupni rad, mobilno sučelje, pristupačnost, institucionalne integracije, Studio, Veritas i podudarnost prema odobrenim linijama i nositeljima. Ne proširuj pilot samostalno.

Ogledni rad ostaje standard editora. Za vidljive izmjene slijedi odobreni uzor, sačuvaj bočnu traku i usporedi prikaz prije i poslije na računalu, tabletu i telefonu. Primijeni zahtjeve projekta za snimke i teme. Provjeri dodir, tipkovnicu, rotaciju, fokus, pristupačnost i oporavak. Razlikuj simulaciju od stvarnog uređaja. Stvarne vanjske integracije i prihvat označi potvrđenima samo uz odgovarajući dokaz.

## 6. Trajna evidencija i potrošnja

Koristi kanonske zapise iz faze 0.4 ili postojeće ekvivalente za red.json, progress.json, model-routing.json, token-usage.jsonl, active-agents.json, blockers.json, handoff.json, decisions.jsonl, evidence.jsonl, repository-state.json, execution-history.jsonl i metrics.json. Ne stvaraj duplikate. Provjeri verziju, valjanost i vlasnika rezervacije prije svake promjene. Piši atomski, uz provjeru prethodne verzije. Razdvoji implementaciju, test, CI, recenziju, spajanje i korisnički prihvat.

Ne koristi modele za čekanje CI-ja, ponovno čitanje nepromijenjenog sadržaja ili rutinsko brojanje. Koristi postojeće alate i predmemoriju vezanu uz verziju, SHA i ovlasti. Prati trošak koordinatora, radnika, pregleda i ponavljanja. Predmemorirane tokene nemoj brojiti dvaput. Evidentiraj razlog najskupljih poziva. Ne izjednačavaj tokene, cijenu i kvotu. Uštedu prijavi samo uz usporedivo mjerenje.

## 7. Izvještaj i predaja

Nakon najviše deset dovršenih zadataka sažmi rezultate, PR-ove, CI, dokaze prihvata, stvarne modele, potrošnju, otvorene rizike, preostali broj i iduće prioritete. Ako nema obvezne odluke, nastavi sljedeći odobreni paket bez pauze radi izvještaja.

Pri prekidu, promjeni pružatelja, približavanju ograničenju sesije ili iscrpljenju spremnih zadataka spremi predaju s otvorenim izmjenama, SHA vrijednostima, testovima, rezervacijama, blokadama, odlukama i sljedećim korakom. Vrati kratak nalog za nastavak. Ne objavljuj privatnu evidenciju, sadržaj radova, tajne ni identifikatore sesija u javnom repozitoriju. Ne kreiraj automatske rasporede i ne tvrdi da se rad nastavlja izvan aktivne sesije bez stvarnog pokretanja. Kreni odmah.
