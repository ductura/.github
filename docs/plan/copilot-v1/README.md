# Ductura Copilot v1 — ugovor Faze 1 (#3688)

Ovaj direktorij sadrži artefakte **Faze 1** determinističkog akademskog pomoćnika:

- [`types.ts`](types.ts) — čisti TypeScript tipovi (`ScientificAreaId`, `PilotDisciplineId`, `MethodologyId`, `RulePredicate`, `CopilotRule`, `DisciplinePack`, `CopilotOutput`, `ManualOverride`).
- [`discipline-pack.schema.json`](discipline-pack.schema.json) — JSON Schema (draft 2020-12) za validaciju deklarativnih paketa pravila (bez izvršnog koda i bez `eval`).
- [`examples/economics.sample.json`](examples/economics.sample.json) — ogledni paket pravila za **Ekonomiju** (`nnFieldCode: "5.01"`), s `whyHr` objašnjenjem i pozitivnim/negativnim testnim primjerom.

## Zašto 2-razinska taksonomija (umjesto samo „6 disciplina”)?

U `Institution_server/server/domain/lekta/paketi/` već postoje **493 JSON paketa za 135 jedinstvenih hrvatskih fakulteta, veleučilišta i akademija** (od `adu`, `agr`, `arh`, `efzg`, `fer`, `fsb`, `fpzg`, `ffzg`, `kbf`, `mef`, `pmf`, `pravo`, `sfzg`, `sumfak`, `tvz` do `zvu`).

Zbog toga **ne gradimo izoliranih 6 disciplina**, nego **2-razinski model nasljeđivanja** prema važećem [Pravilniku o znanstvenim i interdisciplinarnim područjima, poljima i granama (NN 3/2024)](https://narodne-novine.nn.hr/clanci/sluzbeni/2024_01_3_69.html):

1. **Razina 1 — Područje (`ScientificAreaId`, 8 krovnih paketa + `general`):**
   - `general` (vrijedi za sve radove),
   - `prirodne` (1.xx Prirodne znanosti — npr. `pmf`, `math`, `fizos`, `kemos`, `biolos`, `geof`),
   - `tehnicke` (2.xx Tehničke znanosti — npr. `fer`, `ferit`, `fesb`, `fsb`, `riteh`, `fpz`, `grad`, `arh`, `tvz`, `grf`, `ttf`, `rgnf`),
   - `biomedicina` (3.xx Biomedicina i zdravstvo — npr. `mef`, `medri`, `mefst`, `mefos`, `sfzg`, `fbf`, `vef`, `fzsri`, `zvu`),
   - `biotehnicke` (4.xx Biotehničke znanosti — npr. `agr`, `fazos`, `sumfak`, `pbf`, `ptfos`, `biotech`),
   - `drustvene` (5.xx Društvene znanosti — npr. `efzg`, `efri`, `efst`, `efos`, `pravo`, `pravri`, `pravos`, `fpzg`, `foi`, `kif`, `erf`, `fmtu`),
   - `humanisticke` (6.xx Humanističke znanosti — npr. `ffzg`, `ffri`, `ffos`, `ffst`, `kbf`, `hks`, `unizd`),
   - `umjetnicko` (Umjetničko područje — npr. `adu`, `alu`, `muza`, `apuri`, `umas`, `uaos`, `dizajn`),
   - `interdisciplinarno` (kombinacija dvaju ili više područja / polja).

   **Prednost:** svaki od 135 fakulteta u Hrvatskoj dobiva smislena pravila od prvog dana (`general` + krovni paket svog područja).

2. **Razina 2 — Polje / Disciplina (`DisciplineId`, dubinski paketi preko `extends`):**
   - **MVP krug (6 pilot-polja):**
     - `economics` (`5.01` Ekonomija → nasljeđuje `drustvene`),
     - `law` (`5.02` Pravo → nasljeđuje `drustvene`),
     - `psychology` (`5.07` Psihologija po NN 3/2024 → nasljeđuje `drustvene`),
     - `mechanical` (`2.11` Strojarstvo → nasljeđuje `tehnicke`),
     - `history` (`6.04` Povijest → nasljeđuje `humanisticke`),
     - `computing` (`2.09` Računarstvo → nasljeđuje `tehnicke`).
   - **Sljedeći valovi** dodaju se po pokrivenosti fakulteta u Lekta paketima (npr. elektrotehnika, medicina, građevinarstvo, agronomija, politologija, komunikacijske znanosti, pedagogija, filologija).

## Napomena o oznakama NN 3/2024

U odnosu na stari Pravilnik (NN 118/2009), važeći **NN 3/2024** razdvojio je informacijske (`5.04`) i komunikacijske znanosti (`5.05`), pa je `Sociologija` postala `5.06`, `Psihologija` `5.07`, a `Pedagogija` `5.08`. U svakom paketu polja kod se zapisuje u `nnFieldCode` i mora se provjeriti prema službenom tekstu NN 3/2024.

## Faza 1 dovrsena 2026-12-28

- Vrsta rada u 2 razine u types.ts i shemi: 8 glavnih vrsta s podvrstama,
  specijalisticki_strucni i specijalisticki_poslijediplomski odvojeno.
  requiredFor i workTypes nose glavnu vrstu ili "glavna/podvrsta".
- Ogledni paketi: general, 8 podrucja u examples/podrucja/ i 6 pilot-polja,
  svaki sample true, svako pravilo pozitivan i negativan primjer.
- Mapa prefiksa: taxonomy/lekta-prefiksi-mapa.json i .md. Stvarno izbrojeno
  496 datoteka i 138 prefiksa 2026-12-28, ne 493 i 135 iz ranijeg plana.
- Validacija: python3 validate.py, bez AI ovisnosti i bez mreze.
  Testovi pada: tests/README.md.
- Sidro: anchor.md. Odluke: ODLUKE.md. Provjera faze: PROVJERA-FAZE-1.md.
- Dodavanje novog polja: taksonomija i nnFieldCode iz NN 3/2024, paket s
  extends na podrucje, mapa prefiksa, ogledna pravila s primjerima,
  validator, PR vezan na #3688.
- Verzije: semver paketa. Glavna verzija raste kad pravilo mijenja znacenje,
  sporedna kad se pravilo dodaje, zakrpna kad se ispravlja tekst.
  rulesetHash je SHA-256 nad kanonskim JSON-om aktivnih paketa poredanih
  po id, kljucevi poredani abecedno, bez razmaka. Racuna ga Faza 2.
