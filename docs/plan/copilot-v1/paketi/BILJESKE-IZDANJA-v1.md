# Bilješke izdanja v1.0.0, COP-3.23

19 paketa, 302 pravila: general 24, 8 krovnih područja 96, 6 pilot-polja 120,
4 metodologije 62. Svaki paket verzija 1.0.0, SHA-256 nad kanoničnim JSON-om
(sortirani ključevi, bez razmaka) u manifest.json, rulesetHash nad sortiranim
hashevima paketa. Redoslijed učitavanja u manifestu, polje redoslijedUcitavanja.

## Što je u v1

- Svako pravilo: whyHr, pozitivan i negativan primjer, workTypes gdje se očekivanja razlikuju.
- Izvori u IZVORI.md s vlasnikom i sljedećim korakom; pravilo za provjeru je samo hint.
- README po paketu: pokriva, namjerno ne pokriva, poznata ograničenja.
- Validator validate_packs.py s --selftest provjerom pokvarenog paketa.

## Što namjerno nije u v1

- Polja izvan 6 pilot-polja: dolaze u valovima po broju fakulteta iz mape 135 prefiksa; mapa i popis pokrivenosti nisu u ovom PR-u.
- Pravila koja ocjenjuju kvalitetu, daju pravni ili medicinski savjet ili traže identifikator sudionika.
- Mjerenje na stvarnim studentskim radovima: testni skup su izmišljeni kosturi, vidi MJERENJE-v1.md.

## Poznata ograničenja

- 227 od 302 pravila ima oznaku za provjeru. Odluka Daniela 2026-12-29: tih 227 pravila ostaje hint u v1. Izvori koji su samo naslovna stranica institucije spušteni su na hint dok se ne upiše točan dokument i stavka, i tek tada se pravilo smije dići na recommended ili important.
- Keywords paketa izvedeni su iz korijena okidača i odsječeni na 12; klasifikacija se mora mjeriti odvojeno prije oslanjanja na njih.
- ISCED-F oznake provjerene su 2026-12-29; drustvene i interdisciplinarno nemaju jednu oznaku.

## Pravilo verzija ubuduće

Ispravak teksta bez promjene okidača je patch, novo pravilo ili suženje
okidača je minor, promjena značenja ili uklanjanje pravila je major.
Svaka promjena mijenja hash paketa i rulesetHash.
