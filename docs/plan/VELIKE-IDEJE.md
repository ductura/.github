# Velike ideje: Lekta i Ductura (V1 do V50)

19. 12. 2026. · Daniel Rišavi · brainstorming u chatu

Ovo su **strateški smjerovi, ne zadaci**. Ne idu u `red.json` dok Daniel ne izabere ideju i dok se ne napiše zadatak s "Gotovo kad". Nijedna ideja nije bila u kodu ni u planovima na dan pisanja; gdje se gradi na postojećem, navedeno je.

Teza: vrijednost ne dolazi od najboljeg editora, nego od **standarda i povjerenja**. Studenti donose fakultete, fakulteti potvrđuju pravila i autorstvo, a standard koji vrijedi svugdje dovodi nove studente (ploča: [Velike ideje](https://claude.ai/artifact/NXkiwL5jRcavGCXEmBWraq#page-p2)).

Granice za sve ideje: mentor dobiva uvid, a ne nadzor (Ustav proizvoda); dokazi o studentu ostaju njegovi i on bira kome ih pokazuje; sve zbirno samo anonimno i uz DPIA; nema ranog upozorenja "tko će probiti rok".

## A. Standard i tvrtka

| Br. | Ideja | Što je i zašto vrijedi | Gradi na, pazi |
| --- | --- | --- | --- |
| V1 | Potvrda autorstva uz diplomu | Zapis nastanka rada kao provjerljiva digitalna vjerodajnica (EU digitalne vjerodajnice, Europass). Ne otkriva AI, nego dokazuje čovjeka; diploma opet vrijedi. | Zapis nastanka rada, otisci; student bira kome je pokazuje |
| V2 | Pravila fakulteta kao otvoreni standard | Lektini profili kao javni registar koji čitaju svi alati (Word, Overleaf, Docs). Tko vodi registar, drži tržište, kao Crossref za DOI. | Lekta profili, L3 |
| V13 | Plaćanje po obranjenom radu | Fakultet plaća po uspješno obranjenom radu, ne licencu unaprijed. Za dekana bez rizika. | definicija "obranjenog" ne smije poticati propuštanje slabih radova |
| V41 | Pravila iz PDF pravilnika automatski | Fakultet učita pravilnik, AI izvuče nacrt pravila s brojem stranice, čovjek potvrdi. Jedini način da registar (V2) naraste na tisuće fakulteta. | Lektin verifikacijski tok (`src/verification`), statusi verified/unverified |
| V42 | Paket za novu zemlju | Nova država = paket: pravopis, tipografija, citatni stilovi, agencija za akreditaciju, repozitorij. Širenje bez prepisivanja proizvoda. | Lekta profili, hr-dict kao uzorak |
| V46 | Oznaka "provjerena pravila" | Fakultet čija su pravila strojno provjerena dobiva javnu oznaku. Marketing za fakultet, standard za vas. | V2 |
| V47 | Podaci za istraživanje učenja | Anonimni podaci o procesu pisanja, uz pristanak, za istraživače obrazovanja. Znanstveni radovi o tome kako studenti pišu donose ugled i partnerstva. | etičko povjerenstvo, DPIA |
| V48 | Godišnje "Stanje akademskog pisanja u Hrvatskoj" | Javni izvještaj iz zbirnih podataka. Mediji, ministarstvo, fakulteti čitaju; besplatan marketing. | samo zbirno |
| V50 | Suvereni smještaj podataka | Podaci na nacionalnoj infrastrukturi (npr. Srce) ili u državi kupca. Javna sveučilišta u EU to sve češće traže. | razgovor sa Srcem |

## B. Distribucija i nova tržišta

| Br. | Ideja | Što je i zašto vrijedi | Gradi na, pazi |
| --- | --- | --- | --- |
| V11 | Ductura u Merlinu i Moodleu (LTI 1.3) | Nastavnik zada rad u Merlinu, student ga otvori u Ducturi, ocjena se vraća. Moodle koriste tisuće sveučilišta: distribucija bez prodajnog tima. | Srce (Merlin) |
| V12 | Teme iz gospodarstva | Tvrtke objavljuju stvarna istraživačka pitanja, student bira temu, tvrtka prati napredak samo uz pristanak. Treća strana koja plaća; studenti dobivaju posao. | pristanak studenta |
| V9 | Putovnica pisanja od srednje škole | Isti editor za maturalni rad (maturiraj.hr). Tko uđe sa 17, ostaje do doktorata. | samostalni editor E1 do E8 |
| V39 | Doktorski studij | Doktorat kroz članke (kumulativna disertacija), više mentora, rokovi doktorske škole. Skuplji segment, isti motor. | pravila doktorskih škola u Lekti |
| V40 | Nastavnici pišu svoje radove u Ducturi | Isti editor za članke profesora. Kad profesor koristi alat, preporučuje ga studentima. | V44 |
| V43 | Pravo i javna uprava | Isti motor za odvjetničke podneske (NN, članci zakona) i dokumente javne uprave po propisima o uredskom poslovanju. Velika susjedna tržišta. | Lekta `legal-citation` |
| V44 | Znanstveni časopisi | "Upute autorima" časopisa kao Lekta pravila; Hrčak okuplja stotine hrvatskih časopisa. Spremnost članka za predaju jednim klikom. | V2, Hrčak |

## C. Fakulteti: zašto plaćaju

| Br. | Ideja | Što je i zašto vrijedi | Gradi na, pazi |
| --- | --- | --- | --- |
| V3 | Obrana u 10 minuta | Osobna usmena pitanja iz procesa pisanja (lijepljeno, najviše prepravljano, jedva otvoreni izvori), uz bodovnu listu. Fakulteti se zbog AI-ja vraćaju usmenim provjerama. | Zapis nastanka rada, `mentor/DefensePanel.tsx`; ostaje studentu |
| V5 | Svaki citat dokazan | Doslovni navod vezan uz snimku stranice PDF-a s otiskom; jamstvo "nula izmišljenih citata". | `sources/proofs`, A4 |
| V6 | Rad ne umire na polici | Nakon obrane: repozitorij s metapodacima, nacrt članka, engleski sažetak, sažetak za javnost. Fakulteti se mjere po objavama. | D10, Dabar |
| V7 | Paket za akreditaciju | Anonimni zbirni dokazi o kvaliteti radova za agenciju za kvalitetu (AZVO i drugdje). | A3, katalog grešaka |
| V8 | Karta znanja države | Iz anonimne literature svih radova: što se citira, što se ponavlja, o čemu nitko nije pisao. | samo zbirno |
| V14 | Otvoreni podaci iz radova | Podaci rada uz pristanak u repozitorij s DOI-jem, po pravilima FAIR. Fakulteti to moraju pokazivati zbog EU projekata. | pristanak, anonimizacija |
| V15 | Pristupačni rad automatski | EPUB, zvučna inačica, sažetak lakim jezikom, provjereni opisi slika. Pomaže javnim ustanovama s obvezama pristupačnosti. | opseg obveze provjeriti s pravnikom |
| V16 | Cjeloviti tekst iz knjižnice | Članak se otvara kroz pretplate fakultetske knjižnice. Veće korištenje pretplata je argument knjižnice pri obnovi ugovora. | licence izdavača |
| V17 | Pametniji raspored mentora | Prijedlog mentora po temi i prikaz opterećenja mentora za upravu. | samo zbirno, ne nadzor studenata |
| V33 | Ogledni radovi po metodi | Knjižnica dobrih radova fakulteta po metodi ("kako su drugi radili anketu"), uz pristanak autora. | standard oglednog rada |
| V34 | Ujednačeno ocjenjivanje | Anonimna raspodjela ocjena prema rubrici po fakultetu, da mentori vide odstupaju li. | osjetljivo, samo zbirno i za upravu |
| V35 | Pravilnik koji uči | Fakultet vidi koja pravila studenti najčešće krše i prepravi nejasna. Lektini podaci postaju bolji pravilnik. | Lekta nalazi, zbirno |
| V36 | Dosje za povjerenstvo | Jedna stranica za članove povjerenstva: sažetak, presude hipoteza, stanje Lekte i Zapisa, ključne brojke. Štedi sate. | N8, D0, Zapis |
| V37 | Digitalni potpis izjava | Izjava o izvornosti i suglasnost mentora potpisane digitalno (npr. certifikati osobne iskaznice ili FINA). Kraj papira pri predaji. | pravni okvir po fakultetu |
| V38 | Zajednički studiji | Pravila dvaju sveučilišta odjednom za zajednički rad (Erasmus, joint degree). Nitko to nema. | spajanje dvaju Lekta profila |

## D. Studenti: zašto ostaju

| Br. | Ideja | Što je i zašto vrijedi | Gradi na, pazi |
| --- | --- | --- | --- |
| V4 | Rad koji se sam provjerava | Klik na brojku pokazuje podatke i izračun. | N1, N5 |
| V10 | Dvojezični rad uvijek usklađen | Hrvatski i engleski odlomak po odlomak, zastarjeli odlomak označen. | editor |
| V18 | AI koji zna samo tvoje izvore | Odgovara isključivo iz studentovih PDF-ova, s brojem stranice. Ne piše rad i ne izmišlja izvor, pa ga fakultet može dopustiti. | `pdf-reader`, `assistant-chat` |
| V19 | Simulirano povjerenstvo | Metodolog, stručnjak za temu i strogi recenzent napadaju rad po rubrici fakulteta. Trening, ne provjera. | rubrike fakulteta |
| V20 | Replikacijski lanac | Radovi s podacima postaju zadaci za iduću generaciju: ponovi analizu. | alat za replikaciju u PSPP-u (Katedra) |
| V21 | Citiranost studentskih radova | Kad budući rad citira tvoj diplomski, vidi se u profilu. Uz V1 provjerljiv životopis. | V6 |
| V22 | Izlaz iz blokade | Kad student danima stoji, editor predloži najmanji sljedeći korak iz strukture rada ("tri rečenice o tablici 2"). | struktura rada, praznine |
| V23 | Lokalna transkripcija intervjua | Snimka intervjua postaje tekst na uređaju i ide ravno u kvalitativno kodiranje. | `qualitative-coding` na poslužitelju; privatnost ispitanika |
| V24 | Zajedničko pisanje u tišini | Online sesije od 50 minuta sa studentima istog fakulteta, svatko piše svoj rad. Motivacija i širenje od usta do usta. | sesija pisanja |
| V25 | Hrvatsko strukovno nazivlje | Uz engleski pojam editor predloži hrvatski iz Strune (IHJJ) i pazi da se pojam piše dosljedno. Nitko izvan Hrvatske to ne može. | uvjeti korištenja Strune |
| V26 | Jezični savjetnik | Hrvatske jezične dvojbe i anglizmi s objašnjenjem, ne samo pravopis. | Lekta `grammar-hr` |
| V27 | Sumnjivi izvori | Upozorenje na grabežljive časopise i povučene članke prije nego uđu u literaturu. | A1, A2 iz plana za povučene |
| V28 | Konzultacije uz odlomak | Dogovor konzultacija iz editora, mentor odmah vidi odlomak o kojem se radi. | komentari, mentor |
| V29 | Portfelj i vlastiti raniji radovi | Seminari kroz studij na jednom mjestu, uz upozorenje na preklapanje s vlastitim ranijim radom. | Lekta provjera preklapanja |
| V30 | Prijava teme i plan rada | Obrazac prijave teme i plana i programa rada po predlošku fakulteta. | Katedra "plan i program" |
| V31 | Etičko povjerenstvo i ispitanici | Zahtjev etičkom povjerenstvu, informirani pristanak i obavijest ispitanicima po GDPR-u, po predlošku fakulteta. | predlošci fakulteta |
| V32 | Word u oba smjera | Mentor radi u Wordu s praćenjem promjena, Ductura vraća njegove izmjene i komentare u rad. Uklanja najveću zapreku prelasku. | WordReplica, Lekta parser |
| V45 | Mentor glasom s mobitela | Mentor snimi kratku poruku uz odlomak, student je čuje ili pročita kao tekst. Brže povratne informacije. | komentari |
| V49 | Diplomski u 90 dana | Vođeni program s fazama, rokovima i grupom studenata iste godine. Prodaje se i studentima izvan fakulteta. | samostalni editor |

## Preporuka

Ideje se nakon pedesete počinju ponavljati ili su sitne inačice postojećih, pa je ovdje stalo.

Prvih deset po vrijednosti i izvedivosti:
1. **V32 Word u oba smjera:** uklanja najveću zapreku za mentore; WordReplica već postoji.
2. **V11 Merlin i Moodle:** distribucija kroz Srce i svijet.
3. **V1 Potvrda autorstva:** srž priče za fakultete i ulagače.
4. **V18 AI koji zna samo tvoje izvore:** AI koji fakultet može dopustiti.
5. **V41 Pravila iz PDF pravilnika:** bez toga V2 ne raste.
6. **V36 Dosje za povjerenstvo:** brzo, vidljivo, svidi se profesorima.
7. **V30 Prijava teme:** prvi dodir studenta s Ducturom.
8. **V25 Strukovno nazivlje:** hrvatska prednost koju nitko ne može kopirati.
9. **V3 Obrana u 10 minuta:** odgovor na AI koji fakulteti traže.
10. **V44 Časopisi:** prvo susjedno tržište, isti motor.
