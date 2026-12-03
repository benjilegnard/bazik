import { Provider } from "@angular/core";
import { InlineLoader, provideTranslocoScope } from "@jsverse/transloco";
import deDE from "./i18n/de-DE.json";
import enGB from "./i18n/en-GB.json";
import enUS from "./i18n/en-US.json";
import esES from "./i18n/es-ES.json";
import frFR from "./i18n/fr-FR.json";
import itIT from "./i18n/it-IT.json";
import nlNL from "./i18n/nl-NL.json";

// Translations are imported statically so they are bundled into the library's
// FESM output.
export const loader: InlineLoader = {
  "de-DE": async () => deDE,
  "en-GB": async () => enGB,
  "en-US": async () => enUS,
  "es-ES": async () => esES,
  "fr-FR": async () => frFR,
  "it-IT": async () => itIT,
  "nl-NL": async () => nlNL,
};

export const providers: Provider[] = [
  provideTranslocoScope({ scope: "bzkTable", loader }),
];
