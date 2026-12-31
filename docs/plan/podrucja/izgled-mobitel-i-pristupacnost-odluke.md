# Izgled, mobitel i pristupačnost: odluke, pravila i preostale stavke

Doslovno preneseni retci s odlukama, pravilima i otvorenim pitanjima te retci s ID-evima kojih nije bilo u planu. Područje: [izgled-mobitel-i-pristupacnost.md](izgled-mobitel-i-pristupacnost.md). Ostali tekst dokumenta nije ovdje; ostaje u izvoru. Stanje u kodu nije provjereno.

## [IKONE.md](../IKONE.md)

| Dio aplikacije | Skupina (ključ) | Str. | Izbor |
| --- | --- | --- | --- |
| Moji zadaci: kartica zadatka | bez ikone | – | Kalendarski list roka umjesto ikone (Daniel 6. 12.) |
| Dodatne kontrole (rok, vrsta rada, traži) | `due`, `workType`, `search` i ostale | 53–60 | Izvornik |

## [IZGLED-FIGMA-INVENTAR.md](../IZGLED-FIGMA-INVENTAR.md)

- /zadaci (home/HomePage): uvod; kartica „Nastavak rada”; „Moji zadaci” s poretkom Po roku (Uskoro/Kasnije/Predano) i Po kolegiju; redak: radnja, oznake roka, produljeni rok, „Prvo pročitajte obavijest”, oznaka probnog zadatka; „Dodaj rokove u kalendar” (.ics); obrazac koda „Imate kod novog kolegija?”; prazno stanje s 3 koraka; greška, odjava, zabrana.
- /zadaci/kolegiji: kartica kolegija (godina, seminarska grupa, zadaci s vrstom i mentorom, poveznica na radnju), produljeni rok s poviješću; prazno, greška.
- /zadaci/radovi: filtar (pretraga, godina, stanje), popis radova sa stanjem, ploča „Moj rad u brojkama” (verzije, dani, dani do roka, poglavlja i koraci).
- /zadatak/[id]: „Ukratko” (rok, opseg, dopušteno, Asistent, Moj tim, Recenzija), „Prije prve rečenice”, tablica promjena verzija, pravilo FPZG čl. 8, što se bilježi/ne bilježi/vidi nastavnik, potvrda i „Potvrdi i otvori editor”; poslije potvrde sažeto; još nije otvoren; nova verzija.
- /rad/[id] (uređivač): gornja traka (natrag, naslov, kolegij/vrsta/rok, bijeli/tamni list, Predaja rada sa značkom); Pisanje / Kako vidi nastavnik; Prečaci; Povijest; izbornik Raspored; alatna traka (stil, oblikovanje, Umetni, Pretvori, posebni znak, Prikaz, Izvezi, Više, veličina, mobilni brzi alati); lijeva ploča Struktura (stanja poglavlja, radnje, Zahtjevi, Prikazi i fusnote, Odloženo, Napredak, Rokovi, Nit rada, Povijest dokumenta); desna ploča (Izvori, Komentari, Pregled: Nacrt s čitanjem naglas, Pojmovnik, Provjere, Oblik rečenica; Mentor; Asistent; Način fokusa); traka stanja (spremanje, opseg, stranice); sukob, bez mreže, čarobnjak „Započnite rad”, predano samo za čitanje, slajdovi i tablica.
- /predaja/pregled, /predaja/slanje: prije predaje, rok i kašnjenje, slanje.
- /nastavnik: Moji kolegiji; „Novi kolegij i zadatak”; prekinuta objava; kartica: uloga, upisano, sljedeći rok, zadaci, dorada; kod za upis (kopiraj, novi s rokom valjanosti, opozovi); poveznice Popis studenata, Dodaj zadatak, Zbirni pregled, Brz put, Produljenje, Izvoz za Merlin; izbornik zadatka (Predaje, Uredi, Kopiraj, Produljenje, Izvoz); ritam tipkanja; Nastavni tim i grupe; Upitnici (izrada, objava, zatvaranje, ručni unos, izvoz). /nastavnik/kolegiji preusmjerava.
- /zadatak/novi: obrazac (osnovno, rok i opseg, Asistent i alati, pravila predaje, što se bilježi), pregled i objava.
- /zadatak/[id]/produljenje: novo produljenje (jedan/svi, rok, razlog), popis, iznimke.
- /rad/[id]/predaja: vrijeme, rok, verzija, otisak, provjera, PDF.

## [globalne-animacije/00_NALOG_ORKESTRATORU.md](../globalne-animacije/00_NALOG_ORKESTRATORU.md)

- Ovo je redoslijed rada kroz postojeći proces. Svaki provedivi korak razdijeli prema vlasništvu u male, odvojivo povratne promjene. Jedan korak po PR-u, cilj oko 400 redaka ili obrazloži veći zahvat. Pri regresiji ukloni zahvaćeni vizualni prijelaz uz očuvanje pune funkcije kontrole. Nikad ne vraćaj korisnikovu potvrđenu poslovnu radnju radi poništavanja vizualnog efekta.

## [globalne-animacije/01_POKRET_I_INTERAKCIJE.md](../globalne-animacije/01_POKRET_I_INTERAKCIJE.md)

- **Prvi kadar** · Podloga kreće prema novom izboru. Naslovi grupa dobivaju konačna mjesta. Svaki već prikazan zadatak polazi sa svojeg prethodnog položaja. Student može pogledom pratiti isti rok do novog mjesta.
- **120 ms** · Student se predomisli i vrati na poredak po roku. Gumb i popis okreću se iz trenutačno vidljivih položaja. Nema povratka kroz početni kadar ili čekanja da prva animacija završi.

| Radnja | Priloženi HTML, ms | Cilj u aplikaciji, ms | Ono što se mora zadržati |
|---|---:|---:|---|
| Rok ↔ kolegij | 406 | 280 | Sačuvaj identitet zadatka i preko granice dviju grupa. |

- Za prijelaz između dvaju dokumenata bez sigurne zajedničke površine dopusti izravan prelazak ili lokalno pretapanje dostupnog naslova u 120 ms. Bez globalne snimke zaslona. Prijava, promjena ustanove, promjena uloge, odjava i gubitak ovlasti trenutno uklanjaju prethodni sadržaj. Pogreška ili nedostupnost mogućnosti preglednika uvijek ostavlja običnu navigaciju ispravnom.
- Kad administrativna odluka stigne, osvježi samo polje zahvaćene osobe. Odbijanje ostavlja stare ovlasti i objašnjenje. Kod nadzora sustava ažuriraj točnu vrijednost odmah. Prijelaz oznake od 120 ms koristi samo pri promjeni stanja. Isti uzorak ponovljen svake sekunde prolazi mirno. Novi zapisi ne smiju gurnuti korisnika s retka koji čita. Kad je nužan pomak zbog postojećeg sortiranja, sačuvaj vidljivi redak kao sidro. Kritična upozorenja i gubitak ovlasti su trenutačni. Prikrivene vrijednosti ostaju skrivene u svakom kadru.
- Kod postojeće povratne radnje, primjerice označavanja pročitane obavijesti, promijeni samo oznaku, broj i nužni položaj retka. Ako postoji „Poništi”, koristi stvarnu radnju i vrati stavku na važeće mjesto prema aktualnom poretku. Kod pogreške vrati zadnje valjano stanje uz objašnjenje. Stari odgovor nikad ne smije pregaziti noviju namjeru. Trajanje dostupnosti „Poništi” ostaje neovisno o animaciji. Ne uvodi poništavanje predaje, ocjene, brisanja ili ovlasti.
- **Smanjeno kretanje** vrijedi čim ga traži operacijski sustav ili postavka Ducture. Odabrano trajanje je 0 ms, uključujući odgode, JavaScript, programsko pomicanje i eventualne prijelaze preglednika. Promjena postavke usred pokreta odmah uklanja prijelazne stilove. Zadrži istu logiku, redoslijed, čitljiv tekst, vidljiv fokus i jednu odgovarajuću najavu. Nijedna radnja ne smije ovisiti o tome je li stigao `transitionend`.

## [interaktivni-ekrani/README.md](../interaktivni-ekrani/README.md)

- Odobrio Daniel 26. 12. 2026. („Može, sva tri ekrana u plan, odlična su.” i „Sva četiri u plan”). Prva tri ekrana su u datoteci [uzorak-1.html](../interaktivni-ekrani/uzorak-1.html), ostala četiri u [uzorak-2.html](../interaktivni-ekrani/uzorak-2.html). Obje se otvaraju u pregledniku i rade na klik; imena i radovi u njima su izmišljeni. Slike na 1440 i 390 px su u ovoj mapi.
- **Zadatak očima studenta:** prikaz za studenta koristi iste dijelove sučelja kao stvarni studentski ekran. Raspored po tjednima je prijedlog, a obvezuje samo rok. Ništa se ne objavljuje dok nastavnik ne potvrdi.

## [izgled-a/README.md](../izgled-a/README.md)

- Odabrao Daniel 26. 12. 2026. („idemo sa tom verzijom A”). Vrijedi za studentske i nastavničke ekrane. Slike u ovoj mapi su uzorak s izmišljenim podacima, `uzorak.css` ima mjere i boje. Uzorak određuje izgled, a ne podatke: polje kojeg nema u ugovoru se ne izmišlja.
- **Greška učitavanja** je rečenica i radnja kao u točki 4, na mjestu sadržaja. Nikad usamljen gumb.
- **Svijetla tema** ima isti raspored na papirnatoj podlozi, s istom trakom. Kontrast mora proći WCAG AA (`DIZAJN-PRAVILA.md` §0); ako boja iz uzorka ne prolazi, mijenja se boja, a ne provjera.
- Odobrio Daniel 26. 12. 2026. („Sviđa mi se ovaj izgled. Da, može.”). Slike `reprodukcija-1440.png` i `reprodukcija-390.png`, mjere u `reprodukcija.css`. Vrijedi za cijelu stranicu `/reprodukcija`, u obje teme i za obje uloge.
- Prozor reprodukcije ostaje kakav je odobren 22. 12. 2026.; mijenja se samo podloga: `#191a1a`, a ploha `#222323`.

## [izgled-a/izvoz-nenavedeni-izvori/README.md](../izgled-a/izvoz-nenavedeni-izvori/README.md)

- Daniel je 27. 12. 2026. potvrdio ovaj izgled. Podaci su izmišljeni.

## [izgled-a/kako-je-rad-nastao/README.md](../izgled-a/kako-je-rad-nastao/README.md)

- Daniel je 27. 12. 2026. potvrdio ovaj izgled. Zaslon je srodan reprodukciji, pa izgleda kao ona, bez kartica.

Daljnje preneseni redci: [izgled-mobitel-i-pristupacnost-odluke-2.md](izgled-mobitel-i-pristupacnost-odluke-2.md).
