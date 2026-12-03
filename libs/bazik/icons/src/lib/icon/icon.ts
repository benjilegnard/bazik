import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  input,
} from "@angular/core";

export type IconSize = "xs" | "sm" | "md" | "lg" | "xl";

/**
 * Material Symbols Rounded glyph. The consuming app must load the
 * "Material Symbols Rounded" font.
 *
 * The `--icon-size` custom property, when set on the icon or an ancestor,
 * takes precedence over the `size` input.
 */
@Component({
  selector: "bzk-icon",
  imports: [],
  template: ` <span class="material-symbols-rounded">{{ name() }}</span> `,
  styles: `
    :host {
      --bzk-local-icon-size: var(--bzk-size-icon-md);
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    :host(.size-xs) {
      --bzk-local-icon-size: var(--bzk-size-icon-xs);
    }
    :host(.size-sm) {
      --bzk-local-icon-size: var(--bzk-size-icon-sm);
    }
    :host(.size-lg) {
      --bzk-local-icon-size: var(--bzk-size-icon-lg);
    }
    :host(.size-xl) {
      --bzk-local-icon-size: var(--bzk-size-icon-xl);
    }

    .material-symbols-rounded {
      font-size: var(--icon-size, var(--bzk-local-icon-size));
      line-height: 1;
      color: currentColor;
      user-select: none;
    }
    :host(.filled) .material-symbols-rounded {
      font-variation-settings: "FILL" 1;
    }
  `,
  host: {
    "[class]": "'size-' + size()",
    "[class.filled]": "filled()",
    "aria-hidden": "true",
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Icon {
  name = input.required<string>();
  size = input<IconSize>("md");
  filled = input(false, { transform: booleanAttribute });
}
