# AGENT-MCP · Korisnikov AI agent spojen na Ducturu

Status: **PLAN**. Smjer je odobrio Daniel 30. 11. 2026.: korisnik spaja vlastitog AI agenta preko MCP-a, a Ductura ne gradi ni ne naplaćuje svog agenta. Daniel je isti dan prihvatio MCP-O1 i MCP-O2 kako su predloženi (§6). Otvoreni su MCP-O3 do MCP-O5. Gradi se **tek nakon F4** (pravilo „nove funkcije tek nakon F4”). Zadaci iz §8 ulaze u `red.json` tek kad F4 završi.

Pravna pitanja su označena **ZA DPO**. O njima odlučuju FPZG i službenik za zaštitu podataka, ne Ductura. Gdje se ovaj plan razlikuje od Ustava, vrijedi Ustav, a sukob ide u Owner queue.

## 1. Cilj

Ductura je napravljena za studente koji koriste umjetnu inteligenciju. Student, nastavnik ili operater može na Ducturu spojiti svog agenta (npr. ChatGPT ili Claude). Ductura je MCP poslužitelj, a agent je MCP klijent. Agent mu pomaže snaći se: nalazi zadatke, rokove, upute, komentare i predaje, objašnjava rubriku i vodi ga do prave stranice.

**Agent nikad ne upisuje sadržaj koji je dokaz.** Tekst rada, plan, izjavu i predaju upisuje čovjek u Ducturi.

Zašto MCP, a ne vlastiti agent:
- Ductura ne plaća model i ne naplaćuje korisniku. Korisnik koristi svoju pretplatu, kao i kod pomoćnika (Q-10, D-194, D-316).
- Ductura nije pružatelj AI sustava. Daje samo usko, provjerljivo sučelje za čitanje.
- Granica je u ovlastima tokena. Ne ovisi o tome koji agent ili model stoji s druge strane.

## 2. Granica (predložena tvrda granica)

1. Kroz MCP **ne postoji nijedan alat koji piše** u rad, plan, bilješke, izjavu, predaju, ocjenu, povratnu informaciju ni potvrdu. Takav alat se ne dodaje ni kasnije bez Danielove odluke i izmjene ovog odjeljka.
2. Granicu provodi **poslužitelj**, ne sučelje, i to kao **popis dopuštenog**. Token agenta ima vlastitu vrstu (`agent`) i vrijedi **samo na `/mcp`**. Svaka postojeća API ruta odbija ga s 403 za **sve metode**, uključujući GET, prije bilo koje druge provjere. Agent tako ne može čitati ni ono što bi mu postojeće GET rute dale (tekst rada, evidenciju, podrijetlo). Do podataka dolazi samo kroz alate iz §3. Test to dokazuje za **sve rute iz `openapi` × sve metode**, ne za odabrane.
3. Token agenta nije sesija. Ne otvara editor i ne može dobiti kolačić sesije. AAI prijava ostaje isključivo ljudska.
4. Agent ne vidi ono što ni korisnik ne vidi. Svaki alat ide kroz iste provjere prava i RLS kao korisnik, nikad kroz zaobilazni put.
5. Agent nikad ne dobiva ritam unosa, biometriju tipkanja, sirove zapise evidencije ni podatke drugih studenata.
6. Ništa što agent radi ne mijenja „Podrijetlo teksta”. Tekst koji student prepiše od agenta u editor ostaje zalijepljen ili tipkan, po istim pravilima kao danas (P-1.md). Ductura ne tvrdi da je agent korišten ili da nije.
7. Pomoćnik u editoru (P-1.md, C15, Q-10) ostaje zaseban. MCP agent nije pomoćnik i ne ulazi u podudaranje s pomoćnikom.

Iskreno o dosegu: granica štiti **dokaz autorstva** (što je u editoru upisao čovjek u Ducturi). Ne sprječava studenta da tekst od agenta sam prepiše. To ni ne pokušava; to je pitanje pravila fakulteta o AI-ju, ne tehnike.

## 3. Alati po ulozi (faza 1: samo čitanje)

Svaki alat vraća kratke strukturirane podatke i **poveznicu na stranicu u Ducturi**, gdje korisnik radi sam.

| Uloga | Alati (radni nazivi) | Ne smije |
|---|---|---|
| Student | `moji_kolegiji`, `moji_zadaci` (rok, status, upute, rubrika), `komentari_na_moj_rad` (samo tekst mentora/nastavnika), `stanje_predaje`, `obavijesti`, `trazi` (po naslovima i uputama), `poveznica` (do stranice) | čitati tekst vlastitog rada kroz MCP u fazi 1 (vidi §6, MCP-O4) |
| Nastavnik | `moji_kolegiji`, `zadaci_kolegija`, `stanje_predaja` (brojke: predano/nije/kasni), `rokovi`, `poveznica` | čitati sadržaj studentskih radova, evidenciju ili podrijetlo; bilo što što služi ocjenjivanju (vidi §6, MCP-O3) |
| Operater | `stanje_ustanove` (brojke), `korisnici_i_uloge` (bez osobnih podataka osim imena i uloge), `poveznica` | čitati radove, evidenciju i osobne podatke izvan uloge |

Faza 2 (zaseban plan, zasebna odluka): „agent priprema, čovjek potvrdi” samo za radnje koje **nisu dokaz** (npr. postavke obavijesti). Agent dobiva poveznicu s već popunjenim obrascem, a korisnik klikne u Ducturi. Ni u fazi 2 nema pisanja u rad, plan, izjavu, predaju ni ocjenu.

## 4. Sigurnost

- **Prijava agenta:** MCP autorizacija (OAuth 2.1, PKCE). Korisnik je u Ducturi već prijavljen preko AAI-ja. Na zaslonu pristanka vidi koji agent traži pristup i popis što smije čitati.
- **Klijenti:** samo klijenti s popisa koji vodi operater ustanove. ChatGPT podržava registraciju klijenta preko CIMD (Client ID Metadata Document, `client_id` je https adresa), pa se popis vodi po tim adresama. Otvorena dinamička registracija (DCR) za prave studente ne, dok to DPO ne odobri. **Provjeriti prije gradnje:** radi li Claude i drugi klijenti s CIMD-om ili traže DCR, i na kojim planovima.
- **Tokeni:** kratki pristupni token (≤ 15 min), osvježavajući token s rotacijom i najduljim trajanjem koje odredi ustanova, opoziv iz Ducture u jednom kliku („Povezani agenti”). Opoziv vrijedi odmah. Gubitak uloge ili računa u AAI-ju poništava tokene; obična odjava iz preglednika ne (**otvoreno, provjeriti prije gradnje**).
- **Ograničenja:** zasebna kvota za MCP po korisniku i po klijentu. Ne dijeli spremnike s ljudskim prometom (veza na SRV-NAT-POLITIKA).
- **Ubacivanje uputa (prompt injection):** podaci koje alat vraća mogu sadržavati tekst koji je netko drugi napisao (upute, komentari). Alati vraćaju taj tekst kao podatke s jasnim poljem `izvor`. Nijedan alat ne izvršava ništa iz sadržaja, a alata koji pišu ionako nema (§2).
- **Evidencija pristupa:** svaki poziv bilježi tko (korisnik), koji klijent, koji alat, kada i koliko zapisa, bez sadržaja odgovora. Korisnik vidi svoj zapis u „Povezani agenti”.
- **Sigurnosni nalazi** iz gradnje i pregleda idu samo u privatni `sigurnosni-nalazi`.

## 5. Privatnost (ZA DPO)

- Sve što agent pročita odlazi pružatelju kojeg je korisnik sam odabrao. Ductura ga ne bira i nema ugovor s njim. Zaslon pristanka to kaže izravno, prije prvog spajanja.
- Nova obrada ulazi u `DPIA-OBRADE.md` kao zaseban redak: kategorije podataka po alatu, primatelj (korisnikov pružatelj), pravna osnova (**[PRAVNIK]**), rok čuvanja evidencije pristupa.
- **Tuđi podaci (ZA DPO):** `komentari_na_moj_rad` šalje pružatelju tekst mentora ili nastavnika, a `korisnici_i_uloge` imena korisnika. To su podaci osoba koje nisu dale pristanak. Do mišljenja DPO-a ti alati ostaju isključeni.
- Fakultet može MCP potpuno isključiti, po ulozi ili po kolegiju (`mcp_disabled`, kao `ai_disabled`). **Za prave studente zadano je isključeno** dok ne stigne pravno mišljenje (isto kao C15/C16).

## 6. Odluke i otvorena pitanja

- **MCP-O1 · ODLUČENO (Daniel, 30. 11. 2026.): Ustav i agenti izvan studenta.** Agent koji korisnik sam donese kao vanjski MCP klijent nije AI unutar Ducture. Nastavnički i operaterski alati za čitanje iz §3 su dopušteni. Studentski alati poštuju `aiSummaryOnly`/`ai_disabled` zadatka: na zadatku koji AI ne dopušta agent ne vidi upute, rubriku ni komentare tog zadatka, samo naslov, rok i poveznicu.
  Predloženo pojašnjenje PRODUCT.md §5 pravila 13 (unosi ga Daniel u Ustav, governance): „AI postoji samo kao pomoćnik studentu, ako ga zadatak dopušta. Vanjski agent kojeg korisnik sam spoji preko MCP-a nije AI u Ducturi: smije samo čitati ono što korisnik vidi, nikad ne upisuje dokaz, a na zadatku bez AI-ja ne dobiva njegov sadržaj.” Dok izmjena ne uđe u Ustav, vrijedi Ustav, a gradnja SRV-MCP-3 čeka tu izmjenu.
- **MCP-O2 · ODLUČENO (Daniel, 30. 11. 2026.): doseg.** Uži doseg je prihvaćen: faza 1 samo čitanje, faza 2 samo radnje koje nisu dokaz, a ocjena, odobrenje i predaja **nikad** kroz agenta. Razlog: svaka radnja agenta s pravom pisanja ruši granicu iz §2.2 i otvara pitanje Akta o UI (Prilog III., ocjenjivanje).
- **MCP-O3 (Daniel + DPO): nastavnički agent i studentski radovi.** Prijedlog: **ne** u fazi 1. To prenosi osobne podatke studenata trećoj strani bez njihova pristanka, a ako služi ocjenjivanju, može spadati u visokorizične sustave iz Akta o UI (Prilog III.).
- **MCP-O4 (Daniel + DPO): student i tekst vlastitog rada.** Prijedlog: ne u fazi 1 (preklapa se s pomoćnikom u editoru, P-1.md); odluka nakon pilota pomoćnika.
- **MCP-O5 (Daniel): Lab i mobilna aplikacija.** Prijedlog: samo web Ductura u fazi 1.

## 7. Što se ne gradi

- Agent koji Ductura plaća, bira ili naplaćuje.
- Bilo kakav alat za pisanje sadržaja koji je dokaz (§2.1).
- Otkrivanje je li korisnik koristio agenta (Ustav: nema AI detektora, C3).

## 8. Zadaci (nakon F4)

Svi SRV zadaci su **kritični** (auth, prava): Opus high, uz ODOBRENO.

| ID | Repo | Sadržaj | Ovisi o |
|---|---|---|---|
| SRV-MCP-1 | SRV | vrsta tokena `agent`, OAuth 2.1 + PKCE, popis klijenata ustanove, opoziv, `mcp_disabled`; **test nad svim rutama iz openapi × sve metode: token agenta dobiva 403 svugdje osim `/mcp`** | F4 |
| SRV-MCP-2 | SRV | MCP poslužitelj (Streamable HTTP) na `/mcp`, studentski alati iz §3, evidencija pristupa, kvota | SRV-MCP-1 |
| WEB-MCP-1 | WEB | zaslon pristanka i stranica „Povezani agenti” (popis, zapis pristupa, opoziv), po DIZAJN-PRAVILA | SRV-MCP-1 |
| SRV-MCP-3 | SRV | nastavnički i operaterski alati iz §3 (bez sadržaja radova) | SRV-MCP-2, MCP-O1 u Ustavu, odluka MCP-O3 |
| E2E-MCP | WEB | Playwright: spajanje, čitanje, opoziv, pokušaj pisanja odbijen | WEB-MCP-1, SRV-MCP-2 |
| DOC-MCP | .github | redak u DPIA-OBRADE.md, upute za fakultet | SRV-MCP-2 |
