# Ductura Copilot, Faza 1: detaljan plan izvedbe

> **Zastarjele taksonomije vrsta radova u ovom dokumentu, 2026-12-29.** Dodatak s 5 vrijednosti (seminar, zavrsni, diplomski, doktorski, ostalo) i dodatak s 8 glavnih i skraćenim popisima podvrsta ne vrijede. Kanonska je 8 glavnih s 33 podvrste iz copilot-vrste-radova-hr-2026-12-28.md odjeljak 6, strojno taxonomy/vrste-radova.json.

Datum: 2026-12-28
Status: plan za izvedbu, ništa iz ovog dokumenta još nije napravljeno osim onoga što je navedeno u odjeljku 2
Izvorni zadatak: Institution_front_web_chrome#3688
Specifikacija: [DUCTURA-COPILOT.md](../DUCTURA-COPILOT.md) uz [PLAN.md](../PLAN.md)
Repozitorij Faze 1: ductura/.github, grana docs/ductura-copilot-plan, PR #330

Napomena o putanjama: u PR-u #330 datoteke su navedene kao copilot-v1/README.md, copilot-v1/types.ts, copilot-v1/discipline-pack.schema.json i copilot-v1/examples/economics.sample.json, uz DUCTURA-COPILOT.md. Točna putanja od korijena repozitorija ductura/.github u ovom planu nije provjerena i označena je za provjeru u zadatku COP-1.1. Svi zadaci u nastavku pišu putanju od mape u kojoj stoji DUCTURA-COPILOT.md, pa se prije prvog commita ta putanja jednom potvrdi i onda se više ne mijenja bez posebnog PR-a.

## 1. Cilj Faze 1

Faza 1 ne gradi motor i ne gradi sučelje. Faza 1 zaključava ugovor po kojem će Faza 2 graditi motor, Faza 3 pisati pravila, Faza 4 spajati editor i Faza 5 dodavati poslužiteljsku konfiguraciju.

Na kraju Faze 1 mora postojati:

1. Stabilan TypeScript ugovor tipova za područja, polja, metodologije, pravila, pakete, izlaz i ručni odabir studenta.
2. JSON Schema koja odbija neispravan paket pravila, uključujući deklarativni predicate bez eval i bez dinamičkog koda.
3. Dvorazinski model pokrivenosti prema Pravilniku NN 3/2024: 8 krovnih područja plus general, a ispod njih polja koja nasljeđuju preko extends.
4. Točne oznake nnFieldCode za sva polja koja Faza 1 imenuje, s izvorom u NN 3/2024.
5. Mapa svih 135 prefiksa iz Institution_server/server/domain/lekta/paketi/ u par (ScientificAreaId, DisciplineId ili prazno), s razlogom za svaki redak koji nije jednoznačan.
6. Ogledni paketi za svih 6 pilot-polja: economics je već u PR-u #330, preostaje law, psychology, mechanical, history i computing.
7. Validacijska skripta koja bez AI ovisnosti provjerava shemu, zabranjene pojmove iz PRODUCT.md paragraf 5, lance extends, duplikate i obvezna polja whyHr.
8. Sidro anchor usklađeno sa sentence-roles-v1, tako da Faza 2 i Faza 4 ne izmisle drugo sidro.
9. Dokumentacija iz koje novi izvođač može napraviti Fazu 2 bez čitanja razgovora.

Faza 1 je gotova tek kad završna provjera u odjeljku 10 prođe cijela, ne kad pojedini zadatak prođe.

### 1.1 Što Faza 1 namjerno ne radi

- Ne piše extractFeatures, classifyDisciplines, detectMethodology, detectPhase ni evaluateRules. To je Faza 2.
- Ne piše produkcijska pravila po disciplinama. Ogledni paketi u Fazi 1 dokazuju format, ne kvalitetu savjeta. Produkcijska baza pravila je Faza 3.
- Ne dira studentski editor, ChapterHelp ni AssistCards. To je Faza 4.
- Ne dira Institution_server, ne dodaje rute, migracije ni konfiguraciju ustanove. To je Faza 5. Iz Institution_server se u Fazi 1 samo čita popis prefiksa Lekta paketa.
- Ne uvodi AI, LLM, ML, vanjske AI API-je ni ovisnost koja ih povlači.
- Ne obećava da svaki od 135 prefiksa ima dubinski paket. Obećanje Faze 1 je slabije i istinito: svaki prefiks ima krovno područje i general, a dubinsko polje samo gdje je mapirano i napisano.

## 2. Što već postoji u PR-u #330

Prema opisu PR-a ductura/.github#330, grana docs/ductura-copilot-plan, već je pushano:

| Datoteka | Sadržaj prema opisu PR-a | Stanje provjere |
| --- | --- | --- |
| DUCTURA-COPILOT.md | Specifikacija s dvorazinskim modelom i 135 fakulteta iz Lekta paketa | Sadržaj pročitan iz učitane kopije 2026-12-28 |
| copilot-v1/README.md | Objašnjenje taksonomije NN 3/2024 i veze na Lekta pakete | Za provjeru u repozitoriju |
| copilot-v1/types.ts | ScientificAreaId, PilotDisciplineId, MethodologyId, RulePredicate, CopilotRule, DisciplinePack, CopilotOutput, ManualOverride | Za provjeru u repozitoriju |
| copilot-v1/discipline-pack.schema.json | JSON Schema draft 2020-12 za deklarativna pravila bez eval | Za provjeru u repozitoriju |
| copilot-v1/examples/economics.sample.json | Ogledni paket economics 5.01 s whyHr i pozitivnim i negativnim primjerom | Za provjeru u repozitoriju |

Provjera navedena u PR-u: oba JSON-a prolaze python3 provjeru sintakse. Puna validacija prema draft 2020-12 nije rađena jer jsonschema paket nije instaliran u tom okruženju. To znači da sintaksa JSON-a jest provjerena, a usklađenost primjera sa shemom nije. Zadatak COP-1.7 to zatvara.

Poznati brojevi iz konteksta, ne iz ovog plana: 493 JSON paketa Lekta pravila i 135 jedinstvenih prefiksa fakulteta, veleučilišta i akademija u Institution_server/server/domain/lekta/paketi/. Primjeri prefiksa: adu, agr, arh, efzg, fer, fsb, fpzg, ffzg, kbf, mef, pmf, pravo, sfzg, sumfak, tvz, zvu. Broj 493 i broj 135 ponovno se broje skriptom u COP-1.3, ne prepisuju se kao istina.

Model koji je PR #330 postavio:

- Razina 1, područje, ScientificAreaId, 8 krovnih paketa plus general: prirodne 1.xx, tehnicke 2.xx, biomedicina 3.xx, biotehnicke 4.xx, drustvene 5.xx, humanisticke 6.xx, umjetnicko, interdisciplinarno.
- Razina 2, polje, DisciplineId, nasljeđuje preko extends. MVP krug od 6 pilot-polja: economics 5.01, law 5.02, psychology 5.07 prema NN 3/2024, uz napomenu da je u starom NN 118/2009 bila 5.06, mechanical 2.11, history 6.04, computing 2.09.
- Daljnji valovi polja dodaju se redom po broju fakulteta i profila u Lekta paketima. Redoslijed valova nije dio Faze 1, osim pravila po kojem se redoslijed računa, zadatak COP-1.4.

## 3. Ulaz i izlaz faze

### 3.1 Ulaz

1. DUCTURA-COPILOT.md i PR #330 s četiri datoteke iz odjeljka 2.
2. Issue Institution_front_web_chrome#3688 kao izvorni zahtjev: deterministički pomoćnik, bez AI-ja, ručni odabir kad tema nije pouzdana, pomoćnik usmjerava i ne piše rad.
3. PRODUCT.md paragraf 5, rječnik sučelja i zabranjeni pojmovi. U glavnom planu navedeni su: sumnjivo, rizik, anomalija, autentičnost, originalnost, nepravilnost, AI postotak. Potpuni popis uzima se iz PRODUCT.md u COP-1.7, ne iz ovog plana.
4. Pravilnik NN 3/2024, službena klasifikacija znanstvenih područja, polja i grana.
5. Popis datoteka u Institution_server/server/domain/lekta/paketi/, samo imena i prefiksi, bez čitanja sadržaja studentskih radova kojih tamo ne smije biti.
6. sentence-roles-v1.md iz Institution_server/docs/contracts/, za oblik sidra. Točna putanja i sadržaj za provjeru u COP-1.9.
7. Postojeći moduli editora samo kao referenca granica: assist/blocks.ts, assist/next-step.ts, assist/ChapterHelp.tsx, assist/AssistCards.tsx, hints/hints-model.ts, lekta-core/advice.ts, lekta-core/legal.ts. Faza 1 ih ne mijenja.

### 3.2 Izlaz

Sve u ductura/.github, uz DUCTURA-COPILOT.md, osim ako COP-1.1 ne utvrdi drugu dogovorenu mapu:

1. copilot-v1/types.ts, zaključan ugovor v1.
2. copilot-v1/discipline-pack.schema.json, shema koja prolazi vlastite testove.
3. copilot-v1/taxonomy/nn-3-2024.json, područja i polja s nnFieldCode i izvorom.
4. copilot-v1/taxonomy/lekta-prefiksi-mapa.json i copilot-v1/taxonomy/lekta-prefiksi-mapa.md, mapa 135 prefiksa.
5. copilot-v1/examples/general.sample.json i 8 krovnih oglednih paketa ili jedan skeleton po području, odluka u COP-1.8.
6. copilot-v1/examples/law.sample.json, psychology.sample.json, mechanical.sample.json, history.sample.json, computing.sample.json, uz postojeći economics.sample.json.
7. copilot-v1/validate.py ili copilot-v1/validate.mjs, jedna validacijska skripta, izbor u COP-1.7, plus njezini testovi.
8. copilot-v1/tests/, pozitivni i negativni primjeri za shemu i validator.
9. copilot-v1/README.md dopunjen uputom kako se pokreće validacija i kako se dodaje novo polje.
10. Kratki zapis odluka Faze 1 u copilot-v1/ODLUKE.md, samo odluke koje je Daniel stvarno donio, s datumom.

Izlaz nije gotov ako postoji samo u razgovoru, u lokalnoj mapi ili u opisu PR-a. Izlaz postoji kad je u grani, prošao validaciju i spojen u main repozitorija ductura/.github.

## 4. Ovisnosti

### 4.1 Ovisnosti unutar Faze 1

Redoslijed nije ukras. Mapa prefiksa ovisi o taksonomiji, ogledni paketi ovise o shemi, validator ovisi o shemi i popisu zabranjenih pojmova, a završna provjera ovisi o svemu.

COP-1.1 inventura i putanje, pa COP-1.2 taksonomija i nnFieldCode, pa COP-1.5 tipovi, pa COP-1.6 shema. COP-1.3 i COP-1.4 mapa prefiksa mogu ići usporedno s COP-1.5 i COP-1.6 jer ovise samo o COP-1.2. COP-1.7 validator ovisi o COP-1.6. COP-1.8 ogledni paketi ovise o COP-1.6 i COP-1.7. COP-1.9 sidro ovisi o COP-1.5 i može ići prije COP-1.8. COP-1.10 testovi ovise o COP-1.7 i COP-1.8. COP-1.11 dokumentacija ide zadnja, ali README uputa za validaciju piše se u istom PR-u kao validator. COP-1.12 je završna provjera i ne piše novi sadržaj.

### 4.2 Ovisnosti izvan Faze 1

- Faza 2 ovisi o izlazu Faze 1 i ne smije početi s izmišljenim tipovima dok COP-1.5 i COP-1.6 nisu spojeni.
- Faza 3 ovisi o oglednim paketima kao formatu, ne kao sadržaju.
- Faza 4 ovisi o sidru iz COP-1.9 i o ManualOverride obliku iz COP-1.5.
- Faza 5 ovisi o semver i hash pravilima iz COP-1.6 i COP-1.11.
- Ništa u Fazi 1 ne ovisi o AAI@EduHr, ISVU, poslužitelju ni produkciji. Ako zadatak to zatraži, zadatak je krivo postavljen i vraća se na plan.

### 4.3 Pravila rada koja vrijede za svaki zadatak

1. Jedan zadatak, jedan PR. PR se veže na #3688 i u naslovu nosi ID zadatka, na primjer COP-1.3 mapa prefiksa Lekta paketa.
2. Noviji kod ostaje. Ako se main pomakne dok zadatak traje, grana se prilagođava mainu, ne obrnuto.
3. Bez AI ovisnosti u bilo kojoj datoteci Faze 1, uključujući skripte, testove i primjere.
4. Svaki broj u dokumentu ima izvor ili naredbu kojom se ponovno dobije. Brojevi 493 i 135 provjeravaju se, ne vjeruju se.
5. Nepoznato se piše kao za provjeru, s imenom onoga tko ili što to može potvrditi.
6. Zabranjeni pojmovi iz PRODUCT.md paragraf 5 ne ulaze u titleHr, messageHr ni whyHr. U dokumentaciji plana smiju se spomenuti samo kao popis onoga što je zabranjeno.
7. Ogledni primjeri su izmišljeni. Ne koriste se stvarni studentski radovi, imena studenata ni sadržaj iz produkcije.

## 5. Zadaci redom

Svaki zadatak ima isti oblik: što, gdje, kako korak po korak, test i kriterij gotovo. Zadatak je gotov kad kriterij gotovo prođe i PR je spojen, ne kad je kod napisan lokalno.

### COP-1.1 Inventura PR-a #330 i zaključavanje putanja

Što: potvrditi što stvarno postoji u PR-u #330, gdje točno stoji u repozitoriju i što od toga Faza 1 preuzima kao temelj, a što mijenja.

Gdje: ductura/.github, PR #330, grana docs/ductura-copilot-plan. Rezultat se upisuje u copilot-v1/README.md, odjeljak Stanje, i u opis PR-a ovog zadatka.

Kako:
1. Otvoriti PR #330 i popisati sve datoteke u diffu, s punom putanjom od korijena repozitorija.
2. Za svaku datoteku zapisati postoji li, koliko je velika i odgovara li opisu iz odjeljka 2 ovog plana.
3. Provjeriti je li PR spojen, otvoren ili draft i je li grana docs/ductura-copilot-plan i dalje živa. Za provjeru u trenutku izvedbe, jer se stanje mijenja.
4. Odlučiti i zapisati korijensku mapu Faze 1. Ako DUCTURA-COPILOT.md stoji u docs/plan/, onda je copilot-v1 u docs/plan/copilot-v1/. Ako stoji drugdje, zapisati točno gdje. Ova odluka vrijedi za sve sljedeće zadatke.
5. Provjeriti postoje li u repozitoriju već pravila za dokumentaciju plana, na primjer obvezan indeks, format naslova ili provjera poveznica. Za provjeru, ne pretpostavljati.
6. U README upisati tablicu stanja s datumom provjere, bez tvrdnji o datotekama koje nisu otvorene.

Test: popis datoteka iz PR-a uspoređen s tablicom u odjeljku 2. Svaka razlika ima redak u README-u. Poveznice iz DUCTURA-COPILOT.md na copilot-v1 datoteke otvaraju se.

Kriterij gotovo: korijenska mapa je zapisana, stanje PR-a #330 je zapisano s datumom, i nijedan sljedeći zadatak ne mora pogađati putanju.

### COP-1.2 Taksonomija NN 3/2024 i nnFieldCode za sva imenovana polja

Što: iz službenog Pravilnika NN 3/2024 izvaditi područja i polja koja Faza 1 imenuje, s točnim oznakama, i zapisati ih kao strojno čitljivu taksonomiju.

Gdje: copilot-v1/taxonomy/nn-3-2024.json i copilot-v1/taxonomy/README.md. Izvor: Pravilnik NN 3/2024, poveznica je u DUCTURA-COPILOT.md.

Kako:
1. Otvoriti službeni tekst NN 3/2024 i zapisati naslov, broj i datum objave kako pišu u izvoru. Ne prepisivati iz sekundarnih stranica.
2. Za 8 područja zapisati: id iz ScientificAreaId, naziv na hrvatskom kako piše u pravilniku, početnu oznaku područja i napomenu ako područje nema brojčanu oznaku istog oblika. Umjetničko i interdisciplinarno područje posebno provjeriti, jer u kontekstu Faze 1 nemaju oznaku oblika 1.xx do 6.xx. Za provjeru u izvoru.
3. Za 6 pilot-polja zapisati nnFieldCode i naziv polja: economics 5.01, law 5.02, psychology 5.07, mechanical 2.11, history 6.04, computing 2.09. Svaku oznaku provjeriti u izvoru, ne preuzeti iz plana. Posebno psychology: u NN 3/2024 je 5.07, u starom NN 118/2009 bila je 5.06, i ta se razlika zapisuje kao napomena da je nitko kasnije ne ispravi natrag.
4. Za svako polje zapisati kojem području pripada i slaže li se prva znamenka oznake s područjem. Ako se ne slaže, to je nalaz, ne greška koju se tiho popravlja.
5. Dodati polja koja će mapa prefiksa sigurno trebati kao cilj, samo ako ih Daniel odobri u COP-1.4. U COP-1.2 ne širiti popis polja izvan 6 pilot-polja i 8 područja bez odluke.
6. U taxonomy/README.md zapisati kako se oznaka čita, što znači prazan DisciplineId u mapi i da je NN 3/2024 izvor, a ne Lekta paketi.

Test: skripta ili ručna provjera u PR-u pokazuje da svako pilot-polje ima nnFieldCode, da su oznake jedinstvene i da svako polje pokazuje na postojeće područje. JSON prolazi provjeru sintakse.

Kriterij gotovo: 8 područja i 6 pilot-polja imaju oznaku i naziv iz izvora, psychology napomena je zapisana, i nijedna oznaka nije preuzeta bez otvaranja izvora.

### COP-1.3 Mapa svih 135 prefiksa Lekta paketa

Što: strojno popisati sve prefikse u Institution_server/server/domain/lekta/paketi/ i svakom dodijeliti ScientificAreaId i, gdje je jednoznačno, DisciplineId.

Gdje: čita se Institution_server/server/domain/lekta/paketi/. Piše se copilot-v1/taxonomy/lekta-prefiksi-mapa.json, copilot-v1/taxonomy/lekta-prefiksi-mapa.md i skripta copilot-v1/taxonomy/popis-prefiksa.py ili .mjs, jedna od dvije, uz mapu.

Kako:
1. Skriptom popisati sve datoteke u mapi paketi, bez otvaranja sadržaja koji nije potreban za prefiks. Zapisati naredbu i datum popisa.
2. Iz imena datoteka izvući prefiks pravilom koje se prvo zapiše u README mape, na primjer dio imena prije prve crtice ili točke. Pravilo se ne pogađa: prvo se pogleda 20 imena datoteka i pravilo se napiše prema njima. Za provjeru oblik imena.
3. Prebrojiti datoteke i jedinstvene prefikse. Očekivano prema kontekstu je 493 datoteke i 135 prefiksa. Ako broj nije taj, zapisati stvarni broj i razliku, ne namještati popis da broj štima.
4. Za svaki prefiks zapisati: prefiks, broj paketa s tim prefiksom, ScientificAreaId, DisciplineId ili null, sigurnost dodjele s vrijednostima jednoznačno, vjerojatno ili nejasno, i kratak razlog na hrvatskom.
5. Dodjela područja radi se prema ustanovi koju prefiks označava i prema taksonomiji iz COP-1.2. Gdje ustanova pokriva više područja, na primjer sveučilište kao cjelina ili veleučilište s više smjerova, dodjela se označava kao nejasno i ne prisiljava se u jedno područje bez razloga.
6. DisciplineId se upisuje samo kad prefiks jednoznačno pripada jednom od 6 pilot-polja. Ostali dobivaju null i time u Fazi 1 rade na razini general plus krovno područje. To nije nedostatak mape, to je model.
7. Markdown verzija mape je tablica za čovjeka, JSON je izvor za stroj. Obje se generiraju iz istog popisa, ne održavaju se ručno odvojeno.
8. Na kraju mape zapisati sažetak: ukupno prefiksa, po području, koliko ima DisciplineId, koliko je nejasno.

Test: ponovno pokretanje skripte daje isti popis prefiksa. Zbroj prefiksa po područjima plus nejasni jednak je ukupnom broju. Nijedan prefiks se ne pojavljuje dvaput. Svaki DisciplineId u mapi postoji u taksonomiji iz COP-1.2.

Kriterij gotovo: svih 135 prefiksa, ili stvarni broj iz koraka 3 s objašnjenom razlikom, ima redak u mapi, a nejasni redci imaju razlog i oznaku sigurnosti.

### COP-1.4 Ručna provjera nejasnih prefiksa i pravilo za daljnje valove

Što: proći nejasne i vjerojatne dodjele iz COP-1.3, odlučiti što se može odlučiti bez Daniela i pripremiti ostatak za njegovu odluku. Uz to zapisati pravilo redoslijeda daljnjih valova polja.

Gdje: copilot-v1/taxonomy/lekta-prefiksi-mapa.json i .md, plus copilot-v1/taxonomy/valovi-polja.md.

Kako:
1. Iz mape izvući sve redke sa sigurnošću vjerojatno i nejasno, poredane po broju paketa silazno, jer prefiks s više paketa nosi više studenata.
2. Za svaki takav prefiks provjeriti javni naziv ustanove i njezina područja iz službenog izvora ustanove ili registra. Izvor se zapisuje uz redak. Ako izvor ne razrješava, redak ostaje nejasno.
3. Prefikse koji označavaju cijelo sveučilište, a ne fakultet, označiti posebnom oznakom vrsta: sveuciliste, fakultet, veleuciliste, akademija ili nepoznato. Za provjeru ima li takvih u popisu.
4. Za prefikse s više područja predložiti jedno od tri rješenja i zapisati prijedlog, ne odluku: krovno područje po većini paketa, interdisciplinarno, ili general bez krovnog područja dok student ne odabere. Odluka je Danielova, odjeljak 9.
5. U valovi-polja.md zapisati pravilo redoslijeda: sljedeće polje bira se po broju prefiksa koji bi ga dobili, pa po broju paketa, pa po tome postoji li već osnova u kodu, na primjer lekta-core/legal.ts za law. Pravilo se zapiše, popis budućih polja se ne obećava.
6. Izračunati po pravilu prvih 5 kandidata za sljedeći val i zapisati ih kao prijedlog s brojevima iz mape, bez datuma i bez obećanja.

Test: svaki redak koji je u COP-1.3 bio nejasno sada ima ili razriješenu dodjelu s izvorom ili prijedlog za Daniela. Brojevi kandidata za val mogu se ponovno dobiti iz mape.

Kriterij gotovo: nema nejasnog retka bez razloga, izvora ili prijedloga, a pravilo valova je zapisano i primijenjeno na prijedlog prvih 5 kandidata.

### COP-1.5 Zaključavanje TypeScript ugovora tipova

Što: dovesti copilot-v1/types.ts do oblika koji Faza 2 može implementirati bez dodatnih pitanja o značenju polja.

Gdje: copilot-v1/types.ts. Komentari u datoteci na hrvatskom, imena tipova i polja na engleskom kako je već postavljeno.

Kako:
1. Otvoriti postojeći types.ts iz PR-a #330 i popisati tipove koji već postoje: ScientificAreaId, PilotDisciplineId, MethodologyId, RulePredicate, CopilotRule, DisciplinePack, CopilotOutput, ManualOverride. Za provjeru stvarni sadržaj.
2. Razriješiti odnos PilotDisciplineId i DisciplineId. Prijedlog: DisciplineId je opći tip koji uključuje general i sva polja, a PilotDisciplineId je podskup od 6 pilot-polja za Fazu 1 do 3. Ako postojeći types.ts to već radi drugačije, zapisati razliku i odlučiti u PR-u, ne ostaviti oba značenja.
3. Za svaki tip zapisati komentar: što znači, tko ga puni, tko ga čita i u kojoj fazi nastaje.
4. Provjeriti da CopilotRule ima sva obvezna polja iz glavnog plana: id, version, discipline, methodologies po potrebi, kind, scope, phases, severity, titleHr, messageHr, whyHr, checklist po potrebi, action i predicate.
5. Provjeriti da DisciplinePack ima: id, version, extends po potrebi, area ili discipline oznaku, nnFieldCode gdje pripada, rules i metapodatke za hash. Hash se u Fazi 1 definira kao polje i pravilo računanja, ne računa se nad produkcijskim paketima jer ih još nema.
6. Provjeriti da CopilotOutput ima packVersions, rulesetHash, activeDisciplines, detectionStatus s vrijednostima confident, interdisciplinary, uncertain i manual, detectionScores, methodology, phase, suggestions i hiddenCount.
7. ManualOverride definirati tako da Faza 4 zna što sprema lokalno: odabrano područje ili polje, lockedByStudent, mutedRuleIds i workId. Oblik pohrane u IndexedDB je Faza 4, oblik podatka je Faza 1.
8. RulePredicate definirati kao deklarativni AST: vrsta uvjeta, polja uvjeta i ugniježđeni uvjeti ako postoje. Izričito zapisati da predicate ne smije sadržavati kod, funkcije ni izraze koji se evaluiraju.
9. Dodati WritingPhase i RuleKind ako nedostaju, s vrijednostima iz glavnog plana: okvir, pisanje, dorada, pred_predaju i osam vrsta pravila.
10. Na vrh datoteke zapisati verziju ugovora, na primjer ugovor v1, i pravilo: promjena koja lomi oblik traži novu verziju ugovora i zapis u ODLUKE.md.

Test: types.ts prolazi provjeru tipova samostalno, bez uvoza iz editora. Ako u repozitoriju ductura/.github nema TypeScript postavke, za provjeru, test se radi privremenom naredbom koja se zapiše u opis PR-a, a ne dodaje se nova ovisnost u repozitorij bez odluke.

Kriterij gotovo: svaki tip iz glavnog plana postoji, svako polje ima komentar značenja, odnos PilotDisciplineId i DisciplineId je razriješen i predicate je deklarativan po definiciji.

### COP-1.6 JSON Schema za pakete pravila

Što: dovesti copilot-v1/discipline-pack.schema.json do sheme koja prihvaća ogledne pakete i odbija pakete koji krše ugovor.

Gdje: copilot-v1/discipline-pack.schema.json, draft 2020-12 kako je već postavljeno.

Kako:
1. Otvoriti postojeću shemu i usporediti je polje po polje s types.ts iz COP-1.5. Svako polje u tipovima mora imati pravilo u shemi i obrnuto.
2. Obvezna polja paketa postaviti kao required. Dodatna nepoznata polja odbiti s additionalProperties false, osim ako postoji razlog da se dopuste, koji se onda zapisuje.
3. Za id pravila postaviti obrazac imena, na primjer mala slova, točka i podvlaka, kako je u primjeru eco.financial_period_comparison. Obrazac se provjerava na postojećem economics primjeru prije nego što se zaključa.
4. Za version postaviti semver obrazac. Za nnFieldCode postaviti obrazac oznake polja, uz iznimku za područja bez brojčane oznake iz COP-1.2.
5. Za extends dopustiti samo poznate id vrijednosti paketa ili obrazac koji validator iz COP-1.7 dodatno provjerava prema popisu paketa. Shema sama ne može provjeriti postojanje drugog paketa, to radi validator i to se zapisuje.
6. Za predicate definirati dopuštene vrste uvjeta kao enum i zabraniti polja koja nose kod, na primjer code, script, eval, function. Zabrana se radi popisom dopuštenih polja, ne popisom zabranjenih imena, jer popis zabranjenih uvijek kasni.
7. Za titleHr, messageHr i whyHr postaviti najmanju i najveću duljinu i obvezno whyHr bez iznimke. Duljine se biraju prema economics primjeru i zapisuju s razlogom, ne kopiraju se iz zraka.
8. Za severity, scope, phases, action i kind postaviti enum vrijednosti točno kao u types.ts.
9. U shemu upisati $id i title i opis na hrvatskom, da alat koji je otvori zna što validira.

Test: economics.sample.json prolazi shemu punom validacijom draft 2020-12, ne samo provjerom sintakse. Negativni primjeri iz COP-1.10 padaju na shemi iz očekivanog razloga.

Kriterij gotovo: shema i types.ts govore isto, economics primjer prolazi punu validaciju i predicate ne može nositi kod ni kroz nepoznato polje.

### COP-1.7 Validacijska skripta bez AI ovisnosti

Što: jedna skripta koja jednim pokretanjem provjeri sve pakete, mapu i taksonomiju Faze 1 i vrati jasan prolaz ili pad s razlogom po datoteci.

Gdje: copilot-v1/validate.py ili copilot-v1/validate.mjs. Izbor se radi u ovom zadatku prema tome što repozitorij ductura/.github već koristi za skripte. Za provjeru. Ne uvoditi novi jezik u repozitorij samo za ovu skriptu.

Kako:
1. Provjeriti što repozitorij već ima od skripti i provjera, pa odabrati isti jezik i isti način pokretanja. Zapisati izbor i razlog u README.
2. Skripta čita popis datoteka iz argumenata ili, bez argumenata, sve pakete u copilot-v1/examples/ i taksonomiju u copilot-v1/taxonomy/.
3. Provjera 1, shema: svaki paket validira se prema discipline-pack.schema.json punom validacijom draft 2020-12. Ako biblioteka za validaciju nije dostupna u okruženju, skripta to kaže i pada, ne preskače tiho. U PR-u #330 jsonschema nije bio instaliran, pa se u ovom zadatku rješava kako se validacija pokreće ponovljivo, na primjer ovisnost samo za razvoj, zaključana verzija ili vendored provjera. Odluka se zapisuje, ovisnost se ne dodaje bez nje.
4. Provjera 2, zabranjeni pojmovi: popis se uzima iz PRODUCT.md paragraf 5 i zapisuje u copilot-v1/zabranjeni-pojmovi.json s izvorom i datumom preuzimanja. Skripta traži pojmove u titleHr, messageHr, whyHr i checklist stavkama, bez obzira na velika slova i dijakritike. Normalizacija slijedi obrazac norm() iz assist/blocks.ts, ali skripta ne uvozi kod editora, nego pravilo normalizacije zapisuje i provodi sama.
5. Provjera 3, bez AI ovisnosti: skripta pregledava datoteke Faze 1 i pada ako nađe uvoz ili poziv prema AI uslugama, popis obrazaca drži se u skripti i u README-u. Popis obrazaca je za provjeru i dopunjava se kad se pojavi nova usluga, ne tvrdi se da je potpun zauvijek.
6. Provjera 4, extends lanci: svaki extends pokazuje na postojeći paket, nema ciklusa, dubina lanca je najviše general pa područje pa polje, osim ako Daniel ne odobri dublje. Paket polja mora nasljeđivati svoje područje, a paket područja general, prema taksonomiji.
7. Provjera 5, jedinstvenost: id paketa je jedinstven, id pravila je jedinstven unutar paketa i kroz lanac nasljeđivanja, nnFieldCode je jedinstven među poljima.
8. Provjera 6, mapa i taksonomija: svaki ScientificAreaId i DisciplineId u mapi prefiksa postoji u taksonomiji, svaki prefiks ima redak, zbrojevi u sažetku mape slažu se s redcima.
9. Provjera 7, obvezna objašnjenja: svako pravilo ima whyHr koji nije prazan i nije kopija messageHr. Pravilo bez whyHr pada, bez iznimke.
10. Izlaz skripte: za svaku datoteku redak prolaz ili pad s razlogom, na kraju sažetak i izlazni kod 0 za prolaz i različit od 0 za pad. Skripta ne mijenja datoteke koje provjerava.
11. U README upisati točnu naredbu pokretanja i što znači svaka provjera.

Test: skripta prolazi na svim oglednim paketima, mapi i taksonomiji. Na namjerno pokvarenim primjerima iz COP-1.10 pada i imenuje pravu provjeru. Pokretanje dvaput daje isti izlaz.

Kriterij gotovo: jedna naredba provjerava cijelu Fazu 1, pad je uvijek objašnjen i nijedna provjera se ne preskače tiho.

### COP-1.8 Ogledni paketi za preostalih 5 pilot-polja i krovna područja

Što: napisati ogledne pakete law, psychology, mechanical, history i computing u istom obliku kao economics, plus skeleton pakete za general i 8 područja, tako da lanac extends ima na što pokazivati.

Gdje: copilot-v1/examples/law.sample.json, psychology.sample.json, mechanical.sample.json, history.sample.json, computing.sample.json. Skeletoni: copilot-v1/examples/general.sample.json i copilot-v1/examples/podrucja/ s po jednim paketom po području, ili jedan paket po području u examples/, odluka u PR-u ovog zadatka i zapisana u README.

Kako:
1. Prvo pročitati economics.sample.json cijeli i zapisati njegov oblik: metapodaci, extends, pravila, pozitivan primjer, negativan primjer. Ostali paketi slijede taj oblik, ne izmišljaju novi.
2. Za svako od 5 polja napisati paket s točnim nnFieldCode iz COP-1.2, extends na svoje područje i najmanje 3 ogledna pravila koja pokazuju različite RuleKind vrste. Pravila su ogledna i to piše u paketu, na primjer oznakom sample true ili napomenom u README-u. Oznaka se dogovara u ovom zadatku i validator je poštuje.
3. Sadržaj oglednih pravila uzima se iz glavnog plana, Faza 3 opis po disciplinama, ali u oglednom opsegu: law norma i sudska praksa, psychology uzorak i instrument, mechanical mjerna jedinica i validacija, history primarni i sekundarni izvori, computing zahtjevi i testiranje. To dokazuje format, ne pokriva disciplinu.
4. Svako pravilo ima titleHr, messageHr i whyHr na hrvatskom, bez zabranjenih pojmova, i predicate koji je deklarativan.
5. Svaki paket ima pozitivan primjer, kratak izmišljen ulaz na kojem pravilo treba raditi, i negativan primjer, ulaz na kojem ne treba raditi. Oblik primjera slijedi economics paket. Ako economics oblik primjera ne može nositi ulaz za Fazu 2, to se zapisuje kao nalaz za Fazu 2, ne popravlja se širenjem sheme bez odluke.
6. Skeleton paketi za general i područja imaju metapodatke, extends prema general za područja i nula ili jedno ogledno pravilo. Svrha skeletona je da lanac extends i mapa prefiksa imaju cilj, ne da se u Fazi 1 pišu pravila područja.
7. Svaki paket prolazi validator iz COP-1.7 prije commita. Paket koji ne prolazi ne ulazi u PR kao gotov.

Test: validator prolazi na svih 6 pilot paketa i svim skeletonima. Svaki paket polja nasljeđuje točno svoje područje prema taksonomiji. Svako pravilo ima pozitivan i negativan primjer.

Kriterij gotovo: 6 od 6 pilot-polja ima ogledni paket, general i 8 područja imaju skeleton, i nijedan paket ne tvrdi da je produkcijska baza pravila.

### COP-1.9 Sidro anchor usklađeno sa sentence-roles-v1

Što: definirati sidro anchor tako da Copilot, sentence-roles i editor pokazuju na isto mjesto u radu istim oblikom podatka.

Gdje: čita se Institution_server/docs/contracts/sentence-roles-v1.md, točna putanja za provjeru. Piše se u copilot-v1/types.ts, copilot-v1/discipline-pack.schema.json ako sidro ulazi u paket, i copilot-v1/anchor.md.

Kako:
1. Otvoriti sentence-roles-v1.md i zapisati kako tamo izgleda sidro: nazivi polja, vrsta vrijednosti, što znači početak i kraj, je li raspon uključiv ili isključiv i na koju se verziju dokumenta sidro odnosi. Za provjeru sve, ništa se ne pretpostavlja iz naziva anchor.
2. Usporediti s oblikom iz glavnog plana, anchor s poljima block, start i end. Zapisati podudaranja i razlike u tablicu u anchor.md.
3. Odlučiti jedan oblik. Prijedlog: preuzeti oblik iz sentence-roles-v1 ako postoji, jer je ugovor koji već vrijedi, a Copilot se prilagođava. Ako sentence-roles sidro ne postoji ili ne pokriva blok, prijedlog se piše Danielu u odjeljak 9, ne odlučuje se tiho.
4. Definirati što sidro znači kad se dokument promijeni nakon što je smjernica izračunata: sidro vrijedi za verziju dokumenta na kojoj je izračunato i Faza 4 ga ne smije prikazati kao točno mjesto u novijoj verziji bez ponovnog izračuna. Točno ponašanje prikaza je Faza 4, značenje sidra je Faza 1.
5. Definirati prazno sidro za pravila razine cijelog rada, scope work, koja nemaju jedno mjesto u tekstu. Prazno sidro mora biti izričita vrijednost, ne nedostajuće polje koje svatko tumači drugačije.
6. U types.ts dodati ili ispraviti tip Anchor i u CopilotSuggestion zapisati kada je sidro obvezno, a kada prazno.
7. U anchor.md napisati 3 primjera: pravilo na odlomku, pravilo na poglavlju i pravilo na cijelom radu, s konkretnim vrijednostima sidra.

Test: primjeri iz anchor.md prolaze provjeru tipova i, ako sidro ulazi u shemu, validaciju sheme. Tablica usporedbe sa sentence-roles-v1 nema redak za provjeru bez vlasnika.

Kriterij gotovo: jedan oblik sidra, zapisan, s primjerima, i razlika prema sentence-roles-v1 ili ne postoji ili je Danielova odluka zapisana.

### COP-1.10 Testni primjeri za shemu i validator

Što: skup pozitivnih i negativnih primjera koji dokazuje da shema i validator rade ono što tvrde.

Gdje: copilot-v1/tests/ s podmapama prolaz i pad, i copilot-v1/tests/README.md koji za svaki primjer kaže što dokazuje.

Kako:
1. Pozitivni primjeri: svih 6 pilot paketa i skeletoni iz COP-1.8, plus najmanji mogući ispravan paket s jednim pravilom.
2. Negativni primjeri, svaki lomi točno jednu stvar: nedostaje whyHr, zabranjen pojam u messageHr, predicate s poljem code, nepoznato polje u paketu, extends na nepostojeći paket, ciklus u extends, duplikat id pravila, krivi nnFieldCode oblik, severity izvan enum popisa, prazan titleHr.
3. Svaki negativni primjer u README-u ima očekivani razlog pada i provjeru koja ga mora uhvatiti, shema ili validator i koja od provjera iz COP-1.7.
4. Test se pokreće jednom naredbom zapisanom u README-u i ispisuje prolaz ili pad po primjeru. Ako repozitorij ima postojeći način testiranja, za provjeru, testovi se uklapaju u njega, ne grade se drugi sustav.
5. Primjeri su izmišljeni i kratki. Negativan primjer sa zabranjenim pojmom smije sadržavati taj pojam samo zato što je testni primjer i to piše u README-u, da ga nitko ne kopira u produkcijsko pravilo.

Test: svi pozitivni prolaze, svi negativni padaju iz očekivanog razloga. Primjer koji padne iz drugog razloga nego što README kaže je neuspjeh testa, ne prolaz.

Kriterij gotovo: shema i validator imaju dokaz, ne tvrdnju, i novi izvođač jednom naredbom vidi da rade.

### COP-1.11 Dokumentacija, verzije i pravila promjene

Što: README i zapis odluka iz kojih Faza 2 može krenuti bez razgovora i bez pogađanja.

Gdje: copilot-v1/README.md i copilot-v1/ODLUKE.md.

Kako:
1. README sadrži: što je Faza 1, mapa datoteka, dvorazinski model u 10 redaka, kako se pokreće validator, kako se pokreću testovi, kako se dodaje novo polje korak po korak i što Faza 1 namjerno ne radi.
2. Postupak dodavanja novog polja piše se kao lista: taksonomija i nnFieldCode iz NN 3/2024, skeleton ili paket, extends na područje, mapa prefiksa, ogledna pravila s primjerima, validator, PR.
3. Pravila verzija: semver paketa, kada raste glavna, sporedna i zakrpna verzija, što znači promjena pravila za studenta koji ga je prigušio i kako rulesetHash nastaje iz paketa. Računanje hasha definira se ovdje kao pravilo, na primjer SHA-256 nad kanonskim JSON oblikom paketa poredanih po id, a provodi ga Faza 2. Kanonski oblik mora biti zapisan dovoljno točno da dva izvođača dobiju isti hash. Za provjeru postoji li već obrazac hasha u Lekta paketima, glavni plan spominje SHA-256 i L3 iz LEKTA-MOTOR.md, pa se obrazac preuzima od tamo ako postoji.
4. ODLUKE.md sadrži samo stvarne odluke s datumom i tko ih je donio. Prijedlozi koji čekaju Daniela ne pišu se kao odluke.
5. Poveznice iz DUCTURA-COPILOT.md na copilot-v1 datoteke provjeravaju se i popravljaju ako pokazuju na krivo mjesto.

Test: osoba koja nije radila Fazu 1 može iz README-a pokrenuti validator i testove i reći gdje bi dodala novo polje. Poveznice rade.

Kriterij gotovo: README je dovoljan za početak Faze 2, a ODLUKE.md ne sadrži nijednu izmišljenu odluku.

### COP-1.12 Završna provjera Faze 1

Što: provjera cijele faze prema odjeljku 10, bez pisanja novog sadržaja. Nalazi se ili popravljaju u zadatku kojem pripadaju ili zapisuju kao dug s vlasnikom.

Gdje: izvještaj u opisu završnog PR-a ili u copilot-v1/PROVJERA-FAZE-1.md, odluka u PR-u. Popravci idu u svoje zadatke, ne u ovaj.

Kako:
1. Pokrenuti validator i testove na spojenom mainu, ne na grani zadatka.
2. Proći kriterij gotovo svakog zadatka COP-1.1 do COP-1.11 i za svaki zapisati prolaz ili pad s dokazom, poveznicom na PR ili izlazom naredbe.
3. Provjeriti brojeve: prefiksi, paketi po području, pilot-polja, skeletoni. Brojevi se dobivaju naredbom, ne prepisuju iz ovog plana.
4. Provjeriti da nijedna datoteka Faze 1 ne uvozi AI ovisnost i da tekst rada nigdje ne napušta uređaj, jer u Fazi 1 nema koda koji bi ga slao i to mora ostati istina.
5. Popisati dugove koji ostaju za Fazu 2 i kasnije, svaki s vlasnikom i fazom u kojoj se rješava.

Test: odjeljak 10 ovog plana, stavka po stavka.

Kriterij gotovo: svaka stavka odjeljka 10 prolazi ili ima zapisan dug koji je Daniel prihvatio. Faza 2 ne počinje na neprovjerenoj Fazi 1.

## 6. Redoslijed PR-ova

Jedan zadatak, jedan PR, u repozitorij ductura/.github, svaki vezan na Institution_front_web_chrome#3688. PR #330 je temelj i ne trpa se u njega ostatak Faze 1, osim ako Daniel ne odluči drugačije u odjeljku 9.

| Red | PR | Zadatak | Ovisi o spojenom |
| --- | --- | --- | --- |
| 1 | COP-1.1 inventura i putanje | COP-1.1 | PR #330 stanje poznato |
| 2 | COP-1.2 taksonomija NN 3/2024 | COP-1.2 | COP-1.1 |
| 3 | COP-1.5 ugovor tipova | COP-1.5 | COP-1.2 |
| 4 | COP-1.6 shema paketa | COP-1.6 | COP-1.5 |
| 5 | COP-1.3 mapa 135 prefiksa | COP-1.3 | COP-1.2 |
| 6 | COP-1.4 nejasni prefiksi i valovi | COP-1.4 | COP-1.3 |
| 7 | COP-1.9 sidro anchor | COP-1.9 | COP-1.5 |
| 8 | COP-1.7 validator | COP-1.7 | COP-1.6, COP-1.3 |
| 9 | COP-1.8 ogledni paketi | COP-1.8 | COP-1.7 |
| 10 | COP-1.10 testovi sheme i validatora | COP-1.10 | COP-1.8 |
| 11 | COP-1.11 dokumentacija i verzije | COP-1.11 | COP-1.10 |
| 12 | COP-1.12 završna provjera | COP-1.12 | svi prethodni |

Usporedno se smije raditi COP-1.3 dok traju COP-1.5 i COP-1.6, jer mapa ovisi samo o taksonomiji. Usporedno se ne spaja PR koji ovisi o nesp spojenom PR-u, nego čeka ili se grana od maina i prilagođava kad ovisnost uđe. Naslagani PR-ovi jedan na drugog izbjegavaju se jer squash spajanje donjeg PR-a lomi gornji, što se već dogodilo na studentskom sučelju.

Svaki PR u opisu ima: ID zadatka, što je napravljeno, naredbu provjere i njezin izlaz, što nije napravljeno i što čeka Daniela ako čega ima.

## 7. Rizici i zamke

1. Brojevi 493 i 135 mogu biti zastarjeli u trenutku izvedbe. Zato COP-1.3 broji ponovno i razliku zapisuje, umjesto da popis namješta prema broju iz razgovora.
2. Prefiks ne mora značiti jedan fakultet. Može značiti sveučilište, studij ili staru oznaku ustanove. Mapa zato ima vrstu ustanove i sigurnost dodjele, a nejasno ostaje nejasno dok se ne provjeri.
3. Veleučilišta i akademije često pokrivaju više područja. Prisilna dodjela u jedno područje dala bi studentu krive smjernice od prvog dana, što je gore od general paketa i ručnog odabira.
4. Oznake NN 3/2024 i stare oznake NN 118/2009 miješaju se, psychology je primjer. Svaka oznaka u taksonomiji nosi izvor, a stara oznaka smije stajati samo kao napomena.
5. Umjetničko i interdisciplinarno područje možda nemaju brojčanu oznaku istog oblika kao ostala. Shema i validator to moraju dopustiti izričito, inače će prvi paket umjetničkog područja pasti na validaciji iz krivog razloga.
6. Shema koja dopušta nepoznata polja propustit će predicate s kodom kroz stražnja vrata. Zato additionalProperties false i popis dopuštenih polja, ne popis zabranjenih.
7. Validator koji preskače provjeru kad biblioteka nedostaje daje lažan prolaz. U PR-u #330 puna validacija nije rađena upravo zbog nedostajuće biblioteke, pa COP-1.7 to rješava kao uvjet prolaza, ne kao napomenu.
8. Zabranjeni pojmovi skrivaju se u padežima i bez dijakritika. Provjera bez normalizacije propustit će oblik koji student vidi kao zabranjen pojam.
9. Ogledni paketi lako postanu obećanje. Ako u paketu ne piše da je ogledni, netko će ga u Fazi 3 ili u prodaji citirati kao gotovu bazu pravila discipline. Oznaka oglednog paketa je obvezna.
10. Sidro izmišljeno u Fazi 1 bez sentence-roles-v1 napravit će dva oblika sidra u sustavu i Faza 4 će plaćati usklađivanje. Zato COP-1.9 čita ugovor prije definicije.
11. Hash bez kanonskog oblika JSON-a daje različit rezultat kod dva izvođača i ruši ponovljivost koju #3688 traži. Kanonski oblik se zapisuje u COP-1.11, ne ostavlja se Fazi 2 da ga pogodi.
12. Mapa prefiksa zastarijeva čim Lekta dobije nove pakete. U README mape zapisuje se datum popisa i naredba ponovnog popisa, a validator provjerava slažu li se zbrojevi, da zastarjelost bude vidljiva.
13. Faza 1 u repozitoriju ductura/.github lako se pomiješa s planovima drugih faza. Zato svaki PR nosi ID zadatka i veže se na #3688, a dokumentacija faze stoji uz DUCTURA-COPILOT.md.
14. Preširoka Faza 1. Svaki zadatak koji počne pisati motor, pravila produkcije ili sučelje izlazi iz faze i vraća se u svoju fazu, inače Faza 1 nikad ne završi i Faza 2 nema stabilan ugovor.

## 8. Što se ne smije tvrditi nakon Faze 1

- Ne smije se tvrditi da Copilot radi, da prepoznaje disciplinu ili da daje smjernice. To je Faza 2 i Faza 4.
- Ne smije se tvrditi da 6 pilot-polja pokriva hrvatske fakultete. Pokrivenost Faze 1 je general plus krovno područje za sve prefikse iz mape i dubinsko polje za 6 pilot-polja.
- Ne smije se tvrditi da su ogledna pravila provjerena na stvarnim radovima. Provjerena su na shemi, validatoru i izmišljenim primjerima.
- Ne smije se tvrditi da je mapa prefiksa službeni registar ustanova. Mapa je radni popis iz Lekta paketa s izvorima dodjele, ne registar.

## 9. Odluke koje čekaju Daniela

Svaka odluka ima prijedlog, da Daniel može odgovoriti kratko. Nijedna se ne provodi prije odgovora.

1. Ide li ostatak Faze 1 u PR #330 ili u nove PR-ove po zadatku. Prijedlog: novi PR-ovi, jedan zadatak jedan PR, PR #330 ostaje temelj kako je pushan.
2. Korijenska mapa Faze 1 u ductura/.github, ako COP-1.1 nađe više od jedne razumne mogućnosti. Prijedlog: uz DUCTURA-COPILOT.md, copilot-v1 kao podmapa.
3. Prefiksi s više područja: krovno područje po većini paketa, interdisciplinarno ili general do ručnog odabira studenta. Prijedlog: general do ručnog odabira, jer krivo područje daje krive smjernice, a general daje opće.
4. Jezik validacijske skripte ako repozitorij nema ustaljen izbor. Prijedlog: jezik koji repozitorij već koristi za skripte, bez nove ovisnosti u produkciji.
5. Kako se rješava biblioteka za punu validaciju sheme draft 2020-12. Prijedlog: razvojna ovisnost zaključane verzije samo za validaciju, bez utjecaja na aplikaciju.
6. Oblik sidra ako sentence-roles-v1 nema sidro koje pokriva blok. Prijedlog: preuzeti sentence-roles oblik i proširiti ga jednim poljem, umjesto drugog oblika sidra.
7. Oznaka oglednog paketa u JSON-u. Prijedlog: polje sample s vrijednošću true, validator ga provjerava i Faza 3 ga mora ukloniti kad paket postane produkcijski.
8. Dubina lanca extends. Prijedlog: najviše general pa područje pa polje, dublje samo uz novu odluku.
9. Prvih 5 kandidata za sljedeći val polja iz COP-1.4. Prijedlog dolazi s brojevima iz mape, Daniel bira redoslijed ili potvrđuje pravilo.

## 10. Završna provjera cijele faze

Faza 1 je gotova kad sve stavke prolaze na spojenom mainu repozitorija ductura/.github:

1. PR #330 stanje je poznato i korijenska mapa Faze 1 je zapisana.
2. Taksonomija ima 8 područja plus general i 6 pilot-polja, svako s nnFieldCode ili zapisanom iznimkom i izvorom u NN 3/2024.
3. Psychology oznaka je 5.07 prema NN 3/2024, sa zapisanom napomenom o staroj 5.06.
4. Mapa ima redak za svaki prefiks iz Institution_server/server/domain/lekta/paketi/, broj prefiksa je izbrojen naredbom i svaki nejasni redak ima razlog, izvor ili prijedlog za Daniela.
5. Svaki prefiks ima ScientificAreaId ili zapisanu odluku da ide na general do ručnog odabira. Nijedan prefiks nije bez rješenja.
6. DisciplineId u mapi postoji samo za jednoznačne prefikse pilot-polja, ostali su null.
7. types.ts prolazi provjeru tipova, svako polje ima komentar značenja i predicate je deklarativan po definiciji.
8. Shema i types.ts slažu se polje po polje, nepoznata polja se odbijaju i predicate ne može nositi kod.
9. Validator jednom naredbom provjerava shemu, zabranjene pojmove, bez AI ovisnosti, extends lance, jedinstvenost, mapu i whyHr, i pada s razlogom kad nešto ne valja.
10. Ogledni paketi postoje za svih 6 pilot-polja, general i 8 područja imaju skeleton, svaki paket je označen kao ogledni i prolazi validator.
11. Svako ogledno pravilo ima whyHr, pozitivan primjer i negativan primjer.
12. Sidro anchor ima jedan oblik, usklađen sa sentence-roles-v1 ili s Danielovom odlukom zapisanom u ODLUKE.md, i primjere za odlomak, poglavlje i cijeli rad.
13. Testovi sheme i validatora prolaze jednom naredbom, pozitivni prolaze i negativni padaju iz očekivanog razloga.
14. README objašnjava mapu datoteka, pokretanje validatora i testova i postupak dodavanja novog polja.
15. Pravila verzija i kanonski oblik za rulesetHash su zapisani dovoljno točno za ponovljiv hash.
16. ODLUKE.md sadrži samo stvarne odluke s datumom, a otvorene odluke iz odjeljka 9 ili su riješene ili su zapisane kao dug s vlasnikom.
17. Nijedna datoteka Faze 1 ne uvozi AI ovisnost i nijedan zadatak Faze 1 nije dirao editor, poslužitelj ni produkciju.
18. Dugovi za Fazu 2 i kasnije popisani su s vlasnikom i fazom rješavanja.

Kad svih 18 stavki prođe, Faza 1 se zatvara i tek tada počinje detaljan plan i izvedba Faze 2.

## Dodatak 2026-12-28, vrsta rada kao dimenzija

Usporedba s Antigravityjevim radom pokazala je rupu: vrsta rada bila je spomenuta, ali ne kao dimenzija pravila. U Fazi 1 u ugovor ulazi WorkTypeId: seminar, zavrsni, diplomski, doktorski, ostalo. Očekivana poglavlja u paketu nose requiredFor po vrsti rada, a pravilo može vrijediti samo za neke vrste. Nepoznata vrsta rada znači general pravila bez obveznih poglavlja po vrsti, ne nagađanje. Tip i shema mijenjaju se u COP-1.5 i COP-1.6, ogledni paketi u COP-1.8 nose barem jedan primjer po vrsti rada.

## Dodatak 2026-12-28, sve vrste radova i sve discipline

Vrsta rada nije samo seminar, završni, diplomski i doktorski. Taksonomija u 2 razine iz dokumenta VRSTE-RADOVA-HR.md: 8 glavnih vrsta, kratki_kolegijski (esej, osvrt, referat, recenzija), pravni_akt (podnesak, tužba, žalba), seminarski, zavrsni_studija (završni, diplomski, specijalistički stručni, specijalistički poslijediplomski, magistarski, doktorski), znanstveni_clanak, prakticni (praksa, laboratorij, projekt, poslovni plan, tehnički projekt), prikazni (prezentacija, poster, portfolio), ostalo. Specijalistički ima dvije podvrste i ne spaja se u jednu. Vrsta se ne pogađa za obvezna pravila. Sve discipline: 8 područja pokrivaju sve fakultete od prvog dana, dubinska polja idu u valovima po mapi 135 prefiksa, svako polje NN 3/2024 dobiva vlasnika i redoslijed, ne ostaje bez plana. Rupe i nove ideje su u RUPE-AUDIT.md, USPOREDBA-INTERNET.md i NOVE-IDEJE.md u istoj mapi.

## Dodatak 2026-12-28, zadaci iz audita rupa, dio B

Zadaci iz audita rupa od 2026-12-28, dio B, upisani 2026-12-28 uz Danielovo odobrenje. Izvor: copilot-rupe-audit-2026-12-28.md, rupe R-01, R-06, R-22 i R-31. Redoslijed zatvaranja iz audita: prije koda Faze 1 idu R-01, R-06 i R-22.

### COP-1.13 Vrste radova izvan četiri (R-01)

Faza: 1. Važnost: visoka. Izvor: audit rupa R-01.

Opis: Dodatak o vrsti rada ima samo seminar, završni, diplomski, doktorski i ostalo. Nedostaju specijalistički rad, esej, podnesak, stručni izvještaj, projektni rad, prikaz slučaja, recenzija, prijevod s komentarom, umjetnički rad s obrazloženjem, laboratorijski izvještaj i grupni rad. Fakulteti zadaju upravo te oblike, a pravila za diplomski rad na eseju stvaraju lažne alarme. Popis vrsta uzima se iz Lekta paketa i pravilnika fakulteta, u skladu s taksonomijom od 8 glavnih vrsta iz dodatka ovog plana, i WorkTypeId se proširuje prije zaključavanja tipova u COP-1.5. Prije koda Faze 1.

Vlasnik: izvođač Faze 1, popis vrsta potvrđuje Daniel.

Kriterij gotovosti: WorkTypeId i shema iz COP-1.5 i COP-1.6 sadrže sve vrste s popisa, svaka vrsta ima izvor u Lekta paketu ili pravilniku, nepoznata vrsta i dalje znači general pravila bez nagađanja, validator i testovi prolaze.

### COP-1.14 Engleski radovi na hrvatskim fakultetima (R-06)

Faza: 1. Važnost: visoka. Izvor: audit rupa R-06.

Opis: Planovi pretpostavljaju hrvatski tekst, stemove i whyHr. Studiji na engleskom i radovi na engleskom nisu spomenuti, a dio fakulteta prodaje studije na engleskom i tamo bi Copilot šutio ili griješio. Jezik rada ulazi kao dimenzija ugovora: languageId s vrijednostima hr i en. Engleski stemovi i pravila rade se tek u valu Faze 3, u Fazi 1 samo ugovor. Prije koda Faze 1.

Vlasnik: izvođač Faze 1.

Kriterij gotovosti: Ugovor tipova i shema nose languageId hr i en, ogledni paket prolazi validator s obje vrijednosti, a plan Faze 3 ima val za engleske stemove ili zapisan dug s vlasnikom.

### COP-1.15 Sukob pravila fakulteta i Copilota, redoslijed prednosti (R-22)

Faza: 1. Važnost: srednja. Izvor: audit rupa R-22.

Opis: Faza 5 gasi pravilo po kolegiju, ali sukob krovnog pravila i pravilnika fakulteta u Fazama 1 do 4 nije riješen. U ugovor se upisuje redoslijed prednosti: zadatak, fakultet, polje, područje, general. Niže pravilo koje proturječi višem ne prikazuje se studentu. Prije koda Faze 1.

Vlasnik: izvođač Faze 1, redoslijed potvrđuje Daniel.

Kriterij gotovosti: Redoslijed prednosti zapisan je u ugovoru i dokumentaciji, test s proturječnim pravilima dviju razina pokazuje samo više pravilo, validator odbija paket bez razine prednosti.

### COP-1.16 Održavanje mape 135 prefiksa (R-31)

Faza: 1. Važnost: niska. Izvor: audit rupa R-31.

Opis: Mapa prefiksa radi se jednom, a fakulteti se spajaju i mijenjaju naziv. Uvodi se godišnja provjera mape skriptom: usporedba s Lekta paketima i popisom ustanova, razlike se zapisuju kao zadaci, ne popravljaju tiho.

Vlasnik: izvođač Faze 1, godišnji pregled ima imenovanog vlasnika u README-u mape.

Kriterij gotovosti: Skripta jednom naredbom ispisuje nove, nestale i preimenovane prefikse, prvi godišnji pregled ima datum i vlasnika zapisanog u README-u mape.
