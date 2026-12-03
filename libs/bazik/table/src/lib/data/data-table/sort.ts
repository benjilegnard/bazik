/** The visual/cyclical state of a sort affordance. */
export type SortDirection = "unset" | "asc" | "desc";

/**
 * A single sort clause emitted by `<bzk-data-table>`. The table's `sort` model
 * is an ordered `Sort[]` (array order is the sort priority); an empty array
 * means no column is sorted.
 */
export interface Sort {
  column: string;
  direction: "asc" | "desc";
}

/**
 * Maps the table's `Sort[]` to Spring Data's `sort` query parameter, where each
 * clause is a `"property,direction"` string (e.g. `"name,asc"`). Spring repeats
 * the `sort` parameter once per clause, so the matching shape is `string[]`,
 * collapsed to a single `string` when there is exactly one clause and to `[]`
 * when there are none.
 *
 * ```ts
 * toPageableSort([{ column: "name", direction: "asc" }]);                     // "name,asc"
 * toPageableSort([{ column: "name", direction: "asc" },
 *                 { column: "value", direction: "desc" }]);                   // ["name,asc", "value,desc"]
 * toPageableSort([]);                                                         // []
 * ```
 */
export function toPageableSort(sort: Sort[]): string | string[] {
  const clauses = sort.map(({ column, direction }) => `${column},${direction}`);
  return clauses.length === 1 ? clauses[0] : clauses;
}
