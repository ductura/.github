# Reprodukcija rada: prijedlog izgleda, drugi krug

Samo prototip. Kod aplikacije nije mijenjan, a tekst je iz oglednog rada. Otvori `reprodukcija.html`; radi bez mreže. Karta ulaza otvara se gumbom „Natrag” gore desno ili s `reprodukcija.html?ulazi=1`.

Daniel je 22. 12. 2026. prihvatio prvi krug i tražio dorade. Iz prvog kruga ostaje: okvir prati temu aplikacije, nema kartica, jedan je red kontrola, zlato je samo na pokretanju i položaju, a na mobitelu je veći dio zaslona tekst.

## Što je novo

1. **Papir u pismu fakulteta.** Pismo, veličina i prored dolaze iz pravila studentova fakulteta. U aplikaciji se ne biraju. Izbor fakulteta u prozoru Izgled postoji samo u prototipu.
2. **Tijek pisanja.** Svaka vrsta promjene ima boju, ikonu i riječ: utipkano, izmijenjeno, izbrisano, zalijepljeno, prijedlog. Ista boja je na papiru i na traci. Redak pokazuje početak teksta, promjene su složene po sesijama i poglavljima, a predana verzija ima svoj redak. Popis se može suziti na jednu ili više vrsta.
3. **Broj sesije** stoji na svakoj traci, i na mobitelu. Ispod nje je tanka crta s vrstama promjena.
4. **Usporedi** ima male brojeve na mjestima promjena. Broj je isti kao u tijeku pisanja i vodi na tu promjenu.
5. **Izgled** ima svoj gumb u gornjem redu: tema, veličina teksta i pismo rada.
6. **Funkcije koje su nedostajale:** ponavljanje dijela, traka samo za ovu sesiju, kopiranje poveznice, učitavanje, greška i rad bez zapisa.
7. **Dodatni prijedlozi:** sažetak sesije (dodane i uklonjene riječi, sastav po vrstama) i karta ulaza.

## Gdje se ulazi u aplikaciji

Pravila su ista svugdje:

- Ime je uvijek „Reprodukcija”, s istom ikonom.
- Otvara se na mjestu s kojeg se dolazi: cijeli rad, sesija, odlomak ili usporedba.
- Zatvaranje vraća na isto mjesto, a gumb kaže kamo.
- Nakon predaje zapis se otvara do predane verzije.
- Jedna ruta po ulozi. Poveznice se grade postojećom funkcijom `replayLink` (`host/teacher/n09/entry.ts`).

| Tko | Mjesto | Što se otvori | Povratak | Stanje |
|---|---|---|---|---|
| Student, dok piše | Radni prostor, gornja traka | cijeli rad, zadnja promjena | rad | postoji |
| | Označeni tekst | taj odlomak | odlomak | postoji |
| | Komentar mentora | odlomak uz komentar | komentar | postoji |
| | Povijest rada | odabrana sesija | povijest rada | postoji |
| | Provjera prije predaje | cijeli rad | predaja | postoji |
| Student, nakon predaje | Potvrda predaje | do predane verzije | potvrda | postoji |
| | Predani rad | do predane verzije ili sesija | predani rad | postoji |
| | Komentar nastavnika | odlomak uz komentar | komentar | **novo** |
| | Popis dorade | usporedba dviju predanih verzija | dorada | **novo** |
| Nastavnik | Predani rad | do predane verzije ili odlomak | predani rad | postoji |
| | Pregled rada | mjesto koje se pregledava | pregled | postoji |
| | Usporedba verzija | isto mjesto | usporedba | postoji |
| | Tijek rada i sažetak | odabrana sesija | tijek rada | postoji |
| | Praćenje uživo | zadnja promjena | praćenje | postoji |

U tablicama i prezentacijama ulaz ne stoji u gornjoj traci, nego u povijesti rada.

## Što prototip ne pokriva

Zapis je složen iz triju verzija oglednog rada, pa vrste promjena i datumi sesija služe samo za prikaz. Karta ulaza prikazuje mjesta kao popis, a ne prave zaslone aplikacije.

## Izrada i provjera

    node napravi.cjs <WEB>/packages/app/public/ogledni-rad
    node snimi.cjs <@playwright/test> <axe.min.js>

Provjere: 1440, 1250, 1050 i 400 px u obje teme, axe, širina, veličina gumba, rad kontrola, svaki ulaz i njegov povratak. Ikone: Lucide (ISC). Pisma sučelja: Instrument Sans i Newsreader (OFL). Pisma rada (Times New Roman, Arial) uzimaju se s računala i nisu ugrađena.
