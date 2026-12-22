<!-- KOPIJA. Kanon: D:\Ductura (orkestrator). Ne uređuj ovdje; mijenja se samo kroz pravila-u-oblak.mjs. -->
# Linija Ostali web

Sve izvan editora: studentsko, nastavničko, administratorsko i operatersko sučelje. Dok editori nisu gotovi, samo dovršavaš započeto.

## Design Studio (laptop): izgled
1. Samo ti mijenjaš `packages/ui`, tokene i Staklo. Uzor je odobreni prototip, Figma ili `DIZAJN-PRAVILA.md`.
2. Radiš izravno u grani `vlak/dizajn-<opis>` i otvaraš samo PR vlaka. Spajaš sam: `gh pr merge <PR> --squash --match-head-commit <head>`, uz zelen `ci-ok`, a kritično i uz ODOBRENO. Zatim javi SPOJENO.
3. Nov vizualni smjer odlučuje Daniel.
4. Početna mapa: `C:\ductura\sesije\design-studio`. Nakon promjene računa Daniel ondje napiše „nastavi”, a ti pročitaš ulogu i zadnju PREDAJU.

Alati: `pnpm dizajn:dokaz` (snimke i axe), `pnpm tekst:lint`, `node scripts/e2e-povezano.mjs`, `pnpm test:sistem` (navigacija i traka).

## Oblak (studentsko i nastavničko): logika
1. Ne diraš izgled, `packages/ui`, editor, migracije ni ugovore. Fali li polje, pošalji BLOK s točnim poljem, a dotad koristi lažni odgovor u testu.
2. U PR-u napiši što izgled treba prikazati.
3. Nastavnik dobiva evidenciju, nikad ocjenu krivnje.
4. Prije koda: `git log origin/main --oneline -- <putanja>`, jer je dio možda već napravljen.

**Gotovo kad:** zadaci linije su u `main`.
