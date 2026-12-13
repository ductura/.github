# Ductura · Nastavnički editor V2.1

Ovo je zasebna, interaktivna demonstracija nastavničkog pregleda i studentskog odgovora. Broj 2.1 označuje izdanje prototipa. Unutar njega V1, V2, V3 i sljedeći brojevi označuju predaje prikazanog rada.

## Pokretanje

Raspakiraj cijelu mapu pa otvori `dist/index.html` u novijem pregledniku. Svi fontovi, skripte i stilovi su u paketu. Ako preglednik ograničava lokalnu pohranu za datoteke, iz korijena raspakirane mape posluži `dist` preko lokalnog HTTP-a.

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Otvori [lokalni pregled](http://127.0.0.1:8080/). [Privatni prototip za vlasnika](https://ductura-mentorski-pregled-7ae.danielrisavi77.chatgpt.site) radi na istoj adresi kao prvo izdanje. Za pregled izvornog koda dovoljna je raspakirana mapa.

## Mobilni pregled u izdanju 2.1

Otvori `Provjera_prikaza.html` iz korijena raspakiranog paketa. Izbornik sadrži deset veličina zaslona. Gumb „Zakreni” mijenja orijentaciju, a „Stvarna veličina” prikazuje odabrani prozor bez smanjivanja. Unutar okvira radi isti editor. Promjena veličine zadržava otvoreni rad. Gumb „Otvori editor” otvara ga bez okvira.

Ako koristiš lokalni poslužitelj za provjeru prikaza, iz korijena raspakirane mape pokreni `python3 -m http.server 8081 --bind 127.0.0.1` pa otvori [provjeru veličina](http://127.0.0.1:8081/Provjera_prikaza.html). Za svaki zaseban port preglednik čuva odvojene promjene. Ako želiš zadržati unose iz provjere, ostani na istom portu.

Na telefonu su brojevi komentara i trotočja uz odlomke dobili područja dodira od 40 × 40 CSS piksela. Preklopljene primjedbe slažu se uz tekst i ostavljaju mjesta za izbornik. Plavi romb označuje novi odgovor. Puni popis pod „Karta rada” navodi i značenje oznake. Niski vodoravni prikaz ostavlja više prostora za tekst.

## Probni krug u nekoliko minuta

Odaberi lastavicu ili naziv Ductura na vrhu. Vodič otvara ogledni primjer za svaku novu funkciju. Za čitanje preko cijelog zaslona pritisni F. Za pomicanje po komentarima koristi J i K.

| Funkcija | Kako je isprobati |
| --- | --- |
| Povezani odlomci | Uz komentar 2 otvori „3 povezana mjesta”. Odaberi „U radu” uz metodologiju. Vlastitu poveznicu započni preko trotočja uz odlomak ili označavanjem teksta i gumbom „Poveži”. |
| Promjene od zadnjeg pregleda | Na vrhu treće predaje otvori „Od zadnjeg pregleda”. Isprobaj svih šest filtara. Nakon potvrde pregleda aplikacija pamti polazište. Otvorene dorade traže zasebnu odluku. |
| Karta rada | Odaberi oznaku na desnom rubu. Na telefonu iz bočnog izbornika otvori „Karta rada” za veće ciljeve i objašnjenje oblika. |
| Nastanak rečenice | Odaberi trotočje, „Nastanak rečenice” i prvu rečenicu. Pomakni klizač ili skoči na točnu predaju. To je ilustracija izrađena iz oglednih verzija. |
| Dorada | U nastavničkom prikazu potvrdi plan koji uključuje zadatak o istraživačkom pitanju. Prebaci se na studenticu i uz taj zadatak izaberi „Prikaži doradu”, „Isprobaj primjer”, „Zatraži pregled” i „Provjeri kao nastavnik”. Nastat će V4. Probaj i vraćanje uz razlog te „Zadrži tekst”. |
| Brza usporedba | Prijeđi pokazivačem preko odlomka i drži V. Na dodirnom uređaju otvori trotočje uz odlomak i drži „Drži za V2”. Otpuštanje vraća prikaz. |
| Moji komentari | Uredi predložak u bočnom izborniku. Pet najčešće korištenih predložaka pojavljuje se pri označavanju. Uporaba se broji nakon dodavanja komentara. |
| Zapisnik | U konzultacijama odaberi vrstu dogovora, zapiši tekst i otvori sljedeću temu. Odaberi „Zapisnik”, unesi rok, spremi i potvrdi. U prikazu studentice potvrdi još jednom. „Preuzmi” sprema samostalni HTML koji se može ispisati kao PDF. |

## Ograničenja demonstracije

- Jedan izmišljeni rad, jedan ogledni kolegij i dvije simulirane uloge. Unos ostaje u pregledniku tog uređaja ako je pohrana dopuštena. Za vježbu koristi samo izmišljene podatke.
- Potvrda plana i zapisnika ne šalje poruke ni podatke Ducturi. Promjena uloga služi demonstraciji. Nema autentikacije dviju osoba ni formalnog potpisa.
- Predaje su odvojene. Svaki novi zahtjev s izmjenom stvara zasebnu lokalnu verziju jednog dorađenog odlomka uz zadržavanje ostalih. Komentari ostaju uz verziju na kojoj su dodani. Prethodnim verzijama pristupa se preko izbornika predaja.
- Reprodukcija cijelog odlomka koristi oglednu treću predaju. Ugrađeni prikaz rečenice uzima dostupne povezane formulacije do odabrane predaje. Redoslijed unosa i brisanja je simuliran. Nema zaključka o autorstvu.
- Izbor „Vrati početni primjer” briše izmjene prototipa u tom pregledniku tek nakon dodatne potvrde.

## Što je provjereno

U pregledniku Chrome u okvirima različitih veličina provjereni su raspored i dostupnost gumba početnog prikaza na dimenzijama 320 × 568, 390 × 844, 430 × 932, 667 × 375, 844 × 390, 768 × 1024, 1050 × 780, 1051 × 780, 1366 × 768 i 1440 × 960. Dodatno je pregledan prikaz 320 × 455.

Na odabranim širinama provjereni su raspored četiriju komentara uz isti odlomak, skok na metodologiju, filtriranje dorada, nastanak rečenice i spremanje predloška. Isprobana je predaja V4 iz studentskog prikaza, prihvaćanje u nastavničkom prikazu i potvrda zapisnika u obje uloge. Provjera rasporeda u pregledniku ne obuhvaća zaslonsku tipkovnicu na fizičkom telefonu, Safari na iOS-u, VoiceOver ni stvarne sesije dvaju korisnika.

## Provjera i predaja

Pokreni `node checks.cjs` iz korijena raspakiranog paketa. Nisu potrebne dodatne biblioteke. Provjere koriste sintetičke podatke i zamjene za sučelje preglednika. `ORKESTRATOR.md` sadrži upute za procjenu primjenjivosti. U mapi `polaziste` je ranija analiza početnog dizajna s tadašnjim poveznicama na kod.


Izvorni commit privatnog prototipa je `8e5422aaaa5b190da5d2197b017359f5d8f8caf8`.
