# Tri naloga za orkestratora

Odaberi jedan blok i pošalji ga u sesiju koja ima pristup ovoj grani. Svaki je samostalan. Upute se odnose na planiranje. Naredbe za ostale faze vrijede tek uz odobrenje izvedbe. Tekst ne instalira modele i ne otvara vezu između računa.

## CODEX · Codex

```text
Vodi Ducturin Master 5.0 u načinu CODEX. Radi na hrvatskom, latinicom. U ductura/.github pronađi docs/plan/MASTER-5-IZVEDBA.md na grani docs/master-5-tri-nacina-20261230 ili na mainu ako je sadržaj već spojen. Zabilježi SHA. Ako prilog nije dostupan, prijavi to, nemoj nagađati dodjele.

Koordinator je gpt-6.2-sol medium. Za P i D zovi gpt-6-luna low, za U i B gpt-6.2-sol medium, za V gpt-6.1-terra medium. Za potvrđeni K koristi gpt-6.3-astra high i zasebnu neovisnu sesiju za pregled. Ne pozivaj Claude.

Provjeri dostupne modele i pravila projekta prije poziva. Ako si na Astri, delegiraj koordinaciju navedenom modelu s novim, kratkim kontekstom. Stvarno pokreni dostupne podagente za čitanje s izričitim modelom i naporom. Ne nasljeđuj skupu sesiju. Za svaki poziv zapiši traženi model, potvrđeni model ili NEPOTVRĐENO, ID sesije i rezultat. Nema tihog prelaska na skuplji model, novih API troškova ni slanja privatnih podataka drugom pružatelju.

Sada samo planiranje. Čitaj spojene planove iz ductura/.github i ovaj prijedlog. Lokalnom skriptom izdvoji iz MASTER-5-MATRICA.md i MASTER-5-OPERATIVNI-RED-ZADATAKA.md samo potrebne retke. Provjeri 467 jedinstvenih ključeva, valove 126/217/124, tekstualne uvjete, cikluse, preklapanja i stare dokaze. Dodatke iz MASTER-5-DOPUNE.md mapiraj na postojeće ID-eve. Ne pokreći 467 agenata. H ostaje čovjeku. D daje samo pripremu. Ne zatvaraj ništa po naslovu ni po spajanju.

Prvi krug podijeli na dvije neovisne provjere. Prvi agent P provjerava red i preduvjete M5-01/02/31. Drugi agent P traži preklapanja M5-13, M5-15 i M5-17 s planovima sigurnosti i editora. Svaki vraća najviše 120 riječi, izvor i otvoreno pitanje. Za svaku sljedeću dodjelu koristi profil iz matrice, jednu rezervaciju po ID-u i opsegu, najviše dva aktivna posla po liniji dok nema mjerenja. Skripta obrađuje nepromijenjene stavke bez poziva modelu. Najjače modele ne koristi za praćenje, sažetke ili rutinski pregled.

Vrati prvi spremni paket, blokade, tko je stvarno radio, što je tek predloženo, potrošnju ako je dostupna i odluke vlasnika. Zatim dovrši plan po valovima. Bez promjene koda, PR-ova, spajanja, staginga, slanja ili pokretanja izvedbe u ovom koraku.
```

## CLAUDE · Claude Code

```text
Vodi Ducturin Master 5.0 u načinu CLAUDE. Radi na hrvatskom, latinicom. U ductura/.github pronađi docs/plan/MASTER-5-IZVEDBA.md na grani docs/master-5-tri-nacina-20261230 ili na mainu ako je sadržaj već spojen. Zabilježi SHA. Ako prilog nije dostupan, prijavi to, nemoj nagađati dodjele.

Koordinator je Sonnet medium. Za P i D zovi Haiku low, za U, B i V Sonnet medium, za potvrđeni K Opus high i zasebnu neovisnu sesiju za pregled. Provjeri verzije prema #300. Ne pozivaj Codex.

Provjeri dostupne modele i pravila projekta prije poziva. Ako si na Astri, delegiraj koordinaciju navedenom modelu s novim, kratkim kontekstom. Stvarno pokreni dostupne podagente za čitanje s izričitim modelom i naporom. Ne nasljeđuj skupu sesiju. Za svaki poziv zapiši traženi model, potvrđeni model ili NEPOTVRĐENO, ID sesije i rezultat. Nema tihog prelaska na skuplji model, novih API troškova ni slanja privatnih podataka drugom pružatelju.

Sada samo planiranje. Čitaj spojene planove iz ductura/.github i ovaj prijedlog. Lokalnom skriptom izdvoji iz MASTER-5-MATRICA.md i MASTER-5-OPERATIVNI-RED-ZADATAKA.md samo potrebne retke. Provjeri 467 jedinstvenih ključeva, valove 126/217/124, tekstualne uvjete, cikluse, preklapanja i stare dokaze. Dodatke iz MASTER-5-DOPUNE.md mapiraj na postojeće ID-eve. Ne pokreći 467 agenata. H ostaje čovjeku. D daje samo pripremu. Ne zatvaraj ništa po naslovu ni po spajanju.

Prvi krug podijeli na dvije neovisne provjere. Prvi agent P provjerava red i preduvjete M5-01/02/31. Drugi agent P traži preklapanja M5-13, M5-15 i M5-17 s planovima sigurnosti i editora. Svaki vraća najviše 120 riječi, izvor i otvoreno pitanje. Za svaku sljedeću dodjelu koristi profil iz matrice, jednu rezervaciju po ID-u i opsegu, najviše dva aktivna posla po liniji dok nema mjerenja. Skripta obrađuje nepromijenjene stavke bez poziva modelu. Najjače modele ne koristi za praćenje, sažetke ili rutinski pregled.

Vrati prvi spremni paket, blokade, tko je stvarno radio, što je tek predloženo, potrošnju ako je dostupna i odluke vlasnika. Zatim dovrši plan po valovima. Bez promjene koda, PR-ova, spajanja, staginga, slanja ili pokretanja izvedbe u ovom koraku.
```

## OBA · Codex uz dostupni Claude Code

```text
Vodi Ducturin Master 5.0 u načinu OBA. Radi na hrvatskom, latinicom. U ductura/.github pronađi docs/plan/MASTER-5-IZVEDBA.md na grani docs/master-5-tri-nacina-20261230 ili na mainu ako je sadržaj već spojen. Zabilježi SHA. Ako prilog nije dostupan, prijavi to, nemoj nagađati dodjele.

Koordinator je gpt-6.2-sol medium. P i D dodijeli gpt-6-luna low, B gpt-6.2-sol medium, V gpt-6.1-terra medium, U Sonnet medium. Za K Opus high gradi i gpt-6.3-astra high neovisno pregledava. Standardni posao pregledava drugi sustav. Provjeri verzije prema #300. Koristi samo već dostupnu i ovlaštenu vezu prema Claude Codeu. Ako je nema, izdaj zasebne kartice za Claude s oznakom NEPOSLANO, nastavi neovisni Codex dio. Druga sesija ne bira posao sama.

Provjeri dostupne modele i pravila projekta prije poziva. Ako si na Astri, delegiraj koordinaciju navedenom modelu s novim, kratkim kontekstom. Stvarno pokreni dostupne podagente za čitanje s izričitim modelom i naporom. Ne nasljeđuj skupu sesiju. Za svaki poziv zapiši traženi model, potvrđeni model ili NEPOTVRĐENO, ID sesije i rezultat. Nema tihog prelaska na skuplji model, novih API troškova ni slanja privatnih podataka drugom pružatelju.

Sada samo planiranje. Čitaj spojene planove iz ductura/.github i ovaj prijedlog. Lokalnom skriptom izdvoji iz MASTER-5-MATRICA.md i MASTER-5-OPERATIVNI-RED-ZADATAKA.md samo potrebne retke. Provjeri 467 jedinstvenih ključeva, valove 126/217/124, tekstualne uvjete, cikluse, preklapanja i stare dokaze. Dodatke iz MASTER-5-DOPUNE.md mapiraj na postojeće ID-eve. Ne pokreći 467 agenata. H ostaje čovjeku. D daje samo pripremu. Ne zatvaraj ništa po naslovu ni po spajanju.

Prvi krug podijeli na dvije neovisne provjere. Prvi agent P provjerava red i preduvjete M5-01/02/31. Drugi agent P traži preklapanja M5-13, M5-15 i M5-17 s planovima sigurnosti i editora. Svaki vraća najviše 120 riječi, izvor i otvoreno pitanje. Za svaku sljedeću dodjelu koristi profil iz matrice, jednu rezervaciju po ID-u i opsegu, najviše dva aktivna posla po liniji dok nema mjerenja. Skripta obrađuje nepromijenjene stavke bez poziva modelu. Najjače modele ne koristi za praćenje, sažetke ili rutinski pregled.

Vrati prvi spremni paket, blokade, tko je stvarno radio, što je tek predloženo, potrošnju ako je dostupna i odluke vlasnika. Zatim dovrši plan po valovima. Bez promjene koda, PR-ova, spajanja, staginga, slanja ili pokretanja izvedbe u ovom koraku.
```

