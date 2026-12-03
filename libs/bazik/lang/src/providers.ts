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
// FESM output. A dynamic `import(`./i18n/${lang}.json`)` is left untouched by
// ng-packagr and would resolve relative to the flattened FESM file at runtime
// (`fesm2022/i18n/*.json`) — a path that doesn't exist in the published
// package. The set is tiny, so eager inlining is the robust choice for a
// publishable entry point.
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
  provideTranslocoScope({ scope: "bzkLang", loader }),
];
