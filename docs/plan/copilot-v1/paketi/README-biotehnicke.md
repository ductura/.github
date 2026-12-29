# Paket biotehnicke, Biotehničke znanosti, v1.0.0

Pravila: 12 (important 0, recommended 0, hint 12). Extends: general. NN oznaka: 4. SHA-256: 2780a08438421c7e11446b49d23818f68948106cb8e65ab5f188b56e5f468b74.

## Pokriva

- Organizam ili sorta je točno navedena (bit.organism_or_sort_named)
- Sirovina je opisana (bit.raw_material_described)
- Uvjeti pokusa su opisani (bit.experiment_conditions)
- Ponavljanja su navedena (bit.replicates_biotech)
- Jedinice i razdoblje uz prinos (bit.units_and_period)
- Sezona ili godina podataka (bit.season_and_year)
- Usporedba s kontrolom ili standardom (bit.control_or_standard)
- Ograničenja su navedena (bit.biotech_limitations)
- Mjesto i tlo su opisani (bit.site_and_soil)
- Doza i primjena tretmana (bit.treatment_dose)
- Način mjerenja prinosa (bit.yield_measurement_method)
- Veličina uzorka je navedena (bit.sample_size_biotech)

## Namjerno ne pokriva

Ne pokriva sadržaj drugih područja ni točnost izračuna, koda ili tumačenja.

## Poznata ograničenja

- 12 od 12 pravila ima oznaku za provjeru i severity hint; popis s vlasnikom i sljedećim korakom u IZVORI.md.
- Predicate je contains_any_stem nad korijenima riječi; ne razumije značenje, pa lažni alarmi ovise o mjerenju na testnom skupu Faze 2 (MJERENJE-v1.md).
- Primjeri su izmišljeni i kratki; negativan primjer nije dokaz na stvarnim radovima.
