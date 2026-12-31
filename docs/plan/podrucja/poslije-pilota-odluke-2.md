# Poslije pilota: odluke, pravila i preostale stavke (2. dio)

Doslovno preneseni retci s odlukama, pravilima i otvorenim pitanjima te retci s ID-evima kojih nije bilo u planu. Područje: [poslije-pilota.md](poslije-pilota.md). Ostali tekst dokumenta nije ovdje; ostaje u izvoru. Stanje u kodu nije provjereno.

## [ISTRAZIVANJE-2511.md](../ISTRAZIVANJE-2511.md)

- > **Status: ODOBRENO za pisce.** Daniel je 25. 11. 2026. u sesiji graditelja odobrio preporuke istraživanja javnih GitHub repoa („Sve napravi što mi preporučuješ”). Posao smije krenuti dok ovaj PR čeka „Spoji n” (PLAN.md §10). Otvorena pitanja na dnu i dalje čekaju Danielovu odluku i nisu dio odobrenja.
- Redoslijed: ISTR-3 i ISTR-6 su mali i neovisni. ISTR-1 ide prije ISTR-2 jer oba diraju lanac dokumenata. ISTR-4 radi pisac s pristupom privatnom repou. ISTR-5 nakon ISTR-1 i nakon DAN-1090. ISTR-7 je neovisan. ISTR-8 ide nakon ISTR-6. ISTR-9 tek nakon A01–A10.
- U `package.json` zamijeniti `pdf-lib` 1.17.1 s `@cantoo/pdf-lib` na točnoj verziji (zadnji tag je v2.11.0, 2026-09-11).
- TSA-u ide samo hash, nikad sadržaj ni osobni podatak.
- Test da lažni TSA nikad ne prima ništa osim hasha.
- Workflow ne ulazi u `ci-ok`, nije obvezan i ne objavljuje ništa OpenSSF-u.
- Samo u CI-ju, nikad lokalno, zbog RAM-a.
- Uzeti odabrane DOCX fixture iz `mammoth.js/test/test-data` (BSD-2-Clause, uz zapis licence i izvora) u `test-support/docx-zip`: `strict-format`, `comments`, `footnotes`, `endnotes`, `tables` i `external-picture`.
- **Granice:** biblioteka mammoth se ne uvodi. Uvoz ne smije slati vanjske zahtjeve (`external-picture`).
- Samo lokalni stog i sintetički računi. Nikad dijeljeni stog u upotrebi, nikad produkcija.
- **Odobreno:** Daniel 25. 11. 2026. Ranije istraživanje (`docs/ductus/arhiva/ISTRAZIVANJE-ALATA-2026-10-25.md`) dalo je ocjenu „PROBATI ograničen fuzz harness parsera”.
- rok predaje (mnogo spremanja i predaja u kratkom vremenu);
- Samo zaseban lokalni stog za probu, sintetički računi i podaci. Nikad stog u upotrebi.
- k6 je AGPL-3.0 i koristi se samo kao lokalni alat. Ne isporučuje se i ne ulazi u ovisnosti.
- Obrazac iz Playwrighta (`--shard`, paralelni katalog) nije dobio zadatak: već je uveden u WEB #445 i #447, spojenima 22. 11. 2026.
- **LTI i Merlin.** Postoji Merlin izvoz (`server/downloads/merlin`). Je li prihvatljiv LTI 1.3 samo kao poveznica iz Merlina, uz koju se student i dalje prijavljuje AAI@EduHr-om? Ili LTI ostaje potpuno izvan opsega?
- **PDF/UA.** Mora li izvoz rada i potvrde biti i PDF/UA, a ne samo PDF/A-2u? Ako mora, veraPDF već ima taj profil, pa je zadatak mali.
- **Sigstore.** Smije li provenance javnih paketa `@ductura/contracts` i `@ductura/test-fakes` ići u javni Sigstore/Rekor log? Tamo idu samo metapodaci builda (repo, workflow, hash), bez korisničkih podataka. O tome ovisi `attest-build-provenance`.
- **Dependabot.** SRV i WEB nemaju `.github/dependabot.yml`, ni na zadanoj ni na migracijskoj grani. Treba li proširiti obrazac iz `ductura/.github` (cooldown 7 dana, grupe) na njih? Plan (§ verzionirani paketi) računa s Dependabot PR-ovima u klijentima.

- ID-evi koje izvor navodi rasponom: BSD-2.

## [MASTER-5-IZVEDBA.md](../MASTER-5-IZVEDBA.md)

- **Preporuka je zadržati deset dijelova Mastera i ispraviti operativni red prije masovne dodjele.** Prvi rezultat koji vrijedi pokazati fakultetu jest rad koji student može nastaviti nakon prekida, predati u točno odabranoj verziji i dobiti natrag na doradu bez gubitka. Reprodukcija, izvori i ocjena moraju pratiti tu istu verziju. Broj spojenih promjena ne mjeri nijedan od tih ishoda.

| Korak | Prvo napraviti | Što mora biti dokazano prije nastavka |
|---|---|---|
| 1. Ulaz i pripadnost | M5-03 do 06, FAK-1 do 28, ARH-S7. Prvo razriješiti identitet, zatim uloge i prikaz. | Dvije sintetičke ustanove s istim nazivima, promjena studija, dva fakulteta i zajednički kolegij. Pogrešna ustanova ne dobiva pristup. Ručna potvrda studija vrijedi do mjerodavnog ISVU podatka (#297). Simulacija ostaje jasno označena. |
| 2. Pisanje i predaja | M5-07 do 20, E04, E05, 5-M22 i SP01 do 18 prema matrici. | Odbijanje, prekid, ponovno slanje i restart. Ostaju puni lokalni tekst, jedna potvrda, nepromijenjena predana verzija i mogućnost nastavka. Odjava uklanja pristup na dijeljenom uređaju. Povrat kopije zasebno dokazati. |

| Problem | Predloženo rješenje i kontrola |
|---|---|
| E10 traži pravilo E31, E31 traži E10 | G-AI je pisana matrica dozvola 0–3 iz dijela 2. Nakon nje E10 provjerava 0 bez pomoći, 1 Lektu i 2 prijedloge bez pisanja. Za 3 testirati blokadu. G-AI3 je vlasnikova odluka o pružatelju i trošku prije E31. Ako je odbijena, 3 ostaje zaključana i opseg se izričito evidentira. |
| U02 čeka SP23, SP28 čeka SP26 | Pripremiti registar i rokove prije probe. U02 zatvoriti tek uz 7-P13 i SP26. SP29 i SP30 isprobati ranije, ponoviti nakon konačne politike. |
| Z04 čeka 9-R08, P07 čeka N16, I03 čeka T04 | Odvojiti pripremu od obveze. Ne naručivati, ugovarati ni prijavljivati prije odgovarajuće odluke. |

- Sedam izravnih veza prema kasnijem valu utječe na devet završetaka kad se uključe posredne veze. Strelice u matrici pokazuju posljedicu zadržavanja tih uvjeta. Ne pomiču početak niti dopuštaju rad s pravim podacima. Formalna provjera pokriva izdvojene ID-eve i navedene dopune. Slobodni tekst uvjeta mora ostati na kartici.

| Nositelj dokaza | Povezane stavke | Što se dodatno provjerava |
|---|---|---|
| M5-07, 08 i 09 | SP03, 08 i 04 | Svaki događaj ima zaseban rezultat. Restart nije dokaz za prekid veze. |
| M5-10 | SP06, 5-M22 | Novija lokalna verzija ostaje, potvrda pripada odabranoj reviziji |
| M5-11 | SP13, 5-M47 | Ista ustanova s pogrešnom ulogom i druga ustanova s istom ulogom |
| M5-19 | SP09, SP39, U07 | Odvojiti tehnički povrat, cjelovitost i operativnu odgovornost |
| U01, U02, U05, U06 | SP43, SP26, SP46, SP40 redom | Jedna narudžba ili nacrt, odvojene potvrde opsega, izvedbe i ponovne provjere |

- **Editor i Replay** (#209, #218, #247–248, #255–257, #263, #293, #302, #314–329). Zadržati jedinstveni ogledni rad i predloške za studenta i mentora. Usporediti samo neprovedene dijelove. Diktiranje u aplikaciji pripada oznaci „Upisano u Ducturi”. Ukinuti prag za upisani i nepoznati unos prema #280–284. Ritam opisuje proces. Rupa u zapisu mora se vidjeti, bez automatske presude. Član vidi zajednički plan dok je u timu, bivši član samo zapise iz razdoblja članstva.
- **Lekta, citiranje i pravila** (#215–216, #250, #275, #277–278, #289). Predana verzija zadržava tadašnji stil citiranja i oblikovanje. Na radnoj kopiji ispitati promjenu pravila. Za #277 zasebno potvrditi svih šest pilot-tema, uključujući nedovršene module i prijavljenu statistiku. Usporediti jedan citat u dvije verzije istoga izvora. Nedostupnost Lekte ne smije onemogućiti pisanje.
- **Podudarnost i izvori** (#228–229, #283, #289, #309). Hrčak i Dabar dijele katalog metapodataka. Odvojiti mogućnost pronalaska zapisa od dopuštenja uporabe sadržaja. Po D-346 ograničiti ponovnu provjeru istog rada na razmak od pet minuta. Nema slanja u tuđu bazu bez pisane suglasnosti fakulteta. Nalaz mora pokazati odlomak i izvor, uz mogućnost osporavanja.
- Početna kartica cilja do 600 riječi, povrat do 120 riječi uz poveznice. Predati samo cilj, granice, izvor, prethodnike, uređaj, negativan primjer i dokaz. Ne prenositi povijest razgovora. Kritični pregled uvijek dobiva punu relevantnu promjenu. Nema rezanja testa zbog uštede.

- ID-evi koje izvor navodi rasponom: SP02, SP04, SP05, SP07, SP08, SP10, SP12, SP14, SP15, SP17, SP18.

## [PRAZNINE-2511.md](../PRAZNINE-2511.md)

| # | Stavka | Dokaz | Vel. | Vrsta |
|---|---|---|---|---|
| 6 | Nastavnik ne vidi studentove napomene uz predaju, a studentu sučelje kaže „Vidi je nastavnik uz sažetak”. Postoje samo `student.submission-notes.*`, nastavnička ruta za čitanje ne postoji. | WEB `A/teacher/n10/SummaryPage.tsx:133-135`, `A/student/submission/summary/messages.hr.ts:82` | M (SRV+WEB) | rupa (PR-6) |
| 7 | „Student je vidio” (PG-9, MK-11) ostaje prazno: web studenta nikad ne poziva `work.seen.post`, a nastavnik čita `work.seen-by-student.get`. | SRV `openapi/v1.json` `work.seen.post`; WEB `A/teacher/work/review/extras.ts:25`, `A/teacher/mentorships/seen-port.ts:11` | S | rupa |
| 8 | Pitanje nastavnika uz izjavu (NZ-15, PR-20): polje je trajno onemogućeno s napomenom da ruta ne postoji, a `teacher.declaration-question.get/put` postoje. | WEB `A/teacher/assignment-form/QuestionField.tsx:10-20` | S | rupa (web zastario) |
| 9 | Otvaranje mentorstva (MK-7): gumb onemogućen, „server nema operaciju”, a `mentorship.open.post` i `notifications.mentorship-opened.list.get` postoje; student ne dobiva obavijest. | WEB `A/teacher/mentorships/OpenMentorshipCard.tsx:3-5`, `messages.hr.ts:71` | S–M | rupa (web zastario) |
| 10 | Kasna predaja (NZ-4a, NZ-5 B): iznimka piše „još nije dostupna”, a `teacher.late-exception.post` i `student.late-exceptions.get` postoje; izbor „predaja nakon roka” u obrascu ne šalje `institution.assignment-late-submission.put`, a student ne čita `student.assignment-late-submission.get`. | WEB `A/teacher/n13/messages.hr.ts:14-15`, `A/teacher/assignment-form/SubmissionRules.tsx:30` | M | rupa (web zastario) |
| 11 | NZ-8 (tko je pročitao i potvrdio obavijest zadatka): `teacher.assignment-follow-up.get` postoji, web ga ne poziva; INVENTAR i dalje kaže da polje nedostaje. | WEB `docs/prototip/INVENTAR-nastavnik.md:624` | S | rupa (web zastario) |
| 17 | Poslužitelj ne radi u trenutku roka: poruka ne spominje rok, nema poveznice na `/stanje` ni upute o iznimci kasne predaje. | WEB `A/student/submission/submit/messages.hr.ts:16-17,52` | S | rupa |
| 19 | „Pošalji doradu” (PR-16): `send: null`, student vidi „Slanje dorade trenutačno nije dostupno”. Provjeriti preklapa li se s ponovnom predajom nakon povrata. | WEB `A/editor/work/review/review-model.ts:43-47`, `ReviewHost.tsx:95-96` | M (SRV+WEB) | rupa |

| # | Stavka | Dokaz | Vel. | Vrsta |
|---|---|---|---|---|
| 21 | Karta podrijetla uz tekst (PG-2): web uvijek pokazuje „tekst nije dostupan”, a `work.origin-segments.get` sada daje raspone po reviziji. Pravni pregled ostaje uvjet. | WEB `A/teacher/provenance/ProvenanceMap.tsx:66-67`, `A/teacher/work/pages.tsx:130-132` | L | rupa |
| 22 | Objašnjenje studenta uz pojedini nalaz (PG-7): server ga ne veže uz nalaz. | WEB `A/teacher/work/review/PgSections.tsx:101-102` | M (SRV) | rupa |
| 24 | MK-5, MK-10: mentor ne može dodati dogovoreni zadatak ni ga označiti, student ne može zatražiti termin s pripremom; rute postoje (`work.consultation-tasks.post`, `…-task-mark.post`, `…-slot-requests.post`), web ih ne poziva. | SRV `openapi/v1.json`; WEB čita samo `work.consultation-tasks.get` | M | rupa |
| 31 | Obavijest studentu o produljenju roka ili odobrenoj kasnoj predaji: takva vrsta obavijesti ne postoji. | SRV `server/contracts/routes/notifications.ts:15-21` | M | nova funkcija |

| # | Stavka | Dokaz | Vel. | Vrsta |
|---|---|---|---|---|
| 34 | Obvezna literatura kolegija: `teacher.course-literature.*` i `student.course-literature.get` bez ekrana. Stavka plana nije utvrđena. | SRV `openapi/v1.json`; WEB bez pogodaka | M | nova funkcija (provjeriti) |

## [PRIJEDLOZI-2411.md](../PRIJEDLOZI-2411.md)

- > **Status: ODLUČENO 24. 11. 2026.** Daniel: „sve što je sada u pilotu ostaje u pilotu”, ostalo je odlučio orkestrator po Danielovu „ti odluči”. Odluke su u [PLAN.md](../PLAN.md) §6a. Stavke koje i dalje čekaju Daniela (novac, pravna osoba, računi, AI pružatelj, slanje vani) su u PLAN.md §8. Prema stavkama „nakon pilota” ne pokreće se nijedan pisac.

| Stavka | Što | Odluka | Napomena |
|---|---|---|---|
| K7 | Paket za službenika za zaštitu podataka: DPIA na hrvatskom, ručni postupak za zahtjeve ispitanika, popis podizvršitelja | priprema dokumenta; uvrštenje u ugovor čeka C18 (Daniel) | Pokriva razdoblje dok OA-4 nije izgrađen. |

| Stavka | Naslov | Vel. | Odluka |
|---|---|---|---|
| NF-1 P-14 | Izvoz rokova u kalendar (ICS) | M | nakon pilota (C12) |
| NF-1 P-16 | Razlika verzija obavijesti | L | nakon pilota (C12) |
| NF-2 P-19 | Uvoz teksta iz DOCX ili PDF datoteke na poslužitelj | M–L | nakon pilota (C12) |
| NF-2 P-24 | Stil citiranja po ustanovi | L | nakon pilota (C12) |
| NF-2 P-25 | Tablica, slika, formula (shema v4) | L | nakon pilota (C12) |
| NF-3 PR-21 | Razgovori uz izjavu (PD-2) | L | nakon pilota (C12) |
| NF-6 MK-14 | Nakon predaje i obrana | L | nakon pilota (C12) |
| NF-7 OA-8 | Obavijest o prekidu i održavanju | M | nakon pilota (C12) |
| NF-7 OA-11 | Nova akademska godina | L | već je nakon pilota |

| Stavka | Zašto | Odluka |
|---|---|---|
| Lab S12–S34 (otpornost zapisa) | **Ne ulazi u plan.** Lab danas cilja stari Ductus i rutu `/rad` (`Lab/server/targets.ts:9,42`), a ne isporučeni `packages/app` iza Preloadera. Rezultati ne bi vrijedili za proizvod. | Lab se preusmjerava na `packages/app` (C22) |

- ID-evi koje izvor navodi rasponom: S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S32, S33.

## [copilot-faze/FAZA-1-PLAN.md](../copilot-faze/FAZA-1-PLAN.md)

- > **Zastarjele taksonomije vrsta radova u ovom dokumentu, 2026-12-29.** Dodatak s 5 vrijednosti (seminar, zavrsni, diplomski, doktorski, ostalo) i dodatak s 8 glavnih i skraćenim popisima podvrsta ne vrijede. Kanonska je 8 glavnih s 33 podvrste iz copilot-vrste-radova-hr-2026-12-28.md odjeljak 6, strojno taxonomy/vrste-radova.json.
- Na kraju Faze 1 mora postojati:
- Validacijska skripta koja bez AI ovisnosti provjerava shemu, zabranjene pojmove iz PRODUCT.md paragraf 5, lance extends, duplikate i obvezna polja whyHr.

| Datoteka | Sadržaj prema opisu PR-a | Stanje provjere |
| --- | --- | --- |
| DUCTURA-COPILOT.md | Specifikacija s dvorazinskim modelom i 135 fakulteta iz Lekta paketa | Sadržaj pročitan iz učitane kopije 2026-12-28 |

- Popis datoteka u Institution_server/server/domain/lekta/paketi/, samo imena i prefiksi, bez čitanja sadržaja studentskih radova kojih tamo ne smije biti.
- Zabranjeni pojmovi iz PRODUCT.md paragraf 5 ne ulaze u titleHr, messageHr ni whyHr. U dokumentaciji plana smiju se spomenuti samo kao popis onoga što je zabranjeno.
- Provjeriti postoje li u repozitoriju već pravila za dokumentaciju plana, na primjer obvezan indeks, format naslova ili provjera poveznica. Za provjeru, ne pretpostavljati.
- Kriterij gotovo: korijenska mapa je zapisana, stanje PR-a #330 je zapisano s datumom, i nijedan sljedeći zadatak ne mora pogađati putanju.
- Provjeriti da CopilotRule ima sva obvezna polja iz glavnog plana: id, version, discipline, methodologies po potrebi, kind, scope, phases, severity, titleHr, messageHr, whyHr, checklist po potrebi, action i predicate.
- RulePredicate definirati kao deklarativni AST: vrsta uvjeta, polja uvjeta i ugniježđeni uvjeti ako postoje. Izričito zapisati da predicate ne smije sadržavati kod, funkcije ni izraze koji se evaluiraju.
- Obvezna polja paketa postaviti kao required. Dodatna nepoznata polja odbiti s additionalProperties false, osim ako postoji razlog da se dopuste, koji se onda zapisuje.
- Za predicate definirati dopuštene vrste uvjeta kao enum i zabraniti polja koja nose kod, na primjer code, script, eval, function. Zabrana se radi popisom dopuštenih polja, ne popisom zabranjenih imena, jer popis zabranjenih uvijek kasni.
- Za titleHr, messageHr i whyHr postaviti najmanju i najveću duljinu i obvezno whyHr bez iznimke. Duljine se biraju prema economics primjeru i zapisuju s razlogom, ne kopiraju se iz zraka.
- Provjera 2, zabranjeni pojmovi: popis se uzima iz PRODUCT.md paragraf 5 i zapisuje u copilot-v1/zabranjeni-pojmovi.json s izvorom i datumom preuzimanja. Skripta traži pojmove u titleHr, messageHr, whyHr i checklist stavkama, bez obzira na velika slova i dijakritike. Normalizacija slijedi obrazac norm() iz assist/blocks.ts, ali skripta ne uvozi kod editora, nego pravilo normalizacije zapisuje i provodi sama.
- Provjera 4, extends lanci: svaki extends pokazuje na postojeći paket, nema ciklusa, dubina lanca je najviše general pa područje pa polje, osim ako Daniel ne odobri dublje. Paket polja mora nasljeđivati svoje područje, a paket područja general, prema taksonomiji.
- Provjera 7, obvezna objašnjenja: svako pravilo ima whyHr koji nije prazan i nije kopija messageHr. Pravilo bez whyHr pada, bez iznimke.
- Kriterij gotovo: jedna naredba provjerava cijelu Fazu 1, pad je uvijek objašnjen i nijedna provjera se ne preskače tiho.
- Definirati što sidro znači kad se dokument promijeni nakon što je smjernica izračunata: sidro vrijedi za verziju dokumenta na kojoj je izračunato i Faza 4 ga ne smije prikazati kao točno mjesto u novijoj verziji bez ponovnog izračuna. Točno ponašanje prikaza je Faza 4, značenje sidra je Faza 1.
- Definirati prazno sidro za pravila razine cijelog rada, scope work, koja nemaju jedno mjesto u tekstu. Prazno sidro mora biti izričita vrijednost, ne nedostajuće polje koje svatko tumači drugačije.
- U types.ts dodati ili ispraviti tip Anchor i u CopilotSuggestion zapisati kada je sidro obvezno, a kada prazno.
- Negativni primjeri, svaki lomi točno jednu stvar: nedostaje whyHr, zabranjen pojam u messageHr, predicate s poljem code, nepoznato polje u paketu, extends na nepostojeći paket, ciklus u extends, duplikat id pravila, krivi nnFieldCode oblik, severity izvan enum popisa, prazan titleHr.
- Provjeriti da nijedna datoteka Faze 1 ne uvozi AI ovisnost i da tekst rada nigdje ne napušta uređaj, jer u Fazi 1 nema koda koji bi ga slao i to mora ostati istina.
- Prefiks ne mora značiti jedan fakultet. Može značiti sveučilište, studij ili staru oznaku ustanove. Mapa zato ima vrstu ustanove i sigurnost dodjele, a nejasno ostaje nejasno dok se ne provjeri.
- Umjetničko i interdisciplinarno područje možda nemaju brojčanu oznaku istog oblika kao ostala. Shema i validator to moraju dopustiti izričito, inače će prvi paket umjetničkog područja pasti na validaciji iz krivog razloga.
- Zabranjeni pojmovi skrivaju se u padežima i bez dijakritika. Provjera bez normalizacije propustit će oblik koji student vidi kao zabranjen pojam.
- Ogledni paketi lako postanu obećanje. Ako u paketu ne piše da je ogledni, netko će ga u Fazi 3 ili u prodaji citirati kao gotovu bazu pravila discipline. Oznaka oglednog paketa je obvezna.
- Preširoka Faza 1. Svaki zadatak koji počne pisati motor, pravila produkcije ili sučelje izlazi iz faze i vraća se u svoju fazu, inače Faza 1 nikad ne završi i Faza 2 nema stabilan ugovor.
- Ne smije se tvrditi da Copilot radi, da prepoznaje disciplinu ili da daje smjernice. To je Faza 2 i Faza 4.
- Ne smije se tvrditi da 6 pilot-polja pokriva hrvatske fakultete. Pokrivenost Faze 1 je general plus krovno područje za sve prefikse iz mape i dubinsko polje za 6 pilot-polja.
- Ne smije se tvrditi da su ogledna pravila provjerena na stvarnim radovima. Provjerena su na shemi, validatoru i izmišljenim primjerima.
- Ne smije se tvrditi da je mapa prefiksa službeni registar ustanova. Mapa je radni popis iz Lekta paketa s izvorima dodjele, ne registar.
- Ide li ostatak Faze 1 u PR #330 ili u nove PR-ove po zadatku. Prijedlog: novi PR-ovi, jedan zadatak jedan PR, PR #330 ostaje temelj kako je pushan.
- Prefiksi s više područja: krovno područje po većini paketa, interdisciplinarno ili general do ručnog odabira studenta. Prijedlog: general do ručnog odabira, jer krivo područje daje krive smjernice, a general daje opće.
- Jezik validacijske skripte ako repozitorij nema ustaljen izbor. Prijedlog: jezik koji repozitorij već koristi za skripte, bez nove ovisnosti u produkciji.
- Kako se rješava biblioteka za punu validaciju sheme draft 2020-12. Prijedlog: razvojna ovisnost zaključane verzije samo za validaciju, bez utjecaja na aplikaciju.
- Oblik sidra ako sentence-roles-v1 nema sidro koje pokriva blok. Prijedlog: preuzeti sentence-roles oblik i proširiti ga jednim poljem, umjesto drugog oblika sidra.
- Oznaka oglednog paketa u JSON-u. Prijedlog: polje sample s vrijednošću true, validator ga provjerava i Faza 3 ga mora ukloniti kad paket postane produkcijski.
- Dubina lanca extends. Prijedlog: najviše general pa područje pa polje, dublje samo uz novu odluku.
- Validator jednom naredbom provjerava shemu, zabranjene pojmove, bez AI ovisnosti, extends lance, jedinstvenost, mapu i whyHr, i pada s razlogom kad nešto ne valja.
- Vrsta rada nije samo seminar, završni, diplomski i doktorski. Taksonomija u 2 razine iz dokumenta VRSTE-RADOVA-HR.md: 8 glavnih vrsta, kratki_kolegijski (esej, osvrt, referat, recenzija), pravni_akt (podnesak, tužba, žalba), seminarski, zavrsni_studija (završni, diplomski, specijalistički stručni, specijalistički poslijediplomski, magistarski, doktorski), znanstveni_clanak, prakticni (praksa, laboratorij, projekt, poslovni plan, tehnički projekt), prikazni (prezentacija, poster, portfolio), ostalo. Specijalistički ima dvije podvrste i ne spaja se u jednu. Vrsta se ne pogađa za obvezna pravila. Sve discipline: 8 područja pokrivaju sve fakultete od prvog dana, dubinska polja idu u valovima po mapi 135 prefiksa, svako polje NN 3/2024 dobiva vlasnika i redoslijed, ne ostaje bez plana. Rupe i nove ideje su u RUPE-AUDIT.md, USPOREDBA-INTERNET.md i NOVE-IDEJE.md u istoj mapi.

## [copilot-faze/FAZA-2-PLAN.md](../copilot-faze/FAZA-2-PLAN.md)

- > **Zastarjela taksonomija vrsta radova u ovom dokumentu, 2026-12-29.** Dodatak s vrstama seminar, završni, diplomski, doktorski i nepoznata ne vrijedi. Kanonska je 8 glavnih s 33 podvrste iz copilot-vrste-radova-hr-2026-12-28.md odjeljak 6, strojno taxonomy/vrste-radova.json.
- Jezgra mora znati:
- Odlučiti kako se računa rulesetHash. Prijedlog: hash dolazi iz manifesta paketa iz Faze 1 i jezgra ga ne računa sinkrono. Ako ga jezgra mora računati, radi to asinkrono u workeru preko crypto.subtle, za provjeru.
- Test: isti objekt s različitim redoslijedom ključeva daje isti string, sort je stabilan, izvor nema zabranjene pozive.
- Hash mora biti deterministički i sinkron za male blokove. Odabir hash funkcije za provjeru prema onome što repozitorij već koristi. Ne uvoditi novu ovisnost bez odluke.
- Faza ne čita vrijeme, rok predaje ni povijest pisanja.
- Provjeriti zabranjene pojmove u titleHr, messageHr i whyHr. Pravilo sa zabranjenim pojmom se odbija i zapisuje, ne prikazuje.
- Test: nasljeđivanje, zamjena pravila, filter faze, filter metodologije, prigušeno pravilo, zabranjen pojam, interdisciplinary bez dupliranja.
- 3 nepoznate ili neodređene teme koje moraju dati uncertain i samo general.
- Pragovi namješteni na 30 izmišljenih radova ne moraju vrijediti na pravim radovima. Ublaženje: uncertain ishod, ručni odabir u Fazi 4, kalibracija ponovno u Fazi 3 i pilotu.
- Faza 2 se proširi u sadržaj pravila i sučelje i nikad ne završi. Ublaženje: granice u odjeljku 7 i jedan zadatak jedan PR.
- Kod uncertain, aktivirati samo general ili i krovno područje kad prijeđe niži prag. Prijedlog: i područje, jer svih 135 fakulteta tada ima smislene smjernice od prvog dana, a pilot-polje se ne pogađa.
- Dvije metodologije iznad praga: samo jača ili obje. Prijedlog: samo jača u Fazi 2.
- Regularni izrazi u paketima pravila: dopustiti ili ne. Prijedlog: ne u Fazi 2, samo pojmovi i signali.
- Prikazivanje boda klasifikacije studentu. Prijedlog: ne prikazivati broj, samo naziv područja i zašto, odluka se potvrđuje u Fazi 4.
- Ciljevi performansi iz odjeljka 7 kao ciljevi mjerenja, ne kao uvjet spajanja, dok se ne izmjeri stvarno stanje.
- Nijedna smjernica ne nosi zabranjen pojam, postotak ni ocjenu.

## [copilot-faze/FAZA-3-PLAN.md](../copilot-faze/FAZA-3-PLAN.md)

- Svako pravilo ima pozitivan i negativan testni primjer. Pozitivan znaci pravilo se mora aktivirati. Negativan znaci uredan tekst na kojem se pravilo ne smije aktivirati.
- Pravilo s oznakom za provjeru ne smije imati severity important. Smije biti samo hint, ili ostaje izvan v1 dok se izvor ne nade.
- Bez nadzora procesa pisanja. Pravila citaju samo dokument, naslove, strukturu i sadrzaj, nikad brzinu tipkanja, pauze ni ritam.
- Nasljedivanje ne smije udvostruciti karticu. Ako pilot-polje naslijedi pravilo krovnog podrucja i general paketa, student vidi jednu karticu, najspecificniju.
- Preporuka: paketi zive uz motor, u Institution_front_web_chrome, putanja packages/app/src/host/editor/copilot/packs/. Razlog: Faza 4 ih ucitava lokalno u Web Workeru, bez mreze, pa moraju biti dio klijentskog bundlea i prolaziti isti CI kao motor.

| Ovisnost | Faza | Sto Faza 3 treba od nje | Sto ako kasni |
| --- | --- | --- | --- |
| Tipovi i shema | 1 | CopilotRule, RulePredicate, DisciplinePack, semver polja | Pisanje pravila staje, jer se oblik ne smije pogadati |

- Odredi scope, work, chapter ili paragraph, i phases, okvir, pisanje, dorada, pred_predaju. Pravilo o nedostajuceg poglavlju ne smije se javljati u fazi okvir istom snagom kao pred predaju.
- Napisi predicate kao deklarativan AST. Samo uvjeti koje motor iz Faze 2 zna izvesti. Bez regexa koji hvata pola hrvatskog jezika. Svaki pojam u predicateu mora imati razlog: zasto bas taj korijen rijeci, sto je s dijakriticima, sto je s padezima.
- Napisi titleHr kratko, kao naslov kartice. Napisi messageHr kao jednu do dvije recenice upute studentu, u drugom licu, bez naredbenog tona ocjenjivanja. Napisi whyHr kao tocno objasnjenje okidaca: sto je motor vidio, gdje, i zasto se pravilo aktiviralo. whyHr ne smije tvrditi vise od onoga sto predicate stvarno provjerava.
- Provjeri zabranjene pojmove u sva tri teksta. Provjeri da tekst ne obecava ocjenu, ne rangira studenta i ne nudi gotovu recenicu.
- Napisi pozitivan primjer: najmanji izmisljeni ulomak ili struktura rada na kojoj se pravilo mora aktivirati. Napisi negativan primjer: uredan ulomak koji je blizu, ali ispravan, i na kojem se pravilo ne smije aktivirati. Negativan primjer mora biti tezak, ne ocit. Ako ne mozes napisati tezak negativan primjer, pravilo je vjerojatno preopcenito.
- Test: namjerno pokvaren paket mora pasti na validaciji. Isti paket dvaput mora dati isti hash. Paket sa zabranjenim pojmom mora pasti.
- Koliko pravila: 12. Zasto: krovni paket pokriva mnogo polja, od matematike do biologije, pa pravila moraju biti siroka i sigurna. Dubina dolazi u poljima, ne ovdje.
- Test: testni par po pravilu, plus rad iz drugog podrucja na kojem se ovaj paket ne smije aktivirati.
- Koliko pravila: 14. Zasto: ovdje zive tri pilot-polja, economics, law i psychology, pa krovni paket mora nositi zajednicki dio da ga pilot-polja ne ponavljaju triput.
- Koliko pravila: 10. Zasto: najmanje pravila od svih krovnih paketa, jer je najmanje zajednickog medu akademijama i najveci rizik da pravilo zvuci kao ocjena umjetnicke kvalitete. Nijedno pravilo ovdje ne smije ocjenjivati djelo.
- Koliko pravila: 10. Zasto: ovaj paket se aktivira uz dva krovna paketa, pa mora biti tanak. Njegov posao je spoj, ne sadrzaj pojedinog podrucja.
- Koliko pravila: 22. Zasto: najvise od pilot-polja, jer pravo ima najvise provjerljivih formalnih elemenata, clanek, objava, izmjena, oznaka predmeta, pa ima i najvise sigurnih pravila. Nijedno pravilo ne smije davati pravni savjet ni tvrditi kako sud mora odluciti.
- Koliko pravila: 18. Zasto: najmanje od pilot-polja osim umjetnickog krovnog, jer povijesna argumentacija ima manje formalnih elemenata od prava i strojarstva, a vise tumacenja koje pravilo ne smije suditi.
- Koliko pravila: 14. Zasto: manje formalnih elemenata nego anketa, vise opreza oko identiteta sudionika. Nijedno pravilo ne smije traziti podatak koji otkriva sudionika.
- Kako: pokrenuti klasifikaciju i pravila na testnom skupu Faze 2, najmanje 30 radova. Izmjeriti tocnost klasifikacije podrucja i polja, lazne alarme na urednim recenicama i odlomcima, broj kartica po radu, pravila koja se nikad ne aktiviraju, pravila koja se aktiviraju uvijek. Za svako pravilo iznad praga laznih alarma primijeniti korak 12 postupka P, suziti, spustiti severity ili izbaciti, i zabiljeziti.
- Strojna provjera: shema, zabranjeni pojmovi, whyHr postoji, testni par postoji, id je jedinstven, extends pokazuje na postojeci paket, hash se podudara.
- Ljudska provjera: citanje svakog titleHr, messageHr i whyHr naglas, provjera tona, provjera da whyHr ne tvrdi vise od predicatea, provjera izvora. Za law, biomedicina i umjetnicko ljudska provjera je obvezna za svako pravilo, ne uzorak.
- Nijedan zabranjeni pojam u tekstovima pravila.
- Novo polje ne smije pokvariti postojeca. Mjerenje se ponavlja na cijelom testnom skupu, prosirenom radovima novih polja.
- CI mora biti zelen, ukljucujuci validaciju sheme i provjeru zabranjenih pojmova.

| Rizik | Posljedica | Ublazavanje |
| --- | --- | --- |
| Pravila bez izvora | Student dobiva savjet koji nitko nije provjerio | Izvor ili oznaka za provjeru, important bez izvora zabranjen |
| Ton ocjenjivanja | Smjernica zvuci kao ocjena ili sumnja | Zabranjeni pojmovi, ljudska provjera tona, whyHr vezan uz predicate |
| Pravilo hvata godine i postotke kao jedinice | Lazni alarmi na urednom tekstu | Negativan primjer obvezno sadrzi godine, postotke i brojeve poglavlja |

- Gdje paketi zive: preporuka je uz motor u Institution_front_web_chrome, packs/. Alternativa je ductura/.github s kopiranjem pri izdanju.
- Broj pravila: je li gornja granica od oko 302 pravila za v1 prihvatljiva, ili zelis tanji v1, na primjer samo general, krovna podrucja i 2 pilot-polja prvo.
- Pragovi: tocnost klasifikacije najmanje 90 posto i lazni alarmi najvise 2 na 100. Ostaju li, ili se za v1 trazi strozije.
- Pravila s oznakom za provjeru: smiju li u v1 kao hint, ili v1 izlazi samo s pravilima koja imaju izvor.
- Umjetnicko podrucje: 10 pravila bez ocjene djela, ili se umjetnicko u v1 svodi samo na general dok se ne nade strucnjak s akademije.
- Valovi nakon v1: redoslijed iskljucivo po broju fakulteta i profila iz Lekta paketa, ili se jedno polje smije pomaknuti naprijed zbog pilot fakulteta.
- Tko cita pravila za law i biomedicinu prije v1. Bez strucnog citanja ta dva paketa ostaju na formalnim elementima.
- Nijedan zabranjeni pojam iz PRODUCT.md paragraf 5 u tekstovima pravila.
- Opis: Odjeljak 9 ima valove po broju fakulteta, ali bez popisa svih polja, vlasnika, roka i budžeta po valu. Medicina, građevina, elektrotehnika, poljoprivreda, veterina, farmacija, pedagogija, sociologija, filologija i ostala polja nemaju ni skeleton pravila izvan krovnog paketa, a prodajna tvrdnja svi fakulteti pada na prvom pitanju dekana medicine ili građevine. Radi se tablica svih polja NN 3/2024 s brojem fakulteta iz mape 135 prefiksa, redoslijedom valova i procjenom sati po polju. Prije pisanja pravila Faze 3.
- Opis: Faza 3 kaže kako se pravilo piše, ne tko ga stručno piše i provjerava. Oko 302 pravila ne može napisati jedna osoba bez struke, a krivo pravilo u pravu ili medicini šteti više nego nikakvo pravilo. Uvodi se model autorstva: svaki paket nosi autora, stručnog recenzenta, datum pregleda, izvor i rok sljedećeg pregleda, plus postupak kad se propis ili norma promijeni i godišnji pregled paketa. Prije pisanja pravila Faze 3.
- Kriterij gotovosti: Shema paketa traži autora, recenzenta, datum pregleda, izvor i rok sljedećeg pregleda, validator odbija paket bez tih polja, postupak promjene propisa zapisan je u dokumentaciji.

## [copilot-faze/FAZA-4-PLAN.md](../copilot-faze/FAZA-4-PLAN.md)

- Student u svakom trenutku mora moći odgovoriti na tri pitanja:
- Ručni odabir područja uvijek pobjeđuje automatsko prepoznavanje.
- Postojeći tabovi lijevog panela, Pregled, Sitnice, spremanje i reprodukcija nastanka rada rade i ne smiju se pokvariti.
- Funkcija ne smije mijenjati ulazni JSON. Provjeri to testom koji zamrzne ulaz i uspoređuje ga prije i poslije poziva.
- Prazan dokument, dokument bez naslova i dokument s jednim poglavljem moraju dati valjan CopilotInput, ne iznimku.
- Pogreška u Workeru ne smije srušiti editor. Hook je hvata, bilježi je lokalno u konzolu i vraća stanje pogreške koje panel prikazuje kao tiho odsustvo kartica, bez alarma studentu.
- Promjena ručnog odabira područja šalje novi zahtjev odmah, bez debouncea, jer je to svjesna radnja studenta i odgovor mora biti trenutan.
- Gotovo kad: tipkanje nikad ne čeka motor, zastarjeli odgovori se odbacuju preko requestId i nijedan test postojećeg editora ne pada.
- Pisanje je asinkrono i ne blokira tipkanje ni spremanje rada. Neuspjelo pisanje, na primjer pun disk, ne smije spriječiti pisanje rada.
- Brisanje rada u aplikaciji mora obrisati i njegov Copilot zapis, ako takav tok već postoji. Ako ne postoji, zabilježi to kao poznatu granicu u kodu i u ovom planu, ne izmišljaj novi tok brisanja.
- Na oznaci područja u panelu mora se vidjeti je li odabir ručni ili automatski, jednom riječju, na primjer ručno odabrano. Student mora znati tko je odlučio.
- Gotovo kad: uncertain ima jasan izlaz u ručni odabir, interdisciplinary ima potvrdu oba područja i ručni odabir uvijek pobjeđuje automatsko prepoznavanje.
- jump na sidro koje više ne postoji, jer je student obrisao poglavlje, ne smije baciti pogrešku. Kartica tada nestaje pri sljedećem izračunu, a klik u međuvremenu ne radi ništa vidljivo.
- Dok je tipkovnica otvorena, traka ne smije pokrivati redak u kojem student piše. Provjeri na stvarnom prikazu, ne samo u testu.
- Kontrast teksta kartica prolazi istu provjeru kao ostatak editora. Blijed tekst je poznat problem staginga i ne smije se ponoviti ovdje.
- Zabranjeni pojmovi i ocjenjivački ton u tekstovima. Ublažavanje: tekstovi u jednoj datoteci poruka, provjera Rječnika sučelja u testu, Daniel čita tekstove prije prvog vidljivog PR-a.
- Položaj kartice: unutar ChapterHelp u lijevom panelu, kako plan predlaže, ili zaseban tab u panelu. Prijedlog: unutar ChapterHelp, jer je pomoć uz poglavlje već tamo.
- Uključeno po zadanom ili isključeno po zadanom. Prijedlog: uključeno, ali tiho, s prigušivanjem i resetom, jer isključena funkcija ne pomaže nikome.
- Debounce točna vrijednost unutar 400 do 600 ms. Prijedlog: 500 ms, mjeri se na stagingu.
- verify_source cilj: opća tražilica, Hrčak, ili oboje po polju. Prijedlog: Hrčak za hrvatske radove, opća tražilica kao druga poveznica.
- Ostaje li odabir područja zauvijek samo lokalno, ili u Fazi 5 ide na poslužitelj uz privolu studenta. Za Fazu 4 ostaje lokalno, odluka je za kasnije.
- Opis: Faza 5 spominje DPIA za server, a lokalni IndexedDB i sinkronizacija odabira nemaju pravnu osnovu ni rok brisanja. Radi se zapis obrade za lokalnu pohranu i brisanje odabira s brisanjem rada. Sinkronizacija odabira na poslužitelj i dalje je Danielova odluka iz dodatka ove faze i bez nje se ne gradi. Prije pilota.

## [copilot-faze/FAZA-5-PLAN.md](../copilot-faze/FAZA-5-PLAN.md)

- Faza 1 mora zaključati oblik paketa. Ako se oblik mijenja u Fazi 5, mijenja se verzija ugovora i svi paketi prolaze ponovnu validaciju.
- Faza 2 mora primati paket i konfiguraciju kao ulaz, bez čitanja mreže i bez čitanja lokalne pohrane. Faza 5 samo dostavlja paket do jezgre.
- Faza 3 mora dati ugrađeni paket koji je potpisan istim postupkom ili jasno označen kao ugrađen, s poznatim hashom.
- Faza 4 mora znati prikazati izvor konfiguracije studentu, na primjer: područje je zadano za ovaj zadatak, ili područje je odabrano ručno. Student mora vidjeti razliku.
- Prije zbirnog bilježenja treba pravna provjera, DPIA, odluka o roku čuvanja i najmanjem broju događaja za prikaz.
- Odvajanje ustanova: konfiguracija jedne ustanove nikad ne smije biti vidljiva drugoj, ni u odgovoru, ni u pogrešci, ni u zbirnim brojačima.
- Putanje su prijedlog po uzoru na postojeću strukturu. Svaka putanja označena za provjeru mora se potvrditi u kodu prije pisanja.
- Potpisati hash i metapodatke: packId, semver, verzija ugovora, vrijeme izdavanja, rok valjanosti, prethodna verzija.
- Spremti paket kao nepromjenjiv zapis. Ispravak je nova verzija, nikad izmjena objavljene verzije.
- Test: isti paket uvijek daje isti hash, promjena jednog znaka mijenja hash, neispravan paket ne može se objaviti, objavljena verzija se ne može prepisati, povučena verzija se ne nudi klijentu.
- Potpisivati kanonični zapis koji sadrži packId, semver, hash paketa, verziju ugovora, vrijeme izdavanja i rok valjanosti.
- Poslužitelj bira objavljenu verziju paketa za područje ili polje i vraća paket, semver, hash, potpis, keyId, vrijeme izdavanja i rok valjanosti.
- Novi paket prolazi redom: shema, hash, potpis, keyId, rok valjanosti, semver pravila, verzija ugovora.
- Odluka o tome smije li student nadjačati zadano područje je za Daniela, vidi odluke na kraju. Plan mora raditi za oba ishoda bez promjene ugovora.
- Validacija ulaza: područje i polje iz taksonomije, metodologije iz popisa, ruleId mora postojati u objavljenom paketu.
- Rok čuvanja i brisanje zbrojeva po isteku, uz zapis o brisanju.
- Gotovo kad: sigurnosni pregled nema otvorenih nalaza visoke važnosti, a ostali nalazi imaju vlasnika i rok.
- Hash: SHA-256 nad kanoničnim JSON oblikom paketa. Kanonični oblik mora biti isti na poslužitelju i klijentu, s testnim vektorima u oba repozitorija.
- Potpis: nad zapisom koji veže packId, semver, hash, verziju ugovora, keyId, vrijeme izdavanja i rok valjanosti. Potpisivanje samo hasha bez metapodataka nije dovoljno jer bi se semver i rok mogli mijenjati.
- Rok valjanosti: paket ima rok, nakon roka klijent traži novi, a offline radi s ugrađenim paketom ako spremljeni istekne. Duljina roka je odluka Daniela.

| Uloga | Smije čitati | Smije mijenjati | Ne smije |
| --- | --- | --- | --- |

- Podmetnut paket: izmijenjena pravila dođu do studenta. Ublažavanje: hash, potpis, keyId, rok, odbijanje niže verzije.
- Zastarjeo paket offline: student dugo radi s starim pravilima. Ublažavanje: rok valjanosti, tiho osvježavanje, prikaz verzije u Zašto ovo vidim.
- Smije li student lokalno nadjačati područje koje je zadala ustanova ili nastavnik, ili je zadano područje obvezno za taj zadatak.
- Smije li nastavnik mijenjati razinu zadatka, kolegija ili oboje, i smije li administrator ustanove mijenjati kolegije.
- Postoji li uloga administratora ustanove ili je treba uvesti.
- Algoritam potpisa, mjesto čuvanja privatnog ključa, tko ima pristup i postupak rotacije. Owner odobrenje za produkcijski ključ.
- Duljina roka valjanosti paketa i ponašanje kad spremljeni paket istekne bez mreže.
- Smije li niža razina vratiti pravilo koje je viša razina isključila.
- Zbirno bilježenje ruleId: graditi ili ne, razina zbrajanja, prag prikaza, rok čuvanja, tekst obavijesti studentu. Prije toga pravna provjera i DPIA.
- Migracije baze: odobrenje sheme, staging migracije i produkcijske migracije, svaka zasebno.
- Produkcijski deploy poslužitelja i klijenta, zasebno od staginga.
- Tajne i ključevi u produkciji, zasebno owner odobrenje.
- Uključivanje funkcije za prvu ustanovu ili kolegij u pilotu, i kriterij za gašenje funkcije.
- Bilo kakav nastavnički prikaz smjernica: izvan ovog plana, traži provjeru PRODUCT.md par. 5 Pravilo 5, DPIA i posebno odobrenje.
- Ako Daniel odluči za sinkronizaciju, Faza 5 dobiva zaseban zadatak: pohrana ručnog odabira područja, metodologije i prigušenih ruleId uz rad, bez teksta, naslova i sidra, uz privolu studenta i brisanje na zahtjev. Ako odluči za oznaku mentoru, mentor vidi samo naziv područja i vrstu rada, nikad smjernice, bodove ni prigušena pravila, i tek nakon provjere PRODUCT.md par. 5 i DPIA. Bez tih odluka ništa od toga se ne gradi.

## [verita-numeris-replikata/README.md](../verita-numeris-replikata/README.md)

- Verzija 2, 12. 12. 2026. Status: **PRIJEDLOG**. Ništa od ovoga nije posao dok ne uđe u `red.json` kroz `red-uredi.mjs`. Ova stranica je ulaz za orkestratora: odluka, nalozi, redoslijed i što čeka Daniela. Pojedinosti su u datotekama ispod.

| Datoteka | Što je u njoj |
|---|---|
| [PLAN-V2.md](../verita-numeris-replikata/PLAN-V2.md) | Dorađeni plan: postojeće stanje, tokovi, vanjske činjenice, sve stavke s punim prihvatom, zbrojevi, izvori |

- **Posao je išao kroz Linear.** Kod nas posao dolazi samo iz `red.json`; Linear ostaje trag (Z00).
- **Stavke su bile prevelike za jedan PR** i miješale SRV i WEB. Razbijene su po repou (npr. V01 → V01a/b/c, R03 → R03a/b).

| # | Nalaz | Posljedica | Stavka |
|---|---|---|---|
| 1 | Provjera citata u WEB-u nema aktivnog pozivatelja | Korisnik je danas ne vidi; „postojeći tok” ne radi kraj-do-kraja | V01a, V01c |
| 2 | Test W4 prolazi, a WEB i SRV se razlikuju u četiri točke | Lažna sigurnost: test ne gleda stvarni ugovor | V01c, V02a, V02b |
| 4 | Ugovor ne opisuje 429 | Klijent ne zna čekati; Crossref ne šalje Retry-After nego x-rate-limit-* | V01b |
| 5 | Povučen rad nađen po naslovu se ne označava | Povlačenje se vidi samo uz DOI | V04a, V04b |

- Sigurnosni dio provjere nije ovdje. Ide samo privatnim kanalom, a u planu ga nosi stavka X01.
- Samo sintetički podaci (`.invalid` domena), nikad stvarni radovi ni osobni podaci.
- Svaki modul iza zastavice (Z07a SRV, Z07b WEB) s testom da isključen modul vraća dosadašnji prikaz.
- **Pokreni val 3 paralelno** čim su Z01–Z03 zapisane: Z06 i Z07a (Poslužitelj), V01a (ti), X02 (Graditelj); V03 je Lekta i ide uz Daniela. V05a (Lab-editor) čeka još i Z04.

| Pitanje | Zašto | Blokira |
|---|---|---|
| Smije li Lekta stavke (V03, V04a, V06, V08c) raditi ista sesija ili Daniel određuje vlasnika | Lekta nije Ductura repo | V03 i dalje |

- Kritični put (od): 24,5 dana: Z00 → Z01 → Z03 → Z06 → N01 → N02a → N02b → N04 → R02 → R03b → R04 → R05 → R06a → R06b → P01 → P02 → P03

| Val | Stavke (vlasnik) |
|---|---|
| 9 | V08a (Graditelj), N06 (Graditelj), R03b (Graditelj), P00 (Daniel) |
| 10 | V08b (Graditelj), V08c (Lekta (Daniel)), N07a (Poslužitelj), R04 (Graditelj) |
| 11 | N07b (Graditelj), R05 (Design Studio + Graditelj) |

## [verita-numeris-replikata/provjera/1-struktura-plana.md](../verita-numeris-replikata/provjera/1-struktura-plana.md)

- **§2 Što već postoji.** Lekta: L3 (stariji prijedlog, "nije izvedeno") vs. L1 (provjera na zahtjev), DAN-18 i G1 (povučeni rad); ne pokretati drugi T98; L2 traži znakove/brojke u tekstu, ne dokazuje matematičku vezu. Verzija Lekte u Ducturi: W1 → commit `272ea0f90c42d4eb30b48f08d725f1b821b3a49d`, 418 datoteka; master Lekte ima drugu reviziju ("razlog za provjeru razlika, ne dokaz kvara"), W2 pravila sinkronizacije. Ductura: W7/W8 već pokrivaju dio DAN-441/DAN-1589; opis putanje u DAN-1589 razlikuje se od koda. Numeris: S5–S11, W9; DAN-1524 zatvoren uz "sedam tadašnjih padova V15", G2 bilježi uspješne lokalne provjere, "to nisu novi rezultati testova"; zastavica zadano isključena, postoji ograničena lokalna iznimka. Replikata: izračun već vraća inačicu, otisak podataka i otisak rezultata; novo je postupak ponovnog sastavljanja ulaza. Opseg: O1 pilot bez novih funkcija; O2 širi servis poslije pilota; Q-11 iz DAN-1591; ZN-0 traži provjeru uvjeta F4. Granice: U1 je pročišćeni radni tekst, formalno zaključavanje nepotvrđeno.
- *Verita*: najprije lokalna upozorenja, pa izbor mrežne provjere uz prikaz koji podaci odlaze; usporedni prikaz polja; tablica 5 osi (identifikator, podaci o izdanju, naknadna obavijest, doslovni navod, obuhvat) s "granicom zaključka". Uvijek "Što je provjereno" / "Što još mogu provjeriti". Domaće publikacije: ručni pregled Hrčka, Dabra ili izdavača. Mogući idući korak DataCite (samo Findable) [X3].
- *Replikata*: "Spremi opis analize", nova sesija, odvojeno pribavljanje skupa, provjera inačice/ulaza/varijabli, tek onda izvršenje i usporedba. Minimalni opis v1 (shema, naziv i inačica analize, poredak varijabli, shema ulaza, pravila izostavljanja/prikaza, otisak podataka, otisak rezultata, opcionalna oznaka vrijednosti); ne dodavati polja u V15 zahtjev. Tablica 6 uvjeta→ishod (npr. "Izračun je ponovljen s istim rezultatom."). V1 ne izvodi korisnički kod; kasnije eventualno RO-Crate 1.2 [X5–X6].
- **§5 Zajednički primjer.** Anketa: tiskana str. 7 = PDF str. 9 (dvije nenumerirane); "Šest od osam valjanih…"; student piše 60 %. Tri koraka (Verita str. mapiranje; Numeris 6/8=75 %, 6/10=60 %, 15 postotnih bodova; Replikata 5/8=62,5 %, obrnuti redoslijed mijenja ulazni otisak). JSON ulaz (10 redaka, 2 `null`), JSON očekivani rezultat, tablica 3 inačice × dva SHA-256 (JCS, RFC 8785 [X4]); napomene da otisak ne jamči autorstvo i može otkriti informaciju o malom skupu.
- **§8 Povezivanje s Linearom** (statusi 12. 12. 2026.): DAN-18 Done (T98, PR #309) → V03, V04, V06, V08; DAN-406 Backlog → V01, V02; DAN-459 Backlog → V07; DAN-441 Backlog → V05, V07, V08; DAN-1579 Backlog (ZN-0) → Z01–Z03; DAN-1589 Backlog (ZN-10) → V05; DAN-1590 Backlog (ZN-11) → V01, V02, V04, V07, V08; DAN-1591 Backlog (ZN-12) → Z01, Z02; DAN-1524 Done (INT-34) → N01–N07, R01–R06; DAN-1540 i DAN-1558 Backlog → R01, R05.

| Šifra | Što je (po popisu §11) |
|---|---|
| W3 | WEB packages/lekta/ductura/adapteri.ts |
| W4 | WEB .../adapteri.test.ts |
| W5 | WEB packages/lekta/src/citations/verify-existence.ts |
| W6 | WEB .../bibliography-enrichment.ts |
| U1 | "Radni tekst": Ustav Ducture v1.11, 24. 11. 2026., čl. C-39 do C-41 i N-5 (privatna chatgpt.com poveznica) |
| X1 | Crossref REST API dokumentacija |
| X2 | Crossref Retraction Watch |

- **V15** (statistički servis/analiza), **R1, R2** (Z01, V05 "ugovor R2"), **ZN-0/ZN-10/11/12**, **INT-34**, **M57, M87, V11, A-03**, **O3–O6** (iz naslova DAN-1579 "o-1-do-o-6"): samo se naslućuju iz naslova Linear zadataka ili uopće nisu objašnjeni; V15 je u tekstu nazvan "ugrađena mala izvedba V15" i "vanjski servis" bez definicije.

| # | Tvrdnja | Gdje |
|---|---|---|
| 21 | Statusi DAN zadataka 12. 12. 2026. (Done: 18, 1524; ostali Backlog); PR #309, #129 | §8 |

- PDF (11 str.) je **sažeti, grafički oblikovani "Prijedlog za odluku"** iz istog izvora (isti datum 12. 12. 2026., isti brojevi 54–100, 6–11, 27, isti skupovi 60/40/12+12, ista praga 6 korisnika/≥5/≥25 %), a MD je detaljna razrada za orkestratora. Nije različit dokument, ali nije ni kopija.

- ID-evi koje izvor navodi rasponom: C-40.

## [verita-numeris-replikata/provjera/2-tablica-zadataka.md](../verita-numeris-replikata/provjera/2-tablica-zadataka.md)

| List | Svrha | Stupci | Redova podataka |
|---|---|---|---|
| Prihvat | Kriteriji prihvata po zadatku | A Oznaka, B Cjelina, C Stavka, D Opseg, E Što se mora pokazati, F Kontrolni primjer ili granica | 27 |

- Pregled C5:C9 `COUNTIF(Stavke!$B$5:$B$31,B)`, D/E `SUMIF` po stupcima E/F; C10:E10 `SUM`. D12/E12 = SUMIF(Odluke) + SUMIF(oznaka "V01"). C12 (=4) je upisana konstanta, ne formula. C13 provjera: COUNT(Stavke!E5:F31)<>54, min<0 ili od>do daje poruku; trenutno "Rasponi su usklađeni".
- Stavke: validacija podataka E5:F31 = cijeli broj >= 0 (bez gornje granice); uvjetno oblikovanje E5:F31 (`OR($E5>$F5,$E5<0,COUNT($E5:$F5)<>2)`); autofilter A4:I31; plave ćelije E:F su ulazi. A1 "Radne stavke / 27" je tvrdi tekst.
- Anketa: lista Da/Ne/Bez odgovora u B5:B14; E5 `ROWS`, E6/E7 `COUNTIF`, E8=E6+E7, E9=E5-E8, E10 `IF(E8=0,"Nedefinirano",E6/E8)`=0,75, E11=E6/E5=0,6, G10/G11 razlika u postotnim bodovima (=0); A17 formula daje poruku "Tvrdnja odstupa od udjela među valjanim odgovorima..." (točno, 75 % naspram 60 %). Tvrdnje u tekstu (5/8 = 62,5 %, razlika 15 p. b.) računski su točne. Nema grešaka u formulama (#REF, #DIV/0 i sl.). E11 `=E6/E5` bi pao na #DIV/0 samo ako se obrišu redci (ne pada, ROWS je konstantno 10).

| Oznaka | Opseg (Prihvat!D) | Što se mora pokazati (E) | Kontrolni primjer/granica (F) |
|---|---|---|---|

- Vanjske ovisnosti (odobrenja za pilot, Q-11, F4, ocjena učinka na zaštitu podataka) nisu modelirane kao zadaci ni preduvjeti; procjene ih isključuju (Pregled A21).
- V01 (WEB + SRV, 2–4 d): klijentski adapter + stvarni lokalni HTTP + sintetički Crossref + tri toka + negativni slučajevi. Odvojiti: V01a mapa toka/aktivni pozivatelj (dokument), V01b integracijski test (harness s lažnim Crossrefom), V01c ispravci ako se rizik reproducira. Dva repozitorija = najmanje dva PR-a.
- Sigurnosni pregled: nema retka. Dodan je kao X01; sadržaj i nalazi idu samo privatnim kanalom.

## [verita-numeris-replikata/provjera/3-tvrdnje-o-kodu.md](../verita-numeris-replikata/provjera/3-tvrdnje-o-kodu.md)

| # | Tvrdnja plana | Presuda | Dokaz | Objašnjenje |
|---|---|---|---|---|
| 3 | G1 dokumentira oznaku povlačenja | TOČNO | Lekta PR #309, spojen 5. 10. 2026. | Naslov: „T98 … iz Crossref updated-by, samo uz found”. |
| 5 | W1: pin 272ea0f… i 418 datoteka | TOČNO | WEB `packages/lekta/LEKTA-PIN.json:3-4`; `packages/lekta/ductura/pin.test.ts:21,27` | 418 = 415 Lektinih datoteka + 3 nove iz zakrpe (`src/integration/ductura-adapteri.ts`, `src/integration/katedra-capture.ts`, `src/report/pricing.ts`). U stablu je izbrojeno točno 418 datoteka u `src`, `tests` i `data`. |
| 7 | W7 i W8 postoje i pokrivaju lokalnu usporedbu navoda | TOČNO | WEB `packages/app/src/host/editor/stem/quote-check.ts:1-6,78` (`checkQuote`); `src/components/editor/sources/proofs/quote-match.ts:40` (`judgeQuote`) | Radi samo na uređaju. Pragovi: navod 15 znakova, doseg 60, bilješka 20; najmanje 8 slova i 20 znakova teksta; udjeli 0,6 i 0,7. |
| 8 | S5–S11 i W9 pokrivaju izvedbu i prikaz osnovnih analiza | TOČNO | SRV `server/domain/analysis/registry.ts:25-41`; WEB `packages/app/src/host/analysis/result/ResultView.tsx:57-68,147-150` | Postoje tri analize, sve u verziji 1.0.0. Prikaz pokazuje inačicu, rowCount, oba otiska s kopiranjem i otherCount. |
| 12 | HTTP 200 s `not-found` izvorni čitač može pročitati kao found | TOČNO (utvrđeno čitanjem koda) | SRV `server/http/citation-check.ts:104`; WEB `packages/lekta/ductura/adapteri.ts:69-77`; WEB `packages/lekta/src/citations/verify-existence.ts:250-262` | Adapter postavlja `ok` za svaki 2xx odgovor, a čitač za DOI pretvara `res.ok` u found. PRILAGODBE ne mijenjaju čitanje: diraju samo uvoz, izvor `fetchImpl` i rok u `verifyReferences` (`PRILAGODBE.patch:281-354`). |
| 17 | Test ugrađenog paketa glumi izvorni Crossref (W4) | TOČNO | WEB `packages/lekta/ductura/adapteri.test.ts:61-73` | Lažna „Ductura ruta” vraća sirovi Crossrefov status i tijelo. Test zato prolazi unatoč razlikama iz r. 12–15. |
| 22 | „Za polovice predlaže se zaokruživanje naviše” | Prijedlog, nije tvrdnja o kodu | SRV `descriptive.ts:20-25` | Kod koristi `Number(x.toFixed(6))`: binarni toFixed, ne pravilo polovica naviše. Pravilo usporedbe to mora razlikovati. |
| 28 | DAN-*, O1, O2, U1, G5, Z01–Z03, Q-11, F4 | NE MOGU PROVJERITI | Linear, privatni dokumenti, ChatGPT poveznica | Izvan opsega provjere koda. Napomena: po memoriji sesije Daniel je 10. 12. ukinuo pravilo „tek nakon F4”, a plan (§2, ZN-0) ga još navodi kao uvjet. To treba potvrditi. |

- Ugrađena Lekta zato danas uvijek daje `unchecked`.
- Popravak mora zamijeniti ili dopuniti tu lažnu rutu stvarnim oblikom ugovora. Inače test ostaje zelen i uz pogrešan spoj.
- Ime stupca ima najviše 40 znakova (`dataset.ts:8-14`), ne smije se ponavljati i ne smije biti ime iz prototipa (`dataset.ts`, provjera stupaca).
- Katalog **ne** vraća `maxColumnNameLength` (`server/http/analysis/index.ts:73-91`). WEB ga zato drži upisanog (`packages/app/src/host/analysis/api/limits.ts`, `MAX_COLUMN_NAME_LENGTH = 40`). Zahtjev „uvijek čitati objavljeni katalog” za tu granicu nije ispunjiv bez male SRV izmjene.
- **l) WEB main se pomaknuo** s 4bd37d4 na 7133af60. Datoteke W1–W9 postoje, a gornje presude vrijede na novom mainu.

- ID-evi koje izvor navodi rasponom: W2, W3, W5, W6.

## [verita-numeris-replikata/provjera/4-vanjske-cinjenice.md](../verita-numeris-replikata/provjera/4-vanjske-cinjenice.md)

- Oznake: **[P]** = provjereno u primarnom izvoru (dokumentacija, specifikacija ili živi odgovor API-ja, dohvaćeno 12. 12. 2026.); **[S]** = sekundarni izvor (blog, forum, sažetak pretrage); **[Z]** = zaključak ili znanje izvan dohvaćenih izvora, nije provjereno. Pretraga je išla samo generičkim tehničkim upitima. Nijedan podatak o projektu nije poslan vani. Živi pozivi išli su samo na javne API-je s generičkim User-Agentom.
- Plan sam ima samo jedan veći nedostatak koji se tiče vanjskih izvora: popis izvora X1–X6 je tanak (šest poveznica), a gotovo sve konkretne tvrdnje o Crossrefu (`query.bibliographic`, `rows`, `select`, 429/503, Retry-After) ne stoje ni na jednoj od tih stranica. Detalji niže.
- **Ograničenja poziva su se promijenila 1. 12. 2025.** i u planu nisu navedena: javni bazen 5 zahtjeva/s (DOI) i 1/s (upiti), istodobnost 1; polite bazen 10/s (DOI) i 3/s (upiti), istodobnost 3 [P]. Zaglavlja `x-rate-limit-limit`, `x-rate-limit-interval`, `x-concurrency-limit` potvrđena živo [P]. **Crossrefova dokumentacija ne spominje `Retry-After`** [P]; plan ga traži ("Uvažiti Retry-After"), što je dobra praksa, ali ne smije se graditi na pretpostavci da ga Crossref šalje. Treba čitati `x-rate-limit-*` i imati eksponencijalni backoff.
- **DataCite tvrdnja X3 je točna** [P]: "The Public API only returns DOIs in Findable state, excluding draft records and Registered DOIs."
- **RO-Crate 1.2 postoji, ali nije najnovija** [P]: 1.2 je Recommendation, objavljen 2025-06-04; **1.3 je Recommendation, objavljen 2026-06-22**. Plan citira samo 1.2 (X5, X6). Za izvoz u kasnijoj fazi treba ciljati 1.3 ili izričito obrazložiti ostanak na 1.2.
- **RFC 8785**: opis je u osnovi točan [P], ali X4 cilja §3.2.3 (sortiranje svojstava). Serijalizacija brojeva je zasebni odjeljak (3.2.2.3 [Z]); za Replikatu je to važnije od sortiranja. **Svih pet SHA-256 vrijednosti iz tablice u §5 plana neovisno sam izračunao i podudaraju se** (vidi §4).

| Tvrdnja iz plana / pitanje | Nalaz | Izvor, datum | Status |
|---|---|---|---|
| Zapis rada ima `message.updated-by` za povlačenja i ispravke | Da. Struktura elementa: `DOI, type, label, source, updated, record-id`. `type` viđeni: `retraction`, `correction`. `source`: `publisher` ili `retraction-watch`. | Živi poziv `https://api.crossref.org/works/10.1016/S0140-6736(97)11096-0`, 12. 12. 2026.; https://www.crossref.org/documentation/retrieve-metadata/retraction-watch/ (zadnje ažurirano 2025-01-19) | [P] |
| Dvostruke tvrdnje | Živi primjer ima dvije tvrdnje za isti par (RW i izdavač). Forum navodi slučaj duplog zapisa za jedan rad. Adapter mora deduplicirati po (DOI obavijesti, tip). | https://community.crossref.org/t/api-retraction-status-not-confirmed-at-retractiondatabase-org/15831 | [S] |
| Retraction Watch skup podataka | CSV u GitLabu `crossref/retraction-watch-data`, README kaže "generated on 2026-12-11", ažurira se svaki radni dan. Crossref je preuzeo bazu u rujnu 2023. **Licenciju skupa nisam uspio potvrditi** (README i dokumentacija je ne navode u dohvaćenom dijelu). | https://gitlab.com/crossref/retraction-watch-data ; https://www.crossref.org/documentation/retrieve-metadata/retraction-watch/ | [P] za postojanje i učestalost; licencija **nepotvrđena** |
| `select` | Popis polja odvojen zarezima (`^\w+(,\w+)*$`); `updated-by` i `update-to` su dopuštena polja na popisnim rutama. **Na `/works/{doi}` vraća 400.** | swagger-docs; živi poziv 12. 12. 2026. | [P] |
| `mailto` / polite bazen | `mailto=` u upitu daje polite bazen. Živi test s `mailto`: zaglavlja `3 / 1s`, `x-concurrency-limit: 3` (upit); bez njega, jednostruki DOI: `5 / 1s`, `x-concurrency-limit: 1`. Crossref kaže da e-mail koristi samo za tehničko rješavanje problema i ne dijeli ga. Za osjetljive slučajeve javni bazen je sadržajno identičan. | https://crossref.org/documentation/retrieve-metadata/rest-api/access-and-authentication/ (ažurirano 2025-10-16); https://www.crossref.org/operations-and-sustainability/privacy/ | [P] |
| Ograničenja od 1. 12. 2025. | Javni: DOI 5/s, upiti 1/s, istodobnost 1. Polite: DOI 10/s (istodobnost 3), upiti 3/s (istodobnost 3). Plus: 150/s, bez ograničenja istodobnosti, uz API ključ. | https://crossref.org/blog/announcing-changes-to-rest-api-rate-limits/ (2025-11-05); stranica access-and-authentication | [P] |

- Upit po naslovu ne smije se tretirati kao potvrda: `query.bibliographic` uvijek vraća rangiranu listu s `score`, i za besmislen upit. Treba prag i provjera više polja. [Z]
- "The Public API only returns DOIs in Findable state, excluding draft records and Registered DOIs." Javni API je bez autentikacije. https://support.datacite.org/docs/rest-api (dohvaćeno 12. 12. 2026.) [P]
- Živi poziv `https://api.datacite.org/dois?...` vraća rezultate bez ključa (12. 12. 2026.) [P].
- Posljedica: DOI u stanju `draft`/`registered` izgleda kao "nepostojeći", a ne kao "neobjavljen". Adapter ne smije to prikazati kao dokaz nepostojanja. [Z]
- RO-Crate Metadata Specification **1.2**: status Recommendation, objavljen 2025-06-04, permalink https://w3id.org/ro/crate/1.2 [P] (https://www.researchobject.org/ro-crate/specification/1.2/).
- **1.3**: status Recommendation, objavljen 2026-06-22, https://w3id.org/ro/crate/1.3, navodi 1.2 kao prethodnu [P] (https://www.researchobject.org/ro-crate/specification/1.3/). Popis razlika (changelog) nisam pročitao. **Plan je u tom dijelu zastario.**
- §3.2.3 = sortiranje svojstava: rekurzivno, po UTF-16 jedinicama koda kao neoznačenim cijelim brojevima, neovisno o lokalizaciji; **redoslijed elemenata niza se ne mijenja**; izlaz u UTF-8 [P]. Ulaz mora biti I-JSON (nema duplikata imena); brojevi moraju stati u IEEE 754 double; NaN i Infinity su pogreška; za veće brojeve RFC preporuča nizove znakova [P].
- Brojevi se serijaliziraju prema ECMAScript 7.1.12.1 (u RFC-u zasebni odjeljak o brojevima; ja ga pamtim kao 3.2.2.3 [Z]). Zamke: cijeli brojevi iznad 2^53 gube preciznost; `1.0` i `1` isto; `-0` postaje `0`; floatovi iz Pythona/R-a moraju se serijalizirati istim algoritmom (najkraći round-trip prikaz). [Z] Za Replikatu: bilježiti brojke kao brojače (cijeli brojevi) i niz za udio, ili uvijek ići preko provjerene JCS biblioteke u svakom jeziku.
- [P, vlastiti izračun 12. 12. 2026.; nije izvršena Ducturina aplikacija]. Napomena: tablica pretpostavlja da `rows` dolazi kao polje polja i da se `columns` iz ulaza kopira nepromijenjen; to je u skladu s planom.
- **Hrčak**: OAI-PMH sučelje postoji od 2006. Živi `Identify` (12. 12. 2026.): `baseURL https://hrcak.srce.hr/oai/`, protokol 2.0, `earliestDatestamp 2005-12-01`, `granularity YYYY-MM-DD`, kontakt hrcak@srce.hr. Formati (`ListMetadataFormats`): `oai_dc`, `mods`, `oai_openaire` [P]. Stranica https://hrcak.srce.hr/interoperabilnost samo opisuje OAI-PMH i KBART popis časopisa (`/kbart`); **ne navodi uvjete uporabe, ograničenja poziva ni licenciju metapodataka** [P, negativan nalaz]. Posebnog JSON/REST API-ja nisam našao.
- **Dabar**: `https://dabar.srce.hr/oai/` odgovara na `Identify` (12. 12. 2026.); formati `oai_dc`, `mods`, `oai_openaire`, `oai_datacite`; skupovi uključuju `driver` (Open Access DRIVERset) [P]. Svaki zapis dostupan je preko OAI-PMH sučelja pojedinog repozitorija [S: radovi na hrcak.srce.hr/file/…]. Pravilnik sustava Dabar (listopad 2021., https://wiki.srce.hr/download/attachments/163286513/Pravilnik%20sustava%20Dabar.pdf) postoji, ali **tekst nisam uspio pročitati** (PDF bez izdvojivog teksta), pa **uvjeti za automatizirani pristup i ponovnu uporabu nisu provjereni**. Preporuka: pitati SRCE (kontakt iz Identify odgovora) izričito o (a) ograničenju poziva, (b) licenciji metapodataka (CC0?), (c) tretmanu punog teksta studentskih radova (u Dabru je dostupnost punog teksta po radu uvjetovana odabirom autora [Z]).

| Oznaka | Što plan tvrdi | Što izvor kaže | Ocjena |
|---|---|---|---|
| X2 Crossref Retraction Watch | Različite vrste naknadnih obavijesti | Potvrđeno: `update-to`/`updated-by`, `source` (`publisher`/`retraction-watch`), razlika kategorija RW i Crossrefove sheme (zadnje ažurirano 2025-01-19). | Točno |

- **RO-Crate 1.2 nije najnovija** (1.3, 2026-06-22) [P].
- **`select` na `/works/{doi}` ne postoji** [P, živo]; adapteri za pojedinačni DOI moraju parsirati puni zapis.
- **404 vs 200**: izvorni Crossref za nepostojeći DOI daje 404 [P, živo]; samo omotač vraća 200 s `verdict`. Testovi moraju pokrivati oba sloja.
- Crossref uvod u REST API (zadnje ažurirano 2020-04-08): https://www.crossref.org/documentation/retrieve-metadata/rest-api/
- Crossref pristup i ograničenja (2025-10-16): https://crossref.org/documentation/retrieve-metadata/rest-api/access-and-authentication/
- Crossref najava promjene ograničenja (2025-11-05, na snazi od 2025-12-01): https://crossref.org/blog/announcing-changes-to-rest-api-rate-limits/
- Crossref Retraction Watch (2025-01-19): https://crossref.org/documentation/retrieve-metadata/retraction-watch/
- Retraction Watch podaci (GitLab, README od 2026-12-11): https://gitlab.com/crossref/retraction-watch-data
- Crossref živi pozivi (12. 12. 2026.): `api.crossref.org/works/10.1016/S0140-6736(97)11096-0`, `api.crossref.org/works?query.bibliographic=...`, `api.crossref.org/works?filter=update-type:retraction&rows=1&select=DOI,update-to`
