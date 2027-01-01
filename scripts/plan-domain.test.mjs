// DAN-954: the product domain is ductura.org (owner decision 17. 11. 2026., Ductus#2012 c.6934113245).
// No tracked file may name another ductura.<tld>, and the canonical plan
// may not mention the rejected TLDs. Text is normalized first, so escapes,
// lookalike dots and zero-width characters do not hide a finding.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { normalize } from "./plan-text.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PLAN_DOCS = ["docs/plan/PLAN.md", "docs/plan/PLAN-MIGRACIJE.md"];
const REJECTED = ["c" + "fd", "to" + "p"]; // spelled apart so this file never names them


/**
 * Every ductura domain except ductura.org itself: the whole label chain after
 * "ductura" must be ".org", so Unicode TLDs, punycode and longer
 * label chains that continue after .org are all findings.
 */
export const foreignDomains = (text) =>
  [...normalize(text).matchAll(/(?<![\p{L}\p{N}_-])ductura((?:\.[\p{L}\p{N}\p{M}-]+)+)/giu)]
    .filter((m) => m[1].toLowerCase() !== ".org")
    .map((m) => m[0]);

/** Rejected TLDs in a plan document: a whole word cfd, or `.top` as a code span. */
export const rejectedTldMentions = (text) => {
  const t = normalize(text);
  const word = new RegExp(`\\b${REJECTED[0]}\\b`, "gi");
  // A code span of any backtick run, with spaces, tabs or NBSP inside (CommonMark).
  const span = new RegExp(`(\`+)\\s*\\.(?:${REJECTED.join("|")})\\s*\\1`, "gi");
  return [...t.matchAll(word), ...t.matchAll(span)].map((m) => m[0]);
};

/**
 * Findings in raw file bytes, with no file skipped: the bytes are read as
 * UTF-8 with NUL removed (ASCII text in a 16-bit encoding) and with NUL as a
 * space (text next to binary data), and as UTF-16LE and UTF-16BE (non-ASCII TLDs in those encodings).
 */
export const foreignDomainsInBytes = (bytes) => {
  const be = Buffer.from(bytes.subarray(0, bytes.length - (bytes.length % 2))).swap16();
  const utf8 = bytes.toString("utf8");
  const views = [utf8.replace(/\0/g, ""), utf8.replace(/\0/g, " "), bytes.toString("utf16le"), be.toString("utf16le")];
  return [...new Set(views.flatMap(foreignDomains))];
};

/**
 * Names in the approved prototypes that only look like domains: browser
 * storage keys and one format version. Each entry is one exact name in one
 * exact file. The prototypes are not edited to fit this test, so the
 * names are listed here instead of being renamed there. The part after
 * "ductura." stands alone, so this file never names a finding itself.
 */
const STORAGE_NAMES = new Set([
  // WEB stores the chosen theme under this key; the screenshot script sets it.
  ["scripts/snimke.mjs", "theme"],
  ["prototipovi/editor-nastavnik-predano/dist/predaja/reader.js", "final-reader.v1.lana"],
  ["prototipovi/editor-nastavnik-predano/dist/predaja/reader.js", "final-look"],
  ["prototipovi/editor-nastavnik-predano/dist/studio/assessment.js", "d30.assessment.sets"],
  ["prototipovi/editor-nastavnik-predano/dist/studio/core.js", "studio30.v1.p"],
  ["prototipovi/editor-nastavnik-predano/dist/studio/core.js", "studio30.v1"],
  ["prototipovi/editor-nastavnik-predano/dist/studio/portable.js", "continue.1"],
  ["prototipovi/editor-student-predano/napravi.cjs", "final-reader.v1.lana"],
  ["prototipovi/editor-student-predano/napravi.cjs", "student-submitted.v1.lana"],
  ["prototipovi/editor-student-predano/predaja/student.js", "student-submitted.v1.lana"],
  ["prototipovi/editor-student-predano/predaja/student.js", "final-look"],
  ["prototipovi/editor-student-predano/snimi.cjs", "final-look"],
  ["prototipovi/studio-nastavnik/napravi.cjs", "final-reader.v1.lana"],
  ["prototipovi/studio-nastavnik/napravi.cjs", "studio-teacher.v1.lana"],
  ["prototipovi/studio-nastavnik/snimi.cjs", "final-look"],
].map(([file, rest]) => `${file}: ductura.${rest}`));

/** Findings in one tracked file as "file: name", without the exact names listed above. */
const fileFindings = (file, bytes) =>
  foreignDomainsInBytes(bytes).map((d) => `${file}: ${d}`).filter((f) => !STORAGE_NAMES.has(f));

const tracked = () =>
  execFileSync("git", ["ls-files", "-z"], { cwd: ROOT, encoding: "utf8" }).split("\0").filter(Boolean);

// <c> and <t> stand for the two rejected TLDs (<C>, <T> upper case), so this file never spells them out.
const spell = (s) =>
  s.replace(/<([ctCT])>/g, (_, k) => {
    const tld = REJECTED[k.toLowerCase() === "c" ? 0 : 1];
    return k === k.toUpperCase() ? tld.toUpperCase() : tld;
  });

test("checker reports every disguised foreign domain", () => {
  const bad = [
    "ductura.<c>",
    "c.ductura.<c>",
    "Ductura.<C>",
    "ductura\\.<c>",
    "ductura[.]<c>",
    "ductura .<c>",
    "ductura\u200B.<c>",
    "ductura\uFF0E<c>",
    "ductura.<t>",
    "ductura.\u0440\u0444",
    "ductura.\u4F8B\u3048",
    "ductura\u002Exn--p1ai",
    "ductura\u3002<c>",
    "ductura\uFF61<c>",
    "ductura.org.<c>",
    "c.ductura.ORG\u002Eexample",
  ].map(spell);
  for (const s of bad) assert.equal(foreignDomains(`Primjer na \`${s}\`.`).length, 1, s);
});

test("byte checker skips no file: NUL, UTF-16LE/BE and non-ASCII TLDs", () => {
  const ascii = spell("https://ductura.<c>/x");
  const cyr = "ductura.\u0440\u0444";
  const be = (t) => Buffer.from(t, "utf16le").swap16();
  const cases = [
    Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0, 0, 0]), Buffer.from(ascii), Buffer.from([0, 0xff])]),
    Buffer.from(`\uFEFF${ascii}`, "utf16le"),
    Buffer.from(ascii, "utf16le"),
    be(`\uFEFF${ascii}`),
    be(ascii),
    Buffer.from(cyr, "utf16le"),
    be(cyr),
    Buffer.from(`x\0${cyr}`, "utf8"),
  ];
  for (const [i, bytes] of cases.entries()) assert.ok(foreignDomainsInBytes(bytes).length > 0, `case ${i}`);
  for (const ok of ["ductura.org", "c.ductura.org\0", "@ductura/contracts"]) {
    for (const bytes of [Buffer.from(ok), Buffer.from(ok, "utf16le"), be(ok)]) assert.deepEqual(foreignDomainsInBytes(bytes), [], ok);
  }
});

test("checker reports rejected TLDs in plan text", () => {
  for (const s of ["`.<t>`", "`.<T>`", "<c>", "<C> ili", "`.<c>`", "` .<t> `", "`` .<t> ``", "``.<t>``", "`\t.<t>\t`", "`\u00A0.<t>\u00A0`", "`.<T> `", "``` .<c> ```"].map(spell)) assert.ok(rejectedTldMentions(s).length > 0, s);
});

test("checker accepts ductura.org, package names, repo paths and prose", () => {
  const good = [
    "ductura.org",
    "c.ductura.org",
    "Domena je ductura.org.",
    "https://ductura.org/api/auth/callback",
    "@ductura/contracts",
    "ductura/.github",
    "Ductura/server",
    "Repozitorij organizacije Ductura. Zajedni\u010Dki plan",
    "https://github.com/ductura/Institution_server",
    "topologija, window.top, .top { }",
  ];
  for (const s of good) {
    assert.deepEqual(foreignDomains(s), [], s);
    assert.deepEqual(rejectedTldMentions(s), [], s);
  }
});

test("a storage name is accepted only as listed: exact name, exact file, still present", () => {
  for (const entry of STORAGE_NAMES) {
    const [file, name] = entry.split(": ");
    const bytes = readFileSync(join(ROOT, file));
    assert.ok(foreignDomainsInBytes(bytes).includes(name), `stale entry: ${entry}`);
    assert.deepEqual(fileFindings(file, bytes), [], entry);
    // A real foreign domain in the same file is still a finding, also when it extends the listed name.
    for (const bad of [spell("ductura.<c>"), spell("c.ductura.<t>"), `ductura.${"com"}`, spell(`${name}.<c>`), `${name}.com`]) {
      const added = Buffer.concat([bytes, Buffer.from(`\n// https://${bad}/x\n`)]);
      assert.equal(fileFindings(file, added).length, 1, `${file}: ${bad}`);
    }
    // The same name in any other file is a finding.
    assert.equal(fileFindings("docs/plan/PLAN-MIGRACIJE.md", Buffer.from(name)).length, 1, name);
  }
});

test("no tracked file names a ductura domain other than ductura.org", () => {
  const findings = [];
  for (const file of tracked()) {
    findings.push(...fileFindings(file, readFileSync(join(ROOT, file))));
  }
  assert.deepEqual(findings, []);
});

test("plan documents use only ductura.org and no rejected TLD", () => {
  for (const file of PLAN_DOCS) {
    const text = readFileSync(join(ROOT, file), "utf8");
    assert.deepEqual(rejectedTldMentions(text), [], file);
    assert.ok(/`(?:[a-z0-9-]+\.)*ductura\.org`/.test(text), `${file} names ductura.org`);
  }
  // The rationale moved out of PLAN.md keeps the same TLD check.
  const moved = "docs/plan/RAZRADA-5.0.md";
  assert.deepEqual(rejectedTldMentions(readFileSync(join(ROOT, moved), "utf8")), [], moved);
});
