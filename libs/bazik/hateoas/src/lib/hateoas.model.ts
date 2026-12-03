/**
 * Spring HATEOAS (HAL) types for PagedModel / EntityModel responses, as
 * produced by `PagedResourcesAssembler` / Spring Data REST.
 */

/** A single HAL link: a URI, optionally a URI template. */
export interface Link {
  href: string;
  templated?: boolean;
}

/**
 * The `_links` object of a HAL resource, keyed by link relation.
 * @see https://www.iana.org/assignments/link-relations/link-relations.xhtml
 */
export interface Links {
  self: Link;
  first?: Link;
  prev?: Link;
  next?: Link;
  last?: Link;
  [key: string]: Link | undefined;
}

/**
 * Spring HATEOAS `EntityModel<T>`.
 *
 * The content is serialized with `@JsonUnwrapped`, so the entity's own
 * properties sit at the top level alongside `_links` — there is **no**
 * `content` wrapper:
 *
 * ```json
 * { "id": "sr-1", "value": 42, "_links": { "self": { "href": "/api/sr-1" } } }
 * ```
 */
export type EntityModel<T> = T & {
  _links?: Links;
};

/** Paging metadata returned alongside a {@link PagedModel}. */
export interface PageMetadata {
  size: number;
  totalElements: number;
  totalPages: number;
  number: number; // current page (0-based)
}

/**
 * A HAL paged collection: entities under `_embedded[Key]`, navigation in
 * `_links`, and paging metadata in `page`.
 */
export interface PagedModel<T, Key extends string = string> {
  _embedded: {
    [K in Key]: EntityModel<T>[];
  };
  _links: Links;
  page: PageMetadata;
}
