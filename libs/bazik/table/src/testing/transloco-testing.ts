import type { EnvironmentProviders, Provider } from "@angular/core";
import {
  TranslocoTestingModule,
  type TranslocoTestingOptions,
} from "@jsverse/transloco";
import { provideTranslocoMessageformat } from "@jsverse/transloco-messageformat";
import enUS from "../i18n/en-US.json";

/**
 * Test harness for components in the `bazik/table` entry point that use the
 * `bzkTable` Transloco scope. Preloads the real `en-US` translations under the
 * scoped key (`bzkTable/en-US`) so scoped pipes resolve synchronously on the
 * first `detectChanges()`.
 *
 * Pair it with {@link translocoTestingProviders} so ICU keys (plurals) are
 * rendered by the messageformat transpiler:
 *
 * ```ts
 * TestBed.configureTestingModule({
 *   imports: [TestHost, getTranslocoTestingModule()],
 *   providers: [...translocoTestingProviders],
 * });
 * ```
 */
export function getTranslocoTestingModule(
  options: TranslocoTestingOptions = {},
) {
  return TranslocoTestingModule.forRoot({
    langs: { "bzkTable/en-US": enUS },
    translocoConfig: {
      availableLangs: ["en-US"],
      defaultLang: "en-US",
    },
    preloadLangs: true,
    ...options,
  });
}

/**
 * Overrides the testing module's default transpiler with the messageformat
 * transpiler so ICU plural keys resolve in unit tests. Supply via the TestBed
 * `providers` array (TestBed providers take precedence over module providers).
 */
export const translocoTestingProviders: (Provider | EnvironmentProviders)[] = [
  provideTranslocoMessageformat({ locales: ["en-US"] }),
];
