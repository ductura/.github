# Logovi i replay, plan implementacije svega

> Napomena: blokada predaje ispod minimuma riječi, koju ovaj dokument navodi, naknadno je odbijena. Vrijedi upozorenje koje ne blokira predaju.

Datum: 2026-12-24. Izvor: logovi-replay-istrazivanje-2026-12-24.md, 13 krugova, 204 funkcije, pročitano cijelo. Usporedba: logovi-proces-usporedba-2026-12-24.md, logovi-proces-detaljna-razrada-2026-12-24.md, pregled-implementacije-2026-12-23.md, provjera-staging-toka-2026-12-23.md, prototip provjera plagijata.

Načelo, bez iznimke: log je evidencija nastanka rada, ne dokaz krivnje. Bez postotka AI, bez postotka sličnosti kao presude, bez rangiranja studenata, bez nadzora cijelog ekrana, drugih kartica i kamere. Student vidi točno isto što vidi profesor. Svaki znak je razlog za razgovor.

## 1. Zaključak u jednoj minuti

1. Temelj već postoji u kodu: replay po promjenama, sesija pisanja, evidencija sesije, log radnji na poslužitelju. Ne gradimo bilježenje od nule.
2. Ne postoji prikaz u stilu logova: sažetak nastanka, timeline dana sa sesijama, događaji s filterima i skokom u replay, usporedba sesija. To je glavni novi posao.
3. Od 204 funkcije istraživanja, pilot jezgra je oko 30 funkcija. Ostalo ulazi po fazama, dio tek nakon prvog plaćenog pilota. Sve odjednom bi ubilo pilot.
4. Redoslijed prati postojeće faze razrade: 1 log i sesija, 2 sažetak i timeline, 3 replay, 4 događaji, znak i pravila, 5 razgovor, obrana i izvoz, 6 ogledni rad, prezentacija i proširenja. Svaka funkcija istraživanja već nosi fazu, popis po fazama je u prilogu.
5. Prije svega toga stoji popravak pravog toka na stagingu: citiranje i sinkronizacija, blokada predaje ispod minimuma, stabilna prijava, rubrika. Log nad pokvarenim tokom ne vrijedi.

## 2. Usporedba sa sadašnjim kodom i aplikacijom

Provjera koda 2026-12-24, traženje koda, ne svjež staging test. Kod u repou nije dokaz da radi na stagingu.

| Dio | Stanje | Dokaz | Što fali |
|---|---|---|---|
| Replay nastanka | Djelomično radi | ReplayView.tsx, replay-view.ts, timeline po promjenama, cijeli tekst ili odlomak, povijest obrisanih odlomaka. Pregled implementacije: vremenska crta verzija i reprodukcija radi | Play, pauza, brzine, velik scrubber za mobitel, skok iz markera i događaja, replay po poglavljima |
| Sesija pisanja | Djelomično | WritingSessionHost.tsx, session-request.ts, evidence-session.ts | Kartica sesije, aktivno vrijeme bez pauza, faze rada, snimka na kraju svake sesije kao checkout |
| Log radnji | Djelomično | Institution_server action-log rute, ugovor action-log-v1, prikaz studentu | Vrste događaja iz razrade, 17 vrsta, filteri, brojači, pretraga, skok u replay, redoslijed bez rupa dokazan testom |
| Sažetak nastanka | Nema | Nije nađen u kodu | Prvi ekran: sesije, vrijeme, verzije, graf riječi po danima, faze, ključni trenuci, kronologija |
| Timeline dana | Nema | Timeline postoji samo po promjenama u replayu | Traka dana, sesije kao blokovi, markeri citat, komentar, deklaracija, znak, odabir razdoblja |
| Usporedba | Djelomično | Usporedba verzija u kodu, staging nedostupna 18.12. | Dvije sesije, dvije verzije, prije i poslije komentara, overlay po poglavlju |
| Tihi znak velikog bloka | Prototip | prototip-provjera-plagijata dokaz-nastanka.ts, 326 od 326 testova s podudaranjem ustanove i citatima | U proizvod: marker na timelineu, validacija signala, specifični razlozi, objašnjenje studenta, zatvaranje mentora, prag mjeren u pilotu |
| Usmena obrana | Prototip | usmena-obrana.ts, pitanja iz procesa, 8 do 12 minuta | Pitanja iz pravog loga, student ih vidi unaprijed, priprema, mjerač, rubrika odvojena od procesa |
| Citati kroz vrijeme | Djelomično, pokvareno u toku | Citiranje u kodu, provjera izmišljenih citata u prototipu. Staging 23.12.: citat se umetne, sinkronizacija stane, izvor nestane iz bibliografije nakon osvježavanja | Prvo popraviti sinkronizaciju. Onda događaj dodavanja citata, provjera u trenutku dodavanja, namjera citata, status izvora |
| Deklaracija AI | Djelomično | AI razine po kolegiju dogovorene, razine 2 i 3 kao proizvod slabe, 25 posto | Deklaracija po odlomku kroz vrijeme, prijedlozi prihvaćeni i odbijeni, promjena deklaracije vidljiva |
| Mentor petlja | Djelomično | Anchored komentar radi na stagingu 23.12., opći komentar tiho pada, panel zastario | Nit komentar, revizija, zatvaranje na timelineu i u replayu, cue plan, procjena odvojena od ocjene |
| Log pristupa | Djelomično, nedostupan | Dnevnik pristupa u kodu, staging 18.12. i 23.12. nedostupan | Tko je gledao rad i proces, student vidi svaki pristup, u istom timelineu |
| Potpisana predaja i izvoz | Djelomično | Evidence chain i potpisana potvrda djelomično u pregledu | Lanac otisaka, potvrda predaje, izvoz JSON i PDF, offline provjera, manifest rada |
| Predaja i rubrika | Slabo, 21 posto | Staging 23.12.: nema blokade na 14 od 1500 riječi, rubrika prazna | Blokada ispod minimuma na poslužitelju, rubrika dostupna. Bez toga log predaje nema smisla |
| Grupni rad | Slabo, 17 posto | Timovi i zajednički dokument u kodu, kartica doprinosa nije spojena na produkcijske podatke, nema živog istovremenog uređivanja | Doprinos po autoru spojen, grupni replay, uloge doprinosa |
| Nastava uživo | Samo plan | Ideja i Ductus 2077 | Profesor vidi rad uživo u aplikaciji, ne cijeli ekran, sesija se poslije reproducira |
| Tehnički rad | Djelomično, 20 posto | LaTeX, tablice, slike crteža u kodu | Formula i crtež kao događaji s replayom, protokol konstrukcije, drag test |
| Pristupačnost | Djelomično, 33 posto | Axe provjere, kontrast nije popravljen | Kontrast AA prije pilota, tekstualna priča, replay bez pokreta, čitač ekrana |
| Ogledni rad s procesom | Nema | Mock logovi-proces-mock postoji, ogledni podaci označeni, nije slika iz aplikacije | Ogledni rad s punim procesom u aplikaciji, samohodni film nastanka, samohodna prezentacija 14 koraka |
| AAI i veza na fakultet | Slabo, 17 posto | Integracija nije odobrena ni gotova, veza računa prema fakultetu fali u kodu | Bez toga pravila kolegija i profila fakulteta ne rade automatski. Ne tvrditi suprotno |

Zaključak usporedbe: Verzije i dokaz nastanka najjače su područje aplikacije, 50 posto. Novi posao je prikaz, znak kao životni ciklus i povjerenje, ne novo bilježenje.

## 3. Kada, okvir

- Sada do kraja 2026.: Daniel završava aplikaciju, pravi tok bez greške na stagingu. Ovaj plan se ne gradi preko pokvarenog toka.
- Siječanj 2027.: priprema pilota. Logovi faza 1 i 2 mogu ići uz pripremu ako tok radi.
- Proljeće 2027.: faze 2 do 5, predregistrirani pilot, mjerenje praga znaka na pravim radovima uz ugovor.
- Ljetni semestar 2027.: prvi formalni pilot. Pilot jezgra mora biti gotova prije, ne tijekom.
- Nakon prvog plaćenog pilota: faza 6 proširenja, grupni i tehnički replay, agregati, standardi izvoza, arhiva.

Vremena faza ispod su redoslijed i uvjet gotovo, ne obećanje datuma. Svaka faza: jedan zadatak, jedan pull request, zelen CI, neovisan pregled za evidenciju, predaju i prava, najnoviji kod ostaje, bez vizualnih promjena koje Daniel mora raditi ponovno.

## 4. Faza 0, preduvjet, pravi tok bez greške

Kada: odmah, prije faze 1 prikaza. Već je korak 1 plana do kraja.

Radi se:
1. Citiranje: sinkronizacija ne staje, izvor ne nestaje iz bibliografije nakon osvježavanja.
2. Blokada predaje ispod minimuma riječi na poslužitelju, s jasnom porukom studentu.
3. Stabilna demo prijava, Demo profesor ne vodi na studenta.
4. Rubrika s kriterijima dostupna mentoru i studentu.
5. Opći komentar mentora ne pada tiho, panel se osvježava.
6. Log pristupa dostupan studentu.
7. Kontrast AA na ekranima procesa.

Gotovo kad: prijava, pisanje, citat, komentar, predaja, ocjenjivanje, odjava prolaze na stagingu bez greške, na mobitelu i desktopu.

## 5. Faza 1, log i sesija, temelj evidencije

Kada: siječanj 2027., uz pripremu pilota. Funkcije istraživanja s oznakom faza 1, popis u prilogu.

Radi se:
1. Vrste događaja iz detaljne razrade, 17 vrsta, u postojećem logu radnji. Događaj je nepromjenjiva činjenica: tko, što, kada, sesija, odlomak, verzija sheme.
2. Snimke: kraj sesije i važni događaji kao checkout, lanac otisaka snimka po snimka.
3. Sesija: kartica sesije, aktivno vrijeme bez dugih pauza, nova sesija nakon 30 minuta, izvorni redoslijed studenta čuva se.
4. Kvaliteta događaja, potvrđeni prefiks loga, offline rad bez gubitka i udvostručavanja, hibridni sat, dvostruko vrijeme događaja.
5. Tablica dopuštenih prijelaza: predaja bez deklaracije, ocjena prije predaje, zatvaranje znaka bez objašnjenja sustav ne dopušta. Nemoguć prijelaz u logu je kvar evidencije, ne znak protiv studenta.
6. Fail-safe evidencije: kvar loga vodi u najograničenije stanje, bez znaka i bez predaje dok se evidencija ne provjeri.
7. Stanje spremanja u ljudskom jeziku, ispravak bez prepisivanja, verzija aplikacije i pravila uz predaju.
8. Politika zadržavanja vidljiva prije predaje, pristup bez stalnih prava, zamrznute verzije pravila i profila.

Gotovo kad: ogledni rad ima potpun log bez rupa u redoslijedu, replay tekst u svakom trenutku jednak snimci tog trenutka, prekid veze ne gubi događaje. Testovi: invarijante replaya, zlatni logovi, svojstva sustava kao testovi izdanja.

## 6. Faza 2, sažetak i timeline, prvi ekran profesora

Kada: siječanj do veljača 2027. Funkcije faze 2 iz priloga, oko 30.

Radi se:
1. Sažetak nastanka: sesije, aktivno vrijeme, verzije, graf riječi po danima, faze rada, deklaracija, citati. Svaka tvrdnja sažetka ima link na trenutak u replayu.
2. Kronologija značajnih događaja umjesto popisa svega. Ključni trenuci, pet trenutaka koji objašnjavaju nastanak.
3. Čitanje u 30 sekundi, 2 minute i 10 minuta. Samo bitno način za mobitel, detalji iza klika, malo scrolla, natrag na vrh.
4. Timeline dana: sesije kao blokovi, markeri citat, komentar, deklaracija, znak, legenda, odabir razdoblja sužava sve prikaze. Trake po poglavljima.
5. Paritet pogleda s dokazom: prekidač Pogled studenta i Pogled profesora, točno isti prikaz, poruka da skrivenih polja nema.
6. Što se ne bilježi, na licu mjesta. Što log ne dokazuje, na kraju svakog izvještaja. Dokumentacija ograničenja uz svaki prikaz.
7. Tekstualna priča procesa za čitač ekrana i ispis, tablica umjesto grafa, replay bez pokreta.
8. Rupa u logu označena kao nepoznato, gramatika praznine, negativni nalaz, uvezeni rad nosi samo trag uvoza.
9. Opaženo, samoprijavljeno, zaključeno odvojeno na svakom znaku i tvrdnji. Rekonstrukcija označena kao zaključak.
10. Bilješka namjere sesije, plan rada i odstupanja, dosje nastanka, indeks procesa uz replay.

Gotovo kad: profesor na mobitelu u 30 sekundi vidi oblik nastanka, student vidi isto, kontrast AA, 360 točaka širine bez vodoravnog scrolla.

## 7. Faza 3, replay koji razumije rad

Kada: veljača do ožujka 2027. Funkcije faze 3 iz priloga.

Radi se:
1. Play, pauza, brzine 0,5 do 4, velik scrubber, markeri na traci, skok iz događaja, markera, citata i komentara u točan trenutak. Poveznica na trenutak.
2. Replay po poglavljima, klik na rečenicu skače na njezino nastajanje, markeri vezani uz odlomak.
3. Groblje odlomaka: obrisani odlomci vidljivi, vraćanje kao nova verzija, nikad prepisivanje loga. Grana rada bez gubitka, variant graph odlomka.
4. Diff po događaju, isječak trenutka s kontekstom prije i poslije, slojevi anotacije, dope sheet i onion skin odlomka, S-notacija procesa.
5. Mentor petlja: komentar, vrijeme do revizije, prije i poslije, zatvaranje, cue plan mentora za Nastavu.
6. Citati kroz vrijeme i namjera citata, podrijetlo odlomka po segmentu kod deklarirane AI pomoći.
7. Stanje prije intervencije alata, vrsta revizije površinska i značenjska, trag prethodnika odlomka.
8. Vjernost replaya kao zaseban test: test reprodukcije prikaza, desinkronizacija kao oznaka, invarijante.

Gotovo kad: klik na svaki marker pokazuje tekst kakav je tada bio, na oglednom radu i na pravom radu iz pilota pripreme, bez lažnog trenutka.

## 8. Faza 4, događaji, znak i pravila kolegija

Kada: ožujak do travnja 2027., prije pilota. Funkcije faze 4 iz priloga. Ovo je najosjetljivija faza, neovisan pregled obvezan.

Radi se:
1. Događaji s filterima: čipovi po vrsti, brojači, pretraga s označenom riječi, grupiranje pisanja, sortiranje, samo markeri, vidljiv filter, super timeline s objašnjivim filterom.
2. Životni ciklus znaka: detekcija, validacija signala, analiza, procjena, akcija odvojeni. Nevalidiran signal student ne nosi. Signal bez nazivnika nije nalaz.
3. Najviše četiri specifična razloga znaka, istinita prema logu, test uklanjanja razloga. Dva praga znaka, prag s kontekstom uloga, proračun nesigurnosti i zaštitni pojas.
4. Studentovo objašnjenje uz trenutak prije razgovora, izjava neslaganja, skup uvjerljivih objašnjenja, matrica konkurentnih objašnjenja, ključne pretpostavke ispisane.
5. Zatvaranje znaka u dvije faze, prvo pogreška sustava. Nedovoljno evidencije kao treće stanje. Suzdržavanje uz razlog.
6. Proračun lažnih znakova po kolegiju: brzo trošenje pauzira pravilo automatski, pauza vidljiva studentu i profesoru. Negativne kontrole, lažni znak kao podatak.
7. Vlastita referenca studenta umjesto populacije, uobičajena varijacija pisanja, kanal unosa kao evidencija bez dijagnoze, diktiranje i čitač ekrana ne smiju izgledati kao blok.
8. Provjera pravila kolegija iz loga bez ocjene studenta: razina AI, minimum, deklaracija, citati, rok. Deklaracija AI po odlomku, AI pomoć ponuđena i prihvaćena odvojeno, status prijedloga.
9. Red pregleda bez rangiranja, otkrivanje konteksta redom, profesor čita trenutak prije objašnjenja. Log pristupa u istom timelineu.
10. Kartica pravila znaka, promjena pravila kao pravilnik, upravljanje promjenom, privremeno pravilo s rokom isteka, klasifikacija odstupanja po učinku i CAPA na zadatak ili aplikaciju.
11. Sigurna luka samoprijave prije predaje, restorativni dogovor popravka, izvediv put popravka uz znak, postupak znaka i žalba u sučelju.
12. Status izvora nakon citiranja, ispravak i povlačenje izvora s tri datuma.

Gotovo kad: pošten rad kroz tjedne nema znakova, veliki blok s revizijom nije znak, premještanje vlastitog teksta nije znak, diktiran rad nije znak, bez lažnih pozitivnih na testnim poštenim slučajevima. Prag je i dalje označen kao nemjeren dok se ne izmjeri u pilotu.

## 9. Faza 5, razgovor, obrana i izvoz

Kada: travanj do svibnja 2027., spremno za pilot. Funkcije faze 5 iz priloga, najviše ih je, oko 40, pilot bira jezgru.

Pilot jezgra faze 5:
1. Pitanja za usmenu obranu iz loga, student ih vidi unaprijed, 8 do 12 minuta, rubrika odvojena od procesa. Priprema studenta, popis za označavanje, mjerač obrane, prompt knjiga obrane.
2. Razgovor kao postmortem bez krivnje, PEACE protokol, izjava o zatvaranju znaka s obrazloženjem, dokazni standard zaključka.
3. Potpisana potvrda predaje, lanac otisaka, izvoz JSON i PDF, offline provjera bez Ductura poslužitelja, manifest rada, primopredaja s otiskom.
4. Procjena procesa odvojena od ocjene, odgovor studenta točku po točku s replay poveznicom, povjeravanje aktivnosti pisanja.
5. Pregled procesa nakon predaje bez krivnje, refleksija studenta, minimalni tijek nastanka, dosje nastanka.
6. ALCOA provjera loga, tok pregleda koji se aritmetički slaže, obračun otkrivanja procesa.

Nakon pilota, faza 5 ostatak: playlist trenutaka, bisekcija odlomka, differential verzije, waterfall sesija, karta predanog rada, PROV izvoz, život teksta, slijepo drugo čitanje, razredi odgovora, krivulja neto koristi, mjerenje primjerenog oslanjanja profesora, obuka s ubačenom pogreškom.

Gotovo kad: izvoz sadrži isti log koji vide student i profesor, provjera offline radi, pitanja obrane iz pravog loga student vidi unaprijed.

## 10. Faza 6, ogledni rad, prezentacija i proširenja

Kada: pilot i nakon prvog plaćenog pilota. Funkcije faze 6 iz priloga.

Prije pilota:
1. Ogledni rad s punim procesom u aplikaciji, ogledni podaci označeni. Samohodni film nastanka u 3 minute i samohodna prezentacija 14 koraka koriste isti replay, bez klika na mobitelu.
2. Predregistrirani pilot: protokol, vrijeme nula pri dodjeli zadatka, pravila znaka, mjere koristi i štete, bazna stopa, diferencijalno funkcioniranje, pilot kao studija varijance. Analiza napisana prije podataka.
3. Kalibracija praga na anonimiziranim procesima i po kolegiju, hindcast pravila, negativne kontrole u pilotu.

Nakon plaćenog pilota:
1. Grupni replay po autoru, uloge doprinosa bez postotka, grana odlomka za grupni rad. Uvjet: kartica doprinosa spojena na produkcijske podatke.
2. Tehnički replay: formula, crtež, tablica, kod, protokol konstrukcije, drag test, stablo značajki. Uvjet: tehnički editor gotov.
3. Nastava uživo s replayom poslije, cue plan u praksi.
4. Anonimni i privatni agregati fakulteta, timeline za dekana, revizija kvalitete uzorkom. Bez rangiranja, diferencijalna privatnost.
5. Standardi i arhiva: xAPI i Caliper izvoz, C2PA manifest puni, PREMIS arhivski paket, razine dokaza predaje, vanjsko sidrenje po izboru fakulteta, selektivno pokazivanje tvrdnji, izlaz iz ugovora i proba izvoza.
6. Vodeni žig samo unutar deklarirane AI razine 3, stilometrija samo uz uvjete i granicu, nikad kao znak sam.

Gotovo kad: cijeli tok prezentacije ide bez klika na mobitelu, pilot mjerenje ima protokol i vrijeme nula, agregat ne otkriva pojedinca.

## 11. Što namjerno ne graditi, ni u jednoj fazi

1. AI postotak, postotak sličnosti kao presuda, ocjena procesa, fitness studenta.
2. Rangiranje studenata, usporedba s prosjekom razreda, sortiranje po sumnji, parse postotak.
3. Nadzor cijelog ekrana, drugih kartica, kamere, tipkovnice izvan editora, praćenje pogleda.
4. Sirovi keystroke log za profesora. Sažeti događaji, ne tipke.
5. Heatmap klikova i analitika ponašanja studenata za prodaju.
6. Automatski zaključak o plagijatu iz loga. Log, podudaranje, citati i razgovor, odluka je čovjekova.
7. Disproporcionalnost prema razredu kao znak, stilometrija kao znak, signal bez nazivnika kao nalaz.

## 12. Testovi, svaka faza

1. Log: svaka promjena ima događaj, redoslijed bez rupa, offline povratak bez gubitka i duplikata, nemoguć prijelaz označen kao kvar.
2. Replay: tekst trenutka jednak snimci, skok iz markera točan, obrisani odlomak u povijesti, zlatni logovi, test reprodukcije prikaza.
3. Sažetak: brojevi iz loga, graf riječi zbraja se na ukupno, svaka tvrdnja ima link, kronologija ne izmišlja događaje.
4. Znak: pošten rad bez znakova, blok s revizijom nije znak, diktiranje nije znak, vlastiti tekst nije znak, razlozi istiniti prema logu, validacija prije profesora, proračun pauzira pravilo.
5. Paritet i prava: student i profesor isti log, drugi student ne vidi tuđi, log pristupa bilježi svako gledanje, izvoz isti kao prikaz, offline provjera.
6. Mobilno i pristupačnost: 360 točaka, tipkovnica, čitač ekrana, kontrast AA, smanjeno kretanje, replay bez pokreta.
7. Opterećenje: rad 100 stranica, 200 sesija, 10000 događaja, sažetak i timeline brzi, replay po poglavlju, događaji po stranici.
8. Pilot: predregistracija, vrijeme nula, bazna stopa, lažni znakovi po kanalu unosa, neto korist, povjerenje studenata i profesora.

## 13. Odluke za Daniela, prije faze kojoj pripadaju

1. Faze rada izvedene iz događaja ili ih student bira. Prije faze 2.
2. Prag velikog bloka i vrijeme revizije: prototip prag do pilot mjerenja, tko odobrava uključivanje pravila znaka na kolegiju. Prije faze 4.
3. Proračun lažnih znakova po kolegiju, dogovor s fakultetom. Prije pilota.
4. Zadržavanje loga nakon ocjene, po ugovoru ustanove, DPIA i GDPR papiri. Prije pilota s pravim podacima.
5. Izvoz: PDF, JSON, oboje, manifest. Prije faze 5.
6. Vanjsko vremensko sidrenje i eIDAS žig: trošak i pravna pitanja, samo ako fakultet traži. Nakon pilota.
7. Grupni i tehnički replay opseg. Nakon plaćenog pilota.
8. Javna tvrdnja jedinstvenosti: istraživanje nije pravni dokaz novosti, provjera tržišta i patenata prije tvrdnje jedini na svijetu.

## 14. Rizici i granice

1. Aplikacija još nije dokazano gotova u pravom toku. Faza 0 je uvjet svega.
2. AAI@EduHr i ISVU nisu odobreni ni gotovi, veza računa prema fakultetu fali. Pravila kolegija do tada ručno.
3. Prag znaka nemjeren. Uključivanje bez pilot mjerenja stvara lažne znakove i ruši povjerenje.
4. Korpus za podudaranje samo uz ugovor ustanove ili pristanak, hrvatski korpus tek s potpisanim ugovorom.
5. Pen test, backup s restore testom, GDPR i DPIA prije plaćenog ugovora s pravim podacima.
6. Daniel bez zamjene i trošak prije prihoda, faze se ne otvaraju paralelno bez kraja.
7. Mock nije aplikacija, ogledni podaci nisu dokaz fakultetu, sintetički brojevi nisu mjerenje.

## Prilog, svih 204 funkcije po fazama

Broj i naslov iz istraživanja. Faza je oznaka iz istraživanja, prva faza u kojoj funkcija ulazi. Detalj svake funkcije je u istraživanju, poglavlja 3, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39 i 42.


### Faza 1, log i sesija, 19 funkcija

- 51. Stanje spremanja u ljudskom jeziku.
- 60. Kvaliteta događaja.
- 79. Događaj u pet pitanja.
- 103. Hibridni sat offline rada.
- 104. Svojstva sustava kao testovi izdanja.
- 117. Politika zadržavanja s upozorenjem o pristranosti.
- 131. Potvrđeni prefiks loga.
- 132. Vodeni žig evidencije i kasni upisi.
- 143. Razred uzroka rupe u logu.
- 153. Pristup bez stalnih prava.
- 155. Zamrznute verzije pravila i profila.
- 166. Proračun pogreške evidencije.
- 169. Dvostruko vrijeme događaja.
- 174. Verzija sheme događaja.
- 188. Ispravak bez prepisivanja.
- 189. Verzija aplikacije i pravila uz predaju.
- 194. Tablica dopuštenih prijelaza.
- 201. Izvorni redoslijed studenta.
- 203. Fail-safe evidencije.

### Faza 2, sažetak i timeline, 38 funkcija

- 1. Paritet pogleda s dokazom.
- 2. Što se ne bilježi, na licu mjesta.
- 7. Replay po poglavljima kao trake.
- 16. Ključni trenuci umjesto cijelog loga.
- 17. Čitanje u 30 sekundi, 2 minute i 10 minuta.
- 23. Tekstualna priča procesa.
- 24. Samo bitno način za mobitel.
- 27. Opaženo, samoprijavljeno, zaključeno.
- 32. Što log ne dokazuje, na kraju svakog izvještaja.
- 40. Dokumentacija ograničenja uz svaki prikaz.
- 44. Gdje je vrijeme otišlo.
- 48. Uvezeni rad nosi samo trag uvoza.
- 49. Retention vidljiv prije predaje.
- 52. Bilješka namjere sesije.
- 53. Svaka tvrdnja sažetka ima link na trenutak.
- 55. Rupa u logu označena kao nepoznato.
- 70. Mapa kanala loga i izvedeni ispravak sata.
- 75. Indeks procesa uz replay.
- 77. Djelomični redoslijed bez lažne strelice.
- 82. Rekonstrukcija označena kao zaključak.
- 84. Stanja procesa konačnim automatom.
- 85. Partitura procesa.
- 91. Dope sheet procesa i onion skin odlomka.
- 95. Put čitanja procesa bez praćenja tijela.
- 100. Piano roll poglavlja bez quantizea.
- 101. Rez kocke rada.
- 105. S-notacija procesa i process graph.
- 107. Dosje nastanka rada.
- 110. Pregovarački model procesa studenta.
- 123. Plan rada i odstupanja.
- 128. Fizički i intelektualni trag.
- 133. Gramatika praznine i negativni nalaz.
- 145. Kanal unosa kao evidencija.
- 172. Kontekst mjere uz svaki broj.
- 176. Tvrdnja s linkom na trenutak.
- 183. Kronologija značajnih događaja.
- 185. Pregled, sužavanje, detalji, povezivanje, povijest pogleda i izvoz odabranog kao pravilo sučelja.
- 190. Namjera citata pri dodavanju.

### Faza 3, replay, 25 funkcija

- 3. Životni ciklus znaka.
- 8. Citati kroz vrijeme s provjerom u trenutku dodavanja.
- 10. Mentor petlja u replayu.
- 12. Groblje odlomaka.
- 29. Isječak trenutka s kontekstom.
- 33. Klik na rečenicu skače na njezino nastajanje.
- 34. Markeri vezani uz odlomak.
- 41. Diff po događaju.
- 56. Replay bez pokreta.
- 61. Invarijante replaya kao testovi.
- 63. Pregled stanja bez ulaska i virtualna kopija za obranu.
- 65. Čitanje po verziji i po vremenu.
- 73. Desinkronizacija replaya kao oznaka.
- 74. Slojevi anotacije.
- 80. Info kartica i replay po slojevima.
- 111. Grana rada bez gubitka.
- 126. Vrsta revizije.
- 139. Stanje prije intervencije alata.
- 150. Trag prethodnika i sljedbenika odlomka.
- 154. Replay bez naknadne pameti.
- 175. Test reprodukcije prikaza.
- 179. Zlatni logovi vjernosti.
- 186. Podrijetlo odlomka po segmentu.
- 187. Tehnički replay po pokretanju.
- 193. Cue plan mentora.

### Faza 4, događaji, znak i pravila, 53 funkcija

- 4. Studentovo objašnjenje uz trenutak.
- 6. Log pristupa u istom timelineu.
- 9. Deklaracija AI kroz vrijeme po odlomku.
- 18. Provjera pravila kolegija iz loga, bez ocjene studenta.
- 20. Red pregleda bez rangiranja.
- 28. AI pomoć ponuđena i prihvaćena odvojeno.
- 46. Izjava neslaganja studenta.
- 47. Obračun otkrivanja procesa.
- 69. Elementi rada s identitetom.
- 87. Pravilo kolegija kao opis, sesija kao izvršenje.
- 88. Znak samo iz slijeda.
- 89. Uzročna veza događaja.
- 90. Dvije osi istine i znanja.
- 93. Kršenje pravila kao najkraći trag.
- 97. Status prijedloga u radu.
- 98. Dva zapisa, revizija i podrijetlo.
- 102. Super timeline s objašnjivim filterom.
- 108. Stablo značajki tehničkog rada.
- 112. Prag znaka s kontekstom uloga.
- 113. Proračun nesigurnosti pokazatelja i zaštitni pojas.
- 114. Proračun znakova i stopa poštenog zatvaranja.
- 119. Matrica konkurentnih objašnjenja znaka.
- 120. Ključne pretpostavke znaka ispisane.
- 121. Otkrivanje konteksta redom.
- 122. Dva praga znaka.
- 124. Uobičajena varijacija pisanja.
- 125. Status izvora nakon citiranja.
- 129. Zatvaranje znaka u dvije faze.
- 130. Nedovoljno evidencije kao stanje.
- 136. Izjava o zatvaranju znaka s obrazloženjem.
- 138. Tok pregleda koji se aritmetički slaže.
- 140. Ishodi istog znaka kao kontekst.
- 141. Provjera diferencijalnog funkcioniranja pravila.
- 144. Zaštitne mjere protiv igranja procesa.
- 146. Sigurna luka prije predaje.
- 149. Tvrdnja, evidencija, zadatak za svaki znak.
- 158. Krivulja neto koristi pravila.
- 159. Skup uvjerljivih objašnjenja znaka.
- 161. Kartica pravila i datasheet korpusa.
- 165. Stil samo uz uvjete i granicu.
- 167. Negativne kontrole pravila.
- 170. Vidljiv filter.
- 171. Sidro i prozor pregleda.
- 177. Suzdržavanje uz razlog.
- 181. Vlastita referenca studenta.
- 182. Najviše četiri specifična razloga znaka.
- 191. Atipičan nalaz kao okidač, ne optužba.
- 192. Razlog znaka istinit prema logu.
- 195. Proračun lažnih znakova.
- 196. Validacija signala prije znaka.
- 198. Klasifikacija odstupanja po učinku.
- 202. Upravljanje promjenom pravila.
- 204. Signal bez nazivnika nije nalaz.

### Faza 5, razgovor, obrana i izvoz, 40 funkcija

- 5. Potpisana potvrda predaje s offline provjerom.
- 14. Pitanja za usmenu obranu iz loga, student ih vidi unaprijed.
- 15. Priprema studenta iz vlastitog procesa.
- 25. Manifest rada po uzoru na C2PA.
- 30. Playlist ključnih trenutaka za mentora.
- 31. Primopredaja rada s otiskom.
- 35. ALCOA provjera loga.
- 37. Waterfall sesija s usporedbom.
- 42. Bisekcija odlomka.
- 43. Sakrij događaj u prikazu.
- 45. Differential verzije.
- 54. Minimalni tijek nastanka.
- 57. Checkpoint predaja kolegija.
- 59. PREMIS arhivski paket.
- 64. Popis odluka pisanja u običnom tekstu.
- 66. Razgovor kao postmortem bez krivnje.
- 76. Variant graph odlomka.
- 81. Minimalno i puno podrijetlo.
- 86. Više čitanja istog procesa.
- 92. Overlay sesija po poglavlju i math channel s formulom.
- 94. Karta predanog rada.
- 96. Zaključana predaja i ispravak novim upisom.
- 99. Prompt knjiga obrane.
- 106. Varijante procesa bez norme.
- 109. Protokol konstrukcije i drag test.
- 115. PROV izvoz dosjea.
- 116. Život teksta s cenzuriranjem.
- 118. Faze rada i status koji putuje s kopijom.
- 134. Slijepo drugo čitanje znaka.
- 135. Razgovor po PEACE protokolu.
- 137. Dokazni standard zaključka.
- 147. Restorativni dogovor popravka.
- 148. Postupak znaka u sučelju.
- 151. Karta nastanka predanog dokumenta.
- 152. Pravna zadrška i zapis uskraćivanja.
- 157. Razredi odgovora unaprijed.
- 164. Izvediv put popravka uz znak.
- 184. Pregled procesa nakon predaje.
- 197. Procjena procesa odvojena od ocjene.
- 200. Povjeravanje aktivnosti pisanja.

### Faza 6, ogledni rad i proširenja, 29 funkcija

- 11. Tehnički replay.
- 13. Samohodni film nastanka u 3 minute.
- 19. Anonimni agregat za fakultet.
- 21. Grupni replay po autoru.
- 22. Nastava uživo s replayom poslije.
- 26. Izvoz događaja u xAPI i Caliper oblik.
- 36. Graf koji kasni za podatkom.
- 38. Upozorenje o zastoju uz pristanak.
- 39. Grana odlomka za grupni rad.
- 50. Vanjsko sidrenje predaje po izboru fakulteta.
- 58. Razine dokaza predaje.
- 62. Kalibracija praga na anonimiziranim procesima.
- 67. Omjer znakova i potvrđenih razgovora.
- 68. Vodeni žig samo unutar deklarirane AI razine 3.
- 71. Selektivno pokazivanje tvrdnji procesa.
- 72. Timeline za dekana u običnom jeziku.
- 78. Revizija kvalitete uzorkom.
- 83. Hindcast pravila znaka.
- 127. Uloge doprinosa tima.
- 142. Pilot kao studija varijance.
- 156. Izlaz i proba izvoza.
- 160. Mjerenje primjerenog oslanjanja profesora.
- 162. Privatni agregati fakulteta.
- 163. Predregistrirani pilot.
- 168. Promjena pravila kao pravilnik.
- 173. Kalibracija po kolegiju.
- 178. Obuka s ubačenom pogreškom.
- 180. Promjena prikaza kao promjena pravila.
- 199. Vrijeme nula pilota.
