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
