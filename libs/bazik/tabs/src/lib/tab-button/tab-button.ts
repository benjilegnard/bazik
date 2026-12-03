import { ChangeDetectionStrategy, Component } from "@angular/core";

@Component({
  selector: "bzk-tab-button, button[bzk-tab-button], a[bzk-tab-button]",
  imports: [],
  template: ` <ng-content></ng-content> `,
  styles: `
    :host {
      display: flex;
      flex-direction: row;
      gap: var(--bzk-size-spacing-050);
      align-items: center;
      background-color: transparent;
      font: var(--bzk-font-heading-6);
      padding: var(--bzk-size-spacing-100) var(--bzk-size-spacing-100)
        var(--bzk-size-spacing-150) var(--bzk-size-spacing-100);
      border: none;
      box-shadow: inset 0 -1px 0 var(--bzk-color-border-subtle);
      color: var(--bzk-color-foreground-primary);
      text-decoration: none;
      white-space: nowrap;
      cursor: not-allowed;
      opacity: var(--bzk-opacity-disabled);
    }

    :host(:not(:disabled):not(.disabled)) {
      cursor: pointer;
      opacity: 1;
    }

    :host(:not(:disabled):not(.disabled):hover) {
      box-shadow: inset 0 -2px 0 var(--bzk-color-border-selected);
    }

    :host(:not(:disabled):not(.disabled):active),
    :host(.active) {
      color: var(--bzk-color-foreground-selected);
      box-shadow: inset 0 -2px 0 var(--bzk-color-border-selected);
      opacity: 1;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabButton {}
