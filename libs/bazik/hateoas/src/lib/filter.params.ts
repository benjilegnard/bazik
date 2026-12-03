import { HttpParams } from "@angular/common/http";
import { type Filters, isFilterActive } from "./filter.model";

/**
 * Serializes {@link Filters} into query parameters: one parameter per column,
 * repeated once per value for array (multi-select) filters. Absent values
 * (empty string, `null`/`undefined`, empty array) are skipped, so the raw
 * `filters` slice can be passed directly. Any params already present on the
 * optional `base` are preserved — compose with `toHttpParams` to add paging:
 *
 * ```ts
 * const params = toHttpParams(store.pageable(), filtersToHttpParams(store.activeFilters()));
 * ```
 */
export function filtersToHttpParams(
  filters: Filters,
  base: HttpParams = new HttpParams(),
): HttpParams {
  let params = base;
  for (const [key, value] of Object.entries(filters)) {
    if (!isFilterActive(value)) {
      continue;
    }
    if (Array.isArray(value)) {
      for (const item of value) {
        params = params.append(key, String(item));
      }
    } else {
      params = params.set(key, String(value));
    }
  }
  return params;
}
