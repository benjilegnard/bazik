import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from "@angular/cdk/menu";
import { ConnectedPosition } from "@angular/cdk/overlay";
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  output,
} from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { TranslocoService, TranslocoPipe } from "@jsverse/transloco";
import { Icon } from "bazik/icons";

import { providers } from "../../providers";

export interface Language {
  code: string;
  label: string;
}

/**
 * Default language set exposed by the selector. Override via the `languages`
 * input when a consuming app supports a different list.
 */
export const DEFAULT_LANGUAGES: Language[] = [
  { code: "en-GB", label: "English (GB)" },
  { code: "en-US", label: "English (US)" },
  { code: "fr-FR", label: "Français" },
  { code: "de-DE", label: "Deutsch" },
  { code: "es-ES", label: "Español" },
  { code: "it-IT", label: "Italiano" },
  { code: "nl-NL", label: "Dutch" },
];

export const LANG_SELECTOR_POSITIONS: ConnectedPosition[] = [
  // Right side: menu aligned to the trigger's end edge.
  {
    originX: "end",
    originY: "top",
    overlayX: "end",
    overlayY: "bottom",
    offsetY: -8,
  },
  {
    originX: "end",
    originY: "bottom",
    overlayX: "end",
    overlayY: "top",
    offsetY: 8,
  },
  // Left side: fall back to the trigger's start edge when there is no room.
  {
    originX: "start",
    originY: "top",
    overlayX: "start",
    overlayY: "bottom",
    offsetY: -8,
  },
  {
    originX: "start",
    originY: "bottom",
    overlayX: "start",
    overlayY: "top",
    offsetY: 8,
  },
];

/**
 * Language picker driven by Transloco. Renders the active language as a
 * two-letter abbreviation and opens a CDK menu listing every available
 * language.
 *
 * Selecting a language calls `TranslocoService.setActiveLang`, optionally
 * persists the choice to `localStorage` under `storageKey`, and emits the
 * new code through `langChange` so consuming apps can react (e.g. set a
 * cookie or call an API).
 */
@Component({
  selector: "bzk-lang-selector",
  imports: [CdkMenuTrigger, CdkMenu, CdkMenuItem, Icon, TranslocoPipe],
  providers,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container">
      <span class="label" [class.visually-hidden]="hideLabel()">{{
        "bzkLang.chooseLanguage" | transloco
      }}</span>
      <button
        type="button"
        class="trigger"
        [cdkMenuTriggerFor]="langMenu"
        [cdkMenuPosition]="menuPositions"
      >
        <bzk-icon name="keyboard_arrow_down" size="sm" />
        <span>{{ currentLangLabel() }}</span>
      </button>
    </div>

    <ng-template #langMenu>
      <div class="dropdown" cdkMenu>
        @for (lang of languages(); track lang.code) {
          <button
            type="button"
            class="option"
            [class.selected]="lang.code === currentLang()"
            cdkMenuItem
            (cdkMenuItemTriggered)="selectLanguage(lang.code)"
          >
            {{ lang.label }}
          </button>
        }
      </div>
    </ng-template>
  `,
  host: {
    "[class.reversed]": "reversed()",
  },
  styles: [
    `
      .container {
        display: flex;
        align-items: center;
        gap: var(--bzk-size-spacing-100);
        position: relative;
      }

      .label {
        font-family: var(--bzk-font-family-sans);
        font-weight: 600;
        font-size: 14px;
        line-height: 20px;
        color: var(--bzk-color-foreground-brand);
      }

      .visually-hidden {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }

      .trigger {
        display: flex;
        align-items: center;
        gap: var(--bzk-size-spacing-050);
        border: none;
        cursor: pointer;
        font-family: var(--bzk-font-family-sans);
        font-weight: 600;
        font-size: 14px;
        line-height: 20px;
        background: transparent;
        color: var(--bzk-color-foreground-brand);
        padding: var(--bzk-size-spacing-100) var(--bzk-size-spacing-150);
        border-radius: var(--bzk-size-radius-rounded);

        &:hover {
          background: var(--bzk-color-background-brand-hover);
          color: white;
        }
      }

      :host(.reversed) .trigger {
        background: var(--bzk-color-foreground-brand);
        color: white;

        &:hover {
          background: var(--bzk-color-background-brand-hover);
        }
      }

      .dropdown {
        background: #ffffff;
        border: 1px solid #f1f4f6;
        border-radius: 4px;
        box-shadow: 0 10px 40px rgba(36, 41, 42, 0.1);
        padding: 4px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .option {
        display: flex;
        align-items: center;
        height: 30px;
        padding: 0 10px;
        background: transparent;
        border: none;
        cursor: pointer;
        font-family: var(--bzk-font-family-sans);
        font-weight: 500;
        font-size: 12px;
        line-height: normal;
        color: var(--bzk-color-foreground-brand);
        text-align: left;
        border-radius: 4px;
        white-space: nowrap;

        &:hover {
          background: rgba(134, 149, 155, 0.15);
        }
      }

      .option.selected {
        background: rgba(134, 149, 155, 0.15);
        color: #86959b;
      }
    `,
  ],
})
export class LangSelector {
  /** Renders the trigger with the brand foreground as its background. */
  readonly reversed = input<boolean>(false);
  /** Visually hides the "choose language" label while keeping it accessible. */
  readonly hideLabel = input<boolean>(false);
  /** Languages offered in the dropdown. Defaults to {@link DEFAULT_LANGUAGES}. */
  readonly languages = input<Language[]>(DEFAULT_LANGUAGES);
  /**
   * `localStorage` key the selected language is persisted under. Leave unset
   * to skip persistence and rely on `langChange` instead.
   */
  readonly storageKey = input<string>();
  /** Emits the newly selected language code. */
  readonly langChange = output<string>();

  private readonly translocoService = inject(TranslocoService);

  protected readonly menuPositions = LANG_SELECTOR_POSITIONS;
  protected readonly currentLang = toSignal(this.translocoService.langChanges$);

  protected currentLangLabel = () => {
    const lang = this.languages().find((l) => l.code === this.currentLang());
    return lang?.code.substring(0, 2).toUpperCase() ?? "EN";
  };

  protected selectLanguage(langCode: string): void {
    const key = this.storageKey();
    if (key) {
      localStorage.setItem(key, langCode);
    }
    this.translocoService.setActiveLang(langCode);
    this.langChange.emit(langCode);
  }
}
