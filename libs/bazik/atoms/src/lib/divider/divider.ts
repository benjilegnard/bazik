import { ChangeDetectionStrategy, Component, input } from "@angular/core";

@Component({
  selector: "bzk-divider",
  imports: [],
  template: ``,
  styles: `
    :host {
      display: block;
      background: var(--bzk-color-border-subtle);
    }
    :host(.horizontal) {
      width: 100%;
      height: 1px;
    }
    :host(.vertical) {
      width: 1px;
      height: 100%;
    }
  `,
  host: { "[class]": "direction()" },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Divider {
  public direction = input<"horizontal" | "vertical">("horizontal");
}
