# Ductura Studio V12 · Connect

Zadatak za orkestratora · 19. prosinca 2026.
Mjesto: `docs/plan/STUDIO-V12-CONNECT.md` u `ductura/.github`. Kôd po paketima ide kao zasebni PR-ovi s `Task: DAN-xxx`.

## 1. Odluka vlasnika

- V12 obuhvaća svih šest nadogradnji i razvija se paralelno.
- Razvoj je lokalan. Sve postojeće funkcije Studija 11 ostaju i ne smiju nazadovati.
- Polazište: `Ductura-Studio-v11.html`, radna skica `ductura-radne-skice.totalcoyote65.chatgpt.site`, dokument „Plan V7–V12”.
- Staging glavne aplikacije nije dio V12. Paljenje staginga i poveznica za Srce posebna su vlasnička radnja (vidi točku 9).

## 2. Pravila za sve pakete

1. **Prvo paket 0.** Nijedan drugi paket ne spaja se prije njega. Paketi 1 do 6 mogu se razvijati usporedno odmah nakon što je shema iz paketa 0 dogovorena.
2. **Jedan paket, jedan PR, jedno područje datoteka.** Paket ne mijenja datoteke drugog paketa. Zajedničke promjene idu kroz paket 0.
3. **Bez novih slojeva preko starih.** Zabranjeno je dodavati `eleven.css`, `twelve.css` ili skripte koje nadjačavaju ranije. Promjena ide u modul kojem pripada.
4. **Spajanje jedan po jedan**, redoslijedom iz točke 6. Nakon svakog spajanja prolazi cijeli regresijski skup V11.
5. **Iskreni tekstovi u sučelju.** Svaki opis mora reći što se stvarno bilježi. Ne smije se obećavati praćenje poteza tamo gdje postoje samo spremljene verzije.
6. **Uz svaki paket ide skica** (u ovom dokumentu ili kao slika u PR-u) i kratak zapis provjere: što je provjereno u pregledniku, a što na stvarnom uređaju.

## 3. Paket 0 · Zajednički temelj

### 3.1 Format događaja i verzija (shema v12)

Jedan zapis za Studio, vanjske programe, uvoz u editor i reprodukciju.

```json
{
  "v": 12,
  "id": "evt_…",
  "project": "prj_…",
  "variant": "var_…",
  "source": {
    "kind": "studio | word | autocad | blender | photoshop | illustrator | revit | editor | import",
    "app": "naziv i verzija programa ako je poznata",
    "file": "naziv praćene datoteke, bez putanje"
  },
  "type": "edit | save | snapshot | import | comment | revision | share",
  "at": "ISO vrijeme",
  "timing": "recorded | file-mtime | estimated | sample",
  "granularity": "action | save",
  "hash": "sha256 sadržaja ili snimke",
  "parent": "evt_… ili null",
  "group": "skupina promjena",
  "payload": "referenca na blob u pohrani",
  "privacy": "private | phase | final"
}
```

- `granularity` razlikuje poteze u Studiju (`action`) od spremljenih verzija iz vanjskih programa (`save`). Reprodukcija ga mora vizualno razlikovati.
- `timing` je obavezan. Ogledna vremena imaju `sample`, vrijeme izmjene datoteke `file-mtime`.
- Postojeći zapisi V11 pretvaraju se jednosmjernom migracijom, uz test da se otisci i broj događaja podudaraju prije i nakon migracije.

### 3.2 Pohrana

- Pozvati `navigator.storage.persist()` pri prvom spremanju projekta i prikazati stanje u „Na ovom uređaju”.
- Ako trajna pohrana nije odobrena (Safari bez početnog zaslona), prikazati upozorenje i ponuditi šifriranu kopiju.
- Dodati web manifest i ikone za „Dodaj na početni zaslon”.

### 3.3 Objedinjavanje koda

- 24 CSS i 43 JS datoteke objediniti po modulima (`home`, `notebook`, `canvas`, `replay`, `tree`, `share`, `sync`, `recovery`, `studios/*`).
- Samostalni HTML i dalje se gradi iz istih izvora jednom naredbom.

### 3.4 Popravci iz pregleda V11

| Nalaz | Očekivano |
| --- | --- |
| „Otvori projekt” na početnoj vodi na međukorak (pregled projekta preko editora) | Gumb vodi ravno u editor; pregled projekta ostaje dostupan iz izbornika projekta |
| Serifni font nije ugrađen, pada na Georgiju ili Times | Ugraditi serifni font s hrvatskim znakovima ili prijeći na ugrađeni DM |
| Oznake na traci Mentorstvo u reprodukciji se režu („Komentar m”, „Odgovor stu”) | Skraćeni natpis s punim nazivom u oblačiću, bez rezanja usred riječi |
| Natpisi u malim 3D prikazima usporedbe nečitljivi | Natpise sakriti ispod određene širine ili ih prikazati ispod slike |
| Reprodukcija se otvara na 54/60 | Otvara se na početku, osim kad se otvara iz konkretnog događaja |
| Plan miješa MB i MiB | Jedna jedinica u sučelju i uputama |

**Prihvat paketa 0:** shema dokumentirana i pokrivena testovima, migracija V11 prolazi, pohrana traži trajnost, svi nalazi iz tablice zatvoreni, regresija V11 prolazi.

## 4. Paketi 1 do 6

### Paket 1 · Word i spremljene verzije

**Cilj:** praćenje izričito odabrane `.docx` datoteke i bilježenje svake spremljene verzije.

- Dodatak za računalo (Connect) prati samo datoteke koje je student sam odabrao.
- Na svako spremanje: SHA-256, opcionalna lokalna kopija, razlika teksta prema prethodnoj verziji (ulomci dodani, obrisani, izmijenjeni).
- Događaji ulaze u shemu v12 s `source.kind = word` i `granularity = save`.
- **Izvan opsega:** bilježenje poteza unutar Worda, makronaredbe, dodatak unutar samog Worda.

**Prihvat:** tri spremanja iste datoteke daju tri događaja s ispravnim otiscima i razlikama; preimenovanje i premještanje datoteke ne prekidaju praćenje; prestanak praćenja briše samo lokalne kopije koje je student odabrao obrisati.

### Paket 2 · AutoCAD, Blender i ostali programi

**Cilj:** isto praćenje spremljenih verzija za AutoCAD (DWG, DXF), Blender, Photoshop, Illustrator i Revit.

- Jedan dodatak s modulom po vrsti datoteke, ne zasebne aplikacije.
- Za DXF: pregledna snimka i broj entiteta po sloju. Za ostale: otisak, veličina, vrijeme i sličica ako je program izvozi.
- Ogledne datoteke iz `connect10/Primjer` služe kao testni skup.
- **Izvan opsega:** čitanje unutarnjih naredbi programa, izvorni dodaci unutar svakog programa.

**Prihvat:** svaki podržani format daje događaj sa `source.kind` i sličicom ili jasnom oznakom da je sličica nedostupna; nepodržana datoteka odbija se uz poruku, bez rušenja.

### Paket 3 · Izravni uvoz u glavni studentski editor

**Cilj:** student iz Studija prenosi odabrani tekst, skice, modele i kôd u glavni editor Ducture.

- Nadograđuje zakrpu iz `app10`: ulaz u Studio i odabir pojedinih blokova prije potvrde.
- Uvezeni blok u editoru nosi oznaku izvora i otisak; povijest bloka ostaje u Studiju i dostupna je iz bloka.
- Mora proći provjeru u cijelom klijentu glavne aplikacije (repo `ductura`, `Aplication_front`), ne samo u modelu editora.
- **Ovo je prvi paket koji se spaja nakon paketa 0.**

**Prihvat:** uvoz teksta, slike, 3D snimke i IPYNB koda; poništavanje uvoza; ponovni uvoz iste verzije ne stvara duplikat; prikaz izvora vidljiv i mentoru u pogledu provjere.

### Paket 4 · Objedinjena reprodukcija iz više programa

**Cilj:** jedna vremenska crta za Studio, editor i vanjske programe.

- Trake po izvoru (Studio, Word, AutoCAD…), uz postojeće trake V11.
- Događaji s `granularity = save` prikazuju se kao točke verzija, ne kao neprekinut tijek. Između dviju verzija piše „promjene između spremanja nisu zabilježene”.
- Usporedba dviju verzija iz vanjskog programa: tekstualna razlika za DOCX, snimke jedna uz drugu za ostalo.
- **Spaja se zadnji**, jer ovisi o paketima 1, 2 i 3.

**Prihvat:** ogledni projekt s događajima iz najmanje tri izvora reproducira se bez pogreške; filtriranje po izvoru radi; vizualna razlika između poteza i spremanja jasna je bez objašnjenja.

### Paket 5 · Dobrovoljno dijeljenje uz obostranu suglasnost

**Cilj:** nadograditi postojeći tijek V11 (zahtjev, prihvat primatelja, ponovna potvrda studenta) na nove izvore.

- Student za svaki izvor posebno bira hoće li ga uključiti (npr. Studio da, Word samo završna verzija).
- Pregled prije izvoza prikazuje točno što primatelj dobiva, po izvorima.
- Opoziv otvorenog zahtjeva ostaje kao u V11; poslana datoteka ne može se opozvati i to se jasno piše.
- **Izvan opsega:** provjera identiteta osoba (ostaje za glavni sustav i AAI).

**Prihvat:** zahtjev, prihvat, potvrda i izvoz prolaze za svaku razinu (Završni rezultat, Odabrane faze, Potpuna reprodukcija) s novim izvorima; isključeni izvor ne pojavljuje se ni u kojem dijelu izvoza.

### Paket 6 · Prijenos između računala, iPada i iPhonea

**Cilj:** učiniti postojeći prijenos iz V11 pouzdanim na stvarnim uređajima.

- Polazište: šifrirana kopija s odvojenim kodom, QR na istoj mreži, izravna WebRTC veza.
- Dodati prijenos novih vrsta događaja (paketi 1 i 2) i njihovih lokalnih kopija, uz granicu veličine i odabir faza kad je kopija prevelika.
- Sukobi i dalje idu u zasebnu varijantu.
- **Obavezna provjera na fizičkim uređajima:** iPhone (Safari i početni zaslon), iPad s Apple Pencilom, računalo s Windowsima.
- **Izvan opsega:** automatsko dvosmjerno spajanje izmjena.

**Prihvat:** prijenos u sva tri smjera na stvarnim uređajima, zapisan u izvještaju provjere s modelom uređaja i verzijom preglednika; prekid veze usred prijenosa ne oštećuje rad ni na jednoj strani.

## 5. Skice

### 5.1 Connect · praćene datoteke (paketi 1 i 2)

```
┌ Connect ─────────────────────────────── Na ovom računalu ┐
│  Praćene datoteke                           [+ Odaberi]  │
│  ┌────────────────────────────────────────────────────┐  │
│  │ W  Diplomski_rad.docx     12 verzija · danas 18:40 │  │
│  │    Lokalne kopije: uključeno      [Projekt ▾] [⋯]  │  │
│  ├────────────────────────────────────────────────────┤  │
│  │ A  Tlocrt_kat2.dxf         4 verzije · jučer 21:05 │  │
│  │    Lokalne kopije: isključeno     [Projekt ▾] [⋯]  │  │
│  └────────────────────────────────────────────────────┘  │
│  Bilježe se samo spremljene verzije. Promjene između     │
│  dvaju spremanja nisu vidljive.                          │
└──────────────────────────────────────────────────────────┘
```

### 5.2 Uvoz u glavni editor (paket 3)

```
┌ Uvezi iz Studija ──────────────────────────────── ✕ ┐
│  Kuća na obali · varijanta A                        │
│  ☑ Tekst · „Veza etaža” (2 odlomka)                 │
│  ☑ Skica 2 · tlocrt                                 │
│  ☐ Arhitektura · model (snimka 3D prikaza)          │
│  ☐ Rukopis                                          │
│  ─────────────────────────────────────────────────  │
│  Svaki blok nosi oznaku izvora i otisak.            │
│  Povijest ostaje u Studiju.                         │
│                    [Odustani]  [Uvezi 2 bloka]      │
└─────────────────────────────────────────────────────┘
```

### 5.3 Objedinjena reprodukcija (paket 4)

```
 00:00            00:10            00:20            00:30
 Tekst     ▮▮▮▮▮                    ▮▮▮
 Skica           ▮▮▮▮▮▮▮
 Studiji                 ▮▮   ▮▮        ▮▮
 Word      ●───────────●──────────────●            ← spremanja
 AutoCAD              ●──────────●                 ← spremanja
 Mentorstvo                [Komentar]   [Dorada]
 ● = spremljena verzija · ▮ = zabilježen potez
```

### 5.4 Dijeljenje po izvorima (paket 5)

```
┌ Što primatelj dobiva ───────────────────────────────┐
│  Razina: Odabrane faze                              │
│  Studio      ☑ faze 2 i 4                           │
│  Word        ☑ samo završna verzija                 │
│  AutoCAD     ☐ ne uključuj                          │
│  ─────────────────────────────────────────────────  │
│  [Pregledaj prikaz]            [Pošalji zahtjev]    │
│  Poslanu datoteku nije moguće opozvati.             │
└─────────────────────────────────────────────────────┘
```

### 5.5 Prijenos između uređaja (paket 6)

```
 Računalo                         iPhone
 ┌───────────────┐   QR / kod    ┌───────────────┐
 │ Pošalji kopiju│ ────────────► │ Primi kopiju  │
 │ Broj: 418 263 │   provjera    │ Broj: 418 263 │
 │ 3 projekta    │ ◄──────────── │ Pregled uvoza │
 └───────────────┘               └───────────────┘
 Ako izravna veza nije dostupna: šifrirana datoteka.
```

## 6. Redoslijed spajanja

| Red | Paket | Ovisi o | Razlog |
| --- | --- | --- | --- |
| 1 | 0 · Temelj | nema | Shema, pohrana i objedinjen kôd za sve |
| 2 | 3 · Uvoz u editor | 0 | Jedini paket koji ulazi u pilot |
| 3 | 6 · Prijenos | 0 | Nadogradnja postojećeg, traži testiranje na uređajima |
| 4 | 5 · Dijeljenje | 0 | Nadogradnja postojećeg tijeka V11 |
| 5 | 1 · Word | 0 | Prvi vanjski izvor |
| 6 | 2 · Ostali programi | 0, 1 | Isti dodatak, novi moduli |
| 7 | 4 · Objedinjena reprodukcija | 1, 2, 3 | Treba sve izvore |

## 7. Što V12 ne obećava

- Praćenje poteza unutar vanjskih programa.
- Provjeru identiteta autora, mentora ili primatelja.
- Automatsko dvosmjerno spajanje izmjena između uređaja.
- Prijenos pune reprodukcije u glavni sustav na poslužitelju.

## 8. Definicija gotovog za V12

- Svih sedam PR-ova spojeno redoslijedom iz točke 6.
- Regresija V11 prolazi nakon svakog spajanja.
- Izvještaj provjere razdvaja „provjereno u pregledniku”, „provjereno programskim testom” i „provjereno na fizičkom uređaju”.
- Ažuriran dokument „Plan V7–V12” s odjeljkom V12 koji opisuje stvarno stanje.
- Samostalni HTML Studija 12 izgrađen iz istih izvora.

## 9. Vlasnička radnja izvan V12

- Upaliti staging glavne aplikacije i poslati poveznicu Centru za e-učenje Srca (traženo na sastanku 10. 12. 2026.).
- Ne ovisi ni o jednom paketu V12 i ne blokira razvoj.
