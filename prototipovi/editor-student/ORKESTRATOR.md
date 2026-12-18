# Nalog za Claude Code · procjena integracije studentskog editora

Kontekst je [DAN-1622](https://linear.app/daniel77/issue/DAN-1622). Ovaj paket služi procjeni i odabiru mogućnosti za postojeću aplikaciju. Odluke o implementaciji, ovlastima, objavi, migraciji ili spajanju vode se odvojeno prema aktualnim projektnim pravilima.

## Prva predaja

Pročitaj aktualne upute Ducture i kanonski protokol, postojeći zadatak i posljednje preuzimanje. Usporedi današnji SHA s onim u `ANALIZA.md`. Otvori `dist/index.html` i ponovi scenarije iz README-a. Prođi `MAPA_FUNKCIJA.csv` i dopuni procjenu dinamičkim stavkama, uvjetima dostupnosti i svim pripadajućim panelima iz aktualnog koda. Za svako odstupanje navedi datoteku, današnje ponašanje, novo mjesto, rizik, reverzibilan korak i dokaz prihvata. Zadrži svaku dostupnu postojeću opciju, uključujući one koje su u prototipu pojednostavnjene.

Dostavi Danielu prioritetan plan ugradnje i najmanji izolirani probni zahvat za odobrenje. Ne mijenjaj udaljene repozitorije ili prava na temelju samog ZIP-a.

## Preporučeni redoslijed nakon zasebnog odobrenja

1. **Okvir i tipkovnica.** Prenesi vizualne tokene, razmake i sklopive panele oko postojećeg uređivača. Ne zamjenjuj TipTap, model dokumenta, povijest, spremanje, mrežni oporavak ili praćenje podrijetla implementacijom `contenteditable` iz primjera. Raspored iz `workspace.js` i CSS-a primijeni na postojeće komponente. Zadrži korisničke preference, prečace, skrivene stavke i zasebne mobilne postavke.
2. **Profil i rad.** Poveži stanje zadatka, ustanove, vrste rada i verzije Lektina profila s jednom izvedenom konfiguracijom. Prikaži izvor svake stavke i razlikuj obveznu, preporučenu, nepoznatu i ručno izmijenjenu vrijednost. Pri nedostupnosti profila ponudi opći raspored. Zadrži ovlasti i zaključane dijelove zadatka.
3. **Prijedlog strukture.** Preuzmi princip iz `faculties.js` i `model.js`. Omogući pregled, odabir, poništavanje cijelog umetanja i očuvanje postojećeg teksta, podnaslova i sidara. Za standardne dijelove koristi stvarne čvorove dokumenta i postojeće alate. Svaku automatsku strukturnu izmjenu označi prema postojećim pravilima podrijetla. Lekta ne piše ni prepravlja akademski sadržaj.
4. **Mentorska petlja.** Preslikaj `review.js` na postojeći sustav komentara. Sačuvaj identitet dokumenta, verziju, sidro, stanje i ovlasti. Prijedlog se primjenjuje tek na valjanom i jednoznačnom mjestu uz odluku studenta. Za izgubljeno sidro zadrži razgovor i izričitu provjeru. Plan rada i sažetak dorade moraju imati stvaran opseg vidljivosti. Ne uvodi birač uloga iz demonstracije u produkciju.
5. **Provjera i predaja.** Primijeni zaslonsku provjeru na postojeće izvještaje te odvoji pravila izvoza od pisma na zaslonu. Predaja mora koristiti stvarni potvrđeni poslužiteljski zapis i važeće pravilo zaključavanja. Sačuvaj verzije, dokaze i izvorni DOCX izvoz, uključujući tipove blokova, polja i domenska pravila koje ova demonstracija samo ilustrira.

## Kriteriji prihvata

- Na malom telefonu s tipkovnicom odabir, znakovi čćžšđ, zaljepljivanje po dopuštenjima zadatka, sastavljanje teksta, poništavanje, obnova i umetanje navoda rade bez gubitka prve ili zadnje izmjene. Testirati Safari na iOS-u te Chrome i tipkovnicu na Androidu.
- Pri promjeni širine između telefona, tableta i računala ostaju aktivno mjesto i postavke korisnika. Zatvaranje izbornika vraća fokus. Čitač zaslona mora moći otvoriti komentar bez oslanjanja na boju.
- Korisnik koji nema pravo uređivanja može čitati prema postojećim ovlastima. Provjeriti uredive i zaključane radove, stariji i novi format, rad bez dostupnog profila, nedostupnost mreže i sukob dviju kartica.
- Ista uputa raspisana na dva različita zadatka ne prelazi na drugi kolegij niti mijenja zaključanu verziju. Provjeriti potvrđen, djelomičan, istraživački i nepoznat profil.
- Dodavanje strukture dvaput ne udvostručuje sadržaj. Ručno napisani odlomci, tablice, slike, formule, citati, bilješke i neriješeni komentari ostaju sačuvani. Probati premještanje i brisanje odlomka na koji je vezan komentar.
- Za svaku izvezenu kopiju ispitati stvarno otvaranje u Wordu, hrvatske znakove, fusnote, sadržaj, brojeve stranica, oblikovanje i izostanak privatnih bilježaka. Ogledni XML test nije dovoljan za produkciju.

## Granice koda

`engine.js` rabi DOM raspon i lokalni identifikator odlomka. `review.js` uspoređuje tekst prema istim oznakama i ističe razliku između zajedničkog početka i kraja. `office.js` sastavlja pregledni Word dokument u pregledniku. `model.js` sprema cijelo stanje u lokalnu pohranu. To su sredstva za demonstraciju sučelja. Za aplikaciju ostaju mjerodavni postojeći ugovori, dozvole, provjere veličine datoteka, pouzdana pohrana i ograničenja resursa.

Predaj stvarne rezultate uz točan SHA, dopuštene putanje i otvorene rizike. Lokalnu samoprovjeru odvoji od neovisnog pregleda, QA, CI-ja i odluke o isporuci.
