# Postupak u slučaju povrede osobnih podataka (čl. 33. i 34. GDPR-a): predložak

> **PREDLOŽAK, nije pravni savjet ni pravno mišljenje.** Opisuje kako operater usluge Ductura, kao izvršitelj obrade, postupa kad otkrije povredu osobnih podataka i što dostavlja fakultetu kao voditelju obrade. Polja **[UPIŠI]** popunjavaju Daniel ili fakultet. Polja **[PRAVNIK]** čekaju pravno mišljenje. Tekst opisuje što sustav radi prema repozitoriju i `docs/ductus`, i ne obećava ništa što nije izgrađeno. Bez osobnih podataka, ključeva i adresa baza.
>
> Verzija: **[UPIŠI: broj verzije]** · Datum: **[UPIŠI]** · Stanje činjenica o sustavu: 11. 12. 2026. · Odgovorna osoba (operater): **[UPIŠI: ime i uloga]** · Kontakt fakulteta: **[UPIŠI: ime i uloga]**
>
> Namjena: evidencija za Srce i fakultete (Daniel, 10. 12. 2026.). Veze: ugovor o obradi `docs/pravno/ugovor-o-obradi-dpa.md` (čl. 5.), ulaz za DPIA `docs/pravno/dpia-ulaz-za-fakultet.md`, politika privatnosti `docs/pravno/politika-privatnosti.md`, operativni postupak „Incident” u `docs/ductus/OPERATIONS.md`, sigurnosni plan `docs/ductus/SECURITY.md`, otvorena pitanja `docs/ductus/privacy/05-otvorena-pitanja.md` (t. 12).

## 0. Kako se koristi

- Fakultet je predloženi voditelj obrade, operater izvršitelj (D-29, **[PRAVNIK]** potvrđuje). Zato operater **obavještava fakultet**, a fakultet odlučuje o prijavi nadzornom tijelu (AZOP) i o obavijesti ispitanicima.
- Svaka tvrdnja o sustavu ima oznaku stanja: **izgrađeno** (kod postoji u repozitoriju), **planirano** (samo u dokumentima), **odluka** (ODLUČENO) ili **prijedlog** (PRIJEDLOG, nije odlučeno).
- Koraci u odjeljku 3. su **prijedlog** operatera dok ih ne potvrde Daniel i fakultet. Dopunjuju opći postupak „Incident” iz `docs/ductus/OPERATIONS.md` i ne mijenjaju ga. Ako se razlikuju, vrijedi potpisani ugovor o obradi.
- Postupak vrijedi tek kad sustav obrađuje stvarne podatke. Pilot sa stvarnim studentima ne počinje prije dovršene DPIA i pravnog mišljenja (D-143, D-55). Do tada se radi samo s izmišljenim podacima.
- **Tehničke pojedinosti sigurnosnih nalaza** vode se u privatnom repozitoriju operatera. Nikad ne idu u javne repozitorije, issue ni u ovaj dokument (`docs/ductus/OPERATIONS.md` „Incident”, korak 1). U javni zapis ide samo interni broj nalaza i status (`docs/ductus/SECURITY.md` §7).

## 1. Što je povreda

Povreda osobnih podataka je kršenje sigurnosti koje dovodi do slučajnog ili nezakonitog uništenja, gubitka, izmjene, neovlaštenog otkrivanja ili pristupa osobnim podacima (čl. 4. t. 12. GDPR-a).

| Vrsta | Primjer u Ducturi (bez pojedinosti nalaza) |
| --- | --- |
| Povjerljivost | Osoba vidi tuđi rad, komentar ili zapis izvan svog odnosa (kolegij, zadatak, mentorstvo) |
| Cjelovitost | Rad, evidencija nastanka ili potvrda predaje izmijenjeni su bez ovlasti |
| Dostupnost | Rad ili evidencija trajno su izgubljeni ili dulje nedostupni |

Sumnja je dovoljna za pokretanje postupka. Je li događaj povreda u smislu GDPR-a, u dvojbi ocjenjuju fakultet i DPO, a ne operater sam **[PRAVNIK]**.

## 2. Uloge i kontakti

| Uloga | Tko | Kontakt | Stanje |
| --- | --- | --- | --- |
| Odgovorna osoba operatera (vodi postupak i zapis) | **[UPIŠI: ime i uloga]** | **[UPIŠI: telefon, e-pošta]** | vlasnik vodi tehničke kvarove i zapis incidenta (D-69, `OPERATIONS.md` „Nositelji”) |
| Zamjenik kod operatera | **[UPIŠI: ime i uloga]** | **[UPIŠI: telefon, e-pošta]** | **[UPIŠI]** |
| Kontakt operatera za zaštitu podataka | **[UPIŠI]** | **[UPIŠI]** | **[UPIŠI]** |
| Osoba fakulteta koja prima obavijest o povredi | **[UPIŠI: ime i uloga]** | **[UPIŠI: telefon, e-pošta]** | otvoreno (`05-otvorena-pitanja.md` t. 12) |
| Službenik za zaštitu podataka fakulteta (DPO) | **[UPIŠI: ime]** | **[UPIŠI: telefon, e-pošta]** | imenuje fakultet (`OPERATIONS.md` „Nositelji”) |
| Osoba koja prijavljuje povredu AZOP-u | **[UPIŠI: ime i uloga]** | **[UPIŠI]** | otvoreno (Q-13 u `OPERATIONS.md`) |
| Osoba koja smije zaustaviti pilot | **[UPIŠI: ime i uloga]** | **[UPIŠI]** | prijedlog (`OPERATIONS.md` „STOP”) |
| Rezervni kanal ako e-pošta ne radi | **[UPIŠI: telefon ili drugi kanal]** | | **[UPIŠI]** |

## 3. Postupak

### 3.1 Otkrivanje

Izvori iz kojih operater može saznati za povredu:

| Izvor | Stanje |
| --- | --- |
| Prijava korisnika gumbom „Prijavi problem” (zatvoren popis polja, bez sadržaja rada; D-69) | izgrađeno na poslužitelju; poziv iz sučelja **[UPIŠI: stanje]** (`docs/ops/NADZOR-PRIJEDLOG.md` §2) |
| Zapis pristupa radu (tko je kada otvorio rad) | izgrađeno (upis) |
| Revizijski trag radnji operatera | dijelom izgrađeno: odbijen pristup operatorskoj ruti se bilježi; trag samih radnji planirano |
| Strukturirani zapisi poslužitelja s ID-om zahtjeva, bez teksta rada i osobnih podataka | izgrađeno |
| Provjera zdravlja i spremnosti poslužitelja | izgrađeno |
| Automatska upozorenja (pad, porast grešaka, neuspjeh kopije) | ne postoji; prijedlog, alat nije odabran (`docs/ops/NADZOR-PRIJEDLOG.md`) |
| Hvatanje grešaka u pregledniku | ne postoji; prijedlog |
| Sigurnosni pregledi koda i nalazi u privatnom repozitoriju operatera | odluka (postupak u `SECURITY.md` §7) |
| Obavijest podizvršitelja o povredi kod njega | ovisi o ugovorima; dobavljači nisu ugovoreni **[UPIŠI: rokovi iz ugovora s podizvršiteljima]** |
| Obavijest fakulteta, Srca ili treće osobe | **[UPIŠI: adresa za prijave]** |

Izvor oznaka „izgrađeno” za zapise, ID zahtjeva, zdravlje i prijavu problema: `docs/ops/NADZOR-PRIJEDLOG.md` §2 (stanje koda 26. 11. 2026.); za revizijski trag operatera: kod poslužitelja na glavnoj grani 11. 12. 2026.; za zapis pristupa: `dpia-ulaz-za-fakultet.md` §1.4 i §2. Stanje prije upotrebe: **[UPIŠI: SHA i datum zadnje provjere]**.

Koraci:

1. Tko uoči sumnju, odmah javlja odgovornoj osobi operatera (odjeljak 2.). Ne čeka potvrdu.
2. Odgovorna osoba otvara zapis incidenta s brojem i vremenom (UTC). Upisuje i **vrijeme saznanja**, od kojeg teče rok iz 3.3. Što se smatra saznanjem: **[PRAVNIK: što se smatra saznanjem]**.
3. Zapis se vodi na nejavnom mjestu **[UPIŠI: gdje]**. U javni repozitorij ide samo broj.

### 3.2 Procjena i zaustavljanje štete

1. **Zaustavi.** Ograniči štetu: gašenje ili povrat po postupcima „Gašenje” i „Povrat” (`OPERATIONS.md` „Incident”, korak 6). Ostale dostupne radnje (npr. ograničenje pristupa): **[UPIŠI: dostupne radnje]**. Radi odgovorna osoba operatera. U pilotu, ako je događaj okidač STOP-a (neovlašten pristup, gubitak rada, lažan status), odlučuje osoba koja smije zaustaviti pilot (`OPERATIONS.md` „STOP”).
2. **Sačuvaj dokaze.** Ne briši zapise ni zahvaćene podatke. Zabilježi izdanje (commit SHA) na kojem se događaj dogodio.
3. **Utvrdi opseg** bez otvaranja sadržaja radova. Operater po pravilu ne vidi sadržaj studentskog rada (D-172). Opseg se utvrđuje iz zapisa pristupa, zapisa odbijenih operatorskih zahtjeva i brojeva; trag samih operatorskih radnji je planiran.
4. **Odgovori na pitanja procjene:**

| Pitanje | Odgovor |
| --- | --- |
| Što se dogodilo i kada (početak, kraj, otkrivanje)? | **[UPIŠI]** |
| Koja je vrsta povrede (povjerljivost, cjelovitost, dostupnost)? | **[UPIŠI]** |
| Koje kategorije podataka (identitet, članstvo, tekst rada, evidencija, komentari, zapis pristupa…)? | **[UPIŠI]** |
| Koje kategorije ispitanika (studenti, nastavnici i mentori, osoblje) i približan broj? | **[UPIŠI]** |
| Približan broj zapisa? | **[UPIŠI]** |
| Mogu li u zahvaćenom slobodnom tekstu biti posebne kategorije ili podaci trećih osoba? | **[UPIŠI]** |
| Koje su ustanove zahvaćene? | **[UPIŠI]** |
| Traje li povreda i je li uzrok uklonjen? | **[UPIŠI]** |
| Je li uključen podizvršitelj? | **[UPIŠI]** |

5. Procjenu rizika za prava i slobode ispitanika donosi **fakultet uz DPO**. Operater daje činjenice i svoje mišljenje, ne zaključak.

### 3.3 Obavijest voditelju (čl. 33. st. 2.)

1. Operater obavještava fakultet **bez nepotrebne odgode**, a najkasnije u roku od **24 sata** od saznanja. **Stanje: prijedlog.** Rok određuje ugovor o obradi (čl. 5., polje je ondje prazno: „24 ili 48 sati”); vrijedi rok koji se upiše u potpisani ugovor **[UPIŠI: ugovoreni rok]**.
2. Obavijest ide osobi fakulteta iz odjeljka 2. i DPO-u, kanalom **[UPIŠI: e-pošta i telefon]**. Usmena obavijest potvrđuje se pisano isti dan.
3. Obavijest se šalje i kad svi podaci još nisu poznati. Ostatak se dostavlja postupno, čim je poznat (čl. 33. st. 4.; ugovor čl. 5.).
4. Obavijest ne sadrži osobne podatke ispitanika ni tehničke pojedinosti ranjivosti. Popis zahvaćenih osoba fakultet dobiva zasebnim, zaštićenim kanalom **[UPIŠI: kanal]**.
5. Ako je zahvaćeno više ustanova, svaka dobiva vlastitu obavijest, samo o svojim podacima.
6. Vrijeme slanja upisuje se u evidenciju (odjeljak 5.).

### 3.4 Podaci koje fakultet treba za prijavu AZOP-u (čl. 33. st. 3.)

Fakultet prijavljuje povredu AZOP-u najkasnije 72 sata nakon što je za nju saznao, osim ako nije vjerojatno da će povreda prouzročiti rizik za prava i slobode pojedinaca (čl. 33. st. 1.). Kad za fakultet počinje teći rok od 72 sata **[PRAVNIK]**. Operater dostavlja:

| Čl. 33. st. 3. | Što fakultet treba | Što dostavlja operater |
| --- | --- | --- |
| (a) | Priroda povrede; kategorije i približan broj ispitanika; kategorije i približan broj zapisa | Odgovori iz tablice u 3.2; vrijeme početka, kraja i otkrivanja; zahvaćeni dio usluge |
| (b) | Ime i kontakt DPO-a ili druge kontaktne točke | Kontakt operatera za dodatna pitanja (odjeljak 2.); DPO-a navodi fakultet |
| (c) | Vjerojatne posljedice povrede | Opis onoga što je neovlaštena osoba mogla vidjeti, izmijeniti ili što je izgubljeno; jesu li podaci bili šifrirani ili nečitljivi **[UPIŠI: po slučaju]** |
| (d) | Poduzete ili predložene mjere, uključujući ublažavanje štete | Mjere zaustavljanja, ispravak, stanje kopija i povrata, preporuke fakultetu |

Dodatno, na zahtjev: uzrok (kad je utvrđen), uključeni podizvršitelji, je li bilo prijenosa izvan EU-a, razlog kašnjenja ako je obavijest fakultetu kasnila.

Odluku fakulteta o prijavi (prijavljeno ili nije, s razlogom i datumom) operater upisuje u svoju evidenciju kad je fakultet javi.

### 3.5 Obavijest ispitanicima (čl. 34.)

- Ispitanike obavještava **fakultet**, bez nepotrebne odgode, kad je vjerojatno da će povreda prouzročiti **visok rizik** za njihova prava i slobode. O tome i o iznimkama iz čl. 34. st. 3. odlučuje fakultet uz DPO **[PRAVNIK]**.
- Obavijest ispitanicima je odgovornost fakulteta, uz pomoć operatera (ugovor čl. 5.). Operater ih ne obavještava sam, osim po dokumentiranoj uputi fakulteta (ugovor čl. 4. t. a)).

Operater fakultetu dostavlja:

1. Popis zahvaćenih računa po ustanovi, zaštićenim kanalom (ne u ovoj evidenciji).
2. Opis prirode povrede jasnim i jednostavnim jezikom (čl. 34. st. 2.).
3. Vjerojatne posljedice i poduzete mjere (čl. 33. st. 3. t. (c) i (d)).
4. Preporuke za ispitanike **[UPIŠI: po slučaju]**. Lozinke korisnika Ductura ne vodi; prijava je samo preko AAI@EduHr (ugovor čl. 1.4.), pa promjenu lozinke može preporučiti samo matična ustanova.
5. Tehničku pomoć pri slanju: obavijest u aplikaciji **[UPIŠI: stanje, izgrađeno ili planirano]**; e-poštu šalje fakultet svojim kanalima, jer Ductura ne preuzima e-poštu korisnika (`dpia-ulaz-za-fakultet.md` §1.3).

### 3.6 Obavijest Srcu (AAI@EduHr)

Pravila certificiranja AAI@EduHr traže objavljenu politiku privatnosti i godišnje certificiranje. Točan tekst Pravilnika (v1.3.1) nije potvrđen. Postoji li obveza obavijestiti Srce o povredi ili sigurnosnom incidentu, u kojem roku i kojim kanalom: **[UPIŠI/PRAVNIK: potvrditi]**. Kontakt Srca: **[UPIŠI]**.

### 3.7 Oporavak i zatvaranje

1. Ukloni uzrok. Ispravak ide kao novo izdanje redovnim putem pregleda (`OPERATIONS.md` „Incident”, korak 7); pojedinosti nalaza ostaju u privatnom repozitoriju operatera.
2. Ako treba povrat podataka: postupak „Povrat” u `OPERATIONS.md`. Alat za šifriranu kopiju baze i vraćanje je izgrađen; redovito pokretanje i proba povrata na stvarnoj kopiji su **planirano**. Dok proba ne prođe, povrat iz kopije nije dokazan.
3. Dostavi fakultetu završno izvješće: uzrok, opseg, mjere, što se mijenja da se ne ponovi. Rok: **[UPIŠI]**.
4. Ponovno pokretanje nakon STOP-a: prema `OPERATIONS.md` „STOP” (prijedlog: traži fakultet i operatera te zapis incidenta).
5. Upiši u evidenciju datum zatvaranja. Zapis se zatvara tek kad je fakultet potvrdio primitak završnog izvješća.
6. Ako povreda mijenja procjenu rizika, fakultet ažurira DPIA (`dpia-ulaz-za-fakultet.md`).

## 4. Rokovi na jednom mjestu

| Radnja | Tko | Rok | Stanje |
| --- | --- | --- | --- |
| Otvaranje zapisa incidenta | operater | odmah po sumnji | prijedlog |
| Obavijest fakultetu | operater | bez nepotrebne odgode, najkasnije 24 h od saznanja | prijedlog; ugovor čl. 5. **[UPIŠI: ugovoreni rok]** |
| Dopune obavijesti | operater | postupno, čim su podaci poznati | ugovor čl. 5. |
| Prijava AZOP-u | fakultet | 72 h od saznanja voditelja (čl. 33. st. 1.) | GDPR; nositelj otvoren (Q-13) |
| Obavijest ispitanicima | fakultet | bez nepotrebne odgode, kod visokog rizika (čl. 34.) | GDPR |
| Obavijest Srcu | **[UPIŠI/PRAVNIK: potvrditi]** | **[UPIŠI/PRAVNIK: potvrditi]** | nepotvrđeno |
| Završno izvješće fakultetu | operater | **[UPIŠI]** | **[UPIŠI]** |

## 5. Evidencija povreda (čl. 33. st. 5.)

- Voditelj dokumentira **svaku** povredu: činjenice, posljedice i poduzete mjere, i onu koju nije prijavio AZOP-u (čl. 33. st. 5.). To je dužnost fakulteta.
- Operater vodi vlastitu evidenciju svih povreda i sumnji, kao pomoć fakultetu (čl. 28. st. 3. t. (f); ugovor čl. 4. t. f)). Vodi li je operater i u ime fakulteta: **[PRAVNIK]**.
- Upisuje se i događaj za koji se utvrdi da nije povreda, s razlogom.
- **Popunjena evidencija nikad se ne vodi u ovoj datoteci ni u ovom repozitoriju**, jer je repozitorij javan. Tablica ispod je samo predložak koji se kopira na nejavno mjesto.
- Evidencija **ne sadrži** osobne podatke, sadržaj rada, AAI identifikatore ni tehničke pojedinosti ranjivosti. Za pojedinosti upućuje samo na interni broj nalaza u privatnom repozitoriju operatera.
- Mjesto vođenja: **[UPIŠI: nejavno mjesto]**. Rok čuvanja evidencije: **[UPIŠI/PRAVNIK]**. Fakultet dobiva izvod za svoje podatke na zahtjev i kod provjere iz čl. 8. ugovora.

### Predložak evidencije

| Broj | Datum i vrijeme otkrivanja (UTC) | Opis bez osobnih podataka | Vrsta (povjerljivost, cjelovitost, dostupnost) | Kategorije i približan broj ispitanika | Kategorije i približan broj zapisa | Posljedice | Mjere (poduzete i predložene) | Obavijest voditelju (kada, kome) | Odluka voditelja o prijavi AZOP-u (da/ne, datum, razlog) | Obavijest ispitanicima (da/ne, datum) | Interni broj nalaza | Zatvoreno (datum) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | | | | | | |
| | | | | | | | | | | | | |
| | | | | | | | | | | | | |
| | | | | | | | | | | | | |
| | | | | | | | | | | | | |

## 6. Predložak obavijesti voditelju

> **Predmet:** Obavijest o povredi osobnih podataka, broj **[UPIŠI: broj iz evidencije]**
>
> 1. Vrijeme saznanja (UTC): **[UPIŠI]**. Vrijeme događaja, ako je poznato: **[UPIŠI]**.
> 2. Opis povrede i vrsta: **[UPIŠI]**.
> 3. Kategorije i približan broj ispitanika: **[UPIŠI]**.
> 4. Kategorije i približan broj zapisa: **[UPIŠI]**.
> 5. Vjerojatne posljedice: **[UPIŠI]**.
> 6. Poduzete i predložene mjere: **[UPIŠI]**.
> 7. Što još nije poznato i kada slijedi dopuna: **[UPIŠI]**.
> 8. Kontakt operatera: **[UPIŠI: ime, uloga, telefon, e-pošta]**.

## 7. Usklađenost i izvori

- GDPR: čl. 4. t. 12., čl. 28. st. 3. t. (f), čl. 33. i čl. 34.
- AZOP: Odluka KLASA 004-04/18-01/01 od 21. 12. 2018. (azop.hr), točke 1, 7 i 10, uzima se u obzir pri obradi u visokom obrazovanju. Doslovni tekst točaka nije preslikan u repozitorij (`dpia-ulaz-za-fakultet.md` §5). Obrazac i kanal prijave povrede AZOP-u: **[UPIŠI: provjeriti na azop.hr]**.
- Odluke: D-29 (uloge voditelja i izvršitelja), D-69 (podrška i tehnički kvarovi), D-172 (operater ne vidi sadržaj radova), D-143 i D-55 (DPIA i pravno mišljenje prije stvarnih studenata).
- Dokumenti: `docs/pravno/ugovor-o-obradi-dpa.md` čl. 5., `docs/ductus/OPERATIONS.md` („Nositelji”, „Incident”, „STOP”, „Povrat”), `docs/ductus/SECURITY.md` §7, `docs/ops/NADZOR-PRIJEDLOG.md` §2, `docs/ductus/privacy/05-otvorena-pitanja.md` t. 12.

## 8. Otvoreno prije upotrebe

| Stavka | Tko | Stanje |
| --- | --- | --- |
| Rok obavijesti fakultetu (prijedlog 24 h) i upis u ugovor čl. 5. | Daniel, fakultet | **[UPIŠI]** |
| Osobe i kontakti iz odjeljka 2. | Daniel, fakultet | **[UPIŠI]** |
| Tko prijavljuje AZOP-u (Q-13) i tko prima obavijest (t. 12) | fakultet | **[UPIŠI]** |
| Obveza obavijesti Srcu prema pravilima AAI@EduHr | Daniel, Srce | **[UPIŠI/PRAVNIK: potvrditi]** |
| Tumačenje „saznanja” i početka rokova | pravnik | **[PRAVNIK]** |
| Vodi li operater evidenciju i u ime fakulteta; rok čuvanja | pravnik | **[PRAVNIK]** |
| Mjesto vođenja evidencije i zapisa incidenta | Daniel | **[UPIŠI]** |
| Rokovi obavijesti u ugovorima s podizvršiteljima | Daniel | **[UPIŠI]** |
| Automatska upozorenja (ne postoje; prijedlog) i kopije s probom povrata (alat izgrađen; redovito pokretanje i proba planirano) | operater | **[UPIŠI: stanje]** |
| Proba ovog postupka prije pilota (vježba s izmišljenim podacima) | operater, fakultet | **[UPIŠI: datum]** |
