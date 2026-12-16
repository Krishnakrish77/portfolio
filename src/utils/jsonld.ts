/**
 * Serialize JSON-LD for an inline script without allowing string values to
 * terminate the script element.
 */
export function serializeJsonLd(value: unknown): string {
  const json = JSON.stringify(value);
  if (json === undefined) {
    throw new TypeError('JSON-LD must be a JSON-serializable value.');
  }

  const escapes: Record<string, string> = {
    '<': '\\u003c',
    '>': '\\u003e',
    '&': '\\u0026',
    '\u2028': '\\u2028',
    '\u2029': '\\u2029',
  };

  return json.replace(/[<>&\u2028\u2029]/g, (character) => escapes[character]);
}
