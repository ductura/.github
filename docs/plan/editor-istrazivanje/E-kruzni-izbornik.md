# E. Kružni izbornik u editoru

Daniel 19. 12. traži da se kružni izbornik iz Design Studija preuzme u editor.

## Što postoji u Design Studiju

Izvor: `packages/app/public/studio60/studio/writing.js` (redci 84, 117, 251–267, 305–307).

- **Otvaranje:**
  - držanje prsta ili lijeve tipke miša na riječi oko 0,5 s (540 ms);
  - gumb „Kružni alati” na traci.
- **Izgled:** šest gumba u krugu oko mjesta klika, razmaknutih 60°. U sredini je gumb za zatvaranje s isječkom odabranog teksta. Polumjer je do 155 px, a krug ostaje unutar zaslona.
- **Sadržaj ovisi o tome što je pod prstom:**
  - običan tekst: A ili B, Polica, Poruka, Karta, Obrana, Svi alati;
  - navod: Citat, Izvor, PDF, Literatura, Obrana, Svi alati;
  - broj: Izračun, Grafikon, Podaci, Izvor, Obrana, Svi alati;
  - nastavnik: Poruka, Smjer, Označi, Procjena, Obrana, Svi alati.
- **Postavka:** „Kružni izbornik: Zadrži prst na riječi za kontekstualne alate”, s mogućnošću isključivanja.
- **Pristupačnost:** kad se izbornik otvori s trake, fokus ide na prvi gumb, a ostatak stranice postaje `inert`. Pri zatvaranju fokus se vraća na gumb s kojeg je otvoren.

## Prijedlog za editor

| Pitanje | Prijedlog | Zašto |
|---|---|---|
| Otvaranje mišem | Shift i desni klik (odluka Daniela 19. 12.) | Desni klik bez Shifta ostaje kontekstni izbornik (TextMenu.tsx). Firefox na Shift i desni klik uvijek otvara svoj izbornik, a stranica ga ne može presresti. Zato krug ide na `pointerdown` desne tipke uz Shift, a ne na događaj `contextmenu`. Ako Firefox ipak prikaže svoj izbornik, ostaju prečac s tipkovnice i stavka u desnom kliku „Kružni alati”. Ponašanje treba provjeriti u Chromeu, Edgeu, Firefoxu i Safariju. |
| Otvaranje dodirom | Dugi pritisak 0,5 s | Isto kao u Design Studiju. Na mobitelu zamjenjuje desni klik. |
| Otvaranje tipkovnicom | Prečac Mod+. (točka) i stavka u paleti naredbi | Na Windowsu Alt+Space otvara izbornik prozora, a Mod+K je paleta. **Otvoreno pitanje:** Ctrl+. u editoru već uključuje „Način fokusa”, pa se prije ED-KRUG-01 mora odlučiti koji od njih mijenja prečac. |
| Gdje se pojavljuje | Oko kursora, unutar zaslona; na mobitelu iznad tipkovnice (visualViewport) | Kao u Design Studiju. |
| Sadržaj | Šest radnji po vrsti mjesta (tekst, odabir, navod, naslov, formula, tablica, slika). Šesta je uvijek „Svi alati”. | Isto načelo kao Design Studio. Radnje se uzimaju iz postojećih naredbi editora (palette.ts), ne dodaju se nove funkcije. |
| Uz oba prozora | Isti skup radnji kao izbornik nad odabirom (faza A, prijedlog 3), samo raspoređen u krug | Jedan izvor radnji za izbornik nad odabirom, desni klik i krug. |
| Postavka | „Kružni izbornik” uključen ili isključen u postavkama editora; zadano uključen na računalu, tabletu i mobitelu (odluka niže) | Kao u Design Studiju. |
| Pristupačnost | Strelice kruže kroz gumbe, Enter pokreće, Esc zatvara i vraća fokus. `role="menu"`, smanjeno kretanje bez animacije. | WCAG 2.1.1, 2.4.3 i 2.3.3. |
| Izgled | Prema Design Studiju (Staklo), tamni i svijetli | Vizual radi samo lokalno. Daniel ga vidi prije PR-a. |
| Evidencija | Krug samo poziva postojeće naredbe i ne mijenja evidenciju. Ako radnja umeće tekst, ide kroz isti put kao gumb na traci. | Nije kritično, osim ako se doda „Zalijepi”. |

## Odluka Daniela (19. 12.)

1. Mišem se kružni izbornik otvara **desnim klikom uz Shift**. Desni klik bez Shifta ostaje kontekstni izbornik. Držanje lijeve tipke ne otvara krug.
2. Kružni izbornik je **zadano uključen na računalu, tabletu i mobitelu**. Na dodirnim uređajima otvara se dugim pritiskom, a tipkovnicom prečacem Mod+.. U postavkama se može isključiti.

Napomena uz točku 2 (22. 12.): Mod+. je na Windowsu Ctrl+., koji je zauzet „Načinom fokusa”. Odluka o prečacu je otvorena (`F-plan-zadataka.md`, odjeljak 13).

## Redoslijed

Ide nakon ED-OGL-11..27 (izgled kao ogledni rad), zajedno s prijedlogom iz faze A o izborniku nad odabirom.

## Dopuna 23. 12.

Krug se otvara i klikom na ručku bloka i na „+”, dobiva drugi stupanj izbora i skupove za sve vrste blokova. Vidi `H-izravno-uredivanje.md` i ED-POB-77 do 80. Odluke od 19. 12. ostaju.
