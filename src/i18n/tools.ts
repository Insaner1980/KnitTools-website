import type { Lang } from "./config";
import { pathFor, routes } from "./routes";

export type ToolKey = keyof typeof routes.tool;

export const TOOL_ORDER: ToolKey[] = [
  "castOnCalculator",
  "yarnEstimator",
  "needleSizeChart",
  "yarnWeightChart",
  "knittingAbbreviations",
  "knittingSizeCharts",
];

const TOOL_LABELS: Record<Lang, Record<ToolKey, string>> = {
  en: {
    castOnCalculator: "Cast On Calculator",
    yarnEstimator: "Yarn Estimator",
    needleSizeChart: "Needle Size Chart",
    yarnWeightChart: "Yarn Weight Chart",
    knittingAbbreviations: "Knitting Abbreviations",
    knittingSizeCharts: "Knitting Size Charts",
  },
  fi: {
    castOnCalculator: "Silmukkalaskuri",
    yarnEstimator: "Langanmenekkilaskuri",
    needleSizeChart: "Puikkokoot",
    yarnWeightChart: "Lankavahvuudet",
    knittingAbbreviations: "Neulelyhenteet",
    knittingSizeCharts: "Neulekokotaulukot",
  },
  de: {
    castOnCalculator: "Maschenanschlag-Rechner",
    yarnEstimator: "Garnbedarfsrechner",
    needleSizeChart: "Nadelstärken-Tabelle",
    yarnWeightChart: "Garnstärken-Tabelle",
    knittingAbbreviations: "Strickabkürzungen",
    knittingSizeCharts: "Größentabellen fürs Stricken",
  },
  sv: {
    castOnCalculator: "Uppläggningskalkylator",
    yarnEstimator: "Garnåtgångskalkylator",
    needleSizeChart: "Stickstorlekar",
    yarnWeightChart: "Garntjocklekar",
    knittingAbbreviations: "Stickförkortningar",
    knittingSizeCharts: "Storlekstabeller för stickning",
  },
  no: {
    castOnCalculator: "Oppleggskalkulator",
    yarnEstimator: "Garnberegner",
    needleSizeChart: "Pinnestørrelser",
    yarnWeightChart: "Garntykkelser",
    knittingAbbreviations: "Strikkeforkortelser",
    knittingSizeCharts: "Størrelsestabeller for strikking",
  },
  fr: {
    castOnCalculator: "Calculateur de mailles à monter",
    yarnEstimator: "Estimateur de quantité de laine",
    needleSizeChart: "Tailles d'aiguilles",
    yarnWeightChart: "Épaisseurs de fil",
    knittingAbbreviations: "Abréviations tricot",
    knittingSizeCharts: "Tableaux de tailles tricot",
  },
  nl: {
    castOnCalculator: "Opzetcalculator",
    yarnEstimator: "Garenberekenaar",
    needleSizeChart: "Naalddiktes",
    yarnWeightChart: "Garendiktes",
    knittingAbbreviations: "Breiafkortingen",
    knittingSizeCharts: "Maattabellen voor breien",
  },
  da: {
    castOnCalculator: "Opslagsberegner",
    yarnEstimator: "Garnberegner",
    needleSizeChart: "Pindestørrelser",
    yarnWeightChart: "Garntykkelser",
    knittingAbbreviations: "Strikkeforkortelser",
    knittingSizeCharts: "Størrelsestabeller til strik",
  },
  ko: {
    castOnCalculator: "시작 코 계산기",
    yarnEstimator: "실 소요량 비교",
    needleSizeChart: "대바늘 호수 비교표",
    yarnWeightChart: "실 굵기 비교표",
    knittingAbbreviations: "대바늘뜨기 약어",
    knittingSizeCharts: "뜨개 사이즈표",
  },
  es: {
    castOnCalculator: "Calculadora de montaje",
    yarnEstimator: "Cantidad de hilo",
    needleSizeChart: "Equivalencias de agujas",
    yarnWeightChart: "Grosores de hilo",
    knittingAbbreviations: "Abreviaturas de punto",
    knittingSizeCharts: "Tablas de medidas",
  },
  it: {
    castOnCalculator: "Calcolo delle maglie da avviare",
    yarnEstimator: "Quantità di filato",
    needleSizeChart: "Misure dei ferri",
    yarnWeightChart: "Spessore dei filati",
    knittingAbbreviations: "Abbreviazioni della maglia",
    knittingSizeCharts: "Tabelle delle misure",
  },
  "pt-BR": {
    castOnCalculator: "Calculadora de montagem",
    yarnEstimator: "Quantidade de fio",
    needleSizeChart: "Tamanhos de agulhas",
    yarnWeightChart: "Espessura dos fios",
    knittingAbbreviations: "Abreviaturas de tricô",
    knittingSizeCharts: "Tabelas de medidas",
  },
  pt: {
    castOnCalculator: "Calculadora de montagem",
    yarnEstimator: "Quantidade de fio",
    needleSizeChart: "Números de agulhas",
    yarnWeightChart: "Espessura dos fios",
    knittingAbbreviations: "Abreviaturas de tricot",
    knittingSizeCharts: "Tabelas de medidas",
  },
  ja: {
    castOnCalculator: "作り目の計算",
    yarnEstimator: "毛糸の使用量の目安",
    needleSizeChart: "棒針の号数と太さの対応表",
    yarnWeightChart: "毛糸の太さの比較表",
    knittingAbbreviations: "棒針編みの略語",
    knittingSizeCharts: "サイズ表",
  },
};

export function getToolsIndexPath(lang: Lang): string {
  return pathFor(routes.toolsIndex, lang);
}

export function getToolLinks(lang: Lang) {
  return TOOL_ORDER.filter((tool) => lang in routes.tool[tool]).map((tool) => ({
    key: tool,
    label: TOOL_LABELS[lang][tool],
    href: pathFor(routes.tool[tool], lang),
  }));
}

export function toolRouteToRestSlug(
  toolsIndexPath: string,
  toolPath: string,
): string | undefined {
  const slug = toolPath.slice(toolsIndexPath.length).replace(/\/$/, "");
  return slug === "" ? undefined : slug;
}
