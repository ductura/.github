# Odluke

Kratak ulaz u odluke. Odluka vrijedi samo uz izvor; bez izvora je prijedlog. Ovdje se odluke ne prepisuju iz postojećih registara, nego se na njih upućuje. Kasnija odluka ima prednost u istom predmetu ([PLAN.md](PLAN.md)). Sukobe iz odjeljka „Neriješeni sukobi” nijedna sesija ne rješava sama.

## Gdje su odluke

| Registar | Što sadrži |
|---|---|
| [PLAN.md](PLAN.md) §5a i §6a–6e | Danielove odluke uz plan |
| [PLAN.md](PLAN.md) §8 | odluke koje čekaju Daniela |
| [odluke/README.md](odluke/README.md) | indeks odluka i aktualni vizualni smjer |
| [../pravila/odluke.md](../pravila/odluke.md) | kopija kanonskog registra (ne uređuje se ovdje) |
| [../ductus/DECISIONS.md](../ductus/DECISIONS.md) | odluke proizvoda (D-…) |
| [copilot-v1/ODLUKE.md](copilot-v1/ODLUKE.md) | odluke za Copilot V1 |

## Odluke od 31. 12. 2026.

„Zapis” znači da je Danielovu odluku zapisao orkestrator; „tumačenje” nije Danielov citat.

| Odluka | Vrsta | Izvor |
|---|---|---|
| Posao koji je radio Codex preuzima ovaj val sesija. | zapis | [#383](https://github.com/ductura/.github/issues/383) |
| Naglasak je plavi svugdje, i u editoru. | zapis | [#383](https://github.com/ductura/.github/issues/383) |
| Vizualno uređivanje (boje, prozori) radi se na kraju, nakon svih funkcija. | zapis | [zapis o §13](https://github.com/ductura/.github/issues/383#issuecomment-8257976257) |
| Orkestrator sam spaja PR-ove, i kritične, nakon zelenih provjera i neovisnog pregleda, bez pitanja. | zapis | [zapis o §13](https://github.com/ductura/.github/issues/383#issuecomment-8257976257) |
| Dok ne dođe završno vizualno uređivanje, Danielov pogled na izgled nije uvjet za presudu ni spajanje; snimke pregledava orkestrator i važne šalje Danielu. | tumačenje | [zapis o §13](https://github.com/ductura/.github/issues/383#issuecomment-8257976257) |
| Sve što se može automatizirati radi se Python ili Node skriptom, a ne modelom. | zapis | [#383](https://github.com/ductura/.github/issues/383) |
| Radi štednje koriste se manji modeli; dobro zadane zadatke gotovo sve rade Haiku i Sonnet uz skripte. | zapis | [odluka o modelima](https://github.com/ductura/.github/issues/383#issuecomment-8257236457) |
| Opus piše prijavu, prava i pristup, migracije, evidencijski zapis, ocjenjivanje i obradu nepouzdanih datoteka; ostalo Sonnet i Haiku, a svaki kritični PR pregledava Opus. | provedba orkestratora | [odluka o modelima](https://github.com/ductura/.github/issues/383#issuecomment-8257236457) |

## Neriješeni sukobi

1. **Izbor modela.** [CLAUDE.md](../../CLAUDE.md) „Štednja”, [nalog za oblak](OBLAK-NALOG.md) i [pravila](../pravila/CLAUDE.md) §10 traže Opus za sve kritično, i za ugovore i `.github/`. [Odluka o modelima](https://github.com/ductura/.github/issues/383#issuecomment-8257236457) ima uži popis za Opus i navodi da za ostalo kritično i ugovore ima prednost. Izmjena §10 čeka poseban PR uz Danielovu potvrdu.
2. **Granica za predaju.** „Štednja” i [nalog za oblak](OBLAK-NALOG.md) kažu oko 200 tisuća tokena, a [#383](https://github.com/ductura/.github/issues/383) oko 300 tisuća (tamo označeno kao Danielov prijedlog).
3. **Nacrt ili spreman PR.** „Štednja” kaže da gotov PR izlazi iz nacrta, a [#383](https://github.com/ductura/.github/issues/383) da ostaje nacrt uz „Spremno za pregled: da”.
4. **§13 i Danielov pogled.** [Pravila](../pravila/CLAUDE.md) §13 kažu da sve drugo novo prvo vidi Daniel. [Zapis orkestratora](https://github.com/ductura/.github/issues/383#issuecomment-8257976257) to do završnog uređivanja tumači drukčije. Tekst §13 nije promijenjen.
5. **Boja naglaska.** [D-188](../ductus/DECISIONS.md) „papir i grafit” ima zlatni naglasak i traži novu izričitu Danielovu odluku za drugi smjer. [G81](DIZAJN-PRAVILA.md) (30. 12.) i [zapis od 31. 12.](https://github.com/ductura/.github/issues/383) traže plavi naglasak. Treba potvrditi zamjenjuju li oni D-188 za naglasak i ažurirati [odluke/README.md](odluke/README.md).
