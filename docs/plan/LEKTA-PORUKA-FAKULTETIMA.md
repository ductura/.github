# Poruka prema fakultetima: „Provjeru oblika u Ducturi pokreće Lekta”

Zadatak: LM-P4-GH `lm-p4-gh` (DAN-1639), val 5., P4 iz [LEKTA-MOTOR.md](LEKTA-MOTOR.md). Samo tekst. Ustanovama ga šalje samo Daniel; ovaj dokument ništa ne šalje.

Ne mijenja bodovanje profila ni sadržaj pravila.

## Brojke i njihov izvor

Lektin generirani `docs/STANJE.md` (repo `ductura/Lekta`) nije dostupan oblaku (403). Brojke su zato izmjerene iz Lektinih podataka u `packages/lekta` na Institution_front_web_chrome, pin `272ea0f` (9. 12. 2026.), datoteka `data/profiles/verified-profiles-heavy.json`. Pin je 57 commita iza Lekte.

| Što | Broj | Napomena |
| --- | --- | --- |
| Profila ukupno | 500 | u 137 ustrojbenih jedinica (`unitId`) |
| Pravila potvrđena (`verified`) | 36 | povezana sa službenim izvorom i ručno provjerena |
| Službene tehničke provjere (`partial`) | 462 | opseg i strukturu određuje kolegij ili mentor |
| U istraživanju (`research`) | 2 | |
| Profili s upisanim izvorom (naslov i poveznica) | 496 od 500 | 36 + 458 + 2; 4 profila `partial` bez izvora |
| Profili s upisanom stranicom pravilnika | 0 od 500 | podatak ne postoji; vidi „Otvoreno” |
| Lektinih provjera | 71 | iz LEKTA-MOTOR.md (stanje 19. 12. 2026.) |

Daniel prije slanja zamjenjuje 500 i 137 brojkom iz svježeg Lektina `docs/STANJE.md`. Na Institution_serveru je zadnji izvadak 485 paketa (`scripts/lekta-izvadak.ts`, 11. 12.); to je broj JSON paketa, ne profila, pa se u poruci ne koristi.

## Tekst poruke (nacrt)

**Predmet:** Provjera oblika radova u Ducturi: kako radi i na čemu se temelji

Poštovani,

provjeru oblika studentskih radova u Ducturi pokreće Lekta, alat koji već provjerava oblik radova prema pravilima hrvatskih fakulteta. Ductura ne piše vlastita pravila: ista provjera, s istim nalazom i istim objašnjenjem, radi u Lekti i u Ducturi.

Što to znači za fakultet:

- **Broj profila:** Lekta trenutačno ima [500] profila u [137] ustrojbenih jedinica. Profil je skup pravila za jedan studij i vrstu rada (npr. završni rad).
- **Izvor pravila:** uz profil je upisan službeni dokument na kojem se temelji (naslov i poveznica), za [496] od [500] profila.
- **Što je potvrđeno:** [36] profila ima pravila ručno povezana sa službenim izvorom (oznaka „Pravila potvrđena”). Ostali profili provjeravaju samo tehničko oblikovanje i citiranje prema službenim općim uputama fakulteta; opseg i strukturu rada određuje kolegij ili mentor, pa ih Lekta ne boduje bez njihove upute.
- **Vaša pravila odlučuju:** fakultet potvrđuje ili ispravlja svoj profil u administraciji Ducture, a Lekta tu potvrdu bilježi u registar provjera.
- **Privatnost:** analiza rada radi lokalno u pregledniku; tekst rada se zbog nje ne šalje na poslužitelj.
- **Nalaz nije ocjena:** provjera oblika ne ocjenjuje sadržaj rada niti utvrđuje autorstvo.

Ako vaš studij nije među profilima ili se pravilo razlikuje od vašeg pravilnika, javite nam; ispravak ide u Lektu, a Ductura ga preuzima.

Srdačan pozdrav,
Daniel Rišavi

(Uglate zagrade označavaju brojke koje Daniel zamjenjuje prije slanja.)

## Otvoreno

1. **Stranica pravilnika.** LEKTA-MOTOR.md (P4, S3) obećava „izvor i stranicu pravilnika” za svako pravilo. U podacima na pinu izvor ima samo `title` i `url`, a nijedan profil nema stranicu ni odjeljak; zato poruka tvrdi samo izvor. Za tvrdnju sa stranicom Lekti treba polje (npr. `page`/`section` po pravilu): L-zadatak za Lekta sesiju, ne zaobilazni kod u Ducturi.
2. **Četiri profila `partial` bez izvora** (od 462). Do popune poruka kaže 496 od 500, ne „svaki”.
3. **Brojke** su s pina `272ea0f`; zamjenjuju se iz Lektina `docs/STANJE.md` (Lekta repo nije dostupan oblaku).
4. **Pravno/DPIA:** rečenica o privatnosti odnosi se na analizu .docx-a u pregledniku; ostale obrade (Crossref, korpus) idu kroz adapter i ovdje nisu opisane.
