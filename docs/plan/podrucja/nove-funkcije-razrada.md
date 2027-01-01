# Nove funkcije: popisi za odluku i Danielove odluke

Prilog planu [poslije-pilota.md](poslije-pilota.md) i područjima na koja se pojedina stavka odnosi. Prijenos cijelog teksta iz `NOVE-FUNKCIJE.md` i `NOVE-FUNKCIJE-2.md` (promijenjene su samo razine naslova i relativne poveznice). Što ide u pilot, a što nakon njega, određuju odluke u tekstu i [PLAN.md](../PLAN.md).

## Iz NOVE-FUNKCIJE.md

Danielova odluka 23. 11. 2026. („Može da”): uz paritet s prototipom detaljno pregledati može li svaki dio aplikacije dobiti dodatne funkcije, dio po dio.

### Pravila

- Pregled je samo dokumentacija (`docs/nalazi/nove-funkcije-<dio>.md` u Institution_front_web_chrome); kod se ne mijenja.
- Gradnja nekog dijela čeka da paritet tog dijela bude zatvoren (V3-VIZ, uvjet 6).
- Prototip ostaje izvor istine. Prijedlog koji Daniel stavi „za pilot” najprije ulazi u prototip i INVENTAR, tek onda postaje zadatak u redu.
- Rok funkcija pilota (15. 1. 2027.) se ne pomiče zbog novih funkcija; što ne stane, ide „nakon pilota”.
- Server se ne izmišlja: prijedlog koji traži novo API polje to izričito navodi.

### Dijelovi i redoslijed

| # | Dio | Zadatak | Stanje |
| --- | --- | --- | --- |
| 1 | Student: zadaci, obavijesti, upis | NF-1 | Odlučeno 23. 11. |
| 2 | Radni prostor i editor | NF-2 | Odlučeno 23. 11. |
| 3 | Predaja i potvrda | NF-3 | Odlučeno 23. 11. |
| 4 | Nastavnik: kolegiji i zadaci | NF-4 | Odlučeno 23. 11. |
| 5 | Nastavnik: pregled rada, sažetak, karta podrijetla, reprodukcija | NF-5 | Odlučeno 23. 11. |
| 6 | Mentorstvo i konzultacije | NF-6 | Odlučeno 23. 11. |
| 7 | Operater i administracija | NF-7 | Odlučeno 23. 11. |

Dijelovi idu jedan po jedan, da Daniel svaki pročita i odluči prije sljedećeg.

### Sadržaj svakog pregleda

1. Što korisnik u tom dijelu radi od početka do kraja (koraci, ekrani, stanja), prema prototipu, INVENTAR-u i aplikaciji danas.
2. Gdje zapinje: suvišni koraci, nejasna stanja, pristupačnost, rad na mobitelu, greške i oporavak.
3. Što nude slični alati (opisno, bez kopiranja tuđeg izgleda) i što traže pilot, privatnost i pravila o AI izjavi.
4. Numerirani prijedlozi: opis, korist, veličina (S/M/L), rizik, treba li server, dodiruje li prototip.
5. Popis za Danielovu odluku: svaka stavka „za pilot”, „nakon pilota” ili „ne”.

### Nakon pregleda

Orkestrator Danielove odluke upisuje u ovaj dokument; stavke „za pilot” idu najprije kao izmjena prototipa i INVENTAR-a, zatim kao zadaci u redu. Sljedeći dio kreće kad Daniel odluči o prethodnom.

### Odluke

#### NF-1, student (23. 11. 2026.)

Pregled: `docs/nalazi/nove-funkcije-1-student-zadaci.md` (WEB #551). Daniel: „Ja bih sve u pilot.”

Svih 17 prijedloga (P-1 … P-17) ide u pilot, uključivo i one koje je pregled preporučio za „nakon pilota” (P-2, P-5, P-6, P-7, P-14, P-16).

Daniel 23. 11. („1. A 2. Da, neka uđe u pilot.”):

- P-9: varijanta (a). Prije potvrde ništa se ne bilježi; automatski `notice-read` pri učitavanju se uklanja, kao u prototipu.
- P-17 (obavijest e-poštom ili push) ulazi u pilot. Time Daniel mijenja odluku 2147 za ovaj kanal; izvedba ide kroz pregled privatnosti (sadržaj obavijesti bez osobnih podataka iz rada, pristanak i odjava).

Otvoreno prije gradnje:

- P-6 i P-16 traže serverske zadatke (`submittedAt`, nova ruta za verzije obavijesti); P-1 i P-2 traže provjeru stvara li server zapise `deadline_reminder` i `assignment_version`.
- P-7 (povijest produljenja s razlogom) ide kroz pravni pregled teksta.

Redoslijed: najprije izmjene prototipa i INVENTAR-a za studenta, zatim zadaci u redu; gradnja čeka zatvaranje pariteta studenta (PAR2-S).

#### NF-2, radni prostor i editor (23. 11. 2026.)

Pregled: `docs/nalazi/nove-funkcije-2-radni-prostor-editor.md` (WEB #555). Daniel: „Sve u pilot. 1. Da 2. Da 3. Uz prvi rad 4. Da 5. U pilotu”.

Svih 26 prijedloga (P-1 … P-26) ide u pilot, uključivo i one koje je pregled preporučio za „nakon pilota”: P-12 (izjava o AI-ju kao dijalog u editoru, odluka 2165), P-3 u cijelosti (odluka o sukobu verzija u sučelju, ne samo tekst), P-19 (uvoz DOCX/PDF), P-24 (stilovi citiranja po ustanovi), P-25 (tablica, slika, formula; shema v4) i P-26 (poruka o drugom uređaju).

Odgovori na pitanja pregleda:

1. ~~Asistent (OC-1) je u pilotu isključen.~~ **Promijenjeno 23. 11. uz NF-4:** asistent u pilotu radi (vidi odjeljak NF-4). Kartica Asistent (P-9, P-10) uz pomoćnika i dalje prikazuje pravila uporabe alata iz zadatka.
2. Numerirani popis (G-6) ulazi u pilot; ne čeka shemu v3.
3. Vodič „Prvi koraci” (P-20) prikazuje se uz prvi rad.
4. „Predaja rada” i prebacivač lista u zaglavlju editora (WEB-23) su potvrđeni i upisuju se u INVENTAR-editor §1.2.
5. Zapisnik konzultacija i „Dokle sam stao” ulaze u pilot; pojedinosti (privatni ili zajednički zapis) dolaze s NF-6.

Otvoreno prije gradnje:

- Serverske rute: sukob verzija (P-3), zatražene potvrde i izvori za studenta (P-8), dohvat DOI/ISBN (P-7), stanje izjave s poslužitelja (P-11); provjeru radi orkestrator, a nedostajuće rute postaju SRV zadaci.
- P-25 (shema v4) i P-19 (uvoz) su velike stavke; ako ugroze rok 15. 1. 2027., orkestrator to javlja Danielu prije nego što ih odgodi.

Redoslijed: najprije izmjene prototipa i INVENTAR-a za editor (NF-2-PROTO), zatim zadaci u redu; gradnja čeka zatvaranje pariteta editora (PAR2-E).

#### NF-3, predaja i potvrda (23. 11. 2026.)

Pregled: `docs/nalazi/nove-funkcije-3-predaja.md` (WEB #557). Daniel: „Sve u pilot. 1 Pdf s kodom 2. Pilot 3. Da, ali nastavnik smije odobriti iznimno.”

Svih 21 prijedlog (PR-1 … PR-21) ide u pilot, uključivo i one koje je pregled preporučio za „nakon pilota” ili za vlasnikovu odluku: PR-15 (povijest pokušaja), PR-5 (izjava kao dijalog, ide s P-12 iz NF-2), PR-14 (ispravak izjave nakon predaje; tekst ide kroz pravni pregled), PR-20 (pitanje nastavnika uz izjavu) i PR-21 (razgovori uz izjavu, dijalog „Razgovor N”).

Odgovori na pitanja:

1. Na potvrdi predaje student u pilotu dobiva samo PDF s QR kodom; paket za referadu i prenosivi zapis se ne prikazuju studentu.
2. Pitanje nastavnika uz izjavu (R-33, PR-20) ulazi u pilot.
3. Zadatak smije zabraniti predaju nakon roka; nastavnik iznimno smije odobriti kasnu predaju pojedinom studentu.

Otvoreno prije gradnje:

- Server: PR-20 i PR-21 traže ugovor i rute (pitanje nastavnika, prilozi razgovora uz declaration-v1 imaju `maxItems 0`); PR-21 ovisi i o Q-10 (pomoćnik je u pilotu isključen, pa se do odluke prikazuje pošteno prazno stanje). Pravilo „zabrana kasne predaje uz iznimno odobrenje” traži polje zadatka i nastavničku radnju (veza s NF-4 i NF-5). Orkestrator provjerava razlog nemogućeg povlačenja (PR-13), operaciju „pošalji doradu” (PR-16) i oblik `createdAt` kod napomena (PR-6).
- PR-14 i tekst PR-20 idu kroz pravni pregled.

Redoslijed: najprije izmjene prototipa i INVENTAR-a za predaju (NF-3-PROTO), zatim zadaci u redu; gradnja čeka zatvaranje pariteta studenta (PAR2-S, dijelovi C i D).

#### NF-4, nastavnik: kolegiji i zadaci (23. 11. 2026.)

Pregled: `docs/nalazi/nove-funkcije-4-nastavnik-kolegiji-zadaci.md` (WEB #558). Daniel: „1 da 2. asistent u pilotu radi 3. Da 4. Oboje 5. Da 6. Smije isključiti”, zatim „Asistent radi u pilotu i sve stavke NZ idu u pilot”.

Svih 18 prijedloga (NZ-1 … NZ-18) ide u pilot, uključivo NZ-14 (nastavnici i mentori na kolegiju), NZ-15 (pitanje nastavnika uz izjavu) i NZ-9 (obavijest e-poštom ili push, sa slanjem).

Odgovori na pitanja:

1. Obavijest e-poštom (NZ-9, NF-1 P-17) ulazi u pilot. To je iznimka od odluke 2147 („obavijest samo u aplikaciji”) i ide uz DPIA; poruka bez naslova rada i bez rada, student se može odjaviti.
2. **Asistent u pilotu radi.** Ovo mijenja odluku NF-2 br. 1 (OC-1 isključen). Opcija „samo sažimanje” (`aiSummaryOnly`) u obrascu zadatka postaje stvarna postavka. Pružatelja i model bira Daniel (Q-10); orkestrator i pisci ih ne biraju niti imenuju u tekstu.
3. Zabranu predaje nakon roka nastavnik smije mijenjati i nakon objave zadatka (uz dijalog o izmjeni pravila koja su studenti vidjeli, NZ-7).
4. Iznimka kasne predaje: oboje. Varijanta A (produljenje za jednog studenta, postojeći ugovor) odmah, varijanta B (posebna iznimka s vlastitim zapisom) traži server.
5. Produljenje roka nudi se i za zadatak kojem je rok prošao.
6. Nastavnik smije isključiti obaveznu izjavu po zadatku (`teacher.declaration-required.put`).

Otvoreno prije gradnje:

- **Q-10: pružatelj i model asistenta (Daniel).** Do odluke asistent se gradi bez imena pružatelja ili modela.
- Asistent u pilotu mijenja i provedene odluke: NF-2 P-9/P-10 (kartica Asistent u editoru), NF-3 PR-21 (razgovori uz izjavu), NF-1 i NF-3 tekstovi koji kažu „asistent isključen”. Orkestrator otvara dopunu prototipa.
- Server: NZ-4a (polje „predaja nakon roka nije dopuštena”), NZ-5 B (iznimka sa zapisom), NZ-9 (slanje e-pošte, odjava), NZ-15 (pitanje uz izjavu), NZ-12 (skupno čitanje dorada), NZ-8 (potvrda obavijesti po studentu, provjeriti), NZ-3 (obrada `groupIds`, `externalToolsAllowed`, `aiSummaryOnly`, provjeriti).
- NZ-9 i tekst NZ-15 idu kroz pravni pregled i DPIA.

Redoslijed: najprije izmjene prototipa nastavnika i `INVENTAR-nastavnik.md` (NF-4-PROTO) i dopuna asistenta u prototipu editora (ASIST-PROTO), zatim zadaci u redu; gradnja čeka zatvaranje pariteta nastavnika (PAR2-N).

#### NF-5, nastavnik: pregled rada (23. 11. 2026.)

Pregled: `docs/nalazi/nove-funkcije-5-nastavnik-pregled-rada.md` (WEB #562). Daniel: „Sve u pilotu 1. Ostaje u Merlinu 2. Smije ovo prov 3. Da 4. Smije vidjeti ritam pisanja po dijelu teksta 5. Smije s oznamaka podrijetla izvesti i ispisati”.

Svih 15 prijedloga (PG-1 … PG-15) ide u pilot, uključivo PG-2 (karta podrijetla uz tekst rada), PG-9, PG-11 u cijelosti i PG-12.

Odgovori na pitanja:

1. Ocjena ostaje u Merlinu: PG-10 smjer (a), Ductura ne bilježi ocjenu; pregled kaže „Ocjenu upisujete u Merlin”.
2. Nastavnik studentovo objašnjenje čita uz nalaz, u istom prikazu kao student (prva ponuđena mogućnost; Danielov odgovor „Smije ovo prov” orkestrator čita kao „smije, ovo prvo”).
3. Prije pilota otvara se zadatak na poslužitelju za pitanje nastavnika i odgovor studenta uz izjavu (declaration-v1; NF-3 PR-20, NF-4 NZ-15, NF-5 PG-6).
4. Nastavnik smije vidjeti ritam pisanja po dijelu teksta, uz napomenu da je to zapis o unosu, ne o autorstvu; ritam se briše zajedno s radom, a rok čuvanja određuje svaki fakultet (D-338).
5. Pregled s oznakama podrijetla i podudaranja smije se izvesti i ispisati, uz upozorenje da datoteka sadrži tekst rada i ime studenta i uz zapis izvoza u dnevnik pristupa.

Tehnička pitanja (orkestrator provjerava na SRV, ne traže Danielovu odluku): raspon po odsječku za kartu u tekstu (PG-2), sesije u zapisu ili popis „važna mjesta” (PG-5, D-239), čitanje objašnjenja uz nalaz (PG-7), „student je vidio” (PG-9), PDF sažetka i karte (PG-11).

Otvoreno prije gradnje: PG-2, PG-11 i ritam po odsječku idu kroz pravni pregled i DPIA; tekstovi kroz skener zabranjenih izraza (PG-14).

Redoslijed: NF-5-PROTO (prototip nastavnika i `INVENTAR-nastavnik.md`, nakon NF-4-PROTO jer dijele datoteke), SRV zadatak za pitanje uz izjavu, zatim zadaci u redu; gradnja čeka PAR2-N.

#### NF-6, mentorstvo i konzultacije (23. 11. 2026.)

Pregled: `docs/nalazi/nove-funkcije-6-mentorstvo-konzultacije.md` (WEB #564). Daniel: „1 samo mentor, student čita 2. Unutar Ducture 3. Nisam siguran još, zašto je to bitno? 4. Mentorstvo otvara nastavnik 5. Da 6. Smije 7. Jesu 8. I na drugom računalu. Inače, sve u pilot”.

Svih 17 prijedloga (MK-1 … MK-17) ide u pilot, uključivo MK-12 (obrasci i suglasnost) i MK-14 (nakon predaje i obrana), uz ograničenja iz odgovora.

Odgovori na pitanja:

1. Zapisnik konzultacija piše i dopunjuje samo mentor; student ga čita. MK-5 u pilotu: dogovoreni zadaci i dopune koje upisuje mentor; student ne započinje zapis i nema „Potvrđujem” / „Imam primjedbu” (prototip `mentor2.js` se usklađuje).
2. Obrasci fakulteta i suglasnost mentora za predaju vode se unutar Ducture (MK-12); treba SRV ugovor i pravni pregled; „izvornost” samo kao naziv službenog obrasca.
3. Broj mentorstava u pilotu još nije poznat. Nije blokirajuće: utječe samo na redoslijed (MK-11 „Moji studenti” i MK-14 korisniji su kad je mentorstava više) i na veličinu scenarija za provjeru (MK-16).
4. Mentorstvo otvara nastavnik; student ne traži mentora kroz Ducturu, nego vidi odluku i mentora (MK-7 se mijenja: ulaz za nastavnika, obavijest studentu; postojeći `MentorshipRequestPage` za studenta nije u pilotu).
5. Kriteriji ocjene smiju stajati u kartici Mentor kao rubrika bez broja, vidljiva studentu (uz NF-5: ocjena ostaje u Merlinu).
6. Student smije uz zahtjev za termin priložiti pripremu (što je mijenjao, riješeni komentari), uz napomenu „zapis o unosu, ne o autorstvu” (MK-10).
7. Kratke poruke mentor–student (`work.messages`) su u pilotu, uz značku „novo”.
8. „Poruka sebi” i „Dokle sam stao” moraju biti dostupni i na drugom računalu: pohrana na poslužitelju (MK-9), uz brisanje na zahtjev studenta; vidi ih samo student.

Server (SRV zadaci): nastavnik otvara mentorstvo i obavijest studentu; termin: tema, povlačenje, odbijanje, otkazivanje; prilog pripreme uz termin; dogovoreni zadaci u zapisniku (piše mentor); obrasci fakulteta i suglasnost mentora; stanja nakon predaje i obrane; poruka sebi i „Dokle sam stao” na poslužitelju; agregat „Moji studenti”; „student je vidio” (dijeli se s NF-5 PG-9).

Otvoreno prije gradnje: MK-12 i MK-14 kroz pravni pregled; tekstovi kroz skener zabranjenih izraza (MK-17).

Redoslijed: NF-6-PROTO (nakon NF-5-PROTO), SRV zadaci za mentorstvo; gradnja čeka PAR2-N.

Dopuna 24. 11. 2026. (pregled SRV #668, Daniel: „Oboje je dobro da”):

- Mentor i administrator smiju studentu postaviti obrazac na „predan”, uključujući službeni obrazac izjave o izvornosti; promjena se bilježi s tim tko ju je napravio.
- Kad mentorstvo završi, obrasce, suglasnost i faze čita samo administrator fakulteta; student i mentor ih više ne vide.

Dopuna 24. 11. 2026. (pregled SRV #667, Daniel: „1 da”): zapisnik konzultacija i dopune piše samo mentor za sve radove, ne samo u mentorstvu; student zapisnik samo čita.

Dopuna 24. 11. 2026. (pregled SRV #669, Daniel: „1. Da 2. Treba šifrirati da”):

- „Student je vidio” bilježi samo prvo otvaranje stavke, bez trajanja i bez rangiranja. To je u skladu s pravilom „bez praćenja po osobi”.
- Tekst „Poruke sebi” šifrira se na studentovu uređaju. Poslužitelj i baza čuvaju samo šifrirani tekst, pa ga ne može pročitati ni operater, ni netko s izravnim pristupom bazi ili backupu. Poruka mora ostati dostupna i na drugom računalu (točka 8), pa prije gradnje treba prijedlog kako student dolazi do ključa na drugom uređaju; ključ ne smije biti na poslužitelju u čitljivom obliku. „Dokle sam stao” (mjesto u radu) ostaje nešifriran.

#### NF-7, operater i administracija (23. 11. 2026.)

Pregled: `docs/nalazi/nove-funkcije-7-operater-administracija.md` (WEB #568). Daniel: „1. zaslon u pilotu da 2. Da 3. Treba uvoz popisa iz Merlina ili ISVU, ali neka kod opcija ostane 4. Za pilot da 5. Treba riješiti prije da 6. Da 7. Ručna obavijest 8. Neka uđe, probleme riješava ovisno o pitanjju”.

Odgovori na pitanja:

1. Operater dobiva zaslon u aplikaciji u pilotu (OA-1): ruta za mjerila pilota s postojećom komponentom; uloga `network_engineer` više ne završava na „Račun bez uloge”.
2. Brisanje i ispravak podataka u pilotu idu izvan aplikacije, uz statičnu uputu „Moja prava” u pomoći (OA-5, za pilot). Zaslon za zahtjeve ispitanika (OA-4) dolazi nakon pravnog mišljenja i DPIA (nakon pilota).
3. Uvoz popisa studenata iz Merlina ili ISVU-a ulazi u pilot (OA-10), uz pregled prije potvrde; upis kodom ostaje kao druga mogućnost. Format datoteke se ne izmišlja: treba primjer izvoza (izmišljeni podaci) i SRV ugovor.
4. Dnevnik radnji administratora i operatera ulazi u pilot (OA-3): samo čitanje, bez osobnih podataka studenata.
5. Rokovi čuvanja za vrste podataka gdje piše „Rok još nije određen” moraju biti određeni prije početka pilota. Rokove određuje fakultet (Daniel, 23. 11.: „1. Fakultet”).
6. Asistent na razini fakulteta: prekidač ostaje u konfiguraciji (OC-1), administrator ga samo vidi (OA-9, za pilot); pružatelj i model se ne imenuju.
7. Obavijest o prekidu u pilotu je ručna, uz javnu stranicu stanja; operater ne upisuje poruku u aplikaciji (OA-8 nakon pilota).
8. Popis prijava problema ulazi u pilot (OA-7). Tko rješava ovisi o vrsti prijave: prijava se usmjerava po kategoriji (npr. tehnički problem operateru, pitanje o kolegiju ili zadatku nastavniku, račun i uloge administratoru fakulteta), uz stanje „zaprimljeno/riješeno”.

Ostale stavke, po preporuci pregleda, Daniel potvrdio 23. 11. („2. Da”): OA-2 „Postavke fakulteta”, OA-6 stanje zahtjeva izvoza bez duplikata i OA-12 isti obrazac zaslona administracije za pilot; OA-11 nova akademska godina nakon pilota. Ne gradi se: kvota 50/100/200 i kvačice pružatelja iz prototipa, nadzor po osobi, rangiranje.

Server (SRV zadaci): dnevnik radnji administratora i operatera (čitanje); prijave problema: čitanje, kategorija i usmjeravanje, stanje; uvoz popisa studenata s pregledom prije potvrde; izložiti za čitanje „asistent uključen na fakultetu”; obrasci fakulteta za čitanje; stanja zahtjeva izvoza i upozorenje na dupli zahtjev; što smije `network_engineer` (RLS).

Otvoreno prije gradnje: fakultet određuje rokove čuvanja za vrste podataka bez roka (pitanje 5); tekst „Moja prava” kroz pravni pregled i skener zabranjenih izraza; format izvoza iz Merlina i ISVU-a.

Redoslijed: NF-7-PROTO (skica zaslona operatera i administracije u prototipu, INVENTAR), SRV zadaci za administraciju; gradnja čeka PAR2-N. Svih sedam dijelova pregleda je odlučeno.

### Val 17: rani početak (24. 11. 2026.)

Odluka vlasnika 24. 11. 2026. („Može 2 i 3”): red pisaca za pilot je gotovo prazan (715 od 742 zadatka spojeno, ostatak čeka odluke ili vanjske uvjete), pa se plan proširuje. Prvi ide val 17 iz PLAN-MIGRACIJE.md, „Rubrike, banka komentara i fakultetski predlošci”.

Pravila:

1. Opseg pilota i rok 15. 1. 2027. se ne mijenjaju. Val 17 ide uz pilot i ne smije zaustaviti ni usporiti ništa što pilot traži.
2. Granice iz PLAN-MIGRACIJE.md vrijede doslovno: kriteriji ocjenjivanja vidljivi su studentu prije predaje; komentari nastavnika su ponovno upotrebljivi; predlošci su fakultetski; provjera formata prije predaje proširuje M4 Lektu. Rubrika ne ocjenjuje automatski. Nema rangiranja.
3. Dio vala već postoji: banka komentara (`teacher.comment-bank.*`, web `CommentBank`), radni kriteriji mentora (`teacher-working-criteria`), predložak etapa (`milestone-template`), Lektini profili i stilovi citiranja. Ne gradi se ponovno.
4. Prvi korak je pregled razlike (V17-PREGLED): što od vala 17 postoji na bazama `migracija/kopija-ductus-backend` i `migracija/kopija-ductus-front`, što nedostaje i koji su zadaci potrebni. Rezultat je `docs/nalazi/val17-razlika.md` u Institution_front_web_chrome, s numeriranim zadacima (SRV prije WEB-a, putanje koje se ne preklapaju, veličina S/M/L).
5. Zadaci iz pregleda ulaze u red s ID-jevima `SRV-V17-*` i `WEB-V17-*`, jer su `SRV-17xx` i `WEB-17xx` već zauzeti za pilot. Server dobiva ugovor i rute prije weba. Novo API polje uvijek se izričito navodi.
6. Vrijede sva postojeća pravila: neovisni pregled i zeleni `ci-ok` prije spajanja u migracijske baze, ništa u main bez vlasnikova „Spoji n”, samo izmišljeni podaci u testovima.
7. Vlasnik je istog dana uz val 17 odabrao i valove 19 i 20 (odgovor orkestratoru 24. 11. 2026.). Za njih vrijede ista pravila 1, 4, 5 i 6, s pregledima razlike V19-PREGLED i V20-PREGLED (`docs/nalazi/val19-razlika.md`, `docs/nalazi/val20-razlika.md`) i ID-jevima `SRV-V19-*`, `WEB-V19-*`, `SRV-V20-*`, `WEB-V20-*`.
   - **Val 19:** dnevnik stručne prakse koji mentor potpisuje; grupni rad s doprinosom iz zabilježenih događaja (C-6 a), bez rangiranja i bez sankcija; anonimna recenzija među studentima koju uključuje nastavnik. Samo izmišljeni podaci.
   - **Val 20:** samo dijelovi bez tuđih servisa: font za disleksiju, način čitanja, čitanje naglas kroz Web Speech API (C-14), hrvatski stilovi citiranja na postojećem `domain/citation`. Pravopis, gramatika, Struna te uvoz iz Hrčka i CROSBI-ja čekaju pristanak ili licencu tih servisa i ne grade se.
8. Vlasnik je 25. 11. 2026. odobrio i sve ostale valove („Može, idemo na sve valove”): 13, 14, 15, 16, 18, 21 i 22. Za njih vrijede pravila 1, 4, 5 i 6, s pregledima razlike V<n>-PREGLED (`docs/nalazi/val<n>-razlika.md`) i ID-jevima `SRV-V<n>-*` i `WEB-V<n>-*`. Pisani preduvjeti i dalje vrijede i grade se samo dijelovi bez njih:
   - **Val 15:** bez novog repoa i bez kopiranja koda pod AGPL ili GPL licencom. U postojećim repoima samo ugovor `/api/v1` za analize i web prikaz rezultata na izmišljenim podacima; zaseban servis za izračune otvara se tek uz vlasnikovu odluku.
   - **Val 16:** tema, odobrenje mentora, etape, povjerenstvo i termin obrane. Pohrana u Dabar čeka dogovor sa Srcem i ustanovom i ne gradi se.
   - **Val 18:** upitnici i kvalitativno kodiranje samo s izmišljenim podacima; sa stvarnim ispitanicima tek po DPIA-i.
   - **Val 21:** po područjima, prvo društvene znanosti i STEM; programski zadaci s testovima samo ako izolirano okruženje ne traži novi servis ni račun.
   - **Val 22:** samo sučelje i lažni (mock) ISVU na izmišljenim podacima. Stvarno povezivanje čeka ugovor sa Srcem i ustanovom, DPIA i pravnu osnovu; nikad struganje stranica ni tuđe lozinke.
   K-1 i dalje čeka zasebnu odluku.

## Iz NOVE-FUNKCIJE-2.md

**Odlučeno 24. 12. 2026. (D-340).** Daniel: „Sve ide u pilot.” Upit Srcu o Hrčku nije potreban. Ovo je samo dokument: gradnja počinje kad orkestrator od stavke napravi zadatak, a vidljiva promjena ide prvo u prototip. Oblik stavke je iz [NOVE-FUNKCIJE.md](../NOVE-FUNKCIJE.md).

### 1. Popis za odluku

☒ je Danielova odluka. Stupac „Preporuka” ostaje kao zapis onoga što je bilo predloženo.

| # | Stavka | Veličina | Server | Preporuka | Za pilot | Nakon pilota | Ne |
|---|---|---|---|---|---|---|---|
| 1a | Fakultet vidi samo svoje pravilo o AI-ju; bez pravila ne vidi FPZG-ovo | M | da | **za pilot** | ☒ | ☐ | ☐ |
| 1b | Upis pravila za FOI, ERF, FESB i ostale iz odjeljka 3 | M | ne, samo podaci | nakon pilota | ☒ | ☐ | ☐ |
| 1c | Nastavnik ili mentor odobrava višu razinu za jedan rad | L | da, kritično | nakon pilota | ☒ | ☐ | ☐ |
| 2a | Provjera postojanja literature: spojiti | S | ne, ruta postoji | **za pilot**; prema #2083 već odobreno 24. 12. | ☒ | ☐ | ☐ |
| 2b | Statistika u tablici: spojiti | M | ne | nakon pilota | ☒ | ☐ | ☐ |
| 2c | Kartice za obranu: spojiti u postojeću „Pripremu za obranu” | S | ne | nakon pilota | ☒ | ☐ | ☐ |
| 3 | Klik na citat otvara izvor i najbliže odlomke iz PDF-a | M | ne | nakon pilota | ☒ | ☐ | ☐ |
| 4a | Prijavljena statistika: p-vrijednost i stupnjevi slobode | M | ne | nakon pilota | ☒ | ☐ | ☐ |
| 4b | Zbrojevi u tablicama i tekstu | M | ne | nakon pilota | ☒ | ☐ | ☐ |
| 4c | Hipoteze kroz rad, dopuna postojećeg | S | ne | nakon pilota | ☒ | ☐ | ☐ |
| 5 | Citati i brojevi kojih u novoj verziji nema | M | citati: možda | nakon pilota | ☒ | ☐ | ☐ |
| 6a | Hrčak: upit Srcu o uvjetima, bez koda | S | ne | otpada: Hrčkova pravila već daju odgovor (odjeljak 8) | ☐ | ☐ | ☒ |
| 6b | Hrčak: pretraga iz uređivača | L | da, kritično | nakon pilota, poslije DPIA | ☒ | ☐ | ☐ |

**Rokovi:** odluka je iznimka od pravila da u pilot ne ulazi ništa novo ([PLAN.md](../PLAN.md) §1). Kontrolne točke iz PLAN.md §4 se ne mijenjaju. Što ne stigne do 22. 2. 2027., isporučuje se tijekom pilota, kao i ostale stavke. Redoslijed određuje orkestrator. Stavka 1a nije nova: to su zadaci FAK-10-SRV i FAK-10, ovdje samo preciznije opisani.

**Samo zapisano, za poslije pilota:**

- **Pretraga zakona po članku.** Srodno je ED-POB-155 (članak, stavak, točka i inačica propisa) i V43.
- **Ponavljanje analize (V20).** Razrađeno kao R01 do R06 u [planu Verita, Numeris i Replikata](../verita-numeris-replikata/README.md). [VELIKE-IDEJE.md](../VELIKE-IDEJE.md) uz V20 navodi alat iz Katedre. To više ne vrijedi: Ductura i Katedra su odvojeni proizvodi.

### 2. Što je provjereno

- **Kod:** WEB `eacfb50` i SRV `910f264`, čitanjem i pretragom uvoza. Aplikacija nije pokretana.
- **Plan:** `docs/plan`, registar od 1907 redaka i kanali Ductus #2074, #2077 i #2083.
- **Red zadataka:** `red.json` nije dostupan iz oblaka. Orkestrator prije upisa treba potvrditi da stavka nije već u redu.

| # | Već postoji ili je planirano | Što je ovdje novo |
|---|---|---|
| 1 | Razine po fakultetu na serveru (`ai-levels-v1`); FAK-10-SRV i FAK-10 u [FAKULTET-AUTOMATSKI.md](../FAKULTET-AUTOMATSKI.md) | Sadržaj po fakultetu, pravilo kad nastavnik ništa ne odredi, tko odobrava iznimku |
| 2 | Kod bez zaslona; GRADITELJ radi NOVO-1 na #2083 | Preporuka za svaki od tri modula |
| 3 | Klik na citat već otvara prozorčić; čitač PDF-a i pretraga PDF-ova postoje; ED-POB-02, ED-POB-96, V05a i V05b | Veza od citata do odlomka u PDF-u |
| 4 | N00 (postotak i n, t i p), ED-NOV-09; praćenje oznaka H1, H2 kroz poglavlja | F, r i z, zbrojevi, mjesto u radu |
| 5 | Usporedba dviju poslanih verzija; ED-POB-54 i ED-POB-72 | Popis citata i brojeva kojih više nema |
| 6 | Poveznice koje otvaraju vanjsku pretragu (OC-347); ED-POB-170; Z05 | Nalaz da službeno sučelje nema pretragu po naslovu |

### 3. AI pravila po fakultetu (stavke 1a, 1b, 1c)

#### Što pišu službeni dokumenti

Svi su dokumenti otvoreni 24. 12. 2026. Brojevi razina navedeni su samo ondje gdje ih dokument sam propisuje.

| Fakultet | Razine u dokumentu | Kad nastavnik ništa ne odredi | Izjava | Tko odobrava više | Izvor |
|---|---|---|---|---|---|
| **FOI** | 0 do 4 | Za završni i diplomski rad razina 0 | U završnom i diplomskom radu, i kad AI nije korišten | Mentor za 1 i 2; za 3 i 4 i katedra, uz pisano obrazloženje | [Smjernice][foi], Fakultetsko vijeće 19. 2. 2026., poglavlje o završnim i diplomskim radovima |
| **ERF** | 0 do 4 | Razina 1 | Uz svaki rad, i kad AI nije korišten | Mentor, zapisano u prijavi teme ili suglasnosti; Vijeće studija provjerava | [Smjernice][erf], Fakultetsko vijeće 23. 11. 2026., t. 4, 6 i 7 |
| **FESB** | R0 do R3, samo preporuka nastavnicima | Izostanak pravila izričito nije zabrana | Kad je AI korišten za više od jezične dorade ili jednog upita; uz završni i diplomski uvijek | Dogovor s mentorom prije početka | [Upute studentima][fesb-s], t. 6 i 8.5; [upute nastavnicima][fesb-n], t. 4.1 i 9.1; objavljeno 9. 7. 2026., tijelo koje ih je donijelo nije navedeno |
| **FPZG** | nema; nastavnik zabranjuje, djelomično dopušta ili potiče | Vrijede primjerena i neprimjerena uporaba iz čl. 8 | Svaki rad, o korištenju ili nekorištenju | Nastavnik na kolegiju; za završni i diplomski prethodno savjetovanje s mentorom | [Smjernice][fpzg], 21. 5. 2026., čl. 8, 9, 10, 12 i 15 |
| **Sveučilište VERN'** | 0 do 4 | Student mora tražiti pojašnjenje | Kad je AI korišten; izjava da nije korišten je moguća | Nastavnik, mentor ili studijski program | [Politika][vern], rektor 5. 10. 2026., t. 4 i 7.1 |
| **FER** | nema | U ocjenskim zadacima i ispitima nije dopušteno | Alat, način, osobni osvrt; zapis razgovora se čuva | Izričito dopuštenje nastavnika ili mentora | [Vodič za studente][fer], primjeri 2, 3 i 11; datum donošenja nije naveden |
| **FF Split** | nema | Bez izričitog dopuštenja nije dopušteno | Alat, verzija, upiti, način i datum | Nastavnik ili mentor | [Smjernice][ffst], vijeće 21. 1. 2026., t. 2.3 |
| **Agronomski, Zagreb** | nema | Dopuštene su svrhe iz t. V; za zadatke i provjere znanja traži se dopuštenje nastavnika (t. VII) | Kad je AI korišten: alat, način, dijelovi rada, osvrt | Nastavnik | [Odluka][agr], Fakultetsko vijeće 14. 4. 2026., t. V do VII |
| **PBF, Zagreb** | nema | Izrada teksta nije dopuštena, osim jezične i stilske provjere | Kad je AI korišten, u poglavlju Materijali i metode | Nije propisano; u nedoumici nastavnik ili mentor | [Smjernice][pbf], Fakultetsko vijeće 26. 2. 2025., „Studentski radovi” |
| **PMF, Zagreb** | nema | Samo potpora učenju | Naziv alata, svrha i način | Za ispit nastavnik; drugo nije propisano | [Smjernice][pmf]; tijelo i datum donošenja nisu navedeni |

Sveučilište u Rijeci ima [sveučilišne smjernice][uniri]: uporabu dopušta nastavnik, a pravila objavljuje u planu kolegija.

**Nije provjereno u izvorniku:**

- **FERIT Osijek:** dokument postoji u tražilici, a obje poveznice daju grešku 404.
- **Sveučilište u Zadru:** politika iz 2026. poznata je samo iz medija; službena stranica nije odgovorila.
- **Ostali:** jednom pretragom nisu nađena pravila za FFZG, EFZG, Pravni fakultet u Zagrebu, Pulu, Sjever, Dubrovnik i Slavonski Brod. To ne znači da ih nema.

#### Što iz toga slijedi

1. **Isti broj ne znači isto.** Kod FOI-ja i ERF-a razina 3 nije ista: FOI dopušta izolirane manje zadatke, a ERF nacrt dijelova sadržaja. Naziv i opis razine zato moraju doći od fakulteta.
2. **Šutnja nastavnika svugdje znači nešto drugo.** Na FER-u i FF-u Split znači „nije dopušteno”, na ERF-u razinu 1, a na FESB-u izričito nije zabrana. Jedno zajedničko zadano pravilo bilo bi krivo barem jednom fakultetu.
3. **Većina nema ljestvicu 0 do 4.** Za njih je razina Ducturin raspored, pa se ne smije prikazati kao pravilo fakulteta.
4. **Završni rad ima vlastito pravilo,** odvojeno od kolegija.

#### Prijedlog zapisa

Jedan zapis po fakultetu, s verzijom i datumom od kojeg vrijedi:

| Polje | Sadržaj |
|---|---|
| Fakultet | iz imenika sastavnica (FAK-1-SRV) |
| Razine | 0 do 4; za svaku naziv i opis fakulteta, te oznaka „propisao fakultet” ili „raspored Ducture” |
| Dopuštene i nedopuštene radnje | po razini, ili zajednički popis kad fakultet nema razine |
| Zadano pravilo | što vrijedi kad nastavnik ništa ne odredi, odvojeno za kolegij i za završni ili diplomski rad |
| Izjava | nikad, kad je AI korišten ili uvijek; obvezni podaci i tekst izjave |
| Tko odobrava iznimku | nastavnik, mentor, mentor i katedra, ili mentor uz provjeru vijeća |
| Izvor | naziv, tijelo, datum, članak ili točka, poveznica, datum provjere |

Svaki podatak bez članka, točke ili naslova poglavlja ostaje prazan. Prazno polje prikazuje se kao „fakultet to nije propisao”.

Server danas ima tri provedbe: zabranjeno, djelomično dopušteno i potiče se. Prijedlog: 0 je zabranjeno, 1 do 3 djelomično dopušteno. I 4 je djelomično dopušteno dok fakultet sam ne odredi drukčije (odluka 2), jer „integrirana uporaba” ne znači nužno da je fakultet potiče.

#### 1a. Fakultet vidi samo svoje pravilo

- **Opis:** tekst o AI-ju dolazi iz zapisa fakulteta. Bez zapisa student vidi samo pravilo koje je postavio nastavnik i rečenicu „Za tvoj fakultet nije upisano pravilo o uporabi AI-ja. Vrijedi ono što odredi nastavnik.”
- **Korist:** danas naslov „FPZG čl. 8” stoji u zajedničkim tekstovima, pa bi ga vidio i student drugog fakulteta. Mjesta: WEB `locales/hr.ts:601,924,1425`, `student/enrol/messages.hr.ts:32`, `student/i18n/messages.hr.ts:78`; SRV `locales/hr.ts:528,840,1345`.
- **Veličina:** M. **Server:** da, nova polja za izvor, zadano pravilo, izjavu i odobravanje (FAK-10-SRV). **Prototip:** da, obavijest prije rada, pravila zadatka i postavke ustanove.
- **Rizik:** srednji. Zapis je verzioniran, a rad zadržava pravilo koje je student potvrdio.
- **Gotovo kad:** FPZG vidi svoj članak, a izmišljeni fakultet bez zapisa nigdje ne vidi FPZG.

#### 1b. Upis pravila za ostale fakultete

- **Opis:** zapisi iz tablice gore ulaze kao nacrt. Vrijede tek kad ih potvrdi administrator tog fakulteta.
- **Korist:** novi fakultet ne kreće od praznog obrasca.
- **Veličina:** M. **Server:** ne, samo podaci, uz uvjet 1a. **Prototip:** oznaka „nacrt, čeka potvrdu” u postavkama ustanove.
- **Rizik:** srednji: pravila se mijenjaju, pa svaki zapis ima datum provjere.

#### 1c. Viša razina za jedan rad

- **Opis:** student može zatražiti, ali dopuštenje daje samo nastavnik ili mentor, uz razinu, svrhu i opseg. Gdje fakultet traži i katedru ili vijeće, mentor upisuje i njihovu odluku. Odobrenje ulazi u izjavu.
- **Korist:** FOI i ERF ovo izričito propisuju za završne i diplomske radove.
- **Veličina:** L. **Server:** da, kritično: nova ruta, prava i trag. **Prototip:** da, mentorstvo i izjava.
- **Rizik:** visok. Pravilo 14 (PRODUCT §5) kaže da se potvrđena pravila zadatka ne proširuju, pa viša razina ide samo kao nova verzija (odluka 1). Pravilo 14 je usklađeno (D-340).

### 4. Dovršavanje postojećeg (2a, 2b, 2c)

Potvrđeno za sva tri modula: na WEB `eacfb50` ih izvan vlastite mape ne uvozi nijedna datoteka, pa ih korisnik ne može otvoriti.

#### 2a. Provjera postojanja literature: spojiti, već odobreno

- **Opis:** `bibliography/existence` u prozoru „Uskladi literaturu”, samo na gumb.
- **Stanje:** prema GRADITELJU (#2083, 24. 12.) Daniel je uzorak odobrio, a PR ide nakon web#2984. Ne treba nova odluka ni novi zadatak.
- **Korist:** FESB i FPZG traže provjeru izvora. **Veličina:** S. **Server:** ruta postoji. **Prototip:** dopuna istog prozora.
- **Rizik:** nizak. „Nije pronađeno” ne znači da izvor ne postoji, i to mora pisati.

#### 2b. Statistika u tablici: spojiti

- **Opis:** `sheet-stats` računa t-test i hi-kvadrat nad stupcima tablice u radu i daje zapis poput „t(28)=2,14; p=0,04”.
- **Korist:** student ne prepisuje rezultat iz drugog programa. GRADITELJ nije našao fakultet koji traži sam alat. Psihologija u Osijeku traži stupnjeve slobode i p uz svaki test, što ovaj zapis daje.
- **Veličina:** M. **Server:** ne. **Prototip:** da, radnja nad tablicom.
- **Rizik:** srednji: krivo odabran test daje točan račun krivog pitanja. Alat zato ne bira test umjesto studenta.
- **Zašto ne ukloniti:** isti račun p-vrijednosti treba stavki 4a. Ako su 2b i 4a „ne”, modul treba obrisati.
- **Usklađivanje:** GRADITELJ već radi uzorak za srodni `statistical-analysis`; oba trebaju jedan zaslon.

#### 2c. Kartice za obranu: spojiti u postojeći prozor

- **Opis:** `defense-cards` daje pitanje po poglavlju, brojke iz tog poglavlja i mjesta gdje ista veličina ima različite vrijednosti. Pitanja po poglavljima već postoje u „Pripremi za obranu”. Dodaju se samo brojke i neusklađene vrijednosti, bez novog zaslona.
- **Korist:** student prije obrane vidi brojke koje treba znati objasniti. Fakultet koji to traži nije nađen.
- **Veličina:** S. **Server:** ne. **Prototip:** mala dopuna istog prozora.
- **Rizik:** nizak. Ako je odgovor „ne”, modul treba obrisati (ukloniti).

### 5. Citat i odlomak (3)

- **Opis:** klik na citat već otvara prozorčić sa zapisom izvora i stranicom. Dodaje se „Otvori u PDF-u” i do tri odlomka s najviše zajedničkih riječi s rečenicom uz citat. Kad citat ima stranicu, ona je prva.
- **Korist:** student brzo provjeri vlastiti navod.
- **Veličina:** M. **Server:** ne. **Prototip:** da, prozorčić citata.
- **Granice:** sve ostaje na uređaju, pretraga je po riječima, bez AI-ja. Naslov je „Odlomci sa zajedničkim riječima”, bez postotka i bez tvrdnje podupire li izvor rečenicu.
- **Što nedostaje:** PDF u pretrazi danas vrijedi samo dok je uređivač otvoren i nije vezan uz izvor. Student ga mora jednom povezati s izvorom.
- **Rizik:** srednji. Skenirani PDF nema tekst, pa mora pisati „Ovaj PDF nema tekst koji se može pretražiti”. Prije gradnje uskladiti s V05a i pravnom odlukom Z04.

### 6. Prijavljena statistika (4a, 4b, 4c)

Zajedničko: samo činjenica uz mjesto u radu, vidi je student, bez ocjene i bez utjecaja na predaju.

- **4a. P-vrijednost i stupnjevi slobode.** Iz zapisa t, F, hi-kvadrat, r ili z ponovno se računa p. Primjer: „Uz t(28) = 2,14 dvostrani p je 0,04. U radu piše p = 0,004.” Veličina M. Računa se s granicama zaokruživanja, a jednostrani test se navodi kao mogućnost.
- **4b. Zbrojevi.** Zbroj redaka ili postotaka uspoređuje se s upisanim ukupnim. Primjer: „Zbroj redaka je 98, a u retku Ukupno piše 100.” Veličina M. Zaokruživanje i više mogućih odgovora moraju se prepoznati, inače će biti krivih napomena.
- **4c. Hipoteze.** Uređivač već prati oznake H1, H2 kroz poglavlja i javlja kad se neka ne spominje u raspravi ili zaključku. Dodaje se samo veza s mjestom postavljanja i s rezultatom. Veličina S.
- **Korist:** student nađe tipfeler u brojci prije mentora.
- **Server:** ne. N00 je u planu upisan za server; predlažem da se napravi jednom, na uređaju, jer račun za t i hi-kvadrat već postoji u `sheet-stats`.
- **Prototip:** da, nova skupina napomena u „Pregledu”.
- **Rizik:** srednji: kriva napomena zbunjuje. Kad podataka nema dovoljno, ne prikazuje se ništa.

### 7. Usporedba verzija (5)

- **Opis:** uz postojeću usporedbu stoji popis „Nije u novoj verziji”: citati i brojevi iz stare verzije kojih u novoj nema, s vezom na staro mjesto. Kad u istoj rečenici stoji novi broj, prikazuju se oba.
- **Korist:** student primijeti slučajno izbrisan izvor, a mentor ne traži razlike ručno.
- **Veličina:** M. **Prototip:** da, prozor usporedbe.
- **Server:** brojevi ne trebaju ništa novo. Usporedba šalje samo tekst odlomaka, bez oznake izvora, pa za pouzdan popis citata vjerojatno treba novo polje u odgovoru.
- **Granice:** samo poslane verzije (D-202); student i nastavnik vide isti popis. Bez objašnjenja zašto nečega nema. Izrazi „nestali” i „izgubljeni podaci” ne koriste se.
- **Rizik:** nizak do srednji. Premješten citat ne smije biti na popisu.

### 8. Hrčak (6a, 6b)

**Nalaz 24. 12. 2026.:**

- `robots.txt` Hrčka svim programima zabranjuje `/pretraga`. Automatska pretraga preko te stranice zato otpada.
- Službeno sučelje OAI-PMH (`https://hrcak.srce.hr/oai/`) radi, ali služi skupnom preuzimanju zapisa i nema pretragu po naslovu.
- [Hrčkova pravila korištenja](https://hrcak.srce.hr/politike) dopuštaju korištenje metapodataka u bilo kojem mediju **bez prethodne dozvole**. Uvjeti su poveznica na zapis i izvor „Hrčak - Portal hrvatskih znanstvenih i stručnih časopisa”.
- Za preuzimanje **cijelih radova** radi pretraživanja Hrčak traži prethodnu obavijest e-poštom. To ovdje nije potrebno jer se radovi ne preuzimaju.

Zato „pretraga preko službenog sučelja” znači da Ductura povremeno preuzme javne podatke o člancima i pretražuje vlastiti popis.

- **6a. Upit Srcu: otpada.** Dozvola za podatke o člancima nije potrebna, a Daniel je odlučio da se upit ne šalje.
- **6b. Pretraga iz uređivača: za pilot.** Plan je u [HRCAK-PRETRAGA.md](../HRCAK-PRETRAGA.md). Student upiše temu, a rezultat vodi na zapis na Hrčku. Preuzimaju se samo naslov, autori, časopis, godina i poveznica, bez punog teksta. Studentov upit ne ide izvan Ducture.
  - **Korist:** hrvatski izvori bez izlaska iz rada; danas uređivač samo otvara vanjsku pretragu.
  - **Veličina:** L. **Server:** da, kritično: preuzimanje, popis i ruta. **Prototip:** da, dodavanje izvora.
  - **Rizik:** srednji. Smije se graditi, ali ostaje isključena dok DPIA nije gotova (uvjet iz Danielova naloga).

### 9. Danielove odluke od 24. 12. 2026.

1. **Uz 1c:** mentor smije povisiti razinu nakon što je student potvrdio pravila, ali samo kao novu verziju koju student ponovno potvrdi. Ne vrijedi unatrag.
2. **Uz 1a:** razina 4 je na serveru „djelomično dopušteno” dok fakultet sam ne odredi drukčije.
3. **Uz 6a:** upit Srcu se ne šalje.

### 10. Izvan prijedloga

Po nalogu se ne predlaže: AI koji piše ili prerađuje poglavlja, automatska ocjena rada, mjerenje „tragova AI-ja” i oponašanje stila studenta. Ništa ovdje ne uzima kod, podatke ni usluge iz Katedre.

[foi]: https://www.foi.unizg.hr/sites/default/files/smjernice_za_koristenje_umjetne_inteligencije_u_nastavi_i_studentskim_radovima_suzg_foi.pdf
[erf]: https://www.erf.unizg.hr/_download/repository/erfunizg_smjernice_za_koristenje_UI_2026_web.pdf
[fesb-s]: https://data.fesb.unist.hr/public/documents/general_curriculum/12_Upute-studentima-FESB-koristenje-AI.pdf
[fesb-n]: https://data.fesb.unist.hr/public/documents/general_curriculum/11_Upute-nastavnicima-FESB-koristenje-AI.pdf
[fpzg]: https://www.fpzg.unizg.hr/_download/repository/Smjernice%20za%20uporabu%20generativne%20umjetne%20inteligencije%20u%20nastavi%20i%20izradi%20studentskih%20radova_21.5.2026%5B1%5D.pdf
[vern]: https://vern.hr/wp-content/uploads/2026/10/Politika_AIo.pdf
[fer]: https://www.fer.unizg.hr/_news/132335/FER_Vodic_ai_HR.pdf
[ffst]: https://www.ffst.unist.hr/_download/repository/Smjernice%20za%20primjereno%20koristenje%20alata%20UI-ja%20-%20za%20Vijece.pdf
[agr]: https://www.agr.unizg.hr/upload/dokumenti/odluka_o_donosenju_smjernica_za_koristenje_ai.pdf
[pbf]: https://www.pbf.hr/_download/repository/Download(1)/Studiji/Smjernice%20za%20koristenje%20alata%20umjetne%20inteligencije-SUZGPBF.pdf
[pmf]: https://www.pmf.unizg.hr/_download/repository/Smjernice%20AI%20alati-PMF.pdf
[uniri]: https://uniri.hr/wp-content/uploads/2025/12/2025_12_16_Smjernice_za_odgovorno_koristenje_alata_UI-a-1.pdf

## Oznake navedene samo u rasponu

Tekst iznad dio prijedloga navodi rasponom (npr. „MK-1 … MK-17”). Ovdje su te oznake ispisane pojedinačno; njihov opseg i status određuje odjeljak u istom retku.

| Odjeljak | Oznake |
|---|---|
| NF-1 | P-4, P-13, P-15 |
| NF-2 | P-18, P-21, P-22, P-23 |
| NF-3 | PR-2, PR-3, PR-4, PR-7, PR-8, PR-9, PR-10, PR-11, PR-12, PR-17, PR-18, PR-19 |
| NF-4 | NZ-2, NZ-4, NZ-6, NZ-10, NZ-11, NZ-13, NZ-16, NZ-17 |
| NF-5 | PG-3, PG-4, PG-8, PG-13 |
| NF-6 | MK-2, MK-3, MK-4, MK-6, MK-8, MK-13, MK-15 |
| Val 17 | R1, R02, R2, R03, R04, R05 |
