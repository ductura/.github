# Interaktivni ekrani

Odobrio Daniel 26. 12. 2026. („Može, sva tri ekrana u plan, odlična su.” i „Sva četiri u plan”). Prva tri ekrana su u datoteci [uzorak-1.html](uzorak-1.html), ostala četiri u [uzorak-2.html](uzorak-2.html). Obje se otvaraju u pregledniku i rade na klik; imena i radovi u njima su izmišljeni. Slike na 1440 i 390 px su u ovoj mapi.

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
| Dorada po komentarima | student | Mentorovi komentari dolaze jedan po jedan uz označenu rečenicu. Student je popravi i vidi prije i poslije, ili odabere „Ostavi kako jest i objasni”. Na kraju pregleda sve i šalje mentoru. | OC-40, OC-125, R-10, ED-POB-169 | [1440](dorada-po-komentarima-1440.png), [390](dorada-po-komentarima-390.png) |
| Vježba na primjeru | student | U oglednom odlomku student nađe tri rečenice koje treba popraviti i odabere popravak uz objašnjenje. Na kraju dobije savjete za vlastiti rad. | OC-38, EF-36 | [1440](vjezba-na-primjeru-1440.png), [390](vjezba-na-primjeru-390.png) |
| Gdje grupa zapinje | nastavnik | Svi su radovi grupe na jednom ekranu kao mali listovi. Odabrana česta pogreška pokaže u kojim je radovima i gdje. Jedan komentar ide svima kod kojih se pojavila. | OC-42, OC-81 | [1440](gdje-grupa-zapinje-1440.png), [390](gdje-grupa-zapinje-390.png) |
| Zadatak očima studenta | nastavnik | Nastavnik slaže duljinu, izvore, rok, dijelove i težinu kriterija, a uz to odmah vidi što će vidjeti student i mogući raspored po tjednima. | [NTE-ZDK-1](../EKRANI-ZADACI.md) | [1440](zadatak-ocima-studenta-1440.png), [390](zadatak-ocima-studenta-390.png) |

## Uvjeti po ekranu

- **Proba obrane:** odgovori i oznake ostaju samo studentu i ne ulaze u predaju. Predani rad se ne mijenja.
- **Karta rada:** premještanje poglavlja mijenja dokument, pa ide kroz isti zapis kao svaka druga izmjena i vidi se u reprodukciji. Traži neovisni pregled.
- **Pregled radova:** ocjena se sprema kao nacrt; student je vidi tek nakon objave. Nijedna ocjena nije unaprijed upisana.
- **Dorada po komentarima:** popravak mijenja dokument, pa ide kroz isti zapis kao svaka druga izmjena i vidi se u reprodukciji. Komentar je riješen tek uz izmjenu ili obrazloženje, a vrijeme do dorade se ne mjeri. Traži neovisni pregled.
- **Vježba na primjeru:** odlomak je ogledni, nikad tuđi studentski rad. Rezultat vidi samo student i ne ulazi u predaju ni ocjenu. Popravci i objašnjenja su unaprijed napisani; protuprimjer iz EF-36 dolazi samo kad zadatak dopušta AI.
- **Gdje grupa zapinje:** radovi se ne rangiraju. Svaki student uz komentar vidi samo svoju rečenicu, bez tuđih imena i rečenica.
- **Zadatak očima studenta:** prikaz za studenta koristi iste dijelove sučelja kao stvarni studentski ekran. Raspored po tjednima je prijedlog, a obvezuje samo rok. Ništa se ne objavljuje dok nastavnik ne potvrdi.
