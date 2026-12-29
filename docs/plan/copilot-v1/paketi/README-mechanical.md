# Paket mechanical, Strojarstvo, v1.0.0

Pravila: 20 (important 0, recommended 0, hint 20). Extends: tehnicke. NN oznaka: 2.11. SHA-256: 0ab04722bac29e4ad4049c98a49a1901784d6fd37778092d2ff1d2e2d79298cf.

## Pokriva

- Zahtjev je brojčan (mec.requirement_numeric)
- Zahtjev ima jedinicu (mec.requirement_unit)
- Pretpostavke proračuna (mec.calculation_assumptions)
- Materijal ima oznaku (mec.material_designation)
- Norma je navedena (mec.standard_cited)
- Rezultat i dopuštena granica (mec.result_vs_limit)
- Faktor sigurnosti (mec.safety_factor)
- Validacija proračuna je opisana (mec.validation_described)
- Simulacija i eksperiment (mec.simulation_vs_experiment)
- Crtež ima oznake (mec.drawing_labels)
- Crtež ima mjerilo i jedinice (mec.drawing_scale_units)
- Ograničenja rješenja (mec.limitations_mechanical)
- Slučaj opterećenja (mec.load_case_defined)
- Rubni uvjeti (mec.boundary_conditions)
- Mreža i konvergencija (mec.mesh_convergence)
- Tolerancije i dosjedi (mec.tolerance_fit)
- Radni uvjeti (mec.operating_conditions)
- Simboli u formuli (mec.formula_symbols_defined)
- Način otkazivanja (mec.failure_mode)
- Održavanje i vijek trajanja (mec.maintenance_service_life)

## Namjerno ne pokriva

Ne pokriva sadržaj drugih područja ni točnost izračuna, koda ili tumačenja.

## Poznata ograničenja

- 17 od 20 pravila ima oznaku za provjeru i severity hint; popis s vlasnikom i sljedećim korakom u IZVORI.md.
- Predicate je contains_any_stem nad korijenima riječi; ne razumije značenje, pa lažni alarmi ovise o mjerenju na testnom skupu Faze 2 (MJERENJE-v1.md).
- Primjeri su izmišljeni i kratki; negativan primjer nije dokaz na stvarnim radovima.
