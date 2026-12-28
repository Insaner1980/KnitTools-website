import type { Lang } from "../i18n/config";

type CastOnCopy = {
  legend: string;
  gauge: string;
  decreaseGauge: string;
  increaseGauge: string;
  gaugePlaceholder: string;
  width: string;
  decreaseWidth: string;
  increaseWidth: string;
  widthPlaceholder: string;
  unitSelection: string;
  inches: string;
  calculate: string;
  error: string;
  resultLabel: string;
};

export type CastOnLocaleConfig = {
  metricOnly: boolean;
  numericInputType: "number" | "text";
  copy: CastOnCopy;
};

export const CAST_ON_LOCALE_CONFIGS: Record<Lang, CastOnLocaleConfig> = {
  en: {
    metricOnly: false,
    numericInputType: "number",
    copy: {
      legend: "Cast On Calculator",
      gauge: "Gauge (stitches per 10 cm / 4 in)",
      decreaseGauge: "Decrease gauge",
      increaseGauge: "Increase gauge",
      gaugePlaceholder: "e.g. 20",
      width: "Desired width",
      decreaseWidth: "Decrease width",
      increaseWidth: "Increase width",
      widthPlaceholder: "e.g. 50",
      unitSelection: "Unit selection",
      inches: "inches",
      calculate: "Calculate",
      error:
        "Enter a gauge from 1 to 100 and a width from 0.1 to 1000 in the selected unit.",
      resultLabel: "stitches to cast on",
    },
  },
  fi: {
    metricOnly: false,
    numericInputType: "text",
    copy: {
      legend: "Silmukkalaskuri",
      gauge: "Neuletiheys (silmukkaa / 10 cm tai 4 in)",
      decreaseGauge: "Pienennä neuletiheyttä",
      increaseGauge: "Suurenna neuletiheyttä",
      gaugePlaceholder: "esim. 20",
      width: "Haluttu leveys",
      decreaseWidth: "Pienennä leveyttä",
      increaseWidth: "Suurenna leveyttä",
      widthPlaceholder: "esim. 50",
      unitSelection: "Mittayksikkö",
      inches: "tuumaa",
      calculate: "Laske",
      error:
        "Syötä neuletiheys väliltä 1–100 ja leveys väliltä 0,1–1000 valitussa yksikössä.",
      resultLabel: "luotavaa silmukkaa",
    },
  },
  de: {
    metricOnly: false,
    numericInputType: "text",
    copy: {
      legend: "Maschenanschlag-Rechner",
      gauge: "Maschenprobe (Maschen pro 10 cm / 4 Zoll)",
      decreaseGauge: "Maschenzahl verringern",
      increaseGauge: "Maschenzahl erhöhen",
      gaugePlaceholder: "z. B. 20",
      width: "Gewünschte Breite",
      decreaseWidth: "Breite verkleinern",
      increaseWidth: "Breite vergrößern",
      widthPlaceholder: "z. B. 50",
      unitSelection: "Einheit",
      inches: "Zoll",
      calculate: "Berechnen",
      error:
        "Gib 1–100 Maschen für die Maschenprobe und eine Breite von 0,1–1000 in der gewählten Einheit ein.",
      resultLabel: "anzuschlagende Maschen",
    },
  },
  sv: {
    metricOnly: false,
    numericInputType: "text",
    copy: {
      legend: "Uppläggningskalkylator",
      gauge: "Stickfasthet (maskor per 10 cm / 4 tum)",
      decreaseGauge: "Minska stickfastheten",
      increaseGauge: "Öka stickfastheten",
      gaugePlaceholder: "t.ex. 20",
      width: "Önskad bredd",
      decreaseWidth: "Minska bredden",
      increaseWidth: "Öka bredden",
      widthPlaceholder: "t.ex. 50",
      unitSelection: "Måttenhet",
      inches: "tum",
      calculate: "Räkna ut",
      error:
        "Ange en stickfasthet på 1–100 maskor och en bredd på 0,1–1000 i vald enhet.",
      resultLabel: "maskor att lägga upp",
    },
  },
  no: {
    metricOnly: false,
    numericInputType: "text",
    copy: {
      legend: "Oppleggskalkulator",
      gauge: "Strikkefasthet (masker per 10 cm / 4 in)",
      decreaseGauge: "Reduser strikkefastheten",
      increaseGauge: "Øk strikkefastheten",
      gaugePlaceholder: "f.eks. 20",
      width: "Ønsket bredde",
      decreaseWidth: "Reduser bredden",
      increaseWidth: "Øk bredden",
      widthPlaceholder: "f.eks. 50",
      unitSelection: "Måleenhet",
      inches: "tommer",
      calculate: "Beregn",
      error:
        "Skriv inn en strikkefasthet på 1–100 masker og en bredde på 0,1–1000 i valgt enhet.",
      resultLabel: "masker å legge opp",
    },
  },
  fr: {
    metricOnly: true,
    numericInputType: "text",
    copy: {
      legend: "Calculateur de mailles à monter",
      gauge: "Échantillon (mailles pour 10 cm)",
      decreaseGauge: "Réduire le nombre de mailles",
      increaseGauge: "Augmenter le nombre de mailles",
      gaugePlaceholder: "ex. 20",
      width: "Largeur souhaitée (cm)",
      decreaseWidth: "Réduire la largeur",
      increaseWidth: "Augmenter la largeur",
      widthPlaceholder: "ex. 50",
      unitSelection: "Unité",
      inches: "pouces",
      calculate: "Calculer",
      error:
        "Saisis un nombre de mailles entre 1 et 100 pour 10 cm et une largeur entre 0,1 et 1000 cm.",
      resultLabel: "mailles à monter",
    },
  },
  nl: {
    metricOnly: true,
    numericInputType: "text",
    copy: {
      legend: "Opzetcalculator",
      gauge: "Stekenverhouding (steken per 10 cm)",
      decreaseGauge: "Stekenverhouding verlagen",
      increaseGauge: "Stekenverhouding verhogen",
      gaugePlaceholder: "bijv. 20",
      width: "Gewenste breedte (cm)",
      decreaseWidth: "Breedte verlagen",
      increaseWidth: "Breedte verhogen",
      widthPlaceholder: "bijv. 50",
      unitSelection: "Maateenheid",
      inches: "inch",
      calculate: "Berekenen",
      error: "Vul 1–100 steken per 10 cm en een breedte van 0,1–1000 cm in.",
      resultLabel: "op te zetten steken",
    },
  },
  da: {
    metricOnly: true,
    numericInputType: "text",
    copy: {
      legend: "Opslagsberegner",
      gauge: "Strikkefasthed (masker pr. 10 cm)",
      decreaseGauge: "Sænk strikkefastheden",
      increaseGauge: "Øg strikkefastheden",
      gaugePlaceholder: "fx 20",
      width: "Ønsket bredde (cm)",
      decreaseWidth: "Sænk bredden",
      increaseWidth: "Øg bredden",
      widthPlaceholder: "fx 50",
      unitSelection: "Måleenhed",
      inches: "inch",
      calculate: "Beregn",
      error:
        "Skriv en strikkefasthed på 1–100 masker pr. 10 cm og en bredde på 0,1–1000 cm.",
      resultLabel: "masker der skal slås op",
    },
  },
  ko: {
    metricOnly: false,
    numericInputType: "number",
    copy: {
      legend: "시작 코 계산기",
      gauge: "10cm 또는 4인치의 코 수",
      decreaseGauge: "코 수 줄이기",
      increaseGauge: "코 수 늘리기",
      gaugePlaceholder: "예시 20",
      width: "완성 너비",
      decreaseWidth: "너비 줄이기",
      increaseWidth: "너비 늘리기",
      widthPlaceholder: "예시 50",
      unitSelection: "길이 단위",
      inches: "인치",
      calculate: "계산하기",
      error:
        "코 수는 1~100, 너비는 선택한 단위로 0.1~1000 사이의 숫자를 입력해 주세요.",
      resultLabel: "코",
    },
  },
  es: {
    metricOnly: false,
    numericInputType: "text",
    copy: {
      legend: "Calculadora de montaje",
      gauge: "Puntos en 10 cm o 4 pulgadas",
      decreaseGauge: "Reducir el número de puntos",
      increaseGauge: "Aumentar el número de puntos",
      gaugePlaceholder: "Ej. 20",
      width: "Ancho final",
      decreaseWidth: "Reducir el ancho",
      increaseWidth: "Aumentar el ancho",
      widthPlaceholder: "Ej. 50",
      unitSelection: "Unidad de longitud",
      inches: "pulgadas",
      calculate: "Calcular",
      error:
        "Indica entre 1 y 100 puntos y un ancho de 0,1 a 1000 en la unidad elegida.",
      resultLabel: "puntos a montar",
    },
  },
  it: {
    metricOnly: false,
    numericInputType: "text",
    copy: {
      legend: "Calcolo delle maglie da avviare",
      gauge: "Maglie in 10 cm o 4 pollici",
      decreaseGauge: "Riduci il numero di maglie",
      increaseGauge: "Aumenta il numero di maglie",
      gaugePlaceholder: "Es. 20",
      width: "Larghezza finita",
      decreaseWidth: "Riduci la larghezza",
      increaseWidth: "Aumenta la larghezza",
      widthPlaceholder: "Es. 50",
      unitSelection: "Unità di misura",
      inches: "pollici",
      calculate: "Calcola",
      error:
        "Inserisci da 1 a 100 maglie e una larghezza da 0,1 a 1000 nell’unità scelta.",
      resultLabel: "maglie da avviare",
    },
  },
  "pt-BR": {
    metricOnly: false,
    numericInputType: "text",
    copy: {
      legend: "Calculadora de montagem",
      gauge: "Pontos em 10 cm ou 4 polegadas",
      decreaseGauge: "Diminuir o número de pontos",
      increaseGauge: "Aumentar o número de pontos",
      gaugePlaceholder: "Ex. 20",
      width: "Largura final",
      decreaseWidth: "Diminuir a largura",
      increaseWidth: "Aumentar a largura",
      widthPlaceholder: "Ex. 50",
      unitSelection: "Unidade de medida",
      inches: "polegadas",
      calculate: "Calcular",
      error:
        "Digite de 1 a 100 pontos e uma largura de 0,1 a 1000 na unidade escolhida.",
      resultLabel: "pontos para montar",
    },
  },
  pt: {
    metricOnly: false,
    numericInputType: "text",
    copy: {
      legend: "Calculadora de montagem",
      gauge: "Malhas em 10 cm ou 4 polegadas",
      decreaseGauge: "Diminuir o número de malhas",
      increaseGauge: "Aumentar o número de malhas",
      gaugePlaceholder: "Ex. 20",
      width: "Largura final",
      decreaseWidth: "Diminuir a largura",
      increaseWidth: "Aumentar a largura",
      widthPlaceholder: "Ex. 50",
      unitSelection: "Unidade de medida",
      inches: "polegadas",
      calculate: "Calcular",
      error:
        "Indique entre 1 e 100 malhas e uma largura de 0,1 a 1000 na unidade escolhida.",
      resultLabel: "malhas a montar",
    },
  },
  ja: {
    metricOnly: false,
    numericInputType: "number",
    copy: {
      legend: "作り目の計算",
      gauge: "10cmまたは4インチの目数",
      decreaseGauge: "目数を減らす",
      increaseGauge: "目数を増やす",
      gaugePlaceholder: "例 20",
      width: "仕上がり幅",
      decreaseWidth: "幅を狭くする",
      increaseWidth: "幅を広くする",
      widthPlaceholder: "例 20",
      unitSelection: "長さの単位",
      inches: "インチ",
      calculate: "計算する",
      error:
        "目数は1〜100、仕上がり幅は選んだ単位で0.1〜1000の範囲で入力してください。",
      resultLabel: "目",
    },
  },
};

export const CAST_ON_INPUT_LIMITS = {
  gauge: { min: 1, max: 100, step: 0.5 },
  width: { min: 0.1, max: 1000, step: 0.1 },
} as const;

export type CastOnInputName = "gauge" | "width";

export type CastOnCalculation =
  | { ok: true; stitches: number }
  | { ok: false; invalidFields: CastOnInputName[] };

export const parseCastOnNumber = (raw: string | null) => {
  const normalized = (raw || "").trim().replace(",", ".");
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(normalized))
    return NaN;
  const value = Number(normalized);
  return Number.isFinite(value) ? value : NaN;
};

export const calculateCastOn = (
  gaugeRaw: string,
  widthRaw: string,
  unit: string,
): CastOnCalculation => {
  const gauge = parseCastOnNumber(gaugeRaw);
  const width = parseCastOnNumber(widthRaw);
  const invalidFields: CastOnInputName[] = [];

  if (
    !Number.isFinite(gauge) ||
    gauge < CAST_ON_INPUT_LIMITS.gauge.min ||
    gauge > CAST_ON_INPUT_LIMITS.gauge.max
  )
    invalidFields.push("gauge");
  if (
    !Number.isFinite(width) ||
    width < CAST_ON_INPUT_LIMITS.width.min ||
    width > CAST_ON_INPUT_LIMITS.width.max
  )
    invalidFields.push("width");

  if (invalidFields.length > 0) return { ok: false, invalidFields };

  const stitches = unit === "cm" ? (gauge / 10) * width : (gauge / 4) * width;
  return { ok: true, stitches: Math.round(stitches / 2) * 2 };
};

type StepInputOptions = {
  rawValue: string;
  step: string | null;
  min: string | null;
  max: string | null;
  direction: "up" | "down";
  usesDecimalComma: boolean;
};

export const getSteppedInputValue = ({
  rawValue,
  step: stepRaw,
  min: minRaw,
  max: maxRaw,
  direction,
  usesDecimalComma,
}: StepInputOptions) => {
  const step = parseCastOnNumber(stepRaw) || 1;
  const min = parseCastOnNumber(minRaw);
  const max = parseCastOnNumber(maxRaw);
  const parsedValue = parseCastOnNumber(rawValue);
  const hasValue = rawValue.trim() !== "" && Number.isFinite(parsedValue);
  let value = hasValue ? parsedValue : Number.isNaN(min) ? 0 : min;

  if (hasValue) value += direction === "up" ? step : -step;
  if (!Number.isNaN(min) && value < min) value = min;
  if (!Number.isNaN(max) && value > max) value = max;

  const formatted = String(Number(value.toFixed(2)));
  return usesDecimalComma ? formatted.replace(".", ",") : formatted;
};

type CountUp = (element: HTMLElement, value: number) => void;

export const initCastOnCalculators = (
  root: ParentNode,
  animateResult: CountUp,
) => {
  const calculators = root.querySelectorAll(".cast-on-calculator");

  calculators.forEach((calc) => {
    const gaugeInput = calc.querySelector("#gauge") as HTMLInputElement;
    const widthInput = calc.querySelector("#width") as HTMLInputElement;
    const gaugeLabel = calc.querySelector(
      'label[for="gauge"]',
    ) as HTMLLabelElement;
    const widthLabel = calc.querySelector(
      'label[for="width"]',
    ) as HTMLLabelElement;
    const unitRadios = calc.querySelectorAll('input[name="unit"]');
    const calcBtn = calc.querySelector(".calc-btn") as HTMLButtonElement;
    const resultEl = calc.querySelector("#cast-on-result") as HTMLElement;
    const resultArea = calc.querySelector(".result-area") as HTMLElement;

    if (
      !gaugeInput ||
      !widthInput ||
      !gaugeLabel ||
      !widthLabel ||
      !calcBtn ||
      !resultEl ||
      !resultArea
    )
      return;

    const id = Math.random().toString(36).slice(2, 8);
    gaugeInput.id = `gauge-${id}`;
    gaugeLabel.setAttribute("for", gaugeInput.id);
    widthInput.id = `width-${id}`;
    widthLabel.setAttribute("for", widthInput.id);
    resultEl.id = `cast-on-result-${id}`;
    unitRadios.forEach((radio) => {
      (radio as HTMLInputElement).name = `unit-${id}`;
    });

    calcBtn.addEventListener("click", () => {
      const unit =
        (
          calc.querySelector(
            `input[name="unit-${id}"]:checked`,
          ) as HTMLInputElement
        )?.value || "cm";
      const calculation = calculateCastOn(
        gaugeInput.value,
        widthInput.value,
        unit,
      );

      resultEl.textContent = "";
      resultEl.className = "result-value";

      if (!calculation.ok) {
        const errorSpan = calc.ownerDocument.createElement("span");
        errorSpan.className = "form-error";
        errorSpan.setAttribute("role", "alert");
        errorSpan.textContent = calc.getAttribute("data-error") || "";
        resultEl.appendChild(errorSpan);
        resultArea.classList.add("is-open");
        return;
      }

      const wrapper = calc.ownerDocument.createElement("div");
      wrapper.className = "tool-result";
      const numberEl = calc.ownerDocument.createElement("span");
      numberEl.className = "result-number";
      numberEl.textContent = "0";
      const labelEl = calc.ownerDocument.createElement("span");
      labelEl.className = "result-label";
      labelEl.textContent = calc.getAttribute("data-result-label") || "";
      wrapper.appendChild(numberEl);
      wrapper.appendChild(labelEl);
      resultEl.appendChild(wrapper);

      resultArea.classList.add("is-open");
      animateResult(numberEl, calculation.stitches);
    });
  });

  root.querySelectorAll(".spin-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const wrap = button.closest(".number-input-wrap");
      if (!wrap) return;
      const input = wrap.querySelector("input") as HTMLInputElement;
      if (!input) return;

      input.value = getSteppedInputValue({
        rawValue: input.value,
        step: input.getAttribute("step"),
        min: input.getAttribute("min"),
        max: input.getAttribute("max"),
        direction: button.classList.contains("spin-up") ? "up" : "down",
        usesDecimalComma: input.type === "text",
      });
      input.dispatchEvent(new Event("input"));
    });
  });
};
