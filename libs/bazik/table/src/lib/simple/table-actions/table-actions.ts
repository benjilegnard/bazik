import {
  ChangeDetectionStrategy,
  Component,
  contentChildren,
} from "@angular/core";
import { TableActionButton } from "../table-action-button/table-action-button";

/**
 * Lays out a horizontal group of `<button bzk-table-action-button>` with
 * a thin vertical separator between consecutive buttons. Use it as the
 * wrapper inside a `.col-actions` cell:
 *
 * ```
 * <td class="col-actions">
 *   <bzk-table-actions>
 *     <button bzk-table-action-button icon="visibility" label="View"></button>
 *     <button bzk-table-action-button icon="edit" label="Edit"></button>
 *   </bzk-table-actions>
 * </td>
 * ```
 *
 * Only `TableActionButton` instances are projected (via the `<ng-content
 * select>` filter) and exposed through `contentChildren(TableActionButton)`.
 */
@Component({
  selector: "bzk-table-actions",
  imports: [],
  template: `<ng-content
    select="button[bzk-table-action-button], a[bzk-table-action-button], bzk-table-action-button"
  ></ng-content>`,
  styles: `
    :host {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 4px;
      height: 32px;
    }

    /* Vertical separator centred between every pair of action buttons.
       The buttons each carry a 4px margin, so positioning the pseudo at
       left: -4px from the second button drops it in the middle of the
       8px gap. */
    :host ::ng-deep [bzk-table-action-button]:not(:first-child),
    :host ::ng-deep bzk-table-action-button:not(:first-child) {
      position: relative;
    }

    :host ::ng-deep [bzk-table-action-button]:not(:first-child)::before,
    :host ::ng-deep bzk-table-action-button:not(:first-child)::before {
      content: "";
      position: absolute;
      left: -4px;
      top: 50%;
      transform: translateY(-50%);
      width: 1px;
      height: 16px;
      background: var(--bzk-color-border-subtle);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableActions {
  buttons = contentChildren(TableActionButton);
}
