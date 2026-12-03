import { ChangeDetectionStrategy, Component } from "@angular/core";

/**
 * Bordered surface used to group content: `<div bzk-tile>...</div>`.
 */
@Component({
  selector: "bzk-tile, [bzk-tile]",
  imports: [],
  template: `<ng-content></ng-content>`,
  styles: `
    :host {
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      padding: var(--bzk-size-spacing-200);
      border: 1px solid var(--bzk-color-border-subtle);
      border-radius: var(--bzk-size-radius-100);
      background: var(--bzk-color-background-field);
      color: var(--bzk-color-foreground-primary);
      font: var(--bzk-font-body-2);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tile {}
