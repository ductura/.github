# Područje 6: prijava, uloge, ustanove i ISVU


Razrada: [Uloge i ustanove: arhitektura po ulogama](prijava-uloge-ustanove-razrada.md).
Jedini plan za prijavu preko AAI@EduHr, uloge i odnose, postavljanje ustanova, podatke o fakultetu, izvještaje za ustanovu i povezivanje s ISVU-om i Merlinom. Cilj, faze i vrata su u [PLAN.md](../PLAN.md).

## Cilj

Student, nastavnik i administrator prijavljuju se jednim ustanovnim računom, vide samo ono na što imaju pravo po odnosu, a ustanova se uvodi bez ručnog podešavanja po osobi. ISVU dolazi poslije pilota, samo za čitanje.

Izvor: [PLAN-PRIJAVA-ISVU.md](../PLAN-PRIJAVA-ISVU.md), [ARHITEKTURA-ULOGA.md](../ARHITEKTURA-ULOGA.md), [FAKULTET-AUTOMATSKI.md](../FAKULTET-AUTOMATSKI.md).

## Pravila

1. Jedini način prijave je AAI@EduHr, bez rezervne lozinke (D-09, D-16). Vrijedi i za vanjske mentore i strane studente.
2. Uloga sama ne otvara sadržaj. Otvara ga odnos (kolegij, mentorstvo, ustanova).
3. Jedan model identiteta za operatera, administratora i mrežnog inženjera; operater ima odvojen račun. Osoba s više uloga bira aktivni prostor. Osoba bez uloge je „nepotvrđena” i unosi upisni kod (odluka 20. i 21. 12.).
4. Mrežni inženjer i administrator ustanove djeluju samo unutar svoje ustanove. Globalne postavke mijenja samo operater.
5. Prijenos kolegija u istoj transakciji završava staro članstvo nastavnika i ostavlja trag. Poruke su po zadanom ograničene na kolegije i mentore.
6. Probni ISVU računa se kao stvarni podatak (D-258). Do ugovora samo izmišljeni podaci.
7. Ductura ne daje službenu ocjenu. Službena ocjena ostaje u ISVU-u i Merlinu.
8. OIB, adresa, mobitel i datum rođenja se ne traže niti spremaju u pilotu. Lozinka AAI-ja nikad se ne upisuje na zaslonu Ducture.
9. Student se prijavljuje bez dodatnog drugog faktora. Administrator ga mora imati. Nastavnik dodatno potvrđuje izvoz evidencije, promjenu ocjene i brisanje.
10. Redoslijed rada: ugovor → poslužitelj → zaslon. Jedan zadatak, jedan PR, do 400 redaka. Svaka nova tablica ima provjere pristupa u bazi. Agent ne uključuje produkciju.
11. Pravila fakulteta dolaze iz Lekte, s izvorom i datumom. Tuđi fakultet nikad nije zamjena (FAK-*).
12. Nastavnička uloga postoji samo uz potvrdu AAI-ja, pripadnost i odnos prema kolegiju ili radu (D-171). Privola nije osnova za obveznu nastavu (D-29).
13. Imenovanje administratora i mrežnih inženjera i njihova prava određuje D-297; rute i zaslon za to još nedostaju. Iznimni pristup podrške ima uvjete iz D-288 i D-305; dok postupak nije potvrđen, takvog pristupa nema.

## Stanje na 24. 12. 2026.

Kod prijave postoji, ali nije isproban na stvarnom AAI-ju. Pravi ISVU ne postoji, samo izmišljeni izvor. Od 136 stavki za uvesti: 15 ima, 61 djelomično, 59 nema, 1 nejasno. Popis i stanje po stavci: [prijava-isvu/stavke.jsonl](../prijava-isvu/stavke.jsonl) (AAI-1 do AAI-158).

## Namjerno ne radimo

- eduGAIN SAML (AAI-18), NIAS (AAI-96), EWP, ISeVO ni bonovi: protive se pravilima ili su izvan opsega.
- Upis u ISVU, mijenjanje prava iz ISVU-a ili povezivanje po imenu.
- Automatski dohvat s javnih ISVU stranica (zabranjuje ga njihov `robots.txt`).
- Rangiranje osoba i kolegija u izvještajima za ustanovu.

## Redoslijed

Pravilo od 29. 12. 2026.: zadaci nemaju datumske rokove, radi se po redoslijedu, prioritetu, ovisnostima i valovima ([DIO 3](../MASTER-5-DIO-3-REPLAY-EVIDENCIJA.md)). Vanjski rokovi natječaja, konferencija i HZZ-a ostaju. Kao cilj ostaju i dvije točke: 15. 1. 2027. (tehnička provjera) i 22. 2. 2027. (proba pilota); drugih rokova nema (radna odluka orkestratora).

Koraci prijave i ISVU-a (koraci 0 i 1 idu usporedno):

| Korak | Što | Izlaz |
| --- | --- | --- |
| 0 | Može odmah: zadaci prijave i FAK | Spojeno; prijava i ISVU rade na lažnom davatelju |
| 1 | Operator i papiri | Odgovor Srca, ugovor o obradi i procjena učinka potpisani |
| 2 | Proba prijave u AAI Labu | Prijava radi u Labu |
| 3 | Pilot sa stvarnom prijavom | Stvarni korisnici; popis studenata iz datoteke je dovoljan |
| 4 | ISVU s jednim fakultetom, samo čitanje | Prijelaz semestra bez ručnog popravka, isprobano opozivanje |
| 5 | Više fakulteta i Merlin | Merlin (LTI 1.3) prije unosa ocjena u ISVU |
| 6 | Na zahtjev | |

Pilot ne čeka ISVU. Korak 4 smije početi prije kraja pilota ako su ugovor, procjena učinka i ovlast fakulteta spremni.

Uloge i arhitektura (ARH-*, IDN-*, PLT-*) rade se ovim redom: sigurnost i trag, jedan model uloga, radnje nastavnika na predaji, funkcije bez korisničkog puta, jedna API površina po funkciji, reprodukcija, lanac ugovora i čišćenje, zasloni za gotove funkcije poslužitelja.

Fakultet iz prijave (FAK-1 do FAK-28): organizacija iz AAI-ja određuje fakultet, njegove profile iz Lekte i profil po vrsti rada. Prioritet: izbor studenta za rad, pa promjena ustanove, pa zadana vrijednost, pa opća pravila s porukom „Za tvoj fakultet još nemamo pravila”. FAK-14 i FAK-15 idu prije prve stvarne prijave i prije FAK-3; zatim FAK-3 do 11, pa ostalo.

## Popis zadataka

- Prijava i ISVU: 21 zadatak koraka 0 i AAI-1 do AAI-158 (tablica i stanje u [PLAN-PRIJAVA-ISVU.md](../PLAN-PRIJAVA-ISVU.md) i `stavke.jsonl`). IDN-1-SRV dopušta studentu zatražiti mentora i kad ustanova, a ne AAI, potvrdi studij i godinu.
- Uloge: [kartice](uloge-kartice.md) (prijenos [ULOGE-ZADACI.md](../ULOGE-ZADACI.md)) i [ARHITEKTURA-ULOGA.md](../ARHITEKTURA-ULOGA.md). Val 1 bez poslužitelja, val 2 temelji poslužitelja pa zasloni, val 3 kritično uz neovisni pregled, val 4 nova uloga administratora cijele aplikacije. Zadaci označeni K traže ODOBRENO na točnoj glavi.
- Operater i administracija: nalazi i prijedlozi u web repozitoriju (`docs/nalazi/nove-funkcije-7-operater-administracija.md`).
- Izvještaji za ustanovu ([ANALITIKA-USTANOVA-ISTR.md](../ANALITIKA-USTANOVA-ISTR.md)): SRV-ANALITIKA-USTANOVA (zbirno korištenje, brojevi na 5, skupine ispod 5 prazne, bez teksta i bez osoba), WEB-ANALITIKA-USTANOVA-PLOCA, WEB-ANALITIKA-ZBIRNO-MONTIRANJE, SRV-ANALITIKA-GRUPE, WEB-ANALITIKA-NASTAVNIK-RED, WEB-ANALITIKA-IZVJESCE (izvještaj dekanu, nije ocjena nastavnika ni kolegija). Provjera zbirnih brojki: [istrazivanja/ANALITIKA-ZBIRNO-PROVJERA.md](../istrazivanja/ANALITIKA-ZBIRNO-PROVJERA.md).
- Kolegiji iz ISVU-a (ISVU-KOLEGIJI-ISTR, val 22): dogovor s ustanovom, sintetički pregled, probna provjera, kontrolirana usporedba koju pregledava administrator, upisi zasebnom odlukom. Ručni unos ostaje i konflikt se ne rješava sam. Dok nema pisane ovlasti, podaci o kolegiju unose se ručno.
- Poslovi P23 i P29 do P39 (AAI Lab, produkcijska registracija, sjednice i odjava, ISVU put, sinkronizacija): [MASTER-5-DIO-7](../MASTER-5-DIO-7-PRAVNO-GDPR-AAI-ISVU.md). Pravni dio pripada području 7 (sigurnost, privatnost i pravo).
- Povijesna analiza izvora: [AAI-ISVU-ISTRAZIVANJE-2026-12-24.md](../istrazivanja/AAI-ISVU-ISTRAZIVANJE-2026-12-24.md).

## Prihvat po poslu

Posao završava dokazom na stagingu. Prijava: prijava, odjava i opoziv rade s izmišljenim davateljem, a u koraku 2 u AAI Labu. Uloge: osoba iz druge ustanove i osoba bez odnosa dobivaju odbijeno. ISVU: ponovljen uvoz ne udvostručuje, nova godina ne prepisuje staru, neusklađen zapis ide na pregled, nedostupan izvor ne prekida rad.

## Glavni rizici

- Stvarni AAI ne daje godinu i trajanje studija, pa uvjet za mentorstvo ovisi o potvrdi ustanove.
- Odgovor Srca o spremanju atributa (Pravilnik, čl. 34) nedostaje prije stvarnih studenata.
- Ustanova se i dalje uvodi ručno (ugovor, administrator, ključ potpisivanja); prijava je ne stvara.
- Uvoz s javnih stranica mogao bi ugroziti kasniju dopuštenu integraciju.

## Otvoreno (odlučuje Daniel)

| # | Pitanje | Do kada | Izvor |
| --- | --- | --- | --- |
| 1 | Tko je operator prijave (preporuka: FPZG za probu i pilot, partner tvrtka kad postoji) | prije koraka 1 | PLAN-PRIJAVA-ISVU §9 |
| 2 | Poslati Srcu jedan paket od pet pitanja | odmah | isto |
| 3 | Zadržati „samo AAI@EduHr” i za vanjske mentore (preporuka: da) | prije pilota | isto |
| 4 | Smije li ustanova sama potvrditi studij i godinu prije ISVU-a (preporuka: da, uz zapis tko je potvrdio) | prije koraka 3 | isto |
| 5 | Vidi li dekan brojke po nastavniku i broj upita pomoćniku (nikad postotak UI-a) | prije pilota | ANALITIKA-USTANOVA OQ-1, OQ-2 |
| 6 | Nova svrha obrade za izvještaje (procjena učinka) i odobrenje novih funkcija u bazi | prije stvarnih studenata | OQ-3, OQ-4 |
| 7 | Pisani upit Srcu ili FPZG-u o dopuštenom izvoru podataka o kolegijima | prije koraka 4 | KOL-ISVU-JAVNO §6 |
| 8 | Bilježenje grešaka preglednika (GlitchTip) | uz poslužitelj | ULOGE-ZADACI §6 |

Vanjska čekanja: Srce (registracija, Lab, spremanje atributa, drugi faktor, ISVU za više fakulteta), fakultet (operator, procjena učinka, rok čuvanja, pristup ISVU-u, probne osobe, dva administratora), pravnik, Merlin LTI 1.3.

## Izvori koje ovaj plan zamjenjuje

PLAN-PRIJAVA-ISVU, AAI-ISVU-ISTRAZIVANJE-2026-12-24, ARHITEKTURA-ULOGA, ULOGE-ZADACI, FAKULTET-AUTOMATSKI, ANALITIKA-USTANOVA-ISTR, istrazivanja/ANALITIKA-ZBIRNO-PROVJERA te ISVU dio MASTER-5-DIO-7. Iz drugih repozitorija: nalazi o operateru i administraciji (web) i istraživanje kolegija iz ISVU-a (poslužitelj).

`prijava-isvu/stavke.jsonl` ostaje popis zadataka ovog područja.

Popis i sudbina svake datoteke su u [POPIS-PLANOVA.md](../POPIS-PLANOVA.md). Stare datoteke ostaju dok `scripts/plan-pokrivenost.mjs` ne potvrdi da su njihovi zadaci i odluke preneseni.

Daljnje preneseni redci: [prijava-uloge-ustanove-i-isvu-odluke-2.md](prijava-uloge-ustanove-i-isvu-odluke-2.md).
