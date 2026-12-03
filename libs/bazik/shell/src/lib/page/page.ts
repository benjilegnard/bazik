import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { PageHeader } from "../page-header/page-header";
import { PageContent } from "../page-content/page-content";

/**
 * This component is a page wrapper to reduce import numbers on each page.
 *
 * Project breadcrumbs into the header with the `bzk-page-breadcrumbs`
 * attribute and trailing actions with the `bzk-page-actions` attribute.
 *
 * If you need more control about what to put in header, use
 * `<bzk-page-header>`, `<bzk-page-content>` and `<bzk-breadcrumbs>`
 * independently.
 */
@Component({
  selector: "bzk-page",
  imports: [PageHeader, PageContent],
  template: `
    <bzk-page-header [withBackArrow]="backArrow()">
      <h1>{{ title() }}</h1>
      <ng-content select="[bzk-page-breadcrumbs]"></ng-content>
      <ng-container bzk-header-actions>
        <ng-content select="[bzk-page-actions]"></ng-content>
      </ng-container>
    </bzk-page-header>
    <bzk-page-content>
      <ng-content></ng-content>
    </bzk-page-content>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Page {
  /** enable or disable back arrow (default: true) */
  public backArrow = input<boolean>(true);

  /** customizable title, if not set, the deepest route title will be used */
  public title = input<string | undefined>();
}
