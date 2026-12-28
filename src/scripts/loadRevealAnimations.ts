const root = document.documentElement;
if (root.classList.contains("reveal-animations")) {
  root.setAttribute("data-reveal-ready", "");
  import("./revealAnimations")
    .then(({ initRevealAnimations }) => initRevealAnimations())
    .catch(() => root.classList.remove("reveal-animations"));
}
