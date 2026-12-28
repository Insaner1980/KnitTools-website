import type { Lang } from "../i18n/config";

export type CategorySlug =
  "gauge-calculations" | "yarn" | "needles" | "techniques" | "app-tools";

export const CATEGORY_ORDER: CategorySlug[] = [
  "gauge-calculations",
  "yarn",
  "needles",
  "techniques",
  "app-tools",
];

export const CATEGORY_LABELS: Record<CategorySlug, string> = {
  "gauge-calculations": "Gauge & Calculations",
  yarn: "Yarn",
  needles: "Needles",
  techniques: "Techniques",
  "app-tools": "App & Tools",
};

export const CATEGORY_LABELS_FI: Record<CategorySlug, string> = {
  "gauge-calculations": "Neuletiheys ja laskurit",
  yarn: "Langat",
  needles: "Puikot",
  techniques: "Tekniikat",
  "app-tools": "Sovellus ja työkalut",
};

export const CATEGORY_LABELS_DE: Record<CategorySlug, string> = {
  "gauge-calculations": "Maschenprobe und Rechner",
  yarn: "Garn",
  needles: "Nadeln",
  techniques: "Techniken",
  "app-tools": "App und Tools",
};

export const CATEGORY_LABELS_SV: Record<CategorySlug, string> = {
  "gauge-calculations": "Stickfasthet och beräkningar",
  yarn: "Garn",
  needles: "Stickor",
  techniques: "Tekniker",
  "app-tools": "App och verktyg",
};

export const CATEGORY_LABELS_NO: Record<CategorySlug, string> = {
  "gauge-calculations": "Strikkefasthet og beregninger",
  yarn: "Garn",
  needles: "Pinner",
  techniques: "Teknikker",
  "app-tools": "App og verktøy",
};

export const CATEGORY_LABELS_FR: Record<CategorySlug, string> = {
  "gauge-calculations": "Échantillon et calculs",
  yarn: "Fils et laine",
  needles: "Aiguilles",
  techniques: "Techniques",
  "app-tools": "Application et outils",
};

export const CATEGORY_LABELS_NL: Record<CategorySlug, string> = {
  "gauge-calculations": "Stekenverhouding en berekeningen",
  yarn: "Garen",
  needles: "Breinaalden",
  techniques: "Technieken",
  "app-tools": "App en tools",
};

export const CATEGORY_LABELS_DA: Record<CategorySlug, string> = {
  "gauge-calculations": "Strikkefasthed og beregninger",
  yarn: "Garn",
  needles: "Strikkepinde",
  techniques: "Teknikker",
  "app-tools": "App og værktøjer",
};

export const CATEGORY_COLORS: Record<CategorySlug, string> = {
  "gauge-calculations": "variant-rust",
  yarn: "variant-ochre",
  needles: "variant-teal",
  techniques: "variant-olive",
  "app-tools": "variant-brown",
};

export const CATEGORY_DESCRIPTIONS: Record<CategorySlug, string> = {
  "gauge-calculations":
    "Guides to measuring stitch and row gauge, knitting swatches, calculating cast-on counts, and spacing increases and decreases, with worked examples.",
  yarn: "Choosing yarn, substituting it, reading labels, and estimating how much a project may need.",
  needles:
    "Materials, sizes, and types of knitting needles. What to buy and when each one is the right tool.",
  techniques:
    "Step-by-step technique guides. Fixing mistakes, finishing details, and project walk-throughs from cast on to bind off.",
  "app-tools":
    "Apps, calculators, and physical tools that make tracking, planning, and organizing knitting projects easier.",
};

export const CATEGORY_DESCRIPTIONS_FI: Record<CategorySlug, string> = {
  "gauge-calculations":
    "Artikkelit neuletiheydestä, mallitilkuista ja silmukkamäärien laskemisesta. Opettele mittaamaan tiheys ja jakamaan lisäykset ja kavennukset.",
  yarn: "Langan valinta, korvaaminen, vyötteen lukeminen ja menekin arviointi silloin kun ohjeen numerot eivät yksin riitä.",
  needles:
    "Puikkokoot, materiaalit ja puikkotyypit. Mitä kannattaa ostaa ja milloin mikäkin puikko tuntuu oikealta työssä.",
  techniques:
    "Käytännön tekniikkaohjeita. Virheiden korjaamista, viimeistelyä ja ohjeiden lukemista luomisesta päättelyyn.",
  "app-tools":
    "Sovellukset, laskurit ja apuvälineet, joilla neuleprojekteja on helpompi seurata ja suunnitella.",
};

export const CATEGORY_DESCRIPTIONS_DE: Record<CategorySlug, string> = {
  "gauge-calculations":
    "Anleitungen zum Stricken und Messen der Maschenprobe, Berechnen der Anschlagszahl und Verteilen von Zu- und Abnahmen, mit Rechenbeispielen.",
  yarn: "Garn auswählen, ersetzen, Banderolen lesen und einschätzen, wie viel Garn ein Projekt wirklich braucht.",
  needles:
    "Nadelstärken, Materialien und Nadeltypen. Was sinnvoll ist und wann welche Nadel zum Projekt passt.",
  techniques:
    "Praktische Technik-Anleitungen. Fehler beheben, sauber fertigstellen und Strickanleitungen von Anschlag bis Abketten lesen.",
  "app-tools":
    "Apps, Rechner und Hilfsmittel, mit denen sich Strickprojekte leichter planen, verfolgen und organisieren lassen.",
};

export const CATEGORY_DESCRIPTIONS_SV: Record<CategorySlug, string> = {
  "gauge-calculations":
    "Guider till stickfasthet, provlappar och maskantal. Lär dig mäta, beräkna uppläggningen och fördela ökningar och minskningar med räkneexempel.",
  yarn: "Att välja garn, byta garn, läsa banderoller och uppskatta garnåtgången till ett projekt.",
  needles:
    "Stickstorlekar, material och typer av stickor. Vad som är värt att köpa och när varje sort passar bäst.",
  techniques:
    "Praktiska teknikguider steg för steg. Fixa misstag, avsluta snyggt och ta dig genom projekt från uppläggning till avmaskning.",
  "app-tools":
    "Appar, kalkylatorer och hjälpmedel som gör det lättare att följa, planera och hålla ordning på stickprojekt.",
};

export const CATEGORY_DESCRIPTIONS_NO: Record<CategorySlug, string> = {
  "gauge-calculations":
    "Guider om strikkefasthet, prøvelapper og maskeantall. Lær å måle, beregne oppleggstall og fordele økninger og fellinger med regneeksempler.",
  yarn: "Valg av garn, garnbytte, garnetiketter og anslag på garnmengden til et prosjekt.",
  needles:
    "Pinnestørrelser, materialer og typer strikkepinner. Hva som er verdt å kjøpe, og når hver type passer best.",
  techniques:
    "Praktiske teknikkguider steg for steg. Rette opp feil, avslutte pent og lese oppskrifter fra opplegg til avfelling.",
  "app-tools":
    "Apper, kalkulatorer og hjelpemidler som gjør det enklere å planlegge, følge og holde orden på strikkeprosjekter.",
};

export const CATEGORY_DESCRIPTIONS_FR: Record<CategorySlug, string> = {
  "gauge-calculations":
    "Guides pour tricoter et mesurer un échantillon, calculer les mailles à monter et répartir augmentations et diminutions, avec des exemples de calcul.",
  yarn: "Choisir un fil, le remplacer, lire une étiquette et estimer la quantité nécessaire pour un projet.",
  needles:
    "Tailles, matières et types d'aiguilles à tricoter. Quoi acheter et quand chaque aiguille est utile.",
  techniques:
    "Guides pratiques pas à pas. Corriger les erreurs, finir proprement et suivre un modèle du montage au rabattage.",
  "app-tools":
    "Applications, calculateurs et outils physiques pour planifier, suivre et organiser tes projets tricot.",
};

export const CATEGORY_DESCRIPTIONS_NL: Record<CategorySlug, string> = {
  "gauge-calculations":
    "Artikelen over stekenverhouding, proeflapjes en stekenaantallen. Leer meten, opzetsteken berekenen en meerderingen en minderingen verdelen met rekenvoorbeelden.",
  yarn: "Garen kiezen, vervangen, labels lezen en garenverbruik inschatten voor truien, dekens en andere breiprojecten.",
  needles:
    "Naalddiktes, materialen en soorten breinaalden. Kies de juiste maat en het juiste type voor sokken, truien, mutsen en meer.",
  techniques:
    "Praktische techniekgidsen stap voor stap. Fouten herstellen, netjes afwerken en projecten volgen van opzetten tot afkanten.",
  "app-tools":
    "Apps, rekentools en hulpmiddelen waarmee je breiprojecten makkelijker plant, toeren bijhoudt en garen, tijd en voortgang organiseert.",
};

export const CATEGORY_DESCRIPTIONS_DA: Record<CategorySlug, string> = {
  "gauge-calculations":
    "Artikler om strikkefasthed, strikkeprøver og maskeantal. Lær at måle, beregne opslagsmasker og fordele udtagninger og indtagninger med regneeksempler.",
  yarn: "Valg af garn, garnalternativer, banderoler og vurdering af garnforbruget, før du køber garn.",
  needles:
    "Pindestørrelser, materialer og typer strikkepinde. Hvad der er værd at købe, og hvornår hver type passer bedst til projektet.",
  techniques:
    "Praktiske teknikguides trin for trin. Ret fejl, afslut pænt og læs strikkeopskrifter fra opslag til aflukning undervejs.",
  "app-tools":
    "Apps, beregnere og hjælpemidler, der gør det lettere at planlægge, følge og holde styr på strikkeprojekter.",
};

const CATEGORY_LABELS_JA: Record<CategorySlug, string> = {
  "gauge-calculations": "ゲージと計算",
  yarn: "毛糸の選び方",
  needles: "編み針の選び方",
  techniques: "編み方のコツ",
  "app-tools": "アプリと道具",
};

const CATEGORY_DESCRIPTIONS_JA: Record<CategorySlug, string> = {
  "gauge-calculations":
    "スワッチを編んで、10cmあたりの目数と段数を数えましょう。ゲージがわかれば、仕上がり幅に合わせて作り目の数を計算できます。",
  yarn: "セーターやブランケットに毛糸は何玉必要でしょうか。指定糸を別の糸に替えるときは、ラベルにある糸の太さと1玉の長さも確かめましょう。",
  needles:
    "初めてのマフラーには何号の棒針が合うでしょうか。2本針や輪針の使い分けと、竹や金属など素材による糸の滑り方の違いを紹介します。",
  techniques:
    "マフラーや帽子、靴下を編みながら、編み図の読み方や落とした目の直し方を覚えましょう。はぎ方やとじ方、仕上げの手順も解説します。",
  "app-tools":
    "編みかけの袖は何段目まで編んだ？ 使った糸はあと何玉？ 手で回す段数カウンターとアプリを比べながら、自分に合う記録の仕方を探しましょう。",
};

const previewLabels = {
  ko: {
    "gauge-calculations": "게이지와 계산",
    yarn: "실 고르기",
    needles: "대바늘 고르기",
    techniques: "뜨는 방법",
    "app-tools": "앱과 도구",
  },
  es: {
    "gauge-calculations": "Muestra y cálculos",
    yarn: "Hilos y lanas",
    needles: "Agujas",
    techniques: "Técnicas de punto",
    "app-tools": "Aplicaciones y accesorios",
  },
  it: {
    "gauge-calculations": "Campione e calcoli",
    yarn: "Filati",
    needles: "Ferri",
    techniques: "Tecniche ai ferri",
    "app-tools": "App e accessori",
  },
  "pt-BR": {
    "gauge-calculations": "Amostra e cálculos",
    yarn: "Fios",
    needles: "Agulhas",
    techniques: "Técnicas de tricô",
    "app-tools": "Aplicativos e acessórios",
  },
  pt: {
    "gauge-calculations": "Amostra e cálculos",
    yarn: "Fios",
    needles: "Agulhas",
    techniques: "Técnicas de tricot",
    "app-tools": "Aplicações e acessórios",
  },
} satisfies Partial<Record<Lang, Record<CategorySlug, string>>>;
const previewDescriptions = {
  ko: {
    "gauge-calculations":
      "스와치에서 가로 10cm에 몇 코, 세로 10cm에 몇 단이 들어가는지 세어 보세요. 도안과 게이지가 다를 때 바늘 굵기를 조절하는 법과 원하는 너비에 맞춰 시작 코 수를 계산하는 법을 알아보세요.",
    yarn: "실 라벨에서 한 볼의 길이를 확인하고 스웨터나 담요에 몇 볼이 필요할지 계산해 보세요. 도안에 나온 실을 다른 실로 바꾸는 요령도 알아봐요.",
    needles:
      "첫 목도리를 줄바늘로 떠도 될까요? 일자바늘, 줄바늘, 장갑바늘의 쓰임새를 비교하고 실에 맞는 바늘 굵기와 소재를 골라 보세요.",
    techniques:
      "목도리와 양말, 모자를 뜨면서 영문 도안을 읽고 코를 늘리거나 줄이는 법을 익혀 보세요. 빠진 코를 올리고 다 뜬 편물을 잇는 방법도 살펴봐요.",
    "app-tools":
      "단수 카운터와 뜨개 앱을 비교해 보고 내게 맞는 도구를 골라 보세요. 여러 작품을 번갈아 뜰 때 단수와 작업 시간, 남은 실을 기록하는 요령을 소개해요.",
  },
  es: {
    "gauge-calculations":
      "Mide la tensión de tu muestra, calcula cuántos puntos montar y aprende a repartir los aumentos y las disminuciones.",
    yarn: "Aprende a leer la etiqueta de un ovillo, calcular cuántos necesitas y elegir un hilo que sustituya al del patrón.",
    needles:
      "Compara agujas rectas, circulares y de doble punta y elige el material y el grosor que mejor le van a tu labor.",
    techniques:
      "Sigue el patrón, da forma a las prendas y corrige errores al tejer bufandas, gorros y calcetines.",
    "app-tools":
      "Compara cuentavueltas y aplicaciones para llevar la cuenta de las pasadas y las vueltas, organizar tus labores y saber cuánto hilo te queda.",
  },
  it: {
    "gauge-calculations":
      "Conta le maglie e i ferri del campione, calcola quante maglie avviare e distribuisci gli aumenti e le diminuzioni.",
    yarn: "Leggi la fascetta, calcola quanti gomitoli ti servono e trova un filato alternativo.",
    needles:
      "Ferri diritti, circolari o a doppia punta? Scegli il materiale, il diametro e la lunghezza in base al filato e al lavoro che hai in mente.",
    techniques:
      "Segui le istruzioni, impara a fare aumenti e diminuzioni e rimedia agli errori mentre lavori sciarpe, berretti e calze.",
    "app-tools":
      "Scopri come contare i ferri e i giri, tenere traccia dei lavori in corso e organizzare i gomitoli che hai in casa.",
  },
  "pt-BR": {
    "gauge-calculations":
      "Conte os pontos e as carreiras da amostra, calcule quantos pontos montar e veja como distribuir os aumentos e as diminuições.",
    yarn: "Leia o rótulo, calcule o número de novelos e veja como substituir o fio da receita.",
    needles:
      "Compare agulhas retas, circulares e de duas pontas. Escolha o material, a espessura e o comprimento de acordo com o fio e a peça.",
    techniques:
      "Aprenda a seguir receitas, fazer aumentos e diminuições e corrigir erros ao tricotar cachecóis, gorros e meias.",
    "app-tools":
      "Compare contadores de carreiras e aplicativos para organizar os projetos e saber quanto fio ainda tem em casa.",
  },
  pt: {
    "gauge-calculations":
      "Conte as malhas e as carreiras da amostra, calcule quantas malhas montar e aprenda a distribuir os aumentos e as diminuições.",
    yarn: "Leia a cinta do novelo, calcule quantos novelos vai usar e escolha um fio de substituição.",
    needles:
      "Compare agulhas retas, circulares e de duas pontas e escolha o material e o diâmetro adequados à peça que vai tricotar.",
    techniques:
      "Aprenda a seguir instruções, a fazer aumentos e diminuições e a corrigir erros ao tricotar cachecóis, gorros e meias.",
    "app-tools":
      "Compare contadores e aplicações para contar carreiras e voltas, organizar os trabalhos em curso e registar os fios que tem em casa.",
  },
} satisfies Partial<Record<Lang, Record<CategorySlug, string>>>;

const categoryPageTitles: Partial<
  Record<Lang, Partial<Record<CategorySlug, string>>>
> = {
  ja: {
    "gauge-calculations": "編み物のゲージの測り方と目数の計算",
    yarn: "棒針編みの毛糸の選び方と必要な玉数",
    needles: "棒針の太さや素材の違いと選び方",
    techniques: "棒針編みの基本と編み方のコツ",
    "app-tools": "編み物に役立つアプリと道具の選び方",
  },
  ko: {
    "gauge-calculations": "대바늘 게이지 재는 법과 시작 코 계산",
    yarn: "뜨개실 고르기와 실 소요량 계산",
    needles: "대바늘의 종류와 굵기, 소재 고르기",
    techniques: "도안 읽기부터 마무리까지 대바늘뜨기 기법",
    "app-tools": "뜨개 도구와 단수 기록 앱 고르기",
  },
  es: {
    needles: "Tipos y medidas de agujas de punto",
  },
  it: {
    yarn: "Come scegliere i filati per la maglia",
    needles: "Ferri da maglia, misure e materiali",
  },
  "pt-BR": {
    "gauge-calculations": "Amostra de tricô e cálculo de pontos",
    yarn: "Como escolher fios para tricô",
    needles: "Como escolher agulhas de tricô",
  },
  pt: {
    "gauge-calculations": "Amostras de tricot e cálculo de malhas",
    yarn: "Escolher o fio para um trabalho de tricot",
    needles: "Agulhas de tricot, tipos e medidas",
  },
};

export function getCategoryPageTitle(slug: CategorySlug, lang: Lang) {
  return categoryPageTitles[lang]?.[slug] ?? getCategoryLabel(slug, lang);
}

export function getCategoryLabel(slug: CategorySlug, lang: Lang = "en") {
  if (lang in previewLabels)
    return previewLabels[lang as keyof typeof previewLabels][slug];
  if (lang === "ja") return CATEGORY_LABELS_JA[slug];
  if (lang === "fi") return CATEGORY_LABELS_FI[slug];
  if (lang === "de") return CATEGORY_LABELS_DE[slug];
  if (lang === "sv") return CATEGORY_LABELS_SV[slug];
  if (lang === "no") return CATEGORY_LABELS_NO[slug];
  if (lang === "fr") return CATEGORY_LABELS_FR[slug];
  if (lang === "nl") return CATEGORY_LABELS_NL[slug];
  if (lang === "da") return CATEGORY_LABELS_DA[slug];
  return CATEGORY_LABELS[slug];
}

export function getCategoryDescription(slug: CategorySlug, lang: Lang = "en") {
  if (lang in previewDescriptions)
    return previewDescriptions[lang as keyof typeof previewDescriptions][slug];
  if (lang === "ja") return CATEGORY_DESCRIPTIONS_JA[slug];
  if (lang === "fi") return CATEGORY_DESCRIPTIONS_FI[slug];
  if (lang === "de") return CATEGORY_DESCRIPTIONS_DE[slug];
  if (lang === "sv") return CATEGORY_DESCRIPTIONS_SV[slug];
  if (lang === "no") return CATEGORY_DESCRIPTIONS_NO[slug];
  if (lang === "fr") return CATEGORY_DESCRIPTIONS_FR[slug];
  if (lang === "nl") return CATEGORY_DESCRIPTIONS_NL[slug];
  if (lang === "da") return CATEGORY_DESCRIPTIONS_DA[slug];
  return CATEGORY_DESCRIPTIONS[slug];
}
