import { yarnReferenceCopy } from "../yarnReference";
const yarn = yarnReferenceCopy["pt-BR"];
export default {
  index: {
    title: "Guias de tricô",
    intro:
      "Quantos pontos colocar na agulha para fazer um cachecol? Veja como escolher o fio, medir a amostra, ler a receita e recuperar um ponto que escapou.",
    category: "Assuntos dos guias",
  },
  intro:
    "Calcule quantos pontos montar e compare a quantidade de fio indicada nas receitas. Consulte agulhas, espessuras, medidas e abreviaturas em inglês.",
  related: "Leia também",
  toolsTitle: "Calculadoras e tabelas de tricô",
  tools: {
    castOnCalculator: {
      pageTitle: "Calculadora de pontos para montar no tricô",
      tag: "Montagem",
      description:
        "Calcule quantos pontos montar para a largura ou a circunferência desejada e ajuste a contagem ao motivo.",
      intro:
        "Faça a amostra com o mesmo fio, as mesmas agulhas e o mesmo ponto da peça. Depois de lavar e secar a amostra, conte quantos pontos cabem em 10 cm no centro. Informe o número de pontos e a largura da peça pronta em centímetros. Se for tricotar em círculo, faça a amostra também em círculo e informe a circunferência da peça pronta no lugar da largura. Se usar polegadas, conte os pontos em 4 polegadas e informe a largura ou a circunferência na mesma unidade. Se mudar de unidade, digite os dois valores de novo. A calculadora não faz a conversão.",
      faqs: [
        {
          q: "Posso informar 21,5 pontos?",
          a: "Sim. Com 21,5 pontos em 10 cm, a conta para 20 cm dá 43 pontos. A calculadora arredonda para o número par mais próximo. Quando há duas opções à mesma distância, como 42 e 44, a calculadora arredonda para cima e mostra 44 pontos. Se a largura for muito pequena e o resultado for 0 após o arredondamento, confira as medidas e a unidade antes de montar os pontos.",
        },
        {
          q: "Quantos pontos monto para a barra?",
          a: "Para tricotar a barra 1×1 em círculo, monte um número par de pontos. Se a conta der 43 pontos, tanto 42 quanto 44 ficam a um ponto do resultado. Monte 42 para a barra ficar um pouco mais justa ou 44 para ficar um pouco mais folgada. Já para a barra 2×2 em círculo, monte um múltiplo de 4. Se a calculadora indicar 46 pontos, escolha entre 44 e 48 conforme a circunferência desejada. Se for tricotar em carreiras de ida e volta, confira se precisa acrescentar os pontos de borda.",
        },
        {
          q: "Uso a circunferência da cabeça?",
          a: "O gorro costuma ser um pouco menor para ficar ajustado. Se a receita pedir folga negativa, informe a circunferência do gorro pronto, que será menor que a da cabeça.",
        },
      ],
    },
    yarnEstimator: {
      pageTitle: "Quanto fio usar em cada peça de tricô",
      tag: "Receitas",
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
        "Compare o diâmetro em milímetros com os tamanhos das agulhas de tricô dos Estados Unidos, do Reino Unido e do Japão.",
      intro:
        "Uma agulha US 7 mede 4,5 mm de diâmetro e corresponde à japonesa número 8. Para refinar a busca, indique o sistema.",
      faqs: [
        {
          q: "Quanto mede uma agulha número 6?",
          a: "No Japão são 3,9 mm, nos Estados Unidos 4 mm e no sistema britânico antigo 5 mm. Confira a origem da receita.",
        },
        {
          q: "Por que há dois diâmetros para o mesmo tamanho?",
          a: "A numeração varia de uma marca para outra. Na tabela da KnitPro, o diâmetro vai de 12 a 12,75 mm para US 17 e de 15 a 16 mm para US 19. No catálogo da ChiaoGoo, a US 17 mede 12,75 mm e a US 19, 15 mm. Confira o diâmetro marcado na agulha e faça uma amostra.",
        },
        {
          q: "O que indicam os 60 cm de uma agulha circular?",
          a: "Geralmente indicam o comprimento de uma ponta à outra, incluindo o cabo. Para comparar a espessura com a de uma agulha reta, meça o diâmetro em milímetros na parte cilíndrica da agulha.",
        },
      ],
    },
    yarnWeightChart: {
      pageTitle: "Tabela de espessuras de fios para tricô",
      tag: "Espessura",
      description:
        "Compare DK, Worsted e outras espessuras. Estime a espessura de um fio sem rótulo pelo número de voltas por polegada.",
      intro:
        "O peso do novelo não indica a espessura do fio. Abra cada categoria para ver quantos pontos costumam caber em 4 polegadas (10,16 cm) em ponto meia, quais agulhas usar e que nomes procurar no rótulo.",
      faqs: [
        {
          q: "Qual é a categoria de um fio com 12 WPI?",
          a: "Pode ser Fine, Light ou Medium. Meça de novo sem esticar o fio e faça uma amostra em ponto meia.",
        },
        {
          q: "Posso trocar o fio por outro da mesma categoria?",
          a: "Com o novo fio, faça uma amostra no ponto indicado na receita. Lave a amostra, deixe secar e confira se a quantidade de pontos e de carreiras bate com a da receita. A fibra, a torção e o volume interferem no caimento mesmo quando a espessura é parecida.",
        },
        {
          q: "4-ply quer dizer quatro cabos?",
          a: "No Reino Unido e na Austrália também pode indicar a espessura. O número de cabos pode ser outro.",
        },
      ],
    },
    knittingAbbreviations: {
      tag: "Receitas em inglês",
      description:
        "Consulte 54 abreviaturas de tricô em inglês, o significado em português e como executar cada passo.",
      intro:
        "Busque pela sigla, pelo termo em inglês ou pela técnica em português. Dê prioridade à legenda da receita.",
      faqs: [
        {
          q: "Qual a diferença entre k2tog e ssk?",
          a: "As duas diminuições transformam dois pontos em um. Pelo direito do trabalho, k2tog inclina para a direita e ssk para a esquerda.",
        },
        {
          q: "Como faço M1L e M1R?",
          a: "Localize o fio horizontal entre dois pontos. Para M1L, levante o fio da frente para trás e faça um ponto meia pela alça de trás. Para M1R, levante o fio de trás para a frente e faça um ponto meia pela alça da frente. A torção fecha o furo.",
        },
        {
          q: "O que faço em pm e sm?",
          a: "Em pm, coloque um marcador na agulha direita. Em sm, passe o marcador da esquerda para a direita. Não conte o marcador como ponto.",
        },
      ],
    },
    knittingSizeCharts: {
      pageTitle: "Tabelas de medidas para tricô",
      tag: "Medidas",
      description:
        "Consulte as medidas do corpo em centímetros e polegadas, do bebê ao adulto, e veja como tirar medidas para gorros, luvas e meias.",
      intro:
        "Compare suas medidas com a tabela e depois com as da peça pronta na receita. Para calcular a folga, subtraia a medida do seu busto da circunferência do suéter pronto na altura do busto.",
      faqs: [
        {
          q: "Como medir o busto?",
          a: "Passe a fita métrica na horizontal pela parte mais larga sem apertar. Com 92 cm de busto e 8 cm de folga positiva, procure uma peça de 100 cm de circunferência.",
        },
        {
          q: "Para meias, basta medir o comprimento do pé?",
          a: "Em pé, meça do calcanhar ao dedo mais longo e tire a circunferência na parte mais larga perto dos dedos. A meia costuma ser um pouco menor para ficar ajustada.",
        },
        {
          q: "Onde medir a cabeça e a mão?",
          a: "Passe a fita acima das sobrancelhas e das orelhas, na altura da barra do gorro. Na mão dominante, passe a fita em volta da palma, logo abaixo da base dos dedos, sem incluir o polegar.",
        },
      ],
    },
  },
  needle: {
    label: "Buscar tamanho de agulha",
    help: "Digite 4,5 mm, US 7, UK 7 ou JP 8. Se você digitar só o número, a busca inclui todos os sistemas.",
    note: "Na antiga numeração britânica e canadense (UK), quanto maior o número, mais fina a agulha. O traço indica que não há equivalência na tabela. Para crochê, use outra tabela.",
    diameter: "Diâmetro",
    japan: "Japão",
    yarn: "Espessura aproximada do fio",
    count: "Tamanhos encontrados",
    empty: "Nenhum resultado. Confira a unidade ou limpe a busca.",
  },
  weightChart: {
    label: "Buscar por nome ou número CYC",
    names: "Nomes nos rótulos",
    gauge: "Pontos em 4 polegadas (cerca de 10 cm) em ponto meia",
    needles: "Agulhas sugeridas",
    wraps: "Voltas por polegada",
    uses: "Exemplos",
    convention:
      "A tabela e o cálculo de WPI usam as oito categorias anteriores e incluem de 1 a 4 WPI em Jumbo. A classificação atual distingue Jumbo 7 (3–4 WPI) e Giant 8 (2 WPI ou menos).",
    count: "Categorias encontradas",
    empty: "Tente outro nome ou limpe a busca.",
    examples: [
      "Xales rendados, toalhinhas",
      "Meias, roupa de bebê",
      "Cardigãs leves, luvas",
      "Suéteres, mantas de bebê",
      "Gorros, luvas",
      "Cachecóis grossos, mantas",
      "Golas, mantas grossas",
      "Mantas feitas com os braços",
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
    note: "Os pontos passam da agulha esquerda para a direita. Observe para que lado os aumentos e as diminuições se inclinam olhando pelo direito da peça em ponto meia. “Com o fio à frente” quer dizer que o fio fica entre você e o trabalho, mesmo quando você tricota pelo avesso.",
    label: "Buscar sigla ou técnica",
    example: "Ex. ssk, meia",
    filters: "Filtrar por técnica",
    count: "Abreviaturas encontradas",
    empty: "Mude a busca ou selecione todas as técnicas.",
    categories: {
      all: "Todas",
      "cast-on-bind-off": "Montagem e arremate",
      increases: "Aumentos",
      decreases: "Diminuições",
      cables: "Tranças",
      lace: "Rendas",
      general: "Termos básicos",
      "stitch-patterns": "Pontos",
    },
    entries: {
      CO: {
        term: "Montar pontos",
        action: "Monte na agulha a quantidade de pontos indicada na receita.",
      },
      BO: {
        term: "Arrematar",
        action: "Feche os pontos para impedir que o trabalho se desfaça.",
      },
      k: {
        term: "Ponto meia (m.)",
        action:
          "Com o fio atrás do trabalho, introduza a agulha direita no ponto da esquerda para a direita. Enrole o fio na agulha, puxe uma nova alça e solte o ponto da agulha esquerda.",
      },
      p: {
        term: "Ponto tricô (t.)",
        action:
          "Com o fio à frente do trabalho, introduza a agulha direita no ponto da direita para a esquerda. Enrole o fio na agulha, puxe uma nova alça e solte o ponto da agulha esquerda.",
      },
      "st(s)": {
        term: "Ponto (p.) ou pontos (pts.)",
        action: "Cada alça na agulha conta como um ponto.",
      },
      RS: {
        term: "Direito do trabalho",
        action: "O lado do trabalho que fica visível.",
      },
      WS: { term: "Avesso do trabalho", action: "O lado de trás do trabalho." },
      rep: {
        term: "Repetir",
        action: "Faça de novo o trecho indicado.",
      },
      beg: { term: "Início", action: "Início da carreira ou volta." },
      rem: { term: "Restante", action: "Pontos restantes na agulha." },
      cont: {
        term: "Continuar",
        action:
          "Continue tricotando como antes, mantendo o desenho dos pontos.",
      },
      alt: {
        term: "Alternado",
        action:
          "Por exemplo, em carreiras alternadas significa uma carreira sim, outra não.",
      },
      approx: {
        term: "Aproximadamente",
        action: "A medida ou a quantidade indicada é uma estimativa.",
      },
      tbl: {
        term: "Pela alça de trás",
        action: "Trabalhe pela alça de trás do ponto.",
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
        term: "Passar sem fazer",
        action:
          "Passe o ponto da agulha esquerda para a direita sem tricotar. Veja na receita se é para passar o ponto em meia ou em tricô.",
      },
      "sl st": {
        term: "Ponto sem fazer",
        action:
          "Passe um ponto sem fazer. Confira na receita se a agulha entra como para fazer meia ou tricô e onde fica o fio.",
      },
      pm: {
        term: "Colocar marcador",
        action: "Coloque um marcador na agulha direita.",
      },
      sm: {
        term: "Passar o marcador",
        action: "Passe o marcador da agulha esquerda para a direita.",
      },
      MC: {
        term: "Cor principal",
        action: "A cor de base da peça.",
      },
      CC: {
        term: "Cor de contraste",
        action:
          "Cor que você usa junto com a principal. Pode haver mais de uma.",
      },
      "dpn(s)": {
        term: "Agulhas de duas pontas",
        action:
          "Agulhas com uma ponta em cada extremidade. Servem para tricotar em círculo peças de circunferência pequena, como meias.",
      },
      cn: {
        term: "Agulha auxiliar para tranças",
        action:
          "Agulha curta usada para segurar os pontos ao trabalhar as tranças.",
      },
      "rnd(s)": {
        term: "Volta",
        action: "Uma volta completa em tricô circular.",
      },
      M1: {
        term: "Aumentar 1 ponto",
        action:
          "Em geral, você levanta o fio entre dois pontos e faz um ponto meia torcido. Confira na receita o tipo de aumento e para que lado ele deve se inclinar.",
      },
      M1L: {
        term: "Aumento inclinado para a esquerda",
        action:
          "Com a agulha esquerda, levante de frente para trás o fio que liga os dois pontos. Faça um ponto meia pela alça de trás.",
      },
      M1R: {
        term: "Aumento inclinado para a direita",
        action:
          "Com a agulha esquerda, levante de trás para a frente o fio que liga os dois pontos. Faça um ponto meia pela alça da frente.",
      },
      kfb: {
        term: "Ponto meia pelas alças da frente e de trás",
        action:
          "Faça um ponto meia sem soltar o ponto da agulha esquerda. Faça mais um ponto meia pela alça de trás do mesmo ponto e só então solte o ponto da agulha esquerda.",
      },
      pfb: {
        term: "Ponto tricô pelas alças da frente e de trás",
        action:
          "Faça um ponto tricô sem soltar o ponto da agulha esquerda. Faça mais um ponto tricô pela alça de trás do mesmo ponto e só então solte o ponto da agulha esquerda.",
      },
      yo: {
        term: "Laçada (laç.)",
        action:
          "Passe o fio por cima da agulha direita para formar um novo ponto. Em geral, fica um furinho.",
      },
      inc: { term: "Aumento (aum.)", action: "Adicione pontos ao trabalho." },
      k2tog: {
        term: "Dois pontos juntos em meia (2pjm)",
        action:
          "Faça dois pontos juntos em meia. A diminuição fica inclinada para a direita.",
      },
      p2tog: {
        term: "Dois pontos juntos em tricô (2pjt)",
        action: "Tricote dois pontos juntos em tricô para obter um só.",
      },
      ssk: {
        term: "Deslizar, deslizar, tricotar juntos em meia (SSK)",
        action:
          "Passe dois pontos sem fazer, um de cada vez, como se fosse fazer meia. Devolva os dois à agulha esquerda sem virá-los e faça os dois juntos em meia pelas alças de trás. A diminuição se inclina para a esquerda.",
      },
      skp: {
        term: "Mate simples (ms)",
        action:
          "Passe um ponto sem fazer como se fosse fazer meia. Faça o próximo em meia e passe o ponto sem fazer por cima do que acabou de tricotar.",
      },
      sk2p: {
        term: "Mate duplo (md)",
        action:
          "Passe um ponto sem fazer como se fosse fazer meia. Faça dois pontos juntos em meia e passe o ponto sem fazer por cima do ponto que se formou.",
      },
      s2kp: {
        term: "Mate duplo centrado (mdc)",
        action:
          "Passe dois pontos de uma só vez, como se fosse fazer dois juntos em meia. Faça o próximo em meia e passe os dois pontos que ficaram sem fazer, de uma só vez, por cima do ponto que acabou de tricotar.",
      },
      CDD: {
        term: "Diminuição dupla centrada",
        action:
          "Diminua de três pontos para um, deixando o ponto do meio por cima. Uma opção é o mate duplo centrado descrito em s2kp. Siga a técnica indicada na receita.",
      },
      psso: {
        term: "Passar o ponto sem fazer por cima",
        action:
          "Com a agulha esquerda, passe o ponto sem fazer por cima do último ponto tricotado.",
      },
      dec: { term: "Diminuição (dim.)", action: "Reduza o número de pontos." },
      C4F: {
        term: "Trança de 4 pontos, à frente",
        action:
          "Passe 2 pontos para a agulha auxiliar e deixe-a à frente do trabalho. Tricote 2 pontos em meia e depois, também em meia, os 2 pontos da agulha auxiliar.",
      },
      C4B: {
        term: "Trança de 4 pontos, atrás",
        action:
          "Passe 2 pontos para a agulha auxiliar e deixe-a atrás do trabalho. Tricote 2 pontos em meia e depois, também em meia, os 2 pontos da agulha auxiliar.",
      },
      C6F: {
        term: "Trança de 6 pontos, à frente",
        action:
          "Passe 3 pontos para a agulha auxiliar e deixe-a à frente do trabalho. Tricote 3 pontos em meia e depois, também em meia, os 3 pontos da agulha auxiliar.",
      },
      C6B: {
        term: "Trança de 6 pontos, atrás",
        action:
          "Passe 3 pontos para a agulha auxiliar e deixe-a atrás do trabalho. Tricote 3 pontos em meia e depois, também em meia, os 3 pontos da agulha auxiliar.",
      },
      T2F: {
        term: "Cruzar dois pontos pela frente",
        action:
          "Deixe um ponto em espera à frente, tricote o próximo e depois o que ficou em espera. A receita indica quais pontos fazer em meia e quais fazer em tricô.",
      },
      T2B: {
        term: "Cruzar dois pontos por trás",
        action:
          "Deixe um ponto em espera atrás, tricote o próximo e depois o que ficou em espera. A receita indica quais pontos fazer em meia e quais fazer em tricô.",
      },
      "St st": {
        term: "Ponto meia",
        action:
          "Tricote em meia pelo direito e em tricô pelo avesso. Em círculo, com o direito da peça para fora, tricote todas as voltas em meia.",
      },
      "g st": {
        term: "Cordões de tricô",
        action:
          "Em carreiras de ida e volta, faça todas em meia ou todas em tricô. Em círculo, alterne uma volta em meia e outra em tricô.",
      },
      "rev St st": {
        term: "Ponto meia do avesso",
        action:
          "Em carreiras de ida e volta, faça tricô pelo direito e meia pelo avesso. Em círculo, com o direito da peça para fora, faça todas as voltas em tricô.",
      },
      rib: {
        term: "Ponto de barra ou ponto sanfona",
        action:
          "Alterne meia e tricô conforme a receita. Depois, trabalhe os pontos como se apresentam.",
      },
      "moss st": {
        term: "Variante do ponto arroz",
        action:
          "Alterne meia e tricô. Confira se a receita inverte os pontos a cada carreira ou a cada duas.",
      },
      "seed st": {
        term: "Ponto arroz",
        action:
          "Alterne 1 meia e 1 tricô, invertendo os pontos a cada carreira.",
      },
      MB: {
        term: "Fazer uma bolinha",
        action:
          "Faça vários pontos no mesmo ponto. Trabalhe algumas carreiras só nesses pontos e depois junte-os em um só, conforme a receita.",
      },
    },
  },
  size: {
    baby: "Bebês",
    child: "Crianças",
    youth: "Jovens",
    women: "Mulheres",
    men: "Homens",
    accessories: "Acessórios",
    months: " meses",
    years: " anos",
    measure: "Medida",
    chest: "Busto ou tórax",
    back: "Da nuca à cintura",
    longBack: "Da nuca ao quadril",
    shoulder: "Largura dos ombros",
    underarm: "Da axila ao punho",
    arm: "Circunferência do braço",
    armhole: "Profundidade da cava",
    waist: "Cintura",
    hip: "Quadril",
    sleeve: "Da nuca ao punho pelo ombro",
    preterm: "Prematuros",
    infant: "Bebês",
    toddler: "Primeira infância",
    older: "Pré-adolescentes",
    hats: "Circunferência da cabeça para gorros",
    socks: "Comprimento do pé para meias",
    gloves: "Circunferência da palma para luvas",
    group: "Grupo e tamanho",
    shoe: "Calçado US e idade aproximada",
    circumference: "Circunferência",
    foot: "Comprimento do pé",
    select: "Escolha o tamanho",
    unavailable: "Sem confirmação",
    unit: "Unidade de comprimento",
    inches: "Polegadas",
    inchUnit: "pol",
    note: "Medidas do corpo segundo o Craft Yarn Council (CYC). Para crianças e jovens, US é o tamanho americano, não a idade nem a altura. Para os bebês, a idade em meses é apenas uma referência. Em adultos, 2XL a 5XL correspondem a 2X a 5X do CYC.",
    missing:
      "O CYC arredonda centímetros e polegadas separadamente. Em seis casos, os valores não batem e a tabela mostra “Sem confirmação” nas duas unidades. Tire as medidas e compare com a receita.",
    guide: "Como tirar medidas e escolher a folga",
    measuring:
      "Meça a largura das costas de ombro a ombro. Para saber o comprimento, meça pelo centro das costas, do ossinho saliente na base da nuca até a cintura. Na tabela masculina, a medida vai até o quadril. Para medir a profundidade da cava, desça a fita na vertical da ponta do ombro até a altura da axila. Dobre um pouco o cotovelo para medir da axila ao punho. Com o braço esticado, meça do centro da nuca até o punho, passando pelo ombro. Meça a cintura na parte mais estreita e o quadril na mais larga. Com o braço relaxado, meça a circunferência na parte mais larga acima do cotovelo.",
    fit: "Se o seu busto mede 91,5 cm e o do suéter pronto mede 101,5 cm, a folga é de 10 cm. Se as medidas forem iguais, a folga é zero. Se a circunferência do suéter for de 5 a 10 cm menor que a do seu busto, a folga é negativa e a peça fica bem justa. Como referência, acrescente de 5 a 10 cm para um caimento normal, de 10 a 15 cm para um mais solto e pelo menos 15 cm para uma peça bem ampla. As medidas da peça pronta já incluem a folga. Na dúvida entre dois tamanhos, confira também a circunferência do braço se a manga for justa e a do quadril se a peça chegar até lá. Depois de lavar e secar a amostra, confira se a quantidade de pontos e carreiras bate com a da receita.",
    source:
      "A circunferência do braço no tamanho feminino 5XL (19,5 polegadas) e a medida das costas até o quadril na tabela masculina seguem o documento do CYC.",
    sources: {
      "body-sizing": "Como tirar medidas e escolher a folga",
      "baby-size-chart": "Bebês",
      "child-youth-sizes": "Crianças / Jovens",
      "woman-size": "Mulheres",
      "man-size": "Homens",
      "head-circumference-chart": "Circunferência da cabeça para gorros",
      "foot-size-charts": "Comprimento do pé para meias",
      "hand-size-charts": "Circunferência da palma para luvas",
    },
  },
};
