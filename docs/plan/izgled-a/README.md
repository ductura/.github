# Izgled A: grafit

Odabrao Daniel 26. 12. 2026. („idemo sa tom verzijom A”). Vrijedi za studentske i nastavničke ekrane. Slike u ovoj mapi su uzorak s izmišljenim podacima, `uzorak.css` ima mjere i boje. Uzorak određuje izgled, a ne podatke: polje kojeg nema u ugovoru se ne izmišlja.

## Što ostaje kakvo je
- **Bočna traka i zaglavlje na mobitelu** ostaju točno kakvi su sada, isti za studenta i nastavnika (`SideShell`): iste ikone, boje, stavke i odabir. Ne mijenja ih nitko.
- Editor.

## Pravila
1. **Podloga** je jedna mirna boja kao u editoru (uzorak: `#181a19`). Nema mrlja u boji (`--ambient`), prijelaza ni maslinasto-sivih ploha. Isto na svakom ekranu.
2. **Naslov** je u Newsreaderu, 36 px na računalu i 29 px na mobitelu. Iznad njega je put natrag ili datum. Na mobitelu je put natrag samo jedan: ako ga ima zaglavlje, nema ga u sadržaju.
3. **Redak:** ime (550), ispod jedan redak pojedinosti, desno jedan podatak i jedna radnja. Visina oko 56 px, između redaka crta od 1 px. Bez kartica, okvira i podloge.
4. **Radnja u retku** je tekst u boji teksta sa zlatnom strelicom, bez podcrte i okvira. I na mobitelu stoji desno u istom retku. Ostale radnje su u „⋯”.
5. **Jedan zlatni gumb** po ekranu, za glavnu radnju. Sivih uokvirenih gumba nema.
6. **Skupne radnje** pojave se tek kad je nešto odabrano, u jednoj traci pri dnu.
7. Za popise s alatnom trakom, pretraživanje i dijaloge vrijedi [§7 pravila dizajna](../DIZAJN-PRAVILA.md#7-popisi-izbornici-i-dijalozi-u-aplikaciji). Na ostalim ekranima **filtri** su redak riječi s brojem i zlatnom crtom ispod odabranog. Poredak je tekst u istoj liniji.
8. **Polje za unos** otvori se tek kad ga čovjek traži. Nema više praznih polja odjednom.
9. **Bijeli papir** znači „ovo je studentov tekst” i ne koristi se ni za što drugo.
10. **Dva stupca** na računalu: lijevo posao, desno (288 px) kratke dopune iza tanke crte. Na mobitelu sve u jednom stupcu.
11. **Greška učitavanja** je rečenica i radnja kao u točki 4, na mjestu sadržaja. Nikad usamljen gumb.
12. **Svijetla tema** ima isti raspored na papirnatoj podlozi, s istom trakom. Kontrast mora proći WCAG AA (`DIZAJN-PRAVILA.md` §0); ako boja iz uzorka ne prolazi, mijenja se boja, a ne provjera.

## Ekrani u uzorku
- `razgovor`: termin na vrhu, pitanja kao redci, otvoreno samo ono na koje se odgovara, uz odlomak rada. Desno dogovoreno i bilješke.
- `danas`: što čeka nastavnika i koliko dugo. Desno uskoro i stanje predaja po kolegiju.
- `predaje`: crta predano, kasni, nije predano; filtri; redci; traka za odabrane.
- `reprodukcija`: vidi niže.

## Reprodukcija rada
Odobrio Daniel 26. 12. 2026. („Sviđa mi se ovaj izgled. Da, može.”). Slike `reprodukcija-1440.png` i `reprodukcija-390.png`, mjere u `reprodukcija.css`. Vrijedi za cijelu stranicu `/reprodukcija`, u obje teme i za obje uloge.
- Podloga je `#191a1a`, crte među dijelovima `#555652`, među stavkama `#393a38`. Nema kartica, crne plohe ni okvira oko grafikona, sesije i papira. Bočna traka ostaje vidljiva.
- Jedan put natrag, naslov, podaci u jednom retku. Jedan zlatni gumb: „Reproduciraj cijeli rad”. „Nastavi od promjene N” je radnja sa strelicom.
- Kartice, pogled studenta i nastavnika te „Sesije / Tjedni” su redci riječi sa zlatnom crtom ispod odabranog. Na mobitelu se otvara prikaz po tjednima.
- „Usporedi dvije” i „Nađi riječ” su radnje; polje se otvara na zahtjev.
- Ispod grafikona je sesija: naslov, prethodna i sljedeća, kartice i bijeli papir sa studentovim tekstom, bez okvira oko papira.
- Dopune na dnu su redci: „Prvi tekst”, „Nastanak rada kao tekst i tablica” i „Što zapis ne vidi i ne pokazuje”. U zadnji ide i uvodni tekst te objašnjenje grafikona.
- Nijedna postojeća funkcija ne nestaje, ni ona koje na slici nema.
- Prozor reprodukcije ostaje kakav je odobren 22. 12. 2026.; mijenja se samo podloga: `#191a1a`, a ploha `#222323`.
