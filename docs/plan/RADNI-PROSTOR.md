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
- **Pristupačnost (WCAG 2.2 AA):**
  - Svaka ručka je razdjelnik po obrascu WAI-ARIA „Window Splitter”: `role="separator"`, vrijednost i naziv; strelice pomiču, Enter skriva i vraća, Home i End, **F6 prelazi s ploče na ploču**.
  - **Svako povlačenje ima zamjenu bez povlačenja (2.5.7):** u izborniku kartice „Podijeli desno”, „Podijeli dolje”, „Premjesti u dio 2” i promjena veličine tipkovnicom.
  - **Ciljevi najmanje 24 × 24 px (2.5.8):** crta ručke smije biti 1–2 px, ali područje za hvatanje ima najmanje 24 px (na dodir oko 37 px).
  - Ručka se pokazuje i kad do nje dođe **fokus tipkovnice**, ne samo miš.
  - Fokus: nova kartica ili ploča dobiva fokus na naslovu ili u editoru; nakon zatvaranja fokus ide na susjednu karticu. Otvaranje, zatvaranje i premještanje najavljuje čitač zaslona.
  - Povećanje 400 % (1.4.10) svodi se na jedan stupac, kao na 400 px.
  - Sve animacije poštuju smanjeno kretanje.
- **Samoskrivajuća traka (kad je korisnik uključi):**
  - otvara se tek nakon zadržavanja miša od **oko 300–500 ms**, a zatvara se s malim kašnjenjem;
  - koso kretanje miša prema traci ne zatvara je („sigurni trokut”);
  - na dodirnim zaslonima nema otvaranja prelaskom miša, nego vidljiv gumb ili povlačenje s ruba;
  - brojke se potvrđuju testom s korisnicima u R0.
- **Izgled:**
  - Sve u stilu oglednog rada: tanke ručke, vidljive pri prilasku miša ili fokusu, bez kartica oko sadržaja, bez obojene lijeve trake.
  - Animacije su iste kao u oglednom radu.
- **Licence:** samo MIT, BSD, Apache-2.0 ili ISC (§6). Polazište je vlastita komponenta `SideShell` u `packages/ui`, koja već ima razdjelnik.
  - Razvlačenje: `react-resizable-panels` (MIT, razdjelnik već po ARIA obrascu, spremanje rasporeda).
  - Premještanje kartica: `@dnd-kit` (MIT, tipkovnica i najave za čitač zaslona).
  - Podjela i izdvajanje (R5, R6): u prototipu usporediti `dockview` (samo besplatna MIT jezgra, nikad plaćeni „enterprise” paket) i `FlexLayout` (MIT). Bira se ona koja prođe test tipkovnicom i čitačem zaslona.
  - `golden-layout` ne uzimamo (nestabilna grana, slaba podrška za React).
  - Svaka se prije uvođenja provjerava (licenca svakog paketa, veličina, održavanje).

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
| RAD-ZAD-1 | Zadani raspored po ulozi, provjeren: 3 najčešća zadatka svake uloge rade bez ijedne promjene rasporeda | DS | RAD-0 | |
| RAD-VRT-1 | Dvije razine vraćanja: „Vrati spremljeno” i „Vrati zadano”, plus „Poništi” nakon zatvaranja ili skrivanja ploče | PIS | RAD-SPR-1 | |
| RAD-PEEK-1 | Brzi pogled sa strane (kao u Notionu): stavka iz popisa otvara se u bočnom sloju sa „Sljedeći” i „Prethodni”, bez nove kartice | DS + PIS | RAD-UI-1 | |
| RAD-RUB-1 | Nastavnik: rubrika razvlačiva i izdvojiva u zaseban prozor (Canvas to ne nudi, a korisnici traže) | DS + NAS | RAD-PRO-1 | |
| RAD-ISP-1 | Ispit: zanemari spremljeni raspored i zatvori izdvojene prozore pri početku, vrati ih na kraju; ponovno provjeri prava pri vraćanju rasporeda | LE + LAB | RAD-ED-1 | K |
| RAD-QA-1 | E2e i axe za cijeli radni prostor, 4 širine, dva prozora | Graditelj | sve | |

Svaki WEB zadatak ima par -IZGLED (DS) sa snimkama na 1440, 1250, 1050 i 400 px. Daniel ga vidi lokalno prije PR-a.

---

## 5. Odluke (Daniel 19. 12.)

1. **Bočna traka je zadano prikvačena.** Samoskrivanje korisnik bira sam.
2. **Najviše 4 dijela zaslona na velikim zaslonima, a 2 na manjima** (do 1250 px). Na 400 px nema podjele.
3. **Student smije imati više svojih radova otvorenih za pisanje istodobno**, svaki u svojoj kartici ili dijelu zaslona, kao kartice u Chromeu.
   - Granica iz §2 i dalje vrijedi: **isti** rad piše samo jedna ploča, a ostale ga samo čitaju.
   - U ispitu je raspored zaključan.

---

## 6. Dopune iz istraživanja (19. 12.)

### 6.1 Što preuzimamo od drugih

| Od koga | Što | Gdje |
|---|---|---|
| Chrome Split View | Podjela i desnim klikom na karticu, ne samo povlačenjem; zamjena strana; „usporedno ili jedno ispod drugog”; „Razdvoji” | RAD-POD-1 |
| VS Code | Povlačenje na rub stvara novi dio; Ctrl + povlačenje stvara kopiju kartice (kod nas kopija istog rada uvijek samo čita) | RAD-POD-1, RAD-ED-1 |
| JetBrains | Dvije razine vraćanja („spremljeno” i „zadano”) | RAD-VRT-1 |
| Notion | Brzi pogled sa strane umjesto nove kartice; manje kartica, radi i u 2 dijela | RAD-PEEK-1 |
| Edge radni prostori | Imenovani rasporedi vezani uz račun | RAD-SPR-1 |
| Canvas SpeedGrader (što mu nedostaje) | Rubrika se ne može razvući ni izdvojiti; mi to nudimo | RAD-RUB-1 |

### 6.2 Glavno načelo iz istraživanja korisnika (NN/g)

Većina korisnika nikad ništa ne prilagodi. Zato je **zadani raspored po ulozi najvažniji dio plana**, a prilagodba je dodatak za one koji je žele. RAD-ZAD-1 to provjerava prije svega ostalog.

### 6.3 Tehnika

- **Jedan pisac po radu** osiguravaju zaključavanje u pregledniku (Web Locks API) i poslužitelj zajedno:
  - Zaključavanje u pregledniku vrijedi kroz sve kartice i prozore, a samo se otpušta kad se kartica zatvori ili sruši.
  - Poslužitelj pri spremanju provjerava broj verzije, pa stara ili zamrznuta kartica ne može prepisati noviji tekst.
  - Zaključavanje u pregledniku ne pokriva drugi preglednik ni drugi uređaj, zato je poslužitelj obavezan.
- **Usklađivanje među prozorima:** BroadcastChannel, samo za stanje rasporeda, ne za tekst rada.
- **Izdvajanje:** pravi prozor (`window.open`). Plutajući prozor (Document Picture-in-Picture) samo za male pomoćne ploče i samo gdje ga preglednik ima; u Safariju ga nema. Izdvojeni prozor dobiva vlastito usklađivanje teme.
- **Više monitora** (Window Management API) samo kao dodatak gdje je dostupan; bez njega sve radi.
- **Gdje se pamti:** trenutna kartica i dio zaslona u adresi (radi gumb „Natrag” i dijeljenje poveznice), imenovani rasporedi na poslužitelju.
- **Brzina:** skrivene kartice se ne iscrtavaju; najviše 12 kartica i ograničen broj editora otvorenih za pisanje istodobno.

### 6.4 Rizici za ispit i evidenciju (kritično, pregled LAB-SIGURNOST)

- **Izdvojeni prozori se ne mogu nadzirati.** Kad ispit počne, izdvojeni prozori se zatvaraju. Izlazak iz prozora ispita i broj otvorenih prozora bilježe se kao događaji evidencije.
- **Trag unosa kroz više prozora:** sve bilježi jedan prozor koji piše, sa zajedničkim rednim brojem događaja, da se ništa ne izgubi ni ne broji dvaput.
- **Kopiranje iz ploče koja samo čita u ploču koja piše** bilježi se kao „unutarnje lijepljenje” s porijeklom, odvojeno od lijepljenja izvana.
- **Zaključani preglednici za ispite** (lockdown): provjeriti slažu li se s našim karticama prije pilota s ispitima.
- **Privatnost:** podaci o rasporedu i broju prozora nisu dio evidencije, osim kad su pravila ispita uključena.

### 6.5 Izvori

- [Obrazac razdjelnika WAI-ARIA](https://www.w3.org/WAI/ARIA/apg/patterns/windowsplitter/)
- [WCAG 2.5.7, povlačenje](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)
- [WCAG 2.5.8, veličina cilja](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- [NN/g o prilagodbi sučelja](https://www.nngroup.com/articles/customization-of-uis-and-products/)
- [NN/g o vremenu otkrivanja sadržaja](https://www.nngroup.com/articles/timing-exposing-content)
- [Baymard o kašnjenju izbornika](https://baymard.com/blog/dropdown-menu-flickering-issue)
- [Web Locks API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Locks_API)
- [Document Picture-in-Picture](https://developer.chrome.com/docs/web-platform/document-picture-in-picture)
- [Window Management API](https://developer.mozilla.org/en-US/docs/Web/API/Window_Management_API)
- [Chrome Split View](https://support.google.com/chrome/answer/16971124)
- [VS Code: kartice](https://code.visualstudio.com/docs/editor/tabs)
- [JetBrains: rasporedi alatnih prozora](https://www.jetbrains.com/help/idea/tool-window-layouts.html)
- [Canvas: zahtjev za razvlačivu rubriku](https://community.canvaslms.com/t5/Canvas-Ideas/SpeedGrader-resize-rubric-so-that-you-can-see-the-whole-thing/idi-p/628733)
- [react-resizable-panels](https://github.com/bvaughn/react-resizable-panels)
- [dockview: pristupačnost](https://dockview.dev/docs/advanced/accessibility)
- [FlexLayout](https://github.com/caplin/FlexLayout)
