export const LANGS = [
  "de-DE",
  "en-GB",
  "en-US",
  "es-ES",
  "fr-FR",
  "it-IT",
  "nl-NL",
] as const;

export type LangType = (typeof LANGS)[number];
