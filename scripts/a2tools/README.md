# Lokalna provjera plana 5.0

Pokreni u direktoriju `scripts` uz Python 3.11+ na Linuxu ili WSL-u. Alati koriste standardnu biblioteku. Ne zovu GitHub ni modele i ne mijenjaju izvršni red. Privatne ulaze i rezultate drži izvan repozitorija.

```sh
python3 -B -m unittest discover -s a2tools
python3 -m a2tools.queue_plan --summary
python3 -m a2tools.queue_plan --graph proposed --summary
python3 -m a2tools.context_card 3-R01
python3 -m a2tools.context_card 9-R01
python3 -m a2tools.path_check "$PRIVATE/scopes.json"
python3 -m a2tools.evidence ci "$PRIVATE/checks.json"
```

- Izvorni graf ima dva ciklusa pa prva provjera reda vraća kod 2. Druga simulira prijedlog matrice. Popis `ready` vrijedi samo za dostavljene podatke i ne odobrava rad. Za provjeru snimke dodaj `--state` i putanju prema primjeru u modulu. Dokaz i uvjete provjeri neovisno prije unosa. Bez snimke alat ne zna za tuđe rezervacije, odluke ni napredak.
- Kartica navodi izvornu poveznicu iz matrice. Za invalidaciju na drugoj reviziji koristi `--sha`. Izmjena sadržaja bilo kojeg izvora također obnavlja karticu. Na sustavu bez POSIX identiteta predmemorija je isključena. Testovi privatnosti zahtijevaju POSIX.
- Za provjeru preklapanja predaj cjelovit popis aktivnih i predloženih opsega s nazivom repozitorija kao prvom komponentom svake doslovne putanje. Primjer je `{"active":[{"task":"X","paths":["web/src"]}],"proposed":[{"task":"Y","paths":["web/src/a.ts"]}]}`. Sukob vraća 1, nevaljan ulaz ili dvostruki ID 2. Provjera ne zaključava putanje. Prije pisanja potvrdi stvarnu rezervaciju u službenoj evidenciji.
- Modul `evidence` čita normalizirani JSON. Sheme za `pr`, `ci`, `packet`, `tokens` i sintetički `staging` nalaze se u zaglavlju modula. Provjeri potpunost ulaza i zaključak u JSON-u. Uspješno čitanje zapisa ne dokazuje prolaz svih obveznih provjera niti prihvat zadatka.
