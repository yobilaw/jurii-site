"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { NetworkArt } from "./network-art"
import { startNetwork } from "./network-scene"

/**
 * The three.js network. Decorative: it stops while off screen, draws a single
 * still frame for reduced motion, and shows a still drawing without WebGL.
 */
export function NetworkCanvas({ dark = false, className }: { dark?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const host = ref.current
    if (!host) return
    let stop: (() => void) | undefined
    let cancelled = false
    let timer: number | undefined
    const start = () => {
      startNetwork(host, dark)
        .then((cleanup) => {
          if (cancelled) cleanup()
          else stop = cleanup
        })
        .catch(() => setFailed(true))
    }
    // three.js is only fetched once the network is actually on screen (never
    // where CSS hides it), and after the page has had a moment to settle.
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      watcher.disconnect()
      timer = window.setTimeout(() => {
        if ("requestIdleCallback" in window) window.requestIdleCallback(start, { timeout: 1500 })
        else start()
      }, 600)
    })
    watcher.observe(host)
    return () => {
      cancelled = true
      watcher.disconnect()
      window.clearTimeout(timer)
      stop?.()
    }
  }, [dark])

  return (
    <div ref={ref} aria-hidden="true" className={cn("pointer-events-none", className)}>
      {failed && <NetworkArt seed={9} dark={dark} />}
    </div>
  )
}
