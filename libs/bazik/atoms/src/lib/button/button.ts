import { ChangeDetectionStrategy, Component, input } from "@angular/core";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "md" | "lg";

/**
 * Pill shaped action button. Apply it to a native button:
 * `<button bzk-button variant="secondary">Cancel</button>`.
 *
 * The content is projected as is, so a label and an `<bzk-icon>` can be
 * dropped straight in.
 */
@Component({
  selector: "bzk-button, button[bzk-button]",
  imports: [],
  template: `<ng-content></ng-content>`,
  styles: `
    :host {
      --bzk-local-button-height: 32px;
      --bzk-local-button-color-text: var(--bzk-color-foreground-inverse);
      --bzk-local-button-color-bg: var(--bzk-color-background-brand-default);
      --bzk-local-button-color-bg-hover: var(
        --bzk-color-background-brand-hover
      );
      --bzk-local-button-color-bg-active: var(
        --bzk-color-background-brand-active
      );
      --bzk-local-button-color-border: transparent;

      all: unset;
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--bzk-size-spacing-100);
      min-height: var(--bzk-local-button-height);
      padding: 0
        calc(var(--bzk-size-spacing-200) - var(--bzk-size-border-medium));
      border: var(--bzk-size-border-medium) solid
        var(--bzk-local-button-color-border);
      border-radius: var(--bzk-size-radius-rounded);
      background: var(--bzk-local-button-color-bg);
      color: var(--bzk-local-button-color-text);
      font: var(--bzk-font-body-2);
      font-weight: var(--bzk-font-weight-600);
      white-space: nowrap;
      cursor: pointer;
      -webkit-font-smoothing: antialiased;
      --icon-size: var(--bzk-size-icon-sm);
    }
    :host(.secondary) {
      --bzk-local-button-color-text: var(--bzk-color-foreground-brand);
      --bzk-local-button-color-bg: transparent;
      --bzk-local-button-color-bg-hover: var(
        --bzk-color-background-transparent-hover
      );
      --bzk-local-button-color-bg-active: var(
        --bzk-color-background-transparent-active
      );
      --bzk-local-button-color-border: var(--bzk-color-border-brand);
    }
    :host(.lg) {
      --bzk-local-button-height: 40px;
    }
    :host(:hover:not(:disabled):not(:active)) {
      background: var(--bzk-local-button-color-bg-hover);
    }
    :host(:active:not(:disabled)) {
      background: var(--bzk-local-button-color-bg-active);
    }
    :host(:focus-visible) {
      outline: var(--bzk-size-border-medium) solid var(--bzk-color-border-focus);
      outline-offset: var(--bzk-size-spacing-025);
    }
    :host(:disabled) {
      cursor: not-allowed;
      opacity: var(--bzk-opacity-disabled);
    }
  `,
  host: {
    "[class]": "variant() + ' ' + size()",
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Button {
  public variant = input<ButtonVariant>("primary");
  public size = input<ButtonSize>("md");
}
