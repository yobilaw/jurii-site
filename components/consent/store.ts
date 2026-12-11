// The visitor's cookie choice, kept in localStorage.
export type Consent = { analytics: boolean }

export const KEY = "jurii-consent-v1"
const CHANGED = "jurii-consent-changed"
export const OPEN_SETTINGS = "jurii-cookie-settings"

// Used when the browser blocks storage, so the banner still goes away.
let memory: string | null = null

export function readRaw(): string | null {
  try {
    return window.localStorage.getItem(KEY) ?? memory
  } catch {
    return memory
  }
}

export function parseConsent(raw: string | null): Consent | null {
  if (!raw) return null
  try {
    const value = JSON.parse(raw)
    return typeof value?.analytics === "boolean" ? { analytics: value.analytics } : null
  } catch {
    return null
  }
}

export function saveConsent(consent: Consent) {
  memory = JSON.stringify(consent)
  try {
    window.localStorage.setItem(KEY, memory)
  } catch {
    // Storage is blocked: the choice lasts until the page is reloaded.
  }
  window.dispatchEvent(new Event(CHANGED))
}

export function subscribe(onChange: () => void) {
  window.addEventListener(CHANGED, onChange)
  window.addEventListener("storage", onChange)
  return () => {
    window.removeEventListener(CHANGED, onChange)
    window.removeEventListener("storage", onChange)
  }
}
