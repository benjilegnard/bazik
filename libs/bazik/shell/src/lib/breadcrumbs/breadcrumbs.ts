import { ChangeDetectionStrategy, Component } from "@angular/core";

@Component({
  selector: "bzk-breadcrumbs",
  template: `<ng-content select="[bzk-breadcrumb-entry]" />`,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      vertical-align: middle;
      gap: var(--bzk-size-spacing-050);
      font: var(--bzk-font-body-2);
      color: var(--bzk-color-foreground-secondary);
    }

    ::ng-deep [bzk-breadcrumb-entry] + [bzk-breadcrumb-entry]::before {
      content: "chevron_right";
      font-family: "Material Symbols Rounded";
      font-size: 20px;
      vertical-align: middle;
      display: inline-block;
      color: var(--bzk-color-foreground-primary);
      margin-right: var(--bzk-size-spacing-050);
    }
    ::ng-deep a[bzk-breadcrumb-entry] {
      color: var(--bzk-component-link-color-default);
    }
    ::ng-deep span[bzk-breadcrumb-entry] {
      color: var(--bzk-color-foreground-secondary);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Breadcrumbs {}
