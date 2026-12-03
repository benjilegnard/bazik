import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { Icon } from "bazik/icons";

/**
 * This component contains header padding and can display a back arrow.
 */
@Component({
  selector: "bzk-page-header",
  imports: [Icon, RouterLink],
  template: `
    @if (withBackArrow()) {
      <a class="back-link" [routerLink]="parentPath()">
        <bzk-icon name="arrow_back" size="md" />
      </a>
    }
    <div class="page-header-content">
      <ng-content />
    </div>
    <div class="spacer"></div>
    <div class="page-header-actions">
      <ng-content select="[bzk-header-actions]" />
    </div>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: row;
      gap: var(--bzk-size-spacing-100);
      padding: var(--bzk-size-spacing-200) var(--bzk-size-spacing-300);
      background-color: var(--bzk-color-background-field);
    }
    :host ::ng-deep h1,
    :host ::ng-deep h2,
    :host ::ng-deep h3 {
      color: var(--bzk-color-foreground-primary);
      margin: 0;
      padding: 0;

      font-family: var(--bzk-font-family-sans);
      font-size: var(--font-size-24, 24px);
      font-style: normal;
      font-weight: var(--font-weight-600, 600);
      line-height: 32px;
    }
    .back-link {
      all: unset;
      cursor: pointer;
      display: flex;
      align-items: center;
      padding: var(--bzk-size-spacing-050);
      width: var(--bzk-size-spacing-300);
      height: var(--bzk-size-spacing-300);
    }
    .spacer {
      flex: 1 1 auto;
    }
    .page-header-actions {
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: var(--bzk-size-spacing-100);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageHeader {
  withBackArrow = input(false);
  parentPath = input<string>("..");
}
