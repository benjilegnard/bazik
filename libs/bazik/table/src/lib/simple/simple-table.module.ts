import { SimpleTable } from "./simple-table/simple-table";
import { TableActionButton } from "./table-action-button/table-action-button";
import { TableActions } from "./table-actions/table-actions";
import { TableFooter } from "./table-footer/table-footer";
import { TableHeader } from "./table-header/table-header";

/**
 * Convenience bundle for the table primitives: `SimpleTable`, `TableHeader`,
 * `TableFooter` plus the `TableActions` / `TableActionButton` building
 * blocks used inside `.col-actions` cells. Use it when you compose your own
 * table markup and need the visual chrome:
 *
 * ```ts
 * @Component({
 *   imports: [SimpleTableModule],
 *   template: `
 *     <table bzk-simple-table>
 *       <thead bzk-table-header>...</thead>
 *       <tbody>...</tbody>
 *     </table>
 *     <footer bzk-table-footer>...</footer>
 *   `,
 * })
 * export class MyTable {}
 * ```
 *
 * Angular flattens arrays in `imports`, so no `@NgModule` is required.
 */
export const SimpleTableModule = [
  SimpleTable,
  TableHeader,
  TableFooter,
  TableActions,
  TableActionButton,
] as const;
