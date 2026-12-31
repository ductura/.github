# Ekrani: kartice zadataka

Kartice prenesene skriptom iz [EKRANI-ZADACI.md](../EKRANI-ZADACI.md), bez promjene teksta redaka. Redoslijed i pravila područja su u [prijava-uloge-ustanove-i-isvu.md](prijava-uloge-ustanove-i-isvu.md) i [izgled-mobitel-i-pristupacnost.md](izgled-mobitel-i-pristupacnost.md). Prije svake kartice provjeri odjeljak „Spomenuto u povijesti koda”.

Daniel je 19. 12. 2026. odobrio sve prijedloge po ekranima, za studenta i za nastavnika („sve implementiramo”).

## Kako čitati

### Polje „Linija” (tko radi)
- **STD**: Studentska (logika).
- **NAS**: Nastavnička (logika).
- **DS**: Design Studio (izgled), uvijek lokalno.
- **LE**: Lab-editor. Radi sve što je unutar editora i nastavničkog pregleda rada (`host/editor/**`, `host/teacher/n06/**`).
- **SRV**: Poslužitelj (rute, baza, ugovori).
- **LAB**: LAB-SIGURNOST (evidencija i dokazi).

Linija u obliku „X + DS” znači da X radi logiku i ugovor, a Design Studio izgled u istom ili sljedećem PR-u.

### Ostale oznake
- **K**: kritično po §4. Traži neovisni pregled.
- **Par**: funkcija ima smisla tek kad postoje obje strane, studentska i nastavnička.

### Pravila za svaki zadatak
1. Svaki zadatak počinje `git grep` provjerom duplikata, jer je na nastavničkom dijelu mnogo već napravljeno. Ako funkcija već postoji, zadatak se svodi na ono što nedostaje.
2. Kad zadatak treba poslužitelj, prvi je zadatak `-SRV` (Poslužitelj, BLOK s točnim poljem). WEB dio čeka da se on spoji.
3. Izgled slijedi pravila oglednog rada: redci umjesto kartica, a „⋯” i dodatno otvaraju se u prozoru. Daniel izgled vidi lokalno na 1440, 1250, 1050 i 400 px.
4. Jedan zadatak je jedan PR. PR ima najviše oko 400 redaka; veći se dijeli na -a i -b.

---

## Val 1: Nastavnik A, bez novih ekrana

| ID | Ekran / ruta | Što | Linija | K | Ovisi o |
|---|---|---|---|---|---|
| NTE-PLO-1 | `/nastavnik/zbirni-pregled` | „Što danas”: radovi za ocjenu (najstariji prvi), produljenja, mentorstva, pitanja, sve s izravnom radnjom; rok za povratnu i broj radova koji kasne | NAS + DS | | NTE-PLO-1-SRV (sažetak „na čekanju”) |
| NTE-PRD-1 | `zadatak/[id]/predaje` | Filtri (predano, kasni, nije predano, ocijenjeno), poredak po vremenu; „Podsjeti sve koji nisu predali” | NAS + DS | | NTE-PRD-1-SRV (obavijest) |
| NTE-PRG-1 | `rad/[id]/pregled` | Banka komentara u pregledu (najčešći prvi); ocjenjivanje po rubrici uz rad; „Sljedeći rad” s brojačem „12 od 30” | LE | | – |
| NTE-ZDK-1 | `zadatak/novi`, `zadatak/[id]/uredi` | Predlošci zadataka (vlastiti i fakultetski); rubrika iz banke s težinama; pregled „kako vidi student”, prema ekranu [Zadatak očima studenta](../interaktivni-ekrani/README.md) | NAS + DS | | NTE-ZDK-1-SRV (predlošci, banka rubrika) |
| NTE-BAN-1 | `/nastavnik/banka-komentara` | Kategorije komentara: struktura, citiranje, jezik, sadržaj | NAS + DS | | – |
| NTE-KOD-1 | `/nastavnik/kolegiji-i-kodovi` | Novi kod, opoziv starog, rok valjanosti | NAS + DS | | NTE-KOD-1-SRV |
| NTE-KLG-1 | `moji-kolegiji/[id]/popis-studenata` | Stupci (zadnja aktivnost, predano, ocijenjeno), filtri, izvoz CSV-a | NAS + DS | | – |
| NTE-UPU-1 | `/nastavnik/upute` | Pretraga i „Što je novo” | NAS + DS | | – |
| NTE-PRF-1 | `/profil` (nastavnik) | Postavke obavijesti po vrsti: predaja odmah ili dnevno, produljenje, pitanje, mentorstvo | NAS + DS | | NTE-PRF-1-SRV |

## Val 2: Parovi student i nastavnik (rade samo zajedno)

| ID | Strana | Što | Linija | K | Par |
|---|---|---|---|---|---|
| PAR-PRO-SRV | SRV | Odluka o produljenju s razlogom; stanje vidljivo studentu | SRV | | – |
| NTE-PRO-1 | `zadatak/[id]/produljenje` | Odobri ili odbij uz razlog | NAS + DS | | STU A1 (stanje uz rok) |
| PAR-BOD-SRV | SRV | „Tko trenutno prolazi”, raspodjela bodova, objava stanja | SRV | | – |
| NTE-KLG-2 | `moji-kolegiji/[id]/kako-se-polaze` | Pregled prolaza i „Objavi stanje studentima” | NAS + DS | | studentski Bodovi i prolaz |
| PAR-KON-SRV | SRV | Termini konzultacija i rezervacija | SRV | | – |
| NTE-KOL-3 | kolegij | Nastavnik upisuje termine | NAS + DS | | STE-KOL-1 |
| STE-KOL-1 | `/student/moji-kolegiji/[id]` | „Nastavnici i konzultacije” s „Rezerviraj”; „Obavijesti kolegija” | STD + DS | | NTE-KOL-3, NTE-KOL-1 |
| NTE-KOL-1 | kolegij | „Objava kolegiju”: jedna poruka kolegiju ili grupi, studentu stiže kao obavijest | NAS + DS | | STE-KOL-1 (PAR-OBJ-SRV) |
| PAR-RAZ-SRV | SRV | Najavljene teme razgovora; zapisnik dogovora | SRV | | – |
| NTE-RS-2 | `rad/[id]/priprema-razgovora` | Predložena pitanja s mjesta neobičnog nastanka, uređivanje i slanje studentu | NAS + DS | | STE-RAZ-1 |
| NTE-RS-3 | `rad/[id]/konzultacije` | Zapisnik s dogovorenim zadacima koji student vidi | NAS + DS | | STE-RAZ-1 |
| STE-RAZ-1 | Razgovor o radu (student) | Teme prije razgovora; nakon njega dogovoreno ide u plan | STD + DS | | NTE-RS-2, NTE-RS-3 |
| PAR-MEN-SRV | SRV | Slobodna mjesta kod mentora; prihvat ili odbijanje uz razlog; više poredanih izbora | SRV | | – |
| STE-MEN-1 | `/student/zahtjev-za-mentorstvo` | „Prima još 2 studenta”; izbor 1., 2. i 3. mentora ako fakultet dopušta | STD + DS | | NTE-TIJ-1 |
| NTE-UPI-2 / STE-UPI-1 | upitnici (obje strane) | Rezultati s grafovima i objava studentima; student vidi pregled prije slanja, potvrdu i objavljene rezultate | NAS / STD + DS | | PAR-UPI-SRV |

## Val 3: Student A po ekranima

| ID | Ruta | Što | Linija | K | Ovisi o |
|---|---|---|---|---|---|
| STE-ZAD-1 | `/student/moji-zadaci` | Filtar „Samo ovaj tjedan / Sve” koji se pamti; „Otvori upute” u prozoru | STD + DS | | – |
| STE-TJE-1 | `/student/moj-tjedan` | Klik na prazan dan → „Dodaj termin pisanja” | STD + DS | | – |
| STE-RAD-1 | `/student/moji-radovi` | Filtri (kolegij, stanje, godina); pretraga po naslovu i sadržaju; vlastite oznake | STD + DS | | STE-RAD-1-SRV (pretraga) |
| STE-NAS-1 | `/student/nastavi-pisati` | Zadnje mjesto u radu i ulaz točno tamo; „+420 riječi, 2 nova komentara” | STD + DS | | LE izlaže zadnje mjesto |
| STE-RP-1 | radni prostor | „Kako vidi nastavnik” s izborom trenutka; vlastita reprodukcija prije predaje | LE | | – |
| STE-PRE-1 | predaja: izjava, potvrda | Puni tekst izjave s poveznicom na pravilnik; potvrda „Dodaj u kalendar” (.ics) | STD + DS | | – |
| STE-LEK-1 | `/student/lektini-alati/*` | Pamćenje zadnjih postavki; izvještaj „Preuzmi kao PDF” i „Pošalji u rad” | STD + DS | | – |
| STE-KOD-1 | kodiranje | Pretraga gradiva po kodu | STD + DS | | – |
| STE-STA-1 | `/student/statisticka-analiza` | Rečenica tumačenja uz rezultat; APA tablica za umetanje | STD + DS | | – |
| STE-DNP-1 | `/student/dnevnik-prakse` | Kopiraj jučerašnji unos | STD + DS | | – |
| STE-UPS-1 | `/student/upis-u-kolegij` | Kod ili QR iz jedne kućice, uz potvrdu imena kolegija prije upisa | STD + DS | | – |

## Val 4: Tijek rada (obje strane) i Materijali i objave kolegija

| ID | Što | Linija | K | Ovisi o |
|---|---|---|---|---|
| STU-TIJEK-RADA | Studentski Tijek rada (s karte), od seminara do doktorata | STD + DS | | STU-TIJEK-RADA-SRV |
| NTE-TIJ-1 | **Novi ekran** „Tijek rada (nastavnik)”: svi mentorirani radovi po koraku i tko je na potezu; spaja „Radove uz mentora” i zahtjeve za mentorstvo s brojem slobodnih mjesta | NAS + DS | | PAR-MEN-SRV, STU-TIJEK-RADA-SRV |
| NTE-TIJ-2 | Burza tema po vrsti rada, kao pogled u Tijeku rada | NAS + DS | | NTE-TIJ-2-SRV |
| NTE-KOL-2 | **Novi ekran** „Materijali i objave kolegija”: materijali po tjednima, vidljivost od datuma, objave | NAS + DS | | NTE-KOL-2-SRV |
| STE-KOL-2 | Student na stranici kolegija vidi Materijale po tjednima; zvjezdica; vlastita boja kolegija (i u Mojem tjednu) | STD + DS | | NTE-KOL-2 |

## Val 5: Kritični dijelovi (neovisni pregled; LAB i SRV)

| ID | Što | Linija | K |
|---|---|---|---|
| STE-RAD-2 | „Napravi kopiju kao novi rad”; dokazi ostaju uz izvornik | STD + LAB + SRV | K |
| STE-RP-2 | Dnevnik pristupa: filtar „samo nastavnik” i objašnjenje zapisa; „Dodaj objašnjenje” uz odlomak (podrijetlo teksta) | LE + LAB + SRV | K |
| STE-PRE-2 | Ponovno slanje predaje kad veza pukne, bez gubitka; „Povuci predaju” do roka ako nastavnik dopusti, uz trag u evidenciji | STD + SRV | K |
| STE-DNP-2 | Potvrda mentora na praksi jednim klikom preko poveznice, bez računa | SRV + STD | K |
| NTE-RS-1 | Sažetak rada na jednoj stranici: riječi, vrijeme, izvori, Lekta, dokazi, uz objašnjenje svakog pokazatelja | NAS + LAB | K |
| NTE-RS-4 | Reprodukcija: oznake na crti (veliko lijepljenje, dugi prekid) i skok na njih | LE + LAB | K |
| NTE-TIM-1 | Timovi: doprinos članova, samo nastavniku, s objašnjenjem | NAS + LAB + SRV | K |
| NTE-KLG-4 | Izvoz u ISVU: pregled razlika prije izvoza | NAS + SRV | K |
| NTE-KAL-1 | Kalendar: svi rokovi, ocjenjivanje i konzultacije u jednom pogledu; webcal pretplata | NAS + SRV + DS | K |
| NTE-UPI-1 | Upitnik „otvoren do” i podsjetnik neodgovorenima, bez otkrivanja tko je odgovorio | NAS + SRV | K |
| NTE-PRG-2a | Anonimno ocjenjivanje: imena skrivena do objave (ekran postoji: `host/teacher/anonymous-grading/`; ostaje ARH-S8d) | LE + SRV | K |
| NTE-ZDK-3 | Različiti rokovi za pojedine studente ili grupe | NAS + SRV | K |
| NTE-KOL-6 | Suradnici na kolegiju (asistent, demonstrator) s ograničenim pravima | SRV + NAS | K |
| NTE-ZAK-1 | Zaključak rada: nastavnik piše nacrt završnog osvrta, objavljuje ga nakon predaje i preuzima. Postojeće rute `teacher.work-conclusion-draft.get/put`, `-packages.post` i `-export.get`. Kod 409 tekst ostaje. Bez ocjene i bodova. Mjesto na stranici rada uskladiti sa sesijom za editor | NAS | K |
| STE-ZAK-1 | Student u povratnim informacijama čita zadnji objavljeni završni osvrt i preuzima ga. Postojeće rute `student.work-conclusion.get` i `student.work-conclusion-export.get`. Prije prve objave piše da osvrta još nema. Uz NTE-ZAK-1 | STD | K |

## Val 6: Ostali B i C (redom kako pilot pokaže)

| ID | Ekran | Što | Linija |
|---|---|---|---|
| STE-ZAD-2 | Moji zadaci | Oznaka „Novo”; „Sakrij gotove” (jedan redak „7 gotovih”); ručni redoslijed povlačenjem | STD + DS |
| STE-TJE-2 | Moj tjedan | Pomicanje povlačenjem; „Prebaci na sutra” ili „Rasporedi do roka”; ispis A4 | STD + DS |
| STE-LEK-2 | Lektini alati | Usporedba dvaju izvještaja; „Prihvati sve iste vrste” | STD + DS |
| STE-KOD-2 | Kodiranje | Slaganje dvaju članova tima u %; hijerarhija kodova povlačenjem | STD + DS |
| STE-STA-2 | Statistička analiza | Spremljene analize i ponovno pokretanje | STD + DS |
| STE-UPS-2 | Upis | „Zatraži upis”; nastavnik odobrava | STD + NAS + SRV |
| STE-KAL-1 | Rokovi u kalendar | Izbor kolegija u pretplati | STD |
| NTE-PLO-2 | Zbirni pregled | „Studenti kojima treba pomoć” (bez kazni); tjedni sažetak e-mailom (isključen); složiva ploča | NAS + DS (e-mail: SRV, usluga uz Daniela) |
| NTE-KOL-4 | Kolegij | Pitanja kolegija i Česta pitanja | NAS + DS + SRV |
| NTE-KOL-5 | Kolegij | Dupliciraj za novu godinu s pomakom datuma | NAS + SRV |
| NTE-KLG-3 | Grupe | Automatska podjela | NAS + DS |
| NTE-KLG-5 | Prijenos zadataka | Pregled prijenosa s pomakom rokova | NAS + DS |
| NTE-ZDK-2 | Zadatak | Zakazana objava; pravila o UI-ju (idu u upute i izjavu); kostur rada | NAS + DS + SRV (izjava: K) |
| NTE-PRD-2 | Predaje | ZIP svih predaja; „kasni X h” s umanjenjem koje nastavnik uključuje | NAS + SRV |
| NTE-PRO-2 | Produljenje | Skupno; automatsko kad sustav ne radi, uz potvrdu | NAS + SRV |
| NTE-REC-1 | Recenzija | Automatska raspodjela bez istog tima; kvaliteta recenzija | NAS + SRV |
| NTE-TIM-2 | Timovi | Ocjena tima i individualna korekcija | NAS + SRV |
| NTE-MER-1 | Merlin | Pregled sinkronizacije s porukama o greškama | NAS |
| NTE-PRG-2b | Pregled | Usporedba s prethodnom verzijom (glasovni komentar već postoji: `host/studio-audio/`) | LE |
| NTE-PRG-3 | Pregled | Dva prolaza: komentari, ocjene, objava odjednom | LE + SRV |
| NTE-RS-5 | Usporedba | Dva rada jedan uz drugi sa sličnostima | LE + LAB |
| NTE-TIJ-3 | Dnevnik prakse | Skupna potvrda; upozorenje na dane koji nedostaju | NAS |
| NTE-TIJ-4 | Tijek rada | Termini obrane i komisija | NAS + SRV |
| NTE-BAN-2 | Banka komentara | Dijeljenje s kolegama; statistika najčešćih | NAS + SRV |
| NTE-KAL-2 | Kalendar | Upozorenje na rokove više kolegija u istom tjednu | NAS |
| NTE-KOD-2 | Kodovi | QR za upis | NAS + DS |
| NTE-STA-1 | Statistička analiza | Raspodjela ocjena i usporedba s prošlom godinom | NAS |
| NTE-UPU-2 | Brz put | Tipkovnički prečaci za ocjenjivanje | LE |
| NTE-PRF-2 | Profil | Odsutnost s automatskom porukom i zamjenom; potpis u objavama | NAS + SRV |

---

## Studio (60 radnji) uz ove valove

Plan je u `STUDIO-UGRADNJA.md`. Zadaci S1–S7 idu paralelno s valovima 1–3:
- S1–S3 i S5 su mali i nemaju ovisnosti;
- S4 je kritičan i ide uz val 5.

## Broj zadataka

| Što | Broj |
|---|---|
| Val 1 | 9 |
| Val 2 | 13 i SRV parovi |
| Val 3 | 11 |
| Val 4 | 5 |
| Val 5 (kritični) | 15 |
| Val 6 | 29 |
| Studio | 7 (S1–S7) |
| Ukupno WEB/SRV zadataka | oko 90 |

Valovi 1 i 3 nemaju međusobnih ovisnosti i mogu ići istodobno do granice pisaca. Val 2 kreće kad su spojeni njegovi `-SRV` zadaci.

Dodano 22. 12. 2026. iz [ARHITEKTURA-ULOGA](../ARHITEKTURA-ULOGA.md), faza 8: NTE-ZAK-1 i STE-ZAK-1. Poslužitelj za njih postoji. Gradnja čeka odobrenje orkestratora.

## Spomenuto u povijesti koda

Commitovi na `main` čija poruka navodi ID (WEB @721143d95, SRV @6d47bcf4). Spomen nije dokaz da je kartica dovršena: prije posla provjeri kod.

| ID | Commit |
|---|---|
| NTE-PLO-1 | WEB 49658b3ff, 583f65923, 380e9dd95 |
| NTE-PRD-1 | WEB 49658b3ff, 583f65923, 380e9dd95 |
| NTE-ZDK-1 | WEB 49658b3ff, 583f65923, 380e9dd95 |
| NTE-BAN-1 | WEB e18303f72 |
| NTE-KLG-1 | WEB 01d025ef7 |
| NTE-UPU-1 | WEB f7efba8b7 |
| NTE-PRO-1 | WEB 49658b3ff, 583f65923, 380e9dd95 |
| STE-KOL-1 | WEB 3b5423400, 3ff72cd19, b0a629bed |
| STE-RAZ-1 | WEB 34ba20e3c, 374c39dd5 |
| STE-ZAD-1 | WEB fd3b0be5b, 622cbcdd9, b0591c4bd |
| STE-TJE-1 | WEB 43cfff8a0 |
| STE-RAD-1 | WEB 3b5423400, 3ff72cd19, b0a629bed |
| STE-NAS-1 | WEB 3f144046c |
| STE-LEK-1 | WEB 6d9bd2d42, 76216be29 |
| STE-KOD-1 | WEB 3f144046c |
| STE-STA-1 | WEB 3f144046c |
| STE-UPS-1 | WEB 3f144046c |
| STE-KOL-2 | WEB 3b5423400, 3ff72cd19, b0a629bed |
| STE-RP-2 | WEB 34ba20e3c, 374c39dd5 |
| NTE-RS-1 | WEB f7efba8b7 |
| STE-ZAD-2 | WEB a6831e94d, a4143583b |
| STE-TJE-2 | WEB a6831e94d |
| STE-LEK-2 | WEB fe8e8ee0f |
| STE-KOD-2 | WEB 9e00af5d1, 1db26607b, f44100da2 |
| STE-STA-2 | WEB f44100da2 |
| STE-KAL-1 | WEB 1db26607b, 9af237bf6 |
| NTE-KLG-3 | WEB 3161db532 |
| NTE-MER-1 | WEB 3161db532 |
| NTE-KOD-2 | WEB f7efba8b7 |
| NTE-UPU-2 | WEB 9b01d1539 |
