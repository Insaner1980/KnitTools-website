export type PricePhase = "launch" | "permanent";
export type LaunchPhase = "prelaunch" | "launch" | "regular";

function regionalPrice(
  currency: string,
  launch: string,
  permanent: string,
  countries: string,
) {
  const regions = countries ? countries.split(" ") : [];
  const prefix =
    ({ USD: "$", EUR: "€", GBP: "£" } as Record<string, string>)[currency] ??
    currency + " ";
  return {
    currency,
    regions,
    launch: prefix + launch,
    permanent: prefix + permanent,
    amounts: { launch, permanent },
  };
}

// Country codes use the billing regions shown in Google Play Console.
export const PRICING_TIERS = {
  AE: regionalPrice("AED", "38.99", "57.99", "AE"),
  AR: regionalPrice("ARS", "16200", "24300", "AR"),
  AU: regionalPrice("AUD", "14.99", "22.99", "AU"),
  AZ: regionalPrice("AZN", "16.99", "25.99", "AZ"),
  BD: regionalPrice("BDT", "1400", "2200", "BD"),
  BO: regionalPrice("BOB", "119.99", "179.99", "BO"),
  BR: regionalPrice("BRL", "24.90", "32.90", "BR"),
  CA: regionalPrice("CAD", "13.99", "19.99", "CA"),
  CH: regionalPrice("CHF", "9.90", "14.90", "CH"),
  CL: regionalPrice("CLP", "12300", "18500", "CL"),
  CM: regionalPrice("XAF", "7200", "10800", "CM"),
  CO: regionalPrice("COP", "35000", "53000", "CO"),
  CR: regionalPrice("CRC", "4400", "6600", "CR"),
  CZ: regionalPrice("CZK", "269.99", "409.99", "CZ"),
  DK: regionalPrice("DKK", "69", "99", "DK"),
  DZ: regionalPrice("DZD", "1375", "2075", "DZ"),
  EG: regionalPrice("EGP", "609.99", "919.99", "EG"),
  ET: regionalPrice("ETB", "1600", "2400", "ET"),
  EU: regionalPrice(
    "EUR",
    "9.99",
    "14.99",
    "AT BE BG CY DE EE ES FI FR GR HR IE IT LT LU LV MT NL PT SI SK",
  ),
  EUR: regionalPrice("EUR", "8.99", "13.99", "BF BJ CF GA GW ML NE SM TG VA"),
  GE: regionalPrice("GEL", "29", "44", "GE"),
  GH: regionalPrice("GHS", "140", "210", "GH"),
  GI: regionalPrice("GBP", "7.49", "11.49", "GI"),
  HK: regionalPrice("HKD", "78", "118", "HK"),
  HU: regionalPrice("HUF", "4299", "6490", "HU"),
  ID: regionalPrice("IDR", "179000", "279000", "ID"),
  IL: regionalPrice("ILS", "32.90", "49", "IL"),
  IN: regionalPrice("INR", "299", "399", "IN"),
  IQ: regionalPrice("IQD", "15100", "22650", "IQ"),
  IS: regionalPrice("EUR", "9.49", "14.49", "IS"),
  JO: regionalPrice("JOD", "7.100", "10.650", "JO"),
  JP: regionalPrice("JPY", "1500", "2200", "JP"),
  KE: regionalPrice("KES", "1500", "2300", "KE"),
  KR: regionalPrice("KRW", "14000", "22000", "KR"),
  KZ: regionalPrice("KZT", "5290", "7990", "KZ"),
  LI: regionalPrice("CHF", "9.20", "14", "LI"),
  LK: regionalPrice("LKR", "3325", "5000", "LK"),
  MA: regionalPrice("MAD", "119.99", "184.99", "MA"),
  MC: regionalPrice("EUR", "10.99", "16.99", "MC"),
  MM: regionalPrice("MMK", "21000", "32000", "MM"),
  MN: regionalPrice("MNT", "36100", "54100", "MN"),
  MO: regionalPrice("MOP", "80.88", "119", "MO"),
  MX: regionalPrice("MXN", "99", "139", "MX"),
  MY: regionalPrice("MYR", "44.99", "67.99", "MY"),
  NG: regionalPrice("NGN", "15000", "22500", "NG"),
  NO: regionalPrice("NOK", "99", "149", "NO"),
  NZ: regionalPrice("NZD", "16.99", "24.99", "NZ"),
  PE: regionalPrice("PEN", "34.99", "51.99", "PE"),
  PH: regionalPrice("PHP", "719", "1100", "PH"),
  PK: regionalPrice("PKR", "2750", "4150", "PK"),
  PL: regionalPrice("PLN", "49.99", "75.99", "PL"),
  PY: regionalPrice("PYG", "60000", "90000", "PY"),
  QA: regionalPrice("QAR", "36", "55", "QA"),
  RO: regionalPrice("RON", "59.99", "89.99", "RO"),
  RS: regionalPrice("RSD", "1299", "1999", "RS"),
  RU: regionalPrice("RUB", "799", "1290", "RU"),
  SA: regionalPrice("SAR", "42.99", "64.99", "SA"),
  SE: regionalPrice("SEK", "99", "149", "SE"),
  SG: regionalPrice("SGD", "13.99", "20.99", "SG"),
  TH: regionalPrice("THB", "350", "550", "TH"),
  TR: regionalPrice("TRY", "609.99", "919.99", "TR"),
  TW: regionalPrice("TWD", "350", "520", "TW"),
  TZ: regionalPrice("TZS", "32000", "48000", "TZ"),
  UA: regionalPrice("UAH", "539.99", "809.99", "UA"),
  UK: regionalPrice("GBP", "8.99", "12.99", "GB"),
  US: regionalPrice(
    "USD",
    "9.99",
    "14.99",
    "AG AL AM AO AW BA BH BM BS BW BY BZ CD CG CV DJ DM DO EC ER FJ FM GD GM GN GT HN HT JM KG KH KM KN KW KY LA LB LC LR LY MD MK MU MV MZ NA NI NP OM PA PG RW SB SC SL SO SR SV TC TD TJ TM TN TO TT UG US UY VE VG VU WS YE ZM ZW",
  ),
  UZ: regionalPrice("UZS", "135100", "202700", "UZ"),
  VN: regionalPrice("VND", "260000", "390000", "VN"),
  XOF: regionalPrice("XOF", "7100", "10700", "CI SN"),
  ZA: regionalPrice("ZAR", "99", "139", "ZA"),
  default: regionalPrice("USD", "9.99", "14.99", ""),
} as const;

export type PricingTier = keyof typeof PRICING_TIERS;

export const COUNTRY_TO_TIER: Record<string, PricingTier> = Object.fromEntries(
  (Object.keys(PRICING_TIERS) as PricingTier[]).flatMap((tier) =>
    PRICING_TIERS[tier].regions.map((country) => [country, tier]),
  ),
);

export const DEFAULT_PRICING_TIER: PricingTier = "US";
export const FALLBACK_PRICING_TIER: PricingTier = "default";
export const LOCAL_CURRENCY_NOTE =
  "Regional prices are indicative. Google Play confirms your price and currency for your billing country.";

export const PRICING = {
  trialDays: 14,
  // Set only after public release is confirmed. End = start plus one calendar month in Europe/Helsinki.
  // Rebuild and deploy at activation AND expiry for static HTML and crawlers; browser updates are not a release gate.
  launchStartMs: null as number | null,
  launchEndMs: null as number | null,
} as const;

export function getPricingTier(countryCode?: string): PricingTier {
  if (!countryCode) return DEFAULT_PRICING_TIER;
  return COUNTRY_TO_TIER[countryCode.toUpperCase()] ?? FALLBACK_PRICING_TIER;
}

export function getPrice(
  phase: PricePhase,
  tier: PricingTier = DEFAULT_PRICING_TIER,
): string {
  return PRICING_TIERS[tier][phase];
}

export function getStructuredOffers(phase: PricePhase = "launch") {
  return Object.entries(PRICING_TIERS)
    .filter(([tier]) => tier !== "default")
    .map(([, prices]) => ({
      "@type": "Offer",
      price: prices.amounts[phase],
      priceCurrency: prices.currency,
      eligibleRegion: prices.regions,
    }));
}

export function getLaunchPhase(
  nowMs: number,
  startMs: number | null,
  endMs: number | null,
): LaunchPhase {
  if (
    startMs === null ||
    endMs === null ||
    !Number.isFinite(startMs) ||
    !Number.isFinite(endMs) ||
    !Number.isFinite(nowMs) ||
    startMs >= endMs ||
    nowMs < startMs
  )
    return "prelaunch";
  return nowMs < endMs ? "launch" : "regular";
}

export function getPricePhase(phase: LaunchPhase): PricePhase {
  return phase === "regular" ? "permanent" : "launch";
}

export function getLaunchDeadline(): string {
  if (
    PRICING.launchStartMs === null ||
    PRICING.launchEndMs === null ||
    !Number.isFinite(PRICING.launchStartMs) ||
    !Number.isFinite(PRICING.launchEndMs) ||
    PRICING.launchStartMs >= PRICING.launchEndMs
  )
    return "";
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long",
    timeStyle: "long",
    timeZone: "Europe/Helsinki",
  }).format(new Date(PRICING.launchEndMs));
}
