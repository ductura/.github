# Upute sesijama

Sažetak uputa za sesiju koja radi po planu. Ne zamjenjuje [PLAN.md](PLAN.md), [pravila](../pravila/CLAUDE.md), [nalog za oblak](OBLAK-NALOG.md) ni [zajednički nalog vala #383](https://github.com/ductura/.github/issues/383). Kad se razlikuju, vidi [neriješene sukobe](ODLUKE.md#neriješeni-sukobi).

## Početak

1. Pročitaj [PLAN.md](PLAN.md) na aktualnom mainu i zabilježi puni SHA, stavku i ID zadatka.
2. Kreni sa svježe grane od maina.
3. Zadatak pročitaj skriptom: `node scripts/plan-zadaci.mjs --id <ID>`.
4. Prije pisanja pokreni `node scripts/red-gotovo.mjs --zauzeto <ID>` (spojen PR, otvoren PR ili grana bez PR-a), zatim provjeri što već postoji (`git grep -n`, `git log`) i preklapaju li se otvoreni PR-ovi.

## Rad

- Uređuj samo svoje mape. Ne izmišljaj polja ni rute; pravila fakulteta uzimaju se iz Lekte ili službenog dokumenta, uz izvor i datum.
- Kritično (prijava, prava, evidencija, predaja, ocjene, migracije, ugovor) ima `Risk: critical` i neovisni pregled. Kritičan diff čita se cijeli.
- Model prema zadatku: vidi [ODLUKE.md](ODLUKE.md).

## Skripte umjesto modela

| Posao | Naredba |
|---|---|
| provjera prije predaje na pregled | `node <.github>/scripts/prije-predaje.mjs [--repo <klon>]` |
| zadaci iz plana | `node scripts/plan-zadaci.mjs --id <ID>`, `--paketi`, `--iduci` |
| čekanje CI-ja | `node scripts/oblak-stanje.mjs --repo <o/r> --pr <n> --cekaj <min>` |
| pouke prije nove kartice | `node scripts/pouke.mjs --podrucje <editor\|reprodukcija\|posluzitelj\|…>` |
| uzroci odbijanja i testovi koji padaju na više grana | `node scripts/pouke.mjs [--dana <n>]` |
| nestabilni testovi | `node scripts/ci-nestabilni.mjs --repo <o/r> --branch main` |
| snimke PR-a u jednoj slici | `python3 -I scripts/slike-pr.py <klon> <glava> <mapa>` |

Potpuni popis, s naredbama u drugim repozitorijima, je u [#383](https://github.com/ductura/.github/issues/383). Ispis dulji od 40 redaka ide u datoteku. Radnja ponovljena dvaput postaje skripta.

`oblak-stanje.mjs --spoji`, `straza.mjs` i `vlak.mjs` pokreće samo orkestrator.

## Provjere prije pusha

G86: povezani testovi (`vitest related`), `tekst:lint`, `mrtvi-kod`, `typecheck:brzo` i testovi paketa aplikacije. Za zaslone snimke na 1440, 820 i 390 px u obje teme.

Greška koja se ponovi dvaput dobiva automatsku provjeru; pouka u tekstu ([NAUCENO.jsonl](NAUCENO.jsonl)) samo ako provjera nije moguća i briše se iz popisa za čitanje čim provjera postoji.

Prije predaje na pregled iz klona: `node <.github>/scripts/prije-predaje.mjs`. `PADA` se popravlja, `PROVJERI` se pročita, a izlaz 2 (`NIJE IZVEDENO`) nije prolaz.

## PR i predaja

- PR ima bazu main i u opisu `Agent:`, `Risk:`, `Task:` i SHA plana. Sesija ne spaja.
- Drugoj sesiji javi se samo za odluku, zapreku, hitno, TRAŽI IZMJENE i predaju, sve u jednoj poruci.
- PREDAJA ide kao komentar na #383.

## Red i broj sesija

- Najviše 12 sesija istodobno.
- Jedna sesija ima najviše jedan otvoren PR.
- Novi zadatak počinje tek kad je prethodni u mainu.

## Paket (vlak)

- To što je glava člana predak paketa nije dokaz da je njegov sadržaj ušao. Dodani redci svakog člana moraju postojati u stablu paketa.
- Nad članom nema spajanja s ručno zadanom osnovom ni `git merge -s ours`.
- Sadržaj vraćen revertom ulazi samo revertom tog reverta.
- Članove zatvara samo orkestrator, nakon usporedbe redaka.

## Granice

Bez deploya, stagea i produkcije, bez force pusha, rebasea, `--no-verify` i `git add -A`, bez oslabljenih testova. Repozitorij je javan: bez imena, adresa, sigurnosnih nalaza i pojedinosti privatnih repozitorija.

## Otvoreni nacrti koji još nisu u planu

Sadržaj ovih nacrta vrijedi tek kad uđu u main.

| Nacrt | Sadržaj |
|---|---|
| [#382](https://github.com/ductura/.github/pull/382) | G107: provjera svih podekrana i povratka na 156 ekrana, po ulogama, prototip prema aplikaciji; nedostajući podekran, mrtva radnja ili neodobreno odstupanje blokira prihvat |
| [#380](https://github.com/ductura/.github/pull/380) | 6-M01: skripta koja povezuje provjere pristupačnosti s ulogama i rutama iz registra |
| [#377](https://github.com/ductura/.github/pull/377) | M5-06: povijesni dokaz A04 za tri uloge; vrijedi samo za tamo navedene revizije |
