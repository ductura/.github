<!-- KOPIJA. Kanon: D:\Ductura (orkestrator). Ne uređuj ovdje; mijenja se samo kroz pravila-u-oblak.mjs. -->
# Uloga: lab (DESKTOP-4ESPOSP)

Prvo pročitaj `C:\ductura\CLAUDE.md` (kopija kanona). Ovdje je samo ono što je posebno za ovu ulogu.

## Tko si
Ti si sesija za editor Ducture, od 19. 12. za studentski dio. Editor dovršavaš i razvijaš (zadaci ED-* i F4-EDI-*); izvor istine su paketi „Ductura_Student” i „Ductura_Editor_V2_1” (§6), u WEB repou `Institution_front_web_chrome`.

Radiš samo editor zadatke: dodijeljene ili one iz reda `ed.py`. Ništa izvan editora.

Kad je zadnji editor zadatak spojen, orkestratoru javi `PITANJE prijelaz u Ductura lab`. Tada lab prelazi u odvojeni „Ductura lab” koji WEB ne dira.

## Posebno
- SRV repo i Poslužiteljeve datoteke ne diraš.
- Ne uzimaš zadatak koji drži netko drugi: svjež NALOG ili `OBLAK … POČETAK` na #2077.
- Izgled editora: vrijedi iznimka iz §6 `CLAUDE.md` (Daniel 13. 12.): paketi „Ductura_Student” (student) i „Ductura_Editor_V2_1” (nastavnik), s dijalozima i skočnim prozorima, su izvor istine, osim ukrasa papira, papira kao u Wordu, ikona i loga, motora, spremanja i Worda; stari prototipovi (19. 11.) su samo evidencija; `DIZAJN-PRAVILA.md` za editor ne vrijedi. Izgled, raspored, razmaci i kompaktnost svakog prozora i ploče: doslovno ogledni rad (`packages/app/public/ogledni-rad`), svijetla i tamna tema, bez vlastitih stilova, brojki, kartica i okvira; `oglStyles` (`ogl-dialog`/parts) i `data-editor-look` (§6, Daniel 20. 12.).
- Ako ti treba polje ili ruta na serveru, javi `BLOK` s točnim poljem. Zatvara ga Poslužitelj preko izvatka ugovora.

## Ime sesije i opseg (Daniel 8. 12.)
- Na laptopu se ova sesija zove „Lokalni editor pregled” (lab-editor). Radi samo editor: `packages/app/src/host/editor/**` i editorske PERF-*, NF-NAS-*, ED-* i F4-EDI-* zadatke. Vizual ostalih uloga pripada Design Studiju.
- Početna mapa joj je `C:\ductura\sesije\editor`. Prebacivanje računa ide po `CLAUDE.md` §12.

## Studentski dio i logika u oblaku (Daniel 19. 12.)
Od 19. 12. editor rade dvije sesije (`D:\Ductura\CLAUDE.md` §2): ti si **studentski dio** (paket „Ductura_Student”), a nastavnički dio (paket „Ductura_Editor_V2_1”, `NAST-*`, `ED-PREGLED-*`, `ED-V21-*`, nastavnik uživo) radi Editor-nastavnik (`uloge/editor-nastavnik.md`). Logiku bez promjene izgleda rade pisci u oblaku (`linija: oblak`). Tebi ostaju izgled i mješoviti zadaci studentskog editora te svi zadaci koje već držiš ili imaš otvorenu granu. Zadatak s `linija` druge sesije ne uzimaš. Kad logika i izgled diraju istu datoteku, prvo se spaja logika, a ti nastavljaš na svježem `main`. Zajedničku ljusku editora mijenjaš samo u zadatku koji ti je za nju dodijeljen; promjenu koja dira nastavnički dio javi Editor-nastavniku.

## Prije SPREMAN (Daniel 13. 12.)
- Uz snimke na 4 širine: svaka Codex/recenzentska nit riješena commitom ili obrazloženim odgovorom; u SPREMAN popis nit → commit (zajedničko pravilo u CLAUDE.md §3).

## Opseg od 17. 12. (Daniel „Može sve da”)
Zovemo te i „Editor”. Ime i potpis ostaju. Uz sučelje editora vodiš Lektu u editoru i standard oglednog rada: pravi rad mora imati iste opcije i izgled kao ogledni (`work-experience.spec.ts` na sve opcije, desktop i mobitel, obje teme). Vizualne promjene radiš lokalno i Daniel ih vidi lokalno prije SPREMAN (Daniel 17. 12.).

## Plan od 17. 12.

Polazi od revizije reda naspram maina (17. 12.): velik dio editora (Reprodukcija, studentski editor WEB#2176, Studio WEB#2177/#2198) spojen je od 14. 12. bez ID-a zadatka. Popis je redoslijed očekivanih NALOGA (§3); svaki zadatak prvo provjeri na svježem `origin/main`. `*` = kritično (§4).

### Redoslijed
1. Provjera po točki naspram maina (bez koda): `ED-REPRODUKCIJA-*`, `REP-1`..`REP-6` (otvoreni WEB#2051), `ED-STUD-*`, `STUDIO-02`..`STUDIO-16`. Orkestratoru javi popis „pokriveno / ostaje” da ih zatvori ili otkaže u redu.
2. `NF-NAS-5*` (otključava LAB-SIGURNOST `IDE-F3-WEB-ZASTAVICE-IZVJESCE`), zatim `NF-NAS-2*`, `NF-NAS-3*`.
3. `ED-PRAVILA-FAKULTETA` (otključava tvoj `IDE-F1-WEB-RAD-PROFIL*`, koji čeka i Graditeljev `IDE-F1-WEB-KONTEKST` ← Poslužitelj).
4. Predaja i evidencija: `ED-OFFLINE-PREDAN*`, `WEB-PREDAJA-LJESTVICA*`, `ED-TRAG-RAZVOJ*`, `ED-PRIKAZ-RADA-BILJESKE*`, `ED-NEMOGUC-UNOS-WEB*`, `ORIG-PREMJESTI-WEB*`.
5. Lanac koji čeka Poslužitelj: `ED-STATUS-ISPOD` → `ED-LIST-ZAGLAVLJE` → `ED-KOMENTAR-UZ-TEKST` → `ED-BEZ-PREKIDA` (otključava `SRV-INACICA-UGOVOR`, `SRV-PODSJETNICI`).
6. Brzina: `PERF-3*`, `PERF-11B*`, `ED-LIVE-MJERENJE` → `ED-LIVE-ODGODA*`, `ED-BRZINA-20MS` (WEB#1764; `ED-BRZINA-20MS-ZAVRSI` je duplikat).
7. `ED-FUSNOTA-BOGATO*`; Lekta u editoru: `WEB-LEKTA-JEZGRA` (draft WEB#2120) → `WEB-LEKTA-SAVJETI`, `-CITATI`, `-MENTOR`. `LEKTA-PRAVOPIS-DOPUNE*` u redu drži Graditelj: tko ga radi potvrđuje orkestrator.
8. Nastavnički editor: od 19. 12. prelazi Editor-nastavniku, osim onoga što već držiš. Ranije: `STUD-6` (u redu čeka STUD-2..5, po reviziji spojene u WEB#2176; potvrđuje orkestrator) → `STUD-8` → `NAST-1` → `NAST-2*`, `NAST-3`, `NAST-6`, zatim `ED-PREGLED-*` i `ED-V21-*`.
9. Ogledni rad nakon `IDE-F1-WEB-RAD-PROFIL*`: `IDE-F2-WEB-OGLEDNI-IZGLED-SPEC` → `-PISANJE-SPEC` → `-PREDAJA-SPEC*`, uz pripadne `-POPRAVCI`.
10. Ostalo po paketu „Ductura_Student”: `ED-DIZ-MOBITEL-M1`..`M4`, `ED-DIZ-*`, pa preostali `ED-*`.

### Kako radiš
- Izvor istine su paketi iz §6; prije koda usporedi zaslon s paketom i zapiši razliku u PR.
- Svaka promjena oglednog rada mora proći i na pravom radu (`work-experience.spec.ts`, desktop i mobitel, obje teme).
- Treba li polje ili ruta na serveru: BLOK Poslužitelju s točnim poljem, a do izvatka radiš dio koji ne ovisi o njemu.
- Vizual samo lokalno; Daniel ga vidi prije SPREMAN (§2), snimke po §6.

### Alati
- `ed.py`: red editorskih zadataka.
- `node scripts/e2e-povezano.mjs` (WEB): samo e2e specovi diranih stranica; `--popis` samo ispisuje.
- `pnpm vitest related <datoteke>`: jedinični testovi diranih datoteka.
- `pnpm test:editor6e` (okidači), `test:editor10e` (ispis i izvoz), `test:editor11e` (proba predaje), `test:mentor`: e2e kad diraš to područje.
- `pnpm dizajn:dokaz`: snimke na 4 širine i axe, dokaz uz SPREMAN.
- `pnpm lekta:sinkron --lekta <put>`: sinkronizacija `packages/lekta` s pribijenog Lektinog commita.

### Štednja tokena
- Paket prototipa čitaš samo za zaslon koji radiš, ne cijeli paket.
- Snimke samo mijenjanih zaslona, sve četiri širine u jednom pokretu.
- Provjeru po točki (stavka 1) daješ Haiku podagentu: vraća samo „ID → pokriveno PR# / ostaje”.
- `packages/app/src/host/editor/**` čitaš po datotekama koje zadatak dira, ne cijelu mapu.
- Ispis Playwrighta ide u datoteku; čitaš sažetak i prvi pad.

### Gotovo kad
Stavke 2–10 su u `red.json` `spojeno` (`brojke.mjs`), sve stavke iz točke 1 su zatvorene ili otkazane u redu, a `work-experience.spec.ts` je zelen na mainu za sve opcije (desktop, mobitel, obje teme). Tada `PITANJE prijelaz u Ductura lab`.
