# Ductura Studio V12 · Connect

Zadatak za orkestratora · 19. prosinca 2026. (druga verzija: arhitektura dviju aplikacija)
Mjesto: `docs/plan/STUDIO-V12-CONNECT.md` u `ductura/.github`. Kôd po paketima ide kao zasebni PR-ovi s `Task: DAN-xxx`.

## 1. Odluka vlasnika

- **Ductura Studio je posebna aplikacija**, odvojena od glavne Ducture. Služi studentu kao bilježnica za skice: crtanje olovkom i rukopis na tabletu, tekst, modeli i ostali studiji na mobitelu, tabletu i računalu.
- **Sve ostaje kod studenta.** Studio radi bez prijave, bez poslužitelja i bez računa. Rad i njegova povijest spremaju se samo na studentovu uređaju.
- **Spajanje s Ducturom je dobrovoljno.** Student sam odlučuje hoće li i što će iz Studija uvesti u svoj rad u glavnoj aplikaciji.
- V12 obuhvaća svih šest nadogradnji i razvija se paralelno i lokalno. Sve postojeće funkcije Studija 11 ostaju i ne smiju nazadovati.
- Polazište: `Ductura-Studio-v11.html`, radna skica `ductura-radne-skice.totalcoyote65.chatgpt.site`, dokument „Plan V7-V12”.
- Staging glavne aplikacije nije dio V12 (vidi točku 10).

### 1.1 Odluke od 19. 12. 2026. (druga runda)

- **Studio mogu koristiti svi**, i fakulteti i studenti bez Ducture. Prvotno je zamišljen kao dio Ducture.
- **Obični izvozi ostaju** (Word, slika, 3D model, MIDI, CSV, IPYNB…). **Samo u Ducturu ide paket s otiscima i poviješću nastanka**, koji Ductura provjerava. Vrijednost Ducture nije u tome da je jedino mjesto izvoza, nego da je jedino mjesto gdje izvoz nešto dokazuje.
- **Usklađivanje između studentovih uređaja nikad ne ide preko poslužitelja**: samo šifrirana datoteka, QR kod i izravna veza na istoj mreži (bez STUN i TURN poslužitelja). Ništa se ne plaća. Dopuna vlasnika 21. 12. 2026.: šifriranu datoteku student smije na klik spremiti i u vlastiti oblak (iCloud, Drive, OneDrive); vlastiti poslužitelj može se razmotriti tek kasnije, uz ograničen trošak ([STUDIO-PLAN.md](STUDIO-PLAN.md), „Odluke vlasnika”).
- **Uvoz u Ducturu ima dva puta**: ručno datotekom `.ductura` i gumb „Pošalji u Ducturu” s prijavom preko AAI-ja (paket 3b). Oba šalju samo na izričit klik.
- **Za sada samo PWA.** App Store i Google Play dolaze kad krenu piloti.
- **Praćenje rada u drugim programima** ide kroz dodatke unutar tih programa i lokalni MCP za AI alate (paketi 7 i 8). Nikad kroz praćenje tipkovnice ili zaslona.

## 2. Arhitektura

### 2.1 Dvije aplikacije i jedan most

```
 Ductura Studio (lokalno, kod studenta)        Ductura (fakultet)
 ┌──────────────────────────────────┐          ┌──────────────────────┐
 │ skice, rukopis, tekst, modeli    │          │ editor rada          │
 │ varijante i reprodukcija         │  student │ mentor, Zapis        │
 │ prijenos između vlastitih        │  odabere │ nastanka rada        │
 │ uređaja                          │ ───────► │ uvezeni blokovi      │
 │ povijest ostaje ovdje            │  paket   │ s oznakom izvora     │
 └──────────────────────────────────┘ .ductura └──────────────────────┘
        ▲
        │ spremljene verzije odabranih datoteka
 ┌──────┴───────────────────────────┐
 │ Connect za računalo (dodatak)    │
 │ Word, AutoCAD, Blender…          │
 └──────────────────────────────────┘
```

| Dio | Gdje radi | Gdje je kôd | Što zna o drugima |
| --- | --- | --- | --- |
| Ductura Studio | Preglednik kao instalirana web-aplikacija (PWA) na mobitelu, tabletu i računalu; kasnije moguć omot za trgovine aplikacija | Novi repo `ductura/studio` | Ništa. Samo izvozi paket kad student to odabere |
| Connect za računalo | Windows i macOS, uz Studio | `ductura/studio`, mapa `connect/` | Šalje Studiju zapise spremljenih verzija na istom računalu |
| Ductura | Glavna aplikacija fakulteta | Postojeći repoi u organizaciji `ductura` (`Aplication_front` i dr.) | Zna samo ono što student uveze |
| Format paketa i shema | Dokument i JSON shema | `ductura/.github`, `docs/proizvod/studio-paket/` | Zajednički ugovor obiju aplikacija |

### 2.2 Tijek spajanja

1. Student radi u Studiju koliko god želi. Ništa ne izlazi s uređaja.
2. Kad odluči, odabere blokove za prijenos (npr. skicu 2 i jedan odlomak) i hoće li uz njih poslati i povijest nastanka.
3. Studio složi paket `.ductura` s odabranim blokovima, otiscima i, samo ako je odabrano, poviješću tih blokova.
4. Student u Ducturi uveze paket u svoj rad. Uvezeni blokovi dobivaju oznaku „iz Studija”, datum izvoza i otisak.
5. Mentor vidi samo uvezene blokove. Povijest vidi samo ako ju je student poslao i ako to dopušta odabrana razina dijeljenja u Zapisu nastanka rada.

Prvi način prijenosa je datoteka. Kasnije se može dodati gumb „Pošalji u Ducturu” s prijavom preko AAI, ali i on šalje samo na izričit klik i samo odabrano.

### 2.3 Granice

- Studio nikad ne šalje ništa automatski, ni Ducturi ni bilo kome drugom.
- Ductura ne smije tražiti pristup Studiju niti ga otvarati na daljinu.
- Uvezeni blok u Ducturi pripada radu u Ducturi. Brisanje u Studiju ga ne briše, a izmjena u Ducturi ne mijenja Studio.
- Uvoz u Ducturu nije dokaz autorstva. Otisak potvrđuje da je baš taj sadržaj izvezen iz Studija, a ne tko ga je napravio.

## 3. Pravila za sve pakete

1. **Prvo paket 0.** Nijedan drugi paket ne spaja se prije njega. Paketi 1 do 6 mogu se razvijati usporedno odmah nakon što su shema i format paketa dogovoreni.
2. **Jedan paket, jedan PR, jedno područje datoteka.** Zajedničke promjene idu kroz paket 0.
3. **Bez novih slojeva preko starih.** Zabranjeno je dodavati `eleven.css`, `twelve.css` ili skripte koje nadjačavaju ranije.
4. **Spajanje jedan po jedan**, redoslijedom iz točke 7. Nakon svakog spajanja prolazi cijeli regresijski skup V11.
5. **Iskreni tekstovi u sučelju.** Ne smije se obećavati praćenje poteza tamo gdje postoje samo spremljene verzije.
6. **Uz svaki paket ide skica** i zapis provjere: što je provjereno u pregledniku, programskim testom i na stvarnom uređaju.

## 4. Paket 0 · Temelj Studija kao samostalne aplikacije

### 4.1 Samostalna aplikacija

- Novi repo `ductura/studio`. Kôd Studija 11 prenosi se tamo i objedinjuje po modulima (`home`, `notebook`, `canvas`, `replay`, `tree`, `share`, `sync`, `recovery`, `studios/*`). Umjesto 24 CSS i 43 JS datoteke koje se slažu jedna preko druge.
- PWA: web manifest, ikone, service worker za rad bez mreže, „Dodaj na početni zaslon” na iPhoneu i iPadu.
- Samostalni HTML i dalje se gradi iz istih izvora jednom naredbom.

### 4.2 Olovka i tablet

- Pointer Events s tlakom i nagibom olovke; razlikovanje olovke, prsta i miša.
- Odbacivanje dlana dok olovka crta; prst pomiče i povećava platno.
- Niska latencija poteza (predviđanje točaka gdje preglednik to nudi).
- Provjera na stvarnom iPadu s Apple Pencilom i na jednom Android tabletu s olovkom.

### 4.3 Pohrana

- Pozvati `navigator.storage.persist()` pri prvom spremanju i prikazati stanje u „Na ovom uređaju”.
- Ako trajna pohrana nije odobrena (Safari bez početnog zaslona briše podatke nakon otprilike sedam dana bez korištenja), prikazati upozorenje i ponuditi šifriranu kopiju.

### 4.4 Format događaja (shema v12)

Jedan zapis za Studio, Connect i reprodukciju.

```json
{
  "v": 12,
  "id": "evt_…",
  "project": "prj_…",
  "variant": "var_…",
  "source": {
    "kind": "studio | word | autocad | blender | photoshop | illustrator | revit | import",
    "app": "naziv i verzija programa ako je poznata",
    "file": "naziv praćene datoteke, bez putanje"
  },
  "type": "edit | save | snapshot | import | comment | revision | share | export",
  "at": "ISO vrijeme",
  "timing": "recorded | file-mtime | estimated | sample",
  "granularity": "action | save",
  "hash": "sha256 sadržaja ili snimke",
  "parent": "evt_… ili null",
  "group": "skupina promjena",
  "payload": "referenca na blob u pohrani",
  "privacy": "private | phase | final"
}
```

- `granularity` razlikuje poteze u Studiju (`action`) od spremljenih verzija iz vanjskih programa (`save`).
- `timing` je obavezan. Ogledna vremena imaju `sample`, vrijeme izmjene datoteke `file-mtime`.
- Zapisi V11 pretvaraju se jednosmjernom migracijom, uz test podudaranja otisaka i broja događaja.

### 4.5 Format paketa `.ductura` (most prema Ducturi)

ZIP arhiva sa sljedećim sadržajem:

```
manifest.json      verzija formata, vrijeme izvoza, popis blokova, otisci
blocks/            odabrani blokovi (tekst kao JSON, skice kao SVG i PNG,
                   modeli kao snimka i izvorni JSON, kôd kao IPYNB)
history/           neobavezno: događaji samo za odabrane blokove
```

```json
{
  "format": "ductura-studio-paket",
  "v": 1,
  "exportedAt": "ISO vrijeme",
  "studio": "verzija Studija",
  "blocks": [
    {
      "id": "blk_…",
      "kind": "text | sketch | ink | model | code | image",
      "title": "naziv koji student vidi",
      "file": "blocks/blk_….json",
      "hash": "sha256",
      "fromVariant": "var_…",
      "history": "history/blk_….json ili null"
    }
  ],
  "packageHash": "sha256 manifesta bez ovog polja"
}
```

- Format i JSON shema žive u `ductura/.github` (`docs/proizvod/studio-paket/`), da ih obje aplikacije čitaju jednako.
- Paket ne sadrži ime studenta, putanje datoteka, privatne komentare ni obrisane dijelove, osim ako student izričito uključi povijest.

### 4.6 Popravci iz pregleda V11

| Nalaz | Očekivano |
| --- | --- |
| „Otvori projekt” na početnoj vodi na međukorak (pregled projekta preko editora) | Gumb vodi ravno u editor; pregled ostaje u izborniku projekta |
| Serifni font nije ugrađen, pada na Georgiju ili Times | Ugraditi serifni font s hrvatskim znakovima ili prijeći na ugrađeni DM |
| Oznake na traci Mentorstvo u reprodukciji se režu („Komentar m”, „Odgovor stu”) | Skraćeni natpis s punim nazivom u oblačiću |
| Natpisi u malim 3D prikazima usporedbe nečitljivi | Sakriti ih ispod određene širine ili prikazati ispod slike |
| Reprodukcija se otvara na 54/60 | Otvara se na početku, osim kad se otvara iz konkretnog događaja |
| Plan miješa MB i MiB | Jedna jedinica u sučelju i uputama |

**Prihvat paketa 0:** Studio radi iz `ductura/studio` kao instalirana aplikacija bez mreže; olovka radi na stvarnom iPadu; shema i format paketa dokumentirani i pokriveni testovima; migracija V11 prolazi; pohrana traži trajnost; svi nalazi iz tablice zatvoreni; regresija V11 prolazi.

## 5. Paketi po dijelovima

### A · Most prema Ducturi

#### Paket 3 · Uvoz iz Studija u glavni editor

**Cilj:** student iz Studija izvozi paket `.ductura` i uvozi ga u svoj rad u Ducturi.

- **U Studiju:** izbornik „Izvezi za Ducturu” s odabirom blokova i izborom „uključi povijest nastanka”, pregled sadržaja paketa prije spremanja.
- **U Ducturi:** uvoz paketa u otvoreni rad, provjera formata i otisaka, umetanje blokova na mjesto pokazivača ili u odabrano poglavlje.
- Uvezeni blok nosi oznaku „iz Studija”, datum izvoza i otisak. Povijest, ako je poslana, sprema se uz blok i prikazuje prema razini dijeljenja iz Zapisa nastanka rada.
- Nadograđuje zakrpu iz `app10`: ulaz u Studio i odabir pojedinih blokova prije potvrde.
- Mora proći provjeru u cijelom klijentu glavne aplikacije (`Aplication_front`), ne samo u modelu editora.
- **Prvi paket koji se spaja nakon paketa 0.**

**Prihvat:** uvoz teksta, skice, rukopisa, 3D snimke i IPYNB koda; oštećen ili izmijenjen paket odbija se uz jasnu poruku; ponovni uvoz istog paketa ne stvara duplikat; poništavanje uvoza; mentor u pogledu provjere vidi oznaku izvora, a povijest samo ako je poslana.

**Stanje:** strana Studija (izvoz, `paket12.js`, sheme, `docs/PAKET.md`) napravljena je u `ductura/studio` PR #1. Strana Ducture (uvoz u `Aplication_front`) je otvorena.

#### Paket 3b · Gumb „Pošalji u Ducturu”

**Cilj:** isti paket kao u paketu 3, poslan izravno u studentov rad, bez spremanja datoteke.

- U dijalogu izvoza uz „Spremi paket” stoji „Pošalji u Ducturu”. Prvi put student se prijavljuje preko AAI-ja u Ducturi (OAuth s PKCE, preusmjeravanje u preglednik); Studio pamti samo kratkotrajni token, nikad lozinku.
- Student bira rad i poglavlje u koje ide sadržaj. Ductura prima paket istom provjerom kao pri ručnom uvozu.
- Studio ne šalje ništa drugo i nikad u pozadini. Bez prijave Studio radi kao i dosad.
- **Izvan opsega:** Ductura ne može iz Studija ništa tražiti ni dohvatiti.

**Prihvat:** poslani i ručno uvezeni paket daju isti rezultat; odjava briše token; bez mreže gumb jasno kaže da treba spremiti datoteku.

### B · Studio kod studenta

#### Paket 4 · Objedinjena reprodukcija

**Cilj:** jedna vremenska crta u Studiju za poteze u Studiju i spremljene verzije iz Connecta.

- Trake po izvoru (Studio, Word, AutoCAD…), uz postojeće trake V11.
- Događaji s `granularity = save` prikazuju se kao točke verzija. Između dviju verzija piše „promjene između spremanja nisu zabilježene”.
- Usporedba dviju verzija: tekstualna razlika za DOCX, snimke jedna uz drugu za ostalo.
- Reprodukcija ostaje u Studiju. U Ducturu ide samo povijest blokova koje je student izvezao s poviješću (paket 3).
- **Spaja se zadnji**, jer ovisi o paketima 1, 2 i 3.

**Prihvat:** ogledni projekt s događajima iz najmanje tri izvora reproducira se bez pogreške; filtriranje po izvoru radi; razlika između poteza i spremanja jasna je bez objašnjenja.

#### Paket 5 · Dobrovoljno dijeljenje uz obostranu suglasnost

**Cilj:** student može podijeliti dio Studija s mentorom ili kolegom izvan Ducture, uz tijek iz V11 (zahtjev, prihvat primatelja, ponovna potvrda studenta).

- Student za svaki izvor posebno bira hoće li ga uključiti.
- Pregled prije izvoza prikazuje točno što primatelj dobiva.
- Opoziv otvorenog zahtjeva ostaje kao u V11; poslana datoteka ne može se opozvati i to se jasno piše.
- Ovo je zaseban put od paketa 3. Službeni rad i mentorski uvid na fakultetu idu kroz Ducturu.
- **Izvan opsega:** provjera identiteta osoba.

**Prihvat:** zahtjev, prihvat, potvrda i izvoz prolaze za Završni rezultat, Odabrane faze i Potpunu reprodukciju; isključeni izvor ne pojavljuje se ni u kojem dijelu izvoza.

#### Paket 6 · Prijenos između studentovih uređaja

**Cilj:** student nastavlja isti rad na računalu, iPadu i iPhoneu, bez poslužitelja.

- Polazište iz V11: šifrirana kopija s odvojenim kodom, QR na istoj mreži, izravna WebRTC veza.
- Dodati prijenos novih vrsta događaja i lokalnih kopija iz Connecta, uz granicu veličine i odabir faza kad je kopija prevelika.
- Sukobi idu u zasebnu varijantu.
- **Obavezna provjera na fizičkim uređajima:** iPhone (Safari i početni zaslon), iPad s Apple Pencilom, računalo s Windowsima.
- **Izvan opsega:** automatsko dvosmjerno spajanje izmjena.

**Prihvat:** prijenos u sva tri smjera na stvarnim uređajima, zapisan s modelom uređaja i verzijom preglednika; prekid veze usred prijenosa ne oštećuje rad ni na jednoj strani.

### C · Connect za računalo

Dodatak za Windows i macOS koji prati samo izričito odabrane datoteke i šalje zapise spremljenih verzija Studiju na istom računalu. Ne ulazi u Ducturu izravno.

#### Paket 1 · Word i spremljene verzije

- Na svako spremanje odabrane `.docx` datoteke: SHA-256, opcionalna lokalna kopija, razlika teksta prema prethodnoj verziji.
- Događaji ulaze u shemu v12 s `source.kind = word` i `granularity = save`.
- **Izvan opsega:** poteze unutar Worda, makronaredbe, dodatak unutar samog Worda.

**Prihvat:** tri spremanja daju tri događaja s ispravnim otiscima i razlikama; preimenovanje i premještanje datoteke ne prekidaju praćenje; prestanak praćenja briše samo kopije koje student odabere obrisati.

#### Paket 2 · AutoCAD, Blender i ostali programi

- Jedan dodatak s modulom po vrsti datoteke (DWG, DXF, Blender, Photoshop, Illustrator, Revit), ne zasebne aplikacije.
- Za DXF: pregledna snimka i broj entiteta po sloju. Za ostale: otisak, veličina, vrijeme i sličica ako je dostupna.
- Ogledne datoteke iz `connect10/Primjer` služe kao testni skup.
- **Izvan opsega:** unutarnje naredbe programa, izvorni dodaci unutar svakog programa.

**Prihvat:** svaki podržani format daje događaj sa sličicom ili jasnom oznakom da je nema; nepodržana datoteka odbija se uz poruku, bez rušenja.

#### Paket 7 · Dodaci unutar programa

**Cilj:** kad student radi u programu koji mu treba za rad, Studio bilježi što je u tom programu napravljeno, ne samo spremljene verzije. Prati se samo program i dokument koje je student sam povezao, nikad tipkovnica ni zaslon.

| Program | Kako | Što se može bilježiti | Napomena |
| --- | --- | --- | --- |
| Word, Excel, PowerPoint | Jedan Office dodatak (Office.js) za sva tri programa, radi na Windowsima, Macu, webu i iPadu | Excel: promjene ćelija po listu. Word: dodani, izmijenjeni i obrisani odlomci. PowerPoint: promjena odabira i snimka prezentacije u razmacima | PowerPoint nema događaj za svaku izmjenu, pa se bilježe snimke |
| Canva | Canva aplikacija (Apps SDK, Design Editing API) | Elementi i tekst na stranici, snimke na zahtjev ili u razmacima | Čita samo trenutnu stranicu; za provjeru koliko često smije čitati |
| Google Dokumenti, Tablice, Prezentacije | Dodatak za Google Workspace | Snimke sadržaja i povijest verzija dokumenta | Za provjeru |
| Blender, AutoCAD | Dodatak u programu (Python, AutoLISP ili .NET) | Naredbe i promjene objekata | Kasnije, nakon pilota |

- Dodatak šalje zapise samo Studiju na istom uređaju (lokalni Connect na računalu; na iPadu i webu datoteka zapisa koju student uveze). Nikad poslužitelju.
- Svaki zapis u shemi v12 dobiva `source.kind` programa i `granularity = action` ili `save`.
- Student u dodatku vidi što se bilježi i može pauzirati.

**Prihvat:** Office dodatak u Excelu bilježi izmjenu ćelije s adresom i vremenom, u Wordu dodani odlomak; zapisi se pojavljuju u reprodukciji Studija na zasebnoj traci; pauza zaustavlja bilježenje.

#### Paket 8 · Connect MCP za AI alate

**Cilj:** AI alati koje student koristi (Claude, ChatGPT, Cursor i slični) mogu upisivati što su napravili u povijest rada u Studiju, lokalno.

- Connect za računalo pokreće lokalni MCP poslužitelj, dostupan samo na tom računalu.
- Alati: `zabiljezi_korak` (opis, sadržaj ili otisak prijedloga, program, dokument), `popis_projekata` (samo nazivi), bez čitanja sadržaja rada osim ako student to izričito uključi.
- Zapisi su označeni **„prijavio alat”**, odvojeno od onoga što je Studio sam zabilježio, jer ih alat prijavljuje sam.
- Student odobrava svaki alat koji se spaja i može ga isključiti.
- Zapisi idu u Ducturu samo kao dio povijesti koju student izveze.

**Prihvat:** Claude Desktop spojen na lokalni MCP upiše korak koji se vidi u reprodukciji na traci „AI alati” s oznakom „prijavio alat”; neodobren alat ne može upisivati.

## 6. Skice

### 6.1 Studio na tabletu

```
┌ Ductura Studio ─────────────────────── Na ovom uređaju ┐
│ ← Kuća na obali        Tekst  Skica  Oboje     [Izvezi]│
├────────────────────────┬───────────────────────────────┤
│ Veza etaža             │   ✎ olovka  ▭ marker  ⌫ gumica│
│ Stubište uz bočni zid  │  ┌─────────────────────────┐  │
│ čuva pogled s ulaza.   │  │   (crtanje olovkom)     │  │
│                        │  │                         │  │
│                        │  └─────────────────────────┘  │
├────────────────────────┴───────────────────────────────┤
│ ▶  ▮▮▮ ▮▮  ▮ ▮▮▮▮  ●   ●        Spremljeno lokalno     │
└────────────────────────────────────────────────────────┘
```

### 6.2 Izvoz za Ducturu (paket 3, Studio)

```
┌ Izvezi za Ducturu ─────────────────────────────── ✕ ┐
│  Kuća na obali · varijanta A                        │
│  ☑ Tekst · „Veza etaža” (2 odlomka)                 │
│  ☑ Skica 2 · tlocrt                                 │
│  ☐ Arhitektura · model (snimka 3D prikaza)          │
│  ☐ Rukopis                                          │
│  ─────────────────────────────────────────────────  │
│  ☐ Uključi povijest nastanka odabranih blokova      │
│  Ništa se ne šalje. Spremaš datoteku .ductura       │
│  koju sam uvoziš u svoj rad.                        │
│                 [Pregledaj paket]  [Spremi paket]   │
└─────────────────────────────────────────────────────┘
```

### 6.3 Uvoz u Ducturu (paket 3, glavna aplikacija)

```
┌ Uvoz iz Studija ──────────────────────────────── ✕ ┐
│  kuca-na-obali.ductura · izvezeno 19. 12. 2026.    │
│  Otisci: provjereni                                │
│  ☑ Tekst · „Veza etaža”      → 2.3 Prostorni odnos │
│  ☑ Skica 2 · tlocrt          → 2.3 Prostorni odnos │
│  Povijest nastanka: nije uključena                 │
│                      [Odustani]  [Uvezi 2 bloka]   │
└────────────────────────────────────────────────────┘
```

### 6.4 Connect · praćene datoteke (paketi 1 i 2)

```
┌ Connect ─────────────────────────────── Na ovom računalu ┐
│  Praćene datoteke                           [+ Odaberi]  │
│  W  Diplomski_rad.docx     12 verzija · danas 18:40      │
│  A  Tlocrt_kat2.dxf         4 verzije · jučer 21:05      │
│  Bilježe se samo spremljene verzije. Promjene između     │
│  dvaju spremanja nisu vidljive.                          │
└──────────────────────────────────────────────────────────┘
```

### 6.5 Objedinjena reprodukcija (paket 4)

```
 00:00            00:10            00:20            00:30
 Tekst     ▮▮▮▮▮                    ▮▮▮
 Skica           ▮▮▮▮▮▮▮
 Word      ●───────────●──────────────●            ← spremanja
 AutoCAD              ●──────────●                 ← spremanja
 ● = spremljena verzija · ▮ = zabilježen potez
```

### 6.6 Prijenos između uređaja (paket 6)

```
 Računalo                         iPad
 ┌───────────────┐   QR / kod    ┌───────────────┐
 │ Pošalji kopiju│ ────────────► │ Primi kopiju  │
 │ Broj: 418 263 │   provjera    │ Broj: 418 263 │
 └───────────────┘               └───────────────┘
 Ako izravna veza nije dostupna: šifrirana datoteka.
```

## 7. Redoslijed spajanja

| Red | Paket | Dio | Ovisi o | Razlog |
| --- | --- | --- | --- | --- |
| 1 | 0 · Temelj | Studio | nema | Samostalna aplikacija, olovka, pohrana, shema i format paketa |
| 2 | 3 · Uvoz u Ducturu | Most | 0 | Jedini paket koji ulazi u pilot |
| 3 | 6 · Prijenos | Studio | 0 | Nadogradnja postojećeg, traži testiranje na uređajima |
| 4 | 5 · Dijeljenje | Studio | 0 | Nadogradnja postojećeg tijeka V11 |
| 5 | 1 · Word | Connect | 0 | Prvi vanjski izvor |
| 6 | 2 · Ostali programi | Connect | 0, 1 | Isti dodatak, novi moduli |
| 7 | 4 · Objedinjena reprodukcija | Studio | 1, 2, 3 | Treba sve izvore |
| 8 | 3b · Pošalji u Ducturu | Most | 3 | Isti paket, drugi put prijenosa |
| 9 | 7 · Dodaci u programima | Connect | 0, 1 | Prvo Office, zatim Canva i Google |
| 10 | 8 · Connect MCP | Connect | 0, 1 | Lokalni poslužitelj u istom dodatku |

## 8. Što V12 ne obećava

- Praćenje poteza u programima koji nemaju dodatak (za njih samo spremljene verzije).
- Praćenje tipkovnice ili zaslona, nikad.
- Provjeru identiteta autora, mentora ili primatelja.
- Automatsko dvosmjerno spajanje izmjena između uređaja.
- Automatsko slanje bilo čega iz Studija u Ducturu.
- Sinkronizaciju Studija preko poslužitelja.

## 9. Definicija gotovog za V12

- Svih sedam PR-ova spojeno redoslijedom iz točke 7.
- Studio radi kao samostalna instalirana aplikacija iz `ductura/studio`.
- Paket `.ductura` izvezen iz Studija uvozi se u Ducturu u cijelom klijentu.
- Regresija V11 prolazi nakon svakog spajanja.
- Izvještaj provjere razdvaja „provjereno u pregledniku”, „provjereno programskim testom” i „provjereno na fizičkom uređaju”.
- Ažuriran dokument „Plan V7-V12” s odjeljkom V12 koji opisuje stvarno stanje.

## 10. Vlasnička radnja izvan V12

- Upaliti staging glavne aplikacije i poslati poveznicu Centru za e-učenje Srca (traženo na sastanku 10. 12. 2026.).
- Ne ovisi ni o jednom paketu V12 i ne blokira razvoj.
