import { ChangeDetectionStrategy, Component, input } from "@angular/core";

/**
 * Style-only host for a `<thead>` element. Lays out the column-label row
 * (`tr.header-row`) and an optional filter row (`tr.filter-row`), with the
 * label, separator and icon conventions used by `bzk-data-table`.
 *
 * `withStickyHeader` (off by default) pins the host to the top of the
 * nearest scrolling ancestor and pulls any descendant `sticky-left` /
 * `sticky-right` cells along with it (so the top-left / top-right corner
 * cells stay anchored during 2-axis scroll).
 */
@Component({
  selector: "bzk-table-header,thead[bzk-table-header]",
  template: `<ng-content></ng-content>`,
  host: {
    "[class.sticky-header]": "withStickyHeader()",
  },
  styles: `
    :host(.sticky-header) {
      position: sticky;
      top: 0;
      z-index: 4;
    }

    :host(.sticky-header) ::ng-deep .sticky-left,
    :host(.sticky-header) ::ng-deep .sticky-right {
      top: 0;
      z-index: 3;
    }

    :host ::ng-deep {
      /* ── Header row 1 (labels) ──
         Everything (padding, typography, ellipsis, separator) lives on
         the th itself so users just write <th class="col-data">Label</th>
         — no inner .header-cell-content / .header-label spans required.

         The class-only ".header-row th" (no "tr" prefix) is intentional:
         it keeps specificity lower than simple-table's
         "thead th.col-checkbox" so the centered checkbox column wins on
         the header row too. */
      .header-row th {
        box-sizing: border-box;
        background: var(--bzk-color-background-accent-grey-subtle-default);
        border-bottom: 1px solid var(--bzk-color-border-subtle);
        padding: 0 16px;
        height: 48px;
        vertical-align: middle;
        text-align: left;
        font-size: 12px;
        font-weight: var(--bzk-font-weight-600);
        line-height: 16px;
        color: var(--bzk-color-foreground-primary);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* Position context for the ":after" separator below — scoped to
         data cells (anything that isn't .col-checkbox / .col-actions)
         so the sticky checkbox / actions cells keep the
         position: sticky they get from bzk-simple-table. */
      .header-row
        th:not(.col-checkbox):not(.col-actions):not(.sticky-left):not(
          .sticky-right
        ) {
        position: relative;
      }

      .header-row bzk-icon {
        --icon-size: 20px;
        flex-shrink: 0;
        vertical-align: middle;
      }

      /* Vertical separator between consecutive data cells. col-checkbox
         already supplies border-right and col-actions border-left, so
         the separator skips those boundaries. */
      .header-row
        th:not(.col-checkbox):not(.col-actions):not(.sticky-left):not(
          .sticky-right
        ):has(
          + th:not(.col-checkbox):not(.col-actions):not(.sticky-left):not(
              .sticky-right
            )
        )::after {
        content: "";
        position: absolute;
        right: 0;
        top: 50%;
        transform: translateY(-50%);
        width: 1px;
        height: 24px;
        background: var(--bzk-color-border-subtle);
      }

      /* ── Filter row (row 2) ── */
      .filter-row th {
        box-sizing: border-box;
        background: var(--bzk-color-background-accent-grey-subtle-default);
        border-bottom: 1px solid var(--bzk-color-border-subtle);
        padding: 8px;
        height: 56px;
        text-align: left;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableHeader {
  withStickyHeader = input<boolean>(false);
}
