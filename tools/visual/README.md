# Vizualni alati za Ducturu

U Dev Containers odaberi Ductura visual tools za automatsku instalaciju i provjeru pri izradi okruženja.

U korijenu ovog repozitorija uz Node 24 i npm pokreni ove naredbe.

```sh
npm --prefix tools/visual run setup
npm --prefix tools/visual run storybook
```

Prva naredba obnavlja pakete iz zaključanih verzija, instalira Chromium ako nedostaje
i pokreće provjere. Možeš je zadati kao početnu naredbu razvojnog okruženja.
Za postojeći Chromium postavi DUCTURA_CHROMIUM na apsolutnu putanju do izvršne datoteke.
Druga naredba drži lokalni Storybook na http://127.0.0.1:6006 i MCP na putanji /mcp.
Zaustavi ga s Ctrl+C. Provjera koristi zaseban privremeni poslužitelj na portu 6007.

Klijenti koji podržavaju .mcp.json ili .codex/config.toml učitavaju postavke iz
pouzdanog projekta. Otvori korijen ovog repozitorija. Drugi repozitoriji, računala
i razgovori mogu zahtijevati vlastitu konfiguraciju. Figma se povezuje kroz račun,
izvan CI-ja. U sesiji provjeri whoami i ovlasti za odabranu datoteku.

Za dodatnu provjeru sedam stanja spremanja postavi DUCTURA_UI na apsolutnu putanju
do packages/ui/src lokalnog frontenda prije pokretanja provjere i Storybooka.
Provjera kopira izvore u zanemareni direktorij .ui. Koristi samo pouzdane izvore.
Motion pripada ovom razvojnom paketu. Canvas i SVG pruža preglednik.

GitHub Actions automatski instalira alate pri svakom PR-u ovog repozitorija. Test provjerava
MCP, prikaz komponente, pomicanje SVG oznake i piksel na Canvasu. Za postojeći
samostalni primjer reprodukcije provjerava širinu, dostupnost gumba i snima 390 i
1440 px. U PR-u uspoređuje PNG snimke s osnovnim commitom u istom pregledniku.
Prag je 0,05 % različitih piksela po snimci zbog iscrtavanja tankih linija. Razlike pregledaj u artefaktu visual-check koji se čuva sedam dana.
Ručno pokretanje radi bez usporedbe s osnovom. Provjera ne pokreće aplikaciju.
