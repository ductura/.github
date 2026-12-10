# Politika privatnosti usluge Ductura (predložak)

> **PREDLOŽAK, nije pravni savjet.** Polja označena **[UPIŠI]** popunjava Daniel ili fakultet prije objave. Polja **[PRAVNIK]** čekaju pravno mišljenje. Tekst opisuje što sustav radi prema repozitoriju (Institution_server, Institution_front_web_chrome) i `docs/ductus`, i ne obećava ništa što nije izgrađeno. Bez osobnih podataka, ključeva i adresa baza. Nadopunjuje `docs/pravo/POLITIKA-PRIVATNOSTI.md` (radni nacrt s otvorenim pitanjima); ovaj dokument je tekst namijenjen korisnicima.
>
> Verzija: **[UPIŠI: broj verzije]** · Na snazi od: **[UPIŠI: datum]** · Stanje činjenica: 10. 12. 2026.

Hrvatska verzija je u odjeljcima 1 do 12. Engleska verzija je zaseban odjeljak (English version) na kraju dokumenta.

---

## 1. Za koga je ova politika i što je Ductura

Ova politika vrijedi za studente i nastavnike (mentore) koji koriste uslugu Ductura za pisanje, evidenciju nastanka i predaju radova. Piše se jasnim jezikom: što prikupljamo, zašto, tko to vidi, koliko dugo čuvamo i što možete zatražiti.

Prijava u Ducturu je isključivo preko sustava **AAI@EduHr**. Ductura ne traži ni ne ssprema vašu lozinku.

## 2. Tko je tko (voditelj i izvršitelj)

| Uloga | Tko | Podaci |
| --- | --- | --- |
| Voditelj obrade | Fakultet: **[UPIŠI: naziv, adresa, OIB fakulteta]** | odlučuje o svrsi i načinu obrade |
| Izvršitelj obrade | Operater usluge Ductura: **[UPIŠI: naziv pravne osobe, adresa, OIB]** | obrađuje podatke u ime fakulteta, prema ugovoru o obradi (čl. 28. GDPR-a) |
| Službenik za zaštitu podataka fakulteta | **[UPIŠI: ime, e-pošta, telefon]** | kontakt za sva pitanja o podacima |
| Kontakt operatera usluge | **[UPIŠI: e-pošta za privatnost]** | tehnička pitanja o usluzi |

Raspodjela uloga (fakultet kao voditelj, operater kao izvršitelj) je radni prijedlog i **[PRAVNIK]** je potvrđuje prije objave. Ugovor o obradi s fakultetom: `docs/pravo/UGOVOR-O-OBRADI-FAKULTET.md`.

## 3. Koje podatke obrađujemo i zašto

| Skupina | Podaci | Svrha | Pravna osnova |
| --- | --- | --- | --- |
| Prijava | identifikator iz AAI@EduHr (`hrEduPersonUniqueID`), oznaka ustanove (`hrEduPersonHomeOrg`), ime i prezime, tehnički podaci o sesiji | prijava, odjava, zaštita sesije | **[PRAVNIK]** |
| Nastava | kolegiji, članstvo, uloge, mentorstva, zadaci, pravila fakulteta, obavijesti | organizacija nastave | **[PRAVNIK]** |
| Rad studenta | tekst rada, revizije, kontrolne točke, odsječci evidencije nastanka, potvrde (sažetci/hash) | pisanje i dokaz nastanka rada | **[PRAVNIK]** |
| Predaja i povratna informacija | predani rad, potvrda predaje, komentari, zahtjevi za doradu | predaja i ocjena | **[PRAVNIK]** |
| Zapis pristupa | tko je i kada otvorio rad (nastavnik, mentor) | transparentnost prema studentu | **[PRAVNIK]** |
| Tehnički zapisi | događaji prijave i rada sustava, skraćena IP adresa **[UPIŠI: potvrditi što se sprema]** | sigurnost i rad sustava | **[PRAVNIK]** |
| Prijava problema | opis problema i tehnički kontekst, bez teksta rada | podrška | **[PRAVNIK]** |
| AI pomoćnik (kad je uključen) | odlomak koji student sam pošalje, izjava o pomoći AI-ja | pomoć pri pisanju | **[PRAVNIK]**; za prave studente isključen dok nema pravnog mišljenja |
| Evaluacija pilota | ankete, razgovori | ocjena pilota | **[PRAVNIK]** |

Ne koristimo podatke za oglašavanje i ne prodajemo ih. Ne preuzimamo OIB ni e-poštu iz AAI@EduHr.

Oznake o izvoru teksta, ritmu unosa i podudaranju s odgovorom AI pomoćnika **nisu dokaz autorstva**, ne blokiraju predaju i ne ulaze u ocjenu.

## 4. AAI@EduHr: koje atribute primamo i zašto

Prijava ide protokolom OpenID Connect (Authorization Code s PKCE-om) prema AAI@EduHr. Atribute smijemo primati samo u opsegu koji je odobren u Registru resursa AAI@EduHr za ovu uslugu **[UPIŠI: datum i broj registracije usluge]**.

| Atribut | Primamo? | Zašto |
| --- | --- | --- |
| `hrEduPersonUniqueID` | da | jedinstveni identitet računa; ne koristi se e-pošta kao identitet |
| `hrEduPersonHomeOrg` | da | odabir ustanove; upis samo za istu ustanovu |
| ime i prezime (`given_name`, `family_name` ili `givenName`, `sn`) | da, samo ako su oba ispravno dostavljena | nastavnik zajedničkog kolegija vidi ime studenta, uz zapis pristupa **[UPIŠI: potvrditi točne nazive atributa nakon registracije]** |
| `hrEduPersonAffiliation` | **[UPIŠI: da/ne]** | predviđeno za potvrdu uloge nastavnika; uloge potvrđuje administrator ustanove |
| e-pošta, OIB, adresa, telefon | ne | nisu potrebni za uslugu |

Srce traži da usluga koja koristi AAI@EduHr objavi politiku privatnosti i da traži samo atribute iz Registra resursa; certificiranje se obnavlja godišnje. Točan tekst važećeg Pravilnika **[UPIŠI: čeka potvrdu Srca, upit aai@srce.hr]**. Ova politika je objava koju Srce traži.

## 5. Tko vidi vaše podatke

Pristup proizlazi iz odnosa, a ne iz uloge: student u kolegiju, nastavnik zadatka, mentor rada. Nastavnik, mentor i administrator ustanove vide samo ono što im taj odnos dopušta. Student vidi tko je i kada otvorio njegov rad (kod anonimne uzajamne recenzije recenzent je prikazan neutralnom ulogom, bez identiteta).

Pružatelji koje koristimo (podizvršitelji) navedeni su u odjeljku 7. Popis i izmjene objavljuju se u ovoj politici **[UPIŠI: način obavijesti o promjeni]**.

## 6. AI pomoćnik

- Pomoćnik je u pilotu **isključen za prave studente** dok fakultet ne potvrdi pravno mišljenje i procjenu učinka. Do tada se koristi samo s izmišljenim podacima.
- Kad je uključen, šalje se **samo odlomak koji student sam odluči poslati**, i poslužiteljske upute. U prompt **ne ulazi identitet iz AAI@EduHr** (ni ime, ni identifikator, ni ustanova). Ostatak rada se ne šalje.
- Pružatelj je **OpenAI** (ugovorna strana: OpenAI Ireland Ltd). Ugovor o obradi podataka (DPA) vrijedi od 1. 1. 2026. Prijenos izvan EU/EEA temelji se na standardnim ugovornim klauzulama (SCC 2021), a ne na okviru EU-SAD (DPF).
- Preporuka prije pilota: uključiti EU rezidentnost API-ja (projekt u regiji EU). Postavku računa radi Daniel **[UPIŠI: datum uključivanja]**. Regionalna pohrana ne znači nužno i regionalnu obradu; stvarni opseg **[PRAVNIK]**.
- Odluka je li tok „student s vlastitim računom” ili „API projekt operatera” još nije potvrđena; ovaj tekst opisuje projekt operatera **[UPIŠI: potvrditi]**.
- Naš zapis prijenosa nosi samo sažetak (hash), ne sadržaj razgovora. Zapis pomoćnika i izjava o pomoći AI-ja: rok **[UPIŠI: odluka Q-10]**.
- Pravni status DPF-a: Opći sud EU potvrdio ga je 3. 9. 2025. (T-553/23), žalba (C-703/25 P) je u tijeku. Zato se oslanjamo na SCC.

## 7. Podizvršitelji i prijenos izvan EU

| Subjekt | Namjena | Lokacija | Status |
| --- | --- | --- | --- |
| **[UPIŠI: hosting poslužitelja i baze]** (planirano: Render, Frankfurt) | poslužitelj i baza | **[UPIŠI]** | DPA **[UPIŠI]** |
| **[UPIŠI: hosting fronta]** (planirano: Vercel) | web aplikacija | **[UPIŠI]** | DPA **[UPIŠI]** |
| **[UPIŠI: pohrana objekata]** | odsječci evidencije | **[UPIŠI]** | nije izabrano |
| AWS KMS (eu-central-1), ako se uvede | potpis potvrda (samo prefiksirani digest) | EU | planirano |
| OpenAI Ireland Ltd | odgovori AI pomoćnika, samo kad je uključen | EU projekt (uz uvjete iz odjeljka 6); prijenos SCC 2021 | uvjetno, čeka pravno mišljenje |

AAI@EduHr (Srce) je izvor identiteta, a ne naš izvršitelj; ulogu Srca **[PRAVNIK]** potvrđuje.

## 8. Rokovi čuvanja

Potvrđeni rokovi: sesije se brišu **30 dana nakon završetka**; izvozni paket vaših podataka vrijedi **24 sata**. Ostali rokovi nisu još odlučeni i ne objavljujemo ih prije odluke:

| Podatak | Rok |
| --- | --- |
| revizije dokumenta | **[UPIŠI]** (prijedlog: do kraja akademske godine) |
| predani rad, komentari, dorade | **[UPIŠI]** (prema pravilniku fakulteta) |
| zapis pristupa radu | **[UPIŠI]** |
| hash i potvrde predaje | **[UPIŠI]** (ne brišu se automatski; **[PRAVNIK]** ocjenjuje jesu li osobni podatak) |
| izjava o AI-ju i zapis pomoćnika | **[UPIŠI]** |
| ankete pilota | **[UPIŠI]** (prijedlog: do kraja evaluacije) |
| sigurnosne kopije | **[UPIŠI]** (izbrisani podatak može ostati u kopijama do isteka njihova roka) |

Pojedinosti: `docs/pravo/ROKOVI-CUVANJA.md`.

## 9. Kolačići i lokalna pohrana

Koristimo samo nužne kolačiće (stanje prijave tijekom prelaska na AAI@EduHr, znak izričite odjave i sesija), bez oglašavanja, praćenja i analitike trećih strana. Tekst rada dok se ne sinkronizira privremeno stoji u pregledniku (lokalni dnevnik) i briše se pri odjavi. Pojedinosti: `docs/pravo/KOLACICI.md`.

## 10. Vaša prava

Imate pravo na pristup, ispravak, brisanje, ograničenje obrade, prigovor i prenosivost (čl. 15. do 22. GDPR-a). U aplikaciji možete zatražiti izvozni paket svojih podataka (poveznica vrijedi 24 sata). Zahtjev možete podnijeti službeniku za zaštitu podataka fakulteta (odjeljak 2) ili na **[UPIŠI: e-pošta]**. Odgovaramo u roku od **[UPIŠI: rok, GDPR zadano jedan mjesec]**. Nema automatiziranih odluka o vama: oznake i usporedbe su savjetodavne i nikad ne određuju ocjenu.

## 11. Pritužba nadzornom tijelu

Možete se obratiti **Agenciji za zaštitu osobnih podataka (AZOP)**, Zagreb, azop.hr **[UPIŠI: provjeriti adresu i kontakt]**. Pri tumačenju obrade u visokom obrazovanju uzimamo u obzir Odluku AZOP-a KLASA 004-04/18-01/01 od 21. 12. 2018. (točke 1, 7 i 10).

## 12. Izmjene ove politike

Nove verzije objavljujemo na **[UPIŠI: adresa stranice]**, s datumom i verzijom. O bitnim promjenama obavještavamo korisnike u aplikaciji.

---

# English version

> **TEMPLATE, not legal advice.** Fields marked **[FILL IN]** are completed by the owner or the faculty before publication; **[LEGAL]** items await legal review. Croatian is the authoritative version until legal review decides otherwise.

## 1. Scope

This policy applies to students and teachers (mentors) who use Ductura to write, document the origin of, and submit academic work. Sign-in is exclusively through **AAI@EduHr**. Ductura never receives or stores your password.

## 2. Controller and processor

| Role | Who |
| --- | --- |
| Controller | The faculty: **[FILL IN: name, address, tax ID]** |
| Processor | Service operator: **[FILL IN: legal entity, address, tax ID]**, acting under a data processing agreement (Art. 28 GDPR) |
| Faculty Data Protection Officer | **[FILL IN: name, email, phone]** |
| Operator privacy contact | **[FILL IN: email]** |

The controller/processor split is a working proposal confirmed by **[LEGAL]** before publication.

## 3. Data and purposes

- **Sign-in:** AAI@EduHr unique identifier (`hrEduPersonUniqueID`), home organisation (`hrEduPersonHomeOrg`), first and last name, session data. Purpose: sign-in and session security. We do not receive your email or national ID number (OIB).
- **Teaching:** courses, membership, roles, mentorships, assignments, faculty rules, notices.
- **Student work:** text, revisions, checkpoints, origin-evidence segments, receipts (hashes). Purpose: writing and evidence of how the work came about.
- **Submission and feedback:** submitted work, submission receipt, comments, revision requests.
- **Access log:** who opened a work and when, shown to the student for transparency.
- **Technical logs and problem reports:** for security and support, without the text of the work.
- **AI assistant (when enabled) and pilot evaluation:** see below.

Legal basis for each group: **[LEGAL]**. We do not use data for advertising and do not sell it. Indicators about text origin, typing rhythm, or similarity with assistant output are **not proof of authorship**, never block a submission and never enter a grade.

## 4. AAI@EduHr attributes

We request only attributes approved for this service in the AAI@EduHr Resource Registry **[FILL IN: registration date/number]**: `hrEduPersonUniqueID` (account identity), `hrEduPersonHomeOrg` (institution selection), first/last name (shown to the teacher of a shared course, with an access log entry), and `hrEduPersonAffiliation` **[FILL IN: yes/no]** (to confirm teacher role). We do not request email, national ID, address or phone.

## 5. Who sees your data

Access follows relationships (student in a course, teacher of an assignment, mentor of a work), not roles alone. In anonymous peer review the reviewer is shown only by a neutral role.

## 6. AI assistant

The assistant is **disabled for real students** until the faculty confirms the legal opinion and impact assessment. When enabled, only the passage the student chooses to send, plus server instructions, goes to the provider; **no AAI@EduHr identity is included in the prompt**. The provider is OpenAI Ireland Ltd (Data Processing Addendum in force from 1 January 2026). Transfers outside the EU/EEA rely on the 2021 Standard Contractual Clauses, not on the EU-US Data Privacy Framework. We recommend EU data residency for the API project before the pilot **[FILL IN: date enabled]**. Our transfer record keeps only a hash, not the conversation. The EU-US framework was upheld by the EU General Court on 3 September 2025 (T-553/23); an appeal (C-703/25 P) is pending.

## 7. Sub-processors

Hosting, storage and AI provider as listed in the Croatian section 7: **[FILL IN]**. AAI@EduHr (Srce) is the identity source, not our processor **[LEGAL]**.

## 8. Retention

Confirmed: sessions are deleted 30 days after they end; the data export package link is valid for 24 hours. Other periods are not yet decided and will be stated here once they are: **[FILL IN]**. Deleted data may remain in backups until the backup period ends.

## 9. Cookies

Only strictly necessary cookies (sign-in state, explicit sign-out marker, session). No advertising, tracking or third-party analytics. Unsynchronised text is kept temporarily in your browser and removed on sign-out.

## 10. Your rights

Access, rectification, erasure, restriction, objection and portability (Arts. 15 to 22 GDPR). You can request an export package in the application. Contact the faculty DPO (section 2) or **[FILL IN: email]**; we reply within **[FILL IN: period, default one month]**. No decisions about you are made solely by automated means.

## 11. Complaints

You may lodge a complaint with the Croatian Personal Data Protection Agency (AZOP), azop.hr **[FILL IN: verify contact details]**.

## 12. Changes

New versions are published at **[FILL IN: URL]** with date and version number; material changes are announced in the application.
