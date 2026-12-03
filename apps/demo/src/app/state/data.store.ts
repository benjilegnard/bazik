import { computed, inject } from "@angular/core";
import {
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
} from "@ngrx/signals";
import { withEntities } from "@ngrx/signals/entities";
import {
  withCallState,
  withDevtools,
  withIndexedDB,
  withStorageSync,
  setLoading,
  setLoaded,
  setError,
} from "@angular-architects/ngrx-toolkit";
import {
  withPagination,
  setPagedResponse,
  withFilters,
  setFilter,
  clearFilters,
  type Pageable,
  type FilterValue,
} from "bazik/hateoas";
import { toPageableSort, type Sort } from "bazik/table";
import { SensorReadingService } from "../services/sensor-reading.service";
import type {
  SensorReading,
  SensorReadingFilters,
} from "../models/sensor-reading.model";
import { rxMethod } from "@ngrx/signals/rxjs-interop";
import { debounceTime, pipe, switchMap, tap } from "rxjs";

const COLLECTION_KEY = "sensorReadings";

export const SensorReadingStore = signalStore(
  { providedIn: "root" },
  withDevtools("sensorReadings"),
  withEntities<SensorReading>(),
  withPagination<SensorReading>({ sort: "timestamp,desc" }),
  withFilters<SensorReadingFilters>(),
  withCallState(),
  withStorageSync(
    {
      key: COLLECTION_KEY,
      select: (state) => ({
        entityMap: state.entityMap,
        ids: state.ids,
        currentPage: state.currentPage,
        pageSize: state.pageSize,
        totalElements: state.totalElements,
        totalPages: state.totalPages,
        sort: state.sort,
        filters: state.filters,
        currentPageIds: state.currentPageIds,
      }),
    },
    withIndexedDB(),
  ),
  withComputed((store) => ({
    entitiesCount: computed(() => store.entities().length),
  })),
  // First withMethods: loadPage (needs inject)
  withMethods((store) => {
    const service = inject(SensorReadingService);

    return {
      loadPage: rxMethod<Pageable>(
        pipe(
          tap(() => patchState(store, setLoading())),
          switchMap((pageable) =>
            service.getPage(pageable, store.activeFilters()).pipe(
              tap({
                next: (response) =>
                  patchState(store, setPagedResponse(response), setLoaded()),
                error: (err: Error) => patchState(store, setError(err.message)),
              }),
            ),
          ),
        ),
      ),
    };
  }),
  // Second withMethods: navigation helpers that call loadPage
  withMethods((store) => {
    // Debounced reload so typing in a filter input doesn't fire a request per
    // keystroke; the filter value itself is patched synchronously below.
    const reloadDebounced = rxMethod<void>(
      pipe(
        debounceTime(300),
        tap(() => store.loadPage(store.pageable())),
      ),
    );

    return {
      goToPage(page: number) {
        const totalPages = store.totalPages();
        // First call (before any response) has totalPages=0; clamp lower-bound only.
        const upper = totalPages > 0 ? totalPages - 1 : page;
        const target = Math.min(Math.max(0, page), upper);
        if (target === store.currentPage() && totalPages > 0) {
          return;
        }
        patchState(store, { currentPage: target });
        store.loadPage(store.pageable());
      },
      nextPage() {
        if (store.hasNextPage()) {
          patchState(store, { currentPage: store.currentPage() + 1 });
          store.loadPage(store.pageable());
        }
      },
      previousPage() {
        if (store.hasPreviousPage()) {
          patchState(store, { currentPage: store.currentPage() - 1 });
          store.loadPage(store.pageable());
        }
      },
      changePageSize(size: number) {
        if (size < 1 || size === store.pageSize()) {
          return;
        }
        patchState(store, { pageSize: size, currentPage: 0 });
        store.loadPage(store.pageable());
      },
      changeSort(sort: Sort[]) {
        // map the table's Sort[] to Spring's `sort` query param and reset paging
        patchState(store, { sort: toPageableSort(sort), currentPage: 0 });
        store.loadPage(store.pageable());
      },
      setFilter(column: string, value: FilterValue) {
        patchState(store, setFilter(column, value), { currentPage: 0 });
        reloadDebounced();
      },
      clearFilters() {
        patchState(store, clearFilters(), { currentPage: 0 });
        store.loadPage(store.pageable());
      },
    };
  }),
  withHooks({
    onInit(store) {
      store.loadPage(store.pageable());
    },
  }),
);
