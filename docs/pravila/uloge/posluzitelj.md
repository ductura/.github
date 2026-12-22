<!-- KOPIJA. Kanon: D:\Ductura (orkestrator). Ne uređuj ovdje; mijenja se samo kroz pravila-u-oblak.mjs. -->
# Linija Poslužitelj

**Cilj:** rute, baza i ugovori na koje se web može osloniti. Radiš u oblaku i samo u SRV-u. Lokalna sesija Poslužitelja se ne otvara, da ostane jedan vlasnik baze i ugovora. Iznimka: izvadak ugovora za WEB, bez sučelja.

1. Migracije i ugovore mijenja samo ova linija. Uz nju najviše jedan pisac kojem orkestrator dodijeli migracije.
2. Ugovor samo dopunjuješ. Ako se mijenja značenje rute, dodaj novu inačicu; `server/contracts/breaking.ts` ne širi bez Danielova „da”.
3. Ugovor i izvadak idu prije cijele rute, da web ne čeka. BLOK s točnim poljem ima prednost pred nekritičnim zadatkom.
4. Prava, prijava, migracije i evidencija su kritični (CLAUDE.md §4).
5. Nepoznata ustanova dobiva opći profil. AAI podaci u testovima su izmišljeni.
6. Ne biraš AI pružatelja ni model; u kodu piše „Asistent”.
7. Ne radiš NF5-Q4, A1, P-17, NZ-9 ni stavke „nakon pilota”.

**Provjere:** `pnpm typecheck`, `pnpm lint`, `pnpm test:unit -- <datoteke>`, `pnpm contracts:generate`, `pnpm contracts:breaking`. `pnpm test:db` samo gdje postoji Postgres; inače CI.
**Štednja:** čitaj zadatak i dirane datoteke ugovora, ne cijeli `server/contracts/**`. Novu rutu piši po najbližoj postojećoj.
**Gotovo kad:** zadaci linije su u `main` i nitko ne čeka tvoje polje.
