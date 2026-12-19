# Radni prostor po mjeri korisnika (19. 12.)

Daniel je 19. 12. zatražio ovaj plan. Korisnik sam slaže svoj zaslon, kao u Chromeu i u aplikaciji Claude:
- svaka ploča se razvlači koliko korisnik želi;
- ekrani se otvaraju u karticama i slažu jedan uz drugi;
- bočna traka se pojavljuje kad joj priđe miš i skriva kad ode.

Vrijedi svugdje: u editoru, kod nastavnika, studenta, admina i operatera, te za sve pomoćne ploče.

**Kada:** tek nakon vrata 3 („Dizajn svega”, §8). Uvjet je da su sve funkcije aplikacije napravljene i vizualno razrađene. Do tada se ništa od ovoga ne gradi. Zadaci ulaze u `red.json` tek kad orkestrator javi da su vrata 3 prođena.

---

## 1. Što korisnik dobiva

| # | Mogućnost | Primjer |
|---|---|---|
| 1 | **Razvlačive ploče** | Nastavnik proširi rad studenta, a rubriku suzi. Dvoklik na ručku vraća zadanu širinu. Povlačenje do ruba skriva ploču. |
| 2 | **Bočna traka: prikvačena ili samoskrivajuća** | Kad nije prikvačena, otvara se kad miš priđe rubu ili ikoni i zatvara kad ode. Dok je u njoj fokus tipkovnice, ostaje otvorena. |
| 3 | **Kartice unutar aplikacije** | Ctrl + klik ili srednji klik otvara ekran u novoj kartici. Kartice se mogu premještati povlačenjem, prikvačiti i zatvoriti. Nakon osvježavanja vraćaju se iste. |
| 4 | **Podjela zaslona** | Karticu povučeš na rub i zaslon se dijeli na 2 do 4 dijela. Primjeri: nastavnik uz dva rada usporedno, student uz svoj rad i povratnu informaciju. |
| 5 | **Izdvajanje u zaseban prozor** | Kartica ide u novi prozor preglednika, npr. na drugi monitor. Prijava i stanje ostaju zajednički. |
| 6 | **Pomoćne ploče se slažu gdje korisnik želi** | Lekta, komentari, rubrika, izvori, povijest verzija: lijevo, desno, dolje ili kao kartica. |
| 7 | **Spremljeni rasporedi** | „Ocjenjivanje”, „Pisanje”, „Pregled sustava”. Uz to „Vrati zadano” i zadani raspored po ulozi. Spremaju se uz račun, pa vrijede na svakom računalu. |

---

## 2. Granice (ne pregovara se)

- **Ispit i zaključan rad:**
  - Kad je rad u načinu ispita ili zaključan za predaju, raspored je zaključan.
  - Nema novih kartica ni izdvajanja u prozor.
  - Isti rad ne smije biti otvoren dvaput za pisanje.
- **Isti dokument u dvije ploče:** samo jedna ploča piše, a ostale su samo za čitanje i to jasno pokazuju. Spremanje, trag unosa i evidencija ostaju jednaki kao danas.
  - Ovo je kritično po §4: pregled LAB-SIGURNOST i ODOBRENO.
- **Uloge i prava:**
  - Kartica nikad ne miješa uloge.
  - Prava se provjeravaju po ekranu kao i danas.
  - Spremljeni raspored ne čuva sadržaj radova, nego samo koji su ekrani i ploče otvoreni i koje su širine.
- **400 px (mobitel):** nema podjele ni razvlačenja. Kartice postaju popis, a ploče se slažu jedna ispod druge.
- **Pristupačnost:**
  - Svaka ručka je razdjelnik dostupan s tipkovnicom (strelice, Home i End, Enter za skrivanje).
  - Ima čitljiv naziv i vrijednost.
  - Sve što radi mišem radi i tipkovnicom.
  - Samoskrivanje poštuje smanjeno kretanje i ima kašnjenje, da se traka ne otvara slučajno.
- **Izgled:**
  - Sve u stilu oglednog rada: tanke ručke vidljive tek pri prilasku, bez kartica oko sadržaja, bez obojene lijeve trake.
  - Animacije su iste kao u oglednom radu.
- **Licence:** samo MIT, BSD, Apache-2.0 ili ISC (§6). Polazište je vlastita komponenta `SideShell` u `packages/ui`, koja već ima razdjelnik.
  - Ako treba biblioteka, kandidati su `react-resizable-panels` i `@dnd-kit` (obje MIT).
  - Svaka se prije uvođenja provjerava.

---

## 3. Faze

| Faza | Što | Linija | K |
|---|---|---|---|
| R0 | Prototip u Figmi i lokalno za sve uloge; Daniel bira ponašanje | DS | |
| R1 | Osnovni dijelovi u `packages/ui`: razdjelnik, ploča, traka kartica, mjesto za slaganje | DS | |
| R2 | Bočna traka: prikvačena ili samoskrivajuća, za sve uloge | DS | |
| R3 | Razvlačive ploče na svim ekranima s dvije ili više ploča | DS + LE (editor) | |
| R4 | Kartice unutar aplikacije, s vraćanjem nakon osvježavanja | DS + PIS (logika) | |
| R5 | Podjela zaslona (2 do 4 dijela) | DS + PIS | |
| R6 | Izdvajanje u zaseban prozor, usklađivanje među prozorima | PIS | |
| R7 | Spremanje rasporeda uz račun: ugovor i tablica | SRV, pa PIS | K (migracija) |
| R8 | Editor: jedna ploča piše, zaključavanje u ispitu, trag unosa | LE + LAB | K |
| R9 | Provjera cjeline: e2e, axe, 4 širine, više prozora | Graditelj | |

R1 i R2 mogu odmah nakon R0. R3 do R6 idu paralelno po ulogama. R7 i R8 su kritični.

---

## 4. Zadaci (upisuju se u `red.json` nakon vrata 3)

| ID | Što | Linija | Ovisi | K |
|---|---|---|---|---|
| RAD-0 | Prototip ponašanja (ploče, kartice, podjela, samoskrivajuća traka) za studenta, nastavnika, admina i operatera | DS | | |
| RAD-UI-1 | `Splitter` i `Panel` u `packages/ui` (tipkovnica, dvoklik, skrivanje na rubu) | DS | RAD-0 | |
| RAD-UI-2 | `TabStrip`: premještanje, prikvačivanje, zatvaranje, popis na 400 px | DS | RAD-0 | |
| RAD-UI-3 | `DockArea`: slaganje pomoćnih ploča lijevo, desno, dolje ili kao kartica | DS | RAD-UI-1 | |
| RAD-BOK-1 | Samoskrivajuća bočna traka za sve uloge, s gumbom za prikvačivanje | DS | RAD-0 | |
| RAD-PLO-1 | Razvlačive ploče: nastavnik (pregled rada, rubrika, zbirni pregled) | DS + NAS | RAD-UI-1 | |
| RAD-PLO-2 | Razvlačive ploče: student (rad, povratna informacija, izvori) | DS + STD | RAD-UI-1 | |
| RAD-PLO-3 | Razvlačive ploče: admin i operater (popisi s pojedinostima) | DS + PIS | RAD-UI-1 | |
| RAD-PLO-4 | Editor: razvlačive pomoćne ploče (Lekta, komentari, struktura) | LE | RAD-UI-3 | |
| RAD-KAR-1 | Kartice unutar aplikacije: otvaranje, vraćanje nakon osvježavanja, najviše 12 | PIS | RAD-UI-2 | |
| RAD-POD-1 | Podjela zaslona povlačenjem kartice na rub (2 do 4 dijela) | PIS | RAD-KAR-1 | |
| RAD-PRO-1 | Izdvajanje kartice u zaseban prozor, usklađivanje stanja među prozorima | PIS | RAD-KAR-1 | |
| RAD-SPR-SRV | Ugovor i tablica za spremljene rasporede (bez sadržaja radova) | SRV | | K |
| RAD-SPR-1 | Imenovani rasporedi, zadani po ulozi, „Vrati zadano” | PIS | RAD-SPR-SRV, RAD-POD-1 | |
| RAD-ED-1 | Isti rad u dvije ploče: jedna piše, ostale čitaju; zaključavanje u ispitu | LE + LAB | RAD-POD-1 | K |
| RAD-QA-1 | E2e i axe za cijeli radni prostor, 4 širine, dva prozora | Graditelj | sve | |

Svaki WEB zadatak ima par -IZGLED (DS) sa snimkama na 1440, 1250, 1050 i 400 px. Daniel ga vidi lokalno prije PR-a.

---

## 5. Odluke (Daniel 19. 12.)

1. **Bočna traka je zadano prikvačena.** Samoskrivanje korisnik bira sam.
2. **Najviše 4 dijela zaslona na velikim zaslonima, a 2 na manjima** (do 1250 px). Na 400 px nema podjele.
3. **Student smije imati više svojih radova otvorenih za pisanje istodobno**, svaki u svojoj kartici ili dijelu zaslona, kao kartice u Chromeu.
   - Granica iz §2 i dalje vrijedi: **isti** rad piše samo jedna ploča, a ostale ga samo čitaju.
   - U ispitu je raspored zaključan.
