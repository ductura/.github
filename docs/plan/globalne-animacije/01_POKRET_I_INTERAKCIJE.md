# Kako se Ductura treba ponašati pod prstom

**Jedan pokret odgovara na jedno pitanje.** Gdje je završio moj zadatak? Koji je odlomak komentiran? Je li predaja prošla? Ako se nakon uklanjanja efekta ništa teže ne razumije, zadrži miran prikaz.

## 1. Središnji primjer · Moji zadaci

**0 ms** · Student klikne „Po kolegiju”. Odabir odmah dobije ispravno stanje za tipkovnicu i čitač ekrana. Unos ostaje dostupan.

**Prvi kadar** · Podloga kreće prema novom izboru. Naslovi grupa dobivaju konačna mjesta. Svaki već prikazan zadatak polazi sa svojeg prethodnog položaja. Student može pogledom pratiti isti rok do novog mjesta.

**120 ms** · Student se predomisli i vrati na poredak po roku. Gumb i popis okreću se iz trenutačno vidljivih položaja. Nema povratka kroz početni kadar ili čekanja da prva animacija završi.

**Najkasnije 300 ms nakon zadnje lokalne promjene** · Odabir i redci miruju. Početak pretrage u bilo kojem trenutku preuzima upravljanje. Stvarni dohvat može trajati dulje, uz odmah vidljivu informaciju o čekanju.

### Što je u prototipu i što primijeniti u aplikaciji

| Radnja | Priloženi HTML, ms | Cilj u aplikaciji, ms | Ono što se mora zadržati |
|---|---:|---:|---|
| Promjena filtra | 342 | 260 | Premjesti zadržane retke. Odlazak zahvaća samo retke koji nestaju. |
| Rok ↔ kolegij | 406 | 280 | Sačuvaj identitet zadatka i preko granice dviju grupa. |
| Otvaranje polja za pretragu | 298 za raspored, do 320 za masku | 240 otvaranje, 160 zatvaranje | Lupa otkriva unos u istom retku. Fokus je dostupan odmah. |
| Novi upit tijekom pisanja | 198 | 180 | Miran unos. Stari rezultati ne mogu pregaziti noviji upit. |
| Upute u retku | 334 / 255 | 240 / 160 | Ikona, rub i sadržaj predstavljaju jedan detalj. |
| Prikvači | 416 | 280 | Postojeća ikona putuje do stvarnog mjesta na traci. |
| Nastavi rad / povratak | do 435 / 360 | najviše 280 / 180 | Poveži naslov ako je sigurno. Čuvaj miran papir i brz početak pisanja. |
| Dijalog predaje | 230 | 240 / 160 | Gumb je izvor otvaranja. Očuvaj stvarni slijed provjera. |

Trajanja desno su prijedlog prema pravilima dizajna. Prijelazi unutar jedne radnje odvijaju se usporedno. Klizna podloga segmentiranog odabira zadržava propisanih 300 ms. Uključuje li promjena i preslagivanje od 260 ms, sve završava unutar 300 ms. Prijelaz pri skraćenom povratku smije završiti ranije razmjerno preostaloj udaljenosti.

### Kako izvesti preslagivanje bez gubitka sadržaja

- Izmjeri položaje samo vidljivih relevantnih elemenata prije promjene. Ako je pomak već u tijeku, prvo uzmi prikazane koordinate. Dovrši promjenu stvarnog modela, zatim u jednom ciklusu rasporeda izmjeri nova mjesta. Spoji ih po `row.id` u cijelom radnom stolu. Ključ vezan uz indeks ili ime sekcije pogriješit će kad redak prijeđe u drugu grupu.
- Za zadržane retke izračunaj prostornu razliku, postavi obrnuti pomak prije iscrtavanja i prijelazom vrati pomak na nulu. To je FLIP. Za prijelaz među grupama mjeru drži kod zajedničkog roditelja. Redak koji je nestao ukloni odmah iz fokusa i hit-testiranja. Ako izlaz traži kopiju privatnog sadržaja, preskoči izlaz. Ne rasteži tekst, prioritiziraj vidljivi početak retka.
- Izbjegni dvostruko računanje pomaka roditelja i djeteta. Za lokalni sloj preračunaj pomak iz koordinata prozora jednom postojećom funkcijom za stvarni CSS zoom. Sloj koji već rabi koordinate prozora ne dijeli opet. Promijene li se širina, zoom, veličina teksta, orijentacija ili položaj cilja, ponovno izmjeri ili dovrši izravno.
- Redak koji stiže izvan prikaza smije se pojaviti na odredištu. Bez prelaska cijelog zaslona preko drugih naslova. Bez duplih gumba, dodatnih ID-jeva, kopije rada, promjene redoslijeda čitanja ili ponovnog ulaska svih redaka.
- Samo pri prvom dolasku novog popisa predlažem do četiri početka u razmacima od 35 ms. Početci su 0, 35, 70 i 105 ms. Preostali vidljivi redci kreću s četvrtim. Uz 180 ms po retku posljednji završava nakon 285 ms. To ostaje unutar dopuštenih osam redaka. Pri povratku, upitu ili osvježavanju preskoči kaskadu. Ne zbrajaj je s već postojećom CSS animacijom.

## 2. Trenuci vrijedni prijenosa na druge ekrane

### Student · od pribadače do odredišta

Jedan mali postojeći znak prati blagi luk do novog mjesta tijekom 280 ms. Računaj put iz izmjerenih središta, s odmakom luka do 24 px. U zadnjem dijelu odredište preuzima naglasak. Bočna traka zadržava točno isti izgled. Ako nema vidljivog cilja, primjerice na zatvorenom mobilnom izborniku, mijenja se samo stanje pribadače na mjestu. Pri uklanjanju istakni izvor samo ako je još prisutan. Brzi drugi klik prekida let. Puna traka, odbijeni unos ili već postojeća stavka ne proizvode lažni dolazak. Zadrži ograničenje od pet mjesta.

### Student i nastavnik · otvori pa se vrati bez traženja

Gdje se siguran naslov već pojavljuje na oba prikaza, poveži ga vizualno. Zadrži postojeće poveznice, tipke Back i Forward, srednji klik i otvaranje u novom tabu. Ne čekaj kraj animacije prije učitavanja. Ako odredište kasni, pojavi se postojeće stanje učitavanja. Povratak koristi izvorno vraćanje položaja preglednika i postojeće stanje prikaza. Po potrebi unutar istog živog prikaza sačuvaj samo privremeni ključ retka i njegov odmak. Ne uvodi trajnu pohranu upita, naslova ili identiteta. Kad redak nestane, koristi najbliže valjano mjesto ili naslov grupe.

Za prijelaz između dvaju dokumenata bez sigurne zajedničke površine dopusti izravan prelazak ili lokalno pretapanje dostupnog naslova u 120 ms. Bez globalne snimke zaslona. Prijava, promjena ustanove, promjena uloge, odjava i gubitak ovlasti trenutno uklanjaju prethodni sadržaj. Pogreška ili nedostupnost mogućnosti preglednika uvijek ostavlja običnu navigaciju ispravnom.

### Pisanje · s komentara ravno na rečenicu

Kad korisnik izabere komentar s valjanim sidrom, postojeća akcija odabere odlomak i po potrebi ga jednom dovede u vidljivo područje. U istom trenutku rub komentara i **postojeća oznaka** točnog raspona dobiju jednak naglasak kroz 180 ms. Nakon smještanja ostane jasno što je odabrano. Sljedeći odabir preuzima naglasak od prethodnog. Ako je odlomak već vidljiv, dokument se uopće ne pomiče. Pri širokom prikazu poravnaj samo odgovarajuću stavku panela ako za to već ima mjesta. Na uskom prikazu poštuj postojeću mobilnu ploču i tipkovnicu.

Nedostaje li valjano sidro, zadrži postojeće objašnjenje i dopuštene radnje. Bez traženja slične rečenice, umetanja oznaka u dokument, nove izmjene sadržaja ili drugog automatskog pomicanja. Prelazak mišem ne pomiče kursor. Tijekom pisanja i IME kompozicije nema mjerenja animacije po znaku. Isto načelo vrijedi za nastavnički prikaz razlika u dva stupca.

### Spremanje · ikona nosi promjenu, rečenica ostaje mirna

Rezerviraj dovoljno mjesta za stvarne natpise lokalnog spremanja i sinkronizacije u oba jezika. Tekst se ažurira čim stanje postane poznato. U 200 ms pretapa se samo ikona. Ne pulsiraj nakon svakog automatskog spremanja. Lokalni zapis ostaje označen kao lokalan. Tek odgovarajuća potvrda poslužitelja za aktualnu inačicu smije prikazati poslužiteljsku potvrdu. Sukob, pogreška i potreba za oporavkom odmah zaustavljaju sve naznake uspjeha.

### Predaja i postavke · gumb kroz cijelu radnju

Pritisak traje do 90 ms. Pokreni stvarnu radnju odmah. Širina gumba ostaje ista i dok mijenja tekst. Nakon stvarnog uspjeha jedna postojeća oznaka kratko pulsira s tekstom, najviše 300 ms. Ako slijedi zasebna potvrda, nju istakni jednom pri stvarnom dovršetku. Nemoj istodobno slaviti na gumbu, potvrdi i u obavijesti. Pri ponovnom otvaranju postojeće potvrde preskoči puls. Pri pogrešci zadrži sadržaj, jasan razlog i dopušteni put do ponavljanja. Poštuj postojeću zaštitu od dvostrukog slanja.

### Administracija i operater · promjena se vidi ondje gdje se dogodila

Kad administrativna odluka stigne, osvježi samo polje zahvaćene osobe. Odbijanje ostavlja stare ovlasti i objašnjenje. Kod nadzora sustava ažuriraj točnu vrijednost odmah. Prijelaz oznake od 120 ms koristi samo pri promjeni stanja. Isti uzorak ponovljen svake sekunde prolazi mirno. Novi zapisi ne smiju gurnuti korisnika s retka koji čita. Kad je nužan pomak zbog postojećeg sortiranja, sačuvaj vidljivi redak kao sidro. Kritična upozorenja i gubitak ovlasti su trenutačni. Prikrivene vrijednosti ostaju skrivene u svakom kadru.

### Obavijesti · jedna radnja, jedan povratak

Kod postojeće povratne radnje, primjerice označavanja pročitane obavijesti, promijeni samo oznaku, broj i nužni položaj retka. Ako postoji „Poništi”, koristi stvarnu radnju i vrati stavku na važeće mjesto prema aktualnom poretku. Kod pogreške vrati zadnje valjano stanje uz objašnjenje. Stari odgovor nikad ne smije pregaziti noviju namjeru. Trajanje dostupnosti „Poništi” ostaje neovisno o animaciji. Ne uvodi poništavanje predaje, ocjene, brisanja ili ovlasti.

## 3. Zajedničke mjere i pravila izvedbe

| Element | Ponašanje |
|---|---|
| Pokazivač i dodir | Najviše 2 px pomaka na uređaju koji podržava hover. Ikona do 6° ili 1,08. Pritisak do 0,97 za gumb i 0,99 za veliku karticu. Ne smanjuj metu ni prsten fokusa. Otpusti i nakon prekida dodira ili početka skrolanja. |
| Izbornik i ploča | Izbornik 210/140 ms. Ploča 240/160 ms iz stvarnog ruba ili okidača. Otkrivanje maskom 0,98 → 1. Bez maske 0,95 → 1. Sadržaj kasni 45–50 ms unutar ukupnog vremena. Prikaži fokus odmah. |
| Ikona | Zamjena traje oko 200 ms. Samo znak smije proći kroz zamućenje do 4 px i mjerilo 0,8 → 1. Oznaka, tekst i rub ostaju oštri. |
| Veći zahvati | Otvaranje široke ploče smije koristiti prvih 60 ms za pripremu pokreta unutar ukupnog trajanja. Bez dodatnog čekanja. Ručno povlačenje prati prst, uz postojeći otpor na rubu. |
| Čekanje | Bez umjetnog minimuma trajanja, odbrojavanja i izmišljenih postotaka. Postojeći kostur koristi konačnu geometriju. Rotacija vrijedi samo za stvarno čekanje u redovnom načinu. |

Za ulaz koristi `cubic-bezier(.2,.8,.2,1)`, za izlaz `cubic-bezier(.4,0,1,1)` i za kretanje između položaja `cubic-bezier(.65,0,.35,1)`. Za oslobađanje pritiska vrati element mirno na 1. Uobičajene promjene vodi prekidivim CSS prijelazima. Jednokratne ključne kadrove ograniči na dopuštenu potvrdu, indikator učitavanja i dopuštenu pojavu ikone u glavnom dijelu. Nema `transition: all`, općeg promatrača cijelog DOM-a ili trajnog `will-change` na velikim površinama.

**Smanjeno kretanje** vrijedi čim ga traži operacijski sustav ili postavka Ducture. Odabrano trajanje je 0 ms, uključujući odgode, JavaScript, programsko pomicanje i eventualne prijelaze preglednika. Promjena postavke usred pokreta odmah uklanja prijelazne stilove. Zadrži istu logiku, redoslijed, čitljiv tekst, vidljiv fokus i jednu odgovarajuću najavu. Nijedna radnja ne smije ovisiti o tome je li stigao `transitionend`.
