import { Directive, contentChild, input } from "@angular/core";
import {
  BzkCellDef,
  BzkFilterCellDef,
  BzkFooterCellDef,
  BzkHeaderCellDef,
} from "./cell-def";

/**
 * Declares a column for `<bzk-data-table>`. Place on an `<ng-container>` that
 * holds the cell-def templates:
 *
 * ```html
 * <ng-container bzkColumnDef="name" width="200px">
 *   <ng-template bzkHeaderCellDef>Name</ng-template>
 *   <ng-template bzkCellDef let-row>{{ row.name }}</ng-template>
 *   <ng-template bzkFilterCellDef>
 *     <input bzk-input type="text" placeholder="Filter name" />
 *   </ng-template>
 * </ng-container>
 * ```
 *
 * The column is rendered when its `name` appears in the parent table's
 * `displayedColumns` input.
 *
 * Set `sortable` to expose a sort affordance in the header (only honoured when
 * the table's `sortableColumns` input is enabled).
 */
@Directive({ selector: "[bzkColumnDef]" })
export class BzkColumnDef {
  readonly name = input.required<string>({ alias: "bzkColumnDef" });
  readonly width = input<string>();
  readonly sortable = input<boolean>(false);

  readonly cell = contentChild.required(BzkCellDef);
  readonly headerCell = contentChild.required(BzkHeaderCellDef);
  readonly filterCell = contentChild(BzkFilterCellDef);
  readonly footerCell = contentChild(BzkFooterCellDef);
}
