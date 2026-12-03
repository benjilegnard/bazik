import { type PartialStateUpdater } from "@ngrx/signals";
import type { FilterState, Filters, FilterValue } from "./filter.model";

/**
 * Sets (or replaces) a single column's filter value. The raw value is stored
 * as-is — including empty values, so two-way bound inputs keep their text — and
 * filtered out at serialization time by {@link filtersToHttpParams}.
 */
export function setFilter<T extends object = Filters>(
  column: string,
  value: FilterValue,
): PartialStateUpdater<FilterState<T>> {
  return (state) => ({
    filters: { ...state.filters, [column]: value } as T,
  });
}

/** Removes a single column's filter entirely. */
export function clearFilter<T extends object = Filters>(
  column: string,
): PartialStateUpdater<FilterState<T>> {
  return (state) => {
    const filters = { ...state.filters } as Filters;
    delete filters[column];
    return { filters: filters as T };
  };
}

/** Replaces the whole filter set in one shot. */
export function setFilters<T extends object = Filters>(
  filters: NoInfer<T>,
): PartialStateUpdater<FilterState<T>> {
  return () => ({ filters });
}

/**
 * Merges a partial filter set into the existing filters, leaving the columns
 * it doesn't mention untouched. The merge equivalent of {@link setFilters} —
 * handy for two-way bound inputs that each patch a single column without
 * spelling out `setFilter` per key.
 */
export function patchFilters<T extends object = Filters>(
  filters: NoInfer<Partial<T>>,
): PartialStateUpdater<FilterState<T>> {
  return (state) => ({ filters: { ...state.filters, ...filters } as T });
}

/** Clears every column filter. */
export function clearFilters<T extends object = Filters>(): PartialStateUpdater<
  FilterState<T>
> {
  return () => ({ filters: {} as T });
}
