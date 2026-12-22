/**
 * HTTP method names. This declares a type only. No value exists at run time.
 */
export declare const HTTP_METHODS: readonly [
  "GET",
  "HEAD",
  "OPTIONS",
  "POST",
  "PUT",
  "DELETE",
  "PATCH",
];
/** One of {@link HTTP_METHODS}. */
export type HTTP_METHOD = (typeof HTTP_METHODS)[number];
