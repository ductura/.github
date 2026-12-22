# Povijesne odluke vlasnika, 17. do 19. 11. 2026.

Ovo je povijesni zapis. Čuva tekst triju PR-ova koji nisu spojeni, da se Danielove odluke ne izgube kad se ti PR-ovi zatvore. Daniel je ovaj zapis i zatvaranje PR-ova odobrio 21. 12. 2026.

**Kasnija odluka uvijek ima prednost.** Ovaj dokument ne uvodi nova pravila i sam nije osnova za gradnju. Prije nego što se na nešto odavde osloniš, provjeri važeća [pravila](../../pravila/CLAUDE.md), [registar odluka](../../ductus/DECISIONS.md) i kasnije zapise. Pri upisu nije provjereno koja od ovih odluka još vrijedi, osim onih navedenih u nastavku.

| Dio | Izvor | Zadnji commit izvora |
| --- | --- | --- |
| 1. Migracija, poslužitelji i prijava | [ductura/.github#43](https://github.com/ductura/.github/pull/43) | `cdcaa66f52006478a0a8fa0441737df2c306f2d0` |
| 2. Editor i predaja „traka i tekst” | [Ductus#2039](https://github.com/danielrisavi77-create/Ductus/pull/2039) | `4adbad9ec61a5eb36bba0421d1fc9929ddbe8fbd` |
| 3. Studentski ekrani | [Ductus#2035](https://github.com/danielrisavi77-create/Ductus/pull/2035) | `ea7a041accca4c7407d6a8e76132e83800fd0969` |

## Oznake

- **Brojevi D-316 do D-329 u dijelu 2 su stari i ne vrijede.** U registru D-316 do D-327 znače druge odluke, a D-328 i D-329 nisu dodijeljeni. To vrijedi i kad tekst dijela 2 jednu svoju odluku spominje po broju. Na te odluke upućuj oznakama K1 do K3 i T1 do T11.
- **Oznake N-01 do N-16 u dijelu 1** nisu oznake funkcija iz [FEATURES.md](../../ductus/FEATURES.md) (ondje je N-01 druga stvar). Oznake N-1 i N-2 u dijelu 3 su dva razriješena nesklada i nemaju veze s dijelom 1.

## Što je poznato da je kasnije promijenjeno

- **N-01:** posao se dodjeljuje iz `red.json`, a ne iz Lineara; javljanje ide na koordinacijski issue u Ductusu; pravila su u `docs/pravila/`.
- **T3:** odluku je već 17. 11. zamijenila odluka 3 iz c.6962604654 (piše i u samom retku).
- **T8:** LGPL je od 18. 12. 2026. dopušten općenito, za nepromijenjen i zaseban paket.
- **T11:** izgled editora od 20. 12. 2026. slijedi ogledni rad, a ne prototip v0.26.
- **Ekran 6, točka 8:** editor ima svijetlu i tamnu temu.

## Što nije preneseno

- Sažetak odluka D- iz ductura/.github#43: te su odluke već u registru.
- Izmjena `STATE.md` iz Ductus#2039: njezin sadržaj stoji u retku T7.
- Uvod Ductus#2035 i jedna napomena o popravku koda: nisu odluke.

Ostatak teksta je prenesen doslovno. Promijenjeni su samo razina naslova, riječ „staro” ispred brojeva D- i jedna poveznica na datoteku koje ovdje nema.

## Dio 1. Migracija, poslužitelji i prijava (18. i 19. 11. 2026.)

### 19. 11. 2026.

- **N-01 Nova pravila.** Pravila Ducture su u `ductura/.github` (PRAVILA.md); Ductus postaje arhiva, Linear ostaje izvor zadataka, javljanje ide u novi issue u `ductura/.github`, bez Grok botova; Ustav i Vizija sele se doslovno, a od odluka D-xxx prenose se samo one koje vrijede za Ducturu. [izvor](https://github.com/danielrisavi77-create/Ductus/issues/2028#issuecomment-6996417757)
- **N-02 Pet faza.** Migracija ide u pet faza (kopija, osposobljavanje na granama, lokalna integracija, grana na `main` repo po repo, objava); valovi 11–18 kreću nakon faze 3. [izvor](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6996199301)
- **N-03 Vrata faze 4.** Prije `main` vrijede zeleni CI i jedan ciljani pregled kritičnih dijelova po repou (B-8, predaja, prijava D-09/D-16, RLS), umjesto reviewa i QA-a po PR-u. [izvor](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6996199301)
- **N-04 Next.js.** Svi frontovi su na Next.js („Sve treba biti na next.js od fronta”). [izvor](https://github.com/danielrisavi77-create/Ductus/issues/2028#issuecomment-6995698453)
- **N-05 Podaci samo preko `/api/v1`.** Front podatke dobiva samo od Institution_servera preko `/api/v1` i nikad ne čita bazu. [izvor](https://github.com/danielrisavi77-create/Ductus/issues/2028#issuecomment-6995698453)
- **N-06 Render i Vercel.** Ductura na kraju završava na Renderu i Vercelu; za Render se gradi Docker slika; prvo se radi na granama, a na `main` tek kad se vidi da je dobro. [izvor](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6994637999)

### 18. 11. 2026.

- **N-07 Računi na Renderu i Vercelu.** Računi postoje; ništa se ne priprema ni postavlja bez Danielova naloga, deploy pokreće samo Daniel, tajne ne idu u repo. [izvor](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6990608763)
- **N-08 ductura.org na Vercelu.** Projekt `preloader` na Vercelu poslužuje ductura.org i objavljuje svaki push na `main` Preloadera. [izvor](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6991711540)
- **N-09 Administracija platforme.** `Aplication_server` i `Aplication_front` zajedno su administratorska aplikacija platforme iznad `Institution_*` repoa: otvara institucije i određuje im naziv, broj i vrste računa. [izvor](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6989922641)
- **N-10 Stog administracije.** Aplication_server i Aplication_front su Next.js na Node.js, u JavaScriptu bez TypeScripta. [izvor](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6992107007)
- **N-11 Institucija.** Admin dodaje naziv institucije (fakultet s popisa Sveučilišta u Zagrebu) i broj računa za studente, nastavnike, mrežne inženjere i administratora ustanove. [izvor](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6990292620)
- **N-12 Prijava administratora platforme.** Jedan admin s korisničkim imenom i lozinkom, baza SQLite na serveru; nakon prijave otvara se admin sučelje. Prijava računa ustanove ostaje samo AAI@EduHr. [izvor](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6992524641)
- **N-13 Uvezena datoteka.** Prikaz podataka o uvezenoj datoteci ulazi u proizvod i vide ga samo student i mentor; „čuva se dok traje studij”, ali se kod čuvanja ne gradi dok se ne uskladi s D-30 i Q-16. [izvor](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6966734609)
- **N-14 Ducturin paket.** Paket potpisuje poslužitelj i ključ ne izlazi s njega; kanonski zapis je po B-8 (JCS i SHA-256, nepoznata polja se odbijaju, granica veličine na klijentu i poslužitelju). [izvor](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6966734609)
- **N-15 Navigacija nastavnika.** Tri stavke: Moji kolegiji, Brz put, Radovi uz mentora; „Novi kolegij i zadatak” je gumb na Kolegijima. [izvor](https://github.com/danielrisavi77-create/Ductus/issues/2028#issuecomment-6966189634)
- **N-16 Imena repoa.** Svaki repo ima veliko početno slovo i `_` (npr. `Institution_server`, `Desktop_windows`); svi repoi su javni. [izvor](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6988698743)

## Dio 2. Editor i predaja „traka i tekst” (17. 11. 2026.)

| Odluka | Sadržaj | Razlog i trag |
| --- | --- | --- |
| staro D-316 | **ODLUČENO 17. 11. 2026., K1, prvi prioritet do VS-1 (vlasnik, #2012 [c.6961450526](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6961450526)).** Pitanje: „Prvi prioritet do VS-1: povratak zadnje potvrđene verzije”. Odgovor: „Prihvaćam: dnevnik i stvarno spremanje prije VS-1”. Po zapisu orkestratora: dnevnik na uređaju i stvarno open/commit ulaze prije VS-1; E-0.3 ne čeka dnevnik (mijenja `ductura/web` PLAN §3 i §5). DAN-887 se usklađuje s PLAN-MIGRACIJE §4a-1 (VS-1 s potpisom u istom odgovoru, sintetički podaci; DAN-820 do DAN-824 su VS-1b, iza VS-1) | Vlasnik: „Prihvaćam: dnevnik i stvarno spremanje prije VS-1”; sažetak značenja je iz zapisa orkestratora |
| staro D-317 | **ODLUČENO 17. 11. 2026., K2, lijevi panel T1–T5 i desktop ljuska (vlasnik, #2012 [c.6961450526](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6961450526)).** Odgovor: „Usporedno u slobodnim trakama, potezi 1 i 2 imaju prednost” | Vlasnik: „Usporedno u slobodnim trakama, potezi 1 i 2 imaju prednost”; zapis ne navodi pojedinosti poteza |
| staro D-318 | **ODLUČENO 17. 11. 2026., K3, DAN-857 (vlasnik, #2012 [c.6961450526](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6961450526)). Nova D-odluka, `critical` PR.** Odgovor: „Da, DAN-857 mijenja ugovor komentara”. Komentar je vezan uz reviziju koju je mentor gledao: obvezna je revizija R (mentor otvara R dok student piše R+1). Po dodjeli orkestratora (DAN-1025) zapis komentara mora nositi reviziju R koju je mentor gledao, a pomaknut, obrisan i riješen komentar imaju različite ishode; o tom zapisu ovisi DAN-857. Ti ishodi nisu određeni ovim zapisom. Odnos prema D-133 (komentar kao izvedeni prikaz zasebnog zapisa sa sidrom) ne mijenja se ovdje | Vlasnik: „Da, DAN-857 mijenja ugovor komentara”; zapis: „nova D-odluka i critical PR (obvezna revizija R, mentor otvara R dok student piše R+1)”. Dio o zapisu revizije R i o različitim ishodima je iz dodjele orkestratora, ne iz komentara |
| staro D-319 | **ODLUČENO 17. 11. 2026., T1, ikone na traci (§7.1) (vlasnik, #2012 [c.6961450526](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6961450526)).** Odgovor: „Ikone s opisom, korisnik bira: ikone, ikone i riječi, ili riječi” | Vlasnik: „Ikone s opisom, korisnik bira: ikone, ikone i riječi, ili riječi” |
| staro D-320 | **ODLUČENO 17. 11. 2026., T2, „Za provjeru” (§7.2) (vlasnik, #2012 [c.6961450526](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6961450526)).** „Rupa” se zove „Za provjeru” i nije komentar. Odgovor: „Da: „Za provjeru”, studentova bilješka, nije komentar” | Vlasnik: „Da: „Za provjeru”, studentova bilješka, nije komentar” |
| staro D-321 | **NIJE PRIHVAĆENO 17. 11. 2026., T3, prvi koraci se ne otvaraju sami (§7.3) (#2012 [c.6961450526](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6961450526), [c.6962890596](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6962890596) t. 2).** Prijedlog §7.3 iz predaje se ne prihvaća. Vlasnikov odgovor u c.6961450526: „Ostaje odobrena slika (otvara se sam, uz Preskoči)”. Odluka 3 iz [c.6962604654](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6962604654) zamjenjuje T3, a ponašanje vodiča ide prema toj odluci; njezin sadržaj nije u ovom zapisu | Vlasnik: „Ostaje odobrena slika (otvara se sam, uz Preskoči)”; c.6962890596 t. 2: „Odluka 3 iz c.6962604654 zamjenjuje T3” |
| staro D-322 | **ODLUČENO 17. 11. 2026., T4, jedan editor (§7.4) (vlasnik, #2012 [c.6961450526](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6961450526)).** Odgovor: „Da: jedan editor, polje profila fakulteta, gradnja tek kad fakultet zatraži”. | Vlasnik: „Da: jedan editor, polje profila fakulteta, gradnja tek kad fakultet zatraži” |
| staro D-323 | **ODLUČENO 17. 11. 2026., T5, boje (§7.5) (vlasnik, #2012 [c.6961450526](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6961450526)).** Boje znače marker i boje tablice, ne boju teksta. Odgovor: „Da, i nova referentna slika S-10.6 za val 2” | Vlasnik: „Da, i nova referentna slika S-10.6 za val 2” |
| staro D-324 | **ODLUČENO 17. 11. 2026., T6, student sam otvara komentar (§7.6) (vlasnik, #2012 [c.6961450526](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6961450526)).** Odgovor: „Da, u sučelje uz odobrenu sliku stanja”. Otvoreno, ne odlučuje se ovim zapisom: odnos prema D-310 (podaci koje student sam upisuje; `docs/PRODUCT.md` §5 pravilo 4) i D-318 (revizija R uz komentar) | Vlasnik: „Da, u sučelje uz odobrenu sliku stanja” |
| staro D-325 | **ČEKA PROVJERU (Q-10), 17. 11. 2026., T7, prijevod sažetka (§7.7) (vlasnik, #2012 [c.6961450526](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6961450526), dopuna [c.6962890596](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6962890596) t. 3).** Odlučeno je samo: M9, neobavezno, pokreće se klikom. Izvorni odgovor: „M9, neobavezno, zadano na klik, isključeno dok fakultet ne uključi AI”. Dopuna, na pitanje 3: „Ne, prijevod bi trebala raditi aplikacija sama.” Vlasnik time traži da prijevod radi sama aplikacija, bez prethodnog uključenja fakulteta. Taj dio **nije odlučen ovim zapisom** i ne zamjenjuje izvorni uvjet dok se ne provjeri prema Ustavu i `docs/PRODUCT.md` §5 (pravila 12, 13 i 15); do tada je otvoreno pitanje u Q-10 u `STATE.md`, a status ODLUČENO dobiva tek nakon provjere. **Ne gradi se** dok nije provjereno u skladu s Ustavom, `docs/PRODUCT.md` §5 i Q-10 (pružatelj i model računa za AI, D-194 t. 6 i t. 7, neodlučeno); to je stavka Owner queuea u `STATE.md`. Prijevod je svrha razine 1 (D-64), a zadatak ne smije zahtijevati AI (§5 pravilo 15) | Vlasnik: „Ne, prijevod bi trebala raditi aplikacija sama.” Zapis traži provjeru prije upisa i, ako ne prolazi, Owner queue bez gradnje; Ustav nije provjeren u ovom PR-u |
| staro D-326 | **ODLUČENO 17. 11. 2026., T8, pravopis u pregledniku (vlasnik, #2012 [c.6961450526](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6961450526)).** Odgovor: „Dodaj LGPL-2.1 na popis dopuštenih licenci (tvoja odluka sada)”. Po zapisu: `dictionary-hr` (LGPL-2.1 OR SISSL) i Hunspell (MPL/GPL/LGPL) koriste se pod LGPL-2.1. D-233 ostaje (Spoji n za pravopis). Ovaj PR ne mijenja `allow-licenses` u `.github/workflows/dependency-review.yml` (trenutačno ima LGPL-3.0-or-later, ne LGPL-2.1); to je zasebna promjena | Vlasnik: „Dodaj LGPL-2.1 na popis dopuštenih licenci (tvoja odluka sada)”; popis licenci u CI-ju još nije ažuriran |
| staro D-327 | **ODLUČENO 17. 11. 2026., T9, izrazi „Pošalji mentoru” i „Vrati na doradu” (vlasnik, #2012 [c.6961450526](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6961450526)).** Odgovor: „Orkestrator provjeri prema D-28 i rječniku, predloži zamjenu ako ne prolaze”. Orkestrator je predložio zamjenu, a vlasnik ju je odobrio ([c.6961770385](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6961770385)): radnja studenta „Pošalji na pregled”, radnja mentora „Zatraži doradu”, stanje kod studenta „Mentor traži doradu”. Ti nazivi zamjenjuju „Pošalji mentoru” i „Vrati na doradu” | Vlasnik: „Orkestrator provjeri prema D-28 i rječniku, predloži zamjenu ako ne prolaze”; na prijedlog naziva: „Ok može” i „1 da” (c.6961770385) |
| staro D-328 | **ODLUČENO 17. 11. 2026., T10, „Izjava o izvornosti rada” u sučelju (vlasnik, #2012 [c.6961450526](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6961450526)).** Odgovor: „Iznimka u skeneru samo za službeni naziv obrasca”. Iznimka u skeneru zabranjenih izraza vrijedi samo za taj službeni naziv | Vlasnik: „Iznimka u skeneru samo za službeni naziv obrasca” |
| staro D-329 | **ODLUČENO 17. 11. 2026., T11, kamo ide prototip (vlasnik, #2012 [c.6961450526](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6961450526), [c.6962890596](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6962890596) t. 1).** Odgovor: „Tako”. Prototip Ductura Editor v0.26 zamjenjuje v0.22 kao odobrenu vizualnu referencu editora (`docs/SESSIONS.md` §6). Po dodjeli orkestratora (DAN-1025) prototip v0.22 se ne dodaje u repo, a v0.26 ide kroz #2034. Iznimke iz [c.6961770385](https://github.com/danielrisavi77-create/Ductus/issues/2012#issuecomment-6961770385) vrijede i dalje: zabranjeni izrazi (`docs/PRODUCT.md` §5), WCAG 2.2 AA (D-248) i redoslijed valova; zahtjevi za zasebne komponente i zaštitu od pada po panelu ostaju | Vlasnik: „Tako”; c.6962890596 t. 1: pitanje 1, odgovor „Da” |

## Dio 3. Studentski ekrani (18. 11. 2026.)

### Prijava
Riješeno ranije: V1–V5 (Ductus#2031, komentar 6965273898).

### 1. Početna i Moji zadaci — IDE
1. Početna nakon prijave: popis zadataka s karticom „Nastavi” na vrhu.
2. „Nastavi” kod više radova: zadnji pisani.
3. Oznaka blizine roka: 3 dana.
4. Nakon isteka roka: neutralno „Rok je prošao”, ostaje u popisu, bez crvene.
5. Predani zadaci: ostaju u popisu, s vremenom predaje, ispod otvorenih.
6. Zadatak s nepotvrđenom obavijesti: klik vodi prvo na obavijest, zatim u rad.
7. Polje za kod kolegija na početnoj: samo kad student nema kolegij; inače poveznica „Upiši kolegij”.
8. Seminarske grupe na kartici zadatka: ne.
Posljedica za server: popis zadataka mora vraćati stanje rada (nije u ugovoru) → zahtjev orkestratoru.

### 2. Moji kolegiji — IDE
1. Zaseban ekran, druga stavka navigacije.
2. Klik na kolegij otvara stranicu kolegija: nastavnik, grupa, svi zadaci kolegija (otvoreni i predani).
3. Kartica kolegija: naziv, akademska godina, nastavnik, grupa, broj otvorenih zadataka.
4. Jedan kolegij: isti popis s jednom karticom.
5. Kolegiji prošlih godina: odvojeno ispod, „Prošle godine”, sklopljeno.
6. Seminarsku grupu student vidi, ne mijenja je sam (mijenja nastavnik).
7. Student se ne može sam ispisati iz kolegija.
8. „Upiši kolegij”: gumb na vrhu ovog ekrana i poveznica na početnoj.
Posljedica za server: poziv za kolegije s godinom, nastavnikom i grupom (nije u ugovoru) → zahtjev orkestratoru.

### 3. Moji radovi — IDE
1. Zaseban ekran, arhiva svih radova svih godina.
2. U popisu samo radovi koje je student otvorio (započeti i predani).
3. Tri stanja na retku: „Započet”, „Predano <datum> u <vrijeme>”, „Rok je prošao”.
4. Redoslijed: zadnje mijenjani gore.
5. Filtar po godini ostaje; pretraživanje ne.
6. Klik na predani rad otvara potvrdu o predaji, s poveznicom na rad samo za čitanje.
7. Predani rad se s ovog ekrana ne mijenja i ne povlači.
8. Preuzimanje datoteke nije ovdje; na Potvrdi je.
Posljedica za server: poziv za radove sa stanjem i vremenom predaje kroz sve godine → zahtjev orkestratoru.

### 4. Upis u kolegij — IDE
1. Kod ima 8 do 32 znaka; ugovor (danas do 64) se usklađuje s tekstom.
2. Razmaci, crtice, velika i mala slova nisu važni; kod se može zalijepiti.
3. Poveznica s kodom otvara ekran s upisanim kodom; upis nikad bez klika.
4. Korak potvrde prije upisa: naziv kolegija i nastavnik, gumb „Upiši me”.
5. Jedna poruka za neispravan, istekao i nepostojeći kod: „Kod nije valjan. Provjerite ga kod nastavnika.”
6. Već upisan: mirna poruka „Već ste upisani” i gumb „Otvori kolegij”.
7. Previše pokušaja: čekanje, poruka kaže koliko; granicu određuje server.
8. Nakon uspjeha: jedan otvoreni zadatak → njegova obavijest; inače stranica kolegija.
9. Bez mreže: kod ostaje upisan, „Nema veze. Pokušajte ponovno.” i gumb za novi pokušaj.
Posljedica za server: nova ruta koja za kod vraća naziv kolegija i nastavnika prije upisa, s istim ograničenjem pokušaja kao upis.

### 5. Obavijest o zadatku — IDE
1. Redoslijed: zadatak (kolegij, naslov, rok, opis) → pravila za alate → što se bilježi / ne bilježi / što vidi nastavnik → potvrda.
2. Jedna kućica „Pročitao/la sam obavijest” i gumb „Potvrdi i otvori editor”, koji radi tek nakon oznake.
3. Nema prisilnog pomicanja do dna.
4. Rečenica „Ductura ne procjenjuje autorstvo ni korištenje AI-ja” stoji vidljivo u dijelu o bilježenju.
5. Pravilo fakulteta (FPZG čl. 8.): sažetak na ekranu, puni tekst na klik.
6. Promijenjen tekst nakon potvrde: student vidi što je promijenjeno i potvrđuje ponovno; do tada ne može pisati, rad ostaje netaknut.
7. Nakon potvrde ekran je dostupan iz uređivača kao „Upute”, s vremenom potvrde i gumbom „Otvori rad”.
8. Bez potvrde nema pisanja; ekran mirno kaže kome se obratiti (nastavnik); nema oznake na računu.
9. Rok prošao, obavijest nepotvrđena: potvrda je i dalje moguća; o zakašnjeloj predaji odlučuje nastavnik. (Veže se na paket D: zakašnjela predaja.)
10. Zadatak još nije otvoren: naslov i datum otvaranja, bez sadržaja i potvrde.

### 6. Uređivač — IDE (Daniel: „odgovori kako je najbolje i najlogičnije”; odabrane preporuke)
1. Gornja traka: naslov zadatka, kolegij, rok, stanje pohrane.
2. Broj riječi stalno vidljiv uz dopušteni raspon.
3. Izvan raspona: mirno upozorenje, predaja moguća, nastavnik vidi broj.
4. „Predaj” uvijek vidljiv u traci, vodi na Izjavu.
5. Prazan rad: „Predaj” isključen uz objašnjenje.
6. Bez mreže: pisanje se nastavlja; „Spremljeno na ovom uređaju, čeka vezu”; „Predaj” isključen dok se sve ne uskladi.
7. Bočni panel „Rad” (S-15): da, sklopiv; uskladiti s panelima orkestratora.
8. List je uvijek papir (D-188); prekidača svijetlo/tamno nema.
9. Nakon roka, nepredano: pisanje i predaja mogući, oznaka „Rok je prošao”, odlučuje nastavnik.
10. Nakon predaje: samo čitanje, poveznica na potvrdu predaje.
11. Isti rad na drugom uređaju ili kartici: drugi je samo za čitanje, poruka gdje je rad otvoren.
12. Izlaz: poveznica „Moji zadaci”; bez pitanja kad je sve spremljeno.

### 7. Izjava — IDE (paket D, 1/4)
1. Opseg sada: samo vanjski alati i ljudska pomoć; prikaz prijenosa iz Ducturina AI pomoćnika čeka D-194 (t. 6 i 7 PRIJEDLOG). Ne graditi na D-194.
2. Izjava je korak svake predaje; student je ispuni ili označi „Nisam koristio/la vanjske alate”. Ne gradi se kao blokada predaje: D-129 dopušta da nepotvrđena izjava blokira predaju samo kao postavka zadatka, nakon pisane potvrde FPZG-a i upisa C-42. Do tada predaja prolazi i bez nje (N-2).
3. Oblik: kratki izbori (alat, svrha, faza rada) uz slobodnu napomenu.
4. Ljudska pomoć (lektor, kolega, mentor) zasebno pitanje.
5. Pravila zadatka (dopušteni alati iz Obavijesti) stoje iznad forme.
6. Prilaganje razgovora: u prvoj verziji samo zalijepljeni tekst ili poveznica, po želji; bez datoteka (Q-16).
7. Ductura ne uspoređuje izjavu i zapis i ništa ne označava; nastavnik ih vidi jedno uz drugo.
8. Nacrt izjave čuva se dok se student vraća u uređivač.
9. Nakon predaje izjava je zaključana; student može samo dodati napomenu.
10. Kućica „Potvrđujem da je izjava točna” uz izjavu; neoznačena kućica ne sprječava predaju dok nisu ispunjeni uvjeti iz D-129 (N-2).

### 8. Prije predaje — IDE (paket D, 2/4; sve po preporuci)
1. Svaki korak predaje je svoj zaslon, s oznakom „Korak n od 4”.
2. Student vidi isti sažetak procesa koji vidi nastavnik.
3. Popis provjera samo obavještava; ništa s tog popisa ne blokira.
4. Blokade predaje: (a) promjene na uređaju koje poslužitelj nema, uz gumb „Provjeri ponovno”; (b) predani dokument koji se ne može točno rekonstruirati iz zapisa (`docs/PRODUCT.md` §5 pravilo 11; D-11, potvrđeno D-81), što poslužitelj provjerava pri predaji. Praznina u zapisu nije nepodudarna rekonstrukcija i ne blokira. Popis provjera na ekranu ne dodaje druge blokade (N-1).
5. Mjesta bez izvora: klik otvara mjesto u uređivaču, povratak na isti korak.
6. Zalijepljeni tekst dulji od 200 znakova: oznaka porijekla po želji.
7. Vrijeme aktivnog uređivanja prikazano uz rečenicu da nije mjera truda.
8. Praznine u zapisu: mirno objašnjenje i mogućnost napomene; bez crvene.
9. Napomena studenta: po želji, samo dodavanje, nastavnik je vidi.
10. Karta porijekla teksta: kasnije, ne u prvoj verziji.

### 9. Predaja — IDE (paket D, 3/4; sve po preporuci)
1. Na zaslonu: rok, broj riječi, sažetak izjave.
2. Završni dijalog (Z-08) kaže da se tekst nakon predaje ne može mijenjati.
3. Vrijeme predaje je trenutak kad zahtjev stigne na poslužitelj; to piše studentu.
4. Nakon roka predaja je moguća, s oznakom „Predano nakon roka”; odlučuje nastavnik.
5. Produljen rok: student vidi svoj rok s naznakom da je produljen.
6. Bez mreže: gumb isključen; predaja se nikad ne šalje sama.
7. Ishod nepoznat: „Provjeri stanje predaje”; nova predaja nije moguća dok se ishod ne sazna.
8. Student ne može povući ni ponovno predati; rad vraća samo nastavnik.
9. Izjava i predaja zapisuju se zajedno u jednom pozivu (zahtjev za server). Do uvjeta iz D-129 poziv prihvaća predaju i bez izjave (N-2).
10. Zamjenski postupak: mirna poruka i komu se obratiti; tekst je prijedlog do odgovora FPZG-a (Q-3).

### 10. Potvrda — IDE (paket D, 4/4; sve po preporuci)
1. Zasebna stranica s vlastitom adresom, dostupna i iz „Mojih radova”.
2. Vrijeme predaje i rok po zagrebačkom vremenu, otisak teksta, „Predano nakon roka” kad vrijedi.
3. Otisak: jedna rečenica objašnjenja i „Kopiraj otisak”.
4. Svjetsko vrijeme i verzija na klik.
5. Čeka potpis: potvrda odmah, oznaka „Potvrda se potpisuje”; predaja je već valjana.
6. Praznine u zapisu: mirna napomena, bez crvene i bez ocjene.
7. Javna provjera bez prijave u prvoj verziji: samo vrijedi li potvrda i vrijeme, bez imena i teksta; sigurnosni pregled prije puštanja.
8. PDF s QR kodom kasnije.
9. Poveznice na rad samo za čitanje i na sažetak procesa.
10. Potvrda e-poštom ne u prvoj verziji.

### Razriješeni neskladi

Dva nalaza neovisnog reviewa na #2035 od 18. 11. 2026. Vlasnik ih je razriješio isti dan; nijedno postojeće pravilo se ne mijenja.

- **N-1, ekran 8 t. 4.** Prvi zapis „jedina blokada: promjene na uređaju koje poslužitelj nema” bio je uži od `docs/PRODUCT.md` §5 pravila 11 i D-11 (potvrđeno D-81). Vlasnik je potvrdio da se „jedina blokada” odnosila samo na popis provjera na ekranu; provjera rekonstrukcije ostaje i blokira predaju, a praznina u zapisu ne blokira.
- **N-2, ekran 7 t. 2 i 10, ekran 9 t. 9.** Prvi zapis „izjava je obvezna za svaku predaju; nema predaje bez izjave” proturječio je D-129. Vlasnik ostaje pri D-129: Izjava se gradi kao korak bez blokade, a blokada je moguća tek kao postavka zadatka nakon pisane potvrde FPZG-a i upisa C-42.
