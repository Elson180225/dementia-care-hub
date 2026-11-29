import { useLayoutEffect } from "react";

// Pages whose reading sections sit on the dark cinematic stage
// (see src/styles/cinematic-stage.css).
const STAGE_PAGES = [
  "understand-page", "find-help-page", "assessment-page", "support-services-page",
  "government-page", "equipment-page", "rf-page", "caregiver-page", "module-page",
  "education-events-page", "about-page", "contact-page", "policy-page",
  "dcs-registry-page", "listing-request-page",
].map((name) => `main.${name}`).join(",");

// Light page banners keep their own dark text.
const BANNERS = [
  ".understand-hero", ".find-help-hero", ".assessment-hero", ".support-services-hero",
  ".government-hero", ".caregiver-hero", ".caregiver-subpage-hero", ".module-hero",
  ".about-hero", ".equipment-hero", ".contact-hero", ".rf-intro", ".policy-hero",
  "main.dcs-registry-page > header",
].join(",");

// A box with its own background (a card, notice, button or form field) is a
// "surface": text inside it keeps the colours its page gave it.
function isSurface(element) {
  const style = getComputedStyle(element);
  if (style.backgroundImage !== "none") return true;
  const parts = style.backgroundColor.match(/[\d.]+/g);
  if (!parts) return false;
  const alpha = parts.length > 3 ? Number(parts[3]) : 1;
  return alpha >= 0.5;
}

function hasOwnText(element) {
  for (const node of element.childNodes) {
    if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) return true;
  }
  return false;
}

// Mark every piece of text that sits straight on the dark stage, so the
// stylesheet can turn it light. Text on light cards is left alone.
function markStageText(main) {
  const onStage = new Map([[main, true]]);
  const check = (element) => {
    if (onStage.has(element)) return onStage.get(element);
    const parent = element.parentElement;
    const result = parent ? !isSurface(element) && check(parent) : false;
    onStage.set(element, result);
    return result;
  };

  for (const element of main.querySelectorAll("*")) {
    if (element.closest(BANNERS) || element.closest("svg") || !hasOwnText(element)) {
      element.removeAttribute("data-on-stage");
      continue;
    }
    if (check(element)) element.setAttribute("data-on-stage", "");
    else element.removeAttribute("data-on-stage");
  }
}

export default function CinematicStage() {
  useLayoutEffect(() => {
    const root = document.getElementById("root") || document.body;
    const update = () => {
      const main = document.querySelector(STAGE_PAGES);
      if (main) markStageText(main);
    };
    update();
    // New page content (route changes, loaded data, opened panels) is marked
    // before the browser paints it. Text-only updates do not change colours.
    const observer = new MutationObserver(update);
    observer.observe(root, { childList: true, subtree: true });

    // Layouts change at phone and tablet widths, so check again after a resize.
    let frame = 0;
    const onResize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    window.addEventListener("resize", onResize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
