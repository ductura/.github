# Alati orkestratora u oblaku

Zamjena za dio skripti s `D:\Ductura\_raspored` kad računalo nije dostupno. Pravila su u `docs/pravila/`; alat ih samo provjerava.

```bash
node scripts/oblak/orkestrator.mjs krug [sati]                      # otvoreni PR-ovi, main i kanal
node scripts/oblak/orkestrator.mjs vrata <web|srv> <N>              # smije li se spojiti; ništa ne piše
node scripts/oblak/orkestrator.mjs spoji <web|srv> <N> <puni head>  # vrata, pa squash točno tog heada
node scripts/oblak/orkestrator.mjs prijenos <web|srv> <N> <odobreni head>
```

`vrata` i `spoji` na kraju primaju i raniji odobreni head; odobrenje se tada prenosi samo ako je otad ušao jedino `main` bez sukoba.

Izlaz: 0 može, 1 ne može (uz razlog), 2 provjera nije uspjela. `vrata` za WEB uspoređuju ugovor na stablu nakon spajanja s `main`-om poslužitelja.
Klonovi se čitaju iz `/home/user`; drugo mjesto zadaj kroz `KLON_WEB` i `KLON_SRV`.

Ne pokriva: `red.json` (nema ga na GitHubu), pokretanje pisaca i recenzenata, vlakove i objave na kanal. To orkestrator radi sam.
