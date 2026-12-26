import { shouldUseStaticLayout } from "./static-layout";

const loader = document.querySelector<HTMLElement>("[data-loader]");
const preload = document.querySelector<HTMLElement>("[data-loader-preload]");

const dotInterval = 100;
const heroDelay = 250;
const scrollKeys = new Set([" ", "ArrowDown", "ArrowUp", "End", "Home", "PageDown", "PageUp"]);

function resetScroll(): void {
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

function blockScroll(event: Event): void {
  event.preventDefault();
  resetScroll();
}

function blockScrollKey(event: KeyboardEvent): void {
  if (scrollKeys.has(event.key)) {
    event.preventDefault();
    resetScroll();
  }
}

function keepScrollAtTop(): void {
  resetScroll();
}

function lockScroll(): void {
  window.addEventListener("wheel", blockScroll, { passive: false });
  window.addEventListener("touchmove", blockScroll, { passive: false });
  window.addEventListener("keydown", blockScrollKey);
  window.addEventListener("scroll", keepScrollAtTop, { passive: true });
}

function unlockScroll(): void {
  window.removeEventListener("wheel", blockScroll);
  window.removeEventListener("touchmove", blockScroll);
  window.removeEventListener("keydown", blockScrollKey);
  window.removeEventListener("scroll", keepScrollAtTop);
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function scheduleSweep(dots: NodeListOf<HTMLElement>, start: number): number {
  const hideStart = start + dots.length * dotInterval;
  dots.forEach((dot, index) => {
    const offset = index * dotInterval;
    window.setTimeout(() => dot.classList.add("is-visible"), start + offset);
    window.setTimeout(() => dot.classList.remove("is-visible"), hideStart + offset);
  });
  return hideStart + (dots.length - 1) * dotInterval;
}

async function playIntro(loader: HTMLElement): Promise<void> {
  const isStatic = shouldUseStaticLayout();
  resetScroll();

  if (!isStatic) {
    lockScroll();
    const dots = loader.querySelectorAll<HTMLElement>("[data-loader-dot]");

    const firstEnd = scheduleSweep(dots, 250);
    const secondEnd = scheduleSweep(dots, firstEnd + dotInterval);
    await wait(secondEnd);
  }

  loader.remove();
  preload?.remove();

  if (!isStatic) {
    await wait(heroDelay);
    resetScroll();
    unlockScroll();
    document.body.classList.add("is-loaded");
  }

  document.documentElement.classList.remove("is-loading");
  document.body.classList.remove("is-loading");
}

if (loader) {
  void playIntro(loader);
}
