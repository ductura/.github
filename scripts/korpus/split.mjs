// Sentence splitting and folding for the corpus. These are the same rules as
// ductura/Institution_server server/text-analysis (RAZ-2-RECENICE-SRV), in
// plain JS so this repo needs no build. The corpus and the model must split
// alike; split.test.mjs pins the cases both sides share. A change here goes
// with the same change in the server, or the model learns other sentences
// than it later sees.

const ELLIPSIS = 0x2026;
const TERMINAL = new Set([".", "!", "?"]);
const CLOSING = /^[\p{Pf}\p{Pe}"')\]]$/u;
const SPACE = /^\s$/u;
const OPENING = /^[\p{Lu}\p{N}\p{Pi}\p{Ps}"'(\[\p{Pd}]$/u;
const LETTERS = /[\p{L}]+$/u;
const MARK = /\p{M}/gu;
const WORD = /[\p{L}\p{N}]+/gu;

export const ABBREVIATIONS = new Set(
  (
    "npr tj itd sl usp cit tzv odn pogl str br god st sv izd ur prev vol no tab graf red mn " +
    "dr prof doc mr sc dipl ing mag univ bacc oec iur med phil al cca min max engl njem lat fr tal pr kr ca"
  ).split(" "),
);

/** Lower case, no diacritics, "đ" as "dj". */
export function foldHr(text) {
  let out = "";
  for (const char of text.normalize("NFD").replace(MARK, "")) {
    const code = char.codePointAt(0);
    out += code === 0x111 || code === 0x110 ? "dj" : char.toLowerCase();
  }
  return out;
}

export function wordsOf(text) {
  return foldHr(text).match(WORD) ?? [];
}

function endsAbbreviation(points, dot) {
  let head = "";
  for (let i = dot - 1; i >= 0 && i > dot - 12; i--) head = points[i] + head;
  const word = LETTERS.exec(head)?.[0];
  if (word === undefined) return false;
  return [...word].length === 1 || ABBREVIATIONS.has(foldHr(word));
}

const isTerminal = (char) => char !== undefined && (TERMINAL.has(char) || char.codePointAt(0) === ELLIPSIS);

/** Sentences of one block with code-point ranges, as the server splits them. */
export function splitSentences(block) {
  const points = [...block];
  const out = [];
  let start = 0;
  const push = (end) => {
    let a = start;
    let b = end;
    while (a < b && SPACE.test(points[a])) a++;
    while (b > a && SPACE.test(points[b - 1])) b--;
    if (b > a) out.push({ start: a, end: b, text: points.slice(a, b).join("") });
    start = end;
  };
  for (let i = 0; i < points.length; i++) {
    if (!isTerminal(points[i])) continue;
    let end = i + 1;
    while (end < points.length && (isTerminal(points[end]) || CLOSING.test(points[end]))) end++;
    let next = end;
    while (next < points.length && SPACE.test(points[next])) next++;
    if (next === points.length) break;
    const spaced = next > end;
    const single = points[i] === "." && end === i + 1;
    if (!spaced || !OPENING.test(points[next]) || (single && endsAbbreviation(points, i))) {
      i = end - 1;
      continue;
    }
    push(end);
    i = end - 1;
  }
  push(points.length);
  return out;
}
