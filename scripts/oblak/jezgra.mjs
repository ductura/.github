// Čista logika oblačnih alata orkestratora; bez mreže, da se može testirati.

/** Presuda iz komentara na kanalu: { odobreno, head } ili null. Vrijedi samo komentar vlasničkog računa. */
export function procitajPresudu(k) {
  if (k.author_association !== "OWNER" || !/^PRESUDA-OBLAK\b/.test(k.body ?? "")) return null;
  const presuda = /^\s*\**Presuda:\**\s*\**\s*(ODOBRENO|TRAŽI IZMJENE)\b/m.exec(k.body)?.[1];
  const head = /^\s*\**Head:\**\s*`?([0-9a-f]{40})\b/m.exec(k.body)?.[1];
  return presuda && head ? { odobreno: presuda === "ODOBRENO", head, id: k.id, vrijeme: k.created_at } : null;
}

/** Zadnja presuda za točan head; starija ODOBRENO ne vrijedi ako je nakon nje stiglo TRAŽI IZMJENE. */
export function presudaZaHead(komentari, head) {
  return komentari.map(procitajPresudu).filter((p) => p?.head === head).sort((a, b) => (a.vrijeme < b.vrijeme ? -1 : 1)).at(-1) ?? null;
}

const KRITICNE = [/^\.github\//, /(^|\/)migrations(\/|\.sum$)/, /(^|\/)(auth|signin|sessions?)(\/|\.)/i, /middleware\.ts$/];

/** Kritičan je PR koji to kaže ili dira kritičnu putanju; bez retka Risk također, da se propust ne provuče. */
export function kriticnost(opis, datoteke) {
  const risk = /^\s*\**Risk:\**\s*\**\s*(\w+)/im.exec(opis ?? "")?.[1]?.toLowerCase();
  const putanja = datoteke.find((d) => KRITICNE.some((r) => r.test(d)));
  if (risk === "critical") return { kriticno: true, razlog: "Risk: critical" };
  if (putanja) return { kriticno: true, razlog: `dira ${putanja}` };
  if (!risk) return { kriticno: true, razlog: "nema retka Risk" };
  return { kriticno: false, razlog: `Risk: ${risk}` };
}

/** Zadnje pokretanje svake provjere; GitHub vraća i stara. */
export function zadnjeProvjere(provjere) {
  const m = new Map();
  for (const p of provjere) if (!m.has(p.name) || m.get(p.name).id < p.id) m.set(p.name, p);
  return [...m.values()];
}

/**
 * Otkazano pokretanje ostavlja matricu s neraspisanim imenom, npr. „Provjere (${{ matrix.leg }})”, koju novije
 * pokretanje nikad ne zamijeni jer nosi druga imena. Zanemaruje se samo otkazana, i samo ako su raspisani poslovi
 * iste matrice kasnije prošli.
 */
export function ostatakOtkazanog(p, provjere) {
  const mjesto = p.name.indexOf("${{");
  if (p.conclusion !== "cancelled" || mjesto < 1) return false;
  const raspisane = zadnjeProvjere(provjere).filter((x) => x.name.startsWith(p.name.slice(0, mjesto)) && !x.name.includes("${{"));
  return raspisane.length > 0 && raspisane.every((x) => x.conclusion === "success");
}

/** @returns {"zeleno"|"crveno"|"traje"|"nema"} */
export function stanjeCiOk(provjere) {
  const p = zadnjeProvjere(provjere).find((x) => x.name === "ci-ok");
  if (!p) return zadnjeProvjere(provjere).some((x) => x.status !== "completed") ? "traje" : "nema";
  if (p.status !== "completed") return "traje";
  return p.conclusion === "success" ? "zeleno" : "crveno";
}

/** Broj neriješenih niti; ccr/review_threads daje polje `resolved`. Nit bez toga polja broji se kao otvorena. */
export const otvoreneNiti = (niti) => niti.filter((t) => t.resolved !== true).length;

/** Razlozi zašto se PR ne smije spojiti; prazan popis znači da smije. */
export function zapreke({ pr, provjere, niti, mainCi, presuda, kriticno, ugovor }) {
  const z = [];
  if (pr.state !== "open") z.push("nije otvoren");
  if (pr.draft) z.push("nacrt je");
  if (pr.base.ref !== "main") z.push(`baza je ${pr.base.ref}`);
  if (pr.mergeable !== true) z.push(pr.mergeable === false ? "sukob s mainom" : "GitHub još računa spojivost");
  const ci = stanjeCiOk(provjere);
  if (ci !== "zeleno") z.push(`ci-ok: ${ci}`);
  const pale = zadnjeProvjere(provjere)
    .filter((p) => ["failure", "timed_out", "cancelled", "action_required"].includes(p.conclusion) && !(ci === "zeleno" && ostatakOtkazanog(p, provjere)))
    .map((p) => p.name);
  if (pale.length > 0) z.push(`crvene provjere: ${pale.join(", ")}`);
  if (niti > 0) z.push(`neriješene niti: ${niti}`);
  // Pravila §4: ulaz zaustavlja crveni main; dok provjere traju, orkestrator to vidi kao napomenu.
  if (mainCi === "crveno" || mainCi === "nema") z.push(`ci-ok na mainu: ${mainCi}`);
  if (presuda && !presuda.odobreno) z.push(`zadnja presuda je TRAŽI IZMJENE (c.${presuda.id})`);
  if (kriticno.kriticno && !presuda) z.push(`kritičan (${kriticno.razlog}), a nema presude za ovaj head`);
  if (ugovor?.obavezan && !ugovor.prolazi) z.push(`ugovor s poslužiteljem: ${ugovor.poruka}`);
  return z;
}
