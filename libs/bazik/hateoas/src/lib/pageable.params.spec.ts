import { HttpParams } from "@angular/common/http";
import { toHttpParams } from "./pageable.params";

describe("toHttpParams", () => {
  it("encodes the 0-based page and size", () => {
    const params = toHttpParams({ page: 2, size: 20 });
    expect(params.get("page")).toBe("2");
    expect(params.get("size")).toBe("20");
    expect(params.has("sort")).toBe(false);
  });

  it("encodes a single sort clause", () => {
    const params = toHttpParams({ page: 0, size: 10, sort: "name,asc" });
    expect(params.getAll("sort")).toEqual(["name,asc"]);
  });

  it("repeats the sort param once per clause", () => {
    const params = toHttpParams({
      page: 0,
      size: 10,
      sort: ["a,asc", "b,desc"],
    });
    expect(params.getAll("sort")).toEqual(["a,asc", "b,desc"]);
    expect(params.toString()).toBe("page=0&size=10&sort=a,asc&sort=b,desc");
  });

  it("skips empty sort clauses", () => {
    const params = toHttpParams({ page: 0, size: 10, sort: ["", "name,asc"] });
    expect(params.getAll("sort")).toEqual(["name,asc"]);
  });

  it("trims whitespace and drops blank-only clauses", () => {
    const params = toHttpParams({
      page: 0,
      size: 10,
      sort: ["  name,asc  ", "   "],
    });
    expect(params.getAll("sort")).toEqual(["name,asc"]);
  });

  it("ignores undefined entries in the sort array", () => {
    const params = toHttpParams({
      page: 0,
      size: 10,
      // a malformed/sparse array slipping past the type — must not throw
      sort: ["name,asc", undefined] as unknown as string[],
    });
    expect(params.getAll("sort")).toEqual(["name,asc"]);
  });

  it("preserves params already present on the provided base", () => {
    const base = new HttpParams().set("q", "pressure");
    const params = toHttpParams({ page: 0, size: 5 }, base);
    expect(params.get("q")).toBe("pressure");
    expect(params.get("page")).toBe("0");
  });

  it("appends pageable sort clauses on top of any sort already on the base", () => {
    const base = new HttpParams().set("sort", "id,asc");
    const params = toHttpParams({ page: 0, size: 10, sort: "name,desc" }, base);
    expect(params.getAll("sort")).toEqual(["id,asc", "name,desc"]);
  });
});
