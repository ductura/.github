# Bilješka o klasifikaciji prema EU Aktu o umjetnoj inteligenciji (predložak)

> **PREDLOŽAK, nije pravni savjet ni pravno mišljenje.** Opisuje što sustav radi prema repozitoriju i odlukama u `docs/ductus/DECISIONS.md`, i kako se to svrstava prema Uredbi (EU) 2024/1689 (Akt o UI). Polja **[UPIŠI]** popunjava Daniel ili fakultet. Polja **[PRAVNIK]** čekaju pravno mišljenje (D-194 t. 5, D-256). Bez osobnih podataka, ključeva i adresa baza.
>
> Verzija: **[UPIŠI: broj verzije]** · Datum: **[UPIŠI]** · Stanje činjenica o sustavu: 10. 12. 2026. · Voditelj bilješke: **[UPIŠI: ime i uloga]**
>
> Namjena: evidencija za Srce i fakultete (Daniel, 10. 12. 2026.). Veza: politika privatnosti `docs/pravno/politika-privatnosti.md`, DPIA `docs/pravo/DPIA-OPENAI.md`.

> **Zastarjelo od 24. 12. 2026. (D-336):** vlasnik je odlučio da AI pomaže i nastavniku (nacrt rubrike, komentari, prijedlog bodova). Ova bilješka opisuje samo studentova pomoćnika. Za pomoć nastavniku treba nova klasifikacija prije uključivanja sa stvarnim studentima, jer je vrednovanje ishoda učenja navedeno u Prilogu III. t. 3. **[PRAVNIK]**

## 1. Sažetak (radni zaključak)

| Pitanje | Radni odgovor | Izvor |
| --- | --- | --- |
| Koristi li Ductura UI sustav u smislu Akta? | **Da, samo jedan:** AI pomoćnik za pisanje, koji pokreće student. Sve ostale funkcije su deterministička pravila bez modela strojnog učenja **[PRAVNIK: potvrditi definiciju iz čl. 3. t. 1 za pravila podudaranja i izračuna]**. | odjeljak 3 |
| Je li pomoćnik visokorizičan (Prilog III. t. 3)? | **Ne, uz uvjet** da ne ocjenjuje i ne utječe na ocjenu. Ta se granica štiti dizajnom i testovima (odjeljak 4). | D-256, PRODUCT §5 pr. 13 |
| Što onda vrijedi? | Obveze transparentnosti (čl. 50.) i pismenost u području UI (čl. 4.), vidi odjeljak 5. | odjeljak 5 |
| Stav Ducture | **AI ne ocjenjuje, nastavnik odlučuje.** Ductura nikad ne tvrdi tko je napisao rad ni je li AI korišten nedopušteno. | D-01, PRODUCT §5 |
| Stanje u pilotu | Pomoćnik je **isključen za prave studente** do pravnog mišljenja, DPIA i odluke Q-10; do tada samo demo s izmišljenim podacima. | docs/pilot/, politika privatnosti §6 |
| Pravni zaključak | **UVJETAN.** Konačnu klasifikaciju daje pravnik. | D-256, D-194 t. 5 |

## 2. Odgovornosti (uloge prema Aktu)

Radni prijedlog; **[PRAVNIK]** potvrđuje prije objave.

| Uloga prema Aktu | Tko | Napomena |
| --- | --- | --- |
| Pružatelj UI sustava (čl. 3. t. 3) | Operater usluge Ductura: **[UPIŠI: naziv pravne osobe]** | Ductura gradi pomoćnika povrh vanjskog modela. |
| Subjekt koji uvodi UI sustav (engl. *deployer*, čl. 3. t. 4) | Fakultet: **[UPIŠI: naziv fakulteta]** | Fakultet odlučuje je li pomoćnik uključen i pod kojim pravilima. |
| Pružatelj modela opće namjene | OpenAI Ireland Ltd (kad je uključen) | Obveze iz poglavlja V. Akta su na pružatelju modela, ne na Ducturi. |

Otvoreno pitanje 25 iz `docs/ductus/privacy/05-otvorena-pitanja.md`: je li Ductura „pružatelj”, a ustanova „subjekt koji uvodi” **[PRAVNIK]**. Ako Ductura bitno preinači namjenu (čl. 25.), uloga se mijenja.

## 3. Popis funkcija i koristi li koja UI

Izvor: `docs/ductus/PRODUCT.md`, `docs/ductus/DECISIONS.md`, `docs/ductus/contracts/ai-request-v1.md`, `ai-tools-v1.md`. Provjeriti prema kodu (SRV/WEB) prije potpisa: **[UPIŠI: datum provjere i SHA repozitorija]**.

| # | Funkcija | Koristi li UI model? | Tko je pokreće | Utječe li na ocjenu? | Napomena |
| --- | --- | --- | --- | --- | --- |
| F1 | **AI pomoćnik** (lektura, prijevod, traženje literature, formatiranje; transkripcija uz prekidač) | **Da** (vanjski jezični model, pružatelj OpenAI, projekt operatera **[UPIŠI: potvrditi]**) | student, samo ako zadatak dopušta (D-42, D-52) | **Ne.** Izlaz ne ulazi u ocjenu, rubriku ni nastavnički sažetak (D-256). | Šalje se samo odlomak koji student sam pošalje i poslužiteljske upute; identitet iz AAI@EduHr ne ulazi u upit. Alati pružatelja (pretraga, kod, datoteke) isključeni po zadanom (ai-tools-v1). |
| F2 | Podudaranje teksta s odgovorom AI pomoćnika (8+ riječi zaredom) | **Ne.** Deterministička usporedba teksta; bez modela i klasifikatora (P-1, D-58). | sustav | Ne; oznaka ne blokira predaju i ne ulazi u ocjenu ni izvoz. | Napomena „nije dokaz autorstva” uvijek uz oznaku. |
| F3 | Sastav podrijetla teksta, ritam unosa, oznaka „za pregled” | **Ne.** Pravila i izračun nad zapisom promjena; bez modela (Ustav v1.7 do v1.9, D-319). | sustav | Ne. Student vidi isto što i nastavnik. | Samo demo s izmišljenim podacima do pravnog mišljenja i DPIA. Nema AI analize procesa pisanja (PRODUCT §5 pr. 13). |
| F4 | Postotak sličnosti s izvorima (D-260 t. 5) | **Ne** (usporedba s navedenim izvorima) **[UPIŠI: potvrditi kad se gradi]** | sustav | Ne. | Čeka pravno mišljenje i DPIA. |
| F5 | Provjera oblika rada (Lekta) | **[UPIŠI: koristi li Lekta model]** | sustav | Ne. | U aplikaciji „nedostupno” do odluke Q-11. |
| F6 | Izjava o korištenju AI-ja (FPZG čl. 9 i 15) | Ne (obrazac koji student potvrđuje) | student | Ne. | D-40, D-41. |
| F7 | Kontrolna točka uživo (kratko pisanje na fakultetu) | **Ne.** „Nastavnik ljudski uspoređuje, Ductus ništa ne analizira” (D-55). | nastavnik | Ne. | Isključeno do mišljenja; pitanje Priloga III. t. 3(d) je otvoreno (pitanje 16). |
| F8 | Ocjenjivanje, rangiranje, detektor AI teksta, procjena „ljudskosti” | **Ne postoje** i zabranjeni su (PRODUCT §3, §5 pr. 2). | – | – | Zabranjeni izrazi štite sučelje (skener `scripts/forbidden-terms/` u repozitorijima WEB i SRV). |

## 4. Prilog III. t. 3 (obrazovanje): zašto F1 nije visokorizičan

Visokorizični su UI sustavi namijenjeni, među ostalim: (a) odlučivanju o upisu ili dodjeli mjesta, (b) **ocjenjivanju ishoda učenja**, uključujući kad rezultat usmjerava proces učenja, (c) procjeni odgovarajuće razine obrazovanja, (d) **nadzoru i otkrivanju zabranjenog ponašanja studenata tijekom ispita**.

| Obilježje Ducture | Posljedica |
| --- | --- |
| Pomoćnik je alat studenta za pisanje; ne služi upisu, ocjeni ishoda, razini ni nadzoru (D-256). | Predviđena namjena ne ulazi u t. 3(a) do (d). |
| Izlaz pomoćnika ne ulazi u ocjenu, rubriku ni nastavnički sažetak. | Nema utjecaja na ocjenu. |
| Nema AI analize procesa pisanja, detektora AI teksta ni procjene vjerojatnosti (PRODUCT §5 pr. 2 i 13). | Nema nadzora ni profiliranja u smislu t. 3(d). |
| Ductura nikad ne tvrdi autorstvo (D-01); zaključak donosi čovjek. | Nastavnik odlučuje; nema automatizirane odluke. |
| Student vidi isto što i nastavnik (PRODUCT §5 pr. 5). | Transparentnost prema ispitaniku. |

**Uvjet:** ako bi se ikad dogodilo da AI **ocjenjuje ili utječe na ocjenu** (npr. izlaz pomoćnika ili model ulazi u rubriku, sažetak ili oznaku „za pregled”), sustav bi prema t. 3(b) postao visokorizičan **[PRAVNIK]**, uz iznimku iz čl. 6. st. 3 samo ako ne predstavlja znatan rizik i ne provodi profiliranje. Takva promjena traži novu odluku vlasnika i ovu bilješku prije gradnje.

**Zaštite koje to drže (provjeriti da postoje i prolaze):**
- test da izlaz pomoćnika ne ulazi u ocjenu, rubriku ni nastavnički sažetak **[UPIŠI: naziv testa i putanja]**;
- skener zabranjenih izraza u sučelju (skener `scripts/forbidden-terms/` u repozitorijima WEB i SRV);
- pravilo da oznake („za pregled”, podudaranje) ne blokiraju predaju i ne ulaze u izvoz.

**Otvoreno za pravnika:** (1) vrijedi li pomoćna uloga (lektura, prijevod) kao iznimka od označavanja iz čl. 50. st. 2; (2) je li ikoja namjena blizu t. 3(b) (pitanje 25); (3) primjenjuje li se t. 3(d) na kontrolnu točku uživo bez AI-ja (pitanje 16).

## 5. Obveze ako je klasifikacija „ograničeni rizik” (transparentnost)

| Obveza | Što znači za Ducturu | Stanje |
| --- | --- | --- |
| Čl. 50. st. 1: korisnik mora znati da komunicira s UI sustavom | Sučelje pomoćnika jasno kaže da je AI; tekst prenesen u rad nosi oznaku „iz AI pomoćnika (model, vrijeme)”. | **[UPIŠI: potvrditi u sučelju]** |
| Čl. 50. st. 2: strojno čitljivo označavanje sintetičkog izlaza (pružatelj generativnog sustava) | Označava se podrijetlo u zapisu prijenosa (`ductus-ai-transfer-v1`: pružatelj, model, svrha, faza). Je li to dovoljno ili vrijedi izuzeće za pomoćno uređivanje: **[PRAVNIK]**. | otvoreno |
| Čl. 4.: pismenost u području UI | Upute studentu i nastavniku (priručnici u `docs/pilot/`); fakultet educira osoblje. | **[UPIŠI: plan edukacije fakulteta]** |
| Izjava o korištenju AI-ja | Student pregleda i potvrđuje izjavu (D-40). | provedeno u dizajnu |
| GDPR uz Akt | DPIA, ugovor o obradi, SCC; vidi politiku privatnosti. | DPIA čeka |

## 6. Rokovi primjene

| Datum | Što počinje | Napomena |
| --- | --- | --- |
| 1. 8. 2024. | Uredba na snazi | |
| 2. 2. 2025. | zabranjene prakse (čl. 5.) i pismenost (čl. 4.) | |
| 2. 8. 2025. | pravila za modele opće namjene (pružatelj modela) | |
| 2. 8. 2026. | većina odredaba, uključujući čl. 50. i Prilog III. | Prema Uredbi. |
| 2. 8. 2027. | visokorizični sustavi iz Priloga I. (proizvodi) | Ne odnosi se na Ducturu. |

**[PRAVNIK / UPIŠI: provjeriti je li izmjena rokova za visokorizične sustave (prijedlog „digitalnog omnibusa”) donesena i koji su sad važeći datumi]**. Ovdje nepotvrđeno; ne oslanjati se na ovu tablicu bez provjere u službenom listu EU.

## 7. Ako se ikad klasificira kao visokorizičan: popis dokumentacije

Samo popis, ne priprema se unaprijed. Pokreće se odlukom vlasnika i pravnika.

| Obveza | Članak | Dokaz / dokument | Nositelj |
| --- | --- | --- | --- |
| Sustav upravljanja rizikom | 9. | **[UPIŠI]** | pružatelj |
| Upravljanje podacima (skupovi, pristranost) | 10. | **[UPIŠI]** | pružatelj |
| Tehnička dokumentacija (Prilog IV.) | 11. | **[UPIŠI]** | pružatelj |
| Automatsko bilježenje događaja | 12. | zapis prijenosa i zapis pristupa postoje | pružatelj |
| Upute za korištenje subjektu koji uvodi | 13. | priručnici `docs/pilot/` kao polazište | pružatelj |
| Ljudski nadzor | 14. | nastavnik odlučuje (D-01) | pružatelj / fakultet |
| Točnost, otpornost, kibernetička sigurnost | 15. | **[UPIŠI]** | pružatelj |
| Sustav upravljanja kvalitetom | 17. | **[UPIŠI]** | pružatelj |
| Ocjena sukladnosti, EU izjava, oznaka CE | 43., 47., 48. | **[UPIŠI]** | pružatelj |
| Registracija u EU bazi | 49. | **[UPIŠI]** | pružatelj, a javno tijelo kao subjekt koji uvodi |
| Obveze subjekta koji uvodi (nadzor, zapisi, obavijest radnika i osoba) | 26. | **[UPIŠI]** | fakultet |
| Procjena učinka na temeljna prava | 27. | **[UPIŠI]** | fakultet (ako je javno tijelo) |
| Praćenje nakon stavljanja na tržište, prijava ozbiljnih incidenata | 72., 73. | **[UPIŠI]** | pružatelj |

## 8. Usklađenost s odlukama

| Odluka | Sadržaj | Odnos prema ovoj bilješci |
| --- | --- | --- |
| D-01 | Zaključak donosi čovjek; nema tvrdnje o autorstvu | temelj stava „AI ne ocjenjuje” |
| D-38 | AI ne smije biti obvezan u zadatku u pilotu | pomoćnik je izborna pomoć |
| D-40, D-41, D-42 | izjava o AI-ju, zapis, svrhe | transparentnost (odjeljak 5) |
| D-55 | kontrolna točka uživo, isključena do mišljenja | pitanje t. 3(d) |
| D-143, D-319 | zapis i izračun iz vremena po promjeni, uz uvjete | nije UI model; samo demo do mišljenja i DPIA |
| D-194 t. 5, D-256 | radna klasifikacija, pravni zaključak uvjetan | ovaj dokument je razrađuje |
| Q-10 | pružatelj i model računa | **otvoreno; ne biraj** |
| PRODUCT §5 pr. 2, 13 | nema postotka AI-ja, nema AI analize procesa | zabrana funkcija iz t. 3(d) |

Ako se bilo koja odluka promijeni tako da pomoćnik ili model dobije ulogu u ocjeni, nadzoru ispita ili sažetku procesa, bilješka se ažurira **prije** gradnje.

## 9. Činjenice o pružatelju modela (stanje 10. 12. 2026.)

- OpenAI Ireland Ltd; DPA od 1. 1. 2026.; prijenos izvan EU/EEA na temelju standardnih ugovornih klauzula (SCC 2021), ne okvira EU-SAD (DPF).
- Preporuka prije pilota: EU rezidentnost API-ja (projekt u regiji EU). Postavku računa radi Daniel: **[UPIŠI: datum uključivanja]**. Regionalna pohrana ne znači nužno regionalnu obradu **[PRAVNIK]**.
- DPF: Opći sud EU potvrdio ga je 3. 9. 2025. (T-553/23); žalba C-703/25 P je u tijeku.
- Pružatelj i model računa nisu odlučeni (Q-10).
- AZOP: Odluka KLASA 004-04/18-01/01 od 21. 12. 2018. (azop.hr), točke 1, 7 i 10, uzima se u obzir pri obradi u visokom obrazovanju.
- Srce: certificiranje AAI@EduHr traži objavljenu politiku privatnosti, obnavlja se godišnje, atributi samo prema Registru resursa. Točan tekst Pravilnika **[UPIŠI: čeka potvrdu Srca, upit aai@srce.hr]**.

## 10. Polja za popunjavanje (Daniel / fakultet)

| Polje | Vrijednost |
| --- | --- |
| Naziv fakulteta i službenik za zaštitu podataka | **[UPIŠI]** |
| Operater usluge (pravna osoba) | **[UPIŠI]** |
| Je li pomoćnik uključen i za koje kolegije | **[UPIŠI]** (pilot: isključen) |
| Odluka Q-10 (pružatelj, model, račun) | **[UPIŠI]** |
| Datum uključivanja EU projekta API-ja | **[UPIŠI]** |
| Pravni zaključak o klasifikaciji (tko, kada) | **[UPIŠI]** |
| Plan edukacije osoblja (čl. 4.) | **[UPIŠI]** |
| Datum sljedećeg pregleda ove bilješke | **[UPIŠI]** (predloženo: pri svakoj promjeni AI funkcija i najmanje godišnje) |
