# Studio za studenta

Prototip Studija koji se otvara kao prozor nad radom. Rad, alati i podaci su iz oglednog rada i postojećeg Studija; podaci su ogledni.

## Gdje se ulazi

- Gumb „Studio” u gornjoj traci. Na mobitelu je to ikona.
- „Otvori u Studiju” na označenom tekstu. Na mobitelu je u donjoj traci.

## Što je novo

- Početna za studenta: ako je tekst označen, prvo dolaze alati za taj dio. Bez oznake dolaze prijedlozi prema stvarnom stanju rada. Ispod su pretraga i svi alati, u redcima.
- Alat ne mijenja rad sam. Izmjena, novi odlomak, uklanjanje i novi redoslijed poglavlja dolaze u rad kao prijedlog koji student prihvaća ili odbija.
- Prihvaćeni prijedlog upisuje se kao „Iz Studija” i može se poništiti.
- Esc iz alata vodi na početnu, a s početne natrag na rad. Rad ostaje na istom mjestu, s istom oznakom.
- Alati za nastavnika i prebacivanje uloge ne prikazuju se.

## Što prototip ne pokriva

- Spremanje na poslužitelj. Bilješke Studija ostaju u pregledniku.
- Prijedlog koji mijenja navod ili fusnotu ne primjenjuje se sam; student ga prenosi ručno.
- Nastavak rada iz prenesenog paketa.
- Uvoz i izvoz Worda u oglednom radu.

## Izrada i provjera

```
node napravi.cjs <WEB root>
node snimi.cjs <@playwright/test> <axe.min.js> [putanja do Chromiuma]
```

`dist/` se ne sprema u repo. Nakon izrade otvori `dist/index.html`. Snimke su u `snimke/`.

Licence: fontovi OFL, ikone Lucide (ISC), PDF.js (Apache-2.0). Tekstovi licenci kopiraju se u `dist/` uz datoteke.
