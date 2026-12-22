const WORD_JOINER = "\u2060";

/** Browsers may break a line after the hyphen, which split "DF-Previcom" in two. */
export function keepWhole(text: string) {
  return text.replace(/DF-(?=Previcom)/gi, (match) => `${match.slice(0, -1)}${WORD_JOINER}-${WORD_JOINER}`);
}
