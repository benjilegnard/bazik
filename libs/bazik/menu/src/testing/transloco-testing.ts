import {
  TranslocoTestingModule,
  type TranslocoTestingOptions,
} from "@jsverse/transloco";
import enGB from "../i18n/en-GB.json";

/**
 * Test harness for components in the `bazik/menu` entry point that use the
 * `bzkMenu` Transloco scope. Preloads the real `en-GB` translations under the
 * scoped key (`bzkMenu/en-GB`) so scoped pipes resolve synchronously on the
 * first `detectChanges()`.
 *
 * ```ts
 * TestBed.configureTestingModule({
 *   imports: [TestHost, getTranslocoTestingModule()],
 * });
 * ```
 */
export function getTranslocoTestingModule(
  options: TranslocoTestingOptions = {},
) {
  return TranslocoTestingModule.forRoot({
    langs: { "bzkMenu/en-GB": enGB },
    translocoConfig: {
      availableLangs: ["en-GB"],
      defaultLang: "en-GB",
    },
    preloadLangs: true,
    ...options,
  });
}
