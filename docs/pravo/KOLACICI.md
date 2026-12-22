# Kolačići i lokalna pohrana (nacrt)

> **PRIJEDLOG — konačno odlučuju Daniel i pravnik.** Nacrt nije pravni savjet ni pravno mišljenje. Opisuje što kod i planovi rade, ne ocjenjuje zakonitost. Sva mjesta označena **[PRAVNIK]** čekaju pravnika. Stanje izvora: `main` od `ductura/Institution_server` i `ductura/Institution_front_web_chrome`, 13. 12. 2026. (prvo stanje: grana `migracija/kopija-ductus-backend`, 26. 11. 2026.).

Izvor: `server/http/auth-flow.ts`, `server/session/*` (Institution_server) i `src/client/*`, `packages/*` (Institution_front_web_chrome). Popis opisuje kod; pravnik ocjenjuje je li potrebna privola. Javna stranica `/kolacici` objavljuje se tek kad Daniel ili pravnik potvrde tekst.

## 1. Kolačići

| Naziv | Svrha | Trajanje | Atributi | Kategorija |
|---|---|---|---|---|
| `__Host-ductus_login` | stanje jedne prijave dok traje prelazak na AAI@EduHr (nasumični parametri, bez identiteta); briše se po povratku s AAI@EduHr | 300 s | HttpOnly, Secure, SameSite=Lax, Path=/ | nužan |
| `__Secure-ductus_signed_out` | znak izričite odjave: sljedeća prijava traži ponovnu prijavu kod AAI@EduHr; vrijednost je konstanta, ništa o osobi; prva uspješna prijava ga briše | 12 h | HttpOnly, Secure, SameSite=Lax, Path=/api/v1/auth | nužan |
| `__Host-ductus_session` | drži prijavljenu sesiju (neprozirni znak; baza čuva samo njegov sažetak) | do isteka sesije na poslužitelju (`Expires`), najkasnije do odjave ili neaktivnosti; zapis sesije briše se 30 dana nakon kraja | HttpOnly, Secure, SameSite=Lax, Path=/, bez Domain | nužan |
| `__Host-ductura-device` | nasumična oznaka preglednika; poslužitelj čuva samo njezin sažetak i njome razlikuje sesije po pregledniku, ne osobu; odjava je ne briše | 400 dana | HttpOnly, Secure, SameSite=Lax, Path=/ | **[PRAVNIK]** |
| `ductus-ended-<oznaka>` | znak da je sesija završila, da druge kartice prestanu prikazivati i spremati tekst; piše ga skripta u pregledniku, vrijednost je konstanta | 24 h | SameSite=Lax, Path=/, Secure na https; nije HttpOnly | nužan |

Nema kolačića za oglašavanje, praćenje ni analitiku. U kodu nema alata trećih strana za analitiku ni praćenje grešaka (pretraga koda 13. 12.; poslužiteljski i CDN sloj nisu pregledani) **[PRAVNIK: potvrditi prije objave]**.

## 2. Lokalna pohrana u pregledniku

| Spremnik | Sadržaj | Rok |
|---|---|---|
| IndexedDB `ductus-journal-v1-*` (lokalni dnevnik) | tekst rada dok ga poslužitelj ne potvrdi (klasa 30) | odjava ga ne briše: ostaje za iduću prijavu iste osobe dok se ne sinkronizira; rok otvoren (D-118, D-122) |
| IndexedDB `ductura-sealed-self-note` | jedan ključ za šifriranje zapečaćene bilješke (ne može se izvesti) i oznaka sesije | do odjave ili kraja sesije |
| localStorage, oznake sesije | sažeci oznaka sesije (`ductus-session-current`, `ductus-session-ended`), vrijeme prikaza | dok se ne obriše |
| localStorage, postavke | tema, prikaz, jezik sučelja, raspored editora, čitanje, traka i slično (oko 15 ključeva `ductura.*`) | dok se ne obriše; odjava ih ne briše |
| localStorage, osobni sadržaj samo na uređaju | bilješke, rječnik, razgovori s asistentom, izvori, planovi i koraci zadatka, prikvačene stavke; ne šalju se poslužitelju | pri odjavi se sklanjaju i vraćaju samo istoj osobi pri idućoj prijavi u istom pregledniku, dakle dok se ne obriše **[PRAVNIK]** |
| localStorage, kopija pri izlasku | nespremljeni tekst editora sačuvan pri odjavi | 7 dana |
| localStorage, ostalo | vlasnik lokalnog dnevnika (neprozirna oznaka, briše se pri odjavi); zadnja potpisana točka javnog zapisa dokaza (bez osobnih podataka) | do odjave; dok se ne obriše |
| sessionStorage | nespremljeni plan nacrta; potvrda izjave pri predaji; jednokratna obavijest o nedovršenoj odjavi | dok je kartica otvorena |
| Cache Storage `ductura-ljuska-v2` (service worker) | samo statični dijelovi aplikacije (JS, CSS, fontovi, rječnici, stranica bez veze); nikad stranice ni osobni podaci | do odjave ili nove inačice |

## 3. Pravna ocjena

Samo nužni kolačići i pohrana nužna za uslugu koju korisnik traži: **[PRAVNIK: potvrditi da obavijest bez bannera za privolu zadovoljava čl. 5. st. 3. ePrivacy / ZEK]**.

## 4. Provjera prema kodu (13. 12. 2026.)

Što se u ovom ispravku promijenilo u odnosu na nacrt od 26. 11. i gdje to stoji u kodu:

| Redak | Nacrt | Kod | Izvor |
|---|---|---|---|
| `__Secure-ductus_signed_out` | 300 s | 12 h (`SIGNED_OUT_COOKIE_MAX_AGE`) | SRV `server/http/auth-flow.ts` |
| `__Host-ductus_session` | do odjave; atributi otvoreni | `Expires` = istek sesije; HttpOnly, Secure, SameSite=Lax, Path=/ | SRV `server/session/login-cookie.ts` |
| `__Host-ductura-device` | nije naveden | 400 dana, ostaje nakon odjave | SRV `server/session/device-cookie.ts` |
| `ductus-ended-<oznaka>` | nije naveden | 24 h, piše ga skripta | WEB `src/client/session-marks.ts` |
| lokalni dnevnik | do sinkronizacije ili odjave | odjava ga ne briše | WEB `packages/editor-core/src/journal/atomic-dexie-journal.ts`, `src/client/device-forget.ts` |
| localStorage | oznake sesije i jezik, do odjave | oznake sesije, oko 15 postavki i osobni sadržaj samo na uređaju; postavke ostaju nakon odjave | WEB `src/client/device-forget.ts`, `src/client/session-marks.ts` |
| drugi IndexedDB, sessionStorage, Cache Storage | nisu navedeni | postoje | WEB `src/client/sealed-self-note/device-key.ts`, `src/client/tab-data.ts`, `packages/app/public/sw.js` |
| praćenje grešaka (DAN-586) | spomenuto kao mogućnost | nema ga u kodu | pretraga WEB-a |
| čuvanje zapisa sesije 30 dana | 30 dana | 30 dana (podudara se) | SRV migracije `20261101200000_session_idle.sql`, `20261207100000_purge_ended_sessions.sql` |

Nije utvrđeno: najdulje trajanje sesije (konstanta nije pronađena) i koja je od dviju mapa WEB-a (`src/`, `packages/app`) u objavljenoj gradnji.

## Otvorena pitanja za pravnika

1. Je li dovoljna obavijest (bez privole) za sve kolačiće i lokalnu pohranu.
2. Je li `__Host-ductura-device` (trajna oznaka preglednika, 400 dana) nužan kolačić ili traži privolu.
3. Ako se doda analitika ili praćenje grešaka (DAN-586), nova ocjena i banner.
4. Je li lokalni dnevnik "nužan" ili traži posebnu obavijest zbog teksta rada, i smije li ostati nakon odjave.
5. Treba li osobni sadržaj koji ostaje samo na uređaju (bilješke, razgovori s asistentom) posebnu obavijest i rok.
