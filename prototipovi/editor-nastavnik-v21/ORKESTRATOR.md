# Claude Code · procjena nastavničkog pregleda

Vlasnik traži procjenu osam ideja iz odvojenog prototipa. Ovaj paket sam po sebi ne odobrava implementaciju u Ducturi, novu ovlast, objavu, migraciju ili upis stvarnih podataka.

Prvo pročitaj važeće projektne upute i protokol koordinacije. U Linearu provjeri [DAN-1622](https://linear.app/daniel77/issue/DAN-1622) i postojeće stavke za rubne oznake, mobilne komentare i kretanje kroz njih. Osnovu razvoja utvrdi iz aktualnih izvora. Za svaki nalaz navedi repozitorij, SHA i putanju.

## Što ocijeniti

| Dio | Primjer u paketu | Pitanje za razvojni tim |
| --- | --- | --- |
| Povezane primjedbe | `review.js`, `ui.js` | Kako očuvati jedan razgovor s više sidara i jasno označiti izgubljeno ili promijenjeno sidro? |
| Od zadnjeg pregleda | `review.js` | Kako voditi polazište po korisniku i radu, bez automatskog zatvaranja otvorenih predmeta? |
| Karta | `review.js`, `workshop.css` | Usporedi s postojećim oznakama i provjeri tipkovnicu, dodir, promjenu veličine i dugačak rad. |
| Nastanak rečenice | `workshop.js` | Gdje postoje stvarni događaji i pouzdane veze između verzija? Kad nedostaju, pokaži samo dostupnu usporedbu. Nemoj simulirati stvarne dokaze. |
| Dorada | `workshop.js` | Kako sačuvati predanu verziju, povezati obrazloženje i odluku s točnim izmjenama te izbjeći odluku na zastarjeloj predaji? |
| Držanje za usporedbu | `workshop.js` | Provjeri otpuštanje tipke, gubitak fokusa, otkazivanje dodira i isti položaj dokumenta. |
| Osobna zbirka | `review.js` | Provjeri postojeću banku komentara. Prilagodi najčešće predloške nastavniku i kolegiju, uz potvrdu prije slanja. |
| Zapisnici | `workshop.js` | Odredi što obje strane smiju vidjeti. Potvrđena verzija mora ostati neizmijenjena i bez privatnih bilježaka. |

Sve navedene datoteke nalaze se u `dist/`. Tokovi i prikazi prvog izdanja nastavljaju se u `main.js` i `ui.js`. Podaci u `content.js` su izmišljeni. Ne preslikavaj klijentsku simulaciju prava ili pohranu u pregledniku na stvarne radove.

## Ponovljiva provjera prikaza V2.1

Otvori `Provjera_prikaza.html` u korijenu paketa. Za procjenu naspram postojećeg editora koristi ove situacije.

1. Na širini 390 px otvori trotočje prvog odlomka i tri puta dodaj zaseban komentar na cijeli odlomak. Uz izvornu primjedbu vidi se ukupno četiri broja. Svaki broj i izbornik moraju se moći odabrati zasebno. Provjeri ponašanje nakon promjene veličine slova.
2. U prikazu „Mali mobitel” otvori komentare i zakreni prikaz. Prijeđi na 1050 pa 1051 px. Na široj strani isti razgovor ostaje dostupan u desnoj ploči. Provjeri povrat fokusa i može li se nastaviti čitati rad.
3. Na širini 320 px otvori „Karta rada” i odaberi novi odgovor u teorijskom okviru. Pokraj teksta je mali plavi romb. Oznaka ima svoj stil, a gumb na popisu ima i tekstualnu oznaku.
4. Odvojeno provjeri na uređajima sa zaslonskom tipkovnicom, povećanim tekstom i čitačem zaslona. Zabilježi gdje preglednik ili postavke uređaja promijene ishod.

`node checks.cjs` provjerava i raspored oznaka na sintetičkim primjerima. Za rad u stvarnom proizvodu potrebno je ponovno provjeriti klijentske i poslužiteljske ugovore, prava pristupa i vidljivost privatnih bilježaka.

## Traženi rezultat procjene

Za svaki dio navedi što postoji, što je novo, najmanji koristan zahvat, rizike, ovisnosti i kriterij prihvata s provjerljivim testom. Predloži redoslijed uz obrazloženje. Odvoji nalaze iz koda, provjerene tokove i otvorene odluke vlasnika. Zadrži grafitno sučelje, svijetli list i kontekstualne alate bez novih stalnih ploča.
