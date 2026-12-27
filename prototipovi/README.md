# Prototipovi Ducture

Ovdje su samo prototipovi koji vrijede (Daniel, 22. 12. 2026.: ostaje ono što je napravljeno 21. i 22. 12., staro se briše). Aplikacija mora biti **identična** njima.

Za alate uređivača uzor je `editor-krug/`. Za ostalo dok student piše uzor je ogledni rad (`packages/app/public/ogledni-rad` u repou institucijskog weba). Za ono što dolazi poslije vrijede ove mape:

| Mapa | Što pokazuje | Odluka |
|---|---|---|
| `editor-krug/` | Uređivač dok student piše: čist list i krug s alatima (`krug.html`) | Smjer prihvaćen 27. 12., točka, pismo i boje dorađeni isti dan |
| `krug-u-aplikaciji/` | Isti krug na popisima studenta, nastavnika, administratora ustanove i mrežnog inženjera (`krug-u-aplikaciji.html`) | Prihvaćeno 27. 12.; gradi se nakon uređivača |
| `editor-student-predano/` | Student nakon predaje: čeka osvrt, osvrt zaključen, zatražena dorada | Prihvaćeno 22. 12. |
| `editor-nastavnik-predano/` | Nastavnik čita predani rad (`dist/predaja/index.html`) | Prihvaćeno 22. 12., bez crteža i bez kartica |
| `reprodukcija-izgled/` | Reprodukcija pisanja (`reprodukcija.html`) | Prihvaćeno 22. 12. |
| `studio-nastavnik/` | Studio nad predanim radom | Prihvaćeno 22. 12. |
| `studio-student/` | Studio nad radom koji student piše | Ugradnja čeka Danielovu odluku |

Izgled bez kartica (inačica B) prikazan je u [`docs/plan/usporedba-kartice/`](../docs/plan/usporedba-kartice/).

`editor-nastavnik-predano` stariji je paket (13. 12. 2026.), ali ostaje: iz njega se slažu `editor-student-predano` i `studio-nastavnik`. Njegove datoteke se ne mijenjaju (`SHA256SUMS.txt`). Crteže i kartice iz njega ne prenosimo.

## Što je namjerno drukčije u aplikaciji

- Papir je list kao u Wordu, u fontu i formatu fakulteta.
- Ikone, logo „D”, motor teksta, spremanje i izvoz u Word su naši. Što prototip sprema u pregledniku, u aplikaciji sprema poslužitelj.
- Vrijede pravila o sučelju (bez obojene lijeve trake, bez „·”).
- Podatke koje prototip studentu samo skriva (privatne bilješke, nacrt osvrta) poslužitelj mu ne smije ni poslati.

## Podaci i licence

Podaci su izmišljeni. Fontovi ugrađeni u `reprodukcija-izgled` (Instrument Sans i Newsreader) također su pod OFL-om; tekst licence je u `editor-nastavnik-predano/dist/fonts/`. U paketu `editor-nastavnik-predano` fontovi su pod licencom OFL, ikone pod ISC (`dist/studio/lucide-LICENSE.txt`), a PDF čitač pod Apache-2.0 (`dist/studio/source-assets/PDFJS-LICENSE.txt`).

## Uklonjeno 22. 12. 2026.

Prototipovi od 19. 11. (`editor/`, `nastavnik/`, `student/`), njihovi popisi i planovi (`inventar/`, `plan/`) te paketi `editor-student/` i `editor-nastavnik-v21/` od 13. 12. ostaju samo u [povijesti repozitorija](https://github.com/ductura/.github/tree/12410d841eacd4edbf5165c776adb18d4d4672b3/prototipovi). Nisu uzor. Danielovi odgovori od 19. 11. premješteni su u [`docs/plan/`](../docs/plan/ODGOVORI-DANIEL-2026-11-19.md).
