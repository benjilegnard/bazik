import type { EntityState } from "@ngrx/signals/entities";
import { setPage, setPagedResponse } from "./pagination.updaters";
import { initialPaginationState, type PaginationState } from "./pageable.model";
import type { PagedModel } from "./hateoas.model";

interface Reading {
  id: string;
  value: number;
}

type State = EntityState<Reading> & PaginationState;

function baseState(): State {
  return { entityMap: {}, ids: [], ...initialPaginationState };
}

function makeResponse(
  page: number,
  size: number,
  totalElements: number,
  ids: string[],
  key = "readings",
): PagedModel<Reading> {
  return {
    _embedded: {
      [key]: ids.map((id, i) => ({
        id,
        value: page * size + i,
        _links: { self: { href: `/api/${id}` } },
      })),
    },
    _links: { self: { href: `/api?page=${page}&size=${size}` } },
    page: {
      number: page,
      size,
      totalElements,
      totalPages: Math.ceil(totalElements / size),
    },
  };
}

describe("setPage", () => {
  it("maps HAL page metadata onto pagination state", () => {
    const update = setPage({
      number: 2,
      size: 10,
      totalElements: 55,
      totalPages: 6,
    })(initialPaginationState);

    expect(update).toEqual({
      currentPage: 2,
      pageSize: 10,
      totalElements: 55,
      totalPages: 6,
    });
  });
});

describe("setPagedResponse", () => {
  it("upserts entities, records currentPageIds, and applies page metadata", () => {
    const update = setPagedResponse(makeResponse(1, 2, 6, ["c", "d"]))(
      baseState(),
    );

    expect(update.currentPageIds).toEqual(["c", "d"]);
    expect(update.currentPage).toBe(1);
    expect(update.totalPages).toBe(3);
    expect(update.totalElements).toBe(6);
    expect(Object.keys(update.entityMap ?? {}).sort()).toEqual(["c", "d"]);
  });

  it("unwraps EntityModel content (no `_links` leaks onto the entity)", () => {
    const update = setPagedResponse(makeResponse(0, 2, 6, ["a", "b"]))(
      baseState(),
    );
    const entity = update.entityMap?.["a"];
    expect(entity).toEqual({ id: "a", value: 0 });
    expect("_links" in (entity ?? {})).toBe(false);
  });

  it("auto-detects the single _embedded collection key", () => {
    const update = setPagedResponse(makeResponse(0, 2, 6, ["a", "b"]))(
      baseState(),
    );
    expect(update.currentPageIds).toEqual(["a", "b"]);
  });

  it("throws when _embedded is ambiguous and no collectionKey is given", () => {
    const response = makeResponse(0, 2, 6, ["a", "b"]);
    response._embedded["extras"] = [];

    expect(() => setPagedResponse(response)(baseState())).toThrow(
      /multiple collections/,
    );
    // ...but an explicit key disambiguates.
    expect(() =>
      setPagedResponse(response, { collectionKey: "readings" })(baseState()),
    ).not.toThrow();
  });

  it("supports a custom selectId", () => {
    interface Doc {
      ref: string;
      value: number;
    }
    const response: PagedModel<Doc> = {
      _embedded: {
        docs: [
          { ref: "x", value: 1, _links: { self: { href: "/docs/x" } } },
          { ref: "y", value: 2, _links: { self: { href: "/docs/y" } } },
        ],
      },
      _links: { self: { href: "/docs?page=0&size=2" } },
      page: { number: 0, size: 2, totalElements: 2, totalPages: 1 },
    };
    const base: EntityState<Doc> & PaginationState = {
      entityMap: {},
      ids: [],
      ...initialPaginationState,
    };

    const update = setPagedResponse(response, { selectId: (doc) => doc.ref })(
      base,
    );

    expect(update.currentPageIds).toEqual(["x", "y"]);
    expect(Object.keys(update.entityMap ?? {}).sort()).toEqual(["x", "y"]);
  });
});
