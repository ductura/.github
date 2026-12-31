# Copilot: arhitektura

Prilog planu [poslije-pilota.md](poslije-pilota.md). Prijenos cijelog teksta iz `copilot-faze/ARHITEKTURA-SVIJET.md` (promijenjene su samo razine naslova i relativne poveznice). Status stavki je onaj naveden u tekstu; redoslijed rada određuje [PLAN.md](../PLAN.md).

## Iz copilot-faze/ARHITEKTURA-SVIJET.md

Datum: 2026-12-28. Odluka smjera: motor se gradi jednom za cijeli svijet, Hrvatska je prvi paket zemlje, ne posebna aplikacija.

### Slojevi

1. Jezgra, ista svugdje: extractFeatures, klasifikacija, metodologija, faza pisanja, tumač deklarativnih uvjeta bez eval, rangiranje najviše 3 kartice, worker, cache, kanonski izlaz. Bez AI, bez mreže, bez jezika u kodu jezgre.
2. Paket zemlje: taksonomija područja i polja (Hrvatska NN 3/2024, drugdje nacionalna klasifikacija ili ISCED-F 2013 kao zajednički nazivnik), vrste radova i stupnjevi (Bolonja, američki bachelor master PhD, specijalistički i stručni oblici), jezik i morfologija, rječnici pojmova po polju, stilovi citiranja, pravni okvir i privatnost.
3. Paket ustanove: pravila konkretnog fakulteta, nasljeđuje paket zemlje i područja, mijenja samo razlike. Hrvatska mapa 138 prefiksa je ogledni primjer ovog sloja.
4. Paket kolegija: upute nastavnika za konkretan zadatak, u Fazi 5 i kasnije.

Nasljeđivanje uvijek ide general, područje, polje, ustanova, kolegij. Novo tržište znači novi paket zemlje i paketi ustanova, ne novi motor.

### Što se mijenja po zemlji

- Taksonomija: svaka zemlja ima svoju, zato svako polje nosi i ISCED-F oznaku da se paketi mogu preslikati.
- Vrste radova: esej, podnesak, specijalistički i stručni rad nemaju svugdje isti oblik ni naziv, zato vrsta ima glavnu vrstu i podvrstu po zemlji.
- Jezik: hrvatska morfologija i dijakritika, drugi jezici druga pravila korijena riječi, pisma i smjer teksta. Rječnici su podaci u paketu, ne kod.
- Citiranje: APA, Chicago, IEEE, Vancouver, nacionalni stilovi i pravni stilovi po zemlji.
- Pravo: GDPR u Europi, FERPA u SAD-u, lokalni zakoni drugdje. Lokalni rad bez slanja teksta vrijedi svugdje i to je prodajna prednost.
- Stupnjevi i opsezi: stranice, znakovi i riječi po stupnju razlikuju se, zato opseg živi u paketu ustanove, ne u jezgri.

### Kako se replicira

1. Hrvatska do kraja i pilot, dokaz da motor, paketi i validator rade.
2. Slovenija sljedeća, crawler i pravila već pripremljeni u Lekta PR-u 611, isti Bolonja okvir, drugi jezik i taksonomija.
3. Regija, Bosna i Hercegovina, Srbija, Crna Gora, Sjeverna Makedonija, slični jezici i stupnjevi.
4. Europa po ISCED-F preslikavanju, zatim svijet po zemljama gdje postoji registar ustanova i javna pravila.

Svaka nova zemlja prolazi isti postupak kao Hrvatska: registar ustanova, crawler pravila s citatom i hashom, paket zemlje, paketi ustanova, ogledni radovi i zlatni test. Trošak nove zemlje je sadržaj paketa, ne razvoj motora.

### Pravila arhitekture od sada

- Nijedan hrvatski pojam, oznaka ni vrsta rada ne ulazi u kod jezgre, sve je podatak u paketu.
- Svako polje nosi nacionalnu oznaku i ISCED-F oznaku.
- Svaka poruka studentu ima ključ i jezik paketa, hrvatski je prvi prijevod, ne jedini.
- Validator provjerava paket zemlje istim pravilima kao hrvatski.
- Novi jezik ne smije tražiti promjenu jezgre, ako traži, to je greška arhitekture i bilježi se kao takva.
