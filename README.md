# .github
Plan, odluke, pravila, prototipovi i postavke alata Ducture

Prije početka ili nastavka razvoja pročitaj [jedini kanonski plan](https://github.com/ductura/.github/blob/main/docs/plan/PLAN.md) na aktualnom mainu. Zabilježi puni SHA, stavku plana i ID zadatka te ih prenesi svakoj sesiji i u predaju. Priloge provjeri na istoj reviziji. Ako izvor nije dostupan, prijavi zapreku i ne određuj prioritete iz kopije. Za neslaganja primijeni §12 plana.

[Vizualni alati i početna provjera](tools/visual/README.md)

## Provjere

Zajednički tokovi koje pozivaju ostali repozitoriji, s testovima, žive u [ductura/zajednicke-provjere](https://github.com/ductura/zajednicke-provjere). Ovdje ih se ne dodaje.

`self-test.yml` je jedini tok ovog repozitorija koji se pokreće na pull requestu i na `push` u `main`. Kratke provjere dijele jedan posao.

| Posao | Što radi |
|---|---|
| `provjere` | actionlint, testovi iz `scripts/`, pinovi na puni SHA, dozvole svakog posla, `dependabot.yml` prema shemi |
| `visual-tools` | snimke prototipa reprodukcije |
| `lint-presets` | postavke `packages/eslint-config` i `packages/prettier-config` |
| `secret-scan` | tajne u cijeloj povijesti |
| `osv-scan` | ranjivosti u svim zaključanim ovisnostima; zamjenjuje `dependency-review`, koji u privatnom repozitoriju traži plaćeni plan. Licence novih ovisnosti zato provjerava review |
| `ci-ok` | obvezni status; zelen samo kad su uspjeli svi poslovi, bez iznimke za preskočene |

## Živo stanje

`stanje.yml` (svaki dan i ručno, samo s grane `main`) pokreće `scripts/stanje-plana.mjs` i sprema `STANJE.md` na granu `stanje`, na kojoj nema ničega drugog; u `main` ne piše. Stranica prikazuje glave repozitorija, otvorene PR-ove, spremnost staginga i odluke iz `docs/plan/PLAN.md` §8, te upozorava na rok koji je prošao i na odluku koja navodi zatvoren PR. Repozitorij koji zadani token ne može pročitati (privatni `Lab`) piše „nije pročitano”. Tekst plana skripta ne mijenja.

## Tjedna provjera razilaženja

`drift-check.yml` (ponedjeljkom i ručno) samo čita postavke repoa navedenih u `drift/expected.json`: zadanu granu, zaštitu grane, obvezni status `ci-ok` i labele iz `labels.yml`. Oba posla (`scan` i `report`) imaju samo `contents: read` i ništa ne mijenjaju. Posao `report` piše ishod u sažetak posla i učitava ga kao artefakt `drift-report`. Razilaženje i skeniranje koje nije dovršeno ili mu izlaz nije prepoznat (tada izvještaj kaže da stanje nije poznato) ruše pokretanje; čista provjera prolazi. Nečitljiv odgovor (mreža, neispravan JSON, krivi oblik) je nalaz, nikad prolaz, a izvještaj broji nečitljive repoe u zasebnom retku. Logika je u `scripts/drift.mjs` i `scripts/drift-report.mjs` (testovi uz njih).

Posao `deliver` (`scripts/drift-deliver.mjs`) jedini smije pisati: razilaženje ili nepoznato stanje šalje kao jedan komentar na issue zadan brojem u varijabli repoa `DRIFT_REPORT_ISSUE`, a čistu provjeru ne šalje. Radi samo uz varijablu `DRIFT_DELIVERY=true` (zadano isključeno), u `ductura/.github`, s grane `main`, na rasporedu ili ručnom pokretanju. Šalje najviše jedan GET issuea i jedan POST komentara, bez ponavljanja; svaki odgovor (status, origin, `content-type`, `Link`, veličina, polja) provjerava se prije nego što se išta iz njega pročita. Issue ne traži i ne otvara: vlasnik ga jednom otvori s naslovom iz `reportIssue` u `drift/expected.json` i postavi obje varijable.
