# Master 5, dio 1: 40 nužnih stavki i A01 do A10 do 15.1.2027.

Temelj: [PLAN.md](PLAN.md), u koji je uključen Master 5.0, spojen u ductura/.github PR #336. Rekonstrukcija 40 stavki odobrena je 29.12.2026. kao novi službeni popis, stari popis od 24.11.2026. ne vrijedi. Ovaj dokument ne širi opseg, razrađuje izvedbu do tehničke kontrolne točke.

Kriterij prolaza u petak 15.1.2027.: aktualan ci-ok na zamrznutoj kombinaciji, V1 i V2 formalno zatvoreni, A01 do A10 deset od deset na stvarnom stogu, 40 od 40 stavki potvrđenih, nula poznatih P0 u nužnom toku, predaja, mentorstvo i oporavak potvrđeni, preostale blokade zapisane. Ako kriterij ne prođe, zapisuje se točno što ne prolazi. Rok se ne pomiče tiho i opseg se ne smanjuje bez Danielove odluke.

Pravila rada: jedan vlasnik kritičnog modula, najviše dva PR-a po integracijskom valu, server i ugovor prije ovisnog klijenta, neovisan pregled kritičnih promjena na točnom SHA, pregled nije automatsko spajanje, bez slabljenja testova, bez ručnog mijenjanja generiranih SHA vrijednosti, samo sintetički podaci, staging smoke koji samo čita nije dokaz pisanja i predaje. Spojeno nije prihvaćeno, prihvaćeno traži dokaz stvarnog ponašanja.

Stanje na početku, 29.12.2026.: potvrđeno ili osnovni prolaz 6 od 40, kod u mainu bez staging potvrde 8, zeleni PR-ovi čekaju pregled 5 grupa, djelomično 9, otvoreno ili crveno 11, nepoznato P-D1 do P-D8 kao jedna stavka. V2 je izvršno prošao 29.12., run 52527456104, VS-1 13/13, scenariji 5/5, dokaz je draft PR web #3850.

Sesije: S01 orkestracija i red, S02 vizualni editor i mobilno, S03 jezgra editora, S04 server, API i identiteti, S05 podaci, revizije i oporavak, S06 UX, S07 tokovi, izvori i mentorstvo, S08 arhitektura i neovisni pregled, S09 privatnost i sigurnost, S10 sistemski testovi, S11 vizualni QA i pristupačnost, S12 Replay i vjerodostojnost.

## Kalendar po danima

- 30.12.2026. do 2.1.2027. konsolidacija: V1 upis, V2 dokazni PR pregled, popis 40 s vlasnicima, val 1 pregled, dijagnoza crvenih #3845, #3838, #3843, #3777, P-D1 do P-D8 odluka o zamjeni stavkama 13 do 20.
- 3.1. do 5.1. pouzdanost jezgre: OS-1, V5, FAK-14-SRV, očuvanje rada, R-194 i R-203, val 2 i val 3 pregled.
- 6.1. do 7.1. tok A01 do A06 na aktualnom stogu, R-73 i R-61, poruke predaje, val 4 pregled.
- 8.1. do 10.1. A07 do A10, mentorstvo, WEB-NUZ potvrde na sintetičkoj ustanovi, val 5 i val 6 pregled.
- 11.1. do 12.1. staging E2E, povrat podataka, mobilni tok, pristupačnost, zatvaranje crvenih ili zapis blokade.
- 13.1. zamrzavanje kombinacije verzija, samo nužni popravci.
- 14.1. generalna proba A01 do A10, neovisan pregled, Danielova provjera na mobitelu.
- 15.1. kontrolna točka: zapis SHA, dokaza, prolaza i blokada, odluka ide li se prema probi 22.2.

## Popis 40 stavki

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

## A01 do A10, sažetak prihvata

A01 ulaz, A02 ustanova, A03 prijava, A04 ovlasti, A05 pisanje i sinkronizacija, A06 restart, A07 prekid i potvrda, A08 predaja točne verzije, A09 izolacija, A10 odjava i privatnost. Svaki scenarij prolazi na istoj zamrznutoj kombinaciji verzija, s istim sintetičkim podacima, i svaki ima zapis SHA, okruženja i rezultata. Povijesni prolaz na staroj kombinaciji ne vrijedi kao aktualni dokaz.

## Najveći rizici do 15.1.

1. Gubitak ili oštećenje studentskog rada, stavke 7, 9, 13, 14, 16.
2. Pogrešna predana revizija, stavke 10, 20, 23, 24.
3. Neistinita evidencija Replaya, stavke 17, 18, 30, 35.
4. Izolacija i identitet, stavke 6, 11, 12, 15.
5. Crveni PR-ovi bez dijagnoze, stavke 37, 38, 39.
6. Blagdanski kapacitet i previše paralelnih izmjena, mjera najviše dva PR-a po valu.
7. Nepoznata stavka 31 bez Danielove odluke do 2.1.
8. Pravno i zamjenik kasne, C16 narudžba i C23 imenovanje do 15.1., priprema postoji, ništa poslano bez Daniela.

## Izlaz 15.1.2027.

Jedan zapis: kombinacija SHA, ci-ok, V1, V2, A01 do A10 rezultat po scenariju, 40 stavki rezultat po stavci, P0 popis, blokade s vlasnikom i rokom, odluka o probi 22.2. i sljedećih 20 poslova. Bez jednog ukupnog postotka dovršenosti.

## Stavka 31, zamjena i podsjetnik orkestratoru
P-D1 do P-D8 nemaju nazive u GitHubu. Zamjenjuju se stavkama 13 do 20: OS-1 odbijeno slanje, V5 kompatibilnost, FAK-14-SRV identitet, očuvanje rada, R-194 i R-203, R-73 i R-61, povrat podataka, dosljednost poruka predaje.
Podsjetnik za orkestratora S01: istražiti u lokalnim izvorima _analiza/nalog-2411/02c i _raspored/red.json što su P-D1 do P-D8 izvorno značili, javiti Danielu nalaz i ne vraćati ih u popis bez Danielove odluke.
