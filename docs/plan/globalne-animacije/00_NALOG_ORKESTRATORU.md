# Ductura · Nalog orkestratoru za animacije u cijeloj aplikaciji

**Polazište je Danielov odabrani prototip „Moji zadaci”.** Primijeni isti način reagiranja na dodir, promjenu odabira i povratak kroz cijelu institucijsku web-aplikaciju. Kad korisnik pusti miš i pričeka trenutak, neka prepozna današnji ekran do posljednje kontrole.

**Prvi dokaz koji želim vidjeti** je jedna neprekinuta snimka sa stvarne studentske rute na sintetičkim podacima. Promijeni filtar, odmah promijeni poredak, na pola otvaranja zatvori upute, prikvači zadatak, nastavi pisati i vrati se na isti redak. Pokaži i izvedbu sa smanjenim kretanjem. Usporedi s [izvornim prototipom](referenca/Ductura_Moji_zadaci_Animacije.html) i s današnjom aplikacijom na istom prikazu.

## Što prenosimo

1. **Odmah osjetim klik.** Kontrola odgovara u prvom mogućem kadru. Obrada i put do odredišta počinju odmah. Ostanem li bez mreže, mogu razumjeti što se dogodilo.
2. **Vidim kamo je otišla stvar koju sam odabrao.** Oznaka filtra klizi, isti se redak preseli u novu grupu, detalj raste uz izvor, a prikvačena ikona stiže do trake.
3. **Mogu promijeniti mišljenje usred pokreta.** Zatvaranje kreće iz položaja u kojem se ploča upravo nalazi. Ponavljanje ne stvara red čekanja.
4. **Vraćam se gdje sam stao.** Nakon pregleda rada zadržavam kontekst popisa. Tijekom pisanja miruju papir, tekst i kursor. Pozadinsko osvježavanje ne odvlači pogled.
5. **Prepoznajem isti ishod u svim ulogama.** Uspjeh, čekanje, prekinuta veza, odbijanje i pogreška razlikuju se i bez kretanja. Pri predaji, ocjeni, evidenciji, brisanju i izmjeni prava samo potvrđeni odgovor poslužitelja daje prikaz uspjeha.

Zadrži trenutačan izgled bočne trake, njezine ikone, redoslijed i način rada. Očuvaj postojeće teme, podlogu za pisanje, tipografiju, boje, gustoću, sadržaj, ikonografiju i responzivni raspored. Bez novih slika, crteža, ukrasnih scena, pozadinskih petlji, odskakanja, animiranog brojanja i uvodnih čekanja. Ne dodaj kontrole radi demonstracije.

## Prije prvog upisa

Projekt je **Ductus / Ductura**, Linear `daniel77`, projekt `Ductus`. Pročitaj [protokol koordinacije](https://linear.app/daniel77/document/protokol-koordinacije-agenata-ductus-i-lekta-40749fe0b6d2), aktualne `AGENTS.md`, `CLAUDE.md` u odgovarajućim repozitorijima, `STATE.md`, `docs/ENGINEERING_SYSTEM.md`, `docs/MULTI-ACCOUNT.md` i ostale obvezne izvore. Uskladi s aktualnim odlukama, pravilima dizajna i karticom uloge. [Polazišni izvori i točke zahvata](05_IZVORI_I_KOD.md) bilježe stanje pri pripremi paketa.

- Pravila projekta polaze od `danielrisavi77-create/Ductus@main`. Pregledani web-kod je u `ductura/Institution_front_web_chrome@main`. Prije zahvata potvrdi odredište, dopuštene putanje i aktualni vrh grane. Obuhvaćeni su zajednički UI, prikazi ustanove, student, nastavnik, administracija, operater, zajedničke i javne stranice te sučelje editora. Zasebni klijenti, poslužitelj, Lekta i tuđi rad ostaju izvan opsega.
- Pronađi aktualni odgovarajući zadatak, pročitaj opis i najnovije komentare. Provjeri nositelja, ovlast, aktualne rezervacije i otvorene izmjene. Broj jedinstvenog zadatka za ovu globalnu promjenu nije potvrđen. Ne prisvajaj srodne zadatke. Ako identitet ili pravo na upis nedostaje, prijavi to kroz postojeću koordinaciju i dovrši dopuštenu provjeru bez upisa.
- Prije odobrene izmjene evidentiraj `PREUZETO` sa stvarnom stabilnom oznakom sesije, vremenom UTC, opsegom, granom, izoliranim worktreejem i početnim SHA. Jedan pisac po zadatku. Ne stvaraj paralelne registre, koordinatora ni zadatke.
- Ovaj paket opisuje željeni rezultat. Ne dodjeljuje prava za spajanje, objavu, migracije, mijenjanje postavki, otvaranje drugih sesija, plaćene usluge ili dodatne ovisnosti. Nema potrebe za novom bibliotekom animacija.

## Redoslijed provedbe

| Korak | Zahvat | Kako znam da je korak uspio |
|---|---|---|
| 1 · Zatečeno stanje | Na stvarnom SHA usporedi rute, postojeće prijelaze i dvije postavke smanjenog kretanja. Snimi početno stanje. | Poznato je što se ponovno koristi, što se preklapa i gdje postoje zapreke. |
| 2 · Zajedničke kontrole | Uskladi postojeće gumbe, odabir, pretragu, otvaranje i način prekida. Koristi postojeći sustav prikaza. | Ista kontrola odgovara jednako u dvije različite uloge, uključujući tipkovnicu i dodir. |
| 3 · Moji zadaci | Dovrši preslagivanje preko grupa, dohvat uputa, pribadaču, prijelaz i povratak. | Postoje dokazi za M01–M08 i usporedba s prototipom, uključujući brzo predomišljanje. |
| 4 · Zajednički obrasci | Primijeni provjerene obrasce na ostale popise, obrasce, dijaloge, obavijesti i navigaciju. Provjeri prikaze bez bočne trake. | Prikaži put nastavnika do rada i natrag, operaterov redak uživo te odbijenu administratorsku promjenu. |
| 5 · Pisanje i predaja | Zasebno provjeri komentare, stanje spremanja, pregled razlika i stvarni slijed predaje. | Tipkanje, evidencija, fokus i odluke ostali su točni. Snimljen je i neuspjeli pokušaj. |
| 6 · Cijeli obuhvat | Usporedi važeći registar s kartom, uključi popratna stanja i prikaze bez pokreta. | Postoji trag za svaki primjenjiv obrazac, a sva neprovjerena mjesta izričito su navedena. |

Ovo je redoslijed rada kroz postojeći proces. Svaki provedivi korak razdijeli prema vlasništvu u male, odvojivo povratne promjene. Jedan korak po PR-u, cilj oko 400 redaka ili obrazloži veći zahvat. Pri regresiji ukloni zahvaćeni vizualni prijelaz uz očuvanje pune funkcije kontrole. Nikad ne vraćaj korisnikovu potvrđenu poslovnu radnju radi poništavanja vizualnog efekta.

## Vizualni ugovor za prvi zadatak

| Polje | Sadržaj za prijenos u postojeći predložak 6.2 |
|---|---|
| Cilj i vlasnikov odabir | Daniel je odabrao ponašanje priloženog prototipa Moji zadaci i tražio globalnu primjenu. Dodatni prijelazi na drugim prikazima su prijedlozi unutar postojećih funkcija. |
| Referenca i verzija | `referenca/Ductura_Moji_zadaci_Animacije.html` · SHA-256 `9973df433eb7c14331d4d473678b80f9264ae2e6a55975a9319633d549de4e2d`. Za izgled u mirovanju vrijedi stvarna ruta na početnom SHA. |
| Ruta i stanje | `/student/moji-zadaci` · prijavljen demo student, 19 sintetičkih zadataka, otvorene i zatvorene upute, promjena poretka, pretraga, prijelaz u rad i povratak. Početni skup je opisan u M01. |
| Prikazi | Referentni stolni prikaz 1363 × 936 CSS px pri DPR 1. Dodatne provjere 1440 × 900 pri DPR 1 i 400 × 844 pri DPR 2, HR/EN, obje teme. Mobilni prikaz izvedi iz stvarnih responzivnih pravila. Nema zasebno odobrenog mobilnog redizajna. |
| Zajednički temelji | `@ductura/ui`, postojeće varijable, tipografija, ikone i postavke prikaza. Nositelja i stvarni PR utvrdi u aktivnom zadatku. |
| Granice i razlike | Sačuvaj poslovne uvjete i izgled. Dulje pokrete prototipa skrati prema pravilima Ducture. Osjetljivi sadržaj i smanjeno kretanje prelaze izravno u završno stanje. Ostala materijalna odstupanja obrazloži vlasniku. |
| Put do dokaza | Pokreni stvarnu rutu na sintetičkim podacima, snimi Playwrightom oba načina, usporedi stanje prije i poslije i priloži nalaze u postojeći izvještaj. |

## Kako koristiti priloge

- [01 · Pokret i interakcije](01_POKRET_I_INTERAKCIJE.md) određuje trenutak, smjer, završetak i prekid svake važne radnje.
- [02 · Karta ruta](02_KARTA_RUTA.csv) sadrži 111 predložaka iz izvornog koda, prijedlog po ruti, ograničenje i provjere. Kod promijenjenog registra dopuni razliku u postojećem zadatku.
- [03 · Parametri za provjeru](03_POKRET.json) daju brojčane ciljeve. Usporedi ih s postojećim komponentama. Ne uvozi datoteku u aplikaciju kao drugi sustav stilova.
- [04 · Provjere i predaja](04_PROVJERE.md) opisuje prihvat, neuspješne odgovore, performanse i dokaze.
- [05 · Izvori i kod](05_IZVORI_I_KOD.md) povezuje ponašanja s konkretnim mjestima u kodu i odlukama.

**Na kraju** upiši `PREDAJA` u postojeće mjesto koordinacije. Navedi opseg, puni base i HEAD, granu, dokaze, zapreke, neizvedene provjere, preostale izmjene i jedan sljedeći korak. Poveži postojeći `IZVJEŠTAJ`, metapodatke `Agent`, `Risk` i `Task` te neovisni pregled i QA prema aktualnim pravilima. Vlastita provjera ne daje neovisni verdict. Zasebno evidentiraj stanje zadatka, CI, spajanje i objavu.
