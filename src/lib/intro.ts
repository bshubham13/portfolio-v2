export const INTRO_EVENT = "portfolio:intro-complete";
export const INTRO_DURATION = 2.5;

declare global {
  interface Window {
    __INTRO_DONE__?: boolean;
  }
}

export function completeIntro() {
  if (typeof window === "undefined") return;
  window.__INTRO_DONE__ = true;
  window.dispatchEvent(new Event(INTRO_EVENT));
}