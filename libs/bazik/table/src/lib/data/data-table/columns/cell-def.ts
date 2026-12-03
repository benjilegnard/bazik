import { Directive, TemplateRef, inject } from "@angular/core";

/**
 * Template for a body cell of an `bzkColumnDef`. The row data is exposed as
 * `$implicit`, so `<ng-template bzkCellDef let-row>` binds it to `row`.
 */
@Directive({ selector: "[bzkCellDef]" })
export class BzkCellDef<T = unknown> {
  readonly template = inject<TemplateRef<{ $implicit: T }>>(TemplateRef);
}

/**
 * Template for the header cell of an `bzkColumnDef`.
 */
@Directive({ selector: "[bzkHeaderCellDef]" })
export class BzkHeaderCellDef {
  readonly template = inject<TemplateRef<unknown>>(TemplateRef);
}

/**
 * Template for the filter cell of an `bzkColumnDef`. Optional. When at least
 * one column declares a filter cell, the data-table renders a filter row.
 */
@Directive({ selector: "[bzkFilterCellDef]" })
export class BzkFilterCellDef {
  readonly template = inject<TemplateRef<unknown>>(TemplateRef);
}

/**
 * Template for the footer cell of an `bzkColumnDef`. Optional. When at least
 * one column declares a footer cell, the data-table renders a `<tfoot>` row
 * with each column's footer template (empty cell for columns without one).
 * Useful for totals / summary rows.
 */
@Directive({ selector: "[bzkFooterCellDef]" })
export class BzkFooterCellDef {
  readonly template = inject<TemplateRef<unknown>>(TemplateRef);
}
