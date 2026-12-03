import { toPageableSort } from "./sort";

describe("toPageableSort", () => {
  it("should return an empty array when there are no sort clauses", () => {
    expect(toPageableSort([])).toEqual([]);
  });

  it("should collapse a single clause to a string", () => {
    expect(toPageableSort([{ column: "name", direction: "asc" }])).toBe(
      "name,asc",
    );
  });

  it("should map multiple clauses to a string array, preserving order", () => {
    expect(
      toPageableSort([
        { column: "name", direction: "asc" },
        { column: "value", direction: "desc" },
      ]),
    ).toEqual(["name,asc", "value,desc"]);
  });
});
