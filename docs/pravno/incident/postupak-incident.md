# Postupak za sigurnosni incident: paket za fakultet

> **PREDLOŽAK, nije pravni savjet ni pravno mišljenje.** Kratki, samostalan postupak koji fakultet dobiva u paketu dokumenata: kako fakultet prijavljuje incident operateru, tko što radi, koji rokovi teku (obavijest fakultetu, prijava AZOP-u u 72 sata prema čl. 33. GDPR-a), predložak obavijesti fakultetu i zapis incidenta. Polja **[UPIŠI]** popunjavaju Daniel ili fakultet, polja **[PRAVNIK]** čekaju pravno mišljenje. Bez osobnih podataka, tajni i adresa baza; svi primjeri su izmišljeni.
>
> Verzija: **[UPIŠI]** · Datum: **[UPIŠI]** · Stanje činjenica o sustavu: 19. 12. 2026.

## 0. Odnos prema postojećim dokumentima

- Ovaj dokument je sažetak za fakultet. **Detaljan postupak za povredu osobnih podataka** (procjena, podaci za AZOP, obavijest ispitanicima, obavijest Srcu, oporavak) je u [`postupak-povreda-podataka.md`](../postupak-povreda-podataka.md). U sukobu vrijedi on, a ovaj se ispravlja.
- Rok i obveze operatera prema fakultetu određuje ugovor o obradi ([`ugovor-o-obradi-dpa.md`](../ugovor-o-obradi-dpa.md), čl. 5.). Vrijedi rok upisan u potpisani ugovor.
- Fakultet je predloženi voditelj obrade, operater izvršitelj (D-29, **[PRAVNIK]** potvrđuje). Operater **obavještava fakultet**; fakultet odlučuje o prijavi AZOP-u i o obavijesti ispitanicima.
- Postupak vrijedi tek kad sustav obrađuje stvarne podatke (D-143, D-55). Do tada se vježba samo s izmišljenim podacima.
- Tehničke pojedinosti sigurnosnih nalaza nikad ne idu u javni repozitorij, issue, ni u e-poštu fakultetu; vode se u privatnom repozitoriju operatera, a u zapis ide samo interni broj nalaza.

## 1. Što je incident

Sigurnosni incident je svaki događaj ili sumnja da je ugrožena povjerljivost, cjelovitost ili dostupnost rada, evidencije nastanka rada, potvrde predaje ili računa korisnika. Samo dio incidenata je povreda osobnih podataka (čl. 4. t. 12. GDPR-a); to ocjenjuju fakultet i DPO **[PRAVNIK]**. **Sumnja je dovoljna za prijavu**, ne čeka se potvrda.

Primjeri (izmišljeni): student vidi tuđi rad izvan svojeg kolegija; rad ili potvrda predaje izmijenjeni bez ovlasti; rad trajno nestao; dulje nedostupnost pred rokom predaje.

## 2. Kanal prijave

| Smjer | Kanal | Napomena |
| --- | --- | --- |
| Fakultet → operater (prijava incidenta) | **[UPIŠI: adresa e-pošte za prijave]** i, za hitno, **[UPIŠI: telefon]** | Telefonska prijava potvrđuje se pisano isti dan. Adresa je zasebna i prati se i izvan radnog vremena **[UPIŠI: tko prati]** |
| Korisnik → operater | Gumb „Prijavi problem” (zatvoren popis polja, bez sadržaja rada; D-69) | Poziv iz sučelja **[UPIŠI: stanje]**. Prijava ide do odgovorne osobe operatera |
| Operater → fakultet (obavijest o povredi) | **[UPIŠI: e-pošta osobe i DPO-a]** i telefon | Popis zahvaćenih osoba nikad e-poštom; zaštićeni kanal **[UPIŠI]** |
| Rezervni kanal (e-pošta ne radi) | **[UPIŠI]** | |

U prijavi **ne navodi** osobne podatke, sadržaj rada ni lozinke. Dovoljno je: što se dogodilo, kada je uočeno, koji kolegij ili dio usluge, tko je uočio i kako ga se može dobiti.

## 3. Uloge

| Uloga | Tko | Što radi |
| --- | --- | --- |
| Odgovorna osoba operatera | **[UPIŠI: ime i uloga]** | Prima prijavu, otvara zapis, zaustavlja štetu, obavještava fakultet, vodi zapis do zatvaranja |
| Zamjenik operatera | **[UPIŠI]** | Preuzima kad odgovorne osobe nema u roku od **[UPIŠI: sati]** |
| Osoba fakulteta koja prima obavijest | **[UPIŠI]** | Potvrđuje primitak, vodi odluku fakulteta |
| Službenik za zaštitu podataka (DPO) fakulteta | **[UPIŠI]** | Procjenjuje rizik, savjetuje o prijavi AZOP-u i obavijesti ispitanicima |
| Osoba koja prijavljuje AZOP-u | **[UPIŠI]** (Q-13) | Podnosi prijavu u ime fakulteta |
| Osoba koja smije zaustaviti pilot | **[UPIŠI]** | Odlučuje o STOP-u (`docs/ductus/OPERATIONS.md`) |

Operater po pravilu ne vidi sadržaj studentskog rada (D-172), pa ne otvara radove radi utvrđivanja opsega; opseg se utvrđuje iz zapisa pristupa i brojeva.

## 4. Slijed i rokovi

| Korak | Tko | Rok | Stanje |
| --- | --- | --- | --- |
| 1. Prijava operateru | tko je uočio | odmah po sumnji | prijedlog |
| 2. Otvaranje zapisa, upis vremena saznanja (UTC) | operater | odmah | prijedlog |
| 3. Zaustavljanje štete, čuvanje dokaza (ne brisati zapise) | operater | bez odgode | prijedlog |
| 4. Obavijest fakultetu (i kad podaci nisu potpuni) | operater | bez nepotrebne odgode, **najkasnije 24 h** od saznanja | prijedlog; ugovor čl. 5. **[UPIŠI: ugovoreni rok]** |
| 5. Dopune obavijesti | operater | čim su podaci poznati (čl. 33. st. 4.) | ugovor čl. 5. |
| 6. Procjena rizika za ispitanike | fakultet uz DPO | odmah po obavijesti | **[PRAVNIK]** |
| 7. Prijava AZOP-u | fakultet | **72 h** od saznanja voditelja (čl. 33. st. 1.); bez prijave samo ako nije vjerojatan rizik | GDPR; početak roka za fakultet **[PRAVNIK]** |
| 8. Obavijest ispitanicima | fakultet | bez nepotrebne odgode, uz visok rizik (čl. 34.) | GDPR |
| 9. Završno izvješće fakultetu | operater | **[UPIŠI]** | **[UPIŠI]** |
| 10. Zatvaranje zapisa | operater | kad fakultet potvrdi primitak izvješća | prijedlog |

**Sat od 72 sata** za AZOP teče od trenutka kad je voditelj (fakultet) saznao za povredu. Zato je obavijest fakultetu u roku od 24 h bitna: fakultetu ostaje barem 48 h za procjenu i prijavu. Tko i kada se smatra da je „saznao”: **[PRAVNIK]**. Ako prijava AZOP-u kasni, uz nju ide razlog kašnjenja (čl. 33. st. 1.).

## 5. Predložak obavijesti fakultetu

> **Predmet:** Obavijest o sigurnosnom incidentu / povredi osobnih podataka, broj **[UPIŠI: broj iz zapisa]**
>
> 1. Vrijeme saznanja operatera (UTC): **[UPIŠI]**. Vrijeme događaja, ako je poznato: **[UPIŠI]**.
> 2. Što se dogodilo i vrsta (povjerljivost, cjelovitost, dostupnost): **[UPIŠI]**.
> 3. Zahvaćen dio usluge i ustanove: **[UPIŠI]**.
> 4. Kategorije i približan broj ispitanika te zapisa: **[UPIŠI]**.
> 5. Vjerojatne posljedice: **[UPIŠI]**.
> 6. Poduzete i predložene mjere (zaustavljanje, ispravak, stanje kopija): **[UPIŠI]**.
> 7. Što još nije poznato i kada slijedi dopuna: **[UPIŠI]**.
> 8. Popis zahvaćenih osoba šaljemo zasebno, zaštićenim kanalom: **[UPIŠI: da/ne, kanal]**.
> 9. Kontakt operatera za dodatna pitanja: **[UPIŠI: ime, uloga, telefon, e-pošta]**.
>
> Obavijest ne sadrži osobne podatke ni tehničke pojedinosti ranjivosti. Molimo potvrdu primitka na ovu poruku.

Što fakultet treba za prijavu AZOP-u (čl. 33. st. 3. t. a–d) i obavijest ispitanicima: odjeljci 3.4 i 3.5 u [`postupak-povreda-podataka.md`](../postupak-povreda-podataka.md).

## 6. Zapis incidenta

Zapis vodi operater **na nejavnom mjestu** **[UPIŠI: gdje]**. **Popunjeni zapis nikad ne ide u ovaj repozitorij**, jer je javan; ovdje je samo predložak. Zapis ne sadrži osobne podatke, sadržaj rada ni AAI identifikatore; za pojedinosti upućuje na interni broj nalaza. Upisuje se i događaj koji se pokaže da nije povreda, s razlogom.

| Polje | Sadržaj |
| --- | --- |
| Broj zapisa | **[UPIŠI]** |
| Vrijeme saznanja (UTC) | **[UPIŠI]** |
| Tko je prijavio i kojim kanalom | **[UPIŠI: uloga, ne ime]** |
| Opis bez osobnih podataka | **[UPIŠI]** |
| Vrsta | povjerljivost / cjelovitost / dostupnost |
| Kategorije i približan broj ispitanika | **[UPIŠI]** |
| Kategorije i približan broj zapisa | **[UPIŠI]** |
| Posljedice | **[UPIŠI]** |
| Mjere (poduzete i predložene), izdanje (SHA) na kojem se dogodilo | **[UPIŠI]** |
| Obavijest fakultetu (vrijeme slanja UTC, kome, potvrda primitka) | **[UPIŠI]** |
| Odluka fakulteta o prijavi AZOP-u (da/ne, datum, razlog) | **[UPIŠI]** |
| Obavijest ispitanicima (da/ne, datum) | **[UPIŠI]** |
| Obavijest Srcu | **[UPIŠI/PRAVNIK: potvrditi]** |
| Interni broj nalaza | **[UPIŠI]** |
| Završno izvješće (datum), zatvoreno (datum) | **[UPIŠI]** |

Rok čuvanja zapisa: **[UPIŠI/PRAVNIK]**. Fakultet dobiva izvod za svoje podatke na zahtjev (čl. 33. st. 5.; ugovor čl. 4. t. f)).

## 7. Otvoreno prije upotrebe

| Stavka | Tko |
| --- | --- |
| Ugovoreni rok obavijesti fakultetu (prijedlog 24 h) | Daniel, fakultet |
| Adrese, telefoni i osobe iz odjeljaka 2. i 3. | Daniel, fakultet |
| Tko prijavljuje AZOP-u (Q-13) i kojim obrascem | fakultet |
| Tumačenje „saznanja” i početka roka od 72 h | pravnik |
| Obveza obavijesti Srcu (AAI@EduHr) | Daniel, Srce |
| Mjesto vođenja zapisa i rok čuvanja | Daniel, pravnik |
| Vježba postupka prije pilota, s izmišljenim podacima | operater, fakultet |

Izvori: GDPR čl. 4. t. 12., čl. 28. st. 3. t. (f), čl. 33., čl. 34.; odluke D-29, D-55, D-69, D-143, D-172; `docs/ductus/OPERATIONS.md` („Incident”, „STOP”), `docs/ductus/SECURITY.md` §7.
