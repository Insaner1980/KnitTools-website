import { prefersReducedMotion } from "./motion";

// Etusivun vuorovaikutus: sanamerkin neulonta-intro, videoiden toisto,
// heron tietolaatikko, aukeavat ominaisuusnauhat ja kevyt parallaksi.

const MEDIA_PATH = "/media/home";
const PAUSE_ICON = "M3 2h3.5v12H3zM9.5 2H13v12H9.5z";
const PLAY_ICON = "M4 2l10 6-10 6z";

// Herovideon kohdat, joihin tietolaatikon teksti vaihtuu (sekunteina)
const SEGMENTS = [
  {
    at: 0,
    title: "Projects",
    text: "Every project keeps its row, pattern and yarn.",
  },
  {
    at: 2.65,
    title: "Row counter",
    text: "Big buttons and a count that is always saved.",
  },
  {
    at: 5.9,
    title: "Reading line",
    text: "The line follows your counter through the pattern.",
  },
  {
    at: 9.55,
    title: "Yarn estimator",
    text: "Know how many skeins to buy before you start.",
  },
  { at: 12.0, title: "Insights", text: "See where your knitting time went." },
];

// Neulonta: kerrosten määrä, yhden kerroksen kesto ja kerrosten väli (ms)
const KNIT_ROWS = 11;
const KNIT_ROW_MS = 150;
const KNIT_ROW_GAP = 92;
const REEL_START_DELAY = 1100;

const root = document.documentElement;

/** Venyttää sanamerkin tekstin säiliön levyiseksi. */
const fitWordmark = (mark: HTMLElement) => {
  const fit = mark.querySelector<HTMLElement>(".solid .fit");
  if (fit?.offsetWidth)
    mark.style.setProperty("--fit", String(mark.clientWidth / fit.offsetWidth));
};

/* ---------- Herossa KNITTOOLS neulotaan kerros kerrokselta alhaalta ylös.
   Suunta vaihtuu joka kerroksella kuten tasoneuleessa. ---------- */
const createKnitIntro = (mark: HTMLElement, rowsHost: HTMLElement) => {
  const solidFit = mark.querySelector<HTMLElement>(".solid .fit");
  let rows: HTMLElement[] = [];
  rowsHost.style.display = "grid";
  rowsHost.style.gridTemplateColumns = "minmax(0, 1fr)";

  // Kirjainten todellinen ylä- ja alareuna canvasin mittauksella
  const measure = () => {
    const size = parseFloat(getComputedStyle(mark).fontSize);
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx || !solidFit) return null;
    ctx.font = `${size}px Lalezar`;
    const m = ctx.measureText("KNITTOOLS");
    const baseline =
      (size - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 +
      m.fontBoundingBoxAscent;
    const fitBox = solidFit.getBoundingClientRect();
    const markBox = mark.getBoundingClientRect();
    const top = fitBox.top - markBox.top + baseline - m.actualBoundingBoxAscent;
    const bottom =
      fitBox.top - markBox.top + baseline + m.actualBoundingBoxDescent;
    return { bottom, height: markBox.height, rowH: (bottom - top) / KNIT_ROWS };
  };

  const build = () => {
    if (!solidFit?.offsetWidth) return;
    fitWordmark(mark);
    const band = measure();
    if (!band) return;
    rowsHost.replaceChildren();
    rows = [];
    for (let i = 0; i < KNIT_ROWS; i++) {
      // i = 0 on alin kerros
      const row = document.createElement("div");
      row.className = "layer knit";
      const text = document.createElement("span");
      text.className = "fit";
      text.textContent = "KNITTOOLS";
      row.append(text);
      const top = i === KNIT_ROWS - 1 ? 0 : band.bottom - (i + 1) * band.rowH;
      const bottom = i === 0 ? 0 : band.height - (band.bottom - i * band.rowH);
      row.dataset.t = String(Math.max(0, top));
      row.dataset.b = String(Math.max(0, bottom));
      row.style.clipPath = `inset(${row.dataset.t}px 0 ${row.dataset.b}px 0)`;
      rowsHost.append(row);
      rows.push(row);
    }
  };

  const knit = () => {
    root.classList.remove("knit-done");
    rows.forEach((row, i) => {
      const { t, b } = row.dataset;
      const from =
        i % 2 === 0
          ? `inset(${t}px 100% ${b}px 0)`
          : `inset(${t}px 0 ${b}px 100%)`;
      row.animate(
        [{ clipPath: from }, { clipPath: `inset(${t}px 0 ${b}px 0)` }],
        {
          duration: KNIT_ROW_MS,
          delay: i * KNIT_ROW_GAP,
          easing: "linear",
          fill: "backwards",
        },
      );
    });
    const total = (KNIT_ROWS - 1) * KNIT_ROW_GAP + KNIT_ROW_MS;
    window.setTimeout(() => root.classList.add("knit-done"), total + 150);
  };

  return { build, knit };
};

/* ---------- Videot: toisto vain näkyvissä, taukopainike, vähennetty liike ---------- */
const initVideos = (reduced: boolean) => {
  document
    .querySelectorAll<HTMLButtonElement>(".home .play-toggle")
    .forEach((button) => {
      const video = document.getElementById(button.dataset.video ?? "");
      const icon = button.querySelector("path");
      if (!(video instanceof HTMLVideoElement)) return;
      const sync = () => {
        button.setAttribute(
          "aria-label",
          video.paused ? "Play demo" : "Pause demo",
        );
        icon?.setAttribute("d", video.paused ? PLAY_ICON : PAUSE_ICON);
      };
      button.addEventListener("click", () => {
        video.dataset.userPaused = video.paused ? "" : "1";
        if (video.paused) video.play().catch(() => {});
        else video.pause();
      });
      video.addEventListener("play", sync);
      video.addEventListener("pause", sync);
      sync();
    });

  const visibility = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        const video = entry.target as HTMLVideoElement;
        if (reduced || video.dataset.userPaused) return;
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      }),
    { threshold: 0.25 },
  );
  document
    .querySelectorAll<HTMLVideoElement>(".home video")
    .forEach((video) => visibility.observe(video));
};

/* ---------- Heron tietolaatikko seuraa videon kohtaa ---------- */
const initCaption = (reel: HTMLVideoElement) => {
  const title = document.getElementById("cap-title");
  const text = document.getElementById("cap-text");
  const host = document.getElementById("segments");
  if (!title || !text || !host) return;

  const buttons = SEGMENTS.map((segment) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", `Show ${segment.title}`);
    button.addEventListener("click", () => {
      reel.currentTime = segment.at + 0.05;
    });
    host.append(button);
    return button;
  });

  let current = -1;
  const tick = () => {
    const time = reel.currentTime;
    const duration = reel.duration || 16.2;
    let index = 0;
    SEGMENTS.forEach((segment, i) => {
      if (time >= segment.at) index = i;
    });
    const start = SEGMENTS[index].at;
    const end = SEGMENTS[index + 1]?.at ?? duration;
    buttons.forEach((button, i) => {
      const progress =
        i < index
          ? 1
          : i > index
            ? 0
            : Math.min(1, (time - start) / (end - start));
      button.style.setProperty("--p", String(progress));
    });
    if (index !== current) {
      current = index;
      title.textContent = SEGMENTS[index].title;
      text.textContent = SEGMENTS[index].text;
    }
    requestAnimationFrame(tick);
  };
  tick();
};

/* ---------- Aukeavat nauhat: yksi kerrallaan auki, ja auki oleva vaihtaa puhelimen videon ---------- */
const initStripes = (reduced: boolean) => {
  const menu = document.querySelector<HTMLElement>(".stripes-menu");
  const video = document.getElementById("feature-video");
  if (!menu || !(video instanceof HTMLVideoElement)) return;
  const stripes = [...menu.querySelectorAll<HTMLElement>(".stripe")];

  const open = (selected: HTMLElement) => {
    stripes.forEach((stripe) => {
      const isOpen = stripe === selected;
      stripe.classList.toggle("is-open", isOpen);
      stripe
        .querySelector(".stripe-btn")
        ?.setAttribute("aria-expanded", String(isOpen));
      const panel = stripe.querySelector<HTMLElement>(".stripe-panel");
      if (panel) panel.inert = !isOpen;
    });
    video.poster = `${MEDIA_PATH}/feat-${selected.dataset.clip}.webp`;
    video.src = `${MEDIA_PATH}/feat-${selected.dataset.clip}.mp4`;
    video.setAttribute("aria-label", selected.dataset.label ?? "");
    if (!reduced && !video.dataset.userPaused) video.play().catch(() => {});
  };

  stripes.forEach((stripe, index) => {
    const button = stripe.querySelector<HTMLButtonElement>(".stripe-btn");
    if (!button) return;
    const isOpen = stripe.classList.contains("is-open");
    const panel = stripe.querySelector<HTMLElement>(".stripe-panel");
    if (panel) panel.inert = !isOpen;
    button.setAttribute("aria-expanded", String(isOpen));
    button.disabled = false;
    button.addEventListener("click", () => {
      if (!stripe.classList.contains("is-open")) open(stripe);
    });
    // Nuolinäppäimet siirtävät kohdistuksen seuraavaan tai edelliseen nauhaan
    button.addEventListener("keydown", (event) => {
      const next = (index + 1) % stripes.length;
      const prev = (index + stripes.length - 1) % stripes.length;
      const target = (
        {
          ArrowDown: next,
          ArrowUp: prev,
          Home: 0,
          End: stripes.length - 1,
        } as Record<string, number>
      )[event.key];
      if (target === undefined) return;
      event.preventDefault();
      stripes[target].querySelector<HTMLElement>(".stripe-btn")?.focus();
    });
  });
  menu.dataset.accordionReady = "";
};

export const initHome = () => {
  const reduced = prefersReducedMotion();
  const mark = document.getElementById("wordmark");
  const rowsHost = mark?.querySelector<HTMLElement>("[data-knit-rows]");
  const closingMark = document.getElementById("closing-mark");
  const reel = document.getElementById("reel");
  if (!mark || !rowsHost || !closingMark || !(reel instanceof HTMLVideoElement))
    return;

  const intro = createKnitIntro(mark, rowsHost);
  new ResizeObserver(() => fitWordmark(closingMark)).observe(closingMark);
  let resizeTimer: number | undefined;
  new ResizeObserver(() => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(intro.build, 80);
  }).observe(mark);

  initVideos(reduced);
  initCaption(reel);
  initStripes(reduced);

  // Parallaksi: huivi ja lankakerä liikkuvat hieman vierityksen mukana
  if (!reduced)
    addEventListener(
      "scroll",
      () => root.style.setProperty("--sy", String(scrollY)),
      { passive: true },
    );

  document.fonts.ready.then(() => {
    intro.build();
    fitWordmark(closingMark);
    if (reduced) {
      root.classList.add("knit-done");
      return;
    }
    root.classList.remove("intro-run");
    root.classList.add("intro");
    void root.offsetWidth;
    intro.knit();
    root.classList.add("intro-run");
    reel.currentTime = 0;
    window.setTimeout(() => {
      if (!reel.dataset.userPaused) reel.play().catch(() => {});
    }, REEL_START_DELAY);
  });
};
