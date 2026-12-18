# Upute za oznake uloga rečenica

Upute za korpus RAZ-1 i za slijepo označavanje ispitnog uzorka ([plan](../plan/RAZUMIJEVANJE-RADA-ML.md), §4.1 i §6.5). Svaka rečenica dobiva točno jednu oznaku: onu koja najbolje opisuje što ta rečenica radi u tekstu. Ne ocjenjuje se je li rečenica istinita, dobro napisana ni tko ju je napisao.

## Oznake

Tipka je broj u alatu za provjeru (`scripts/korpus/check.mjs`).

| Tipka | Oznaka | Rečenica… | Primjer (izmišljen) |
| --- | --- | --- | --- |
| 1 | `teza` | kaže što rad želi postići: cilj, istraživačko pitanje, hipoteza, predmet rada | „Cilj je ovog rada utvrditi koliko često odrasli posuđuju knjige.” |
| 2 | `definicija` | određuje značenje pojma | „Pametno brojilo definira se kao uređaj koji svakih sat vremena bilježi potrošnju.” |
| 3 | `metoda` | opisuje kako je istraživanje provedeno: uzorak, instrument, postupak, analiza, izvori | „Podaci su prikupljeni anketom među 412 korisnika.” |
| 4 | `rezultat` | iznosi nalaz, podatak ili mjerenje do kojeg je rad došao | „Nakon ugradnje potrošnja se smanjila za 11 %.” |
| 5 | `tvrdnja_s_izvorom` | iznosi tvrdnju i navodi tuđi izvor | „Prema Vrančaku (2017), broj posudbi pada.” |
| 6 | `tvrdnja_bez_izvora` | iznosi opću tvrdnju, kontekst ili pozadinu bez izvora | „Voda je resurs čija se vrijednost često podcjenjuje.” |
| 7 | `ogranicenje` | kaže što rad ne pokriva, slabost postupka ili što ostaje za buduća istraživanja | „Uzorak je ograničen na tri grada.” |
| 8 | `zakljucak` | izvodi zaključak, implikaciju, preporuku ili doprinos rada | „Zaključuje se da knjižnice trebaju više programa za odrasle.” |
| 9 | `ostalo` | ne radi ništa od navedenog: naslov, ključne riječi, zahvala, najava strukture rada, krnja rečenica | „Ključne riječi: knjižnica, čitanje.” |

## Kad se dvoji

1. **Rezultat ili metoda.** Ako rečenica iznosi što je nađeno, to je `rezultat`, i kad spominje anketu („Rezultati ankete pokazuju…”). `metoda` je samo opis postupka.
2. **Teza ili ostalo.** Rečenica koja kaže o čemu je rad („Rad se bavi…”, „Autor analizira…”) je `teza`. Najava rasporeda poglavlja („U drugom poglavlju…”) je `ostalo`.
3. **Zaključak ili rezultat.** Broj ili izravan nalaz je `rezultat`. Tumačenje nalaza, „dakle”, preporuka ili doprinos je `zakljucak`.
4. **Tvrdnja s izvorom.** Oznaka vrijedi kad rečenica sama navodi izvor: autora s godinom, „et al.”, broj reference ili „prema X”. Tvrdnja bez navoda je `tvrdnja_bez_izvora`, i kad se čini poznatom.
5. **Definicija s izvorom.** Kad rečenica određuje pojam, oznaka je `definicija`, i kad navodi izvor.
6. **Ograničenje i buduća istraživanja.** Prijedlog daljnjeg istraživanja je `ogranicenje`, ne `zakljucak`.
7. **Pokvarena rečenica.** Rečenica razlomljena pri dijeljenju ili spojena s drugom (npr. nestali razmak iz PDF-a) označava se po glavnom dijelu. Ako se ne može razumjeti, dobiva `ostalo`.

## Provjera uzorka

- Ispitni skup (`provjera-500.jsonl`) slijepo označava neovisni agent, ne čovjek (plan §6.5). Tako je odlučio Daniel 18. 12. 2026. (doslovno): „Da, agent ne ja, doslovno agent je pametniji od mene.” Agent ne vidi pravila, prijedloge, predprovjeru ni model. Svaku rečenicu označava sam, uz kontekst prije i poslije, bez skripte koja pogađa. Svaki redak ima oblik koji piše alat za provjeru, s `"tko": "agent (Daniel 18. 12.)"` i `"slijepo": true`. Čovjek može alatom `check.mjs` provjeriti dio uzorka radi usporedbe; alat agentove retke čita kao gotove.
- Zadano je slijepo: alat ne pokazuje prijedlog pravila, pa kappa mjeri stvarno slaganje. Uz `--prikazi-prijedlog` provjera je brža, ali se naginje prijedlogu; izvještaj kaže koji je način korišten.
- Oznake uzorka su ispitni skup modela iz RAZ-3 (odluka 18. 12. 2026.). Model se pušta kad je njegovo slaganje s ispitnim skupom barem kappa 0,7, a F1 za `teza`, `metoda`, `rezultat` i `zakljucak` barem 0,75 (`node scripts/korpus/agreement.mjs --oznake <datoteka>`). Prag tako mjeri slaganje s agentom, ne s čovjekom, i izvještaj to navodi. Agentove oznake otključavaju RAZ-3 samo ako su sve dane slijepo.
- Kad postoji usklađeni skup (`ispitni-500.jsonl`), prag se mjeri prema njemu: složna oznaka `provjera-500.jsonl` i drugog slijepog agenta (`drugi-500.jsonl`), a gdje se razlikuju presuda trećeg slijepog agenta (`presuda-500.jsonl`). Predprovjera ne glasa. Sve pojedinosti su u planu §6.5 i u [README.md](README.md).
