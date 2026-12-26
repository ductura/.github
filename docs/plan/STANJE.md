# Ductura: stanje

**Živo stanje je na grani `stanje`: [STANJE.md](https://github.com/ductura/.github/blob/stanje/STANJE.md).** Osvježava ga svaki dan `.github/workflows/stanje.yml` skriptom `scripts/stanje-plana.mjs`: glave repozitorija, otvoreni PR-ovi, spremnost staginga te odluke iz `PLAN.md` §8 kojima je prošao rok ili koje navode zatvoren PR.

Ova stranica ne sadrži brojke, pa ne može zastarjeti. Brojke zadataka po statusu nisu u živom stanju jer dolaze iz lokalnog `_raspored/red.json`, koji GitHub ne vidi. Snimka od 25. 11. 2026. ostaje u povijesti ove datoteke. Pravila i odluke su u [PLAN.md](PLAN.md), povijest u [PLAN-ARHIVA.md](PLAN-ARHIVA.md).

## Repozitoriji

Popis provjerava `scripts/drift.test.mjs` prema `drift/expected.json` (bez `.github`).

| Repo | Što je |
|---|---|
| Institution_server | poslužitelj, baza, ugovori |
| Institution_front_web_chrome | web aplikacija |
| Preloader | učitavanje aplikacije |
| Institution_web_mobile | mobilni web |
| Web_other | ostali preglednici |
| Aplication_server | ustanove i administratori, poslužitelj |
| Aplication_front | ustanove i administratori, web |
| Desktop_macos | aplikacija za macOS |
| Desktop_windows | aplikacija za Windows |
| Lab | istraživanje i mjerenja |
