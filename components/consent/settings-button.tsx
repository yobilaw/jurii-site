"use client"

import { OPEN_SETTINGS } from "./store"

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS))}
      className="hover:text-white"
    >
      Cookie settings
    </button>
  )
}
