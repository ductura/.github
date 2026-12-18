// Weak labels for sentence roles (RAZ-1-KORPUS, plan §6.5): signal phrases
// over the folded sentence give a first label, which a person then checks on
// a sample. Rules only propose; a label that a person gave always wins.
import { foldHr } from "./split.mjs";

/** The roles of plan §4.1, in this order everywhere (tool keys 1–9). */
export const LABELS = [
  "teza",
  "definicija",
  "metoda",
  "rezultat",
  "tvrdnja_s_izvorom",
  "tvrdnja_bez_izvora",
  "ogranicenje",
  "zakljucak",
  "ostalo",
];

/** The labels the release threshold is measured on (plan §6.5, "glavne oznake"). */
export const MAIN_LABELS = ["teza", "metoda", "rezultat", "zakljucak"];

// Over the folded text: lower case, no diacritics, "đ" as "dj". First match
// wins, so the order settles overlaps: "Rezultati ankete pokazuju" is a
// result although "anketa" is a method word, and "U radu je provedena
// anketa" a method although "u radu" usually opens a thesis.
const RULES = [
  ["struktura", "ostalo", /\b(prvi|drugi|treci|cetvrti|zavrsni|posljednji|uvodni|sredisnji) (dio|dijel\w*|poglavlj\w*) (rada|clanka)|\b(u|ostatak) (drugom|trecem|sljedecem|nastavku) (poglavlju|dijelu|rada)|\bostatak rada\b|\brad je (organiziran|podijeljen|strukturiran)/],
  ["ogranicenje", "ogranicenje", /\b(ogranicenj|nedostat(ak|ci|ke) (ovog|ovoga|istrazivanja|studije|rada)|(buduc|daljnj|dodatn|detaljnij)\w*( \w+){0,2} istrazivanj|treba(lo bi)? (dodatno |dalje )?istraziti|potrebno je (dodatno |dalje )?istraziti)/],
  ["teza-cilj", "teza", /\b(cilj|svrha|namjera)\w*\s+(ovog\w*|ovdje|je|rada|istrazivanja|clanka|studije)\b|\bistrazivack\w* pitanj|\bhipotez/],
  ["definicija", "definicija", /\b(definira\w* (se )?kao|definiran\w* je|podrazumijeva se|pod pojmom|naziva se|se odnosi na|oznacava (se )?)/],
  ["rezultat-glagol", "rezultat", /\b((rezultat|podac|podatk|nalaz|analiz|istrazivanj|studij|mjerenj)\w*( \w+){0,2} (pokaz|ukaz|upucuj|potvrd)|pokaza\w* (je|su) se|pokazalo se|utvrdjen\w*|nadjen\w* je|ustanovljen\w*|dobiven\w* (su|je)|zabiljezen\w*)/],
  ["rezultat-broj", "rezultat", /(\bp ?[<=>] ?0[.,]\d|\d+[.,]?\d* ?%|\bstatisticki znacajn|\bznacajno (veci|manji|vise|manje|bolj|losij)|\bkorelacij|\bpovezan\w* (je|su|s)\b)/],
  ["zakljucak", "zakljucak", /\b(zakljuc\w*|na temelju (dobivenih |ovih )?rezultata|prema tome|implikacij\w*|preporuc\w*|doprinos\w*|upucuje na potrebu)/],
  ["metoda", "metoda", /\b(anket\w*|upitni\w*|intervju\w*|metod\w*|uzor(ak|ku|ka|kom)|ispitani(k|ci|ka|cima)|sudioni(k|ci|ka|cima)|proveden\w*|koristen\w*|ispitan\w*|primijenjen\w*|mjeren\w*|eksperiment\w*|podaci su prikupljeni|regresij\w*|analiz\w* (je |su )?(provedena|koristena)|n ?= ?\d)/],
  ["teza-rad", "teza", /\b(u|ovim|ovom|ovome|ovaj|ovim) (radu|clanku|radom|rad|clankom|clanak)\b|\b(rad|clanak) (se )?(bavi|analizira|razmatra|istrazuje|propituje|prikazuje|donosi|nastoji|predstavlja)|\bautor\w* (u radu )?(promislja|analizira|istrazuje|razmatra|propituje|nastoji|prikazuje|predlaze|polazi)/],
  ["teza-pasiv", "teza", /\b(daje|donosi|nastoji|pokusava|prikazuje|prikazuju|razmatra|razmatraju|analizira|analiziraju|obradjuje|obradjuju|opisuje|opisuju|propituje|propituju|istrazuje|istrazuju) se\b/],
];

// Over the original text: a reference in the sentence ("(Horvat, 2019)",
// "et al.", "[12]", "prema Kovačiću").
const CITATION = /(\([^()]*\b(1[89]|20)\d{2}[a-z]?\)|\bet al\.|\[\d+(?:[,–-]\s?\d+)*\]|\bprema [A-ZČĆŽŠĐ][a-zčćžšđ]+)/u;

/**
 * The weak label of one sentence and the rule that gave it. A sentence of
 * fewer than four words is "ostalo"; a claim no rule names is
 * "tvrdnja_bez_izvora" by default, the weakest guess.
 */
export function weakLabel(text) {
  const words = text.trim().split(/\s+/).length;
  if (words < 4) return { label: "ostalo", rule: "kratko" };
  const folded = foldHr(text);
  for (const [rule, label, pattern] of RULES) if (pattern.test(folded)) return { label, rule };
  if (CITATION.test(text)) return { label: "tvrdnja_s_izvorom", rule: "navod" };
  return { label: "tvrdnja_bez_izvora", rule: "zadano" };
}
