# Poslužitelj, infrastruktura i CI: odluke, pravila i preostale stavke

Doslovno preneseni retci s odlukama, pravilima i otvorenim pitanjima te retci s ID-evima kojih nije bilo u planu. Područje: [posluzitelj-infrastruktura-i-ci.md](posluzitelj-infrastruktura-i-ci.md). Ostali tekst dokumenta nije ovdje; ostaje u izvoru. Stanje u kodu nije provjereno.

## [FAZE-0.1-0.6-CLAUDE_ONLY.md](../FAZE-0.1-0.6-CLAUDE_ONLY.md)

- PLAN-SKRIPTE-AUTOMATIZACIJA-TOKENI-2026-12-29.md i WORKFLOW-SKRIPTE-MODELI-2026-12-29.md
- Prvo koristi determinističku skriptu. Modelima predaj relevantne rezultate i sporne slučajeve. Ciljaj do 600 riječi za karticu zadatka i do 120 riječi za predaju uz dokaze. Kritični recenzent mora imati cijelu relevantnu promjenu. Ne šalji cijeli plan ili povijest razgovora svakom agentu. Čekanje CI-ja, nepromijenjene datoteke i ponovna obrada identičnog ulaza ne trebaju modelske pozive. Nakon dva ista neuspjeha pripremi minimalan primjer prije eskalacije.
- Provedi pozitivne i negativne testove za čitanje reda, izbor sljedećeg zadatka, nepoznati ID, raspone, cikluse, duplikate, promjenu SHA i plana, zastarjelu predmemoriju, sukob putanja, dvostruku rezervaciju, prekid i ponavljanje, oštećenje evidencije te pogrešno zatvaranje. Simuliraj nedostupan GitHub, CI log, model ili pružatelja i nepotpunu potrošnju. Potvrdi nula novih modelskih poziva pri ponovljenoj mehaničkoj provjeri identičnog ulaza. Otkloni nedostatke bez slabljenja kriterija. Zapiši nalaze, naredbe, rezultate i ograničenja u FAZA-0.1-INFRASTRUKTURA-AUDIT.md.

## [FAZE-0.1-0.6-CODEX_ONLY.md](../FAZE-0.1-0.6-CODEX_ONLY.md)

- PLAN-SKRIPTE-AUTOMATIZACIJA-TOKENI-2026-12-29.md i WORKFLOW-SKRIPTE-MODELI-2026-12-29.md
- Prvo koristi determinističku skriptu. Modelima predaj relevantne rezultate i sporne slučajeve. Ciljaj do 600 riječi za karticu zadatka i do 120 riječi za predaju uz dokaze. Kritični recenzent mora imati cijelu relevantnu promjenu. Ne šalji cijeli plan ili povijest razgovora svakom agentu. Čekanje CI-ja, nepromijenjene datoteke i ponovna obrada identičnog ulaza ne trebaju modelske pozive. Nakon dva ista neuspjeha pripremi minimalan primjer prije eskalacije.
- Provedi pozitivne i negativne testove za čitanje reda, izbor sljedećeg zadatka, nepoznati ID, raspone, cikluse, duplikate, promjenu SHA i plana, zastarjelu predmemoriju, sukob putanja, dvostruku rezervaciju, prekid i ponavljanje, oštećenje evidencije te pogrešno zatvaranje. Simuliraj nedostupan GitHub, CI log, model ili pružatelja i nepotpunu potrošnju. Potvrdi nula novih modelskih poziva pri ponovljenoj mehaničkoj provjeri identičnog ulaza. Otkloni nedostatke bez slabljenja kriterija. Zapiši nalaze, naredbe, rezultate i ograničenja u FAZA-0.1-INFRASTRUKTURA-AUDIT.md.

## [FAZE-0.1-0.6-DUAL.md](../FAZE-0.1-0.6-DUAL.md)

- PLAN-SKRIPTE-AUTOMATIZACIJA-TOKENI-2026-12-29.md i WORKFLOW-SKRIPTE-MODELI-2026-12-29.md
- Prvo koristi determinističku skriptu. Modelima predaj relevantne rezultate i sporne slučajeve. Ciljaj do 600 riječi za karticu zadatka i do 120 riječi za predaju uz dokaze. Kritični recenzent mora imati cijelu relevantnu promjenu. Ne šalji cijeli plan ili povijest razgovora svakom agentu. Čekanje CI-ja, nepromijenjene datoteke i ponovna obrada identičnog ulaza ne trebaju modelske pozive. Nakon dva ista neuspjeha pripremi minimalan primjer prije eskalacije.
- Provedi pozitivne i negativne testove za čitanje reda, izbor sljedećeg zadatka, nepoznati ID, raspone, cikluse, duplikate, promjenu SHA i plana, zastarjelu predmemoriju, sukob putanja, dvostruku rezervaciju, prekid i ponavljanje, oštećenje evidencije te pogrešno zatvaranje. Simuliraj nedostupan GitHub, CI log, model ili pružatelja i nepotpunu potrošnju. Potvrdi nula novih modelskih poziva pri ponovljenoj mehaničkoj provjeri identičnog ulaza. Otkloni nedostatke bez slabljenja kriterija. Zapiši nalaze, naredbe, rezultate i ograničenja u FAZA-0.1-INFRASTRUKTURA-AUDIT.md.

## [NASTAVAK-CLAUDE_ONLY.md](../NASTAVAK-CLAUDE_ONLY.md)

- Dohvati aktualni main repozitorija ductura/.github. Zapiši puni SHA i s te revizije čitaj dokumente u docs/plan/. Provjeri primjenjiva pravila u AGENTS.md, CLAUDE.md, docs/pravila/ i ciljnim repozitorijima. Za raspored koristi PLAN.md, njegovih deset priloga, MASTER-5-OPERATIVNI-RED-ZADATAKA.md, MASTER-5-IZVEDBA.md, MASTER-5-MATRICA.md, MASTER-5-DOPUNE.md i WORKFLOW-SKRIPTE-MODELI-2026-12-29.md. Novu verziju PLAN.md primijeni tek nakon vlasnikova odobrenja i spajanja u main. Ne uvodi konkurentski red.
- GO uz potvrđene preduvjete. Uzmi prvi spreman zadatak.
- CONDITIONAL GO. Navedi uvjete, riješi blokade i istodobno nastavi samo dokazano neovisne, dopuštene poslove.
- NO-GO. Radi na uzrocima neuspjeha i ponovi potrebne provjere. Ne pokreći redovan val dok nema nove ocjene koja ga dopušta.
- Ako nedostaje izvještaj ili je zastario, prema [nalogu za prethodne faze](../FAZE-0.1-0.6-CLAUDE_ONLY.md) dovrši samo nedostajuće preduvjete i obnovi ocjenu. Ne ponavljaj deset probnih zadataka bez provjere predaje. Za vrijeme pripremnih faza vrijedi njihova zabrana spajanja. Ako se čekaju odluke nakon nove probe, stani na toj kontrolnoj točki.

## [NASTAVAK-CODEX_ONLY.md](../NASTAVAK-CODEX_ONLY.md)

- Dohvati aktualni main repozitorija ductura/.github. Zapiši puni SHA i s te revizije čitaj dokumente u docs/plan/. Provjeri primjenjiva pravila u AGENTS.md, CLAUDE.md, docs/pravila/ i ciljnim repozitorijima. Za raspored koristi PLAN.md, njegovih deset priloga, MASTER-5-OPERATIVNI-RED-ZADATAKA.md, MASTER-5-IZVEDBA.md, MASTER-5-MATRICA.md, MASTER-5-DOPUNE.md i WORKFLOW-SKRIPTE-MODELI-2026-12-29.md. Novu verziju PLAN.md primijeni tek nakon vlasnikova odobrenja i spajanja u main. Ne uvodi konkurentski red.
- GO uz potvrđene preduvjete. Uzmi prvi spreman zadatak.
- CONDITIONAL GO. Navedi uvjete, riješi blokade i istodobno nastavi samo dokazano neovisne, dopuštene poslove.
- NO-GO. Radi na uzrocima neuspjeha i ponovi potrebne provjere. Ne pokreći redovan val dok nema nove ocjene koja ga dopušta.
- Ako nedostaje izvještaj ili je zastario, prema [nalogu za prethodne faze](../FAZE-0.1-0.6-CODEX_ONLY.md) dovrši samo nedostajuće preduvjete i obnovi ocjenu. Ne ponavljaj deset probnih zadataka bez provjere predaje. Za vrijeme pripremnih faza vrijedi njihova zabrana spajanja. Ako se čekaju odluke nakon nove probe, stani na toj kontrolnoj točki.

## [NASTAVAK-DUAL.md](../NASTAVAK-DUAL.md)

- Dohvati aktualni main repozitorija ductura/.github. Zapiši puni SHA i s te revizije čitaj dokumente u docs/plan/. Provjeri primjenjiva pravila u AGENTS.md, CLAUDE.md, docs/pravila/ i ciljnim repozitorijima. Za raspored koristi PLAN.md, njegovih deset priloga, MASTER-5-OPERATIVNI-RED-ZADATAKA.md, MASTER-5-IZVEDBA.md, MASTER-5-MATRICA.md, MASTER-5-DOPUNE.md i WORKFLOW-SKRIPTE-MODELI-2026-12-29.md. Novu verziju PLAN.md primijeni tek nakon vlasnikova odobrenja i spajanja u main. Ne uvodi konkurentski red.
- GO uz potvrđene preduvjete. Uzmi prvi spreman zadatak.
- CONDITIONAL GO. Navedi uvjete, riješi blokade i istodobno nastavi samo dokazano neovisne, dopuštene poslove.
- NO-GO. Radi na uzrocima neuspjeha i ponovi potrebne provjere. Ne pokreći redovan val dok nema nove ocjene koja ga dopušta.
- Ako nedostaje izvještaj ili je zastario, prema [nalogu za prethodne faze](../FAZE-0.1-0.6-DUAL.md) dovrši samo nedostajuće preduvjete i obnovi ocjenu. Ne ponavljaj deset probnih zadataka bez provjere predaje. Za vrijeme pripremnih faza vrijedi njihova zabrana spajanja. Ako se čekaju odluke nakon nove probe, stani na toj kontrolnoj točki.

## [OSNOVICA-FAZE-1.md](../OSNOVICA-FAZE-1.md)

- Ovaj zapisnik zatvara stavku faze 1 u `PLAN-MIGRACIJE.md`: „evidencija prenesenih migracija i testova, točni repozitorije, grane i commitovi”. Stanje je provjereno 22. 11. 2026. preko GitHub API-ja i lokalnog `origin/main` u `D:\Ductus`. Brojke su točno ovakve kako su izmjerene, a ono što nije izmjereno označeno je.
- Zapisnik je prenesen na trenutni `main` 22. 11. 2026. (zamjena za #56). Brojke i headovi su stanje na dan mjerenja i nisu ažurirani.
- Commit izvora kopije: `220b5db7` (14. 11. 2026., zadnji commit prije 02:08Z). Ovo je **procjena** po vremenu početnih commitova kopije (14. 11. 02:08Z); točan SHA izvora nije zapisan u grani.
- Početni commit kopije na svakoj grani: „Kostur repozitorija s funkcionalnim testom i testovima pomoćnih funkcija” (14. 11. 2026., 02:08Z).
- Stanje heada u trenutku provjere (22. 11. 2026.). Grane su se nakon kopije mijenjale, pa head nije jednak početnom commitu kopije.
- **B. Testovi proizvodnog koda bez kopije (21).** Ovo je **pravi nedostatak** u kopiji. Trebaju se prenijeti ili se mora zabilježiti zašto ne.
- Potvrditi s vlasnikom kategoriju A (namjerno izostavljeno?).
- Prenijeti kategoriju B u kopiju ili zabilježiti odluku za svaku datoteku.
- Provjeriti identičnost sadržaja za 454 datoteke preimenovane/premještene (ovaj zapisnik to ne tvrdi).
- Pokrenuti i zabilježiti rezultate testova za arhivu, `main` i migracijske grane.

## [SKRIPTE-KATALOG.md](../SKRIPTE-KATALOG.md)

- Prije ručnog čitanja ili čekanja potraži posao u tablici i pokreni skriptu. Naredbe se pokreću iz korijena `ductura/.github`; `<WEB>` je mapa klona `ductura/Institution_front_web_chrome`. „Piše” opisuje što naredba mijenja. Stanje: 31. 12. 2026., sesija u oblaku.

| Umjesto | Naredba | Primjer izlaza | Piše? |
| --- | --- | --- | --- |
| čitanja podataka o ekranu | `node scripts/ductura-verify.mjs S001` | JSON: uloga, ruta, scenarij, status | ne |

## [STAGING-KONFIG.md](../STAGING-KONFIG.md)

- **Stanje 26. 12. 2026.:** staging je postavljen i radi. `GET https://ductura-staging.vercel.app/api/v1/ready` vraća `database`, `storage` i `signing` kao `ok`. Blueprint poslužitelja sada traži granu `main`; migracijske grane iz dopune niže stoje od 29. 11. 2026. Ovaj dokument ostaje kao opis varijabli i odluka, a stvarne postavke i koraci su u `docs/STAGING.md` u Institution_serveru.

## [STANJE.md](../STANJE.md)

- **Živo stanje je na grani `stanje`: [STANJE.md](https://github.com/ductura/.github/blob/stanje/STANJE.md).** Osvježava ga svaki dan `.github/workflows/stanje.yml` skriptom `scripts/stanje-plana.mjs`: glave repozitorija, otvoreni PR-ovi, spremnost staginga te odluke iz `PLAN.md` §8 kojima je prošao rok ili koje navode zatvoren PR.
- Ova stranica ne sadrži brojke, pa ne može zastarjeti. Brojke zadataka po statusu nisu u živom stanju jer dolaze iz lokalnog `_raspored/red.json`, koji GitHub ne vidi. Snimka od 25. 11. 2026. ostaje u povijesti ove datoteke. Pravila i odluke su u [PLAN.md](../PLAN.md), povijest u [PLAN-ARHIVA.md](../PLAN-ARHIVA.md).

## [copilot-v1/ODLUKE.md](../copilot-v1/ODLUKE.md)

- 2026-12-28 Daniel: PR #330 spojen, Faza 1 ide do kraja u novom PR-u.
- 2026-12-28 Daniel: sve vrste radova i sve discipline moraju biti pokrivene,
- Model: 2 razine po NN 3/2024, 8 podrucja plus general, 6 pilot-polja.
- Faze 1 do 4 samo student, lokalno, bez AI. Server tek Faza 5.
- Vidi li mentor neutralnu oznaku podrucja rada.
- Sinkronizira li se rucni odabir i prigusena pravila uz rad na server.
- Prefiksi s vise podrucja: general do rucnog odabira studenta, provjereno 2026-12-29, vidi dolje.
- Prvih 5 kandidata za sljedeci val polja po mapi prefiksa.
- 2026-12-29 Daniel: 227 od 302 pravila Faze 3 s oznakom za provjeru ostaje
- 2026-12-29: 26 nejasnih Lekta prefiksa provjereno po sluzbenom izvoru

## [copilot-v1/PROVJERA-FAZE-1.md](../copilot-v1/PROVJERA-FAZE-1.md)

- Mapa: 496 datoteka, 138 prefiksa izbrojeno preko GitHuba 2026-12-28,

## [copilot-v1/README.md](../copilot-v1/README.md)

- U odnosu na stari Pravilnik (NN 118/2009), važeći **NN 3/2024** razdvojio je informacijske (`5.04`) i komunikacijske znanosti (`5.05`), pa je `Sociologija` postala `5.06`, `Psihologija` `5.07`, a `Pedagogija` `5.08`. U svakom paketu polja kod se zapisuje u `nnFieldCode` i mora se provjeriti prema službenom tekstu NN 3/2024.
- 496 datoteka i 138 prefiksa 2026-12-28, ne 493 i 135 iz ranijeg plana.
- Sidro: anchor.md. Odluke: ODLUKE.md. Provjera faze: PROVJERA-FAZE-1.md.

## [copilot-v1/ZATVARANJE-A.md](../copilot-v1/ZATVARANJE-A.md)

- Datum: 2026-12-29. Daniel odobrio. Grana feat/copilot-zatvaranje-a, PR bez spajanja.
- Izvori: pilot provjera, audit rupa i vrste radova od 2026-12-28 u
- Provjereno 2026-12-29, članci 2, 3, 5, 6 i 7.
- shema ne može proširiti izvan validatora. Semantika: zabranjeni pojmovi,
- 2026-12-29, spajanje po Danielovu odobrenju.

## [copilot-v1/paketi/BILJESKE-IZDANJA-v1.md](../copilot-v1/paketi/BILJESKE-IZDANJA-v1.md)

- 227 od 302 pravila ima oznaku za provjeru. Odluka Daniela 2026-12-29: tih 227 pravila ostaje hint u v1. Izvori koji su samo naslovna stranica institucije spušteni su na hint dok se ne upiše točan dokument i stavka, i tek tada se pravilo smije dići na recommended ili important.
- Keywords paketa izvedeni su iz korijena okidača i odsječeni na 12; klasifikacija se mora mjeriti odvojeno prije oslanjanja na njih.
- ISCED-F oznake provjerene su 2026-12-29; drustvene i interdisciplinarno nemaju jednu oznaku.

## [copilot-v1/paketi/README-law.md](../copilot-v1/paketi/README-law.md)

- Rok ima izvor (law.deadline_source_cited)
- Ne daje pravni savjet i ne tvrdi kako sud mora odlučiti; samo formalni elementi.

## [copilot-v1/paketi/README.md](../copilot-v1/paketi/README.md)

- 19 paketa, 302 pravila: general 24, 8 krovnih područja 96, 6 pilot-polja 120, 4 metodologije 62. Svako pravilo ima whyHr, pozitivan i negativan primjer i workTypes gdje se očekivanja razlikuju, uključujući esej, podnesak i specijalistički rad u oba oblika. Izvor ili oznaka za provjeru u IZVORI.md, s vlasnikom i sljedećim korakom; pravilo za provjeru je samo hint. Semver 1.0.0, SHA-256 po paketu i rulesetHash u manifest.json, redoslijed učitavanja u polju redoslijedUcitavanja. Svako polje u manifestu nosi nacionalnu NN oznaku i ISCED-F oznaku; ISCED-F je provjeren 2026-12-29 (drustvene i interdisciplinarno nemaju jednu oznaku, oznaka ide na paket polja, umjetnicko je 021). Paketi nose countryId HR i languageId hr.
- Provjera: python3 validate_packs.py, pokvaren paket: python3 validate_packs.py --selftest. Validator Faze 1 (shema) prolazi na svih 19 paketa, provjereno 2026-12-29.
- Mjerenje klasifikacije i lažnih alarma na testnom skupu Faze 2 napravljeno je 2026-12-29, vidi MJERENJE-v1.md: s adapterom točnost 21 od 30, bez adaptera 3 od 30 jer paketi nemaju discipline i methodologyKeywords; dok se to ne zatvori i pragovi ne prođu, v1 nije izdan za studente.
- Odluka Daniela 2026-12-29: 227 od 302 pravila s oznakom za provjeru ostaje hint u v1. Ne dižu se na recommended ni important dok se ne upiše točan izvor s dokumentom i stavkom.

## [copilot-v1/tests/README.md](../copilot-v1/tests/README.md)

- Prva naredba mora proci na svih 15 oglednih paketa. Svaki primjer u pad/
- mora pasti: bez-whyhr (nedostaje whyHr), zabranjen-pojam (zabranjen pojam

## [izvedba/README.md](../izvedba/README.md)

- [Prijedlozi po ekranima: plan zadataka (19. 12. 2026.)](../EKRANI-ZADACI.md)
- [Praznine plana, 25. 11. 2026. (prijedlog)](../PRAZNINE-2511.md)

Daljnje preneseni redci: [posluzitelj-infrastruktura-i-ci-odluke-2.md](posluzitelj-infrastruktura-i-ci-odluke-2.md).
