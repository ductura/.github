# Provjera Faze 1, 2026-12-28

Prolazi:
- WorkTypeId 2 razine u types.ts i shemi, requiredFor i workTypes.
- 15 oglednih paketa, general, 8 podrucja, 6 pilot-polja, sample true,
  svako pravilo pozitivan i negativan primjer.
- Validator python3 validate.py prolazi na svih 15 paketa, izlaz 0.
- Sest namjerno losih primjera u tests/pad/ pada s razlogom, izlaz 1.
- Mapa: 496 datoteka, 138 prefiksa izbrojeno preko GitHuba 2026-12-28,
  23 prefiksa s disciplinom, 26 nejasnih na general s razlogom.
- nnFieldCode za 6 pilot-polja, psychology 5.07 s napomenom o 5.06.
- Sidro uskladeno sa sentence-roles-v1, razlika samo role.
- README i ODLUKE.md, mentor i sinkronizacija otvorene odluke.

Ne prolazi ili za provjeru:
- Oznake NN 3/2024 nisu ponovno otvorene u sluzbenom tekstu u ovom prolazu,
  preuzete su iz plana i README-a PR-a 330. Za provjeru prije Faze 3.
- Dodjela podrucja prefiksima je prema nazivu ustanove, 26 nejasnih i
  nekoliko vjerojatnih treba rucnu provjeru po sluzbenom izvoru ustanove.
- Validator provjerava podskup draft 2020-12 koji ova shema koristi,
  vlastitim kodom bez ovisnosti, ne punim jsonschema alatom.
- Ogledna pravila nisu provjerena na stvarnim radovima, to je Faza 3.
