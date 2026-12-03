import { type PartialStateUpdater } from "@ngrx/signals";
import {
  upsertEntities,
  type EntityId,
  type EntityState,
  type SelectEntityId,
} from "@ngrx/signals/entities";
import type { PaginationState } from "./pageable.model";
import type { EntityModel, PageMetadata, PagedModel } from "./hateoas.model";

/**
 * Unwraps a Spring HATEOAS `EntityModel<T>` back into the bare entity by
 * dropping the `_links` representation. Mirrors the `@JsonUnwrapped`
 * serialization on the server side.
 */
function toEntity<Entity>(model: EntityModel<Entity>): Entity {
  const entity = { ...model };
  delete entity._links;
  return entity;
}

/**
 * Resolves the `EntityModel` array out of a `PagedModel._embedded`.
 *
 * HAL collections almost always expose exactly one `_embedded` key, so the
 * key is optional: when omitted it is auto-detected. An explicit
 * `collectionKey` is only required when `_embedded` holds more than one
 * collection.
 */
function resolveCollection<Entity>(
  response: PagedModel<Entity>,
  collectionKey?: string,
): EntityModel<Entity>[] {
  const embedded = response._embedded ?? {};
  if (collectionKey !== undefined) {
    return embedded[collectionKey] ?? [];
  }
  const keys = Object.keys(embedded);
  if (keys.length === 0) {
    return [];
  }
  if (keys.length > 1) {
    throw new Error(
      `setPagedResponse: response._embedded exposes multiple collections ` +
        `(${keys.join(", ")}). Pass an explicit collectionKey.`,
    );
  }
  return embedded[keys[0]] ?? [];
}

/**
 * Applies the paging metadata from a HAL `page` block to the pagination state.
 */
export function setPage(
  page: PageMetadata,
): PartialStateUpdater<PaginationState> {
  return () => ({
    currentPage: page.number,
    pageSize: page.size,
    totalElements: page.totalElements,
    totalPages: page.totalPages,
  });
}

/**
 * Consumes a Spring HATEOAS PagedModel: upserts the page's entities (preserving
 * previously cached pages), records the current page's ids in server order, and
 * applies the paging metadata via {@link setPage}.
 *
 * Transport status (loading/error) is intentionally out of scope — drive it
 * with `withCallState` / `setLoading` / `setLoaded` / `setError` from
 * `@angular-architects/ngrx-toolkit`.
 *
 * @param response - The PagedModel response from the API
 * @param config.collectionKey - Optional `_embedded` key; auto-detected when there is exactly one collection
 * @param config.selectId - Optional id selector for entities whose key is not a plain `id` property
 */
export function setPagedResponse<Entity>(
  response: PagedModel<Entity>,
  config?: {
    selectId?: SelectEntityId<NoInfer<Entity>>;
    collectionKey?: string;
  },
): PartialStateUpdater<EntityState<Entity> & PaginationState> {
  const selectId: SelectEntityId<Entity> =
    config?.selectId ?? ((entity) => (entity as { id: EntityId }).id);

  return (state) => {
    const entities = resolveCollection(response, config?.collectionKey).map(
      (model) => toEntity(model),
    );
    return {
      ...upsertEntities(entities, { selectId })(state),
      ...setPage(response.page)(state),
      currentPageIds: entities.map((val) => selectId(val)),
    };
  };
}
