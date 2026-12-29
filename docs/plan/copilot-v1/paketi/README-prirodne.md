# Paket prirodne, Prirodne znanosti, v1.0.0

Pravila: 12 (important 0, recommended 0, hint 12). Extends: general. NN oznaka: 1. SHA-256: 7cb97461065cc124c4f7d0910f294d749439a4c0d34cae11203e2ef846a6fd32.

## Pokriva

- Hipoteza ili istraživačko pitanje (pri.hypothesis_or_question)
- Metoda se može ponoviti (pri.method_reproducible)
- Jedinica uz svaku veličinu (pri.units_with_quantities)
- Nesigurnost ili raspon mjerenja (pri.measurement_uncertainty)
- Uzorak ili materijal je opisan (pri.sample_material_described)
- Rezultat odvojen od tumačenja (pri.result_interpretation_separated)
- Usporedba s literaturom u raspravi (pri.discussion_literature_comparison)
- Ograničenja navedena (pri.natural_limitations)
- Varijable su definirane (pri.variables_defined)
- Osi grafa imaju oznake i jedinice (pri.graph_axes_units)
- Ponavljanja mjerenja su navedena (pri.replicates_named)
- Usporedba s kontrolom (pri.control_comparison)

## Namjerno ne pokriva

Ne pokriva sadržaj drugih područja ni točnost izračuna, koda ili tumačenja.

## Poznata ograničenja

- 12 od 12 pravila ima oznaku za provjeru i severity hint; popis s vlasnikom i sljedećim korakom u IZVORI.md.
- Predicate je contains_any_stem nad korijenima riječi; ne razumije značenje, pa lažni alarmi ovise o mjerenju na testnom skupu Faze 2 (MJERENJE-v1.md).
- Primjeri su izmišljeni i kratki; negativan primjer nije dokaz na stvarnim radovima.
