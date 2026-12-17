# Zbirni prikaz za ustanovu: provjera (ANAL-ZBIRNO-PROVJERA)

Samo provjera, bez koda (odluka Daniela 11. 12. 2026., OQ-1 do OQ-4). Pregledani su `main` SRV-a (a93e27d) i `main` WEB-a (ab34d3f) 11. 12. 2026. Bez novih prava, ruta, migracija i AI-ja; podaci u testovima su sintetički. DAN-1394 se ne duplicira.

## Sažetak

- **SRV: da.** Zbirni prikaz za administratora ustanove (`institution.usage-metrics.get`) je u mainu, montiran u `server/server.ts` i pokriven testovima (HTTP, ugovor, pgTAP).
- **WEB: ne.** Nijedan zaslon ni čitač ne zovu tu rutu, a ruta nije ni u izvatku ugovora (`src/client/migration-contracts.generated.json`, 0 pogodaka). Prikaz za ustanovu u WEB-u zasad ne postoji.

## Što postoji u SRV-u

| Stavka | Gdje |
| --- | --- |
| Ugovor rute `GET /api/v1/institution/usage-metrics`, id `institution.usage-metrics.get`, pristup `institution_admin` | `server/contracts/routes/pilot-metrics.ts:181-190`, tip odgovora `InstitutionUsageMetrics` na `:159` |
| HTTP adapter (same-origin provjera, token iz kolačića, odbijanje upita) | `server/http/pilot-metrics/index.ts:113`, tvornica `createInstitutionUsageMetricsRouteFor` na `:149` |
| Izvoz i montiranje | `server/http/index.ts:93`, `server/server.ts:125` (uvoz) i `:786` (montiranje) |
| Dokument što se broji i tko čita | `docs/contracts/institution-usage-metrics-v1.md` |
| Migracija | `db/main/migrations/20261222150000_usage_metrics.sql` |
| pgTAP | `db/main/tests/339-usage-metrics.sql` i redci u `030-institution-access-matrix.sql` |
| HTTP testovi | `server/http/pilot-metrics/usage-metrics.integration.test.ts` (oblik odgovora, redoslijed, 401/403, odbijanje bez kolačića, cross-site i upita, 503) |
| Ugovorni test | `tests/contracts/contract-only.test.ts:668` i `:1588`, `server/contracts/contracts.test.ts:221` |

Što ruta daje: aktivne račune po danu i ulozi za 28 punih dana, te korake toka studenta i nastavnika. Prag najmanje skupine je 5, prikaz se zaokružuje nadolje na višekratnik 5, nema identifikatora ni teksta. Čita je samo potvrđeni administrator vlastite ustanove (ustanova dolazi iz sesije), ostali dobivaju 403, bez sesije 401.

Srodno u SRV-u (nije zbirni prikaz, ne duplicirati): `ops.pilot-metrics.get` (operater, cijeli poslužitelj), `ops.institution-usage.get` (operater, potrošnja jedne ustanove po mjesecu), `institution.thesis-overview.get` (popis radova) i `server/institution/institution-overview.ts` s migracijom `20261102210000_institution_overview.sql` i pgTAP `097-institution-overview.sql` (brojevi nastavnika, kolegija i studenata). Za `institution_overview` u `server/contracts/routes/` nema rute, pa ga nijedan HTTP put ne poziva.

## Što postoji u WEB-u

- Zaslon `packages/app/src/host/operator/pilot-metrics/` (`PilotMetrics.tsx`, `read.ts:3`) čita `ops.pilot-metrics.get`, dakle tehnička mjerila cijelog poslužitelja. Otvoren je i administratoru kroz `OPERATOR_ACCOUNTS` (`packages/app/src/routes.ts:146`, redak montiranja oko `:276`), ali to nisu brojevi iz `institution.usage-metrics.get`.
- `packages/app/src/host/admin/thesis-overview/` čita `institution.thesis-overview.get` (`read.ts:5`); to je popis radova, ne zbirna uporaba.
- Za `institution.usage-metrics.get` i `ops.institution-usage.get` u `packages/app` i `src/client` nema čitača ni zaslona. Samo `ops.institution-usage.get` ima vektore u `migration-contract-vectors.generated.json`.

## Što nedostaje

1. WEB izvadak ugovora ne sadrži `institution.usage-metrics.get` (ni tip ni vektore).
2. WEB nema zaslon administratora ustanove za aktivne račune po danu/ulozi i tokove.
3. `institution_overview` (SQL) nema rutu: ako je A-01 pregled željen, to je nova ruta i traži odluku vlasnika.

## Prijedlozi zadataka (najviše 2)

1. **WEB-ZBIRNO-USTANOVA** — repo `ductura/Institution_front_web_chrome`, putanje `packages/app/src/host/admin/usage-metrics/**` (čitač, model, zaslon, `messages.hr.ts`), jedan redak montiranja u `packages/app/src/routes.ts`. Preduvjet: orkestrator osvježava izvadak (`izvadak-ugovora.mjs --osvjezi institution.usage-metrics.get`). Podaci samo kroz `/api/v1` (bez izravnog `api`, kao u `read.ts` ostalih), stanja učitavanje/greška/prazno razlikovati od „nema podataka”, `null` iz praga prikazati kao „manje od 5”, ne kao 0. Testovi: čitač (401/403/503), model, DOM, axe. Risk: standard (samo čitanje, bez novih prava).
2. **SRV-A01-PREGLED-RUTA** (samo ako vlasnik odobri) — repo `ductura/Institution_server`, putanje `server/contracts/routes/institution.ts`, `server/http/institution-overview/**`, uz generirane ugovore i redak u matrici `030-institution-access-matrix.sql`; dovodi postojeći `readInstitutionOverview` do rute. Nova ruta znači nova prava pa čeka ODOBRENO. Risk: critical dok se ne potvrdi da ne širi pristup (uloga sama ne daje pristup sadržaju, C-23).

## Otvoreno

- DAN-1394 nije pronađen ni u jednom pregledanom repou (SRV, WEB, `Ductus/docs`); provjeru nije moguće povezati s tim tiketom, pa je duplikat isključen po putanjama, ne po tiketu.
- Izvještaji se ne mogu objaviti na Ductus#2058 (403, više od 2500 komentara).

## Trag

Base SHA SRV a93e27d, WEB ab34d3f. Pokrenuto: čitanje koda i grep. Nepokrenuto: testovi i baza (zadatak bez koda). Sljedeći korak: orkestrator odlučuje o prijedlogu 1.
