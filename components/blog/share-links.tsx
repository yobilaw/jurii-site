"use client"

import { useState } from "react"

const style =
  "inline-flex min-h-10 items-center rounded-lg border bg-white px-3 text-sm hover:border-violet"

export function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false)
  const to = encodeURIComponent(url)

  return (
    <div className="flex flex-wrap gap-2">
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${to}`}
        target="_blank"
        rel="noopener noreferrer"
        className={style}
      >
        LinkedIn
      </a>
      <a
        href={`https://x.com/intent/post?url=${to}&text=${encodeURIComponent(title)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={style}
      >
        X
      </a>
      <button
        type="button"
        onClick={() => {
          // The address in the bar, so a copied preview link points at the preview.
          navigator.clipboard?.writeText(window.location.href).then(() => setCopied(true))
        }}
        className={style}
      >
        {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  )
}
