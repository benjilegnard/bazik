import { TestBed } from "@angular/core/testing";
import { patchState, signalStore } from "@ngrx/signals";
import { unprotected } from "@ngrx/signals/testing";
import { withFilters } from "./with-filters.feature";
import {
  clearFilter,
  clearFilters,
  patchFilters,
  setFilter,
  setFilters,
} from "./filter.updaters";

const TestStore = signalStore(withFilters());

describe("withFilters", () => {
  function setup() {
    TestBed.configureTestingModule({ providers: [TestStore] });
    return TestBed.inject(TestStore);
  }

  it("starts with no filters", () => {
    const store = setup();
    expect(store.filters()).toEqual({});
    expect(store.activeFilters()).toEqual({});
    expect(store.hasActiveFilters()).toBe(false);
  });

  it("types filters against the generic parameter", () => {
    interface ReadingFilters {
      status?: string;
      type?: string;
    }
    const TypedStore = signalStore(withFilters<ReadingFilters>());
    TestBed.configureTestingModule({ providers: [TypedStore] });
    const store = TestBed.inject(TypedStore);

    expect(store.filters()).toEqual({});
    expect(store.activeFilters()).toEqual({});
    expect(store.hasActiveFilters()).toBe(false);
  });

  it("seeds the store with the configured defaults", () => {
    const SeededStore = signalStore(
      withFilters({ defaults: { status: "NORMAL", type: "" } }),
    );
    TestBed.configureTestingModule({ providers: [SeededStore] });
    const store = TestBed.inject(SeededStore);

    expect(store.filters()).toEqual({ status: "NORMAL", type: "" });
    // the empty default is dropped from activeFilters / does not count as active
    expect(store.activeFilters()).toEqual({ status: "NORMAL" });
    expect(store.hasActiveFilters()).toBe(true);
  });

  it("sets and merges individual filters", () => {
    const store = setup();
    patchState(unprotected(store), setFilter("status", "Active"));
    patchState(unprotected(store), setFilter("type", "temperature"));

    expect(store.filters()).toEqual({
      status: "Active",
      type: "temperature",
    });
    expect(store.hasActiveFilters()).toBe(true);
  });

  it("keeps empty values in filters but drops them from activeFilters", () => {
    const store = setup();
    patchState(unprotected(store), setFilter("status", "Active"));
    patchState(unprotected(store), setFilter("name", ""));

    expect(store.filters()).toEqual({ status: "Active", name: "" });
    expect(store.activeFilters()).toEqual({ status: "Active" });
  });

  it("removes a single filter with clearFilter", () => {
    const store = setup();
    patchState(unprotected(store), setFilters({ a: "1", b: "2" }));
    patchState(unprotected(store), clearFilter("a"));

    expect(store.filters()).toEqual({ b: "2" });
  });

  it("replaces all filters with setFilters", () => {
    const store = setup();
    patchState(unprotected(store), setFilter("a", "1"));
    patchState(unprotected(store), setFilters({ b: "2" }));

    expect(store.filters()).toEqual({ b: "2" });
  });

  it("merges a partial set with patchFilters", () => {
    const store = setup();
    patchState(unprotected(store), setFilters({ a: "1", b: "2" }));
    patchState(unprotected(store), patchFilters({ b: "3", c: "4" }));

    expect(store.filters()).toEqual({ a: "1", b: "3", c: "4" });
  });

  it("clears every filter with clearFilters", () => {
    const store = setup();
    patchState(unprotected(store), setFilters({ a: "1", b: "2" }));
    patchState(unprotected(store), clearFilters());

    expect(store.filters()).toEqual({});
    expect(store.hasActiveFilters()).toBe(false);
  });
});
