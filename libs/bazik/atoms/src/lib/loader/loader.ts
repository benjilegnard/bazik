import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { Icon } from "bazik/icons";

@Component({
  selector: "bzk-loader",
  imports: [Icon],
  template: `
    <bzk-icon name="progress_activity" class="spin" size="sm" />
    @if (label()) {
      <span class="label">{{ label() }}</span>
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: row;
      gap: var(--bzk-size-spacing-100);
      align-items: center;
    }
    .label {
      font: var(--bzk-font-body-1);
      color: var(--bzk-color-foreground-primary);
    }
    :host(.lg) .spin {
      --icon-size: calc(var(--bzk-size-icon-sm) * 2);
    }
    .spin {
      animation: spin 1s linear infinite;
    }
    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
  `,
  host: { "[class]": "size()" },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Loader {
  public label = input<string | undefined>();
  public size = input<"sm" | "lg">("sm");
}
