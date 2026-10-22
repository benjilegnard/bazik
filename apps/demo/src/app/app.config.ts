import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from "@angular/core";
import { provideRouter } from "@angular/router";
import { appRoutes } from "./app.routes";
import { provideTransloco } from "@jsverse/transloco";
import { provideTranslocoMessageformat } from "@jsverse/transloco-messageformat";
import { LANGS } from "bazik/core";

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(appRoutes),
    provideTransloco({
      config: {
        availableLangs: [...LANGS],
        defaultLang: "de-DE",
        reRenderOnLangChange: true,
      },
    }),
    provideTranslocoMessageformat({ locales: [...LANGS] }),
  ],
};
