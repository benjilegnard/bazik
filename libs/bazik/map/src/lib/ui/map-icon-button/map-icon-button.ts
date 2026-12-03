import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { Icon } from "bazik/icons";

/**
 * Icons available for the map icon button.
 * Values are the Material Symbols Rounded glyph names rendered via the icon font.
 */
export type MapButtonIcon =
  | "more_horiz"
  | "add"
  | "remove"
  | "circles_ext"
  | "warning_off";

/**
 * Round icon button for map controls. Apply it to a native button:
 * `<button bzk-map-icon-button icon="add"></button>`.
 */
@Component({
  selector: "bzk-map-icon-button,button[bzk-map-icon-button]",
  imports: [Icon],
  template: `<bzk-icon [name]="icon()" size="sm" />`,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 4px;
      margin: 0;
      border: 2px solid var(--bzk-color-border-brand);
      border-radius: var(--bzk-size-radius-rounded);
      background: var(--context-field, #fff);
      color: var(--bzk-color-foreground-primary);
      cursor: pointer;
    }
    :host(:focus-visible:not(:disabled)),
    :host(:hover:not(:disabled)) {
      background: var(--bzk-color-background-accent-blue-subtle-default);
      color: var(--bzk-color-border-brand);
    }
    :host:focus-visible {
      outline-color: var(--bzk-color-border-brand);
    }
    :host(.active) {
      background: var(--bzk-color-background-transparent-active);
    }
    :host(:disabled) {
      cursor: not-allowed;
      opacity: 0.4;
    }
  `,
  host: {
    type: "button",
    "[class.active]": "active()",
    "[attr.disabled]": "disabled() ? '' : undefined",
    "[attr.aria-pressed]": "active()",
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MapIconButton {
  /** Material Symbols glyph displayed inside the button. */
  public icon = input.required<MapButtonIcon>();
  /** Whether the button is in the active (pressed) state. */
  public active = input<boolean>(false);
  /** Whether the button is disabled. */
  public disabled = input<boolean>(false);
}
