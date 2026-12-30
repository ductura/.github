# Codex i Claude Code · od faze 0 do završetka odobrenog razvoja

Prije početka ili nastavka razvoja pročitaj [jedini kanonski plan](https://github.com/ductura/.github/blob/main/docs/plan/PLAN.md) na aktualnom mainu. Zabilježi puni SHA, stavku plana i ID zadatka te ih prenesi svakoj sesiji i u predaju. Priloge provjeri na istoj reviziji. Ako izvor nije dostupan, prijavi zapreku i ne određuj prioritete iz kopije. Za neslaganja primijeni §12 plana.

MODE=DUAL
AUTONOMY=A2

Preuzmi koordinaciju Ducture. Radi na hrvatskom, latinicom. Ovaj nalog vrijedi kad korisnik izričito zatraži njegovo izvršenje. Samo čitanje ili objava datoteke ne pokreće rad.

## 1. Pronađi zadnju potvrđenu točku

Dohvati aktualni main repozitorija ductura/.github. Zapiši puni SHA i na istoj reviziji provjeri projektna pravila, [ovlasti A2](AUTONOMIJA.md), [kazalo orkestratora](MASTER-5-ORKESTRATOR.md), [pripremne faze](FAZE-0.1-0.6-DUAL.md) i [nastavak razvoja](NASTAVAK-DUAL.md). Iz kazala uzmi samo potrebne upute za odabrani način. Ne pokreći druge načine rada ni ovaj nalog rekurzivno.

Pronađi posljednju predaju, izvršni red, aktivne rezervacije, dokaze i DUCTURA-AUTONOMOUS-READINESS.md u odobrenoj evidenciji. Provjeri stvarno stanje koda, PR-ova, CI-ja i revizija. Ako nije jasno tko još radi, razriješi vlasništvo prije pisanja. Nedostupna evidencija ne dokazuje da je projekt prazan. Nemoj resetirati napredak. Na novom projektu bez prethodnog rada kreni od faze 0. Inače nastavi od prvog nepotvrđenog preduvjeta. Obnovi samo zastarjele ili nepotpune dokaze.

## 2. Delegiraj i dovrši fazu 0 ako je potrebna

Koordinator je gpt-6.2-sol medium. Za inventar koristi gpt-6-luna low, za logiku i testove gpt-6.2-sol medium, za vizualne provjere gpt-6.1-terra medium. gpt-6.3-astra high čuvaj za kritične preglede, arhitekturu i opravdane eskalacije. Haiku 5.5 medium obrađuje jednostavne provjere, Sonnet 5.6 medium implementaciju i testove, a Opus 5.6 medium kritične promjene i složene preglede. Sonnet vodi sučelje, Sol poslužitelj. Provjeri stvarnu vezu s Claude Codeom. Zadaj Luni provjeru duplikata, a Haikuu provjeru ciklusa. Bez potvrđenih izvršenja na obje strane ne prijavljuj uspješan DUAL. Ako jedan sustav nedostaje, nastavi samo neovisne dopuštene poslove i zabilježi što nije poslano.

Izvršenja provjeri iz metapodataka sustava na sintetičkim primjerima s poznatim ishodom. Izostanak potvrde evidentiraj. Bez tihog prelaska na skuplji model. Prvo koristi skripte, delegiraj kratke kartice, radi paralelno na neovisnim putanjama i mjeri potrošnju od prvog poziva.

Za ovaj univerzalni nalog faza 0 uključuje stvarnu izradu i testiranje potrebnih alata, čak i kad zasebni početni nalog završava planiranjem. Prema [planu skripti](PLAN-SKRIPTE-AUTOMATIZACIJA-TOKENI-2026-12-29.md) i [postupku rada](WORKFLOW-SKRIPTE-MODELI-2026-12-29.md) pregledaj 27 planiranih alata. Ponovno upotrijebi postojeće. Prioritet daj mjerenju, izvršnom redu, provjeri PR-ova i CI-ja, dokazima te predmemoriji. Provjeri pozitivne i negativne primjere bez stvarnog staginga. Ostale alate uvodi prema dokazanoj potrebi.

## 3. Poveži pripremu i razvoj

Izvrši [faze 0.1–0.6](FAZE-0.1-0.6-DUAL.md) samo u preostalom opsegu. Poštuj zabranu spajanja tijekom pripreme i probnog paketa. Pri promjeni načina provjeri delegiranje za novi način bez ponavljanja već dokazanih zadataka.

Za ovaj nalog korisnikov zahtjev za izvršenje unaprijed odobrava prijelaz iz 0.6 u 0.7 nakon valjanog GO za odabrani način. Time je zadovoljena odluka o nastavku na toj kontrolnoj točki. Ne traži novi prompt za svaku fazu. To ne odobrava izmjene PLAN.md, proširenje opsega, spajanje pojedinih PR-ova ili prelazak drugih vlasničkih kontrolnih točaka.

- GO uz potvrđene preduvjete. Odmah primijeni [nalog za nastavak](NASTAVAK-DUAL.md) i obrađuj spremne odobrene pakete do završetka razvoja.
- CONDITIONAL GO. Riješi uvjete i radi samo izričito dopuštene neovisne poslove. Ponovi procjenu prije proširenja rada.
- NO-GO. Otkloni uzroke i ponovi potrebne provjere. Do nove ocjene ne pokreći redovan razvoj.
- Izvještaj nedostaje ili je zastario. Obnovi potrebne dokaze i procjenu. Ne pretpostavljaj GO.

## 4. Granice i prekidi

A2 dopušta spajanje samo unaprijed odobrenih niskorizičnih promjena nakon svih propisanih provjera na točnom SHA. Bez dokaza ovlasti ostavi nacrt. Ne zaobilazi zaštite i ne aktiviraj A3. Bez neodobrenih troškova, staginga, BrowserStacka, produkcije ili obrade stvarnih studentskih podataka.

Nakon svakog paketa spremi napredak i nastavi s idućim spremnim paketom. Kad se pojavi blokada, nastavi neovisne poslove. Prije prekida sesije ili isteka kvote spremi predaju s dokazima, rezervacijama, blokadama i sljedećim korakom. Ako nema spremnih poslova, razlikuj završeni razvoj od čekanja na odluke i provjere. Za nastavak u novoj sesiji dovoljan je isti nalog.
