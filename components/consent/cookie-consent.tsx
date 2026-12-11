"use client"

import Link from "next/link"
import { useEffect, useState, useSyncExternalStore } from "react"
import { Analytics } from "./analytics"
import { OPEN_SETTINGS, parseConsent, readRaw, saveConsent, subscribe } from "./store"

// Accept and Reject share a style on purpose: refusing must be as easy as agreeing.
const choice =
  "min-h-11 flex-1 rounded-lg bg-violet px-4 text-sm font-semibold text-white hover:bg-violet-deep"

export function CookieConsent() {
  // The banner is part of the server HTML so it paints with the page. For
  // returning visitors a script in the layout hides it before that paint.
  const raw = useSyncExternalStore(subscribe, readRaw, () => null)
  const consent = parseConsent(raw)
  const [managing, setManaging] = useState(false)
  const [analytics, setAnalytics] = useState(false)

  useEffect(() => {
    const open = () => {
      setAnalytics(parseConsent(readRaw())?.analytics ?? false)
      setManaging(true)
    }
    window.addEventListener(OPEN_SETTINGS, open)
    return () => window.removeEventListener(OPEN_SETTINGS, open)
  }, [])

  const decide = (allowed: boolean) => {
    saveConsent({ analytics: allowed })
    setManaging(false)
  }
  const show = managing || !consent

  return (
    <>
      <Analytics allowed={consent?.analytics ?? false} />
      {show && (
        <section
          aria-label="Cookies"
          data-print-hide
          data-first-visit={managing ? undefined : true}
          className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-h-[80vh] max-w-xl flex-col gap-4 overflow-y-auto rounded-2xl border bg-white p-5 text-ink shadow-[0_24px_60px_-20px_rgba(22,10,58,0.45)] md:p-6"
        >
          <div className="flex flex-col gap-1.5">
            <h2 className="text-lg font-bold">
              {managing ? "Cookie settings" : "Cookies on Jurii"}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              We use essential storage to run the site. With your permission, we also use analytics
              cookies to see how it is used.{" "}
              <Link href="/legal/cookie-policy" className="font-medium text-violet underline">
                Cookie policy
              </Link>
            </p>
          </div>
          {managing && (
            <div className="flex flex-col gap-3 text-sm">
              <label className="flex gap-3">
                <input type="checkbox" checked disabled className="mt-1 size-4 accent-violet" />
                <span>
                  <span className="block font-semibold">Essential</span>
                  Needed for the site to work. Always on.
                </span>
              </label>
              <label className="flex gap-3">
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(event) => setAnalytics(event.target.checked)}
                  className="mt-1 size-4 accent-violet"
                />
                <span>
                  <span className="block font-semibold">Analytics</span>
                  Helps us understand which pages are useful.
                </span>
              </label>
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => decide(true)} className={choice}>
              Accept all
            </button>
            <button type="button" onClick={() => decide(false)} className={choice}>
              Reject all
            </button>
            <button
              type="button"
              onClick={() => (managing ? decide(analytics) : setManaging(true))}
              className="min-h-11 flex-1 rounded-lg border border-input px-4 text-sm font-semibold hover:bg-muted"
            >
              {managing ? "Save choices" : "Manage"}
            </button>
          </div>
        </section>
      )}
    </>
  )
}
