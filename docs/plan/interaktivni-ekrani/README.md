# Interaktivni ekrani

Odobrio Daniel 26. 12. 2026. („Može, sva tri ekrana u plan, odlična su.”). [uzorak-1.html](uzorak-1.html) se otvara u pregledniku i radi na klik; imena i radovi u njemu su izmišljeni. Slike na 1440 i 390 px su u ovoj mapi.

## Pravila

- Izrada počinje nakon osnovnih funkcija uređivača i reprodukcije.
- Bez bodova, znački, nizova dana i usporedbe među studentima.
- Animacije su kratke i pokazuju što se promijenilo. Uz `prefers-reduced-motion` ih nema.
- Vrijedi izgled A: bez kartica i okvira oko dijelova, jedan zlatni gumb po ekranu. Boje i mjere dolaze iz `packages/ui`, ne iz uzorka.
- Sve radi mišem, dodirom i tipkovnicom. Radnja koja nešto mijenja ima „Poništi”.
- Tekst sučelja slijedi rječnik proizvoda.

## Ekrani

| Ekran | Za koga | Što radi | Stavke | Slike |
| --- | --- | --- | --- | --- |
| Proba obrane | student | Pitanja nastaju iz povijesti rada. Uz pitanje student pogleda trenutak kad je to pisao i što je promijenio, zapiše odgovor te označi je li spreman ili se vraća na pitanje. | R-14, R-15 | [1440](proba-obrane-1440.png), [390](proba-obrane-390.png) |
| Karta rada | student | Svaki je blok jedan odlomak i puni se dok student piše. Klik vodi do teksta, a poglavlje se premješta povlačenjem ili tipkama. Klizač pokazuje kako je rad rastao. | IDE-V8, ED-POB-13 | [1440](karta-rada-1440.png), [390](karta-rada-390.png) |
| Pregled radova | nastavnik | Radovi idu redom uz „Ostalo još N”. Tipke 1 do 5 ocjenjuju kriterij, strelice biraju odlomak, slova dodaju česti komentar, Enter sprema i otvara idući rad. | OC-25 | [1440](pregled-radova-1440.png), [390](pregled-radova-390.png) |

## Uvjeti po ekranu

- **Proba obrane:** odgovori i oznake ostaju samo studentu i ne ulaze u predaju. Predani rad se ne mijenja.
- **Karta rada:** premještanje poglavlja mijenja dokument, pa ide kroz isti zapis kao svaka druga izmjena i vidi se u reprodukciji. Traži neovisni pregled.
- **Pregled radova:** ocjena se sprema kao nacrt; student je vidi tek nakon objave. Nijedna ocjena nije unaprijed upisana.
