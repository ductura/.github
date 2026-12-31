# Područje 3: izvori, citiranje i Lekta

Prenesene odluke, pravila i preostale stavke: [izvori-citiranje-i-lekta-odluke.md](izvori-citiranje-i-lekta-odluke.md).

Jedini plan za biblioteku izvora, citiranje, provjeru izvora, profile citiranja, Lektu u editoru i pretragu Hrčka. Cilj, faze i vrata su u [PLAN.md](../PLAN.md).

## Cilj

Student na mobitelu i računalu, bez izlaska iz Ducture, doda izvor (ručno, DOI-jem ili BibTeX-om), citira navod i parafrazu s lokatorom, koristi fusnotu i tablicu, promijeni stil, dobije automatsku bibliografiju jednaku u dokumentu i izvozu te provjeru prije predaje. (Izvor: [DIO 4](../MASTER-5-DIO-4-CITIRANJE-LEKTA.md).)

Lekta je jedini izvor logike provjere, a Ductura je ugrađuje bez prepisivanja. (Izvor: [LEKTA-MOTOR.md](../LEKTA-MOTOR.md), odluka 19. 12. 2026.)

## Pravila

1. Postojeća biblioteka se nadograđuje, ne gradi iznova. Izvor: [PLAN.md](../PLAN.md) §14, DIO 4.
2. Provjera izvora nije presuda. Odvojeno se prikazuju: zapis pronađen, podaci potpuni, sadržaj dostupan, odlomak pronađen, navod nepotvrđen, nedovoljno podataka, obavijest o povlačenju. Nema postotka AI-ja ni postotka krivnje. Izvor: DIO 4.
3. Privatne bilješke o izvoru vidi samo student. Mentor vidi citate, bibliografiju i evidenciju nastanka. Izvor: DIO 4.
4. Razine AI-ja po kolegiju: 0 ništa, 1 pravopis i jezik preko Lekte, 2 prijedlozi bez pisanja teksta, 3 AI pisanje samo uz izjavu vidljivu nastavniku. Student ne može prijeći razinu. Izvor: DIO 4.
5. Lektina besplatna provjera radi lokalno u pregledniku; mrežu dobiva samo kroz ubačeni adapter. Popravak na poslužitelju označen je prije slanja, svaki se popravak prihvaća ili odbija zasebno, a tekst ne izlazi bez studentova znanja. Izvori: DIO 4, LEKTA-MOTOR.
6. Profil fakulteta nikad se ne nasljeđuje prešutno; svako pravilo ima izvor i datum, a zadane vrijednosti su neutralne. Izvor: DIO 4.
7. Stranim imenima vraćaju se dijakritici uz očuvana velika slova i padež. Izvor: odluka Daniela 14. 12. 2026. (DIO 4).
8. Logika provjere mijenja se samo u Lekti. Ako Ducturi nešto nedostaje, nastaje L-zadatak, a ne zaobilaznica. Orkestrator Ductusa ne dodjeljuje pisce u Lekti (D-224). Jednakost se dokazuje testom. Nijedan zadatak ne mijenja bodovanje profila ni sadržaj pravila. Izvor: LEKTA-MOTOR.
9. Ductura smije kopirati pravila, profile i predloške iz Lekte; Lekta se samo čita. Izvor: [PLAN.md](../PLAN.md) §6c (26. 11. 2026.), D-224.
10. Lekta ostaje zaseban brend („provjeru pokreće Lekta”), kod pripada Ductura d.o.o. Provjera je besplatna, popravak i paket za predaju plaćaju se jednokratno (iznos je u privatnoj mapi cijene). Poveznice na Katedru ostaju. Izvor: LEKTA-MOTOR, odluke 19. 12. 2026. Raspon iz DIO 4 (iznos je u privatnoj mapi cijene) stariji je nepotvrđen prijedlog.
11. Naplata Lekte ostaje isključena u beti dok nema pravne osobe (poslije HZZ-a), Stripea, PDV/OSS-a i stvarne probne uplate. Izvor: DIO 4.
12. Rječnik ostaje u `packages/lekta` kao zasebna nepromijenjena datoteka uz navođenje; dodaci su odvojeni. Licenca je riješena 18. 12. 2026. Izvor: LEKTA-MOTOR.

## Namjerno ne radimo

- Nove jezike Lekte i druge zemlje prije prvog plaćenog pilota.
- Plaćenu naplatu u beti.
- Provjeru sličnosti i korpus (to vode Ductura-plagijat-cisto i Veritas). Za Ducturu-plagijat prvo se uspoređuje s Lektinim `source-check` i `integrity-check`, a bolji dio ide u Lektu.
- Davatelja i trošak AI razine 3 (zadatak E31 u [planu editora](editor.md)).
- Istodobno pisanje i desktop aplikacije u ovom području (Tauri je u samostalnom editoru, E7).

Izvor: DIO 4, LEKTA-MOTOR.

## Redoslijed

Pravilo od 29. 12. 2026.: zadaci nemaju datumske rokove, radi se po redoslijedu, prioritetu, ovisnostima i valovima ([DIO 3](../MASTER-5-DIO-3-REPLAY-EVIDENCIJA.md)). Cilj ostaju 15. 1. 2027. (tehnička provjera) i 22. 2. 2027. (proba pilota). Prvi formalni pilot je ljetni semestar 2027.

1. **Prvi val (samo iz dijela 1):** citat preživi osvježavanje, izvor ne nestaje, editor se ne ruši bez Lekte, verzije Lekte potvrđene.
2. **Priprema:** pregled otvorenih PR-ova o izvorima, model izvora i citata, ugovori poslužitelja, referentni radovi za citiranje, stabilizacija Lekte.
3. **Glavni val:** akademski izvori, bibliografija, Lekta u editoru (C01–C24 završavaju dokazom).
4. **Dovršetak:** profili fakulteta, provjera izvora, dosljednost izvoza, citiranje na mobitelu, pristupačnost.
5. **Generalna proba** na referentnim radovima, Daniel na mobitelu, zamrzavanje. Poslije drugog vala samo popravci i mjerena poboljšanja.

Motor Lekte ide vlastitim redom:

1. D0, D1 i L4 usporedno (D0 prvi);
2. L2 i povrat popravaka u Lektu;
3. L1;
4. L3 usporedno s L1;
5. D2 poslije L1, D3 poslije L3;
6. D4, D5, P1–P4, zatim D7, D10, D8, D6, D9, D11, D12; A1–A3 kad postoji upravljanje ustanovom;
7. S1–S5 neovisno, u sesiji Lekte.

Unutar L5–L10 L5 ide prije L6, a L10 čeka L1. Od novih funkcija brzi dobitci su N3 i N2.

## Popis zadataka

Kartice žive na popisu zadataka i u izvornim dokumentima; ovdje su samo ID-evi i kratki nazivi.

### Izvori i citiranje (DIO 4)

- **A, biblioteka:** C01 pregled otvorenih izvedbi (#3794, #3786, #3783, #3788, #3752), C02 model izvora i citata, C03 ručni unos, C04 uvoz po DOI/ISBN, C05 BibTeX/RIS, C06 spajanje duplikata, C07 pretraga, filtar i izvoz, C08 privatne bilješke i test pristupa.
- **B, citiranje:** C09 umetanje iz editora i `@`, C10 navod i parafraza sa stranicama i lokatorima, C11 više izvora, bez autora, sekundarni, C12 fusnota i tablica, C13 automatska bibliografija, C14 promjena stila, C15 izvor kao povezana cjelina, C16 argument – dokaz – stranica i mjesta bez reference.
- **C, provjera prije predaje:** C17 nesklad citata i bibliografije, C18 postojanje po katalogu, C19 razine provjere iz §14.4 uključujući povlačenje, C20 dugi navod bez izvora i previše doslovnog navođenja, C21 baždarenje na stvarnim radovima istog kolegija u tihom načinu.
- **D, profili i katalozi:** C22 profil citiranja fakulteta, C23 jedan stvarni profil za probu drugog vala, C24 odobreni vanjski katalozi i Hrčak po uvjetima, C25 istraživački alati (matrica literature, evidencija strategije pretrage).
- **E, stabilizacija:** C26 potvrda zadnje uspješne verzije Lekte, `lekta-sinkron` i izdavanja na poslužitelju, C27 ponovna provjera palih tokova, C28 hrvatski jezik i dijakritici, C29 FPZG matrica i dva profila bez uzoraka, C30 editor radi bez Lekte.
- **F, Lekta u editoru:** C31 po razini AI-ja, C32 prihvati ili odbij jedno po jedno, C33 oznaka prije slanja i razlika besplatno lokalno / plaćeno na poslužitelju, C34 popravci u evidenciji, C35 jezična objašnjenja i nazivlje bez generiranja.
- **G, proba:** C36 mobitel 390 px i tipkovnica, C37 referentni radovi (seminar, završni, diplomski), C38 generalna proba.

### Motor Lekte (LEKTA-MOTOR)

- **Lekta:** L1 `packages/core`, L2 mrežni pozivi kao ulaz API-ja (bez `PRILAGODBE.patch`), L3 verzionirani paket pravila, L4 oznake izdanja i čisti dokumenti, L5 jezični skup uzoraka, L6 nova pravila `grammar-hr`, L7 dosljednost brojeva za sva polja, L8 `paragraphIndex` po nalazu, L9 jedan popis stilova registra, L10 provjere cijelog rada.
- **Ductura:** D0 puna provjera Lekte na izvezenom `.docx` (najviši prioritet), D1 automatsko usklađivanje verzije, D2 editor na jezgri Lekte, D3 paketi pravila iz izdanja Lekte, D4 preuzimanje gotovog, D5 jedan popis zahtjeva fakulteta, D6 hrvatska tipografija uživo, D7 citat iz jednog unosa (DOI, ISBN, Hrčak, CROSBI), D8 uvoz koji se sam prilagodi, D9 prikaz ispisnih stranica, D10 predaja jednim klikom, D11 pravni radovi, D12 kartice za obranu.
- **Ustanova i Lekta:** A1 fakultet potvrđuje pravila, A2 jedan sustav rokova, A3 anonimna statistika fakulteta, A4 oznaka izmišljenih izvora, A5 Lektini nalazi u prikazu mentora, A6 Lekta kao plaćeni popravak i izvan Ducture.
- **Samostalni editor (E-oznake iz LEKTA-MOTOR, ne miješati s E01–E34 iz plana editora):** E1 lokalni izvoz `.docx`/PDF, E2 jednako D0, E3 plan studentskog editora (ED-STUD), E4 adapteri, E5 rad bez prijave, E6 statička izgradnja, E7 Tauri za Windows, E8 potpisani kanal pravila.
- **Nove funkcije:** N1 statistika, N2 narativni citat s padežom, N3 pregled citata pri prelasku mišem, N4 pronalazak izvora za tvrdnju, N5 broj iz tablice, N6 pretraga svih mojih izvora, N7 matrica literature, N8 okvir rada, N9 slajdovi za obranu, N10 prijedlozi mentora.
- **Ponuda i poruke:** P1 ponuda Lekta → Ductura, P2 probna predaja daje isto izvješće, P3 poveznice na Katedru (ostaju, zadatak se ne radi), P4 poruka fakultetima.
- **Prodaja Lekte:** S1 odluka o naplati, S2 obnova staginga prije prve stvarne naplate, S3 pokrivenost na naslovnici, S4 mjerenje lijevka uz pristanak, S5 poslije S4 ulaz iz PDF-a i Google dokumenata.

### Pretraga Hrčka (stavka 6b, D-340)

Izvor: [HRCAK-PRETRAGA.md](../HRCAK-PRETRAGA.md). Stanje 24. 12. 2026.: HR-1 i HR-2 spojeni, HR-3 čeka odobrenje dopune napadnog plana (Ductus#2085); kritično; isključeno.

- HR-1 ugovor rute `POST /api/v1/sources/hrcak/search` i lažni poslužitelj, HR-2 tablica s RLS-om i matricom pristupa, HR-3 dohvat iz servisa (baza, radnik i prekidač, naredbe operatera), HR-4 pretraga i ruta, HR-5 prototip, HR-6 zaslon u editoru, HR-7 redak u popisu obrada za DPIA.
- Stranica za pretragu zabranjena je programima, pa Ductura drži vlastiti popis. Hrčak i Dabar čita samo servis za sličnost. Radnik uzima najviše 100 zapisa odjednom. Uklonjeni zapis nestaje tek kad servis potvrdi potpuno čitanje i viđeno je barem 99 % spremljenih.
- Pretraga ide samo po vlastitom popisu; upit ne napušta Ducturu i ne sprema se. Ne razlikuje dijakritike, traži po početku riječi, redoslijed naslov > autor > časopis > novije.
- Uključuje se tek kad su gotovi DPIA i svi testovi napadnog plana te Daniel odobri snimku. Do tada nema poziva prema Hrčku i Dabru u produkciji.
- Za DPIA: autori su imenovane osobe (svrha, rok čuvanja, uklanjanje). Otvoreno: naslov i autor ostaju u postojećim izvještajima o sličnosti i poslije isključenja; dok se ne odluči strože, isključenje zaustavlja i usporedbu. O studentu se ništa ne sprema.

## Prihvat po poslu

- C01–C38: posao je gotov tek kad je na stagingu i Daniel ga vidi na mobitelu. Spojeno nije prihvaćeno.
- Izlazni zapis: verzije weba, poslužitelja i Lekte, test cijelog toka, Danielova provjera na mobitelu, ishod C01–C38 po zadatku, mjerenje lažnih nalaza, popis P0, zapreke s vlasnikom i odluka o probi na fakultetu. Jedan postotak „gotovosti” se ne navodi.
- L, D i samostalni editor: jednakost s Lektom dokazuje test (`jednakost.test.ts`, `identity.test.ts`); isporuka ide GitHub PR-ovima, a odluke vlasnika bilježe se na #2012.
- P4: tekst poruke je u [LEKTA-PORUKA-FAKULTETIMA.md](../LEKTA-PORUKA-FAKULTETIMA.md); šalje ga samo Daniel, s brojkama osvježenima iz Lektina `docs/STANJE.md`.

## Glavni rizici

| Rizik | Zadaci |
|---|---|
| Citat nestane ili stane sinkronizacija | C09, C13 |
| Lažni nalazi na stvarnom hrvatskom, pravnom ili knjižnom izvoru | C18, C21 |
| Lekta šalje tekst bez znanja korisnika | C33 |
| Lekta radi iznad dopuštene razine AI-ja | C31 |
| Pad Lekte zaustavi pisanje ili predaju | C30 |
| Bibliografija se razlikuje od citata ili izvoza | C13, C14 |
| Privatne bilješke postanu vidljive | C08 |
| Profil bez službenog izvora ili prešutno naslijeđen | C22, C23 |
| Verzije editora i Lekte se raziđu, popravci se izgube | C26 |

Ranije odluke o predanim radovima: predani rad zadržava stil citiranja (D-332). Spojeni planovi i odluke popisani su u [MASTER-5-IZVORI.md](../MASTER-5-IZVORI.md) (npr. D-340, D-341 za Hrčak).

## Otvoreno (odlučuje Daniel)

| # | Pitanje | Do kada | Izvor |
|---|---|---|---|
| 1 | Koji fakultet i profil za probu drugog vala | prije C23 | DIO 4 |
| 2 | Zadani prag doslovnog navođenja i tko ga smije mijenjati | prije C20 | DIO 4 |
| 3 | Koji su vanjski katalozi odobreni i uz koje uvjete | prije C24 | DIO 4 |
| 4 | Naplata Lekte poslije osnivanja pravne osobe | prije S1 i C33 | DIO 4, LEKTA-MOTOR |
| 5 | Što je besplatno, a što plaćeno u samostalnom editoru | prije E1 | LEKTA-MOTOR |
| 6 | DPIA za samostalni proizvod; davatelj AI-ja; pristanak za Crossref i Hrčak; izravna predaja u Dabar | prije uključivanja | LEKTA-MOTOR |
| 7 | „Stranica pravilnika” obećana u P4 i S3, a podaci imaju samo naslov i adresu | prije slanja P4 | LEKTA-PORUKA-FAKULTETIMA |

## Izvori koje ovaj plan zamjenjuje

- [MASTER-5-DIO-4-CITIRANJE-LEKTA.md](../MASTER-5-DIO-4-CITIRANJE-LEKTA.md)
- [LEKTA-MOTOR.md](../LEKTA-MOTOR.md)
- [HRCAK-PRETRAGA.md](../HRCAK-PRETRAGA.md)
- [LEKTA-PORUKA-FAKULTETIMA.md](../LEKTA-PORUKA-FAKULTETIMA.md)
- [MASTER-5-IZVORI.md](../MASTER-5-IZVORI.md)

Popis i sudbina svake datoteke su u [POPIS-PLANOVA.md](../POPIS-PLANOVA.md). Stare datoteke ostaju dok `scripts/plan-pokrivenost.mjs` ne potvrdi da su njihovi zadaci i odluke preneseni.
