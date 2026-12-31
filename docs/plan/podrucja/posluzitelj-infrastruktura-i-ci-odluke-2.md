# Poslužitelj, infrastruktura i CI: odluke, pravila i preostale stavke (2. dio)

Doslovno preneseni retci s odlukama, pravilima i otvorenim pitanjima te retci s ID-evima kojih nije bilo u planu. Područje: [posluzitelj-infrastruktura-i-ci.md](posluzitelj-infrastruktura-i-ci.md). Ostali tekst dokumenta nije ovdje; ostaje u izvoru. Stanje u kodu nije provjereno.

## [MASTER-5-ORKESTRATOR.md](../MASTER-5-ORKESTRATOR.md)

- Svaki alat mora imati dokumentiran ulaz i izlaz, test uspjeha i pogreške, primjer naredbe, kratki strojno čitljiv rezultat, verziju, vrijeme i izvor. Dugi log ostaje lokalno bez tajni. Ne mijenjaj postojeći izvršni red dok se novi rezultat ne usporedi s njim.
- Spojen PR bez dokaza ostaje nepotvrđen. Promjena SHA poništava vezani dokaz. Provjeri zastarjelu predmemoriju, sukob putanja, dvostruku rezervaciju, nedostupan CI log i nedostupnu potrošnju. Isti nepromijenjeni ulaz pri ponovljenoj provjeri mora proizvesti nula novih modelskih poziva.

## [P-1.md](../P-1.md)

- Izvor odluka: Danielovi odgovori 19. 11. 2026. (`_prototipovi/ODGOVORI-DANIEL-2026-11-19.md`):
- Što se mijenja u jednoj rečenici: Ductura smije prikazati **sastav rada po vrsti podrijetla** (uključujući postotke), bilježiti **ritam unosa** (razmake, ne tipke), uspoređivati sastav s **pragovima fakulteta** i označiti **podudaranje s odgovorom pomoćnika**. I dalje **nikad** ne tvrdi tko je autor, ne daje vjerojatnost AI-ja i ne ocjenjuje studenta.
- > **Staro:** Ductus nikad ne tvrdi tko je napisao rad ni je li AI korišten nedopušteno. „Napisano u Ducturi” je oznaka mjesta (D-127).
- > 1. svaki postotak nosi naziv vrste iz zatvorenog popisa (pravilo 1), nikad „AI”, „ljudsko” ni „izvorno” samo;
- > - **nikad** ne ulazi u broj, ocjenu, usporedbu sa „normalnim” ritmom, usporedbu sa drugim studentima ni u bilo kakav model;
- > **Novo:** Pragovi u sažetku procesa i u „Podrijetlu teksta” su konfiguracija fakulteta (D-175, D-117). Fakultet za svaku vrstu podrijetla, osim za nepoznat unos (D-343) i tekst natipkan u Ducturi (D-345), može postaviti prag i odabrati je li **tvrd** (oznaka „prekoračeno”) ili **mek** (oznaka „za pregled”). Ductura prikazuje samo usporedbu zapisa s pragom: *u skladu / za pregled / prekoračeno*, uz natpis *„Ovo je izjava o skladu s pravilima fakulteta, ne ocjena studenta.”* Ductura ne predlaže pragove; zadani pragovi ne postoje dok ih fakultet ne upiše (prototip `unk 15 %`, `ai 10 %` služi samo kao primjer u demo podacima).
- **§7 Koliko dugo**: rok ritma (niže).
- Pravna osnova ritma: legitimni interes ili javni interes ustanove? Treba li privola, s obzirom na to da je uključen po zadanom?
- Je li „uključeno po zadanom + isključivo” prihvatljivo ili mora biti „isključeno po zadanom”?
- Akt o UI Prilog III. (gore, 3d).
- Smije li se već zabilježeni ritam brisati na studentov zahtjev prije predaje, i što nakon predaje?

| Podatak | Svrha | Rok |
|---|---|---|

## [POGON-PROBA-POVRATA.md](../POGON-PROBA-POVRATA.md)

- Povrat u novu bazu istog kontejnera, npr. `ductus_proba_povrata`. Nikad u postojeće baze, i nikad u `ductus_pr693_2511`.
- pgTAP `000-rls-everywhere.sql` i `002-matrix-coverage.sql` prolaze nad vraćenom bazom, jer `pg_dump` mora vratiti RLS, politike i uloge;
- **L2b. Niža revizija nakon povrata (R-8)**
- Svaki pad je nalaz. Ili migracija nije unatrag kompatibilna (pravilo širi pa suzi), ili rollback mora zabraniti tu kombinaciju.
- Ako lokalno nema pohrane objekata, L5 se lokalno bilježi kao NEPROVEDENO; povrat bucketa svejedno je obavezan u fazi S (S2b).
- Rokovi čuvanja svake vrste kopije (§4.7, „Brisanje po roku i kopije”).
- Treba li uz Renderovu kopiju i druga, kod drugog dobavljača.
- Ciljni RPO i RTO za pilot. Proba daje brojke, a cilj bira Daniel.
- Tko pokreće mjesečnu probu nakon pilota.

## [PRODUKCIJA-INFRA.md](../PRODUKCIJA-INFRA.md)

- Plan, ne izvedba. Stanje 29. 11. 2026.; redci o stagingu u odjeljku 7 usklađeni 26. 12. 2026. Ništa se ne objavljuje, ne naplaćuje i ne stvara dok vlasnik ne kaže ([PLAN-MIGRACIJE.md](../PLAN-MIGRACIJE.md): „račune i tajne otvara i upisuje Daniel”).
- Nazivi datoteka bez poveznice (`STAGING.md`, `DEPLOY.md`, `OPERATIONS.md`, `PRVI-ADMINISTRATOR.md`, `render.yaml`, `scripts/…`) odnose se na repozitorij `ductura/Institution_server` (`docs/pogon/` i korijen). Izvorni nacrt bio je PR Institution_server#1119; vlasnik je 30. 11. 2026. odlučio da plan živi ovdje.
- Privatna mreža: server se spaja na baze **internim** hostom Rendera, a URL vlasnika baze (external) koristi se samo s operaterova računala za migracije i prijavu, nikad u varijablama usluge (STAGING.md).
- Zoho Mail (EU, besplatni plan) s jednim sandučićem i aliasima `kontakt@`, `privatnost@`, `sigurnost@` i `noreply@`; DNS na Cloudflareu s MX, SPF, DKIM i DMARC (`p=none`). Pojedinosti i otvorene stavke (DKIM ključ od 2048 bita, DMARC `quarantine` oko 20. 12. 2026., slanje iz aplikacije) su u Institution_server `docs/pogon/eposta-dns.md`.
- Izvor: https://render.com/docs/postgresql-backups (provjereno 29. 11. 2026.).
- **Uloge i migracije glavne baze i baze zapisa** po uzoru na STAGING.md, ali s produkcijskim imenima prijava (nazivi nisu pronađeni u repou; `ductura_stg_*` ne koristiti) i lozinkama koje generira operater: vlasnik stvara `ductus_migrator` sa SET/INHERIT, vlasništvo sheme `public` na `pg_database_owner`, `migrator.sql`, `scripts/db/migrate-locked.ts`, prijave `app`, `auth`, `logs`. Ime baze mora biti točno `ductura` i `ductus_logs`. Migracije se ne primjenjuju iz agenta (OPERATIONS.md).

| Stavka                               | Tko                               | Stanje                                                                                                                                                                                                                     |
| ------------------------------------ | --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nova pravna migracija bez superusera | orkestrator (kritično, traka S-B) | ne postoji; blokira korak 6 i svaku kasniju pravnu migraciju (STAGING.md)                                                                                                                                        |
| DPIA i DPA s Renderom [PRAVNIK]      | pravnik, vlasnik                  | DPA s Renderom, Vercelom, AWS-om, Zohom nije pronađen u repou; Renderova službena stranica o DPA nije se mogla dohvatiti (nepotvrđeno). Popis podizvršitelja s DPA-ima je uvjet ugovora s FPZG-om (PLAN-MIGRACIJE.md) |
| AAI odobrenje                        | Srce, FPZG                        | zahtjev nije poslan; Test klijent (a) čeka matičnu ustanovu (PLAN-MIGRACIJE.md)                                                                                                                                        |
| KMS regija                           | vlasnik, AWS administrator        | pravilo organizacije blokira ključ u eu-central-1 (STAGING.md); za produkciju ukloniti pravilo ili odlučiti za eu-north-1 (također EU)                                                                                 |
| Hosting proxyja i `/`                | vlasnik                           | nijedan izvor ne odlučuje (PLAN-MIGRACIJE.md); predlaže se Vercel kao rub kao na stagingu, preloader/Caddy poslije (OPERATIONS.md)                                                                                 |
| Raspon `TRUSTED_PROXIES`             | platforma                         | `10.0.0.0/8` treba potvrditi na prvom deployu (STAGING.md); preko Vercela server vidi izlaznu adresu Vercela (STAGING.md)                                                                                          |
| Kopije baza u istoj regiji           | vlasnik                           | PITR i logičke kopije Rendera su u regiji baze; izvanregionalna kopija tek `pg_dump`-om                                                                                                                                    |
| Račun AWS-a                          | vlasnik                           | odvojen produkcijski račun ili isti: nije odlučeno (PLAN-MIGRACIJE.md spominje dva računa)                                                                                                                            |

| Područje              | Staging (danas)                                                                                         | Produkcija (plan)                                                              |
| --------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Tajne                 | zasebne vrijednosti za staging                                                                          | nove vrijednosti, nikad iste kao na stagingu (STAGING.md)                  |

## [WORKFLOW-SKRIPTE-MODELI-2026-12-29.md](../WORKFLOW-SKRIPTE-MODELI-2026-12-29.md)

- > Pravilo: zadaci nemaju datumske rokove. Radi se po redoslijedu, prioritetu, ovisnostima i valovima. Vanjski rokovi natječaja, konferencija, HZZ-a i dogovorenih kontakata ostaju vanjski rokovi i ne ulaze u ovaj red kao obećanje završetka.
- Jedan zadatak, jedna sesija vlasnik, jedan PR. Graditelj radi na najnovijem mainu. Stari PR prilagođava se najnovijem kodu ili se preskače, nikad ne prepisuje noviji rad. Zabranjeno je slabljenje testova, preskakanje hookova, force push i široko dodavanje datoteka bez pregleda.
- Recenzent provjerava točnost, ovlasti, privatnost, evidenciju, ugovor servera i klijenta, testove i dokaz. Nalaz mora imati datoteku, redak ili test i razlog. Općenito mišljenje bez dokaza ne blokira i ne odobrava.

| Val | Sadržaj | Izlaz iz vala |
|---|---|---|
| 1, tehnička spremnost | A01 do A10, 40 stavki, editor jezgra, sigurnost, pravne narudžbe | Deset od deset na sintetičkoj ustanovi, ci-ok zelen, SHA par zapisan, nula otvorenih P0 blokada, Danielova provjera na mobitelu |

- Val nije rok. Sljedeći val ne počinje zato što je prošlo vrijeme, nego kad izlazni dokaz prethodnog vala postoji. Unutar vala redoslijed određuju ovisnosti i sukobi datoteka.
- Svaka skripta ima ulaz, izlaz JSON ili Markdown, test oblika, verziju, vrijeme i izvor podataka. Izlaz za model je kratak. Dugi log ostaje u datoteci i model ga otvara samo za sporan slučaj. Skripta nikad sama ne spaja PR, ne šalje mail, ne briše, ne mijenja produkciju i ne iznosi tajne vrijednosti.

| Skripta | Radi | Izlaz modelu |
|---|---|---|
| `predmemorija-dohvata.py` | Keš GitHub, Crossref i web dohvata | Odgovor, vrijeme i rok keša |

- Prije raspodjele provjeriti stvarno delegiranje. Svaki uključeni sustav mora vratiti zaseban ID izvršenja, traženi i potvrđeni model iz metapodataka sustava te rezultat kratkog zadatka s poznatim odgovorom. Izjava modela nije potvrda. Ako nedostaje identitet izvršitelja, označiti NEPOTVRĐENO. Bez tihog prebacivanja na jači model. Ako potrošnja nije dostupna, zapisati NEIZMJERENO.
- Svaka nova skripta mora imati test, primjer ulaza, primjer kratkog izlaza i zapis koliko je stavki obradila i koliko je poslala modelu. Skripta bez mjerenja ne dokazuje uštedu.
- Kritično uvijek čita cijeli diff: auth, sesije, ovlasti, migracije, evidencija, predaja, CI i tajne.
- Sažetak skripte nikad nije dokaz sam. Dokaz je test, staging ponašanje, SHA par i zapis.
- Keš uvijek nosi vrijeme i izvor. Zastario podatak označava se, ne skriva.
- Ne piši novi plan proizvoda. Ne dodaj funkcije. Ne mijenjaj prioritete valova bez dokaza iz koda, PR stanja ili ovisnosti. Svaki prijedlog mora reći što uklanja, što pojeftinjuje ili koji rizik smanjuje.
- Koji zadaci iz vala 1 zapravo blokiraju ostale, a koji su u valu 1 bez potrebe?
- Koje ovisnosti u operativnom redu nedostaju ili su krive, posebno server prije klijenta, ugovor, evidencija i ovlasti?
- Koje skripte treba graditi prije ostalih i koje od 27 skripti ne vrijede gradnje?
- Gdje model i dalje čita previše, a skripta ili kartica konteksta može to ukloniti?
- Koji zadaci su preveliki za jedan PR i kako ih točno suziti?
- Koji model i effort je pogrešno dodijeljen, preskup ili preslab za rizik zadatka?
- Gdje recenzija mora biti drugim modelom, a gdje je to trošak bez koristi?
- Koji dokaz prihvata je slab, neprovjerljiv ili ne dokazuje staging ponašanje?
- Gdje paralelne sesije mogu sudariti datoteke, ugovor ili evidenciju?
- Koji su najveći rizici lažnog zatvaranja zadatka, lažnog nalaza skripte i zastarjelog keša?
- Što treba ukloniti iz workflowa jer košta tokene, a ne donosi dokaz?
- Koji je najmanji skup promjena koji daje najveću uštedu tokena bez pada kvalitete?

- ID-evi koje izvor navodi rasponom: A40.

## [specifikacije/README.md](../specifikacije/README.md)

- [Fakultet se postavlja sam pri prijavi (FAK-1 do FAK-28)](../FAKULTET-AUTOMATSKI.md)
- [Inventar funkcija po ruti (localhost 3001, wt-ostatak), 27. 11. 2026.](../IZGLED-FIGMA-INVENTAR.md)
- [Izgled u Figmi: stvarne stranice (stanje 28. 11. 2026.)](../IZGLED-FIGMA-STRANICE.md)
- [Plan dorade editora: student i nastavnik (7. 12. 2026.)](../editor-dorada.md)

- ID-evi koje izvor navodi rasponom: FAK-2, FAK-16, FAK-17.
