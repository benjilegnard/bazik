import { ChangeDetectionStrategy, Component, model } from "@angular/core";

/**
 * Toggler is a button with specific style that can toggle another thing (popover, disclosure, etc...)
 *
 * Two use-cases:
 * - use it to style a button.
 * - use it with the [evpToggledBy] directive on another element to hide or show the other element when this button is clicked.
 */
@Component({
  selector: "evp-toggler-button, [evp-toggler-button]",
  imports: [],
  template: `<ng-content></ng-content>`,
  styles: `
    :host {
      border-radius: 8px;
      border: 1px solid var(--tds-color-border-subtle);
      display: flex;
      padding: 8px;
      align-items: center;
      gap: 8px;
      color: var(--tds-color-foreground-primary);
      text-align: center;
      font: var(--tds-font-body-2);
      white-space: nowrap;
      cursor: pointer;
      background: var(--context-layer-default, #f8f8f9);
    }
    :host(.active) {
      background: var(--tds-color-background-transparent-active);
    }
    :host(:hover) {
      border-color: var(--tds-color-border-hover);
    }
  `,
  host: {
    "[class.active]": "active()",
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TogglerButton {
  public active = model<boolean>(false);
}
