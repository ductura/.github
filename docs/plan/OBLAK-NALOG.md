# Zajednički nalog za pisca u oblaku

Primijeni [G86](RAZRADA-5.0.md#g86-jedna-sesija-objavljuje-provjerene-izmjene) i [G87–G106](ekrani/README.md). Prije rada provjeri nositelja grane i registar, a prije predaje pokreni `npm run ductura:verify -- <ID>` te zabilježi provjere koje nedostaju. Obuhvati i tablet od 820 px uz 390 i 1440 px, obje teme i relevantne prijelome. Privatne snimke zadrži u zaštićenom prostoru.

Za sve uloge na postojećim i budućim ekranima primijeni [Sky Blue i Moje zadatke · v153, G81–G83](DIZAJN-PRAVILA.md#7-popisi-izbornici-i-dijalozi-u-aplikaciji). Provjeri prvi ulazak, spremljeni prikaz, napredak i kontrast na računalu, tabletu i mobitelu. Starije snimke služe za provjeru funkcija i rasporeda.

Kod svakog postojećeg i budućeg ekrana za sve uloge primijeni [G84 · četiri faze provjere](RAZRADA-5.0.md#g84-četiri-faze-provjere-ekrana). Priloži dokaze za dizajn, WEB, serversku integraciju i završni funkcionalni test. Označi otvorene provjere i zadrži ekran otvorenim dok uvjeti prihvata nisu ispunjeni.

Primijeni [G85 · jedna integracija do podudarnosti](RAZRADA-5.0.md#g85-jedna-integracija-do-podudarnosti). U istom nalogu zatvori razlike iz G84 prije spajanja i ponovno provjeri main. Ako dokaz nedostaje, ostavi PR otvoren i zabilježi što nedostaje.


Prije početka ili nastavka razvoja pročitaj [jedini kanonski plan](https://github.com/ductura/.github/blob/main/docs/plan/PLAN.md) na aktualnom mainu. Zabilježi puni SHA, stavku plana i ID zadatka te ih prenesi svakoj sesiji i u predaju. Priloge provjeri na istoj reviziji. Ako izvor nije dostupan, prijavi zapreku i ne određuj prioritete iz kopije. Za neslaganja primijeni §12 plana.

Orkestrator sesiji šalje SHA plana, stavku, ulogu, zadatke, datoteke i granu. Sve ostalo je ovdje i ne ponavlja se u nalogu. Pravila Ducture (`docs/pravila/CLAUDE.md`) imaju prednost.

Za svaki zadatak sa sučeljem bez dodatnog podsjetnika slijedi [trajnu evidenciju promjena](DIZAJN-PRAVILA.md#trajna-evidencija-promjena). U predaji poveži ažurirano pravilo i test ili navedi postojeće pravilo koje već pokriva nalaz. Posebnost ekrana označi lokalnom.

## Štednja
Prije ručnog čitanja ili čekanja pogledaj [katalog skripti](SKRIPTE-KATALOG.md) i pokreni postojeću.

1. Prvo provjeri kodom: `git grep` i `git log origin/main --oneline -- <putanja>`. Što već postoji, zapiši u PR kao `datoteka:redak` i ne gradi ponovno.
2. Čitaj samo potrebne retke (pretraga, pa raspon). Duge ispise šalji u datoteku i čitaj samo padove.
3. Bez podagenata. CI ne čekaj petljom u kojoj sudjeluje model: pokreni čekanje kao pozadinsku naredbu.
4. Zadatke iz plana editora i reprodukcije čitaj skriptom: `node scripts/plan-zadaci.mjs --paketi E2,E3 --iduci 8`, a puni tekst s `--id <ID>`. Priloge i `registar.jsonl` ne otvaraj cijele. Srodne male zadatke spoji u jedan PR od oko 400 redaka.
5. Model bira orkestrator po zadatku: Opus 5.6 za kritično (zapis, predaja, prava, prijava, migracije, ugovor, sigurnost, `.github/`) i njegov pregled, Sonnet 5.6 za ostali kod, testove i zaslone. Naiđeš li na zadatak iz druge skupine, ne radi ga, nego ga navedi u predaji.
6. Orkestratoru se javljaj samo za odluku, zapreku, hitno, TRAŽI IZMJENE i PREDAJU. Gotov PR ne javljaj: izvadi ga iz nacrta, a u opis stavi `Risk:` i putanju snimki. Vidi ga skripta `scripts/straza.mjs`, a svaka poruka budi model. Više vijesti spoji u jednu poruku na kraju poteza.
7. Kad kontekst prijeđe oko 200 tisuća tokena, dovrši otvoreno, napiši PREDAJU i stani; nastavlja svježa sesija.
8. Opis PR-a najviše 25 redaka, javka na kanal najviše 8.

## Provjere (WEB)
Povezani testovi (`pnpm exec vitest related --run`), `pnpm run tekst:lint`, `pnpm run mrtvi-kod`, `pnpm run typecheck:brzo`, a u `packages/app` `pnpm exec vitest run no-direct-api no-middle-dot`. Puni testovi idu u CI. Test se ne preskače.

## Granice
- Mijenjaš samo datoteke iz naloga. Ne diraš `packages/ui`, ugovor ni migracije ako nalog to izričito ne kaže.
- Fali li polje ili ruta, ne izmišljaj: javi BLOK s točnim poljem i nastavi sljedećim zadatkom.
- Podatak bez rute smije ostati na uređaju samo postojećim obrascem po korisniku koji se briše pri odjavi.
- Primijeni [§7 pravila dizajna](DIZAJN-PRAVILA.md#7-popisi-izbornici-i-dijalozi-u-aplikaciji) i [provjere otvorenih stanja](globalne-animacije/04_PROVJERE.md#otvorena-stanja). Usporedi i tablet. Ako zajednička komponenta treba promjenu izvan naloga, zabilježi ovisnost umjesto lokalne kopije.
- Ostatak izgleda slijedi [izgled-a/README.md](izgled-a/README.md) i slike u toj mapi; prije predaje usporedi svoju snimku s uzorkom. Bočna traka se ne mijenja.
- Uz svaku vidljivu promjenu idu snimke prije i poslije u `docs/snimke/<zadatak>/`: cijeli ekran u ljusci, 1440 i 390 px, obje teme, dvostruka oštrina, izmišljeni i popunjeni podaci. Daniel ih gleda.
- Zakazane zadatke i poruke drugim sesijama ne stvaraš.

## Predaja
- Jedan PR, commit po zadatku s retkom `Task: <ID>` (skripta po njemu zna da je gotovo; za nepotpuno piši `Task: <ID> (dio)`); u opisu i `Agent:` i `Risk:`. Nacrt izvadi kad je gotovo, zatim riješi CI do zelenog `ci-ok`. Spaja orkestrator.
- Na `danielrisavi77-create/Ductus#2083` piši samo komentare: prvi redak `<ULOGA> · <RIJEČ>`, a riječi su POČETAK, BLOK, SPREMAN i PREDAJA (PR i puna glava, gotovo, što nedostaje, idući korak). Kanal je javan: bez tajni, osobnih podataka i sigurnosnih nalaza. U Ductus ne pushaš.
