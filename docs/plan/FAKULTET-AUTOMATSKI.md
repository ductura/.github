# Fakultet se postavlja sam pri prijavi (FAK-1 do FAK-13)

**Odluka korisnika (23. 12. 2026.):** aplikacija sama prepoznaje fakultet iz AAI prijave i po njemu postavlja sve: pravila rada, citiranje, naslovnicu, provjere, logo, boje i tekstove. Administrator ne mora ništa odabrati. Vrijedi za sve uloge i sve fakultete.

## Kako radi

1. AAI pri prijavi šalje domenu matične ustanove (`hrEduPersonHomeOrg`). Ne čita se e-mail i korisnik je ne može promijeniti.
2. Poslužitelj iz domene zna sastavnicu (npr. FSB), a iz nje njezine Lektine profile.
3. Za svaki rad bira profil prema vrsti rada (seminarski, završni, diplomski, doktorski) i studiju.
4. Sve ostalo čita se iz tog profila.

**Tko ima prednost**, od jačeg prema slabijem:

| Red | Izvor | Kada |
|---|---|---|
| 1 | izbor za pojedini rad | student je u „Zahtjevi rada” izabrao druga pravila, kao i danas |
| 2 | promjena ustanove | administrator želi drukčije; nije obvezno |
| 3 | **automatski** | domena, vrsta rada i studij; zadano za sve |
| 4 | opća pravila | za fakultet nema pravila; piše „Za tvoj fakultet još nemamo pravila” |

FPZG vrijedi samo za FPZG. Nikad nije zamjena za drugi fakultet.

## Stanje (Institution_server i web `main`, 22. 12. 2026.)

| Dio | Nalaz |
|---|---|
| Prepoznavanje ustanove | radi: `identity.open_session`, nepoznata domena se odbija |
| Lektini paketi na poslužitelju | 479 paketa za 132 sastavnice |
| Popis profila koji se smiju koristiti (`lekta-profiles.ts`) | 141 profil; pokriva 136 paketa i **samo 37 sastavnica** |
| Veza domene i pravila | ne postoji; `lekta.profile` postavlja administrator, i to jedan za cijelu ustanovu |
| Stil citiranja bez postavke | FPZG (`catalogue.ts`), i u webu (`citation-styles/catalog.ts`) |
| Stil u predlošcima i konfiguraciji ustanove | ugovor dopušta samo `fpzg` |
| „Kostur rada” i dio alata u editoru | izmišljeni fakulteti (`editor/rules/profiles.ts`) |
| Logo i pozdrav pri ulasku | samo student i nastavnik |
| Boje fakulteta | ne postoje (ADM-ZNK-1) |
| Tekst o uporabi alata | članak 8. FPZG-ovih smjernica, za sve |

Jedan profil po ustanovi nije dovoljan: Lekta ima 365 parova sastavnice i vrste rada. U 311 parova profil je jedan pa se bira sam; u 54 ih je više, pa treba znati i studij.

Od paketa s pravilom o citiranju, 103 imaju potvrđeno pravilo, a 63 nepotvrđeno. Ostali ga nemaju.

## Zadaci

Svaki SRV zadatak najprije mijenja ugovor, a web gradi na spojenom ugovoru. „K” znači kritično. Nijedan zadatak ne mijenja sadržaj Lektinih pravila.

### Poslužitelj

| ID | Zadatak | Gotovo kad | Krit. | Ovisi |
|---|---|---|---|---|
| FAK-1-SRV | Imenik fakulteta: domena → sastavnica, naziv, sveučilište. Domene se prepisuju iz javnog AAI popisa matičnih ustanova, uz datum i izvor | svaka od 132 sastavnice ima domenu ili je na popisu „bez domene”; domena koju dijeli više sastavnica označena je i ne pogađa se | K | |
| FAK-2-SRV | Svi ispravni Lektini paketi dostupni su: popis profila izvodi se iz paketa umjesto ručnog popisa | `LEKTA_CATALOG_SKIPPED` je prazan ili svaki izostavljeni paket ima razlog | | |
| FAK-3-SRV | Jedna funkcija koja za rad vraća važeći profil i odakle je (rad, ustanova, automatski, opća). Koriste je sva mjesta koja danas čitaju `lekta.profile`, i u bazi | ista pravila u editoru, izvozu, naslovnici i provjeri; pgTAP za četiri reda prednosti; ustanova bez ijedne postavke dobiva svoja pravila | K | FAK-1-SRV, FAK-2-SRV |
| FAK-4-SRV | Stil citiranja iz važećeg profila; zadani `fpzg` se uklanja. Nepotvrđen stil primjenjuje se uz oznaku „nije potvrđeno”; bez pravila vrijedi opći stil | nijedan drugi fakultet ne dobiva `fpzg`; predani rad zadržava stil iz trenutka predaje (D-332) | K | FAK-3-SRV |
| FAK-5-SRV | `profile.me.get` vraća sastavnicu iz imenika svakoj ulozi, i bez postavke administratora | student, nastavnik, administrator, mrežni inženjer i operater dobivaju svoju sastavnicu | | FAK-1-SRV |
| FAK-6-SRV | Predlošci rada i konfiguracija ustanove primaju stil važećeg profila umjesto samo `fpzg` | stari predlošci se čitaju bez promjene | K | FAK-4-SRV |
| FAK-7-SRV | Dodavanje ustanove iz imenika: operater izabere fakultet, a domena, naziv i sveučilište popune se sami | domenu nije moguće pogrešno upisati za fakultet iz imenika | | FAK-1-SRV |
| FAK-8-SRV | Prijava s domenom iz imenika koja nije uključena vraća poseban razlog, tek nakon potvrđene AAI prijave. Ostala odbijanja ostaju neutralna | odgovor ne otkriva ništa o računu | K | FAK-1-SRV |
| FAK-9-SRV | Početna boja iz palete i podaci u imeniku; ustanova ih može promijeniti (proširuje ADM-ZNK-1-SRV) | boje zadovoljavaju kontrast u svijetloj i tamnoj temi | | FAK-1-SRV, ADM-ZNK-1-SRV |
| FAK-10-SRV | Tekst o uporabi alata i umjetne inteligencije kao podatak fakulteta, s izvorom i datumom | FPZG vidi članak 8.; ostali svoj tekst ili samo pravila zadatka | | FAK-1-SRV |

### Web

| ID | Zadatak | Gotovo kad | Ovisi |
|---|---|---|---|
| FAK-3 | „Zahtjevi rada”, „Kostur rada”, format stranice i alati struke iz važećeg profila; izmišljeni fakulteti brišu se iz aplikacije | novi rad odmah ima dijelove i oblik svojeg fakulteta; uz pravila piše odakle su | FAK-3-SRV |
| FAK-4 | Navodi, popis literature, brzi citat i izvoz u stilu fakulteta kroz Lektin oblikovatelj; nema pada na FPZG | isti izvor daje isti zapis u tekstu, popisu i Wordu | FAK-4-SRV, ED-FAK-02 |
| FAK-5 | Logo, naziv i pozdrav pri ulasku za sve uloge; logo i u bočnoj traci | bez loga stoji kratica fakulteta | FAK-5-SRV |
| FAK-6 | Obrazac predloška rada bez upisanog FPZG-a | stil je unaprijed postavljen i vidljiv | FAK-6-SRV |
| FAK-7 | Čarobnjak za novu ustanovu: izbor fakulteta iz imenika | operater ne upisuje domenu ni naziv | FAK-7-SRV |
| FAK-8 | Poruka „Tvoj fakultet još nije uključen u Ducturu” | ostala odbijanja izgledaju kao danas | FAK-8-SRV |
| FAK-9 | Boja fakulteta kao naglasak; podloga i list ostaju „papir i grafit” | jedno pravilo za boju, bez druge palete | FAK-9-SRV, ADM-ZNK-1 |
| FAK-10 | Tekstovi o uporabi alata iz podataka fakulteta; prvo lice rješava ED-POB-163 | naziv jednog fakulteta ne stoji u općim tekstovima | FAK-10-SRV |
| FAK-11 | Kad je za rad moguće više profila, uzima se studij kolegija; ako ga nema, student jednom izabere svoj studij | nudi se samo popis vlastitog fakulteta; izbor se pamti i može se promijeniti | FAK-3-SRV, ADM-NOV-1-SRV |

### Provjera cjeline

| ID | Zadatak | Gotovo kad |
|---|---|---|
| FAK-12 | Test koji pada kad se naziv, stil ili pravilo jednog fakulteta upiše u opći kod ili tekst | iznimka mora biti na popisu, uz razlog |
| FAK-13 | Lokalna prijava s tri izmišljene ustanove i svih pet uloga, bez ijedne postavke administratora | svaka vidi svoj naziv, znak i boju, a student svoja pravila, citiranje, kostur i izvoz; nijedna ne vidi tuđe |

## Redoslijed

1. FAK-1-SRV i FAK-2-SRV.
2. FAK-3-SRV, FAK-4-SRV i FAK-5-SRV, zatim FAK-3, FAK-4 i FAK-5. Tu nestaje tuđi FPZG.
3. FAK-6 do FAK-8, oba dijela.
4. FAK-9 do FAK-11.
5. FAK-12 ide uz prvi web zadatak, a FAK-13 raste sa svakim korakom.

## Granice

- **Uključivanje ustanove ostaje.** Pravila se postavljaju sama, ali novi fakultet i dalje mora biti dodan u Ducturu, jer ima svoj ugovor, administratora i ključ za potpis. Prijava ne stvara ustanovu.
- **Administrator, mrežni inženjer i operater i dalje se imenuju.** AAI kaže tko je student ili djelatnik, ne i tko upravlja sustavom.
- **Kvaliteta ovisi o Lekti.** Fakultet bez pravila dobiva opća pravila uz jasnu poruku.
- Promjena pravila ne mijenja već predani rad.
- Operater vidi izgled svoje ustanove; to mu ne daje pristup podacima drugih.
- **Neprovjereno:** odgovara li `hrEduPersonHomeOrg` točno domeni s javnog popisa. Potvrđuje se u FAK-1-SRV i pri prvoj stvarnoj AAI prijavi (S4 u `PLAN-MIGRACIJE.md`), koja još nije isprobana.

Izvor domena: https://www.aaiedu.hr/statistika-i-stanje-sustava/maticne-ustanove
