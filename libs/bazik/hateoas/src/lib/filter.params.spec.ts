import { HttpParams } from "@angular/common/http";
import { filtersToHttpParams } from "./filter.params";

describe("filtersToHttpParams", () => {
  it("encodes scalar filters one param per column", () => {
    const params = filtersToHttpParams({ status: "Active", value: 10 });
    expect(params.get("status")).toBe("Active");
    expect(params.get("value")).toBe("10");
  });

  it("repeats the param once per value for array (multi-select) filters", () => {
    const params = filtersToHttpParams({ type: ["temperature", "pressure"] });
    expect(params.getAll("type")).toEqual(["temperature", "pressure"]);
    expect(params.toString()).toBe("type=temperature&type=pressure");
  });

  it("skips absent values (empty string, null, undefined, empty array)", () => {
    const params = filtersToHttpParams({
      a: "",
      b: null,
      c: undefined,
      d: [],
      e: "kept",
    });
    expect(params.has("a")).toBe(false);
    expect(params.has("b")).toBe(false);
    expect(params.has("c")).toBe(false);
    expect(params.has("d")).toBe(false);
    expect(params.get("e")).toBe("kept");
  });

  it("encodes boolean filters", () => {
    const params = filtersToHttpParams({ online: true });
    expect(params.get("online")).toBe("true");
  });

  it("preserves params already present on the provided base", () => {
    const base = new HttpParams().set("page", "0");
    const params = filtersToHttpParams({ status: "Active" }, base);
    expect(params.get("page")).toBe("0");
    expect(params.get("status")).toBe("Active");
  });
});
