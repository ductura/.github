# Profili Lekte u prototipu

## Verzija podataka

Za prototip je mjerodavan paket koji je uvezen u [institucijski web](https://github.com/ductura/Institution_front_web_chrome/tree/5ba8013a7d00a29ab777e3180972bee75142e617/packages/lekta). [LEKTA-PIN.json](https://github.com/ductura/Institution_front_web_chrome/blob/5ba8013a7d00a29ab777e3180972bee75142e617/packages/lekta/LEKTA-PIN.json) navodi `272ea0f90c42d4eb30b48f08d725f1b821b3a49d`. Zatečeni [Lekta master](https://github.com/danielrisavi77-create/Lekta/tree/562b979c1dbf787aaa5f0210d6278eb0e58e6123) bio je na `562b979c1dbf787aaa5f0210d6278eb0e58e6123`. Razlika među verzijama je bitna za svaku novu integraciju.

`dist/profiles.js` sadrži smanjeni izvadak. Izvori u `packages/lekta` su `data/catalog/zagreb-catalog.json`, `data/profiles/verified-profiles-index.json`, `data/profiles/verified-profiles-heavy.json`, `data/profiles/repair-map.json`, `data/profiles/advisory-map.json` i pripadajući generirani parametri popravaka i oznake stilova citiranja. Izvadak služi prikazu odabira, naslova, ograničenja i oblikovanja. Kod promjene pina izvorne podatke treba obnoviti preko odgovarajućeg ugovora aplikacije.

| Što se broji | Broj | Tumačenje |
|---|---:|---|
| Profili u ulaznim podacima | 500 | Profil `pmf-geologija-zavrsni` bez vezane vrste rada izostavljen je iz odabira. |
| Profili koji se mogu odabrati | 499 | Svaki ima barem jednu vrstu rada. |
| Sastavnice s takvim profilom | 137 | Katalog sadrži 140 zapisa. |
| Status verified | 36 | Status je preuzet iz paketa. |
| Status partial | 461 | Dio uvjeta traži provjeru. |
| Status research | 2 | U istraživanju. |
| Profili s navedenim dijelovima rada | 111 | Prazan popis nije zabrana predlaganja strukture. |
| Profili s barem jednom podržanom automatskom postavkom | 424 | Jedna postavka ne jamči cjelovitost pravila. |
| Profili s barem jednim navedenim izvorom | 491 | Poveznice su prenesene iz paketa. Dostupnost i aktualnost svake stranice nisu iznova potvrđene. |

## Kako se biraju uvjeti

1. U demonstraciji korisnik bira profil i vrstu rada. Kratica koja točno odgovara oznaci sastavnice ima prioritet. U aplikaciji profil prvo mora dolaziti iz stvarnog zadatka i ustanove.
2. Ako postoje propisani dijelovi, editor zadržava njihov redoslijed. Uz općenito označen glavni dio može ponuditi podnaslove. Naslovi iz nepotpunih profila dobivaju oznaku za provjeru. Ručno dodana poglavlja nastavnika posebno su označena.
3. Izraz u naslovu, područje i vrsta rada predlažu empirijski, usporedni, pregledni, projektni, teorijski, umjetnički ili opći raspored. Riječ je o lokalnoj heuristici. Student može izabrati drugi pristup i ukloniti prijedloge. Umeću se naslovi i prazni odlomci. Akademski tekst, izvore i izjavu o autorstvu unosi autor.
4. Postojećem se radu dodaju samo novi odabrani dijelovi. Usporedba koristi normalizirane nazive. Sinonimi izvan podržanih obrazaca mogu zahtijevati ručno spajanje.
5. Za automatsko oblikovanje izvoz koristi potvrđene parametre dopuštene za automatski popravak, uz izuzimanje savjetodavnih stavki. Dostupnost po polju iznosi 330 profila za pismo, 404 za veličinu, 388 za prored, 315 za margine, 204 za obostrano poravnanje i 285 za papir. Kad parametar nedostaje, izvoz mora imati tehničku početnu vrijednost. Primjer koristi Times New Roman, 12 pt, prored 1,5, margine 2,5 cm, lijevo poravnanje i A4 kao polazišta za nezadana polja. Ne tumačiti ih kao propis fakulteta.
6. Nastavnikov lokalni predložak veže se uz identifikator profila i vrstu rada. U ovom primjeru pozitivno unesene brojčane granice zamjenjuju početne granice u prikazu provjere. Pri ugradnji treba odvojiti ustanovu, kolegij, zadatak, akademsku godinu, ovlasti i verziju pravila. Sukob obveznih uvjeta treba eksplicitno prikazati. Zaključane predaje trebaju zadržati izvorni skup pravila.

## Dva primjera

**FPZG · diplomska Politologija.** Vezani profil daje 10.000 do 12.000 riječi i najmanje 15 izvora, uz pet parametara za oblikovanje izvoza. Margine su savjetodavne. Brojanje je orijentacijsko i uključuje glavni tekst i fusnote. Ručno oblikovanje navoda je dostupno.

**FPZ · diplomski rad.** Status je djelomičan. U izvatku ima deset navedenih dijelova i nema potvrđenih automatskih parametara u podržanih šest kategorija. Kod teme optimizacije editor može predložiti podnaslove uz „Izlaganje tematike”. Te podnaslove predlaže prototip.

## Granice

Nisu provedeni nova provjera svih fakultetskih pravilnika, potpuno izvođenje Lektina sustava popravaka, provjera stvarnih izdanja knjiga ni provjera autorstva. Pojednostavnjeni oblici navoda ne pokrivaju sve iznimke citatnih stilova. Službeni izvor pravila i ovlašteni pregled imaju prednost.
