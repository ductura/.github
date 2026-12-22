# Studio za nastavnika

Prototip Studija koji se otvara kao prozor nad predanim radom. Predani rad je odobreni prototip `editor-nastavnik-predano`, bez crteža i kartica. Alati su iz postojećeg Studija; podaci su ogledni.

## Gdje se ulazi

- Gumb „Studio” u gornjoj traci.
- „Studio” i „Obrana uživo” u izborniku predaje.
- Studio na označenom tekstu.

## Što je novo

- Početna za nastavnika: četiri prijedloga za ovaj rad, pogledi na rad, pretraga i svi alati, u redcima. Kad je tekst označen, prvo dolaze alati za taj dio.
- „Pogledi na rad” vode na usporedbu verzija, komentare, završni osvrt, prikaz studenta i podatke o predaji. Nema crteža.
- „Obrana uživo” ide u jednom stupcu: pitanje, odgovor, označeni dokaz, sljedeći korak. „Otvori u radu” zatvara Studio i vodi na odlomak.
- Naslov koji dobije fokus nema okvir. Gumbi i polja ga zadržavaju.
- Svijetla i tamna tema prate temu predanog rada.
- Znak je Ductura „D”.

## Što prototip ne pokriva

- Spremanje na poslužitelj. Bilješke Studija ostaju u pregledniku.
- Pravu obranu s drugim sudionikom. Odgovor studenta je ogledni.

## Izrada i provjera

```
node napravi.cjs <WEB root>
node snimi.cjs <@playwright/test> <axe.min.js> [putanja do Chromiuma]
```

`dist/` se ne sprema u repo. Nakon izrade otvori `dist/index.html`. Snimke su u `snimke/`.

Licence: fontovi OFL, ikone Lucide (ISC), PDF.js (Apache-2.0). Tekstovi licenci kopiraju se u `dist/` uz datoteke.
