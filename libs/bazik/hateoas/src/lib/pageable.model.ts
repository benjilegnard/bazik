import type { EntityId } from "@ngrx/signals/entities";

/**
 * Spring Data pagination request parameters and the matching store state.
 */
export interface Pageable {
  page: number; // 0-based page index
  size: number; // number of items per page
  /**
   * One or more sort clauses, e.g. `"timestamp,desc"` or
   * `["sensorId,asc", "timestamp,desc"]`. Spring accepts the `sort` query
   * parameter repeated once per clause.
   */
  sort?: string | string[];
}

export interface PaginationState {
  currentPage: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  /**
   * Active sort clause(s). Defaults to `undefined` (let the server decide its
   * default ordering); set an app-specific default via the `withPagination`
   * initial-state override.
   */
  sort: string | string[] | undefined;
  /** IDs of the entities that belong to the current page, in server order. */
  currentPageIds: EntityId[];
}

export const initialPaginationState: PaginationState = {
  currentPage: 0,
  pageSize: 20,
  totalElements: 0,
  totalPages: 0,
  sort: undefined,
  currentPageIds: [],
};
