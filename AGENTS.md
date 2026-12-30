# Razvoj Ducture

Prije početka ili nastavka razvoja pročitaj [jedini kanonski plan](https://github.com/ductura/.github/blob/main/docs/plan/PLAN.md) na aktualnom mainu. Zabilježi puni SHA, stavku plana i ID zadatka te ih prenesi svakoj sesiji i u predaju. Priloge provjeri na istoj reviziji. Ako izvor nije dostupan, prijavi zapreku i ne određuj prioritete iz kopije. Za neslaganja primijeni §12 plana.

# Vizualni rad u ductura/.github

Prije rada na sučelju ili prototipu pročitaj [upute](tools/visual/README.md).
U novom okruženju ili nakon promjene zaključanih verzija pokreni
`npm --prefix tools/visual run setup`. Inače pokreni `npm --prefix tools/visual run check`.
Provjeri i priključak Figma pozivom `whoami` u trenutačnoj sesiji. Za rad s određenom
datotekom provjeri i pristup toj datoteci. Zabilježi što je dostupno, što je provjereno
i što se nije moglo provjeriti. Ne ispisuj podatke računa u CI ili izvještaj.

Za interaktivni pregled pokreni `npm --prefix tools/visual run storybook` prije spajanja
na njegov MCP. Usporedi mobilni i stolni prikaz. Koristi izmišljene podatke.
Prototip za lokalni pregled drži odvojeno od aplikacije i javnih artefakata.
