// Ductura Copilot — ugovor tipova v1 (Faza 1, #3688).
// 100 % deterministički sustav: bez AI modela, bez LLM-ova, bez eval().
// Svi tipovi su čisti podaci (JSON-serijalizabilni) kako bi isti ugovor
// radio lokalno u Web Workeru (Faze 1–4) i preko Institution_servera (Faza 5).

/**
 * Razina 1 taksonomije prema Pravilniku o znanstvenim i interdisciplinarnim
 * područjima, poljima i granama (NN 3/2024).
 */
import type { CountryId, IscedFCode, LanguageId } from "./svijet";
export type { CountryId, IscedFCode, LanguageId, NationalFieldCode, WorldPackFields } from "./svijet";

export type ScientificAreaId =
  | "general"            // zajednička akademska pravila (vrijede za sve radove)
  | "prirodne"           // 1.xx Prirodne znanosti
  | "tehnicke"           // 2.xx Tehničke znanosti
  | "biomedicina"        // 3.xx Biomedicina i zdravstvo
  | "biotehnicke"        // 4.xx Biotehničke znanosti
  | "drustvene"          // 5.xx Društvene znanosti
  | "humanisticke"       // 6.xx Humanističke znanosti
  | "umjetnicko"         // Umjetničko područje (kazališna, filmska, glazbena, likovna, primijenjena, plesna, arhitektura, dizajn, književnost…)
  | "interdisciplinarno"; // Kombinacija dvaju ili više područja

/**
 * Razina 2 taksonomije — konkretna znanstvena/umjetnička polja (discipline).
 * Prvih 6 polja čini MVP paket; ostala nasljeđuju pravila svog krovnog
 * područja (`ScientificAreaId`) dok se za njih ne izrade dubinski paketi.
 */
export type PilotDisciplineId =
  | "economics"   // 5.01 Ekonomija (drustvene)
  | "law"         // 5.02 Pravo (drustvene)
  | "psychology"  // 5.07 Psihologija (drustvene) — NN 3/2024
  | "mechanical"  // 2.11 Strojarstvo (tehnicke)
  | "history"     // 6.04 Povijest (humanisticke)
  | "computing";  // 2.09 Računarstvo (tehnicke)

export type DisciplineId = "general" | PilotDisciplineId | (string & {});

export type MethodologyId =
  | "unknown"
  | "literature_review"     // sustavni ili narativni pregled (npr. PRISMA obrazac)
  | "survey_quantitative"   // anketa, uzorak, instrument, statistički testovi
  | "qualitative_interview" // intervjui, fokusne grupe, kodiranje
  | "case_study"            // studija slučaja
  | "legal_analysis"        // norma, sudska praksa, tumačenje
  | "engineering_design"    // tehnički zahtjevi, proračun, validacija
  | "software_artifact"     // arhitektura, algoritmi, testiranje/mjerenje
  | "artistic_research";    // umjetnički rad s obrazloženjem i kontekstom

export type WritingPhase = "okvir" | "pisanje" | "dorada" | "pred_predaju";

/** Vrsta rada, razina 1. Vrsta se ne pogada za obvezna pravila. */
export type WorkTypeMainId =
  | "kratki_kolegijski" | "pravni_akt" | "seminarski" | "zavrsni_studija"
  | "znanstveni_clanak" | "prakticni" | "prikazni" | "ostalo";
/** Vrsta rada, razina 2. Specijalisticki ima dvije podvrste. */
export type WorkTypeSubtypeId =
  | "esej" | "referat" | "podnesak_osvrt" | "recenzija" | "prijevod_komentar"
  | "podnesak" | "tuzba" | "zalba" | "pravno_misljenje"
  | "seminarski" | "kriticki_prikaz"
  | "zavrsni" | "diplomski" | "specijalisticki_strucni" | "specijalisticki_poslijediplomski" | "magistarski" | "doktorski"
  | "izvorni" | "pregledni" | "strucni" | "prikaz_slucaja_medicinski" | "studija_slucaja"
  | "izvjestaj_prakse" | "dnevnik_prakse" | "projektni_zadatak" | "laboratorijski_izvjestaj" | "tehnicki_projekt" | "poslovni_plan"
  | "prezentacija" | "poster" | "umjetnicki_portfolio" | "ostalo" | "nepoznato";
export type WorkType = { readonly main: WorkTypeMainId; readonly subtype?: WorkTypeSubtypeId };
/** Referenca vrste u paketima: glavna vrsta ili "glavna/podvrsta". */
export type WorkTypeRef = WorkTypeMainId | `${WorkTypeMainId}/${WorkTypeSubtypeId}`;
/** Stari naziv, zadrzan radi citljivosti starijih planova. */
export type WorkKind = WorkTypeMainId;

export type RuleKind =
  | "section_required"
  | "cross_section_link"
  | "artifact_has_explanation"
  | "numeric_has_unit"
  | "claim_needs_evidence"
  | "method_checklist"
  | "consistency"
  | "style_hint";

export type RuleSeverity = "important" | "recommended" | "hint";
export type RuleScope = "work" | "chapter" | "paragraph";
export type RuleAction = "jump" | "open_checklist" | "show_structure_guide" | "verify_source";

/** Deklarativni AST uvjeta (bez eval/RegExp iz nepouzdanog izvora). */
export type RulePredicate =
  | { readonly op: "all"; readonly rules: readonly RulePredicate[] }
  | { readonly op: "any"; readonly rules: readonly RulePredicate[] }
  | { readonly op: "not"; readonly rule: RulePredicate }
  | { readonly op: "has_section"; readonly matchStems: readonly string[] }
  | { readonly op: "section_missing"; readonly matchStems: readonly string[] }
  | { readonly op: "contains_any_stem"; readonly scope: "work" | "chapter"; readonly stems: readonly string[] }
  | { readonly op: "contains_unit"; readonly scope: "chapter" | "paragraph"; readonly units: readonly string[] }
  | { readonly op: "has_unreferenced_artifact"; readonly artifact: "table" | "figure" }
  | { readonly op: "numeric_without_unit"; readonly minOccurrences: number }
  | { readonly op: "min_words"; readonly scope: "work" | "chapter"; readonly value: number }
  | { readonly op: "max_words"; readonly scope: "work" | "chapter"; readonly value: number }
  | { readonly op: "citation_count_lt"; readonly scope: "work" | "chapter"; readonly value: number };

export type KeywordEntry = {
  readonly stem: string; // normalizirano bez dijakritika (`assist/blocks.ts -> norm`)
  readonly weight: number; // 1..5
  readonly kind: "topic" | "method" | "artifact";
};

export type ExpectedSection = {
  readonly id: string;
  readonly labelHr: string;
  readonly matchStems: readonly string[];
  readonly requiredFor: readonly WorkTypeRef[];
};

export type RuleTestFixture = {
  readonly name: string;
  readonly expectTriggered: boolean;
  readonly sampleTitle?: string;
  readonly sampleChapterTitle?: string;
  readonly sampleText: string;
};

export type CopilotRule = {
  readonly id: string;
  readonly version: string;
  readonly area: ScientificAreaId;
  readonly discipline: DisciplineId;
  readonly methodologies?: readonly MethodologyId[];
  /** Vrste rada za koje pravilo vrijedi. Prazno znaci sve vrste. */
  readonly workTypes?: readonly WorkTypeRef[];
  readonly kind: RuleKind;
  readonly scope: RuleScope;
  readonly phases: readonly WritingPhase[];
  readonly severity: RuleSeverity;
  readonly titleHr: string;
  readonly messageHr: string;
  /** Obvezno determinističko objašnjenje: „Zašto ovo vidim?”. */
  readonly whyHr: string;
  readonly checklist?: readonly string[];
  readonly action: RuleAction;
  readonly predicate: RulePredicate;
  readonly examples?: readonly RuleTestFixture[];
};

export type DisciplinePack = {
  readonly schemaVersion: "1.0";
  /** Ogledni paket Faze 1, nije produkcijska baza pravila. */
  readonly sample?: boolean;
  readonly id: DisciplineId;
  readonly area: ScientificAreaId;
  /** Službena oznaka polja prema Pravilniku NN 3/2024 (npr. "5.01"). */
  readonly nnFieldCode?: string;
  readonly countryId?: CountryId;
  readonly languageId?: LanguageId;
  readonly iscedFCode?: IscedFCode;
  readonly iscedFNote?: string;
  readonly version: string; // semver
  readonly labelHr: string;
  /** Ako je navedeno, nasljeđuje pravila roditeljskog paketa (npr. krovnog područja). */
  readonly extends?: ScientificAreaId | DisciplineId;
  readonly keywords: readonly KeywordEntry[];
  readonly expectedSections: readonly ExpectedSection[];
  readonly rules: readonly CopilotRule[];
};

/** Sidro uskladeno sa sentence-roles-v1: block je redni broj tekstnog bloka od 0,
 * start i end broje kodne tocke bloka, end nije ukljucen i veci je od start.
 * Prazno sidro za pravila razine cijelog rada je izostanak polja anchor. */
export type TextAnchor = {
  readonly block: number;
  readonly start: number;
  readonly end: number;
};

export type ManualOverride = {
  readonly lockedByStudent: boolean;
  readonly workId?: string;
  readonly area?: ScientificAreaId;
  readonly disciplines?: readonly DisciplineId[];
  readonly methodology?: MethodologyId;
  readonly workType?: WorkType;
  readonly mutedRuleIds?: readonly string[];
};

export type CopilotSuggestion = {
  readonly id: string;
  readonly ruleId: string;
  readonly ruleVersion: string;
  readonly packId: DisciplineId;
  readonly packVersion: string;
  readonly area: ScientificAreaId;
  readonly kind: RuleKind;
  readonly severity: RuleSeverity;
  readonly scope: RuleScope;
  readonly chapterId?: string;
  readonly anchor?: TextAnchor;
  readonly titleHr: string;
  readonly messageHr: string;
  readonly whyHr: string;
  readonly checklist?: readonly string[];
  readonly action: RuleAction;
};

export type DetectionStatus = "confident" | "interdisciplinary" | "uncertain" | "manual";

export type CopilotOutput = {
  readonly workType?: WorkType;
  readonly packVersions: Readonly<Record<string, string>>;
  readonly rulesetHash: string; // SHA-256 skupa aktivnih paketa
  readonly activeArea: ScientificAreaId;
  readonly activeDisciplines: readonly DisciplineId[];
  readonly detectionStatus: DetectionStatus;
  readonly detectionScores: readonly { readonly id: DisciplineId; readonly area: ScientificAreaId; readonly score: number }[];
  readonly methodology: MethodologyId;
  readonly phase: WritingPhase;
  readonly suggestions: readonly CopilotSuggestion[];
  readonly hiddenCount: number;
};
