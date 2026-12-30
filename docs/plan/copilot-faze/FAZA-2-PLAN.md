# Ductura Copilot, Faza 2: čista deterministička jezgra, MVP engine

> **Zastarjela taksonomija vrsta radova u ovom dokumentu, 2026-12-29.** Dodatak s vrstama seminar, završni, diplomski, doktorski i nepoznata ne vrijedi. Kanonska je 8 glavnih s 33 podvrste iz copilot-vrste-radova-hr-2026-12-28.md odjeljak 6, strojno taxonomy/vrste-radova.json.

Datum: 2026-12-28
Status: detaljan plan izvedbe, ništa od ovoga još nije napravljeno u ovom dokumentu
Izvorni zadatak: Institution_front_web_chrome#3688
Specifikacija: [DUCTURA-COPILOT.md](../DUCTURA-COPILOT.md) uz [PLAN.md](../PLAN.md)
Prethodna faza: Faza 1, tipovi, JSON shema, taksonomija i paketi pravila
Sljedeća faza: Faza 3, početna verzionirana baza pravila
Vidljivost: samo student, bez mentorski prikaza, bez ocjene i bez postotka

## 1. Cilj Faze 2

Napraviti čistu determinističku jezgru u TypeScriptu koja iz strukturiranog ulaza rada i verzioniranih paketa pravila vraća isti izlaz za isti ulaz, bez sučelja, bez mreže, bez AI-ja, bez LLM-a, bez ML modela i bez čitanja ritma pisanja.

Jezgra mora znati:

1. izvući značajke iz naslova, poglavlja, odlomaka, citata, tablica, slika, formula i brojeva s jedinicama,
2. prepoznati područje i pilot-polje po dvorazinskom modelu iz Faze 1,
3. prepoznati metodologiju ili pošteno vratiti unknown,
4. odrediti fazu pisanja,
5. ocijeniti deklarativna pravila bez eval funkcije i bez izvođenja koda iz paketa,
6. spojiti general, krovno područje, pilot-polje i metodološka pravila,
7. ukloniti duplikate i vratiti najviše 1 do 3 aktivne smjernice za trenutno poglavlje, uz broj skrivenih,
8. raditi u Web Workeru i ponovno računati samo promijenjene blokove,
9. dokazati testovima byte-identičan izlaz za isti ulaz i istu verziju paketa.

Faza 2 ne gradi kartice, gumbe, drawer, IndexedDB ni ručni odabir u sučelju. To je Faza 4. Faza 2 prima ručni odabir i prigušena pravila kao ulazne podatke, ali ih ne sprema.

Faza 2 ne piše sadržaj pravila za svih 6 pilot-polja. To je Faza 3. Za testove Faze 2 koriste se mali testni paketi i ogledni paket iz Faze 1, jasno označeni kao testni.

## 2. Ulaz i izlaz

### 2.1 Ulaz

Točan oblik tipova dolazi iz Faze 1. Prije prvog zadatka treba provjeriti stvarne izvoze iz copilot-v1/types.ts u PR-u ductura/.github#330 i prenijeti ih bez preimenovanja, ili zabilježiti odstupanje. Nepoznato: točna imena svih polja u konačnoj verziji Faze 1, za provjeru pri početku COP-2.1.

Logički ulaz jezgre:

- CopilotInput: naslov rada, ključne riječi ako postoje, ciljni broj riječi ako postoji, trenutno poglavlje ako postoji, popis blokova u redoslijedu dokumenta.
- Svaki blok: stabilan id, vrsta bloka, razina naslova ako je naslov, tekst, pripadajuće poglavlje, oznake za citat, tablicu, sliku, formulu, kod i popis literature, ako te oznake postoje u ulazu iz Faze 4. Koje oznake editor stvarno daje, za provjeru u Fazi 4. U Fazi 2 adapter prima već pripremljen ulaz i ne čita TipTap dokument.
- Paketi pravila: general, 8 krovnih područja i 6 pilot-polja, svaki s packId, verzijom, extends vezom i hash vrijednosti, točan oblik iz Faze 1.
- ManualOverride: ručno odabrano područje ili polje, oznaka je li odabir zaključan, ručna metodologija ako postoji.
- mutedRuleIds: popis prigušenih pravila za ovaj rad.
- Konfiguracija praga: verzija konfiguracije klasifikacije, da promjena praga bude vidljiva u izlazu i testovima.

Jezgra ne prima: brzinu tipkanja, pauze, vrijeme provedeno u poglavlju, povijest verzija, podatke o studentu, ocjenu, komentare mentora. Ako takvo polje stigne u ulazu, jezgra ga ne koristi.

### 2.2 Izlaz

CopilotOutput iz Faze 1, logički:

- packVersions: verzija svakog aktivnog paketa,
- rulesetHash: hash aktivnog skupa paketa,
- activeArea: prepoznato krovno područje ili null,
- activeDisciplines: aktivna pilot-polja, prazno kad nijedno nije pouzdano,
- detectionStatus: confident, interdisciplinary, uncertain ili manual,
- detectionScores: bodovi svih kandidata, sortirani stabilno,
- methodology: prepoznata metodologija ili unknown,
- phase: okvir, pisanje, dorada ili pred_predaju,
- suggestions: najviše 3 aktivne smjernice za trenutno poglavlje,
- hiddenCount: broj ostalih smjernica iza prikaza sve,
- svaka smjernica: ruleId, ruleVersion, packId, packVersion, chapterId ili null, anchor ako postoji, titleHr, messageHr, whyHr, severity, action.

Izlaz ne sadrži postotak kvalitete, postotak AI-ja, ocjenu ni tvrdnju o studentu. Bod klasifikacije je interni broj za objašnjenje prepoznavanja područja i ne prikazuje se kao ocjena rada. Hoće li se bod uopće prikazivati studentu, odluka je Faze 4.

## 3. Ovisnost o Fazi 1

Faza 2 počinje tek kad je Faza 1 završena do kraja. Potrebno iz Faze 1:

1. Konačni tipovi: ScientificAreaId s 8 područja i general, PilotDisciplineId sa 6 pilot-polja, MethodologyId, WritingPhase, RulePredicate, CopilotRule, DisciplinePack, CopilotInput, CopilotOutput, ManualOverride.
2. JSON shema paketa i validacija paketa prije ulaska u jezgru.
3. Model nasljeđivanja: pilot-polje nasljeđuje krovno područje preko extends, krovno područje nasljeđuje general, ili točan redoslijed koji Faza 1 zapiše. Jezgra ne pogađa nasljeđivanje.
4. Ogledni paket economics i oblik testnog paketa s pozitivnim i negativnim primjerom.
5. Mapa 135 prefiksa iz Lekta paketa na područje i polje, ako je Faza 1 isporuči. Jezgra mapu čita kao podatak, ne ugrađuje je u kod.
6. Popis zabranjenih pojmova za titleHr, messageHr i whyHr.
7. Odluka o sidru anchor: block, start, end, usklađeno s postojećim ugovorom, za provjeru.

Ako nešto od toga nedostaje, Faza 2 to ne nadomješta izmišljenim tipom. Zadatak staje, nedostatak se zapisuje u PR i vraća se u Fazu 1.

## 4. Gdje se gradi

Repozitorij: ductura/Institution_front_web_chrome
Osnovna mapa: packages/app/src/host/editor/copilot/

Predložene datoteke, svaka nastaje u svom zadatku:

- packages/app/src/host/editor/copilot/types.ts, prijenos ili re-export ugovora iz Faze 1, bez novih značenja
- packages/app/src/host/editor/copilot/features.ts, extractFeatures
- packages/app/src/host/editor/copilot/normalize.ts, tanki adapter na postojeću normalizaciju
- packages/app/src/host/editor/copilot/classify.ts, classifyDisciplines
- packages/app/src/host/editor/copilot/methodology.ts, detectMethodology
- packages/app/src/host/editor/copilot/phase.ts, detectPhase
- packages/app/src/host/editor/copilot/predicate.ts, tumač deklarativnih uvjeta
- packages/app/src/host/editor/copilot/evaluate.ts, evaluateRules
- packages/app/src/host/editor/copilot/rank.ts, rankAndFilter
- packages/app/src/host/editor/copilot/engine.ts, spajanje svih koraka u runCopilot
- packages/app/src/host/editor/copilot/cache.ts, inkrementalni cache po bloku
- packages/app/src/host/editor/copilot/worker.ts, ulaz Web Workera
- packages/app/src/host/editor/copilot/worker-protocol.ts, poruke i requestId
- packages/app/src/host/editor/copilot/canonical.ts, kanonski JSON za byte-identičan izlaz
- packages/app/src/host/editor/copilot/index.ts, javni izvozi jezgre
- packages/app/src/host/editor/copilot/fixtures/, testni radovi i testni paketi
- testovi uz svaku datoteku, po konvenciji repozitorija, za provjeru pri COP-2.1

Postojeći moduli koji se koriste, bez prepisivanja:

- packages/app/src/host/editor/assist/blocks.ts, chaptersOf, ownAndSub, norm, točna imena i potpisi za provjeru prije uvoza
- packages/app/src/host/editor/assist/next-step.ts, nextSteps i holesOf kao mogući izvor general signala, samo ako se uklapa u deklarativna pravila, za provjeru
- packages/app/src/host/editor/hints/hints-model.ts, sentences, REG, CLAIM, DEF, CONN, stemRe, točni izvozi za provjeru
- packages/app/src/host/editor/lekta-core/advice.ts, obrazac paragraphSteps za inkrementalno računanje, točan potpis za provjeru

Pravilo: jezgra uvozi iz postojećih modula samo kroz tanki adapter u normalize.ts ili features.ts. Ako postojeći modul vuče sučelje, mrežu ili stanje editora, ne uvozi se izravno. Tada se potrebna čista funkcija izdvaja u zasebnom PR-u, uz test da staro ponašanje ostaje isto. Kružne ovisnosti nisu dopuštene.

## 5. Zadaci redom

### COP-2.1 Ugovor, mapa i testna konvencija

Što: prenijeti tipove iz Faze 1 u copilot/types.ts, napraviti index.ts s praznim ili minimalnim izvozima, zapisati konvenciju testova i provjeriti točne izvoze postojećih modula.
Gdje: packages/app/src/host/editor/copilot/types.ts i index.ts.
Kako korak po korak:
1. Pročitati konačne tipove Faze 1 i usporediti ih s glavnim planom.
2. Zapisati u PR opis svako odstupanje imena ili polja, bez tihog preimenovanja.
3. Provjeriti izvoze blocks.ts, next-step.ts, hints-model.ts i advice.ts čitanjem koda, ne iz plana.
4. Provjeriti kako repozitorij imenuje unit testove i kako pokreće jedan test.
5. Dodati test koji uvozi tipove i provjerava da javni izvozi postoje.
Test: typecheck ciljanog paketa i jedan unit test uvoza.
Gotovo kad: tipovi se prevode, nema novog značenja u odnosu na Fazu 1, nepoznati izvozi su zapisani kao za provjeru ili razriješeni čitanjem koda.

### COP-2.2 Kanonski izlaz i determinističnost

Što: canonical.ts, stabilno sortiranje i kanonski JSON.
Gdje: packages/app/src/host/editor/copilot/canonical.ts.
Kako korak po korak:
1. Definirati compareText po kodnim točkama, bez localeCompare, jer rezultat ovisi o okruženju.
2. Definirati stabilan sort s izričitim ključem i završnim tie-break ključem po id vrijednosti.
3. Napisati canonicalStringify: ključevi objekta sortirani, polja zadržavaju redoslijed koji je jezgra odredila, brojevi zaokruženi na dogovoreni broj decimala prije izlaza.
4. Zabraniti Date.now, Math.random i čitanje okruženja u jezgri, provjerom u testu pretraživanjem izvora mape copilot.
5. Odlučiti kako se računa rulesetHash. Prijedlog: hash dolazi iz manifesta paketa iz Faze 1 i jezgra ga ne računa sinkrono. Ako ga jezgra mora računati, radi to asinkrono u workeru preko crypto.subtle, za provjeru.
Test: isti objekt s različitim redoslijedom ključeva daje isti string, sort je stabilan, izvor nema zabranjene pozive.
Gotovo kad: kanonski string je byte-identičan u ponovljenom pokretanju i u obrnutom redoslijedu ulaznih ključeva.

### COP-2.3 extractFeatures

Što: čista funkcija koja iz CopilotInput radi Features, bez klasifikacije i bez pravila.
Gdje: packages/app/src/host/editor/copilot/features.ts i normalize.ts.
Kako korak po korak:
1. Pročitati blokove redom i sačuvati redoslijed, id i pripadajuće poglavlje.
2. Izdvojiti naslov rada, ključne riječi, naslove poglavlja po razini, sažetak i uvod ako se mogu prepoznati po naslovu ili oznaci, inače ostaviti prazno, bez pogađanja.
3. Za svaki blok izračunati normaliziran tekst preko norm iz blocks.ts, kroz adapter.
4. Označiti blokove koji se izuzimaju iz klasifikacije stila: kod, doslovni citat i popis literature. Oznaka dolazi iz ulaza ili iz vrste bloka. Ako ulaz to ne razlikuje, zapisati kao za provjeru i ne izmišljati heuristiku u ovom zadatku.
5. Izdvojiti signale: citati u tekstu, tablice, slike, formule, brojevi, brojevi s jedinicom, brojevi bez jedinice, godine i razdoblja, reference na tablicu i sliku u tekstu.
6. Izdvojiti rečenice samo gdje trebaju pravilima, preko sentences iz hints-model.ts ako je izvoz čist, inače vlastito dijeljenje u features.ts uz testove na hrvatskim kraticama.
7. Izračunati broj riječi po poglavlju i ukupno, broj poglavlja, prisutnost osnovnih dijelova i praznine kao sirove signale, bez poruke studentu.
8. Svaki signal nosi blockId i chapterId, a gdje je moguće i start i end u izvornom tekstu.
Test: fixtures s naslovima, citatom, tablicom, formulom, popisom literature i kodom. Ulaz se ne mijenja, provjeriti dubokim zamrzavanjem ulaza u testu.
Gotovo kad: isti ulaz daje iste Features, izuzeti blokovi ne ulaze u klasifikacijske signale, signali nose točno sidro.

### COP-2.4 Inkrementalni cache po bloku

Što: cache.ts, ponovno računanje samo promijenjenih blokova, po obrascu paragraphSteps iz lekta-core/advice.ts.
Gdje: packages/app/src/host/editor/copilot/cache.ts, koristi ga features.ts.
Kako korak po korak:
1. Ključ cachea: hash sadržaja bloka, vrsta bloka i verzija extractora. Ne koristiti vrijeme ni redni broj poziva.
2. Hash mora biti deterministički i sinkron za male blokove. Odabir hash funkcije za provjeru prema onome što repozitorij već koristi. Ne uvoditi novu ovisnost bez odluke.
3. Cache je ograničen po broju unosa, s uklanjanjem najstarijeg unosa po redoslijedu umetanja, bez čitanja sata.
4. Promjena paketa pravila ne poništava Features cache, jer značajke ne ovise o pravilima. Promjena verzije extractora poništava sve.
5. Cache živi samo u memoriji workera. Ništa se ne sprema na disk u Fazi 2.
Test: drugi prolaz bez promjene ne računa blokove ponovno, promjena jednog bloka računa samo taj blok, izlaz s cacheom jednak je izlazu bez cachea byte za byte.
Gotovo kad: cache ne mijenja rezultat, samo vrijeme, i to dokazuje test jednakosti.

### COP-2.5 classifyDisciplines

Što: bodovanje područja i pilot-polja, pragovi i četiri ishoda.
Gdje: packages/app/src/host/editor/copilot/classify.ts.
Kako korak po korak:
1. Ako ManualOverride ima zaključan odabir, vratiti manual i taj odabir, bez bodovanja. Bodovi se tada vraćaju prazni ili kao zadnji izračun, odluka u COP-2.5 i zapisana u testu.
2. Rječnici pojmova dolaze iz paketa, ne iz koda. Svaki pojam ima težinu i oblik za podudaranje, točan oblik iz Faze 1.
3. Bodovanje po izvoru: naslov rada puta 3, naslovi poglavlja puta 2, sažetak i uvod puta 1.5, tijelo teksta puta 1.
4. Cap po pojmu: jedan pojam može donijeti najviše dogovoreni broj bodova u tijelu teksta, da ponavljanje jedne riječi ne prevlada. Početna vrijednost za kalibraciju, ne konačna istina.
5. Bodovati prvo 8 krovnih područja, zatim 6 pilot-polja unutar i izvan pobjedničkog područja, da interdisciplinarni rad iz dva područja ne nestane.
6. Pragovi, početne vrijednosti za kalibraciju na testnom skupu iz COP-2.11: confident kad je najviši bod najmanje prag i drugi je manji od 0.75 najvišeg. Interdisciplinary kad su dva kandidata najmanje prag i drugi je najmanje 0.75 najvišeg. Uncertain kad nijedan nije najmanje prag.
7. Kod uncertain aktivan je samo general i, ako krovno područje prijeđe niži prag područja, to područje bez pilot-polja. Hoće li se to raditi, odluka za Daniela u odjeljku 9.
8. Kod interdisciplinary aktivna su oba kandidata, najviše dva, treći se ne dodaje.
9. Sortiranje bodova: bod silazno, zatim id uzlazno po kodnim točkama.
10. Bod se zaokružuje na dogovorene decimale prije izlaza, da zbrajanje u različitim okruženjima ne promijeni byte izlaza.
Test: po jedan jasan primjer za svako pilot-polje, interdisciplinarni primjer, nepoznata tema, ručni odabir, ponovljena riječ ne prevladava, naslov vrijedi više od tijela.
Gotovo kad: četiri ishoda rade na fixtures, pragovi su u jednoj konfiguraciji s verzijom, promjena praga mijenja verziju konfiguracije.

### COP-2.6 detectMethodology

Što: prepoznavanje metodologije iz poglavlja metode i signalnih pojmova.
Gdje: packages/app/src/host/editor/copilot/methodology.ts.
Kako korak po korak:
1. Ručna metodologija iz ManualOverride ima prednost, ako postoji.
2. Signali dolaze iz paketa: nazivi poglavlja metode, pojmovi poput anket i ispitanic za survey_quantitative, intervju i kodiranj za qualitative_interview, sustavni pregled i prisma za literature_review, ostale metodologije po popisu iz Faze 1.
3. Poglavlje metode nosi veću težinu od tijela teksta, naslov rada manju od poglavlja metode. Točne težine za kalibraciju.
4. Ispod praga rezultat je unknown. Ne birati najbližu metodologiju.
5. Dvije metodologije iznad praga: vratiti jaču i zapisati drugu u internom rezultatu za testove. Hoće li izlaz nositi obje, odluka za Daniela. Prijedlog: u Fazi 2 samo jedna, da pravila ostanu predvidljiva.
Test: svaka metodologija iz Faze 1 ima pozitivan primjer, rad bez metode daje unknown, spomen ankete u literaturi ne aktivira anketnu metodologiju jer je popis literature izuzet.
Gotovo kad: unknown je pošten ishod, a ne greška, i nijedna metodologija se ne aktivira iz izuzetih blokova.

### COP-2.7 detectPhase

Što: faza pisanja iz strukture i udjela ciljnog broja riječi.
Gdje: packages/app/src/host/editor/copilot/phase.ts.
Kako korak po korak:
1. Ako student ručno odabere provjeru pred predaju, faza je pred_predaju. Ulazno polje za to dolazi iz Faze 4, u Fazi 2 je opcionalan ulaz.
2. Bez ciljnog broja riječi faza se određuje samo iz strukture: nedostaju osnovna poglavlja znači okvir, struktura potpuna znači dorada. Srednja faza bez cilja, za provjeru i odluku.
3. S ciljem: okvir ispod 15 posto cilja ili bez osnovnih poglavlja, pisanje od 15 do 80 posto, dorada od 80 do 95 posto uz potpunu strukturu, pred_predaju od 95 posto.
4. Granice su uključive na donjoj strani i zapisane u testu, da 15, 80 i 95 posto ne ovise o tumačenju.
5. Faza ne čita vrijeme, rok predaje ni povijest pisanja.
Test: granične vrijednosti, bez cilja, nepotpuna struktura s puno riječi, ručna provjera pred predaju.
Gotovo kad: svaka granica ima test i faza je ista za isti ulaz.

### COP-2.8 Tumač deklarativnih uvjeta

Što: predicate.ts, izvođenje RulePredicate bez eval i bez Function konstruktora.
Gdje: packages/app/src/host/editor/copilot/predicate.ts.
Kako korak po korak:
1. Popis dopuštenih operatora dolazi iz sheme Faze 1. Nepoznat operator znači odbijanje pravila i zapis u internom rezultatu, ne tiho preskakanje.
2. Operatori se izvode nad Features, ne nad sirovim dokumentom.
3. Svaki operator vraća istinu ili laž i sidro pogotka, blockId, chapterId, start i end gdje postoji.
4. Ograničiti dubinu i broj čvorova uvjeta, da loš paket ne zaustavi worker. Granice za provjeru prema shemi Faze 1.
5. Regularni izrazi iz paketa: dopušteni samo ako ih shema dopušta, uz provjeru duljine i zabranu opasnih konstrukcija. Ako shema to ne rješava, vratiti pitanje u Fazu 1. Prijedlog: u Fazi 2 bez regularnih izraza iz paketa, samo pojmovi i signali.
Test: svaki operator pozitivno i negativno, nepoznat operator, predubok uvjet, uvjet bez sidra.
Gotovo kad: nijedan paket ne može izvesti kod, a svaki pogodak ima sidro ili izričito null.

### COP-2.9 evaluateRules

Što: spajanje paketa po nasljeđivanju i ocjenjivanje pravila.
Gdje: packages/app/src/host/editor/copilot/evaluate.ts.
Kako korak po korak:
1. Složiti aktivne pakete redom: general, krovno područje, pilot-polje, metodološki dodatak. Kod interdisciplinary oba polja i njihova područja, bez dupliranja general paketa.
2. Pravilo s istim id u užem paketu zamjenjuje pravilo iz šireg paketa. Zamjena se zapisuje u internom rezultatu za test.
3. Filtrirati pravila po fazi pisanja i metodologiji prije ocjenjivanja.
4. Za svako pravilo pozvati tumač uvjeta nad Features.
5. Pogodak postaje smjernica s whyHr iz paketa i sidrom pogotka. Jezgra ne sastavlja novu rečenicu studentu, osim umetanja sidra ili naziva poglavlja ako Faza 1 to dopušta.
6. Provjeriti zabranjene pojmove u titleHr, messageHr i whyHr. Pravilo sa zabranjenim pojmom se odbija i zapisuje, ne prikazuje.
7. mutedRuleIds uklanja pravilo prije rangiranja.
Test: nasljeđivanje, zamjena pravila, filter faze, filter metodologije, prigušeno pravilo, zabranjen pojam, interdisciplinary bez dupliranja.
Gotovo kad: aktivni skup pravila je točno određen ulazom i verzijama paketa, bez ovisnosti o redoslijedu paketa u ulazu.

### COP-2.10 rankAndFilter i runCopilot

Što: rangiranje, deduplikacija, najviše 3 aktivne, i spajanje cijele jezgre.
Gdje: packages/app/src/host/editor/copilot/rank.ts i engine.ts.
Kako korak po korak:
1. Deduplikacija po paru ruleId i chapterId. Kod istog para zadržati pogodak s prvim sidrom u redoslijedu dokumenta.
2. Rang: severity important prije recommended prije hint, zatim pogodak u trenutnom poglavlju prije ostalih, zatim specifičnost pilot-polje prije područja prije general, zatim ruleId uzlazno.
3. Aktivne smjernice su prve 3 za trenutno poglavlje. Ako trenutno poglavlje nije zadano, prve 3 iz cijelog rada.
4. hiddenCount je broj ostalih smjernica nakon deduplikacije i prigušenja.
5. runCopilot spaja redom: extractFeatures, classifyDisciplines, detectMethodology, detectPhase, evaluateRules, rankAndFilter.
6. runCopilot je čista funkcija osim cachea koji prima kao opcionalan ulaz. Bez cachea rezultat je isti.
Test: rangiranje na namjerno izjednačenim pravilima, deduplikacija, najviše 3, hiddenCount, cijeli prolaz na oglednom radu.
Gotovo kad: izlaz je CopilotOutput iz Faze 1 i prolazi kanonsku provjeru iz COP-2.2.

### COP-2.11 Testni skup od najmanje 30 radova

Što: fixtures i očekivani izlazi.
Gdje: packages/app/src/host/editor/copilot/fixtures/ i test uz engine.ts.
Kako korak po korak:
1. 24 rada: po 4 za svako od 6 pilot-polja, economics, law, psychology, mechanical, history, computing.
2. 3 interdisciplinarna rada, na primjer ekonomija i psihologija, pravo i povijest, strojarstvo i računarstvo. Točne teme bira izvođač i zapisuje zašto su interdisciplinarne.
3. 3 nepoznate ili neodređene teme koje moraju dati uncertain i samo general.
4. Svaki rad je kratak i izmišljen, bez pravog studentskog teksta, bez osobnih podataka.
5. Svaki fixture ima očekivani detectionStatus, aktivno polje ili polja, metodologiju i fazu. Očekivane smjernice samo gdje je testni paket stabilan.
6. Kalibrirati pragove iz COP-2.5 i COP-2.6 na ovom skupu i zapisati konačne vrijednosti i razlog. Prag se ne namješta po jednom primjeru.
7. Izmjeriti točnost klasifikacije na skupu i zapisati je u PR. Cilj iz glavnog plana za Fazu 3 je najmanje 90 posto na ovom skupu. U Fazi 2 zapisati stvaran broj, bez uljepšavanja.
Test: cijeli skup prolazi, uncertain primjeri ne aktiviraju pilot-polje, interdisciplinary primjeri aktiviraju točno dva.
Gotovo kad: skup ima najmanje 30 radova, svaki s očekivanim ishodom i razlogom.

### COP-2.12 Web Worker i protokol

Što: worker.ts i worker-protocol.ts, bez sučelja.
Gdje: packages/app/src/host/editor/copilot/worker.ts i worker-protocol.ts.
Kako korak po korak:
1. Poruka zahtjeva: requestId, CopilotInput, paketi ili oznaka već učitanih paketa, ManualOverride, mutedRuleIds.
2. Poruka odgovora: requestId i CopilotOutput, ili requestId i greška s kodom, bez teksta rada u grešci.
3. Zastarjeli odgovor odbacuje pozivatelj po requestId. To radi Faza 4, protokol to omogućuje i testira se ovdje simulacijom.
4. Paketi se učitavaju jednom u worker i drže u memoriji po packId i verziji. Nova verzija zamjenjuje staru tek kad cijeli skup stigne, da izlaz ne miješa verzije.
5. Cache iz COP-2.4 živi u workeru između zahtjeva istog rada. Promjena workId čisti cache, ako workId postoji u ulazu, za provjeru.
6. Worker ne radi mrežne pozive. Provjera u testu: izvor workera nema fetch, XMLHttpRequest ni WebSocket.
7. Kako se worker gradi u ovom repozitoriju, za provjeru pri početku zadatka, po postojećem obrascu workera ako postoji. Ne uvoditi novi bundler obrazac bez odluke.
Test: zahtjev i odgovor u testnom okruženju workera, zastarjeli requestId, zamjena verzije paketa, greška bez teksta rada.
Gotovo kad: jezgra radi izvan glavne niti i tipkanje ne čeka na nju. Debounce radi Faza 4, prijedlog 400 do 600 ms iz plana Faze 4.

### COP-2.13 Završna provjera jezgre

Što: property test determinističnosti, provjera ovisnosti i mjerenje performansi.
Gdje: testovi uz engine.ts i canonical.ts, izvještaj u PR opisu.
Kako korak po korak:
1. Property test: za svaki fixture iz COP-2.11 pokrenuti runCopilot više puta, s obrnutim redoslijedom ključeva ulaza i s cacheom i bez cachea, kanonski string mora biti byte-identičan.
2. Provjeriti da u mapi copilot nema uvoza AI ili ML paketa i nema mrežnih poziva. Popis zabranjenih uvoza zapisati u test.
3. Izmjeriti vrijeme: pun prolaz i inkrementalni prolaz s jednom promjenom bloka, na malom, srednjem i velikom izmišljenom radu. Veličine zapisati u PR.
4. Zapisati stvarne brojke, uređaj i preglednik mjerenja. Bez mjerenja nema tvrdnje o brzini.
Test: property test, provjera ovisnosti, mjerenje kao izvještaj, ne kao prolaz ili pad bez dogovorenog praga.
Gotovo kad: determinističnost je dokazana testom, a performanse su izmjerene i zapisane.

## 6. Redoslijed PR-ova

Pravilo: jedan zadatak, jedan PR. Svaki PR ide na main tek kad je prethodni spojen, jer svaki sljedeći ovisi o prethodnom. Ne slagati dugi lanac grana koje se međusobno prepisuju.

Redom:

1. PR za COP-2.1, ugovor i mapa.
2. PR za COP-2.2, kanonski izlaz.
3. PR za COP-2.3, extractFeatures.
4. PR za COP-2.4, cache.
5. PR za COP-2.5, classifyDisciplines.
6. PR za COP-2.6, detectMethodology.
7. PR za COP-2.7, detectPhase.
8. PR za COP-2.8, tumač uvjeta.
9. PR za COP-2.9, evaluateRules.
10. PR za COP-2.10, rankAndFilter i runCopilot.
11. PR za COP-2.11, testni skup i kalibracija pragova.
12. PR za COP-2.12, Web Worker.
13. PR za COP-2.13, završna provjera.

Svaki PR: opis s ciljem, popis datoteka, pokrenuti testovi s rezultatom, što nije napravljeno, veza na issue 3688. Zelen CI prije spajanja. Najnoviji kod ostaje, starija grana se prilagođava mainu ili se preskače.

COP-2.6 i COP-2.7 mogu ići usporedno na dvije grane jer ne dijele datoteke, ali se spajaju jedan po jedan i drugi se prije spajanja osvježava na novi main. Ostali zadaci idu redom.

## 7. Performanse i granice

Ciljevi su prijedlog za mjerenje u COP-2.13, nisu izmjereno stanje:

- Inkrementalni prolaz s jednom promjenom odlomka: cilj ispod 100 ms u workeru na srednjem uređaju, za provjeru mjerenjem.
- Pun prolaz na velikom radu: cilj ispod 500 ms u workeru, za provjeru mjerenjem.
- Glavna nit ne radi klasifikaciju ni ocjenjivanje pravila. Glavna nit samo šalje poruku workeru.
- Cache je ograničen brojem unosa. Granicu odrediti mjerenjem memorije, prijedlog početne granice zapisati u COP-2.4.
- Ulaz se ne kopira više puta bez potrebe. Ako structured clone velikog rada postane usko grlo, to se mjeri u Fazi 4, ne rješava unaprijed.

Granice Faze 2:

- Bez sučelja, bez IndexedDB, bez poslužitelja, bez mreže.
- Bez pravog sadržaja pravila za 6 polja, to je Faza 3.
- Bez učenja iz odluka studenta. Prigušenje je samo ulazni popis.
- Bez čitanja povijesti verzija i ritma pisanja.
- Klasifikacija je bodovanje pojmova, ne razumijevanje teme. Kratak ili neobičan rad može dati uncertain i to je ispravan ishod.

## 8. Rizici

1. Pragovi namješteni na 30 izmišljenih radova ne moraju vrijediti na pravim radovima. Ublaženje: uncertain ishod, ručni odabir u Fazi 4, kalibracija ponovno u Fazi 3 i pilotu.
2. Pojmovi jednog polja pojavljuju se u drugom, na primjer model, sustav, analiza. Ublaženje: težine iz paketa, cap po pojmu, naslov i poglavlja nose više od tijela.
3. Hrvatski oblici riječi: pojam u jednom padežu ne pogađa drugi. Ublaženje: oblici ili korijeni u paketu, stemRe iz hints-model.ts ako je čist za uvoz, testovi s više oblika iste riječi.
4. Dijakritici i tipfeljeri u naslovu. Ublaženje: norm normalizacija, test bez dijakritika.
5. Postojeći moduli vuku sučelje ili stanje i stvaraju kružnu ovisnost. Ublaženje: adapter, izdvajanje čiste funkcije u zasebnom PR-u.
6. Paket pravila s opasnim uvjetom zaustavlja worker. Ublaženje: granice dubine i broja čvorova, odbijanje nepoznatog operatora, bez regularnih izraza iz paketa dok Faza 1 ne odluči.
7. Byte-identičan izlaz puca zbog sortiranja po lokalizaciji ili zaokruživanja. Ublaženje: COP-2.2 prije svega ostalog i property test u COP-2.13.
8. Cache daje star rezultat nakon promjene bloka. Ublaženje: ključ po sadržaju, test jednakosti s cacheom i bez cachea.
9. Interdisciplinarni rad dobiva previše pravila iz dva polja i buči. Ublaženje: najviše 3 aktivne, deduplikacija, hiddenCount.
10. Faza 2 se proširi u sadržaj pravila i sučelje i nikad ne završi. Ublaženje: granice u odjeljku 7 i jedan zadatak jedan PR.

## 9. Odluke za Daniela

1. Kod uncertain, aktivirati samo general ili i krovno područje kad prijeđe niži prag. Prijedlog: i područje, jer svih 135 fakulteta tada ima smislene smjernice od prvog dana, a pilot-polje se ne pogađa.
2. Dvije metodologije iznad praga: samo jača ili obje. Prijedlog: samo jača u Fazi 2.
3. Regularni izrazi u paketima pravila: dopustiti ili ne. Prijedlog: ne u Fazi 2, samo pojmovi i signali.
4. Prikazivanje boda klasifikacije studentu. Prijedlog: ne prikazivati broj, samo naziv područja i zašto, odluka se potvrđuje u Fazi 4.
5. Početni pragovi i težine iz COP-2.5 i COP-2.6 vrijede kao kalibracijske vrijednosti dok testni skup ne pokaže bolje. Odobriti da se prag mijenja samo uz promjenu verzije konfiguracije i zapis razloga.
6. Ciljevi performansi iz odjeljka 7 kao ciljevi mjerenja, ne kao uvjet spajanja, dok se ne izmjeri stvarno stanje.

## 10. Završna provjera faze

Faza 2 je gotova kad sve ovo vrijedi i zapisano je u zadnjem PR-u:

1. Svih 13 zadataka COP-2.1 do COP-2.13 spojeno je u main, svaki svojim PR-om, CI zelen.
2. Testni skup ima najmanje 30 izmišljenih hrvatskih radova: 24 po pilot-poljima, 3 interdisciplinarna, 3 nepoznate teme.
3. Točnost klasifikacije na skupu je izmjerena i zapisana stvarnim brojem.
4. Property test dokazuje byte-identičan kanonski izlaz za isti ulaz i istu verziju paketa, s cacheom i bez cachea.
5. U mapi copilot nema AI ili ML uvoza, nema mrežnih poziva, nema eval, nema Date.now i Math.random u jezgri.
6. Worker vraća CopilotOutput po requestId i odbacivanje zastarjelog odgovora je testirano.
7. Performanse su izmjerene na malom, srednjem i velikom radu i zapisane s uređajem i preglednikom.
8. Nijedna smjernica ne nosi zabranjen pojam, postotak ni ocjenu.
9. Nepoznate stvari iz plana su ili razriješene čitanjem koda ili prenesene kao otvorena pitanja u Fazu 3, bez izmišljenog koda.

Tek tada počinje Faza 3, sadržaj paketa pravila za general, 8 područja, 6 pilot-polja i metodologije.

## Dodatak 2026-12-28, vrsta rada u jezgri

CopilotInput nosi workType iz Faze 1. evaluateRules filtrira pravila i očekivana poglavlja po vrsti rada prije rangiranja, detectPhase uzima vrstu rada u obzir samo kroz ciljni opseg i očekivanu strukturu, ne kroz brzinu pisanja. Testni skup iz COP-2.11 mora imati barem jedan rad svake vrste, seminar, završni, diplomski i doktorski, i jedan s nepoznatom vrstom.

## Dodatak 2026-12-28, zadaci iz audita rupa, dio B

Zadaci iz audita rupa od 2026-12-28, dio B, upisani 2026-12-28 uz Danielovo odobrenje. Izvor: copilot-rupe-audit-2026-12-28.md, rupe R-10, R-14, R-23, R-24 i R-32.

### COP-2.14 Miješani jezik i citati na stranom jeziku (R-10)

Faza: 2. Važnost: srednja. Izvor: audit rupa R-10.

Opis: Faza 2 ignorira citate, ali ne kaže što s dugim citatima i tuđim odlomcima u klasifikaciji. Uvodi se prag udjela citata u radu i isključenje citiranog teksta iz bodovanja klasifikacije i pravila, da tuđi tekst ne okida smjernice.

Vlasnik: izvođač Faze 2.

Kriterij gotovosti: Testni rad s dugim stranim citatima ne mijenja klasifikaciju ni kartice u odnosu na isti rad bez citata, prag udjela zapisan je u planu i testu.

### COP-2.15 Performanse na jeftinom mobitelu i budžet veličine paketa (R-14)

Faza: 2. Važnost: srednja. Izvor: audit rupa R-14.

Opis: Faza 2 ima ciljeve mjerenja bez uređaja i bez granice veličine paketa pravila. Mjerenje se radi na jeftinom Android uređaju, a za sve pakete zajedno postavlja se budžet veličine u kilobajtima koji validator ili test provjerava.

Vlasnik: izvođač Faze 2.

Kriterij gotovosti: Mjerenje na imenovanom jeftinom Androidu zapisano je s vremenima, budžet veličine paketa u KB zapisan je i test pada kad se probije.

### COP-2.16 Rad bez poglavlja i vrlo kratak rad (R-23)

Faza: 2. Važnost: srednja. Izvor: audit rupa R-23.

Opis: detectPhase pretpostavlja strukturu, a esej od 800 riječi bez poglavlja nije opisan. Definira se ponašanje jezgre za rad bez naslova i ispod praga riječi: bez faznih pravila koja traže strukturu, samo general smjernice koje vrijede za cijeli tekst.

Vlasnik: izvođač Faze 2.

Kriterij gotovosti: Testni esej bez naslova i rad ispod praga riječi daju stabilan izlaz bez lažnog poglavlja i bez kartica o strukturi.

### COP-2.17 Više metodologija u jednom radu (R-24)

Faza: 2. Važnost: srednja. Izvor: audit rupa R-24.

Opis: COP-2.6 vraća jednu metodologiju, a mijesane metode su ceste. Jezgra vraća najviše dvije metodologije s redoslijedom po jacini, a pravila se primjenjuju za obje bez duplikata kartica.

Vlasnik: izvođač Faze 2.

Kriterij gotovosti: Testni rad s miješanim metodama vraća dvije metodologije redom, kartice nemaju duplikate, rad s jednom metodom ne mijenja izlaz.

### COP-2.18 Testni radovi, pravi uzorci (R-32)

Faza: 2. Važnost: niska. Izvor: audit rupa R-32.

Opis: Testni skup ima 30 izmišljenih radova i nema plana za dopuštene prave radove iz repozitorija. Pravi uzorci uzimaju se samo uz dopuštenje i anonimizaciju, s zapisanim izvorom i osnovom za svaki uzorak. Bez dopuštenja uzorak ne ulazi u skup.

Vlasnik: izvođač Faze 2, dopuštenja prikuplja Daniel.

Kriterij gotovosti: Svaki pravi uzorak u testnom skupu ima zapisano dopuštenje i anonimizaciju, ili skup ostaje samo na izmisljenim radovima i to je zapisano kao ograničenje.
