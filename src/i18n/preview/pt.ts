import { yarnReferenceCopy } from "../yarnReference";
const yarn = yarnReferenceCopy["pt"];
export default {
  index: {
    title: "Guias de tricot",
    intro:
      "Quantas malhas deve montar para fazer um cachecol? Saiba como escolher o fio, medir a amostra, seguir um modelo e apanhar uma malha caída.",
    category: "Temas dos guias",
  },
  intro:
    "Calcule quantas malhas montar, consulte as quantidades de fio e compare agulhas, espessuras e medidas. Procure as abreviaturas enquanto segue um modelo em inglês.",
  related: "Guias relacionados",
  toolsTitle: "Ferramentas e tabelas para tricot",
  tools: {
    castOnCalculator: {
      pageTitle: "Calcular quantas malhas montar",
      tag: "Montagem",
      description:
        "Calcule o número de malhas a montar para uma largura ou um perímetro e ajuste-o à repetição do motivo.",
      intro:
        "Tricote a amostra com o fio, as agulhas e o ponto que vai usar na peça. Lave-a e deixe-a secar. Depois, conte quantas malhas cabem em 10 cm no centro da amostra. Introduza esse número e a largura pretendida em centímetros. Se vai tricotar em circular, tricote a amostra da mesma forma e indique o perímetro final em vez da largura. Se trabalhar em polegadas, conte as malhas em 4 polegadas e indique a largura ou o perímetro na mesma unidade. Ao mudar de unidade, volte a introduzir os dois valores, pois a calculadora não os converte.",
      faqs: [
        {
          q: "Posso indicar 21,5 malhas?",
          a: "Sim. Se contar 21,5 malhas em 10 cm na amostra, para uma largura de 20 cm precisará de 43 malhas. A calculadora arredonda para o número par mais próximo. Neste caso, como 42 e 44 ficam à mesma distância de 43, indica 44 malhas. Se a largura for muito pequena, o arredondamento pode dar 0 malhas. Nesse caso, confirme as medidas e a unidade antes de montar as malhas.",
        },
        {
          q: "E para o canelado?",
          a: "Para tricotar canelado 1×1 em circular, monte um número par de malhas. Se o cálculo der 43 antes do arredondamento, compare o perímetro que obteria com 42 malhas e com 44. Para o canelado 2×2 em circular, monte um múltiplo de 4. Se a calculadora indicar 46 malhas, escolha entre 44 e 48 consoante o perímetro pretendido. Se tricotar em plano, veja se precisa de acrescentar malhas para as ourelas.",
        },
        {
          q: "Indico o perímetro da cabeça?",
          a: "Indique o perímetro do gorro depois de pronto. Para que assente bem, é habitual o gorro medir um pouco menos do que o perímetro da cabeça. A essa diferença chama-se folga negativa. Siga a indicação do modelo.",
        },
      ],
    },
    yarnEstimator: {
      pageTitle: "Quantidade de fio para modelos de tricot",
      tag: "Modelos",
      description: yarn.description,
      intro: yarn.intro,
      faqs: [
        { q: yarn.methodTitle, a: yarn.method },
        { q: yarn.adviceTitle, a: yarn.advice },
      ],
    },
    needleSizeChart: {
      tag: "Agulhas",
      description:
        "Compare o diâmetro em milímetros das agulhas de tricot com a numeração americana, britânica e japonesa.",
      intro:
        "Uma agulha US 7 mede 4,5 mm de diâmetro e corresponde ao número 8 japonês. Indique o sistema para limitar a pesquisa.",
      faqs: [
        {
          q: "Qual é o diâmetro do n.º 6?",
          a: "O n.º 6 japonês mede 3,9 mm, o US 6 mede 4 mm e o UK 6 mede 5 mm. Confirme a origem do modelo.",
        },
        {
          q: "Porque há mais de um diâmetro para o mesmo número?",
          a: "O diâmetro varia consoante o fabricante. Na tabela da KnitPro, vai de 12 a 12,75 mm para o número US 17 e de 15 a 16 mm para o US 19. No catálogo da ChiaoGoo, os diâmetros são de 12,75 e 15 mm, respetivamente. Confirme o diâmetro gravado na agulha e faça uma amostra.",
        },
        {
          q: "Como se medem os 60 cm de uma agulha circular?",
          a: "Regra geral, mede-se de ponta a ponta, incluindo o cabo. Para comparar a espessura com a de uma agulha reta, meça o diâmetro em milímetros na parte cilíndrica da agulha.",
        },
      ],
    },
    yarnWeightChart: {
      pageTitle: "Espessura dos fios de tricot e equivalências",
      tag: "Espessura",
      description:
        "Compare DK, Worsted e outras espessuras. Estime a espessura de um fio sem cinta contando as voltas por polegada.",
      intro:
        "O peso do novelo não indica a espessura do fio. Abra cada categoria para ver quantas malhas cabem em 4 polegadas (10,16 cm) de ponto jersey. Veja também as agulhas aconselhadas e os nomes que pode encontrar na cinta do novelo.",
      faqs: [
        {
          q: "A que categoria correspondem 12 WPI?",
          a: "Os intervalos de Fine, Light e Medium sobrepõem-se. Volte a medir sem esticar o fio e faça uma amostra em ponto jersey.",
        },
        {
          q: "Posso substituir o fio por outro da mesma categoria?",
          a: "Com o novo fio, tricote uma amostra no ponto indicado no modelo. Lave-a, deixe-a secar e confirme se o número de malhas e de carreiras coincide com o indicado no modelo. Mesmo com espessuras semelhantes, a fibra, a torção e o volume influenciam o cair da peça.",
        },
        {
          q: "4-ply significa quatro cabos?",
          a: "No Reino Unido e na Austrália também se usa para classificar a espessura. O fio pode ter outro número de cabos.",
        },
      ],
    },
    knittingAbbreviations: {
      tag: "Modelos em inglês",
      description:
        "Consulte 54 abreviaturas de tricot em inglês, a tradução em português e os movimentos das agulhas.",
      intro:
        "Procure a abreviatura, o termo inglês ou a técnica em português. Siga a legenda do modelo quando existir.",
      faqs: [
        {
          q: "Qual é a diferença entre k2tog e ssk?",
          a: "Ambas reduzem duas malhas a uma. No direito do trabalho, k2tog inclina-se para a direita e ssk para a esquerda.",
        },
        {
          q: "Como se fazem M1L e M1R?",
          a: "Localize o fio horizontal (travessão) entre duas malhas. Para M1L, levante-o da frente para trás e tricote-o em meia pela perninha de trás. Para M1R, levante-o de trás para a frente e tricote-o em meia pela perninha da frente. A torção evita o orifício.",
        },
        {
          q: "Qual é a diferença entre pm e sm?",
          a: "Em pm, coloque um marcador na agulha direita. Em sm, passe o marcador da esquerda para a direita. O marcador não conta como malha.",
        },
      ],
    },
    knittingSizeCharts: {
      pageTitle: "Tabelas de medidas para tricot",
      tag: "Medidas",
      description:
        "Consulte as medidas do corpo em centímetros e polegadas, do bebé ao adulto. Saiba como medir para gorros, luvas e meias.",
      intro:
        "Compare as suas medidas com as da tabela e com as medidas finais do modelo. Para calcular a folga, subtraia o seu perímetro do peito ao da camisola acabada.",
      faqs: [
        {
          q: "Como se mede o peito?",
          a: "Passe a fita na horizontal pela parte mais larga, sem apertar. Para 92 cm de peito e 8 cm de folga positiva, escolha uma peça com 100 cm de perímetro.",
        },
        {
          q: "Basta o comprimento do pé para as meias?",
          a: "De pé, meça do calcanhar ao dedo mais comprido e tire também o perímetro na zona mais larga do antepé. É habitual a meia ser um pouco mais pequena para se ajustar ao pé.",
        },
        {
          q: "Como se medem os perímetros da cabeça e da mão?",
          a: "Passe a fita acima das sobrancelhas e das orelhas, onde vai assentar o cós do gorro. Na mão dominante, passe a fita à volta da palma, logo abaixo da base dos dedos, sem incluir o polegar.",
        },
      ],
    },
  },
  needle: {
    label: "Procurar número de agulha",
    help: "Experimente 4,5 mm, US 7, UK 7 ou JP 8. Se indicar apenas o número, a pesquisa abrange todos os sistemas.",
    note: "Na antiga numeração britânica e canadiana (UK), quanto maior o número, mais fina é a agulha. O traço indica que não há equivalência na tabela. Para as agulhas de croché usa-se outra tabela.",
    diameter: "Diâmetro",
    japan: "Japão",
    yarn: "Espessura indicativa do fio",
    count: "Medidas encontradas",
    empty: "Sem resultados. Confirme a unidade ou apague a pesquisa.",
  },
  weightChart: {
    label: "Procurar nome ou número CYC",
    names: "Nomes nas cintas",
    gauge: "Malhas em 4 polegadas (cerca de 10 cm) em ponto jersey",
    needles: "Agulhas sugeridas",
    wraps: "Voltas por polegada",
    uses: "Exemplos",
    convention:
      "Esta tabela e o cálculo de WPI seguem as oito categorias anteriores, que incluem 1 a 4 WPI em Jumbo. A classificação atual distingue Jumbo 7 (3–4 WPI) e Giant 8 (2 WPI ou menos).",
    count: "Categorias encontradas",
    empty: "Experimente outro nome ou apague a pesquisa.",
    examples: [
      "Xailes rendados, naperons",
      "Meias, roupa de bebé",
      "Casacos leves, luvas",
      "Camisolas, mantas de bebé",
      "Gorros, luvas",
      "Cachecóis grossos, mantas",
      "Golas, mantas grossas",
      "Mantas tricotadas com os braços",
    ],
    terms: [
      "Renda",
      "Superfino",
      "Fino",
      "Leve",
      "Médio",
      "Grosso",
      "Muito grosso",
      "Extragrosso",
    ],
  },
  glossary: {
    note: "Aqui, as malhas passam da agulha esquerda para a direita. Observe a inclinação dos aumentos e das diminuições pelo direito do ponto jersey. «Com o fio à frente» significa que o fio fica entre si e o trabalho, mesmo quando tricota pelo avesso.",
    label: "Procurar abreviatura ou técnica",
    example: "Ex. ssk, meia",
    filters: "Filtrar por técnica",
    count: "Abreviaturas encontradas",
    empty: "Altere a pesquisa ou selecione todas as técnicas.",
    categories: {
      all: "Todas",
      "cast-on-bind-off": "Montagem e remate",
      increases: "Aumentos",
      decreases: "Diminuições",
      cables: "Torcidos",
      lace: "Rendas",
      general: "Termos básicos",
      "stitch-patterns": "Pontos",
    },
    entries: {
      CO: {
        term: "Montar malhas",
        action:
          "Monte na agulha o número de malhas indicado para começar o trabalho.",
      },
      BO: {
        term: "Rematar malhas",
        action: "Feche as malhas para impedir que o trabalho se desfaça.",
      },
      k: {
        term: "Meia (M)",
        action:
          "Introduza a agulha direita na malha da esquerda para a direita, passe o fio à volta da agulha e puxe-o através da malha. Solte a malha da agulha esquerda.",
      },
      p: {
        term: "Liga (L)",
        action:
          "Introduza a agulha direita na malha da direita para a esquerda, passe o fio à volta da agulha e puxe-o através da malha. Solte a malha da agulha esquerda.",
      },
      "st(s)": {
        term: "Malha (m) ou malhas (ms)",
        action: "Cada argola de fio na agulha conta como uma malha.",
      },
      RS: {
        term: "Direito do trabalho",
        action: "O lado do trabalho que fica visível.",
      },
      WS: {
        term: "Avesso do trabalho",
        action: "O lado oposto ao direito do trabalho.",
      },
      rep: { term: "Repetir", action: "Volte a tricotar a parte indicada." },
      beg: { term: "Início", action: "Início da carreira ou volta." },
      rem: { term: "Restante", action: "Malhas restantes na agulha." },
      cont: {
        term: "Continuar",
        action: "Continue a tricotar mantendo o ponto que estava a fazer.",
      },
      alt: {
        term: "Alternado",
        action:
          "Por exemplo, em carreiras alternadas significa de duas em duas carreiras.",
      },
      approx: {
        term: "Aproximadamente",
        action: "A medida ou a quantidade indicada é aproximada.",
      },
      tbl: {
        term: "Pela perninha de trás",
        action:
          "Introduza a agulha na perninha de trás da malha para a tricotar.",
      },
      wyif: {
        term: "Com o fio à frente",
        action: "Segure o fio à frente do trabalho.",
      },
      wyib: {
        term: "Com o fio atrás",
        action: "Segure o fio atrás do trabalho.",
      },
      sl: {
        term: "Passar sem tricotar",
        action:
          "Passe a malha da agulha esquerda para a direita sem a tricotar. Confirme no modelo se a deve passar como para meia ou como para liga.",
      },
      "sl st": {
        term: "Malha passada",
        action:
          "Passe uma malha sem a tricotar. Confirme no modelo se deve introduzir a agulha como para meia ou como para liga e de que lado fica o fio.",
      },
      pm: {
        term: "Colocar um marcador",
        action: "Coloque um marcador na agulha direita.",
      },
      sm: {
        term: "Passar o marcador",
        action: "Passe o marcador da agulha esquerda para a direita.",
      },
      MC: {
        term: "Cor principal (CP)",
        action: "A cor de base do trabalho.",
      },
      CC: {
        term: "Cor de contraste (CC)",
        action: "Cor que se combina com a principal. Pode haver várias.",
      },
      "dpn(s)": {
        term: "Agulhas de duas pontas (agulhas de meia)",
        action:
          "Agulhas com uma ponta em cada extremidade. Usam-se para tricotar em circular peças estreitas, como meias ou mangas.",
      },
      cn: {
        term: "Agulha auxiliar para torcidos",
        action:
          "Agulha curta usada para segurar as malhas ao trabalhar os torcidos.",
      },
      "rnd(s)": {
        term: "Volta",
        action: "Uma volta completa em tricot circular.",
      },
      M1: {
        term: "Aumentar 1 malha",
        action:
          "Em geral, levanta-se o fio entre duas malhas e tricota-se em meia torcida. Confirme no modelo o tipo de aumento e a inclinação.",
      },
      M1L: {
        term: "Aumento intercalar à esquerda",
        action:
          "Com a agulha esquerda, levante da frente para trás o fio que une as duas malhas. Tricote-o em meia pela perninha de trás.",
      },
      M1R: {
        term: "Aumento intercalar à direita",
        action:
          "Com a agulha esquerda, levante de trás para a frente o fio que une as duas malhas. Tricote-o em meia pela perninha da frente.",
      },
      kfb: {
        term: "Tricotar em meia pela frente e por trás da malha",
        action:
          "Tricote uma malha em meia sem a deixar sair da agulha esquerda. Tricote-a de novo em meia pela perninha de trás e só então solte a malha.",
      },
      pfb: {
        term: "Tricotar em liga pela frente e por trás da malha",
        action:
          "Tricote uma malha em liga sem a deixar sair da agulha esquerda. Tricote-a de novo em liga pela perninha de trás e só então solte a malha.",
      },
      yo: {
        term: "Laçada (laç.)",
        action:
          "Passe o fio por cima da agulha direita para formar uma nova malha. Em geral, fica um pequeno orifício.",
      },
      inc: { term: "Aumento (aum.)", action: "Adicione malhas ao trabalho." },
      k2tog: {
        term: "Duas malhas juntas em meia (2Mj)",
        action:
          "Tricote duas malhas juntas em meia. A diminuição fica inclinada para a direita.",
      },
      p2tog: {
        term: "Duas malhas juntas em liga (2Lj)",
        action: "Tricote duas malhas juntas em liga como se fossem uma só.",
      },
      ssk: {
        term: "Passar, passar, meia (PPM)",
        action:
          "Passe duas malhas sem as tricotar, uma de cada vez, como se fosse tricotar em meia. Volte a colocá-las na agulha esquerda sem as virar e tricote-as juntas em meia pelas perninhas de trás. A diminuição inclina-se para a esquerda.",
      },
      skp: {
        term: "Malha acavalada (Macv)",
        action:
          "Passe uma malha sem a tricotar, como para meia. Tricote a malha seguinte em meia e passe a primeira por cima da que acabou de tricotar.",
      },
      sk2p: {
        term: "Diminuição dupla inclinada para a esquerda",
        action:
          "Passe uma malha sem a tricotar, como para meia. Tricote duas malhas juntas em meia e passe a primeira por cima da malha obtida.",
      },
      s2kp: {
        term: "Diminuição dupla centrada com duas malhas passadas juntas",
        action:
          "Passe duas malhas de uma só vez, como se fosse tricotá-las juntas em meia. Tricote a seguinte em meia e passe as duas malhas em conjunto por cima desta última.",
      },
      CDD: {
        term: "Diminuição dupla centrada (DDC)",
        action:
          "Reduza três malhas a uma, deixando a malha do meio por cima. Uma das formas de o fazer é a descrita em s2kp. Siga as instruções do modelo.",
      },
      psso: {
        term: "Passar a malha não tricotada por cima",
        action:
          "Com a agulha esquerda, passe a malha que ficou por tricotar por cima da última que tricotou.",
      },
      dec: { term: "Diminuição (dim.)", action: "Reduza o número de malhas." },
      C4F: {
        term: "Torcido de 4 malhas, à frente",
        action:
          "Passe 2 malhas para uma agulha auxiliar e deixe-a à frente do trabalho. Tricote 2 malhas em meia e depois, também em meia, as 2 malhas da agulha auxiliar.",
      },
      C4B: {
        term: "Torcido de 4 malhas, atrás",
        action:
          "Passe 2 malhas para uma agulha auxiliar e deixe-a atrás do trabalho. Tricote 2 malhas em meia e depois, também em meia, as 2 malhas da agulha auxiliar.",
      },
      C6F: {
        term: "Torcido de 6 malhas, à frente",
        action:
          "Passe 3 malhas para uma agulha auxiliar e deixe-a à frente do trabalho. Tricote 3 malhas em meia e depois, também em meia, as 3 malhas da agulha auxiliar.",
      },
      C6B: {
        term: "Torcido de 6 malhas, atrás",
        action:
          "Passe 3 malhas para uma agulha auxiliar e deixe-a atrás do trabalho. Tricote 3 malhas em meia e depois, também em meia, as 3 malhas da agulha auxiliar.",
      },
      T2F: {
        term: "Cruzar duas malhas pela frente",
        action:
          "Deixe uma malha em espera à frente, tricote a seguinte e depois a que ficou em espera. Veja no modelo quais as malhas a tricotar em meia e quais em liga.",
      },
      T2B: {
        term: "Cruzar duas malhas por trás",
        action:
          "Deixe uma malha em espera atrás, tricote a seguinte e depois a que ficou em espera. Veja no modelo quais as malhas a tricotar em meia e quais em liga.",
      },
      "St st": {
        term: "Ponto jersey",
        action:
          "Tricote em meia pelo direito e em liga pelo avesso. Em circular, com o direito do trabalho para fora, tricote todas as voltas em meia.",
      },
      "g st": {
        term: "Ponto mousse (cordões de liga)",
        action:
          "Em plano, tricote todas as carreiras em meia ou todas em liga. Em circular, alterne uma volta em meia e outra em liga.",
      },
      "rev St st": {
        term: "Ponto jersey do avesso",
        action:
          "Em plano, tricote em liga pelo direito e em meia pelo avesso. Em circular, com o direito do trabalho para fora, tricote todas as voltas em liga.",
      },
      rib: {
        term: "Canelado",
        action:
          "Alterne meia e liga conforme o modelo. Nas carreiras seguintes, tricote as malhas como se apresentam.",
      },
      "moss st": {
        term: "Variante do ponto de arroz",
        action:
          "Alterne meia e liga. Confirme se o modelo inverte as malhas a cada carreira ou de duas em duas carreiras.",
      },
      "seed st": {
        term: "Ponto de arroz",
        action:
          "Alterne 1 malha em meia e 1 em liga. Na carreira seguinte, tricote em liga as malhas que se apresentam em meia e vice-versa.",
      },
      MB: {
        term: "Fazer um borboto (bolinha em relevo)",
        action:
          "A partir de uma malha, forme várias. Tricote algumas carreiras apenas sobre essas malhas e volte a reduzi-las a uma, seguindo o modelo.",
      },
    },
  },
  size: {
    baby: "Bebés",
    child: "Crianças",
    youth: "Jovens",
    women: "Mulheres",
    men: "Homens",
    accessories: "Acessórios",
    months: " meses",
    years: " anos",
    measure: "Medida",
    chest: "Peito",
    back: "Da nuca à cintura",
    longBack: "Da nuca à anca",
    shoulder: "Largura dos ombros",
    underarm: "Da axila ao pulso",
    arm: "Perímetro do braço",
    armhole: "Profundidade da cava",
    waist: "Cintura",
    hip: "Anca",
    sleeve: "Da nuca ao pulso pelo ombro",
    preterm: "Prematuros",
    infant: "Bebés",
    toddler: "Primeira infância",
    older: "Pré-adolescentes",
    hats: "Perímetro da cabeça para gorros",
    socks: "Comprimento do pé para meias",
    gloves: "Perímetro da palma para luvas",
    group: "Grupo e tamanho",
    shoe: "Calçado US e idade aproximada",
    circumference: "Perímetro",
    foot: "Comprimento do pé",
    select: "Selecionar tamanho",
    unavailable: "Por confirmar",
    unit: "Unidade de comprimento",
    inches: "Polegadas",
    inchUnit: "pol",
    note: "São medidas do corpo do Craft Yarn Council (CYC). Nas crianças e nos jovens, US indica o tamanho americano e não a idade ou a altura. A idade do bebé em meses é indicativa. Em adultos, 2XL a 5XL correspondem a 2X a 5X do CYC.",
    missing:
      "Os valores em centímetros e polegadas são arredondados em separado. Em seis casos, os valores não coincidem e a tabela indica «Por confirmar» nas duas unidades. Tire as medidas e compare-as com o modelo.",
    guide: "Como tirar medidas e escolher a folga",
    measuring:
      "Meça a largura das costas de ombro a ombro. Para o comprimento, meça pelo centro das costas, desde a vértebra saliente na base da nuca até à cintura. Na tabela de homem, a medida vai até à anca. Para a profundidade da cava, meça na vertical desde a extremidade do ombro até à altura da axila. Com o cotovelo ligeiramente fletido, meça da axila ao pulso. Estenda o braço e meça do centro da nuca ao pulso, passando pelo ombro. Meça a cintura na zona mais estreita e a anca na mais larga. Com o braço descontraído, meça o perímetro na parte mais larga acima do cotovelo.",
    fit: "Se o seu perímetro do peito for de 91,5 cm e o da camisola acabada for de 101,5 cm, terá 10 cm de folga. Se os perímetros forem iguais, a folga é nula. Numa camisola muito justa, o perímetro da peça pode ser 5 a 10 cm inferior ao do peito. Chama-se a isso folga negativa. Como orientação, conte com mais 5 a 10 cm para um corte normal, 10 a 15 cm para um corte largo e pelo menos 15 cm para uma peça muito ampla. As medidas da peça acabada já incluem a folga. Se hesitar entre dois tamanhos, confirme também o perímetro do braço no caso de uma manga justa e o da anca se a peça chegar até aí. Depois de lavar e secar a amostra, confirme se a tensão coincide com a indicada no modelo.",
    source:
      "Para o perímetro do braço no tamanho 5XL de mulher (19,5 polegadas) e a medida das costas até à anca na tabela de homem, seguimos o documento do CYC.",
    sources: {
      "body-sizing": "Como tirar medidas e escolher a folga",
      "baby-size-chart": "Bebés",
      "child-youth-sizes": "Crianças / Jovens",
      "woman-size": "Mulheres",
      "man-size": "Homens",
      "head-circumference-chart": "Perímetro da cabeça para gorros",
      "foot-size-charts": "Comprimento do pé para meias",
      "hand-size-charts": "Perímetro da palma para luvas",
    },
  },
};
