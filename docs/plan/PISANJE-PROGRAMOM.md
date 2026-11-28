# Prepoznavanje pisanja programom u editoru (PRIJEDLOG, nakon F4)

Status: **samo plan.** Ništa se ne gradi prije F4 (Daniel, 28. 11. 2026., odluka „Samo plan”). Vlasnik plana je lab (WEB editor). SRV dio radi Poslužitelj.

## 1. Cilj

Student mora pisati sam. Ductura treba prepoznati kad tekst u editor upisuje program umjesto čovjeka:

- ekstenzija u Chromeu, npr. pomoćnik koji upisuje cijele rečenice;
- agent koji upravlja preglednikom, npr. Claude u Chromeu, preko sučelja za otklanjanje pogrešaka (DevTools protokol);
- automatizirani preglednik (Selenium, Playwright, Puppeteer);
- program koji tipka na razini sustava (autotyper, makro).

## 2. Granice koje plan poštuje

1. **Ustav C-6.** Nema automatskog zaključka o autorstvu: nema „ovo je pisao bot”, nema postotka AI-ja, nema rangiranja i nema oznake koja blokira predaju ili ulazi u ocjenu. Signal se prikazuje kao **činjenica o unosu**, npr. „412 znakova ušlo je bez ijednog pritiska tipke”. Uz svaki prikaz stoji „nije dokaz autorstva”, kao kod podudaranja s pomoćnikom. Odbijanje unosa (odjeljak 7, odluka O-1) traži izmjenu C-6.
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

## 7. Otvorene odluke (Daniel)

- **O-1: odbijanje unosa.** Plan samo bilježi i prikazuje. Ako editor treba odbiti tekst koji ulazi bez tipke ili mimo editora, potrebna je izmjena Ustava C-6 i iznimka za pomagala za pristupačnost.
- **O-2: probni rok.** Hoće li signali u pilotu biti vidljivi samo studentu dok se pragovi ne potvrde.
- **O-3: prekidač.** Vrijedi li nastavnikov prekidač ritma i za signale S4 i S5.
