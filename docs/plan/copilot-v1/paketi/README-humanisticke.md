# Paket humanisticke, Humanističke znanosti, v1.0.0

Pravila: 12 (important 0, recommended 0, hint 12). Extends: general. NN oznaka: 6. SHA-256: 692450436d767a9029c7f7d5a81141654332e67ec2e2ba05991f34f4a13632df.

## Pokriva

- Izvor ili korpus je definiran (hum.corpus_defined)
- Metoda čitanja ili analize (hum.reading_method_named)
- Pojmovi su definirani (hum.concepts_defined_humanities)
- Citat ima izdanje i stranicu (hum.quote_edition_page)
- Navod odvojen od tumačenja (hum.quotation_vs_interpretation)
- Kontekst djela ili razdoblja (hum.work_context)
- Suprotno tumačenje je spomenuto (hum.opposing_interpretation)
- Zaključak vezan uz pitanje (hum.conclusion_tied_humanities)
- Razdoblje je označeno godinama (hum.period_delimited)
- Primarni i sekundarni izvori (hum.primary_secondary_sources)
- Napomena o prijevodu (hum.translation_note)
- Izdanje je identificirano (hum.edition_identified)

## Namjerno ne pokriva

Ne pokriva sadržaj drugih područja ni točnost izračuna, koda ili tumačenja.

## Poznata ograničenja

- 12 od 12 pravila ima oznaku za provjeru i severity hint; popis s vlasnikom i sljedećim korakom u IZVORI.md.
- Predicate je contains_any_stem nad korijenima riječi; ne razumije značenje, pa lažni alarmi ovise o mjerenju na testnom skupu Faze 2 (MJERENJE-v1.md).
- Primjeri su izmišljeni i kratki; negativan primjer nije dokaz na stvarnim radovima.
