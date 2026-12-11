# Tehničke i organizacijske mjere (čl. 32. GDPR-a)

> **PREDLOŽAK, nije pravni savjet ni pravno mišljenje.** Popis mjera zaštite usluge Ductura za voditelja obrade (fakultet) i za Srce. Polja **[UPIŠI]** popunjavaju Daniel ili fakultet. Polja **[PRAVNIK]** čekaju pravno mišljenje. Bez osobnih podataka, ključeva i adresa baza.
>
> Verzija: **[UPIŠI: broj verzije]** · Datum: **[UPIŠI: datum]** · Stanje činjenica o sustavu: 11. 12. 2026. · Priredio (operater): **[UPIŠI: ime i uloga]**
>
> Namjena: evidencija za Srce i fakultete (Daniel, 10. 12. 2026.). Veze: [ugovor o obradi](ugovor-o-obradi-dpa.md) (Prilog 2), [ulaz za DPIA](dpia-ulaz-za-fakultet.md), [politika privatnosti](politika-privatnosti.md).

## 0. Kako se koristi

Dokument je prilog ugovoru o obradi i ulaz za procjenu učinka. Svaka mjera ima stanje i dokaz.

- **izgrađeno**: kod postoji u repozitoriju i nešto ga poziva. Dokaz je putanja u repozitoriju.
- **planirano**: stoji samo u dokumentima ili je kod koji još nitko ne poziva.
- **odluka**: vlasnik je odlučio, provedba nije u kodu.
- **prijedlog**: nacrt bez odluke.
- **[UPIŠI: provjeriti]**: tvrdnja ovisi o postavci izvan koda (poslužitelj, GitHub, dobavljač). Provjerava se prije potpisa.

„Izgrađeno” ne znači „uključeno u produkciji”. Produkcijske postavke potvrđuje operater u poglavlju 11.

Putanje u stupcu Dokaz: bez prefiksa su u ovom repozitoriju (`ductura/.github`); `Institution_server:` je repozitorij poslužitelja; `Institution_front_web_chrome:` je repozitorij web aplikacije. Prefiks vrijedi za sve putanje do točke-zareza.

## 1. Šifriranje

| Mjera | Opis | Stanje | Dokaz |
| --- | --- | --- | --- |
| HSTS | API svakom odgovoru dodaje `Strict-Transport-Security` (dvije godine). Preglednik nakon prvog posjeta koristi samo HTTPS. | izgrađeno | `Institution_server: server/http/security/headers.ts`, `server/http/security-headers.integration.test.ts` |
| Kolačić sesije samo preko HTTPS-a | Kolačić ima prefiks `__Host-`, pa ga preglednik prima samo preko sigurne veze i samo za tu domenu. | izgrađeno | `Institution_server: server/session/session-token.ts` |
| TLS u prijenosu (preglednik ↔ usluga) | TLS završava na poslužiteljskoj platformi, ne u kodu aplikacije. Verzija i certifikat: **[UPIŠI: provjeriti]**. | **[UPIŠI: provjeriti]** | **[UPIŠI: postavka platforme]** |
| TLS između aplikacije i baze | Veza prema bazi mora biti šifrirana. Ovisi o adresi veze u postavkama okoline. | **[UPIŠI: provjeriti]** | **[UPIŠI: postavka okoline]** |
| Šifriranje u mirovanju (baza, pohrana objekata) | Ovisi o dobavljaču poslužitelja i pohrane. | **[UPIŠI: provjeriti]** | **[UPIŠI: dokument dobavljača]** |
| Token sesije spremljen kao hash | Token je 32 slučajna bajta. U bazi stoji samo njegov SHA-256. | izgrađeno | `Institution_server: server/session/session-token.ts`, `server/session/README.md` |
| Privatni ključ potpisa ne napušta KMS | Privatni ključ ostaje u KMS-u. Aplikacija dobiva potpis, nikad ključ (D-71). Bez postavki KMS-a proces radi s potpisnikom koji sve odbija. | izgrađeno (kod); uključenost u produkciji **[UPIŠI: provjeriti]** | `Institution_server: server/external/keys/`, `docs/OPERATIONS.md` §1 |
| Šifrirane sigurnosne kopije (`age`) | Kopije baze šifriraju se alatom `age` prije nego što nastanu na disku. | izgrađeno (alat) | poglavlje 5 |
| Tajne izvan repozitorija | Tajne su u varijablama okoline. Proces pri pokretanju imenuje neispravnu varijablu, nikad njezinu vrijednost. | izgrađeno | `Institution_server: docs/OPERATIONS.md` §2, `server/config/environment.ts` |

## 2. RLS i prava u bazi

| Mjera | Opis | Stanje | Dokaz |
| --- | --- | --- | --- |
| RLS na svakoj tablici | Svaka tablica ima `ENABLE` i `FORCE ROW LEVEL SECURITY` i barem jedno pravilo. Test čita popis tablica iz kataloga, pa hvata i nove tablice. Isti test radi u sve tri baze. | izgrađeno | `Institution_server: db/main/tests/000-rls-everywhere.sql`, `db/logs/tests/`, `db/legal/tests/` |
| Matrica prava | pgTAP testovi provjeravaju prava po ulozi i pokrivenost matrice. | izgrađeno | `Institution_server: db/main/tests/002-matrix-coverage.sql`, `db/main/tests/010-roles-and-privileges.sql` |
| Odvojene uloge baze | Uloge su odvojene po poslu (web proces, pozadinski poslovi, čuvanje, evidencija, identitet, prijava). Nijedna nema `SUPERUSER` ni `BYPASSRLS`. Shemu mijenja samo uloga migratora. | izgrađeno | `Institution_server: db/main/migrations/20261003210000_roles.sql` |
| Pisanje samo kroz funkcije | Web proces ne piše izravno u tablice, nego zove funkcije baze. Izvršavanje funkcija nije dano svima po zadanom. | izgrađeno | `Institution_server: db/main/migrations/20261003210000_roles.sql`; `docs/ductus/SECURITY.md` |
| Identitet iz sesije, ne iz zahtjeva | Tko je korisnik uvijek odlučuje baza iz sesije (`app.current_actor()`), nikad polje koje pošalje preglednik. | izgrađeno | `Institution_server: server/session/README.md`, `server/database/` |
| Odvojenost ustanova | Pristup radu proizlazi samo iz odnosa (kolegij, mentorstvo). Tuđi i nepostojeći rad daju isti odgovor. | izgrađeno | `Institution_server: server/http/access-log/README.md`; `docs/pravno/dpia-ulaz-za-fakultet.md` (R5) |
| Knjiga migracija | Svaka migracija ima SHA-256 u knjizi. CI pada ako se spojena migracija promijeni (D-91). Knjigu u bazi čita samo migrator. | izgrađeno | `Institution_server: scripts/db/migrations-ledger.ts`, `db/main/migrations.sum`, `db/main/tests/011-migration-ledger-access.sql` |

## 3. Prijava (AAI@EduHr) i sesije

| Mjera | Opis | Stanje | Dokaz |
| --- | --- | --- | --- |
| Prijava samo kroz AAI@EduHr | Korisnici se prijavljuju kroz AAI@EduHr, kod svoje matične ustanove (D-09). | izgrađeno | `Institution_server: server/external/srce-auth/` |
| OIDC s PKCE, `state` i `nonce` | Tijek je Authorization Code. Vrijednosti `state`, `nonce` i PKCE stvaraju se kriptografskim generatorom i provjeravaju pri povratku. | izgrađeno | `Institution_server: server/external/srce-auth/oidc.ts` |
| Trajanje sesije | Sesija traje najviše 12 sati od prijave. | izgrađeno | `Institution_server: db/main/migrations/20261010210000_open_session.sql` |
| Istek zbog neaktivnosti | Sesija bez aktivnosti dva sata prestaje vrijediti. Provjera je prije svake rute koja traži prijavu. | izgrađeno | `Institution_server: db/main/migrations/20261101200000_session_idle.sql`, `server/http/security/idle-guard.ts` |
| Odjava | Odjava zatvara sesiju aplikacije. | izgrađeno | `Institution_server: server/session/README.md` |
| Zaštita zahtjeva koji mijenjaju podatke | Svaki takav zahtjev mora imati ispravan `Origin` i `Sec-Fetch-Site`. Zahtjev s druge stranice se odbija. | izgrađeno | `Institution_server: server/http/mutation-request.ts` |
| Sigurnosna zaglavlja API-ja | CSP bez `unsafe-inline` i `unsafe-eval`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cache-Control: no-store`. | izgrađeno | `Institution_server: server/http/security/headers.ts`, `server/http/security-header-values.ts` |
| CSP web aplikacije | Svaka stranica dobiva novu politiku s jednokratnim `nonce`. | izgrađeno | `Institution_front_web_chrome: src/middleware.ts`, `src/lib/security/content-security-policy.ts` |
| Ograničenje broja zahtjeva | Ograničenje po IP adresi i po računu, posebno za prijavu. Odgovor 429 nosi `Retry-After`. | izgrađeno | `Institution_server: server/http/rate-limit/README.md`, `server/traffic/rate-limit.ts` |
| Brisanje završenih sesija | Redak sesije briše se 30 dana nakon završetka. Posao postoji; ulazna točka koja ga pokreće po rasporedu još nije spojena. | planirano (kod postoji, raspored ne) | `Institution_server: server/session/purge-ended/README.md` |
| Drugi faktor za operatere | Sloj za drugi faktor na operatorskim rutama postoji. Uključenost i način: **[UPIŠI: provjeriti]**. | **[UPIŠI: provjeriti]** | `Institution_server: server/http/README.md` |

## 4. Zapisi i evidencija

| Mjera | Opis | Stanje | Dokaz |
| --- | --- | --- | --- |
| Zapis bez osobnih podataka | Svaki redak zapisa prolazi kroz čišćenje. E-pošta, ime, tekst rada, kolačići, tokeni i adrese veza zamjenjuju se oznakom. Test s „kanarincem” provjerava da ništa ne procuri. | izgrađeno | `Institution_server: server/log/redact.ts`, `server/log/canary.test.ts`, `docs/OPERATIONS.md` §3 |
| Zatvoren katalog događaja | U bazu zapisa ide samo događaj iz kataloga, sa zatvorenim poljima. Zapisi su u odvojenoj bazi. | izgrađeno | `Institution_server: server/log/writer.ts`, `server/log/events/README.md` |
| IP adresa samo u bazi zapisa | IP klijenta ne ide u redak konzole (D-303). | izgrađeno | `Institution_server: server/log/events/README.md` |
| Trag operatorskih radnji | Odbijen pristup operatorskoj ruti bilježi se. Omotač koji radnju operatera izvršava samo uz zapis tko, što i kada postoji u kodu; rute koje ga pozivaju: **[UPIŠI: provjeriti]**. | izgrađeno (odbijanja); trag radnji planirano | `Institution_server: server/log/operator-audit.ts`, `server/http/operator-denial-log.ts` |
| Dnevnik pristupa radu | Bilježi se tko je i kada otvorio studentov rad. Tablica je samo za dodavanje: izmjena retka se odbija, a brisanje prolazi samo uz zapis o brisanju u evidenciji. Student vidi svoj dnevnik. | izgrađeno | `Institution_server: db/main/migrations/20261021120000_audit_access_log.sql`, `db/main/migrations/20261205100100_access_log_erasure_trigger.sql`, `server/http/access-log/README.md` |
| Lanac hasheva i potpisane potvrde | Evidencija rada je lanac SHA-256 nad kanonskim JSON-om (JCS). Potvrde predaje potpisane su Ed25519 ključem. | izgrađeno (kod); potpis u produkciji **[UPIŠI: provjeriti]** | `Institution_server: server/evidence/README.md`, `server/evidence/sign-pending-receipt.ts`, `server/external/keys/` |
| Nepromjenjiva pohrana dokaza | Objekt dokaza adresiran je hashom i nikad se ne prepisuje. Pravi produkcijski spremnik: **[UPIŠI: provjeriti]**. | izgrađeno (kod) | `Institution_server: server/external/storage/`, `server/deletion/README.md` |
| Potpisani dnevni korijen | Jednom dnevno računa se i potpisuje korijen evidencije (D-93). Posao postoji; raspored koji ga pokreće još nije spojen. | planirano (kod postoji, raspored ne) | `Institution_server: server/evidence/daily-root/README.md` |
| Rokovi čuvanja zapisa | Rokovi nisu odlučeni (D-30). Pregled kandidata za brisanje radi samo kao probni prolaz i ništa ne briše. | planirano | `Institution_server: server/http/retention/README.md` |

## 5. Sigurnosne kopije i kopije izvan poslužitelja

| Mjera | Opis | Stanje | Dokaz |
| --- | --- | --- | --- |
| Logička kopija svih baza | Naredba radi `pg_dump` svake baze i za svaku bilježi SHA-256 i veličinu u manifest. Pokreće je operater. | izgrađeno (alat; ručno pokretanje) | `Institution_server: docs/pogon/backup.md`, `scripts/operations/backup/` |
| Zakazana dnevna kopija | Kopija po rasporedu, bez ručnog pokretanja. Raspoređivač postoji u kodu, a još ga ništa ne pokreće. Prvo stvarno pokretanje: **[UPIŠI: datum]**. | planirano (kod postoji, raspored ne) | `Institution_server: server/backup/README.md` |
| Povrat na točku u vremenu (PITR) | Usluga dobavljača baze. Uključenost i dubina: **[UPIŠI: provjeriti]**. | **[UPIŠI: provjeriti]** | `docs/ductus/backend/baza-i-pogon.md` §4.7; **[UPIŠI: postavka dobavljača]** |
| Šifriranje kopija alatom `age` | Izlaz `pg_dump` ide izravno u `age`, pa nešifrirana kopija ne nastaje na disku. Bez javnog ključa naredba odbija rad. Privatni ključ nije na poslužitelju. | izgrađeno (alat); odluka POGON-KLJUC-ODLUKA, **[UPIŠI: datum odluke]** | `Institution_server: server/backup/age-encryptor.ts`, `docs/pogon/backup.md`; **[UPIŠI: poveznica na zapis odluke]** |
| Dva `age` ključa čuvana offline | Ključevi za dešifriranje kopija su dva i čuvaju se izvan mreže. Tko ih čuva i gdje: **[UPIŠI: čuvari ključeva, bez imena u javnoj verziji]**. | odluka (POGON-KLJUC-ODLUKA) | **[UPIŠI: poveznica na zapis odluke]** |
| Kopija izvan poslužitelja u EU | Šifrirane kopije i manifest šalju se u pohranu objekata i nakon slanja ponovno provjeravaju. Korak postoji u alatu; račun i spremnik još nisu postavljeni. Dobavljač i lokacija: **[UPIŠI: dobavljač i regija]**. | izgrađeno (alat); uključenost **[UPIŠI: provjeriti]**; odluka POGON-OFFSITE-ODLUKA, **[UPIŠI: datum odluke]** | `Institution_server: server/backup/s3-offsite.ts`, `docs/pogon/backup.md`; **[UPIŠI: poveznica na zapis odluke]** |
| Rok čuvanja kopija | Alat briše skupove starije od zadanog roka (zadano 30 dana), tek kad je novi skup potpun. Izbrisani podatak zato ostaje u kopijama najviše toliko. Odlučeni rok: **[UPIŠI: rok]**. | izgrađeno (alat) | `Institution_server: docs/pogon/backup.md` |
| Kopija pohrane objekata | Druga kopija spremnika dokaza. | planirano | `docs/ductus/backend/baza-i-pogon.md` §4.7 |

Zapisi odluka POGON-OFFSITE-ODLUKA i POGON-KLJUC-ODLUKA nisu u ovom repozitoriju. Ovdje stoji samo ono što je odlučeno: dva `age` ključa čuvana offline i pohrana objekata u EU.

## 6. Povrat

| Mjera | Opis | Stanje | Dokaz |
| --- | --- | --- | --- |
| Vraćanje iz kopije | Naredba prije vraćanja provjerava manifest i SHA-256. Vraća samo u lokalnu bazu, osim uz izričitu potvrdu vlasnika. Test u CI-ju radi stvarnu kopiju i vraćanje i uspoređuje svaku tablicu. | izgrađeno (alat i test) | `Institution_server: scripts/operations/backup/restore.ts`, `tests/db/backup-restore.integration.test.ts` |
| Alat za probu povrata | Skripta provjerava vraćenu bazu i spremnik: evidencija brisanja mora odgovarati potpisanoj kontrolnoj točki, a izbrisana stavka se ne smije vratiti. Radi samo na lokalnoj ili testnoj meti. | izgrađeno (alat) | `Institution_server: scripts/operations/restore-drill/README.md`, `server/deletion/restore-drill/` |
| Potpisana kontrolna točka brisanja | Lanac hasheva nad zapisima brisanja, potpisan. Služi da povrat iz kopije ne vrati ono što je izbrisano. | izgrađeno (kod) | `Institution_server: server/deletion/README.md` |
| Proba povrata na stvarnoj kopiji | „Kopija postoji tek kad je povrat dokazan.” Proba dosad radi samo s izmišljenim podacima. Datum prve probe: **[UPIŠI: datum]**. | prijedlog | `docs/plan/POGON-PROBA-POVRATA.md` |
| Mjesečna proba povrata | Redovita proba sa zapisnikom. | planirano | `docs/ductus/backend/baza-i-pogon.md` §4.7 |
| RPO i RTO | Ciljevi nisu izmjereni. RTO od 4 sata je cilj, ne tvrdnja. Izmjereno: **[UPIŠI: RPO i RTO nakon probe]**. | planirano | `docs/ductus/backend/baza-i-pogon.md` §4.7; `docs/plan/POGON-PROBA-POVRATA.md` |
| Migracije samo unaprijed | Migracije se pokreću pod zaključavanjem, jedna po jedna. Proces ne prima promet dok migracije nisu gotove. | izgrađeno | `Institution_server: scripts/db/migrate-locked.ts`, `docs/OPERATIONS.md` §1 i §4 |

## 7. Pristup osoblja

| Mjera | Opis | Stanje | Dokaz |
| --- | --- | --- | --- |
| Operater ne vidi sadržaj radova | Pravilo: operater usluge po zadanom nema uvid u tekst radova (D-172). | odluka | `docs/ductus/DECISIONS.md` (D-172, dopuna D-305) |
| Popis operatera | Operatorske rute prima samo račun s popisa operatera. Po zadanom nitko nije na popisu. Tko je na popisu: **[UPIŠI: uloge s pristupom, bez imena u javnoj verziji]**. | izgrađeno (kod); popis **[UPIŠI: provjeriti]** | `Institution_server: server/http/README.md` |
| Trag svake operatorske radnje | Vidi poglavlje 4. | planirano (kod postoji) | `Institution_server: server/log/operator-audit.ts` |
| Pristup produkcijskoj bazi i poslužitelju | Tko ima račun kod dobavljača i s kojim pravima: **[UPIŠI: uloge i broj osoba]**. Drugi faktor na tim računima: **[UPIŠI: provjeriti]**. | **[UPIŠI: provjeriti]** | **[UPIŠI: popis pristupa]** |
| Pristup ključevima potpisa | Pravo na KMS ograničeno na potpisivanje. Tablica ključeva s opozivom i postupak rotacije. | planirano (prije pilota) | `docs/ductus/SECURITY.md` |
| Automatizirani alati ne diraju produkciju | Migracije i povrat ne pokreću se na produkciji iz razvojnih alata. Alat za probu povrata odbija metu koja nije lokalna. | izgrađeno | `Institution_server: docs/OPERATIONS.md` §4, `scripts/operations/restore-drill/README.md` |
| Povjerljivost i obuka osoblja | Izjave o povjerljivosti i upute za osobe s pristupom: **[UPIŠI: postoji li i od kada]**. | **[UPIŠI: provjeriti]** · **[PRAVNIK]** | **[UPIŠI: provjeriti]** |
| Pregled prava pristupa | Redoviti pregled tko ima pristup. Učestalost i zadnji pregled: **[UPIŠI: datum]**. | **[UPIŠI: provjeriti]** | **[UPIŠI: provjeriti]** |

## 8. Razvoj i pregled koda

| Mjera | Opis | Stanje | Dokaz |
| --- | --- | --- | --- |
| CI na svakom PR-u | Provjera tipova, lint, format, jedinični i integracijski testovi, pgTAP u sve tri baze, čuvar ugovora API-ja. Jedan zbirni status `ci-ok`. | izgrađeno | `Institution_server: .github/workflows/ci.yml`; `.github/workflows/ci-ok.yml` |
| Testovi web aplikacije | Build, funkcionalni testovi u pregledniku, pristupačnost (axe), provjera tipova. | izgrađeno | `Institution_front_web_chrome: .github/workflows/ci.yml` |
| Razina rizika po putanji | Promjene u prijavi, sesijama, bazi, migracijama i CI-ju automatski su „kritične” i traže neovisan pregled. | izgrađeno | `Institution_server: scripts/engineering/risk-floor.ts`, `.github/workflows/engineering-gate.yml`; `.github/workflows/engineering-gate.yml` |
| Vlasništvo kritičnih putanja | `CODEOWNERS` navodi vlasnike. Prisila kroz zaštitu grane: **[UPIŠI: provjeriti]**. | izgrađeno (datoteka) | `Institution_server: .github/CODEOWNERS`; `Institution_front_web_chrome: .github/CODEOWNERS` |
| Zaštita glavne grane | Spajanje samo uz zeleni `ci-ok`. Trenutne postavke: **[UPIŠI: provjeriti]**. | **[UPIŠI: provjeriti]** | `docs/ductus/SECURITY.md`; **[UPIŠI: postavka repozitorija]** |
| Akcije CI-ja vezane na SHA | Vanjske akcije pozivaju se točnim SHA-om, ne oznakom. | izgrađeno | `Institution_server: .github/workflows/ci.yml` |
| Testovi bez stvarnih podataka | U testovima su samo izmišljene ustanove i osobe. | izgrađeno (pravilo i alat probe) | `Institution_server: CLAUDE.md`, `scripts/operations/restore-drill/README.md`; `docs/pravno/ugovor-o-obradi-dpa.md` (Prilog 2) |
| Produkcijski build bez izvornih mapa | CI gradi produkcijski paket bez `source map` datoteka. | izgrađeno | `Institution_server: .github/workflows/ci.yml` |

## 9. Upravljanje ranjivostima

| Mjera | Opis | Stanje | Dokaz |
| --- | --- | --- | --- |
| Tjedna ažuriranja ovisnosti | Dependabot tjedno otvara PR-ove za pakete i akcije. Ništa se ne spaja samo. | izgrađeno | `Institution_server: .github/dependabot.yml`; `Institution_front_web_chrome: .github/dependabot.yml` |
| Popis sastavnica (SBOM) | CI iz zaključanih produkcijskih ovisnosti radi SBOM (CycloneDX). | izgrađeno | `Institution_server: .github/workflows/ci.yml` |
| Traženje tajni u povijesti | Zajednički tijek pretražuje cijelu povijest repozitorija. Poziv iz repozitorija poslužitelja i weba: **[UPIŠI: provjeriti]**. | **[UPIŠI: provjeriti]** | `.github/workflows/secret-scan.yml` |
| Pregled novih ovisnosti | Zajednički tijek ruši PR koji dodaje ovisnost s poznatom ranjivošću. Poziv iz repozitorija: **[UPIŠI: provjeriti]**. | **[UPIŠI: provjeriti]** | `.github/workflows/dependency-review.yml` |
| Pretraga poznatih ranjivosti | Zajednički tijek provjerava sve zaključane ovisnosti. Poziv iz repozitorija: **[UPIŠI: provjeriti]**. | **[UPIŠI: provjeriti]** | `.github/workflows/osv-scan.yml` |
| Adresa za prijavu propusta | Propust se prijavljuje e-poštom, ne javnim issueom. | izgrađeno | `Institution_front_web_chrome: SECURITY.md` |
| Postupak s nalazima | Sigurnosni nalazi vode se u privatnom repozitoriju operatera. Trijaža u 24 sata. Popravak počinje testom koji pada. Tko je našao, ne pregledava vlastiti nalaz. | odluka (postupak) | `docs/ductus/SECURITY.md` §7 |
| Neovisno testiranje (pen-test) | Vanjski pregled prije pilota: **[UPIŠI: izvođač i datum]**. | planirano | `docs/pravno/dpia-ulaz-za-fakultet.md` |
| Rokovi za zakrpe | Rok po težini ranjivosti: **[UPIŠI: rokovi]**. | **[UPIŠI: provjeriti]** | **[UPIŠI: provjeriti]** |

## 10. Nadzor i incidenti

| Mjera | Opis | Stanje | Dokaz |
| --- | --- | --- | --- |
| Živost i spremnost | Rute živosti i spremnosti. Odgovor nosi samo zatvorene riječi, nikad poruku ni adresu. | izgrađeno | `Institution_server: docs/OPERATIONS.md` §1 |
| Odbijanje neispravne okoline | Proces se ne pokreće s neispravnim postavkama. | izgrađeno | `Institution_server: docs/OPERATIONS.md` §2 |
| Uzbune i statusna stranica | Uzbune iz vlastitih provjera i javni status. | planirano | `Institution_server: docs/OPERATIONS.md` §5; `docs/ops/NADZOR-PRIJEDLOG.md` |
| Postupak incidenta i obavijest voditelju | Rok obavijesti fakultetu o povredi: **[UPIŠI: rok u satima]** · **[PRAVNIK]**. | prijedlog | `docs/pravno/postupak-povreda-podataka.md`; [ugovor o obradi](ugovor-o-obradi-dpa.md) (čl. 5.) |

## 11. Polja za popunjavanje

| Polje | Tko popunjava |
| --- | --- |
| Konačni dobavljač poslužitelja, baze i pohrane; regije | Daniel |
| TLS (verzija, certifikat), šifriranje u mirovanju, veza aplikacija–baza | Daniel, iz postavki dobavljača |
| KMS uključen u produkciji; pravi spremnik dokaza | Daniel |
| Poveznice na zapise POGON-OFFSITE-ODLUKA i POGON-KLJUC-ODLUKA | Daniel |
| Čuvari `age` ključeva (uloge), dobavljač i regija kopija izvan poslužitelja | Daniel |
| PITR: uključenost i dubina | Daniel |
| Datum prve probe povrata; izmjereni RPO i RTO | Daniel |
| Uloge i broj osoba s pristupom produkciji; drugi faktor | Daniel |
| Postavke zaštite grane i pozivi zajedničkih sigurnosnih tijekova | Daniel |
| Izjave o povjerljivosti, obuka, pregled prava pristupa | Daniel · **[PRAVNIK]** |
| Pen-test, rokovi za zakrpe, rok obavijesti o povredi | Daniel · fakultet · **[PRAVNIK]** |
| Datum sljedećeg pregleda ovog dokumenta | **[UPIŠI: datum]** |

## 12. Izvori činjenica

`docs/ductus/SECURITY.md`; `docs/ductus/backend/baza-i-pogon.md` §4.7 do §4.9; `docs/ductus/DECISIONS.md` (D-09, D-30, D-71, D-91, D-92, D-93, D-172); `docs/plan/POGON-PROBA-POVRATA.md`; `docs/pravno/ugovor-o-obradi-dpa.md`; `docs/pravno/dpia-ulaz-za-fakultet.md`; zajednički tijekovi u `.github/workflows/`.

Kod poslužitelja provjeren je čitanjem na stanju od 29. 11. 2026., kod web aplikacije na stanju od 11. 12. 2026. Putanje iz stupca Dokaz, poglavlja 5 i 6 te trag operatorskih radnji provjereni su na glavnoj grani 11. 12. 2026. Stanja „izgrađeno” treba ponovno provjeriti na svježoj glavnoj grani prije potpisa. Mjere se mijenjaju s kodom; kod je mjerodavan, ovaj dokument ga samo sažima.
