const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/** Yksi lähde koko sivuston reduced-motion-tarkistukselle. */
export const prefersReducedMotion = () =>
  window.matchMedia(REDUCED_MOTION_QUERY).matches;

const COUNT_UP_DURATION = 800;

/**
 * Laskee elementin numeron nollasta arvoon `value` expo-out-easingilla.
 * Tama on laskurisivujen ainoa hetki jossa kayttaja nakee tuloksen
 * syntyvan, joten animaatio omistetaan yhdessa paikassa.
 * Reduced motion -tilassa loppuarvo asetetaan suoraan.
 */
export const countUp = (
  element: HTMLElement,
  value: number,
  duration = COUNT_UP_DURATION,
) => {
  if (prefersReducedMotion()) {
    element.textContent = String(value);
    return;
  }

  const start = performance.now();
  const step = (now: number) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    element.textContent = String(Math.round(eased * value));
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

/**
 * Käynnistää elementin saapumisanimaation, kun `observed` tulee näkyviin.
 * Elementti saa ensin luokan `is-waiting` (piilossa) ja näkyviin tultaessa
 * `is-arrived`; CSS määrittää liikkeen. Reduced motion -tilassa ja ilman
 * IntersectionObserveria luokkia ei lisätä, joten elementti on paikallaan.
 */
export const playWhenVisible = (
  element: HTMLElement,
  observed: Element = element,
  rootMargin = "0px 0px -10% 0px",
) => {
  if (prefersReducedMotion() || !("IntersectionObserver" in window)) return;

  element.classList.add("is-waiting");
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      element.classList.replace("is-waiting", "is-arrived");
      observer.disconnect();
    },
    { rootMargin },
  );
  observer.observe(observed);
};
