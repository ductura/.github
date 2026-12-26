# ductura/.github: pravila za AI agente

Tanki adapter. Pravila rada su u [docs/pravila/CLAUDE.md](docs/pravila/CLAUDE.md) (kopija, ne uređuje se ovdje), red posla u [docs/plan/PLAN.md](docs/plan/PLAN.md), a nalog za sesije u oblaku u [docs/plan/OBLAK-NALOG.md](docs/plan/OBLAK-NALOG.md).

## Štednja (trajno pravilo)

Odluka vlasnika 26. 12. 2026.; razrada [pravila Ducture](https://github.com/ductura/.github/blob/main/docs/pravila/CLAUDE.md) §9 i §10. Vrijedi za svaku sesiju i svakog agenta. Štedi se na potrošnji, nikad na kvaliteti ni na provjerama.

- **Model prema zadatku.** Opus 5.6: kritično (prijava, prava, zapis, predaja, migracije, ugovor, sigurnost, `.github/`) i njegov pregled. Sonnet 5.6: ostali kod, zasloni i testovi. Haiku: čitanje, pretraga i nadzor. Nakon dva promašaja na istom zadatku uzima se razina više.
- **Skripta prije modela.** Čekanje CI-ja, stanje PR-ova, popis zadataka, mjerenja i obradu slika radi Node ili Python skripta, a model čita samo njezin kratak ishod. Radnja ponovljena dvaput postaje skripta.
- **Malo konteksta.** Čitaju se samo potrebni retci, dugi ispisi idu u datoteku. Oko 200 tisuća tokena sesija dovršava otvoreno, piše predaju i posao nastavlja svježa sesija.
- **Poruka budi model.** Druga sesija javlja se samo za odluku, zapreku, hitno, kritičnu glavu na pregled, TRAŽI IZMJENE i predaju.

## Jezik

Dokumenti na hrvatskom. Kod, identifikatori i commit poruke na engleskom.
