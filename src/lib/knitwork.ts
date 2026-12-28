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
  localizedTitles?: Partial<Record<Lang, string>>;
  pattern?: KnitPattern;
}

const swatch = (
  id: string,
  title: string,
  localizedTitles?: KnitImage["localizedTitles"],
): KnitImage => ({
  src: `/media/knits/swatches/${id}.webp`,
  width: 360,
  height: 360,
  title,
  localizedTitles,
});

/** Lähikuvat neulepinnoista, käytetään mallitilkkuina */
export const SWATCHES = {
  "heather-brown": swatch("heather-brown", "Heathered stockinette", {
    ko: "색이 섞인 실로 뜬 메리야스뜨기 스와치",
    es: "Muestra de punto jersey con hilo jaspeado",
    it: "Campione a maglia rasata in filato mélange",
    "pt-BR": "Amostra em ponto meia com fio mesclado",
    pt: "Amostra em ponto jersey com fio matizado",
    ja: "杢糸で編んだメリヤス編みのスワッチ",
  }),
  "heather-oat": swatch("heather-oat", "Oatmeal stockinette", {
    ko: "연베이지에 갈색이 섞인 메리야스뜨기 스와치",
    es: "Punto jersey en beige claro jaspeado de marrón",
    it: "Maglia rasata beige chiaro screziata di marrone",
    "pt-BR": "Ponto meia bege claro com marrom",
    pt: "Ponto jersey bege claro com castanho",
    ja: "薄いベージュに茶色が混じる杢糸で編んだメリヤス編みのスワッチ",
  }),
  "tweed-dark": swatch("tweed-dark", "Dark tweed stockinette", {
    ko: "진회색 트위드 실로 뜬 메리야스뜨기 스와치",
    es: "Punto jersey con tweed gris oscuro",
    it: "Maglia rasata in tweed grigio scuro",
    "pt-BR": "Ponto meia em tweed cinza-escuro",
    pt: "Ponto jersey em tweed cinzento-escuro",
    ja: "濃いグレーのツイード糸で編んだメリヤス編みのスワッチ",
  }),
  "tweed-mid": swatch("tweed-mid", "Grey tweed stockinette", {
    ko: "회색 트위드 실로 뜬 메리야스뜨기 스와치",
    es: "Punto jersey en tweed gris",
    it: "Maglia rasata in tweed grigio",
    "pt-BR": "Ponto meia em tweed cinza",
    pt: "Ponto jersey em tweed cinzento",
    ja: "グレーのツイード糸で編んだメリヤス編みのスワッチ",
  }),
  teal: swatch("teal", "Teal stockinette", {
    ko: "청록색 메리야스뜨기 스와치",
    es: "Punto jersey verde azulado",
    it: "Maglia rasata verde petrolio",
    "pt-BR": "Ponto meia verde-azulado",
    pt: "Ponto jersey verde-azulado",
    ja: "青緑色のメリヤス編みのスワッチ",
  }),
  "green-stripe": swatch(
    "green-stripe",
    "Green stockinette with ochre stripes",
    {
      ko: "초록 바탕에 가는 황토색 줄이 있는 메리야스뜨기 스와치",
      es: "Punto jersey verde con rayas finas de color ocre",
      it: "Maglia rasata verde a righe sottili ocra",
      "pt-BR": "Ponto meia verde com listras finas em ocre",
      pt: "Ponto jersey verde com riscas finas em ocre",
      ja: "緑の地に黄土色の細いしまが入ったメリヤス編みのスワッチ",
    },
  ),
  "gray-purple": swatch("gray-purple", "Grey and lilac sock yarn", {
    ko: "회색과 연보라색 줄무늬 메리야스뜨기 스와치",
    es: "Punto jersey a rayas grises y lilas",
    it: "Maglia rasata a righe grigie e lilla",
    "pt-BR": "Ponto meia com listras em cinza e lilás",
    pt: "Ponto jersey com riscas cinzentas e lilás",
    ja: "グレーと薄紫のしま模様のメリヤス編みのスワッチ",
  }),
  "sunset-stripe": swatch("sunset-stripe", "Self-striping rust and pink", {
    ko: "적갈색과 분홍색, 흰색 줄무늬 스와치",
    es: "Rayas rojizas, rosas y blancas a punto jersey",
    it: "Maglia rasata a righe ruggine, rosa e bianche",
    "pt-BR": "Ponto meia com listras em ferrugem, rosa e branco",
    pt: "Ponto jersey com riscas em tons de ferrugem, rosa e branco",
    ja: "赤茶、ピンク、白のしま模様のメリヤス編みのスワッチ",
  }),
  "plum-border": swatch("plum-border", "Plum and gold colorwork border", {
    ko: "연회색 바탕에 자주색과 노란색 무늬를 넣은 스와치",
    es: "Motivos granates y amarillos sobre gris claro",
    it: "Motivi bordeaux e gialli su grigio chiaro",
    "pt-BR": "Motivos grená e amarelos sobre cinza-claro",
    pt: "Motivos grená e amarelos sobre cinzento-claro",
    ja: "薄いグレーの地に赤紫と黄色の模様を編み込んだスワッチ",
  }),
  hearts: swatch("hearts", "Small hearts colorwork", {
    ko: "연회색 바탕에 자주색 하트가 있는 스와치",
    es: "Corazones granates sobre gris claro",
    it: "Cuoricini bordeaux su grigio chiaro",
    "pt-BR": "Corações grená em fundo cinza-claro",
    pt: "Corações grená em fundo cinzento-claro",
    ja: "薄いグレーの地に赤紫の小さなハートを編み込んだスワッチ",
  }),
  "gray-stripe": swatch("gray-stripe", "Grey self-striping stockinette", {
    ko: "진회색과 연회색 줄무늬 스와치",
    es: "Punto jersey a rayas de dos tonos de gris",
    it: "Maglia rasata a righe in due toni di grigio",
    "pt-BR": "Listras em dois tons de cinza",
    pt: "Riscas em dois tons de cinzento",
    ja: "濃いグレーと薄いグレーのしま模様のメリヤス編みのスワッチ",
  }),
  "rose-check": swatch("rose-check", "Rose and lilac colorwork", {
    ko: "흰 바탕에 분홍과 연보라로 체크무늬를 넣은 스와치",
    es: "Cuadros rosas y lilas sobre fondo blanco",
    it: "Scacchi rosa e lilla su fondo bianco",
    "pt-BR": "Xadrez rosa e lilás sobre fundo branco",
    pt: "Xadrez rosa e lilás sobre fundo branco",
    ja: "白地にピンクや薄紫の糸で市松模様を編み込んだスワッチ",
  }),
  "speckle-green": swatch("speckle-green", "Speckled green stockinette", {
    ko: "연녹색에 연두색과 파란색 점이 있는 스와치",
    es: "Punto jersey verde claro con motas lima y azules",
    it: "Verde chiaro con puntini verde lime e blu",
    "pt-BR": "Verde-claro com pintas verde-lima e azuis",
    pt: "Verde-claro com pintas verde-lima e azuis",
    ja: "淡い緑に黄緑や青の斑点が入ったメリヤス編みのスワッチ",
  }),
  "red-stripe": swatch("red-stripe", "Red and gold self-striping", {
    ko: "색이 바뀌는 실로 뜬 빨강과 금색 줄무늬 스와치",
    es: "Rayas rojas y doradas en hilo multicolor",
    it: "Righe rosse e dorate in filato multicolore",
    "pt-BR": "Listras vermelhas e douradas em fio multicolorido",
    pt: "Riscas vermelhas e douradas em fio multicolorido",
    ja: "段染め糸で編んだ赤と金色のしま模様のスワッチ",
  }),
  "fairisle-orange": swatch("fairisle-orange", "Orange and grey Fair Isle", {
    ko: "주황색과 회색, 검은색 배색 스와치",
    es: "Motivo en naranja, gris y negro",
    it: "Motivo arancione, grigio e nero",
    "pt-BR": "Desenho em laranja, cinza e preto",
    pt: "Desenho em laranja, cinzento e preto",
    ja: "オレンジとグレーと黒の糸で模様を編み込んだスワッチ",
  }),
  "gray-plain": swatch("gray-plain", "Grey stockinette", {
    ko: "회색 메리야스뜨기 스와치",
    es: "Punto jersey gris",
    it: "Maglia rasata grigia",
    "pt-BR": "Ponto meia cinza",
    pt: "Ponto jersey cinzento",
    ja: "グレーのメリヤス編みのスワッチ",
  }),
  "fairisle-band": swatch("fairisle-band", "Fair Isle band on grey", {
    ko: "회색 바탕에 주황색과 검은색 무늬를 뜬 스와치",
    es: "Motivo naranja y negro sobre gris",
    it: "Motivo arancione e nero su fondo grigio",
    "pt-BR": "Motivo laranja e preto sobre fundo cinza",
    pt: "Motivo laranja e preto sobre fundo cinzento",
    ja: "グレーの地にオレンジと黒の模様を編み込んだスワッチ",
  }),
  grid: swatch("grid", "Grid colorwork", {
    ko: "연회색 바탕에 진회색 격자무늬가 있는 스와치",
    es: "Cuadrícula gris oscuro sobre gris claro",
    it: "Reticolo grigio scuro su grigio chiaro",
    "pt-BR": "Quadriculado cinza-escuro sobre fundo cinza-claro",
    pt: "Quadriculado cinzento-escuro sobre fundo cinzento-claro",
    ja: "薄いグレーの地に濃いグレーの格子模様を編み込んだスワッチ",
  }),
  dots: swatch("dots", "Polka dot colorwork", {
    ko: "진회색 바탕에 흰 물방울무늬를 넣은 스와치",
    es: "Lunares blancos sobre gris oscuro",
    it: "Pois bianchi su grigio scuro",
    "pt-BR": "Bolinhas brancas sobre cinza-escuro",
    pt: "Bolinhas brancas sobre cinzento-escuro",
    ja: "濃いグレーの地に白い水玉を編み込んだスワッチ",
  }),
  "moss-stripe": swatch("moss-stripe", "Moss and brown self-striping", {
    ko: "초록색과 갈색, 흰색 줄무늬 스와치",
    es: "Punto jersey a rayas verdes, marrones y blancas",
    it: "Maglia rasata a righe verdi, marroni e bianche",
    "pt-BR": "Listras verdes, marrons e brancas",
    pt: "Riscas verdes, castanhas e brancas",
    ja: "緑、茶色、白のしま模様のメリヤス編みのスワッチ",
  }),
  "gray-garter": swatch("gray-garter", "Grey garter stitch", {
    ko: "회색 가터뜨기 스와치",
    es: "Punto bobo gris",
    it: "Punto legaccio grigio",
    "pt-BR": "Cordões de tricô em cinza",
    pt: "Ponto mousse cinzento",
    ja: "グレーのガーター編みのスワッチ",
  }),
  "diagonal-rose": swatch("diagonal-rose", "Lilac and rose diagonal garter", {
    ko: "연보라색과 분홍색 사선 줄무늬 가터뜨기 스와치",
    es: "Punto bobo con rayas diagonales lilas y rosas",
    it: "Legaccio a righe diagonali lilla e rosa",
    "pt-BR": "Cordões de tricô com listras diagonais lilás e rosa",
    pt: "Ponto mousse com riscas diagonais lilás e rosa",
    ja: "薄紫とピンクのしまが斜めに走るガーター編みのスワッチ",
  }),
  "ochre-garter": swatch("ochre-garter", "Ochre garter stitch", {
    ko: "황토색 가터뜨기 스와치",
    es: "Punto bobo ocre",
    it: "Punto legaccio ocra",
    "pt-BR": "Cordões de tricô em ocre",
    pt: "Ponto mousse em ocre",
    ja: "黄土色のガーター編みのスワッチ",
  }),
  "diagonal-navy": swatch("diagonal-navy", "Navy and yellow diagonal garter", {
    ko: "남색과 노란색 사선 줄무늬 가터뜨기 스와치",
    es: "Punto bobo con rayas diagonales en azul marino y amarillo",
    it: "Legaccio a righe diagonali blu scuro e gialle",
    "pt-BR": "Cordões de tricô com listras diagonais em azul-marinho e amarelo",
    pt: "Ponto mousse com riscas diagonais em azul-marinho e amarelo",
    ja: "紺と黄色のしま模様が斜めに入ったガーター編みのスワッチ",
  }),
  "navy-stripe": swatch("navy-stripe", "Navy and yellow garter stripes", {
    ko: "남색과 노란색 줄무늬 가터뜨기 스와치",
    es: "Punto bobo con rayas en azul marino y amarillo",
    it: "Legaccio a righe blu scuro e gialle",
    "pt-BR": "Cordões de tricô com listras em azul-marinho e amarelo",
    pt: "Ponto mousse com riscas em azul-marinho e amarelo",
    ja: "紺と黄色のしま模様のガーター編みのスワッチ",
  }),
  "gray-stripe-garter": swatch(
    "gray-stripe-garter",
    "Grey and cream garter stripes",
    {
      ko: "회색과 아이보리색 줄무늬 가터뜨기 스와치",
      es: "Punto bobo a rayas grises y crudas",
      it: "Legaccio a righe grigie ed écru",
      "pt-BR": "Cordões de tricô com listras em cinza e cru",
      pt: "Ponto mousse com riscas em cinzento e cru",
      ja: "グレーと生成りのしま模様のガーター編みのスワッチ",
    },
  ),
  "heather-garter": swatch("heather-garter", "Heathered garter stitch", {
    ko: "여러 톤의 회색 실로 뜬 가터뜨기 스와치",
    es: "Punto bobo en tonos grises",
    it: "Legaccio in filato grigio sfumato",
    "pt-BR": "Cordões de tricô em tons de cinza",
    pt: "Ponto mousse em tons de cinzento",
    ja: "濃淡のあるグレーの糸で編んだガーター編みのスワッチ",
  }),
} satisfies Record<string, KnitImage>;

export type SwatchId = keyof typeof SWATCHES;

const piece = (
  id: string,
  width: number,
  height: number,
  title: string,
  pattern?: KnitPattern,
  localizedTitles?: KnitImage["localizedTitles"],
): KnitImage => ({
  src: `/media/knits/items/${id}.webp`,
  width,
  height,
  title,
  pattern,
  localizedTitles,
});

/** Valmiit työt läpinäkyvällä taustalla. "-cut"-kuvissa on käsin leikatun
    näköinen paperireunus (scripts/paper-cutout.py, lähdekuvat media-source/);
    tontuilla ei ole reunusta. */
export const KNITWORK = {
  beanies: piece("beanies-cut", 964, 763, "Three ribbed beanies", undefined, {
    ko: "밑단을 접어 올린 자주색, 주황색, 청록색 고무뜨기 모자 세 개",
    es: "Tres gorros de punto elástico con el borde doblado, en granate, naranja y verde azulado",
    it: "Tre berretti a coste con risvolto, uno bordeaux, uno arancione e uno verde petrolio",
    "pt-BR":
      "Três gorros em ponto de barra com a borda dobrada, em bordô, laranja e verde-azulado",
    pt: "Três gorros em canelado com o cós dobrado, em bordô, laranja e verde-azulado",
    ja: "かぶり口を折り返したゴム編みのニット帽。えんじ、オレンジ、青緑の3つが重なっている",
  }),
  "blanket-squares": piece(
    "blanket-squares-cut",
    725,
    984,
    "Patchwork blanket with motif squares",
    undefined,
    {
      ko: "작은 그림을 넣은 여러 색의 정사각형을 이어 만든 담요",
      es: "Manta de cuadrados de colores con pequeños dibujos",
      it: "Coperta a quadrati colorati con piccoli disegni",
      "pt-BR": "Manta de quadrados coloridos com pequenos desenhos",
      pt: "Manta de quadrados coloridos com pequenos desenhos",
      ja: "小さな絵柄を編み込んだ色とりどりの四角をつないだブランケット",
    },
  ),
  "blanket-mitered": piece(
    "blanket-mitered-cut",
    983,
    753,
    "Striped patchwork blanket",
    undefined,
    {
      ko: "단색과 줄무늬 조각을 이어 만든 알록달록한 담요",
      es: "Manta de piezas lisas y a rayas de varios colores",
      it: "Coperta a riquadri multicolori a righe e in tinta unita",
      "pt-BR": "Manta colorida com blocos lisos e listrados",
      pt: "Manta colorida com blocos lisos e às riscas",
      ja: "無地としま模様の編み地をつないだ色とりどりのブランケット",
    },
  ),
  "sweater-green": piece(
    "sweater-green-cut",
    649,
    962,
    "Bright green striped cardigan",
    { designer: "Anna Johanna" },
    {
      ko: "짙고 옅은 초록색 줄무늬가 있는 긴팔 카디건",
      es: "Cárdigan de manga larga a rayas en tonos verdes",
      it: "Cardigan a maniche lunghe a righe nei toni del verde",
      "pt-BR": "Cardigã de manga longa com listras em tons de verde",
      pt: "Casaco de manga comprida às riscas em tons de verde",
      ja: "濃淡の違う緑の糸でしま模様を編んだ長袖のカーディガン",
    },
  ),
  "sweater-blue": piece(
    "sweater-blue-cut",
    967,
    659,
    "Blue striped sweater",
    undefined,
    {
      ko: "흰 줄무늬가 들어간 하늘색 스웨터",
      es: "Jersey azul claro con rayas blancas",
      it: "Maglione azzurro a righe bianche",
      "pt-BR": "Suéter azul-claro com listras brancas",
      pt: "Camisola azul-clara com riscas brancas",
      ja: "淡いブルーの地に白いしま模様の入ったセーター",
    },
  ),
  "shawl-colorblock": piece(
    "shawl-colorblock-cut",
    566,
    858,
    "Color-blocked shawl",
    undefined,
    {
      ko: "회색과 연두색 바탕에 보라색과 주황색 줄무늬를 넣은 숄",
      es: "Chal gris y verde lima con rayas moradas y naranjas",
      it: "Scialle grigio e verde lime con righe viola e arancioni",
      "pt-BR": "Xale cinza e verde-lima com listras roxas e laranja",
      pt: "Xaile cinzento e verde-lima com riscas roxas e cor de laranja",
      ja: "グレーと黄緑の無地に紫やオレンジのしま模様を組み合わせたショール",
    },
  ),
  basket: piece(
    "basket-cut",
    969,
    728,
    "Project basket with a sweater in progress",
    undefined,
    {
      ko: "실뭉치와 대바늘, 줄자와 뜨다 만 가터뜨기 편물이 든 바구니",
      es: "Cesta con ovillos, agujas, cinta métrica y una labor a medio tejer en punto bobo",
      it: "Cesto con gomitoli, ferri, metro a nastro e un lavoro a legaccio da finire",
      "pt-BR":
        "Cesta com novelos, agulhas, fita métrica e uma peça em cordões de tricô em andamento",
      pt: "Cesto com novelos, agulhas, fita métrica e um trabalho em ponto mousse por acabar",
      ja: "毛糸玉、編み針、メジャーと編みかけのガーター編みを入れたかご",
    },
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
    pattern?.name &&
      `${t("knitPattern")}${lang === "ja" ? "：" : ": "}${pattern.name}`,
    pattern && `${t("knitDesignedBy")} ${pattern.designer}`,
  ]
    .filter(Boolean)
    .join(lang === "ja" ? "。" : ". ");
}
