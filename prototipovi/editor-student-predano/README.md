# Student nakon predaje

Daniel, 22. 12. 2026., nakon pregleda snimki: „Da, želim da baš tako izgleda u aplikaciji”.

Isti ekran kao kod nastavnika (`../editor-nastavnik-predano`), bez crteža i bez kartica. Podaci su ogledni.

| Stanje | Što student vidi |
|---|---|
| `?stanje=ceka` | Rad je zaključan, potvrda predaje istaknuta je na vrhu |
| `?stanje=osvrt` | Završni osvrt, tek kad ga nastavnik zaključi |
| `?stanje=dorada` | Popis onoga što treba ispraviti i gumb za nastavak pisanja |

- Student čita komentare i odgovara na njih.
- Student ne vidi privatne bilješke, nacrt osvrta ni „Pročitano 0 od 7”.
- Prototip samo skriva te podatke. U aplikaciji ih poslužitelj ne smije ni poslati studentu.
- Objava zaključenog osvrta studentu traži dio na poslužitelju; potvrđenog ugovora za to još nema.

## Pokretanje

`node napravi.cjs ../editor-nastavnik-predano/dist` slaže `dist/`; otvara se `dist/predaja/student.html`.
`node snimi.cjs <putanja do paketa playwright>` ponavlja snimke i provjere.
Datoteke u `predaja/` ispis su iste skripte, za čitanje bez pokretanja.
