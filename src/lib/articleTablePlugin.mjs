// Artikkelien taulukot buildin aikana (Sätteri-markdownin hast-liitännäinen):
// 1. Jokainen taulukko kääritään ommeltuun korttiin
//    <div class="article-table-card"><div class="article-table-scroll">,
//    joka näkyy tyyliteltynä myös ilman JavaScriptiä. Sisempi kerros
//    vierittyy ilman reunaväliä, jotta paikallaan pysyvä ensimmäinen sarake
//    pysähtyy aivan reunaan. ArticleLayoutin skripti antaa vierittyvälle
//    osalle nimen ja näppäimistökohdistuksen.
// 2. Plan names use the site-wide Free and Pro labels. Other status words
//    get a status pill. Extra detail goes on the next line.
//      "Yes, with reading line" → [Yes] / with reading line
//    Muuten solu pysyy ennallaan. Markdown ei muutu.
// Käännöksiä varten tilasanat lisätään STATUS_WORDS-listaan.

/** Tilasanat ja niiden laji; pidempi ilmaus ennen lyhyempää */
export const STATUS_WORDS = [
  ["Not listed", "unknown"],
  ["Yes", "yes"],
  ["Free", "free"],
  ["Pro", "pro"],
  ["Paid", "paid"],
  ["No", "no"],
];

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const STATUS_PATTERN = new RegExp(
  `^(${STATUS_WORDS.map(([word]) => escapeRegExp(word)).join("|")})(?=$|[,;:])[,;:]?\\s*`,
);

const KIND_BY_WORD = new Map(STATUS_WORDS);

const isElement = (node, tagName) =>
  node?.type === "element" && (!tagName || node.tagName === tagName);

const el = (tagName, className, children) => ({
  type: "element",
  tagName,
  properties: className ? { className } : {},
  children,
});

/** Palauttaa solun uudet lapset, jos se alkaa tilasanalla; muuten null. */
export function statusCellChildren(children) {
  // Vain pelkkää tekstiä sisältävät solut, jotta linkit ja korostukset säilyvät
  if (!children.length || !children.every((child) => child.type === "text")) {
    return null;
  }
  const text = children
    .map((child) => child.value)
    .join("")
    .trim();
  const match = STATUS_PATTERN.exec(text);
  if (!match) return null;

  const word = match[1];
  const kind = KIND_BY_WORD.get(word);
  const rest = text.slice(match[0].length).trim();
  const pill = el(
    "span",
    [
      kind === "free" || kind === "pro" ? "plan-badge" : "status-pill",
      `is-${kind}`,
    ],
    [{ type: "text", value: word }],
  );
  return rest
    ? [pill, el("span", ["status-note"], [{ type: "text", value: rest }])]
    : [pill];
}

/** Käy taulukon rungon solut läpi ja palauttaa muutetut solut. */
const markStatusCells = (node, ctx) => {
  for (const child of node.children ?? []) {
    if (isElement(child, "td")) {
      const children = statusCellChildren(child.children);
      if (children) ctx.setField(child, "children", children);
    } else if (isElement(child) && child.tagName !== "thead") {
      markStatusCells(child, ctx);
    }
  }
};

/** Sätteri-käsittelijän hast-liitännäinen (astro.config.mjs → markdown.processor). */
export const articleTablePlugin = {
  name: "article-table",
  after(root, ctx) {
    let changed = false;
    const children = root.children.map((node) => {
      if (!isElement(node, "table")) return node;
      changed = true;
      markStatusCells(node, ctx);
      return el(
        "div",
        ["article-table-card"],
        [el("div", ["article-table-scroll"], [node])],
      );
    });
    if (changed) ctx.setField(root, "children", children);
  },
};
