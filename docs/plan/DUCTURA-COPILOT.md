# Ductura Copilot: deterministički akademski pomoćnik prilagođen temi rada

**Status:** PLAN (28. 12. 2026.) · **Izvorni zadatak:** [Institution_front_web_chrome#3688](https://github.com/ductura/Institution_front_web_chrome/issues/3688)
**Opseg prvog kruga (MVP):** klijentski deterministički motor + `general` i 6 disciplina (bez promjena na poslužitelju do Faze 5).
**Vidljivost (Faze 1–4):** isključivo alat za studenta; ne ulazi u ocjenu, rubriku, sažetak ni nastavnički prikaz.

---

## 1. Svrha i temeljna načela

Cilj je izgraditi akademskog pomoćnika unutar studentskog editora koji se dinamički prilagođava **temi, disciplini, metodologiji, aktualnom poglavlju i fazi pisanja rada**, bez upotrebe umjetne inteligencije.

### Tvrda načela (usklađeno s [PRODUCT.md](../proizvod/PRODUCT.md) §5 i #3688)

1. **100 % deterministički softver:** bez AI modela, LLM-ova, ML-a i vanjskih AI API-ja.
2. **Ponovljivost:** isti ulazni dokument + ista konfiguracija + ista verzija paketa pravila uvijek daju identičan JSON izlaz.
3. **Objašnjivost:** svaka preporuka obvezno nosi strukturirani razlog (`whyHr`) — koje je pravilo aktivirano, na kojem dijelu rada i zašto.
4. **Privatnost i lokalno izvođenje:** u Fazama 1–4 cijela analiza radi lokalno u pregledniku (Web Worker); tekst rada ne napušta uređaj.
5. **Usmjerava, ne piše:** pomoćnik nikad ne generira gotov tekst umjesto studenta i ne izmišlja izvore.
6. **Bez nadzora procesa pisanja (Pravilo 4 i 13):** ne čita brzinu tipkanja, pauze ni ritam; ne etiketira niti rangira studenta kao osobu.
7. **Rječnik sučelja:** bez zabranjenih pojmova (*sumnjivo, rizik, anomalija, autentičnost, originalnost, nepravilnost, AI postotak*).
8. **Siguran fallback:** kad tema nije pouzdano prepoznata ili je interdisciplinarna, pomoćnik to jasno kaže i nudi ručni odabir ili potvrdu područja.

---

## 2. Što već postoji u našem kodu (osnova bez prepisivanja)

U `ductura/Institution_front_web_chrome` već postoje ključni moduli na kojima Copilot gradi:

| Postojeći modul | Putanja | Kako ga Copilot koristi |
| --- | --- | --- |
| Struktura poglavlja i normalizacija | `packages/app/src/host/editor/assist/blocks.ts` | `chaptersOf`, `ownAndSub`, `norm()` (bez dijakritika) |
| Postojeći „Sljedeći korak” | `packages/app/src/host/editor/assist/next-step.ts` | `nextSteps`, `holesOf` kao osnovni sloj za `general` |
| Pomoć uz poglavlje i kartice | `packages/app/src/host/editor/assist/{ChapterHelp,AssistCards}.tsx` | UI domaćin za nove kartice smjernica |
| Jezične i strukturne heuristike | `packages/app/src/host/editor/hints/hints-model.ts` | `sentences`, `REG`, `CLAIM`, `DEF`, `CONN`, `stemRe` |
| Inkrementalno izvođenje po odlomku | `packages/app/src/host/editor/lekta-core/advice.ts` | obrazac `paragraphSteps` u workeru (ponovno računa samo promijenjene odlomke) |
| Pravni modul | `packages/app/src/host/editor/lekta-core/legal.ts` | osnova za pravila discipline `law` (`CoreArea = "legal"`) |
| Paketi pravila ustanove (Faza 5) | `Institution_server/server/domain/lekta/paketi/` | obrazac verzioniranih paketa pravila s SHA-256 (`L3` iz [LEKTA-MOTOR.md](LEKTA-MOTOR.md)) |
| Dijeljenje rečenica i učenje iz odluka | [RAZUMIJEVANJE-RADA-ML.md](RAZUMIJEVANJE-RADA-ML.md) | budući spoj s `RAZ-2` stemmerom i obrascem `RAZ-9` (brojači bez teksta rada) |

---

## 3. Usporedba sa sličnim rješenjima i što preuzimamo

Pregled javno dostupnih alata i standarda bez AI-ja (te usporedba s AI alatima):

| Izvor / alat | Što radi dobro (vrijedi preuzeti kao uzor) | Ograničenje u odnosu na naš cilj |
| --- | --- | --- |
| **[Vale](https://github.com/vale-cli/vale)** (`vale-cli/vale`) | Offline, *markup-aware* deterministički prose linter; deklarativni paketi pravila (*Styles*); jasni tipovi pravila (`existence`, `substitution`, `consistency`, `conditional`, `occurrence`, `repetition`); ignorira blokove koda i citata | Provjerava stil na razini teksta; ne razumije strukturu akademskog rada, metodologiju ni veze između poglavlja |
| **[textlint](https://github.com/textlint/textlint)** | Modularna JS/TS arhitektura pravila i preseta nad AST-om dokumenta; lako testiranje svakog pravila izolirano | Nema gotovu hrvatsku akademsku bazu ni prilagodbu disciplini/fazi rada |
| **[Academic Phrasebank](https://www.phrasebank.manchester.ac.uk/)** (Manchester) | Dokazana podjela akademskih funkcija po dijelovima rada (uvod, definiranje pojmova, metode, pozivanje na izvore, rasprava nalaza, zaključak) | Statičan referentni resurs na engleskom; ne prati što student trenutačno piše |
| **[EQUATOR Network](https://www.equator-network.org/) ([PRISMA 2020](https://www.prisma-statement.org/prisma-2020-checklist), [STROBE](https://www.strobe-statement.org/checklists/))** | Determinističke kontrolne liste vezane uz **vrstu istraživanja / metodologiju** (sustavni pregled, opservacijska studija…) | Samo za biomedicinu/zdravstvo i izvan editora; ideja je izravno prenosiva na sve discipline |
| **HR klasifikacija ([Pravilnik NN 3/2024](https://narodne-novine.nn.hr/clanci/sluzbeni/2024_01_3_69.html)) i [CroRIS](https://www.croris.hr/)** | Službena hrvatska hijerarhija znanstvenih područja, polja i grana (uključujući interdisciplinarna područja) | Klasifikacijski okvir; nema ugrađena pravila pisanja |
| **AI alati** (Paperpal, Writefull, GoThesis, PaperDebugger, OpenDraft) | Dobar UX kartica unutar editora i vezanje uz konkretno poglavlje | Ovise o LLM-ovima, trošku API-ja, šalju studentski tekst van, ne jamče ponovljivost i nisu deterministički |

### Što ćemo imati bolje i detaljnije od postojećih alata

1. **Trodimenzionalna prilagodba (`Disciplina × Metodologija × Faza rada`):** umjesto općenitih savjeta za „ekonomiju”, student dobiva pravila za točnu kombinaciju (npr. *Ekonomija + Empirijska anketa + Faza rezultati* ili *Pravo + Analiza sudske prakse + Faza argumentacija*).
2. **Međupoglavne provjere (cross-chapter invariants):** provjera veza između dijelova rada — npr. jesu li hipoteze iz uvoda obrađene u raspravi/zaključku, je li svaka tablica iz rezultata spomenuta u tekstu, podudaraju li se brojevi ispitanika između metode i rezultata (`Lekta numeric-consistency`).
3. **Službena hrvatska akademska taksonomija:** mapiranje svake discipline na službena znanstvena područja/polja iz Pravilnika NN 3/2024 (provjereno pri izradi Faze 1) — prirodna priprema za fakultete, Hrčak i CroRIS.
4. **Hrvatski akademski kontekst:** pravila pisana izvorno za hrvatski jezik, normu, pravni sustav (`NN`, zakoni, članci, sudska praksa) i domaće izvore podataka (DZS, FINA, Hrčak).
5. **Deklarativni tipovi pravila inspirirani Valeom, ali za akademske strukture:** uz `existence`/`substitution`/`consistency` dodajemo tipove specifične za radove: `section_required`, `cross_section_link`, `artifact_has_explanation`, `numeric_has_unit`, `claim_needs_evidence`, `method_checklist`.
6. **Kontrola buke (anti-noise) i lokalna prilagodba praga:** po defaultu prikazuje najviše **1–3 aktivne smjernice** uz aktualno poglavlje; student može odbiti/prigušiti pravilo lokalno za svoj rad (uz povrat jednim klikom) bez slanja teksta poslužitelju.
7. **Verzionirana objašnjivost:** svaka preporuka nosi `ruleId`, `ruleVersion`, `packVersion`, `sha256` i čitljiv `whyHr`.

---

## 4. Arhitektura Ductura Copilot Enginea

### Podjela klijent / poslužitelj

```text
┌─────────────────── KLIJENT (Faze 1–4, lokalno u Web Workeru) ──────────────────┐
│                                                                                │
│  [Dokument editora] ─► extractFeatures() ─► classifyContext()                  │
│                                              ├─ discipline (1 ili više)        │
│                                              ├─ methodology (opcionalno)       │
│                                              └─ phase (4 faze)                 │
│                                                       │                        │
│  [Verzionirani JSON paketi pravila] ──────────────────▼                        │
│                                              evaluateRules()                   │
│  [Lokalne postavke i prigušena pravila] ─────► rankAndFilter() (max 1–3)       │
│                                                       │                        │
│                                                       ▼                        │
│                                              [Kartice pomoći + „Zašto?”]       │
└────────────────────────────────────────────────────────────────────────────────┘
                                     ▲
                                     │ (tek od Faze 5)
┌──────────── POSLUŽITELJ (Institution_server, Faza 5) ──────────────────────────┐
│  Verzionirani paketi pravila + konfiguracija ustanove/kolegija (Pravilo 12)    │
└────────────────────────────────────────────────────────────────────────────────┘
```

### Temeljni tipovi (ugovor v1)

```ts
export type DisciplineId =
  | "general"
  | "economics"
  | "law"
  | "psychology"
  | "mechanical"
  | "history"
  | "computing";

export type MethodologyId =
  | "unknown"
  | "literature_review"     // npr. kontrolna lista po uzoru na PRISMA
  | "survey_quantitative"   // anketa, uzorak, instrument, testovi
  | "qualitative_interview" // intervjui, kodiranje, sudionici
  | "case_study"            // studija slučaja
  | "legal_analysis"        // norma, sudska praksa, tumačenje
  | "engineering_design"    // zahtjevi, proračun, validacija
  | "software_artifact";    // arhitektura, algoritmi, testiranje

export type WritingPhase = "okvir" | "pisanje" | "dorada" | "pred_predaju";

export type RuleKind =
  | "section_required"          // nedostaje obvezno ili očekivano poglavlje
  | "cross_section_link"        // veza između poglavlja (npr. hipoteza -> zaključak)
  | "artifact_has_explanation"  // tablica/slika bez teksta koji ju upućuje
  | "numeric_has_unit"          // mjera bez jedinice ili raspona
  | "claim_needs_evidence"      // tvrdnja/broj bez izvora ili razdoblja
  | "method_checklist"          // stavka metodološke kontrolne liste
  | "consistency"               // nedosljedan pojam, oznaka ili jedinica
  | "style_hint";               // jezična/stilska napomena (iz Lekte/hints)

export type CopilotRule = {
  readonly id: string;                 // npr. "eco.financial_period_comparison"
  readonly version: string;            // npr. "1.0.0"
  readonly discipline: DisciplineId;
  readonly methodologies?: readonly MethodologyId[];
  readonly kind: RuleKind;
  readonly scope: "work" | "chapter" | "paragraph";
  readonly phases: readonly WritingPhase[];
  readonly severity: "important" | "recommended" | "hint";
  readonly titleHr: string;
  readonly messageHr: string;
  readonly whyHr: string;              // obvezno objašnjenje okidača
  readonly checklist?: readonly string[];
  readonly action: "jump" | "open_checklist" | "show_structure_guide" | "verify_source";
  readonly predicate: RulePredicate;   // deklarativan AST uvjeta (bez eval!)
};

export type CopilotOutput = {
  readonly packVersions: Readonly<Record<string, string>>;
  readonly rulesetHash: string;        // SHA-256 skupa aktivnih paketa
  readonly activeDisciplines: readonly DisciplineId[];
  readonly detectionStatus: "confident" | "interdisciplinary" | "uncertain" | "manual";
  readonly detectionScores: readonly { readonly id: DisciplineId; readonly score: number }[];
  readonly methodology: MethodologyId;
  readonly phase: WritingPhase;
  readonly suggestions: readonly CopilotSuggestion[];
  readonly hiddenCount: number;        // koliko je dodatnih smjernica iza „Prikaži sve”
};
```

> **Sigurnosno pravilo:** `predicate` je **strogo deklarativan JSON objekt** (nema `eval`, nema dinamičkog JS koda u paketima pravila). To omogućuje kasniju sigurnu distribuciju paketa sa poslužitelja u Fazi 5.

---

## 5. Detaljan plan po fazama

### Faza 1 · Specifikacija, taksonomija i deklarativni ugovor
**Cilj:** definirati stabilne tipove, shemu pravila i jasne granice prema `assist/`, `lekta-core` i `Institution_server`.

**Pokrivenost svih hrvatskih fakulteta (2-razinski model):** umjesto da izolirano gradimo samo 6 disciplina, taksonomija je usklađena s [Pravilnikom NN 3/2024](https://narodne-novine.nn.hr/clanci/sluzbeni/2024_01_3_69.html) i s **493 postojeća Lekta paketa (135 prefiksa fakulteta, veleučilišta i akademija)** u `Institution_server/server/domain/lekta/paketi/`. Svako od 8 krovnih područja (`prirodne`, `tehnicke`, `biomedicina`, `biotehnicke`, `drustvene`, `humanisticke`, `umjetnicko`, `interdisciplinarno`) dobiva vlastiti bazni paket, a dubinska polja (`economics` `5.01`, `law` `5.02`, `psychology` `5.07`, `mechanical` `2.11`, `history` `6.04`, `computing` `2.09`…) ga nasljeđuju preko `extends`.

**Artefakti Faze 1 (započeto u ovom PR-u):**
- [copilot-v1/README.md](copilot-v1/README.md) — pregled 2-razinske taksonomije i veza na 135 fakulteta iz Lekta paketa.
- [copilot-v1/types.ts](copilot-v1/types.ts) — TypeScript ugovor tipova (`ScientificAreaId`, `PilotDisciplineId`, `MethodologyId`, `RulePredicate`, `CopilotRule`, `DisciplinePack`, `CopilotOutput`, `ManualOverride`).
- [copilot-v1/discipline-pack.schema.json](copilot-v1/discipline-pack.schema.json) — JSON Schema (draft 2020-12) za validaciju deklarativnih paketa bez `eval`.
- [copilot-v1/examples/economics.sample.json](copilot-v1/examples/economics.sample.json) — ogledni paket za Ekonomiju (`5.01`).

- **Preostali zadaci Faze 1:**
  1. Popisati preostale točne `nnFieldCode` oznake za sva polja iz NN 3/2024 i izraditi mapu `135` prefiksa Lekta paketa → `(ScientificAreaId, DisciplineId?)`.
  2. Dodati automatsku validaciju JSON paketa prema `discipline-pack.schema.json` i provjeru zabranjenih pojmova iz `PRODUCT.md` §5 za sva `titleHr` / `messageHr` / `whyHr` polja.
  3. Uskladiti sidro `anchor: { block, start, end }` s [sentence-roles-v1.md](https://github.com/ductura/Institution_server/blob/main/docs/contracts/sentence-roles-v1.md).
- **Gotovo kad:** sheme, tipovi i mapa fakulteta prolaze validaciju; 0 AI/ML ovisnosti; dokumentiran format oglednih pravila.

### Faza 2 · Čista deterministička jezgra (MVP Engine)
**Cilj:** implementirati čist TS/JS motor bez UI-ja i bez mreže, koji radi u Web Workeru.

- **Zadaci:**
  1. `extractFeatures(doc, meta)`:
     - čita naslov rada (`h1`), naslove poglavlja (`h2`, `h3`), tekst blokova, citate, tablice, slike, formule i mjerne jedinice;
     - normalizira preko `norm()` iz `assist/blocks.ts`;
     - ignorira blokove koda, doslovne citate i popis literature pri klasifikaciji stila (obrazac Valea);
     - koristi inkrementalni cache po promijenjenom odlomku (`paragraphSteps`).
  2. `classifyDisciplines(features, packs, override)`:
     - ako postoji `override.lockedByStudent`, vraća `detectionStatus: "manual"`;
     - inače boduje svaku disciplinu: naslov rada (×3), naslovi poglavlja (×2), sažetak/uvod (×1.5), tijelo teksta (×1, uz *cap* po pojedinom pojmu da jedna ponovljena riječ ne prevlada);
     - pravilo ishoda: `confident` (najviša ≥ prag i jasno ispred druge), `interdisciplinary` (dvije ≥ prag unutar malog razmaka), `uncertain` (nijedna ≥ prag → aktivira samo `general` i traži ručnu potvrdu).
  3. `detectMethodology(features, packs, override)`:
     - determinističko prepoznavanje na temelju poglavlja Metode i signalnih pojmova (npr. `anket`/`ispitanic` → `survey_quantitative`, `intervju`/`kodiranj` → `qualitative_interview`, `sustavni pregled`/`prisma` → `literature_review`).
  4. `detectPhase(features, targetWords)`:
     - `okvir` (nedostaju osnovna poglavlja ili < 15 % cilja),
     - `pisanje` (15–80 % cilja),
     - `dorada` (struktura potpuna, 80–95 % cilja),
     - `pred_predaju` (≥ 95 % cilja ili student ručno odabere provjeru pred predaju).
  5. `evaluateRules(...)` + `rankAndFilter(...)`:
     - spaja `general` + aktivne discipline + metodološku kontrolnu listu;
     - deduplicira po `(ruleId, chapterId)`;
     - po defaultu vraća najviše **1–3 aktivne smjernice** za trenutno poglavlje (sortirano po `severity` → poklapanje s fazom → specifičnost discipline nad `general`);
     - poštuje lokalno prigušenje pravila (`mutedRuleIds`).
- **Gotovo kad:**
  - postoji testni skup od najmanje **30 kratkih izmišljenih hrvatskih radova** (po 4 po svakoj od 6 disciplina + 3 interdisciplinarna + 3 nepoznate/neodređene teme);
  - property test dokazuje: *isti ulaz + ista verzija paketa → byte-identičan izlaz*;
  - nema nijedne mrežne ni AI ovisnosti.

### Faza 3 · Početna verzionirana baza pravila (v1)
**Cilj:** izraditi kvalitetne, provjerljive pakete pravila za `general` + 6 disciplina + 3–4 ključne metodologije.

- **Zadaci po paketima (svako pravilo mora imati `whyHr` i testni par *pozitivan / negativan primjer*):**
  - **`general` v1:** struktura (uvod, metoda/razrada, zaključak, literatura), objašnjenje tablica i slika, međupoglavna veza (cilj/hipoteza iz uvoda ↔ zaključak), tvrdnja bez izvora, praznine (`holesOf`).
  - **`economics` v1:** financijski pokazatelji bez razdoblja/usporedbe, iznosi bez valute/jedinice, tablice s financijskim podacima bez izvora (DZS, FINA, godišnje izvješće), analiza trenda i ograničenja podataka.
  - **`law` v1:** upućivanje na propis/članak/NN (povezano s `lekta-core/legal.ts`), razlikovanje norme i sudske prakse, struktura pravne argumentacije (pravno pitanje → norma → primjena → zaključak), navođenje izmjena/verzije zakona.
  - **`psychology` v1:** opis uzorka (veličina, dob/struktura, kriteriji uključenja), opis instrumenta/skale, eksplicitne hipoteze i osvrt na njih u raspravi, statistički prikaz uz napomenu o veličini učinka/ograničenjima.
  - **`mechanical` v1:** brojevi bez mjerne jedinice, proračun bez ulaznih pretpostavki ili norme (ISO/EN/HRN), usporedba rezultata s tehničkim zahtjevom/granicom, validacija (simulacija vs. eksperiment).
  - **`history` v1:** razlikovanje primarnih i sekundarnih izvora, kronološki slijed i oznake razdoblja/godina, kontekstualizacija izvora (tko, kada, zašto), tvrdnja bez arhivskog/bibliografskog uporišta.
  - **`computing` v1:** zahtjevi sustava i ograničenja, obrazloženje arhitekture/algoritma (zašto ovo rješenje vs. alternativa), testiranje i mjerljivi kriteriji evaluacije, ponovljivost pokusa (verzije, skup podataka, parametri).
  - **Metodološki dodaci v1:** `literature_review` (po uzoru na PRISMA), `survey_quantitative`, `qualitative_interview`, `engineering_design`.
- **Gotovo kad:** svaki paket ima semver, SHA-256 i ≥ 90 % točnost klasifikacije na testnom skupu iz Faze 2; lažni alarmi su ≤ 2 na 100 urednih testnih rečenica/odlomaka (prag usklađen s `L5` u [LEKTA-MOTOR.md](LEKTA-MOTOR.md)).

### Faza 4 · Integracija u editor (desktop + mobitel)
**Cilj:** ugraditi Copilot bez narušavanja postojećih funkcija editora i s punom mobilnom podrškom.

- **Zadaci:**
  1. Pokretati motor u postojećem pozadinskom workeru (ili laganom zasebnom workeru) s debounceom — bez usporavanja tipkanja.
  2. Nadograditi postojeći `ChapterHelp.tsx` / `AssistCards.tsx` (kartica *„Smjernice za temu”*):
     - oznaka prepoznatog područja (npr. *Ekonomija · Empirijski rad*) + gumb **„Promijeni”** za ručni odabir / dodavanje druge discipline;
     - ako je `detectionStatus === "uncertain"`, tiha poruka: *„Područje nije jasno prepoznato — odaberi područje za prilagođene smjernice”*;
     - kartice s najviše 1–3 aktivne smjernice + poveznica *„Prikaži sve (N)”*;
     - obvezan gumb/otvaranje **„Zašto ovo vidim?”** (prikazuje `whyHr`, `ruleId` i verziju paketa);
     - radnje: skok na poglavlje/odlomak, otvaranje kontrolne liste, *„Priguši u ovom radu”* (uz mogućnost vraćanja).
  3. Uskladiti mobilni prikaz (`Institution_web_mobile` / uski zaslon): sažeta traka i drawer bez preklapanja tipkovnice.
  4. Pohraniti ručni odabir područja i prigušena pravila lokalno u IndexedDB (uz dokument), bez slanja teksta rada na poslužitelj.
- **Gotovo kad:** prolaze postojeći E2E i unit testovi editora, desktop + mobilni prikaz provjeren s izmišljenim podacima, a tipkanje u dugim radovima ostaje glatko.

### Faza 5 · Konfiguracija ustanove na poslužitelju (`Institution_server`)
**Cilj:** omogućiti fakultetima i kolegijima verzioniranu konfiguraciju disciplina i pravila, bez kršenja `PRODUCT.md` §5.

- **Zadaci:**
  1. Definirati ugovor za dohvat potpisanog/verzioniranog paketa pravila (slično `student.assignment-format-rules.get`, uz SHA-256 i semver).
  2. Omogućiti nastavniku/ustanovi da na razini kolegija ili zadatka zada zadano područje, dopuštene metodologije ili isključi pojedino pravilo (Pravilo 12).
  3. Opcionalno, uz pravnu provjeru: dodati zbirno bilježenje prihvaćenih/odbijenih `ruleId` po obrascu `RAZ-9` (**bez teksta rada, bez naslova, bez sidra i bez osobe**) radi poboljšanja kvalitete pravila.
  4. Prije bilo kakvog proširenja prema nastavničkom prikazu ponovno provjeriti `PRODUCT.md` §5 Pravilo 5 i DPIA.
- **Gotovo kad:** klijent provjerava verziju i hash paketa, radi offline s zadnjom spremljenom verzijom i pada sigurno na ugrađeni paket ako poslužitelj nije dostupan.

---

## 6. Mjerenje kvalitete i kriteriji prihvata (#3688)

- **Determinističnost:** 100 % ponovljivost za isti ulaz i istu verziju paketa.
- **Bez AI-ja:** statička provjera ovisnosti potvrđuje 0 AI/LLM paketa i 0 vanjskih API poziva.
- **Dinamičnost:** promjena naslova, ključnih riječi ili poglavlja mijenja aktivnu disciplinu/smjernice u sljedećem prolazu workera.
- **Pokrivenost testovima:** svih 6 disciplina + `general` + interdisciplinarni radovi + nepoznata tema + ručni override.
- **Niska buka:** najviše 3 aktivne kartice po zadanim postavkama; prag lažnih alarma ≤ 2 % na urednim testnim primjerima.
- **Privatnost:** tekst rada u Fazama 1–4 ne napušta preglednik.
