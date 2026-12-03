/**
 * A single column filter value. Scalars cover text/select/number/checkbox
 * inputs; an array covers multi-select filters (serialized as a repeated query
 * parameter). `null`/`undefined`/`""`/`[]` are treated as "no filter".
 */
export type FilterValue =
  | string
  | number
  | boolean
  | ReadonlyArray<string | number>
  | null
  | undefined;

/**
 * Column filter state, keyed by the same column `name` used on the table's
 * `bzkColumnDef`. Mirrors the `sort` query parameter contract: the store owns
 * the values, the serializer maps them to query params.
 */
export type Filters = Record<string, FilterValue>;

export interface FilterState<T extends object = Filters> {
  filters: T;
}

export const initialFilterState: FilterState = { filters: {} };

/** Configuration accepted by `withFilters`. */
export interface FiltersConfig<T extends object = Filters> {
  /** Filter values the store is seeded with. Defaults to `{}` (no filters). */
  defaults?: Partial<T>;
}

/**
 * Whether a {@link FilterValue} should be sent to the server. Empty strings,
 * `null`/`undefined` and empty arrays are considered absent.
 */
export function isFilterActive(value: FilterValue): boolean {
  if (value === null || value === undefined || value === "") {
    return false;
  }
  return Array.isArray(value) ? value.length > 0 : true;
}
