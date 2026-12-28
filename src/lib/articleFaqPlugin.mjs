// Muuntaa artikkelin FAQ-osion (Sätteri-markdownin hast-liitännäinen) (## FAQ tai "Common questions" ‑otsikko)
// avautuviksi kysymyksiksi buildin aikana. Markdown ja teksti pysyvät samoina;
// vain HTML-rakenne muuttuu: <section class="article-faq faq-block"> ja
// jokaisesta kysymyksestä <details><summary>…</summary>vastaus</details>.
//
// Tunnistetut kirjoitustavat:
//   **Kysymys?**↵Vastaus samassa kappaleessa
//   **Kysymys?**  (oma kappale)  ja vastaus seuraavassa kappaleessa
//   **Toteamus kysymyksenä.**↵Vastaus  (piste, vastaus seuraavalla rivillä)
// Kaksoispisteeseen päättyvät lihavoinnit ("**Otsikko:** teksti") ovat
// tavallista tekstiä. Osio muunnetaan vain, jos siinä on vähintään kaksi
// kysymystä. Viimeisen kysymyksen jälkeiset lisäkappaleet (esim. lähteet)
// jäävät listan alle näkyviin.

const FAQ_HEADING =
  /^(faq|(a few )?common questions|quelques questions courantes|よくある質問|자주 묻는 질문|preguntas frecuentes|domande frequenti|perguntas frequentes)$/i;

const isElement = (node, tagName) =>
  node?.type === "element" && (!tagName || node.tagName === tagName);

const isBlank = (node) => node.type === "text" && !node.value.trim();

const textOf = (node) =>
  node.type === "text"
    ? node.value
    : (node.children ?? []).map(textOf).join("");

const el = (tagName, className, children) => ({
  type: "element",
  tagName,
  properties: className ? { className } : {},
  children,
});

/** Palauttaa kysymyksen ja samassa kappaleessa olevan vastauksen, tai null. */
const splitQuestion = (node) => {
  if (!isElement(node, "p")) return null;
  const children = node.children.filter((child, i) => i > 0 || !isBlank(child));
  const [first, ...rest] = children;
  if (!isElement(first, "strong")) return null;

  const question = textOf(first).trim();
  const restText = rest.map(textOf).join("");
  const onNextLine = restText.trim() === "" || /^\s*\n/.test(restText);
  const isQuestion =
    /[?？]$/.test(question) || (question.endsWith(".") && onNextLine);
  if (!isQuestion) return null;

  // Vastauksen alussa oleva rivinvaihto tai välilyönti pois
  const answer = [...rest];
  while (answer.length && (isBlank(answer[0]) || isElement(answer[0], "br"))) {
    answer.shift();
  }
  if (answer[0]?.type === "text") {
    answer[0] = { ...answer[0], value: answer[0].value.replace(/^\s+/, "") };
  }
  return {
    question: first.children,
    answer: answer.length ? [el("p", null, answer)] : [],
  };
};

/** Muuntaa FAQ-osiot; palauttaa uuden lapsilistan tai null, jos muutettavaa ei ole. */
export function transformFaqSections(input) {
  const nodes = [...input];
  let changed = false;
  for (let i = 0; i < nodes.length; i++) {
    const heading = nodes[i];
    if (!isElement(heading, "h2") || !FAQ_HEADING.test(textOf(heading).trim()))
      continue;

    let end = i + 1;
    while (
      end < nodes.length &&
      !(isElement(nodes[end]) && /^h[12]$/.test(nodes[end].tagName))
    ) {
      end++;
    }

    const intro = [];
    const items = [];
    for (const node of nodes.slice(i + 1, end)) {
      if (isBlank(node)) continue;
      const split = splitQuestion(node);
      if (split) items.push(split);
      else if (items.length) items.at(-1).answer.push(node);
      else intro.push(node);
    }
    if (items.length < 2) continue;

    // Viimeisen kysymyksen vastaus on sen oma kappale; muut kappaleet listan alle
    const last = items.at(-1);
    const outro = last.answer.length > 1 ? last.answer.splice(1) : [];

    const section = el(
      "section",
      ["article-faq", "faq-block"],
      [
        heading,
        ...intro,
        el(
          "div",
          ["faq"],
          items.map((item) =>
            el("details", null, [
              el("summary", null, item.question),
              el("div", ["faq-answer"], item.answer),
            ]),
          ),
        ),
        ...outro,
      ],
    );
    nodes.splice(i, end - i, section);
    changed = true;
  }
  return changed ? nodes : null;
}

/** Sätteri-käsittelijän hast-liitännäinen (astro.config.mjs → markdown.processor). */
export const articleFaqPlugin = {
  name: "article-faq",
  after(root, ctx) {
    const children = transformFaqSections(root.children);
    if (children) ctx.setField(root, "children", children);
  },
};
