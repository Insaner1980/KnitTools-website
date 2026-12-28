import { yarnReferenceCopy } from "../yarnReference";
const yarn = yarnReferenceCopy["it"];
export default {
  index: {
    title: "Guide per lavorare a maglia",
    intro:
      "Quante maglie servono per una sciarpa? Scopri come scegliere il filato, misurare il campione, seguire le istruzioni di un modello e recuperare una maglia caduta.",
    category: "Argomenti delle guide",
  },
  intro:
    "Calcola quante maglie avviare, confronta le quantità di filato e consulta le tabelle delle misure e dei ferri. Cerca le abbreviazioni dei modelli in inglese.",
  related: "Guide correlate",
  toolsTitle: "Calcolatori e tabelle per il lavoro a maglia",
  tools: {
    castOnCalculator: {
      tag: "Avvio",
      description:
        "Calcola quante maglie avviare per la larghezza o la circonferenza desiderata e adatta il numero di maglie al motivo.",
      intro:
        "Lavora il campione con lo stesso filato, gli stessi ferri e lo stesso punto che userai per il capo. Lavalo e lascialo asciugare, poi conta le maglie in 10 cm al centro del campione. Inserisci il numero di maglie e la larghezza del pezzo finito in centimetri. Se lavori in tondo, prepara anche il campione in tondo e indica la circonferenza finale al posto della larghezza. Se scegli i pollici, conta le maglie in 4 pollici e usa la stessa unità per la larghezza o la circonferenza. Quando cambi unità, reinserisci i valori perché il calcolatore non li converte.",
      faqs: [
        {
          q: "Conto anche le mezze maglie?",
          a: "Sì. Con 21,5 maglie in 10 cm il calcolo per 20 cm dà 43 maglie. Il calcolatore arrotonda al numero pari più vicino. A parità di distanza sceglie quello superiore, quindi indica 44 maglie. Se la larghezza è molto piccola e il risultato arrotondato è 0, ricontrolla le misure e l’unità scelta prima di avviare le maglie.",
        },
        {
          q: "E per le coste?",
          a: "Per lavorare a coste 1×1 in tondo serve un numero pari di maglie. Se prima dell’arrotondamento ottieni 43 maglie, confronta la circonferenza del bordo con 42 maglie e con 44. Scegli in base a quanto lo vuoi aderente. Per le coste 2×2 in tondo ti serve un multiplo di 4. Se il calcolatore indica 46 maglie, scegli tra 44 e 48 in base alla circonferenza che vuoi ottenere. In piano controlla se devi aggiungere le maglie di vivagno.",
        },
        {
          q: "Uso la circonferenza della testa?",
          a: "Inserisci la circonferenza del berretto finito. Perché aderisca bene, spesso il modello prevede un agio negativo, quindi una circonferenza inferiore a quella della testa.",
        },
      ],
    },
    yarnEstimator: {
      tag: "Filato necessario",
      description: yarn.description,
      intro: yarn.intro,
      faqs: [
        { q: yarn.methodTitle, a: yarn.method },
        { q: yarn.adviceTitle, a: yarn.advice },
      ],
    },
    needleSizeChart: {
      tag: "Ferri",
      description:
        "Confronta il diametro in millimetri dei ferri da maglia con i numeri americani, britannici e giapponesi.",
      intro:
        "Un ferro US 7 ha un diametro di 4,5 mm e corrisponde al numero 8 giapponese. Specifica il sistema per restringere la ricerca.",
      faqs: [
        {
          q: "Quanto misura un ferro numero 6?",
          a: "Il 6 giapponese misura 3,9 mm, US 6 misura 4 mm e UK 6 misura 5 mm. Controlla la provenienza del modello.",
        },
        {
          q: "Perché allo stesso numero corrispondono più diametri?",
          a: "Le misure variano da una marca all’altra. Nella tabella di KnitPro il diametro va da 12 a 12,75 mm per US 17 e da 15 a 16 mm per US 19. Nel catalogo ChiaoGoo i diametri sono rispettivamente 12,75 e 15 mm. Controlla il diametro inciso e lavora un campione.",
        },
        {
          q: "Che cosa indica la misura di 60 cm sui circolari?",
          a: "Di solito è la lunghezza da punta a punta, cavo compreso. Per confrontare lo spessore con quello dei ferri diritti, misura il diametro in millimetri nel tratto cilindrico del ferro.",
        },
      ],
    },
    yarnWeightChart: {
      tag: "Spessore",
      description:
        "Confronta DK, Worsted e altri spessori. Stima la categoria di un filato senza fascetta contando gli avvolgimenti per pollice.",
      intro:
        "Lo spessore del filato è indipendente dal peso del gomitolo. Apri una categoria per vedere quante maglie si ottengono di solito in 4 pollici (10,16 cm) a maglia rasata, quali ferri usare e cosa cercare sulla fascetta.",
      faqs: [
        {
          q: "A quale categoria corrispondono 12 WPI?",
          a: "Rientrano in Fine, Light e Medium. Ripeti la misura senza tendere il filo e lavora un campione a maglia rasata.",
        },
        {
          q: "I filati della stessa categoria sono intercambiabili?",
          a: "Lavora un campione con il nuovo filato nel punto indicato dal modello. Lavalo, lascialo asciugare e confronta il numero di maglie e di ferri con quello indicato nel modello. Anche a parità di spessore, la fibra, la torsione e la voluminosità del filato influiscono su come cade il capo.",
        },
        {
          q: "4-ply significa quattro capi?",
          a: "Nel Regno Unito e in Australia può indicare uno spessore. Il numero effettivo di capi può essere diverso.",
        },
      ],
    },
    knittingAbbreviations: {
      tag: "Modelli in inglese",
      description:
        "Consulta 54 abbreviazioni inglesi del lavoro a maglia e scopri come eseguire ogni passaggio sui ferri.",
      intro:
        "Cerca la sigla, il termine inglese o la tecnica in italiano. Se il modello ha una legenda specifica, segui quella.",
      faqs: [
        {
          q: "Che differenza c’è tra k2tog e ssk?",
          a: "In entrambi i casi passi da due maglie a una. Sul diritto del lavoro la diminuzione si inclina a destra con k2tog e a sinistra con ssk.",
        },
        {
          q: "Come si fanno M1L e M1R?",
          a: "Individua il filo orizzontale tra due maglie. Per M1L sollevalo dal davanti e lavoralo a diritto ritorto. Per M1R sollevalo da dietro e lavoralo a diritto nell’asola anteriore. La torsione chiude il foro.",
        },
        {
          q: "Come interpreto pm e sm?",
          a: "Con pm inserisci un marcapunti sul ferro destro. Con sm sposta quello esistente dal ferro sinistro al destro. Il marcapunti non si conta come una maglia.",
        },
      ],
    },
    knittingSizeCharts: {
      tag: "Taglie",
      description:
        "Consulta le misure corporee in centimetri e pollici, dal neonato all’adulto. Prendi le misure per cappelli, guanti e calze.",
      intro:
        "Confronta le tue misure con la tabella e poi con quelle del capo finito nel modello. Per calcolare l’agio, sottrai la tua circonferenza del busto da quella del maglione finito.",
      faqs: [
        {
          q: "Come misuro il busto?",
          a: "Passa il metro in orizzontale attorno al punto più ampio senza stringere. Per un busto di 92 cm con 8 cm di agio positivo cerca un capo di 100 cm di circonferenza.",
        },
        {
          q: "Basta la lunghezza del piede per le calze?",
          a: "In piedi, misura dal tallone al dito più lungo e rileva anche la circonferenza nel punto più largo dell’avampiede. Le calze sono spesso un po’ più piccole per aderire bene.",
        },
        {
          q: "Dove misuro testa e mano?",
          a: "Passa il metro sopra sopracciglia e orecchie dove poggerà il bordo del berretto. Misura la circonferenza del palmo della mano dominante appena sotto le nocche, escludendo il pollice.",
        },
      ],
    },
  },
  needle: {
    label: "Cerca la misura dei ferri",
    help: "Prova 4,5 mm, US 7, UK 7 o JP 8. Con il solo numero cerchi in tutti i sistemi.",
    note: "Nella vecchia numerazione britannica e canadese (UK), più alto è il numero, più sottile è il ferro. Il trattino indica che manca una corrispondenza. Per l’uncinetto si usa un’altra tabella.",
    diameter: "Diametro",
    japan: "Giappone",
    yarn: "Spessore indicativo del filato",
    count: "Misure trovate",
    empty: "Nessuna misura trovata. Controlla l’unità o cancella la ricerca.",
  },
  weightChart: {
    label: "Cerca il nome o il numero CYC",
    names: "Diciture sulla fascetta",
    gauge: "Maglie in 4 pollici (circa 10 cm) a maglia rasata",
    needles: "Ferri indicativi",
    wraps: "Spire per pollice",
    uses: "Esempi",
    convention:
      "La tabella e il calcolo WPI usano le otto categorie precedenti, con 1–4 WPI per Jumbo. La classificazione attuale distingue Jumbo 7 (3–4 WPI) e Giant 8 (2 WPI o meno).",
    count: "Categorie trovate",
    empty: "Prova un altro nome o cancella la ricerca.",
    examples: [
      "Scialli traforati, centrini",
      "Calze, capi da neonato",
      "Cardigan leggeri, guanti",
      "Pullover, copertine",
      "Cappelli, muffole",
      "Sciarpe pesanti, coperte",
      "Scaldacollo, coperte pesanti",
      "Coperte lavorate con le braccia",
    ],
    terms: [
      "Da pizzo",
      "Finissimo",
      "Filato fine",
      "Leggero",
      "Medio",
      "Grosso",
      "Molto grosso",
      "Extragrosso",
    ],
  },
  glossary: {
    note: "Qui le maglie passano dal ferro sinistro al destro. Osserva l’inclinazione degli aumenti e delle diminuzioni sul diritto della maglia rasata. «Con il filo davanti» significa che il filo è verso di te, anche quando lavori sul rovescio.",
    label: "Cerca una sigla o una tecnica",
    example: "Es. ssk, diritto",
    filters: "Filtra per tecnica",
    count: "Abbreviazioni trovate",
    empty: "Modifica la ricerca o seleziona tutte le tecniche.",
    categories: {
      all: "Tutte",
      "cast-on-bind-off": "Avvio e chiusura",
      increases: "Aumenti",
      decreases: "Diminuzioni",
      cables: "Trecce",
      lace: "Trafori",
      general: "Termini di base",
      "stitch-patterns": "Punti",
    },
    entries: {
      CO: {
        term: "Avviare le maglie",
        action: "Formare sul ferro le maglie con cui iniziare il lavoro.",
      },
      BO: {
        term: "Intrecciare",
        action: "Chiudere le maglie per impedire che il lavoro si disfi.",
      },
      k: {
        term: "Diritto (dir.)",
        action:
          "Con il filo dietro al lavoro, inserire il ferro destro nella maglia da sinistra a destra, avvolgere il filo e farlo passare attraverso la maglia. Lasciar scivolare la vecchia maglia dal ferro sinistro.",
      },
      p: {
        term: "Rovescio (rov.)",
        action:
          "Con il filo davanti al lavoro, inserire il ferro destro nella maglia da destra a sinistra, avvolgere il filo e farlo passare attraverso la maglia. Lasciar scivolare la vecchia maglia dal ferro sinistro.",
      },
      "st(s)": {
        term: "Maglia (m.) o maglie",
        action: "Uno o più anelli sul ferro.",
      },
      RS: {
        term: "Diritto del lavoro (DL)",
        action: "Il lato del lavoro destinato a rimanere visibile.",
      },
      WS: {
        term: "Rovescio del lavoro (RL)",
        action: "Il lato opposto al diritto del lavoro.",
      },
      rep: {
        term: "Ripetere",
        action: "Lavorare di nuovo il tratto indicato.",
      },
      beg: { term: "Inizio", action: "Inizio del ferro o del giro." },
      rem: { term: "Rimanente", action: "Maglie rimaste sul ferro." },
      cont: {
        term: "Continuare",
        action: "Proseguire mantenendo la lavorazione impostata.",
      },
      alt: {
        term: "Alternato",
        action: "Per esempio, a ferri alterni significa un ferro sì e uno no.",
      },
      approx: {
        term: "Circa",
        action: "La misura o la quantità indicata è approssimativa.",
      },
      tbl: {
        term: "Attraverso l’asola posteriore",
        action: "Lavorare nell’asola posteriore della maglia.",
      },
      wyif: {
        term: "Con il filo davanti",
        action: "Tenere il filo davanti al lavoro, verso di sé.",
      },
      wyib: {
        term: "Con il filo dietro",
        action: "Tenere il filo dietro al lavoro, dalla parte opposta a sé.",
      },
      sl: {
        term: "Passare una maglia",
        action:
          "Passare la maglia dal ferro sinistro al destro senza lavorarla. Controllare nel modello se prenderla a diritto o a rovescio.",
      },
      "sl st": {
        term: "Maglia passata",
        action:
          "Passare una maglia senza lavorarla. Verificare nel modello il verso e la posizione del filo.",
      },
      pm: {
        term: "Inserire un marcapunti",
        action: "Inserire un marcapunti sul ferro destro.",
      },
      sm: {
        term: "Passare il marcapunti",
        action: "Trasferire il marcapunti dal ferro sinistro al destro.",
      },
      MC: {
        term: "Colore principale",
        action: "Il colore di base del lavoro.",
      },
      CC: {
        term: "Colore a contrasto",
        action:
          "Colore da abbinare a quello principale. Possono essercene diversi.",
      },
      "dpn(s)": {
        term: "Ferri a doppia punta",
        action:
          "Ferri con una punta a ciascuna estremità, usati per lavorare in tondo piccole circonferenze.",
      },
      cn: {
        term: "Ferro ausiliario per trecce",
        action:
          "Ferro corto utilizzato per trattenere le maglie quando si lavorano le trecce.",
      },
      "rnd(s)": {
        term: "Giro",
        action: "Un giro completo nel lavoro in tondo.",
      },
      M1: {
        term: "Aumentare 1 maglia",
        action:
          "Di solito si solleva il filo fra due maglie e lo si lavora ritorto. Seguire il modello per il tipo di aumento e l’inclinazione.",
      },
      M1L: {
        term: "Aumento intercalato inclinato a sinistra",
        action:
          "Con il ferro sinistro sollevare da davanti a dietro il filo tra due maglie e lavorarlo a diritto ritorto.",
      },
      M1R: {
        term: "Aumento intercalato inclinato a destra",
        action:
          "Con il ferro sinistro sollevare da dietro in avanti il filo tra due maglie e lavorarlo a diritto nell’asola anteriore.",
      },
      kfb: {
        term: "Lavorare a diritto davanti e dietro nella stessa maglia",
        action:
          "Lavorare una maglia a diritto senza lasciarla cadere dal ferro sinistro. Lavorarla di nuovo a diritto ritorto e lasciarla cadere.",
      },
      pfb: {
        term: "Lavorare a rovescio davanti e dietro",
        action:
          "Lavorare una maglia a rovescio senza lasciarla cadere dal ferro sinistro. Lavorarla di nuovo a rovescio ritorto e lasciarla cadere.",
      },
      yo: {
        term: "Gettato (gett.)",
        action:
          "Passare il filo sopra il ferro destro per formare una nuova maglia. Di solito si crea un forellino.",
      },
      inc: {
        term: "Aumento (aum.)",
        action: "Aumentare il numero di maglie come indicato nel modello.",
      },
      k2tog: {
        term: "Due maglie insieme a diritto (2 m. ins. a dir.)",
        action:
          "Diminuzione inclinata a destra. Lavorare due maglie insieme a diritto.",
      },
      p2tog: {
        term: "Lavorare 2 maglie insieme a rovescio",
        action: "Lavorare insieme a rovescio due maglie come se fossero una.",
      },
      ssk: {
        term: "Diminuzione inclinata a sinistra (passare, passare, lavorare insieme a diritto)",
        action:
          "Passare due maglie a diritto, una alla volta, senza lavorarle. Inserire il ferro sinistro nelle due maglie e lavorarle insieme a diritto ritorto.",
      },
      skp: {
        term: "Accavallata semplice",
        action:
          "Passare una maglia senza lavorarla, prendendola a diritto. Lavorare la successiva a diritto e accavallare la maglia passata su quella appena lavorata.",
      },
      sk2p: {
        term: "Accavallata doppia",
        action:
          "Passare una maglia senza lavorarla, prendendola a diritto. Lavorare due maglie insieme a diritto e accavallare la maglia passata su quella ottenuta.",
      },
      s2kp: {
        term: "Doppia diminuzione centrata",
        action:
          "Inserire il ferro come per lavorare due maglie insieme a diritto e passarle entrambe in un solo movimento, senza lavorarle. Lavorare la successiva a diritto e accavallare insieme le due maglie passate su quella appena lavorata.",
      },
      CDD: {
        term: "Diminuzione doppia centrata",
        action:
          "Ridurre tre maglie a una lasciando la maglia centrale in evidenza. Un metodo è quello descritto alla voce s2kp. Seguire le indicazioni del modello.",
      },
      psso: {
        term: "Accavallare la maglia passata",
        action:
          "Con la punta del ferro sinistro, accavallare la maglia passata su quella appena lavorata e lasciarla cadere dal ferro destro.",
      },
      dec: {
        term: "Diminuzione (dim.)",
        action: "Ridurre il numero di maglie.",
      },
      C4F: {
        term: "Treccia su 4 maglie, davanti",
        action:
          "Passare 2 maglie sul ferro ausiliario e tenerle davanti al lavoro, lavorare 2 maglie a diritto e poi le maglie del ferro ausiliario a diritto.",
      },
      C4B: {
        term: "Treccia su 4 maglie, dietro",
        action:
          "Passare 2 maglie sul ferro ausiliario e tenerle dietro al lavoro, lavorare 2 maglie a diritto e poi le maglie del ferro ausiliario a diritto.",
      },
      C6F: {
        term: "Treccia su 6 maglie, davanti",
        action:
          "Passare 3 maglie sul ferro ausiliario e tenerle davanti al lavoro, lavorare 3 maglie a diritto e poi le maglie del ferro ausiliario a diritto.",
      },
      C6B: {
        term: "Treccia su 6 maglie, dietro",
        action:
          "Passare 3 maglie sul ferro ausiliario e tenerle dietro al lavoro, lavorare 3 maglie a diritto e poi le maglie del ferro ausiliario a diritto.",
      },
      T2F: {
        term: "Incrocio di due maglie davanti",
        action:
          "Tenere una maglia in sospeso davanti, lavorare la successiva e poi la maglia sospesa. Per diritti e rovesci seguire il modello.",
      },
      T2B: {
        term: "Incrocio di due maglie dietro",
        action:
          "Tenere una maglia in sospeso dietro, lavorare la successiva e poi la maglia sospesa. Per diritti e rovesci seguire il modello.",
      },
      "St st": {
        term: "Maglia rasata",
        action:
          "In piano, lavorare a diritto sul diritto del lavoro e a rovescio sul rovescio. In tondo, con il diritto del lavoro all’esterno, lavorare tutti i giri a diritto.",
      },
      "g st": {
        term: "Punto legaccio",
        action:
          "Lavorare a diritto tutti i ferri in piano. In tondo, alternare un giro a diritto e un giro a rovescio.",
      },
      "rev St st": {
        term: "Maglia rasata rovescia",
        action:
          "In piano, lavorare a rovescio sul diritto del lavoro e a diritto sul rovescio. In tondo, con il diritto del lavoro all’esterno, lavorare tutti i giri a rovescio.",
      },
      rib: {
        term: "Coste",
        action:
          "Alternare diritti e rovesci secondo il motivo. Nei ferri successivi lavorare le maglie come si presentano.",
      },
      "moss st": {
        term: "Variante della grana di riso",
        action:
          "Alternare diritto e rovescio. Controllare se il modello scambia i punti a ogni ferro o ogni due ferri.",
      },
      "seed st": {
        term: "Punto grana di riso",
        action:
          "Alternare un diritto e un rovescio. Nei ferri successivi lavorare a rovescio le maglie che si presentano a diritto e viceversa.",
      },
      MB: {
        term: "Fare una nocciolina",
        action:
          "Ricavare più maglie da una, lavorare qualche ferro su queste maglie e ridurle a una seguendo il modello.",
      },
    },
  },
  size: {
    baby: "Neonati",
    child: "Bambini",
    youth: "Ragazzi",
    women: "Donna",
    men: "Uomo",
    accessories: "Accessori",
    months: " mesi",
    years: " anni",
    measure: "Misura",
    chest: "Circonferenza del busto",
    back: "Dalla nuca alla vita",
    longBack: "Dalla nuca ai fianchi",
    shoulder: "Larghezza spalle",
    underarm: "Dall’ascella al polso",
    arm: "Circonferenza del braccio",
    armhole: "Profondità dello scalfo",
    waist: "Vita",
    hip: "Fianchi",
    sleeve: "Dal centro della nuca al polso passando per la spalla",
    preterm: "Prematuri",
    infant: "Lattanti",
    toddler: "Prima infanzia",
    older: "Preadolescenti",
    hats: "Circonferenza della testa per i cappelli",
    socks: "Lunghezza del piede per le calze",
    gloves: "Circonferenza del palmo per i guanti",
    group: "Gruppo e taglia",
    shoe: "Scarpe US ed età indicativa",
    circumference: "Circonferenza",
    foot: "Lunghezza piede",
    select: "Scegli la taglia",
    unavailable: "Da verificare",
    unit: "Unità di lunghezza",
    inches: "Pollici",
    inchUnit: "pollici",
    note: "Le misure corporee sono quelle del Craft Yarn Council (CYC). Per bambini e ragazzi US indica la taglia americana, non l’età o la statura. Per i più piccoli, l’età in mesi è indicativa. Per gli adulti le taglie da 2XL a 5XL corrispondono alle taglie da 2X a 5X del CYC.",
    missing:
      "I valori in centimetri e in pollici sono arrotondati separatamente. In sei casi i dati non concordano e al posto di entrambe le misure trovi «Da verificare». Prendi le misure e confrontale con il modello.",
    guide: "Come prendere le misure e scegliere l’agio",
    measuring:
      "Misura la larghezza della schiena da una spalla all’altra. Per la lunghezza, parti dalla vertebra sporgente alla base del collo e scendi lungo la colonna fino alla vita. Per la tabella da uomo arriva fino ai fianchi. Per la profondità dello scalfo, misura in verticale dall’estremità della spalla fino all’altezza dell’ascella. Piega un po’ il gomito per misurare dall’ascella al polso. Con il braccio teso, misura dal centro della nuca al polso passando per la spalla. Misura la vita nel punto più stretto e i fianchi nel punto più largo. Con il braccio rilassato, misurane la circonferenza nel punto più largo sopra il gomito.",
    fit: "Se la tua circonferenza del busto è di 91,5 cm e quella del maglione finito è di 101,5 cm, hai 10 cm di agio. Se le due misure coincidono, l’agio è zero. Se la circonferenza del maglione è di 5–10 cm inferiore alla tua, l’agio è negativo e il maglione veste molto aderente. Come guida, considera 5–10 cm in più per una vestibilità normale, 10–15 cm per una comoda e almeno 15 cm per un capo oversize. Le misure del capo finito comprendono già l’agio. Se hai dubbi tra due taglie, controlla anche la circonferenza del braccio per una manica aderente e quella dei fianchi per un capo lungo. Dopo aver lavato e asciugato il campione, verifica che la tua tensione corrisponda a quella del modello.",
    source:
      "Per la circonferenza del braccio nella taglia 5XL da donna (19,5 pollici) e per la lunghezza della schiena fino ai fianchi nelle taglie da uomo abbiamo usato le misure del CYC riportate nel PDF.",
    sources: {
      "body-sizing": "Come prendere le misure e scegliere l’agio",
      "baby-size-chart": "Neonati",
      "child-youth-sizes": "Bambini / Ragazzi",
      "woman-size": "Donna",
      "man-size": "Uomo",
      "head-circumference-chart": "Circonferenza della testa per i cappelli",
      "foot-size-charts": "Lunghezza del piede per le calze",
      "hand-size-charts": "Circonferenza del palmo per i guanti",
    },
  },
};
