import { ChangeDetectionStrategy, Component } from "@angular/core";

/**
 * Layout primitive that wraps the main content of a page with
 * consistent padding and vertical spacing between projected children.
 */
@Component({
  selector: "bzk-page-content",
  template: `<ng-content />`,
  styles: `
    :host {
      padding: var(--bzk-size-spacing-200) var(--bzk-size-spacing-300);
      display: flex;
      flex-direction: column;
      gap: var(--bzk-size-spacing-300);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageContent {}
