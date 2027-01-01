# ductura/.github: pravila za AI agente

Prije početka ili nastavka razvoja pročitaj [jedini kanonski plan](https://github.com/ductura/.github/blob/main/docs/plan/PLAN.md) na aktualnom mainu. Zabilježi puni SHA, stavku plana i ID zadatka te ih prenesi svakoj sesiji i u predaju. Priloge provjeri na istoj reviziji. Ako izvor nije dostupan, prijavi zapreku i ne određuj prioritete iz kopije. Za neslaganja primijeni §12 plana.

Tanki adapter. Pravila rada su u [docs/pravila/CLAUDE.md](docs/pravila/CLAUDE.md) (kopija, ne uređuje se ovdje), red posla u [docs/plan/PLAN.md](docs/plan/PLAN.md), a nalog za sesije u oblaku u [docs/plan/OBLAK-NALOG.md](docs/plan/OBLAK-NALOG.md).

## Štednja (trajno pravilo)

Odluka vlasnika 26. 12. 2026.; razrada [pravila Ducture](https://github.com/ductura/.github/blob/main/docs/pravila/CLAUDE.md) §9 i §10. Vrijedi za svaku sesiju i svakog agenta. Štedi se na potrošnji, nikad na kvaliteti ni na provjerama.

- **Model prema zadatku.** Opus 5.6: kritično (prijava, prava, zapis, predaja, migracije, ugovor, sigurnost, `.github/`) i njegov pregled. Sonnet 5.6: ostali kod, zasloni i testovi. Haiku: čitanje, pretraga i nadzor. Nakon dva promašaja na istom zadatku uzima se razina više.
- **Skripta prije modela.** Čekanje CI-ja, stanje PR-ova, popis zadataka, mjerenja i obradu slika radi Node ili Python skripta, a model čita samo njezin kratak ishod. Radnja ponovljena dvaput postaje skripta. Gotove su u `ductura/.github`: `scripts/straza.mjs` (spaja pregledane PR-ove i skuplja odluke), `scripts/slike-pr.py` (sve nove snimke PR-a u jednoj slici) i `scripts/plan-zadaci.mjs` (zadaci iz plana).
- **Malo konteksta.** Svaki poziv ponovno čita cijeli razgovor, pa je broj poziva puta duljina razgovora najveći trošak. Neovisne naredbe idu u jednom potezu, čitaju se samo potrebni retci, a dugi ispisi idu u datoteku. Sesija dobiva samo repozitorije koje njezin posao traži. Srodan posao radi ista sesija: na oko 300 tisuća tokena, između zadataka, sažme razgovor i nastavi sama. Nova sesija samo za drugo područje, nakon ponovljenih pogrešaka, za neovisan pregled ili nakon mirovanja duljeg od sat vremena ([pravila Ducture](https://github.com/ductura/.github/blob/main/docs/pravila/CLAUDE.md) §12).
- **Poruka budi model.** Gotov PR, nova glava i „CI teče” ne javljaju se porukom: PR izlazi iz nacrta, a u opisu ima `Risk:` i putanju snimki. Druga sesija javlja se samo za odluku, zapreku, hitno, TRAŽI IZMJENE i predaju, sve u jednoj poruci na kraju poteza.

## Red PR-ova (trajno pravilo)

Odluka vlasnika 1. 1. 2027. Vrijedi za svaku sesiju koja piše, u svim repozitorijima Ducture. Zamjenjuje ograničenja broja poslova i PR-ova iz docs/pravila/CLAUDE.md dok se ona ne usklade.

- Svaka sesija ima najviše jedan otvoren PR. Sljedeću karticu ne počinje dok prethodni PR nije u mainu.
- Ukupno je najviše 12 otvorenih PR-ova.
- Kad je red pun, pisci pomažu da PR-ovi uđu (provjere, pregled, sukobi) ili stoje.

## Jezik

Dokumenti na hrvatskom. Kod, identifikatori i commit poruke na engleskom.
