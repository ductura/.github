# Ductura Copilot, Faza 3: pocetna verzionirana baza pravila v1

Datum: 2026-12-28
Izvorni zadatak: Institution_front_web_chrome#3688
Plan: DUCTURA-COPILOT.md, PR ductura/.github#330
Status: planirano, nakon Faze 2
Vidljivost: iskljucivo student, bez promjena u mentorskom prikazu

Napomena o jeziku: ovaj dokument pisan je bez dugih crtica i bez dijakritika u naslovima zadataka radi lakseg kopiranja u issue i PR opise. Tekstovi pravila za studenta, titleHr, messageHr i whyHr, pisu se s punim hrvatskim dijakriticima.

## 1. Cilj Faze 3

Napraviti prvu stvarnu bazu pravila Ductura Copilota, verzioniranu i provjerljivu, tako da motor iz Faze 2 ima sto izvoditi, a student u Fazi 4 vidi smjernice koje su tocne, tihe i objasnjive.

Faza 3 ne gradi motor i ne gradi sucelje. Faza 3 gradi sadrzaj: pakete pravila.

Model je dvorazinski, prema Pravilniku NN 3/2024:

- Razina 0: general, pravila za svaki akademski rad.
- Razina 1: 8 krovnih podrucja, prirodne, tehnicke, biomedicina, biotehnicke, drustvene, humanisticke, umjetnicko, interdisciplinarno.
- Razina 2: 6 pilot-polja, economics 5.01, law 5.02, psychology 5.07, mechanical 2.11, history 6.04, computing 2.09.
- Poprecni sloj: 4 metodologije, literature_review, survey_quantitative, qualitative_interview, engineering_design.

Svaki od 135 fakulteta, veleucilista i akademija iz Lekta paketa od prvog dana dobiva general plus krovni paket svog podrucja. Pilot-polja dodaju dubinu tamo gdje je prvo gradimo. Ostala polja dolaze u valovima, redom po broju fakulteta i profila u Lekta paketima, vidi poglavlje 9.

Ukupan opseg v1: 19 paketa, oko 302 pravila.

| Sloj | Paketi | Pravila |
| --- | --- | --- |
| general | 1 | 24 |
| krovna podrucja | 8 | 96 |
| pilot-polja | 6 | 120 |
| metodologije | 4 | 62 |
| Ukupno | 19 | 302 |

Broj pravila nije cilj sam po sebi. Broj je gornja granica za v1. Pravilo koje ne prolazi provjeru izvora, testni par ili prag laznih alarma ne ulazi u v1, pa paket moze zavrsiti i s manje pravila. Bolje 15 tocnih nego 25 bucnih.

## 2. Tvrda nacela za svako pravilo

1. Bez AI-ja. Pravilo je deklarativan JSON, predicate je AST uvjeta iz Faze 1, bez eval i bez dinamicnog koda.
2. Svako pravilo ima whyHr, tocno objasnjenje okidaca, na hrvatskom, bez zabranjenih pojmova iz PRODUCT.md paragraf 5: sumnjivo, rizik, anomalija, autenticnost, originalnost, nepravilnost, AI postotak.
3. Svako pravilo ima pozitivan i negativan testni primjer. Pozitivan znaci pravilo se mora aktivirati. Negativan znaci uredan tekst na kojem se pravilo ne smije aktivirati.
4. Svako pravilo ima izvor ili oznaku za provjeru. Izvor je konkretan dokument, norma, kontrolna lista ili uputa fakulteta, s poveznicom i datumom provjere. Pravilo bez izvora ne izmislja se i ne glumi izvor.
5. Pravilo s oznakom za provjeru ne smije imati severity important. Smije biti samo hint, ili ostaje izvan v1 dok se izvor ne nade.
6. Smjernica usmjerava, ne pise rad. Nijedno pravilo ne nudi gotovu recenicu za umetanje i ne izmislja izvor, brojku ni citat.
7. Bez ocjene i bez postotka kvalitete. Severity je samo redoslijed prikaza, important, recommended, hint.
8. Bez nadzora procesa pisanja. Pravila citaju samo dokument, naslove, strukturu i sadrzaj, nikad brzinu tipkanja, pauze ni ritam.
9. Isti ulaz i ista verzija paketa daju isti izlaz, bajt za bajt.
10. Nasljedivanje ne smije udvostruciti karticu. Ako pilot-polje naslijedi pravilo krovnog podrucja i general paketa, student vidi jednu karticu, najspecificniju.

## 3. Ulaz i izlaz

### 3.1 Ulaz u Fazu 3

- Tipovi i shema iz Faze 1: ScientificAreaId, PilotDisciplineId, MethodologyId, RulePredicate, CopilotRule, DisciplinePack, CopilotOutput, ManualOverride, discipline-pack.schema.json.
- Ogledni paket economics.sample.json iz Faze 1 kao uzor oblika, ne kao gotov sadrzaj.
- Motor iz Faze 2: extractFeatures, classifyDisciplines, detectMethodology, detectPhase, evaluateRules, rankAndFilter.
- Testni skup iz Faze 2: najmanje 30 kratkih izmisljenih hrvatskih radova, po 4 za svako pilot-polje, 3 interdisciplinarna, 3 neodredena.
- Mapa 135 prefiksa Lekta paketa na ScientificAreaId i, gdje postoji, DisciplineId, iz Faze 1. Ako mapa nije dovrsena, Faza 3 je ne ceka za pisanje pravila, ali je ceka za valove u poglavlju 9.
- Postojeci moduli kao izvor obrazaca, ne kao izvor pravila: assist/blocks.ts, assist/next-step.ts, hints/hints-model.ts, lekta-core/legal.ts, lekta-core/advice.ts.

### 3.2 Izlaz iz Faze 3

Za svaki od 19 paketa:

- JSON datoteka paketa, valjana prema discipline-pack.schema.json.
- Semver verzija paketa, za v1 pocetna verzija 1.0.0.
- SHA-256 hasha paketa, izracunat nad kanonicnim JSON-om, zapisan u manifestu.
- Testna datoteka s pozitivnim i negativnim primjerom za svako pravilo.
- Popis izvora paketa, svako pravilo s izvorom ili oznakom za provjeru.
- Kratak README paketa: sto paket pokriva, sto namjerno ne pokriva, poznata ogranicenja.

Za cijelu bazu:

- manifest.json sa svim paketima, verzijama, hashevima, extends vezama i redoslijedom ucitavanja.
- rulesetHash, SHA-256 nad sortiranim popisom hasheva aktivnih paketa.
- Izvjestaj o mjerenju: tocnost klasifikacije, lazni alarmi, pokrivenost testovima, popis pravila izbacenih ili spustenih na hint i zasto.
- Popis pravila s oznakom za provjeru, s vlasnikom i sljedecim korakom za svako.

### 3.3 Gdje paketi zive

Preporuka: paketi zive uz motor, u Institution_front_web_chrome, putanja packages/app/src/host/editor/copilot/packs/. Razlog: Faza 4 ih ucitava lokalno u Web Workeru, bez mreze, pa moraju biti dio klijentskog bundlea i prolaziti isti CI kao motor.

Plan i taksonomija ostaju u ductura/.github, copilot-v1/. Tipovi i shema iz Faze 1 kopiraju se u repozitorij motora jednom, u zadatku COP-3.1, i od tada se mijenjaju samo kroz PR koji navodi obje strane. Dvije kopije sheme bez pravila sinkronizacije su rizik, vidi poglavlje 11.

Alternativa je da paketi zive u ductura/.github i kopiraju se u klijent pri izdanju. To dodaje korak kopiranja koji se moze zaboraviti i hash koji se moze razici. Ne preporucuje se. Odluka je Danielova, vidi poglavlje 12.

## 4. Ovisnosti

| Ovisnost | Faza | Sto Faza 3 treba od nje | Sto ako kasni |
| --- | --- | --- | --- |
| Tipovi i shema | 1 | CopilotRule, RulePredicate, DisciplinePack, semver polja | Pisanje pravila staje, jer se oblik ne smije pogadati |
| Ogledni paket | 1 | economics.sample.json kao uzor | Pise se novi uzor u COP-3.1, gubi se dan |
| Motor | 2 | evaluateRules i rankAndFilter da se pravila mogu izvesti | Pravila se mogu pisati i validirati shemom, ali ne i mjeriti |
| Testni skup | 2 | 30 radova za tocnost i lazne alarme | Mjerenje u COP-3.22 nema na cemu raditi |
| Mapa 135 prefiksa | 1 | ScientificAreaId po fakultetu | Valovi u poglavlju 9 ne mogu se poredati |
| PRODUCT.md paragraf 5 | proizvod | Popis zabranjenih pojmova | Provjera teksta pravila radi se rucno |

Redoslijed unutar Faze 3: prvo infrastruktura i general, zatim krovna podrucja, zatim pilot-polja, zatim metodologije, na kraju mjerenje i izdanje v1. Razlog: pilot-polje nasljeduje krovno podrucje, a krovno nasljeduje general. Ako se pilot pise prvi, pola pravila ce se kasnije brisati kao duplikati.

## 5. Kako se pise jedno pravilo, korak po korak

Ovaj postupak vrijedi za svako od oko 302 pravila. Zadaci u poglavlju 6 pozivaju se na njega kao postupak P.

1. Odaberi jednu konkretnu situaciju u radu, ne temu. Dobro: tablica s financijskim podacima bez navedenog izvora. Lose: ekonomija opcenito.
2. Provjeri da situacija vec nije pokrivena u general paketu ili krovnom podrucju. Ako jest, pravilo se ne pise ponovno. Ako pilot-polje treba strozu verziju, pise se nadogradnja s istim korijenom id-a i biljeskom sto mijenja.
3. Nadi izvor. Redoslijed pouzdanosti: uputa ili pravilnik fakulteta, sluzbena norma ili kontrolna lista, udzbenik ili prirucnik struke, uputa casopisa ili ustanove. Zabiljezi naziv izvora, poveznicu, datum provjere i tocnu tvrdnju koju izvor podupire. Ako izvora nema, pravilo dobiva oznaku za provjeru i severity hint, ili se ne pise.
4. Odredi kind iz ugovora Faze 1: section_required, cross_section_link, artifact_has_explanation, numeric_has_unit, claim_needs_evidence, method_checklist, consistency, style_hint. Ako nijedan ne odgovara, pravilo se ne prisiljava u krivi kind. Biljezi se kao prijedlog za prosirenje ugovora i ceka odluku.
5. Odredi scope, work, chapter ili paragraph, i phases, okvir, pisanje, dorada, pred_predaju. Pravilo o nedostajuceg poglavlju ne smije se javljati u fazi okvir istom snagom kao pred predaju.
6. Napisi predicate kao deklarativan AST. Samo uvjeti koje motor iz Faze 2 zna izvesti. Bez regexa koji hvata pola hrvatskog jezika. Svaki pojam u predicateu mora imati razlog: zasto bas taj korijen rijeci, sto je s dijakriticima, sto je s padezima.
7. Napisi titleHr kratko, kao naslov kartice. Napisi messageHr kao jednu do dvije recenice upute studentu, u drugom licu, bez naredbenog tona ocjenjivanja. Napisi whyHr kao tocno objasnjenje okidaca: sto je motor vidio, gdje, i zasto se pravilo aktiviralo. whyHr ne smije tvrditi vise od onoga sto predicate stvarno provjerava.
8. Provjeri zabranjene pojmove u sva tri teksta. Provjeri da tekst ne obecava ocjenu, ne rangira studenta i ne nudi gotovu recenicu.
9. Napisi pozitivan primjer: najmanji izmisljeni ulomak ili struktura rada na kojoj se pravilo mora aktivirati. Napisi negativan primjer: uredan ulomak koji je blizu, ali ispravan, i na kojem se pravilo ne smije aktivirati. Negativan primjer mora biti tezak, ne ocit. Ako ne mozes napisati tezak negativan primjer, pravilo je vjerojatno preopcenito.
10. Pokreni validaciju sheme, provjeru zabranjenih pojmova i testove paketa. Pravilo prolazi samo ako pozitivan primjer aktivira, negativan ne aktivira, a izlaz je ponovljiv.
11. Upisi pravilo u popis izvora paketa: id, izvor ili za provjeru, datum provjere.
12. Ako pravilo u mjerenju daje lazne alarme iznad praga, prvo se suzava predicate, zatim se spusta severity, tek na kraju se pravilo izbacuje. Svaki od ta tri koraka biljezi se u izvjestaju.

Pravilo je gotovo kad ima: id, version, discipline, kind, scope, phases, severity, titleHr, messageHr, whyHr, action, predicate, izvor ili oznaku za provjeru, pozitivan primjer, negativan primjer, i prolazi validaciju i testove.

## 6. Zadaci redom

Svaki zadatak ima: sto, gdje, kako, koliko pravila i zasto, test, kriterij gotovo. Svi zadaci koriste postupak P iz poglavlja 5 za svako pravilo.

### COP-3.1 Infrastruktura paketa i manifest

- Sto: mapa packs/, manifest.json, skripta za validaciju sheme, skripta za SHA-256, skripta za provjeru zabranjenih pojmova, predlozak paketa i predlozak testa.
- Gdje: packages/app/src/host/editor/copilot/packs/, skripte uz motor iz Faze 2.
- Kako: kopirati tipove i shemu iz Faze 1, napisati kanonicni JSON oblik, sortirani kljucevi, bez razmaka koji mijenjaju hash, napisati validaciju koja pada na nevaljanom paketu, na zabranjenom pojmu i na pravilu bez whyHr ili bez testnog para.
- Koliko pravila: 0. Ovo je temelj, bez njega se svaki sljedeci paket provjerava rucno i drugacije.
- Test: namjerno pokvaren paket mora pasti na validaciji. Isti paket dvaput mora dati isti hash. Paket sa zabranjenim pojmom mora pasti.
- Gotovo kad: prazan ogledni paket prolazi sve provjere, pokvaren ne prolazi, hash je ponovljiv.

### COP-3.2 Paket general v1

- Sto: pravila za svaki akademski rad, bez obzira na podrucje.
- Gdje: packs/general.json, testovi packs/general.test.ts ili jednak oblik iz Faze 2.
- Kako: postupak P. Sadrzaj: uvod postoji i navodi cilj ili pitanje, razrada postoji, zakljucak postoji i odgovara na cilj iz uvoda, popis literature postoji, svaka tablica ima naslov i uputu u tekstu, svaka slika ima naslov i uputu u tekstu, tvrdnja s brojkom ima izvor ili razdoblje, kratica je objasnjena pri prvom pojavljivanju, poglavlje nije prazno, naslovi poglavlja nisu ponovljeni, cilj iz uvoda i zakljucak dijele kljucne pojmove, praznine iz holesOf kao tiha smjernica, ne kao alarm.
- Koliko pravila: 24. Zasto: general se aktivira za svaki rad, pa svako pravilo ovdje ima najveci doseg i najveci rizik buke. 24 je dovoljno za strukturu, artefakte i osnovnu vezu medu poglavljima. Vise od toga ulazi u posao Lekte i postojecih hints pravila i stvara duplikate.
- Test: pozitivan i negativan primjer po pravilu, plus 3 neodredena rada iz testnog skupa Faze 2 na kojima smije raditi samo general.
- Gotovo kad: 24 pravila ili manje uz obrazlozenje, sva s whyHr, izvorom ili oznakom za provjeru, testni par prolazi, lazni alarmi u mjerenju COP-3.22 unutar praga.

### COP-3.3 Krovni paket prirodne

- Sto: pravila za prirodne znanosti, 1.xx po NN 3/2024.
- Gdje: packs/areas/prirodne.json, extends general.
- Kako: postupak P. Sadrzaj: hipoteza ili istrazivacko pitanje navedeno, metoda opisana tako da se pokus moze ponoviti, mjerne jedinice uz svaku velicinu, nesigurnost mjerenja ili raspon, uzorak ili materijal opisan, rezultat odvojen od tumacenja, usporedba s literaturom u raspravi, ogranicenja navedena.
- Koliko pravila: 12. Zasto: krovni paket pokriva mnogo polja, od matematike do biologije, pa pravila moraju biti siroka i sigurna. Dubina dolazi u poljima, ne ovdje.
- Test: testni par po pravilu, plus rad iz drugog podrucja na kojem se ovaj paket ne smije aktivirati.
- Gotovo kad: kao COP-3.2, uz provjeru da nijedno pravilo ne duplira general.

### COP-3.4 Krovni paket tehnicke

- Sto: pravila za tehnicke znanosti, 2.xx.
- Gdje: packs/areas/tehnicke.json, extends general.
- Kako: postupak P. Sadrzaj: tehnicki zahtjev ili problem definiran, ulazne pretpostavke navedene, jedinice uz velicine, norma ili standard naveden gdje se koristi, rezultat usporeden sa zahtjevom ili granicom, validacija opisana, ogranicenja rjesenja navedena, sigurnosni ili okolisni uvjet spomenut gdje je relevantan.
- Koliko pravila: 12. Zasto: isto kao prirodne, siroko i sigurno. mechanical i computing kasnije dodaju dubinu.
- Test: kao COP-3.3.
- Gotovo kad: kao COP-3.2.

### COP-3.5 Krovni paket biomedicina

- Sto: pravila za biomedicinu i zdravstvo, 3.xx.
- Gdje: packs/areas/biomedicina.json, extends general.
- Kako: postupak P, s posebnim oprezom. Sadrzaj: vrsta studije navedena, sudionici ili uzorak opisani, kriteriji ukljucenja i iskljucenja, eticko odobrenje ili privola spomenuti gdje rad to trazi, ishod definiran, statistika uz velicinu ucinka, ogranicenja navedena, zakljucak ne tvrdi vise od podataka.
- Koliko pravila: 14. Zasto: biomedicina ima najrazradenije javne kontrolne liste, pa ima vise provjerljivih izvora i vise sigurnih pravila. Dva pravila vise od ostalih krovnih paketa dolaze odatle, ne od ambicije.
- Izvor: kontrolne liste po vrsti studije, na primjer PRISMA 2020 i STROBE, svako pravilo s tocno navedenom stavkom liste. Pravilo koje se ne moze vezati na stavku liste dobiva oznaku za provjeru.
- Test: kao COP-3.3, plus provjera da nijedno pravilo ne daje medicinski savjet i ne tumaci nalaz studenta.
- Gotovo kad: kao COP-3.2.

### COP-3.6 Krovni paket biotehnicke

- Sto: pravila za biotehnicke znanosti, 4.xx.
- Gdje: packs/areas/biotehnicke.json, extends general.
- Kako: postupak P. Sadrzaj: organizam, sorta, uzgoj ili sirovina tocno navedeni, uvjeti pokusa opisani, ponavljanja navedena, jedinice i razdoblje, sezona ili godina podataka, usporedba s kontrolom ili standardom, ogranicenja navedena.
- Koliko pravila: 12. Zasto: siroko i sigurno, kao ostali krovni paketi.
- Test: kao COP-3.3.
- Gotovo kad: kao COP-3.2.

### COP-3.7 Krovni paket drustvene

- Sto: pravila za drustvene znanosti, 5.xx.
- Gdje: packs/areas/drustvene.json, extends general.
- Kako: postupak P. Sadrzaj: istrazivacko pitanje ili hipoteza, pojmovi definirani, metoda i uzorak opisani, instrument naveden, ogranicenja navedena, zakljucak vezan uz pitanje, razlika izmedu podatka i tumacenja, izvor podataka naveden.
- Koliko pravila: 14. Zasto: ovdje zive tri pilot-polja, economics, law i psychology, pa krovni paket mora nositi zajednicki dio da ga pilot-polja ne ponavljaju triput.
- Test: kao COP-3.3, plus provjera nasljedivanja sva tri pilot-polja bez duplih kartica.
- Gotovo kad: kao COP-3.2.

### COP-3.8 Krovni paket humanisticke

- Sto: pravila za humanisticke znanosti, 6.xx.
- Gdje: packs/areas/humanisticke.json, extends general.
- Kako: postupak P. Sadrzaj: izvor ili korpus definiran, metoda citanja ili analize navedena, pojmovi definirani, citat ima uputu na izdanje i stranicu, tumacenje odvojeno od navoda, kontekst djela ili razdoblja naveden, suprotno tumacenje spomenuto gdje postoji, zakljucak vezan uz pitanje.
- Koliko pravila: 12. Zasto: siroko i sigurno. history kasnije dodaje dubinu.
- Test: kao COP-3.3.
- Gotovo kad: kao COP-3.2.

### COP-3.9 Krovni paket umjetnicko

- Sto: pravila za umjetnicko podrucje.
- Gdje: packs/areas/umjetnicko.json, extends general.
- Kako: postupak P, s najvecim oprezom u cijeloj Fazi 3. Sadrzaj: umjetnicki rad ili izvedba opisani, namjera i koncept navedeni, tehnika i materijal navedeni, odnos prema tradiciji ili uzorima spomenut, dokumentacija rada prilozena ili opisana, refleksija odvojena od opisa.
- Koliko pravila: 10. Zasto: najmanje pravila od svih krovnih paketa, jer je najmanje zajednickog medu akademijama i najveci rizik da pravilo zvuci kao ocjena umjetnicke kvalitete. Nijedno pravilo ovdje ne smije ocjenjivati djelo.
- Test: kao COP-3.3, plus rucna provjera svakog teksta pravila na ton, da ne zvuci kao sud o kvaliteti.
- Gotovo kad: kao COP-3.2, uz zabiljesku koja su pravila namjerno izostavljena i zasto.

### COP-3.10 Krovni paket interdisciplinarno

- Sto: pravila za rad koji spaja dva podrucja.
- Gdje: packs/areas/interdisciplinarno.json, extends general.
- Kako: postupak P. Sadrzaj: oba podrucja imenovana, razlog spajanja naveden, pojmovi iz oba podrucja definirani jer ista rijec moze znaciti razlicito, metoda svakog dijela navedena, zakljucak spaja oba dijela, a ne samo jedan, ogranicenja spoja navedena.
- Koliko pravila: 10. Zasto: ovaj paket se aktivira uz dva krovna paketa, pa mora biti tanak. Njegov posao je spoj, ne sadrzaj pojedinog podrucja.
- Test: 3 interdisciplinarna rada iz testnog skupa Faze 2, provjera da student vidi najvise 3 kartice i da nema duplikata iz dvaju krovnih paketa.
- Gotovo kad: kao COP-3.2.

### COP-3.11 Pilot-polje economics 5.01

- Sto: dubinska pravila za ekonomiju.
- Gdje: packs/disciplines/economics.json, extends drustvene.
- Kako: postupak P. Sadrzaj: financijski pokazatelj ima razdoblje, iznos ima valutu i jedinicu, tablica s financijskim podacima ima izvor, trend je usporeden s prethodnim razdobljem ili trzistem, postotak ima osnovicu, prognoza ima pretpostavke, ogranicenja podataka navedena, razlika izmedu nominalnog i realnog spomenuta gdje je relevantna, uzorak poduzeca ili ispitanika opisan, zakljucak vezan uz pokazatelje iz razrade.
- Koliko pravila: 20. Zasto: ogledni paket iz Faze 1 vec postoji, pa je ovo polje najbrze za dovrsiti i sluzi kao uzor ostalim pilot-poljima. 20 pravila pokriva pokazatelje, izvore, usporedbe i ogranicenja bez ulazenja u racunovodstvenu reviziju.
- Izvor: svako pravilo s izvorom. Izvori podataka poput DZS, FINA i godisnjeg izvjesca navode se kao primjeri izvora u tekstu pravila, ne kao tvrdnja da su jedini ispravni.
- Test: testni par po pravilu, 4 ekonomska rada iz testnog skupa, provjera da se law i psychology pravila ne aktiviraju na ekonomskom radu.
- Gotovo kad: kao COP-3.2, uz usporedbu s oglednim paketom iz Faze 1 i biljesku sto je iz njega preuzeto, promijenjeno ili odbaceno.

### COP-3.12 Pilot-polje law 5.02

- Sto: dubinska pravila za pravo.
- Gdje: packs/disciplines/law.json, extends drustvene. Naslanja se na lekta-core/legal.ts gdje se moduli preklapaju, bez kopiranja koda.
- Kako: postupak P. Sadrzaj: pravno pitanje navedeno, norma citirana s clankom i izvorom objave, verzija ili izmjena propisa navedena, razlika izmedu norme i sudske prakse, sudska odluka navedena s oznakom predmeta i datumom, tumacenje obrazlozeno, suprotno stajaliste spomenuto, zakljucak odgovara na pravno pitanje, pravni pojam definiran pri prvom pojavljivanju, hijerarhija propisa postovana u argumentaciji.
- Koliko pravila: 22. Zasto: najvise od pilot-polja, jer pravo ima najvise provjerljivih formalnih elemenata, clanek, objava, izmjena, oznaka predmeta, pa ima i najvise sigurnih pravila. Nijedno pravilo ne smije davati pravni savjet ni tvrditi kako sud mora odluciti.
- Test: testni par po pravilu, 4 pravna rada, provjera tona, nijedno pravilo ne zvuci kao pravni savjet.
- Gotovo kad: kao COP-3.2.

### COP-3.13 Pilot-polje psychology 5.07

- Sto: dubinska pravila za psihologiju. Sifra 5.07 po NN 3/2024, u starom NN 118/2009 bila je 5.06, pa se sifra u paketu provjerava dvaput.
- Gdje: packs/disciplines/psychology.json, extends drustvene.
- Kako: postupak P. Sadrzaj: hipoteze eksplicitno navedene, uzorak opisan velicinom i strukturom, kriteriji ukljucenja navedeni, instrument ili skala imenovani s izvorom, pouzdanost instrumenta spomenuta gdje je poznata, statisticki test imenovan, velicina ucinka uz znacajnost, rasprava se vraca na svaku hipotezu, ogranicenja navedena, eticki uvjeti spomenuti gdje rad ukljucuje sudionike.
- Koliko pravila: 20. Zasto: psihologija ima jasnu empirijsku strukturu, pa pravila mogu biti konkretna. Preklapa se s metodologijama survey_quantitative i qualitative_interview, pa se zajednicko pise u metodologiji, a ovdje samo psiholosko.
- Test: testni par po pravilu, 4 rada, provjera da se metodoloska pravila ne dupliraju.
- Gotovo kad: kao COP-3.2.

### COP-3.14 Pilot-polje mechanical 2.11

- Sto: dubinska pravila za strojarstvo.
- Gdje: packs/disciplines/mechanical.json, extends tehnicke.
- Kako: postupak P. Sadrzaj: tehnicki zahtjev definiran brojkom i jedinicom, ulazne pretpostavke proračuna navedene, materijal naveden s oznakom, norma navedena gdje se koristi, rezultat usporeden sa zahtjevom ili dopustenom granicom, faktor sigurnosti spomenut gdje je relevantan, validacija opisana, simulacija i eksperiment razlikovani, crtez ili shema ima oznake i jedinice, ogranicenja navedena.
- Koliko pravila: 20. Zasto: strojarstvo ima provjerljive velicine, jedinice i norme, pa su pravila sigurna. Ne ulazi se u provjeru tocnosti samog proračuna, to motor ne moze znati.
- Test: testni par po pravilu, 4 rada, provjera da pravilo o jedinici ne hvata godine, postotke i brojeve poglavlja.
- Gotovo kad: kao COP-3.2.

### COP-3.15 Pilot-polje history 6.04

- Sto: dubinska pravila za povijest.
- Gdje: packs/disciplines/history.json, extends humanisticke.
- Kako: postupak P. Sadrzaj: primarni i sekundarni izvori razlikovani, izvor kontekstualiziran, tko, kada i zasto je nastao, kronoloski slijed jasan, razdoblje oznaceno godinama, tvrdnja ima arhivsko ili bibliografsko uporiste, anakronizam izbjegnut u pojmovima, suprotno tumacenje spomenuto, zakljucak vezan uz pitanje, citat izvora ima uputu na izdanje.
- Koliko pravila: 18. Zasto: najmanje od pilot-polja osim umjetnickog krovnog, jer povijesna argumentacija ima manje formalnih elemenata od prava i strojarstva, a vise tumacenja koje pravilo ne smije suditi.
- Test: testni par po pravilu, 4 rada, provjera tona, nijedno pravilo ne sudi tumacenje.
- Gotovo kad: kao COP-3.2.

### COP-3.16 Pilot-polje computing 2.09

- Sto: dubinska pravila za racunarstvo.
- Gdje: packs/disciplines/computing.json, extends tehnicke.
- Kako: postupak P. Sadrzaj: zahtjevi sustava navedeni, ogranicenja navedena, arhitektura ili algoritam obrazlozen, alternativa spomenuta i zasto nije odabrana, slozenost ili performanse mjerene, testiranje opisano, kriterij evaluacije mjerljiv, ponovljivost pokusa, verzije, skup podataka i parametri navedeni, sigurnost i privatnost spomenuti gdje sustav obraduje podatke ljudi, ogranicenja navedena.
- Koliko pravila: 20. Zasto: racunarstvo ima provjerljive elemente, zahtjev, mjerenje, test, verzija. Ne provjerava se tocnost koda.
- Test: testni par po pravilu, 4 rada, provjera da se blokovi koda ignoriraju pri klasifikaciji stila, kao u Fazi 2.
- Gotovo kad: kao COP-3.2.

### COP-3.17 Metodologija literature_review

- Sto: kontrolna lista za pregled literature.
- Gdje: packs/methodologies/literature_review.json.
- Kako: postupak P. Sadrzaj: pitanje pregleda navedeno, baze ili izvori pretrazivanja navedeni, pojmovi pretrazivanja navedeni, kriteriji ukljucenja i iskljucenja, broj pronadenih i ukljucenih radova, razlog iskljucenja, sinteza umjesto nabrajanja, praznine u literaturi navedene, ogranicenja pregleda.
- Koliko pravila: 16. Zasto: pregled literature je najcesci oblik seminarskog i zavrsnog rada u svim podrucjima, pa ovaj paket ima najveci doseg od metodologija.
- Izvor: po uzoru na PRISMA 2020, svako pravilo vezano na stavku liste ili oznaceno za provjeru. PRISMA je pisana za biomedicinu, pa se stavke prilagodavaju i prilagodba se biljezi, ne prepisuje se slijepo.
- Test: testni par po pravilu, radovi iz najmanje dva razlicita podrucja s istom metodologijom.
- Gotovo kad: kao COP-3.2.

### COP-3.18 Metodologija survey_quantitative

- Sto: kontrolna lista za anketno i kvantitativno istrazivanje.
- Gdje: packs/methodologies/survey_quantitative.json.
- Kako: postupak P. Sadrzaj: populacija i uzorak opisani, nacin odabira uzorka, velicina uzorka, instrument opisan, pitanja ili skala prilozeni ili opisani, stopa odaziva, obrada podataka opisana, test imenovan, velicina ucinka, ogranicenja, privola sudionika spomenuta.
- Koliko pravila: 16. Zasto: anketa je drugi najcesci oblik rada i najcesci izvor tihih propusta, uzorak bez opisa, postotak bez osnovice, znacajnost bez velicine ucinka.
- Test: testni par po pravilu, ekonomski i psiholoski rad s anketom, provjera da se ista pravila ne ponavljaju iz pilot-polja.
- Gotovo kad: kao COP-3.2.

### COP-3.19 Metodologija qualitative_interview

- Sto: kontrolna lista za kvalitativne intervjue.
- Gdje: packs/methodologies/qualitative_interview.json.
- Kako: postupak P. Sadrzaj: sudionici opisani bez otkrivanja identiteta, nacin odabira sudionika, vodic za intervju spomenut, snimanje i prijepis opisani, kodiranje opisano, teme izvedene iz podataka, citati sudionika oznaceni, privola i anonimnost spomenuti, ogranicenja, refleksija istrazivaca gdje je uobicajena.
- Koliko pravila: 14. Zasto: manje formalnih elemenata nego anketa, vise opreza oko identiteta sudionika. Nijedno pravilo ne smije traziti podatak koji otkriva sudionika.
- Test: testni par po pravilu, provjera da nijedno pravilo ne trazi ime, ustanovu ni drugi identifikator sudionika.
- Gotovo kad: kao COP-3.2.

### COP-3.20 Metodologija engineering_design

- Sto: kontrolna lista za inzenjersko projektiranje.
- Gdje: packs/methodologies/engineering_design.json.
- Kako: postupak P. Sadrzaj: zahtjevi definirani i mjerljivi, ogranicenja navedena, koncepti usporedeni, kriterij odabira naveden, proračun ili model opisan, prototip ili simulacija opisani, ispitivanje prema zahtjevima, odstupanja obrazlozena, sigurnost i odrzavanje spomenuti, ogranicenja.
- Koliko pravila: 16. Zasto: dijeli se izmedu mechanical i computing, pa zajednicko zivi ovdje, a polja zadrzavaju samo svoje.
- Test: testni par po pravilu, strojarski i racunarski rad, provjera duplikata.
- Gotovo kad: kao COP-3.2.

### COP-3.21 Nasljedivanje, deduplikacija i redoslijed prikaza

- Sto: provjera da general, krovno podrucje, pilot-polje i metodologija zajedno daju najvise 3 kartice, bez duplikata, pravim redoslijedom.
- Gdje: testovi uz motor, manifest.json.
- Kako: sloziti sve kombinacije, 6 pilot-polja puta 4 metodologije, plus interdisciplinarni slucajevi, plus neodredena tema. Provjeriti deduplikaciju po ruleId i chapterId, redoslijed severity, faza, specificnost, i da priguseno pravilo ostaje priguseno i kad ga nasljeduje drugi paket.
- Koliko pravila: 0 novih. Ovaj zadatak brise i spaja, ne dodaje.
- Test: svaka kombinacija ima ocekivan popis kartica. Isti ulaz dvaput daje isti izlaz.
- Gotovo kad: nijedna kombinacija ne daje duplikat ni vise od 3 kartice po zadanim postavkama, a hiddenCount je tocan.

### COP-3.22 Mjerenje na testnom skupu Faze 2

- Sto: izmjereni brojevi, ne dojmovi.
- Gdje: izvjestaj uz manifest, na primjer packs/MJERENJE-v1.md.
- Kako: pokrenuti klasifikaciju i pravila na testnom skupu Faze 2, najmanje 30 radova. Izmjeriti tocnost klasifikacije podrucja i polja, lazne alarme na urednim recenicama i odlomcima, broj kartica po radu, pravila koja se nikad ne aktiviraju, pravila koja se aktiviraju uvijek. Za svako pravilo iznad praga laznih alarma primijeniti korak 12 postupka P, suziti, spustiti severity ili izbaciti, i zabiljeziti.
- Pragovi: tocnost klasifikacije najmanje 90 posto na testnom skupu Faze 2. Lazni alarmi najvise 2 na 100 urednih testnih recenica ili odlomaka.
- Koliko pravila: 0 novih, ocekivano nekoliko izbacenih ili spustenih.
- Test: mjerenje je ponovljivo jednom naredbom i daje iste brojeve.
- Gotovo kad: izvjestaj ima brojeve po paketu i ukupno, pragovi su dosegnuti ili je zapisano koji paket nije dosegnuo prag i zasto, bez uljepsavanja.

### COP-3.23 Izdanje v1, semver i hashevi

- Sto: zamrznuti v1, upisati verzije i hasheve, napisati biljeske izdanja.
- Gdje: manifest.json, packs/README.md, biljeske izdanja uz plan u ductura/.github.
- Kako: svaki paket dobiva 1.0.0, hash se racuna nad kanonicnim JSON-om, rulesetHash nad sortiranim hashevima. Biljeske izdanja navode broj pravila po paketu, izvore, pravila s oznakom za provjeru, poznata ogranicenja i sto namjerno nije u v1.
- Pravilo verzija ubuduce: ispravak teksta bez promjene okidaca je patch, novo pravilo ili suzenje okidaca je minor, promjena znacenja pravila ili uklanjanje pravila je major. Svaka promjena mijenja hash.
- Test: cisti checkout, validacija i mjerenje prolaze, hashevi se podudaraju s manifestom.
- Gotovo kad: v1 je oznacen, hashevi su zapisani, Faza 4 moze ucitati manifest i provjeriti hash prije upotrebe.

## 7. Zbroj zadataka

| Zadatak | Paket | Pravila |
| --- | --- | --- |
| COP-3.1 | infrastruktura | 0 |
| COP-3.2 | general | 24 |
| COP-3.3 | prirodne | 12 |
| COP-3.4 | tehnicke | 12 |
| COP-3.5 | biomedicina | 14 |
| COP-3.6 | biotehnicke | 12 |
| COP-3.7 | drustvene | 14 |
| COP-3.8 | humanisticke | 12 |
| COP-3.9 | umjetnicko | 10 |
| COP-3.10 | interdisciplinarno | 10 |
| COP-3.11 | economics 5.01 | 20 |
| COP-3.12 | law 5.02 | 22 |
| COP-3.13 | psychology 5.07 | 20 |
| COP-3.14 | mechanical 2.11 | 20 |
| COP-3.15 | history 6.04 | 18 |
| COP-3.16 | computing 2.09 | 20 |
| COP-3.17 | literature_review | 16 |
| COP-3.18 | survey_quantitative | 16 |
| COP-3.19 | qualitative_interview | 14 |
| COP-3.20 | engineering_design | 16 |
| COP-3.21 | nasljedivanje | 0 |
| COP-3.22 | mjerenje | 0 |
| COP-3.23 | izdanje v1 | 0 |
| Ukupno | 19 paketa | 302 |

## 8. Kako se provjerava kvaliteta pravila

Tri razine provjere, sve obvezne prije v1:

1. Strojna provjera: shema, zabranjeni pojmovi, whyHr postoji, testni par postoji, id je jedinstven, extends pokazuje na postojeci paket, hash se podudara.
2. Testna provjera: pozitivan primjer aktivira, negativan ne aktivira, nasljedivanje ne duplira, izlaz je ponovljiv.
3. Ljudska provjera: citanje svakog titleHr, messageHr i whyHr naglas, provjera tona, provjera da whyHr ne tvrdi vise od predicatea, provjera izvora. Za law, biomedicina i umjetnicko ljudska provjera je obvezna za svako pravilo, ne uzorak.

Pragovi za v1:

- Tocnost klasifikacije najmanje 90 posto na testnom skupu Faze 2.
- Lazni alarmi najvise 2 na 100 urednih testnih recenica ili odlomaka.
- Svako pravilo ima testni par, 100 posto, bez iznimke.
- Nijedno pravilo severity important nema oznaku za provjeru.
- Nijedan zabranjeni pojam u tekstovima pravila.
- Najvise 3 kartice po zadanim postavkama na svakom radu iz testnog skupa.

Ako prag nije dosegnut, v1 se ne izdaje s uljepsanim brojem. Izdaje se s manjim brojem pravila ili se mjerenje ponavlja nakon suzavanja predicatea.

## 9. Valovi dodavanja ostalih polja

Nakon v1, ostala polja dodaju se u valovima. Redoslijed se ne pogada, racuna se iz Lekta paketa.

### 9.1 Kako se racuna redoslijed

1. Uzmi mapu 135 prefiksa iz Faze 1, svaki prefiks s ScientificAreaId i, gdje je odredeno, DisciplineId.
2. Za svako polje izbroji: broj fakulteta, veleucilista i akademija s tim poljem, broj Lekta profila ili paketa koji na njega pokazuju, i broj studijskih programa ako je podatak dostupan.
3. Poredaj polja silazno po broju fakulteta, zatim po broju profila. Polje s vise fakulteta dolazi prije, jer isti paket pravila tada pokriva vise studenata.
4. Polja s istim brojem poredaj po tome ima li vec krovni paket s dobrim izvorima i postoji li strucnjak koji pravila moze procitati. To je drugi kriterij, ne prvi.
5. Popis s brojevima objavi se prije prvog vala, da se redoslijed moze provjeriti i osporiti.

Brojevi se ovdje ne navode jer mapa 135 prefiksa jos nije dovrsena u Fazi 1. Navodenje brojeva bez mape bilo bi izmisljanje.

### 9.2 Oblik vala

- Jedan val je 4 do 6 novih polja, svako 16 do 22 pravila, postupak P, testni par po pravilu.
- Val zavrsava mjerenjem kao COP-3.22 i minor izdanjem, na primjer 1.1.0, s novim hashevima.
- Novo polje ne smije pokvariti postojeca. Mjerenje se ponavlja na cijelom testnom skupu, prosirenom radovima novih polja.
- Polje bez izvora za vecinu pravila ne ulazi u val. Ceka izvor ili strucnjaka.
- Nakon svakog vala objavljuje se popis pokrivenosti: koliko od 135 fakulteta ima samo krovni paket, koliko ima i polje.

### 9.3 Ocekivani smjer, bez izmisljenih brojeva

Po velicini hrvatskog visokog obrazovanja za ocekivati je da rano dodu polja s mnogo fakulteta i programa, na primjer odgoj i obrazovanje, ekonomija i poslovanje srodna polja, zdravstvo, racunarstvo srodna polja i inzenjerska polja. To je ocekivanje, ne podatak. Stvaran redoslijed daje racun iz poglavlja 9.1 i on ima prednost pred ovim ocekivanjem.

## 10. Redoslijed PR-ova

Jedan zadatak, jedan PR. Svaki PR vezan na Institution_front_web_chrome#3688, s brojem zadatka COP-3.x u naslovu.

| Red | PR | Sadrzaj | Ovisi o |
| --- | --- | --- | --- |
| 1 | COP-3.1 | infrastruktura, manifest, validacija, hash | Faza 1, Faza 2 |
| 2 | COP-3.2 | general | COP-3.1 |
| 3 | COP-3.3 do COP-3.10 | 8 krovnih paketa, svaki svoj PR, mogu ici usporedno | COP-3.2 |
| 4 | COP-3.11 do COP-3.16 | 6 pilot-polja, svaki svoj PR, mogu ici usporedno | odgovarajuci krovni paket |
| 5 | COP-3.17 do COP-3.20 | 4 metodologije, svaka svoj PR | COP-3.2 |
| 6 | COP-3.21 | nasljedivanje i deduplikacija | svi paketi |
| 7 | COP-3.22 | mjerenje i suzavanje pravila | COP-3.21 |
| 8 | COP-3.23 | izdanje v1, semver, hashevi, biljeske | COP-3.22 |

Pravila za PR:

- PR ne mijenja motor osim ako je to COP-3.21 i promjena je dokazana testom.
- PR sadrzi paket, testove, popis izvora i README paketa. Bez toga se ne spaja.
- CI mora biti zelen, ukljucujuci validaciju sheme i provjeru zabranjenih pojmova.
- Najnoviji kod ostaje. Stariji PR se prilagodava mainu ili se preskace, ne prepisuje novije.
- Vizualne promjene ovdje nema. Faza 3 ne dira sucelje.

Usporedan rad: krovni paketi mogu ici usporedno jer ne ovise jedan o drugome. Pilot-polja mogu ici usporedno nakon svog krovnog paketa. Metodologije mogu ici usporedno s pilot-poljima, ali se deduplikacija provjerava tek u COP-3.21, pa se preklapanja tada rjesavaju.

## 11. Rizici

| Rizik | Posljedica | Ublazavanje |
| --- | --- | --- |
| Pravila bez izvora | Student dobiva savjet koji nitko nije provjerio | Izvor ili oznaka za provjeru, important bez izvora zabranjen |
| Buka, previse kartica | Student ugasi pomoc i ne vrati se | Najvise 3 kartice, prag laznih alarma 2 na 100, severity redoslijed |
| Duplikati iz nasljedivanja | Ista kartica dvaput, gubitak povjerenja | COP-3.21, deduplikacija po ruleId i chapterId |
| Preopcenita krovna pravila | Pravilo tocno za jedno polje, krivo za drugo | Krovni paketi tanki, 10 do 14 pravila, dubina u poljima |
| Ton ocjenjivanja | Smjernica zvuci kao ocjena ili sumnja | Zabranjeni pojmovi, ljudska provjera tona, whyHr vezan uz predicate |
| Pravni ili medicinski savjet | Steta i odgovornost | law i biomedicina bez savjeta, samo formalni elementi i struktura |
| Otkrivanje sudionika | Povreda privatnosti u kvalitativnom radu | qualitative_interview bez pravila koja traze identifikator |
| Dvije kopije sheme | Paket valjan na jednoj strani, nevaljan na drugoj | COP-3.1 kopira jednom, promjena sheme trazi PR na obje strane |
| Hash se mijenja bez verzije | Faza 4 ne zna koji paket ima | Kanonicni JSON, hash u manifestu, pravilo verzija u COP-3.23 |
| Testni skup premalen | 90 posto na 30 radova ne znaci 90 posto u stvarnosti | Broj se navodi s velicinom skupa, skup raste sa svakim valom |
| Sifra polja kriva | Paket vezan na krivo polje, na primjer psychology 5.06 umjesto 5.07 | Sifre se provjeravaju prema NN 3/2024 u COP-3.1 i pri svakom paketu |
| Pravilo hvata godine i postotke kao jedinice | Lazni alarmi na urednom tekstu | Negativan primjer obvezno sadrzi godine, postotke i brojeve poglavlja |

## 12. Odluke za Daniela

1. Gdje paketi zive: preporuka je uz motor u Institution_front_web_chrome, packs/. Alternativa je ductura/.github s kopiranjem pri izdanju.
2. Broj pravila: je li gornja granica od oko 302 pravila za v1 prihvatljiva, ili zelis tanji v1, na primjer samo general, krovna podrucja i 2 pilot-polja prvo.
3. Pragovi: tocnost klasifikacije najmanje 90 posto i lazni alarmi najvise 2 na 100. Ostaju li, ili se za v1 trazi strozije.
4. Pravila s oznakom za provjeru: smiju li u v1 kao hint, ili v1 izlazi samo s pravilima koja imaju izvor.
5. Umjetnicko podrucje: 10 pravila bez ocjene djela, ili se umjetnicko u v1 svodi samo na general dok se ne nade strucnjak s akademije.
6. Valovi nakon v1: redoslijed iskljucivo po broju fakulteta i profila iz Lekta paketa, ili se jedno polje smije pomaknuti naprijed zbog pilot fakulteta.
7. Tko cita pravila za law i biomedicinu prije v1. Bez strucnog citanja ta dva paketa ostaju na formalnim elementima.

## 13. Zavrsna provjera Faze 3

Faza 3 je gotova kad je sve ovo istina i zapisano:

- 19 paketa postoji, svaki valjan prema shemi, svaki sa semver verzijom i SHA-256 hashom u manifestu.
- Oko 302 pravila, svako s whyHr, izvorom ili oznakom za provjeru, pozitivnim i negativnim primjerom.
- Nijedno pravilo severity important nema oznaku za provjeru.
- Nijedan zabranjeni pojam iz PRODUCT.md paragraf 5 u tekstovima pravila.
- Tocnost klasifikacije najmanje 90 posto na testnom skupu Faze 2, izmjereno i zapisano s velicinom skupa.
- Lazni alarmi najvise 2 na 100 urednih testnih recenica ili odlomaka, izmjereno i zapisano.
- Svaka kombinacija pilot-polja i metodologije daje najvise 3 kartice, bez duplikata.
- Isti ulaz i ista verzija paketa daju isti izlaz, dokazano testom.
- rulesetHash je izracunat i zapisan, Faza 4 ga moze provjeriti.
- Popis pravila s oznakom za provjeru postoji, s vlasnikom i sljedecim korakom.
- Popis pokrivenosti postoji: koliko od 135 fakulteta ima krovni paket, koliko ima i pilot-polje.
- Biljeske izdanja v1 navode sto je u v1, sto namjerno nije i koja su poznata ogranicenja.

Ako bilo koja stavka nije istina, Faza 3 nije gotova. Manji broj pravila uz sve stavke istinite bolji je od punog broja uz jednu laznu.

## Dodatak 2026-12-28, pravila po vrsti rada

Svaki paket iz COP-3.2 do COP-3.20 označava pravila po vrsti rada gdje se očekivanja razlikuju, na primjer opseg metode i literature kod seminarskog naspram doktorskog. Pravilo bez oznake vrste vrijedi za sve vrste. Pozitivan i negativan primjer provjeravaju i filtriranje po vrsti, ne samo sadržaj.

## Dodatak 2026-12-28, zadaci iz audita rupa, dio B

Zadaci iz audita rupa od 2026-12-28, dio B, upisani 2026-12-28 uz Danielovo odobrenje. Izvor: copilot-rupe-audit-2026-12-28.md, rupe R-02, R-03, R-09, R-16, R-18, R-21, R-25 i R-26. Redoslijed zatvaranja iz audita: prije pravila Faze 3 idu R-02, R-03 i R-18, prije prodaje R-21.

### COP-3.24 Sva polja NN 3/2024 izvan 6 pilot-polja, valovi s vlasnikom i budžetom (R-02)

Faza: 3. Važnost: visoka. Izvor: audit rupa R-02.

Opis: Odjeljak 9 ima valove po broju fakulteta, ali bez popisa svih polja, vlasnika, roka i budžeta po valu. Medicina, građevina, elektrotehnika, poljoprivreda, veterina, farmacija, pedagogija, sociologija, filologija i ostala polja nemaju ni skeleton pravila izvan krovnog paketa, a prodajna tvrdnja svi fakulteti pada na prvom pitanju dekana medicine ili građevine. Radi se tablica svih polja NN 3/2024 s brojem fakulteta iz mape 135 prefiksa, redoslijedom valova i procjenom sati po polju. Prije pisanja pravila Faze 3.

Vlasnik: vlasnik po valu i po polju, upisan u tablicu; redoslijed valova odobrava Daniel.

Kriterij gotovosti: Tablica ima redak za svako polje NN 3/2024 s brojem fakulteta iz mape, valom, procjenom sati, rokom i imenovanim vlasnikom; nijedno polje nije bez vlasnika i reda u valu.

### COP-3.25 Tko piše i održava pravila, model autorstva (R-03)

Faza: 3. Važnost: visoka. Izvor: audit rupa R-03.

Opis: Faza 3 kaže kako se pravilo piše, ne tko ga stručno piše i provjerava. Oko 302 pravila ne može napisati jedna osoba bez struke, a krivo pravilo u pravu ili medicini šteti više nego nikakvo pravilo. Uvodi se model autorstva: svaki paket nosi autora, stručnog recenzenta, datum pregleda, izvor i rok sljedećeg pregleda, plus postupak kad se propis ili norma promijeni i godišnji pregled paketa. Prije pisanja pravila Faze 3.

Vlasnik: autor i stručni recenzent po polju, imenovani u svakom paketu; model odobrava Daniel.

Kriterij gotovosti: Shema paketa traži autora, recenzenta, datum pregleda, izvor i rok sljedećeg pregleda, validator odbija paket bez tih polja, postupak promjene propisa zapisan je u dokumentaciji.

### COP-3.26 Jezici osim hrvatskog i engleskog (R-09)

Faza: 3. Važnost: srednja. Izvor: audit rupa R-09.

Opis: Njemački, talijanski i manjinski jezici te radovi na jeziku struke nisu pokriveni. Radi se samo detekcija jezika i tiho povlačenje na general paket, bez pravila za te jezike, dok nema potražnje.

Vlasnik: izvođač Faze 3.

Kriterij gotovosti: Rad na njemačkom ili talijanskom dobiva samo general smjernice ili tišinu, bez kartica iz hrvatskih paketa, dokazano testom.

### COP-3.27 Verzije i migracije pravila, preimenovanje ruleId (R-16)

Faza: 3. Važnost: srednja. Izvor: audit rupa R-16.

Opis: Semver postoji, ali migracija prigušenih ruleId kad se pravilo preimenuje ili ukine ne postoji. Uvodi se pravilo preimenovanja s aliasom starog ruleId i test migracije lokalne pohrane, da student ne izgubi prigušenje ni odabir pri novoj verziji paketa.

Vlasnik: izvođač Faze 3.

Kriterij gotovosti: Test migracije: prigušeni ruleId nakon preimenovanja i ukidanja pravila ostaje prigušen ili se čisto uklanja, bez gubitka ostalih odabira.

### COP-3.28 Lažni alarmi po polju, prag po paketu (R-18)

Faza: 3. Važnost: srednja. Izvor: audit rupa R-18.

Opis: Prag 2 na 100 je ukupan, ne po polju ni po vrsti rada. Uvodi se prag lažnih alarma po paketu, a paket koji probije prag ne izlazi u izdanje. Prije pisanja pravila Faze 3.

Vlasnik: izvođač Faze 3, prag po paketu odobrava Daniel.

Kriterij gotovosti: Mjerenje iz COP-3.22 ispisuje lažne alarme po paketu i vrsti rada, izdanje v1 ne sadrži paket iznad praga, prag je zapisan uz svaki paket.

### COP-3.29 Natjecanje s AI alatima, usporedba za prodaju (R-21)

Faza: 3. Važnost: srednja. Izvor: audit rupa R-21.

Opis: Plan uspoređuje Vale i textlint, ne ChatGPT i Grammarly koje student već koristi. Radi se prodajna i funkcijska usporedba: Copilot ne piše tekst, radi offline, zna pravila fakulteta, AI alat to ne zna. Prije prodaje.

Vlasnik: Daniel, tekst usporedbe priprema izvođač Faze 3.

Kriterij gotovosti: Usporedba zapisana u prodajnom materijalu, bez tvrdnje da Copilot piše tekst ili detektira AI, svaka tvrdnja ima pokriće u izgrađenoj funkciji.

### COP-3.30 Umjetničko područje bez teksta (R-25)

Faza: 3. Važnost: niska. Izvor: audit rupa R-25.

Opis: Krovni paket umjetničko ima pravila, ali rad je često izvedba ili portfolio. Pravila umjetničkog područja vrijede samo za obrazloženje i dokumentaciju izvedbe, ne za samu izvedbu.

Vlasnik: autor paketa umjetničko uz stručnog recenzenta iz COP-3.25.

Kriterij gotovosti: Paket umjetničko označava da vrijedi za obrazloženje i dokumentaciju, test s portfoliom bez obrazloženja ne daje kartice o strukturi teksta.

### COP-3.31 Doktorski rad i izvorni znanstveni doprinos (R-26)

Faza: 3. Važnost: niska. Izvor: audit rupa R-26.

Opis: Pravila za doktorski rad ne razlikuju monografiju i rad po člancima. U valu Faze 3 uvodi se podvrsta doktorskog rada, monografija i rad po člancima, s pravilima o izvornom znanstvenom doprinosu po podvrsti.

Vlasnik: autor paketa polja uz stručnog recenzenta iz COP-3.25.

Kriterij gotovosti: WorkTypeId ili podvrsta razlikuje dvije podvrste doktorskog, ogledna pravila prolaze validator za obje podvrste.
