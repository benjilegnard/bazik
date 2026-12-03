import { HttpParams } from "@angular/common/http";
import type { Pageable } from "./pageable.model";

/**
 * Serializes a {@link Pageable} into Spring-compatible query parameters:
 * `page` (0-based), `size`, and a `sort` parameter repeated once per sort
 * clause.
 *
 * Params already on the optional `base` are preserved, with two caveats:
 * `page` and `size` **override** any value already on `base`, whereas the
 * pageable's sort clauses are **appended** on top of any `sort` already there.
 */
export function toHttpParams(
  pageable: Pageable,
  base: HttpParams = new HttpParams(),
): HttpParams {
  let params = base.set("page", pageable.page).set("size", pageable.size);

  if (pageable.sort === undefined) {
    return params;
  }

  const clauses = Array.isArray(pageable.sort)
    ? pageable.sort
    : [pageable.sort];

  const filteredClauses = clauses
    .filter((c): c is string => typeof c === "string")
    .map((c) => c.trim())
    .filter((c) => c.length > 0);

  for (const clause of filteredClauses) {
    params = params.append("sort", clause);
  }
  return params;
}
