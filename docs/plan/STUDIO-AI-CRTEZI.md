# AI za crteže u Studiju

- Datum: 22. 12. 2026.
- Status: vlasnik je 22. 12. 2026. prihvatio smjer („može sve”). Pojedinosti u ovom dokumentu su PRIJEDLOG i ne grade se dok ih vlasnik ne potvrdi.
- Vezano: [STUDIO-PLAN.md](STUDIO-PLAN.md), [STUDIO-V12-CONNECT.md](STUDIO-V12-CONNECT.md) (paket 8), Ductus `docs/PRODUCT.md` §5 i §8.

Student opiše crtež, AI alat koji već koristi složi prvu verziju, a Studio je pretvori u crtež koji se može uređivati. Studio pritom ništa ne šalje na internet i nitko ne plaća dodatno. U povijesti ostaje zapisano da je početak crteža došao iz AI alata.

## Kako radi

1. Student odabere vrstu crteža i opiše što želi, npr. „električna shema s baterijom od 9 V i dva otpornika”.
2. Studio složi upit i kopira ga na klik.
3. Student ga zalijepi u svoj ChatGPT, Claude ili drugi alat i kopira odgovor.
4. Odgovor zalijepi u Studio. Studio ga provjeri i prikaže crtež prije umetanja.
5. Crtež se umeće kao obični elementi: student ih pomiče, ispravlja i briše. To nije slika.

Upit traži odgovor u zatvorenom zapisu (popis elemenata s mjerama), ne kao program ni kao HTML. Studio odbija sve što nije na popisu dopuštenih elemenata, jer je zalijepljeni odgovor nepouzdan unos.

## Što prvo

| Red | Crtež | Zašto |
| --- | --- | --- |
| 1 | Dijagram toka, organigram, mentalna mapa, vremenska crta | Koristi gotovo svima, a crtanje ovdje nije ono što se uči. |
| 2 | Električna shema i shema nosača | Studio može provjeriti rezultat računom, pa se greška AI-ja vidi. |
| 3 | Tlocrt i jednostavan tehnički crtež | Mjere moraju biti točne, a crtanje je često baš ono što se ocjenjuje. |

## Što nastavnik vidi

- U povijesti crteža stoji korak **„navedeno: iz AI alata”**, s nazivom alata koji je student upisao, opisom i vremenom. To je studentova izjava. Studio ne vidi razgovor i ne može potvrditi koji je alat korišten.
- Svaka promjena nakon umetanja bilježi se kao i svako drugo crtanje.
- Slika ili datoteka napravljena drugdje ima samo oznaku „uvezeno”. Studio ne pogađa je li je napravio AI i ne prikazuje postotke.

**Granica:** student može nacrtati nešto pomoću AI-ja izvan Studija i to precrtati ili uvesti. Studio to ne može otkriti i ne smije tvrditi da može.

## Tko odlučuje

- Dopuštenje daje nastavnik za svaki zadatak. Studio je bez prijave, pa sam ne zna pravila kolegija: student ih vidi u Ducturi, a zadatak ih može prenijeti u Studio kroz paket.
- Izvan zadatka, za vlastite bilješke, student AI crtež koristi slobodno.
- Zadatak ne smije zahtijevati AI (Ductus `docs/PRODUCT.md` §8).

## Pisanje

Studio ne nudi AI za pisanje. U Ducturi AI pomoćnik za tekst ostaje prema postojećim odlukama: samo ako ga zadatak dopušta, uz zapis što je preneseno u rad.

## Što nije u prvoj verziji

- **Prijava AI računom u Studiju.** Obične pretplate uglavnom se ne mogu koristiti iz tuđe aplikacije, a ključ za programski pristup student plaća zasebno. Uz to bi Studio morao slati podatke na internet, što danas ne radi.
- **Izravna veza s AI alatom na računalu.** Predviđena je u paketu 8 (lokalni MCP) i može doći kasnije.

## Pitanja za vlasnika

- [ ] Je li oznaka „navedeno: iz AI alata” dovoljna ili nastavnik treba vidjeti i upit koji je student koristio? Preporuka: spremiti i upit, jer ga Studio ionako slaže. Student prije slanja vidi što se šalje.
- [ ] Ako zadatak nema pravilo o AI-ju, što vrijedi? Preporuka: funkcija radi, a uz crtež uvijek stoji oznaka.
