# Poslije pilota: odluke, pravila i preostale stavke

Doslovno preneseni retci s odlukama, pravilima i otvorenim pitanjima te retci s ID-evima kojih nije bilo u planu. Područje: [poslije-pilota.md](poslije-pilota.md). Ostali tekst dokumenta nije ovdje; ostaje u izvoru. Stanje u kodu nije provjereno.

## [AUTONOMIJA.md](../AUTONOMIJA.md)

- Izvan nacrta pričekaj uspješan puni CI, uključujući ci-ok gdje je propisan. Otkazano, preskočeno, nepostojeće ili još aktivno obvezno izvršenje nije uspjeh. Potvrdi da su provjere za posljednji puni SHA glave.

| Slučaj | Ishod |
|---|---|
| Bilo koja razina, proba nije potvrdila cjelovitost evidencije | Popraviti evidenciju i ponoviti provjeru prije nastavka ovisnih poslova. |

## [DUCTURA-COPILOT.md](../DUCTURA-COPILOT.md)

- **Status:** PLAN (28. 12. 2026.) · **Izvorni zadatak:** [Institution_front_web_chrome#3688](https://github.com/ductura/Institution_front_web_chrome/issues/3688)
- **Ponovljivost:** isti ulazni dokument + ista konfiguracija + ista verzija paketa pravila uvijek daju identičan JSON izlaz.
- **Objašnjivost:** svaka preporuka obvezno nosi strukturirani razlog (`whyHr`) — koje je pravilo aktivirano, na kojem dijelu rada i zašto.
- **Usmjerava, ne piše:** pomoćnik nikad ne generira gotov tekst umjesto studenta i ne izmišlja izvore.

| Postojeći modul | Putanja | Kako ga Copilot koristi |
| --- | --- | --- |
| Dijeljenje rečenica i učenje iz odluka | [RAZUMIJEVANJE-RADA-ML.md](../RAZUMIJEVANJE-RADA-ML.md) | budući spoj s `RAZ-2` stemmerom i obrascem `RAZ-9` (brojači bez teksta rada) |

| "section_required"          // nedostaje obvezno ili očekivano poglavlje
| "cross_section_link"        // veza između poglavlja (npr. hipoteza -> zaključak)

- readonly whyHr: string;              // obvezno objašnjenje okidača
- **Zadaci po paketima (svako pravilo mora imati `whyHr` i testni par *pozitivan / negativan primjer*):**
- obvezan gumb/otvaranje **„Zašto ovo vidim?”** (prikazuje `whyHr`, `ruleId` i verziju paketa);

## [MASTER-5-DOPUNE.md](../MASTER-5-DOPUNE.md)

| Alat | Red / profil | Ulaz → izlaz | Obvezna provjera |
|---|---|---|---|
| `red-duplikati.py` | A / B | JSON zadataka → Popis parova | Sličan naslov vraća kandidata, nikad samostalno zatvaranje |
| `pr-diff-sazetak.mjs` | A / B | Broj PR-a → Kratak sažetak | Promjena kritične putanje uvijek traži puni pregled |
| `citatnice.py` | B / B | Rad → Nedostaje, necitirano, kriv oblik | Isti autor i godina ne smiju spojiti različite radove |
| `tokeni-izvjestaj.py` | A / B | Zapisi sesija → Tablica troška | Nepoznato korištenje nikad se ne broji kao nula |

| Ideja | Veza / profil | Najmanji zasebni dokaz |
|---|---|---|
| 5 · Zastoj | 3-R05, 5-M39 / K | Mentor vidi objašnjiv razlog za razgovor. Prekid veze ili rupa u evidenciji ne postaju zaključak o studentu. |
| 10 · Provjera predaje | M5-10, SP11 / K | Izmjena jednog znaka proizvodi novu verziju. Ranija potvrda ostaje vezana samo uz izvornu predaju. |

## [PRIJEDLOZI-2611.md](../PRIJEDLOZI-2611.md)

| ID | Tko | Stanje | Napomena |
|---|---|---|---|
| PRIHVAT-A01-A10 | graditelj, lokalno | radi | Tablica PROLAZ/PAD/NEPROVEDENO je na #2052. Svaki PAD postaje zadatak za oblak. |
| PILOT-KORISNICI | oblak, samo dokumenti | pokreće se | Priručnici za studenta, nastavnika i admina ustanove, česta pitanja, kanal za pomoć i scenarij probe 22. 2. 2027. s demo-* računima. |

## [VELIKE-IDEJE.md](../VELIKE-IDEJE.md)

- 12. 2026. · Daniel Rišavi · brainstorming u chatu
- Granice za sve ideje: mentor dobiva uvid, a ne nadzor (Ustav proizvoda); dokazi o studentu ostaju njegovi i on bira kome ih pokazuje; sve zbirno samo anonimno i uz DPIA; nema ranog upozorenja "tko će probiti rok".

## [arhiva/README.md](../arhiva/README.md)

- [Vrati se na važeći plan](../PLAN.md). Ove snimke služe samo za provjeru povijesti. Nikad ne preuzimaj naloge ili prioritete iz arhive.
- [DUCTURA-MASTER-PLAN-5.0.md](https://github.com/ductura/.github/blob/b608941523d8c00c1a91e83003b2b30cdb201a8a/docs/plan/DUCTURA-MASTER-PLAN-5.0.md)
- [MASTER-PLAN-2.0.md](https://github.com/ductura/.github/blob/b608941523d8c00c1a91e83003b2b30cdb201a8a/docs/plan/MASTER-PLAN-2.0.md)

## [copilot-faze/ARHITEKTURA-SVIJET.md](../copilot-faze/ARHITEKTURA-SVIJET.md)

- Datum: 2026-12-28. Odluka smjera: motor se gradi jednom za cijeli svijet, Hrvatska je prvi paket zemlje, ne posebna aplikacija.
- Nasljeđivanje uvijek ide general, područje, polje, ustanova, kolegij. Novo tržište znači novi paket zemlje i paketi ustanova, ne novi motor.
- Novi jezik ne smije tražiti promjenu jezgre, ako traži, to je greška arhitekture i bilježi se kao takva.

## [copilot-faze/NOVE-IDEJE.md](../copilot-faze/NOVE-IDEJE.md)

- Što: Student učita ili fakultet objavi upute zadatka, Copilot ih pretvara u provjerljivu listu: opseg, poglavlja, citiranje, rok, prilozi.
- Rizik: Pitanja mogu zvučati općenito, svako mora nositi sidro na konkretno poglavlje.
- Rizik: Različiti stilovi citiranja, pravilo mora znati stil iz paketa fakulteta.
- Što: Isti broj u tekstu, tablici i sažetku mora biti jednak, postoci se zbrajaju, uzorak u metodi jednak uzorku u rezultatima.
- Što: Od roka predaje Copilot slaže datume za okvir, metodu, rezultate, doradu i provjeru, po vrsti rada i opsegu.
- Rizik: Plan ne smije postati nadzor, samo studentov podsjetnik koji može mijenjati.
- Rizik: Ne smije zvučati kao provjera istinitosti deklaracije.
- Rizik: Ogledni rad mora dati fakultet, bez njega funkcija miruje.
- Rizik: Obrasci se razlikuju po časopisu i fakultetu, paket mora nositi stil.
- Rizik: Popis simbola editor mora znati prepoznati, inače samo podsjetnik.
- Rizik: Pravni sadržaj ne smije se ocjenjivati, samo forma i potpunost.
- Rizik: Ne smije postati nadzor pojedinca, status vodi grupa.
- Rizik: Lista ne smije blokirati predaju bez odluke fakulteta.
- Rizik: Zastarjela pravila, rok valjanosti i jasna oznaka verzije.

## [copilot-faze/RUPE-AUDIT.md](../copilot-faze/RUPE-AUDIT.md)

- Datum: 2026-12-28
- Planovi su jaki u ugovoru, jezgri, paketima, sučelju i poslužitelju. Rupe su uglavnom izvan koda: vrste radova izvan četiri, jezici, tko piše i održava pravila, pravna odgovornost, test s pravim studentima, cijena i razlog da fakultet plati, te što se događa kad student sve ignorira. Pokrivenost fakulteta je riješena krovno, ali dubinska polja izvan 6 pilot-polja nemaju vlasnika, rok ni budžet.
- Gdje fali: Faza 3 odjeljak 9 ima valove po broju fakulteta, ali bez popisa svih polja, bez vlasnika, roka i budžeta po valu. Medicina, građevina, elektrotehnika, poljoprivreda, veterina, farmacija, pedagogija, sociologija, filologija i ostala polja nemaju ni skeleton pravila izvan krovnog paketa.
- Gdje fali: Faza 5 spominje DPIA za server, lokalni IndexedDB i sinkronizacija odabira nemaju pravnu osnovu ni rok brisanja.

## [copilot-faze/USPOREDBA-INTERNET.md](../copilot-faze/USPOREDBA-INTERNET.md)

- Datum provjere: 28. 12. 2026.
- Deterministicki ili AI: jezgra i vecina pravila deterministicki. Pojedina pravila mogu zvati vanjske servise, to se kod nas mora zabraniti validatorom.
- Cijena ili licenca: web resurs i PDF izdanje, u izvoru pise autorsko pravo Sveucilista u Manchesteru 2023. Sadrzaj se ne smije kopirati u pakete bez dopustenja.
- Sto preuzeti: taksonomiju funkcija poglavlja, podnaslove kao kontrolnu listu sto poglavlje mora postici, oprez u tvrdnjama kao zasebnu vrstu smjernice, primjere formulacija napisane izvorno na hrvatskom.
- Sto ne preuzeti: biomedicinske stavke u drustvene i tehnicke pakete, duge liste odjednom studentu, zahtjev da svaka stavka mora postojati bez obzira na vrstu rada.
- Cijena ili licenca: besplatno 200 gramatickih ispravaka mjesecno. Prime 12 USD mjesecno uz godisnje placanje ili 25 USD mjesecno. Pro 29 USD mjesecno uz godisnje placanje ili 59 USD mjesecno. Izvor navodi provjeru 5. 11. 2026.
- Sto preuzeti: provjeru referenci kao zasebnu karticu, dosljednost pojmova i jedinica kroz dokument, provjeru prije predaje kao zavrsni prolaz, rad tamo gdje student vec pise kao opomenu da editor mora biti dobar.
- Cijena ili licenca: besplatno s dnevnom kvotom. Premium 21 USD mjesecno, 51 USD tromjesecno, 150 USD godisnje. Cijene u izvoru provjerene 25. 12. 2026.
- Cijena ili licenca: besplatno s 100 AI upita mjesecno. Pro 144 USD godisnje po clanu, 30 USD mjesecno, 60 USD tromjesecno. Enterprise po ponudi. Izvor navodi provjeru 5. 11. 2026.

## [copilot-faze/VRSTE-RADOVA-HR.md](../copilot-faze/VRSTE-RADOVA-HR.md)

- Datum: 2026-12-28. Svrha: pokriti sve vrste radova, ne samo seminarski, završni, diplomski i doktorski, i predložiti WorkTypeId taksonomiju u 2 razine za ugovor Faze 1.
- Napomena o opsezima: duljine su tipični rasponi iz uputa fakulteta i časopisa navedenih u izvorima. Svaki fakultet, kolegij i časopis propisuje vlastiti opseg, pa Copilot opseg nikad ne nameće kao opće pravilo, nego ga čita iz zadatka, silabusa ili paketa ustanove kad postoji.
- Struktura: naslov, uvod s tezom, razrada s argumentima i protuargumentom, zaključak. Literatura često nije obvezna ili je kratka.
- Copilot provjerava: jesu li sve obvezne sastavnice tu, je li zahtjev određen i izvršiv, prati li svaka činjenica dokaz, je li propis citiran s člankom i izvorom objave, jesu li datumi i rokovi dosljedni.
- Razlika: nije akademska rasprava nego procesni akt, forma i rok odlučuju, ne stil.
- Copilot provjerava: ciljevi iz uvoda provjereni na kraju, uloge i doprinosi navedeni, rok i opseg dosljedni.
- Duljina: jedan list, najčešće A0, nekoliko stotina riječi ukupno.
- Vrsta rada dolazi iz zadatka ili odabira studenta, Copilot je ne pogađa iz teksta za obvezna pravila, smije je predložiti.

## [ideje/README.md](../ideje/README.md)

- [Prijedlozi iz pregleda 24. 11. 2026.](../PRIJEDLOZI-2411.md)
- [Prijedlozi 26. 11. 2026.: nove sesije i teme prije probe](../PRIJEDLOZI-2611.md)

## [istrazivanja/README.md](../istrazivanja/README.md)

- [AAI@EduHr i ISVU integracije za Ducturu - detaljno istraživanje](../istrazivanja/AAI-ISVU-ISTRAZIVANJE-2026-12-24.md)
- [Editor, detaljno istraživanje, 24.12.2026.](../EDITOR-ISTRAZIVANJE-2026-12-24.md)
- [Zadaci iz istraživanja javnih repoa, 25. 11. 2026.](../ISTRAZIVANJE-2511.md)
- [Ocjenjivanje i rubrika za Ducturu, istraživanje](../OCJENJIVANJE-RUBRIKA-ISTRAZIVANJE-2026-12-24.md)
- [Prezentacija i prodaja Ducture fakultetima, istraživanje](../PREZENTACIJA-PRODAJA-ISTRAZIVANJE-2026-12-24.md)
- [Revizija editora za studentske radove, 29.12.2026.](../REVIZIJA-EDITORI-WORD-LIBREOFFICE-LATEX-2026-12-29.md)
- [Sigurnost i GDPR za Ducturu: istraživanje i plan, 24.12.2026.](../SIGURNOST-GDPR-ISTRAZIVANJE-2026-12-24.md)
- [Tehničko pisanje za Ducturu, detaljno istraživanje, 24.12.2026.](../TEHNICKO-PISANJE-ISTRAZIVANJE-2026-12-24.md)
- [Editor: što još nedostaje studentima pojedinih područja (istraživanje, 19. 12. 2026.)](../editor-funkcije-istrazivanje.md)

## [odluke/README.md](../odluke/README.md)

- Za otvorene odluke vidi §8 plana. Uvijek provjeri kasnije izmjene.
- [Pravila dizajna Ducture](../DIZAJN-PRAVILA.md)
- [Planski izvori i odluke](../MASTER-5-IZVORI.md)
- [Nove funkcije, drugi krug: popis za odluku (ODLUČENO)](../NOVE-FUNKCIJE-2.md)
- [Danielovi odgovori na PITANJA-ZA-DANIELA (19. 11. 2026.), doslovno, 43/43](../ODGOVORI-DANIEL-2026-11-19.md)

Daljnje preneseni redci: [poslije-pilota-odluke-2.md](poslije-pilota-odluke-2.md).
