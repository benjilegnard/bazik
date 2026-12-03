# bazik/hateoas

Secondary entry point of `bazik`. It can be used by importing from `bazik/hateoas`.

Reusable types and a SignalStore feature for consuming **Spring HATEOAS** (HAL)
paged responses.

## What's inside

- **HATEOAS models** (`Link`, `Links`, `EntityModel`, `PagedModel`,
  `PageMetadata`) — typed against the HAL representation produced by Spring's
  `PagedResourcesAssembler` / Spring Data REST.
- **Pagination models** (`Pageable`, `PaginationState`, `initialPaginationState`) —
  mirror Spring Data's `Pageable` request parameters (0-based `page`).
- **`withPagination<Entity>()`** — a `@ngrx/signals` feature that adds pagination
  state and computed helpers (`hasNextPage`, `pageRange`, `pagedEntities`,
  `pageable`, …). Compose it after `withEntities<Entity>()`.
- **State updaters** — standalone `PartialStateUpdater`s applied with `patchState`:
  - `setPagedResponse(response, config?)` — upserts the page's entities
    (caching previous pages), records `currentPageIds` in server order, and
    applies the paging metadata. `config.collectionKey` auto-detects the single
    `_embedded` key; `config.selectId` supports `string`/`number`/composite keys
    (entity id defaults to `.id`), just like `withEntities`.
  - `setPage(page)` — applies a HAL `page` metadata block on its own.
  - **Transport status is out of scope** — pair the store with `withCallState`
    (`setLoading` / `setLoaded` / `setError`) from
    [`@angular-architects/ngrx-toolkit`](https://ngrx-toolkit.angulararchitects.io/).
- **`toHttpParams(pageable, base?)`** — serializes a `Pageable` into
  Spring-compatible query params (`page`, `size`, and a `sort` param repeated
  once per clause).

## Peer dependency

This entry point depends on [`@ngrx/signals`](https://ngrx.io/guide/signals).
Install it in the consuming application.

## Usage

```ts
import { patchState, signalStore } from "@ngrx/signals";
import { withEntities } from "@ngrx/signals/entities";
import { withCallState, setLoading, setLoaded, setError } from "@angular-architects/ngrx-toolkit";
import { withPagination, setPagedResponse } from "bazik/hateoas";

export const MyStore = signalStore(
  withEntities<MyEntity>(),
  withPagination<MyEntity>(),
  withCallState(), // provides loading()/loaded()/error()
  withMethods((store) => {
    const api = inject(MyApi);
    return {
      load: rxMethod<Pageable>(
        pipe(
          tap(() => patchState(store, setLoading())),
          switchMap((pageable) =>
            api.getPage(pageable).pipe(
              tapResponse({
                next: (res) => patchState(store, setPagedResponse(res), setLoaded()),
                error: (err: Error) => patchState(store, setError(err.message)),
              }),
            ),
          ),
        ),
      ),
    };
  }),
);

// Custom / composite key: pass selectId to the updater.
patchState(store, setPagedResponse(res, { selectId: (doc) => doc.ref }));
```
