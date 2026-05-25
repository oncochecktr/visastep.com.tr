export const HOME_ONBOARDING_STORAGE_KEY = "visastep-home-onboarding-v1";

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
