# Presude po bloku: editor i reprodukcija

Uz objedinjavanje planova (#383). Brojevi blokova su iz popisa sesije 40. Ništa nije obrisano. „Suvišno” znači da zadatak ne treba prenositi, ne da se dokument smije brisati.

| Blok | Dokument | Presuda | Zašto i gdje je pokriveno |
|---|---|---|---|
| 13 | `editor-istrazivanje/F-plan-zadataka.md` | SUVIŠNO, osim D-255 | ED-OGL-11 do 19, 27 i ED-STU-* su rasponi, ovisnosti i preslikavanja, a ne zasebni zadaci u `F-red.json`; ED-OGL-11 do 18 su na mainu weba (#2448, #2526). „A0” je format papira. D-255 je PRENIJETI: pravilo 9 u `podrucja/editor.md`. |
| 14 | `editor-istrazivanje/EDITOR-IDEJE.md` | SUVIŠNO | Svih 125 redaka je u `registar.jsonl` kao `IDE-<ID>` (76 UVESTI, 40 SPOJENO, 9 IZVAN). Od 30 UVESTI bez kartice 21 ima stanje IMA, a 9 ima redak `Task:` u povijesti weba (B6, V3, V10, A10, R2, R3, R4, R13, B11). |
| 16 | `IZGLED-FIGMA-ULJEPSAVANJE.md` | SUVIŠNO | Oznake okvira i ekrana iz Figme. Stavke za kod: `/kako-radi` je javna (riješeno 28. 11.); „·” više nije u katalogu povijesti predaja; stari tekst „Potvrda se ne šalje poslužitelju” ostao je samo u staroj komponenti `src/components/predaja/Declaration.tsx`, koju nijedan zaslon ne prikazuje (brisanje ide uz NOVO-1; prije toga premjestiti `useSessionTag`, `writeConfirmed` i `readConfirmed`, koje uvoze `DeclarationStep.tsx` i `Submission.tsx`). |
| 18, 26 | `globalne-animacije/` | SUVIŠNO | Dizajnerski paket i ispitni slučajevi, povezani iz `podrucja/izgled-mobitel-i-pristupacnost.md`. |
| 24 | `PLAN-REPRODUKCIJA-I-EDITOR.md` | PRENIJETI NOVO-1 do 8 i uvjet D-337 | U `podrucja/editor.md`, „Praznine bez kartice”. Ostalo nose kartice. |
| 3 | [NOVE-FUNKCIJE](../NOVE-FUNKCIJE.md) | OSTAJE kao zapis odluka | Nije popis zadataka: NF-2 (P-1 do P-26, G-6) i NF-5 (ritam, PG-1 do PG-15) su odluke „sve u pilot” i opseg se ne smanjuje (PLAN.md §1). Nije provjereno po ID-evima što je ugrađeno, pa se ne predlaže za brisanje. |
| 12 | [RADNI-PROSTOR](../RADNI-PROSTOR.md), dio editora | DIJELOM PRENESENO | RAD-PLO-4, RAD-ED-1 (s pravilom jednog pisca i internim lijepljenjem) i RAD-ISP-1 upisani su u [editor.md](../podrucja/editor.md) kao NOVO-9 do NOVO-11. Ostatak (opći radni prostor) nije editor i ne briše se. |
| 15 | [STUDIO-UGRADNJA](../STUDIO-UGRADNJA.md) | NIJE za ovaj prijenos | Cijeli Studio je poslije pilota ([poslije-pilota.md](../podrucja/poslije-pilota.md)). Uvjet iz §5 ostaje u dokumentu: ništa iz Studija ne ulazi u rad samo, a preneseni tekst vidi se u dokazu kao „iz Studija”. Stanje koda nije provjereno. |

Kod uz blok 14, za sesiju 13 (nije novi zadatak): B6 provjera veličine paketa, V3 oznake mjesta bez izvora na margini, R13 sva četiri broja zajedno, R4 pokriva li to već stil citiranja.
