import { computed } from "@angular/core";
import {
  signalStoreFeature,
  withComputed,
  withState,
  type,
} from "@ngrx/signals";
import { type EntityState } from "@ngrx/signals/entities";
import {
  initialPaginationState,
  type Pageable,
  type PaginationState,
} from "./pageable.model";

/**
 * Custom SignalStore feature that adds pagination state and computed helpers
 * for Spring Data HATEOAS PagedModel responses.
 *
 * Compose it after `withEntities<T>()`, then drive it with the standalone
 * updaters (`setPagedResponse`, `setPage`) via `patchState`. Transport status
 * (loading/error) is out of scope — pair it with `withCallState` from
 * `@angular-architects/ngrx-toolkit`.
 *
 * ```ts
 * signalStore(withEntities<Reading>(), withPagination<Reading>());
 * ```
 *
 * Pass a partial state to override the defaults (e.g. a different page size or
 * initial sort); omitted fields fall back to {@link initialPaginationState}:
 *
 * ```ts
 * withPagination<Reading>({ pageSize: 50, sort: "name,asc" });
 * ```
 *
 * @param initial - Partial overrides merged over {@link initialPaginationState}
 */
export function withPagination<Entity>(initial?: Partial<PaginationState>) {
  return signalStoreFeature(
    { state: type<EntityState<Entity>>() },
    withState<PaginationState>({ ...initialPaginationState, ...initial }),
    withComputed((store) => ({
      hasNextPage: computed(() => store.currentPage() < store.totalPages() - 1),
      hasPreviousPage: computed(() => store.currentPage() > 0),
      isFirstPage: computed(() => store.currentPage() === 0),
      isLastPage: computed(() => store.currentPage() >= store.totalPages() - 1),
      pageRange: computed(() => {
        const total = store.totalPages();
        const current = store.currentPage();
        const delta = 2;
        const start = Math.max(0, current - delta);
        const end = Math.min(total - 1, current + delta);
        const pages: number[] = [];
        for (let i = start; i <= end; i++) {
          pages.push(i);
        }
        return pages;
      }),
      pageable: computed<Pageable>(() => ({
        page: store.currentPage(),
        size: store.pageSize(),
        sort: store.sort(),
      })),
      /**
       * The entities that belong to the current page, in server order.
       * Resolves `currentPageIds` against the cumulative `entityMap` populated
       * by `upsertEntities` — so the table shows only the active page even
       * though previously fetched pages remain cached.
       */
      pagedEntities: computed<Entity[]>(() => {
        const map = store.entityMap();
        return store
          .currentPageIds()
          .map((id) => map[id])
          .filter((e): e is Entity => e !== undefined);
      }),
    })),
  );
}
