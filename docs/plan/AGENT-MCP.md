# AGENT-MCP · Korisnikov AI agent spojen na Ducturu

Status: **PLAN**. Odluka Daniela 30. 11. 2026.: korisnik smije spojiti vlastitog AI agenta, i to preko MCP-a, a ne preko agenta kojeg gradi i naplaćuje Ductura. Gradi se **tek nakon F4** (pravilo „nove funkcije tek nakon F4”). Zadaci iz §8 ulaze u `red.json` tek kad F4 završi.

Pravna pitanja su označena **ZA DPO**. O njima odlučuju FPZG i službenik za zaštitu podataka, ne Ductura. Gdje se ovaj plan razlikuje od Ustava, vrijedi Ustav, a sukob ide u Owner queue.

## 1. Cilj

Ductura je napravljena za studente koji koriste umjetnu inteligenciju. Student, nastavnik ili operater može na Ducturu spojiti svog agenta (npr. ChatGPT ili Claude) kao MCP poslužitelj. Agent mu pomaže snaći se: nalazi zadatke, rokove, upute, komentare i predaje, objašnjava rubriku i vodi ga do prave stranice.

**Agent nikad ne upisuje sadržaj koji je dokaz.** Tekst rada, plan, izjavu i predaju upisuje čovjek u Ducturi.

Zašto MCP, a ne vlastiti agent:
- Ductura ne plaća model i ne naplaćuje korisniku. Korisnik koristi svoju pretplatu, kao i kod pomoćnika (Q-10, D-194).
- Ductura nije pružatelj AI sustava. Daje samo usko, provjerljivo sučelje za čitanje.
- Granica je u ovlastima tokena. Ne ovisi o tome koji agent ili model stoji s druge strane.

## 2. Granica (tvrda, ne mijenja se bez Ustava)

1. Kroz MCP **ne postoji nijedan alat koji piše** u rad, plan, bilješke, izjavu, predaju, ocjenu, povratnu informaciju ni potvrdu. Takav alat se ne dodaje ni kasnije bez izmjene ovog odjeljka uz Danielovu odluku.
2. Granicu provodi **poslužitelj**, ne sučelje. Token agenta ima vlastitu vrstu (`agent`) i doseg (`scope`). Svaka postojeća ruta koja mijenja stanje (sve osim GET/HEAD) odbija token agenta s 403 prije bilo koje druge provjere. Test to dokazuje za **sve** rute iz `openapi`, ne za odabrane.
3. Token agenta nije sesija. Ne otvara editor i ne može dobiti kolačić sesije. AAI prijava ostaje isključivo ljudska.
4. Agent ne vidi ono što ni korisnik ne vidi. Svaki alat ide kroz iste provjere prava i RLS kao korisnik, nikad kroz zaobilazni put.
5. Agent nikad ne dobiva ritam unosa, biometriju tipkanja, sirove zapise evidencije ni podatke drugih studenata.
6. Ništa što agent radi ne mijenja „Podrijetlo teksta”. Tekst koji student prepiše od agenta u editor ostaje zalijepljen ili tipkan, po istim pravilima kao danas (P-1). Ductura ne tvrdi da je agent korišten ili da nije.
7. Pomoćnik u editoru (P-1, C15, Q-10) ostaje zaseban. MCP agent nije pomoćnik i ne ulazi u podudaranje s pomoćnikom.

Iskreno o dosegu: granica štiti **dokaz autorstva** (što je u editoru upisao čovjek u Ducturi). Ne sprječava studenta da tekst od agenta sam prepiše. To ni ne pokušava; to je pitanje pravila fakulteta o AI-ju, ne tehnike.

## 3. Alati po ulozi (faza 1: samo čitanje)

Svaki alat vraća kratke strukturirane podatke i **poveznicu na stranicu u Ducturi**, gdje korisnik radi sam.

| Uloga | Alati (radni nazivi) | Ne smije |
|---|---|---|
| Student | `moji_kolegiji`, `moji_zadaci` (rok, status, upute, rubrika), `komentari_na_moj_rad` (samo tekst mentora/nastavnika), `stanje_predaje`, `obavijesti`, `trazi` (po naslovima i uputama), `poveznica` (do stranice) | čitati tekst vlastitog rada kroz MCP u fazi 1 (vidi §6, P-3) |
| Nastavnik | `moji_kolegiji`, `zadaci_kolegija`, `stanje_predaja` (brojke: predano/nije/kasni), `rokovi`, `poveznica` | čitati sadržaj studentskih radova, evidenciju ili podrijetlo; bilo što što služi ocjenjivanju (vidi §6, P-1) |
| Operater | `stanje_ustanove` (brojke), `korisnici_i_uloge` (bez osobnih podataka osim imena i uloge), `poveznica` | čitati radove, evidenciju i osobne podatke izvan uloge |

Faza 2 (zaseban plan, zasebna odluka): „agent priprema, čovjek potvrdi” samo za radnje koje **nisu dokaz** (npr. postavke obavijesti). Agent dobiva poveznicu s već popunjenim obrascem, a korisnik klikne u Ducturi. Ni u fazi 2 nema pisanja u rad, plan, izjavu, predaju ni ocjenu.

## 4. Sigurnost

- **Prijava agenta:** MCP autorizacija (OAuth 2.1, PKCE). Korisnik je u Ducturi već prijavljen preko AAI-ja. Na zaslonu pristanka vidi koji agent traži pristup i popis što smije čitati.
- **Klijenti:** samo klijenti s popisa koji vodi operater ustanove. Bez otvorene dinamičke registracije za prave studente dok to DPO ne odobri.
- **Tokeni:** kratki pristupni token (≤ 15 min), osvježavanje vezano uz uređaj klijenta, opoziv iz Ducture u jednom kliku („Povezani agenti”). Opoziv vrijedi odmah. Odjava ili promjena uloge u AAI-ju poništava sve tokene.
- **Ograničenja:** zasebna kvota za MCP po korisniku i po klijentu. Ne dijeli spremnike s ljudskim prometom (veza na SRV-NAT-POLITIKA).
- **Ubacivanje uputa (prompt injection):** podaci koje alat vraća mogu sadržavati tekst koji je netko drugi napisao (upute, komentari). Alati vraćaju taj tekst kao podatke s jasnim poljem `izvor`. Nijedan alat ne izvršava ništa iz sadržaja, a alata koji pišu ionako nema (§2).
- **Evidencija pristupa:** svaki poziv bilježi tko (korisnik), koji klijent, koji alat, kada i koliko zapisa, bez sadržaja odgovora. Korisnik vidi svoj zapis u „Povezani agenti”.
- **Sigurnosni nalazi** iz gradnje i pregleda idu samo u privatni `sigurnosni-nalazi`.

## 5. Privatnost (ZA DPO)

- Sve što agent pročita odlazi pružatelju kojeg je korisnik sam odabrao. Ductura ga ne bira i nema ugovor s njim. Zaslon pristanka to kaže izravno, prije prvog spajanja.
- Nova obrada ulazi u `DPIA-OBRADE.md` kao zaseban redak: kategorije podataka po alatu, primatelj (korisnikov pružatelj), pravna osnova (**[PRAVNIK]**), rok čuvanja evidencije pristupa.
- Fakultet može MCP potpuno isključiti, po ulozi ili po kolegiju (`mcp_disabled`, kao `ai_disabled`). **Za prave studente zadano je isključeno** dok ne stigne pravno mišljenje (isto kao C15/C16).

## 6. Otvorena pitanja

- **P-1 (Daniel + DPO): nastavnički agent i studentski radovi.** Bi li nastavnik smio dati agentu da čita ili sažima studentske radove? Prijedlog: **ne** u fazi 1. To prenosi osobne podatke studenata trećoj strani bez njihova pristanka. Ako služi ocjenjivanju, može spadati u visokorizične sustave iz Akta o UI (Prilog III., obrazovanje), a Ductura po Ustavu nema AI analize radova.
- **P-2 (Daniel): MCP za Lab i mobilnu aplikaciju.** Prijedlog: samo web Ductura u fazi 1.
- **P-3 (Daniel + DPO): student i tekst vlastitog rada.** Smije li student kroz MCP dati agentu da čita njegov vlastiti rad (npr. „provjeri mi strukturu”)? To je njegov podatak i nije upis, ali preklapa se s pomoćnikom u editoru (P-1). Prijedlog: ne u fazi 1, odluka nakon pilota pomoćnika.

## 7. Što se ne gradi

- Agent koji Ductura plaća, bira ili naplaćuje.
- Bilo kakav alat za pisanje sadržaja koji je dokaz (§2.1).
- Otkrivanje je li korisnik koristio agenta (Ustav: nema AI detektora, C3).

## 8. Zadaci (nakon F4)

Svi SRV zadaci su **kritični** (auth, prava): Opus high, uz ODOBRENO.

| ID | Repo | Sadržaj | Ovisi o |
|---|---|---|---|
| SRV-MCP-1 | SRV | vrsta tokena `agent`, OAuth 2.1 + PKCE, popis klijenata ustanove, opoziv, `mcp_disabled`; **test nad svim rutama iz openapi: token agenta dobiva 403 na svaku ne-GET rutu** | F4 |
| SRV-MCP-2 | SRV | MCP poslužitelj (Streamable HTTP) na `/mcp`, studentski alati iz §3, evidencija pristupa, kvota | SRV-MCP-1 |
| WEB-MCP-1 | WEB | zaslon pristanka i stranica „Povezani agenti” (popis, zapis pristupa, opoziv), po DIZAJN-PRAVILA | SRV-MCP-1 |
| SRV-MCP-3 | SRV | nastavnički i operaterski alati iz §3 (bez sadržaja radova) | SRV-MCP-2, odgovor na P-1 |
| E2E-MCP | WEB | Playwright: spajanje, čitanje, opoziv, pokušaj pisanja odbijen | WEB-MCP-1, SRV-MCP-2 |
| DOC-MCP | .github | redak u DPIA-OBRADE.md, upute za fakultet | SRV-MCP-2 |
