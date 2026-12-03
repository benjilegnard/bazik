import { ChangeDetectionStrategy, Component, input } from "@angular/core";

/**
 * Style-only host for a `<table>` element. Provides the base table reset,
 * sticky header / sticky columns, column-width conventions (`col-checkbox`,
 * `col-data`, `col-actions`), body cell padding and the selected/hover
 * states. Combine with `bzk-table-header` and `bzk-table-footer` to recreate
 * the visual look of the `bzk-data-table` from primitive markup.
 *
 * Usage:
 * ```
 * <table bzk-simple-table>
 *   <thead bzk-table-header>
 *     <tr><th><!-- header cells --></th></tr>
 *   </thead>
 *   <tbody>
 *     <tr><td><!-- body cells --></td></tr>
 *   </tbody>
 * </table>
 * <footer bzk-table-footer><!-- footer slots --></footer>
 * ```
 */
@Component({
  selector: "bzk-simple-table,table[bzk-simple-table]",
  template: `<ng-content></ng-content>`,
  styles: `
    /* ── Table reset (host is the <table>) ──
       Includes a border + border-radius so a bare
       <table bzk-simple-table> already looks polished and doesn't need a
       wrapping div. When wrapped by bzk-data-table's .table-wrapper (which
       provides its own border), we drop ours via :host-context to avoid
       doubling up. */
    :host {
      width: max-content;
      min-width: 100%;
      border-collapse: separate;
      border-spacing: 0;
      table-layout: fixed;
      border: 1px solid var(--bzk-color-border-subtle);
      border-radius: var(--bzk-size-radius-100);
    }

    :host-context(.table-wrapper) {
      border: 0;
      border-radius: 0;
    }

    :host ::ng-deep {
      /* ── Sticky columns ──
         Sticky-header (sticky thead + its sticky-left / sticky-right
         children pinned to the top corner) lives in bzk-table-header
         behind its withStickyHeader input. */
      .sticky-left {
        position: sticky;
        left: 0;
        z-index: 2;
      }

      .sticky-right {
        position: sticky;
        right: 0;
        z-index: 2;
      }

      thead .sticky-left,
      tbody .sticky-left {
        border-right: 1px solid var(--bzk-color-border-subtle);
      }
      thead .sticky-right,
      tbody .sticky-right {
        border-left: 1px solid var(--bzk-color-border-subtle);
      }

      /* ── Checkbox column ── */
      thead th.col-checkbox,
      tbody td.col-checkbox {
        width: 40px;
        min-width: 40px;
        max-width: 40px;
        text-align: center;
        padding: 0;
      }

      /* ── Data columns ──
         Any th/td that isn't .col-checkbox or .col-actions is treated as
         a data cell — no extra class required. */
      thead th:not(.col-checkbox):not(.col-actions),
      tbody td:not(.col-checkbox):not(.col-actions),
      tfoot td:not(.col-checkbox):not(.col-actions),
      tfoot th:not(.col-checkbox):not(.col-actions) {
        min-width: 160px;
      }

      /* ── Actions column ──
         padding: 0 leaves the inner .actions-cell-content (or whatever
         the user nests) to manage its own layout, instead of getting
         the default body-cell padding. */
      .col-actions {
        padding: 0;
        width: 1%;
      }

      /* ── Body cells ──
         Padding + typography live directly on td so a user can write
         <td class="col-data">Value</td> with no inner wrapper. */
      tbody td {
        box-sizing: border-box;
        background: #fff;
        border-bottom: 1px solid var(--bzk-color-border-subtle);
        padding: 8px 16px;
        height: 40px;
        vertical-align: middle;
        font-size: 14px;
        font-weight: var(--bzk-font-weight-400);
        line-height: 20px;
        color: var(--bzk-color-foreground-primary);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* The last row's border-bottom would double with the host's
         border-bottom (or with the footer's border-top when present);
         drop it. */
      tbody > tr:last-child > td {
        border-bottom: 0;
      }

      /* ── Selected state ── */
      tbody tr.selected td {
        background: #e8edf5;
      }

      /* ── Hover states ── */
      tbody tr:hover td {
        background: #f8f8f9;
      }

      tbody tr.selected:hover td {
        background: #dde4f0;
      }

      /* ── Footer row (tfoot) ──
         Mirrors the header's grey-subtle background and lays out text
         directly inside the cell (no inner wrapper). Intended for
         totals / summary rows — bolder weight matches the convention. */
      tfoot td,
      tfoot th {
        box-sizing: border-box;
        background: var(--bzk-color-background-accent-grey-subtle-default);
        border-top: 1px solid var(--bzk-color-border-subtle);
        padding: 8px 16px;
        height: 48px;
        vertical-align: middle;
        font-size: 14px;
        font-weight: var(--bzk-font-weight-600);
        line-height: 20px;
        color: var(--bzk-color-foreground-primary);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* ── Corner cells rounding ──
         With border-collapse: separate and border-spacing: 0, cell
         backgrounds reach the host's border. Round the corner
         cells so they don't show square corners poking past the host's
         rounded top. The bottom corners are owned by bzk-table-footer. */
      thead > tr:first-child > *:first-child {
        border-top-left-radius: var(--bzk-size-radius-100);
      }
      thead > tr:first-child > *:last-child {
        border-top-right-radius: var(--bzk-size-radius-100);
      }
    }
    :host(.rounded-last-row) ::ng-deep {
      tbody > tr:last-child > *:first-child {
        border-bottom-left-radius: var(--bzk-size-radius-100);
      }
      tbody > tr:last-child > *:last-child {
        border-bottom-right-radius: var(--bzk-size-radius-100);
      }
    }
  `,
  host: {
    "[class.rounded-last-row]": "bottomCorners()",
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SimpleTable {
  /** enables rounded corners on the last row, useful for tables without footer */
  public bottomCorners = input<boolean>(false);
}
