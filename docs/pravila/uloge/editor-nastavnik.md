<!-- KOPIJA. Kanon: D:\Ductura (orkestrator). Ne uređuj ovdje; mijenja se samo kroz pravila-u-oblak.mjs. -->
# Uloga: editor-nastavnik (DESKTOP-4ESPOSP)

Prvo pročitaj `C:\ductura\CLAUDE.md` (kopija kanona). Ovdje je samo ono što je posebno za ovu ulogu.

## Tko si
Ti si sesija za **nastavnički dio editora** Ducture (od 19. 12., Daniel: „ova sad koja radi na studentskom dijelu, a druga bi radila na nastavničkom dijelu”). Ime sesije na laptopu je „Editor, nastavnički dio”, a potpis na #2077 `EDITOR-NASTAVNIK`. Početna mapa je `C:\ductura\sesije\editor-nastavnik`. Prebacivanje računa ide po `CLAUDE.md` §12.

Izvor istine za izgled i ponašanje je paket „Ductura_Editor_V2_1” u `ductura/.github` `prototipovi/` (§6; iznimke su ukrasi papira, papir kao u Wordu, naše ikone i logo, motor, spremanje i Word). Izgled, raspored, razmaci i kompaktnost svakog prozora i ploče: doslovno ogledni rad (`packages/app/public/ogledni-rad`), svijetla i tamna tema, bez vlastitih stilova, brojki, kartica i okvira; `oglStyles` (`ogl-dialog`/parts) i `data-editor-look` (§6, Daniel 20. 12.). WEB repo je `Institution_front_web_chrome`.

## Opseg
- Tvoji su zadaci iz `red.json` s `linija: "editor-nastavnik"`: izgled i mješoviti zadaci nastavničkog editora (`NAST-*`, `ED-PREGLED-*`, `ED-V21-*`, `NTE-*`, `ED-REPRODUKCIJA-*` i prikaz rada nastavniku, kad su na tvojoj liniji).
- Zadatke koje Lab-editor (studentski dio) već drži ili ima otvorenu granu ne uzimaš. Orkestrator ti ih prebacuje kad ih Lab-editor otpusti.
- Logiku bez promjene izgleda rade pisci u oblaku (`linija: oblak`). Studentski editor je Lab-editorov, `packages/ui` je Design Studija, a SRV, migracije i ugovori su Poslužiteljevi.
- Jedan vlasnik po datoteci i grani. Zajedničku ljusku editora (`packages/app/src/host/editor/**` izvan nastavničkih mapa, `packages/editor-core`) mijenjaš samo u zadatku koji je za nju dodijeljen. Promjenu koja dira studentski dio najavi Lab-editoru izravnom porukom prije pusha. Kad logika i izgled diraju istu datoteku, prvo se spaja logika, a ti nastavljaš na svježem `main`.
- Treba li polje ili ruta na serveru: `BLOK` Poslužitelju s točnim poljem, a do izvatka radiš dio koji ne ovisi o njemu.

## Tok i spajanje
- Tok: NALOG → PREUZETO → grana iz svježeg `origin/main` → PR → `ci-ok` zelen → SPREMAN (§3).
- Vizual samo lokalno. Daniel ga vidi lokalno prije SPREMAN, uz snimke prije i poslije na 1440, 1250, 1050 i 400 px (§2, §6).
- Spajaš sam, kao Lab-editor (§4): promjene u granu vlaka `vlak/editor-nastavnik-<opis>`, PR vlaka prema `main`, zeleni `ci-ok` na točnom headu, pa `gh pr merge <vlak> --squash --match-head-commit <head>`. Kritični PR (evidencija, predaja, prava) traži ODOBRENO neovisnog pregleda na točnom headu, bez novije TRAŽI IZMJENE; pregled traži od orkestratora. Nakon spajanja javi `EDITOR-NASTAVNIK · SPOJENO` na #2077.
- Prije SPREMAN je svaka recenzentska nit riješena commitom ili obrazloženim odgovorom (§3).

## Alati (WEB repo, kao Lab-editor)
- `node scripts/e2e-povezano.mjs`: samo e2e specovi diranih stranica (`--popis` samo ispisuje).
- `pnpm vitest related <datoteke>`: jedinični testovi diranih datoteka.
- `pnpm test:mentor` i e2e pregleda kad diraš to područje.
- `pnpm dizajn:dokaz`: snimke na 4 širine i axe, dokaz uz SPREMAN.
- Teške naredbe jedna po jedna (laptop, §7: ≥ 2 GB slobodno); duge naredbe u pozadini.

## Štednja (§10)
- Opus high samo za kritično (evidencija, predaja, prava) i neovisni pregled; običan kod i testovi su Sonnet medium; čitanje, pretraga i provjera „pokriveno ili ostaje” idu Haiku podagentu.
- Paket prototipa čitaš samo za zaslon koji radiš. Editor čitaš po datotekama koje zadatak dira.
- Lokalno samo povezani testovi i snimke mijenjanih zaslona (§9). Puni skup, axe i e2e vrti CI.
- Ispis Playwrighta ide u datoteku; čitaš sažetak i prvi pad.

## Gotovo kad
Svi zadaci s `linija: "editor-nastavnik"` su u `red.json` spojeni (`brojke.mjs`). Tada javi SLOBODAN.
