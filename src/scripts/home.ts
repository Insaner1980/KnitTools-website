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
    title: "Your projects",
    text: "See where you left off on each project.",
  },
  {
    at: 3,
    title: "Count every row",
    text: "Tap once per row. KnitTools saves your count.",
  },
  {
    at: 6,
    title: "Follow your pattern",
    text: "The reading line moves as you count.",
  },
  {
    at: 9,
    title: "Crochet, too",
    text: "Follow a corner-to-corner chart one block at a time.",
  },
  {
    at: 12,
    title: "Know your stash",
    text: "Check your colours and skein counts.",
  },
  {
    at: 15,
    title: "Plan your yarn",
    text: "Find out how many skeins to buy.",
  },
  {
    at: 18,
    title: "See your progress",
    text: "Save a photo with your count as you go.",
  },
  {
    at: 21,
    title: "Your time, your craft",
    text: "See your active days and time spent stitching.",
  },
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
const playVideo = (video: HTMLVideoElement) => {
  video.play().catch(() => {});
};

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
        if (video.paused) playVideo(video);
        else video.pause();
      });
      video.addEventListener("play", sync);
      video.addEventListener("pause", sync);
      video.addEventListener("emptied", sync);
      sync();
    });

  const visibility = new IntersectionObserver((entries) =>
    entries.forEach((entry) => {
      const video = entry.target as HTMLVideoElement;
      video.toggleAttribute("data-in-view", entry.isIntersecting);
      if (!entry.isIntersecting) video.pause();
      else if (!reduced && !video.dataset.userPaused) playVideo(video);
    }),
  );
  const feature = document.getElementById("feature-video");
  if (feature instanceof HTMLVideoElement) {
    const preview = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        if (!feature.poster && feature.dataset.poster)
          feature.poster = feature.dataset.poster;
        preview.disconnect();
      },
      { rootMargin: "500px" },
    );
    preview.observe(feature);
    visibility.observe(feature);
  }
  return visibility;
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
      // Seeking before the first play also needs the selected frame when paused.
      reel.preload = "auto";
      reel.currentTime = segment.at + 0.05;
    });
    host.append(button);
    return button;
  });

  let current = -1;
  const update = () => {
    const time = reel.currentTime;
    const duration = reel.duration || 25;
    let index = 0;
    SEGMENTS.forEach((segment, i) => {
      if (time >= segment.at) index = i;
    });
    const start = SEGMENTS[index].at;
    const end = SEGMENTS[index + 1]?.at ?? duration;
    if (index !== current) {
      current = index;
      title.textContent = SEGMENTS[index].title;
      text.textContent = SEGMENTS[index].text;
      buttons.forEach((button, i) => {
        if (i !== index) button.style.setProperty("--p", i < index ? "1" : "0");
      });
    }
    const progress = Math.min(1, (time - start) / (end - start));
    buttons[index].style.setProperty("--p", String(progress));
  };

  let frame = 0;
  const tick = () => {
    update();
    frame = requestAnimationFrame(tick);
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    update();
  };
  reel.addEventListener("playing", () => {
    cancelAnimationFrame(frame);
    tick();
  });
  reel.addEventListener("pause", stop);
  reel.addEventListener("waiting", stop);
  reel.addEventListener("seeked", update);
  update();
};

/* ---------- Feature list and matching video ---------- */
const initStripes = (reduced: boolean) => {
  const menu = document.querySelector<HTMLElement>(".stripes-menu");
  const video = document.getElementById("feature-video");
  if (!menu || !(video instanceof HTMLVideoElement)) return;
  const stripes = [...menu.querySelectorAll<HTMLElement>(".stripe")];

  const toggle = (selected: HTMLElement) => {
    const collapse = selected.classList.contains("is-open");
    stripes.forEach((stripe) => {
      const isOpen = !collapse && stripe === selected;
      stripe.classList.toggle("is-open", isOpen);
      stripe
        .querySelector(".stripe-btn")
        ?.setAttribute("aria-expanded", String(isOpen));
      const panel = stripe.querySelector<HTMLElement>(".stripe-panel");
      if (panel) panel.inert = !isOpen;
    });
    const src = selected.dataset.videoUrl;
    if (collapse || !src || video.getAttribute("src") === src) return;
    video.poster = `${MEDIA_PATH}/feat-${selected.dataset.clip}.webp`;
    video.src = src;
    video.setAttribute("aria-label", selected.dataset.label ?? "");
    if (
      !reduced &&
      !video.dataset.userPaused &&
      video.hasAttribute("data-in-view")
    ) {
      playVideo(video);
    }
  };

  stripes.forEach((stripe, index) => {
    const button = stripe.querySelector<HTMLButtonElement>(".stripe-btn");
    if (!button) return;
    const isOpen = stripe.classList.contains("is-open");
    const panel = stripe.querySelector<HTMLElement>(".stripe-panel");
    if (panel) panel.inert = !isOpen;
    button.setAttribute("aria-expanded", String(isOpen));
    button.disabled = false;
    button.addEventListener("click", () => toggle(stripe));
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

  const visibility = initVideos(reduced);
  initCaption(reel);
  initStripes(reduced);

  // Limit scroll-driven style invalidation to the two moving images.
  if (!reduced) {
    const images = document.querySelectorAll<HTMLElement>(
      ".shawl, .faq-ball img",
    );
    addEventListener(
      "scroll",
      () => {
        const offset = String(scrollY);
        images.forEach((image) => image.style.setProperty("--sy", offset));
      },
      { passive: true },
    );
  }

  root.setAttribute("data-intro-ready", "");
  // Measure with the active wordmark face without requesting the fallback font.
  const wordmarkFont = Array.from(document.fonts).find(
    (face) => face.family === "Lalezar" && face.status !== "unloaded",
  );
  const ready = wordmarkFont?.loaded ?? document.fonts.ready;
  ready
    .catch(() => document.fonts.ready)
    .then(() => {
      intro.build();
      fitWordmark(closingMark);
      if (reduced) {
        visibility.observe(reel);
        root.classList.add("knit-done");
        return;
      }
      root.classList.remove("intro-run");
      root.classList.add("intro");
      void root.offsetWidth;
      intro.knit();
      root.classList.add("intro-run");
      window.setTimeout(() => visibility.observe(reel), REEL_START_DELAY);
    });
};
