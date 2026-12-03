import { computed } from "@angular/core";
import { signalStoreFeature, withComputed, withState } from "@ngrx/signals";
import {
  type Filters,
  type FilterState,
  type FiltersConfig,
  isFilterActive,
} from "./filter.model";

/**
 * Custom SignalStore feature that holds column-filter state outside the table,
 * keyed by the column `name` used on `bzkColumnDef`. Bind the table's
 * `bzkFilterCellDef` inputs to `filters()[column]` and drive mutations with the
 * standalone updaters (`setFilter`, `clearFilter`, `setFilters`,
 * `clearFilters`) via `patchState`, then serialize `activeFilters()` to query
 * params with `filtersToHttpParams` when calling your service.
 *
 * Pass the filter shape as the type parameter so `filters()`/`activeFilters()`
 * are typed against your domain — no initial value required:
 *
 * ```ts
 * interface ReadingFilters {
 *   status?: string;
 *   type?: string;
 * }
 *
 * signalStore(
 *   withEntities<Reading>(),
 *   withPagination<Reading>(),
 *   withFilters<ReadingFilters>(),
 *   withMethods((store) => ({
 *     setFilter(column: string, value: FilterValue) {
 *       // reset the page to 0 on every filter change
 *       patchState(store, setFilter(column, value), { currentPage: 0 });
 *       store.loadPage(store.pageable());
 *     },
 *   })),
 * );
 * ```
 *
 * Optionally pass `defaults` to seed the store with default filter values:
 *
 * ```ts
 * withFilters<ReadingFilters>({ defaults: { status: "NORMAL" } });
 * ```
 */
export function withFilters<T extends object = Filters>(
  config: FiltersConfig<T> = {},
) {
  const initial: FilterState<T> = { filters: { ...config.defaults } as T };
  return signalStoreFeature(
    withState<FilterState<T>>(initial),
    withComputed((store) => {
      const activeFilters = computed<Partial<T>>(
        () =>
          Object.fromEntries(
            Object.entries(store.filters() as Filters).filter(([, value]) =>
              isFilterActive(value),
            ),
          ) as Partial<T>,
      );
      return {
        /** Only the filters with a value worth sending to the server. */
        activeFilters,
        hasActiveFilters: computed(
          () => Object.keys(activeFilters()).length > 0,
        ),
      };
    }),
  );
}
