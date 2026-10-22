import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import {
  IconComponent,
  TypographyComponent,
} from "@totalenergiescode/tds-angular";

@Component({
  selector: "evp-loader",
  imports: [IconComponent, TypographyComponent],
  template: `
    <tds-icon name="progress_activity" class="spin" size="sm" />
    @if (label()) {
      <span tds-typography [variant]="'body-1'">{{ label() }}</span>
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: row;
      gap: var(--tds-size-spacing-100);
      align-items: center;
    }
    :host(.lg) .spin {
      font-size: calc(var(--tds-size-icon-sm, 1.25rem) * 2);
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
