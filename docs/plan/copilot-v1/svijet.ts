// Ductura Copilot, svjetski ugovor, zatvaranje A 2026-12-29.
// Uskladjeno s arhitekturom svijeta (PR #332) i shemom discipline-pack:
// jezgra ne zna zemlju, jezik ni nacionalnu klasifikaciju. Sve to je
// podatak u paketu zemlje. Hrvatska je prvi paket zemlje (HR, hr,
// NN 3/2024), ISCED-F 2013 je zajednicki nazivnik medu zemljama.
// types.ts uvozi ove tipove; titleHr/messageHr/whyHr ostaju hrvatski
// prijevod prvog paketa, ne jedini moguci jezik poruke.

/** ISO 3166-1 alpha-2, paket zemlje. */
export type CountryId = string & { readonly __countryId: unique symbol };

/** Jezik poruka i stemova paketa. en je ugovor, stemovi u valu Faze 3. */
export type LanguageId = "hr" | "en";

/**
 * ISCED-F 2013 oznaka: siroko polje 2 znamenke (02, 03, 07),
 * uze 3 (021), detaljno 4 (0311, 0421, 0613). Preslikavanje podrucja
 * i paketa je u taxonomy/isced-f.json. Drustvene znanosti i
 * interdisciplinarno nemaju jednu oznaku, oznaka ide na paket polja.
 */
export type IscedFCode = string & { readonly __iscedFCode: unique symbol };

/** Nacionalna oznaka polja, u Hrvatskoj NN 3/2024 (5.01, 5.07, 2.11). */
export type NationalFieldCode = string & {
  readonly __nationalFieldCode: unique symbol;
};

/** Kanonska glavna vrsta rada, taxonomy/vrste-radova.json. */
export type WorkTypeMainId =
  | "kratki_kolegijski"
  | "pravni_akt"
  | "seminarski"
  | "zavrsni_studija"
  | "znanstveni_clanak"
  | "prakticni"
  | "prikazni"
  | "ostalo";

/** Kanonska vrijednost u paketima: glavna vrsta ili glavna/podvrsta. */
export type WorkTypeId = WorkTypeMainId | `${WorkTypeMainId}/${string}`;

/** Polja svjetskog ugovora na paketu, sva neobvezna u shemi v1. */
export interface WorldPackFields {
  countryId?: CountryId;
  languageId?: LanguageId;
  iscedFCode?: IscedFCode;
  iscedFNote?: string;
  nnFieldCode?: NationalFieldCode;
}
