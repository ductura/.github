# Prva probna verzija u Srcu, 10. 12. 2026.: provjera

Stanje: 7. 12. 2026. Prva probna verzija Ducture pokazuje se u četvrtak 10. 12. 2026. u Srcu. Ovo je provjera prije toga. Provjera je napravljena na lokalnom stogu sa svježim `main` (WEB i SRV) i probnim podacima (`db/main/local/seed.sql`). Korišteni su samo računi `demo-*` kroz lažni OIDC, izmišljene osobe i izmišljeni tekst. Nije bilo deploya, staginga ni stvarnih podataka. **Lozinki nema**: računi se navode samo imenom uloge.

Dokument ima tri dijela:
1. što radi, a što ne, po ulogama;
2. popis provjera za dan pokretanja;
3. ponovno učitavanje probnih podataka prije probne verzije u Srcu 10. 12. i prije demonstracije na FPZG-u 14. 12.

Računi `demo-*` prijavljuju se preko lažnog OIDC-a. Pravilo je da je to dopušteno samo lokalno i u CI-ju (D-09).

**Odluka vlasnika (7. 12. 2026.):** za probnu verziju u Srcu 10. 12. računi `demo-*` koriste se preko lažnog OIDC-a **na stagingu**. To je iznimka od D-09 samo za taj demo i ne vrijedi za druge prilike. Zadnja provjera je 10. 12. u 09:00, a sastanak u 11:00.

Ova provjera je rađena na lokalnom stogu. Popis iz dijela 2 vrijedi i za staging, a 10. 12. u 09:00 prolazi se na stagingu. Staging i podatke na njemu priprema se samo uz vlasnika. Postupak iz dijela 3 opisuje lokalni stog.

## 1. Rezultat po ulogama

Svaki račun se prijavio na prvi pokušaj. Svaka obiđena stranica vratila je HTTP 200. Stranice su obilažene automatski, uz praćenje poveznica unutar aplikacije. Aplikacija je pod `/aplikacija/...`.

| Uloga | Račun | Obiđeno | Rezultat |
|---|---|---|---|
| Student | `demo-student` | 30 stranica (zadaci, rad, kolegiji, mentorstvo, radovi, rokovi, profil, moja prava, koraci predaje) | Radi. Vidi napomene 1, 2 i 4. |
| Student bez upisa | `demo-student-2` | 17 stranica (zadaci, upis) | Radi, bez grešaka. |
| Nastavnik | `demo-teacher` | 30 stranica (kolegiji, mentorstva, zbirni pregled, banka komentara, novi zadatak, predaje) | Radi. Vidi napomenu 1. |
| Administrator ustanove | `demo-admin` | 20 stranica pod „Ustanova” (korisnici, kolegiji, postavke, etape, pravila, dnevnik radnji, završni radovi, prijave problema, izvoz podataka, čuvanje) | Radi, bez grešaka. |
| Operater | `demo-operater` | 20 stranica (stanje sustava, aktivne sesije, sigurnosni ključ, ustanova) | Radi. „Događaji” i „Mjerila pilota” namjerno se ne otvaraju (napomena 3). |

### Predaja (student → nastavnik)

Cijeli put je prošao u pregledniku:
1. `demo-student` upisuje tekst u editor. Tekst se sprema na poslužitelj.
2. Ispunjava izjavu o korištenju umjetne inteligencije i klikne „Spremi izjavu”.
3. Označi „Potvrđujem izjavu”, zatim „Dalje”.
4. Na koraku „Predati rad?” klikne „Predaj rad” i potvrdi u dijalogu.
5. Otvara se „Potvrda predaje” s brojem predaje i vremenom.

`demo-teacher` zatim vidi predaju na stranici „Predaje zadatka” (student, revizija, vrijeme predaje, „Otvori predanu verziju”).

### Odjava

Provjerena je za studenta, nastavnika i administratora:
1. „Odjava” (gumb uz naziv Ducture) otvara dijalog s izborom „Ostani”, „Odjavi sve sesije” i „Odjavi se”.
2. „Odjavi se” vraća na naslovnu stranicu i briše kolačić sesije.
3. Nakon toga `/api/v1/me` vraća 401, a zaštićena stranica vodi na prijavu.

### Napomene (ništa ne blokira demonstraciju)

1. **404 u konzoli na stranici rada i na „Mentorstvima”.** Upiti `GET /v1/works/<id>/revision-due` i `GET /v1/works/<id>/mentor-consent` vraćaju 404 kad rad nema roka dorade ni privole mentora. Stranica se prikazuje ispravno, a greška se vidi samo u konzoli preglednika. Kandidat za čišćenje nakon F4.
2. **Rad iz probnih podataka nema teksta.** Na koraku „Predati rad?” gumb „Predaj rad” je onemogućen i piše da na poslužitelju još nema teksta. To je ispravno ponašanje. Za demonstraciju predaje student prvo mora napisati barem rečenicu u editoru i ispuniti izjavu.
3. **Operaterske stranice „Događaji” i „Mjerila pilota” vraćaju 403** s porukom da je potreban operaterski pristup. To je ispravno: lokalni `demo-operater` je drugi administrator ustanove i nije na operaterskom popisu poslužitelja s potvrđenim sigurnosnim ključem. Ako se te stranice žele pokazati, potreban je račun s operaterskom ulogom i sigurnosnim ključem.
4. **Vodiči pri prvom ulasku.** Studentu se na „Mojim zadacima” otvara vodič „Kako se snaći”, a u editoru vodič „Prvi koraci”. Oba prekrivaju stranicu dok se ne klikne „Preskoči” ili „Preskoči vodič”. Na demonstraciji to treba reći ili vodič proći.
5. Na stranicama zadatka koji studentu nije dodijeljen („Moj tim”, „Recenzija radova”) piše „Ovaj zadatak nije dostupan.”, uz 404 u konzoli. To je ispravno za taj račun.

## 2. Popis provjera za dan pokretanja

Redom, prije nego što sudionici sjednu. Sve na istom stogu na kojem ide probna verzija u Srcu, odnosno demonstracija na FPZG-u.

| # | Provjera | Očekivano |
|---|---|---|
| 1 | `GET /api/v1/health` preko ulaza (edge) | 200 |
| 2 | Stranica `/aplikacija/stanje` | Otvara se i pokazuje da sustav radi |
| 3 | Naslovna stranica preko ulaza | Otvara se, gumb za prijavu vidljiv |
| 4 | Prijava `demo-student` | Slijeće na „Moji zadaci” (`/aplikacija/fakultet/demo-fakultet/zadaci`) |
| 5 | Prijava `demo-teacher` | Slijeće na „Moji kolegiji” |
| 6 | Prijava `demo-admin` | Slijeće na „Pregled ustanove” (`/aplikacija/ustanova`) |
| 7 | Predaja s `demo-student` (tekst → izjava → potvrda → „Predaj rad”) | „Potvrda predaje” s brojem i vremenom |
| 8 | `demo-teacher` → „Predaje zadatka” | Predaja iz koraka 7 je u tablici |
| 9 | Odjava (dijalog → „Odjavi se”) | Naslovna stranica; ponovni ulaz traži prijavu |
| 10 | Vodiči pri prvom ulasku | Odlučeno hoće li se proći ili preskočiti |

Korak 7 mijenja podatke. Ako demonstracija treba čisti rad bez predaje, nakon provjere ponovo učitaj probne podatke (dio 3).

## 3. Ponovno učitavanje probnih podataka (prije 10. 12. i prije 14. 12.)

Potrebno je prije obje prilike. Ova provjera je u lokalnoj bazi ostavila jednu probnu predaju i tekst rada za `demo-student`.

Cilj: probna verzija u Srcu i demonstracija na FPZG-u kreću s istim, čistim stanjem kao ova provjera. Predaje i tekst iz proba se brišu.

1. Ugasi WEB i server stoga.
2. Pokreni stog s potpunim ponovnim učitavanjem:
   ```
   python scripts/lokalno/stog.py start <SRV-stablo> --seed redovni --web <WEB-stablo>
   ```
   To briše i ponovo stvara samo bazu stoga, pokreće migracije i `seed.sql`, pa učitava `e2e/sistem/seed-int04.sql` iz WEB stabla. Ostale lokalne baze se ne diraju. Traži barem 4 GB slobodnog RAM-a.
3. Samo `pnpm lokalno` u SRV-u **nije dovoljno**: `seed.sql` je idempotentan (`ON CONFLICT`) i ne briše predaje ni tekst iz proba.
4. Pokreni WEB izravno iz `packages/app`: `next start -p 5173`, uz `INSTITUTION_SERVER_URL` na lokalni server i `OIDC_ISSUER` na lažni OIDC. `pnpm start` u WEB-u bez terminala pokušava ponovnu instalaciju i staje.
5. Prođi popis iz dijela 2. Korak 7 izvedi na računu koji se na demonstraciji neće pokazivati čist, ili ponovo učitaj podatke.
6. Nakon probne verzije, odnosno demonstracije, ugasi stog i Docker: `stog.py stop <portovi>`, zatim `stog.py docker-ugasi`.
