# Ductus Skills MCP server

Mali stdio MCP server koji poslužuje Ductus skillove iz `skills/`, tako da putuju s verzijom repoa. Samo čita: ne piše na disk i ne izlazi na mrežu. Ništa ne izvršava i ne dira PR-ove; skillovi samo opisuju postupke.

## Što poslužuje

- Svaki skill kao zaseban MCP resurs `skill://<ime>/SKILL.md` (vidi se u `resources/list`).
- Rezervu za klijente bez podrške za skillove preko resursa: alate `list_skills` i `get_skill`.
- Sadržaj je bajt-za-bajt isti kao `skills/<ime>/SKILL.md`. Novi skill traži ponovno pokretanje servera.

## Postavljanje

1. `python -m pip install -r tools/ductus-skills-mcp/requirements.txt`, i to u onaj `python` koji je prvi u PATH-u. `.mcp.json` pokreće upravo njega. Druga mogućnost je u `.mcp.json` upisati punu putanju do interpretera u kojem je `mcp` instaliran.
2. Pokreni `claude` u korijenu repoa i odobri projektni server `ductus-skills`. To je jednokratno odobrenje vlasnika.
3. `/mcp` mora pokazati `ductus-skills` kao connected.

## Testovi

```
python -m pytest tools/ductus-skills-mcp
```

## Izvor skillova

Server poslužuje kanonski skill `ductus-vlasnik`. Njegov `SKILL.md` je doslovna kopija datoteke `.claude/skills/ductus-vlasnik/SKILL.md` iz Ductus `main`, commit `601657ca`. Taj skill zamjenjuje četiri stara skilla (`ductus-brief`, `ductus-ocisti-ram`, `ductus-vlasnik-naredba` i `orkestrator-restart`). Vrijednosti koje ovise o računalu nisu u repou; skill ih čita iz lokalne datoteke na vlasnikovu računalu. Kad se kanonski skill promijeni, kopiju treba osvježiti istim commitom i u ovom retku upisati novi SHA.

Ime skilla je ime njegove mape. Isti ključ koriste resursi, `list_skills` i `get_skill`, pa `name` u frontmatteru ne može dovesti do razilaženja.

## Ovisnosti

`requirements.txt` prikiva točnu verziju (`mcp==1.30.0`), a test `test_requirements_pin_exact_versions` to provjerava. Hash nije dodan. Uz `--require-hashes` pip traži hash za svaku tranzitivnu ovisnost, a ne samo za `mcp`, pa bi takva datoteka zahtijevala puni zaključani popis svih ovisnosti.
