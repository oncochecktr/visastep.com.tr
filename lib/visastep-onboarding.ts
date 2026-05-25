export const HOME_ONBOARDING_STORAGE_KEY = "visastep-home-onboarding-v1";
export const HOME_TOUR_ACTIVE_EVENT = "visastep-home-tour-active";

let homeTourActive = false;

export function readHomeOnboardingDone(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.localStorage.getItem(HOME_ONBOARDING_STORAGE_KEY) === "1";
  } catch {
    return true;
  }
}

export function persistHomeOnboardingDone(): void {
  try {
    window.localStorage.setItem(HOME_ONBOARDING_STORAGE_KEY, "1");
  } catch {
    /* ignore */
  }
}

export function readHomeTourActive(): boolean {
  return homeTourActive;
}

export function setHomeTourActive(active: boolean): void {
  if (typeof window === "undefined") return;
  homeTourActive = active;
  window.dispatchEvent(new Event(HOME_TOUR_ACTIVE_EVENT));
}

export function subscribeHomeTourActive(onChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(HOME_TOUR_ACTIVE_EVENT, onChange);
  return () => window.removeEventListener(HOME_TOUR_ACTIVE_EVENT, onChange);
}
