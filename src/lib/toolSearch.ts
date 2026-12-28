export function getAbbreviationSearchTerms(abbreviation: string): string {
  const label = abbreviation.toLowerCase();
  return label.endsWith("(s)") ? `${label} ${label.slice(0, -3)}s` : label;
}

export function matchesMetricNeedleSize(
  metric: string,
  query: string,
): boolean {
  const size = metric.replace(",", ".");
  return (
    size.startsWith(query) ||
    (size !== "" &&
      /^\d+(?:\.\d+)?$/.test(query) &&
      Number(size) === Number(query))
  );
}

export function matchesJapaneseNeedleSize(
  { mm = "", us, uk, jp }: DOMStringMap,
  input: string,
): boolean {
  const query = input.normalize("NFKC").trim().toLowerCase().replace(",", ".");
  if (!query) return true;

  const match =
    /^(us|uk|jp|日本|일본)?\s*(\d+(?:\.\d+)?)\s*(号|호|mm|ミリ)?$/.exec(query);
  if (!match) return false;
  const [, system, value, unit] = match;
  if (unit === "mm" || unit === "ミリ") {
    return !system && Number(mm) === Number(value);
  }
  // Keep numbered sizes as strings so 0, 00 and 000 remain distinct.
  if (system === "us") return !unit && us === value;
  if (system === "uk") return !unit && uk === value;
  if (
    system === "jp" ||
    system === "日本" ||
    system === "일본" ||
    unit === "号" ||
    unit === "호"
  )
    return jp === value;
  return matchesMetricNeedleSize(mm, value) || [us, uk, jp].includes(value);
}
