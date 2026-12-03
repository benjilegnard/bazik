import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { Icon } from "bazik/icons";

/** Values should match icon font names */
type ActionIcons =
  | "edit"
  | "visibility"
  | "delete"
  | "more_vert"
  | "cancel"
  | "arrow_forward";

/**
 * Styles a `<button>` (or `<a>`) as the small 32×32 icon button used
 * inside `<bzk-table-actions>`. The `.icon-button` visual that used to
 * live in `bzk-data-table` lives on this host now.
 *
 * ```
 * <button bzk-table-action-button icon="visibility" label="View"></button>
 * ```
 */
@Component({
  selector:
    "bzk-table-action-button, a[bzk-table-action-button], button[bzk-table-action-button]",
  imports: [Icon],
  template: `
    @if (loading()) {
      <bzk-icon [name]="'progress_activity'" class="spin" />
    } @else {
      <bzk-icon [name]="icon()" />
    }
  `,
  host: {
    "[attr.aria-label]": "label()",
  },
  styles: `
    :host {
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      padding: 4px;
      margin: 4px;
      border: none;
      border-radius: var(--bzk-size-radius-rounded);
      background: transparent;
      cursor: pointer;
      transition: background 0.15s ease;
      text-decoration: none;
      color: var(--bzk-color-foreground-primary);
    }

    :host:not(:disabled):hover {
      background: rgba(0, 0, 0, 0.06);
      color: var(--bzk-color-background-selected);
    }

    :host(:disabled) {
      opacity: 0.4;
      color: var(--bzk-color-foreground-disabled);
      cursor: not-allowed;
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
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableActionButton {
  public label = input<string | undefined>();
  public icon = input<ActionIcons>("visibility");
  public loading = input<boolean>(false);
}
