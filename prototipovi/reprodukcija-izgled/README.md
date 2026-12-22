# Reprodukcija rada: prijedlog izgleda

Samo prototip. Kod aplikacije nije mijenjan, a tekst je iz oglednog rada. Otvori `reprodukcija.html`; radi bez mreže.

Daniel je 22. 12. 2026. odobrio izradu prototipa prema šest točaka:

1. Okvir prati svijetlu i tamnu temu aplikacije. U postavkama se može odabrati drukčije.
2. Bez kartica: odabrana promjena je redak s tankom crtom, bez zlatnog okvira i sjaja.
3. Jedan red kontrola. Način, stajanje na oznakama, okvir, veličina teksta i tipke su u prozoru Postavke.
4. Zlato je samo na gumbu za pokretanje i na trenutačnom položaju.
5. Sesije su prigušene i bez obojenog lijevog ruba. Pojedinačni redci otvaraju se gumbom Sesije.
6. Na mobitelu je veći dio zaslona tekst. Tijek pisanja i sesije otvaraju se na zahtjev.

## Gdje se otvara

- Nakon predaje: uz potvrdu predaje, uz komentar nastavnika (samo taj odlomak) i uz popis dorade (razlika dviju predaja). Prijedlog, nije dio ovog prototipa.
- Dok student piše: ostaje kako je sada.

## Što prototip ne pokriva

Zapis je složen iz triju verzija oglednog rada, pa vrste promjena i datumi sesija služe samo za prikaz. Nema ponavljanja (petlje), stupnjeva povećanja sesije, kopiranja poveznice ni stanja učitavanja i greške. Te funkcije aplikacije ostaju i pri ugradnji trebaju svoje mjesto.

## Izrada i provjera

    node napravi.cjs <WEB>/packages/app/public/ogledni-rad
    node snimi.cjs <@playwright/test> <axe.min.js>

Provjere: 1440, 1250, 1050 i 400 px u obje teme, axe, širina, veličina gumba i rad kontrola. Ikone: Lucide (ISC). Pisma: Instrument Sans i Newsreader (OFL).