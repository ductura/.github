# Nalozi za orkestratora

Primijeni [G86](RAZRADA-5.0.md#g86-jedna-sesija-objavljuje-provjerene-izmjene) i [G87–G106](ekrani/README.md). Prije rada provjeri nositelja grane i registar, a prije predaje pokreni `npm run ductura:verify -- <ID>` te zabilježi provjere koje nedostaju. Obuhvati i tablet od 820 px uz 390 i 1440 px, obje teme i relevantne prijelome. Privatne snimke zadrži u zaštićenom prostoru.

Za sve uloge na postojećim i budućim ekranima primijeni [Sky Blue i Moje zadatke · v153, G81–G83](DIZAJN-PRAVILA.md#7-popisi-izbornici-i-dijalozi-u-aplikaciji). Provjeri prvi ulazak, spremljeni prikaz, napredak i kontrast na računalu, tabletu i mobitelu. Starije snimke služe za provjeru funkcija i rasporeda.

Kod svakog postojećeg i budućeg ekrana za sve uloge primijeni [G84 · četiri faze provjere](RAZRADA-5.0.md#g84-četiri-faze-provjere-ekrana). Priloži dokaze za dizajn, WEB, serversku integraciju i završni funkcionalni test. Označi otvorene provjere i zadrži ekran otvorenim dok uvjeti prihvata nisu ispunjeni.

Primijeni [G85 · jedna integracija do podudarnosti](RAZRADA-5.0.md#g85-jedna-integracija-do-podudarnosti). U istom nalogu zatvori razlike iz G84 prije spajanja i ponovno provjeri main. Ako dokaz nedostaje, ostavi PR otvoren i zabilježi što nedostaje.


Prije početka ili nastavka razvoja pročitaj [jedini kanonski plan](https://github.com/ductura/.github/blob/main/docs/plan/PLAN.md) na aktualnom mainu. Zabilježi puni SHA, stavku plana i ID zadatka te ih prenesi svakoj sesiji i u predaju. Priloge provjeri na istoj reviziji. Ako izvor nije dostupan, prijavi zapreku i ne određuj prioritete iz kopije. Za neslaganja primijeni §12 plana.

Za svaki zadatak sa sučeljem bez dodatnog podsjetnika slijedi [trajnu evidenciju promjena](DIZAJN-PRAVILA.md#trajna-evidencija-promjena). U predaji poveži ažurirano pravilo i test ili navedi postojeće pravilo koje već pokriva nalaz. Posebnost ekrana označi lokalnom.

Za promjenu sučelja u sva tri načina rada u nalog uključi [§7 pravila dizajna](DIZAJN-PRAVILA.md#7-popisi-izbornici-i-dijalozi-u-aplikaciji) i [provjere otvorenih stanja](globalne-animacije/04_PROVJERE.md#otvorena-stanja). Poveži promjenu s postojećim zadatkom i vlasnikom zajedničke komponente. Istu funkciju ne naručuj zasebno po ulozi ili ekranu.

## Univerzalni početak i nastavak uz A2

Odaberi jedan nalog. Ista uputa služi za prvi rad, nastavak nakon prekida i promjenu pružatelja nakon predaje. Pokreni samo jednog koordinatora. Svaki nalog sam pronalazi prvu nedovršenu fazu. Nakon potvrđenog GO vrijedi nastavak odobrenog rada prema [pravilima A2](AUTONOMIJA.md).

| Način | Kratki nalog za kopiranje |
|---|---|
| [Codex i Claude Code](A2-DUAL.md) | `Izvrši ductura/.github:main/docs/plan/A2-DUAL.md` |
| [Samo Codex](A2-CODEX_ONLY.md) | `Izvrši ductura/.github:main/docs/plan/A2-CODEX_ONLY.md` |
| [Samo Claude Code](A2-CLAUDE_ONLY.md) | `Izvrši ductura/.github:main/docs/plan/A2-CLAUDE_ONLY.md` |

## Nastavak nakon faze 0.6

Odaberi samo jedan nalog i [razinu autonomije A1, A2 ili A3](AUTONOMIJA.md). Sljedeći primjeri koriste A2. Razinu možeš promijeniti u nalogu. A2 dopušta spajanje samo unaprijed odobrenih niskorizičnih promjena nakon svih provjera. Bez takvog odobrenja posao ostaje u nacrtu.

### [DUAL](NASTAVAK-DUAL.md)

```text
MODE=DUAL AUTONOMY=A2
U ductura/.github na aktualnom mainu pročitaj docs/plan/PLAN.md pa docs/plan/AUTONOMIJA.md i docs/plan/NASTAVAK-DUAL.md. Nastavi iz zadnje predaje, provjeri ocjenu faze 0.6 i izvršavaj odobrene zadatke prema tim uputama.
```

### [CODEX_ONLY](NASTAVAK-CODEX_ONLY.md)

```text
MODE=CODEX_ONLY AUTONOMY=A2
U ductura/.github na aktualnom mainu pročitaj docs/plan/PLAN.md pa docs/plan/AUTONOMIJA.md i docs/plan/NASTAVAK-CODEX_ONLY.md. Nastavi iz zadnje predaje, provjeri ocjenu faze 0.6 i izvršavaj odobrene zadatke prema tim uputama.
```

### [CLAUDE_ONLY](NASTAVAK-CLAUDE_ONLY.md)

```text
MODE=CLAUDE_ONLY AUTONOMY=A2
U ductura/.github na aktualnom mainu pročitaj docs/plan/PLAN.md pa docs/plan/AUTONOMIJA.md i docs/plan/NASTAVAK-CLAUDE_ONLY.md. Nastavi iz zadnje predaje, provjeri ocjenu faze 0.6 i izvršavaj odobrene zadatke prema tim uputama.
```

## Faze 0.1–0.6 nakon pripreme alata

Odaberi jedan samostalan nalog za reviziju, usporedbu plana s kodom, prijedlog izmjena PLAN.md, trajnu evidenciju, deset probnih zadataka i završnu ocjenu. Pri promjeni sustava nastavi iz posljednje predaje.

[DUAL](FAZE-0.1-0.6-DUAL.md) · [CODEX_ONLY](FAZE-0.1-0.6-CODEX_ONLY.md) · [CLAUDE_ONLY](FAZE-0.1-0.6-CLAUDE_ONLY.md)

### Kratki nalozi za kopiranje

> U ductura/.github na aktualnom mainu pročitaj docs/plan/PLAN.md pa docs/plan/FAZE-0.1-0.6-DUAL.md i izvrši cijeli nalog. Nastavi iz zadnje predaje i stani nakon ocjene 0.6.

> U ductura/.github na aktualnom mainu pročitaj docs/plan/PLAN.md pa docs/plan/FAZE-0.1-0.6-CODEX_ONLY.md i izvrši cijeli nalog. Nastavi iz zadnje predaje i stani nakon ocjene 0.6.

> U ductura/.github na aktualnom mainu pročitaj docs/plan/PLAN.md pa docs/plan/FAZE-0.1-0.6-CLAUDE_ONLY.md i izvrši cijeli nalog. Nastavi iz zadnje predaje i stani nakon ocjene 0.6.

## Početna priprema alata

Odaberi jedan blok i pošalji ga u sesiju koja ima pristup repozitoriju ductura/.github. Svaki je samostalan. Prva dva naloga služe planiranju. Nalog OBA obuhvaća izradu i provjeru alata. Tekst ne instalira modele i ne otvara vezu između računa.

## CODEX · Codex

```text
Prvo pročitaj ductura/.github:main/docs/plan/PLAN.md i zabilježi puni SHA. Vodi razvoj u načinu CODEX. Radi na hrvatskom, latinicom. U ductura/.github pronađi docs/plan/MASTER-5-IZVEDBA.md na aktualnom mainu. Zabilježi SHA. Ako prilog nije dostupan, prijavi to, nemoj nagađati dodjele.

Koordinator je gpt-6.2-sol medium. Za P i D zovi gpt-6-luna low, za U i B gpt-6.2-sol medium, za V gpt-6.1-terra medium. Za potvrđeni K koristi gpt-6.3-astra high i drugi odobreni model za neovisan pregled prema #347. Bez drugog dopuštenog modela prihvat ostaje blokiran. Ne pozivaj Claude.

Provjeri dostupne modele i pravila projekta prije poziva. Ako si na Astri, delegiraj koordinaciju navedenom modelu s novim, kratkim kontekstom. Stvarno pokreni dostupne podagente za čitanje s izričitim modelom i naporom. Ne nasljeđuj skupu sesiju. Za svaki poziv zapiši traženi model, potvrđeni model ili NEPOTVRĐENO, ID sesije i rezultat. Nema tihog prelaska na skuplji model, novih API troškova ni slanja privatnih podataka drugom pružatelju.

Sada samo planiranje. Čitaj spojene planove iz ductura/.github i ovaj prijedlog. Lokalnom skriptom izdvoji iz MASTER-5-MATRICA.md i MASTER-5-OPERATIVNI-RED-ZADATAKA.md samo potrebne retke. Provjeri 467 jedinstvenih ključeva, valove 126/217/124, tekstualne uvjete, cikluse, preklapanja i stare dokaze. Dodatke iz MASTER-5-DOPUNE.md mapiraj na postojeće ID-eve. Ne pokreći 467 agenata. H ostaje čovjeku. D daje samo pripremu. Ne zatvaraj ništa po naslovu ni po spajanju.

Prvi krug podijeli na dvije neovisne provjere. Prvi agent P provjerava red i preduvjete M5-01/02/31. Drugi agent P traži preklapanja M5-13, M5-15 i M5-17 s planovima sigurnosti i editora. Svaki vraća najviše 120 riječi, izvor i otvoreno pitanje. Za svaku sljedeću dodjelu koristi profil iz matrice, jednu rezervaciju po ID-u i opsegu, najviše dva aktivna posla po liniji dok nema mjerenja. Skripta obrađuje nepromijenjene stavke bez poziva modelu. Najjače modele ne koristi za praćenje, sažetke ili rutinski pregled.

Vrati prvi spremni paket, blokade, tko je stvarno radio, što je tek predloženo, potrošnju ako je dostupna i odluke vlasnika. Zatim dovrši plan po valovima. Bez promjene koda, PR-ova, spajanja, staginga, slanja ili pokretanja izvedbe u ovom koraku.
```

## CLAUDE · Claude Code

```text
Prvo pročitaj ductura/.github:main/docs/plan/PLAN.md i zabilježi puni SHA. Vodi razvoj u načinu CLAUDE. Radi na hrvatskom, latinicom. U ductura/.github pronađi docs/plan/MASTER-5-IZVEDBA.md na aktualnom mainu. Zabilježi SHA. Ako prilog nije dostupan, prijavi to, nemoj nagađati dodjele.

Koordinator je Sonnet 5.6 medium. Za P i D zovi Haiku 5.5 medium, za U, B i V Sonnet 5.6 medium, za potvrđeni K Opus 5.6 medium i drugi odobreni model za neovisan pregled prema #347. Bez drugog dopuštenog modela prihvat ostaje blokiran. Provjeri verzije prema #300. Ne pozivaj Codex.

Provjeri dostupne modele i pravila projekta prije poziva. Ako si na Astri, delegiraj koordinaciju navedenom modelu s novim, kratkim kontekstom. Stvarno pokreni dostupne podagente za čitanje s izričitim modelom i naporom. Ne nasljeđuj skupu sesiju. Za svaki poziv zapiši traženi model, potvrđeni model ili NEPOTVRĐENO, ID sesije i rezultat. Nema tihog prelaska na skuplji model, novih API troškova ni slanja privatnih podataka drugom pružatelju.

Sada samo planiranje. Čitaj spojene planove iz ductura/.github i ovaj prijedlog. Lokalnom skriptom izdvoji iz MASTER-5-MATRICA.md i MASTER-5-OPERATIVNI-RED-ZADATAKA.md samo potrebne retke. Provjeri 467 jedinstvenih ključeva, valove 126/217/124, tekstualne uvjete, cikluse, preklapanja i stare dokaze. Dodatke iz MASTER-5-DOPUNE.md mapiraj na postojeće ID-eve. Ne pokreći 467 agenata. H ostaje čovjeku. D daje samo pripremu. Ne zatvaraj ništa po naslovu ni po spajanju.

Prvi krug podijeli na dvije neovisne provjere. Prvi agent P provjerava red i preduvjete M5-01/02/31. Drugi agent P traži preklapanja M5-13, M5-15 i M5-17 s planovima sigurnosti i editora. Svaki vraća najviše 120 riječi, izvor i otvoreno pitanje. Za svaku sljedeću dodjelu koristi profil iz matrice, jednu rezervaciju po ID-u i opsegu, najviše dva aktivna posla po liniji dok nema mjerenja. Skripta obrađuje nepromijenjene stavke bez poziva modelu. Najjače modele ne koristi za praćenje, sažetke ili rutinski pregled.

Vrati prvi spremni paket, blokade, tko je stvarno radio, što je tek predloženo, potrošnju ako je dostupna i odluke vlasnika. Zatim dovrši plan po valovima. Bez promjene koda, PR-ova, spajanja, staginga, slanja ili pokretanja izvedbe u ovom koraku.
```

## OBA · Codex i Claude Code

```text
Prvo pročitaj ductura/.github:main/docs/plan/PLAN.md i zabilježi puni SHA. Vodi razvoj u načinu OBA, Codex i Claude Code. Radi na hrvatskom, latinicom. Prvi cilj je izraditi i testirati skripte za smanjenje potrošnje tokena te dokazati da oba sustava stvarno delegiraju posao nižim modelima. U ovom krugu ne razvijaj funkcije aplikacije.

1. Izvori i ovlasti

Jedini izvor planova je aktualni main repozitorija ductura/.github. Na početku dohvati njegov puni SHA i sve dokumente u ovom prolazu čitaj na toj reviziji. Provjeri AGENTS.md i pravila projekta. U docs/plan/ koristi PLAN.md, svih deset priloga MASTER-5-DIO-*.md, MASTER-5-OPERATIVNI-RED-ZADATAKA.md, PLAN-SKRIPTE-AUTOMATIZACIJA-TOKENI-2026-12-29.md, WORKFLOW-SKRIPTE-MODELI-2026-12-29.md, MASTER-5-IZVEDBA.md, MASTER-5-MATRICA.md i MASTER-5-DOPUNE.md. MASTER-5-IZVORI.md služi za provjeru podrijetla odluka. Ne učitavaj planove iz PR-ova ni radnih grana. Ako dokument nedostaje, prijavi točnu putanju i blokiraj samo ovisni posao. Potvrđene odluke vlasnika imaju prednost. Agentima daj samo relevantne retke. Prije sljedećeg paketa provjeri je li se main promijenio i osvježi samo pogođene kartice.

Radi u izdvojenoj radnoj kopiji. Provjeri postojeće skripte i otvorene poslove prije pisanja. Proširi postojeći alat kada već radi dio posla. Ne mijenjaj tuđe radne kopije, ne spajaj PR-ove, ne pokreći staging, BrowserStack ni produkciju. Bez novih plaćenih API-ja, slanja poruka ili prijenosa privatnih podataka između sustava.

2. Tko radi

Koordinator je gpt-6.2-sol medium. Ako si na Astri, prvo predaj koordinaciju Solu u novom kratkom kontekstu ako okruženje to podržava. Ako podagent ne može delegirati dalje, nadređena sesija samo pokreće radnike po Solovu rasporedu i prima sažetak. Ne preuzimaj rutinsku implementaciju na Astri.

Codex koristi gpt-6-luna low za inventar i izdvajanje činjenica, gpt-6.2-sol medium za logiku i testove, gpt-6.1-terra medium za vizualne provjere kad budu potrebne. Claude koristi Haiku 5.5 medium za neovisnu provjeru podataka i Sonnet 5.6 medium za alate, testove i sučelje. Za kritične promjene slijedi pravila projekta. U načinu OBA Opus 5.6 medium gradi kritični dio, a gpt-6.3-astra high neovisno čita cijelu promjenu. Ove postavke za Claude imaju prednost nad starijim zadanim vrijednostima iz workflowa. Provjeri podržava li okruženje traženu verziju i medium. Ako ih ne možeš odabrati, označi blokadu za taj model i nastavi neovisne zadatke. Bez automatskog prelaska na skuplji model.

3. Prvo dokaži delegiranje

Provjeri dostupne modele, mogućnost odabira modela podagenta, ovlaštenu vezu prema Claude Codeu i dostupnost metapodataka izvršenja. Ne instaliraj nove pružatelje. Prije masovne obrade stvarno pokreni dva mala podagenta u zasebnim sesijama, bez nasljeđivanja cijelog razgovora.

Luna neka iz sintetičkih redaka 3-R01, 9-R01, 3-R01 izdvoji broj jedinstvenih ključeva i duplikat. Haiku neka iz sintetičkih veza A čeka B, B čeka A i C nema prethodnika izdvoji ciklus i spremni zadatak. Lokalno provjeri očekivane rezultate. Svakom pozivu dodijeli jedinstvenu oznaku i poveži je s rezultatom.

Za svaki sustav zabilježi ID roditelja i izvršenja, traženi model, stvarni model iz metapodataka sustava, napor ako je vidljiv, ishod, vrijeme i dostupne podatke o tokenima. Izjava agenta, postavka u konfiguraciji ili ispravan odgovor sami ne dokazuju model. Ako model nije vidljiv, označi NEPOTVRĐENO. Ako poziv nije poslan, označi NEPOSLANO. Ako nema potrošnje, označi NEIZMJERENO. Ne proglašavaj OBA potvrđenim dok oba podagenta ne prođu provjeru. Ako jedan sustav nedostaje, nastavi lokalne skripte i neovisni dio dostupnog sustava, pripremi kartice za drugi i navedi točnu blokadu.

4. Izradi alate prije rada na aplikaciji

Od prvog poziva bilježi potrošnju. Najprije pripremi minimalno mjerenje, sintetičke primjere i testove. Zatim raspodijeli posao po odvojenim datotekama.

Sol radi red-parse.py, red-status.py i red-duplikati.py. Sonnet radi pr-stanje.mjs, ci-uzrok.mjs i pr-diff-sazetak.mjs. Zatim Sol radi tokeni-izvjestaj.py, kontekst-sazetak.py i predmemorija-dohvata.py, a Sonnet dokaz-paket.py, staging-sha.mjs i pr-ovisnosti.py. Za staging koristi lokalne sintetičke ulaze. Ako je dio kritičan prema pravilima repozitorija, izdvoji taj dio za propisanu neovisnu obradu prije izmjene. Ukupno je 27 planiranih alata. Vodi ih kao jedan katalog, bez dvostruke izrade. Ostale uvodi prema izmjerenoj potrebi. Ne pristupaj pošti.

Svaki alat mora imati dokumentiran ulaz i izlaz, test uspjeha i pogreške, primjer naredbe, kratki strojno čitljiv rezultat, verziju, vrijeme i izvor. Dugi log ostaje lokalno bez tajni. Ne mijenjaj postojeći izvršni red dok se novi rezultat ne usporedi s njim.

5. Obvezne provjere

Za početnu snimku plana očekuj 467 jedinstvenih zadataka i izvorne valove 126/217/124. Razlikuj Replay 3-R01 od poslovnog 9-R01 i nalaza COP/R-01. Testiraj raspone, nepoznati ID, cikluse E10/E31 i 7-P13/8-P14, sedam izravnih ovisnosti o kasnijem valu i devet pogođenih završetaka. Jasno odvoji izvorni red od prijedloga ispravka. Ako se izvor promijenio, prikaži razliku i nemoj prisilno vraćati stare brojeve.

Spojen PR bez dokaza ostaje nepotvrđen. Promjena SHA poništava vezani dokaz. Provjeri zastarjelu predmemoriju, sukob putanja, dvostruku rezervaciju, nedostupan CI log i nedostupnu potrošnju. Isti nepromijenjeni ulaz pri ponovljenoj provjeri mora proizvesti nula novih modelskih poziva.

6. Mjerenje i završetak

Na istom reprezentativnom uzorku usporedi izravnu obradu i obradu skriptama uz isti model, jednaku provjeru kvalitete i mjerljiv broj propuštenih nalaza. Uključi koordinatora, radnike, recenzente i ponavljanja. Predmemorirane tokene nemoj brojiti dvaput. Cilj od najviše 10 % mehaničkih stavki poslanih modelu nije dokaz 90 % uštede. Uštedu navedi samo uz usporediva mjerenja.

Vodi jedan zajednički red. Jedan vlasnik po zadatku i putanji, najviše dva aktivna posla po liniji dok mjerenje ne opravda više. Nakon dva ista neuspjeha izdvoji minimalni primjer i pitanje. Ne šalji cijelu povijest razgovora.

Na kraju vrati tablicu stvarnih delegiranja, implementirane i ponovno korištene alate, naredbe i rezultate testova, izmjerenu potrošnju prije i poslije, blokade te prvi spremni paket iz Master plana. Završi provjere skripti prije prelaska na aplikaciju. U ovom krugu ostani na alatima i pripremi sljedećeg paketa.
```
