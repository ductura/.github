# Korpus uloga rečenica (RAZ-1)

Javni korpus za učenje modela uloga rečenica iz [plana](../plan/RAZUMIJEVANJE-RADA-ML.md) (§4.1, §6.1 i §6.5). U njemu nema nijednog studentskog rada.

## Što je unutra

| Datoteka | Sadržaj |
| --- | --- |
| [`izvori.jsonl`](izvori.jsonl) | Radovi s Hrčka: jedan redak po radu, s poveznicom, DOI-jem, časopisom, naslovom, licencom i hrvatskim sažetkom |
| [`izmisljeno.json`](izmisljeno.json) | Izmišljeni ulomci s oznakama koje su dane pri pisanju; služe za oznake koje su u sažecima rijetke |
| [`recenice.jsonl`](recenice.jsonl) | Sve rečenice s rasponom u kodnim točkama, slabom oznakom i pravilom koje ju je dalo |
| [`uzorak-500.jsonl`](uzorak-500.jsonl) | Stalni slučajni uzorak od 500 rečenica s Hrčka, s rečenicom prije i poslije, za ljudsku provjeru |
| `provjera-500.jsonl` | Ispitni skup modela iz RAZ-3: oznake koje je uzorku slijepo dao neovisni agent (odluka 18. 12. 2026.). Prvi glasač usklađenog skupa |
| [`drugi-500.jsonl`](drugi-500.jsonl) | Slijepe oznake cijelog uzorka koje je dao drugi agent, drugog modela; drugi glasač usklađenog skupa |
| [`presuda-500.jsonl`](presuda-500.jsonl) | Presude trećeg slijepog agenta za 225 rečenica u kojima se `provjera-500` i drugi agent ne slažu |
| [`ispitni-500.jsonl`](ispitni-500.jsonl) | Usklađeni ispitni skup: složna oznaka dvaju glasača ili presuda trećeg agenta (`scripts/korpus/uskladi.mjs`). Kad postoji, `agreement.mjs` mjeri prema njemu |
| [`predprovjera-agent-500.jsonl`](predprovjera-agent-500.jsonl) | Slijepe oznake istog uzorka koje je dao prvi agent. Samo procjena: prema njoj su odabrane postavke učenja RAZ-3, pa nikad ne postaje ispitni skup |
| [`casopisi.json`](casopisi.json) | Časopisi s Hrčka koji objavljuju hrvatske sažetke pod CC BY ili CC0, iz jednokratnog pregleda |
| [`OZNAKE.md`](OZNAKE.md) | Upute za oznake i za provjeru uzorka |

Brojke ovog izdanja su u odjeljku „Stanje”.

## Izvori i licence

- **Samo CC BY (bilo koja verzija) ili CC0.** Licenca se čita iz polja `oaire:licenseCondition` svakog zapisa na Hrčku (OAI-PMH, format `oai_openaire`). Zapis s licencom NC, ND ili SA, „InCopyright” ili bez licence ne ulazi. Kad tekst licence i URI nisu isti, vrijedi URI. To je uže od plana §6.1, koji dopušta i CC BY-SA; suženje je iz naloga RAZ-1.
- **Samo sažetak, i samo hrvatski** (`dc:description xml:lang="hrv"`). Puni tekst rada se ne preuzima.
- **Samo istraživački tipovi:** izvorni i pregledni rad, izlaganje sa skupa. Prikaz slučaja ne ulazi jer opisuje osobu.
- **Bez studentskih časopisa:** časopis čiji naziv sadrži „student” ne ulazi. Popis je ručno pregledan (odjeljak „Stanje”).
- **Atribucija:** svaki redak `izvori.jsonl` nosi poveznicu na stranicu rada na Hrčku, DOI kad postoji, naslov, časopis i licencu. Imena autora se ne prepisuju: CC BY 4.0 (odjeljak 3(a)(2)) dopušta da se atribucija ispuni poveznicom na izvor koji ih navodi. Tako korpus ne nosi osobne podatke koji mu ne trebaju.
- **Izmišljeni ulomci** nisu iz stvarnih radova, a imena u njihovim navodima su izmišljena.

## Kako se gradi

```sh
node scripts/korpus/survey.mjs --from 2021-01-01 --min 3          # jednom: koji časopisi
node scripts/korpus/harvest.mjs --from 2021-01-01 --po-casopisu 20 # sažeci, najviše 20 po časopisu
node scripts/korpus/build.mjs                                       # rečenice, slabe oznake, uzorak
```

Preuzimanje šalje jedan zahtjev odjednom, sa stankom, i čeka kad Hrčak vrati 429. `build.mjs` je determinističan: iz istih izvora daje iste datoteke, a test `scripts/korpus/data.test.mjs` to provjerava.

Rečenice se dijele istim pravilima kao `server/text-analysis` u Institution_serveru (RAZ-2). Testovi u `scripts/korpus/korpus.test.mjs` ponavljaju poslužiteljske slučajeve. Promjena pravila ide u oba repozitorija.

## Slabe oznake i provjera

1. Pravila sa signalnim izrazima (`scripts/korpus/rules.mjs`) daju prvu oznaku svakoj rečenici s Hrčka. Rečenica bez signala dobiva `tvrdnja_bez_izvora`, a kraća od četiri riječi `ostalo`. Pravilo koje je dalo oznaku zapisano je uz nju.
2. Neovisni agent slijepo označava uzorak prema [OZNAKE.md](OZNAKE.md) i piše `provjera-500.jsonl` (odluka 18. 12. 2026.). Ne vidi pravila, prijedloge, predprovjeru ni model. Te oznake su ispitni skup: na njima se ne uči niti se prema njima ugađaju pravila ili postavke učenja. `check.mjs` ostaje za čovjeka koji želi provjeriti dio uzorka.
   Usklađeni ispitni skup (RAZ-ISPITNI-USKLADEN, orkestrator 18. 12. 2026., Ductus#2074, opcija B): `ispitni-500.jsonl` (`scripts/korpus/uskladi.mjs`). Glasaju `provjera-500.jsonl` i drugi slijepi agent drugog modela (`drugi-500.jsonl`): gdje se slažu (275 rečenica), ta oznaka vrijedi; gdje se razlikuju (225), presuđuje treći slijepi agent (`presuda-500.jsonl`). Svaki agent radio je u svježem kontekstu i vidio samo rečenice s rečenicom prije i poslije te OZNAKE.md, nikad tuđu oznaku, pravila ni model. Treći je vidio samo sporne rečenice. Predprovjera ne glasa: prvi pokušaj s njom kao glasačem dao je skup gotovo jednak njoj (treći agent presudio je u njezinu korist u 203 od 218 slučajeva), a prema njoj su odabrane postavke učenja RAZ-3. Glasači su određeni prije ikakvog rezultata i ne biraju se naknadno prema rezultatu.
3. Model iz RAZ-3 uči na slabim oznakama i izmišljenim primjerima (sve u `recenice.jsonl` osim rečenica iz uzorka), a zatim za svaku rečenicu uzorka zapiše svoju oznaku u datoteku redaka `{"id", "oznaka"}`.
4. `node scripts/korpus/agreement.mjs --oznake <datoteka>` usporedi te oznake s ispitnim skupom. Model se pušta tek kad je cijeli uzorak označen, kappa barem 0,7 i F1 glavnih oznaka barem 0,75 (plan §6.5, odluka 18. 12. 2026.). Bez `--oznake` alat mjeri pravila, kao polaznu točku.

## Stanje

Izdanje 18. 12. 2026. (RAZ-1-KORPUS):

| Što | Broj |
| --- | --- |
| Radova s Hrčka | 614, iz 94 časopisa; najviše 7 po časopisu, objavljeni od 2021. |
| Licence | CC BY bez navedene verzije 378, CC BY 4.0 236; CC0 nijedan |
| Rečenica | 4.478: 4.372 iz sažetaka i 106 izmišljenih |
| Slabe oznake | `tvrdnja_bez_izvora` 2.683, `metoda` 495, `teza` 493, `rezultat` 427, `zakljucak` 156, `ostalo` 126, `ogranicenje` 45, `tvrdnja_s_izvorom` 32, `definicija` 21 |
| Isključeni časopisi | Bioznalac, Filozofski savjetnik, Geografski horizont (razlozi u `casopisi.json`) |
| Isključeni radovi | 12 čiji je „hrvatski” sažetak na engleskom ili njemačkom, ili je samo prikaz knjige |

**Procjena agenta (nije ljudska provjera).** Agent je slijepo označio uzorak, ne vidjevši pravila ni prijedloge. Slaganje pravila s njim: kappa 0,33; F1 `teza` 0,48, `metoda` 0,50, `rezultat` 0,40, `zakljucak` 0,29. Pravila su prilično precizna (P 0,55–0,73), ali propuštaju većinu rečenica (R 0,20–0,45): njih 181 od 500 ostaje na zadanoj `tvrdnja_bez_izvora`, a agent ih vidi kao rezultat, tezu, metodu ili zaključak. Prag iz §6.5 (kappa 0,7, F1 0,75) s ovim pravilima nije dostižan.

Što iz toga slijedi (odluka vlasnika 18. 12. 2026.):

1. Pravila se ne ugađaju do praga. Prag iz §6.5 mjeri model iz RAZ-3, a ljudske oznake uzorka su njegov ispitni skup.
2. Ispitni skup označavaju neovisni slijepi agenti, ne čovjek (odluka od 18. 12. 2026., kasnije istog dana); danas je to usklađeni skup `ispitni-500.jsonl`. Prema uzorku se ništa ne ugađa, ni pravila ni model.
**Usklađeni ispitni skup (opcija B).** Kappa po parovima: `provjera-500` i drugi agent 0,44; drugi agent i predprovjera 0,81; `provjera-500` i predprovjera 0,46. Usklađeni skup prema `provjera-500` 0,50, prema drugom agentu 0,85. Treći agent presudio je 24 puta uz `provjera-500`, 164 puta uz drugog agenta i 37 puta uz nijednog. `provjera-500` dakle odstupa od dvaju neovisnih agenata, pa je kappa 0,44 između glasača donja procjena gornje granice za model, ne strop. Usklađeni skup je i blizu predprovjere (kappa 0,93), prema kojoj su odabrane postavke RAZ-3; to treba imati na umu kad se čita mjerenje modela. Odluku o eventualnoj zamjeni `provjera-500` orkestrator donosi nakon PR-a, na ovim podacima. Ulazi agenata (sha256): svih 500 rečenica `c2585cef…e6b067`, sporne rečenice `49b148fd…b4bda5`, OZNAKE.md `6ec63176…0c9c6f`. Pravila prema usklađenom skupu: kappa 0,33; F1 `teza` 0,47, `metoda` 0,49, `rezultat` 0,41, `zakljucak` 0,26.

3. Dijeljenje lomi rečenicu iza godine u zagradi („(1851.”) i iza kratice autora vrste („C. K. Schneider).”). Ista pravila ima `server/text-analysis`, pa se popravak radi u oba repozitorija zajedno.
