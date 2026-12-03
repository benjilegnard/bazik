import { TestBed } from "@angular/core/testing";
import { patchState, signalStore } from "@ngrx/signals";
import { withEntities } from "@ngrx/signals/entities";
import { unprotected } from "@ngrx/signals/testing";
import { withPagination } from "./with-pagination.feature";
import { setPage, setPagedResponse } from "./pagination.updaters";
import type { PagedModel } from "./hateoas.model";

interface Reading {
  id: string;
  value: number;
}

const COLLECTION_KEY = "readings";

function makeResponse(
  page: number,
  size: number,
  totalElements: number,
  ids: string[],
): PagedModel<Reading> {
  return {
    _embedded: {
      // Spring HATEOAS unwraps the entity: fields sit next to `_links`.
      [COLLECTION_KEY]: ids.map((id, i) => ({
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

const TestStore = signalStore(
  withEntities<Reading>(),
  withPagination<Reading>(),
);

describe("withPagination", () => {
  function setup() {
    TestBed.configureTestingModule({ providers: [TestStore] });
    return TestBed.inject(TestStore);
  }

  function load(
    store: ReturnType<typeof setup>,
    ...args: Parameters<typeof makeResponse>
  ) {
    patchState(unprotected(store), setPagedResponse(makeResponse(...args)));
  }

  it("seeds pagination state with empty currentPageIds", () => {
    const store = setup();
    expect(store.currentPageIds()).toEqual([]);
    expect(store.pagedEntities()).toEqual([]);
    expect(store.totalPages()).toBe(0);
  });

  it("pagedEntities reflects only the current page after setPagedResponse", () => {
    const store = setup();
    load(store, 0, 2, 6, ["a", "b"]);

    expect(store.pagedEntities().map((e) => e.id)).toEqual(["a", "b"]);
    expect(store.currentPage()).toBe(0);
    expect(store.totalPages()).toBe(3);
    expect(store.totalElements()).toBe(6);
  });

  it("replaces the visible rows when navigating, while caching every page in entityMap", () => {
    const store = setup();

    load(store, 0, 2, 6, ["a", "b"]);
    expect(store.pagedEntities().map((e) => e.id)).toEqual(["a", "b"]);

    load(store, 1, 2, 6, ["c", "d"]);

    // pagedEntities is just page 1
    expect(store.pagedEntities().map((e) => e.id)).toEqual(["c", "d"]);
    expect(store.pagedEntities().length).toBe(2);
    // but entityMap still holds the cumulative cache from upsertEntities
    expect(Object.keys(store.entityMap()).sort()).toEqual(["a", "b", "c", "d"]);
    expect(store.entities().length).toBe(4);

    // and back: revisiting page 0 reads from cache, still shows 2 rows
    load(store, 0, 2, 6, ["a", "b"]);
    expect(store.pagedEntities().map((e) => e.id)).toEqual(["a", "b"]);
  });

  it("computed helpers reflect navigation", () => {
    const store = setup();
    load(store, 0, 2, 6, ["a", "b"]);
    expect(store.isFirstPage()).toBe(true);
    expect(store.isLastPage()).toBe(false);
    expect(store.hasPreviousPage()).toBe(false);
    expect(store.hasNextPage()).toBe(true);

    load(store, 2, 2, 6, ["e", "f"]);
    expect(store.isLastPage()).toBe(true);
    expect(store.hasNextPage()).toBe(false);
  });

  it("pageable computed mirrors the current page/size/sort", () => {
    const store = setup();
    load(store, 1, 2, 6, ["c", "d"]);
    expect(store.pageable()).toEqual({
      page: 1,
      size: 2,
      sort: undefined,
    });
  });

  // pageRange backs the numbered buttons of a pagination control: a sliding
  // window of page numbers (current ± 2, clamped) to render as `1 … 4 5 [6] 7 8 … 20`.
  describe("pageRange (numbered buttons for the pagination control)", () => {
    // Drive currentPage/totalPages directly; pageRange ignores entities.
    function goTo(
      store: ReturnType<typeof setup>,
      currentPage: number,
      totalPages: number,
    ) {
      patchState(
        unprotected(store),
        setPage({
          number: currentPage,
          size: 1,
          totalElements: totalPages,
          totalPages,
        }),
      );
    }

    it("renders no buttons when the result set is empty", () => {
      const store = setup();
      expect(store.pageRange()).toEqual([]);
    });

    it("renders a single button when the result set fits on one page", () => {
      const store = setup();
      goTo(store, 0, 1);
      expect(store.pageRange()).toEqual([0]);
    });

    it("keeps the first page in view by clamping the window start at 0", () => {
      const store = setup();
      goTo(store, 1, 10);
      // current - delta = -1, clamped to 0; current + delta = 3
      expect(store.pageRange()).toEqual([0, 1, 2, 3]);
    });

    it("centers the window on the active page when away from both ends", () => {
      const store = setup();
      goTo(store, 5, 10);
      expect(store.pageRange()).toEqual([3, 4, 5, 6, 7]);
    });

    it("keeps the last page in view by clamping the window end at totalPages - 1", () => {
      const store = setup();
      goTo(store, 9, 10);
      // current - delta = 7; current + delta = 11, clamped to totalPages - 1 = 9
      expect(store.pageRange()).toEqual([7, 8, 9]);
    });

    it("caps the control at five buttons so large result sets stay compact", () => {
      const store = setup();
      goTo(store, 50, 100);
      expect(store.pageRange()).toHaveLength(5);
      expect(store.pageRange()).toEqual([48, 49, 50, 51, 52]);
    });
  });
});

describe("withPagination initial state override", () => {
  it("merges the partial override over the defaults", () => {
    const Store = signalStore(
      withEntities<Reading>(),
      withPagination<Reading>({ pageSize: 50, sort: "name,asc" }),
    );
    TestBed.configureTestingModule({ providers: [Store] });
    const store = TestBed.inject(Store);

    // overridden fields take the provided values…
    expect(store.pageSize()).toBe(50);
    expect(store.sort()).toBe("name,asc");
    // …while omitted fields keep the initial defaults
    expect(store.currentPage()).toBe(0);
    expect(store.totalElements()).toBe(0);
    expect(store.totalPages()).toBe(0);
    expect(store.currentPageIds()).toEqual([]);
    // and the override flows into derived computeds
    expect(store.pageable()).toEqual({ page: 0, size: 50, sort: "name,asc" });
  });

  it("falls back to initialPaginationState when called with no argument", () => {
    const Store = signalStore(
      withEntities<Reading>(),
      withPagination<Reading>(),
    );
    TestBed.configureTestingModule({ providers: [Store] });
    const store = TestBed.inject(Store);

    expect(store.pageSize()).toBe(20);
    expect(store.sort()).toBeUndefined();
  });
});
