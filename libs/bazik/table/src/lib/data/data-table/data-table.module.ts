import { TableActionButton } from "../../simple/table-action-button/table-action-button";
import { TableActions } from "../../simple/table-actions/table-actions";
import { TablePagination } from "../table-pagination/table-pagination";
import {
  BzkCellDef,
  BzkFilterCellDef,
  BzkFooterCellDef,
  BzkHeaderCellDef,
} from "./columns/cell-def";
import { BzkColumnDef } from "./columns/column-def";
import { BzkRowDef } from "./columns/row-def";
import { DataTable } from "./data-table";
import { TableSortButton } from "./table-sort-button/table-sort-button";

/**
 * Convenience bundle that aggregates everything a consumer typically needs to
 * compose `<bzk-data-table>`: the table itself, the pagination component, the
 * column/cell/row directives, and the action primitives used inside an
 * `bzkRowDef` template.
 *
 * Use it in a standalone component's `imports`:
 *
 * ```ts
 * @Component({
 *   imports: [DataTableModule],
 *   template: `<bzk-data-table ...></bzk-data-table>`,
 * })
 * export class MyTable {}
 * ```
 *
 * Angular flattens arrays in `imports`, so no `@NgModule` is required.
 */
export const DataTableModule = [
  DataTable,
  TablePagination,
  TableSortButton,
  BzkColumnDef,
  BzkCellDef,
  BzkHeaderCellDef,
  BzkFilterCellDef,
  BzkFooterCellDef,
  BzkRowDef,
  TableActions,
  TableActionButton,
] as const;
