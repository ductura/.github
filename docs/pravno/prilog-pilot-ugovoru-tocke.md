# Prilog pilot ugovoru: šest točaka zaštite studenta i fakulteta (nacrt)

> **NACRT, nije pravni savjet ni pravno mišljenje, i nije poslan nikome.** Dokument je samo nacrt priloga pilot ugovoru; ne šalje se fakultetu ni drugoj strani dok Daniel ne odluči. **Konačni pravni tekst potvrđuje Daniel (uz pravnika).** Mjesta `[UPIŠI: …]` popunjavaju Daniel ili fakultet, a `[PRAVNIK]` čekaju pravnika. Dokument ne sadrži osobne podatke ni tajne.
>
> Zadatak: DOK-PILOT-UGOVOR-TOCKE (`dok-pilot-ugovor-tocke`). Osnova: Danielov komentar „Može da, sve napravi” (18. 12. 2026., Ductus#2074, c.7826641994, točka 2). Stanje činjenica: `ductura/.github` `main` @ `0e4e2b5` i javni popis spojenih PR-ova u `ductura/Institution_server`, 20. 12. 2026.

## 0. Kako čitati

- Uz svaku točku stoji **predloženi tekst** za prilog i tablica **što ga ispunjava** (zadatak ili dokument) sa **stanjem**.
- Stanja: **spojeno** (PR je u `main`), **u redu** (rad postoji, ali nije spojen u `main` ili je dokument predložak), **nije pokriveno** (nema spojenog ni otvorenog rada koji to potvrđuje, ili zadatak čeka vanjski odgovor).
- Stanje je provjereno po naslovima i datumima spajanja PR-ova, ne po ponovljenom testu. Što nije moglo biti potvrđeno, tako i piše.
- **Granice nacrta.** Ovaj dokument ne tvrdi: da Turnitin ili drugi vanjski alat trenira generativni AI, da je izmjena EULA-e ili uvjeta stupila na snagu, niti da Ductura ima bazu sličnosti, prijavu AAI@EduHr ili ISVU gotove. Postotak sličnosti s izvorima (D-260 t. 5) i oznaka podudaranja ostaju neuključeni dok ne stigne pravno mišljenje i DPIA (vidi `eu-ai-akt-klasifikacija.md`, redak F4).

## 1. Sažetak

| # | Točka priloga | Što je pokriveno | Što nije |
| --- | --- | --- | --- |
| 1 | Rad je vlasništvo studenta | tekst nacrta; `UVJETI-KORISTENJA.md` ima samo oznaku [PRAVNIK] | licenca i odnos prema pravilniku fakulteta čekaju pravnika |
| 2 | Zabrana treniranja i slanja u tuđe baze za usporedbu | tekst nacrta; politika privatnosti ne koristi podatke za oglašavanje | nema zasebnog zadatka koji to provodi tehnički; ostaje ugovorna obveza |
| 3 | Bez jednostrane izmjene i EULA-e za predaju | tekst nacrta | `UVJETI-KORISTENJA.md` §8 i pitanje 4 („je li pristanak uvjet pristupa nastavi”) otvoreni |
| 4 | EU, DPA, DPIA, podizvođači | EVID-DPA i EVID-DPIA-ULAZ spojeni; popis podobrađivača u SRV-u | DPIA fakulteta nije provedena; dio podobrađivača „nije u repou” |
| 5 | Čuvanje i brisanje, test brisanja | rok obavijesti spojen; zapis brisanja spojen | PRAVO-BRISANJE i NF-A-GDPR-BRISANJE-* nisu pokriveni; rokovi većine klasa nisu određeni |
| 6 | Izlaz i izvoz bez naknade | izvoz svih radova i izvoz evidencije spojeni | izvoz ustanove (izlaz) nije spojen, SRV#1530 je otvoren |

## 2. Točke priloga

### Točka 1. Rad je vlasništvo studenta

**Predloženi tekst.**
1.1. Autorska prava na rad ostaju kod studenta, autora. Ugovor ih ne prenosi na Fakultet ni na Ducturu.
1.2. Ductura nema licencu na radove izvan pružanja Usluge Fakultetu: pohrana, prikaz studentu i nastavniku kojemu je rad predan, izvoz i tehnička zaštita. Ductura rad ne objavljuje, ne prodaje i ne koristi u druge svrhe. `[PRAVNIK: je li dovoljna ograničena licenca za pružanje usluge i odnos prema pravilniku Fakulteta o intelektualnom vlasništvu]`

**Što ispunjava**

| Izvor | Stanje | Napomena |
| --- | --- | --- |
| `docs/pravo/UVJETI-KORISTENJA.md` §5 (autorska prava ostaju kod autora) | u redu | nacrt; licenca je označena [PRAVNIK] |
| `popis-za-pravnika.md` (pitanje o licenci, opseg bez objave i bez treniranja) | u redu | pitanje je postavljeno, odgovor nema |
| EVID-DPA (`ugovor-o-obradi-dpa.md`, svrha obrade čl. 3.1) | spojeno (.github#170) | predložak; svrha obrade je pružanje usluge |

### Točka 2. Zabrana treniranja i slanja u tuđe baze za usporedbu bez pisane suglasnosti fakulteta

**Predloženi tekst.**
2.1. Ductura ne smije radove studenata ni evidenciju nastanka teksta koristiti za treniranje, prilagodbu ni ocjenu generativnih modela, klasifikatora ni detektora, uključujući i kad su podaci anonimizirani ili agregirani.
2.2. Iznimka je moguća samo uz **prethodnu pisanu suglasnost Fakulteta** za točno opisanu svrhu, opseg i trajanje.
2.3. Ductura ne dopušta takvu uporabu ni podobrađivačima; podobrađivači koji primaju sadržaj rada obvezuju se da ga ne koriste za treniranje `[PRAVNIK: formulacija obveze podobrađivača]`.
2.4. Ductura radove studenata, njihove dijelove ni otiske teksta ne šalje niti daje na raspolaganje bazama za usporedbu radova trećih strana (npr. Turnitin). Iznimka je moguća samo uz prethodnu pisanu suglasnost Fakulteta za točno navedeni alat, uz obavijest studentu `[PRAVNIK: osnova i oblik obavijesti studentu]`.
2.5. Ako Fakultet rad preuzme i sam ga provjeri vanjskim alatom, o tome odlučuje i odgovara Fakultet. Kad alat nudi provjeru bez trajne pohrane rada u bazu za usporedbu, Fakultet bira tu mogućnost, osim ako njegovi propisi traže pohranu `[PRAVNIK: smije li se ovo ugovoriti kao obveza Fakulteta]`.

**Što ispunjava**

| Izvor | Stanje | Napomena |
| --- | --- | --- |
| `popis-za-pravnika.md` (pitanje o izjavi da se radovi ne koriste za treniranje, D-260 t. 4) | u redu | pitanje postavljeno pravniku |
| `DPIA-OPENAI.md` §5 i `ugovor-o-obradi-dpa.md` (pomoćnik u čitanju) | u redu | izvor OpenAI-ja navodi da se podaci API-ja ne koriste za treniranje; AI pomoćnik je isključen za prave studente do DPIA i mišljenja |
| Tehnička provedba (zabrana izvoza radova u korpus) | nije pokriveno | nema zadatka; ostaje ugovorna obveza i pregled uvjeta podobrađivača |
| Zabrana slanja u bazu treće strane (2.4) | nije pokriveno | nema zadatka ni provjere koja to tehnički sprječava; ostaje ugovorna obveza |
| Provjera vanjskim alatom koju radi Fakultet (2.5) | nije pokriveno | Ductura ne može spriječiti učitavanje preuzetog rada; postoji li u licenciji Fakulteta postavka bez pohrane, treba potvrditi sa Srcem |

### Točka 3. Bez jednostrane izmjene uvjeta i EULA-e za predaju

**Predloženi tekst.**
3.1. Uvjeti ovog priloga i ugovora ne mogu se mijenjati jednostrano. Izmjena vrijedi samo uz pisani pristanak Fakulteta.
3.2. Student ne mora prihvatiti nikakve posebne uvjete korištenja, licencu ni EULA-u Ducture da bi predao rad ili pratio nastavu. Predaja rada ne smije ovisiti o pristanku koji nije nužan za pružanje usluge.
3.3. Svaka promjena uvjeta objavljuje se unaprijed `[UPIŠI: rok obavijesti]`, a Fakultet je može odbiti; do dogovora vrijedi dotadašnji tekst.

**Što ispunjava**

| Izvor | Stanje | Napomena |
| --- | --- | --- |
| `UVJETI-KORISTENJA.md` §8 „Izmjene”, pitanje 4 | u redu | nacrt; je li pristanak uvjet pristupa nastavi, otvoreno [PRAVNIK] |
| Verzionirani uvjeti i zapis prihvaćanja (D-301) | nije pokriveno kao zasebni zadatak | opisano u `popis-za-pravnika.md`; nacrt ne tvrdi da je izmjena uvjeta ili EULA-e stupila na snagu |

### Točka 4. Podaci u EU, DPA i DPIA prije pravih podataka, popis podizvođača

**Predloženi tekst.**
4.1. Osobni podaci obrađuju se na lokacijama u Europskom gospodarskom prostoru. Prijenos izvan EGP-a samo uz pisanu suglasnost Fakulteta i valjanu osnovu prijenosa (DPA, SCC ili DPF).
4.2. Prije nego što se u Usluzi obrade podaci stvarnih studenata, moraju biti potpisan ugovor o obradi (čl. 28. GDPR-a) i provedena procjena učinka (DPIA) koju vodi Fakultet.
4.3. Ductura vodi i na zahtjev dostavlja **popis podobrađivača** s lokacijom obrade te unaprijed javlja svaku promjenu; Fakultet ima pravo prigovora `[UPIŠI: rok]`.

**Što ispunjava**

| Izvor | Stanje | Napomena |
| --- | --- | --- |
| EVID-DPA: `ugovor-o-obradi-dpa.md` | spojeno (.github#170) | predložak; preduvjet: Ductura mora biti pravna osoba |
| EVID-DPIA-ULAZ: `dpia-ulaz-za-fakultet.md` | spojeno (.github#173) | ulaz za fakultet, nije sama DPIA; DPIA je dužnost voditelja obrade |
| Popis podobrađivača: `docs/privacy/09-popis-podobradivaca.md` u SRV-u (DOK-PODOBRADITELJI-DPA) | spojeno u SRV `main` | neki podobrađivači označeni „nije u repou” (npr. e-pošta, nadzor dostupnosti) |
| Evidencija aktivnosti obrade (EVID-EVIDENCIJA-OBRADE) i mjere (EVID-TOM) | spojeno (.github#177, #179) | prate se uz DPA |
| Stvarna DPIA fakulteta i potpisani DPA | nije pokriveno | ne postoje; do tada samo izmišljeni podaci |

### Točka 5. Čuvanje i brisanje, test brisanja; sličnost i dijeljenje među fakultetima

**Predloženi tekst.**
5.1. Rokovi čuvanja određuju se po klasi podataka i upisuju u katalog; podatak bez određenog roka ne briše se samostalno, ali se rok mora odrediti prije prvih stvarnih studenata `[UPIŠI: rokovi po klasama]`.
5.2. Po isteku roka i na zahtjev Fakulteta Ductura briše podatke te **pisano potvrđuje brisanje** (DPA čl. 9). Brisanje iz sigurnosnih kopija odvija se prema isteku njihova roka; do tada su podaci izolirani.
5.3. **Test brisanja:** prije stvarnih podataka i nakon svake bitne promjene brisanja Ductura Fakultetu pokazuje provedeno brisanje na izmišljenim podacima, uz zapis o brisanju koji ne sadrži sadržaj izbrisanog.
5.4. **Baza sličnosti** postoji samo ako je Fakultet izričito ugovori; bez toga radovi se ne uspoređuju s radovima drugih studenata ni drugih fakulteta.
5.5. Radovi i evidencija ne dijele se među fakultetima bez pisane suglasnosti svakog uključenog fakulteta.

**Što ispunjava**

| Izvor | Stanje | Napomena |
| --- | --- | --- |
| NF-S-ROK-BRISANJA-SRV (obavijest 30 dana prije brisanja po roku čuvanja) | spojeno (SRV#1606, 13. 12. 2026.) | prvi PR #1586 zatvoren, spojen kroz vlak #1606 |
| Zapis brisanja i potpisana kontrolna točka (SRV-1301, SRV-1302) | spojeno (SRV#576, #578) | `erasure tombstone`, potpisani zapis brisanja |
| `ROKOVI-CUVANJA.md` (stanje rokova) | u redu | samo sesije imaju rok (30 dana); ostale klase rok nemaju, [PRAVNIK] |
| PRAVO-BRISANJE | nije pokriveno | nema spojenog ni otvorenog PR-a pod tim imenom; stanje se mora potvrditi s orkestratorom |
| NF-A-GDPR-BRISANJE-* (SRV i WEB) | nije pokriveno | zadatak čeka vanjski odgovor (redoslijed Poslužitelja, stavka 10); nije započet |
| Test brisanja kao zasebna provjera | nije pokriveno | ovisi o prethodna dva retka |
| Baza sličnosti i dijeljenje među fakultetima | nije pokriveno | **Ductura nema bazu sličnosti**; postotak sličnosti (D-260 t. 5) čeka pravno mišljenje i DPIA |

### Točka 6. Izlaz: izvoz radova, verzija, komentara i evidencije bez naknade

**Predloženi tekst.**
6.1. Pri prestanku ugovora i na zahtjev tijekom trajanja Ductura Fakultetu i studentima **bez naknade** daje izvoz radova, njihovih verzija, komentara i evidencije nastanka teksta u otvorenom, strojno čitljivom obliku `[UPIŠI: formati]`.
6.2. Rok za izvoz je `[UPIŠI: rok]`; nakon potvrde primitka slijedi brisanje po točki 5.
6.3. Student može izvesti vlastite radove i evidenciju neovisno o Fakultetu.

**Što ispunjava**

| Izvor | Stanje | Napomena |
| --- | --- | --- |
| NF-S-IZVOZ-SVE-SRV (student izvozi sve svoje radove odjednom) | spojeno (SRV#1613, 13. 12. 2026.) | prvi PR #1611 zatvoren, spojen kroz vlak #1613 |
| NF-S-EVID-IZVOZ-SRV (izvoz evidencije do zadnje potvrđene revizije) | spojeno (SRV#1427, 10. 12. 2026.) | prvi PR #1424 zatvoren, spojen kroz vlak #1427 |
| POST-SRV-MOJI-PODACI (preuzimanje vlastitih podataka za svaku ulogu) | u redu | PR #1771 zatvoren bez spajanja pod tim imenom; provjeriti kroz vlak |
| Izlaz ustanove i izvozni posao (PRAVO-IZVOZ-USTANOVA, M10.6-P02) | u redu | SRV#1530 je otvoren, nije spojen; preklapa se s NF-O-IZLAZ-SRV |
| NF-S-EVID-IZVOZ-* na strani sučelja | nije pokriveno | spojeni zadatak je poslužiteljski; sučelje nije provjereno |

## 3. Otvoreno za Daniela

1. Dokument je samo nacrt. Odlučiti hoće li se i kada slati fakultetu; do tada ne ide nikome.
2. PRAVO-BRISANJE i NF-A-GDPR-BRISANJE-*: potvrditi stvarno stanje ili izdati zadatak; bez toga točka 5 nema ispunjen test brisanja.
3. Izlaz ustanove (SRV#1530) je otvoren; točka 6.1 za ustanovu vrijedi tek kad se spoji.
4. Licenca, EULA i pristanak kao uvjet pristupa (točke 1 i 3) čekaju pravnika.
5. Rokovi čuvanja po klasama (točka 5.1) nisu određeni.
6. Prije slanja nacrta potvrditi sa Srcem nudi li Turnitin u nacionalnoj licenciji provjeru bez pohrane rada (točka 2.5).
