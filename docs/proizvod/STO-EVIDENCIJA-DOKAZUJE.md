# Što evidencija dokazuje, a što ne

Model povjerenja Ducture u jednom dokumentu. Zadatak DOK-MODEL-POVJERENJA; izvor: Danielov „Da” od 18. 12. 2026. na analizu Undertexta, §3.3 ([undertext-analiza-1812.md](../analize/2026-12-18/undertext-analiza-1812.md)). Tekst je pisan tako da ga se može preuzeti doslovno u sučelje (-LOGIKA), u `procitaj-me.txt` izvoza i u README `evidence-verify` (zasebni PR-ovi u WEB i SRV; ovdje se ne mijenja kod). Granice proizlaze iz PRODUCT.md (D-01, pravila 1 i 2, Ustav C-6, C-9, C-10); ovaj dokument ne uvodi novu tvrdnju.

## Kratki tekst (za sučelje, izvoz i README)

> **Što evidencija dokazuje, a što ne**
>
> Evidencija bilježi kako je tekst ušao u rad: tipkano u Ducturi, umetnuto iz pomoćnika, uvezeno iz datoteke ili zalijepljeno, uz vrijeme unosa.
>
> **Ne vidi ideje.** Ne zna odakle je netko dobio misao. Tekst koji je student prepisao rukom s drugog mjesta u zapisu je tipkanje.
>
> **Ne zna što se dogodilo izvan editora.** Što je student čitao, s kim je razgovarao i što je radio u drugim programima nije dio zapisa.
>
> **Identitet jamči ustanova.** Prijava je kroz AAI@EduHr; tko je osoba iza računa potvrđuje ustanova, a ne Ductura.
>
> **Oznake podrijetla su činjenica o načinu unosa, ne ocjena i ne presuda.** Nepoznato podrijetlo nije prekršaj. Traži objašnjenje, ne sankciju. Zaključak i odluku donose nastavnik i fakultet.

## 1. Što evidencija dokazuje

- **Način unosa i vrijeme.** Svaka promjena u radu nosi vrstu podrijetla iz zatvorenog popisa (tipkano u Ducturi, umetnuto iz pomoćnika, podudara se s odgovorom pomoćnika, uvezeno iz datoteke, zalijepljeno uz poznato podrijetlo, zalijepljeno uz nepoznato podrijetlo, uz sedmu vrstu „nepoznat unos”) i grubo vrijeme. Sastav rada po vrsti može se prikazati i kao postotak, ali uvijek uz naziv vrste (P-1, pravilo 2).
- **Redoslijed i cjelovitost zapisa.** Predani dokument može se točno rekonstruirati iz zapisa (PRODUCT.md, pravilo 11). Izvoz se može provjeriti alatom `evidence-verify` bez povjerenja u Ducturu.
- **Što je predano i kad.** Predaja je zapisana s potvrdom; zapis se samo dodaje, ne mijenja.
- **Isti prikaz za sve.** Student vidi isto što i nastavnik, u isto vrijeme (P-1, pravilo 2, točka 2).

## 2. Što evidencija ne dokazuje

| Ne dokazuje | Zašto |
|---|---|
| Da je misao nečija | Ideje se ne vide. Zapis ne razlikuje vlastitu misao od tuđe. |
| Da tipkano znači „samostalno napisano” | Prepisivanje rukom (npr. s drugog uređaja) je tipkanje i u zapisu izgleda kao normalno pisanje (D-01). |
| Što se dogodilo izvan editora | Ductura ne nadzire računalo, kameru ni zaslon (Ustav) i ne otkriva alate izvan sebe. |
| Da zalijepljeno znači prekršaj | Podrijetlo može biti poznato ili nepoznato; nepoznato traži objašnjenje, ne sankciju. |
| Tko je napisao rad | Ductura nikad ne tvrdi tko je napisao rad ni je li AI korišten nedopušteno (D-01). Nema postotka AI-ja ni ljudskosti, ocjene rizika ni sumnje (C-6). |
| Identitet osobe | To jamči AAI@EduHr, odnosno ustanova koja je izdala račun. |

## 3. Tko što jamči

- **Ductura:** vrijeme, način unosa, cjelovitost i neizmijenjenost zapisa.
- **Ustanova (AAI@EduHr):** da je račun te osobe.
- **Nastavnik i fakultet:** tumačenje, razgovor sa studentom i svaka odluka.

## 4. Pravila za tekst gdje god se prikazuje

1. Tekst ide u sučelje, izvoz i README bez ublažavanja i bez dodanih tvrdnji. Promjena rečenice ide kroz ovaj dokument, ne kroz pojedino mjesto.
2. Ne koristiti riječi iz rječnika zabranjenih izraza (PRODUCT.md §5); oznake podrijetla uvijek imenovati vrstom iz zatvorenog popisa.
3. Ne obećavati više od zapisa: bez „dokazuje autorstvo”, „potvrđuje izvornost”, „otkriva AI”.
4. Hrvatski tekst je izvor; engleska verzija prevodi, ne dopunjuje.

## 5. Gdje ovaj tekst kasnije ide

| Mjesto | Repo | Zadatak |
|---|---|---|
| Sučelje (uz sastav podrijetla i potvrdu predaje) | WEB | -LOGIKA, zasebni PR |
| `procitaj-me.txt` u izvozu | SRV | zasebni PR |
| README `evidence-verify` | SRV | zasebni PR |

## Otvoreno

- Točan broj vrsta podrijetla u prikazu (šest ili sedam, „nepoznat unos” kao posljednja) određuje P-1 i SRV (`origin-kind`); ovaj dokument samo upućuje na zatvoreni popis.
- Engleski prijevod kratkog teksta piše se uz -LOGIKA, kroz katalog poruka i skener zabranjenih izraza.
