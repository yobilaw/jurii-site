"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { NetworkArt } from "./network-art"
import { startNetwork } from "./network-scene"

const WAKE = ["scroll", "pointerdown", "keydown"] as const

/**
 * The three.js network. Decorative: it stops while off screen and draws a single
 * still frame for reduced motion. Phones show a light drawing until the first
 * touch or scroll, so three.js does not slow the page while it loads. Without
 * WebGL the drawing stays.
 */
export function NetworkCanvas({ dark = false, className }: { dark?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [drawing, setDrawing] = useState(false)

  useEffect(() => {
    const host = ref.current
    if (!host) return
    let stop: (() => void) | undefined
    let cancelled = false
    let timer: number | undefined
    const start = () => {
      startNetwork(host, dark)
        .then((cleanup) => {
          if (cancelled) return cleanup()
          stop = cleanup
          setDrawing(false)
        })
        .catch(() => setDrawing(true))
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
    const stopWaiting = () => {
      for (const type of WAKE) window.removeEventListener(type, wake)
    }
    function wake() {
      stopWaiting()
      if (host) watcher.observe(host)
    }

    if (window.matchMedia("(max-width: 767px)").matches) {
      setDrawing(true)
      for (const type of WAKE) window.addEventListener(type, wake, { passive: true })
    } else wake()

    return () => {
      cancelled = true
      stopWaiting()
      watcher.disconnect()
      window.clearTimeout(timer)
      stop?.()
    }
  }, [dark])

  return (
    <div ref={ref} aria-hidden="true" className={cn("pointer-events-none", className)}>
      {drawing && <NetworkArt seed={9} dark={dark} />}
    </div>
  )
}
