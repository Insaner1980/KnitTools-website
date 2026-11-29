// Sivuston oikeat neuletyöt ja neulepinnat. Neulojan nimeä ei näytetä
// missään. Suunnittelija (ja ohjeen nimi, jos se tiedetään) lisätään kuvan
// pattern-kenttään, ja kuvateksti tai nimi ja vihje näyttävät ne.
//
// Tiedossa olevat suunnittelijat (saatu 29.11.2026):
// - tontut: Sarah Schira, julkaisunimi Imagined Landscapes
// - ankka: Cinthia Vallet (ei vielä sivulla)
// - kirkkaanvihreä raidallinen neuletakki (sweater-green): Anna Johanna
// - luonnonvalkoinen villapaita: Anna Johanna (ei vielä sivulla)
// Muilla töillä ei ole ulkopuolista suunnittelijaa.

import type { CategorySlug } from "./categories";
import type { Lang } from "../i18n/config";
import { useTranslations } from "../i18n/ui";

export interface KnitPattern {
  /** Ohjeen nimi, jos se tiedetään */
  name?: string;
  designer: string;
  /** Linkki ohjeeseen tai suunnittelijan sivulle */
  url?: string;
}

/** Tonttujen suunnittelija */
const SARAH_SCHIRA: KnitPattern = {
  designer: "Sarah Schira (Imagined Landscapes)",
  url: "https://www.ravelry.com/patterns/sources/imagined-landscapes",
};

export interface KnitImage {
  src: string;
  width: number;
  height: number;
  /** Englanninkielinen kuvaus alt-tekstiin */
  title: string;
  pattern?: KnitPattern;
}

const swatch = (id: string, title: string): KnitImage => ({
  src: `/media/knits/swatches/${id}.webp`,
  width: 360,
  height: 360,
  title,
});

/** Lähikuvat neulepinnoista, käytetään mallitilkkuina */
export const SWATCHES = {
  "heather-brown": swatch("heather-brown", "Heathered stockinette"),
  "heather-oat": swatch("heather-oat", "Oatmeal stockinette"),
  "tweed-dark": swatch("tweed-dark", "Dark tweed stockinette"),
  "tweed-mid": swatch("tweed-mid", "Grey tweed stockinette"),
  teal: swatch("teal", "Teal stockinette"),
  "green-stripe": swatch(
    "green-stripe",
    "Green stockinette with ochre stripes",
  ),
  "gray-purple": swatch("gray-purple", "Grey and lilac sock yarn"),
  "sunset-stripe": swatch("sunset-stripe", "Self-striping rust and pink"),
  "plum-border": swatch("plum-border", "Plum and gold colorwork border"),
  hearts: swatch("hearts", "Small hearts colorwork"),
  "gray-stripe": swatch("gray-stripe", "Grey self-striping stockinette"),
  "rose-check": swatch("rose-check", "Rose and lilac colorwork"),
  "speckle-green": swatch("speckle-green", "Speckled green stockinette"),
  "red-stripe": swatch("red-stripe", "Red and gold self-striping"),
  "fairisle-orange": swatch("fairisle-orange", "Orange and grey Fair Isle"),
  "gray-plain": swatch("gray-plain", "Grey stockinette"),
  "fairisle-band": swatch("fairisle-band", "Fair Isle band on grey"),
  grid: swatch("grid", "Grid colorwork"),
  dots: swatch("dots", "Polka dot colorwork"),
  "moss-stripe": swatch("moss-stripe", "Moss and brown self-striping"),
  "gray-garter": swatch("gray-garter", "Grey garter stitch"),
  "diagonal-rose": swatch("diagonal-rose", "Lilac and rose diagonal garter"),
  "ochre-garter": swatch("ochre-garter", "Ochre garter stitch"),
  "diagonal-navy": swatch("diagonal-navy", "Navy and yellow diagonal garter"),
  "navy-stripe": swatch("navy-stripe", "Navy and yellow garter stripes"),
  "gray-stripe-garter": swatch(
    "gray-stripe-garter",
    "Grey and cream garter stripes",
  ),
  "heather-garter": swatch("heather-garter", "Heathered garter stitch"),
} satisfies Record<string, KnitImage>;

export type SwatchId = keyof typeof SWATCHES;

const piece = (
  id: string,
  width: number,
  height: number,
  title: string,
  pattern?: KnitPattern,
): KnitImage => ({
  src: `/media/knits/items/${id}.webp`,
  width,
  height,
  title,
  pattern,
});

/** Valmiit työt läpinäkyvällä taustalla. "-cut"-kuvissa on käsin leikatun
    näköinen paperireunus (scripts/paper-cutout.py, lähdekuvat media-source/);
    tontuilla ei ole reunusta. */
export const KNITWORK = {
  beanies: piece("beanies-cut", 964, 763, "Three ribbed beanies"),
  "blanket-squares": piece(
    "blanket-squares-cut",
    725,
    984,
    "Patchwork blanket with motif squares",
  ),
  "blanket-mitered": piece(
    "blanket-mitered-cut",
    983,
    753,
    "Striped patchwork blanket",
  ),
  "sweater-green": piece(
    "sweater-green-cut",
    649,
    962,
    "Bright green striped cardigan",
    { designer: "Anna Johanna" },
  ),
  "sweater-blue": piece("sweater-blue-cut", 967, 659, "Blue striped sweater"),
  "shawl-colorblock": piece(
    "shawl-colorblock-cut",
    566,
    858,
    "Color-blocked shawl",
  ),
  basket: piece(
    "basket-cut",
    969,
    728,
    "Project basket with a sweater in progress",
  ),
  // Alatunnisteen tonttu: tässä vartalo, jalat ovat omina kuvinaan
  // (gnome-leg-left/right), jotta ne voivat heilua
  "gnome-striped": piece(
    "gnome-body",
    150,
    262,
    "Knitted gnome with a striped hat",
    SARAH_SCHIRA,
  ),
  // Hinnoittelun kupongit: yksi tonttu Freessä, lauma Prossa
  "gnome-teal": piece(
    "gnome-teal",
    150,
    420,
    "Gnome with a starry teal hat",
    SARAH_SCHIRA,
  ),
  "gnome-group": piece(
    "gnome-group",
    471,
    560,
    "A gathering of knitted gnomes",
    SARAH_SCHIRA,
  ),
} satisfies Record<string, KnitImage>;

export type KnitworkId = keyof typeof KNITWORK;

/** Artikkelin mallitilkku käännösavaimen (englanninkielinen slug) mukaan.
    Saman kategorian kortit saavat eri värisiä pintoja, eikä tilkku ole
    samaa sävyä kuin kategorian kortti. */
const ARTICLE_SWATCHES: Record<string, SwatchId> = {
  "at-the-same-time-knitting": "plum-border",
  "best-knitting-apps": "teal",
  "best-yarn-for-beginners": "speckle-green",
  "circular-vs-straight-vs-dpn": "sunset-stripe",
  "digital-vs-physical-row-counters": "navy-stripe",
  "essential-knitting-tools": "speckle-green",
  "fix-dropped-stitches": "tweed-dark",
  "free-knitting-calculators": "grid",
  "gauge-doesnt-match": "diagonal-navy",
  "gauge-swatch-step-by-step": "heather-brown",
  "how-many-stitches-to-cast-on": "navy-stripe",
  "how-much-yarn-do-i-need": "gray-stripe",
  "how-to-block-knitting": "diagonal-rose",
  "how-to-knit-hat": "fairisle-orange",
  "how-to-knit-socks": "hearts",
  "how-to-measure-knitting-gauge": "gray-plain",
  "how-to-read-knitting-pattern": "grid",
  "how-to-read-yarn-label": "red-stripe",
  "how-to-substitute-yarn": "moss-stripe",
  "identify-mystery-yarn": "tweed-mid",
  "increase-decrease-evenly": "rose-check",
  "join-new-ball-of-yarn": "gray-purple",
  "knit-first-scarf": "navy-stripe",
  "knitting-needle-materials": "ochre-garter",
  "knitting-pattern-repeats": "dots",
  "knitting-pattern-sizes-and-fit": "heather-oat",
  "needle-size-for-beginners": "gray-garter",
  "organize-knitting-projects": "fairisle-band",
  "pick-up-stitches": "gray-stripe",
  "seam-knitted-pieces": "rose-check",
  "track-knitting-time": "sunset-stripe",
  "track-rows-knitting": "green-stripe",
  "what-is-gauge-in-knitting": "teal",
  "why-knitting-curls": "gray-plain",
  "yarn-fibers-compared": "heather-garter",
  "yarn-for-blanket": "diagonal-rose",
  "yarn-for-sweater": "fairisle-band",
  "yarn-weight-substitution": "gray-stripe-garter",
};

/** Varatilkku, jos artikkelille ei ole omaa */
const CATEGORY_SWATCHES: Record<CategorySlug, SwatchId> = {
  "gauge-calculations": "heather-brown",
  yarn: "ochre-garter",
  needles: "gray-garter",
  techniques: "fairisle-band",
  "app-tools": "teal",
};

/** Artikkelikortin teipattu tilkku */
export function getArticleSwatch(
  translationKey: string,
  category: CategorySlug,
): KnitImage {
  return SWATCHES[
    ARTICLE_SWATCHES[translationKey] ?? CATEGORY_SWATCHES[category]
  ];
}

/** Artikkelit, joiden aiheeseen sopii valmis työ: se näytetään otsikko-osiossa
    mallitilkun sijaan */
const ARTICLE_PIECES: Record<string, KnitworkId> = {
  "how-to-knit-hat": "beanies",
  "yarn-for-blanket": "blanket-squares",
  "seam-knitted-pieces": "blanket-mitered",
  "yarn-for-sweater": "sweater-green",
  "knitting-pattern-sizes-and-fit": "sweater-blue",
  "how-to-block-knitting": "shawl-colorblock",
  "organize-knitting-projects": "basket",
};

/** Artikkelin otsikko-osion kuva: valmis työ tai mallitilkku */
export function getArticleHeaderImage(
  translationKey: string,
  category: CategorySlug,
): { image: KnitImage; kind: "piece" | "swatch" } {
  const pieceId = ARTICLE_PIECES[translationKey];
  return pieceId
    ? { image: KNITWORK[pieceId], kind: "piece" }
    : { image: getArticleSwatch(translationKey, category), kind: "swatch" };
}

export type ToolVariant =
  "rust" | "ochre" | "olive" | "teal" | "rose" | "brown";

/** Työkalusivun mallitilkku työkalun värin mukaan; pinta erottuu
    otsikko-osion väristä */
const TOOL_SWATCHES: Record<ToolVariant, SwatchId> = {
  rust: "heather-brown",
  ochre: "red-stripe",
  olive: "fairisle-band",
  teal: "dots",
  rose: "hearts",
  brown: "grid",
};

export function getToolSwatch(variant: ToolVariant): KnitImage {
  return SWATCHES[TOOL_SWATCHES[variant]];
}

/** Kuvan nimi ja ohjetiedot yhtenä tekstinä nimeksi ja hiiren vihjeeksi */
export function describeKnit(
  lang: Lang,
  label: string,
  image: KnitImage,
): string {
  const t = useTranslations(lang);
  const pattern = image.pattern;
  return [
    label,
    pattern?.name && `${t("knitPattern")}: ${pattern.name}`,
    pattern && `${t("knitDesignedBy")} ${pattern.designer}`,
  ]
    .filter(Boolean)
    .join(". ");
}
