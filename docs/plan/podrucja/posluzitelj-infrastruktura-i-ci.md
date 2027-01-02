# Područje 8: poslužitelj, infrastruktura i CI


[Poboljšanja arhitekture u sedam faza](arhitektura-razrada.md) · API, predaja, jezgra editora, uloge i performanse.

Razrada: [Faza 3: provjere A01–A10 na stvarnom stogu](faza3-provjere-razrada.md).
Prenesene odluke, pravila i preostale stavke: [posluzitelj-infrastruktura-i-ci-odluke.md](posluzitelj-infrastruktura-i-ci-odluke.md).

Jedini plan za poslužitelj, migracije, probno i produkcijsko okruženje, pogon, CI i alate za rad. Cilj, faze i vrata su u [PLAN.md](../PLAN.md).

## Cilj

Poslužitelj, web i baza rade zajedno na stvarnom stogu, povrat i rollback su isprobani, a CI i alati daju točan dokaz uz što manju potrošnju.

## Pravila

1. Katalog zahtjeva migracije je `docs/plan/PLAN-MIGRACIJE.md`. Na njemu ovise testovi i skripte, zato ostaje i ne prepisuje se ovdje; ovaj plan ga ne zamjenjuje.
2. Deploy, probno okruženje i produkcija traže Danielovu odluku za tu radnju.
3. Ništa se ne proglašava gotovim bez dokaza na točnoj reviziji (test, proba ili zapis).
4. Bez force pusha, rebasea i `--no-verify`; CI se ne preskače i testovi se ne gase radi zelenog.
5. Tajne i adrese okruženja ne ulaze u javne dokumente.

## Namjerno ne radimo

- Novi repozitorij za zajednički kod: paket editora dijeli se bez osmog repozitorija.
- Automatsku objavu na produkciju bez odluke.
- Zamjenu alata ili jezika radi mode, bez mjerenja koje to opravdava.

Izvor: PLAN-MIGRACIJE §2 i pravila §9–§10 pravila Ducture.

## Redoslijed

Zadaci nemaju datumske rokove: radi se po redoslijedu, prioritetu, ovisnostima i valovima. Kao cilj ostaju dvije točke: 15. 1. 2027. (tehnička provjera) i 22. 2. 2027. (proba pilota); drugih rokova nema (radna odluka orkestratora). Vanjski vremenski žig dolazi poslije pilota.

Poredak: dovršiti otvorene stavke do tehničke provjere → provjere A01–A10 na stvarnom stogu → probno okruženje → proba povrata i rollbacka → produkcijska infrastruktura → mjesečne probe.

## Popis zadataka

Zadaci su preneseni iz izvora u cijelosti, bez skraćivanja. Oznaka (npr. A1, V1, S1) vrijedi samo unutar svog izvora; pri pozivanju navedi i izvor.

<!-- prenijeto iz MASTER-5-DIO-1-40-STAVKI.md -->

### Master 5, dio 1: 40 nužnih stavki i A01 do A10 do 15.1.2027.

Temelj: [PLAN.md](../PLAN.md), u koji je uključen Master 5.0, spojen u ductura/.github PR #336. Rekonstrukcija 40 stavki odobrena je 29.12.2026. kao novi službeni popis, stari popis od 24.11.2026. ne vrijedi. Ovaj dokument ne širi opseg, razrađuje izvedbu do tehničke kontrolne točke.

Kriterij prolaza u petak 15.1.2027.: aktualan ci-ok na zamrznutoj kombinaciji, V1 i V2 formalno zatvoreni, A01 do A10 deset od deset na stvarnom stogu, 40 od 40 stavki potvrđenih, nula poznatih P0 u nužnom toku, predaja, mentorstvo i oporavak potvrđeni, preostale blokade zapisane. Ako kriterij ne prođe, zapisuje se točno što ne prolazi. Rok se ne pomiče tiho i opseg se ne smanjuje bez Danielove odluke.

Pravila rada: jedan vlasnik kritičnog modula, najviše dva PR-a po integracijskom valu, server i ugovor prije ovisnog klijenta, neovisan pregled kritičnih promjena na točnom SHA, pregled nije automatsko spajanje, bez slabljenja testova, bez ručnog mijenjanja generiranih SHA vrijednosti, samo sintetički podaci, staging smoke koji samo čita nije dokaz pisanja i predaje. Spojeno nije prihvaćeno, prihvaćeno traži dokaz stvarnog ponašanja.

Stanje na početku, 29.12.2026.: potvrđeno ili osnovni prolaz 6 od 40, kod u mainu bez staging potvrde 8, zeleni PR-ovi čekaju pregled 5 grupa, djelomično 9, otvoreno ili crveno 11, nepoznato P-D1 do P-D8 kao jedna stavka. V2 je izvršno prošao 29.12., run 52527456104, VS-1 13/13, scenariji 5/5, dokaz je draft PR web #3850.

Sesije: S01 orkestracija i red, S02 vizualni editor i mobilno, S03 jezgra editora, S04 server, API i identiteti, S05 podaci, revizije i oporavak, S06 UX, S07 tokovi, izvori i mentorstvo, S08 arhitektura i neovisni pregled, S09 privatnost i sigurnost, S10 sistemski testovi, S11 vizualni QA i pristupačnost, S12 Replay i vjerodostojnost.

#### Kalendar po danima

- 30.12.2026. do 2.1.2027. konsolidacija: V1 upis, V2 dokazni PR pregled, popis 40 s vlasnicima, val 1 pregled, dijagnoza crvenih #3845, #3838, #3843, #3777, P-D1 do P-D8 odluka o zamjeni stavkama 13 do 20.
- 3.1. do 5.1. pouzdanost jezgre: OS-1, V5, FAK-14-SRV, očuvanje rada, R-194 i R-203, val 2 i val 3 pregled.
- 6.1. do 7.1. tok A01 do A06 na aktualnom stogu, R-73 i R-61, poruke predaje, val 4 pregled.
- 8.1. do 10.1. A07 do A10, mentorstvo, WEB-NUZ potvrde na sintetičkoj ustanovi, val 5 i val 6 pregled.
- 11.1. do 12.1. staging E2E, povrat podataka, mobilni tok, pristupačnost, zatvaranje crvenih ili zapis blokade.
- 13.1. zamrzavanje kombinacije verzija, samo nužni popravci.
- 14.1. generalna proba A01 do A10, neovisan pregled, Danielova provjera na mobitelu.
- 15.1. kontrolna točka: zapis SHA, dokaza, prolaza i blokada, odluka ide li se prema probi 22.2.

#### Popis 40 stavki

| # | Stavka i posao | Vlasnik | Rok | Dokaz prihvata | Rizik |
|---|---|---|---|---|---|
| 1 | V1 formalno evidentirati zelenu bazu | S01 | 2.1. | Upis u službeni red, WEB i SRV main zaštićeni, ci-ok obvezan i zelen na točnim SHA | Baza se pomakne pa upis zastari, ponoviti provjeru 13.1. |
| 2 | V2 formalni dokaz, draft PR #3850 | S01, S08 | 5.1. | Neizmijenjen vs-run.json, ok true, VS-1 13/13, 5/5 scenarija, četiri vrijednosti jednake, pravilo dokaznog commita zapisano | Glave se pomaknu prije spajanja, tada novi run |
| 3 | A01 ulaz kroz Preloader, mobilni odabir, nedostupna odredišta, povratak | S10, S02 | 6.1. | E2E na stvarnom stogu, mobilna širina, zapis SHA | Preloader zadnji kod usklađenog izdanja, redoslijed izdavanja |
| 4 | A02 otvaranje ustanove, ponovljeno otvaranje, oporavak, prvi administrator | S04, S10 | 7.1. | Sintetička ustanova otvorena dvaput bez duplikata, oporavak dokazan | Nema aktualnog dokaza, skriveni ručni koraci |
| 5 | A03 institucionalna prijava, povratna adresa, pripadnost, identitet | S04, S09 | 6.1. | Simulirana prijava prolazi, uloge točne, zapis da stvarni AAI@EduHr nije odobren ni gotov | Tvrdnja da je AAI gotov, pravni i prodajni rizik |
| 6 | A04 ekrani i ovlasti studenta, nastavnika, administratora, duboke poveznice | S07, S09 | 7.1. | Matrica uloga testirana, zabranjene rute odbijene | Ovlasti procure kroz duboku poveznicu |
| 7 | A05 pisanje i sinkronizacija, zakašnjeli odgovor ne potvrđuje noviju izmjenu | S03, S05 | 6.1. | IndexedDB prije potvrde servera, idempotentnost, test zakašnjelog odgovora | Neistinit prikaz spremanja, gubitak povjerenja |
| 8 | A06 restart servera, trajnost, svježi kontekst, četiri jednake vrijednosti | S05, S10 | 6.1. | Stvarni restart, PID promijenjen, vrijednosti jednake prije i poslije | Dokaz na staroj kombinaciji ne vrijedi |
| 9 | A07 prekid, izgubljen odgovor, jedna konačna potvrda, pozadinski oporavak | S05, S10 | 8.1. | Prekid simuliran, nema duplikata, jedna potvrda, student vidi stanje | Dvostruka predaja ili izgubljena izmjena |
| 10 | A08 predaja točno odabrane verzije, novija lokalna očuvana | S04, S07 | 8.1. | Predana verzija zaključana, novija lokalna postoji, dvostruka predaja odbijena | Pogrešna revizija predana, P0 |
| 11 | A09 izolacija studenata, nastavnika, mentora, administratora i ustanova | S09, S10 | 9.1. | Dvije sintetičke ustanove, strani pristup odbijen u API-ju i sučelju | Curenje podataka između ustanova, P0 |
| 12 | A10 odjava i lokalna privatnost, dvije kartice, drugi korisnik | S05, S09 | 9.1. | Odjava gasi obje kartice, drugi korisnik ne vidi sadržaj ni dnevnik | Lokalni sadržaj ostane sljedećem korisniku |
| 13 | OS-1 odbijeno slanje ne gubi rad | S03, S05 | 5.1. | Test prije i poslije, rad očuvan, student vidi razlog i nastavak | Gubitak rada, P0 |
| 14 | V5 novi radovi i V4/V5 kompatibilnost | S03, S04 | 5.1. | Novi rad nastaje u V5, stari radovi i predaje nepromijenjeni | Oštećenje starih dokumenata |
| 15 | FAK-14-SRV identitet računa, OIB se ne traži i odbacuje | S04, S09 | 5.1. | Serverski test pogrešnog povezivanja, OIB odbačen i nezapisan | Pogrešan identitet, privatnost, P0 |
| 16 | Očuvanje rada nakon promjene nositelja | S05, S09 | 5.1. | Pravilo zapisano, ovlašteni vidi, neovlašteni ne vidi, test | Rad nedostupan vlasniku ili dostupan strancu |
| 17 | R-194 i R-203 neispravna evidencija | S12, S08 | 5.1. | Nedopuštena stanja spriječena, neispravna evidencija označena, ne prikazana kao potpuna | Replay laže, ruši povjerenje, P0 |
| 18 | R-73 i R-61 vjernost Replaya | S12 | 7.1. | Rekonstrukcija jednaka snimci, nepodudarna zaustavljena s porukom | Netočna povijest odlomka |
| 19 | Povrat sintetičkih podataka iz backupa | S05, S09 | 11.1. | Povrat u odvojeno okruženje, vrijeme izmjereno, cjelovitost provjerena | Backup postoji, povrat ne radi |
| 20 | Dosljednost poruka predaje, editor i prozor predaje | S02, S07 | 7.1. | Iste poruke na oba mjesta, blokada odvojena od savjeta, mobilna provjera | Student misli da je predao, a nije |
| 21 | WEB-NUZ-NF1 obavijesti, rok, pokušaji upisa, normalizacija koda, odbijena prijava | S07, S10 | 10.1. | E2E student-nuzno-nf1 prolazi na zamrznutoj kombinaciji | Kod u mainu bez staging potvrde |
| 22 | WEB-NUZ-EDITOR-1 započni rad, otvaranje s uzrokom i izlazom, stanje spremanja | S03, S02 | 10.1. | Funkcionalna potvrda u pregledniku, stanje spremanja istinito | Editor otvara krivi rad ili skriva grešku |
| 23 | WEB-NUZ-PREDAJA-1 proba predaje, Predaja uvijek vidljiva s blokadama, izjava | S07 | 10.1. | Staging potvrda na sintetičkim podacima, broj blokada točan | Predaja skrivena ili blokade netočne |
| 24 | WEB-NUZ-PREDAJA-2 mjesta za izvor, odbijena predaja, ponovno čitanje, predaja nakon roka | S07, S04 | 10.1. | Povezano s A08 dokazom, sva četiri slučaja testirana | Predaja nakon roka bez pravila |
| 25 | WEB-NUZ-NZ mrtve veze i ulazi po zadatku, popis studenata | S07, S11 | 10.1. | Nema mrtvih veza u nužnom toku, popis sa stvarnim sintetičkim podacima | Nastavnik ne može doći do zadatka |
| 26 | WEB-NUZ-PG pregled rada, sažetak, ocjena u Merlinu, zabranjeni izrazi | S07 | 10.1. | E2E teacher-work-review prolazi, ocjena ostaje u Merlinu | Tvrdnja da Ductura upisuje službenu ocjenu |
| 27 | WEB-NUZ-MENTOR-1 kartica Mentor cijela | S07 | 10.1. | E2E mentor-kartica prolazi, mentorstvo radi cijelim tokom | Mentorstvo je uvjet kontrolne točke |
| 28 | WEB-NUZ-OPERATER operaterova stranica i mjerila pilota | S04, S07 | 10.1. | Ruta /operater radi, mjerila točna na sintetičkim podacima | Operater ne vidi stanje pilota |
| 29 | WEB-NUZ-SCENARIJI predaja, nastavnik, mentorstvo | S10 | 11.1. | E2E scenariji prolaze na zamrznutoj kombinaciji | Scenariji zeleni samo na staroj bazi |
| 30 | P-1 podrijetlo teksta, regresijska potvrda | S12, S10 | 11.1. | Regresijski test prolazi, tekst u docs/plan/P-1.md i dalje vrijedi | Ranija potvrda od 26.11.2026. zastarjela |
| 31 | P-D1 do P-D8 bez naziva, odluka o zamjeni | S01, Daniel | 2.1. | Daniel odobrava zamjenu stavkama 13 do 20 ili se nazivi dohvaćaju lokalno | Jedina nepoznata stavka, bez odluke kriterij 40/40 nejasna |
| 32 | Val 1, web #3844 komentari i #3848 usporedba | S08, S03 | 2.1. | Neovisan pregled na točnom SHA, ci-ok zelen, odluka o spajanju zapisana | Komentar na krivom mjestu teksta |
| 33 | Val 2, server #2188 i web #3846 oznake podrijetla | S08, S04 | 5.1. | Server prije klijenta, ugovor provjeren, ci-ok zelen | Klijent ovisi o serveru koji nije spojen |
| 34 | Val 3, web #3849 Studio i #3841 akademski izvori | S08, S07 | 5.1. | Samo dio koji dira nužni tok do 15.1., ostalo pilot do 22.2. | Studio odvuče kapacitet od jezgre |
| 35 | Val 4, web #3847 transparentnost i #3828 odlomci | S08, S12 | 7.1. | Povezano sa stavkom 18, test vjernosti prolazi | Transparentnost bez vjerne evidencije |
| 36 | Val 5 i 6, web #3840, #3842, #3839 tehnički elementi i A4 | S08, S02 | 10.1. | Do 15.1. samo ako dira nužni tok, inače zapisano za pilot | A4 prikaz ruši mobilni tok |
| 37 | Web #3845 kontekst navoda, contract-drift | S04 | 8.1. | Ponovljena provjera, uzrok utvrđen, ugovor mijenjan samo uz dokaz nepodudaranja | Mijenjanje API ugovora bez dokaza |
| 38 | Web #3838 sistem 2/3 i #3843 app 2/16 dijagnoza | S10, S03 | 8.1. | Konkretan test i assertion identificirani, popravak bez slabljenja testa | Crveni test skriva stvarnu grešku toka |
| 39 | Web #3777 integracijski paket osam PR-ova, app 14/16 | S03, S08 | 11.1. | Jednakost sadržaja 37 datoteka provjerena, svih osam funkcionalnosti očuvano, uzrok testa utvrđen | Zatvaranje izvornih PR-ova prije dokaza očuvanja |
| 40 | Generalna proba A01 do A10 i staging E2E, zapis blokada | S10, S01 | 14.1. | Deset od deset na sintetičkoj ustanovi, SHA i dokazi zapisani, Daniel provjerio na mobitelu | Smoke koji samo čita proglasi se dokazom |

#### A01 do A10, sažetak prihvata

A01 ulaz, A02 ustanova, A03 prijava, A04 ovlasti, A05 pisanje i sinkronizacija, A06 restart, A07 prekid i potvrda, A08 predaja točne verzije, A09 izolacija, A10 odjava i privatnost. Svaki scenarij prolazi na istoj zamrznutoj kombinaciji verzija, s istim sintetičkim podacima, i svaki ima zapis SHA, okruženja i rezultata. Povijesni prolaz na staroj kombinaciji ne vrijedi kao aktualni dokaz.

#### Najveći rizici do 15.1.

1. Gubitak ili oštećenje studentskog rada, stavke 7, 9, 13, 14, 16.
2. Pogrešna predana revizija, stavke 10, 20, 23, 24.
3. Neistinita evidencija Replaya, stavke 17, 18, 30, 35.
4. Izolacija i identitet, stavke 6, 11, 12, 15.
5. Crveni PR-ovi bez dijagnoze, stavke 37, 38, 39.
6. Blagdanski kapacitet i previše paralelnih izmjena, mjera najviše dva PR-a po valu.
7. Nepoznata stavka 31 bez Danielove odluke do 2.1.
8. Pravno i zamjenik kasne, C16 narudžba i C23 imenovanje do 15.1., priprema postoji, ništa poslano bez Daniela.

#### Izlaz 15.1.2027.

Jedan zapis: kombinacija SHA, ci-ok, V1, V2, A01 do A10 rezultat po scenariju, 40 stavki rezultat po stavci, P0 popis, blokade s vlasnikom i rokom, odluka o probi 22.2. i sljedećih 20 poslova. Bez jednog ukupnog postotka dovršenosti.

#### Stavka 31, zamjena i podsjetnik orkestratoru
P-D1 do P-D8 nemaju nazive u GitHubu. Zamjenjuju se stavkama 13 do 20: OS-1 odbijeno slanje, V5 kompatibilnost, FAK-14-SRV identitet, očuvanje rada, R-194 i R-203, R-73 i R-61, povrat podataka, dosljednost poruka predaje.
Podsjetnik za orkestratora S01: istražiti u lokalnim izvorima _analiza/nalog-2411/02c i _raspored/red.json što su P-D1 do P-D8 izvorno značili, javiti Danielu nalaz i ne vraćati ih u popis bez Danielove odluke.

<!-- prenijeto iz FAZA3-A01-A10.md -->

### Faza 3: provjere A01–A10 na stvarnom stogu

Izvori: komentari na Ductus#2055 (oznaka „c.” + ID komentara), `D:\Ductura\_raspored\red.json` i `stanje.json` (stanje 24. 11. 2026.) te PR-ovi u `ductura/Institution_server` (SRV), `ductura/Institution_front_web_chrome` (WEB) i `ductura/Preloader` (PRE). Za svaku tvrdnju naveden je izvor. Gdje izvor nešto ne kaže, piše „nije utvrđeno”.

#### Uvod

- **Što je faza 3:** deset scenarija A01–A10 provjereno je na stvarnom stogu. Stog čine PostgreSQL, lažni OIDC, Institution_server, Aplication_server i Aplication_front te front institucije iza edgea :8000, a podiže ga `pnpm sve` u Preloaderu (c.7105362824). Izlazni uvjet F3b: A01–A10 imaju PROLAZ na istim SHA-ovima, a tablica je objavljena na ploči (c.7108359156).
- **Tko je radio:** lokalni graditelj na Danielovu odluku od 23. 11. 2026. („Možeš ti preuzimaš fazu 3 lokalno”, c.7105362824). Dok je provjera trajala, na računalu nije bilo lokalnih pisaca ni paralelnih testova. Popravci su išli kao graditelj PR-ovi u migracijske baze, nikad u `main` (c.7105362824). Veće popravke (INT-15-SRV i INT-15-WEB) radili su pisci u oblaku (c.7108318301, c.7109775542).
- **Kada:** 23. 11. 2026. Početak je u 15:18 UTC (c.7105362824). Prva tablica objavljena je u 17:36 (c.7108913164), završna u 18:56 (c.7110879950), a lokalni ponovni prolaz s A07/A09 u 19:22 (c.7111506458). Orkestrator je fazu 3 proglasio gotovom u 19:26 (c.7111608336).
- **SHA-ovi završne tablice** (c.7110879950, c.7111506458):
  - WEB `bc2e5f1a`: squash commit WEB #542 (INT-15-WEB);
  - SRV `ffb96c57`: squash commit SRV #665 (INT-15-SRV). Spojen je nakon SRV #666 (d122f696), pa ga uključuje;
  - Preloader `0fadb6dd`: squash commit Preloader #59.

  Sva tri su glave migracijskih baza `migracija/kopija-ductus-front`, `migracija/kopija-ductus-backend` i `migracija/nextjs` (podaci PR-ova).
- **Tablice:**
  - završna tablica: <https://github.com/danielrisavi77-create/Ductus/issues/2055#issuecomment-7110879950>;
  - lokalni ponovni prolaz s Dockerom (A07/A09 i lokalno PROLAZ): <https://github.com/danielrisavi77-create/Ductus/issues/2055#issuecomment-7111506458>;
  - prva tablica, na SHA WEB `9ed7bab6`, SRV `c30ff3ea`, PRE `0fadb6dd`: c.7108913164.
- **Gdje se provjeravalo:**
  - lokalno: Windows 10, `pnpm sve`, produkcijski build fronta, nova čista baza na zasebnom PG16 klasteru :5433, stara baza netaknuta. Rezultat: `pnpm test:sistem` 13/13 PROLAZ (c.7110879950, c.7111506458);
  - lokalno s Dockerom: A07/A09 `integration-pg` 6/6 PROLAZ na compose bazama (c.7111506458);
  - CI: WEB `sistem.yml` 13/13 PROLAZ. SRV ima zelen `ci-ok`, a A07/A09 se izvode u poslu „PostgreSQL i pgTAP” (c.7110879950). Broj CI runa za završne SHA-ove komentar ne navodi: nije utvrđeno. Na SHA-ovima prve tablice to su WEB run 45227612832 i SRV run 45221859779 (c.7108913164). Sistemski run 45238656523 zelen je nakon INT-15 (c.7110355858).

#### Tablica A01–A10

Ishod je prepisan iz c.7110879950, a stupac „lokalno” dopunjen je iz c.7111506458.

| A | Što se provjerava | Ishod (CI / lokalno) | Dokaz | Popravci koji su iz nje nastali |
|---|---|---|---|---|
| A01 | Korisnik s početne adrese preko Preloadera stiže na pravu aplikaciju. | PROLAZ / PROLAZ. Lokalno 24/24 (c.7107314928). | VS-1, koraci do 1.12 (c.7110879950) | Nema posebnog popravka. Za stog na Windowsu: SRV #661, SRV #662 (vidi niže). |
| A02 | Administrator ustanove postavlja kolegij i nastavnika (provisioning). | PROLAZ / PROLAZ | INT-05 (c.7110879950); A02/A03 lokalno PROLAZ i kroz INT-06 (c.7107314928) | Nije utvrđen popravak nastao u fazi 3. |
| A03 | Prijava preko lažnog OIDC-a, koji postoji samo lokalno i u CI-ju, radi za sve uloge. | PROLAZ / PROLAZ | VS-1 i svi sistemski testovi (c.7110879950) | Nije utvrđen poseban popravak. |
| A04 | Svaka uloga nakon prijave dobiva svoj početni zaslon. | PROLAZ / PROLAZ. U prvoj tablici lokalno je prošao samo INT-05 (c.7108913164). | INT-05, INT-04 (c.7110879950) | Lokalni pad INT-04 nije bio kvar u kodu (vidi A08). |
| A05 | Student piše u editoru, a poslužitelj potvrđuje spremanje. | PROLAZ / PROLAZ | WEB-14 ×3, WEB-15 ×2, axe ×2, INT-03 (c.7110879950) | WEB #538: naziv trake „Alati za oblikovanje” u WEB-15 (c.7107314928, c.7107782888). SRV #663: obrazac izjave za `demo-fakultet` (c.7107632468). WEB #539: INT-03 čeka h1 koraka izjave (c.7108258259). |
| A06 | Nakon ponovnog pokretanja servera i u svježem pregledniku vraćaju se isti documentId, revizija i hash. | PROLAZ (Linux) / PROLAZ (Windows, kroz nadzornika) | VS-1.13 (c.7110879950). Lokalni dokaz: PID 19344 → 6764, TerminateProcess, health 200 (c.7109088110, c.7109235752). | SRV #666 (nadzornik u `pnpm lokalno`) i WEB #540 (VS-1.13 na Windowsu). Prije toga NEPROVEDENO, jer na Windowsu nema `ss` ni `/proc` (c.7107314928, c.7108913164). |
| A07 | Kad se izgubi odgovor ili radnik padne usred potpisa, nastaje točno jedna revizija i jedna potvrda. | PROLAZ / u c.7110879950 NEPROVEDENO (Docker se lokalno nije pokretao), u c.7111506458 PROLAZ | SRV `a07-jedna-potvrda.pg` 3/3 (c.7110879950); lokalno `integration-pg` na compose bazi u Dockeru (c.7111506458) | Nema popravka koda. Lokalno je čekalo da Windows (WinNAT) oslobodi portove 54329/54330 (c.7111425930). |
| A08 | Student predaje rad, a nastavnik ga vidi, pregledava i komentira. | PROLAZ / PROLAZ | INT-03, INT-04, INT-15 (c.7110879950) | INT-15-SRV (SRV #665) i INT-15-WEB (WEB #541 izvadak, WEB #542): komentar nastavnika vezan je uz reviziju, pa INT-15 više nije `test.fail` (c.7108278536, c.7110355858). SRV #663 i WEB #539 (izjava, vidi A05). |
| A09 | Tuđi rad i druga ustanova odbijeni su kroz HTTP i kroz stvarnu ulogu u bazi (RLS). | PROLAZ / u c.7110879950 dio s INT-04 PROLAZ, a pgTAP dio NEPROVEDENO; u c.7111506458 PROLAZ | SRV `a09-pristup.pg` 3/3 i INT-04 „drugi kolegij” (c.7110879950); lokalno `integration-pg` (c.7111506458) | Kao A07, nema popravka koda. |
| A10 | Dvije kartice istog preglednika: nakon odjave u jednoj, druga ne vidi lokalni dnevnik ni scope prve. | PROLAZ / PROLAZ | INT-20 (c.7110879950) | Preloader #59 i WEB #538: front dobiva `OIDC_ISSUER`, pa CSP `form-action` više ne zaustavlja odjavu (c.7107314928, c.7107632468). |

Raniji lokalni padovi INT-04 i INT-15 imali su tri uzroka, a nijedan nije bio kvar u kodu (c.7110879950, c.7111506458):

- stara baza s ostacima prijašnjih pokretanja: četiri ista odlomka iz ranijih INT-03, pa je lokator bio dvosmislen (c.7108913164);
- lokalni SRV prije #665;
- neučitan `e2e/sistem/seed-int04.sql`. Na Windowsu ga je učitao zasebni klaster s `unix_socket_directories`.

Uz to, lokalni PostgreSQL od 15:55 UTC nije odgovarao (`write_failed`), pa su rezultati INT-03, INT-04 i INT-15 iz tog vremena bili nevažeći (c.7107314928).

#### Popravci i dodatni zadaci

##### PR-ovi nastali tijekom provjere A01–A10 (23. 11. 2026.)

| PR | Zadatak / svrha | Što je popravio | Stanje |
|---|---|---|---|
| SRV #661 | LOK-WIN-sjeme | Lokalno sjeme za potpis drži se izvan checkouta na Windowsu (c.7107314928). | Spojen 16:01 UTC, squash 5013dc84 (c.7106506221) |
| SRV #662 | LOK-WIN-sitno | Dorade nakon pregleda #661: pričuva za `HOME`, napomena o sjemenu i vlastiti `__proto__` u property testu (c.7107632468). | Spojen, c30ff3ea (c.7108258259). Neovisni pregled ODOBRENO (c.7107895273). |
| SRV #663 | LOK-demo-izjava | Izmišljeni obrazac izjave za `demo-fakultet`, koji je bio uzrok pada INT-03, INT-04 i INT-15 (c.7107632468). | Spojen 16:51 UTC, 4a547842, na Danielovu naredbu prije neovisnog pregleda (c.7107782888). Pregled ODOBRENO stigao je u 16:55 (c.7107895273). |
| Preloader #59 | INT-20 / LOK | `OIDC_ISSUER` za front institucije u `pnpm sve` (c.7107632468). | Spojen u `migracija/nextjs`, 0fadb6dd |
| WEB #538 | INT-20, WEB-15 | `OIDC_ISSUER` za front u sistemskom CI-ju i zadržan naziv trake alata (c.7107314928, c.7107782888). | Spojen, 0e35bad3. Pregled ODOBRENO (c.7107895273). |
| WEB #539 | INT-03 | Sistemski test čeka vlastiti naslov koraka izjave (c.7108258259). | Spojen, 9ed7bab6 |
| SRV #666 | A06 Windows | Nadzornik u `pnpm lokalno` ponovno pokreće server kad test to najavi (c.7109088110). | Spojen, d122f696, na Danielov „spoji 666”, bez neovisnog pregleda (c.7109235752) |
| WEB #540 | A06 Windows | VS-1.13 na Windowsu ide kroz nadzornika (Get-NetTCPConnection, TerminateProcess) (c.7109088110). | Spojen, 8447e2d9 (c.7109235752) |
| SRV #665 | INT-15-SRV | Komentar nastavnika vezan je uz reviziju rada (ugovor, migracija, RLS, pgTAP) (red.json INT-15-SRV, c.7108278536). | Spojen, ffb96c57 (c.7109775542) |
| SRV #664 | INT-15-SRV (duplikat) | Drugi pisac je paralelno radio isti zadatak (c.7109775542). | Zatvoren, nije spojen |
| WEB #541 | izvadak ugovora | Izvadak ugovora sa servera ffb96c57, s poljem `revision` (c.7109775542). | Spojen, 466dcde9 |
| WEB #542 | INT-15-WEB | Panel nastavnika šalje reviziju i ispisuje „uz verziju V{n}”, a iz INT-15 je uklonjen `test.fail` (red.json INT-15-WEB). | Spojen, bc2e5f1a. Sistemski run 45238656523 zelen (c.7110355858). |

Ostali sistemski runovi iz tog dijela posla:

- 45213564111: potvrda WEB-15 na Linuxu (c.7107314928);
- 45219151604: grana #538 (c.7107632468);
- 45223438214: zelen, 12 testova prolazi, a INT-15 je tada još `test.fail` (c.7108258259).

##### Zadaci u red.json koji su podloga za A01–A10

Ovi zadaci su ranije uneseni u red.json. U fazi 3 služe kao dokaz u tablici. Svi su u red.json označeni kao „spojeno”:

- INT-01: lokalni stog jednom naredbom;
- INT-02: VS-1;
- INT-03: tok predaje;
- INT-04: nastavnik i RLS;
- INT-05: administrator;
- INT-06;
- LOK-2: `pnpm sve` u Preloaderu;
- INT-08 i INT-09: `sistem.yml` u WEB-u i Preloaderu;
- INT-10;
- INT-15: sistemski test;
- INT-17: A06;
- INT-18: A07;
- INT-19: A09;
- INT-19b;
- INT-20: A10;
- INT-20c do INT-20g;
- LOK-SRV-1;
- LOK-WEB-1 do LOK-WEB-7, LOK-WEB-9 i LOK-WEB-20 do LOK-WEB-26.

Brojevi PR-ova za te ranije zadatke ovdje nisu prikupljeni: nije utvrđeno, osim brojeva koje navodi sam red.json. Taj navodi WEB #469 (INT-20c) te SRV #635, #636, #638, #639 i #640 (pregledi INT-19 i INT-20).

##### Povezani rad istog dana, izvan A01–A10 (v3 u upaljenoj aplikaciji)

Prije faze 3, 23. 11., graditelj je radio INT-22. Rezultat je završni nalaz c.7102492123. Iz njega su nastali zadaci za oblak (c.7103473278). To nije dio tablice A01–A10, ali je isti dan i isti način rada:

| Zadatak | PR | Stanje |
|---|---|---|
| LOK-SRV-V3 (lažni server daje rad sheme 3) | SRV #654 | Spojen, e54f3a8d (c.7102234410) |
| INT-27 (lažni server navodi sve verzije) | SRV #657 | Spojen, 2f1c37f0 (c.7104067837) |
| INT-23 (reprodukcija v3) | WEB #536 | Spojen, fa3e05ce |
| INT-24 (vidljiva oznaka fusnote) | WEB #535 | Spojen |
| INT-25 (fusnota u kopiranom tekstu) | WEB #534 | Spojen |
| INT-26 (uživo za v3) | WEB #537 | Spojen, 1cc96465 |

#### Što je ostalo otvoreno

- **LOK-PREGLED-LAPTOP:** trajni stog na laptopu za Danielov ručni pregled. Prema red.json kreće najranije 25. 11. u 09:48 i nije spojeno.
- **Zadaci faze 3 koji u red.json nisu označeni kao spojeni:**
  - INT-07: Preloader VS-2, usmjeravanje po uređaju;
  - INT-12: parseri nad ugovornim vektorima;
  - LOK-WEB-8: `/ustanova`, `/ustanova/korisnici` i `/ustanova/kolegiji` bez API poziva.

  Ti zadaci nisu bili dokaz u tablici A01–A10. Imaju li otvoren PR, nije utvrđeno.
- **INT-20g:** u opisu piše „Kasnije, nije hitno”: server sam provjerava starost pokušaja prijave, test spajanja više zaglavlja Cookie i donja tolerancija `auth_time` nakon mjerenja na stagingu. U red.json je ipak „spojeno”. Je li dio s mjerenjem na stagingu napravljen, nije utvrđeno.
- **Neblokirajući nalazi iz pregleda tijekom faze 3:**
  - c.7106506221: `auth.integration.test.ts:316` je vjerojatno nestabilan;
  - c.7107895273:
    - netočna napomena o ACL-u u `evidence.ts:61-63`;
    - `vs1.ts:93` procesima djeci šalje `HOME ?? ""`;
    - pričuva za `HOME` nema test;
    - nestabilan `legal-hold.pg.integration.test.ts:125`;
    - `EditorToolbarHost.tsx:36-37` gubi `label` kad je zadan `behaviour`;
    - JSDoc komentar `KEPT_LABELS` u `StudentToolbar.tsx` ostao je bez konstante;
    - Docker slika SRV-a nema nijedan obrazac izjave, što treba riješiti prije prvog staginga.

  U naslovima PR-ova u SRV-u i WEB-u otvorenih od 23. 11. u 12:00 nije nađen PR koji ih popravlja. Jesu li riješeni, nije utvrđeno.
- **Crvena SRV baza:** test `reconcile-pending-receipts` (istodobno potpisivanje) vratio je `already_signed` umjesto `signed`, a ponovni pokušaj je bio u tijeku (c.7108359156). Završna tablica za SRV navodi zelen `ci-ok` (c.7110879950). Je li test kasnije popravljen ili je bio nestabilan, nije utvrđeno.
- **Spajanja bez neovisnog pregleda:** SRV #666 je spojen bez neovisnog pregleda, jer Codex pregled nije uspio zbog limita (c.7109235752). Naknadni pregled nije utvrđen. SRV #663 je pregled ODOBRENO dobio tek nakon spajanja (c.7107782888, c.7107895273).
- **Neusklađen red.json:** u red.json INT-15-SRV, INT-15-WEB i INT-23 do INT-26 nemaju oznaku „spojeno”, iako su njihovi PR-ovi spojeni (SRV #665, WEB #542, WEB #534 do #537). Za tablicu A01–A10 to nije otvoren posao.

<!-- prenijeto iz valovi-f4-srv.md -->

### Plan valova F4 za SRV (ductura/Institution_server)

Nalog: PLAN-VALOVI-F4 (orkestrator, po Danielovu nalogu). Daniel je 27. 11. odobrio da plan bude ovdje („Neka plan stavi u .github, odobravam”).
Izvori:
- popis zadataka SRV-ZADACI-F4 (Ductus#2059 c.7218816826);
- puni opisi iz `red.json`, stanje 27. 11. oko 13:10Z;
- nalog dizajna od 27. 11., zadaci 1.1–1.10 (Ductus#2059 c.7217617528);
- kod grane `migracija/kopija-ductus-backend` na `baec7835` (API 1.181.0, 413 ruta u ugovoru).

Ovo je plan, a ne odluka. Plan ne sadrži proizvodni kod. Svaki redak „postoji” provjeren je u ugovoru (`server/contracts/routes/**`). Pisac to prije rada još jednom potvrdi u kodu i, ako je rupa zatvorena, zadatak završava kao GOTOVO bez koda, uz dokaz.

#### 1. Sažetak

| Skupina | Broj | Zadaci |
|---|---|---|
| Val 1: bez migracije, aditivni ugovor ili samo test/CI | 20 | §4 |
| Val 2: migracije (skupni migracijski PR), traži ODOBRENO | 9 | §5 |
| Val 3: ovisi o valu 2 ili o odluci | 6 | §6 |
| Nije posao SRV pisca (orkestrator, Daniel, graditelj, privatno) | 8 | §7 |

Prijelomna promjena ugovora nije dopuštena ni u jednom valu. Kad je potrebna, zadatak dobiva novu rutu ili novo neobavezno polje, a nikad zamjenu tijela ili `anyOf`. Razlog: `contracts:breaking` svaku promjenu `anyOf`/`oneOf` prijavljuje kao prijelomnu.

#### 2. Zajedničke datoteke i vlasništvo po valu

Uzorak je SRV#937: jedna nova ruta dira 28 datoteka. Svaka zajednička datoteka u valu ima jednog vlasnika. Pisci ne diraju dijelove kojima nisu vlasnici, nego vlasniku ostave redak u opisu PR-a („za vlasnika vala: …”).

| Datoteka | Što se mijenja | Vlasnik u valu | Pisac smije |
|---|---|---|---|
| `server/contracts/version.ts`, `vectors/platform.health.get.json` | `API_VERSION` | vlasnik vala, jedan skok na kraju vala | ne |
| `openapi/v1.json`, `server/contracts/generated/**` | `pnpm contracts:generate` | vlasnik vala regenerira nakon svakog spajanja | regenerirati lokalno za test, ali u PR ide samo ako je ruta njegova (sukob rješava vlasnik regeneracijom) |
| `server/contracts/routes/<područje>.ts` | definicija rute | pisac koji ima to područje u valu (§4, stupac „Datoteka ugovora”) | da, samo svoj blok |
| `server/contracts/index.ts`, `inventory.ts`, `contracts.test.ts` | popis i inventar ruta | pisac (dodaje samo redak, sukob je samo redni) | da |
| `server/server.ts` | montiranje rute | vlasnik vala; pisac montira jednim retkom u svojem bloku | jedan redak |
| `tests/contracts/contract-only.test.ts`, `tests/db/logout-old-cookie.integration.test.ts` | ENTRY_MOUNTED, SESSION_ROUTES | pisac | da |
| `packages/test-fakes/dev-server/**`, `coverage.test.ts` | lažni poslužitelj i scenarij | pisac, po području | da |
| `db/main/migrations/**`, `db/main/migrations.sum` | migracija i zbroj | vlasnik skupnog migracijskog PR-a (val 2) | ne, osim kad je vlasnik |
| `db/main/tests/002-matrix-coverage.sql`, `030-institution-access-matrix.sql` | matrica pristupa | vlasnik skupnog migracijskog PR-a | ne |
| `db/main/tests/046-evidence-open-work.sql` | popis RPC-ova koje izvršava `ductus_app` | vlasnik skupnog migracijskog PR-a | ne |
| `db/seed/**` | dev seed | SEED-OIDC-OPERATER (val 1) | ne |

Prijedlog: vlasnik zajedničkih datoteka je Poslužitelj (`claude:posluzitelj`) za oba vala. Orkestrator može vlasništvo dati drugoj sesiji. Ako to učini, mijenja samo ovaj redak.

Redoslijed spajanja unutar vala:
1. Prvo PR-ovi bez ugovora (CI, test-fakes, popravci).
2. Zatim rute, po jedna, a vlasnik nakon svake regenerira `openapi`.
3. Na kraju PR vlasnika vala sa skokom `API_VERSION`.

#### 3. Verzija API-ja i migracije

- Sada: `1.181.0`. Val 1 → `1.182.0`, val 2 → `1.183.0`, val 3 → `1.184.0`. Sve promjene su minor jer su aditivne.
- SRV#937 i grana `posluzitelj/dizajn-1-1-javna-provjera` već su na 1.181.0. Ako uđu prije vala 1, val 1 kreće od 1.181.0.
- Migracije vala 2 dobivaju vremenske oznake iz raspona `202612206xxxxx`, svaka iza vrha. Na vrhu je sada `20261220550000`, a `20261220560000` je zauzeta na grani 1.1 (3). Nijedna postojeća migracija se ne mijenja.
- Svaka nova tablica u valu 2 ima RLS i retke u pgTAP matrici (`002`, `030`).

#### 4. Val 1 (20 zadataka, bez migracije)

Zadaci su međusobno neovisni. Datoteke ugovora po zadatku se ne preklapaju, osim kad je u stupcu „Ovisi” navedeno drukčije.

| # | Zadatak | Promjena ugovora (ruta, metoda, oblik, greške) | Datoteka ugovora | ODOBRENO | Ovisi |
|---|---|---|---|---|---|
| 1 | SRV-ZADATAK-422-PARSE | nema; popravak `parseAssignmentInput` za unos koji sučelje šalje, uz test koji bez popravka pada | — (`server/http/institution-assignments.ts`) | ne | — |
| 2 | SRV-CI-VS1-PORT | nema; port VS-1 stoga u CI-ju | — (`scripts/stack/`, `scripts/ci/`) | ne (CI se ne slabi) | — |
| 3 | RUTE-SRV-ODJAVA | nema; lažni OIDC: post-logout `/` iz `SIGNED_OUT_PATH` | — (`packages/test-fakes/oidc/`) | ne | — |
| 4 | SEED-OIDC-OPERATER (PR otvoren) | nema; operaterski račun u lažnom OIDC-u i dev seedu | — | ne | spaja se prije 3 (ista mapa) |
| 5 | F4-STU-R08-SRV | `student.notice.get` GET: nova neobavezna polja `courseName?: string`, `mentorName?: string \| null` i `differsFromFacultyRules?: boolean`; greške bez promjene. Usporedba verzija za basic se NE radi (odluka 27. 11.) | `enrollment.ts` | ne | — |
| 6 | F4-V13-R05 | `live.document.get` GET: novo polje `documentKind: 'text' \| 'slides' \| 'spreadsheet'` (neobavezno) | `live.ts` | ne | — |
| 7 | F4-EDI-R12-SRV | ako studentsko čitanje preporuka ne postoji: nova `student.source-recommendations.get` GET `/api/v1/student/works/{workId}/source-recommendations` → `{items: [{id, title, url?, note?, addedAt}]}`; 401, 404 (rad nije studentov), 503 | nova `source-recommendations-student.ts` | ne (pristup iz odnosa student–rad, postojeći obrazac) | — |
| 8 | F4-NAS-R14-SRV | `teacher.deadline-extensions.get` već vraća `existingSubmissionsUnchanged` samo nakon POST-a. Treba neobavezno `existingSubmission?: {submittedAt}` po studentu u odgovoru čitanja, za upozorenje pri odabiru | `deadline-extensions.ts` | ne | — |
| 9 | 1.1 (3) ruta | nova `public.verification-code.post` POST `/api/v1/public/verification/code`, tijelo `{code}` (uzorak `XXXX-XXXX-XXXX-XXXX`, Crockford), odgovor kao `public.verification.post`; 400, 415, 422, 429 (zajednički limiter 30/min po adresi), 503 | `public-verification.ts` | **da** (migracija `20261220560000` je već na grani) | — |
| 10 | 1.1 (4)–(6) | nema; PDF potvrde: QR `/provjera#k={kod}`, kod ispod QR-a | — (`server/downloads/receipt-pdf/`) | ne | 9 (oblik URL-a) |
| 11 | 1.1 (1) | nema u SRV-u; izvadak `student.submission-confirmation-code.get` u WEB (IZV-RUTE-1) | WEB repo | ne | — |
| 12 | 1.2 | `student.assignments.get`, `student.assignment-work.get`, `work.consultation-records.get`: dodati 403 u popis grešaka ugovora (ako ga rukovatelj već vraća); provjeriti `contracts:breaking` | `student.ts`, `consultation-records.ts` | ne | — |
| 13 | 1.5 | `teacher.course-students.get`: nova neobavezna polja `title?`, `workType?` po studentu | `institution.ts` (blok course-students) | ne | — |
| 14 | F4-V13-R02 | nema; rekonstrukcija predaje za slajdove (`slidesStepReplayer`) | — (`server/evidence/`) | ne | — |
| 15 | F4-V18-22-R05 | nema; `readParts` u `createWorkTeamStore`, zapis `provenance-share` | — | ne | — |
| 16 | F4-PM2-R18 | nema; tragovi iz PDF-a i ODT-a pri uvozu | — (`server/import/`) | ne | — |
| 17 | F4-PM2-R01B (PR otvoren) | nema; zaseban proces radnika | — | **da** (promjena slike, oblačni pregled) | F4-PM2-R01 |
| 18 | Provjera i zatvaranje A | F4-STU-R02 (`isPractice` postoji, `student.ts:60`), F4-NAS-R01-SRV (`teacher.assignment-late-submission.get` postoji), F4-OPE-R03-SRV (`institution.enrollments.post`, `student-removal`, `student-return` postoje) | — | ne | — |
| 19 | Provjera i zatvaranje B | F4-OPE-R06 (`institution.admin-actions.get` postoji; uvoz popisa u dnevniku čeka OPE-03), F4-PM1-R04-SRV (`student.working-criteria.get` postoji; ostaje WEB izvadak), 1.10 (`work.milestones.delete` postoji) | — | ne | — |
| 20 | REGRESIJA-BAZE-SRV | nema; provjera vrha grane, izvještaj na #2058 | — | ne | — |

##### Stanje vala 1 (27. 11. popodne)

Ova tablica ima prednost pred retcima gore kad se razlikuju.

| # | Zadatak | Stanje |
|---|---|---|
| 1 | SRV-ZADATAK-422-PARSE | Gotovo bez koda: zatvorio ga je SRV#717 (INT-32). Pitanje za WEB (`documentKind: "text"` uz `workKind: "spreadsheet"`) ide u plan WEB valova. |
| 5 | F4-STU-R08-SRV | SRV#947: `courseName` i `mentorName` (niz za prikaz; više nastavnika spojeno s ", "). `differsFromFacultyRules` **ovisi o P01b** (vezanje zadatka na verziju pravila). Nova SECURITY DEFINER funkcija se ne radi bez ODOBRENO. |
| 6 | F4-V13-R05 | Zatvoreno bez promjene: `live.document.get` se ne mijenja (orkestrator, c.7219251307). |
| 7 | F4-EDI-R12-SRV | Gotovo bez koda: `student.work-sources.get` već vraća nastavnikove izvore s `requirement`. |
| 8 | F4-NAS-R14-SRV | Gotovo bez koda: `teacher.assignment-overview.get` već daje po studentu `submitted`, `requestedMinute` i `afterDeadline`. |
| 12 | 1.2 | Zatvoreno bez promjene ugovora, odluka (c). `contracts:breaking` dodavanje statusa i izmjenu `summary` smatra prijelomnim; WEB 403 čita kao opći forbidden. |
| 13 | 1.5 | SRV#948. |
| 15 | F4-V18-22-R05 | Nije val 1: treba pohrana provenance-share (val 2, migracija) i ožičenje (val 3). **Odgođeno nakon pilota**, zajedno sa shemom v4. |
| 16 | F4-PM2-R18 | Rastavljeno po preporuci A (vlasnik, 27. 11.): (1) ugovor `ductus-import-manifest-v2` (SRV#946, samo dokument); (2) migracija `file_format` s `odt` (val 2); (3) čitač ODT-a; (4) tragovi u PDF čitaču. Koraci 2–4 kreću tek kad se spoji korak 1. |
| 9 | F4-1.1-3-SRV | SRV#952: `public.verification-code.post`, migracija preimenovana u `20261220600000`, API 1.185.0. Spojeno u vlaku #965. |
| 10 | F4-1.1-4-6-SRV | Spojeno u vlaku #961 (SRV#957): QR `/provjera#k={kod}` i kod ispod QR-a. Potvrda bez koda zadržava stari QR. Nastavak SRV#964: kod i u skupnom ZIP-u, prijenosnom zapisu i paketu za izvoz. Izvoz podataka u workeru čeka DB funkciju (val 2). |
| — | SRV-MIGRACIJE-BROJEVI | Spojeno u vlaku #958 (SRV#953, #956): provjera redoslijeda u `migrations-ledger --base`, `pnpm db:new` i `pnpm db:renumber`. Vlak na sudar ispisuje LEDGER-SUDAR. |
| 18 | Provjera i zatvaranje A | Provjera na bazi `72a77d5` našla je dvije rupe. NAS-R01, student-removal i student-return su zatvoreni. Rupe su nove stavke 18a i 18b. |
| 18a | F4-OPE-R03-SRV rukovatelj | `institution.enrollments.post` je samo ugovor (`CONTRACT_ONLY`, `inventory.ts`). Rukovatelj ide kao zaseban PR, Risk critical (prava i baza). Spojeno u vlaku #962 (SRV#951), uz ODOBRENO. |
| 18b | F4-STU-R02 `isPractice` | Polje je u ugovoru i bazi, ali ga `student.assignments.get` namjerno izostavlja, jer ga klijenti 2.9.1 odbijaju (VLAK-WEB934-ISPRACTICE, #873). **Blokirano** dok WEB ne prijeđe na novi ugovor; ne pokreće se. |
| 19 | Provjera i zatvaranje B | Zatvoreno: `admin-actions.get`, `working-criteria.get` i `milestones.delete` imaju ugovor, rukovatelja i test. Uvoz popisa čeka OPE-03, a za PM1-R04 ostaje WEB izvadak. |
| 20 | REGRESIJA-BAZE-SRV | Zatvoreno: baza `72a77d5` je zelena, API 1.183.0. |

Verzije: zbog paralelnih PR-ova vrijedi pravilo da onaj koji prvi bude spreman dobiva sljedeći minor, a drugi spaja bazu i ide na idući minor (npr. #947 i #948: 1.183.0 i 1.184.0). Brojevi u §3 su zato samo okvirni.

Retci 18 i 19 završavaju kao GOTOVO bez koda s dokazom (put do rute i testa) ili, ako nešto nedostaje, kao novi redak u valu 2.

#### 5. Val 2 (9 zadataka, migracije)

Svi zadaci u ovom valu traže **ODOBRENO**, jer sadrže migraciju, `server/database/` ili prava (Risk critical). Prijedlog je jedan skupni migracijski PR: vlasnik vala napiše sve migracije, pgTAP i `migrations.sum`. Pisci zatim rade rute na grani od skupnog PR-a, a njihovi PR-ovi idu u vlak tek iza njega.

| # | Zadatak | Migracija (tablica, stupac, funkcija, RLS) | Promjena ugovora | Ovisi |
|---|---|---|---|---|
| 1 | F4-V13-R01 + F4-V14-R01 (zajedno) | nova definicija `app.open_student_work` (`CREATE OR REPLACE` u novoj migraciji) s revizijom nula za `slides` i `spreadsheet`; pgTAP `046` | nema (`student.work.open` već vraća `not_configured` → sada uspjeh) | — |
| 2 | 1.3 | `held_at timestamptz NULL` u tablici zapisa konzultacija; RPC upisa prima `p_held_at` (nova verzija funkcije) | `work.consultation-records.get/post`: neobavezno `heldAt` | — |
| 3 | 1.4 | funkcija čitanja razloga odbijanja iz `audit.mentorship_event` samo za studenta tog zahtjeva (SECURITY DEFINER, pristup iz odnosa) | `mentorship.student-requests.get`: neobavezno `declineReason?: string \| null` | — |
| 4 | 1.6 | zadnja viđena verzija obavijesti po studentu i zadatku (tablica ili stupac uz `notice-read`), s RLS-om | `student-work.works.get`: `noticeChangedSinceSeen: boolean`, po želji `afterDeadline` | — |
| 5 | 1.8 | tablica veze zadatak–grupa (`assignment_group`), RLS, matrica. Danas neprazan `groupIds` daje 422 (`institution.ts:413`) | `institution.course-assignments.post`: `groupIds` prestaje davati 422; čitanje grupa uz zadatak | `institution.course-groups.*` (postoji) |
| 6 | F4-PRE-R02-SRV2 (PR otvoren, dio A) | snimka razgovora (`declaration.conversation_snapshot`), `save_statement` v2 i prilozi | novo neobavezno polje za objašnjenje nesuglasja | F4-PRE-R02-SRV |
| 7 | F4-PRE-R02-SRV2 dio B | po potrebi funkcija koja vraća obvezne (`transferred`) razgovore | nova GET ruta ili polje u postojećem čitanju izjave (ime u ugovoru) | 6 |
| 8 | F4-EDI-R05-SRV | vjerojatno novi ishod u RPC-u commita („zadrži tekst s ovog uređaja”); kritična promjena, uz plan napada | `evidence.commit.post`: novi ishod mora biti aditivan. Ako to nije moguće bez promjene `anyOf`: nova ruta | — |
| 9 | 1.9 | grupe pri stvaranju kolegija: upis u postojeću tablicu grupa kroz RPC administratora | `institution.admin-courses.post`: neobavezno `groups?: [{name}]` (najviše 20) | 5 (ista tablica grupa) |

Unutar skupnog PR-a zadaci 1 i 5 dolaze prvi, jer na njima ostali grade. Ako skupni PR prijeđe oko 400 redaka, dijeli se u dva PR-a: (1, 2, 3, 4) i (5, 6, 7, 8, 9). Nakon toga vlasnik vala podiže `API_VERSION` na 1.183.0.

##### Stanje vala 2 (28. 11.)

Provjereno prema kodu u `migracija/kopija-ductus-backend` (baza `08f054c`). Ova tablica ima prednost pred retcima gore.

| # | Zadatak | Stanje |
|---|---|---|
| 1 | F4-V13-R01 + F4-V14-R01 | Spojeno: SRV#944 (slajdovi od revizije 0) i SRV#942 (tablice). |
| 2 | 1.3 `heldAt` | Spojeno: SRV#972 (vlak #981). |
| 3 | 1.4 `declineReason` | Spojeno: SRV#973 (vlak #982). |
| 4 | 1.6 `noticeChangedSinceSeen` | Spojeno: SRV#975 (vlak #981), uz `afterDeadline`. |
| 5 | 1.8 grupe uz zadatak | Spojeno: SRV#971 (tablica `assignment_group`) i SRV#977 (ruta, vlak #991). |
| 6 | F4-PRE-R02-SRV2 dio A | Spojeno: SRV#934 (vlak #945). |
| 7 | F4-PRE-R02-SRV2 dio B | Spojeno: SRV#983 (vlak #991). Provjera obveznih razgovora (`transferred`) je iza prekidača `declaration.mandatory_attachment_setting`, isključenog po zadanom. |
| 8 | F4-EDI-R05-SRV | Spojeno u tri koraka: B1 SRV#988 (zapis razrješenja), B2 SRV#1000 (replay vraća `resolutions`, ugovor 1.193.0), B3 SRV#1002 (commit prima `resolution`, ugovor 1.194.0); test sukoba SRV#986. Nastavak: baza odbija M jednak očekivanoj reviziji (nova migracija, PR otvoren 28. 11.). |
| 9 | 1.9 grupe pri stvaranju kolegija | Spojeno: SRV#979 (vlak #982). |
| — | F4-PM2-R18 koraci 2–4 | Spojeno: SRV#967 (`odt` u provjeri formata), SRV#978 (čitač ODT-a), SRV#980 (tragovi u PDF čitaču). |

#### 6. Val 3 (ovisi o valu 2 ili o odluci)

Stanje 28. 11.: F4-V13-R04-SRV je spojen (SRV#987, e2e za slajdove i tablice; nastavak SRV#1004 `documentKind` i `workKind` u `student.assignments.get`). Ostali retci čekaju odluku ili vanjsku radnju iz stupca „Ovisi” i ne pokreću se bez Danielove riječi.

| Zadatak | Što | Ovisi |
|---|---|---|
| F4-V13-R04-SRV | e2e studentske polovice vala 13 (stvori, sinkroniziraj, predaj, izvezi) | val 2 #1, val 1 #14 |
| F4-V18-22-R03-SRV | `schemaVersion` 4 u `student.work.open`, commitu, replayu i rekonstrukciji | odluka „v4 u pilotu ili poslije” |
| F4-V18-22-R08-SRV | izvoz ocjena u probni ISVU: baza potvrde, rute `isvu-grades` | odluka OP-V22-1 / PG-10 |
| F4-PM2-R12 | brisanje po roku za klase podataka (M10.2) | potvrda D-30 |
| F4-PM2-R21-SRV | čitanje verzija iz OneDrivea, SharePointa i Google Drivea (M8.11) | vanjski računi i OAuth klijenti (Daniel) |
| F4-PM1-R11-SRV | objava `@ductura/contracts` 3.x | Danielovo dopuštenje za objavu paketa (vanjska radnja) |

#### 7. Nije posao SRV pisca

| Zadatak | Tko | Napomena |
|---|---|---|
| F4-PREGLED-SRV | neovisni pregled | nalazi idu samo u privatni repo nalaza, ne u javni PR |
| F4-PR-SRV | orkestrator | PR grana → main, tek uz „Spoji n” |
| P-STAGING, STG-AAI | orkestrator i Daniel | računi, tajne i zahtjev Srcu |
| P-OPORAVAK | graditelj | ovisi o P-STAGING |
| A1-AUTOTIPKAC-ZASTAVICA | zadržano | čeka Danielovu odluku C14 |
| NAC-F3-1000 | — | ovisi o NAC-F2-OPT; pokretanje izvan lokalnog stroja traži novu Danielovu riječ |
| F4-NAS-R17-SRV | — | zatvoreno bez koda (odluka D-239, 26. 11.) |

#### 8. ZA LAB: polja koja WEB treba po novoj ruti ili polju

| Ruta | Polja za lažne podatke u WEB-u |
|---|---|
| `public.verification-code.post` | zahtjev `{code}`; odgovor isti kao `public.verification.post` (`outcome`, vrijeme predaje i potpisa, `keyId`) |
| `student.notice.get` | `courseName`, `mentorName`, `differsFromFacultyRules` |
| `live.document.get` | `documentKind` |
| `student.source-recommendations.get` | `items[].id`, `title`, `url`, `note`, `addedAt` |
| `teacher.deadline-extensions.get` | `existingSubmission.submittedAt` po studentu |
| `teacher.course-students.get` | `title`, `workType` |
| `work.consultation-records.*` | `heldAt` |
| `mentorship.student-requests.get` | `declineReason` |
| `student-work.works.get` | `noticeChangedSinceSeen`, `afterDeadline` |
| `institution.course-assignments.post` | `groupIds` (sada prihvaćen) |
| `institution.admin-courses.post` | `groups[].name` |
| `evidence.commit.post` | novi ishod „zadrži tekst s ovog uređaja” (ime u ugovoru vala 2) |
| izjava (PRE-R02 B) | popis obveznih razgovora (`transferred`) |

Točna imena polja određuje ugovor u PR-u svakog zadatka. Do tada WEB koristi imena iz ove tablice i tako ih označi u lažnim podacima.

#### 9. Za Daniela (popis, bez odluka)

- ODOBRENO za val 1 #9 (1.1 (3), migracija javne provjere po kodu) i val 1 #17 (F4-PM2-R01B, slika).
- ODOBRENO za skupni migracijski PR vala 2 (svih 9 zadataka).
- 1.1 (3): nalog traži isti put, ali je predložena nova ruta `/api/v1/public/verification/code`. Zamjena tijela postojeće rute bila bi prijelomna promjena.
- 1.4: student čita razlog odbijanja iz revizijskog traga.
- 1.8 i 1.9: nova tablica veze zadatak–grupa i upis grupa pri stvaranju kolegija (prava administratora).
- F4-EDI-R05-SRV: novi ishod commita na kritičnom putu evidencije.
- Odluke koje drže val 3: v4 u pilotu (R03), OP-V22-1 / PG-10 (R08), D-30 (R12), C14 (A1).
- Vanjske radnje: objava paketa `@ductura/contracts` 3.x (PM1-R11), računi za OneDrive, SharePoint i Google Drive (PM2-R21), pokretanje NAC-F3-1000 izvan lokalnog stroja.

<!-- prenijeto iz valovi-f4-web.md -->

### Valovi WEB do F4: paralelni pisci

PRIJEDLOG planera (`claude:planer-web-valovi:docs`), 27. 11. 2026. Dokument ne mijenja red zadataka. Red vodi orkestrator; ovo je ulaz za njega.

Izvori i snimke:

| Izvor | Snimka |
|---|---|
| Popis zadataka Ductus#2060 | 27. 11. 2026. 12:19Z, 5 dijelova komentara |
| WEB baza `migracija/kopija-ductus-front` | `8e35784f` (VLAK web #1023 #1024) |
| Kanonski plan `docs/plan/PLAN.md` | `.github` main `e27abd7` |
| Otvoreni WEB PR-ovi | popisi datoteka iz REST-a (`pulls/<n>/files`) |

`H/` u tablicama znači `packages/app/src/host/`. Imena ruta su iz izvatka ugovora `src/client/migration-contracts.generated.json` na bazi.

#### 1. Sažetak

- 67 WEB zadataka nije spojeno: 8 slobodno, 23 u otvorenom PR-u, 36 zadržano.
- 48 ide u valove, 19 ostaje izvan valova (odgođeno, zatvoreno, tuđe ili bez koda; §7).
- **Val 1: 24 retka.** Počinje odmah. 17 otvorenih PR-ova koji se međusobno ne preklapaju, 6 provjera „već zatvoreno” i 1 mali zadatak.
- **Val 2: 18 redaka.** Počinje kad se spoji Val 1. Novi zadaci koji su čekali tuđe putanje ili izvadak, i 4 PR-a koja se preklapaju s Valom 1.
- **Završni niz: 8 zadataka.** Manji od 15 jer su svi ostali već u Valu 1 ili 2. Tri staze redom (izjava, potvrda predaje, naslovi) i tri slobodna zadatka. Ne dopunjavam ga zadacima izvan opsega F4.
- Pravilo „najviše 2 PR-a po valu” iz `PLAN.md` §6 t. 3 ne slaže se s ovim planom. Potvrdu traži §8.
- Nalazi koje treba znati prije početka (§6): **#1037 ruši sistemski test potvrde**, **#957 širi skener zabranjenih izraza na sve `messages.hr.ts`**, `e2e/sistem/README.md` je zastario, 4 zadatka u #2060 čekaju izvadak koji već ima njihove rute.

#### 2. Pravila valova

1. Zadatak je u valu samo ako ne dijeli nijednu datoteku s drugim zadatkom istog vala. Provjereno po popisima datoteka PR-ova; za nove zadatke po očekivanim mapama.
2. Zajedničku datoteku u valu smije dirati samo njezin vlasnik (§3). Ostali čekaju sljedeći val ili traže od vlasnika.
3. Val počinje kad su spojeni PR-ovi na koje čeka (stupac „Čeka”). Pisac prije početka i prije „spreman” usporedi svoj `git diff --name-only` s datotekama otvorenih PR-ova.
4. Jedan zadatak, jedan PR, redovita pravila (Closes, `DAN-xxx`, testovi zeleni, bez tajni, samo izmišljeni podaci).
5. Zadatak čiji je rupa već zatvorena završava s GOTOVO bez koda i dokazom (putanja i test). Ovdje je to samo moja procjena iz koda; pisac je potvrđuje.
6. Spajanje ostaje kroz vlak i „Spoji n”. Dok se potvrdi pravilo iz §8 t. 1, preporučujem vlakove do 6 PR-ova s `ci-ok` na vrhu.

#### 3. Zajedničke datoteke i vlasnici

| Datoteka ili mapa | Tko je dira | Vlasnik / pravilo |
|---|---|---|
| `src/client/migration-contracts.generated.json`, `migration-contract-types.generated.ts`, `migration-contract-vectors.generated.json` (izvadak) | #1045 i #1046 (oba), a trebaju ga i EDI-R07, IZJAVA-V2, IZVADAK-PRILAGODBA, STU-R08, S08-KOD | Val 1: #1045. Val 2: jedan PR izvatka (orkestrator, izvadak-auto). Završni niz: isto, jedan PR. Pisci ne dodaju retke u izvadak; PR koji treba rutu čeka izvadak. |
| `scripts/forbidden-terms/ui-text.ts` | #957 | #957 u Valu 1. Skener postaje strožiji za sve ostale (§6 t. 2). |
| `H/**/messages.hr.ts` (185 datoteka, po jedna po modulu) | svaki zadatak u svojoj mapi | Sukob samo unutar iste mape. Zajednički `packages/app/src/i18n/messages.hr.ts` i `locales/hr.ts` nijedan zadatak u valovima ne treba; ne dirati. |
| `H/Host.tsx`, `H/states/*`, `packages/ui/src/tokens/tokens.css`, `packages/app/app/error.tsx`, `not-found.tsx`, `global-error.tsx`, 5 javnih stranica, 3 `e2e/a11y` specifikacije | 9 dizajnerskih PR-ova | Isti temeljni commit `94ee071` (WEB-DIZ-S-ZAJEDNICKO) u svih 9; blobovi su jednaki onima na bazi (npr. `States.tsx` `f90320be`), pa spajanje ne sukobljava. Ne računam kao preklapanje. Nitko ih dalje ne mijenja do WEB-NASLOVI-SVE. |
| `packages/app/src/routes.ts`, `H/pages.tsx` | #1032 (ako ruta priprema razgovora nije u paketu), WEB-NASLOVI-SVE | Val 1: #1032. Završni niz: NASLOVI-SVE. Nijedan drugi zadatak ne dodaje rutu. |
| `H/teacher/work/pages.tsx` | #1032, PM2-R04 | #1032 prvi (Val 1), PM2-R04 poslije (Val 2). |
| `H/student/work.tsx`, `H/student/work/*`, `H/student/enrol/HostNotice.tsx` | #1031, STU-R08, NASLOVI-SVE | #1031 (Val 1), pa STU-R08, pa NASLOVI-SVE. |
| `src/components/editor/EditorPage.read.ts` | #1031, #1037, #1040 | Tri vala po redu: #1031, #1037, #1040. |
| `H/teacher/ai-declaration/AiDeclarationSection.tsx`, `src/client/declaration*.ts` | #1040, NAS-R04, IZJAVA-V2, EDI-R07 (samo `declaration-attachments.ts`) | Staza izjave: #1040, NAS-R04, IZJAVA-V2. EDI-R07 ne dira `declaration.ts` ni nastavnički dio. |
| `e2e/sistem/*` | #1037 (mora ažurirati), #1040, IZJAVA-V2, NASLOVI-SVE | Po redu: #1037, #1040, IZJAVA-V2, NASLOVI-SVE. `pins.json` samo ako novi zadatak traži noviji server. |
| `src/middleware.ts` | #914 | #914 jedini. |
| `package.json` (korijen, `packages/app`, `src/client`) | nitko | Nijedan zadatak ne treba novu ovisnost. Podizanje `@ductura/contracts` 3.x (PM1-R11) je odgođeno. |
| `src/client/server.ts` | nitko | Ne dirati. |
| `packages/app/test-fakes/viz-*.ts`, `packages/app/e2e/viz/*` | nitko od očekivanih | Ako zadatak dodaje VIZ scenarij, javlja se orkestratoru; jedan vlasnik po valu. |

#### 4. Sistemski e2e (`e2e/sistem`)

Posao `sistem` je u `needs` posla `ci-ok` u `ci.yml`. Okida se na svaki push u bazu, na PR koji dira `packages/app/src/host/editor/`, `e2e/sistem/` ili `playwright.sistem.config.ts`, i na sve što pokreće svaki posao. Testovi traže stvarne naslove, gumbe i tekstove:

| Test | Što čita | Zadaci koji ga mogu slomiti |
|---|---|---|
| `vs1-prijava-spremi-osvjezi` (INT-02) | tekstno polje „Tekst rada”, oznaka spremanja | #1031, #1025, #1033, #1038, PM2-R14, PM2-R15, EDI-R07 (nisko) |
| `zavrsna-predaja-studenta` (INT-03) | „Dalje”, „Predaj rad”, „Spremi izjavu”, kvačica „Potvrđujem izjavu”, dijalog „Predati rad?”, „Prije predaje”, „Predaj potvrđenu verziju V<n>”, naslov izjave razine 1, „Izjava o pomoći je spremljena na poslužitelju.”, „Predano …”, **otisak u grupama po 4**, „Samo za čitanje”, „Potvrđena d. m. gggg.” | **#1037** (skriva otisak), #1040, IZJAVA-V2, S08-KOD, NASLOVI-SVE, #1031 |
| `zavrsni-pregled-nastavnika` (INT-04) | „Brz put”, poveznica na studenta, „Otvori rad”, regija „Sažetak procesa”, obrazac „Novi komentar”, regija „Komentari i prijedlozi”, SHA predanog teksta uspoređen s potvrdom | #911, #1046 (mijenja izvor predane verzije), #1032, PM2-R04 |
| `k4-puni-tok` (PM2-R10) | „Kod kolegija”, „Upiši”, kvačica „Pročitao/la sam obavijest”, „Potvrdi i otvori editor”, „Započni rad”, „Otvori editor”, adrese `/upis`, `/zadatak/<id>`, `/rad/<id>` | #1021, #1031, STU-R08, V17-R01, NASLOVI-SVE |
| `tok-administrator-ustanove` (INT-05) | obrazac na `/ustanova/kolegiji` | NASLOVI-SVE. Nijedan drugi zadatak u valovima ne dira tu stranicu. |
| `editor-val1` (INT-13) | alatna traka „Oblikovanje teksta”, svaki gumb trake, axe na 1250 i 400 px | #1031, #1025, #1033, #1038 |
| `dvije-kartice-odjava` | gumb „Odjava”, dijalog „Odjava”, poveznica „Ductura: Moji zadaci” | NASLOVI-SVE, #1031 |

Pravilo: tko mijenja tekst ili ulogu kontrole koju test čita, ažurira test u istom PR-u i to piše u opisu. Test se ne briše ni ne slabi.

#### 5. Valovi

Stupci svake tablice su četiri tražena odgovora: (1) datoteke, (2) ovisnost o SRV-u i rad na lažnim podacima, (3) sukob sa zajedničkim datotekama, (4) sistemski e2e. Redoslijed redaka je redoslijed spajanja.

##### Val 1: počinje odmah (24 retka)

Vlasnici: izvadak #1045; skener #957; `routes.ts` i `teacher/work/pages.tsx` #1032; `student/work.tsx` i `HostNotice.tsx` #1031; `middleware.ts` #914.

Redoslijed spajanja: #957, #1045, mali PR-ovi (#1034, #1050, #1038, #911, #914), dizajnerski PR-ovi (#1021, #1027, #1029, #1030, #1026, #1028, #1032, #1033, #1025), zadnji #1031 (najveći, 64 datoteke). Provjere „već zatvoreno” i V14-R06 u bilo kojem trenutku.

| # | Zadatak | PR | (1) Datoteke | (2) SRV i lažni podaci | (3) Zajedničke | (4) Sistemski e2e |
|---|---|---|---|---|---|---|
| 1 | F4-MEN-R05 | #957 | `H/editor/mentor/messages.hr.ts`, `H/editor/work/consult/messages.hr.ts`, `scripts/forbidden-terms/ui-text.ts` (+test) | Bez SRV-a | Vlasnik skenera | Okida `sistem`; samo tekstovi, imena kontrola ostaju |
| 2 | F4-MEN-R09 i R10, dio izvatka | #1045 | 4 datoteke izvatka (`src/client/migration-contract*.generated.*`, `contract-reader.test.ts`) | Dodaje `working-style.get/put` (SRV#903) i `notifications.messages-and-slots.list.get` (SRV#862) | Vlasnik izvatka Vala 1 | Ne |
| 3 | F4-PM1-R08 | #1034 | `H/teacher/teaching-team/*`, `src/client/teaching-team.ts` | Rute postoje; lažni podaci da | Nema | Ne |
| 4 | WEB-MEN-LITERATURA-404 | #1050 | `H/editor/sources-mention/required-literature(.test).ts` | Ruta možda ne postoji: tada tiho preskoči panel i PITANJE | Nema | Okida `sistem`; ne dira ništa što test čita |
| 5 | WEB-PM2-R19-PLANER-MONTAZA | #1038 | `H/editor/left/LeftSectionsHost.tsx`, `work-planner-mount.test.ts` | Bez nove rute; lažni podaci da | Nema | Okida `sistem`; lijevi stupac ne smije promijeniti traku ni „Tekst rada” |
| 6 | F4-EDI-R20 | #911 | `H/editor/comments/{CommentsPanel.tsx,messages.hr.ts,step.dom.test.ts}` | Vrste komentara traže ugovor (Q-6); lažni podaci da | Nema | INT-04 koristi „Novi komentar” i „Komentari i prijedlozi”: imena ostaju |
| 7 | F4-V18-22-R04-MW | #914 | `src/middleware.ts`, `src/lib/security/middleware-matcher.test.ts` | Bez SRV-a; zaglavlja provjeriti curlom na `next start` | Jedini vlasnik `middleware.ts` | Ne okida. Kritično (CSP): traži ODOBRENO |
| 8 | WEB-DIZ-S02-S05 | #1021 | `H/student/{courses,enrol,home}/*`, `H/student/enrollment.tsx` | Rute postoje; lažni podaci da | `CoursesPages.tsx` (čeka #1047) | Pokrenuti `k4-puni-tok` (upis) |
| 9 | WEB-DIZ-B-V22 | #1027 | `H/admin/isvu/{IsvuPage.tsx,IsvuRoute.tsx,messages.hr.ts}` | Rute postoje | Nema (OPE-R05 čeka) | Ne |
| 10 | WEB-DIZ-B-V13 | #1029 | `H/slides/{editor,export,submit}/*`, `H/slides/human-time.ts`, `H/teacher/slides/*` | Rute postoje | Nema | Ne |
| 11 | WEB-DIZ-B-V19 | #1030 | `H/student/{peer-review,practice-journal,work-team}/*` i dr. (49 datoteka) | Rute postoje | Nema | Ne |
| 12 | WEB-DIZ-B-V18 | #1026 | `H/student/questionnaire/*`, `H/teacher/{questionnaire,questionnaire-export}/*` | Rute postoje | Nema | Ne |
| 13 | WEB-DIZ-B-V17 | #1028 | `H/admin/work-template/*`, `H/student/rubric/*`, `H/teacher/{comment-bank,rubric,work/rubric}/*` | Rute postoje | Nema | Ne |
| 14 | WEB-DIZ-B-N14 | #1032 | `H/teacher/interview/*`, `H/teacher/work/pages.tsx`, moguće `routes.ts` | Rute postoje | `pages.tsx`, `routes.ts` (čekaju PM2-R04, NASLOVI) | Pokrenuti `zavrsni-pregled-nastavnika` |
| 15 | WEB-DIZ-B-V21 | #1033 | `H/editor/{areas/skeleton,code-block,code-run,formula,rules}/*` | Rute postoje | Nema | Okida `sistem`; traka INT-13 |
| 16 | WEB-DIZ-B-V20 | #1025 | `H/editor/{reading-mode,reading-settings}/*` | Bez SRV-a | Nema | Okida `sistem`; traka INT-13 |
| 17 | WEB-DIZ-B-EDITOR | #1031 | `src/components/editor/*`, `H/student/{work.tsx,work/*,enrol/HostNotice.tsx,notice/*,access-log/*}`, 8 e2e | Rute postoje | `work.tsx`, `HostNotice.tsx`, `EditorPage.read.ts` (čekaju STU-R08, #1037, #1040, NASLOVI) | INT-13, `dvije-kartice-odjava`, `k4-puni-tok` |
| 18 | F4-PM2-R03 | — | Već: `H/teacher/proposals/port.ts` mapira `collaboration.suggestions*` (F4-PM1-R02) | Rute u izvatku | Nema | Ne |
| 19 | F4-PRE-R01 | — | Već: `H/student/submission/submit/timing.ts` čita `student.assignment-late-submission.get` i `student.late-exceptions.get` | Rute u izvatku | Nema | Ne |
| 20 | F4-PM1-R04 | — | Već: `H/editor/work/consult/StudentCriteria.tsx`, `src/client/student-working-criteria.ts` | `student.working-criteria.get` u izvatku | Nema | Ne |
| 21 | F4-V14-R02 | — | Već: `packages/editor-core/src/journal/sheet-saver.ts`, `serverSync/sheet-sync.ts`, `atomic-dexie-journal.sheet.test.ts`. Provjeriti SYNCED uz potpis | Bez nove rute | Nema | Ne |
| 22 | F4-V14-R04 | — | Već montirano: `H/student/submission/sheet/SheetSummary.tsx`, `H/teacher/work/sheet/SheetReview.tsx` | Rute postoje | Nema | Ne |
| 23 | F4-V14-R05 | — | Već: `H/editor/sheet-export/SheetExport.tsx` uvezen u `SheetPage.tsx` | Rute postoje | Nema | Ne |
| 24 | F4-V14-R06 | — | `packages/editor-core/src/sheet/{golden-vectors.json,sheet.test.ts}` | Vektori su bajt-ista kopija iz SRV-a; bez rute | Nema | Ne |

Redci 18 do 23: moja procjena iz koda na `8e35784f`. Pisac provjeri, pa zatvori kao GOTOVO bez koda ili otvori mali PR za ono što fali.

##### Val 2: počinje kad je Val 1 spojen (18 redaka)

Čeka: #1027 (OPE-R05), #1032 (PM2-R04), #1031 (#1035, #1037), #1021 (#1047, V17-R01), #1045 (MEN-R09 i R10 klijent). Ostali zadaci čekaju samo da njihove mape budu slobodne.

Vlasnici: izvadak Vala 2 (redak 1); `e2e/sistem/zavrsna-predaja-studenta.sistem.ts` #1037; `teacher/work/pages.tsx` PM2-R04.

Redoslijed spajanja: izvadak Vala 2, #1046, ostali PR-ovi i novi zadaci u bilo kojem redu, #1037 zajedno sa svojim popravkom sistemskog testa.

| # | Zadatak | PR | (1) Datoteke | (2) SRV i lažni podaci | (3) Zajedničke | (4) Sistemski e2e |
|---|---|---|---|---|---|---|
| 1 | Izvadak Vala 2 | orkestrator | 3 datoteke izvatka | Dodaje: rutu nastavnika za predanu verziju (F4-NAS-R20-SRV, spojen), `teacher.student-accommodation.get` (SRV#888), declaration v2 (F4-EDI-R07-SRV, spojen) | Vlasnik izvatka | Ne |
| 2 | F4-NAS-R20-RUTA | #1046 | `H/teacher/pre-submit/{PreSubmitPanel.tsx,read.ts}`, `H/teacher/n07/ReceiptPage.tsx` (+testovi) | Prelazi s `GET /api/v1/works/{id}/versions/1` na novu rutu; 404 daje postojeću poruku. Njegov dio izvatka preuzima redak 1 | Izvadak (rebase) | INT-04 uspoređuje SHA predanog teksta: pokrenuti |
| 3 | F4-STU-R14 | #1047 | `H/student/courses/{CoursesPages.tsx,model.ts}` (+testovi) | Vrsta rada i mentor već u odgovoru; lažni podaci da | `CoursesPages.tsx` (nakon #1021) | Ne |
| 4 | WEB-DIZ-B-V15-V16 | #1035 | `H/analysis/*`, `H/thesis/*`, `H/admin/thesis-overview/*`, `packages/app/e2e/val16-razlika.spec.ts` | Rute postoje | `val16-razlika.spec.ts` (nakon #1031) | Ne |
| 5 | WEB-DIZ-S08 | #1037 | `H/student/submission/{index.tsx,receipt,steps,submit,summary}/*`, `EditorPage.read.ts` | Rute postoje | `EditorPage.read.ts` (nakon #1031); e2e/sistem | **PAD:** INT-03 traži otisak u grupama po 4. Ažurirati `e2e/sistem/zavrsna-predaja-studenta.sistem.ts` u ovom PR-u |
| 6 | F4-NAS-R16 | — | `H/teacher/n06/*`, `H/teacher/revision/*` | `revisionDueAt` i `work.revision-due.get` su u izvatku, SRV spojen; lažni podaci da | Nema | Ne |
| 7 | F4-PM2-R14 | — | `H/shared/document-history/*`, `H/editor/work-history/*` | `work.imports.get` u izvatku; `fake-port.ts` postoji | Nema | Okida `sistem` |
| 8 | F4-PM2-R15 | — | `H/editor/draft-panel/{DraftPanelHost.tsx,draft-model.ts}`, novi port | `work.plan.get/put` u izvatku; lažni podaci da | Nema | Okida `sistem` |
| 9 | F4-PM1-R07 | — | Nova `H/teacher/course-assistant/`, montaža u `H/teacher/course-aggregate/CourseAggregate.tsx`. Studentsko čitanje već u `H/student/submission/summary/extras.ts` | `teacher.course-assistant.get/put` u izvatku; lažni podaci da | Nema | Ne |
| 10 | WEB-NF7-POSTAVKE-SPOJ | — | `H/admin/faculty-settings/*`. Čitanje je već spojeno; fali spremanje `thesis-settings` s potvrdom | `institution.thesis-settings.get/put`; lažni podaci da | Nema | Ne |
| 11 | WEB-V17-R01-START-SADRZAJ | — | `H/student/start-work/{StartWork.tsx,template.ts,template-port.ts}` | `student.assignment-template.get` postoji. Prvo pročitati zašto je WEB#906 zatvoren | Nema | `k4-puni-tok` traži gumb „Započni rad”: ime ostaje |
| 12 | F4-V14-R03 | — | `packages/app/e2e/sheet-grid.spec.ts.pending`, `sheet-student.spec.ts.pending`: preimenovati u `.spec.ts` i uskladiti | Lažni API iz fixtura | Nema | Ne |
| 13 | F4-OPE-R05 | — | `H/admin/isvu/*`, novi `packages/app/e2e/admin-uvoz-popisa.spec.ts` | `institution.roster-imports.post` i `institution.roster-import-confirm.post` u izvatku; pregled prije potvrde; lažni CSV | `admin/isvu` (nakon #1027) | Ne |
| 14 | F4-PM2-R04 | — | `H/teacher/direct-edit/*`, montaža u `H/teacher/work/pages.tsx`, novi e2e | `work.direct-edit.get/put` u izvatku | `pages.tsx` (nakon #1032) | INT-04: nova regija ne smije mijenjati postojeće oznake |
| 15 | F4-MEN-R09, klijent | — | `H/editor/right/{MentorMount.tsx,mentor-mount.ts,messages.hr.ts}` | `working-style.get/put` iz izvatka #1045 | `MentorMount.tsx` (MEN-R13 poslije) | Okida `sistem` |
| 16 | F4-MEN-R10, klijent | — | `H/shell/notifications/inbox.ts` (+poruke) | `notifications.messages-and-slots.list.get` iz izvatka #1045 | Nema | Ne |
| 17 | F4-EDI-R07 | #1009 | `H/editor/assistant-chat/*`, `src/client/declaration-attachments.ts` | declaration v2 iz izvatka Vala 2; `ai.attachments` | Ne dira `declaration.ts` ni nastavnički dio | Okida `sistem` |
| 18 | WEB-IZVADAK-PRILAGODBA | — | `src/client/work-accommodation.ts` (+test); ukloniti TODO | `teacher.student-accommodation.get` iz izvatka Vala 2; DOM test da se oznake prikazuju | Izvadak (nakon retka 1) | Ne |

##### Završni niz: 8 zadataka, nije val

Manji je od 15 jer ostalo ne postoji u opsegu F4. Zadaci nisu svi neovisni, pa ide u stazama.

| Staza | Redoslijed | Razlog |
|---|---|---|
| Potvrda predaje | #1037 (Val 2), pa #1040, pa S08-KOD | Ista mapa `receipt/`, 21 zajednička datoteka |
| Izjava | #1040, pa NAS-R04, pa IZJAVA-V2 | Svi diraju `teacher/ai-declaration/AiDeclarationSection.tsx` i `declaration*.ts` |
| Slobodni | MEN-R13, STU-R08, V13-R04 | Neovisni jedni o drugima; svaki čeka svoju ovisnost |
| Naslovi | NASLOVI-SVE zadnji i sam | Dira sve stranice, `Host.tsx`, `routes.ts` i sistemski test |

| # | Zadatak | PR | (1) Datoteke | (2) SRV i lažni podaci | (3) Zajedničke | (4) Sistemski e2e |
|---|---|---|---|---|---|---|
| 1 | WEB-DIZ-B-AI-ATT | #1040 | `src/components/predaja/*`, `H/student/submission/{declaration,receipt,steps,submit}/*`, `H/teacher/ai-declaration/AiDeclarationSection.tsx`, `catalog/src/teacher-ai-attachments.tsx`, `EditorPage.read.ts` | Rute postoje | `EditorPage.read.ts` (nakon #1037); `e2e/sistem` | Mijenja `zavrsna-predaja-studenta.sistem.ts`; okida `sistem` |
| 2 | F4-NAS-R04 | — | `H/teacher/ai-declaration/*`, novi `src/client/teacher-declaration-conversation.ts`. Danas `conversations: []` | `teacher.declaration-conversation.get` u izvatku; lažni podaci da (`declaration-fake.ts`) | Nakon #1040 | Ne |
| 3 | WEB-IZJAVA-V2 | — | `src/client/declaration.ts`, `declaration-fake.ts`, `H/student/statement/*`, `H/teacher/ai-declaration/*` | Rute declaration-v2; v1 na serveru ostaje. Test da PUT v2 ne briše `recorded`. SRV-1809 | Nakon NAS-R04; izvadak | INT-03 („Spremi izjavu”): pokrenuti; moguć pomak `pins.json` |
| 4 | WEB-DIZ-S08-KOD | — | `H/student/submission/receipt/*` | Čeka SRV-KOD-POTVRDE i izvadak `student.submission.get` | Nakon #1040; izvadak | INT-03 („Potvrđena d. m. gggg.”) |
| 5 | F4-MEN-R13 | — | `H/editor/right/MentorMount.tsx`, `H/editor/work/consult/ConsultPanel.tsx`. Prvo provjeriti: studentska polovica (`StudentCriteria`) je već spojena | `student.working-criteria.get` u izvatku | Nakon MEN-R09 klijenta | Okida `sistem` |
| 6 | F4-STU-R08 | — | `H/student/enrol/{HostNotice.tsx,messages.hr.ts,model.ts}` | Nova neobavezna polja kolegij i mentor u `student.notice.get` (F4-STU-R08-SRV, još ne spojen); uvjetna rečenica „Razlikuje se od pravila fakulteta”; lažni podaci da jer su polja neobavezna | Nakon #1031; izvadak | `k4-puni-tok`: kvačica i „Potvrdi i otvori editor” ostaju |
| 7 | F4-V13-R04 | — | `e2e/val13-razlika.spec.js` | Traži F4-V13-R01 i R02 na SRV-u (`app.open_student_work` za slajdove); samo na stvarnom stogu | Nema | Ne |
| 8 | WEB-NASLOVI-SVE | — | `H/states/document-title.ts`, `H/Host.tsx`, `routes.ts`, `app/(host)/**/page.tsx`, preimenovanje `H/student/work.tsx` i `H/student/work/index.ts`, `e2e/a11y/document-title.spec.ts`, `e2e/sistem/dvije-kartice-odjava.sistem.ts` | Bez SRV-a | Dira sve zajedničke datoteke: sam, zadnji | `dvije-kartice-odjava`, `k4-puni-tok`, `tok-administrator-ustanove` |

#### 6. Nalazi i nesklad

1. **#1037 ruši INT-03.** Skriva otisak SHA-256 na zaslonu potvrde, a `zavrsna-predaja-studenta.sistem.ts` traži taj otisak u grupama po 4 prije i nakon osvježavanja. Popis datoteka #1037 nema `e2e/sistem/`. #1040 ga mijenja, ali dolazi poslije. Popravak ide u #1037.
2. **#957 širi skener zabranjenih izraza na sve `messages.hr.ts`.** Otvoreni PR-ovi koji su pisani prije mogu pasti na skeneru tek nakon njegova spajanja. Spojiti ga prvog i pokrenuti CI na ostalima.
3. **`e2e/sistem/README.md` se protivi samome sebi.** Jedan odlomak kaže da `sistem` nije u `ci-ok`; `ci.yml` ga ima u `needs` posla `ci-ok`. Vrijedi `ci.yml`. README treba ispraviti zasebnim malim PR-om (nije dio ovog plana).
4. **OPE-R05 i WEB-NF7-UVOZ (OA-10) su isti posao**: uvoz popisa iz CSV-a uz pregled prije potvrde, ista mapa `H/admin/isvu/`. UVOZ čeka primjer izvoza od FPZG-a. Preporuka orkestratoru: jedan zadatak. Pitanje o primjeru je u §8.
5. **Izvadak je u dva otvorena PR-a** (#1045 i #1046). Jedan od njih mora biti rebasean; zato jedan vlasnik izvatka po valu.
6. **Zastarjele blokade u #2060.** Zadržani zadaci PM2-R03, PRE-R01, PM1-R04, V14-R02, V14-R04 i V14-R05 čekaju „preklapanje s V13/V14” ili „isto kao spojeni zadatak”, a kod već sadrži rješenje (Val 1, redci 18 do 23). NAS-R04, NAS-R16, PM2-R14 i PM2-R15 čekaju izvadak, a izvadak na bazi već ima `teacher.declaration-conversation.get`, `revisionDueAt`, `work.imports.get` i `work.plan.get/put`.
7. **Zaključavanja putanja koja se ne slažu s mojim preklapanjima** (po očekivanim datotekama; pisac provjerava):

| Zadatak | Čeka (u #2060) | Moja procjena |
|---|---|---|
| F4-PM1-R07 | putanje: F4-NAS-R20-RUTA (#1046) | Nema zajedničkih datoteka; nepotrebno |
| F4-PM2-R04 | putanje: WEB-DIZ-B-V19 (#1030) | Stvarno preklapanje je s #1032 (`teacher/work/pages.tsx`) |
| WEB-V17-R01 | putanje: WEB-MEN-LITERATURA-404 (#1050) | Nema zajedničkih datoteka osim testa `card.test.ts` u #1021 |
| WEB-NF7-POSTAVKE-SPOJ | WEB-NF7-UVOZ | Različite mape (`faculty-settings` i `isvu`); nepotrebno |
| WEB-IZJAVA-V2 | putanje: F4-MEN-R05 (#957) | #957 dira samo poruke i skener; stvarno preklapanje je #1040 i NAS-R04 |
| F4-OPE-R05 | putanje: WEB-DIZ-B-V22 (#1027) | Točno (`admin/isvu`) |

8. Okidanje `sistem`: u Valu 1 ga okidaju #911, #957, #1025, #1033, #1038 i #1050 (mapa `host/editor/`); u Valu 2 PM2-R14, PM2-R15, MEN-R09 klijent i EDI-R07. Svaki push u bazu ga okida u svakom slučaju. Pokretanje 24 PR-a odjednom opterećuje CI i RAM; preporuka je pokretati pisce u grupama, a broj istodobnih sesija određuje orkestrator.

#### 7. Izvan valova (19 zadataka)

| Zadatak | Razlog |
|---|---|
| F4-EDI-R13, F4-OPE-R02, F4-V18-22-R04, WEB-E2E-OTPORNOST, REGRESIJA-BAZE-WEB | Zatvoreno ili spojeno po #2060 (R04 se zatvara spajanjem #914) |
| F4-V18-22-R08 | Zatvoreno odlukom PG-10: nema izvoza u ISVU. U `routes.ts` ostaje „pending” stranica `isvu-ocjene`; orkestrator odlučuje hoće li se ukloniti |
| F4-EDI-R01, F4-V18-22-R03, F4-V18-22-R10 | Odgođeno nakon pilota: shema v4 ne ide u pilot (odluka orkestratora 27. 11.) |
| F4-PM1-R12B | Čeka prijelaz studentskog dokaznog puta na v4 (kritičan put, ODOBRENO) |
| F4-PM2-R05 | Klijent `postViaApi` postoji, ali `uploadImage` nije montiran u uređivač; slika traži v4 (§5.2 dokumenta). Vjerojatno odgođeno s EDI-R01; orkestrator potvrđuje |
| F4-PM2-R09 | Odgođeno: primjena AI prijedloga (M9.6) dolazi nakon F4 |
| F4-PM2-R21 | Odgođeno nakon pilota (OAuth Microsoft i Google) |
| F4-PM1-R11 | Bez contracts 3.x prije pilota (odluka 26. 11.); oznaku objavljuje Daniel |
| NF5-Q4-RITAM-PREGLED | Zadržano (anketa C13): ne prije 15. 1. 2027. |
| WEB-NF7-UVOZ | Čeka primjer izvoza od FPZG-a; vidi §6 t. 4 |
| F4-PR-WEB | Radi orkestrator (PR grane u `main`, „Spoji n”) |
| INT-34, INT-35 | Provjere na stvarnom stogu bez koda; ne dijele datoteke s valovima |

#### 8. Za Daniela

Samo odluke koje planer ne smije donijeti.

| # | Odluka | Što je blokirano | Opcije |
|---|---|---|---|
| 1 | Vrijedi li pravilo „valovi od najviše 2 PR-a” (`PLAN.md` §6 t. 3) ili ga zamjenjuju valovi od 15 do 25 zadataka? Vlak već spaja i desetke PR-ova odjednom (npr. #942). | Cijeli plan | (a) valovi kao ovdje, vlakovi do 6 PR-ova; (b) staro pravilo, pa 2 PR-a po valu |
| 2 | Kad ide WEB-NASLOVI-SVE u odnosu na zamrzavanje grane za F4? Dira sve stranice i sistemske testove. | Završni niz | (a) prije F4 PR-a, ako je `sistem` zelen; (b) poslije F4 |
| 3 | Smije li F4-OPE-R05 (uvoz CSV-a) krenuti na izmišljenom CSV-u prije primjera izvoza od FPZG-a (OA-10)? Ruta na SRV-u postoji; format može biti drugačiji. | OPE-R05, a time i WEB-NF7-UVOZ | (a) da, uz pregled prije potvrde i izmišljene podatke; (b) čekati primjer |
| 4 | Tko potvrđuje tekstove označene „nacrt” u dizajnerskim zadacima (komentari Ductus#2059 c.7214951129 i c.7215579050)? Zadaci traže potvrdu prije ugradnje. | 13 dizajnerskih PR-ova, S08-KOD | (a) Daniel; (b) orkestrator po vlastitoj procjeni |
| 5 | Odobrenje promjene CSP-a u #914 (`src/middleware.ts`, okvir `/app/code-run`). Sigurnosno osjetljivo. | #914 | ODOBRENO ili izmjena |

#### 9. Što nisam provjerio

- Nisam pokretao kod, testove ni CI. Sve su tvrdnje iz čitanja koda na `8e35784f`, popisa datoteka PR-ova i teksta #2060.
- Popisi datoteka novih zadataka su očekivani. Pisac ih provjerava prije početka (§2 t. 3).
- Procjene „već zatvoreno” (Val 1, redci 18 do 23) nisu dokaz zatvaranja.
- Nisam čitao punu specifikaciju dizajna (c.7214951129, c.7215579050) ni stanje SRV zadataka osim onoga što piše u #2060 i izvatku.
- Nisam provjeravao jesu li SRV rute u izvatku jednake onima na SRV-u u ovom trenutku.

<!-- prenijeto iz PLAN-SKRIPTE-AUTOMATIZACIJA-TOKENI-2026-12-29.md -->

### Plan skripti i automatizacije za uštedu tokena

> Pravilo od 29.12.2026.: zadaci nemaju datumske rokove, radi se po redoslijedu, prioritetu, ovisnostima i valovima. Vanjski rokovi natječaja, konferencija i HZZ-a ostaju.

Datum: 29.12.2026.
Izvor: MASTER-5-OPERATIVNI-RED-ZADATAKA.md, 467 zadataka, 126 u prvom valu, 217 u drugom valu, 124 poslije.

Cilj: model ne radi mehanički posao. Skripta skuplja, broji, uspoređuje i provjerava. Model dobiva samo sažetak i sporne slučajeve.

#### Pravilo

1. Determinističko prvo, Python ili Node skripta, bez modela.
2. Jeftin model samo za čišćenje i razvrstavanje, Haiku low.
3. Jak model samo za odluku, plan i recenziju kritičnog.
4. Svaka skripta ima ulaz, izlaz JSON ili Markdown, test i zapis verzije.
5. Skripta nikad ne spaja PR, ne šalje mail, ne briše i ne mijenja produkciju sama.

#### Skripte po području

##### 1. Operativni red i napredak

| Skripta | Radi | Ulaz | Izlaz | Ušteda | Rizik |
|---|---|---|---|---|---|
| red-parse.py | Raščlanjuje operativni red u zadatke | Markdown tablice | JSON zadataka | Model ne čita 637 redaka svaki put | Promjena oblika tablice, test oblika |
| red-status.py | Spaja zadatke s PR stanjem | JSON zadataka, GitHub API | Stanje po valu, blokade | Nema ručnog pregleda 467 zadataka | GitHub ograničenje upita, predmemorija |
| red-duplikati.py | Nalazi preklapanja C16, C23, DPIA i slično | JSON zadataka | Popis parova | Nema dvostrukog rada | Lažni par, čovjek potvrđuje |
| red-dnevni.py | Dnevni popis po sesiji i modelu | JSON, datum | Markdown po sesiji | Orkestrator ne slaže ručno | Kriv rok, izvor je red |

##### 2. GitHub i PR valovi

| Skripta | Radi | Ulaz | Izlaz | Ušteda | Rizik |
|---|---|---|---|---|---|
| pr-stanje.mjs | Otvoreni PR, CI, sukobi, recenzije | Repozitoriji | Sažetak valova | Model vidi samo crvene i blokirane | Token pristupa, samo čitanje |
| pr-diff-sazetak.mjs | Datoteke, redci, područja u PR-u | Broj PR-a | Kratak sažetak | Recenzija ne čita cijeli diff | Sažetak sakrije bitno, kritično čita cijelo |
| pr-ovisnosti.py | Redoslijed server prije klijenta | PR popis, ugovor | Graf ovisnosti | Nema ručnog slaganja valova | Kriva ovisnost, provjera ugovora |
| ci-uzrok.mjs | Iz CI loga izvlači test i assertion | Log | Jedan uzrok po padu | Model ne čita tisuće redaka loga | Log nedostupan, javiti pošteno |

##### 3. Staging i dokaz

| Skripta | Radi | Ulaz | Izlaz | Ušteda | Rizik |
|---|---|---|---|---|---|
| staging-sha.mjs | SHA weba i servera na stagingu | Staging adrese | SHA par i vrijeme | Nema nagađanja koja je verzija | Staging ne izlaže SHA, dodati endpoint |
| dokaz-paket.py | Slaže dokaz zadatka | SHA, testovi, slike | Markdown dokaz | Svaki zadatak isti oblik | Slika nije dokaz sama, treba test |
| e2e-izbor.mjs | Bira E2E testove po promijenjenim datotekama | Diff | Popis testova | Ne vrti se sve svaki put | Propušten test, noćni puni prolaz |
| mobilno-snimke.mjs | Snimke na 390, 768, 1440 | Rute | Slike i popis preljeva | Daniel ne traži ručno | Sintetički podaci samo |

##### 4. Editor, Replay i evidencija

| Skripta | Radi | Ulaz | Izlaz | Ušteda | Rizik |
|---|---|---|---|---|---|
| replay-vjernost.py | Rekonstrukcija jednaka snimci | Zlatni logovi | Prolaz ili prva razlika | Model ne uspoređuje logove | Zlatni log zastario, verzija |
| log-rupe.py | Rupe, duplikati, redoslijed događaja | Log | Popis rupa | Mehanička provjera bez modela | Nepotpuna evidencija nije krivnja |
| performanse.mjs | Otvaranje i unos na velikom radu | Ogledni rad | Medijan i P95 | Brojke bez ručnog mjerenja | Uređaj mijenja brojku, zapisati uređaj |
| pristupacnost.mjs | axe provjera ruta | Rute | Kritični nalazi | Model vidi samo kritično | Automatska provjera nije cijela pristupačnost |

##### 5. Citiranje, Lekta i činjenice

| Skripta | Radi | Ulaz | Izlaz | Ušteda | Rizik |
|---|---|---|---|---|---|
| citatnice.py | Citatnice prema literaturi | Rad | Nedostaje, necitirano, kriv oblik | 60 posto provjere bez modela | Pravila fakulteta kao paket |
| referenca-dohvat.py | Crossref, OpenAlex, Hrčak provjera | Referenca | Postoji, detalji, povlačenje | Jeftin dohvat, predmemorija | Hrčak 2 sekunde, NC izvan komercijalnog |
| tablice-provjera.py | Zbrojevi, postoci, indeksi, p vrijednosti | Tablice rada | Krive brojke | Računanje bez modela | Zaokruživanje, prag tolerancije |
| tvrdnje-izvlacenje.py | Rečenice s brojkama i citatom | Rad | Popis tvrdnji za jak model | Jak model vidi samo sporno | Izvlačenje propusti tvrdnju |

##### 6. Dokumenti, mapa i registar

| Skripta | Radi | Ulaz | Izlaz | Ušteda | Rizik |
|---|---|---|---|---|---|
| dokumenti-indeks.py | Indeks Ductura dokumenata | Mapa datoteka | README i mapa podaci | Nema ručnog upisivanja | Duplikati, provjera poveznica |
| poveznice-provjera.py | Mrtve poveznice u dokumentima | Markdown | Popis mrtvih | Mehanički | Vanjska stranica privremeno pala |
| registar-usporedba.py | Sheet prema lokalnom popisu | Izvoz Sheet | Razlike | Model ne čita cijeli registar | Osobni podaci, samo lokalno |
| mail-sažetak.py | Novi odgovori po pošiljatelju | Gmail pretraga | Popis novih | Bez čitanja svega | Ne šalje ništa, samo popis |

##### 7. Trošak i tokeni

| Skripta | Radi | Ulaz | Izlaz | Ušteda | Rizik |
|---|---|---|---|---|---|
| tokeni-izvjestaj.py | Tokeni po sesiji, modelu, zadatku | Zapisi sesija | Tablica troška | Vidi se gdje curi | Zapisi nepotpuni, označiti |
| kontekst-sazetak.py | Sažima duge dokumente u kartice | Dokument | Kartica s poveznicom na izvor | Model ne čita sve svaki put | Sažetak izgubi detalj, izvor ostaje |
| predmemorija-dohvata.py | Keš Crossref, GitHub, web | Upit | Odgovor iz keša | Nema ponovnog dohvata | Zastario podatak, rok keša |

#### Redoslijed gradnje

1. Tjedan u prvom valu: red-parse, red-status, pr-stanje, ci-uzrok, staging-sha, dokaz-paket. Najveća ušteda odmah, operativni red i PR valovi.
2. Do drugi val: replay-vjernost, log-rupe, citatnice, referenca-dohvat, tablice-provjera, mobilno-snimke, pristupacnost.
3. Poslije: tvrdnje-izvlacenje s jakim modelom samo za sporno, tokeni-izvjestaj, registar i mail sažeci.

#### Mjerenje uštede

Svaka skripta bilježi koliko je redaka, PR-ova ili referenci obradila i koliko je spornih poslala modelu. Cilj: model vidi najviše 10 posto stavki, ostalo prolazi deterministički ili pada s jasnim razlogom.

#### Što skripta ne radi

Ne odlučuje o cijeni, pravu, slanju, spajanju kritičnog PR-a, ocjeni studenta ni sumnji. To ostaje Daniel, mentor i jak model kao recenzija, s dokazom skripte uz odluku.

### Razrada koja ostaje u svojim dokumentima

Ovi dokumenti nisu zamijenjeni ovim planom; njihovi zadaci i zaključci čitaju se u njima.

- [Staging: konfiguracija (nacrt)](../STAGING-KONFIG.md). Poglavlja: Odluke na kojima se temelji; Adrese; Institution_server (Render); Institution_front_web_chrome (Vercel); Preloader (Vercel); Aplication_server; AI pomoćnik; Podaci; Što radi Daniel (D3); Što ovaj dokument ne radi.
- [Produkcijska infrastruktura Ducture (ductura.org)](../PRODUKCIJA-INFRA.md). Poglavlja: 1. Sažetak i cilj; 2. Komponente; 3. Baze: sigurnosne kopije i povrat u točku (PITR); 4. Trošak; 5. Redoslijed postavljanja; 6. Blokade i otvorena pitanja; 7. Razlike staging i produkcija.
- [Pogon prije pilota: proba povrata baze i rollbacka (PRIJEDLOG)](../POGON-PROBA-POVRATA.md). Poglavlja: Zašto; Faza L: lokalno, prije staginga; Faza S: staging (nakon P-STAGING); Faza M: mjesečno; Predloženi zadaci (otvara orkestrator nakon F4); Odluke koje čekaju Daniela.
- [Prepoznavanje pisanja programom u editoru (PRIJEDLOG, nakon F4)](../PISANJE-PROGRAMOM.md). Poglavlja: 1. Cilj; 2. Granice koje plan poštuje; 3. Što postoji danas; 4. Signali; 5. Što se ne može prepoznati (iskreno); 6. Koraci (nakon F4); 7. Odluke (Daniel, 29. 11. 2026., prihvaćene preporuke iz odjeljka 13); 8. Pravila po signalu (razrada za WEB modul `signals`); 9. Nacrt ugovora `input_signals` (za Poslužitelja, kritično); 10. Tekstovi prikaza; 11. Testovi; 12. Nacrt DPIA (za D-260 t. 5); 13. Odbačeno i preporuke za odluke.
- [Ductura workflow, skripte, modeli i efforti](../WORKFLOW-SKRIPTE-MODELI-2026-12-29.md). Poglavlja: 1. Glavno pravilo; 2. Modeli i efforti; 3. Životni ciklus zadatka; 4. Valovi bez datuma; 5. Skripte; 6. Redoslijed gradnje skripti; 7. Sesije i paralelnost; 8. Kvaliteta i sigurnost; 9. Mjerenje; 10. Što se ne automatizira; Zadatak; Pitanja na koja moraš odgovoriti; Kriteriji prijedloga; Izlaz.
- [Programski jezici za Ducturu](../istrazivanja/PROGRAMSKI-JEZICI-DUCTURA-2026-12-29.md). Poglavlja: Kratka odluka; Kako čitati brzinu; Ocjene; Blood; Rust; Rattle; TypeScript; Node; Bun; Deno; Go; Python; Zig; C++; Java; Kotlin; C#; Elixir; Gleam; OCaml; Haskell; Swift; Dart; Gdje koji jezik ima smisla u Ducturi; Cijena prebacivanja; Pravilo za buduće odluke; Konačna preporuka; Izvori.
- [Test svih programskih jezika za Ducturu](../istrazivanja/TEST-BLOOD-RATTLE-2026-12-29.md). Poglavlja: Zaključak; Kako je mjereno; Rezultati, medijan u milisekundama; Što se vidi; Verzije, gradnja i veličina; Greške i problemi tijekom testa; Odluka za Ducturu.

## Prihvat po poslu

- Tehnička provjera: svaka stavka A01–A10 ima dokaz na stvarnom stogu, otvoreno je zapisano.
- Povrat i rollback: proba izvedena lokalno pa na probnom okruženju, s izmjerenim trajanjem i gubitkom podataka.
- CI: `ci-ok` zelen na točnoj glavi; nestabilan test popravlja se, ne preskače.

## Glavni rizici

- Proba povrata ostaje na papiru pa se pokaže neizvediva kad je potrebna.
- Dva kataloga zadataka (PLAN-MIGRACIJE i ovaj plan) razilaze se; §12 PLAN.md određuje prednost.
- Zastarjele oznake statusa u izvorima navode na ponovljen rad.

## Otvoreno (odlučuje Daniel)

1. Kada i s kojim opsegom podići probno i produkcijsko okruženje te prihvatiti njihov trošak.
2. Prijedlog prepoznavanja pisanja programom: kreće li poslije F4.

## Izvori koje ovaj plan zamjenjuje

- `docs/plan/MASTER-5-DIO-1-40-STAVKI.md`
- `docs/plan/FAZA3-A01-A10.md`
- `docs/plan/valovi-f4-srv.md`
- `docs/plan/valovi-f4-web.md`
- `docs/plan/PLAN-SKRIPTE-AUTOMATIZACIJA-TOKENI-2026-12-29.md`

`docs/plan/PLAN-MIGRACIJE.md` ostaje (ovise testovi i skripte). Dokumenti pod »Razrada koja ostaje u svojim dokumentima« ostaju. `docs/contracts/work-plan-v1.md`, kartice i `docs/nalazi/` u repozitorijima poslužitelja i weba ostaju kao ugovor i dokaz.
