import { yarnReferenceCopy } from "../yarnReference";
const yarn = yarnReferenceCopy["es"];
export default {
  index: {
    title: "Guías para tejer a dos agujas",
    intro:
      "¿Cuántos puntos necesitas para una bufanda? Aprende a elegir el hilo, medir la muestra, leer el patrón y recuperar un punto suelto.",
    category: "Temas de las guías",
  },
  intro:
    "Calcula cuántos puntos montar y consulta cuánto hilo pide cada patrón. Compara medidas, agujas y grosores de hilo y busca abreviaturas en inglés.",
  related: "Guías relacionadas",
  toolsTitle: "Calculadoras y tablas para tejer a dos agujas",
  tools: {
    castOnCalculator: {
      tag: "Montaje",
      description:
        "Calcula los puntos que necesitas para un ancho o contorno y ajústalos a la repetición del dibujo.",
      intro:
        "Teje la muestra con el mismo hilo, las mismas agujas y el mismo punto que usarás en la labor. Lávala y, una vez seca, cuenta cuántos puntos caben en 10 cm en el centro. Introduce ese número y el ancho final en centímetros. Si vas a tejer en circular, haz la muestra del mismo modo e introduce el contorno final en lugar del ancho. Si trabajas en pulgadas, cuenta los puntos en 4 pulgadas e introduce el ancho o el contorno en esa misma unidad. Al cambiar de unidad, los valores no se convierten. Vuelve a introducirlos.",
      faqs: [
        {
          q: "¿Puedo introducir fracciones de punto?",
          a: "Sí. Con 21,5 puntos en 10 cm, el cálculo para 20 cm da 43 puntos. La calculadora redondea al número par más cercano. Como 42 y 44 están a la misma distancia de 43, redondea hacia arriba y muestra 44. Si el ancho es muy pequeño y el resultado se redondea a 0, comprueba la unidad y las medidas antes de montar los puntos.",
        },
        {
          q: "¿Cuántos puntos monto para el elástico?",
          a: "Para tejer el elástico 1×1 en circular necesitas un número par de puntos. Si el cálculo sin redondear da 43 puntos, compara el contorno que obtendrías con 42 puntos y con 44. Para el elástico 2×2 en circular necesitas un múltiplo de 4. Si la calculadora indica 46 puntos, elige entre 44 y 48 según el contorno que busques. Si tejes en plano, comprueba si tienes que añadir puntos de orillo.",
        },
        {
          q: "¿Uso el contorno de la cabeza?",
          a: "Muchos gorros se tejen algo más pequeños para que queden sujetos. Si el patrón indica holgura negativa, introduce el contorno final del gorro, que será menor que el de la cabeza.",
        },
      ],
    },
    yarnEstimator: {
      tag: "Hilo necesario",
      description: yarn.description,
      intro: yarn.intro,
      faqs: [
        { q: yarn.methodTitle, a: yarn.method },
        { q: yarn.adviceTitle, a: yarn.advice },
      ],
    },
    needleSizeChart: {
      tag: "Agujas",
      description:
        "Compara el diámetro de las agujas de punto en milímetros con la numeración de Estados Unidos, Reino Unido y Japón.",
      intro:
        "Una aguja US 7 mide 4,5 mm de diámetro y corresponde a una japonesa del 8. Para afinar la búsqueda, indica el sistema.",
      faqs: [
        {
          q: "¿Qué diámetro tiene una aguja del 6?",
          a: "Una aguja del 6 mide 3,9 mm en Japón, 4 mm en EE. UU. y 5 mm en el antiguo sistema británico. Comprueba el origen del patrón.",
        },
        {
          q: "¿Por qué hay varios diámetros para un mismo número de aguja?",
          a: "Cada fabricante usa su propia tabla de equivalencias. En la de KnitPro, US 17 abarca de 12 a 12,75 mm y US 19 de 15 a 16 mm. En el catálogo de ChiaoGoo corresponden a 12,75 y 15 mm, respectivamente. Comprueba el diámetro grabado y teje una muestra.",
        },
        {
          q: "¿Qué indican los 60 cm de unas agujas circulares?",
          a: "Suelen indicar la longitud de punta a punta, incluido el cable. Para comparar el grosor con el de unas agujas rectas, mide el diámetro en milímetros en la parte recta de la aguja.",
        },
      ],
    },
    yarnWeightChart: {
      tag: "Grosor",
      description:
        "Compara hilos DK, Worsted y otros grosores. Estima la categoría de un hilo sin etiqueta contando cuántas vueltas caben en una pulgada.",
      intro:
        "El grosor del hilo y el peso del ovillo son dos cosas distintas. Abre cada categoría para ver cuántos puntos suelen caber en 4 pulgadas (10,16 cm) a punto jersey, qué agujas se recomiendan y qué nombres aparecen en las etiquetas.",
      faqs: [
        {
          q: "¿A qué categoría corresponden 12 WPI?",
          a: "A 12 WPI se solapan los intervalos de Fine, Light y Medium. Repite la medición sin tensar la hebra y teje una muestra a punto jersey.",
        },
        {
          q: "¿Puedo sustituir un hilo por otro de la misma categoría?",
          a: "Teje una muestra con el nuevo hilo en el punto que indica el patrón. Lávala, déjala secar y comprueba si el número de puntos y de vueltas coincide con el del patrón. Fíjate también en la caída. Puede cambiar con la torsión, la fibra y el volumen del hilo aunque el grosor sea el mismo.",
        },
        {
          q: "¿4-ply son cuatro cabos?",
          a: "En el Reino Unido y Australia también se usa para nombrar un grosor. El hilo puede tener otro número de cabos.",
        },
      ],
    },
    knittingAbbreviations: {
      tag: "Patrones en inglés",
      description:
        "Consulta 54 abreviaturas de punto en inglés, su significado en español y cómo tejer cada paso.",
      intro:
        "Busca una abreviatura, el nombre en inglés o la técnica en español. Si el patrón tiene su propia leyenda, sigue sus indicaciones.",
      faqs: [
        {
          q: "¿En qué se diferencian k2tog y ssk?",
          a: "Ambas convierten dos puntos en uno. Por el derecho de la labor, k2tog se inclina hacia la derecha y ssk hacia la izquierda.",
        },
        {
          q: "¿Cómo hago M1L y M1R?",
          a: "Localiza la hebra horizontal entre dos puntos. Para M1L, levántala de delante hacia atrás y téjela del derecho por detrás. Para M1R, levántala de atrás hacia delante y téjela del derecho por delante. Al retorcerla cierras el hueco.",
        },
        {
          q: "¿Qué hago con pm y sm?",
          a: "Con pm coloca un marcador en la aguja derecha. Con sm pasa el que ya tienes de la izquierda a la derecha. El marcador no cuenta como punto.",
        },
      ],
    },
    knittingSizeCharts: {
      tag: "Tallas",
      description:
        "Consulta medidas corporales en centímetros y pulgadas desde bebé hasta adulto y toma medidas para gorros, guantes y calcetines.",
      intro:
        "Busca tus medidas en la tabla. Para saber cuánta holgura tendrá la prenda, resta tu contorno de pecho del contorno de la prenda terminada que indica el patrón.",
      faqs: [
        {
          q: "¿Dónde mido el pecho?",
          a: "Rodea la parte más ancha con la cinta horizontal, sin apretar. Con 92 cm de pecho y 8 cm de holgura positiva, busca una prenda de 100 cm de contorno.",
        },
        {
          q: "¿Basta el largo del pie para tejer calcetines?",
          a: "Con el pie apoyado en el suelo, mide desde el talón hasta el dedo más largo y rodea también la parte más ancha del antepié. El calcetín suele ser algo más pequeño para ajustarse.",
        },
        {
          q: "¿Dónde mido la cabeza y la mano?",
          a: "Pasa la cinta por encima de las cejas y las orejas, donde irá el borde del gorro. Rodea con la cinta la palma de la mano dominante, justo por debajo de los nudillos, sin incluir el pulgar.",
        },
      ],
    },
  },
  needle: {
    label: "Buscar número de aguja",
    help: "Prueba con 4,5 mm, US 7, UK 7 o JP 8. Si escribes solo un número, la búsqueda abarca todos los sistemas.",
    note: "En la antigua numeración británica y canadiense (UK), cuanto mayor es el número, más fina es la aguja. La raya indica que no hay equivalencia en la tabla. Para el ganchillo se usa otra tabla.",
    diameter: "Diámetro",
    japan: "Japón",
    yarn: "Grosor de hilo orientativo",
    count: "Diámetros encontrados",
    empty: "No hay resultados. Comprueba la unidad o borra la búsqueda.",
  },
  weightChart: {
    label: "Buscar nombre o número CYC",
    names: "Nombres en etiquetas",
    gauge: "Puntos en 4 pulgadas (unos 10 cm) a punto jersey",
    needles: "Agujas orientativas",
    wraps: "Vueltas por pulgada",
    uses: "Ejemplos",
    convention:
      "Esta tabla y el cálculo de WPI usan las ocho categorías anteriores, con 1–4 WPI en Jumbo. La clasificación actual distingue Jumbo 7 (3–4 WPI) y Giant 8 (2 WPI o menos).",
    count: "Categorías encontradas",
    empty: "Prueba con otro nombre o borra la búsqueda.",
    examples: [
      "Chales calados, tapetes",
      "Calcetines, ropa de bebé",
      "Chaquetas ligeras, guantes",
      "Jerséis, mantas de bebé",
      "Gorros, manoplas",
      "Bufandas gruesas, mantas",
      "Cuellos, mantas gruesas",
      "Mantas tejidas con los brazos",
    ],
    terms: [
      "Para encaje",
      "Superfino",
      "Fino",
      "Ligero",
      "Medio",
      "Grueso",
      "Muy grueso",
      "Ultragrueso",
    ],
  },
  glossary: {
    note: "Aquí los puntos pasan de la aguja izquierda a la derecha. Mira la inclinación de los aumentos y las disminuciones por el derecho de la labor en punto jersey. «Con la hebra delante» significa que la hebra queda hacia ti, incluso cuando tejes por el revés.",
    label: "Buscar abreviatura o técnica",
    example: "Ej. ssk, punto del derecho",
    filters: "Filtrar por técnica",
    count: "Abreviaturas encontradas",
    empty: "Cambia la búsqueda o selecciona todas las técnicas.",
    categories: {
      all: "Todas",
      "cast-on-bind-off": "Montaje y cierre",
      increases: "Aumentos",
      decreases: "Disminuciones",
      cables: "Trenzas",
      lace: "Calados",
      general: "Términos básicos",
      "stitch-patterns": "Puntos",
    },
    entries: {
      CO: {
        term: "Montar puntos",
        action: "Formar en la aguja los puntos con los que se empieza a tejer.",
      },
      BO: {
        term: "Cerrar o rematar puntos",
        action:
          "Cerrar tantos puntos como indique el patrón para que no se deshaga el tejido.",
      },
      k: {
        term: "Punto del derecho (p. der., d)",
        action:
          "Con la hebra detrás de la labor, introducir la aguja derecha en el punto de izquierda a derecha, rodear la aguja con la hebra y sacar un punto nuevo. Soltar el punto de la aguja izquierda.",
      },
      p: {
        term: "Punto del revés (p. rev., r)",
        action:
          "Con la hebra delante de la labor, introducir la aguja derecha en el punto de derecha a izquierda, rodear la aguja con la hebra y sacar un punto nuevo. Soltar el punto de la aguja izquierda.",
      },
      "st(s)": {
        term: "Punto (p.) o puntos (pts.)",
        action: "Uno o más bucles en la aguja.",
      },
      RS: {
        term: "Derecho de la labor (LD)",
        action: "El lado de la labor que quedará visible.",
      },
      WS: {
        term: "Revés de la labor (LR)",
        action: "La cara opuesta al derecho de la labor.",
      },
      rep: {
        term: "Repetir (rep.)",
        action: "Volver a tejer el tramo indicado.",
      },
      beg: { term: "Comienzo", action: "Inicio de la hilera o vuelta." },
      rem: { term: "Restante", action: "Puntos que quedan en la aguja." },
      cont: {
        term: "Continuar",
        action: "Seguir tejiendo como hasta ahora, respetando el dibujo.",
      },
      alt: {
        term: "Alterno",
        action:
          "«En hileras alternas» significa que se hace en una hilera sí y en la siguiente no.",
      },
      approx: {
        term: "Aproximadamente",
        action: "La medida o la cantidad indicada es orientativa.",
      },
      tbl: {
        term: "A través del bucle trasero",
        action: "Tejer por el bucle posterior del punto.",
      },
      wyif: {
        term: "Con el hilo delante",
        action: "Mantener el hilo delante de la labor.",
      },
      wyib: {
        term: "Con el hilo detrás",
        action: "Mantener el hilo detrás de la labor.",
      },
      sl: {
        term: "Deslizar",
        action:
          "Pasar el punto de la aguja izquierda a la derecha sin tejerlo. El patrón indica si se desliza como para tejerlo del derecho o del revés.",
      },
      "sl st": {
        term: "Punto deslizado",
        action:
          "Pasar un punto sin tejerlo. Comprobar el sentido y la posición de la hebra en el patrón.",
      },
      pm: {
        term: "Colocar marcador",
        action: "Colocar un marcador en la aguja derecha.",
      },
      sm: {
        term: "Deslizar el marcador",
        action: "Pasar el marcador de la aguja izquierda a la derecha.",
      },
      MC: {
        term: "Color principal",
        action: "El color de fondo de la labor.",
      },
      CC: {
        term: "Color de contraste",
        action: "Color que se combina con el principal. Puede haber varios.",
      },
      "dpn(s)": {
        term: "Agujas de doble punta",
        action:
          "Agujas con punta en ambos extremos para tejer en circular, por ejemplo, los dedos de un guante.",
      },
      cn: {
        term: "Aguja auxiliar para trenzas",
        action:
          "Aguja corta para mantener los puntos en espera al tejer trenzas.",
      },
      "rnd(s)": {
        term: "Vuelta",
        action: "Una vuelta completa en tejido circular.",
      },
      M1: {
        term: "Aumentar 1 punto",
        action:
          "Lo habitual es levantar la hebra entre dos puntos y tejerla retorcida. Seguir el patrón para elegir el tipo de aumento y la inclinación.",
      },
      M1L: {
        term: "Aumento intercalado inclinado a la izquierda",
        action:
          "Con la aguja izquierda, levantar de delante hacia atrás la hebra que une los dos puntos. Tejerla del derecho por detrás.",
      },
      M1R: {
        term: "Aumento intercalado inclinado a la derecha",
        action:
          "Con la aguja izquierda, levantar de atrás hacia delante la hebra que une los dos puntos. Tejerla del derecho por delante.",
      },
      kfb: {
        term: "Tejer del derecho por delante y por detrás",
        action:
          "Tejer un punto del derecho sin soltarlo de la aguja izquierda. Volver a tejerlo del derecho por detrás y soltarlo.",
      },
      pfb: {
        term: "Tejer del revés por delante y por detrás",
        action:
          "Tejer un punto del revés sin soltarlo de la aguja izquierda. Volver a tejerlo del revés por detrás y soltarlo.",
      },
      yo: {
        term: "Lazada o hebra",
        action:
          "Pasar la hebra por encima de la aguja derecha para formar un punto nuevo. Suele quedar un agujerito.",
      },
      inc: { term: "Aumento (aum.)", action: "Añadir puntos al trabajo." },
      k2tog: {
        term: "Dos puntos juntos del derecho (2 p. juntos der.)",
        action:
          "Disminución inclinada hacia la derecha. Tejer dos puntos juntos del derecho como uno solo.",
      },
      p2tog: {
        term: "Tejer 2 puntos juntos del revés",
        action: "Tejer dos puntos juntos del revés como uno solo.",
      },
      ssk: {
        term: "Disminución inclinada a la izquierda (deslizar, deslizar, tejer)",
        action:
          "Deslizar dos puntos de uno en uno como para tejerlos del derecho. Introducir la aguja izquierda en ambos y tejerlos juntos del derecho por detrás.",
      },
      skp: {
        term: "Surjete simple",
        action:
          "Deslizar un punto como para tejerlo del derecho, tejer el siguiente del derecho y pasar el deslizado por encima del que se acaba de tejer.",
      },
      sk2p: {
        term: "Surjete doble",
        action:
          "Deslizar un punto como para tejerlo del derecho, tejer dos juntos del derecho y pasar el deslizado por encima del punto resultante.",
      },
      s2kp: {
        term: "Doble disminución centrada",
        action:
          "Introducir la aguja como para tejer dos puntos juntos del derecho y deslizarlos a la vez sin tejerlos. Tejer el siguiente del derecho y pasar los dos puntos deslizados juntos por encima del que se acaba de tejer.",
      },
      CDD: {
        term: "Disminución doble centrada (DDC)",
        action:
          "Reducir tres puntos a uno de forma que el punto central quede encima. Una forma de hacerlo es s2kp. Seguir las indicaciones del patrón.",
      },
      psso: {
        term: "Pasar el punto deslizado por encima",
        action:
          "Con la punta de la aguja izquierda, pasar el punto deslizado por encima del último punto tejido y soltarlo de la aguja derecha.",
      },
      dec: {
        term: "Disminución (dism.)",
        action: "Reducir el número de puntos.",
      },
      C4F: {
        term: "Trenza de 4 puntos, por delante",
        action:
          "Deslizar 2 puntos a la aguja auxiliar y mantenerlos por delante de la labor, tejer 2 del derecho y después los 2 de la aguja auxiliar del derecho.",
      },
      C4B: {
        term: "Trenza de 4 puntos, por detrás",
        action:
          "Deslizar 2 puntos a la aguja auxiliar y mantenerlos por detrás de la labor, tejer 2 del derecho y después los 2 de la aguja auxiliar del derecho.",
      },
      C6F: {
        term: "Trenza de 6 puntos, por delante",
        action:
          "Deslizar 3 puntos a la aguja auxiliar y mantenerlos por delante de la labor, tejer 3 del derecho y después los 3 de la aguja auxiliar del derecho.",
      },
      C6B: {
        term: "Trenza de 6 puntos, por detrás",
        action:
          "Deslizar 3 puntos a la aguja auxiliar y mantenerlos por detrás de la labor, tejer 3 del derecho y después los 3 de la aguja auxiliar del derecho.",
      },
      T2F: {
        term: "Cruce de dos puntos por delante",
        action:
          "Dejar un punto en espera delante, tejer el siguiente y luego el reservado. Seguir el patrón para derechos y reveses.",
      },
      T2B: {
        term: "Cruce de dos puntos por detrás",
        action:
          "Dejar un punto en espera detrás, tejer el siguiente y luego el reservado. Seguir el patrón para derechos y reveses.",
      },
      "St st": {
        term: "Punto jersey",
        action:
          "En plano, tejer del derecho por el LD y del revés por el LR. En circular, con el derecho hacia ti, tejer todas las vueltas del derecho.",
      },
      "g st": {
        term: "Punto bobo, musgo o Santa Clara",
        action:
          "Tejer todas las hileras del derecho en plano. En circular alternar una vuelta del derecho y otra del revés.",
      },
      "rev St st": {
        term: "Punto jersey revés",
        action:
          "En plano, tejer del revés por el LD y del derecho por el LR. En circular, con el derecho hacia ti, tejer todas las vueltas del revés.",
      },
      rib: {
        term: "Punto elástico",
        action:
          "Alternar puntos del derecho y del revés según el motivo. En las siguientes hileras tejer los puntos como se presentan.",
      },
      "moss st": {
        term: "Variante del punto de arroz",
        action:
          "Alternar derecho y revés. Comprobar si el patrón invierte los puntos en cada hilera o cada dos.",
      },
      "seed st": {
        term: "Punto de arroz",
        action:
          "Alternar un derecho y un revés. En la hilera siguiente tejer del revés los que se presentan del derecho y viceversa.",
      },
      MB: {
        term: "Hacer un bodoque o una mota",
        action:
          "Sacar varios puntos de uno, tejer unas hileras solo sobre esos puntos y volver a reducirlos a uno según el patrón.",
      },
    },
  },
  size: {
    baby: "Bebés",
    child: "Infantil",
    youth: "Juvenil",
    women: "Mujeres",
    men: "Hombres",
    accessories: "Accesorios",
    months: " meses",
    years: " años",
    measure: "Medida",
    chest: "Pecho",
    back: "De la nuca a la cintura",
    longBack: "De la nuca a la cadera",
    shoulder: "De hombro a hombro",
    underarm: "De la axila a la muñeca",
    arm: "Contorno del brazo",
    armhole: "Profundidad de sisa",
    waist: "Cintura",
    hip: "Cadera",
    sleeve: "De la nuca a la muñeca por el hombro",
    preterm: "Prematuro",
    infant: "Bebé",
    toddler: "Primera infancia",
    older: "Preadolescencia",
    hats: "Contorno de cabeza para gorros",
    socks: "Largo del pie para calcetines",
    gloves: "Contorno de la palma para guantes",
    group: "Grupo y talla",
    shoe: "Calzado US y edad orientativa",
    circumference: "Contorno",
    foot: "Largo del pie",
    select: "Elige la talla",
    unavailable: "Sin confirmar",
    unit: "Unidad de longitud",
    inches: "Pulgadas",
    inchUnit: "pulg",
    note: "Son medidas corporales del Craft Yarn Council (CYC). En las tallas infantiles y juveniles, US indica la talla estadounidense, no la edad ni la estatura. Los meses del bebé son orientativos. En adultos, 2XL a 5XL corresponden a 2X a 5X del CYC.",
    missing:
      "El CYC redondea por separado los centímetros y las pulgadas. En seis casos los datos no concuerdan y verás «Sin confirmar» en ambas unidades. Toma la medida y compárala con el patrón.",
    guide: "Cómo tomar medidas y elegir la holgura",
    measuring:
      "Mide el ancho de la espalda de hombro a hombro. Para el largo, mide por el centro de la espalda desde la vértebra que sobresale en la base de la nuca hasta la cintura. En la tabla de hombres, mide hasta la cadera. Para saber la profundidad de la sisa, mide en vertical desde el extremo del hombro hasta la altura de la axila. Dobla un poco el codo para medir de la axila a la muñeca. Con el brazo extendido, mide desde el centro de la nuca hasta la muñeca, pasando por el hombro. Mide la cintura por la parte más estrecha y la cadera por la más ancha. Con el brazo relajado, mide su contorno por la parte más ancha, por encima del codo.",
    fit: "Si tu contorno de pecho es de 91,5 cm y el del jersey terminado es de 101,5 cm, tendrás 10 cm de holgura. Si coinciden, la holgura es cero. Si el contorno del jersey mide de 5 a 10 cm menos que el tuyo, la holgura es negativa y el jersey queda muy ceñido. Para un ajuste clásico, calcula 5–10 cm de holgura positiva. Para una prenda amplia, 10–15 cm, y para una muy amplia, 15 cm o más. Las medidas de la prenda terminada ya incluyen la holgura. Si dudas entre dos tallas, fíjate también en el contorno del brazo si la manga es estrecha y en el de la cadera si la prenda llega hasta allí. Lava y seca la muestra antes de comprobar si tu tensión coincide con la del patrón.",
    source:
      "Para el contorno del brazo en la talla 5XL de mujer (19,5 pulgadas) y el largo de espalda hasta la cadera en las tallas de hombre, usamos las medidas del documento del CYC.",
    sources: {
      "body-sizing": "Cómo tomar medidas y elegir la holgura",
      "baby-size-chart": "Bebés",
      "child-youth-sizes": "Tallas infantiles y juveniles",
      "woman-size": "Mujeres",
      "man-size": "Hombres",
      "head-circumference-chart": "Contorno de cabeza para gorros",
      "foot-size-charts": "Largo del pie para calcetines",
      "hand-size-charts": "Contorno de la palma para guantes",
    },
  },
};
