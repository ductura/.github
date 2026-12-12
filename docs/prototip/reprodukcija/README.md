# Prototip reprodukcije pisanja

Daniel je 12. 12. 2026. odlučio da reprodukcija u aplikaciji preuzme oko 90 % ovog prototipa, i ponašanje i izgled.

- `index.html` je cijeli prototip u jednoj datoteci. Fontovi su ugrađeni, pod licencom SIL OFL 1.1, koja je navedena na kraju datoteke. Otvara se dvoklikom u pregledniku i ne treba poslužitelj.
- `analiza.pdf` je analiza postojeće reprodukcije i četiri nalaza: vidljivo brisanje, ista brzina za obje uloge, skupljanje bliskih oznaka i brzina na dugom radu.

Tekst u prototipu je izmišljen primjer i nije stvarni studentski rad.

## Što se preuzima i kako se prilagođava

Prilagodbe našim pravilima:

- Nema obojenog ni zlatnog lijevog ruba na trenutačnom odlomku. Umjesto njega odlomak dobiva blago obojenu pozadinu.
- Nema točkica „·” u natpisima.
- Fontovi i boje dolaze iz naših tokena, a ne iz ugrađenih fontova.
- Otpadaju dijalog „O ovom primjeru”, značka „Primjer” i vlastito zaglavlje prototipa.
- Oznake mjesta žive samo dok je stranica otvorena i ne spremaju se trajno.
- Prekidač tamnog i svijetlog okvira (Grafit / Svijetli) ide u cijelu aplikaciju, a ne samo u reprodukciju (zadatak TEMA-1).

Zadaci u `red.json`:

| Zadatak | Što obuhvaća |
|---|---|
| REP-1 | Raspored, reproduktor i ista brzina |
| REP-2 | Traka sesija |
| REP-3 | Kartice u ploči |
| REP-4 | Pretraga, tipkovnica i pomoć |
| REP-5 | Prikaz i mobitel |
| REP-6 | Vidljivo brisanje i dugi rad |
| TEMA-1 | Tamni i svijetli okvir u cijeloj aplikaciji |
