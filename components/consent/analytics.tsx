"use client"

import Script from "next/script"
import { useEffect } from "react"

const id = process.env.NEXT_PUBLIC_GA_ID

/** Google Analytics, loaded only once the visitor has allowed it. */
export function Analytics({ allowed }: { allowed: boolean }) {
  useEffect(() => {
    if (!id) return // Google's documented switch for turning collection off after it has loaded.
    ;(window as unknown as Record<string, boolean>)[`ga-disable-${id}`] = !allowed
    if (allowed) return
    const domains = ["", `; domain=.${window.location.hostname.replace(/^www\./, "")}`]
    for (const cookie of document.cookie.split(";")) {
      const name = cookie.split("=")[0].trim()
      if (!name.startsWith("_ga")) continue
      for (const domain of domains) {
        // biome-ignore lint/suspicious/noDocumentCookie: expiring analytics cookies
        document.cookie = `${name}=; Max-Age=0; path=/${domain}`
      }
    }
  }, [allowed])

  if (!id || !allowed) return null
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`} />
      <Script id="ga-init">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config',${JSON.stringify(id)});`}
      </Script>
    </>
  )
}
