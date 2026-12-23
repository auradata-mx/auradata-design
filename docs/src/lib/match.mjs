// The filter of a long index: every word typed must be somewhere in the text, whatever its accents and capitals.
// Plain JavaScript so `node --test` runs it as is (scripts/match.test.mjs).

/** @param {string} text */
const plain = (text) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

/**
 * @param {string} query What the reader typed.
 * @param {string} text Everything an entry can be found by.
 */
export function matches(query, text) {
  const haystack = plain(text);
  return plain(query).split(/\s+/).every((word) => haystack.includes(word));
}
