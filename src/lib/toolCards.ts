import type { ToolKey } from "../i18n/tools";

/** Ohjekorttien kuvat (public/media/home/card-*.webp) ja ensimmäisen viivan
 *  korkeus kuvasta mitattuna. Kuvaus asettuu juuri viivan yläpuolelle. */
export const TOOL_CARDS: Record<ToolKey, { image: string; line: string }> = {
  castOnCalculator: { image: "/media/home/card-cast-on.webp", line: "65.6%" },
  yarnEstimator: {
    image: "/media/home/card-yarn-estimator.webp",
    line: "65.7%",
  },
  yarnWeightChart: {
    image: "/media/home/card-yarn-weight.webp",
    line: "68.4%",
  },
  needleSizeChart: {
    image: "/media/home/card-needle-size.webp",
    line: "65.8%",
  },
  knittingSizeCharts: {
    image: "/media/home/card-size-charts.webp",
    line: "65.7%",
  },
  knittingAbbreviations: {
    image: "/media/home/card-abbreviations.webp",
    line: "66.5%",
  },
};
