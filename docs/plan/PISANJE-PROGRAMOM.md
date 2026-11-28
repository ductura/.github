# Prepoznavanje pisanja programom u editoru (PRIJEDLOG, nakon F4)

Status: **samo plan.** Ništa se ne gradi prije F4 (Daniel, 28. 11. 2026., odluka „Samo plan”; dorada plana 29. 11., ista odluka). Vlasnik plana je lab (WEB editor). SRV dio radi Poslužitelj.

Odjeljci 1 do 7 su sažetak. Odjeljci 8 do 13 su razrada za gradnju: pravila po signalu, nacrt ugovora, tekstovi prikaza, testovi, nacrt DPIA i preporuke za odluke.

## 1. Cilj

Student mora pisati sam. Ductura treba prepoznati kad tekst u editor upisuje program umjesto čovjeka:

- ekstenzija u Chromeu, npr. pomoćnik koji upisuje cijele rečenice;
- agent koji upravlja preglednikom, npr. Claude u Chromeu, preko sučelja za otklanjanje pogrešaka (DevTools protokol);
- automatizirani preglednik (Selenium, Playwright, Puppeteer);
- program koji tipka na razini sustava (autotyper, makro).

## 2. Granice koje plan poštuje

1. **Ustav C-6.** Nema automatskog zaključka o autorstvu: nema „ovo je pisao bot”, nema postotka AI-ja, nema rangiranja i nema oznake koja blokira predaju ili ulazi u ocjenu. Signal se prikazuje kao **činjenica o unosu**, npr. „412 znakova ušlo je bez ijednog pritiska tipke”. Uz svaki prikaz stoji „nije dokaz autorstva”, kao kod podudaranja s pomoćnikom. Unos se ne odbija (odluka O-1, odjeljak 7).
2. **Pristupačnost.** Diktiranje, mobilne tipkovnice, unos kineskih i drugih znakova (IME) i pomagala za osobe s invaliditetom (glasovno upravljanje, zamjenske tipkovnice) također šalju tekst bez obične tipke. Signal ih ne smije prikazati kao varanje. Zato signal ima vrstu, a ne presudu, a student može napisati objašnjenje, kao kod lijepljenja.
3. **Privatnost.** Bilježi se kako je unos stigao, nikad što je upisano. Nema sadržaja tipki, kodova tipki ni snimke zaslona. Isto pravilo već vrijedi za ritam (WEB-0910).
4. **Isti prikaz za studenta i nastavnika.** Student vidi isto što i nastavnik (NF-5).
5. **Prekidač nastavnika.** Ritam se već može isključiti (PIL-P1-RITAM-PREKIDAC). Signali iz odjeljka 4 broje se uz podrijetlo, koje se ne isključuje. Treba li i za njih prekidač, odlučuje Daniel (O-3).

## 3. Što postoji danas

- `src/client/input-rhythm.ts`: zatvoreni popis podrijetla `typed`, `assistant_inserted`, `assistant_match`, `imported_file`, `pasted_known`, `pasted_unknown`. Popis dolazi iz ugovora SRV-0910 a. `originOfInput` razvrstava po `InputEvent.inputType`.
- `src/components/editor/rhythm/useInputRhythm.ts`: sluša `beforeinput` na editoru i preskače događaje s `isTrusted: false`. Šalje podrijetlo i ritam rutom `work.input-rhythm.post` svakih 10 s.
- Pregled nastavnika: „Sastav teksta” s „Što znači / Što ne znači” i „nije dokaz autorstva” (NF5-PG3).

**Rupa.** Ekstenzija koja upisuje preko `document.execCommand("insertText")` i agent koji šalje `Input.insertText` preko DevTools protokola stvaraju pravi (`isTrusted: true`) `beforeinput` s `inputType: "insertText"`. Danas se to broji kao `typed`. Program koji mijenja tekst izravno na stranici ne stvara `beforeinput` i ne broji se nikako.

## 4. Signali

Svaki signal ima ime, način prepoznavanja, poznate lažne uzbune i ono što se prikazuje. Ništa od ovoga ne mijenja tekst i ne zove `preventDefault`.

| # | Signal | Kako se prepoznaje (WEB, u editoru) | Lažne uzbune | Prikaz (činjenica) |
|---|---|---|---|---|
| S1 | **Tekst bez tipke** | `beforeinput` `insertText` bez `keydown` u zadnjih ~50 ms i bez otvorenog sastavljanja (`compositionstart`) | diktiranje, zamjenske tipkovnice, neki mobilni unosi (zato se mobitel i sastavljanje broje odvojeno) | „N znakova ušlo je bez pritiska tipke” |
| S2 | **Izmjena mimo editora** | ProseMirror primijeti promjenu na stranici kojoj nije prethodio događaj unosa (promatrač promjena, transakcija iz DOM-a bez `beforeinput`) | proširenja za pravopis koja ispravljaju riječ, prevoditelj preglednika | „N znakova promijenjeno je izvan editora” |
| S3 | **Veliki umetak u jednom potezu** | jedan `insertText` ili jedna transakcija dulja od praga (npr. 20 znakova), a nije lijepljenje | automatsko dovršavanje mobilne tipkovnice (kratko), tekstni makro | „N umetaka dužih od 20 znakova bez lijepljenja” |
| S4 | **Strojni ritam** | iz postojećih razmaka ritma: raspršenost razmaka u naletu ispod praga ili ponavljanje istog razmaka | vrlo brzi daktilografi; prag se mjeri na probnom skupu izmišljenih podataka | „N naleta s neobično jednakim razmacima” |
| S5 | **Lažne tipke** | `keydown` bez `keyup`, prazan `KeyboardEvent.code` uz znak, tipka koja ne odgovara upisanom znaku po vrsti (slovo, broj, razmak), bez bilježenja samog znaka | neke virtualne tipkovnice, udaljena radna površina | „N tipki bez fizičke oznake” |
| S6 | **Automatizirani preglednik** | `navigator.webdriver === true` | nijedna u stvarnoj upotrebi | „Preglednik je javio automatsko upravljanje” |
| S7 | **Unos u pozadini** | unos dok je `document.visibilityState` skriven ili prozor nema fokus (`document.hasFocus()` lažno) | čitač zaslona, vrlo rijetko | „N znakova ušlo je dok prozor nije bio u fokusu” |
| S8 | **Strani elementi oko editora** | promatrač promjena na roditeljima editora: element ili `shadowRoot` koji nije Ductura ubačen uz editor | Grammarly i slični alati za pravopis, upravitelji lozinki | „Uz editor je bio dodatak preglednika” (bez imena dodatka) |

**Ne bilježi se:** popis instaliranih dodataka (preglednik to ne daje i bio bi otisak preglednika), sadržaj tipki, međuspremnik i položaj miša.

## 5. Što se ne može prepoznati (iskreno)

- **Program koji tipka na razini sustava.** Autotyper ili makro stvara iste događaje kao tipkovnica. Može ga odati samo S4, i to ne uvijek.
- **Prepisivanje s drugog uređaja.** Student prepisuje tekst koji mu je napisao pomoćnik na mobitelu. Za preglednik je to pravo tipkanje. Djelomično ga odaje obrazac ritma (prijepis: jednolik tempo, gotovo bez ispravaka), ali to je slab znak i ne smije se prikazati kao činjenica o programu.
- **Agent koji tipka znak po znak s ljudskim razmacima** preko `Input.dispatchKeyEvent` izgleda kao čovjek. Odaje ga S5 samo ako šalje nepotpune tipke.
- **Zaobilazak kroz drugi editor** (piše u Wordu, pa lijepi) se već vidi kao lijepljenje.

Zato plan ne obećava sprječavanje. Obećava da Ductura bilježi i pokazuje sve što preglednik o unosu stvarno javlja.

## 6. Koraci (nakon F4)

1. **SRV ugovor (Poslužitelj, kritično).** Ruta `work.input-rhythm.post` dobiva zatvoreni popis signala `input_signals: { kind, count }[]`, s vrstama `no_key`, `outside_editor`, `large_insert`, `machine_rhythm`, `odd_keys`, `automated_browser`, `unfocused`, `foreign_element`. Postojeća podrijetla se ne mijenjaju. Treba i objašnjenje studenta po signalu, isti oblik kao objašnjenje lijepljenja.
2. **WEB bilježenje (lab).** Jedan modul `signals` uz `useInputRhythm`, s čistim funkcijama i testovima u jsdomu. S1, S3, S6 i S7 idu prvi jer su jednostavni i pouzdani, a S2, S4, S5 i S8 drugi.
3. **WEB prikaz (lab).** „Sastav teksta” dobiva redak „Kako je tekst ušao” sa signalima i „Što znači / Što ne znači”. Isti redak vidi i student.
4. **Provjera stvarnim alatima (Graditelj, Chrome/QA).** Sistemski test u Playwrightu, s izmišljenim tekstom, za svaki slučaj:
   - `Input.insertText` preko CDP-a (agent);
   - `execCommand("insertText")` iz skripte stranice (ekstenzija);
   - izravna izmjena teksta na stranici;
   - `Input.dispatchKeyEvent` s jednakim razmacima;
   - obično tipkanje (bez signala).
   Pragovi S3 i S4 se namještaju na tom skupu, a ne pogađaju.
5. **Pristupačnost.** Ručni prolaz s diktiranjem u Chromeu i s mobilnom tipkovnicom. Bez lažne činjenice o programu na tim unosima.
6. **Pravna provjera.** Signali S5 i S8 diraju otisak preglednika, pa prije pilota idu u DPIA (D-260 t. 5).

## 7. Odluke (Daniel, 29. 11. 2026., prihvaćene preporuke iz odjeljka 13)

- **O-1: odbijanje unosa. Odluka: unos se ne odbija.** Editor samo bilježi i prikazuje. Izmjena Ustava C-6 nije potrebna.
- **O-2: probni rok. Odluka: da.** U pilotu signale prvo vidi samo student, dok proba ne potvrdi pragove. Zatim ih vidi i nastavnik.
- **O-3: prekidač. Odluka:** nastavnikov prekidač ritma vrijedi i za S4, jer se S4 računa iz ritma. Ne vrijedi za S5. Ostali signali se ne isključuju, isto kao podrijetlo.

## 8. Pravila po signalu (razrada za WEB modul `signals`)

Zajedničko za sve signale:

- **Prozor.** Signali se broje u istom prozoru od 10 s kao ritam i šalju se istim slanjem. Prozor bez signala ne šalje ništa novo.
- **Jedinica.** Broji se ono što piše u prikazu: znakovi (S1, S2, S7), umetci (S3), naleti (S4), tipke (S5) ili jedno pojavljivanje po sesiji (S6, S8).
- **Pragovi su parametri.** Svaki prag je imenovana konstanta s početnom vrijednošću iz tablice. Konačna vrijednost dolazi iz probe u koraku 6.4, nikad iz procjene.
- **Ništa se ne blokira.** Modul samo čita događaje. Ne zove `preventDefault` i ne mijenja dokument ni transakcije.
- **Odvojene vrste unosa.** Unos sa sastavljanjem (`isComposing`, IME, mobilna tipkovnica) i diktiranje (`inputType` `insertFromDictation`, kad ga preglednik javi) nikad ne ulaze u S1 ni S3. Broje se pod svojim podrijetlom.

| # | Pravilo | Početni prag | Što se broji |
|---|---|---|---|
| S1 | `beforeinput` `insertText`, `isTrusted`, bez `keydown` istog prozora u zadnjih `NO_KEY_MS` i izvan sastavljanja | `NO_KEY_MS = 50` | duljina `data` |
| S2 | transakcija koja mijenja tekst, a nije nastala iz `beforeinput`, lijepljenja, ispuštanja, poništavanja ni naredbe Ducture (ProseMirror `handleDOMEvents` + oznaka transakcije `uiEvent`) | nema | promijenjeni znakovi |
| S3 | jedan `insertText` ili jedna transakcija unosa s više od `LARGE_INSERT` znakova, kad podrijetlo nije lijepljenje, uvoz ni pomoćnik | `LARGE_INSERT = 20` | umetci |
| S4 | nalet od najmanje `BURST_MIN` razmaka čija je raspršenost (koeficijent varijacije) ispod `CV_MAX`, ili u kojem se isti razmak (±2 ms) ponavlja u više od `REPEAT_SHARE` razmaka | `BURST_MIN = 30`, `CV_MAX = 0,15`, `REPEAT_SHARE = 0,5` | naleti |
| S5 | `keydown` sa znakom, a prazan `code`; ili `keydown` bez `keyup` do sljedećeg `keydown` iste tipke; ili `key` je slovo, a `code` nije tipka slova (i obrnuto). Sam znak se ne pamti, samo vrsta (slovo, broj, razmak, ostalo). | nema | tipke |
| S6 | `navigator.webdriver === true` pri otvaranju rada | nema | jednom po sesiji |
| S7 | unos (S1 ili obična tipka) dok je `document.visibilityState === "hidden"` ili `document.hasFocus()` lažno | nema | znakovi |
| S8 | `MutationObserver` na roditeljima editora do korijena stranice javi element koji nije Ductura (nema oznake `data-ductura`) ili `shadowRoot` uz editor | nema | jednom po sesiji |

**Napomena za S2.** Pouzdan je samo ako svaka naredba Ducture (alatna traka, pomoćnik, citati, fusnote) označi svoju transakciju. Popis naredbi bez oznake je dio koraka 6.2 i prvi test modula.

**Napomena za S5.** Pravilo „tipka ne odgovara znaku” uspoređuje samo vrstu, nikad sam znak. Vrijednost `key` se odbacuje odmah nakon usporedbe.

## 9. Nacrt ugovora `input_signals` (za Poslužitelja, kritično)

Proširenje tijela rute `work.input-rhythm.post`. Postojeća polja i podrijetla se ne mijenjaju.

```json
{
  "input_signals": [
    { "kind": "no_key", "count": 412 },
    { "kind": "automated_browser", "count": 1 }
  ]
}
```

- `kind`: zatvoreni popis `no_key`, `outside_editor`, `large_insert`, `machine_rhythm`, `odd_keys`, `automated_browser`, `unfocused`, `foreign_element`. Nepoznata vrsta znači da server odbija cijelo tijelo (422), kao kod podrijetla.
- `count`: cijeli broj od 1 do 100 000 po prozoru. Svaka vrsta se u jednom tijelu pojavljuje najviše jednom.
- Polje je neobavezno. Stari klijent bez njega i dalje radi.
- **Objašnjenje studenta:** po radu i po vrsti signala, isti oblik i iste granice kao objašnjenje lijepljenja. Nova ruta se ne otvara ako postojeća ruta objašnjenja može primiti vrstu signala.
- **Čitanje:** pregled rada za nastavnika i za studenta vraća zbroj po vrsti za cijeli rad i za svaku sesiju. Pojedinačni prozori se ne vraćaju.
- **Prava (RLS):** iste kao za ritam. Upisuje samo autor rada u svojoj sesiji, a čitaju autor i nastavnik kolegija.
- **Prekidač nastavnika (O-3):** prekidač ritma isključuje i `machine_rhythm`. Ostale vrste se bilježe neovisno o prekidaču.
- **Vidljivost u pilotu (O-2):** dok proba ne potvrdi pragove, pregled za nastavnika ne vraća signale. Pregled za studenta ih vraća.

## 10. Tekstovi prikaza

Redak „Kako je tekst ušao” u „Sastavu teksta”. Isti tekst vidi i student. Uz svaki signal je „Što znači / Što ne znači”, a ispod svih „Ovo nije dokaz autorstva.”

| Signal | Prikaz | Što znači | Što ne znači |
|---|---|---|---|
| S1 | „N znakova ušlo je bez pritiska tipke.” | Preglednik je javio upisani tekst bez tipke prije njega. | Ne znači da tekst nije napisao student. Diktiranje i neka pomagala za pristupačnost rade isto. |
| S2 | „N znakova promijenjeno je izvan editora.” | Tekst se promijenio, a editor nije dobio događaj unosa. | Ne znači program za pisanje. Dodaci za pravopis i prijevod preglednika mijenjaju tekst na isti način. |
| S3 | „N umetaka dužih od 20 znakova bez lijepljenja.” | Odjednom je ušlo više znakova, a nije zabilježeno lijepljenje. | Ne znači tuđi tekst. Tekstni makroi i dovršavanje riječi rade isto. |
| S4 | „N naleta s neobično jednakim razmacima.” | Razmaci između tipki bili su jednoličniji nego obično kod tipkanja. | Ne znači program. Neki ljudi tipkaju vrlo jednolično. |
| S5 | „N tipki bez fizičke oznake.” | Tipke nisu nosile podatak o fizičkoj tipki ili nisu bile otpuštene. | Ne znači varanje. Virtualne tipkovnice i udaljena radna površina javljaju tipke isto. |
| S6 | „Preglednik je javio automatsko upravljanje.” | Preglednik je javio da njime upravlja program. | Ne znači da je program pisao tekst, samo da je preglednik bio pod upravljanjem. |
| S7 | „N znakova ušlo je dok prozor nije bio u fokusu.” | Tekst je ušao dok prozor editora nije bio aktivan. | Ne znači program. Čitači zaslona i neka pomagala mogu unositi tekst izvan fokusa. |
| S8 | „Uz editor je bio dodatak preglednika.” | Na stranici je bio element koji nije dio Ducture. | Ne znači da je dodatak pisao. Dodaci za pravopis i upravitelji lozinki dodaju elemente. Ime dodatka se ne bilježi. |

Studentu se uz signal nudi „Dodaj objašnjenje”, isto kao kod lijepljenja.

## 11. Testovi

**Jedinični (jsdom, lab):** čiste funkcije modula `signals` dobivaju slijed izmišljenih događaja i vraćaju brojeve po vrsti.

| Ulaz | Očekivano |
|---|---|
| `keydown` pa `beforeinput` „a” | ništa |
| `beforeinput` „Izmišljena rečenica.” bez `keydown` | S1 = 20, S3 = 1 |
| isti unos uz `compositionstart` | ništa (sastavljanje) |
| `insertFromDictation` | ništa (diktiranje) |
| 40 razmaka od točno 80 ms | S4 = 1 |
| 40 razmaka nasumično 60 do 300 ms | ništa |
| `keydown` s praznim `code` | S5 = 1 |
| unos uz `visibilityState: "hidden"` | S7 = broj znakova |
| ubačen `div` bez `data-ductura` uz editor | S8 = 1 |
| transakcija bez `uiEvent` i bez oznake Ducture | S2 = broj znakova |
| naredba alatne trake s oznakom | ništa |

**Sistemski (Playwright, Graditelj):** stvarni Chrome, izmišljeni tekst, redak po slučaju iz koraka 6.4. Za svaki slučaj stoji očekivani signal i provjerava se da obično tipkanje ne javi ništa. Test se ne preskače i ne slabi kad prag treba pomaknuti. Prag se mijenja u konstanti, uz zapis probe.

## 12. Nacrt DPIA (za D-260 t. 5)

- **Podaci:** brojevi po vrsti signala i prozoru. Bez sadržaja tipki, kodova tipki, imena dodataka, međuspremnika, položaja miša i snimki zaslona.
- **Svrha:** prikaz činjenica o načinu unosa studentu i nastavniku, uz postojeći „Sastav teksta”.
- **Pravna osnova:** ista kao za ritam (WEB-0910). Pravna služba potvrđuje prije pilota.
- **Rok čuvanja:** isti kao za ritam i dokaz rada.
- **Rizici:** (1) otisak preglednika preko S5 i S8; (2) pogrešan dojam o autorstvu; (3) nepravedan prikaz za korisnike pomagala za pristupačnost.
- **Mjere:** (1) samo vrste i brojevi, nikad vrijednosti; S8 bez imena; (2) „Što ne znači” i „nije dokaz autorstva” uz svaki signal, nema zbrojnog rezultata ni rangiranja (C-6); (3) sastavljanje i diktiranje se nikad ne broje kao signal, ručni prolaz s pomagalima prije pilota (korak 6.5), objašnjenje studenta.

## 13. Odbačeno i preporuke za odluke

**Odbačeno:**

- **Prepoznavanje otvorenog DevToolsa ili CDP-a** (trikovi s `console`, `debugger`, vremenom izvođenja). Nepouzdano je, lako se zaobilazi i dira otisak preglednika.
- **Popis instaliranih dodataka** (probanje poznatih adresa dodataka). Otisak preglednika, a Chrome ga sve više brani.
- **Snimanje zaslona ili kamere.** Nesrazmjerno svrsi i izvan C-6.
- **Zbrojni „rezultat sumnje”.** Zabranjen po C-6.
- **Omjer ispravaka kao znak prijepisa.** Preslab znak (odjeljak 5). Ne prikazuje se.

**Preporuke (Daniel ih je prihvatio 29. 11., vidi odjeljak 7):**

- **O-1:** ne odbijati unos. Odbijanje bi pogodilo pomagala za pristupačnost i diktiranje, a program bi ga zaobišao na razini sustava. Bilježenje i prikaz daju isto znanje bez štete.
- **O-2:** da. U pilotu signale prvo vidi samo student, dok proba ne potvrdi pragove. Zatim i nastavnik.
- **O-3:** prekidač ritma vrijedi i za S4, jer se S4 računa iz ritma. Ne vrijedi za S5, jer S5 nije ritam. Ostali signali se ne isključuju, isto kao podrijetlo.
