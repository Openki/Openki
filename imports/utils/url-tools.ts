/**
 * Get the value of a query parameter by name
 */
export function getQueryParam(name: string) {
  return new URLSearchParams(window.location.search).get(name) ?? undefined;
}

const UrlProtocols = new Set(["http:", "https:"]);

/**
 * Check whether the text is a link, i.e. an absolute URL.
 * Uses the native URL parser (no regex) and allows only http(s) protocols,
 * so `javascript:` or other dangerous schemes are not accepted.
 */
export function isUrl(text: string | null | undefined) {
  if (!text) {
    return false;
  }
  try {
    return UrlProtocols.has(new URL(text).protocol);
  } catch {
    return false;
  }
}
